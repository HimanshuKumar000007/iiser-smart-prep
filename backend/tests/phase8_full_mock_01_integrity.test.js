const { test } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const jwt = require("jsonwebtoken");
const express = require("express");

process.env.SUPABASE_URL = process.env.SUPABASE_URL || "https://stub.supabase.co";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub-service-role-key";
process.env.JWT_SECRET = process.env.JWT_SECRET || "phase8-test-secret";
process.env.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_stub";
process.env.RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "rzp_secret_stub";

function createInMemorySupabase(seed = {}, options = {}) {
  const tables = {
    users: [...(seed.users || [])],
    mock_results: [...(seed.mock_results || [])],
    mock_question_attempts: [...(seed.mock_question_attempts || [])],
    chapter_quiz_attempts: [...(seed.chapter_quiz_attempts || [])],
    question_attempts: [...(seed.question_attempts || [])],
    student_lesson_sessions: [...(seed.student_lesson_sessions || [])],
    student_revisions: [...(seed.student_revisions || [])],
    user_study_plans: [...(seed.user_study_plans || [])],
    user_streaks: [...(seed.user_streaks || [])],
    quiz_revisions: [...(seed.quiz_revisions || [])],
    mock_reconciliation_audit_log: [...(seed.mock_reconciliation_audit_log || [])],
  };

  const preMigrationCols = Boolean(options.preMigrationSchema);
  const PRE_MIGRATION_BLOCKED = new Set([
    "assessment_type",
    "marks",
    "paper_version",
    "response_state",
    "question_version",
    "answer_key_version",
    "original_correct_answer",
    "original_is_correct",
    "reconciled_at",
    "reconciliation_batch_id",
  ]);

  function makeBuilder(tableName) {
    const state = {
      action: "select",
      payload: null,
      filters: [],
      orders: [],
      limitN: null,
      singleMode: null,
    };

    const matchesFilters = (row) =>
      state.filters.every(([col, val, op]) => {
        if (op === "eq") return String(row[col]) === String(val);
        if (op === "neq") return String(row[col]) !== String(val);
        if (op === "like") return String(row[col] || "").startsWith(String(val).replace(/%$/, ""));
        if (op === "in") return Array.isArray(val) && val.map(String).includes(String(row[col]));
        if (op === "gte") return String(row[col] || "") >= String(val);
        return true;
      });

    const runQuery = () => {
      if (preMigrationCols && tableName === "mock_reconciliation_audit_log" && state.action === "insert") {
        return { data: null, error: { code: "42P01", message: 'relation "mock_reconciliation_audit_log" does not exist' } };
      }

      if (preMigrationCols && (state.action === "insert" || state.action === "update")) {
        const items = Array.isArray(state.payload) ? state.payload : [state.payload];
        for (const item of items) {
          for (const k of Object.keys(item || {})) {
            if (PRE_MIGRATION_BLOCKED.has(k)) {
              return { data: null, error: { code: "42703", message: `column "${k}" of relation "${tableName}" does not exist` } };
            }
          }
        }
      }

      const table = tables[tableName] || (tables[tableName] = []);
      let rows = table.filter(matchesFilters);

      if (state.action === "insert") {
        const items = Array.isArray(state.payload) ? state.payload : [state.payload];
        const out = [];
        for (const item of items) {
          const rec = { created_at: new Date().toISOString(), id: crypto.randomUUID(), ...item };
          table.push(rec);
          out.push(rec);
        }
        rows = out;
      } else if (state.action === "upsert") {
        const items = Array.isArray(state.payload) ? state.payload : [state.payload];
        const out = [];
        for (const item of items) {
          const idx = item.id ? table.findIndex((r) => r.id === item.id) : -1;
          if (idx >= 0) {
            table[idx] = { ...table[idx], ...item };
            out.push(table[idx]);
          } else {
            const rec = { created_at: new Date().toISOString(), id: crypto.randomUUID(), ...item };
            table.push(rec);
            out.push(rec);
          }
        }
        rows = out;
      } else if (state.action === "update") {
        for (const r of rows) Object.assign(r, state.payload);
      } else if (state.action === "delete") {
        tables[tableName] = table.filter((row) => !rows.includes(row));
        return { data: rows, error: null };
      }

      if (state.orders.length > 0) {
        rows = [...rows].sort((a, b) => {
          for (const { col, ascending } of state.orders) {
            const va = a[col] ?? "";
            const vb = b[col] ?? "";
            if (va < vb) return ascending ? -1 : 1;
            if (va > vb) return ascending ? 1 : -1;
          }
          return 0;
        });
      }

      if (typeof state.limitN === "number") rows = rows.slice(0, state.limitN);
      if (state.singleMode === "single") {
        return rows.length === 1 ? { data: rows[0], error: null } : { data: null, error: { message: "Row not found" } };
      }
      if (state.singleMode === "maybeSingle") {
        return { data: rows[0] || null, error: null };
      }
      return { data: rows, error: null };
    };

    const builder = {
      select() { return builder; },
      insert(payload) { state.action = "insert"; state.payload = payload; return builder; },
      upsert(payload) { state.action = "upsert"; state.payload = payload; return builder; },
      update(payload) { state.action = "update"; state.payload = payload; return builder; },
      delete() { state.action = "delete"; return builder; },
      eq(col, val) { state.filters.push([col, val, "eq"]); return builder; },
      neq(col, val) { state.filters.push([col, val, "neq"]); return builder; },
      like(col, val) { state.filters.push([col, val, "like"]); return builder; },
      in(col, val) { state.filters.push([col, val, "in"]); return builder; },
      gte(col, val) { state.filters.push([col, val, "gte"]); return builder; },
      order(col, opts = {}) { state.orders.push({ col, ascending: opts.ascending !== false }); return builder; },
      limit(n) { state.limitN = n; return builder; },
      single() { state.singleMode = "single"; return Promise.resolve(runQuery()); },
      maybeSingle() { state.singleMode = "maybeSingle"; return Promise.resolve(runQuery()); },
      then(resolve, reject) { return Promise.resolve(runQuery()).then(resolve, reject); },
    };
    return builder;
  }

  return { tables, createClient: () => ({ from: makeBuilder }) };
}

function loadWithSupabaseStub(moduleRelPath, stub) {
  const supabasePkgPath = require.resolve("@supabase/supabase-js");
  const prevSupabaseCache = require.cache[supabasePkgPath];
  require.cache[supabasePkgPath] = {
    id: supabasePkgPath,
    filename: supabasePkgPath,
    loaded: true,
    exports: { createClient: stub.createClient },
  };
  const resolvedTarget = require.resolve(moduleRelPath);
  const serviceFilesToFlush = [
    resolvedTarget,
    require.resolve("../services/mockSubmission"),
    require.resolve("../services/mockResultAnalysis"),
    require.resolve("../services/mockHistory"),
    require.resolve("../services/mockAnalytics"),
    require.resolve("../services/performanceInsightsService"),
    require.resolve("../services/mockReconciliationService"),
    require.resolve("../services/mockPaperRegistry"),
    require.resolve("../services/slsAnalytics"),
    require.resolve("../services/slsWeaknessEngine"),
    require.resolve("../services/slsMasteryEngine"),
    require.resolve("../services/attemptCache"),
  ];
  for (const f of serviceFilesToFlush) delete require.cache[f];
  try {
    return require(resolvedTarget);
  } finally {
    if (prevSupabaseCache) require.cache[supabasePkgPath] = prevSupabaseCache;
  }
}

function withStubbedServer(stub, fn) {
  const origListen = express.application.listen;
  const prevPort = process.env.PORT;
  process.env.PORT = "0";
  let capturedServer = null;
  express.application.listen = function () {
    capturedServer = origListen.call(this, 0, "127.0.0.1");
    return capturedServer;
  };
  loadWithSupabaseStub("../server", stub);

  return (async () => {
    if (capturedServer && !capturedServer.listening) {
      await new Promise((resolve) => capturedServer.once("listening", resolve));
    }
    const baseUrl = `http://127.0.0.1:${capturedServer.address().port}`;
    try {
      await fn(baseUrl);
    } finally {
      express.application.listen = origListen;
      if (prevPort === undefined) delete process.env.PORT;
      else process.env.PORT = prevPort;
      if (capturedServer) {
        capturedServer.close();
        if (typeof capturedServer.closeAllConnections === "function") capturedServer.closeAllConnections();
      }
    }
  })();
}

test("1. Full Mock 01 paper & SVG diagram integrity + authoritative server grading", () => {
  const mock01 = JSON.parse(
    fs.readFileSync(path.join(__dirname, "../../frontend/src/data/mockTests/iat_full_01.json"), "utf8")
  );
  assert.equal(mock01.questions.length, 60);

  const q4 = mock01.questions.find((q) => q.id === 4);
  assert.equal(q4.correct, 3);
  assert.equal(q4.options[3], "kQ/(a²√2)");
  assert.ok(q4.explanation.includes("y-components cancel") && q4.explanation.includes("Option D"));

  const q6 = mock01.questions.find((q) => q.id === 6);
  assert.ok(q6.question.includes("constant nonzero acceleration") && q6.question.includes("t > T unspecified"));
  assert.equal(q6.correct, 3);

  const q7 = mock01.questions.find((q) => q.id === 7);
  assert.ok(q7.question.includes("fixed, frictionless curved track"));
  assert.equal(q7.options[q7.correct], "Total mechanical energy");

  const q21 = mock01.questions.find((q) => q.id === 21);
  assert.ok(!q21.question.includes("directly"));
  assert.ok(q21.question.includes("coupled equilibria"));
  assert.equal(q21.correct, 3);

  const q37 = mock01.questions.find((q) => q.id === 37);
  assert.ok(q37.question.includes("a_n / (1 + 2a_n)"));
  assert.equal(q37.questionVersion, "2026-12-26-v2");
  assert.equal(q37.correct, 0);

  const q43 = mock01.questions.find((q) => q.id === 43);
  assert.equal(q43.image, "/assets/diagrams/mock01_q43_complex.svg");
  const q43Svg = fs.readFileSync(path.join(__dirname, "../../frontend/assets/diagrams/mock01_q43_complex.svg"), "utf8");
  assert.ok(q43Svg.includes("cx=\"240\" cy=\"140\" r=\"100\""));
  assert.ok(q43Svg.includes("|z − 2i| = 2") && !q43Svg.includes("|z| - 2i|"));

  const q45 = mock01.questions.find((q) => q.id === 45);
  assert.equal(q45.chapterId, "math_complex");
  assert.equal(q45.topicId, "quadratic-equations-roots");

  const q57Svg = fs.readFileSync(path.join(__dirname, "../../frontend/assets/diagrams/mock01_q57_nephron.svg"), "utf8");
  assert.ok(q57Svg.includes("Bowman's capsule cup wall"));
  assert.ok(!q57Svg.includes("strictly to capillary tuft"));
  assert.ok(q57Svg.includes("points=\"134,89 145,88 141,80\""));

  const { resolveAuthoritativeMockAnswer } = require("../services/mockPaperRegistry");
  // Simulate a stale client still sending buggy key correctAnswer: 1 on Q4 while student selected 3 (D)
  const resolvedQ4 = resolveAuthoritativeMockAnswer("IAT_FULL_01", {
    questionId: "4",
    selectedAnswer: 3,
    correctAnswer: 1,
    chapterId: "phy_electrostatics",
    topicId: "electric-dipole-field",
  });
  assert.equal(resolvedQ4.correctAnswer, 3);
  assert.equal(resolvedQ4.isCorrect, true);
});

test("2. Controlled account journey: preserves 9 quizzes & 4 mastery chapters, outputs 66/240 (18/6/36, 75%), 0 Biology skip weaknesses, clean Baseline Comparison, and Provisional readiness", async () => {
  const userId = "11111111-2222-4333-8444-555555555555";
  const otherUserId = "99999999-8888-4777-8666-555555555555";
  const freeUser = { id: userId, email: "phase8@example.com", name: "Phase8 Student", plan: "FREE", is_pro: false, plan_expiry: null };

  // Seed 4 completed lessons (including SMART_LESSON rows in mock_results!), 9 chapter quizzes across 4 chapters,
  // 4 active weaknesses, and 4 recently recovered concepts before taking Full Mock 01.
  const seedQuizAttempts = [
    // math_sets: 3 attempts (recovered 2)
    { id: "qz-m1", user_id: userId, chapter_id: "math_sets", subject: "Mathematics", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-21T08:00:00Z", completed_at: "2026-12-21T08:00:00Z" },
    { id: "qz-m2", user_id: userId, chapter_id: "math_sets", subject: "Mathematics", total_questions: 18, correct_answers: 17, wrong_answers: 1, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-21T10:00:00Z", completed_at: "2026-12-21T10:00:00Z" },
    { id: "qz-m3", user_id: userId, chapter_id: "math_sets", subject: "Mathematics", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-22T09:00:00Z", completed_at: "2026-12-22T09:00:00Z" },
    // chem_basic_concepts: 3 attempts (recovered 2)
    { id: "qz-c1", user_id: userId, chapter_id: "chem_basic_concepts", subject: "Chemistry", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-22T04:00:00Z", completed_at: "2026-12-22T04:00:00Z" },
    { id: "qz-c2", user_id: userId, chapter_id: "chem_basic_concepts", subject: "Chemistry", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-22T06:00:00Z", completed_at: "2026-12-22T06:00:00Z" },
    { id: "qz-c3", user_id: userId, chapter_id: "chem_basic_concepts", subject: "Chemistry", total_questions: 18, correct_answers: 18, wrong_answers: 0, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-22T08:00:00Z", completed_at: "2026-12-22T08:00:00Z" },
    // phy_units: 1 attempt (2 active misses)
    { id: "qz-p1", user_id: userId, chapter_id: "phy_units", subject: "Physics", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-23T08:00:00Z", completed_at: "2026-12-23T08:00:00Z" },
    // bio_diversity: 2 attempts (2 active misses on latest attempt)
    { id: "qz-b1", user_id: userId, chapter_id: "bio_diversity", subject: "Biology", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-24T08:00:00Z", completed_at: "2026-12-24T08:00:00Z" },
    { id: "qz-b2", user_id: userId, chapter_id: "bio_diversity", subject: "Biology", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, total_time_seconds: 300, created_at: "2026-12-25T08:00:00Z", completed_at: "2026-12-25T08:00:00Z" },
  ];

  const seedQuestionAttempts = [
    // Recovered Math (2)
    { quiz_attempt_id: "qz-m1", user_id: userId, chapter_id: "math_sets", subject: "Mathematics", question_id: "math_sets-q7", topic_id: "cartesian-product-elements", difficulty: "medium", selected_answer: 2, correct_answer: 1, is_correct: false, answered_at: "2026-12-21T08:00:00Z" },
    { quiz_attempt_id: "qz-m3", user_id: userId, chapter_id: "math_sets", subject: "Mathematics", question_id: "math_sets-q7", topic_id: "cartesian-product-elements", difficulty: "medium", selected_answer: 1, correct_answer: 1, is_correct: true, answered_at: "2026-12-22T09:00:00Z" },
    { quiz_attempt_id: "qz-m1", user_id: userId, chapter_id: "math_sets", subject: "Mathematics", question_id: "math_sets-q12", topic_id: "function-injective-surjective", difficulty: "medium", selected_answer: 0, correct_answer: 2, is_correct: false, answered_at: "2026-12-21T08:00:00Z" },
    { quiz_attempt_id: "qz-m3", user_id: userId, chapter_id: "math_sets", subject: "Mathematics", question_id: "math_sets-q12", topic_id: "function-injective-surjective", difficulty: "medium", selected_answer: 2, correct_answer: 2, is_correct: true, answered_at: "2026-12-22T09:00:00Z" },
    // Recovered Chem (2)
    { quiz_attempt_id: "qz-c2", user_id: userId, chapter_id: "chem_basic_concepts", subject: "Chemistry", question_id: "chem_basic_concepts-q5", topic_id: "limiting-reagent-moles", difficulty: "medium", selected_answer: 1, correct_answer: 0, is_correct: false, answered_at: "2026-12-22T06:00:00Z" },
    { quiz_attempt_id: "qz-c3", user_id: userId, chapter_id: "chem_basic_concepts", subject: "Chemistry", question_id: "chem_basic_concepts-q5", topic_id: "limiting-reagent-moles", difficulty: "medium", selected_answer: 0, correct_answer: 0, is_correct: true, answered_at: "2026-12-22T08:00:00Z" },
    { quiz_attempt_id: "qz-c2", user_id: userId, chapter_id: "chem_basic_concepts", subject: "Chemistry", question_id: "chem_basic_concepts-q13", topic_id: "gravimetric-carbonate-mix", difficulty: "hard", selected_answer: 1, correct_answer: 2, is_correct: false, answered_at: "2026-12-22T06:00:00Z" },
    { quiz_attempt_id: "qz-c3", user_id: userId, chapter_id: "chem_basic_concepts", subject: "Chemistry", question_id: "chem_basic_concepts-q13", topic_id: "gravimetric-carbonate-mix", difficulty: "hard", selected_answer: 2, correct_answer: 2, is_correct: true, answered_at: "2026-12-22T08:00:00Z" },
    // Active Phy (2)
    { quiz_attempt_id: "qz-p1", user_id: userId, chapter_id: "phy_units", subject: "Physics", question_id: "phy_units-q5", topic_id: "counting-significant-figures", difficulty: "easy", selected_answer: 1, correct_answer: 0, is_correct: false, answered_at: "2026-12-23T08:00:00Z" },
    { quiz_attempt_id: "qz-p1", user_id: userId, chapter_id: "phy_units", subject: "Physics", question_id: "phy_units-q16", topic_id: "error-propagation-quotient", difficulty: "medium", selected_answer: 2, correct_answer: 0, is_correct: false, answered_at: "2026-12-23T08:00:00Z" },
    // Active Bio (2)
    { quiz_attempt_id: "qz-b2", user_id: userId, chapter_id: "bio_diversity", subject: "Biology", question_id: "bio_diversity-q3", topic_id: "lichen-pollution-indicator", difficulty: "easy", selected_answer: 2, correct_answer: 1, is_correct: false, answered_at: "2026-12-25T08:00:00Z" },
    { quiz_attempt_id: "qz-b2", user_id: userId, chapter_id: "bio_diversity", subject: "Biology", question_id: "bio_diversity-q9", topic_id: "fungi-dikaryophase-basidio", difficulty: "medium", selected_answer: 0, correct_answer: 2, is_correct: false, answered_at: "2026-12-25T08:00:00Z" },
  ];

  // Legacy lesson completions written into mock_results with score: 100! (Historical cause of 100 / 83.4 / Declining bug)
  const seedMockResults = [
    { id: "les-1", user_id: userId, mock_id: "lesson_phy_units", mock_title: "SMART_LESSON", score: 100, total_questions: 1, correct: 1, wrong: 0, skipped: 0, time_taken: 0, created_at: "2026-12-20T08:00:00Z" },
    { id: "les-2", user_id: userId, mock_id: "lesson_chem_basic_concepts", mock_title: "SMART_LESSON", score: 100, total_questions: 1, correct: 1, wrong: 0, skipped: 0, time_taken: 0, created_at: "2026-12-21T08:00:00Z" },
    { id: "les-3", user_id: userId, mock_id: "lesson_math_sets", mock_title: "SMART_LESSON", score: 100, total_questions: 1, correct: 1, wrong: 0, skipped: 0, time_taken: 0, created_at: "2026-12-22T08:00:00Z" },
    { id: "les-4", user_id: userId, mock_id: "lesson_bio_diversity", mock_title: "SMART_LESSON", score: 100, total_questions: 1, correct: 1, wrong: 0, skipped: 0, time_taken: 0, created_at: "2026-12-23T08:00:00Z" },
  ];

  const stub = createInMemorySupabase({
    users: [freeUser, { id: otherUserId, email: "other@example.com", name: "Other User", plan: "FREE" }],
    mock_results: seedMockResults,
    chapter_quiz_attempts: seedQuizAttempts,
    question_attempts: seedQuestionAttempts,
    student_lesson_sessions: [
      { user_id: userId, chapter_id: "math_sets", status: "completed", last_active_at: "2026-12-21T07:00:00Z" },
      { user_id: userId, chapter_id: "chem_basic_concepts", status: "completed", last_active_at: "2026-12-22T03:00:00Z" },
      { user_id: userId, chapter_id: "phy_units", status: "completed", last_active_at: "2026-12-23T07:00:00Z" },
      { user_id: userId, chapter_id: "bio_diversity", status: "completed", last_active_at: "2026-12-24T07:00:00Z" },
    ],
  });

  const token = jwt.sign({ id: userId, email: freeUser.email, plan: "FREE" }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const otherToken = jwt.sign({ id: otherUserId, email: "other@example.com", plan: "FREE" }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

  const mock01 = JSON.parse(
    fs.readFileSync(path.join(__dirname, "../../frontend/src/data/mockTests/iat_full_01.json"), "utf8")
  );
  // Build controlled Full Mock 01 submission:
  // Physics (Q1-15): 4 correct (Q1, Q2, Q3, Q4 [selected 3]), 2 wrong (Q5, Q6), 9 skipped
  // Chemistry (Q16-30): 5 correct (Q16-20), 1 wrong (Q21), 9 skipped
  // Mathematics (Q31-45): 3 correct (Q31-33), 3 wrong (Q34-36), 9 skipped (including Q45 skipped -> normalized alias!)
  // Biology (Q46-60): 6 correct (Q46-51), 0 wrong, 9 skipped
  // Total = 18 correct, 6 wrong, 36 skipped => 66/240 marks, 75% accuracy, 40% coverage.
  const answers = mock01.questions.map((q, idx) => {
    const num = q.id;
    let selectedAnswer = -1;
    if (num >= 1 && num <= 4) selectedAnswer = q.correct;
    else if (num === 5 || num === 6) selectedAnswer = (q.correct + 1) % 4;
    else if (num >= 16 && num <= 20) selectedAnswer = q.correct;
    else if (num === 21) selectedAnswer = (q.correct + 1) % 4;
    else if (num >= 31 && num <= 33) selectedAnswer = q.correct;
    else if (num >= 34 && num <= 36) selectedAnswer = (q.correct + 1) % 4;
    else if (num >= 46 && num <= 51) selectedAnswer = q.correct;

    return {
      questionId: String(num),
      chapterId: q.chapterId,
      topicId: q.topicId,
      subject: q.subject,
      difficulty: q.difficulty.toLowerCase(),
      selectedAnswer,
      // Deliberately inject stale Q4 key 1 in payload to prove authoritative server grading wins!
      correctAnswer: num === 4 ? 1 : q.correct,
      timeTakenSeconds: selectedAnswer === -1 ? 0 : 45,
      estimatedTimeSeconds: 120,
      questionOrder: idx + 1,
    };
  });

  const subId = crypto.randomUUID();
  await withStubbedServer(stub, async (baseUrl) => {
    const submitRes = await fetch(`${baseUrl}/api/mock/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        submissionId: subId,
        mockId: "IAT_FULL_01",
        mockTitle: "IISER IAT Mock #1",
        startedAt: "2026-12-26T06:00:00.000Z",
        completedAt: "2026-12-26T06:25:00.000Z",
        answers,
      }),
    });
    assert.equal(submitRes.status, 200);
    const submitJson = await submitRes.json();
    assert.equal(submitJson.score, 18);
    assert.equal(submitJson.marks, 66);
    assert.equal(submitJson.maxMarks, 240);
    assert.equal(submitJson.correct, 18);
    assert.equal(submitJson.wrong, 6);
    assert.equal(submitJson.skipped, 36);
    assert.equal(submitJson.accuracy, 75.0);

    // Retry idempotency: no duplicate mock_results or question attempts
    const retryRes = await fetch(`${baseUrl}/api/mock/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify({ submissionId: subId, mockId: "IAT_FULL_01", answers }),
    });
    assert.equal(retryRes.status, 200);
    const retryJson = await retryRes.json();
    assert.equal(retryJson.marks, 66);
    assert.equal(
      stub.tables.mock_results.filter((r) => r.user_id === userId && !String(r.mock_id).startsWith("lesson_")).length,
      1
    );

    // Check History, Analytics, SLS Mastery, Weaknesses, Performance Insights, and Result Analysis
    const [histRes, slsRes, masteryRes, weakRes, insightsRes, analysisRes, isoRes] = await Promise.all([
      fetch(`${baseUrl}/api/mock/history`, { headers }),
      fetch(`${baseUrl}/api/sls/analytics`, { headers }),
      fetch(`${baseUrl}/api/sls/mastery`, { headers }),
      fetch(`${baseUrl}/api/sls/weaknesses`, { headers }),
      fetch(`${baseUrl}/api/student/performance-insights`, { headers }),
      fetch(`${baseUrl}/api/mock/results/${subId}/analysis`, { headers }),
      fetch(`${baseUrl}/api/mock/results/${subId}/analysis`, { headers: { Authorization: `Bearer ${otherToken}` } }),
    ]);

    assert.equal(isoRes.status, 404);
    const hist = await histRes.json();
    assert.equal(hist.summary.totalMocks, 1);
    assert.equal(hist.history[0].marks, 66);

    const sls = await slsRes.json();
    assert.equal(sls.analytics.overall.totalAttempts, 9, "Full Mock 01 must NOT increment chapterQuizzesCompleted from 9 -> 10");

    const mastery = await masteryRes.json();
    const attemptedMasteryChapters = mastery.mastery.filter((m) => m.attemptCount > 0);
    assert.equal(attemptedMasteryChapters.length, 4, "Full Mock 01 must NOT create fake mastery chapter 5");
    assert.equal(mastery.mastery.find((m) => m.chapterId === "math_sets").masteryScore, 91);
    assert.equal(mastery.mastery.find((m) => m.chapterId === "chem_basic_concepts").masteryScore, 81);

    const weak = await weakRes.json();
    const bioActiveTopics = weak.weaknessAnalysis.activeWeaknesses.filter((w) => w.chapterId.startsWith("bio_"));
    // Only the 2 real wrong Biology chapter-quiz topics remain active — 0 new Biology weaknesses from the 9 skipped Qs!
    assert.equal(bioActiveTopics.length, 2);
    assert.ok(weak.weaknessAnalysis.skippedTopics.length >= 20, "Skipped questions must be segregated into skippedTopics");
    // Q45 alias math_algebra was normalized cleanly (never left as math_algebra in weakTopics or skippedTopics)
    assert.equal(weak.weaknessAnalysis.skippedTopics.some((s) => s.chapterId === "math_algebra"), false);

    const insights = await insightsRes.json();
    assert.equal(insights.overview.mocksCompleted, 1);
    assert.equal(insights.overview.chapterQuizzesCompleted, 9);
    assert.equal(insights.latestMock.marks, 66);
    assert.equal(insights.readiness.isProvisional, true);
    assert.equal(insights.readiness.confidenceLevel, "PROVISIONAL");
    assert.notEqual(insights.readiness.status, "STRONG");
    assert.ok(insights.overview.readiness <= 45, `Readiness must reflect 66/240 (40% cov), not 75%! Got ${insights.overview.readiness}`);

    const analysis = await analysisRes.json();
    assert.equal(analysis.summary.marks, 66);
    assert.equal(analysis.summary.score, 18);
    assert.equal(analysis.summary.accuracy, 75);
    assert.equal(analysis.summary.coverage, 40);
    assert.equal(analysis.subjectBreakdown.find((s) => s.subject === "Physics").accuracy, 66.7);
    assert.equal(analysis.subjectBreakdown.find((s) => s.subject === "Chemistry").accuracy, 83.3);
    assert.equal(analysis.subjectBreakdown.find((s) => s.subject === "Mathematics").accuracy, 50.0);
    assert.equal(analysis.subjectBreakdown.find((s) => s.subject === "Biology").accuracy, 100.0);

    // Progress Comparison on 1 Full Mock (despite 4 SMART_LESSON score=100 rows in DB!)
    const hc = analysis.historicalComparison;
    assert.equal(hc.hasComparison, false);
    assert.equal(hc.baselineEstablished, true);
    assert.equal(hc.totalMocksCount, 1);
    assert.equal(hc.previousMock, null);
    assert.equal(hc.personalBest.marks, 66);
    assert.equal(hc.rollingAverage.marks, 66);
    assert.equal(hc.trend, "insufficient_history");
    assert.equal(hc.trendLabel, "Baseline established");

    // Readiness confidence must NEVER be STRONG on 1 mock
    assert.equal(analysis.iiserReadiness.confidence, "PROVISIONAL");
    assert.ok(analysis.iiserReadiness.readinessScore <= 50, `Expected <= 50, got ${analysis.iiserReadiness.readinessScore}`);
  });
});

test("3. Mandatory mock edge cases: 60 skipped, 60 correct, 60 wrong, single-subject, low coverage, and 2-mock improving/declining trends", async () => {
  const userId = "22222222-3333-4444-8555-666666666666";
  const user = { id: userId, email: "edges@example.com", plan: "PRO", is_pro: true };
  const token = jwt.sign({ id: userId, email: user.email, plan: "PRO" }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

  const makeMockAnswers = (mode) =>
    Array.from({ length: 60 }, (_, idx) => {
      const subj = ["Physics", "Chemistry", "Mathematics", "Biology"][Math.floor(idx / 15)];
      const chap = { Physics: "phy_units", Chemistry: "chem_basic_concepts", Mathematics: "math_sets", Biology: "bio_diversity" }[subj];
      let sel = -1;
      if (mode === "all_correct") sel = 0;
      else if (mode === "all_wrong") sel = 1;
      else if (mode === "phy_only_15") sel = idx < 15 ? 0 : -1;
      else if (mode === "low_cov_perfect") sel = idx < 20 ? 0 : -1;
      else if (mode === "mock_mid") sel = idx < 38 ? 0 : idx < 50 ? 1 : -1; // 38*4 - 12 = 140 marks

      return {
        questionId: `edge_q_${idx + 1}`,
        chapterId: chap,
        topicId: `topic-${subj.toLowerCase()}-${idx + 1}`,
        subject: subj,
        difficulty: ["easy", "medium", "hard"][idx % 3],
        selectedAnswer: sel,
        correctAnswer: 0,
        timeTakenSeconds: sel === -1 ? 0 : 40,
        estimatedTimeSeconds: 90,
        questionOrder: idx + 1,
      };
    });

  // Helper to run isolated single-mock edge cases
  const runSingle = async (mode) => {
    const stub = createInMemorySupabase({ users: [user] });
    let out;
    await withStubbedServer(stub, async (baseUrl) => {
      const subId = crypto.randomUUID();
      await fetch(`${baseUrl}/api/mock/submit`, {
        method: "POST",
        headers,
        body: JSON.stringify({ submissionId: subId, mockId: "custom_edge_mock", answers: makeMockAnswers(mode) }),
      });
      const [anRes, wkRes, pfRes] = await Promise.all([
        fetch(`${baseUrl}/api/mock/results/${subId}/analysis`, { headers }),
        fetch(`${baseUrl}/api/sls/weaknesses`, { headers }),
        fetch(`${baseUrl}/api/student/performance-insights`, { headers }),
      ]);
      out = { analysis: await anRes.json(), weaknesses: await wkRes.json(), insights: await pfRes.json() };
    });
    return out;
  };

  // A. 60 Skipped
  const res60Skip = await runSingle("all_skipped");
  assert.equal(res60Skip.analysis.summary.marks, 0);
  assert.equal(res60Skip.analysis.summary.accuracy, null);
  assert.equal(res60Skip.analysis.iiserReadiness.readinessLevel, "NOT_EVALUATED");
  assert.equal(res60Skip.analysis.iiserReadiness.confidence, "NONE");
  assert.equal(res60Skip.weaknesses.weaknessAnalysis.activeWeaknesses.length, 0);
  assert.equal(res60Skip.weaknesses.weaknessAnalysis.skippedTopics.length, 60);

  // B. 60 Wrong (-60 marks)
  const res60Wrong = await runSingle("all_wrong");
  assert.equal(res60Wrong.analysis.summary.marks, -60);
  assert.equal(res60Wrong.analysis.summary.accuracy, 0);
  assert.equal(res60Wrong.weaknesses.weaknessAnalysis.activeWeaknesses.length, 60);
  assert.equal(res60Wrong.weaknesses.weaknessAnalysis.skippedTopics.length, 0);

  // C. Single subject (Physics 15 correct, 45 skipped) -> Chemistry/Math/Bio skipped excluded from weakness
  const resPhyOnly = await runSingle("phy_only_15");
  assert.equal(resPhyOnly.analysis.summary.marks, 60);
  assert.equal(resPhyOnly.analysis.iiserReadiness.confidence, "LIMITED");
  assert.ok(resPhyOnly.insights.overview.readiness <= 45);
  assert.equal(resPhyOnly.weaknesses.weaknessAnalysis.activeWeaknesses.length, 0);

  // D. Selective low-coverage 100% accuracy (20/60 = 33.3% cov) -> NOT STRONG
  const resLowCov = await runSingle("low_cov_perfect");
  assert.equal(resLowCov.analysis.summary.accuracy, 100);
  assert.equal(resLowCov.analysis.summary.coverage, 33.3);
  assert.equal(resLowCov.analysis.iiserReadiness.confidence, "PROVISIONAL");
  assert.ok(resLowCov.insights.overview.readiness <= 55);
  assert.notEqual(resLowCov.insights.readiness.status, "STRONG");

  // E. Two full mocks Improving vs Declining + 2-mock high-coverage STRONG upgrade
  const multiStub = createInMemorySupabase({ users: [user] });
  await withStubbedServer(multiStub, async (baseUrl) => {
    const id1 = crypto.randomUUID();
    const id2 = crypto.randomUUID();
    const id3 = crypto.randomUUID();

    // Mock 1: low_cov_perfect (20c, 0w, 40s => 80 marks)
    await fetch(`${baseUrl}/api/mock/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify({ submissionId: id1, mockId: "custom_m1", completedAt: "2026-12-24T10:00:00Z", answers: makeMockAnswers("low_cov_perfect") }),
    });
    // Mock 2: 60 correct (240/240) -> IMPROVING & STRONG confidence!
    await fetch(`${baseUrl}/api/mock/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify({ submissionId: id2, mockId: "custom_m2", completedAt: "2026-12-25T10:00:00Z", answers: makeMockAnswers("all_correct") }),
    });

    const upRes = await (await fetch(`${baseUrl}/api/mock/results/${id2}/analysis`, { headers })).json();
    assert.equal(upRes.historicalComparison.hasComparison, true);
    assert.equal(upRes.historicalComparison.trend, "improving");
    assert.equal(upRes.historicalComparison.previousMock.marks, 80);
    assert.equal(upRes.historicalComparison.personalBest.marks, 240);
    assert.equal(upRes.historicalComparison.rollingAverage.marks, 160);
    assert.equal(upRes.iiserReadiness.confidence, "STRONG");

    // Mock 3: declining back to 140/240 (38c, 12w, 10s)
    await fetch(`${baseUrl}/api/mock/submit`, {
      method: "POST",
      headers,
      body: JSON.stringify({ submissionId: id3, mockId: "custom_m3", completedAt: "2026-12-26T10:00:00Z", answers: makeMockAnswers("mock_mid") }),
    });
    const downRes = await (await fetch(`${baseUrl}/api/mock/results/${id3}/analysis`, { headers })).json();
    assert.equal(downRes.historicalComparison.trend, "declining");
    assert.equal(downRes.historicalComparison.previousMock.marks, 240);
    assert.equal(downRes.historicalComparison.personalBest.marks, 240);
    assert.equal(downRes.historicalComparison.deltas.marksChange, -100);
  });
});

test("4. Historical reconciliation is auditable, regrades IAT_FULL_01 Q4 (61/240 -> 66/240), preserves Q37 v1, normalizes Q45 math_algebra, and is strictly idempotent", async () => {
  const userId = "33333333-4444-4555-8666-777777777777";
  const resultId = "aaaa1111-2222-4333-8444-555555555555";

  const makeMock01BrokenAttempts = () => {
    const mock01 = JSON.parse(
      fs.readFileSync(path.join(__dirname, "../../frontend/src/data/mockTests/iat_full_01.json"), "utf8")
    );
    // Old state before Phase 8 fix: 17 correct, 7 wrong (because Q4 selected=3 was graded with old key=1), 36 skipped => 61/240
    return mock01.questions.map((q, idx) => {
      const id = String(q.id);
      let selected = null;
      let oldCorrect = q.correct;
      let chapterId = q.chapterId;
      let topicId = q.topicId;

      if (q.id === 4) {
        selected = 3; // Student chose mathematically correct Option D!
        oldCorrect = 1; // Legacy broken key Option B
      } else if (q.id >= 1 && q.id <= 3) {
        selected = q.correct;
      } else if (q.id === 5 || q.id === 6) {
        selected = (q.correct + 1) % 4;
      } else if (q.id >= 16 && q.id <= 20) {
        selected = q.correct;
      } else if (q.id === 21) {
        selected = (q.correct + 1) % 4;
      } else if (q.id >= 31 && q.id <= 33) {
        selected = q.correct;
      } else if (q.id >= 34 && q.id <= 36) {
        selected = (q.correct + 1) % 4;
      } else if (q.id === 45) {
        chapterId = "math_algebra";
        topicId = "quadratic-equations";
      } else if (q.id >= 46 && q.id <= 51) {
        selected = q.correct;
      }

      const isCorr = selected !== null && selected === oldCorrect;
      return {
        id: `mqa-${id}`,
        mock_result_id: resultId,
        user_id: userId,
        mock_id: "IAT_FULL_01",
        question_id: id,
        chapter_id: chapterId,
        topic_id: topicId,
        subject: q.subject,
        difficulty: q.difficulty.toLowerCase(),
        selected_answer: selected,
        correct_answer: oldCorrect,
        is_correct: isCorr,
        question_order: idx + 1,
      };
    });
  };

  for (const preMigrationSchema of [false, true]) {
    const stub = createInMemorySupabase(
      {
        users: [{ id: userId, email: "reconcile@example.com" }],
        mock_results: [
          {
            id: resultId,
            user_id: userId,
            mock_id: "IAT_FULL_01",
            mock_title: "IISER IAT Mock #1",
            score: 17,
            total_questions: 60,
            correct: 17,
            wrong: 7,
            skipped: 36,
            time_taken: 1800,
          },
        ],
        mock_question_attempts: makeMock01BrokenAttempts(),
      },
      { preMigrationSchema }
    );

    const { applyMockReconciliation } = loadWithSupabaseStub("../services/mockReconciliationService", stub);
    const supabaseClient = stub.createClient();

    // 1. Dry run produces plan + backup without mutating DB
    const dry = await applyMockReconciliation({ supabase: supabaseClient, apply: false, userId });
    assert.equal(dry.mode, "DRY_RUN");
    assert.equal(dry.appliedQuestionCount, 0);
    assert.equal(stub.tables.mock_results[0].correct, 17);
    assert.equal(stub.tables.mock_results[0].score, 17);

    // 2. Apply #1 repairs Q4, preserves Q37 v1, normalizes Q45 math_algebra, recomputes 18/6/36 (66/240)
    const run1 = await applyMockReconciliation({ supabase: supabaseClient, apply: true, userId });
    assert.equal(run1.mode, "APPLIED");
    const mr = stub.tables.mock_results[0];
    assert.equal(mr.correct, 18);
    assert.equal(mr.wrong, 6);
    assert.equal(mr.skipped, 36);
    assert.equal(mr.score, 18);
    if (!preMigrationSchema) {
      assert.equal(mr.marks, 66);
      assert.equal(mr.assessment_type, "FULL_MOCK");
      assert.equal(run1.auditLogPersisted, true);
    }

    const q4Row = stub.tables.mock_question_attempts.find((a) => a.question_id === "4");
    assert.equal(q4Row.selected_answer, 3, "Student's original selected_answer MUST remain untouched");
    assert.equal(q4Row.correct_answer, 3);
    assert.equal(q4Row.is_correct, true);

    const q45Row = stub.tables.mock_question_attempts.find((a) => a.question_id === "45");
    assert.equal(q45Row.chapter_id, "math_complex");
    assert.equal(q45Row.topic_id, "quadratic-equations-roots");

    // 3. Apply #2 on post-migration schema MUST be strictly idempotent (0 core diffs, 0 duplicate rows)
    if (!preMigrationSchema) {
      const q37Row = stub.tables.mock_question_attempts.find((a) => a.question_id === "37");
      assert.equal(q37Row.question_version, "v1");

      const run2 = await applyMockReconciliation({ supabase: supabaseClient, apply: true, userId });
      assert.equal(run2.summary.questionUpdatesCount, 0);
      assert.equal(run2.summary.parentUpdatesCount, 0);
      assert.equal(stub.tables.mock_results.length, 1);
      assert.equal(stub.tables.mock_question_attempts.length, 60);
    }
  }
});
