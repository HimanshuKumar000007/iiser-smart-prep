const test = require("node:test");
const assert = require("node:assert/strict");

const fs = require("node:fs");
const path = require("node:path");
const chapterQuizCatalog = require("../data/chapterQuizCatalog.json");
const learningCatalog = require("../data/learningCatalog.json");
const slsAnalytics = require("../services/slsAnalytics");
const slsWeaknessEngine = require("../services/slsWeaknessEngine");
const slsRecommendationEngine = require("../services/slsRecommendationEngine");
const slsMasteryEngine = require("../services/slsMasteryEngine");
const slsRevisionEngine = require("../services/slsRevisionEngine");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");
const { gradeChapterQuizQuestions } = require("../services/chapterQuizGrader");
const { calculateStudyStreak } = require("../services/studyStreakEngine");

function buildChapterAttemptRows({
  attemptId,
  userId = "u-51",
  chapterId,
  wrongQuestionIds = [],
  unansweredIds = [],
  answeredAt = "2026-12-22T04:30:00.000Z",
  timeTakenSeconds = 5
}) {
  const qs = Object.values(chapterQuizCatalog[chapterId].questions);
  return qs.map((q, idx) => {
    const isSkip = unansweredIds.includes(q.id);
    const isWrong = wrongQuestionIds.includes(q.id);
    const selectedIdx = isSkip
      ? null
      : isWrong
        ? (q.correctAnswerIndex + 1) % 4
        : q.correctAnswerIndex;
    const isCorrect = !isSkip && selectedIdx === q.correctAnswerIndex;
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
      is_correct: isCorrect,
      time_taken_seconds: timeTakenSeconds,
      estimated_time_seconds: q.estimatedTimeSeconds,
      question_order: idx,
      answered_at: answeredAt
    };
  });
}

function makeParentAttempt({
  id,
  userId = "u-51",
  chapterId,
  subject,
  rows,
  startedAt,
  completedAt,
  durationSeconds
}) {
  const total = rows.length;
  const correct = rows.filter(r => r.is_correct).length;
  const unanswered = rows.filter(r => r.selected_answer === null).length;
  const wrong = total - correct - unanswered;
  return {
    id,
    user_id: userId,
    chapter_id: chapterId,
    subject,
    total_questions: total,
    correct_answers: correct,
    wrong_answers: wrong,
    unanswered_answers: unanswered,
    accuracy: Number(((correct / total) * 100).toFixed(2)),
    total_time_seconds: durationSeconds,
    average_time_seconds: Number((durationSeconds / total).toFixed(2)),
    status: "completed",
    started_at: startedAt,
    completed_at: completedAt,
    created_at: completedAt
  };
}

function buildPhase5Fixture() {
  // Math Sets: 3 attempts (17/18, 16/18, 18/18 -> 51/54 = 94.44%, Mastery 91 Strong)
  const m1Rows = buildChapterAttemptRows({
    attemptId: "att-math-1",
    chapterId: "math_sets",
    wrongQuestionIds: ["math_sets-q5"],
    answeredAt: "2026-12-20T09:00:00.000Z"
  });
  const m2Rows = buildChapterAttemptRows({
    attemptId: "att-math-2",
    chapterId: "math_sets",
    wrongQuestionIds: ["math_sets-q5", "math_sets-q13"],
    answeredAt: "2026-12-21T09:00:00.000Z"
  });
  const m3Rows = buildChapterAttemptRows({
    attemptId: "att-math-3",
    chapterId: "math_sets",
    answeredAt: "2026-12-21T11:00:00.000Z"
  });
  // Chemistry Basic Concepts: 1st attempt 18/18 (100%, Mastery 74 Strong first attempt, 90s QA speed)
  const c1Rows = buildChapterAttemptRows({
    attemptId: "att-chem-1",
    chapterId: "chem_basic_concepts",
    answeredAt: "2026-12-22T04:30:00.000Z",
    timeTakenSeconds: 5
  });

  const parentAttempts = [
    makeParentAttempt({
      id: "att-math-1",
      chapterId: "math_sets",
      subject: "Mathematics",
      rows: m1Rows,
      startedAt: "2026-12-20T08:40:00.000Z",
      completedAt: "2026-12-20T09:00:00.000Z",
      durationSeconds: 1200
    }),
    makeParentAttempt({
      id: "att-math-2",
      chapterId: "math_sets",
      subject: "Mathematics",
      rows: m2Rows,
      startedAt: "2026-12-21T08:45:00.000Z",
      completedAt: "2026-12-21T09:00:00.000Z",
      durationSeconds: 900
    }),
    makeParentAttempt({
      id: "att-math-3",
      chapterId: "math_sets",
      subject: "Mathematics",
      rows: m3Rows,
      startedAt: "2026-12-21T10:40:00.000Z",
      completedAt: "2026-12-21T11:00:00.000Z",
      durationSeconds: 1200
    }),
    makeParentAttempt({
      id: "att-chem-1",
      chapterId: "chem_basic_concepts",
      subject: "Chemistry",
      rows: c1Rows,
      startedAt: "2026-12-22T04:28:30.000Z",
      completedAt: "2026-12-22T04:30:00.000Z",
      durationSeconds: 90
    })
  ];
  const questionAttempts = [...m1Rows, ...m2Rows, ...m3Rows, ...c1Rows];
  return { parentAttempts, questionAttempts };
}

test("Tests 01-03: Chemistry 18/18 keeps 74/100 formula, emits Strong first attempt, stays out of Chapters to revisit, and keeps Math 91/100 Strong", () => {
  const { parentAttempts, questionAttempts } = buildPhase5Fixture();
  const now = new Date("2026-12-22T05:00:00.000Z");

  const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);
  const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
  const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, learningCatalog);

  const chem = masteryRes.mastery.find(m => m.chapterId === "chem_basic_concepts");
  const math = masteryRes.mastery.find(m => m.chapterId === "math_sets");

  // 50% accuracy (50) + 20% consistency (20) + 0% improvement (0) + 4% evidence (4) = 74
  assert.equal(chem.masteryScore, 74);
  assert.equal(chem.state, "LEARNING");
  assert.equal(chem.displayLabel, "Strong first attempt");
  assert.equal(chem.evidenceTier, "initial");
  assert.equal(chem.canonicalInterpretation.masteryLevel, "developing");
  assert.equal(chem.canonicalInterpretation.evidenceLevel, "initial");
  assert.equal(chem.canonicalInterpretation.recommendationType, "reinforce_retention");
  assert.match(chem.canonicalInterpretation.explanation, /74|initial|first|follow-up/i);

  // Math Phase 5.5 policy: 3 attempts (17/18, 16/18, 18/18) has only 2 qualifying 90%+ attempts
  // (16/18 = 88.89% does not qualify) -> stays STRONG pending 3rd qualifying 90%+ attempt.
  assert.equal(math.state, "STRONG");
  assert.ok(math.masteryScore >= 85);
  assert.equal(math.displayLabel, "Strong");
  assert.equal(math.eligibility.qualifyingMasteredAttemptCount, 2);
  assert.equal(math.retentionVerified, false);

  const insights = calculatePerformanceInsights({
    userObj: { id: "u-51", name: "Test Student", exam: "IAT 2027" },
    parentAttempts,
    questionAttempts,
    mockResults: [],
    pyqResults: [],
    mockQuestionAttempts: [],
    lessonSessions: [
      { lesson_id: "math_sets", status: "completed", updated_at: "2026-12-20T08:30:00.000Z" },
      { lesson_id: "chem_basic_concepts", status: "completed", updated_at: "2026-12-22T04:15:00.000Z" }
    ],
    revisions: [],
    sources: { lessonSessions: "available", sls: "available", mock: "available", orchestrator: "available" },
    now
  });

  // Clean 100% Chemistry must NOT appear in weakTopics ("Chapters to revisit") or improvementOpportunities
  assert.equal(insights.weakTopics.some(w => w.chapterId === "chem_basic_concepts"), false);
  assert.equal(insights.improvementOpportunities.some(w => w.chapterId === "chem_basic_concepts"), false);
  assert.equal(insights.weakTopics.length, 0);

  // Clean 100% Chemistry MUST appear in buildingConsistency with Dec 24 IST revision date
  const chemBuilding = insights.buildingConsistency.find(b => b.chapterId === "chem_basic_concepts");
  assert.ok(chemBuilding, "Expected chem_basic_concepts in buildingConsistency");
  assert.equal(chemBuilding.masteryScore, 74);
  assert.equal(chemBuilding.masteryLabel, "Strong first attempt");
  assert.equal(chemBuilding.nextRevisionDateIst, "2026-12-24");
  assert.equal(insights.strongTopics.some(s => s.chapterId === "math_sets"), true);
});

test("Tests 02 & 06: Low-score, partial, and declining chapters stay inside weakTopics / Needs review and are never labeled Strong first attempt", () => {
  const lowRows = buildChapterAttemptRows({
    attemptId: "att-low",
    chapterId: "phy_units",
    wrongQuestionIds: Object.keys(chapterQuizCatalog.phy_units.questions).slice(0, 12)
  });
  const lowParent = makeParentAttempt({
    id: "att-low",
    chapterId: "phy_units",
    subject: "Physics",
    rows: lowRows,
    startedAt: "2026-12-22T03:00:00.000Z",
    completedAt: "2026-12-22T03:20:00.000Z",
    durationSeconds: 1200
  });

  const midRows = buildChapterAttemptRows({
    attemptId: "att-mid",
    chapterId: "bio_diversity",
    wrongQuestionIds: Object.keys(chapterQuizCatalog.bio_diversity.questions).slice(0, 5)
  });
  const midParent = makeParentAttempt({
    id: "att-mid",
    chapterId: "bio_diversity",
    subject: "Biology",
    rows: midRows,
    startedAt: "2026-12-22T03:30:00.000Z",
    completedAt: "2026-12-22T03:50:00.000Z",
    durationSeconds: 1200
  });

  const analyticsRes = slsAnalytics.aggregateMetrics([lowParent, midParent], [...lowRows, ...midRows]);
  const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
  const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, [lowParent, midParent], learningCatalog);

  const phy = masteryRes.mastery.find(m => m.chapterId === "phy_units");
  const bio = masteryRes.mastery.find(m => m.chapterId === "bio_diversity");
  assert.notEqual(phy.displayLabel, "Strong first attempt");
  assert.notEqual(bio.displayLabel, "Strong first attempt");

  const insights = calculatePerformanceInsights({
    userObj: { id: "u-51" },
    parentAttempts: [lowParent, midParent],
    questionAttempts: [...lowRows, ...midRows],
    mockResults: [],
    pyqResults: [],
    mockQuestionAttempts: [],
    lessonSessions: [],
    revisions: [],
    sources: { lessonSessions: "available", sls: "available", mock: "available" },
    now: new Date("2026-12-22T05:00:00.000Z")
  });
  assert.equal(insights.weakTopics.some(w => w.chapterId === "phy_units"), true);
  assert.equal(insights.weakTopics.some(w => w.chapterId === "bio_diversity"), true);
  assert.equal(insights.buildingConsistency.length, 0);
});

test("Tests 04-05 & 25: Cross-subject accuracy weights by question count (69/72 = 96%, never naive 97%) and readiness stays withheld at 2/4 subjects", () => {
  const { parentAttempts, questionAttempts } = buildPhase5Fixture();
  const insights = calculatePerformanceInsights({
    userObj: { id: "u-51" },
    parentAttempts,
    questionAttempts,
    mockResults: [],
    pyqResults: [],
    mockQuestionAttempts: [],
    lessonSessions: [],
    revisions: [],
    sources: { lessonSessions: "available", sls: "available", mock: "available" },
    now: new Date("2026-12-22T05:00:00.000Z")
  });

  // 51/54 (Math) + 18/18 (Chem) = 69/72 = 95.8333...% -> rounds to 96%
  assert.equal(insights.overview.totalResponses, 72);
  assert.equal(insights.overview.distinctQuestionsAttempted, 36);
  assert.equal(Math.round(insights.overview.aggregateQuizAccuracy), 96);
  assert.equal(insights.readiness.assessedSubjectsCount, 2);
  assert.equal(insights.readiness.isEstimateAvailable, false);
  assert.equal(insights.readiness.state, "LIMITED_ASSESSMENT_EVIDENCE");
  // Subject isolation: Chemistry 100%, Math 94%
  const chemSub = insights.subjectPerformance.find(s => s.name === "Chemistry");
  const mathSub = insights.subjectPerformance.find(s => s.name === "Mathematics");
  assert.equal(Math.round(chemSub.score), 100);
  assert.equal(Math.round(mathSub.score), 94);
});

test("Tests 15-17: Chemistry Basic Concepts Q1-Q18 academic clarity (Q4, Q5, Q9, Q17, Q18) and authoritative grading", () => {
  const chemQs = chapterQuizCatalog.chem_basic_concepts.questions;
  assert.equal(Object.keys(chemQs).length, 18);

  const q9 = chemQs["chem_basic_concepts-q9"];
  assert.equal(q9.correctAnswerIndex, 2);

  // Verify frontend lessonContent.ts stems and explanations directly
  const lessonContentSrc = fs.readFileSync(
    path.join(__dirname, "../../frontend/src/data/lessonContent.ts"),
    "utf8"
  );
  const startIdx = lessonContentSrc.indexOf("id: 'chem_basic_concepts-q1'");
  const chemSlice = lessonContentSrc.slice(Math.max(0, startIdx - 120), startIdx + 12000);

  // Q4 & Q18 explicitly state STP convention (1 atm, 0 °C; 22.4 L/mol)
  assert.equal((chemSlice.match(/22\.4\s*L\/mol/gi) || []).length >= 2, true);
  assert.equal((chemSlice.match(/1\s*atm/gi) || []).length >= 2, true);
  // Q9 explicitly scopes normality to complete neutralisation with NaOH and gives balanced reaction
  assert.match(chemSlice, /complete neutralisation with NaOH/i);
  assert.match(chemSlice, /0\.9 N/);
  assert.match(chemSlice, /H₃PO₄ \+ 3NaOH → Na₃PO₄ \+ 3H₂O/);
  // Q17 explicitly scopes complete neutralisation
  assert.match(chemSlice, /complete neutralisation/i);

  // Authoritative grading scores Q9=2 as correct even if client submits bogus correctAnswerIndex=0
  const graded = gradeChapterQuizQuestions({
    chapterId: "chem_basic_concepts",
    questions: [
      {
        question_id: "chem_basic_concepts-q9",
        selectedOption: 2,
        correctAnswerIndex: 0,
        topic_id: q9.topicId,
        difficulty: q9.difficulty,
        time_taken_seconds: 5,
        estimated_time_seconds: q9.estimatedTimeSeconds,
        question_order: 0
      }
    ]
  });
  assert.equal(graded.correctCount, 1);
  assert.equal(graded.mismatchCount, 1);
  assert.equal(graded.gradedQuestions[0].correct_answer, 2);
});

test("Tests 19-21: Recommendation & analytics expose comparable prior-attempt deltas without distorting 1st attempt", () => {
  const { parentAttempts, questionAttempts } = buildPhase5Fixture();
  const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);
  const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
  const recRes = slsRecommendationEngine.generateRecommendations(analyticsRes, weaknessRes, learningCatalog);

  const mathSum = recRes.chapterSummaries.math_sets;
  const chemSum = recRes.chapterSummaries.chem_basic_concepts;

  // Math attempt 2 was 16/18, attempt 3 was 18/18 -> comparableDeltaCorrect = +2
  assert.equal(mathSum.latestAttemptCorrect, 18);
  assert.equal(mathSum.latestAttemptTotal, 18);
  assert.equal(mathSum.previousAttemptCorrect, 16);
  assert.equal(mathSum.previousAttemptTotal, 18);
  assert.equal(mathSum.comparableDeltaCorrect, 2);

  // Chem attempt 1 has no prior attempt -> null delta
  assert.equal(chemSum.latestAttemptCorrect, 18);
  assert.equal(chemSum.latestAttemptTotal, 18);
  assert.equal(chemSum.previousAttemptCorrect, null);
  assert.equal(chemSum.comparableDeltaCorrect, null);
});

test("Tests 12-14 & 26: Asia/Kolkata streak and event dates separate 21 Dec vs 22 Dec accurately", () => {
  // 2026-12-21T18:25:00Z = 2026-12-21 23:55 IST
  // 2026-12-21T18:35:00Z = 2026-12-22 00:05 IST
  const streakInfo = calculateStudyStreak({
    lessonSessions: [
      { id: "ls_m", chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T18:25:00.000Z" },
      { id: "ls_c", chapter_id: "chem_basic_concepts", status: "completed", completed_at: "2026-12-21T18:35:00.000Z" }
    ],
    chapterQuizAttempts: [
      { id: "q1", chapter_id: "chem_basic_concepts", completed_at: "2026-12-22T04:30:00.000Z" }
    ],
    mockResults: [
      { id: "qm_1", mock_id: "qm_phy_units_01", mock_title: "Quick Mock", created_at: "2026-12-22T04:00:00.000Z" }
    ],
    pyqResults: [],
    revisions: [],
    now: new Date("2026-12-22T05:00:00.000Z")
  });
  assert.equal(streakInfo.currentStreak, 2);
  assert.equal(streakInfo.events.lessonEvents.find(e => e.chapterId === "math_sets").dateKey, "2026-12-21");
  assert.equal(streakInfo.events.lessonEvents.find(e => e.chapterId === "chem_basic_concepts").dateKey, "2026-12-22");
  // Quick mocks (qm_*) must NOT pollute full mock event dates
  assert.equal(streakInfo.events.mockDates.length, 0);
});

test("Tests 22-24: HTTP /api/sls/recommendations & /api/chapter-quiz/submit return enriched chapterContext, syncVersion, and idempotent results", async () => {
  const { parentAttempts, questionAttempts } = buildPhase5Fixture();
  const dbRows = {
    users: [{ id: "u-51", email: "p51@example.com", name: "P51", plan: "free", is_pro: false }],
    chapter_quiz_attempts: [...parentAttempts],
    question_attempts: [...questionAttempts],
    student_lesson_sessions: [
      { id: "ls1", user_id: "u-51", chapter_id: "chem_basic_concepts", status: "completed", progress_percent: 100, completed_at: "2026-12-22T04:15:00.000Z" }
    ],
    student_revisions: [],
    mock_results: [],
    pyq_results: []
  };

  function makeQuery(table) {
    let rows = (dbRows[table] || []).map(r => ({ ...r }));
    const chain = {
      select() { return chain; },
      eq(col, val) { rows = rows.filter(r => r[col] === val); return chain; },
      neq(col, val) { rows = rows.filter(r => r[col] !== val); return chain; },
      in(col, vals) { rows = rows.filter(r => vals.includes(r[col])); return chain; },
      gte(col, val) { rows = rows.filter(r => String(r[col] ?? "") >= String(val)); return chain; },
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
      update(payload) {
        rows = rows.map(r => Object.assign(r, payload));
        return chain;
      },
      upsert(payload) {
        const items = Array.isArray(payload) ? payload : [payload];
        if (!dbRows[table]) dbRows[table] = [];
        dbRows[table].push(...items);
        rows = items;
        return chain;
      },
      then(resolve, reject) {
        return Promise.resolve({ data: rows, error: null }).then(resolve, reject);
      }
    };
    return chain;
  }

  const jwt = require("jsonwebtoken");
  const Module = require("node:module");
  const http = require("node:http");
  const express = require("express");
  process.env.JWT_SECRET = process.env.JWT_SECRET || "phase51-test-secret";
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

  const server = http.createServer(capturedApp);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const token = jwt.sign({ id: "u-51", userId: "u-51", email: "p51@example.com" }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  try {
    const recResp = await fetch(`${baseUrl}/api/sls/recommendations?chapterId=chem_basic_concepts`, { headers });
    assert.equal(recResp.status, 200);
    const recJson = await recResp.json();
    assert.ok(recJson.chapterContext, "Expected chapterContext on recommendations response");
    assert.equal(recJson.chapterContext.masteryScore, 74);
    assert.equal(recJson.chapterContext.masteryLabel, "Strong first attempt");
    assert.equal(recJson.chapterContext.evidenceTier, "initial");
    assert.equal(recJson.chapterContext.latestAttemptCorrect, 18);
    assert.equal(recJson.chapterContext.latestAttemptTotal, 18);
    assert.ok(recJson.chapterContext.nextRevisionDateIst, "Expected nextRevisionDateIst on chapterContext");

    const mathRecResp = await fetch(`${baseUrl}/api/sls/recommendations?chapterId=math_sets`, { headers });
    assert.equal(mathRecResp.status, 200);
    const mathRecJson = await mathRecResp.json();
    assert.equal(mathRecJson.chapterContext.previousAttemptCorrect, 16);
    assert.equal(mathRecJson.chapterContext.previousAttemptTotal, 18);
    assert.equal(mathRecJson.chapterContext.comparableDeltaCorrect, 2);
    assert.equal(mathRecJson.chapterContext.masteryLabel, "Strong");
    assert.equal(mathRecJson.chapterContext.qualifyingMasteredAttemptCount, 2);

    // Submit a new chem_basic_concepts attempt with explicit submission_id & verify syncVersion + idempotency
    const chemQs = Object.values(chapterQuizCatalog.chem_basic_concepts.questions).map((q, idx) => ({
      question_id: q.id,
      topic_id: q.topicId,
      difficulty: q.difficulty,
      selectedOption: q.correctAnswerIndex,
      correctAnswerIndex: q.correctAnswerIndex,
      time_taken_seconds: 5,
      estimated_time_seconds: q.estimatedTimeSeconds,
      question_order: idx
    }));
    const payload = {
      chapter_id: "chem_basic_concepts",
      subject: "Chemistry",
      submission_id: "p51-idem-1",
      questions: chemQs,
      started_at: "2026-12-22T05:01:00.000Z",
      completed_at: "2026-12-22T05:02:30.000Z"
    };
    const sub1 = await fetch(`${baseUrl}/api/chapter-quiz/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });
    assert.equal(sub1.status, 200);
    const sub1Json = await sub1.json();
    assert.equal(sub1Json.success, true);
    assert.ok(sub1Json.syncVersion, "Expected syncVersion on quiz submit response");
    assert.equal(sub1Json.attemptSummary.correct_answers, 18);
    assert.equal(sub1Json.attemptSummary.total_questions, 18);

    const countAfterFirst = dbRows.chapter_quiz_attempts.filter(a => a.chapter_id === "chem_basic_concepts").length;
    const sub2 = await fetch(`${baseUrl}/api/chapter-quiz/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });
    assert.equal(sub2.status, 200);
    const countAfterSecond = dbRows.chapter_quiz_attempts.filter(a => a.chapter_id === "chem_basic_concepts").length;
    assert.equal(countAfterSecond, countAfterFirst, "Duplicate submission_id must not create duplicate row");
  } finally {
    server.close();
  }
});
