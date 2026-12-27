const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

process.env.SUPABASE_URL = process.env.SUPABASE_URL || "http://127.0.0.1:54321";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub-service-role-key";
process.env.JWT_SECRET = process.env.JWT_SECRET || "phase119-test-jwt-secret-key";
process.env.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_phase119";
process.env.RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "rzp_secret_phase119";
process.env.RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET || "rzp_webhook_secret_phase119";

const {
  hashPasswordResetToken,
  resolveEntitlementSnapshot,
} = require("../services/authSecurityService");
const { calculatePerformanceInsights } = require("../services/performanceInsightsService");
const { gradeChapterQuizQuestions } = require("../services/chapterQuizGrader");
const { resolveAuthoritativeMockAnswer } = require("../services/mockPaperRegistry");

function signCheckoutHmac(orderId, paymentId, secret = process.env.RAZORPAY_KEY_SECRET) {
  return crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
}

function signWebhookHmac(rawBodyString, secret = process.env.RAZORPAY_WEBHOOK_SECRET) {
  return crypto.createHmac("sha256", secret).update(Buffer.from(rawBodyString, "utf8")).digest("hex");
}

function createPhase119StubDb(seed = {}) {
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
    razorpay_orders: [...(seed.razorpay_orders || [])],
    razorpay_webhook_events: [...(seed.razorpay_webhook_events || [])],
    user_feedback: [...(seed.user_feedback || [])],
  };

  function makeQuery(table) {
    if (!tables[table]) tables[table] = [];
    const state = {
      filters: [],
      limit: null,
      orderCol: null,
      orderAsc: true,
      action: "select",
      payload: null,
      upsertOpts: null,
    };

    const exec = async () => {
      if (state.action === "insert") {
        const incoming = Array.isArray(state.payload) ? state.payload : [state.payload];
        const inserted = [];
        for (const rawRow of incoming) {
          if (table === "payments" && rawRow.razorpay_payment_id) {
            const dup = tables.payments.find((p) => p.razorpay_payment_id === rawRow.razorpay_payment_id);
            if (dup) {
              if (state.upsertOpts?.ignoreDuplicates) continue;
              return { data: null, error: { code: "23505", message: "duplicate key value violates unique constraint payments_razorpay_payment_id_key" } };
            }
          }
          if (table === "razorpay_webhook_events" && rawRow.event_id) {
            const dup = tables.razorpay_webhook_events.find((e) => e.event_id === rawRow.event_id);
            if (dup) {
              return { data: null, error: { code: "23505", message: "duplicate key value violates unique constraint razorpay_webhook_events_pkey" } };
            }
          }
          const row = { id: rawRow.id || crypto.randomUUID(), created_at: rawRow.created_at || new Date().toISOString(), ...rawRow };
          tables[table].push(row);
          inserted.push(row);
        }
        return { data: inserted, error: null };
      }

      if (state.action === "update") {
        const updated = [];
        for (const row of tables[table]) {
          if (state.filters.every((f) => f(row))) {
            Object.assign(row, state.payload);
            updated.push(row);
          }
        }
        return { data: updated, error: null };
      }

      let out = tables[table].filter((r) => state.filters.every((f) => f(r)));
      if (state.orderCol) {
        out = [...out].sort((a, b) => {
          const av = a[state.orderCol] ?? "";
          const bv = b[state.orderCol] ?? "";
          return state.orderAsc
            ? String(av).localeCompare(String(bv))
            : String(bv).localeCompare(String(av));
        });
      }
      if (state.limit !== null) out = out.slice(0, state.limit);
      return { data: out, error: null };
    };

    const builder = {
      select() { return builder; },
      insert(rows) { state.action = "insert"; state.payload = rows; return builder; },
      upsert(rows, opts) { state.action = "insert"; state.payload = rows; state.upsertOpts = opts || null; return builder; },
      update(fields) { state.action = "update"; state.payload = fields; return builder; },
      eq(col, val) { state.filters.push((r) => String(r?.[col]) === String(val)); return builder; },
      in(col, vals) {
        const set = new Set((vals || []).map((v) => String(v)));
        state.filters.push((r) => set.has(String(r?.[col])));
        return builder;
      },
      gte(col, val) { state.filters.push((r) => String(r?.[col] || "") >= String(val)); return builder; },
      lte(col, val) { state.filters.push((r) => String(r?.[col] || "") <= String(val)); return builder; },
      order(col, opts) { state.orderCol = col; state.orderAsc = opts?.ascending !== false; return builder; },
      limit(n) { state.limit = n; return builder; },
      single() {
        return exec().then((res) => {
          if (res.error) return { data: null, error: res.error };
          if (!res.data?.length) return { data: null, error: { code: "PGRST116", message: "No row" } };
          return { data: res.data[0], error: null };
        });
      },
      maybeSingle() {
        return exec().then((res) => {
          if (res.error) return { data: null, error: res.error };
          return { data: res.data?.[0] || null, error: null };
        });
      },
      then(resolve, reject) {
        return exec().then(resolve, reject);
      },
    };
    return builder;
  }

  return {
    tables,
    createClient: () => ({ from: (table) => makeQuery(table) }),
  };
}

function loadServerHarness(stub, { razorpayState = {}, sentEmails = [], prevAdminSecret } = {}) {
  const targetFiles = [
    require.resolve("../server"),
    require.resolve("../services/mockHistory"),
    require.resolve("../routes/quickMocks"),
    require.resolve("../routes/admin"),
    require.resolve("../routes/leaderboard"),
    require.resolve("../ai_insights"),
    require.resolve("../services/authMetricsService"),
    require.resolve("../services/catalogueStatsService"),
    require.resolve("../services/paymentLifecycleService"),
    require.resolve("../services/authSecurityService"),
  ];
  for (const f of targetFiles) delete require.cache[f];

  const ordersMap = razorpayState.orders || new Map();
  const paymentsMap = razorpayState.payments || new Map();
  let orderCounter = 100;

  class StubRazorpay {
    constructor() {
      this.orders = {
        create: async (opts) => {
          orderCounter += 1;
          const order = {
            id: `order_stub_${orderCounter}`,
            amount: opts.amount,
            currency: opts.currency,
            receipt: opts.receipt,
            notes: opts.notes || {},
            status: "created",
          };
          ordersMap.set(order.id, order);
          return order;
        },
        fetch: async (orderId) => {
          if (razorpayState.failOrderFetch) throw new Error("Razorpay upstream timeout");
          const found = ordersMap.get(orderId);
          if (!found) throw new Error(`Order ${orderId} not found`);
          return found;
        },
      };
      this.payments = {
        fetch: async (paymentId) => {
          if (razorpayState.failPaymentFetch) throw new Error("Razorpay upstream timeout");
          const found = paymentsMap.get(paymentId);
          if (!found) throw new Error(`Payment ${paymentId} not found`);
          return found;
        },
      };
    }
  }

  class StubResend {
    constructor() {
      this.emails = {
        send: async (msg) => {
          sentEmails.push(msg);
          return { data: { id: `email_${sentEmails.length}` }, error: null };
        },
      };
    }
  }

  process.env.RESEND_API_KEY = process.env.RESEND_API_KEY || "re_stub_phase119";
  let capturedServer = null;
  const origListen = express.application.listen;
  const prevPort = process.env.PORT;
  process.env.PORT = "0";
  express.application.listen = function () {
    capturedServer = origListen.call(this, 0, "127.0.0.1");
    return capturedServer;
  };

  const originalLoad = Module._load;
  Module._load = function (request) {
    if (request === "@supabase/supabase-js") return { createClient: stub.createClient };
    if (request === "razorpay") return StubRazorpay;
    if (request === "resend") return { Resend: StubResend };
    return originalLoad.apply(this, arguments);
  };

  try {
    require("../server");
    return {
      server: capturedServer,
      ordersMap,
      paymentsMap,
      cleanup: () => {
        express.application.listen = origListen;
        if (prevPort === undefined) delete process.env.PORT;
        else process.env.PORT = prevPort;
        if (prevAdminSecret === undefined) delete process.env.ADMIN_SECRET;
        else process.env.ADMIN_SECRET = prevAdminSecret;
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

test("Section 1 & 9: Hardening migration enables strict RLS & frontend has zero leaked backend secrets", () => {
  const migrationPath = path.join(__dirname, "../scripts/migrate_phase119_security_hardening.sql");
  const sql = fs.readFileSync(migrationPath, "utf8");

  assert.match(sql, /ALTER TABLE (?:IF EXISTS )?public\.mock_reconciliation_audit_log ENABLE ROW LEVEL SECURITY;/);
  assert.match(sql, /ALTER TABLE (?:IF EXISTS )?public\.student_concept_recovery_events ENABLE ROW LEVEL SECURITY;/);
  assert.match(sql, /ALTER TABLE public\.razorpay_orders ENABLE ROW LEVEL SECURITY;/);
  assert.match(sql, /ALTER TABLE public\.razorpay_webhook_events ENABLE ROW LEVEL SECURITY;/);
  assert.match(sql, /REVOKE ALL ON TABLE\s+public\.mock_reconciliation_audit_log\s+FROM PUBLIC, anon, authenticated;/);
  assert.match(sql, /REVOKE ALL ON TABLE[\s\S]+public\.mock_results[\s\S]+FROM PUBLIC, anon, authenticated;/);
  assert.match(sql, /DROP POLICY IF EXISTS "Users can insert their own results" ON public\.mock_results;/);
  assert.match(sql, /DROP POLICY IF EXISTS "Users can insert\/update their own stats" ON public\.user_stats;/);
  assert.doesNotMatch(sql, /TO\s+(?:authenticated|anon|public)[\s\S]{0,120}USING\s*\(\s*true\s*\)/i, "No permissive USING (true) policies permitted for non-service roles");

  // Verify frontend source and static assets contain zero backend secrets
  const secretPatterns = [
    /SUPABASE_SERVICE_ROLE_KEY/,
    /RAZORPAY_KEY_SECRET/,
    /RAZORPAY_WEBHOOK_SECRET/,
    /ADMIN_SECRET/,
    /nvapi-[A-Za-z0-9_-]{10,}/,
    /sbp_[a-f0-9]{20,}/,
  ];
  const checkFiles = [
    path.join(__dirname, "../../frontend/pay.html"),
    path.join(__dirname, "../../frontend/payment.js"),
    path.join(__dirname, "../../frontend/mock_test/result.html"),
    path.join(__dirname, "../../frontend/index.html"),
  ];
  for (const filePath of checkFiles) {
    const content = fs.readFileSync(filePath, "utf8");
    for (const pat of secretPatterns) {
      assert.equal(pat.test(content), false, `Secret pattern ${pat} found in ${filePath}`);
    }
  }
  assert.doesNotMatch(
    fs.readFileSync(path.join(__dirname, "../../frontend/mock_test/result.html"), "utf8"),
    /\/api\/save-result/,
    "Mock result page must not call disabled client-scoring /api/save-result"
  );
});

test("Section 2: Server answer key bundle grades mocks strictly even without frontend mockTests directory", async () => {
  const realKeyBundle = require("../data/mockPapersAnswerKey.json");
  assert.ok(realKeyBundle.paperCount >= 45, "Expected all 45 mock papers synced");
  assert.equal(realKeyBundle.papers.IAT_FULL_01.questions["4"].correct, 3, "IAT_FULL_01 Q4 authoritative answer must be 3");

  // Resolve answer using server answer keys ONLY even when client claims wrong answer key is right
  const gradedQ4 = resolveAuthoritativeMockAnswer("IAT_FULL_01", {
    questionId: 4,
    selectedAnswer: 3,
    correctAnswer: 1, // Client spoofed key
  });
  assert.equal(gradedQ4.correctAnswer, 3);
  assert.equal(gradedQ4.isCorrect, true);

  // Unknown question ID on a real full mock paper must throw 400
  assert.throws(
    () => resolveAuthoritativeMockAnswer("IAT_FULL_01", { questionId: 9999, selectedAnswer: 0, correctAnswer: 0 }),
    (err) => err && err.status === 400
  );

  // Unknown question ID on an authoritative chapter quiz must throw 400
  assert.throws(
    () => gradeChapterQuizQuestions({
      chapterId: "phy_units",
      questions: [{ question_id: "fabricated_q_999", selectedOption: 0, correctAnswerIndex: 0 }],
    }),
    (err) => err && err.status === 400
  );
});

test("Section 2, 4, 5, 8 Integration: IDOR blocks, admin secret bypass block, reset token hashing, save-result lock & leaderboard PII hygiene", async () => {
  const userA = {
    id: "aaaa1111-1111-4111-8111-111111111111",
    name: "Ananya",
    email: "ananya.secret@example.com",
    password: await bcrypt.hash("AnanyaPass#2027", 4),
    plan: "PRO",
    is_pro: true,
    plan_expiry: "2027-07-16T00:00:00.000Z",
  };
  const userB = {
    id: "bbbb2222-2222-4222-8222-222222222222",
    name: "Bharat",
    email: "bharat.user@example.com",
    password: await bcrypt.hash("BharatPass#2027", 4),
    plan: "FREE",
    is_pro: false,
    plan_expiry: null,
  };
  const expiredPro = {
    id: "cccc3333-3333-4333-8333-333333333333",
    name: "ExpiredPro",
    email: "expired@example.com",
    password: await bcrypt.hash("ExpiredPass#2027", 4),
    plan: "annual",
    is_pro: true,
    plan_expiry: "2025-01-01T00:00:00.000Z",
  };

  const stub = createPhase119StubDb({
    users: [userA, userB, expiredPro],
    user_stats: [
      { user_id: userA.id, best_score: 180, avg_score: 75, total_mocks: 2 },
      { user_id: userB.id, best_score: 90, avg_score: 50, total_mocks: 1 },
    ],
    mock_results: [
      {
        id: "mock-res-a1",
        user_id: userA.id,
        mock_id: "IAT_FULL_01",
        mock_title: "IAT Full Mock 01",
        score: 180,
        marks: 180,
        correct: 45,
        wrong: 0,
        skipped: 15,
        total_questions: 60,
        created_at: new Date().toISOString(),
      },
    ],
    mock_question_attempts: [
      {
        id: "mqa-a1",
        user_id: userA.id,
        mock_result_id: "mock-res-a1",
        mock_id: "IAT_FULL_01",
        question_id: 4,
        chapter_id: "phy_electrostatics",
        topic_id: "electric-field-dipole",
        subject: "Physics",
        selected_answer: 1,
        correct_answer: 3,
        is_correct: false,
      },
    ],
  });

  const sentEmails = [];
  const prevAdminSecret = process.env.ADMIN_SECRET;
  delete process.env.ADMIN_SECRET; // Verify missing ADMIN_SECRET never allows undefined === undefined bypass!

  const { server, cleanup } = loadServerHarness(stub, { sentEmails, prevAdminSecret });
  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const base = `http://127.0.0.1:${server.address().port}`;
    const tokenA = jwt.sign({ id: userA.id, email: userA.email, plan: "PRO" }, process.env.JWT_SECRET, { algorithm: "HS256" });
    const tokenB = jwt.sign({ id: userB.id, email: userB.email, plan: "FREE" }, process.env.JWT_SECRET, { algorithm: "HS256" });
    const tokenExpired = jwt.sign({ id: expiredPro.id, email: expiredPro.email, plan: "PRO" }, process.env.JWT_SECRET, { algorithm: "HS256" });

    // 1. /api/admin/fix-pro with unset ADMIN_SECRET MUST return 403 (undefined === undefined blocked)
    const bypassRes = await fetch(`${base}/api/admin/fix-pro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: userB.email }),
    });
    assert.equal(bypassRes.status, 403);

    // 2. /api/save-result MUST be disabled (403)
    const saveRes = await fetch(`${base}/api/save-result`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({ mock_id: "IAT_FULL_02", score: 240, correct: 60, wrong: 0, skipped: 0 }),
    });
    assert.equal(saveRes.status, 403);

    // 3. Cross-user IDOR blocks
    for (const pathUrl of [
      `/api/user-progress/${userA.id}`,
      `/api/user-stats/${userA.id}`,
      `/api/subject-performance/${userA.id}`,
      `/api/leaderboard/user-rank/${userA.id}`,
      `/api/mock/attempts/mock-res-a1`,
      `/api/mock/results/mock-res-a1/analysis`,
    ]) {
      const idorRes = await fetch(`${base}${pathUrl}`, {
        headers: { Authorization: `Bearer ${tokenB}` },
      });
      assert.ok(idorRes.status === 403 || idorRes.status === 404, `Expected 403/404 for ${pathUrl}, got ${idorRes.status}`);
      assert.notEqual(idorRes.status, 200, `IDOR leaked data on ${pathUrl}`);
    }

    // 4. Reusing another student's submissionId in /api/mock/submit blocked (409)
    const hijackAnswers = Array.from({ length: 60 }, (_, idx) => ({
      questionId: idx + 1,
      selectedAnswer: -1,
      correctAnswer: 0,
      timeTakenSeconds: 5,
    }));
    const hijackSubmit = await fetch(`${base}/api/mock/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenB}` },
      body: JSON.stringify({
        mockId: "IAT_FULL_01",
        mockTitle: "IAT Full Mock 01",
        submissionId: "mock-res-a1",
        answers: hijackAnswers,
      }),
    });
    assert.equal(hijackSubmit.status, 409);

    // 5. Guided retry MUST ignore spoofed `isCorrect: true` when wrong selectedAnswer=0 (Q4 key is 3)
    const guidedWrong = await fetch(`${base}/api/recovery/guided-retry`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({
        chapterId: "phy_electrostatics",
        topicId: "electric-field-dipole",
        subject: "Physics",
        sourceAssessmentId: "mock-res-a1",
        sourceQuestionId: "4",
        selectedAnswer: 0,
        isCorrect: true, // Client spoofed!
        idempotencyKey: "guided_spoof_check_1",
      }),
    });
    assert.equal(guidedWrong.status, 200);
    const guidedJson = await guidedWrong.json();
    assert.equal(guidedJson.isCorrect, false, "Server must grade guided retry against server key, ignoring isCorrect spoof");
    assert.equal(guidedJson.recoveryStatus, "NEEDS_REVIEW");

    // 6. Leaderboard returns NO raw email prefix & NO third-party user_id
    const lbRes = await fetch(`${base}/api/leaderboard/all`);
    assert.equal(lbRes.status, 200);
    const lbJson = await lbRes.json();
    assert.equal(lbJson.data.length, 2);
    assert.equal(lbJson.data[0].user_id, undefined, "Leaderboard must not leak raw user_id UUIDs");
    assert.equal(JSON.stringify(lbJson).includes("ananya.secret"), false);

    // 7. /api/check-mock-access allows valid PRO user and blocks expired PRO on paid mock
    const proAccess = await fetch(`${base}/api/check-mock-access`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({ mockId: "IAT_FULL_02" }),
    });
    assert.equal(proAccess.status, 200);
    const expAccess = await fetch(`${base}/api/check-mock-access`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenExpired}` },
      body: JSON.stringify({ mockId: "IAT_FULL_02" }),
    });
    assert.equal(expAccess.status, 403);

    // 8. Alg=none JWT rejected 401
    const unsignedJwt = `${Buffer.from('{"alg":"none","typ":"JWT"}').toString("base64url")}.${Buffer.from(`{"id":"${userB.id}"}`).toString("base64url")}.`;
    const noneRes = await fetch(`${base}/api/check-pro-status`, {
      headers: { Authorization: `Bearer ${unsignedJwt}` },
    });
    assert.equal(noneRes.status, 401);

    // 9. Forgot-password hashes DB reset_token & single-use / min-8 check in /reset-password
    const fpRes = await fetch(`${base}/api/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: userB.email }),
    });
    assert.equal(fpRes.status, 200);
    const mailHtml = sentEmails[sentEmails.length - 1]?.html || "";
    const tokenMatch = mailHtml.match(/token=([a-f0-9]{64})/);
    assert.ok(tokenMatch, "Reset email must carry 64-char raw reset token");
    const rawResetToken = tokenMatch[1];
    assert.equal(userB.reset_token, hashPasswordResetToken(rawResetToken), "DB must store SHA-256 hash, never raw token");
    assert.notEqual(userB.reset_token, rawResetToken);

    // Weak 6-char reset password rejected 400
    const weakReset = await fetch(`${base}/api/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: rawResetToken, newPassword: "123456" }),
    });
    assert.equal(weakReset.status, 400);

    // Submitting DB hash directly instead of raw email token fails (hashed lookup!)
    const hashReplay = await fetch(`${base}/api/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: userB.reset_token, newPassword: "NewStrongPass#2027" }),
    });
    assert.equal(hashReplay.status, 400);

    // Valid reset succeeds once, clears reset_token, then replay fails
    const okReset = await fetch(`${base}/api/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: rawResetToken, newPassword: "NewStrongPass#2027" }),
    });
    assert.equal(okReset.status, 200);
    assert.equal(userB.reset_token, null);

    const replayReset = await fetch(`${base}/api/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: rawResetToken, newPassword: "AnotherStrongPass#2027" }),
    });
    assert.equal(replayReset.status, 400);

    // Rate limit enforcement on /api/forgot-password (8 requests/15m)
    let got429 = false;
    for (let i = 0; i < 10; i++) {
      const rlRes = await fetch(`${base}/api/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: "ratelimit-check@example.com" }),
      });
      if (rlRes.status === 429) {
        got429 = true;
        assert.ok(rlRes.headers.get("retry-after"), "429 must include Retry-After header");
        break;
      }
    }
    assert.equal(got429, true, "Forgot-password endpoint must enforce rate limiting");
  } finally {
    cleanup();
  }
});

test("Section 3 & 4: Razorpay 10-scenario lifecycle (pricing, signatures, amount/order tamper, concurrency, recovery, failures, refunds)", async () => {
  const buyer = {
    id: "dddd4444-4444-4444-8444-444444444444",
    name: "Diya",
    email: "diya@example.com",
    password: await bcrypt.hash("DiyaPass#2027", 4),
    plan: "FREE",
    is_pro: false,
    plan_expiry: null,
    payment_id: null,
  };
  const bystander = {
    id: "eeee5555-5555-4555-8555-555555555555",
    name: "Eshan",
    email: "eshan@example.com",
    password: await bcrypt.hash("EshanPass#2027", 4),
    plan: "annual",
    is_pro: true,
    plan_expiry: "2027-08-01T00:00:00.000Z",
    payment_id: "pay_eshan_unrelated",
    entitlement_source: "paid_razorpay",
  };
  const interruptedUser = {
    id: "ffff6666-6666-4666-8666-666666666666",
    name: "Farhan",
    email: "farhan@example.com",
    password: await bcrypt.hash("FarhanPass#2027", 4),
    plan: "FREE",
    is_pro: false,
    plan_expiry: null,
    payment_id: null,
  };

  const stub = createPhase119StubDb({
    users: [buyer, bystander, interruptedUser],
    payments: [
      // Simulated interrupted activation: payment row exists, user row wasn't updated yet
      {
        id: "payrow-interrupted",
        user_id: interruptedUser.id,
        email: interruptedUser.email,
        razorpay_order_id: "order_interrupted_1",
        razorpay_payment_id: "pay_interrupted_1",
        amount: 59900,
        currency: "INR",
        status: "captured",
        source: "webhook",
      },
    ],
  });

  const ordersMap = new Map([
    ["order_interrupted_1", { id: "order_interrupted_1", amount: 59900, currency: "INR", notes: { user_id: interruptedUser.id, email: interruptedUser.email, planId: "annual" } }],
  ]);
  const paymentsMap = new Map([
    ["pay_interrupted_1", { id: "pay_interrupted_1", order_id: "order_interrupted_1", amount: 59900, currency: "INR", status: "captured" }],
    ["pay_tampered_amt", { id: "pay_tampered_amt", order_id: "order_stub_101", amount: 100, currency: "INR", status: "captured" }],
  ]);

  const { server, cleanup } = loadServerHarness(stub, { razorpayState: { orders: ordersMap, payments: paymentsMap } });
  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const base = `http://127.0.0.1:${server.address().port}`;
    const buyerToken = jwt.sign({ id: buyer.id, email: buyer.email, plan: "FREE" }, process.env.JWT_SECRET, { algorithm: "HS256" });
    const bystanderToken = jwt.sign({ id: bystander.id, email: bystander.email, plan: "PRO" }, process.env.JWT_SECRET, { algorithm: "HS256" });
    const farhanToken = jwt.sign({ id: interruptedUser.id, email: interruptedUser.email, plan: "FREE" }, process.env.JWT_SECRET, { algorithm: "HS256" });

    // Scenario 1: Reject tampered/legacy planId; valid create-order enforces 59900 paise INR
    const badPlanOrder = await fetch(`${base}/api/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${buyerToken}` },
      body: JSON.stringify({ planId: "monthly", amount: 100 }),
    });
    assert.equal(badPlanOrder.status, 400);

    const goodOrderRes = await fetch(`${base}/api/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${buyerToken}` },
      body: JSON.stringify({ planId: "annual", amount: 1 }), // client amount ignored
    });
    assert.equal(goodOrderRes.status, 200);
    const orderJson = await goodOrderRes.json();
    assert.equal(orderJson.amount, 59900);
    assert.equal(orderJson.currency, "INR");
    assert.equal(orderJson.plan_amount_inr, 599);

    const orderId = orderJson.order_id;
    ordersMap.set(orderId, {
      id: orderId,
      amount: 59900,
      currency: "INR",
      notes: { user_id: buyer.id, email: buyer.email, planId: "annual" },
    });

    // Scenario 2 & 3: Bad signature rejected & tampered ₹1 amount rejected
    const badSigVerify = await fetch(`${base}/api/verify-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${buyerToken}` },
      body: JSON.stringify({
        razorpay_order_id: orderId,
        razorpay_payment_id: "pay_real_buyer_1",
        razorpay_signature: "0".repeat(64),
      }),
    });
    assert.equal(badSigVerify.status, 400);

    // Fix order link on pay_tampered_amt and verify server rejects 100 paise even with valid signature
    paymentsMap.get("pay_tampered_amt").order_id = orderId;
    const tamperedVerify = await fetch(`${base}/api/verify-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${buyerToken}` },
      body: JSON.stringify({
        razorpay_order_id: orderId,
        razorpay_payment_id: "pay_tampered_amt",
        razorpay_signature: signCheckoutHmac(orderId, "pay_tampered_amt"),
      }),
    });
    assert.equal(tamperedVerify.status, 400);
    assert.equal(buyer.is_pro, false);

    // Scenario 4: Wrong owner cannot verify buyer's order
    paymentsMap.set("pay_real_buyer_1", {
      id: "pay_real_buyer_1",
      order_id: orderId,
      amount: 59900,
      currency: "INR",
      status: "captured",
      notes: { user_id: buyer.id, email: buyer.email, planId: "annual" },
    });
    const wrongOwnerVerify = await fetch(`${base}/api/verify-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${bystanderToken}` },
      body: JSON.stringify({
        razorpay_order_id: orderId,
        razorpay_payment_id: "pay_real_buyer_1",
        razorpay_signature: signCheckoutHmac(orderId, "pay_real_buyer_1"),
      }),
    });
    assert.equal(wrongOwnerVerify.status, 403);

    // Scenario 5 & 7: Concurrent browser verify + Razorpay webhook -> single payment row, single expiry extension
    const webhookBody = JSON.stringify({
      event: "payment.captured",
      payload: {
        payment: {
          entity: {
            id: "pay_real_buyer_1",
            order_id: orderId,
            amount: 59900,
            currency: "INR",
            status: "captured",
            notes: { user_id: buyer.id, email: buyer.email, planId: "annual" },
          },
        },
      },
    });
    const [verifyRes, hookRes, hookDupRes] = await Promise.all([
      fetch(`${base}/api/verify-payment`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${buyerToken}` },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: "pay_real_buyer_1",
          razorpay_signature: signCheckoutHmac(orderId, "pay_real_buyer_1"),
        }),
      }),
      fetch(`${base}/api/razorpay-webhook`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-razorpay-signature": signWebhookHmac(webhookBody),
          "x-razorpay-event-id": "evt_capture_buyer_1",
        },
        body: webhookBody,
      }),
      fetch(`${base}/api/razorpay-webhook`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-razorpay-signature": signWebhookHmac(webhookBody),
          "x-razorpay-event-id": "evt_capture_buyer_1",
        },
        body: webhookBody,
      }),
    ]);

    assert.equal(verifyRes.status, 200);
    assert.equal(hookRes.status, 200);
    assert.equal(hookDupRes.status, 200);
    assert.equal(buyer.is_pro, true);
    assert.equal(buyer.entitlement_source, "paid_razorpay");
    assert.equal(
      stub.tables.payments.filter((p) => p.razorpay_payment_id === "pay_real_buyer_1").length,
      1,
      "Must persist exactly 1 payment row under concurrency"
    );
    const expiryMs = new Date(buyer.plan_expiry).getTime();
    assert.ok(expiryMs >= new Date("2027-07-15T18:29:59.000Z").getTime(), "Expiry must cover IAT 2027");
    assert.ok(expiryMs < new Date("2028-06-01T00:00:00.000Z").getTime(), "Concurrent webhook must not double-extend expiry");

    // Scenario 8: Interrupted activation recovery heals user without duplicate payment row
    const recoverRes = await fetch(`${base}/api/verify-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${farhanToken}` },
      body: JSON.stringify({
        razorpay_order_id: "order_interrupted_1",
        razorpay_payment_id: "pay_interrupted_1",
        razorpay_signature: signCheckoutHmac("order_interrupted_1", "pay_interrupted_1"),
      }),
    });
    assert.equal(recoverRes.status, 200);
    const recoverJson = await recoverRes.json();
    assert.equal(recoverJson.recovered, true);
    assert.equal(interruptedUser.is_pro, true);
    assert.equal(interruptedUser.payment_id, "pay_interrupted_1");

    // Scenario 9: payment.failed webhook records failure without upgrading
    const failedBody = JSON.stringify({
      event: "payment.failed",
      payload: {
        payment: {
          entity: {
            id: "pay_failed_xyz",
            order_id: orderId,
            error_code: "BAD_REQUEST_ERROR",
            error_description: "Insufficient balance",
          },
        },
      },
    });
    const failedRes = await fetch(`${base}/api/razorpay-webhook`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-razorpay-signature": signWebhookHmac(failedBody),
        "x-razorpay-event-id": "evt_failed_1",
      },
      body: failedBody,
    });
    assert.equal(failedRes.status, 200);

    // Scenario 10: Full refund revokes ONLY the refunded payer while preserving unrelated bystander PRO
    const refundBody = JSON.stringify({
      event: "refund.processed",
      payload: {
        payment: { entity: { id: "pay_real_buyer_1", amount: 59900, amount_refunded: 59900 } },
        refund: { entity: { id: "rfnd_buyer_1", payment_id: "pay_real_buyer_1", amount: 59900 } },
      },
    });
    const refundRes = await fetch(`${base}/api/razorpay-webhook`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-razorpay-signature": signWebhookHmac(refundBody),
        "x-razorpay-event-id": "evt_refund_buyer_1",
      },
      body: refundBody,
    });
    assert.equal(refundRes.status, 200);
    assert.equal(buyer.is_pro, false, "Refunded buyer must have Pro revoked");
    assert.equal(buyer.plan, "FREE");
    assert.equal(bystander.is_pro, true, "Unrelated Pro student must stay unaffected by refund");
    const payRowAfterRefund = stub.tables.payments.find((p) => p.razorpay_payment_id === "pay_real_buyer_1");
    assert.equal(payRowAfterRefund.status, "refunded");
  } finally {
    cleanup();
  }
});

test("Section 6: Performance overview exposes questionsAttempted, skippedQuestions & coveragePct while keeping backward compatibility", async () => {
  const insights = calculatePerformanceInsights({
    userObj: { id: "user-p6" },
    mockResults: [
      { id: "m1", user_id: "user-p6", mock_id: "IAT_FULL_01", mock_title: "IAT Full Mock 01", score: 120, marks: 120, correct: 35, wrong: 5, skipped: 20, total_questions: 60, created_at: "2026-12-20T10:00:00Z" },
    ],
    mockQuestionAttempts: [
      { user_id: "user-p6", mock_result_id: "m1", mock_id: "IAT_FULL_01", question_id: 1, selected_answer: 0, correct_answer: 0, is_correct: true },
      { user_id: "user-p6", mock_result_id: "m1", mock_id: "IAT_FULL_01", question_id: 2, selected_answer: 1, correct_answer: 3, is_correct: false },
      { user_id: "user-p6", mock_result_id: "m1", mock_id: "IAT_FULL_01", question_id: 3, selected_answer: -1, correct_answer: 2, is_correct: false },
    ],
    parentAttempts: [],
    questionAttempts: [],
    lessonSessions: [],
    revisions: [],
  });

  assert.equal(insights.overview.questionsAttempted, 2);
  assert.equal(insights.overview.questionsSolved, 2);
  assert.equal(insights.overview.uniqueQuestionsSeen, 3);
  assert.equal(insights.overview.skippedQuestions, 1);
  assert.equal(insights.overview.correctAnswers, 1);
  assert.equal(insights.overview.incorrectAnswers, 1);
  assert.equal(insights.overview.coveragePct, 67);
});
