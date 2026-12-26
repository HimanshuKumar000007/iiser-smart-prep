import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveChapterEntry, resolveQuickMockPracticeTarget } from '../src/data/chapterRegistry.ts';
import { classifyTopicPerformance } from '../src/data/topicClassification.ts';
import { getWeakAreaCollections, groupSkippedCoverageGaps } from '../src/components/dashboard/insightData.ts';
import { resolveRecoveryPriorities, resolveSmartCoachRecommendation } from '../src/components/dashboard/learningState.ts';
import { shouldAutoRestoreActiveQuiz } from '../src/components/smart-lessons/lessonQuizGuards.ts';

test('Phase 9.1 (Frontend): Chapter registry resolves Applications of Integrals alias & unavailable chapters', () => {
  const alias = resolveChapterEntry('math_integ', false);
  assert.equal(alias.quickMock.matchType, 'alias_chapter');
  assert.equal(alias.quickMock.targetChapterId, 'math_integ_basics');
  assert.equal(alias.quickMock.isAvailable, true);

  const titleAlias = resolveQuickMockPracticeTarget('Applications of Integrals', false);
  assert.equal(titleAlias.targetChapterId, 'math_integ_basics');

  const unavail = resolveQuickMockPracticeTarget('chem_env', false);
  assert.equal(unavail.matchType, 'unavailable');
  assert.equal(unavail.isAvailable, false);
});

test('Phase 9.1 (Frontend): Non-contradictory evidence labels never pair Confirmed weakness with 1-question repeats', () => {
  const singleRepeat = classifyTopicPerformance({
    accuracy: 0,
    questionsAttempted: 2,
    uniqueQuestions: 1,
    repeatedSameQuestion: true,
    attemptCount: 2,
    missedInLatest: true,
  });
  assert.equal(singleRepeat.key, 'REPEATED_SINGLE_QUESTION');
  assert.equal(singleRepeat.label, 'Repeated miss (1 question)');
  assert.notEqual(singleRepeat.label, 'Confirmed weakness');

  const multiQuestionWeak = classifyTopicPerformance({
    accuracy: 33,
    questionsAttempted: 3,
    uniqueQuestions: 3,
    attemptCount: 2,
    missedInLatest: true,
  });
  assert.equal(multiQuestionWeak.key, 'CONFIRMED_WEAKNESS');
  assert.equal(multiQuestionWeak.label, 'Confirmed weakness');
});

test('Phase 9.1 (Frontend): Skipped coverage gaps group by chapter, prioritise top batch, and omit topics recovered independently', () => {
  const slsStub: any = {
    analytics: {
      hasData: true,
      analytics: {
        overall: { totalAttempts: 1, totalQuestionsAttempted: 18, overallAccuracy: 89 },
        subjects: [],
        chapters: [],
        topics: [],
        difficulties: [],
        speed: { overallAverageActualTimeSeconds: 0, overallAverageEstimatedTimeSeconds: 0, overallSpeedRatio: 0, fasterThanExpectedCount: 0, nearExpectedCount: 0, slowerThanExpectedCount: 0 },
        recentAttempts: [],
      },
    },
    weaknesses: {
      hasData: true,
      weaknessAnalysis: {
        summary: { totalWeakTopics: 0, totalWeakChapters: 0, criticalWeaknessCount: 0, highWeaknessCount: 0, moderateWeaknessCount: 0, mildWeaknessCount: 0, strongestWeaknessScore: 0 },
        weakTopics: [],
        weakChapters: [],
        skippedTopics: [
          { chapterId: 'math_integ', topicId: 'area-between-curves', skippedCount: 2, sourceTypes: ['full_mock'], state: 'skipped', label: 'Skipped' },
          { chapterId: 'chem_df_block', topicId: 'lanthanide-contraction', skippedCount: 3, sourceTypes: ['full_mock'], state: 'skipped', label: 'Skipped' },
          { chapterId: 'chem_df_block', topicId: 'kmno4-oxidising', skippedCount: 1, sourceTypes: ['full_mock'], state: 'skipped', label: 'Skipped' },
          { chapterId: 'phy_optics', topicId: 'ydse-fringes', skippedCount: 2, sourceTypes: ['full_mock'], state: 'skipped', label: 'Skipped' },
          { chapterId: 'bio_genetics', topicId: 'lac-operon', skippedCount: 2, sourceTypes: ['full_mock'], state: 'skipped', label: 'Skipped' },
          { chapterId: 'phy_waves', topicId: 'doppler-effect', skippedCount: 1, sourceTypes: ['full_mock'], state: 'skipped', label: 'Skipped' },
        ],
      },
      recoveryLifecycle: {
        'phy_waves::doppler-effect': {
          key: 'phy_waves::doppler-effect',
          chapterId: 'phy_waves',
          topicId: 'doppler-effect',
          status: 'RETENTION_PENDING',
          statusLabel: 'Retention pending',
          hasIndependentRecovery: true,
        },
      },
    },
    recommendations: null,
    mastery: null,
    revision: null,
  };

  const collections = getWeakAreaCollections(slsStub);
  assert.equal(collections.skipped.some((s) => s.topicId === 'doppler-effect'), false);
  assert.equal(collections.subsequentlyVerifiedSkipped.some((s) => s.topicId === 'doppler-effect'), true);

  const grouped = groupSkippedCoverageGaps(collections.skipped, {
    isPro: false,
    latestMockCoverage: 40,
    latestMockAccuracy: 75,
  });
  assert.equal(grouped.priorityChapters.length, 4);
  assert.ok(grouped.guidanceMessage.includes('60%'));
  const mathIntegGroup = grouped.chapterGroups.find((g) => g.chapterId === 'math_integ');
  assert.ok(mathIntegGroup);
  assert.equal(mathIntegGroup.quickMock.targetChapterId, 'math_integ_basics');
});

test('Phase 9.1 (Frontend): Smart Coach prioritises post-mock recovery across Math/Physics/Chem/Bio without touching scheduled plan', () => {
  const slsStub: any = {
    analytics: {
      hasData: true,
      analytics: {
        overall: { totalAttempts: 9, totalQuestionsAttempted: 162, overallAccuracy: 94 },
        subjects: [],
        chapters: [],
        topics: [
          { chapterId: 'bio_diversity', topicId: 'fungi-dikaryophase-basidio', attempts: 2, correct: 0, wrong: 2, unanswered: 0, distinctQuestions: 1, accuracy: 0, sourceTypes: ['chapter_quiz'], latestOutcome: 'incorrect', latestAssessedAt: '2026-12-24T10:00:00Z', totalTimeSeconds: 60, averageTimeSeconds: 30, averageEstimatedTimeSeconds: 45, speedRatio: 0.7 },
          { chapterId: 'math_integ', topicId: 'definite-integral', attempts: 2, correct: 0, wrong: 2, unanswered: 0, distinctQuestions: 2, accuracy: 0, sourceTypes: ['full_mock'], latestOutcome: 'incorrect', latestAssessedAt: '2026-12-26T10:00:00Z', totalTimeSeconds: 60, averageTimeSeconds: 30, averageEstimatedTimeSeconds: 45, speedRatio: 0.7 },
          { chapterId: 'phy_electrostatics', topicId: 'electric-field', attempts: 2, correct: 0, wrong: 2, unanswered: 0, distinctQuestions: 2, accuracy: 0, sourceTypes: ['full_mock'], latestOutcome: 'incorrect', latestAssessedAt: '2026-12-26T10:00:00Z', totalTimeSeconds: 60, averageTimeSeconds: 30, averageEstimatedTimeSeconds: 45, speedRatio: 0.7 },
        ],
        difficulties: [],
        speed: { overallAverageActualTimeSeconds: 0, overallAverageEstimatedTimeSeconds: 0, overallSpeedRatio: 0, fasterThanExpectedCount: 0, nearExpectedCount: 0, slowerThanExpectedCount: 0 },
        recentAttempts: [
          { attemptId: 'att_bio', chapterId: 'bio_diversity', subject: 'Biology', totalQuestions: 18, correct: 16, wrong: 2, accuracy: 89, totalTimeSeconds: 600, averageTimeSeconds: 33, completedAt: '2026-12-24T10:00:00Z' },
        ],
      },
    },
    weaknesses: null,
    recommendations: null,
    mastery: null,
    revision: {
      hasData: true,
      success: true,
      revisionQueue: [
        { id: 'rev1', chapterId: 'phy_units', chapterTitle: 'Units & Measurements', subject: 'Physics', masteryState: 'LEARNING', masteryScore: 68, revisionType: 'WEAK_REVIEW', priorityScore: 90, urgency: 'high', lastAttemptedAt: '2026-12-23T10:00:00Z', nextReviewAt: '2026-12-26T00:00:00Z', daysUntilReview: 0, isDue: true },
      ],
      summary: { totalItems: 1, dueNowCount: 1, upcomingCount: 0, weakReviewCount: 1, masteryMaintenanceCount: 0, topPriorityScore: 90 },
    },
  };

  const latestMockPaper: any = {
    id: 'm1',
    mockId: 'IAT_FULL_01',
    completedAt: '2026-12-26T10:00:00Z',
    correct: 18,
    wrong: 6,
    skipped: 36,
    marks: 66,
    breakdown: [
      { name: 'Mathematics', correct: 3, wrong: 3, skipped: 9 },
      { name: 'Physics', correct: 4, wrong: 2, skipped: 9 },
      { name: 'Chemistry', correct: 5, wrong: 1, skipped: 9 },
      { name: 'Biology', correct: 6, wrong: 0, skipped: 9 },
    ],
  };

  const coach = resolveSmartCoachRecommendation({
    plan: { success: true, hasData: true, primaryAction: { type: 'START_LESSON', route: '/smart-lessons/chem_basic_concepts', title: 'Some Basic Concepts of Chemistry', state: 'PENDING' }, dailyMissions: [], secondaryActions: [] } as any,
    slsData: slsStub,
    planReady: true,
    todaySessions: [
      { id: 's1', title: 'Some Basic Concepts of Chemistry', kind: 'Lesson', subject: 'Chemistry', chapterId: 'chem_basic_concepts', minutes: 45, route: '/smart-lessons/chem_basic_concepts', done: false },
    ],
    latestMockPaper,
    isPro: false,
  });

  // Scheduled activity untouched & separate
  assert.equal(coach.primary.source, 'STUDY_PLAN');
  assert.equal(coach.primary.chapterId, 'chem_basic_concepts');

  // Post-mock recovery priorities highlight Math & Physics ahead of older Bio quiz
  assert.ok(coach.recoveryPriorities);
  assert.equal(coach.recoveryPriorities.postMockActive, true);
  assert.equal(coach.recoveryPriorities.subjectPriorities[0].subject, 'Mathematics');
  const bioPri = coach.recoveryPriorities.subjectPriorities.find((p) => p.subject === 'Biology');
  assert.ok(bioPri);
  assert.ok(bioPri.headline.includes('Strengthen'));

  const direct = resolveRecoveryPriorities({
    activeWeaknesses: getWeakAreaCollections(slsStub).active,
    dueRevisions: coach.dueRevisions ?? [],
    latestMockPaper,
    remainingMinutesToday: 45,
  });
  assert.equal(direct.subjectPriorities.length >= 2, true);
});

test('Phase 9.1 (Frontend): Focused concept revision never auto-restores quiz draft or starts quiz timers', () => {
  assert.equal(
    shouldAutoRestoreActiveQuiz({
      startAtQuiz: false,
      targetTopicId: 'fungi-dikaryophase-basidio',
      targetAnchorId: 'bio-mod06-sec-01',
      targetModule: 6,
    }),
    false,
  );
  assert.equal(
    shouldAutoRestoreActiveQuiz({
      startAtQuiz: false,
      targetTopicId: null,
      targetAnchorId: null,
      targetModule: null,
    }),
    true,
  );
  assert.equal(
    shouldAutoRestoreActiveQuiz({
      startAtQuiz: true,
      targetTopicId: 'fungi-dikaryophase-basidio',
      targetModule: 6,
    }),
    true,
  );
});
