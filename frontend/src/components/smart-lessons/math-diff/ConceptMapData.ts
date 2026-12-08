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
  visualizerKey: 'SecantToTangentSlopeVisualizer' | 'ChainRuleCompositionVisualizer' | 'TangentNormalLineVisualizer' | 'FirstSecondDerivativeExtremaVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Fundamental Derivative Rules' | 'Implicit & Parametric Techniques' | 'Geometric Applications' | 'Extrema & Optimization';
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
    title: 'Differential Mechanics & Advanced Derivative Techniques',
    shortDesc: 'First-principles difference quotients, algebraic rules, chain rule composition, implicit relations, parametric curves, and logarithmic derivatives',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Applications of Derivatives (AOD) & Optimization',
    shortDesc: 'Physical rates of change, monotonic intervals, tangent and normal lines, first and second derivative tests for local and global extrema',
    accentColor: '#F59E0B',
    borderColor: '#D97706'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Derivative Definition, Geometric Slope & Algebraic Rules',
    shortTitle: 'Derivative Foundations & Rules',
    description: 'First principles definition via limit of difference quotient, tangent slope interpretation, linearity, Leibniz product rule, and quotient rule for rational combinations.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 0,
    keyFormula: 'f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}, \\quad (uv)\' = u\'v + uv\', \\quad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'SecantToTangentSlopeVisualizer',
    corePrinciples: [
      'Derivative represents instantaneous rate of change and geometric tangent slope: m = f\'(x).',
      'Differentiability implies continuity, but continuity does NOT imply differentiability.',
      'Quotient rule numerator subtraction order is non-commutative: (u\'v - uv\') / v^2.'
    ],
    pitfalls: [
      'Confusing the derivative of a product with the product of derivatives: (uv)\' != u\'v\'.',
      'Forgetting that sharp corners (cusps like |x| at 0) have unequal one-sided derivatives, meaning f\'(0) fails to exist.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'First Principles & Tangent Slope Limit',
        shortCue: 'Limit of difference quotient as h -> 0',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}'
      },
      {
        id: 'c1_2',
        title: 'Product & Quotient Rules',
        shortCue: '(uv)\' = u\'v + uv\', (u/v)\' = (u\'v - uv\')/v^2',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}'
      },
      {
        id: 'c1_3',
        title: 'Differentiability vs Continuity',
        shortCue: 'Differentiable => Continuous, but sharp corner breaks derivative',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Standard Transcendental Derivatives & Chain Rule',
    shortTitle: 'Transcendental & Chain Rule',
    description: 'Derivatives of algebraic powers, trigonometric, inverse trigonometric, exponential, and logarithmic functions, chained through the composite transmission rule dy/dx = (dy/du) * (du/dx).',
    streamId: 'stream_a',
    iconName: 'Sparkles',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
    readTabConceptIndex: 1,
    keyFormula: '\\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x), \\quad \\frac{d}{dx}(\\arcsin x) = \\frac{1}{\\sqrt{1 - x^2}}, \\quad \\frac{d}{dx}(a^x) = a^x \\ln a',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'ChainRuleCompositionVisualizer',
    corePrinciples: [
      'Chain rule multiplies rates of change sequentially across inner and outer functions.',
      'Derivative of a^x contains the scaling factor ln a; only e^x has derivative equal to itself.',
      'Inverse trigonometric derivatives produce algebraic algebraic forms without trigonometric functions.'
    ],
    pitfalls: [
      'Forgetting to multiply by the inner derivative g\'(x) when differentiating composite functions.',
      'Confusing d/dx(x^n) = n x^(n-1) (power rule) with d/dx(a^x) = a^x ln a (exponential rule).'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Chain Rule Decomposition',
        shortCue: 'dy/dx = (dy/du) * (du/dx)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}'
      },
      {
        id: 'c2_2',
        title: 'Trigonometric & Inverse Trig Derivatives',
        shortCue: 'sin -> cos, tan -> sec^2, arcsin -> 1/sqrt(1-x^2), arctan -> 1/(1+x^2)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{d}{dx}(\\arctan x) = \\frac{1}{1 + x^2}'
      },
      {
        id: 'c2_3',
        title: 'Exponential & Logarithmic Derivatives',
        shortCue: 'd/dx(e^x) = e^x, d/dx(ln x) = 1/x, d/dx(a^x) = a^x ln a',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\frac{d}{dx}(a^x) = a^x \\ln a, \\quad \\frac{d}{dx}(\\log_a x) = \\frac{1}{x \\ln a}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Implicit, Parametric & Logarithmic Differentiation',
    shortTitle: 'Implicit, Parametric & Logs',
    description: 'Implicit differentiation via chain rule d/dx[f(y)] = f\'(y)(dy/dx), parametric curves x = f(t), y = g(t) with second derivative formula, and logarithmic differentiation for variable exponents [f(x)]^[g(x)].',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#3B82F6',
    accentBg: 'rgba(59, 130, 246, 0.1)',
    borderColor: 'rgba(59, 130, 246, 0.3)',
    readTabConceptIndex: 2,
    keyFormula: '\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}, \\quad \\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{1}{dx/dt}, \\quad y = u^v \\implies \\frac{y\'}{y} = v\' \\ln u + \\frac{v u\'}{u}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'ChainRuleCompositionVisualizer',
    corePrinciples: [
      'In implicit differentiation, treat y as an unknown function of x, generating dy/dx via chain rule whenever y is differentiated.',
      'Second derivative of parametric equations REQUIRES multiplying by dt/dx at the end: d/dt(dy/dx) * (1 / (dx/dt)).',
      'For f(x)^g(x), taking the natural logarithm converts exponentiation into multiplication before differentiating.'
    ],
    pitfalls: [
      'Evaluating parametric d^2y/dx^2 as (d^2y/dt^2) / (d^2x/dt^2). This is a completely invalid mathematical formula!',
      'Differentiating x^x by applying power rule: d/dx(x^x) != x * x^(x-1). Logarithmic differentiation yields x^x(1 + ln x).'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Implicit Differentiation & Normal Equations',
        shortCue: 'Differentiate with respect to x treating y = y(x)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\frac{d}{dx}[F(x, y) = 0] \\implies F_x + F_y \\frac{dy}{dx} = 0'
      },
      {
        id: 'c3_2',
        title: 'Parametric First & Second Derivatives',
        shortCue: 'd^2y/dx^2 = [d/dt(dy/dx)] / (dx/dt)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{\\frac{dx}{dt}}'
      },
      {
        id: 'c3_3',
        title: 'Logarithmic Differentiation for Variable Exponents',
        shortCue: 'y = u^v => ln y = v ln u => y\' = y(v\' ln u + v u\' / u)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{d}{dx}[u^v] = u^v \\left( v\' \\ln u + \\frac{v u\'}{u} \\right)'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Rate of Change & Monotonicity (Increasing / Decreasing)',
    shortTitle: 'Rates & Monotonicity',
    description: 'Instantaneous rate modeling (geometry, fluid volume, kinematics), test for strictly increasing (f\'(x) > 0) and strictly decreasing (f\'(x) < 0) intervals, and stationary critical points.',
    streamId: 'stream_b',
    iconName: 'Zap',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 3,
    keyFormula: 'f\'(x) > 0 \\implies f \\text{ strictly increasing}, \\quad f\'(x) < 0 \\implies f \\text{ strictly decreasing}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'FirstSecondDerivativeExtremaVisualizer',
    corePrinciples: [
      'Positive first derivative f\'(x) > 0 guarantees preserving inequality order: x_1 < x_2 => f(x_1) < f(x_2).',
      'Negative first derivative f\'(x) < 0 reverses inequalities: x_1 < x_2 => f(x_1) > f(x_2).',
      'For rate problems, relate variables geometrically first, then differentiate with respect to time t.'
    ],
    pitfalls: [
      'Assuming f\'(x) >= 0 everywhere is invalid for strictly increasing. f\'(x) can be 0 at isolated discrete points (e.g. x^3 at 0).',
      'In rate problems, forgetting the negative sign for decreasing dimensions (e.g. leaking volume dV/dt < 0).'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Related Rates of Change',
        shortCue: 'Differentiate geometric constraint equation with respect to time t',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\frac{dV}{dt} = \\frac{dV}{dr} \\cdot \\frac{dr}{dt}'
      },
      {
        id: 'c4_2',
        title: 'Monotonicity Derivative Test',
        shortCue: 'f\'(x) > 0 strictly increasing; f\'(x) < 0 strictly decreasing',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'f\'(x) > 0 \\; \\forall x \\in (a, b) \\implies f \\uparrow \\text{ on } [a, b]'
      },
      {
        id: 'c4_3',
        title: 'Inequality Proofs via Monotonicity',
        shortCue: 'Define h(x) = f(x) - g(x) and show h\'(x) > 0 for x > 0',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Tangents, Normals & Orthogonal Trajectories',
    shortTitle: 'Tangents & Normals',
    description: 'Equations of tangent line y - y0 = m(x - x0) and normal line with perpendicular slope m_N = -1/m, lengths of subtangent and subnormal, and condition for orthogonal curve intersection.',
    streamId: 'stream_b',
    iconName: 'Grid',
    accentHex: '#F43F5E',
    accentBg: 'rgba(244, 63, 94, 0.1)',
    borderColor: 'rgba(244, 63, 94, 0.3)',
    readTabConceptIndex: 4,
    keyFormula: 'y - y_0 = f\'(x_0)(x - x_0), \\quad y - y_0 = -\\frac{1}{f\'(x_0)}(x - x_0), \\quad m_1 m_2 = -1 \\; (\\text{Orthogonal})',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'TangentNormalLineVisualizer',
    corePrinciples: [
      'Slope of tangent is m = f\'(x_0). Slope of normal is -1/f\'(x_0) provided f\'(x_0) != 0.',
      'If f\'(x_0) = 0, tangent is horizontal (y = y_0) and normal is vertical (x = x_0).',
      'Two curves intersect orthogonally if the product of their tangent slopes at the intersection point is -1.'
    ],
    pitfalls: [
      'Plugging in an external point (x1, y1) as the point of contact (x0, y0). Must assume contact point (h, k) on the curve first!',
      'Using m_N = -1/m when m = 0. The normal is vertical: x = x_0, slope is undefined.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Point-Slope Tangent Equation',
        shortCue: 'y - y_0 = f\'(x_0)(x - x_0)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'y - y_0 = f\'(x_0)(x - x_0)'
      },
      {
        id: 'c5_2',
        title: 'Perpendicular Normal Line Equation',
        shortCue: 'y - y_0 = -[1/f\'(x_0)](x - x_0)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'y - y_0 = -\\frac{1}{f\'(x_0)}(x - x_0)'
      },
      {
        id: 'c5_3',
        title: 'Orthogonal Curve Intersections',
        shortCue: 'm_1 * m_2 = -1 at every common point of intersection',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'm_1 \\cdot m_2 = -1'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Maxima, Minima, Second Derivative Test & Concavity',
    shortTitle: 'Extrema & Optimization',
    description: 'First derivative test (sign change across critical points), second derivative test (concavity check f\'\'(c)), global extrema on closed intervals [a, b], and inflection points where f\'\'(x) = 0 with concavity transition.',
    streamId: 'stream_b',
    iconName: 'AlertTriangle',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.1)',
    borderColor: 'rgba(139, 92, 246, 0.3)',
    readTabConceptIndex: 5,
    keyFormula: 'f\'(c) = 0 \\; \\& \\; f\'\'(c) < 0 \\implies \\text{Local Max}, \\quad f\'(c) = 0 \\; \\& \\; f\'\'(c) > 0 \\implies \\text{Local Min}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'FirstSecondDerivativeExtremaVisualizer',
    corePrinciples: [
      'Critical points occur where f\'(x) = 0 or f\'(x) does not exist.',
      'Second derivative test: f\'\'(c) < 0 indicates concave down (peak max), f\'\'(c) > 0 indicates concave up (valley min).',
      'Global (absolute) extrema on [a, b] are found by comparing f(x) values at all interior critical points AND interval endpoints {a, b}.'
    ],
    pitfalls: [
      'If f\'\'(c) = 0, the second derivative test is inconclusive! You must revert to the first derivative test (e.g. x^4 vs x^3 at 0).',
      'Ignoring endpoints when looking for maximum or minimum on a closed interval [a, b]. The global max can occur at an endpoint!'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'First Derivative Sign Test for Extrema',
        shortCue: '+ to - is Local Max; - to + is Local Min; no sign change is Inflection',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      },
      {
        id: 'c6_2',
        title: 'Second Derivative Concavity Test',
        shortCue: 'f\'(c) = 0: f\'\'(c) < 0 => Max; f\'\'(c) > 0 => Min',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'f\'\'(c) < 0 \\implies \\text{Local Max}, \\quad f\'\'(c) > 0 \\implies \\text{Local Min}'
      },
      {
        id: 'c6_3',
        title: 'Global Extrema on Closed Intervals [a, b]',
        shortCue: 'Compare f(c_i) at critical points with f(a) and f(b)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\max_{x \\in [a, b]} f(x) = \\max \\{f(a), f(b), f(c_1), \\dots\\}'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Leibniz Product & Quotient Rules',
    category: 'Fundamental Derivative Rules',
    latex: '(uv)\' = u\'v + uv\', \\quad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
    variables: 'u(x), v(x) \\text{ differentiable, } v(x) \\neq 0',
    conditions: 'Both u and v must be differentiable at the point.',
    trap: 'Reversing numerator order in quotient rule: u v\' - u\' v is negative of the correct result.'
  },
  {
    id: 'f2',
    name: 'Chain Rule Composite Function Theorem',
    category: 'Fundamental Derivative Rules',
    latex: '\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}',
    variables: 'y = f(u), u = g(x)',
    conditions: 'g differentiable at x, f differentiable at g(x).',
    trap: 'Forgetting to multiply by du/dx when differentiating composite expressions like sin(x^2).'
  },
  {
    id: 'f3',
    name: 'Inverse Trigonometric Derivatives',
    category: 'Fundamental Derivative Rules',
    latex: '\\frac{d}{dx}(\\arcsin x) = \\frac{1}{\\sqrt{1 - x^2}}, \\quad \\frac{d}{dx}(\\arctan x) = \\frac{1}{1 + x^2}',
    variables: '|x| < 1 \\text{ for } \\arcsin x',
    conditions: 'Valid strictly within open domain of inverse functions.',
    trap: 'For arccos and arccot, derivatives carry a negative sign.'
  },
  {
    id: 'f4',
    name: 'Logarithmic Differentiation Formula',
    category: 'Implicit & Parametric Techniques',
    latex: '\\frac{d}{dx}[u^v] = u^v \\left( v\' \\ln u + \\frac{v u\'}{u} \\right)',
    variables: 'u(x) > 0, v(x) \\text{ differentiable}',
    conditions: 'Base u(x) must be strictly positive for natural logarithm.',
    trap: 'Treating u^v as a polynomial power rule u * v^(u-1).'
  },
  {
    id: 'f5',
    name: 'Parametric Second Derivative Formula',
    category: 'Implicit & Parametric Techniques',
    latex: '\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{\\frac{dx}{dt}}',
    variables: 'x = f(t), y = g(t), dx/dt \\neq 0',
    conditions: 'dx/dt must not equal zero.',
    trap: 'Calculating (d^2y/dt^2) / (d^2x/dt^2). That ratio is mathematically invalid!'
  },
  {
    id: 'f6',
    name: 'Tangent & Normal Lines Formulation',
    category: 'Geometric Applications',
    latex: 'y - y_0 = m(x - x_0), \\quad y - y_0 = -\\frac{1}{m}(x - x_0) \\quad (m = f\'(x_0))',
    variables: '(x_0, y_0) \\text{ point of contact on curve}',
    conditions: 'Curve must be differentiable at x_0 with m != 0 for normal slope.',
    trap: 'Plugging in an external point not lying on the curve as (x0, y0).'
  },
  {
    id: 'f7',
    name: 'First Derivative Monotonicity Test',
    category: 'Geometric Applications',
    latex: 'f\'(x) > 0 \\implies f \\text{ strictly increasing}, \\quad f\'(x) < 0 \\implies f \\text{ strictly decreasing}',
    variables: 'x \\in (a, b)',
    conditions: 'Valid on interval where derivative sign is strictly preserved.',
    trap: 'Assuming f\'(x) = 0 at isolated points breaks strict monotonicity (e.g. x^3 is strictly increasing on R).'
  },
  {
    id: 'f8',
    name: 'Second Derivative Extrema Test',
    category: 'Extrema & Optimization',
    latex: 'f\'(c) = 0 \\implies \\begin{cases} f\'\'(c) < 0 & \\text{Local Maximum} \\\\ f\'\'(c) > 0 & \\text{Local Minimum} \\\\ f\'\'(c) = 0 & \\text{Test Inconclusive} \\end{cases}',
    variables: 'c \\text{ stationary critical point}',
    conditions: 'Second derivative must exist and be continuous at c.',
    trap: 'Assuming f\'\'(c) = 0 implies inflection point. For f(x) = x^4, f\'\'(0) = 0 but x = 0 is a local minimum!'
  },
  {
    id: 'f9',
    name: 'Extreme Value Theorem on Compact Intervals',
    category: 'Extrema & Optimization',
    latex: 'f \\in C[a, b] \\implies \\max / \\min \\in \\{f(a), f(b)\\} \\cup \\{f(c_i) : f\'(c_i) = 0 \\text{ or DNE}\\}',
    variables: 'f \\in C[a, b]',
    conditions: 'Continuous on closed and bounded interval [a, b].',
    trap: 'Neglecting endpoint evaluations when seeking global maximum or minimum on [a, b].'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Derivative Foundations (M1)',
    targetChapter: 'Limits & Continuity',
    relationship: 'Derivative as Difference Quotient Limit',
    takeaway: 'Every derivative is fundamentally an indeterminate 0/0 limit evaluated over a vanishing neighborhood h -> 0.'
  },
  {
    id: 'b2',
    sourceModule: 'Transcendental & Chain Rule (M2)',
    targetChapter: 'Integral Calculus',
    relationship: 'Differentiation as Inverse of Indefinite Integration',
    takeaway: 'Every standard integration formula is the direct reversal of a transcendental derivative rule (e.g. int 1/(1+x^2) dx = arctan x + C).'
  },
  {
    id: 'b3',
    sourceModule: 'Implicit & Parametric (M3)',
    targetChapter: 'Coordinate Geometry & Conic Sections',
    relationship: 'Tangents to Conics via Implicit Derivatives',
    takeaway: 'The standard tangent formulas to circles, parabolas, and ellipses T = 0 are derived instantly via implicit differentiation.'
  },
  {
    id: 'b4',
    sourceModule: 'Rates of Change (M4)',
    targetChapter: 'Physics & Kinematics',
    relationship: 'Instantaneous Velocity & Acceleration',
    takeaway: 'Kinematic relationships v(t) = dx/dt and a(t) = dv/dt = d^2x/dt^2 are direct physical manifestations of first and second derivatives.'
  },
  {
    id: 'b5',
    sourceModule: 'Tangents & Normals (M5)',
    targetChapter: 'Ray Optics & Wavefronts',
    relationship: 'Optical Reflection & Refraction at Normal Lines',
    takeaway: 'Snell law and law of reflection are computed relative to the surface normal line m_N = -1/f\'(x_0).'
  },
  {
    id: 'b6',
    sourceModule: 'Extrema & Optimization (M6)',
    targetChapter: 'Differential Equations & Classical Mechanics',
    relationship: 'Principle of Stationary Action & Equilibrium',
    takeaway: 'Stable mechanical equilibrium corresponds to potential energy minimum (dU/dx = 0, d^2U/dx^2 > 0).'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'Parametric Second Derivative',
    question: 'If x = a(\\cos t + t \\sin t) and y = a(\\sin t - t \\cos t), what is \\frac{d^2y}{dx^2} at parameter t?',
    options: ['\\frac{\\sec^3 t}{a t}', '\\frac{\\sec^2 t}{a t}', '\\frac{\\cos^3 t}{a t}', '\\frac{1}{a t}'],
    correctIndex: 0,
    explanation: 'dx/dt = a(-\\sin t + \\sin t + t \\cos t) = at \\cos t. dy/dt = a(\\cos t - \\cos t + t \\sin t) = at \\sin t. Thus dy/dx = \\tan t. Then d^2y/dx^2 = [d/dt(\\tan t)] / (dx/dt) = \\sec^2 t / (at \\cos t) = \\frac{\\sec^3 t}{at}.'
  },
  {
    id: 'mc2',
    topicTag: 'Logarithmic Differentiation',
    question: 'Evaluate the derivative of f(x) = x^x at x = 1.',
    options: ['1', '0', 'e', '2'],
    correctIndex: 0,
    explanation: 'Using logarithmic differentiation: y = x^x => ln y = x ln x. Differentiating yields y\'/y = 1 * ln x + x * (1/x) = ln x + 1. Thus y\' = x^x (1 + ln x). At x = 1, y\'(1) = 1^1 (1 + ln 1) = 1 * (1 + 0) = 1.'
  },
  {
    id: 'mc3',
    topicTag: 'Tangents & Normals',
    question: 'At what point on the curve y = x^2 - 4x + 5 is the tangent parallel to the line 2x - y + 1 = 0?',
    options: ['(3, 2)', '(2, 1)', '(1, 2)', '(0, 5)'],
    correctIndex: 0,
    explanation: 'Line equation is y = 2x + 1, so target slope m = 2. Differentiating curve: dy/dx = 2x - 4. Equating 2x - 4 = 2 => 2x = 6 => x = 3. Point y = (3)^2 - 4(3) + 5 = 9 - 12 + 5 = 2. The point is (3, 2).'
  },
  {
    id: 'mc4',
    topicTag: 'Inflection & Critical Points',
    question: 'For the function f(x) = x^3 - 3x^2 + 3x - 1 on \\mathbb{R}, what is the nature of the critical point at x = 1?',
    options: [
      'Point of inflection (neither local maximum nor local minimum)',
      'Local maximum',
      'Local minimum',
      'Discontinuous point'
    ],
    correctIndex: 0,
    explanation: 'f(x) = (x - 1)^3. f\'(x) = 3(x - 1)^2. At x = 1, f\'(1) = 0. For x < 1, f\'(x) > 0; for x > 1, f\'(x) > 0. Since f\'(x) does not change sign across x = 1, it is a point of inflection with a horizontal tangent!'
  },
  {
    id: 'mc5',
    topicTag: 'Maxima & Minima',
    question: 'Find the minimum value of f(x) = x + \\frac{1}{x} for x > 0.',
    options: ['2', '1', '0', '4'],
    correctIndex: 0,
    explanation: 'f\'(x) = 1 - 1/x^2. Setting f\'(x) = 0 for x > 0 gives x^2 = 1 => x = 1. f\'\'(x) = 2/x^3 => f\'\'(1) = 2 > 0 (Local Min). f(1) = 1 + 1/1 = 2. This also directly matches the AM-GM inequality: (x + 1/x)/2 >= sqrt(x * 1/x) = 1 => x + 1/x >= 2.'
  }
];

export const STREAM_CONNECTIONS = [
  {
    id: 'conn_1_2',
    source: 'm1',
    target: 'm2',
    label: 'Fundamental Rules -> Transcendental Chaining',
    color: '#06B6D4'
  },
  {
    id: 'conn_2_3',
    source: 'm2',
    target: 'm3',
    label: 'Chain Rule -> Implicit & Parametric Derivations',
    color: '#10B981'
  },
  {
    id: 'conn_1_4',
    source: 'm1',
    target: 'm4',
    label: 'Tangent Slope -> Physical Rates & Monotonicity',
    color: '#F59E0B'
  },
  {
    id: 'conn_4_5',
    source: 'm4',
    target: 'm5',
    label: 'Monotonic Derivative -> Tangent/Normal Lines',
    color: '#F43F5E'
  },
  {
    id: 'conn_4_6',
    source: 'm4',
    target: 'm6',
    label: 'Stationary Points -> 1st/2nd Derivative Extrema',
    color: '#8B5CF6'
  },
  {
    id: 'conn_3_5',
    source: 'm3',
    target: 'm5',
    label: 'Parametric Slopes -> Orthogonal Trajectories',
    color: '#3B82F6'
  }
];
