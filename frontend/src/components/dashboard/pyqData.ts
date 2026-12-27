import { scoreOf, feedbackFor } from './reportData';
import { count, requireData, SESSION } from '../../hooks/useStudentResource';
import { getApiBase } from '../../lib/utils';
import catalogue from './paperCatalogue.json';

export const { years, chapters } = catalogue;
export const pendingPapers = (
  'pendingPapers' in catalogue && Array.isArray((catalogue as { pendingPapers?: unknown[] }).pendingPapers)
    ? (catalogue as { pendingPapers: Array<{ year: number; exam: string; title: string; expectedQuestions: number; status: string; officialSource: string; note: string }> }).pendingPapers
    : []
);
export const totalQuestions = years.reduce((sum, y) => sum + y.count, 0);
export type Selection = {
  id: string; title: string; size: number; pro: boolean;
  year?: number; subject?: string; chapterId?: string;
};
export const byYear = years.map(({ year, count }): Selection => ({
  id: 'pyq_year_iat_' + year, title: 'IAT ' + year, year, size: count, pro: year !== 2017,
}));
export function bySubject(subject: string): Selection {
  return { id: 'pyq_subj_' + subject.toLowerCase(), title: subject, subject,
    size: catalogue.subjects.find(s => s.subject === subject)!.count, pro: true };
}
export const byChapter = ({ id, title, count, subject }: typeof chapters[number]): Selection =>
  ({ id: 'pyq_chap_' + id, chapterId: id, title, subject, size: count, pro: true });
export const mixed: Selection = { id: 'pyq_recom_iat', title: 'Mixed IAT practice', pro: true, size: totalQuestions };

type Recent = {
  id: string; mockTitle: string; questions: number; answeredQuestions?: number;
  correctQuestions?: number; wrongQuestions?: number; skippedQuestions?: number;
  accuracy: string; marks?: number; maxMarks?: number; coverage?: number;
  practiceMode?: string | null; date: string;
};
type Summary = {
  questionsSolved: number; questionsAnswered?: number; uniqueQuestionsSeen?: number;
  questionsSeen?: number; totalResponses?: number; accuracy: string;
  yearsAttempted: number; strongestSubject: string;
};
const validPercent = (value: string) => /^(100|\d{1,2})%$/.test(value);
export function parseSummary(value: unknown) {
  const response = value as { success: boolean; summary: Summary; recentSessions: Recent[] };
  const s = response?.summary;
  requireData(response?.success && count(s?.questionsSolved) && count(s.yearsAttempted) &&
    (validPercent(s.accuracy) || s.accuracy === 'No Evidence') && Array.isArray(response.recentSessions));
  const recent = response.recentSessions.filter(r => r && typeof r.id === 'string' && /^[\w-]+$/.test(r.id) &&
    typeof r.mockTitle === 'string' && count(r.questions) &&
    (validPercent(r.accuracy) || r.accuracy === 'No Evidence') && Number.isFinite(Date.parse(r.date)));
  const questionsAnswered = count(s.questionsAnswered) ? s.questionsAnswered! : s.questionsSolved;
  const uniqueQuestionsSeen = count(s.uniqueQuestionsSeen)
    ? s.uniqueQuestionsSeen!
    : count(s.questionsSeen)
      ? s.questionsSeen!
      : Math.max(questionsAnswered, s.questionsSolved);
  return {
    ...s,
    questionsAnswered,
    uniqueQuestionsSeen,
    accuracy: validPercent(s.accuracy) ? s.accuracy : null,
    recent,
  };
}

export type Question = { id: string; subject: string; year: number; question: string; image?: string | null; options: string[] };
export type Session = { sessionId: string; questions: Question[]; timed: boolean; selection: Selection };
export function parseSession(input: unknown, selection: Selection, timed: boolean): Session {
  const r = input as { success: boolean; sessionId: string; questions: Question[] };
  requireData(r?.success && typeof r.sessionId === 'string' && !!r.sessionId && Array.isArray(r.questions));
  requireData(r.questions.every(q => typeof q?.id === 'string' && typeof q.question === 'string' &&
    Array.isArray(q.options) && q.options.length >= 2 && q.options.every(o => typeof o === 'string') &&
    typeof q.subject === 'string' && count(q.year) && (!selection.year || q.year === selection.year) &&
    (!selection.subject || q.subject === selection.subject)));
  requireData(new Set(r.questions.map(q => q.id)).size === r.questions.length);
  return { selection, timed, sessionId: r.sessionId, questions: r.questions };
}

export async function postSession(action: 'start' | 'submit', body: object, owner: string | null) {
  if (!owner || owner !== localStorage.getItem('IAT_TOKEN')) throw new Error(SESSION);
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(getApiBase() + '/api/pyq/session/' + action, {
      method: 'POST', signal: controller.signal, body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + owner },
    });
    if (response.status === 401 || owner !== localStorage.getItem('IAT_TOKEN')) throw new Error(SESSION);
    if (!response.ok) throw new Error('Couldn’t ' + (action === 'start' ? 'start practice' : 'save your answers') + '. Please retry.');
    return await response.json();
  } finally {
    window.clearTimeout(timer);
  }
}

type Answer = {
  question_id: string; question_order: number; question: string; image?: string | null; subject: string; options: string[];
  difficulty?: string; time_taken_seconds?: number; chapterId?: string | null; chapter?: string | null; topicId?: string | null;
  correct_answer: number; selected_answer: number; is_correct: boolean; explanation: string | null;
};
type SubjectBreakdownRow = {
  subject: string; total: number; attempted: number; correct: number; wrong: number; skipped: number;
  accuracy: number | null; marks: number; maxMarks: number;
};
type Result = {
  id: string; mockId: string; mockTitle: string; correct: number; wrong: number; skipped: number;
  totalQuestions: number; totalTimeSeconds: number; marks?: number; maxMarks?: number;
  coverage?: number; practiceMode?: string | null; subjectBreakdown?: SubjectBreakdownRow[];
};
export function parseResult(input: unknown, id: string) {
  const payload = input as { success: boolean; mockResult: Result; attempts: Answer[] };
  const r = payload?.mockResult;
  requireData(payload?.success && r?.id === id && r.mockId.startsWith('pyq_') && typeof r.mockTitle === 'string' &&
    [r.correct, r.wrong, r.skipped, r.totalTimeSeconds, r.totalQuestions].every(count) &&
    r.correct + r.wrong + r.skipped === r.totalQuestions && Array.isArray(payload.attempts));
  const rows = payload.attempts.filter(a => typeof a?.question === 'string' && Array.isArray(a.options) &&
    a.options.every(o => typeof o === 'string') && typeof a.subject === 'string' && count(a.question_order) &&
    (typeof a.explanation === 'string' || a.explanation == null)).sort((a, b) => a.question_order - b.question_order);
  return { ...r, rows, ...scoreOf(r) };
}

export function difficultyLabel(answer: Pick<Answer, 'difficulty' | 'options'>) {
  // Archived questions without options can carry a default difficulty from the API.
  if (!answer.options.length || typeof answer.difficulty !== 'string') return null;
  return ['Easy', 'Medium', 'Hard'].find(level => level.toLowerCase() === answer.difficulty?.trim().toLowerCase()) ?? null;
}

export const paperFeedback = feedbackFor;
