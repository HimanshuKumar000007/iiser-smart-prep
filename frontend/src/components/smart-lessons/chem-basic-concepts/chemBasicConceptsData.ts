export type ChemCh1Group = 'Part A · Foundations' | 'Part B · Mole & Composition' | 'Part C · Reactions & Stoichiometry';

export interface ChemCh1ModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  group: ChemCh1Group;
  readTimeMinutes: number;
}

export const CHEM_CH1_MODULES: ChemCh1ModuleMeta[] = [
  {
    id: 'm01-matter',
    moduleNumber: 1,
    slug: 'matter-and-nature',
    shortTitle: 'Matter',
    title: 'Matter and Its Nature',
    subtitle: 'Particulate matter, solid/liquid/gas states, pure substances vs. mixtures, physical/chemical changes, and 3-level Chemistry.',
    group: 'Part A · Foundations',
    readTimeMinutes: 11,
  },
  {
    id: 'm02-atoms-molecules',
    moduleNumber: 2,
    slug: 'atoms-and-molecules',
    shortTitle: 'Atoms & Molecules',
    title: 'Atoms, Molecules, Elements and Compounds',
    subtitle: 'Element symbols, Co vs. CO capitalization, atomicity, molecular vs. ionic formula units, and subscripts vs. coefficients.',
    group: 'Part A · Foundations',
    readTimeMinutes: 11,
  },
  {
    id: 'm03-chemical-laws',
    moduleNumber: 3,
    slug: 'laws-of-chemical-combination',
    shortTitle: 'Chemical Laws',
    title: 'Laws of Chemical Combination',
    subtitle: 'Conservation of mass, definite proportions, multiple proportions, Gay-Lussac gaseous volumes, and Avogadro’s law.',
    group: 'Part A · Foundations',
    readTimeMinutes: 12,
  },
  {
    id: 'm04-daltons-theory',
    moduleNumber: 4,
    slug: 'daltons-atomic-theory',
    shortTitle: "Dalton's Theory",
    title: "Dalton's Atomic Theory and Modern Interpretation",
    subtitle: 'Historical postulates, how atomic rearrangement explains combination laws, isotopes, isobars, and modern atomic identity.',
    group: 'Part A · Foundations',
    readTimeMinutes: 11,
  },
  {
    id: 'm05-atomic-masses',
    moduleNumber: 5,
    slug: 'atomic-molecular-masses',
    shortTitle: 'Atomic Masses',
    title: 'Atomic, Molecular and Formula-Unit Masses',
    subtitle: 'Unified mass unit u (¹²C/12), isotopic-abundance weighted averages, molecular & hydrate mass parsing, and formula units.',
    group: 'Part B · Mole & Composition',
    readTimeMinutes: 13,
  },
  {
    id: 'm06-mole-concept',
    moduleNumber: 6,
    slug: 'mole-concept',
    shortTitle: 'Mole Concept',
    title: 'Mole Concept and Avogadro Constant',
    subtitle: 'Modern exact SI Avogadro constant N_A, specified elementary entities, molecules vs. constituent atoms, and ionic counts.',
    group: 'Part B · Mole & Composition',
    readTimeMinutes: 13,
  },
  {
    id: 'm07-mole-conversions',
    moduleNumber: 7,
    slug: 'mole-conversions',
    shortTitle: 'Mole Conversions',
    title: 'Molar Mass and Mass–Mole–Particle Relationships',
    subtitle: 'Master identity n = m/M = N/N_A, single-entity mass, bidirectional conversions, and ideal-gas molar volume conditions.',
    group: 'Part B · Mole & Composition',
    readTimeMinutes: 13,
  },
  {
    id: 'm08-composition',
    moduleNumber: 8,
    slug: 'percentage-composition',
    shortTitle: 'Composition',
    title: 'Percentage Composition of Compounds',
    subtitle: 'Elemental mass percentage, mass fraction, mass % vs. atom-count %, sample element mass, and hydrate water percentage.',
    group: 'Part B · Mole & Composition',
    readTimeMinutes: 11,
  },
  {
    id: 'm09-chemical-formulae',
    moduleNumber: 9,
    slug: 'empirical-molecular-formulae',
    shortTitle: 'Chemical Formulae',
    title: 'Empirical and Molecular Formulae',
    subtitle: 'Relative mole ratios, whole-number scaling (×2, ×3, ×4), molecular multiplier k = M_M / M_E, and combustion analysis link.',
    group: 'Part C · Reactions & Stoichiometry',
    readTimeMinutes: 14,
  },
  {
    id: 'm10-equations',
    moduleNumber: 10,
    slug: 'chemical-equations',
    shortTitle: 'Equations',
    title: 'Chemical Equations and Balancing',
    subtitle: 'State symbols, elemental atom conservation, preserving subscripts vs. coefficients, inspection, and algebraic balancing.',
    group: 'Part C · Reactions & Stoichiometry',
    readTimeMinutes: 12,
  },
  {
    id: 'm11-stoichiometry',
    moduleNumber: 11,
    slug: 'stoichiometry',
    shortTitle: 'Stoichiometry',
    title: 'Stoichiometric Calculations',
    subtitle: 'Balanced mole ratios, mass–mass and mass–particle pipelines, gaseous volume ratios, percentage purity, and reaction extent ξ.',
    group: 'Part C · Reactions & Stoichiometry',
    readTimeMinutes: 14,
  },
  {
    id: 'm12-limiting-reagent',
    moduleNumber: 12,
    slug: 'limiting-reagent',
    shortTitle: 'Limiting Reagent',
    title: 'Limiting Reagent, Excess Reagent and Reaction Yield',
    subtitle: 'Maximum reaction extent ξ_max = min(nᵢ/νᵢ), remaining excess amounts, theoretical vs. actual yield, and % yield vs. % purity.',
    group: 'Part C · Reactions & Stoichiometry',
    readTimeMinutes: 14,
  },
];

export const CONCEPTS = CHEM_CH1_MODULES;
