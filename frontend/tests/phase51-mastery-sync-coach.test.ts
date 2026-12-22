import { describe, expect, test } from 'bun:test';
import {
  resolveCanonicalMastery,
  getCanonicalMasteryStatusLabel,
} from '../src/components/dashboard/masteryDisplay';
import { getReviews } from '../src/components/dashboard/insightData';
import { parsePerformance } from '../src/components/dashboard/performanceData';
import {
  summarizeDailyLearningActivity,
  type PlannedSessionSummary,
} from '../src/components/dashboard/learningState';
import {
  resolveQuizGuidanceState,
  getSpeedLabel,
} from '../src/components/smart-lessons/QuizResultsScreen';
import {
  invalidateStudentResources,
  isAssessmentSyncPending,
  clearPendingAssessmentSync,
} from '../src/hooks/useStudentResource';
import type { SlsDashboardData, SlsMasteryChapter, SlsRevisionItem } from '../src/types/sls';
import type { DashboardData } from '../src/hooks/useDashboardData';

function makeChemChapter(overrides: Partial<SlsMasteryChapter> = {}): SlsMasteryChapter {
  return {
    chapterId: 'chem_basic_concepts',
    chapterTitle: 'Some Basic Concepts of Chemistry',
    subject: 'Chemistry',
    state: 'LEARNING',
    masteryLevel: 'LEARNING',
    masteryScore: 74,
    attemptCount: 1,
    weightedAccuracy: 100,
    firstAttemptAccuracy: 100,
    latestAttemptAccuracy: 100,
    bestAttemptAccuracy: 100,
    improvementPercentagePoints: 0,
    trendDeltaPoints: 0,
    trend: 'insufficient_history',
    evidenceLevel: 'low',
    uniqueQuestionsAttempted: 18,
    blockingWeaknesses: [],
    ...overrides,
  };
}

function makeMathStrongChapter(): SlsMasteryChapter {
  return {
    chapterId: 'math_sets',
    chapterTitle: 'Sets, Relations and Functions',
    subject: 'Mathematics',
    state: 'STRONG',
    masteryLevel: 'STRONG',
    masteryScore: 91,
    attemptCount: 3,
    weightedAccuracy: 94.44,
    firstAttemptAccuracy: 94.44,
    latestAttemptAccuracy: 100,
    bestAttemptAccuracy: 100,
    improvementPercentagePoints: 5.56,
    trendDeltaPoints: 5.56,
    trend: 'improving',
    evidenceLevel: 'medium',
    uniqueQuestionsAttempted: 18,
    blockingWeaknesses: [],
  };
}

function makeSlsData(chapters: SlsMasteryChapter[], revisions: SlsRevisionItem[] = []): SlsDashboardData {
  return {
    mastery: {
      success: true,
      hasData: true,
      mastery: chapters,
      summary: {
        totalChapters: 78,
        newCount: 76,
        learningCount: chapters.filter(c => c.state === 'LEARNING').length,
        weakCount: chapters.filter(c => c.state === 'WEAK').length,
        improvingCount: chapters.filter(c => c.state === 'IMPROVING').length,
        strongCount: chapters.filter(c => c.state === 'STRONG').length,
        masteredCount: chapters.filter(c => c.state === 'MASTERED').length,
        averageMasteryScore: 2,
      },
      configVersion: '1.0',
    },
    analytics: { success: true, hasData: true, analytics: { chapters: [], overall: {} as any, recentAttempts: [] } } as any,
    weaknesses: { success: true, hasData: false, weaknessAnalysis: { weakChapters: [], weakTopics: [], conceptsToRevisit: [] } } as any,
    recommendations: { success: true, hasData: true, recommendations: [] } as any,
    revisions: { success: true, hasData: revisions.length > 0, revisions } as any,
    revision: { success: true, hasData: revisions.length > 0, revisionQueue: revisions } as any,
    loading: false,
    errors: {},
  } as unknown as SlsDashboardData;
}

describe('Phase 5.1 — Canonical Mastery, Sync Guard, Smart Coach Daily Activity & Post-Quiz Feedback', () => {
  test('Tests 01-03 & 06: Dashboard, Smart Lessons, and Performance agree on 74/100 Strong first attempt and keep clean Chemistry out of Chapters to revisit', () => {
    const chem = makeChemChapter();
    const math = makeMathStrongChapter();
    const chemRev: SlsRevisionItem = {
      chapterId: 'chem_basic_concepts',
      chapterTitle: 'Some Basic Concepts of Chemistry',
      subject: 'Chemistry',
      nextReviewAt: '2026-12-24T04:30:00.000Z',
      nextReviewDateIst: '2026-12-24',
      isDue: false,
      dueStatus: 'UPCOMING',
      scheduledIntervalDays: 2,
      scheduleReason: 'Initial strong attempt',
    } as unknown as SlsRevisionItem;

    const canonicalChem = resolveCanonicalMastery(chem, chemRev);
    expect(canonicalChem.masteryScore).toBe(74);
    expect(canonicalChem.masteryLabel).toBe('Strong first attempt');
    expect(canonicalChem.evidenceLevel).toBe('initial');
    expect(canonicalChem.recommendationType).toBe('reinforce_retention');
    expect(canonicalChem.nextRevisionLabel).toContain('24 Dec');
    expect(getCanonicalMasteryStatusLabel(chem, chemRev)).toBe('Strong first attempt');

    const sls = makeSlsData([chem, math], [chemRev]);
    const { mastery } = getReviews(sls);
    const chemCard = mastery.find(m => m.id === 'chem_basic_concepts')!;
    const mathCard = mastery.find(m => m.id === 'math_sets')!;
    expect(chemCard.detail).toBe('74/100 · Strong first attempt');
    expect(mathCard.detail).toBe('91/100 · Strong');

    // Declining / low-score chapter never labeled Strong first attempt
    const weakChem = makeChemChapter({
      state: 'WEAK',
      latestAttemptAccuracy: 44,
      masteryScore: 36,
    });
    expect(getCanonicalMasteryStatusLabel(weakChem)).toBe('Needs review');

    const decliningFirst = makeChemChapter({
      attemptCount: 2,
      latestAttemptAccuracy: 89,
      firstAttemptAccuracy: 100,
      trend: 'declining',
    });
    expect(getCanonicalMasteryStatusLabel(decliningFirst)).toBe('Developing');

    // parsePerformance preserves buildingConsistency and excludes clean Chemistry from weakTopics
    const perf = parsePerformance({
      success: true,
      overview: {
        readiness: 0,
        readinessState: 'INSUFFICIENT_MOCK_EVIDENCE',
        questionsSolved: 36,
        distinctQuestionsAttempted: 36,
        totalResponses: 72,
        aggregateQuizAccuracy: 95.83,
        mocksCompleted: 0,
        chapterQuizzesCompleted: 4,
        quizAccuracy: 96,
        studyStreak: 2,
      },
      readiness: {
        current: 0,
        target: 85,
        status: 'BUILDING_EVIDENCE',
        gap: 85,
        evidenceLevel: 'BUILDING_EVIDENCE',
        state: 'INSUFFICIENT_MOCK_EVIDENCE',
        label: 'Not enough mock evidence yet',
        isEstimateAvailable: false,
        isProvisional: false,
        mocksCompleted: 0,
        chapterQuizzesCompleted: 4,
        assessedChaptersCount: 2,
        assessedSubjectsCount: 2,
        quizAccuracy: 96,
      },
      subjectPerformance: [
        { name: 'Chemistry', score: 100, status: 'STRONG' },
        { name: 'Mathematics', score: 94, status: 'STRONG' },
      ],
      weakTopics: [],
      buildingConsistency: [
        {
          chapterId: 'chem_basic_concepts',
          topic: 'Some Basic Concepts of Chemistry',
          subject: 'Chemistry',
          accuracy: '100%',
          latestAccuracy: 100,
          masteryScore: 74,
          masteryState: 'LEARNING',
          masteryLabel: 'Strong first attempt',
          evidenceTier: 'initial',
          attempts: 1,
          uniqueQuestions: 18,
          explanation: 'You answered every question correctly on your first attempt.',
          nextRevisionAt: '2026-12-24T04:30:00.000Z',
          nextRevisionDateIst: '2026-12-24',
          dueStatus: 'UPCOMING',
        },
      ],
      strongTopics: [
        { chapterId: 'math_sets', topic: 'Sets, Relations and Functions', accuracy: '100%', masteryScore: 91, masteryLabel: 'Strong', attempts: 3 },
      ],
      weakConcepts: [],
      improvementOpportunities: [],
      performanceTrend: { dataPoints: [], direction: 'INSUFFICIENT_DATA' },
      insights: [],
      sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available', sls: 'available', orchestrator: 'available' },
    });
    expect(perf.weak.length).toBe(0);
    expect(perf.buildingConsistency.length).toBe(1);
    expect(perf.buildingConsistency[0].masteryLabel).toBe('Strong first attempt');
    expect(perf.buildingConsistency[0].nextRevisionDateIst).toBe('2026-12-24');
    expect(perf.isEstimateAvailable).toBe(false);
    expect(perf.assessedSubjectsCount).toBe(2);
  });

  test('Tests 07-11: invalidateStudentResources marks pending assessment sync and clears cleanly', () => {
    clearPendingAssessmentSync();
    expect(isAssessmentSyncPending()).toBe(false);
    invalidateStudentResources(undefined, { markPendingSync: true });
    expect(isAssessmentSyncPending()).toBe(true);
    clearPendingAssessmentSync();
    expect(isAssessmentSyncPending()).toBe(false);
  });

  test('Tests 12-14: summarizeDailyLearningActivity handles Scenarios 1-12 cleanly in Asia/Kolkata', () => {
    const todayIst = '2026-12-22';
    const baseDash = (overrides: Partial<DashboardData> = {}) =>
      ({
        name: 'Test',
        completed_lessons: ['lesson_math_sets', 'lesson_chem_basic_concepts'],
        completed_lesson_events: [],
        quiz_attempt_events: [],
        revision_completion_events: [],
        mock_attempt_dates: [],
        pyq_attempt_dates: [],
        ...overrides,
      }) as unknown as DashboardData;

    // Exact Phase 5 scenario: 1 overdue Chem lesson caught up late on 22 Dec + 1 scheduled Chem quiz completed on 22 Dec
    const weekSessions: PlannedSessionSummary[] = [
      {
        id: 'mon-chem-lesson',
        dayKey: '2026-12-21',
        chapterId: 'chem_basic_concepts',
        kind: 'lesson',
        title: 'Some Basic Concepts of Chemistry',
        subject: 'Chemistry',
        durationMin: 60,
        verifiedDone: true,
        markedDone: false,
        timingRelation: 'late',
        verifiedDateKey: '2026-12-22',
      } as PlannedSessionSummary,
      {
        id: 'tue-chem-quiz',
        dayKey: '2026-12-22',
        chapterId: 'chem_basic_concepts',
        kind: 'quiz',
        title: 'Some Basic Concepts of Chemistry Quiz',
        subject: 'Chemistry',
        durationMin: 75,
        verifiedDone: true,
        markedDone: false,
        timingRelation: 'on_time',
        verifiedDateKey: '2026-12-22',
      } as PlannedSessionSummary,
    ];
    const todaySessions = weekSessions.filter(s => s.dayKey === todayIst);

    const exact = summarizeDailyLearningActivity({
      dashboardData: baseDash({
        completed_lesson_events: [
          // Duplicate module/chapter event must deduplicate to 1 lesson!
          { chapterId: 'chem_basic_concepts', dateKey: '2026-12-22' },
          { chapterId: 'lesson_chem_basic_concepts', dateKey: '2026-12-22' },
          // Prior day math lesson excluded from today
          { chapterId: 'math_sets', dateKey: '2026-12-21' },
        ],
        quiz_attempt_events: [
          { id: 'att-chem-1', chapterId: 'chem_basic_concepts', dateKey: '2026-12-22' },
        ],
      }),
      weekSessions,
      todaySessions,
      planReady: true,
      todayIstKey: todayIst,
    });
    expect(exact.lessonsCompletedToday).toBe(1);
    expect(exact.quizzesCompletedToday).toBe(1);
    expect(exact.actualActivitiesToday).toBe(2);
    expect(exact.scheduledCompletedToday).toBe(1);
    expect(exact.overdueCaughtUpToday).toBe(1);
    expect(exact.headline).toBe('2 learning activities completed today');
    expect(exact.breakdown).toContain('1 scheduled quiz completed');
    expect(exact.breakdown).toContain('1 overdue lesson caught up');

    // Manual checkbox only (not verified) -> never counted as verified learning activity
    const manualOnly = summarizeDailyLearningActivity({
      dashboardData: baseDash(),
      weekSessions: [
        {
          id: 'tue-manual',
          dayKey: '2026-12-22',
          chapterId: 'phy_units',
          kind: 'lesson',
          title: 'Units',
          subject: 'Physics',
          durationMin: 45,
          verifiedDone: false,
          markedDone: true,
        } as PlannedSessionSummary,
      ],
      todaySessions: [
        {
          id: 'tue-manual',
          dayKey: '2026-12-22',
          chapterId: 'phy_units',
          kind: 'lesson',
          title: 'Units',
          subject: 'Physics',
          durationMin: 45,
          verifiedDone: false,
          markedDone: true,
        } as PlannedSessionSummary,
      ],
      planReady: true,
      todayIstKey: todayIst,
    });
    expect(manualOnly.actualActivitiesToday).toBe(0);
    expect(manualOnly.manuallyMarkedToday).toBe(1);
    expect(manualOnly.headline).toBe('1 session marked done today');

    // Unscheduled extra practice & no-plan independent activity
    const extra = summarizeDailyLearningActivity({
      dashboardData: baseDash({
        quiz_attempt_events: [
          { id: 'att-extra', chapterId: 'phy_units', dateKey: '2026-12-22' },
        ],
      }),
      weekSessions: [],
      todaySessions: [],
      planReady: false,
      todayIstKey: todayIst,
    });
    expect(extra.actualActivitiesToday).toBe(1);
    expect(extra.unscheduledCompletedToday).toBe(1);
    expect(extra.breakdown).toContain('1 independent activity');

    // Early completion of tomorrow's task on today's date
    const early = summarizeDailyLearningActivity({
      dashboardData: baseDash({
        completed_lesson_events: [{ chapterId: 'phy_units', dateKey: '2026-12-22' }],
      }),
      weekSessions: [
        {
          id: 'wed-phy',
          dayKey: '2026-12-23',
          chapterId: 'phy_units',
          kind: 'lesson',
          title: 'Units',
          subject: 'Physics',
          durationMin: 60,
          verifiedDone: true,
          markedDone: false,
          verifiedDateKey: '2026-12-22',
        } as PlannedSessionSummary,
      ],
      todaySessions: [],
      planReady: true,
      todayIstKey: todayIst,
    });
    expect(early.earlyCompletedToday).toBe(1);
    expect(early.breakdown).toContain('1 upcoming task completed early');
  });

  test('Tests 18-23: QuizResultsScreen Scenarios A-N, speed calibration, Free/Pro gating, and retryable insights failure', () => {
    // Speed calibration: 0.05x automated QA run MUST be Quick pass (never Fast & Accurate)
    const quickPass = getSpeedLabel(0.05, 100);
    expect(quickPass.label).toBe('Quick pass');
    expect(quickPass.note).toBe('You completed this quiz faster than its estimated duration.');
    expect(getSpeedLabel(0.5, 95).label).toBe('Fast & Accurate');
    expect(getSpeedLabel(0.5, 75).label).toBe('Brisk pace');
    expect(getSpeedLabel(0.5, 50).label).toBe('Fast pace');
    expect(getSpeedLabel(1.0, 80).label).toBe('On Time');
    expect(getSpeedLabel(1.5, 90).label).toBe('Careful pace');
    expect(getSpeedLabel(1.5, 60).label).toBe('Slow');

    // Scenario A: First clean 18/18 Chemistry with hard count, mastery, next revision, and Pro-locked next chapter
    const scenAFree = resolveQuizGuidanceState({
      lessonId: 'chem_basic_concepts',
      lessonTitle: 'Some Basic Concepts of Chemistry',
      correctCount: 18,
      totalQuestions: 18,
      wrongOrSkippedCount: 0,
      wrongCount: 0,
      skippedCount: 0,
      hardQuestionCount: 4,
      speedRatio: 0.05,
      latestAccuracy: 100,
      isPro: false,
      slsRec: {
        actionType: 'CONTINUE_LEARNING',
        chapterId: 'chem_atom_structure',
        chapterTitle: 'Structure of Atom',
        urgency: 'low',
        evidence: null,
        chapterSummary: {
          chapterId: 'chem_basic_concepts',
          attempts: 1,
          totalCorrect: 18,
          totalQuestions: 18,
          latestAttemptAccuracy: 100,
          cumulativeChapterAccuracy: 100,
          masteryScore: 74,
          masteryLabel: 'Strong first attempt',
          nextRevisionDateIst: '2026-12-24',
        },
      },
      chapterContext: null,
    });
    expect(scenAFree.headline).toBe('Excellent first attempt! — 18/18');
    expect(scenAFree.body).toContain('4 hard questions');
    expect(scenAFree.body).toContain('74/100 (Strong first attempt)');
    expect(scenAFree.body).toContain('You completed this quiz faster than its estimated duration.');
    expect(scenAFree.nextRevisionNote).toBe('Next revision: 24 Dec');
    expect(scenAFree.isProLockedTarget).toBe(true);
    expect(scenAFree.primaryRoute).toBe('pricing');

    // Same scenario for Pro unlocks direct chapter CTA
    const scenAPro = resolveQuizGuidanceState({
      lessonId: 'chem_basic_concepts',
      lessonTitle: 'Some Basic Concepts of Chemistry',
      correctCount: 18,
      totalQuestions: 18,
      wrongOrSkippedCount: 0,
      hardQuestionCount: 4,
      latestAccuracy: 100,
      isPro: true,
      slsRec: {
        actionType: 'CONTINUE_LEARNING',
        chapterId: 'chem_atom_structure',
        chapterTitle: 'Structure of Atom',
        urgency: 'low',
        evidence: null,
        chapterSummary: {
          chapterId: 'chem_basic_concepts',
          attempts: 1,
          totalCorrect: 18,
          totalQuestions: 18,
          latestAttemptAccuracy: 100,
          cumulativeChapterAccuracy: 100,
          masteryScore: 74,
          masteryLabel: 'Strong first attempt',
          nextRevisionDateIst: '2026-12-24',
        },
      },
      chapterContext: null,
    });
    expect(scenAPro.isProLockedTarget).toBe(false);
    expect(scenAPro.primaryCtaLabel).toBe('Continue with Structure of Atom');
    expect(scenAPro.primaryRoute).toBe('/smart-lessons/chem_atom_structure');

    // Comparable prior-attempt improvement delta (+2 from 16/18)
    const improving = resolveQuizGuidanceState({
      lessonId: 'math_sets',
      lessonTitle: 'Sets, Relations and Functions',
      correctCount: 18,
      totalQuestions: 18,
      wrongOrSkippedCount: 0,
      latestAccuracy: 100,
      slsRec: null,
      chapterContext: {
        chapterId: 'math_sets',
        attempts: 3,
        totalCorrect: 51,
        totalQuestions: 54,
        latestAttemptAccuracy: 100,
        cumulativeChapterAccuracy: 94.44,
        previousAttemptCorrect: 16,
        previousAttemptTotal: 18,
        comparableDeltaCorrect: 2,
      },
    });
    expect(improving.body).toContain('up 2 questions from 16/18');

    // Low score (<55%) with wrong + skipped breakdown
    const lowScore = resolveQuizGuidanceState({
      lessonId: 'phy_units',
      lessonTitle: 'Units & Measurements',
      correctCount: 7,
      totalQuestions: 18,
      wrongOrSkippedCount: 11,
      wrongCount: 8,
      skippedCount: 3,
      latestAccuracy: 38.89,
      slsRec: null,
      chapterContext: null,
      slsUnavailable: true,
    });
    expect(lowScore.body).toContain('8 wrong and 3 skipped');
    expect(lowScore.body).toContain('Revise the core definitions');
    expect(lowScore.slsErrorMessage).toBe("Your quiz was saved. We're having trouble updating your insights.");
  });
});
