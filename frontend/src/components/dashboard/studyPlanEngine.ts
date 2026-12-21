import { LESSONS_DATA, type LessonItem } from '../../data/lessons';
import type { libraryData } from './lessonLibrary';
import {
  deriveChapterLearningState,
  getUnmetPrerequisites,
  hasVerifiedQuickMock,
  prerequisitesSatisfied,
  type ChapterLearningState,
} from './chapterMetadata';

type Library = ReturnType<typeof libraryData>;
type Subject = LessonItem['subject'];

export const SUBJECT_LIST: Subject[] = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];

export type ActivityType =
  | 'LEARN'
  | 'CONTINUE'
  | 'PRACTISE'
  | 'REVISE'
  | 'RECOVER'
  | 'CHAPTER_QUIZ'
  | 'PYQ_PRACTICE'
  | 'FULL_MOCK'
  | 'MOCK_ANALYSIS'
  | 'MIXED_REVISION';

export type LegacyKind = 'Lesson' | 'Quiz' | 'Revision' | 'Past papers' | 'Mock test' | 'Analysis';

export type CompletionRule =
  | 'lesson_complete'
  | 'chapter_quiz_attempt'
  | 'quick_practice_self'
  | 'pyq_attempt'
  | 'full_mock_submit'
  | 'mock_review_self'
  | 'revision_self';

export const ACTIVITY_TYPE_META: Record<
  ActivityType,
  { label: string; kind: LegacyKind; defaultObjective: string; completionRule: CompletionRule }
> = {
  LEARN: {
    label: 'Learn',
    kind: 'Lesson',
    defaultObjective: 'Understand the core concepts and work through representative examples.',
    completionRule: 'lesson_complete',
  },
  CONTINUE: {
    label: 'Continue',
    kind: 'Lesson',
    defaultObjective: 'Pick up where you left off and finish the remaining sections.',
    completionRule: 'lesson_complete',
  },
  PRACTISE: {
    label: 'Practise',
    kind: 'Quiz',
    defaultObjective: 'Apply concepts with a 16-question practice set (practice-only).',
    completionRule: 'quick_practice_self',
  },
  REVISE: {
    label: 'Revise',
    kind: 'Revision',
    defaultObjective: 'Recall key formulas and definitions from memory, then verify against your chapter notes.',
    completionRule: 'revision_self',
  },
  RECOVER: {
    label: 'Recover',
    kind: 'Revision',
    defaultObjective: 'Revisit missed concepts and rework the exact steps where mistakes occurred.',
    completionRule: 'revision_self',
  },
  CHAPTER_QUIZ: {
    label: 'Chapter quiz',
    kind: 'Quiz',
    defaultObjective: 'Check conceptual clarity with the chapter assessment without hints.',
    completionRule: 'chapter_quiz_attempt',
  },
  PYQ_PRACTICE: {
    label: 'PYQ practice',
    kind: 'Past papers',
    defaultObjective: 'Solve authentic previous-year IAT questions and note recurring topic gaps.',
    completionRule: 'pyq_attempt',
  },
  FULL_MOCK: {
    label: 'Full mock',
    kind: 'Mock test',
    defaultObjective: 'Attempt a full 180-minute IAT paper under uninterrupted exam conditions.',
    completionRule: 'full_mock_submit',
  },
  MOCK_ANALYSIS: {
    label: 'Mock analysis',
    kind: 'Analysis',
    defaultObjective: 'Review subject scores, skipped questions and error patterns from your submitted mock.',
    completionRule: 'mock_review_self',
  },
  MIXED_REVISION: {
    label: 'Mixed revision',
    kind: 'Revision',
    defaultObjective: 'Practise mixed questions across studied chapters to strengthen retention.',
    completionRule: 'pyq_attempt',
  },
};

export interface SubjectWeightBreakdown {
  subject: Subject;
  weight: number;
  targetMinutes: number;
  scheduledMinutes: number;
  reasons: string[];
}

export interface EvidenceSummaryInput {
  subjectAccuracy?: Array<{ subject: string; attempts: number; accuracy: number }>;
  weakChapters?: Array<{ chapterId: string; severity?: string; attempts?: number; totalQuestions?: number }>;
}

/**
 * Timezone-safe Asia/Kolkata calendar date key (YYYY-MM-DD).
 * Works consistently across browser and Node regardless of machine timezone.
 */
export function istDateKey(input: Date | number | string = new Date()): string {
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) {
    return istDateKey(new Date());
  }
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const year = parts.find(p => p.type === 'year')?.value ?? '1970';
  const month = parts.find(p => p.type === 'month')?.value ?? '01';
  const day = parts.find(p => p.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

export function isFutureDateKey(sessionDateKey: string, todayIstKey = istDateKey()): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(sessionDateKey) && sessionDateKey > todayIstKey;
}

export function extractDateKeyFromMarkKey(markKey: string): string | null {
  const match = /^(\d{4}-\d{2}-\d{2}):/.exec(String(markKey || ''));
  return match ? match[1] : null;
}

export function addDaysToDateKey(key: string, delta: number): string {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return [
    dt.getUTCFullYear(),
    String(dt.getUTCMonth() + 1).padStart(2, '0'),
    String(dt.getUTCDate()).padStart(2, '0'),
  ].join('-');
}

export interface PlanPreferencesForWeighting {
  dailyHours: number;
  stream: string;
  currentStage: 'STARTING' | 'MIDWAY' | 'REVISION';
  weakSubject: Subject | '';
  strongSubject: Subject | '';
  weakTopicHurdle: string;
  targetInstitute?: string;
  targetAir?: string;
}

export interface SlotSpec {
  day: number; // 0 = Mon .. 6 = Sun
  slot: number;
  minutes: number;
  fixedActivity?: ActivityType;
}

const DAILY_SLOT_PATTERNS: Record<number, number[]> = {
  3: [60, 60, 60],
  5: [90, 75, 75, 60],
  8: [120, 105, 90, 90, 75],
};

/**
 * Splits weekly minutes cleanly into realistic study blocks across Mon–Sun.
 * Keeps daily sums strictly equal to dailyHours * 60 with integer minutes.
 */
export function buildWeeklySlotBlueprint(
  dailyHours: number,
  currentStage: 'STARTING' | 'MIDWAY' | 'REVISION',
): {
  subjectSlots: SlotSpec[];
  fixedSlots: SlotSpec[];
  subjectMinutesPool: number;
  assessmentMinutesPool: number;
} {
  const pattern = DAILY_SLOT_PATTERNS[dailyHours] ?? DAILY_SLOT_PATTERNS[5];
  const subjectSlots: SlotSpec[] = [];
  const fixedSlots: SlotSpec[] = [];

  // Choose how many Mon-Sat tail slots become PYQ_PRACTICE or MIXED_REVISION based on stage & hours.
  const pyqDays =
    dailyHours === 3
      ? currentStage === 'REVISION'
        ? [1, 3, 5] // 3h PYQ
        : currentStage === 'MIDWAY'
          ? [1, 3, 5] // 3h PYQ
          : [1, 4] // 2h PYQ
      : dailyHours === 5
        ? currentStage === 'REVISION'
          ? [0, 2, 4, 5] // 4h PYQ + 1h Sun PYQ + 3h Mock + 1h Analysis = 9h (+ 1h mixed revision = 10h)
          : currentStage === 'MIDWAY'
            ? [1, 3, 4, 5] // 4h PYQ + 1h Sun PYQ + 3h Mock + 1h Analysis = 9h
            : [1, 3, 5] // 3h PYQ + 1h Sun PYQ + 3h Mock + 1h Analysis = 8h
        : currentStage === 'REVISION'
          ? [0, 1, 2, 3, 4, 5] // 6*75m = 7.5h PYQ/mixed
          : currentStage === 'MIDWAY'
            ? [1, 2, 3, 4, 5] // 5*75m = 6.25h
            : [1, 3, 5]; // 3*75m = 3.75h

  for (let day = 0; day < 6; day++) {
    pattern.forEach((minutes, slot) => {
      const isLast = slot === pattern.length - 1;
      if (isLast && pyqDays.includes(day)) {
        const isMixedRev =
          currentStage === 'REVISION' &&
          ((dailyHours === 5 && day === 4) || (dailyHours === 8 && day === 2) || (dailyHours === 3 && day === 5));
        fixedSlots.push({
          day,
          slot,
          minutes,
          fixedActivity: isMixedRev ? 'MIXED_REVISION' : 'PYQ_PRACTICE',
        });
      } else {
        subjectSlots.push({ day, slot, minutes });
      }
    });
  }

  // Sunday assessment block — exact sum equals dailyHours * 60.
  if (dailyHours === 3) {
    fixedSlots.push({ day: 6, slot: 0, minutes: 180, fixedActivity: 'FULL_MOCK' });
  } else if (dailyHours === 5) {
    fixedSlots.push(
      { day: 6, slot: 0, minutes: 180, fixedActivity: 'FULL_MOCK' },
      { day: 6, slot: 1, minutes: 60, fixedActivity: 'MOCK_ANALYSIS' },
      { day: 6, slot: 2, minutes: 60, fixedActivity: 'PYQ_PRACTICE' },
    );
  } else {
    fixedSlots.push(
      { day: 6, slot: 0, minutes: 180, fixedActivity: 'FULL_MOCK' },
      { day: 6, slot: 1, minutes: 60, fixedActivity: 'MOCK_ANALYSIS' },
      { day: 6, slot: 2, minutes: 90, fixedActivity: 'MIXED_REVISION' },
      { day: 6, slot: 3, minutes: 90, fixedActivity: 'PYQ_PRACTICE' },
      { day: 6, slot: 4, minutes: 60, fixedActivity: 'PYQ_PRACTICE' },
    );
  }

  const subjectMinutesPool = subjectSlots.reduce((s, b) => s + b.minutes, 0);
  const assessmentMinutesPool = fixedSlots.reduce((s, b) => s + b.minutes, 0);
  return { subjectSlots, fixedSlots, subjectMinutesPool, assessmentMinutesPool };
}

/**
 * Computes transparent, evidence-aware subject priority weights and integer target minutes.
 * Never classifies an unassessed chapter as weak, and never drops any IAT subject to zero.
 */
export function computeSubjectWeights(
  prefs: PlanPreferencesForWeighting,
  subjectMinutesPool: number,
  library: Library,
  evidence?: EvidenceSummaryInput,
): SubjectWeightBreakdown[] {
  const weights = new Map<Subject, number>();
  const reasons = new Map<Subject, string[]>();

  for (const subject of SUBJECT_LIST) {
    weights.set(subject, 100);
    reasons.set(subject, []);
  }

  const add = (subject: Subject, delta: number, reason: string) => {
    weights.set(subject, (weights.get(subject) ?? 100) + delta);
    reasons.get(subject)?.push(reason);
  };

  // 1. Academic background adjustments
  if (prefs.stream === 'PCB') {
    add('Mathematics', 35, 'Additional Mathematics foundation time for PCB background');
    add('Biology', -5, 'Biology is already within your school stream');
  } else if (prefs.stream === 'PCM') {
    add('Biology', 35, 'Additional Biology concept and recall time for PCM background');
    add('Mathematics', -5, 'Mathematics is already within your school stream');
  }

  // 2. Explicit focus subject
  if (prefs.weakSubject && SUBJECT_LIST.includes(prefs.weakSubject)) {
    add(prefs.weakSubject, 40, `Selected focus subject (${prefs.weakSubject})`);
  }

  // 3. Explicit strongest subject (maintenance only — never assumed mastered)
  if (
    prefs.strongSubject &&
    SUBJECT_LIST.includes(prefs.strongSubject) &&
    prefs.strongSubject !== prefs.weakSubject
  ) {
    add(prefs.strongSubject, -30, `Maintenance allocation for self-reported strongest subject`);
  }

  // 4. Verified academic evidence (gated so 1 incorrect answer cannot hijack the week)
  const dueBySubject = new Map<Subject, number>();
  for (const rev of library.reviews) {
    if (rev.due) {
      dueBySubject.set(rev.entry.subject, (dueBySubject.get(rev.entry.subject) ?? 0) + 1);
    }
  }
  for (const subject of SUBJECT_LIST) {
    const dueCount = dueBySubject.get(subject) ?? 0;
    if (dueCount > 0) {
      add(subject, Math.min(20, dueCount * 10), `${dueCount} due revision${dueCount > 1 ? 's' : ''} from attempt history`);
    }
  }

  const weakCountsBySubject = new Map<Subject, number>();
  const chapterById = new Map(LESSONS_DATA.map(c => [c.id, c]));
  for (const entry of library.entries) {
    const q = entry.quiz;
    const isSufficientWeak =
      q &&
      q.attemptCount >= 1 &&
      q.state === 'WEAK';
    if (isSufficientWeak) {
      weakCountsBySubject.set(entry.subject, (weakCountsBySubject.get(entry.subject) ?? 0) + 1);
    }
  }
  for (const w of evidence?.weakChapters ?? []) {
    const ch = chapterById.get(w.chapterId);
    const hasVolume = (w.totalQuestions ?? 0) >= 5 || (w.attempts ?? 0) >= 2;
    if (ch && hasVolume && ['critical', 'high', 'moderate'].includes(w.severity || '')) {
      weakCountsBySubject.set(ch.subject, Math.max(1, weakCountsBySubject.get(ch.subject) ?? 0));
    }
  }
  for (const subject of SUBJECT_LIST) {
    const wc = weakCountsBySubject.get(subject) ?? 0;
    if (wc > 0) {
      add(subject, Math.min(35, 15 + wc * 10), `${wc} weak chapter${wc > 1 ? 's' : ''} identified by assessments`);
    }
  }

  for (const row of evidence?.subjectAccuracy ?? []) {
    const subj = SUBJECT_LIST.find(s => s.toLowerCase() === row.subject.toLowerCase());
    if (!subj || row.attempts < 1) continue;
    if (row.accuracy < 50) {
      add(subj, 20, `Measured mock accuracy ${Math.round(row.accuracy)}%`);
    } else if (row.accuracy >= 80 && row.attempts >= 2) {
      add(subj, -15, `Strong measured mock accuracy (${Math.round(row.accuracy)}%)`);
    }
  }

  // 5. Hard floor so every IAT subject stays meaningfully active
  for (const subject of SUBJECT_LIST) {
    weights.set(subject, Math.max(45, weights.get(subject) ?? 45));
  }

  const totalWeight = Array.from(weights.values()).reduce((sum, w) => sum + w, 0);
  // Guarantee exact integer minutes summing to subjectMinutesPool via largest-remainder.
  const exact = SUBJECT_LIST.map(subject => {
    const weight = weights.get(subject)!;
    const raw = (subjectMinutesPool * weight) / totalWeight;
    const floored = Math.floor(raw);
    return { subject, weight, floored, rem: raw - floored };
  });
  let remaining = subjectMinutesPool - exact.reduce((s, e) => s + e.floored, 0);
  const byRem = [...exact].sort((a, b) => b.rem - a.rem || b.weight - a.weight);
  let ri = 0;
  while (remaining > 0) {
    byRem[ri % byRem.length].floored += 1;
    remaining -= 1;
    ri += 1;
  }
  const targetMap = new Map(exact.map(e => [e.subject, e.floored]));

  return SUBJECT_LIST.map(subject => ({
    subject,
    weight: weights.get(subject)!,
    targetMinutes: targetMap.get(subject)!,
    scheduledMinutes: 0,
    reasons: reasons.get(subject) ?? [],
  }));
}

/**
 * Assigns each Mon–Sat subject slot to a subject so scheduled minutes match
 * dynamic targets closely while spreading subjects smoothly across days.
 */
export function assignSubjectsToSlots(
  subjectSlots: SlotSpec[],
  breakdowns: SubjectWeightBreakdown[],
): Map<string, Subject> {
  const scheduled = new Map<Subject, number>(SUBJECT_LIST.map(s => [s, 0]));
  const targets = new Map<Subject, number>(breakdowns.map(b => [b.subject, b.targetMinutes]));
  const weightOrder = [...breakdowns].sort((a, b) => b.weight - a.weight).map(b => b.subject);
  const daySubjects = new Map<number, Subject[]>();
  const assignment = new Map<string, Subject>();

  // Guarantee every subject appears at least once whenever >= 4 slots exist.
  const orderedSlots = [...subjectSlots].sort((a, b) => a.day - b.day || a.slot - b.slot);
  const mustInclude = subjectSlots.length >= 4 ? new Set<Subject>(SUBJECT_LIST) : new Set<Subject>();

  for (let i = 0; i < orderedSlots.length; i++) {
    const spec = orderedSlots[i];
    const slotKey = `${spec.day}:${spec.slot}`;
    const usedToday = daySubjects.get(spec.day) ?? [];
    const remainingSlots = orderedSlots.length - i;

    const candidates = SUBJECT_LIST.filter(subject => {
      // If we still need to place missing subjects in the final slots, force them in.
      if (mustInclude.size >= remainingSlots && !mustInclude.has(subject)) return false;
      return true;
    });

    // Prefer subjects not already scheduled today unless the highest-priority subject needs two blocks.
    const scored = candidates.map(subject => {
      const deficit = (targets.get(subject) ?? 0) - (scheduled.get(subject) ?? 0);
      const countToday = usedToday.filter(s => s === subject).length;
      const sameAsPrev = usedToday.length > 0 && usedToday[usedToday.length - 1] === subject ? 1 : 0;
      const missingBonus = mustInclude.has(subject) && i >= Math.floor(orderedSlots.length / 2) ? 180 : 0;
      const repeatPenalty = countToday * 180 + sameAsPrev * 320;
      return {
        subject,
        score: deficit + missingBonus - repeatPenalty,
        rank: weightOrder.indexOf(subject),
      };
    });
    scored.sort((a, b) => b.score - a.score || a.rank - b.rank);
    const chosen = scored[0].subject;

    assignment.set(slotKey, chosen);
    scheduled.set(chosen, (scheduled.get(chosen) ?? 0) + spec.minutes);
    mustInclude.delete(chosen);
    usedToday.push(chosen);
    daySubjects.set(spec.day, usedToday);
  }

  // Record exact scheduled minutes back onto breakdowns
  for (const b of breakdowns) {
    b.scheduledMinutes = scheduled.get(b.subject) ?? 0;
  }

  return assignment;
}

export interface PlannedBlockV2 {
  id: string;
  date: string;
  kind: LegacyKind;
  activityType: ActivityType;
  chapter?: string;
  subject?: Subject;
  minutes: number;
  objective: string;
  reason: string;
  completionRule: CompletionRule;
  isPracticeOnly?: boolean;
  practiceLabel?: string;
  practiceVariantNote?: string;
}

type ChapterTracker = {
  id: string;
  title: string;
  subject: Subject;
  locked: boolean;
  state: ChapterLearningState;
  learned: boolean; // either completed in DB or already scheduled LEARN this week
  quizzedThisWeek: boolean;
  revisedThisWeek: boolean;
  practisedThisWeek: boolean;
  recoveredThisWeek: boolean;
  continuedThisWeek: boolean;
  hasQuickMock: boolean;
  difficulty: LessonItem['difficulty'];
  priorityScore: number;
};

function difficultyRank(d: LessonItem['difficulty'], stage: 'STARTING' | 'MIDWAY' | 'REVISION'): number {
  if (stage === 'STARTING') {
    return d === 'Easy' ? 0 : d === 'Medium' ? 1 : 2;
  }
  return d === 'Hard' ? 0 : d === 'Medium' ? 1 : 2;
}

/**
 * Generates concise, honest rationale statements directly from actual scheduling decisions.
 */
export function buildPlanRationale(
  prefs: PlanPreferencesForWeighting,
  breakdowns: SubjectWeightBreakdown[],
  assessmentMinutes: number,
  evidence?: EvidenceSummaryInput,
  hasAnyVerifiedActivity = false,
): string[] {
  const lines: string[] = [];
  const bySubject = new Map(breakdowns.map(b => [b.subject, b]));
  const fmt = (m: number) => [m >= 60 && Math.floor(m / 60) + 'h', m % 60 && (m % 60) + 'm'].filter(Boolean).join(' ') || '0m';

  if (prefs.stream === 'PCB' && prefs.weakSubject === 'Mathematics') {
    const mathMin = bySubject.get('Mathematics')?.scheduledMinutes ?? 0;
    lines.push(
      `You're preparing from a PCB background and selected Mathematics as your focus. Your plan allocates ${fmt(mathMin)} to Mathematics foundations while maintaining Physics, Chemistry and Biology.`,
    );
  } else if (prefs.stream === 'PCM' && prefs.weakSubject === 'Biology') {
    const bioMin = bySubject.get('Biology')?.scheduledMinutes ?? 0;
    lines.push(
      `You're preparing from a PCM background and selected Biology as your focus. Your plan allocates ${fmt(bioMin)} to Biology concepts and recall while keeping PCM active.`,
    );
  } else if (prefs.stream === 'PCB') {
    lines.push(
      `Because Mathematics is outside your primary PCB stream, your plan includes extra Mathematics foundation time alongside Physics, Chemistry and Biology.`,
    );
  } else if (prefs.stream === 'PCM') {
    lines.push(
      `Because Biology is outside your primary PCM stream, your plan includes additional Biology concepts and recall practice alongside your regular PCM preparation.`,
    );
  }

  if (prefs.weakSubject && !(prefs.stream === 'PCB' && prefs.weakSubject === 'Mathematics') && !(prefs.stream === 'PCM' && prefs.weakSubject === 'Biology')) {
    const focusMin = bySubject.get(prefs.weakSubject)?.scheduledMinutes ?? 0;
    lines.push(
      `${prefs.weakSubject} is set as your focus subject and receives ${fmt(focusMin)} this week — the highest subject share.`,
    );
  }

  if (prefs.strongSubject) {
    const strongMin = bySubject.get(prefs.strongSubject)?.scheduledMinutes ?? 0;
    lines.push(
      `${prefs.strongSubject} is kept on a ${fmt(strongMin)} maintenance schedule so you stay sharp without over-allocating introductory lessons. It is not assumed mastered until verified by assessments.`,
    );
  }

  const weakEvidenceTitles = (evidence?.weakChapters ?? [])
    .filter(w => (w.totalQuestions ?? 0) >= 5 || (w.attempts ?? 0) >= 2)
    .map(w => LESSONS_DATA.find(l => l.id === w.chapterId)?.title)
    .filter(Boolean) as string[];
  if (weakEvidenceTitles.length > 0) {
    lines.push(
      `Your recent assessments highlight ${weakEvidenceTitles.slice(0, 2).join(' and ')} for targeted recovery and practice.`,
    );
  }

  lines.push(
    `Timed mocks, PYQs and analysis account for ${fmt(assessmentMinutes)} this week to match your ${
      prefs.currentStage === 'STARTING'
        ? 'Build foundations'
        : prefs.currentStage === 'MIDWAY'
          ? 'Practise by topic'
          : 'Revise & test'
    } stage.`,
  );

  if (!hasAnyVerifiedActivity) {
    lines.push(
      `Your first week is based on your study preferences. As you complete quizzes and full mocks, future suggestions will reflect your actual performance.`,
    );
  }

  return lines;
}

export interface GeneratedWeekResult {
  days: PlannedBlockV2[][];
  subjectTargets: Record<Subject, number>;
  assessmentMinutes: number;
  breakdowns: SubjectWeightBreakdown[];
  rationale: string[];
  plannerVersion: 2;
}

/**
 * Core Phase 2.1 deterministic weekly planner.
 * Never invents chapter IDs, never repeats introductory LEARN lessons in the same week,
 * never schedules completed chapters as new learning, and respects verified prerequisites.
 */
export function generateIntelligentWeek(
  prefs: PlanPreferencesForWeighting,
  mondayKey: string,
  library: Library,
  evidence?: EvidenceSummaryInput,
): GeneratedWeekResult {
  const blueprint = buildWeeklySlotBlueprint(prefs.dailyHours, prefs.currentStage);
  const breakdowns = computeSubjectWeights(prefs, blueprint.subjectMinutesPool, library, evidence);
  const slotSubjects = assignSubjectsToSlots(blueprint.subjectSlots, breakdowns);

  const hasAnyVerifiedActivity = Boolean(
    library.entries.some(e => e.done || (e.quiz?.attemptCount ?? 0) > 0) ||
      (evidence?.subjectAccuracy?.some(s => s.attempts > 0) ?? false) ||
      (evidence?.weakChapters?.length ?? 0) > 0,
  );

  const dueRevisionSet = new Set(library.reviews.filter(r => r.due).map(r => r.entry.id));
  const weakEvidenceSet = new Set(
    (evidence?.weakChapters ?? [])
      .filter(w => ((w.totalQuestions ?? 0) >= 5 || (w.attempts ?? 0) >= 2) && ['critical', 'high', 'moderate'].includes(w.severity || ''))
      .map(w => w.chapterId),
  );

  const trackers = new Map<string, ChapterTracker>();
  const coveredSet = new Set<string>();
  const catalogueOrder = new Map<string, number>();

  library.entries.forEach((entry, idx) => {
    catalogueOrder.set(entry.id, idx);
    const learningState = deriveChapterLearningState({
      done: entry.done,
      read: entry.read,
      opened: entry.opened,
      quiz: entry.quiz,
      revisionDue: dueRevisionSet.has(entry.id),
      hasSufficientWeakEvidence: weakEvidenceSet.has(entry.id),
    });
    const learned = entry.done || learningState === 'MASTERED' || learningState === 'PRACTICE_REQUIRED';
    if (learned) coveredSet.add(entry.id);
    trackers.set(entry.id, {
      id: entry.id,
      title: entry.title,
      subject: entry.subject,
      locked: entry.locked,
      state: learningState,
      learned,
      quizzedThisWeek: false,
      revisedThisWeek: false,
      practisedThisWeek: false,
      recoveredThisWeek: false,
      continuedThisWeek: false,
      hasQuickMock: hasVerifiedQuickMock(entry.id),
      difficulty: entry.difficulty,
      priorityScore: entry.priorityScore,
    });
  });

  // Track which day each chapter was first learned/scheduled so quizzes/revisions happen on a later day when possible.
  const learnedOnDay = new Map<string, number>();
  const usedLessonToday = new Map<number, Set<string>>();

  const subjectTrackers = (subject: Subject) =>
    Array.from(trackers.values()).filter(t => t.subject === subject);

  const sortUnstudied = (list: ChapterTracker[], subject: Subject) => {
    return [...list].sort((a, b) => {
      // Honour explicit focus chapter first inside focus subject
      if (prefs.weakTopicHurdle && prefs.weakSubject === subject) {
        if (a.id === prefs.weakTopicHurdle && b.id !== prefs.weakTopicHurdle) return -1;
        if (b.id === prefs.weakTopicHurdle && a.id !== prefs.weakTopicHurdle) return 1;
      }
      // Prefer prerequisite-satisfied chapters first
      const aPrereq = prerequisitesSatisfied(a.id, coveredSet) ? 0 : 1;
      const bPrereq = prerequisitesSatisfied(b.id, coveredSet) ? 0 : 1;
      if (aPrereq !== bPrereq) return aPrereq - bPrereq;

      if (prefs.currentStage === 'STARTING') {
        const dDiff = difficultyRank(a.difficulty, 'STARTING') - difficultyRank(b.difficulty, 'STARTING');
        if (dDiff !== 0) return dDiff;
        return (catalogueOrder.get(a.id) ?? 0) - (catalogueOrder.get(b.id) ?? 0);
      }
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      return (catalogueOrder.get(a.id) ?? 0) - (catalogueOrder.get(b.id) ?? 0);
    });
  };

  function pickSubjectBlock(subject: Subject, day: number, slot: number, minutes: number): PlannedBlockV2 {
    const dayKey = addDaysToDateKey(mondayKey, day);
    const idBase = `s_${mondayKey}_d${day}_${slot}`;
    const list = subjectTrackers(subject);
    const unlocked = list.filter(t => !t.locked);
    const isStrongMaintenance = prefs.strongSubject === subject && hasAnyVerifiedActivity;
    const todaySet = usedLessonToday.get(day) ?? new Set<string>();
    usedLessonToday.set(day, todaySet);

    const makeBlock = (
      t: ChapterTracker | undefined,
      activityType: ActivityType,
      objective: string,
      reason: string,
      extra?: Partial<PlannedBlockV2>,
    ): PlannedBlockV2 => {
      const meta = ACTIVITY_TYPE_META[activityType];
      if (t) todaySet.add(t.id);
      return {
        id: `${idBase}_${t ? t.id : subject.toLowerCase()}_${activityType.toLowerCase()}`,
        date: dayKey,
        kind: meta.kind,
        activityType,
        ...(t ? { chapter: t.id, subject: t.subject } : {}),
        minutes,
        objective,
        reason,
        completionRule: meta.completionRule,
        ...extra,
      };
    };

    // 1. Continue an unfinished lesson (only once per week per chapter)
    const toContinue = unlocked.find(
      t => t.state === 'IN_PROGRESS' && !t.continuedThisWeek && !todaySet.has(t.id),
    );
    if (toContinue) {
      toContinue.continuedThisWeek = true;
      toContinue.learned = true;
      coveredSet.add(toContinue.id);
      learnedOnDay.set(toContinue.id, day);
      return makeBlock(
        toContinue,
        'CONTINUE',
        `Finish the remaining sections of ${toContinue.title} and attempt its worked examples.`,
        `You already started ${toContinue.title} — finishing it builds momentum before moving ahead.`,
      );
    }

    // 2. Targeted recovery for genuinely weak chapters (requires sufficient evidence)
    const toRecover = unlocked.find(
      t => t.state === 'NEEDS_IMPROVEMENT' && !t.recoveredThisWeek && !todaySet.has(t.id),
    );
    if (toRecover) {
      toRecover.recoveredThisWeek = true;
      return makeBlock(
        toRecover,
        'RECOVER',
        `Rework missed concepts in ${toRecover.title} and retry weak question patterns without looking at solutions.`,
        `Recent assessments flagged ${toRecover.title} as needing improvement.`,
        {
          practiceVariantNote: 'Opens chapter notes for targeted review before retrying practice.',
        },
      );
    }

    // 3. Revision due from spaced-repetition queue (only on unlocked chapters)
    const toReviseDue = unlocked.find(
      t => t.state === 'REVISION_DUE' && !t.revisedThisWeek && !todaySet.has(t.id),
    );
    if (toReviseDue) {
      toReviseDue.revisedThisWeek = true;
      return makeBlock(
        toReviseDue,
        'REVISE',
        `Recall key formulas and concepts from ${toReviseDue.title}, then verify against chapter notes.`,
        `${toReviseDue.title} is due for review in your revision schedule.`,
        {
          practiceVariantNote: 'Uses the chapter lesson notes for active recall.',
        },
      );
    }

    // 4. Strongest subject maintenance (when verified activity exists) — quiz or revise instead of redundant intro lessons
    if (isStrongMaintenance) {
      const maintainQuiz = unlocked.find(
        t => t.learned && !t.quizzedThisWeek && !todaySet.has(t.id) && t.state !== 'MASTERED',
      );
      if (maintainQuiz) {
        maintainQuiz.quizzedThisWeek = true;
        return makeBlock(
          maintainQuiz,
          'CHAPTER_QUIZ',
          `Check speed and accuracy on ${maintainQuiz.title} with the chapter quiz.`,
          `Maintenance check for ${subject} so you keep accuracy high with concise practice.`,
        );
      }
      const maintainPractice = unlocked.find(t => t.learned && t.hasQuickMock && !t.practisedThisWeek && !todaySet.has(t.id));
      if (maintainPractice) {
        maintainPractice.practisedThisWeek = true;
        return makeBlock(
          maintainPractice,
          'PRACTISE',
          `Attempt the free 16-question practice set on ${maintainPractice.title} under steady pacing.`,
          `Focused maintenance practice for your strongest subject (${subject}).`,
          { isPracticeOnly: true, practiceLabel: '16-Q practice set · practice-only' },
        );
      }
    }

    // 5. Follow up an earlier LEARN/CONTINUE with a CHAPTER_QUIZ on a later day (never same day)
    const readyForQuiz = unlocked.find(t => {
      const learnedDay = learnedOnDay.get(t.id);
      const learnedEarlier = t.state === 'PRACTICE_REQUIRED' || (learnedDay !== undefined && learnedDay < day);
      return learnedEarlier && !t.quizzedThisWeek && !todaySet.has(t.id);
    });
    if (readyForQuiz && (prefs.currentStage !== 'STARTING' || (learnedOnDay.get(readyForQuiz.id) ?? -1) < day)) {
      readyForQuiz.quizzedThisWeek = true;
      return makeBlock(
        readyForQuiz,
        'CHAPTER_QUIZ',
        `Test your grasp of ${readyForQuiz.title} with the chapter quiz without hints.`,
        readyForQuiz.state === 'PRACTICE_REQUIRED'
          ? `You completed the lesson for ${readyForQuiz.title}; assess understanding with its quiz.`
          : `Follow-up check on ${readyForQuiz.title} after learning it earlier this week.`,
      );
    }

    // 6. Pick next unstudied unlocked chapter respecting prerequisites (never completed, never repeated LEARN)
    const unstudiedUnlocked = sortUnstudied(
      unlocked.filter(t => !t.learned && t.state === 'NOT_STARTED' && !todaySet.has(t.id)),
      subject,
    );
    if (unstudiedUnlocked.length > 0 && prefs.currentStage !== 'REVISION') {
      const next = unstudiedUnlocked[0];
      const unmet = getUnmetPrerequisites(next.id, coveredSet);
      next.learned = true;
      coveredSet.add(next.id);
      learnedOnDay.set(next.id, day);
      const focusNote =
        prefs.weakTopicHurdle === next.id
          ? `Prioritised because you selected ${next.title} as your focus chapter.`
          : unmet.length === 0
            ? prefs.stream === 'PCB' && subject === 'Mathematics'
              ? `Next Mathematics foundation chapter for your PCB preparation.`
              : prefs.stream === 'PCM' && subject === 'Biology'
                ? `Next Biology foundation chapter for your PCM preparation.`
                : `Next recommended chapter in ${subject} based on syllabus order.`
            : `Next available ${subject} chapter (review ${LESSONS_DATA.find(l => l.id === unmet[0])?.title ?? 'foundations'} alongside if needed).`;
      return makeBlock(
        next,
        'LEARN',
        `Learn core concepts, formulas and solved examples in ${next.title}.`,
        focusNote,
      );
    }

    // 7. In REVISION stage, favour REVISE of learned unlocked chapters before new LEARN chapters
    if (prefs.currentStage === 'REVISION') {
      const toRevise = unlocked.find(t => t.learned && !t.revisedThisWeek && !todaySet.has(t.id));
      if (toRevise) {
        toRevise.revisedThisWeek = true;
        return makeBlock(
          toRevise,
          'REVISE',
          `Recall core formulas and traps in ${toRevise.title}, then verify against chapter notes.`,
          `Revision-stage reinforcement for ${subject}.`,
          { practiceVariantNote: 'Uses the chapter lesson notes for active recall.' },
        );
      }
      if (unstudiedUnlocked.length > 0) {
        const next = unstudiedUnlocked[0];
        next.learned = true;
        coveredSet.add(next.id);
        learnedOnDay.set(next.id, day);
        return makeBlock(
          next,
          'LEARN',
          `Cover key high-yield concepts and examples in ${next.title}.`,
          `Remaining unstudied ${subject} chapter prioritised by exam importance.`,
        );
      }
    }

    // 8. Practice via verified free 16-Q Quick Mock on another chapter (avoids repeating intro LEARN on free tier!)
    const nextQuickMockOther = sortUnstudied(
      list.filter(
        t =>
          t.hasQuickMock &&
          !t.practisedThisWeek &&
          !todaySet.has(t.id) &&
          // Prefer unlocked chapters or distinct unpractised chapters for genuine variety
          (t.locked || !t.learned || (learnedOnDay.get(t.id) ?? -1) < day),
      ),
      subject,
    );
    // Prioritize unpractised unlocked chapter first, then prerequisite-ready distinct free Quick Mock sets
    const quickPick =
      nextQuickMockOther.find(t => !t.locked && !t.practisedThisWeek && (learnedOnDay.get(t.id) ?? -1) < day) ??
      nextQuickMockOther.find(t => !t.practisedThisWeek);
    if (quickPick) {
      quickPick.practisedThisWeek = true;
      const isProLessonNote = quickPick.locked
        ? 'Free 16-Q practice set (practice-only · full chapter lesson requires Pro).'
        : '16-Q practice set (practice-only · separate from lesson completion).';
      return makeBlock(
        quickPick,
        'PRACTISE',
        `Practise 16 IAT-style questions on ${quickPick.title} and review every solution immediately after submitting.`,
        quickPick.locked
          ? `Broadens ${subject} practice beyond your free starter lesson using an available free 16-question Quick Mock.`
          : `Application practice for ${quickPick.title} after studying the concept.`,
        {
          isPracticeOnly: true,
          practiceLabel: isProLessonNote,
        },
      );
    }

    // 9. Revise an already-learned unlocked chapter (only once per week per chapter, never same day as LEARN)
    const reviseFallback = unlocked.find(
      t => t.learned && !t.revisedThisWeek && !todaySet.has(t.id) && (learnedOnDay.get(t.id) ?? -1) < day,
    );
    if (reviseFallback) {
      reviseFallback.revisedThisWeek = true;
      return makeBlock(
        reviseFallback,
        'REVISE',
        `Write down key ideas and formulas from ${reviseFallback.title} without notes, then check gaps.`,
        `Spaced recall session on ${reviseFallback.title} after earlier study this week.`,
        { practiceVariantNote: 'Uses the chapter lesson notes for active recall.' },
      );
    }

    // 10. Honest mixed PYQ revision fallback (never fabricate another duplicate intro lesson!)
    return makeBlock(
      undefined,
      'MIXED_REVISION',
      `Practise mixed ${subject} previous-year IAT questions and review explanations for missed items.`,
      `All available ${subject} chapters already have dedicated sessions scheduled this week — mixed PYQs avoid repeating identical lessons.`,
      { subject },
    );
  }

  // Assemble all 7 days in exact slot order
  const days: PlannedBlockV2[][] = Array.from({ length: 7 }, () => []);
  const allSlots = [...blueprint.subjectSlots, ...blueprint.fixedSlots].sort(
    (a, b) => a.day - b.day || a.slot - b.slot,
  );

  for (const spec of allSlots) {
    const dayKey = addDaysToDateKey(mondayKey, spec.day);
    if (spec.fixedActivity) {
      const meta = ACTIVITY_TYPE_META[spec.fixedActivity];
      const reason =
        spec.fixedActivity === 'FULL_MOCK'
          ? 'Weekly full-length timed exam practice across all four IAT subjects.'
          : spec.fixedActivity === 'MOCK_ANALYSIS'
            ? 'Review your submitted mock immediately to capture error patterns and topic gaps.'
            : spec.fixedActivity === 'MIXED_REVISION'
              ? `Cumulative mixed practice suited to your ${prefs.currentStage === 'REVISION' ? 'Revise & test' : 'weekly'} schedule.`
              : 'Authentic previous-year IAT questions to build exam familiarity and pacing.';
      days[spec.day].push({
        id: `s_${mondayKey}_d${spec.day}_${spec.slot}_${spec.fixedActivity.toLowerCase()}`,
        date: dayKey,
        kind: meta.kind,
        activityType: spec.fixedActivity,
        minutes: spec.minutes,
        objective: meta.defaultObjective,
        reason,
        completionRule: meta.completionRule,
      });
    } else {
      const subject = slotSubjects.get(`${spec.day}:${spec.slot}`) ?? 'Physics';
      days[spec.day].push(pickSubjectBlock(subject, spec.day, spec.slot, spec.minutes));
    }
  }

  const subjectTargets = Object.fromEntries(
    breakdowns.map(b => [b.subject, b.scheduledMinutes]),
  ) as Record<Subject, number>;

  const rationale = buildPlanRationale(
    prefs,
    breakdowns,
    blueprint.assessmentMinutesPool,
    evidence,
    hasAnyVerifiedActivity,
  );

  return {
    days,
    subjectTargets,
    assessmentMinutes: blueprint.assessmentMinutesPool,
    breakdowns,
    rationale,
    plannerVersion: 2,
  };
}
