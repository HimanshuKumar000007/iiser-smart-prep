import { LESSONS_DATA, type LessonItem } from '../../data/lessons';
import type { libraryData } from './lessonLibrary';

type Library = ReturnType<typeof libraryData>;
type Subject = LessonItem['subject'];
export const campuses = ['IISER Pune', 'IISER Kolkata', 'IISER Mohali', 'IISER Bhopal',
  'IISER Thiruvananthapuram', 'IISER Tirupati', 'IISER Berhampur', 'IISc Bangalore'];
export const streams = { PCMB: 'PCMB', PCM: 'PCM', PCB: 'PCB', DROPPER: 'Drop year', CLASS_11: 'Class 11' };
export const stages = {
  STARTING: { name: 'Build foundations', detail: 'Read a chapter, work through its examples and recall the main ideas without notes.' },
  MIDWAY: { name: 'Practise by topic', detail: 'Alternate chapter quizzes with past questions. Revisit the steps you missed before moving on.' },
  REVISION: { name: 'Revise & test', detail: 'Work under timed conditions. Review skipped questions and retry mistakes without the solution.' },
};
export const ranks = ['Top 100 AIR', 'Top 500 AIR', 'Top 2000 AIR'];
export type Profile = {
  targetInstitute: string; targetYear: string; stream: keyof typeof streams;
  currentStage: keyof typeof stages; strongSubject: Subject | ''; weakSubject: Subject | '';
  weakTopicHurdle: string; dailyHours: number; targetAir: string;
};
export const starter: Profile = {
  targetInstitute: '', targetYear: '2027', stream: 'PCMB', currentStage: 'STARTING',
  weakSubject: '', strongSubject: '', weakTopicHurdle: '', dailyHours: 3, targetAir: '',
};
export type Period = 'MORNING' | 'EVENING';
type Marks = Record<string, boolean>;
type Kind = 'Lesson' | 'Quiz' | 'Revision' | 'Past papers' | 'Mock test' | 'Analysis';
type Block = { kind: Kind; chapter?: string; minutes: number };
type Goal = { id: string; task: string };
type Plan = {
  id: string; createdAt: string; answers: Profile;
  week?: { monday: string; days: Block[][] };
  weeklyChecklist?: Goal[];
};
export type Snapshot = {
  plan: Plan;
  schedulePref: Period;
  checklist: Marks;
  dailySlots: Marks;
  missionSteps: Marks;
};

export function emptyPlan(): Snapshot {
  return { plan: { id: '', createdAt: '', answers: starter }, checklist: {}, dailySlots: {}, missionSteps: {}, schedulePref: 'MORNING' };
}

const subjects: Subject[] = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
const catalogue = new Map(LESSONS_DATA.map(ch => [ch.id, ch]));
// Match the original onboarding topics to chapters, including the old free-text choices.
const legacyTopics: Record<Subject, string[]> = {
  Physics: ['phy_rotation', 'phy_motion_straight', 'phy_em_induction', 'phy_wave_optics', 'phy_thermo'],
  Chemistry: ['chem_org_basics', 'chem_eq', 'chem_coord', 'chem_electrochemistry', 'chem_thermo'],
  Mathematics: ['math_integ_basics', 'math_vec', 'math_prob', 'math_matrices', 'math_straight_lines'],
  Biology: ['bio_genetics', 'bio_plant_physio', 'bio_ecology', 'bio_human_physio', 'bio_biotech'],
};
const topicPrefix: Record<Subject, string[]> = {
  Physics: ['Rotational', 'Calculus', 'Electromagnetism', 'Wave Optics', 'Thermodynamics'],
  Chemistry: ['Organic Reaction', 'Ionic', 'Coordination', 'Electrochemistry', 'Thermodynamics'],
  Mathematics: ['Calculus', 'Vectors', 'Probability', 'Matrices', 'Conic'],
  Biology: ['Genetics', 'Photosynthesis', 'Ecology', 'Human Physiology', 'Biotechnology'],
};

function normalise(a: Profile): Profile {
  if (!a || typeof a !== 'object' || ![3, 5, 8].includes(a.dailyHours)) throw new Error('Missing plan settings');
  const focus = a.weakSubject && subjects.includes(a.weakSubject) ? a.weakSubject : '';
  const topic = typeof a.weakTopicHurdle === 'string' ? a.weakTopicHurdle : '';
  const match = focus && legacyTopics[focus][topicPrefix[focus].findIndex(prefix => topic.startsWith(prefix))];
  return {
    targetInstitute: campuses.includes(a.targetInstitute) ? a.targetInstitute : '',
    targetYear: /^20\d{2}$/.test(a.targetYear) ? String(a.targetYear) : starter.targetYear,
    stream: Object.hasOwn(streams, a.stream) ? a.stream : starter.stream,
    currentStage: Object.hasOwn(stages, a.currentStage) ? a.currentStage : starter.currentStage,
    strongSubject: a.strongSubject && subjects.includes(a.strongSubject) && a.strongSubject !== focus ? a.strongSubject : '',
    weakSubject: focus, weakTopicHurdle: catalogue.get(topic)?.subject === focus ? topic : match || '',
    dailyHours: a.dailyHours, targetAir: ranks.includes(a.targetAir) ? a.targetAir : '',
  };
}

// Local calendar dates, independent of UTC offset and daylight saving changes.
export const dateKey = (d: Date) => [d.getFullYear(), two(d.getMonth() + 1), two(d.getDate())].join('-');
const two = (n: number) => String(n).padStart(2, '0');
export function datesFor(now: Date) {
  const first = now.getDate() - (now.getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => new Date(now.getFullYear(), now.getMonth(), first + i, 12));
}
export function duration(n: number) {
  return [n >= 60 && Math.floor(n / 60) + 'h', n % 60 && (n % 60) + 'm'].filter(Boolean).join(' ') || '0m';
}
export function clock(minutes: number) {
  const hour = Math.floor(minutes / 60);
  return (hour % 12 || 12) + ':' + two(minutes % 60) + (hour >= 12 ? ' pm' : ' am');
}
const defaultGoals: Goal[] = [
  { id: 'quiz', task: 'Finish a chapter quiz' },
  { id: 'paper', task: 'Practise a past IAT paper' },
  { id: 'mock', task: 'Take a full mock test' },
  { id: 'review', task: 'Retry missed questions' },
];
export function goalsFor(plan: Plan) {
  const items = plan.weeklyChecklist;
  return Array.isArray(items) && items.length && items.every(i => typeof i?.id === 'string' && typeof i.task === 'string')
    ? items : defaultGoals;
}
export function readPlan(response: Snapshot & { success: boolean; exists: boolean; updatedAt?: string; notice?: string }) {
  if (!response?.success || response.notice) throw new Error('Study plan unavailable');
  if (response.exists === false) return emptyPlan();
  const { plan, updatedAt } = response;
  if (!plan?.id || typeof plan.id !== 'string') throw new Error('Invalid study plan');
  const answers = normalise(plan.answers);
  const validMarks = (m: Marks) => Object.fromEntries(Object.entries(m || {}).filter(([, value]) => value === true));
  const snapshot: Snapshot = {
    plan: { ...plan, answers }, checklist: validMarks(response.checklist), dailySlots: validMarks(response.dailySlots),
    missionSteps: validMarks(response.missionSteps), schedulePref: response.schedulePref === 'EVENING' ? 'EVENING' : 'MORNING',
  };
  // Legacy goal keys were undated. Anchor once to the last saved week.
  if (updatedAt && Number.isFinite(Date.parse(updatedAt))) {
    const week = dateKey(datesFor(new Date(updatedAt))[0]);
    if (week !== dateKey(datesFor(new Date())[0])) delete snapshot.plan.weeklyChecklist;
    for (const { id } of goalsFor(plan)) {
      if (snapshot.checklist[id]) {
        snapshot.checklist[week + ':' + id] = true;
        delete snapshot.checklist[id];
      }
    }
  }
  return snapshot;
}

const blockLengths: Record<number, number[]> = { 3: [60, 60, 60], 5: [90, 75, 75, 60], 8: [120, 105, 90, 90, 75] };
const otherRoutes = {
  'Past papers': { title: 'IAT previous year questions', route: 'pyqs', action: 'Practise questions' },
  'Mock test': { title: 'Full-length IAT mock', route: 'mock_tests', action: 'Choose a mock' },
  Analysis: { title: 'Review your mock results', route: 'analytics', action: 'View performance' },
};
function validWeek(days: Block[][], hours: number) {
  return Array.isArray(days) && days.length === 7 && days.every(day => Array.isArray(day) && day.length > 0 &&
    day.every(b => Number.isInteger(b?.minutes) && b.minutes > 0 &&
      (b.chapter ? catalogue.has(b.chapter) && ['Lesson', 'Quiz', 'Revision'].includes(b.kind) : Object.hasOwn(otherRoutes, b.kind))) &&
    day.reduce((n, b) => n + b.minutes, 0) === hours * 60);
}

export function planStartKey(plan: Pick<Plan, 'createdAt'>, accountStartedAt?: string | null, today = new Date()) {
  const todayKey = dateKey(today);
  for (const raw of [plan.createdAt, accountStartedAt]) {
    if (!raw) continue;
    const ms = Date.parse(raw);
    if (Number.isFinite(ms)) {
      const key = dateKey(new Date(ms));
      return key > todayKey ? todayKey : key;
    }
  }
  return todayKey;
}

export function buildWeek(plan: Plan, monday: string, library: Library): Block[][] {
  const { dailyHours, weakSubject, weakTopicHurdle, strongSubject, currentStage, stream } = plan.answers;
  if (plan.week?.monday === monday && validWeek(plan.week.days, dailyHours)) return plan.week.days;
  // Starter plans without saved preferences use stable syllabus order so transient loads never reshuffle sessions.
  const seededStarter = !plan.id;
  const queue = seededStarter
    ? [...library.entries.filter(e => !e.done), ...library.entries]
    : [...library.reviews.filter(r => r.due).map(r => r.entry), ...library.recent.filter(e => !e.done),
      ...library.recommendations.map(r => r.entry), ...library.entries.filter(e => !e.done), ...library.entries];
  const picks = new Map(subjects.map(subject => {
    const ids = queue.filter(e => e.subject === subject && !e.locked).map(e => e.id);
    if (weakTopicHurdle && ids.includes(weakTopicHurdle)) ids.unshift(weakTopicHurdle);
    return [subject, [...new Set(ids)]];
  }));
  const first = weakSubject || (stream === 'PCM' ? 'Biology' : stream === 'PCB' ? 'Mathematics' : queue.find(e => !e.locked)?.subject) || 'Physics';
  const rotation = [first, ...subjects.filter(s => s !== first && s !== strongSubject)];
  if (strongSubject && first !== strongSubject) rotation.push(strongSubject);
  const lengths = blockLengths[dailyHours];
  // Rotate all four subjects across the shorter days. Keep a lesson and its quiz on separate days.
  const order = [[0, 1, 2, 3], [3, 0, 1, 2], [0, 2, 3, 1], [1, 3, 0, 2], [0, 1, 2, 3], [2, 0, 3, 1]];
  const draws = new Map<Subject, number>();
  return Array.from({ length: 7 }, (_, day) => {
    if (day === 6) {
      const sunday: Block[] = [{ kind: 'Mock test', minutes: 180 }];
      if (dailyHours > 3) sunday.push({ kind: 'Analysis', minutes: 60 }, { kind: 'Past papers', minutes: 60 });
      if (dailyHours === 8) sunday.push({ kind: 'Revision', chapter: picks.get(first)![0], minutes: 90 }, { kind: 'Past papers', minutes: 90 });
      return sunday;
    }
    return lengths.map((minutes, i): Block => {
      if (i === lengths.length - 1 && (day % 2 === 1 || dailyHours === 8)) return { kind: 'Past papers', minutes };
      const subject = rotation[order[day][i]];
      const ids = picks.get(subject)!;
      const n = draws.get(subject) || 0;
      draws.set(subject, n + 1);
      const chapter = ids[Math.floor(n / 2) % ids.length];
      const kind = n % 2 === 1 ? 'Quiz' :
        currentStage === 'REVISION' || library.reviews.some(r => r.due && r.entry.id === chapter) ? 'Revision' : 'Lesson';
      return { chapter, kind, minutes };
    });
  });
}

export function sessionsFor(blocks: Block[], date: Date, pref: Period, library: Library, marks: Marks, minStartMinutes?: number) {
  const total = blocks.reduce((m, block) => m + block.minutes, 0);
  const span = total + Math.max(0, blocks.length - 1) * 15;
  const baseStart = pref === 'MORNING' ? 7 * 60 : 22 * 60 - span;
  const latestFit = Math.max(baseStart, 23 * 60 + 30 - span);
  let start = minStartMinutes != null && pref === 'MORNING'
    ? Math.max(baseStart, Math.min(minStartMinutes, latestFit))
    : baseStart;
  return blocks.map(({ chapter, kind, minutes }) => {
    const entry = library.entries.find(e => e.id === chapter);
    const destination = entry ? {
      title: entry.title, route: entry.locked ? 'subscription:smart_lessons' : '/smart-lessons/' + entry.id + (kind === 'Quiz' ? '::quiz' : ''),
      action: entry.locked ? 'View Pro Pass' : kind === 'Quiz' ? 'Start quiz' : kind === 'Revision' ? 'Revise chapter' : entry.read ? 'Continue lesson' : 'Start lesson',
    } : otherRoutes[kind as keyof typeof otherRoutes];
    const key = [dateKey(date), kind, chapter, minutes].join(':');
    const time = clock(start);
    start += minutes + 15;
    return { ...destination, chapter, subject: entry?.subject, locked: entry?.locked, kind, key, minutes, time, done: !!marks[key] };
  });
}

export function scheduleWeek(
  snapshot: Snapshot,
  dates: Date[],
  library: Library,
  startKey: string,
  now = new Date(),
  anchorIso?: string,
) {
  const monday = dateKey(dates[0]);
  const days = buildWeek(snapshot.plan, monday, library);
  const todayKey = dateKey(now);
  const rawAnchor = anchorIso || snapshot.plan.createdAt;
  const parsedAnchor = rawAnchor ? new Date(rawAnchor) : null;
  const anchorDate = parsedAnchor && !Number.isNaN(parsedAnchor.getTime()) ? parsedAnchor : now;
  const anchorOnToday = dateKey(anchorDate) === todayKey;
  const anchorMinutes = anchorOnToday ? anchorDate.getHours() * 60 + anchorDate.getMinutes() : 7 * 60;
  const week = days.map((blocks, i) => {
    const key = dateKey(dates[i]);
    if (key < startKey) return [] as Session[];
    const hasDone = blocks.some(b => snapshot.dailySlots[[key, b.kind, b.chapter, b.minutes].join(':')]);
    const minStart = key === todayKey && snapshot.schedulePref === 'MORNING' && !hasDone && anchorOnToday && anchorMinutes >= 7 * 60
      ? Math.ceil((anchorMinutes + 15) / 30) * 30
      : undefined;
    return sessionsFor(blocks, dates[i], snapshot.schedulePref, library, snapshot.dailySlots, minStart);
  });
  return { week, days };
}
export type Session = ReturnType<typeof sessionsFor>[number];
