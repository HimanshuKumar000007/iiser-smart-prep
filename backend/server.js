const express = require("express");
const app = express();
const { Resend } = require("resend");

const path = require("path");
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({ path: path.join(__dirname, ".env") });
}

// ── Resend email client (HTTPS-based, works on Railway) ────
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.status(200).send("Backend is running");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptimeSeconds: Math.round(process.uptime()) });
});

// (Moved /api/config below middleware)

// ------------------------------------------------------------------
// Imports & Configuration
// ------------------------------------------------------------------
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { createClient } = require("@supabase/supabase-js");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const slsAnalytics = require("./services/slsAnalytics");
const slsWeaknessEngine = require("./services/slsWeaknessEngine");
const slsRecommendationEngine = require("./services/slsRecommendationEngine");
const learningCatalog = require("./data/learningCatalog.json");
const slsMasteryEngine = require("./services/slsMasteryEngine");
const slsRevisionEngine = require("./services/slsRevisionEngine");
const mockSubmission = require("./services/mockSubmission");
const { isFreeMock } = require("./services/mockAccess");
const { isFreeLesson, isFreePaperRequest, isFreePaperSubmission } = require("./services/starterAccess");
const mockHistory = require("./services/mockHistory");
const mockAnalytics = require("./services/mockAnalytics");
const mockLearningActions = require("./services/mockLearningActions");
const mockResultAnalysis = require("./services/mockResultAnalysis");
const mockRecommendations = require("./services/mockRecommendations");
const studentActionOrchestrator = require("./services/studentActionOrchestrator");
const studyCoachPresenter = require("./services/studyCoachPresenter");
const performanceInsightsService = require("./services/performanceInsightsService");
const chapterRegistry = require("./services/chapterRegistry");
const recoveryLifecycleService = require("./services/recoveryLifecycleService");
const recoveryPrioritisationEngine = require("./services/recoveryPrioritisationEngine");
const { gradeChapterQuizQuestions } = require("./services/chapterQuizGrader");
const { attemptDataCache, CACHE_DURATION, invalidateAttemptDataCache } = require("./services/attemptCache");
const { calculateStudyStreak } = require("./services/studyStreakEngine");
const {
  MODPROG_PREFIX,
  encodeBitmask,
  normalizeCompletedIndices,
  buildModuleProgressState,
  isModuleMetaSession,
  extractModuleProgressMap,
} = require("./services/lessonModuleProgress");
const {
  ASSESSMENT_TYPES,
  isFullMockResult,
  isChapterQuizAttempt,
  isPyqAttempt,
  normalizeChapterId,
  normalizeTopicId,
  computeIatMarks,
  resolveQuestionResponseState,
} = require("./services/assessmentClassifier");
const {
  normalizePracticeMode,
  buildCanonicalPyqSummary,
  buildWeeklyGoalEvidence,
} = require("./services/weeklyGoalProgress");
const {
  BASE_IISER_SYSTEM_PROMPT,
  buildAiTutorMessages,
} = require("./services/aiTutorPrompt");
const { getCatalogueStats } = require("./services/catalogueStatsService");
const { recordAuthEvent, getAuthMetricsSnapshot } = require("./services/authMetricsService");
const {
  signSessionJwt,
  verifyAuthJwt,
  hashPasswordResetToken,
  constantTimeSecretMatch,
  normalizeEmail,
  resolveClientIp,
  resolveEntitlementSnapshot,
  createBoundedRateLimiter,
} = require("./services/authSecurityService");
const {
  PRO_PASS_OFFER,
  resolveAuthoritativeOffer,
  verifyCheckoutSignature,
  verifyWebhookSignature,
  validateCapturedPaymentTerms,
  resolveOrderOwner,
  recordOrderCreated,
  activateCapturedPaymentAtomic,
  handleFailedPayment,
  handleRefundReversal,
  claimWebhookEvent,
  finishWebhookEvent,
} = require("./services/paymentLifecycleService");

async function runWithTimeout(promise, timeoutMs = 8000, timeoutCode = "UPSTREAM_TIMEOUT") {
  let timerId = null;
  try {
    return await Promise.race([
      Promise.resolve(promise),
      new Promise((_, reject) => {
        timerId = setTimeout(() => {
          const err = new Error(`Request timed out after ${timeoutMs}ms`);
          err.code = timeoutCode;
          reject(err);
        }, timeoutMs);
        if (timerId.unref) timerId.unref();
      }),
    ]);
  } finally {
    if (timerId) clearTimeout(timerId);
  }
}

async function lookupUserByEmail(selectFields, rawEmail, timeoutMs = 8000) {
  const trimmed = String(rawEmail || "").trim();
  const normalized = trimmed.toLowerCase();
  if (!trimmed) return { users: [], error: null, timedOut: false };
  try {
    const primary = await runWithTimeout(
      supabase.from("users").select(selectFields).eq("email", normalized).limit(1),
      timeoutMs
    );
    if (primary.error) return { users: [], error: primary.error, timedOut: false };
    if (Array.isArray(primary.data) && primary.data.length > 0) {
      return { users: primary.data, error: null, timedOut: false };
    }
    if (trimmed !== normalized) {
      const legacy = await runWithTimeout(
        supabase.from("users").select(selectFields).eq("email", trimmed).limit(1),
        timeoutMs
      );
      if (legacy.error) return { users: [], error: legacy.error, timedOut: false };
      return { users: Array.isArray(legacy.data) ? legacy.data : [], error: null, timedOut: false };
    }
    return { users: [], error: null, timedOut: false };
  } catch (err) {
    const timedOut = err && err.code === "UPSTREAM_TIMEOUT";
    return { users: [], error: err, timedOut };
  }
}

const pyqSessionModes = new Map();
function rememberPyqSessionMode(id, mode) {
  const norm = normalizePracticeMode(mode);
  if (!id || !norm) return;
  pyqSessionModes.set(String(id), norm);
  if (pyqSessionModes.size > 2000) {
    const firstKey = pyqSessionModes.keys().next().value;
    if (firstKey) pyqSessionModes.delete(firstKey);
  }
}
function isOptionalColumnError(err) {
  if (!err) return false;
  const code = String(err.code || "");
  const msg = String(err.message || err.details || err.hint || "").toLowerCase();
  return code === "42703" || code === "PGRST204" || (msg.includes("column") && msg.includes("does not exist")) || msg.includes("schema cache");
}
async function insertWithOptionalCols(table, rows, optionalCols = []) {
  const list = Array.isArray(rows) ? rows : [rows];
  const { error } = await supabase.from(table).insert(list);
  if (!error) return null;
  if (!isOptionalColumnError(error) || optionalCols.length === 0) return error;
  const stripped = list.map((row) => {
    const copy = { ...row };
    for (const col of optionalCols) delete copy[col];
    return copy;
  });
  const { error: retryErr } = await supabase.from(table).insert(stripped);
  return retryErr || null;
}


// Middleware
app.set("trust proxy", 1);

app.use((req, res, next) => {
  console.log(`Incoming request from Origin: ${req.headers.origin} | Method: ${req.method} | Path: ${req.path}`);
  next();
});

// Middleware
app.use(cors({
  origin: true, // 👈 Reflects the request origin
  credentials: true
}));
app.use("/api/razorpay-webhook", express.raw({ type: "*/*", limit: "256kb" }));
app.use(express.json({ limit: "2mb" }));
app.use((err, req, res, next) => {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  return next(err);
});

const leaderboardRoutes = require('./routes/leaderboard');
app.use('/', leaderboardRoutes);

const quickMockRoutes = require('./routes/quickMocks');
app.use('/', quickMockRoutes);

const adminRoutes = require('./routes/admin');
app.use('/api/admin', adminRoutes);

// Debug
console.log("SUPABASE_URL =", process.env.SUPABASE_URL ? "Set" : "Not Set");
console.log("RAZORPAY_KEY_ID =", process.env.RAZORPAY_KEY_ID ? "Set" : "Not Set");

// ------------------------------------------------------------------
// 🔑 CONFIG ENDPOINT (Public)
// ------------------------------------------------------------------
app.get("/api/config", (req, res) => {
  // Manual CORS to ensure it works
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET");

  res.json({
    razorpayKey: process.env.RAZORPAY_KEY_ID,
    googleClientId: process.env.GOOGLE_CLIENT_ID || "789129344852-5tavad9unkkjt0dvoa55bs7b5fv8e0ge.apps.googleusercontent.com"
  });
});

// Public authoritative catalogue statistics (derived from published manifests + entitlement rules)
app.get("/api/catalogue/stats", (req, res) => {
  res.setHeader("Cache-Control", "public, max-age=300");
  return res.json({
    success: true,
    stats: getCatalogueStats(),
  });
});

// Non-PII operational telemetry for auth latency, 5xx, and timeouts
app.get("/api/health/metrics", (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  return res.json({
    success: true,
    status: "ok",
    auth: getAuthMetricsSnapshot(),
  });
});

// Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// ===============================
// 🔒 MIDDLEWARE
// ===============================
function authMiddleware(req, res, next) {
  // ✅ Let CORS preflight pass — OPTIONS has no auth header by design
  if (req.method === "OPTIONS") {
    return next();
  }

  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Malformed token" });
  }

  try {
    const payload = verifyAuthJwt(token);
    req.user = payload; // Attach user info to request
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

const IAT_2027_GUARANTEED_UNTIL = PRO_PASS_OFFER.guaranteedUntilIso || "2027-07-15T23:59:59+05:30";
const PLANS = {
  annual: { amount: 599, durationDays: 365, description: PRO_PASS_OFFER.description }
};

function getEffectivePlan(planId) {
  const offer = resolveAuthoritativeOffer(planId);
  if (!offer) return null;
  return {
    amount: offer.amountInr,
    durationDays: offer.durationDays,
    description: offer.description,
    originalAmount: offer.originalAmountInr,
    discountPercent: offer.discountPercent,
    isSale: offer.isSale
  };
}

async function requirePro(req, res, next) {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    const { data: user, error } = await supabase
      .from("users")
      .select("plan, is_pro, plan_expiry, created_at")
      .eq("id", userId)
      .single();

    if (error || !user) {
      return res.status(403).json({
        success: false,
        code: "PRO_REQUIRED",
        message: "SmartPrep Pro subscription required."
      });
    }

    const entitlement = resolveEntitlementSnapshot(user);
    if (!entitlement.isPro) {
      return res.status(403).json({
        success: false,
        code: "PRO_REQUIRED",
        message: "SmartPrep Pro subscription required."
      });
    }

    req.proDetails = {
      plan: user.plan,
      isPro: true,
      planExpiry: user.plan_expiry
    };

    next();
  } catch (err) {
    console.error("requirePro middleware error:", err);
    return res.status(500).json({ error: "Internal server error during entitlement check" });
  }
}

function mockAccessMiddleware(req, res, next) {
  if (isFreeMock(req.body?.mockId)) {
    return next();
  }
  return requirePro(req, res, next);
}

// Always mounted after authentication. Existing Pro checks still govern all other content.
function starterOrPro(allowed) {
  return (req, res, next) => allowed(req.body || {}) ? next() : requirePro(req, res, next);
}
const lessonAccess = starterOrPro(body => isFreeLesson(body.chapterId, body.subject));
const quizAccess = starterOrPro(body => isFreeLesson(body.chapter_id, body.subject));

// ===============================
// ⏳ RATE LIMITING MIDDLEWARES (Bounded LRU + Composite Keys)
// ===============================
const loginRateLimiter = createBoundedRateLimiter({
  name: "login",
  windowMs: 15 * 60 * 1000,
  maxRequests: 30,
  message: "Too many login attempts. Please try again after 15 minutes.",
  keyFn: (req) => {
    const ip = resolveClientIp(req);
    const email = normalizeEmail(req.body?.email);
    return email ? [`ip:${ip}`, `acct:${email}`] : [`ip:${ip}`];
  },
  onLimit: (req) => {
    recordAuthEvent({ route: req.path || "/api/login", status: 429, latencyMs: 0, outcome: "rate_limited" });
  },
});

const signupRateLimiter = createBoundedRateLimiter({
  name: "signup",
  windowMs: 15 * 60 * 1000,
  maxRequests: 15,
  message: "Too many signup attempts from this network. Please try again later.",
});

const forgotPasswordRateLimiter = createBoundedRateLimiter({
  name: "forgot_password",
  windowMs: 15 * 60 * 1000,
  maxRequests: 8,
  message: "Too many password reset requests. Please try again later.",
  keyFn: (req) => {
    const ip = resolveClientIp(req);
    const email = normalizeEmail(req.body?.email);
    return email ? [`ip:${ip}`, `acct:${email}`] : [`ip:${ip}`];
  },
  onLimit: () => {
    recordAuthEvent({ route: "/api/forgot-password", status: 429, latencyMs: 0, outcome: "rate_limited" });
  },
});

const resetPasswordRateLimiter = createBoundedRateLimiter({
  name: "reset_password",
  windowMs: 15 * 60 * 1000,
  maxRequests: 12,
  message: "Too many password reset attempts. Please try again later.",
});

const changePasswordRateLimiter = createBoundedRateLimiter({
  name: "change_password",
  windowMs: 15 * 60 * 1000,
  maxRequests: 12,
  message: "Too many password change attempts. Please try again later.",
  keyFn: (req) => [req.user?.id || req.user?.userId || resolveClientIp(req)],
});

const paymentActionRateLimiter = createBoundedRateLimiter({
  name: "payment_action",
  windowMs: 15 * 60 * 1000,
  maxRequests: 20,
  message: "Too many payment attempts. Please wait a few minutes before retrying.",
  keyFn: (req) => [req.user?.id || req.user?.userId || resolveClientIp(req)],
});

const adminSecretRateLimiter = createBoundedRateLimiter({
  name: "admin_secret",
  windowMs: 15 * 60 * 1000,
  maxRequests: 10,
  message: "Too many admin requests. Please try again later.",
});

const quizSubmitRateLimiter = createBoundedRateLimiter({
  name: "quiz_submit",
  windowMs: 60 * 1000,
  maxRequests: 10,
  message: "Too many submissions. Please wait a minute before trying again.",
  keyFn: (req) => [req.user?.id || req.user?.userId || resolveClientIp(req)],
  bypassInTestOnly: true,
});

// ===============================
// ✅ SUBMIT TEST API (PROTECTED)
// ===============================
app.post("/api/submit-test", authMiddleware, (req, res) => {
  // Logic to save score would go here
  console.log("Test submitted by:", req.user.email);
  res.json({ success: true, message: "Test submitted successfully" });
});

// =======================
// 🔐 MOCK ACCESS CHECK API
// =======================
app.post("/api/check-mock-access", authMiddleware, async (req, res) => {
  try {
    const { mockId } = req.body;

    if (!mockId) {
      return res.status(400).json({ error: "mockId required" });
    }

    if (isFreeMock(mockId)) {
      return res.json({ access: true });
    }

    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ access: false });
    }

    // 🔍 Get user entitlement from DB (SOURCE OF TRUTH)
    const { data, error } = await supabase
      .from("users")
      .select("plan, is_pro, plan_expiry, created_at")
      .eq("id", userId)
      .single();

    if (error || !data) {
      return res.status(401).json({ access: false });
    }

    const entitlement = resolveEntitlementSnapshot(data);
    if (entitlement.isPro) {
      return res.json({ access: true });
    }

    return res.status(403).json({ access: false });

  } catch (err) {
    console.error(err);
    res.status(500).json({ access: false });
  }
});

// ===============================
// ✅ SIGNUP API
// ===============================
app.post("/api/signup", signupRateLimiter, async (req, res) => {
  const startedAt = Date.now();
  const track = (status, outcome, extra = {}) =>
    recordAuthEvent({ route: "/api/signup", status, latencyMs: Date.now() - startedAt, outcome, ...extra });
  try {
    const cleanName = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!email || !password) {
      track(400, "missing_fields");
      return res.status(400).json({ error: "Email & password required" });
    }
    if (password.length < 8) {
      track(400, "weak_password");
      return res.status(400).json({ error: "Password must be at least 8 characters." });
    }

    // Check existing user with bounded timeout
    const { users: existingUsers, error: checkErr, timedOut } = await lookupUserByEmail("id", email);
    if (checkErr) {
      track(503, timedOut ? "upstream_timeout" : "supabase_error", { supabaseError: !timedOut, upstreamTimeout: timedOut });
      return res.status(503).json({
        error: "Signup service is temporarily unavailable. Please try again in a moment.",
        retryable: true,
      });
    }

    if (existingUsers.length > 0) {
      track(409, "user_exists");
      return res.status(409).json({ error: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user with bounded timeout
    const insertRes = await runWithTimeout(
      supabase
        .from("users")
        .insert([
          {
            name: cleanName,
            email,
            password: hashedPassword,
            plan: "FREE",
            plan_expiry: null
          }
        ])
        .select()
        .single(),
      8000
    ).catch((err) => ({ data: null, error: err }));

    const { data, error } = insertRes || {};
    if (error) {
      if (String(error.code || "") === "23505" || String(error.message || "").toLowerCase().includes("duplicate")) {
        track(409, "user_exists");
        return res.status(409).json({ error: "User already exists" });
      }
      const isTimeout = error.code === "UPSTREAM_TIMEOUT";
      track(503, isTimeout ? "upstream_timeout" : "supabase_error", { supabaseError: !isTimeout, upstreamTimeout: isTimeout });
      return res.status(503).json({
        error: "Signup service is temporarily unavailable. Please try again in a moment.",
        retryable: true,
      });
    }

    // Create JWT — explicit HS256 & same payload shape as login
    const token = signSessionJwt({ id: data.id, email: data.email, plan: data.plan });

    track(200, "ok");
    res.json({
      message: "Signup successful",
      token,
      user: {
        id: data.id,
        name: data.name || cleanName,
        email: data.email,
        plan: data.plan
      }
    });

  } catch (err) {
    console.error("Signup unexpected error:", err?.message || err);
    track(500, "unexpected_error");
    res.status(500).json({ error: "Signup failed" });
  }
});

// =======================
// 💸 PAYMENT & SALE API
// =======================
app.get("/api/sale-status", (req, res) => {
  res.json({
    saleActive: false
  });
});

app.post("/api/create-order", authMiddleware, paymentActionRateLimiter, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    const userEmail = normalizeEmail(req.user.email);
    const requestedPlanId = req.body?.planId || "annual";

    if (!userId || !userEmail) {
      return res.status(400).json({ error: "User identity missing from token. Please log out and log back in." });
    }

    const offer = resolveAuthoritativeOffer(requestedPlanId);
    if (!offer) {
      return res.status(400).json({ error: "Invalid planId selected" });
    }

    const options = {
      amount: offer.amountPaise,
      currency: offer.currency,
      receipt: "receipt_" + Date.now(),
      notes: {
        user_id: String(userId),
        email: userEmail,
        planId: offer.planId,
        isSale: offer.isSale ? "true" : "false"
      }
    };

    const order = await razorpay.orders.create(options);
    await recordOrderCreated({ supabase, order, userId, userEmail });

    console.log(`Order created: ${order.id} for user ${userEmail} (${userId}), plan=${offer.planId}, amount=₹${offer.amountInr}`);

    return res.json({
      key: process.env.RAZORPAY_KEY_ID,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      plan_amount_inr: offer.amountInr,
      is_sale: offer.isSale
    });

  } catch (err) {
    console.error("create-order error:", err?.message || err);
    return res.status(500).json({ error: "Order creation failed" });
  }
});


app.post("/api/verify-payment", authMiddleware, paymentActionRateLimiter, async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  } = req.body || {};

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ success: false, error: "Missing payment fields" });
  }

  const validSig = verifyCheckoutSignature({
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    signature: razorpay_signature,
    keySecret: process.env.RAZORPAY_KEY_SECRET
  });

  if (!validSig) {
    console.warn(`⚠️ Signature mismatch for order ${razorpay_order_id} by ${req.user?.email}`);
    return res.status(400).json({ success: false, error: "Payment signature invalid" });
  }

  try {
    const userId = req.user.id || req.user.userId;
    const userEmail = normalizeEmail(req.user.email);

    // Fetch authoritative order and payment entities directly from Razorpay (fail closed on verification outage)
    let rzpOrder;
    let rzpPayment;
    try {
      [rzpOrder, rzpPayment] = await Promise.all([
        razorpay.orders.fetch(razorpay_order_id),
        razorpay.payments.fetch(razorpay_payment_id),
      ]);
    } catch (rzpErr) {
      console.error("Razorpay verification fetch failed:", rzpErr?.message || rzpErr);
      return res.status(502).json({
        success: false,
        error: "Could not confirm payment state with Razorpay. Please retry in a moment.",
        retryable: true
      });
    }

    const owner = await resolveOrderOwner({ supabase, razorpayOrder: rzpOrder, orderId: razorpay_order_id });
    if (owner.userId && String(owner.userId) !== String(userId)) {
      return res.status(403).json({ success: false, error: "Payment order belongs to another account." });
    }

    const termsCheck = validateCapturedPaymentTerms({
      amountPaise: rzpPayment?.amount,
      currency: rzpPayment?.currency,
      status: rzpPayment?.status,
      expectedOrderId: razorpay_order_id,
      actualOrderId: rzpPayment?.order_id,
    });
    if (!termsCheck.ok) {
      return res.status(400).json({ success: false, code: termsCheck.code, error: termsCheck.error });
    }

    const activation = await activateCapturedPaymentAtomic({
      supabase,
      userId,
      userEmail,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      amountPaise: Number(rzpPayment.amount),
      currency: String(rzpPayment.currency).toUpperCase(),
      source: "verify-payment",
    });

    if (activation.activated && !activation.alreadyProcessed && resend && userEmail) {
      const expText = activation.planExpiry ? new Date(activation.planExpiry).toLocaleDateString() : "Lifetime";
      resend.emails.send({
        from: "IISER Smart Prep <noreply@iisersmartprep.space>",
        to: userEmail,
        subject: "🎉 Welcome to PRO — You're All Set!",
        html: `
        <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:560px;margin:auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <div style="background:linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%);padding:40px 32px;text-align:center;">
            <div style="font-size:3rem;margin-bottom:8px;">🚀</div>
            <h1 style="color:white;font-size:1.6rem;margin:0;font-weight:800;letter-spacing:-0.5px;">You're officially PRO!</h1>
            <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:0.95rem;">Plan: ${PRO_PASS_OFFER.description}</p>
          </div>
          <div style="padding:32px;">
            <p style="color:#0f172a;font-size:1rem;line-height:1.7;margin:0 0 20px;">
              Congratulations! Your payment was successful and your account has been upgraded to <strong>PRO — ${PRO_PASS_OFFER.description}</strong>. Expiry: ${expText} 🎯
            </p>
            <div style="text-align:center;margin-bottom:24px;">
              <a href="https://iisersmartprep.space/dashboard-react/index.html"
                style="display:inline-block;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:white;text-decoration:none;padding:14px 36px;border-radius:50px;font-weight:700;font-size:1rem;letter-spacing:-0.2px;">
                Go to My Dashboard →
              </a>
            </div>
            <p style="color:#64748b;font-size:0.85rem;line-height:1.7;margin:0;">
              Payment ID: <code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-size:0.8rem;">${razorpay_payment_id}</code><br>
              Keep this for your records.
            </p>
          </div>
        </div>
      `
      }).catch(emailErr => {
        console.error("Congratulation email failed (non-critical):", emailErr);
      });
    }

    return res.json({
      success: true,
      plan: "PRO",
      alreadyProcessed: Boolean(activation.alreadyProcessed),
      recovered: Boolean(activation.recoveredInterruptedActivation),
      planExpiry: activation.planExpiry || null
    });

  } catch (dbErr) {
    console.error("❌ CRITICAL Error in verify-payment:", dbErr?.message || dbErr);
    const status = Number.isInteger(dbErr?.status) ? dbErr.status : 500;
    return res.status(status).json({
      success: false,
      error: dbErr?.message || ("Account upgrade failed. Payment was received. Contact support with payment ID: " + razorpay_payment_id)
    });
  }
});

// =======================
// 🚨 RAZORPAY WEBHOOK
// =======================
app.post("/api/razorpay-webhook", async (req, res) => {
  const eventId = typeof req.headers["x-razorpay-event-id"] === "string"
    ? req.headers["x-razorpay-event-id"].trim()
    : null;
  let claimedEvent = false;

  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error("❌ RAZORPAY_WEBHOOK_SECRET is not configured");
      return res.status(500).json({ success: false, error: "Webhook secret not configured" });
    }
    const signature = req.headers["x-razorpay-signature"];
    if (!verifyWebhookSignature({ rawBodyBuffer: req.body, signature, webhookSecret })) {
      console.warn("⚠️ Invalid webhook signature — rejected");
      return res.status(400).json({ success: false });
    }

    let event;
    try {
      const rawText = Buffer.isBuffer(req.body) ? req.body.toString("utf8") : JSON.stringify(req.body || {});
      event = JSON.parse(rawText);
    } catch {
      return res.status(400).json({ success: false, error: "Invalid webhook JSON" });
    }

    const eventType = event?.event || "";
    const paymentEntity = event?.payload?.payment?.entity || null;
    const orderEntity = event?.payload?.order?.entity || null;
    const refundEntity = event?.payload?.refund?.entity || null;
    const orderId = paymentEntity?.order_id || orderEntity?.id || null;
    const paymentId = paymentEntity?.id || refundEntity?.payment_id || null;

    if (eventId) {
      const claim = await claimWebhookEvent({
        supabase,
        eventId,
        eventType,
        orderId,
        paymentId,
        rawBodyBuffer: req.body,
      });
      if (claim.duplicate) {
        return res.status(200).send("OK");
      }
      claimedEvent = claim.persisted;
    }

    if (eventType === "payment.captured" || eventType === "order.paid") {
      if (!paymentEntity || !paymentId) {
        if (claimedEvent) await finishWebhookEvent({ supabase, eventId, status: "ignored", errorMessage: "missing_payment_entity" });
        return res.status(200).send("OK");
      }

      const termsCheck = validateCapturedPaymentTerms({
        amountPaise: paymentEntity.amount,
        currency: paymentEntity.currency,
        status: paymentEntity.status || "captured",
        expectedOrderId: orderId,
        actualOrderId: paymentEntity.order_id,
      });

      if (!termsCheck.ok) {
        console.warn(`⚠️ Webhook rejected invalid payment terms (${termsCheck.code}) for ${paymentId}`);
        if (claimedEvent) await finishWebhookEvent({ supabase, eventId, status: "rejected", errorMessage: termsCheck.code });
        return res.status(200).send("OK");
      }

      let owner = {
        userId: paymentEntity.notes?.user_id ? String(paymentEntity.notes.user_id) : null,
        email: normalizeEmail(paymentEntity.notes?.email),
      };

      if (!owner.userId && !owner.email && orderId) {
        owner = await resolveOrderOwner({ supabase, razorpayOrder: orderEntity, orderId });
        if (!owner.userId && !owner.email && typeof razorpay?.orders?.fetch === "function") {
          try {
            const fetchedOrder = await razorpay.orders.fetch(orderId);
            owner = await resolveOrderOwner({ supabase, razorpayOrder: fetchedOrder, orderId });
          } catch {
            // Non-fatal; handled below
          }
        }
      }

      if (!owner.userId && !owner.email) {
        console.error("❌ Webhook: No user_id or email resolvable for captured payment", paymentId);
        if (claimedEvent) await finishWebhookEvent({ supabase, eventId, status: "failed", errorMessage: "missing_owner" });
        return res.status(200).send("OK");
      }

      await activateCapturedPaymentAtomic({
        supabase,
        userId: owner.userId,
        userEmail: owner.email,
        orderId: orderId || paymentEntity.order_id || null,
        paymentId,
        amountPaise: Number(paymentEntity.amount),
        currency: String(paymentEntity.currency).toUpperCase(),
        source: "webhook",
        eventId,
      });

      if (claimedEvent) await finishWebhookEvent({ supabase, eventId, status: "processed" });
      return res.status(200).send("OK");
    }

    if (eventType === "payment.failed") {
      await handleFailedPayment({
        supabase,
        orderId,
        paymentId,
        userId: paymentEntity?.notes?.user_id || null,
        userEmail: paymentEntity?.notes?.email || null,
        reason: paymentEntity?.error_description || paymentEntity?.error_code || "payment_failed",
      });
      if (claimedEvent) await finishWebhookEvent({ supabase, eventId, status: "processed" });
      return res.status(200).send("OK");
    }

    if (eventType === "refund.created" || eventType === "refund.processed" || eventType === "payment.refunded") {
      const payAmt = Number(paymentEntity?.amount || 0);
      const refAmt = Number(refundEntity?.amount || paymentEntity?.amount_refunded || 0);
      const isFullRefund = !payAmt || !refAmt || refAmt >= payAmt;
      if (isFullRefund && paymentId) {
        await handleRefundReversal({
          supabase,
          paymentId,
          refundId: refundEntity?.id || null,
          eventId,
        });
      }
      if (claimedEvent) await finishWebhookEvent({ supabase, eventId, status: "processed" });
      return res.status(200).send("OK");
    }

    if (claimedEvent) await finishWebhookEvent({ supabase, eventId, status: "ignored" });
    return res.status(200).send("OK");
  } catch (err) {
    console.error("Webhook error:", err?.message || err);
    if (claimedEvent && eventId) {
      await finishWebhookEvent({ supabase, eventId, status: "failed", errorMessage: err?.message || "webhook_error" });
    }
    return res.status(200).send("OK"); // Prevent infinite Razorpay retry storm after logging failure
  }
});

// =======================
// LOGIN API
// =======================
app.post("/api/login", loginRateLimiter, async (req, res) => {
  const startedAt = Date.now();
  const track = (status, outcome, extra = {}) =>
    recordAuthEvent({ route: "/api/login", status, latencyMs: Date.now() - startedAt, outcome, ...extra });
  try {
    const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!email || !password) {
      track(400, "missing_fields");
      return res.status(400).json({ error: "Email and password required" });
    }

    // 1️⃣ Find user with bounded timeout and explicit DB-outage separation
    const { users, error, timedOut } = await lookupUserByEmail(
      "id, name, email, password, plan, is_pro, plan_expiry, created_at",
      email
    );

    if (error) {
      track(503, timedOut ? "upstream_timeout" : "supabase_error", {
        supabaseError: !timedOut,
        upstreamTimeout: timedOut,
      });
      return res.status(503).json({
        error: "Authentication service is temporarily unavailable. Please try again in a moment.",
        retryable: true,
      });
    }

    if (!Array.isArray(users) || users.length === 0) {
      track(401, "invalid_credentials");
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = users[0];

    // 2️⃣ Compare password
    const isMatch = typeof user.password === "string" && user.password.length > 0
      ? await bcrypt.compare(password, user.password)
      : false;

    if (!isMatch) {
      track(401, "invalid_credentials");
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // 3️⃣ Evaluate Pro entitlement in-memory (no extra DB queries)
    const entitlement = resolveEntitlementSnapshot(user);
    const resolvedPlan = entitlement.plan;

    // 4️⃣ Create token with explicit HS256 algorithm
    const token = signSessionJwt({
      id: user.id,
      name: user.name || "",
      email: user.email,
      plan: resolvedPlan
    });

    // 5️⃣ Send complete user response
    track(200, "ok");
    res.json({
      message: "Login successful",
      token,
      plan: resolvedPlan,
      user: {
        id: user.id,
        name: user.name || "",
        email: user.email,
        plan: resolvedPlan,
        is_pro: entitlement.is_pro,
        planId: entitlement.planId,
        planExpiry: entitlement.expiresAt,
        status: entitlement.status,
        daysRemaining: entitlement.daysRemaining
      }
    });

  } catch (err) {
    console.error("Login unexpected error:", err?.message || err);
    track(500, "unexpected_error");
    res.status(500).json({ error: "Login failed", retryable: true });
  }
});

// =======================
// 🌐 GOOGLE AUTH API (Login & Signup)
// =======================
const handleGoogleAuth = async (req, res) => {
  const startedAt = Date.now();
  const track = (status, outcome, extra = {}) =>
    recordAuthEvent({ route: "/api/auth/google", status, latencyMs: Date.now() - startedAt, outcome, ...extra });
  try {
    const { credential } = req.body || {};

    if (!credential) {
      track(400, "missing_credential");
      return res.status(400).json({ error: "Google credential token is required." });
    }

    // 1️⃣ Verify Google ID Token with bounded timeout
    const googleVerifyUrl = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`;
    const googleCtrl = new AbortController();
    const googleTimer = setTimeout(() => googleCtrl.abort(), 8000);
    let googleRes;
    try {
      googleRes = await fetch(googleVerifyUrl, { signal: googleCtrl.signal });
    } catch (fetchErr) {
      clearTimeout(googleTimer);
      const isTimeout = fetchErr && fetchErr.name === "AbortError";
      track(503, isTimeout ? "google_timeout" : "google_network_error", { upstreamTimeout: true });
      return res.status(503).json({
        error: "Google verification timed out. Please try again in a moment.",
        retryable: true,
      });
    } finally {
      clearTimeout(googleTimer);
    }

    if (googleRes.status >= 500) {
      track(503, "google_upstream_5xx", { upstreamTimeout: false });
      return res.status(503).json({
        error: "Google sign-in is temporarily unavailable. Please try again.",
        retryable: true,
      });
    }

    if (!googleRes.ok) {
      track(401, "invalid_credentials");
      return res.status(401).json({ error: "Invalid Google credential token." });
    }

    const payload = await googleRes.json().catch(() => null);
    if (!payload) {
      track(502, "google_invalid_json");
      return res.status(502).json({ error: "Google verification failed. Please try again.", retryable: true });
    }

    // Verify audience matches expected Client ID
    const expectedClientId = process.env.GOOGLE_CLIENT_ID || "789129344852-5tavad9unkkjt0dvoa55bs7b5fv8e0ge.apps.googleusercontent.com";
    if (payload.aud !== expectedClientId) {
      track(401, "audience_mismatch");
      return res.status(401).json({ error: "Google token audience mismatch." });
    }

    const email = (payload.email || "").toLowerCase().trim();
    if (!email) {
      track(400, "missing_email");
      return res.status(400).json({ error: "Google account does not have a valid email address." });
    }

    const googleName = payload.name || payload.given_name || email.split("@")[0];

    // 2️⃣ Check if user already exists (normalized + bounded timeout)
    const { users, error: selectError, timedOut: selectTimedOut } = await lookupUserByEmail(
      "id, name, email, plan, is_pro, plan_expiry, created_at",
      email
    );

    if (selectError) {
      track(503, selectTimedOut ? "upstream_timeout" : "supabase_error", {
        supabaseError: !selectTimedOut,
        upstreamTimeout: selectTimedOut,
      });
      return res.status(503).json({ error: "Authentication service temporarily unavailable.", retryable: true });
    }

    let user = users && users.length > 0 ? users[0] : null;
    let isNewUser = false;

    // 3️⃣ If user does not exist, create a new record in users table
    if (!user) {
      isNewUser = true;
      const randomPassword = crypto.randomBytes(32).toString("hex");
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      const { data: newUser, error: insertError } = await supabase
        .from("users")
        .insert([
          {
            name: googleName,
            email: email,
            password: hashedPassword,
            plan: "FREE",
            plan_expiry: null
          }
        ])
        .select("id, name, email, plan, is_pro, plan_expiry, created_at")
        .single();

      if (insertError) {
        track(503, "supabase_insert_error", { supabaseError: true });
        return res.status(503).json({ error: "Failed to create user account with Google. Please try again.", retryable: true });
      }

      user = newUser;
    } else {
      // If user exists but has no name set, update with Google name
      if (!user.name && googleName) {
        await supabase
          .from("users")
          .update({ name: googleName })
          .eq("id", user.id);
        user.name = googleName;
      }
    }

    // 4️⃣ Evaluate Pro status
    const entitlement = resolveEntitlementSnapshot(user);
    const resolvedPlan = entitlement.plan;

    // 5️⃣ Sign standard 7-day JWT token (explicit HS256)
    const token = signSessionJwt({
      id: user.id,
      name: user.name || googleName,
      email: user.email,
      plan: resolvedPlan
    });

    track(200, "ok");
    res.json({
      message: isNewUser ? "Signup successful" : "Login successful",
      token,
      plan: resolvedPlan,
      isNewUser,
      user: {
        id: user.id,
        name: user.name || googleName,
        email: user.email,
        plan: resolvedPlan,
        is_pro: entitlement.is_pro,
        planId: entitlement.planId,
        planExpiry: entitlement.expiresAt,
        status: entitlement.status,
        daysRemaining: entitlement.daysRemaining
      }
    });

  } catch (err) {
    console.error("Google Auth error:", err?.message || err);
    track(500, "unexpected_error");
    res.status(500).json({ error: "Google authentication failed. Please try again.", retryable: true });
  }
};

app.post("/api/auth/google", loginRateLimiter, handleGoogleAuth);
app.post("/api/google-login", loginRateLimiter, handleGoogleAuth);


// =======================
// 📬 CONTACT US API
// =======================
const contactRateLimit = new Map(); // IP → { count, resetAt }

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required.' });
    }
    if (message.length > 2000) {
      return res.status(400).json({ error: 'Message too long (max 2000 chars).' });
    }

    // Simple rate limit: 5 submissions per IP per hour
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const rl = contactRateLimit.get(ip) || { count: 0, resetAt: now + 3600000 };
    if (now > rl.resetAt) { rl.count = 0; rl.resetAt = now + 3600000; }
    if (rl.count >= 5) {
      return res.status(429).json({ error: 'Too many messages. Please try again later.' });
    }
    rl.count++;
    contactRateLimit.set(ip, rl);

    // Send email to support inbox
    const { error: emailErr } = await resend.emails.send({
      from: 'IISER Smart Prep Contact <noreply@iisersmartprep.space>',
      to: 'weborbitsolutions0@gmail.com',
      replyTo: email,
      subject: `📩 Contact Form: ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:24px;border-radius:12px;border:1px solid #e2e8f0;">
          <h2 style="color:#6366f1;margin-bottom:4px;">New Contact Form Message</h2>
          <p style="color:#64748b;font-size:0.85rem;margin-bottom:20px;">Submitted from iisersmartprep.space/contact-us.html</p>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#64748b;font-size:0.9rem;width:90px;"><strong>Name</strong></td><td style="padding:8px 0;">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#64748b;font-size:0.9rem;"><strong>Email</strong></td><td style="padding:8px 0;"><a href="mailto:${email}" style="color:#6366f1;">${email}</a></td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;">
          <p style="color:#0f172a;white-space:pre-wrap;line-height:1.7;">${message.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;">
          <p style="color:#94a3b8;font-size:0.8rem;">Reply directly to this email to respond to ${name}.</p>
        </div>
      `
    });

    if (emailErr) {
      console.error('Contact form email error:', emailErr);
      return res.status(500).json({ error: 'Failed to send message. Please email us directly.' });
    }

    console.log(`✅ Contact form submitted by ${name} <${email}>`);
    res.json({ success: true });

  } catch (err) {
    console.error('Contact route error:', err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// =======================
// 💬 USER IMPROVEMENT FEEDBACK API
// =======================
app.post('/api/user-feedback', async (req, res) => {
  try {
    const { priorities = [], confidence = '', notes = '', name = '', email = '' } = req.body;
    
    // Fallback user identification from auth token if present
    let userEmail = email;
    let userName = name;
    const authHeader = req.headers.authorization;
    if (authHeader) {
      try {
        const token = authHeader.split(' ')[1];
        if (token) {
          const decoded = verifyAuthJwt(token);
          if (decoded.email && !userEmail) userEmail = decoded.email;
          if (decoded.name && !userName) userName = decoded.name;
        }
      } catch (_) {}
    }

    const priorityList = Array.isArray(priorities) ? priorities.join(', ') : String(priorities || 'None selected');
    console.log(`💬 User feedback received from ${userName || 'Student'} <${userEmail || 'unknown'}>: [${priorityList}] | Confidence: ${confidence}`);

    // Accept feedback if either the database or the team inbox receives it.
    let recorded = false;
    try {
      const { error } = await supabase.from('user_feedback').insert([{
        user_email: userEmail || 'anonymous',
        user_name: userName || 'Student',
        priorities: Array.isArray(priorities) ? priorities : [priorities],
        confidence,
        notes,
        created_at: new Date().toISOString()
      }]);
      recorded = !error;
    } catch {
      console.warn('Could not store feedback in the database');
    }

    // Notify team inbox via Resend
    try {
      const { data, error } = await resend.emails.send({
        from: 'IISER Smart Prep Feedback <noreply@iisersmartprep.space>',
        to: 'weborbitsolutions0@gmail.com',
        replyTo: userEmail || undefined,
        subject: `🚀 Student Wishlist / Feedback: ${userName || 'Active Aspirant'}`,
        html: `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:24px;border-radius:12px;border:1px solid #e2e8f0;background:#ffffff;">
            <div style="background:linear-gradient(135deg,#4f46e5,#06b6d4);padding:16px 20px;border-radius:8px;margin-bottom:20px;">
              <h2 style="color:white;margin:0;font-size:1.25rem;">🚀 Student Wishlist & Feedback</h2>
              <p style="color:rgba(255,255,255,0.9);margin:4px 0 0;font-size:0.85rem;">Submitted by an active IAT aspirant</p>
            </div>
            <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
              <tr><td style="padding:6px 0;color:#64748b;font-size:0.9rem;width:130px;"><strong>Student:</strong></td><td style="padding:6px 0;color:#0f172a;font-weight:600;">${userName || 'Anonymous'}</td></tr>
              <tr><td style="padding:6px 0;color:#64748b;font-size:0.9rem;"><strong>Email:</strong></td><td style="padding:6px 0;color:#4f46e5;">${userEmail || 'Not provided'}</td></tr>
              <tr><td style="padding:6px 0;color:#64748b;font-size:0.9rem;"><strong>Preparation Mood:</strong></td><td style="padding:6px 0;color:#0f172a;">${confidence || 'Not specified'}</td></tr>
            </table>
            <div style="background:#f8fafc;padding:14px;border-radius:8px;border-left:4px solid #4f46e5;margin-bottom:16px;">
              <p style="margin:0 0 6px;color:#475569;font-size:0.85rem;font-weight:700;text-transform:uppercase;">Top Requested Features:</p>
              <p style="margin:0;color:#0f172a;font-size:0.95rem;font-weight:600;">${priorityList || 'None selected'}</p>
            </div>
            ${notes ? `
            <div style="background:#f8fafc;padding:14px;border-radius:8px;border-left:4px solid #06b6d4;margin-bottom:16px;">
              <p style="margin:0 0 6px;color:#475569;font-size:0.85rem;font-weight:700;text-transform:uppercase;">Student Note / Wish:</p>
              <p style="margin:0;color:#0f172a;font-size:0.95rem;white-space:pre-wrap;">${notes.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
            </div>` : ''}
            <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;">
            <p style="color:#94a3b8;font-size:0.8rem;margin:0;">IISER SmartPrep Product Intelligence System</p>
          </div>
        `
      });
      if (!error && data?.id) recorded = true;
    } catch {
      console.warn('Could not send feedback notification');
    }

    if (!recorded) {
      return res.status(503).json({ success: false, error: 'Could not save feedback. Please try again.' });
    }

    res.json({ success: true, message: 'Thank you for your feedback!' });
  } catch (err) {
    console.error('User feedback error:', err);
    res.status(500).json({ error: 'Failed to record feedback' });
  }
});

// =======================
// 🔐 FORGOT PASSWORD API
// =======================
app.post('/api/forgot-password', forgotPasswordRateLimiter, async (req, res) => {
  const reqStart = Date.now();
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!email) {
      recordAuthEvent({ route: '/api/forgot-password', status: 400, latencyMs: Date.now() - reqStart, outcome: 'bad_request' });
      return res.status(400).json({ error: "Email required" });
    }

    // 1️⃣ Check user exists in our custom users table (case-insensitive normalized lookup with timeout)
    const { users, error: findErr, timedOut } = await lookupUserByEmail('id, email', email, 8000);

    if (timedOut) {
      recordAuthEvent({
        route: '/api/forgot-password',
        status: 503,
        latencyMs: Date.now() - reqStart,
        outcome: 'upstream_timeout',
        upstreamTimeout: true,
      });
      return res.status(503).json({
        error: 'Password reset service timed out while checking your account. Please try again.',
        retryable: true,
      });
    }

    if (findErr) {
      recordAuthEvent({
        route: '/api/forgot-password',
        status: 503,
        latencyMs: Date.now() - reqStart,
        outcome: 'db_unavailable',
        supabaseError: true,
      });
      return res.status(503).json({
        error: 'Authentication database temporarily unavailable. Please try again shortly.',
        retryable: true,
      });
    }

    if (!users || users.length === 0) {
      // Don't reveal if email exists — security best practice
      recordAuthEvent({ route: '/api/forgot-password', status: 200, latencyMs: Date.now() - reqStart, outcome: 'ok_unknown' });
      return res.json({ success: true });
    }

    const user = users[0];

    // 2️⃣ Generate secure random token & store only its SHA-256 digest in DB
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = hashPasswordResetToken(resetToken);
    const expiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    // 3️⃣ Store hashed token in DB
    const { error: updateErr } = await runWithTimeout(
      supabase
        .from("users")
        .update({
          reset_token: resetTokenHash,
          reset_token_expiry: expiry.toISOString()
        })
        .eq("id", user.id),
      8000
    );

    if (updateErr) {
      console.error("Failed to store reset token:", updateErr.message || updateErr.code || "DB_ERROR");
      recordAuthEvent({
        route: '/api/forgot-password',
        status: 500,
        latencyMs: Date.now() - reqStart,
        outcome: 'server_error',
        supabaseError: true,
      });
      return res.status(500).json({ error: "Server error. Please try again." });
    }

    if (!resend) {
      recordAuthEvent({ route: '/api/forgot-password', status: 503, latencyMs: Date.now() - reqStart, outcome: 'email_unconfigured' });
      return res.status(503).json({ error: "Password reset email service is temporarily unavailable." });
    }

    // 4️⃣ Send email via Resend (raw token goes ONLY in the outbound link)
    const resetLink = `https://iisersmartprep.space/reset-password?token=${resetToken}`;

    const { error: emailErr } = await runWithTimeout(
      resend.emails.send({
        from: "IISER Smart Prep <noreply@iisersmartprep.space>",
        to: user.email,
        subject: "Reset Your Password — IISER Smart Prep",
        html: `
        <div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;padding:24px;border-radius:12px;border:1px solid #e2e8f0;">
          <h2 style="color:#2563eb;">🔐 Reset Your Password</h2>
          <p>Hello,</p>
          <p>We received a request to reset your IISER Smart Prep password. Click the button below to set a new password:</p>
          <a href="${resetLink}" style="display:inline-block;margin:16px 0;padding:12px 24px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;font-weight:bold;">
            Reset Password
          </a>
          <p style="color:#64748b;font-size:0.85rem;">This link expires in <strong>1 hour</strong>. If you didn't request this, ignore this email — your account is safe.</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;">
          <p style="color:#94a3b8;font-size:0.8rem;">IISER Smart Prep | iisersmartprep.space</p>
        </div>
      `
      }),
      8000
    );

    if (emailErr) {
      console.error("Resend email error:", emailErr.message || emailErr.name || "EMAIL_ERROR");
      recordAuthEvent({ route: '/api/forgot-password', status: 500, latencyMs: Date.now() - reqStart, outcome: 'email_error' });
      return res.status(500).json({ error: "Failed to send reset email. Please try again." });
    }

    recordAuthEvent({ route: '/api/forgot-password', status: 200, latencyMs: Date.now() - reqStart, outcome: 'ok' });
    return res.json({ success: true });

  } catch (err) {
    const isTimeout = err?.code === 'UPSTREAM_TIMEOUT';
    console.error("Forgot password error:", err?.code || err?.message || "UNKNOWN_ERROR");
    recordAuthEvent({
      route: '/api/forgot-password',
      status: isTimeout ? 503 : 500,
      latencyMs: Date.now() - reqStart,
      outcome: isTimeout ? 'upstream_timeout' : 'server_error',
      upstreamTimeout: isTimeout,
    });
    res.status(isTimeout ? 503 : 500).json({
      error: isTimeout ? "Password reset service timed out. Please try again." : "Failed to send reset email. Please try again.",
      retryable: true,
    });
  }
});


// =======================
// 🔁 RESET PASSWORD API
// =======================
app.post("/api/reset-password", resetPasswordRateLimiter, async (req, res) => {
  const reqStart = Date.now();
  try {
    const { token, newPassword } = req.body || {};
    if (!token || !newPassword) {
      recordAuthEvent({ route: '/api/reset-password', status: 400, latencyMs: Date.now() - reqStart, outcome: 'bad_request' });
      return res.status(400).json({ error: "Token and new password required" });
    }
    if (String(newPassword).length < 8) {
      recordAuthEvent({ route: '/api/reset-password', status: 400, latencyMs: Date.now() - reqStart, outcome: 'bad_request' });
      return res.status(400).json({ error: "Password must be at least 8 characters long." });
    }

    const tokenHash = hashPasswordResetToken(token);
    if (!tokenHash) {
      recordAuthEvent({ route: '/api/reset-password', status: 400, latencyMs: Date.now() - reqStart, outcome: 'invalid_token' });
      return res.status(400).json({ error: "Invalid or expired token" });
    }

    // 1️⃣ Find user by hashed reset token (do not accept legacy plaintext reset tokens)
    const { data: users, error } = await runWithTimeout(
      supabase
        .from("users")
        .select("id, reset_token_expiry")
        .eq("reset_token", tokenHash)
        .limit(1),
      8000
    );

    if (error) {
      recordAuthEvent({
        route: '/api/reset-password',
        status: 503,
        latencyMs: Date.now() - reqStart,
        outcome: 'db_unavailable',
        supabaseError: true,
      });
      return res.status(503).json({ error: "Authentication service temporarily unavailable. Please try again.", retryable: true });
    }

    if (!users || users.length === 0) {
      recordAuthEvent({ route: '/api/reset-password', status: 400, latencyMs: Date.now() - reqStart, outcome: 'invalid_token' });
      return res.status(400).json({ error: "Invalid or expired token" });
    }

    const user = users[0];

    // 2️⃣ Enforce expiry uniformly without leaking existence/state difference
    if (!user.reset_token_expiry || new Date(user.reset_token_expiry) < new Date()) {
      recordAuthEvent({ route: '/api/reset-password', status: 400, latencyMs: Date.now() - reqStart, outcome: 'expired_token' });
      return res.status(400).json({ error: "Invalid or expired token" });
    }

    // 3️⃣ Hash new password
    const hashedPassword = await bcrypt.hash(String(newPassword), 10);

    // 4️⃣ Atomically update password & consume single-use token (compare-and-clear on tokenHash)
    let updateRes = await runWithTimeout(
      supabase
        .from("users")
        .update({
          password: hashedPassword,
          reset_token: null,
          reset_token_expiry: null,
          password_reset_required: false,
        })
        .eq("id", user.id)
        .eq("reset_token", tokenHash)
        .select("id"),
      8000
    );
    if (updateRes.error && isOptionalColumnError(updateRes.error)) {
      updateRes = await runWithTimeout(
        supabase
          .from("users")
          .update({
            password: hashedPassword,
            reset_token: null,
            reset_token_expiry: null,
          })
          .eq("id", user.id)
          .eq("reset_token", tokenHash)
          .select("id"),
        8000
      );
    }

    if (updateRes.error) throw updateRes.error;
    if (!Array.isArray(updateRes.data) || updateRes.data.length === 0) {
      recordAuthEvent({ route: '/api/reset-password', status: 400, latencyMs: Date.now() - reqStart, outcome: 'replayed_token' });
      return res.status(400).json({ error: "Invalid or expired token" });
    }

    recordAuthEvent({ route: '/api/reset-password', status: 200, latencyMs: Date.now() - reqStart, outcome: 'ok' });
    res.json({ message: "Password reset successful" });

  } catch (err) {
    const isTimeout = err?.code === 'UPSTREAM_TIMEOUT';
    console.error("Reset password error:", err?.code || err?.message || "UNKNOWN_ERROR");
    recordAuthEvent({
      route: '/api/reset-password',
      status: isTimeout ? 503 : 500,
      latencyMs: Date.now() - reqStart,
      outcome: isTimeout ? 'upstream_timeout' : 'server_error',
      upstreamTimeout: isTimeout,
    });
    res.status(isTimeout ? 503 : 500).json({
      error: isTimeout ? "Password reset service timed out. Please try again." : "Reset failed",
      retryable: isTimeout,
    });
  }
});

// 🔐 CHANGE PASSWORD API (PROTECTED)
app.post("/api/change-password", authMiddleware, changePasswordRateLimiter, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized access" });
    }
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Current password and new password are required" });
    }
    if (String(newPassword).length < 8) {
      return res.status(400).json({ error: "New password must be at least 8 characters long." });
    }

    // 1. Fetch user from DB
    const { data: user, error } = await supabase
      .from("users")
      .select("password")
      .eq("id", userId)
      .single();

    if (error || !user) {
      return res.status(404).json({ error: "User not found" });
    }

    // 2. Verify current password
    const isMatch = typeof user.password === "string" && user.password.length > 0
      ? await bcrypt.compare(String(currentPassword), user.password)
      : false;
    if (!isMatch) {
      return res.status(400).json({ error: "Incorrect current password" });
    }

    // 3. Hash new password
    const hashedPassword = await bcrypt.hash(String(newPassword), 10);

    // 4. Update password in DB
    let { error: updateError } = await supabase
      .from("users")
      .update({ password: hashedPassword, password_reset_required: false })
      .eq("id", userId);
    if (updateError && isOptionalColumnError(updateError)) {
      const retry = await supabase.from("users").update({ password: hashedPassword }).eq("id", userId);
      updateError = retry.error;
    }

    if (updateError) {
      throw updateError;
    }

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Change password error:", err);
    res.status(500).json({ error: "Failed to update password" });
  }
});

// =======================
// 👤 UPDATE PROFILE (NAME) API
// =======================
app.post("/api/update-profile", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    const userEmail = req.user.email;
    const { name } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ error: "Valid name is required" });
    }

    const trimmedName = name.trim();
    if (trimmedName.length > 60) {
      return res.status(400).json({ error: "Name must be 60 characters or less" });
    }

    let query = supabase.from("users").update({ name: trimmedName });

    if (userId) {
      query = query.eq("id", userId);
    } else if (userEmail) {
      query = query.eq("email", userEmail);
    } else {
      return res.status(401).json({ error: "Unauthorized user identity" });
    }

    const { data, error } = await query.select("id, name, email, plan, is_pro").single();

    if (error) {
      console.error("Update profile DB error:", error);
      return res.status(500).json({ error: "Database error while updating profile" });
    }

    res.json({
      message: "Profile updated successfully",
      user: data
    });
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

const {
  classifyStudyPlanRow,
  buildUpsertStudyPlanPayload,
} = require('./services/studyPlanService');

// ==============================================================================
// 🎯 USER STUDY PLAN CLOUD SYNC APIS (Cross-Device Persistence)
// ==============================================================================
app.get("/api/user/study-plan", authMiddleware, async (req, res) => {
  try {
    let userId = req.user.id || req.user.userId;
    if (!userId && req.user.email) {
      const { data: u } = await supabase.from("users").select("id").eq("email", req.user.email).maybeSingle();
      if (u) userId = u.id;
    }

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: User ID not found" });
    }

    const { data, error } = await supabase
      .from("user_study_plans")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.warn("[study-plan GET] DB error:", error.message);
      return res.status(503).json({
        success: false,
        exists: false,
        error: "Unable to load study plan preferences right now.",
        notice: error.message
      });
    }

    const classified = classifyStudyPlanRow(data);
    res.json({
      success: true,
      ...classified
    });
  } catch (err) {
    console.error("[study-plan GET] error:", err);
    res.status(500).json({ error: "Failed to retrieve study plan", details: err.message });
  }
});

app.post("/api/user/study-plan", authMiddleware, async (req, res) => {
  try {
    let userId = req.user.id || req.user.userId;
    if (!userId && req.user.email) {
      const { data: u } = await supabase.from("users").select("id").eq("email", req.user.email).maybeSingle();
      if (u) userId = u.id;
    }

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized: User ID not found" });
    }

    const { data: existingRow, error: existingErr } = await supabase
      .from("user_study_plans")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (existingErr) {
      console.warn("[study-plan POST] pre-read DB error:", existingErr.message);
      return res.status(503).json({
        success: false,
        cloudSynced: false,
        error: "Unable to save study plan right now.",
        notice: existingErr.message
      });
    }

    const built = buildUpsertStudyPlanPayload({
      userId,
      existingRow,
      body: req.body,
      nowIso: new Date().toISOString()
    });

    if (built.error) {
      return res.status(built.status || 400).json({
        error: built.error,
        ...(built.code ? { code: built.code } : {}),
      });
    }

    if (built.skipOverwrite) {
      return res.json({
        success: true,
        cloudSynced: true,
        skipped: true,
        ...built.existingState
      });
    }

    const { error } = await supabase
      .from("user_study_plans")
      .upsert(built.upsertPayload, { onConflict: "user_id" })
      .select()
      .maybeSingle();

    if (error) {
      console.warn("[study-plan POST] DB error:", error.message);
      return res.status(503).json({
        success: false,
        cloudSynced: false,
        error: "Failed to sync study plan to cloud",
        notice: error.message,
        updatedAt: built.upsertPayload.updated_at
      });
    }

    res.json({
      success: true,
      cloudSynced: true,
      confirmed: built.confirmed,
      personalisationStatus: built.personalisationStatus,
      ...(built.confirmedAt ? { confirmedAt: built.confirmedAt } : {}),
      ...(built.onboardingPreferences ? { onboardingPreferences: built.onboardingPreferences } : {}),
      ...(built.plan ? { plan: built.plan } : {}),
      message: "Study plan synced successfully to cloud",
      updatedAt: built.upsertPayload.updated_at
    });
  } catch (err) {
    console.error("[study-plan POST] error:", err);
    res.status(500).json({ error: "Failed to save study plan", details: err.message });
  }
});

// =======================
// 👤 GET USER INFO API
// =======================
app.get("/api/me", async (req, res) => {
  const startedAt = Date.now();
  const track = (status, outcome, extra = {}) =>
    recordAuthEvent({ route: "/api/me", status, latencyMs: Date.now() - startedAt, outcome, ...extra });
  let decoded;
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      track(401, "missing_token");
      return res.status(401).json({ error: "No token" });
    }
    const token = authHeader.split(" ")[1];
    decoded = verifyAuthJwt(token);
  } catch (err) {
    track(401, "invalid_token");
    return res.status(401).json({ error: "Invalid token" });
  }

  try {
    const { users, error, timedOut } = await lookupUserByEmail(
      "email, name, plan, is_pro, plan_expiry, created_at, payment_id",
      decoded.email
    );
    if (error) {
      track(503, timedOut ? "upstream_timeout" : "supabase_error", {
        supabaseError: !timedOut,
        upstreamTimeout: timedOut,
      });
      return res.status(503).json({ error: "Profile service temporarily unavailable", retryable: true });
    }
    if (!users.length) {
      track(404, "not_found");
      return res.status(404).json({ error: "User not found" });
    }
    track(200, "ok");
    return res.json(users[0]);
  } catch (err) {
    track(500, "unexpected_error");
    return res.status(500).json({ error: "Failed to load profile" });
  }
});

// =======================
// 🔄 CHECK PRO STATUS (re-sync from DB)
// =======================
app.get("/api/check-pro-status", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    const normalizedEmail = normalizeEmail(req.user.email);
    let data = null;
    let error = null;

    if (userId) {
      const byId = await supabase
        .from("users")
        .select("email, plan, is_pro, plan_expiry, created_at")
        .eq("id", userId)
        .maybeSingle();
      data = byId.data;
      error = byId.error;
    }
    if (!data && normalizedEmail) {
      const byEmail = await lookupUserByEmail(
        "email, plan, is_pro, plan_expiry, created_at",
        normalizedEmail
      );
      data = byEmail.users?.[0] || null;
      if (!error) error = byEmail.error;
    }

    if (error || !data) {
      return res.status(404).json({ error: "User not found" });
    }

    const entitlement = resolveEntitlementSnapshot(data);
    return res.json({
      isPro: entitlement.isPro,
      status: entitlement.status,
      planId: entitlement.planId,
      startedAt: entitlement.startedAt,
      expiresAt: entitlement.expiresAt,
      daysRemaining: entitlement.daysRemaining,
      plan: entitlement.plan,
      is_pro: entitlement.is_pro,
    });
  } catch (err) {
    console.error("check-pro-status error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// =======================
// 🔧 ADMIN: MANUALLY FIX PRO USERS
// =======================
app.post("/api/admin/fix-pro", adminSecretRateLimiter, async (req, res) => {
  const { adminKey, email } = req.body || {};

  // Require configured ADMIN_SECRET and constant-time match (prevents undefined === undefined bypass)
  if (!constantTimeSecretMatch(adminKey, process.env.ADMIN_SECRET)) {
    return res.status(403).json({ error: "Forbidden" });
  }

  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    return res.status(400).json({ error: "email required" });
  }

  try {
    const { users } = await lookupUserByEmail("id, email", normalizedEmail);
    const targetUser = users?.[0];
    if (!targetUser) {
      return res.status(404).json({ error: "User not found" });
    }

    let { error } = await supabase
      .from("users")
      .update({ plan: "PRO", is_pro: true, entitlement_source: "admin_grant" })
      .eq("id", targetUser.id);
    if (error && isOptionalColumnError(error)) {
      const retry = await supabase
        .from("users")
        .update({ plan: "PRO", is_pro: true })
        .eq("id", targetUser.id);
      error = retry.error;
    }

    if (error) throw error;

    console.log(`Admin manually upgraded ${targetUser.email} to PRO`);
    return res.json({ success: true, message: `${targetUser.email} upgraded to PRO` });
  } catch (err) {
    console.error("Admin fix-pro error:", err);
    return res.status(500).json({ error: "Failed to upgrade user" });
  }
});

app.post("/api/ai-explain", authMiddleware, async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question required" });
    }

    const prompt = `
You are an IISER IAT exam expert.

Explain the solution below in max 5 steps and max 120 words.
No extra theory.

Question:
${question}
`;

    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          inputs: `
You are an IISER IAT exam expert.

Explain the solution to the following question in detailed steps using simple HTML formatting.
Use <b>Step 1: [Title]</b><br>[Content] format.
Use <br> for new lines.
Do not use markdown.

Question:
${question}
` })
      }
    );

    const data = await response.json();
    console.log("HF RAW RESPONSE =>", data);

    let explanation = "No response";

    // Case 1: array response
    if (Array.isArray(data) && data[0]?.generated_text) {
      explanation = data[0].generated_text;
    }

    // Case 2: direct generated_text
    else if (data.generated_text) {
      explanation = data.generated_text;
    }

    // Case 3: outputs array
    else if (data.outputs && data.outputs[0]?.text) {
      explanation = data.outputs[0].text;
    }

    // Case 4: model loading
    else if (data.error && data.estimated_time) {
      explanation = "⏳ AI is warming up. Please try again in a few seconds.";
    }

    res.json({ explanation });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI error" });
  }
});

// =======================
// 🤖 AI TUTOR CHAT PROXY (NVIDIA AI)
// =======================
// Rate limit tracker: { "ip_YYYY-MM-DD": count }
const chatUsage = new Map();
const DAILY_LIMIT = 30;
const MAX_TOKENS = 1500; // ample tokens for complete derivations & step-by-step solutions

const IISER_SYSTEM_PROMPT = BASE_IISER_SYSTEM_PROMPT;

// ── Smart AI Insights (Isolated Module) ───────────────────
require("./ai_insights")(app, authMiddleware);

app.post("/api/ai-chat", async (req, res) => {
  try {
    // ── Rate limiting by IP ──────────────────────────
    const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
    const day = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
    const key = `${ip}_${day}`;

    const used = chatUsage.get(key) || 0;
    if (used >= DAILY_LIMIT) {
      return res.status(429).json({
        error: `Daily limit of ${DAILY_LIMIT} questions reached. Come back tomorrow! 🌙`
      });
    }
    chatUsage.set(key, used + 1);

    // Clean up old keys every 500 requests to avoid memory leak
    if (chatUsage.size > 500) {
      for (const [k] of chatUsage) {
        if (!k.endsWith(day)) chatUsage.delete(k);
      }
    }

    // ── Build messages with enforced system prompt, scientific guardrails, mode & user context ───
    const { messages, userContext, style, subject } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "messages array required" });
    }

    const fullMessages = buildAiTutorMessages({
      messages,
      userContext,
      explicitMode: style,
      explicitSubject: subject,
    });

    // ── Call NVIDIA AI (or DeepSeek fallback) ─────────
    const nvidiaKey = process.env.NVIDIA_API_KEY;
    const nvidiaModel = process.env.NVIDIA_MODEL || "nvidia/nemotron-3.5-lightning-30b-a3b";

    const isNvidia = !!nvidiaKey && nvidiaKey.startsWith("nvapi-");
    const apiUrl = isNvidia 
      ? "https://integrate.api.nvidia.com/v1/chat/completions" 
      : "https://api.deepseek.com/v1/chat/completions";
    const apiKey = isNvidia ? nvidiaKey : process.env.DEEPSEEK_API_KEY;
    const model = isNvidia ? nvidiaModel : "deepseek-chat";

    if (!apiKey || apiKey === "your_deepseek_api_key_here") {
      return res.status(503).json({ error: "AI Tutor is temporarily unavailable." });
    }

    const requestBody = {
      model: model,
      messages: fullMessages,
      stream: true,
      max_tokens: MAX_TOKENS
    };
    if (isNvidia && model.includes("nemotron")) {
      requestBody.chat_template_kwargs = { enable_thinking: false };
    }

    const aiRes = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    if (!aiRes.ok) {
      const err = await aiRes.json().catch(() => ({}));
      console.error("[AI Tutor Error]", aiRes.status, err);
      return res.status(aiRes.status).json({ error: err.detail || err.error?.message || "AI Tutor service error" });
    }

    // ── Stream response to browser ───────────────────
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Daily-Remaining", String(DAILY_LIMIT - used - 1));

    // Pump Web ReadableStream chunks to the Express response
    const reader = aiRes.body.getReader();
    const pump = async () => {
      while (true) {
        const { done, value } = await reader.read();
        if (done) { res.end(); break; }
        res.write(value);
      }
    };
    pump().catch(err => {
      console.error("Stream pump error:", err);
      res.end();
    });

  } catch (err) {
    console.error("AI Chat proxy error:", err);
    res.status(500).json({ error: "AI service unavailable. Please try again." });
  }
});


// ========================================================
// 📊 PHASE 2: MOCK RESULT & PROGRESS TRACKING APIs
// ========================================================

// 1️⃣ SAVE MOCK RESULT — Disabled legacy client-scored write surface
app.post("/api/save-result", authMiddleware, async (req, res) => {
  return res.status(403).json({
    success: false,
    code: "CLIENT_SCORING_DISABLED",
    error: "Direct client score submission is disabled. Submit answers via server-graded assessment endpoints."
  });
});

// 1.5️⃣ SUBMIT COMPLETED MOCK TEST (PROTECTED)
app.post("/api/mock/submit", authMiddleware, mockAccessMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const result = await mockSubmission.submitMock(userId, req.body);
    invalidateAttemptDataCache(userId);

    res.json({
      success: true,
      ...result
    });

  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ error: error.message });
    }
    console.error("Mock submit endpoint error:", error);
    res.status(500).json({ error: "Failed to submit mock result" });
  }
});

// SUBMITTED MOCK TESTS HISTORY (PROTECTED)
app.get("/api/mock/history", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const result = await mockHistory.getHistory(userId);
    res.json(result);
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ error: error.message });
    }
    console.error("Mock history endpoint error:", error);
    res.status(500).json({ error: "Failed to fetch mock history" });
  }
});

// HISTORICAL MOCK ATTEMPT QUESTIONS DETAILS (PROTECTED)
app.get("/api/mock/attempts/:resultId", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const result = await mockHistory.getAttemptDetails(userId, req.params.resultId);
    res.json(result);
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ error: error.message });
    }
    console.error("Mock attempts endpoint error:", error);
    res.status(500).json({ error: "Failed to fetch mock attempt details" });
  }
});

// MOCK PERFORMANCE ANALYTICS (PROTECTED)
app.get("/api/mock/analytics", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const [resultsRes, attemptsRes] = await Promise.all([
      supabase
        .from("mock_results")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: true })
        .order("id", { ascending: true }),
      supabase
        .from("mock_question_attempts")
        .select("*")
        .eq("user_id", userId)
    ]);

    if (resultsRes.error) throw resultsRes.error;
    if (attemptsRes.error) throw attemptsRes.error;

    const validResults = (resultsRes.data || []).filter(isFullMockResult);
    const validResultIds = new Set(validResults.map(r => r.id));
    const filteredAttempts = (attemptsRes.data || []).filter(a =>
      a &&
      (validResultIds.has(a.mock_result_id) ||
        (a.mock_id !== "quick_mock" &&
          !String(a.mock_id || "").startsWith("qm_") &&
          !String(a.mock_id || "").startsWith("lesson_") &&
          !isPyqAttempt(a)))
    );

    const result = mockAnalytics.calculateAnalytics(validResults, filteredAttempts);
    res.json(result);
  } catch (error) {
    console.error("Mock analytics endpoint error:", error);
    res.status(500).json({ error: "Failed to fetch mock analytics" });
  }
});

// MOCK PERFORMANCE BASED LEARNING ACTIONS (PROTECTED)
app.get("/api/mock/learning-actions", authMiddleware, requirePro, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: attempts, error } = await supabase
      .from("mock_question_attempts")
      .select("*")
      .eq("user_id", userId);

    if (error) throw error;

    const result = mockLearningActions.calculateLearningActions(attempts);
    res.json(result);
  } catch (error) {
    console.error("Mock learning actions endpoint error:", error);
    res.status(500).json({ error: "Failed to fetch mock learning actions" });
  }
});

// GET MOCK RESULT ANALYSIS V2 (PROTECTED)
app.get("/api/mock/results/:resultId/analysis", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    const { resultId } = req.params;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    if (!resultId) {
      return res.status(400).json({ error: "Missing resultId" });
    }

    const analysis = await mockResultAnalysis.analyzeMockResult(userId, resultId);
    res.json(analysis);
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ error: error.message });
    }
    console.error("Mock result analysis endpoint error:", error);
    res.status(500).json({ error: "We couldn't load your result analysis." });
  }
});

// 2️⃣ GET USER PROGRESS — all attempts (PROTECTED)
app.get("/api/user-progress/:user_id", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id || req.user.userId;
    if (req.params.user_id && String(req.params.user_id) !== String(user_id)) {
      return res.status(403).json({ error: "Forbidden: cannot inspect another student's progress" });
    }
    const { limit = 50 } = req.query;

    const { data, error } = await supabase
      .from("mock_results")
      .select("*")
      .eq("user_id", user_id)
      .order("created_at", { ascending: false })
      .limit(parseInt(limit));

    if (error) throw error;

    const filteredData = (data || []).filter(isFullMockResult);
    res.json({ success: true, data: filteredData });

  } catch (error) {
    console.error("Progress fetch error:", error);
    res.status(500).json({ error: "Failed to retrieve user progress" });
  }
});

// 3️⃣ GET USER STATISTICS (PROTECTED)
app.get("/api/user-stats/:user_id", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id || req.user.userId;
    if (req.params.user_id && String(req.params.user_id) !== String(user_id)) {
      return res.status(403).json({ error: "Forbidden: cannot inspect another student's statistics" });
    }

    const { data: rawResults, error } = await supabase
      .from("mock_results")
      .select("*")
      .eq("user_id", user_id)
      .order("created_at", { ascending: true });

    if (error) throw error;

    const results = (rawResults || []).filter(isFullMockResult);

    if (!results || results.length === 0) {
      return res.json({
        success: true,
        stats: {
          total_attempts: 0,
          best_score: 0,
          avg_score: "0.00",
          total_correct: 0,
          total_wrong: 0,
          accuracy: "0.00",
          improvement: 0,
          recent_trend: "insufficient_data"
        }
      });
    }

    const totalCorrectAll = results.reduce((sum, r) => sum + (r.correct || 0), 0);
    const totalAnsweredAll = results.reduce((sum, r) => sum + (r.correct || 0) + (r.wrong || 0), 0);

    const stats = {
      total_attempts: results.length,
      best_score: Math.max(...results.map(r => r.score)),
      worst_score: Math.min(...results.map(r => r.score)),
      avg_score: (results.reduce((sum, r) => sum + r.score, 0) / results.length).toFixed(2),
      total_correct: totalCorrectAll,
      total_wrong: results.reduce((sum, r) => sum + (r.wrong || 0), 0),
      accuracy: totalAnsweredAll > 0
        ? ((totalCorrectAll / totalAnsweredAll) * 100).toFixed(2)
        : "0.00",
      improvement: calculateImprovement(results),
      recent_trend: getRecentTrend(results)
    };

    res.json({ success: true, stats });

  } catch (error) {
    console.error("Stats fetch error:", error);
    res.status(500).json({ error: "Failed to retrieve user statistics" });
  }
});

// 3️⃣.5️⃣ GET DASHBOARD SUMMARY (PROTECTED)
app.get("/api/dashboard-summary", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id || req.user.userId;
    if (!user_id) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // 1. Fetch user name & email
    const { data: user, error: userError } = await supabase
      .from("users")
      .select("name, email")
      .eq("id", user_id)
      .single();

    if (userError && userError.code !== 'PGRST116') {
      throw userError;
    }

    // 2. Fetch mock results, quiz attempts, per-question mock attempts, lesson sessions, revisions & recovery events in parallel
    const [mockResultsRes, quizAttemptsRes, mockQuestionRes, lessonSessionsRes, revisionsRes, recoveryEventsRes] = await Promise.all([
      supabase.from("mock_results").select("*").eq("user_id", user_id).order("created_at", { ascending: false }),
      supabase.from("chapter_quiz_attempts").select("*").eq("user_id", user_id),
      supabase.from("mock_question_attempts").select("mock_result_id, question_id, subject, selected_answer, is_correct, mock_id").eq("user_id", user_id),
      supabase.from("student_lesson_sessions").select("*").eq("user_id", user_id),
      supabase.from("student_revisions").select("*").eq("user_id", user_id).eq("status", "completed"),
      recoveryLifecycleService.fetchUserRecoveryEvents(supabase, user_id)
    ]);

    if (mockResultsRes.error) throw mockResultsRes.error;
    if (quizAttemptsRes.error) throw quizAttemptsRes.error;

    const results = (mockResultsRes.data || []).filter(r => r && r.mock_id !== 'quick_mock' && !(r.mock_id && r.mock_id.startsWith('qm_')));
    const quizAttempts = quizAttemptsRes.data || [];
    const mockQuestionAttempts = ((!mockQuestionRes.error && mockQuestionRes.data) ? mockQuestionRes.data : [])
      .filter(qa => qa && qa.mock_id !== 'quick_mock' && !(qa.mock_id && qa.mock_id.startsWith('qm_')));
    const lessonSessions = (!lessonSessionsRes.error && lessonSessionsRes.data) ? lessonSessionsRes.data : [];
    const revisions = (!revisionsRes.error && revisionsRes.data) ? revisionsRes.data : [];
    const recoveryEvents = Array.isArray(recoveryEventsRes) ? recoveryEventsRes : [];

    const weekly_goal_evidence = buildWeeklyGoalEvidence({
      mockResults: results,
      mockQuestionAttempts,
      quizAttempts,
      lessonSessions,
      revisions,
      recoveryEvents,
      inMemoryModes: pyqSessionModes,
    });

    // 3. Separate mock tests from lessons
    const lessonResults = results.filter(r =>
      r.mock_title === 'SMART_LESSON' ||
      (r.mock_id && r.mock_id.startsWith('lesson_'))
    );
    const mockTests = results.filter(r =>
      r.score !== undefined &&
      r.score !== null &&
      r.mock_title !== 'SMART_LESSON' &&
      !(r.mock_id && r.mock_id.startsWith('lesson_')) &&
      !(r.mock_id && r.mock_id.startsWith('pyq_')) &&
      r.mock_id !== 'quick_mock'
    );
    const fullMocks = mockTests.filter(r => !(r.mock_id && r.mock_id.startsWith('qm_')));

    // 4. Canonical Study Streak & Date-Stamped Qualifying Activity Events (Asia/Kolkata)
    const streakInfo = calculateStudyStreak({
      mockResults: results,
      parentAttempts: quizAttempts,
      lessonSessions,
      revisions,
      now: new Date()
    });
    const streak_days = streakInfo.currentStreak;

    // 5. Mock test stats
    const total_attempts = mockTests.length;
    const pyq_attempts = results.filter(r => r.mock_id && r.mock_id.startsWith('pyq_')).length;
    const best_score = fullMocks.length > 0 ? Math.max(...fullMocks.map(r => r.score)) : 0;
    const totalCorrect = mockTests.reduce((sum, r) => sum + (r.correct || 0), 0);
    const totalAnswered = mockTests.reduce((sum, r) => sum + (r.correct || 0) + (r.wrong || 0), 0);
    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const last_mock_date = mockTests.length > 0 ? mockTests[0].created_at : null;
    const recentMocks = fullMocks.slice(0, 5).map(m => ({ 
      score: m.score, 
      date: m.created_at 
    })).reverse(); // order ascending for charts typically

    // 6. Smart lesson stats (merge legacy mock_results lesson_ rows and student_lesson_sessions completed rows)
    const completedLessonsSet = new Set();
    lessonResults.forEach(l => {
      if (!l.mock_id) return;
      completedLessonsSet.add(l.mock_id.startsWith('lesson_') ? l.mock_id : `lesson_${l.mock_id}`);
    });
    lessonSessions.forEach(s => {
      if (isModuleMetaSession(s)) return;
      if (s.status === 'completed' && s.chapter_id) {
        const cleanId = String(s.chapter_id).replace(/^lesson_/, '');
        completedLessonsSet.add(`lesson_${cleanId}`);
      }
    });
    const lesson_module_progress = extractModuleProgressMap(lessonSessions);
    const completed_lessons = Array.from(completedLessonsSet);
    const resultStudySeconds = results.reduce((sum, r) => sum + Math.max(0, Number(r.time_taken) || 0), 0);
    const quizStudySeconds = quizAttempts.reduce((sum, q) => sum + Math.max(0, Number(q.total_time_seconds) || 0), 0);
    const total_study_time = resultStudySeconds + quizStudySeconds;

    // 7. Subject-wise performance & unified assessment accuracy (excluding skips)
    const subjectStats = {};
    const mockTestResultIds = new Set(mockTests.map(m => m.id).filter(Boolean));
    const questionRowsForMocks = mockQuestionAttempts.filter(qa =>
      qa &&
      mockTestResultIds.has(qa.mock_result_id) &&
      !(qa.mock_id && (qa.mock_id.startsWith('pyq_') || qa.mock_id.startsWith('lesson_')))
    );

    if (questionRowsForMocks.length > 0) {
      questionRowsForMocks.forEach(qa => {
        const subject = qa.subject;
        if (!subject || subject === 'Unknown') return;
        const isAnswered = qa.selected_answer !== null && qa.selected_answer !== undefined && qa.selected_answer !== -1;
        if (!subjectStats[subject]) {
          subjectStats[subject] = { attemptIds: new Set(), total_correct: 0, total_answered: 0, quizCount: 0, quizCorrect: 0, quizAnswered: 0 };
        }
        subjectStats[subject].attemptIds.add(qa.mock_result_id);
        if (isAnswered) {
          subjectStats[subject].total_answered++;
          if (qa.is_correct) subjectStats[subject].total_correct++;
        }
      });
    } else {
      mockTests.forEach(result => {
        const subject = result.subject || "General";
        if (!subjectStats[subject]) {
          subjectStats[subject] = { attemptIds: new Set(), total_correct: 0, total_answered: 0, quizCount: 0, quizCorrect: 0, quizAnswered: 0 };
        }
        if (result.id) subjectStats[subject].attemptIds.add(result.id);
        else subjectStats[subject].attemptIds.add(`row_${subjectStats[subject].attemptIds.size}`);
        subjectStats[subject].total_correct += result.correct || 0;
        subjectStats[subject].total_answered += (result.correct || 0) + (result.wrong || 0);
      });
    }

    let quiz_attempts_count = 0;
    let quizCorrectTotal = 0;
    let quizAnsweredTotal = 0;
    quizAttempts.forEach(qa => {
      quiz_attempts_count++;
      const corr = qa.correct_answers || 0;
      const wrong = qa.wrong_answers || 0;
      const answered = corr + wrong;
      quizCorrectTotal += corr;
      quizAnsweredTotal += answered;
      const subj = qa.subject;
      if (!subj || subj === 'Unknown') return;
      if (!subjectStats[subj]) {
        subjectStats[subj] = { attemptIds: new Set(), total_correct: 0, total_answered: 0, quizCount: 0, quizCorrect: 0, quizAnswered: 0 };
      }
      subjectStats[subj].quizCount += 1;
      subjectStats[subj].quizCorrect += corr;
      subjectStats[subj].quizAnswered += answered;
    });

    const quiz_accuracy = quizAnsweredTotal > 0 ? Math.round((quizCorrectTotal / quizAnsweredTotal) * 100) : null;
    const overall_assessed_questions = totalAnswered + quizAnsweredTotal;
    const overall_assessed_accuracy = overall_assessed_questions > 0
      ? Math.round(((totalCorrect + quizCorrectTotal) / overall_assessed_questions) * 100)
      : null;

    const subject_performance = Object.entries(subjectStats)
      .filter(([, stats]) => (stats.total_answered + stats.quizAnswered) > 0)
      .map(([subject, stats]) => {
        const combinedAnswered = stats.total_answered + stats.quizAnswered;
        const combinedCorrect = stats.total_correct + stats.quizCorrect;
        return {
          subject,
          attempts: stats.attemptIds.size,
          mockAccuracy: stats.total_answered > 0 ? Math.round((stats.total_correct / stats.total_answered) * 100) : null,
          quizAttempts: stats.quizCount,
          quizAccuracy: stats.quizAnswered > 0 ? Math.round((stats.quizCorrect / stats.quizAnswered) * 100) : null,
          assessedQuestions: combinedAnswered,
          accuracy: combinedAnswered > 0 ? Math.round((combinedCorrect / combinedAnswered) * 100) : 0
        };
      });

    res.json({
      name: user?.name || user?.email?.split('@')[0] || "Aspirant",
      accuracy,
      total_attempts,
      quiz_attempts_count,
      quiz_accuracy,
      quiz_questions_answered: quizAnsweredTotal,
      overall_assessed_accuracy,
      overall_assessed_questions,
      pyq_attempts,
      weekly_goal_evidence,
      streak_days,
      streak: {
        currentStreak: streakInfo.currentStreak,
        longestStreak: streakInfo.longestStreak,
        lastQualifyingActivityDate: streakInfo.lastQualifyingActivityDate,
        hasStudiedToday: streakInfo.hasStudiedToday,
        timezone: streakInfo.timezone
      },
      completed_lesson_events: streakInfo.events.lessonEvents,
      quiz_attempt_events: streakInfo.events.quizEvents,
      mock_attempt_dates: streakInfo.events.mockDates,
      pyq_attempt_dates: streakInfo.events.pyqDates,
      revision_completion_events: streakInfo.events.revisionEvents,
      best_score,
      subject_performance,
      last_mock_date,
      recentMocks,
      completed_lessons,
      lesson_module_progress,
      total_study_time
    });

  } catch (error) {
    console.error("Dashboard summary error:", error);
    res.status(500).json({ error: "Failed to retrieve dashboard summary" });
  }
});


// 4️⃣ GET SUBJECT-WISE PERFORMANCE (PROTECTED)
app.get("/api/subject-performance/:user_id", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id || req.user.userId;
    if (req.params.user_id && String(req.params.user_id) !== String(user_id)) {
      return res.status(403).json({ error: "Forbidden: cannot inspect another student's performance" });
    }

    const { data, error } = await supabase
      .from("mock_results")
      .select("subject, score, correct, total_questions")
      .eq("user_id", user_id);

    if (error) throw error;

    const subjectStats = {};
    data.forEach(result => {
      const subject = result.subject || "General";
      if (!subjectStats[subject]) {
        subjectStats[subject] = { attempts: 0, total_score: 0, total_correct: 0, total_questions: 0 };
      }
      subjectStats[subject].attempts++;
      subjectStats[subject].total_score += result.score || 0;
      subjectStats[subject].total_correct += result.correct || 0;
      subjectStats[subject].total_questions += result.total_questions || 0;
    });

    const performance = Object.entries(subjectStats).map(([subject, stats]) => ({
      subject,
      attempts: stats.attempts,
      avg_score: stats.attempts > 0 ? (stats.total_score / stats.attempts).toFixed(2) : "0.00",
      accuracy: stats.total_questions > 0
        ? ((stats.total_correct / stats.total_questions) * 100).toFixed(2)
        : "0.00"
    }));

    res.json({ success: true, performance });

  } catch (error) {
    console.error("Subject performance error:", error);
    res.status(500).json({ error: "Failed to retrieve subject-wise performance" });
  }
});

// ── Helper: Upsert aggregated user_stats ────────────────
async function updateUserStats(user_id) {
  try {
    const { data } = await supabase
      .from("mock_results")
      .select("score, correct, total_questions")
      .eq("user_id", user_id);

    if (!data || data.length === 0) return;

    const stats = {
      user_id,
      total_mocks: data.length,
      best_score: Math.max(...data.map(r => r.score)),
      avg_score: parseFloat((data.reduce((sum, r) => sum + r.score, 0) / data.length).toFixed(2)),
      total_correct: data.reduce((sum, r) => sum + (r.correct || 0), 0),
      total_questions: data.reduce((sum, r) => sum + (r.total_questions || 0), 0)
    };

    await supabase.from("user_stats").upsert([stats], { onConflict: "user_id" });
  } catch (err) {
    console.error("updateUserStats error:", err);
  }
}

// ── Helper: Improvement % ────────────────────────────────
function calculateImprovement(results) {
  if (results.length < 2) return 0;
  const sorted = [...results].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  const first = sorted[0].score;
  const last = sorted[sorted.length - 1].score;
  if (first === 0) return 0; // ✅ Fix division-by-zero
  return parseFloat(((last - first) / first * 100).toFixed(2));
}

// ── Helper: Recent trend (last 5 vs prior 5) ─────────────
function getRecentTrend(results) {
  if (results.length < 2) return "insufficient_data";
  const sorted = [...results].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const recent = sorted.slice(0, 5);
  const older = sorted.slice(5, 10);
  if (older.length === 0) return "insufficient_data";

  const avgRecent = recent.reduce((sum, r) => sum + r.score, 0) / recent.length;
  const avgOlder = older.reduce((sum, r) => sum + r.score, 0) / older.length;

  if (avgRecent > avgOlder + 5) return "improving";
  if (avgRecent < avgOlder - 5) return "declining";
  return "stable";
}


// In-flight double-submission guard per (user_id, submission_id)
const inFlightQuizSubmissions = new Map();

function buildCompletedRevisionsMap(rows) {
  const map = {};
  (Array.isArray(rows) ? rows : []).forEach(r => {
    if (!r || !r.chapter_id || r.status !== "completed") return;
    const ts = r.completed_at || r.started_at || r.created_at;
    if (!ts) return;
    const prev = map[r.chapter_id];
    if (!prev || Date.parse(ts) > Date.parse(prev)) {
      map[r.chapter_id] = ts;
    }
  });
  return map;
}

// 3️⃣ SAVE CHAPTER QUIZ ATTEMPT (PROTECTED)
app.post("/api/chapter-quiz/submit", authMiddleware, quizSubmitRateLimiter, quizAccess, async (req, res) => {
  let inflightKey = null;
  let resolveInflight = null;
  try {
    const {
      submission_id,
      chapter_id,
      subject,
      started_at,
      completed_at,
      questions
    } = req.body;

    const user_id = req.user.id || req.user.userId;

    // --- 1. Basic Ingestion Payload Validation ---
    if (!submission_id || typeof submission_id !== "string") {
      return res.status(400).json({ error: "submission_id must be a valid non-empty string" });
    }
    if (!chapter_id || typeof chapter_id !== "string") {
      return res.status(400).json({ error: "chapter_id must be a valid non-empty string" });
    }
    const VALID_SUBJECTS = ["Physics", "Chemistry", "Biology", "Mathematics"];
    if (!subject || !VALID_SUBJECTS.includes(subject)) {
      return res.status(400).json({ error: `subject must be one of ${JSON.stringify(VALID_SUBJECTS)}` });
    }
    if (!started_at || isNaN(Date.parse(started_at))) {
      return res.status(400).json({ error: "started_at must be a valid ISO date string" });
    }
    if (!completed_at || isNaN(Date.parse(completed_at))) {
      return res.status(400).json({ error: "completed_at must be a valid ISO date string" });
    }
    if (new Date(completed_at) < new Date(started_at)) {
      return res.status(400).json({ error: "completed_at cannot be earlier than started_at" });
    }
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: "questions must be a non-empty array" });
    }

    // --- 2. Detailed Question-Level Validation ---
    const total_questions = questions.length;
    let correct_answers = 0;
    let wrong_answers = 0;
    let unanswered_answers = 0;
    let total_time_seconds = 0;

    const seenQuestionIds = new Set();
    const seenOrders = new Set();

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question_id || typeof q.question_id !== "string") {
        return res.status(400).json({ error: `question_id is required at index ${i}` });
      }
      if (seenQuestionIds.has(q.question_id)) {
        return res.status(400).json({ error: `Duplicate question_id: ${q.question_id}` });
      }
      seenQuestionIds.add(q.question_id);

      if (!q.topic_id || typeof q.topic_id !== "string") {
        return res.status(400).json({ error: `topic_id is required for question ${q.question_id}` });
      }

      const VALID_DIFFICULTIES = ["easy", "medium", "hard"];
      if (!q.difficulty || !VALID_DIFFICULTIES.includes(q.difficulty)) {
        return res.status(400).json({ error: `difficulty must be one of ${JSON.stringify(VALID_DIFFICULTIES)} for question ${q.question_id}` });
      }

      // correctAnswerIndex validation: required, integer in [0-3]
      if (q.correctAnswerIndex === undefined || q.correctAnswerIndex === null || !Number.isInteger(q.correctAnswerIndex) || q.correctAnswerIndex < 0 || q.correctAnswerIndex > 3) {
        return res.status(400).json({ error: `correctAnswerIndex must be an integer in [0-3] for question ${q.question_id}` });
      }

      // selectedOption validation: nullable, integer in [0-3]
      if (q.selectedOption !== null && q.selectedOption !== undefined) {
        if (!Number.isInteger(q.selectedOption) || q.selectedOption < 0 || q.selectedOption > 3) {
          return res.status(400).json({ error: `selectedOption must be an integer in [0-3] or null for question ${q.question_id}` });
        }
      }

      // time_taken_seconds validation: required, non-negative integer
      if (q.time_taken_seconds === undefined || q.time_taken_seconds === null || !Number.isInteger(q.time_taken_seconds) || q.time_taken_seconds < 0) {
        return res.status(400).json({ error: `time_taken_seconds must be a non-negative integer for question ${q.question_id}` });
      }

      // estimated_time_seconds validation: required, positive integer
      if (q.estimated_time_seconds === undefined || q.estimated_time_seconds === null || !Number.isInteger(q.estimated_time_seconds) || q.estimated_time_seconds <= 0) {
        return res.status(400).json({ error: `estimated_time_seconds must be a positive integer for question ${q.question_id}` });
      }

      // question_order validation: required, integer, unique
      if (q.question_order === undefined || q.question_order === null || !Number.isInteger(q.question_order)) {
        return res.status(400).json({ error: `question_order must be an integer for question ${q.question_id}` });
      }
      if (seenOrders.has(q.question_order)) {
        return res.status(400).json({ error: `Duplicate question_order: ${q.question_order}` });
      }
      seenOrders.add(q.question_order);

      total_time_seconds += q.time_taken_seconds;
    }

    // Grade against authoritative server-side chapter quiz catalog when available
    const graded = gradeChapterQuizQuestions({
      chapterId: chapter_id,
      questions
    });
    if (graded.mismatchCount > 0) {
      console.warn(
        `[chapter-quiz/submit] Overrode ${graded.mismatchCount} client correctAnswerIndex value(s) from authoritative catalog for ${chapter_id}`
      );
    }

    correct_answers = graded.correctCount;
    wrong_answers = graded.wrongCount;
    unanswered_answers = graded.unansweredCount;
    total_time_seconds = graded.totalTimeSeconds;

    // Double check totals consistency
    if (correct_answers + wrong_answers + unanswered_answers !== total_questions) {
      return res.status(400).json({ error: "Mathematically inconsistent question correctness metrics" });
    }

    const accuracy = total_questions > 0 ? parseFloat(((correct_answers / total_questions) * 100).toFixed(2)) : 0.0;
    const average_time_seconds = total_questions > 0 ? parseFloat((total_time_seconds / total_questions).toFixed(2)) : 0.0;

    // --- 3. Idempotency Check (in-flight race guard + unique user_id + submission_id) ---
    inflightKey = `${user_id}::${submission_id}`;
    if (inFlightQuizSubmissions.has(inflightKey)) {
      const winner = await inFlightQuizSubmissions.get(inflightKey);
      if (winner?.attempt_id) {
        return res.json({ success: true, attempt_id: winner.attempt_id, duplicate: true });
      }
      inflightKey = null;
      return res.status(409).json({ error: "Duplicate quiz submission already in progress" });
    }
    inFlightQuizSubmissions.set(inflightKey, new Promise(resolve => { resolveInflight = resolve; }));

    const { data: existingAttempt, error: existingError } = await supabase
      .from("chapter_quiz_attempts")
      .select("*")
      .eq("user_id", user_id)
      .eq("submission_id", submission_id);

    if (existingAttempt && existingAttempt.length > 0) {
      console.log("Idempotent hit: Attempt already exists for submission_id:", submission_id);
      if (resolveInflight) resolveInflight({ attempt_id: existingAttempt[0].id });
      inFlightQuizSubmissions.delete(inflightKey);
      inflightKey = null;
      return res.json({ success: true, attempt_id: existingAttempt[0].id, duplicate: true });
    }

    // --- 4. Database Ingestion (backward-compatible additive provenance) ---
    const isUndefinedColumnError = (err) => {
      if (!err) return false;
      const code = String(err.code || "");
      const msg = String(err.message || err.details || "");
      return code === "PGRST204" || code === "42703" || /column .* does not exist|could not find .* column/i.test(msg);
    };

    const rawElapsedSec = Number.isFinite(Number(req.body?.elapsed_wall_clock_seconds))
      ? Math.max(0, Math.round(Number(req.body.elapsed_wall_clock_seconds)))
      : Math.max(total_time_seconds, Math.round((new Date(completed_at).getTime() - new Date(started_at).getTime()) / 1000) || 0);
    const rawActiveSec = Number.isFinite(Number(req.body?.active_time_seconds))
      ? Math.max(0, Math.round(Number(req.body.active_time_seconds)))
      : total_time_seconds;
    const rawExcludedSec = Number.isFinite(Number(req.body?.excluded_background_seconds))
      ? Math.max(0, Math.round(Number(req.body.excluded_background_seconds)))
      : Math.max(0, rawElapsedSec - rawActiveSec);

    const parentRecord = {
      user_id,
      chapter_id,
      subject,
      total_questions,
      correct_answers,
      wrong_answers,
      unanswered_answers,
      accuracy,
      total_time_seconds,
      average_time_seconds,
      status: "completed",
      started_at,
      completed_at,
      submission_id
    };

    const parentRecordExtended = {
      ...parentRecord,
      scoring_policy_version: graded.provenance?.scoringPolicyVersion || "4.3.0",
      catalog_version: graded.provenance?.catalogVersion || "2026-12-21-v4.3",
      timing_mode: typeof req.body?.timing_mode === "string" ? req.body.timing_mode : "wall_clock",
      active_time_seconds: rawActiveSec,
      elapsed_wall_clock_seconds: rawElapsedSec,
      excluded_background_seconds: rawExcludedSec,
      timing_reliability: typeof req.body?.timing_reliability === "string" ? req.body.timing_reliability : "LEGACY_WALL_CLOCK"
    };

    let { data: parentData, error: parentError } = await supabase
      .from("chapter_quiz_attempts")
      .insert([parentRecordExtended])
      .select();

    if (parentError && isUndefinedColumnError(parentError)) {
      const retryBase = await supabase
        .from("chapter_quiz_attempts")
        .insert([parentRecord])
        .select();
      parentData = retryBase.data;
      parentError = retryBase.error;
    }

    if (parentError) {
      // Handle db-level unique constraint collision in case of concurrent race condition
      if (parentError.code === "23505") {
        const { data: retryAttempt } = await supabase
          .from("chapter_quiz_attempts")
          .select("*")
          .eq("user_id", user_id)
          .eq("submission_id", submission_id);
        if (retryAttempt && retryAttempt.length > 0) {
          return res.json({ success: true, attempt_id: retryAttempt[0].id, duplicate: true });
        }
      }
      throw parentError;
    }

    const quizAttemptId = parentData[0].id;

    // Prepare child records (using authoritative graded metadata + additive provenance)
    const childRecordsBase = graded.gradedQuestions.map(q => ({
      quiz_attempt_id: quizAttemptId,
      user_id,
      chapter_id,
      question_id: q.question_id,
      topic_id: q.topic_id,
      difficulty: q.difficulty,
      selected_answer: q.selected_answer,
      correct_answer: q.correct_answer,
      is_correct: q.is_correct,
      time_taken_seconds: q.time_taken_seconds,
      estimated_time_seconds: q.estimated_time_seconds,
      question_order: q.question_order,
      answered_at: completed_at
    }));

    const childRecordsExtended = graded.gradedQuestions.map((q, idx) => ({
      ...childRecordsBase[idx],
      answer_key_version: q.answer_key_version,
      question_content_hash: q.question_content_hash,
      selected_option_text: q.selected_option_text,
      grading_status: "GRADED_LIVE"
    }));

    // Allow mock/stub hook for testing rollback
    let childError = null;
    if (req.headers["x-test-simulate-child-fail"] === "true") {
      childError = { message: "Simulated child insertion failure" };
    } else {
      const extRes = await supabase
        .from("question_attempts")
        .insert(childRecordsExtended);
      childError = extRes.error;
      if (childError && isUndefinedColumnError(childError)) {
        const baseRes = await supabase
          .from("question_attempts")
          .insert(childRecordsBase);
        childError = baseRes.error;
      }
    }

    if (childError) {
      console.error("Child insert failed. Triggering rollback for parent:", quizAttemptId);
      // Attempt rollback parent deletion
      let rollbackSuccess = false;
      try {
        if (req.headers["x-test-simulate-rollback-fail"] === "true") {
          throw new Error("Simulated rollback deletion failure");
        }
        const { error: deleteError } = await supabase
          .from("chapter_quiz_attempts")
          .delete()
          .eq("id", quizAttemptId);
        
        if (deleteError) {
          console.error("CRITICAL DATABASE CONSISTENCY ERROR: Rollback deletion failed for parent UUID:", quizAttemptId, "Error:", deleteError.message);
        } else {
          rollbackSuccess = true;
          console.log("Rollback successful. Parent record deleted:", quizAttemptId);
        }
      } catch (rollbackErr) {
        console.error("CRITICAL DATABASE CONSISTENCY ERROR: Rollback exception for parent UUID:", quizAttemptId, "Error:", rollbackErr.message);
      }
      throw childError;
    }

    // Close loop: mark lesson session completed if temporally valid
    try {
      const baseSessionQuery = supabase
        .from("student_lesson_sessions")
        .select("*")
        .eq("user_id", user_id)
        .eq("chapter_id", chapter_id);
      const sessionRes = typeof baseSessionQuery.neq === "function"
        ? await baseSessionQuery.neq("status", "completed").maybeSingle()
        : await baseSessionQuery.maybeSingle();
      const sessionFetchErr = sessionRes?.error;
      const session = sessionRes?.data && sessionRes.data.status !== "completed" ? sessionRes.data : null;

      if (!sessionFetchErr && session) {
        const sessionStarted = new Date(session.started_at || session.created_at).getTime();
        const quizCompleted = new Date(completed_at).getTime();
        if (quizCompleted > sessionStarted) {
          await supabase
            .from("student_lesson_sessions")
            .update({
              status: "completed",
              last_active_at: new Date().toISOString()
            })
            .eq("id", session.id);
        }
      }
    } catch (sessionErr) {
      console.error("Failed to update lesson session on quiz submission:", sessionErr);
    }

    invalidateAttemptDataCache(user_id);

    if (resolveInflight) resolveInflight({ attempt_id: quizAttemptId });
    if (inflightKey) inFlightQuizSubmissions.delete(inflightKey);
    res.json({
      success: true,
      attempt_id: quizAttemptId,
      syncVersion: Date.now(),
      attemptSummary: {
        chapter_id,
        subject,
        total_questions,
        correct_answers,
        wrong_answers,
        unanswered_answers,
        accuracy
      }
    });

  } catch (error) {
    if (resolveInflight) resolveInflight(null);
    if (inflightKey) inFlightQuizSubmissions.delete(inflightKey);
    console.error("Quiz submission error:", error);
    res.status(500).json({ error: "Failed to submit quiz attempt" });
  }
});

// 4️⃣ STUDENT PERFORMANCE ANALYTICS ENGINE (PROTECTED)
// ── SLS Data Retrieval Helper ────────────────────────────
// Shared attemptDataCache imported from ./services/attemptCache so submissions invalidate immediately.

function chapterQuizQueries(userId) {
  return [
    supabase
      .from("chapter_quiz_attempts")
      .select("id, chapter_id, subject, total_questions, correct_answers, wrong_answers, unanswered_answers, accuracy, total_time_seconds, average_time_seconds, started_at, completed_at, created_at")
      .eq("user_id", userId),
    supabase
      .from("question_attempts")
      .select("id, quiz_attempt_id, chapter_id, question_id, topic_id, difficulty, selected_answer, correct_answer, is_correct, time_taken_seconds, estimated_time_seconds, question_order, answered_at")
      .eq("user_id", userId)
  ];
}

async function fetchUserAttemptData(user_id) {
  const cached = attemptDataCache.get(user_id);
  const now = Date.now();
  if (cached && (now - cached.timestamp < CACHE_DURATION)) {
    return JSON.parse(JSON.stringify(cached.data));
  }

  const ongoing = attemptDataCache.get(`promise_${user_id}`);
  if (ongoing && (now - ongoing.timestamp < CACHE_DURATION)) {
    const data = await ongoing.promise;
    return JSON.parse(JSON.stringify(data));
  }

  const fetchPromise = (async () => {
    try {
      const [slsParentRes, slsQuestionRes, mockResultsRes, mockQuestionRes] = await Promise.all([
        ...chapterQuizQueries(user_id),
        supabase
          .from("mock_results")
          .select("id, mock_id, mock_title, score, total_questions, correct, wrong, skipped, time_taken, subject, difficulty, created_at")
          .eq("user_id", user_id),
        supabase
          .from("mock_question_attempts")
          .select("id, mock_result_id, chapter_id, question_id, topic_id, difficulty, selected_answer, correct_answer, is_correct, time_taken_seconds, estimated_time_seconds, question_order, subject, mock_id")
          .eq("user_id", user_id)
      ]);

      if (slsParentRes.error) return [slsParentRes, slsQuestionRes];
      if (slsQuestionRes.error) return [slsParentRes, slsQuestionRes];
      if (mockResultsRes.error) return [slsParentRes, slsQuestionRes];
      if (mockQuestionRes.error) return [slsParentRes, slsQuestionRes];

      let parentAttempts = (slsParentRes.data || []).filter(isChapterQuizAttempt).map(a => ({
        ...a,
        chapter_id: normalizeChapterId(a.chapter_id),
        assessment_type: ASSESSMENT_TYPES.CHAPTER_QUIZ,
      }));
      let questionAttempts = (slsQuestionRes.data || []).map(q => ({
        ...q,
        chapter_id: normalizeChapterId(q.chapter_id),
        topic_id: normalizeTopicId(q.topic_id, q.chapter_id),
        source_type: q.source_type || ASSESSMENT_TYPES.CHAPTER_QUIZ,
      }));

      const rawMockResults = mockResultsRes.data || [];
      const rawMockQuestionAttempts = mockQuestionRes.data || [];

      const mockResultDateMap = new Map();
      const mockResultTypeMap = new Map();
      rawMockResults.forEach(mr => {
        if (!mr || !mr.id) return;
        mockResultDateMap.set(mr.id, mr.created_at);
        mockResultTypeMap.set(mr.id, isFullMockResult(mr) ? ASSESSMENT_TYPES.FULL_MOCK : isPyqAttempt(mr) ? ASSESSMENT_TYPES.PYQ_PRACTICE : null);
      });

      const validMockQuestionAttempts = rawMockQuestionAttempts.filter(mq => {
        if (!mq) return false;
        const mId = String(mq.mock_id || "");
        if (mId === "quick_mock" || mId.startsWith("qm_") || mId.startsWith("lesson_")) return false;
        if (mockResultTypeMap.has(mq.mock_result_id) && mockResultTypeMap.get(mq.mock_result_id) === null) return false;
        return true;
      });

      const simulatedQuestionAttempts = validMockQuestionAttempts.map(a => {
        const attemptDate = mockResultDateMap.get(a.mock_result_id) || a.created_at || new Date().toISOString();
        const srcType = isPyqAttempt(a) ? ASSESSMENT_TYPES.PYQ_PRACTICE : ASSESSMENT_TYPES.FULL_MOCK;
        const normChapterId = normalizeChapterId(a.chapter_id, a.mock_id);
        const normTopicId = normalizeTopicId(a.topic_id, a.chapter_id, a.mock_id);
        return {
          id: a.id || `sim_q_${a.question_id}_${a.mock_result_id}`,
          quiz_attempt_id: a.mock_result_id,
          mock_result_id: a.mock_result_id,
          mock_id: a.mock_id,
          chapter_id: normChapterId,
          subject: a.subject,
          question_id: a.question_id,
          topic_id: normTopicId,
          difficulty: a.difficulty,
          selected_answer: a.selected_answer,
          correct_answer: a.correct_answer,
          is_correct: a.is_correct,
          time_taken_seconds: a.time_taken_seconds || 0,
          estimated_time_seconds: a.estimated_time_seconds || 0,
          question_order: a.question_order || 1,
          answered_at: attemptDate,
          source_type: srcType,
        };
      });

      // Full Mocks and PYQs NEVER synthesize chapter_quiz_attempts rows (so chapterQuizzesCompleted & chapter mastery stay accurate).
      const mergedParentAttempts = [...parentAttempts];
      const mergedQuestionAttempts = [...questionAttempts, ...simulatedQuestionAttempts];

      return [
        { data: mergedParentAttempts, error: null },
        { data: mergedQuestionAttempts, error: null }
      ];
    } catch (err) {
      console.error("Error inside fetchUserAttemptData fetch:", err);
      return [
        { data: null, error: err },
        { data: null, error: err }
      ];
    }
  })();

  attemptDataCache.set(`promise_${user_id}`, {
    promise: fetchPromise,
    timestamp: Date.now()
  });

  const finalResult = await fetchPromise;

  attemptDataCache.set(user_id, {
    data: finalResult,
    timestamp: Date.now()
  });

  attemptDataCache.delete(`promise_${user_id}`);

  return JSON.parse(JSON.stringify(finalResult));
}

// 4️⃣ STUDENT PERFORMANCE ANALYTICS ENGINE (PROTECTED)
app.get("/api/sls/analytics", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id;
    if (!user_id) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    // Mock query failures for tests
    if (req.headers["x-test-simulate-parent-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student analytics" });
    }
    if (req.headers["x-test-simulate-question-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student analytics" });
    }

    // Fetch parent attempts and question attempts in parallel via helper
    const [attemptsResult, questionsResult] = await fetchUserAttemptData(user_id);

    if (attemptsResult.error) {
      console.error("Supabase error fetching chapter quiz attempts:", attemptsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student analytics" });
    }
    if (questionsResult.error) {
      console.error("Supabase error fetching question attempts:", questionsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student analytics" });
    }

    const parentAttempts = attemptsResult.data || [];
    const questionAttempts = questionsResult.data || [];

    const result = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);
    return res.json(result);
  } catch (err) {
    console.error("Unexpected error computing sls analytics:", err);
    return res.status(500).json({ error: "Internal server error occurred" });
  }
});

// 5️⃣ WEAKNESS DETECTION & EVIDENCE ENGINE (PROTECTED)
app.get("/api/sls/weaknesses", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id;
    if (!user_id) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    // Mock query failures for tests
    if (req.headers["x-test-simulate-parent-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student weaknesses" });
    }
    if (req.headers["x-test-simulate-question-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student weaknesses" });
    }

    // Fetch attempts, questions, and separate concept recovery events in parallel
    const [[attemptsResult, questionsResult], recoveryEvents] = await Promise.all([
      fetchUserAttemptData(user_id),
      recoveryLifecycleService.fetchUserRecoveryEvents(supabase, user_id).catch(() => [])
    ]);

    if (attemptsResult.error) {
      console.error("Supabase error fetching chapter quiz attempts for weaknesses:", attemptsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student weaknesses" });
    }
    if (questionsResult.error) {
      console.error("Supabase error fetching question attempts for weaknesses:", questionsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student weaknesses" });
    }

    const parentAttempts = attemptsResult.data || [];
    const questionAttempts = questionsResult.data || [];

    // 1. Build Analytics first (no duplication of formulas)
    const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);

    // 2. Perform weakness detection
    const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
    const recoveryLifecycle = recoveryLifecycleService.resolveConceptRecoveryMap({
      analyticsTopics: analyticsRes?.analytics?.topics || [],
      skippedTopics: weaknessRes?.weaknessAnalysis?.skippedTopics || [],
      recoveryEvents,
    });
    return res.json({
      ...weaknessRes,
      recoveryLifecycle,
    });
  } catch (err) {
    console.error("Unexpected error computing sls weaknesses:", err);
    return res.status(500).json({ error: "Internal server error occurred" });
  }
});

// 6️⃣ DETERMINISTIC RECOMMENDATION & LEARNING ACTION ENGINE (PROTECTED)
app.get("/api/sls/recommendations", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id;
    if (!user_id) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    // Mock query failures for tests
    if (req.headers["x-test-simulate-parent-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student recommendations" });
    }
    if (req.headers["x-test-simulate-question-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student recommendations" });
    }

    // Fetch attempts, questions, and completed revisions cleanly for complete recommendation context
    const [[attemptsResult, questionsResult], revisionsRes] = await Promise.all([
      fetchUserAttemptData(user_id),
      supabase.from("student_revisions").select("chapter_id, status, completed_at, started_at").eq("user_id", user_id).eq("status", "completed").then(r => r, () => ({ data: [] }))
    ]);

    if (attemptsResult.error) {
      console.error("Supabase error fetching chapter quiz attempts for recommendations:", attemptsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student recommendations" });
    }
    if (questionsResult.error) {
      console.error("Supabase error fetching question attempts for recommendations:", questionsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student recommendations" });
    }

    const parentAttempts = attemptsResult.data || [];
    const questionAttempts = questionsResult.data || [];

    // 1. Build Analytics
    const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);

    // 2. Perform weakness detection
    const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);

    // 3. Generate recommendations + canonical mastery & revision schedule context
    const recommendationsRes = slsRecommendationEngine.generateRecommendations(analyticsRes, weaknessRes, learningCatalog);
    const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, learningCatalog);
    const completedRevisionsByChapter = buildCompletedRevisionsMap(revisionsRes?.data);
    const revisionQueue = slsRevisionEngine.buildRevisionQueue(
      masteryRes.mastery,
      recommendationsRes.recommendations,
      Date.now(),
      { completedRevisionsByChapter }
    );
    const masteryByChapter = new Map((masteryRes.mastery || []).map(m => [m.chapterId, m]));
    const revByChapter = new Map((revisionQueue || []).map(r => [r.chapterId, r]));

    const enrichedSummaries = Object.fromEntries(
      Object.entries(recommendationsRes.chapterSummaries || {}).map(([chId, summary]) => {
        const m = masteryByChapter.get(chId);
        const rev = revByChapter.get(chId);
        return [chId, {
          ...summary,
          ...(m ? {
            masteryScore: m.masteryScore,
            masteryState: m.state,
            masteryLabel: m.displayLabel || m.masteryLabel,
            evidenceTier: m.evidenceTier,
            trend: m.trend,
            qualifyingStrongAttemptCount: m.qualifyingStrongAttemptCount,
            qualifyingMasteredAttemptCount: m.qualifyingMasteredAttemptCount,
            qualifyingStudyDays: m.qualifyingStudyDays,
            qualifyingSpanHours: m.qualifyingSpanHours,
            retentionVerified: m.retentionVerified,
            masteryEligible: m.masteryEligible,
            blockingReasons: m.blockingReasons,
            distinctAssessmentDays: m.distinctAssessmentDays,
            canonicalInterpretation: m.canonicalInterpretation
          } : {}),
          ...(rev ? {
            nextRevisionAt: rev.nextReviewAt,
            nextRevisionDateIst: rev.nextReviewDateIst,
            scheduledIntervalDays: rev.scheduledIntervalDays,
            scheduleReason: rev.scheduleReason,
            dueStatus: rev.dueStatus
          } : {})
        }];
      })
    );

    const requestedChapterId = typeof req.query?.chapterId === "string"
      ? String(req.query.chapterId).replace(/^lesson_/, "").trim()
      : null;
    const requestedAttemptId = typeof req.query?.attemptId === "string" && req.query.attemptId.trim()
      ? req.query.attemptId.trim()
      : null;

    // Context A — strictly scoped chapter assessment analytics (supports reopening an older attemptId
    // without comparing against future attempts or contaminating with another subject/chapter).
    let scopedAnalyticsRes = analyticsRes;
    let scopedWeaknessRes = weaknessRes;
    let scopedRecommendationsRes = recommendationsRes;
    let scopedMasteryByChapter = masteryByChapter;
    let scopedRevByChapter = revByChapter;
    let scopedParentForChapter = requestedChapterId
      ? slsAnalytics.sortAttemptsChronologically(
          parentAttempts.filter(a => a && String(a.chapter_id || "").replace(/^lesson_/, "") === requestedChapterId)
        )
      : [];
    let targetAttempt = scopedParentForChapter.length > 0
      ? (requestedAttemptId
          ? scopedParentForChapter.find(a => String(a.id) === requestedAttemptId) || scopedParentForChapter[scopedParentForChapter.length - 1]
          : scopedParentForChapter[scopedParentForChapter.length - 1])
      : null;

    if (requestedChapterId && requestedAttemptId && targetAttempt && scopedParentForChapter.length > 0) {
      const targetIdx = scopedParentForChapter.findIndex(a => String(a.id) === String(targetAttempt.id));
      if (targetIdx >= 0 && targetIdx < scopedParentForChapter.length - 1) {
        const historicalSlice = scopedParentForChapter.slice(0, targetIdx + 1);
        const allowedAttemptIds = new Set(historicalSlice.map(a => String(a.id)));
        const historicalQuestions = questionAttempts.filter(q => allowedAttemptIds.has(String(q.quiz_attempt_id || "")));
        scopedAnalyticsRes = slsAnalytics.aggregateMetrics(historicalSlice, historicalQuestions);
        scopedWeaknessRes = slsWeaknessEngine.analyzeWeaknesses(scopedAnalyticsRes);
        scopedRecommendationsRes = slsRecommendationEngine.generateRecommendations(scopedAnalyticsRes, scopedWeaknessRes, learningCatalog);
        const scopedMasteryRes = slsMasteryEngine.generateMasteryStates(scopedAnalyticsRes, scopedWeaknessRes, historicalSlice, learningCatalog);
        const scopedRevQueue = slsRevisionEngine.buildRevisionQueue(
          scopedMasteryRes.mastery,
          scopedRecommendationsRes.recommendations,
          Date.now(),
          { completedRevisionsByChapter }
        );
        scopedMasteryByChapter = new Map((scopedMasteryRes.mastery || []).map(m => [m.chapterId, m]));
        scopedRevByChapter = new Map((scopedRevQueue || []).map(r => [r.chapterId, r]));
      }
    }

    const buildChapterSummaryFrom = (chId, summaryMap, mMap, rMap) => {
      const summary = summaryMap?.[chId];
      const m = mMap.get(chId);
      const rev = rMap.get(chId);
      if (summary) {
        return {
          ...summary,
          ...(m ? {
            masteryScore: m.masteryScore,
            masteryState: m.state,
            masteryLabel: m.displayLabel || m.masteryLabel,
            evidenceTier: m.evidenceTier,
            trend: m.trend,
            qualifyingStrongAttemptCount: m.qualifyingStrongAttemptCount,
            qualifyingMasteredAttemptCount: m.qualifyingMasteredAttemptCount,
            qualifyingStudyDays: m.qualifyingStudyDays,
            qualifyingSpanHours: m.qualifyingSpanHours,
            retentionVerified: m.retentionVerified,
            masteryEligible: m.masteryEligible,
            blockingReasons: m.blockingReasons,
            distinctAssessmentDays: m.distinctAssessmentDays,
            canonicalInterpretation: m.canonicalInterpretation
          } : {}),
          ...(rev ? {
            nextRevisionAt: rev.nextReviewAt,
            nextRevisionDateIst: rev.nextReviewDateIst,
            scheduledIntervalDays: rev.scheduledIntervalDays,
            scheduleReason: rev.scheduleReason,
            dueStatus: rev.dueStatus,
            targetedConceptReviewNeeded: rev.targetedConceptReviewNeeded
          } : {})
        };
      }
      if (m) {
        return {
          chapterId: chId,
          subject: m.subject,
          attempts: m.attemptCount,
          totalCorrect: 0,
          totalQuestions: 0,
          latestAttemptAccuracy: m.latestAttemptAccuracy,
          cumulativeChapterAccuracy: m.weightedAccuracy,
          bestAttemptAccuracy: m.bestAttemptAccuracy,
          masteryScore: m.masteryScore,
          masteryState: m.state,
          masteryLabel: m.displayLabel || m.masteryLabel,
          evidenceTier: m.evidenceTier,
          trend: m.trend,
          qualifyingStrongAttemptCount: m.qualifyingStrongAttemptCount,
          qualifyingMasteredAttemptCount: m.qualifyingMasteredAttemptCount,
          distinctAssessmentDays: m.distinctAssessmentDays,
          canonicalInterpretation: m.canonicalInterpretation,
          ...(rev ? {
            nextRevisionAt: rev.nextReviewAt,
            nextRevisionDateIst: rev.nextReviewDateIst,
            dueStatus: rev.dueStatus,
            targetedConceptReviewNeeded: rev.targetedConceptReviewNeeded
          } : {})
        };
      }
      return null;
    };

    const chapterContext = requestedChapterId
      ? buildChapterSummaryFrom(
          requestedChapterId,
          scopedRecommendationsRes.chapterSummaries,
          scopedMasteryByChapter,
          scopedRevByChapter
        )
      : null;

    const canonicalChapterSubject = requestedChapterId
      ? (chapterContext?.subject || learningCatalog[requestedChapterId]?.subject || targetAttempt?.subject || null)
      : null;

    // Strictly chapter-scoped recommendations — never leak another chapter/subject into quiz results!
    const chapterRecommendations = requestedChapterId
      ? (scopedRecommendationsRes.recommendations || []).filter(r =>
          r &&
          r.chapterId === requestedChapterId &&
          (!canonicalChapterSubject || !r.subject || r.subject === canonicalChapterSubject)
        )
      : [];

    // Latest missed topics strictly belonging to targetAttempt in requestedChapterId
    const latestMissedTopics = (() => {
      if (!requestedChapterId || !targetAttempt?.id) return [];
      const missedMap = new Map();
      questionAttempts.forEach(q => {
        if (!q || String(q.quiz_attempt_id || "") !== String(targetAttempt.id)) return;
        if (String(q.chapter_id || "").replace(/^lesson_/, "") !== requestedChapterId) return;
        const isSkip = q.selected_answer === null || q.selected_answer === undefined || q.selected_answer === -1;
        if (q.is_correct === true && !isSkip) return;
        const topicId = q.topic_id || "general";
        if (!missedMap.has(topicId)) {
          const histTopic = (scopedAnalyticsRes?.analytics?.topics || []).find(
            t => t.chapterId === requestedChapterId && t.topicId === topicId
          );
          missedMap.set(topicId, {
            chapterId: requestedChapterId,
            subject: canonicalChapterSubject,
            topicId,
            topicTitle: require("./services/topicLabels").formatTopicLabel(topicId),
            wrong: 0,
            unanswered: 0,
            historicalCorrect: histTopic?.correct ?? 0,
            historicalAttempts: histTopic?.attempts ?? 0,
            historicalAccuracy: histTopic?.accuracy ?? 0,
            distinctQuestions: histTopic?.distinctQuestions ?? 1,
            latestOutcome: isSkip ? "unanswered" : "incorrect"
          });
        }
        const entry = missedMap.get(topicId);
        if (isSkip) entry.unanswered += 1;
        else {
          entry.wrong += 1;
          entry.latestOutcome = "incorrect";
        }
      });
      return Array.from(missedMap.values());
    })();

    // Separate optional global recommendation (e.g. for My Path / Study Coach cross-subject context)
    const nextGlobalRecommendation = requestedChapterId
      ? (recommendationsRes.recommendations || []).find(r => r && r.chapterId && r.chapterId !== requestedChapterId) || null
      : null;

    const assessmentContext = requestedChapterId
      ? {
          scope: "chapter_assessment",
          subjectId: canonicalChapterSubject,
          chapterId: requestedChapterId,
          quizId: requestedChapterId,
          attemptId: targetAttempt?.id ? String(targetAttempt.id) : null,
          assessmentVersion: require("./services/chapterQuizGrader").CATALOG_VERSION,
          submittedAt: targetAttempt?.completed_at || targetAttempt?.created_at || null
        }
      : null;

    return res.json({
      ...recommendationsRes,
      chapterSummaries: enrichedSummaries,
      ...(chapterContext ? { chapterContext } : {}),
      ...(requestedChapterId ? {
        assessmentContext,
        chapterRecommendations,
        latestMissedTopics,
        nextGlobalRecommendation
      } : {})
    });
  } catch (err) {
    console.error("Unexpected error computing sls recommendations:", err);
    return res.status(500).json({ error: "Internal server error occurred" });
  }
});

// 7️⃣ MASTERY STATE ENGINE (PROTECTED)
app.get("/api/sls/mastery", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id;
    if (!user_id) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    // Mock query failures for tests
    if (req.headers["x-test-simulate-parent-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student mastery states" });
    }
    if (req.headers["x-test-simulate-question-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student mastery states" });
    }

    // Fetch parent attempts and question attempts in parallel via helper
    const [attemptsResult, questionsResult] = await fetchUserAttemptData(user_id);

    if (attemptsResult.error) {
      console.error("Supabase error fetching chapter quiz attempts for mastery:", attemptsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student mastery states" });
    }
    if (questionsResult.error) {
      console.error("Supabase error fetching question attempts for mastery:", questionsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student mastery states" });
    }

    const parentAttempts = attemptsResult.data || [];
    const questionAttempts = questionsResult.data || [];

    // 1. Build Analytics
    const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);

    // 2. Perform weakness detection
    const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);

    // 3. Generate Mastery States
    const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, learningCatalog);
    return res.json(masteryRes);
  } catch (err) {
    console.error("Unexpected error computing sls mastery:", err);
    return res.status(500).json({ error: "Internal server error occurred" });
  }
});

// 8️⃣ ADAPTIVE REVISION QUEUE ENGINE (PROTECTED)
app.get("/api/sls/revision-queue", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user.id;
    if (!user_id) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    // Mock query failures for tests
    if (req.headers["x-test-simulate-parent-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student revision queue" });
    }
    if (req.headers["x-test-simulate-question-error"] === "true") {
      return res.status(500).json({ error: "Failed to retrieve student revision queue" });
    }

    // Fetch parent/question attempts, completed revisions, and user entitlement in parallel
    const [[attemptsResult, questionsResult], userEntRes, revisionsRes] = await Promise.all([
      fetchUserAttemptData(user_id),
      supabase.from("users").select("plan, is_pro, plan_expiry").eq("id", user_id).maybeSingle(),
      supabase.from("student_revisions").select("chapter_id, status, completed_at, started_at").eq("user_id", user_id).eq("status", "completed")
    ]);

    if (attemptsResult.error) {
      console.error("Supabase error fetching chapter quiz attempts for revision queue:", attemptsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student revision queue" });
    }
    if (questionsResult.error) {
      console.error("Supabase error fetching question attempts for revision queue:", questionsResult.error);
      return res.status(500).json({ error: "Failed to retrieve student revision queue" });
    }

    const entUser = userEntRes?.data;
    const entPlan = String(entUser?.plan || (!entUser && userEntRes?.error ? req.user?.plan : "") || "").toUpperCase();
    const entIsProPlan = entPlan === "PRO" || entPlan === "MONTHLY" || entPlan === "SIX_MONTH" || entPlan === "ANNUAL";
    const entIsProFlag = entUser?.is_pro === true || entIsProPlan;
    const entExpired = entUser?.plan_expiry && new Date(entUser.plan_expiry).getTime() <= Date.now();
    const hasProAccess = Boolean(entIsProFlag && !entExpired);

    const parentAttempts = attemptsResult.data || [];
    const questionAttempts = questionsResult.data || [];

    // 1. Build Analytics
    const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);

    // 2. Perform weakness detection
    const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);

    // 3. Generate Recommendations
    const recommendationsRes = slsRecommendationEngine.generateRecommendations(analyticsRes, weaknessRes, learningCatalog);

    // 4. Generate Mastery States
    const masteryRes = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, learningCatalog);

    // 5. Generate Revision Queue (filter Pro-locked chapters out for non-Pro accounts)
    const evaluationTimestamp = Date.now();
    const completedRevisionsByChapter = buildCompletedRevisionsMap(revisionsRes?.data);
    const queue = slsRevisionEngine.buildRevisionQueue(
      masteryRes.mastery,
      recommendationsRes.recommendations,
      evaluationTimestamp,
      {
        completedRevisionsByChapter,
        isChapterAllowed: hasProAccess ? null : (chapterId, subject) => isFreeLesson(chapterId, subject)
      }
    );

    // Calculate queue summary
    let dueNowCount = 0;
    let upcomingCount = 0;
    let weakReviewCount = 0;
    let masteryMaintenanceCount = 0;
    let topPriorityScore = 0;

    queue.forEach(q => {
      if (q.isDue) dueNowCount++;
      else upcomingCount++;

      if (q.masteryState === "WEAK") weakReviewCount++;
      if (q.revisionType === "MASTERY_MAINTENANCE") masteryMaintenanceCount++;

      if (q.priorityScore > topPriorityScore) {
        topPriorityScore = q.priorityScore;
      }
    });

    const hasData = parentAttempts.length > 0;

    return res.json({
      success: true,
      hasData,
      revisionQueue: queue,
      summary: {
        totalItems: queue.length,
        dueNowCount,
        upcomingCount,
        weakReviewCount,
        masteryMaintenanceCount,
        topPriorityScore
      },
      evaluationTimestamp,
      configVersion: slsRevisionEngine.REVISION_CONFIG.VERSION
    });
  } catch (err) {
    console.error("Unexpected error computing sls revision queue:", err);
    return res.status(500).json({ error: "Internal server error occurred" });
  }
});

// 8.5️⃣ CLOSED-LOOP LEARNING TRACKING ENGINE (PROTECTED)

// Upsert lesson reading session start / state
app.post("/api/lesson/session", authMiddleware, lessonAccess, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { chapterId, subject, scrollProgress, status } = req.body;
    if (!chapterId || !subject) {
      return res.status(400).json({ error: "Missing required fields chapterId or subject" });
    }
    const cleanChapterId = String(chapterId).replace(/^lesson_/, '');

    const [{ data: existingSession }, { data: existingCompletedRow }] = await Promise.all([
      supabase
        .from("student_lesson_sessions")
        .select("*")
        .eq("user_id", userId)
        .eq("chapter_id", cleanChapterId)
        .maybeSingle(),
      supabase
        .from("mock_results")
        .select("id")
        .eq("user_id", userId)
        .eq("mock_id", `lesson_${cleanChapterId}`)
        .maybeSingle()
    ]);

    const alreadyCompleted = existingSession?.status === 'completed' || Boolean(existingCompletedRow);
    if (existingSession?.status === 'completed' && Number(existingSession.scroll_progress) >= 100) {
      return res.json({ success: true, session: existingSession });
    }
    const nextStatus = alreadyCompleted ? 'completed' : (status || 'started');
    const nextProgress = alreadyCompleted
      ? 100
      : Math.max(Number(scrollProgress) || 0, Number(existingSession?.scroll_progress) || 0);

    const { data, error } = await supabase
      .from("student_lesson_sessions")
      .upsert([{
        user_id: userId,
        chapter_id: cleanChapterId,
        subject,
        scroll_progress: nextProgress,
        status: nextStatus,
        last_active_at: new Date().toISOString()
      }], { onConflict: "user_id,chapter_id" })
      .select();

    if (error) throw error;
    res.json({ success: true, session: data[0] });

  } catch (error) {
    console.error("Lesson session upsert error:", error);
    res.status(500).json({ error: "Failed to update lesson session" });
  }
});

// Update lesson scroll progress milestone
app.patch("/api/lesson/session/progress", authMiddleware, lessonAccess, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { chapterId, scrollProgress } = req.body;
    if (!chapterId || scrollProgress === undefined) {
      return res.status(400).json({ error: "Missing chapterId or scrollProgress" });
    }
    const cleanChapterId = String(chapterId).replace(/^lesson_/, '');

    const [{ data: existingSession }, { data: existingCompletedRow }] = await Promise.all([
      supabase
        .from("student_lesson_sessions")
        .select("*")
        .eq("user_id", userId)
        .eq("chapter_id", cleanChapterId)
        .maybeSingle(),
      supabase
        .from("mock_results")
        .select("id")
        .eq("user_id", userId)
        .eq("mock_id", `lesson_${cleanChapterId}`)
        .maybeSingle()
    ]);

    const alreadyCompleted = existingSession?.status === 'completed' || Boolean(existingCompletedRow);
    if (existingSession?.status === 'completed' && Number(existingSession.scroll_progress) >= 100) {
      return res.json({ success: true });
    }
    const clampedProgress = Math.min(100, Math.max(0, Number(scrollProgress) || 0));
    const status = alreadyCompleted ? 'completed' : (clampedProgress === 100 ? 'viewed_to_end' : 'in_progress');
    const nextProgress = alreadyCompleted
      ? 100
      : Math.max(clampedProgress, Number(existingSession?.scroll_progress) || 0);

    const { error } = await supabase
      .from("student_lesson_sessions")
      .update({
        scroll_progress: nextProgress,
        status,
        last_active_at: new Date().toISOString()
      })
      .eq("user_id", userId)
      .eq("chapter_id", cleanChapterId);

    if (error) throw error;
    res.json({ success: true });

  } catch (error) {
    console.error("Lesson progress update error:", error);
    res.status(500).json({ error: "Failed to update lesson progress" });
  }
});

// Mark or unmark lesson completion in Supabase (syncs student_lesson_sessions + mock_results)
app.post("/api/lesson/session/complete", authMiddleware, lessonAccess, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { chapterId, subject, completed = true, scrollProgress } = req.body;
    if (!chapterId || !subject) {
      return res.status(400).json({ error: "Missing required fields chapterId or subject" });
    }

    const cleanChapterId = String(chapterId).replace(/^lesson_/, '');
    const lessonMockId = `lesson_${cleanChapterId}`;
    const isComplete = completed !== false;
    const nowIso = new Date().toISOString();

    const { error: upsertErr } = await supabase
      .from("student_lesson_sessions")
      .upsert([{
        user_id: userId,
        chapter_id: cleanChapterId,
        subject,
        scroll_progress: isComplete ? 100 : Math.min(95, Math.max(0, Number(scrollProgress) || 0)),
        status: isComplete ? 'completed' : 'in_progress',
        last_active_at: nowIso
      }], { onConflict: "user_id,chapter_id" });

    if (upsertErr) throw upsertErr;

    if (isComplete) {
      const { data: existingLessonRow, error: lookupErr } = await supabase
        .from("mock_results")
        .select("id")
        .eq("user_id", userId)
        .eq("mock_id", lessonMockId)
        .maybeSingle();

      if (lookupErr) throw lookupErr;

      if (!existingLessonRow) {
        const { error: insertErr } = await supabase
          .from("mock_results")
          .insert([{
            user_id: userId,
            mock_id: lessonMockId,
            mock_title: "SMART_LESSON",
            score: 100,
            total_questions: 1,
            correct: 1,
            wrong: 0,
            skipped: 0,
            time_taken: 0,
            subject,
            difficulty: "Standard"
          }]);
        if (insertErr && insertErr.code !== '23505') throw insertErr;
      }
    } else {
      const { error: deleteErr } = await supabase
        .from("mock_results")
        .delete()
        .eq("user_id", userId)
        .eq("mock_id", lessonMockId);
      if (deleteErr) throw deleteErr;
    }

    invalidateAttemptDataCache(userId);

    res.json({
      success: true,
      chapterId: cleanChapterId,
      lessonMockId,
      completed: isComplete,
      status: isComplete ? 'completed' : 'in_progress'
    });
  } catch (error) {
    console.error("Lesson session completion error:", error);
    res.status(500).json({ error: "Failed to save lesson completion" });
  }
});

// Get per-module completion state (preserves legacy completions when modules expand)
app.get("/api/lesson/session/modules/:chapterId", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const cleanChapterId = String(req.params.chapterId || "").replace(/^lesson_/, "").trim();
    if (!cleanChapterId) {
      return res.status(400).json({ error: "Missing chapterId" });
    }
    const totalModules = Math.max(1, Number(req.query.totalModules) || 1);
    const legacyModuleCount = Math.max(0, Number(req.query.legacyModuleCount ?? totalModules) || 0);

    const [{ data: sessions }, { data: completedMockRow }] = await Promise.all([
      supabase
        .from("student_lesson_sessions")
        .select("*")
        .eq("user_id", userId)
        .in("chapter_id", [cleanChapterId, `${MODPROG_PREFIX}${cleanChapterId}`]),
      supabase
        .from("mock_results")
        .select("id")
        .eq("user_id", userId)
        .eq("mock_id", `lesson_${cleanChapterId}`)
        .maybeSingle()
    ]);

    const mainSession = (sessions || []).find(s => s && s.chapter_id === cleanChapterId) || null;
    const legacyChapterCompleted = mainSession?.status === "completed" || Boolean(completedMockRow);
    const map = extractModuleProgressMap(sessions || []);
    const state = buildModuleProgressState({
      chapterId: cleanChapterId,
      totalModules,
      legacyModuleCount,
      legacyChapterCompleted,
      storedProgress: map[cleanChapterId] || null,
    });

    return res.json({ success: true, ...state });
  } catch (error) {
    console.error("Lesson module fetch error:", error);
    return res.status(500).json({ error: "Failed to load module progress" });
  }
});

// Save per-module completion state without resetting or deleting legacy chapter completion
app.post("/api/lesson/session/modules", authMiddleware, lessonAccess, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const {
      chapterId,
      subject = "General",
      completedIndices = [],
      totalModules = 1,
      legacyModuleCount
    } = req.body || {};

    const cleanChapterId = String(chapterId || "").replace(/^lesson_/, "").trim();
    if (!cleanChapterId) {
      return res.status(400).json({ error: "Missing chapterId" });
    }

    const normalizedTotal = Math.max(1, Number(totalModules) || 1);
    const normalizedLegacy = Math.min(
      normalizedTotal,
      Math.max(0, Number(legacyModuleCount ?? normalizedTotal) || 0)
    );
    const normalizedIndices = normalizeCompletedIndices(completedIndices, normalizedTotal);
    const nowIso = new Date().toISOString();

    const [{ data: existingRows }, { data: completedMockRow }] = await Promise.all([
      supabase
        .from("student_lesson_sessions")
        .select("*")
        .eq("user_id", userId)
        .in("chapter_id", [cleanChapterId, `${MODPROG_PREFIX}${cleanChapterId}`]),
      supabase
        .from("mock_results")
        .select("id")
        .eq("user_id", userId)
        .eq("mock_id", `lesson_${cleanChapterId}`)
        .maybeSingle()
    ]);

    const existingMain = (existingRows || []).find(s => s && s.chapter_id === cleanChapterId) || null;
    const legacyChapterCompleted = existingMain?.status === "completed" || Boolean(completedMockRow);

    const payloadJson = {
      completedIndices: normalizedIndices,
      totalModules: normalizedTotal,
      legacyModuleCount: normalizedLegacy,
      updatedAt: nowIso
    };

    // Preserve existing status ('completed' NEVER downgraded when new modules are added)
    const preservedStatus = legacyChapterCompleted
      ? "completed"
      : existingMain?.status || (normalizedIndices.length > 0 ? "in_progress" : "started");
    const preservedScroll = legacyChapterCompleted
      ? 100
      : Math.max(
          Number(existingMain?.scroll_progress) || 0,
          Math.round((normalizedIndices.length / normalizedTotal) * 100)
        );

    let savedNatively = false;
    const { error: nativeErr } = await supabase
      .from("student_lesson_sessions")
      .upsert([{
        user_id: userId,
        chapter_id: cleanChapterId,
        subject,
        scroll_progress: preservedScroll,
        status: preservedStatus,
        module_progress: payloadJson,
        last_active_at: nowIso
      }], { onConflict: "user_id,chapter_id" });

    if (!nativeErr) {
      savedNatively = true;
    } else {
      const msg = String(nativeErr.message || "");
      const missingCol =
        nativeErr.code === "PGRST204" ||
        nativeErr.code === "42703" ||
        /module_progress/i.test(msg);
      if (!missingCol) {
        throw nativeErr;
      }
      // Pre-migration fallback: store bitmask on dedicated metadata row without affecting completion rows
      const { error: metaErr } = await supabase
        .from("student_lesson_sessions")
        .upsert([{
          user_id: userId,
          chapter_id: `${MODPROG_PREFIX}${cleanChapterId}`,
          subject,
          scroll_progress: encodeBitmask(normalizedIndices),
          status: "module_meta",
          last_active_at: nowIso
        }], { onConflict: "user_id,chapter_id" });
      if (metaErr) throw metaErr;
    }

    const state = buildModuleProgressState({
      chapterId: cleanChapterId,
      totalModules: normalizedTotal,
      legacyModuleCount: normalizedLegacy,
      legacyChapterCompleted,
      storedProgress: payloadJson
    });

    invalidateAttemptDataCache(userId);
    return res.json({ success: true, storageMode: savedNatively ? "native_jsonb" : "session_meta_bitmask", ...state });
  } catch (error) {
    console.error("Lesson module save error:", error);
    return res.status(500).json({ error: "Failed to save module progress" });
  }
});

// Start revision event
app.post("/api/revision/start", authMiddleware, lessonAccess, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { chapterId, revisionType, startedAt } = req.body;
    if (!chapterId || !revisionType || !startedAt) {
      return res.status(400).json({ error: "Missing chapterId, revisionType, or startedAt" });
    }

    const { data, error } = await supabase
      .from("student_revisions")
      .insert([{
        user_id: userId,
        chapter_id: chapterId,
        revision_type: revisionType,
        status: 'started',
        started_at: startedAt
      }])
      .select();

    if (error) {
      // Handle unique constraint conflict gracefully (already started)
      if (error.code === '23505') {
        return res.json({ success: true, duplicate: true });
      }
      throw error;
    }

    res.json({ success: true, revision: data[0] });

  } catch (error) {
    console.error("Revision start error:", error);
    res.status(500).json({ error: "Failed to start revision session" });
  }
});

// Complete revision event
app.post("/api/revision/complete", authMiddleware, lessonAccess, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { chapterId, revisionType, startedAt, timeSpentSeconds, confidenceRating } = req.body;
    if (!chapterId || !revisionType || !startedAt) {
      return res.status(400).json({ error: "Missing chapterId, revisionType, or startedAt" });
    }

    const { data, error } = await supabase
      .from("student_revisions")
      .update({
        status: 'completed',
        completed_at: new Date().toISOString(),
        time_spent_seconds: timeSpentSeconds || 0,
        confidence_rating: confidenceRating || null
      })
      .eq("user_id", userId)
      .eq("chapter_id", chapterId)
      .eq("revision_type", revisionType)
      .eq("started_at", startedAt)
      .select();

    if (error) throw error;
    res.json({ success: true, updated: data });

  } catch (error) {
    console.error("Revision complete error:", error);
    res.status(500).json({ error: "Failed to complete revision session" });
  }
});

// ==============================================================================
// 📚 PREMIUM HANDWRITTEN REVISION NOTES SYSTEM (PROTECTED)
// ==============================================================================
app.get("/api/revision-notes/:chapterId", authMiddleware, requirePro, async (req, res) => {
  try {
    const { chapterId } = req.params;
    const cid = (chapterId || "").toLowerCase();

    let manifestFile = "data/revision_notes_manifest.json";
    if (cid === "physics-ch2" || cid === "motion-in-a-straight-line" || cid === "chapter2" || cid === "2") {
      manifestFile = "data/revision_notes_ch2_manifest.json";
    } else if (cid === "physics-ch3" || cid === "motion-in-a-plane" || cid === "chapter3" || cid === "3") {
      manifestFile = "data/revision_notes_ch3_manifest.json";
    } else if (cid === "physics-ch4" || cid === "laws-of-motion" || cid === "phy_mechanics" || cid === "chapter4" || cid === "4") {
      manifestFile = "data/revision_notes_ch4_manifest.json";
    } else if (cid === "physics-ch5" || cid === "work-energy-and-power" || cid === "phy_work_energy" || cid === "chapter5" || cid === "5") {
      manifestFile = "data/revision_notes_ch5_manifest.json";
    } else if (cid === "physics-ch6" || cid === "system-of-particles-and-rotational-motion" || cid === "phy_rotation" || cid === "rotational-motion" || cid === "chapter6" || cid === "6") {
      manifestFile = "data/revision_notes_ch6_manifest.json";
    } else if (cid === "physics-ch7" || cid === "gravitation" || cid === "phy_gravitation" || cid === "chapter7" || cid === "7") {
      manifestFile = "data/revision_notes_ch7_manifest.json";
    } else if (cid === "physics-ch8" || cid === "mechanical-properties-of-solids" || cid === "phy_mech_solid" || cid === "solids" || cid === "chapter8" || cid === "8") {
      manifestFile = "data/revision_notes_ch8_manifest.json";
    } else if (cid === "physics-ch9" || cid === "mechanical-properties-of-fluids" || cid === "phy_mech_fluid" || cid === "fluids" || cid === "chapter9" || cid === "9") {
      manifestFile = "data/revision_notes_ch9_manifest.json";
    } else if (cid === "physics-ch10" || cid === "thermal-properties-of-matter" || cid === "phy_thermal" || cid === "thermal" || cid === "chapter10" || cid === "10") {
      manifestFile = "data/revision_notes_ch10_manifest.json";
    }

    const manifestPath = path.resolve(__dirname, manifestFile);
    if (!fs.existsSync(manifestPath)) {
      return res.status(404).json({ success: false, error: "Revision notes not found on server" });
    }
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    res.json({
      success: true,
      user_id: req.user.id || req.user.userId,
      isPro: true,
      manifest
    });
  } catch (error) {
    console.error("Revision notes endpoint error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch revision notes" });
  }
});


// 9️⃣ UNIFIED INTELLIGENCE ORCHESTRATION ENGINE (PROTECTED)
app.get("/api/student/action-plan", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    // 1. Query database records in parallel using Promise.allSettled
    const [
      slsAttemptsRes,
      mockResultsRes,
      mockAttemptsRes,
      lessonSessionsRes,
      revisionsRes
    ] = await Promise.allSettled([
      fetchUserAttemptData(userId),
      supabase
        .from("mock_results")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: true })
        .order("id", { ascending: true }),
      supabase
        .from("mock_question_attempts")
        .select("*")
        .eq("user_id", userId),
      supabase
        .from("student_lesson_sessions")
        .select("*")
        .eq("user_id", userId),
      supabase
        .from("student_revisions")
        .select("*")
        .eq("user_id", userId)
    ]);

    const sources = {
      sls: "available",
      mock: "available",
      revision: "available",
      weaknesses: "available",
      lessonSessions: "available"
    };

    // Extract database queries and handle errors gracefully
    let parentAttempts = [];
    let questionAttempts = [];
    if (slsAttemptsRes.status === "fulfilled" && !slsAttemptsRes.value[0].error && !slsAttemptsRes.value[1].error) {
      parentAttempts = slsAttemptsRes.value[0].data || [];
      questionAttempts = slsAttemptsRes.value[1].data || [];
    } else {
      sources.sls = "unavailable";
      sources.revision = "unavailable";
      sources.weaknesses = "unavailable";
      console.error("Error fetching SLS attempt data:", slsAttemptsRes.reason || "database error");
    }

    let rawMockResults = [];
    if (mockResultsRes.status === "fulfilled" && !mockResultsRes.value.error) {
      rawMockResults = mockResultsRes.value.data || [];
    } else {
      sources.mock = "unavailable";
      console.error("Error fetching mock results:", mockResultsRes.reason || "database error");
    }

    let rawMockQuestionAttempts = [];
    if (mockAttemptsRes.status === "fulfilled" && !mockAttemptsRes.value.error) {
      rawMockQuestionAttempts = mockAttemptsRes.value.data || [];
    } else {
      sources.mock = "unavailable";
      console.error("Error fetching mock question attempts:", mockAttemptsRes.reason || "database error");
    }

    // Separate real full mocks from Quick Mocks, Smart Lesson markers, and PYQs
    const mockResults = rawMockResults.filter(isFullMockResult);
    const pyqMockResults = rawMockResults.filter(isPyqAttempt);
    const rawQuizParentAttempts = [...parentAttempts];
    const mockQuestionAttempts = rawMockQuestionAttempts.filter(mq =>
      mq &&
      mq.mock_id !== "quick_mock" &&
      !String(mq.mock_id || "").startsWith("qm_") &&
      !String(mq.mock_id || "").startsWith("lesson_") &&
      !isPyqAttempt(mq)
    );

    let lessonSessions = [];
    if (lessonSessionsRes.status === "fulfilled" && !lessonSessionsRes.value.error) {
      lessonSessions = lessonSessionsRes.value.data || [];
    } else {
      sources.lessonSessions = "unavailable";
      console.error("Error fetching lesson sessions:", lessonSessionsRes.reason || "database error");
    }

    let revisions = [];
    if (revisionsRes.status === "fulfilled" && !revisionsRes.value.error) {
      revisions = revisionsRes.value.data || [];
    } else {
      sources.revision = "unavailable";
      console.error("Error fetching revisions:", revisionsRes.reason || "database error");
    }

    // Merge authoritative completed chapters from BOTH student_lesson_sessions and legacy mock_results rows
    const completedChapterIdsSet = new Set();
    lessonSessions.forEach(s => {
      if (isModuleMetaSession(s)) return;
      if (s && s.status === 'completed' && s.chapter_id) {
        completedChapterIdsSet.add(String(s.chapter_id).replace(/^lesson_/, ''));
      }
    });
    rawMockResults.forEach(mr => {
      if (mr && (mr.mock_title === 'SMART_LESSON' || (mr.mock_id && mr.mock_id.startsWith('lesson_')))) {
        const cleanId = String(mr.mock_id || '').replace(/^lesson_/, '');
        if (cleanId) completedChapterIdsSet.add(cleanId);
      }
    });
    const completedChapterIds = Array.from(completedChapterIdsSet);

    // Derive active lessons from database sessions, excluding any already completed chapters
    const activeLessons = lessonSessions
      .filter(s => {
        if (!s || !s.chapter_id || isModuleMetaSession(s)) return false;
        const cleanId = String(s.chapter_id).replace(/^lesson_/, '');
        if (completedChapterIdsSet.has(cleanId)) return false;
        return s.status === 'started' || s.status === 'in_progress' || s.status === 'viewed_to_end';
      })
      .map(s => ({
        chapterId: String(s.chapter_id).replace(/^lesson_/, ''),
        progress: s.scroll_progress,
        lastOpened: new Date(s.last_active_at).getTime()
      }))
      .sort((a, b) => b.lastOpened - a.lastOpened);

    // 2. Perform intelligence calculations from domain engines with safety boundaries
    let slsRecommendations = [];
    let slsMastery = [];
    let revisionQueue = [];

    if (sources.sls === "available") {
      try {
        const analyticsRes = slsAnalytics.aggregateMetrics(parentAttempts, questionAttempts);
        const weaknessRes = slsWeaknessEngine.analyzeWeaknesses(analyticsRes);
        
        // SLS recommendations
        const recommendationsObj = slsRecommendationEngine.generateRecommendations(analyticsRes, weaknessRes, learningCatalog);
        slsRecommendations = recommendationsObj?.recommendations || [];

        // SLS mastery states
        const masteryObj = slsMasteryEngine.generateMasteryStates(analyticsRes, weaknessRes, parentAttempts, learningCatalog);
        slsMastery = masteryObj?.mastery || [];

        // SLS revision queue
        if (sources.revision === "available") {
          try {
            const completedRevisionsByChapter = buildCompletedRevisionsMap(revisions);
            revisionQueue = slsRevisionEngine.buildRevisionQueue(slsMastery, slsRecommendations, Date.now(), { completedRevisionsByChapter }) || [];
          } catch (err) {
            sources.revision = "unavailable";
            console.error("Error generating revision queue for orchestrator:", err);
          }
        }
      } catch (err) {
        sources.sls = "unavailable";
        sources.revision = "unavailable";
        sources.weaknesses = "unavailable";
        console.error("Error during SLS calculations in orchestrator:", err);
      }
    }

    let mockTrend = "insufficient_history";
    let mockRecs = null;
    let mockLearningActionsRes = [];

    if (sources.mock === "available") {
      try {
        const analytics = mockAnalytics.calculateAnalytics(mockResults, mockQuestionAttempts);
        mockTrend = analytics.analytics?.progress?.trend || "insufficient_history";
        mockLearningActionsRes = mockLearningActions.calculateLearningActions(mockQuestionAttempts)?.learningActions || [];
        mockRecs = mockRecommendations.calculateMockRecommendations({
          results: mockResults,
          attempts: mockQuestionAttempts,
          analytics,
          learningActions: mockLearningActionsRes
        });
      } catch (err) {
        sources.mock = "unavailable";
        console.error("Error during Mock calculations in orchestrator:", err);
      }
    }

    // 3. Invoke pure orchestrator function
    const actionPlan = studentActionOrchestrator.buildStudentActionPlan({
      slsRecommendations,
      revisionQueue,
      mockRecommendations: mockRecs,
      mockLearningActions: mockLearningActionsRes,
      slsMastery,
      activeLessons,
      completedChapterIds,
      mockAttemptsCount: mockResults.length,
      evidence: {
        quizAttempts: parentAttempts,
        mockResults,
        lessonSessions,
        revisions,
        completedChapterIds
      }
    });

    // 4. Generate Study Coach V2 payload
    const studyCoach = studyCoachPresenter.presentStudyCoach({
      actionPlan,
      quizAttempts: parentAttempts,
      mockResults,
      lessonSessions,
      revisions,
      questionAttempts,
      rawMockQuestionAttempts,
      pyqSessionsCount: rawMockResults.filter(mr => mr.mock_id?.startsWith("pyq_")).length,
      mockTrend
    });

    return res.json({
      success: true,
      ...actionPlan,
      studyCoach,
      sources
    });

  } catch (error) {
    console.error("Unified orchestrator error:", error);
    // Sanitize and return HTTP 500 without leaking stack trace details
    return res.status(500).json({ error: "Failed to generate student action plan due to internal error" });
  }
});

// 🔟 PERFORMANCE INSIGHTS ENDPOINT (PROTECTED)
app.get("/api/student/performance-insights", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    // 1. Query database records in parallel using Promise.allSettled
    const [
      userRes,
      slsAttemptsRes,
      mockResultsRes,
      mockAttemptsRes,
      lessonSessionsRes,
      revisionsRes,
      recoveryEventsRes
    ] = await Promise.allSettled([
      supabase
        .from("users")
        .select("name, email, plan, is_pro, plan_expiry")
        .eq("id", userId)
        .single(),
      // Performance loads full mocks separately and merges PYQs below.
      // Using the combined lesson feed here would count both a second time.
      Promise.all(chapterQuizQueries(userId)),
      supabase
        .from("mock_results")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: true })
        .order("id", { ascending: true }),
      supabase
        .from("mock_question_attempts")
        .select("*")
        .eq("user_id", userId),
      supabase
        .from("student_lesson_sessions")
        .select("*")
        .eq("user_id", userId),
      supabase
        .from("student_revisions")
        .select("*")
        .eq("user_id", userId),
      recoveryLifecycleService.fetchUserRecoveryEvents(supabase, userId)
    ]);

    const sources = {
      user: "available",
      sls: "available",
      mock: "available",
      revision: "available",
      lessonSessions: "available"
    };

    let userObj = null;
    if (userRes.status === "fulfilled" && !userRes.value.error) {
      userObj = userRes.value.data;
    } else {
      sources.user = "unavailable";
      if (userRes.status === "rejected") {
        console.error("Error fetching user data in insights:", userRes.reason);
      } else if (userRes.value?.error) {
        console.error("Error fetching user data in insights:", userRes.value.error);
      }
    }

    let parentAttempts = [];
    let questionAttempts = [];
    if (slsAttemptsRes.status === "fulfilled" && !slsAttemptsRes.value[0].error && !slsAttemptsRes.value[1].error) {
      parentAttempts = slsAttemptsRes.value[0].data || [];
      questionAttempts = slsAttemptsRes.value[1].data || [];
    } else {
      sources.sls = "unavailable";
      console.error("Error fetching SLS attempts in insights");
    }

    let rawMockResults = [];
    if (mockResultsRes.status === "fulfilled" && !mockResultsRes.value.error) {
      rawMockResults = mockResultsRes.value.data || [];
    } else {
      sources.mock = "unavailable";
      console.error("Error fetching mock results in insights");
    }

    let rawMockQuestionAttempts = [];
    if (mockAttemptsRes.status === "fulfilled" && !mockAttemptsRes.value.error) {
      rawMockQuestionAttempts = mockAttemptsRes.value.data || [];
    } else {
      sources.mock = "unavailable";
      console.error("Error fetching mock question attempts in insights");
    }

    // Separate real full mocks from Quick Mocks, Smart Lesson markers, and PYQs
    const mockResults = rawMockResults.filter(isFullMockResult);
    const pyqMockResults = rawMockResults.filter(isPyqAttempt);
    const rawQuizParentAttempts = [...parentAttempts];
    const mockQuestionAttempts = rawMockQuestionAttempts
      .filter(mq =>
        mq &&
        mq.mock_id !== "quick_mock" &&
        !String(mq.mock_id || "").startsWith("qm_") &&
        !String(mq.mock_id || "").startsWith("lesson_") &&
        !isPyqAttempt(mq)
      )
      .map(a => ({
        ...a,
        chapter_id: normalizeChapterId(a.chapter_id, a.mock_id),
        topic_id: normalizeTopicId(a.topic_id, a.chapter_id, a.mock_id),
      }));
    const pyqQuestionAttempts = rawMockQuestionAttempts.filter(mq => isPyqAttempt(mq));

    // Filter genuine CHAPTER_QUIZ attempts only (Full Mocks NEVER inflate chapterQuizzesCompleted or chapter mastery)
    parentAttempts = parentAttempts.filter(isChapterQuizAttempt).map(a => ({
      ...a,
      chapter_id: normalizeChapterId(a.chapter_id),
      assessment_type: ASSESSMENT_TYPES.CHAPTER_QUIZ,
    }));

    // Map raw PYQ attempts into questionAttempts format (preserving subject for chapter_id: null PYQs)
    const simulatedQuestionAttempts = pyqQuestionAttempts.map(a => ({
      id: a.id || `sim_q_${a.question_id}_${a.mock_result_id}`,
      quiz_attempt_id: a.mock_result_id,
      chapter_id: normalizeChapterId(a.chapter_id, a.mock_id),
      subject: a.subject,
      question_id: a.question_id,
      topic_id: normalizeTopicId(a.topic_id, a.chapter_id, a.mock_id),
      difficulty: a.difficulty,
      selected_answer: a.selected_answer,
      correct_answer: a.correct_answer,
      is_correct: a.is_correct,
      time_taken_seconds: a.time_taken_seconds || 0,
      estimated_time_seconds: a.estimated_time_seconds || 0,
      question_order: a.question_order || 1,
      answered_at: a.created_at || new Date().toISOString(),
      source_type: ASSESSMENT_TYPES.PYQ_PRACTICE
    }));

    questionAttempts = [
      ...questionAttempts.map(q => ({
        ...q,
        chapter_id: normalizeChapterId(q.chapter_id),
        topic_id: normalizeTopicId(q.topic_id, q.chapter_id),
        source_type: q.source_type || ASSESSMENT_TYPES.CHAPTER_QUIZ
      })),
      ...simulatedQuestionAttempts
    ];

    let lessonSessions = [];
    if (lessonSessionsRes.status === "fulfilled" && !lessonSessionsRes.value.error) {
      lessonSessions = lessonSessionsRes.value.data || [];
    } else {
      sources.lessonSessions = "unavailable";
      console.error("Error fetching lesson sessions in insights");
    }

    let revisions = [];
    if (revisionsRes.status === "fulfilled" && !revisionsRes.value.error) {
      revisions = revisionsRes.value.data || [];
    } else {
      sources.revision = "unavailable";
      console.error("Error fetching revisions in insights");
    }

    const recoveryEvents = recoveryEventsRes.status === "fulfilled" && Array.isArray(recoveryEventsRes.value)
      ? recoveryEventsRes.value
      : [];

    // 2. Invoke the performance insights service
    const examDate = new Date('2027-06-07T00:00:00');
    const dynamicDaysRemaining = Math.max(0, Math.ceil((examDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
    const performanceInsights = performanceInsightsService.calculatePerformanceInsights({
      userObj,
      parentAttempts,
      rawParentAttempts: rawQuizParentAttempts,
      questionAttempts,
      mockResults,
      pyqResults: pyqMockResults,
      mockQuestionAttempts,
      lessonSessions,
      revisions,
      recoveryEvents,
      daysUntilExam: dynamicDaysRemaining,
      examLabel: "IISER IAT 2027",
      currentPhaseId: "FOUNDATION",
      sources
    });

    return res.json({
      success: true,
      ...performanceInsights
    });

  } catch (error) {
    console.error("Performance insights endpoint error:", error);
    return res.status(500).json({ error: "Failed to load performance insights due to an internal error" });
  }
});

// ========================================================
// 🏆 PREVIOUS YEAR QUESTIONS (PYQ) PRACTICE ENGINE ENDPOINTS (PROTECTED)
// ========================================================

// 1. GET PYQ SUMMARY STATISTICS & CONTENT
app.get("/api/student/pyq-summary", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    const pyqQuestions = require("./data/pyqQuestions.json");
    const learningCatalog = require("./data/learningCatalog.json");

    // Fetch user attempts & results for PYQ sessions (mock_id starts with pyq_)
    const [resultsRes, attemptsRes] = await Promise.all([
      supabase.from("mock_results").select("*").eq("user_id", userId),
      supabase.from("mock_question_attempts").select("*").eq("user_id", userId)
    ]);

    if (resultsRes.error) throw resultsRes.error;
    if (attemptsRes.error) throw attemptsRes.error;

    const canonical = buildCanonicalPyqSummary({
      mockResults: resultsRes.data || [],
      mockQuestionAttempts: attemptsRes.data || [],
      pyqQuestions,
      learningCatalog,
      inMemoryModes: pyqSessionModes,
    });

    res.json({
      success: true,
      summary: canonical.summary,
      recentSessions: canonical.recentSessions,
      highFrequencyTopics: canonical.highFrequencyTopics,
    });

  } catch (error) {
    console.error("GET /api/student/pyq-summary error:", error);
    res.status(500).json({ error: "Failed to load PYQ summary data" });
  }
});

// 2. START A NEW PYQ SESSION
app.post("/api/pyq/session/start", authMiddleware, starterOrPro(isFreePaperRequest), async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    const {
      count,
      yearRange,
      practiceMode,
      filter,
      chapterId,
      subject,
      exam,
      difficulty
    } = req.body;

    const pyqQuestions = require("./data/pyqQuestions.json");

    // 1. Initial Filtering by scope
    let pool = [...pyqQuestions];

    if (exam && exam !== "All") {
      pool = pool.filter(q => q.exam === exam);
    }
    if (subject && subject !== "All") {
      pool = pool.filter(q => q.subject.toLowerCase() === subject.toLowerCase());
    }
    if (chapterId) {
      pool = pool.filter(q => q.chapterId === chapterId);
    }

    // Filter by difficulty (Cognitive depth: Foundation, Rank Deciders, Real Exam Mix)
    if (difficulty && difficulty !== "all") {
      if (difficulty === "hard" || difficulty === "rank_booster") {
        pool = pool.filter(q => q.difficulty?.toLowerCase() === "hard");
      } else if (difficulty === "foundation" || difficulty === "easy") {
        pool = pool.filter(q => q.difficulty?.toLowerCase() === "easy" || q.difficulty?.toLowerCase() === "medium");
      } else {
        pool = pool.filter(q => q.difficulty?.toLowerCase() === difficulty.toLowerCase());
      }
    }

    // Filter by yearRange (Reflecting official IAT format evolution)
    if (yearRange && yearRange !== "all") {
      if (yearRange === "recent_5" || yearRange === "modern") {
        // Modern CBT pattern (2021-2024)
        pool = pool.filter(q => q.year >= 2021);
      } else if (yearRange === "classic") {
        pool = pool.filter(q => q.year < 2021);
      } else if (Array.isArray(yearRange)) {
        const yearsSet = new Set(yearRange.map(Number));
        pool = pool.filter(q => yearsSet.has(q.year));
      } else if (!isNaN(Number(yearRange))) {
        pool = pool.filter(q => q.year === Number(yearRange));
      }
    }

    // 2. Apply attempt filters (unattempted, incorrect)
    const [attemptsRes, resultsRes] = await Promise.all([
      supabase.from("mock_question_attempts").select("mock_result_id, question_id, is_correct").eq("user_id", userId),
      supabase.from("mock_results").select("id, created_at").eq("user_id", userId)
    ]);

    if (attemptsRes.error) throw attemptsRes.error;
    if (resultsRes.error) throw resultsRes.error;

    const resultsMap = {};
    (resultsRes.data || []).forEach(r => {
      resultsMap[r.id] = new Date(r.created_at).getTime();
    });

    const latestAttempts = {};
    (attemptsRes.data || []).forEach(att => {
      const qId = att.question_id;
      const timestamp = resultsMap[att.mock_result_id] || 0;
      if (!latestAttempts[qId] || timestamp > latestAttempts[qId].timestamp) {
        latestAttempts[qId] = {
          is_correct: att.is_correct,
          timestamp
        };
      }
    });

    if (filter === "unattempted") {
      pool = pool.filter(q => !latestAttempts[q.id]);
    } else if (filter === "incorrect") {
      pool = pool.filter(q => latestAttempts[q.id] && !latestAttempts[q.id].is_correct);
    }

    // 3. Shuffle pool
    const shuffled = pool.sort(() => 0.5 - Math.random());

    // 4. Slice to requested count
    let requestedCount = count === "all" ? shuffled.length : parseInt(count, 10);
    if (isNaN(requestedCount) || requestedCount <= 0) {
      requestedCount = 10;
    }
    const finalCount = Math.min(requestedCount, shuffled.length);
    const selectedQuestions = shuffled.slice(0, finalCount);

    // 5. Security audit: strip correct answers and explanations before sending to client
    const clientQuestions = selectedQuestions.map(q => ({
      id: q.id,
      question: q.question,
      image: q.image || q.imageUrl || null,
      options: q.options,
      subject: q.subject,
      chapterId: q.chapterId,
      topicId: q.topicId,
      difficulty: q.difficulty,
      exam: q.exam,
      year: q.year
    }));

    const sessionId = require("crypto").randomUUID();
    rememberPyqSessionMode(sessionId, practiceMode);

    res.json({
      success: true,
      sessionId,
      questions: clientQuestions,
      availableCount: pool.length
    });

  } catch (error) {
    console.error("POST /api/pyq/session/start error:", error);
    res.status(500).json({ error: "Failed to generate PYQ practice session" });
  }
});

// 3. SUBMIT PYQ SESSION
app.post("/api/pyq/session/submit", authMiddleware, starterOrPro(isFreePaperSubmission), async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    const {
      submissionId,
      mockId,
      mockTitle,
      practiceMode,
      startedAt,
      completedAt,
      answers
    } = req.body;

    if (!mockId || !answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: "Missing required submission fields" });
    }

    // 1. Idempotency Check
    const parentId = submissionId || require("crypto").randomUUID();
    const resolvedPracticeMode = normalizePracticeMode(practiceMode) || pyqSessionModes.get(String(parentId)) || null;
    if (resolvedPracticeMode) rememberPyqSessionMode(parentId, resolvedPracticeMode);

    const { data: existingParent, error: parentErr } = await supabase
      .from("mock_results")
      .select("*")
      .eq("id", parentId)
      .maybeSingle();

    if (parentErr) throw parentErr;

    if (existingParent) {
      if (existingParent.user_id !== userId || existingParent.mock_id !== mockId) {
        return res.status(409).json({ error: "This submission ID is already in use." });
      }
      const correct = existingParent.correct;
      const wrong = existingParent.wrong;
      const skipped = existingParent.skipped;
      const totalQuestions = existingParent.total_questions;
      const totalTimeSeconds = existingParent.time_taken || 0;
      const answeredQuestions = correct + wrong;
      const accuracy = answeredQuestions > 0 ? Math.round((correct / answeredQuestions) * 100) : 0;
      const coverage = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0;
      const marks = existingParent.marks ?? computeIatMarks(correct, wrong);

      return res.json({
        success: true,
        mockResultId: existingParent.id,
        score: existingParent.score,
        marks,
        maxMarks: totalQuestions * 4,
        totalQuestions,
        accuracy,
        coverage,
        correct,
        wrong,
        skipped,
        totalTimeSeconds,
        practiceMode: normalizePracticeMode(existingParent.practice_mode) || resolvedPracticeMode,
      });
    }

    // 2. Validate and score answers on server side (reject duplicate questionIds within a submission)
    const pyqQuestions = require("./data/pyqQuestions.json");
    const pyqById = new Map(pyqQuestions.map(q => [q.id, q]));
    const seenQIds = new Set();
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    let totalTimeSeconds = 0;

    const questionAttempts = [];

    for (let i = 0; i < answers.length; i++) {
      const ans = answers[i];
      if (!ans || !ans.questionId || seenQIds.has(ans.questionId)) {
        return res.status(400).json({ error: `Duplicate or invalid questionId in submission: ${ans?.questionId}` });
      }
      seenQIds.add(ans.questionId);

      const origQuestion = pyqById.get(ans.questionId);
      if (!origQuestion) {
        return res.status(400).json({ error: `Question with ID ${ans.questionId} not found in database` });
      }

      const rawSel = ans.selectedAnswer;
      const isAnswered = rawSel !== null && rawSel !== undefined && Number(rawSel) >= 0;
      if (isAnswered && (!Number.isInteger(Number(rawSel)) || Number(rawSel) >= (origQuestion.options?.length || 4))) {
        return res.status(400).json({ error: `Invalid selectedAnswer for ${ans.questionId}` });
      }
      const isCorrect = isAnswered && Number(rawSel) === origQuestion.correct;
      const responseState = !isAnswered ? "skipped" : isCorrect ? "correct" : "incorrect";

      if (!isAnswered) {
        skipped++;
      } else if (isCorrect) {
        correct++;
      } else {
        wrong++;
      }

      totalTimeSeconds += Math.max(0, Number(ans.timeTakenSeconds) || 0);

      questionAttempts.push({
        mock_result_id: parentId,
        user_id: userId,
        mock_id: mockId,
        question_id: ans.questionId,
        chapter_id: origQuestion.chapterId,
        topic_id: origQuestion.topicId,
        subject: origQuestion.subject,
        difficulty: origQuestion.difficulty,
        selected_answer: isAnswered ? Number(rawSel) : null,
        correct_answer: origQuestion.correct,
        is_correct: isCorrect,
        response_state: responseState,
        time_taken_seconds: Math.max(0, Number(ans.timeTakenSeconds) || 0),
        estimated_time_seconds: 60, // default estimate
        question_order: i + 1
      });
    }

    const score = correct;
    const marks = computeIatMarks(correct, wrong);
    const maxMarks = answers.length * 4;
    const answeredQuestions = correct + wrong;
    const accuracy = answeredQuestions > 0 ? Math.round((correct / answeredQuestions) * 100) : 0;
    const coverage = answers.length > 0 ? Math.round((answeredQuestions / answers.length) * 100) : 0;

    const firstQuestion = pyqById.get(answers[0].questionId);
    const subject = firstQuestion ? firstQuestion.subject : "Mixed";
    const difficulty = firstQuestion ? firstQuestion.difficulty : "Mixed";

    // 3. Database inserts (with safe fallback if optional metadata columns are not yet present in DB)
    const parentRow = {
      id: parentId,
      user_id: userId,
      mock_id: mockId,
      mock_title: mockTitle || "PYQ Practice",
      assessment_type: ASSESSMENT_TYPES.PYQ_PRACTICE,
      ...(resolvedPracticeMode ? { practice_mode: resolvedPracticeMode } : {}),
      score,
      marks,
      total_questions: answers.length,
      correct,
      wrong,
      skipped,
      time_taken: totalTimeSeconds,
      subject,
      difficulty,
      created_at: completedAt || new Date().toISOString()
    };
    const insertParentErr = await insertWithOptionalCols("mock_results", [parentRow], [
      "assessment_type",
      "practice_mode",
      "marks",
    ]);

    if (insertParentErr) throw insertParentErr;

    const insertChildrenErr = await insertWithOptionalCols("mock_question_attempts", questionAttempts, [
      "response_state",
    ]);

    if (insertChildrenErr) {
      // rollback parent record
      await supabase.from("mock_results").delete().eq("id", parentId);
      throw insertChildrenErr;
    }

    invalidateAttemptDataCache(userId);

    // Trigger action resolution inside action orchestrator recalculations if needed
    res.json({
      success: true,
      mockResultId: parentId,
      score,
      marks,
      maxMarks,
      totalQuestions: answers.length,
      accuracy,
      coverage,
      correct,
      wrong,
      skipped,
      totalTimeSeconds,
      practiceMode: resolvedPracticeMode,
    });

  } catch (error) {
    console.error("POST /api/pyq/session/submit error:", error);
    res.status(500).json({ error: "Failed to submit PYQ session results" });
  }
});

// ========================================================
// CONCEPT RECOVERY LIFECYCLE & INDEPENDENT CHECK ENDPOINTS (Phase 9.1)
// ========================================================

async function resolveUserIsProFlag(userId) {
  const { data: u } = await supabase
    .from("users")
    .select("plan, is_pro, plan_expiry")
    .eq("id", userId)
    .maybeSingle();
  if (!u) return false;
  const plan = String(u.plan || "").toUpperCase();
  const isProPlan = plan === "PRO" || plan === "MONTHLY" || plan === "SIX_MONTH" || plan === "ANNUAL";
  const isPro = u.is_pro === true || isProPlan;
  const hasExpired = Boolean(u.plan_expiry && Date.parse(u.plan_expiry) <= Date.now());
  return Boolean(isPro && !hasExpired);
}

app.get("/api/recovery/summary", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });
    const events = await recoveryLifecycleService.fetchUserRecoveryEvents(supabase, userId);
    const recoveryLifecycle = recoveryLifecycleService.resolveConceptRecoveryMap({
      recoveryEvents: events,
    });
    return res.json({ success: true, recoveryLifecycle, eventsCount: events.length });
  } catch (err) {
    console.error("GET /api/recovery/summary error:", err);
    return res.status(500).json({ error: "Failed to load recovery summary" });
  }
});

app.post("/api/recovery/guided-retry", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const {
      chapterId,
      topicId,
      subject,
      sourceAssessmentId,
      sourceQuestionId,
      selectedAnswer,
      idempotencyKey,
    } = req.body || {};

    if (!chapterId && !topicId) {
      return res.status(400).json({ error: "Missing chapterId or topicId" });
    }

    const graded = await recoveryLifecycleService.gradeGuidedRetryQuestion({
      supabase,
      userId,
      chapterId,
      sourceAssessmentId,
      sourceQuestionId,
      selectedAnswer,
    });
    const passed = graded.isCorrect;
    const eventType = passed
      ? recoveryLifecycleService.RECOVERY_EVENT_TYPES.GUIDED_RETRY_PASSED
      : recoveryLifecycleService.RECOVERY_EVENT_TYPES.GUIDED_RETRY_FAILED;

    const result = await recoveryLifecycleService.recordRecoveryEvent({
      supabase,
      userId,
      chapterId,
      topicId: topicId || chapterId,
      subject,
      eventType,
      evidenceType: recoveryLifecycleService.RECOVERY_EVIDENCE_TYPES.GUIDED_RETRY,
      sourceAssessmentId,
      sourceQuestionId,
      isCorrect: passed,
      idempotencyKey,
      metadata: {
        selectedAnswer: graded.selectedAnswer,
        gradingSource: graded.gradingSource,
        note: passed
          ? "Guided retry passed after reviewing explanation; awaiting fresh independent verification."
          : "Guided retry attempted without mastery confirmation yet.",
      },
    });

    return res.json({
      success: true,
      persisted: result.persisted,
      duplicate: result.duplicate,
      tableMissing: Boolean(result.tableMissing),
      event: result.event,
      isCorrect: passed,
      gradingSource: graded.gradingSource,
      recoveryStatus: passed
        ? recoveryLifecycleService.RECOVERY_STATES.GUIDED_RETRY_PASSED
        : recoveryLifecycleService.RECOVERY_STATES.NEEDS_REVIEW,
      message: passed
        ? "Correct on retry! You've reviewed this concept successfully. Answer a fresh question independently to demonstrate recovery."
        : "Not quite yet — review the step-by-step explanation and try solving it again.",
    });
  } catch (err) {
    console.error("POST /api/recovery/guided-retry error:", err);
    return res.status(Number.isInteger(err?.status) ? err.status : 500).json({
      error: err?.message || "Failed to record guided retry"
    });
  }
});

app.post("/api/recovery/revision-complete", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const { chapterId, topicId, subject, moduleId, idempotencyKey } = req.body || {};
    if (!chapterId) {
      return res.status(400).json({ error: "Missing chapterId" });
    }

    const result = await recoveryLifecycleService.recordRecoveryEvent({
      supabase,
      userId,
      chapterId,
      topicId: topicId || chapterId,
      subject,
      eventType: recoveryLifecycleService.RECOVERY_EVENT_TYPES.REVISION_COMPLETED,
      evidenceType: recoveryLifecycleService.RECOVERY_EVIDENCE_TYPES.LESSON_REVISION,
      idempotencyKey,
      metadata: { moduleId: moduleId || null },
    });

    return res.json({
      success: true,
      persisted: result.persisted,
      duplicate: result.duplicate,
      event: result.event,
      recoveryStatus: recoveryLifecycleService.RECOVERY_STATES.REVISION_COMPLETED,
      message: "Concept revision noted. Answer a fresh independent question when ready to demonstrate recovery.",
    });
  } catch (err) {
    console.error("POST /api/recovery/revision-complete error:", err);
    return res.status(500).json({ error: "Failed to record concept revision" });
  }
});

app.get("/api/recovery/independent-question", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const { chapterId, topicId, excludeQuestionIds, recurring } = req.query || {};
    if (!chapterId) {
      return res.status(400).json({ error: "Missing chapterId" });
    }

    const clientExcluded = String(excludeQuestionIds || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const [isPro, history] = await Promise.all([
      resolveUserIsProFlag(userId),
      recoveryLifecycleService.collectUserExcludedHistory({
        supabase,
        userId,
        clientExcludedIds: clientExcluded,
      }),
    ]);

    const selection = recoveryLifecycleService.selectIndependentRecoveryCandidate({
      chapterId: String(chapterId),
      topicId: topicId ? String(topicId) : "",
      excludeQuestionIds: history.excludedQuestionIds,
      excludeStemHashes: history.excludedStemHashes,
      isPro,
      isRecurring: recurring === "true" || recurring === "1",
    });

    if (!selection.available || !selection.question) {
      const target = chapterRegistry.resolveChapterEntry(String(chapterId), isPro);
      return res.json({
        success: true,
        available: false,
        reason: selection.reason || "NO_ELIGIBLE_CONCEPT_QUESTION",
        quickMock: target.quickMock,
        message: selection.message || recoveryLifecycleService.UNAVAILABLE_RECOVERY_MESSAGE,
      });
    }

    const q = selection.question;
    const { token: verificationToken } = recoveryLifecycleService.issueVerificationSessionToken({
      userId,
      chapterId: selection.targetConcept.chapterId,
      topicId: selection.targetConcept.topicId,
      canonicalKey: selection.targetConcept.canonicalKey,
      questionId: q.id,
      qConceptKey: q.canonicalKey,
      stemHash: q.stemHash,
    });

    return res.json({
      success: true,
      available: true,
      verificationToken,
      question: {
        id: q.id,
        sourceType: q.sourceType,
        chapterId: q.chapterId,
        sourceChapterId: q.sourceChapterId,
        topicId: q.topicId,
        canonicalConceptId: q.canonicalConceptId,
        subject: q.subject,
        question: q.question,
        image: q.image,
        options: q.options,
        difficulty: q.difficulty,
        matchScope: q.matchScope,
      },
    });
  } catch (err) {
    console.error("GET /api/recovery/independent-question error:", err);
    return res.status(500).json({ error: "Failed to load verification question" });
  }
});

app.post("/api/recovery/independent-check", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const {
      questionId,
      chapterId,
      topicId,
      subject,
      selectedAnswer,
      verificationToken,
      sourceAssessmentId,
      idempotencyKey,
    } = req.body || {};
    if (!questionId || selectedAnswer === undefined || selectedAnswer === null) {
      return res.status(400).json({ error: "Missing questionId or selectedAnswer" });
    }

    const [isPro, history] = await Promise.all([
      resolveUserIsProFlag(userId),
      recoveryLifecycleService.collectUserExcludedHistory({ supabase, userId }),
    ]);

    let graded;
    try {
      graded = recoveryLifecycleService.gradeIndependentRecoveryQuestion({
        questionId,
        chapterId,
        topicId,
        selectedAnswer,
        isPro,
        verificationToken,
        userId,
        excludedQuestionIds: history.excludedQuestionIds,
        excludedStemHashes: history.excludedStemHashes,
        pastEvents: history.pastEvents,
        requireSessionToken: true,
      });
    } catch (accessErr) {
      const status = accessErr.status || 403;
      return res.status(status).json({
        success: false,
        code: accessErr.code || "PRO_REQUIRED",
        error: accessErr.message || "SmartPrep Pro Pass required for this question.",
      });
    }

    if (!graded) {
      return res.status(404).json({ error: "Verification question not found" });
    }

    // Exact replay / duplicate submission of same verification session returns cached outcome cleanly
    if (graded.duplicateSession) {
      return res.json({
        success: true,
        isCorrect: graded.isCorrect,
        correctAnswer: graded.correctAnswer,
        explanation: graded.explanation,
        persisted: true,
        duplicate: true,
        recoveryStatus: graded.isCorrect
          ? recoveryLifecycleService.RECOVERY_STATES.RETENTION_PENDING
          : recoveryLifecycleService.RECOVERY_STATES.NEEDS_REVIEW,
        message: graded.isCorrect
          ? "Independent check already recorded — recovery remains queued for spaced retention confirmation."
          : "Incorrect on this fresh check — review the solution and revisit this concept before trying another question.",
      });
    }

    const eventType = graded.isCorrect
      ? recoveryLifecycleService.RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_PASSED
      : recoveryLifecycleService.RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_FAILED;

    const effectiveIdempotency =
      graded.sessionIdempotencyKey ||
      idempotencyKey ||
      `indep_${userId}_${graded.chapterId}_${graded.topicId}_${graded.questionId}`;

    const recorded = await recoveryLifecycleService.recordRecoveryEvent({
      supabase,
      userId,
      chapterId: graded.chapterId,
      topicId: graded.topicId,
      subject,
      eventType,
      evidenceType: recoveryLifecycleService.RECOVERY_EVIDENCE_TYPES.TARGETED_RECOVERY_CHECK,
      sourceAssessmentId,
      sourceQuestionId: graded.questionId,
      isCorrect: graded.isCorrect,
      idempotencyKey: effectiveIdempotency,
      metadata: {
        selectedAnswer: graded.selectedAnswer,
        verificationMode: "independent_recovery_check",
        sessionId: graded.sessionId,
        servedQuestionId: graded.questionId,
        canonicalConceptId: graded.canonicalConceptId,
        canonicalKey: graded.canonicalKey,
        stemHash: graded.stemHash,
      },
    });

    const priorFailures = history.pastEvents.filter(
      (ev) =>
        ev &&
        ev.chapter_id === graded.chapterId &&
        ev.topic_id === graded.topicId &&
        (ev.event_type === recoveryLifecycleService.RECOVERY_EVENT_TYPES.INDEPENDENT_REASSESSMENT_FAILED || ev.is_correct === false)
    ).length;

    const nextStatus = graded.isCorrect
      ? recoveryLifecycleService.RECOVERY_STATES.RETENTION_PENDING
      : priorFailures >= 1
        ? recoveryLifecycleService.RECOVERY_STATES.RECURRING_WEAKNESS
        : recoveryLifecycleService.RECOVERY_STATES.NEEDS_REVIEW;

    return res.json({
      success: true,
      isCorrect: graded.isCorrect,
      correctAnswer: graded.correctAnswer,
      explanation: graded.explanation,
      canonicalConceptId: graded.canonicalConceptId,
      persisted: recorded.persisted,
      duplicate: recorded.duplicate,
      recoveryStatus: nextStatus,
      message: graded.isCorrect
        ? "Independent check passed! Recovery is queued for retention confirmation across future assessments."
        : "Incorrect on this fresh check — review the solution and revisit this concept before trying another question.",
    });
  } catch (err) {
    console.error("POST /api/recovery/independent-check error:", err);
    return res.status(500).json({ error: "Failed to verify recovery check" });
  }
});

// ========================================================

const httpServer = app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

if (httpServer && typeof httpServer === "object") {
  // Exceed upstream proxy idle timeout (e.g. Railway Envoy ~60s) to avoid mid-request TCP RST / ERR_CONNECTION_CLOSED
  httpServer.keepAliveTimeout = 65000;
  httpServer.headersTimeout = 66000;
  httpServer.requestTimeout = 30000;
}

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});
