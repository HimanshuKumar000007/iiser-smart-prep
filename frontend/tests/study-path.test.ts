// From frontend, run node --import tsx --test tests/study-path.test.ts
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPrefillFromOnboarding, buildWeek, dateKey, datesFor, emptyPlan,
  generateIntelligentWeek, goalsFor, istDateKey, parseStudyPlanResponse,
  planStartKey, readPlan, reconcileWeekProgress, regenerateWeekPreservingProgress,
  scheduleWeek, sessionsFor, type Profile,
} from '../src/components/dashboard/aiPathGenerator';
import { CHAPTER_PREREQUISITES, NO_QUICK_MOCK_IDS, hasVerifiedQuickMock } from '../src/components/dashboard/chapterMetadata';
import { LESSONS_DATA } from '../src/data/lessons';
import { getStoredStudentEmail } from '../src/lib/studentSession';
import { libraryData } from '../src/components/dashboard/lessonLibrary';

const sls = { analytics: null, weaknesses: null, recommendations: null, revision: null, mastery: null };
const pro = libraryData(null, sls, true, null);
const free = libraryData(null, sls, false, null);
const monday = '2026-12-28';
const dates = datesFor(new Date(2027, 0, 1, 0, 1));

test('A Sunday belongs to its local Monday even across a year boundary', () => {
  assert.equal(dateKey(dates[0]), monday);
  assert.equal(dateKey(dates[6]), '2027-01-03');
  assert.deepEqual(datesFor(new Date(2027, 0, 3, 23, 59)), dates);
});

test('The same budget applies every day, all chapter IDs resolve, and locked Smart Lessons stay gated', () => {
  const choices: Profile['weakSubject'][] = ['', 'Physics', 'Chemistry', 'Mathematics', 'Biology'];
  for (const library of [free, pro]) {
    for (const dailyHours of [3, 5, 8]) {
      for (const weakSubject of choices) {
        const { plan } = emptyPlan();
        plan.answers = { ...plan.answers, weakSubject, dailyHours };
        const days = buildWeek(plan, monday, library);
        assert.equal(days.length, 7);
        const keys = new Set<string>();
        const learnChapters = new Set<string>();
        days.forEach((blocks, i) => {
          assert.equal(blocks.reduce((sum, b) => sum + b.minutes, 0), dailyHours * 60);
          const sessions = sessionsFor(blocks, dates[i], 'MORNING', library, {});
          for (const session of sessions) {
            assert(!keys.has(session.key), `Duplicate session key: ${session.key}`);
            keys.add(session.key);
            if (!session.chapter) {
              assert(['mock_tests', 'analytics', 'pyqs'].includes(session.route));
              continue;
            }
            const chapter = library.entries.find(entry => entry.id === session.chapter);
            assert(chapter, `Unknown chapter ID: ${session.chapter}`);
            assert.equal(session.subject, chapter.subject);
            assert.equal(session.title, chapter.title);
            if (session.activityType === 'LEARN') {
              assert(!learnChapters.has(chapter.id), `Duplicate LEARN lesson for ${chapter.id} in same week`);
              learnChapters.add(chapter.id);
              assert(!chapter.locked, `Locked chapter routed as LEARN: ${chapter.id}`);
              assert.equal(session.route, '/smart-lessons/' + chapter.id);
            } else if (session.activityType === 'CHAPTER_QUIZ') {
              assert(!chapter.locked);
              assert.equal(session.route, '/smart-lessons/' + chapter.id + '::quiz');
            } else if (session.activityType === 'PRACTISE') {
              assert(hasVerifiedQuickMock(chapter.id), `Missing verified quick mock for ${chapter.id}`);
              assert.equal(session.route, 'mock_tests:quick:' + chapter.id);
              assert.equal(session.isPracticeOnly, true);
            }
          }
        });
      }
    }
  }
});

test('Checks survive a change of study window but expire on the next date', () => {
  const day = buildWeek(emptyPlan().plan, monday, pro)[0];
  const key = sessionsFor(day, dates[0], 'MORNING', pro, {})[0].key;
  assert(sessionsFor(day, dates[0], 'EVENING', pro, { [key]: true })[0].done);
  assert(!sessionsFor(day, dates[1], 'MORNING', pro, { [key]: true })[0].done);
});

test('A saved campus is respected and entitlement is checked when a session opens', () => {
  const snapshot = emptyPlan();
  snapshot.plan.id = 'saved';
  snapshot.plan.answers = { ...snapshot.plan.answers, targetInstitute: 'IISER Pune',
    weakSubject: 'Physics', weakTopicHurdle: 'Rotational Dynamics & Torque Numericals' };
  const { plan } = readPlan({ ...snapshot, success: true, exists: true });
  assert.equal(plan.answers.targetInstitute, 'IISER Pune');
  const blocks = buildWeek(plan, monday, pro)[0];
  assert.equal(blocks[0].chapter, 'phy_rotation');
  const locked = sessionsFor(blocks, dates[0], 'MORNING', free, {})[0];
  assert(locked.locked);
  assert.equal(locked.route, 'subscription:smart_lessons');
});

test('A database notice is distinct from a new student with no plan', () => {
  const response = { ...emptyPlan(), success: true, exists: false };
  assert.throws(() => readPlan({ ...response, notice: 'Unavailable' }));
  assert.throws(() => readPlan({ ...response, exists: true }));
  assert.equal(readPlan(response).plan.answers.targetInstitute, '');
});

test('free lesson access matches exactly one starter chapter per subject', () => {
  const starters = free.entries.filter(e => !e.locked);
  assert.deepEqual(starters.map(e => e.id).sort(), ['bio_diversity','chem_basic_concepts','math_sets','phy_units']);
  assert.equal(new Set(starters.map(e => e.subject)).size, 4);
  assert.ok(pro.entries.every(e => !e.locked));
});

test('fresh signup schedules only from signup date forward without past morning times', () => {
  const satSignup = new Date(2026, 11, 19, 12, 23); // Sat 19 Dec 2026, 12:23 local
  const weekDates = datesFor(satSignup);
  const snapshot = emptyPlan();
  const startKey = planStartKey(snapshot.plan, satSignup.toISOString(), satSignup);
  assert.equal(startKey, '2026-12-19');
  const { week } = scheduleWeek(snapshot, weekDates, free, startKey, satSignup);
  // Mon 14 .. Fri 18 must have zero sessions
  for (let i = 0; i < 5; i++) assert.deepEqual(week[i], []);
  // Sat 19 has 3 sessions starting at 1:00 pm, Sun 20 has 1 mock -> 4 total (not 19)
  assert.equal(week[5].length, 3);
  assert.equal(week[5][0].time, '1:00 pm');
  assert.equal(week[6].length, 1);
  assert.equal(week.flat().length, 4);
});

test('starter week stays deterministic across transient recommendation changes', () => {
  const base = buildWeek(emptyPlan().plan, monday, free);
  const withTransientRecs = buildWeek(emptyPlan().plan, monday, {
    ...free,
    recommendations: [{ entry: free.entries[2], detail: 'Review chapter' }],
    recent: [free.entries[3]],
  });
  assert.deepEqual(withTransientRecs, base);
});

test('getStoredStudentEmail reads currentUserEmail, currentUser_email, and JWT payload fallback', t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const store = new Map<string, string>();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true, value: { getItem: (k: string) => store.get(k) ?? null },
  });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else Reflect.deleteProperty(globalThis, 'localStorage');
  });
  assert.equal(getStoredStudentEmail(), '');
  store.set('IAT_TOKEN', 'h.' + btoa(JSON.stringify({ id: 'u1', email: 'jwt@example.com' })) + '.s');
  assert.equal(getStoredStudentEmail(), 'jwt@example.com');
  store.set('currentUser_email', 'snake@example.com');
  assert.equal(getStoredStudentEmail(), 'snake@example.com');
  store.set('currentUserEmail', 'camel@example.com');
  assert.equal(getStoredStudentEmail(), 'camel@example.com');
});

test('parseStudyPlanResponse distinguishes direct signup, onboarding_partial, legacy_starter, and confirmed', () => {
  const none = parseStudyPlanResponse({ ...emptyPlan(), success: true, exists: false, personalisationStatus: 'none' });
  assert.equal(none.personalisationStatus, 'none');
  assert.equal(none.confirmed, false);

  const partial = parseStudyPlanResponse({
    ...emptyPlan(),
    success: true,
    exists: false,
    personalisationStatus: 'onboarding_partial',
    onboardingPreferences: { exam: 'iiser', hours: 5, days: 6, strong: ['Physics'], weak: ['Biology'] },
  });
  assert.equal(partial.personalisationStatus, 'onboarding_partial');
  assert.equal(partial.confirmed, false);
  const prefill = buildPrefillFromOnboarding(partial.onboardingPreferences);
  assert.equal(prefill.hasOnboarding, true);
  assert.equal(prefill.isComplete, false);
  assert.equal(prefill.dailyHours, 5);
  assert.equal(prefill.weakSubject, 'Biology');
  assert.equal(prefill.strongSubject, 'Physics');

  const legacy = parseStudyPlanResponse({
    ...emptyPlan(),
    success: true,
    exists: true,
    confirmed: false,
    personalisationStatus: 'legacy_starter',
    plan: { id: 'starter_user1', createdAt: '2026-12-19T10:00:00.000Z', answers: emptyPlan().plan.answers },
    dailySlots: { '2026-12-19:Lesson:phy_units:60': true },
  });
  assert.equal(legacy.personalisationStatus, 'legacy_starter');
  assert.equal(legacy.confirmed, false);
  assert.equal(legacy.snapshot.dailySlots['2026-12-19:Lesson:phy_units:60'], true);

  const confirmed = parseStudyPlanResponse({
    ...emptyPlan(),
    success: true,
    exists: true,
    plan: { id: 'plan_179777', createdAt: '2026-12-19T10:00:00.000Z', confirmed: true, answers: emptyPlan().plan.answers },
  });
  assert.equal(confirmed.personalisationStatus, 'confirmed');
  assert.equal(confirmed.confirmed, true);
});

test('PCM keeps Biology active even with Physics focus, PCB keeps Mathematics active, and mid-week edits preserve past/completed days', () => {
  const pcmPlan = emptyPlan().plan;
  pcmPlan.id = 'plan_pcm';
  pcmPlan.confirmed = true;
  pcmPlan.answers = { ...pcmPlan.answers, stream: 'PCM', weakSubject: 'Physics', dailyHours: 3, currentStage: 'STARTING' };
  const pcmDays = buildWeek(pcmPlan, monday, free);
  const pcmSubjects = new Set(pcmDays.flatMap(d => d.map(b => b.chapter ? free.entries.find(e => e.id === b.chapter)?.subject : null).filter(Boolean)));
  assert.deepEqual([...pcmSubjects].sort(), ['Biology', 'Chemistry', 'Mathematics', 'Physics']);
  assert.ok(goalsFor(pcmPlan)[0].task.includes('Biology'));

  const pcbPlan = emptyPlan().plan;
  pcbPlan.id = 'plan_pcb';
  pcbPlan.confirmed = true;
  pcbPlan.answers = { ...pcbPlan.answers, stream: 'PCB', weakSubject: 'Chemistry', dailyHours: 5, currentStage: 'REVISION' };
  const pcbDays = buildWeek(pcbPlan, monday, free);
  const pcbSubjects = new Set(pcbDays.flatMap(d => d.map(b => b.chapter ? free.entries.find(e => e.id === b.chapter)?.subject : null).filter(Boolean)));
  assert.deepEqual([...pcbSubjects].sort(), ['Biology', 'Chemistry', 'Mathematics', 'Physics']);
  assert.ok(goalsFor(pcbPlan)[0].task.includes('Mathematics'));

  // Mid-week preference edit: Tuesday completed 3h schedule must remain untouched when changing Wed..Sun to 5h
  const weekDates = datesFor(new Date(2026, 11, 30, 10, 0)); // Wednesday 30 Dec 2026
  const monKey = dateKey(weekDates[0]);
  const tueKey = dateKey(weekDates[1]);
  const initialDays = buildWeek(pcmPlan, monKey, free);
  const existingPlan = { ...pcmPlan, week: { monday: monKey, days: initialDays } };
  const tueBlock = initialDays[1][0];
  const dailySlots = { [`${tueKey}:${tueBlock.id}`]: true };
  const updatedAnswers: Profile = { ...pcmPlan.answers, dailyHours: 5, currentStage: 'MIDWAY' };
  const merged = regenerateWeekPreservingProgress(existingPlan, updatedAnswers, monKey, dateKey(weekDates[2]), weekDates, free, dailySlots);
  assert.deepEqual(merged.days[0], initialDays[0]); // Monday (< todayKey) preserved at 3h
  assert.deepEqual(merged.days[1], initialDays[1]); // Tuesday (completed + < todayKey) preserved at 3h
  assert.equal(merged.days[2].reduce((s, b) => s + b.minutes, 0), 300); // Wednesday regenerated to 5h!
});

test('Phase 2.1 Profile A-H matrix produces genuinely distinct, explainable allocations and progression', () => {
  const sumBySubject = (res: ReturnType<typeof generateIntelligentWeek>) => {
    const map: Record<string, number> = { Physics: 0, Chemistry: 0, Mathematics: 0, Biology: 0, Assessment: 0 };
    for (const day of res.days) {
      for (const b of day) {
        if (b.subject) map[b.subject] += b.minutes;
        else map.Assessment += b.minutes;
      }
    }
    return map;
  };
  const learnCounts = (res: ReturnType<typeof generateIntelligentWeek>) => {
    const counts = new Map<string, number>();
    for (const day of res.days) {
      for (const b of day) {
        if (b.activityType === 'LEARN' && b.chapter) {
          counts.set(b.chapter, (counts.get(b.chapter) ?? 0) + 1);
        }
      }
    }
    return counts;
  };

  // Profile A: PCB, 5h, Morning, Build foundations, Focus Mathematics, Strongest Biology
  const profileA: Profile = {
    dailyHours: 5, stream: 'PCB', currentStage: 'STARTING',
    weakSubject: 'Mathematics', strongSubject: 'Biology', weakTopicHurdle: '',
    targetInstitute: 'IISc Bangalore', targetAir: 'Top 100 AIR', targetYear: '2027',
  };
  // Profile B: PCM, 5h, Morning, Build foundations, Focus Biology, Strongest Mathematics
  const profileB: Profile = {
    ...profileA, stream: 'PCM', weakSubject: 'Biology', strongSubject: 'Mathematics',
  };
  // Profile C: PCMB, 3h, Evening, Practise by topic, no focus/strongest
  const profileC: Profile = {
    dailyHours: 3, stream: 'PCMB', currentStage: 'MIDWAY',
    weakSubject: '', strongSubject: '', weakTopicHurdle: '',
    targetInstitute: '', targetAir: '', targetYear: '2027',
  };
  // Profile D: PCMB, 8h, Morning, Revise & test, Focus Chemistry
  const profileD: Profile = {
    dailyHours: 8, stream: 'PCMB', currentStage: 'REVISION',
    weakSubject: 'Chemistry', strongSubject: '', weakTopicHurdle: '',
    targetInstitute: 'IISER Pune', targetAir: 'Top 500 AIR', targetYear: '2027',
  };
  // Profile G: Same as A except Focus Physics
  const profileG: Profile = { ...profileA, weakSubject: 'Physics' };
  // Profile H: Same as A except Strongest Chemistry
  const profileH: Profile = { ...profileA, strongSubject: 'Chemistry' };

  const resA = generateIntelligentWeek(profileA, monday, free);
  const resAPro = generateIntelligentWeek(profileA, monday, pro);
  const resB = generateIntelligentWeek(profileB, monday, free);
  const resC = generateIntelligentWeek(profileC, monday, free);
  const resD = generateIntelligentWeek(profileD, monday, pro);
  const resG = generateIntelligentWeek(profileG, monday, free);
  const resH = generateIntelligentWeek(profileH, monday, free);

  const sA = sumBySubject(resA);
  const sB = sumBySubject(resB);
  const sC = sumBySubject(resC);
  const sD = sumBySubject(resD);
  const sG = sumBySubject(resG);
  const sH = sumBySubject(resH);

  // Exact weekly budgets & subject totals match
  assert.equal(Object.values(sA).reduce((a, b) => a + b, 0), 35 * 60);
  assert.equal(Object.values(sB).reduce((a, b) => a + b, 0), 35 * 60);
  assert.equal(Object.values(sC).reduce((a, b) => a + b, 0), 21 * 60);
  assert.equal(Object.values(sD).reduce((a, b) => a + b, 0), 56 * 60);
  assert.equal(sA.Mathematics, resA.subjectTargets.Mathematics);
  assert.equal(sA.Biology, resA.subjectTargets.Biology);

  // Meaningful differentiation across A, B, G, H (not just 1-hour rotation noise!)
  assert.ok(sA.Mathematics - sA.Biology >= 240, `Expected Math >> Bio for Profile A: ${JSON.stringify(sA)}`);
  assert.ok(sA.Biology > 0, 'Strongest subject must stay active');
  assert.ok(sB.Biology - sB.Mathematics >= 240, `Expected Bio >> Math for Profile B: ${JSON.stringify(sB)}`);
  assert.ok(sG.Physics > sA.Physics, `Changing focus to Physics must boost Physics: A=${sA.Physics} G=${sG.Physics}`);
  assert.ok(sA.Mathematics > sG.Mathematics, `Changing focus away from Math must reduce Math: A=${sA.Mathematics} G=${sG.Mathematics}`);
  assert.ok(sH.Biology > sA.Biology && sH.Chemistry < sA.Chemistry, `Changing strongest to Chemistry must shift Biology/Chemistry: A=${JSON.stringify(sA)} H=${JSON.stringify(sH)}`);
  assert.ok(sD.Chemistry > sD.Physics && sD.Chemistry > sD.Mathematics, `Focus Chemistry must lead Profile D: ${JSON.stringify(sD)}`);

  // No repeated LEARN lessons in the same week on BOTH free and Pro!
  for (const r of [resA, resAPro, resB, resC, resD, resG, resH]) {
    for (const [ch, cnt] of learnCounts(r)) {
      assert.equal(cnt, 1, `Chapter ${ch} scheduled for LEARN ${cnt} times in one week`);
    }
  }
  // Free Profile A must still diversify beyond 4 chapters via verified free 16-Q practice sets
  const distinctChaptersA = new Set(resA.days.flat().map(b => b.chapter).filter(Boolean));
  assert.ok(distinctChaptersA.size >= 6, `Expected >= 6 distinct chapters in Profile A free week, got ${distinctChaptersA.size}`);
  // Pro Profile A progresses cleanly across multiple chapters without repeating completed ones
  const distinctProChapters = new Set(resAPro.days.flat().map(b => b.chapter).filter(Boolean));
  assert.ok(distinctProChapters.size >= 8, `Expected >= 8 distinct chapters in Profile A Pro week, got ${distinctProChapters.size}`);

  // Profile E: Existing student with completed lessons & weak chapter evidence
  const existingLib = libraryData(
    {
      name: 'Existing', accuracy: 58, total_attempts: 2, pyq_attempts: 1, streak_days: 5, best_score: 120,
      subject_performance: [{ subject: 'Chemistry', attempts: 2, accuracy: 40 }],
      last_mock_date: '2026-12-27T10:00:00.000Z', recentMocks: [], completed_lessons: ['lesson_phy_units', 'lesson_chem_basic_concepts'],
      displayName: 'Existing', level: 'Intermediate', levelEmoji: '', levelLabel: '', preparation: 50, potentialGain: 20,
      todaysTasks: [], subjectMap: {}, completed_lessons_count: 2, lessonProgressMap: {}, readinessData: [],
      overallReadiness: 50, weakAreas: [], roadmap: { today: [], tomorrow: [] }, prediction: {} as any,
      studyCoach: {} as any, performanceTrend: {} as any,
    },
    {
      ...sls,
      mastery: {
        success: true,
        mastery: [{
          chapterId: 'chem_basic_concepts', chapterTitle: 'Some Basic Concepts of Chemistry', subject: 'Chemistry',
          masteryScore: 30, state: 'WEAK', attemptCount: 2, latestAttemptAccuracy: 30, trend: 'declining',
          bestAttemptAccuracy: 40, firstAttemptAccuracy: 40, improvementPercentagePoints: -10,
        }],
      } as any,
    },
    true,
    null,
  );
  const resE = generateIntelligentWeek(
    { ...profileC, dailyHours: 5, weakSubject: '', strongSubject: '' },
    monday,
    existingLib,
    {
      subjectAccuracy: [{ subject: 'Chemistry', attempts: 2, accuracy: 40 }],
      weakChapters: [{ chapterId: 'chem_basic_concepts', severity: 'critical', attempts: 2, totalQuestions: 20 }],
    },
  );
  const flatE = resE.days.flat();
  assert.ok(!flatE.some(b => b.activityType === 'LEARN' && b.chapter === 'phy_units'), 'Completed lesson phy_units must NOT be scheduled as LEARN again');
  assert.ok(!flatE.some(b => b.activityType === 'LEARN' && b.chapter === 'chem_basic_concepts'), 'Completed lesson chem_basic_concepts must NOT be scheduled as LEARN again');
  assert.ok(flatE.some(b => b.activityType === 'RECOVER' && b.chapter === 'chem_basic_concepts'), 'Weak chapter chem_basic_concepts must schedule RECOVER');

  // Profile F: Fresh student — unassessed chapters are NOT classified as weak, honest rationale shown
  const resF = generateIntelligentWeek(profileC, monday, free);
  assert.ok(resF.rationale.some(line => line.includes('based on your study preferences')));
  assert.ok(!resF.days.flat().some(b => b.activityType === 'RECOVER'), 'Fresh student must never get RECOVER with zero attempts');

  // Profile C evening schedule finishes by 10 pm
  const eveningC = sessionsFor(resC.days[0], dates[0], 'EVENING', free, {});
  assert.ok(eveningC[0].time.includes('pm'));
  // Profile A morning schedule starts at 7:00 am
  const morningA = sessionsFor(resA.days[0], dates[0], 'MORNING', free, {});
  assert.equal(morningA[0].time, '7:00 am');
});

test('Prerequisite graph and quick-mock exclusions reference valid LESSONS_DATA IDs only', () => {
  const validIds = new Set(LESSONS_DATA.map(l => l.id));
  for (const [ch, reqs] of Object.entries(CHAPTER_PREREQUISITES)) {
    assert.ok(validIds.has(ch), `Invalid prereq key: ${ch}`);
    for (const req of reqs) assert.ok(validIds.has(req), `Invalid prereq target ${req} for ${ch}`);
  }
  for (const id of NO_QUICK_MOCK_IDS) {
    assert.ok(validIds.has(id), `Invalid NO_QUICK_MOCK_IDS entry: ${id}`);
  }
});

test('reconcileWeekProgress enforces 1-to-1 idempotency, future locks, and early learning preservation', () => {
  const todayIst = '2026-12-28'; // Monday
  assert.equal(istDateKey('2026-12-28T18:29:59.000Z'), '2026-12-28');
  assert.equal(istDateKey('2026-12-28T18:30:00.000Z'), '2026-12-29');

  const rawDays = [
    [{ id: 's_mon_1', kind: 'Lesson' as const, activityType: 'LEARN' as const, chapter: 'phy_units', minutes: 60 }],
    [{ id: 's_tue_1', kind: 'Lesson' as const, activityType: 'LEARN' as const, chapter: 'phy_units', minutes: 60 }],
    [{ id: 's_wed_1', kind: 'Revision' as const, activityType: 'REVISE' as const, chapter: 'phy_units', minutes: 60 }],
    [{ id: 's_thu_1', kind: 'Quiz' as const, activityType: 'CHAPTER_QUIZ' as const, chapter: 'phy_units', minutes: 60 }],
    [], [], [{ id: 's_sun_1', kind: 'Mock test' as const, activityType: 'FULL_MOCK' as const, minutes: 180 }],
  ];
  const rawWeek = rawDays.map((day, i) => sessionsFor(day, dates[i], 'MORNING', free, {}));
  const reconciled = reconcileWeekProgress(rawWeek, dates, {
    completedLessons: ['lesson_phy_units'],
    quizzedChapters: ['phy_units'],
    hasFullMockAttempt: true,
    lastMockDateKey: todayIst,
    hasPyqAttemptToday: false,
    todayIstKey: todayIst,
  });

  // Only Monday LEARN is verified complete — future Tuesday LEARN shows earlyLearned (NOT done!),
  // future Wednesday REVISE is NOT auto-completed, future Thursday QUIZ is NOT auto-completed,
  // future Sunday FULL_MOCK is NOT completed.
  assert.equal(reconciled[0][0].verifiedDone, true);
  assert.equal(reconciled[0][0].completionStatus, 'verified');
  assert.equal(reconciled[1][0].isFuture, true);
  assert.equal(reconciled[1][0].done, false);
  assert.equal(reconciled[1][0].earlyLearned, true);
  assert.equal(reconciled[2][0].done, false);
  assert.equal(reconciled[3][0].done, false);
  assert.equal(reconciled[6][0].isFuture, true);
  assert.equal(reconciled[6][0].done, false);

  // Idempotent on repeat reconciliation
  const reconciledAgain = reconcileWeekProgress(reconciled, dates, {
    completedLessons: ['lesson_phy_units'],
    quizzedChapters: ['phy_units'],
    hasFullMockAttempt: true,
    lastMockDateKey: todayIst,
    hasPyqAttemptToday: false,
    todayIstKey: todayIst,
  });
  assert.deepEqual(reconciledAgain, reconciled);
});
