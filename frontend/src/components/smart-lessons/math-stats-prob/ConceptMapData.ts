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
  visualizerKey: 'DispersionVarianceVisualizer' | 'VennConditionalProbabilityVisualizer' | 'BayesTheoremTreeVisualizer' | 'IndependentVsMutuallyExclusiveVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Statistical Dispersion' | 'Axiomatic Probability' | 'Conditional & Bayesian Probability' | 'Random Variables & Distributions';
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
    title: 'Statistical Dispersion & Data Variability',
    shortDesc: 'Measures of dispersion, mean deviation about mean/median, variance, standard deviation, and effects of linear transformation',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Probability Theory & Bayesian Inference',
    shortDesc: 'Axiomatic probability, compound events, conditional probability, independent events, total probability law, and Bayes\' theorem',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Measures of Dispersion & Mean Deviation',
    shortTitle: 'Measures of Dispersion',
    description: 'Limitations of central tendency, range, quartile deviation, and mean deviation (MD) evaluated about the mean and median for ungrouped and grouped frequency distributions.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 0,
    keyFormula: '\\text{MD}(\\bar{x}) = \\frac{\\sum f_i |x_i - \\bar{x}|}{\\sum f_i}, \\quad \\text{MD}(M) = \\frac{\\sum f_i |x_i - M|}{\\sum f_i}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'DispersionVarianceVisualizer',
    corePrinciples: [
      'Dispersion quantifies the scatter or spread of observations around a central location measure.',
      'The sum of absolute deviations \\sum |x_i - A| is mathematically MINIMIZED when A is the median M.',
      'Mean deviation ignores signs through absolute values, making it algebraically less tractable for higher mathematical analysis.'
    ],
    pitfalls: [
      'Computing mean deviation about the mean when the question specifically asks for mean deviation about the median.',
      'Forgetting to divide by the total frequency N = sum f_i in grouped data.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Range & Quartile Deviation',
        shortCue: 'Range = Max - Min, QD = (Q3 - Q1)/2',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: '\\text{Range} = x_{\\max} - x_{\\min}'
      },
      {
        id: 'c1_2',
        title: 'Mean Deviation About Mean',
        shortCue: 'MD(mean) = (1/N) sum |x_i - mean|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\text{MD}(\\bar{x}) = \\frac{1}{N} \\sum_{i=1}^n |x_i - \\bar{x}|'
      },
      {
        id: 'c1_3',
        title: 'Mean Deviation About Median (Minimal Property)',
        shortCue: 'sum |x_i - A| is minimal when A = Median',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\min_A \\sum |x_i - A| \\implies A = \\text{Median}'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Variance, Standard Deviation & Scaling Laws',
    shortTitle: 'Variance & Scaling Laws',
    description: 'Definition of variance as mean squared deviation, standard deviation sigma, computational shortcut formula sigma^2 = (1/N) sum x_i^2 - (x_bar)^2, and transformation laws under shifting (x + c) and scaling (a*x).',
    streamId: 'stream_a',
    iconName: 'Zap',
    accentHex: '#3B82F6',
    accentBg: 'rgba(59, 130, 246, 0.1)',
    borderColor: 'rgba(59, 130, 246, 0.3)',
    readTabConceptIndex: 1,
    keyFormula: '\\sigma^2 = \\frac{1}{N} \\sum x_i^2 - (\\bar{x})^2, \\quad y_i = a x_i + b \\implies \\sigma_y = |a| \\sigma_x, \\; \\sigma_y^2 = a^2 \\sigma_x^2',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'DispersionVarianceVisualizer',
    corePrinciples: [
      'Variance is invariant under origin shift: adding or subtracting a constant c to all data points leaves variance and standard deviation completely unchanged.',
      'Variance scales quadratically: multiplying each data point by a multiplies variance by a^2 and standard deviation by |a|.',
      'Coefficient of variation CV = (sigma / x_bar) * 100% compares relative variability across datasets with different units.'
    ],
    pitfalls: [
      'Assuming adding a constant c increases the standard deviation. Shift does NOT change spread: sigma(x + c) = sigma(x)!',
      'Forgetting that if y = -3x + 5, then sigma_y = |-3| sigma_x = 3 sigma_x (standard deviation is never negative!).'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Computational Variance Shortcut',
        shortCue: 'Var = (sum x^2)/N - (mean)^2',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\sigma^2 = \\frac{\\sum x_i^2}{N} - \\bar{x}^2'
      },
      {
        id: 'c2_2',
        title: 'Shift & Scale Linear Transformation Laws',
        shortCue: 'y = ax + b => Var(y) = a^2 Var(x), SD(y) = |a| SD(x)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sigma(a x + b) = |a| \\sigma(x)'
      },
      {
        id: 'c2_3',
        title: 'Coefficient of Variation (Relative Consistency)',
        shortCue: 'CV = (sigma / mean) * 100%; lower CV = more consistent',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\%'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Sample Spaces, Events & Axiomatic Probability',
    shortTitle: 'Axiomatic Probability',
    description: 'Random experiments, sample space S, event algebra (union, intersection, complement), mutually exclusive events (disjoint), exhaustive events, and Kolmogorov axioms of probability.',
    streamId: 'stream_b',
    iconName: 'Sparkles',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
    readTabConceptIndex: 2,
    keyFormula: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\quad P(A \\cap B) = 0 \\; (\\text{Mutually Exclusive})',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'IndependentVsMutuallyExclusiveVisualizer',
    corePrinciples: [
      'Axioms: (1) 0 <= P(A) <= 1, (2) P(S) = 1, (3) For mutually exclusive events, P(A U B) = P(A) + P(B).',
      'Exhaustive events satisfy P(\\bigcup A_i) = 1.',
      'Complement rule: P(not A) = 1 - P(A); De Morgan rules: P((A U B)\') = P(A\' \\cap B\').'
    ],
    pitfalls: [
      'Confusing Mutually Exclusive (A \\cap B = \\emptyset) with Independent Events (P(A \\cap B) = P(A)P(B)).',
      'Forgetting to subtract P(A \\cap B) when using the addition rule on non-disjoint events.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Kolmogorov Probability Axioms',
        shortCue: '0 <= P(A) <= 1, P(S) = 1, P(A U B) = P(A) + P(B) for disjoint',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '0 \\le P(A) \\le 1, \\quad P(S) = 1'
      },
      {
        id: 'c3_2',
        title: 'Addition Theorem of Probability',
        shortCue: 'P(A U B) = P(A) + P(B) - P(A \\cap B)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)'
      },
      {
        id: 'c3_3',
        title: 'De Morgan Probability Laws',
        shortCue: 'P(A\' \\cap B\') = 1 - P(A U B)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'P(A\' \\cap B\') = 1 - P(A \\cup B)'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Conditional Probability & Multiplication Theorem',
    shortTitle: 'Conditional & Independence',
    description: 'Conditional probability P(A|B) = P(A \\cap B) / P(B) as sample space reduction, multiplication theorem of probability, and mathematical definition of independent events P(A \\cap B) = P(A)P(B).',
    streamId: 'stream_b',
    iconName: 'Grid',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 3,
    keyFormula: 'P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\; (P(B) > 0), \\quad P(A \\cap B) = P(A) \\cdot P(B) \\; (\\text{Independent})',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'VennConditionalProbabilityVisualizer',
    corePrinciples: [
      'Conditioning on event B shrinks the effective universal sample space from S to B.',
      'Two events A and B are independent if and only if P(A \\cap B) = P(A) * P(B) (or equivalently P(A|B) = P(A)).',
      'If A and B are independent, then A and B\', A\' and B, and A\' and B\' are also independent.'
    ],
    pitfalls: [
      'Assuming independent means mutually exclusive. If P(A) > 0 and P(B) > 0, independent events CAN NEVER be mutually exclusive because P(A \\cap B) = P(A)P(B) > 0!',
      'Using P(A|B) = P(B|A). In general, P(A|B) != P(B|A) unless P(A) = P(B).'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Conditional Probability Formula',
        shortCue: 'P(A|B) = P(A \\cap B) / P(B)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'P(A|B) = \\frac{P(A \\cap B)}{P(B)}'
      },
      {
        id: 'c4_2',
        title: 'Multiplication Theorem of Probability',
        shortCue: 'P(A \\cap B) = P(A) * P(B|A) = P(B) * P(A|B)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'P(A \\cap B) = P(A) P(B|A)'
      },
      {
        id: 'c4_3',
        title: 'Independent Events Criterion',
        shortCue: 'P(A \\cap B) = P(A)P(B); P(A|B) = P(A)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'P(A \\cap B) = P(A) \\cdot P(B)'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Total Probability Law & Bayes\' Theorem',
    shortTitle: 'Total Probability & Bayes',
    description: 'Partition of sample space S into mutually exclusive and exhaustive events E_1, E_2, ..., E_n, Total Probability Law P(A) = sum P(E_i)P(A|E_i), and Bayes\' theorem for posterior inverse probability.',
    streamId: 'stream_b',
    iconName: 'AlertTriangle',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    readTabConceptIndex: 4,
    keyFormula: 'P(A) = \\sum_{i=1}^n P(E_i) P(A|E_i), \\quad P(E_k|A) = \\frac{P(E_k) P(A|E_k)}{\\sum_{i=1}^n P(E_i) P(A|E_i)}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'BayesTheoremTreeVisualizer',
    corePrinciples: [
      'Partitions {E_i} must be pairwise disjoint (E_i \\cap E_j = \\emptyset) and collectively exhaustive (\\bigcup E_i = S).',
      'Total probability computes the overall probability of evidence event A across all possible historical causes E_i.',
      'Bayes\' theorem updates prior probability P(E_k) into posterior probability P(E_k|A) given observed evidence A.'
    ],
    pitfalls: [
      'Inverting the hypothesis and evidence: confusing the likelihood P(A|E_k) with the posterior P(E_k|A).',
      'Failing to verify that the partition events {E_i} cover all possible outcomes with sum P(E_i) = 1.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Partition of Sample Space',
        shortCue: 'Disjoint E_i and sum P(E_i) = 1',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\sum_{i=1}^n P(E_i) = 1 \\quad (E_i \\cap E_j = \\emptyset)'
      },
      {
        id: 'c5_2',
        title: 'Law of Total Probability',
        shortCue: 'P(A) = sum P(E_i) P(A|E_i)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'P(A) = \\sum_{i=1}^n P(E_i) P(A|E_i)'
      },
      {
        id: 'c5_3',
        title: 'Bayes\' Inverse Posterior Theorem',
        shortCue: 'P(E_k|A) = [P(E_k)P(A|E_k)] / P(A)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'P(E_k|A) = \\frac{P(E_k) P(A|E_k)}{\\sum_{j=1}^n P(E_j) P(A|E_j)}'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Random Variables & Probability Distributions',
    shortTitle: 'Random Variables & Distributions',
    description: 'Discrete random variable X, probability mass function P(X = x_i) = p_i with sum p_i = 1, expected value (mean) E[X] = sum x_i p_i, and variance Var(X) = E[X^2] - (E[X])^2.',
    streamId: 'stream_b',
    iconName: 'Layers',
    accentHex: '#F43F5E',
    accentBg: 'rgba(244, 63, 94, 0.1)',
    borderColor: 'rgba(244, 63, 94, 0.3)',
    readTabConceptIndex: 5,
    keyFormula: 'E[X] = \\mu = \\sum x_i p_i, \\quad \\text{Var}(X) = \\sigma^2 = \\sum x_i^2 p_i - (\\mu)^2',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'DispersionVarianceVisualizer',
    corePrinciples: [
      'Probability distribution requires all p_i >= 0 and sum p_i = 1.',
      'Expectation E[X] represents the probability-weighted center of mass of the distribution.',
      'Variance Var(X) = E[(X - mu)^2] = E[X^2] - (E[X])^2 measures the spread of the random variable.'
    ],
    pitfalls: [
      'Calculating Var(X) as sum (x_i p_i)^2 instead of sum x_i^2 p_i - (sum x_i p_i)^2.',
      'Forgetting that Var(aX + b) = a^2 Var(X), where additive shift b has zero effect on variance.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Probability Mass Function (PMF)',
        shortCue: 'p_i >= 0 and sum p_i = 1',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\sum_{i=1}^n p_i = 1'
      },
      {
        id: 'c6_2',
        title: 'Mathematical Expectation E[X]',
        shortCue: 'E[X] = sum x_i * p_i',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'E[X] = \\sum_{i=1}^n x_i p_i'
      },
      {
        id: 'c6_3',
        title: 'Variance & Standard Deviation of Random Variable',
        shortCue: 'Var(X) = E[X^2] - (E[X])^2',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\text{Var}(X) = E[X^2] - (E[X])^2'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Mean Deviation Formulations',
    category: 'Statistical Dispersion',
    latex: '\\text{MD}(\\bar{x}) = \\frac{1}{N} \\sum f_i |x_i - \\bar{x}|, \\quad \\text{MD}(M) = \\frac{1}{N} \\sum f_i |x_i - M|',
    variables: 'N = \\sum f_i',
    conditions: 'MD is minimized strictly about the median M.',
    trap: 'Computing squared deviations instead of absolute deviations.'
  },
  {
    id: 'f2',
    name: 'Computational Variance Formula',
    category: 'Statistical Dispersion',
    latex: '\\sigma^2 = \\frac{1}{N} \\sum x_i^2 - (\\bar{x})^2',
    variables: 'N = \\text{total sample size}',
    conditions: 'Valid for both ungrouped and grouped datasets.',
    trap: 'Squaring the entire sum (sum x_i)^2 instead of summing the individual squares sum x_i^2.'
  },
  {
    id: 'f3',
    name: 'Linear Transformation of Variance & Std Dev',
    category: 'Statistical Dispersion',
    latex: 'y_i = a x_i + b \\implies \\bar{y} = a \\bar{x} + b, \\quad \\sigma_y = |a| \\sigma_x, \\quad \\sigma_y^2 = a^2 \\sigma_x^2',
    variables: 'a, b \\in \\mathbb{R}',
    conditions: 'Applies to any linear shift and scaling.',
    trap: 'Forgetting the absolute value: standard deviation is always positive, even if a < 0.'
  },
  {
    id: 'f4',
    name: 'General Addition Theorem of Probability',
    category: 'Axiomatic Probability',
    latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
    variables: 'A, B \\subseteq S',
    conditions: 'General rule for any two arbitrary events in sample space S.',
    trap: 'Assuming P(A U B) = P(A) + P(B) without verifying that events are mutually exclusive.'
  },
  {
    id: 'f5',
    name: 'Conditional Probability Definition',
    category: 'Conditional & Bayesian Probability',
    latex: 'P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) > 0)',
    variables: 'P(B) > 0',
    conditions: 'Conditioning event B must have non-zero probability.',
    trap: 'Dividing by P(A) instead of the conditioning event P(B).'
  },
  {
    id: 'f6',
    name: 'Independent Events Product Criterion',
    category: 'Conditional & Bayesian Probability',
    latex: 'P(A \\cap B) = P(A) \\cdot P(B) \\iff P(A|B) = P(A)',
    variables: 'A, B \\text{ independent}',
    conditions: 'Valid if and only if occurrence of B does not alter probability of A.',
    trap: 'Confusing independence P(A \\cap B) = P(A)P(B) with disjointness P(A \\cap B) = 0.'
  },
  {
    id: 'f7',
    name: 'Law of Total Probability',
    category: 'Conditional & Bayesian Probability',
    latex: 'P(A) = \\sum_{i=1}^n P(E_i) P(A|E_i)',
    variables: '\\{E_i\\} \\text{ partition of } S',
    conditions: 'E_i must be pairwise disjoint and collectively exhaustive.',
    trap: 'Omitting prior probabilities P(E_i) when summing the conditional terms.'
  },
  {
    id: 'f8',
    name: 'Bayes\' Theorem for Posterior Probability',
    category: 'Conditional & Bayesian Probability',
    latex: 'P(E_k|A) = \\frac{P(E_k) P(A|E_k)}{\\sum_{i=1}^n P(E_i) P(A|E_i)}',
    variables: 'E_k \\text{ target cause}',
    conditions: 'Requires prior P(E_k) and likelihoods P(A|E_i).',
    trap: 'Swapping likelihood P(A|E_k) with posterior P(E_k|A).'
  },
  {
    id: 'f9',
    name: 'Expectation & Variance of Random Variable',
    category: 'Random Variables & Distributions',
    latex: 'E[X] = \\sum x_i p_i, \\quad \\text{Var}(X) = \\sum x_i^2 p_i - (E[X])^2',
    variables: 'p_i = P(X = x_i), \\; \\sum p_i = 1',
    conditions: 'Valid for discrete probability mass functions.',
    trap: 'Assuming Var(aX + b) = a Var(X) + b. The correct scaling is a^2 Var(X).'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Measures of Dispersion (M1)',
    targetChapter: 'Sets and Logic',
    relationship: 'Axiomatic Sample Spaces as Universal Sets',
    takeaway: 'Sample spaces S and events A are rigorous mathematical sets obeying union, intersection, and complement algebra.'
  },
  {
    id: 'b2',
    sourceModule: 'Variance & Scaling Laws (M2)',
    targetChapter: 'Quantum Mechanics & Uncertainty',
    relationship: 'Quantum Uncertainty as Statistical Standard Deviation',
    takeaway: 'Heisenberg uncertainty principle Delta x * Delta p >= hbar / 2 is mathematically formulated via standard deviations of operator observables.'
  },
  {
    id: 'b3',
    sourceModule: 'Axiomatic Probability (M3)',
    targetChapter: 'Permutations and Combinations',
    relationship: 'Classical Probability via Counting Techniques',
    takeaway: 'Favorable outcomes m and total outcomes n in classical probability P(A) = m/n are enumerated via combinatorial nCr and nPr principles.'
  },
  {
    id: 'b4',
    sourceModule: 'Conditional Probability (M4)',
    targetChapter: 'Genetics & Heredity',
    relationship: 'Mendelian Inheritance via Conditional Branching',
    takeaway: 'Punnett square genotype inheritance and pedigree disease risks are exact applications of conditional probability trees.'
  },
  {
    id: 'b5',
    sourceModule: 'Bayes\' Theorem (M5)',
    targetChapter: 'Medical Diagnostics & Machine Learning',
    relationship: 'Updating Beliefs from Imperfect Diagnostic Tests',
    takeaway: 'A positive medical test for a rare disease often yields a low posterior probability due to the dominant effect of low prior base rates.'
  },
  {
    id: 'b6',
    sourceModule: 'Random Variables & PMF (M6)',
    targetChapter: 'Thermodynamics & Kinetic Theory',
    relationship: 'Maxwell-Boltzmann Distribution & Ensembles',
    takeaway: 'Thermal energy and molecular speed distributions are continuous random variables whose expectations govern thermodynamic temperature.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'Variance Origin/Scale Law',
    question: 'If the variance of a dataset x_1, x_2, ..., x_n is 9, what is the variance of the transformed dataset y_i = -2 x_i + 7?',
    options: ['36', '18', '-18', '-36'],
    correctIndex: 0,
    explanation: 'Using the scaling property of variance: Var(a x + b) = a^2 Var(x). Here a = -2 and b = 7. Thus Var(y) = (-2)^2 * Var(x) = 4 * 9 = 36. Shift +7 has zero effect on variance.'
  },
  {
    id: 'mc2',
    topicTag: 'Addition & Conditional Probability',
    question: 'If A and B are two events such that P(A) = 0.4, P(B) = 0.8, and P(B|A) = 0.6, find P(A ∪ B).',
    options: ['0.96', '0.84', '0.72', '0.64'],
    correctIndex: 0,
    explanation: 'First, find intersection: P(A ∩ B) = P(A) * P(B|A) = 0.4 * 0.6 = 0.24. Then by addition theorem: P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = 0.4 + 0.8 - 0.24 = 1.20 - 0.24 = 0.96.'
  },
  {
    id: 'mc3',
    topicTag: 'Independent Binomial Tosses',
    question: 'A coin is biased such that heads is twice as likely as tails. What is the probability of obtaining exactly one head in two independent tosses?',
    options: ['4/9', '2/9', '1/3', '5/9'],
    correctIndex: 0,
    explanation: 'Let P(T) = p, then P(H) = 2p. Since p + 2p = 1 => 3p = 1 => P(T) = 1/3 and P(H) = 2/3. Exactly one head in two tosses: HT or TH. P(HT) + P(TH) = (2/3 * 1/3) + (1/3 * 2/3) = 2/9 + 2/9 = 4/9.'
  },
  {
    id: 'mc4',
    topicTag: 'Bayes\' Theorem',
    question: 'Bag A contains 3 red and 2 white balls; Bag B contains 2 red and 5 white balls. A bag is chosen at random and a ball drawn is found to be red. What is the probability that it was drawn from Bag A?',
    options: ['21/31', '10/31', '3/5', '1/2'],
    correctIndex: 0,
    explanation: 'P(B_A) = 1/2, P(B_B) = 1/2. P(R|B_A) = 3/5, P(R|B_B) = 2/7. Total P(R) = (1/2)(3/5) + (1/2)(2/7) = 3/10 + 1/7 = (21 + 10)/70 = 31/70. By Bayes theorem: P(B_A|R) = [(1/2)(3/5)] / (31/70) = (3/10) / (31/70) = (3/10) * (70/31) = 21/31.'
  },
  {
    id: 'mc5',
    topicTag: 'Mean Deviation Minimum',
    question: 'For any dataset, the sum of absolute deviations \\sum |x_i - A| is minimized when A equals:',
    options: ['Median', 'Mean', 'Mode', 'Geometric Mean'],
    correctIndex: 0,
    explanation: 'It is a fundamental theorem of mathematical statistics that the sum of absolute deviations sum |x_i - A| is minimized when A = Median. (In contrast, the sum of squared deviations sum (x_i - A)^2 is minimized when A = Mean!).'
  }
];

export const STREAM_CONNECTIONS = [
  {
    id: 'conn_1_2',
    source: 'm1',
    target: 'm2',
    label: 'Mean Deviation -> Quadratic Variance & Scaling',
    color: '#06B6D4'
  },
  {
    id: 'conn_2_6',
    source: 'm2',
    target: 'm6',
    label: 'Sample Variance -> Random Variable Variance',
    color: '#3B82F6'
  },
  {
    id: 'conn_3_4',
    source: 'm3',
    target: 'm4',
    label: 'Axiomatic Sets -> Conditional Sample Space Reduction',
    color: '#10B981'
  },
  {
    id: 'conn_4_5',
    source: 'm4',
    target: 'm5',
    label: 'Conditioning -> Partition & Bayes\' Inverse Law',
    color: '#F59E0B'
  },
  {
    id: 'conn_5_6',
    source: 'm5',
    target: 'm6',
    label: 'Bayesian Partitions -> Probability Mass Functions',
    color: '#A855F7'
  },
  {
    id: 'conn_3_5',
    source: 'm3',
    target: 'm5',
    label: 'Exhaustive Events -> Total Probability Theorem',
    color: '#F43F5E'
  }
];
