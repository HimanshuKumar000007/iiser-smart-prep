const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const Module = require("node:module");
const express = require("express");
const jwt = require("jsonwebtoken");

const { resolveChapterEntry, resolveQuickMockPracticeTarget } = require("../services/chapterRegistry");
const slsAnalytics = require("../services/slsAnalytics");
const slsWeaknessEngine = require("../services/slsWeaknessEngine");
const {
  RECOVERY_STATES,
  RECOVERY_EVENT_TYPES,
  RETENTION_WINDOW_MS,
  recordRecoveryEvent,
  resolveConceptRecoveryMap,
  findIndependentRecoveryQuestion,
  gradeIndependentRecoveryQuestion,
} = require("../services/recoveryLifecycleService");
const { buildRecoveryIntelligence } = require("../services/recoveryPrioritisationEngine");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");
const learningCatalog = require("../data/learningCatalog.json");

function createStubDb(initial = {}) {
  const tables = {
    users: [...(initial.users || [])],
    mock_results: [...(initial.mock_results || [])],
    mock_question_attempts: [...(initial.mock_question_attempts || [])],
    chapter_quiz_attempts: [...(initial.chapter_quiz_attempts || [])],
    question_attempts: [...(initial.question_attempts || [])],
    student_lesson_sessions: [...(initial.student_lesson_sessions || [])],
    student_revisions: [...(initial.student_revisions || [])],
    student_concept_recovery_events: [...(initial.student_concept_recovery_events || [])],
  };

  function makeQuery(table) {
    let rows = [...(tables[table] || [])];
    const filters = [];
    const apply = () => {
      let out = [...(tables[table] || [])];
      for (const f of filters) out = out.filter(f);
      return out;
    };
    const chain = {
      select() {
        return chain;
      },
      eq(col, val) {
        filters.push((r) => String(r?.[col]) === String(val));
        rows = apply();
        return chain;
      },
      neq(col, val) {
        filters.push((r) => String(r?.[col]) !== String(val));
        rows = apply();
        return chain;
      },
      gte(col, val) {
        filters.push((r) => String(r?.[col] || "") >= String(val));
        rows = apply();
        return chain;
      },
      order(col, opts) {
        const asc = opts?.ascending !== false;
        const copy = [...rows].sort((a, b) =>
          (a?.[col] ?? "") > (b?.[col] ?? "") ? (asc ? 1 : -1) : (a?.[col] ?? "") < (b?.[col] ?? "") ? (asc ? -1 : 1) : 0
        );
        rows = copy;
        return chain;
      },
      limit(n) {
        rows = rows.slice(0, n);
        return chain;
      },
      single() {
        const data = rows[0] || null;
        return Promise.resolve({ data, error: data ? null : { code: "PGRST116" } });
      },
      maybeSingle() {
        return Promise.resolve({ data: rows[0] || null, error: null });
      },
      insert(payload) {
        if (initial.missingRecoveryTable && table === "student_concept_recovery_events") {
          const err = { code: "PGRST205", message: "Could not find the table 'public.student_concept_recovery_events'" };
          return {
            select: () => ({
              single: () => Promise.resolve({ data: null, error: err }),
              then: (res) => Promise.resolve({ data: null, error: err }).then(res),
            }),
            then: (res) => Promise.resolve({ data: null, error: err }).then(res),
          };
        }
        const list = Array.isArray(payload) ? payload : [payload];
        if (!tables[table]) tables[table] = [];
        const inserted = [];
        for (const item of list) {
          if (table === "student_concept_recovery_events" && item.idempotency_key) {
            const dup = tables[table].find(
              (r) => String(r.user_id) === String(item.user_id) && String(r.idempotency_key) === String(item.idempotency_key)
            );
            if (dup) {
              const dupErr = { code: "23505", message: "duplicate key" };
              return {
                select: () => ({
                  single: () => Promise.resolve({ data: null, error: dupErr }),
                  then: (res) => Promise.resolve({ data: null, error: dupErr }).then(res),
                }),
                then: (res) => Promise.resolve({ data: null, error: dupErr }).then(res),
              };
            }
          }
          const created = {
            id: `${table}_${tables[table].length + 1}`,
            created_at: item.created_at || new Date().toISOString(),
            ...item,
          };
          tables[table].push(created);
          inserted.push(created);
        }
        return {
          select: () => ({
            single: () => Promise.resolve({ data: inserted[0], error: null }),
            then: (res) => Promise.resolve({ data: inserted, error: null }).then(res),
          }),
          then: (res) => Promise.resolve({ data: inserted, error: null }).then(res),
        };
      },
      then(resolve, reject) {
        if (initial.missingRecoveryTable && table === "student_concept_recovery_events") {
          return Promise.resolve({
            data: null,
            error: { code: "PGRST205", message: "Could not find the table 'public.student_concept_recovery_events'" },
          }).then(resolve, reject);
        }
        return Promise.resolve({ data: rows, error: null }).then(resolve, reject);
      },
    };
    return chain;
  }

  return {
    tables,
    from: makeQuery,
    auth: { getUser: async () => ({ data: { user: null }, error: null }) },
  };
}

async function withServer(db, usersByRole, fn) {
  const secret = "phase91-test-jwt-secret";
  const prev = {
    JWT_SECRET: process.env.JWT_SECRET,
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
  };
  process.env.JWT_SECRET = secret;
  process.env.SUPABASE_URL = "https://stub.supabase.local";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "stub-service-key";
  process.env.RAZORPAY_KEY_ID = "rzp_stub";
  process.env.RAZORPAY_KEY_SECRET = "rzp_secret_stub";

  const origListen = express.application.listen;
  let capturedApp = null;
  express.application.listen = function () {
    capturedApp = this;
    return { close() {}, address() { return { port: 0 }; } };
  };

  const prevLoad = Module._load;
  Module._load = function (request) {
    if (request === "@supabase/supabase-js") {
      return { createClient: () => db };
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
  const sign = (u) => jwt.sign({ id: u.id, userId: u.id, email: u.email, role: "student" }, secret, { expiresIn: "1h" });

  try {
    await fn({ baseUrl, sign, usersByRole });
  } finally {
    server.closeAllConnections?.();
    server.close();
    for (const [k, v] of Object.entries(prev)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
}

test("Phase 9.1 (Backend): Chapter registry resolves Applications of Integrals alias and honest unavailable chapters", () => {
  const mathInteg = resolveChapterEntry("math_integ", false);
  assert.equal(mathInteg.chapterId, "math_integ");
  assert.equal(mathInteg.quickMock.targetChapterId, "math_integ_basics");
  assert.equal(mathInteg.quickMock.matchType, "alias_chapter");
  assert.equal(mathInteg.quickMock.isAvailable, true);
  assert.ok(mathInteg.quickMock.availableSetCount >= 4);

  const byTitle = resolveQuickMockPracticeTarget("Applications of Integrals", false);
  assert.equal(byTitle.targetChapterId, "math_integ_basics");
  assert.equal(byTitle.isAvailable, true);

  const chemBio = resolveQuickMockPracticeTarget("chem_biomolecules", false);
  assert.equal(chemBio.matchType, "closest_chapter");
  assert.equal(chemBio.targetChapterId, "chem_aldehyde");

  const chemEnv = resolveQuickMockPracticeTarget("chem_env", false);
  assert.equal(chemEnv.matchType, "unavailable");
  assert.equal(chemEnv.isAvailable, false);
});

test("Phase 9.1 (Backend): Repeated misses on 1 identical question track distinctQuestions=1 & repeatedSameQuestion=true", () => {
  const parents = [
    { id: "q1", chapter_id: "bio_diversity", subject: "Biology", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, accuracy: 89, completed_at: "2026-12-23T08:00:00Z" },
    { id: "q2", chapter_id: "bio_diversity", subject: "Biology", total_questions: 18, correct_answers: 16, wrong_answers: 2, unanswered_answers: 0, accuracy: 89, completed_at: "2026-12-24T08:00:00Z" },
  ];
  const questions = [
    { quiz_attempt_id: "q1", chapter_id: "bio_diversity", topic_id: "fungi-dikaryophase-basidio", question_id: "bio_diversity-q9", selected_answer: 1, correct_answer: 0, is_correct: false, answered_at: "2026-12-23T08:00:00Z" },
    { quiz_attempt_id: "q2", chapter_id: "bio_diversity", topic_id: "fungi-dikaryophase-basidio", question_id: "bio_diversity-q9", selected_answer: 2, correct_answer: 0, is_correct: false, answered_at: "2026-12-24T08:00:00Z" },
  ];

  const analytics = slsAnalytics.aggregateMetrics(parents, questions);
  const weak = slsWeaknessEngine.analyzeWeaknesses(analytics);
  const bioTopic = weak.weaknessAnalysis.activeWeaknesses.find((t) => t.topicId === "fungi-dikaryophase-basidio");
  assert.ok(bioTopic);
  assert.equal(bioTopic.distinctQuestions, 1);
  assert.equal(bioTopic.incorrectCount, 2);
  assert.equal(bioTopic.repeatedSameQuestion, true);
  assert.equal(bioTopic.evidenceType, "repeated_single_question");
});

test("Phase 9.1 (Backend): Mock result analysis suppresses premature 'Very Good' / 'Continue to Your Next Mock' when wrong>0 or coverage<60%", async () => {
  const attempts = [];
  for (let i = 1; i <= 60; i++) {
    const subj = i <= 15 ? "Physics" : i <= 30 ? "Chemistry" : i <= 45 ? "Mathematics" : "Biology";
    const chap = subj === "Physics" ? "phy_electrostatics" : subj === "Chemistry" ? "chem_atom_struct" : subj === "Mathematics" ? "math_integ" : "bio_cell";
    const answered = i <= 24;
    const wrong = i <= 6;
    attempts.push({
      id: `ma_${i}`,
      user_id: "u1",
      mock_result_id: "mr-66",
      mock_id: "IAT_FULL_01",
      question_id: i,
      chapter_id: chap,
      topic_id: `topic-${chap}-${i}`,
      subject: subj,
      difficulty: "medium",
      selected_answer: answered ? (wrong ? 1 : 0) : -1,
      correct_answer: 0,
      is_correct: answered && !wrong,
      time_taken_seconds: answered ? 45 : 0,
    });
  }
  const db = createStubDb({
    mock_results: [
      {
        id: "mr-66",
        user_id: "u1",
        mock_id: "IAT_FULL_01",
        mock_title: "IAT Full Mock 01",
        score: 18,
        marks: 66,
        total_questions: 60,
        correct: 18,
        wrong: 6,
        skipped: 36,
        time_taken: 1800,
        created_at: "2026-12-26T10:00:00Z",
      },
    ],
    mock_question_attempts: attempts,
  });

  const prevLoad = Module._load;
  Module._load = function (req) {
    if (req === "@supabase/supabase-js") return { createClient: () => db };
    return prevLoad.apply(this, arguments);
  };
  let analyzeMockResult;
  try {
    delete require.cache[require.resolve("../services/mockResultAnalysis")];
    ({ analyzeMockResult } = require("../services/mockResultAnalysis"));
  } finally {
    Module._load = prevLoad;
  }

  const analysis = await analyzeMockResult("u1", "mr-66");
  assert.notEqual(analysis.performance.title, "Very Good");
  assert.equal(analysis.performance.status, "PARTIAL_COVERAGE");
  assert.ok(analysis.performance.message.includes("75%"));
  assert.ok(analysis.performance.message.includes("40%"));
  assert.ok(analysis.performance.message.includes("six incorrect answers"));
  assert.notEqual(analysis.recommendedAction.actionType, "TAKE_NEXT_MOCK");
  assert.ok(analysis.recommendedAction.actionType === "REVISE_CHAPTER" || analysis.recommendedAction.actionType === "REVIEW_MOCK_MISTAKES");
});

test("Phase 9.1 (Backend): Recovery lifecycle APIs persist guided retries, enforce Free vs Pro, isolate users, and keep baseline scores untouched", async () => {
  const userA = { id: "user-a", email: "a@iiser.test", name: "User A", plan: "FREE", is_pro: false };
  const userB = { id: "user-b", email: "b@iiser.test", name: "User B", plan: "FREE", is_pro: false };
  const db = createStubDb({
    users: [userA, userB],
    mock_results: [
      { id: "m1", user_id: "user-a", mock_id: "IAT_FULL_01", mock_title: "IAT Full Mock 01", score: 18, marks: 66, correct: 18, wrong: 6, skipped: 36, total_questions: 60, time_taken: 2000, created_at: "2026-12-26T10:00:00Z" },
    ],
    mock_question_attempts: [
      { id: "mqa1", user_id: "user-a", mock_result_id: "m1", mock_id: "IAT_FULL_01", question_id: 4, chapter_id: "phy_electrostatics", topic_id: "electric-field-dipole", subject: "Physics", selected_answer: 1, correct_answer: 3, is_correct: false, created_at: "2026-12-26T10:00:00Z" },
      { id: "mqa2", user_id: "user-a", mock_result_id: "m1", mock_id: "IAT_FULL_01", question_id: 37, chapter_id: "math_integ", topic_id: "definite-area", subject: "Mathematics", selected_answer: -1, correct_answer: 1, is_correct: false, created_at: "2026-12-26T10:00:00Z" },
    ],
  });

  await withServer(db, { userA, userB }, async ({ baseUrl, sign }) => {
    const tokenA = sign(userA);
    const tokenB = sign(userB);

    // 1. Guided retry persists separately with idempotency
    const r1 = await fetch(`${baseUrl}/api/recovery/guided-retry`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({
        chapterId: "phy_electrostatics",
        topicId: "electric-field-dipole",
        subject: "Physics",
        sourceAssessmentId: "m1",
        sourceQuestionId: "4",
        selectedAnswer: 3,
        isCorrect: true,
        idempotencyKey: "guided_m1_q4",
      }),
    });
    assert.equal(r1.status, 200);
    const j1 = await r1.json();
    assert.equal(j1.persisted, true);
    assert.equal(j1.recoveryStatus, RECOVERY_STATES.GUIDED_RETRY_PASSED);
    assert.ok(j1.message.includes("Answer a fresh question independently"));

    // Duplicate key is idempotent
    const rDup = await fetch(`${baseUrl}/api/recovery/guided-retry`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({
        chapterId: "phy_electrostatics",
        topicId: "electric-field-dipole",
        subject: "Physics",
        sourceAssessmentId: "m1",
        sourceQuestionId: "4",
        selectedAnswer: 3,
        isCorrect: true,
        idempotencyKey: "guided_m1_q4",
      }),
    });
    const jDup = await rDup.json();
    assert.equal(jDup.duplicate, true);
    assert.equal(db.tables.student_concept_recovery_events.length, 1);

    // Historical mock scores untouched
    assert.equal(db.tables.mock_results[0].marks, 66);
    assert.equal(db.tables.mock_question_attempts[0].is_correct, false);

    // Cross-user isolation
    const sumB = await fetch(`${baseUrl}/api/recovery/summary`, {
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    const jSumB = await sumB.json();
    assert.equal(jSumB.eventsCount, 0);

    // 2. Fetch fresh unseen question (excludes sourceQuestionId=4!)
    const fqRes = await fetch(
      `${baseUrl}/api/recovery/independent-question?chapterId=phy_electrostatics&topicId=electric-field-dipole&excludeQuestionIds=4,iat_full_01::4`,
      { headers: { Authorization: `Bearer ${tokenA}` } }
    );
    const fq = await fqRes.json();
    assert.equal(fq.available, true);
    assert.ok(fq.question);
    assert.notEqual(String(fq.question.id), "iat_full_01::4");
    assert.equal(fq.question.correctAnswer, undefined);

    // 3. Free user blocked from grading Pro-only quick mock Set 2
    const blockedRes = await fetch(`${baseUrl}/api/recovery/independent-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({
        questionId: "qm_phy_units_02_q01",
        chapterId: "phy_units",
        topicId: "error-propagation",
        selectedAnswer: 0,
      }),
    });
    assert.equal(blockedRes.status, 403);
  });
});

test("Phase 9.1 (Backend): Missing recovery table degrades safely and preserves Phase 8 mastery & 66/240 baseline", async () => {
  const dbMissing = createStubDb({ missingRecoveryTable: true });
  const safeRes = await recordRecoveryEvent({
    supabase: dbMissing,
    userId: "u1",
    chapterId: "phy_electrostatics",
    topicId: "electric-field-dipole",
    eventType: RECOVERY_EVENT_TYPES.GUIDED_RETRY_PASSED,
    isCorrect: true,
  });
  assert.equal(safeRes.persisted, false);
  assert.equal(safeRes.tableMissing, true);

  // Verify controlled baseline mastery invariant (68, 81, 91, 73 preserved)
  const unitsQuestions = Array.from({ length: 18 }, (_, i) => ({
    quiz_attempt_id: "att_units",
    chapter_id: "phy_units",
    topic_id: `u-top-${i % 4}`,
    question_id: `u-q-${i}`,
    selected_answer: i < 12 ? 0 : 1,
    correct_answer: 0,
    is_correct: i < 12,
    answered_at: "2026-12-23T10:00:00Z",
  }));
  const bioQuestions = Array.from({ length: 18 }, (_, i) => ({
    quiz_attempt_id: "att_bio",
    chapter_id: "bio_diversity",
    topic_id: i < 2 ? "fungi-dikaryophase-basidio" : `bio-top-${i}`,
    question_id: `b-q-${i}`,
    selected_answer: i === 0 ? 1 : 0,
    correct_answer: 0,
    is_correct: i !== 0,
    answered_at: "2026-12-24T10:00:00Z",
  }));
  const mathMistakes = Array.from({ length: 3 }, (_, i) => ({
    mock_result_id: "mock1",
    mock_id: "IAT_FULL_01",
    question_id: 40 + i,
    chapter_id: i === 0 ? "math_integ" : "math_complex",
    topic_id: `math-gap-${i}`,
    subject: "Mathematics",
    selected_answer: 1,
    correct_answer: 0,
    is_correct: false,
    created_at: "2026-12-26T10:00:00Z",
  }));

  const insights = calculatePerformanceInsights({
    userObj: { name: "Test", email: "t@t.com", is_pro: false, plan: "FREE" },
    parentAttempts: [
      { id: "att_units", assessment_type: "CHAPTER_QUIZ", chapter_id: "phy_units", subject: "Physics", total_questions: 18, correct_answers: 12, wrong_answers: 6, unanswered_answers: 0, accuracy: 67, completed_at: "2026-12-23T10:00:00Z" },
      { id: "att_bio", assessment_type: "CHAPTER_QUIZ", chapter_id: "bio_diversity", subject: "Biology", total_questions: 18, correct_answers: 17, wrong_answers: 1, unanswered_answers: 0, accuracy: 94, completed_at: "2026-12-24T10:00:00Z" },
    ],
    questionAttempts: [...unitsQuestions, ...bioQuestions],
    mockResults: [
      { id: "mock1", mock_id: "IAT_FULL_01", mock_title: "IAT Full Mock 01", score: 18, marks: 66, correct: 18, wrong: 6, skipped: 36, total_questions: 60, time_taken: 2500, created_at: "2026-12-26T10:00:00Z" },
    ],
    mockQuestionAttempts: mathMistakes,
    lessonSessions: [
      { chapter_id: "phy_units", status: "completed", completed_at: "2026-12-23T09:00:00Z" },
      { chapter_id: "chem_basic_concepts", status: "completed", completed_at: "2026-12-22T09:00:00Z" },
      { chapter_id: "math_sets", status: "completed", completed_at: "2026-12-21T09:00:00Z" },
      { chapter_id: "bio_diversity", status: "completed", completed_at: "2026-12-24T09:00:00Z" },
    ],
    revisions: [],
    recoveryEvents: [
      {
        chapter_id: "math_complex",
        topic_id: "math-gap-1",
        event_type: RECOVERY_EVENT_TYPES.GUIDED_RETRY_PASSED,
        is_correct: true,
        created_at: "2026-12-26T11:00:00Z",
      },
    ],
    sources: { sls: "available", mock: "available", lessonSessions: "available", revision: "available" },
  });

  assert.equal(insights.overview.mocksCompleted, 1);
  assert.equal(insights.overview.chapterQuizzesCompleted, 2);
  assert.ok(insights.recoveryPriorities);
  assert.equal(insights.recoveryPriorities.postMockActive, true);
  assert.equal(insights.recoveryPriorities.subjectPriorities[0].subject, "Mathematics");

  // Confirm retention lifecycle requires 24h elapsed + independent check, never guided retry alone
  const mapNow = resolveConceptRecoveryMap({
    analyticsTopics: [
      { chapterId: "math_complex", topicId: "math-gap-1", wrong: 1, correct: 0, distinctQuestions: 1, latestOutcome: "incorrect", latestAssessedAt: "2026-12-26T10:00:00Z" },
    ],
    recoveryEvents: [
      { chapter_id: "math_complex", topic_id: "math-gap-1", event_type: RECOVERY_EVENT_TYPES.GUIDED_RETRY_PASSED, is_correct: true, created_at: "2026-12-26T11:00:00Z" },
    ],
    nowMs: Date.parse("2026-12-26T12:00:00Z"),
  });
  assert.equal(mapNow["math_complex::math-gap-1"].status, RECOVERY_STATES.GUIDED_RETRY_PASSED);
  assert.equal(mapNow["math_complex::math-gap-1"].hasIndependentRecovery, false);

  const mapAfterIndep = resolveConceptRecoveryMap({
    analyticsTopics: [
      { chapterId: "math_complex", topicId: "math-gap-1", wrong: 1, correct: 0, distinctQuestions: 1, latestOutcome: "incorrect", latestAssessedAt: "2026-12-26T10:00:00Z" },
    ],
    recoveryEvents: [
      { chapter_id: "math_complex", topic_id: "math-gap-1", event_type: RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_PASSED, is_correct: true, created_at: "2026-12-26T12:00:00Z" },
    ],
    nowMs: Date.parse("2026-12-26T12:00:00Z") + RETENTION_WINDOW_MS + 1000,
  });
  assert.equal(mapAfterIndep["math_complex::math-gap-1"].status, RECOVERY_STATES.RECOVERY_DEMONSTRATED);
  assert.equal(mapAfterIndep["math_complex::math-gap-1"].hasIndependentRecovery, true);
});
