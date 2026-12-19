import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  byChapter, bySubject, byYear, chapters, difficultyLabel, mixed, paperFeedback, parseResult, parseSession, parseSummary, totalQuestions,
} from '../src/components/dashboard/pyqData';
import { parsePerformance, trend } from '../src/components/dashboard/performanceData';

test('paper catalogue lists only supported years and keeps the free entry points', () => {
  assert.equal(totalQuestions, 420);
  assert.deepEqual(byYear.map(s => s.year), [2024, 2023, 2022, 2021, 2019, 2018, 2017]);
  assert.deepEqual(byYear.filter(s => !s.pro).map(s => [s.year, s.size]), [[2017, 60]]);
  const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology'].map(bySubject);
  assert.ok(subjects.every(s => s.pro));
  assert.equal(mixed.pro, true);
  assert.equal(subjects.reduce((n, s) => n + s.size, 0), totalQuestions);
  assert.ok(chapters.map(byChapter).every(c => c.pro && c.chapterId && c.size > 0));
});

test('sessions reject mismatched, malformed or duplicated questions and allow an empty filter result', () => {
  const question = { id: 'q1', year: 2024, subject: 'Physics', question: 'Q', options: ['a', 'b'] };
  const parse = (...questions: unknown[]) => parseSession({ success: true, sessionId: 'a', questions }, byYear[0], true);
  assert.equal(parse().questions.length, 0);
  assert.equal(parse(question).timed, true);
  assert.throws(() => parse(question, question));
  assert.throws(() => parse({ ...question, year: 2018 }));
  assert.throws(() => parse({ ...question, options: [false, 'a'] }));
});

test('missing evidence stays distinct from 0% accuracy', () => {
  const parse = (accuracy: string) => parseSummary({ success: true, summary: {
    questionsSolved: 10, yearsAttempted: 1, accuracy,
  }, recentSessions: [] });
  assert.equal(parse('No Evidence').accuracy, null);
  assert.equal(parse('0%').accuracy, '0%');
  assert.throws(() => parse('104%'));
});

test('PYQ review checks identity, counts and paper type, excluding skips from accuracy', () => {
  const result = { id: 'q', mockId: 'pyq_year_iat_2024', mockTitle: 'IAT', totalQuestions: 10,
    correct: 4, wrong: 1, skipped: 5, totalTimeSeconds: 250 };
  const parse = (extra = {}) => parseResult({ success: true, mockResult: { ...result, ...extra }, attempts: [] }, 'q');
  const mixed = parse();
  assert.equal(mixed.accuracy, '80%');
  assert.equal(mixed.earned, 16);
  assert.equal(mixed.marks, 15);
  assert.equal(mixed.maximum, 40);
  assert.equal(mixed.averageSeconds, 50);
  const skipped = parse({ correct: 0, wrong: 0, skipped: 10 });
  assert.equal(skipped.accuracy, '—');
  assert.equal(skipped.percent, null);
  assert.equal(skipped.averageSeconds, null);
  assert.equal(skipped.marks, 0);
  const wrong = parse({ correct: 0, wrong: 2, skipped: 8 });
  assert.equal(wrong.accuracy, '0%');
  assert.equal(wrong.marks, -2);
  const perfect = parse({ correct: 10, wrong: 0, skipped: 0 });
  assert.equal(perfect.marks, perfect.maximum);
  assert.equal(perfect.percent, 100);
  assert.equal(new Set([mixed, skipped, wrong, perfect].map(paperFeedback)).size, 4);
  assert.throws(() => parse({ id: 'other' }));
  assert.throws(() => parse({ mockId: 'IAT_FULL_01' }));
  assert.throws(() => parse({ wrong: 7 }));
});

test('PYQ difficulty reflects the question bank and omits missing or archived data', () => {
  const options = ['a', 'b'];
  assert.equal(difficultyLabel({ options, difficulty: 'easy' }), 'Easy');
  assert.equal(difficultyLabel({ options, difficulty: ' Medium ' }), 'Medium');
  assert.equal(difficultyLabel({ options, difficulty: 'HARD' }), 'Hard');
  assert.equal(difficultyLabel({ options, difficulty: 'unknown' }), null);
  assert.equal(difficultyLabel({ options }), null);
  assert.equal(difficultyLabel({ options: [], difficulty: 'medium' }), null);
});

test('partial or empty insights do not invent a score or use lesson coverage as practice accuracy', () => {
  const empty = {
    success: true, overview: { questionsSolved: 0, mocksCompleted: 0, studyStreak: 0 },
    readiness: { current: 0, target: 85, evidenceLevel: 'BUILDING_EVIDENCE' },
    sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available' },
    subjectPerformance: [{ name: 'Biology', score: 0, status: 'NO EVIDENCE' }],
  };
  assert.equal(parsePerformance(empty).current, null);
  const first = { ...empty, overview: { ...empty.overview, questionsSolved: 5 },
    subjectPerformance: [{ name: 'Biology', score: 42, status: 'BUILDING EVIDENCE' }] };
  assert.equal(parsePerformance(first).current, 0);
  assert.equal(parsePerformance(first).scores.length, 0);
  assert.equal(parsePerformance({ ...first, sourceAvailability: { ...first.sourceAvailability, quizzes: 'error' } }).current, null);
});

test('chart supports negative marks, all skips, a single point and a rolling window', () => {
  const skip = { id: 'a', mockId: 'IAT_FULL_01', completedAt: '2026-01-01', correct: 0, wrong: 0, skipped: 60, marks: 0 };
  const miss = { ...skip, id: 'b', wrong: 1, skipped: 59, marks: -1 };
  const marks = trend([skip, miss], false);
  assert.equal(marks.ticks.at(-1), -60);
  assert.ok(marks.points[1].y <= 100);
  const acc = trend([skip, miss], true);
  assert.equal(acc.points.length, 1);
  assert.equal(acc.points[0].x, 50);
  assert.equal(acc.points[0].value, 0);
  assert.equal(trend(Array(9).fill(skip), false).points.length, 8);
});
