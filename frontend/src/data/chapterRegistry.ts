import { LESSONS_DATA, type LessonItem } from './lessons';

export type QuickMockMatchType = 'exact' | 'alias_chapter' | 'closest_chapter' | 'unavailable';

export interface QuickMockTargetResolution {
  requestedChapterId: string;
  requestedChapterTitle: string;
  targetChapterId: string | null;
  targetChapterTitle: string | null;
  subject: LessonItem['subject'] | null;
  matchType: QuickMockMatchType;
  isAvailable: boolean;
  isFreeStarterSet: boolean;
  note: string;
}

export interface ChapterRegistryEntry {
  chapterId: string;
  chapterTitle: string;
  subject: LessonItem['subject'] | null;
  lessonRoute: string | null;
  lessonAccessible: boolean;
  quickMock: QuickMockTargetResolution;
}

const EXTRA_CHAPTER_ALIASES: Record<string, string> = {
  math_algebra: 'math_complex',
  phy_motion_2d: 'phy_motion_plane',
  'applications of integrals': 'math_integ',
  'application of integrals': 'math_integ',
  'integration & applications': 'math_integ_basics',
  'integration and applications': 'math_integ_basics',
  'continuity and differentiability': 'math_limits',
  'limits & continuity': 'math_limits_deriv',
  'statistics, probability & lp': 'math_prob',
  statistics: 'math_stats',
};

const QUICK_MOCK_FALLBACK_MAP: Record<
  string,
  { targetChapterId: string | null; matchType: QuickMockMatchType; note: string }
> = {
  math_integ: {
    targetChapterId: 'math_integ_basics',
    matchType: 'alias_chapter',
    note: 'Applications of Integrals is covered inside Integration & Applications (4 complete sets available).',
  },
  math_limits: {
    targetChapterId: 'math_limits_deriv',
    matchType: 'alias_chapter',
    note: 'Continuity & Differentiability practice is grouped inside Limits & Continuity.',
  },
  math_stats: {
    targetChapterId: 'math_prob',
    matchType: 'alias_chapter',
    note: 'Statistics practice is included inside Statistics, Probability & LP (4 complete sets available).',
  },
  chem_biomolecules: {
    targetChapterId: 'chem_aldehyde',
    matchType: 'closest_chapter',
    note: 'No dedicated Biomolecules quick mock exists yet — showing closest organic Chemistry practice.',
  },
  chem_surface: {
    targetChapterId: 'chem_kinetics',
    matchType: 'closest_chapter',
    note: 'No dedicated Surface Chemistry quick mock exists yet — showing closest reaction kinetics practice.',
  },
  chem_solid_state: {
    targetChapterId: 'chem_solutions',
    matchType: 'closest_chapter',
    note: 'No dedicated Solid State quick mock exists yet — showing closest physical Chemistry practice.',
  },
  chem_gen_principles: {
    targetChapterId: 'chem_df_block',
    matchType: 'closest_chapter',
    note: 'No dedicated Metallurgy quick mock exists yet — showing closest d- and f-Block Chemistry practice.',
  },
  chem_env: {
    targetChapterId: null,
    matchType: 'unavailable',
    note: 'No dedicated Environmental Chemistry quick mock set is available yet. Revise the chapter lesson or take a full mock.',
  },
};

const FREE_LESSON_IDS = new Set(['phy_units', 'chem_basic_concepts', 'math_sets', 'bio_diversity']);

const LESSON_BY_ID = new Map<string, LessonItem>(LESSONS_DATA.map((l) => [l.id, l]));
const TITLE_TO_ID = new Map<string, string>(
  LESSONS_DATA.map((l) => [l.title.trim().toLowerCase(), l.id]),
);

export function normalizeRegistryChapterId(raw?: string | null): string {
  if (!raw) return '';
  const trimmed = String(raw).trim();
  const stripped = trimmed.replace(/^lesson_/, '');
  const lower = stripped.toLowerCase();
  if (EXTRA_CHAPTER_ALIASES[stripped]) return EXTRA_CHAPTER_ALIASES[stripped];
  if (EXTRA_CHAPTER_ALIASES[lower]) return EXTRA_CHAPTER_ALIASES[lower];
  if (LESSON_BY_ID.has(stripped)) return stripped;
  const byTitle = TITLE_TO_ID.get(lower);
  return byTitle || stripped;
}

export function resolveQuickMockPracticeTarget(
  chapterOrTitle?: string | null,
  _isPro = false,
): QuickMockTargetResolution {
  const canonicalId = normalizeRegistryChapterId(chapterOrTitle);
  const requestedLesson = canonicalId ? LESSON_BY_ID.get(canonicalId) : undefined;
  const requestedTitle = requestedLesson?.title || canonicalId || String(chapterOrTitle || '');
  const fallback = canonicalId ? QUICK_MOCK_FALLBACK_MAP[canonicalId] : undefined;

  if (fallback) {
    const targetLesson = fallback.targetChapterId ? LESSON_BY_ID.get(fallback.targetChapterId) : undefined;
    const isAvailable = Boolean(fallback.targetChapterId && targetLesson);
    return {
      requestedChapterId: canonicalId,
      requestedChapterTitle: requestedTitle,
      targetChapterId: fallback.targetChapterId,
      targetChapterTitle: targetLesson?.title || fallback.targetChapterId,
      subject: requestedLesson?.subject || targetLesson?.subject || null,
      matchType: fallback.matchType,
      isAvailable,
      isFreeStarterSet: isAvailable,
      note: fallback.note,
    };
  }

  if (requestedLesson) {
    return {
      requestedChapterId: canonicalId,
      requestedChapterTitle: requestedTitle,
      targetChapterId: canonicalId,
      targetChapterTitle: requestedLesson.title,
      subject: requestedLesson.subject,
      matchType: 'exact',
      isAvailable: true,
      isFreeStarterSet: true,
      note: 'Dedicated quick mock practice sets are available for this chapter.',
    };
  }

  return {
    requestedChapterId: canonicalId,
    requestedChapterTitle: requestedTitle,
    targetChapterId: null,
    targetChapterTitle: null,
    subject: null,
    matchType: 'unavailable',
    isAvailable: false,
    isFreeStarterSet: false,
    note: 'No dedicated quick mock set exists for this topic yet.',
  };
}

export function resolveChapterEntry(
  chapterOrTitle?: string | null,
  isPro = false,
): ChapterRegistryEntry {
  const canonicalId = normalizeRegistryChapterId(chapterOrTitle);
  const lesson = canonicalId ? LESSON_BY_ID.get(canonicalId) : undefined;
  const quickMock = resolveQuickMockPracticeTarget(canonicalId, isPro);
  const lessonAccessible = Boolean(lesson) && (isPro || FREE_LESSON_IDS.has(canonicalId));
  return {
    chapterId: canonicalId,
    chapterTitle: lesson?.title || canonicalId,
    subject: lesson?.subject || quickMock.subject || null,
    lessonRoute: lesson ? `smart_lessons:${canonicalId}` : null,
    lessonAccessible,
    quickMock,
  };
}
