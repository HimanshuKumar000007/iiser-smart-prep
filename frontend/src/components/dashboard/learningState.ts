/**
 * Shared learning-state, duration formatting and recommendation resolver.
 * Keeps Dashboard Hero, Smart Coach, My Path, Smart Lessons Hub and LessonReader
 * aligned on a single source of truth without hardcoding chapter IDs or test counts.
 */

import { LESSONS_DATA, freeLessonIds } from '../../data/lessons';
import { formatTopicLabel } from '../../data/topicLabels';
import { buildConceptRevisionRoute } from '../../data/conceptNavigationMap';
import {
  getWeakAreaCollections,
  isPurelySkippedWeaknessTopic,
  normalizeChapterAlias,
  normalizeTopicAlias,
  type Attempt,
  type PerformanceWeakAreaSupplement,
} from './insightData';
import { resolveChapterEntry } from '../../data/chapterRegistry';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { SlsDashboardData, SlsMasteryChapter } from '../../types/sls';

export type ReadingStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'READING_FINISHED_PENDING_SYNC'
  | 'COMPLETED';

export type ChapterLearningState = {
  chapterId: string;
  chapterTitle: string;
  subject: string;
  readingStatus: ReadingStatus;
  chapterCompleted: boolean;
  quizPending: boolean;
  assessed: boolean;
  revisionRequired: boolean;
  mastered: boolean;
  completedModules?: number;
  totalRequiredModules?: number;
  readingProgressPct: number;
  accessible: boolean;
  hasQuiz: boolean;
};

export type PlannedSessionSummary = {
  key?: string;
  dayKey?: string;
  title: string;
  route: string;
  kind?: string;
  activityType?: string;
  subject?: string;
  chapter?: string;
  chapterId?: string;
  activityLabel?: string;
  minutes?: number;
  done?: boolean;
  verifiedDone?: boolean;
  verifiedDateKey?: string;
  timingRelation?: 'today' | 'same_day' | 'late';
  markedDone?: boolean;
  isFuture?: boolean;
  skipped?: boolean;
  cancelled?: boolean;
};

export type RecommendationClassification =
  | 'scheduled'
  | 'optional'
  | 'supplementary'
  | 'suggested'
  | 'complete'
  | 'loading';

export type StudyActionRecommendation = {
  activityType: 'LESSON' | 'QUIZ' | 'REVISION' | 'PYQ' | 'FULL_MOCK' | 'NONE';
  subject?: string;
  chapterId?: string;
  chapterTitle: string;
  heading: string;
  prefix: string;
  title: string;
  reason: string;
  completionState: ReadingStatus | 'COMPLETE_TODAY' | 'LOADING';
  source:
    | 'STUDY_PLAN'
    | 'ACTIVE_LESSON'
    | 'QUIZ_PENDING'
    | 'REVISION_QUEUE'
    | 'SLS_WEAKNESS'
    | 'STARTER'
    | 'PLAN_COMPLETE'
    | 'LOADING';
  classification: RecommendationClassification;
  estimatedMinutes?: number;
  route: string;
  ctaLabel: string;
  secondaryCtaLabel?: string;
  secondaryRoute?: string;
  accessible: boolean;
  evidence?: string;
  topic?: string;
};

const LESSON_MAP = new Map(LESSONS_DATA.map((l) => [l.id, l]));

export function normalizeChapterId(rawId?: string | null): string {
  if (!rawId) return '';
  return normalizeChapterAlias(rawId);
}

export function buildCompletedChapterSet(completedLessons?: ReadonlyArray<string> | null): Set<string> {
  const out = new Set<string>();
  if (!Array.isArray(completedLessons)) return out;
  for (const id of completedLessons) {
    const clean = normalizeChapterId(id);
    if (clean) out.add(clean);
  }
  return out;
}

export function canonicalChapterTitle(chapterId?: string | null, fallback?: string | null): string {
  const clean = normalizeChapterId(chapterId);
  if (clean && LESSON_MAP.has(clean)) {
    return LESSON_MAP.get(clean)!.title;
  }
  return fallback || 'Smart Lesson';
}

export function getLessonDurationMeta(chapterId?: string | null): {
  estimatedMinutes: number | null;
  revisionMinutes: number | null;
} {
  const lesson = LESSON_MAP.get(normalizeChapterId(chapterId));
  return {
    estimatedMinutes: lesson ? lesson.duration : null,
    revisionMinutes: lesson ? lesson.revision : null,
  };
}

export function pluralize(count: number, singular: string, plural?: string): string {
  const abs = Math.abs(count);
  const label = abs === 1 ? singular : plural ?? `${singular}s`;
  return `${count} ${label}`;
}

/**
 * Formats reliably tracked study time in seconds without ever rounding
 * sub-hour values down to "0h" or fabricating time when none is recorded.
 */
export function formatTrackedDuration(seconds: number | null | undefined): string {
  if (seconds == null || !Number.isFinite(seconds) || seconds <= 0) return '—';
  if (seconds < 60) return 'Less than 1 min';
  const totalMinutes = Math.round(seconds / 60);
  if (totalMinutes < 60) return `${totalMinutes}m`;
  const hours = Math.floor(totalMinutes / 60);
  const rem = totalMinutes % 60;
  return rem === 0 ? `${hours}h` : `${hours}h ${rem}m`;
}

/**
 * Formats planned or estimated durations given in minutes.
 */
export function formatPlannedMinutes(minutes: number | null | undefined): string {
  if (minutes == null || !Number.isFinite(minutes) || minutes <= 0) return '—';
  const rounded = Math.round(minutes);
  if (rounded < 60) return `${rounded}m`;
  const hours = Math.floor(rounded / 60);
  const rem = rounded % 60;
  return rem === 0 ? `${hours}h` : `${hours}h ${rem}m`;
}

export function isChapterAccessible(chapterId: string | null | undefined, isPro: boolean): boolean {
  const clean = normalizeChapterId(chapterId);
  if (!clean) return true;
  if (isPro) return true;
  return freeLessonIds.has(clean);
}

/**
 * Resolves the non-mutually-exclusive learning state dimensions for one chapter.
 */
export function resolveStudentLearningState(input: {
  lessonId: string;
  completedLessons?: ReadonlyArray<string> | null;
  activeProgressPct?: number | null;
  completedModules?: number;
  totalRequiredModules?: number;
  readingPendingSync?: boolean;
  quizMastery?: SlsMasteryChapter | null;
  revisionDue?: boolean;
  isPro?: boolean;
  hasQuiz?: boolean;
}): ChapterLearningState {
  const chapterId = normalizeChapterId(input.lessonId);
  const meta = LESSON_MAP.get(chapterId);
  const completedSet = buildCompletedChapterSet(input.completedLessons);
  const chapterCompleted = completedSet.has(chapterId);

  const attemptCount = input.quizMastery?.attemptCount ?? 0;
  const assessed = attemptCount > 0;
  const mastered = input.quizMastery?.state === 'MASTERED';
  const revisionRequired = Boolean(input.revisionDue || input.quizMastery?.state === 'WEAK');

  const hasModules =
    typeof input.completedModules === 'number' &&
    typeof input.totalRequiredModules === 'number' &&
    input.totalRequiredModules > 0;

  const modulePct = hasModules
    ? Math.min(100, Math.round((input.completedModules! / input.totalRequiredModules!) * 100))
    : null;
  const progressPct = chapterCompleted
    ? 100
    : modulePct != null
      ? modulePct
      : Math.min(100, Math.max(0, Math.round(input.activeProgressPct ?? 0)));

  let readingStatus: ReadingStatus = 'NOT_STARTED';
  if (chapterCompleted) {
    readingStatus = 'COMPLETED';
  } else if (input.readingPendingSync) {
    readingStatus = 'READING_FINISHED_PENDING_SYNC';
  } else if (
    (hasModules && input.completedModules! > 0) ||
    (input.activeProgressPct != null && input.activeProgressPct > 0)
  ) {
    readingStatus = 'IN_PROGRESS';
  }

  return {
    chapterId,
    chapterTitle: meta?.title ?? chapterId,
    subject: meta?.subject ?? 'General',
    readingStatus,
    chapterCompleted,
    quizPending: chapterCompleted && !assessed,
    assessed,
    revisionRequired,
    mastered,
    completedModules: hasModules ? input.completedModules : undefined,
    totalRequiredModules: hasModules ? input.totalRequiredModules : undefined,
    readingProgressPct: progressPct,
    accessible: isChapterAccessible(chapterId, input.isPro ?? false),
    hasQuiz: input.hasQuiz ?? Boolean(meta),
  };
}

function normalizeRoute(route: string): string {
  return route === '/mock-tests' ? 'mock_tests' : route;
}

function extractChapterIdFromRoute(route?: string | null): string {
  if (!route) return '';
  const match = route.match(/\/smart-lessons\/([\w-]+)/);
  return match ? normalizeChapterId(match[1]) : '';
}

function isEligiblePlannedSession(
  session: PlannedSessionSummary | null | undefined,
  completedSet: Set<string>,
  isPro: boolean,
): session is PlannedSessionSummary {
  if (!session || !session.route) return false;
  if (session.done || session.verifiedDone || session.markedDone) return false;
  if (session.skipped || session.cancelled || session.isFuture) return false;
  const chapId = normalizeChapterId(session.chapterId || session.chapter || extractChapterIdFromRoute(session.route));
  if (session.kind === 'Lesson' && chapId && completedSet.has(chapId)) return false;
  if (session.route.startsWith('subscription:')) return false;
  if (chapId && session.route.startsWith('/smart-lessons/') && !isChapterAccessible(chapId, isPro)) {
    return false;
  }
  return true;
}

function isPracticeQuickSet(session: PlannedSessionSummary): boolean {
  return session.activityType === 'PRACTISE' || session.route.startsWith('mock_tests:quick:');
}

function isChapterQuizSession(session: PlannedSessionSummary): boolean {
  if (isPracticeQuickSet(session)) return false;
  return (
    session.activityType === 'CHAPTER_QUIZ' ||
    session.kind === 'Chapter quiz' ||
    session.kind === 'Quiz' ||
    session.route.endsWith('::quiz')
  );
}

function ctaForPlannedSession(session: PlannedSessionSummary, isResuming: boolean): string {
  if (session.kind === 'Mock test' || (session.route.startsWith('mock_tests') && !isPracticeQuickSet(session))) return 'Start test';
  if (session.kind === 'Past papers' || session.route === 'pyqs') return 'Practise PYQs';
  if (isPracticeQuickSet(session)) return 'Start practice set';
  if (isChapterQuizSession(session)) {
    return session.subject ? `Start ${session.subject} Quiz` : 'Take chapter quiz';
  }
  if (session.kind === 'Revision') return 'Start revision';
  return isResuming ? 'Resume lesson' : 'Start lesson';
}

export type ResolveNextStudyActionInput = {
  plan: StudentActionPlan | null;
  dashboardData?: DashboardData | null;
  slsData?: SlsDashboardData | null;
  started?: boolean;
  planReady: boolean;
  loading?: boolean;
  todaySessions?: PlannedSessionSummary[];
  overdueSessions?: PlannedSessionSummary[];
  latestChapterId?: string | null;
  nextGlobalRecommendation?: {
    chapterId?: string | null;
    chapterTitle?: string | null;
    subject?: string | null;
    actionType?: string | null;
  } | null;
  isPro?: boolean;
  /** Optional chapter module resume snapshot stored locally for the active student */
  localModuleProgress?: Record<string, { completed: number; total: number; nextModuleTitle?: string }>;
  performanceSupplement?: (PerformanceWeakAreaSupplement & {
    recoveryPriorities?: {
      postMockActive: boolean;
      subjectPriorities: Array<Omit<RecoveryPrioritySubjectItem, 'actionRoute'> & { actionRoute?: string }>;
      prioritizedItems?: Array<Record<string, unknown>>;
      coverageGaps?: RecoveryPrioritiesSummary['coverageGaps'];
    } | null;
  }) | null;
  latestMockPaper?: Attempt | null;
  remainingMinutesToday?: number | null;
};

const REVISION_ACTION_TYPES = new Set([
  'COMPLETE_DUE_REVISION',
  'REVISE_CRITICAL_CHAPTER',
  'POST_MOCK_REVISION',
  'PRACTICE_WEAK_TOPIC',
]);

function getValidActionCandidates(plan: StudentActionPlan | null, completedSet: Set<string>, isPro: boolean) {
  const seen = new Set<string>();
  const raw = [
    plan?.primaryAction,
    ...(plan?.dailyMissions ?? []),
    ...(plan?.secondaryActions ?? []),
  ];
  return raw.filter((item): item is NonNullable<typeof item> => {
    if (!item?.route || item.type === 'NO_ACTION' || item.state === 'COMPLETED') return false;
    if (seen.has(item.id)) return false;
    seen.add(item.id);

    const chapId = normalizeChapterId(item.chapterId || extractChapterIdFromRoute(item.route));
    // Never recommend completing a chapter that is already confirmed completed.
    if (
      chapId &&
      completedSet.has(chapId) &&
      (item.type === 'RESUME_ACTIVE_LESSON' || item.type === 'START_NEW_LESSON')
    ) {
      return false;
    }
    if (chapId && item.route.startsWith('/smart-lessons/') && !isChapterAccessible(chapId, isPro)) {
      return false;
    }
    return true;
  });
}

function findQuizPendingChapter(
  completedSet: Set<string>,
  slsData: SlsDashboardData | null | undefined,
  isPro: boolean,
): { chapterId: string; title: string; subject: string } | null {
  const masteryMap = new Map(
    (slsData?.mastery?.mastery ?? []).map((m) => [normalizeChapterId(m.chapterId), m]),
  );
  for (const chapId of completedSet) {
    if (!isChapterAccessible(chapId, isPro)) continue;
    const mastery = masteryMap.get(chapId);
    if (mastery && mastery.attemptCount > 0) continue;
    const meta = LESSON_MAP.get(chapId);
    if (!meta) continue;
    return { chapterId: chapId, title: meta.title, subject: meta.subject };
  }
  return null;
}

/**
 * Resolves the single primary next study action used by Dashboard Hero,
 * aligning strictly with My Path today's tasks and authoritative completion state.
 */
export function resolveNextStudyAction(input: ResolveNextStudyActionInput): StudyActionRecommendation {
  const {
    plan,
    dashboardData,
    slsData,
    planReady,
    loading = false,
    todaySessions = [],
    isPro = false,
    localModuleProgress = {},
  } = input;

  if (loading) {
    return {
      activityType: 'NONE',
      chapterTitle: '',
      heading: 'Finding your next study step…',
      prefix: '',
      title: '',
      reason: 'Loading your saved study plan and progress.',
      completionState: 'LOADING',
      source: 'LOADING',
      classification: 'loading',
      route: 'dashboard',
      ctaLabel: 'Loading plan',
      accessible: true,
    };
  }

  const completedSet = buildCompletedChapterSet(dashboardData?.completed_lessons);
  const candidates = getValidActionCandidates(plan, completedSet, isPro);
  const hasGenuineActivity = Boolean(
    input.started ||
      dashboardData?.completed_lessons_count ||
      dashboardData?.total_attempts ||
      dashboardData?.streak_days ||
      (slsData?.analytics?.analytics?.overall?.totalAttempts ?? 0) > 0,
  );

  // STATE 2: Confirmed study plan takes priority for today's eligible incomplete session.
  if (planReady) {
    const nextToday = todaySessions.find((s) => isEligiblePlannedSession(s, completedSet, isPro));
    if (nextToday) {
      const chapId = normalizeChapterId(nextToday.chapterId || nextToday.chapter || extractChapterIdFromRoute(nextToday.route));
      const activeMatch = chapId
        ? candidates.find(
            (c) =>
              c.type === 'RESUME_ACTIVE_LESSON' &&
              normalizeChapterId(c.chapterId) === chapId &&
              (c.metadata?.progress ?? 0) > 0 &&
              (c.metadata?.progress ?? 0) < 100,
          )
        : undefined;
      const modSnap = chapId ? localModuleProgress[chapId] : undefined;
      const hasPartialProgress = Boolean(
        activeMatch || (modSnap && modSnap.completed > 0 && modSnap.completed < modSnap.total),
      );
      const title = chapId ? canonicalChapterTitle(chapId, nextToday.title) : nextToday.title;
      const isQuickPractice = isPracticeQuickSet(nextToday);
      const isChapQuiz = isChapterQuizSession(nextToday);
      const actType =
        nextToday.kind === 'Mock test' && !isQuickPractice
          ? 'FULL_MOCK'
          : nextToday.kind === 'Past papers'
            ? 'PYQ'
            : isQuickPractice || isChapQuiz
              ? 'QUIZ'
              : nextToday.kind === 'Revision'
                ? 'REVISION'
                : 'LESSON';

      const quizReason = nextToday.minutes
        ? isQuickPractice
          ? `Scheduled in today's study plan: ${nextToday.minutes}-minute ${nextToday.subject ? `${nextToday.subject} ` : ''}practice set.`
          : `Your next scheduled activity is a ${nextToday.minutes}-minute ${nextToday.subject ? `${nextToday.subject} ` : ''}chapter quiz.`
        : isQuickPractice
          ? `Scheduled practice set in your ${nextToday.subject ? `${nextToday.subject} ` : ''}study plan.`
          : `Your next scheduled activity is a ${nextToday.subject ? `${nextToday.subject} ` : ''}chapter quiz.`;

      return {
        activityType: actType,
        subject: nextToday.subject || (chapId ? LESSON_MAP.get(chapId)?.subject : undefined),
        chapterId: chapId || undefined,
        chapterTitle: title,
        heading: hasPartialProgress
          ? `Continue ${title}`
          : actType === 'FULL_MOCK'
            ? `Take ${title}`
            : actType === 'PYQ'
              ? `Practise ${title}`
              : actType === 'QUIZ'
                ? `Up next: ${title}`
                : actType === 'REVISION'
                  ? `Revise ${title}`
                  : `Start ${title}`,
        prefix: hasPartialProgress ? 'Continue learning' : 'Up next',
        title,
        reason: hasPartialProgress && modSnap
          ? `You've completed ${modSnap.completed} of ${modSnap.total} modules in ${title}.${modSnap.nextModuleTitle ? ` Continue with ${modSnap.nextModuleTitle}.` : ''}`
          : actType === 'QUIZ'
            ? quizReason
            : `Scheduled in today's ${nextToday.subject ? `${nextToday.subject} ` : ''}study plan${nextToday.minutes ? ` (${formatPlannedMinutes(nextToday.minutes)})` : ''}.`,
        completionState: hasPartialProgress ? 'IN_PROGRESS' : 'NOT_STARTED',
        source: 'STUDY_PLAN',
        classification: 'scheduled',
        estimatedMinutes: nextToday.minutes,
        route: normalizeRoute(nextToday.route),
        ctaLabel: ctaForPlannedSession(nextToday, hasPartialProgress),
        secondaryCtaLabel: 'My study path',
        secondaryRoute: 'path',
        accessible: true,
        topic: title,
      };
    }

    // STATE 5: Today's scheduled sessions exist and all of them are completed.
    if (todaySessions.length > 0 && todaySessions.every((s) => s.done || s.verifiedDone || s.markedDone || s.skipped || s.cancelled)) {
      const pendingQuiz = findQuizPendingChapter(completedSet, slsData, isPro);
      return {
        activityType: pendingQuiz ? 'QUIZ' : 'NONE',
        subject: pendingQuiz?.subject,
        chapterId: pendingQuiz?.chapterId,
        chapterTitle: pendingQuiz?.title ?? "Today's plan",
        heading: "Today's plan is complete",
        prefix: "Today's plan is complete",
        title: pendingQuiz ? `Optional quiz: ${pendingQuiz.title}` : 'All scheduled sessions done for today.',
        reason: pendingQuiz
          ? `You finished all scheduled sessions today. You can optionally check your understanding of ${pendingQuiz.title}.`
          : 'Great consistency! You can review past lessons or rest before tomorrow’s schedule.',
        completionState: 'COMPLETE_TODAY',
        source: 'PLAN_COMPLETE',
        classification: 'complete',
        route: pendingQuiz ? `/smart-lessons/${pendingQuiz.chapterId}::quiz` : 'path',
        ctaLabel: pendingQuiz ? 'Take chapter quiz' : 'View study path',
        secondaryCtaLabel: 'My study path',
        secondaryRoute: 'path',
        accessible: true,
        topic: pendingQuiz?.title,
      };
    }
  }

  // STATE 3: Without a confirmed plan (or when no today session applies), resume genuinely unfinished accessible lesson.
  const unfinished = candidates.find(
    (c) =>
      c.source !== 'SYSTEM_FALLBACK' &&
      c.type === 'RESUME_ACTIVE_LESSON' &&
      !completedSet.has(normalizeChapterId(c.chapterId)) &&
      (c.metadata?.progress ?? 0) < 100,
  );
  if (unfinished) {
    const chapId = normalizeChapterId(unfinished.chapterId);
    const title = canonicalChapterTitle(chapId, unfinished.chapterTitle || unfinished.title);
    const modSnap = chapId ? localModuleProgress[chapId] : undefined;
    return {
      activityType: 'LESSON',
      subject: unfinished.subject ?? undefined,
      chapterId: chapId || undefined,
      chapterTitle: title,
      heading: `Continue your ${unfinished.subject || 'lesson'}`,
      prefix: 'Continue learning',
      title,
      reason:
        modSnap && modSnap.completed > 0 && modSnap.completed < modSnap.total
          ? `You've completed ${modSnap.completed} of ${modSnap.total} modules in ${title}.`
          : `Pick up where you left off in ${title}.`,
      completionState: 'IN_PROGRESS',
      source: 'ACTIVE_LESSON',
      classification: planReady ? 'optional' : 'suggested',
      route: normalizeRoute(unfinished.route),
      ctaLabel: 'Resume lesson',
      secondaryCtaLabel: 'My study path',
      secondaryRoute: 'path',
      accessible: true,
      topic: title,
    };
  }

  // Genuine evidence-backed revision / weakness (only when assessment data exists)
  const revision = candidates.find(
    (c) =>
      c.source !== 'SYSTEM_FALLBACK' &&
      REVISION_ACTION_TYPES.has(c.type) &&
      c.evidenceLevel !== 'NONE',
  );
  if (revision) {
    const chapId = normalizeChapterId(revision.chapterId);
    const title = canonicalChapterTitle(chapId, revision.chapterTitle || revision.title);
    return {
      activityType: revision.type === 'PRACTICE_WEAK_TOPIC' ? 'PYQ' : 'REVISION',
      subject: revision.subject ?? undefined,
      chapterId: chapId || undefined,
      chapterTitle: title,
      heading: `Review ${title}`,
      prefix: 'Recommended revision',
      title,
      reason: revision.reasons?.[0] || `Recent assessment results indicate ${title} needs review.`,
      completionState: 'COMPLETED',
      source: revision.type === 'COMPLETE_DUE_REVISION' ? 'REVISION_QUEUE' : 'SLS_WEAKNESS',
      classification: planReady ? 'supplementary' : 'suggested',
      route: normalizeRoute(revision.route),
      ctaLabel: revision.ctaLabel || 'Start revision',
      secondaryCtaLabel: 'My study path',
      secondaryRoute: 'path',
      accessible: true,
      evidence: revision.reasons?.[0],
      topic: title,
    };
  }

  // STATE 4: Completed lesson with quiz pending & no higher-priority scheduled task.
  const pendingQuizCandidate = candidates.find((c) => c.type === 'COMPLETE_PENDING_QUIZ');
  const quizPending = pendingQuizCandidate
    ? {
        chapterId: normalizeChapterId(pendingQuizCandidate.chapterId),
        title: canonicalChapterTitle(pendingQuizCandidate.chapterId, pendingQuizCandidate.chapterTitle),
        subject: pendingQuizCandidate.subject ?? undefined,
        route: normalizeRoute(pendingQuizCandidate.route),
      }
    : (() => {
        const found = findQuizPendingChapter(completedSet, slsData, isPro);
        return found
          ? {
              chapterId: found.chapterId,
              title: found.title,
              subject: found.subject,
              route: `/smart-lessons/${found.chapterId}::quiz`,
            }
          : null;
      })();

  if (quizPending && quizPending.chapterId && isChapterAccessible(quizPending.chapterId, isPro)) {
    return {
      activityType: 'QUIZ',
      subject: quizPending.subject,
      chapterId: quizPending.chapterId,
      chapterTitle: quizPending.title,
      heading: `Check your understanding of ${quizPending.title}`,
      prefix: 'Check your understanding',
      title: quizPending.title,
      reason: "You've finished the learning modules. Take a chapter quiz to see which concepts need more practice.",
      completionState: 'COMPLETED',
      source: 'QUIZ_PENDING',
      classification: 'optional',
      route: quizPending.route,
      ctaLabel: 'Take chapter quiz',
      secondaryCtaLabel: 'My study path',
      secondaryRoute: 'path',
      accessible: true,
      topic: quizPending.title,
    };
  }

  // STATE 1: Fresh student with no confirmed plan and no genuine activity.
  const starterCandidate = hasGenuineActivity ? candidates[0] : null;
  if (starterCandidate && !completedSet.has(normalizeChapterId(starterCandidate.chapterId))) {
    const chapId = normalizeChapterId(starterCandidate.chapterId);
    const title = canonicalChapterTitle(chapId, starterCandidate.chapterTitle || starterCandidate.title);
    return {
      activityType: starterCandidate.type === 'TAKE_RECOMMENDED_MOCK' ? 'FULL_MOCK' : 'LESSON',
      subject: starterCandidate.subject ?? undefined,
      chapterId: chapId || undefined,
      chapterTitle: title,
      heading: `Up next: ${title}`,
      prefix: 'Up next',
      title,
      reason: starterCandidate.description || 'Recommended next step based on your study history.',
      completionState: 'NOT_STARTED',
      source: 'ACTIVE_LESSON',
      classification: 'suggested',
      route: normalizeRoute(starterCandidate.route),
      ctaLabel: starterCandidate.ctaLabel || 'Start lesson',
      secondaryCtaLabel: 'My study path',
      secondaryRoute: 'path',
      accessible: true,
      topic: title,
    };
  }

  const starterLesson = LESSONS_DATA.find((l) => freeLessonIds.has(l.id)) ?? LESSONS_DATA[0];
  return {
    activityType: 'LESSON',
    subject: starterLesson.subject,
    chapterId: starterLesson.id,
    chapterTitle: starterLesson.title,
    heading: `Start with ${starterLesson.title}`,
    prefix: 'Suggested starting point',
    title: starterLesson.title,
    reason: 'Begin with a free introductory chapter to start building your learning profile.',
    completionState: 'NOT_STARTED',
    source: 'STARTER',
    classification: 'suggested',
    route: `/smart-lessons/${starterLesson.id}`,
    ctaLabel: 'Start learning',
    secondaryCtaLabel: 'My study path',
    secondaryRoute: 'path',
    accessible: true,
    topic: starterLesson.title,
  };
}

export type CoachRevisitConcept = {
  chapterId: string;
  chapterTitle: string;
  topicId: string;
  topicLabel: string;
  missedCount: number;
  historicalOnly?: boolean;
};

export type DailyLearningActivitySummary = {
  dateKey: string;
  lessonsCompletedToday: number;
  quizzesCompletedToday: number;
  revisionsCompletedToday: number;
  mocksCompletedToday: number;
  pyqsCompletedToday: number;
  actualActivitiesToday: number;
  scheduledCompletedToday: number;
  overdueCaughtUpToday: number;
  earlyCompletedToday: number;
  unscheduledCompletedToday: number;
  manuallyMarkedToday: number;
  headline: string | null;
  breakdown: string | null;
};

/**
 * Computes canonical actual daily learning activity in Asia/Kolkata separately from
 * today's scheduled My Path progress, deduplicating events so one completed chapter
 * counts once (never per-module) and caught-up overdue work receives full credit.
 */
const _istDateFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function istDateKey(value: Date | string | number): string {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const parts = _istDateFmt.formatToParts(d);
  const y = parts.find(p => p.type === 'year')?.value;
  const m = parts.find(p => p.type === 'month')?.value;
  const day = parts.find(p => p.type === 'day')?.value;
  return y && m && day ? `${y}-${m}-${day}` : '';
}

export function summarizeDailyLearningActivity(params: {
  dashboardData?: DashboardData | null;
  slsData?: SlsDashboardData | null;
  weekSessions?: PlannedSessionSummary[];
  todaySessions?: PlannedSessionSummary[];
  planReady?: boolean;
  todayIstKey?: string;
}): DailyLearningActivitySummary {
  const todayKey = params.todayIstKey || istDateKey(new Date());
  const dash = params.dashboardData;
  const week = Array.isArray(params.weekSessions) ? params.weekSessions : [];
  const today = Array.isArray(params.todaySessions) ? params.todaySessions : [];

  const uniqueLessonsToday = new Set<string>();
  for (const ev of dash?.completed_lesson_events ?? []) {
    if (ev?.dateKey === todayKey && ev.chapterId) {
      uniqueLessonsToday.add(normalizeChapterId(ev.chapterId));
    }
  }

  const seenQuizIds = new Set<string>();
  let quizzesToday = 0;
  for (const ev of dash?.quiz_attempt_events ?? []) {
    if (ev?.dateKey === todayKey) {
      const key = ev.id || `${ev.chapterId}::${ev.completedAt || ev.dateKey}`;
      if (!seenQuizIds.has(key)) {
        seenQuizIds.add(key);
        quizzesToday += 1;
      }
    }
  }
  if (quizzesToday === 0 && (params.slsData?.analytics?.analytics?.recentAttempts?.length ?? 0) > 0) {
    for (const att of params.slsData!.analytics!.analytics.recentAttempts) {
      if (!att?.completedAt) continue;
      if (istDateKey(att.completedAt) === todayKey) {
        const key = att.attemptId || `${att.chapterId}::${att.completedAt}`;
        if (!seenQuizIds.has(key)) {
          seenQuizIds.add(key);
          quizzesToday += 1;
        }
      }
    }
  }

  const uniqueRevisionsToday = new Set<string>();
  for (const ev of dash?.revision_completion_events ?? []) {
    if (ev?.dateKey === todayKey && ev.chapterId) {
      uniqueRevisionsToday.add(normalizeChapterId(ev.chapterId));
    }
  }

  const mocksToday = (dash?.mock_attempt_dates ?? []).filter((d) => d === todayKey).length;
  const pyqsToday = (dash?.pyq_attempt_dates ?? []).filter((d) => d === todayKey).length;

  const lessonsCompletedToday = uniqueLessonsToday.size;
  const revisionsCompletedToday = uniqueRevisionsToday.size;
  const actualActivitiesToday =
    lessonsCompletedToday + quizzesToday + revisionsCompletedToday + mocksToday + pyqsToday;

  const scheduledCompletedToday = today.filter(
    (s) => s.verifiedDone && (!s.verifiedDateKey || s.verifiedDateKey === todayKey)
  ).length;
    const overdueCaughtUpToday = week.filter(
    (s) =>
      s.verifiedDone &&
      Boolean(s.dayKey) &&
      s.dayKey! < todayKey &&
      s.timingRelation === 'late' &&
      s.verifiedDateKey === todayKey
  ).length;
  const earlyCompletedToday = week.filter(
    (s) => s.verifiedDone && Boolean(s.dayKey) && s.dayKey! > todayKey && s.verifiedDateKey === todayKey
  ).length;
  const manuallyMarkedToday = today.filter((s) => !s.verifiedDone && s.markedDone).length;

  const matchedScheduledCount = Math.min(
    actualActivitiesToday,
    scheduledCompletedToday + overdueCaughtUpToday + earlyCompletedToday
  );
  const unscheduledCompletedToday = Math.max(0, actualActivitiesToday - matchedScheduledCount);

  let headline: string | null = null;
  let breakdown: string | null = null;

  if (actualActivitiesToday > 0) {
    headline = `${actualActivitiesToday} learning ${actualActivitiesToday === 1 ? 'activity' : 'activities'} completed today`;
    const parts: string[] = [];
    const scheduledDoneToday = today.filter(
      (s) => s.verifiedDone && (!s.verifiedDateKey || s.verifiedDateKey === todayKey)
    );
    const kindOf = (s?: PlannedSessionSummary) => String(s?.kind || s?.activityType || '').toLowerCase();
    if (scheduledCompletedToday > 0) {
      const firstKind = kindOf(scheduledDoneToday[0]);
      const scheduledLabel =
        scheduledCompletedToday === 1 && firstKind.includes('quiz')
          ? '1 scheduled quiz'
          : scheduledCompletedToday === 1 && firstKind.includes('lesson')
            ? '1 scheduled lesson'
            : `${scheduledCompletedToday} scheduled ${scheduledCompletedToday === 1 ? 'session' : 'sessions'}`;
      parts.push(scheduledLabel);
    }
    if (overdueCaughtUpToday > 0) {
      const overdueDone = week.filter(
        (s) =>
          s.verifiedDone &&
          Boolean(s.dayKey) &&
          s.dayKey! < todayKey &&
          s.timingRelation === 'late' &&
          s.verifiedDateKey === todayKey
      );
      const firstOverdueKind = kindOf(overdueDone[0]);
      const overdueLabel =
        overdueCaughtUpToday === 1 && firstOverdueKind.includes('lesson')
          ? '1 overdue lesson completed'
          : overdueCaughtUpToday === 1 && firstOverdueKind.includes('quiz')
            ? '1 overdue quiz completed'
            : overdueCaughtUpToday === 1 && lessonsCompletedToday >= 1
              ? '1 overdue lesson completed'
              : `${overdueCaughtUpToday} overdue ${overdueCaughtUpToday === 1 ? 'task' : 'tasks'} completed`;
      parts.push(overdueLabel);
    }
    if (earlyCompletedToday > 0) {
      parts.push(`${earlyCompletedToday} upcoming ${earlyCompletedToday === 1 ? 'task' : 'tasks'} completed early`);
    }
    if (unscheduledCompletedToday > 0) {
      const matchedLessons =
        scheduledDoneToday.filter(s => kindOf(s).includes('lesson')).length +
        week.filter(s => s.verifiedDone && Boolean(s.dayKey) && s.dayKey! !== todayKey && s.verifiedDateKey === todayKey && kindOf(s).includes('lesson')).length;
      const matchedQuizzes =
        scheduledDoneToday.filter(s => kindOf(s).includes('quiz')).length +
        week.filter(s => s.verifiedDone && Boolean(s.dayKey) && s.dayKey! !== todayKey && s.verifiedDateKey === todayKey && kindOf(s).includes('quiz')).length;
      const extraQuizzes = Math.max(0, quizzesToday - matchedQuizzes);
      const extraLessons = Math.max(0, lessonsCompletedToday - matchedLessons);
      if (params.planReady && unscheduledCompletedToday === 1 && extraQuizzes === 1 && extraLessons === 0) {
        parts.push('1 extra quiz');
      } else if (params.planReady && unscheduledCompletedToday === 1 && extraLessons === 1 && extraQuizzes === 0) {
        parts.push('1 extra lesson');
      } else {
        parts.push(
          params.planReady
            ? `${unscheduledCompletedToday} extra practice ${unscheduledCompletedToday === 1 ? 'activity' : 'activities'}`
            : `${unscheduledCompletedToday} independent ${unscheduledCompletedToday === 1 ? 'activity' : 'activities'}`
        );
      }
    }
    if (parts.length > 0) {
      breakdown = parts.join(' · ');
    }
  } else if (manuallyMarkedToday > 0) {
    headline = `${manuallyMarkedToday} ${manuallyMarkedToday === 1 ? 'session' : 'sessions'} marked done today`;
  }

  return {
    dateKey: todayKey,
    lessonsCompletedToday,
    quizzesCompletedToday: quizzesToday,
    revisionsCompletedToday,
    mocksCompletedToday: mocksToday,
    pyqsCompletedToday: pyqsToday,
    actualActivitiesToday,
    scheduledCompletedToday,
    overdueCaughtUpToday,
    earlyCompletedToday,
    unscheduledCompletedToday,
    manuallyMarkedToday,
    headline,
    breakdown,
  };
}

export type DueRevisionRecommendation = {
  chapterId: string;
  chapterTitle: string;
  subject: string;
  dueStatus: 'OVERDUE' | 'DUE_TODAY' | 'UPCOMING';
  isOverdue: boolean;
  nextReviewDateIst?: string | null;
  nextReviewAt?: string | null;
  masteryScore?: number;
  route: string;
  reason: string;
};

export type UnifiedStudyRecommendations = {
  nextScheduledSession: StudyActionRecommendation | null;
  overdueTasks: StudyActionRecommendation[];
  dueRevisions: DueRevisionRecommendation[];
  latestAssessmentRecovery: StudyActionRecommendation | null;
  optionalPractice: StudyActionRecommendation | null;
};

export type RecoveryPrioritySubjectItem = {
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
  topTopicId?: string;
  topConcepts?: Array<{ topicId?: string; [key: string]: unknown }>;
  actionRoute: string;
};

export type RecoveryPrioritiesSummary = {
  postMockActive: boolean;
  subjectPriorities: RecoveryPrioritySubjectItem[];
  prioritizedItems?: Array<Record<string, unknown>>;
  coverageGaps?: {
    totalSkippedTopics: number;
    totalSkippedQuestions: number;
    totalChaptersWithGaps: number;
    recommendedCount: number;
    guidanceMessage: string;
  };
};

export type SmartCoachView = {
  primary: StudyActionRecommendation;
  optionalQuiz?: StudyActionRecommendation | null;
  dueRevisions?: DueRevisionRecommendation[];
  overdueTasks?: StudyActionRecommendation[];
  recoveryPriorities?: RecoveryPrioritiesSummary | null;
  classificationLabel: string;
  evidenceNote: string;
  recentCheckInHeadline?: string | null;
  recentSummary?: string | null;
  recentDeltaSummary?: string | null;
  recentRecoveryNote?: string | null;
  recentQuizChapterId?: string | null;
  recentQuizSubject?: string | null;
  recentRecoveredCount?: number;
  recentMissedTopics?: CoachRevisitConcept[];
  conceptToRevisit?: CoachRevisitConcept | null;
};

export function resolveRecoveryPriorities(params: {
  performanceSupplement?: ResolveNextStudyActionInput['performanceSupplement'];
  activeWeaknesses: ReturnType<typeof getWeakAreaCollections>['active'];
  dueRevisions: DueRevisionRecommendation[];
  latestQuizCompletedAt?: string | null;
  latestMockPaper?: Attempt | null;
  remainingMinutesToday?: number | null;
  isPro?: boolean;
}): RecoveryPrioritiesSummary {
  const isPro = Boolean(params.isPro);
  const backend = params.performanceSupplement?.recoveryPriorities;
  if (backend && Array.isArray(backend.subjectPriorities) && backend.subjectPriorities.length > 0) {
    return {
      postMockActive: Boolean(backend.postMockActive),
      subjectPriorities: backend.subjectPriorities.map(sp => {
        const firstTopic = sp.topConcepts?.[0];
        const canOpenLesson = sp.lessonAccessible && sp.primaryChapterId;
        const actionRoute = canOpenLesson
          ? buildConceptRevisionRoute({
              subject: sp.subject,
              chapterId: sp.primaryChapterId,
              topicId: firstTopic?.topicId,
            })
          : 'mock_tests:quick:' + sp.primaryChapterId;
        return {
          ...sp,
          topTopicId: firstTopic?.topicId,
          actionRoute,
        };
      }),
      prioritizedItems: backend.prioritizedItems,
      coverageGaps: backend.coverageGaps,
    };
  }

  const latestMockMs = params.latestMockPaper?.completedAt ? Date.parse(params.latestMockPaper.completedAt) : 0;
  const latestQuizMs = params.latestQuizCompletedAt ? Date.parse(params.latestQuizCompletedAt) : 0;
  const maxRecentMs = Math.max(latestMockMs, latestQuizMs, 1);

  const dueBySubject = new Map<string, DueRevisionRecommendation>();
  for (const rev of params.dueRevisions) {
    if (!dueBySubject.has(rev.subject)) dueBySubject.set(rev.subject, rev);
  }
  const dueChapterIds = new Set(params.dueRevisions.map(d => normalizeChapterId(d.chapterId)));

  const mockBreakdownMap = new Map<string, { wrong: number; accuracy: number | null }>();
  for (const b of params.latestMockPaper?.breakdown ?? []) {
    const ans = b.correct + b.wrong;
    mockBreakdownMap.set(b.name, {
      wrong: b.wrong,
      accuracy: ans > 0 ? Math.round((b.correct / ans) * 1000) / 10 : null,
    });
  }

  const buckets = new Map<string, {
    subject: string;
    maxItemScore: number;
    mockItems: typeof params.activeWeaknesses;
    quizItems: typeof params.activeWeaknesses;
    items: typeof params.activeWeaknesses;
    hasDue: boolean;
  }>();

  for (const item of params.activeWeaknesses) {
    if (item.historicalOnly) continue;
    const entry = resolveChapterEntry(item.chapter, isPro);
    const subj = item.subject || entry.subject || 'Physics';
    const fromMock = Boolean(item.sourceTypes?.some(s => String(s || '').toLowerCase() === 'full_mock'));
    const fromQuiz = !item.sourceTypes?.length || item.sourceTypes.some(s => String(s || '').toLowerCase() === 'chapter_quiz');
    const isDue = item.due || dueChapterIds.has(normalizeChapterId(item.chapter));
    const itemMs = item.latestAssessedAt ? Date.parse(item.latestAssessedAt) : 0;
    const recencyHoursDiff = itemMs > 0 ? Math.max(0, (maxRecentMs - itemMs) / 3600000) : 72;
    const recencyScore = Math.max(0, 28 - Math.min(28, recencyHoursDiff * 0.45));
    const mockUrgencyScore = fromMock ? 24 : 0;
    const errorVolumeScore = Math.min(25, item.missedCount * 8);
    const independentEvidenceScore = item.uniqueQuestions >= 2 ? 16 : item.repeatedSameQuestion ? 12 : 4;
    const revisionDueScore = isDue ? 18 : 0;
    const resourceBonus = entry.quickMock.matchType !== 'unavailable' ? 6 : 0;
    const estMinutes = entry.lessonAccessible ? 15 : 20;
    const timeFitBonus = params.remainingMinutesToday == null || params.remainingMinutesToday >= estMinutes ? 5 : 0;
    const itemScore = Math.round(mockUrgencyScore + errorVolumeScore + independentEvidenceScore + recencyScore + revisionDueScore + resourceBonus + timeFitBonus);

    if (!buckets.has(subj)) {
      buckets.set(subj, {
        subject: subj,
        maxItemScore: 0,
        mockItems: [],
        quizItems: [],
        items: [],
        hasDue: false,
      });
    }
    const b = buckets.get(subj)!;
    b.items.push(item);
    b.maxItemScore = Math.max(b.maxItemScore, itemScore);
    if (fromMock) b.mockItems.push(item);
    if (fromQuiz && !fromMock) b.quizItems.push(item);
    if (isDue || dueBySubject.has(subj)) b.hasDue = true;
  }

  const subjectPriorities: RecoveryPrioritySubjectItem[] = [];
  for (const b of buckets.values()) {
    const mockErrCount = b.mockItems.reduce((s, x) => s + Math.max(1, x.missedCount), 0);
    const mockConceptCount = b.mockItems.length;
    const quizConceptCount = b.quizItems.length;
    const repeatedCount = b.items.filter(x => x.repeatedSameQuestion || x.missedCount >= 2).length;
    const mockStat = mockBreakdownMap.get(b.subject);
    const effectiveMockErrors = Math.max(mockConceptCount, mockStat?.wrong ?? 0, mockErrCount > 0 ? 1 : 0);
    const score =
      b.maxItemScore +
      effectiveMockErrors * 20 +
      repeatedCount * 10 +
      (b.hasDue ? 10 : 0) +
      (mockStat && typeof mockStat.accuracy === 'number' && mockStat.accuracy < 70 ? 12 : 0);

    const primary = b.items[0];
    const entry = resolveChapterEntry(primary.chapter, isPro);
    let headline = '';
    if (effectiveMockErrors > 0 && b.hasDue) {
      headline = `Recover ${effectiveMockErrors} mock ${effectiveMockErrors === 1 ? 'mistake' : 'mistakes'} and complete your due chapter revision`;
    } else if (effectiveMockErrors > 0 && quizConceptCount > 0) {
      headline = `Review ${effectiveMockErrors} mock ${effectiveMockErrors === 1 ? 'mistake' : 'mistakes'} and ${quizConceptCount} earlier quiz concept${quizConceptCount === 1 ? '' : 's'}`;
    } else if (effectiveMockErrors > 0) {
      headline = `Review ${effectiveMockErrors === 1 ? 'the concept' : `the ${effectiveMockErrors} concepts`} missed in your latest mock`;
    } else if (repeatedCount > 0) {
      headline = `Strengthen ${b.items.length} repeatedly missed concept${b.items.length === 1 ? '' : 's'}`;
    } else {
      headline = `Review ${b.items.length} recent assessment concept${b.items.length === 1 ? '' : 's'}`;
    }

    const parts: string[] = [];
    if (mockStat && mockStat.wrong > 0 && mockStat.accuracy != null) {
      parts.push(`${mockStat.accuracy}% attempted accuracy (${mockStat.wrong} wrong) in latest mock`);
    }
    if (b.hasDue) parts.push('spaced chapter revision due now');
    if (repeatedCount > 0) parts.push(`${repeatedCount} repeated concept miss${repeatedCount === 1 ? '' : 'es'}`);
    parts.push(`Focus: ${b.items.slice(0, 2).map(x => x.title).join(', ')}`);

    subjectPriorities.push({
      subject: b.subject,
      score,
      headline,
      detail: parts.join(' · '),
      mockErrorsCount: mockConceptCount,
      quizConceptsCount: quizConceptCount,
      totalActiveConcepts: b.items.length,
      hasDueRevision: b.hasDue,
      primaryChapterId: primary.chapter,
      primaryChapterTitle: primary.chapterTitle,
      lessonRoute: entry.lessonRoute,
      lessonAccessible: entry.lessonAccessible,
      topTopicId: primary.topicId,
      actionRoute: entry.lessonAccessible
        ? buildConceptRevisionRoute({ subject: b.subject, chapterId: primary.chapter, topicId: primary.topicId })
        : 'mock_tests:quick:' + primary.chapter,
    });
  }

  subjectPriorities.sort(
    (a, b) => b.score - a.score || b.mockErrorsCount - a.mockErrorsCount || a.subject.localeCompare(b.subject),
  );

  return {
    postMockActive: Boolean(latestMockMs > 0 && latestMockMs >= latestQuizMs),
    subjectPriorities,
  };
}

function mapPlannedSessionToRecommendation(
  session: PlannedSessionSummary,
  isPro: boolean,
  prefix: string,
): StudyActionRecommendation {
  const chapId = normalizeChapterId(session.chapterId || session.chapter || extractChapterIdFromRoute(session.route));
  const title = chapId ? canonicalChapterTitle(chapId, session.title) : session.title;
  const subj = session.subject || (chapId ? LESSON_MAP.get(chapId)?.subject : undefined);
  const accessible = chapId ? isChapterAccessible(chapId, isPro) : true;
  const isQuick = Boolean(
    session.activityType === 'QUIZ_PRACTICE_SET' ||
      session.kind?.toLowerCase().includes('quick') ||
      session.title?.toLowerCase().includes('quick'),
  );
  const actType =
    session.kind === 'Mock test' && !isQuick
      ? 'FULL_MOCK'
      : session.kind === 'Past papers'
        ? 'PYQ'
        : isQuick || session.activityType === 'CHAPTER_QUIZ' || session.route?.endsWith('::quiz')
          ? 'QUIZ'
          : session.kind === 'Revision'
            ? 'REVISION'
            : 'LESSON';

  return {
    activityType: actType,
    subject: subj,
    chapterId: chapId || undefined,
    chapterTitle: title,
    heading: `${prefix}: ${title}`,
    prefix,
    title,
    reason: session.minutes
      ? `${prefix} (${formatPlannedMinutes(session.minutes)}${subj ? ` · ${subj}` : ''}).`
      : `${prefix}${subj ? ` · ${subj}` : ''}.`,
    completionState: 'NOT_STARTED',
    source: 'STUDY_PLAN',
    classification: 'scheduled',
    estimatedMinutes: session.minutes,
    route: normalizeRoute(session.route),
    ctaLabel: actType === 'QUIZ' ? `Start ${subj ? `${subj} ` : ''}Quiz` : `Open ${title}`,
    accessible,
    topic: title,
  };
}

/**
 * Shared recommendation resolver separating:
 * - Next scheduled study session (confirmed plan only — never stale SLS cross-subject rec)
 * - Overdue scheduled tasks
 * - Spaced revision due queue
 * - Latest assessment recovery (scoped to latest chapter only)
 * - Optional additional practice
 */
export function resolveUnifiedStudyRecommendations(
  input: ResolveNextStudyActionInput,
): UnifiedStudyRecommendations {
  const isPro = input.isPro ?? false;
  const completedSet = buildCompletedChapterSet(input.dashboardData?.completed_lessons);
  const primary = resolveNextStudyAction(input);

  const nextScheduledSession: StudyActionRecommendation | null =
    input.planReady && primary.source === 'STUDY_PLAN'
      ? {
          ...primary,
          prefix: 'Next scheduled study session',
        }
      : null;

  const overdueTasks: StudyActionRecommendation[] = input.planReady
    ? (input.overdueSessions ?? [])
        .filter((s) => s && !s.done && !s.verifiedDone && !s.markedDone && !s.skipped && !s.cancelled)
        .filter((s) => {
          const chapId = normalizeChapterId(s.chapterId || s.chapter || extractChapterIdFromRoute(s.route));
          return !chapId || isChapterAccessible(chapId, isPro);
        })
        .map((s) => mapPlannedSessionToRecommendation(s, isPro, 'Overdue study task'))
    : [];

  const revSeen = new Set<string>();
  const dueRevisions: DueRevisionRecommendation[] = [];
  for (const item of input.slsData?.revision?.revisionQueue ?? []) {
    if (!item || !item.chapterId) continue;
    const chapId = normalizeChapterId(item.chapterId);
    if (!chapId || revSeen.has(chapId)) continue;
    const isDueNow = Boolean(
      item.isDue ||
        item.isOverdue ||
        item.dueStatus === 'DUE_TODAY' ||
        item.dueStatus === 'OVERDUE' ||
        (typeof item.daysUntilReview === 'number' && item.daysUntilReview <= 0),
    );
    if (!isDueNow) continue;
    if (!isChapterAccessible(chapId, isPro)) continue;
    // Only deduplicate if today's scheduled task is literally revising this same chapter
    if (
      nextScheduledSession?.activityType === 'REVISION' &&
      normalizeChapterId(nextScheduledSession.chapterId) === chapId
    ) {
      continue;
    }
    revSeen.add(chapId);
    const meta = LESSON_MAP.get(chapId);
    dueRevisions.push({
      chapterId: chapId,
      chapterTitle: canonicalChapterTitle(chapId, item.chapterTitle),
      subject: item.subject || meta?.subject || 'General',
      dueStatus: item.dueStatus || (item.isOverdue ? 'OVERDUE' : 'DUE_TODAY'),
      isOverdue: Boolean(item.isOverdue || item.dueStatus === 'OVERDUE'),
      nextReviewDateIst: item.nextReviewDateIst ?? null,
      nextReviewAt: item.nextReviewAt ?? null,
      masteryScore: item.masteryScore,
      route: `/smart-lessons/${chapId}`,
      reason:
        item.dueStatus === 'OVERDUE' || item.isOverdue
          ? 'Spaced revision is overdue for this chapter.'
          : 'Due for spaced revision today.',
    });
  }

  const recentAttempts = input.slsData?.analytics?.analytics?.recentAttempts ?? [];
  const sortedAttempts = [...recentAttempts].sort(
    (a, b) => Date.parse(b.completedAt || '') - Date.parse(a.completedAt || ''),
  );
  const scopedChapterId =
    normalizeChapterId(input.latestChapterId) ||
    (sortedAttempts[0]?.chapterId ? normalizeChapterId(sortedAttempts[0].chapterId) : '');

  let latestAssessmentRecovery: StudyActionRecommendation | null = null;
  if (scopedChapterId) {
    const chapterMeta = LESSON_MAP.get(scopedChapterId);
    const chapterTitle = canonicalChapterTitle(scopedChapterId, scopedChapterId);
    const unresolvedTopics = [
      ...(input.slsData?.weaknesses?.weaknessAnalysis?.weakTopics ?? []),
      ...(input.slsData?.weaknesses?.weaknessAnalysis?.conceptsToRevisit ?? []),
      ...(input.slsData?.weaknesses?.weaknessAnalysis?.insufficientEvidence?.topics ?? []),
    ].filter((t) => {
      if (!t || normalizeChapterId(t.chapterId) !== scopedChapterId) return false;
      if (t.accuracy >= 100 || t.historicalOnly || t.resolvedInLatestAttempt) return false;
      return t.latestOutcome !== 'correct';
    });

    const latestAttemptForChapter = sortedAttempts.find(
      (a) => normalizeChapterId(a.chapterId) === scopedChapterId,
    );
    const hasMistakesInLatest = Boolean(
      latestAttemptForChapter && ((latestAttemptForChapter.wrong ?? 0) + (latestAttemptForChapter.unanswered ?? 0)) > 0,
    );

    if (unresolvedTopics.length > 0) {
      const topTopic = unresolvedTopics[0];
      const topicLabel = topTopic.topicTitle || formatTopicLabel(topTopic.topicId);
      latestAssessmentRecovery = {
        activityType: 'REVISION',
        subject: chapterMeta?.subject,
        chapterId: scopedChapterId,
        chapterTitle,
        heading: `Review ${topicLabel}`,
        prefix: 'Latest assessment recovery',
        title: topicLabel,
        reason: `Missed in your recent ${chapterMeta?.subject || 'chapter'} assessment of ${chapterTitle}. Review the mapped concept section directly.`,
        completionState: completedSet.has(scopedChapterId) ? 'COMPLETED' : 'IN_PROGRESS',
        source: 'SLS_WEAKNESS',
        classification: 'supplementary',
        route: buildConceptRevisionRoute({
          subject: chapterMeta?.subject,
          chapterId: scopedChapterId,
          topicId: topTopic.topicId,
        }),
        ctaLabel: 'Review Concept',
        accessible: isChapterAccessible(scopedChapterId, isPro),
        topic: topicLabel,
      };
    } else if (hasMistakesInLatest) {
      latestAssessmentRecovery = {
        activityType: 'REVISION',
        subject: chapterMeta?.subject,
        chapterId: scopedChapterId,
        chapterTitle,
        heading: `Review ${chapterTitle} mistakes`,
        prefix: 'Latest assessment recovery',
        title: chapterTitle,
        reason: `Revisit the questions you missed in ${chapterTitle} before moving on.`,
        completionState: completedSet.has(scopedChapterId) ? 'COMPLETED' : 'IN_PROGRESS',
        source: 'SLS_WEAKNESS',
        classification: 'supplementary',
        route: `/smart-lessons/${scopedChapterId}`,
        ctaLabel: 'Review Chapter',
        accessible: isChapterAccessible(scopedChapterId, isPro),
        topic: chapterTitle,
      };
    }
  }

  let optionalPractice: StudyActionRecommendation | null = null;
  const pendingQuiz = findQuizPendingChapter(completedSet, input.slsData, isPro);
  if (
    pendingQuiz &&
    pendingQuiz.chapterId !== nextScheduledSession?.chapterId &&
    pendingQuiz.chapterId !== scopedChapterId
  ) {
    optionalPractice = {
      activityType: 'QUIZ',
      subject: pendingQuiz.subject,
      chapterId: pendingQuiz.chapterId,
      chapterTitle: pendingQuiz.title,
      heading: `Check your understanding of ${pendingQuiz.title}`,
      prefix: 'Optional additional practice',
      title: pendingQuiz.title,
      reason: `You've finished the learning modules in ${pendingQuiz.title}. Try its chapter quiz when ready.`,
      completionState: 'COMPLETED',
      source: 'QUIZ_PENDING',
      classification: 'optional',
      route: `/smart-lessons/${pendingQuiz.chapterId}::quiz`,
      ctaLabel: 'Take chapter quiz',
      accessible: true,
      topic: pendingQuiz.title,
    };
  } else if (input.nextGlobalRecommendation?.chapterId) {
    const gChap = normalizeChapterId(input.nextGlobalRecommendation.chapterId);
    const gEligible =
      gChap &&
      isChapterAccessible(gChap, isPro) &&
      gChap !== nextScheduledSession?.chapterId &&
      gChap !== scopedChapterId &&
      !revSeen.has(gChap);
    if (gEligible) {
      const gMeta = LESSON_MAP.get(gChap);
      const gTitle = canonicalChapterTitle(gChap, input.nextGlobalRecommendation.chapterTitle);
      optionalPractice = {
        activityType: 'REVISION',
        subject: input.nextGlobalRecommendation.subject || gMeta?.subject,
        chapterId: gChap,
        chapterTitle: gTitle,
        heading: `Additional practice: ${gTitle}`,
        prefix: 'Optional additional practice',
        title: gTitle,
        reason: `Additional cross-subject practice suggested after your planned work in ${gTitle}.`,
        completionState: completedSet.has(gChap) ? 'COMPLETED' : 'NOT_STARTED',
        source: 'SLS_WEAKNESS',
        classification: 'optional',
        route: `/smart-lessons/${gChap}`,
        ctaLabel: 'Practise Chapter',
        accessible: true,
        topic: gTitle,
      };
    }
  }

  return {
    nextScheduledSession,
    overdueTasks,
    dueRevisions,
    latestAssessmentRecovery,
    optionalPractice,
  };
}

/**
 * Resolves Smart Coach output from the exact same learning-state and study-plan
 * inputs used by the Dashboard Hero so both surfaces never contradict each other.
 */
export function resolveSmartCoachRecommendation(input: ResolveNextStudyActionInput): SmartCoachView {
  const primary = resolveNextStudyAction(input);
  const completedSet = buildCompletedChapterSet(input.dashboardData?.completed_lessons);
  const isPro = input.isPro ?? false;

  // Surface a clearly labelled optional quiz card when today's primary task is a
  // different scheduled lesson, so completed reading invites assessment honestly.
  let optionalQuiz: StudyActionRecommendation | null = null;
  if (primary.source === 'STUDY_PLAN' && primary.activityType !== 'QUIZ') {
    const pendingQuiz = findQuizPendingChapter(completedSet, input.slsData, isPro);
    if (pendingQuiz && pendingQuiz.chapterId !== primary.chapterId) {
      optionalQuiz = {
        activityType: 'QUIZ',
        subject: pendingQuiz.subject,
        chapterId: pendingQuiz.chapterId,
        chapterTitle: pendingQuiz.title,
        heading: `Check your understanding of ${pendingQuiz.title}`,
        prefix: 'Optional assessment',
        title: pendingQuiz.title,
        reason: "You've finished the learning modules. Take a chapter quiz to see which concepts need more practice.",
        completionState: 'COMPLETED',
        source: 'QUIZ_PENDING',
        classification: 'optional',
        route: `/smart-lessons/${pendingQuiz.chapterId}::quiz`,
        ctaLabel: 'Take chapter quiz',
        accessible: true,
        topic: pendingQuiz.title,
      };
    }
  }

  const totalQuizAttempts = input.slsData?.analytics?.analytics?.overall?.totalAttempts ?? 0;
  const totalMockAttempts = input.dashboardData?.total_attempts ?? 0;
  const totalAssessments = totalQuizAttempts + totalMockAttempts;

  // Recent accomplishment summary — strictly scoped to the latest quiz chapter (never mixes subjects)
  const recentAttemptsList = input.slsData?.analytics?.analytics?.recentAttempts ?? [];
  const latestQuiz = recentAttemptsList.length > 0
    ? [...recentAttemptsList].sort((a, b) => Date.parse(b.completedAt || '') - Date.parse(a.completedAt || ''))[0]
    : null;
  const latestIsCleanSameChapter = (chapterId: string) =>
    Boolean(
      latestQuiz &&
      normalizeChapterId(latestQuiz.chapterId) === normalizeChapterId(chapterId) &&
      (latestQuiz.accuracy >= 100 || (latestQuiz.wrong === 0 && latestQuiz.correct > 0))
    );
  // Use the single canonical Weak Areas / Dashboard concept engine so active & recovered counts NEVER drift across screens
  const canonicalCollections = input.slsData
    ? getWeakAreaCollections(input.slsData, input.performanceSupplement)
    : { active: [], resolved: [] };
  const allRevisitSorted: CoachRevisitConcept[] = [
    ...canonicalCollections.active.map(item => ({
      chapterId: normalizeChapterId(item.chapter),
      chapterTitle: canonicalChapterTitle(item.chapter, item.chapterTitle),
      topicId: item.topicId,
      topicLabel: item.title || formatTopicLabel(item.topicId),
      missedCount: Math.max(1, item.missedCount),
      historicalOnly: false,
    })),
    ...canonicalCollections.resolved.map(item => ({
      chapterId: normalizeChapterId(item.chapter),
      chapterTitle: canonicalChapterTitle(item.chapter, item.chapterTitle),
      topicId: item.topicId,
      topicLabel: item.title || formatTopicLabel(item.topicId),
      missedCount: Math.max(1, item.missedCount),
      historicalOnly: true,
    })),
  ].sort((a, b) => {
    const histDiff = (a.historicalOnly ? 1 : 0) - (b.historicalOnly ? 1 : 0);
    if (histDiff !== 0) return histDiff;
    const sameLatestA = latestQuiz && normalizeChapterId(latestQuiz.chapterId) === a.chapterId ? 0 : 1;
    const sameLatestB = latestQuiz && normalizeChapterId(latestQuiz.chapterId) === b.chapterId ? 0 : 1;
    if (sameLatestA !== sameLatestB) return sameLatestA - sameLatestB;
    const repA = a.missedCount >= 2 ? 0 : 1;
    const repB = b.missedCount >= 2 ? 0 : 1;
    if (repA !== repB) return repA - repB;
    return b.missedCount - a.missedCount || a.topicLabel.localeCompare(b.topicLabel);
  });
  // Fallback defense for custom synthetic fixtures whose chapterId isn't in catalog/analytics.chapters
  if (allRevisitSorted.length === 0 && input.slsData) {
    const seenFb = new Set<string>();
    const weaknessCandidates = [
      ...(input.slsData?.weaknesses?.weaknessAnalysis?.weakTopics ?? []),
      ...(input.slsData?.weaknesses?.weaknessAnalysis?.conceptsToRevisit ?? []),
      ...(input.slsData?.weaknesses?.weaknessAnalysis?.insufficientEvidence?.topics ?? []),
    ];
    for (const t of weaknessCandidates) {
      if (!t || isPurelySkippedWeaknessTopic(t)) continue;
      if ((t.accuracy ?? 100) >= 100 && (t.incorrectCount ?? t.wrong ?? 0) <= 0) continue;
      const chId = normalizeChapterId(t.chapterId);
      const topId = normalizeTopicAlias(t.topicId, t.chapterId);
      const key = `${chId}::${topId}`;
      if (!chId || !topId || seenFb.has(key)) continue;
      seenFb.add(key);
      const outcome = (t as { latestOutcome?: string | null }).latestOutcome;
      if (outcome === 'unanswered' && (t.incorrectCount ?? t.wrong ?? 0) <= 0) continue;
      const isHist =
        outcome === 'correct' ||
        (outcome !== 'incorrect' && outcome !== 'unanswered' && Boolean(
          t.historicalOnly || t.resolvedInLatestAttempt || latestIsCleanSameChapter(chId)
        ));
      allRevisitSorted.push({
        chapterId: chId,
        chapterTitle: canonicalChapterTitle(chId, t.chapterTitle || chId),
        topicId: topId,
        topicLabel: t.topicTitle || formatTopicLabel(topId),
        missedCount: Math.max(1, t.incorrectCount ?? t.wrong ?? 1),
        historicalOnly: isHist,
      });
    }
  }
  const activeRevisit = allRevisitSorted.filter(c => !c.historicalOnly);
  const resolvedRevisit = allRevisitSorted.filter(c => c.historicalOnly);
  const latestChNorm = latestQuiz ? normalizeChapterId(latestQuiz.chapterId) : null;
  const sameChapterRecovered = latestChNorm
    ? resolvedRevisit.filter(c => c.chapterId === latestChNorm)
    : [];
  const latestRev = latestChNorm
    ? (input.slsData?.revision?.revisionQueue ?? []).find(r => normalizeChapterId(r.chapterId) === latestChNorm) ?? null
    : null;
  const formatCoachRevDate = (rev: typeof latestRev): string | null => {
    if (!rev) return null;
    if (rev.nextReviewDateIst && /^\d{4}-\d{2}-\d{2}$/.test(rev.nextReviewDateIst)) {
      const d = new Date(`${rev.nextReviewDateIst}T00:00:00Z`);
      if (!Number.isNaN(d.getTime())) {
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', timeZone: 'UTC' });
      }
    }
    if (rev.nextReviewAt && Number.isFinite(Date.parse(rev.nextReviewAt))) {
      return new Date(rev.nextReviewAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' });
    }
    return null;
  };
  const recentRevDateText = formatCoachRevDate(latestRev);
  const recentRevDays = typeof latestRev?.scheduledIntervalDays === 'number' && latestRev.scheduledIntervalDays > 0
    ? latestRev.scheduledIntervalDays
    : null;

  // Populate chapter check-in copy AFTER partitioning active vs recovered concepts so grammar & context always match
  let recentCheckInHeadline: string | null = null;
  let recentSummary: string | null = null;
  let recentDeltaSummary: string | null = null;
  let recentRecoveryNote: string | null = null;
  let recentQuizChapterId: string | null = null;
  let recentQuizSubject: string | null = null;
  if (latestQuiz) {
    recentQuizChapterId = normalizeChapterId(latestQuiz.chapterId);
    const chTitle = canonicalChapterTitle(latestQuiz.chapterId, latestQuiz.chapterId);
    const chLesson = LESSONS_DATA.find(l => l.id === recentQuizChapterId);
    const subjLabel = chLesson?.subject || (latestQuiz as { subject?: string }).subject || 'Quiz';
    recentQuizSubject = subjLabel;
    recentCheckInHeadline = `${subjLabel} check-in`;
    const answered = (latestQuiz.correct ?? 0) + (latestQuiz.wrong ?? 0);
    const acc = answered > 0 ? Math.round((latestQuiz.correct / answered) * 100) : Math.round(latestQuiz.accuracy ?? 0);
    const isPerfect = acc === 100 && latestQuiz.totalQuestions > 0 && latestQuiz.correct === latestQuiz.totalQuestions;
    const chAna = (input.slsData?.analytics?.analytics?.chapters ?? []).find(
      c => normalizeChapterId(c.chapterId) === recentQuizChapterId
    ) as {
      attempts?: number;
      latestAttemptCorrect?: number | null;
      latestAttemptTotal?: number | null;
      previousAttemptCorrect?: number | null;
      previousAttemptTotal?: number | null;
      isComparablePrevious?: boolean | null;
      comparableDeltaCorrect?: number | null;
    } | undefined;
    const hasComparableDelta = Boolean(
      chAna &&
      chAna.previousAttemptCorrect != null &&
      chAna.previousAttemptTotal != null &&
      chAna.latestAttemptTotal != null &&
      chAna.previousAttemptTotal === chAna.latestAttemptTotal &&
      chAna.isComparablePrevious !== false &&
      typeof chAna.comparableDeltaCorrect === 'number'
    );
    const delta = hasComparableDelta ? chAna!.comparableDeltaCorrect! : 0;
    const isPerfectRecovery = isPerfect && hasComparableDelta && delta > 0 && sameChapterRecovered.length > 0;
    if (isPerfectRecovery) {
      recentSummary = `Excellent recovery — ${latestQuiz.correct}/${latestQuiz.totalQuestions}`;
      const recoveredPhrase =
        sameChapterRecovered.length === 1
          ? 'the concept you missed previously'
          : sameChapterRecovered.length === 2
            ? 'both concepts you missed previously'
            : `all ${sameChapterRecovered.length} concepts you missed previously`;
      recentDeltaSummary = `You improved from ${chAna!.previousAttemptCorrect}/${chAna!.previousAttemptTotal} to ${latestQuiz.correct}/${latestQuiz.totalQuestions} and corrected ${recoveredPhrase}.`;
      recentRecoveryNote = recentRevDateText
        ? `Review ${sameChapterRecovered.length === 1 ? 'this concept' : 'these concepts'} on ${recentRevDateText} to check retention.`
        : recentRevDays != null
          ? `Review ${sameChapterRecovered.length === 1 ? 'this concept' : 'these concepts'} again in ${recentRevDays} ${recentRevDays === 1 ? 'day' : 'days'} to check retention.`
          : `Revisit ${sameChapterRecovered.length === 1 ? 'this concept' : 'these concepts'} during your next revision to strengthen retention.`;
    } else {
      if (hasComparableDelta) {
        if (delta < 0) {
          recentDeltaSummary = `${Math.abs(delta)} fewer correct ${Math.abs(delta) === 1 ? 'answer' : 'answers'} than your previous attempt (${chAna!.previousAttemptCorrect}/${chAna!.previousAttemptTotal} → ${latestQuiz.correct}/${latestQuiz.totalQuestions}).`;
        } else if (delta > 0) {
          recentDeltaSummary = `${delta} more correct ${delta === 1 ? 'answer' : 'answers'} than your previous attempt (${chAna!.previousAttemptCorrect}/${chAna!.previousAttemptTotal} → ${latestQuiz.correct}/${latestQuiz.totalQuestions}).`;
        } else {
          recentDeltaSummary = `Consistent with your previous attempt (${chAna!.previousAttemptCorrect}/${chAna!.previousAttemptTotal}).`;
        }
      }
      recentSummary = isPerfect
        ? `Excellent work on ${chTitle} — you scored ${latestQuiz.correct}/${latestQuiz.totalQuestions} (100%) in your latest chapter quiz.`
        : `Recent quiz: ${chTitle} (${latestQuiz.correct}/${latestQuiz.totalQuestions} · ${acc}%)`;
      if (isPerfect && activeRevisit.length === 0 && sameChapterRecovered.length === 0) {
        recentRecoveryNote = `Your latest ${subjLabel} quiz was error-free. Keep your progress going with your next scheduled session.`;
      }
    }
  } else if (completedSet.size > 0) {
    const firstCompleted = Array.from(completedSet)[0];
    recentSummary = `Completed reading: ${canonicalChapterTitle(firstCompleted, firstCompleted)}`;
  }

  const recentMissedTopics = activeRevisit.length > 0
    ? activeRevisit
    : sameChapterRecovered.length > 0
      ? sameChapterRecovered
      : resolvedRevisit;
  const conceptToRevisit: CoachRevisitConcept | null = recentMissedTopics[0] ?? null;

  const classificationLabel =
    primary.classification === 'scheduled'
      ? "Today's study plan"
      : primary.classification === 'optional'
        ? 'Optional assessment'
        : primary.classification === 'supplementary'
          ? 'Suggested review'
          : primary.classification === 'complete'
            ? "Today's plan complete"
            : primary.classification === 'loading'
              ? 'Loading'
              : 'Recommended next step';

  const evidenceNote =
    totalAssessments === 0
      ? completedSet.size > 0
        ? 'Reading progress recorded. Complete a chapter quiz or full mock to unlock accuracy-based insights.'
        : 'Complete a chapter quiz or full mock to unlock personalised accuracy-based recommendations.'
      : `Based on ${pluralize(totalQuizAttempts, 'chapter quiz', 'chapter quizzes')}${totalMockAttempts > 0 ? ` and ${pluralize(totalMockAttempts, 'full mock')}` : ''}.`;

  const unified = resolveUnifiedStudyRecommendations(input);
  const recoveryPriorities = resolveRecoveryPriorities({
    performanceSupplement: input.performanceSupplement,
    activeWeaknesses: canonicalCollections.active,
    dueRevisions: unified.dueRevisions,
    latestQuizCompletedAt: latestQuiz?.completedAt ?? null,
    latestMockPaper: input.latestMockPaper ?? null,
    remainingMinutesToday: input.remainingMinutesToday ?? null,
    isPro: Boolean(input.isPro),
  });

  return {
    primary,
    optionalQuiz,
    dueRevisions: unified.dueRevisions,
    overdueTasks: unified.overdueTasks,
    recoveryPriorities:
      recoveryPriorities.subjectPriorities.length > 0 ? recoveryPriorities : null,
    classificationLabel,
    evidenceNote,
    recentCheckInHeadline,
    recentSummary,
    recentDeltaSummary,
    recentRecoveryNote,
    recentQuizChapterId,
    recentQuizSubject,
    recentRecoveredCount: activeRevisit.length === 0 ? recentMissedTopics.filter(c => c.historicalOnly).length : 0,
    recentMissedTopics,
    conceptToRevisit,
  };
}
