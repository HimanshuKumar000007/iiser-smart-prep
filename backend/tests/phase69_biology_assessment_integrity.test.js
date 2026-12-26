const test = require("node:test");
const assert = require("node:assert/strict");
const Module = require("node:module");
const http = require("node:http");
const express = require("express");
const jwt = require("jsonwebtoken");

const chapterQuizCatalog = require("../data/chapterQuizCatalog.json");
const { gradeChapterQuizQuestions } = require("../services/chapterQuizGrader");
const slsAnalytics = require("../services/slsAnalytics");
const slsWeaknessEngine = require("../services/slsWeaknessEngine");
const slsRecommendationEngine = require("../services/slsRecommendationEngine");
const slsMasteryEngine = require("../services/slsMasteryEngine");
const slsRevisionEngine = require("../services/slsRevisionEngine");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");
const { isModuleMetaSession, MODPROG_PREFIX } = require("../services/lessonModuleProgress");

function createServerHarness(dbRows) {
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
        if (!dbRows[table]) dbRows[table] = [];
        for (const item of list) {
          const idx = dbRows[table].findIndex((existing) =>
            existing.user_id === item.user_id &&
            (item.chapter_id ? existing.chapter_id === item.chapter_id : existing.id === item.id)
          );
          if (idx >= 0) {
            dbRows[table][idx] = { ...dbRows[table][idx], ...item };
          } else {
            dbRows[table].push({ id: `row_${table}_${dbRows[table].length + 1}`, ...item });
          }
        }
        return Promise.resolve({ data: list, error: null });
      },
      insert(payload) {
        const list = Array.isArray(payload) ? payload : [payload];
        if (!dbRows[table]) dbRows[table] = [];
        const inserted = [];
        for (const item of list) {
          const row = { id: `row_${table}_${dbRows[table].length + 1}`, ...item };
          dbRows[table].push(row);
          inserted.push(row);
        }
        return {
          select: () => Promise.resolve({ data: inserted, error: null }),
          then: (resolve, reject) => Promise.resolve({ data: inserted, error: null }).then(resolve, reject),
        };
      },
      update(patch) {
        const updated = [];
        if (dbRows[table]) {
          for (let i = 0; i < dbRows[table].length; i += 1) {
            const match = rows.some((r) => r.id === dbRows[table][i].id);
            if (match) {
              dbRows[table][i] = { ...dbRows[table][i], ...patch };
              updated.push(dbRows[table][i]);
            }
          }
        }
        return {
          select: () => Promise.resolve({ data: updated, error: null }),
          then: (resolve, reject) => Promise.resolve({ data: updated, error: null }).then(resolve, reject),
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

async function withMockBackend(dbRows, userSpec, fn) {
  const jwtSecret = "phase69-test-secret";
  const prevEnv = {
    JWT_SECRET: process.env.JWT_SECRET,
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
  };
  process.env.JWT_SECRET = jwtSecret;
  process.env.SUPABASE_URL = "http://127.0.0.1:59999";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
  process.env.RAZORPAY_KEY_ID = "rzp_test_stub";
  process.env.RAZORPAY_KEY_SECRET = "rzp_secret_stub";

  const origListen = express.application.listen;
  let capturedApp = null;
  express.application.listen = function () {
    capturedApp = this;
    return { close() {}, address() { return { port: 0 }; } };
  };

  const prevLoad = Module._load;
  const makeQuery = createServerHarness(dbRows);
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
  const signFor = (user) =>
    jwt.sign(
      { id: user.id, userId: user.id, email: user.email, role: "student" },
      jwtSecret,
      { expiresIn: "1h" }
    );

  try {
    await fn({ baseUrl, signFor, token: signFor(userSpec) });
  } finally {
    server.closeAllConnections?.();
    server.close();
    for (const [k, v] of Object.entries(prevEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

test("Phase 6.9 grader: resolves canonical option & stable selectedOptionId without mutating historical records", () => {
  const qs = Object.values(chapterQuizCatalog.bio_diversity.questions);
  assert.equal(qs.length, 18);

  // Submit 16 right via stable optionId (testing both canonical selectedOption & fallback optionId lookup)
  const payloadQuestions = qs.map((q, idx) => {
    const isIntentionalMiss = idx === 2 || idx === 16; // bio_diversity-q3 and bio_diversity-q17
    const chosenCanonical = isIntentionalMiss ? 2 : q.correctAnswerIndex;
    return {
      question_id: q.id,
      topic_id: q.topicId,
      difficulty: q.difficulty,
      estimated_time_seconds: q.estimatedTimeSeconds,
      selectedOption: idx % 2 === 0 ? chosenCanonical : null, // alternate explicit index and optionId resolution
      selectedOptionId: `${q.id}::opt_${chosenCanonical}`,
      correctAnswerIndex: q.correctAnswerIndex,
      time_taken_seconds: 15,
      question_order: idx,
    };
  });

  const graded = gradeChapterQuizQuestions({
    chapterId: "bio_diversity",
    questions: payloadQuestions,
  });

  assert.equal(graded.correctCount, 16);
  assert.equal(graded.wrongCount, 2);
  assert.equal(graded.unansweredCount, 0);
  assert.equal(graded.accuracy, 89);

  // Historical records with old selected_answer remain untouched by client option shuffling
  const historical = gradeChapterQuizQuestions({
    chapterId: "math_sets",
    questions: Object.values(chapterQuizCatalog.math_sets.questions).map((q, idx) => ({
      question_id: q.id,
      selectedOption: q.correctAnswerIndex,
      time_taken_seconds: 20,
      question_order: idx,
    })),
  });
  assert.equal(historical.correctCount, 18);
});

test("Phase 6.9 end-to-end Biology persistence, idempotency, analytics, weaknesses, mastery gate, and user isolation", async () => {
  const userA = {
    id: "u-bio-69",
    name: "Bio Student",
    email: "bio69@example.com",
    plan: "free",
    is_pro: false,
  };
  const userB = {
    id: "u-other-69",
    name: "Other Student",
    email: "other69@example.com",
    plan: "free",
    is_pro: false,
  };

  const dbRows = {
    users: [userA, userB],
    student_lesson_sessions: [],
    chapter_quiz_attempts: [],
    question_attempts: [],
    mock_results: [],
    mock_question_attempts: [],
    pyq_results: [],
    student_revisions: [],
    student_profiles: [],
  };

  await withMockBackend(dbRows, userA, async ({ baseUrl, signFor, token }) => {
    const authA = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
    const authB = { Authorization: `Bearer ${signFor(userB)}`, "Content-Type": "application/json" };

    // 1. Save partial & complete 18 Biology module states
    const modRes = await fetch(`${baseUrl}/api/lesson/session/modules`, {
      method: "POST",
      headers: authA,
      body: JSON.stringify({
        chapterId: "bio_diversity",
        subject: "Biology",
        completedIndices: Array.from({ length: 18 }, (_, i) => i),
        totalModules: 18,
      }),
    });
    assert.equal(modRes.status, 200);

    // Module-progress meta row must NEVER count as chapter completion by itself
    assert.equal(isModuleMetaSession({ chapter_id: `${MODPROG_PREFIX}bio_diversity`, status: "module_meta" }), true);

    // 2. Complete the Biology chapter lesson cleanly
    const completeLessonRes = await fetch(`${baseUrl}/api/lesson/session/complete`, {
      method: "POST",
      headers: authA,
      body: JSON.stringify({
        chapterId: "bio_diversity",
        subject: "Biology",
        completed: true,
        scrollProgress: 100,
      }),
    });
    assert.equal(completeLessonRes.status, 200);

    // 3. Submit 18-question Biology quiz scoring 16/18 (missing q3 lichen & q17 basidiomycetes)
    const bioQs = Object.values(chapterQuizCatalog.bio_diversity.questions);
    const submitBody = {
      submission_id: "sub-bio-69-attempt-1",
      chapter_id: "bio_diversity",
      subject: "Biology",
      started_at: "2026-12-26T04:00:00.000Z",
      completed_at: "2026-12-26T04:09:00.000Z",
      timing_mode: "active_focus",
      active_time_seconds: 540,
      elapsed_wall_clock_seconds: 540,
      excluded_background_seconds: 0,
      timing_reliability: "VERIFIED_ACTIVE",
      questions: bioQs.map((q, idx) => {
        const miss = q.id === "bio_diversity-q3" || q.id === "bio_diversity-q17";
        const sel = miss ? 2 : q.correctAnswerIndex;
        return {
          question_id: q.id,
          topic_id: q.topicId,
          difficulty: q.difficulty,
          estimated_time_seconds: q.estimatedTimeSeconds,
          selectedOption: sel,
          selectedOptionId: `${q.id}::opt_${sel}`,
          selectedOptionText: miss ? "Distractor choice" : "Correct choice",
          correctAnswerIndex: q.correctAnswerIndex,
          time_taken_seconds: 30,
          question_order: idx,
        };
      }),
    };

    const quizRes = await fetch(`${baseUrl}/api/chapter-quiz/submit`, {
      method: "POST",
      headers: authA,
      body: JSON.stringify(submitBody),
    });
    assert.equal(quizRes.status, 200);
    const quizJson = await quizRes.json();
    assert.equal(quizJson.success, true);
    assert.equal(quizJson.attemptSummary.correct_answers, 16);
    assert.equal(quizJson.attemptSummary.wrong_answers, 2);

    // Duplicate retry with identical submission_id stays idempotent
    const dupRes = await fetch(`${baseUrl}/api/chapter-quiz/submit`, {
      method: "POST",
      headers: authA,
      body: JSON.stringify(submitBody),
    });
    assert.equal(dupRes.status, 200);
    const dupJson = await dupRes.json();
    assert.equal(dupJson.duplicate, true);
    assert.equal(dbRows.chapter_quiz_attempts.filter((a) => a.user_id === userA.id).length, 1);
    assert.equal(dbRows.question_attempts.filter((a) => a.user_id === userA.id).length, 18);

    // 4. Verify real HTTP SLS & performance-insights endpoints for User A
    const [slsRes, masteryRes, weakHttpRes, recHttpRes, revHttpRes, insightsRes] = await Promise.all([
      fetch(`${baseUrl}/api/sls/analytics`, { headers: authA }),
      fetch(`${baseUrl}/api/sls/mastery`, { headers: authA }),
      fetch(`${baseUrl}/api/sls/weaknesses`, { headers: authA }),
      fetch(`${baseUrl}/api/sls/recommendations`, { headers: authA }),
      fetch(`${baseUrl}/api/sls/revision-queue`, { headers: authA }),
      fetch(`${baseUrl}/api/student/performance-insights`, { headers: authA }),
    ]);
    assert.equal(slsRes.status, 200);
    assert.equal(masteryRes.status, 200);
    assert.equal(weakHttpRes.status, 200);
    assert.equal(recHttpRes.status, 200);
    assert.equal(revHttpRes.status, 200);
    assert.equal(insightsRes.status, 200);

    const slsData = await slsRes.json();
    assert.equal(slsData.analytics.overall.totalAttempts, 1);
    assert.equal(slsData.analytics.overall.distinctQuestionsAttempted, 18);
    assert.equal(slsData.analytics.overall.totalQuestionsAttempted, 18);
    const bioSubj = (slsData.analytics.subjects || []).find((s) => s.subject === "Biology");
    assert.ok(bioSubj);
    assert.equal(bioSubj.accuracy, 88.89);

    const bioChapter = (slsData.analytics.chapters || []).find((c) => c.chapterId === "bio_diversity");
    assert.ok(bioChapter);
    assert.equal(bioChapter.attempts, 1);

    const masteryJson = await masteryRes.json();
    const bioM = (masteryJson.mastery || []).find((m) => m.chapterId === "bio_diversity");
    assert.ok(bioM && bioM.masteryScore > 0);
    assert.notEqual(bioM.state, "MASTERED");
    assert.notEqual(bioM.masteryLabel, "Mastered");

    const weakHttpJson = await weakHttpRes.json();
    const combinedWeakAndRevisit = new Set([
      ...(weakHttpJson.weaknessAnalysis?.weakTopics || []).map((w) => w.topicId),
      ...(weakHttpJson.weaknessAnalysis?.conceptsToRevisit || []).map((w) => w.topicId),
    ]);
    assert.equal(combinedWeakAndRevisit.has("lichen-pollution-indicator"), true);
    assert.equal(combinedWeakAndRevisit.has("fungi-dikaryophase-basidio"), true);

    const revHttpJson = await revHttpRes.json();
    assert.ok(Array.isArray(revHttpJson.revisionQueue));
    assert.ok(revHttpJson.revisionQueue.some((r) => r.chapterId === "bio_diversity"));

    const insightsJson = await insightsRes.json();
    assert.equal(insightsJson.overview.questionsSolved, 18);
    assert.equal(insightsJson.overview.totalResponses, 18);
    assert.equal(insightsJson.overview.chapterQuizzesCompleted, 1);
    // Overall readiness remains withheld with zero full mocks
    assert.equal(insightsJson.readiness?.isEstimateAvailable ?? false, false);
    assert.equal(insightsJson.readiness?.mocksCompleted, 0);

    const recJson = await recHttpRes.json();
    assert.ok(Array.isArray(recJson.recommendations) && recJson.recommendations.length > 0);
    assert.ok(
      recJson.chapterSummaries?.bio_diversity ||
      recJson.recommendations.some((r) => r.chapterId === "bio_diversity")
    );

    // 5. User B remains completely isolated with zero Biology attempts or lessons
    const slsBRes = await fetch(`${baseUrl}/api/sls/analytics`, { headers: authB });
    assert.equal(slsBRes.status, 200);
    const slsB = await slsBRes.json();
    assert.equal(slsB.hasData, false);
    assert.equal(slsB.analytics.overall.totalAttempts, 0);
    assert.equal(slsB.analytics.overall.totalQuestionsAttempted, 0);
  });
});
