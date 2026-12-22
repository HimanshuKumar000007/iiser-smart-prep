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
    const qualDays = chapter.eligibility?.qualifyingStudyDays ?? chapter.canonicalInterpretation?.qualifyingStudyDays ?? 0;
    const qualSpan = chapter.eligibility?.qualifyingSpanHours ?? chapter.canonicalInterpretation?.qualifyingSpanHours ?? 0;
    const retentionVerified = Boolean(
      chapter.eligibility?.retentionVerified ?? chapter.canonicalInterpretation?.retentionVerified ?? (qualMastered >= 3 && qualDays >= 2 && qualSpan >= 24)
    );
    const remainingQual = Math.max(0, 3 - qualMastered);
    recommendationType = blockingCount > 0 || latestAccuracy < 90 ? 'targeted_remediation' : 'reinforce_retention';
    if (blockingCount > 0 && (trend === 'declining' || latestAccuracy < 90)) {
      explanation = `${historicalAccuracy}% cumulative accuracy across ${attempts} assessments (${qualMastered} of ${attempts} met the 90%+ mastery threshold). Your latest attempt scored ${latestAccuracy}% — strengthen ${blockingCount} active concept ${blockingCount === 1 ? 'gap' : 'gaps'} and reach 90%+ across 2+ study days to unlock Mastered status.`;
    } else if (blockingCount > 0) {
      explanation = `Strong recent performance (${latestAccuracy}% latest across ${attempts} assessments); strengthen ${blockingCount} active concept ${blockingCount === 1 ? 'gap' : 'gaps'} to unlock Mastered status.`;
    } else if (trend === 'declining' || latestAccuracy < 90) {
      explanation = `${historicalAccuracy}% cumulative accuracy across ${attempts} assessments (${qualMastered} of ${attempts} met the 90%+ mastery threshold). Your latest attempt scored ${latestAccuracy}% — review the missed concepts and reach 90%+ to confirm Mastered status.`;
    } else if (remainingQual > 0 && (qualDays < 2 || qualSpan < 24)) {
      explanation = `Excellent progress. You’ve scored 90% or more in ${qualMastered} of ${attempts} assessments. Complete ${remainingQual} more qualifying quiz${remainingQual === 1 ? '' : 'zes'} on a later study day to demonstrate retention.`;
    } else if (remainingQual > 0) {
      explanation = `You’re performing strongly (${qualMastered} of ${attempts} met 90%+ across ${qualDays} study days). Complete ${remainingQual} more qualifying quiz${remainingQual === 1 ? '' : 'zes'} with 90%+ to unlock Mastered status.`;
    } else if (!retentionVerified) {
      explanation = `Strong performance across ${attempts} assessments (${qualMastered} met 90%+). Because your qualifying quizzes were taken within 24 hours, complete one more qualifying quiz on a later day to verify retention.`;
    } else if (masteryScore < 75) {
      explanation = `Strong performance (${qualMastered} of ${attempts} met 90%+). Continue practising to raise mastery from ${masteryScore}/100 to 75+ for Mastered status.`;
    } else {
      explanation = `Strong performance across ${attempts} assessments (${latestAccuracy}% latest). Continue scheduled revision to maintain progress.`;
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
