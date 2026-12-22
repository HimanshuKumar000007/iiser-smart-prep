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
  optionTextCatalog = null
}) {
  const catQ = row?.question_id ? chapterCatalog?.[row.question_id] : null;
  if (!catQ) {
    return {
      classification: "UNKNOWN_QUESTION_UNCHANGED",
      resolutionStatus: "UNRESOLVED",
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

  if (hasMalformedSelection) {
    return {
      classification: "MISSING_OR_MALFORMED_SELECTION",
      resolutionStatus: "UNRESOLVED",
      ambiguous: true,
      changed: false,
      nextCorrectAnswer: storedCorrectIdx,
      nextTopicId: row?.topic_id || authoritativeTopic,
      nextIsCorrect: oldIsCorrect,
      reason: "Recorded selected_answer is missing or out of bounds; classified as UNRESOLVED."
    };
  }

  // Check if option-shuffle text matching is available & unambiguous
  const optionEntries = optionTextCatalog?.[row.question_id]?.options;
  const hasStoredOptionText = typeof row?.selected_option_text === "string" && row.selected_option_text.trim().length > 0;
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
        ambiguous: false,
        changed,
        nextCorrectAnswer: authoritativeIdx,
        nextTopicId: authoritativeTopic,
        nextIsCorrect,
        reason: "Evaluated unambiguously via stored option text."
      };
    }
  }

  // Stem or option semantics changed materially -> flag UNRESOLVED, do not silently guess score changes
  if (OPTION_OR_STEM_REVISED_IDS.has(row.question_id)) {
    const hasMismatch = Number.isInteger(storedCorrectIdx) && storedCorrectIdx !== authoritativeIdx;
    return {
      classification: hasMismatch || topicChanged ? "AMBIGUOUS_OPTION_OR_STEM_REVISED" : "VERIFIED_MATCH",
      resolutionStatus: hasMismatch ? "UNRESOLVED" : (row?.reconciled_at ? "ALREADY_CORRECTED" : "VERIFIED_MATCH"),
      ambiguous: hasMismatch,
      changed: !hasMismatch && topicChanged,
      nextCorrectAnswer: storedCorrectIdx,
      nextTopicId: hasMismatch ? row?.topic_id : authoritativeTopic,
      nextIsCorrect: oldIsCorrect,
      reason: "Options or stem revised meaningfully; classified UNRESOLVED unless unambiguous option text matches."
    };
  }

  const keyMismatch = Number.isInteger(storedCorrectIdx) && storedCorrectIdx !== authoritativeIdx;
  const isUnanswered = selectedIdx === null || selectedIdx === undefined || selectedIdx === -1;
  const expectedCorrect = !isUnanswered && selectedIdx === authoritativeIdx;
  const correctnessMismatch = expectedCorrect !== oldIsCorrect;

  if (keyMismatch || correctnessMismatch) {
    const isSafelyRegradable =
      SAFE_INDEX_REGRADABLE_IDS.has(row.question_id) ||
      (!keyMismatch && correctnessMismatch);
    if (!isSafelyRegradable) {
      return {
        classification: "INDEX_MISMATCH_REVIEW_REQUIRED",
        resolutionStatus: "UNRESOLVED",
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
    questionAttempts,
    mockResults,
    mockQuestionAttempts,
    lessonSessions,
    revisions,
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
  let alreadyCorrectedCount = 0;
  let unresolvedCount = 0;
  const nextQuestionAttempts = beforeQuestionCopy.map(row => {
    if (!matchesFilter(row, target)) return { ...row };
    const cleanCh = String(row.chapter_id || "").replace(/^lesson_/, "");
    const chCat = catalog?.[cleanCh]?.questions || {};
    const resolution = resolveAuthoritativeQuestionOutcome({
      row,
      chapterCatalog: chCat,
      optionTextCatalog
    });

    if (resolution.resolutionStatus === "ALREADY_CORRECTED") {
      alreadyCorrectedCount += 1;
    }
    if (resolution.ambiguous || resolution.resolutionStatus === "UNRESOLVED") {
      unresolvedCount += 1;
      ambiguousItems.push({
        quiz_attempt_id: row.quiz_attempt_id,
        question_id: row.question_id,
        classification: resolution.classification,
        resolutionStatus: "UNRESOLVED",
        reason: resolution.reason
      });
    }

    if (!resolution.changed) {
      return { ...row };
    }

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
      chapter_id: row.chapter_id,
      question_id: row.question_id,
      classification: resolution.classification,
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

  const auditReport = {
    dryRun: !apply,
    applyRequested: Boolean(apply),
    databaseModified: false, // Service operates purely in memory unless caller executes explicit DB writes
    reconciledAt,
    batchId: resolvedBatchId,
    scannedAttemptCount: beforeParentCopy.length,
    scannedQuestionCount: beforeQuestionCopy.length,
    changedQuestionCount: questionChanges.length,
    changedAttemptCount: attemptChanges.length,
    alreadyCorrectedCount,
    unresolvedCount,
    ambiguousCount: ambiguousItems.length,
    questionChanges,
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
