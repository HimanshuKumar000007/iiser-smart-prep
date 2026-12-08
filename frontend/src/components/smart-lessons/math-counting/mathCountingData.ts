export interface ConceptData {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  estimatedMinutes: number;
  sectionsCount: number;
}

export type MathCountingModuleMeta = ConceptData;

export const CONCEPTS: ConceptData[] = [
  {
    id: 1,
    slug: 'fundamental-counting-principles',
    title: 'Fundamental Principles of Counting',
    shortTitle: 'Counting Principles',
    category: 'Foundations',
    description: 'Rule of Sum, Rule of Product, multi-stage decision trees, independent choices, and repetition conditions.',
    estimatedMinutes: 20,
    sectionsCount: 9,
  },
  {
    id: 2,
    slug: 'factorials-foundations',
    title: 'Factorials and Counting Foundations',
    shortTitle: 'Factorials',
    category: 'Foundations',
    description: 'Factorial definition, recursive structure, 0! = 1 proof, Legendre formula for prime powers, and trailing zeros.',
    estimatedMinutes: 22,
    sectionsCount: 9,
  },
  {
    id: 3,
    slug: 'permutations-derivation',
    title: 'Permutations — Derivation and Applications',
    shortTitle: 'Permutations',
    category: 'Arrangements',
    description: 'Linear arrangements of distinct objects, slot-filling derivation of nPr, boundary cases, and arrangements with repetition.',
    estimatedMinutes: 25,
    sectionsCount: 9,
  },
  {
    id: 4,
    slug: 'special-permutations',
    title: 'Special Permutations and Restricted Arrangements',
    shortTitle: 'Restricted Arrangements',
    category: 'Arrangements',
    description: 'Multinomial arrangements with identical items, Together block method, Separated gap method, and circular seating.',
    estimatedMinutes: 26,
    sectionsCount: 9,
  },
  {
    id: 5,
    slug: 'combinations-derivation',
    title: 'Combinations — Derivation and Applications',
    shortTitle: 'Combinations',
    category: 'Selections',
    description: 'Unordered selections, derivation of nCr from nPr, symmetry nCr = nCn-r, and geometric applications (diagonals, triangles).',
    estimatedMinutes: 24,
    sectionsCount: 9,
  },
  {
    id: 6,
    slug: 'connections-perm-comb',
    title: 'Connections Between Permutations and Combinations',
    shortTitle: 'Decision Framework',
    category: 'Advanced Counting',
    description: 'Master decision flowchart, group division with equal/unequal sizes, Stars and Bars (Beggar method), and derangements.',
    estimatedMinutes: 28,
    sectionsCount: 9,
  },
  {
    id: 7,
    slug: 'binomial-theorem-intro',
    title: 'Binomial Theorem for Positive Integral Indices',
    shortTitle: 'Binomial Theorem',
    category: 'Binomial Foundations',
    description: 'Combinatorial selection proof, full expansion of (a+b)^n and (a-b)^n, symmetric terms, and total term count n+1.',
    estimatedMinutes: 24,
    sectionsCount: 9,
  },
  {
    id: 8,
    slug: 'pascals-triangle-properties',
    title: "Pascal's Triangle and Binomial Coefficient Properties",
    shortTitle: "Pascal's Triangle",
    category: 'Binomial Properties',
    description: "Pascal identity nCr + nCr-1 = n+1Cr, row sums 2^n, alternating sums, odd/even subsets, and the Hockey Stick identity.",
    estimatedMinutes: 26,
    sectionsCount: 9,
  },
  {
    id: 9,
    slug: 'general-term-middle-terms',
    title: 'General Term and Middle Terms',
    shortTitle: 'General & Middle Terms',
    category: 'Binomial Analytics',
    description: 'General term Tr+1 formula, term independent of x, single vs double middle terms, and numerically greatest term.',
    estimatedMinutes: 28,
    sectionsCount: 9,
  },
  {
    id: 10,
    slug: 'binomial-applications',
    title: 'Applications of the Binomial Theorem',
    shortTitle: 'Applications & Synthesis',
    category: 'Synthesis & Applications',
    description: 'Small-x approximations (1+x)^n ≈ 1+nx, remainder and divisibility arithmetic, negative/rational indices, and Grand Chapter Synthesis.',
    estimatedMinutes: 28,
    sectionsCount: 9,
  },
];

export const MATH_COUNTING_MODULES = CONCEPTS;
