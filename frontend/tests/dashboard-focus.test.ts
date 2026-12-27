import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { daysToTarget } from '../src/components/dashboard/studyTarget';
import { parsePerformance, readinessTarget } from '../src/components/dashboard/performanceData';
import { resolveHeroRecommendation } from '../src/components/dashboard/heroRecommendation';
import type { StudentActionPlan } from '../src/hooks/useStudentActionPlan';

function makePlan(overrides: Partial<StudentActionPlan> = {}): StudentActionPlan {
  return {
    success: true,
    hasData: false,
    primaryAction: {
      id: 'act-default',
      type: 'START_NEW_LESSON',
      source: 'SYSTEM_FALLBACK',
      title: 'Units, Measurements & Error Analysis',
      description: 'Start Physics foundations',
      chapterId: 'phy_units',
      chapterTitle: 'Units, Measurements & Error Analysis',
      route: '/smart-lessons/phy_units',
      ctaLabel: 'Start Learning',
      priority: 10,
      priorityBand: 'LOW',
      evidenceLevel: 'NONE',
      reasons: [],
      generatedAt: '2026-12-21T00:00:00.000Z',
    },
    secondaryActions: [],
    dailyMissions: [],
    summary: { evidenceLevel: 'NONE', activePriorities: 0, criticalActions: 0 },
    sources: { lessons: 'available' },
    generatedAt: '2026-12-21T00:00:00.000Z',
    ...overrides,
  };
}

test('DashboardHome does not render the study target countdown pill or duplicate Set up plan CTA', () => {
  const home = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/dashboard/DashboardHome.tsx'), 'utf8');
  assert(!home.includes('is-countdown'), 'is-countdown pill should stay removed from DashboardHome');
  assert(!home.includes('Study target'), 'Study target pill should stay removed from DashboardHome');
  assert(!home.includes('Set up plan'), 'Redundant Set up plan button should be removed when no study plan is confirmed');
  assert(home.includes('Create my study plan'), 'Single Create my study plan CTA should remain');
});

test('resolveHeroRecommendation selects honest State A/B/C/D labels without fabricating personalisation', () => {
  // State A — Fresh student with no activity and no plan
  const stateA = resolveHeroRecommendation({ plan: makePlan(), started: false, planReady: false, nextPlannedSession: null });
  assert.equal(stateA.state, 'A_SUGGESTED_START');
  assert.equal(stateA.prefix, 'Suggested starting point');
  assert.equal(stateA.title, 'Units, Measurements & Error Analysis');
  assert.equal(stateA.ctaLabel, 'Start lesson');

  // State B — Genuine unfinished lesson/quiz
  const stateB = resolveHeroRecommendation({
    plan: makePlan({
      hasData: true,
      primaryAction: {
        ...makePlan().primaryAction,
        id: 'act-resume',
        type: 'RESUME_ACTIVE_LESSON',
        source: 'LESSON_SESSION',
        chapterId: 'phy_motion_straight',
        chapterTitle: 'Motion in a Straight Line',
        title: 'Motion in a Straight Line',
        route: '/smart-lessons/phy_motion_straight',
        ctaLabel: 'Continue learning',
      },
    }),
    started: true,
    planReady: false,
    isPro: true,
  });
  assert.equal(stateB.state, 'B_CONTINUE_LEARNING');
  assert.equal(stateB.prefix, 'Continue learning');
  assert.equal(stateB.title, 'Motion in a Straight Line');
  assert.equal(stateB.ctaLabel, 'Continue activity');

  // State D — Genuine revision due
  const stateD = resolveHeroRecommendation({
    plan: makePlan({
      hasData: true,
      primaryAction: {
        ...makePlan().primaryAction,
        id: 'act-rev',
        type: 'COMPLETE_DUE_REVISION',
        source: 'REVISION_QUEUE',
        evidenceLevel: 'SUFFICIENT',
        chapterId: 'chem_basic_concepts',
        chapterTitle: 'Some Basic Concepts of Chemistry',
        title: 'Some Basic Concepts of Chemistry',
        route: '/smart-lessons/chem_basic_concepts',
        ctaLabel: 'Revise chapter',
      },
    }),
    started: true,
    planReady: false,
    isPro: true,
  });
  assert.equal(stateD.state, 'D_RECOMMENDED_REVISION');
  assert.equal(stateD.prefix, 'Recommended revision');
  assert.equal(stateD.ctaLabel, 'Start revision');
  assert.equal(stateD.title, 'Some Basic Concepts of Chemistry');

  // State C — Confirmed study plan scheduled activity
  const stateC = resolveHeroRecommendation({
    plan: makePlan(),
    started: false,
    planReady: true,
    isPro: true,
    nextPlannedSession: {
      title: 'Laws of Motion',
      route: '/smart-lessons/phy_mechanics',
      kind: 'Lesson',
      subject: 'Physics',
    },
  });
  assert.equal(stateC.state, 'C_UP_NEXT_PLAN');
  assert.equal(stateC.prefix, 'Up next');
  assert.equal(stateC.title, 'Laws of Motion');
  assert.equal(stateC.route, '/smart-lessons/phy_mechanics');
});

test('My Path first-time setup and readiness guidance strings stay consistent across pages', () => {
  const pathTsx = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/dashboard/PathToIISER.tsx'), 'utf8');
  const insights = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/dashboard/DetailedInsights.tsx'), 'utf8');
  const perf = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/dashboard/PerformanceInsights.tsx'), 'utf8');
  const weak = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/dashboard/WeakAreasPage.tsx'), 'utf8');

  assert(pathTsx.includes('Your IISER journey <em>starts here.</em>'));
  assert(pathTsx.includes('Choose your study hours, subjects and goals.'));
  assert(insights.includes('View free mock details'));
  assert(insights.includes('Your first full mock across all four subjects gives you a provisional IAT readiness estimate.'));
  assert(!insights.includes('Take free diagnostic mock'));
  assert(!insights.includes('navigate(primary.route)'));
  assert(perf.includes('Complete a chapter quiz for an early estimate or take a full mock for a more complete assessment.'));
  assert(weak.includes('Discover your focus areas'));
  assert(weak.includes('Complete a chapter quiz or full mock to find topics that need more practice.'));
});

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
