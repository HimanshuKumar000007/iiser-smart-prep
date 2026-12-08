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
  visualizerKey: 'VennDiagramOperationVisualizer' | 'IntervalRealLineVisualizer' | 'RelationMatrixEquivalenceVisualizer' | 'FunctionMappingTypeVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Set Cardinality & Subsets' | 'Cartesian Products & Relations' | 'Function Counting & Inversion' | 'Real Function Domains';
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
    title: 'Set Theory, Venn Geometry & Cartesian Products',
    shortDesc: 'Axiomatic set representations, subsets, intervals on ℝ, boolean algebra, and Cartesian product coordinate structures',
    accentColor: '#38BDF8',
    borderColor: '#0284C7'
  },
  {
    id: 'stream_b',
    title: 'Relations, Equivalence Partitions & Functional Mappings',
    shortDesc: 'Binary relation properties, equivalence relations, equivalence classes, injectivity/surjectivity, and graph transformations',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Sets, Axiomatic Representations & Power Sets',
    shortTitle: 'Sets & Power Sets',
    description:
      'Foundational set definitions, roster vs set-builder forms, empty set ∅ vs {∅}, finite/infinite cardinalities, and the power set lattice 2ⁿ.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56,189,248,0.15)',
    borderColor: '#0284C7',
    readTabConceptIndex: 0,
    keyFormula: '|\\mathcal{P}(A)| = 2^{n(A)}, \\quad |\\mathcal{P}(\\mathcal{P}(A))| = 2^{2^{n(A)}}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'VennDiagramOperationVisualizer',
    corePrinciples: [
      'A set is a well-defined collection of distinct objects; repetition and element ordering do NOT alter set identity.',
      'The empty set ∅ has cardinality 0, whereas singleton {∅} has cardinality 1; ∅ ⊆ A for every set A.',
      'For a finite set with n elements, the total number of subsets is 2ⁿ, proper subsets is 2ⁿ - 1, and non-empty proper subsets is 2ⁿ - 2.'
    ],
    pitfalls: [
      'Confusing element membership (∈) with subset containment (⊆). For instance, ∅ ⊆ {∅} is true, but ∅ ∈ {1, 2} is false.',
      'Assuming {0} is empty. {0} is a non-empty singleton containing the integer zero.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Well-Defined Collections & Representation',
        shortCue: 'Roster {a, b, c} vs Set-Builder {x : P(x)}',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c1_2',
        title: 'Empty, Singleton & Universal Sets',
        shortCue: '∅ = {}, |∅| = 0 vs |{∅}| = 1',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\emptyset \\neq \\{\\emptyset\\}, \\quad \\emptyset \\subseteq A \\; \\forall A'
      },
      {
        id: 'c1_3',
        title: 'Subsets & Power Set Combinatorics',
        shortCue: 'Number of subsets with r elements = ⁿCᵣ',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'n(\\mathcal{P}(A)) = 2^n, \\quad \\sum_{r=0}^n \\binom{n}{r} = 2^n'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Intervals on the Real Line & Venn Diagrams',
    shortTitle: 'Intervals & Venn Diagrams',
    description:
      'Continuous subsets of ℝ, open/closed intervals, unbounded intervals, and multi-set inclusion-exclusion principles on Venn diagrams.',
    streamId: 'stream_a',
    iconName: 'Activity',
    accentHex: '#10B981',
    accentBg: 'rgba(16,185,129,0.15)',
    borderColor: '#059669',
    readTabConceptIndex: 1,
    keyFormula: 'n(A \\cup B \\cup C) = \\sum n(A) - \\sum n(A \\cap B) + n(A \\cap B \\cap C)',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'IntervalRealLineVisualizer',
    corePrinciples: [
      'An open interval (a, b) excludes its endpoints; a closed interval [a, b] includes them. Infinity ±∞ is ALWAYS open: [a, ∞), never [a, ∞].',
      'The principle of inclusion-exclusion resolves multi-region overlaps by alternating sums to avoid double counting.',
      "De Morgan's Laws: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ and (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ."
    ],
    pitfalls: [
      'Writing a closed bracket on infinity: [a, ∞] is mathematically undefined because infinity is a limit of boundless growth, not a real number.',
      'Treating A - B as commutative: A - B = A ∩ Bᶜ ≠ B - A.'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Real Line Intervals & Unbounded Sets',
        shortCue: 'Open (a, b), Closed [a, b], Half-open [a, b)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '[a, b] = \\{x \\in \\mathbb{R} : a \\le x \\le b\\}'
      },
      {
        id: 'c2_2',
        title: 'Algebra of Sets & De Morgan Laws',
        shortCue: 'Distributive, absorption & complement laws',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '(A \\cup B)^c = A^c \\cap B^c, \\quad A - B = A \\cap B^c'
      },
      {
        id: 'c2_3',
        title: 'Three-Set Inclusion-Exclusion Counting',
        shortCue: 'Exactly one, exactly two, and all three sets',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Ordered Pairs, Cartesian Products & Loci',
    shortTitle: 'Cartesian Products',
    description:
      'Ordered pair axioms (a, b) = (c, d) ⟺ a=c ∧ b=d, Cartesian products A × B, geometric coordinate plane ℝ × ℝ, and subset distribution laws.',
    streamId: 'stream_a',
    iconName: 'Grid',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.15)',
    borderColor: '#D97706',
    readTabConceptIndex: 2,
    keyFormula: 'n(A \\times B) = n(A) \\cdot n(B), \\quad A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'VennDiagramOperationVisualizer',
    corePrinciples: [
      'Ordered pairs preserve sequence: (a, b) = (b, a) holds if and only if a = b.',
      'If A has m elements and B has n elements, then A × B has mn ordered pairs. Total possible relations from A to B is 2ᵐⁿ.',
      'Cartesian product distributes over union and intersection: A × (B ∪ C) = (A × B) ∪ (A × C).'
    ],
    pitfalls: [
      'Assuming A × B = B × A. In general, Cartesian product is non-commutative unless A = B or one set is empty.',
      'A × ∅ is not undefined; it is strictly the empty set ∅.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Ordered Pairs & Coordinate Equivalence',
        shortCue: '(x₁, y₁) = (x₂, y₂) ⟺ x₁ = x₂ ∧ y₁ = y₂',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: '(a, b) = (c, d) \\iff a = c \\land b = d'
      },
      {
        id: 'c3_2',
        title: 'Cartesian Product Distributive Laws',
        shortCue: 'Distribution across ∪, ∩ and set differences',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'A \\times (B - C) = (A \\times B) - (A \\times C)'
      },
      {
        id: 'c3_3',
        title: 'Geometric Representation in ℝ²',
        shortCue: 'ℝ × ℝ represents the continuous Euclidean plane',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Binary Relations, Matrices & Equivalence Classes',
    shortTitle: 'Relations & Equivalence',
    description:
      'Subsets of A × A, reflexivity, symmetry, transitivity, equivalence classes [a], modulo partitions, and combinatorial relation formulas.',
    streamId: 'stream_b',
    iconName: 'Network',
    accentHex: '#A855F7',
    accentBg: 'rgba(168,85,247,0.15)',
    borderColor: '#9333EA',
    readTabConceptIndex: 3,
    keyFormula: 'N_{\\text{refl}} = 2^{n^2 - n}, \\quad N_{\\text{symm}} = 2^{\\frac{n(n+1)}{2}}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'RelationMatrixEquivalenceVisualizer',
    corePrinciples: [
      'A binary relation R on A is a subset of A × A. R is reflexive if (a, a) ∈ R for all a ∈ A.',
      'R is symmetric if (a, b) ∈ R ⟹ (b, a) ∈ R. R is transitive if (a, b) ∈ R and (b, c) ∈ R ⟹ (a, c) ∈ R.',
      'An equivalence relation is simultaneously Reflexive, Symmetric, and Transitive. Its equivalence classes are mutually disjoint and cover set A.'
    ],
    pitfalls: [
      'Assuming "not symmetric" means "antisymmetric". A relation can be both symmetric and antisymmetric (e.g., identity relation), or neither.',
      'Vacuous transitivity trap: If no pairs (a, b) and (b, c) exist, the implication (a, c) ∈ R is vacuously true!'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Axioms of Reflexivity, Symmetry & Transitivity',
        shortCue: '3 pillars of equivalence relations',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '(a, a) \\in R \\land ((a,b) \\in R \\implies (b,a) \\in R)'
      },
      {
        id: 'c4_2',
        title: 'Equivalence Classes & Modulo Partitions',
        shortCue: '[a] = {x ∈ A : (x, a) ∈ R}, disjoint partition of A',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'a \\equiv b \\pmod m \\iff m \\mid (a - b)'
      },
      {
        id: 'c4_3',
        title: 'Combinatorial Counting of Relations',
        shortCue: 'Counting reflexive, symmetric & antisymmetric relations',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'N_{\\text{refl} \\& \\text{symm}} = 2^{\\frac{n(n-1)}{2}}'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Functions, Mappings, Invertibility & Composite Chains',
    shortTitle: 'Functions & Inverses',
    description:
      'Functions as single-valued relations, injectivity (1-1), surjectivity (onto), bijectivity, composite functions f ∘ g, and invertible mapping criteria.',
    streamId: 'stream_b',
    iconName: 'GitBranch',
    accentHex: '#EC4899',
    accentBg: 'rgba(236,72,153,0.15)',
    borderColor: '#DB2777',
    readTabConceptIndex: 4,
    keyFormula: 'N_{\\text{inj}} = \\frac{n!}{(n - m)!} \\; (n \\ge m), \\quad (f \\circ g)^{-1} = g^{-1} \\circ f^{-1}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'FunctionMappingTypeVisualizer',
    corePrinciples: [
      'A relation f: A → B is a function iff every element in domain A has a UNIQUE image in codomain B (Vertical Line Test).',
      'f is injective (1-1) iff f(x₁) = f(x₂) ⟹ x₁ = x₂ (Horizontal Line Test: at most 1 intersection).',
      'f is surjective (onto) iff Range(f) = Codomain B. A function is invertible iff it is bijective.',
      'Composition f ∘ g is associative ((f ∘ g) ∘ h = f ∘ (g ∘ h)) but generally non-commutative (f ∘ g ≠ g ∘ f).'
    ],
    pitfalls: [
      'Writing f⁻¹(x) = 1/f(x). f⁻¹ is the functional inverse (reflection across y = x), while 1/f(x) is the algebraic reciprocal.',
      'Evaluating the domain of f ∘ g: Domain(f ∘ g) = {x ∈ Dom(g) : g(x) ∈ Dom(f)}. You cannot simply evaluate the simplified algebraic formula.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Injective, Surjective & Bijective Criteria',
        shortCue: 'Algebraic & horizontal line tests for mappings',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'f(x_1) = f(x_2) \\implies x_1 = x_2 \\quad \\text{and} \\quad f(A) = B'
      },
      {
        id: 'c5_2',
        title: 'Composition of Functions & Domain Restrictions',
        shortCue: '(f ∘ g)(x) = f(g(x)), non-commutative nature',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}'
      },
      {
        id: 'c5_3',
        title: 'Invertible Functions & Reflection across y = x',
        shortCue: 'f ∘ f⁻¹ = I_B and f⁻¹ ∘ f = I_A',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Real-Valued Functions, Graphs & Transformations',
    shortTitle: 'Real Functions & Graphs',
    description:
      'Standard real functions: modulus |x|, signum sgn(x), greatest integer [x], fractional part {x}, piecewise domains, and graph shifts y = af(bx-h)+k.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#EAB308',
    accentBg: 'rgba(234,179,8,0.15)',
    borderColor: '#CA8A04',
    readTabConceptIndex: 5,
    keyFormula: 'x = \\lfloor x \\rfloor + \\{x\\}, \\quad \\sqrt{x^2} = |x|, \\quad \\text{sgn}(x) = \\begin{cases} 1, & x>0 \\\\ 0, & x=0 \\\\ -1, & x<0 \\end{cases}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'FunctionMappingTypeVisualizer',
    corePrinciples: [
      'The modulus |x| measures Euclidean distance from zero: √(x²) = |x| ≠ x for negative numbers!',
      'Greatest Integer Function [x] satisfies [x] ≤ x < [x] + 1; for negative numbers, [-1.2] = -2, not -1.',
      'Graph transformations: f(x - h) shifts right by h; f(x) + k shifts up by k; -f(x) reflects across x-axis; f(-x) reflects across y-axis; |f(x)| reflects negative loops upward.'
    ],
    pitfalls: [
      'Assuming √(x²) = x. When x = -3, √((-3)²) = √9 = +3 = |-3| ≠ -3.',
      'Simplifying expressions before checking domain: f(x) = (x² - 1)/(x - 1) has domain ℝ \\ {1}, even though it algebraically simplifies to x + 1.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Modulus & Signum Piecewise Physics',
        shortCue: '|x| distance function and sgn(x) = x/|x|',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}'
      },
      {
        id: 'c6_2',
        title: 'Step Function [x] & Fractional Part {x}',
        shortCue: 'Floor properties: [x + k] = [x] + k (k ∈ ℤ), {x} ∈ [0, 1)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '[-1.2] = -2, \\quad \\{-1.2\\} = -1.2 - (-2) = 0.8'
      },
      {
        id: 'c6_3',
        title: 'Master Graph Transformation Rules',
        shortCue: 'Shifts, scalings, reflections and modulus wraps |f(x)|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'y = |f(x)| \\implies \\text{reflect portion below x-axis upwards}'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Power Set & Subset Cardinality',
    category: 'Set Cardinality & Subsets',
    latex: '|\\mathcal{P}(A)| = 2^{n}, \\quad |\\mathcal{P}(\\mathcal{P}(A))| = 2^{2^n}',
    variables: 'n: number of elements in set A, |\\mathcal{P}(A)|: total subsets',
    conditions: 'Valid for finite sets containing n distinct elements.',
    trap: 'The empty set ∅ has 2⁰ = 1 subset (itself). Thus |P(∅)| = 1, and |P(P(∅))| = 2¹ = 2.'
  },
  {
    id: 'f2',
    name: 'Inclusion-Exclusion Principle (2 Sets)',
    category: 'Set Cardinality & Subsets',
    latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
    variables: 'n(A): cardinality of A, n(A ∩ B): mutual overlap elements',
    conditions: 'A and B are finite sets.',
    trap: 'If sets are mutually disjoint (A ∩ B = ∅), the intersection term vanishes.'
  },
  {
    id: 'f3',
    name: 'Inclusion-Exclusion Principle (3 Sets)',
    category: 'Set Cardinality & Subsets',
    latex: 'n(A \\cup B \\cup C) = \\sum n(A) - \\sum n(A \\cap B) + n(A \\cap B \\cap C)',
    variables: 'Σ n(A): single sets, Σ n(A ∩ B): pairwise intersections, n(A ∩ B ∩ C): triple overlap',
    conditions: 'Finite sets A, B, and C.',
    trap: 'Elements in exactly one set = Σ n(A) - 2 Σ n(A ∩ B) + 3 n(A ∩ B ∩ C).'
  },
  {
    id: 'f4',
    name: 'De Morgan Laws & Set Differences',
    category: 'Set Cardinality & Subsets',
    latex: '(A \\cup B)^c = A^c \\cap B^c, \\quad A - B = A \\cap B^c',
    variables: 'Aᶜ: complement with respect to universal set U',
    conditions: 'Subset of universal set U.',
    trap: 'A - B ≠ B - A. The symmetric difference is A Δ B = (A - B) ∪ (B - A).'
  },
  {
    id: 'f5',
    name: 'Cartesian Product Counting Law',
    category: 'Cartesian Products & Relations',
    latex: 'n(A \\times B) = n(A) \\cdot n(B) = mn',
    variables: 'm = n(A), n = n(B)',
    conditions: 'Finite sets A and B.',
    trap: 'The total number of binary relations from A to B is 2ᵐⁿ, which is the number of subsets of A × B.'
  },
  {
    id: 'f6',
    name: 'Reflexive & Symmetric Relations Count',
    category: 'Cartesian Products & Relations',
    latex: 'N_{\\text{refl}} = 2^{n^2 - n}, \\quad N_{\\text{symm}} = 2^{\\frac{n(n+1)}{2}}',
    variables: 'n: cardinality of the underlying set A',
    conditions: 'Binary relation R defined on set A.',
    trap: 'Reflexive + symmetric relations = 2^(n(n-1)/2). Antisymmetric relations count is 2ⁿ · 3^(n(n-1)/2).'
  },
  {
    id: 'f7',
    name: 'Total Functions & Injective Mappings',
    category: 'Function Counting & Inversion',
    latex: 'N_{\\text{total}} = n^m, \\quad N_{\\text{inj}} = \\frac{n!}{(n - m)!} \\quad (n \\ge m)',
    variables: 'm = |\\text{Domain}|, n = |\\text{Codomain}|',
    conditions: 'Functions from set A of size m to set B of size n.',
    trap: 'If n < m, by the Pigeonhole Principle, no injective function can exist (N_inj = 0).'
  },
  {
    id: 'f8',
    name: 'Composite & Invertible Function Relations',
    category: 'Function Counting & Inversion',
    latex: '(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}, \\quad f \\circ f^{-1} = I_B',
    variables: 'f: A → B, g: C → A bijective mappings',
    conditions: 'Both f and g are bijections.',
    trap: 'Order reverses upon taking the inverse: (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹, never f⁻¹ ∘ g⁻¹.'
  },
  {
    id: 'f9',
    name: 'Fundamental Real-Function Decomposition',
    category: 'Real Function Domains',
    latex: 'x = \\lfloor x \\rfloor + \\{x\\}, \\quad \\{x\\} \\in [0, 1), \\quad \\sqrt{x^2} = |x|',
    variables: 'x ∈ ℝ, ⌊x⌋: floor / greatest integer, {x}: fractional part',
    conditions: 'Valid for all real numbers.',
    trap: 'For negative x, ⌊-2.3⌋ = -3, so {-2.3} = -2.3 - (-3) = +0.7 (always non-negative!).'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Sets & Venn Diagrams',
    targetChapter: 'Probability & Statistics',
    relationship: 'Sample spaces are universal sets Ω; mutually exclusive events are disjoint sets (A ∩ B = ∅); P(A ∪ B) is the normalized inclusion-exclusion cardinality.',
    takeaway: 'Probability axioms are measure-theoretic mappings of boolean set operations.'
  },
  {
    id: 'b2',
    sourceModule: 'Cartesian Products',
    targetChapter: 'Coordinate Geometry & Vectors',
    relationship: 'The Euclidean plane is ℝ × ℝ = ℝ²; ordered pairs (x, y) represent geometric location vectors from the origin.',
    takeaway: 'Analytic geometry translates geometric points into algebraic elements of Cartesian products.'
  },
  {
    id: 'b3',
    sourceModule: 'Equivalence Relations',
    targetChapter: 'Complex Numbers & Matrices',
    relationship: 'Modulo equivalence a ≡ b (mod m) partitions integers into residue classes; matrix similarity A ~ B = P⁻¹AP is an equivalence relation.',
    takeaway: 'Equivalence relations group objects sharing invariant mathematical eigenvalues or symmetries.'
  },
  {
    id: 'b4',
    sourceModule: 'Functions & Invertibility',
    targetChapter: 'Differential Calculus & Integrals',
    relationship: 'Calculus analyzes continuous real-valued functions; bijective functions allow substitution and fundamental inverse differentiability (dx/dy = 1/(dy/dx)).',
    takeaway: 'Strict monotonicity (f\'(x) > 0 or f\'(x) < 0) guarantees injectivity and invertibility.'
  },
  {
    id: 'b5',
    sourceModule: 'Graph Transformations',
    targetChapter: 'Trigonometry & Calculus',
    relationship: 'Phase shifts f(x - θ) and amplitude scalings a·f(x) form the foundation of wave physics, periodic harmonics, and curve sketching.',
    takeaway: 'Translating functions preserves derivative geometry while shifting roots and asymptotes.'
  },
  {
    id: 'b6',
    sourceModule: 'Combinatorial Subsets',
    targetChapter: 'Permutations & Binomial Theorem',
    relationship: 'The number of subsets of size r from a set of size n is precisely the binomial combination ⁿCᵣ, summing to 2ⁿ.',
    takeaway: 'Power set cardinality is the algebraic expansion of (1 + 1)ⁿ.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'Let A = {∅, {∅}}. Which of the following statements is mathematically FALSE?',
    options: [
      '∅ ∈ A',
      '{∅} ⊆ A',
      '{{∅}} ⊆ A',
      '∅ ⊆ A and {∅} ∈ A are both true',
      '{∅, {∅}} ⊄ A'
    ],
    correctIndex: 4,
    explanation:
      'Option E is false (meaning it is the correct answer to the question)! Since A contains the two elements ∅ and {∅}, any set containing either or both is a subset of A. Specifically, {∅, {∅}} is A itself, and every set is a subset of itself (A ⊆ A). Therefore, stating {∅, {∅}} ⊄ A is strictly false.',
    topicTag: 'Set Membership vs Subset Axioms'
  },
  {
    id: 'mc2',
    question:
      'Let set A have n elements. What is the total number of non-empty proper subsets of the power set P(A) if n = 2?',
    options: ['12', '14', '16', '15'],
    correctIndex: 1,
    explanation:
      'For n = 2, the cardinality of the power set is |P(A)| = 2² = 4. Let this power set be S = P(A), so |S| = 4. The number of subsets of S is 2⁴ = 16. The number of non-empty proper subsets excludes the empty set (1) and S itself (1): Total = 2⁴ - 2 = 16 - 2 = 14.',
    topicTag: 'Power Set Combinatorics'
  },
  {
    id: 'mc3',
    question:
      'A relation R is defined on the set of integers ℤ by (a, b) ∈ R iff a - b is divisible by 5. What is the nature of relation R?',
    options: [
      'Reflexive and symmetric, but not transitive',
      'Reflexive and transitive, but not symmetric',
      'Symmetric and transitive, but not reflexive',
      'An Equivalence Relation with 5 distinct equivalence classes'
    ],
    correctIndex: 3,
    explanation:
      'R is congruence modulo 5. (1) Reflexive: a - a = 0 = 5(0), so (a, a) ∈ R. (2) Symmetric: a - b = 5k ⟹ b - a = 5(-k), so (b, a) ∈ R. (3) Transitive: (a - b) + (b - c) = 5k + 5m = 5(k + m) = a - c ⟹ (a, c) ∈ R. It is an equivalence relation with 5 equivalence classes: [0], [1], [2], [3], [4].',
    topicTag: 'Equivalence Relations & Modulo'
  },
  {
    id: 'mc4',
    question:
      'Let f: ℝ \\ {2} → ℝ \\ {1} be defined by f(x) = (x - 3)/(x - 2). What is the inverse function f⁻¹(x)?',
    options: [
      'f⁻¹(x) = (2x - 3)/(x - 1)',
      'f⁻¹(x) = (x - 2)/(x - 3)',
      'f⁻¹(x) = (2x - 1)/(x - 3)',
      'f is not invertible because it is not injective'
    ],
    correctIndex: 0,
    explanation:
      'Set y = (x - 3)/(x - 2). Cross-multiplying: y(x - 2) = x - 3 ⟹ yx - 2y = x - 3 ⟹ x(y - 1) = 2y - 3 ⟹ x = (2y - 3)/(y - 1). Swapping variables gives f⁻¹(x) = (2x - 3)/(x - 1), with domain ℝ \\ {1}.',
    topicTag: 'Function Inversion'
  },
  {
    id: 'mc5',
    question:
      'Consider the real-valued function f(x) = √([x] - x), where [x] denotes the greatest integer function. What is the maximal real domain of f?',
    options: [
      '(-∞, ∞)',
      '∅ (Empty set)',
      'ℤ (The set of all integers)',
      'ℝ \\ ℤ (All non-integer real numbers)'
    ],
    correctIndex: 2,
    explanation:
      'For the square root to be real-valued, the radicand must be non-negative: [x] - x ≥ 0 ⟹ [x] ≥ x. However, by definition of the floor function, [x] ≤ x for all real x. Therefore, [x] ≥ x and [x] ≤ x hold simultaneously if and only if [x] = x, which is true strictly when x is an integer (x ∈ ℤ). For any non-integer, [x] < x ⟹ [x] - x < 0 (negative radicand). Thus, Domain = ℤ.',
    topicTag: 'Greatest Integer & Domain Traps'
  }
];
