const test = require("node:test");
const assert = require("node:assert/strict");

const chapterQuizCatalog = require("../data/chapterQuizCatalog.json");
const learningCatalog = require("../data/learningCatalog.json");
const slsAnalytics = require("../services/slsAnalytics");
const slsWeaknessEngine = require("../services/slsWeaknessEngine");
const slsRecommendationEngine = require("../services/slsRecommendationEngine");
const slsMasteryEngine = require("../services/slsMasteryEngine");
const slsRevisionEngine = require("../services/slsRevisionEngine");
const { presentStudyCoach } = require("../services/studyCoachPresenter");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");
const {
  METRIC_DEFINITIONS,
  TIMING_RELIABILITY,
  computeLatestQuizAccuracy,
  computeCumulativeChapterAccuracy,
  classifyTimingReliability
} = require("../services/assessmentMetrics");
const {
  reconcileQuizAttempts,
  resolveAuthoritativeQuestionOutcome
} = require("../services/assessmentReconciliationService");
const { gradeChapterQuizQuestions } = require("../services/chapterQuizGrader");

/**
 * Helper: builds all 18 math_sets question_attempt rows for one quiz attempt.
 */
function buildMathSetsAttemptRows({
  attemptId,
  userId = "u-43",
  wrongQuestionIds = [],
  staleQ7Bug = false,
  staleQ18TopicTag = false,
  answeredAt = "2026-12-21T09:00:00.000Z"
}) {
  const qs = Object.values(chapterQuizCatalog.math_sets.questions);
  return qs.map((q, idx) => {
    const isQ7Bug = staleQ7Bug && q.id === "math_sets-q7";
    const isQ18 = q.id === "math_sets-q18";
    const deliberatelyWrong = wrongQuestionIds.includes(q.id);
    const storedCorrectIdx = isQ7Bug ? 2 : q.correctAnswerIndex;
    const selectedIdx = deliberatelyWrong
      ? (q.correctAnswerIndex + 1) % 4
      : q.correctAnswerIndex; // User chose '4083' (index 1) on Q7!
    const isCorrect = selectedIdx === storedCorrectIdx;

    return {
      id: `qa_${attemptId}_${idx}`,
      quiz_attempt_id: attemptId,
      user_id: userId,
      chapter_id: "math_sets",
      question_id: q.id,
      topic_id: staleQ18TopicTag && isQ18 ? "injective-onto-quadratic" : q.topicId,
      difficulty: q.difficulty,
      selected_answer: selectedIdx,
      correct_answer: storedCorrectIdx,
      is_correct: isCorrect,
      time_taken_seconds: 10,
      estimated_time_seconds: q.estimatedTimeSeconds,
      question_order: idx,
      answered_at: answeredAt
    };
  });
}

function build3AttemptMathSetsFixture() {
  // Attempt 1: 16/18 recorded (Q7 had wrong key=2; Q18 deliberately missed)
  const q1 = buildMathSetsAttemptRows({
    attemptId: "att-1",
    wrongQuestionIds: ["math_sets-q18"],
    staleQ7Bug: true,
    staleQ18TopicTag: true,
    answeredAt: "2026-12-21T09:00:00.000Z"
  });
  // Attempt 2: 17/18 recorded (Q7 had wrong key=2; all 18 mathematically correct)
  const q2 = buildMathSetsAttemptRows({
    attemptId: "att-2",
    wrongQuestionIds: [],
    staleQ7Bug: true,
    staleQ18TopicTag: false,
    answeredAt: "2026-12-21T10:00:00.000Z"
  });
  // Attempt 3: 18/18 recorded (correct keys, all 18 right, inactive gap recorded 34m9s)
  const q3 = buildMathSetsAttemptRows({
    attemptId: "att-3",
    wrongQuestionIds: [],
    staleQ7Bug: false,
    staleQ18TopicTag: false,
    answeredAt: "2026-12-21T11:00:00.000Z"
  });

  const makeParent = (id, rows, completedAt, timeSec = 180) => {
    const corr = rows.filter(r => r.is_correct).length;
    const wrong = rows.length - corr;
    return {
      id,
      user_id: "u-43",
      chapter_id: "math_sets",
      subject: "Mathematics",
      total_questions: rows.length,
      correct_answers: corr,
      wrong_answers: wrong,
      unanswered_answers: 0,
      accuracy: Number(((corr / rows.length) * 100).toFixed(2)),
      total_time_seconds: timeSec,
      average_time_seconds: Number((timeSec / rows.length).toFixed(2)),
      status: "completed",
      started_at: completedAt,
      completed_at: completedAt,
      created_at: completedAt
    };
  };

  const parentAttempts = [
    makeParent("att-1", q1, "2026-12-21T09:00:00.000Z", 180),
    makeParent("att-2", q2, "2026-12-21T10:00:00.000Z", 180),
    makeParent("att-3", q3, "2026-12-21T11:00:00.000Z", 2049)
  ];

  return {
    parentAttempts,
    questionAttempts: [...q1, ...q2, ...q3]
  };
}

test("Phase 4.3 Metric Contract distinguishes distinctQuestionsAttempted vs totalAttemptedResponses and latest vs cumulative accuracy", () => {
  assert.ok(METRIC_DEFINITIONS.latestQuizAccuracy);
  assert.ok(METRIC_DEFINITIONS.cumulativeChapterAccuracy);
  assert.ok(METRIC_DEFINITIONS.topicAccuracy);
  assert.ok(METRIC_DEFINITIONS.distinctQuestionsSeen);

  const { parentAttempts, questionAttempts } = build3AttemptMathSetsFixture();
  const res = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);

  assert.equal(res.analytics.overall.totalQuestionsAttempted, 54);
  assert.equal(res.analytics.overall.totalAttemptedResponses, 54);
  assert.equal(res.analytics.overall.distinctQuestionsAttempted, 18);
  assert.equal(res.analytics.overall.distinctQuestionsSeen, 18);

  const ch = res.analytics.chapters.find(c => c.chapterId === "math_sets");
  assert.equal(ch.attempts, 3);
  assert.equal(ch.latestAttemptAccuracy, 100);
  assert.equal(Math.round(ch.cumulativeAccuracy), 94);
  assert.equal(ch.distinctQuestionsAttempted, 18);

  const latestCalc = computeLatestQuizAccuracy(parentAttempts[2]);
  const cumCalc = computeCumulativeChapterAccuracy(parentAttempts);
  assert.equal(latestCalc.rounded, 100);
  assert.equal(cumCalc.rounded, 94);
});

test("Phase 4.3 Topic recommendation carries topicTitle, accuracyScope=TOPIC, historicalOnly=true when latest attempt got topic right", () => {
  const { parentAttempts, questionAttempts } = build3AttemptMathSetsFixture();
  const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);
  const cartTopic = analyticsRes.analytics.topics.find(
    t => t.chapterId === "math_sets" && t.topicId === "cartesian-product-elements"
  );
  // Before reconciliation: 1/3 = 33.33%, yet resolved in latest Attempt 3 (18/18)!
  assert.equal(Math.round(cartTopic.accuracy), 33);
  assert.equal(cartTopic.resolvedInLatestAttempt, true);
  assert.equal(cartTopic.latestAttemptAccuracy, 100);

  const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
  const recsRes = slsRecommendationEngine.generateRecommendations(analyticsRes, weaknessRes, learningCatalog);
  const topRec = recsRes.recommendations.find(r => r.topicId === "cartesian-product-elements");

  assert.ok(topRec);
  assert.equal(topRec.actionType, "PRACTICE_TOPIC");
  assert.equal(topRec.accuracyScope, "TOPIC");
  assert.equal(topRec.topicTitle, "Cartesian products and subset counting");
  assert.equal(topRec.historicalOnly, true);
  assert.equal(topRec.resolvedInLatestAttempt, true);
  assert.equal(topRec.urgency, "low");
  assert.equal(Math.round(topRec.chapterSummary.cumulativeChapterAccuracy), 94);
  assert.equal(topRec.chapterSummary.latestAttemptAccuracy, 100);
});

test("Phase 4.3 Mastery engine evaluates STRONG before IMPROVING (91/100 + improving trend stays STRONG, never demoted to IMPROVING)", () => {
  const { parentAttempts, questionAttempts } = build3AttemptMathSetsFixture();
  const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);
  const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
  const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, learningCatalog);

  const mathSets = masteryRes.mastery.find(m => m.chapterId === "math_sets");
  assert.equal(mathSets.state, "STRONG", `Expected STRONG even with pre-reconciliation blocker, got ${mathSets.state}`);
  assert.equal(mathSets.masteryLevel, "STRONG");
  assert.equal(mathSets.trend, "improving");
  assert.ok(mathSets.masteryScore >= 85);
  assert.ok(mathSets.eligibility);
  assert.equal(mathSets.eligibility.minAttemptsForMastered, 3);
});

test("Phase 4.3 Revision scheduler does NOT regress Dec 30 -> Dec 23 after a clean 100% Attempt 3", () => {
  const { parentAttempts, questionAttempts } = build3AttemptMathSetsFixture();
  const evalTs = Date.parse("2026-12-21T12:00:00.000Z");

  const runAfter = (count) => {
    const subParents = parentAttempts.slice(0, count);
    const ids = new Set(subParents.map(a => a.id));
    const subQs = questionAttempts.filter(q => ids.has(q.quiz_attempt_id));
    const a = slsAnalytics.aggregateMetrics(subParents, subQs);
    const w = slsWeaknessEngine.analyzeWeaknesses(a);
    const r = slsRecommendationEngine.generateRecommendations(a, w, learningCatalog);
    const m = slsMasteryEngine.generateMasteryStates(a, w, subParents, learningCatalog);
    const q = slsRevisionEngine.buildRevisionQueue(m.mastery, r.recommendations, evalTs);
    return {
      mastery: m.mastery.find(x => x.chapterId === "math_sets"),
      rev: q.find(x => x.chapterId === "math_sets")
    };
  };

  const step1 = runAfter(1);
  const step2 = runAfter(2);
  const step3 = runAfter(3);

  assert.equal(step1.mastery.state, "LEARNING");
  assert.equal(step1.rev.scheduledIntervalDays, 2);

  // Phase 5.5 policy: all 3 attempts in this fixture are same-day (2026-12-21, 2h span < 24h),
  // so revision stays capped at 2 days until spaced retention is demonstrated.
  assert.equal(step2.mastery.state, "STRONG");
  assert.equal(step2.rev.scheduledIntervalDays, 2);

  // Attempt 3 scored 18/18 (100%): stays STRONG and never regresses below prior same-day interval
  assert.equal(step3.mastery.state, "STRONG");
  assert.ok(
    step3.rev.scheduledIntervalDays >= step2.rev.scheduledIntervalDays,
    `Expected revision horizon (${step3.rev.scheduledIntervalDays}d) >= Attempt 2 (${step2.rev.scheduledIntervalDays}d)`
  );
  assert.equal(step3.rev.scheduledIntervalDays, 2);
  // Pre-reconciliation fixture retains 1 stale Q18 topic tag ("injective-onto-quadratic") with latestOutcome=incorrect.
  assert.match(step3.rev.scheduleReason, /active concept gap|recovery|24 hours|retention/i);
  assert.match(step3.rev.nextReviewDateIst, /^\d{4}-\d{2}-\d{2}$/);
});

test("Phase 4.3 Historical Audit & Reconciliation matches exact 3-attempt fixture, is idempotent, dry-run by default, and handles option-shuffle + stem-change safety", () => {
  const { parentAttempts, questionAttempts } = build3AttemptMathSetsFixture();
  const extraUnrelated = {
    id: "att-other",
    user_id: "u-99",
    chapter_id: "phy_units",
    subject: "Physics",
    total_questions: 18,
    correct_answers: 10,
    wrong_answers: 8,
    unanswered_answers: 0,
    accuracy: 55.56,
    total_time_seconds: 120,
    average_time_seconds: 6.67,
    status: "completed",
    started_at: "2026-12-20T08:00:00.000Z",
    completed_at: "2026-12-20T08:00:00.000Z",
    created_at: "2026-12-20T08:00:00.000Z"
  };

  // Dry run first (default): inputs untouched, returned reconciled arrays equal original
  const dryRun = reconcileQuizAttempts({
    parentAttempts: [...parentAttempts, extraUnrelated],
    questionAttempts,
    target: { userIds: ["u-43"], chapterIds: ["math_sets"] }
  });
  assert.equal(dryRun.auditReport.dryRun, true);
  assert.equal(dryRun.auditReport.databaseModified, false);
  assert.equal(dryRun.auditReport.changedQuestionCount, 3); // 2 Q7 regrades + 1 Q18 topic remap
  assert.equal(dryRun.auditReport.changedAttemptCount, 2); // Att 1: 16->17, Att 2: 17->18
  assert.equal(dryRun.auditReport.summaryDiff.before.totalCorrect, 51);
  assert.equal(dryRun.auditReport.summaryDiff.before.overallAccuracyRounded, 94);
  assert.equal(dryRun.auditReport.summaryDiff.after.totalCorrect, 53);
  assert.equal(dryRun.auditReport.summaryDiff.after.overallAccuracyRounded, 98);
  // Original fixture unchanged in dry-run
  assert.equal(parentAttempts[0].correct_answers, 16);
  assert.equal(parentAttempts[1].correct_answers, 17);

  // Explicit apply on copy: verify exact reconciled metrics, Cartesian 3/3 = 100%, MASTERED unlocked, timestamps preserved
  const applied = reconcileQuizAttempts({
    parentAttempts: [...parentAttempts, extraUnrelated],
    questionAttempts,
    target: { userIds: ["u-43"], chapterIds: ["math_sets"] },
    apply: true,
    reconciledAt: "2026-12-22T02:00:00.000Z",
    batchId: "batch-43"
  });

  const att1 = applied.reconciledParentAttempts.find(a => a.id === "att-1");
  const att2 = applied.reconciledParentAttempts.find(a => a.id === "att-2");
  const att3 = applied.reconciledParentAttempts.find(a => a.id === "att-3");
  const untouchedOther = applied.reconciledParentAttempts.find(a => a.id === "att-other");

  assert.equal(att1.correct_answers, 17);
  assert.equal(att1.accuracy, 94.44);
  assert.equal(att1.completed_at, "2026-12-21T09:00:00.000Z"); // Timestamp preserved
  assert.equal(att2.correct_answers, 18);
  assert.equal(att2.accuracy, 100);
  assert.equal(att3.correct_answers, 18);
  assert.equal(untouchedOther.correct_answers, 10);
  assert.equal(untouchedOther.reconciled_at, undefined);

  const afterCartTopic = applied.afterSnapshot.analytics.analytics.topics.find(
    t => t.chapterId === "math_sets" && t.topicId === "cartesian-product-elements"
  );
  assert.equal(afterCartTopic.correct, 3);
  assert.equal(afterCartTopic.attempts, 3);
  assert.equal(afterCartTopic.accuracy, 100);

  // Phase 5.5 policy: reconciliation restores 3/3 qualifying 90%+ attempts, but all 3 happened
  // on 2026-12-21 (2h span < 24h), so chapter stays STRONG pending spaced retention verification.
  const afterMastery = applied.afterSnapshot.mastery.mastery.find(m => m.chapterId === "math_sets");
  assert.equal(afterMastery.state, "STRONG");
  assert.equal(afterMastery.masteryLevel, "STRONG");
  assert.equal(afterMastery.eligibility.qualifyingMasteredAttemptCount, 3);
  assert.equal(afterMastery.retentionVerified, false);
  assert.ok(afterMastery.blockingReasons.includes("SPACED_RETENTION_PENDING"));

  // Re-running reconciliation on reconciled data is 100% idempotent
  const secondRun = reconcileQuizAttempts({
    parentAttempts: applied.reconciledParentAttempts,
    questionAttempts: applied.reconciledQuestionAttempts,
    target: { userIds: ["u-43"], chapterIds: ["math_sets"] },
    apply: true
  });
  assert.equal(secondRun.auditReport.changedQuestionCount, 0);
  assert.equal(secondRun.auditReport.changedAttemptCount, 0);

  // Ambiguous stem-revised question vs option-shuffle option-text matching
  const shuffledOutcome = resolveAuthoritativeQuestionOutcome({
    row: {
      question_id: "math_trig-q17",
      topic_id: "trig-triple-angle-eval",
      selected_answer: 2,
      selected_option_text: "1/sqrt(10)",
      correct_answer: 1,
      is_correct: false
    },
    chapterCatalog: chapterQuizCatalog.math_trig.questions,
    optionTextCatalog: {
      "math_trig-q17": { options: ["1/sqrt(10)", "2/sqrt(10)", "3/sqrt(10)", "0"] }
    }
  });
  assert.equal(shuffledOutcome.classification, "OPTION_TEXT_MATCH_REGRADE");
  assert.equal(shuffledOutcome.ambiguous, false);
  assert.equal(shuffledOutcome.nextIsCorrect, true);

  const ambiguousNoText = resolveAuthoritativeQuestionOutcome({
    row: {
      question_id: "math_trig-q17",
      topic_id: "trig-triple-angle-eval",
      selected_answer: 0,
      correct_answer: 1,
      is_correct: false
    },
    chapterCatalog: chapterQuizCatalog.math_trig.questions
  });
  assert.equal(ambiguousNoText.classification, "AMBIGUOUS_OPTION_OR_STEM_REVISED");
  assert.equal(ambiguousNoText.ambiguous, true);
});

test("Phase 4.3 Timing Reliability distinguishes background-excluded active focus time vs legacy long idle sessions", () => {
  // Active session: 2049s wall clock with 1920s backgrounded tab -> 129s active time, NOT flagged slow
  const excludedReport = classifyTimingReliability({
    activeTimeSeconds: 129,
    elapsedWallClockSeconds: 2049,
    hiddenBackgroundSeconds: 1920,
    pausedSeconds: 0,
    hasExplicitActiveTiming: true,
    totalEstimatedSeconds: 1650
  });
  assert.equal(excludedReport.reliability, TIMING_RELIABILITY.ACTIVE_WITH_EXCLUSIONS);
  assert.equal(excludedReport.shouldEvaluateSpeedLabel, true);
  assert.equal(excludedReport.activeTimeSeconds, 129);
  assert.equal(excludedReport.excludedBackgroundSeconds, 1920);

  // Legacy wall clock session: 34m9s (2049s) when estimated was 10m (600s) -> inactivity detected
  const legacyLong = classifyTimingReliability({
    activeTimeSeconds: 2049,
    elapsedWallClockSeconds: 2049,
    hasExplicitActiveTiming: false,
    totalEstimatedSeconds: 600
  });
  assert.equal(legacyLong.reliability, TIMING_RELIABILITY.INACTIVE_TIME_FLAGGED);
  assert.equal(legacyLong.shouldEvaluateSpeedLabel, false);

  // Grader attaches provenance deterministically
  const graded = gradeChapterQuizQuestions({
    chapterId: "math_sets",
    questions: [
      {
        question_id: "math_sets-q7",
        topic_id: "cartesian-product-elements",
        difficulty: "medium",
        selectedOption: 1,
        selectedOptionText: "4083",
        correctAnswerIndex: 2,
        time_taken_seconds: 12,
        estimated_time_seconds: 90,
        question_order: 0
      }
    ]
  });
  assert.equal(graded.correctCount, 1);
  assert.equal(graded.gradedQuestions[0].selected_option_text, "4083");
  assert.ok(graded.gradedQuestions[0].question_content_hash);
  assert.equal(graded.provenance.scoringPolicyVersion, "4.3.0");
});

test("Phase 4.3 Performance Insights shows Strong chapters once mastery reaches STRONG/MASTERED without dropping to IMPROVING", () => {
  const { parentAttempts, questionAttempts } = build3AttemptMathSetsFixture();
  const insights = calculatePerformanceInsights({
    userObj: { name: "Test", email: "t@example.com" },
    parentAttempts,
    questionAttempts,
    mockResults: [],
    mockQuestionAttempts: [],
    lessonSessions: [{ chapter_id: "math_sets", status: "completed" }],
    revisions: [],
    sources: { user: "available", sls: "available", mock: "available", revision: "available", lessonSessions: "available" }
  });
  assert.ok(insights.strongTopics.some(t => t.topic === "Sets, Relations and Functions"));
  assert.equal(insights.overview.chapterQuizzesCompleted, 3);
});

test("Phase 4.3 Smart Coach does not drop or mislabel next scheduled action even at 5+ quiz attempts (SUFFICIENT evidence)", () => {
  const { parentAttempts, questionAttempts } = build3AttemptMathSetsFixture();
  const extra = [
    ...parentAttempts,
    { ...parentAttempts[2], id: "att-4", completed_at: "2026-12-21T12:00:00.000Z" },
    { ...parentAttempts[2], id: "att-5", completed_at: "2026-12-21T13:00:00.000Z" }
  ];
  const coach = presentStudyCoach({
    actionPlan: {
      primaryAction: {
        id: "act-phy",
        type: "START_NEW_LESSON",
        chapterId: "phy_units",
        chapterTitle: "Units, Measurements & Error Analysis",
        subject: "Physics",
        ctaLabel: "Start lesson"
      },
      secondaryActions: []
    },
    quizAttempts: extra,
    questionAttempts,
    lessonSessions: [{ chapter_id: "math_sets", status: "completed" }]
  });
  assert.equal(coach.evidence.level, "SUFFICIENT");
  assert.ok(coach.coachSummary.message.includes("Units, Measurements & Error Analysis"));
});

test("Phase 4.3.1 Clock-controlled Revision Date Stability across Dec 21 -> Dec 22 -> Dec 23 DUE -> Dec 24 OVERDUE & UTC/IST midnight", () => {
  const analyticsRes = {
    success: true,
    hasData: true,
    analytics: {
      overall: {},
      chapters: [{
        chapterId: "math_sets",
        subject: "Mathematics",
        attempts: 1,
        totalQuestions: 18,
        correct: 15,
        wrong: 3,
        unanswered: 0,
        accuracy: 83.33,
        firstAttemptAccuracy: 83.33,
        latestAttemptAccuracy: 83.33,
        bestAttemptAccuracy: 83.33,
        improvementPercentagePoints: 0,
        distinctQuestionsAttempted: 18,
        lastAttemptedAt: "2026-12-21T18:45:00.000Z" // Dec 22 00:15 IST! (UTC Dec 21 vs IST Dec 22)
      }],
      topics: [],
      difficulties: []
    }
  };
  const mastery = slsMasteryEngine.generateMasteryStates(analyticsRes, { weakChapters: [], weakTopics: [] }, [{
    id: "att-clock-1",
    chapter_id: "math_sets",
    total_questions: 18,
    correct_answers: 15,
    completed_at: "2026-12-21T16:30:00.000Z" // Dec 21 22:00 IST
  }], learningCatalog);
  const mathMastery = mastery.mastery.find(m => m.chapterId === "math_sets");
  assert.ok(mathMastery.lastAttemptedAt, "slsMasteryEngine must always propagate lastAttemptedAt");

  // Force Dec 21 22:00 IST anchor cleanly
  const dec21Mastery = { ...mathMastery, state: "LEARNING", masteryLevel: "LEARNING", lastAttemptedAt: "2026-12-21T16:30:00.000Z" };
  const dec21Evening = Date.parse("2026-12-21T17:00:00.000Z"); // 22:30 IST Dec 21
  const dec22Morning = Date.parse("2026-12-22T03:30:00.000Z"); // 09:00 IST Dec 22
  const dec23Morning = Date.parse("2026-12-23T03:30:00.000Z"); // 09:00 IST Dec 23 (same IST day before 22:00!)
  const dec24Morning = Date.parse("2026-12-24T03:30:00.000Z"); // 09:00 IST Dec 24

  const r21 = slsRevisionEngine.buildRevisionQueue([dec21Mastery], [], dec21Evening)[0];
  const r22 = slsRevisionEngine.buildRevisionQueue([dec21Mastery], [], dec22Morning)[0];
  const r23 = slsRevisionEngine.buildRevisionQueue([dec21Mastery], [], dec23Morning)[0];
  const r24 = slsRevisionEngine.buildRevisionQueue([dec21Mastery], [], dec24Morning)[0];

  assert.equal(r21.nextReviewDateIst, "2026-12-23");
  assert.equal(r22.nextReviewDateIst, "2026-12-23"); // Dec 22 check MUST NOT shift Dec 23 -> Dec 24
  assert.equal(r22.isDue, false);
  assert.equal(r22.dueStatus, "UPCOMING");
  assert.equal(r23.isDue, true);
  assert.equal(r23.dueStatus, "DUE_TODAY");
  assert.equal(r24.isDue, true);
  assert.equal(r24.dueStatus, "OVERDUE");

  // Completed revision advances anchor; historical regrade does NOT
  const rAfterRev = slsRevisionEngine.buildRevisionQueue([dec21Mastery], [], dec24Morning, {
    completedRevisionsByChapter: { math_sets: "2026-12-23T05:00:00.000Z" }
  })[0];
  assert.equal(rAfterRev.nextReviewDateIst, "2026-12-25");
  assert.equal(rAfterRev.isDue, false);
});

test("Phase 4.3.1 All 18 Math Sets questions match mathematical Q5/Q7/Q13 ground truth, preserve Q5 mistake, track unique vs repeated Qs, classify UNRESOLVED & redact PII", () => {
  const { redactAuditReport } = require("../services/assessmentReconciliationService");
  const catalog = require("../data/chapterQuizCatalog.json").math_sets.questions;
  assert.equal(Object.keys(catalog).length, 18);
  assert.equal(catalog["math_sets-q5"].correctAnswerIndex, 2);
  assert.equal(catalog["math_sets-q7"].correctAnswerIndex, 1);
  assert.equal(catalog["math_sets-q13"].correctAnswerIndex, 1);

  const qAllIds = Object.keys(catalog);
  const mkRows = (aid, wrongMap, staleQ7, at) => qAllIds.map((qid, idx) => {
    const q = catalog[qid];
    const storedCorrect = staleQ7 && qid === "math_sets-q7" ? 2 : q.correctAnswerIndex;
    const selected = wrongMap[qid] !== undefined ? wrongMap[qid] : q.correctAnswerIndex;
    return {
      id: `${aid}-${qid}`,
      quiz_attempt_id: aid,
      user_id: "user_secret_12345678",
      chapter_id: "math_sets",
      question_id: qid,
      topic_id: q.topicId,
      difficulty: q.difficulty,
      selected_answer: selected,
      correct_answer: storedCorrect,
      is_correct: selected === storedCorrect,
      time_taken_seconds: 15,
      estimated_time_seconds: q.estimatedTimeSeconds,
      question_order: idx,
      answered_at: at
    };
  });

  // Production fixture: Att1 (Q5 genuine mistake + Q7 wrong key => 16/18), Att2 (Q7 wrong key => 17/18), Att3 (18/18)
  const p1 = mkRows("att-1", { "math_sets-q5": 0 }, true, "2026-12-21T08:00:00Z");
  const p2 = mkRows("att-2", {}, true, "2026-12-21T09:00:00Z");
  const p3 = mkRows("att-3", {}, false, "2026-12-21T10:00:00Z");
  const mkParent = (id, rows, at) => {
    const c = rows.filter(r => r.is_correct).length;
    return { id, user_id: "user_secret_12345678", chapter_id: "math_sets", subject: "Mathematics", total_questions: 18, correct_answers: c, wrong_answers: 18 - c, unanswered_answers: 0, accuracy: Number(((c / 18) * 100).toFixed(2)), total_time_seconds: 270, average_time_seconds: 15, status: "completed", completed_at: at };
  };
  const parents = [mkParent("att-1", p1, "2026-12-21T08:00:00Z"), mkParent("att-2", p2, "2026-12-21T09:00:00Z"), mkParent("att-3", p3, "2026-12-21T10:00:00Z")];
  const children = [...p1, ...p2, ...p3];

  const out = reconcileQuizAttempts({ parentAttempts: parents, questionAttempts: children, apply: true, target: { questionIds: ["math_sets-q7", "math_sets-q5"] } });
  assert.equal(out.auditReport.summaryDiff.before.totalCorrect, 51);
  assert.equal(out.auditReport.summaryDiff.after.totalCorrect, 53);
  assert.equal(out.auditReport.summaryDiff.after.overallAccuracyExact, 98.15);
  assert.equal(out.auditReport.summaryDiff.after.overallAccuracyRounded, 98);
  assert.equal(out.auditReport.alreadyCorrectedCount, 1); // Att3 Q7 already matches authoritative key

  // Genuine Q5 mistake in Att1 stays is_correct: false!
  const att1Q5 = out.reconciledQuestionAttempts.find(r => r.quiz_attempt_id === "att-1" && r.question_id === "math_sets-q5");
  assert.equal(att1Q5.is_correct, false);

  // Repeated 18 questions x 3 attempts = 18 unique Qs, 54 total responses (never 54 unique)
  const masteryEntry = out.afterSnapshot.mastery.mastery.find(m => m.chapterId === "math_sets");
  assert.equal(masteryEntry.uniqueQuestionsAttempted, 18);
  assert.equal(masteryEntry.totalResponses, 54);
  assert.equal(masteryEntry.repeatedResponses, 36);

  // PII Redaction masks userId
  const redacted = redactAuditReport(out.auditReport);
  assert.ok(redacted.attemptChanges[0].userId.startsWith("user_***"));
  assert.ok(!redacted.attemptChanges[0].userId.includes("secret"));

  // Corrupted/missing selection classifies as UNRESOLVED without guessing marks
  const unresolvedOut = reconcileQuizAttempts({
    parentAttempts: [parents[0]],
    questionAttempts: [{ ...p1[0], question_id: "unknown_deleted_q", selected_answer: 1, correct_answer: 0, is_correct: false }],
    apply: false
  });
  assert.equal(unresolvedOut.auditReport.unresolvedCount, 1);
  assert.equal(unresolvedOut.auditReport.unresolvedItems[0].resolutionStatus, "UNRESOLVED");
});
