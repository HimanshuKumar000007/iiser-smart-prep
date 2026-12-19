import { useCallback, useEffect, useRef, useState } from 'react';
import { getApiBase } from '../lib/utils';
import { storageOwner } from '../components/dashboard/mockLibrary';
import { emptyPlan, readPlan, type Snapshot } from '../components/dashboard/aiPathGenerator';

type Status = 'loading' | 'ready' | 'unavailable' | 'temporary' | 'saving' | 'unsaved';
const endpoint = getApiBase() + '/api/user/study-plan';

function starterCacheKey() {
  const owner = storageOwner();
  return owner ? 'smartprep_starter_plan_' + owner : null;
}

function loadStarterCache(): Snapshot | null {
  try {
    const key = starterCacheKey();
    if (!key) return null;
    const raw = JSON.parse(localStorage.getItem(key) || 'null');
    if (!raw?.plan?.id) return null;
    return readPlan({ ...raw, success: true, exists: true });
  } catch {
    return null;
  }
}

function writeStarterCache(snapshot: Snapshot) {
  try {
    const key = starterCacheKey();
    if (key) localStorage.setItem(key, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors in private browsing.
  }
}

async function request(token: string, value?: Snapshot) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(endpoint, {
      method: value ? 'POST' : 'GET', cache: 'no-store', signal: controller.signal,
      headers: { Authorization: 'Bearer ' + token, ...(value && { 'Content-Type': 'application/json' }) },
      body: value && JSON.stringify(value),
    });
    if (!response.ok) throw new Error('Study plan request failed');
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

// Keep pending changes alive while the student opens a reader or a mock.
// Only this endpoint belongs to the planner. Lesson intelligence comes from App.
export function useSlsMyPath(active: boolean) {
  const token = localStorage.getItem('IAT_TOKEN');
  const [data, setData] = useState(emptyPlan);
  const [status, setStatus] = useState<Status>('loading');
  const [attempt, setAttempt] = useState(0);
  const session = useRef({ token, started: false, sending: false, seeded: false, pending: null as Snapshot | null });
  useEffect(() => {
    if (token !== session.current.token) {
      session.current = { token, started: false, sending: false, seeded: false, pending: null };
      setData(emptyPlan());
      setStatus('loading');
    }
    const owner = session.current;
    if (!active || owner.started) return;
    if (!token) { setStatus('unavailable'); return; }
    owner.started = true;
    setStatus('loading');
    request(token).then(readPlan).then(snapshot => {
      if (session.current !== owner) return;
      if (!snapshot.plan.id) {
        const cached = loadStarterCache();
        if (cached) {
          setData(cached);
          setStatus('ready');
          return;
        }
      }
      setData(snapshot);
      setStatus('ready');
    }).catch(() => {
      if (session.current !== owner) return;
      const cached = loadStarterCache();
      if (cached) {
        setData(cached);
        setStatus('ready');
        return;
      }
      setStatus('unavailable');
    });
  }, [active, token, attempt]);

  // The endpoint replaces the whole document. Serialise writes and collapse rapid edits.
  async function flush() {
    const owner = session.current;
    if (owner.sending || !token || token !== owner.token) return;
    owner.sending = true;
    setStatus('saving');
    try {
      while (owner.pending && session.current === owner) {
        const value = owner.pending;
        const result = await request(token, value);
        if (!result?.success || result.cloudSynced !== true) throw new Error('Not saved');
        if (value === owner.pending) owner.pending = null;
      }
      if (session.current === owner) setStatus('ready');
    } catch {
      if (session.current === owner) setStatus('unsaved');
    } finally {
      owner.sending = false;
    }
  }
  const save = useCallback((value: Snapshot) => {
    if (!token || token !== session.current.token || token !== localStorage.getItem('IAT_TOKEN') ||
        status === 'loading') return;
    setData(value);
    writeStarterCache(value);
    if (status === 'unavailable' || status === 'temporary') {
      // A failed read must never be followed by a blind overwrite.
      setStatus('temporary');
      return;
    }
    session.current.pending = value;
    void flush();
  }, [token, status]);

  // Persist the deterministic starter schedule on first load without blocking UI on missing cloud table migrations.
  const seedStarter = useCallback((value: Snapshot) => {
    const owner = session.current;
    if (!token || token !== owner.token || token !== localStorage.getItem('IAT_TOKEN')) return;
    if (owner.seeded || status !== 'ready' || data.plan.id) return;
    owner.seeded = true;
    setData(value);
    writeStarterCache(value);
    void request(token, value).catch(() => {
      // Local starter cache guarantees identical schedule on revisit even if cloud sync is deferred.
    });
  }, [token, status, data.plan.id]);

  function retry() {
    if (status === 'unsaved') return void flush();
    if (status === 'temporary') setData(emptyPlan());
    session.current.started = false;
    setAttempt(n => n + 1);
  }
  useEffect(() => {
    if (status !== 'unsaved' && status !== 'saving' && status !== 'temporary') return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = true; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [status]);
  return token === session.current.token ? { data, status, save, seedStarter, retry } :
    { data: emptyPlan(), status: 'loading' as const, save, seedStarter, retry };
}

export function useSeedStarterPlan(
  planner: ReturnType<typeof useSlsMyPath>,
  waiting: boolean,
  monday: string,
  days: Snapshot['plan']['week'] extends infer W ? W extends { days: infer D } ? D : never : never,
  startedAt?: string | null,
) {
  const { status, data, seedStarter } = planner;
  const { plan } = data;
  useEffect(() => {
    if (status !== 'ready' || waiting || plan.id) return;
    const owner = storageOwner() || 'local';
    const createdAt = startedAt && Number.isFinite(Date.parse(startedAt))
      ? startedAt
      : new Date().toISOString();
    seedStarter({
      ...data,
      plan: { ...plan, id: 'starter_' + owner, createdAt, week: { monday, days } },
    });
  }, [status, waiting, plan, monday, days, data, seedStarter, startedAt]);
}
