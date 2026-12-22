import { describe, expect, test } from 'bun:test';
import {
  buildReconciliationEvidence,
  datesFor,
  istDateKey,
  reconcileWeekProgress,
  sessionsFor,
} from '../src/components/dashboard/aiPathGenerator';
import { libraryData } from '../src/components/dashboard/lessonLibrary';
import { resolveHeroRecommendation } from '../src/components/dashboard/heroRecommendation';
import { resolveSmartCoachRecommendation } from '../src/components/dashboard/learningState';
import { parsePerformance } from '../src/components/dashboard/performanceData';

describe('Phase 4.3.2 — Date-Aware My Path Session Verification & Coach Sync (Tests 1-16)', () => {
  const freeLib = libraryData(null, { analytics: null, weaknesses: null, mastery: null, revision: null }, false, null);

  test('Tests 1-5 & 7-8: Monday quiz NEVER verifies Tuesday session, 1-to-1 cap holds, lesson != quiz, math_sets != math_integ, manual remains distinct', () => {
    // Week starting Mon 21 Dec 2026; today is Tue 22 Dec 2026
    const tuesday = new Date(2026, 11, 22, 12, 0);
    const dates = datesFor(tuesday);
    const rawDays = [
      [{ id: 'mon_learn', kind: 'Lesson' as const, activityType: 'LEARN' as const, chapter: 'math_sets', minutes: 60 }],
      [
        { id: 'tue_quiz', kind: 'Quiz' as const, activityType: 'CHAPTER_QUIZ' as const, chapter: 'math_sets', minutes: 45 },
        { id: 'tue_chem', kind: 'Quiz' as const, activityType: 'CHAPTER_QUIZ' as const, chapter: 'chem_basic_concepts', minutes: 75 },
      ],
      [
        { id: 'wed_learn', kind: 'Lesson' as const, activityType: 'LEARN' as const, chapter: 'math_sets', minutes: 60 },
        { id: 'wed_integ_quiz', kind: 'Quiz' as const, activityType: 'CHAPTER_QUIZ' as const, chapter: 'math_integration', minutes: 60 },
      ],
      [], [], [], [],
    ];
    const marks: Record<string, boolean> = {
      '2026-12-22:tue_chem': true, // manual mark ONLY
    };
    const rawWeek = rawDays.map((day, i) => sessionsFor(day, dates[i], 'MORNING', freeLib, marks));

    const evidence = buildReconciliationEvidence(
      {
        completed_lessons: ['lesson_math_sets'],
        completed_lesson_events: [{ chapterId: 'math_sets', dateKey: '2026-12-21' }],
        quiz_attempt_events: [
          { id: 'att-1', chapterId: 'math_sets', dateKey: '2026-12-21' },
          { id: 'att-2', chapterId: 'math_sets', dateKey: '2026-12-21' },
          { id: 'att-3', chapterId: 'math_sets', dateKey: '2026-12-21' },
        ],
        mock_attempt_dates: [],
        pyq_attempt_dates: [],
      } as any,
      { mastery: { mastery: [{ chapterId: 'math_sets', attemptCount: 3 }] } } as any,
      '2026-12-22',
    );

    const reconciled = reconcileWeekProgress(rawWeek, dates, evidence);

    // TEST 1: Monday lesson verified on Monday 21 Dec
    expect(reconciled[0][0].verifiedDone).toBe(true);
    expect(reconciled[0][0].verifiedDateKey).toBe('2026-12-21');
    expect(reconciled[0][0].completionStatus).toBe('verified');

    // TEST 2 & 3: Monday quiz attempts NEVER verify Tuesday's CHAPTER_QUIZ (left pending; informational early note only)
    expect(reconciled[1][0].verifiedDone).toBe(false);
    expect(reconciled[1][0].done).toBe(false);
    expect(reconciled[1][0].completionStatus).toBe('pending');
    expect(reconciled[1][0].earlyAssessedDateKey).toBe('2026-12-21');

    // TEST 8: Manual mark stays marked_done, NEVER verifiedDone
    expect(reconciled[1][1].markedDone).toBe(true);
    expect(reconciled[1][1].verifiedDone).toBe(false);
    expect(reconciled[1][1].completionStatus).toBe('marked_done');

    // TEST 5 & 7: Future Wednesday sessions stay strictly locked & single lesson never verifies multiple slots
    expect(reconciled[2][0].isFuture).toBe(true);
    expect(reconciled[2][0].done).toBe(false);
    expect(reconciled[2][0].verifiedDone).toBe(false);
    expect(reconciled[2][0].earlyLearned).toBe(true);

    // TEST 4: Different chapter math_integration quiz stays unverified
    expect(reconciled[2][1].done).toBe(false);
    expect(reconciled[2][1].verifiedDone).toBe(false);

    // Dashboard Hero & Smart Coach agree Tuesday's unverified math_sets quiz is next (NOT falsely skipped), and completedToday === 0!
    const todaySessions = reconciled[1];
    const completedTodayVerified = todaySessions.filter(s => s.verifiedDone && s.verifiedDateKey === '2026-12-22').length;
    expect(completedTodayVerified).toBe(0);

    const hero = resolveHeroRecommendation({
      plan: null,
      dashboardData: { completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1, total_attempts: 0, streak_days: 1 } as any,
      slsData: null,
      started: true,
      planReady: true,
      isPro: false,
      todaySessions,
    });
    const coach = resolveSmartCoachRecommendation({
      plan: null,
      dashboardData: { completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1, total_attempts: 0, streak_days: 1 } as any,
      slsData: { analytics: { analytics: { overall: { totalAttempts: 3 }, recentAttempts: [{ attemptId: 'att-3', chapterId: 'math_sets', correct: 18, wrong: 0, totalQuestions: 18, accuracy: 100, completedAt: '2026-12-21T11:00:00Z' }] } } } as any,
      started: true,
      planReady: true,
      isPro: false,
      todaySessions,
    });
    expect(hero.title).toBe('Sets, Relations and Functions');
    expect(coach.primary.chapterTitle).toBe('Sets, Relations and Functions');
  });

  test('Tests 6, 9, 10, 11, 12, 13, 16: Same-day verifies, late catch-up uses completion date without stealing exact match, IST midnight, and idempotent reload', () => {
    const wednesday = new Date(2026, 11, 23, 12, 0);
    const dates = datesFor(wednesday);
    const rawDays = [
      [{ id: 'mon_quiz', kind: 'Quiz' as const, activityType: 'CHAPTER_QUIZ' as const, chapter: 'math_sets', minutes: 45 }],
      [],
      [{ id: 'wed_quiz', kind: 'Quiz' as const, activityType: 'CHAPTER_QUIZ' as const, chapter: 'math_sets', minutes: 45 }],
      [], [], [], [],
    ];
    const rawWeek = rawDays.map((day, i) => sessionsFor(day, dates[i], 'MORNING', freeLib, {}));

    // Only 1 quiz submitted on Wednesday 23 Dec -> exact Wednesday match wins first (not stolen by Monday catch-up!)
    const oneWedAttempt = reconcileWeekProgress(rawWeek, dates, {
      completedLessons: [],
      quizzedChapters: ['math_sets'],
      lessonEvents: [],
      quizEvents: [{ id: 'wed-1', chapterId: 'math_sets', dateKey: '2026-12-23' }],
      todayIstKey: '2026-12-23',
    });
    expect(oneWedAttempt[2][0].verifiedDone).toBe(true);
    expect(oneWedAttempt[2][0].timingRelation).toBe('today');
    expect(oneWedAttempt[0][0].verifiedDone).toBe(false); // 1-to-1: Wednesday attempt consumed cleanly

    // Two attempts on Wednesday -> second fills Monday as 'late' with verifiedDateKey '2026-12-23'
    const twoWedAttempts = reconcileWeekProgress(rawWeek, dates, {
      completedLessons: [],
      quizzedChapters: ['math_sets'],
      lessonEvents: [],
      quizEvents: [
        { id: 'wed-1', chapterId: 'math_sets', dateKey: '2026-12-23' },
        { id: 'wed-2', chapterId: 'math_sets', dateKey: '2026-12-23' },
      ],
      todayIstKey: '2026-12-23',
    });
    expect(twoWedAttempts[2][0].verifiedDone).toBe(true);
    expect(twoWedAttempts[0][0].verifiedDone).toBe(true);
    expect(twoWedAttempts[0][0].timingRelation).toBe('late');
    expect(twoWedAttempts[0][0].verifiedDateKey).toBe('2026-12-23');

    // TEST 12 & 13: Re-running reconciliation is idempotent and preserves schedule titles/minutes
    const reload = reconcileWeekProgress(twoWedAttempts, dates, {
      completedLessons: [],
      quizzedChapters: ['math_sets'],
      lessonEvents: [],
      quizEvents: [
        { id: 'wed-1', chapterId: 'math_sets', dateKey: '2026-12-23' },
        { id: 'wed-2', chapterId: 'math_sets', dateKey: '2026-12-23' },
      ],
      todayIstKey: '2026-12-23',
    });
    expect(reload[0][0].timingRelation).toBe('late');
    expect(reload[2][0].minutes).toBe(45);

    // TEST 11: IST midnight boundary helper
    expect(istDateKey('2026-12-21T18:29:59.000Z')).toBe('2026-12-21');
    expect(istDateKey('2026-12-21T18:30:00.000Z')).toBe('2026-12-22');

    // Performance parser preserves canonical streak directly from backend
    const perf = parsePerformance({
      success: true,
      overview: {
        questionsSolved: 18,
        studyStreak: 1,
        streak: { currentStreak: 1, longestStreak: 1, lastQualifyingActivityDate: '2026-12-21', hasStudiedToday: false, timezone: 'Asia/Kolkata' },
        mocksCompleted: 0,
      },
      readiness: { current: 2, target: 85, evidenceLevel: 'BUILDING_EVIDENCE' },
      sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available' },
      subjectPerformance: [{ name: 'Mathematics', score: 94, status: 'STRONG' }],
      weakTopics: [],
      strongTopics: [],
    });
    expect(perf.streak).toBe(1);
    expect(perf.streakInfo?.lastQualifyingActivityDate).toBe('2026-12-21');
  });
});
