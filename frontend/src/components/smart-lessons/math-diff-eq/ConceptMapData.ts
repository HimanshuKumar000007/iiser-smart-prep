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
  visualizerKey: 'DirectionFieldSlopeVisualizer' | 'VariableSeparableVisualizer' | 'IntegratingFactorLinearVisualizer' | 'OrderDegreeClassificationVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Classification & Formation' | 'Separable & Homogeneous Methods' | 'First-Order Linear Equations' | 'Physical Trajectories & Growth';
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
    title: 'Differential Equation Foundations & Formation',
    shortDesc: 'Order, degree, linearity criteria, direction fields, geometric family of curves, and eliminating arbitrary constants to formulate differential equations',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Analytical Solution Methods & First-Order Types',
    shortDesc: 'Variable separable, reducible forms, homogeneous substitutions (y = vx), first-order linear differential equations (I.F.), and orthogonal trajectories',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Order, Degree & Linearity Classification',
    shortTitle: 'Order, Degree & Linearity',
    description: 'Definition of an ordinary differential equation (ODE), order as the order of the highest derivative involved, degree as the highest power of the highest derivative when expressed as a polynomial in derivatives, and linearity conditions.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 0,
    keyFormula: '\\text{Order} = \\max(n) \\text{ in } \\frac{d^n y}{dx^n}, \\quad \\text{Degree} = \\text{Power of } \\frac{d^n y}{dx^n} \\; (\\text{Polynomial in derivatives})',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'OrderDegreeClassificationVisualizer',
    corePrinciples: [
      'Order is always defined and equals the highest derivative present in the differential equation.',
      'Degree is only defined when the differential equation can be written as a polynomial in derivatives (free from fractional powers and transcendental wrappers like sin(dy/dx) or e^(dy/dx)).',
      'Linearity demands: (1) dependent variable y and all derivatives have exponent 1, (2) no products of y with its derivatives, (3) no transcendental functions of y.'
    ],
    pitfalls: [
      'Finding degree before clearing radicals and fractional powers (e.g. squaring [1 + (y\')^2]^(3/2) = k y\'\').',
      'Stating that degree is 1 when sin(dy/dx) is present. If any derivative is trapped inside a transcendental function, the degree is NOT DEFINED.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Order Identification',
        shortCue: 'Highest derivative order: y\'\' => Order 2',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      },
      {
        id: 'c1_2',
        title: 'Degree & Polynomial Clearance',
        shortCue: 'Power of highest derivative after clearing radicals',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\left[1 + (y\')^2\\right]^3 = k^2 (y\'\')^2 \\implies \\text{Order 2, Degree 2}'
      },
      {
        id: 'c1_3',
        title: 'Linear vs Non-Linear Criteria',
        shortCue: 'Linear: a_0(x)y\'\' + a_1(x)y\' + a_2(x)y = g(x)',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Formation of Differential Equations from Families of Curves',
    shortTitle: 'Formation of ODEs',
    description: 'Constructing differential equations representing a geometric family of curves. An equation with n essential independent arbitrary constants yields a differential equation of order n upon successive differentiation and parameter elimination.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#3B82F6',
    accentBg: 'rgba(59, 130, 246, 0.1)',
    borderColor: 'rgba(59, 130, 246, 0.3)',
    readTabConceptIndex: 1,
    keyFormula: 'F(x, y, c_1, c_2, \\dots, c_n) = 0 \\implies \\Phi\\left(x, y, y\', y\'\', \\dots, y^{(n)}\\right) = 0',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'DirectionFieldSlopeVisualizer',
    corePrinciples: [
      'The order of the resulting differential equation is strictly equal to the number of independent essential arbitrary constants.',
      'Differentiate the curve equation n times to generate (n + 1) equations containing the constants.',
      'Eliminate the constants algebraically to arrive at the unique differential equation governing the geometric family.'
    ],
    pitfalls: [
      'Miscounting arbitrary constants that can be combined (e.g. y = A e^(x+B) = (A e^B) e^x = C e^x has only ONE essential constant, not two!).',
      'Forgetting that circles touching both coordinate axes have only ONE parameter (radius r), so their differential equation is first-order.'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Essential Arbitrary Constants Counting',
        shortCue: 'Combine redundant constants first: A e^(x + B) = C e^x',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c2_2',
        title: 'Successive Differentiation & Elimination',
        shortCue: 'Differentiate n times and eliminate c_1 ... c_n',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'y = a x + b/x \\implies x^2 y\'\' + x y\' - y = 0'
      },
      {
        id: 'c2_3',
        title: 'Geometric Family Envelopes',
        shortCue: 'Concentric circles, parabolas with vertex at origin, touching axes',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Variable Separable & Reducible Separable Methods',
    shortTitle: 'Variable Separable Method',
    description: 'Direct integration of separable equations g(y) dy = f(x) dx, equations reducible to separable form via linear substitution u = ax + by + c, and solving initial value problems (IVPs) to determine particular solutions.',
    streamId: 'stream_a',
    iconName: 'Sparkles',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
    readTabConceptIndex: 2,
    keyFormula: 'g(y) \\, dy = f(x) \\, dx \\implies \\int g(y) \\, dy = \\int f(x) \\, dx + C',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'VariableSeparableVisualizer',
    corePrinciples: [
      'Whenever dy/dx = f(x) * g(y), terms can be algebraically isolated on opposite sides of the equality: dy / g(y) = f(x) dx.',
      'For dy/dx = f(ax + by + c), the linear substitution u = ax + by + c transforms the equation into variable separable form: du/dx = a + b f(u).',
      'General solution contains arbitrary constant C; particular solution uses initial condition (x0, y0) to fix C.'
    ],
    pitfalls: [
      'Dividing by g(y) without checking if g(y) = 0 provides singular solutions (solutions missed by division).',
      'Forgetting that in dy/dx = f(ax + by + c), du/dx = a + b(dy/dx) must be substituted correctly for dy/dx.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Direct Separation & Integration',
        shortCue: 'Collect all y terms with dy, all x terms with dx',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\int \\frac{dy}{g(y)} = \\int f(x) \\, dx + C'
      },
      {
        id: 'c3_2',
        title: 'Linear Argument Substitution u = ax + by + c',
        shortCue: 'du/dx = a + b(dy/dx) => separable in u and x',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{dy}{dx} = f(ax + by + c) \\implies \\frac{du}{a + b f(u)} = dx'
      },
      {
        id: 'c3_3',
        title: 'Initial Value Problem (IVP) Particular Solutions',
        shortCue: 'Substitute initial point (x_0, y_0) to compute numerical constant C',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Homogeneous Differential Equations of First Order',
    shortTitle: 'Homogeneous Equations',
    description: 'Homogeneous functions satisfying f(lambda x, lambda y) = lambda^n f(x, y), homogeneous ODEs dy/dx = F(y/x), reduction to separable equations via substitution y = vx (dy/dx = v + x dv/dx), and horizontal homogeneous form dx/dy = G(x/y) with x = vy.',
    streamId: 'stream_b',
    iconName: 'Zap',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 3,
    keyFormula: '\\frac{dy}{dx} = F\\left(\\frac{y}{x}\\right) \\quad \\xrightarrow{y = vx} \\quad v + x \\frac{dv}{dx} = F(v) \\implies \\frac{dv}{F(v) - v} = \\frac{dx}{x}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'VariableSeparableVisualizer',
    corePrinciples: [
      'A differential equation is homogeneous of degree 0 if numerator and denominator polynomials share identical homogeneous total degrees.',
      'Substitution y = vx converts the equation into a separable relation in v and x.',
      'If the equation involves functions of x/y (e.g. e^(x/y)), use the horizontal substitution x = vy (dx/dy = v + y dv/dy).'
    ],
    pitfalls: [
      'Using y = vx when the equation is naturally structured in x/y (e.g. [x e^(x/y) + y] dx - x dy = 0). The algebra becomes vastly simpler with x = vy!',
      'Forgetting to replace v with y/x in the final integrated logarithmic answer.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Homogeneity Test (Degree 0 Test)',
        shortCue: 'f(lambda*x, lambda*y) = f(x, y) => Homogeneous of degree 0',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'f(\\lambda x, \\lambda y) = \\lambda^0 f(x, y)'
      },
      {
        id: 'c4_2',
        title: 'Canonical Substitution y = vx',
        shortCue: 'dy/dx = v + x(dv/dx) => Separable integral dv / [F(v) - v] = dx / x',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'v + x \\frac{dv}{dx} = F(v) \\implies \\int \\frac{dv}{F(v) - v} = \\ln|x| + C'
      },
      {
        id: 'c4_3',
        title: 'Horizontal Homogeneous Form x = vy',
        shortCue: 'dx/dy = G(x/y) => substitute x = vy and dx/dy = v + y(dv/dy)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'v + y \\frac{dv}{dy} = G(v)'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'First-Order Linear Differential Equations (Integrating Factor)',
    shortTitle: 'Linear Differential Equations',
    description: 'Standard Leibniz linear differential equation dy/dx + P(x)y = Q(x), integrating factor I.F. = exp(int P dx), product rule collapse d/dx [y * I.F.] = Q * I.F., and the horizontal linear form dx/dy + P(y)x = Q(y) with I.F. = exp(int P dy).',
    streamId: 'stream_b',
    iconName: 'Grid',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    readTabConceptIndex: 4,
    keyFormula: '\\frac{dy}{dx} + P(x) y = Q(x) \\implies \\text{I.F.} = e^{\\int P(x) dx}, \\quad y \\cdot (\\text{I.F.}) = \\int Q(x) \\cdot (\\text{I.F.}) \\, dx + C',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'IntegratingFactorLinearVisualizer',
    corePrinciples: [
      'The coefficient of dy/dx MUST be normalized to 1 before reading off P(x) and Q(x).',
      'The integrating factor I.F. = e^(int P dx) turns the left-hand side into the exact derivative of [y * I.F.].',
      'If y occurs with degree higher than 1 or within non-linear functions while x is linear, invert to horizontal form dx/dy + P(y)x = Q(y).'
    ],
    pitfalls: [
      'Extracting P(x) without dividing through by the leading coefficient of dy/dx (e.g. in x dy/dx + 2y = x^2, P(x) is 2/x, NOT 2!).',
      'Forgetting that e^(n ln x) = e^(ln x^n) = x^n. Do not leave the coefficient n in front of ln x!'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Standard Normalization & I.F. Computation',
        shortCue: 'Ensure leading dy/dx coefficient is 1: I.F. = exp(int P dx)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\text{I.F.} = e^{\\int P(x) dx}'
      },
      {
        id: 'c5_2',
        title: 'Product Rule Collapse & Closed-Form Solution',
        shortCue: 'y * I.F. = int Q * I.F. dx + C',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'y \\cdot e^{\\int P dx} = \\int Q(x) e^{\\int P dx} dx + C'
      },
      {
        id: 'c5_3',
        title: 'Horizontal Linear Form dx/dy + P(y)x = Q(y)',
        shortCue: 'Linear in x: I.F. = exp(int P(y) dy), x * I.F. = int Q(y) * I.F. dy + C',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{dx}{dy} + P(y) x = Q(y) \\implies x \\cdot e^{\\int P(y) dy} = \\int Q(y) e^{\\int P(y) dy} dy + C'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Orthogonal Trajectories & Physical Rate Models',
    shortTitle: 'Orthogonal Trajectories & Models',
    description: 'Orthogonal trajectories of a family of curves by replacing dy/dx with -dx/dy, exponential growth and decay models (radioactive half-life, population dynamics), and Newton\'s law of cooling dT/dt = -k(T - T_env).',
    streamId: 'stream_b',
    iconName: 'AlertTriangle',
    accentHex: '#F43F5E',
    accentBg: 'rgba(244, 63, 94, 0.1)',
    borderColor: 'rgba(244, 63, 94, 0.3)',
    readTabConceptIndex: 5,
    keyFormula: '\\frac{dy}{dx} \\to -\\frac{dx}{dy} \\; (\\text{Orthogonal Trajectory}), \\quad \\frac{dT}{dt} = -k(T - T_s) \\implies T(t) = T_s + (T_0 - T_s) e^{-kt}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'DirectionFieldSlopeVisualizer',
    corePrinciples: [
      'Orthogonal trajectories intersect every curve of a given family at right angles (m_1 * m_2 = -1).',
      'To find orthogonal trajectories: (1) form the differential equation of the given family, (2) replace dy/dx with -dx/dy, (3) solve the new ODE.',
      'Newton\'s law of cooling states rate of temperature change is proportional to the difference between object and ambient temperature.'
    ],
    pitfalls: [
      'Replacing dy/dx with -dx/dy BEFORE eliminating the arbitrary constant. You must obtain the parameter-free ODE first!',
      'Confusing the initial temperature T_0 with the ambient environment temperature T_s.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Orthogonal Trajectory Construction',
        shortCue: 'Form ODE -> Replace dy/dx with -dx/dy -> Solve new ODE',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'F\\left(x, y, -\\frac{dx}{dy}\\right) = 0'
      },
      {
        id: 'c6_2',
        title: 'Newton\'s Law of Cooling',
        shortCue: 'dT/dt = -k(T - T_s) => T(t) = T_s + (T_0 - T_s) e^(-kt)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'T(t) = T_{\\text{env}} + (T_0 - T_{\\text{env}}) e^{-kt}'
      },
      {
        id: 'c6_3',
        title: 'Exponential Growth & Radioactive Decay',
        shortCue: 'dN/dt = -lambda N => N(t) = N_0 e^(-lambda t), t_half = ln 2 / lambda',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'N(t) = N_0 e^{-\\lambda t}, \\quad t_{1/2} = \\frac{\\ln 2}{\\lambda}'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Order & Degree Definition Standard',
    category: 'Classification & Formation',
    latex: '\\text{Order} = \\max(n) \\; \\left[\\frac{d^n y}{dx^n}\\right], \\quad \\text{Degree} = \\text{Power of highest derivative after clearing radicals}',
    variables: 'n \\in \\mathbb{N}',
    conditions: 'Degree is defined only if equation is expressible as a polynomial in all derivatives.',
    trap: 'Leaving derivatives inside trigonometric or exponential arguments where degree is undefined.'
  },
  {
    id: 'f2',
    name: 'Variable Separable General Form',
    category: 'Separable & Homogeneous Methods',
    latex: '\\int \\frac{dy}{g(y)} = \\int f(x) \\, dx + C',
    variables: 'g(y) \\neq 0',
    conditions: 'Valid when terms in x and y can be factorized into separate factors.',
    trap: 'Missing singular solutions where g(y) = 0.'
  },
  {
    id: 'f3',
    name: 'Linear Reducible Separable Substitution',
    category: 'Separable & Homogeneous Methods',
    latex: '\\frac{dy}{dx} = f(ax + by + c) \\implies \\frac{du}{a + b f(u)} = dx \\quad (u = ax + by + c)',
    variables: 'a, b \\neq 0',
    conditions: 'Substitution u = ax + by + c decouples the composite argument.',
    trap: 'Forgetting the coefficient b when differentiating: du/dx = a + b(dy/dx).'
  },
  {
    id: 'f4',
    name: 'Homogeneous Transformation Formula',
    category: 'Separable & Homogeneous Methods',
    latex: '\\frac{dy}{dx} = F\\left(\\frac{y}{x}\\right) \\implies v + x \\frac{dv}{dx} = F(v) \\implies \\int \\frac{dv}{F(v) - v} = \\ln|x| + C',
    variables: 'y = vx',
    conditions: 'F(y/x) must be homogeneous of degree 0.',
    trap: 'Forgetting to substitute v = y/x back into the final integrated solution.'
  },
  {
    id: 'f5',
    name: 'First-Order Linear Integrating Factor (dy/dx)',
    category: 'First-Order Linear Equations',
    latex: '\\frac{dy}{dx} + P(x) y = Q(x) \\implies \\text{I.F.} = e^{\\int P(x) dx}, \\quad y \\cdot (\\text{I.F.}) = \\int Q(x) (\\text{I.F.}) \\, dx + C',
    variables: 'P(x), Q(x) \\text{ continuous}',
    conditions: 'Leading coefficient of dy/dx must be normalized to 1.',
    trap: 'Simplifying e^(2 ln x) as 2x instead of e^(ln x^2) = x^2.'
  },
  {
    id: 'f6',
    name: 'Horizontal Linear Integrating Factor (dx/dy)',
    category: 'First-Order Linear Equations',
    latex: '\\frac{dx}{dy} + P(y) x = Q(y) \\implies \\text{I.F.} = e^{\\int P(y) dy}, \\quad x \\cdot (\\text{I.F.}) = \\int Q(y) (\\text{I.F.}) \\, dy + C',
    variables: 'P(y), Q(y) \\text{ continuous in } y',
    conditions: 'Used when equation is linear in x and non-linear in y.',
    trap: 'Integrating with respect to x instead of y when computing the horizontal I.F.'
  },
  {
    id: 'f7',
    name: 'Orthogonal Trajectory Transformation',
    category: 'Physical Trajectories & Growth',
    latex: '\\frac{dy}{dx} \\to -\\frac{dx}{dy} = -\\frac{1}{dy/dx}',
    variables: 'm_1 m_2 = -1',
    conditions: 'Arbitrary constants of the original family must be eliminated BEFORE substituting.',
    trap: 'Leaving original parameter c in the differential equation when replacing dy/dx.'
  },
  {
    id: 'f8',
    name: 'Newton\'s Law of Cooling',
    category: 'Physical Trajectories & Growth',
    latex: '\\frac{dT}{dt} = -k(T - T_{\\text{env}}) \\implies T(t) = T_{\\text{env}} + (T_0 - T_{\\text{env}}) e^{-kt}',
    variables: 'k > 0, T_0 \\text{ initial temp}, T_{\\text{env}} \\text{ ambient temp}',
    conditions: 'Assumes constant ambient environment temperature.',
    trap: 'Forgetting the negative sign in dT/dt = -k(T - T_env).'
  },
  {
    id: 'f9',
    name: 'Radioactive Decay Law',
    category: 'Physical Trajectories & Growth',
    latex: '\\frac{dN}{dt} = -\\lambda N \\implies N(t) = N_0 e^{-\\lambda t}, \\quad t_{1/2} = \\frac{\\ln 2}{\\lambda}',
    variables: '\\lambda \\text{ decay constant}, N_0 \\text{ initial quantity}',
    conditions: 'First-order spontaneous nuclear kinetics.',
    trap: 'Confusing mean lifetime tau = 1/lambda with half-life t_half = (ln 2)/lambda.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Order, Degree & Linearity (M1)',
    targetChapter: 'Linear Algebra & Matrices',
    relationship: 'Linearity of Differential Operators',
    takeaway: 'The differential operator L = d/dx + P(x) is linear: L(c_1 y_1 + c_2 y_2) = c_1 L(y_1) + c_2 L(y_2), forming a vector space of solutions.'
  },
  {
    id: 'b2',
    sourceModule: 'Formation of ODEs (M2)',
    targetChapter: 'Coordinate Geometry & Conic Sections',
    relationship: 'Geometric Families Characterized by Rates',
    takeaway: 'Eliminating focal parameters of conics produces differential equations invariant to rigid translations and scaling.'
  },
  {
    id: 'b3',
    sourceModule: 'Variable Separable (M3)',
    targetChapter: 'Chemical Kinetics & Rate Laws',
    relationship: 'Integrated Rate Laws for Reaction Orders',
    takeaway: 'Zero, first, and second-order chemical reaction rate laws are direct integrations of variable separable differential equations.'
  },
  {
    id: 'b4',
    sourceModule: 'Homogeneous Equations (M4)',
    targetChapter: 'Thermodynamics & Scaling Laws',
    relationship: 'Scale Invariance & Degree-Zero Similarity',
    takeaway: 'Homogeneous equations possess scale invariance (similarity solutions), appearing extensively in fluid dynamics and heat dissipation.'
  },
  {
    id: 'b5',
    sourceModule: 'First-Order Linear ODEs (M5)',
    targetChapter: 'Alternating Current & Circuit Physics',
    relationship: 'Transient Response in LR and RC Circuits',
    takeaway: 'Kirchhoff voltage loop L(di/dt) + R i = V(t) is a canonical first-order linear ODE solved via integrating factor e^(Rt/L).'
  },
  {
    id: 'b6',
    sourceModule: 'Orthogonal Trajectories (M6)',
    targetChapter: 'Electrostatics & Magnetic Flux',
    relationship: 'Equipotential Lines and Electric Field Lines',
    takeaway: 'Electric field lines are the exact orthogonal trajectories of equipotential surface contours (m_E * m_V = -1).'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    topicTag: 'Integrating Factor',
    question: 'Find the integrating factor (I.F.) for the differential equation: x \\frac{dy}{dx} - y = 2x^2 \\cos x.',
    options: ['1/x', 'x', '-1/x', 'e^{-x}'],
    correctIndex: 0,
    explanation: 'First normalize by dividing through by x: dy/dx - (1/x)y = 2x \\cos x. Here P(x) = -1/x. Then I.F. = e^{\\int (-1/x) dx} = e^{-\\ln x} = e^{\\ln(x^{-1})} = x^{-1} = 1/x.'
  },
  {
    id: 'mc2',
    topicTag: 'Order & Degree Rules',
    question: 'What is the degree of the differential equation: \\left( \\frac{d^3y}{dx^3} \\right)^2 + e^{\\frac{dy}{dx}} = x^2?',
    options: ['Not Defined', '2', '3', '1'],
    correctIndex: 0,
    explanation: 'Because the derivative dy/dx appears inside the exponential function e^(dy/dx), the equation cannot be written as a polynomial in all its derivatives. Hence the degree is NOT DEFINED.'
  },
  {
    id: 'mc3',
    topicTag: 'Variable Separable',
    question: 'Find the general solution of the separable equation: \\frac{dy}{dx} = e^{x - y}.',
    options: ['e^y = e^x + C', 'e^{-y} = e^x + C', 'e^y = -e^x + C', 'y = x + C'],
    correctIndex: 0,
    explanation: 'Rewrite e^{x - y} as e^x / e^y. Separating variables: e^y dy = e^x dx. Integrating both sides yields int e^y dy = int e^x dx => e^y = e^x + C.'
  },
  {
    id: 'mc4',
    topicTag: 'Formation of ODEs',
    question: 'What is the order of the differential equation of all circles touching the x-axis at the origin?',
    options: ['1', '2', '3', '0'],
    correctIndex: 0,
    explanation: 'Circles touching the x-axis at (0, 0) have center (0, a) and radius a. Equation: x^2 + (y - a)^2 = a^2 => x^2 + y^2 - 2ay = 0. Since there is only ONE arbitrary constant a, its differential equation is of ORDER 1.'
  },
  {
    id: 'mc5',
    topicTag: 'Orthogonal Trajectories',
    question: 'The orthogonal trajectories of the family of straight lines y = mx passing through the origin are:',
    options: [
      'Concentric circles: x^2 + y^2 = C',
      'Parabolas: y^2 = 4ax',
      'Hyperbolas: xy = C',
      'Parallel lines: y = -x/m + C'
    ],
    correctIndex: 0,
    explanation: 'From y = mx, differentiating gives dy/dx = m. Eliminating m gives dy/dx = y/x. For orthogonal trajectories, replace dy/dx with -dx/dy: -dx/dy = y/x => x dx + y dy = 0. Integrating gives x^2/2 + y^2/2 = c => x^2 + y^2 = C (concentric circles!).'
  }
];

export const STREAM_CONNECTIONS = [
  {
    id: 'conn_1_2',
    source: 'm1',
    target: 'm2',
    label: 'Order/Degree -> Geometric Elimination Formulations',
    color: '#06B6D4'
  },
  {
    id: 'conn_1_3',
    source: 'm1',
    target: 'm3',
    label: 'First-Order Classification -> Variable Separation',
    color: '#3B82F6'
  },
  {
    id: 'conn_3_4',
    source: 'm3',
    target: 'm4',
    label: 'Variable Separation -> Homogeneous Substitution y = vx',
    color: '#10B981'
  },
  {
    id: 'conn_4_5',
    source: 'm4',
    target: 'm5',
    label: 'Homogeneous Models -> Linear Integrating Factors',
    color: '#F59E0B'
  },
  {
    id: 'conn_5_6',
    source: 'm5',
    target: 'm6',
    label: 'Linear ODE Solutions -> Physical Decay & Field Lines',
    color: '#A855F7'
  },
  {
    id: 'conn_2_6',
    source: 'm2',
    target: 'm6',
    label: 'Curve Families -> Orthogonal Trajectories',
    color: '#F43F5E'
  }
];
