// From frontend, run node --import tsx --test tests/study-path.test.ts
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildWeek, dateKey, datesFor, emptyPlan, planStartKey, readPlan, scheduleWeek, sessionsFor, type Profile,
} from '../src/components/dashboard/aiPathGenerator';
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

test('The same budget applies every day and each quiz follows its own chapter', () => {
  const choices: Profile['weakSubject'][] = ['', 'Physics', 'Chemistry', 'Mathematics', 'Biology'];
  for (const library of [free, pro]) {
    for (const dailyHours of [3, 5, 8]) {
      for (const weakSubject of choices) {
        const { plan } = emptyPlan();
        plan.answers = { ...plan.answers, weakSubject, dailyHours };
        const days = buildWeek(plan, monday, library);
        assert.equal(days.length, 7);
        const seen = new Set<string>();
        const keys = new Set<string>();
        days.forEach((blocks, i) => {
          assert.equal(blocks.reduce((sum, b) => sum + b.minutes, 0), dailyHours * 60);
          const sessions = sessionsFor(blocks, dates[i], 'MORNING', library, {});
          if (!i && weakSubject) assert.equal(sessions[0].subject, weakSubject);
          for (const session of sessions) {
            assert(!keys.has(session.key));
            keys.add(session.key);
            assert(!session.locked);
            if (!session.chapter) {
              assert(['mock_tests', 'analytics', 'pyqs'].includes(session.route));
              continue;
            }
            const chapter = library.entries.find(entry => entry.id === session.chapter);
            assert(chapter);
            assert.equal(session.subject, chapter.subject);
            assert.equal(session.title, chapter.title);
            const quiz = session.kind === 'Quiz';
            if (quiz) assert(seen.has(chapter.id));
            assert.equal(session.route, '/smart-lessons/' + chapter.id + (quiz ? '::quiz' : ''));
          }
          for (const session of sessions) if (session.chapter) seen.add(session.chapter);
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
