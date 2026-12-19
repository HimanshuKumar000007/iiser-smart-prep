import { count, requireData, SESSION } from '../../hooks/useStudentResource';
import { getApiBase } from '../../lib/utils';
import catalogue from './paperCatalogue.json';

export const { years, chapters } = catalogue;
export const totalQuestions = years.reduce((sum, y) => sum + y.count, 0);
export type Selection = {
  id: string; title: string; size: number; pro: boolean;
  year?: number; subject?: string; chapterId?: string;
};
export const byYear = years.map(({ year, count }, i): Selection => ({
  id: 'pyq_year_iat_' + year, title: 'IAT ' + year, year, size: count, pro: i > 0,
}));
export function bySubject(subject: string): Selection {
  return { id: 'pyq_subj_' + subject.toLowerCase(), title: subject, subject,
    size: catalogue.subjects.find(s => s.subject === subject)!.count, pro: subject !== 'Physics' };
}
export const byChapter = ({ id, title, count, subject }: typeof chapters[number]): Selection =>
  ({ id: 'pyq_chap_' + id, chapterId: id, title, subject, size: count, pro: true });
export const mixed: Selection = { id: 'pyq_recom_iat', title: 'Mixed IAT practice', pro: false, size: totalQuestions };

type Recent = { id: string; mockTitle: string; questions: number; accuracy: string; date: string };
type Summary = {
  questionsSolved: number; accuracy: string; yearsAttempted: number; strongestSubject: string;
};
const validPercent = (value: string) => /^(100|\d{1,2})%$/.test(value);
export function parseSummary(value: unknown) {
  const response = value as { success: boolean; summary: Summary; recentSessions: Recent[] };
  const s = response?.summary;
  requireData(response?.success && count(s?.questionsSolved) && count(s.yearsAttempted) &&
    (validPercent(s.accuracy) || s.accuracy === 'No Evidence') && Array.isArray(response.recentSessions));
  const recent = response.recentSessions.filter(r => r && typeof r.id === 'string' && /^[\w-]+$/.test(r.id) &&
    typeof r.mockTitle === 'string' && count(r.questions) && validPercent(r.accuracy) && Number.isFinite(Date.parse(r.date)));
  return { ...s, accuracy: validPercent(s.accuracy) ? s.accuracy : null, recent };
}

export type Question = { id: string; subject: string; year: number; question: string; options: string[] };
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
  question_id: string; question_order: number; question: string; subject: string; options: string[];
  difficulty?: string;
  correct_answer: number; selected_answer: number; is_correct: boolean; explanation: string | null;
};
type Result = {
  id: string; mockId: string; mockTitle: string; correct: number; wrong: number; skipped: number;
  totalQuestions: number; totalTimeSeconds: number;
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
  const answered = r.correct + r.wrong;
  const percent = answered ? Math.round(100 * r.correct / answered) : null;
  // Saved score counts correct responses. Display the IAT marking scheme separately.
  const earned = 4 * r.correct;
  return {
    ...r, rows, answered, percent, accuracy: percent == null ? '—' : percent + '%',
    earned, marks: earned - r.wrong, maximum: 4 * r.totalQuestions,
    averageSeconds: answered ? Math.round(r.totalTimeSeconds / answered) : null,
  };
}

export function difficultyLabel(answer: Pick<Answer, 'difficulty' | 'options'>) {
  // Archived questions without options can carry a default difficulty from the API.
  if (!answer.options.length || typeof answer.difficulty !== 'string') return null;
  return ['Easy', 'Medium', 'Hard'].find(level => level.toLowerCase() === answer.difficulty?.trim().toLowerCase()) ?? null;
}

export function paperFeedback({ answered, correct, wrong, skipped, percent }: ReturnType<typeof parseResult>) {
  if (percent == null) return 'You skipped every question. Try a few untimed before checking the solutions.';
  if (!wrong && !skipped) return 'You got every question right. Try another paper under timed conditions.';
  if (!wrong) return 'Every answer you gave was correct. Try the skipped questions without a timer.';
  if (skipped > answered) return 'You skipped more than half the paper. Revisit those questions to see where you needed more time.';
  if (percent >= 80) return `You got ${correct} of ${answered} right. Check each mistake for a missed detail or a calculation error.`;
  if (percent >= 50) return `You got ${correct} of ${answered} right. Retry ${wrong === 1 ? 'the question' : 'the ' + wrong + ' questions'} you missed before reading the solutions.`;
  return 'More than half your attempts were incorrect. Work through one missed concept at a time before trying another timed set.';
}
