const test = require('node:test');
const assert = require('node:assert/strict');
const {
  classifyStudyPlanRow,
  buildUpsertStudyPlanPayload,
} = require('../services/studyPlanService');

test('Direct signup user with no row returns none/unconfirmed', () => {
  const out = classifyStudyPlanRow(null);
  assert.equal(out.exists, false);
  assert.equal(out.personalisationStatus, 'none');
  assert.equal(out.confirmed, false);
  assert.equal(out.onboardingPreferences, null);
});

test('Legacy starter_ row stays unconfirmed while preserving checklist, dailySlots & missionSteps', () => {
  const row = {
    user_id: 'u-legacy',
    plan_data: {
      id: 'starter_legacy@example.com',
      createdAt: '2026-12-10T07:00:00.000Z',
      answers: { dailyHours: 3, stream: 'PCMB', currentStage: 'STARTING' },
    },
    checklist_state: { '2026-12-08:quiz': true },
    daily_slots: { '2026-12-10:Lesson:phy_units:60': true },
    mission_steps: { '2026-12-10:Lesson:phy_units:60:0': true },
    schedule_preference: 'EVENING',
    updated_at: '2026-12-10T08:00:00.000Z',
  };
  const out = classifyStudyPlanRow(row);
  assert.equal(out.exists, true);
  assert.equal(out.personalisationStatus, 'legacy_starter');
  assert.equal(out.confirmed, false);
  assert.deepEqual(out.checklist, { '2026-12-08:quiz': true });
  assert.deepEqual(out.dailySlots, { '2026-12-10:Lesson:phy_units:60': true });
  assert.deepEqual(out.missionSteps, { '2026-12-10:Lesson:phy_units:60:0': true });
  assert.equal(out.schedulePref, 'EVENING');
});

test('Onboarding sync stores onboarding_partial cleanly without overwriting existing confirmed plans', () => {
  const onboardingBody = {
    mode: 'onboarding',
    onboardingPreferences: {
      exam: 'iiser',
      days: 6,
      hours: 5,
      strong: ['Physics'],
      weak: ['Biology'],
      completedAt: '2026-12-20T10:00:00.000Z',
    },
  };

  // Fresh account saves partial onboarding state
  const created = buildUpsertStudyPlanPayload({
    userId: 'u-1',
    existingRow: null,
    body: onboardingBody,
    nowIso: '2026-12-20T10:01:00.000Z',
  });
  assert.equal(created.confirmed, false);
  assert.equal(created.personalisationStatus, 'onboarding_partial');
  assert.equal(created.upsertPayload.plan_data.onboardingPreferences.hours, 5);

  const classified = classifyStudyPlanRow(created.upsertPayload);
  assert.equal(classified.exists, false);
  assert.equal(classified.personalisationStatus, 'onboarding_partial');
  assert.equal(classified.onboardingPreferences.weak[0], 'Biology');

  // Existing confirmed account is NEVER clobbered if onboarding localStorage triggers again
  const confirmedRow = {
    user_id: 'u-confirmed',
    plan_data: {
      id: 'plan_1797777',
      confirmed: true,
      confirmedAt: '2026-12-18T10:00:00.000Z',
      answers: { dailyHours: 8, stream: 'PCB', currentStage: 'REVISION' },
    },
    schedule_preference: 'EVENING',
  };
  const guard = buildUpsertStudyPlanPayload({
    userId: 'u-confirmed',
    existingRow: confirmedRow,
    body: onboardingBody,
    nowIso: '2026-12-20T10:02:00.000Z',
  });
  assert.equal(guard.skipOverwrite, true);
  assert.equal(guard.existingState.confirmed, true);
});

test('Confirmed save rejects starter_ IDs and missing required choices under mode=confirm', () => {
  const starterAttempt = buildUpsertStudyPlanPayload({
    userId: 'u-1',
    existingRow: null,
    body: {
      mode: 'confirm',
      schedulePref: 'MORNING',
      plan: { id: 'starter_u1', answers: { dailyHours: 3, stream: 'PCMB', currentStage: 'STARTING' } },
    },
    nowIso: '2026-12-20T10:00:00.000Z',
  });
  assert.equal(starterAttempt.status, 400);

  const missingStreamAttempt = buildUpsertStudyPlanPayload({
    userId: 'u-1',
    existingRow: null,
    body: {
      mode: 'confirm',
      schedulePref: 'MORNING',
      plan: { id: 'plan_1', answers: { dailyHours: 5, stream: '', currentStage: 'MIDWAY' } },
    },
    nowIso: '2026-12-20T10:00:00.000Z',
  });
  assert.equal(missingStreamAttempt.status, 400);

  const valid = buildUpsertStudyPlanPayload({
    userId: 'u-1',
    existingRow: null,
    body: {
      mode: 'confirm',
      schedulePref: 'EVENING',
      plan: {
        id: 'plan_1797778',
        answers: {
          dailyHours: 5,
          stream: 'PCM',
          currentStage: 'MIDWAY',
          targetInstitute: 'IISER Pune',
          targetAir: 'Top 500 AIR',
          weakSubject: 'Biology',
          strongSubject: 'Physics',
        },
      },
      checklist: { '2026-12-14:quiz': true },
    },
    nowIso: '2026-12-20T10:05:00.000Z',
  });
  assert.equal(valid.confirmed, true);
  assert.equal(valid.confirmedAt, '2026-12-20T10:05:00.000Z');
  assert.equal(valid.upsertPayload.schedule_preference, 'EVENING');
});
