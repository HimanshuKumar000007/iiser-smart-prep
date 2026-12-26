import { useEffect, useRef, useState } from 'react';
import { getApiBase } from '../../../lib/utils';
import {
  clearLegacyLessonStorage,
  getLessonUserScope,
  getScopedModuleStorageKey,
} from './lessonResumeState';

const OWNER_KEY = 'smartprep_lesson_storage_owner';

function activeOwnerToken(): string {
  try {
    return localStorage.getItem('IAT_TOKEN') || 'anonymous';
  } catch {
    return 'anonymous';
  }
}

/**
 * Prevents cross-account localStorage leakage when students switch accounts
 * on the same browser.
 */
export function ensureLessonStorageOwner(keysToClear: string[]): void {
  try {
    const current = activeOwnerToken();
    const stored = localStorage.getItem(OWNER_KEY);
    if (stored && stored !== current) {
      clearLegacyLessonStorage(keysToClear);
    }
    if (current !== 'anonymous') {
      localStorage.setItem(OWNER_KEY, current);
    }
  } catch {
    // Ignore storage access errors in private browsing.
  }
}

export interface ModuleCompletionReport {
  completedModules: number;
  totalRequiredModules: number;
  allRequiredComplete: boolean;
  source: 'required_modules';
  legacyPreserved?: boolean;
  newModulesAvailable?: boolean;
  pendingNewModules?: number[];
}

interface UseModuleCompletionOptions {
  chapterId?: string;
  subject?: string;
  totalModules: number;
  /**
   * For chapters expanded after launch (e.g. phy_units expanding from 5 to 7 modules):
   * preserves modules [0..legacyModuleCount-1] for historically completed students
   * while tracking newly added modules [legacyModuleCount..totalModules-1] separately.
   */
  legacyModuleCount?: number;
  completedStorageKey: string;
  conceptStorageKey: string;
  tabStorageKey: string;
  /** Authoritative completion flag from LessonReader / backend */
  isCompleted?: boolean;
  /** Optional server-hydrated completed indices (e.g. from /api/lesson/session/modules) */
  initialServerIndices?: number[] | null;
  /** Fired once when all distinct required modules transition to complete */
  onCompletionChange?: (completed: boolean) => void;
  /** Fired whenever module completion count changes so LessonReader stays in sync */
  onModuleProgressChange?: (progress: ModuleCompletionReport) => void;
}

function normalizeBoolArray(raw: unknown, length: number): boolean[] {
  const out = new Array(length).fill(false);
  if (!Array.isArray(raw)) return out;
  for (let i = 0; i < Math.min(raw.length, length); i++) {
    out[i] = raw[i] === true;
  }
  return out;
}

function mergeModuleStates(params: {
  totalModules: number;
  legacyModuleCount: number;
  isCompleted: boolean;
  localStates?: boolean[] | null;
  serverIndices?: number[] | null;
}): boolean[] {
  const { totalModules, legacyModuleCount, isCompleted, localStates, serverIndices } = params;
  const out = new Array(totalModules).fill(false);

  if (Array.isArray(localStates)) {
    for (let i = 0; i < Math.min(localStates.length, totalModules); i++) {
      if (localStates[i] === true) out[i] = true;
    }
  }

  if (Array.isArray(serverIndices)) {
    for (const idx of serverIndices) {
      if (Number.isInteger(idx) && idx >= 0 && idx < totalModules) {
        out[idx] = true;
      }
    }
  }

  if (isCompleted) {
    const seedCount = totalModules > legacyModuleCount ? legacyModuleCount : totalModules;
    for (let i = 0; i < seedCount; i++) {
      out[i] = true;
    }
  }

  return out;
}

export function readStoredCompletedModules(storageKey: string, totalModules: number): boolean[] {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return new Array(totalModules).fill(false);
    return normalizeBoolArray(JSON.parse(saved), totalModules);
  } catch {
    return new Array(totalModules).fill(false);
  }
}

export function toCompletedIndices(arr: boolean[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === true) out.push(i);
  }
  return out;
}

/**
 * Compute legacy-preserving module state cleanly (pure helper usable in tests).
 */
export function resolveModuleCompletionSnapshot(params: {
  totalModules: number;
  legacyModuleCount?: number;
  isCompleted?: boolean;
  localStates?: boolean[] | null;
  serverIndices?: number[] | null;
}): {
  completedConcepts: boolean[];
  completedCount: number;
  pendingNewModules: number[];
  legacyPreserved: boolean;
  newModulesAvailable: boolean;
  allModulesCompleted: boolean;
} {
  const total = Math.max(1, params.totalModules);
  const legacyCount = Math.min(total, Math.max(0, params.legacyModuleCount ?? total));
  const isCompleted = Boolean(params.isCompleted);

  const completedConcepts = mergeModuleStates({
    totalModules: total,
    legacyModuleCount: legacyCount,
    isCompleted,
    localStates: params.localStates,
    serverIndices: params.serverIndices,
  });

  const pendingNewModules: number[] = [];
  for (let i = legacyCount; i < total; i++) {
    if (!completedConcepts[i]) {
      pendingNewModules.push(i + 1);
    }
  }

  const completedCount = completedConcepts.filter(Boolean).length;
  const legacyPreserved = Boolean(isCompleted && total > legacyCount);
  const newModulesAvailable = Boolean(legacyPreserved && pendingNewModules.length > 0);
  const allModulesCompleted = total > 0 && completedCount === total;

  return {
    completedConcepts,
    completedCount,
    pendingNewModules,
    legacyPreserved,
    newModulesAvailable,
    allModulesCompleted,
  };
}

/**
 * Shared required-module completion hook for structured Smart Lessons.
 * Supports variable module counts, legacy-completion preservation when modules are
 * added (never wiping prior student completion), owner-scoped storage, and server sync.
 */
export function useModuleCompletion({
  chapterId,
  subject,
  totalModules,
  legacyModuleCount = totalModules,
  completedStorageKey,
  conceptStorageKey,
  tabStorageKey,
  isCompleted = false,
  initialServerIndices = null,
  onCompletionChange,
  onModuleProgressChange,
}: UseModuleCompletionOptions) {
  const effectiveLegacyCount = Math.min(totalModules, Math.max(0, legacyModuleCount));
  const userScope = getLessonUserScope();
  const scopedCompletedStorageKey = getScopedModuleStorageKey(completedStorageKey, userScope);

  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    ensureLessonStorageOwner([completedStorageKey, scopedCompletedStorageKey, conceptStorageKey, tabStorageKey]);
    const localStates = readStoredCompletedModules(scopedCompletedStorageKey, totalModules);
    return mergeModuleStates({
      totalModules,
      legacyModuleCount: effectiveLegacyCount,
      isCompleted,
      localStates,
      serverIndices: initialServerIndices,
    });
  });

  const prevIsCompletedRef = useRef<boolean>(isCompleted);
  const autoCompleteFiredRef = useRef<boolean>(isCompleted);

  const persistModulesToServer = async (next: boolean[]) => {
    if (!chapterId) return;
    try {
      const token = localStorage.getItem('IAT_TOKEN');
      if (!token) return;
      const apiBase = getApiBase();
      await fetch(`${apiBase}/api/lesson/session/modules`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          chapterId,
          subject: subject || 'Physics',
          completedIndices: toCompletedIndices(next),
          totalModules,
          legacyModuleCount: effectiveLegacyCount,
        }),
      });
    } catch {
      // Non-fatal offline/network failure — localStorage retains state until next online sync
    }
  };

  // Hydrate server-side module progress for chapters that track per-module deltas across logins
  useEffect(() => {
    if (!chapterId) return;
    let cancelled = false;
    try {
      const token = localStorage.getItem('IAT_TOKEN');
      if (!token) return;
      const apiBase = getApiBase();
      fetch(
        `${apiBase}/api/lesson/session/modules/${encodeURIComponent(chapterId)}?totalModules=${totalModules}&legacyModuleCount=${effectiveLegacyCount}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (cancelled || !data?.success || !Array.isArray(data.completedIndices)) return;
          setCompletedConcepts((prev) => {
            const next = mergeModuleStates({
              totalModules,
              legacyModuleCount: effectiveLegacyCount,
              isCompleted: isCompleted || Boolean(data.legacyPreserved),
              localStates: prev,
              serverIndices: data.completedIndices,
            });
            const same =
              next.length === prev.length && next.every((val, idx) => val === prev[idx]);
            if (same) return prev;
            try {
              localStorage.setItem(scopedCompletedStorageKey, JSON.stringify(next));
            } catch {
              // Ignore storage errors
            }
            return next;
          });
        })
        .catch(() => {
          // Non-fatal offline/network fallback
        });
    } catch {
      // Ignore storage errors
    }
    return () => {
      cancelled = true;
    };
  }, [chapterId, totalModules, effectiveLegacyCount, isCompleted, scopedCompletedStorageKey]);

  // Sync only when backend completion flips true (or flips from true -> false).
  useEffect(() => {
    if (isCompleted) {
      autoCompleteFiredRef.current = true;
      setCompletedConcepts((prev) => {
        const next = mergeModuleStates({
          totalModules,
          legacyModuleCount: effectiveLegacyCount,
          isCompleted: true,
          localStates: prev,
          serverIndices: initialServerIndices,
        });
        const same = next.length === prev.length && next.every((val, i) => val === prev[i]);
        if (same) return prev;
        try {
          localStorage.setItem(scopedCompletedStorageKey, JSON.stringify(next));
        } catch {
          // Ignore storage write failures.
        }
        return next;
      });
    } else if (prevIsCompletedRef.current && !isCompleted) {
      autoCompleteFiredRef.current = false;
      const next = new Array(totalModules).fill(false);
      setCompletedConcepts(next);
      try {
        localStorage.setItem(scopedCompletedStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage write failures.
      }
    }
    prevIsCompletedRef.current = isCompleted;
  }, [isCompleted, totalModules, effectiveLegacyCount, scopedCompletedStorageKey, initialServerIndices]);

  const completedCount = completedConcepts.filter(Boolean).length;
  const allModulesCompleted = totalModules > 0 && completedCount === totalModules;
  const progressPercentage = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

  const pendingNewModules: number[] = [];
  for (let i = effectiveLegacyCount; i < totalModules; i++) {
    if (!completedConcepts[i]) {
      pendingNewModules.push(i + 1);
    }
  }
  const legacyPreserved = Boolean(isCompleted && totalModules > effectiveLegacyCount);
  const newModulesAvailable = Boolean(legacyPreserved && pendingNewModules.length > 0);

  // Report live module counts to LessonReader so the unified completion experience stays accurate.
  useEffect(() => {
    onModuleProgressChange?.({
      completedModules: completedCount,
      totalRequiredModules: totalModules,
      allRequiredComplete: allModulesCompleted,
      source: 'required_modules',
      legacyPreserved,
      newModulesAvailable,
      pendingNewModules,
    });
  }, [
    completedCount,
    totalModules,
    allModulesCompleted,
    legacyPreserved,
    newModulesAvailable,
    onModuleProgressChange,
  ]);

  // Trigger authoritative chapter completion once when ALL required modules finish.
  // Never re-fires or revokes completion when a chapter was previously completed under fewer modules.
  useEffect(() => {
    if (allModulesCompleted && !isCompleted && !autoCompleteFiredRef.current) {
      autoCompleteFiredRef.current = true;
      onCompletionChange?.(true);
    } else if (!allModulesCompleted && !isCompleted) {
      autoCompleteFiredRef.current = false;
    }
  }, [allModulesCompleted, isCompleted, onCompletionChange]);

  const toggleModuleComplete = (index: number) => {
    if (index < 0 || index >= totalModules) return;
    setCompletedConcepts((prev) => {
      const next = normalizeBoolArray(prev, totalModules);
      next[index] = !next[index];
      try {
        localStorage.setItem(scopedCompletedStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage write failures.
      }
      void persistModulesToServer(next);
      return next;
    });
  };

  const setModuleComplete = (index: number, value: boolean) => {
    if (index < 0 || index >= totalModules) return;
    setCompletedConcepts((prev) => {
      const next = normalizeBoolArray(prev, totalModules);
      if (next[index] === value) return prev;
      next[index] = value;
      try {
        localStorage.setItem(scopedCompletedStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage write failures.
      }
      void persistModulesToServer(next);
      return next;
    });
  };

  return {
    completedConcepts,
    completedCount,
    totalModules,
    allModulesCompleted,
    progressPercentage,
    legacyPreserved,
    newModulesAvailable,
    pendingNewModules,
    toggleModuleComplete,
    setModuleComplete,
  };
}
