import { describe, expect, test } from 'bun:test';
import {
  buildCompletedChapterSet,
  canonicalChapterTitle,
  formatPlannedMinutes,
  formatTrackedDuration,
  isChapterAccessible,
  pluralize,
  resolveNextStudyAction,
  resolveSmartCoachRecommendation,
  resolveStudentLearningState,
} from '../src/components/dashboard/learningState';
import { resolveHeroRecommendation } from '../src/components/dashboard/heroRecommendation';
import { libraryData } from '../src/components/dashboard/lessonLibrary';
import {
  datesFor,
  reconcileWeekProgress,
  scheduleWeek,
  planStartKey,
} from '../src/components/dashboard/aiPathGenerator';
import {
  ensureLessonStorageOwner,
  readStoredCompletedModules,
} from '../src/components/smart-lessons/shared/useModuleCompletion';
import type { DashboardData } from '../src/hooks/useDashboardData';
import type { StudentActionPlan } from '../src/hooks/useStudentActionPlan';
import type { SlsDashboardData } from '../src/types/sls';
import { LESSONS_DATA } from '../src/data/lessons';

function makeEmptyDashboard(overrides: Partial<DashboardData> = {}): DashboardData {
  return {
    name: 'Test Aspirant',
    displayName: 'Test Aspirant',
    accuracy: 0,
    total_attempts: 0,
    pyq_attempts: 0,
    streak_days: 0,
    best_score: 0,
    subject_performance: [],
    last_mock_date: null,
    recentMocks: [],
    completed_lessons: [],
    completed_lessons_count: 0,
    lessonProgressMap: { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 },
    total_study_time: 0,
    level: 'Beginner',
    levelEmoji: '🌱',
    levelLabel: 'Beginner 🌱',
    preparation: 0,
    potentialGain: 0,
    todaysTasks: [],
    subjectMap: { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0 },
    readinessData: [],
    overallReadiness: 0,
    weakAreas: [],
    roadmap: { today: [], tomorrow: [] },
    prediction: {} as any,
    studyCoach: {} as any,
    performanceTrend: {} as any,
    ...overrides,
  };
}

function makeEmptySls(overrides: Partial<SlsDashboardData> = {}): SlsDashboardData {
  return {
    analytics: { success: true, hasData: false, analytics: { overall: { totalAttempts: 0 } } } as any,
    weaknesses: { success: true, hasData: false, weaknessAnalysis: { weakTopics: [], weakChapters: [] } } as any,
    recommendations: { success: true, hasData: false, recommendations: [] } as any,
    mastery: { success: true, hasData: false, mastery: [] } as any,
    revision: { success: true, hasData: false, revisionQueue: [] } as any,
    ...overrides,
  };
}

function makeActionPlan(primary: any, extra: Partial<StudentActionPlan> = {}): StudentActionPlan {
  return {
    success: true,
    hasData: true,
    primaryAction: primary,
    secondaryActions: [],
    dailyMissions: primary ? [primary] : [],
    summary: { evidenceLevel: 'SUFFICIENT', activePriorities: 1, criticalActions: 0 },
    sources: { sls: 'available', mock: 'available', revision: 'available', weaknesses: 'available', lessonSessions: 'available' },
    generatedAt: '2026-12-21T10:00:00.000Z',
    ...extra,
  };
}

describe('Phase 3.1 — Learning state & duration helpers', () => {
  test('01-05: resolves NOT_STARTED, IN_PROGRESS (6/12 = 50%), READING_FINISHED_PENDING_SYNC, COMPLETED+QUIZ_PENDING without mastery', () => {
    const fresh = resolveStudentLearningState({ lessonId: 'math_sets', completedLessons: [], completedModules: 0, totalRequiredModules: 12 });
    expect(fresh.readingStatus).toBe('NOT_STARTED');
    expect(fresh.chapterCompleted).toBe(false);
    expect(fresh.readingProgressPct).toBe(0);
    expect(fresh.mastered).toBe(false);

    const half = resolveStudentLearningState({ lessonId: 'math_sets', completedLessons: [], completedModules: 6, totalRequiredModules: 12 });
    expect(half.readingStatus).toBe('IN_PROGRESS');
    expect(half.readingProgressPct).toBe(50);
    expect(half.chapterCompleted).toBe(false);

    const pending = resolveStudentLearningState({ lessonId: 'math_sets', completedLessons: [], completedModules: 12, totalRequiredModules: 12, readingPendingSync: true });
    expect(pending.readingStatus).toBe('READING_FINISHED_PENDING_SYNC');
    expect(pending.chapterCompleted).toBe(false);

    const completed = resolveStudentLearningState({ lessonId: 'math_sets', completedLessons: ['lesson_math_sets'], completedModules: 12, totalRequiredModules: 12 });
    expect(completed.readingStatus).toBe('COMPLETED');
    expect(completed.chapterCompleted).toBe(true);
    expect(completed.quizPending).toBe(true);
    expect(completed.assessed).toBe(false);
    expect(completed.mastered).toBe(false);
  });

  test('10: supports variable module counts and canonical titles', () => {
    const phy5 = resolveStudentLearningState({ lessonId: 'phy_units', completedModules: 2, totalRequiredModules: 5 });
    expect(phy5.readingProgressPct).toBe(40);
    expect(canonicalChapterTitle('math_sets', 'Sets and Logic')).toBe('Sets, Relations and Functions');
    expect(buildCompletedChapterSet(['lesson_math_sets', 'math_sets']).size).toBe(1);
  });

  test('45: formatTrackedDuration renders sub-minute, minute, mixed hour and zero accurately', () => {
    expect(formatTrackedDuration(0)).toBe('—');
    expect(formatTrackedDuration(null)).toBe('—');
    expect(formatTrackedDuration(45)).toBe('Less than 1 min');
    expect(formatTrackedDuration(240)).toBe('4m');
    expect(formatTrackedDuration(2100)).toBe('35m');
    expect(formatTrackedDuration(4500)).toBe('1h 15m');
    expect(formatTrackedDuration(7200)).toBe('2h');
    expect(formatPlannedMinutes(90)).toBe('1h 30m');
  });

  test('pluralisation handles singular and plural counts', () => {
    expect(pluralize(0, 'lesson completed', 'lessons completed')).toBe('0 lessons completed');
    expect(pluralize(1, 'lesson completed', 'lessons completed')).toBe('1 lesson completed');
    expect(pluralize(2, 'lesson completed', 'lessons completed')).toBe('2 lessons completed');
    expect(pluralize(1, 'quiz taken', 'quizzes taken')).toBe('1 quiz taken');
    expect(pluralize(3, 'quiz taken', 'quizzes taken')).toBe('3 quizzes taken');
  });

  test('48: account-scoped localStorage normalization & owner isolation', () => {
    const store = new Map<string, string>();
    const prevLS = (globalThis as any).localStorage;
    (globalThis as any).localStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => { store.set(k, v); },
      removeItem: (k: string) => { store.delete(k); },
    };
    try {
      store.set('IAT_TOKEN', 'user-a');
      store.set('math_sets_completed_concepts', JSON.stringify([true, true, true, true, true, true, false, false, false, false, false, false]));
      ensureLessonStorageOwner(['math_sets_completed_concepts', 'math_sets_current_concept', 'math_sets_active_tab']);
      expect(readStoredCompletedModules('math_sets_completed_concepts', 12).filter(Boolean).length).toBe(6);

      // Account switch clears previous account's module progress
      store.set('IAT_TOKEN', 'user-b');
      ensureLessonStorageOwner(['math_sets_completed_concepts', 'math_sets_current_concept', 'math_sets_active_tab']);
      expect(readStoredCompletedModules('math_sets_completed_concepts', 12).filter(Boolean).length).toBe(0);

      // Corrupted or wrong-length array safely normalizes to exact module count
      store.set('math_sets_completed_concepts', JSON.stringify([true, 'bad']));
      expect(readStoredCompletedModules('math_sets_completed_concepts', 5)).toEqual([true, false, false, false, false]);
    } finally {
      (globalThis as any).localStorage = prevLS;
    }
  });

  test('50: free vs Pro access restrictions remain intact', () => {
    expect(isChapterAccessible('phy_units', false)).toBe(true);
    expect(isChapterAccessible('math_sets', false)).toBe(true);
    expect(isChapterAccessible('chem_basic_concepts', false)).toBe(true);
    expect(isChapterAccessible('bio_diversity', false)).toBe(true);
    expect(isChapterAccessible('phy_rotation', false)).toBe(false);
    expect(isChapterAccessible('phy_rotation', true)).toBe(true);
  });
});

describe('Phase 3.1 — Hero & Smart Coach recommendation priority', () => {
  const staleSetsResume = {
    id: 'active-lesson::math_sets::123',
    type: 'RESUME_ACTIVE_LESSON' as const,
    source: 'LEARNING_PROGRESS',
    title: 'Resume: Sets, Relations and Functions',
    description: 'You are currently 100% through this lesson. Complete it to unlock the chapter quiz.',
    subject: 'Mathematics',
    chapterId: 'math_sets',
    chapterTitle: 'Sets, Relations and Functions',
    route: '/smart-lessons/math_sets',
    ctaLabel: 'Continue Lesson',
    priority: 95,
    priorityBand: 'HIGH' as const,
    evidenceLevel: 'SUFFICIENT' as const,
    reasons: [],
    generatedAt: '2026-12-21T10:00:00.000Z',
    state: 'IN_PROGRESS',
    metadata: { progress: 100, lastOpened: 123 },
  };

  test('State 6: loading state never flashes fallback recommendations', () => {
    const hero = resolveHeroRecommendation({ plan: null, started: false, planReady: false, loading: true });
    expect(hero.state).toBe('LOADING');
    expect(hero.title).toBe('');
  });

  test('State 1: fresh student sees Suggested starting point', () => {
    const hero = resolveHeroRecommendation({ plan: null, dashboardData: makeEmptyDashboard(), started: false, planReady: false });
    expect(hero.state).toBe('A_SUGGESTED_START');
    expect(hero.prefix).toBe('Suggested starting point');
    expect(hero.ctaLabel).toBe('Start learning');
  });

  test('16-22: after Math Sets completion, stale 100% RESUME_ACTIVE_LESSON cannot override confirmed Physics task', () => {
    const dashboardData = makeEmptyDashboard({ completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1, streak_days: 1 });
    const plan = makeActionPlan(staleSetsResume);
    const todaySessions = [
      { key: 's1', title: 'Sets, Relations and Functions', chapterId: 'math_sets', subject: 'Mathematics', kind: 'Lesson', route: '/smart-lessons/math_sets', minutes: 90, done: true, verifiedDone: true, isFuture: false },
      { key: 's2', title: 'Units, Measurements & Error Analysis', chapterId: 'phy_units', subject: 'Physics', kind: 'Lesson', route: '/smart-lessons/phy_units', minutes: 60, done: false, isFuture: false },
    ];

    const hero = resolveHeroRecommendation({ plan, dashboardData, slsData: makeEmptySls(), started: true, planReady: true, todaySessions });
    expect(hero.state).toBe('C_UP_NEXT_PLAN');
    expect(hero.prefix).toBe('Up next');
    expect(hero.title).toBe('Units, Measurements & Error Analysis');
    expect(hero.ctaLabel).toBe('Start lesson');

    const coach = resolveSmartCoachRecommendation({ plan, dashboardData, slsData: makeEmptySls(), started: true, planReady: true, todaySessions });
    expect(coach.primary.title).toBe('Units, Measurements & Error Analysis');
    expect(coach.primary.classification).toBe('scheduled');
    expect(coach.classificationLabel).toBe("Today's study plan");
    expect(coach.primary.reason).not.toContain('100%');
    expect(coach.optionalQuiz?.classification).toBe('optional');
    expect(coach.optionalQuiz?.chapterId).toBe('math_sets');
    expect(coach.optionalQuiz?.ctaLabel).toBe('Take chapter quiz');
  });

  test('State 3 & 26: genuinely unfinished lesson without a plan stays resumable', () => {
    const partial = { ...staleSetsResume, id: 'active-lesson::math_sets::456', metadata: { progress: 50, lastOpened: 456 } };
    const action = resolveNextStudyAction({
      plan: makeActionPlan(partial),
      dashboardData: makeEmptyDashboard(),
      slsData: makeEmptySls(),
      planReady: false,
      isPro: false,
      localModuleProgress: { math_sets: { completed: 6, total: 12, nextModuleTitle: 'Equivalence Relations' } },
    });
    expect(action.source).toBe('ACTIVE_LESSON');
    expect(action.ctaLabel).toBe('Resume lesson');
    expect(action.reason).toContain('6 of 12 modules');
  });

  test('State 4 & 19: completed lesson with quiz pending offers Take chapter quiz when no scheduled task remains', () => {
    const dashboardData = makeEmptyDashboard({ completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1 });
    const hero = resolveHeroRecommendation({ plan: null, dashboardData, slsData: makeEmptySls(), started: true, planReady: false, isPro: false });
    expect(hero.state).toBe('F_QUIZ_PENDING');
    expect(hero.prefix).toBe('Check your understanding');
    expect(hero.ctaLabel).toBe('Take chapter quiz');
    expect(hero.route).toBe('/smart-lessons/math_sets::quiz');
  });

  test('State 5 & 27: all today tasks done shows Today\'s plan is complete and excludes tomorrow', () => {
    const dashboardData = makeEmptyDashboard({ completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1 });
    const todaySessions = [
      { key: 's1', title: 'Sets, Relations and Functions', chapterId: 'math_sets', subject: 'Mathematics', kind: 'Lesson', route: '/smart-lessons/math_sets', minutes: 90, done: true, verifiedDone: true, isFuture: false },
    ];
    const hero = resolveHeroRecommendation({ plan: null, dashboardData, slsData: makeEmptySls(), started: true, planReady: true, todaySessions });
    expect(hero.state).toBe('E_PLAN_COMPLETE');
    expect(hero.prefix).toBe("Today's plan is complete");
  });

  test('lessonLibrary excludes completed chapters from In progress and 100% unfinished recommendations', () => {
    const dashboardData = makeEmptyDashboard({ completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1 });
    const plan = makeActionPlan(staleSetsResume);
    const lib = libraryData(dashboardData, makeEmptySls(), false, plan);
    const mathSets = lib.entries.find(e => e.id === 'math_sets')!;
    expect(mathSets.done).toBe(true);
    expect(mathSets.status).toBe('Completed');
    expect(lib.recommendations.some(r => r.entry.id === 'math_sets' && r.detail === 'Continue reading')).toBe(false);
  });
});

describe('Phase 3.1 — My Path 1-to-1 reconciliation & schedule stability', () => {
  test('28-35: one completed Math Sets lesson reconciles 1 eligible session only, keeps quizzes & future sessions locked, preserves schedule', () => {
    const today = new Date(2026, 11, 21, 12); // Mon 21 Dec 2026
    const dates = datesFor(today);
    const plannerData = {
      plan: {
        id: 'confirmed_test_1',
        createdAt: '2026-12-21T06:00:00.000Z',
        updatedAt: '2026-12-21T06:00:00.000Z',
        startDate: '2026-12-21',
        answers: {
          dailyHours: 5,
          stream: 'PCB' as const,
          currentStage: 'STARTING' as const,
          weakSubject: 'Mathematics',
          strongSubject: 'Biology',
          weakTopicHurdle: '',
          targetInstitute: 'IISc Bangalore',
          targetAir: 'Top 100 AIR',
          targetYear: '2027',
          slot: 'Morning' as const,
        },
        week: null,
      },
      checklist: {},
      dailySlots: {},
    };
    const startKey = planStartKey(plannerData.plan, null, today);
    const libBefore = libraryData(makeEmptyDashboard(), makeEmptySls(), false, null);
    const { week: rawBefore, days } = scheduleWeek(plannerData as any, dates, libBefore, startKey, today);
    const persistedPlannerData = {
      ...plannerData,
      plan: { ...plannerData.plan, week: { monday: '2026-12-21', days } },
    };

    const libAfter = libraryData(makeEmptyDashboard({ completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1 }), makeEmptySls(), false, null);
    const { week: rawAfter } = scheduleWeek(persistedPlannerData as any, dates, libAfter, startKey, today);

    // Schedule structure is completely identical (no regeneration)
    expect(rawAfter.flat().map(s => `${s.key}|${s.time}|${s.minutes}|${s.chapterId}`)).toEqual(
      rawBefore.flat().map(s => `${s.key}|${s.time}|${s.minutes}|${s.chapterId}`),
    );

    const reconciled = reconcileWeekProgress(rawAfter, dates, {
      completedLessons: ['lesson_math_sets'],
      quizzedChapters: [],
      lastMockDateKey: null,
      hasFullMockAttempt: false,
      hasPyqAttemptToday: false,
      todayIstKey: '2026-12-21',
    });

    const allSessions = reconciled.flat();
    const verified = allSessions.filter(s => s.verifiedDone);
    expect(verified.length).toBeLessThanOrEqual(1);
    expect(allSessions.filter(s => s.isFuture && s.done).length).toBe(0);
    expect(allSessions.filter(s => s.kind === 'Quiz' && s.done).length).toBe(0);
    expect(LESSONS_DATA.length).toBe(78);
  });
});
