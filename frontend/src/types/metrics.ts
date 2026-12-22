/**
 * Shared Assessment Metrics Type Contract & Labeling Helpers (Phase 4.3)
 *
 * Ensures non-interchangeable metrics remain explicitly typed and labeled across
 * QuizResultsScreen, Dashboard Hero, Smart Coach, My Path, Weak Areas & Performance.
 */

export type AssessmentMetricScope =
  | 'ATTEMPT'
  | 'CHAPTER'
  | 'TOPIC'
  | 'DIFFICULTY'
  | 'SUBJECT'
  | 'MOCK'
  | 'SYLLABUS'
  | 'EXAM'
  | 'GLOBAL';

export type MasteryLevel =
  | 'NEW'
  | 'LEARNING'
  | 'DEVELOPING'
  | 'STRONG'
  | 'MASTERED'
  | 'WEAK';

export type ImprovementTrend =
  | 'improving'
  | 'stable'
  | 'declining'
  | 'insufficient_history';

export type TimingReliabilityState =
  | 'ACTIVE_VERIFIED'
  | 'ACTIVE_WITH_EXCLUSIONS'
  | 'INACTIVE_TIME_FLAGGED'
  | 'LEGACY_WALL_CLOCK';

export interface MetricAccuracySummary {
  scope: AssessmentMetricScope;
  label: string;
  numerator: number;
  denominator: number;
  attempts: number;
  exactPct: number;
  displayPct: number;
  evidenceLevel?: 'insufficient' | 'low' | 'medium' | 'high' | 'NONE' | 'LIMITED' | 'SUFFICIENT' | 'STRONG';
}

export interface ChapterSummaryContext {
  chapterId: string;
  chapterTitle?: string;
  subject?: string;
  attempts: number;
  comparableAttempts?: number;
  totalCorrect: number;
  totalQuestions: number;
  latestAttemptAccuracy: number;
  cumulativeChapterAccuracy: number;
  bestAttemptAccuracy?: number;
  distinctQuestionsAttempted?: number;
  distinctAssessmentDays?: number | null;
  qualifyingStrongAttemptCount?: number | null;
  qualifyingMasteredAttemptCount?: number | null;
  latestAttemptId?: string | null;
  latestAttemptCorrect?: number | null;
  latestAttemptTotal?: number | null;
  latestAttemptWrong?: number | null;
  latestAttemptUnanswered?: number | null;
  previousAttemptId?: string | null;
  previousAttemptCorrect?: number | null;
  previousAttemptTotal?: number | null;
  previousAttemptAccuracy?: number | null;
  isComparablePrevious?: boolean | null;
  comparableDeltaCorrect?: number | null;
  comparableDeltaAccuracyPts?: number | null;
  masteryScore?: number;
  masteryState?: string;
  masteryLabel?: string;
  evidenceTier?: string;
  trend?: ImprovementTrend;
  nextRevisionAt?: string | null;
  nextRevisionDateIst?: string | null;
  dueStatus?: string | null;
  targetedConceptReviewNeeded?: boolean | null;
}

export interface TimingReliabilityReport {
  reliability: TimingReliabilityState;
  activeTimeSeconds: number;
  elapsedWallClockSeconds: number;
  excludedBackgroundSeconds: number;
  pausedSeconds: number;
  shouldEvaluateSpeedLabel: boolean;
  reason: string;
}

export interface MasteryEligibilityDetails {
  attemptsCompleted: number;
  minAttemptsForStrong: number;
  minAttemptsForMastered: number;
  meetsLatestForMastered: boolean;
  meetsBestForMastered: boolean;
  blockingTopicCount: number;
  blockingTopics: string[];
  summary: string;
}

/**
 * Formats an explicitly scoped accuracy label so a topic or difficulty score is
 * never mislabeled as cumulative chapter accuracy.
 */
export function formatScopedAccuracyLabel(params: {
  scope: 'CHAPTER' | 'TOPIC' | 'DIFFICULTY' | 'ATTEMPT' | 'SUBJECT' | 'SYLLABUS' | string;
  chapterTitle?: string | null;
  topicTitle?: string | null;
  difficulty?: string | null;
  currentLessonId?: string | null;
  targetChapterId?: string | null;
  cumulative?: boolean;
}): string {
  const { scope, chapterTitle, topicTitle, difficulty, currentLessonId, targetChapterId, cumulative } = params;
  if (scope === 'TOPIC') {
    if (topicTitle) {
      return `${cumulative ? 'Cumulative topic' : 'Topic'} accuracy (${topicTitle}): `;
    }
    return cumulative ? 'Cumulative topic accuracy: ' : 'Topic accuracy: ';
  }
  if (scope === 'DIFFICULTY') {
    const tier = difficulty ? `${difficulty.charAt(0).toUpperCase()}${difficulty.slice(1)}` : 'Difficulty';
    return `${tier} question accuracy: `;
  }
  if (scope === 'ATTEMPT') {
    return 'This attempt accuracy: ';
  }
  if (scope === 'CHAPTER') {
    if (currentLessonId && targetChapterId && currentLessonId === targetChapterId) {
      return cumulative ? 'Cumulative chapter accuracy: ' : 'Chapter accuracy: ';
    }
    return chapterTitle ? `${chapterTitle} accuracy: ` : 'Chapter accuracy: ';
  }
  return 'Overall assessed accuracy: ';
}

export function classifyChapterQuizTiming(input: {
  activeTimeSeconds?: number | null;
  elapsedWallClockSeconds?: number | null;
  pausedSeconds?: number;
  hiddenBackgroundSeconds?: number;
  hasExplicitActiveTiming?: boolean;
  totalEstimatedSeconds?: number;
}): TimingReliabilityReport {
  const active =
    typeof input.activeTimeSeconds === 'number' && Number.isFinite(input.activeTimeSeconds) && input.activeTimeSeconds >= 0
      ? Math.round(input.activeTimeSeconds)
      : null;
  const elapsed =
    typeof input.elapsedWallClockSeconds === 'number' &&
    Number.isFinite(input.elapsedWallClockSeconds) &&
    input.elapsedWallClockSeconds >= 0
      ? Math.round(input.elapsedWallClockSeconds)
      : active;
  const paused = Math.max(0, Math.round(input.pausedSeconds ?? 0));
  const hidden = Math.max(0, Math.round(input.hiddenBackgroundSeconds ?? 0));
  const estimated = Math.max(0, Math.round(input.totalEstimatedSeconds ?? 0));

  if (!input.hasExplicitActiveTiming) {
    if (elapsed !== null && estimated > 0 && elapsed > Math.max(estimated * 1.6, estimated + 600)) {
      return {
        reliability: 'INACTIVE_TIME_FLAGGED',
        activeTimeSeconds: active ?? elapsed,
        elapsedWallClockSeconds: elapsed,
        excludedBackgroundSeconds: Math.max(0, elapsed - (active ?? elapsed)),
        pausedSeconds: paused,
        shouldEvaluateSpeedLabel: false,
        reason: 'Elapsed time includes extended inactivity and does not measure active pace.',
      };
    }
    return {
      reliability: 'LEGACY_WALL_CLOCK',
      activeTimeSeconds: active ?? elapsed ?? 0,
      elapsedWallClockSeconds: elapsed ?? 0,
      excludedBackgroundSeconds: 0,
      pausedSeconds: paused,
      shouldEvaluateSpeedLabel: (active ?? elapsed ?? 0) > 0,
      reason: 'Measured using wall-clock duration.',
    };
  }

  const excludedSeconds = Math.max(paused + hidden, Math.max(0, (elapsed ?? 0) - (active ?? 0)));
  if (excludedSeconds >= 10) {
    return {
      reliability: 'ACTIVE_WITH_EXCLUSIONS',
      activeTimeSeconds: active ?? 0,
      elapsedWallClockSeconds: elapsed ?? active ?? 0,
      excludedBackgroundSeconds: excludedSeconds,
      pausedSeconds: paused,
      shouldEvaluateSpeedLabel: (active ?? 0) > 0,
      reason: 'Background tab or paused time was excluded from your active quiz pace.',
    };
  }

  return {
    reliability: 'ACTIVE_VERIFIED',
    activeTimeSeconds: active ?? 0,
    elapsedWallClockSeconds: elapsed ?? active ?? 0,
    excludedBackgroundSeconds: 0,
    pausedSeconds: paused,
    shouldEvaluateSpeedLabel: (active ?? 0) > 0,
    reason: 'Measured using active in-focus quiz time.',
  };
}
