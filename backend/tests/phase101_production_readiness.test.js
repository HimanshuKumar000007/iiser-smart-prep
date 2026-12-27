const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const express = require("express");
const Module = require("node:module");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const jwt = require("jsonwebtoken");

process.env.SUPABASE_URL = process.env.SUPABASE_URL || "http://127.0.0.1:54321";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub-service-role-key";
process.env.JWT_SECRET = process.env.JWT_SECRET || "phase101-test-secret";
process.env.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_stub";
process.env.RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "rzp_secret_stub";

const pyqQuestions = require("../data/pyqQuestions.json");
const learningCatalog = require("../data/learningCatalog.json");
const {
  buildCanonicalPyqSummary,
  buildWeeklyGoalEvidence,
  evaluateWeeklyGoal,
} = require("../services/weeklyGoalProgress");
const {
  buildAiTutorMessages,
  BASE_IISER_SYSTEM_PROMPT,
} = require("../services/aiTutorPrompt");
const { aggregateMetrics } = require("../services/slsAnalytics");
const { analyzeWeaknesses } = require("../services/slsWeaknessEngine");
const { generateMasteryStates } = require("../services/slsMasteryEngine");
const { buildRevisionQueue } = require("../services/slsRevisionEngine");
const {
  RECOVERY_STATES,
  RECOVERY_EVENT_TYPES,
  resolveConceptRecoveryMap,
} = require("../services/recoveryLifecycleService");
const { buildRecoveryIntelligence } = require("../services/recoveryPrioritisationEngine");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");
const { presentStudyCoach } = require("../services/studyCoachPresenter");

function createStubDb(seed = {}) {
  const tables = {
    users: [...(seed.users || [])],
    mock_results: [...(seed.mock_results || [])],
    mock_question_attempts: [...(seed.mock_question_attempts || [])],
    chapter_quiz_attempts: [...(seed.chapter_quiz_attempts || [])],
    question_attempts: [...(seed.question_attempts || [])],
    student_lesson_sessions: [...(seed.student_lesson_sessions || [])],
    student_revisions: [...(seed.student_revisions || [])],
    user_study_plans: [...(seed.user_study_plans || [])],
    student_concept_recovery_events: [...(seed.student_concept_recovery_events || [])],
    user_stats: [...(seed.user_stats || [])],
    payments: [...(seed.payments || [])],
  };

  function evalOrExpr(row, expr) {
    return String(expr)
      .split(",")
      .some((clause) => {
        const m = clause.trim().match(/^([^.]+)\.(eq|neq|is|like|ilike|gte|lte)\.(.+)$/);
        if (!m) return false;
        const [, col, op, rawVal] = m;
        const val = rawVal === "null" ? null : rawVal === "true" ? true : rawVal === "false" ? false : rawVal;
        if (op === "eq" || op === "is") return row[col] === val;
        if (op === "neq") return row[col] !== val;
        if (op === "like") return String(row[col] || "").startsWith(String(val).replace(/%$/, ""));
        if (op === "ilike") return String(row[col] || "").toLowerCase().includes(String(val).replace(/%/g, "").toLowerCase());
        if (op === "gte") return row[col] >= val;
        if (op === "lte") return row[col] <= val;
        return false;
      });
  }

  function makeQuery(table) {
    const state = { filters: [], orders: [], limit: null, action: "select", payload: null };
    const exec = () => {
      if (state.action === "insert") {
        const incoming = Array.isArray(state.payload) ? state.payload : [state.payload];
        const inserted = incoming.map((row) => ({ id: row.id || crypto.randomUUID(), ...row }));
        tables[table].push(...inserted);
        return { data: inserted, error: null };
      }
      if (state.action === "upsert") {
        const incoming = Array.isArray(state.payload) ? state.payload : [state.payload];
        for (const row of incoming) {
          const idx = tables[table].findIndex((r) => r.user_id && r.user_id === row.user_id);
          if (idx >= 0) tables[table][idx] = { ...tables[table][idx], ...row };
          else tables[table].push({ id: row.id || crypto.randomUUID(), ...row });
        }
        return { data: incoming, error: null };
      }
      if (state.action === "delete") {
        tables[table] = tables[table].filter((r) => !state.filters.every((f) => f(r)));
        return { data: [], error: null };
      }
      let out = tables[table].filter((r) => state.filters.every((f) => f(r)));
      for (const o of state.orders) {
        out = [...out].sort((a, b) =>
          a[o.col] === b[o.col] ? 0 : (a[o.col] > b[o.col] ? 1 : -1) * (o.asc ? 1 : -1)
        );
      }
      if (state.limit !== null) out = out.slice(0, state.limit);
      return { data: out, error: null };
    };

    const builder = {
      select() { return builder; },
      insert(rows) { state.action = "insert"; state.payload = rows; return builder; },
      upsert(rows) { state.action = "upsert"; state.payload = rows; return builder; },
      delete() { state.action = "delete"; return builder; },
      eq(col, val) { state.filters.push((r) => String(r?.[col]) === String(val)); return builder; },
      neq(col, val) { state.filters.push((r) => String(r?.[col]) !== String(val)); return builder; },
      gte(col, val) { state.filters.push((r) => String(r?.[col] || "") >= String(val)); return builder; },
      or(expr) { state.filters.push((r) => evalOrExpr(r, expr)); return builder; },
      order(col, opts) { state.orders.push({ col, asc: opts?.ascending !== false }); return builder; },
      limit(n) { state.limit = n; return builder; },
      single() {
        const res = exec();
        if (!res.data?.length) return Promise.resolve({ data: null, error: { code: "PGRST116", message: "No row" } });
        return Promise.resolve({ data: res.data[0], error: null });
      },
      maybeSingle() {
        const res = exec();
        return Promise.resolve({ data: res.data?.[0] || null, error: null });
      },
      then(resolve, reject) {
        return Promise.resolve(exec()).then(resolve, reject);
      },
    };
    return builder;
  }

  return {
    tables,
    createClient: () => ({ from: (table) => makeQuery(table) }),
  };
}

function loadServerWithStub(stub) {
  const targetFiles = [
    require.resolve("../server"),
    require.resolve("../services/mockHistory"),
    require.resolve("../routes/quickMocks"),
    require.resolve("../routes/admin"),
    require.resolve("../routes/leaderboard"),
    require.resolve("../ai_insights"),
  ];
  for (const f of targetFiles) delete require.cache[f];

  let capturedServer = null;
  const origListen = express.application.listen;
  const prevPort = process.env.PORT;
  process.env.PORT = "0";
  express.application.listen = function () {
    capturedServer = origListen.call(this, 0, "127.0.0.1");
    return capturedServer;
  };

  const originalLoad = Module._load;
  Module._load = function (request, parent, isMain) {
    if (request === "@supabase/supabase-js") {
      return { createClient: stub.createClient };
    }
    return originalLoad.apply(this, arguments);
  };
  try {
    require("../server");
    return {
      server: capturedServer,
      cleanup: () => {
        express.application.listen = origListen;
        if (prevPort === undefined) delete process.env.PORT;
        else process.env.PORT = prevPort;
        if (capturedServer) {
          capturedServer.close();
          if (typeof capturedServer.closeAllConnections === "function") {
            capturedServer.closeAllConnections();
          }
        }
        targetFiles.forEach((f) => delete require.cache[f]);
      },
    };
  } finally {
    Module._load = originalLoad;
  }
}

test("1-4: PYQ 10-question untimed submit + immediate report + history reload + cross-user guard + Quick Mock 404", async () => {
  const userFreeId = "aaaaaaaa-1111-4111-8111-aaaaaaaaaaaa";
  const otherUserId = "bbbbbbbb-2222-4222-8222-bbbbbbbbbbbb";
  const legacySessionId = "cccccccc-3333-4333-8333-cccccccccccc";
  const qmId = "dddddddd-4444-4444-8444-dddddddddddd";

  const iat2017 = pyqQuestions.filter((q) => q.exam === "IAT" && q.year === 2017);
  assert.equal(iat2017.length, 60);
  const sample10 = iat2017.slice(0, 10);

  // Pre-seed a previously saved 10-question session (5 correct, 5 skipped -> previously failed with 404)
  const stub = createStubDb({
    users: [
      { id: userFreeId, name: "Free Student", email: "free@example.com", plan: "FREE", is_pro: false },
      { id: otherUserId, name: "Other Student", email: "other@example.com", plan: "FREE", is_pro: false },
    ],
    mock_results: [
      {
        id: legacySessionId,
        user_id: userFreeId,
        mock_id: "pyq_year_iat_2017",
        mock_title: "IAT 2017",
        score: 5,
        total_questions: 10,
        correct: 5,
        wrong: 0,
        skipped: 5,
        time_taken: 180,
        subject: "Biology",
        created_at: "2026-12-23T10:00:00.000Z",
      },
      {
        id: qmId,
        user_id: userFreeId,
        mock_id: "qm_phy_units_01",
        mock_title: "Quick Mock",
        score: 12,
        total_questions: 16,
        correct: 12,
        wrong: 4,
        skipped: 0,
        time_taken: 300,
        created_at: "2026-12-23T11:00:00.000Z",
      },
    ],
    mock_question_attempts: sample10.map((q, idx) => ({
      id: `pre-${idx}`,
      mock_result_id: legacySessionId,
      user_id: userFreeId,
      mock_id: "pyq_year_iat_2017",
      question_id: q.id,
      chapter_id: q.chapterId,
      topic_id: q.topicId,
      subject: q.subject,
      selected_answer: idx < 5 ? q.correct : null,
      correct_answer: q.correct,
      is_correct: idx < 5,
      time_taken_seconds: 18,
      question_order: idx + 1,
    })),
  });

  const { server, cleanup } = loadServerWithStub(stub);
  if (!server.listening) {
    await new Promise((resolve) => server.once("listening", resolve));
  }

  try {
    const baseUrl = `http://127.0.0.1:${server.address().port}`;
    const tokenFree = jwt.sign({ id: userFreeId, email: "free@example.com", plan: "FREE" }, process.env.JWT_SECRET);
    const tokenOther = jwt.sign({ id: otherUserId, email: "other@example.com", plan: "FREE" }, process.env.JWT_SECRET);

    // Scenario A: Existing historical saved PYQ session report MUST load (no 404!)
    const legacyReportRes = await fetch(`${baseUrl}/api/mock/attempts/${legacySessionId}`, {
      headers: { Authorization: `Bearer ${tokenFree}` },
    });
    assert.equal(legacyReportRes.status, 200, "Existing saved PYQ session report must return HTTP 200");
    const legacyReport = await legacyReportRes.json();
    assert.equal(legacyReport.success, true);
    assert.equal(legacyReport.mockResult.totalQuestions, 10);
    assert.equal(legacyReport.mockResult.attemptedCount, 5);
    assert.equal(legacyReport.mockResult.correct, 5);
    assert.equal(legacyReport.mockResult.wrong, 0);
    assert.equal(legacyReport.mockResult.skipped, 5);
    assert.equal(legacyReport.mockResult.accuracy, 100);
    assert.equal(legacyReport.mockResult.coverage, 50);
    assert.equal(legacyReport.mockResult.marks, 20);
    assert.equal(legacyReport.mockResult.maxMarks, 40);
    assert.equal(legacyReport.attempts.length, 10);
    assert.ok(legacyReport.mockResult.subjectBreakdown.length >= 1);

    // Cross-user isolation must reject with HTTP 403
    const forbiddenRes = await fetch(`${baseUrl}/api/mock/attempts/${legacySessionId}`, {
      headers: { Authorization: `Bearer ${tokenOther}` },
    });
    assert.equal(forbiddenRes.status, 403);

    // Quick Mock must remain HTTP 404
    const qmReportRes = await fetch(`${baseUrl}/api/mock/attempts/${qmId}`, {
      headers: { Authorization: `Bearer ${tokenFree}` },
    });
    assert.equal(qmReportRes.status, 404);

    // Scenario B: Start & submit new untimed session + idempotent retry + reload report
    const startRes = await fetch(`${baseUrl}/api/pyq/session/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenFree}` },
      body: JSON.stringify({ exam: "IAT", yearRange: [2017], count: 10, practiceMode: "Practice" }),
    });
    assert.equal(startRes.status, 200);
    const startData = await startRes.json();
    assert.equal(startData.questions.length, 10);

    const submitPayload = {
      submissionId: startData.sessionId,
      mockId: "pyq_year_iat_2017",
      mockTitle: "IAT 2017",
      practiceMode: "Untimed",
      startedAt: "2026-12-24T09:00:00.000Z",
      completedAt: "2026-12-24T09:03:00.000Z",
      answers: startData.questions.map((q, idx) => {
        const orig = pyqQuestions.find((p) => p.id === q.id);
        return {
          questionId: q.id,
          selectedAnswer: idx < 5 ? orig.correct : -1,
          timeTakenSeconds: 18,
        };
      }),
    };

    const sub1 = await fetch(`${baseUrl}/api/pyq/session/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenFree}` },
      body: JSON.stringify(submitPayload),
    });
    assert.equal(sub1.status, 200);
    const sub1Json = await sub1.json();
    assert.equal(sub1Json.correct, 5);
    assert.equal(sub1Json.skipped, 5);
    assert.equal(sub1Json.accuracy, 100);
    assert.equal(sub1Json.coverage, 50);

    // Retry submit with identical submissionId must not duplicate DB rows
    const countBeforeRetry = stub.tables.mock_results.length;
    const sub2 = await fetch(`${baseUrl}/api/pyq/session/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenFree}` },
      body: JSON.stringify(submitPayload),
    });
    assert.equal(sub2.status, 200);
    assert.equal(stub.tables.mock_results.length, countBeforeRetry);

    const liveReportRes = await fetch(`${baseUrl}/api/mock/attempts/${startData.sessionId}`, {
      headers: { Authorization: `Bearer ${tokenFree}` },
    });
    assert.equal(liveReportRes.status, 200);
    const liveReport = await liveReportRes.json();
    assert.equal(liveReport.attempts[0].question, pyqQuestions.find((p) => p.id === startData.questions[0].id).question);
    assert.ok(typeof liveReport.attempts[0].explanation === "string" && liveReport.attempts[0].explanation.length > 0);
  } finally {
    cleanup();
  }
});

test("5-8: False weekly-goal verification fixed across PYQs (untimed/timed/skipped), quizzes, full mocks & revisions", () => {
  const weekStart = "2026-12-21";
  const weekEnd = "2026-12-27";

  const mockResults = [
    // Untimed 10-Q PYQ with only 5 answered and 5 skipped
    {
      id: "pyq-s1",
      user_id: "u1",
      mock_id: "pyq_year_iat_2017",
      mock_title: "IAT 2017",
      practice_mode: "untimed",
      correct: 5,
      wrong: 0,
      skipped: 5,
      total_questions: 10,
      created_at: "2026-12-23T10:00:00.000Z",
    },
    // Timed 15-Q PYQ — must NOT satisfy an untimed PYQ goal!
    {
      id: "pyq-timed",
      user_id: "u1",
      mock_id: "pyq_year_iat_2018",
      mock_title: "IAT 2018",
      practice_mode: "timed",
      correct: 15,
      wrong: 0,
      skipped: 0,
      total_questions: 15,
      created_at: "2026-12-23T11:00:00.000Z",
    },
    // Out-of-week untimed PYQ — must NOT count for this week!
    {
      id: "pyq-old",
      user_id: "u1",
      mock_id: "pyq_year_iat_2017",
      practice_mode: "untimed",
      correct: 15,
      wrong: 0,
      skipped: 0,
      total_questions: 15,
      created_at: "2026-12-10T11:00:00.000Z",
    },
    // Practice-only Quick Mock — must NOT satisfy Full Mock or Quiz goal!
    {
      id: "qm-1",
      user_id: "u1",
      mock_id: "qm_phy_units_01",
      correct: 16,
      wrong: 0,
      skipped: 0,
      total_questions: 16,
      created_at: "2026-12-23T12:00:00.000Z",
    },
  ];

  const mockQuestionAttempts = [
    ...Array.from({ length: 10 }, (_, i) => ({
      mock_result_id: "pyq-s1",
      mock_id: "pyq_year_iat_2017",
      question_id: `iat-2017-00${i + 1}`,
      selected_answer: i < 5 ? 0 : null,
      is_correct: i < 5,
    })),
    ...Array.from({ length: 15 }, (_, i) => ({
      mock_result_id: "pyq-timed",
      mock_id: "pyq_year_iat_2018",
      question_id: `iat-2018-0${i + 1}`,
      selected_answer: 1,
      is_correct: true,
    })),
  ];

  const evidence5 = buildWeeklyGoalEvidence({
    mockResults,
    mockQuestionAttempts,
    quizAttempts: [{ id: "q1", chapter_id: "phy_units", total_questions: 18, correct_answers: 0, wrong_answers: 0, completed_at: "2026-12-23T12:00:00Z" }], // all-skipped quiz
    lessonSessions: [{ chapter_id: "chem_basic_concepts::modules", status: "in_progress", updated_at: "2026-12-23T13:00:00Z" }],
  });

  const paperGoal5 = evaluateWeeklyGoal(
    { id: "paper", task: "Try 15 past IAT questions untimed" },
    evidence5,
    { weekStartKey: weekStart, weekEndKey: weekEnd }
  );
  assert.equal(paperGoal5.verified, false);
  assert.equal(paperGoal5.state, "partial");
  assert.equal(paperGoal5.progressCount, 5);
  assert.equal(paperGoal5.progressLabel, "5/15 questions completed");

  const emptyQuizGoal = evaluateWeeklyGoal(
    { id: "quiz", task: "Complete a starter chapter quiz" },
    evidence5,
    { weekStartKey: weekStart, weekEndKey: weekEnd }
  );
  assert.equal(emptyQuizGoal.verified, false, "0-answered quiz must not verify");
  assert.equal(emptyQuizGoal.state, "submitted");

  const mockGoal = evaluateWeeklyGoal(
    { id: "mock", task: "Take your baseline full mock test" },
    evidence5,
    { weekStartKey: weekStart, weekEndKey: weekEnd }
  );
  assert.equal(mockGoal.verified, false, "Quick Mock must not satisfy Full Mock goal");

  // Completing 10 more untimed answered PYQs in the same week reaches 15/15 and verifies cleanly
  const evidence15 = buildWeeklyGoalEvidence({
    mockResults: [
      ...mockResults,
      {
        id: "pyq-s2",
        user_id: "u1",
        mock_id: "pyq_year_iat_2017",
        mock_title: "IAT 2017",
        practice_mode: "untimed",
        correct: 8,
        wrong: 2,
        skipped: 0,
        total_questions: 10,
        created_at: "2026-12-24T10:00:00.000Z",
      },
    ],
    mockQuestionAttempts: [
      ...mockQuestionAttempts,
      ...Array.from({ length: 10 }, (_, i) => ({
        mock_result_id: "pyq-s2",
        mock_id: "pyq_year_iat_2017",
        question_id: `iat-2017-02${i}`,
        selected_answer: 0,
        is_correct: i < 8,
      })),
    ],
  });
  const paperGoal15 = evaluateWeeklyGoal(
    { id: "paper", task: "Try 15 past IAT questions untimed" },
    evidence15,
    { weekStartKey: weekStart, weekEndKey: weekEnd }
  );
  assert.equal(paperGoal15.verified, true);
  assert.equal(paperGoal15.state, "verified");
  assert.equal(paperGoal15.progressLabel, "15/15 questions completed · Verified");
});

test("9: AI Doubt Solver system prompt & modes enforce scientific accuracy on Accuracy vs Precision", () => {
  assert.match(BASE_IISER_SYSTEM_PROMPT, /Never claim precision is universally necessary for accuracy/i);
  for (const [modeLabel, marker] of [
    ["Step by step", "Explain the reasoning step by step, then give the answer."],
    ["Hint only", "Give just one useful hint. Do not reveal the answer or the complete solution."],
    ["Quick answer", "Answer briefly, giving the key reason or formula."],
    ["Check my work", "Check my attempt. Identify the first mistake and explain the correction. Ask for my working if missing."],
  ]) {
    const built = buildAiTutorMessages({
      messages: [{ role: "user", content: `[Subject: PHYSICS] [${marker}] What is the difference between accuracy and precision?` }],
      userContext: { overallAccuracy: 75, totalAttempts: 1, streakDays: 3 },
    });
    assert.equal(built[0].role, "system");
    assert.match(built[0].content, new RegExp(`Mode — ${modeLabel}`, "i"));
    assert.match(built[0].content, /Accuracy vs Precision/i);
    assert.match(built[0].content, /Focus subject: PHYSICS/i);
  }
});

test("10-12: Standardised PYQ & Performance counts (5 solved vs 10 seen), 0-attempt empty state & Quick Mock isolation", () => {
  // 0-attempt state
  const emptyPyq = buildCanonicalPyqSummary({ mockResults: [], mockQuestionAttempts: [], pyqQuestions, learningCatalog });
  assert.equal(emptyPyq.summary.questionsSolved, 0);
  assert.equal(emptyPyq.summary.questionsAnswered, 0);
  assert.equal(emptyPyq.summary.uniqueQuestionsSeen, 0);
  assert.equal(emptyPyq.summary.accuracy, "No Evidence");
  assert.equal(emptyPyq.summary.yearsAttempted, 0);

  // 10 PYQs seen, 5 answered correctly, 5 skipped
  const s10 = pyqQuestions.filter((q) => q.year === 2017).slice(0, 10);
  const pyqRows = [
    { id: "r1", user_id: "u1", mock_id: "pyq_year_iat_2017", mock_title: "IAT 2017", score: 5, correct: 5, wrong: 0, skipped: 5, total_questions: 10, created_at: "2026-12-23T10:00:00Z" },
    { id: "qm1", user_id: "u1", mock_id: "qm_phy_units_01", mock_title: "Quick Mock", score: 16, correct: 16, wrong: 0, skipped: 0, total_questions: 16, created_at: "2026-12-23T11:00:00Z" },
  ];
  const pyqAtts = [
    ...s10.map((q, idx) => ({
      id: `a${idx}`,
      mock_result_id: "r1",
      user_id: "u1",
      mock_id: "pyq_year_iat_2017",
      question_id: q.id,
      subject: q.subject,
      selected_answer: idx < 5 ? q.correct : null,
      is_correct: idx < 5,
    })),
    {
      id: "qm-child",
      mock_result_id: "qm1",
      user_id: "u1",
      mock_id: "qm_phy_units_01",
      question_id: "qm_q1",
      subject: "Physics",
      selected_answer: 1,
      is_correct: true,
    },
  ];

  const summary = buildCanonicalPyqSummary({ mockResults: pyqRows, mockQuestionAttempts: pyqAtts, pyqQuestions, learningCatalog });
  assert.equal(summary.summary.questionsSolved, 5);
  assert.equal(summary.summary.questionsAnswered, 5);
  assert.equal(summary.summary.uniqueQuestionsSeen, 10);
  assert.equal(summary.summary.accuracy, "100%");
  assert.equal(summary.summary.yearsAttempted, 1);

  const insights = calculatePerformanceInsights({
    mockResults: [],
    pyqResults: [pyqRows[0]],
    mockQuestionAttempts: pyqAtts,
    parentAttempts: [],
    questionAttempts: [],
    lessonSessions: [],
    revisions: [],
  });
  assert.equal(insights.overview.questionsSolved, 5, "Performance and PYQ solved count must match identically");
  assert.equal(insights.overview.uniqueQuestionsSeen, 10);
  assert.equal(insights.overview.pyq.questionsAnswered, 5);
  assert.equal(insights.overview.pyq.uniqueQuestionsSeen, 10);
  assert.equal(insights.overview.mocksCompleted, 0);

  const coach = presentStudyCoach({
    actionPlan: { primaryAction: { type: "NO_ACTION", state: "COMPLETED" }, secondaryActions: [] },
    rawMockQuestionAttempts: pyqAtts,
    pyqSessionsCount: 1,
  });
  assert.equal(coach.evidence.answeredQuestions, 5, "Study Coach must exclude skipped and Quick Mock items");
});

test("13: Verified 2025/2026 PYQ paper import pipeline validates strictly and preserves 420 verified count until verified import", async () => {
  const { validateIncomingPyqPaper } = await import(pathToFileURL(path.resolve(__dirname, "../../scripts/import_pyq_paper.mjs")).href);
  const catalogue = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../frontend/src/components/dashboard/paperCatalogue.json"), "utf8"));
  assert.equal(catalogue.years.reduce((s, y) => s + y.count, 0), 420);
  assert.deepEqual(catalogue.pendingPapers.map((p) => p.year), [2025, 2026]);

  // Unverified / incomplete 2025 paper fails strictly
  const badRes = validateIncomingPyqPaper(
    { year: 2025, exam: "IAT", questions: [{ question: "Test", options: ["1", "2", "3", "4"], correct: 0, subject: "Physics" }] },
    { existingQuestions: pyqQuestions, learningCatalog }
  );
  assert.equal(badRes.valid, false);

  // Build valid 60-Q synthetic official-format bundle -> passes validator cleanly without mutating repo files
  const subjChap = [
    ["Physics", "phy_units"],
    ["Chemistry", "chem_basic_concepts"],
    ["Mathematics", "math_sets"],
    ["Biology", "bio_diversity"],
  ];
  const valid60 = [];
  for (const [subj, chId] of subjChap) {
    for (let k = 0; k < 15; k++) {
      valid60.push({
        id: `iat-2025-${subj.toLowerCase()}-${k}`,
        exam: "IAT",
        year: 2025,
        subject: subj,
        chapterId: chId,
        question: `Official IAT 2025 ${subj} sample verification stem #${k + 1}`,
        options: [`Opt A ${k}`, `Opt B ${k}`, `Opt C ${k}`, `Opt D ${k}`],
        correct: k % 4,
        explanation: `Detailed derivation for ${subj} Q${k + 1}.`,
        difficulty: "Medium",
      });
    }
  }
  const okRes = validateIncomingPyqPaper(
    { year: 2025, exam: "IAT", officialSource: "https://iiseradmission.in", verifiedBy: "official-key", questions: valid60 },
    { existingQuestions: pyqQuestions, learningCatalog }
  );
  assert.equal(okRes.valid, true, okRes.errors.join("; "));
  assert.equal(okRes.normalizedQuestions.length, 60);
});

test("15-17: Coverage gap wording, Chemistry Mastered + concept retention verification, and controlled baseline preservation", () => {
  // Coverage gaps: 36 originally skipped, 1 subsequently verified -> 35 remaining
  const skippedTopics = [
    { chapterId: "bio_diversity", topicId: "animal-chordates-notochord", skippedCount: 1, sourceTypes: ["full_mock"] },
    { chapterId: "phy_electrostatics", topicId: "electric-dipole-field", skippedCount: 35, sourceTypes: ["full_mock"] },
  ];
  const recoveryMapGap = resolveConceptRecoveryMap({
    skippedTopics,
    recoveryEvents: [
      { chapter_id: "bio_diversity", topic_id: "animal-chordates-notochord", event_type: RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_PASSED, is_correct: true, created_at: "2026-12-23T12:00:00Z" },
    ],
    nowMs: Date.parse("2026-12-23T15:00:00Z"),
  });
  const intel = buildRecoveryIntelligence({
    skippedTopics,
    recoveryMap: recoveryMapGap,
    latestMock: { id: "m1", title: "IAT Full Mock 01", accuracy: 75, coverage: 40 },
  });
  assert.equal(intel.coverageGaps.originallySkippedQuestions, 36);
  assert.equal(intel.coverageGaps.subsequentlyAssessedQuestions, 1);
  assert.equal(intel.coverageGaps.pendingSkippedQuestions, 35);
  assert.match(intel.coverageGaps.guidanceMessage, /36 questions unattempted \(1 subsequently verified · 35 remaining coverage gaps\)/);

  // Chemistry Mastered across 2 study days (>=24h) + concept later-day re-assessment promotes recovered Chemistry concepts cleanly,
  // while a concept only answered on Day 1 (or missed after in Full Mock) stays RETENTION_PENDING / NEEDS_REVIEW.
  const t1 = "2026-12-22T09:00:00+05:30";
  const t2 = "2026-12-22T12:00:00+05:30";
  const t3 = "2026-12-22T14:00:00+05:30";
  const t4 = "2026-12-23T11:00:00+05:30";
  const nowMs = Date.parse("2026-12-23T13:00:00+05:30");

  const quizParents = [
    { id: "c1", chapter_id: "chem_basic_concepts", subject: "Chemistry", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, accuracy: 100, completed_at: t1 },
    { id: "c2", chapter_id: "chem_basic_concepts", subject: "Chemistry", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, accuracy: 88.89, completed_at: t2 },
    { id: "c3", chapter_id: "chem_basic_concepts", subject: "Chemistry", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, accuracy: 100, completed_at: t3 },
    { id: "c4", chapter_id: "chem_basic_concepts", subject: "Chemistry", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, accuracy: 100, completed_at: t4 },
  ];
  const quizQuestions = [
    // c1 clean
    ...Array.from({ length: 18 }, (_, i) => ({
      quiz_attempt_id: "c1",
      chapter_id: "chem_basic_concepts",
      topic_id: i === 0 ? "limiting-reagent" : "mole-concept",
      question_id: `cq_${i}`,
      selected_answer: 0,
      is_correct: true,
      time_taken_seconds: 30,
      estimated_time_seconds: 60,
      answered_at: t1,
    })),
    // c2 missed limiting-reagent & mole-ratio
    ...Array.from({ length: 18 }, (_, i) => ({
      quiz_attempt_id: "c2",
      chapter_id: "chem_basic_concepts",
      topic_id: i === 0 ? "limiting-reagent" : i === 1 ? "gravimetric-stoichiometry" : "mole-concept",
      question_id: `cq_${i}`,
      selected_answer: i < 2 ? 1 : 0,
      is_correct: i >= 2,
      time_taken_seconds: 30,
      estimated_time_seconds: 60,
      answered_at: t2,
    })),
    // c3 Day 1 clean
    ...Array.from({ length: 18 }, (_, i) => ({
      quiz_attempt_id: "c3",
      chapter_id: "chem_basic_concepts",
      topic_id: i === 0 ? "limiting-reagent" : i === 1 ? "gravimetric-stoichiometry" : "mole-concept",
      question_id: `cq_${i}`,
      selected_answer: 0,
      is_correct: true,
      time_taken_seconds: 30,
      estimated_time_seconds: 60,
      answered_at: t3,
    })),
    // c4 Day 2 clean (same concepts answered correctly >=24h after c1 on a new study day!)
    ...Array.from({ length: 18 }, (_, i) => ({
      quiz_attempt_id: "c4",
      chapter_id: "chem_basic_concepts",
      topic_id: i === 0 ? "limiting-reagent" : i === 1 ? "gravimetric-stoichiometry" : "mole-concept",
      question_id: `cq_${i}`,
      selected_answer: 0,
      is_correct: true,
      time_taken_seconds: 30,
      estimated_time_seconds: 60,
      answered_at: t4,
    })),
  ];

  const analyticsRes = aggregateMetrics(quizParents, quizQuestions);
  const weaknessRes = analyzeWeaknesses(analyticsRes);
  const masteryRes = generateMasteryStates(analyticsRes, weaknessRes, quizParents, learningCatalog);
  const chemMastery = masteryRes.mastery.find((m) => m.chapterId === "chem_basic_concepts");
  assert.equal(chemMastery.state, "MASTERED");

  const revQueue = buildRevisionQueue(masteryRes.mastery, [], nowMs, {});
  const recMap = resolveConceptRecoveryMap({
    analyticsTopics: analyticsRes.analytics.topics,
    revisionQueue: revQueue,
    nowMs,
  });

  // Recovered Chemistry concepts retested cleanly on Day 2 become RETENTION_VERIFIED
  assert.equal(recMap["chem_basic_concepts::limiting-reagent"].status, RECOVERY_STATES.RETENTION_VERIFIED);
  assert.equal(recMap["chem_basic_concepts::gravimetric-stoichiometry"].status, RECOVERY_STATES.RETENTION_VERIFIED);

  // Safeguard: If a mock miss on that concept happens AFTERWARDS, it NEVER blindly remains RETENTION_VERIFIED
  const postMockQuestions = [
    ...quizQuestions,
    {
      mock_result_id: "fm-later",
      chapter_id: "chem_basic_concepts",
      topic_id: "limiting-reagent",
      question_id: "fm_q_later",
      selected_answer: 2,
      is_correct: false,
      time_taken_seconds: 40,
      estimated_time_seconds: 60,
      answered_at: "2026-12-23T12:30:00+05:30",
    },
  ];
  const analyticsAfterMockMiss = aggregateMetrics(quizParents, postMockQuestions);
  const recMapAfterMiss = resolveConceptRecoveryMap({
    analyticsTopics: analyticsAfterMockMiss.analytics.topics,
    revisionQueue: revQueue,
    nowMs,
  });
  assert.notEqual(
    recMapAfterMiss["chem_basic_concepts::limiting-reagent"].status,
    RECOVERY_STATES.RETENTION_VERIFIED,
    "Must never blindly grant retention when concept was missed more recently in another assessment"
  );
});
