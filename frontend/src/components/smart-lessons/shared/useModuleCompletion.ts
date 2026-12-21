import { useEffect, useRef, useState } from 'react';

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
      for (const k of keysToClear) {
        localStorage.removeItem(k);
      }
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
}

interface UseModuleCompletionOptions {
  totalModules: number;
  completedStorageKey: string;
  conceptStorageKey: string;
  tabStorageKey: string;
  /** Authoritative completion flag from LessonReader / backend */
  isCompleted?: boolean;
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

export function readStoredCompletedModules(storageKey: string, totalModules: number): boolean[] {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return new Array(totalModules).fill(false);
    return normalizeBoolArray(JSON.parse(saved), totalModules);
  } catch {
    return new Array(totalModules).fill(false);
  }
}

/**
 * Shared required-module completion hook for structured Smart Lessons.
 * Supports variable module counts, preserves partial progress and resume,
 * isolates storage per authenticated account, and never marks a chapter
 * complete locally without notifying LessonReader's authoritative save flow.
 */
export function useModuleCompletion({
  totalModules,
  completedStorageKey,
  conceptStorageKey,
  tabStorageKey,
  isCompleted = false,
  onCompletionChange,
  onModuleProgressChange,
}: UseModuleCompletionOptions) {
  const [completedConcepts, setCompletedConcepts] = useState<boolean[]>(() => {
    ensureLessonStorageOwner([completedStorageKey, conceptStorageKey, tabStorageKey]);
    if (isCompleted) return new Array(totalModules).fill(true);
    return readStoredCompletedModules(completedStorageKey, totalModules);
  });

  const prevIsCompletedRef = useRef<boolean>(isCompleted);
  const autoCompleteFiredRef = useRef<boolean>(isCompleted);

  // Sync only when backend completion flips true (or flips from true -> false).
  useEffect(() => {
    if (isCompleted) {
      autoCompleteFiredRef.current = true;
      setCompletedConcepts((prev) => {
        if (prev.length === totalModules && prev.every(Boolean)) return prev;
        const next = new Array(totalModules).fill(true);
        try {
          localStorage.setItem(completedStorageKey, JSON.stringify(next));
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
        localStorage.setItem(completedStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage write failures.
      }
    }
    prevIsCompletedRef.current = isCompleted;
  }, [isCompleted, totalModules, completedStorageKey]);

  const completedCount = completedConcepts.filter(Boolean).length;
  const allModulesCompleted = totalModules > 0 && completedCount === totalModules;
  const progressPercentage = totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0;

  // Report live module counts to LessonReader so the unified completion experience stays accurate.
  useEffect(() => {
    onModuleProgressChange?.({
      completedModules: completedCount,
      totalRequiredModules: totalModules,
      allRequiredComplete: allModulesCompleted,
      source: 'required_modules',
    });
  }, [completedCount, totalModules, allModulesCompleted, onModuleProgressChange]);

  // Trigger authoritative chapter completion once when the final required module finishes.
  // Never re-fires for duplicate clicks or already-confirmed completed chapters.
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
        localStorage.setItem(completedStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage write failures.
      }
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
        localStorage.setItem(completedStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage write failures.
      }
      return next;
    });
  };

  return {
    completedConcepts,
    completedCount,
    totalModules,
    allModulesCompleted,
    progressPercentage,
    toggleModuleComplete,
    setModuleComplete,
  };
}
