export interface MathSeqModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
}

export const MATH_SEQ_MODULES: MathSeqModuleMeta[] = [
  {
    id: 'm1-seq-foundations',
    moduleNumber: 1,
    slug: 'sequence-foundations',
    shortTitle: 'Sequence Foundations',
    title: 'Fundamentals of Sequences and Series',
    subtitle: 'Understanding numerical patterns, explicit/recursive rules, partial sums, and sigma notation.',
    readTimeMinutes: 10,
  },
  {
    id: 'm2-ap',
    moduleNumber: 2,
    slug: 'arithmetic-progressions',
    shortTitle: 'Arithmetic Progression',
    title: 'Arithmetic Progressions and General Terms',
    subtitle: 'Constant differences, linear discrete patterns, symmetric terms, and AM insertion.',
    readTimeMinutes: 11,
  },
  {
    id: 'm3-ap-series',
    moduleNumber: 3,
    slug: 'arithmetic-series',
    shortTitle: 'Arithmetic Series',
    title: 'Sum of Finite Arithmetic Series',
    subtitle: 'Forward-reverse pairing derivation, sigma proofs, signed area bars, and sum recovery.',
    readTimeMinutes: 11,
  },
  {
    id: 'm4-gp',
    moduleNumber: 4,
    slug: 'geometric-progressions',
    shortTitle: 'Geometric Progression',
    title: 'Geometric Progressions and General Terms',
    subtitle: 'Constant multipliers, all seven ratio regimes, multiple-root awareness, and GM insertion.',
    readTimeMinutes: 11,
  },
  {
    id: 'm5-gp-series',
    moduleNumber: 5,
    slug: 'finite-gp-series',
    shortTitle: 'Finite GP Series',
    title: 'Sum of Finite Geometric Series',
    subtitle: 'Shifted cancellation derivation, r = 1 / 0 / -1 edge cases, and power sums.',
    readTimeMinutes: 11,
  },
  {
    id: 'm6-infinite-gp',
    moduleNumber: 6,
    slug: 'infinite-gp-series',
    shortTitle: 'Infinite GP Series',
    title: 'Infinite Geometric Series and Convergence',
    subtitle: 'Convergence iff |r| < 1, alternating oscillation, remainder error bounds, and repeating decimals.',
    readTimeMinutes: 13,
  },
  {
    id: 'm7-am-gm',
    moduleNumber: 7,
    slug: 'am-gm',
    shortTitle: 'AM & GM',
    title: 'Arithmetic Mean, Geometric Mean and AM–GM Relation',
    subtitle: 'Algebraic and semicircle altitude proofs of A ≥ G, equality conditions, and optimization.',
    readTimeMinutes: 12,
  },
  {
    id: 'm8-special-series',
    moduleNumber: 8,
    slug: 'special-series',
    shortTitle: 'Special Series',
    title: 'Summation of Natural Numbers, Squares and Cubes',
    subtitle: 'Staircase rectangles, cubic telescoping, nested triangular-square proofs, and linearity.',
    readTimeMinutes: 13,
  },
];

export const CONCEPTS = MATH_SEQ_MODULES;
