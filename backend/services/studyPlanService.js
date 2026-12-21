const ALLOWED_HOURS = new Set([3, 5, 8]);
const ALLOWED_PREFS = new Set(['MORNING', 'EVENING']);
const ALLOWED_STREAMS = new Set(['PCMB', 'PCM', 'PCB', 'DROPPER', 'CLASS_11']);
const ALLOWED_STAGES = new Set(['STARTING', 'MIDWAY', 'REVISION']);
const ALLOWED_SUBJECTS = new Set(['Physics', 'Chemistry', 'Mathematics', 'Biology']);
const ALLOWED_CAMPUSES = new Set([
  'IISER Pune',
  'IISER Kolkata',
  'IISER Mohali',
  'IISER Bhopal',
  'IISER Thiruvananthapuram',
  'IISER Tirupati',
  'IISER Berhampur',
  'IISc Bangalore',
]);
const ALLOWED_RANKS = new Set(['Top 100 AIR', 'Top 500 AIR', 'Top 2000 AIR']);

function getIstDateKey(nowIso) {
  const dt = nowIso ? new Date(nowIso) : new Date();
  const safe = Number.isNaN(dt.getTime()) ? new Date() : dt;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(safe);
  const y = parts.find(p => p.type === 'year')?.value || '1970';
  const m = parts.find(p => p.type === 'month')?.value || '01';
  const d = parts.find(p => p.type === 'day')?.value || '01';
  return `${y}-${m}-${d}`;
}

function extractDateKeyFromSlotKey(slotKey) {
  const match = /^(\d{4}-\d{2}-\d{2}):/.exec(String(slotKey || ''));
  return match ? match[1] : null;
}

function buildStoredSessionDateMap(planData) {
  const map = new Map();
  const week = planData?.week;
  if (!week || !Array.isArray(week.days) || typeof week.monday !== 'string') return map;
  const [y, m, d] = week.monday.split('-').map(Number);
  if (!y || !m || !d) return map;
  week.days.forEach((dayBlocks, di) => {
    if (!Array.isArray(dayBlocks)) return;
    const dt = new Date(Date.UTC(y, m - 1, d + di));
    const derivedKey = [
      dt.getUTCFullYear(),
      String(dt.getUTCMonth() + 1).padStart(2, '0'),
      String(dt.getUTCDate()).padStart(2, '0'),
    ].join('-');
    for (const block of dayBlocks) {
      if (block && typeof block.id === 'string' && block.id) {
        map.set(block.id, typeof block.date === 'string' ? block.date : derivedKey);
      }
    }
  });
  return map;
}

function validateFutureSessionMarks(nextMarks, prevMarks, storedSessionDates, todayIst) {
  if (!nextMarks || typeof nextMarks !== 'object' || Array.isArray(nextMarks)) return null;
  for (const [key, val] of Object.entries(nextMarks)) {
    if (val !== true) continue;
    // Allow preserving an already-saved historical mark (no destructive migration).
    if (prevMarks && prevMarks[key] === true) continue;

    // 1. Check YYYY-MM-DD prefix inside key
    const dateFromKey = extractDateKeyFromSlotKey(key);
    if (dateFromKey && dateFromKey > todayIst) {
      return {
        error: 'Future scheduled sessions cannot be marked complete before their scheduled day.',
        code: 'FUTURE_SESSION_LOCKED',
        status: 400,
      };
    }

    // 2. Cross-check session ID against the server-stored week schedule so modified key prefixes cannot bypass the lock.
    const rest = dateFromKey ? key.slice(dateFromKey.length + 1) : key;
    const baseId = rest.replace(/:\d+$/, '');
    const storedDate = storedSessionDates.get(rest) || storedSessionDates.get(baseId);
    if (storedDate && storedDate > todayIst) {
      return {
        error: 'Future scheduled sessions cannot be marked complete before their scheduled day.',
        code: 'FUTURE_SESSION_LOCKED',
        status: 400,
      };
    }
  }
  return null;
}

function sanitizeMarks(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
  const clean = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === true && typeof k === 'string' && k.length > 0 && k.length <= 160) {
      clean[k] = true;
    }
  }
  return clean;
}

function sanitizePlanBlocksForStorage(week) {
  if (!week || typeof week !== 'object' || !Array.isArray(week.days)) return week;
  const cleanDays = week.days.map(day =>
    Array.isArray(day)
      ? day.map(block => {
          if (!block || typeof block !== 'object') return block;
          // Strip client-supplied verification/completion metadata — manual marks live strictly in daily_slots.
          const { verified, verifiedDone, completionStatus, evidenceRef, completedAt, earlyLearned, isFuture, done, markedDone, ...safe } = block;
          return safe;
        })
      : day,
  );
  return { ...week, days: cleanDays };
}

function sameAnswers(a, b) {
  if (!a || !b) return false;
  const keys = ['dailyHours', 'stream', 'currentStage', 'weakSubject', 'strongSubject', 'weakTopicHurdle'];
  return keys.every(k => String(a[k] ?? '') === String(b[k] ?? ''));
}

function sanitizeOnboardingPreferences(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const cleanList = (arr) =>
    Array.isArray(arr)
      ? [...new Set(arr.filter((s) => typeof s === 'string' && ALLOWED_SUBJECTS.has(s)))]
      : [];
  const rawHours = Number(raw.hours);
  const rawDays = Number(raw.days);
  const hours = Number.isFinite(rawHours) ? Math.min(12, Math.max(1, Math.round(rawHours))) : null;
  const days = Number.isFinite(rawDays) ? Math.min(7, Math.max(1, Math.round(rawDays))) : null;
  const exam = raw.exam === 'iiser' || raw.exam === 'both' || raw.exam === 'nest' ? raw.exam : 'iiser';
  const strong = cleanList(raw.strong);
  const weak = cleanList(raw.weak).filter((s) => !strong.includes(s));
  const stream = typeof raw.stream === 'string' && ALLOWED_STREAMS.has(raw.stream) ? raw.stream : undefined;
  const currentStage = typeof raw.currentStage === 'string' && ALLOWED_STAGES.has(raw.currentStage) ? raw.currentStage : undefined;
  const schedulePref = typeof raw.schedulePref === 'string' && ALLOWED_PREFS.has(raw.schedulePref) ? raw.schedulePref : undefined;
  const completedAt =
    typeof raw.completedAt === 'string' && Number.isFinite(Date.parse(raw.completedAt))
      ? raw.completedAt
      : new Date().toISOString();

  return {
    exam,
    days,
    hours,
    strong,
    weak,
    ...(stream ? { stream } : {}),
    ...(currentStage ? { currentStage } : {}),
    ...(schedulePref ? { schedulePref } : {}),
    completedAt,
  };
}

function classifyStudyPlanRow(row) {
  if (!row || !row.plan_data || typeof row.plan_data !== 'object') {
    return {
      exists: false,
      personalisationStatus: 'none',
      confirmed: false,
      onboardingPreferences: null,
      plan: null,
      checklist: {},
      missionSteps: {},
      dailySlots: {},
      schedulePref: 'MORNING',
      updatedAt: null,
    };
  }

  const planData = row.plan_data;
  const checklist = sanitizeMarks(row.checklist_state);
  const missionSteps = sanitizeMarks(row.mission_steps);
  const dailySlots = sanitizeMarks(row.daily_slots);
  const schedulePref = row.schedule_preference === 'EVENING' ? 'EVENING' : 'MORNING';
  const onboardingPreferences = sanitizeOnboardingPreferences(planData.onboardingPreferences);
  const rawId = typeof planData.id === 'string' ? planData.id.trim() : '';

  // Onboarding preferences saved prior to choosing missing setup options / generating full plan
  if (
    planData.personalisationStatus === 'onboarding_partial' ||
    (!rawId && onboardingPreferences)
  ) {
    return {
      exists: false,
      personalisationStatus: 'onboarding_partial',
      confirmed: false,
      onboardingPreferences,
      plan: null,
      checklist,
      missionSteps,
      dailySlots,
      schedulePref,
      updatedAt: row.updated_at || null,
    };
  }

  // Auto-seeded legacy starter plan stored before genuine personalisation gate
  const isStarterId = rawId.startsWith('starter_');
  if (isStarterId && planData.confirmed !== true) {
    return {
      exists: true,
      personalisationStatus: 'legacy_starter',
      confirmed: false,
      onboardingPreferences,
      plan: planData,
      checklist,
      missionSteps,
      dailySlots,
      schedulePref,
      updatedAt: row.updated_at || null,
    };
  }

  if (!rawId) {
    return {
      exists: false,
      personalisationStatus: 'none',
      confirmed: false,
      onboardingPreferences,
      plan: null,
      checklist,
      missionSteps,
      dailySlots,
      schedulePref,
      updatedAt: row.updated_at || null,
    };
  }

  // Confirmed personalised plan (either newly confirmed or migrated pre-existing non-starter plan)
  const confirmedAt =
    typeof planData.confirmedAt === 'string' && planData.confirmedAt
      ? planData.confirmedAt
      : row.updated_at || planData.createdAt || null;

  return {
    exists: true,
    personalisationStatus: 'confirmed',
    confirmed: true,
    confirmedAt,
    personalisationSource: planData.personalisationSource || (planData.confirmed ? 'direct_setup' : 'legacy_confirmed'),
    onboardingPreferences,
    plan: {
      ...planData,
      confirmed: true,
      ...(confirmedAt ? { confirmedAt } : {}),
    },
    checklist,
    missionSteps,
    dailySlots,
    schedulePref,
    updatedAt: row.updated_at || null,
  };
}

function validateConfirmedPlanBody(body) {
  const { plan, schedulePref, mode } = body || {};
  if (!plan || typeof plan !== 'object' || Array.isArray(plan)) {
    return 'Invalid payload: plan object is required';
  }
  const rawId = typeof plan.id === 'string' ? plan.id.trim() : '';
  if (!rawId || rawId.startsWith('starter_')) {
    return 'Unconfirmed starter plans cannot be saved as personalised plans.';
  }
  const answers = plan.answers;
  if (answers && typeof answers === 'object') {
    if (!ALLOWED_HOURS.has(Number(answers.dailyHours))) {
      return 'Daily study hours must be 3, 5, or 8 hours.';
    }
    if (mode === 'confirm') {
      if (!ALLOWED_STREAMS.has(answers.stream)) {
        return 'Please select a valid academic background (PCM, PCB, or PCMB).';
      }
      if (!ALLOWED_STAGES.has(answers.currentStage)) {
        return 'Please select a valid current preparation stage.';
      }
      if (!ALLOWED_PREFS.has(schedulePref)) {
        return 'Please select a valid study window (MORNING or EVENING).';
      }
      if (answers.targetInstitute && !ALLOWED_CAMPUSES.has(answers.targetInstitute)) {
        return 'Invalid target campus.';
      }
      if (answers.targetAir && !ALLOWED_RANKS.has(answers.targetAir)) {
        return 'Invalid target rank.';
      }
      if (answers.weakSubject && !ALLOWED_SUBJECTS.has(answers.weakSubject)) {
        return 'Invalid focus subject.';
      }
      if (
        answers.strongSubject &&
        (!ALLOWED_SUBJECTS.has(answers.strongSubject) || answers.strongSubject === answers.weakSubject)
      ) {
        return 'Invalid strongest subject.';
      }
    }
  } else if (mode === 'confirm') {
    return 'Preparation preferences (answers) are required to confirm your study plan.';
  }
  return null;
}

function buildUpsertStudyPlanPayload({ userId, existingRow, body, nowIso }) {
  const existingState = classifyStudyPlanRow(existingRow);

  if (body?.mode === 'onboarding') {
    const onboardingPreferences = sanitizeOnboardingPreferences(body.onboardingPreferences);
    if (!onboardingPreferences) {
      return { error: 'Invalid onboardingPreferences payload', status: 400 };
    }
    // Never overwrite a student's already confirmed study plan with onboarding drafts
    if (existingState.confirmed) {
      return {
        skipOverwrite: true,
        existingState,
      };
    }
    const existingPlanData =
      existingRow?.plan_data && typeof existingRow.plan_data === 'object' ? existingRow.plan_data : {};
    const nextStatus = existingState.personalisationStatus === 'legacy_starter' ? 'legacy_starter' : 'onboarding_partial';
    return {
      upsertPayload: {
        user_id: userId,
        plan_data: {
          ...existingPlanData,
          id: existingPlanData.id || '',
          confirmed: false,
          personalisationStatus: nextStatus,
          onboardingPreferences,
          updatedAt: nowIso,
        },
        checklist_state: existingState.checklist,
        mission_steps: existingState.missionSteps,
        daily_slots: existingState.dailySlots,
        schedule_preference: body.schedulePref === 'EVENING' || body.schedulePref === 'MORNING'
          ? body.schedulePref
          : existingState.schedulePref,
        updated_at: nowIso,
      },
      personalisationStatus: nextStatus,
      confirmed: false,
      onboardingPreferences,
    };
  }

  const validationError = validateConfirmedPlanBody(body);
  if (validationError) {
    return { error: validationError, status: 400 };
  }

  const todayIst = getIstDateKey(nowIso);
  const storedSessionDates = buildStoredSessionDateMap(existingState.plan);
  const { plan, checklist, missionSteps, dailySlots, schedulePref, regenerate } = body;
  const nextDailySlots = dailySlots !== undefined ? sanitizeMarks(dailySlots) : existingState.dailySlots;
  const nextMissionSteps = missionSteps !== undefined ? sanitizeMarks(missionSteps) : existingState.missionSteps;

  const dailyFutureErr = validateFutureSessionMarks(nextDailySlots, existingState.dailySlots, storedSessionDates, todayIst);
  if (dailyFutureErr) return dailyFutureErr;

  const missionFutureErr = validateFutureSessionMarks(nextMissionSteps, existingState.missionSteps, storedSessionDates, todayIst);
  if (missionFutureErr) return missionFutureErr;

  const resolvedPref = schedulePref === 'EVENING' ? 'EVENING' : 'MORNING';
  const confirmedAt =
    existingState.confirmedAt ||
    (typeof plan.confirmedAt === 'string' && plan.confirmedAt ? plan.confirmedAt : nowIso);
  const onboardingPreferences =
    sanitizeOnboardingPreferences(body.onboardingPreferences || plan.onboardingPreferences) ||
    existingState.onboardingPreferences ||
    undefined;

  const source =
    plan.personalisationSource ||
    existingState.personalisationSource ||
    (onboardingPreferences ? 'onboarding' : 'direct_setup');

  // Preserve an existing confirmed week schedule silently when preferences did not change and caller did not explicitly request regeneration.
  const keepStoredWeek =
    existingState.confirmed &&
    !regenerate &&
    existingState.plan?.week &&
    plan.week?.monday &&
    existingState.plan.week.monday === plan.week.monday &&
    sameAnswers(existingState.plan.answers, plan.answers);

  const sanitizedWeek = keepStoredWeek
    ? existingState.plan.week
    : plan.week
      ? sanitizePlanBlocksForStorage(plan.week)
      : undefined;

  const storedPlan = {
    ...plan,
    ...(sanitizedWeek ? { week: sanitizedWeek } : {}),
    confirmed: true,
    confirmedAt,
    updatedAt: nowIso,
    personalisationSource: source,
    ...(onboardingPreferences ? { onboardingPreferences } : {}),
  };

  return {
    upsertPayload: {
      user_id: userId,
      plan_data: storedPlan,
      checklist_state: checklist !== undefined ? sanitizeMarks(checklist) : existingState.checklist,
      mission_steps: nextMissionSteps,
      daily_slots: nextDailySlots,
      schedule_preference: resolvedPref,
      updated_at: nowIso,
    },
    personalisationStatus: 'confirmed',
    confirmed: true,
    confirmedAt,
    onboardingPreferences: onboardingPreferences || null,
    plan: storedPlan,
  };
}

module.exports = {
  getIstDateKey,
  extractDateKeyFromSlotKey,
  validateFutureSessionMarks,
  sanitizeOnboardingPreferences,
  classifyStudyPlanRow,
  buildUpsertStudyPlanPayload,
};
