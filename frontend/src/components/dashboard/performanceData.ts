import { count, percentage, requireData, useStudentResource } from '../../hooks/useStudentResource';
import type { Attempt } from './insightData';

type Topic = { topic: string; accuracy: string };
type Subject = { name: string; score: number; status: string };
type Insights = {
  success: boolean;
  overview: { questionsSolved: number; studyStreak: number; mocksCompleted: number };
  readiness: { current: number; target: number; evidenceLevel: string };
  sourceAvailability: Record<string, string>;
  subjectPerformance: Subject[];
  weakTopics: Topic[];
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
  const topics = (list: Topic[]) => complete && Array.isArray(list) ?
    list.filter(t => typeof t?.topic === 'string' && /^(100|\d{1,2})%$/.test(t.accuracy)).slice(0, 4) : [];
  return { complete, target: r.target, current: complete && evidence ? r.current : null,
    early: r.evidenceLevel !== 'SUFFICIENT', questions: complete ? o.questionsSolved : null,
    streak: complete ? o.studyStreak : null, scores: complete ? scores : [],
    weak: topics(result.weakTopics), strong: topics(result.strongTopics) };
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

export const readinessExplanation = 'Overall readiness starts with quiz accuracy or, before your first quiz, lesson progress. After a mock, your latest mock accuracy counts for 50%, average mock accuracy for 30% and study progress for 20%. The mock report assesses that paper separately.';

export function readinessTarget({ current, target, early }: ReturnType<typeof parsePerformance>) {
  if (current == null) return '';
  const gap = target - current;
  return 'Target ' + target + '% · ' + (early ? 'Early estimate' : gap <= 0 ? 'Target reached' :
    gap === 1 ? '1 point to go' : gap + ' points to go');
}
