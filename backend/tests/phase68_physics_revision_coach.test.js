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
const {
  MODPROG_PREFIX,
  encodeBitmask,
  decodeBitmask,
  buildModuleProgressState,
  isModuleMetaSession,
  extractModuleProgressMap,
} = require("../services/lessonModuleProgress");

function buildRows({
  attemptId,
  userId = "u-68",
  chapterId,
  wrongQuestionIds = [],
  answeredAt,
  timeTakenSeconds = 12,
}) {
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
      answered_at: answeredAt,
    };
  });
}

function makeParent({
  id,
  submissionId,
  userId = "u-68",
  chapterId,
  subject,
  rows,
  startedAt,
  completedAt,
  durationSeconds = 216,
  status = "completed",
  practiceOnly = false,
}) {
  const total = rows.length;
  const correct = rows.filter((r) => r.is_correct).length;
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
    duration_seconds: durationSeconds,
    status,
    practice_only: practiceOnly,
    started_at: startedAt,
    completed_at: completedAt,
  };
}

function createServerHarness(dbRows, options = {}) {
  const { simulateMissingModuleProgressCol = false } = options;

  function makeQuery(table) {
    let rows = (dbRows[table] || []).map((r) => ({ ...r }));
    let limitCount = null;

    const executeSelect = () => {
      let out = [...rows];
      if (limitCount !== null) out = out.slice(0, limitCount);
      return out;
    };

    const chain = {
      select() {
        return chain;
      },
      eq(col, val) {
        rows = rows.filter((r) => r[col] === val);
        return chain;
      },
      neq(col, val) {
        rows = rows.filter((r) => r[col] !== val);
        return chain;
      },
      in(col, vals) {
        rows = rows.filter((r) => vals.includes(r[col]));
        return chain;
      },
      gte(col, val) {
        rows = rows.filter((r) => (r[col] ?? "") >= val);
        return chain;
      },
      order(col, opts) {
        const asc = opts?.ascending !== false;
        rows.sort((a, b) =>
          a[col] > b[col] ? (asc ? 1 : -1) : a[col] < b[col] ? (asc ? -1 : 1) : 0
        );
        return chain;
      },
      limit(n) {
        limitCount = n;
        return chain;
      },
      single() {
        const out = executeSelect();
        return Promise.resolve({
          data: out[0] ?? null,
          error: out[0] ? null : { code: "PGRST116" },
        });
      },
      maybeSingle() {
        const out = executeSelect();
        return Promise.resolve({ data: out[0] ?? null, error: null });
      },
      upsert(payload) {
        const list = Array.isArray(payload) ? payload : [payload];
        for (const item of list) {
          if (
            simulateMissingModuleProgressCol &&
            table === "student_lesson_sessions" &&
            Object.prototype.hasOwnProperty.call(item, "module_progress")
          ) {
            return Promise.resolve({
              data: null,
              error: {
                code: "PGRST204",
                message: "Could not find the 'module_progress' column of 'student_lesson_sessions'",
              },
            });
          }
          if (!dbRows[table]) dbRows[table] = [];
          const idx = dbRows[table].findIndex(
            (existing) =>
              existing.user_id === item.user_id &&
              existing.chapter_id === item.chapter_id
          );
          if (idx >= 0) {
            dbRows[table][idx] = { ...dbRows[table][idx], ...item };
          } else {
            dbRows[table].push({ id: `row_${dbRows[table].length + 1}`, ...item });
          }
        }
        return Promise.resolve({ data: list, error: null });
      },
      insert(payload) {
        const list = Array.isArray(payload) ? payload : [payload];
        if (!dbRows[table]) dbRows[table] = [];
        for (const item of list) {
          dbRows[table].push({ id: `row_${dbRows[table].length + 1}`, ...item });
        }
        return Promise.resolve({ data: list, error: null });
      },
      update(patch) {
        const updated = [];
        if (dbRows[table]) {
          for (let i = 0; i < dbRows[table].length; i++) {
            const match = rows.some((r) => r.id === dbRows[table][i].id);
            if (match) {
              dbRows[table][i] = { ...dbRows[table][i], ...patch };
              updated.push(dbRows[table][i]);
            }
          }
        }
        return {
          select: () => Promise.resolve({ data: updated, error: null }),
          then: (resolve, reject) =>
            Promise.resolve({ data: updated, error: null }).then(resolve, reject),
        };
      },
      then(resolve, reject) {
        return Promise.resolve({ data: executeSelect(), error: null }).then(resolve, reject);
      },
    };
    return chain;
  }

  return makeQuery;
}

async function withMockBackend(dbRows, options, fn) {
  const jwtSecret = "phase68-test-secret";
  const prevEnv = {
    JWT_SECRET: process.env.JWT_SECRET,
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
  };
  const prevLoad = Module._load;
  const origListen = express.application.listen;
  let capturedApp = null;

  process.env.JWT_SECRET = jwtSecret;
  process.env.SUPABASE_URL = "http://127.0.0.1:59998";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "stub-key";
  process.env.RAZORPAY_KEY_ID = "rzp_test_stub";
  process.env.RAZORPAY_KEY_SECRET = "rzp_secret_stub";

  express.application.listen = function () {
    capturedApp = this;
    return {
      close() {},
      address() {
        return { port: 0 };
      },
    };
  };

  const makeQuery = createServerHarness(dbRows, options);
  Module._load = function (request) {
    if (request === "@supabase/supabase-js") {
      return {
        createClient: () => ({
          from: makeQuery,
          auth: { getUser: async () => ({ data: { user: null }, error: null }) },
        }),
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
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  const token = jwt.sign(
    { id: "u-68", userId: "u-68", email: "t68@example.com", role: "student" },
    jwtSecret,
    { expiresIn: "1h" }
  );

  try {
    await fn({ baseUrl, token, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } });
  } finally {
    server.closeAllConnections?.();
    server.close();
    for (const [k, v] of Object.entries(prevEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

test("Phase 6.8 module progress unit: legacy 5-module completion preserved when phy_units expands to 7 modules", () => {
  const legacyState = buildModuleProgressState({
    chapterId: "phy_units",
    totalModules: 7,
    legacyModuleCount: 5,
    legacyChapterCompleted: true,
    storedProgress: null,
  });

  assert.deepEqual(legacyState.completedIndices, [0, 1, 2, 3, 4]);
  assert.equal(legacyState.legacyPreserved, true);
  assert.equal(legacyState.newModulesAvailable, true);
  assert.deepEqual(legacyState.pendingNewModules, [6, 7]);
  assert.equal(legacyState.allModulesCompleted, false);

  const mask = encodeBitmask([0, 1, 2, 3, 4, 5]);
  assert.deepEqual(decodeBitmask(mask, 7), [0, 1, 2, 3, 4, 5]);

  const metaRow = { chapter_id: `${MODPROG_PREFIX}phy_units`, status: "module_meta", scroll_progress: mask };
  assert.equal(isModuleMetaSession(metaRow), true);
  assert.equal(isModuleMetaSession({ chapter_id: "phy_units", status: "completed" }), false);

  const extracted = extractModuleProgressMap([
    { chapter_id: "phy_units", status: "completed" },
    metaRow,
  ]);
  assert.deepEqual(extracted.phy_units.completedIndices, [0, 1, 2, 3, 4, 5]);
  assert.equal(extracted.phy_units.source, "session_meta_bitmask");
});

test("Phase 6.8 API (pre-migration fallback): preserves completed phy_units, syncs Modules 6 & 7 across logins, never leaks meta row into lesson counts", async () => {
  const dbRows = {
    users: [{ id: "u-68", email: "t68@example.com", name: "Physics Student", plan: "free", is_pro: false }],
    mock_results: [
      { id: "mr-1", user_id: "u-68", mock_id: "lesson_phy_units", correct_count: 1, wrong_count: 0, skipped_count: 0, created_at: "2026-12-22T09:00:00.000Z" },
      { id: "mr-2", user_id: "u-68", mock_id: "lesson_chem_basic_concepts", correct_count: 1, wrong_count: 0, skipped_count: 0, created_at: "2026-12-22T03:00:00.000Z" },
      { id: "mr-3", user_id: "u-68", mock_id: "lesson_math_sets", correct_count: 1, wrong_count: 0, skipped_count: 0, created_at: "2026-12-21T08:00:00.000Z" },
    ],
    student_lesson_sessions: [
      { id: "sls-1", user_id: "u-68", chapter_id: "phy_units", subject: "Physics", status: "completed", scroll_progress: 100, last_active_at: "2026-12-22T09:00:00.000Z" },
    ],
    chapter_quiz_attempts: [],
    question_attempts: [],
    student_revisions: [],
  };

  await withMockBackend(dbRows, { simulateMissingModuleProgressCol: true }, async ({ baseUrl, headers }) => {
    // Initial fetch for legacy completed student opening expanded 7-module phy_units
    const get1 = await fetch(`${baseUrl}/api/lesson/session/modules/phy_units?totalModules=7&legacyModuleCount=5`, { headers });
    assert.equal(get1.status, 200);
    const j1 = await get1.json();
    assert.equal(j1.legacyPreserved, true);
    assert.equal(j1.newModulesAvailable, true);
    assert.deepEqual(j1.completedIndices, [0, 1, 2, 3, 4]);
    assert.deepEqual(j1.pendingNewModules, [6, 7]);

    // Student completes Module 6 (index 5)
    const postMod6 = await fetch(`${baseUrl}/api/lesson/session/modules`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        chapterId: "phy_units",
        subject: "Physics",
        completedIndices: [0, 1, 2, 3, 4, 5],
        totalModules: 7,
        legacyModuleCount: 5,
      }),
    });
    assert.equal(postMod6.status, 200);
    const postJson = await postMod6.json();
    assert.equal(postJson.storageMode, "session_meta_bitmask");
    assert.deepEqual(postJson.completedIndices, [0, 1, 2, 3, 4, 5]);
    assert.deepEqual(postJson.pendingNewModules, [7]);

    // Simulate logout & login fresh fetch
    const get2 = await fetch(`${baseUrl}/api/lesson/session/modules/phy_units?totalModules=7&legacyModuleCount=5`, { headers });
    const j2 = await get2.json();
    assert.equal(j2.legacyPreserved, true);
    assert.deepEqual(j2.completedIndices, [0, 1, 2, 3, 4, 5]);

    // Dashboard summary still reports exactly 3 completed lessons (no __modprog__ pollution)
    const sumRes = await fetch(`${baseUrl}/api/dashboard-summary`, { headers });
    assert.equal(sumRes.status, 200);
    const sumJson = await sumRes.json();
    assert.equal(sumJson.completed_lessons.length, 3);
    assert.ok(!sumJson.completed_lessons.some((id) => String(id).includes("__modprog__")));
    assert.ok(sumJson.lesson_module_progress?.phy_units);
    assert.deepEqual(sumJson.lesson_module_progress.phy_units.completedIndices, [0, 1, 2, 3, 4, 5]);
  });
});

test("Phase 6.8 API (native JSONB post-migration): writes module_progress natively without resetting status='completed'", async () => {
  const dbRows = {
    users: [{ id: "u-68", email: "t68@example.com", name: "Physics Student", plan: "free", is_pro: false }],
    mock_results: [
      { id: "mr-1", user_id: "u-68", mock_id: "lesson_phy_units", correct_count: 1, wrong_count: 0, skipped_count: 0, created_at: "2026-12-22T09:00:00.000Z" },
    ],
    student_lesson_sessions: [
      { id: "sls-1", user_id: "u-68", chapter_id: "phy_units", subject: "Physics", status: "completed", scroll_progress: 100, last_active_at: "2026-12-22T09:00:00.000Z" },
    ],
    chapter_quiz_attempts: [],
    question_attempts: [],
    student_revisions: [],
  };

  await withMockBackend(dbRows, { simulateMissingModuleProgressCol: false }, async ({ baseUrl, headers }) => {
    const postRes = await fetch(`${baseUrl}/api/lesson/session/modules`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        chapterId: "phy_units",
        subject: "Physics",
        completedIndices: [0, 1, 2, 3, 4, 6],
        totalModules: 7,
        legacyModuleCount: 5,
      }),
    });
    assert.equal(postRes.status, 200);
    const json = await postRes.json();
    assert.equal(json.storageMode, "native_jsonb");
    assert.equal(dbRows.student_lesson_sessions[0].status, "completed");
    assert.deepEqual(dbRows.student_lesson_sessions[0].module_progress.completedIndices, [0, 1, 2, 3, 4, 6]);
  });
});

test("Phase 6.8 catalog & baseline integrity: preserves Phase 5.5 + Physics 7-quiz metrics (3 lessons, 7 attempts, 54 unique Qs, 126 responses, 94%, 68/81/91)", () => {
  const phyQ15 = chapterQuizCatalog.phy_units.questions["phy_units-q15"];
  const phyQ17 = chapterQuizCatalog.phy_units.questions["phy_units-q17"];
  assert.ok(phyQ15);
  assert.ok(phyQ17);
  assert.equal(phyQ15.correctAnswerIndex, 0);
  assert.equal(phyQ17.correctAnswerIndex, 0);

  // Build Phase 5.5 + Physics baseline (3 Math + 3 Chem + 1 Phy = 7 quizzes, 54 unique Qs, 126 responses)
  const m1 = buildRows({ attemptId: "m1", chapterId: "math_sets", wrongQuestionIds: ["math_sets-q5", "math_sets-q7"], answeredAt: "2026-12-21T09:00:00.000Z" });
  const m2 = buildRows({ attemptId: "m2", chapterId: "math_sets", wrongQuestionIds: ["math_sets-q12"], answeredAt: "2026-12-21T11:00:00.000Z" });
  const m3 = buildRows({ attemptId: "m3", chapterId: "math_sets", wrongQuestionIds: [], answeredAt: "2026-12-22T09:00:00.000Z" });

  const c1 = buildRows({ attemptId: "c1", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-22T03:00:00.000Z" });
  const c2 = buildRows({ attemptId: "c2", chapterId: "chem_basic_concepts", wrongQuestionIds: ["chem_basic_concepts-q5", "chem_basic_concepts-q13"], answeredAt: "2026-12-22T05:00:00.000Z" });
  const c3 = buildRows({ attemptId: "c3", chapterId: "chem_basic_concepts", wrongQuestionIds: [], answeredAt: "2026-12-22T07:00:00.000Z" });

  const p1 = buildRows({
    attemptId: "p1",
    chapterId: "phy_units",
    wrongQuestionIds: ["phy_units-q5", "phy_units-q16"],
    answeredAt: "2026-12-23T08:00:00.000Z",
  });

  const parentAttempts = [
    makeParent({ id: "m1", chapterId: "math_sets", subject: "Mathematics", rows: m1, startedAt: "2026-12-21T09:00:00.000Z", completedAt: "2026-12-21T09:05:00.000Z" }),
    makeParent({ id: "m2", chapterId: "math_sets", subject: "Mathematics", rows: m2, startedAt: "2026-12-21T11:00:00.000Z", completedAt: "2026-12-21T11:05:00.000Z" }),
    makeParent({ id: "m3", chapterId: "math_sets", subject: "Mathematics", rows: m3, startedAt: "2026-12-22T09:00:00.000Z", completedAt: "2026-12-22T09:05:00.000Z" }),
    makeParent({ id: "c1", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c1, startedAt: "2026-12-22T03:00:00.000Z", completedAt: "2026-12-22T03:05:00.000Z" }),
    makeParent({ id: "c2", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c2, startedAt: "2026-12-22T05:00:00.000Z", completedAt: "2026-12-22T05:05:00.000Z" }),
    makeParent({ id: "c3", chapterId: "chem_basic_concepts", subject: "Chemistry", rows: c3, startedAt: "2026-12-22T07:00:00.000Z", completedAt: "2026-12-22T07:05:00.000Z" }),
    makeParent({ id: "p1", chapterId: "phy_units", subject: "Physics", rows: p1, startedAt: "2026-12-23T08:00:00.000Z", completedAt: "2026-12-23T08:05:00.000Z" }),
  ];
  const allResponses = [...m1, ...m2, ...m3, ...c1, ...c2, ...c3, ...p1];

  const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, allResponses, { studyTimezone: "Asia/Kolkata" });
  assert.equal(analyticsRes.analytics.overall.totalAttempts, 7);
  assert.equal(analyticsRes.analytics.overall.distinctQuestionsAttempted, 54);
  assert.equal(analyticsRes.analytics.overall.totalQuestionsAttempted, 126);
  // (51 + 52 + 16) / 126 = 119 / 126 = 94.444%
  assert.equal(Math.round(analyticsRes.analytics.overall.overallAccuracy), 94);

  const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
  const recRes = slsRecommendationEngine.generateRecommendations(analyticsRes, weaknessRes, learningCatalog);
  const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, learningCatalog, { studyTimezone: "Asia/Kolkata" });

  const phyMastery = masteryRes.mastery.find((m) => m.chapterId === "phy_units");
  const chemMastery = masteryRes.mastery.find((m) => m.chapterId === "chem_basic_concepts");
  const mathMastery = masteryRes.mastery.find((m) => m.chapterId === "math_sets");
  assert.equal(phyMastery.attemptCount, 1);
  assert.equal(chemMastery.masteryScore, 81);
  assert.equal(mathMastery.masteryScore, 91);

  const insights = calculatePerformanceInsights({
    userObj: { id: "u-68", name: "Physics Student", exam: "IAT 2027" },
    parentAttempts,
    questionAttempts: allResponses,
    mockResults: [],
    pyqResults: [],
    mockQuestionAttempts: [],
    lessonSessions: [
      { chapter_id: "math_sets", status: "completed", last_active_at: "2026-12-21T08:00:00.000Z" },
      { chapter_id: "chem_basic_concepts", status: "completed", last_active_at: "2026-12-22T03:00:00.000Z" },
      { chapter_id: "phy_units", status: "completed", last_active_at: "2026-12-23T07:00:00.000Z" },
    ],
    revisions: [],
    sources: { lessonSessions: "available", sls: "available", mock: "available", orchestrator: "available" },
    now: new Date("2026-12-23T09:00:00.000Z"),
  });
  assert.equal(insights.readiness.isEstimateAvailable, false);
  assert.equal(insights.overview.mocksCompleted, 0);
  assert.equal(insights.overview.chapterQuizzesCompleted, 7);
  assert.equal(insights.overview.distinctQuestionsAttempted, 54);
  assert.equal(insights.overview.totalResponses, 126);
  assert.equal(Math.round(insights.overview.aggregateQuizAccuracy), 94);
  assert.ok(insights.overview.studyStreak >= 1);

  const revQueue = slsRevisionEngine.buildRevisionQueue(
    masteryRes.mastery,
    recRes.recommendations,
    Date.parse("2026-12-23T09:00:00.000Z"),
    {}
  );
  const phyRev = revQueue.find((r) => r.chapterId === "phy_units");
  assert.ok(phyRev && phyRev.scheduledIntervalDays >= 1);
});
