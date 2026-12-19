import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  draftKey, featured, fullHistory, matches, orderHistory, paperList, papers,
  parseChapters, parseReview, readDraft, storageOwner,
} from '../src/components/dashboard/mockLibrary';

const first = papers[0];
const attempt = {
  id: 'a1', mockId: first.id, correct: 0, wrong: 1, skipped: 59,
  completedAt: '2026-10-01T00:00:00Z',
};

test('only complete papers appear and the available filter respects plan access', () => {
  const rows = paperList([], false);
  assert.equal(rows.length, 45);
  assert.ok(rows.every(row => row.mock.data.questions.length === 60));
  assert.deepEqual(rows.filter(row => matches(row, '', 'Available to me')).map(row => row.mock.id), ['IAT_FULL_01']);
  assert.equal(rows.filter(row => matches(row, '#01', 'All tests')).length, 1);
  assert.ok(paperList([], true).every(row => !row.locked));
});

test('full mock history excludes quick sets and keeps negative marks and repeat attempts', () => {
  const history = fullHistory({ success: true, history: [
    { ...attempt, mockId: 'qm_phy_units_01' }, attempt,
    { ...attempt, id: 'a2', correct: 1, wrong: 0, completedAt: '2026-10-03T00:00:00Z' },
  ] });
  const rows = paperList(orderHistory(history, []), true);
  assert.deepEqual(rows[0].attempts.map(item => item.marks), [4, -1]);
  assert.equal(rows[0].best, 4);
  assert.equal(featured(rows)?.mock.id, papers[1].id);
  assert.throws(() => fullHistory({ success: true, history: [{ ...attempt, skipped: 10 }] }));
});

test('only the matching attempt and valid answers can be reviewed', () => {
  const id = first.data.questions[0].id;
  const data = { success: true, mockResult: attempt, selectedAnswers: { [id]: 0 }, questionTimes: { [id]: 15 } };
  assert.equal(parseReview(data, first.id, attempt.id).questionTimes[id], 15);
  assert.throws(() => parseReview(data, first.id, 'another'));
  assert.throws(() => parseReview(data, papers[1].id, attempt.id));
  assert.throws(() => parseReview({ ...data, selectedAnswers: { [id]: 99 } }, first.id, attempt.id));
});

test('draft selection follows the signed-in account, access and newest save time', t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const store = new Map<string, string>();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true, value: { getItem: (k: string) => store.get(k) ?? null },
  });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else Reflect.deleteProperty(globalThis, 'localStorage');
  });
  const signIn = (id: string) => store.set('IAT_TOKEN', 'mock.' + btoa(JSON.stringify({ id })) + '.mock');
  const key = draftKey('student', first.id);
  const id = first.data.questions[0].id;
  const draft = { savedAt: 10, timeLeft: 99, currentIndex: 5, selectedAnswers: { [id]: 0, invalid: 2 } };
  store.set(key, JSON.stringify(draft));
  store.set(draftKey('student', papers[2].id), JSON.stringify({ ...draft, savedAt: 12 }));
  signIn('student');
  assert.equal(storageOwner(), 'student');
  assert.equal(readDraft(first)?.currentIndex, 5);
  assert.deepEqual(readDraft(first)?.selectedAnswers, { [id]: 0 });
  assert.equal(featured(paperList([], true))?.mock.id, papers[2].id);
  assert.equal(featured(paperList([], false))?.mock.id, first.id);
  signIn('different');
  assert.equal(readDraft(first), null);
  signIn('student');
  store.set(key, JSON.stringify({ ...draft, timeLeft: -5 }));
  assert.equal(readDraft(first), null);
  store.set(key, '{');
  assert.equal(readDraft(first), null);
});

test('quick practice excludes unavailable, inconsistent and incomplete sets', () => {
  const set = { id: 'qm_phy_units_01', variant: 1, status: 'AVAILABLE', questionCount: 16, durationMinutes: 30 };
  const chapter = { chapterId: 'phy_units', chapterTitle: 'Units', mocks: [
    set, { ...set, status: 'LOCKED' }, { ...set, questionCount: 10 }, { ...set, variant: 2 },
  ] };
  assert.deepEqual(parseChapters({ success: true, chapters: [chapter] })[0].mocks, [set]);
  assert.throws(() => parseChapters({ success: false }));
});
