const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const Module = require("node:module");
const express = require("express");
const jwt = require("jsonwebtoken");

process.env.SUPABASE_URL = process.env.SUPABASE_URL || "http://127.0.0.1:54321";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub-service-role-key";
process.env.JWT_SECRET = process.env.JWT_SECRET || "audit-test-secret";

function createInMemorySupabase(seed = {}) {
  const tables = {
    users: [...(seed.users || [])],
    mock_results: [...(seed.mock_results || [])],
    mock_question_attempts: [...(seed.mock_question_attempts || [])],
    student_lesson_sessions: [...(seed.student_lesson_sessions || [])]
  };

  function makeBuilder(tableName) {
    const state = {
      filters: [],
      orders: [],
      singleMode: null,
      action: "select",
      payload: null,
      deleteMode: false
    };

    const runQuery = () => {
      const table = tables[tableName] || (tables[tableName] = []);
      let rows = table.filter(row =>
        state.filters.every(([col, val, op]) => {
          if (op === "neq") return row[col] !== val;
          if (op === "like") {
            const prefix = String(val).replace(/%$/, "");
            return String(row[col] || "").startsWith(prefix);
          }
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
      delete() { state.action = "delete"; return builder; },
      eq(col, val) { state.filters.push([col, val, "eq"]); return builder; },
      neq(col, val) { state.filters.push([col, val, "neq"]); return builder; },
      like(col, val) { state.filters.push([col, val, "like"]); return builder; },
      order(col, opts = {}) { state.orders.push({ col, ascending: opts.ascending !== false }); return builder; },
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

function loadWithSupabaseStub(modulePath, supabaseStub) {
  const originalLoad = Module._load;
  delete require.cache[require.resolve(modulePath)];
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

test("Quick Mock persists idempotently to mock_results & mock_question_attempts and enriches review", async () => {
  const userId = "11111111-1111-4111-8111-111111111111";
  const stub = createInMemorySupabase({
    users: [{ id: userId, plan: "FREE", is_pro: false, plan_expiry: null }]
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

    // 3. Submit Quick Mock & verify persistence
    const submissionId = crypto.randomUUID();
    const answers = startJson.questions.map((q, idx) => ({
      questionId: q.id,
      selectedAnswer: idx < 8 ? 0 : -1,
      timeTakenSeconds: idx < 8 ? 15 : 0
    }));

    const submitRes = await fetch(`${baseUrl}/api/quick-mock/session/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ quickMockId: "qm_phy_units_01", answers, timeTaken: 120, submissionId })
    });
    assert.equal(submitRes.status, 200);
    const submitJson = await submitRes.json();
    assert.equal(submitJson.mockResultId, submissionId);
    assert.equal(stub.tables.mock_results.length, 1);
    assert.equal(stub.tables.mock_question_attempts.length, 16);
    assert.equal(stub.tables.mock_results[0].mock_id, "qm_phy_units_01");
    assert.equal(stub.tables.mock_results[0].subject, "Physics");

    // 4. Retry submit with same submissionId is idempotent (0 duplicates)
    const retryRes = await fetch(`${baseUrl}/api/quick-mock/session/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ quickMockId: "qm_phy_units_01", answers, timeTaken: 120, submissionId })
    });
    assert.equal(retryRes.status, 200);
    assert.equal(stub.tables.mock_results.length, 1);
    assert.equal(stub.tables.mock_question_attempts.length, 16);

    // 5. History lookup enriches Quick Mock question text & diagram image
    const details = await mockHistory.getAttemptDetails(userId, submissionId);
    assert.equal(details.attempts.length, 16);
    const enrichedQ9 = details.attempts.find(a => a.question_id === "qm_phy_units_01_q09");
    assert.ok(enrichedQ9.question.length > 10);
    assert.ok(enrichedQ9.image?.startsWith("/assets/diagrams/"));

    // 6. Catalog endpoint enriches chapter & set completion + best score
    const catalogRes = await fetch(`${baseUrl}/api/quick-mocks/catalog?subject=Physics`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    assert.equal(catalogRes.status, 200);
    const catalogJson = await catalogRes.json();
    const phyUnits = catalogJson.chapters.find(c => c.chapterId === "phy_units");
    assert.equal(phyUnits.completedSets, 1);
    assert.equal(phyUnits.mocks[0].completed, true);
    assert.equal(phyUnits.mocks[0].attempts, 1);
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

  // Case C: A 1/16 Quick Mock (100% on 1 question) alongside a 20% Full Mock does not inflate readiness to 68%
  const readinessWithQuick = calculatePerformanceInsights({
    userObj: { id: "u1", name: "Test" },
    parentAttempts: [],
    questionAttempts: [],
    mockResults: [
      { id: "m1", mock_id: "IAT_FULL_01", mock_title: "IAT Full Mock 01", score: 0, total_questions: 60, correct: 4, wrong: 16, skipped: 40, created_at: "2026-12-19T00:00:00.000Z" },
      { id: "q1", mock_id: "qm_phy_units_01", mock_title: "Quick Mock", score: 1, total_questions: 16, correct: 1, wrong: 0, skipped: 15, created_at: "2026-12-19T00:05:00.000Z" }
    ],
    mockQuestionAttempts: [],
    lessonSessions: [{ chapter_id: "phy_units", status: "completed" }],
    sources: { sls: "available", mock: "available", revision: "available", lessonSessions: "available" }
  });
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
