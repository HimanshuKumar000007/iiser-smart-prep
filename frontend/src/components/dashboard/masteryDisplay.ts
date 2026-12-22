import type { SlsMasteryChapter, SlsRevisionItem } from '../../types/sls';
import { reportDate } from './insightData';

export type CanonicalMasteryLevel =
  | 'not_started'
  | 'needs_attention'
  | 'developing'
  | 'strong'
  | 'mastered';

export type CanonicalEvidenceLevel = 'none' | 'initial' | 'developing' | 'established';

export interface CanonicalChapterMasteryView {
  chapterId: string;
  subject: string;
  latestAccuracy: number;
  historicalAccuracy: number;
  masteryScore: number;
  masteryLevel: CanonicalMasteryLevel;
  masteryLabel: string;
  evidenceLevel: CanonicalEvidenceLevel;
  performanceTrend: 'improving' | 'stable' | 'declining' | 'insufficient_history';
  attemptCount: number;
  uniqueQuestions: number;
  confirmedWeakTopics: number;
  recommendationType:
    | 'reinforce_retention'
    | 'targeted_remediation'
    | 'build_consistency'
    | 'maintain_mastery'
    | 'complete_first_quiz';
  nextRevisionDate: string | null;
  nextRevisionLabel: string | null;
  explanation: string;
}

/**
 * Resolves a single authoritative chapter mastery interpretation across Dashboard,
 * Smart Lessons, Performance Analytics, and Quiz Results without rewriting scores.
 */
export function resolveCanonicalMastery(
  chapter: SlsMasteryChapter,
  revision?: SlsRevisionItem | null
): CanonicalChapterMasteryView {
  const attempts = chapter.attemptCount ?? 0;
  const latestAccuracy = Math.round(chapter.latestAttemptAccuracy ?? 0);
  const historicalAccuracy = Math.round(chapter.weightedAccuracy ?? latestAccuracy);
  const masteryScore = Math.round(chapter.masteryScore ?? 0);
  const uniqueQuestions = chapter.uniqueQuestionsAttempted ?? 0;
  const blockingCount = Array.isArray(chapter.blockingWeaknesses)
    ? chapter.blockingWeaknesses.filter(b => !b?.resolvedInLatestAttempt && !b?.historicalOnly).length
    : 0;
  const trend = attempts >= 2 ? (chapter.trend || 'stable') : 'insufficient_history';

  const backendCanon = chapter.canonicalInterpretation;
  const nextRevisionDate = revision?.isDue
    ? null
    : revision?.nextReviewAt && Number.isFinite(Date.parse(revision.nextReviewAt))
      ? revision.nextReviewAt
      : revision?.nextReviewDateIst || null;

  const nextRevisionLabel = revision?.isDue
    ? 'Due now'
    : revision?.nextReviewAt && Number.isFinite(Date.parse(revision.nextReviewAt))
      ? reportDate(revision.nextReviewAt)
      : revision?.nextReviewDateIst && Number.isFinite(Date.parse(`${revision.nextReviewDateIst}T00:00:00Z`))
        ? reportDate(`${revision.nextReviewDateIst}T00:00:00Z`)
        : null;

  if (backendCanon) {
    return {
      chapterId: chapter.chapterId,
      subject: chapter.subject,
      latestAccuracy: Math.round(backendCanon.latestAccuracy ?? latestAccuracy),
      historicalAccuracy: Math.round(backendCanon.historicalAccuracy ?? historicalAccuracy),
      masteryScore: Math.round(backendCanon.masteryScore ?? masteryScore),
      masteryLevel: backendCanon.masteryLevel,
      masteryLabel: backendCanon.masteryLabel,
      evidenceLevel: backendCanon.evidenceLevel,
      performanceTrend: backendCanon.performanceTrend,
      attemptCount: backendCanon.attemptCount ?? attempts,
      uniqueQuestions: backendCanon.uniqueQuestions ?? uniqueQuestions,
      confirmedWeakTopics: backendCanon.confirmedWeakTopics ?? blockingCount,
      recommendationType: backendCanon.recommendationType,
      nextRevisionDate,
      nextRevisionLabel,
      explanation: backendCanon.explanation,
    };
  }

  const evidenceLevel: CanonicalEvidenceLevel =
    attempts <= 0
      ? 'none'
      : attempts >= 3 && uniqueQuestions >= 15
        ? 'established'
        : attempts >= 2
          ? 'developing'
          : 'initial';

  let masteryLevel: CanonicalMasteryLevel = 'developing';
  let masteryLabel = 'Developing';
  let recommendationType: CanonicalChapterMasteryView['recommendationType'] = 'build_consistency';
  let explanation = '';

  if (chapter.state === 'NEW' || attempts <= 0) {
    masteryLevel = 'not_started';
    masteryLabel = 'Not started';
    recommendationType = 'complete_first_quiz';
    explanation = 'Complete a chapter quiz to establish your first baseline for this chapter.';
  } else if (chapter.state === 'WEAK') {
    masteryLevel = 'needs_attention';
    masteryLabel = 'Needs review';
    recommendationType = 'targeted_remediation';
    explanation = `Latest quiz accuracy is ${latestAccuracy}% across ${attempts} ${attempts === 1 ? 'assessment' : 'assessments'}. Review missed explanations before retaking.`;
  } else if (chapter.state === 'MASTERED') {
    masteryLevel = 'mastered';
    masteryLabel = 'Mastered';
    recommendationType = 'maintain_mastery';
    explanation = `Consistent mastery demonstrated across ${attempts} assessments (${historicalAccuracy}% cumulative accuracy). Keep sharp with spaced revision.`;
  } else if (chapter.state === 'STRONG') {
    masteryLevel = 'strong';
    masteryLabel = 'Strong';
    const qualMastered = chapter.eligibility?.qualifyingMasteredAttemptCount ?? chapter.canonicalInterpretation?.qualifyingMasteredAttemptCount ?? 0;
    const distinctDays = chapter.eligibility?.distinctAssessmentDays ?? chapter.canonicalInterpretation?.distinctAssessmentDays ?? 0;
    recommendationType = blockingCount > 0 || latestAccuracy < 90 ? 'targeted_remediation' : 'reinforce_retention';
    if (blockingCount > 0) {
      explanation = `Strong recent performance (${latestAccuracy}% latest across ${attempts} assessments); revisit flagged concepts to unlock Mastered status.`;
    } else if (trend === 'declining' || latestAccuracy < 90) {
      explanation = `${historicalAccuracy}% cumulative accuracy across ${attempts} assessments (${qualMastered} of ${attempts} met the 90%+ mastery threshold). Your latest attempt scored ${latestAccuracy}% — review the missed concepts and reach 90%+ to confirm Mastered status.`;
    } else if (distinctDays > 0 && distinctDays <= 1 && attempts >= 2) {
      explanation = `Strong performance across ${attempts} assessments on the same day (${latestAccuracy}% latest). Revisit on a separate day after revision to confirm long-term mastery.`;
    } else {
      explanation = `Strong performance across ${attempts} assessments (${latestAccuracy}% latest). ${qualMastered} of 3 qualifying 90%+ assessments completed.`;
    }
  } else if (attempts === 1 && latestAccuracy >= 85 && blockingCount === 0 && trend !== 'declining') {
    masteryLevel = 'developing';
    masteryLabel = 'Strong first attempt';
    recommendationType = 'reinforce_retention';
    explanation = latestAccuracy === 100
      ? 'You answered every question correctly on your first attempt. Another assessment after revision will help confirm how well you retain these concepts.'
      : `Strong first attempt at ${latestAccuracy}% accuracy. A follow-up assessment after revision will help confirm retention and raise mastery beyond ${masteryScore}/100.`;
  } else if (chapter.state === 'IMPROVING') {
    masteryLevel = 'developing';
    masteryLabel = 'Improving';
    recommendationType = 'build_consistency';
    explanation = `Accuracy improved across ${attempts} assessments (${latestAccuracy}% latest). Continue varied practice to establish sustained mastery.`;
  } else {
    masteryLevel = 'developing';
    masteryLabel = 'Developing';
    recommendationType = blockingCount > 0 ? 'targeted_remediation' : 'build_consistency';
    explanation = `Mastery is ${masteryScore}/100 across ${attempts} ${attempts === 1 ? 'assessment' : 'assessments'}. Additional assessments after revision build retention evidence.`;
  }

  return {
    chapterId: chapter.chapterId,
    subject: chapter.subject,
    latestAccuracy,
    historicalAccuracy,
    masteryScore,
    masteryLevel,
    masteryLabel,
    evidenceLevel,
    performanceTrend: trend,
    attemptCount: attempts,
    uniqueQuestions,
    confirmedWeakTopics: blockingCount,
    recommendationType,
    nextRevisionDate,
    nextRevisionLabel,
    explanation,
  };
}

export function getCanonicalMasteryStatusLabel(
  chapter: SlsMasteryChapter,
  revision?: SlsRevisionItem | null
): string {
  return resolveCanonicalMastery(chapter, revision).masteryLabel;
}
