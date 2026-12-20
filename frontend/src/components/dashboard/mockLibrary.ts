import { MOCK_TESTS, type MockTestIndex } from '../../data/mockTests';
import { count, requireData } from '../../hooks/useStudentResource';
import { parseHistory, type Attempt } from './insightData';

export const papers = MOCK_TESTS.filter(p => p.questions === 60 && p.data.questions.length === p.questions);
export const numberOf = (id: string) => id.split('_').at(-1);
export const titleOf = (id: string) => 'IAT Full Mock ' + numberOf(id);
export const locked = (id: string, pro: boolean) => id !== 'IAT_FULL_01' && !pro;
export const accuracy = (a: Attempt) => a.correct + a.wrong ? Math.round(100 * a.correct / (a.correct + a.wrong)) + '%' : '—';
export const formatTime = (seconds: number) => [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
  .map(x => String(x).padStart(2, '0')).join(':');

// This identifier only partitions browser drafts. Entitlement and grading remain server decisions.
export function storageOwner() {
  try {
    const payload = localStorage.getItem('IAT_TOKEN')?.split('.')[1];
    if (!payload) return null;
    const user = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    const id = String(user.id || user.userId || '');
    return /^[\w-]+$/.test(id) && id !== 'anonymous' ? id : null;
  } catch { return null; }
}
export const draftKey = (owner: string, id: string) => 'mock_attempt_' + owner + '_' + id;
export const deviceKey = (owner: string) => 'smartprep_full_history_' + owner;

type Answers = Record<string, number>;
type Flags = Record<string, boolean>;
export type Draft = {
  selectedAnswers: Answers; visited: Flags; markedForReview: Flags; questionTimes: Answers;
  timeLeft: number; currentIndex: number; savedAt: number;
};

export function readDraft(mock: MockTestIndex): Draft | null {
  try {
    const owner = storageOwner();
    if (!owner) return null;
    const saved = JSON.parse(localStorage.getItem(draftKey(owner, mock.id)) || 'null');
    if (!saved || !count(saved.timeLeft) || saved.timeLeft > mock.duration * 60) return null;
    const draft: Draft = {
      currentIndex: count(saved.currentIndex) && saved.currentIndex < mock.questions ? saved.currentIndex : 0,
      timeLeft: saved.timeLeft, savedAt: count(saved.savedAt) ? saved.savedAt : 0,
      selectedAnswers: {}, visited: {}, markedForReview: {}, questionTimes: {},
    };
    for (const q of mock.data.questions) {
      const answer = saved.selectedAnswers?.[q.id];
      if (count(answer) && answer < q.options.length) draft.selectedAnswers[q.id] = answer;
      if (saved.visited?.[q.id] === true) draft.visited[q.id] = true;
      if (saved.markedForReview?.[q.id] === true) draft.markedForReview[q.id] = true;
      const elapsed = saved.questionTimes?.[q.id];
      if (count(elapsed)) draft.questionTimes[q.id] = elapsed;
    }
    return draft;
  } catch { return null; }
}

export type Entry = Attempt & {
  totalTimeSeconds?: number;
  device?: { selectedAnswers: Answers; questionTimes: Answers };
};
export function fullHistory(payload: unknown): Entry[] {
  return parseHistory(payload).filter(row => papers.some(p => p.id === row.mockId)).map(row => {
    const { id, mockId, correct, wrong, skipped, marks, completedAt } = row;
    const time = (row as Entry).totalTimeSeconds;
    return { id, mockId, correct, wrong, skipped, marks, completedAt, totalTimeSeconds: count(time) ? time : undefined };
  });
}
export function deviceHistory(): Entry[] {
  const owner = storageOwner();
  if (!owner) return [];
  try {
    const stored = JSON.parse(localStorage.getItem(deviceKey(owner)) || '[]');
    if (!Array.isArray(stored)) return [];
    return stored.flatMap(item => {
      if (!/^local_\d+$/.test(item?.id) || !item.selectedAnswers) return [];
      const entry = fullHistory({ success: true, history: [item] })[0];
      return entry ? [{ ...entry, device: { selectedAnswers: item.selectedAnswers, questionTimes: item.questionTimes || {} } }] : [];
    });
  } catch { return []; }
}
export function orderHistory(history: Entry[], local: Entry[]) {
  return [...history, ...local].sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt) || b.id.localeCompare(a.id));
}

export type Paper = {
  mock: MockTestIndex; draft: Draft | null; locked: boolean; attempts: Entry[]; best?: number;
};
export function paperList(history: Entry[], pro: boolean): Paper[] {
  return papers.map(mock => {
    const attempts = history.filter(row => row.mockId === mock.id);
    return { mock, draft: readDraft(mock), locked: locked(mock.id, pro), attempts,
      best: attempts.length ? Math.max(...attempts.map(item => item.marks)) : undefined };
  });
}
export function featured(rows: Paper[]) {
  const open = rows.filter(row => !row.locked);
  return open.filter(row => row.draft).sort((a, b) => b.draft!.savedAt - a.draft!.savedAt)[0]
    ?? open.find(row => !row.attempts.length) ?? open[0];
}
export const filters = ['All tests', 'Available to me', 'In progress', 'Not attempted', 'Attempted'];
export function matches(row: Paper, search: string, status: string) {
  const text = search.trim().toLowerCase().replace(/#/g, '');
  const name = titleOf(row.mock.id) + ' ' + row.mock.title.replace('#', '') + ' ' + row.mock.difficulty;
  if (/^\d+$/.test(text) ? Number(text) !== Number(numberOf(row.mock.id)) : !name.toLowerCase().includes(text)) return false;
  switch (status) {
    case 'Available to me': return !row.locked;
    case 'In progress': return !!row.draft;
    case 'Not attempted': return !row.draft && !row.attempts.length;
    case 'Attempted': return !!row.attempts.length;
    default: return true;
  }
}

export type Review = { row: Entry; selectedAnswers: Answers; questionTimes: Answers };
export function parseReview(value: unknown, mockId: string, resultId: string): Review {
  const response = value as { success: boolean; mockResult: Entry; selectedAnswers: Answers; questionTimes: Answers };
  const result = response?.mockResult;
  requireData(response?.success && result?.mockId === mockId && String(result.id) === resultId);
  const row = fullHistory({ success: true, history: [result] })[0];
  const mock = papers.find(p => p.id === mockId);
  requireData(row && mock && response.selectedAnswers && typeof response.selectedAnswers === 'object');
  const selectedAnswers: Answers = {};
  const questionTimes: Answers = {};
  for (const q of mock.data.questions) {
    const answer = response.selectedAnswers[q.id];
    if (count(answer) && answer < q.options.length) selectedAnswers[q.id] = answer;
    const seconds = response.questionTimes?.[q.id];
    if (count(seconds)) questionTimes[q.id] = seconds;
  }
  requireData(Object.keys(selectedAnswers).length === row.correct + row.wrong);
  return { row, selectedAnswers, questionTimes };
}

export type Variant = {
  id: string; variant: number; status: string; questionCount: number; durationMinutes: number;
  attempts?: number; bestScore?: number; bestCorrect?: number; bestTotal?: number; completed?: boolean;
};
export type Chapter = {
  chapterId: string; chapterTitle: string; mocks: Variant[];
  completedSets?: number; bestScore?: number; bestCorrect?: number; bestTotal?: number; bestPct?: number;
};
export function parseChapters(value: unknown) {
  const response = value as { success: boolean; chapters: Chapter[] };
  requireData(response?.success && Array.isArray(response.chapters));
  return response.chapters.map(ch => {
    requireData(typeof ch?.chapterTitle === 'string' && /^[\w-]+$/.test(ch.chapterId) && Array.isArray(ch.mocks));
    return { ...ch, mocks: ch.mocks.filter(m => m?.status === 'AVAILABLE' &&
      count(m.variant) && m.id === 'qm_' + ch.chapterId + '_' + String(m.variant).padStart(2, '0') &&
      m.questionCount === 16 && m.durationMinutes === 30) };
  }).filter(ch => ch.mocks.length > 0);
}
