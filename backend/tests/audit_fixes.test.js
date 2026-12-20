const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const Module = require("node:module");
const express = require("express");
const jwt = require("jsonwebtoken");

process.env.SUPABASE_URL = process.env.SUPABASE_URL || "http://127.0.0.1:54321";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub-service-role-key";
process.env.JWT_SECRET = process.env.JWT_SECRET || "audit-test-secret";
process.env.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_stub";
process.env.RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "rzp_secret_stub";

function createInMemorySupabase(seed = {}) {
  const tables = {
    users: [...(seed.users || [])],
    mock_results: [...(seed.mock_results || [])],
    mock_question_attempts: [...(seed.mock_question_attempts || [])],
    student_lesson_sessions: [...(seed.student_lesson_sessions || [])],
    chapter_quiz_attempts: [...(seed.chapter_quiz_attempts || [])],
    question_attempts: [...(seed.question_attempts || [])],
    student_revisions: [...(seed.student_revisions || [])],
    user_study_plans: [...(seed.user_study_plans || [])],
    user_stats: [...(seed.user_stats || [])],
    payments: [...(seed.payments || [])]
  };

  function evalOrExpr(row, expr) {
    return String(expr).split(",").some(clause => {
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

  function makeBuilder(tableName) {
    const state = {
      filters: [],
      orders: [],
      limitN: null,
      singleMode: null,
      action: "select",
      payload: null,
      upsertOpts: null
    };

    const runQuery = () => {
      const table = tables[tableName] || (tables[tableName] = []);
      let rows = table.filter(row =>
        state.filters.every(([col, val, op]) => {
          if (op === "neq") return row[col] !== val;
          if (op === "like") return String(row[col] || "").startsWith(String(val).replace(/%$/, ""));
          if (op === "in") return Array.isArray(val) && val.includes(row[col]);
          if (op === "gte") return row[col] >= val;
          if (op === "or") return evalOrExpr(row, val);
          return row[col] === val;
        })
      );

      if (state.action === "insert") {
        const toInsert = (Array.isArray(state.payload) ? state.payload : [state.payload]).map(item => ({
          created_at: new Date().toISOString(),
          ...item,
          id: item.id || crypto.randomUUID()
        }));
        table.push(...toInsert);
        rows = toInsert;
      } else if (state.action === "upsert") {
        const cols = state.upsertOpts?.onConflict ? String(state.upsertOpts.onConflict).split(",").map(s => s.trim()) : ["id"];
        const list = Array.isArray(state.payload) ? state.payload : [state.payload];
        const out = [];
        for (const item of list) {
          const existing = table.find(r => cols.every(c => r[c] !== undefined && r[c] === item[c]));
          if (existing) {
            Object.assign(existing, item);
            out.push(existing);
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
        tables[tableName] = table.filter(row => !rows.includes(row));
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

      if (typeof state.limitN === "number") {
        rows = rows.slice(0, state.limitN);
      }

      if (state.singleMode === "single") {
        if (rows.length !== 1) return { data: null, error: { message: "Row not found" } };
        return { data: rows[0], error: null };
      }
      if (state.singleMode === "maybeSingle") {
        return { data: rows[0] || null, error: null };
      }
      return { data: rows, error: null };
    };

    const builder = {
      select() { return builder; },
      insert(payload) { state.action = "insert"; state.payload = payload; return builder; },
      upsert(payload, opts) { state.action = "upsert"; state.payload = payload; state.upsertOpts = opts; return builder; },
      update(payload) { state.action = "update"; state.payload = payload; return builder; },
      delete() { state.action = "delete"; return builder; },
      eq(col, val) { state.filters.push([col, val, "eq"]); return builder; },
      neq(col, val) { state.filters.push([col, val, "neq"]); return builder; },
      like(col, val) { state.filters.push([col, val, "like"]); return builder; },
      in(col, val) { state.filters.push([col, val, "in"]); return builder; },
      gte(col, val) { state.filters.push([col, val, "gte"]); return builder; },
      or(expr) { state.filters.push([null, expr, "or"]); return builder; },
      order(col, opts = {}) { state.orders.push({ col, ascending: opts.ascending !== false }); return builder; },
      limit(n) { state.limitN = n; return builder; },
      single() { state.singleMode = "single"; return Promise.resolve(runQuery()); },
      maybeSingle() { state.singleMode = "maybeSingle"; return Promise.resolve(runQuery()); },
      then(resolve, reject) { return Promise.resolve(runQuery()).then(resolve, reject); }
    };
    return builder;
  }

  return {
    tables,
    createClient: () => ({ from: makeBuilder })
  };
}

const path = require("node:path");
const BACKEND_ROOT = path.resolve(__dirname, "..");

function loadWithSupabaseStub(modulePath, supabaseStub) {
  const originalLoad = Module._load;
  for (const key of Object.keys(require.cache)) {
    if (key.startsWith(BACKEND_ROOT) && !key.includes(`${path.sep}node_modules${path.sep}`) && !key.includes(`${path.sep}tests${path.sep}`)) {
      delete require.cache[key];
    }
  }
  Module._load = function (request, parent, isMain) {
    if (request === "@supabase/supabase-js") {
      return { createClient: supabaseStub.createClient };
    }
    return originalLoad.apply(this, arguments);
  };
  try {
    return require(modulePath);
  } finally {
    Module._load = originalLoad;
  }
}

test("Quick Mock grades statelessly for practice without DB writes, catalog badges, or history lookup", async () => {
  const userId = "11111111-1111-4111-8111-111111111111";
  const legacyQmId = crypto.randomUUID();
  const stub = createInMemorySupabase({
    users: [{ id: userId, plan: "FREE", is_pro: false, plan_expiry: null }],
    mock_results: [{
      id: legacyQmId,
      user_id: userId,
      mock_id: "qm_phy_units_01",
      mock_title: "Quick Mock: Units",
      score: 10,
      total_questions: 16,
      correct: 10,
      wrong: 4,
      skipped: 2,
      time_taken: 200,
      created_at: "2026-12-19T00:00:00.000Z"
    }]
  });

  const quickMocksRouter = loadWithSupabaseStub("../routes/quickMocks", stub);
  const mockHistory = loadWithSupabaseStub("../services/mockHistory", stub);

  const app = express();
  app.use(express.json());
  app.use(quickMocksRouter);

  const server = await new Promise(resolve => {
    const s = app.listen(0, "127.0.0.1", () => resolve(s));
  });

  try {
    const baseUrl = `http://127.0.0.1:${server.address().port}`;
    const token = jwt.sign({ id: userId, email: "fresh@example.com", plan: "FREE" }, process.env.JWT_SECRET);

    // 1. Pro Quick Mock 02 blocked for Free user
    const blockedRes = await fetch(`${baseUrl}/api/quick-mock/session/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ quickMockId: "qm_phy_units_02" })
    });
    assert.equal(blockedRes.status, 403);

    // 2. Start free qm_phy_units_01 & verify local SVG image paths exist
    const startRes = await fetch(`${baseUrl}/api/quick-mock/session/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ quickMockId: "qm_phy_units_01" })
    });
    assert.equal(startRes.status, 200);
    const startJson = await startRes.json();
    assert.equal(startJson.questions.length, 16);
    const q9 = startJson.questions.find(q => q.id === "qm_phy_units_01_q09");
    assert.ok(q9?.image?.startsWith("/assets/diagrams/"), `Expected local diagram for q09, got ${q9?.image}`);

    // 3. Submit Quick Mock & verify stateless grading (0 new DB writes)
    const answers = startJson.questions.map((q, idx) => ({
      questionId: q.id,
      selectedAnswer: idx < 8 ? 0 : -1,
      timeTakenSeconds: idx < 8 ? 15 : 0
    }));

    const submitRes = await fetch(`${baseUrl}/api/quick-mock/session/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ quickMockId: "qm_phy_units_01", answers, timeTaken: 120 })
    });
    assert.equal(submitRes.status, 200);
    const submitJson = await submitRes.json();
    assert.equal(submitJson.practiceOnly, true);
    assert.equal(submitJson.mockResultId, undefined);
    assert.equal(submitJson.questionCount, 16);
    assert.equal(submitJson.skipped, 8);
    assert.equal(submitJson.results.length, 16);
    assert.equal(stub.tables.mock_results.length, 1, "Quick Mock must not insert into mock_results");
    assert.equal(stub.tables.mock_question_attempts.length, 0, "Quick Mock must not insert into mock_question_attempts");

    // 4. MockHistory filters out any legacy qm_* rows and rejects getAttemptDetails for qm_*
    const hist = await mockHistory.getHistory(userId);
    assert.equal(hist.history.length, 0, "Quick Mocks must be excluded from mockHistory");
    await assert.rejects(() => mockHistory.getAttemptDetails(userId, legacyQmId), err => err && err.status === 404);

    // 5. Catalog endpoint returns clean catalog with zero completion/best badges
    const catalogRes = await fetch(`${baseUrl}/api/quick-mocks/catalog?subject=Physics`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    assert.equal(catalogRes.status, 200);
    const catalogJson = await catalogRes.json();
    const phyUnits = catalogJson.chapters.find(c => c.chapterId === "phy_units");
    assert.equal(phyUnits.completedSets, undefined);
    assert.equal(phyUnits.bestScore, undefined);
    assert.equal(phyUnits.mocks[0].completed, undefined);
    assert.equal(phyUnits.mocks[0].attempts, undefined);
  } finally {
    server.close();
  }
});

test("slsMasteryEngine avoids inflated +20 consistency on 1-question mock slices while keeping quiz contract", () => {
  const { evaluateChapterMastery } = require("../services/slsMasteryEngine");
  const entry = { chapterId: "phy_units", chapterTitle: "Units & Measurements", subject: "Physics", topicIds: ["t1"] };

  // 1-Q mock slice -> consistency gated to 0 (prevents 24/49/74 clustering)
  const slicePerfect = evaluateChapterMastery(
    "phy_units",
    entry,
    { attempts: 1, accuracy: 100, firstAttemptAccuracy: 100, latestAttemptAccuracy: 100, bestAttemptAccuracy: 100, improvementPercentagePoints: 0 },
    [{ chapter_id: "phy_units", total_questions: 1, correct_answers: 1 }],
    { weakChapters: [], weakTopics: [] }
  );
  assert.equal(slicePerfect.masteryScore, 54);

  const sliceZero = evaluateChapterMastery(
    "phy_units",
    entry,
    { attempts: 1, accuracy: 0, firstAttemptAccuracy: 0, latestAttemptAccuracy: 0, bestAttemptAccuracy: 0, improvementPercentagePoints: 0 },
    [{ chapter_id: "phy_units", total_questions: 1, correct_answers: 0 }],
    { weakChapters: [], weakTopics: [] }
  );
  assert.equal(sliceZero.masteryScore, 4);

  // Full chapter quiz (10Q, 0 correct) retains existing test_sls_mastery contract (consistency 20 + evidence 4 = 24)
  const quizZero = evaluateChapterMastery(
    "phy_units",
    entry,
    { attempts: 1, accuracy: 0, firstAttemptAccuracy: 0, latestAttemptAccuracy: 0, bestAttemptAccuracy: 0, improvementPercentagePoints: 0 },
    [{ chapter_id: "phy_units", total_questions: 10, correct_answers: 0 }],
    { weakChapters: [], weakTopics: [] }
  );
  assert.equal(quizZero.masteryScore, 24);
});

test("slsRevisionEngine respects isChapterAllowed filter for free accounts", () => {
  const { buildRevisionQueue } = require("../services/slsRevisionEngine");
  const { isFreeLesson } = require("../services/starterAccess");

  const masteryList = [
    { chapterId: "phy_units", chapterTitle: "Units", subject: "Physics", state: "WEAK", masteryScore: 25, lastAttemptedAt: "2026-12-01T00:00:00.000Z" },
    { chapterId: "phy_electrostatics", chapterTitle: "Electrostatics", subject: "Physics", state: "WEAK", masteryScore: 20, lastAttemptedAt: "2026-12-01T00:00:00.000Z" }
  ];
  const queue = buildRevisionQueue(masteryList, [], Date.parse("2026-12-19T00:00:00.000Z"), {
    isChapterAllowed: (ch, subj) => isFreeLesson(ch, subj)
  });

  assert.equal(queue.length, 1);
  assert.equal(queue[0].chapterId, "phy_units");
});

test("performanceInsightsService matches lesson_* prefixes, separates lesson markers from mocks, and excludes skips from subject score", () => {
  const { calculatePerformanceInsights } = require("../services/performanceInsightsService");

  // Case A: Lesson completed alone (without mock test) is recognized and not counted as a mock
  const lessonOnly = calculatePerformanceInsights({
    userObj: { id: "u1", name: "Test" },
    parentAttempts: [],
    questionAttempts: [],
    mockResults: [
      { id: "l1", mock_id: "lesson_phy_units", mock_title: "SMART_LESSON", score: 100, total_questions: 1, correct: 1, wrong: 0, skipped: 0, subject: "Physics", created_at: "2026-12-19T00:00:00.000Z" }
    ],
    mockQuestionAttempts: [],
    lessonSessions: [],
    sources: { sls: "available", mock: "available", revision: "available", lessonSessions: "available" }
  });

  assert.equal(lessonOnly.overview.mocksCompleted, 0);
  assert.equal(lessonOnly.latestMock, null);
  assert.ok(lessonOnly.overview.readiness > 0, `Expected non-zero baseline readiness from completed lesson, got ${lessonOnly.overview.readiness}`);

  // Case B: Subject accuracy excludes skipped questions (-1 / null)
  const insights = calculatePerformanceInsights({
    userObj: { id: "u1", name: "Test" },
    parentAttempts: [{ chapter_id: "phy_units", subject: "Physics", correct_answers: 3, wrong_answers: 1, unanswered_answers: 6, total_questions: 10, created_at: "2026-12-19T00:00:00.000Z" }],
    questionAttempts: [
      { chapter_id: "phy_units", subject: "Physics", selected_answer: 0, is_correct: true },
      { chapter_id: "phy_units", subject: "Physics", selected_answer: 1, is_correct: true },
      { chapter_id: "phy_units", subject: "Physics", selected_answer: 2, is_correct: true },
      { chapter_id: "phy_units", subject: "Physics", selected_answer: 3, is_correct: false },
      { chapter_id: "phy_units", subject: "Physics", selected_answer: -1, is_correct: false },
      { chapter_id: "phy_units", subject: "Physics", selected_answer: null, is_correct: false }
    ],
    mockResults: [
      { id: "l1", mock_id: "lesson_phy_units", mock_title: "SMART_LESSON", score: 100, total_questions: 1, correct: 1, wrong: 0, skipped: 0, subject: "Physics", created_at: "2026-12-19T00:00:00.000Z" }
    ],
    mockQuestionAttempts: [],
    lessonSessions: [],
    sources: { sls: "available", mock: "available", revision: "available", lessonSessions: "available" }
  });

  assert.equal(insights.overview.mocksCompleted, 0);
  const physicsScore = insights.subjectPerformance.find(s => s.name === "Physics")?.score;
  assert.equal(physicsScore, 75);

  // Case C: Legacy Quick Mock (100% on qm_phy_units_01) alongside a 20% Full Mock is completely excluded from insights & questionsSolved
  const readinessWithQuick = calculatePerformanceInsights({
    userObj: { id: "u1", name: "Test" },
    parentAttempts: [],
    questionAttempts: [],
    mockResults: [
      { id: "m1", mock_id: "IAT_FULL_01", mock_title: "IAT Full Mock 01", score: 0, total_questions: 60, correct: 4, wrong: 16, skipped: 40, created_at: "2026-12-19T00:00:00.000Z" },
      { id: "q1", mock_id: "qm_phy_units_01", mock_title: "Quick Mock", score: 1, total_questions: 16, correct: 1, wrong: 0, skipped: 15, created_at: "2026-12-19T00:05:00.000Z" }
    ],
    mockQuestionAttempts: [
      { id: "qa1", mock_result_id: "q1", mock_id: "qm_phy_units_01", question_id: "qm_phy_units_01_q01", subject: "Physics", chapter_id: "phy_units", selected_answer: 0, is_correct: true }
    ],
    lessonSessions: [{ chapter_id: "phy_units", status: "completed" }],
    sources: { sls: "available", mock: "available", revision: "available", lessonSessions: "available" }
  });
  assert.equal(readinessWithQuick.overview.mocksCompleted, 1);
  assert.equal(readinessWithQuick.overview.questionsSolved, 0);
  assert.ok(readinessWithQuick.overview.readiness <= 25, `Expected full-mock-anchored readiness <= 25, got ${readinessWithQuick.overview.readiness}`);
});

test("mockResultAnalysis & mockAnalytics report subject accuracy ties honestly", async () => {
  const { calculateAnalytics } = require("../services/mockAnalytics");

  const currentResult = {
    id: "mr-tie",
    user_id: "u1",
    mock_id: "IAT_FULL_01",
    mock_title: "IAT Full Mock 01",
    score: 20,
    total_questions: 60,
    correct: 20,
    wrong: 0,
    skipped: 40,
    time_taken: 600,
    created_at: "2026-12-19T00:00:00.000Z"
  };

  const attempts = [
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `p-${i}`,
      mock_result_id: "mr-tie",
      user_id: "u1",
      mock_id: "IAT_FULL_01",
      question_id: `pq-${i}`,
      chapter_id: "phy_units",
      subject: "Physics",
      difficulty: "Easy",
      selected_answer: 0,
      correct_answer: 0,
      is_correct: true,
      time_taken_seconds: 30,
      estimated_time_seconds: 60,
      question_order: i + 1
    })),
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `b-${i}`,
      mock_result_id: "mr-tie",
      user_id: "u1",
      mock_id: "IAT_FULL_01",
      question_id: `bq-${i}`,
      chapter_id: "bio_diversity",
      subject: "Biology",
      difficulty: "Easy",
      selected_answer: 0,
      correct_answer: 0,
      is_correct: true,
      time_taken_seconds: 30,
      estimated_time_seconds: 60,
      question_order: 11 + i
    }))
  ];

  const stub = createInMemorySupabase({
    mock_results: [currentResult],
    mock_question_attempts: attempts
  });
  const { analyzeMockResult } = loadWithSupabaseStub("../services/mockResultAnalysis", stub);

  const analysis = await analyzeMockResult("u1", "mr-tie");
  const strengthInsight = analysis.insights.find(i => i.category === "strength");
  assert.ok(strengthInsight.text.includes("Biology and Physics tied"), `Unexpected tie text: ${strengthInsight.text}`);
  assert.ok(analysis.dynamicSummary.includes("Biology and Physics tied"), `Unexpected summary tie text: ${analysis.dynamicSummary}`);

  const analytics = calculateAnalytics([currentResult], attempts);
  assert.deepEqual(analytics.analytics.strongestSubject.tiedSubjects.sort(), ["Biology", "Physics"]);
});

test("Round 2: chapter_id=null PYQ subject accuracy (32%), skip exclusion in questionsSolved, and weakTopics sorting", () => {
  const { calculatePerformanceInsights } = require("../services/performanceInsightsService");

  // 4/15 Chemistry mock + 2/4 Chemistry PYQs (3 of which have chapter_id: null) = 6/19 = 32%
  const mockChemAttempts = Array.from({ length: 15 }, (_, i) => ({
    mock_result_id: "m1",
    mock_id: "IAT_FULL_01",
    question_id: `mq-chem-${i}`,
    chapter_id: "chem_basic_concepts",
    subject: "Chemistry",
    selected_answer: 0,
    is_correct: i < 4
  }));
  const pyqChemAttempts = [
    { quiz_attempt_id: "pyq1", chapter_id: "chem_basic_concepts", subject: "Chemistry", question_id: "pyq-c1", selected_answer: 0, is_correct: false },
    { quiz_attempt_id: "pyq1", chapter_id: null, subject: "Chemistry", question_id: "pyq-c2", selected_answer: 1, is_correct: true },
    { quiz_attempt_id: "pyq1", chapter_id: null, subject: "Chemistry", question_id: "pyq-c3", selected_answer: 2, is_correct: true },
    { quiz_attempt_id: "pyq1", chapter_id: null, subject: "Chemistry", question_id: "pyq-c4", selected_answer: 0, is_correct: false },
    // Explicit skip must NOT inflate questionsSolved
    { quiz_attempt_id: "pyq1", chapter_id: null, subject: "Chemistry", question_id: "pyq-skip", selected_answer: -1, is_correct: false }
  ];
  const mockSkipped = {
    mock_result_id: "m1",
    mock_id: "IAT_FULL_01",
    question_id: "mq-skip",
    chapter_id: "phy_units",
    subject: "Physics",
    selected_answer: null,
    is_correct: false
  };

  // Two weak chapters added out of accuracy order: phy_units (60%) before chem_basic_concepts (20%)
  const res = calculatePerformanceInsights({
    userObj: { id: "u-r2" },
    parentAttempts: [
      { id: "pa1", chapter_id: "phy_units", subject: "Physics", total_questions: 10, correct_answers: 6, wrong_answers: 4, created_at: "2026-12-19T10:00:00Z" },
      { id: "pa2", chapter_id: "chem_basic_concepts", subject: "Chemistry", total_questions: 10, correct_answers: 2, wrong_answers: 8, created_at: "2026-12-19T11:00:00Z" }
    ],
    questionAttempts: pyqChemAttempts,
    mockResults: [
      { id: "m1", mock_id: "IAT_FULL_01", correct: 4, wrong: 11, skipped: 45, score: 5, time_taken: 120, created_at: "2026-12-19T09:00:00Z" }
    ],
    mockQuestionAttempts: [...mockChemAttempts, mockSkipped],
    lessonSessions: [],
    revisions: [],
    daysUntilExam: 169,
    sources: { sls: "available", mock: "available", revision: "available", lessonSessions: "available" }
  });

  const chemSubj = res.subjectPerformance.find(s => s.name === "Chemistry");
  assert.equal(chemSubj.score, 32, `Expected Chemistry accuracy (4+2)/(15+4)=32%, got ${chemSubj.score}%`);
  assert.equal(res.overview.questionsSolved, 19, `Expected 15+4=19 answered questions (skips excluded), got ${res.overview.questionsSolved}`);
  assert.equal(res.weakTopics[0].topic, "Some Basic Concepts of Chemistry");
  assert.equal(res.weakTopics[0].accuracy, "20%");
});

test("validate_question_banks catches placeholder/duplicate options, blank HTML options, missing/mismatched figures, and duplicate questions", async () => {
  const { checkQuestion, validateQuestionArray } = await import("../../scripts/validate_question_banks.mjs");

  const placeholderErrs = checkQuestion("Mock01", {
    id: 1, question: "Pick the complex", options: ["A", "B", "C", "Option D not fully visible"], correct: 0
  });
  assert.ok(placeholderErrs.some(e => e.includes("Placeholder text")), `Expected placeholder error, got ${JSON.stringify(placeholderErrs)}`);

  const dupImgErrs = checkQuestion("Mock01", {
    id: 2, question: "Pick graph", options: ["<img src='a.png' alt='1'>", "<img src='a.png' alt='2'>", "<img src='c.png' alt='3'>", "<img src='d.png' alt='4'>"], correct: 0
  });
  assert.ok(dupImgErrs.some(e => e.includes("Duplicate options")), `Expected duplicate image option error, got ${JSON.stringify(dupImgErrs)}`);

  const blankErrs = checkQuestion("Mock01", {
    id: 3, question: "Blank test", options: ["1", "<p>   </p>", "3", "4"], correct: 0
  });
  assert.ok(blankErrs.some(e => e.includes("Blank option")), `Expected blank option error, got ${JSON.stringify(blankErrs)}`);

  const missingFigErrs = checkQuestion("Mock01", {
    id: 4, question: "In the given figure, find the net flux.", options: ["1", "2", "3", "4"], correct: 0
  });
  assert.ok(missingFigErrs.some(e => e.includes("lacks media")), `Expected missing figure error, got ${JSON.stringify(missingFigErrs)}`);

  const mismatchFigErrs = checkQuestion("iat_full_01.json", {
    id: 5, question: "From the graph shown below", image: "/assets/diagrams/mock02_q14_decay.svg", options: ["1", "2", "3", "4"], correct: 0
  }, { mockNum: 1 });
  assert.ok(mismatchFigErrs.some(e => e.includes("Mismatched local mock diagram")), `Expected mismatched figure error, got ${JSON.stringify(mismatchFigErrs)}`);

  const dupQErrs = validateQuestionArray("QuickMock:qm_phy_units_01", [
    { id: "q1", question: "Find SI unit of force.", options: ["N", "J", "W", "Pa"], correct: 0 },
    { id: "q2", question: "  find  si unit of force. ", options: ["N", "J", "W", "Pa"], correct: 0 }
  ]);
  assert.ok(dupQErrs.some(e => e.includes("Duplicate question stem")), `Expected duplicate stem error, got ${JSON.stringify(dupQErrs)}`);
});

test("Practice-only Quick Mock writes 0 DB rows & 0 history/mastery while starter quiz + lesson update progress & revision", async () => {
  const userId = "f0f0f0f0-1111-4111-8111-111111111111";
  const freeUser = { id: userId, email: "fresh-proof@example.com", name: "Fresh Proof", plan: "FREE", is_pro: false, plan_expiry: null };
  const stub = createInMemorySupabase({ users: [freeUser] });
  const token = jwt.sign({ id: userId, email: freeUser.email, plan: "FREE" }, process.env.JWT_SECRET, { expiresIn: "1h" });

  let capturedServer = null;
  const origListen = express.application.listen;
  const prevPort = process.env.PORT;
  process.env.PORT = "0";
  express.application.listen = function () {
    capturedServer = origListen.call(this, 0, "127.0.0.1");
    return capturedServer;
  };
  try {
    loadWithSupabaseStub("../server", stub);
    if (!capturedServer.listening) {
      await new Promise(resolve => capturedServer.once("listening", resolve));
    }
    const base = `http://127.0.0.1:${capturedServer.address().port}`;
    const api = async (method, p, body) => {
      const res = await fetch(`${base}${p}`, {
        method,
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined
      });
      return { status: res.status, data: await res.json() };
    };

    // 1. BEFORE (Fresh account)
    const [bDash, bHist, bMastery, bRev, bPlan, bInsights] = await Promise.all([
      api("GET", "/api/dashboard-summary"),
      api("GET", "/api/mock/history"),
      api("GET", "/api/sls/mastery"),
      api("GET", "/api/sls/revision-queue"),
      api("GET", "/api/user/study-plan"),
      api("GET", "/api/student/performance-insights")
    ]);
    const bUnits = bMastery.data.mastery.find(m => m.chapterId === "phy_units");
    const beforeNums = {
      historyCount: bHist.data.history.length,
      totalAttempts: bDash.data.total_attempts,
      accuracy: bDash.data.accuracy,
      streakDays: bDash.data.streak_days,
      studyTimeSec: bDash.data.total_study_time,
      completedLessons: bDash.data.completed_lessons.length,
      masteryHasData: bMastery.data.hasData,
      unitsMastery: bUnits?.masteryScore ?? 0,
      unitsState: bUnits?.state,
      revisionCount: bRev.data.revisionQueue.length,
      planExists: bPlan.data.exists,
      insightsQuestionsSolved: bInsights.data.overview.questionsSolved,
      insightsReadiness: bInsights.data.overview.readiness,
      insightsWeakTopics: bInsights.data.weakTopics.length
    };
    assert.deepEqual(beforeNums, {
      historyCount: 0, totalAttempts: 0, accuracy: 0, streakDays: 0, studyTimeSec: 0,
      completedLessons: 0, masteryHasData: false, unitsMastery: 0, unitsState: "NEW",
      revisionCount: 0, planExists: false, insightsQuestionsSolved: 0,
      insightsReadiness: 0, insightsWeakTopics: 0
    });

    // 2. AFTER Quick Mock (qm_phy_units_01: 12 correct, 2 wrong, 2 skipped, 300s) -> must remain practice-only!
    const qmData = require("../data/quickMockQuestions.json").qm_phy_units_01;
    const answers = qmData.map((q, i) => ({
      questionId: q.id,
      selectedAnswer: i < 12 ? q.correct : i < 14 ? (q.correct + 1) % 4 : -1,
      timeTakenSeconds: 20
    }));
    const qmSubmit = await api("POST", "/api/quick-mock/session/submit", {
      quickMockId: "qm_phy_units_01",
      answers,
      timeTaken: 300
    });
    assert.equal(qmSubmit.status, 200);
    assert.equal(qmSubmit.data.practiceOnly, true);
    assert.equal(qmSubmit.data.correct, 12);
    assert.equal(qmSubmit.data.wrong, 2);
    assert.equal(qmSubmit.data.skipped, 2);
    assert.equal(stub.tables.mock_results.length, 0);
    assert.equal(stub.tables.mock_question_attempts.length, 0);

    const [mDash, mHist, mMastery, mAnalytics, mInsights, mCatalog] = await Promise.all([
      api("GET", "/api/dashboard-summary"),
      api("GET", "/api/mock/history"),
      api("GET", "/api/sls/mastery"),
      api("GET", "/api/mock/analytics"),
      api("GET", "/api/student/performance-insights"),
      api("GET", "/api/quick-mocks/catalog?subject=Physics")
    ]);
    const aUnits = mMastery.data.mastery.find(m => m.chapterId === "phy_units");
    const catUnits = mCatalog.data.chapters.find(c => c.chapterId === "phy_units");
    assert.equal(mHist.data.history.length, 0);
    assert.equal(mDash.data.total_attempts, 0);
    assert.equal(mDash.data.accuracy, 0);
    assert.equal(mDash.data.streak_days, 0);
    assert.equal(mDash.data.total_study_time, 0);
    assert.equal(mAnalytics.data.analytics.overall.totalMocks, 0);
    assert.equal(mInsights.data.overview.questionsSolved, 0);
    assert.equal(aUnits.attemptCount, 0);
    assert.equal(aUnits.masteryScore, 0);
    assert.equal(catUnits.completedSets, undefined);

    // 3. AFTER Starter Chapter Quiz + Lesson completion (phy_units) + Pro chapter attempt filtered from free revision queue
    stub.tables.chapter_quiz_attempts.push(
      {
        id: "qa-starter-1",
        user_id: userId,
        chapter_id: "phy_units",
        subject: "Physics",
        total_questions: 10,
        correct_answers: 6,
        wrong_answers: 4,
        unanswered_answers: 0,
        total_time_seconds: 180,
        created_at: new Date().toISOString()
      },
      {
        id: "qa-pro-1",
        user_id: userId,
        chapter_id: "phy_electrostatics",
        subject: "Physics",
        total_questions: 10,
        correct_answers: 1,
        wrong_answers: 9,
        unanswered_answers: 0,
        total_time_seconds: 0,
        created_at: new Date().toISOString()
      }
    );
    stub.tables.question_attempts.push(
      { id: "sqa-1", user_id: userId, quiz_attempt_id: "qa-starter-1", chapter_id: "phy_units", question_id: "u-q1", subject: "Physics", selected_answer: 0, correct_answer: 0, is_correct: true, time_taken_seconds: 20, created_at: new Date().toISOString() },
      { id: "sqa-2", user_id: userId, quiz_attempt_id: "qa-starter-1", chapter_id: "phy_units", question_id: "u-q2", subject: "Physics", selected_answer: 1, correct_answer: 0, is_correct: false, time_taken_seconds: 25, created_at: new Date().toISOString() }
    );

    const lesComp = await api("POST", "/api/lesson/session/complete", {
      chapterId: "phy_units", subject: "Physics", completed: true, scrollProgress: 100
    });
    assert.equal(lesComp.status, 200);
    const [fDash, fMastery, fRev, fInsights] = await Promise.all([
      api("GET", "/api/dashboard-summary"),
      api("GET", "/api/sls/mastery"),
      api("GET", "/api/sls/revision-queue"),
      api("GET", "/api/student/performance-insights")
    ]);
    const fUnits = fMastery.data.mastery.find(m => m.chapterId === "phy_units");
    assert.deepEqual(fDash.data.completed_lessons, ["lesson_phy_units"]);
    assert.ok(fUnits.attemptCount >= 1 && fUnits.masteryScore > 0, `Expected phy_units mastery > 0 after chapter quiz, got ${JSON.stringify(fUnits)}`);
    assert.ok(fRev.data.revisionQueue.some(r => r.chapterId === "phy_units"), "Starter chapter phy_units must appear in free user revisionQueue");
    assert.ok(!fRev.data.revisionQueue.some(r => r.chapterId === "phy_electrostatics"), "Pro chapter phy_electrostatics must remain filtered for free user");
    assert.equal(fInsights.data.overview.questionsSolved, 2);
    assert.ok(fInsights.data.overview.readiness > 0, "Readiness should reflect completed starter activity");

    console.log("STUB_P0_BEFORE_AFTER=" + JSON.stringify({
      before: beforeNums,
      afterQuickMock: {
        practiceOnly: qmSubmit.data.practiceOnly,
        historyCount: mHist.data.history.length,
        totalAttempts: mDash.data.total_attempts,
        accuracy: mDash.data.accuracy,
        studyTimeSec: mDash.data.total_study_time,
        unitsMastery: aUnits.masteryScore,
        unitsState: aUnits.state,
        unitsAttempts: aUnits.attemptCount
      },
      afterLessonAndStarterQuiz: {
        completedLessons: fDash.data.completed_lessons,
        completedLessonsCount: fDash.data.completed_lessons.length,
        unitsMastery: fUnits.masteryScore,
        revisionCount: fRev.data.revisionQueue.length,
        revisionChapters: fRev.data.revisionQueue.map(r => r.chapterId),
        insightsQuestionsSolved: fInsights.data.overview.questionsSolved,
        insightsReadiness: fInsights.data.overview.readiness,
        insightsMocksCompleted: fInsights.data.overview.mocksCompleted
      }
    }));
  } finally {
    express.application.listen = origListen;
    if (prevPort === undefined) delete process.env.PORT;
    else process.env.PORT = prevPort;
    if (capturedServer) {
      capturedServer.close();
      if (typeof capturedServer.closeAllConnections === "function") capturedServer.closeAllConnections();
    }
  }
});
