import { useCallback, useMemo } from 'react';
import { count, requireData, useStudentResource } from './useStudentResource';
import type { SlsDashboardData } from '../types/sls';

function parser<K extends keyof SlsDashboardData>(key: K) {
  return (payload: unknown) => {
    const value = payload as NonNullable<SlsDashboardData[K]>;
    requireData(value?.success === true && typeof value.hasData === 'boolean');
    const response = { [key]: value } as Partial<SlsDashboardData>;
    if (response.analytics) requireData(count(response.analytics.analytics?.overall?.totalAttempts));
    if (response.weaknesses) {
      const analysis = response.weaknesses.weaknessAnalysis;
      requireData(Array.isArray(analysis?.weakTopics) && Array.isArray(analysis.weakChapters));
    }
    if (response.mastery) requireData(Array.isArray(response.mastery.mastery));
    if (response.recommendations) requireData(Array.isArray(response.recommendations.recommendations));
    if (response.revision) requireData(Array.isArray(response.revision.revisionQueue));
    return value;
  };
}

const analytics = parser('analytics');
const weaknesses = parser('weaknesses');
const recommendations = parser('recommendations');
const mastery = parser('mastery');
const revision = parser('revision');

// These requests remain independent. A slow revision queue must not delay quiz results.
export function useSlsDashboard() {
  const a = useStudentResource('/api/sls/analytics', analytics);
  const w = useStudentResource('/api/sls/weaknesses', weaknesses);
  const r = useStudentResource('/api/sls/recommendations', recommendations);
  const m = useStudentResource('/api/sls/mastery', mastery);
  const q = useStudentResource('/api/sls/revision-queue', revision);
  const data = useMemo<SlsDashboardData>(() => ({
    analytics: a.data, weaknesses: w.data, recommendations: r.data, mastery: m.data, revision: q.data,
  }), [a.data, w.data, r.data, m.data, q.data]);
  const errors: Record<string, string> = {};
  for (const [key, state] of Object.entries({ analytics: a, weaknesses: w, recommendations: r, mastery: m, revision: q })) {
    if (state.error) errors[key] = state.error;
  }
  const refresh = useCallback(() => Promise.all([a.refresh(), w.refresh(), r.refresh(), m.refresh(), q.refresh()]),
    [a.refresh, w.refresh, r.refresh, m.refresh, q.refresh]);
  const slsHasNoData = !data.analytics?.hasData || data.analytics.analytics.overall.totalAttempts === 0;
  return {
    data, errors, slsHasNoData, refresh, loading: a.loading || w.loading || r.loading || m.loading || q.loading,
    stale: a.stale || w.stale || r.stale || m.stale || q.stale,
  };
}

// ── Client-side explanation builder ────────────────────────────────────
// The backend returns reasonCodes; the frontend generates human-readable text.

export function buildRecommendationExplanation(
  actionType: string,
  chapterTitle: string | null,
  topicId: string | null,
  difficulty: string | null,
  accuracy: number | null | undefined,
): string {
  const ch = chapterTitle ?? 'this chapter';
  const accStr = accuracy != null ? ` (Accuracy: ${Math.round(accuracy)}%)` : '';

  switch (actionType) {
    case 'REVISE_CHAPTER':
      return `Critical weakness detected in ${ch}${accStr}. Revise core concepts now.`;
    case 'PRACTICE_TOPIC':
      return topicId
        ? `Practice specific question sets for topic "${topicId}" under ${ch}.`
        : `Practice focused question sets in ${ch}.`;
    case 'RETRY_CHAPTER_QUIZ':
      return `Re-attempt the chapter quiz for ${ch} to verify your understanding${accStr}.`;
    case 'PRACTICE_DIFFICULTY':
      return difficulty
        ? `Focus on ${difficulty} level questions in ${ch} to build confidence.`
        : `Targeted practice needed in ${ch}.`;
    case 'CONTINUE_LEARNING':
    default:
      return `Your learning is on track. Keep progressing through the syllabus.`;
  }
}
