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

function buildRows({ attemptId, userId = "u-53", chapterId, wrongQuestionIds = [], answeredAt, timeTakenSeconds = 10 }) {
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

function makeParent({ id, userId = "u-53", chapterId, subject, rows, startedAt, completedAt, durationSeconds = 180 }) {
  const total = rows.length;
  const correct = rows.filter(r => r.is_correct).length;
  return {
    id,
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
    status: "completed",
    started_at: startedAt,
    completed_at: completedAt,
    created_at: completedAt
  };
}

/**
 * Exact verified Phase 5.2 production regression fixture:
 * - Math Sets: 16/18 (Q7+Q18), 17/18 (Q7), 18/18 -> 51/54 = 94.4444%
 * - Chem Basic Concepts: 18/18, 16/18 (Q5 Limiting Reagent + Q13 Carbonate) -> 34/36 = 94.4444% (both Dec 22 IST)
 * - Combined: 85/90 = 94.4444%
 */
function buildPhase52Fixture() {
  const m1Rows = buildRows({ attemptId: "att-m1", chapterId: "math_sets", wrongQuestionIds: ["math_sets-q7", "math_sets-q18"], answeredAt: "2026-12-20T09:00:00.000Z" });
  const m2Rows = buildRows({ attemptId: "att-m2", chapterId: "math_sets", wrongQuestionIds: ["math_sets-q7"], answeredAt: "2026-12-21T09:00:00.000Z" });
  const m3Rows = buildRows({ attemptId: "att-m3", chapterId: "math_sets", wrongQuestionIds: [], answeredAt: "2026-12-21T11:00:00.000Z" });
  const c1Rows = buildRows({ attemptId: "att-c1", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-22T04:00:00.000Z" });
  const c2Rows = buildRows({ attemptId: "att-c2", chapterId: "chem_basic_concepts", wrongQuestionIds: ["chem_basic_concepts-q5", "chem_basic_concepts-q13"], answeredAt: "2026-12-22T06:00:00.000Z" });

  const parentAttempts = [
    makeParent({ id: "att-m1", chapterId: "math_sets", subject: "Mathematics", rows: m1Rows, startedAt: "2026-12-20T08:40:00.000Z", completedAt: "2026-12-20T09:00:00.000Z" }),
    makeParent({ id: "att-m2", chapterId: "math_sets", subject: "Mathematics", rows: m2Rows, startedAt: "2026-12-21T08:40:00.000Z", completedAt: "2026-12-21T09:00:00.000Z" }),
    makeParent({ id: "att-m3", chapterId: "math_sets", subject: "Mathematics", rows: m3Rows, startedAt: "2026-12-21T10:40:00.000Z", completedAt: "2026-12-21T11:00:00.000Z" }),
    makeParent({ id: "att-c1", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c1Rows, startedAt: "2026-12-22T03:55:00.000Z", completedAt: "2026-12-22T04:00:00.000Z" }),
    makeParent({ id: "att-c2", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c2Rows, startedAt: "2026-12-22T05:55:00.000Z", completedAt: "2026-12-22T06:00:00.000Z" })
  ];
  return {
    parentAttempts,
    questionAttempts: [...m1Rows, ...m2Rows, ...m3Rows, ...c1Rows, ...c2Rows]
  };
}

function makeStubServer(dbRows) {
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
      insert(payload) {
        const items = Array.isArray(payload) ? payload : [payload];
        const inserted = items.map((it, i) => ({ id: it.id || `${table}_${Date.now()}_${i}`, ...it }));
        if (!dbRows[table]) dbRows[table] = [];
        dbRows[table].push(...inserted);
        rows = inserted;
        return chain;
      },
      update(payload) { rows = rows.map(r => Object.assign(r, payload)); return chain; },
      upsert(payload) {
        const items = Array.isArray(payload) ? payload : [payload];
        if (!dbRows[table]) dbRows[table] = [];
        dbRows[table].push(...items);
        rows = items;
        return chain;
      },
      then(resolve, reject) { return Promise.resolve({ data: rows, error: null }).then(resolve, reject); }
    };
    return chain;
  }

  process.env.JWT_SECRET = process.env.JWT_SECRET || "phase53-test-secret";
  process.env.SUPABASE_URL = process.env.SUPABASE_URL || "http://127.0.0.1:59999";
  process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub-key";
  process.env.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_stub";
  process.env.RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "stub_secret";

  const origLoad = Module._load;
  const origListen = express.application.listen;
  let capturedApp = null;
  express.application.listen = function () { capturedApp = this; return { close() {} }; };
  Module._load = function (request) {
    if (request === "@supabase/supabase-js") return { createClient: () => ({ from: makeQuery }) };
    return origLoad.apply(this, arguments);
  };
  try {
    const serverPath = require.resolve("../server.js");
    delete require.cache[serverPath];
    require("../server.js");
  } finally {
    Module._load = origLoad;
    express.application.listen = origListen;
  }
  return http.createServer(capturedApp);
}

test("Tests 01-06 & 11-18: HTTP /api/sls/recommendations isolates Chemistry from Math even when both round to 94%, compares 18/18 -> 16/18 (-2 / -11.11 pp), and supports historical attemptId reopening", async () => {
  const { parentAttempts, questionAttempts } = buildPhase52Fixture();
  const dbRows = {
    users: [{ id: "u-53", email: "p53@example.com", name: "P53", plan: "free", is_pro: false }],
    chapter_quiz_attempts: [...parentAttempts],
    question_attempts: [...questionAttempts],
    student_lesson_sessions: [],
    student_revisions: [],
    mock_results: [],
    pyq_results: []
  };
  const server = makeStubServer(dbRows);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const token = jwt.sign({ id: "u-53", userId: "u-53", email: "p53@example.com" }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const headers = { Authorization: `Bearer ${token}` };

  try {
    // Context A for latest Chemistry retake (att-c2): MUST NEVER include Math recommendations or Math 17/18 / 3 attempts!
    const chemRes = await fetch(`${baseUrl}/api/sls/recommendations?chapterId=chem_basic_concepts&attemptId=att-c2`, { headers });
    assert.equal(chemRes.status, 200);
    const chemJson = await chemRes.json();

    assert.equal(chemJson.assessmentContext.scope, "chapter_assessment");
    assert.equal(chemJson.assessmentContext.subjectId, "Chemistry");
    assert.equal(chemJson.assessmentContext.chapterId, "chem_basic_concepts");
    assert.equal(chemJson.assessmentContext.attemptId, "att-c2");

    assert.equal(chemJson.chapterContext.chapterId, "chem_basic_concepts");
    assert.equal(chemJson.chapterContext.subject, "Chemistry");
    assert.equal(chemJson.chapterContext.attempts, 2);
    assert.equal(chemJson.chapterContext.totalCorrect, 34);
    assert.equal(chemJson.chapterContext.totalQuestions, 36);
    assert.equal(chemJson.chapterContext.latestAttemptCorrect, 16);
    assert.equal(chemJson.chapterContext.latestAttemptTotal, 18);
    assert.equal(chemJson.chapterContext.previousAttemptCorrect, 18);
    assert.equal(chemJson.chapterContext.previousAttemptTotal, 18);
    assert.equal(chemJson.chapterContext.isComparablePrevious, true);
    assert.equal(chemJson.chapterContext.comparableDeltaCorrect, -2);
    assert.equal(chemJson.chapterContext.comparableDeltaAccuracyPts, -11.11);
    assert.equal(Math.round(chemJson.chapterContext.cumulativeChapterAccuracy), 94);

    // Zero Math contamination inside chapterRecommendations
    assert.equal(chemJson.chapterRecommendations.every(r => r.chapterId === "chem_basic_concepts" && r.subject === "Chemistry"), true);
    // Latest missed topics strictly Chemistry Q5 & Q13
    assert.equal(chemJson.latestMissedTopics.length, 2);
    assert.equal(chemJson.latestMissedTopics.every(t => t.subject === "Chemistry" && t.latestOutcome === "incorrect"), true);

    // If a global recommendation exists for Math, it sits strictly in nextGlobalRecommendation (separate slot!)
    if (chemJson.nextGlobalRecommendation) {
      assert.notEqual(chemJson.nextGlobalRecommendation.chapterId, "chem_basic_concepts");
    }

    // Reopen older Attempt 1 (att-c1): MUST show attempts === 1, NO previous attempt comparison (never treats future att-c2 as previous!)
    const histRes = await fetch(`${baseUrl}/api/sls/recommendations?chapterId=chem_basic_concepts&attemptId=att-c1`, { headers });
    assert.equal(histRes.status, 200);
    const histJson = await histRes.json();
    assert.equal(histJson.chapterContext.attempts, 1);
    assert.equal(histJson.chapterContext.latestAttemptCorrect, 18);
    assert.equal(histJson.chapterContext.previousAttemptCorrect, null);
    assert.equal(histJson.chapterContext.comparableDeltaCorrect, null);
    assert.equal(histJson.latestMissedTopics.length, 0);

    // Context A for Mathematics stays strictly Mathematics (attempts === 3, 17 -> 18 = +1)
    const mathRes = await fetch(`${baseUrl}/api/sls/recommendations?chapterId=math_sets`, { headers });
    const mathJson = await mathRes.json();
    assert.equal(mathJson.chapterContext.attempts, 3);
    assert.equal(mathJson.chapterContext.previousAttemptCorrect, 17);
    assert.equal(mathJson.chapterContext.latestAttemptCorrect, 18);
    assert.equal(mathJson.chapterContext.comparableDeltaCorrect, 1);
  } finally {
    server.close();
  }
});

test("Tests 03-07, 15-16: All 4 subjects stay isolated with divergent accuracies (40% Math vs 95% Chem), different question totals omit raw delta, and equal timestamps sort deterministically by ID", () => {
  const pRows = buildRows({ attemptId: "att-p1", chapterId: "phy_units", wrongQuestionIds: Object.keys(chapterQuizCatalog.phy_units.questions).slice(0, 3), answeredAt: "2026-12-22T05:00:00.000Z" });
  const bRows = buildRows({ attemptId: "att-b1", chapterId: "bio_diversity", wrongQuestionIds: Object.keys(chapterQuizCatalog.bio_diversity.questions).slice(0, 1), answeredAt: "2026-12-22T05:05:00.000Z" });
  const mRows = buildRows({ attemptId: "att-m-low", chapterId: "math_sets", wrongQuestionIds: Object.keys(chapterQuizCatalog.math_sets.questions).slice(0, 11), answeredAt: "2026-12-22T05:10:00.000Z" }); // 7/18 ~ 38.9%
  const c1 = buildRows({ attemptId: "att-c-1", chapterId: "chem_basic_concepts", wrongQuestionIds: ["chem_basic_concepts-q1"], answeredAt: "2026-12-22T06:00:00.000Z" });
  // Equal timestamp tiebreaker: att-c-2 sorts after att-c-1 alphabetically
  const c2 = buildRows({ attemptId: "att-c-2", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-22T06:00:00.000Z" });
  // Different question count (10 vs 18) for bio_diversity
  const bShort = bRows.slice(0, 10).map((r, i) => ({ ...r, id: `short_${i}`, quiz_attempt_id: "att-b2" }));

  const parents = [
    makeParent({ id: "att-p1", chapterId: "phy_units", subject: "Physics", rows: pRows, startedAt: "2026-12-22T04:50:00.000Z", completedAt: "2026-12-22T05:00:00.000Z" }),
    makeParent({ id: "att-b1", chapterId: "bio_diversity", subject: "Biology", rows: bRows, startedAt: "2026-12-22T04:55:00.000Z", completedAt: "2026-12-22T05:05:00.000Z" }),
    makeParent({ id: "att-b2", chapterId: "bio_diversity", subject: "Biology", rows: bShort, startedAt: "2026-12-22T05:06:00.000Z", completedAt: "2026-12-22T05:09:00.000Z" }),
    makeParent({ id: "att-m-low", chapterId: "math_sets", subject: "Mathematics", rows: mRows, startedAt: "2026-12-22T05:00:00.000Z", completedAt: "2026-12-22T05:10:00.000Z" }),
    makeParent({ id: "att-c-1", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c1, startedAt: "2026-12-22T05:50:00.000Z", completedAt: "2026-12-22T06:00:00.000Z" }),
    makeParent({ id: "att-c-2", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c2, startedAt: "2026-12-22T05:50:00.000Z", completedAt: "2026-12-22T06:00:00.000Z" })
  ];
  const analytics = slsAnalytics.aggregateMetrics(parents, [...pRows, ...bRows, ...bShort, ...mRows, ...c1, ...c2]);

  const chem = analytics.analytics.chapters.find(c => c.chapterId === "chem_basic_concepts");
  const math = analytics.analytics.chapters.find(c => c.chapterId === "math_sets");
  const bio = analytics.analytics.chapters.find(c => c.chapterId === "bio_diversity");
  const phy = analytics.analytics.chapters.find(c => c.chapterId === "phy_units");

  assert.equal(chem.latestAttemptId, "att-c-2");
  assert.equal(chem.previousAttemptId, "att-c-1");
  assert.equal(chem.comparableDeltaCorrect, 1);
  assert.ok(chem.accuracy > 90 && math.accuracy < 45);
  assert.equal(phy.attempts, 1);
  // Different question totals (18 vs 10): must NOT emit raw count delta!
  assert.equal(bio.isComparablePrevious, false);
  assert.equal(bio.comparableDeltaCorrect, null);
});

test("Tests 28-34: Mastery formula exactness (74 -> 73), raw 90% boundary (89.99% does NOT qualify), same-day declining retake keeps revision at 24 Dec (not 26 Dec), and reload stays stable", () => {
  const { parentAttempts, questionAttempts } = buildPhase52Fixture();

  // After Chem #1 (18/18)
  const c1Parent = [parentAttempts[3]];
  const c1Rows = questionAttempts.filter(q => q.quiz_attempt_id === "att-c1");
  const a1 = slsAnalytics.aggregateMetrics(c1Parent, c1Rows);
  const w1 = slsWeaknessEngine.analyzeWeaknesses(a1);
  const m1 = slsMasteryEngine.generateMasteryStates(a1, w1, c1Parent, learningCatalog).mastery.find(x => x.chapterId === "chem_basic_concepts");
  const r1 = slsRevisionEngine.buildRevisionQueue(
    [m1],
    slsRecommendationEngine.generateRecommendations(a1, w1, learningCatalog).recommendations,
    Date.parse("2026-12-22T05:00:00.000Z")
  ).find(x => x.chapterId === "chem_basic_concepts");

  assert.equal(m1.masteryScore, 74); // 50 + 20 + 0 + 4 = 74
  assert.equal(m1.displayLabel, "Strong first attempt");
  assert.equal(m1.eligibility.qualifyingMasteredAttemptCount, 1);
  assert.equal(r1.nextReviewDateIst, "2026-12-24");

  // After Chem #2 (16/18 on same day Dec 22 -> declining -11.11 pp)
  const c12Parents = [parentAttempts[3], parentAttempts[4]];
  const c12Rows = questionAttempts.filter(q => q.chapter_id === "chem_basic_concepts");
  const a2 = slsAnalytics.aggregateMetrics(c12Parents, c12Rows);
  const w2 = slsWeaknessEngine.analyzeWeaknesses(a2);
  const m2 = slsMasteryEngine.generateMasteryStates(a2, w2, c12Parents, learningCatalog).mastery.find(x => x.chapterId === "chem_basic_concepts");
  const r2 = slsRevisionEngine.buildRevisionQueue(
    [m2],
    slsRecommendationEngine.generateRecommendations(a2, w2, learningCatalog).recommendations,
    Date.parse("2026-12-22T07:00:00.000Z")
  ).find(x => x.chapterId === "chem_basic_concepts");

  // 47.2222 (acc) + 17.2222 (cons) + 0 (imp) + 9 (ev) = 73.4444 -> 73
  assert.equal(m2.masteryScore, 73);
  assert.equal(m2.state, "STRONG");
  assert.equal(m2.eligibility.qualifyingStrongAttemptCount, 2);
  assert.equal(m2.eligibility.qualifyingMasteredAttemptCount, 1); // 88.89% does NOT qualify for 90%+!
  assert.equal(m2.distinctAssessmentDays, 1);
  assert.match(m2.canonicalInterpretation.explanation, /1 of 2 met the 90%\+ mastery threshold/);
  assert.doesNotMatch(m2.canonicalInterpretation.explanation, /Complete a third strong assessment/i);

  // Declining same-day retake keeps revision at 2 days (24 Dec), NOT 4 days (26 Dec)!
  assert.equal(r2.scheduledIntervalDays, 2);
  assert.equal(r2.nextReviewDateIst, "2026-12-24");
  assert.equal(r2.targetedConceptReviewNeeded, true);

  // Reload stability on Dec 23 (no new attempt): date MUST stay 2026-12-24
  const r2NextDay = slsRevisionEngine.buildRevisionQueue(
    [m2],
    slsRecommendationEngine.generateRecommendations(a2, w2, learningCatalog).recommendations,
    Date.parse("2026-12-23T05:00:00.000Z")
  ).find(x => x.chapterId === "chem_basic_concepts");
  assert.equal(r2NextDay.nextReviewDateIst, "2026-12-24");
  assert.equal(r2NextDay.daysUntilReview, 1);

  // Threshold boundary: 8999/10000 (89.99%) MUST NOT qualify for 90%+ mastery!
  const boundaryParent = [{
    id: "att-b8999", user_id: "u-53", chapter_id: "phy_units", subject: "Physics",
    total_questions: 10000, correct_answers: 8999, wrong_answers: 1001, unanswered_answers: 0,
    accuracy: 89.99, total_time_seconds: 1000, average_time_seconds: 0.1,
    status: "completed", started_at: "2026-12-22T01:00:00.000Z", completed_at: "2026-12-22T01:20:00.000Z", created_at: "2026-12-22T01:20:00.000Z"
  }];
  const bAna = slsAnalytics.aggregateMetrics(boundaryParent, []);
  const bWeak = slsWeaknessEngine.analyzeWeaknesses(bAna);
  const bMast = slsMasteryEngine.generateMasteryStates(bAna, bWeak, boundaryParent, learningCatalog).mastery.find(x => x.chapterId === "phy_units");
  assert.equal(bMast.eligibility.qualifyingMasteredAttemptCount, 0);
  assert.equal(bMast.eligibility.qualifyingStrongAttemptCount, 1);
  // Topic latestOutcome on Chemistry Q5 & Q13 MUST be 'incorrect'
  const q5Topic = a2.analytics.topics.find(t => t.chapterId === "chem_basic_concepts" && t.topicId === chapterQuizCatalog.chem_basic_concepts.questions["chem_basic_concepts-q5"].topicId);
  assert.equal(q5Topic.latestOutcome, "incorrect");
  assert.equal(q5Topic.resolvedInLatestAttempt, false);
});
