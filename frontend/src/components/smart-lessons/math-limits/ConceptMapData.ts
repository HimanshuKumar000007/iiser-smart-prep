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
  subtitle?: string;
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
  visualizerKey: 'EpsilonDeltaLimitVisualizer' | 'StandardTrigLimitSqueezeVisualizer' | 'DiscontinuityTypesVisualizer' | 'IntermediateValueTheoremVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Limit Theorems & Laws' | 'Standard Transcendental Limits' | 'Continuity Criteria' | 'Theorems of Continuous Functions';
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
    title: 'Limits Theory, Evaluation & Standard Limits',
    shortDesc: 'Neighborhoods, left/right limits, algebraic indeterminate resolution, Squeeze theorem, and transcendental limits (trig, exp, log)',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Continuity, Theorems & Discontinuity Diagnostics',
    shortDesc: '3-point continuity criterion, piecewise parameter matching, Intermediate Value Theorem (IVT), and classification of singularities',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Limit Foundations, One-Sided Limits & Existence',
    shortTitle: 'Limit Foundations',
    description: 'Punctured neighborhoods, asymptotic convergence, independent evaluation of left-hand limit (LHL) and right-hand limit (RHL), and the fundamental existence theorem LHL = RHL = L.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 0,
    keyFormula: '\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'EpsilonDeltaLimitVisualizer',
    corePrinciples: [
      'Limit describes neighborhood behavior, completely independent of whether f(c) exists or its value.',
      'A two-sided limit exists if and only if both one-sided limits exist independently and are equal finite numbers.',
      'Cauchy epsilon-delta: for every epsilon > 0, there exists delta > 0 such that 0 < |x - c| < delta implies |f(x) - L| < epsilon.'
    ],
    pitfalls: [
      'Confusing the limit lim_{x->c} f(x) with the function value f(c).',
      'Forgetting that for functions with boundaries (e.g. sqrt(x) at x = 0), limits can only approach from within the domain.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Neighborhoods & Cauchy Epsilon-Delta Definition',
        shortCue: '0 < |x - c| < delta => |f(x) - L| < epsilon',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '0 < |x - c| < \\delta \\implies |f(x) - L| < \\epsilon'
      },
      {
        id: 'c1_2',
        title: 'One-Sided Limits (LHL & RHL)',
        shortCue: 'x = c - h vs x = c + h as h -> 0+',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'LHL = \\lim_{h \\to 0^+} f(c - h), \\quad RHL = \\lim_{h \\to 0^+} f(c + h)'
      },
      {
        id: 'c1_3',
        title: 'Limit Failure Modes (Oscillation & Infinite Blowup)',
        shortCue: 'sin(1/x) oscillates DNE; 1/x blows up',
        hasFormula: false,
        hasTrap: true,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Algebraic Limit Laws & Squeeze Theorem',
    subtitle: 'Limit Arithmetic & Sandwich Principle',
    shortTitle: 'Algebraic Laws & Squeeze',
    description: 'Limit arithmetic (sum, difference, product, quotient), resolving 0/0 and inf/inf indeterminate forms via algebraic factorization and rationalization, power formula (x^n - a^n)/(x - a) = n a^(n-1), and the Squeeze (Sandwich) theorem.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#3B82F6',
    accentBg: 'rgba(59, 130, 246, 0.1)',
    borderColor: 'rgba(59, 130, 246, 0.3)',
    readTabConceptIndex: 1,
    keyFormula: 'g(x) \\le f(x) \\le h(x) \\quad \\& \\quad \\lim g = \\lim h = L \\implies \\lim f = L',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'StandardTrigLimitSqueezeVisualizer',
    corePrinciples: [
      'Limit distributes over algebraic operations only when the individual limits exist and the denominator limit is non-zero.',
      'The 7 indeterminate forms: 0/0, inf/inf, 0 * inf, inf - inf, 1^inf, 0^0, inf^0.',
      'Squeeze theorem bounds an intractable oscillating function between two convergent envelopes.'
    ],
    pitfalls: [
      'Treating 1^infinity as 1. It is indeterminate and evaluates to exp(lim g(x)[f(x) - 1]).',
      'Distributing limits across terms when one of the limits is infinite (inf - inf).'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Limit Algebra & Quotient Law',
        shortCue: 'lim (f/g) = (lim f)/(lim g) provided lim g != 0',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\frac{\\lim f}{\\lim g} \\quad (\\lim g \\neq 0)'
      },
      {
        id: 'c2_2',
        title: 'Algebraic Power Identity',
        shortCue: 'lim (x^n - a^n)/(x - a) = n a^(n-1)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}'
      },
      {
        id: 'c2_3',
        title: 'Sandwich / Squeeze Theorem Bounds',
        shortCue: '-|x| <= x sin(1/x) <= |x| => limit is 0',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'g(x) \\le f(x) \\le h(x) \\implies \\lim f(x) = L'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Standard Trigonometric, Exponential & Log Limits',
    subtitle: 'Transcendental Asymptotic Limits',
    shortTitle: 'Transcendental Limits',
    description: 'Evaluation of fundamental transcendental limits: lim (sin x)/x = 1, lim (tan x)/x = 1, lim (1 - cos x)/x^2 = 1/2, lim (e^x - 1)/x = 1, lim ln(1 + x)/x = 1, and the indeterminate power formula (1 + x)^(1/x) -> e.',
    streamId: 'stream_a',
    iconName: 'Sparkles',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
    readTabConceptIndex: 2,
    keyFormula: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}, \\quad \\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'StandardTrigLimitSqueezeVisualizer',
    corePrinciples: [
      'Angle x in trigonometric limits MUST be in radians. For degrees: lim (sin x^o)/x = pi / 180.',
      'lim (1 - cos x)/x^2 = 1/2 is derived via double angle 2 sin^2(x/2) / x^2.',
      'Exponential limit lim (a^x - 1)/x = ln a characterizes the natural rate of exponential change at zero.'
    ],
    pitfalls: [
      'Evaluating [sin x / x] as 1. Because (sin x)/x < 1 for small x != 0, the greatest integer [ (sin x)/x ] is strictly 0!',
      'Forgetting that for (tan x)/x, tan x > x for x in (0, pi/2), so [(tan x)/x] = 1.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Fundamental Trigonometric Limit (sin x)/x',
        shortCue: 'Area comparison in unit circle => cos x < sin x / x < 1',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1'
      },
      {
        id: 'c3_2',
        title: 'Cosine Second-Order & Tangent Limits',
        shortCue: '(1 - cos x)/x^2 -> 1/2, (tan x)/x -> 1',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}'
      },
      {
        id: 'c3_3',
        title: 'Exponential & Logarithmic Limits',
        shortCue: '(e^x - 1)/x -> 1, ln(1+x)/x -> 1, (1+x)^(1/x) -> e',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a, \\quad \\lim_{x \\to 0} (1+x)^{1/x} = e'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Continuity at a Point & Over Closed Intervals',
    subtitle: 'The 3-Point Criterion & Cauchy Continuity',
    shortTitle: 'Continuity Foundations',
    description: 'The 3-step test for continuity: f(c) exists, lim_{x->c} f(x) exists finitely, and lim_{x->c} f(x) = f(c). Continuity over closed intervals [a, b] via one-sided continuity at endpoints, and piecewise parameter matching.',
    streamId: 'stream_b',
    iconName: 'CheckCircle',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    readTabConceptIndex: 3,
    keyFormula: 'f \\in C(c) \\iff \\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'DiscontinuityTypesVisualizer',
    corePrinciples: [
      'Continuity requires limit existence AND equality with the function value at that specific point.',
      'Polynomials, exponentials, sines, cosines, and rational functions are continuous on their natural domains.',
      'Endpoint continuity on [a, b]: lim_{x->a^+} f(x) = f(a) and lim_{x->b^-} f(x) = f(b).'
    ],
    pitfalls: [
      'Claiming 1/x is discontinuous at x = 0. x = 0 is outside the domain! 1/x is continuous on its entire domain R\\{0}.',
      'Assuming differentiability is identical to continuity. Continuity does NOT guarantee differentiability (e.g. |x| at 0).'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'The 3-Step Continuity Test',
        shortCue: 'f(c) defined + limit exists + limit equals f(c)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lim_{x \\to c} f(x) = f(c)'
      },
      {
        id: 'c4_2',
        title: 'Interval Continuity & Endpoints',
        shortCue: 'Continuous on (a, b) + right-continuous at a + left-continuous at b',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\lim_{x \\to a^+} f(x) = f(a) \\quad \\& \\quad \\lim_{x \\to b^-} f(x) = f(b)'
      },
      {
        id: 'c4_3',
        title: 'Piecewise Parameter Stitching',
        shortCue: 'Equate LHL = RHL = f(c) to solve for parameters (a, b, k)',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Algebra of Continuity & Intermediate Value Theorem',
    subtitle: 'Preservation Under Operations & Bolzano Root Guarantee',
    shortTitle: 'Algebra of Continuity & IVT',
    description: 'Algebraic preservation of continuity under sum, difference, product, and non-zero quotient. Continuity of composite functions g(f(x)). The Intermediate Value Theorem (IVT) and Bolzano theorem for root existence.',
    streamId: 'stream_b',
    iconName: 'Grid',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 4,
    keyFormula: 'f \\in C[a, b] \\quad \\& \\quad f(a) \\cdot f(b) < 0 \\implies \\exists c \\in (a, b) : f(c) = 0',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'IntermediateValueTheoremVisualizer',
    corePrinciples: [
      'If f and g are continuous at c, then f +- g, f * g, and f/g (g(c) != 0) are continuous at c.',
      'If f is continuous at c and g is continuous at f(c), then composite g(f(x)) is continuous at c.',
      'Intermediate Value Theorem: Continuous function on [a, b] attains every value between f(a) and f(b).'
    ],
    pitfalls: [
      'Applying IVT on an interval containing a discontinuity (e.g. 1/x on [-1, 1] changes sign but has no zero).',
      'Confusing root existence with root uniqueness. IVT guarantees at least one root, not a single unique root.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Algebra of Continuous Functions',
        shortCue: 'Sum, product, quotient of continuous functions are continuous',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'f, g \\in C \\implies af + bg, \\; fg, \\; f/g \\in C'
      },
      {
        id: 'c5_2',
        title: 'Composite Function Continuity',
        shortCue: 'lim g(f(x)) = g(lim f(x)) when g is continuous',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\lim_{x \\to c} g(f(x)) = g\\left(\\lim_{x \\to c} f(x)\\right)'
      },
      {
        id: 'c5_3',
        title: 'Intermediate Value Theorem & Bolzano Root Guarantee',
        shortCue: 'f(a) * f(b) < 0 => root exists in (a, b)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'f(a) f(b) < 0 \\implies \\exists c \\in (a, b) : f(c) = 0'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Classification of Discontinuities & Parameter Solving',
    subtitle: 'Removable Holes, Jumps & Infinite Singularities',
    shortTitle: 'Discontinuity Classification',
    description: 'Systematic classification of singularities via one-sided limit diagnostics: Removable discontinuities (limit exists, hole or displaced point), Jump discontinuities (first kind: finite unequal one-sided limits), and Essential/Infinite discontinuities (second kind: infinite limits or unbounded oscillation).',
    streamId: 'stream_b',
    iconName: 'AlertTriangle',
    accentHex: '#F43F5E',
    accentBg: 'rgba(244, 63, 94, 0.1)',
    borderColor: 'rgba(244, 63, 94, 0.3)',
    readTabConceptIndex: 5,
    keyFormula: '\\text{Jump} = |\\lim_{x \\to c^+} f(x) - \\lim_{x \\to c^-} f(x)|, \\quad \\text{Removable: } \\lim_{x \\to c} f(x) \\neq f(c)',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'DiscontinuityTypesVisualizer',
    corePrinciples: [
      'Removable discontinuity: The limit exists finitely L. Redefining f(c) = L repairs continuity.',
      'Jump discontinuity (first kind): LHL and RHL are both finite but unequal. Jump magnitude is |RHL - LHL|.',
      'Essential discontinuity (second kind): At least one one-sided limit is +-inf or fails to exist (e.g. sin(1/x) at 0).'
    ],
    pitfalls: [
      'Believing that a removable discontinuity means the function has no limit. The limit exists perfectly!',
      'Thinking [x] has infinite discontinuities. [x] has jump discontinuities at every integer with jump = 1.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Removable Discontinuity (Missing Hole or Displaced Point)',
        shortCue: 'Limit exists, f(c) undefined or f(c) != L',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lim_{x \\to c} f(x) = L \\neq f(c)'
      },
      {
        id: 'c6_2',
        title: 'Jump Discontinuity (First Kind)',
        shortCue: 'Finite LHL != finite RHL; jump = |RHL - LHL|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lim_{x \\to c^-} f(x) \\neq \\lim_{x \\to c^+} f(x)'
      },
      {
        id: 'c6_3',
        title: 'Infinite & Essential Discontinuities (Second Kind)',
        shortCue: 'Vertical asymptote or infinite oscillation',
        hasFormula: false,
        hasTrap: true,
        isHighYield: false
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Algebraic Power Limit Identity',
    category: 'Limit Theorems & Laws',
    latex: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}',
    variables: 'a > 0, n \\in \\mathbb{Q}',
    conditions: 'Valid for all rational exponents n with a > 0.',
    trap: 'Forgetting that numerator and denominator must share the exact same base difference (x - a).'
  },
  {
    id: 'f2',
    name: 'Fundamental Squeeze Trigonometric Limit',
    category: 'Standard Transcendental Limits',
    latex: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{\\tan x}{x} = 1',
    variables: 'x \\text{ in radians}',
    conditions: 'Angle x must be measured in radians and converge to 0.',
    trap: 'Degree units require extra factor: lim (sin x^o)/x = pi / 180. Also [(sin x)/x] = 0.'
  },
  {
    id: 'f3',
    name: 'Cosine Second-Order Limit',
    category: 'Standard Transcendental Limits',
    latex: '\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}',
    variables: 'x \\to 0',
    conditions: 'Follows from 1 - \\cos x = 2\\sin^2(x/2).',
    trap: 'For 1 - cos(kx), denominator needs x^2 yielding k^2 / 2, not k / 2.'
  },
  {
    id: 'f4',
    name: 'Exponential Natural Rate Limit',
    category: 'Standard Transcendental Limits',
    latex: '\\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a \\quad (a > 0), \\quad \\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1',
    variables: 'a > 0, x \\to 0',
    conditions: 'Base a > 0. For base e, ln e = 1.',
    trap: 'Applying to (a^x - b^x)/x: rewrite as [(a^x - 1)/x] - [(b^x - 1)/x] = ln(a/b).'
  },
  {
    id: 'f5',
    name: 'Logarithmic Fundamental Limit',
    category: 'Standard Transcendental Limits',
    latex: '\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1',
    variables: 'x > -1, x \\to 0',
    conditions: 'Argument (1 + x) must be positive.',
    trap: 'For ln(1 + kx)/x, the limit is k.'
  },
  {
    id: 'f6',
    name: 'Indeterminate Power 1^inf Evaluation Formula',
    category: 'Limit Theorems & Laws',
    latex: '\\lim_{x \\to c} [f(x)]^{g(x)} = e^{\\lim_{x \\to c} g(x)[f(x) - 1]}',
    variables: 'f(x) \\to 1, g(x) \\to \\infty',
    conditions: 'Applicable specifically to the indeterminate form 1^\\infty.',
    trap: 'Assuming 1^inf evaluates to 1. It always requires exponential transformation.'
  },
  {
    id: 'f7',
    name: '3-Point Continuity Criterion',
    category: 'Continuity Criteria',
    latex: 'f(c) \\text{ defined } \\; \\wedge \\; \\lim_{x \\to c} f(x) = L \\; \\wedge \\; L = f(c)',
    variables: 'c \\in \\text{Domain}(f)',
    conditions: 'All three parts must hold simultaneously.',
    trap: 'Checking only that the limit exists. Limit existence does not guarantee continuity.'
  },
  {
    id: 'f8',
    name: 'Intermediate Value Theorem (Bolzano Root Guarantee)',
    category: 'Theorems of Continuous Functions',
    latex: 'f \\in C[a, b], \\; f(a) \\cdot f(b) < 0 \\implies \\exists c \\in (a, b) : f(c) = 0',
    variables: 'f \\in C[a, b]',
    conditions: 'Continuity over the ENTIRE closed interval [a, b].',
    trap: 'Applying IVT when f has an asymptote or jump inside (a, b).'
  },
  {
    id: 'f9',
    name: 'L-Hopital Differential Evaluation',
    category: 'Limit Theorems & Laws',
    latex: '\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\lim_{x \\to c} \\frac{f\'(x)}{g\'(x)}',
    variables: '0/0 \\text{ or } \\pm\\infty/\\pm\\infty',
    conditions: 'Only valid for 0/0 or inf/inf forms, with differentiable f, g near c.',
    trap: 'Differentiating as a quotient rule (f/g)\' instead of differentiating numerator and denominator separately!'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Limit Foundations (M1)',
    targetChapter: 'Derivatives & Differentiability',
    relationship: 'Limit of Difference Quotient Defines Derivative',
    takeaway: "The derivative f'(x) = lim_{h->0} [f(x+h) - f(x)]/h is fundamentally an indeterminate 0/0 limit evaluated via one-sided limit principles."
  },
  {
    id: 'b2',
    sourceModule: 'Algebraic Laws & Squeeze (M2)',
    targetChapter: 'Sequences & Series',
    relationship: 'Continuous Squeeze -> Discrete Sandwich Rule',
    takeaway: 'The Squeeze theorem for functions is identical to the Sandwich theorem for sequences, proving convergence of terms like (n!)/n^n -> 0.'
  },
  {
    id: 'b3',
    sourceModule: 'Transcendental Limits (M3)',
    targetChapter: 'Trigonometric Functions & Calculus',
    relationship: 'Trig Limits Ground All Trig Derivatives',
    takeaway: 'The derivation of d/dx(sin x) = cos x depends strictly on the fundamental limit lim_{x->0} (sin x)/x = 1.'
  },
  {
    id: 'b4',
    sourceModule: 'Continuity Foundations (M4)',
    targetChapter: 'Differentiability & Mean Value Theorems',
    relationship: 'Continuity is Prerequisite for Differentiability',
    takeaway: 'Differentiability strictly implies continuity; without continuity on [a, b], neither Rolle theorem nor Lagrange Mean Value Theorem can be applied.'
  },
  {
    id: 'b5',
    sourceModule: 'Algebra of Continuity & IVT (M5)',
    targetChapter: 'Quadratic Equations & Polynomial Theory',
    relationship: 'Sign Change Guarantees Real Roots',
    takeaway: 'Odd-degree real polynomials must cross the x-axis at least once by IVT because P(x) -> -inf as x -> -inf and P(x) -> +inf as x -> +inf.'
  },
  {
    id: 'b6',
    sourceModule: 'Discontinuity Classification (M6)',
    targetChapter: 'Definite Integrals & Riemann Sums',
    relationship: 'Integrability Across Discontinuities',
    takeaway: 'Functions with finite jump or removable discontinuities remain Riemann integrable on [a, b], while infinite asymptotes lead to improper integrals.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question: 'Evaluate the limit: \\lim_{x \\to 0} \\frac{\\sin(5x)}{\\tan(2x)}.',
    options: ['5/2', '2/5', '1', 'Does not exist'],
    correctIndex: 0,
    explanation: 'Rewrite as [ (\\sin(5x) / 5x) * 5 ] / [ (\\tan(2x) / 2x) * 2 ]. As x -> 0, both standard limits tend to 1, leaving (1 * 5) / (1 * 2) = 5/2.',
    topicTag: 'Transcendental Limits'
  },
  {
    id: 'mc2',
    question: 'Evaluate the limit of the floor function: \\lim_{x \\to 0} \\left[ \\frac{\\sin x}{x} \\right], where [.] denotes greatest integer function.',
    options: ['1', '0', '-1', 'Does not exist'],
    correctIndex: 1,
    explanation: 'For all x in (-pi/2, pi/2) with x != 0, \\sin x < x for x > 0 and |\\sin x| < |x|. Thus (\\sin x)/x < 1 strictly. As x -> 0, (\\sin x)/x approaches 1 from below (e.g. 0.999...). Hence [ (\\sin x)/x ] = 0 for all x near 0. The limit is 0!',
    topicTag: 'Squeeze & Greatest Integer'
  },
  {
    id: 'mc3',
    question: 'Find k such that f(x) = (1 - \\cos(4x)) / (2x^2) for x != 0 and f(0) = k is continuous at x = 0.',
    options: ['2', '4', '8', '16'],
    correctIndex: 1,
    explanation: 'lim_{x->0} (1 - \\cos(4x)) / (2x^2). Using 1 - \\cos u = 2\\sin^2(u/2): 1 - \\cos(4x) = 2\\sin^2(2x). So 2\\sin^2(2x) / (2x^2) = (\\sin(2x) / x)^2 = 4 (\\sin(2x)/(2x))^2 -> 4(1)^2 = 4. For continuity, k = 4.',
    topicTag: 'Continuity & Parameters'
  },
  {
    id: 'mc4',
    question: 'Consider f(x) = x^5 - 3x - 1 on the interval [1, 2]. What does the Intermediate Value Theorem guarantee?',
    options: [
      'f(x) has no roots in (1, 2)',
      'f(x) has at least one root in (1, 2)',
      'f(x) is discontinuous in [1, 2]',
      'f(x) has exactly 5 roots in (1, 2)'
    ],
    correctIndex: 1,
    explanation: 'f is a polynomial, so continuous everywhere on [1, 2]. f(1) = 1 - 3 - 1 = -3 < 0. f(2) = 32 - 6 - 1 = 25 > 0. Since f(1) * f(2) < 0, IVT guarantees at least one root c in (1, 2) where f(c) = 0.',
    topicTag: 'Intermediate Value Theorem'
  },
  {
    id: 'mc5',
    question: 'What type of discontinuity does f(x) = \\frac{|x - 3|}{x - 3} have at x = 3?',
    options: [
      'Removable discontinuity',
      'Jump (first kind) discontinuity with jump amplitude 2',
      'Infinite vertical asymptote discontinuity',
      'f(x) is continuous at x = 3'
    ],
    correctIndex: 1,
    explanation: 'For x > 3: |x - 3| / (x - 3) = (x - 3)/(x - 3) = +1, so RHL = +1. For x < 3: |x - 3| / (x - 3) = -(x - 3)/(x - 3) = -1, so LHL = -1. Both one-sided limits are finite but unequal. This is a jump discontinuity with amplitude |1 - (-1)| = 2.',
    topicTag: 'Discontinuity Classification'
  }
];

export const STREAM_CONNECTIONS = [
  {
    id: 'conn_1_2',
    source: 'm1',
    target: 'm2',
    label: 'Neighborhoods -> Indeterminate Resolution',
    color: '#06B6D4'
  },
  {
    id: 'conn_2_3',
    source: 'm2',
    target: 'm3',
    label: 'Sandwich Bounds -> Transcendental Expansions',
    color: '#3B82F6'
  },
  {
    id: 'conn_1_4',
    source: 'm1',
    target: 'm4',
    label: 'Limit Existence -> 3-Point Continuity',
    color: '#A855F7'
  },
  {
    id: 'conn_4_5',
    source: 'm4',
    target: 'm5',
    label: 'Continuity -> Topological IVT Root Guarantee',
    color: '#F59E0B'
  },
  {
    id: 'conn_4_6',
    source: 'm4',
    target: 'm6',
    label: 'Continuity Violations -> Discontinuity Taxonomy',
    color: '#F43F5E'
  },
  {
    id: 'conn_5_6',
    source: 'm5',
    target: 'm6',
    label: 'IVT Breakdowns -> Singularity Diagnostics',
    color: '#EC4899'
  }
];
