import { LESSONS_DATA, freeLessonIds, type LessonItem } from '../../data/lessons';
import type { DashboardData } from '../../hooks/useDashboardData';
import type { SlsDashboardData, SlsMasteryChapter } from '../../types/sls';
import type { StudentActionPlan } from '../../hooks/useStudentActionPlan';
import { count, percentage } from '../../hooks/useStudentResource';
import { reportDate, subjects } from './insightData';

// Local reading history is scoped to this page. Signed-in progress comes from the action plan.
const openedHere = new Map<string, number>();
export function rememberLesson(id: string) {
  openedHere.set(id, Date.now());
}

const numbers = new Map<string, number>();
const catalogue = LESSONS_DATA.map(item => {
  const number = (numbers.get(item.subject) ?? 0) + 1;
  numbers.set(item.subject, number);
  return { ...item, number, intro: freeLessonIds.has(item.id) };
});

export function subjectFor(value?: string | null) {
  const key = value?.trim().toLowerCase();
  return subjects.find(s => s.name.toLowerCase() === (key === 'math' || key === 'maths' ? 'mathematics' : key));
}

export function libraryData(data: DashboardData | null, sls: SlsDashboardData, isPro: boolean, plan: StudentActionPlan | null) {
  const completed = new Set(data?.completed_lessons);
  const quizzes = new Map((sls.mastery?.mastery ?? [])
    .filter(m => count(m?.attemptCount) && m.attemptCount > 0 && percentage(m.masteryScore) && percentage(m.latestAttemptAccuracy))
    .map(m => [m.chapterId, m]));
  const continuing = new Map<string, { progress: number; opened: number }>();
  if (plan?.hasData) {
    for (const task of [plan.primaryAction, ...plan.dailyMissions, ...plan.secondaryActions]) {
      if (task?.type !== 'RESUME_ACTIVE_LESSON' || task.state === 'COMPLETED' || !task.chapterId) continue;
      const value = task.metadata?.progress;
      const last = task.metadata?.lastOpened;
      const time = typeof last === 'number' ? last : Date.parse(last);
      continuing.set(task.chapterId, {
        progress: percentage(value) ? Math.round(value) : 0,
        opened: Number.isFinite(time) ? time : 0,
      });
    }
  }
  const entries = catalogue.map(item => {
    const key = 'lesson_' + item.id;
    const quiz = quizzes.get(item.id);
    const done = completed.has(key) || completed.has(item.id);
    const resume = done ? undefined : continuing.get(item.id);
    const opened = openedHere.get(item.id) ?? resume?.opened ?? 0;
    const read = done ? 100 : (resume && resume.progress < 100 ? resume.progress : 0);
    const status = done ? 'Completed' : (opened || resume) ? 'In progress' : 'Not started';
    return { ...item, done, opened, read, quiz, status, locked: !isPro && !item.intro };
  });
  const recent = entries.filter(e => e.opened > 0 || e.status === 'In progress').sort((a, b) => b.opened - a.opened);
  const byId = new Map(entries.map(e => [e.id, e]));
  const groups = subjects.map(subject => {
    const rows = entries.filter(item => item.subject === subject.name);
    const count = rows.filter(item => item.done).length;
    return { ...subject, rows, count };
  });

  const reviews: StudyLink[] = [];
  for (const review of sls.revision?.revisionQueue ?? []) {
    const entry = byId.get(review?.chapterId);
    if (!entry || entry.locked || typeof review.isDue !== 'boolean' || reviews.some(item => item.entry === entry)) continue;
    if (!review.isDue && (!review.nextReviewAt || !Number.isFinite(Date.parse(review.nextReviewAt)))) continue;
    reviews.push({ entry, detail: review.isDue ? 'Due now' : reportDate(review.nextReviewAt!), due: review.isDue });
  }
  reviews.sort((a, b) => Number(b.due) - Number(a.due));
  const recommendations: StudyLink[] = [];
  for (const rec of [...(sls.recommendations?.recommendations ?? [])].filter(r => Number.isFinite(r?.priorityScore)).sort((a, b) => b.priorityScore - a.priorityScore)) {
    const entry = rec.chapterId && byId.get(rec.chapterId);
    if (!entry || entry.locked || recommendations.some(r => r.entry === entry)) continue;
    if (entry.done && rec.actionType === 'CONTINUE_LEARNING') continue;
    const retry = rec.actionType === 'RETRY_CHAPTER_QUIZ';
    const detail = retry ? 'Retry quiz' : rec.actionType === 'CONTINUE_LEARNING' ? 'Continue reading' : 'Review chapter';
    recommendations.push({ entry, detail, retry });
    if (recommendations.length === 3) break;
  }
  return { entries, groups, reviews, recommendations, recent };
}

export type Chapter = LessonItem & {
  number: number;
  intro: boolean;
  locked: boolean;
  done: boolean;
  read: number;
  opened: number;
  status: string;
  quiz?: SlsMasteryChapter;
};
export type StudyLink = { entry: Chapter; detail: string; due?: boolean; retry?: boolean };

export function nextLesson(rows: Chapter[]) {
  const available = rows.filter(row => !row.locked);
  return available.filter(row => row.status === 'In progress').sort((a, b) => b.opened - a.opened)[0]
    ?? available.find(row => !row.done) ?? available[0];
}

export const filters = {
  status: ['All progress', 'Not started', 'In progress', 'Completed', 'Needs review', 'Mastered', 'Available to me'],
  difficulty: ['All levels', 'Easy', 'Medium', 'Hard'],
  weightage: ['All weights', 'Very High', 'High', 'Medium', 'Low'],
};

export function matches(row: Chapter, query: string, options: Record<keyof typeof filters, string>) {
  if (options.difficulty && row.difficulty !== options.difficulty) return false;
  if (options.weightage && row.weightage !== options.weightage) return false;
  const progress = options.status;
  if (progress === 'Available to me' && row.locked) return false;
  if (progress === 'Mastered' && row.quiz?.state !== 'MASTERED') return false;
  if (progress === 'Needs review' && row.quiz?.state !== 'WEAK') return false;
  if (['Completed', 'In progress', 'Not started'].includes(progress) && row.status !== progress) return false;
  const text = [row.subject, row.title, row.weightage, row.difficulty].join(' ').toLowerCase();
  return query.toLowerCase().split(/\s+/).every(word => text.includes(word === 'maths' ? 'math' : word));
}
