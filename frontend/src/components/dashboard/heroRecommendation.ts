import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { SlsDashboardData } from '../../types/sls';
import { DETAILED_LESSONS } from '../../data/lessonContent';
import mockCatalog from '../../data/mockTests/mockCatalog.json';
import { getActiveQuizStorageKey, getLessonUserScope } from '../smart-lessons/shared/lessonResumeState';
import {
  getLessonDurationMeta,
  pluralize,
  resolveNextStudyAction,
  type PlannedSessionSummary,
  type StudyActionRecommendation,
} from './learningState';

export type HeroRecommendationInput = {
  plan: StudentActionPlan | null;
  dashboardData?: DashboardData | null;
  slsData?: SlsDashboardData | null;
  started: boolean;
  planReady: boolean;
  loading?: boolean;
  isPro?: boolean;
  todaySessions?: PlannedSessionSummary[];
  /** Kept for backwards compatibility; callers should pass todaySessions so future days never override today. */
  nextPlannedSession?: PlannedSessionSummary | null;
};

export type HeroRecommendation = {
  state:
    | 'LOADING'
    | 'A_SUGGESTED_START'
    | 'B_CONTINUE_LEARNING'
    | 'C_UP_NEXT_PLAN'
    | 'D_RECOMMENDED_REVISION'
    | 'E_PLAN_COMPLETE'
    | 'F_QUIZ_PENDING';
  prefix: string;
  title: string;
  ctaLabel: string;
  metadata?: string;
  route: string;
  topic?: string;
  reason?: string;
  classification?: StudyActionRecommendation['classification'];
};

// The reader restores only a matching, user-scoped attempt. Never change the draft here.
function hasQuizDraft(chapterId: string, questions: number) {
  if (typeof window === 'undefined') return false;
  try {
    const scope = getLessonUserScope();
    const raw = localStorage.getItem(getActiveQuizStorageKey(scope, chapterId));
    const draft = raw && JSON.parse(raw);
    return draft?.userScope === scope && draft.chapterId === chapterId &&
      draft.questionsCount === questions && typeof draft.attemptSeed === 'string' && !!draft.ordersByQuestionId;
  } catch {
    return false;
  }
}

// A planned time block may differ from the configured duration of the activity.
function heroPresentation(action: StudyActionRecommendation) {
  const { route, activityType, chapterId, estimatedMinutes } = action;
  const scheduled = estimatedMinutes && estimatedMinutes > 0 ? estimatedMinutes + ' min scheduled' : undefined;
  if (route === 'path' || action.source === 'LOADING') return { ctaLabel: action.ctaLabel };
  if (route === 'analytics') return { ctaLabel: 'View performance' };
  if (route === 'pyqs') return { ctaLabel: 'Practise PYQs', metadata: scheduled };
  if (route.startsWith('mock_tests:quick:')) return { ctaLabel: 'Start practice set', metadata: scheduled };
  if (activityType === 'FULL_MOCK' || route === 'mock_tests' || route.startsWith('mock_tests:mocks:')) {
    // The library route has no selected paper. Only show values shared by every full mock.
    const id = route.split(':')[2];
    const papers = mockCatalog.filter(p => id ? p.id === id : p.id.startsWith('IAT_FULL_'));
    const first = papers[0];
    const uniform = first && papers.every(p => p.questions === first.questions && p.duration === first.duration);
    return {
      ctaLabel: 'Start full mock',
      metadata: uniform ? pluralize(first.questions, 'question') + ' · ' + pluralize(first.duration, 'minute') : undefined,
    };
  }
  if (activityType === 'QUIZ' || route.endsWith('::quiz')) {
    if (!chapterId || !DETAILED_LESSONS[chapterId]) return { ctaLabel: 'Start chapter quiz' };
    const { quizQuestions } = DETAILED_LESSONS[chapterId];
    const seconds = quizQuestions.reduce((sum, q) => sum + (q.estimatedTimeSeconds || 0), 0);
    const time = seconds > 0 ? ' · About ' + pluralize(Math.max(1, Math.round(seconds / 60)), 'minute') : '';
    return {
      ctaLabel: hasQuizDraft(chapterId, quizQuestions.length) ? 'Continue activity' : 'Start chapter quiz',
      metadata: quizQuestions.length ? pluralize(quizQuestions.length, 'question') + time : undefined,
    };
  }
  const duration = getLessonDurationMeta(chapterId);
  if (activityType === 'REVISION' || action.source === 'SLS_WEAKNESS') {
    return { ctaLabel: 'Start revision', metadata: scheduled ?? (duration.revisionMinutes ? duration.revisionMinutes + ' min revision' : undefined) };
  }
  return {
    ctaLabel: action.completionState === 'IN_PROGRESS' ? 'Continue activity' : 'Start lesson',
    metadata: duration.estimatedMinutes ? duration.estimatedMinutes + ' min read' : undefined,
  };
}

/**
 * Thin wrapper over the shared resolveNextStudyAction() resolver so the
 * Dashboard Hero, Smart Coach and My Path always agree on the next step.
 */
export function resolveHeroRecommendation({
  plan,
  dashboardData,
  slsData,
  started,
  planReady,
  loading = false,
  isPro = false,
  todaySessions,
  nextPlannedSession,
}: HeroRecommendationInput): HeroRecommendation {
  const effectiveToday =
    todaySessions !== undefined
      ? todaySessions
      : nextPlannedSession && !nextPlannedSession.isFuture
        ? [nextPlannedSession]
        : [];

  const action = resolveNextStudyAction({
    plan,
    dashboardData,
    slsData,
    started,
    planReady,
    loading,
    isPro,
    todaySessions: effectiveToday,
  });

  let state: HeroRecommendation['state'] = 'A_SUGGESTED_START';
  if (action.source === 'LOADING') state = 'LOADING';
  else if (action.source === 'PLAN_COMPLETE') state = 'E_PLAN_COMPLETE';
  else if (action.source === 'STUDY_PLAN') state = 'C_UP_NEXT_PLAN';
  else if (action.source === 'ACTIVE_LESSON') state = 'B_CONTINUE_LEARNING';
  else if (action.source === 'QUIZ_PENDING') state = 'F_QUIZ_PENDING';
  else if (action.source === 'REVISION_QUEUE' || action.source === 'SLS_WEAKNESS') {
    state = 'D_RECOMMENDED_REVISION';
  }

  return {
    state,
    prefix: action.prefix,
    title: action.title,
    ...heroPresentation(action),
    route: action.route,
    topic: action.topic,
    reason: action.reason,
    classification: action.classification,
  };
}
