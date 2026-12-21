import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { SlsDashboardData } from '../../types/sls';
import {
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
  route: string;
  topic?: string;
  reason?: string;
  classification?: StudyActionRecommendation['classification'];
};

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
    ctaLabel: action.ctaLabel,
    route: action.route,
    topic: action.topic,
    reason: action.reason,
    classification: action.classification,
  };
}
