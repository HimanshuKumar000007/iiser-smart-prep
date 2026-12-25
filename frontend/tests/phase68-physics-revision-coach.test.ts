import { describe, expect, test } from 'bun:test';
import {
  resolveConceptNavigationTarget,
  buildConceptRevisionRoute,
  parseSmartLessonRoute,
  CONCEPT_NAVIGATION_REGISTRY,
} from '../src/data/conceptNavigationMap';
import { CONCEPTS as PHY_CH1_CONCEPTS } from '../src/components/smart-lessons/chapter1/chapter1Data';
import { resolveModuleCompletionSnapshot } from '../src/components/smart-lessons/shared/useModuleCompletion';
import {
  classifyTopicPerformance,
  summarizeQuizTopicsByEvidence,
} from '../src/data/topicClassification';
import {
  COMPLETION_LABELS,
  formatChapterQuizStatusBadge,
} from '../src/components/smart-lessons/shared/completionLabels';
import { getLessonContent } from '../src/data/lessonContent';
import { LESSONS_DATA } from '../src/data/lessons';
import {
  resolveSmartCoachRecommendation,
  resolveUnifiedStudyRecommendations,
} from '../src/components/dashboard/learningState';
import type { DashboardData } from '../src/hooks/useDashboardData';
import type { StudentActionPlan } from '../src/hooks/useStudentActionPlan';
import type { SlsDashboardData } from '../src/types/sls';

describe('Phase 6.8 — Concept-specific revision navigation across subjects', () => {
  test('Physics Ch1 failing topics map to their exact module & section anchor instead of Module 5', () => {
    const sigFigTarget = resolveConceptNavigationTarget({
      subject: 'Physics',
      chapterId: 'phy_units',
      topicId: 'significant-figures-counting',
    });
    expect(sigFigTarget.exactMatch).toBe(true);
    expect(sigFigTarget.moduleNumber).toBe(2);
    expect(sigFigTarget.anchorId).toBe('sf-sec-02');

    const errorProductTarget = resolveConceptNavigationTarget({
      subject: 'Physics',
      chapterId: 'phy_units',
      topicId: 'error-propagation-product',
    });
    expect(errorProductTarget.exactMatch).toBe(true);
    expect(errorProductTarget.moduleNumber).toBe(6);
    expect(errorProductTarget.anchorId).toBe('err-sec-05');

    const screwGaugeTarget = resolveConceptNavigationTarget({
      subject: 'Physics',
      chapterId: 'phy_units',
      topicId: 'screw-gauge-reading',
    });
    expect(screwGaugeTarget.exactMatch).toBe(true);
    expect(screwGaugeTarget.moduleNumber).toBe(7);
    expect(screwGaugeTarget.anchorId).toBe('inst-sec-04');
  });

  test('Every topic in Physics Ch1 quiz has an exact concept mapping', () => {
    const phyUnits = getLessonContent('phy_units');
    expect(phyUnits).toBeTruthy();
    const uniqueTopics = Array.from(new Set(phyUnits!.quizQuestions.map((q) => q.topicId)));
    for (const topicId of uniqueTopics) {
      const resolved = resolveConceptNavigationTarget({
        subject: 'Physics',
        chapterId: 'phy_units',
        topicId,
      });
      expect(resolved.exactMatch).toBe(true);
      expect(resolved.moduleNumber).not.toBeNull();
      expect(resolved.anchorId).toBeTruthy();
    }
  });

  test('Cross-subject mappings work for Chemistry, Mathematics, and Biology, with transparent fallback for unmapped topics', () => {
    const chemTarget = resolveConceptNavigationTarget({
      subject: 'Chemistry',
      chapterId: 'chem_basic_concepts',
      topicId: 'limiting-reagent',
    });
    expect(chemTarget.exactMatch).toBe(true);
    expect(chemTarget.moduleNumber).toBe(12);
    expect(chemTarget.anchorId).toBe('chem-mod12-sec-01');

    const mathTarget = resolveConceptNavigationTarget({
      subject: 'Mathematics',
      chapterId: 'math_sets',
      topicId: 'cartesian-product-elements',
    });
    expect(mathTarget.exactMatch).toBe(true);
    expect(mathTarget.moduleNumber).toBe(5);
    expect(mathTarget.anchorId).toBeTruthy();

    const bioChordate = resolveConceptNavigationTarget({
      subject: 'Biology',
      chapterId: 'bio_diversity',
      topicId: 'animal-chordates-notochord',
    });
    expect(bioChordate.exactMatch).toBe(true);
    expect(bioChordate.moduleNumber).toBe(18);
    expect(bioChordate.anchorId).toBe('chordate-hallmarks');

    const unknown = resolveConceptNavigationTarget({
      subject: 'Biology',
      chapterId: 'bio_ecology',
      topicId: 'unmapped-obscure-concept',
    });
    expect(unknown.exactMatch).toBe(false);
    expect(unknown.matchType).toBe('chapter_fallback');
    expect(unknown.moduleNumber).toBeNull();
    expect(unknown.fallbackNote).toContain('chapter');
  });

  test('buildConceptRevisionRoute & parseSmartLessonRoute preserve deep target metadata round-trip', () => {
    const route = buildConceptRevisionRoute({
      subject: 'Physics',
      chapterId: 'phy_units',
      topicId: 'error-propagation-product',
      questionId: 'phy_units-q12',
    });
    const parsed = parseSmartLessonRoute(route);
    expect(parsed.lessonId).toBe('phy_units');
    expect(parsed.startAtQuiz).toBe(false);
    expect(parsed.targetTopicId).toBe('error-propagation-product');
    expect(parsed.targetModule).toBe(6);
    expect(parsed.targetAnchorId).toBe('err-sec-05');
    expect(parsed.targetQuestionId).toBe('phy_units-q12');
    expect(CONCEPT_NAVIGATION_REGISTRY.length).toBeGreaterThan(20);
  });
});

describe('Phase 6.8 — Physics Ch1 Modules 6 & 7 and Existing-Student Migration', () => {
  test('Chapter 1 exports all 7 modules including Errors & Measuring Instruments', () => {
    expect(PHY_CH1_CONCEPTS).toHaveLength(7);
    expect(PHY_CH1_CONCEPTS[5].slug).toBe('measurement-errors-propagation');
    expect(PHY_CH1_CONCEPTS[6].slug).toBe('measuring-instruments-measurements');
  });

  test('Preserves legacy 5-module completion without revoking completed chapter while tracking Modules 6 & 7 separately', () => {
    const snap = resolveModuleCompletionSnapshot({
      totalModules: 7,
      legacyModuleCount: 5,
      isCompleted: true,
      localStates: null,
      serverIndices: null,
    });
    expect(snap.completedConcepts).toEqual([true, true, true, true, true, false, false]);
    expect(snap.completedCount).toBe(5);
    expect(snap.legacyPreserved).toBe(true);
    expect(snap.newModulesAvailable).toBe(true);
    expect(snap.pendingNewModules).toEqual([6, 7]);

    const afterMod6 = resolveModuleCompletionSnapshot({
      totalModules: 7,
      legacyModuleCount: 5,
      isCompleted: true,
      localStates: null,
      serverIndices: [0, 1, 2, 3, 4, 5],
    });
    expect(afterMod6.completedCount).toBe(6);
    expect(afterMod6.pendingNewModules).toEqual([7]);
    expect(afterMod6.allModulesCompleted).toBe(false);
  });
});

describe('Phase 6.8 — Physics Question Quality Audit (Q15 & Q17 + All phy_* Qs)', () => {
  test('phy_units-q15 unambiguously specifies 1 main scale division = 0.5 mm and answer 2.175 mm', () => {
    const q15 = getLessonContent('phy_units')!.quizQuestions.find((q) => q.id === 'phy_units-q15');
    expect(q15).toBeTruthy();
    expect(q15!.question).toContain('1 main scale division = 0.5 mm');
    expect(q15!.options[q15!.correctAnswerIndex]).toBe('2.175 mm');
  });

  test('phy_units-q17 unambiguously specifies uncertainty rounding rule for single defensible option', () => {
    const q17 = getLessonContent('phy_units')!.quizQuestions.find((q) => q.id === 'phy_units-q17');
    expect(q17).toBeTruthy();
    expect(q17!.question).toContain('3 significant figures');
    expect(q17!.question).toContain('2 decimal places');
    expect(q17!.options[q17!.correctAnswerIndex]).toBe('(3.07 ± 0.18) g/cm³');
  });

  test('All Physics chapter quiz questions have 4 non-blank distinct options and valid answer indices', () => {
    const phyLessons = LESSONS_DATA.filter((l) => l.subject === 'Physics');
    expect(phyLessons.length).toBeGreaterThan(0);
    for (const lesson of phyLessons) {
      const content = getLessonContent(lesson.id);
      if (!content) continue;
      for (const q of content.quizQuestions) {
        expect(q.options).toHaveLength(4);
        const normalized = q.options.map((o) => o.trim());
        expect(normalized.every((o) => o.length > 0)).toBe(true);
        expect(new Set(normalized).size).toBe(4);
        expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctAnswerIndex).toBeLessThan(4);
      }
    }
  });
});

describe('Phase 6.8 — Unified Study Plan vs Revision Recommendation Resolver', () => {
  test('Separates next scheduled session (Counting & Binomial) from due revision (Sets) and never lets stale global rec override study plan', () => {
    const dashboardData: DashboardData = {
      completed_lessons: ['math_sets', 'chem_basic_concepts', 'phy_units'],
      completed_lessons_count: 3,
      total_attempts: 0,
      accuracy: 0,
      streak_days: 3,
      quiz_attempts_count: 7,
      overall_assessed_accuracy: 94.44,
    };

    const slsData: SlsDashboardData = {
      analytics: {
        analytics: {
          overall: {
            totalAttempts: 7,
            uniqueChaptersAttempted: 3,
            totalQuestionsAttempted: 126,
            totalCorrect: 119,
            totalWrong: 7,
            totalUnanswered: 0,
            overallAccuracy: 94.44,
            totalActiveTimeSeconds: 1800,
            averageTimePerQuestion: 14,
          },
          subjects: [],
          chapters: [],
          topics: [],
          difficulties: [],
          speed: {
            overallAverageActualTimeSeconds: 14,
            overallAverageEstimatedTimeSeconds: 60,
            overallSpeedRatio: 0.25,
            fasterThanExpectedCount: 18,
            nearExpectedCount: 0,
            slowerThanExpectedCount: 0,
          },
          recentAttempts: [
            {
              attemptId: 'att-phy-1',
              chapterId: 'phy_units',
              subject: 'Physics',
              totalQuestions: 18,
              correct: 16,
              wrong: 2,
              unanswered: 0,
              accuracy: 88.89,
              totalTimeSeconds: 300,
              averageTimeSeconds: 16.7,
              completedAt: '2026-12-23T08:00:00.000Z',
            },
          ],
        },
        hasData: true,
        success: true,
      },
      weaknesses: {
        hasData: true,
        success: true,
        weaknessAnalysis: {
          summary: {
            totalWeakTopics: 1,
            totalWeakChapters: 0,
            criticalWeaknessCount: 0,
            highWeaknessCount: 0,
            moderateWeaknessCount: 1,
            mildWeaknessCount: 0,
            strongestWeaknessScore: 45,
          },
          weakTopics: [
            {
              chapterId: 'phy_units',
              chapterTitle: 'Units, Measurements & Error Analysis',
              topicId: 'significant-figures-counting',
              topicTitle: 'Counting Significant Figures',
              accuracy: 0,
              speedRatio: 0.8,
              weaknessScore: 55,
              severity: 'moderate',
              evidenceLevel: 'low',
              reasons: ['Missed in Physics quiz'],
              latestOutcome: 'incorrect',
            },
          ],
          weakChapters: [],
        },
      },
      mastery: {
        success: true,
        hasData: true,
        mastery: [],
        summary: {
          totalChapters: 0,
          newCount: 0,
          learningCount: 0,
          weakCount: 0,
          improvingCount: 0,
          strongCount: 0,
          masteredCount: 0,
          averageMasteryScore: 0,
        },
      },
      revision: {
        success: true,
        hasData: true,
        revisionQueue: [
          {
            id: 'rev-sets',
            chapterId: 'math_sets',
            chapterTitle: 'Sets, Relations and Functions',
            subject: 'Mathematics',
            masteryState: 'STRONG',
            masteryScore: 91,
            revisionType: 'SPACED_REVIEW',
            priorityScore: 80,
            urgency: 'high',
            lastAttemptedAt: '2026-12-22T09:00:00.000Z',
            nextReviewAt: '2026-12-24T00:00:00.000Z',
            nextReviewDateIst: '2026-12-24',
            daysUntilReview: 0,
            isDue: true,
            isOverdue: false,
            dueStatus: 'DUE_TODAY',
          },
        ],
        summary: {
          totalItems: 1,
          dueNowCount: 1,
          upcomingCount: 0,
          weakReviewCount: 0,
          masteryMaintenanceCount: 1,
        },
      },
    };

    const plan: StudentActionPlan = {
      primaryAction: {
        type: 'REVISE_CHAPTER',
        chapterId: 'math_sets',
        chapterTitle: 'Sets, Relations and Functions',
        title: 'Revise Sets, Relations and Functions',
        route: '/smart-lessons/math_sets',
      },
      dailyMissions: [],
    } as StudentActionPlan;

    const todaySessions = [
      {
        key: '2026-12-24:Practice:math_perm_comb',
        dayKey: '2026-12-24',
        title: 'Basic Counting Techniques & Binomial Theorem',
        route: 'mock_tests:quick:math_perm_comb_1',
        kind: 'Quick test',
        activityType: 'PRACTISE',
        subject: 'Mathematics',
        chapter: 'math_perm_comb',
        chapterId: 'math_perm_comb',
        minutes: 30,
        done: false,
      },
    ];

    const overdueSessions = [
      {
        key: '2026-12-23:Lesson:chem_basic_concepts',
        dayKey: '2026-12-23',
        title: 'Some Basic Concepts of Chemistry',
        route: '/smart-lessons/chem_basic_concepts',
        kind: 'Lesson',
        subject: 'Chemistry',
        chapter: 'chem_basic_concepts',
        chapterId: 'chem_basic_concepts',
        minutes: 45,
        done: false,
      },
    ];

    const unified = resolveUnifiedStudyRecommendations({
      plan,
      dashboardData,
      slsData,
      planReady: true,
      todaySessions,
      overdueSessions,
      latestChapterId: 'phy_units',
      nextGlobalRecommendation: {
        chapterId: 'math_sets',
        chapterTitle: 'Sets, Relations and Functions',
        subject: 'Mathematics',
        actionType: 'REVISE_CHAPTER',
      },
      isPro: false,
    });

    // Scheduled study session stays Math Counting & Binomial — NEVER overridden by Sets revision
    expect(unified.nextScheduledSession?.chapterId).toBe('math_perm_comb');
    expect(unified.nextScheduledSession?.chapterTitle).toBe('Basic Counting Techniques & Binomial Theorem');

    // Overdue task captured cleanly
    expect(unified.overdueTasks).toHaveLength(1);
    expect(unified.overdueTasks[0].chapterId).toBe('chem_basic_concepts');

    // Due revision surfaced separately
    expect(unified.dueRevisions).toHaveLength(1);
    expect(unified.dueRevisions[0].chapterId).toBe('math_sets');
    expect(unified.dueRevisions[0].chapterTitle).toBe('Sets, Relations and Functions');

    // Latest assessment recovery scoped ONLY to Physics quiz miss with direct concept route
    expect(unified.latestAssessmentRecovery?.chapterId).toBe('phy_units');
    expect(unified.latestAssessmentRecovery?.route).toContain('topic=significant-figures-counting');
    const recoveryParsed = parseSmartLessonRoute(unified.latestAssessmentRecovery!.route);
    expect(recoveryParsed.targetModule).toBe(2);
    expect(recoveryParsed.targetAnchorId).toBe('sf-sec-02');

    // Smart Coach shares exact consistency
    const coach = resolveSmartCoachRecommendation({
      plan,
      dashboardData,
      slsData,
      planReady: true,
      todaySessions,
      overdueSessions,
      isPro: false,
    });
    expect(coach.primary.chapterId).toBe('math_perm_comb');
    expect(coach.dueRevisions?.[0]?.chapterId).toBe('math_sets');
    expect(coach.overdueTasks?.[0]?.chapterId).toBe('chem_basic_concepts');
  });
});

describe('Phase 6.8 — Evidence-Sensitive Topic Classifications & Standardized Module Labels', () => {
  test('Classifies all 6 evidence tiers cleanly without labeling 1-question misses as chronic weakness', () => {
    expect(
      classifyTopicPerformance({ accuracy: 0, questionsAttempted: 1, attemptCount: 1, missedInLatest: true }).label
    ).toBe('Needs review');

    expect(
      classifyTopicPerformance({ accuracy: 100, questionsAttempted: 1, attemptCount: 1, missedInLatest: false }).label
    ).toBe('Early strength');

    expect(
      classifyTopicPerformance({ accuracy: 67, questionsAttempted: 3, attemptCount: 1, missedInLatest: true }).label
    ).toBe('Developing weakness');

    expect(
      classifyTopicPerformance({ accuracy: 40, questionsAttempted: 4, attemptCount: 2, missedInLatest: true }).label
    ).toBe('Confirmed weakness');

    expect(
      classifyTopicPerformance({
        accuracy: 67,
        questionsAttempted: 3,
        attemptCount: 3,
        historicalOnly: true,
        resolvedInLatestAttempt: true,
      }).label
    ).toBe('Recently recovered');

    expect(
      classifyTopicPerformance({ accuracy: 92, questionsAttempted: 4, attemptCount: 2, missedInLatest: false }).label
    ).toBe('Demonstrated mastery');

    const summary = summarizeQuizTopicsByEvidence([
      { topicId: 't1', total: 1, correct: 0, accuracy: 0 },
      { topicId: 't2', total: 1, correct: 1, accuracy: 100 },
      { topicId: 't3', total: 4, correct: 4, accuracy: 100 },
    ]);
    expect(summary.needsReviewCount).toBe(1);
    expect(summary.earlyStrengthCount).toBe(1);
    expect(summary.demonstratedMasteryCount).toBe(1);
  });

  test('Standardized completion & quiz labels match exact approved terminology', () => {
    expect(COMPLETION_LABELS.markModuleComplete).toBe('Mark Module Complete');
    expect(COMPLETION_LABELS.moduleCompleted).toBe('Module Completed');
    expect(COMPLETION_LABELS.chapterCompleted).toBe('Chapter Completed');
    expect(COMPLETION_LABELS.quizPending).toBe('Quiz Pending');
    expect(COMPLETION_LABELS.quizAttempted).toBe('Quiz Attempted');

    expect(formatChapterQuizStatusBadge({ chapterCompleted: true, quizAttempted: false })).toBe(
      'Chapter Completed · Quiz Pending'
    );
    expect(formatChapterQuizStatusBadge({ chapterCompleted: true, quizAttempted: true })).toBe(
      'Chapter Completed · Quiz Attempted'
    );
  });
});
