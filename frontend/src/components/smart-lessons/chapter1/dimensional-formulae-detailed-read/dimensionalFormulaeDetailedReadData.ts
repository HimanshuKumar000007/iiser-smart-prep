// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 5: DIMENSIONAL FORMULAE AND DIMENSIONAL EQUATIONS — DATA REPOSITORY
// High-Yield Master Read Data for IISER IAT / JEE Advanced Preparation
// ─────────────────────────────────────────────────────────────────────────────

export interface MechanicsDimensionalItem {
  id: string;
  quantity: string;
  definingFormula: string;
  definingFormulaLatex: string;
  dimensionalFormula: string;
  dimensionalLatex: string;
  siUnit: string;
  highYieldNote: string;
}

export interface PhysicalConstantItem {
  id: string;
  name: string;
  symbol: string;
  governingLaw: string;
  lawLatex: string;
  derivationSummary: string;
  dimensionalFormula: string;
  dimensionalLatex: string;
  siUnit: string;
  constantType: 'Universal Physical Constant' | 'Material Constant' | 'Dimensionless Numerical Constant';
  significance: string;
}

export interface FormulaeSolvedExample {
  id: string;
  number: number;
  title: string;
  category: 'Mechanical' | 'Universal Constant' | 'Energy' | 'Homogeneity Check';
  difficulty: 'Easy' | 'Medium' | 'IAT Standard';
  problemStatement: string;
  givenEquation: string;
  equationLatex: string;
  steps: {
    stepNumber: number;
    title: string;
    detail: string;
    mathExpression?: string;
  }[];
  finalAnswer: {
    dimensionalFormula: string;
    dimensionalLatex: string;
    siUnit?: string;
  };
  learningInsight: string;
  isCore: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 03: ESSENTIAL MECHANICS DIMENSIONAL FORMULAS TABLE (14 QUANTITIES)
// ─────────────────────────────────────────────────────────────────────────────
export const ESSENTIAL_MECHANICS_FORMULAS: MechanicsDimensionalItem[] = [
  {
    id: 'velocity',
    quantity: 'Velocity, Speed (v)',
    definingFormula: 'displacement / time',
    definingFormulaLatex: 'v = \\frac{s}{t}',
    dimensionalFormula: '[M⁰ L T⁻¹]',
    dimensionalLatex: '[M^0 L T^{-1}]',
    siUnit: 'm/s',
    highYieldNote: 'Linear rate of position change.'
  },
  {
    id: 'acceleration',
    quantity: 'Acceleration (a, g)',
    definingFormula: 'velocity / time',
    definingFormulaLatex: 'a = \\frac{v}{t}',
    dimensionalFormula: '[M⁰ L T⁻²]',
    dimensionalLatex: '[M^0 L T^{-2}]',
    siUnit: 'm/s²',
    highYieldNote: 'Rate of velocity change; shared by linear, centripetal, and gravitational acceleration.'
  },
  {
    id: 'momentum',
    quantity: 'Linear Momentum (p)',
    definingFormula: 'mass × velocity',
    definingFormulaLatex: 'p = m \\cdot v',
    dimensionalFormula: '[M L T⁻¹]',
    dimensionalLatex: '[M L T^{-1}]',
    siUnit: 'kg·m/s',
    highYieldNote: 'Conserved quantity in isolated collisions.'
  },
  {
    id: 'force',
    quantity: 'Force, Weight, Tension (F)',
    definingFormula: 'mass × acceleration',
    definingFormulaLatex: 'F = m \\cdot a',
    dimensionalFormula: '[M L T⁻²]',
    dimensionalLatex: '[M L T^{-2}]',
    siUnit: 'N = kg·m·s⁻²',
    highYieldNote: 'Primary mechanical interaction.'
  },
  {
    id: 'impulse',
    quantity: 'Impulse of Force (J)',
    definingFormula: 'force × time duration',
    definingFormulaLatex: 'J = F \\cdot \\Delta t',
    dimensionalFormula: '[M L T⁻¹]',
    dimensionalLatex: '[M L T^{-1}]',
    siUnit: 'N·s = kg·m/s',
    highYieldNote: 'Shares dimension with linear momentum (Impulse-Momentum Theorem: J = Δp).'
  },
  {
    id: 'work',
    quantity: 'Work (W)',
    definingFormula: 'force · displacement',
    definingFormulaLatex: 'W = \\vec{F} \\cdot \\vec{d}',
    dimensionalFormula: '[M L² T⁻²]',
    dimensionalLatex: '[M L^2 T^{-2}]',
    siUnit: 'J (joule)',
    highYieldNote: 'Scalar energy transfer mechanism.'
  },
  {
    id: 'energy',
    quantity: 'Kinetic / Potential Energy (E)',
    definingFormula: '½mv² or mgh',
    definingFormulaLatex: 'K = \\frac{1}{2}m v^2, \\quad U = mgh',
    dimensionalFormula: '[M L² T⁻²]',
    dimensionalLatex: '[M L^2 T^{-2}]',
    siUnit: 'J = N·m',
    highYieldNote: 'Pure numerical coefficient ½ is completely dimensionless [1].'
  },
  {
    id: 'power',
    quantity: 'Power (P)',
    definingFormula: 'work / time = force · velocity',
    definingFormulaLatex: 'P = \\frac{W}{t} = \\vec{F} \\cdot \\vec{v}',
    dimensionalFormula: '[M L² T⁻³]',
    dimensionalLatex: '[M L^2 T^{-3}]',
    siUnit: 'W = J/s',
    highYieldNote: 'Time rate of energy transfer.'
  },
  {
    id: 'pressure',
    quantity: 'Pressure, Stress (P)',
    definingFormula: 'normal force / area',
    definingFormulaLatex: 'P = \\frac{F}{A}',
    dimensionalFormula: '[M L⁻¹ T⁻²]',
    dimensionalLatex: '[M L^{-1} T^{-2}]',
    siUnit: 'Pa = N/m²',
    highYieldNote: 'Shared dimension with Young\'s modulus, Bulk modulus, and Energy density.'
  },
  {
    id: 'density',
    quantity: 'Mass Density (ρ)',
    definingFormula: 'mass / volume',
    definingFormulaLatex: '\\rho = \\frac{m}{V}',
    dimensionalFormula: '[M L⁻³ T⁰]',
    dimensionalLatex: '[M L^{-3} T^0]',
    siUnit: 'kg/m³',
    highYieldNote: 'Compactness of matter.'
  },
  {
    id: 'gravitational-accel',
    quantity: 'Gravitational Field Strength (g)',
    definingFormula: 'gravitational force / mass',
    definingFormulaLatex: 'g = \\frac{F}{m}',
    dimensionalFormula: '[M⁰ L T⁻²]',
    dimensionalLatex: '[M^0 L T^{-2}]',
    siUnit: 'N/kg = m/s²',
    highYieldNote: 'Identical dimension to linear acceleration.'
  },
  {
    id: 'torque',
    quantity: 'Torque, Moment of Force (τ)',
    definingFormula: 'position vector × force',
    definingFormulaLatex: '\\vec{\\tau} = \\vec{r} \\times \\vec{F}',
    dimensionalFormula: '[M L² T⁻²]',
    dimensionalLatex: '[M L^2 T^{-2}]',
    siUnit: 'N·m (NOT Joules)',
    highYieldNote: 'Rotational analog of force; axial vector; shares dimension with work.'
  },
  {
    id: 'angular-momentum',
    quantity: 'Angular Momentum (L)',
    definingFormula: 'position vector × linear momentum',
    definingFormulaLatex: '\\vec{L} = \\vec{r} \\times \\vec{p}',
    dimensionalFormula: '[M L² T⁻¹]',
    dimensionalLatex: '[M L^2 T^{-1}]',
    siUnit: 'J·s = kg·m²/s',
    highYieldNote: 'Shared dimension with Planck\'s constant (h). Bohr postulate: L = nh/(2π).'
  },
  {
    id: 'frequency',
    quantity: 'Frequency, Angular Velocity (f, ω)',
    definingFormula: '1 / time period',
    definingFormulaLatex: 'f = \\frac{1}{T}, \\quad \\omega = \\frac{2\\pi}{T}',
    dimensionalFormula: '[M⁰ L⁰ T⁻¹]',
    dimensionalLatex: '[M^0 L^0 T^{-1}]',
    siUnit: 'Hz = s⁻¹ (f), rad/s (ω)',
    highYieldNote: 'Pure time reciprocal; radian is dimensionless.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 04: DIMENSIONS OF PHYSICAL CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
export const PHYSICAL_CONSTANTS_TABLE: PhysicalConstantItem[] = [
  {
    id: 'G',
    name: 'Universal Gravitational Constant',
    symbol: 'G',
    governingLaw: 'Newton\'s Law of Universal Gravitation',
    lawLatex: 'F = G \\frac{m_1 m_2}{r^2} \\implies G = \\frac{F r^2}{m_1 m_2}',
    derivationSummary: '[G] = [F][r]² / [m]² = [M L T⁻²][L²] / [M²] = [M⁻¹ L³ T⁻²]',
    dimensionalFormula: '[M⁻¹ L³ T⁻²]',
    dimensionalLatex: '[M^{-1} L^3 T^{-2}]',
    siUnit: 'N·m²/kg² = m³·kg⁻¹·s⁻²',
    constantType: 'Universal Physical Constant',
    significance: 'Governs gravitational interaction across astronomical scales; 6.674 × 10⁻¹¹ N·m²/kg².'
  },
  {
    id: 'h',
    name: 'Planck Constant',
    symbol: 'h',
    governingLaw: 'Planck-Einstein Quantum Energy Relation',
    lawLatex: 'E = h \\nu \\implies h = \\frac{E}{\\nu}',
    derivationSummary: '[h] = [E] / [ν] = [M L² T⁻²] / [T⁻¹] = [M L² T⁻¹]',
    dimensionalFormula: '[M L² T⁻¹]',
    dimensionalLatex: '[M L^2 T^{-1}]',
    siUnit: 'J·s = kg·m²·s⁻¹',
    constantType: 'Universal Physical Constant',
    significance: 'Fundamental quantum of action; anchors the modern kilogram (2019 CIPM); shares dimension with Angular Momentum.'
  },
  {
    id: 'k_spring',
    name: 'Spring Constant / Force Constant',
    symbol: 'k',
    governingLaw: 'Hooke\'s Law of Elastic Restoring Force',
    lawLatex: 'F = -k x \\implies k = \\frac{F}{x}',
    derivationSummary: '[k] = [F] / [x] = [M L T⁻²] / [L] = [M L⁰ T⁻²] = [M T⁻²]',
    dimensionalFormula: '[M T⁻²]',
    dimensionalLatex: '[M T^{-2}]',
    siUnit: 'N/m = kg·s⁻²',
    constantType: 'Material Constant',
    significance: 'Measures stiffness of an elastic body; shares dimension with Surface Tension.'
  },
  {
    id: 'k_B',
    name: 'Boltzmann Constant',
    symbol: 'k_B',
    governingLaw: 'Equipartition / Ideal Gas Kinetic Energy',
    lawLatex: 'E = \\frac{3}{2} k_B T \\implies k_B = \\frac{E}{T}',
    derivationSummary: '[k_B] = [Energy] / [Temperature] = [M L² T⁻²] / [Θ] = [M L² T⁻² Θ⁻¹]',
    dimensionalFormula: '[M L² T⁻² Θ⁻¹]',
    dimensionalLatex: '[M L^2 T^{-2} \\Theta^{-1}]',
    siUnit: 'J/K',
    constantType: 'Universal Physical Constant',
    significance: 'Connects microscopic thermal energy with macroscopic thermodynamic temperature.'
  },
  {
    id: 'numerical_pi',
    name: 'Geometric Constant Pi / Pure Numbers',
    symbol: 'π, ½, 2π, √2',
    governingLaw: 'Mathematical geometric definitions',
    lawLatex: 'C = 2\\pi r \\implies 2\\pi = \\frac{C}{r}',
    derivationSummary: '[2π] = [Circumference] / [Radius] = [L] / [L] = [M⁰ L⁰ T⁰] = 1',
    dimensionalFormula: '[M⁰ L⁰ T⁰] = 1',
    dimensionalLatex: '[M^0 L^0 T^0] = 1',
    siUnit: 'Dimensionless & Unitless',
    constantType: 'Dimensionless Numerical Constant',
    significance: 'Pure mathematical factors have infinite precision and zero physical dimensions.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 07: SOLVED DERIVATIONS (4 CORE VISIBLE + 2 EXPANDABLE)
// ─────────────────────────────────────────────────────────────────────────────
export const FORMULAE_SOLVED_EXAMPLES: FormulaeSolvedExample[] = [
  // ── Example 1 (Core Visible): Deriving Force Formula
  {
    id: 'form-ex-1',
    number: 1,
    title: 'Step-by-Step Derivation of the Dimensional Formula of Force',
    category: 'Mechanical',
    difficulty: 'Easy',
    problemStatement: 'Starting from Newton\'s second law of motion (F = dp/dt = ma), derive the dimensional formula of force. Express the formula using the standard [Mᵃ Lᵇ Tᶜ] notation.',
    givenEquation: 'Force = Mass × Acceleration',
    equationLatex: 'F = m \\cdot a',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify Governing Physical Law',
        detail: 'Newton\'s second law relates force to mass and acceleration: F = m · a.',
        mathExpression: '[F] = [m] \\times [a]'
      },
      {
        stepNumber: 2,
        title: 'Substitute Fundamental Base Dimensions',
        detail: 'Mass is a base dimension [M]. Acceleration is velocity / time = [L T⁻¹] / [T] = [L T⁻²].',
        mathExpression: '[m] = [M], \\quad [a] = [L T^{-2}]'
      },
      {
        stepNumber: 3,
        title: 'Multiply Base Dimensional Exponents',
        detail: 'Multiply the dimensions algebraically:',
        mathExpression: '[F] = [M^1] \\times [L^1 T^{-2}] = [M^1 L^1 T^{-2}]'
      },
      {
        stepNumber: 4,
        title: 'Formulate the Final Dimensional Formula',
        detail: 'In standard bracketed notation, omitting the explicit power 1 where standard:',
        mathExpression: '[F] = [M L T^{-2}]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M L T⁻²]',
      dimensionalLatex: '[M L T^{-2}]',
      siUnit: 'N = kg·m·s⁻²'
    },
    learningInsight: 'The dimensional exponents for force are a = 1, b = 1, c = -2. This indicates force varies directly with mass and length, and inversely with the square of time.',
    isCore: true
  },

  // ── Example 2 (Core Visible): Universal Gravitational Constant G
  {
    id: 'form-ex-2',
    number: 2,
    title: 'Deducing the Dimensions of Universal Gravitational Constant G',
    category: 'Universal Constant',
    difficulty: 'Medium',
    problemStatement: 'Newton\'s law of gravitation states that the mutual attractive force between two point masses m₁ and m₂ separated by distance r is F = G(m₁m₂)/r². Find the dimensional formula of G.',
    givenEquation: 'F = G(m₁m₂) / r²',
    equationLatex: 'F = G \\frac{m_1 m_2}{r^2} \\implies G = \\frac{F r^2}{m_1 m_2}',
    steps: [
      {
        stepNumber: 1,
        title: 'Rearrange Equation for the Constant G',
        detail: 'Isolate G algebraically on one side of the equation:',
        mathExpression: 'G = \\frac{F \\cdot r^2}{m_1 \\cdot m_2}'
      },
      {
        stepNumber: 2,
        title: 'Substitute Dimensions of All Known Quantities',
        detail: 'Force is [M L T⁻²], distance r is [L], and masses m₁, m₂ are both [M]:',
        mathExpression: '[G] = \\frac{[F] \\cdot [r]^2}{[m_1] \\cdot [m_2]} = \\frac{[M L T^{-2}] \\cdot [L^2]}{[M] \\cdot [M]}'
      },
      {
        stepNumber: 3,
        title: 'Simplify Powers of M, L, and T',
        detail: 'In numerator: [M¹ L¹⁺² T⁻²] = [M¹ L³ T⁻²]. In denominator: [M²]. Dividing: M¹⁻² = M⁻¹.',
        mathExpression: '[G] = \\frac{[M L^3 T^{-2}]}{[M^2]} = [M^{1 - 2} L^3 T^{-2}] = [M^{-1} L^3 T^{-2}]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M⁻¹ L³ T⁻²]',
      dimensionalLatex: '[M^{-1} L^3 T^{-2}]',
      siUnit: 'N·m²/kg² = m³·kg⁻¹·s⁻²'
    },
    learningInsight: 'The negative mass exponent [M⁻¹] reflects that gravitational force is inversely proportional to mass squared when considering self-gravitating systems. G is a universal physical constant with non-zero dimensions.',
    isCore: true
  },

  // ── Example 3 (Core Visible): Energy Equivalence
  {
    id: 'form-ex-3',
    number: 3,
    title: 'Demonstrating Dimensional Equivalence of Work, Kinetic Energy, and Potential Energy',
    category: 'Energy',
    difficulty: 'Medium',
    problemStatement: 'Derive the dimensional formulas of (a) Work W = F·d, (b) Kinetic Energy K = ½mv², and (c) Gravitational Potential Energy U = mgh. Verify that all forms of energy share an identical dimensional formula.',
    givenEquation: 'W = F·d, K = ½mv², U = mgh',
    equationLatex: 'W = F \\cdot d, \\quad K = \\frac{1}{2} m v^2, \\quad U = mgh',
    steps: [
      {
        stepNumber: 1,
        title: 'Derive Dimensional Formula of Work',
        detail: 'Work is force times displacement: [W] = [F] × [d] = [M L T⁻²] × [L] = [M L² T⁻²].',
        mathExpression: '[W] = [M L T^{-2}] \\times [L] = [M L^2 T^{-2}]'
      },
      {
        stepNumber: 2,
        title: 'Derive Dimensional Formula of Kinetic Energy',
        detail: 'The factor ½ is a pure dimensionless number [1]. Mass is [M], and velocity is [L T⁻¹]:',
        mathExpression: '[K] = [1] \\times [m] \\times [v]^2 = [M] \\times [L T^{-1}]^2 = [M] \\times [L^2 T^{-2}] = [M L^2 T^{-2}]'
      },
      {
        stepNumber: 3,
        title: 'Derive Dimensional Formula of Potential Energy',
        detail: 'Mass is [M], gravitational acceleration g is [L T⁻²], and height h is [L]:',
        mathExpression: '[U] = [m] \\times [g] \\times [h] = [M] \\times [L T^{-2}] \\times [L] = [M L^2 T^{-2}]'
      },
      {
        stepNumber: 4,
        title: 'Confirm Universal Equivalence',
        detail: 'All three expressions yield identically [M L² T⁻²]. This dimensional equivalence is the mathematical foundation of the Work-Energy Theorem (W_net = ΔK).',
        mathExpression: '[W] = [K] = [U] = [M L^2 T^{-2}]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M L² T⁻²]',
      dimensionalLatex: '[M L^2 T^{-2}]',
      siUnit: 'J (joule)'
    },
    learningInsight: 'Regardless of whether energy is mechanical, chemical, electrical, or thermal, its dimensional formula is universally [M L² T⁻²]. Dimensionless numerical constants like ½ never alter the dimensional formula.',
    isCore: true
  },

  // ── Example 4 (Core Visible): Kinematic Homogeneity Check
  {
    id: 'form-ex-4',
    number: 4,
    title: 'Testing Dimensional Homogeneity of Kinematic Equations',
    category: 'Homogeneity Check',
    difficulty: 'Medium',
    problemStatement: 'Check whether the kinematic equations (a) v = u + at, and (b) s = ut + at² are dimensionally homogeneous. State clearly whether dimensional homogeneity guarantees physical correctness.',
    givenEquation: 'Equation (a): v = u + at | Equation (b): s = ut + at²',
    equationLatex: 'v = u + at, \\quad s = ut + at^2',
    steps: [
      {
        stepNumber: 1,
        title: 'Check Equation (a): v = u + at',
        detail: 'Evaluate dimensions of every term: LHS: [v] = [L T⁻¹]. RHS first term: [u] = [L T⁻¹]. RHS second term: [at] = [L T⁻²] × [T] = [L T⁻¹].',
        mathExpression: '[v] = [u] = [at] = [L T^{-1}] \\implies \\text{Dimensionally Homogeneous}'
      },
      {
        stepNumber: 2,
        title: 'Check Equation (b): s = ut + at²',
        detail: 'Evaluate dimensions: LHS: [s] = [L]. RHS first term: [ut] = [L T⁻¹] × [T] = [L]. RHS second term: [at²] = [L T⁻²] × [T²] = [L].',
        mathExpression: '[s] = [ut] = [at^2] = [L] \\implies \\text{Dimensionally Homogeneous!}'
      },
      {
        stepNumber: 3,
        title: 'Critical Evaluation of Physical Correctness',
        detail: 'Notice that equation (b) lacks the correct physical factor ½ (true equation is s = ut + ½at²). Because the factor ½ is dimensionless ([½] = 1), dimensional analysis cannot detect its absence! Equation (b) is dimensionally homogeneous, but physically false.',
        mathExpression: '[s = ut + at^2] \\implies \\text{Dimensionally Valid, but Physically False!}'
      }
    ],
    finalAnswer: {
      dimensionalFormula: 'Both equations are dimensionally homogeneous: [L T⁻¹] and [L] respectively',
      dimensionalLatex: '[\\text{Homogeneous}] \\nRightarrow [\\text{Physically Correct}]',
      siUnit: 'N/A'
    },
    learningInsight: 'Dimensional homogeneity is a NECESSARY condition for a valid physical equation, but it is NOT a SUFFICIENT condition. A dimensionally correct equation can easily contain wrong dimensionless constants.',
    isCore: true
  },

  // ── Example 5 (Expandable): Planck Constant h
  {
    id: 'form-ex-5',
    number: 5,
    title: 'Deriving the Dimensional Formula of the Planck Constant h',
    category: 'Universal Constant',
    difficulty: 'Medium',
    problemStatement: 'Using Einstein\'s photon energy equation E = hν, where E is energy and ν is frequency, deduce the dimensional formula of Planck\'s constant h. Show that h shares dimensions with angular momentum.',
    givenEquation: 'E = hν',
    equationLatex: 'E = h \\nu \\implies h = \\frac{E}{\\nu}',
    steps: [
      {
        stepNumber: 1,
        title: 'Rearrange for Planck Constant',
        detail: 'h = E / ν. Energy has dimension [M L² T⁻²]. Frequency is cycles per second: [ν] = 1/[T] = [T⁻¹].',
        mathExpression: '[h] = \\frac{[E]}{[\\nu]} = \\frac{[M L^2 T^{-2}]}{[T^{-1}]}'
      },
      {
        stepNumber: 2,
        title: 'Simplify Exponent of Time',
        detail: 'T⁻² / T⁻¹ = T⁻²⁻⁽⁻¹⁾ = T⁻²⁺¹ = T⁻¹.',
        mathExpression: '[h] = [M L^2 T^{-2 - (-1)}] = [M L^2 T^{-1}]'
      },
      {
        stepNumber: 3,
        title: 'Compare with Angular Momentum L',
        detail: 'Angular momentum L = r × p: [L] = [r][m][v] = [L][M][L T⁻¹] = [M L² T⁻¹]. Thus, [h] = [L].',
        mathExpression: '[h] = [\\text{Angular Momentum}] = [M L^2 T^{-1}]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M L² T⁻¹]',
      dimensionalLatex: '[M L^2 T^{-1}]',
      siUnit: 'J·s = kg·m²·s⁻¹'
    },
    learningInsight: 'In Bohr\'s atomic model, electron angular momentum is quantized as L = n(h/2π). Since n and 2π are dimensionless, this immediately proves [L] = [h].',
    isCore: false
  },

  // ── Example 6 (Expandable): Angular Momentum & Torque Comparison
  {
    id: 'form-ex-6',
    number: 6,
    title: 'Distinguishing Angular Momentum and Torque Dimensions',
    category: 'Mechanical',
    difficulty: 'IAT Standard',
    problemStatement: 'Compare the dimensional formulas and physical meanings of Torque (τ = r × F) and Angular Momentum (L = r × p). Verify how Newton\'s second law for rotation (τ = dL/dt) relates them dimensionally.',
    givenEquation: 'τ = r × F, L = r × p, τ = dL/dt',
    equationLatex: '\\tau = \\vec{r} \\times \\vec{F}, \\quad L = \\vec{r} \\times \\vec{p}, \\quad \\tau = \\frac{dL}{dt}',
    steps: [
      {
        stepNumber: 1,
        title: 'Deduce Torque Dimensions',
        detail: '[τ] = [r] × [F] = [L] × [M L T⁻²] = [M L² T⁻²].',
        mathExpression: '[\\tau] = [M L^2 T^{-2}]'
      },
      {
        stepNumber: 2,
        title: 'Deduce Angular Momentum Dimensions',
        detail: '[L] = [r] × [p] = [L] × [M L T⁻¹] = [M L² T⁻¹].',
        mathExpression: '[L] = [M L^2 T^{-1}]'
      },
      {
        stepNumber: 3,
        title: 'Verify Rotational Newton\'s Law',
        detail: 'Divide [L] by [t]: [dL/dt] = [M L² T⁻¹] / [T] = [M L² T⁻²]. This perfectly equals [τ].',
        mathExpression: '\\left[\\frac{dL}{dt}\\right] = \\frac{[M L^2 T^{-1}]}{[T]} = [M L^2 T^{-2}] = [\\tau]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: 'Torque: [M L² T⁻²] | Angular Momentum: [M L² T⁻¹]',
      dimensionalLatex: '[\\tau] = [M L^2 T^{-2}], \\quad [L] = [M L^2 T^{-1}]',
      siUnit: 'Torque: N·m | Angular Momentum: J·s'
    },
    learningInsight: 'Torque is the time rate of change of angular momentum: [τ] = [L] / [T]. They differ by exactly one power of time [T⁻¹].',
    isCore: false
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 08: FINAL REVISION SUMMARY & RAPID COMPARISON REFERENCE
// ─────────────────────────────────────────────────────────────────────────────
export const FORMULAE_REVISION_SUMMARY = {
  keyTakeaways: [
    {
      title: 'General Dimensional Formula Format',
      content: 'Expressed as [Q] = [Mᵃ Lᵇ Tᶜ Iᵈ Θᵉ Nᶠ Jᵍ]. The exponents a, b, c... denote how base dimensions scale.'
    },
    {
      title: '5-Step Derivation Protocol',
      content: '1. Identify formula → 2. Replace quantities with dimensions → 3. Multiply/divide → 4. Simplify powers → 5. Write in brackets.'
    },
    {
      title: 'Not All Constants Are Dimensionless',
      content: 'Pure numbers (½, π, √2) have dimension [1]. But universal constants (G, h, k_B) possess specific physical dimensions.'
    },
    {
      title: 'Principle of Dimensional Homogeneity',
      content: 'In any valid physical equation A = B + C, every additive term MUST have identical dimensions: [A] = [B] = [C].'
    },
    {
      title: 'Necessary vs Sufficient Trap',
      content: 'Dimensional homogeneity is necessary for validity, but does NOT guarantee physical truth (e.g., s = ut + at² is homogeneous but missing ½).'
    }
  ],
  comparisonTable: [
    { term: 'Physical Equation', example: 'F = m · a', meaning: 'Relates actual physical quantities with numerical magnitudes and directions.' },
    { term: 'Dimensional Formula', example: '[F] = [M L T⁻²]', meaning: 'Expression showing which base dimensions enter with what powers.' },
    { term: 'Dimensional Equation', example: '[M L T⁻²] = [M][L T⁻²]', meaning: 'Equation equating physical quantity dimension to its derived product.' },
    { term: 'Dimensional Homogeneity', example: '[s] = [ut] = [½at²] = [L]', meaning: 'Condition that all additive terms share identical dimensions.' },
    { term: 'Universal Constant G', example: '[G] = [M⁻¹ L³ T⁻²]', meaning: 'Gravitational constant in Newton\'s law.' },
    { term: 'Planck Constant h', example: '[h] = [M L² T⁻¹]', meaning: 'Quantum constant sharing dimensions with angular momentum.' }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// OPTIONAL ADVANCED REFERENCE TOPICS
// ─────────────────────────────────────────────────────────────────────────────
export const FORMULAE_ADVANCED_TOPICS = [
  {
    title: 'van der Waals Equation Constants a and b',
    content: `In the real gas equation (P + a/V²)(V - b) = RT:
By the Principle of Homogeneity, b is subtracted from volume V, so [b] = [V] = [L³].
Similarly, a/V² is added to pressure P, so [a/V²] = [P] ⟹ [a] = [P][V]² = [M L⁻¹ T⁻²][L³]² = [M L⁵ T⁻²].
In SI units, b has unit m³/mol and a has unit N·m⁴/mol² = Pa·m⁶/mol².`
  },
  {
    title: 'Electromagnetic Time Constants in Circuit Analysis',
    content: `Frequent IISER IAT shortcut:
1. Inductive-Resistive circuit time constant: [L/R] = [T].
2. Resistive-Capacitive circuit time constant: [RC] = [T].
3. LC resonant circuit period: [√(LC)] = [T].
4. Characteristic impedance of free space: Z_0 = √(μ₀/ε₀) ≈ 377 Ω has dimension of Resistance: [M L² T⁻³ I⁻²].`
  }
];
