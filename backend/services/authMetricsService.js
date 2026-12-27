/**
 * Authentication & Edge Reliability Telemetry Service
 *
 * Tracks request counts, status classes, upstream timeouts, Supabase errors,
 * and latency percentiles cleanly in memory without ever storing or logging
 * passwords, JWTs, OAuth tokens, or student email PII.
 */

const MAX_LATENCY_SAMPLES = 200;

function createEndpointBucket() {
  return {
    totalRequests: 0,
    successCount: 0,
    invalidCredentialsCount: 0,
    rateLimitedCount: 0,
    clientErrorCount: 0,
    server5xxCount: 0,
    supabaseErrorCount: 0,
    upstreamTimeoutCount: 0,
    slowOver1500MsCount: 0,
    maxLatencyMs: 0,
    latencies: [],
  };
}

const buckets = new Map();
const startedAtIso = new Date().toISOString();

function getBucket(routeKey) {
  if (!buckets.has(routeKey)) {
    buckets.set(routeKey, createEndpointBucket());
  }
  return buckets.get(routeKey);
}

function recordAuthEvent({
  route = "unknown",
  status = 200,
  latencyMs = 0,
  outcome = "ok",
  supabaseError = false,
  upstreamTimeout = false,
} = {}) {
  const b = getBucket(String(route));
  const safeLatency = Number.isFinite(Number(latencyMs)) && Number(latencyMs) >= 0 ? Math.round(Number(latencyMs)) : 0;

  b.totalRequests++;
  if (safeLatency > b.maxLatencyMs) b.maxLatencyMs = safeLatency;
  if (safeLatency > 1500) b.slowOver1500MsCount++;
  b.latencies.push(safeLatency);
  if (b.latencies.length > MAX_LATENCY_SAMPLES) b.latencies.shift();

  if (status >= 200 && status < 400) {
    b.successCount++;
  } else if (status === 401 && outcome === "invalid_credentials") {
    b.invalidCredentialsCount++;
  } else if (status === 429) {
    b.rateLimitedCount++;
  } else if (status >= 400 && status < 500) {
    b.clientErrorCount++;
  } else if (status >= 500) {
    b.server5xxCount++;
  }

  if (supabaseError) b.supabaseErrorCount++;
  if (upstreamTimeout) b.upstreamTimeoutCount++;

  if (status >= 500 || upstreamTimeout || supabaseError) {
    console.warn(
      JSON.stringify({
        event: "auth_monitor_alert",
        route,
        status,
        latencyMs: safeLatency,
        outcome,
        supabaseError: Boolean(supabaseError),
        upstreamTimeout: Boolean(upstreamTimeout),
        timestamp: new Date().toISOString(),
      })
    );
  }
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

function getAuthMetricsSnapshot() {
  const endpoints = {};
  let totalRequests = 0;
  let server5xxCount = 0;
  let supabaseErrorCount = 0;
  let upstreamTimeoutCount = 0;

  for (const [route, b] of buckets.entries()) {
    const sorted = [...b.latencies].sort((a, bVal) => a - bVal);
    totalRequests += b.totalRequests;
    server5xxCount += b.server5xxCount;
    supabaseErrorCount += b.supabaseErrorCount;
    upstreamTimeoutCount += b.upstreamTimeoutCount;

    endpoints[route] = {
      totalRequests: b.totalRequests,
      successCount: b.successCount,
      invalidCredentialsCount: b.invalidCredentialsCount,
      rateLimitedCount: b.rateLimitedCount,
      clientErrorCount: b.clientErrorCount,
      server5xxCount: b.server5xxCount,
      supabaseErrorCount: b.supabaseErrorCount,
      upstreamTimeoutCount: b.upstreamTimeoutCount,
      slowOver1500MsCount: b.slowOver1500MsCount,
      failureRatePct: b.totalRequests > 0
        ? Number(((b.server5xxCount / b.totalRequests) * 100).toFixed(2))
        : 0,
      p50LatencyMs: percentile(sorted, 50),
      p95LatencyMs: percentile(sorted, 95),
      maxLatencyMs: b.maxLatencyMs,
    };
  }

  return {
    startedAt: startedAtIso,
    uptimeSeconds: Math.round(process.uptime()),
    totals: {
      totalRequests,
      server5xxCount,
      supabaseErrorCount,
      upstreamTimeoutCount,
    },
    endpoints,
  };
}

function resetAuthMetricsForTest() {
  buckets.clear();
}

module.exports = {
  recordAuthEvent,
  getAuthMetricsSnapshot,
  resetAuthMetricsForTest,
};
