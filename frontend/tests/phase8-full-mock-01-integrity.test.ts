import { describe, expect, test } from 'bun:test';
import { getWeakAreaCollections, parseHistory } from '../src/components/dashboard/insightData';
import { resolveSmartCoachRecommendation } from '../src/components/dashboard/learningState';
import { parsePerformance, readinessTarget } from '../src/components/dashboard/performanceData';
import type { SlsDashboardData } from '../src/types/sls';
import type { DashboardData } from '../src/hooks/useDashboardData';
import type { StudentActionPlan } from '../src/hooks/useStudentActionPlan';

function buildControlledPhase8SlsData(): SlsDashboardData {
  // 9 chapter quizzes, 4 active misses, 4 recovered misses, + 36 Full Mock skipped topics (incl. 9 Biology + Q45 math_algebra)
  return {
    analytics: {
      success: true,
      hasData: true,
      analytics: {
        overall: {
          totalAttempts: 9,
          uniqueChaptersAttempted: 4,
          distinctQuestionsAttempted: 72,
          totalQuestionsAttempted: 162,
          totalCorrect: 151,
          totalWrong: 11,
          totalUnanswered: 0,
          overallAccuracy: 93.21,
          totalActiveTimeSeconds: 2700,
          averageTimePerQuestion: 16.67,
        },
        subjects: [
          { subject: 'Mathematics', attempts: 3, accuracy: 94.44, averageTimeSeconds: 18 },
          { subject: 'Chemistry', attempts: 3, accuracy: 96.3, averageTimeSeconds: 15 },
          { subject: 'Physics', attempts: 1, accuracy: 88.89, averageTimeSeconds: 20 },
          { subject: 'Biology', attempts: 2, accuracy: 88.89, averageTimeSeconds: 14 },
        ],
        chapters: [
          { chapterId: 'math_sets', subject: 'Mathematics', attempts: 3, totalQuestions: 54, correct: 51, wrong: 3, unanswered: 0, accuracy: 94.44, averageTimeSeconds: 18, firstAttemptAccuracy: 88.89, latestAttemptAccuracy: 100, bestAttemptAccuracy: 100, improvementPercentagePoints: 11.11, lastAttemptedAt: '2026-12-22T09:00:00Z' },
          { chapterId: 'chem_basic_concepts', subject: 'Chemistry', attempts: 3, totalQuestions: 54, correct: 52, wrong: 2, unanswered: 0, accuracy: 96.3, averageTimeSeconds: 15, firstAttemptAccuracy: 100, latestAttemptAccuracy: 100, bestAttemptAccuracy: 100, improvementPercentagePoints: 0, lastAttemptedAt: '2026-12-22T08:00:00Z' },
          { chapterId: 'phy_units', subject: 'Physics', attempts: 1, totalQuestions: 18, correct: 16, wrong: 2, unanswered: 0, accuracy: 88.89, averageTimeSeconds: 20, firstAttemptAccuracy: 88.89, latestAttemptAccuracy: 88.89, bestAttemptAccuracy: 88.89, improvementPercentagePoints: 0, lastAttemptedAt: '2026-12-23T08:00:00Z' },
          { chapterId: 'bio_diversity', subject: 'Biology', attempts: 2, totalQuestions: 36, correct: 32, wrong: 4, unanswered: 0, accuracy: 88.89, averageTimeSeconds: 14, firstAttemptAccuracy: 88.89, latestAttemptAccuracy: 88.89, bestAttemptAccuracy: 88.89, improvementPercentagePoints: 0, lastAttemptedAt: '2026-12-25T08:00:00Z' },
        ],
        topics: [
          // 4 Active chapter quiz mistakes
          { chapterId: 'phy_units', topicId: 'counting-significant-figures', attempts: 1, correct: 0, wrong: 1, unanswered: 0, accuracy: 0, latestOutcome: 'incorrect', resolvedInLatestAttempt: false, totalTimeSeconds: 20, averageTimeSeconds: 20, averageEstimatedTimeSeconds: 60, speedRatio: 0.33 },
          { chapterId: 'phy_units', topicId: 'error-propagation-quotient', attempts: 1, correct: 0, wrong: 1, unanswered: 0, accuracy: 0, latestOutcome: 'incorrect', resolvedInLatestAttempt: false, totalTimeSeconds: 20, averageTimeSeconds: 20, averageEstimatedTimeSeconds: 60, speedRatio: 0.33 },
          { chapterId: 'bio_diversity', topicId: 'lichen-pollution-indicator', attempts: 2, correct: 1, wrong: 1, unanswered: 0, accuracy: 50, latestOutcome: 'incorrect', resolvedInLatestAttempt: false, totalTimeSeconds: 30, averageTimeSeconds: 15, averageEstimatedTimeSeconds: 60, speedRatio: 0.25 },
          { chapterId: 'bio_diversity', topicId: 'fungi-dikaryophase-basidio', attempts: 2, correct: 0, wrong: 2, unanswered: 0, accuracy: 0, latestOutcome: 'incorrect', resolvedInLatestAttempt: false, totalTimeSeconds: 30, averageTimeSeconds: 15, averageEstimatedTimeSeconds: 60, speedRatio: 0.25 },
          // 4 Recently recovered mistakes
          { chapterId: 'math_sets', topicId: 'cartesian-product-elements', attempts: 2, correct: 1, wrong: 1, unanswered: 0, accuracy: 50, latestOutcome: 'correct', resolvedInLatestAttempt: true, totalTimeSeconds: 30, averageTimeSeconds: 15, averageEstimatedTimeSeconds: 60, speedRatio: 0.25 },
          { chapterId: 'math_sets', topicId: 'function-injective-surjective', attempts: 2, correct: 1, wrong: 1, unanswered: 0, accuracy: 50, latestOutcome: 'correct', resolvedInLatestAttempt: true, totalTimeSeconds: 30, averageTimeSeconds: 15, averageEstimatedTimeSeconds: 60, speedRatio: 0.25 },
          { chapterId: 'chem_basic_concepts', topicId: 'limiting-reagent-moles', attempts: 2, correct: 1, wrong: 1, unanswered: 0, accuracy: 50, latestOutcome: 'correct', resolvedInLatestAttempt: true, totalTimeSeconds: 30, averageTimeSeconds: 15, averageEstimatedTimeSeconds: 60, speedRatio: 0.25 },
          { chapterId: 'chem_basic_concepts', topicId: 'gravimetric-carbonate-mix', attempts: 2, correct: 1, wrong: 1, unanswered: 0, accuracy: 50, latestOutcome: 'correct', resolvedInLatestAttempt: true, totalTimeSeconds: 30, averageTimeSeconds: 15, averageEstimatedTimeSeconds: 60, speedRatio: 0.25 },
          // Purely skipped mock questions (including 9 skipped Biology + Q45 legacy math_algebra)
          { chapterId: 'bio_genetics', topicId: 'hardy-weinberg-equilibrium-calculation', attempts: 1, correct: 0, wrong: 0, unanswered: 1, isSkippedOnly: true, accuracy: null, latestOutcome: 'unanswered', resolvedInLatestAttempt: false, totalTimeSeconds: 0, averageTimeSeconds: 0, averageEstimatedTimeSeconds: 120, speedRatio: 0 },
          { chapterId: 'bio_human_physio', topicId: 'nephron-structure-bowmans-capsule', attempts: 1, correct: 0, wrong: 0, unanswered: 1, isSkippedOnly: true, accuracy: null, latestOutcome: 'unanswered', resolvedInLatestAttempt: false, totalTimeSeconds: 0, averageTimeSeconds: 0, averageEstimatedTimeSeconds: 120, speedRatio: 0 },
          { chapterId: 'math_algebra', topicId: 'quadratic-equations', attempts: 1, correct: 0, wrong: 0, unanswered: 1, isSkippedOnly: true, accuracy: null, latestOutcome: 'unanswered', resolvedInLatestAttempt: false, totalTimeSeconds: 0, averageTimeSeconds: 0, averageEstimatedTimeSeconds: 120, speedRatio: 0 },
        ],
        difficulties: [],
        speed: { overallAverageActualTimeSeconds: 16, overallAverageEstimatedTimeSeconds: 60, overallSpeedRatio: 0.27, fasterThanExpectedCount: 8, nearExpectedCount: 0, slowerThanExpectedCount: 0 },
        recentAttempts: [
          { attemptId: 'qz-b2', chapterId: 'bio_diversity', subject: 'Biology', totalQuestions: 18, correct: 16, wrong: 2, unanswered: 0, accuracy: 88.89, totalTimeSeconds: 300, averageTimeSeconds: 17, completedAt: '2026-12-25T08:00:00Z' },
        ],
      },
    },
    weaknesses: {
      success: true,
      hasData: true,
      weaknessAnalysis: {
        summary: {
          totalWeakTopics: 0,
          totalWeakChapters: 0,
          criticalWeaknessCount: 0,
          highWeaknessCount: 0,
          moderateWeaknessCount: 0,
          mildWeaknessCount: 0,
          strongestWeaknessScore: 0,
          totalSkippedTopics: 3,
          activeWeaknessCount: 4,
        },
        weakTopics: [],
        weakChapters: [],
        conceptsToRevisit: [
          { chapterId: 'phy_units', topicId: 'counting-significant-figures', accuracy: 0, speedRatio: 0.33, weaknessScore: 80, severity: 'critical', evidenceLevel: 'low', reasons: ['LOW_ACCURACY'], wrong: 1, incorrectCount: 1, skippedCount: 0, questionCount: 1, latestOutcome: 'incorrect', historicalOnly: false },
          { chapterId: 'phy_units', topicId: 'error-propagation-quotient', accuracy: 0, speedRatio: 0.33, weaknessScore: 80, severity: 'critical', evidenceLevel: 'low', reasons: ['LOW_ACCURACY'], wrong: 1, incorrectCount: 1, skippedCount: 0, questionCount: 1, latestOutcome: 'incorrect', historicalOnly: false },
          { chapterId: 'bio_diversity', topicId: 'lichen-pollution-indicator', accuracy: 50, speedRatio: 0.25, weaknessScore: 60, severity: 'high', evidenceLevel: 'low', reasons: ['LOW_ACCURACY'], wrong: 1, incorrectCount: 1, skippedCount: 0, questionCount: 2, latestOutcome: 'incorrect', historicalOnly: false },
          { chapterId: 'bio_diversity', topicId: 'fungi-dikaryophase-basidio', accuracy: 0, speedRatio: 0.25, weaknessScore: 85, severity: 'critical', evidenceLevel: 'low', reasons: ['LOW_ACCURACY'], wrong: 2, incorrectCount: 2, skippedCount: 0, questionCount: 2, latestOutcome: 'incorrect', historicalOnly: false },
          // Even if an upstream cached skipped record accidentally carried latestOutcome: 'unanswered' and accuracy: 0, frontend MUST drop it!
          { chapterId: 'bio_genetics', topicId: 'hardy-weinberg-equilibrium-calculation', accuracy: 0, speedRatio: 0, weaknessScore: 0, severity: 'critical', evidenceLevel: 'low', reasons: [], wrong: 0, incorrectCount: 0, skippedCount: 1, questionCount: 1, latestOutcome: 'unanswered', isSkippedOnly: true, historicalOnly: false },
        ],
        skippedTopics: [
          { chapterId: 'bio_genetics', topicId: 'hardy-weinberg-equilibrium-calculation', skippedCount: 1, state: 'skipped', label: 'Skipped' },
          { chapterId: 'bio_human_physio', topicId: 'nephron-structure-bowmans-capsule', skippedCount: 1, state: 'skipped', label: 'Skipped' },
          { chapterId: 'math_complex', topicId: 'quadratic-equations-roots', skippedCount: 1, state: 'skipped', label: 'Skipped' },
        ],
      },
    },
    mastery: { success: true, hasData: true, mastery: [] },
    revision: { success: true, hasData: false, revisionQueue: [] },
  };
}

describe('Phase 8 — Frontend Weakness, Skip Exclusion, History & Provisional Readiness Parity', () => {
  test('1. Weak Areas & Smart Coach share exact active count (4), segregate skipped Biology gaps, normalize math_algebra, and preserve 4 resolved', () => {
    const sls = buildControlledPhase8SlsData();
    const collections = getWeakAreaCollections(sls);

    expect(collections.active.length).toBe(4);
    expect(collections.resolved.length).toBe(4);
    expect(collections.skipped.length).toBe(3);
    expect(collections.skipped.some(s => s.chapter === 'math_complex' && s.topicId === 'quadratic-equations-roots')).toBe(true);
    expect(collections.active.some(a => a.topicId === 'hardy-weinberg-equilibrium-calculation')).toBe(false);
    // Repeated mistakes (fungi-dikaryophase-basidio with 2 misses) sort ahead of single misses
    expect(collections.active[0].topicId).toBe('fungi-dikaryophase-basidio');

    const coach = resolveSmartCoachRecommendation({
      plan: { success: true, hasData: true, primaryAction: null, secondaryActions: [], dailyMissions: [], summary: { evidenceLevel: 'PROVISIONAL', activePriorities: 4, criticalActions: 0 }, sources: {}, generatedAt: '' } as unknown as StudentActionPlan,
      dashboardData: { completed_lessons: ['math_sets', 'chem_basic_concepts', 'phy_units', 'bio_diversity'], active_lessons: [], total_attempts: 1, accuracy: 75, total_study_time: 2700, quiz_attempts_count: 9, recent_mocks: [], streak_days: 3 } as unknown as DashboardData,
      slsData: sls,
      planReady: false,
      todaySessions: [],
      isPro: false,
    });
    const coachActive = (coach.recentMissedTopics || []).filter(c => !c.historicalOnly);
    expect(coachActive.length).toBe(collections.active.length);
  });

  test('2. parseHistory preserves +4/-1 marks and excludes SMART_LESSON rows; parsePerformance keeps 1 full mock provisional', () => {
    const parsedHist = parseHistory({
      success: true,
      history: [
        { id: 'les-1', mockId: 'lesson_phy_units', correct: 1, wrong: 0, skipped: 0, completedAt: '2026-12-20T08:00:00Z' },
        { id: 'm1', mockId: 'IAT_FULL_01', correct: 18, wrong: 6, skipped: 36, completedAt: '2026-12-26T06:25:00Z' },
      ],
    });
    expect(parsedHist.length).toBe(1);
    expect(parsedHist[0].marks).toBe(66);

    const perf = parsePerformance({
      success: true,
      overview: { questionsSolved: 96, studyStreak: 3, mocksCompleted: 1, chapterQuizzesCompleted: 9, readinessState: 'FIRST_FULL_MOCK' },
      readiness: {
        current: 31,
        target: 85,
        evidenceLevel: 'PROVISIONAL',
        confidenceLevel: 'PROVISIONAL',
        confidenceLabel: 'Provisional (1 full mock)',
        state: 'FIRST_FULL_MOCK',
        isEstimateAvailable: true,
        isProvisional: true,
        breakdown: { examMarksRate: 27.5, attemptedAccuracy: 75, questionCoverage: 40, subjectCoverage: 100 },
      },
      sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available' },
      subjectPerformance: [
        { name: 'Physics', score: 67, status: 'DEVELOPING' },
        { name: 'Chemistry', score: 83, status: 'STRONG' },
        { name: 'Mathematics', score: 50, status: 'DEVELOPING' },
        { name: 'Biology', score: 100, status: 'STRONG' },
      ],
      weakTopics: [],
      strongTopics: [],
    });
    expect(perf.isProvisional).toBe(true);
    expect(perf.early).toBe(true);
    expect(perf.breakdown?.examMarksRate).toBe(27.5);
    expect(perf.breakdown?.attemptedAccuracy).toBe(75);
    expect(perf.breakdown?.questionCoverage).toBe(40);
    expect(readinessTarget(perf)).toBe('Target 85% · Early estimate');
  });
});
