/**
 * Historical Quiz Integrity Audit & Safe Reconciliation Service (Phase 4.3)
 *
 * Guarantees:
 *   1. DRY-RUN BY DEFAULT: Never mutates inputs or external databases unless an explicit
 *      local dataset / staging target is passed with apply: true.
 *   2. PROVENANCE SAFETY:
 *      - Questions in SAFE_INDEX_REGRADABLE_IDS are re-evaluated deterministically against
 *        the authoritative server catalog (`chapterQuizCatalog.json`).
 *      - Option-shuffle recovery: If `selected_option_text` is present and matches an option
 *        in the current catalog metadata (`optionLookup`), matches by normalized text first.
 *      - Questions in OPTION_OR_STEM_REVISED_IDS are NEVER silently re-scored when option
 *        semantics changed (unless matched unambiguously by `selected_option_text`); they are
 *        classified as `AMBIGUOUS_OPTION_OR_STEM_REVISED` for explicit policy review.
 *      - Outdated `topic_id` tags (e.g. `injective-onto-quadratic` -> `function-injective-surjective`)
 *        are remapped cleanly without corrupting historical timestamps or unrelated fields.
 *   3. IDEMPOTENT & CHRONOLOGICAL RECOMPUTATION:
 *      Recomputing downstream analytics, weaknesses, recommendations, mastery, revision queue,
 *      Smart Coach, and Performance Insights preserves timestamps and produces 0 diff on repeat runs.
 */

const defaultCatalog = require("../data/chapterQuizCatalog.json");
const learningCatalog = require("../data/learningCatalog.json");
const slsAnalytics = require("./slsAnalytics");
const slsWeaknessEngine = require("./slsWeaknessEngine");
const slsRecommendationEngine = require("./slsRecommendationEngine");
const slsMasteryEngine = require("./slsMasteryEngine");
const slsRevisionEngine = require("./slsRevisionEngine");
const studentActionOrchestrator = require("./studentActionOrchestrator");
const studyCoachPresenter = require("./studyCoachPresenter");
const performanceInsightsService = require("./performanceInsightsService");
const { computeLatestQuizAccuracy } = require("./assessmentMetrics");

const SAFE_INDEX_REGRADABLE_IDS = new Set([
  "math_sets-q7",
  "math_perm_comb-q15",
  "math_3d_geo-q13",
  "math_3d_geo-q18",
  "math_stats-q13",
  "math_vec-q6",
  "chem_surface-q14",
  "chem_org_basics-q14",
  "chem_thermo-q14"
]);

const OPTION_OR_STEM_REVISED_IDS = new Set([
  "math_complex-q16",
  "math_trig-q17",
  "math_straight_lines-q15",
  "math_3d_geo-q15",
  "math_limits-q18",
  "math_diff-q15",
  "chem_org_basics-q11",
  "chem_basic_concepts-q13"
]);

function normalizeOptionText(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function resolveAuthoritativeQuestionOutcome({
  row,
  chapterCatalog,
  optionTextCatalog = null,
  requireQuestionVersion = false
}) {
  const catQ = row?.question_id ? chapterCatalog?.[row.question_id] : null;
  if (!catQ) {
    return {
      classification: "UNKNOWN_QUESTION_UNCHANGED",
      resolutionStatus: "UNRESOLVED",
      evidenceCategory: "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
      ambiguous: true,
      changed: false,
      nextCorrectAnswer: row?.correct_answer,
      nextTopicId: row?.topic_id,
      nextIsCorrect: Boolean(row?.is_correct),
      reason: "Question ID not present in current catalog; classified as UNRESOLVED."
    };
  }

  const authoritativeIdx = Number.isInteger(catQ.correctAnswerIndex)
    ? catQ.correctAnswerIndex
    : row?.correct_answer;
  const authoritativeTopic = catQ.topicId || row?.topic_id || "general";
  const topicChanged = Boolean(row?.topic_id && authoritativeTopic && row.topic_id !== authoritativeTopic);
  const selectedIdx = row?.selected_answer;
  const storedCorrectIdx = row?.correct_answer;
  const oldIsCorrect = Boolean(row?.is_correct);
  const hasMalformedSelection =
    selectedIdx !== null &&
    selectedIdx !== undefined &&
    selectedIdx !== -1 &&
    (!Number.isInteger(selectedIdx) || selectedIdx < 0 || selectedIdx > 3);

  const hasStoredVersion = Boolean(row?.question_version || row?.answer_key_version || row?.scoring_policy_version);
  if (requireQuestionVersion && !hasStoredVersion) {
    return {
      classification: "MISSING_QUESTION_VERSION",
      resolutionStatus: "UNRESOLVED",
      evidenceCategory: "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
      ambiguous: true,
      changed: false,
      nextCorrectAnswer: storedCorrectIdx,
      nextTopicId: row?.topic_id || authoritativeTopic,
      nextIsCorrect: oldIsCorrect,
      reason: "Original question/answer-key version is missing; classified as UNRESOLVED."
    };
  }

  if (hasMalformedSelection) {
    return {
      classification: "MISSING_OR_MALFORMED_SELECTION",
      resolutionStatus: "UNRESOLVED",
      evidenceCategory: "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
      ambiguous: true,
      changed: false,
      nextCorrectAnswer: storedCorrectIdx,
      nextTopicId: row?.topic_id || authoritativeTopic,
      nextIsCorrect: oldIsCorrect,
      reason: "Recorded selected_answer is missing or out of bounds; classified as UNRESOLVED."
    };
  }

  const optionEntries = optionTextCatalog?.[row.question_id]?.options;
  const hasStoredOptionText = typeof row?.selected_option_text === "string" && row.selected_option_text.trim().length > 0;
  const hasKeyMismatch = Number.isInteger(storedCorrectIdx) && storedCorrectIdx !== authoritativeIdx;

  // Missing selected_answer on a flagged historical row without selected_option_text cannot be guessed
  if ((selectedIdx === null || selectedIdx === undefined) && !hasStoredOptionText && hasKeyMismatch) {
    return {
      classification: "MISSING_SELECTED_ANSWER",
      resolutionStatus: "UNRESOLVED",
      evidenceCategory: "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
      ambiguous: true,
      changed: false,
      nextCorrectAnswer: storedCorrectIdx,
      nextTopicId: row?.topic_id || authoritativeTopic,
      nextIsCorrect: oldIsCorrect,
      reason: "Stored selected_answer and selected_option_text are missing for mismatched key; classified as UNRESOLVED."
    };
  }

  // Check if option-shuffle text matching is available & unambiguous
  if (hasStoredOptionText && Array.isArray(optionEntries) && optionEntries.length === 4) {
    const matchedIdx = optionEntries.findIndex(
      opt => normalizeOptionText(opt) === normalizeOptionText(row.selected_option_text)
    );
    if (matchedIdx !== -1) {
      const nextIsCorrect = matchedIdx === authoritativeIdx;
      const changed = nextIsCorrect !== oldIsCorrect || storedCorrectIdx !== authoritativeIdx || topicChanged;
      const wasTarget = SAFE_INDEX_REGRADABLE_IDS.has(row.question_id) || Boolean(row?.reconciled_at);
      return {
        classification: nextIsCorrect !== oldIsCorrect ? "OPTION_TEXT_MATCH_REGRADE" : (topicChanged ? "TOPIC_TAG_UPDATED" : "VERIFIED_MATCH"),
        resolutionStatus: !changed && wasTarget ? "ALREADY_CORRECTED" : (nextIsCorrect !== oldIsCorrect ? "REGRADED" : (topicChanged ? "TOPIC_UPDATED" : "VERIFIED_MATCH")),
        evidenceCategory: !changed && wasTarget
          ? "ALREADY_CORRECTED"
          : (nextIsCorrect && !oldIsCorrect)
            ? "CONFIRMED_INCORRECTLY_GRADED"
            : (!nextIsCorrect ? "CONFIRMED_GENUINELY_INCORRECT" : "ALREADY_CORRECTED"),
        ambiguous: false,
        changed,
        nextCorrectAnswer: authoritativeIdx,
        nextTopicId: authoritativeTopic,
        nextIsCorrect,
        reason: "Evaluated unambiguously via stored option text."
      };
    }
  }

  // Check explicit option_order / options_order permutation when randomized options were used
  const rawOrder = row?.option_order || row?.options_order;
  const isMarkedRandomized = Boolean(row?.options_shuffled || row?.is_randomized);
  let resolvedCanonicalIdx = selectedIdx;
  if (Array.isArray(rawOrder) && rawOrder.length === 4 && Number.isInteger(selectedIdx) && selectedIdx >= 0 && selectedIdx <= 3) {
    const displayedVal = rawOrder[selectedIdx];
    if (Number.isInteger(displayedVal) && displayedVal >= 0 && displayedVal <= 3) {
      resolvedCanonicalIdx = displayedVal;
    } else if (typeof displayedVal === "string" && Array.isArray(optionEntries) && optionEntries.length === 4) {
      const textIdx = optionEntries.findIndex(opt => normalizeOptionText(opt) === normalizeOptionText(displayedVal));
      if (textIdx === -1) {
        return {
          classification: "AMBIGUOUS_OPTION_MAPPING",
          resolutionStatus: "UNRESOLVED",
          evidenceCategory: "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
          ambiguous: true,
          changed: false,
          nextCorrectAnswer: storedCorrectIdx,
          nextTopicId: row?.topic_id || authoritativeTopic,
          nextIsCorrect: oldIsCorrect,
          reason: "Stored option_order label does not match current catalog options; classified as UNRESOLVED."
        };
      }
      resolvedCanonicalIdx = textIdx;
    } else {
      return {
        classification: "AMBIGUOUS_OPTION_MAPPING",
        resolutionStatus: "UNRESOLVED",
        evidenceCategory: "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
        ambiguous: true,
        changed: false,
        nextCorrectAnswer: storedCorrectIdx,
        nextTopicId: row?.topic_id || authoritativeTopic,
        nextIsCorrect: oldIsCorrect,
        reason: "Randomized option_order entry is invalid; classified as UNRESOLVED."
      };
    }
  } else if (isMarkedRandomized) {
    return {
      classification: "AMBIGUOUS_RANDOMIZED_OPTIONS",
      resolutionStatus: "UNRESOLVED",
      evidenceCategory: "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
      ambiguous: true,
      changed: false,
      nextCorrectAnswer: storedCorrectIdx,
      nextTopicId: row?.topic_id || authoritativeTopic,
      nextIsCorrect: oldIsCorrect,
      reason: "Attempt used randomized option ordering without option_order or selected_option_text; classified as UNRESOLVED."
    };
  }

  // Stem or option semantics changed materially -> flag UNRESOLVED, do not silently guess score changes
  if (OPTION_OR_STEM_REVISED_IDS.has(row.question_id)) {
    const hasMismatch = Number.isInteger(storedCorrectIdx) && storedCorrectIdx !== authoritativeIdx;
    return {
      classification: hasMismatch || topicChanged ? "AMBIGUOUS_OPTION_OR_STEM_REVISED" : "VERIFIED_MATCH",
      resolutionStatus: hasMismatch ? "UNRESOLVED" : (row?.reconciled_at ? "ALREADY_CORRECTED" : "VERIFIED_MATCH"),
      evidenceCategory: hasMismatch
        ? "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE"
        : (oldIsCorrect ? "ALREADY_CORRECTED" : "CONFIRMED_GENUINELY_INCORRECT"),
      ambiguous: hasMismatch,
      changed: !hasMismatch && topicChanged,
      nextCorrectAnswer: storedCorrectIdx,
      nextTopicId: hasMismatch ? row?.topic_id : authoritativeTopic,
      nextIsCorrect: oldIsCorrect,
      reason: "Options or stem revised meaningfully; classified UNRESOLVED unless unambiguous option text matches."
    };
  }

  const keyMismatch = Number.isInteger(storedCorrectIdx) && storedCorrectIdx !== authoritativeIdx;
  const isUnanswered = resolvedCanonicalIdx === null || resolvedCanonicalIdx === undefined || resolvedCanonicalIdx === -1;
  const expectedCorrect = !isUnanswered && resolvedCanonicalIdx === authoritativeIdx;
  const correctnessMismatch = expectedCorrect !== oldIsCorrect;

  if (keyMismatch || correctnessMismatch) {
    const isSafelyRegradable =
      SAFE_INDEX_REGRADABLE_IDS.has(row.question_id) ||
      (!keyMismatch && correctnessMismatch);
    if (!isSafelyRegradable) {
      return {
        classification: "INDEX_MISMATCH_REVIEW_REQUIRED",
        resolutionStatus: "UNRESOLVED",
        evidenceCategory: "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
        ambiguous: true,
        changed: false,
        nextCorrectAnswer: storedCorrectIdx,
        nextTopicId: row?.topic_id || authoritativeTopic,
        nextIsCorrect: oldIsCorrect,
        reason: "Stored correct_answer differs from catalog outside explicit safe-regrade allowlist; UNRESOLVED."
      };
    }

    return {
      classification: "SAFE_INDEX_REGRADE",
      resolutionStatus: "REGRADED",
      evidenceCategory: expectedCorrect && !oldIsCorrect
        ? "CONFIRMED_INCORRECTLY_GRADED"
        : !expectedCorrect
          ? "CONFIRMED_GENUINELY_INCORRECT"
          : "ALREADY_CORRECTED",
      ambiguous: false,
      changed: true,
      nextCorrectAnswer: authoritativeIdx,
      nextTopicId: authoritativeTopic,
      nextIsCorrect: expectedCorrect,
      reason: `Regraded against verified key index ${authoritativeIdx} (previously ${storedCorrectIdx}).`
    };
  }

  if (topicChanged) {
    return {
      classification: "TOPIC_TAG_UPDATED",
      resolutionStatus: "TOPIC_UPDATED",
      evidenceCategory: oldIsCorrect ? "ALREADY_CORRECTED" : "CONFIRMED_GENUINELY_INCORRECT",
      ambiguous: false,
      changed: true,
      nextCorrectAnswer: authoritativeIdx,
      nextTopicId: authoritativeTopic,
      nextIsCorrect: oldIsCorrect,
      reason: `Updated topic_id from ${row.topic_id} to ${authoritativeTopic}.`
    };
  }

  const wasTarget = SAFE_INDEX_REGRADABLE_IDS.has(row.question_id) || Boolean(row?.reconciled_at);
  return {
    classification: "VERIFIED_MATCH",
    resolutionStatus: wasTarget ? "ALREADY_CORRECTED" : "VERIFIED_MATCH",
    evidenceCategory: oldIsCorrect ? "ALREADY_CORRECTED" : "CONFIRMED_GENUINELY_INCORRECT",
    ambiguous: false,
    changed: false,
    nextCorrectAnswer: authoritativeIdx,
    nextTopicId: authoritativeTopic,
    nextIsCorrect: oldIsCorrect,
    reason: wasTarget ? "Already aligned with authoritative catalog." : "Matches authoritative catalog."
  };
}

function matchesFilter(row, target = {}) {
  if (Array.isArray(target.userIds) && target.userIds.length > 0 && !target.userIds.includes(row.user_id)) {
    return false;
  }
  if (Array.isArray(target.chapterIds) && target.chapterIds.length > 0) {
    const clean = String(row.chapter_id || "").replace(/^lesson_/, "");
    if (!target.chapterIds.includes(clean) && !target.chapterIds.includes(row.chapter_id)) return false;
  }
  if (Array.isArray(target.attemptIds) && target.attemptIds.length > 0) {
    const aid = row.quiz_attempt_id || row.id;
    if (!target.attemptIds.includes(aid)) return false;
  }
  if (Array.isArray(target.questionIds) && target.questionIds.length > 0 && row.question_id) {
    if (!target.questionIds.includes(row.question_id)) return false;
  }
  if (Array.isArray(target.quizVersions) && target.quizVersions.length > 0) {
    const rowVersion = row.answer_key_version || row.scoring_policy_version || null;
    if (!rowVersion || !target.quizVersions.includes(String(rowVersion))) return false;
  }
  return true;
}

function redactUserId(uid) {
  if (!uid) return "redacted";
  const s = String(uid);
  if (s.length <= 6) return `***${s.slice(-2)}`;
  return `user_***${s.slice(-6)}`;
}

function redactAuditReport(report) {
  if (!report || typeof report !== "object") return report;
  return {
    ...report,
    redacted: true,
    attemptChanges: (report.attemptChanges || []).map(a => ({
      ...a,
      userId: redactUserId(a.userId)
    }))
  };
}

function computeIntelligenceSnapshot({
  parentAttempts = [],
  questionAttempts = [],
  mockResults = [],
  mockQuestionAttempts = [],
  lessonSessions = [],
  revisions = [],
  evaluationTimestamp = Date.now(),
  catalog = learningCatalog
}) {
  const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);
  const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
  const recommendationsRes = slsRecommendationEngine.generateRecommendations(analyticsRes, weaknessRes, catalog);
  const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, catalog);
  const revisionQueue = slsRevisionEngine.buildRevisionQueue(
    masteryRes.mastery,
    recommendationsRes.recommendations,
    evaluationTimestamp
  );
  const actionPlan = studentActionOrchestrator.buildStudentActionPlan({
    slsRecommendations: recommendationsRes.recommendations,
    revisionQueue,
    slsMastery: masteryRes.mastery,
    activeLessons: lessonSessions,
    completedChapterIds: lessonSessions
      .filter(s => s && s.status === "completed")
      .map(s => String(s.chapter_id || "").replace(/^lesson_/, "")),
    evidence: {
      quizAttempts: parentAttempts,
      mockResults,
      lessonSessions,
      revisions
    }
  });
  const studyCoach = studyCoachPresenter.presentStudyCoach({
    actionPlan,
    quizAttempts: parentAttempts,
    mockResults,
    lessonSessions,
    revisions,
    questionAttempts
  });
  const performanceInsights = performanceInsightsService.calculatePerformanceInsights({
    userObj: {},
    parentAttempts,
    rawParentAttempts: parentAttempts,
    questionAttempts,
    mockResults,
    mockQuestionAttempts,
    lessonSessions,
    revisions,
    now: new Date(evaluationTimestamp),
    sources: {
      user: "available",
      sls: "available",
      mock: "available",
      revision: "available",
      lessonSessions: "available"
    }
  });

  return {
    analytics: analyticsRes,
    weaknesses: weaknessRes,
    recommendations: recommendationsRes,
    mastery: masteryRes,
    revisionQueue,
    actionPlan,
    studyCoach,
    performanceInsights
  };
}

/**
 * Audits and optionally reconciles (on an isolated copy) historical quiz attempts.
 * Always defaults to `dryRun: true` and `databaseModified: false`.
 */
function reconcileQuizAttempts({
  parentAttempts = [],
  questionAttempts = [],
  mockResults = [],
  mockQuestionAttempts = [],
  lessonSessions = [],
  revisions = [],
  target = {},
  apply = false,
  requireQuestionVersion = false,
  testUserIds = null,
  catalog = defaultCatalog,
  learningCat = learningCatalog,
  optionTextCatalog = null,
  evaluationTimestamp = Date.now(),
  reconciledAt = new Date().toISOString(),
  batchId = null
} = {}) {
  const beforeParentCopy = slsAnalytics.sortAttemptsChronologically(
    parentAttempts.map(a => ({ ...a }))
  );
  const beforeQuestionCopy = questionAttempts.map(q => ({ ...q }));

  const beforeSnapshot = computeIntelligenceSnapshot({
    parentAttempts: beforeParentCopy,
    questionAttempts: beforeQuestionCopy,
    mockResults,
    mockQuestionAttempts,
    lessonSessions,
    revisions,
    evaluationTimestamp,
    catalog: learningCat
  });

  const questionChanges = [];
  const ambiguousItems = [];
  const examinedAccounts = new Set();
  const affectedAccounts = new Set();
  let alreadyCorrectedCount = 0;
  let unresolvedCount = 0;
  let regradableCount = 0;
  let genuinelyIncorrectCount = 0;
  const testUserIdSet = new Set(Array.isArray(testUserIds) ? testUserIds : []);

  const nextQuestionAttempts = beforeQuestionCopy.map(row => {
    if (row?.user_id) examinedAccounts.add(String(row.user_id));
    if (!matchesFilter(row, target)) return { ...row };
    const cleanCh = String(row.chapter_id || "").replace(/^lesson_/, "");
    const chCat = catalog?.[cleanCh]?.questions || {};
    const resolution = resolveAuthoritativeQuestionOutcome({
      row,
      chapterCatalog: chCat,
      optionTextCatalog,
      requireQuestionVersion
    });

    if (resolution.resolutionStatus === "ALREADY_CORRECTED") {
      alreadyCorrectedCount += 1;
    }
    if (resolution.evidenceCategory === "CONFIRMED_INCORRECTLY_GRADED") {
      regradableCount += 1;
    } else if (resolution.evidenceCategory === "CONFIRMED_GENUINELY_INCORRECT") {
      genuinelyIncorrectCount += 1;
    }
    if (resolution.ambiguous || resolution.resolutionStatus === "UNRESOLVED") {
      unresolvedCount += 1;
      ambiguousItems.push({
        quiz_attempt_id: row.quiz_attempt_id,
        question_id: row.question_id,
        classification: resolution.classification,
        resolutionStatus: "UNRESOLVED",
        evidenceCategory: resolution.evidenceCategory || "AMBIGUOUS_OR_INSUFFICIENT_EVIDENCE",
        reason: resolution.reason
      });
    }

    if (!resolution.changed) {
      return { ...row };
    }

    if (row?.user_id) affectedAccounts.add(String(row.user_id));
    const updated = {
      ...row,
      correct_answer: resolution.nextCorrectAnswer,
      topic_id: resolution.nextTopicId,
      is_correct: resolution.nextIsCorrect
    };
    if (apply) {
      updated.reconciled_at = reconciledAt;
      updated.grading_status = resolution.classification;
    }

    questionChanges.push({
      quiz_attempt_id: row.quiz_attempt_id,
      user_id: row.user_id,
      chapter_id: row.chapter_id,
      question_id: row.question_id,
      classification: resolution.classification,
      evidenceCategory: resolution.evidenceCategory,
      oldCorrectAnswer: row.correct_answer,
      newCorrectAnswer: resolution.nextCorrectAnswer,
      oldIsCorrect: Boolean(row.is_correct),
      newIsCorrect: resolution.nextIsCorrect,
      oldTopicId: row.topic_id,
      newTopicId: resolution.nextTopicId,
      scoreDeltaForStudent: (resolution.nextIsCorrect ? 1 : 0) - (Boolean(row.is_correct) ? 1 : 0),
      reason: resolution.reason
    });

    return updated;
  });

  // Group reconciled question rows by quiz_attempt_id to recompute parent attempts safely
  const questionsByAttemptId = new Map();
  nextQuestionAttempts.forEach(q => {
    if (!q.quiz_attempt_id) return;
    if (!questionsByAttemptId.has(q.quiz_attempt_id)) {
      questionsByAttemptId.set(q.quiz_attempt_id, []);
    }
    questionsByAttemptId.get(q.quiz_attempt_id).push(q);
  });

  const attemptChanges = [];
  const resolvedBatchId = batchId || `recon_${Date.now()}`;
  const nextParentAttempts = beforeParentCopy.map(parent => {
    if (!matchesFilter(parent, target)) return { ...parent };
    const children = questionsByAttemptId.get(parent.id);
    if (!children || children.length === 0) return { ...parent };

    const totalQuestions = Number(parent.total_questions) || children.length;
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    children.forEach(c => {
      const isUnans = c.selected_answer === null || c.selected_answer === undefined || c.selected_answer === -1;
      if (isUnans) unanswered += 1;
      else if (c.is_correct) correct += 1;
      else wrong += 1;
    });

    // Preserve partial counts if child count < totalQuestions
    if (children.length < totalQuestions && Number.isInteger(parent.correct_answers)) {
      const attemptQuestionChanges = questionChanges.filter(ch => String(ch.quiz_attempt_id) === String(parent.id));
      const delta = attemptQuestionChanges.reduce((sum, ch) => sum + ch.scoreDeltaForStudent, 0);
      correct = Math.max(0, Math.min(totalQuestions, Number(parent.correct_answers) + delta));
      unanswered = Math.max(0, Number(parent.unanswered_answers) || 0);
      wrong = Math.max(0, totalQuestions - correct - unanswered);
    }

    const nextAccuracy = totalQuestions > 0
      ? parseFloat(((correct / totalQuestions) * 100).toFixed(2))
      : 0;
    const oldLatest = computeLatestQuizAccuracy(parent);
    const parentChanged =
      correct !== Number(parent.correct_answers) ||
      wrong !== Number(parent.wrong_answers) ||
      unanswered !== Number(parent.unanswered_answers) ||
      Math.abs(nextAccuracy - Number(parent.accuracy || oldLatest.exact)) > 0.01;

    if (!parentChanged) {
      return { ...parent };
    }

    const updatedParent = {
      ...parent,
      correct_answers: correct,
      wrong_answers: wrong,
      unanswered_answers: unanswered,
      accuracy: nextAccuracy
    };
    if (apply) {
      updatedParent.reconciled_at = reconciledAt;
      updatedParent.reconciliation_batch_id = resolvedBatchId;
    }

    attemptChanges.push({
      attemptId: parent.id,
      userId: parent.user_id,
      chapterId: parent.chapter_id,
      completedAt: parent.completed_at || parent.created_at || null,
      oldCorrect: Number(parent.correct_answers),
      newCorrect: correct,
      oldWrong: Number(parent.wrong_answers),
      newWrong: wrong,
      oldAccuracy: Number(parent.accuracy),
      newAccuracy: nextAccuracy
    });

    return updatedParent;
  });

  const afterSnapshot = computeIntelligenceSnapshot({
    parentAttempts: nextParentAttempts,
    questionAttempts: nextQuestionAttempts,
    mockResults,
    mockQuestionAttempts,
    lessonSessions,
    revisions,
    evaluationTimestamp,
    catalog: learningCat
  });

  const hasTargetFilter = Boolean(
    (Array.isArray(target.userIds) && target.userIds.length > 0) ||
    (Array.isArray(target.chapterIds) && target.chapterIds.length > 0) ||
    (Array.isArray(target.attemptIds) && target.attemptIds.length > 0) ||
    (Array.isArray(target.questionIds) && target.questionIds.length > 0) ||
    (Array.isArray(target.quizVersions) && target.quizVersions.length > 0)
  );

  const beforeSummarySnap = hasTargetFilter
    ? computeIntelligenceSnapshot({
        parentAttempts: beforeParentCopy.filter(a => matchesFilter(a, target)),
        questionAttempts: beforeQuestionCopy.filter(q => matchesFilter(q, target)),
        mockResults,
        mockQuestionAttempts,
        lessonSessions,
        revisions,
        evaluationTimestamp,
        catalog: learningCat
      })
    : beforeSnapshot;

  const afterSummarySnap = hasTargetFilter
    ? computeIntelligenceSnapshot({
        parentAttempts: nextParentAttempts.filter(a => matchesFilter(a, target)),
        questionAttempts: nextQuestionAttempts.filter(q => matchesFilter(q, target)),
        mockResults,
        mockQuestionAttempts,
        lessonSessions,
        revisions,
        evaluationTimestamp,
        catalog: learningCat
      })
    : afterSnapshot;

  beforeParentCopy.forEach(p => {
    if (p?.user_id) examinedAccounts.add(String(p.user_id));
  });

  const auditReport = {
    dryRun: !apply,
    applyRequested: Boolean(apply),
    databaseModified: false, // Service operates purely in memory unless caller executes explicit DB writes
    reconciledAt,
    batchId: resolvedBatchId,
    examinedAccountCount: examinedAccounts.size,
    affectedAccountCount: affectedAccounts.size,
    scannedAttemptCount: beforeParentCopy.length,
    scannedQuestionCount: beforeQuestionCopy.length,
    changedQuestionCount: questionChanges.length,
    changedAttemptCount: attemptChanges.length,
    regradableCount,
    genuinelyIncorrectCount,
    alreadyCorrectedCount,
    unresolvedCount,
    ambiguousCount: ambiguousItems.length,
    populationBreakdown: testUserIdSet.size > 0
      ? {
          testAccountChanges: questionChanges.filter(c => c.user_id && testUserIdSet.has(String(c.user_id))).length,
          remainingPopulationChanges: questionChanges.filter(c => !c.user_id || !testUserIdSet.has(String(c.user_id))).length
        }
      : undefined,
    questionChanges: questionChanges.map(({ user_id, ...rest }) => rest),
    attemptChanges,
    ambiguousItems,
    unresolvedItems: ambiguousItems,
    summaryDiff: {
      scopedToTarget: hasTargetFilter,
      before: {
        overallAccuracyExact: beforeSummarySnap.analytics.analytics?.overall?.overallAccuracy ?? 0,
        overallAccuracyRounded: Math.round(beforeSummarySnap.analytics.analytics?.overall?.overallAccuracy ?? 0),
        totalCorrect: beforeSummarySnap.analytics.analytics?.overall?.totalCorrect ?? 0,
        totalQuestionsAttempted: beforeSummarySnap.analytics.analytics?.overall?.totalQuestionsAttempted ?? 0,
        distinctQuestionsAttempted: beforeSummarySnap.analytics.analytics?.overall?.distinctQuestionsAttempted ?? 0,
        studyStreak: beforeSummarySnap.performanceInsights?.overview?.studyStreak ?? 0,
        mastery: beforeSummarySnap.mastery.mastery
          .filter(m => m.attemptCount > 0)
          .map(m => ({ chapterId: m.chapterId, state: m.state, masteryScore: m.masteryScore, trend: m.trend })),
        weakTopics: (beforeSummarySnap.weaknesses.weaknessAnalysis?.weakTopics || [])
          .filter(t => t.severity !== "none")
          .map(t => ({ topicId: t.topicId, accuracy: t.accuracy, severity: t.severity })),
        conceptsToRevisit: (beforeSummarySnap.weaknesses.weaknessAnalysis?.conceptsToRevisit || [])
          .map(c => ({ topicId: c.topicId, accuracy: c.accuracy }))
      },
      after: {
        overallAccuracyExact: afterSummarySnap.analytics.analytics?.overall?.overallAccuracy ?? 0,
        overallAccuracyRounded: Math.round(afterSummarySnap.analytics.analytics?.overall?.overallAccuracy ?? 0),
        totalCorrect: afterSummarySnap.analytics.analytics?.overall?.totalCorrect ?? 0,
        totalQuestionsAttempted: afterSummarySnap.analytics.analytics?.overall?.totalQuestionsAttempted ?? 0,
        distinctQuestionsAttempted: afterSummarySnap.analytics.analytics?.overall?.distinctQuestionsAttempted ?? 0,
        studyStreak: afterSummarySnap.performanceInsights?.overview?.studyStreak ?? 0,
        mastery: afterSummarySnap.mastery.mastery
          .filter(m => m.attemptCount > 0)
          .map(m => ({ chapterId: m.chapterId, state: m.state, masteryScore: m.masteryScore, trend: m.trend })),
        weakTopics: (afterSummarySnap.weaknesses.weaknessAnalysis?.weakTopics || [])
          .filter(t => t.severity !== "none")
          .map(t => ({ topicId: t.topicId, accuracy: t.accuracy, severity: t.severity })),
        conceptsToRevisit: (afterSummarySnap.weaknesses.weaknessAnalysis?.conceptsToRevisit || [])
          .map(c => ({ topicId: c.topicId, accuracy: c.accuracy }))
      }
    }
  };

  return {
    auditReport,
    reconciledParentAttempts: apply ? nextParentAttempts : beforeParentCopy,
    reconciledQuestionAttempts: apply ? nextQuestionAttempts : beforeQuestionCopy,
    candidateParentAttempts: nextParentAttempts,
    candidateQuestionAttempts: nextQuestionAttempts,
    beforeSnapshot,
    afterSnapshot
  };
}

module.exports = {
  SAFE_INDEX_REGRADABLE_IDS,
  OPTION_OR_STEM_REVISED_IDS,
  resolveAuthoritativeQuestionOutcome,
  reconcileQuizAttempts,
  computeIntelligenceSnapshot,
  redactAuditReport
};
