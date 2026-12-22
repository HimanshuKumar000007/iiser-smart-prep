import { useCallback, useEffect, useRef, useState } from 'react';
import { getApiBase } from '../lib/utils';

export const SESSION = 'Sign in again to sync your progress.';
export const INVALID = 'The response was incomplete.';
const token = () => localStorage.getItem('IAT_TOKEN');
type Snapshot<T> = { owner: string | null; path: string | null; data: T | null; error: string | null; loading: boolean };

// Session-scoped response cache so switching tabs never flashes "Syncing..." or "-" for already-fetched data.
const resourceCache = new Map<string, unknown>();
const cacheGenerationMap = new Map<string, number>();
let globalMutationSeq = 0;
let pendingAssessmentSyncUntil = 0;
const syncListeners = new Set<(pathPrefix?: string, markPendingSync?: boolean) => void>();

export function isAssessmentSyncPending() {
  return Date.now() < pendingAssessmentSyncUntil;
}

export function clearPendingAssessmentSync() {
  pendingAssessmentSyncUntil = 0;
}

export function invalidateStudentResources(pathPrefix?: string, options?: { markPendingSync?: boolean }) {
  globalMutationSeq += 1;
  if (options?.markPendingSync) {
    pendingAssessmentSyncUntil = Date.now() + 15000;
  }
  if (!pathPrefix) {
    resourceCache.clear();
    cacheGenerationMap.clear();
  } else {
    for (const key of resourceCache.keys()) {
      if (key.includes(pathPrefix)) {
        resourceCache.delete(key);
        cacheGenerationMap.delete(key);
      }
    }
  }
  for (const listener of syncListeners) {
    try {
      listener(pathPrefix, Boolean(options?.markPendingSync));
    } catch {
      // Ignore individual subscriber errors
    }
  }
}

function readCached<T>(owner: string | null, path: string | null, parse: (payload: unknown) => T): T | null {
  if (!owner || !path) return null;
  const key = `${owner}::${path}`;
  if (!resourceCache.has(key)) return null;
  if ((cacheGenerationMap.get(key) ?? 0) < globalMutationSeq) {
    resourceCache.delete(key);
    cacheGenerationMap.delete(key);
    return null;
  }
  try {
    return parse(resourceCache.get(key));
  } catch {
    resourceCache.delete(key);
    cacheGenerationMap.delete(key);
    return null;
  }
}

export function useStudentResource<T>(path: string | null, parse: (payload: unknown) => T) {
  const owner = token();
  const [state, setState] = useState<Snapshot<T> & { syncing?: boolean }>(() => {
    const cached = readCached(owner, path, parse);
    return { owner, path, data: cached, error: null, loading: !!path && cached == null, syncing: !!path && cached == null && isAssessmentSyncPending() };
  });
  const active = useRef<AbortController | null>(null);
  const seqRef = useRef<number>(0);

  // Evict stale tokens whenever account changes and clear mounted snapshot
  useEffect(() => {
    if (!owner) {
      resourceCache.clear();
      cacheGenerationMap.clear();
    } else {
      const prefix = `${owner}::`;
      for (const key of resourceCache.keys()) {
        if (!key.startsWith(prefix)) {
          resourceCache.delete(key);
          cacheGenerationMap.delete(key);
        }
      }
    }
    setState(prev => {
      if (prev.owner === owner && prev.path === path) return prev;
      const cached = readCached(owner, path, parse);
      return { owner, path, data: cached, error: null, loading: !!path && cached == null, syncing: false };
    });
  }, [owner, path, parse]);

  const refresh = useCallback(async (force = false) => {
    if (!path || owner !== token()) return;
    if (active.current && !force) return;
    if (active.current) {
      // Abort older in-flight GET so it can never overwrite newer confirmed state.
      active.current.abort();
      active.current = null;
    }
    const reqId = ++seqRef.current;
    const mutationSeqAtStart = globalMutationSeq;
    const controller = new AbortController();
    active.current = controller;
    const current = () =>
      reqId === seqRef.current &&
      mutationSeqAtStart === globalMutationSeq &&
      controller === active.current &&
      token() === owner;
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    const cachedNow = readCached(owner, path, parse);
    const same = (s: Snapshot<T>) => (s.owner === owner && s.path === path && s.data != null ? s.data : cachedNow);
    setState(s => {
      const prevData = same(s);
      return {
        owner,
        path,
        loading: prevData == null,
        syncing: true,
        data: prevData,
        error: s.owner === owner && s.path === path ? s.error : null,
      };
    });
    let message = 'Couldn’t reach SmartPrep.';
    let allowPrevious = true;
    try {
      if (!owner) {
        allowPrevious = false;
        message = SESSION;
        throw new Error(message);
      }
      const response = await fetch(getApiBase() + path, {
        headers: { Authorization: 'Bearer ' + owner }, signal: controller.signal, cache: 'no-store',
      });
      if (!response.ok) {
        allowPrevious = response.status >= 500 || [408, 429].includes(response.status);
        message = response.status === 401 ? SESSION : response.status === 403 ? 'Access unavailable.' :
          'Couldn’t load progress (HTTP ' + response.status + ').';
        throw new Error(message);
      }
      message = INVALID;
      const json = await response.json();
      if (!current()) return;
      const data = parse(json);
      if (owner && path && mutationSeqAtStart === globalMutationSeq) {
        const cacheKey = `${owner}::${path}`;
        resourceCache.set(cacheKey, json);
        cacheGenerationMap.set(cacheKey, mutationSeqAtStart);
      }
      if (current()) {
        clearPendingAssessmentSync();
        setState({ owner, path, loading: false, syncing: false, data, error: null });
      }
    } catch {
      if (!current()) return;
      const error = controller.signal.aborted ? 'The request timed out.' : message;
      setState(s => ({ owner, path, loading: false, syncing: false, error, data: allowPrevious ? same(s) : null }));
    } finally {
      window.clearTimeout(timeout);
      if (controller === active.current) active.current = null;
    }
  }, [owner, path, parse]);

  useEffect(() => {
    const onInvalidate = (pathPrefix?: string, markPending?: boolean) => {
      if (!path) return;
      if (!pathPrefix || path.includes(pathPrefix)) {
        // Abort any older in-flight GET predating the mutation so it never overwrites fresh results.
        if (active.current) {
          active.current.abort();
          active.current = null;
        }
        setState(s => ({ ...s, syncing: Boolean(markPending) || s.syncing }));
      }
    };
    syncListeners.add(onInvalidate);
    return () => { syncListeners.delete(onInvalidate); };
  }, [path]);

  useEffect(() => {
    let mounted = true;
    // Strict Mode remounts effects synchronously. Don't start a discarded request.
    queueMicrotask(() => { if (mounted) void refresh(false); });
    return () => {
      mounted = false;
      active.current?.abort();
      active.current = null;
    };
  }, [refresh]);

  const forceRefresh = useCallback(() => refresh(true), [refresh]);
  const valid = !!path && state.path === path && state.owner === owner;
  const cachedFallback = !valid ? readCached(owner, path, parse) : null;
  const data = valid ? state.data : cachedFallback;
  const error = valid ? state.error : null;
  return {
    data,
    error,
    stale: !!error && !!data,
    loading: valid ? state.loading : (!!path && cachedFallback == null),
    syncing: valid ? Boolean(state.syncing) : false,
    refresh: forceRefresh,
  };
}

export function requireData(condition: unknown): asserts condition {
  if (!condition) throw new Error(INVALID);
}

export const count = (n: unknown): n is number => Number.isSafeInteger(n) && Number(n) >= 0;
export const percentage = (n: unknown): n is number => Number.isFinite(n) && Number(n) >= 0 && Number(n) <= 100;
