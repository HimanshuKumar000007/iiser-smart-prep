/**
 * Shared Assessment Metrics Contract (Phase 4.3)
 *
 * Establishes non-interchangeable metric definitions and calculations across:
 *   - slsAnalytics
 *   - slsWeaknessEngine
 *   - slsRecommendationEngine
 *   - slsMasteryEngine
 *   - slsRevisionEngine
 *   - performanceInsightsService
 *   - studyCoachPresenter
 *   - QuizResultsScreen & Dashboard UI
 */

const TIMING_RELIABILITY = Object.freeze({
  ACTIVE_VERIFIED: "ACTIVE_VERIFIED",
  ACTIVE_WITH_EXCLUSIONS: "ACTIVE_WITH_EXCLUSIONS",
  INACTIVE_TIME_FLAGGED: "INACTIVE_TIME_FLAGGED",
  LEGACY_WALL_CLOCK: "LEGACY_WALL_CLOCK"
});

const METRIC_DEFINITIONS = Object.freeze({
  latestQuizAccuracy: Object.freeze({
    key: "latestQuizAccuracy",
    label: "Latest Quiz Accuracy",
    formula: "(latest.correct / latest.totalQuestions) * 100",
    scope: "ATTEMPT",
    interchangeableWith: []
  }),
  cumulativeChapterAccuracy: Object.freeze({
    key: "cumulativeChapterAccuracy",
    label: "Cumulative Chapter Accuracy",
    formula: "(sum(attempt.correct) / sum(attempt.totalQuestions)) * 100 across comparable chapter attempts",
    scope: "CHAPTER",
    interchangeableWith: []
  }),
  topicAccuracy: Object.freeze({
    key: "topicAccuracy",
    label: "Topic Accuracy",
    formula: "(sum(topic.correct) / sum(topic.attempts)) * 100",
    scope: "TOPIC",
    interchangeableWith: []
  }),
  difficultyAccuracy: Object.freeze({
    key: "difficultyAccuracy",
    label: "Difficulty Accuracy",
    formula: "(sum(difficulty.correct) / sum(difficulty.attempts)) * 100",
    scope: "DIFFICULTY",
    interchangeableWith: []
  }),
  subjectPracticeAccuracy: Object.freeze({
    key: "subjectPracticeAccuracy",
    label: "Subject Practice Accuracy",
    formula: "(correct / totalAnswered) * 100 across chapter quizzes and PYQs",
    scope: "SUBJECT",
    interchangeableWith: []
  }),
  fullMockAccuracy: Object.freeze({
    key: "fullMockAccuracy",
    label: "Full Mock Accuracy",
    formula: "(correct / (correct + wrong)) * 100 across full-length mocks excluding quick mocks and lesson markers",
    scope: "MOCK",
    interchangeableWith: []
  }),
  chapterMasteryScore: Object.freeze({
    key: "chapterMasteryScore",
    label: "Chapter Mastery Score",
    formula: "weightedAccuracy*0.50 + consistency*0.20 + improvement*0.15 + evidence*0.15 (0-100)",
    scope: "CHAPTER",
    interchangeableWith: []
  }),
  syllabusCoverage: Object.freeze({
    key: "syllabusCoverage",
    label: "Syllabus Coverage",
    formula: "completedChapters / totalCatalogChapters",
    scope: "SYLLABUS",
    interchangeableWith: []
  }),
  distinctQuestionsSeen: Object.freeze({
    key: "distinctQuestionsSeen",
    label: "Distinct Questions Seen",
    formula: "count(distinct (chapter_id, question_id)) across chapter attempts",
    scope: "GLOBAL",
    interchangeableWith: []
  }),
  eligibleScoredResponses: Object.freeze({
    key: "eligibleScoredResponses",
    label: "Eligible Scored Responses",
    formula: "count(responses where selected_answer is not null and != -1)",
    scope: "GLOBAL",
    interchangeableWith: []
  }),
  overallReadiness: Object.freeze({
    key: "overallReadiness",
    label: "Overall Exam Readiness",
    formula: "Evidence-gated State Model A-E composite requiring full-length mocks for estimate unlock",
    scope: "EXAM",
    interchangeableWith: []
  }),
  confidenceLevel: Object.freeze({
    key: "confidenceLevel",
    label: "Evidence Confidence Level",
    formula: "NONE | LIMITED | SUFFICIENT | STRONG",
    scope: "GLOBAL",
    interchangeableWith: []
  })
});

function roundPct(numerator, denominator) {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator <= 0) {
    return null;
  }
  return Math.round((numerator / denominator) * 100);
}

function exactPct(numerator, denominator) {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator <= 0) {
    return 0;
  }
  return Number(((numerator / denominator) * 100).toFixed(2));
}

function computeLatestQuizAccuracy(attempt) {
  if (!attempt) {
    return {
      scope: "ATTEMPT",
      exact: 0,
      rounded: 0,
      correct: 0,
      wrong: 0,
      skipped: 0,
      answered: 0,
      totalQuestions: 0,
      answeredAccuracyExact: null
    };
  }
  const correct = Math.max(0, Number(attempt.correct_answers ?? attempt.correct) || 0);
  const wrong = Math.max(0, Number(attempt.wrong_answers ?? attempt.wrong) || 0);
  const skipped = Math.max(0, Number(attempt.unanswered_answers ?? attempt.skipped) || 0);
  const totalQuestions = Math.max(0, Number(attempt.total_questions ?? attempt.totalQuestions) || (correct + wrong + skipped));
  const answered = correct + wrong;
  return {
    scope: "ATTEMPT",
    exact: exactPct(correct, totalQuestions),
    rounded: roundPct(correct, totalQuestions) ?? 0,
    correct,
    wrong,
    skipped,
    answered,
    totalQuestions,
    answeredAccuracyExact: answered > 0 ? exactPct(correct, answered) : null
  };
}

function computeCumulativeChapterAccuracy(attempts = []) {
  const valid = (Array.isArray(attempts) ? attempts : []).filter(a => a && Number(a.total_questions ?? a.totalQuestions) > 0);
  const totalCorrect = valid.reduce((sum, a) => sum + Math.max(0, Number(a.correct_answers ?? a.correct) || 0), 0);
  const totalWrong = valid.reduce((sum, a) => sum + Math.max(0, Number(a.wrong_answers ?? a.wrong) || 0), 0);
  const totalQuestions = valid.reduce((sum, a) => sum + Math.max(0, Number(a.total_questions ?? a.totalQuestions) || 0), 0);
  return {
    scope: "CHAPTER",
    attempts: valid.length,
    totalCorrect,
    totalWrong,
    totalQuestions,
    exact: exactPct(totalCorrect, totalQuestions),
    rounded: roundPct(totalCorrect, totalQuestions) ?? 0
  };
}

function classifyTimingReliability({
  activeTimeSeconds = null,
  elapsedWallClockSeconds = null,
  pausedSeconds = 0,
  hiddenBackgroundSeconds = 0,
  hasExplicitActiveTiming = false,
  totalEstimatedSeconds = 0
} = {}) {
  const active = Number.isFinite(Number(activeTimeSeconds)) && Number(activeTimeSeconds) >= 0
    ? Math.round(Number(activeTimeSeconds))
    : null;
  const elapsed = Number.isFinite(Number(elapsedWallClockSeconds)) && Number(elapsedWallClockSeconds) >= 0
    ? Math.round(Number(elapsedWallClockSeconds))
    : active;
  const paused = Math.max(0, Math.round(Number(pausedSeconds) || 0));
  const hidden = Math.max(0, Math.round(Number(hiddenBackgroundSeconds) || 0));
  const estimated = Math.max(0, Math.round(Number(totalEstimatedSeconds) || 0));

  if (!hasExplicitActiveTiming) {
    if (elapsed !== null && estimated > 0 && elapsed > Math.max(estimated * 1.6, estimated + 600)) {
      return {
        reliability: TIMING_RELIABILITY.INACTIVE_TIME_FLAGGED,
        activeTimeSeconds: active ?? elapsed,
        elapsedWallClockSeconds: elapsed,
        excludedBackgroundSeconds: Math.max(0, elapsed - (active ?? elapsed)),
        pausedSeconds: paused,
        shouldEvaluateSpeedLabel: false,
        reason: "Wall-clock duration appears inflated by idle or background time."
      };
    }
    return {
      reliability: TIMING_RELIABILITY.LEGACY_WALL_CLOCK,
      activeTimeSeconds: active ?? elapsed ?? 0,
      elapsedWallClockSeconds: elapsed ?? 0,
      excludedBackgroundSeconds: 0,
      pausedSeconds: paused,
      shouldEvaluateSpeedLabel: (active ?? elapsed ?? 0) > 0,
      reason: "Measured using wall-clock timer."
    };
  }

  const excludedSeconds = Math.max(0, hidden + paused);
  if (excludedSeconds > 0 || (elapsed !== null && active !== null && elapsed - active >= 15)) {
    return {
      reliability: TIMING_RELIABILITY.ACTIVE_WITH_EXCLUSIONS,
      activeTimeSeconds: active ?? 0,
      elapsedWallClockSeconds: elapsed ?? active ?? 0,
      excludedBackgroundSeconds: Math.max(excludedSeconds, Math.max(0, (elapsed ?? 0) - (active ?? 0))),
      pausedSeconds: paused,
      shouldEvaluateSpeedLabel: (active ?? 0) > 0,
      reason: "Paused or hidden-tab time was excluded so pacing reflects active focus."
    };
  }

  return {
    reliability: TIMING_RELIABILITY.ACTIVE_VERIFIED,
    activeTimeSeconds: active ?? 0,
    elapsedWallClockSeconds: elapsed ?? active ?? 0,
    excludedBackgroundSeconds: 0,
    pausedSeconds: paused,
    shouldEvaluateSpeedLabel: (active ?? 0) > 0,
    reason: "Active focus time verified across the entire quiz session."
  };
}

function buildMetricAccuracySummary({
  scope,
  numerator,
  denominator,
  attempts = 1,
  label = "",
  evidenceLevel = "low"
}) {
  return {
    scope,
    label,
    numerator,
    denominator,
    attempts,
    exactPct: exactPct(numerator, denominator),
    displayPct: roundPct(numerator, denominator) ?? 0,
    evidenceLevel
  };
}

module.exports = {
  METRIC_DEFINITIONS,
  TIMING_RELIABILITY,
  roundPct,
  exactPct,
  computeLatestQuizAccuracy,
  computeCumulativeChapterAccuracy,
  classifyTimingReliability,
  buildMetricAccuracySummary
};
