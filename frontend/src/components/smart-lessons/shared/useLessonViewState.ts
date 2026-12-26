import { useCallback, useEffect, useRef, useState } from 'react';
import {
  parseSmartLessonRoute,
  type ConceptNavigationTarget,
} from '../../../data/conceptNavigationMap';
import {
  clearLegacyLessonStorage,
  getLessonUserScope,
  readLessonResumeState,
  resolveInitialLessonView,
  writeLessonResumeState,
} from './lessonResumeState';

export interface UseLessonViewStateOptions<TTab extends string> {
  chapterId: string;
  totalModules: number;
  validTabs: readonly TTab[];
  defaultTab?: TTab;
  isCompleted?: boolean;
  conceptTarget?: ConceptNavigationTarget | null;
  completedConcepts?: readonly boolean[] | null;
  validConceptIds?: readonly string[];
  legacyKeysToClear?: readonly string[];
}

function getScopedRouteParams(chapterId: string, conceptTarget?: ConceptNavigationTarget | null): {
  conceptParam: string | null;
  tabParam: string | null;
  matchesChapter: boolean;
} {
  if (typeof window === 'undefined') {
    return { conceptParam: null, tabParam: null, matchesChapter: true };
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const urlChapter = params.get('chapter')?.trim() || null;
    const rawView = `${window.location.pathname || ''}${window.location.search || ''}`;
    const looksLikeSmartLessonPath =
      rawView.includes('/smart-lessons/') || rawView.includes('lesson_reader:');
    const parsedPath = looksLikeSmartLessonPath ? parseSmartLessonRoute(rawView) : null;

    const matchesChapter =
      (urlChapter === chapterId || parsedPath?.lessonId === chapterId) &&
      !(conceptTarget && conceptTarget.chapterId !== chapterId) &&
      !(conceptTarget?.topicId && !conceptTarget.exactMatch);

    return {
      conceptParam: matchesChapter ? params.get('concept') : null,
      tabParam: matchesChapter ? params.get('tab') : null,
      matchesChapter,
    };
  } catch {
    return { conceptParam: null, tabParam: null, matchesChapter: true };
  }
}

/**
 * Shared user- and chapter-scoped view-state controller for Smart Lesson shells.
 *
 * Rules enforced across Physics, Chemistry, Mathematics, and Biology:
 * - Unstarted chapters open at Module 1 (`0`) and `'read'` tab.
 * - Partially completed chapters resume from the user's saved module or first incomplete module.
 * - Completed chapters open at Module 1 cleanly unless revising or navigating to a targeted concept.
 * - Concept recovery targets must validate against the active `chapterId`.
 * - Switching users or chapters never leaks prior module/tab state.
 */
export function useLessonViewState<TTab extends string>({
  chapterId,
  totalModules,
  validTabs,
  defaultTab = 'read' as TTab,
  isCompleted = false,
  conceptTarget = null,
  completedConcepts = null,
  validConceptIds,
  legacyKeysToClear = [],
}: UseLessonViewStateOptions<TTab>) {
  const userScope = getLessonUserScope();
  const safeTotal = Math.max(1, totalModules);

  const initialResolution = (() => {
    clearLegacyLessonStorage(legacyKeysToClear);
    const { conceptParam, tabParam, matchesChapter } = getScopedRouteParams(
      chapterId,
      conceptTarget,
    );
    const validTargetModule =
      conceptTarget &&
      conceptTarget.chapterId === chapterId &&
      typeof conceptTarget.moduleNumber === 'number' &&
      conceptTarget.moduleNumber >= 1 &&
      conceptTarget.moduleNumber <= safeTotal
        ? conceptTarget.moduleNumber
        : null;

    return resolveInitialLessonView({
      chapterId,
      userScope,
      totalModules: safeTotal,
      explicitInitialModule: validTargetModule,
      routeConceptParam: conceptParam,
      routeTabParam: tabParam,
      routeMatchesChapter: matchesChapter,
      validConceptIds,
      validTabs,
      defaultTab,
      isCompleted,
      completedConcepts,
    });
  })();

  const [currentConceptIndex, setCurrentConceptIndex] = useState<number>(
    initialResolution.moduleIndex,
  );
  const [activeTab, setActiveTab] = useState<TTab>(initialResolution.tab as TTab);

  const userInteractedRef = useRef<boolean>(false);
  const currentConceptRef = useRef<number>(currentConceptIndex);
  const activeTabRef = useRef<TTab>(activeTab);
  currentConceptRef.current = currentConceptIndex;
  activeTabRef.current = activeTab;

  const selectConcept = useCallback(
    (next: number | ((prev: number) => number)) => {
      const index = typeof next === 'function' ? next(currentConceptRef.current) : next;
      if (!Number.isInteger(index) || index < 0 || index >= safeTotal) return;
      userInteractedRef.current = true;
      setCurrentConceptIndex(index);
      currentConceptRef.current = index;
      writeLessonResumeState(
        chapterId,
        {
          moduleIndex: index,
          tab: activeTabRef.current,
          context: isCompleted ? 'revision' : 'learning',
        },
        getLessonUserScope(),
      );
    },
    [chapterId, safeTotal, isCompleted],
  );

  const selectTab = useCallback(
    (next: TTab | ((prev: TTab) => TTab)) => {
      const nextTab = typeof next === 'function' ? (next as (prev: TTab) => TTab)(activeTabRef.current) : next;
      if (!validTabs.includes(nextTab)) return;
      userInteractedRef.current = true;
      setActiveTab(nextTab);
      activeTabRef.current = nextTab;
      writeLessonResumeState(
        chapterId,
        {
          moduleIndex: currentConceptRef.current,
          tab: nextTab,
          context: isCompleted ? 'revision' : 'learning',
        },
        getLessonUserScope(),
      );
    },
    [chapterId, validTabs, isCompleted],
  );

  // Apply explicit concept recovery navigation targets scoped to this chapter.
  useEffect(() => {
    if (!conceptTarget?.topicId || conceptTarget.chapterId !== chapterId) return;
    setActiveTab(defaultTab);
    activeTabRef.current = defaultTab;
    if (
      typeof conceptTarget.moduleNumber === 'number' &&
      conceptTarget.moduleNumber >= 1 &&
      conceptTarget.moduleNumber <= safeTotal
    ) {
      const targetIdx = conceptTarget.moduleNumber - 1;
      setCurrentConceptIndex(targetIdx);
      currentConceptRef.current = targetIdx;
    } else if (!conceptTarget.exactMatch) {
      setCurrentConceptIndex(0);
      currentConceptRef.current = 0;
    }
  }, [
    chapterId,
    safeTotal,
    defaultTab,
    conceptTarget?.chapterId,
    conceptTarget?.topicId,
    conceptTarget?.moduleNumber,
    conceptTarget?.anchorId,
    conceptTarget?.exactMatch,
  ]);

  // If server-hydrated module progress reveals partial completion across devices (and user hasn't
  // clicked elsewhere or saved a local resume position yet), resume at first incomplete module.
  useEffect(() => {
    if (isCompleted || conceptTarget?.topicId || userInteractedRef.current) return;
    if (!Array.isArray(completedConcepts) || completedConcepts.length === 0) return;
    const saved = readLessonResumeState(chapterId, getLessonUserScope());
    if (saved) return;

    const doneCount = completedConcepts.filter(Boolean).length;
    if (doneCount > 0 && doneCount < safeTotal) {
      const firstIncomplete = completedConcepts.findIndex((done) => done !== true);
      if (firstIncomplete >= 0 && firstIncomplete < safeTotal && firstIncomplete !== currentConceptRef.current) {
        setCurrentConceptIndex(firstIncomplete);
        currentConceptRef.current = firstIncomplete;
      }
    }
  }, [chapterId, safeTotal, isCompleted, conceptTarget?.topicId, completedConcepts]);

  return {
    currentConceptIndex,
    setCurrentConceptIndex: selectConcept,
    activeTab,
    setActiveTab: selectTab,
  };
}
