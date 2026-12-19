import assert from 'node:assert/strict';
import { test } from 'node:test';
import { daysToTarget } from '../src/components/dashboard/studyTarget';
import { parsePerformance, readinessTarget } from '../src/components/dashboard/performanceData';

test('study target uses the Indian calendar day, including target day and expiry', () => {
  assert.equal(daysToTarget(Date.parse('2027-06-05T18:29:59Z')), 2);
  assert.equal(daysToTarget(Date.parse('2027-06-05T18:30:00Z')), 1);
  assert.equal(daysToTarget(Date.parse('2027-06-06T18:30:00Z')), 0);
  assert.equal(daysToTarget(Date.parse('2027-06-07T18:30:00Z')), -1);
});

test('overall readiness uses the verified performance score and withholds incomplete estimates', () => {
  const input = {
    success: true, overview: { questionsSolved: 60, studyStreak: 1, mocksCompleted: 1 },
    readiness: { current: 65, target: 85, evidenceLevel: 'SUFFICIENT' },
    sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available' },
    subjectPerformance: [],
  };
  const score = parsePerformance(input);
  assert.equal(score.current, 65);
  assert.equal(readinessTarget(score), 'Target 85% · 20 points to go');
  assert.equal(readinessTarget({ ...score, current: 84 }), 'Target 85% · 1 point to go');
  assert.equal(readinessTarget({ ...score, current: 85 }), 'Target 85% · Target reached');
  assert.equal(readinessTarget({ ...score, early: true }), 'Target 85% · Early estimate');
  const missing = parsePerformance({ ...input, sourceAvailability: { ...input.sourceAvailability, mocks: 'unavailable' } });
  assert.equal(missing.current, null);
  assert.equal(readinessTarget(missing), '');
});
