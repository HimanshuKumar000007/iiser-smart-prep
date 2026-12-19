import { useCallback, useEffect, useRef, useState } from 'react';
import { getApiBase } from '../lib/utils';

export const SESSION = 'Sign in again to sync your progress.';
export const INVALID = 'The response was incomplete.';
const token = () => localStorage.getItem('IAT_TOKEN');
type Snapshot<T> = { owner: string | null; path: string | null; data: T | null; error: string | null; loading: boolean };

// One live read per resource. Keep verified results only in this mounted session.
export function useStudentResource<T>(path: string | null, parse: (payload: unknown) => T) {
  const owner = token();
  const [state, setState] = useState<Snapshot<T>>({ owner, path, data: null, error: null, loading: !!path });
  const active = useRef<AbortController | null>(null);

  const refresh = useCallback(async () => {
    if (!path || active.current || owner !== token()) return;
    const controller = new AbortController();
    active.current = controller;
    const current = () => controller === active.current && token() === owner;
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    const same = (s: Snapshot<T>) => s.owner === owner && s.path === path ? s.data : null;
    setState(s => ({ owner, path, loading: true, data: same(s), error: s.owner === owner && s.path === path ? s.error : null }));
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
      if (current()) setState({ owner, path, loading: false, data, error: null });
    } catch {
      if (!current()) return;
      const error = controller.signal.aborted ? 'The request timed out.' : message;
      setState(s => ({ owner, path, loading: false, error, data: allowPrevious ? same(s) : null }));
    } finally {
      window.clearTimeout(timeout);
      if (controller === active.current) active.current = null;
    }
  }, [owner, path, parse]);

  useEffect(() => {
    let mounted = true;
    // Strict Mode remounts effects synchronously. Don't start a discarded request.
    queueMicrotask(() => { if (mounted) void refresh(); });
    return () => {
      mounted = false;
      active.current?.abort();
      active.current = null;
    };
  }, [refresh]);

  const valid = !!path && state.path === path && state.owner === owner;
  const data = valid ? state.data : null;
  const error = valid ? state.error : null;
  return { data, error, stale: !!error && !!data, loading: valid ? state.loading : !!path, refresh };
}

export function requireData(condition: unknown): asserts condition {
  if (!condition) throw new Error(INVALID);
}

export const count = (n: unknown): n is number => Number.isSafeInteger(n) && Number(n) >= 0;
export const percentage = (n: unknown): n is number => Number.isFinite(n) && Number(n) >= 0 && Number(n) <= 100;
