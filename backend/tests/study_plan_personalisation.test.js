const test = require('node:test');
const assert = require('node:assert/strict');
const {
  getIstDateKey,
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

test('Backend enforces Asia/Kolkata future-session lock, prevents tampered metadata bypass, and preserves legacy rows', () => {
  // IST midnight boundary check
  assert.equal(getIstDateKey('2026-12-21T18:29:59.000Z'), '2026-12-21');
  assert.equal(getIstDateKey('2026-12-21T18:30:00.000Z'), '2026-12-22');

  const storedRow = {
    user_id: 'u-lock',
    plan_data: {
      id: 'plan_lock_1',
      confirmed: true,
      confirmedAt: '2026-12-21T03:00:00.000Z',
      answers: { dailyHours: 5, stream: 'PCB', currentStage: 'STARTING', weakSubject: 'Mathematics', strongSubject: 'Biology' },
      week: {
        monday: '2026-12-21',
        days: [
          [{ id: 's_mon_0', date: '2026-12-21', kind: 'Lesson', chapter: 'math_sets', minutes: 90 }],
          [], [], [], [], [],
          [{ id: 's_sun_0', date: '2026-12-27', kind: 'Mock test', minutes: 180 }],
        ],
      },
    },
    daily_slots: { '2026-12-25:Lesson:phy_units:90': true }, // Pre-existing historical future mark must remain preserved
    mission_steps: {},
    checklist_state: {},
    schedule_preference: 'MORNING',
  };

  // 1. Direct future date key rejected
  const rejectDirect = buildUpsertStudyPlanPayload({
    userId: 'u-lock',
    existingRow: storedRow,
    body: {
      mode: 'confirm',
      schedulePref: 'MORNING',
      plan: storedRow.plan_data,
      dailySlots: { ...storedRow.daily_slots, '2026-12-27:s_sun_0': true },
    },
    nowIso: '2026-12-21T10:00:00.000Z',
  });
  assert.equal(rejectDirect.status, 400);
  assert.equal(rejectDirect.code, 'FUTURE_SESSION_LOCKED');

  // 2. Tampered prefix pretending Sunday's session ID is Monday rejected via stored week cross-check
  const rejectTampered = buildUpsertStudyPlanPayload({
    userId: 'u-lock',
    existingRow: storedRow,
    body: {
      mode: 'confirm',
      schedulePref: 'MORNING',
      plan: storedRow.plan_data,
      dailySlots: { ...storedRow.daily_slots, '2026-12-21:s_sun_0': true },
    },
    nowIso: '2026-12-21T10:00:00.000Z',
  });
  assert.equal(rejectTampered.status, 400);
  assert.equal(rejectTampered.code, 'FUTURE_SESSION_LOCKED');

  // 3. Today's mark succeeds, pre-existing historical future mark preserved, client-supplied verified flags stripped,
  //    and stored week schedule stays stable when answers did not change & regenerate is false.
  const okUpdate = buildUpsertStudyPlanPayload({
    userId: 'u-lock',
    existingRow: storedRow,
    body: {
      mode: 'confirm',
      schedulePref: 'EVENING',
      plan: {
        ...storedRow.plan_data,
        week: {
          monday: '2026-12-21',
          days: [
            [{ id: 's_tampered', date: '2026-12-21', kind: 'Quiz', chapter: 'bio_diversity', minutes: 90, verified: true, completedAt: 'fake' }],
            [], [], [], [], [], [],
          ],
        },
      },
      dailySlots: { ...storedRow.daily_slots, '2026-12-21:s_mon_0': true },
    },
    nowIso: '2026-12-21T10:00:00.000Z',
  });
  assert.equal(okUpdate.confirmed, true);
  assert.equal(okUpdate.upsertPayload.daily_slots['2026-12-21:s_mon_0'], true);
  assert.equal(okUpdate.upsertPayload.daily_slots['2026-12-25:Lesson:phy_units:90'], true);
  assert.equal(okUpdate.upsertPayload.plan_data.week.days[0][0].id, 's_mon_0');
  assert.equal(okUpdate.upsertPayload.plan_data.week.days[0][0].verified, undefined);

  // 4. Explicit regenerate=true updates the stored week AND strips spoofed verification metadata
  const regen = buildUpsertStudyPlanPayload({
    userId: 'u-lock',
    existingRow: storedRow,
    body: {
      mode: 'confirm',
      regenerate: true,
      schedulePref: 'MORNING',
      plan: {
        ...storedRow.plan_data,
        week: {
          monday: '2026-12-21',
          days: [
            [{ id: 's_new_0', date: '2026-12-21', kind: 'Lesson', chapter: 'math_sets', minutes: 90, verified: true, evidenceRef: 'fake' }],
            [], [], [], [], [], [],
          ],
        },
      },
    },
    nowIso: '2026-12-21T10:00:00.000Z',
  });
  assert.equal(regen.upsertPayload.plan_data.week.days[0][0].id, 's_new_0');
  assert.equal(regen.upsertPayload.plan_data.week.days[0][0].verified, undefined);
  assert.equal(regen.upsertPayload.plan_data.week.days[0][0].evidenceRef, undefined);
});

test('NO_QUICK_MOCK_IDS matches backend/data/quickMockCatalog.json exactly', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const cat = require('../data/quickMockCatalog.json');
  const metaSrc = fs.readFileSync(path.resolve(__dirname, '../../frontend/src/components/dashboard/chapterMetadata.ts'), 'utf8');
  const setMatch = metaSrc.match(/NO_QUICK_MOCK_IDS[^=]*=\s*new Set\(\[([\s\S]*?)\]\)/);
  assert.ok(setMatch, 'NO_QUICK_MOCK_IDS set not found');
  const frontendExcluded = [...setMatch[1].matchAll(/'([^']+)'/g)].map(m => m[1]).sort();
  const actualMissing = Object.values(cat)
    .flat()
    .filter(ch => !ch.mocks.some(m => m.status === 'AVAILABLE'))
    .map(ch => ch.chapterId)
    .sort();
  assert.deepEqual(frontendExcluded, actualMissing);
});
