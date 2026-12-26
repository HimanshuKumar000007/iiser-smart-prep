/**
 * Phase 9.1 Concept Recovery Lifecycle Service
 *
 * Separately tracks concept recovery evidence without modifying historical
 * mock scores, chapter quiz counts, or numerical mastery formulas:
 *
 *   UNASSESSED -> NEEDS_REVIEW / RECURRING_WEAKNESS -> REVISION_COMPLETED
 *   -> GUIDED_RETRY_PASSED -> RECOVERY_DEMONSTRATED -> RETENTION_PENDING -> RETENTION_VERIFIED
 */

const fs = require("node:fs");
const path = require("node:path");
const { normalizeChapterId, normalizeTopicId } = require("./assessmentClassifier");
const { normalizeRegistryChapterId, resolveChapterEntry } = require("./chapterRegistry");
const { isFreeLesson, isFreeQuick } = require("./starterAccess");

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

let cachedFullMock01 = null;
let cachedQuickQuestions = null;
let cachedPyqQuestions = null;

function loadFreeAndPracticeBanks() {
  if (!cachedFullMock01) {
    try {
      cachedFullMock01 = JSON.parse(
        fs.readFileSync(path.join(__dirname, "../../frontend/src/data/mockTests/iat_full_01.json"), "utf8")
      );
    } catch {
      cachedFullMock01 = { questions: [] };
    }
  }
  if (!cachedQuickQuestions) {
    try {
      cachedQuickQuestions = require("../data/quickMockQuestions.json");
    } catch {
      cachedQuickQuestions = {};
    }
  }
  if (!cachedPyqQuestions) {
    try {
      cachedPyqQuestions = require("../data/pyqQuestions.json");
    } catch {
      cachedPyqQuestions = [];
    }
  }
  return {
    fullMock01: cachedFullMock01,
    quickQuestions: cachedQuickQuestions,
    pyqQuestions: cachedPyqQuestions,
  };
}

function isMissingRecoveryTableError(err) {
  if (!err) return false;
  const code = String(err.code || "");
  const msg = String(err.message || err.details || err.hint || "").toLowerCase();
  return (
    code === "42P01" ||
    code === "PGRST205" ||
    code === "42703" ||
    msg.includes("student_concept_recovery_events") && (msg.includes("does not exist") || msg.includes("schema cache"))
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

    let lastMissMs = latestFormalOutcome === "incorrect" ? Math.max(1, latestFormalMs) : 0;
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
    const revVerifiedByQuiz = Boolean(
      (t.resolvedInLatestAttempt || latestFormalOutcome === "correct") &&
      (rev?.isRetentionVerified || (lastRetentionPassMs > 0 && lastRetentionPassMs >= lastMissMs))
    );

    let status = RECOVERY_STATES.UNASSESSED;
    const isUnassessedOnly = answeredCount === 0 && independentPassCount === 0 && wrongCount === 0 && evs.length === 0;

    if (isUnassessedOnly) {
      status = RECOVERY_STATES.UNASSESSED;
    } else if (revVerifiedByQuiz || (lastRetentionPassMs > 0 && lastRetentionPassMs >= lastMissMs)) {
      status = RECOVERY_STATES.RETENTION_VERIFIED;
    } else if (t.resolvedInLatestAttempt || (latestFormalOutcome === "correct" && wrongCount > 0 && lastIndependentPassMs === 0)) {
      // Latest chapter quiz resolved previous miss; awaiting 24h+ spaced retention check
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
    } else if (wrongCount >= 2 || distinctQuestions >= 2 && (t.accuracy ?? 100) < 60) {
      status = RECOVERY_STATES.RECURRING_WEAKNESS;
    } else if (wrongCount > 0 || latestFormalOutcome === "incorrect") {
      status = RECOVERY_STATES.NEEDS_REVIEW;
    } else if (answeredCount > 0 && (t.accuracy ?? 0) >= 85) {
      status = RECOVERY_STATES.RECOVERY_DEMONSTRATED;
    }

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

/**
 * Finds an independent fresh practice question for a concept/chapter while
 * excluding the exact failed question ID and honouring Free vs Pro boundaries.
 */
function findIndependentRecoveryQuestion({
  chapterId,
  topicId,
  excludeQuestionIds = [],
  isPro = false,
} = {}) {
  const canonicalChapter = normalizeChapterId(normalizeRegistryChapterId(chapterId));
  const canonicalTopic = normalizeTopicId(topicId, canonicalChapter);
  const excluded = new Set((excludeQuestionIds || []).map((id) => String(id).trim()).filter(Boolean));
  const { fullMock01, quickQuestions, pyqQuestions } = loadFreeAndPracticeBanks();
  const entry = resolveChapterEntry(canonicalChapter, isPro);

  const candidates = [];

  // 1. Free Full Mock 01 questions (available to all signed-in students, distinct question IDs)
  for (const q of fullMock01?.questions || []) {
    if (!q || excluded.has(String(q.id)) || excluded.has(`iat_full_01::${q.id}`)) continue;
    const qChap = normalizeChapterId(normalizeRegistryChapterId(q.chapterId));
    const qTopic = normalizeTopicId(q.topicId, qChap);
    if (qChap !== canonicalChapter && qChap !== entry.quickMock?.targetChapterId) continue;
    const topicExact = canonicalTopic && qTopic === canonicalTopic;
    candidates.push({
      id: `iat_full_01::${q.id}`,
      rawQuestionId: String(q.id),
      sourceType: "iat_full_01",
      chapterId: canonicalChapter,
      sourceChapterId: qChap,
      topicId: qTopic || canonicalTopic,
      subject: q.subject || entry.subject,
      question: q.question,
      image: q.image || null,
      options: q.options || [],
      correctAnswer: q.correct,
      explanation: q.explanation || "",
      difficulty: (q.difficulty || "medium").toLowerCase(),
      matchScope: topicExact ? "exact_topic" : "chapter_practice",
      priority: topicExact ? 1 : 2,
    });
  }

  // 2. Quick Mock questions (Variant 1 free for all users; Variants 2-4 for Pro)
  const searchChapterIds = [canonicalChapter, entry.quickMock?.targetChapterId].filter(Boolean);
  for (const targetChap of [...new Set(searchChapterIds)]) {
    for (let variant = 1; variant <= 4; variant++) {
      const qmId = `qm_${targetChap}_${String(variant).padStart(2, "0")}`;
      if (!isPro && !isFreeQuick(qmId)) continue;
      const list = quickQuestions?.[qmId] || [];
      for (const q of list) {
        const qId = String(q.id || `${qmId}_${q.sourceId || ""}`);
        if (!q || excluded.has(qId) || excluded.has(String(q.sourceId || ""))) continue;
        candidates.push({
          id: qId,
          rawQuestionId: qId,
          sourceType: "quick_mock_bank",
          chapterId: canonicalChapter,
          sourceChapterId: targetChap,
          topicId: canonicalTopic || targetChap,
          subject: q.subject || entry.subject,
          question: q.question,
          image: q.image || null,
          options: q.options || [],
          correctAnswer: q.correct,
          explanation: q.explanation || "",
          difficulty: (q.difficulty || "medium").toLowerCase(),
          matchScope: targetChap === canonicalChapter ? "chapter_practice" : "closest_chapter",
          priority: targetChap === canonicalChapter ? 3 : 4,
        });
      }
    }
  }

  // 3. Free 2017 PYQ (or all PYQs for Pro)
  for (const q of Array.isArray(pyqQuestions) ? pyqQuestions : []) {
    if (!q || excluded.has(String(q.id))) continue;
    if (!isPro && Number(q.year) !== 2017) continue;
    const qChap = normalizeChapterId(normalizeRegistryChapterId(q.chapterId || q.chapterTitle));
    if (qChap !== canonicalChapter && qChap !== entry.quickMock?.targetChapterId) continue;
    candidates.push({
      id: String(q.id),
      rawQuestionId: String(q.id),
      sourceType: "pyq_bank",
      chapterId: canonicalChapter,
      sourceChapterId: qChap,
      topicId: normalizeTopicId(q.topicId, qChap) || canonicalTopic,
      subject: q.subject || entry.subject,
      question: q.question,
      image: q.image || null,
      options: q.options || [],
      correctAnswer: q.correct,
      explanation: q.explanation || "",
      difficulty: (q.difficulty || "medium").toLowerCase(),
      matchScope: qChap === canonicalChapter ? "chapter_practice" : "closest_chapter",
      priority: 5,
    });
  }

  candidates.sort((a, b) => a.priority - b.priority || String(a.id).localeCompare(String(b.id)));
  return candidates[0] || null;
}

function gradeIndependentRecoveryQuestion({ questionId, chapterId, topicId, selectedAnswer, isPro = false } = {}) {
  const canonicalChapter = normalizeChapterId(normalizeRegistryChapterId(chapterId));
  const { fullMock01, quickQuestions, pyqQuestions } = loadFreeAndPracticeBanks();

  let matched = null;
  const qIdStr = String(questionId || "");
  if (qIdStr.startsWith("iat_full_01::")) {
    const rawNum = qIdStr.slice("iat_full_01::".length);
    const found = (fullMock01?.questions || []).find((q) => String(q.id) === rawNum);
    if (found) matched = { correct: found.correct, explanation: found.explanation || "" };
  } else {
    for (const [qmId, list] of Object.entries(quickQuestions || {})) {
      const found = (Array.isArray(list) ? list : []).find((q) => String(q.id) === qIdStr);
      if (found) {
        if (!isPro && !isFreeQuick(qmId)) {
          throw new Error("Pro Pass required for this practice set");
        }
        matched = { correct: found.correct, explanation: found.explanation || "" };
        break;
      }
    }
    if (!matched) {
      const pyqMatch = (Array.isArray(pyqQuestions) ? pyqQuestions : []).find((q) => String(q.id) === qIdStr);
      if (pyqMatch) {
        if (!isPro && Number(pyqMatch.year) !== 2017) {
          throw new Error("Pro Pass required for this archive question");
        }
        matched = { correct: pyqMatch.correct, explanation: pyqMatch.explanation || "" };
      }
    }
  }

  if (!matched) return null;
  const selected = Number(selectedAnswer);
  const isCorrect = Number.isInteger(selected) && selected === matched.correct;
  return {
    questionId: qIdStr,
    chapterId: canonicalChapter,
    topicId: normalizeTopicId(topicId, canonicalChapter),
    selectedAnswer: selected,
    correctAnswer: matched.correct,
    isCorrect,
    explanation: matched.explanation,
  };
}

module.exports = {
  RECOVERY_STATES,
  RECOVERY_STATE_LABELS,
  RECOVERY_EVENT_TYPES,
  RECOVERY_EVIDENCE_TYPES,
  RETENTION_WINDOW_MS,
  fetchUserRecoveryEvents,
  recordRecoveryEvent,
  resolveConceptRecoveryMap,
  findIndependentRecoveryQuestion,
  gradeIndependentRecoveryQuestion,
  isFreeLesson,
};
