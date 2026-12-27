import { count, percentage, requireData, useStudentResource } from '../../hooks/useStudentResource';
import type { Attempt } from './insightData';

export type ReadinessState =
  | 'NO_ACTIVITY'
  | 'LEARNING_STARTED'
  | 'LIMITED_ASSESSMENT_EVIDENCE'
  | 'FIRST_FULL_MOCK'
  | 'ESTABLISHED_ASSESSMENT_HISTORY';

type Topic = {
  topic: string;
  accuracy: string;
  chapterId?: string;
  chapterTitle?: string;
  topicId?: string;
  missedCount?: number;
  masteryScore?: number;
  masteryState?: string;
  cumulativeAccuracy?: number;
  attempts?: number;
  questionCount?: number;
  distinctQuestions?: number;
  repeatedSameQuestion?: boolean;
  failedQuestionIds?: string[];
  sourceTypes?: string[];
  historicalOnly?: boolean;
  recoveryStatus?: string;
  recoveryLabel?: string;
};
type Subject = { name: string; score: number; status: string };
type BuildingConsistencyTopic = Topic & {
  chapterId?: string;
  subject?: string;
  latestAccuracy?: number;
  masteryLabel?: string;
  evidenceTier?: string;
  uniqueQuestions?: number;
  explanation?: string;
  nextRevisionAt?: string | null;
  nextRevisionDateIst?: string | null;
  dueStatus?: string | null;
};

type Insights = {
  success: boolean;
  overview: {
    questionsSolved: number;
    uniqueQuestionsAnswered?: number;
    uniqueQuestionsSeen?: number;
    totalAnsweredResponses?: number;
    distinctQuestionsAttempted?: number;
    totalResponses?: number;
    aggregateQuizAccuracy?: number | null;
    pyq?: {
      sessionsCompleted: number;
      questionsAnswered: number;
      uniqueQuestionsSeen: number;
      totalAnsweredResponses: number;
      totalResponses: number;
      answeredAccuracy: string;
    };
    studyStreak: number;
    streak?: {
      currentStreak: number;
      longestStreak: number;
      lastQualifyingActivityDate: string | null;
      hasStudiedToday: boolean;
      timezone: string;
    };
    mocksCompleted: number;
    chapterQuizzesCompleted?: number;
    quizAccuracy?: number | null;
    readinessState?: ReadinessState;
  };
  readiness: {
    current: number;
    target: number;
    evidenceLevel: string;
    state?: ReadinessState;
    label?: string;
    isEstimateAvailable?: boolean;
    isProvisional?: boolean;
    mocksCompleted?: number;
    chapterQuizzesCompleted?: number;
    assessedChaptersCount?: number;
    assessedSubjectsCount?: number;
    quizAccuracy?: number | null;
    confidenceLevel?: string;
    confidenceLabel?: string;
    breakdown?: {
      examMarksRate: number | null;
      attemptedAccuracy: number | null;
      questionCoverage: number | null;
      subjectCoverage: number;
    } | null;
  };
  sourceAvailability: Record<string, string>;
  subjectPerformance: Subject[];
  weakTopics: Topic[];
  buildingConsistency?: BuildingConsistencyTopic[];
  weakConcepts?: Topic[];
  activeWeakConcepts?: Topic[];
  skippedCoverageGaps?: Array<{
    chapterId: string;
    chapterTitle?: string;
    topicId: string;
    topic?: string;
    skippedCount?: number;
    sourceTypes?: string[];
    state?: string;
    recoveryStatus?: string;
    lessonRoute?: string | null;
    quickMock?: unknown;
  }>;
  recoveryPriorities?: {
    postMockActive: boolean;
    subjectPriorities: Array<{
      subject: string;
      score: number;
      headline: string;
      detail: string;
      mockErrorsCount: number;
      quizConceptsCount: number;
      totalActiveConcepts: number;
      hasDueRevision: boolean;
      primaryChapterId: string;
      primaryChapterTitle: string;
      lessonRoute: string | null;
      lessonAccessible: boolean;
      topConcepts?: Array<{
        id: string;
        chapterId: string;
        chapterTitle: string;
        subject: string;
        topicId: string;
        topicTitle: string;
        sourceType: string;
        wrongCount: number;
        distinctQuestions: number;
        repeatedSameQuestion: boolean;
        lifecycleStatus: string;
        dueRevision: boolean;
        lessonRoute: string | null;
        lessonAccessible: boolean;
        priorityScore: number;
      }>;
    }>;
    prioritizedItems: Array<Record<string, unknown>>;
    coverageGaps?: {
      totalSkippedTopics: number;
      totalSkippedQuestions: number;
      totalChaptersWithGaps: number;
      recommendedCount: number;
      guidanceMessage: string;
    };
  } | null;
  recoveryLifecycle?: Record<string, {
    key: string;
    chapterId: string;
    topicId: string;
    status: string;
    statusLabel: string;
    hasGuidedRetryPass?: boolean;
    hasRevisionCompleted?: boolean;
    hasIndependentRecovery?: boolean;
    retentionVerified?: boolean;
    repeatedSameQuestion?: boolean;
    distinctQuestions?: number;
  }>;
  coverageGaps?: unknown;
  strongTopics: Topic[];
};
export function parsePerformance(input: unknown) {
  const result = input as Insights;
  const o = result?.overview;
  const r = result?.readiness;
  requireData(result?.success && count(o?.questionsSolved) && count(o.studyStreak) && count(o.mocksCompleted) &&
    percentage(r?.current) && percentage(r.target) && result.sourceAvailability &&
    Array.isArray(result.subjectPerformance) && result.subjectPerformance.every(s =>
      typeof s?.name === 'string' && percentage(s.score) && typeof s.status === 'string'));
  const complete = ['lessons', 'quizzes', 'mocks'].every(k => result.sourceAvailability[k] === 'available');
  const scores = result.subjectPerformance.filter(s => ['NEEDS ATTENTION', 'DEVELOPING', 'STRONG'].includes(s.status));
  const evidence = o.questionsSolved > 0 || o.mocksCompleted > 0 || result.subjectPerformance.some(s => s.score > 0) || scores.length > 0;
  const inferredState: ReadinessState =
    r.state ??
    o.readinessState ??
    (o.mocksCompleted >= 2
      ? 'ESTABLISHED_ASSESSMENT_HISTORY'
      : o.mocksCompleted === 1
        ? 'FIRST_FULL_MOCK'
        : o.questionsSolved > 0 || (o.chapterQuizzesCompleted ?? 0) > 0
          ? 'LIMITED_ASSESSMENT_EVIDENCE'
          : 'NO_ACTIVITY');
  const isEstimateAvailable =
    r.isEstimateAvailable ?? (inferredState === 'FIRST_FULL_MOCK' || inferredState === 'ESTABLISHED_ASSESSMENT_HISTORY');
  const isProvisional = r.isProvisional ?? inferredState === 'FIRST_FULL_MOCK';
  const topics = (list: Topic[] | undefined) => complete && Array.isArray(list) ?
    list
      .filter(t => typeof t?.topic === 'string' && /^(100(?:\.0+)?|\d{1,2}(?:\.\d+)?)%$/.test(t.accuracy))
      .map(t => ({ ...t, accuracy: `${Math.round(parseFloat(t.accuracy))}%` }))
      .slice(0, 4) : [];
  return {
    complete,
    target: r.target,
    current: complete && evidence ? r.current : null,
    early: r.evidenceLevel !== 'SUFFICIENT',
    state: inferredState,
    stateLabel: r.label ?? null,
    isEstimateAvailable,
    isProvisional,
    mocksCompleted: r.mocksCompleted ?? o.mocksCompleted,
    chapterQuizzesCompleted: r.chapterQuizzesCompleted ?? o.chapterQuizzesCompleted ?? 0,
    distinctQuestionsAttempted: o.distinctQuestionsAttempted ?? 0,
    totalResponses: o.totalResponses ?? 0,
    aggregateQuizAccuracy: o.aggregateQuizAccuracy ?? r.quizAccuracy ?? o.quizAccuracy ?? null,
    assessedChaptersCount: r.assessedChaptersCount ?? 0,
    assessedSubjectsCount: r.assessedSubjectsCount ?? scores.length,
    quizAccuracy: r.quizAccuracy ?? o.quizAccuracy ?? null,
    confidenceLevel: r.confidenceLevel ?? (isProvisional ? 'PROVISIONAL' : undefined),
    confidenceLabel: r.confidenceLabel ?? (isProvisional ? 'Provisional (1 full mock)' : undefined),
    breakdown: r.breakdown ?? null,
    questions: complete ? o.questionsSolved : null,
    uniqueQuestionsSeen: complete ? (o.uniqueQuestionsSeen ?? o.questionsSolved) : null,
    totalAnsweredResponses: complete ? (o.totalAnsweredResponses ?? o.totalResponses ?? o.questionsSolved) : null,
    pyqSummary: complete ? (o.pyq ?? null) : null,
    streak: complete ? (o.streak?.currentStreak ?? o.studyStreak) : null,
    streakInfo: complete ? (o.streak ?? null) : null,
    scores: complete ? scores : [],
    weak: topics(result.weakTopics),
    buildingConsistency: complete && Array.isArray(result.buildingConsistency)
      ? result.buildingConsistency.filter(t => typeof t?.topic === 'string' && /^(100(?:\.0+)?|\d{1,2}(?:\.\d+)?)%$/.test(t.accuracy)).slice(0, 4)
      : [],
    weakConcepts: topics(result.activeWeakConcepts?.length ? result.activeWeakConcepts : result.weakConcepts?.filter(t => !t.historicalOnly)),
    allActiveWeakConcepts: complete && Array.isArray(result.activeWeakConcepts) ? result.activeWeakConcepts : [],
    allWeakConcepts: complete && Array.isArray(result.weakConcepts) ? result.weakConcepts : [],
    allSkippedCoverageGaps: complete && Array.isArray(result.skippedCoverageGaps) ? result.skippedCoverageGaps : [],
    recoveryPriorities: complete ? (result.recoveryPriorities ?? null) : null,
    recoveryLifecycle: complete && result.recoveryLifecycle ? result.recoveryLifecycle : {},
    coverageGaps: complete ? (result.coverageGaps ?? null) : null,
    strong: topics(result.strongTopics),
  };
}

// A skipped paper has marks, but no answered questions from which to calculate accuracy.
export function trend(history: Attempt[], accuracy: boolean) {
  const values = history.filter(a => !accuracy || a.correct + a.wrong > 0).slice(-8).map(row => ({
    row, value: accuracy ? Math.round(100 * row.correct / (row.correct + row.wrong)) : row.marks,
  }));
  const step = accuracy ? 25 : 60;
  const ticks = [4, 3, 2, 1, 0].map(n => n * step);
  if (values.some(p => p.value < 0)) ticks.push(-step);
  const points = values.map(({ row, value }, i) => ({
    row, value, x: values.length === 1 ? 50 : i * 100 / (values.length - 1),
    y: 100 * (ticks[0] - value) / (ticks[0] - ticks[ticks.length - 1]),
  }));
  return { points, ticks };
}

export function usePreparation() {
  return useStudentResource('/api/student/performance-insights', parsePerformance);
}

export const readinessExplanation =
  'Readiness requires multi-subject exam evidence: total mock marks (+4/−1), attempted question coverage, accuracy across Physics, Chemistry, Mathematics, and Biology, and verified foundation progress. A single full mock produces a provisional estimate and cannot unlock Strong status until confirmed across multiple mocks and wider syllabus coverage.';

export function readinessTarget({ current, target, early }: ReturnType<typeof parsePerformance>) {
  if (current == null) return '';
  const gap = target - current;
  return 'Target ' + target + '% · ' + (early ? 'Early estimate' : gap <= 0 ? 'Target reached' :
    gap === 1 ? '1 point to go' : gap + ' points to go');
}
