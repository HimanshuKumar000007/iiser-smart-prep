import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';

export type HeroRecommendationInput = {
  plan: StudentActionPlan | null;
  started: boolean;
  planReady: boolean;
  nextPlannedSession?: {
    title: string;
    route: string;
    kind?: string;
    subject?: string;
  } | null;
};

export type HeroRecommendation = {
  state: 'A_SUGGESTED_START' | 'B_CONTINUE_LEARNING' | 'C_UP_NEXT_PLAN' | 'D_RECOMMENDED_REVISION';
  prefix: string;
  title: string;
  ctaLabel: string;
  route: string;
  topic?: string;
};

const REVISION_ACTION_TYPES = new Set([
  'COMPLETE_DUE_REVISION',
  'REVISE_CRITICAL_CHAPTER',
  'POST_MOCK_REVISION',
  'PRACTICE_WEAK_TOPIC',
]);

/**
 * Derive an honest, state-specific dashboard hero learning recommendation
 * without fabricating personalisation for genuinely fresh students.
 */
export function resolveHeroRecommendation({
  plan,
  started,
  planReady,
  nextPlannedSession,
}: HeroRecommendationInput): HeroRecommendation {
  const candidates = [
    plan?.primaryAction,
    ...(plan?.dailyMissions ?? []),
    ...(plan?.secondaryActions ?? []),
  ].filter(
    (item): item is NonNullable<typeof item> =>
      Boolean(item?.route && item.type !== 'NO_ACTION' && item.state !== 'COMPLETED'),
  );

  const primary = candidates[0] ?? null;
  const normRoute = (r: string) => (r === '/mock-tests' ? 'mock_tests' : r);
  const genuineAction = Boolean(primary && primary.source !== 'SYSTEM_FALLBACK');

  const unfinished = candidates.find(
    c =>
      c.source !== 'SYSTEM_FALLBACK' &&
      (c.type === 'RESUME_ACTIVE_LESSON' || c.type === 'COMPLETE_PENDING_QUIZ'),
  );
  if (unfinished) {
    return {
      state: 'B_CONTINUE_LEARNING',
      prefix: 'Continue learning',
      title: unfinished.chapterTitle || unfinished.title,
      ctaLabel: unfinished.ctaLabel || 'Continue learning',
      route: normRoute(unfinished.route),
      topic: unfinished.chapterTitle ?? undefined,
    };
  }

  const revision = candidates.find(
    c => c.source !== 'SYSTEM_FALLBACK' && REVISION_ACTION_TYPES.has(c.type),
  );
  if (revision) {
    return {
      state: 'D_RECOMMENDED_REVISION',
      prefix: 'Recommended revision',
      title: revision.chapterTitle || revision.title,
      ctaLabel: revision.ctaLabel || 'Start revision',
      route: normRoute(revision.route),
      topic: revision.chapterTitle ?? undefined,
    };
  }

  if (planReady && nextPlannedSession) {
    return {
      state: 'C_UP_NEXT_PLAN',
      prefix: 'Up next',
      title: nextPlannedSession.title,
      ctaLabel:
        nextPlannedSession.kind === 'Mock test'
          ? 'Start test'
          : nextPlannedSession.kind === 'Past papers'
            ? 'Practise PYQs'
            : 'Start session',
      route: normRoute(nextPlannedSession.route),
      topic: nextPlannedSession.title,
    };
  }

  if ((started || genuineAction) && primary) {
    return {
      state: 'C_UP_NEXT_PLAN',
      prefix: 'Up next',
      title: primary.chapterTitle || primary.title,
      ctaLabel: primary.ctaLabel || 'Continue',
      route: normRoute(primary.route),
      topic: primary.chapterTitle ?? undefined,
    };
  }

  return {
    state: 'A_SUGGESTED_START',
    prefix: 'Suggested starting point',
    title: primary?.chapterTitle || primary?.title || 'Units, Measurements & Error Analysis',
    ctaLabel: 'Start learning',
    route: primary ? normRoute(primary.route) : '/smart-lessons/phy_units',
    topic: primary?.chapterTitle ?? 'Units, Measurements & Error Analysis',
  };
}
