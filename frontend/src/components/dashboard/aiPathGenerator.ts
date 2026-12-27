import { LESSONS_DATA, type LessonItem } from '../../data/lessons';
import type { WeeklyGoalEvidenceBundle } from '../../hooks/useDashboardData';
import type { libraryData } from './lessonLibrary';
import {
  ACTIVITY_TYPE_META,
  addDaysToDateKey,
  generateIntelligentWeek,
  istDateKey,
  type ActivityType,
  type CompletionRule,
  type EvidenceSummaryInput,
  type LegacyKind,
  type SubjectWeightBreakdown,
} from './studyPlanEngine';
import { hasVerifiedQuickMock } from './chapterMetadata';

export {
  ACTIVITY_TYPE_META,
  istDateKey,
  isFutureDateKey,
  extractDateKeyFromMarkKey,
  generateIntelligentWeek,
  computeSubjectWeights,
  buildPlanRationale,
  buildWeeklySlotBlueprint,
  assignSubjectsToSlots,
  type ActivityType,
  type CompletionRule,
  type EvidenceSummaryInput,
  type SubjectWeightBreakdown,
} from './studyPlanEngine';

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
type Kind = LegacyKind;
export type Block = {
  id?: string;
  date?: string;
  kind: Kind;
  activityType?: ActivityType;
  chapter?: string;
  subject?: Subject;
  minutes: number;
  objective?: string;
  reason?: string;
  completionRule?: CompletionRule;
  isPracticeOnly?: boolean;
  practiceLabel?: string;
  practiceVariantNote?: string;
};
type Goal = { id: string; task: string };
export type Plan = {
  id: string;
  createdAt: string;
  plannerVersion?: number;
  confirmed?: boolean;
  confirmedAt?: string;
  updatedAt?: string;
  personalisationSource?: PersonalisationSource;
  onboardingPreferences?: OnboardingPreferences;
  answers: Profile;
  week?: { monday: string; days: Block[][] };
  subjectTargets?: Partial<Record<Subject, number>>;
  assessmentMinutes?: number;
  rationale?: string[];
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
        (b.chapter
          ? catalogue.has(b.chapter) && ['Lesson', 'Quiz', 'Revision'].includes(b.kind)
          : Object.hasOwn(otherRoutes, b.kind) || b.activityType === 'MIXED_REVISION'),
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

export function buildWeek(
  plan: Plan,
  monday: string,
  library: Library,
  evidence?: EvidenceSummaryInput,
): Block[][] {
  const { dailyHours } = plan.answers;
  // Never silently reshuffle an already-persisted week (preserves both v1 legacy and v2 confirmed plans).
  if (plan.week?.monday === monday && validWeek(plan.week.days, dailyHours)) return plan.week.days;
  return generateIntelligentWeek(plan.answers, monday, library, evidence).days;
}

export function buildPlanWithMetadata(
  plan: Plan,
  monday: string,
  library: Library,
  evidence?: EvidenceSummaryInput,
): {
  week: { monday: string; days: Block[][] };
  plannerVersion: number;
  subjectTargets: Record<Subject, number>;
  assessmentMinutes: number;
  rationale: string[];
  breakdowns: SubjectWeightBreakdown[];
} {
  const generated = generateIntelligentWeek(plan.answers, monday, library, evidence);
  return {
    week: { monday, days: generated.days },
    plannerVersion: generated.plannerVersion,
    subjectTargets: generated.subjectTargets,
    assessmentMinutes: generated.assessmentMinutes,
    rationale: generated.rationale,
    breakdowns: generated.breakdowns,
  };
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
  evidence?: EvidenceSummaryInput,
): { days: Block[][]; subjectTargets: Record<Subject, number>; assessmentMinutes: number; rationale: string[]; plannerVersion: 2 } {
  const generated = generateIntelligentWeek(newAnswers, monday, library, evidence);
  const freshDays = generated.days;
  if (
    existingPlan.week?.monday !== monday ||
    !Array.isArray(existingPlan.week.days) ||
    existingPlan.week.days.length !== 7
  ) {
    return {
      days: freshDays,
      subjectTargets: generated.subjectTargets,
      assessmentMinutes: generated.assessmentMinutes,
      rationale: generated.rationale,
      plannerVersion: 2,
    };
  }
  const merged = freshDays.map((freshDay, di) => {
    const key = dates[di] ? dateKey(dates[di]) : addDaysToDateKey(monday, di);
    const prevDay = existingPlan.week!.days[di];
    if (!Array.isArray(prevDay) || !prevDay.length) return freshDay;
    const isPastDay = Boolean(key && key < todayKey);
    const hasCompletedBlock = Boolean(
      key && prevDay.some(b => {
        const legacyKey = [key, b.kind, b.chapter, b.minutes].join(':');
        const stableKey = b.id ? `${key}:${b.id}` : '';
        return Boolean(dailySlots[legacyKey] || (stableKey && dailySlots[stableKey]));
      }),
    );
    if (isPastDay || hasCompletedBlock) {
      return prevDay;
    }
    return freshDay;
  });
  return {
    days: merged,
    subjectTargets: generated.subjectTargets,
    assessmentMinutes: generated.assessmentMinutes,
    rationale: generated.rationale,
    plannerVersion: 2,
  };
}

function defaultActivityTypeForBlock(b: Block): ActivityType {
  if (b.activityType && Object.hasOwn(ACTIVITY_TYPE_META, b.activityType)) return b.activityType;
  if (b.kind === 'Mock test') return 'FULL_MOCK';
  if (b.kind === 'Analysis') return 'MOCK_ANALYSIS';
  if (b.kind === 'Past papers') return 'PYQ_PRACTICE';
  if (b.kind === 'Quiz') return 'CHAPTER_QUIZ';
  if (b.kind === 'Revision') return b.chapter ? 'REVISE' : 'MIXED_REVISION';
  return 'LEARN';
}

export function blockSlotKey(block: Block, dayKey: string): string {
  // Stable v2 session IDs preserve exact 1-to-1 identity; legacy v1 blocks keep their original key format.
  return block.id ? `${dayKey}:${block.id}` : [dayKey, block.kind, block.chapter, block.minutes].join(':');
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
  const dayKey = dateKey(date);
  return blocks.map(block => {
    const { chapter, kind, minutes } = block;
    const activityType = defaultActivityTypeForBlock(block);
    const meta = ACTIVITY_TYPE_META[activityType];
    const entry = chapter ? library.entries.find(e => e.id === chapter) : undefined;
    const isPracticeSet = activityType === 'PRACTISE' && entry && hasVerifiedQuickMock(entry.id);
    const canRecoverViaPractice = activityType === 'RECOVER' && entry && entry.locked && hasVerifiedQuickMock(entry.id);
    const destination = entry
      ? isPracticeSet
        ? {
            title: entry.title,
            route: 'mock_tests:quick:' + entry.id,
            action: 'Start practice set',
            destinationLocked: false,
          }
        : canRecoverViaPractice
          ? {
              title: entry.title,
              route: 'mock_tests:quick:' + entry.id,
              action: 'Practise weak chapter',
              destinationLocked: false,
            }
          : {
              title: entry.title,
              route: entry.locked ? 'subscription:smart_lessons' : '/smart-lessons/' + entry.id + (kind === 'Quiz' ? '::quiz' : ''),
              action: entry.locked
                ? 'View Pro Pass'
                : activityType === 'CHAPTER_QUIZ' || kind === 'Quiz'
                  ? 'Start quiz'
                  : activityType === 'RECOVER'
                    ? 'Review weak concepts'
                    : activityType === 'REVISE' || kind === 'Revision'
                      ? 'Review chapter notes'
                      : entry.read
                        ? 'Review lesson'
                        : activityType === 'CONTINUE'
                          ? 'Continue lesson'
                          : 'Start lesson',
              destinationLocked: entry.locked,
            }
      : activityType === 'MIXED_REVISION'
        ? {
            title: block.subject ? `Mixed ${block.subject} PYQ revision` : 'Mixed IAT PYQ revision',
            route: 'pyqs',
            action: 'Practise mixed PYQs',
            destinationLocked: false,
          }
        : {
            ...otherRoutes[kind as keyof typeof otherRoutes],
            destinationLocked: false,
          };

    const key = blockSlotKey(block, dayKey);
    const legacyFallbackKey = [dayKey, kind, chapter, minutes].join(':');
    const markedDone = Boolean(marks[key] || (block.id && marks[legacyFallbackKey]));
    const time = clock(start);
    start += minutes + 15;
    return {
      ...destination,
      id: block.id ?? key,
      date: dayKey,
      chapter,
      subject: block.subject ?? entry?.subject,
      locked: destination.destinationLocked,
      kind,
      activityType,
      activityLabel: meta.label,
      objective: block.objective ?? meta.defaultObjective,
      reason: block.reason ?? '',
      completionRule: block.completionRule ?? meta.completionRule,
      isPracticeOnly: Boolean(block.isPracticeOnly || isPracticeSet),
      practiceLabel: block.practiceLabel,
      practiceVariantNote: block.practiceVariantNote,
      key,
      minutes,
      time,
      done: markedDone,
      markedDone,
      verifiedDone: false,
      completionStatus: (markedDone ? 'marked_done' : 'pending') as 'pending' | 'marked_done' | 'verified',
      isFuture: false,
      earlyLearned: false,
      earlyAssessedDateKey: undefined as string | undefined,
      verifiedDateKey: undefined as string | undefined,
      timingRelation: undefined as 'today' | 'same_day' | 'late' | undefined,
      evidenceRef: undefined as string | undefined,
    };
  });
}

export interface DatedChapterEvent {
  id?: string;
  chapterId: string;
  dateKey: string;
  completedAt?: string;
}

export interface ReconciliationEvidence {
  completedLessons: Iterable<string>;
  quizzedChapters: Iterable<string>;
  lessonEvents?: ReadonlyArray<DatedChapterEvent>;
  quizEvents?: ReadonlyArray<DatedChapterEvent>;
  mockDates?: ReadonlyArray<string>;
  pyqDates?: ReadonlyArray<string>;
  revisionEvents?: ReadonlyArray<DatedChapterEvent>;
  lastMockDateKey?: string | null;
  hasFullMockAttempt?: boolean;
  hasPyqAttemptToday?: boolean;
  todayIstKey?: string;
}

/**
 * Builds canonical IST date-aware reconciliation evidence shared identically by
 * DashboardHome, DetailedInsights (Smart Coach), and PathToIISER.
 */
export function buildReconciliationEvidence(
  dashboardData: {
    completed_lessons?: string[];
    completed_lesson_events?: DatedChapterEvent[];
    quiz_attempt_events?: DatedChapterEvent[];
    mock_attempt_dates?: string[];
    pyq_attempt_dates?: string[];
    revision_completion_events?: DatedChapterEvent[];
    last_mock_date?: string | null;
    total_attempts?: number;
    pyq_attempts?: number;
  } | null | undefined,
  slsData: {
    mastery?: { mastery?: Array<{ chapterId: string; attemptCount: number; lastAttemptedAt?: string }> } | null;
    analytics?: { analytics?: { recentAttempts?: Array<{ attemptId?: string; chapterId: string; completedAt?: string | null }> } } | null;
  } | null | undefined,
  todayIstKey = istDateKey(),
): ReconciliationEvidence {
  const recentQuizzes: DatedChapterEvent[] = (slsData?.analytics?.analytics?.recentAttempts ?? [])
    .filter(a => a && a.chapterId && a.completedAt)
    .map(a => ({
      id: a.attemptId,
      chapterId: String(a.chapterId).replace(/^lesson_/, ''),
      dateKey: istDateKey(a.completedAt!),
      completedAt: a.completedAt!,
    }));

  const quizEvents =
    dashboardData?.quiz_attempt_events !== undefined
      ? dashboardData.quiz_attempt_events
      : recentQuizzes;

  const mockDates =
    dashboardData?.mock_attempt_dates !== undefined
      ? dashboardData.mock_attempt_dates
      : dashboardData?.last_mock_date && (dashboardData?.total_attempts ?? 0) > 0
        ? [istDateKey(dashboardData.last_mock_date)]
        : [];

  return {
    completedLessons: dashboardData?.completed_lessons ?? [],
    quizzedChapters: (slsData?.mastery?.mastery ?? []).filter(m => m.attemptCount > 0).map(m => m.chapterId),
    lessonEvents: dashboardData?.completed_lesson_events,
    quizEvents,
    mockDates,
    pyqDates: dashboardData?.pyq_attempt_dates ?? [],
    revisionEvents: dashboardData?.revision_completion_events ?? [],
    lastMockDateKey: dashboardData?.last_mock_date ? istDateKey(dashboardData.last_mock_date) : null,
    hasFullMockAttempt: (dashboardData?.total_attempts ?? 0) > 0,
    hasPyqAttemptToday: (dashboardData?.pyq_attempts ?? 0) > 0,
    todayIstKey,
  };
}

/**
 * Shared date-aware 1-to-1 idempotent reconciliation for DashboardHome, DetailedInsights & PathToIISER.
 * - Pass 1 matches qualifying events strictly on their scheduled Asia/Kolkata day (`event.dateKey === dayKey`).
 * - Pass 2 matches remaining unconsumed events as late catch-up ONLY for earlier missed days (`dayKey < event.dateKey <= todayIst`).
 * - Previous-day completions (`event.dateKey < dayKey`) NEVER silently mark today's or future sessions Verified.
 * - Future sessions remain strictly locked for automatic or manual completion.
 */
export function reconcileWeekProgress(
  rawWeek: Session[][],
  dates: Date[],
  evidence: ReconciliationEvidence,
): Session[][] {
  const todayIst = evidence.todayIstKey ?? istDateKey();
  const normalizeId = (id: string) => String(id).replace(/^lesson_/, '').trim();

  const completedLessons = new Set(Array.from(evidence.completedLessons || []).map(normalizeId));
  const lessonEventList: DatedChapterEvent[] =
    evidence.lessonEvents !== undefined
      ? [...evidence.lessonEvents]
      : Array.from(completedLessons).map(chapterId => ({ chapterId, dateKey: todayIst }));

  const quizEventList: DatedChapterEvent[] =
    evidence.quizEvents !== undefined
      ? [...evidence.quizEvents]
      : Array.from(new Set(Array.from(evidence.quizzedChapters || []).map(normalizeId))).map(chapterId => ({
          chapterId,
          dateKey: todayIst,
        }));

  const mockDateList: string[] =
    evidence.mockDates !== undefined
      ? [...evidence.mockDates]
      : evidence.hasFullMockAttempt && evidence.lastMockDateKey
        ? [evidence.lastMockDateKey]
        : [];

  const pyqDateList: string[] =
    evidence.pyqDates !== undefined
      ? [...evidence.pyqDates]
      : evidence.hasPyqAttemptToday
        ? [todayIst]
        : [];

  const revisionEventList: DatedChapterEvent[] = evidence.revisionEvents ? [...evidence.revisionEvents] : [];

  const earlierQuizDateByChapter = new Map<string, string>();
  quizEventList.forEach(ev => {
    const clean = normalizeId(ev.chapterId);
    const existing = earlierQuizDateByChapter.get(clean);
    if (!existing || ev.dateKey < existing) earlierQuizDateByChapter.set(clean, ev.dateKey);
  });

  const earlierLessonDates = new Map<string, string>();
  lessonEventList.forEach(ev => {
    const clean = normalizeId(ev.chapterId);
    const existing = earlierLessonDates.get(clean);
    if (!existing || ev.dateKey < existing) earlierLessonDates.set(clean, ev.dateKey);
  });

  const usedLessonIdx = new Set<number>();
  const usedQuizIdx = new Set<number>();
  const usedMockIdx = new Set<number>();
  const usedPyqIdx = new Set<number>();
  const usedRevIdx = new Set<number>();

  type MatchInfo = {
    verifiedDateKey: string;
    timingRelation: 'today' | 'same_day' | 'late';
    evidenceRef: string;
  };
  const matches: Array<Array<MatchInfo | null>> = rawWeek.map((daySessions, di) => {
    const dayKey = dates[di] ? dateKey(dates[di]) : '';
    const isFuture = Boolean(dayKey && dayKey > todayIst);
    return daySessions.map(() => (isFuture ? null : null));
  });

  const tryMatchDay = (allowLateCatchup: boolean) => {
    rawWeek.forEach((daySessions, di) => {
      const dayKey = dates[di] ? dateKey(dates[di]) : '';
      if (!dayKey || dayKey > todayIst) return;

      daySessions.forEach((session, si) => {
        if (matches[di][si]) return;
        const cleanChap = session.chapter ? normalizeId(session.chapter) : '';

        if ((session.activityType === 'LEARN' || session.activityType === 'CONTINUE') && cleanChap) {
          const idx = lessonEventList.findIndex((ev, i) => {
            if (usedLessonIdx.has(i)) return false;
            if (normalizeId(ev.chapterId) !== cleanChap) return false;
            return allowLateCatchup ? ev.dateKey > dayKey && ev.dateKey <= todayIst : ev.dateKey === dayKey;
          });
          if (idx !== -1) {
            usedLessonIdx.add(idx);
            const evDate = lessonEventList[idx].dateKey;
            matches[di][si] = {
              verifiedDateKey: evDate,
              timingRelation: evDate > dayKey ? 'late' : dayKey === todayIst ? 'today' : 'same_day',
              evidenceRef: `lesson_${cleanChap}_${evDate}`,
            };
          }
        } else if (session.activityType === 'CHAPTER_QUIZ' && cleanChap) {
          const idx = quizEventList.findIndex((ev, i) => {
            if (usedQuizIdx.has(i)) return false;
            if (normalizeId(ev.chapterId) !== cleanChap) return false;
            return allowLateCatchup ? ev.dateKey > dayKey && ev.dateKey <= todayIst : ev.dateKey === dayKey;
          });
          if (idx !== -1) {
            usedQuizIdx.add(idx);
            const ev = quizEventList[idx];
            matches[di][si] = {
              verifiedDateKey: ev.dateKey,
              timingRelation: ev.dateKey > dayKey ? 'late' : dayKey === todayIst ? 'today' : 'same_day',
              evidenceRef: ev.id ? `quiz_${cleanChap}_${ev.id}` : `quiz_${cleanChap}_${ev.dateKey}`,
            };
          }
        } else if (session.activityType === 'FULL_MOCK') {
          const idx = mockDateList.findIndex((d, i) => {
            if (usedMockIdx.has(i)) return false;
            return allowLateCatchup ? d > dayKey && d <= todayIst : d === dayKey;
          });
          if (idx !== -1) {
            usedMockIdx.add(idx);
            const evDate = mockDateList[idx];
            matches[di][si] = {
              verifiedDateKey: evDate,
              timingRelation: evDate > dayKey ? 'late' : dayKey === todayIst ? 'today' : 'same_day',
              evidenceRef: `mock_${evDate}`,
            };
          }
        } else if (session.activityType === 'PYQ_PRACTICE') {
          const idx = pyqDateList.findIndex((d, i) => {
            if (usedPyqIdx.has(i)) return false;
            return allowLateCatchup ? d > dayKey && d <= todayIst : d === dayKey;
          });
          if (idx !== -1) {
            usedPyqIdx.add(idx);
            const evDate = pyqDateList[idx];
            matches[di][si] = {
              verifiedDateKey: evDate,
              timingRelation: evDate > dayKey ? 'late' : dayKey === todayIst ? 'today' : 'same_day',
              evidenceRef: `pyq_${evDate}`,
            };
          }
        } else if ((session.activityType === 'REVISE' || session.activityType === 'RECOVER') && cleanChap) {
          const idx = revisionEventList.findIndex((ev, i) => {
            if (usedRevIdx.has(i)) return false;
            if (normalizeId(ev.chapterId) !== cleanChap) return false;
            return allowLateCatchup ? ev.dateKey > dayKey && ev.dateKey <= todayIst : ev.dateKey === dayKey;
          });
          if (idx !== -1) {
            usedRevIdx.add(idx);
            const evDate = revisionEventList[idx].dateKey;
            matches[di][si] = {
              verifiedDateKey: evDate,
              timingRelation: evDate > dayKey ? 'late' : dayKey === todayIst ? 'today' : 'same_day',
              evidenceRef: `revision_${cleanChap}_${evDate}`,
            };
          }
        }
      });
    });
  };

  // Pass 1: Strict same-day matching across Mon..Today first
  tryMatchDay(false);
  // Pass 2: Late completion catch-up for leftover events on earlier unverified days
  tryMatchDay(true);

  return rawWeek.map((daySessions, di) => {
    const dayKey = dates[di] ? dateKey(dates[di]) : '';
    const isFuture = Boolean(dayKey && dayKey > todayIst);
    return daySessions.map((session, si) => {
      const cleanChap = session.chapter ? normalizeId(session.chapter) : '';
      const earlierLessonDate = cleanChap ? earlierLessonDates.get(cleanChap) : undefined;
      if (isFuture) {
        const earlyLearned = Boolean(
          cleanChap &&
            (session.activityType === 'LEARN' || session.activityType === 'CONTINUE') &&
            (completedLessons.has(cleanChap) || Boolean(earlierLessonDate)),
        );
        return {
          ...session,
          isFuture: true,
          earlyLearned,
          earlyAssessedDateKey: undefined,
          verifiedDateKey: undefined,
          timingRelation: undefined,
          completionStatus: session.markedDone ? ('marked_done' as const) : ('pending' as const),
          done: session.markedDone,
          verifiedDone: false,
        };
      }

      const match = matches[di][si];
      const verified = Boolean(match);
      const earlyLearned = Boolean(
        !verified &&
          cleanChap &&
          (session.activityType === 'LEARN' || session.activityType === 'CONTINUE') &&
          earlierLessonDate &&
          earlierLessonDate < dayKey,
      );
      const priorQuizDate = cleanChap ? earlierQuizDateByChapter.get(cleanChap) : undefined;
      const earlyAssessedDateKey =
        !verified && session.activityType === 'CHAPTER_QUIZ' && priorQuizDate && priorQuizDate < dayKey
          ? priorQuizDate
          : undefined;

      const completionStatus = verified
        ? ('verified' as const)
        : session.markedDone
          ? ('marked_done' as const)
          : ('pending' as const);
      const nextDone = verified || session.markedDone;
      const nextAction = nextDone
        ? (session.activityType === 'LEARN' || session.activityType === 'CONTINUE')
          ? 'Review lesson'
          : session.activityType === 'CHAPTER_QUIZ'
            ? 'Retake quiz'
            : session.action
        : session.action;

      return {
        ...session,
        action: nextAction,
        isFuture: false,
        earlyLearned,
        earlyAssessedDateKey,
        verifiedDone: verified,
        verifiedDateKey: match?.verifiedDateKey,
        timingRelation: match?.timingRelation,
        completionStatus,
        evidenceRef: match?.evidenceRef,
        done: nextDone,
      };
    });
  });
}

export function scheduleWeek(
  snapshot: Snapshot,
  dates: Date[],
  library: Library,
  startKey: string,
  now = new Date(),
  anchorIso?: string,
  evidence?: EvidenceSummaryInput,
) {
  const monday = dateKey(dates[0]);
  const days = buildWeek(snapshot.plan, monday, library, evidence);
  const todayKey = dateKey(now);
  const rawAnchor = anchorIso || snapshot.plan.createdAt;
  const parsedAnchor = rawAnchor ? new Date(rawAnchor) : null;
  const anchorDate = parsedAnchor && !Number.isNaN(parsedAnchor.getTime()) ? parsedAnchor : now;
  const anchorOnToday = dateKey(anchorDate) === todayKey;
  const anchorMinutes = anchorOnToday ? anchorDate.getHours() * 60 + anchorDate.getMinutes() : 7 * 60;
  const week = days.map((blocks, i) => {
    const key = dateKey(dates[i]);
    if (key < startKey) return [] as Session[];
    const hasDone = blocks.some(b => {
      const k1 = blockSlotKey(b, key);
      const k2 = [key, b.kind, b.chapter, b.minutes].join(':');
      return Boolean(snapshot.dailySlots[k1] || snapshot.dailySlots[k2]);
    });
    const minStart =
      key === todayKey && snapshot.schedulePref === 'MORNING' && !hasDone && anchorOnToday && anchorMinutes >= 7 * 60
        ? Math.ceil((anchorMinutes + 15) / 30) * 30
        : undefined;
    return sessionsFor(blocks, dates[i], snapshot.schedulePref, library, snapshot.dailySlots, minStart);
  });
  return { week, days };
}
export type Session = ReturnType<typeof sessionsFor>[number];

export interface PlannerScheduleSnapshot {
  todayKey: string;
  dates: Date[];
  week: Session[][];
  todaySessions: Session[];
  overdueSessions: Session[];
}

/**
 * Shared IST-aware weekly planner computation for DashboardHome, DetailedInsights,
 * App.tsx (LessonReader/QuizResultsScreen context), and PathToIISER so every screen
 * sees identical scheduled, overdue, and reconciled sessions.
 */
export function computePlannerScheduleForToday(params: {
  plannerData: Snapshot;
  planReady: boolean;
  library: Library;
  dashboardData?: Parameters<typeof buildReconciliationEvidence>[0];
  slsData?: Parameters<typeof buildReconciliationEvidence>[1];
  startedAt?: string | null;
  now?: Date;
}): PlannerScheduleSnapshot {
  const now = params.now ?? new Date();
  const todayKey = istDateKey(now);
  const [y, m, d] = todayKey.split('-').map(Number);
  const dates = datesFor(new Date(y, m - 1, d, 12));

  if (!params.planReady) {
    const emptyWeek = Array.from({ length: 7 }, () => [] as Session[]);
    return {
      todayKey,
      dates,
      week: emptyWeek,
      todaySessions: [],
      overdueSessions: [],
    };
  }

  const startKey = planStartKey(params.plannerData.plan, params.startedAt ?? null, now);
  const { week: rawWeek } = scheduleWeek(params.plannerData, dates, params.library, startKey, now);
  const week = reconcileWeekProgress(
    rawWeek,
    dates,
    buildReconciliationEvidence(params.dashboardData, params.slsData, todayKey)
  );
  const todayIndex = dates.findIndex((date) => dateKey(date) === todayKey);
  const todaySessions = todayIndex >= 0 ? week[todayIndex] : [];
  const overdueSessions: Session[] = [];
  for (let i = 0; i < dates.length; i++) {
    const key = dateKey(dates[i]);
    if (key >= startKey && key < todayKey) {
      for (const s of week[i] || []) {
        if (!s.done && !s.verifiedDone && !s.markedDone) {
          overdueSessions.push(s);
        }
      }
    }
  }

  return {
    todayKey,
    dates,
    week,
    todaySessions,
    overdueSessions,
  };
}

export type WeeklyGoalProgressState =
  | 'not_started'
  | 'started'
  | 'partial'
  | 'submitted'
  | 'completed'
  | 'verified';

export interface WeeklyGoalEvaluation {
  id: string;
  task: string;
  goalType:
    | 'pyq_questions'
    | 'pyq_paper'
    | 'chapter_quiz'
    | 'practice_questions'
    | 'full_mock'
    | 'review_missed'
    | 'demonstrate_recovery'
    | 'lesson'
    | 'custom';
  state: WeeklyGoalProgressState;
  verified: boolean;
  manuallyMarked: boolean;
  staleMarkReconciled: boolean;
  progressCount: number;
  displayCount: number;
  targetCount: number;
  progressLabel: string;
  allowManualToggle: boolean;
}

function parseGoalTargetCount(task: string, fallback = 1): number {
  const m = /\b(\d+)\b/.exec(String(task || ''));
  if (!m) return fallback;
  const n = Number(m[1]);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/**
 * Evidence-based weekly goal evaluation (replaces existence-based autoGoalDone checks).
 * Guarantees incomplete sessions (e.g., 5/15 untimed PYQs out of 10 seen) report
 * incremental progress ("5/15 questions completed") rather than false "Verified" status.
 */
export function evaluateWeeklyGoals(params: {
  goals: ReadonlyArray<Goal>;
  weekStartKey: string;
  weekEndKey: string;
  checklistMarks?: Marks;
  dashboardData?: {
    quiz_attempt_events?: ReadonlyArray<DatedChapterEvent>;
    mock_attempt_dates?: ReadonlyArray<string>;
    pyq_attempt_dates?: ReadonlyArray<string>;
    revision_completion_events?: ReadonlyArray<DatedChapterEvent>;
    completed_lesson_events?: ReadonlyArray<DatedChapterEvent>;
    pyq_attempts?: number;
    total_attempts?: number;
    weekly_goal_evidence?: WeeklyGoalEvidenceBundle;
  } | null;
  slsData?: {
    analytics?: {
      analytics?: {
        overall?: { totalAttempts?: number };
        recentAttempts?: Array<{ attemptId?: string; chapterId: string; completedAt?: string | null; wrong?: number; correct?: number; totalQuestions?: number }>;
      };
    } | null;
  } | null;
}): {
  items: WeeklyGoalEvaluation[];
  byId: Record<string, WeeklyGoalEvaluation>;
  verifiedCount: number;
  doneCount: number;
} {
  const { goals, weekStartKey, weekEndKey, checklistMarks = {}, dashboardData, slsData } = params;
  const evBundle = dashboardData?.weekly_goal_evidence;
  const inWeek = (d?: string | null) => Boolean(d && d >= weekStartKey && d <= weekEndKey);

  const quizEvents = evBundle?.quizEvents
    ? evBundle.quizEvents
    : dashboardData?.quiz_attempt_events
      ? dashboardData.quiz_attempt_events.map(e => ({
          id: e.id,
          chapterId: e.chapterId,
          dateKey: e.dateKey,
          totalQuestions: 1,
          answeredCount: 1,
          isCompleteQuiz: true,
          practiceMode: null as 'timed' | 'untimed' | null,
        }))
      : (slsData?.analytics?.analytics?.recentAttempts ?? [])
          .filter(a => a && a.completedAt)
          .map(a => {
            const answered = (a.correct ?? 0) + (a.wrong ?? 0);
            const total = a.totalQuestions ?? Math.max(1, answered);
            return {
              id: a.attemptId,
              chapterId: a.chapterId,
              dateKey: istDateKey(a.completedAt!),
              totalQuestions: total,
              answeredCount: answered > 0 ? answered : total,
              isCompleteQuiz: answered > 0 || (a.totalQuestions ?? 0) > 0,
              practiceMode: null as 'timed' | 'untimed' | null,
            };
          });

  const mockEvents = evBundle?.mockEvents
    ? evBundle.mockEvents
    : (dashboardData?.mock_attempt_dates ?? []).map(d => ({
        dateKey: d,
        answeredCount: 1,
        isCompleteMock: true,
      }));

  const pyqSessions = evBundle?.pyqSessions ?? [];
  const reviewEvents = evBundle?.reviewEvents
    ? evBundle.reviewEvents
    : (dashboardData?.revision_completion_events ?? []).map(e => ({
        id: e.id,
        chapterId: e.chapterId,
        dateKey: e.dateKey,
        kind: 'revision' as const,
      }));
  const lessonEvents = evBundle?.lessonEvents
    ? evBundle.lessonEvents
    : (dashboardData?.completed_lesson_events ?? []).map(e => ({
        chapterId: e.chapterId,
        dateKey: e.dateKey,
      }));
  const partialLessons = evBundle?.partialLessons ?? [];

  const items: WeeklyGoalEvaluation[] = goals.map(goal => {
    const id = goal.id;
    const task = goal.task;
    const lowerTask = task.toLowerCase();
    const rawKey = `${weekStartKey}:${id}`;
    const rawMarked = Boolean(checklistMarks[rawKey]);

    if (id === 'paper' || /past iat|pyq/i.test(lowerTask)) {
      const wantsUntimed = /\buntimed\b/i.test(lowerTask);
      const wantsTimed = !wantsUntimed && /\btimed\b/i.test(lowerTask);
      const targetCount = /\bquestion/i.test(lowerTask) ? parseGoalTargetCount(task, 15) : 1;
      const weekSessions = pyqSessions.filter(s => inWeek(s.dateKey));
      const modeMatching = weekSessions.filter(s => {
        if (wantsUntimed) return s.practiceMode !== 'timed';
        if (wantsTimed) return s.practiceMode === 'timed';
        return true;
      });

      if (/\bquestion/i.test(lowerTask)) {
        const answeredCount = modeMatching.reduce((sum, s) => sum + Math.max(0, Number(s.answeredCount) || 0), 0);
        const verified = answeredCount >= targetCount;
        const state: WeeklyGoalProgressState = verified
          ? 'verified'
          : answeredCount > 0
            ? 'partial'
            : modeMatching.length > 0
              ? 'submitted'
              : 'not_started';
        return {
          id,
          task,
          goalType: 'pyq_questions',
          state,
          verified,
          manuallyMarked: false,
          staleMarkReconciled: !verified && rawMarked,
          progressCount: answeredCount,
          displayCount: Math.min(targetCount, answeredCount),
          targetCount,
          progressLabel: verified
            ? `${targetCount}/${targetCount} questions completed · Verified`
            : modeMatching.length > 0 && answeredCount === 0
              ? `0/${targetCount} questions completed (all skipped)`
              : `${answeredCount}/${targetCount} questions completed`,
          allowManualToggle: false,
        };
      }

      const validPapers = modeMatching.filter(s => Number(s.answeredCount || 0) > 0);
      const verified = validPapers.length >= targetCount;
      const state: WeeklyGoalProgressState = verified
        ? 'verified'
        : modeMatching.length > 0
          ? 'submitted'
          : 'not_started';
      return {
        id,
        task,
        goalType: 'pyq_paper',
        state,
        verified,
        manuallyMarked: false,
        staleMarkReconciled: !verified && rawMarked,
        progressCount: validPapers.length,
        displayCount: Math.min(targetCount, validPapers.length),
        targetCount,
        progressLabel: verified
          ? `${targetCount}/${targetCount} paper completed · Verified`
          : modeMatching.length > 0
            ? 'Submitted with 0 answered questions'
            : `0/${targetCount} paper completed`,
        allowManualToggle: false,
      };
    }

    if (id === 'quiz' || /quiz|practise\s+\d+\s+question|practice\s+\d+\s+question/i.test(lowerTask)) {
      const wantsTimed = /\btimed\b/i.test(lowerTask);
      const weekQuizzes = quizEvents.filter(q => {
        if (!inWeek(q.dateKey)) return false;
        if (wantsTimed && q.practiceMode === 'untimed') return false;
        return true;
      });
      if (/question/i.test(lowerTask) && !/quiz/i.test(lowerTask)) {
        const targetCount = parseGoalTargetCount(task, 16);
        const answeredCount = weekQuizzes.reduce((sum, q) => sum + Math.max(0, Number(q.answeredCount) || 0), 0);
        const verified = answeredCount >= targetCount;
        const state: WeeklyGoalProgressState = verified
          ? 'verified'
          : answeredCount > 0
            ? 'partial'
            : 'not_started';
        return {
          id,
          task,
          goalType: 'practice_questions',
          state,
          verified,
          manuallyMarked: false,
          staleMarkReconciled: !verified && rawMarked,
          progressCount: answeredCount,
          displayCount: Math.min(targetCount, answeredCount),
          targetCount,
          progressLabel: verified
            ? `${targetCount}/${targetCount} questions completed · Verified`
            : `${answeredCount}/${targetCount} questions completed`,
          allowManualToggle: false,
        };
      }
      const targetCount = parseGoalTargetCount(task, 1);
      const completed = weekQuizzes.filter(q => q.isCompleteQuiz !== false && Number(q.answeredCount ?? 1) > 0);
      const verified = completed.length >= targetCount;
      const state: WeeklyGoalProgressState = verified
        ? 'verified'
        : completed.length > 0
          ? 'partial'
          : weekQuizzes.length > 0
            ? 'submitted'
            : 'not_started';
      return {
        id,
        task,
        goalType: 'chapter_quiz',
        state,
        verified,
        manuallyMarked: false,
        staleMarkReconciled: !verified && rawMarked,
        progressCount: completed.length,
        displayCount: Math.min(targetCount, completed.length),
        targetCount,
        progressLabel: verified
          ? `${targetCount}/${targetCount} ${targetCount === 1 ? 'quiz' : 'quizzes'} completed · Verified`
          : `${completed.length}/${targetCount} ${targetCount === 1 ? 'quiz' : 'quizzes'} completed`,
        allowManualToggle: false,
      };
    }

    if (id === 'mock' || /full mock/i.test(lowerTask)) {
      const weekMocks = mockEvents.filter(m => inWeek(m.dateKey));
      const valid = weekMocks.filter(m => m.isCompleteMock !== false && Number(m.answeredCount ?? 1) > 0);
      const verified = valid.length >= 1;
      const state: WeeklyGoalProgressState = verified
        ? 'verified'
        : weekMocks.length > 0
          ? 'submitted'
          : 'not_started';
      return {
        id,
        task,
        goalType: 'full_mock',
        state,
        verified,
        manuallyMarked: false,
        staleMarkReconciled: !verified && rawMarked,
        progressCount: valid.length,
        displayCount: Math.min(1, valid.length),
        targetCount: 1,
        progressLabel: verified
          ? '1/1 full mock submitted · Verified'
          : weekMocks.length > 0
            ? 'Submitted with 0 answered questions'
            : '0/1 full mock completed',
        allowManualToggle: false,
      };
    }

    if (id === 'review' || /review missed|retry missed|revision queue|demonstrate recovery/i.test(lowerTask)) {
      const needsIndep = /demonstrate recovery/i.test(lowerTask);
      const matching = reviewEvents.filter(r => inWeek(r.dateKey) && (!needsIndep || r.kind === 'independent_recovery'));
      const verified = matching.length >= 1;
      return {
        id,
        task,
        goalType: needsIndep ? 'demonstrate_recovery' : 'review_missed',
        state: verified ? 'verified' : 'not_started',
        verified,
        manuallyMarked: false,
        staleMarkReconciled: !verified && rawMarked,
        progressCount: matching.length,
        displayCount: Math.min(1, matching.length),
        targetCount: 1,
        progressLabel: verified ? 'Verified' : '0/1 verified review completed',
        allowManualToggle: false,
      };
    }

    if (id === 'lesson' || /complete a lesson|learning module/i.test(lowerTask)) {
      const targetCount = parseGoalTargetCount(task, 1);
      const done = lessonEvents.filter(l => inWeek(l.dateKey));
      const started = partialLessons.filter(l => inWeek(l.dateKey));
      const verified = done.length >= targetCount;
      const state: WeeklyGoalProgressState = verified
        ? 'verified'
        : done.length > 0
          ? 'partial'
          : started.length > 0
            ? 'started'
            : 'not_started';
      return {
        id,
        task,
        goalType: 'lesson',
        state,
        verified,
        manuallyMarked: false,
        staleMarkReconciled: !verified && rawMarked,
        progressCount: done.length,
        displayCount: Math.min(targetCount, done.length),
        targetCount,
        progressLabel: verified
          ? `${targetCount}/${targetCount} lesson completed · Verified`
          : started.length > 0 && done.length === 0
            ? 'Started · complete required modules'
            : `${done.length}/${targetCount} lesson completed`,
        allowManualToggle: false,
      };
    }

    return {
      id,
      task,
      goalType: 'custom',
      state: rawMarked ? 'completed' : 'not_started',
      verified: false,
      manuallyMarked: rawMarked,
      staleMarkReconciled: false,
      progressCount: rawMarked ? 1 : 0,
      displayCount: rawMarked ? 1 : 0,
      targetCount: 1,
      progressLabel: rawMarked ? 'Marked done' : '',
      allowManualToggle: true,
    };
  });

  const byId: Record<string, WeeklyGoalEvaluation> = {};
  for (const item of items) byId[item.id] = item;
  const verifiedCount = items.filter(i => i.verified).length;
  const doneCount = items.filter(i => i.verified || i.manuallyMarked).length;
  return { items, byId, verifiedCount, doneCount };
}
