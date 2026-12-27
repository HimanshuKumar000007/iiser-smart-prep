import { describe, expect, test } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { formatTopicLabel, EXACT_TOPIC_LABELS } from '../src/data/topicLabels';
import { formatPlainMathProse, renderLatexSafe, splitQuizMathSegments } from '../src/components/smart-lessons/shared/quizMathFormatter';
import { parsePerformance } from '../src/components/dashboard/performanceData';
import { getConceptsToRevisit, getPriorities, getReviews } from '../src/components/dashboard/insightData';
import { resolveSmartCoachRecommendation } from '../src/components/dashboard/learningState';
import type { SlsDashboardData } from '../src/types/sls';
import type { DashboardData } from '../src/hooks/useDashboardData';
import type { StudentActionPlan } from '../src/hooks/useStudentActionPlan';

const backendTopicLabels = require('../../backend/services/topicLabels');

function makeSlsData(overrides: Partial<SlsDashboardData> = {}): SlsDashboardData {
  return {
    analytics: {
      success: true,
      hasData: true,
      analytics: {
        overall: {
          totalAttempts: 1,
          uniqueChaptersAttempted: 1,
          totalQuestionsAttempted: 18,
          totalCorrect: 17,
          totalWrong: 1,
          totalUnanswered: 0,
          overallAccuracy: 94.44,
          totalActiveTimeSeconds: 103,
          averageTimePerQuestion: 5.7,
        },
        subjects: [{ subject: 'Mathematics', attempts: 1, accuracy: 94.44, averageTimeSeconds: 5.7 }],
        chapters: [{
          chapterId: 'math_sets', subject: 'Mathematics', attempts: 1, totalQuestions: 18,
          correct: 17, wrong: 1, unanswered: 0, accuracy: 94.44, averageTimeSeconds: 5.7,
          firstAttemptAccuracy: 94.44, latestAttemptAccuracy: 94.44, bestAttemptAccuracy: 94.44,
          improvementPercentagePoints: 0, lastAttemptedAt: '2026-12-21T10:01:43.000Z',
        }],
        topics: [
          {
            chapterId: 'math_sets', topicId: 'cartesian-product-elements', attempts: 1,
            correct: 1, wrong: 0, unanswered: 0, accuracy: 100, totalTimeSeconds: 6,
            averageTimeSeconds: 6, averageEstimatedTimeSeconds: 90, speedRatio: 0.07,
          },
          {
            chapterId: 'math_sets', topicId: 'function-injective-surjective', attempts: 2,
            correct: 1, wrong: 1, unanswered: 0, accuracy: 50, totalTimeSeconds: 12,
            averageTimeSeconds: 6, averageEstimatedTimeSeconds: 90, speedRatio: 0.07,
          },
        ],
        difficulties: [{ difficulty: 'medium', attempts: 9, accuracy: 88.89, speedRatio: 0.07 }],
        speed: {
          overallAverageActualTimeSeconds: 5.7,
          overallAverageEstimatedTimeSeconds: 90,
          overallSpeedRatio: 0.06,
          fasterThanExpectedCount: 18,
          nearExpectedCount: 0,
          slowerThanExpectedCount: 0,
        },
        recentAttempts: [{
          attemptId: 'att-1', chapterId: 'math_sets', subject: 'Mathematics',
          totalQuestions: 18, correct: 17, wrong: 1, unanswered: 0, accuracy: 94.44,
          totalTimeSeconds: 103, averageTimeSeconds: 5.7, completedAt: '2026-12-21T10:01:43.000Z',
        }],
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
        },
        weakTopics: [],
        weakChapters: [],
        conceptsToRevisit: [{
          chapterId: 'math_sets',
          chapterTitle: 'Sets, Relations and Functions',
          topicId: 'function-injective-surjective',
          topicTitle: 'One-to-one and onto functions',
          accuracy: 50,
          speedRatio: 0.07,
          weaknessScore: 30,
          severity: 'moderate',
          evidenceLevel: 'low',
          reasons: ['Missed during recent attempt'],
          questionsAttempted: 2,
          correctCount: 1,
          incorrectCount: 1,
          questionCount: 2,
        }],
      },
    },
    recommendations: { success: true, hasData: false, recommendations: [], summary: { totalRecommendations: 0, immediateCount: 0, topActionType: null, topPriorityScore: 0 } },
    mastery: {
      success: true,
      hasData: true,
      mastery: [{
        chapterId: 'math_sets',
        chapterTitle: 'Sets, Relations and Functions',
        subject: 'Mathematics',
        state: 'LEARNING',
        masteryScore: 71,
        attemptCount: 1,
        weightedAccuracy: 94.44,
        latestAttemptAccuracy: 94.44,
        bestAttemptAccuracy: 94.44,
        firstAttemptAccuracy: 94.44,
        trend: 'insufficient_history',
        evidenceLevel: 'low',
        blockingWeaknesses: [],
      }],
      summary: { totalChapters: 78, newCount: 77, learningCount: 1, weakCount: 0, improvingCount: 0, strongCount: 0, masteredCount: 0, averageMasteryScore: 71 },
    },
    revision: {
      success: true,
      hasData: true,
      revisionQueue: [{
        id: 'rev-1', chapterId: 'math_sets', chapterTitle: 'Sets, Relations and Functions', subject: 'Mathematics',
        masteryState: 'LEARNING', masteryScore: 71, revisionType: 'CHAPTER_REVIEW', priorityScore: 40,
        urgency: 'low', lastAttemptedAt: '2026-12-21T10:01:43.000Z', nextReviewAt: '2026-12-23T10:01:43.000Z',
        daysUntilReview: 2, isDue: false,
      }],
      summary: { totalItems: 1, dueNowCount: 0, upcomingCount: 1, weakReviewCount: 0, masteryMaintenanceCount: 1, topPriorityScore: 40 },
    },
    ...overrides,
  };
}

describe('Phase 4.1 — Topic taxonomy, math formatting & evidence intelligence', () => {
  test('10. formatTopicLabel produces clean student-friendly labels and stays in 100% parity with backend service', () => {
    expect(formatTopicLabel('cartesian-product-elements')).toBe('Cartesian products and subset counting');
    expect(formatTopicLabel('function-injective-surjective')).toBe('One-to-one and onto functions');
    expect(formatTopicLabel('demorgans-laws-sets')).toBe("De Morgan's laws");
    expect(formatTopicLabel('ucm-centripetal-acceleration')).toBe('Uniform circular motion Centripetal Acceleration');
    expect(formatTopicLabel('ph-buffer-henderson')).toBe('pH Buffer Henderson');
    expect(formatTopicLabel('inverse-trig-complex-eval')).toBe('Telescoping inverse trigonometric sums');
    expect(formatTopicLabel('shortest-distance-skew-eval')).not.toContain('eval');

    for (const [slug, label] of Object.entries(EXACT_TOPIC_LABELS)) {
      expect(backendTopicLabels.formatTopicLabel(slug)).toBe(label);
    }
  });

  test('11. quizMathFormatter upgrades sets, calculus, and bare LaTeX while leaving Chemistry formulas & units intact', () => {
    expect(formatPlainMathProse('If A n B = phi and A U B = R -> R, f o g >= 0, 2^12 = 4096')).toBe(
      'If A ∩ B = ∅ and A ∪ B = R → R, f ∘ g ≥ 0, 2¹² = 4096'
    );
    expect(formatPlainMathProse('1.0 g CaCO3 and MgCO3, AlCl3 in 10 cm, 9.8 m/s², pH 7.4 and NaNH2')).toBe(
      '1.0 g CaCO3 and MgCO3, AlCl3 in 10 cm, 9.8 m/s², pH 7.4 and NaNH2'
    );
    expect(formatPlainMathProse('sqrt(2) + sqrt(1 + x)')).toBe('√2 + √(1 + x)');

    const calcSegs = splitQuizMathSegments('Evaluate lim_{x->inf} (2x - 3) and integral_1_to_3 (x² dx) with \\frac{1}{2} F \\Delta L.');
    const mathSegs = calcSegs.filter((s) => s.type === 'inline-math');
    expect(mathSegs.length).toBeGreaterThanOrEqual(3);
    expect(mathSegs[0].content).toContain('\\lim_{x\\to \\infty}');
    expect(mathSegs[1].content).toContain('\\int_{1}^{3}');
    expect(renderLatexSafe(mathSegs[0].content, false)).toContain('katex');

    // Existing dollar math still renders via KaTeX without corruption
    const dollarSegs = splitQuizMathSegments('Value is $\\frac{2V_m}{\\pi}$ at $t = 0$.');
    expect(dollarSegs.filter((s) => s.type === 'inline-math').length).toBe(2);
  });

  test('12. parsePerformance handles Readiness States A–E cleanly without inflating single-chapter quiz readiness', () => {
    const stateC = parsePerformance({
      success: true,
      overview: { questionsSolved: 18, studyStreak: 1, mocksCompleted: 0, chapterQuizzesCompleted: 1, quizAccuracy: 94, readinessState: 'LIMITED_ASSESSMENT_EVIDENCE' },
      readiness: {
        current: 2, target: 85, evidenceLevel: 'BUILDING_EVIDENCE', state: 'LIMITED_ASSESSMENT_EVIDENCE',
        isEstimateAvailable: false, isProvisional: false, assessedSubjectsCount: 1, quizAccuracy: 94,
      },
      sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available' },
      subjectPerformance: [{ name: 'Mathematics', score: 94, status: 'STRONG' }],
      weakTopics: [], strongTopics: [],
    });
    expect(stateC.state).toBe('LIMITED_ASSESSMENT_EVIDENCE');
    expect(stateC.isEstimateAvailable).toBe(false);
    expect(stateC.quizAccuracy).toBe(94);

    const stateD = parsePerformance({
      success: true,
      overview: { questionsSolved: 78, studyStreak: 1, mocksCompleted: 1, readinessState: 'FIRST_FULL_MOCK' },
      readiness: { current: 58, target: 85, evidenceLevel: 'PROVISIONAL', state: 'FIRST_FULL_MOCK', isEstimateAvailable: true, isProvisional: true },
      sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available' },
      subjectPerformance: [], weakTopics: [], strongTopics: [],
    });
    expect(stateD.state).toBe('FIRST_FULL_MOCK');
    expect(stateD.isEstimateAvailable).toBe(true);
    expect(stateD.isProvisional).toBe(true);
    expect(stateD.early).toBe(true);
  });

  test('13. insightData recognizes single-attempt misses and distinguishes Learning mastery state from Mastered', () => {
    const sls = makeSlsData();
    const { entries, measured } = getPriorities(sls);
    expect(entries.length).toBe(0);
    expect(measured).toBe(true);

    const revisit = getConceptsToRevisit(sls);
    expect(revisit.length).toBe(1);
    expect(revisit[0].title).toBe('One-to-one and onto functions');
    expect(revisit[0].missedCount).toBe(1);

    const { mastery } = getReviews(sls);
    expect(mastery[0].detail).toBe('71/100 · Strong first attempt');
  });

  test('14. resolveSmartCoachRecommendation connects completed Math Sets quiz + missed concept + next scheduled My Path lesson', () => {
    const dash = {
      name: 'Student', displayName: 'Student', accuracy: 0, total_attempts: 0, quiz_attempts_count: 1,
      quiz_accuracy: 94, overall_assessed_accuracy: 94, streak_days: 1, best_score: 0, subject_performance: [],
      last_mock_date: null, completed_lessons: ['lesson_math_sets'], completed_lessons_count: 1,
      lessonProgressMap: { Physics: 0, Chemistry: 0, Mathematics: 6, Biology: 0 },
      level: 'Beginner', levelEmoji: '🌱', levelLabel: 'Beginner 🌱', preparation: 2, potentialGain: 10,
      todaysTasks: [], subjectMap: {}, readinessData: [], overallReadiness: 2, weakAreas: [],
      roadmap: { today: [], tomorrow: [] }, prediction: {} as any, studyCoach: {} as any, performanceTrend: {} as any,
    } as DashboardData;
    const plan = { success: true, hasData: true, primaryAction: null, secondaryActions: [], dailyMissions: [], summary: { evidenceLevel: 'LIMITED', activePriorities: 1, criticalActions: 0 }, sources: {}, generatedAt: '' } as unknown as StudentActionPlan;
    const sls = makeSlsData();

    const coach = resolveSmartCoachRecommendation({
      plan,
      dashboardData: dash,
      slsData: sls,
      started: true,
      planReady: true,
      loading: false,
      isPro: false,
      todaySessions: [{
        key: 'phy-units-today', title: 'Units, Measurements & Error Analysis', route: '/smart-lessons/phy_units',
        kind: 'Lesson', subject: 'Physics', chapter: 'phy_units', minutes: 45, done: false,
      }],
    });

    expect(coach.primary.chapterTitle).toBe('Units, Measurements & Error Analysis');
    expect(coach.recentSummary).toBe('Recent quiz: Sets, Relations and Functions (17/18 · 94%)');
    expect(coach.conceptToRevisit?.topicLabel).toBe('One-to-one and onto functions');
    expect(coach.evidenceNote).toBe('Based on 1 chapter quiz.');
  });

  test('15. LessonReader & QuizResultsScreen source guards enforce UX & accuracy labeling invariants', () => {
    const readerSrc = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/smart-lessons/LessonReader.tsx'), 'utf8');
    const resultsSrc = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/smart-lessons/QuizResultsScreen.tsx'), 'utf8');
    const dashHomeSrc = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/dashboard/DashboardHome.tsx'), 'utf8');
    const insightsSrc = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/dashboard/DetailedInsights.tsx'), 'utf8');
    const weakSrc = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/dashboard/WeakAreasPage.tsx'), 'utf8');

    expect(readerSrc).toContain('submitLockRef');
    expect(readerSrc).toContain('!(quizStarted && !quizFinished)');
    expect(readerSrc).toContain('<QuizMathText');
    expect(readerSrc).toContain('Checking quiz status');
    expect(resultsSrc).toContain('<QuizAnswerReview');
    expect(resultsSrc).toContain('formatTopicLabel(');
    expect(resultsSrc).toContain('question accuracy:');
    expect(dashHomeSrc).toContain("'Lesson done'");
    expect(dashHomeSrc).toContain("'Mock accuracy'");
    expect(insightsSrc).toContain('Quiz accuracy');
    expect(dashHomeSrc).toContain('subjectAccuracy(row)');
    expect(insightsSrc).toContain('Insufficient evidence for overall readiness');
    expect(weakSrc).toContain('Concepts worth revisiting');
  });
});
