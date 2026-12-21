import { LESSONS_DATA, type LessonItem } from '../../data/lessons';

export type Subject = LessonItem['subject'];

/**
 * Verified chapters that do NOT have an AVAILABLE variant-1 Quick Mock set in
 * backend/data/quickMockCatalog.json (guarded by unit test).
 */
export const NO_QUICK_MOCK_IDS: ReadonlySet<string> = new Set([
  'chem_env',
  'chem_solid_state',
  'chem_surface',
  'chem_gen_principles',
  'chem_biomolecules',
  'math_stats',
  'math_limits',
  'math_integ',
]);

const LESSON_ID_SET = new Set(LESSONS_DATA.map(l => l.id));

export function hasVerifiedQuickMock(chapterId?: string | null): boolean {
  if (!chapterId || !LESSON_ID_SET.has(chapterId)) return false;
  return !NO_QUICK_MOCK_IDS.has(chapterId);
}

/**
 * Pedagogical prerequisite graph mapped strictly to real IDs in LESSONS_DATA.
 * Only direct foundational dependencies are listed so students build concepts in order.
 */
export const CHAPTER_PREREQUISITES: Readonly<Record<string, readonly string[]>> = {
  // Physics
  phy_motion_plane: ['phy_motion_straight'],
  phy_mechanics: ['phy_motion_straight'],
  phy_work_energy: ['phy_mechanics'],
  phy_rotation: ['phy_work_energy'],
  phy_gravitation: ['phy_mechanics'],
  phy_thermo: ['phy_thermal'],
  phy_kinetic_theory: ['phy_thermal'],
  phy_waves: ['phy_oscillations'],
  phy_potential_cap: ['phy_electrostatics'],
  phy_moving_charges: ['phy_current_elec'],
  phy_em_induction: ['phy_moving_charges'],
  phy_ac: ['phy_em_induction'],
  phy_wave_optics: ['phy_ray_optics'],
  phy_atoms: ['phy_dual_nature'],
  phy_nuclei: ['phy_atoms'],

  // Chemistry
  chem_atom_struct: ['chem_basic_concepts'],
  chem_bonding: ['chem_periodic', 'chem_atom_struct'],
  chem_coord: ['chem_df_block', 'chem_bonding'],
  chem_eq: ['chem_thermo'],
  chem_electrochemistry: ['chem_redox', 'chem_thermo'],
  chem_hydrocarbons: ['chem_org_basics'],
  chem_haloalkanes: ['chem_hydrocarbons'],
  chem_alcohol: ['chem_haloalkanes'],
  chem_aldehyde: ['chem_alcohol'],
  chem_amines: ['chem_org_basics'],

  // Mathematics
  math_complex: ['math_sets'],
  math_perm_comb: ['math_sets'],
  math_limits_deriv: ['math_sets', 'math_trig'],
  math_limits: ['math_limits_deriv'],
  math_diff: ['math_limits_deriv'],
  math_integ_basics: ['math_diff'],
  math_integ: ['math_integ_basics'],
  math_diff_eq: ['math_integ_basics'],
  math_3d_geo: ['math_vec'],

  // Biology
  bio_plant_physio: ['bio_cell'],
  bio_human_physio: ['bio_cell'],
  bio_genetics: ['bio_cell', 'bio_reproduction'],
  bio_biotech: ['bio_genetics'],
};

export function getUnmetPrerequisites(chapterId: string, knownCoveredIds: ReadonlySet<string>): string[] {
  const reqs = CHAPTER_PREREQUISITES[chapterId];
  if (!reqs || reqs.length === 0) return [];
  return reqs.filter(id => !knownCoveredIds.has(id));
}

export function prerequisitesSatisfied(chapterId: string, knownCoveredIds: ReadonlySet<string>): boolean {
  return getUnmetPrerequisites(chapterId, knownCoveredIds).length === 0;
}

export type ChapterLearningState =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'LEARNED'
  | 'PRACTICE_REQUIRED'
  | 'REVISION_DUE'
  | 'NEEDS_IMPROVEMENT'
  | 'MASTERED';

export interface ChapterStateInput {
  done: boolean;
  read: number;
  opened: number;
  quiz?: {
    attemptCount?: number;
    latestAttemptAccuracy?: number;
    masteryScore?: number;
    state?: string;
    totalQuestions?: number;
  };
  revisionDue?: boolean;
  hasSufficientWeakEvidence?: boolean;
}

/**
 * Maps real, verified SmartPrep chapter activity into one consistent learning state.
 * Chapters with zero quiz attempts are never classified as weak/needs improvement.
 */
export function deriveChapterLearningState(input: ChapterStateInput): ChapterLearningState {
  const attempts = Number(input.quiz?.attemptCount ?? 0);
  const quizState = input.quiz?.state;

  if (input.hasSufficientWeakEvidence || (attempts > 0 && quizState === 'WEAK')) {
    return 'NEEDS_IMPROVEMENT';
  }
  if (input.revisionDue) {
    return 'REVISION_DUE';
  }
  if (attempts > 0 && quizState === 'MASTERED') {
    return 'MASTERED';
  }
  if (input.done && attempts === 0) {
    return 'PRACTICE_REQUIRED';
  }
  if (input.done) {
    return 'LEARNED';
  }
  if (input.opened > 0 || input.read > 0) {
    return 'IN_PROGRESS';
  }
  return 'NOT_STARTED';
}
