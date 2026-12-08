export interface ConceptMapSubConcept {
  id: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  isHighYield: boolean;
  formula?: string;
}

export interface ConceptMapModule {
  id: string;
  moduleNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  streamId: string;
  iconName: string;
  accentHex: string;
  accentBg: string;
  borderColor: string;
  readTabConceptIndex: number;
  keyFormula: string;
  examFrequency: 'Very High' | 'High' | 'Medium';
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  visualizerKey: 'PascalTriangleBinomialVisualizer' | 'PermutationCombinationComparisonVisualizer' | 'StarsAndBarsPartitionVisualizer' | 'GeneralTermMiddleTermVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Counting Principles & Factorials' | 'Permutations & Linear Arrangements' | 'Combinations & Groupings' | 'Binomial Theorem & Partitions';
  latex: string;
  variables: string;
  conditions: string;
  trap: string;
}

export interface ConceptBridge {
  id: string;
  sourceModule: string;
  targetChapter: string;
  relationship: string;
  takeaway: string;
}

export interface MicroChallenge {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const STREAMS = [
  {
    id: 'stream_a',
    title: 'Combinatorial Foundations, Permutations & Grouping',
    shortDesc: 'Product/Sum rules, factorial algebra, permutations with repetition, circular arrangements, and group divisions',
    accentColor: '#F59E0B',
    borderColor: '#D97706'
  },
  {
    id: 'stream_b',
    title: 'Advanced Partitions & The Binomial Expansion',
    shortDesc: 'Stars and bars, derangements, binomial theorem for positive integers, middle terms, and Pascal identities',
    accentColor: '#EC4899',
    borderColor: '#DB2777'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Fundamental Counting Principles & Factorials',
    shortTitle: 'Counting Principles',
    description:
      'Product Rule (sequential decisions) vs Sum Rule (disjoint cases), 0! = 1 definition, and Legendre formula for finding prime powers in n!.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.15)',
    borderColor: '#D97706',
    readTabConceptIndex: 0,
    keyFormula: 'N_{\\text{product}} = m \\times n, \\quad E_p(n!) = \\sum_{k=1}^\\infty \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'PermutationCombinationComparisonVisualizer',
    corePrinciples: [
      'Multiplication Rule applies when a composite task requires completing stage 1 AND stage 2 consecutively.',
      'Addition Rule applies when an outcome is achieved via mutually exclusive option 1 OR option 2.',
      'Legendre\'s formula computes the highest power of prime p dividing n! by summing floor quotients ⌊n/pᵏ⌋.'
    ],
    pitfalls: [
      'Applying the product rule to dependent, non-sequential events without updating available choices.',
      'Assuming Legendre\'s formula works for composite bases directly. Composite numbers must be factored into prime powers first.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Multiplication & Addition Principles',
        shortCue: 'AND corresponds to multiplication; OR corresponds to addition',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'N_{\\text{AND}} = m \\times n, \\quad N_{\\text{OR}} = m + n'
      },
      {
        id: 'c1_2',
        title: 'Factorial Algebra & Definition of 0!',
        shortCue: 'Recursive identity n! = n(n-1)!, whence 0! = 1',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '0! = 1, \\quad n! = n(n-1)!'
      },
      {
        id: 'c1_3',
        title: 'Legendre Prime Exponent Formula',
        shortCue: 'Summing floor quotients ⌊n/p⌋ + ⌊n/p²⌋ + ...',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'E_p(n!) = \\sum_{k=1}^\\infty \\lfloor n / p^k \\rfloor'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Permutations & Constrained Linear Arrangements',
    shortTitle: 'Permutations',
    description:
      'Arrangements of n distinct items taken r at a time (ⁿPᵣ), permutations with repeated items, string/gap methods, and circular arrangements.',
    streamId: 'stream_a',
    iconName: 'Activity',
    accentHex: '#10B981',
    accentBg: 'rgba(16,185,129,0.15)',
    borderColor: '#059669',
    readTabConceptIndex: 1,
    keyFormula: '{}^nP_r = \\frac{n!}{(n - r)!}, \\quad N_{\\text{repeat}} = \\frac{n!}{p! \\, q! \\, r!}, \\quad N_{\\text{circ}} = (n - 1)!',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'PermutationCombinationComparisonVisualizer',
    corePrinciples: [
      'Order matters in permutations: (A, B) ≠ (B, A). Linear arrangement of n distinct objects is n!.',
      'Permutations of n items with p, q, r identical objects of various types is n! / (p! q! r!).',
      'String Method: bind objects that must stay together into a single composite block. Gap Method: place unrestricted objects first, then arrange restricted items in the intervening gaps.'
    ],
    pitfalls: [
      'Circular permutations: If clockwise and counter-clockwise arrangements are indistinguishable (e.g., beads on a necklace), the count is (n-1)! / 2.',
      'Forgetting to multiply by internal permutations of tied blocks when using the string method.'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Linear Permutations ⁿPᵣ Formula',
        shortCue: 'Arrangement of r elements chosen from n distinct items',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '{}^nP_r = \\frac{n!}{(n-r)!}'
      },
      {
        id: 'c2_2',
        title: 'Permutations with Repetition & Identical Objects',
        shortCue: 'Dividing by factorials of identical element frequencies',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'N = \\frac{n!}{p! \\, q! \\, r!}'
      },
      {
        id: 'c2_3',
        title: 'String Method, Gap Method & Circular Rings',
        shortCue: 'Constrained separation vs together rules, (n-1)!',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'N_{\\text{necklace}} = \\frac{(n-1)!}{2}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Combinations, Selections & Group Divisions',
    shortTitle: 'Combinations & Groups',
    description:
      'Unordered selections ⁿCᵣ, complementary symmetry ⁿCᵣ = ⁿCₙ₋ᵣ, Pascal identity, dividing (m+n+p)! items into unequal vs equal groups.',
    streamId: 'stream_a',
    iconName: 'Grid',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56,189,248,0.15)',
    borderColor: '#0284C7',
    readTabConceptIndex: 2,
    keyFormula: '{}^nC_r = \\frac{n!}{r!(n - r)!}, \\quad N_{\\text{equal groups}} = \\frac{(mn)!}{(m!)^n \\, n!}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'PermutationCombinationComparisonVisualizer',
    corePrinciples: [
      'Combinations count unordered subsets: {A, B} = {B, A}. Hence, ⁿCᵣ = ⁿPᵣ / r!.',
      'Complementary Selection: Selecting r items to include is equivalent to choosing (n - r) items to exclude: ⁿCᵣ = ⁿCₙ₋ᵣ.',
      'When dividing mn distinct items into n groups of equal size m, divide by n! to eliminate the permutation among anonymous groups.'
    ],
    pitfalls: [
      'Dividing into groups vs distributing to persons: Division into n equal groups divides by n!; distributing to n distinct persons multiplies back by n!.',
      'Assuming ⁿCᵣ + ⁿCᵣ₋₁ = ⁿCᵣ₊₁. The correct Pascal identity increases the upper index: ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Combinations Formula & Symmetry Axiom',
        shortCue: 'Unordered subset selections, ⁿCᵣ = ⁿCₙ₋ᵣ',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '{}^nC_r = \\frac{n!}{r!(n-r)!}'
      },
      {
        id: 'c3_2',
        title: 'Pascal Combinatorial Recurrence',
        shortCue: 'ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}'
      },
      {
        id: 'c3_3',
        title: 'Division & Distribution into Groups',
        shortCue: 'Unequal groups (m+n)!/(m!n!) vs equal groups /(p!)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'N_{\\text{distribute}} = \\frac{(mn)!}{(m!)^n \\, n!} \\times n! = \\frac{(mn)!}{(m!)^n}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Stars & Bars, Non-Negative Partitions & Derangements',
    shortTitle: 'Partitions & Derangements',
    description:
      'Distributing n identical items into k distinct boxes (x₁ + ... + xₖ = n), multiset coefficients, and the de Montmort derangement formula Dₙ.',
    streamId: 'stream_b',
    iconName: 'Network',
    accentHex: '#A855F7',
    accentBg: 'rgba(168,85,247,0.15)',
    borderColor: '#9333EA',
    readTabConceptIndex: 3,
    keyFormula: 'N_{\\ge 0} = \\binom{n + k - 1}{k - 1}, \\quad D_n = n! \\sum_{r=0}^n \\frac{(-1)^r}{r!}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'StarsAndBarsPartitionVisualizer',
    corePrinciples: [
      'Stars and Bars partitions n identical objects into k distinct variables: Non-negative integer solutions (xᵢ ≥ 0) is ⁿ⁺ᵏ⁻¹Cₖ₋₁.',
      'Strictly positive integer solutions (xᵢ ≥ 1) is ⁿ⁻¹Cₖ₋₁ (substituting yᵢ = xᵢ - 1 ≥ 0).',
      'Derangements count permutations where NO element appears in its original position: D₁=0, D₂=1, D₃=2, D₄=9, D₅=44.'
    ],
    pitfalls: [
      'Confusing identical items into distinct bins (Stars & Bars) with distinct items into distinct bins (kⁿ).',
      'Applying the strictly positive formula when zero is allowed. Always confirm whether variables can be 0.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Non-Negative vs Positive Integer Solutions',
        shortCue: 'ⁿ⁺ᵏ⁻¹Cₖ₋₁ for xᵢ ≥ 0; ⁿ⁻¹Cₖ₋₁ for xᵢ ≥ 1',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'x_1 + \\dots + x_k = n \\implies N = \\binom{n+k-1}{k-1}'
      },
      {
        id: 'c4_2',
        title: 'Derangement Formula (de Montmort)',
        shortCue: 'Dₙ = n!(1 - 1/1! + 1/2! - ... + (-1)ⁿ/n!)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'D_n = (n-1)(D_{n-1} + D_{n-2})'
      },
      {
        id: 'c4_3',
        title: 'Inclusion-Exclusion in Combinatorics',
        shortCue: 'Surjective function counting & grid paths',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'N_{\\text{onto}} = \\sum_{r=0}^n (-1)^r \\binom{n}{r} (n-r)^m'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'The Binomial Theorem for Positive Integral Indices',
    shortTitle: 'Binomial Expansion',
    description:
      'Algebraic expansion of (x + a)ⁿ, general term Tᵣ₊₁ = ⁿCᵣ xⁿ⁻ʳ aʳ, single middle term (n even) vs two middle terms (n odd), and numerically greatest terms.',
    streamId: 'stream_b',
    iconName: 'GitBranch',
    accentHex: '#EC4899',
    accentBg: 'rgba(236,72,153,0.15)',
    borderColor: '#DB2777',
    readTabConceptIndex: 4,
    keyFormula: '(x + a)^n = \\sum_{r=0}^n \\binom{n}{r} x^{n-r} a^r, \\quad T_{r+1} = \\binom{n}{r} x^{n-r} a^r',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'GeneralTermMiddleTermVisualizer',
    corePrinciples: [
      'The expansion of (x + a)ⁿ contains exactly (n + 1) terms. The sum of powers of x and a in each term is always n.',
      'General term: Tᵣ₊₁ = ⁿCᵣ xⁿ⁻ʳ aʳ. Note that the r-th term from the end equals the (n - r + 2)-th term from the beginning.',
      'Middle term: If n is even, there is 1 middle term T_{n/2 + 1}. If n is odd, there are 2 middle terms: T_{(n+1)/2} and T_{(n+3)/2}.'
    ],
    pitfalls: [
      'Writing the r-th term as ⁿCᵣ xⁿ⁻ʳ aʳ. The r-th term is Tᵣ = ⁿCᵣ₋₁ xⁿ⁻ʳ⁺¹ aʳ⁻¹; the formula ⁿCᵣ xⁿ⁻ʳ aʳ corresponds to Tᵣ₊₁!',
      'Sign errors in (x - a)ⁿ: Terms alternate in sign as (-1)ʳ ⁿCᵣ xⁿ⁻ʳ aʳ.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Binomial Theorem Statement & Proof by Induction',
        shortCue: '(x + a)ⁿ = Σ ⁿCᵣ xⁿ⁻ʳ aʳ with (n+1) terms',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '(x + a)^n = \\sum_{r=0}^n \\binom{n}{r} x^{n-r} a^r'
      },
      {
        id: 'c5_2',
        title: 'General Term Tᵣ₊₁ & Independent of x Term',
        shortCue: 'Equate net power of x to zero to find constant term',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'T_{r+1} = \\binom{n}{r} x^{n-r} a^r'
      },
      {
        id: 'c5_3',
        title: 'Middle Term Analysis & Greatest Coefficients',
        shortCue: 'Single middle term (n even) vs twin middle terms (n odd)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'r_{\\text{even}} = n/2, \\quad r_{\\text{odd}} = \\frac{n-1}{2}, \\frac{n+1}{2}'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Binomial Identities, Pascal Lattices & Modular Arithmetic',
    shortTitle: 'Identities & Modulo',
    description:
      'Sum and alternating sum of binomial coefficients, differentiation/integration of (1+x)ⁿ, and modular arithmetic remainder applications.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#EAB308',
    accentBg: 'rgba(234,179,8,0.15)',
    borderColor: '#CA8A04',
    readTabConceptIndex: 5,
    keyFormula: '\\sum_{r=0}^n \\binom{n}{r} = 2^n, \\quad \\sum_{r=0}^n (-1)^r \\binom{n}{r} = 0, \\quad (1 + x)^n \\equiv 1 + nx \\pmod{x^2}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'PascalTriangleBinomialVisualizer',
    corePrinciples: [
      'Setting x = 1 in (1 + x)ⁿ yields C₀ + C₁ + ... + Cₙ = 2ⁿ. Setting x = -1 yields C₀ - C₁ + C₂ - ... = 0.',
      'Sum of even coefficients equals sum of odd coefficients: C₀ + C₂ + C₄ + ... = C₁ + C₃ + C₅ + ... = 2ⁿ⁻¹.',
      'Divisibility & Remainder: Express the base as a multiple of the divisor plus a small remainder (e.g., 7ⁿ = (8 - 1)ⁿ or (1 + 6)ⁿ) and expand binomially.'
    ],
    pitfalls: [
      'Assuming remainder can be negative: In modular arithmetic, remainder r must satisfy 0 ≤ r < divisor. If remainder is -3 modulo 25, the actual remainder is 25 - 3 = 22.',
      'Differentiating binomial expansions without accounting for limits or shifting index from r=1.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Sum & Alternating Sum of Binomial Coefficients',
        shortCue: 'Σ Cᵣ = 2ⁿ, Σ (-1)ʳ Cᵣ = 0, even/odd sum = 2ⁿ⁻¹',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'C_0 + C_2 + C_4 + \\dots = C_1 + C_3 + C_5 + \\dots = 2^{n-1}'
      },
      {
        id: 'c6_2',
        title: 'Calculus of Binomial Series (d/dx & ∫)',
        shortCue: 'Σ r ⁿCᵣ = n 2ⁿ⁻¹ and Σ ⁿCᵣ/(r+1) = (2ⁿ⁺¹ - 1)/(n+1)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sum_{r=1}^n r \\binom{n}{r} = n 2^{n-1}'
      },
      {
        id: 'c6_3',
        title: 'Divisibility & Remainder Theorem via Modulo',
        shortCue: 'Finding last digits and remainders using (1 + k·m)ⁿ',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '(1 + k)^n = 1 + n k + \\binom{n}{2} k^2 + \\dots \\equiv 1 \\pmod k'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Permutation of Distinct Elements',
    category: 'Permutations & Linear Arrangements',
    latex: '{}^nP_r = \\frac{n!}{(n - r)!}',
    variables: 'n: total distinct items, r: number of items arranged in order',
    conditions: '0 ≤ r ≤ n, items are distinct.',
    trap: 'ⁿP₀ = 1, ⁿPₙ = n!. Order matters strictly: (A, B) ≠ (B, A).'
  },
  {
    id: 'f2',
    name: 'Permutation with Repetition / Identical Items',
    category: 'Permutations & Linear Arrangements',
    latex: 'N = \\frac{n!}{p! \\, q! \\, r!}',
    variables: 'n: total elements, p, q, r: counts of identical objects of each kind',
    conditions: 'p + q + r + ... = n.',
    trap: 'Every identical group must have its own factorial in the denominator.'
  },
  {
    id: 'f3',
    name: 'Combination & Complementary Selection',
    category: 'Combinations & Groupings',
    latex: '{}^nC_r = \\frac{n!}{r!(n - r)!}, \\quad {}^nC_r = {}^nC_{n - r}',
    variables: 'n: total items, r: items selected without order',
    conditions: '0 ≤ r ≤ n.',
    trap: 'Choosing r items to include is mathematically identical to choosing (n-r) items to exclude.'
  },
  {
    id: 'f4',
    name: "Pascal's Combinatorial Recurrence",
    category: 'Combinations & Groupings',
    latex: '\\binom{n}{r} + \\binom{n}{r - 1} = \\binom{n + 1}{r}',
    variables: 'n, r positive integers with r ≤ n',
    conditions: 'Notice the top index increases by 1: n ➔ n+1.',
    trap: 'ⁿCᵣ + ⁿCᵣ₋₁ ≠ ⁿCᵣ₊₁. The upper index must increase by 1!'
  },
  {
    id: 'f5',
    name: 'Stars & Bars Non-Negative Partition Law',
    category: 'Binomial Theorem & Partitions',
    latex: 'x_1 + x_2 + \\dots + x_k = n \\implies N = \\binom{n + k - 1}{k - 1}',
    variables: 'n identical items, k distinct bins, xᵢ ≥ 0',
    conditions: 'Non-negative integer solutions.',
    trap: 'For strictly positive integers (xᵢ ≥ 1), the formula is ⁿ⁻¹Cₖ₋₁.'
  },
  {
    id: 'f6',
    name: 'Derangement Formula (de Montmort)',
    category: 'Binomial Theorem & Partitions',
    latex: 'D_n = n! \\sum_{r=0}^n \\frac{(-1)^r}{r!} = (n - 1)(D_{n - 1} + D_{n - 2})',
    variables: 'n: total objects deranged away from their natural positions',
    conditions: 'n ≥ 1 integer.',
    trap: 'D₁ = 0, D₂ = 1, D₃ = 2, D₄ = 9, D₅ = 44. As n ➔ ∞, Dₙ/n! ➔ 1/e ≈ 0.3678.'
  },
  {
    id: 'f7',
    name: 'Binomial Theorem Expansion & General Term',
    category: 'Binomial Theorem & Partitions',
    latex: '(x + a)^n = \\sum_{r=0}^n \\binom{n}{r} x^{n - r} a^r, \\quad T_{r + 1} = \\binom{n}{r} x^{n - r} a^r',
    variables: 'n: positive integer index, Tᵣ₊₁: (r+1)-th term',
    conditions: 'Valid for all positive integers n.',
    trap: 'The r-th term is Tᵣ = ⁿCᵣ₋₁ xⁿ⁻ʳ⁺¹ aʳ⁻¹. Do not forget the index offset by 1.'
  },
  {
    id: 'f8',
    name: 'Sum of Binomial Coefficients Identities',
    category: 'Binomial Theorem & Partitions',
    latex: '\\sum_{r=0}^n \\binom{n}{r} = 2^n, \\quad \\sum_{r=0}^n (-1)^r \\binom{n}{r} = 0',
    variables: 'Binomial coefficients Cᵣ of degree n',
    conditions: 'n is a positive integer.',
    trap: 'Even terms sum = Odd terms sum = 2ⁿ / 2 = 2ⁿ⁻¹.'
  },
  {
    id: 'f9',
    name: 'Legendre Prime Exponent in Factorials',
    category: 'Counting Principles & Factorials',
    latex: 'E_p(n!) = \\left\\lfloor \\frac{n}{p} \\right\\rfloor + \\left\\lfloor \\frac{n}{p^2} \\right\\rfloor + \\left\\lfloor \\frac{n}{p^3} \\right\\rfloor + \\dots',
    variables: 'p: prime number, n: integer, ⌊·⌋: greatest integer',
    conditions: 'p MUST be a prime number. Truncates when pᵏ > n.',
    trap: 'To find trailing zeros of n!, compute E₅(n!) since powers of 2 always exceed powers of 5.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Combinations & Grouping',
    targetChapter: 'Probability & Distributions',
    relationship: 'Hypergeometric and Binomial probability distributions P(X=k) = ⁿCₖ pᵏ (1-p)ⁿ⁻ᵏ directly compute success combinations over total outcomes.',
    takeaway: 'Combinatorics forms the foundational sample space measure for classical probability.'
  },
  {
    id: 'b2',
    sourceModule: 'Binomial Expansion',
    targetChapter: 'Calculus & Power Series',
    relationship: 'The Binomial Theorem generalizes to negative/fractional exponents via Taylor/Maclaurin series: (1+x)ᵅ = 1 + αx + α(α-1)x²/2! + ...',
    takeaway: 'Polynomial binomial expansions are the finite truncation of general analytic power series.'
  },
  {
    id: 'b3',
    sourceModule: 'Pascal Identities',
    targetChapter: 'Linear Algebra & Matrices',
    relationship: 'Pascal matrices (lower/upper triangular matrices formed by binomial coefficients) have determinant 1 and satisfy Cholesky LU factorizations.',
    takeaway: 'Combinatorial recurrence mirrors matrix triangular transformations.'
  },
  {
    id: 'b4',
    sourceModule: 'Permutations with Repetition',
    targetChapter: 'Thermodynamics & Statistical Mechanics',
    relationship: 'The Boltzmann entropy formula S = k_B ln(W) computes microstates W as multinomial permutations N! / (n₁! n₂! ... nₖ!).',
    takeaway: 'Statistical mechanics entropy is the logarithmic measure of identical-particle combinations.'
  },
  {
    id: 'b5',
    sourceModule: 'Modular Arithmetic via Binomials',
    targetChapter: 'Number Theory & Cryptography',
    relationship: "Expanding (a + b)ᵖ ≡ aᵖ + bᵖ (mod p) leads directly to Fermat's Little Theorem aᵖ ≡ a (mod p) for prime p.",
    takeaway: 'Binomial coefficient divisibility p | ᵖCᵣ for 1 ≤ r ≤ p-1 is the cornerstone of modular arithmetic.'
  },
  {
    id: 'b6',
    sourceModule: 'Stars and Bars',
    targetChapter: 'Quantum Statistics (Bose-Einstein)',
    relationship: 'Distributing n identical bosons into k degenerate quantum energy states follows exactly the Stars and Bars partition ⁿ⁺ᵏ⁻¹Cₖ₋₁.',
    takeaway: 'Quantum Bose-Einstein distribution is identical to classical multiset integer partitioning.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'What is the number of trailing zeros in the decimal expansion of 100! ?',
    options: ['20', '24', '25', '28'],
    correctIndex: 1,
    explanation:
      'Trailing zeros are generated by factors of 10 = 2 × 5. In 100!, factors of 2 are abundant, so the number of zeros is determined strictly by the exponent of 5, given by Legendre\'s formula: E₅(100!) = ⌊100/5⌋ + ⌊100/25⌋ + ⌊100/125⌋ = 20 + 4 + 0 = 24 trailing zeros.',
    topicTag: "Legendre's Formula & Factorials"
  },
  {
    id: 'mc2',
    question:
      'In how many ways can 5 distinct letters be placed into 5 directed envelopes such that EXACTLY 1 letter goes into its correct envelope?',
    options: ['44', '45', '60', '120'],
    correctIndex: 1,
    explanation:
      'First, choose which 1 letter is placed in its correct envelope: ⁵C₁ = 5 ways. The remaining 4 letters must ALL be placed in incorrect envelopes, which is a derangement of 4 items: D₄ = 4!(1 - 1/1! + 1/2! - 1/3! + 1/4!) = 24(1/2 - 1/6 + 1/24) = 12 - 4 + 1 = 9. Total ways = ⁵C₁ × D₄ = 5 × 9 = 45 ways.',
    topicTag: 'Derangements & Selection'
  },
  {
    id: 'mc3',
    question:
      'What is the remainder when 7¹⁰³ is divided by 25?',
    options: ['7', '14', '18', '21'],
    correctIndex: 2,
    explanation:
      'Write 7¹⁰³ = 7 × (7²)⁵¹ = 7 × (49)⁵¹ = 7 × (50 - 1)⁵¹. Using the binomial expansion of (50 - 1)⁵¹: every term contains 50 except the last term (-1)⁵¹ = -1. Thus, (50 - 1)⁵¹ = 25k - 1. Multiplying by 7: 7¹⁰³ = 7(25k - 1) = 25m - 7. Since remainders must be non-negative: -7 ≡ 25 - 7 = 18 (mod 25). Remainder is 18.',
    topicTag: 'Modular Arithmetic via Binomial Expansion'
  },
  {
    id: 'mc4',
    question:
      'What is the number of non-negative integer solutions to the equation x₁ + x₂ + x₃ + x₄ = 12 such that x₁ ≥ 1, x₂ ≥ 2, x₃ ≥ 0, and x₄ ≥ 0?',
    options: ['220', '165', '286', '715'],
    correctIndex: 0,
    explanation:
      'Substitute y₁ = x₁ - 1 ≥ 0 and y₂ = x₂ - 2 ≥ 0. Then the equation becomes (y₁ + 1) + (y₂ + 2) + x₃ + x₄ = 12 ⟹ y₁ + y₂ + x₃ + x₄ = 12 - 3 = 9, where all four variables are non-negative integers. Using Stars & Bars: N = ⁿ⁺ᵏ⁻¹Cₖ₋₁ with n = 9 and k = 4. Total = ⁹⁺⁴⁻¹C₄₋₁ = ¹²C₃ = (12 × 11 × 10) / (3 × 2 × 1) = 220 solutions.',
    topicTag: 'Constrained Stars & Bars'
  },
  {
    id: 'mc5',
    question:
      'In the expansion of (x + 1/x)¹⁰, which term is independent of x, and what is its value?',
    options: [
      'Term T₅ = 210',
      'Term T₆ = 252',
      'Term T₇ = 210',
      'Term T₁₁ = 1'
    ],
    correctIndex: 1,
    explanation:
      'The general term is Tᵣ₊₁ = ¹⁰Cᵣ x¹⁰⁻ʳ (1/x)ʳ = ¹⁰Cᵣ x¹⁰⁻²ʳ. For the term to be independent of x, the exponent must be zero: 10 - 2r = 0 ⟹ r = 5. Therefore, the term is T₅₊₁ = T₆. Its value is ¹⁰C₅ = (10 × 9 × 8 × 7 × 6) / (5 × 4 × 3 × 2 × 1) = 252.',
    topicTag: 'Binomial General Term & Term Independent of x'
  }
];
