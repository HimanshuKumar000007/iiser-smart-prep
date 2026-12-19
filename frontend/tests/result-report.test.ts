import assert from 'node:assert/strict';
import { test } from 'node:test';
import { feedbackFor, groupResults, scoreOf, selectQuestions, timeLabel, type ReviewedQuestion } from '../src/components/dashboard/reportData';

const sample: ReviewedQuestion = {
  number: 1, question: 'Question', options: ['A','B'], selected: 1, answer: 1, status: 'Correct',
  subject: 'Physics', chapter: 'Motion', difficulty: 'Easy', seconds: 0,
};
const rows: ReviewedQuestion[] = [
  sample,
  { ...sample, number: 2, selected: 0, status: 'Wrong', seconds: 97, difficulty: 'Hard' },
  { ...sample, number: 3, selected: -1, status: 'Skipped', subject: 'Biology', chapter: 'Cells', seconds: undefined },
  { ...sample, number: 4, selected: 0, status: 'Wrong', chapter: 'Units', seconds: 52 },
];

test('score and time use the same rules for short sets, previous papers and full mocks', () => {
  for (const total of [10, 16, 60]) {
    const counts = { correct: 6, wrong: 2, skipped: total - 8, totalTimeSeconds: 304 };
    const result = scoreOf(counts);
    assert.equal(result.marks, 22);
    assert.equal(result.maximum, total * 4);
    assert.equal(result.averageSeconds, 38);
    assert.equal(result.accuracy, '75%');
    assert.equal(result.coverage, Math.round(800 / total));
    assert.ok(feedbackFor(counts).length);
  }
  assert.equal(timeLabel(0), '0s');
  assert.equal(timeLabel(3665), '1h 1m 5s');
  assert.equal(timeLabel(null), '—');
});

test('pace sorts longest and shortest in the requested direction, keeping missing times last and paper order intact', () => {
  const order = (list: ReviewedQuestion[]) => list.map(q => q.number);
  assert.deepEqual(order(selectQuestions(rows, { order: 'slowest' })), [2,4,1,3]);
  assert.deepEqual(order(selectQuestions(rows, { order: 'fastest' })), [1,4,2,3]);
  assert.deepEqual(order(selectQuestions(rows, {})), [1,2,3,4]);
});

test('review combines filters and preserves original question numbers', () => {
  assert.deepEqual(selectQuestions(rows, { subject: 'Physics', chapter: 'Motion', status: 'Wrong', difficulty: 'Hard' }), [rows[1]]);
  assert.deepEqual(selectQuestions(rows, { subject: 'Biology', status: 'Wrong' }), []);
  assert.deepEqual(selectQuestions(rows, { status: 'Skipped' }), [rows[2]]);
  assert.deepEqual(groupResults(rows, 'subject'), [
    { name: 'Physics', correct: 1, wrong: 2, skipped: 0 },
    { name: 'Biology', correct: 0, wrong: 0, skipped: 1 },
  ]);
  assert.equal(groupResults(rows, 'chapter').length, 3);
  assert.equal(groupResults(rows, 'difficulty')[1].wrong, 1);
});
