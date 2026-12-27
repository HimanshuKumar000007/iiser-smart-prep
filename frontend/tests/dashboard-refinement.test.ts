import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lessonProgress, mockAccuracy, subjectAccuracy } from '../src/components/dashboard/dashboardMetrics';
import { resolveHeroRecommendation } from '../src/components/dashboard/heroRecommendation';
import { getLessonDurationMeta, type PlannedSessionSummary } from '../src/components/dashboard/learningState';
import { baseline } from '../src/components/dashboard/insightData';
import { getLessonContent } from '../src/data/lessonContent';
import { LESSONS_DATA } from '../src/data/lessons';

test('Mock accuracy does not substitute a quiz result or treat an unanswered paper as zero', () => {
  const quizOnly = { total_attempts: 0, accuracy: 0, overall_assessed_questions: 20, quiz_questions_answered: 20 };
  assert.equal(mockAccuracy(quizOnly), 'No mocks yet');
  assert.equal(mockAccuracy({ ...quizOnly, total_attempts: 1 }), 'No answers yet');
  assert.equal(mockAccuracy({ total_attempts: 1, accuracy: 0 }), 'Unavailable');
  for (const accuracy of [0, 75, 100]) {
    assert.equal(mockAccuracy({ ...quizOnly, total_attempts: 1, accuracy, overall_assessed_questions: 68 }), accuracy + '%');
  }
});

test('Subject progress distinguishes catalogue completion, assessment evidence and missing data', () => {
  assert.equal(lessonProgress(0, 0).detail, 'Unavailable');
  assert.equal(lessonProgress(0, 28).detail, '0% complete');
  assert.deepEqual(lessonProgress(4, 28), { percent: 14, detail: '14% complete', context: '4/28 lessons completed' });
  const row = { subject: 'Physics', attempts: 1, accuracy: 0, assessedQuestions: 0 };
  assert.equal(subjectAccuracy().detail, 'Not assessed yet');
  assert.equal(subjectAccuracy(row).percent, null);
  assert.equal(subjectAccuracy({ ...row, assessedQuestions: 12 }).percent, 0);
  assert.deepEqual(subjectAccuracy({ ...row, assessedQuestions: 20, accuracy: 75, attempts: 0, quizAttempts: 1 }),
    { percent: 75, detail: '75% quiz accuracy', context: '20 questions answered' });
  assert.equal(subjectAccuracy({ ...row, quizAttempts: 1, assessedQuestions: 21 }).detail, '0% accuracy');
});

function scheduled(session: PlannedSessionSummary) {
  const hero = resolveHeroRecommendation({
    plan: null, planReady: true, started: true, isPro: true, todaySessions: [session],
  });
  assert.equal(hero.route, session.route);
  return hero;
}

test('Hero respects the scheduled destination, and separates full mocks from practice and review', () => {
  const mock = scheduled({ title: 'Full-length IAT mock', route: 'mock_tests', kind: 'Mock test', minutes: 45 });
  assert.equal(mock.ctaLabel, 'Start full mock');
  assert.equal(mock.metadata, baseline.questions + ' questions · ' + baseline.duration + ' minutes');
  const practice = scheduled({ title: 'Practice', route: 'mock_tests:quick:phy_units', kind: 'Quiz' });
  assert.equal(practice.ctaLabel, 'Start practice set');
  assert.equal(practice.metadata, undefined);
  assert.equal(scheduled({ title: 'PYQs', route: 'pyqs', kind: 'Past papers' }).ctaLabel, 'Practise PYQs');
  assert.equal(scheduled({ title: 'Results', route: 'analytics', kind: 'Analysis' }).ctaLabel, 'View performance');
});

test('Lesson and quiz estimates use the reader configuration for each chapter, independent of plan block length', () => {
  for (const { id, title, subject } of LESSONS_DATA) {
    const session = { title, subject, chapter: id, route: '/smart-lessons/' + id, minutes: 1 };
    const lesson = scheduled({ ...session, kind: 'Lesson' });
    assert.equal(lesson.title, title);
    assert.equal(lesson.metadata, getLessonDurationMeta(id).estimatedMinutes + ' min read');
    const quiz = scheduled({ ...session, kind: 'Quiz', route: session.route + '::quiz' });
    const questions = getLessonContent(id, title, subject).quizQuestions;
    const minutes = Math.max(1, Math.round(questions.reduce((sum, q) => sum + q.estimatedTimeSeconds, 0) / 60));
    assert.equal(quiz.ctaLabel, 'Start chapter quiz');
    assert.equal(quiz.metadata, questions.length + ' questions · About ' + minutes + ' minutes');
  }
});
