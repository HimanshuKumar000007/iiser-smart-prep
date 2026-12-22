const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");
const http = require("node:http");
const express = require("express");
const jwt = require("jsonwebtoken");

const chapterQuizCatalog = require("../data/chapterQuizCatalog.json");
const learningCatalog = require("../data/learningCatalog.json");
const slsAnalytics = require("../services/slsAnalytics");
const slsWeaknessEngine = require("../services/slsWeaknessEngine");
const slsRecommendationEngine = require("../services/slsRecommendationEngine");
const slsMasteryEngine = require("../services/slsMasteryEngine");
const slsRevisionEngine = require("../services/slsRevisionEngine");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");

function buildRows({ attemptId, userId = "u-55", chapterId, wrongQuestionIds = [], answeredAt, timeTakenSeconds = 10 }) {
  const qs = Object.values(chapterQuizCatalog[chapterId].questions);
  return qs.map((q, idx) => {
    const isWrong = wrongQuestionIds.includes(q.id);
    const selectedIdx = isWrong ? (q.correctAnswerIndex + 1) % 4 : q.correctAnswerIndex;
    return {
      id: `qa_${attemptId}_${idx}`,
      quiz_attempt_id: attemptId,
      user_id: userId,
      chapter_id: chapterId,
      question_id: q.id,
      topic_id: q.topicId,
      difficulty: q.difficulty,
      selected_answer: selectedIdx,
      correct_answer: q.correctAnswerIndex,
      is_correct: !isWrong,
      time_taken_seconds: timeTakenSeconds,
      estimated_time_seconds: q.estimatedTimeSeconds,
      question_order: idx,
      answered_at: answeredAt
    };
  });
}

function makeParent({
  id,
  submissionId,
  userId = "u-55",
  chapterId,
  subject,
  rows,
  startedAt,
  completedAt,
  durationSeconds = 180,
  status = "completed",
  practiceOnly = false
}) {
  const total = rows.length;
  const correct = rows.filter(r => r.is_correct).length;
  return {
    id,
    submission_id: submissionId ?? `sub_${id}`,
    user_id: userId,
    chapter_id: chapterId,
    subject,
    total_questions: total,
    correct_answers: correct,
    wrong_answers: total - correct,
    unanswered_answers: 0,
    accuracy: Number(((correct / total) * 100).toFixed(2)),
    total_time_seconds: durationSeconds,
    average_time_seconds: Number((durationSeconds / total).toFixed(2)),
    status,
    practice_only: practiceOnly,
    started_at: startedAt,
    completed_at: completedAt,
    created_at: completedAt
  };
}

function makeSyntheticAttempt({
  id,
  chapterId,
  subject,
  total,
  correct,
  completedAt,
  submissionId,
  status = "completed",
  practiceOnly = false
}) {
  return {
    id,
    submission_id: submissionId,
    user_id: "u-55",
    chapter_id: chapterId,
    subject,
    total_questions: total,
    correct_answers: correct,
    wrong_answers: total - correct,
    unanswered_answers: 0,
    accuracy: total > 0 ? Number(((correct / total) * 100).toFixed(2)) : 0,
    total_time_seconds: 180,
    average_time_seconds: total > 0 ? Number((180 / total).toFixed(2)) : 0,
    status,
    practice_only: practiceOnly,
    started_at: completedAt,
    completed_at: completedAt,
    created_at: completedAt
  };
}

/**
 * Phase 5.4 verified live fixture (used purely as regression test data):
 * - Chemistry chem_basic_concepts: 18/18, 16/18 (Q5+Q13), 18/18 — ALL 22 Dec IST -> 52/54 = 96.2963%
 * - Mathematics math_sets: 16/18 (Q7+Q18), 17/18 (Q7), 18/18 — 20 Dec & 21 Dec (spaced >24h between 17/18 & 18/18) -> 51/54 = 94.4444%
 * - Global: 6 attempts, 36 unique Qs, 108 responses, 103 correct = 95.3704%
 */
function buildPhase54Fixture({ mathSpaced = true } = {}) {
  const m1Rows = buildRows({ attemptId: "att-m1", chapterId: "math_sets", wrongQuestionIds: ["math_sets-q7", "math_sets-q18"], answeredAt: "2026-12-20T09:00:00.000Z" });
  const m2Rows = buildRows({ attemptId: "att-m2", chapterId: "math_sets", wrongQuestionIds: ["math_sets-q7"], answeredAt: mathSpaced ? "2026-12-20T10:30:00.000Z" : "2026-12-21T09:00:00.000Z" });
  const m3Rows = buildRows({ attemptId: "att-m3", chapterId: "math_sets", wrongQuestionIds: [], answeredAt: "2026-12-21T11:00:00.000Z" });

  const c1Rows = buildRows({ attemptId: "att-c1", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-22T03:30:00.000Z" });
  const c2Rows = buildRows({ attemptId: "att-c2", chapterId: "chem_basic_concepts", wrongQuestionIds: ["chem_basic_concepts-q5", "chem_basic_concepts-q13"], answeredAt: "2026-12-22T05:00:00.000Z" });
  const c3Rows = buildRows({ attemptId: "att-c3", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-22T06:30:00.000Z" });

  const parentAttempts = [
    makeParent({ id: "att-m1", chapterId: "math_sets", subject: "Mathematics", rows: m1Rows, startedAt: "2026-12-20T08:40:00.000Z", completedAt: "2026-12-20T09:00:00.000Z" }),
    makeParent({ id: "att-m2", chapterId: "math_sets", subject: "Mathematics", rows: m2Rows, startedAt: mathSpaced ? "2026-12-20T10:15:00.000Z" : "2026-12-21T08:40:00.000Z", completedAt: mathSpaced ? "2026-12-20T10:30:00.000Z" : "2026-12-21T09:00:00.000Z" }),
    makeParent({ id: "att-m3", chapterId: "math_sets", subject: "Mathematics", rows: m3Rows, startedAt: "2026-12-21T10:40:00.000Z", completedAt: "2026-12-21T11:00:00.000Z" }),
    makeParent({ id: "att-c1", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c1Rows, startedAt: "2026-12-22T03:20:00.000Z", completedAt: "2026-12-22T03:30:00.000Z" }),
    makeParent({ id: "att-c2", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c2Rows, startedAt: "2026-12-22T04:50:00.000Z", completedAt: "2026-12-22T05:00:00.000Z" }),
    makeParent({ id: "att-c3", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c3Rows, startedAt: "2026-12-22T06:20:00.000Z", completedAt: "2026-12-22T06:30:00.000Z" })
  ];
  return {
    parentAttempts,
    questionAttempts: [...m1Rows, ...m2Rows, ...m3Rows, ...c1Rows, ...c2Rows, ...c3Rows]
  };
}

function runPipeline(parentAttempts, questionAttempts, evalIso = "2026-12-22T07:00:00.000Z", options = {}) {
  const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts, { studyTimezone: options.studyTimezone || "Asia/Kolkata" });
  const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
  const recRes = slsRecommendationEngine.generateRecommendations(analyticsRes, weaknessRes, learningCatalog);
  const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, learningCatalog, { studyTimezone: options.studyTimezone || "Asia/Kolkata" });
  const revQueue = slsRevisionEngine.buildRevisionQueue(masteryRes.mastery, recRes.recommendations, Date.parse(evalIso), options.revisionOptions || {});
  return { analyticsRes, weaknessRes, recRes, masteryRes, revQueue };
}

test("TEST 01: Same-day Chemistry recovery (18/18 -> 16/18 -> 18/18) stays STRONG (81/100), 2/3 qualifying, 24 Dec revision, 0 active & 2 recovered", () => {
  const { parentAttempts, questionAttempts } = buildPhase54Fixture();
  const { analyticsRes, masteryRes, revQueue } = runPipeline(parentAttempts, questionAttempts, "2026-12-22T07:00:00.000Z");

  const chemAna = analyticsRes.analytics.chapters.find(c => c.chapterId === "chem_basic_concepts");
  const chem = masteryRes.mastery.find(m => m.chapterId === "chem_basic_concepts");
  const chemRev = revQueue.find(r => r.chapterId === "chem_basic_concepts");

  assert.equal(chemAna.correct, 52);
  assert.equal(chemAna.totalQuestions, 54);
  assert.ok(Math.abs((chemAna.correct / chemAna.totalQuestions) * 100 - 96.296296) < 0.001);
  assert.equal(chem.masteryScore, 81);
  assert.equal(chem.state, "STRONG");
  assert.equal(chem.classification, "STRONG");
  assert.equal(chem.masteryEligible, false);
  assert.equal(chem.retentionVerified, false);
  assert.equal(chem.qualifyingAttempts, 2);
  assert.equal(chem.eligibility.qualifyingMasteredAttemptCount, 2);
  assert.equal(chem.qualifyingStudyDays, 1);
  assert.equal(chem.activeConceptGaps.length, 0);
  assert.equal(chem.recentlyResolvedConcepts.length, 2);
  assert.ok(chem.blockingReasons.includes("INSUFFICIENT_QUALIFYING_ATTEMPTS"));
  assert.ok(chem.blockingReasons.includes("SPACED_RETENTION_PENDING"));
  assert.match(chem.canonicalInterpretation.explanation, /2 of 3 assessments/i);
  assert.match(chem.canonicalInterpretation.explanation, /later study day/i);

  assert.equal(chemRev.scheduledIntervalDays, 2);
  assert.equal(chemRev.nextReviewDateIst, "2026-12-24");
  assert.equal(chemRev.retentionVerified, false);
  assert.equal(chemRev.targetedConceptReviewNeeded, false);
  assert.match(chemRev.scheduleReason, /recovery|2 days/i);
});

test("TEST 02: Cross-subject Math consistency (16/18 -> 17/18 -> 18/18) stays 91/100 STRONG with 0 active gaps and no false 'revisit earlier missed concepts' text", () => {
  const { parentAttempts, questionAttempts } = buildPhase54Fixture({ mathSpaced: true });
  const { masteryRes, revQueue } = runPipeline(parentAttempts, questionAttempts, "2026-12-22T07:00:00.000Z");

  const math = masteryRes.mastery.find(m => m.chapterId === "math_sets");
  const mathRev = revQueue.find(r => r.chapterId === "math_sets");
  assert.equal(math.masteryScore, 91);
  assert.equal(math.state, "STRONG");
  assert.equal(math.displayLabel, "Strong");
  assert.equal(math.masteryEligible, false);
  assert.equal(math.eligibility.qualifyingMasteredAttemptCount, 2);
  assert.equal(math.qualifyingStudyDays, 2);
  assert.ok(math.qualifyingSpanHours >= 24);
  assert.equal(math.activeConceptGaps.length, 0);
  assert.equal(math.recentlyResolvedConcepts.length, 2);
  assert.doesNotMatch(math.canonicalInterpretation.explanation, /revisit earlier missed concepts|active concept gap/i);
  assert.match(math.canonicalInterpretation.explanation, /2 of 3 met 90%\+ across 2 study days/i);
  assert.equal(mathRev.scheduledIntervalDays, 5);
  assert.equal(mathRev.nextReviewDateIst, "2026-12-26");

  // When all 3 Math attempts happened same day (<24h), revision stays capped at 2 days
  const sameDay = buildPhase54Fixture({ mathSpaced: false });
  const sameDayRun = runPipeline(sameDay.parentAttempts, sameDay.questionAttempts, "2026-12-22T07:00:00.000Z");
  const mathSame = sameDayRun.masteryRes.mastery.find(m => m.chapterId === "math_sets");
  const mathSameRev = sameDayRun.revQueue.find(r => r.chapterId === "math_sets");
  assert.equal(mathSame.state, "STRONG");
  assert.equal(mathSameRev.scheduledIntervalDays, 2);
  assert.equal(mathSameRev.nextReviewDateIst, "2026-12-23");
});

test("TEST 03 & TEST 17: Delayed 4th Chemistry 18/18 (70/72 = 97.2222%) unlocks MASTERED with 10-day Dec->Jan revision (2027-01-03)", () => {
  const { parentAttempts, questionAttempts } = buildPhase54Fixture();
  const c4Rows = buildRows({ attemptId: "att-c4", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-24T06:30:00.000Z" });
  const c4 = makeParent({ id: "att-c4", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c4Rows, startedAt: "2026-12-24T06:15:00.000Z", completedAt: "2026-12-24T06:30:00.000Z" });

  const { analyticsRes, masteryRes, revQueue } = runPipeline(
    [...parentAttempts, c4],
    [...questionAttempts, ...c4Rows],
    "2026-12-24T07:00:00.000Z"
  );
  const chemAna = analyticsRes.analytics.chapters.find(c => c.chapterId === "chem_basic_concepts");
  const chem = masteryRes.mastery.find(m => m.chapterId === "chem_basic_concepts");
  const chemRev = revQueue.find(r => r.chapterId === "chem_basic_concepts");

  assert.equal(chemAna.correct, 70);
  assert.equal(chemAna.totalQuestions, 72);
  assert.equal(chem.state, "MASTERED");
  assert.equal(chem.masteryEligible, true);
  assert.equal(chem.retentionVerified, true);
  assert.equal(chem.qualifyingAttempts, 3);
  assert.equal(chem.qualifyingStudyDays, 2);
  assert.ok(chem.qualifyingSpanHours >= 48);
  assert.deepEqual(chem.blockingReasons, []);
  assert.equal(chemRev.scheduledIntervalDays, 10);
  assert.equal(chemRev.nextReviewDateIst, "2027-01-03");

  // Repeated delayed Mastery across 3+ days and 4+ qualifying attempts expands to 14 days
  const c5Rows = buildRows({ attemptId: "att-c5", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-27T06:30:00.000Z" });
  const c5 = makeParent({ id: "att-c5", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c5Rows, startedAt: "2026-12-27T06:15:00.000Z", completedAt: "2026-12-27T06:30:00.000Z" });
  const run5 = runPipeline([...parentAttempts, c4, c5], [...questionAttempts, ...c4Rows, ...c5Rows], "2026-12-27T07:00:00.000Z");
  const chemRev5 = run5.revQueue.find(r => r.chapterId === "chem_basic_concepts");
  assert.equal(chemRev5.scheduledIntervalDays, 14);
  assert.equal(chemRev5.nextReviewDateIst, "2027-01-10");
  assert.equal(slsRevisionEngine.diffIstDays("2027-01-01", "2026-12-30"), 2);
});

test("TEST 04: Five perfect same-day attempts stay STRONG with revision capped at 2 days", () => {
  const parents = [];
  let rowsAll = [];
  for (let i = 1; i <= 5; i++) {
    const ts = `2026-12-22T0${i}:00:00.000Z`;
    const rows = buildRows({ attemptId: `att-p${i}`, chapterId: "phy_units", answeredAt: ts });
    parents.push(makeParent({ id: `att-p${i}`, chapterId: "phy_units", subject: "Physics", rows, startedAt: ts, completedAt: ts }));
    rowsAll = rowsAll.concat(rows);
  }
  const { masteryRes, revQueue } = runPipeline(parents, rowsAll, "2026-12-22T08:00:00.000Z");
  const phy = masteryRes.mastery.find(m => m.chapterId === "phy_units");
  const phyRev = revQueue.find(r => r.chapterId === "phy_units");
  assert.equal(phy.qualifyingAttempts, 5);
  assert.equal(phy.qualifyingStudyDays, 1);
  assert.equal(phy.retentionVerified, false);
  assert.equal(phy.state, "STRONG");
  assert.equal(phyRev.scheduledIntervalDays, 2);
  assert.equal(phyRev.nextReviewDateIst, "2026-12-24");
});

test("TEST 05: Midnight IST boundary (23:59 -> 00:01) spans 2 calendar days but fails >=24h retention check", () => {
  // 2026-12-22T18:29:00Z = 2026-12-22 23:59 IST
  // 2026-12-22T18:31:00Z = 2026-12-23 00:01 IST
  // 2026-12-22T18:35:00Z = 2026-12-23 00:05 IST
  const times = ["2026-12-22T18:29:00.000Z", "2026-12-22T18:31:00.000Z", "2026-12-22T18:35:00.000Z"];
  const parents = times.map((ts, i) => makeSyntheticAttempt({
    id: `att-mid-${i}`,
    chapterId: "phy_units",
    subject: "Physics",
    total: 18,
    correct: 18,
    completedAt: ts
  }));
  const { masteryRes, revQueue } = runPipeline(parents, [], "2026-12-22T19:00:00.000Z");
  const phy = masteryRes.mastery.find(m => m.chapterId === "phy_units");
  const phyRev = revQueue.find(r => r.chapterId === "phy_units");

  assert.equal(phy.qualifyingAttempts, 3);
  assert.equal(phy.qualifyingStudyDays, 2);
  assert.ok(phy.qualifyingSpanHours < 1);
  assert.equal(phy.retentionVerified, false);
  assert.equal(phy.state, "STRONG");
  assert.ok(phy.blockingReasons.includes("SPACED_RETENTION_PENDING"));
  assert.equal(phyRev.scheduledIntervalDays, 2);
});

test("TEST 06: Full-precision unrounded 90% threshold (89.99% NO, 90.00% YES, 90.01% YES, 16/18 NO, 17/18 YES)", () => {
  const cases = [
    { correct: 8999, total: 10000, expectQual: 0 },
    { correct: 9000, total: 10000, expectQual: 1 },
    { correct: 9001, total: 10000, expectQual: 1 },
    { correct: 16, total: 18, expectQual: 0 },
    { correct: 17, total: 18, expectQual: 1 }
  ];
  for (const c of cases) {
    const p = [makeSyntheticAttempt({ id: `att-${c.correct}`, chapterId: "phy_units", subject: "Physics", total: c.total, correct: c.correct, completedAt: "2026-12-20T09:00:00.000Z" })];
    const q = slsMasteryEngine.computeQualifyingMetrics(p, "Asia/Kolkata");
    assert.equal(q.qualifyingMasteredAttemptCount, c.expectQual, `${c.correct}/${c.total} expected ${c.expectQual}`);
  }
  const exact90Spaced = [
    makeSyntheticAttempt({ id: "e1", chapterId: "phy_units", subject: "Physics", total: 100, correct: 90, completedAt: "2026-12-20T09:00:00.000Z" }),
    makeSyntheticAttempt({ id: "e2", chapterId: "phy_units", subject: "Physics", total: 100, correct: 90, completedAt: "2026-12-21T09:00:00.000Z" }),
    makeSyntheticAttempt({ id: "e3", chapterId: "phy_units", subject: "Physics", total: 100, correct: 90, completedAt: "2026-12-21T12:00:00.000Z" })
  ];
  const { masteryRes } = runPipeline(exact90Spaced, [], "2026-12-21T13:00:00.000Z");
  const phy = masteryRes.mastery.find(m => m.chapterId === "phy_units");
  assert.equal(phy.state, "MASTERED");
  assert.equal(phy.retentionVerified, true);
});

test("TEST 07: Deduplicates id/submission_id and excludes practice_only & abandoned attempts", () => {
  const valid1 = makeSyntheticAttempt({ id: "v1", submissionId: "sub-1", chapterId: "phy_units", subject: "Physics", total: 18, correct: 18, completedAt: "2026-12-20T09:00:00.000Z" });
  const dupId = { ...valid1 };
  const dupSub = makeSyntheticAttempt({ id: "v2-dup", submissionId: "sub-1", chapterId: "phy_units", subject: "Physics", total: 18, correct: 18, completedAt: "2026-12-21T10:00:00.000Z" });
  const practiceOnly = makeSyntheticAttempt({ id: "p1", submissionId: "sub-p", chapterId: "phy_units", subject: "Physics", total: 18, correct: 18, completedAt: "2026-12-22T10:00:00.000Z", practiceOnly: true });
  const abandoned = makeSyntheticAttempt({ id: "ab1", submissionId: "sub-ab", chapterId: "phy_units", subject: "Physics", total: 18, correct: 18, completedAt: "2026-12-22T11:00:00.000Z", status: "abandoned" });

  const { analyticsRes, masteryRes } = runPipeline([valid1, dupId, dupSub, practiceOnly, abandoned], [], "2026-12-22T12:00:00.000Z");
  const phy = masteryRes.mastery.find(m => m.chapterId === "phy_units");
  const phyAna = analyticsRes.analytics.chapters.find(c => c.chapterId === "phy_units");
  assert.equal(phyAna.attempts, 1);
  assert.equal(phy.attemptCount, 1);
  assert.equal(phy.qualifyingAttempts, 1);
  assert.equal(phy.state, "LEARNING");
});

test("TEST 08: Subject isolation — weak Chemistry chapter never blocks Mathematics mastery", () => {
  const mathSpaced = [
    makeSyntheticAttempt({ id: "ms1", chapterId: "math_sets", subject: "Mathematics", total: 18, correct: 18, completedAt: "2026-12-20T09:00:00.000Z" }),
    makeSyntheticAttempt({ id: "ms2", chapterId: "math_sets", subject: "Mathematics", total: 18, correct: 18, completedAt: "2026-12-21T09:30:00.000Z" }),
    makeSyntheticAttempt({ id: "ms3", chapterId: "math_sets", subject: "Mathematics", total: 18, correct: 18, completedAt: "2026-12-21T12:00:00.000Z" })
  ];
  const chemBadRows = buildRows({ attemptId: "cb1", chapterId: "chem_basic_concepts", wrongQuestionIds: ["chem_basic_concepts-q5", "chem_basic_concepts-q13", "chem_basic_concepts-q1", "chem_basic_concepts-q2", "chem_basic_concepts-q3", "chem_basic_concepts-q4", "chem_basic_concepts-q6", "chem_basic_concepts-q7", "chem_basic_concepts-q8", "chem_basic_concepts-q9"], answeredAt: "2026-12-22T09:00:00.000Z" });
  const chemBad = makeParent({ id: "cb1", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: chemBadRows, startedAt: "2026-12-22T08:40:00.000Z", completedAt: "2026-12-22T09:00:00.000Z" });

  const { masteryRes, revQueue } = runPipeline([...mathSpaced, chemBad], chemBadRows, "2026-12-22T10:00:00.000Z");
  const math = masteryRes.mastery.find(m => m.chapterId === "math_sets");
  const chem = masteryRes.mastery.find(m => m.chapterId === "chem_basic_concepts");
  assert.equal(math.state, "MASTERED");
  assert.equal(math.activeConceptGaps.length, 0);
  assert.equal(chem.state, "WEAK");
  assert.equal(revQueue.find(r => r.chapterId === "math_sets").scheduledIntervalDays, 10);
  assert.equal(revQueue.find(r => r.chapterId === "chem_basic_concepts").scheduledIntervalDays, 1);
});

test("TEST 09: Recently resolved concept preserves historical accuracy (33%) without blocking MASTERED once 3 spaced 90%+ exist", () => {
  const m1Rows = buildRows({ attemptId: "r1", chapterId: "math_sets", wrongQuestionIds: ["math_sets-q7"], answeredAt: "2026-12-19T09:00:00.000Z" });
  const m2Rows = buildRows({ attemptId: "r2", chapterId: "math_sets", wrongQuestionIds: ["math_sets-q7"], answeredAt: "2026-12-20T09:00:00.000Z" });
  const m3Rows = buildRows({ attemptId: "r3", chapterId: "math_sets", wrongQuestionIds: [], answeredAt: "2026-12-21T09:00:00.000Z" });
  const m4Rows = buildRows({ attemptId: "r4", chapterId: "math_sets", wrongQuestionIds: [], answeredAt: "2026-12-22T09:00:00.000Z" });
  const parents = [
    makeParent({ id: "r1", chapterId: "math_sets", subject: "Mathematics", rows: m1Rows, startedAt: "2026-12-19T09:00:00.000Z", completedAt: "2026-12-19T09:00:00.000Z" }),
    makeParent({ id: "r2", chapterId: "math_sets", subject: "Mathematics", rows: m2Rows, startedAt: "2026-12-20T09:00:00.000Z", completedAt: "2026-12-20T09:00:00.000Z" }),
    makeParent({ id: "r3", chapterId: "math_sets", subject: "Mathematics", rows: m3Rows, startedAt: "2026-12-21T09:00:00.000Z", completedAt: "2026-12-21T09:00:00.000Z" }),
    makeParent({ id: "r4", chapterId: "math_sets", subject: "Mathematics", rows: m4Rows, startedAt: "2026-12-22T09:00:00.000Z", completedAt: "2026-12-22T09:00:00.000Z" })
  ];
  const { masteryRes } = runPipeline(parents, [...m1Rows, ...m2Rows, ...m3Rows, ...m4Rows], "2026-12-22T10:00:00.000Z");
  const math = masteryRes.mastery.find(m => m.chapterId === "math_sets");
  const q7Topic = math.recentlyResolvedConcepts.find(c => c.topicId === chapterQuizCatalog.math_sets.questions["math_sets-q7"].topicId);
  assert.ok(q7Topic, "Expected resolved Q7 topic preserved in recentlyResolvedConcepts");
  assert.equal(q7Topic.historicalAccuracy, 50); // 2 right / 4 attempts
  assert.equal(math.activeConceptGaps.length, 0);
  assert.equal(math.state, "MASTERED");
});

test("TEST 10: Reopened weakness (wrong -> right -> wrong) re-enters activeConceptGaps, blocks MASTERED, and resets revision to 2 days", () => {
  const r1 = buildRows({ attemptId: "rw1", chapterId: "chem_basic_concepts", wrongQuestionIds: ["chem_basic_concepts-q5"], answeredAt: "2026-12-19T09:00:00.000Z" });
  const r2 = buildRows({ attemptId: "rw2", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-20T09:00:00.000Z" });
  const r3 = buildRows({ attemptId: "rw3", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-21T09:00:00.000Z" });
  const r4 = buildRows({ attemptId: "rw4", chapterId: "chem_basic_concepts", wrongQuestionIds: ["chem_basic_concepts-q5"], answeredAt: "2026-12-22T09:00:00.000Z" });
  const parents = [
    makeParent({ id: "rw1", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: r1, startedAt: "2026-12-19T09:00:00.000Z", completedAt: "2026-12-19T09:00:00.000Z" }),
    makeParent({ id: "rw2", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: r2, startedAt: "2026-12-20T09:00:00.000Z", completedAt: "2026-12-20T09:00:00.000Z" }),
    makeParent({ id: "rw3", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: r3, startedAt: "2026-12-21T09:00:00.000Z", completedAt: "2026-12-21T09:00:00.000Z" }),
    makeParent({ id: "rw4", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: r4, startedAt: "2026-12-22T09:00:00.000Z", completedAt: "2026-12-22T09:00:00.000Z" })
  ];
  const { masteryRes, revQueue } = runPipeline(parents, [...r1, ...r2, ...r3, ...r4], "2026-12-22T10:00:00.000Z");
  const chem = masteryRes.mastery.find(m => m.chapterId === "chem_basic_concepts");
  const chemRev = revQueue.find(r => r.chapterId === "chem_basic_concepts");
  assert.equal(chem.state, "STRONG");
  assert.equal(chem.masteryEligible, false);
  assert.ok(chem.activeConceptGaps.some(g => g.topicId === chapterQuizCatalog.chem_basic_concepts.questions["chem_basic_concepts-q5"].topicId));
  assert.equal(chemRev.scheduledIntervalDays, 2);
  assert.equal(chemRev.targetedConceptReviewNeeded, true);
});

test("TEST 11: Mastery relapse (3 spaced 100% -> 50%) drops state to WEAK and revision to 1 day", () => {
  const parents = [
    makeSyntheticAttempt({ id: "ml1", chapterId: "phy_units", subject: "Physics", total: 18, correct: 18, completedAt: "2026-12-19T09:00:00.000Z" }),
    makeSyntheticAttempt({ id: "ml2", chapterId: "phy_units", subject: "Physics", total: 18, correct: 18, completedAt: "2026-12-20T09:00:00.000Z" }),
    makeSyntheticAttempt({ id: "ml3", chapterId: "phy_units", subject: "Physics", total: 18, correct: 18, completedAt: "2026-12-21T09:00:00.000Z" }),
    makeSyntheticAttempt({ id: "ml4", chapterId: "phy_units", subject: "Physics", total: 18, correct: 9, completedAt: "2026-12-22T09:00:00.000Z" })
  ];
  const { masteryRes, revQueue } = runPipeline(parents, [], "2026-12-22T10:00:00.000Z");
  const phy = masteryRes.mastery.find(m => m.chapterId === "phy_units");
  const phyRev = revQueue.find(r => r.chapterId === "phy_units");
  assert.equal(phy.state, "WEAK");
  assert.equal(phyRev.scheduledIntervalDays, 1);
  assert.match(phyRev.scheduleReason, /dipped|foundational/i);
});

test("TEST 12: Empty chapter returns NEW with zero score, no revision item, and honest copy", () => {
  const { masteryRes, revQueue } = runPipeline([], [], "2026-12-22T10:00:00.000Z");
  const phy = masteryRes.mastery.find(m => m.chapterId === "phy_units");
  assert.equal(phy.state, "NEW");
  assert.equal(phy.masteryScore, 0);
  assert.equal(phy.qualifyingAttempts, 0);
  assert.equal(revQueue.length, 0);
});

test("TEST 15: Global Phase 5.4 totals (6 attempts, 36 unique Qs, 108 responses, 103 correct = 95.3704%, readiness withheld, 0 active & 4 resolved)", () => {
  const { parentAttempts, questionAttempts } = buildPhase54Fixture({ mathSpaced: true });
  const { analyticsRes, masteryRes } = runPipeline(parentAttempts, questionAttempts, "2026-12-22T07:00:00.000Z");
  const overall = analyticsRes.analytics.overall;

  assert.equal(overall.totalAttempts, 6);
  assert.equal(overall.distinctQuestionsAttempted, 36);
  assert.equal(overall.totalQuestionsAttempted, 108);
  assert.equal(overall.totalCorrect, 103);
  assert.ok(Math.abs((overall.totalCorrect / overall.totalQuestionsAttempted) * 100 - 95.37037) < 0.001);

  const totalActive = masteryRes.mastery.reduce((s, m) => s + m.activeConceptGaps.length, 0);
  const totalResolved = masteryRes.mastery.reduce((s, m) => s + m.recentlyResolvedConcepts.length, 0);
  assert.equal(totalActive, 0);
  assert.equal(totalResolved, 4);

  const insights = calculatePerformanceInsights({
    userObj: { id: "u-55", name: "Test Student", exam: "IAT 2027" },
    parentAttempts,
    questionAttempts,
    mockResults: [],
    pyqResults: [],
    mockQuestionAttempts: [],
    lessonSessions: [
      { lesson_id: "math_sets", status: "completed", updated_at: "2026-12-21T08:00:00.000Z" },
      { lesson_id: "chem_basic_concepts", status: "completed", updated_at: "2026-12-22T03:00:00.000Z" }
    ],
    revisions: [],
    sources: { lessonSessions: "available", sls: "available", mock: "available", orchestrator: "available" },
    now: new Date("2026-12-22T07:00:00.000Z")
  });
  assert.equal(insights.readiness.isEstimateAvailable, false);
  assert.equal(insights.overview.mocksCompleted, 0);
  assert.equal(insights.weakTopics.length, 0);
});

test("TEST 19: Legacy attempts missing timestamps/submission_id do not crash or falsely award MASTERED", () => {
  const legacy = [
    { id: "leg-1", user_id: "u-55", chapter_id: "phy_units", subject: "Physics", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, status: "completed" },
    { id: "leg-2", user_id: "u-55", chapter_id: "phy_units", subject: "Physics", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, status: "completed" },
    { id: "leg-3", user_id: "u-55", chapter_id: "phy_units", subject: "Physics", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, status: "completed" }
  ];
  const { masteryRes, revQueue } = runPipeline(legacy, [], "2026-12-22T07:00:00.000Z");
  const phy = masteryRes.mastery.find(m => m.chapterId === "phy_units");
  const phyRev = revQueue.find(r => r.chapterId === "phy_units");
  assert.equal(phy.qualifyingStudyDays, 0);
  assert.equal(phy.qualifyingSpanHours, 0);
  assert.equal(phy.retentionVerified, false);
  assert.equal(phy.state, "STRONG");
  assert.equal(phyRev.scheduledIntervalDays, 2);
});

test("TEST 20 (API contract): GET /api/sls/recommendations exposes consistent Phase 5.5 mastery, retention, and revision fields", async () => {
  const { parentAttempts, questionAttempts } = buildPhase54Fixture({ mathSpaced: true });
  const dbRows = {
    chapter_quiz_attempts: parentAttempts.map(r => ({ ...r })),
    question_attempts: questionAttempts.map(r => ({ ...r })),
    student_lesson_sessions: [],
    student_revisions: [],
    mock_results: [],
    pyq_results: [],
    users: [{ id: "u-55", email: "t55@example.com", name: "T55", plan: "free", is_pro: false }]
  };

  function makeQuery(table) {
    let rows = (dbRows[table] || []).map(r => ({ ...r }));
    const chain = {
      select() { return chain; },
      eq(col, val) { rows = rows.filter(r => r[col] === val); return chain; },
      neq(col, val) { rows = rows.filter(r => r[col] !== val); return chain; },
      in(col, vals) { rows = rows.filter(r => vals.includes(r[col])); return chain; },
      order(col, opts) {
        const asc = opts?.ascending !== false;
        rows.sort((a, b) => (a[col] > b[col] ? (asc ? 1 : -1) : a[col] < b[col] ? (asc ? -1 : 1) : 0));
        return chain;
      },
      limit(n) { rows = rows.slice(0, n); return chain; },
      single() { return Promise.resolve({ data: rows[0] ?? null, error: rows[0] ? null : { code: "PGRST116" } }); },
      maybeSingle() { return Promise.resolve({ data: rows[0] ?? null, error: null }); },
      then(resolve, reject) { return Promise.resolve({ data: rows, error: null }).then(resolve, reject); }
    };
    return chain;
  }

  const jwtSecret = "phase55-test-secret";
  const prevSecret = process.env.JWT_SECRET;
  const prevSupaUrl = process.env.SUPABASE_URL;
  const prevSupaKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const prevRzpId = process.env.RAZORPAY_KEY_ID;
  const prevRzpSec = process.env.RAZORPAY_KEY_SECRET;
  const prevLoad = Module._load;
  process.env.JWT_SECRET = jwtSecret;
  process.env.SUPABASE_URL = "http://127.0.0.1:59999";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "stub-key";
  process.env.RAZORPAY_KEY_ID = "rzp_test_stub";
  process.env.RAZORPAY_KEY_SECRET = "rzp_secret_stub";
  let capturedApp = null;
  const origListen = express.application.listen;
  express.application.listen = function () { capturedApp = this; return { close() {}, address() { return { port: 0 }; } }; };
  Module._load = function (request, parent, isMain) {
    if (request === "@supabase/supabase-js") {
      return {
        createClient: () => ({
          from: makeQuery,
          auth: { getUser: async () => ({ data: { user: null }, error: null }) }
        })
      };
    }
    return prevLoad.apply(this, arguments);
  };
  try {
    const serverPath = require.resolve("../server.js");
    delete require.cache[serverPath];
    require("../server.js");
  } finally {
    Module._load = prevLoad;
    express.application.listen = origListen;
  }

  const server = http.createServer(capturedApp);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  const token = jwt.sign({ id: "u-55", userId: "u-55", email: "t55@example.com", role: "student" }, jwtSecret, { expiresIn: "1h" });
  const headers = { Authorization: `Bearer ${token}` };

  try {
    const chemResp = await fetch(`${baseUrl}/api/sls/recommendations?chapterId=chem_basic_concepts`, { headers });
    assert.equal(chemResp.status, 200);
    const chemJson = await chemResp.json();
    assert.equal(chemJson.chapterContext.masteryScore, 81);
    assert.equal(chemJson.chapterContext.masteryLabel, "Strong");
    assert.equal(chemJson.chapterContext.qualifyingMasteredAttemptCount, 2);
    assert.equal(chemJson.chapterContext.qualifyingStudyDays, 1);
    assert.equal(chemJson.chapterContext.retentionVerified, false);

    const mathResp = await fetch(`${baseUrl}/api/sls/recommendations?chapterId=math_sets`, { headers });
    assert.equal(mathResp.status, 200);
    const mathJson = await mathResp.json();
    assert.equal(mathJson.chapterContext.masteryScore, 91);
    assert.equal(mathJson.chapterContext.masteryLabel, "Strong");
    assert.equal(mathJson.chapterContext.qualifyingMasteredAttemptCount, 2);
    assert.equal(mathJson.chapterContext.qualifyingStudyDays, 2);

    const revResp = await fetch(`${baseUrl}/api/sls/revision-queue`, { headers });
    assert.equal(revResp.status, 200);
    const revJson = await revResp.json();
    const chemRev = revJson.revisionQueue.find(r => r.chapterId === "chem_basic_concepts");
    assert.equal(chemRev.scheduledIntervalDays, 2);
    assert.equal(chemRev.nextReviewDateIst, "2026-12-24");
    const mathRev = revJson.revisionQueue.find(r => r.chapterId === "math_sets");
    assert.equal(mathRev.scheduledIntervalDays, 5);
  } finally {
    server.closeAllConnections?.();
    server.close();
    if (prevSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prevSecret;
    if (prevSupaUrl === undefined) delete process.env.SUPABASE_URL;
    else process.env.SUPABASE_URL = prevSupaUrl;
    if (prevSupaKey === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    else process.env.SUPABASE_SERVICE_ROLE_KEY = prevSupaKey;
    if (prevRzpId === undefined) delete process.env.RAZORPAY_KEY_ID;
    else process.env.RAZORPAY_KEY_ID = prevRzpId;
    if (prevRzpSec === undefined) delete process.env.RAZORPAY_KEY_SECRET;
    else process.env.RAZORPAY_KEY_SECRET = prevRzpSec;
  }
});

test("STRONG explanation with declining 89% latest AND 2 active concept gaps reports both 90%+ count and active gaps", () => {
  const c1 = buildRows({ attemptId: "dg1", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-22T04:00:00.000Z" });
  const c2 = buildRows({ attemptId: "dg2", chapterId: "chem_basic_concepts", wrongQuestionIds: ["chem_basic_concepts-q5", "chem_basic_concepts-q13"], answeredAt: "2026-12-22T06:00:00.000Z" });
  const p = [
    makeParent({ id: "dg1", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c1, startedAt: "2026-12-22T04:00:00.000Z", completedAt: "2026-12-22T04:00:00.000Z" }),
    makeParent({ id: "dg2", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c2, startedAt: "2026-12-22T06:00:00.000Z", completedAt: "2026-12-22T06:00:00.000Z" })
  ];
  const { masteryRes } = runPipeline(p, [...c1, ...c2], "2026-12-22T07:00:00.000Z");
  const chem = masteryRes.mastery.find(m => m.chapterId === "chem_basic_concepts");
  assert.equal(chem.state, "STRONG");
  assert.match(chem.canonicalInterpretation.explanation, /1 of 2 met the 90%\+ mastery threshold/);
  assert.match(chem.canonicalInterpretation.explanation, /2 active concept gaps/);
});
