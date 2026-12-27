const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const path = require("node:path");
const express = require("express");
const Module = require("node:module");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

process.env.SUPABASE_URL = process.env.SUPABASE_URL || "http://127.0.0.1:54321";
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "stub-service-role-key";
process.env.JWT_SECRET = process.env.JWT_SECRET || "phase117-test-secret";
process.env.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || "rzp_test_stub";
process.env.RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "rzp_secret_stub";

const {
  getCatalogueStats,
  invalidateCatalogueStatsCache,
} = require("../services/catalogueStatsService");
const {
  recordAuthEvent,
  getAuthMetricsSnapshot,
  resetAuthMetricsForTest,
} = require("../services/authMetricsService");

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

  const control = {
    failTable: null,
    hangMs: 0,
  };

  function makeQuery(table) {
    const state = { filters: [], limit: null, action: "select", payload: null };
    const exec = async () => {
      if (control.hangMs > 0 && (!control.failTable || control.failTable === table)) {
        await new Promise((r) => setTimeout(r, control.hangMs));
      }
      if (control.failTable && control.failTable === table) {
        return { data: null, error: { code: "ECONNRESET", message: "Upstream connection terminated" } };
      }
      if (state.action === "insert") {
        const incoming = Array.isArray(state.payload) ? state.payload : [state.payload];
        const inserted = incoming.map((row) => ({ id: row.id || crypto.randomUUID(), ...row }));
        tables[table].push(...inserted);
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
      if (state.limit !== null) out = out.slice(0, state.limit);
      return { data: out, error: null };
    };

    const builder = {
      select() { return builder; },
      insert(rows) { state.action = "insert"; state.payload = rows; return builder; },
      update(fields) { state.action = "update"; state.payload = fields; return builder; },
      upsert(rows) { state.action = "insert"; state.payload = rows; return builder; },
      eq(col, val) { state.filters.push((r) => String(r?.[col]) === String(val)); return builder; },
      ilike(col, val) {
        const needle = String(val || "").replace(/%/g, "").toLowerCase();
        state.filters.push((r) => String(r?.[col] || "").toLowerCase() === needle);
        return builder;
      },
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
    control,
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
    require.resolve("../services/authMetricsService"),
    require.resolve("../services/catalogueStatsService"),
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
  Module._load = function (request) {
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

test("Issue 3: catalogueStatsService derives exact verified counts, excludes coming-soon slots, and caches", () => {
  invalidateCatalogueStatsCache();
  const s1 = getCatalogueStats();
  const s2 = getCatalogueStats();
  assert.strictEqual(s1, s2, "Repeat calls within TTL must return cached object reference");

  assert.equal(s1.smartLessons.totalChapters, 78);
  assert.equal(s1.smartLessons.chapterQuizChapters, 78);
  assert.equal(s1.smartLessons.chapterQuizQuestions, 1404);
  assert.equal(s1.smartLessons.freeStarterChapters, 4);

  assert.equal(s1.dashboardQuickMocks.totalSyllabusChapters, 78);
  assert.equal(s1.dashboardQuickMocks.activeChapters, 70);
  assert.equal(s1.dashboardQuickMocks.comingSoonChapters, 8);
  assert.equal(s1.dashboardQuickMocks.activeSets, 275);
  assert.equal(s1.dashboardQuickMocks.plannedSetSlots, 312);
  assert.equal(s1.dashboardQuickMocks.freeActiveSets, 70);
  assert.equal(s1.dashboardQuickMocks.proActiveSets, 205);
  assert.equal(
    s1.dashboardQuickMocks.bySubjectActiveChapters.Physics +
      s1.dashboardQuickMocks.bySubjectActiveChapters.Chemistry +
      s1.dashboardQuickMocks.bySubjectActiveChapters.Mathematics +
      s1.dashboardQuickMocks.bySubjectActiveChapters.Biology,
    70
  );

  assert.equal(s1.webQuickLibrary.totalDrills, 319);
  assert.equal(s1.webQuickLibrary.mixedQuickMocks, 40);
  assert.equal(s1.webQuickLibrary.chapterDrills, 279);
  assert.equal(s1.webQuickLibrary.chapterCount, 71);
  assert.equal(s1.webQuickLibrary.freeDrills, 18);

  assert.equal(s1.fullMocks.totalPapers, 45);
  assert.equal(s1.fullMocks.freePapers, 1);

  assert.equal(s1.pyqs.verifiedPapers, 7);
  assert.equal(s1.pyqs.verifiedQuestions, 420);
  assert.equal(s1.pyqs.freePapers, 1);
  assert.equal(s1.pyqs.bySubject.Physics, 105);
  assert.equal(s1.pyqs.bySubject.Chemistry, 105);
  assert.equal(s1.pyqs.bySubject.Mathematics, 105);
  assert.equal(s1.pyqs.bySubject.Biology, 105);

  const s3 = getCatalogueStats({ fresh: true });
  assert.notStrictEqual(s1, s3, "fresh: true must recompute object");
  assert.deepEqual(s3, s1);
});

test("Issue 4: authMetricsService aggregates latencies without PII", () => {
  resetAuthMetricsForTest();
  recordAuthEvent({ route: "/api/login", status: 200, latencyMs: 120, outcome: "ok" });
  recordAuthEvent({ route: "/api/login", status: 401, latencyMs: 85, outcome: "invalid_credentials" });
  recordAuthEvent({ route: "/api/login", status: 503, latencyMs: 8002, outcome: "upstream_timeout", upstreamTimeout: true });

  const snap = getAuthMetricsSnapshot();
  assert.equal(snap.totals.totalRequests, 3);
  assert.equal(snap.totals.server5xxCount, 1);
  assert.equal(snap.totals.upstreamTimeoutCount, 1);
  const loginBucket = snap.endpoints["/api/login"];
  assert.ok(loginBucket);
  assert.equal(loginBucket.invalidCredentialsCount, 1);
  assert.equal(loginBucket.maxLatencyMs, 8002);
  assert.equal(loginBucket.p95LatencyMs, 8002);
});

test("Issues 3 & 4 Integration: server keep-alive, /api/catalogue/stats, /api/health/metrics, auth outage 503 vs 401 & zero PII logs", async () => {
  const passwordPlain = "MySecretPass#2027";
  const passwordHash = await bcrypt.hash(passwordPlain, 4);
  const userId = "11111111-1111-4111-8111-111111111111";

  const stub = createStubDb({
    users: [
      {
        id: userId,
        name: "Aarav Student",
        email: "aarav@example.com",
        password: passwordHash,
        plan: "FREE",
        is_pro: false,
      },
    ],
  });

  const { server, cleanup } = loadServerWithStub(stub);
  const loggedLines = [];
  const origLog = console.log;
  const origErr = console.error;
  console.log = (...args) => loggedLines.push(args.join(" "));
  console.error = (...args) => loggedLines.push(args.join(" "));

  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const port = server.address().port;
    const base = `http://127.0.0.1:${port}`;

    // Verify keep-alive timeout exceeds upstream reverse proxy defaults (~60s)
    assert.ok(server.keepAliveTimeout >= 65000, `keepAliveTimeout=${server.keepAliveTimeout}`);
    assert.ok(server.headersTimeout > server.keepAliveTimeout, `headersTimeout=${server.headersTimeout}`);

    // 1. /api/catalogue/stats (public authoritative stats endpoint)
    const statsRes = await fetch(`${base}/api/catalogue/stats`);
    assert.equal(statsRes.status, 200);
    assert.match(statsRes.headers.get("cache-control") || "", /max-age=300/);
    const statsJson = await statsRes.json();
    assert.equal(statsJson.stats.dashboardQuickMocks.activeChapters, 70);
    assert.equal(statsJson.stats.dashboardQuickMocks.activeSets, 275);
    assert.equal(statsJson.stats.webQuickLibrary.totalDrills, 319);

    // 2. Valid login normalizes case/whitespace & succeeds without logging secret/token
    const okLogin = await fetch(`${base}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "  Aarav@Example.COM ", password: passwordPlain }),
    });
    const okBody = await okLogin.json();
    assert.equal(okLogin.status, 200, `Expected 200 from /api/login, got ${okLogin.status}: ${JSON.stringify(okBody)}`);
    assert.ok(okBody.token);
    assert.equal(okBody.user.email, "aarav@example.com");

    // 2b. Authenticated /api/quick-mocks/catalog alignment
    const qmRes = await fetch(`${base}/api/quick-mocks/catalog?subject=Chemistry`, {
      headers: { Authorization: `Bearer ${okBody.token}` },
    });
    assert.equal(qmRes.status, 200);
    const qmJson = await qmRes.json();
    assert.ok(qmJson.catalogStats);
    assert.equal(qmJson.catalogStats.activeChapters, 70);
    assert.equal(qmJson.catalogStats.activeSets, 275);

    // 3. Invalid password -> 401
    const badLogin = await fetch(`${base}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "aarav@example.com", password: "WrongPassword!" }),
    });
    assert.equal(badLogin.status, 401);
    const badBody = await badLogin.json();
    assert.match(badBody.error, /Invalid credentials/i);

    // 4. Transient DB error during login -> 503 retryable (NOT 401 Invalid credentials)
    stub.control.failTable = "users";
    const outageLogin = await fetch(`${base}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "aarav@example.com", password: passwordPlain }),
    });
    assert.equal(outageLogin.status, 503);
    const outageBody = await outageLogin.json();
    assert.equal(outageBody.retryable, true);
    assert.match(outageBody.error, /temporarily unavailable/i);

    // 5. Forgot password during DB outage -> 503 retryable (does not silently lie)
    const outageForgot = await fetch(`${base}/api/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "aarav@example.com" }),
    });
    assert.equal(outageForgot.status, 503);
    stub.control.failTable = null;

    // 6. Health metrics exposes latency/errors with zero PII
    const metricsRes = await fetch(`${base}/api/health/metrics`);
    assert.equal(metricsRes.status, 200);
    const metricsJson = await metricsRes.json();
    assert.equal(metricsJson.auth.totals.supabaseErrorCount >= 2, true);
    assert.ok(!JSON.stringify(metricsJson).includes("aarav@example.com"));
    assert.ok(!JSON.stringify(metricsJson).includes(passwordPlain));
    assert.ok(!JSON.stringify(metricsJson).includes(okBody.token));

    const combinedLogs = loggedLines.join("\n");
    assert.ok(!combinedLogs.includes(passwordPlain), "Password leaked into server logs");
    assert.ok(!combinedLogs.includes(okBody.token), "JWT token leaked into server logs");
  } finally {
    console.log = origLog;
    console.error = origErr;
    cleanup();
  }
});

test("Issue 3 Deployment Safety: getCatalogueStats works inside backend-only container without frontend/ directory", () => {
  const missingFrontendDir = path.join(__dirname, "__missing_frontend_dir__");
  const fullStats = getCatalogueStats({ fresh: true });
  const backendOnlyStats = getCatalogueStats({ fresh: true, frontendDir: missingFrontendDir });
  assert.deepEqual(backendOnlyStats, fullStats);
  assert.equal(backendOnlyStats.dashboardQuickMocks.activeChapters, 70);
  assert.equal(backendOnlyStats.webQuickLibrary.totalDrills, 319);
  assert.equal(backendOnlyStats.pyqs.pendingPapersCount, 2);
});
