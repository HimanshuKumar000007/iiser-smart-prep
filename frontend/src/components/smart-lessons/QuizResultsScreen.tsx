/**
 * QuizResultsScreen — Smart Quiz Results Screen (SLS Step 11)
 *
 * Shown immediately after quiz submission succeeds (quizFinished = true).
 * Two-phase rendering:
 *
 *   Phase 1 (instant): Computes all metrics from local attempt data
 *     - Score, accuracy, time, correct/wrong/skipped
 *     - Per-topic performance grouped from questions[]
 *     - Per-difficulty breakdown
 *     - Speed analysis (actual vs estimated time)
 *
 *   Phase 2 (async, ~1s): Fetches GET /api/sls/recommendations
 *     - Extracts the top recommendation for this chapter
 *     - Shows "Follow Recommendation" CTA if available
 *     - Gracefully degrades to "Back to Dashboard" only if fetch fails
 *
 * This component receives all data it needs from LessonReader via props —
 * no new backend endpoints, no database tables.
 */

import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, MinusCircle, Clock, Zap,
  TrendingUp, TrendingDown, Minus, Brain, ArrowRight,
  LayoutDashboard, RotateCcw, Target, BookOpen,
  ChevronDown, ChevronUp, Sparkles, Trophy, Lock, RefreshCw,
} from 'lucide-react';
import { formatTopicLabel } from '../../data/topicLabels';
import {
  buildConceptRevisionRoute,
  resolveConceptNavigationTarget,
} from '../../data/conceptNavigationMap';
import {
  classifyTopicPerformance,
  summarizeQuizTopicsByEvidence,
} from '../../data/topicClassification';
import {
  resolveUnifiedStudyRecommendations,
  type PlannedSessionSummary,
} from '../dashboard/learningState';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { SlsDashboardData } from '../../types/sls';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import { QuizAnswerReview } from './QuizAnswerReview';
import type { QuizQuestion } from '../../data/lessonContent';
import { freeLessonIds } from '../../data/lessons';
import { formatScopedAccuracyLabel, type ChapterSummaryContext, type TimingReliabilityReport } from '../../types/metrics';
import { cn, getApiBase } from '../../lib/utils';

// ── Types ─────────────────────────────────────────────────────────────

interface QuizAttemptData {
  questions: QuizQuestion[];
  /** null = skipped/unanswered */
  selectedAnswers: (number | null)[];
  /** time per question in seconds */
  questionTimes: number[];
  /** lesson meta */
  lessonId: string;
  lessonTitle: string;
  subject: string;
  /** Optional active-focus timing reliability report (excludes background/paused intervals) */
  timingReport?: TimingReliabilityReport | null;
  /** Optional authoritative submitted attempt ID */
  attemptId?: string | null;
  /** Optional per-question canonical option display order for this attempt */
  optionOrders?: Record<string, number[]>;
}

interface TopicRow {
  topicId: string;
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  accuracy: number;
  totalTime: number;
  avgEstimated: number;
  speedRatio: number;
}

export interface TopSLSRecommendation {
  actionType: string;
  chapterId: string | null;
  chapterTitle: string | null;
  topicId?: string | null;
  topicTitle?: string | null;
  difficulty?: string | null;
  accuracyScope?: string | null;
  accuracyLabel?: string | null;
  historicalOnly?: boolean;
  resolvedInLatestAttempt?: boolean;
  chapterSummary?: ChapterSummaryContext | null;
  urgency: string;
  evidence: { accuracy: number; questionCount?: number | null; latestAttemptAccuracy?: number | null } | null;
}

// ── Helpers ──────────────────────────────────────────────────────────

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  if (m === 0) return `${s}s`;
  return s === 0 ? `${m} min` : `${m}m ${s}s`;
}

function getScoreGrade(accuracy: number): { label: string; color: string; bg: string; border: string } {
  if (accuracy >= 90) return { label: 'Excellent',    color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/25' };
  if (accuracy >= 75) return { label: 'Good',         color: 'text-cyan-400',    bg: 'bg-cyan-500/10',    border: 'border-cyan-500/25'    };
  if (accuracy >= 55) return { label: 'Needs Work',   color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/25'   };
  return               { label: 'Critical Gap',  color: 'text-rose-400',    bg: 'bg-rose-500/10',    border: 'border-rose-500/25'    };
}

export function getSpeedLabel(ratio: number, accuracy?: number): { label: string; color: string; icon: React.ReactNode; note: string | null } {
  const acc = accuracy ?? 100;
  if (ratio < 0.15) {
    return {
      label: 'Quick pass',
      color: 'text-slate-300',
      icon: <Clock className="w-3.5 h-3.5" />,
      note: 'You completed this quiz faster than its estimated duration.',
    };
  }
  if (ratio < 0.8) {
    if (acc >= 85) return { label: 'Fast & Accurate', color: 'text-cyan-400',  icon: <Zap className="w-3.5 h-3.5" />, note: null };
    if (acc >= 70) return { label: 'Brisk pace',      color: 'text-cyan-300',  icon: <Zap className="w-3.5 h-3.5" />, note: null };
    return                { label: 'Fast pace',       color: 'text-amber-400', icon: <Zap className="w-3.5 h-3.5" />, note: null };
  }
  if (ratio <= 1.2) return { label: 'On Time', color: 'text-emerald-400', icon: <Minus className="w-3.5 h-3.5" />, note: null };
  if (acc >= 85) return    { label: 'Careful pace', color: 'text-cyan-300', icon: <Clock className="w-3.5 h-3.5" />, note: null };
  return                   { label: 'Slow',         color: 'text-amber-400', icon: <Clock className="w-3.5 h-3.5" />, note: null };
}

function formatRevisionDateShort(dateIst?: string | null, isoAt?: string | null): string | null {
  if (dateIst && /^\d{4}-\d{2}-\d{2}$/.test(dateIst)) {
    const parsed = new Date(`${dateIst}T00:00:00+05:30`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'short',
      });
    }
  }
  if (isoAt) {
    const parsed = new Date(isoAt);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'short',
      });
    }
  }
  return null;
}

function formatMissBreakdown(wrongCount: number, skippedCount: number, totalMissed: number): string {
  if (wrongCount > 0 && skippedCount > 0) {
    return `${wrongCount} wrong and ${skippedCount} skipped`;
  }
  if (skippedCount > 0) {
    return `${skippedCount} skipped question${skippedCount === 1 ? '' : 's'}`;
  }
  return `${totalMissed} wrong question${totalMissed === 1 ? '' : 's'}`;
}

// Compute the circumference path for the accuracy ring
const RING_RADIUS = 42;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function AccuracyRing({ accuracy, correctCount, totalQuestions }: { accuracy: number; correctCount: number; totalQuestions: number }) {
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - accuracy / 100);
  const grade = getScoreGrade(accuracy);
  const strokeColor =
    accuracy >= 90 ? '#10b981' :
    accuracy >= 75 ? '#06b6d4' :
    accuracy >= 55 ? '#f59e0b' : '#f43f5e';

  return (
    <div className="relative w-28 h-28 flex-shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        {/* Track */}
        <circle cx="50" cy="50" r={RING_RADIUS} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
        {/* Progress */}
        <circle
          cx="50" cy="50" r={RING_RADIUS}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
          style={{ filter: `drop-shadow(0 0 6px ${strokeColor}55)` }}
        />
      </svg>
      {/* Centre text — keeps ring concise without duplicating the top status badge */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn('text-2xl font-display font-black leading-none', grade.color)}>
          {Math.round(accuracy)}%
        </span>
        <span className="text-[10px] text-white/45 font-bold tracking-wider mt-1">
          {correctCount}/{totalQuestions} Qs
        </span>
      </div>
    </div>
  );
}

// ── Recommendation action label + CTA text ────────────────────────────

function actionCTA(actionType: string): { label: string; destination: string } {
  switch (actionType) {
    case 'REVISE_CHAPTER':      return { label: 'Revise Chapter',   destination: 'lesson'  };
    case 'RETRY_CHAPTER_QUIZ':  return { label: 'Retry This Quiz',  destination: 'quiz'    };
    case 'PRACTICE_TOPIC':      return { label: 'Practice Topics',  destination: 'lesson'  };
    case 'PRACTICE_DIFFICULTY': return { label: 'Practice More',    destination: 'lesson'  };
    case 'CONTINUE_LEARNING':
    default:                    return { label: 'Continue Learning', destination: 'next'   };
  }
}

// ── Main Component ─────────────────────────────────────────────────────

interface Props {
  attempt: QuizAttemptData;
  isPro?: boolean;
  studyPlanContext?: {
    dashboardData?: DashboardData | null;
    slsData?: SlsDashboardData | null;
    plan?: StudentActionPlan | null;
    planReady?: boolean;
    todaySessions?: PlannedSessionSummary[];
    overdueSessions?: PlannedSessionSummary[];
    weekSessions?: PlannedSessionSummary[];
  } | null;
  onNavigate?: (view: string) => void;
  onRetakeQuiz?: () => void;
}

export function resolveQuizGuidanceState(params: {
  lessonId: string;
  lessonTitle: string;
  correctCount: number;
  totalQuestions: number;
  wrongOrSkippedCount: number;
  wrongCount?: number;
  skippedCount?: number;
  hardQuestionCount?: number;
  speedRatio?: number;
  timingUnverified?: boolean;
  latestAccuracy: number;
  slsRec: TopSLSRecommendation | null;
  chapterContext: ChapterSummaryContext | null;
  topicStats?: Array<{ topicId: string; wrong: number; skipped: number }>;
  slsUnavailable?: boolean;
  isPro?: boolean;
}) {
  const {
    lessonId,
    lessonTitle,
    correctCount,
    totalQuestions,
    wrongOrSkippedCount,
    wrongCount = wrongOrSkippedCount,
    skippedCount = 0,
    hardQuestionCount = 0,
    speedRatio,
    timingUnverified = false,
    latestAccuracy,
    slsRec: rawSlsRec,
    chapterContext: rawChapterContext,
    topicStats = [],
    slsUnavailable = false,
    isPro = false,
  } = params;

  // Invariants 1 & 2: NEVER allow another chapter's recommendation or summary to contaminate this quiz result.
  const slsRec = rawSlsRec && (!rawSlsRec.chapterId || rawSlsRec.chapterId === lessonId) ? rawSlsRec : null;
  const chapterContext = rawChapterContext && (!rawChapterContext.chapterId || rawChapterContext.chapterId === lessonId)
    ? rawChapterContext
    : null;
  const validRecSummary = slsRec?.chapterSummary && (!slsRec.chapterSummary.chapterId || slsRec.chapterSummary.chapterId === lessonId)
    ? slsRec.chapterSummary
    : null;

  const isCleanAttempt = wrongOrSkippedCount === 0;
  const effectiveChapterSummary = chapterContext ?? validRecSummary;
  const cumulativeAcc = effectiveChapterSummary?.cumulativeChapterAccuracy ?? null;
  const attemptTotal = effectiveChapterSummary?.attempts ?? null;
  const masteryScore = typeof effectiveChapterSummary?.masteryScore === 'number'
    ? Math.round(effectiveChapterSummary.masteryScore)
    : null;
  const masteryLabel = effectiveChapterSummary?.masteryLabel ?? null;
  const nextRevisionLabel = formatRevisionDateShort(
    effectiveChapterSummary?.nextRevisionDateIst,
    effectiveChapterSummary?.nextRevisionAt
  );
  const nextRevisionNote = nextRevisionLabel ? `Next revision: ${nextRevisionLabel}` : null;
  const prevCorrect = effectiveChapterSummary?.previousAttemptCorrect ?? null;
  const prevTotal = effectiveChapterSummary?.previousAttemptTotal ?? null;
  const isComparablePrev = Boolean(
    prevCorrect != null &&
    prevTotal != null &&
    prevTotal > 0 &&
    prevTotal === totalQuestions &&
    effectiveChapterSummary?.isComparablePrevious !== false &&
    (attemptTotal == null || attemptTotal > 1)
  );
  const comparableDelta = isComparablePrev
    ? (typeof effectiveChapterSummary?.comparableDeltaCorrect === 'number'
        ? effectiveChapterSummary.comparableDeltaCorrect
        : correctCount - prevCorrect!)
    : null;
  const prevAccRaw = isComparablePrev ? (prevCorrect! / prevTotal!) * 100 : null;
  const accDeltaPts = prevAccRaw !== null ? Number((latestAccuracy - prevAccRaw).toFixed(1)) : null;
  const comparisonNote =
    isComparablePrev && comparableDelta != null && prevCorrect != null && prevTotal != null
      ? comparableDelta < 0
        ? `You answered ${Math.abs(comparableDelta)} fewer question${Math.abs(comparableDelta) === 1 ? '' : 's'} correctly than in your previous attempt (${prevCorrect}/${prevTotal} → ${correctCount}/${totalQuestions}${accDeltaPts !== null ? `, ${accDeltaPts.toFixed(1)} percentage points` : ''}).`
        : comparableDelta > 0
          ? `Up ${comparableDelta} question${comparableDelta === 1 ? '' : 's'} from ${prevCorrect}/${prevTotal} on your previous attempt${accDeltaPts !== null ? ` (+${accDeltaPts.toFixed(1)} percentage points)` : ''}.`
          : `Your accuracy remained consistent with your previous attempt (${prevCorrect}/${prevTotal}).`
      : null;
  const missedTopicNames = topicStats
    .filter(t => t.wrong > 0 || t.skipped > 0)
    .map(t => formatTopicLabel(t.topicId));

  const isTargetOtherChapter = Boolean(slsRec?.chapterId && slsRec.chapterId !== lessonId);
  const isProLockedTarget = Boolean(
    isTargetOtherChapter && slsRec?.chapterId && !isPro && !freeLessonIds.has(slsRec.chapterId)
  );
  const targetChapterTitle = slsRec?.chapterTitle || null;
  const proGateNote = isProLockedTarget
    ? `${targetChapterTitle || 'The next chapter'} requires SmartPrep Pro. You can revisit ${lessonTitle} or follow your free study plan.`
    : null;

  const matchedTopicLocal = slsRec?.topicId
    ? topicStats.find(t => t.topicId === slsRec.topicId) ?? null
    : null;
  const isTopicGotRightToday = Boolean(
    slsRec?.actionType === 'PRACTICE_TOPIC' &&
    (slsRec.historicalOnly ||
      slsRec.resolvedInLatestAttempt ||
      (matchedTopicLocal && matchedTopicLocal.wrong === 0 && matchedTopicLocal.skipped === 0))
  );
  const topicDisplayName =
    slsRec?.topicTitle ||
    (slsRec?.topicId ? formatTopicLabel(slsRec.topicId) : null);
  const missSummary = formatMissBreakdown(wrongCount, skippedCount, wrongOrSkippedCount);
  const quickPassNote =
    !timingUnverified && typeof speedRatio === 'number' && speedRatio < 0.15
      ? ' You completed this quiz faster than its estimated duration.'
      : '';

  if (isCleanAttempt && (!slsRec || slsRec.actionType === 'CONTINUE_LEARNING' || isTopicGotRightToday)) {
    const isFirstCleanAttempt = attemptTotal === 1 || (attemptTotal == null && !isTopicGotRightToday);
    const headline = isFirstCleanAttempt
      ? `Excellent first attempt! — ${correctCount}/${totalQuestions}`
      : `Excellent work — ${correctCount}/${totalQuestions}`;

    let body: string;
    if (isFirstCleanAttempt) {
      const hardDetail =
        hardQuestionCount > 0
          ? `, including ${hardQuestionCount} hard question${hardQuestionCount === 1 ? '' : 's'}`
          : '';
      const masteryDetail =
        masteryScore != null
          ? ` Your chapter mastery is ${masteryScore}/100${masteryLabel ? ` (${masteryLabel})` : ''} after 1 attempt — a follow-up check after revision confirms retention.`
          : ' Complete a scheduled revision check later to confirm retention.';
      body = `You answered all ${totalQuestions} questions correctly in ${lessonTitle}${hardDetail}.${masteryDetail}${quickPassNote}`;
    } else if (comparableDelta != null && comparableDelta > 0 && prevCorrect != null && prevTotal != null) {
      const cumTail =
        cumulativeAcc != null && Math.round(cumulativeAcc) < 100
          ? ` Your cumulative chapter accuracy is ${Math.round(cumulativeAcc)}% across ${attemptTotal} attempts.`
          : '';
      body = `You answered every question correctly in this attempt — up ${comparableDelta} question${comparableDelta === 1 ? '' : 's'} from ${prevCorrect}/${prevTotal} on your previous attempt.${cumTail}${quickPassNote}`;
    } else if (cumulativeAcc != null && attemptTotal != null && attemptTotal > 1 && Math.round(cumulativeAcc) < 100) {
      body = `You answered every question correctly in this attempt. Your cumulative chapter accuracy is ${Math.round(cumulativeAcc)}% across ${attemptTotal} attempts.${quickPassNote}`;
    } else {
      body = `You answered every question correctly in ${lessonTitle}${attemptTotal != null && attemptTotal > 1 ? ` across ${attemptTotal} attempts` : ''}. You can review any explanation below or continue your study plan.${quickPassNote}`;
    }

    const historicalNote =
      isTopicGotRightToday && slsRec?.evidence
        ? `${formatScopedAccuracyLabel({
            scope: 'TOPIC',
            topicTitle: topicDisplayName,
            cumulative: true,
          })}${Math.round(slsRec.evidence.accuracy)}% — You got this concept right today. Revisit it later to strengthen retention.`
        : null;

    const canContinueToNextChapter = Boolean(
      isFirstCleanAttempt &&
      slsRec?.actionType === 'CONTINUE_LEARNING' &&
      isTargetOtherChapter &&
      slsRec.chapterId &&
      targetChapterTitle
    );

    const primaryCtaLabel = canContinueToNextChapter
      ? isProLockedTarget
        ? `Unlock ${targetChapterTitle} (Pro)`
        : `Continue with ${targetChapterTitle}`
      : isFirstCleanAttempt
        ? 'View My Path'
        : 'Continue My Study Plan';
    const primaryRoute = canContinueToNextChapter
      ? isProLockedTarget
        ? 'pricing'
        : `/smart-lessons/${slsRec!.chapterId}`
      : 'path';

    return {
      mode: 'CLEAN_PLAN_FIRST' as const,
      headline,
      body,
      historicalNote,
      comparisonNote: isFirstCleanAttempt ? null : comparisonNote,
      nextRevisionNote,
      proGateNote: canContinueToNextChapter ? proGateNote : null,
      primaryCtaLabel,
      primaryRoute,
      secondaryCtaLabel: 'Review Answers',
      scopedLabel: null as string | null,
      slsUnavailable,
      isProLockedTarget: canContinueToNextChapter ? isProLockedTarget : false,
      slsErrorMessage: slsUnavailable
        ? "Your quiz was saved. We're having trouble updating your insights."
        : null,
    };
  }

  if (slsRec) {
    const explicitScope = slsRec.accuracyScope || (
      slsRec.actionType === 'PRACTICE_TOPIC' ? 'TOPIC' :
      slsRec.actionType === 'PRACTICE_DIFFICULTY' ? 'DIFFICULTY' :
      slsRec.actionType === 'CONTINUE_LEARNING' ? 'SYLLABUS' :
      'CHAPTER'
    );
    const scopedLabel = slsRec.evidence
      ? explicitScope === 'DIFFICULTY' && slsRec.difficulty
        ? `${slsRec.difficulty.charAt(0).toUpperCase() + slsRec.difficulty.slice(1)} question accuracy: `
        : formatScopedAccuracyLabel({
            scope: explicitScope,
            chapterTitle: slsRec.chapterTitle,
            topicTitle: topicDisplayName,
            difficulty: slsRec.difficulty,
            currentLessonId: lessonId,
            targetChapterId: slsRec.chapterId,
            cumulative: true,
          })
      : null;

    const headline =
      slsRec.actionType === 'PRACTICE_DIFFICULTY'
        ? `Practice more ${slsRec.difficulty || 'targeted'} questions`
        : slsRec.actionType === 'PRACTICE_TOPIC' && topicDisplayName
          ? `Focus on ${topicDisplayName} in ${slsRec.chapterTitle || lessonTitle}`
          : slsRec.chapterTitle && slsRec.chapterId !== lessonId
            ? `${actionCTA(slsRec.actionType).label}: ${slsRec.chapterTitle}`
            : `${actionCTA(slsRec.actionType).label} for ${lessonTitle}`;

    let body = '';
    if (slsRec.actionType === 'REVISE_CHAPTER') {
      body = latestAccuracy < 55
        ? `This attempt scored ${Math.round(latestAccuracy)}% (${missSummary}) — revise core definitions and worked examples in ${lessonTitle} before retrying.`
        : `You scored ${correctCount}/${totalQuestions} (${Math.round(latestAccuracy)}%, ${missSummary}). Re-read the core concepts and formula summary, then check your missed answers below.`;
    } else if (slsRec.actionType === 'RETRY_CHAPTER_QUIZ') {
      body = `You had ${missSummary} in this attempt. Review the explanations below, then re-attempt this quiz — aim for 80%+ as your pass target (90%+ across 3 qualifying attempts over 2+ study days unlocks Mastered status).`;
    } else if (slsRec.actionType === 'PRACTICE_TOPIC') {
      body = matchedTopicLocal && (matchedTopicLocal.wrong > 0 || matchedTopicLocal.skipped > 0)
        ? matchedTopicLocal.skipped === 0
          ? `You missed ${matchedTopicLocal.wrong} question${matchedTopicLocal.wrong === 1 ? '' : 's'} in ${topicDisplayName || 'this concept'} on this attempt. Review those explanations below.`
          : `You had ${formatMissBreakdown(matchedTopicLocal.wrong, matchedTopicLocal.skipped, matchedTopicLocal.wrong + matchedTopicLocal.skipped)} in ${topicDisplayName || 'this concept'} on this attempt. Review those explanations below.`
        : `You answered ${topicDisplayName || 'this concept'} correctly today, though earlier attempts place its cumulative topic accuracy at ${Math.round(slsRec.evidence?.accuracy ?? 0)}%.`;
    } else if (slsRec.actionType === 'PRACTICE_DIFFICULTY') {
      body = wrongOrSkippedCount === 0
        ? `Across your ${slsRec.difficulty || 'targeted'} difficulty questions${slsRec.evidence?.questionCount ? ` (${slsRec.evidence.questionCount} attempted across quiz history)` : ''}, your cumulative question accuracy is ${Math.round(slsRec.evidence?.accuracy ?? 0)}% — reinforce these to lock in mastery.`
        : `Focus on ${slsRec.difficulty || 'targeted'} difficulty questions (${missSummary} in this quiz${slsRec.evidence?.questionCount ? `; ${Math.round(slsRec.evidence?.accuracy ?? 0)}% across ${slsRec.evidence.questionCount} ${slsRec.difficulty || 'targeted'} Qs total` : ''}).`;
    } else if (wrongOrSkippedCount > 0) {
      if (latestAccuracy >= 85) {
        body = `Strong score (${correctCount}/${totalQuestions}, ${Math.round(latestAccuracy)}%). Check the ${missSummary} below before moving forward.`;
      } else if (latestAccuracy >= 55) {
        body = `You scored ${correctCount}/${totalQuestions} (${Math.round(latestAccuracy)}%) with ${missSummary}. Review those explanations below, then continue your study plan.`;
      } else {
        body = `This attempt scored ${correctCount}/${totalQuestions} (${Math.round(latestAccuracy)}%) with ${missSummary}. Revisit the core lesson sections in ${lessonTitle} before moving on.`;
      }
    } else {
      body = 'Clean attempt! Move on to the next session in your study plan.';
    }

    const primaryCtaLabel = isProLockedTarget
      ? `Unlock ${targetChapterTitle || 'Next Chapter'} (Pro)`
      : actionCTA(slsRec.actionType).label;
    const primaryRoute = isProLockedTarget
      ? 'pricing'
      : slsRec.chapterId
        ? `/smart-lessons/${slsRec.chapterId}`
        : 'path';

    return {
      mode: 'SLS_RECOMMENDATION' as const,
      headline,
      body,
      historicalNote: null as string | null,
      comparisonNote,
      nextRevisionNote,
      proGateNote,
      primaryCtaLabel,
      primaryRoute,
      secondaryCtaLabel: 'Study Plan',
      scopedLabel,
      cumulativeAcc,
      attemptTotal,
      topicDisplayName,
      slsUnavailable,
      isProLockedTarget,
      slsErrorMessage: slsUnavailable
        ? "Your quiz was saved. We're having trouble updating your insights."
        : null,
    };
  }

  return {
    mode: 'FALLBACK' as const,
    headline: wrongOrSkippedCount > 0
      ? latestAccuracy >= 80
        ? `Good work — ${correctCount} out of ${totalQuestions}`
        : `Review ${missSummary} in ${lessonTitle}`
      : `Clean quiz attempt in ${lessonTitle}`,
    body: wrongOrSkippedCount > 0
      ? latestAccuracy < 55
        ? `You scored ${correctCount}/${totalQuestions} (${Math.round(latestAccuracy)}%) — ${missSummary} in ${lessonTitle}. Revise the core definitions and worked examples before retrying.`
        : latestAccuracy >= 80 && missedTopicNames.length > 0
          ? `You scored ${correctCount}/${totalQuestions} (${Math.round(latestAccuracy)}%) in ${lessonTitle}. ${missedTopicNames.length === 1 ? 'One concept is' : `${missedTopicNames.length} concepts are`} worth revisiting before your next assessment: ${missedTopicNames.slice(0, 3).join(', ')}.${cumulativeAcc != null && attemptTotal != null && attemptTotal > 1 ? ` Across ${attemptTotal} attempts in this chapter, your accuracy is ${Math.round(cumulativeAcc)}%.` : ''}`
          : `You scored ${correctCount}/${totalQuestions} (${Math.round(latestAccuracy)}%) in ${lessonTitle}${skippedCount > 0 ? ` (${missSummary})` : ''}. Review those solutions below before moving on.`
      : `You answered every question correctly in ${lessonTitle}. Head back to your study plan or review solutions below.`,
    historicalNote: null as string | null,
    comparisonNote,
    nextRevisionNote,
    missedTopicNames,
    proGateNote: null as string | null,
    primaryCtaLabel: wrongOrSkippedCount > 0
      ? `Review ${wrongOrSkippedCount} Mistake${wrongOrSkippedCount === 1 ? '' : 's'}`
      : 'Continue My Study Plan',
    primaryRoute: wrongOrSkippedCount > 0 ? '#quiz-answer-review-section' : 'path',
    secondaryCtaLabel: wrongOrSkippedCount > 0 ? 'Practise These Concepts' : 'Retry Quiz',
    scopedLabel: null as string | null,
    slsUnavailable,
    isProLockedTarget: false,
    slsErrorMessage: slsUnavailable
      ? "Your quiz was saved. We're having trouble updating your insights."
      : null,
  };
}

export function QuizResultsScreen({ attempt, isPro = false, studyPlanContext = null, onNavigate, onRetakeQuiz }: Props) {
  const { questions, selectedAnswers, questionTimes, lessonId, lessonTitle, subject, timingReport } = attempt;

  // ── Phase 1: Instant local metrics ───────────────────────────────────

  const metrics = useMemo(() => {
    let correct = 0, wrong = 0, skipped = 0;
    let totalTime = 0, totalEstimated = 0;

    const topicMap: Record<string, { total: number; correct: number; wrong: number; skipped: number; time: number; estimated: number }> = {};
    const diffMap: Record<string, { total: number; correct: number; time: number; estimated: number }> = {};

    questions.forEach((q, i) => {
      const sel = selectedAnswers[i];
      const t = questionTimes[i] ?? 0;
      totalTime += t;
      totalEstimated += q.estimatedTimeSeconds;

      // outcome
      if (sel === null || sel === undefined) {
        skipped++;
      } else if (sel === q.correctAnswerIndex) {
        correct++;
      } else {
        wrong++;
      }

      // topic rollup
      if (!topicMap[q.topicId]) topicMap[q.topicId] = { total: 0, correct: 0, wrong: 0, skipped: 0, time: 0, estimated: 0 };
      topicMap[q.topicId].total++;
      topicMap[q.topicId].time += t;
      topicMap[q.topicId].estimated += q.estimatedTimeSeconds;
      if (sel === null || sel === undefined) topicMap[q.topicId].skipped++;
      else if (sel === q.correctAnswerIndex) topicMap[q.topicId].correct++;
      else topicMap[q.topicId].wrong++;

      // difficulty rollup
      if (!diffMap[q.difficulty]) diffMap[q.difficulty] = { total: 0, correct: 0, time: 0, estimated: 0 };
      diffMap[q.difficulty].total++;
      diffMap[q.difficulty].time += t;
      diffMap[q.difficulty].estimated += q.estimatedTimeSeconds;
      if (sel === q.correctAnswerIndex) diffMap[q.difficulty].correct++;
    });

    const accuracy = questions.length > 0 ? (correct / questions.length) * 100 : 0;
    const speedRatio = totalEstimated > 0 ? totalTime / totalEstimated : 1;

    const topics: TopicRow[] = Object.entries(topicMap).map(([topicId, d]) => ({
      topicId,
      total: d.total,
      correct: d.correct,
      wrong: d.wrong,
      skipped: d.skipped,
      accuracy: d.total > 0 ? (d.correct / d.total) * 100 : 0,
      totalTime: d.time,
      avgEstimated: d.estimated / d.total,
      speedRatio: d.estimated > 0 ? d.time / d.estimated : 1,
    })).sort((a, b) => a.accuracy - b.accuracy); // weakest first

    return {
      correct, wrong, skipped,
      totalTime, totalEstimated,
      accuracy, speedRatio,
      topics,
      diffMap,
    };
  }, [questions, selectedAnswers, questionTimes]);

  // ── Phase 2: Async SLS recommendation fetch ───────────────────────────

  const [slsRec, setSlsRec] = useState<TopSLSRecommendation | null>(null);
  const [chapterContext, setChapterContext] = useState<ChapterSummaryContext | null>(null);
  const [nextGlobalRec, setNextGlobalRec] = useState<TopSLSRecommendation | null>(null);
  const [slsLoading, setSlsLoading] = useState(true);
  const [slsUnavailable, setSlsUnavailable] = useState(false);
  const [slsRetryNonce, setSlsRetryNonce] = useState(0);
  const fetchSeqRef = React.useRef(0);

  useEffect(() => {
    const reqSeq = ++fetchSeqRef.current;
    const controller = new AbortController();
    let cancelled = false;
    const token = localStorage.getItem('IAT_TOKEN');

    // Clear prior chapter state immediately so rapid chapter/account switches never flash stale recommendations
    setSlsRec(null);
    setChapterContext(null);
    setNextGlobalRec(null);

    if (!token) { setSlsLoading(false); return; }

    setSlsLoading(true);
    setSlsUnavailable(false);
    const API_BASE = getApiBase();
    const qs = new URLSearchParams({ chapterId: lessonId });
    if (attempt.attemptId) qs.set('attemptId', attempt.attemptId);

    fetch(`${API_BASE}/api/sls/recommendations?${qs.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
      cache: 'no-store',
    })
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (cancelled || reqSeq !== fetchSeqRef.current || localStorage.getItem('IAT_TOKEN') !== token) return;
        if (!data) {
          setSlsUnavailable(true);
          setSlsLoading(false);
          return;
        }
        // Only accept chapterContext if it strictly matches this chapter (and subject when present)
        const rawCtx: ChapterSummaryContext | null =
          data.chapterContext ||
          (data.chapterSummaries && data.chapterSummaries[lessonId]) ||
          null;
        const validCtx = rawCtx && rawCtx.chapterId === lessonId && (!subject || !rawCtx.subject || rawCtx.subject === subject)
          ? rawCtx
          : null;
        if (validCtx) setChapterContext(validCtx);

        // Strictly scope chapter recommendation — NEVER fall back to data.recommendations[0] from another subject/chapter!
        const chapterList = Array.isArray(data.chapterRecommendations)
          ? data.chapterRecommendations
          : Array.isArray(data.recommendations)
            ? data.recommendations
            : [];
        const forThisChapter = chapterList.find(
          (r: any) =>
            r &&
            r.chapterId === lessonId &&
            (!subject || !r.subject || r.subject === subject)
        ) || null;

        if (forThisChapter) {
          setSlsRec({
            actionType: forThisChapter.actionType,
            chapterId: forThisChapter.chapterId,
            chapterTitle: forThisChapter.chapterTitle ?? lessonTitle,
            topicId: forThisChapter.topicId ?? null,
            topicTitle: forThisChapter.topicTitle ?? (forThisChapter.topicId ? formatTopicLabel(forThisChapter.topicId) : null),
            difficulty: forThisChapter.difficulty ?? null,
            accuracyScope: forThisChapter.accuracyScope ?? null,
            accuracyLabel: forThisChapter.accuracyLabel ?? null,
            historicalOnly: Boolean(forThisChapter.historicalOnly),
            resolvedInLatestAttempt: Boolean(forThisChapter.resolvedInLatestAttempt),
            chapterSummary: validCtx ?? (forThisChapter.chapterSummary?.chapterId === lessonId ? forThisChapter.chapterSummary : null),
            urgency: forThisChapter.urgency,
            evidence: forThisChapter.evidence ?? null,
          });
        } else {
          setSlsRec(null);
        }

        // Preserve cross-subject next activity strictly in a separate optional slot
        const globalOther =
          (data.nextGlobalRecommendation && data.nextGlobalRecommendation.chapterId !== lessonId ? data.nextGlobalRecommendation : null) ||
          null;
        if (globalOther && globalOther.chapterId) {
          setNextGlobalRec({
            actionType: globalOther.actionType,
            chapterId: globalOther.chapterId,
            chapterTitle: globalOther.chapterTitle ?? globalOther.chapterId,
            topicId: globalOther.topicId ?? null,
            topicTitle: globalOther.topicTitle ?? null,
            difficulty: globalOther.difficulty ?? null,
            accuracyScope: globalOther.accuracyScope ?? null,
            accuracyLabel: globalOther.accuracyLabel ?? null,
            historicalOnly: Boolean(globalOther.historicalOnly),
            resolvedInLatestAttempt: Boolean(globalOther.resolvedInLatestAttempt),
            chapterSummary: null,
            urgency: globalOther.urgency,
            evidence: null,
          });
        }
        setSlsLoading(false);
      })
      .catch(() => {
        if (!cancelled && reqSeq === fetchSeqRef.current) {
          setSlsUnavailable(true);
          setSlsLoading(false);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [lessonId, lessonTitle, subject, attempt.attemptId, slsRetryNonce]);

  const effectiveChapterSummary = chapterContext ?? (slsRec?.chapterSummary?.chapterId === lessonId ? slsRec.chapterSummary : null);
  const resolvedNextRevisionLabel = formatRevisionDateShort(
    effectiveChapterSummary?.nextRevisionDateIst,
    effectiveChapterSummary?.nextRevisionAt
  );
  const hardQuestionCount = metrics.diffMap.hard?.total ?? 0;

  // ── Navigation helpers ────────────────────────────────────────────────

  const [showTopics, setShowTopics] = useState(false);

  function handleRecommendation(overrideRoute?: string) {
    if (overrideRoute === 'pricing') {
      onNavigate?.('pricing');
      return;
    }
    if (overrideRoute === 'path') {
      onNavigate?.('path');
      return;
    }
    if (overrideRoute && overrideRoute.startsWith('/smart-lessons/')) {
      onNavigate?.(overrideRoute);
      return;
    }
    if (!slsRec?.chapterId) {
      if (slsRec?.actionType === 'PRACTICE_DIFFICULTY') {
        onNavigate?.(lessonId ? `mock_tests:quick:${lessonId}` : 'weak_areas');
        return;
      }
      onNavigate?.('dashboard');
      return;
    }
    if (!isPro && slsRec.chapterId !== lessonId && !freeLessonIds.has(slsRec.chapterId)) {
      onNavigate?.('pricing');
      return;
    }
    const dest = actionCTA(slsRec.actionType).destination;
    if (dest === 'quiz')   onNavigate?.(`/smart-lessons/${slsRec.chapterId}::quiz`);
    else if (dest === 'lesson') onNavigate?.(`/smart-lessons/${slsRec.chapterId}`);
    else onNavigate?.('smart_lessons');
  }

  const grade = getScoreGrade(metrics.accuracy);
  const speed = getSpeedLabel(metrics.speedRatio, metrics.accuracy);

  // ── Render ────────────────────────────────────────────────────────────

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-2xl mx-auto w-full space-y-5 pb-24 px-1"
    >
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-6 rounded-3xl bg-gradient-to-br from-[#0D0F20] via-[#0A0C18] to-[#0D0F20] border border-white/10 relative overflow-hidden">
        {/* Ambient glow */}
        <div className={cn(
          'absolute -top-32 -right-32 w-72 h-72 blur-[120px] rounded-full pointer-events-none opacity-40',
          metrics.accuracy >= 75 ? 'bg-emerald-500/30' : metrics.accuracy >= 55 ? 'bg-amber-500/25' : 'bg-rose-500/25',
        )} />

        {/* Accuracy Ring */}
        <div className="relative z-10 flex-shrink-0">
          <AccuracyRing accuracy={metrics.accuracy} correctCount={metrics.correct} totalQuestions={questions.length} />
        </div>

        {/* Score info */}
        <div className="relative z-10 flex-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <span className={cn(
              'text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border',
              grade.color, grade.bg, grade.border,
            )}>
              {grade.label}
            </span>
            {metrics.accuracy >= 80 && (
              <span className="text-[10px] font-bold text-white/30 flex items-center gap-1">
                <Trophy className="w-3 h-3 text-amber-400" /> Great work!
              </span>
            )}
          </div>

          <h2 className="text-3xl font-display font-black text-white leading-none mb-1">
            {metrics.correct}{' '}
            <span className="text-white/25 text-xl font-bold">/ {questions.length}</span>
          </h2>
          <p className="text-sm text-white/40 mb-4">{lessonTitle} · {subject}</p>

          {/* Stat row */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2">
            <div className="flex items-center gap-1.5 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span className="font-bold text-emerald-400">{metrics.correct}</span>
              <span className="text-white/35">correct</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span className="font-bold text-rose-400">{metrics.wrong}</span>
              <span className="text-white/35">wrong</span>
            </div>
            {metrics.skipped > 0 && (
              <div className="flex items-center gap-1.5 text-sm">
                <MinusCircle className="w-4 h-4 text-white/30 flex-shrink-0" />
                <span className="font-bold text-white/50">{metrics.skipped}</span>
                <span className="text-white/35">skipped</span>
              </div>
            )}
            {timingReport && !timingReport.shouldEvaluateSpeedLabel ? (
              <div className="flex items-center gap-1.5 text-sm text-white/60">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-bold">Timing unverified</span>
                <span className="text-white/35 text-xs">({formatTime(metrics.totalTime)} elapsed)</span>
              </div>
            ) : (
              <div className={cn('flex items-center gap-1.5 text-sm', speed.color)}>
                {speed.icon}
                <span className="font-bold">{speed.label}</span>
                <span className="text-white/35 text-xs">
                  ({formatTime(metrics.totalTime)}{timingReport?.excludedBackgroundSeconds ? ' active' : ' total'})
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Topic Performance ────────────────────────────────────────────── */}
      {metrics.topics.length > 0 && (
        <div className="rounded-2xl bg-white/[0.03] border border-white/8 overflow-hidden">
          <button
            onClick={() => setShowTopics(v => !v)}
            className="w-full flex items-center justify-between p-4 hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                <Target className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <span className="text-sm font-bold text-white">Topic Performance</span>
            </div>
            <div className="flex items-center gap-3">
              {/* Quick summary pills */}
              {(() => {
                const ev = summarizeQuizTopicsByEvidence(metrics.topics);
                const weaknessTotal = ev.developingWeaknessCount + ev.confirmedWeaknessCount;
                const positiveTotal = ev.earlyStrengthCount + ev.demonstratedMasteryCount;
                return (
                  <>
                    {ev.needsReviewCount > 0 && (
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                        {ev.needsReviewCount} needs review
                      </span>
                    )}
                    {weaknessTotal > 0 && (
                      <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full">
                        {weaknessTotal} {weaknessTotal === 1 ? 'weakness' : 'weaknesses'}
                      </span>
                    )}
                    {positiveTotal > 0 && (
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        {positiveTotal} {ev.demonstratedMasteryCount > 0 ? 'strong / mastered' : 'early strength'}
                      </span>
                    )}
                  </>
                );
              })()}
              {showTopics
                ? <ChevronUp className="w-4 h-4 text-white/30" />
                : <ChevronDown className="w-4 h-4 text-white/30" />
              }
            </div>
          </button>

          <AnimatePresence>
            {showTopics && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 space-y-2.5 border-t border-white/5 pt-3">
                  {metrics.topics.map(topic => {
                    const topicAccuracy = Math.round(topic.accuracy);
                    const topicSpeed = getSpeedLabel(topic.speedRatio, topic.accuracy);
                    const badge = classifyTopicPerformance({
                      accuracy: topic.accuracy,
                      questionsAttempted: topic.total,
                      attemptCount: 1,
                      missedInLatest: topic.wrong + topic.skipped > 0,
                    });
                    const navTarget = resolveConceptNavigationTarget({
                      subject,
                      chapterId: lessonId,
                      topicId: topic.topicId,
                    });
                    const badgeToneClass =
                      badge.tone === 'emerald'
                        ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25'
                        : badge.tone === 'cyan'
                          ? 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25'
                          : badge.tone === 'rose'
                            ? 'text-rose-300 bg-rose-500/10 border-rose-500/25'
                            : badge.tone === 'orange'
                              ? 'text-orange-300 bg-orange-500/10 border-orange-500/25'
                              : 'text-amber-300 bg-amber-500/10 border-amber-500/25';
                    const barColor =
                      topicAccuracy >= 80 ? 'bg-emerald-500' :
                      topicAccuracy >= 55 ? 'bg-amber-400' : 'bg-rose-500';

                    return (
                      <div key={topic.topicId} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0 flex-wrap">
                            <span className="text-xs font-semibold text-white/80 truncate capitalize">
                              {formatTopicLabel(topic.topicId)}
                            </span>
                            <span
                              title={badge.shortDescription}
                              className={cn(
                                'text-[10px] font-bold px-2 py-0.5 rounded-full border',
                                badgeToneClass
                              )}
                            >
                              {badge.label}
                            </span>
                            <span className={cn('text-[10px] flex items-center gap-0.5', topicSpeed.color)}>
                              {topicSpeed.icon}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5 flex-shrink-0 ml-2">
                            <span className="text-[10px] text-white/35">
                              {topic.correct}/{topic.total}
                            </span>
                            <span className={cn(
                              'text-xs font-black',
                              topicAccuracy >= 80 ? 'text-emerald-400' :
                              topicAccuracy >= 55 ? 'text-amber-400' : 'text-rose-400',
                            )}>
                              {topicAccuracy}%
                            </span>
                            {onNavigate && (topic.wrong + topic.skipped > 0) && (
                              navTarget.exactMatch ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onNavigate(
                                      buildConceptRevisionRoute({
                                        subject,
                                        chapterId: lessonId,
                                        topicId: topic.topicId,
                                      })
                                    )
                                  }
                                  className="text-[10px] font-bold text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                                >
                                  Review Concept
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    document.getElementById('quiz-answer-review-section')?.scrollIntoView({ behavior: 'smooth' });
                                  }}
                                  className="text-[10px] font-bold text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                                >
                                  View Explanations
                                </button>
                              )
                            )}
                          </div>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${topicAccuracy}%` }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className={cn('h-full rounded-full', barColor)}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* ── Speed & Difficulty Snapshot ──────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-3">
        {/* Speed card */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/8">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-3">Speed</p>
          <div className="flex items-end gap-2 mb-2">
            {timingReport && !timingReport.shouldEvaluateSpeedLabel ? (
              <span className="text-base font-display font-black text-amber-300">Inactivity detected</span>
            ) : (
              <span className={cn('text-xl font-display font-black', speed.color)}>{speed.label}</span>
            )}
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="text-white/35">{timingReport ? 'Active quiz time' : 'Your time'}</span>
              <span className="text-white/60 font-semibold">{formatTime(metrics.totalTime)}</span>
            </div>
            {timingReport && timingReport.excludedBackgroundSeconds >= 10 && (
              <div className="flex justify-between text-[11px]">
                <span className="text-white/35">Idle excluded</span>
                <span className="text-cyan-300/80 font-semibold">{formatTime(timingReport.excludedBackgroundSeconds)}</span>
              </div>
            )}
            <div className="flex justify-between text-[11px]">
              <span className="text-white/35">Expected</span>
              <span className="text-white/60 font-semibold">{formatTime(metrics.totalEstimated)}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-white/35">Ratio</span>
              <span className={cn('font-bold', timingReport && !timingReport.shouldEvaluateSpeedLabel ? 'text-white/50' : speed.color)}>
                {timingReport && !timingReport.shouldEvaluateSpeedLabel ? '—' : `${metrics.speedRatio.toFixed(2)}×`}
              </span>
            </div>
            {(!timingReport || timingReport.shouldEvaluateSpeedLabel) && speed.note && (
              <p className="text-[11px] text-white/45 pt-1.5 leading-relaxed">{speed.note}</p>
            )}
          </div>
        </div>

        {/* Difficulty card */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/8">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-3">By Difficulty</p>
          <div className="space-y-2">
            {(['easy', 'medium', 'hard'] as const).map(diff => {
              const d = metrics.diffMap[diff];
              if (!d) return null;
              const acc = Math.round((d.correct / d.total) * 100);
              const diffColor =
                diff === 'easy' ? 'text-emerald-400' :
                diff === 'medium' ? 'text-amber-400' : 'text-rose-400';
              return (
                <div key={diff} className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className={cn('text-[10px] font-black capitalize', diffColor)}>{diff}</span>
                    <span className="text-[10px] text-white/25">({d.total}q)</span>
                  </div>
                  <span className={cn('text-xs font-bold', acc >= 70 ? 'text-emerald-400' : acc >= 50 ? 'text-amber-400' : 'text-rose-400')}>
                    {acc}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── SLS Recommendation ──────────────────────────────────────────── */}
      <div className="rounded-2xl border overflow-hidden relative">
        {/* Purple gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/8 via-transparent to-indigo-500/5 pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/8 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative z-10 border-white/10">
          {/* Header */}
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-white/5">
            <div className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-500/20 flex items-center justify-center">
              <Brain className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div>
              <p className="text-xs font-black text-white uppercase tracking-wider">SLS Recommendation</p>
              <p className="text-[10px] text-white/35">Based on your attempt + learning history</p>
            </div>
            <div className="ml-auto flex items-center gap-1 text-[9px] font-black text-purple-300/70 bg-purple-500/10 border border-purple-500/15 px-2 py-0.5 rounded-full">
              <Sparkles className="w-2.5 h-2.5" />
              Live
            </div>
          </div>

          <div className="px-5 py-4">
            {slsLoading ? (
              /* Skeleton while fetching */
              <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-white/8 rounded-lg w-3/4" />
                <div className="h-3 bg-white/5 rounded-lg w-1/2" />
                <div className="h-9 bg-white/8 rounded-xl mt-2" />
              </div>
            ) : (() => {
              const guidance = resolveQuizGuidanceState({
                lessonId,
                lessonTitle,
                correctCount: metrics.correct,
                totalQuestions: questions.length,
                wrongOrSkippedCount: metrics.wrong + metrics.skipped,
                wrongCount: metrics.wrong,
                skippedCount: metrics.skipped,
                hardQuestionCount,
                speedRatio: metrics.speedRatio,
                timingUnverified: Boolean(timingReport && !timingReport.shouldEvaluateSpeedLabel),
                latestAccuracy: metrics.accuracy,
                slsRec,
                chapterContext,
                topicStats: metrics.topics,
                slsUnavailable,
                isPro,
              });

              const retryInsightsBanner = slsUnavailable && guidance.slsErrorMessage ? (
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90">
                  <span>{guidance.slsErrorMessage}</span>
                  <button
                    type="button"
                    onClick={() => setSlsRetryNonce(n => n + 1)}
                    className="inline-flex items-center gap-1 font-bold text-amber-200 hover:text-white underline underline-offset-2 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Retry insights
                  </button>
                </div>
              ) : null;

              if (guidance.mode === 'CLEAN_PLAN_FIRST') {
                return (
                  <div className="space-y-3.5">
                    <div>
                      <p className="text-sm font-bold text-white leading-snug">
                        {guidance.headline}
                      </p>
                      <p className="text-xs text-white/60 mt-1 leading-relaxed">
                        {guidance.body}
                      </p>
                      {guidance.comparisonNote && (
                        <p className="text-[11px] text-cyan-300/85 mt-1.5">{guidance.comparisonNote}</p>
                      )}
                      {guidance.nextRevisionNote && (
                        <p className="text-[11px] text-emerald-300/85 mt-1.5 font-medium">{guidance.nextRevisionNote}</p>
                      )}
                      {guidance.proGateNote && (
                        <p className="text-[11px] text-amber-200/85 mt-1.5">{guidance.proGateNote}</p>
                      )}
                      {guidance.historicalNote && (
                        <div className="mt-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/65 leading-relaxed">
                          {guidance.historicalNote}
                        </div>
                      )}
                      {retryInsightsBanner}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleRecommendation(guidance.primaryRoute)}
                        className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-purple-500/20"
                      >
                        {guidance.isProLockedTarget ? <Lock className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                        {guidance.primaryCtaLabel}
                        <ArrowRight className="w-3.5 h-3.5 ml-auto" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          document.getElementById('quiz-answer-review-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="flex items-center justify-center gap-2 py-3 px-4 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white/80 hover:text-white font-semibold text-sm rounded-xl transition-all active:scale-[0.98]"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        {guidance.secondaryCtaLabel}
                      </button>
                    </div>
                  </div>
                );
              }

              if (guidance.mode === 'SLS_RECOMMENDATION' && slsRec) {
                return (
                  <div className="space-y-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className={cn(
                          'text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border',
                          slsRec.urgency === 'immediate' ? 'text-rose-400 bg-rose-500/10 border-rose-500/20' :
                          slsRec.urgency === 'high'      ? 'text-orange-400 bg-orange-500/10 border-orange-500/20' :
                          slsRec.urgency === 'moderate'  ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' :
                                                           'text-blue-400 bg-blue-500/10 border-blue-500/20',
                        )}>
                          {slsRec.urgency}
                        </span>
                        {slsRec.evidence && guidance.scopedLabel && (
                          <span className="text-[11px] text-white/45">
                            {guidance.scopedLabel}
                            <span className="text-white/75 font-bold">{Math.round(slsRec.evidence.accuracy)}%</span>
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-white leading-snug">
                        {guidance.headline}
                      </p>
                      <p className="text-xs text-white/50 mt-1 leading-relaxed">
                        {guidance.body}
                      </p>
                      {guidance.comparisonNote && (
                        <p className="text-[11px] text-cyan-300/85 mt-1.5">{guidance.comparisonNote}</p>
                      )}
                      {guidance.nextRevisionNote && (
                        <p className="text-[11px] text-emerald-300/85 mt-1.5 font-medium">{guidance.nextRevisionNote}</p>
                      )}
                      {guidance.proGateNote && (
                        <p className="text-[11px] text-amber-200/85 mt-1.5">{guidance.proGateNote}</p>
                      )}
                      {guidance.cumulativeAcc != null && guidance.attemptTotal != null && guidance.attemptTotal > 1 && (
                        <p className="text-[11px] text-white/40 mt-1.5">
                          This attempt: <strong className="text-white/65">{Math.round(metrics.accuracy)}%</strong> · Cumulative chapter accuracy: <strong className="text-white/65">{Math.round(guidance.cumulativeAcc)}%</strong> ({guidance.attemptTotal} attempts)
                        </p>
                      )}
                      {retryInsightsBanner}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleRecommendation(guidance.primaryRoute)}
                        className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-purple-500/20"
                      >
                        {guidance.isProLockedTarget
                          ? <Lock className="w-4 h-4" />
                          : actionCTA(slsRec.actionType).destination === 'quiz'
                            ? <RotateCcw className="w-4 h-4" />
                            : <BookOpen className="w-4 h-4" />
                        }
                        {guidance.primaryCtaLabel}
                        <ArrowRight className="w-3.5 h-3.5 ml-auto" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate?.('path')}
                        className="flex items-center justify-center gap-2 py-3 px-4 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white/70 hover:text-white font-semibold text-sm rounded-xl transition-all active:scale-[0.98]"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Study Plan
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div className="space-y-3">
                  <p className="text-sm font-bold text-white leading-snug">{guidance.headline}</p>
                  <p className="text-xs text-white/65 leading-relaxed">{guidance.body}</p>
                  {'missedTopicNames' in guidance && Array.isArray(guidance.missedTopicNames) && guidance.missedTopicNames.length > 0 && (
                    <ul className="space-y-1 pl-4 list-disc text-xs text-white/75">
                      {guidance.missedTopicNames.map(name => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  )}
                  {guidance.comparisonNote && (
                    <p className="text-[11px] text-cyan-300/85">{guidance.comparisonNote}</p>
                  )}
                  {guidance.nextRevisionNote && (
                    <p className="text-[11px] text-emerald-300/85 font-medium">{guidance.nextRevisionNote}</p>
                  )}
                  {retryInsightsBanner}
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (guidance.primaryRoute === '#quiz-answer-review-section') {
                          document.getElementById('quiz-answer-review-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        } else {
                          onNavigate?.('path');
                        }
                      }}
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm rounded-xl transition-all active:scale-[0.98] shadow-lg"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      {guidance.primaryCtaLabel}
                    </button>
                    {guidance.secondaryCtaLabel === 'Practise These Concepts' ? (
                      <button
                        type="button"
                        onClick={() => onNavigate?.(`mock_tests:quick:${lessonId}`)}
                        className="flex items-center justify-center gap-2 py-3 px-4 bg-white/[0.08] hover:bg-white/[0.13] border border-white/10 text-white font-bold text-sm rounded-xl transition-all active:scale-[0.98]"
                      >
                        <Target className="w-4 h-4" />
                        Practise These Concepts
                      </button>
                    ) : onRetakeQuiz ? (
                      <button
                        type="button"
                        onClick={onRetakeQuiz}
                        className="flex items-center justify-center gap-2 py-3 px-4 bg-white/[0.08] hover:bg-white/[0.13] border border-white/10 text-white font-bold text-sm rounded-xl transition-all active:scale-[0.98]"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Retry Quiz
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })()}

            {(() => {
              const unified = resolveUnifiedStudyRecommendations({
                plan: studyPlanContext?.plan ?? null,
                dashboardData: studyPlanContext?.dashboardData ?? null,
                slsData: studyPlanContext?.slsData ?? null,
                planReady: Boolean(studyPlanContext?.planReady),
                todaySessions: studyPlanContext?.todaySessions ?? [],
                overdueSessions: studyPlanContext?.overdueSessions ?? [],
                latestChapterId: lessonId,
                nextGlobalRecommendation: nextGlobalRec,
                isPro,
              });
              const hasStudyPlanSummary = Boolean(
                unified.nextScheduledSession ||
                unified.overdueTasks.length > 0 ||
                unified.dueRevisions.length > 0 ||
                unified.optionalPractice
              );
              if (!hasStudyPlanSummary) return null;

              return (
                <div
                  data-testid="quiz-results-study-plan-summary"
                  className="pt-3 mt-3 border-t border-white/10 space-y-2 text-[11px] text-white/70"
                >
                  {unified.nextScheduledSession && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong className="text-cyan-300">Next scheduled study session:</strong>{' '}
                        <span className="text-white/90 font-semibold">{unified.nextScheduledSession.title}</span>
                        {unified.nextScheduledSession.subject ? ` (${unified.nextScheduledSession.subject})` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate?.(unified.nextScheduledSession!.route || 'path')}
                        className="font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer"
                      >
                        {unified.nextScheduledSession.ctaLabel || 'Open scheduled session'}
                      </button>
                    </div>
                  )}

                  {unified.overdueTasks.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong className="text-amber-300">Overdue study task:</strong>{' '}
                        <span className="text-white/90 font-semibold">{unified.overdueTasks[0].title}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate?.(unified.overdueTasks[0].route || 'path')}
                        className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer"
                      >
                        {unified.overdueTasks[0].ctaLabel || 'Catch up'}
                      </button>
                    </div>
                  )}

                  {unified.dueRevisions.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong className="text-emerald-300">Revision due:</strong>{' '}
                        <span className="text-white/90 font-semibold">{unified.dueRevisions[0].chapterTitle}</span>
                        {unified.dueRevisions[0].subject ? ` (${unified.dueRevisions[0].subject})` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate?.(unified.dueRevisions[0].route)}
                        className="font-semibold text-emerald-300 hover:text-emerald-200 underline underline-offset-2 cursor-pointer"
                      >
                        Revise chapter
                      </button>
                    </div>
                  )}

                  {unified.optionalPractice && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong className="text-white/60">Optional additional practice:</strong>{' '}
                        <span className="text-white/85 font-semibold">{unified.optionalPractice.chapterTitle}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate?.(unified.optionalPractice!.route)}
                        className="font-semibold text-white/75 hover:text-white underline underline-offset-2 cursor-pointer"
                      >
                        {unified.optionalPractice.ctaLabel || 'Practise'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      </div>

      {/* ── How Mastery Works & Question-by-Question Answer Review ───────── */}
      <div id="quiz-answer-review-section">
        <QuizAnswerReview
          questions={questions}
          selectedAnswers={selectedAnswers}
          questionTimes={questionTimes}
          optionOrders={attempt.optionOrders}
          accuracyPct={metrics.accuracy}
          correctCount={metrics.correct}
          masteryScore={effectiveChapterSummary?.masteryScore}
          masteryLabel={effectiveChapterSummary?.masteryLabel}
          attemptCount={effectiveChapterSummary?.attempts}
          nextRevisionLabel={resolvedNextRevisionLabel}
          lessonId={lessonId}
          subject={subject}
          onNavigate={onNavigate}
        />
      </div>

      {/* ── Secondary actions ────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2 justify-center">
        {onRetakeQuiz && (
          <button
            onClick={onRetakeQuiz}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white/80 text-xs font-semibold transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake Quiz
          </button>
        )}
        <button
          onClick={() => onNavigate?.(`/smart-lessons/${lessonId}`)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white/80 text-xs font-semibold transition-all"
        >
          <BookOpen className="w-3.5 h-3.5" />
          Re-read Lesson
        </button>
        <button
          onClick={() => onNavigate?.('smart_lessons')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white/80 text-xs font-semibold transition-all"
        >
          <TrendingUp className="w-3.5 h-3.5" />
          Chapter Library
        </button>
      </div>

    </motion.div>
  );
}
