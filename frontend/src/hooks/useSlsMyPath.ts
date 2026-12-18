import { useEffect, useRef, useState } from 'react';
import { getApiBase } from '../lib/utils';
import { emptyPlan, readPlan, type Snapshot } from '../components/dashboard/aiPathGenerator';

type Status = 'loading' | 'ready' | 'unavailable' | 'temporary' | 'saving' | 'unsaved';
const endpoint = getApiBase() + '/api/user/study-plan';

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
  const session = useRef({ token, started: false, sending: false, pending: null as Snapshot | null });
  useEffect(() => {
    if (token !== session.current.token) {
      session.current = { token, started: false, sending: false, pending: null };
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
      setData(snapshot);
      setStatus('ready');
    }).catch(() => {
      if (session.current === owner) setStatus('unavailable');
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
  function save(value: Snapshot) {
    if (!token || token !== session.current.token || token !== localStorage.getItem('IAT_TOKEN') ||
        status === 'loading') return;
    setData(value);
    if (status === 'unavailable' || status === 'temporary') {
      // A failed read must never be followed by a blind overwrite.
      setStatus('temporary');
      return;
    }
    session.current.pending = value;
    void flush();
  }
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
  return token === session.current.token ? { data, status, save, retry } :
    { data: emptyPlan(), status: 'loading' as const, save, retry };
}
