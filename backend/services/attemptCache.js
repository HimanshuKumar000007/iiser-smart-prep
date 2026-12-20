/**
 * Shared short-lived attempt data cache keyed by user ID to de-duplicate concurrent
 * SLS dashboard requests while allowing submission endpoints to invalidate immediately.
 */
const attemptDataCache = new Map();
const CACHE_DURATION = 1500;

function invalidateAttemptDataCache(userId) {
  if (!userId) return;
  attemptDataCache.delete(userId);
  attemptDataCache.delete(`promise_${userId}`);
}

module.exports = { attemptDataCache, CACHE_DURATION, invalidateAttemptDataCache };
