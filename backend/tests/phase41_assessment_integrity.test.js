const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const http = require("node:http");

const learningCatalog = require("../data/learningCatalog.json");
const chapterQuizCatalog = require("../data/chapterQuizCatalog.json");
const { gradeChapterQuizQuestions } = require("../services/chapterQuizGrader");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");
const { analyzeWeaknesses } = require("../services/slsWeaknessEngine");
const { generateMasteryStates } = require("../services/slsMasteryEngine");
const { presentStudyCoach } = require("../services/studyCoachPresenter");
const { formatTopicLabel } = require("../services/topicLabels");

test("1. validate_chapter_quizzes enforces structural + explanation integrity and server catalog sync across all 1404 questions", async () => {
  const { validateChapterQuizzes } = await import("../../scripts/validate_chapter_quizzes.mjs");
  const res = await validateChapterQuizzes({ checkCatalogSync: true });
  assert.equal(res.errors.length, 0, `Expected 0 chapter quiz validation errors, found: ${res.errors.join(" | ")}`);
  assert.equal(res.chapterCount, 78);
  assert.equal(res.totalQuestions, 1404);
  assert.equal(res.countsByStatus.FORMAT_ERROR, 0);
  assert.equal(res.countsByStatus.EXPLANATION_ERROR, 0);
  assert.equal(res.countsByStatus.STRUCTURALLY_VALID, 1404);
  assert.equal(res.catalogInSync, true);
});

test("2. Fixed chapter quiz answer keys & topic tags match mathematical ground truth", async () => {
  const { DETAILED_LESSONS } = await import("../../frontend/src/data/lessonContent.ts");
  const qById = (ch, id) => DETAILED_LESSONS[ch].quizQuestions.find(q => q.id === id);

  assert.equal(qById("math_sets", "math_sets-q7").options[qById("math_sets", "math_sets-q7").correctAnswerIndex], "4083");
  assert.equal(qById("math_sets", "math_sets-q18").topicId, "function-injective-surjective");
  assert.equal(qById("math_perm_comb", "math_perm_comb-q15").options[qById("math_perm_comb", "math_perm_comb-q15").correctAnswerIndex], "616");
  assert.equal(qById("math_complex", "math_complex-q16").options[qById("math_complex", "math_complex-q16").correctAnswerIndex], "-2");
  assert.equal(qById("math_trig", "math_trig-q17").options[qById("math_trig", "math_trig-q17").correctAnswerIndex], "1/sqrt(10)");
  assert.equal(qById("math_straight_lines", "math_straight_lines-q15").options[qById("math_straight_lines", "math_straight_lines-q15").correctAnswerIndex], "(1, 2)");
  assert.equal(qById("math_3d_geo", "math_3d_geo-q13").options[qById("math_3d_geo", "math_3d_geo-q13").correctAnswerIndex], "3/sqrt(2)");
  assert.equal(qById("math_3d_geo", "math_3d_geo-q15").options[qById("math_3d_geo", "math_3d_geo-q15").correctAnswerIndex], "y - 3z + 6 = 0");
  assert.equal(qById("math_3d_geo", "math_3d_geo-q18").options[qById("math_3d_geo", "math_3d_geo-q18").correctAnswerIndex], "25x + 17y + 62z - 78 = 0");
  assert.equal(qById("math_stats", "math_stats-q13").options[qById("math_stats", "math_stats-q13").correctAnswerIndex], "4 and 7");
  assert.equal(qById("math_vec", "math_vec-q6").options[qById("math_vec", "math_vec-q6").correctAnswerIndex], "15 * sqrt(2)");
  assert.equal(qById("math_diff", "math_diff-q15").options[qById("math_diff", "math_diff-q15").correctAnswerIndex], "-y * (1 + dy/dx)³");
  assert.equal(qById("chem_surface", "chem_surface-q14").options[qById("chem_surface", "chem_surface-q14").correctAnswerIndex], "25");
  assert.equal(qById("chem_thermo", "chem_thermo-q14").options[qById("chem_thermo", "chem_thermo-q14").correctAnswerIndex], "-96.8 kJ");
  assert.equal(qById("chem_basic_concepts", "chem_basic_concepts-q13").options[qById("chem_basic_concepts", "chem_basic_concepts-q13").correctAnswerIndex], "52.3%");
  assert.equal(qById("chem_org_basics", "chem_org_basics-q11").options[qById("chem_org_basics", "chem_org_basics-q11").correctAnswerIndex], "⁻CH₂-CH=CH-O⁺");
  assert.equal(qById("chem_org_basics", "chem_org_basics-q14").options[qById("chem_org_basics", "chem_org_basics-q14").correctAnswerIndex], "Anthracene");
});

test("3. chapterQuizGrader authoritatively scores math_sets-q7=1 even when client sends stale index 2", () => {
  const mathSetsQs = Object.values(chapterQuizCatalog.math_sets.questions);
  assert.equal(mathSetsQs.length, 18);
  const payloadQuestions = mathSetsQs.map((q, idx) => ({
    question_id: q.id,
    topic_id: q.topicId,
    difficulty: q.difficulty,
    estimated_time_seconds: q.estimatedTimeSeconds,
    // Simulate choosing '4083' (index 1) on q7, missing q18, getting rest right, while sending stale key 2 for q7
    selectedOption: q.id === "math_sets-q18" ? 0 : q.correctAnswerIndex,
    correctAnswerIndex: q.id === "math_sets-q7" ? 2 : q.correctAnswerIndex,
    time_taken_seconds: 6,
    question_order: idx
  }));
  const graded = gradeChapterQuizQuestions({ chapterId: "math_sets", questions: payloadQuestions });
  assert.equal(graded.correctCount, 17);
  assert.equal(graded.wrongCount, 1);
  assert.equal(graded.accuracy, 94);
  assert.equal(graded.mismatchCount, 1);
  const q7Row = graded.gradedQuestions.find(x => x.question_id === "math_sets-q7");
  assert.equal(q7Row.correct_answer, 1);
  assert.equal(q7Row.is_correct, true);
});

test("4. learningCatalog registers all 78 chapter topicIds across Physics, Chemistry, Mathematics, and Biology", () => {
  for (const chId of Object.keys(chapterQuizCatalog)) {
    assert.ok(learningCatalog[chId], `Missing learningCatalog chapter ${chId}`);
    const catSet = new Set(learningCatalog[chId].topicIds);
    for (const q of Object.values(chapterQuizCatalog[chId].questions)) {
      assert.ok(catSet.has(q.topicId), `learningCatalog[${chId}] missing topicId ${q.topicId}`);
    }
  }
  assert.ok(!learningCatalog.math_sets.topicIds.includes("injective-onto-quadratic"));
});

test("5. Evidence-aware Readiness States A-E prevent single chapter quiz (89%/94%) from becoming 89% overall readiness", () => {
  // State A: No activity
  const stateA = calculatePerformanceInsights({ userObj: {}, parentAttempts: [], questionAttempts: [], mockResults: [], mockQuestionAttempts: [], lessonSessions: [] });
  assert.equal(stateA.readiness.state, "NO_ACTIVITY");
  assert.equal(stateA.readiness.current, 0);
  assert.equal(stateA.readiness.isEstimateAvailable, false);

  // State B: Learning started only
  const stateB = calculatePerformanceInsights({
    userObj: {}, parentAttempts: [], questionAttempts: [], mockResults: [], mockQuestionAttempts: [],
    lessonSessions: [{ chapter_id: "math_sets", status: "completed" }]
  });
  assert.equal(stateB.readiness.state, "LEARNING_STARTED");
  assert.equal(stateB.readiness.isEstimateAvailable, false);
  assert.ok(stateB.readiness.current >= 1 && stateB.readiness.current <= 5);

  // State C: Completed 1 lesson + 18Q Math Sets quiz (17/18 = 94%), 0 full mocks
  const stateC = calculatePerformanceInsights({
    userObj: {},
    parentAttempts: [{ chapter_id: "math_sets", subject: "Mathematics", total_questions: 18, correct_answers: 17, wrong_answers: 1, unanswered_answers: 0, created_at: "2026-12-21T10:00:00Z" }],
    questionAttempts: Array.from({ length: 18 }, (_, i) => ({
      chapter_id: "math_sets", subject: "Mathematics", topic_id: `t${i}`, selected_answer: i === 17 ? 0 : 1, is_correct: i !== 17
    })),
    mockResults: [], mockQuestionAttempts: [],
    lessonSessions: [{ chapter_id: "math_sets", status: "completed" }]
  });
  assert.equal(stateC.readiness.state, "LIMITED_ASSESSMENT_EVIDENCE");
  assert.equal(stateC.readiness.isEstimateAvailable, false);
  assert.equal(stateC.readiness.quizAccuracy, 94);
  assert.equal(stateC.readiness.assessedSubjectsCount, 1);
  assert.ok(stateC.readiness.current < 10, `State C readiness must not inflate to ${stateC.readiness.current}%`);

  // State C with two attempts on the same chapter (16/18 + 17/18 -> cumulative 91.67% -> 92%), 0 full mocks: still bounded
  const stateCTwo = calculatePerformanceInsights({
    userObj: {},
    parentAttempts: [
      { chapter_id: "math_sets", subject: "Mathematics", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, created_at: "2026-12-21T09:00:00Z" },
      { chapter_id: "math_sets", subject: "Mathematics", total_questions: 18, correct_answers: 17, wrong_answers: 1, unanswered_answers: 0, created_at: "2026-12-21T10:00:00Z" }
    ],
    questionAttempts: Array.from({ length: 36 }, (_, i) => ({
      chapter_id: "math_sets", subject: "Mathematics", topic_id: `t${i % 18}`, selected_answer: i < 3 ? 0 : 1, is_correct: i >= 3
    })),
    mockResults: [], mockQuestionAttempts: [],
    lessonSessions: [{ chapter_id: "math_sets", status: "completed" }]
  });
  assert.equal(stateCTwo.readiness.state, "LIMITED_ASSESSMENT_EVIDENCE");
  assert.equal(stateCTwo.readiness.isEstimateAvailable, false);
  assert.equal(stateCTwo.readiness.quizAccuracy, 92);
  assert.ok(stateCTwo.readiness.current < 10, `Cumulative 92% quiz accuracy must never become 92% overall readiness (got ${stateCTwo.readiness.current})`);

  // State D: 1 Full Mock (provisional)
  const stateD = calculatePerformanceInsights({
    userObj: {}, parentAttempts: [], questionAttempts: [], mockQuestionAttempts: [], lessonSessions: [],
    mockResults: [{ id: "m1", mock_id: "IAT_FULL_01", score: 120, correct: 35, wrong: 20, skipped: 5, total_questions: 60, created_at: "2026-12-21T11:00:00Z" }]
  });
  assert.equal(stateD.readiness.state, "FIRST_FULL_MOCK");
  assert.equal(stateD.readiness.isEstimateAvailable, true);
  assert.equal(stateD.readiness.isProvisional, true);

  // State E: 2+ Full Mocks (established)
  const stateE = calculatePerformanceInsights({
    userObj: {}, parentAttempts: [], questionAttempts: [], mockQuestionAttempts: [], lessonSessions: [],
    mockResults: [
      { id: "m1", mock_id: "IAT_FULL_01", score: 120, correct: 35, wrong: 20, skipped: 5, total_questions: 60, created_at: "2026-12-21T10:00:00Z" },
      { id: "m2", mock_id: "IAT_FULL_02", score: 156, correct: 42, wrong: 12, skipped: 6, total_questions: 60, created_at: "2026-12-21T12:00:00Z" }
    ]
  });
  assert.equal(stateE.readiness.state, "ESTABLISHED_ASSESSMENT_HISTORY");
  assert.equal(stateE.readiness.isEstimateAvailable, true);
  assert.equal(stateE.readiness.isProvisional, false);
  assert.equal(stateE.readiness.evidenceLevel, "SUFFICIENT");
});

test("6. slsWeaknessEngine exposes single-attempt missed concepts in conceptsToRevisit with human-readable topicTitle", () => {
  const analytics = {
    hasData: true,
    analytics: {
      overall: { totalAttempts: 1 },
      chapters: [{ chapterId: "math_sets", subject: "Mathematics", attempts: 1, totalQuestions: 18, correct: 17, wrong: 1, unanswered: 0, accuracy: 94.44, averageTimeSeconds: 6, speedRatio: 0.1 }],
      topics: [
        { chapterId: "math_sets", topicId: "cartesian-product-elements", attempts: 1, correct: 1, wrong: 0, accuracy: 100, speedRatio: 0.2 },
        { chapterId: "math_sets", topicId: "function-injective-surjective", attempts: 2, correct: 1, wrong: 1, accuracy: 50, speedRatio: 0.3 }
      ],
      difficulties: []
    }
  };
  const res = analyzeWeaknesses(analytics);
  assert.equal(res.weaknessAnalysis.summary.totalWeakTopics, 0);
  assert.equal(res.weaknessAnalysis.conceptsToRevisit.length, 1);
  assert.equal(res.weaknessAnalysis.conceptsToRevisit[0].topicId, "function-injective-surjective");
  assert.equal(res.weaknessAnalysis.conceptsToRevisit[0].topicTitle, "One-to-one and onto functions");
  assert.equal(res.weaknessAnalysis.conceptsToRevisit[0].chapterTitle, "Sets, Relations and Functions");
});

test("7. studyCoachPresenter personalizes post-quiz feedback cleanly instead of telling student to complete first quiz", () => {
  const coach = presentStudyCoach({
    actionPlan: {
      primaryAction: { id: "a1", type: "START_NEW_LESSON", title: "Study Units", chapterId: "phy_units", chapterTitle: "Units, Measurements & Error Analysis", subject: "Physics", ctaLabel: "Start Lesson" },
      secondaryActions: []
    },
    quizAttempts: [{ chapter_id: "math_sets", correct_answers: 17, wrong_answers: 1, total_questions: 18, completed_at: "2026-12-21T10:05:00Z" }],
    questionAttempts: [{ chapter_id: "math_sets", topic_id: "cartesian-product-elements", selected_answer: 2, is_correct: false }],
    lessonSessions: [{ chapter_id: "math_sets", status: "completed" }]
  });
  assert.equal(coach.coachSummary.status, "BUILDING_EVIDENCE");
  assert.ok(coach.coachSummary.message.includes("Sets, Relations and Functions"));
  assert.ok(coach.coachSummary.message.includes("17/18 (94%)"));
  assert.ok(coach.coachSummary.message.includes("Cartesian products and subset counting"));
  assert.ok(!/complete your first diagnostic/i.test(coach.coachSummary.message));
  assert.ok(coach.missedConcepts[0].topicTitle === "Cartesian products and subset counting");

  // Two-attempt scenario: Attempt 1 had wrong answer, Attempt 2 scored 18/18 (100%) -> do not stale-lecture on old Attempt 1 miss
  const cleanRetakeCoach = presentStudyCoach({
    actionPlan: {
      primaryAction: { id: "a1", type: "START_NEW_LESSON", title: "Study Units", chapterId: "phy_units", chapterTitle: "Units, Measurements & Error Analysis", subject: "Physics", ctaLabel: "Start Lesson" },
      secondaryActions: []
    },
    quizAttempts: [
      { id: "att-1", chapter_id: "math_sets", correct_answers: 16, wrong_answers: 2, total_questions: 18, completed_at: "2026-12-21T09:00:00Z" },
      { id: "att-2", chapter_id: "math_sets", correct_answers: 18, wrong_answers: 0, total_questions: 18, completed_at: "2026-12-21T10:05:00Z" }
    ],
    questionAttempts: [
      { quiz_attempt_id: "att-1", chapter_id: "math_sets", topic_id: "cartesian-product-elements", selected_answer: 2, is_correct: false },
      { quiz_attempt_id: "att-2", chapter_id: "math_sets", topic_id: "cartesian-product-elements", selected_answer: 1, is_correct: true }
    ],
    lessonSessions: [{ chapter_id: "math_sets", status: "completed" }]
  });
  assert.equal(cleanRetakeCoach.missedConcepts.length, 0);
  assert.ok(cleanRetakeCoach.coachSummary.message.includes("18/18 (100%)"));
  assert.ok(!cleanRetakeCoach.coachSummary.message.includes("100%))"));
  assert.ok(!cleanRetakeCoach.coachSummary.title.includes("Revisit Cartesian"));
});

test("8. assess_historical_quiz_impact safely distinguishes SAFE_INDEX_REGRADE vs OPTION_OR_STEM_REVISED", async () => {
  const { assessHistoricalAttempts } = await import("../../scripts/assess_historical_quiz_impact.mjs");
  const report = assessHistoricalAttempts([
    { quiz_attempt_id: "qa-1", chapter_id: "math_sets", question_id: "math_sets-q7", topic_id: "cartesian-product-elements", selected_answer: 1, correct_answer: 2, is_correct: false },
    { quiz_attempt_id: "qa-1", chapter_id: "math_sets", question_id: "math_sets-q18", topic_id: "injective-onto-quadratic", selected_answer: 2, correct_answer: 2, is_correct: true },
    { quiz_attempt_id: "qa-2", chapter_id: "math_trig", question_id: "math_trig-q17", topic_id: "trig-triple-angle-eval", selected_answer: 1, correct_answer: 1, is_correct: true }
  ]);
  assert.equal(report.dryRun, true);
  assert.equal(report.databaseModified, false);
  assert.equal(report.affectedByIndexBug, 1);
  assert.equal(report.affectedByRevisedStemOrOption, 1);
  assert.equal(report.topicTagRemaps, 1);
  assert.equal(report.impactedAttempts.find(x => x.question_id === "math_sets-q7").scoreDeltaForStudent, 1);
  assert.equal(report.impactedAttempts.find(x => x.question_id === "math_trig-q17").classification, "OPTION_OR_STEM_REVISED_MANUAL_POLICY");
});

test("9. End-to-end HTTP quiz submit + dashboard-summary + insights + weaknesses integration on isolated Supabase stub", async () => {
  const state = {
    users: [{ id: "u-41", name: "Phase41 Tester", email: "p41@test.local", plan: "FREE", is_pro: false }],
    chapter_quiz_attempts: [],
    question_attempts: [],
    mock_results: [],
    mock_question_attempts: [],
    student_lesson_sessions: [{ user_id: "u-41", chapter_id: "math_sets", subject: "Mathematics", status: "completed", scroll_progress: 100 }],
    student_revisions: [],
    study_plans: []
  };

  function makeQuery(table) {
    const ops = [];
    let pendingInsert = null;
    const execute = async () => {
      let rows = [...(state[table] || [])];
      if (pendingInsert) {
        const inserted = pendingInsert.map((r, i) => ({ id: r.id || `${table}_${Date.now()}_${i}`, created_at: r.created_at || new Date().toISOString(), ...r }));
        state[table].push(...inserted);
        return { data: inserted, error: null };
      }
      for (const [op, k, v] of ops) {
        if (op === "eq") rows = rows.filter(r => r[k] === v);
      }
      const singleOp = ops.find(o => o[0] === "single" || o[0] === "maybeSingle");
      if (singleOp) return { data: rows[0] || null, error: null };
      return { data: rows, error: null };
    };
    const builder = {
      select() { return builder; },
      eq(k, v) { ops.push(["eq", k, v]); return builder; },
      order() { return builder; },
      limit() { return builder; },
      insert(rows) { pendingInsert = Array.isArray(rows) ? rows : [rows]; return builder; },
      update() { return builder; },
      delete() { return builder; },
      upsert() { return builder; },
      single() { ops.push(["single"]); return execute(); },
      maybeSingle() { ops.push(["maybeSingle"]); return execute(); },
      then(resolve, reject) { return execute().then(resolve, reject); }
    };
    return builder;
  }

  const jwt = require("jsonwebtoken");
  const { createClient } = require("@supabase/supabase-js");
  const Module = require("node:module");
  const origLoad = Module._load;
  process.env.JWT_SECRET = process.env.JWT_SECRET || "phase41_test_secret";
  process.env.SUPABASE_URL = process.env.SUPABASE_URL || "https://stub.supabase.local";
  process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub_service_role_key";
  process.env.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_phase41_stub";
  process.env.RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "stub_razorpay_secret";
  const token = jwt.sign({ id: "u-41", userId: "u-41", email: "p41@test.local", plan: "FREE" }, process.env.JWT_SECRET);

  const express = require("express");
  const origListen = express.application.listen;
  let capturedServer = null;
  express.application.listen = function () { return { close() {} }; };

  const stubSupa = { from: (t) => makeQuery(t) };
  Module._load = function (request, parent, isMain) {
    if (request === "@supabase/supabase-js") return { createClient: () => stubSupa };
    return origLoad.apply(this, arguments);
  };

  delete require.cache[require.resolve("../server.js")];
  let serverMod;
  try {
    // Load express app from server.js without starting real port; capture express instance via express override
    let capturedApp = null;
    express.application.listen = function (...args) { capturedApp = this; return { close() {} }; };
    require("../server.js");
    capturedServer = http.createServer(capturedApp);
    await new Promise(res => capturedServer.listen(0, "127.0.0.1", res));
  } finally {
    Module._load = origLoad;
    express.application.listen = origListen;
  }

  const port = capturedServer.address().port;
  const base = `http://127.0.0.1:${port}`;
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  try {
    // Submit Math Sets 18Q quiz: user picks option 1 ('4083') on q7 (even sending stale correctAnswerIndex=2) and misses q18
    const mathSetsQs = Object.values(chapterQuizCatalog.math_sets.questions);
    const submitRes = await fetch(`${base}/api/chapter-quiz/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        submission_id: "sub-phase41-test-1",
        chapter_id: "math_sets",
        subject: "Mathematics",
        started_at: "2026-12-21T10:00:00.000Z",
        completed_at: "2026-12-21T10:01:43.000Z",
        questions: mathSetsQs.map((q, idx) => ({
          question_id: q.id,
          topic_id: q.topicId,
          difficulty: q.difficulty,
          estimated_time_seconds: q.estimatedTimeSeconds,
          selectedOption: q.id === "math_sets-q18" ? 0 : q.correctAnswerIndex,
          correctAnswerIndex: q.id === "math_sets-q7" ? 2 : q.correctAnswerIndex,
          time_taken_seconds: 5,
          question_order: idx
        }))
      })
    });
    const submitBody = await submitRes.json();
    assert.equal(submitRes.status, 200);
    assert.equal(submitBody.success, true);

    const [sumRes, insRes, weakRes, actionRes] = await Promise.all([
      fetch(`${base}/api/dashboard-summary`, { headers }).then(r => r.json()),
      fetch(`${base}/api/student/performance-insights`, { headers }).then(r => r.json()),
      fetch(`${base}/api/sls/weaknesses`, { headers }).then(r => r.json()),
      fetch(`${base}/api/student/action-plan`, { headers }).then(r => r.json())
    ]);

    assert.equal(state.chapter_quiz_attempts[0].correct_answers, 17);
    assert.equal(sumRes.total_attempts, 0);
    assert.equal(sumRes.quiz_attempts_count, 1);
    assert.equal(sumRes.quiz_accuracy, 94);
    assert.equal(sumRes.overall_assessed_accuracy, 94);
    const mathRow = sumRes.subject_performance.find(s => s.subject === "Mathematics");
    assert.ok(mathRow);
    assert.equal(mathRow.quizAccuracy, 94);
    assert.equal(mathRow.quizAttempts, 1);

    assert.equal(insRes.readiness.state, "LIMITED_ASSESSMENT_EVIDENCE");
    assert.equal(insRes.readiness.isEstimateAvailable, false);
    assert.ok(insRes.readiness.current < 10);

    assert.ok(weakRes.weaknessAnalysis.conceptsToRevisit.some(c => c.topicId === "function-injective-surjective"));
    assert.ok(actionRes.studyCoach.coachSummary.message.includes("17/18 (94%)"));
  } finally {
    capturedServer?.close();
  }
});
