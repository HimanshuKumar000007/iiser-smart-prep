import { describe, expect, test } from 'bun:test';
import { formatPlainMathProse } from '../src/components/smart-lessons/shared/quizMathFormatter';
import { resolveQuizGuidanceState } from '../src/components/smart-lessons/QuizResultsScreen';
import { ChapterQuizActiveTimer } from '../src/components/smart-lessons/chapterQuizTimer';
import { classifyChapterQuizTiming, formatScopedAccuracyLabel } from '../src/types/metrics';
import { resolveNextStudyAction } from '../src/components/dashboard/learningState';
import { getConceptsToRevisit, getPriorities } from '../src/components/dashboard/insightData';
import { resolveSmartCoachRecommendation } from '../src/components/dashboard/learningState';
import { parsePerformance } from '../src/components/dashboard/performanceData';
import { buildWeek, scheduleWeek, reconcileWeekProgress } from '../src/components/dashboard/aiPathGenerator';
import type { SlsDashboardData } from '../src/types/sls';
import type { DashboardData } from '../src/hooks/useDashboardData';
import type { StudentActionPlan } from '../src/hooks/useStudentActionPlan';

describe('Phase 4.3 — Learning Intelligence, Recommendations, Timing & Math Formatting', () => {
  test('A-G. QuizResultsScreen Scenarios A-G: clean 18/18 never shows Chapter accuracy: 33% or false blame', () => {
    // Scenario A: First attempt 100%
    const scenA = resolveQuizGuidanceState({
      lessonId: 'math_sets',
      lessonTitle: 'Sets, Relations and Functions',
      correctCount: 18,
      totalQuestions: 18,
      wrongOrSkippedCount: 0,
      latestAccuracy: 100,
      slsRec: null,
      chapterContext: {
        chapterId: 'math_sets',
        attempts: 1,
        totalCorrect: 18,
        totalQuestions: 18,
        latestAttemptAccuracy: 100,
        cumulativeChapterAccuracy: 100,
      },
    });
    expect(scenA.mode).toBe('CLEAN_PLAN_FIRST');
    expect(scenA.headline).toContain('Excellent first attempt! — 18/18');
    expect(scenA.primaryCtaLabel).toBe('View My Path');
    expect(scenA.secondaryCtaLabel).toBe('Review Answers');

    // Scenario B + F: 18/18 repeat attempt when backend still emits historical PRACTICE_TOPIC (33%)
    const scenBF = resolveQuizGuidanceState({
      lessonId: 'math_sets',
      lessonTitle: 'Sets, Relations and Functions',
      correctCount: 18,
      totalQuestions: 18,
      wrongOrSkippedCount: 0,
      latestAccuracy: 100,
      slsRec: {
        actionType: 'PRACTICE_TOPIC',
        chapterId: 'math_sets',
        chapterTitle: 'Sets, Relations and Functions',
        topicId: 'cartesian-product-elements',
        topicTitle: 'Cartesian products and subset counting',
        accuracyScope: 'TOPIC',
        historicalOnly: true,
        resolvedInLatestAttempt: true,
        urgency: 'low',
        chapterSummary: {
          chapterId: 'math_sets',
          attempts: 3,
          totalCorrect: 51,
          totalQuestions: 54,
          latestAttemptAccuracy: 100,
          cumulativeChapterAccuracy: 94.44,
        },
        evidence: { accuracy: 33.33, questionCount: 3 },
      },
      chapterContext: null,
      topicStats: [{ topicId: 'cartesian-product-elements', wrong: 0, skipped: 0 }],
    });
    expect(scenBF.mode).toBe('CLEAN_PLAN_FIRST');
    expect(scenBF.body).toContain('Your cumulative chapter accuracy is 94% across 3 attempts.');
    expect(scenBF.historicalNote).toContain('Cumulative topic accuracy (Cartesian products and subset counting): 33%');
    expect(scenBF.historicalNote).toContain('You got this concept right today. Revisit it later to strengthen retention.');
    expect(scenBF.historicalNote).not.toContain('Chapter accuracy: 33%');

    // Scenario C: Partial score (17/18) with topic still wrong today
    const scenC = resolveQuizGuidanceState({
      lessonId: 'math_sets',
      lessonTitle: 'Sets, Relations and Functions',
      correctCount: 17,
      totalQuestions: 18,
      wrongOrSkippedCount: 1,
      latestAccuracy: 94.44,
      slsRec: {
        actionType: 'PRACTICE_TOPIC',
        chapterId: 'math_sets',
        chapterTitle: 'Sets, Relations and Functions',
        topicId: 'function-injective-surjective',
        topicTitle: 'One-to-one and onto functions',
        accuracyScope: 'TOPIC',
        historicalOnly: false,
        resolvedInLatestAttempt: false,
        urgency: 'moderate',
        evidence: { accuracy: 50, questionCount: 2 },
      },
      chapterContext: null,
      topicStats: [{ topicId: 'function-injective-surjective', wrong: 1, skipped: 0 }],
    });
    expect(scenC.mode).toBe('SLS_RECOMMENDATION');
    expect(scenC.scopedLabel).toBe('Cumulative topic accuracy (One-to-one and onto functions): ');
    expect(scenC.body).toContain('You missed 1 question in One-to-one and onto functions');

    // Scenario G: SLS unavailable fallback never fabricates chapter history or Slow speed
    const scenG = resolveQuizGuidanceState({
      lessonId: 'math_sets',
      lessonTitle: 'Sets, Relations and Functions',
      correctCount: 12,
      totalQuestions: 18,
      wrongOrSkippedCount: 6,
      latestAccuracy: 66.67,
      slsRec: null,
      chapterContext: null,
      slsUnavailable: true,
    });
    expect(scenG.mode).toBe('FALLBACK');
    expect(scenG.slsUnavailable).toBe(true);
    expect(scenG.body).toContain('12/18 (67%)');
  });

  test('formatScopedAccuracyLabel never mixes topic, difficulty, or chapter accuracy', () => {
    expect(formatScopedAccuracyLabel({
      scope: 'TOPIC',
      topicTitle: 'Cartesian products and subset counting',
      cumulative: true,
    })).toBe('Cumulative topic accuracy (Cartesian products and subset counting): ');
    expect(formatScopedAccuracyLabel({
      scope: 'CHAPTER',
      currentLessonId: 'math_sets',
      targetChapterId: 'math_sets',
      cumulative: true,
    })).toBe('Cumulative chapter accuracy: ');
  });

  test('Active quiz timer excludes hidden-tab background & manual pauses cleanly', () => {
    const t0 = 1_000_000;
    const timer = new ChapterQuizActiveTimer(3, t0, false);
    timer.startQuestion(0, t0);
    // 10s active on Q1
    timer.setVisibility(true, t0 + 10_000);
    // 30 minutes (1800s) tab hidden in background -> must be excluded
    timer.setVisibility(false, t0 + 1_810_000);
    // 15s more active on Q1 -> advance to Q2
    timer.startQuestion(1, t0 + 1_825_000);
    // Pause manually for 60s
    timer.setManualPause(true, t0 + 1_835_000);
    timer.setManualPause(false, t0 + 1_895_000);
    // 10s on Q2 + 20s on Q3
    timer.startQuestion(2, t0 + 1_905_000);
    const { snapshot, reliabilityReport } = timer.finalize(t0 + 1_925_000, 180);

    expect(snapshot.questionTimesSeconds).toEqual([25, 20, 20]);
    expect(snapshot.activeTimeSeconds).toBe(65);
    expect(snapshot.excludedHiddenSeconds).toBe(1800);
    expect(snapshot.excludedPausedSeconds).toBe(60);
    expect(snapshot.excludedBackgroundSeconds).toBe(1860);
    expect(reliabilityReport.reliability).toBe('ACTIVE_WITH_EXCLUSIONS');
    expect(reliabilityReport.shouldEvaluateSpeedLabel).toBe(true);

    // Heartbeat jump detector when computer sleeps
    const sleepTimer = new ChapterQuizActiveTimer(1, 2_000_000, false);
    sleepTimer.startQuestion(0, 2_000_000);
    sleepTimer.heartbeat(2_002_000);
    sleepTimer.heartbeat(3_802_000); // 30-min OS sleep without visibilitychange
    const sleepRes = sleepTimer.finalize(3_805_000, 90);
    expect(sleepRes.snapshot.activeTimeSeconds).toBeLessThan(20);
    expect(sleepRes.reliabilityReport.excludedBackgroundSeconds).toBeGreaterThan(1700);
  });

  test('Math notation formatter converts R₁ U R₂, R₁ n R₂, R₁ o R₂ without corrupting science terms or prose', () => {
    expect(formatPlainMathProse('R₁ U R₂')).toBe('R₁ ∪ R₂');
    expect(formatPlainMathProse('R₁ n R₂')).toBe('R₁ ∩ R₂');
    expect(formatPlainMathProse('R₁ o R₂')).toBe('R₁ ∘ R₂');
    expect(formatPlainMathProse('R₁ - R₂')).toBe('R₁ - R₂');
    expect(formatPlainMathProse('less than n (A U B) and 9.8 m/s²')).toBe('less than n (A ∪ B) and 9.8 m/s²');
    expect(formatPlainMathProse('1.0 g CaCO3 and H2O potential energy U of a system')).toBe(
      '1.0 g CaCO3 and H2O potential energy U of a system'
    );
  });

  test('My Path completed lesson shows Review lesson, and resolveNextStudyAction replaces generic "Your next scheduled lesson"', () => {
    const rec = resolveNextStudyAction({
      plan: null,
      planReady: true,
      loading: false,
      isPro: true,
      todaySessions: [{
        title: 'Some Basic Concepts of Chemistry',
        route: '/smart-lessons/chem_basic_concepts',
        kind: 'Lesson',
        subject: 'Chemistry',
        chapterId: 'chem_basic_concepts',
        minutes: 45,
        done: false,
      }],
    });
    expect(rec.heading).toBe('Start Some Basic Concepts of Chemistry');
    expect(rec.heading).not.toBe('Your next scheduled lesson');
    expect(rec.reason).toContain('Chemistry');

    const date = new Date(2026, 11, 21, 12);
    const rawWeek = [[{
      key: 's1',
      title: 'Sets, Relations and Functions',
      route: '/smart-lessons/math_sets',
      kind: 'Lesson',
      subject: 'Mathematics',
      chapter: 'math_sets',
      activityType: 'LEARN' as const,
      activityLabel: 'Learn',
      action: 'Start lesson',
      objective: '',
      minutes: 45,
      time: '07:00 AM',
      date: '2026-12-21',
      done: false,
      markedDone: false,
      verifiedDone: false,
      locked: false,
      destinationLocked: false,
      steps: [],
      completionStatus: 'pending' as const,
      isFuture: false,
      earlyLearned: false,
    }]];
    const reconciled = reconcileWeekProgress(rawWeek as any, [date], {
      completedLessons: ['lesson_math_sets'],
      quizzedChapters: ['math_sets'],
      todayIstKey: '2026-12-21',
    });
    expect(reconciled[0][0].done).toBe(true);
    expect(reconciled[0][0].action).toBe('Review lesson');
  });

  test('getConceptsToRevisit labels clean-latest historical misses distinctly from active unresolved misses', () => {
    const sls: SlsDashboardData = {
      analytics: {
        success: true,
        hasData: true,
        analytics: {
          overall: {
            totalAttempts: 3, uniqueChaptersAttempted: 1, totalQuestionsAttempted: 54,
            totalCorrect: 51, totalWrong: 3, totalUnanswered: 0, overallAccuracy: 94.44,
            totalActiveTimeSeconds: 300, averageTimePerQuestion: 5.5,
          },
          subjects: [],
          chapters: [],
          topics: [{
            chapterId: 'math_sets', topicId: 'cartesian-product-elements', attempts: 3,
            correct: 1, wrong: 2, unanswered: 0, accuracy: 33.33,
            latestAttemptTotal: 1, latestAttemptCorrect: 1, latestAttemptWrong: 0,
            latestAttemptAccuracy: 100, resolvedInLatestAttempt: true,
            totalTimeSeconds: 30, averageTimeSeconds: 10, averageEstimatedTimeSeconds: 90, speedRatio: 0.11,
          }],
          difficulties: [],
          speed: { overallAverageActualTimeSeconds: 5.5, overallAverageEstimatedTimeSeconds: 90, overallSpeedRatio: 0.1, fasterThanExpectedCount: 54, nearExpectedCount: 0, slowerThanExpectedCount: 0 },
          recentAttempts: [{ attemptId: 'att-3', chapterId: 'math_sets', subject: 'Mathematics', totalQuestions: 18, correct: 18, wrong: 0, unanswered: 0, accuracy: 100, totalTimeSeconds: 100, averageTimeSeconds: 5.5, completedAt: '2026-12-21T11:00:00Z' }],
        },
      },
      weaknesses: {
        success: true,
        hasData: true,
        weaknessAnalysis: {
          summary: { totalWeakTopics: 0, totalWeakChapters: 0, criticalWeaknessCount: 0, highWeaknessCount: 0, moderateWeaknessCount: 0, mildWeaknessCount: 0, strongestWeaknessScore: 0 },
          weakTopics: [],
          weakChapters: [],
          conceptsToRevisit: [],
        },
      },
      recommendations: { success: true, hasData: false, recommendations: [], summary: { totalRecommendations: 0, immediateCount: 0, topActionType: null, topPriorityScore: 0 } },
      mastery: { success: true, hasData: true, mastery: [], summary: { totalChapters: 78, newCount: 77, learningCount: 0, weakCount: 0, improvingCount: 0, strongCount: 1, masteredCount: 0, averageMasteryScore: 91 } },
      revision: { success: true, hasData: false, revisionQueue: [], summary: { totalItems: 0, dueNowCount: 0, upcomingCount: 0, weakReviewCount: 0, masteryMaintenanceCount: 0, topPriorityScore: 0 } },
    };

    const items = getConceptsToRevisit(sls);
    expect(items.length).toBe(1);
    expect(items[0].historicalOnly).toBe(true);
    expect(items[0].title).toBe('Cartesian products and subset counting');
  });

  test('parsePerformance preserves strongTopics and weakConcepts with integer or decimal percentage accuracy', () => {
    const parsed = parsePerformance({
      success: true,
      overview: {
        questionsSolved: 18,
        studyStreak: 1,
        mocksCompleted: 0,
        chapterQuizzesCompleted: 2,
        quizAccuracy: 92,
        readinessState: 'LIMITED_ASSESSMENT_EVIDENCE',
      },
      readiness: {
        current: 2,
        target: 85,
        evidenceLevel: 'BUILDING_EVIDENCE',
        state: 'LIMITED_ASSESSMENT_EVIDENCE',
        isEstimateAvailable: false,
        isProvisional: false,
        assessedSubjectsCount: 1,
        quizAccuracy: 92,
      },
      sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available' },
      subjectPerformance: [{ name: 'Mathematics', score: 92, status: 'STRONG' }],
      weakTopics: [],
      weakConcepts: [{ chapterId: 'math_sets', topic: 'Cartesian products', accuracy: '33.33%', missedCount: 2 }],
      strongTopics: [{ topic: 'Sets, Relations and Functions', accuracy: '94.44%' }],
    });
    expect(parsed.strong).toEqual([{ topic: 'Sets, Relations and Functions', accuracy: '94%' }]);
    expect(parsed.weakConcepts).toEqual([{ chapterId: 'math_sets', topic: 'Cartesian products', accuracy: '33%', missedCount: 2 }]);
  });

  test('Phase 4.3.1 Smart Coach celebrates 18/18, matches scheduled 75-minute Chemistry Chapter Quiz CTA, and My Path avoids false remedial alerts', () => {
    const coach = resolveSmartCoachRecommendation({
      plan: { success: true, hasData: true, primaryAction: null, secondaryActions: [], dailyMissions: [], summary: { evidenceLevel: 'LIMITED', activePriorities: 0, criticalActions: 0 }, sources: {}, generatedAt: '' } as unknown as StudentActionPlan,
      dashboardData: {
        name: 'Aarav', completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1, total_attempts: 0,
      } as unknown as DashboardData,
      slsData: {
        analytics: {
          success: true,
          hasData: true,
          analytics: {
            overall: { totalAttempts: 3, uniqueChaptersAttempted: 1, totalQuestionsAttempted: 54, totalCorrect: 53, totalWrong: 1, totalUnanswered: 0, overallAccuracy: 98.15, totalActiveTimeSeconds: 500, averageTimePerQuestion: 9 },
            subjects: [],
            chapters: [],
            topics: [{
              chapterId: 'math_sets', topicId: 'cartesian-product-elements', attempts: 3, correct: 3, wrong: 0, unanswered: 0,
              accuracy: 100, resolvedInLatestAttempt: true, latestAttemptAccuracy: 100,
              totalTimeSeconds: 45, averageTimeSeconds: 15, averageEstimatedTimeSeconds: 90, speedRatio: 0.17,
            }],
            difficulties: [],
            speed: { overallAverageActualTimeSeconds: 9, overallAverageEstimatedTimeSeconds: 90, overallSpeedRatio: 0.1, fasterThanExpectedCount: 54, nearExpectedCount: 0, slowerThanExpectedCount: 0 },
            recentAttempts: [{
              attemptId: 'att-3', chapterId: 'math_sets', subject: 'Mathematics',
              totalQuestions: 18, correct: 18, wrong: 0, unanswered: 0, accuracy: 100,
              totalTimeSeconds: 300, averageTimeSeconds: 16, completedAt: '2026-12-21T10:00:00Z',
            }],
          },
        },
        weaknesses: {
          success: true,
          hasData: true,
          weaknessAnalysis: {
            summary: { totalWeakTopics: 0, totalWeakChapters: 0, criticalWeaknessCount: 0, highWeaknessCount: 0, moderateWeaknessCount: 0, mildWeaknessCount: 0, strongestWeaknessScore: 0 },
            weakTopics: [{
              chapterId: 'math_sets', topicId: 'cartesian-product-elements', topicTitle: 'Cartesian products and subset counting',
              accuracy: 33.33, speedRatio: 0.2, weaknessScore: 60, severity: 'high', evidenceLevel: 'low',
              reasons: ['LOW_ACCURACY'], questionCount: 3, historicalOnly: true, resolvedInLatestAttempt: true,
            }],
            weakChapters: [],
          },
        },
        recommendations: null,
        mastery: {
          success: true,
          hasData: true,
          mastery: [{
            chapterId: 'math_sets', chapterTitle: 'Sets, Relations and Functions', subject: 'Mathematics',
            state: 'STRONG', masteryLevel: 'STRONG', masteryLabel: 'Strong', masteryScore: 91,
            attemptCount: 3, weightedAccuracy: 94.44, latestAttemptAccuracy: 100, bestAttemptAccuracy: 100,
            firstAttemptAccuracy: 88.89, trend: 'improving', evidenceLevel: 'high', blockingWeaknesses: [],
          }],
          summary: { totalChapters: 78, newCount: 77, learningCount: 0, weakCount: 0, improvingCount: 0, strongCount: 1, masteredCount: 0, averageMasteryScore: 91 },
        },
        revision: null,
      },
      started: true,
      planReady: true,
      loading: false,
      isPro: true,
      todaySessions: [{
        key: 'chem-q1',
        title: 'Some Basic Concepts of Chemistry',
        route: '/smart-lessons/chem_basic_concepts::quiz',
        kind: 'Quiz',
        activityType: 'CHAPTER_QUIZ',
        subject: 'Chemistry',
        chapter: 'chem_basic_concepts',
        minutes: 75,
        done: false,
      }],
    });

    expect(coach.recentSummary).toBe(
      'Excellent work on Sets, Relations and Functions — you scored 18/18 (100%) in your latest chapter quiz.'
    );
    expect(coach.primary.heading).toBe('Up next: Some Basic Concepts of Chemistry');
    expect(coach.primary.ctaLabel).toBe('Start Chemistry Quiz');
    expect(coach.primary.reason).toBe('Your next scheduled activity is a 75-minute Chemistry chapter quiz.');

    // Verify historicalOnly flag is attached by getPriorities so My Path excludes clean 100% chapters from remedial alarms
    const priorities = getPriorities({
      analytics: null,
      weaknesses: {
        success: true,
        hasData: true,
        weaknessAnalysis: {
          summary: { totalWeakTopics: 1, totalWeakChapters: 0, criticalWeaknessCount: 0, highWeaknessCount: 1, moderateWeaknessCount: 0, mildWeaknessCount: 0, strongestWeaknessScore: 60 },
          weakTopics: [{
            chapterId: 'math_sets', topicId: 'cartesian-product-elements', topicTitle: 'Cartesian products and subset counting',
            accuracy: 33.33, speedRatio: 0.2, weaknessScore: 60, severity: 'high', evidenceLevel: 'low',
            reasons: ['LOW_ACCURACY'], questionCount: 3, historicalOnly: true, resolvedInLatestAttempt: true,
          }],
          weakChapters: [],
        },
      },
      recommendations: null,
      mastery: null,
      revision: null,
    });
    expect(priorities.entries[0].historicalOnly).toBe(true);
    expect(priorities.entries[0].priority).toBe('Resolved recently');
  });
});
