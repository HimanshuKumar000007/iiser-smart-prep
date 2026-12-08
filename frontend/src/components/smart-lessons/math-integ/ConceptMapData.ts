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
  visualizerKey: 'RiemannSumToDefiniteIntegralVisualizer' | 'FundamentalTheoremCalculusVisualizer' | 'DefiniteIntegralSymmetryVisualizer' | 'AreaBetweenTwoCurvesVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Indefinite Standard Forms' | 'Techniques of Integration' | 'Definite Properties & FTC' | 'Area & Geometric Applications';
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
    title: 'Indefinite Integration & Analytical Techniques',
    shortDesc: 'Antiderivative foundations, substitution method, trigonometric transformations, integration by parts (ILATE), partial fractions, and standard quadratic forms',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Definite Integrals & Geometric Applications',
    shortDesc: 'Riemann sum limits, Fundamental Theorem of Calculus (FTC), King\'s rule, symmetry properties, and area bounded under curves and between intersecting graphs',
    accentColor: '#F59E0B',
    borderColor: '#D97706'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Antiderivative Foundations & Standard Integrals',
    shortTitle: 'Antiderivatives & Standard Forms',
    description: 'Integration as the inverse operation of differentiation, family of primitive curves with constant of integration C, power rule for n != -1, exponential integrals, standard trigonometric forms, and the reciprocal integral int 1/x dx = ln|x| + C.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 0,
    keyFormula: '\\int x^n dx = \\frac{x^{n+1}}{n+1} + C \\; (n \\neq -1), \\quad \\int \\frac{1}{x} dx = \\ln|x| + C, \\quad \\int e^{ax} dx = \\frac{e^{ax}}{a} + C',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'RiemannSumToDefiniteIntegralVisualizer',
    corePrinciples: [
      'Indefinite integral represents the complete family of antiderivatives differing only by a vertical shift constant C.',
      'Linearity: \\int [a f(x) + b g(x)] dx = a \\int f(x) dx + b \\int g(x) dx.',
      'Power rule fails exclusively at n = -1, which generates the natural logarithm ln|x|.'
    ],
    pitfalls: [
      'Forgetting the absolute value in \\int (1/x) dx = \\ln|x| + C. Without the absolute value, the domain is improperly restricted to x > 0.',
      'Omitting the integration constant C in indefinite integrals, causing errors in initial value problems.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Antiderivative Family & Linearity',
        shortCue: 'd/dx[F(x) + C] = f(x)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int f(x) dx = F(x) + C \\iff F\'(x) = f(x)'
      },
      {
        id: 'c1_2',
        title: 'Power Rule & Natural Logarithm',
        shortCue: 'x^(n+1)/(n+1) for n != -1; ln|x| for n = -1',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\int \\frac{1}{x} dx = \\ln|x| + C'
      },
      {
        id: 'c1_3',
        title: 'Trigonometric & Exponential Primitives',
        shortCue: 'int sin x = -cos x, int cos x = sin x, int sec^2 x = tan x',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\int \\sec^2 x \\, dx = \\tan x + C, \\quad \\int \\sec x \\tan x \\, dx = \\sec x + C'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Substitution Method & Trigonometric Transformations',
    shortTitle: 'Substitution & Trig Transformations',
    description: 'Change of variables theorem int f(g(x))g\'(x)dx = int f(u)du, handling linear substitutions (ax + b), trigonometric identity expansions (half-angle, product-to-sum), and canonical trigonometric substitutions (x = a sin theta, a tan theta, a sec theta).',
    streamId: 'stream_a',
    iconName: 'Sparkles',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
    readTabConceptIndex: 1,
    keyFormula: '\\int f(g(x)) g\'(x) dx = \\int f(u) du \\quad (u = g(x)), \\quad \\int \\frac{f\'(x)}{f(x)} dx = \\ln|f(x)| + C',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'RiemannSumToDefiniteIntegralVisualizer',
    corePrinciples: [
      'Substitution reverses the chain rule of differentiation by grouping the inner derivative g\'(x) with dx.',
      'Logarithmic derivative pattern: Whenever numerator is the exact derivative of denominator, integral is ln|denominator|.',
      'For sqrt(a^2 - x^2) substitute x = a sin theta; for sqrt(a^2 + x^2) substitute x = a tan theta; for sqrt(x^2 - a^2) substitute x = a sec theta.'
    ],
    pitfalls: [
      'Forgetting to transform the differential dx = du / g\'(x), leading to mixed x and u expressions.',
      'In definite integrals, forgetting to change the upper and lower limits when switching from x to u.'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Derivative-Targeted Substitution',
        shortCue: 'Identify u = g(x) such that du = g\'(x)dx is present',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int [g(x)]^n g\'(x) dx = \\frac{[g(x)]^{n+1}}{n+1} + C'
      },
      {
        id: 'c2_2',
        title: 'Trigonometric Reduction & Powers',
        shortCue: 'sin^2 x = (1 - cos 2x)/2, cos^2 x = (1 + cos 2x)/2',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int \\sin^2 x \\, dx = \\frac{x}{2} - \\frac{\\sin 2x}{4} + C'
      },
      {
        id: 'c2_3',
        title: 'Standard Quadratic Substitutions',
        shortCue: '1/(x^2 + a^2) -> (1/a) arctan(x/a), 1/sqrt(a^2 - x^2) -> arcsin(x/a)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a} \\arctan\\left(\\frac{x}{a}\\right) + C'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Integration by Parts & Partial Fraction Decomposition',
    shortTitle: 'Parts & Partial Fractions',
    description: 'Leibniz product rule reversal int u v\' dx = u v - int u\' v dx, ILATE priority heuristic (Inverse, Logarithmic, Algebraic, Trigonometric, Exponential), recurring cyclic integrals (e.g. e^(ax) sin bx), and algebraic partial fraction decomposition.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#3B82F6',
    accentBg: 'rgba(59, 130, 246, 0.1)',
    borderColor: 'rgba(59, 130, 246, 0.3)',
    readTabConceptIndex: 2,
    keyFormula: '\\int u \\, dv = u v - \\int v \\, du, \\quad \\int e^x [f(x) + f\'(x)] dx = e^x f(x) + C',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'RiemannSumToDefiniteIntegralVisualizer',
    corePrinciples: [
      'ILATE rule designates the function appearing earlier in the priority order as first function u.',
      'The classic Euler shortcut: int e^x [f(x) + f\'(x)] dx = e^x f(x) + C solves many difficult IAT problems in one step.',
      'Partial fractions require degree(P) < degree(Q); if improper, polynomial long division must precede decomposition.'
    ],
    pitfalls: [
      'Sign errors in integration by parts: - int v du often requires distributing a negative across multiple terms.',
      'Applying partial fractions directly on improper rational functions without performing polynomial long division first.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Integration by Parts & ILATE Hierarchy',
        shortCue: 'int u v\' = u v - int u\' v',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\int u v \\, dx = u \\int v dx - \\int \\left( u\' \\int v dx \\right) dx'
      },
      {
        id: 'c3_2',
        title: 'The e^x [f(x) + f\'(x)] Master Shortcut',
        shortCue: 'int e^x [f(x) + f\'(x)] dx = e^x f(x) + C',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int e^x [f(x) + f\'(x)] dx = e^x f(x) + C'
      },
      {
        id: 'c3_3',
        title: 'Partial Fraction Expansions',
        shortCue: 'A/(x - a) + B/(x - b) + (Cx + D)/(x^2 + px + q)',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Fundamental Theorem of Calculus & Definite Integrals',
    shortTitle: 'Fundamental Theorem of Calculus',
    description: 'Definite integral as the limit of a Riemann sum, Fundamental Theorem of Calculus Part 1 (differentiation of an integral accumulation function), Leibniz rule for variable limits, and FTC Part 2 (evaluation via antiderivative difference F(b) - F(a)).',
    streamId: 'stream_b',
    iconName: 'Zap',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 3,
    keyFormula: '\\frac{d}{dx}\\left[\\int_{u(x)}^{v(x)} f(t) dt\\right] = f(v(x)) v\'(x) - f(u(x)) u\'(x), \\quad \\int_a^b f(x) dx = F(b) - F(a)',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'FundamentalTheoremCalculusVisualizer',
    corePrinciples: [
      'FTC Part 1 establishes differentiation and integration as exact inverse operations.',
      'Leibniz Integral Rule differentiates an integral with variable limits by evaluating the integrand at each limit multiplied by that limit\'s derivative.',
      'Definite integral int_a^b f(x)dx is a unique scalar number, completely independent of the dummy integration variable x.'
    ],
    pitfalls: [
      'Applying FTC Part 2 across an interval containing an infinite discontinuity (e.g. int_{-1}^1 (1/x^2) dx is NOT -2; it diverges!).',
      'Forgetting to multiply by v\'(x) and u\'(x) when using the Leibniz differentiation rule on variable limits.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Riemann Sum Limit Definition',
        shortCue: 'int_a^b f(x)dx = lim_{n->inf} (b-a)/n sum f(a + i*(b-a)/n)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int_a^b f(x) dx = \\lim_{n \\to \\infty} \\sum_{i=1}^n f(x_i) \\Delta x'
      },
      {
        id: 'c4_2',
        title: 'Leibniz Rule for Differentiating Integrals',
        shortCue: 'd/dx int_u^v f(t)dt = f(v)v\' - f(u)u\'',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{d}{dx} \\int_{u(x)}^{v(x)} f(t) dt = f(v(x)) v\'(x) - f(u(x)) u\'(x)'
      },
      {
        id: 'c4_3',
        title: 'FTC Evaluation & Antiderivative Difference',
        shortCue: 'int_a^b f(x)dx = [F(x)]_a^b = F(b) - F(a)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int_a^b f(x) dx = F(b) - F(a)'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Definite Integral Properties & King\'s Rule',
    shortTitle: 'Properties & King\'s Rule',
    description: 'Interval splitting, reversal of limits (int_a^b = -int_b^a), King\'s rule (int_a^b f(x)dx = int_a^b f(a+b-x)dx), Queen\'s rule for double angles, parity cancellation for odd functions, and periodic integral reduction.',
    streamId: 'stream_b',
    iconName: 'Grid',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.1)',
    borderColor: 'rgba(139, 92, 246, 0.3)',
    readTabConceptIndex: 4,
    keyFormula: '\\int_a^b f(x) dx = \\int_a^b f(a + b - x) dx, \\quad \\int_{-a}^a f(x) dx = \\begin{cases} 2\\int_0^a f(x) dx & f(-x) = f(x) \\\\ 0 & f(-x) = -f(x) \\end{cases}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'DefiniteIntegralSymmetryVisualizer',
    corePrinciples: [
      'King\'s Rule (P-4): Reflecting across midpoint preserves integral value: int_a^b f(x)dx = int_a^b f(a+b-x)dx.',
      'Adding the original integral I to the King-transformed integral gives 2I = int [f(x) + f(a+b-x)]dx, frequently simplifying integrands to constants.',
      'Odd function cancellation: Any odd function integrated symmetrically from -a to a evaluates strictly to 0.'
    ],
    pitfalls: [
      'Applying odd function property int_{-a}^a f(x)dx = 0 to functions that are neither even nor odd.',
      'Assuming King\'s property changes the limits of integration. Limits remain identically [a, b].'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'King\'s Property & Summation Shortcut',
        shortCue: 'I = int_a^b f(a+b-x)dx => 2I = int_a^b [f(x) + f(a+b-x)]dx',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int_a^b f(x) dx = \\int_a^b f(a + b - x) dx'
      },
      {
        id: 'c5_2',
        title: 'Symmetric Parity (Odd & Even Functions)',
        shortCue: 'int_{-a}^a = 0 for odd; 2*int_0^a for even',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\int_{-a}^a f(x) dx = 0 \\quad (f(-x) = -f(x))'
      },
      {
        id: 'c5_3',
        title: 'Queen\'s Rule & Periodic Function Integrals',
        shortCue: 'int_0^{nT} f(x)dx = n * int_0^T f(x)dx',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int_0^{2a} f(x) dx = 2 \\int_0^a f(x) dx \\quad (f(2a - x) = f(x))'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Area Under Curves & Area Between Intersecting Curves',
    shortTitle: 'Area Under Curves',
    description: 'Geometric interpretation of definite integrals as signed area, computing net positive geometric area via modulus int |y| dx, vertical strips (dx) versus horizontal strips (dy), and finding the enclosed area bounded between two intersecting curves.',
    streamId: 'stream_b',
    iconName: 'AlertTriangle',
    accentHex: '#F43F5E',
    accentBg: 'rgba(244, 63, 94, 0.1)',
    borderColor: 'rgba(244, 63, 94, 0.3)',
    readTabConceptIndex: 5,
    keyFormula: 'A = \\int_a^b |f(x)| dx, \\quad A = \\int_{x_1}^{x_2} [f_{\\text{upper}}(x) - g_{\\text{lower}}(x)] dx, \\quad A = \\int_{y_1}^{y_2} [f_{\\text{right}}(y) - g_{\\text{left}}(y)] dy',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'AreaBetweenTwoCurvesVisualizer',
    corePrinciples: [
      'Physical area is always strictly positive; below the x-axis, area is -int y dx or int |y| dx.',
      'Area between two intersecting curves is the integral of (upper curve - lower curve) between their real x-intersection coordinates.',
      'For sideways curves (e.g. parabolas opening right y^2 = 4ax), integrating horizontal strips int (x_right - x_left) dy is far simpler.'
    ],
    pitfalls: [
      'Evaluating int_a^b f(x)dx directly without finding zeros when the curve crosses the x-axis. Positive and negative lobes cancel out!',
      'Swapping the upper and lower curves, which leads to a negative area value.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Single Curve Geometric Area',
        shortCue: 'Split integral at roots where f(x) crosses the x-axis',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\text{Area} = \\int_a^b |f(x)| dx'
      },
      {
        id: 'c6_2',
        title: 'Area Between Two Intersecting Curves',
        shortCue: 'int_a^b [f_upper(x) - g_lower(x)] dx',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'A = \\int_a^b [y_1(x) - y_2(x)] dx'
      },
      {
        id: 'c6_3',
        title: 'Horizontal Strips (Integration w.r.t y)',
        shortCue: 'int_c^d [x_right(y) - x_left(y)] dy',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'A = \\int_c^d [x_{\\text{right}}(y) - x_{\\text{left}}(y)] dy'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Power & Reciprocal Antiderivative Forms',
    category: 'Indefinite Standard Forms',
    latex: '\\int x^n dx = \\frac{x^{n+1}}{n+1} + C \\; (n \\neq -1), \\quad \\int \\frac{1}{x} dx = \\ln|x| + C',
    variables: 'n \\in \\mathbb{R}',
    conditions: 'Valid on any open interval not containing 0 for the reciprocal.',
    trap: 'Applying power rule to 1/x to obtain x^0 / 0 = undefined instead of ln|x|.'
  },
  {
    id: 'f2',
    name: 'Standard Quadratic Integrals',
    category: 'Indefinite Standard Forms',
    latex: '\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a} \\arctan\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\arcsin\\left(\\frac{x}{a}\\right) + C',
    variables: 'a > 0',
    conditions: '|x| < a for the square root arcsine form.',
    trap: 'Forgetting the 1/a coefficient in the arctangent formula; note that arcsine does NOT have a 1/a front factor.'
  },
  {
    id: 'f3',
    name: 'Integration by Parts Formula',
    category: 'Techniques of Integration',
    latex: '\\int u v \\, dx = u \\int v dx - \\int \\left( u\' \\int v dx \\right) dx',
    variables: 'u(x), v(x) \\text{ differentiable}',
    conditions: 'Follow ILATE priority order for choosing u.',
    trap: 'Sign error when differentiating u\' and integrating v, especially when trigonometric functions introduce negative signs.'
  },
  {
    id: 'f4',
    name: 'Exponential Derivative-Sum Shortcut',
    category: 'Techniques of Integration',
    latex: '\\int e^x [f(x) + f\'(x)] dx = e^x f(x) + C',
    variables: 'f(x) \\text{ differentiable}',
    conditions: 'Applicable when integrand can be partitioned into a function and its exact derivative.',
    trap: 'Missing the factor e^(kx) where the chain rule requires adjusting the balance.'
  },
  {
    id: 'f5',
    name: 'Leibniz Integral Differentiation Rule',
    category: 'Definite Properties & FTC',
    latex: '\\frac{d}{dx} \\int_{u(x)}^{v(x)} f(t) dt = f(v(x)) v\'(x) - f(u(x)) u\'(x)',
    variables: 'u(x), v(x) \\text{ differentiable}',
    conditions: 'f continuous on the range of u(x) and v(x).',
    trap: 'Forgetting to chain-multiply by v\'(x) and u\'(x).'
  },
  {
    id: 'f6',
    name: 'King\'s Property of Definite Integrals',
    category: 'Definite Properties & FTC',
    latex: '\\int_a^b f(x) dx = \\int_a^b f(a + b - x) dx',
    variables: 'a, b \\in \\mathbb{R}',
    conditions: 'Valid for all continuous functions on [a, b].',
    trap: 'Changing the limits of integration. Limits remain [a, b].'
  },
  {
    id: 'f7',
    name: 'Parity Symmetric Cancellation',
    category: 'Definite Properties & FTC',
    latex: '\\int_{-a}^a f(x) dx = \\begin{cases} 2\\int_0^a f(x) dx & f(-x) = f(x) \\\\ 0 & f(-x) = -f(x) \\end{cases}',
    variables: 'f \\text{ integrable on } [-a, a]',
    conditions: 'Domain must be strictly symmetric around origin [-a, a].',
    trap: 'Applying odd cancellation when integration limits are not symmetric around 0.'
  },
  {
    id: 'f8',
    name: 'Area Bounded Between Two Curves',
    category: 'Area & Geometric Applications',
    latex: 'A = \\int_{x_1}^{x_2} [f_{\\text{upper}}(x) - g_{\\text{lower}}(x)] dx',
    variables: 'x_1, x_2 \\text{ real intersection roots}',
    conditions: 'f(x) \\ge g(x) across the entire interval [x_1, x_2].',
    trap: 'If curves cross inside [x1, x2], you must split into sub-intervals so upper - lower is always positive.'
  },
  {
    id: 'f9',
    name: 'Riemann Sum Limit-Integral Conversion',
    category: 'Definite Properties & FTC',
    latex: '\\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{r=1}^n f\\left(\\frac{r}{n}\\right) = \\int_0^1 f(x) dx',
    variables: 'r/n \\to x, \\; 1/n \\to dx',
    conditions: 'Lower limit r=1 => 0, upper limit r=n => 1.',
    trap: 'Forgetting to scale limits when sum runs from r=1 to r=2n (limit becomes int_0^2).'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Antiderivative Foundations (M1)',
    targetChapter: 'Differentiation',
    relationship: 'Exact Reversal of Differential Calculus',
    takeaway: 'Indefinite integration undoes differentiation, turning slopes back into position curves up to an arbitrary constant C.'
  },
  {
    id: 'b2',
    sourceModule: 'Substitution & Trig Forms (M2)',
    targetChapter: 'Trigonometric Functions',
    relationship: 'Trig Identities Linearize Nonlinear Integrals',
    takeaway: 'Half-angle and product-to-sum identities transform higher power trigonometric products into directly integrable linear sinusoids.'
  },
  {
    id: 'b3',
    sourceModule: 'Integration by Parts (M3)',
    targetChapter: 'Differential Equations',
    relationship: 'Integrating Factors & Product Rule Reversal',
    takeaway: 'First-order linear differential equations are solved by reversing the product rule, which is the exact continuous analogue of integration by parts.'
  },
  {
    id: 'b4',
    sourceModule: 'Fundamental Theorem (M4)',
    targetChapter: 'Electromagnetism & Thermodynamics',
    relationship: 'Potential Energy & Work as Accumulated Integrals',
    takeaway: 'Work W = int F dx and potential V(b) - V(a) = -int E dx are physical implementations of the Fundamental Theorem of Calculus.'
  },
  {
    id: 'b5',
    sourceModule: 'King\'s Property & Symmetries (M5)',
    targetChapter: 'Fourier Analysis & Wave Optics',
    relationship: 'Orthogonality of Harmonic Sinusoids',
    takeaway: 'The orthogonality property int_0^{2pi} sin(mx) cos(nx) dx = 0 is a direct consequence of periodic definite integral symmetries.'
  },
  {
    id: 'b6',
    sourceModule: 'Area Under Curves (M6)',
    targetChapter: 'Probability Distributions',
    relationship: 'Total Probability as Unit Area Under PDF',
    takeaway: 'Every continuous probability density function satisfies int_{-inf}^{inf} f(x)dx = 1, where event probabilities correspond to enclosed sub-areas.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'King\'s Property',
    question: 'Evaluate the integral: \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} \\, dx.',
    options: ['\\pi/4', '\\pi/2', '1', '0'],
    correctIndex: 0,
    explanation: 'By King\'s property, replace x with (pi/2 - x). Then sin(pi/2 - x) = cos x and cos(pi/2 - x) = sin x. Adding the original integral I to the King-transformed integral gives 2I = int_0^{pi/2} 1 dx = pi/2 => I = pi/4.'
  },
  {
    id: 'mc2',
    topicTag: 'e^x [f(x) + f\'(x)] Form',
    question: 'Evaluate \\int e^x \\left( \\frac{1}{x} - \\frac{1}{x^2} \\right) dx.',
    options: ['\\frac{e^x}{x} + C', '-\\frac{e^x}{x^2} + C', 'e^x \\ln|x| + C', '\\frac{e^x}{x^2} + C'],
    correctIndex: 0,
    explanation: 'This matches the standard form \\int e^x [f(x) + f\'(x)] dx = e^x f(x) + C where f(x) = 1/x and f\'(x) = -1/x^2. Hence the integral is e^x / x + C.'
  },
  {
    id: 'mc3',
    topicTag: 'Leibniz Integral Rule',
    question: 'Find \\frac{d}{dx} \\left[ \\int_0^{x^2} \\cos(\\sqrt{t}) \\, dt \\right].',
    options: ['2x \\cos x', '\\cos x', '2x \\cos(x^2)', '\\sin(x^2)'],
    correctIndex: 0,
    explanation: 'By the Leibniz rule: d/dx int_0^{v(x)} f(t) dt = f(v(x)) * v\'(x). Here v(x) = x^2 and v\'(x) = 2x. Thus f(v(x)) = \\cos(\\sqrt{x^2}) = \\cos x. Multiplying by v\'(x) = 2x gives 2x \\cos x.'
  },
  {
    id: 'mc4',
    topicTag: 'Area Bounded Between Curves',
    question: 'Find the area bounded by the parabola y = x^2 and the line y = 4.',
    options: ['32/3', '16/3', '8/3', '64/3'],
    correctIndex: 0,
    explanation: 'Intersections: x^2 = 4 => x = -2 and x = 2. Upper curve is y = 4, lower curve is y = x^2. By symmetry: Area = 2 int_0^2 (4 - x^2) dx = 2 [4x - x^3/3]_0^2 = 2 [8 - 8/3] = 2(16/3) = 32/3.'
  },
  {
    id: 'mc5',
    topicTag: 'Odd/Even Definite Symmetry',
    question: 'Evaluate the symmetric definite integral: \\int_{-\\pi/4}^{\\pi/4} x^3 \\cos^2 x \\, dx.',
    options: ['0', '\\pi/4', '1', '\\pi/8'],
    correctIndex: 0,
    explanation: 'Let f(x) = x^3 \\cos^2 x. Then f(-x) = (-x)^3 \\cos^2(-x) = -x^3 \\cos^2 x = -f(x). Since f(x) is an odd function integrated over symmetric limits [-pi/4, pi/4], the integral evaluates to 0.'
  }
];

export const STREAM_CONNECTIONS = [
  {
    id: 'conn_1_2',
    source: 'm1',
    target: 'm2',
    label: 'Standard Forms -> Substitution Chain Reversal',
    color: '#06B6D4'
  },
  {
    id: 'conn_2_3',
    source: 'm2',
    target: 'm3',
    label: 'Trig Reduction -> Parts & Partial Fractions',
    color: '#10B981'
  },
  {
    id: 'conn_1_4',
    source: 'm1',
    target: 'm4',
    label: 'Antiderivative -> Fundamental Theorem (FTC)',
    color: '#F59E0B'
  },
  {
    id: 'conn_4_5',
    source: 'm4',
    target: 'm5',
    label: 'FTC Evaluation -> King\'s Symmetries & Queen\'s Rule',
    color: '#8B5CF6'
  },
  {
    id: 'conn_4_6',
    source: 'm4',
    target: 'm6',
    label: 'Definite Integrals -> Bounded Geometric Area',
    color: '#F43F5E'
  },
  {
    id: 'conn_3_4',
    source: 'm3',
    target: 'm4',
    label: 'Analytical Techniques -> Accumulation Functions',
    color: '#3B82F6'
  }
];
