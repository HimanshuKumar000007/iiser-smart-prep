import { LESSONS_DATA, type LessonItem } from '../../data/lessons';
import type { libraryData } from './lessonLibrary';

type Library = ReturnType<typeof libraryData>;
type Subject = LessonItem['subject'];
export const campuses = [
  'IISER Pune',
  'IISER Kolkata',
  'IISER Mohali',
  'IISER Bhopal',
  'IISER Thiruvananthapuram',
  'IISER Tirupati',
  'IISER Berhampur',
  'IISc Bangalore',
];
export const academicBackgrounds = { PCMB: 'PCMB', PCM: 'PCM', PCB: 'PCB' } as const;
export const streams = { PCMB: 'PCMB', PCM: 'PCM', PCB: 'PCB', DROPPER: 'Drop year', CLASS_11: 'Class 11' };
export const stages = {
  STARTING: {
    name: 'Build foundations',
    detail: 'Read a chapter, work through its examples and recall the main ideas without notes.',
  },
  MIDWAY: {
    name: 'Practise by topic',
    detail: 'Alternate chapter quizzes with past questions. Revisit the steps you missed before moving on.',
  },
  REVISION: {
    name: 'Revise & test',
    detail: 'Work under timed conditions. Review skipped questions and retry mistakes without the solution.',
  },
};
export const ranks = ['Top 100 AIR', 'Top 500 AIR', 'Top 2000 AIR'];
export type Profile = {
  targetInstitute: string;
  targetYear: string;
  stream: keyof typeof streams;
  currentStage: keyof typeof stages;
  strongSubject: Subject | '';
  weakSubject: Subject | '';
  weakTopicHurdle: string;
  dailyHours: number;
  targetAir: string;
};
export const starter: Profile = {
  targetInstitute: '',
  targetYear: '2027',
  stream: 'PCMB',
  currentStage: 'STARTING',
  weakSubject: '',
  strongSubject: '',
  weakTopicHurdle: '',
  dailyHours: 3,
  targetAir: '',
};
export type Period = 'MORNING' | 'EVENING';
export type PersonalisationStatus = 'none' | 'onboarding_partial' | 'legacy_starter' | 'confirmed';
export type PersonalisationSource = 'direct_setup' | 'onboarding' | 'legacy_confirmed';
export type OnboardingPreferences = {
  exam?: 'iiser' | 'both' | 'nest';
  days?: number | null;
  hours?: number | null;
  strong?: Subject[];
  weak?: Subject[];
  stream?: keyof typeof streams;
  currentStage?: keyof typeof stages;
  schedulePref?: Period;
  completedAt?: string;
};
type Marks = Record<string, boolean>;
type Kind = 'Lesson' | 'Quiz' | 'Revision' | 'Past papers' | 'Mock test' | 'Analysis';
export type Block = { kind: Kind; chapter?: string; minutes: number };
type Goal = { id: string; task: string };
export type Plan = {
  id: string;
  createdAt: string;
  confirmed?: boolean;
  confirmedAt?: string;
  updatedAt?: string;
  personalisationSource?: PersonalisationSource;
  onboardingPreferences?: OnboardingPreferences;
  answers: Profile;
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
  return {
    plan: { id: '', createdAt: '', answers: starter },
    checklist: {},
    dailySlots: {},
    missionSteps: {},
    schedulePref: 'MORNING',
  };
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
    weakSubject: focus,
    weakTopicHurdle: catalogue.get(topic)?.subject === focus ? topic : match || '',
    dailyHours: a.dailyHours,
    targetAir: ranks.includes(a.targetAir) ? a.targetAir : '',
  };
}

export function snapOnboardingHours(hours?: number | null): 3 | 5 | 8 | null {
  if (typeof hours !== 'number' || !Number.isFinite(hours) || hours <= 0) return null;
  if (hours <= 3) return 3;
  if (hours <= 6) return 5;
  return 8;
}

export type OnboardingPrefill = {
  hasOnboarding: boolean;
  isComplete: boolean;
  dailyHours: 3 | 5 | 8 | null;
  schedulePref: Period | null;
  stream: Profile['stream'] | '';
  currentStage: Profile['currentStage'] | '';
  weakSubject: Subject | '';
  strongSubject: Subject | '';
  reusedSummary: Array<{ label: string; value: string }>;
};

export function buildPrefillFromOnboarding(obs?: OnboardingPreferences | null): OnboardingPrefill {
  if (!obs) {
    return {
      hasOnboarding: false,
      isComplete: false,
      dailyHours: null,
      schedulePref: null,
      stream: '',
      currentStage: '',
      weakSubject: '',
      strongSubject: '',
      reusedSummary: [],
    };
  }
  const dailyHours = snapOnboardingHours(obs.hours);
  const weakSubject = Array.isArray(obs.weak) ? obs.weak.find(s => subjects.includes(s)) ?? '' : '';
  const strongSubject = Array.isArray(obs.strong)
    ? obs.strong.find(s => subjects.includes(s) && s !== weakSubject) ?? ''
    : '';
  const stream = obs.stream && Object.hasOwn(streams, obs.stream) ? obs.stream : '';
  const currentStage = obs.currentStage && Object.hasOwn(stages, obs.currentStage) ? obs.currentStage : '';
  const schedulePref = obs.schedulePref === 'MORNING' || obs.schedulePref === 'EVENING' ? obs.schedulePref : null;

  const reusedSummary: Array<{ label: string; value: string }> = [];
  if (dailyHours) reusedSummary.push({ label: 'Daily study time', value: `${dailyHours} hours/day` });
  if (schedulePref) {
    reusedSummary.push({
      label: 'Study window',
      value: schedulePref === 'MORNING' ? 'Morning (from 7 am)' : 'Evening (finish by 10 pm)',
    });
  }
  if (stream) reusedSummary.push({ label: 'Academic background', value: streams[stream] });
  if (currentStage) reusedSummary.push({ label: 'Preparation stage', value: stages[currentStage].name });
  if (weakSubject) reusedSummary.push({ label: 'Focus subject', value: weakSubject });
  if (strongSubject) reusedSummary.push({ label: 'Strongest subject', value: strongSubject });

  const hasOnboarding = reusedSummary.length > 0;
  const isComplete = Boolean(dailyHours && stream && currentStage && schedulePref);
  return {
    hasOnboarding,
    isComplete,
    dailyHours,
    schedulePref,
    stream,
    currentStage,
    weakSubject,
    strongSubject,
    reusedSummary,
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

export function buildGoalsForPreferences(answers: Profile): Goal[] {
  const bridge =
    answers.stream === 'PCM'
      ? ' (include Biology)'
      : answers.stream === 'PCB'
        ? ' (include Mathematics)'
        : '';
  if (answers.currentStage === 'STARTING') {
    return [
      { id: 'quiz', task: `Complete a starter chapter quiz${bridge}` },
      { id: 'paper', task: 'Try 15 past IAT questions untimed' },
      { id: 'mock', task: 'Take your baseline full mock test' },
      { id: 'review', task: 'Review missed concepts without notes' },
    ];
  }
  if (answers.currentStage === 'REVISION') {
    return [
      { id: 'quiz', task: `Finish 2 timed chapter quizzes${bridge}` },
      { id: 'paper', task: 'Complete a timed previous IAT paper' },
      { id: 'mock', task: 'Take a 180-minute full mock & review' },
      { id: 'review', task: 'Clear your due revision queue' },
    ];
  }
  return [
    { id: 'quiz', task: `Finish a topic chapter quiz${bridge}` },
    { id: 'paper', task: 'Practise a past IAT paper' },
    { id: 'mock', task: 'Take a full mock test' },
    { id: 'review', task: 'Retry missed questions' },
  ];
}

export function goalsFor(plan: Plan) {
  const items = plan.weeklyChecklist;
  return Array.isArray(items) && items.length && items.every(i => typeof i?.id === 'string' && typeof i.task === 'string')
    ? items
    : plan.confirmed
      ? buildGoalsForPreferences(plan.answers)
      : defaultGoals;
}

export type StudyPlanResponse = Snapshot & {
  success: boolean;
  exists: boolean;
  personalisationStatus?: PersonalisationStatus;
  confirmed?: boolean;
  confirmedAt?: string;
  personalisationSource?: PersonalisationSource;
  onboardingPreferences?: OnboardingPreferences | null;
  updatedAt?: string;
  notice?: string;
};

export function readPlan(response: StudyPlanResponse) {
  if (!response?.success || response.notice) throw new Error('Study plan unavailable');
  if (response.exists === false) return emptyPlan();
  const { plan, updatedAt } = response;
  if (!plan?.id || typeof plan.id !== 'string') throw new Error('Invalid study plan');
  const answers = normalise(plan.answers);
  const validMarks = (m: Marks) => Object.fromEntries(Object.entries(m || {}).filter(([, value]) => value === true));
  const snapshot: Snapshot = {
    plan: { ...plan, answers },
    checklist: validMarks(response.checklist),
    dailySlots: validMarks(response.dailySlots),
    missionSteps: validMarks(response.missionSteps),
    schedulePref: response.schedulePref === 'EVENING' ? 'EVENING' : 'MORNING',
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

export type ParsedStudyPlanState = {
  personalisationStatus: PersonalisationStatus;
  confirmed: boolean;
  snapshot: Snapshot;
  onboardingPreferences: OnboardingPreferences | null;
};

export function parseStudyPlanResponse(response: StudyPlanResponse): ParsedStudyPlanState {
  const snapshot = readPlan(response);
  const onboardingPreferences = response.onboardingPreferences ?? snapshot.plan.onboardingPreferences ?? null;
  if (response.exists === false) {
    const status: PersonalisationStatus =
      response.personalisationStatus === 'onboarding_partial' || onboardingPreferences
        ? 'onboarding_partial'
        : 'none';
    return {
      personalisationStatus: status,
      confirmed: false,
      snapshot,
      onboardingPreferences,
    };
  }
  const isLegacyStarter =
    response.personalisationStatus === 'legacy_starter' ||
    (snapshot.plan.id.startsWith('starter_') && response.confirmed !== true && snapshot.plan.confirmed !== true);

  if (isLegacyStarter) {
    return {
      personalisationStatus: 'legacy_starter',
      confirmed: false,
      snapshot,
      onboardingPreferences,
    };
  }

  return {
    personalisationStatus: 'confirmed',
    confirmed: true,
    snapshot: {
      ...snapshot,
      plan: {
        ...snapshot.plan,
        confirmed: true,
        confirmedAt: snapshot.plan.confirmedAt || response.confirmedAt || response.updatedAt || snapshot.plan.createdAt,
      },
    },
    onboardingPreferences,
  };
}

const blockLengths: Record<number, number[]> = { 3: [60, 60, 60], 5: [90, 75, 75, 60], 8: [120, 105, 90, 90, 75] };
const otherRoutes = {
  'Past papers': { title: 'IAT previous year questions', route: 'pyqs', action: 'Practise questions' },
  'Mock test': { title: 'Full-length IAT mock', route: 'mock_tests', action: 'Choose a mock' },
  Analysis: { title: 'Review your mock results', route: 'analytics', action: 'View performance' },
};

function validDayBlocks(day: Block[], allowedMinutes: number[]) {
  return (
    Array.isArray(day) &&
    day.length > 0 &&
    day.every(
      b =>
        Number.isInteger(b?.minutes) &&
        b.minutes > 0 &&
        (b.chapter ? catalogue.has(b.chapter) && ['Lesson', 'Quiz', 'Revision'].includes(b.kind) : Object.hasOwn(otherRoutes, b.kind)),
    ) &&
    allowedMinutes.includes(day.reduce((n, b) => n + b.minutes, 0))
  );
}

function validWeek(days: Block[][], hours: number) {
  return (
    Array.isArray(days) &&
    days.length === 7 &&
    days.every(day => validDayBlocks(day, [hours * 60, 180, 300, 480]))
  );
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
  const seededStarter = !plan.id;
  const queue = seededStarter
    ? [...library.entries.filter(e => !e.done), ...library.entries]
    : [
        ...library.reviews.filter(r => r.due).map(r => r.entry),
        ...library.recent.filter(e => !e.done),
        ...library.recommendations.map(r => r.entry),
        ...library.entries.filter(e => !e.done),
        ...library.entries,
      ];
  const picks = new Map(
    subjects.map(subject => {
      const ids = queue.filter(e => e.subject === subject && !e.locked).map(e => e.id);
      if (weakTopicHurdle && ids.includes(weakTopicHurdle)) ids.unshift(weakTopicHurdle);
      return [subject, [...new Set(ids)]];
    }),
  );

  // Respect user's focus & background without ever excluding any of the four IAT subjects.
  const bridgeSubject: Subject | '' = stream === 'PCM' ? 'Biology' : stream === 'PCB' ? 'Mathematics' : '';
  const evidenceFirst = queue.find(e => !e.locked)?.subject || 'Physics';
  const first: Subject = weakSubject || bridgeSubject || evidenceFirst;
  const rotation: Subject[] = [first];
  if (bridgeSubject && bridgeSubject !== first && bridgeSubject !== strongSubject) {
    rotation.push(bridgeSubject);
  }
  for (const s of subjects) {
    if (!rotation.includes(s) && s !== strongSubject) rotation.push(s);
  }
  if (strongSubject && !rotation.includes(strongSubject)) {
    rotation.push(strongSubject);
  }

  const lengths = blockLengths[dailyHours];
  // Rotate all four subjects across the shorter days. Keep a lesson and its quiz on separate days.
  const order = [
    [0, 1, 2, 3],
    [3, 0, 1, 2],
    [0, 2, 3, 1],
    [1, 3, 0, 2],
    [0, 1, 2, 3],
    [2, 0, 3, 1],
  ];
  const draws = new Map<Subject, number>();
  return Array.from({ length: 7 }, (_, day) => {
    if (day === 6) {
      const sunday: Block[] = [{ kind: 'Mock test', minutes: 180 }];
      if (dailyHours > 3) sunday.push({ kind: 'Analysis', minutes: 60 }, { kind: 'Past papers', minutes: 60 });
      if (dailyHours === 8) sunday.push({ kind: 'Revision', chapter: picks.get(first)![0], minutes: 90 }, { kind: 'Past papers', minutes: 90 });
      return sunday;
    }
    return lengths.map((minutes, i): Block => {
      const isPyqDay = currentStage === 'REVISION' ? day % 2 === 0 || dailyHours === 8 : day % 2 === 1 || dailyHours === 8;
      if (i === lengths.length - 1 && isPyqDay && lengths.length >= 3) {
        return { kind: 'Past papers', minutes };
      }
      const subject = rotation[order[day][i]];
      const ids = picks.get(subject)!;
      const n = draws.get(subject) || 0;
      draws.set(subject, n + 1);
      const chapter = ids[Math.floor(n / 2) % ids.length];
      const kind =
        n % 2 === 1
          ? 'Quiz'
          : currentStage === 'REVISION' || library.reviews.some(r => r.due && r.entry.id === chapter)
            ? 'Revision'
            : 'Lesson';
      return { chapter, kind, minutes };
    });
  });
}

// Regenerate today/future days when editing preferences mid-week while preserving past days & already completed days.
export function regenerateWeekPreservingProgress(
  existingPlan: Plan,
  newAnswers: Profile,
  monday: string,
  todayKey: string,
  dates: Date[],
  library: Library,
  dailySlots: Marks,
): Block[][] {
  const freshDays = buildWeek({ ...existingPlan, answers: newAnswers, week: undefined }, monday, library);
  if (
    existingPlan.week?.monday !== monday ||
    !Array.isArray(existingPlan.week.days) ||
    existingPlan.week.days.length !== 7
  ) {
    return freshDays;
  }
  return freshDays.map((freshDay, di) => {
    const key = dates[di] ? dateKey(dates[di]) : '';
    const prevDay = existingPlan.week!.days[di];
    if (!Array.isArray(prevDay) || !prevDay.length) return freshDay;
    const isPastDay = Boolean(key && key < todayKey);
    const hasCompletedBlock = Boolean(
      key && prevDay.some(b => dailySlots[[key, b.kind, b.chapter, b.minutes].join(':')]),
    );
    if (isPastDay || hasCompletedBlock) {
      return prevDay;
    }
    return freshDay;
  });
}

export function sessionsFor(blocks: Block[], date: Date, pref: Period, library: Library, marks: Marks, minStartMinutes?: number) {
  const total = blocks.reduce((m, block) => m + block.minutes, 0);
  const span = total + Math.max(0, blocks.length - 1) * 15;
  const baseStart = pref === 'MORNING' ? 7 * 60 : 22 * 60 - span;
  const latestFit = Math.max(baseStart, 23 * 60 + 30 - span);
  let start =
    minStartMinutes != null && pref === 'MORNING'
      ? Math.max(baseStart, Math.min(minStartMinutes, latestFit))
      : baseStart;
  return blocks.map(({ chapter, kind, minutes }) => {
    const entry = library.entries.find(e => e.id === chapter);
    const destination = entry
      ? {
          title: entry.title,
          route: entry.locked ? 'subscription:smart_lessons' : '/smart-lessons/' + entry.id + (kind === 'Quiz' ? '::quiz' : ''),
          action: entry.locked
            ? 'View Pro Pass'
            : kind === 'Quiz'
              ? 'Start quiz'
              : kind === 'Revision'
                ? 'Revise chapter'
                : entry.read
                  ? 'Continue lesson'
                  : 'Start lesson',
        }
      : otherRoutes[kind as keyof typeof otherRoutes];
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
    const minStart =
      key === todayKey && snapshot.schedulePref === 'MORNING' && !hasDone && anchorOnToday && anchorMinutes >= 7 * 60
        ? Math.ceil((anchorMinutes + 15) / 30) * 30
        : undefined;
    return sessionsFor(blocks, dates[i], snapshot.schedulePref, library, snapshot.dailySlots, minStart);
  });
  return { week, days };
}
export type Session = ReturnType<typeof sessionsFor>[number];
