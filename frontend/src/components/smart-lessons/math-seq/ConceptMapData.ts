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
  visualizerKey: 'APGPGrowthComparisonVisualizer' | 'InfiniteGPSumVisualizer' | 'AmGmInequalityVisualizer' | 'SpecialSeriesVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Arithmetic Progressions' | 'Geometric Progressions' | 'Means & Inequalities' | 'Special Power Sums';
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
    title: 'Linear & Exponential Progressions (AP & GP)',
    shortDesc: 'Arithmetic general term and series sums, geometric multiplication factors, and infinite series convergence',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Means, Inequalities & Summation Algebra',
    shortDesc: 'AM and GM insertions, fundamental AM–GM inequality, optimization, and special power sums (∑n, ∑n², ∑n³)',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Arithmetic Progressions & Finite Series Sum',
    shortTitle: 'Arithmetic Progressions',
    description: 'Constant common difference d, general term a_n = a + (n - 1)d, Gauss pairing derivation of sum S_n = (n/2)[2a + (n - 1)d], and recovering terms via a_n = S_n - S_{n-1}.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 1,
    keyFormula: 'a_n = a + (n - 1)d, \\quad S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'APGPGrowthComparisonVisualizer',
    corePrinciples: [
      'Constant difference: a_n - a_{n-1} = d for all n ≥ 2.',
      'Symmetric terms sum to constant: a_k + a_{n-k+1} = a_1 + a_n = 2a + (n - 1)d.',
      'General term can always be extracted from partial sum function: a_n = S_n - S_{n-1}.'
    ],
    pitfalls: [
      'Assuming S_n formula applies when n is not an integer.',
      'Using a_n = S_n - S_{n-1} for n = 1 without verifying a₁ = S₁.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'AP General Term & Constant Difference',
        shortCue: 'a_n = a + (n - 1)d',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'a_n = a + (n - 1)d'
      },
      {
        id: 'c1_2',
        title: 'Finite Arithmetic Series Sum',
        shortCue: 'S_n = (n/2)(first + last)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'S_n = \\frac{n}{2}(a + l)'
      },
      {
        id: 'c1_3',
        title: 'Term Recovery: a_n = S_n - S_{n-1}',
        shortCue: 'Quadratic S_n implies linear AP general term',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'a_n = S_n - S_{n-1}'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Geometric Progressions & Finite GP Sum',
    shortTitle: 'Geometric Progressions',
    description: 'Constant multiplier ratio r, general term a_n = a r^{n-1}, telescoping cancellation derivation of finite sum S_n = a(1 - r^n)/(1 - r), and product of symmetric terms.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.1)',
    borderColor: 'rgba(14, 165, 233, 0.3)',
    readTabConceptIndex: 3,
    keyFormula: 'a_n = a r^{n-1}, \\quad S_n = \\frac{a(1 - r^n)}{1 - r} \\quad (r \\ne 1)',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'APGPGrowthComparisonVisualizer',
    corePrinciples: [
      'Constant growth ratio: a_{n+1} / a_n = r for all non-zero terms.',
      'Product of equidistant symmetric terms is invariant: a_k · a_{n-k+1} = a_1 · a_n.',
      'When r = 1, the GP is constant and sum is simply S_n = na.'
    ],
    pitfalls: [
      'Using the rational formula when r = 1 (division by zero; S_n = na).',
      'Sign errors when common ratio is negative r < 0 (alternating sign series).'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'GP General Term & Multiplier Ratio',
        shortCue: 'a_n = a r^{n-1}',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'a_n = a r^{n-1}'
      },
      {
        id: 'c2_2',
        title: 'Finite GP Series Sum Formula',
        shortCue: 'S_n = a(1 - rⁿ) / (1 - r)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'S_n = \\frac{a(1 - r^n)}{1 - r}'
      },
      {
        id: 'c2_3',
        title: 'Product Invariance of Symmetric Terms',
        shortCue: 'a_k · a_{n-k+1} = a · a_n',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: 'a_k a_{n-k+1} = a_1 a_n'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Infinite Geometric Series & Convergence',
    shortTitle: 'Infinite GP & Convergence',
    description: 'Limiting behavior of geometric series as n → ∞, strict convergence criterion |r| < 1, sum to infinity S_∞ = a/(1 - r), divergence for |r| ≥ 1, and repeating decimals.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.1)',
    borderColor: 'rgba(56, 189, 248, 0.3)',
    readTabConceptIndex: 5,
    keyFormula: 'S_\\infty = \\lim_{n \\to \\infty} S_n = \\frac{a}{1 - r} \\iff |r| < 1',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'InfiniteGPSumVisualizer',
    corePrinciples: [
      'An infinite geometric series converges if and only if |r| < 1, because lim_{n→∞} rⁿ = 0.',
      'If |r| ≥ 1, the series diverges to ±∞ or oscillates without limit.',
      'Recurring decimals are infinite GP series: 0.333... = 3/10 / (1 - 1/10) = 1/3.'
    ],
    pitfalls: [
      'Applying S_∞ = a/(1 - r) when r ≥ 1 or r ≤ -1 (e.g. 1 + 2 + 4 + ... ≠ -1).',
      'Forgetting that alternating series (-1 < r < 0) also converge to a/(1 - r).'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Convergence Criterion: |r| < 1',
        shortCue: 'Necessary and sufficient condition for finite sum',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '|r| < 1'
      },
      {
        id: 'c3_2',
        title: 'Infinite Sum: S_∞ = a / (1 - r)',
        shortCue: 'Derived by taking limit of rⁿ → 0',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'S_\\infty = \\frac{a}{1 - r}'
      },
      {
        id: 'c3_3',
        title: 'Recurring Decimals & Geometric Dissection',
        shortCue: 'Converting recurring patterns to rational fractions',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Arithmetic Mean (AM) & Geometric Mean (GM)',
    shortTitle: 'AM & GM Concepts',
    description: 'Single AM A = (a + b)/2, single GM G = √(ab), inserting n arithmetic means between two numbers with common difference d = (b - a)/(n + 1), and inserting n geometric means.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    readTabConceptIndex: 6,
    keyFormula: 'A = \\frac{a + b}{2}, \\quad G = \\sqrt{ab}, \\quad \\sum_{k=1}^n A_k = n \\times \\frac{a + b}{2}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'AmGmInequalityVisualizer',
    corePrinciples: [
      'Inserting n AMs between a and b: common difference is d = (b - a)/(n + 1).',
      'The sum of n inserted AMs is always n times the single AM between a and b.',
      'Inserting n GMs between a and b: common ratio is r = (b/a)^{1/(n+1)}.'
    ],
    pitfalls: [
      'Dividing by n instead of (n + 1) when finding common difference for n inserted means.',
      'GM is only defined for positive real numbers in real analysis.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Single AM and GM Definitions',
        shortCue: 'AM = (a+b)/2; GM = √(ab)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'A = \\frac{a+b}{2}, \\; G = \\sqrt{ab}'
      },
      {
        id: 'c4_2',
        title: 'Insertion of n Arithmetic Means',
        shortCue: 'd = (b - a) / (n + 1); Sum = n × AM',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'd = \\frac{b - a}{n + 1}'
      },
      {
        id: 'c4_3',
        title: 'Insertion of n Geometric Means',
        shortCue: 'r = (b / a)^{1 / (n + 1)}; Product = GMⁿ',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: 'r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'The AM–GM Inequality & Optimization',
    shortTitle: 'AM–GM Inequality',
    description: 'Fundamental algebraic and geometric proof that AM ≥ GM for all non-negative real numbers, equality condition a = b, and IISER applications to finding minimum and maximum values.',
    streamId: 'stream_b',
    iconName: 'Sparkles',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.1)',
    borderColor: 'rgba(236, 72, 153, 0.3)',
    readTabConceptIndex: 6,
    keyFormula: '\\frac{a_1 + a_2 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 a_2 \\dots a_n} \\quad (a_i > 0)',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'AmGmInequalityVisualizer',
    corePrinciples: [
      'AM ≥ GM holds for all positive real numbers; equality holds if and only if all terms are equal: a₁ = a₂ = ... = aₙ.',
      'Semicircle altitude proof: radius = (a+b)/2, perpendicular chord = √(ab), radius ≥ altitude.',
      'Optimization application: if product is constant, sum is minimized when terms are equal; if sum is constant, product is maximized.'
    ],
    pitfalls: [
      'Applying AM–GM to negative numbers; terms MUST be strictly non-negative.',
      'Claiming minimum occurs at equality without checking if all individual terms can simultaneously be equal.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Fundamental AM ≥ GM Theorem',
        shortCue: 'Equality condition: a₁ = a₂ = ... = aₙ',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{\\sum a_i}{n} \\ge \\left(\\prod a_i\\right)^{1/n}'
      },
      {
        id: 'c5_2',
        title: 'Sum-to-Product Extremum Duality',
        shortCue: 'Min sum occurs at constant product; max product at constant sum',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      },
      {
        id: 'c5_3',
        title: 'Reciprocal Pair Bounds: x + 1/x ≥ 2',
        shortCue: 'Equality holds at x = 1 (for x > 0)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'x + \\frac{1}{x} \\ge 2 \\quad (x > 0)'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Sums of Special Series & AGP',
    shortTitle: 'Special Series & AGP',
    description: 'Sum of first n natural numbers ∑n, sum of squares ∑n², sum of cubes ∑n³ satisfying Nicomachus\'s theorem (∑n)², and summation techniques for Arithmetico-Geometric Progressions (AGP).',
    streamId: 'stream_b',
    iconName: 'Grid',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 7,
    keyFormula: '\\sum_{k=1}^n k = \\frac{n(n+1)}{2}, \\quad \\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}, \\quad \\sum_{k=1}^n k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'SpecialSeriesVisualizer',
    corePrinciples: [
      'Nicomachus’s theorem: the sum of the first n cubes is the square of the sum of the first n integers: ∑k³ = (∑k)²',
      'Linearity of sigma summation: ∑(c₁ f(k) + c₂ g(k)) = c₁ ∑f(k) + c₂ ∑g(k).',
      'AGP method: multiply series S by common ratio r, shift terms by 1, and subtract (1 - r)S to obtain an ordinary GP.'
    ],
    pitfalls: [
      'Confusing the denominator of ∑k² (which is 6) with 4 or 2.',
      'Applying special series formulas starting from k = 0 or k = 2 without adjusting initial terms.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Sum of First n Natural Numbers: ∑n',
        shortCue: 'Triangular numbers: n(n + 1) / 2',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\sum_{k=1}^n k = \\frac{n(n+1)}{2}'
      },
      {
        id: 'c6_2',
        title: 'Sum of First n Squares: ∑n²',
        shortCue: 'Pyramidal numbers: n(n + 1)(2n + 1) / 6',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}'
      },
      {
        id: 'c6_3',
        title: 'Sum of First n Cubes: ∑n³ = (∑n)²',
        shortCue: 'Nicomachus identity: [n(n + 1) / 2]²',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\sum_{k=1}^n k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Arithmetic Progression General Term',
    category: 'Arithmetic Progressions',
    latex: 'a_n = a + (n - 1)d',
    variables: 'a: first term, d: common difference, n: term index',
    conditions: 'n ∈ ℕ',
    trap: 'Writing a + nd instead of a + (n - 1)d for the nth term.'
  },
  {
    id: 'f2',
    name: 'Sum of Finite Arithmetic Series',
    category: 'Arithmetic Progressions',
    latex: 'S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)',
    variables: 'n: number of terms, a: first term, l = a_n: last term',
    conditions: 'n ≥ 1',
    trap: 'Confusing 2a with a in the brackets when using common difference form.'
  },
  {
    id: 'f3',
    name: 'Sum of Finite Geometric Series',
    category: 'Geometric Progressions',
    latex: 'S_n = \\frac{a(1 - r^n)}{1 - r} \\quad (r \\ne 1)',
    variables: 'a: initial term, r: common ratio, n: number of terms',
    conditions: 'r ≠ 1 (for r = 1, S_n = na)',
    trap: 'Using the formula for r = 1, resulting in undefined 0/0.'
  },
  {
    id: 'f4',
    name: 'Sum of Infinite Geometric Series',
    category: 'Geometric Progressions',
    latex: 'S_\\infty = \\frac{a}{1 - r} \\iff |r| < 1',
    variables: 'a: first term, r: common ratio',
    conditions: '-1 < r < 1',
    trap: 'Applying formula when |r| ≥ 1; the series diverges without a finite sum.'
  },
  {
    id: 'f5',
    name: 'Arithmetic Mean (AM) & Geometric Mean (GM)',
    category: 'Means & Inequalities',
    latex: 'A = \\frac{a + b}{2}, \\quad G = \\sqrt{ab} \\quad (a, b > 0)',
    variables: 'a, b: positive real numbers',
    conditions: 'a > 0, b > 0',
    trap: 'Taking negative square root for GM; GM is strictly positive.'
  },
  {
    id: 'f6',
    name: 'Fundamental AM–GM Inequality',
    category: 'Means & Inequalities',
    latex: '\\frac{a_1 + a_2 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 a_2 \\dots a_n}',
    variables: 'a_i: non-negative real numbers',
    conditions: 'Equality holds iff a₁ = a₂ = ... = aₙ',
    trap: 'Applying AM–GM to negative numbers where inequality fails.'
  },
  {
    id: 'f7',
    name: 'Sum of First n Natural Numbers',
    category: 'Special Power Sums',
    latex: '\\sum_{k=1}^n k = \\frac{n(n + 1)}{2}',
    variables: 'n: positive integer',
    conditions: 'Sum from k = 1 to n',
    trap: 'Applying formula starting from k = 0 or 2 without adjustments.'
  },
  {
    id: 'f8',
    name: 'Sum of First n Squares',
    category: 'Special Power Sums',
    latex: '\\sum_{k=1}^n k^2 = \\frac{n(n + 1)(2n + 1)}{6}',
    variables: 'n: positive integer',
    conditions: 'Sum from k = 1 to n',
    trap: 'Using denominator 4 or 2 instead of 6.'
  },
  {
    id: 'f9',
    name: 'Sum of First n Cubes (Nicomachus)',
    category: 'Special Power Sums',
    latex: '\\sum_{k=1}^n k^3 = \\left[\\frac{n(n + 1)}{2}\\right]^2 = \\left(\\sum_{k=1}^n k\\right)^2',
    variables: 'n: positive integer',
    conditions: 'Sum from k = 1 to n',
    trap: 'Assuming ∑n² and ∑n³ have similar factors; ∑n³ is strictly the square of ∑n.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Arithmetic Progressions',
    targetChapter: 'Coordinate Geometry (Straight Lines)',
    relationship: 'An arithmetic progression a_n = dn + (a - d) is a discrete sample of a straight line y = mx + c with slope m = d.',
    takeaway: 'Constant rate of change in discrete algebra corresponds to constant slope in geometry.'
  },
  {
    id: 'b2',
    sourceModule: 'Geometric Progressions',
    targetChapter: 'Limit & Continuity',
    relationship: 'Convergence of infinite GP S_∞ = a/(1 - r) requires lim_{n→∞} rⁿ = 0, the fundamental exponential limit.',
    takeaway: 'Indeterminate limit forms 0/0 emerge in S_n as r → 1, resolving to na via L\'Hôpital\'s rule.'
  },
  {
    id: 'b3',
    sourceModule: 'AM–GM Inequality',
    targetChapter: 'Application of Derivatives (Maxima & Minima)',
    relationship: 'AM–GM solves constrained optimization problems (e.g. min perimeter for given area) algebraically without calculus.',
    takeaway: 'Calculus first derivative test f\'(x) = 0 and AM–GM equality yield identical extreme points.'
  },
  {
    id: 'b4',
    sourceModule: 'Special Series Sums',
    targetChapter: 'Definite Integrals (Riemann Sums)',
    relationship: 'Definite integral ∫₀¹ x² dx is the limit of the Riemann sum lim_{n→∞} (1/n) ∑(k/n)² = lim (∑k²)/n³ = 1/3.',
    takeaway: 'Leading degree terms n²/2, n³/3, n⁴/4 in discrete power sums directly foreshadow power rule integration xⁿ⁺¹/(n+1).'
  },
  {
    id: 'b5',
    sourceModule: 'Infinite GP Series',
    targetChapter: 'Thermal Physics & Radioactive Decay',
    relationship: 'Successive radioactive half-lives and bouncing ball energy losses form converging infinite geometric series.',
    takeaway: 'Total distance traversed by a bouncing ball is h + 2h(e²/(1 - e²)).'
  },
  {
    id: 'b6',
    sourceModule: 'Means (AM & GM)',
    targetChapter: 'Complex Numbers',
    relationship: 'Product of nth roots of unity and symmetric root relations derive from geometric progressions on the unit circle.',
    takeaway: 'Sum 1 + ω + ω² + ... + ωⁿ⁻¹ = (1 - ωⁿ)/(1 - ω) = 0 is a finite GP sum.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'q1',
    question: 'If the sum of n terms of an AP is S_n = 3n² + 5n, what is its common difference d?',
    options: ['3', '5', '6', '8'],
    correctIndex: 2,
    explanation: 'For S_n = An² + Bn, the common difference is always 2A. Here A = 3, so d = 2(3) = 6. Alternatively: a₁ = S₁ = 8, a₂ = S₂ - S₁ = 22 - 8 = 14 ⟹ d = 14 - 8 = 6.',
    topicTag: 'Arithmetic Progressions'
  },
  {
    id: 'q2',
    question: 'What is the sum of the infinite series 1 - 1/2 + 1/4 - 1/8 + 1/16 - ... ?',
    options: ['2/3', '1/2', '2', '4/3'],
    correctIndex: 0,
    explanation: 'Here a = 1 and r = -1/2. Since |r| = 1/2 < 1, the series converges: S_∞ = a / (1 - r) = 1 / (1 - (-1/2)) = 1 / (3/2) = 2/3.',
    topicTag: 'Infinite Geometric Series'
  },
  {
    id: 'q3',
    question: 'For positive real x, what is the minimum value of 4x + 9/x?',
    options: ['6', '12', '13', '24'],
    correctIndex: 1,
    explanation: 'By the AM–GM inequality: (4x + 9/x)/2 ≥ √(4x · 9/x) = √36 = 6 ⟹ 4x + 9/x ≥ 12. Equality holds when 4x = 9/x ⟹ x² = 9/4 ⟹ x = 3/2.',
    topicTag: 'AM–GM Inequality'
  },
  {
    id: 'q4',
    question: 'If the arithmetic mean between two positive numbers a and b is 10 and their geometric mean is 8, find the numbers.',
    options: ['16 and 4', '18 and 2', '20 and 5', '12 and 8'],
    correctIndex: 0,
    explanation: 'a + b = 20 and ab = 64. The numbers are roots of t² - 20t + 64 = 0 ⟹ (t - 16)(t - 4) = 0 ⟹ the numbers are 16 and 4.',
    topicTag: 'AM & GM'
  },
  {
    id: 'q5',
    question: 'What is the value of 1³ + 2³ + 3³ + ... + 10³?',
    options: ['3025', '2025', '385', '55'],
    correctIndex: 0,
    explanation: 'Using Nicomachus’s theorem: ∑k³ = [n(n+1)/2]². For n = 10: ∑k = 10(11)/2 = 55. Thus, ∑k³ = 55² = 3025.',
    topicTag: 'Special Series Sums'
  }
];
