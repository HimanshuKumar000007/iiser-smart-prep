import { useCallback, useEffect, useRef, useState } from 'react';
import { getApiBase } from '../lib/utils';
import { storageOwner } from '../components/dashboard/mockLibrary';
import {
  emptyPlan,
  parseStudyPlanResponse,
  type OnboardingPreferences,
  type Period,
  type Snapshot,
  type StudyPlanResponse,
} from '../components/dashboard/aiPathGenerator';

export type PlannerPhase =
  | 'loading'
  | 'needs_personalisation'
  | 'generating'
  | 'ready'
  | 'sync_failed';

export type PlannerSyncState = 'idle' | 'saving' | 'unsaved';

const endpoint = getApiBase() + '/api/user/study-plan';

const ONBOARDING_LOCAL_KEYS = [
  'onboarding_exam',
  'onboarding_days',
  'onboarding_hours',
  'onboarding_strong',
  'onboarding_weak',
  'onboarding_level',
  'onboarding_completed',
  'onboarding_completed_at',
] as const;

function clearStaleStarterStorage() {
  try {
    const owner = storageOwner();
    if (owner) localStorage.removeItem('smartprep_starter_plan_' + owner);
  } catch {
    // Ignore storage access restrictions
  }
}

export function readLocalOnboardingPreferences(): OnboardingPreferences | null {
  try {
    if (localStorage.getItem('onboarding_completed') !== 'true') return null;
    const examRaw = localStorage.getItem('onboarding_exam');
    const exam = examRaw === 'both' || examRaw === 'nest' ? examRaw : 'iiser';
    const rawHours = Number(localStorage.getItem('onboarding_hours'));
    const rawDays = Number(localStorage.getItem('onboarding_days'));
    const hours = Number.isFinite(rawHours) && rawHours > 0 ? Math.min(12, Math.max(1, Math.round(rawHours))) : null;
    const days = Number.isFinite(rawDays) && rawDays > 0 ? Math.min(7, Math.max(1, Math.round(rawDays))) : null;
    const strongParsed = JSON.parse(localStorage.getItem('onboarding_strong') || '[]');
    const weakParsed = JSON.parse(localStorage.getItem('onboarding_weak') || '[]');
    const completedAt = localStorage.getItem('onboarding_completed_at') || new Date().toISOString();
    return {
      exam,
      days,
      hours,
      strong: Array.isArray(strongParsed) ? strongParsed : [],
      weak: Array.isArray(weakParsed) ? weakParsed : [],
      completedAt,
    };
  } catch {
    return null;
  }
}

export function clearLocalOnboardingPreferences() {
  try {
    for (const k of ONBOARDING_LOCAL_KEYS) localStorage.removeItem(k);
  } catch {
    // Ignore
  }
}

async function requestStudyPlan(token: string, payload?: Record<string, unknown>): Promise<StudyPlanResponse & { cloudSynced?: boolean; error?: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(endpoint, {
      method: payload ? 'POST' : 'GET',
      cache: 'no-store',
      signal: controller.signal,
      headers: {
        Authorization: 'Bearer ' + token,
        ...(payload ? { 'Content-Type': 'application/json' } : {}),
      },
      body: payload ? JSON.stringify(payload) : undefined,
    });
    const body = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(body?.error || body?.notice || 'Study plan request failed');
    }
    return body;
  } finally {
    clearTimeout(timer);
  }
}

// Keep pending edits alive across navigation between Dashboard, My Path, and Readers.
// Never auto-generate or fall back to an unconfirmed 3-hour starter plan.
export function useSlsMyPath(active: boolean) {
  const token = localStorage.getItem('IAT_TOKEN');
  const [phase, setPhase] = useState<PlannerPhase>('loading');
  const [syncState, setSyncState] = useState<PlannerSyncState>('idle');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [data, setData] = useState<Snapshot>(emptyPlan);
  const [onboardingPreferences, setOnboardingPreferences] = useState<OnboardingPreferences | null>(null);
  const [isLegacyStarter, setIsLegacyStarter] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const session = useRef({
    token,
    started: false,
    sending: false,
    creating: false,
    pending: null as { snapshot: Snapshot; regenerate?: boolean; resolve?: (ok: boolean) => void }[] | null,
  });

  useEffect(() => {
    if (token !== session.current.token) {
      session.current = { token, started: false, sending: false, creating: false, pending: null };
      setData(emptyPlan());
      setOnboardingPreferences(null);
      setIsLegacyStarter(false);
      setSaveError(null);
      setSyncState('idle');
      setPhase('loading');
    }
    const owner = session.current;
    if (!active || owner.started) return;
    if (!token) {
      setPhase('sync_failed');
      setSaveError('Please log in again to load your study plan.');
      return;
    }

    owner.started = true;
    clearStaleStarterStorage();
    setPhase('loading');
    setSaveError(null);

    requestStudyPlan(token)
      .then(parseStudyPlanResponse)
      .then(async (parsed) => {
        if (session.current !== owner) return;
        let obs = parsed.onboardingPreferences;

        // If user arrived right after pre-signup onboarding and login.html sync hasn't landed yet,
        // promote & persist local onboarding choices to Supabase once without overriding confirmed plans.
        if (parsed.personalisationStatus !== 'confirmed' && !obs) {
          const localObs = readLocalOnboardingPreferences();
          if (localObs) {
            try {
              const syncRes = await requestStudyPlan(token, {
                mode: 'onboarding',
                onboardingPreferences: localObs,
              });
              if (session.current !== owner) return;
              if (syncRes?.cloudSynced) {
                obs = syncRes.onboardingPreferences ?? localObs;
                clearLocalOnboardingPreferences();
              } else {
                obs = localObs;
              }
            } catch {
              obs = localObs;
            }
          }
        } else if (parsed.personalisationStatus === 'confirmed' || obs) {
          clearLocalOnboardingPreferences();
        }

        if (session.current !== owner) return;
        setOnboardingPreferences(obs);
        setData(parsed.snapshot);
        setIsLegacyStarter(parsed.personalisationStatus === 'legacy_starter');

        if (parsed.confirmed) {
          setPhase('ready');
          setSyncState('idle');
        } else {
          setPhase('needs_personalisation');
          setSyncState('idle');
        }
      })
      .catch((err) => {
        if (session.current !== owner) return;
        setSaveError(err instanceof Error ? err.message : 'Unable to load your saved study plan.');
        setPhase('sync_failed');
      });
  }, [active, token, attempt]);

  // Serialise confirmed post-ready updates and report failures honestly.
  async function flushQueue() {
    const owner = session.current;
    if (owner.sending || !token || token !== owner.token) return;
    owner.sending = true;
    setSyncState('saving');
    setSaveError(null);

    try {
      while (owner.pending && owner.pending.length > 0 && session.current === owner) {
        const batch = owner.pending.splice(0, owner.pending.length);
        const latest = batch[batch.length - 1];
        try {
          const res = await requestStudyPlan(token, {
            mode: 'confirm',
            ...(latest.regenerate ? { regenerate: true } : {}),
            ...latest.snapshot,
          });
          if (!res?.success || res.cloudSynced !== true) {
            throw new Error(res?.error || 'Could not sync changes to the server.');
          }
          if (session.current === owner && res.plan) {
            setData(prev => ({ ...prev, plan: { ...prev.plan, ...res.plan } }));
          }
          batch.forEach(item => item.resolve?.(true));
        } catch (err) {
          // Restore latest unsent item so Retry can flush it without losing edits
          if (!owner.pending) owner.pending = [];
          owner.pending.unshift(latest);
          for (let i = 0; i < batch.length - 1; i++) batch[i].resolve?.(false);
          batch[batch.length - 1].resolve?.(false);
          throw err;
        }
      }
      if (session.current === owner) {
        setSyncState('idle');
        setSaveError(null);
      }
    } catch (err) {
      if (session.current === owner) {
        setSyncState('unsaved');
        setSaveError(err instanceof Error ? err.message : 'Changes could not be saved.');
      }
    } finally {
      owner.sending = false;
    }
  }

  // First-time confirmation & generation from Setup screen (blocks double submit & never marks ready on fail)
  const confirmPlan = useCallback(
    async (nextSnapshot: Snapshot, nextOnboarding?: OnboardingPreferences | null): Promise<boolean> => {
      const owner = session.current;
      if (!token || token !== owner.token || token !== localStorage.getItem('IAT_TOKEN')) return false;
      if (owner.creating) return false;
      owner.creating = true;
      setPhase('generating');
      setSaveError(null);

      try {
        const res = await requestStudyPlan(token, {
          mode: 'confirm',
          ...nextSnapshot,
          ...(nextOnboarding ? { onboardingPreferences: nextOnboarding } : {}),
        });
        if (session.current !== owner) return false;
        if (!res?.success || res.cloudSynced !== true) {
          throw new Error(res?.error || 'Failed to save your study plan.');
        }
        clearLocalOnboardingPreferences();
        setData({
          ...nextSnapshot,
          plan: res.plan ? { ...nextSnapshot.plan, ...res.plan } : nextSnapshot.plan,
        });
        setIsLegacyStarter(false);
        setSyncState('idle');
        setPhase('ready');
        return true;
      } catch (err) {
        if (session.current !== owner) return false;
        setSaveError(
          err instanceof Error
            ? err.message
            : 'We couldn’t save your study plan right now. Please try again.',
        );
        setPhase('needs_personalisation');
        return false;
      } finally {
        owner.creating = false;
      }
    },
    [token],
  );

  // Confirmed plan edits (session checks, weekly checklist, morning/evening switch, PlanEditor updates)
  const save = useCallback(
    (value: Snapshot, options?: { regenerate?: boolean }): Promise<boolean> => {
      const owner = session.current;
      if (!token || token !== owner.token || token !== localStorage.getItem('IAT_TOKEN')) {
        return Promise.resolve(false);
      }
      if (phase !== 'ready') return Promise.resolve(false);

      setData(value);
      return new Promise<boolean>((resolve) => {
        if (!owner.pending) owner.pending = [];
        owner.pending.push({ snapshot: value, regenerate: options?.regenerate, resolve });
        void flushQueue();
      });
    },
    [token, phase],
  );

  function retry() {
    if (phase === 'ready' && syncState === 'unsaved') {
      void flushQueue();
      return;
    }
    session.current.started = false;
    setAttempt(n => n + 1);
  }

  useEffect(() => {
    if (syncState !== 'unsaved' && syncState !== 'saving' && phase !== 'generating') return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [syncState, phase]);

  const activeToken = token === session.current.token;
  return activeToken
    ? {
        phase,
        syncState,
        saveError,
        data,
        onboardingPreferences,
        isLegacyStarter,
        confirmPlan,
        save,
        retry,
        // Compatibility alias while components adopt phase + syncState
        status: phase === 'ready' ? (syncState === 'idle' ? 'ready' : syncState) : phase,
      }
    : {
        phase: 'loading' as const,
        syncState: 'idle' as const,
        saveError: null,
        data: emptyPlan(),
        onboardingPreferences: null,
        isLegacyStarter: false,
        confirmPlan,
        save,
        retry,
        status: 'loading' as const,
      };
}

export type PlannerController = ReturnType<typeof useSlsMyPath>;
export type { Period };
