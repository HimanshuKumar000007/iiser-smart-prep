const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const Module = require("node:module");
const express = require("express");
const jwt = require("jsonwebtoken");

const {
  RECOVERY_STATES,
  RECOVERY_EVENT_TYPES,
  UNAVAILABLE_RECOVERY_MESSAGE,
  findIndependentRecoveryQuestion,
  selectIndependentRecoveryCandidate,
  resolveConceptRecoveryMap,
  loadFreeAndPracticeBanks,
} = require("../services/recoveryLifecycleService");
const { resolveCanonicalConcept } = require("../services/conceptRegistry");
const { buildRecoveryIntelligence } = require("../services/recoveryPrioritisationEngine");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");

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
      select() { return chain; },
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
        rows = [...rows].sort((a, b) =>
          (a?.[col] ?? "") > (b?.[col] ?? "") ? (asc ? 1 : -1) : (a?.[col] ?? "") < (b?.[col] ?? "") ? (asc ? -1 : 1) : 0
        );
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
        return Promise.resolve({ data: rows, error: null }).then(resolve, reject);
      },
    };
    return chain;
  }

  return {
    tables,
    from: (table) => makeQuery(table),
  };
}

async function withServer(db, usersByRole, fn) {
  const secret = "test-phase93-secret";
  const prev = {
    JWT_SECRET: process.env.JWT_SECRET,
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
  };
  process.env.JWT_SECRET = secret;
  process.env.SUPABASE_URL = "http://localhost:54321";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-key";
  process.env.RAZORPAY_KEY_ID = "rzp_test_key";
  process.env.RAZORPAY_KEY_SECRET = "rzp_test_secret";

  const origListen = express.application.listen;
  let capturedApp = null;
  express.application.listen = function (...args) {
    capturedApp = this;
    const cb = args.find((a) => typeof a === "function");
    if (cb) cb();
    return { close: () => {}, address: () => ({ port: 0 }) };
  };

  const prevLoad = Module._load;
  Module._load = function (request) {
    if (request === "@supabase/supabase-js") return { createClient: () => db };
    if (request === "razorpay") return function RazorpayMock() {};
    if (request === "resend") return { Resend: function ResendMock() { return {}; } };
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

test("Phase 9.3: Strict concept matching fixes all five reported concepts and eliminates chapter fallbacks", async () => {
  const banks = loadFreeAndPracticeBanks();
  const userFree = { id: "user-93-free", email: "free93@iiser.test", name: "QA Student", plan: "FREE", is_pro: false };
  const userOther = { id: "user-93-other", email: "other93@iiser.test", name: "Other Student", plan: "FREE", is_pro: false };

  // Seed realistic history: user took Mock 01 (Q5 capacitor, Q27 buffer skipped, Q36 area) & Ch1 quizzes (bio_diversity-q8, phy_units-q2)
  const mockAttempts = [
    { id: "mqa5", user_id: userFree.id, mock_result_id: "m1", mock_id: "IAT_FULL_01", question_id: 5, chapter_id: "phy_potential_cap", topic_id: "capacitor-series-parallel", subject: "Physics", selected_answer: 0, correct_answer: 1, is_correct: false },
    { id: "mqa27", user_id: userFree.id, mock_result_id: "m1", mock_id: "IAT_FULL_01", question_id: 27, chapter_id: "chem_eq", topic_id: "buffer-action-capacity", subject: "Chemistry", selected_answer: -1, correct_answer: 0, is_correct: false },
    { id: "mqa36", user_id: userFree.id, mock_result_id: "m1", mock_id: "IAT_FULL_01", question_id: 36, chapter_id: "math_integ", topic_id: "area-between-curves", subject: "Mathematics", selected_answer: 0, correct_answer: 1, is_correct: false },
  ];
  const quizAttempts = [
    { id: "qa_bio", user_id: userFree.id, quiz_attempt_id: "cq1", chapter_id: "bio_diversity", topic_id: "animal-chordates-notochord", question_id: "bio_diversity-q8", selected_answer: 1, correct_answer: 0, is_correct: false },
    { id: "qa_phy", user_id: userFree.id, quiz_attempt_id: "cq2", chapter_id: "phy_units", topic_id: "significant-figures-counting", question_id: "phy_units-q2", selected_answer: 1, correct_answer: 0, is_correct: false },
  ];

  const db = createStubDb({
    users: [userFree, userOther],
    mock_results: [
      { id: "m1", user_id: userFree.id, mock_id: "IAT_FULL_01", mock_title: "IAT Full Mock 01", score: 18, marks: 66, correct: 18, wrong: 6, skipped: 36, total_questions: 60, time_taken: 2000, created_at: "2026-12-26T10:00:00Z" },
    ],
    mock_question_attempts: mockAttempts,
    chapter_quiz_attempts: [
      { id: "cq1", user_id: userFree.id, chapter_id: "bio_diversity", subject: "Biology", total_questions: 18, correct_answers: 17, wrong_answers: 1, accuracy: 94, completed_at: "2026-12-24T10:00:00Z" },
      { id: "cq2", user_id: userFree.id, chapter_id: "phy_units", subject: "Physics", total_questions: 18, correct_answers: 12, wrong_answers: 6, accuracy: 67, completed_at: "2026-12-23T10:00:00Z" },
    ],
    question_attempts: quizAttempts,
  });

  await withServer(db, {}, async ({ baseUrl, sign }) => {
    const tokenFree = sign(userFree);
    const tokenOther = sign(userOther);

    const targets = [
      {
        name: "Notochord verification",
        chapterId: "bio_diversity",
        topicId: "animal-chordates-notochord",
        expectedRe: /notochord|urochordat|cephalochordat/i,
        forbiddenId: "bio_diversity-q8",
        rejectRe: /species to kingdom|taxonom/i,
      },
      {
        name: "Capacitor verification",
        chapterId: "phy_potential_cap",
        topicId: "capacitor-series-parallel",
        expectedRe: /capacitor.*(series|parallel)|series branch|wheatstone|equivalent capacitance/i,
        forbiddenId: "iat_full_01::5",
        rejectRe: /dipole potential/i,
      },
      {
        name: "Area Between Curves verification",
        chapterId: "math_integ",
        topicId: "area-between-curves",
        expectedRe: /area|enclosed|bounded/i,
        forbiddenId: "iat_full_01::36",
        rejectRe: /indefinite integral|antiderivative/i,
      },
      {
        name: "Significant figures verification",
        chapterId: "phy_units",
        topicId: "significant-figures-counting",
        expectedRe: /significant[\s-]figure/i,
        forbiddenId: "phy_units-q2",
        rejectRe: /not a base quantity|SI base/i,
      },
      {
        name: "Buffer Capacity verification",
        chapterId: "chem_eq",
        topicId: "buffer-action-capacity",
        expectedRe: /buffer capacity|buffers/i,
        forbiddenId: "iat_full_01::27",
        rejectRe: /H₂O\(s\)\s*⇌\s*H₂O\(l\)/i,
      },
    ];

    const issuedTokens = {};
    for (const t of targets) {
      const url = `${baseUrl}/api/recovery/independent-question?chapterId=${encodeURIComponent(t.chapterId)}&topicId=${encodeURIComponent(t.topicId)}&excludeQuestionIds=${encodeURIComponent(t.forbiddenId)}`;
      const res = await fetch(url, { headers: { Authorization: `Bearer ${tokenFree}` } });
      assert.equal(res.status, 200, t.name);
      const body = await res.json();
      assert.equal(body.available, true, `${t.name} must be available`);
      assert.ok(body.verificationToken, `${t.name} must return verificationToken`);
      assert.equal(body.question.matchScope, "exact_concept", `${t.name} must be exact_concept`);
      assert.equal(body.question.correctAnswer, undefined, "Never leak correctAnswer in question payload");
      assert.notEqual(body.question.id, t.forbiddenId, `${t.name} must exclude original failed/skipped question`);
      assert.match(body.question.question, t.expectedRe, `${t.name} must match concept stem`);
      assert.doesNotMatch(body.question.question, t.rejectRe, `${t.name} must not fall back to mismatched chapter Q`);
      issuedTokens[t.topicId] = body;
    }

    // 6. No eligible question -> shows Verification question unavailable (NO chapter fallback!)
    const unavailRes = await fetch(
      `${baseUrl}/api/recovery/independent-question?chapterId=bio_diversity&topicId=metagenesis-obelia-lifecycle`,
      { headers: { Authorization: `Bearer ${tokenFree}` } }
    );
    assert.equal(unavailRes.status, 200);
    const unavailJson = await unavailRes.json();
    assert.equal(unavailJson.available, false);
    assert.equal(unavailJson.question, undefined);
    assert.equal(unavailJson.message, UNAVAILABLE_RECOVERY_MESSAGE);

    // Generic topic or missing topic must NEVER match chapter practice as verification
    const genericRes = await fetch(
      `${baseUrl}/api/recovery/independent-question?chapterId=phy_units&topicId=general`,
      { headers: { Authorization: `Bearer ${tokenFree}` } }
    );
    const genericJson = await genericRes.json();
    assert.equal(genericJson.available, false);

    // 7. Incorrect concept submission -> Rejected by backend (leaves weakness untouched)
    const capIssued = issuedTokens["capacitor-series-parallel"];
    const wrongConceptRes = await fetch(`${baseUrl}/api/recovery/independent-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenFree}` },
      body: JSON.stringify({
        questionId: capIssued.question.id,
        chapterId: "phy_units",
        topicId: "significant-figures-counting",
        selectedAnswer: 0,
        verificationToken: capIssued.verificationToken,
      }),
    });
    assert.equal(wrongConceptRes.status, 422);
    const wrongConceptBody = await wrongConceptRes.json();
    assert.equal(wrongConceptBody.code, "CONCEPT_MISMATCH");
    assert.equal(db.tables.student_concept_recovery_events.length, 0);

    // Submitting unissued mismatched question without matching concept is rejected
    const bogusSubmitRes = await fetch(`${baseUrl}/api/recovery/independent-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenFree}` },
      body: JSON.stringify({
        questionId: "qm_phy_units_01_q01",
        chapterId: "phy_units",
        topicId: "significant-figures-counting",
        selectedAnswer: 0,
      }),
    });
    assert.equal(bogusSubmitRes.status, 422);
    assert.equal(db.tables.student_concept_recovery_events.length, 0);

    // 14. Cross-user isolation: User B cannot submit User A's verificationToken!
    const crossUserRes = await fetch(`${baseUrl}/api/recovery/independent-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenOther}` },
      body: JSON.stringify({
        questionId: capIssued.question.id,
        chapterId: "phy_potential_cap",
        topicId: "capacitor-series-parallel",
        selectedAnswer: 0,
        verificationToken: capIssued.verificationToken,
      }),
    });
    assert.equal(crossUserRes.status, 403);
    const crossUserBody = await crossUserRes.json();
    assert.equal(crossUserBody.code, "SESSION_USER_MISMATCH");

    // 8. Correct independent answer -> Records valid concept-specific evidence & persists RETENTION_PENDING
    const notochordIssued = issuedTokens["animal-chordates-notochord"];
    const rightAnsIdx = banks.questionById.get(notochordIssued.question.id).correct;
    const passRes = await fetch(`${baseUrl}/api/recovery/independent-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenFree}` },
      body: JSON.stringify({
        questionId: notochordIssued.question.id,
        chapterId: "bio_diversity",
        topicId: "animal-chordates-notochord",
        subject: "Biology",
        selectedAnswer: rightAnsIdx,
        verificationToken: notochordIssued.verificationToken,
      }),
    });
    assert.equal(passRes.status, 200);
    const passBody = await passRes.json();
    assert.equal(passBody.isCorrect, true);
    assert.equal(passBody.recoveryStatus, RECOVERY_STATES.RETENTION_PENDING);
    assert.equal(db.tables.student_concept_recovery_events.length, 1);

    // 12. Duplicate submission (even if concurrent/replayed with or without explicit same client idempotencyKey)
    const dupRes = await fetch(`${baseUrl}/api/recovery/independent-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenFree}` },
      body: JSON.stringify({
        questionId: notochordIssued.question.id,
        chapterId: "bio_diversity",
        topicId: "animal-chordates-notochord",
        subject: "Biology",
        selectedAnswer: rightAnsIdx,
        verificationToken: notochordIssued.verificationToken,
        idempotencyKey: "client_random_retry_999",
      }),
    });
    assert.equal(dupRes.status, 200);
    const dupBody = await dupRes.json();
    assert.equal(dupBody.duplicate, true);
    assert.equal(db.tables.student_concept_recovery_events.length, 1, "Duplicate session must not insert a 2nd row");

    // 13. Reload persistence + User B isolation check
    const sumFree = await fetch(`${baseUrl}/api/recovery/summary`, { headers: { Authorization: `Bearer ${tokenFree}` } });
    const sumFreeJson = await sumFree.json();
    assert.equal(sumFreeJson.recoveryLifecycle["bio_diversity::animal-chordates-notochord"].status, RECOVERY_STATES.RETENTION_PENDING);
    assert.equal(sumFreeJson.recoveryLifecycle["bio_diversity::animal-chordates-notochord"].hasIndependentRecovery, true);

    const sumOther = await fetch(`${baseUrl}/api/recovery/summary`, { headers: { Authorization: `Bearer ${tokenOther}` } });
    const sumOtherJson = await sumOther.json();
    assert.equal(sumOtherJson.eventsCount, 0);

    // 11. Previously answered verification question is EXCLUDED if requesting Notochord again!
    const nextNotoRes = await fetch(
      `${baseUrl}/api/recovery/independent-question?chapterId=bio_diversity&topicId=animal-chordates-notochord`,
      { headers: { Authorization: `Bearer ${tokenFree}` } }
    );
    const nextNotoJson = await nextNotoRes.json();
    if (nextNotoJson.available) {
      assert.notEqual(nextNotoJson.question.id, notochordIssued.question.id);
    }

    // 9. Incorrect independent answer -> Weakness remains active
    const sigIssued = issuedTokens["significant-figures-counting"];
    const sigCorrect = banks.questionById.get(sigIssued.question.id).correct;
    const sigWrongIdx = (sigCorrect + 1) % 4;
    const failRes = await fetch(`${baseUrl}/api/recovery/independent-check`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenFree}` },
      body: JSON.stringify({
        questionId: sigIssued.question.id,
        chapterId: "phy_units",
        topicId: "significant-figures-counting",
        subject: "Physics",
        selectedAnswer: sigWrongIdx,
        verificationToken: sigIssued.verificationToken,
      }),
    });
    assert.equal(failRes.status, 200);
    const failBody = await failRes.json();
    assert.equal(failBody.isCorrect, false);
    assert.notEqual(failBody.recoveryStatus, RECOVERY_STATES.RECOVERY_DEMONSTRATED);
    assert.notEqual(failBody.recoveryStatus, RECOVERY_STATES.RETENTION_PENDING);

    // 16. Historical assessments remain untouched
    assert.equal(db.tables.mock_results[0].marks, 66);
    assert.equal(db.tables.mock_results[0].skipped, 36);
    assert.equal(db.tables.mock_question_attempts[0].is_correct, false);
  });
});

test("Phase 9.3: Duplicate disguised questions and already-taken full mock papers are excluded", () => {
  // iat_full_01 Q32 and iat_full_38 Q38 share the exact same limit-of-riemann-sum stem
  // Even for a Pro student, excluding iat_full_01::32 must also block iat_full_38::38 via stem fingerprint!
  const sel = selectIndependentRecoveryCandidate({
    chapterId: "math_integ",
    topicId: "limit-of-sum-integration",
    excludeQuestionIds: ["iat_full_01::32"],
    isPro: true,
  });
  if (sel.available && sel.question) {
    assert.notEqual(sel.question.id, "iat_full_38::38");
  }

  // Also test equivalent concept resolution (math_integ::area-parabola-line-intersection <-> area-between-curves)
  const canonA = resolveCanonicalConcept("math_integ", "area-parabola-line-intersection");
  const canonB = resolveCanonicalConcept("math_integ", "area-between-curves");
  assert.equal(canonA.canonicalKey, canonB.canonicalKey);

  // Verify no Pro bypass via independent-question when only Pro candidate exists
  const proOnlyTopic = selectIndependentRecoveryCandidate({
    chapterId: "chem_eq",
    topicId: "buffer-ph-henderson",
    excludeQuestionIds: ["iat_full_01::26"],
    isPro: false,
  });
  assert.equal(proOnlyTopic.available, false);
  assert.equal(proOnlyTopic.reason, "PRO_REQUIRED");

  const proAllowed = selectIndependentRecoveryCandidate({
    chapterId: "chem_eq",
    topicId: "buffer-ph-henderson",
    excludeQuestionIds: ["iat_full_01::26"],
    isPro: true,
  });
  assert.equal(proAllowed.available, true);
  assert.equal(proAllowed.question.matchScope, "exact_concept");
});

test("Phase 9.3: Guided retry never auto-clears weakness and coverage gaps preserve 36 skipped while tracking Buffer Capacity independently", () => {
  const skippedTopics = [
    { chapterId: "chem_eq", topicId: "buffer-action-capacity", skippedCount: 1, sourceTypes: ["full_mock"] },
    { chapterId: "chem_eq", topicId: "buffer-solution-ph", skippedCount: 1, sourceTypes: ["full_mock"] },
    { chapterId: "chem_eq", topicId: "titration-indicator-selection", skippedCount: 1, sourceTypes: ["full_mock"] },
    { chapterId: "phy_electrostatics", topicId: "electric-dipole-field", skippedCount: 33, sourceTypes: ["full_mock"] },
  ];

  // After guided retry ONLY on phy_units::significant-figures-counting -> stays GUIDED_RETRY_PASSED (not cleared)
  const mapGuided = resolveConceptRecoveryMap({
    analyticsTopics: [
      { chapterId: "phy_units", topicId: "significant-figures-counting", wrong: 1, correct: 0, distinctQuestions: 1, latestOutcome: "incorrect" },
    ],
    recoveryEvents: [
      { chapter_id: "phy_units", topic_id: "significant-figures-counting", event_type: RECOVERY_EVENT_TYPES.GUIDED_RETRY_PASSED, is_correct: true, created_at: "2026-12-26T10:00:00Z" },
    ],
  });
  assert.equal(mapGuided["phy_units::significant-figures-counting"].status, RECOVERY_STATES.GUIDED_RETRY_PASSED);
  assert.equal(mapGuided["phy_units::significant-figures-counting"].hasIndependentRecovery, false);

  // After independent check passes ONLY for buffer-action-capacity:
  const mapIndep = resolveConceptRecoveryMap({
    skippedTopics,
    recoveryEvents: [
      { chapter_id: "chem_eq", topic_id: "buffer-action-capacity", event_type: RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_PASSED, is_correct: true, created_at: "2026-12-26T11:00:00Z" },
    ],
  });
  assert.equal(mapIndep["chem_eq::buffer-action-capacity"].status, RECOVERY_STATES.RETENTION_PENDING);
  assert.equal(mapIndep["chem_eq::buffer-solution-ph"].status, RECOVERY_STATES.UNASSESSED);
  assert.equal(mapIndep["chem_eq::titration-indicator-selection"].status, RECOVERY_STATES.UNASSESSED);

  const intel = buildRecoveryIntelligence({
    skippedTopics,
    recoveryMap: mapIndep,
    latestMock: { id: "m1", title: "IAT Full Mock 01", accuracy: 75, coverage: 40 },
    isPro: false,
  });
  // Total historical skipped count stays 36 while pendingSkippedTopics drops cleanly and subsequentlyAssessedTopics increments!
  assert.equal(intel.coverageGaps.totalSkippedQuestions, 36);
  assert.equal(intel.coverageGaps.subsequentlyAssessedTopics, 1);
  assert.equal(intel.coverageGaps.pendingSkippedTopics, 3);
});

test("Phase 9.3: Baseline mastery regression invariant (recovery events leave mastery, quiz/lesson counts, mock score 66/240, 75%, 40%, 36 skipped unchanged)", () => {
  // Confirm controlled regression baseline stays identical with vs without Phase 9.3 recovery events
  const unitsQs = Array.from({ length: 18 }, (_, i) => ({
    quiz_attempt_id: "att_units",
    chapter_id: "phy_units",
    topic_id: i === 1 ? "significant-figures-counting" : `u-top-${i % 4}`,
    question_id: `u-q-${i}`,
    selected_answer: i < 12 ? 0 : 1,
    correct_answer: 0,
    is_correct: i < 12,
    answered_at: "2026-12-23T10:00:00Z",
  }));
  const baseParams = {
    userObj: { name: "Baseline", email: "b@iiser.test", is_pro: false, plan: "FREE" },
    parentAttempts: [
      { id: "att_units", assessment_type: "CHAPTER_QUIZ", chapter_id: "phy_units", subject: "Physics", total_questions: 18, correct_answers: 12, wrong_answers: 6, unanswered_answers: 0, accuracy: 67, completed_at: "2026-12-23T10:00:00Z" },
    ],
    questionAttempts: unitsQs,
    mockResults: [
      { id: "mock1", mock_id: "IAT_FULL_01", mock_title: "IAT Full Mock 01", score: 18, marks: 66, correct: 18, wrong: 6, skipped: 36, total_questions: 60, time_taken: 2500, created_at: "2026-12-26T10:00:00Z" },
    ],
    mockQuestionAttempts: [
      ...Array.from({ length: 18 }, (_, i) => ({ mock_result_id: "mock1", mock_id: "IAT_FULL_01", question_id: i + 1, chapter_id: "phy_units", topic_id: `m-c-${i}`, subject: "Physics", selected_answer: 0, correct_answer: 0, is_correct: true })),
      ...Array.from({ length: 6 }, (_, i) => ({ mock_result_id: "mock1", mock_id: "IAT_FULL_01", question_id: 20 + i, chapter_id: "math_integ", topic_id: "area-between-curves", subject: "Mathematics", selected_answer: 1, correct_answer: 0, is_correct: false })),
      ...Array.from({ length: 36 }, (_, i) => ({ mock_result_id: "mock1", mock_id: "IAT_FULL_01", question_id: 25 + i, chapter_id: "chem_eq", topic_id: `skip-${i}`, subject: "Chemistry", selected_answer: -1, correct_answer: 0, is_correct: false })),
    ],
    lessonSessions: [
      { chapter_id: "phy_units", status: "completed" },
      { chapter_id: "chem_basic_concepts", status: "completed" },
      { chapter_id: "math_sets", status: "completed" },
      { chapter_id: "bio_diversity", status: "completed" },
    ],
    sources: { sls: "available", mock: "available", lessonSessions: "available", revision: "available" },
  };
  const baseline = calculatePerformanceInsights({ ...baseParams, recoveryEvents: [] });
  const insights = calculatePerformanceInsights({
    ...baseParams,
    recoveryEvents: [
      {
        chapter_id: "phy_units",
        topic_id: "significant-figures-counting",
        event_type: RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_PASSED,
        is_correct: true,
        created_at: "2026-12-26T12:00:00Z",
      },
    ],
  });

  assert.equal(insights.overview.mocksCompleted, 1);
  assert.equal(insights.overview.chapterQuizzesCompleted, 1);
  assert.equal(insights.latestMock.marks, 66);
  assert.equal(insights.latestMock.skipped, 36);
  assert.equal(insights.readiness.breakdown.attemptedAccuracy, 75);
  assert.equal(insights.readiness.breakdown.questionCoverage, 40);
  assert.equal(insights.weakTopics[0].masteryScore, baseline.weakTopics[0].masteryScore);
});
