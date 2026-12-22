import { describe, expect, test } from 'bun:test';
import { getWeakAreaCollections } from '../src/components/dashboard/insightData';
import {
  resolveSmartCoachRecommendation,
  summarizeDailyLearningActivity,
  type PlannedSessionSummary,
} from '../src/components/dashboard/learningState';
import { resolveQuizGuidanceState } from '../src/components/smart-lessons/QuizResultsScreen';
import { resolveCanonicalMastery } from '../src/components/dashboard/masteryDisplay';
import type { SlsDashboardData, SlsMasteryChapter } from '../src/types/sls';
import type { DashboardData } from '../src/hooks/useDashboardData';
import type { StudentActionPlan } from '../src/hooks/useStudentActionPlan';

function buildPhase52SlsData(): SlsDashboardData {
  return {
    analytics: {
      success: true,
      hasData: true,
      analytics: {
        overall: {
          totalAttempts: 5,
          uniqueChaptersAttempted: 2,
          distinctQuestionsAttempted: 36,
          totalQuestionsAttempted: 90,
          totalCorrect: 85,
          totalWrong: 5,
          totalUnanswered: 0,
          overallAccuracy: 94.44,
          totalActiveTimeSeconds: 900,
          averageTimePerQuestion: 10,
        },
        subjects: [
          { subject: 'Chemistry', attempts: 2, chaptersAttempted: 1, totalQuestions: 36, correct: 34, wrong: 2, unanswered: 0, accuracy: 94.44, totalTimeSeconds: 300, averageTimeSeconds: 8.33 },
          { subject: 'Mathematics', attempts: 3, chaptersAttempted: 1, totalQuestions: 54, correct: 51, wrong: 3, unanswered: 0, accuracy: 94.44, totalTimeSeconds: 600, averageTimeSeconds: 11.11 },
        ],
        chapters: [
          {
            chapterId: 'chem_basic_concepts',
            subject: 'Chemistry',
            attempts: 2,
            totalQuestions: 36,
            correct: 34,
            wrong: 2,
            unanswered: 0,
            accuracy: 94.44,
            latestAttemptAccuracy: 88.89,
            firstAttemptAccuracy: 100,
            bestAttemptAccuracy: 100,
            latestAttemptCorrect: 16,
            latestAttemptTotal: 18,
            previousAttemptCorrect: 18,
            previousAttemptTotal: 18,
            isComparablePrevious: true,
            comparableDeltaCorrect: -2,
          } as any,
          {
            chapterId: 'math_sets',
            subject: 'Mathematics',
            attempts: 3,
            totalQuestions: 54,
            correct: 51,
            wrong: 3,
            unanswered: 0,
            accuracy: 94.44,
            latestAttemptAccuracy: 100,
            firstAttemptAccuracy: 88.89,
            bestAttemptAccuracy: 100,
            latestAttemptCorrect: 18,
            latestAttemptTotal: 18,
            previousAttemptCorrect: 17,
            previousAttemptTotal: 18,
            isComparablePrevious: true,
            comparableDeltaCorrect: 1,
          } as any,
        ],
        topics: [
          {
            chapterId: 'chem_basic_concepts',
            topicId: 'limiting-reagent',
            topicTitle: 'Limiting Reagent Calculation',
            attempts: 2,
            distinctQuestions: 1,
            correct: 1,
            wrong: 1,
            unanswered: 0,
            accuracy: 50,
            latestOutcome: 'incorrect',
            latestAssessedAt: '2026-12-22T06:00:00.000Z',
            resolvedInLatestAttempt: false,
          } as any,
          {
            chapterId: 'chem_basic_concepts',
            topicId: 'gravimetric-carbonate',
            topicTitle: 'Gravimetric stoichiometry of carbonate mixtures',
            attempts: 2,
            distinctQuestions: 1,
            correct: 1,
            wrong: 1,
            unanswered: 0,
            accuracy: 50,
            latestOutcome: 'incorrect',
            latestAssessedAt: '2026-12-22T06:00:00.000Z',
            resolvedInLatestAttempt: false,
          } as any,
          {
            chapterId: 'math_sets',
            topicId: 'cartesian-product-elements',
            topicTitle: 'Cartesian products and subset counting',
            attempts: 3,
            distinctQuestions: 1,
            correct: 1,
            wrong: 2,
            unanswered: 0,
            accuracy: 33.33,
            latestOutcome: 'correct',
            latestAssessedAt: '2026-12-21T11:00:00.000Z',
            resolvedInLatestAttempt: true,
          } as any,
          {
            chapterId: 'math_sets',
            topicId: 'function-injective-surjective',
            topicTitle: 'One-to-one and onto functions',
            attempts: 4,
            distinctQuestions: 2,
            correct: 3,
            wrong: 1,
            unanswered: 0,
            accuracy: 75,
            latestOutcome: 'correct',
            latestAssessedAt: '2026-12-21T11:00:00.000Z',
            resolvedInLatestAttempt: true,
          } as any,
        ],
        difficulties: [],
        speed: {} as any,
        recentAttempts: [
          {
            attemptId: 'att-c2',
            chapterId: 'chem_basic_concepts',
            subject: 'Chemistry',
            totalQuestions: 18,
            correct: 16,
            wrong: 2,
            unanswered: 0,
            accuracy: 88.89,
            completedAt: '2026-12-22T06:00:00.000Z',
          } as any,
          {
            attemptId: 'att-m3',
            chapterId: 'math_sets',
            subject: 'Mathematics',
            totalQuestions: 18,
            correct: 18,
            wrong: 0,
            unanswered: 0,
            accuracy: 100,
            completedAt: '2026-12-21T11:00:00.000Z',
          } as any,
        ],
      },
    },
    weaknesses: {
      success: true,
      hasData: true,
      weaknessAnalysis: {
        summary: {} as any,
        // Notice: Math's 2 resolved topics sit in weakTopics (3+ attempts) while Chem's 2 new misses sit in conceptsToRevisit!
        weakTopics: [
          {
            chapterId: 'math_sets',
            chapterTitle: 'Sets, Relations and Functions',
            topicId: 'cartesian-product-elements',
            topicTitle: 'Cartesian products and subset counting',
            accuracy: 33.33,
            weaknessScore: 67,
            severity: 'high',
            evidenceLevel: 'medium',
            questionsAttempted: 3,
            distinctQuestions: 1,
            incorrectCount: 2,
            latestOutcome: 'correct',
            resolvedInLatestAttempt: true,
            historicalOnly: true,
          } as any,
          {
            chapterId: 'math_sets',
            chapterTitle: 'Sets, Relations and Functions',
            topicId: 'function-injective-surjective',
            topicTitle: 'One-to-one and onto functions',
            accuracy: 75,
            weaknessScore: 25,
            severity: 'mild',
            evidenceLevel: 'medium',
            questionsAttempted: 4,
            distinctQuestions: 2,
            incorrectCount: 1,
            latestOutcome: 'correct',
            resolvedInLatestAttempt: true,
            historicalOnly: true,
          } as any,
        ],
        weakChapters: [],
        conceptsToRevisit: [
          {
            chapterId: 'chem_basic_concepts',
            chapterTitle: 'Some Basic Concepts of Chemistry',
            topicId: 'limiting-reagent',
            topicTitle: 'Limiting Reagent Calculation',
            accuracy: 50,
            weaknessScore: 50,
            severity: 'high',
            evidenceLevel: 'low',
            questionsAttempted: 2,
            distinctQuestions: 1,
            incorrectCount: 1,
            latestOutcome: 'incorrect',
            resolvedInLatestAttempt: false,
            historicalOnly: false,
          } as any,
          {
            chapterId: 'chem_basic_concepts',
            chapterTitle: 'Some Basic Concepts of Chemistry',
            topicId: 'gravimetric-carbonate',
            topicTitle: 'Gravimetric stoichiometry of carbonate mixtures',
            accuracy: 50,
            weaknessScore: 50,
            severity: 'high',
            evidenceLevel: 'low',
            questionsAttempted: 2,
            distinctQuestions: 1,
            incorrectCount: 1,
            latestOutcome: 'incorrect',
            resolvedInLatestAttempt: false,
            historicalOnly: false,
          } as any,
        ],
        insufficientEvidence: { topics: [], chapters: [] },
      },
    },
    mastery: { success: true, hasData: true, mastery: [], summary: {} as any },
    recommendations: { success: true, hasData: true, recommendations: [] },
    revision: { success: true, hasData: false, revisionQueue: [] },
    loading: false,
    errors: {},
  } as unknown as SlsDashboardData;
}

describe('Phase 5.3 — Cross-Subject Isolation, Attempt Comparisons, Weak Areas Grouping, Mastery Eligibility & Daily Activity', () => {
  test('Tests 01-15: resolveQuizGuidanceState blocks Math contamination inside Chemistry results and formats 18->16 decline accurately', () => {
    const contaminated = resolveQuizGuidanceState({
      lessonId: 'chem_basic_concepts',
      lessonTitle: 'Some Basic Concepts of Chemistry',
      correctCount: 16,
      totalQuestions: 18,
      wrongOrSkippedCount: 2,
      wrongCount: 2,
      skippedCount: 0,
      latestAccuracy: 88.89,
      // Simulate a stale/foreign Math recommendation leaking into Chemistry!
      slsRec: {
        actionType: 'PRACTICE_TOPIC',
        chapterId: 'math_sets',
        chapterTitle: 'Sets, Relations and Functions',
        topicId: 'cartesian-product-elements',
        topicTitle: 'Cartesian products and subset counting',
        urgency: 'low',
        evidence: { accuracy: 33.33, questionCount: 3 },
        chapterSummary: {
          chapterId: 'math_sets',
          attempts: 3,
          totalCorrect: 51,
          totalQuestions: 54,
          latestAttemptAccuracy: 100,
          cumulativeChapterAccuracy: 94.44,
          previousAttemptCorrect: 17,
          previousAttemptTotal: 18,
          comparableDeltaCorrect: 1,
        },
      },
      chapterContext: {
        chapterId: 'chem_basic_concepts',
        subject: 'Chemistry',
        attempts: 2,
        totalCorrect: 34,
        totalQuestions: 36,
        latestAttemptAccuracy: 88.89,
        cumulativeChapterAccuracy: 94.44,
        previousAttemptCorrect: 18,
        previousAttemptTotal: 18,
        isComparablePrevious: true,
        comparableDeltaCorrect: -2,
        nextRevisionDateIst: '2026-12-24',
      },
      topicStats: [
        { topicId: 'limiting-reagent', wrong: 1, skipped: 0 },
        { topicId: 'gravimetric-carbonate', wrong: 1, skipped: 0 },
      ],
    });

    expect(contaminated.mode).toBe('FALLBACK');
    expect(contaminated.headline).toBe('Good work — 16 out of 18');
    expect(contaminated.body).not.toContain('Cartesian');
    expect(contaminated.body).not.toContain('Sets, Relations');
    expect(contaminated.body).toContain('Across 2 attempts in this chapter, your accuracy is 94%.');
    expect(contaminated.comparisonNote).toContain('2 fewer questions correctly than in your previous attempt (18/18 → 16/18, -11.1 percentage points).');
    expect(contaminated.nextRevisionNote).toBe('Next revision: 24 Dec');
    expect(contaminated.primaryCtaLabel).toBe('Review 2 Mistakes');
    expect(contaminated.secondaryCtaLabel).toBe('Practise These Concepts');

    // Equal score -> consistent wording
    const stable = resolveQuizGuidanceState({
      lessonId: 'chem_basic_concepts',
      lessonTitle: 'Some Basic Concepts of Chemistry',
      correctCount: 16,
      totalQuestions: 18,
      wrongOrSkippedCount: 2,
      latestAccuracy: 88.89,
      slsRec: null,
      chapterContext: {
        chapterId: 'chem_basic_concepts',
        attempts: 2,
        totalCorrect: 32,
        totalQuestions: 36,
        latestAttemptAccuracy: 88.89,
        cumulativeChapterAccuracy: 88.89,
        previousAttemptCorrect: 16,
        previousAttemptTotal: 18,
        isComparablePrevious: true,
        comparableDeltaCorrect: 0,
      },
    });
    expect(stable.comparisonNote).toBe('Your accuracy remained consistent with your previous attempt (16/18).');

    // Different question totals -> NO misleading raw question count comparison
    const diffSize = resolveQuizGuidanceState({
      lessonId: 'bio_diversity',
      lessonTitle: 'Diversity in the Living World',
      correctCount: 8,
      totalQuestions: 10,
      wrongOrSkippedCount: 2,
      latestAccuracy: 80,
      slsRec: null,
      chapterContext: {
        chapterId: 'bio_diversity',
        attempts: 2,
        totalCorrect: 24,
        totalQuestions: 28,
        latestAttemptAccuracy: 80,
        cumulativeChapterAccuracy: 85.7,
        previousAttemptCorrect: 16,
        previousAttemptTotal: 18,
        isComparablePrevious: false,
        comparableDeltaCorrect: null,
      },
    });
    expect(diffSize.comparisonNote).toBeNull();
  });

  test('Tests 19-27: getWeakAreaCollections separates 2 active Chemistry misses from 2 resolved Math topics and reconciles filter counts across all 4 subjects', () => {
    const sls = buildPhase52SlsData();
    const col = getWeakAreaCollections(sls);

    expect(col.countsBySubject.All).toEqual({ active: 2, resolved: 2, total: 4 });
    expect(col.countsBySubject.Chemistry).toEqual({ active: 2, resolved: 0, total: 2 });
    expect(col.countsBySubject.Mathematics).toEqual({ active: 0, resolved: 2, total: 2 });
    expect(col.countsBySubject.Physics).toEqual({ active: 0, resolved: 0, total: 0 });
    expect(col.countsBySubject.Biology).toEqual({ active: 0, resolved: 0, total: 0 });

    // Chemistry active misses MUST NEVER land inside resolved!
    expect(col.active.map(x => x.subject)).toEqual(['Chemistry', 'Chemistry']);
    expect(col.active.map(x => x.title)).toContain('Limiting Reagent Calculation');
    expect(col.active.map(x => x.title)).toContain('Gravimetric stoichiometry of carbonate mixtures');
    expect(col.active.every(x => !x.historicalOnly && x.latestOutcome === 'incorrect')).toBe(true);
    // Repeated identical question preserves response vs unique-question distinction
    expect(col.active[0].totalResponses).toBe(2);
    expect(col.active[0].uniqueQuestions).toBe(1);

    // Math resolved topics sit strictly inside resolved
    expect(col.resolved.map(x => x.subject)).toEqual(['Mathematics', 'Mathematics']);
    expect(col.resolved.every(x => x.historicalOnly && x.latestOutcome === 'correct')).toBe(true);
  });

  test('Tests 29-32: resolveCanonicalMastery fallback avoids false "Complete a third strong assessment" when only 1 of 2 met 90%+', () => {
    const chemChapter: SlsMasteryChapter = {
      chapterId: 'chem_basic_concepts',
      chapterTitle: 'Some Basic Concepts of Chemistry',
      subject: 'Chemistry',
      state: 'STRONG',
      masteryLevel: 'STRONG',
      masteryScore: 73,
      attemptCount: 2,
      weightedAccuracy: 94.44,
      firstAttemptAccuracy: 100,
      latestAttemptAccuracy: 88.89,
      bestAttemptAccuracy: 100,
      trend: 'declining',
      evidenceLevel: 'medium',
      blockingWeaknesses: [],
      eligibility: {
        attemptsCompleted: 2,
        qualifyingStrongAttemptCount: 2,
        qualifyingMasteredAttemptCount: 1,
        remainingMasteredAttempts: 2,
        distinctAssessmentDays: 1,
        minAttemptsForStrong: 2,
        minAttemptsForMastered: 3,
        minLatestAccuracyForMastered: 90,
        minBestAccuracyForMastered: 90,
        meetsLatestForMastered: false,
        meetsBestForMastered: true,
        blockingTopicsCount: 0,
        blockingTopics: [],
        unmetRequirements: ['Complete 1 more quiz attempt (2/3)'],
        summary: 'Complete 1 more quiz attempt (2/3)',
      },
    };
    const canon = resolveCanonicalMastery(chemChapter);
    expect(canon.masteryLabel).toBe('Strong');
    expect(canon.explanation).toContain('1 of 2 met the 90%+ mastery threshold');
    expect(canon.explanation).not.toContain('Complete a third strong assessment');
  });

  test('Tests 36-43: Smart Coach shows Chemistry check-in with -2 decline & BOTH missed topics while separating Math schedule, and daily activity reconciles 1+1+1 = 3', () => {
    const todayIst = '2026-12-22';
    const weekSessions: PlannedSessionSummary[] = [
      {
        key: 'mon-chem-lesson',
        dayKey: '2026-12-21',
        title: 'Some Basic Concepts of Chemistry',
        route: '/smart-lessons/chem_basic_concepts',
        kind: 'Lesson',
        subject: 'Chemistry',
        chapterId: 'chem_basic_concepts',
        minutes: 60,
        verifiedDone: true,
        markedDone: false,
        timingRelation: 'late',
        verifiedDateKey: '2026-12-22',
      },
      {
        key: 'tue-chem-quiz',
        dayKey: '2026-12-22',
        title: 'Some Basic Concepts of Chemistry Quiz',
        route: '/smart-lessons/chem_basic_concepts::quiz',
        kind: 'Quiz',
        subject: 'Chemistry',
        chapterId: 'chem_basic_concepts',
        minutes: 75,
        verifiedDone: true,
        markedDone: false,
        timingRelation: 'today',
        verifiedDateKey: '2026-12-22',
      },
    ];
    const dash = {
      name: 'Aarav',
      completed_lessons: ['lesson_math_sets', 'lesson_chem_basic_concepts'],
      completed_lesson_events: [
        { chapterId: 'chem_basic_concepts', dateKey: '2026-12-22' },
        { chapterId: 'lesson_chem_basic_concepts', dateKey: '2026-12-22' }, // deduped!
      ],
      quiz_attempt_events: [
        { id: 'att-c1', chapterId: 'chem_basic_concepts', dateKey: '2026-12-22' },
        { id: 'att-c2', chapterId: 'chem_basic_concepts', dateKey: '2026-12-22' },
      ],
      revision_completion_events: [],
      mock_attempt_dates: [],
      pyq_attempt_dates: [],
    } as unknown as DashboardData;

    const daily = summarizeDailyLearningActivity({
      dashboardData: dash,
      slsData: buildPhase52SlsData(),
      weekSessions,
      todaySessions: weekSessions.filter(s => s.dayKey === todayIst),
      planReady: true,
      todayIstKey: todayIst,
    });
    expect(daily.actualActivitiesToday).toBe(3);
    expect(daily.scheduledCompletedToday).toBe(1);
    expect(daily.overdueCaughtUpToday).toBe(1);
    expect(daily.unscheduledCompletedToday).toBe(1);
    expect(daily.headline).toBe('3 learning activities completed today');
    expect(daily.breakdown).toBe('1 scheduled quiz · 1 overdue lesson completed · 1 extra quiz');

    // Smart Coach check-in: Chemistry decline + BOTH missed topics + separate Math scheduled activity
    const coach = resolveSmartCoachRecommendation({
      plan: { success: true, hasData: true, primaryAction: null, secondaryActions: [], dailyMissions: [], summary: { evidenceLevel: 'LIMITED', activePriorities: 2, criticalActions: 0 }, sources: {}, generatedAt: '' } as unknown as StudentActionPlan,
      dashboardData: dash,
      slsData: buildPhase52SlsData(),
      started: true,
      planReady: true,
      loading: false,
      isPro: false,
      todaySessions: [
        {
          key: 'tue-math-quiz',
          dayKey: '2026-12-22',
          title: 'Sets, Relations and Functions',
          route: '/smart-lessons/math_sets::quiz',
          kind: 'Quiz',
          subject: 'Mathematics',
          chapter: 'math_sets',
          minutes: 90,
          done: false,
        },
      ],
    });
    expect(coach.recentCheckInHeadline).toBe('Chemistry check-in');
    expect(coach.recentDeltaSummary).toContain('2 fewer correct answers than your previous attempt (18/18 → 16/18).');
    expect(coach.recentMissedTopics?.length).toBe(2);
    expect(coach.recentMissedTopics?.map(t => t.topicLabel)).toContain('Limiting Reagent Calculation');
    expect(coach.recentMissedTopics?.map(t => t.topicLabel)).toContain('Gravimetric stoichiometry of carbonate mixtures');
    expect(coach.primary.subject).toBe('Mathematics');
    expect(coach.primary.chapterTitle).toBe('Sets, Relations and Functions');
  });
});
