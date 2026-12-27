import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { parseSummary, parseResult, pendingPapers, totalQuestions, years } from '../src/components/dashboard/pyqData';
import { evaluateWeeklyGoals } from '../src/components/dashboard/aiPathGenerator';
import { groupSkippedCoverageGaps } from '../src/components/dashboard/insightData';
import { parsePerformance } from '../src/components/dashboard/performanceData';

test('Phase 10.1 PYQ catalogue keeps 420 verified PYQs separate from 2025/2026 pending import papers', () => {
  assert.equal(totalQuestions, 420);
  assert.equal(years.length, 7);
  assert.deepEqual(pendingPapers.map(p => p.year), [2025, 2026]);
  assert.ok(pendingPapers.every(p => p.status === 'PENDING_VERIFIED_IMPORT' && p.expectedQuestions === 60));
});

test('Phase 10.1 PYQ parseSummary & parsePerformance match solved (5) vs seen (10) and handle 0-attempt empty states', () => {
  const emptyPyq = parseSummary({
    success: true,
    summary: {
      questionsSolved: 0,
      questionsAnswered: 0,
      uniqueQuestionsSeen: 0,
      accuracy: 'No Evidence',
      yearsAttempted: 0,
      strongestSubject: 'Not Enough Data',
    },
    recentSessions: [],
  });
  assert.equal(emptyPyq.questionsAnswered, 0);
  assert.equal(emptyPyq.uniqueQuestionsSeen, 0);
  assert.equal(emptyPyq.accuracy, null);

  const partialPyq = parseSummary({
    success: true,
    summary: {
      questionsSolved: 5,
      questionsAnswered: 5,
      uniqueQuestionsSeen: 10,
      accuracy: '100%',
      yearsAttempted: 1,
      strongestSubject: 'Not Enough Data',
    },
    recentSessions: [
      {
        id: 'sess-1',
        mockTitle: 'IAT 2017',
        questions: 10,
        answeredQuestions: 5,
        correctQuestions: 5,
        wrongQuestions: 0,
        skippedQuestions: 5,
        accuracy: '100%',
        date: '2026-12-23T10:00:00.000Z',
      },
    ],
  });
  assert.equal(partialPyq.questionsAnswered, 5);
  assert.equal(partialPyq.uniqueQuestionsSeen, 10);
  assert.equal(partialPyq.recent[0].answeredQuestions, 5);

  const report = parseResult(
    {
      success: true,
      mockResult: {
        id: 'sess-1',
        mockId: 'pyq_year_iat_2017',
        mockTitle: 'IAT 2017',
        correct: 5,
        wrong: 0,
        skipped: 5,
        totalQuestions: 10,
        totalTimeSeconds: 180,
      },
      attempts: Array.from({ length: 10 }, (_, idx) => ({
        question_id: `q${idx + 1}`,
        question_order: idx + 1,
        question: `Sample Q${idx + 1}`,
        subject: 'Biology',
        chapterId: 'bio_diversity',
        chapter: 'Diversity in the Living World',
        options: ['A', 'B', 'C', 'D'],
        correct_answer: 0,
        selected_answer: idx < 5 ? 0 : -1,
        is_correct: idx < 5,
        explanation: 'Verified explanation',
      })),
    },
    'sess-1',
  );
  assert.equal(report.answered, 5);
  assert.equal(report.coverage, 50);
  assert.equal(report.marks, 20);
  assert.equal(report.maximum, 40);

  const perf = parsePerformance({
    success: true,
    overview: { questionsSolved: 5, uniqueQuestionsSeen: 10, studyStreak: 1, mocksCompleted: 0 },
    readiness: { current: 2, target: 85, evidenceLevel: 'LIMITED' },
    sourceAvailability: { lessons: 'available', quizzes: 'available', mocks: 'available' },
    subjectPerformance: [],
  });
  assert.equal(perf.questions, 5);
  assert.equal(perf.uniqueQuestionsSeen, 10);
});

test('Phase 10.1 weekly goal evaluator blocks false Verified on 5/15 PYQs and reconciles stale checklist marks', () => {
  const goals = [
    { id: 'quiz', task: 'Complete a starter chapter quiz' },
    { id: 'paper', task: 'Try 15 past IAT questions untimed' },
    { id: 'mock', task: 'Take your baseline full mock test' },
    { id: 'review', task: 'Review missed concepts without notes' },
  ];

  const evalPartial = evaluateWeeklyGoals({
    goals,
    weekStartKey: '2026-12-21',
    weekEndKey: '2026-12-27',
    // Simulate a pre-existing stale false checkmark in saved checklist state
    checklistMarks: { '2026-12-21:paper': true },
    dashboardData: {
      weekly_goal_evidence: {
        pyqSessions: [
          { id: 's1', mockId: 'pyq_year_iat_2017', dateKey: '2026-12-23', totalQuestions: 10, answeredCount: 5, correctCount: 5, wrongCount: 0, skippedCount: 5, practiceMode: 'untimed' },
          { id: 's-timed', mockId: 'pyq_year_iat_2018', dateKey: '2026-12-23', totalQuestions: 15, answeredCount: 15, correctCount: 15, wrongCount: 0, skippedCount: 0, practiceMode: 'timed' },
        ],
        quizEvents: [],
        mockEvents: [],
        reviewEvents: [],
      },
    },
  });

  const paperGoal = evalPartial.byId.paper;
  assert.equal(paperGoal.verified, false);
  assert.equal(paperGoal.staleMarkReconciled, true);
  assert.equal(paperGoal.state, 'partial');
  assert.equal(paperGoal.progressLabel, '5/15 questions completed');
  assert.equal(evalPartial.doneCount, 0);

  const evalVerified = evaluateWeeklyGoals({
    goals,
    weekStartKey: '2026-12-21',
    weekEndKey: '2026-12-27',
    dashboardData: {
      weekly_goal_evidence: {
        pyqSessions: [
          { id: 's1', mockId: 'pyq_year_iat_2017', dateKey: '2026-12-23', totalQuestions: 10, answeredCount: 5, correctCount: 5, wrongCount: 0, skippedCount: 5, practiceMode: 'untimed' },
          { id: 's2', mockId: 'pyq_year_iat_2017', dateKey: '2026-12-24', totalQuestions: 10, answeredCount: 10, correctCount: 9, wrongCount: 1, skippedCount: 0, practiceMode: 'untimed' },
        ],
        quizEvents: [{ id: 'q1', chapterId: 'chem_basic_concepts', dateKey: '2026-12-23', answeredCount: 18, totalQuestions: 18, isCompleteQuiz: true }],
        mockEvents: [{ id: 'm1', dateKey: '2026-12-22', answeredCount: 24, totalQuestions: 60, isCompleteMock: true }],
        reviewEvents: [{ id: 'rev1', chapterId: 'bio_diversity', dateKey: '2026-12-23', kind: 'independent_recovery' }],
      },
    },
  });
  assert.equal(evalVerified.byId.paper.verified, true);
  assert.equal(evalVerified.byId.paper.state, 'verified');
  assert.equal(evalVerified.byId.paper.progressLabel, '15/15 questions completed · Verified');
  assert.equal(evalVerified.doneCount, 4);
});

test('Phase 10.1 coverage gap wording & chapter quiz threshold terminology are standardised cleanly', () => {
  const grouped = groupSkippedCoverageGaps(
    [{ id: 'phy_electrostatics::electric-dipole-field', chapter: 'phy_electrostatics', chapterTitle: 'Electrostatics', subject: 'Physics', topicId: 'electric-dipole-field', title: 'Electric dipole field', skippedCount: 35, sourceTypes: ['full_mock'] }],
    { isPro: false, latestMockCoverage: 40, latestMockAccuracy: 75, subsequentlyVerifiedCount: 1 },
  );
  assert.equal(grouped.originallySkippedQuestions, 36);
  assert.equal(grouped.subsequentlyVerifiedQuestions, 1);
  assert.equal(grouped.remainingCoverageGapQuestions, 35);
  assert.match(grouped.guidanceMessage, /36 originally skipped \(1 subsequently verified · 35 remaining coverage gaps\)/);

  const readerSrc = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/smart-lessons/LessonReader.tsx'), 'utf8');
  assert.ok(!readerSrc.includes('<span>Mastery Target</span>'), 'Misleading 80% Mastery Target label must be removed');
  assert.ok(readerSrc.includes('<span>Recommended Target</span>'));
  assert.ok(readerSrc.includes('<span>Mastered Threshold</span>'));
});
