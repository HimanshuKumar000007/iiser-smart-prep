/**
 * Phase 9.1 & 9.3 Concept Recovery Lifecycle Service
 *
 * Separately tracks concept recovery evidence without modifying historical
 * mock scores, chapter quiz counts, or numerical mastery formulas:
 *
 *   UNASSESSED -> NEEDS_REVIEW / RECURRING_WEAKNESS -> REVISION_COMPLETED
 *   -> GUIDED_RETRY_PASSED -> RECOVERY_DEMONSTRATED -> RETENTION_PENDING -> RETENTION_VERIFIED
 *
 * Phase 9.3 Strict Verification Rules:
 *   - Exact canonical concept matching only; zero chapter-level or closest-chapter fallback.
 *   - Excludes original missed/skipped questions, prior assessment questions, and duplicate stems.
 *   - Requires server-issued signed verification session bound to userId + concept + questionId.
 */

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const jwt = require("jsonwebtoken");
const { normalizeChapterId, normalizeTopicId } = require("./assessmentClassifier");
const { normalizeRegistryChapterId, resolveChapterEntry } = require("./chapterRegistry");
const { isFreeLesson, isFreeQuick } = require("./starterAccess");
const {
  resolveCanonicalConcept,
  normalizeStemFingerprint,
  hashStemFingerprint,
  isStandaloneVerificationQuestion,
} = require("./conceptRegistry");

const RECOVERY_STATES = Object.freeze({
  UNASSESSED: "UNASSESSED",
  NEEDS_REVIEW: "NEEDS_REVIEW",
  RECURRING_WEAKNESS: "RECURRING_WEAKNESS",
  REVISION_COMPLETED: "REVISION_COMPLETED",
  GUIDED_RETRY_PASSED: "GUIDED_RETRY_PASSED",
  RECOVERY_DEMONSTRATED: "RECOVERY_DEMONSTRATED",
  RETENTION_PENDING: "RETENTION_PENDING",
  RETENTION_VERIFIED: "RETENTION_VERIFIED",
});

const RECOVERY_STATE_LABELS = Object.freeze({
  UNASSESSED: "Unassessed",
  NEEDS_REVIEW: "Needs review",
  RECURRING_WEAKNESS: "Recurring weakness",
  REVISION_COMPLETED: "Revision completed",
  GUIDED_RETRY_PASSED: "Guided retry passed",
  RECOVERY_DEMONSTRATED: "Recovery demonstrated",
  RETENTION_PENDING: "Retention pending",
  RETENTION_VERIFIED: "Retention verified",
});

const RECOVERY_EVENT_TYPES = Object.freeze({
  REVISION_COMPLETED: "REVISION_COMPLETED",
  GUIDED_RETRY_PASSED: "GUIDED_RETRY_PASSED",
  GUIDED_RETRY_FAILED: "GUIDED_RETRY_FAILED",
  INDEPENDENT_REASSESSMENT_PASSED: "INDEPENDENT_REASSESSMENT_PASSED",
  INDEPENDENT_REASSESSMENT_FAILED: "INDEPENDENT_REASSESSMENT_FAILED",
  RETENTION_CHECK_PASSED: "RETENTION_CHECK_PASSED",
});

const RECOVERY_EVIDENCE_TYPES = Object.freeze({
  LESSON_REVISION: "lesson_revision",
  GUIDED_RETRY: "guided_retry",
  TARGETED_RECOVERY_CHECK: "targeted_recovery_check",
  CHAPTER_QUIZ: "chapter_quiz",
  FULL_MOCK: "full_mock",
});

const RETENTION_WINDOW_MS = 24 * 60 * 60 * 1000;
const UNAVAILABLE_RECOVERY_MESSAGE =
  "We don't have an independent verification question for this exact concept yet. You can continue reviewing the concept or practising this chapter. Your recovery verification remains pending.";

let cachedBanks = null;

function buildChapterQuizStems() {
  const stems = new Map();
  try {
    const lcPath = path.join(__dirname, "../../frontend/src/data/lessonContent.ts");
    const raw = fs.readFileSync(lcPath, "utf8");
    const pairRe = /id:\s*'([^']+)'[\s\S]{0,300}?question:\s*(['"])((?:\\.|(?!\2).)*)\2/g;
    let m;
    while ((m = pairRe.exec(raw)) !== null) {
      const qid = m[1].trim();
      const qText = m[3].replace(/\\'/g, "'").replace(/\\n/g, "\n");
      const hash = hashStemFingerprint(qText);
      if (qid && hash) stems.set(qid, hash);
    }
  } catch {
    // Non-fatal in minimal test deployments without frontend source tree
  }
  return stems;
}

function loadFreeAndPracticeBanks() {
  if (cachedBanks) return cachedBanks;

  let recoveryVerification = [];
  try {
    recoveryVerification = require("../data/recoveryVerificationBank.json");
  } catch {
    recoveryVerification = [];
  }

  const fullMocks = [];
  const fullMockQuestionIdsByMockKey = new Map();
  try {
    const mockDir = path.join(__dirname, "../../frontend/src/data/mockTests");
    const files = fs.existsSync(mockDir)
      ? fs.readdirSync(mockDir).filter((f) => /^iat_full_\d+\.json$/.test(f)).sort()
      : [];
    for (const file of files) {
      const matchNum = Number(file.match(/\d+/)[0]);
      const data = JSON.parse(fs.readFileSync(path.join(mockDir, file), "utf8"));
      const qs = Array.isArray(data) ? data : (data.questions || []);
      const prefix = `iat_full_${String(matchNum).padStart(2, "0")}`;
      const idList = [];
      for (const q of qs) {
        if (!q || q.id === undefined || q.id === null) continue;
        const fullId = `${prefix}::${q.id}`;
        idList.push(fullId);
      }
      fullMockQuestionIdsByMockKey.set(prefix.toUpperCase(), idList);
      fullMockQuestionIdsByMockKey.set(prefix.toLowerCase(), idList);
      fullMocks.push({ file, mockNum: matchNum, prefix, isFree: matchNum === 1, questions: qs });
    }
  } catch {
    // Fallback below when frontend source tree is absent (e.g. Railway backend-only deploy)
  }

  if (fullMocks.length === 0) {
    try {
      const keyBundle = require("../data/mockPapersAnswerKey.json");
      const papers = keyBundle?.papers || {};
      for (const [testId, paper] of Object.entries(papers).sort(([a], [b]) => a.localeCompare(b))) {
        const matchNum = Number((testId.match(/\d+/) || [0])[0]);
        if (!matchNum) continue;
        const prefix = `iat_full_${String(matchNum).padStart(2, "0")}`;
        const qs = Object.values(paper?.questions || {});
        const idList = qs
          .filter((q) => q && q.id !== undefined && q.id !== null)
          .map((q) => `${prefix}::${q.id}`);
        fullMockQuestionIdsByMockKey.set(prefix.toUpperCase(), idList);
        fullMockQuestionIdsByMockKey.set(prefix.toLowerCase(), idList);
        fullMocks.push({ file: `${prefix}.json`, mockNum: matchNum, prefix, isFree: matchNum === 1, questions: qs });
      }
    } catch {
      // ignore if answer key bundle also unavailable
    }
  }

  let quickQuestions = {};
  try {
    quickQuestions = require("../data/quickMockQuestions.json");
  } catch {
    quickQuestions = {};
  }

  let pyqQuestions = [];
  try {
    pyqQuestions = require("../data/pyqQuestions.json");
  } catch {
    pyqQuestions = [];
  }

  const chapterQuizStems = buildChapterQuizStems();

  // Build uniform ID -> question stem hash & metadata index across every bank
  const stemHashByQuestionId = new Map(chapterQuizStems);
  const questionById = new Map();

  for (const q of Array.isArray(recoveryVerification) ? recoveryVerification : []) {
    if (!q || !q.id) continue;
    const stemHash = hashStemFingerprint(q.question);
    stemHashByQuestionId.set(String(q.id), stemHash);
    questionById.set(String(q.id), {
      ...q,
      id: String(q.id),
      rawQuestionId: String(q.id),
      sourceType: "recovery_verification",
      isFree: q.accessTier !== "pro",
      stemHash,
      canonicalConcept: resolveCanonicalConcept(q.conceptChapterId || q.chapterId, q.topicId, q.subject),
    });
  }

  for (const fm of fullMocks) {
    for (const q of fm.questions) {
      if (!q || q.id === undefined || q.id === null) continue;
      const fullId = `${fm.prefix}::${q.id}`;
      const stemHash = q.question ? hashStemFingerprint(q.question) : (q.stemHash || "");
      if (stemHash) {
        stemHashByQuestionId.set(fullId, stemHash);
        if (fm.mockNum === 1) {
          stemHashByQuestionId.set(String(q.id), stemHash);
        }
      }
      questionById.set(fullId, {
        ...q,
        id: fullId,
        rawQuestionId: String(q.id),
        sourceType: fm.mockNum === 1 ? "iat_full_01" : "full_mock_bank",
        isFree: fm.isFree,
        mockNum: fm.mockNum,
        stemHash,
        canonicalConcept: resolveCanonicalConcept(q.conceptChapterId || q.chapterId, q.topicId, q.subject),
      });
    }
  }

  for (const [qmId, list] of Object.entries(quickQuestions || {})) {
    const rawChap = String(qmId).replace(/^qm_/, "").replace(/_\d+$/, "");
    const freeSet = isFreeQuick(qmId);
    for (const q of Array.isArray(list) ? list : []) {
      if (!q) continue;
      const qId = String(q.id || `${qmId}_${q.sourceId || ""}`);
      const stemHash = hashStemFingerprint(q.question);
      stemHashByQuestionId.set(qId, stemHash);
      questionById.set(qId, {
        ...q,
        id: qId,
        rawQuestionId: qId,
        qmId,
        chapterId: rawChap,
        sourceType: "quick_mock_bank",
        isFree: freeSet,
        stemHash,
        canonicalConcept: resolveCanonicalConcept(q.conceptChapterId || rawChap, q.topicId, q.subject),
      });
    }
  }

  for (const q of Array.isArray(pyqQuestions) ? pyqQuestions : []) {
    if (!q || !q.id) continue;
    const qId = String(q.id);
    const stemHash = hashStemFingerprint(q.question);
    stemHashByQuestionId.set(qId, stemHash);
    questionById.set(qId, {
      ...q,
      id: qId,
      rawQuestionId: qId,
      sourceType: "pyq_bank",
      isFree: Number(q.year) === 2017,
      stemHash,
      canonicalConcept: resolveCanonicalConcept(q.conceptChapterId || q.chapterId || q.chapterTitle, q.topicId, q.subject),
    });
  }

  cachedBanks = {
    recoveryVerification,
    fullMocks,
    fullMockQuestionIdsByMockKey,
    quickQuestions,
    pyqQuestions,
    stemHashByQuestionId,
    questionById,
  };
  return cachedBanks;
}

function getRecoveryTokenSecret() {
  return (
    process.env.JWT_SECRET ||
    crypto.createHash("sha256").update(`${__dirname}:phase9-3-recovery-session-key`).digest("hex")
  );
}

function issueVerificationSessionToken({ userId, chapterId, topicId, canonicalKey, questionId, qConceptKey, stemHash }) {
  const jti = crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString("hex");
  const token = jwt.sign(
    {
      typ: "recovery_verify",
      jti,
      userId: String(userId),
      chapterId,
      topicId,
      canonicalKey,
      questionId: String(questionId),
      qConceptKey,
      stemHash: stemHash || "",
    },
    getRecoveryTokenSecret(),
    { expiresIn: "2h" }
  );
  return { jti, token };
}

function verifyVerificationSessionToken(token, { userId, questionId, chapterId, topicId }) {
  if (!token || typeof token !== "string") {
    const err = new Error("Verification session token is required.");
    err.status = 400;
    err.code = "VERIFICATION_SESSION_REQUIRED";
    throw err;
  }
  let decoded;
  try {
    decoded = jwt.verify(token, getRecoveryTokenSecret());
  } catch {
    const err = new Error("Invalid or expired verification session.");
    err.status = 401;
    err.code = "INVALID_VERIFICATION_SESSION";
    throw err;
  }
  if (!decoded || decoded.typ !== "recovery_verify") {
    const err = new Error("Invalid verification session token type.");
    err.status = 400;
    err.code = "INVALID_VERIFICATION_SESSION";
    throw err;
  }
  if (String(decoded.userId) !== String(userId)) {
    const err = new Error("Verification session does not belong to the authenticated student.");
    err.status = 403;
    err.code = "SESSION_USER_MISMATCH";
    throw err;
  }
  if (String(decoded.questionId) !== String(questionId)) {
    const err = new Error("Submitted question does not match the issued verification session.");
    err.status = 400;
    err.code = "SESSION_QUESTION_MISMATCH";
    throw err;
  }
  const targetConcept = resolveCanonicalConcept(chapterId, topicId);
  if (!targetConcept.isValidConcept || targetConcept.canonicalKey !== decoded.canonicalKey) {
    const err = new Error("Target concept does not match the issued verification session.");
    err.status = 422;
    err.code = "CONCEPT_MISMATCH";
    throw err;
  }
  return decoded;
}

function isMissingRecoveryTableError(err) {
  if (!err) return false;
  const code = String(err.code || "");
  const msg = String(err.message || err.details || err.hint || "").toLowerCase();
  return (
    code === "42P01" ||
    code === "PGRST205" ||
    code === "42703" ||
    (msg.includes("does not exist") || msg.includes("schema cache"))
  );
}

async function fetchUserRecoveryEvents(supabase, userId) {
  if (!supabase || !userId) return [];
  const { data, error } = await supabase
    .from("student_concept_recovery_events")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) {
    if (isMissingRecoveryTableError(error)) return [];
    throw error;
  }
  return Array.isArray(data) ? data : [];
}

/**
 * Collects all previously seen, answered, skipped, or previously served question IDs
 * and stem hashes for this student across all persisted assessments & recovery events.
 */
async function collectUserExcludedHistory({ supabase, userId, clientExcludedIds = [] } = {}) {
  const { stemHashByQuestionId, fullMockQuestionIdsByMockKey } = loadFreeAndPracticeBanks();
  const excludedQuestionIds = new Set(
    (Array.isArray(clientExcludedIds) ? clientExcludedIds : [])
      .map((id) => String(id).trim())
      .filter(Boolean)
  );
  const excludedStemHashes = new Set();

  const addExcludedId = (rawId) => {
    const s = String(rawId || "").trim();
    if (!s) return;
    excludedQuestionIds.add(s);
    const hash = stemHashByQuestionId.get(s);
    if (hash) excludedStemHashes.add(hash);
  };

  for (const id of [...excludedQuestionIds]) {
    const hash = stemHashByQuestionId.get(id);
    if (hash) excludedStemHashes.add(hash);
  }

  if (!supabase || !userId) {
    return { excludedQuestionIds, excludedStemHashes, pastEvents: [] };
  }

  const safeSelect = async (table, cols) => {
    try {
      const { data, error } = await supabase.from(table).select(cols).eq("user_id", userId);
      if (error) {
        if (isMissingRecoveryTableError(error)) return [];
        return [];
      }
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  };

  const [quizQs, mockQs, mockRes, recoveryEvents] = await Promise.all([
    safeSelect("question_attempts", "chapter_id, question_id, selected_answer, is_correct"),
    safeSelect("mock_question_attempts", "mock_id, chapter_id, question_id, selected_answer, is_correct"),
    safeSelect("mock_results", "id, mock_id"),
    fetchUserRecoveryEvents(supabase, userId),
  ]);

  for (const qa of quizQs) {
    if (!qa || !qa.question_id) continue;
    addExcludedId(qa.question_id);
    if (qa.chapter_id) addExcludedId(`${qa.chapter_id}::${qa.question_id}`);
  }

  for (const mq of mockQs) {
    if (!mq || mq.question_id === undefined || mq.question_id === null) continue;
    const rawId = String(mq.question_id).trim();
    const mId = String(mq.mock_id || "").trim().toLowerCase();
    addExcludedId(rawId);
    if (mId === "iat_full_01" || mId === "mock_1" || mId === "") {
      addExcludedId(`iat_full_01::${rawId}`);
    } else if (mId.startsWith("iat_full_")) {
      addExcludedId(`${mId}::${rawId}`);
    }
  }

  for (const mr of mockRes) {
    const mId = String(mr?.mock_id || "").trim();
    if (!mId) continue;
    const bankIds = fullMockQuestionIdsByMockKey.get(mId.toUpperCase()) || fullMockQuestionIdsByMockKey.get(mId.toLowerCase());
    if (Array.isArray(bankIds)) {
      for (const fullId of bankIds) addExcludedId(fullId);
    }
  }

  for (const ev of recoveryEvents) {
    if (!ev) continue;
    if (ev.source_question_id) addExcludedId(ev.source_question_id);
    if (ev.metadata?.servedQuestionId) addExcludedId(ev.metadata.servedQuestionId);
    if (ev.metadata?.stemHash) excludedStemHashes.add(String(ev.metadata.stemHash));
  }

  return { excludedQuestionIds, excludedStemHashes, pastEvents: recoveryEvents };
}

async function recordRecoveryEvent({
  supabase,
  userId,
  chapterId,
  topicId,
  subject = null,
  eventType,
  evidenceType,
  sourceAssessmentId = null,
  sourceQuestionId = null,
  isCorrect = null,
  idempotencyKey = null,
  metadata = {},
} = {}) {
  if (!supabase || !userId) {
    throw new Error("Authenticated user required to record recovery evidence");
  }
  const canonicalChapter = normalizeChapterId(normalizeRegistryChapterId(chapterId));
  const canonicalTopic = normalizeTopicId(topicId, canonicalChapter);
  if (!canonicalChapter || !canonicalTopic) {
    throw new Error("Valid chapterId and topicId are required");
  }
  if (!Object.values(RECOVERY_EVENT_TYPES).includes(eventType)) {
    throw new Error(`Unsupported recovery eventType: ${eventType}`);
  }

  const resolvedEntry = resolveChapterEntry(canonicalChapter, true);
  const safeIdempotency =
    idempotencyKey ||
    `${userId}::${canonicalChapter}::${canonicalTopic}::${eventType}::${sourceAssessmentId || "none"}::${sourceQuestionId || "none"}`;

  // Fast idempotency check (explicit select supports lightweight test stubs without unique index enforcement)
  const { data: existingList, error: existingErr } = await supabase
    .from("student_concept_recovery_events")
    .select("*")
    .eq("user_id", userId)
    .eq("idempotency_key", safeIdempotency)
    .limit(1);

  if (existingErr) {
    if (isMissingRecoveryTableError(existingErr)) {
      return { persisted: false, tableMissing: true, duplicate: false, event: null };
    }
    throw existingErr;
  }

  if (Array.isArray(existingList) && existingList.length > 0) {
    return { persisted: true, duplicate: true, event: existingList[0] };
  }

  const row = {
    user_id: userId,
    chapter_id: canonicalChapter,
    topic_id: canonicalTopic,
    subject: subject || resolvedEntry.subject || null,
    event_type: eventType,
    evidence_type: evidenceType || RECOVERY_EVIDENCE_TYPES.GUIDED_RETRY,
    source_assessment_id: sourceAssessmentId ? String(sourceAssessmentId) : null,
    source_question_id: sourceQuestionId ? String(sourceQuestionId) : null,
    is_correct: typeof isCorrect === "boolean" ? isCorrect : null,
    idempotency_key: safeIdempotency,
    metadata: metadata && typeof metadata === "object" ? metadata : {},
  };

  const { data: inserted, error: insertErr } = await supabase
    .from("student_concept_recovery_events")
    .insert([row])
    .select()
    .single();

  if (insertErr) {
    if (isMissingRecoveryTableError(insertErr)) {
      return { persisted: false, tableMissing: true, duplicate: false, event: row };
    }
    // Concurrent race on unique key returns existing record cleanly
    if (String(insertErr.code || "") === "23505") {
      const { data: raceRow } = await supabase
        .from("student_concept_recovery_events")
        .select("*")
        .eq("user_id", userId)
        .eq("idempotency_key", safeIdempotency)
        .maybeSingle();
      return { persisted: true, duplicate: true, event: raceRow || row };
    }
    throw insertErr;
  }

  return { persisted: true, duplicate: false, event: inserted || row };
}

function parseTs(ts) {
  if (!ts) return 0;
  const ms = Date.parse(ts);
  return Number.isFinite(ms) ? ms : 0;
}

/**
 * Resolves the 8-state concept recovery lifecycle deterministically across all
 * formal assessments and separate recovery evidence events.
 */
function resolveConceptRecoveryMap({
  analyticsTopics = [],
  skippedTopics = [],
  revisionQueue = [],
  recoveryEvents = [],
  nowMs = Date.now(),
} = {}) {
  const revisionByChapter = new Map(
    (Array.isArray(revisionQueue) ? revisionQueue : [])
      .filter((r) => r && r.chapterId)
      .map((r) => [normalizeChapterId(r.chapterId), r])
  );

  const eventsByKey = new Map();
  (Array.isArray(recoveryEvents) ? recoveryEvents : []).forEach((ev) => {
    if (!ev || !ev.chapter_id || !ev.topic_id) return;
    const ch = normalizeChapterId(normalizeRegistryChapterId(ev.chapter_id));
    const top = normalizeTopicId(ev.topic_id, ch);
    const key = `${ch}::${top}`;
    if (!eventsByKey.has(key)) eventsByKey.set(key, []);
    eventsByKey.get(key).push(ev);
  });

  const topicsByKey = new Map();
  (Array.isArray(analyticsTopics) ? analyticsTopics : []).forEach((t) => {
    if (!t || !t.chapterId || !t.topicId) return;
    const ch = normalizeChapterId(normalizeRegistryChapterId(t.chapterId));
    const top = normalizeTopicId(t.topicId, ch);
    topicsByKey.set(`${ch}::${top}`, { ...t, chapterId: ch, topicId: top });
  });

  const skippedKeys = new Set();
  (Array.isArray(skippedTopics) ? skippedTopics : []).forEach((s) => {
    if (!s || !s.chapterId || !s.topicId) return;
    const ch = normalizeChapterId(normalizeRegistryChapterId(s.chapterId));
    const top = normalizeTopicId(s.topicId, ch);
    const key = `${ch}::${top}`;
    skippedKeys.add(key);
    if (!topicsByKey.has(key)) {
      topicsByKey.set(key, {
        chapterId: ch,
        topicId: top,
        topicTitle: s.topicTitle,
        attempts: 0,
        correct: 0,
        wrong: 0,
        unanswered: s.skippedCount ?? 1,
        distinctQuestions: 0,
        latestOutcome: "unanswered",
        latestAssessedAt: s.latestAssessedAt ?? null,
        isSkippedOnly: true,
      });
    }
  });

  for (const [key, list] of eventsByKey.entries()) {
    if (!topicsByKey.has(key) && list.length > 0) {
      const sample = list[0];
      const ch = normalizeChapterId(normalizeRegistryChapterId(sample.chapter_id));
      const top = normalizeTopicId(sample.topic_id, ch);
      topicsByKey.set(key, {
        chapterId: ch,
        topicId: top,
        attempts: 0,
        correct: 0,
        wrong: 0,
        unanswered: 0,
        distinctQuestions: 0,
        latestOutcome: null,
        latestAssessedAt: null,
        isSkippedOnly: false,
      });
    }
  }

  const map = {};
  for (const [key, t] of topicsByKey.entries()) {
    const evs = (eventsByKey.get(key) || []).slice().sort((a, b) => parseTs(a.created_at) - parseTs(b.created_at));
    const answeredCount = (t.correct || 0) + (t.wrong || 0);
    const wrongCount = t.wrong || 0;
    const distinctQuestions = t.distinctQuestions ?? (answeredCount > 0 ? 1 : 0);
    const latestFormalOutcome = t.latestOutcome || null;
    const latestFormalMs = parseTs(t.latestAssessedAt);
    const topicLastMissMs = parseTs(t.lastMissAt);

    let lastMissMs =
      latestFormalOutcome === "incorrect"
        ? Math.max(1, latestFormalMs)
        : topicLastMissMs > 0
          ? topicLastMissMs
          : wrongCount > 0
            ? 1
            : 0;
    let lastRevisionMs = 0;
    let lastGuidedRetryPassMs = 0;
    let lastIndependentPassMs = 0;
    let lastRetentionPassMs = 0;
    let guidedRetryCount = 0;
    let independentPassCount = 0;
    const failedQuestionIds = new Set();

    if (Array.isArray(t.failedQuestionIds)) {
      t.failedQuestionIds.forEach((qid) => qid && failedQuestionIds.add(String(qid)));
    }

    for (const ev of evs) {
      const evMs = Math.max(1, parseTs(ev.created_at));
      if (ev.source_question_id && (ev.is_correct === false || ev.event_type === RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_FAILED)) {
        failedQuestionIds.add(String(ev.source_question_id));
      }
      if (ev.event_type === RECOVERY_EVENT_TYPES.REVISION_COMPLETED) {
        lastRevisionMs = Math.max(lastRevisionMs, evMs);
      } else if (ev.event_type === RECOVERY_EVENT_TYPES.GUIDED_RETRY_PASSED) {
        guidedRetryCount++;
        lastGuidedRetryPassMs = Math.max(lastGuidedRetryPassMs, evMs);
      } else if (ev.event_type === RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_PASSED) {
        independentPassCount++;
        lastIndependentPassMs = Math.max(lastIndependentPassMs, evMs);
      } else if (ev.event_type === RECOVERY_EVENT_TYPES.RETENTION_CHECK_PASSED) {
        lastRetentionPassMs = Math.max(lastRetentionPassMs, evMs);
      } else if (ev.event_type === RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_FAILED) {
        lastMissMs = Math.max(lastMissMs, evMs);
      }
    }

    const rev = revisionByChapter.get(t.chapterId);
    const chapterRetentionVerified = Boolean(rev?.retentionVerified ?? rev?.isRetentionVerified);
    const hasPostMissCorrectAssessment = Boolean(
      (t.resolvedInLatestAttempt || latestFormalOutcome === "correct") &&
      (lastMissMs === 0 || latestFormalMs > lastMissMs)
    );
    const distinctCorrectDaysAfterMiss = Number(t.distinctCorrectDaysAfterMiss || 0);
    const laterDayReconfirmed = Boolean(
      t.latestFormalIstDay &&
      t.lastMissDayKey &&
      t.latestFormalIstDay > t.lastMissDayKey &&
      (distinctCorrectDaysAfterMiss >= 2 || chapterRetentionVerified || (latestFormalMs > 0 && lastMissMs > 0 && (latestFormalMs - lastMissMs) >= RETENTION_WINDOW_MS))
    );
    const spacedTimeElapsedSinceMiss = Boolean(
      lastMissMs > 1 && latestFormalMs > lastMissMs && (latestFormalMs - lastMissMs) >= RETENTION_WINDOW_MS
    );
    const revVerifiedByQuiz = Boolean(
      hasPostMissCorrectAssessment &&
      (
        (lastRetentionPassMs > 0 && lastRetentionPassMs >= lastMissMs) ||
        (chapterRetentionVerified && (laterDayReconfirmed || spacedTimeElapsedSinceMiss || distinctCorrectDaysAfterMiss >= 2))
      )
    );

    let status = RECOVERY_STATES.UNASSESSED;
    const isUnassessedOnly = answeredCount === 0 && independentPassCount === 0 && wrongCount === 0 && evs.length === 0;

    if (isUnassessedOnly) {
      status = RECOVERY_STATES.UNASSESSED;
    } else if (revVerifiedByQuiz || (lastRetentionPassMs > 0 && lastRetentionPassMs >= lastMissMs)) {
      status = RECOVERY_STATES.RETENTION_VERIFIED;
    } else if (t.resolvedInLatestAttempt || (latestFormalOutcome === "correct" && wrongCount > 0 && lastIndependentPassMs === 0)) {
      status = rev?.isDue ? RECOVERY_STATES.RETENTION_PENDING : RECOVERY_STATES.RECOVERY_DEMONSTRATED;
      if (latestFormalMs > 0 && nowMs - latestFormalMs < RETENTION_WINDOW_MS) {
        status = RECOVERY_STATES.RETENTION_PENDING;
      }
    } else if (lastIndependentPassMs > 0 && lastIndependentPassMs >= lastMissMs) {
      const elapsedSinceIndep = nowMs - lastIndependentPassMs;
      status = elapsedSinceIndep >= RETENTION_WINDOW_MS
        ? RECOVERY_STATES.RECOVERY_DEMONSTRATED
        : RECOVERY_STATES.RETENTION_PENDING;
    } else if (lastGuidedRetryPassMs > 0 && lastGuidedRetryPassMs >= lastMissMs) {
      status = RECOVERY_STATES.GUIDED_RETRY_PASSED;
    } else if (lastRevisionMs > 0 && lastRevisionMs >= lastMissMs) {
      status = RECOVERY_STATES.REVISION_COMPLETED;
    } else if (wrongCount >= 2 || (distinctQuestions >= 2 && (t.accuracy ?? 100) < 60)) {
      status = RECOVERY_STATES.RECURRING_WEAKNESS;
    } else if (wrongCount > 0 || latestFormalOutcome === "incorrect") {
      status = RECOVERY_STATES.NEEDS_REVIEW;
    } else if (answeredCount > 0 && (t.accuracy ?? 0) >= 85) {
      status = RECOVERY_STATES.RECOVERY_DEMONSTRATED;
    }

    const statusExplanation =
      status === RECOVERY_STATES.RETENTION_VERIFIED
        ? "Confirmed by qualifying later-day concept re-assessment across multiple study days."
        : status === RECOVERY_STATES.RETENTION_PENDING
          ? "Answered correctly in a subsequent check — verify again on a later study day to confirm long-term retention."
          : status === RECOVERY_STATES.RECOVERY_DEMONSTRATED
            ? "Recovery demonstrated in a subsequent assessment without a newer miss."
            : null;

    map[key] = {
      key,
      chapterId: t.chapterId,
      topicId: t.topicId,
      status,
      statusLabel: RECOVERY_STATE_LABELS[status] || status,
      isCoverageGapOnly: isUnassessedOnly || (skippedKeys.has(key) && answeredCount === 0 && independentPassCount === 0),
      answeredByRecoveryCheck: independentPassCount > 0,
      hasGuidedRetryPass: lastGuidedRetryPassMs > 0 && lastGuidedRetryPassMs >= lastMissMs,
      hasRevisionCompleted: lastRevisionMs > 0 && lastRevisionMs >= lastMissMs,
      hasIndependentRecovery: (lastIndependentPassMs > 0 && lastIndependentPassMs >= lastMissMs) || Boolean(t.resolvedInLatestAttempt),
      retentionVerified: status === RECOVERY_STATES.RETENTION_VERIFIED,
      statusExplanation,
      guidedRetryCount,
      independentPassCount,
      distinctQuestions,
      totalResponses: answeredCount,
      repeatedSameQuestion: wrongCount >= 2 && distinctQuestions <= 1,
      lastMissAt: lastMissMs > 0 ? new Date(lastMissMs).toISOString() : null,
      lastRecoveryAt: Math.max(lastGuidedRetryPassMs, lastIndependentPassMs, lastRevisionMs, lastRetentionPassMs) > 0
        ? new Date(Math.max(lastGuidedRetryPassMs, lastIndependentPassMs, lastRevisionMs, lastRetentionPassMs)).toISOString()
        : null,
      eventsCount: evs.length,
    };
  }

  return map;
}

const DIFFICULTY_RANK_NORMAL = { medium: 0, easy: 1, hard: 2 };
const DIFFICULTY_RANK_RECURRING = { medium: 0, hard: 1, easy: 2 };
const SOURCE_RANK = {
  recovery_verification: 0,
  quick_mock_bank: 1,
  iat_full_01: 2,
  full_mock_bank: 3,
  pyq_bank: 4,
};

/**
 * Strictly selects an eligible, unseen, standalone concept-specific verification question.
 * Never falls back to chapter-level or closest-chapter practice.
 */
function selectIndependentRecoveryCandidate({
  chapterId,
  topicId,
  excludeQuestionIds = [],
  excludeStemHashes = [],
  isPro = false,
  isRecurring = false,
} = {}) {
  const targetConcept = resolveCanonicalConcept(chapterId, topicId);
  if (!targetConcept.isValidConcept) {
    return {
      available: false,
      reason: "INVALID_CONCEPT",
      targetConcept,
      question: null,
      message: UNAVAILABLE_RECOVERY_MESSAGE,
    };
  }

  const banks = loadFreeAndPracticeBanks();
  const excludedIds = new Set(
    (excludeQuestionIds instanceof Set ? [...excludeQuestionIds] : Array.isArray(excludeQuestionIds) ? excludeQuestionIds : [])
      .map((id) => String(id).trim())
      .filter(Boolean)
  );
  const excludedStems = new Set(
    (excludeStemHashes instanceof Set ? [...excludeStemHashes] : Array.isArray(excludeStemHashes) ? excludeStemHashes : [])
      .map((h) => String(h).trim())
      .filter(Boolean)
  );

  // Add stem hashes of any explicitly excluded IDs (so IDs passed directly in query params also block cross-bank clones)
  for (const id of excludedIds) {
    const h = banks.stemHashByQuestionId.get(id);
    if (h) excludedStems.add(h);
  }

  let totalConceptCandidates = 0;
  let unlockedConceptCandidates = 0;
  const eligible = [];
  const seenStems = new Set();

  for (const q of banks.questionById.values()) {
    if (!q.canonicalConcept?.isValidConcept) continue;
    if (q.canonicalConcept.canonicalKey !== targetConcept.canonicalKey) continue;
    if (!isStandaloneVerificationQuestion(q)) continue;

    totalConceptCandidates++;
    if (!isPro && !q.isFree) continue;
    unlockedConceptCandidates++;

    if (excludedIds.has(q.id) || excludedIds.has(q.rawQuestionId)) continue;
    if (q.stemHash && (excludedStems.has(q.stemHash) || seenStems.has(q.stemHash))) continue;
    if (q.stemHash) seenStems.add(q.stemHash);

    eligible.push({
      id: q.id,
      rawQuestionId: q.rawQuestionId,
      sourceType: q.sourceType,
      chapterId: targetConcept.chapterId,
      sourceChapterId: q.canonicalConcept.chapterId,
      topicId: targetConcept.topicId,
      canonicalConceptId: targetConcept.dottedId,
      canonicalKey: targetConcept.canonicalKey,
      subject: q.subject || resolveChapterEntry(targetConcept.chapterId, isPro).subject,
      question: q.question,
      image: q.image || q.imageUrl || null,
      options: q.options,
      correctAnswer: q.correct,
      explanation: q.explanation,
      difficulty: String(q.difficulty || "medium").toLowerCase(),
      matchScope: "exact_concept",
      stemHash: q.stemHash,
    });
  }

  if (eligible.length === 0) {
    const reason =
      totalConceptCandidates > 0 && unlockedConceptCandidates === 0 && !isPro
        ? "PRO_REQUIRED"
        : "NO_ELIGIBLE_CONCEPT_QUESTION";
    return {
      available: false,
      reason,
      targetConcept,
      question: null,
      message: UNAVAILABLE_RECOVERY_MESSAGE,
    };
  }

  const diffRankMap = isRecurring ? DIFFICULTY_RANK_RECURRING : DIFFICULTY_RANK_NORMAL;
  eligible.sort((a, b) => {
    const srcDiff = (SOURCE_RANK[a.sourceType] ?? 9) - (SOURCE_RANK[b.sourceType] ?? 9);
    if (srcDiff !== 0) return srcDiff;
    const dDiff = (diffRankMap[a.difficulty] ?? 1) - (diffRankMap[b.difficulty] ?? 1);
    if (dDiff !== 0) return dDiff;
    return String(a.id).localeCompare(String(b.id));
  });

  return {
    available: true,
    reason: "EXACT_CONCEPT_MATCH",
    targetConcept,
    question: eligible[0],
  };
}

function findIndependentRecoveryQuestion(params = {}) {
  const res = selectIndependentRecoveryCandidate(params);
  return res.question || null;
}

function lookupRecoveryQuestionById(questionId) {
  const { questionById } = loadFreeAndPracticeBanks();
  const qIdStr = String(questionId || "").trim();
  if (!qIdStr) return null;
  if (questionById.has(qIdStr)) return questionById.get(qIdStr);
  // Support raw ID lookup for Full Mock 01 if prefixed missing
  if (questionById.has(`iat_full_01::${qIdStr}`)) {
    return questionById.get(`iat_full_01::${qIdStr}`);
  }
  return null;
}

/**
 * Validates verification session ownership, server-side concept match, Pro access,
 * question eligibility, and duplicate submission before grading strictly from server key.
 */
function gradeIndependentRecoveryQuestion({
  questionId,
  chapterId,
  topicId,
  selectedAnswer,
  isPro = false,
  verificationToken = null,
  userId = null,
  excludedQuestionIds = null,
  excludedStemHashes = null,
  pastEvents = [],
  requireSessionToken = false,
} = {}) {
  const q = lookupRecoveryQuestionById(questionId);
  if (!q) return null;

  // Enforce Pro entitlement before disclosing question/explanation metadata
  if (!isPro && !q.isFree) {
    const err = new Error("SmartPrep Pro Pass required for this question.");
    err.status = 403;
    err.code = "PRO_REQUIRED";
    throw err;
  }

  const targetConcept = resolveCanonicalConcept(chapterId, topicId);
  if (!targetConcept.isValidConcept || !q.canonicalConcept?.isValidConcept) {
    const err = new Error("This question does not have a valid canonical concept mapping.");
    err.status = 422;
    err.code = "CONCEPT_MISMATCH";
    throw err;
  }

  if (q.canonicalConcept.canonicalKey !== targetConcept.canonicalKey) {
    const err = new Error("Submitted question does not assess the target recovery concept.");
    err.status = 422;
    err.code = "CONCEPT_MISMATCH";
    throw err;
  }

  let decodedSession = null;
  if (requireSessionToken || verificationToken) {
    decodedSession = verifyVerificationSessionToken(verificationToken, {
      userId,
      questionId: q.id,
      chapterId: targetConcept.chapterId,
      topicId: targetConcept.topicId,
    });
  }

  const selected = Number(selectedAnswer);
  if (!Number.isInteger(selected) || selected < 0 || selected >= (q.options?.length || 4)) {
    const err = new Error("Invalid selectedAnswer index.");
    err.status = 400;
    err.code = "INVALID_ANSWER";
    throw err;
  }

  // Check if this verification session jti was already submitted (idempotent reload/retry protection)
  const sessionIdempotencyKey = decodedSession && userId
    ? `recovery_session::${userId}::${decodedSession.jti}`
    : null;

  if (sessionIdempotencyKey && Array.isArray(pastEvents)) {
    const priorSessionEvent = pastEvents.find(
      (ev) => ev && (ev.idempotency_key === sessionIdempotencyKey || ev.metadata?.sessionId === decodedSession.jti)
    );
    if (priorSessionEvent) {
      const priorChoice = priorSessionEvent.metadata?.selectedAnswer;
      if (priorChoice !== undefined && Number(priorChoice) !== selected) {
        const err = new Error("This verification session has already been submitted with a different answer. Request a fresh question to try again.");
        err.status = 409;
        err.code = "SESSION_ALREADY_SUBMITTED";
        throw err;
      }
      return {
        questionId: q.id,
        chapterId: targetConcept.chapterId,
        topicId: targetConcept.topicId,
        canonicalConceptId: targetConcept.dottedId,
        canonicalKey: targetConcept.canonicalKey,
        selectedAnswer: selected,
        correctAnswer: q.correct,
        isCorrect: Boolean(priorSessionEvent.is_correct),
        explanation: q.explanation || "",
        stemHash: q.stemHash,
        sessionId: decodedSession.jti,
        sessionIdempotencyKey,
        duplicateSession: true,
        existingEvent: priorSessionEvent,
      };
    }
  }

  // Ensure the question itself wasn't already answered/failed in prior history (independent evidence check)
  if (
    (excludedQuestionIds instanceof Set && (excludedQuestionIds.has(q.id) || excludedQuestionIds.has(q.rawQuestionId))) ||
    (excludedStemHashes instanceof Set && q.stemHash && excludedStemHashes.has(q.stemHash))
  ) {
    const err = new Error("This question was already seen or attempted earlier and is no longer eligible as independent evidence.");
    err.status = 409;
    err.code = "QUESTION_NOT_ELIGIBLE";
    throw err;
  }

  const isCorrect = selected === q.correct;
  return {
    questionId: q.id,
    chapterId: targetConcept.chapterId,
    topicId: targetConcept.topicId,
    canonicalConceptId: targetConcept.dottedId,
    canonicalKey: targetConcept.canonicalKey,
    selectedAnswer: selected,
    correctAnswer: q.correct,
    isCorrect,
    explanation: q.explanation || "",
    stemHash: q.stemHash,
    sessionId: decodedSession?.jti || null,
    sessionIdempotencyKey,
    duplicateSession: false,
  };
}

async function gradeGuidedRetryQuestion({
  supabase,
  userId,
  chapterId,
  sourceAssessmentId,
  sourceQuestionId,
  selectedAnswer,
} = {}) {
  const sel = Number(selectedAnswer);
  if (!Number.isInteger(sel) || sel < 0 || sel > 3) {
    const err = new Error("Valid selectedAnswer (0-3) is required for guided retry.");
    err.status = 400;
    throw err;
  }

  let authoritativeCorrect = null;
  let gradingSource = null;

  if (sourceQuestionId !== undefined && sourceQuestionId !== null) {
    const q = lookupRecoveryQuestionById(String(sourceQuestionId));
    if (q && Number.isInteger(q.correct)) {
      authoritativeCorrect = q.correct;
      gradingSource = q.sourceType || "server_bank";
    }
  }

  if (authoritativeCorrect === null && chapterId && sourceQuestionId !== undefined && sourceQuestionId !== null) {
    try {
      const chapterCatalog = require("../data/chapterQuizCatalog.json");
      const normChap = String(chapterId).replace(/^lesson_/, "").trim();
      const qEntry = chapterCatalog?.[normChap]?.questions?.[String(sourceQuestionId)];
      if (qEntry && Number.isInteger(qEntry.correctAnswerIndex)) {
        authoritativeCorrect = qEntry.correctAnswerIndex;
        gradingSource = "chapter_quiz_catalog";
      }
    } catch {
      // Ignore if catalog absent
    }
  }

  if (authoritativeCorrect === null && supabase && userId && sourceQuestionId !== undefined && sourceQuestionId !== null) {
    try {
      let mockQ = supabase
        .from("mock_question_attempts")
        .select("correct_answer")
        .eq("user_id", userId)
        .eq("question_id", Number.isFinite(Number(sourceQuestionId)) ? Number(sourceQuestionId) : String(sourceQuestionId));
      if (sourceAssessmentId) {
        mockQ = mockQ.eq("mock_result_id", sourceAssessmentId);
      }
      const { data: mockRows } = await mockQ.limit(1);
      const firstMock = Array.isArray(mockRows) ? mockRows[0] : mockRows;
      if (firstMock && Number.isInteger(firstMock.correct_answer)) {
        authoritativeCorrect = firstMock.correct_answer;
        gradingSource = "recorded_mock_attempt";
      }
    } catch {
      // Non-fatal
    }
  }

  if (authoritativeCorrect === null && supabase && userId && sourceQuestionId !== undefined && sourceQuestionId !== null) {
    try {
      let quizQ = supabase
        .from("question_attempts")
        .select("correct_answer")
        .eq("user_id", userId)
        .eq("question_id", String(sourceQuestionId));
      if (chapterId) {
        quizQ = quizQ.eq("chapter_id", String(chapterId).replace(/^lesson_/, "").trim());
      }
      const { data: quizRows } = await quizQ.limit(1);
      const firstQuiz = Array.isArray(quizRows) ? quizRows[0] : quizRows;
      if (firstQuiz && Number.isInteger(firstQuiz.correct_answer)) {
        authoritativeCorrect = firstQuiz.correct_answer;
        gradingSource = "recorded_quiz_attempt";
      }
    } catch {
      // Non-fatal
    }
  }

  if (authoritativeCorrect === null) {
    const err = new Error("Unable to verify guided retry answer key on server.");
    err.status = 400;
    throw err;
  }

  return {
    selectedAnswer: sel,
    correctAnswer: authoritativeCorrect,
    isCorrect: sel === authoritativeCorrect,
    gradingSource,
  };
}

module.exports = {
  RECOVERY_STATES,
  RECOVERY_STATE_LABELS,
  RECOVERY_EVENT_TYPES,
  RECOVERY_EVIDENCE_TYPES,
  RETENTION_WINDOW_MS,
  UNAVAILABLE_RECOVERY_MESSAGE,
  loadFreeAndPracticeBanks,
  collectUserExcludedHistory,
  issueVerificationSessionToken,
  verifyVerificationSessionToken,
  fetchUserRecoveryEvents,
  recordRecoveryEvent,
  resolveConceptRecoveryMap,
  selectIndependentRecoveryCandidate,
  findIndependentRecoveryQuestion,
  lookupRecoveryQuestionById,
  gradeIndependentRecoveryQuestion,
  gradeGuidedRetryQuestion,
  isFreeLesson,
};
