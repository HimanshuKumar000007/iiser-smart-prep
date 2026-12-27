const crypto = require("crypto");
const jwt = require("jsonwebtoken");

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || typeof secret !== "string" || !secret.trim()) {
    throw new Error("JWT_SECRET environment variable is missing");
  }
  return secret;
}

function signSessionJwt(payload, expiresIn = "7d") {
  return jwt.sign(payload, getJwtSecret(), {
    algorithm: "HS256",
    expiresIn,
  });
}

function verifyAuthJwt(token) {
  if (!token || typeof token !== "string") {
    throw new Error("Missing JWT");
  }
  return jwt.verify(token, getJwtSecret(), {
    algorithms: ["HS256"],
  });
}

function hashPasswordResetToken(rawToken) {
  const clean = String(rawToken || "").trim();
  if (!clean) return "";
  return crypto.createHash("sha256").update(clean).digest("hex");
}

function constantTimeSecretMatch(provided, expected) {
  if (typeof provided !== "string" || typeof expected !== "string") return false;
  const aClean = provided.trim();
  const bClean = expected.trim();
  if (!aClean || !bClean) return false;
  const aDigest = crypto.createHash("sha256").update(aClean).digest();
  const bDigest = crypto.createHash("sha256").update(bClean).digest();
  return crypto.timingSafeEqual(aDigest, bDigest);
}

function constantTimeHexMatch(provided, expected) {
  if (typeof provided !== "string" || typeof expected !== "string") return false;
  const a = provided.trim().toLowerCase();
  const b = expected.trim().toLowerCase();
  if (!a || !b || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
}

function normalizeEmail(raw) {
  return typeof raw === "string" ? raw.trim().toLowerCase() : "";
}

function resolveClientIp(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.ip || req.socket?.remoteAddress || "unknown";
}

function resolveEntitlementSnapshot(user, now = new Date()) {
  if (!user) {
    return {
      isPro: false,
      status: "FREE",
      planId: null,
      startedAt: null,
      expiresAt: null,
      daysRemaining: 0,
      plan: "FREE",
      is_pro: false,
      entitlementSource: "free",
    };
  }
  const rawPlan = String(user.plan || "").toUpperCase();
  const isProPlan = rawPlan === "PRO" || rawPlan === "MONTHLY" || rawPlan === "SIX_MONTH" || rawPlan === "ANNUAL";
  const isProFlag = user.is_pro === true || isProPlan;
  const nowMs = now.getTime();

  let status = "FREE";
  let hasExpired = false;
  let daysRemaining = 0;

  if (isProFlag) {
    if (user.plan_expiry) {
      const expiryMs = new Date(user.plan_expiry).getTime();
      if (Number.isFinite(expiryMs) && expiryMs > nowMs) {
        status = "ACTIVE";
        daysRemaining = Math.max(0, Math.ceil((expiryMs - nowMs) / (24 * 60 * 60 * 1000)));
      } else {
        status = "EXPIRED";
        hasExpired = true;
      }
    } else {
      status = "ACTIVE";
      daysRemaining = 9999;
    }
  }

  const active = Boolean(isProFlag && !hasExpired);
  return {
    isPro: active,
    status,
    planId: user.plan || null,
    startedAt: user.created_at || null,
    expiresAt: user.plan_expiry || null,
    daysRemaining,
    plan: active ? "PRO" : "FREE",
    is_pro: active,
    entitlementSource: user.entitlement_source || (active ? "paid_razorpay" : "free"),
  };
}

function createBoundedRateLimiter({
  name,
  windowMs,
  maxRequests,
  message,
  keyFn,
  onLimit,
  bypassInTestOnly = false,
}) {
  const store = new Map();
  const MAX_ENTRIES = 10000;

  function pruneIfNeeded(now) {
    if (store.size < MAX_ENTRIES) return;
    for (const [k, entry] of store.entries()) {
      if (now > entry.resetAt) store.delete(k);
    }
    while (store.size >= MAX_ENTRIES) {
      const oldestKey = store.keys().next().value;
      if (!oldestKey) break;
      store.delete(oldestKey);
    }
  }

  const middleware = (req, res, next) => {
    if (bypassInTestOnly && process.env.NODE_ENV !== "production") {
      const testUsers = new Set(["2c1dab78-afb2-450e-ad16-4eefd2fe64e6", "3d2e5f6a-1122-3344-5566-778899aabbcc"]);
      if (req.user && testUsers.has(req.user.id)) return next();
    }

    const now = Date.now();
    const rawKeys = typeof keyFn === "function" ? keyFn(req) : [resolveClientIp(req)];
    const keys = (Array.isArray(rawKeys) ? rawKeys : [rawKeys]).filter(Boolean);
    if (keys.length === 0) keys.push(resolveClientIp(req));

    pruneIfNeeded(now);

    for (const k of keys) {
      const fullKey = `${name}:${k}`;
      const existing = store.get(fullKey);
      const entry = existing && now <= existing.resetAt ? existing : { count: 0, resetAt: now + windowMs };
      entry.count += 1;
      store.set(fullKey, entry);

      if (entry.count > maxRequests) {
        const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
        res.setHeader("Retry-After", String(retryAfterSec));
        if (typeof onLimit === "function") onLimit(req, k);
        return res.status(429).json({
          error: message || "Too many requests. Please try again later.",
          retryAfterSeconds: retryAfterSec,
        });
      }
    }

    return next();
  };

  middleware._resetForTest = () => store.clear();
  return middleware;
}

module.exports = {
  getJwtSecret,
  signSessionJwt,
  verifyAuthJwt,
  hashPasswordResetToken,
  constantTimeSecretMatch,
  constantTimeHexMatch,
  normalizeEmail,
  resolveClientIp,
  resolveEntitlementSnapshot,
  createBoundedRateLimiter,
};
