/**
 * User- and chapter-scoped lesson resume, active quiz attempt persistence, and
 * storage isolation helpers across all Smart Lesson subjects and chapters.
 */

export interface LessonResumeRecord {
  userScope: string;
  chapterId: string;
  moduleIndex: number;
  tab?: string;
  context?: 'learning' | 'revision';
  updatedAt: number;
}

export interface ResolveInitialLessonViewParams {
  chapterId: string;
  userScope?: string;
  totalModules: number;
  explicitInitialModule?: number | null;
  routeConceptParam?: string | null;
  routeTabParam?: string | null;
  routeMatchesChapter?: boolean;
  validConceptIds?: readonly string[];
  validTabs?: readonly string[];
  defaultTab?: string;
  isCompleted?: boolean;
  completedConcepts?: readonly boolean[] | null;
}

export interface ResolvedInitialLessonView {
  moduleIndex: number;
  tab: string;
  reason: 'concept_target' | 'partial_resume' | 'user_resume' | 'completed_reset' | 'unstarted';
}

const RESUME_PREFIX = 'smartprep_lesson_resume:';
const ACTIVE_QUIZ_PREFIX = 'smartprep_active_quiz:';
const PENDING_QUIZ_PREFIX = 'pending_quiz_submit:';
const OWNER_KEY = 'smartprep_lesson_storage_owner';

function hashScopeString(raw: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < raw.length; i += 1) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16);
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split('.');
    if (parts.length < 2 || !parts[1]) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4 === 0 ? '' : '='.repeat(4 - (base64.length % 4));
    const json = atob(base64 + pad);
    const parsed = JSON.parse(json);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export function getLessonUserScope(): string {
  try {
    const token = (localStorage.getItem('IAT_TOKEN') || '').trim();
    if (token) {
      const payload = decodeJwtPayload(token);
      const jwtIdentity =
        (typeof payload?.sub === 'string' && payload.sub.trim()) ||
        (typeof payload?.userId === 'string' && payload.userId.trim()) ||
        (typeof payload?.id === 'string' && payload.id.trim()) ||
        (typeof payload?.email === 'string' && payload.email.trim().toLowerCase());
      if (jwtIdentity) {
        return `u_${hashScopeString(jwtIdentity)}`;
      }
      return `tok_${hashScopeString(token)}`;
    }
    const email = (
      localStorage.getItem('currentUserEmail') ||
      localStorage.getItem('currentUser_email') ||
      ''
    )
      .trim()
      .toLowerCase();
    if (email) {
      return `em_${hashScopeString(email)}`;
    }
  } catch {
    // Ignore storage errors
  }
  return 'anonymous';
}

export function getLessonResumeStorageKey(userScope: string, chapterId: string): string {
  return `${RESUME_PREFIX}${userScope || 'anonymous'}:${chapterId}`;
}

export function getScopedModuleStorageKey(baseKey: string, userScope: string): string {
  if (!userScope || userScope === 'anonymous') {
    return baseKey;
  }
  return `${baseKey}::${userScope}`;
}

export function getActiveQuizStorageKey(userScope: string, chapterId: string): string {
  return `${ACTIVE_QUIZ_PREFIX}${userScope || 'anonymous'}:${chapterId}`;
}

export function getPendingQuizSubmitStorageKey(userScope: string, chapterId: string): string {
  return `${PENDING_QUIZ_PREFIX}${userScope || 'anonymous'}:${chapterId}`;
}

function isLegacyUnscopedLessonKey(key: string): boolean {
  if (!key) return false;
  if (key === OWNER_KEY) return true;
  if (
    key.endsWith('_current_concept') ||
    key.endsWith('_active_tab') ||
    key.endsWith('_completed_concepts')
  ) {
    // Exclude already-scoped module keys ending in ::<scope>
    return !key.includes('::');
  }
  if (key.startsWith('lesson_') || key.startsWith('pending_quiz_submit_')) {
    return true;
  }
  return false;
}

export function clearLegacyLessonStorage(extraKeys: readonly string[] = []): void {
  try {
    for (const k of extraKeys) {
      if (k) localStorage.removeItem(k);
    }
    localStorage.removeItem(OWNER_KEY);
    if (typeof localStorage.length === 'number' && typeof localStorage.key === 'function') {
      const toRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && isLegacyUnscopedLessonKey(key)) {
          toRemove.push(key);
        }
      }
      for (const k of toRemove) {
        localStorage.removeItem(k);
      }
    }
  } catch {
    // Ignore storage errors
  }
}

export function clearAllUserLessonStorage(): void {
  try {
    clearLegacyLessonStorage();
    if (typeof localStorage.length === 'number' && typeof localStorage.key === 'function') {
      const toRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (
          key &&
          (key.startsWith(RESUME_PREFIX) ||
            key.startsWith(ACTIVE_QUIZ_PREFIX) ||
            key.startsWith(PENDING_QUIZ_PREFIX) ||
            key.includes('_completed_concepts::'))
        ) {
          toRemove.push(key);
        }
      }
      for (const k of toRemove) {
        localStorage.removeItem(k);
      }
    }
  } catch {
    // Ignore storage errors
  }
}

export function readLessonResumeState(
  chapterId: string,
  userScope: string = getLessonUserScope(),
): LessonResumeRecord | null {
  if (!chapterId) return null;
  try {
    const raw = localStorage.getItem(getLessonResumeStorageKey(userScope, chapterId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LessonResumeRecord>;
    if (!parsed || parsed.userScope !== userScope || parsed.chapterId !== chapterId) {
      return null;
    }
    if (typeof parsed.moduleIndex !== 'number' || !Number.isInteger(parsed.moduleIndex) || parsed.moduleIndex < 0) {
      return null;
    }
    return {
      userScope,
      chapterId,
      moduleIndex: parsed.moduleIndex,
      tab: typeof parsed.tab === 'string' ? parsed.tab : undefined,
      context: parsed.context === 'revision' ? 'revision' : 'learning',
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : 0,
    };
  } catch {
    return null;
  }
}

export function writeLessonResumeState(
  chapterId: string,
  state: { moduleIndex: number; tab?: string; context?: 'learning' | 'revision' },
  userScope: string = getLessonUserScope(),
): void {
  if (!chapterId || !Number.isInteger(state.moduleIndex) || state.moduleIndex < 0) return;
  try {
    const record: LessonResumeRecord = {
      userScope,
      chapterId,
      moduleIndex: state.moduleIndex,
      tab: state.tab,
      context: state.context === 'revision' ? 'revision' : 'learning',
      updatedAt: Date.now(),
    };
    localStorage.setItem(getLessonResumeStorageKey(userScope, chapterId), JSON.stringify(record));
  } catch {
    // Ignore storage errors
  }
}

export function clearLessonResumeState(
  chapterId: string,
  userScope: string = getLessonUserScope(),
): void {
  if (!chapterId) return;
  try {
    localStorage.removeItem(getLessonResumeStorageKey(userScope, chapterId));
  } catch {
    // Ignore storage errors
  }
}

export function parseRouteConceptModuleIndex(
  rawConcept: string | null | undefined,
  totalModules: number,
  validConceptIds?: readonly string[],
): number | null {
  if (!rawConcept || totalModules <= 0) return null;
  const trimmed = String(rawConcept).trim();
  if (!trimmed) return null;

  if (validConceptIds && validConceptIds.length > 0) {
    const idIdx = validConceptIds.indexOf(trimmed);
    if (idIdx >= 0) {
      return Math.min(totalModules - 1, Math.max(0, idIdx));
    }
  }

  // Only treat strictly positive integer strings as 1-based module numbers if they fit [1..totalModules].
  if (/^\d+$/.test(trimmed)) {
    const parsedNum = Number.parseInt(trimmed, 10);
    if (parsedNum >= 1 && parsedNum <= totalModules) {
      return parsedNum - 1;
    }
    return null;
  }

  return null;
}

/**
 * Resolves the authoritative initial module index (0-based) and tab for a
 * Smart Lesson shell without inheriting stale URL params or cross-chapter /
 * cross-user unscoped storage.
 */
export function resolveInitialLessonView(
  params: ResolveInitialLessonViewParams,
): ResolvedInitialLessonView {
  const {
    chapterId,
    userScope = getLessonUserScope(),
    totalModules,
    explicitInitialModule = null,
    routeConceptParam = null,
    routeTabParam = null,
    routeMatchesChapter = true,
    validConceptIds,
    validTabs = ['read', 'notes', 'formulas', 'practice'],
    defaultTab = 'read',
    isCompleted = false,
    completedConcepts = null,
  } = params;

  const safeTotal = Math.max(1, totalModules);
  const clampIdx = (idx: number) => Math.max(0, Math.min(safeTotal - 1, idx));
  const sanitizeTab = (candidate: string | undefined | null): string => {
    if (candidate && validTabs.includes(candidate)) return candidate;
    return defaultTab;
  };

  // 1. Explicit chapter-validated concept target prop from LessonReader
  if (
    typeof explicitInitialModule === 'number' &&
    Number.isInteger(explicitInitialModule) &&
    explicitInitialModule >= 1 &&
    explicitInitialModule <= safeTotal
  ) {
    return {
      moduleIndex: clampIdx(explicitInitialModule - 1),
      tab: routeMatchesChapter ? sanitizeTab(routeTabParam) : defaultTab,
      reason: 'concept_target',
    };
  }

  // 2. Explicit concept query param (only when route belongs to this chapter and value is valid)
  if (routeMatchesChapter && routeConceptParam) {
    const routeModuleIdx = parseRouteConceptModuleIndex(
      routeConceptParam,
      safeTotal,
      validConceptIds,
    );
    if (routeModuleIdx !== null) {
      return {
        moduleIndex: clampIdx(routeModuleIdx),
        tab: sanitizeTab(routeTabParam),
        reason: 'concept_target',
      };
    }
  }

  const savedResume = readLessonResumeState(chapterId, userScope);
  const completedCount = Array.isArray(completedConcepts)
    ? completedConcepts.filter(Boolean).length
    : 0;
  const firstIncompleteIdx = Array.isArray(completedConcepts)
    ? completedConcepts.findIndex((done) => done !== true)
    : -1;

  // 3. Completed chapters start cleanly at Module 1 unless deliberately revising a module in this cycle
  if (isCompleted) {
    if (savedResume && savedResume.context === 'revision' && savedResume.moduleIndex < safeTotal) {
      return {
        moduleIndex: clampIdx(savedResume.moduleIndex),
        tab: sanitizeTab(savedResume.tab),
        reason: 'user_resume',
      };
    }
    if (firstIncompleteIdx >= 0 && completedCount > 0 && completedCount < safeTotal) {
      return {
        moduleIndex: clampIdx(firstIncompleteIdx),
        tab: defaultTab,
        reason: 'partial_resume',
      };
    }
    return {
      moduleIndex: 0,
      tab: routeMatchesChapter ? sanitizeTab(routeTabParam) : defaultTab,
      reason: 'completed_reset',
    };
  }

  // 4. Partially completed chapter or explicit same-user same-chapter resume
  if (savedResume && savedResume.moduleIndex < safeTotal) {
    return {
      moduleIndex: clampIdx(savedResume.moduleIndex),
      tab: sanitizeTab(savedResume.tab),
      reason: completedCount > 0 ? 'partial_resume' : 'user_resume',
    };
  }

  if (completedCount > 0 && firstIncompleteIdx >= 0) {
    return {
      moduleIndex: clampIdx(firstIncompleteIdx),
      tab: defaultTab,
      reason: 'partial_resume',
    };
  }

  // 5. Genuinely unstarted chapter always starts at Module 1 and Read tab
  return {
    moduleIndex: 0,
    tab: defaultTab,
    reason: 'unstarted',
  };
}
