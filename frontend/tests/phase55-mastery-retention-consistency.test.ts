import { describe, expect, test } from 'bun:test';
import { getReviews, getWeakAreaCollections } from '../src/components/dashboard/insightData';
import { resolveSmartCoachRecommendation } from '../src/components/dashboard/learningState';
import { resolveCanonicalMastery } from '../src/components/dashboard/masteryDisplay';
import { resolveQuizGuidanceState } from '../src/components/smart-lessons/QuizResultsScreen';
import type { SlsDashboardData, SlsMasteryChapter } from '../src/types/sls';
import type { DashboardData } from '../src/hooks/useDashboardData';
import type { StudentActionPlan } from '../src/hooks/useStudentActionPlan';

function makeBaseSlsData(overrides?: {
  chemTopics?: any[];
  mathTopics?: any[];
  latestQuiz?: any;
  chemRevDate?: string;
  chemRevDays?: number;
  mathMasteryState?: SlsMasteryChapter['state'];
  chemMasteryState?: SlsMasteryChapter['state'];
  useBackendCanon?: boolean;
}): SlsDashboardData {
  const chemTopics = overrides?.chemTopics ?? [
    {
      chapterId: 'chem_basic_concepts',
      topicId: 'limiting-reagent',
      topicTitle: 'Limiting Reagent Calculation',
      attempts: 3,
      distinctQuestions: 1,
      correct: 2,
      wrong: 1,
      unanswered: 0,
      accuracy: 66.67,
      latestOutcome: 'correct',
      latestAssessedAt: '2026-12-22T06:30:00.000Z',
      resolvedInLatestAttempt: true,
    },
    {
      chapterId: 'chem_basic_concepts',
      topicId: 'gravimetric-carbonate',
      topicTitle: 'Gravimetric stoichiometry of carbonate mixtures',
      attempts: 3,
      distinctQuestions: 1,
      correct: 2,
      wrong: 1,
      unanswered: 0,
      accuracy: 66.67,
      latestOutcome: 'correct',
      latestAssessedAt: '2026-12-22T06:30:00.000Z',
      resolvedInLatestAttempt: true,
    },
  ];
  const mathTopics = overrides?.mathTopics ?? [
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
    },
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
    },
  ];
  const useCanon = overrides?.useBackendCanon !== false;
  const chemState = overrides?.chemMasteryState ?? 'STRONG';
  const mathState = overrides?.mathMasteryState ?? 'STRONG';
  const chemRevDate = overrides?.chemRevDate ?? '2026-12-24';
  const chemRevDays = overrides?.chemRevDays ?? 2;

  return {
    analytics: {
      success: true,
      hasData: true,
      analytics: {
        overall: {
          totalAttempts: 6,
          uniqueChaptersAttempted: 2,
          distinctQuestionsAttempted: 36,
          totalQuestionsAttempted: 108,
          totalCorrect: 103,
          totalWrong: 5,
          totalUnanswered: 0,
          overallAccuracy: 95.37,
          totalActiveTimeSeconds: 1080,
          averageTimePerQuestion: 10,
        },
        subjects: [
          { subject: 'Chemistry', attempts: 3, accuracy: 96.3, averageTimeSeconds: 10 },
          { subject: 'Mathematics', attempts: 3, accuracy: 94.44, averageTimeSeconds: 10 },
        ],
        chapters: [
          {
            chapterId: 'chem_basic_concepts',
            subject: 'Chemistry',
            attempts: 3,
            totalQuestions: 54,
            correct: 52,
            wrong: 2,
            unanswered: 0,
            accuracy: 96.3,
            firstAttemptAccuracy: 100,
            latestAttemptAccuracy: 100,
            bestAttemptAccuracy: 100,
            improvementPercentagePoints: 0,
            latestAttemptCorrect: 18,
            latestAttemptTotal: 18,
            previousAttemptCorrect: 16,
            previousAttemptTotal: 18,
            isComparablePrevious: true,
            comparableDeltaCorrect: 2,
            lastAttemptedAt: '2026-12-22T06:30:00.000Z',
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
            firstAttemptAccuracy: 88.89,
            latestAttemptAccuracy: 100,
            bestAttemptAccuracy: 100,
            improvementPercentagePoints: 11.11,
            latestAttemptCorrect: 18,
            latestAttemptTotal: 18,
            previousAttemptCorrect: 17,
            previousAttemptTotal: 18,
            isComparablePrevious: true,
            comparableDeltaCorrect: 1,
            lastAttemptedAt: '2026-12-21T11:00:00.000Z',
          } as any,
        ],
        topics: [...chemTopics, ...mathTopics],
        difficulties: [],
        speed: {} as any,
        recentAttempts: [
          overrides?.latestQuiz ?? {
            attemptId: 'att-c3',
            chapterId: 'chem_basic_concepts',
            subject: 'Chemistry',
            totalQuestions: 18,
            correct: 18,
            wrong: 0,
            unanswered: 0,
            accuracy: 100,
            totalTimeSeconds: 180,
            averageTimeSeconds: 10,
            completedAt: '2026-12-22T06:30:00.000Z',
          },
          {
            attemptId: 'att-m3',
            chapterId: 'math_sets',
            subject: 'Mathematics',
            totalQuestions: 18,
            correct: 18,
            wrong: 0,
            unanswered: 0,
            accuracy: 100,
            totalTimeSeconds: 180,
            averageTimeSeconds: 10,
            completedAt: '2026-12-21T11:00:00.000Z',
          },
        ],
      },
    },
    weaknesses: {
      success: true,
      hasData: true,
      weaknessAnalysis: {
        weakChapters: [],
        weakTopics: [...chemTopics, ...mathTopics].filter(t => !t.resolvedInLatestAttempt).map(t => ({
          chapterId: t.chapterId,
          topicId: t.topicId,
          topicTitle: t.topicTitle,
          severity: 'high',
          accuracy: t.accuracy,
          attempts: t.attempts,
          incorrectCount: t.wrong,
          latestOutcome: t.latestOutcome,
          resolvedInLatestAttempt: false,
          historicalOnly: false,
        })),
        conceptsToRevisit: [...chemTopics, ...mathTopics].filter(t => t.resolvedInLatestAttempt).map(t => ({
          chapterId: t.chapterId,
          topicId: t.topicId,
          topicTitle: t.topicTitle,
          severity: t.accuracy < 50 ? 'high' : 'moderate',
          accuracy: t.accuracy,
          attempts: t.attempts,
          incorrectCount: t.wrong,
          latestOutcome: 'correct',
          resolvedInLatestAttempt: true,
          historicalOnly: true,
        })),
        weakDifficulties: [],
        speedWeaknesses: [],
        insufficientEvidence: { chapters: [], topics: [], difficulties: [] },
      },
    } as any,
    recommendations: { success: true, hasData: true, recommendations: [] } as any,
    mastery: {
      success: true,
      hasData: true,
      mastery: [
        {
          chapterId: 'chem_basic_concepts',
          chapterTitle: 'Some Basic Concepts of Chemistry',
          subject: 'Chemistry',
          state: chemState,
          masteryLabel: chemState === 'MASTERED' ? 'Mastered' : 'Strong',
          masteryScore: 81,
          attemptCount: 3,
          uniqueQuestionsAttempted: 18,
          weightedAccuracy: 96.3,
          latestAttemptAccuracy: 100,
          bestAttemptAccuracy: 100,
          trend: 'stable',
          qualifyingStudyDays: 1,
          qualifyingSpanHours: 3,
          retentionVerified: false,
          eligibility: {
            attemptsCompleted: 3,
            qualifyingStrongAttemptCount: 3,
            qualifyingMasteredAttemptCount: 2,
            qualifyingStudyDays: 1,
            qualifyingSpanHours: 3,
            retentionVerified: false,
            minAttemptsForMastered: 3,
            minQualifyingDaysForMastered: 2,
            minRetentionSpanHours: 24,
            minMasteryScoreForMastered: 75,
          },
          blockingWeaknesses: [],
          canonicalInterpretation: useCanon ? {
            chapterId: 'chem_basic_concepts',
            subject: 'Chemistry',
            latestAccuracy: 100,
            historicalAccuracy: 96,
            masteryScore: 81,
            masteryLevel: chemState === 'MASTERED' ? 'mastered' : 'strong',
            masteryLabel: chemState === 'MASTERED' ? 'Mastered' : 'Strong',
            evidenceLevel: 'developing',
            performanceTrend: 'stable',
            attemptCount: 3,
            uniqueQuestions: 18,
            confirmedWeakTopics: 0,
            recentlyResolvedCount: 2,
            qualifyingMasteredAttemptCount: 2,
            qualifyingStudyDays: 1,
            qualifyingSpanHours: 3,
            retentionVerified: false,
            masteryEligible: chemState === 'MASTERED',
            recommendationType: 'reinforce_retention',
            explanation: 'Excellent progress. You’ve scored 90% or more in 2 of 3 assessments. Complete 1 more qualifying quiz on a later study day to demonstrate retention.',
          } : undefined,
        } as any,
        {
          chapterId: 'math_sets',
          chapterTitle: 'Sets, Relations and Functions',
          subject: 'Mathematics',
          state: mathState,
          masteryLabel: mathState === 'MASTERED' ? 'Mastered' : 'Strong',
          masteryScore: 91,
          attemptCount: 3,
          uniqueQuestionsAttempted: 18,
          weightedAccuracy: 94.44,
          latestAttemptAccuracy: 100,
          bestAttemptAccuracy: 100,
          trend: 'improving',
          qualifyingStudyDays: 2,
          qualifyingSpanHours: 25,
          retentionVerified: false,
          eligibility: {
            attemptsCompleted: 3,
            qualifyingStrongAttemptCount: 3,
            qualifyingMasteredAttemptCount: 2,
            qualifyingStudyDays: 2,
            qualifyingSpanHours: 25,
            retentionVerified: false,
            minAttemptsForMastered: 3,
            minQualifyingDaysForMastered: 2,
            minRetentionSpanHours: 24,
            minMasteryScoreForMastered: 75,
          },
          blockingWeaknesses: [],
          canonicalInterpretation: useCanon ? {
            chapterId: 'math_sets',
            subject: 'Mathematics',
            latestAccuracy: 100,
            historicalAccuracy: 94,
            masteryScore: 91,
            masteryLevel: 'strong',
            masteryLabel: 'Strong',
            evidenceLevel: 'developing',
            performanceTrend: 'improving',
            attemptCount: 3,
            uniqueQuestions: 18,
            confirmedWeakTopics: 0,
            recentlyResolvedCount: 2,
            qualifyingMasteredAttemptCount: 2,
            qualifyingStudyDays: 2,
            qualifyingSpanHours: 25,
            retentionVerified: false,
            masteryEligible: false,
            recommendationType: 'reinforce_retention',
            explanation: 'You’re performing strongly (2 of 3 met 90%+ across 2 study days). Complete 1 more qualifying quiz with 90%+ to unlock Mastered status.',
          } : undefined,
        } as any,
      ],
      summary: { totalChapters: 2, newCount: 0, learningCount: 0, weakCount: 0, improvingCount: 0, strongCount: 2, masteredCount: 0, averageMasteryScore: 86 },
    } as any,
    revision: {
      success: true,
      hasData: true,
      revisionQueue: [
        {
          id: 'revision::MASTERY_MAINTENANCE::chem_basic_concepts::none',
          chapterId: 'chem_basic_concepts',
          chapterTitle: 'Some Basic Concepts of Chemistry',
          subject: 'Chemistry',
          masteryState: 'STRONG',
          scheduledIntervalDays: chemRevDays,
          nextReviewDateIst: chemRevDate,
          nextReviewAt: `${chemRevDate}T06:30:00.000Z`,
          isDue: false,
          isOverdue: false,
          dueStatus: 'UPCOMING',
          retentionVerified: false,
        } as any,
        {
          id: 'revision::MASTERY_MAINTENANCE::math_sets::none',
          chapterId: 'math_sets',
          chapterTitle: 'Sets, Relations and Functions',
          subject: 'Mathematics',
          masteryState: 'STRONG',
          scheduledIntervalDays: 5,
          nextReviewDateIst: '2026-12-26',
          nextReviewAt: '2026-12-26T11:00:00.000Z',
          isDue: false,
          isOverdue: false,
          dueStatus: 'UPCOMING',
          retentionVerified: false,
        } as any,
      ],
    } as any,
  } as SlsDashboardData;
}

const baseDashboardData: DashboardData = {
  user_id: 'u-55',
  completed_lessons: ['math_sets', 'chem_basic_concepts'],
  total_attempts: 0,
  recent_attempts: [],
} as any;

const basePlan: StudentActionPlan = {
  id: 'plan-1',
  weeklyHours: 35,
  sessions: [
    {
      id: 'sess-math-quiz',
      day: 'Tuesday',
      date: '2026-12-22',
      subject: 'Mathematics',
      chapterId: 'math_sets',
      title: 'Sets, Relations and Functions',
      type: 'quiz',
      durationMinutes: 90,
      completed: false,
    },
  ],
} as any;

describe('Phase 5.5 — Smart Coach recovery grammar, cross-screen parity & stale-async guards', () => {
  test('TEST 13: Smart Coach shows exact 2-concept Chemistry recovery copy, revision date, CTA metadata, and handles 0/1/3+ & mixed states', () => {
    const sls2 = makeBaseSlsData();
    const coach2 = resolveSmartCoachRecommendation({
      plan: basePlan,
      dashboardData: baseDashboardData,
      slsData: sls2,
      planReady: true,
      loading: false,
      todaySessions: basePlan.sessions as any,
      isPro: false,
    });
    expect(coach2.recentCheckInHeadline).toBe('Chemistry check-in');
    expect(coach2.recentSummary).toBe('Excellent recovery — 18/18');
    expect(coach2.recentDeltaSummary).toBe('You improved from 16/18 to 18/18 and corrected both concepts you missed previously.');
    expect(coach2.recentRecoveryNote).toBe('Review these concepts on 24 December to check retention.');
    expect(coach2.recentRecoveredCount).toBe(2);
    expect(coach2.recentQuizChapterId).toBe('chem_basic_concepts');
    expect(coach2.recentQuizSubject).toBe('Chemistry');

    // 1 recovered concept uses singular grammar
    const sls1 = makeBaseSlsData({
      chemTopics: [{
        chapterId: 'chem_basic_concepts',
        topicId: 'limiting-reagent',
        topicTitle: 'Limiting Reagent Calculation',
        attempts: 3, correct: 2, wrong: 1, unanswered: 0, accuracy: 66.67,
        latestOutcome: 'correct', resolvedInLatestAttempt: true,
      }],
    });
    const coach1 = resolveSmartCoachRecommendation({
      plan: basePlan, dashboardData: baseDashboardData, slsData: sls1, planReady: true, loading: false, todaySessions: basePlan.sessions as any, isPro: false,
    });
    expect(coach1.recentDeltaSummary).toContain('the concept you missed previously');
    expect(coach1.recentRecoveryNote).toBe('Review this concept on 24 December to check retention.');
    expect(coach1.recentRecoveredCount).toBe(1);

    // 3 recovered concepts uses "all 3 concepts"
    const sls3 = makeBaseSlsData({
      chemTopics: ['t1', 't2', 't3'].map((t, i) => ({
        chapterId: 'chem_basic_concepts', topicId: t, topicTitle: `Concept ${i + 1}`,
        attempts: 3, correct: 2, wrong: 1, unanswered: 0, accuracy: 66.67,
        latestOutcome: 'correct', resolvedInLatestAttempt: true,
      })),
    });
    const coach3 = resolveSmartCoachRecommendation({
      plan: basePlan, dashboardData: baseDashboardData, slsData: sls3, planReady: true, loading: false, todaySessions: basePlan.sessions as any, isPro: false,
    });
    expect(coach3.recentDeltaSummary).toContain('all 3 concepts you missed previously');
    expect(coach3.recentRecoveredCount).toBe(3);

    // 0 recovered & clean error-free check
    const sls0 = makeBaseSlsData({ chemTopics: [], mathTopics: [] });
    const coach0 = resolveSmartCoachRecommendation({
      plan: basePlan, dashboardData: baseDashboardData, slsData: sls0, planReady: true, loading: false, todaySessions: basePlan.sessions as any, isPro: false,
    });
    expect(coach0.recentRecoveredCount).toBe(0);
    expect(coach0.recentRecoveryNote).toContain('error-free');

    // Mixed: Chemistry recovered 2 concepts while Math has 1 active mistake
    const slsMixed = makeBaseSlsData({
      mathTopics: [{
        chapterId: 'math_sets', topicId: 'cartesian-product-elements', topicTitle: 'Cartesian products',
        attempts: 3, correct: 1, wrong: 2, unanswered: 0, accuracy: 33.33,
        latestOutcome: 'incorrect', resolvedInLatestAttempt: false,
      }],
    });
    const coachMixed = resolveSmartCoachRecommendation({
      plan: basePlan, dashboardData: baseDashboardData, slsData: slsMixed, planReady: true, loading: false, todaySessions: basePlan.sessions as any, isPro: false,
    });
    expect(coachMixed.recentRecoveredCount).toBe(0);
    expect(coachMixed.conceptToRevisit?.chapterId).toBe('math_sets');
    expect(coachMixed.conceptToRevisit?.historicalOnly).toBe(false);
    expect(coachMixed.recentRecoveryNote).toBe('Review these concepts on 24 December to check retention.');
  });

  test('TEST 14 & TEST 16: Study plan stays untouched and reload re-parse produces identical mastery, revision dates, and Coach state', () => {
    const sls = makeBaseSlsData();
    const planSnapshot = JSON.stringify(basePlan);
    const run1 = resolveSmartCoachRecommendation({
      plan: basePlan, dashboardData: baseDashboardData, slsData: sls, planReady: true, loading: false, todaySessions: basePlan.sessions as any, isPro: false,
    });
    const reloaded = JSON.parse(JSON.stringify(sls)) as SlsDashboardData;
    const run2 = resolveSmartCoachRecommendation({
      plan: basePlan, dashboardData: baseDashboardData, slsData: reloaded, planReady: true, loading: false, todaySessions: basePlan.sessions as any, isPro: false,
    });
    expect(JSON.stringify(basePlan)).toBe(planSnapshot);
    expect(run2.recentSummary).toBe(run1.recentSummary);
    expect(run2.recentDeltaSummary).toBe(run1.recentDeltaSummary);
    expect(run2.recentRecoveryNote).toBe(run1.recentRecoveryNote);
    expect(getReviews(reloaded).reviews).toEqual(getReviews(sls).reviews);
  });

  test('TEST 18: Stale async guard prevents another chapter summary/recommendation from leaking into QuizResultsScreen', () => {
    const res = resolveQuizGuidanceState({
      lessonId: 'chem_basic_concepts',
      lessonTitle: 'Some Basic Concepts of Chemistry',
      correctCount: 18,
      totalQuestions: 18,
      wrongOrSkippedCount: 0,
      latestAccuracy: 100,
      slsRec: {
        actionType: 'PRACTICE_TOPIC',
        chapterId: 'math_sets',
        chapterTitle: 'Sets, Relations and Functions',
        topicId: 'cartesian-product-elements',
        topicTitle: 'Cartesian products',
        urgency: 'high',
        evidence: { accuracy: 33 },
      },
      chapterContext: {
        chapterId: 'math_sets',
        masteryScore: 91,
        masteryLabel: 'Mastered',
        cumulativeChapterAccuracy: 94.44,
        attempts: 3,
      } as any,
      isPro: false,
    });
    expect(res.body).not.toContain('Cartesian');
    expect(res.body).not.toContain('91/100');
    expect(res.nextRevisionNote).toBeNull();
  });

  test('TEST 20 (Frontend parity): Canonical mastery fallback & backend match across Dashboard, Topics, and Revision', () => {
    const slsCanon = makeBaseSlsData({ useBackendCanon: true });
    const slsFallback = makeBaseSlsData({ useBackendCanon: false });

    const chemCanon = resolveCanonicalMastery(slsCanon.mastery!.mastery[0], slsCanon.revision!.revisionQueue[0]);
    const chemFallback = resolveCanonicalMastery(slsFallback.mastery!.mastery[0], slsFallback.revision!.revisionQueue[0]);
    expect(chemCanon.masteryScore).toBe(81);
    expect(chemCanon.masteryLabel).toBe('Strong');
    expect(chemFallback.masteryLabel).toBe('Strong');
    expect(chemFallback.explanation).toBe(chemCanon.explanation);
    expect(chemCanon.nextRevisionLabel).toContain('24 Dec');

    const mathCanon = resolveCanonicalMastery(slsCanon.mastery!.mastery[1], slsCanon.revision!.revisionQueue[1]);
    const mathFallback = resolveCanonicalMastery(slsFallback.mastery!.mastery[1], slsFallback.revision!.revisionQueue[1]);
    expect(mathCanon.masteryScore).toBe(91);
    expect(mathCanon.masteryLabel).toBe('Strong');
    expect(mathFallback.explanation).toBe(mathCanon.explanation);

    const weakCollections = getWeakAreaCollections(slsCanon);
    expect(weakCollections.active.length).toBe(0);
    expect(weakCollections.resolved.length).toBe(4);
    expect(weakCollections.resolved.some(r => r.accuracy === 33)).toBe(true);
    expect(weakCollections.resolved.some(r => r.accuracy === 67)).toBe(true);
  });
});
