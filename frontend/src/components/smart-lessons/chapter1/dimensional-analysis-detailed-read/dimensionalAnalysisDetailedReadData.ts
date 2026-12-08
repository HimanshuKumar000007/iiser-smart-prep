// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 6: DIMENSIONAL ANALYSIS AND ITS APPLICATIONS — DATA REPOSITORY
// High-Yield Master Read Data for IISER IAT / JEE Advanced Preparation
// ─────────────────────────────────────────────────────────────────────────────

export interface ConversionItem {
  id: string;
  quantity: string;
  dimensionLatex: string;
  fromSystem: string;
  toSystem: string;
  formulaLatex: string;
  conversionFactor: string;
  stepByStepDerivation: string[];
}

export interface LimitationItem {
  id: string;
  number: number;
  title: string;
  summary: string;
  concreteExample: string;
  exampleLatex?: string;
  whyItMattersInIat: string;
}

export interface AnalysisSolvedExample {
  id: string;
  number: number;
  title: string;
  category: 'Equation Check' | 'Derivation' | 'Unit Conversion' | 'Exponent Deduction' | 'Limitation';
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'IAT Standard';
  problemStatement: string;
  physicalAssumptions: string[];
  governingEquation: string;
  equationLatex: string;
  steps: {
    stepNumber: number;
    title: string;
    detail: string;
    mathExpression?: string;
  }[];
  finalResult: {
    deduction: string;
    deductionLatex: string;
  };
  whatItProvesAndDoesNotProve: {
    whatItProves: string;
    whatItDoesNotProve: string;
  };
  isCore: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 05: SYSTEMATIC UNIT CONVERSIONS VIA DIMENSIONAL ANALYSIS
// ─────────────────────────────────────────────────────────────────────────────
export const UNIT_CONVERSIONS_DATA: ConversionItem[] = [
  {
    id: 'force-n-dyne',
    quantity: 'Force (Newton to Dyne)',
    dimensionLatex: '[F] = [M L T^{-2}] \\implies a = 1, b = 1, c = -2',
    fromSystem: 'SI (MKS): M₁ = 1 kg, L₁ = 1 m, T₁ = 1 s',
    toSystem: 'CGS: M₂ = 1 g, L₂ = 1 cm, T₂ = 1 s',
    formulaLatex: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^1 \\left[\\frac{L_1}{L_2}\\right]^1 \\left[\\frac{T_1}{T_2}\\right]^{-2}',
    conversionFactor: '1 N = 10⁵ dyne',
    stepByStepDerivation: [
      'Dimensions of Force: [F] = [M¹ L¹ T⁻²]. Here a = 1, b = 1, c = -2.',
      'Apply conversion formula: n₂ = n₁ (M₁/M₂)¹ (L₁/L₂)¹ (T₁/T₂)⁻².',
      'Substitute ratios: M₁/M₂ = 1000 g / 1 g = 10³; L₁/L₂ = 100 cm / 1 cm = 10²; T₁/T₂ = 1 s / 1 s = 1.',
      'Calculate numerical value: n₂ = 1 × (10³)¹ × (10²)¹ × (1)⁻² = 10³ × 10² = 10⁵.',
      'Conclusion: 1 Newton = 10⁵ Dyne.'
    ]
  },
  {
    id: 'energy-j-erg',
    quantity: 'Energy / Work (Joule to Erg)',
    dimensionLatex: '[W] = [M L^2 T^{-2}] \\implies a = 1, b = 2, c = -2',
    fromSystem: 'SI (MKS): M₁ = 1 kg, L₁ = 1 m, T₁ = 1 s',
    toSystem: 'CGS: M₂ = 1 g, L₂ = 1 cm, T₂ = 1 s',
    formulaLatex: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^1 \\left[\\frac{L_1}{L_2}\\right]^2 \\left[\\frac{T_1}{T_2}\\right]^{-2}',
    conversionFactor: '1 J = 10⁷ erg',
    stepByStepDerivation: [
      'Dimensions of Energy: [E] = [M¹ L² T⁻²]. Here a = 1, b = 2, c = -2.',
      'Apply conversion formula: n₂ = n₁ (M₁/M₂)¹ (L₁/L₂)² (T₁/T₂)⁻².',
      'Substitute ratios: M₁/M₂ = 10³; L₁/L₂ = 10²; T₁/T₂ = 1.',
      'Calculate numerical value: n₂ = 1 × (10³)¹ × (10²)² × (1)⁻² = 10³ × 10⁴ = 10⁷.',
      'Conclusion: 1 Joule = 10⁷ Erg.'
    ]
  },
  {
    id: 'density-cgs-si',
    quantity: 'Density (g/cm³ to kg/m³)',
    dimensionLatex: '[\\rho] = [M L^{-3} T^0] \\implies a = 1, b = -3, c = 0',
    fromSystem: 'CGS: M₁ = 1 g, L₁ = 1 cm, T₁ = 1 s',
    toSystem: 'SI (MKS): M₂ = 1 kg, L₂ = 1 m, T₂ = 1 s',
    formulaLatex: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^1 \\left[\\frac{L_1}{L_2}\\right]^{-3}',
    conversionFactor: '1 g/cm³ = 1000 kg/m³',
    stepByStepDerivation: [
      'Dimensions of Density: [ρ] = [M¹ L⁻³ T⁰]. Here a = 1, b = -3, c = 0.',
      'Apply conversion formula: n₂ = n₁ (M₁/M₂)¹ (L₁/L₂)⁻³.',
      'Substitute ratios: M₁/M₂ = 1 g / 1000 g = 10⁻³; L₁/L₂ = 1 cm / 100 cm = 10⁻².',
      'Calculate numerical value: n₂ = 1 × (10⁻³)¹ × (10⁻²)⁻³ = 10⁻³ × 10⁶ = 10³ = 1000.',
      'Conclusion: 1 g/cm³ = 1000 kg/m³ (Multiply CGS density by 1000 to get SI density).'
    ]
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 06: THE 6 MANDATORY LIMITATIONS OF DIMENSIONAL ANALYSIS
// ─────────────────────────────────────────────────────────────────────────────
export const SIX_LIMITATIONS: LimitationItem[] = [
  {
    id: 'lim-1',
    number: 1,
    title: 'Cannot Determine Dimensionless Numerical Constants',
    summary: 'Proportionality constants like 1/2, 2π, 4π/3, or e cannot be determined purely from dimensions.',
    concreteExample: 'In simple pendulum derivation, dimensional analysis establishes T ∝ √(l/g). It can NEVER determine that the exact coefficient is 2π. That requires calculus.',
    exampleLatex: 'T = k \\sqrt{\\frac{l}{g}} \\quad (k = 2\\pi \\text{ cannot be derived dimensionally})',
    whyItMattersInIat: 'Never claim dimensional analysis "proves" a formula with an exact numerical coefficient. It proves functional dependence, not proportionality constants.'
  },
  {
    id: 'lim-2',
    number: 2,
    title: 'Cannot Determine Additive or Subtractive Structure',
    summary: 'The method fails when a physical law consists of terms connected by plus (+) or minus (-) signs.',
    concreteExample: 'In kinematics, s = ut + ½at² contains two additive terms. Dimensional analysis cannot derive this polynomial structure; it can only test terms individually.',
    exampleLatex: 's = u^a t^b + k a^c t^d \\quad (\\text{Cannot determine sum structure})',
    whyItMattersInIat: 'Power-law exponent equating assumes product relations only: Q = k Aᵃ Bᵇ Cᶜ.'
  },
  {
    id: 'lim-3',
    number: 3,
    title: 'Fails for Trigonometric, Exponential, and Logarithmic Functions',
    summary: 'Arguments of sin, cos, exp, and ln must be dimensionless. The method cannot derive expressions containing them.',
    concreteExample: 'In damped oscillations x(t) = A e^(-γt) cos(ωt + φ), dimensional analysis cannot deduce the exponential decay or sinusoidal modulation.',
    exampleLatex: '[\\sin(\\theta)] = [e^{-\\alpha t}] = [\\ln(k x)] = [M^0 L^0 T^0] = 1',
    whyItMattersInIat: 'If an IAT question asks if y = A sin(ωt) can be derived dimensionally, the answer is NO.'
  },
  {
    id: 'lim-4',
    number: 4,
    title: 'Cannot Distinguish Quantities with Identical Dimensions',
    summary: 'Different physical quantities often share the exact same dimensions, masking the true physical nature.',
    concreteExample: 'Work and Torque both have dimension [M L² T⁻²]. Dimensional analysis cannot tell you whether the result represents energy transferred (scalar) or twisting tendency (vector).',
    exampleLatex: '[\\text{Work}] = [\\text{Torque}] = [M L^2 T^{-2}] \\quad (\\text{Scalar vs Axial Vector})',
    whyItMattersInIat: 'Dimensions do not encode vector direction, tensor rank, or thermodynamic meaning.'
  },
  {
    id: 'lim-5',
    number: 5,
    title: 'Cannot Uniquely Determine Exponents When More Than 3 Independent Mechanical Variables Are Present',
    summary: 'In 3-dimensional mechanics [M, L, T], equating exponents yields only 3 independent algebraic equations. If a quantity depends on 4 or more independent physical variables, simple power-law equating cannot uniquely resolve all exponents without additional relations (though the Buckingham π theorem can still reduce the problem to dimensionless groups).',
    concreteExample: 'If ripple velocity v depends on surface tension S, density ρ, wavelength λ, and depth h (4 variables), 3 equations for M, L, T cannot solve 4 unknown exponents uniquely.',
    exampleLatex: '3 \\text{ Equations (powers of M, L, T)} < 4 \\text{ Unknown Exponents}',
    whyItMattersInIat: 'Dimensional analysis does not completely fail—it groups variables into dimensionless ratios (like Reynolds number), but cannot uniquely isolate individual powers without empirical input.'
  },
  {
    id: 'lim-6',
    number: 6,
    title: 'Dimensional Consistency Is Not Proof of Physical Correctness',
    summary: 'A dimensionally homogeneous equation can still be physically false or incomplete.',
    concreteExample: 'The equation s = 5ut + 9at² is 100% dimensionally homogeneous (every term is [L]), yet it is physically completely false.',
    exampleLatex: '[s] = [5ut] = [9at^2] = [L] \\quad (\\text{Dimensionally Valid, Physically False})',
    whyItMattersInIat: 'Dimensional homogeneity is a NECESSARY filter, but never a SUFFICIENT proof.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 07: FULLY SOLVED APPLICATIONS (4 CORE VISIBLE + 3 EXPANDABLE)
// ─────────────────────────────────────────────────────────────────────────────
export const ANALYSIS_SOLVED_EXAMPLES: AnalysisSolvedExample[] = [
  // ── Example 1 (Core Visible): Kinematic Consistency Check
  {
    id: 'ana-ex-1',
    number: 1,
    title: 'Testing the Dimensional Consistency of the Kinematic Relation v² = u² + 2as',
    category: 'Equation Check',
    difficulty: 'Easy',
    problemStatement: 'Using the Principle of Dimensional Homogeneity, determine whether the kinematic formula v² = u² + 2as is dimensionally valid. State clearly what this test proves and does not prove.',
    physicalAssumptions: [
      'v is final velocity, u is initial velocity: [v] = [u] = [L T⁻¹]',
      'a is uniform linear acceleration: [a] = [L T⁻²]',
      's is displacement: [s] = [L]',
      '2 is a pure dimensionless integer constant: [2] = 1'
    ],
    governingEquation: 'v² = u² + 2as',
    equationLatex: 'v^2 = u^2 + 2as',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate Left-Hand Side (LHS)',
        detail: 'LHS is velocity squared. Square the base dimensions:',
        mathExpression: '[\\text{LHS}] = [v^2] = [L T^{-1}]^2 = [L^2 T^{-2}] = [M^0 L^2 T^{-2}]'
      },
      {
        stepNumber: 2,
        title: 'Evaluate First Term on Right-Hand Side (RHS₁)',
        detail: 'RHS₁ is initial velocity squared:',
        mathExpression: '[\\text{RHS}_1] = [u^2] = [L T^{-1}]^2 = [L^2 T^{-2}] = [M^0 L^2 T^{-2}]'
      },
      {
        stepNumber: 3,
        title: 'Evaluate Second Term on Right-Hand Side (RHS₂)',
        detail: 'RHS₂ is the product 2 · a · s. The constant 2 is dimensionless [1]:',
        mathExpression: '[\\text{RHS}_2] = [2] \\times [a] \\times [s] = [1] \\times [L T^{-2}] \\times [L] = [L^2 T^{-2}] = [M^0 L^2 T^{-2}]'
      },
      {
        stepNumber: 4,
        title: 'Compare All Term Dimensions',
        detail: 'Every single additive term on LHS and RHS has identical dimensions [L² T⁻²]:',
        mathExpression: '[v^2] = [u^2] = [2as] = [M^0 L^2 T^{-2}] \\implies \\text{Dimensionally Homogeneous}'
      }
    ],
    finalResult: {
      deduction: 'The equation v² = u² + 2as is dimensionally consistent and homogeneous.',
      deductionLatex: '[\\text{LHS}] = [\\text{RHS}_1] = [\\text{RHS}_2] = [M^0 L^2 T^{-2}]'
    },
    whatItProvesAndDoesNotProve: {
      whatItProves: 'Proves that the terms are physical velocities squared and are compatible for addition.',
      whatItDoesNotProve: 'Does NOT prove the factor is 2. If the equation were v² = u² + 7as, it would still pass the dimensional test!'
    },
    isCore: true
  },

  // ── Example 2 (Core Visible): Deriving Simple Pendulum Period
  {
    id: 'ana-ex-2',
    number: 2,
    title: 'Deriving the Period of a Simple Pendulum via Exponent Equating',
    category: 'Derivation',
    difficulty: 'Medium',
    problemStatement: 'The time period T of a simple pendulum is hypothesized to depend only on (1) the mass of the bob m, (2) the length of the string l, and (3) the acceleration due to gravity g. Using dimensional analysis, deduce the functional relationship for T.',
    physicalAssumptions: [
      'Assume power-law dependence: T = k · mᵃ · lᵇ · gᶜ, where k is a dimensionless constant',
      'Mass of bob [m] = [M]',
      'Length of pendulum [l] = [L]',
      'Gravitational acceleration [g] = [L T⁻²]',
      'Time period [T] = [M⁰ L⁰ T¹]'
    ],
    governingEquation: 'T = k · mᵃ · lᵇ · gᶜ',
    equationLatex: 'T = k \\cdot m^a \\cdot l^b \\cdot g^c',
    steps: [
      {
        stepNumber: 1,
        title: 'Substitute Dimensions on Both Sides',
        detail: 'Write the dimensional equation, noting that [k] = 1:',
        mathExpression: '[M^0 L^0 T^1] = [M]^a \\times [L]^b \\times [L T^{-2}]^c'
      },
      {
        stepNumber: 2,
        title: 'Collect Powers of Base Dimensions on RHS',
        detail: 'Combine exponents for M, L, and T:',
        mathExpression: '[M^0 L^0 T^1] = [M^a L^{b + c} T^{-2c}]'
      },
      {
        stepNumber: 3,
        title: 'Equate Corresponding Exponents',
        detail: 'For Mass (M): a = 0 (Period is independent of bob mass!).\nFor Time (T): -2c = 1 ⟹ c = -1/2.\nFor Length (L): b + c = 0 ⟹ b = -c = -(-1/2) = 1/2.',
        mathExpression: 'a = 0, \\quad c = -\\frac{1}{2}, \\quad b = \\frac{1}{2}'
      },
      {
        stepNumber: 4,
        title: 'Synthesize the Derived Formula',
        detail: 'Substitute exponents back into the assumed power law:',
        mathExpression: 'T = k \\cdot m^0 \\cdot l^{1/2} \\cdot g^{-1/2} = k \\sqrt{\\frac{l}{g}}'
      }
    ],
    finalResult: {
      deduction: 'The period of a simple pendulum is T = k √(l/g), strictly independent of the mass of the bob.',
      deductionLatex: 'T \\propto \\sqrt{\\frac{l}{g}} \\implies T = k \\sqrt{\\frac{l}{g}}'
    },
    whatItProvesAndDoesNotProve: {
      whatItProves: 'Proves that period scales with square root of length, inversely with square root of g, and is independent of mass.',
      whatItDoesNotProve: 'Cannot determine the numerical factor k = 2π, and is valid only for small angular oscillations (sin θ ≈ θ).'
    },
    isCore: true
  },

  // ── Example 3 (Core Visible): Converting Newton to Dyne
  {
    id: 'ana-ex-3',
    number: 3,
    title: 'Converting the SI Unit of Force (Newton) into the CGS Unit (Dyne)',
    category: 'Unit Conversion',
    difficulty: 'Easy',
    problemStatement: 'Using dimensional analysis and the unit invariance principle Q = n₁u₁ = n₂u₂, calculate how many dynes are contained in exactly one newton.',
    physicalAssumptions: [
      'Force dimensional formula: [F] = [M L T⁻²]',
      'SI system: M₁ = 1 kg = 1000 g, L₁ = 1 m = 100 cm, T₁ = 1 s',
      'CGS system: M₂ = 1 g, L₂ = 1 cm, T₂ = 1 s',
      'Initial numerical value in SI: n₁ = 1'
    ],
    governingEquation: 'Q = n₁u₁ = n₂u₂',
    equationLatex: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify Exponents a, b, c from Force Dimensions',
        detail: 'Force is [M¹ L¹ T⁻²]. Therefore: a = 1, b = 1, c = -2.',
        mathExpression: '[F] = [M^1 L^1 T^{-2}] \\implies a = 1, \\, b = 1, \\, c = -2'
      },
      {
        stepNumber: 2,
        title: 'Formulate Base Ratio Products',
        detail: 'Express the conversion equation using base unit ratios:',
        mathExpression: 'n_2 = 1 \\times \\left[\\frac{1 \\text{ kg}}{1 \\text{ g}}\\right]^1 \\times \\left[\\frac{1 \\text{ m}}{1 \\text{ cm}}\\right]^1 \\times \\left[\\frac{1 \\text{ s}}{1 \\text{ s}}\\right]^{-2}'
      },
      {
        stepNumber: 3,
        title: 'Convert Units to Uniform System',
        detail: 'Express SI units in CGS equivalents: 1 kg = 10³ g, 1 m = 10² cm:',
        mathExpression: 'n_2 = 1 \\times \\left[\\frac{10^3 \\text{ g}}{1 \\text{ g}}\\right]^1 \\times \\left[\\frac{10^2 \\text{ cm}}{1 \\text{ cm}}\\right]^1 \\times [1]^{-2} = 10^3 \\times 10^2 \\times 1 = 10^5'
      }
    ],
    finalResult: {
      deduction: '1 Newton = 10⁵ Dyne (100,000 dynes).',
      deductionLatex: '1 \\text{ N} = 10^5 \\text{ dyne}'
    },
    whatItProvesAndDoesNotProve: {
      whatItProves: 'Proves the exact conversion multiplier between MKS and CGS force systems.',
      whatItDoesNotProve: 'Applies to force magnitude; does not alter physical nature.'
    },
    isCore: true
  },

  // ── Example 4 (Core Visible): Deriving Centripetal Force Power Law
  {
    id: 'ana-ex-4',
    number: 4,
    title: 'Determining Exponents in Centripetal Force: F = k · mᵃ · vᵇ · rᶜ',
    category: 'Exponent Deduction',
    difficulty: 'Medium',
    problemStatement: 'The centripetal force F acting on a body revolving in a circular orbit depends on its mass m, orbital speed v, and circular radius r. Determine the exponents a, b, and c using dimensional balance.',
    physicalAssumptions: [
      'Assume power law: F = k · mᵃ · vᵇ · rᶜ',
      'Force [F] = [M L T⁻²]',
      'Mass [m] = [M]',
      'Speed [v] = [L T⁻¹]',
      'Radius [r] = [L]'
    ],
    governingEquation: 'F = k · mᵃ · vᵇ · rᶜ',
    equationLatex: 'F = k \\cdot m^a \\cdot v^b \\cdot r^c',
    steps: [
      {
        stepNumber: 1,
        title: 'Formulate the Dimensional Equation',
        detail: 'Substitute dimensions into the power relation ([k] = 1):',
        mathExpression: '[M^1 L^1 T^{-2}] = [M]^a \\times [L T^{-1}]^b \\times [L]^c'
      },
      {
        stepNumber: 2,
        title: 'Combine Exponents on RHS',
        detail: 'Group powers of M, L, and T:',
        mathExpression: '[M^1 L^1 T^{-2}] = [M^a L^{b + c} T^{-b}]'
      },
      {
        stepNumber: 3,
        title: 'Solve Simultaneous Equations',
        detail: 'Equating powers:\nMass M: a = 1\nTime T: -b = -2 ⟹ b = 2\nLength L: b + c = 1 ⟹ 2 + c = 1 ⟹ c = 1 - 2 = -1',
        mathExpression: 'a = 1, \\quad b = 2, \\quad c = -1'
      },
      {
        stepNumber: 4,
        title: 'State the Derived Physical Relationship',
        detail: 'Substitute the exponents back into the assumed relation:',
        mathExpression: 'F = k \\cdot m^1 \\cdot v^2 \\cdot r^{-1} = k \\frac{m v^2}{r}'
      }
    ],
    finalResult: {
      deduction: 'Centripetal force is directly proportional to mass and square of speed, and inversely proportional to radius: F = k (mv²/r).',
      deductionLatex: 'F = k \\frac{m v^2}{r} \\quad (\\text{In standard physics, } k = 1)'
    },
    whatItProvesAndDoesNotProve: {
      whatItProves: 'Proves the exact quadratic speed dependence (v²) and inverse radius dependence (1/r).',
      whatItDoesNotProve: 'Cannot determine that k = 1. The factor k = 1 requires kinematic acceleration analysis (a_c = v²/r).'
    },
    isCore: true
  },

  // ── Example 5 (Expandable): Energy-Pressure Dimensional Relationship
  {
    id: 'ana-ex-5',
    number: 5,
    title: 'Connecting Energy Density and Pressure via Bernoulli Dimensional Analysis',
    category: 'Equation Check',
    difficulty: 'Medium',
    problemStatement: 'In fluid dynamics, Bernoulli\'s equation relates pressure P, kinetic energy per unit volume ½ρv², and potential energy per unit volume ρgh. Verify that all three terms have identical dimensions.',
    physicalAssumptions: [
      'Pressure [P] = [M L⁻¹ T⁻²]',
      'Density [ρ] = [M L⁻³], Speed [v] = [L T⁻¹]',
      'g = [L T⁻²], height [h] = [L]'
    ],
    governingEquation: 'P + ½ρv² + ρgh = constant',
    equationLatex: 'P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate Dimension of Pressure P',
        detail: '[P] = [F/A] = [M L T⁻²] / [L²] = [M L⁻¹ T⁻²].',
        mathExpression: '[P] = [M L^{-1} T^{-2}]'
      },
      {
        stepNumber: 2,
        title: 'Evaluate Kinetic Energy Density Term: ½ρv²',
        detail: '[½] = 1. Multiply density [M L⁻³] by velocity squared [L² T⁻²]:',
        mathExpression: '[\\frac{1}{2}\\rho v^2] = [M L^{-3}] \\times [L T^{-1}]^2 = [M L^{-3}][L^2 T^{-2}] = [M L^{-1} T^{-2}]'
      },
      {
        stepNumber: 3,
        title: 'Evaluate Potential Energy Density Term: ρgh',
        detail: 'Multiply density [M L⁻³] by g [L T⁻²] and height [L]:',
        mathExpression: '[\\rho g h] = [M L^{-3}] \\times [L T^{-2}] \\times [L] = [M L^{-3}][L^2 T^{-2}] = [M L^{-1} T^{-2}]'
      }
    ],
    finalResult: {
      deduction: 'All three terms in Bernoulli\'s equation have identical dimensions of [M L⁻¹ T⁻²] (energy density).',
      deductionLatex: '[P] = [\\frac{1}{2}\\rho v^2] = [\\rho g h] = [M L^{-1} T^{-2}]'
    },
    whatItProvesAndDoesNotProve: {
      whatItProves: 'Confirms Bernoulli\'s equation is fundamentally an energy density balance per unit volume.',
      whatItDoesNotProve: 'Does not account for viscous viscous friction dissipation (head loss).'
    },
    isCore: false
  },

  // ── Example 6 (Expandable): Capillary Rise Height Derivation
  {
    id: 'ana-ex-6',
    number: 6,
    title: 'Deriving Capillary Rise Height Dependence: h = k · Tᵃ · ρᵇ · rᶜ · gᵈ',
    category: 'Derivation',
    difficulty: 'IAT Standard',
    problemStatement: 'The height h to which a liquid rises in a capillary tube depends on surface tension T [M T⁻²], liquid density ρ [M L⁻³], tube radius r [L], and gravitational acceleration g [L T⁻²]. Deduce the formula for h.',
    physicalAssumptions: [
      'Height [h] = [L]',
      'Surface tension [T] = [M T⁻²]',
      'Density [ρ] = [M L⁻³]',
      'Radius [r] = [L]',
      'Gravity [g] = [L T⁻²]'
    ],
    governingEquation: 'h = k · Tᵃ · ρᵇ · rᶜ · gᵈ',
    equationLatex: 'h = k \\cdot T^a \\cdot \\rho^b \\cdot r^c \\cdot g^d',
    steps: [
      {
        stepNumber: 1,
        title: 'Dimensional Equation Formulation',
        detail: '[L] = [M T⁻²]ᵃ [M L⁻³]ᵇ [L]ᶜ [L T⁻²]ᵈ = [Mᵃ⁺ᵇ L⁻³ᵇ⁺ᶜ⁺ᵈ T⁻²ᵃ⁻²ᵈ].',
        mathExpression: '[M^0 L^1 T^0] = [M^{a + b} L^{-3b + c + d} T^{-2a - 2d}]'
      },
      {
        stepNumber: 2,
        title: 'Solve Mass and Time Exponents',
        detail: 'Mass: a + b = 0 ⟹ b = -a.\nTime: -2a - 2d = 0 ⟹ d = -a.',
        mathExpression: 'b = -a, \\quad d = -a'
      },
      {
        stepNumber: 3,
        title: 'Physical Grounding of Surface Tension Power',
        detail: 'Because capillary rise is driven linearly by surface tension acting along the contact circumference, a = 1. Then b = -1, d = -1. Length: -3(-1) + c + (-1) = 1 ⟹ 3 + c - 1 = 1 ⟹ c = -1.',
        mathExpression: 'a = 1, \\, b = -1, \\, c = -1, \\, d = -1 \\implies h = k \\frac{T}{\\rho r g}'
      }
    ],
    finalResult: {
      deduction: 'Capillary rise height is h = k (T / (ρ r g)) (Jurin\'s Law; exact k = 2 cos θ).',
      deductionLatex: 'h = k \\frac{T}{\\rho r g}'
    },
    whatItProvesAndDoesNotProve: {
      whatItProves: 'Proves height is inversely proportional to radius r (narrower tube climbs higher) and density.',
      whatItDoesNotProve: 'Cannot determine contact angle dependency cos θ.'
    },
    isCore: false
  },

  // ── Example 7 (Expandable): Limitation Involving Dimensionless Constant
  {
    id: 'ana-ex-7',
    number: 7,
    title: 'Case Study of Limitation 1: Why Calculus Is Required for the 2π Coefficient',
    category: 'Limitation',
    difficulty: 'Medium',
    problemStatement: 'Demonstrate mathematically why dimensional analysis can never determine the numerical factor 2π in the simple pendulum formula, and explain how experimental or analytical calculus resolves this boundary.',
    physicalAssumptions: [
      'Simple pendulum differential equation: d²θ/dt² + (g/l) sin θ = 0',
      'Small angle approximation: sin θ ≈ θ',
      'Harmonic equation: d²θ/dt² + ω²θ = 0, where ω = √(g/l)'
    ],
    governingEquation: 'T = 2π / ω = 2π √(l/g)',
    equationLatex: 'T = \\frac{2\\pi}{\\omega} = 2\\pi \\sqrt{\\frac{l}{g}}',
    steps: [
      {
        stepNumber: 1,
        title: 'Analyze Dimension of 2π',
        detail: '2π represents the radian angle of one full harmonic cycle. Since angle is arc/radius = [L]/[L] = 1, [2π] = [M⁰ L⁰ T⁰] = 1.',
        mathExpression: '[2\\pi] = [M^0 L^0 T^0] = 1'
      },
      {
        stepNumber: 2,
        title: 'Evaluate Indeterminacy in Dimensional Equating',
        detail: 'In the exponent comparison [T] = [k][l]ᵃ[g]ᵇ, the constant k can take ANY numerical value (1, 2, 2π, 100, 0.001) without altering the dimensional balance. Dimensional analysis cannot choose 2π over any other number.',
        mathExpression: '[k \\sqrt{l/g}] = [T] \\quad \\forall \\, k \\in \\mathbb{R}'
      },
      {
        stepNumber: 3,
        title: 'Analytical Resolution',
        detail: 'The factor 2π originates from solving the differential equation of simple harmonic motion, where angular frequency ω = 2π/T = √(g/l). Only dynamic integration establishes k = 2π.',
        mathExpression: '\\omega = \\sqrt{\\frac{g}{l}} \\implies T = \\frac{2\\pi}{\\omega} = 2\\pi \\sqrt{\\frac{l}{g}}'
      }
    ],
    finalResult: {
      deduction: 'Dimensional analysis yields the correct functional form √(l/g), but the exact coefficient 2π requires analytical integration of the governing differential equation.',
      deductionLatex: 'T = 2\\pi \\sqrt{\\frac{l}{g}} \\quad (2\\pi \\text{ requires calculus or experiment})'
    },
    whatItProvesAndDoesNotProve: {
      whatItProves: 'Clearly explains the fundamental boundary between dimensional scaling laws and analytical dynamical solutions.',
      whatItDoesNotProve: 'Dimensional analysis does not fail; it accurately performs scaling analysis.'
    },
    isCore: false
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 08: FINAL REVISION SUMMARY & IAT CHEAT SHEET
// ─────────────────────────────────────────────────────────────────────────────
export const ANALYSIS_REVISION_SUMMARY = {
  keyTakeaways: [
    {
      title: 'Three Primary Functions',
      content: '(1) Checking equation consistency, (2) Deducing functional power-law relationships, (3) Converting magnitudes between unit systems.'
    },
    {
      title: 'Exponent Comparison Rule',
      content: 'Assume power law Q = k Aᵃ Bᵇ Cᶜ. Substitute dimensions on both sides and equate exponents of M, L, and T to solve simultaneous linear equations.'
    },
    {
      title: 'Systematic Unit Conversion Formula',
      content: 'n₂ = n₁ [M₁/M₂]ᵃ [L₁/L₂]ᵇ [T₁/T₂]ᶜ. Remember 1 N = 10⁵ dyne, 1 J = 10⁷ erg, 1 g/cm³ = 1000 kg/m³.'
    },
    {
      title: 'The 6 Absolute Limitations',
      content: 'Cannot find dimensionless constants (2π), cannot resolve additive terms (s = ut + ½at²), fails for trig/log/exp, cannot distinguish identical dimensions, max 3 equations in mechanics, homogeneity ≠ physical truth.'
    },
    {
      title: 'Transcendental Arguments Rule',
      content: 'Arguments of sin, cos, exp, and ln MUST be dimensionless: [kx - ωt] = 1 ⟹ [k] = [L⁻¹] and [ω] = [T⁻¹].'
    }
  ],
  rapidCheatSheet: [
    { application: 'Checking Equations', methodology: '[LHS] = [RHS] for every term', example: 'v² = u² + 2as passes; v² = u² + 2a fails' },
    { application: 'Deducing Formulas', methodology: 'Equate powers of M, L, T', example: 'Simple pendulum: T = 2π √(l/g)' },
    { application: 'Unit Conversion', methodology: 'n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ', example: '1 N = 10⁵ dyn; 1 J = 10⁷ erg' },
    { application: 'Wave Constants', methodology: 'Phase arguments are dimensionless', example: 'y = A sin(kx - ωt) ⟹ [k] = [L⁻¹], [ω] = [T⁻¹]' },
    { application: 'Electric Time Constants', methodology: 'Resonance and decay dimensions', example: '[RC] = [T], [L/R] = [T], [√(LC)] = [T]' }
  ]
};
