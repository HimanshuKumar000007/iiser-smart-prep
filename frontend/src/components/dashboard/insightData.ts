import { Atom, Dna, FlaskConical, Pi } from 'lucide-react';
import { LESSONS_DATA } from '../../data/lessons';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import type { SlsDashboardData } from '../../types/sls';

export const subjects = [
  { name: 'Physics', tone: 'sky', icon: Atom, chapter: 'phy_units' },
  { name: 'Chemistry', tone: 'mint', icon: FlaskConical, chapter: 'chem_basic_concepts' },
  { name: 'Mathematics', tone: 'violet', icon: Pi, chapter: 'math_sets' },
  { name: 'Biology', tone: 'peach', icon: Dna, chapter: 'bio_diversity' },
];

export type ReportRow = {
  id: string;
  subject: string;
  title: string;
  note: string;
  metric: string;
  progress?: number;
  due?: boolean;
  route: string;
};

const chapters = new Map(LESSONS_DATA.map(item => [item.id, item]));
const lesson = (id: string) => '/smart-lessons/' + id;
const chapterName = (id: string, name?: string | null) =>
  name || chapters.get(id)?.title || id.replaceAll('_', ' ');
const percent = (n: number) => Number.isFinite(n) ? Math.round(n) + '%' : '—';
const readable = (name = 'review') => name.charAt(0).toUpperCase() + name.slice(1).replaceAll('_', ' ').toLowerCase();

export function reportDate(value: string | null) {
  if (!value || !Number.isFinite(Date.parse(value))) return '';
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function getReportRows(data: DashboardData | null, lessons: SlsDashboardData) {
  const analysis = lessons.weaknesses?.weaknessAnalysis;
  const weakChapters: ReportRow[] = (analysis?.weakChapters ?? []).map(item => ({
    id: item.chapterId,
    subject: item.subject || chapters.get(item.chapterId)?.subject || 'Chapter',
    title: chapterName(item.chapterId, item.chapterTitle),
    note: readable(item.severity) + ' priority · ' + item.attempts + (item.attempts === 1 ? '\u00a0attempt' : '\u00a0attempts'),
    metric: percent(item.accuracy), progress: item.accuracy,
    route: lesson(item.chapterId),
  }));
  const topics: ReportRow[] = (analysis?.weakTopics ?? []).map(item => ({
    id: item.chapterId + '-' + item.topicId,
    subject: chapters.get(item.chapterId)?.subject || 'Topic',
    title: item.topicTitle || item.topicId?.replaceAll('_', ' ') || 'Review topic',
    note: chapterName(item.chapterId, item.chapterTitle),
    metric: percent(item.accuracy), progress: item.accuracy,
    route: lesson(item.chapterId),
  }));

  // An unattempted subject has no measured accuracy. Never rank it as a weak area.
  const mocks: ReportRow[] = (data?.subject_performance ?? [])
    .filter(row => row.attempts > 0 && Number.isFinite(row.accuracy) && row.accuracy < 75)
    .sort((a, b) => a.accuracy - b.accuracy)
    .map(item => {
      const subject = subjects.find(s => s.name.toLowerCase() === item.subject.toLowerCase());
      return {
        id: item.subject, subject: subject?.name || 'Mock test', title: subject?.name || item.subject,
        note: item.attempts + (item.attempts === 1 ? ' mock attempt' : ' mock attempts'),
        metric: percent(item.accuracy), progress: item.accuracy,
        route: subject ? 'smart_lessons:' + subject.name : 'mock_tests:history',
      };
    });

  const mastery: ReportRow[] = (lessons.mastery?.mastery ?? [])
    .filter(chapter => chapter.attemptCount > 0)
    .sort((a, b) => a.masteryScore - b.masteryScore)
    .map(item => ({
      id: item.chapterId, subject: item.subject,
      title: chapterName(item.chapterId, item.chapterTitle),
      note: readable(item.state) + ' · Latest quiz ' + percent(item.latestAttemptAccuracy),
      metric: Math.round(item.masteryScore) + '/100', progress: item.masteryScore,
      route: lesson(item.chapterId),
    }));

  const queue = lessons.revision?.revisionQueue ?? [];
  const revision: ReportRow[] = queue
    .map(item => ({
      id: item.id, subject: item.subject, title: chapterName(item.chapterId, item.chapterTitle),
      note: item.lastAttemptedAt ? 'Last practised ' + reportDate(item.lastAttemptedAt) : 'Chapter review',
      due: item.isDue,
      metric: item.isDue ? 'Due now' : reportDate(item.nextReviewAt) || 'Upcoming',
      route: lesson(item.chapterId),
    }));
  return { weakChapters, topics, mocks, mastery, revision, due: queue.filter(item => item.isDue).length };
}

export function nextStep(lessons: SlsDashboardData, plan: StudentActionPlan | null) {
  const due = lessons.revision?.revisionQueue?.find(item => item.isDue);
  if (due) return {
    text: chapterName(due.chapterId, due.chapterTitle) + ' is due for revision.',
    label: 'Review chapter', route: lesson(due.chapterId),
  };
  const rec = lessons.recommendations?.recommendations?.[0];
  if (rec?.chapterId) {
    const quiz = rec.actionType === 'RETRY_CHAPTER_QUIZ';
    const title = chapterName(rec.chapterId, rec.chapterTitle);
    return {
      text: rec.subject ? rec.subject + ' · ' + title : title,
      label: quiz ? 'Retry quiz' : rec.actionType === 'CONTINUE_LEARNING' ? 'Continue lesson' : 'Review chapter',
      route: lesson(rec.chapterId) + (quiz ? '::quiz' : ''),
    };
  }
  const action = plan?.primaryAction;
  if (action?.route && action.type !== 'NO_ACTION') return {
    text: action.title, label: action.ctaLabel,
    route: action.route === '/mock-tests' ? 'mock_tests' : action.route,
  };
  return { text: 'Choose a chapter to practise next.', label: 'Browse lessons', route: 'smart_lessons' };
}
