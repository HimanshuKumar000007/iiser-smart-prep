// ─────────────────────────────────────────────────────────────────────────────
// CONCEPT 4: DIMENSIONS OF PHYSICAL QUANTITIES — DATA REPOSITORY
// High-Yield Master Read Data for IISER IAT / JEE Advanced Preparation
// ─────────────────────────────────────────────────────────────────────────────

export interface BaseDimension {
  id: string;
  quantity: string;
  siUnit: string;
  unitSymbol: string;
  dimensionSymbol: string;
  latexSymbol: string;
  explanation: string;
  commonTrapNote: string;
}

export interface DerivedDimensionItem {
  id: string;
  quantity: string;
  definingFormula: string;
  definingFormulaLatex: string;
  derivationSteps: string;
  dimensionalFormula: string;
  dimensionalLatex: string;
  siUnit: string;
  physicalSignificance: string;
}

export interface DimensionlessItem {
  id: string;
  quantity: string;
  definingRatio: string;
  ratioLatex: string;
  dimensionalExpression: string;
  siUnit: string;
  hasUnit: boolean;
  notes: string;
}

export interface IdenticalDimensionPair {
  id: string;
  dimensionalFormula: string;
  dimensionalLatex: string;
  quantities: string[];
  physicalDistinction: string;
  scalarVectorNature: string;
  examTrapNote: string;
}

export interface DimensionSolvedExample {
  id: string;
  number: number;
  title: string;
  category: 'Fundamental' | 'Mechanical' | 'Thermodynamic' | 'Energy';
  difficulty: 'Easy' | 'Medium' | 'IAT Standard';
  problemStatement: string;
  givenData: { label: string; value: string; dimension: string }[];
  governingFormula: string;
  formulaLatex: string;
  steps: {
    stepNumber: number;
    title: string;
    detail: string;
    mathExpression?: string;
  }[];
  finalAnswer: {
    dimensionalFormula: string;
    dimensionalLatex: string;
    siUnit: string;
  };
  examTrapInsight: string;
  isCore: boolean; // 4 core (visible), 2 expandable
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 02: THE 7 FUNDAMENTAL BASE DIMENSIONS
// ─────────────────────────────────────────────────────────────────────────────
export const SEVEN_BASE_DIMENSIONS: BaseDimension[] = [
  {
    id: 'length',
    quantity: 'Length',
    siUnit: 'metre',
    unitSymbol: 'm',
    dimensionSymbol: 'L',
    latexSymbol: '[L]',
    explanation: 'One-dimensional spatial extension, distance, displacement, wavelength, radius, or perimeter.',
    commonTrapNote: 'Do not confuse dimensional symbol [L] with inductance L or angular momentum L.'
  },
  {
    id: 'mass',
    quantity: 'Mass',
    siUnit: 'kilogram',
    unitSymbol: 'kg',
    dimensionSymbol: 'M',
    latexSymbol: '[M]',
    explanation: 'Measure of inertia and gravitational coupling of matter.',
    commonTrapNote: 'Do not confuse dimensional symbol [M] with the unit symbol for metre (m) or mega (M).'
  },
  {
    id: 'time',
    quantity: 'Time',
    siUnit: 'second',
    unitSymbol: 's',
    dimensionSymbol: 'T',
    latexSymbol: '[T]',
    explanation: 'Progression and duration of physical events, period of oscillation, or decay lifetime.',
    commonTrapNote: 'Do not confuse dimensional symbol [T] with thermodynamic temperature or tesla (T).'
  },
  {
    id: 'current',
    quantity: 'Electric Current',
    siUnit: 'ampere',
    unitSymbol: 'A',
    dimensionSymbol: 'I',
    latexSymbol: '[I]',
    explanation: 'Fundamental electrical base quantity representing the net flow rate of electric charge (I = dq/dt).',
    commonTrapNote: 'Strictly by ISO 80000-1 and BIPM standards, the dimension symbol is [I]. Note that some Indian examination papers colloquially write [A] (using the SI unit symbol), but [I] is the standard dimensional designation.'
  },
  {
    id: 'temperature',
    quantity: 'Thermodynamic Temperature',
    siUnit: 'kelvin',
    unitSymbol: 'K',
    dimensionSymbol: 'Θ',
    latexSymbol: '[\\Theta]',
    explanation: 'Fundamental macroscopic thermodynamic state variable that determines the direction of spontaneous thermal energy flow between systems in thermal contact (Zeroth Law of Thermodynamics). (Note: equating temperature to mean kinetic energy E_k = 3/2 k_B T is valid only for ideal gases, not as a general universal definition).',
    commonTrapNote: 'Standard dimension symbol is Greek capital Theta [Θ]. Never write a degree symbol (°K). Unit symbol is K; dimensional symbol is Θ.'
  },
  {
    id: 'amount',
    quantity: 'Amount of Substance',
    siUnit: 'mole',
    unitSymbol: 'mol',
    dimensionSymbol: 'N',
    latexSymbol: '[N]',
    explanation: 'Count of specified elementary entities (atoms, molecules, ions, electrons) proportional to the Avogadro constant N_A = 6.02214076 × 10²³ mol⁻¹.',
    commonTrapNote: 'Standard dimension symbol is [N] (unit is mol). Distinct from mass [M]; represents entity population, not inertial mass.'
  },
  {
    id: 'luminous',
    quantity: 'Luminous Intensity',
    siUnit: 'candela',
    unitSymbol: 'cd',
    dimensionSymbol: 'J',
    latexSymbol: '[J]',
    explanation: 'Photometric wavelength-weighted radiant power emitted per unit solid angle based on human visual sensitivity (CIE luminous efficiency function V(λ)).',
    commonTrapNote: 'CRITICAL TRAP: [J] is the formal dimensional symbol for luminous intensity; do NOT confuse it with the unit joule (J), which measures energy [M L² T⁻²]!'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 03: KEY DERIVED DIMENSIONS (MECHANICS FOCUS)
// ─────────────────────────────────────────────────────────────────────────────
export const DERIVED_DIMENSIONS_TABLE: DerivedDimensionItem[] = [
  {
    id: 'area',
    quantity: 'Area',
    definingFormula: 'length × breadth',
    definingFormulaLatex: 'A = l \\cdot b',
    derivationSteps: '[L] × [L] = [L²]',
    dimensionalFormula: '[M⁰ L² T⁰]',
    dimensionalLatex: '[M^0 L^2 T^0]',
    siUnit: 'm²',
    physicalSignificance: 'Two-dimensional spatial surface extent.'
  },
  {
    id: 'volume',
    quantity: 'Volume',
    definingFormula: 'length × breadth × height',
    definingFormulaLatex: 'V = l \\cdot b \\cdot h',
    derivationSteps: '[L] × [L] × [L] = [L³]',
    dimensionalFormula: '[M⁰ L³ T⁰]',
    dimensionalLatex: '[M^0 L^3 T^0]',
    siUnit: 'm³',
    physicalSignificance: 'Three-dimensional spatial capacity.'
  },
  {
    id: 'speed',
    quantity: 'Speed, Velocity',
    definingFormula: 'distance / time',
    definingFormulaLatex: 'v = \\frac{s}{t}',
    derivationSteps: '[L] / [T] = [L T⁻¹]',
    dimensionalFormula: '[M⁰ L T⁻¹]',
    dimensionalLatex: '[M^0 L T^{-1}]',
    siUnit: 'm/s',
    physicalSignificance: 'Time rate of displacement change.'
  },
  {
    id: 'acceleration',
    quantity: 'Acceleration',
    definingFormula: 'velocity change / time',
    definingFormulaLatex: 'a = \\frac{\\Delta v}{\\Delta t}',
    derivationSteps: '[L T⁻¹] / [T] = [L T⁻²]',
    dimensionalFormula: '[M⁰ L T⁻²]',
    dimensionalLatex: '[M^0 L T^{-2}]',
    siUnit: 'm/s²',
    physicalSignificance: 'Time rate of velocity change.'
  },
  {
    id: 'force',
    quantity: 'Force, Weight',
    definingFormula: 'mass × acceleration',
    definingFormulaLatex: 'F = m \\cdot a',
    derivationSteps: '[M] × [L T⁻²] = [M L T⁻²]',
    dimensionalFormula: '[M L T⁻²]',
    dimensionalLatex: '[M L T^{-2}]',
    siUnit: 'N (newton)',
    physicalSignificance: 'Primary mechanical interaction capable of accelerating mass.'
  },
  {
    id: 'pressure',
    quantity: 'Pressure, Stress',
    definingFormula: 'force / area',
    definingFormulaLatex: 'P = \\frac{F}{A}',
    derivationSteps: '[M L T⁻²] / [L²] = [M L⁻¹ T⁻²]',
    dimensionalFormula: '[M L⁻¹ T⁻²]',
    dimensionalLatex: '[M L^{-1} T^{-2}]',
    siUnit: 'Pa (pascal)',
    physicalSignificance: 'Normal force distributed per unit perpendicular area.'
  },
  {
    id: 'energy',
    quantity: 'Energy, Work, Heat',
    definingFormula: 'force × displacement',
    definingFormulaLatex: 'W = F \\cdot d',
    derivationSteps: '[M L T⁻²] × [L] = [M L² T⁻²]',
    dimensionalFormula: '[M L² T⁻²]',
    dimensionalLatex: '[M L^2 T^{-2}]',
    siUnit: 'J (joule)',
    physicalSignificance: 'Capacity to do mechanical work or transfer thermal energy.'
  },
  {
    id: 'power',
    quantity: 'Power',
    definingFormula: 'work / time',
    definingFormulaLatex: 'P = \\frac{W}{t}',
    derivationSteps: '[M L² T⁻²] / [T] = [M L² T⁻³]',
    dimensionalFormula: '[M L² T⁻³]',
    dimensionalLatex: '[M L^2 T^{-3}]',
    siUnit: 'W (watt)',
    physicalSignificance: 'Time rate of energy conversion.'
  },
  {
    id: 'density',
    quantity: 'Density (Mass Density)',
    definingFormula: 'mass / volume',
    definingFormulaLatex: '\\rho = \\frac{m}{V}',
    derivationSteps: '[M] / [L³] = [M L⁻³]',
    dimensionalFormula: '[M L⁻³ T⁰]',
    dimensionalLatex: '[M L^{-3} T^0]',
    siUnit: 'kg/m³',
    physicalSignificance: 'Mass compactness per unit volume.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 05: DIMENSIONLESS PHYSICAL QUANTITIES
// ─────────────────────────────────────────────────────────────────────────────
export const DIMENSIONLESS_QUANTITIES_TABLE: DimensionlessItem[] = [
  {
    id: 'refractive-index',
    quantity: 'Refractive Index (n)',
    definingRatio: 'speed of light in vacuum / speed in medium',
    ratioLatex: 'n = \\frac{c}{v}',
    dimensionalExpression: '[L T^{-1}] / [L T^{-1}] = [M^0 L^0 T^0] = 1',
    siUnit: 'None (pure number)',
    hasUnit: false,
    notes: 'Optical deceleration factor; exactly dimensionless and unitless.'
  },
  {
    id: 'friction',
    quantity: 'Coefficient of Friction (μ)',
    definingRatio: 'frictional force / normal force',
    ratioLatex: '\\mu = \\frac{f_s}{N}',
    dimensionalExpression: '[M L T^{-2}] / [M L T^{-2}] = [M^0 L^0 T^0] = 1',
    siUnit: 'None (pure number)',
    hasUnit: false,
    notes: 'Interface property; ratio of two collinear forces.'
  },
  {
    id: 'relative-density',
    quantity: 'Relative Density / Specific Gravity',
    definingRatio: 'substance density / water density at 4 °C',
    ratioLatex: '\\text{RD} = \\frac{\\rho_{\\text{substance}}}{\\rho_{\\text{water}}}',
    dimensionalExpression: '[M L^{-3}] / [M L^{-3}] = [M^0 L^0 T^0] = 1',
    siUnit: 'None (pure number)',
    hasUnit: false,
    notes: 'Ratio of identical density units; numerical value identical in all coherent systems.'
  },
  {
    id: 'strain',
    quantity: 'Strain (Linear, Volumetric, Shear)',
    definingRatio: 'change in dimension / original dimension',
    ratioLatex: '\\varepsilon = \\frac{\\Delta L}{L}',
    dimensionalExpression: '[L] / [L] = [M^0 L^0 T^0] = 1',
    siUnit: 'None (fraction or percentage)',
    hasUnit: false,
    notes: 'Deformation ratio; zero physical dimension.'
  },
  {
    id: 'plane-angle',
    quantity: 'Plane Angle (θ)',
    definingRatio: 'arc length / radius',
    ratioLatex: '\\theta = \\frac{s}{r}',
    dimensionalExpression: '[L] / [L] = [M^0 L^0 T^0] = 1',
    siUnit: 'radian (rad)',
    hasUnit: true,
    notes: 'CRITICAL TRAP: Possesses a named SI unit (rad) despite having ZERO physical dimensions!'
  },
  {
    id: 'solid-angle',
    quantity: 'Solid Angle (Ω)',
    definingRatio: 'spherical intercept area / (radius)²',
    ratioLatex: '\\Omega = \\frac{A}{r^2}',
    dimensionalExpression: '[L^2] / [L^2] = [M^0 L^0 T^0] = 1',
    siUnit: 'steradian (sr)',
    hasUnit: true,
    notes: 'Possesses named unit (sr) despite having [M⁰ L⁰ T⁰]. Full sphere subtends 4π sr.'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 06: SAME DIMENSIONS ≠ SAME PHYSICS
// ─────────────────────────────────────────────────────────────────────────────
export const IDENTICAL_DIMENSIONS_PAIRS: IdenticalDimensionPair[] = [
  {
    id: 'work-torque',
    dimensionalFormula: '[M L² T⁻²]',
    dimensionalLatex: '[M L^2 T^{-2}]',
    quantities: ['Work / Energy', 'Torque / Moment of Force'],
    physicalDistinction: 'Work is a scalar dot product (W = F · d = Fd cos θ) transferring energy. Torque is a vector cross product (τ = r × F = rF sin θ) representing rotational tendency.',
    scalarVectorNature: 'Work: Scalar | Torque: Axial Vector',
    examTrapNote: 'Never equate torque and work physically! Even though both have unit N·m, Work is measured in Joules (J), whereas Torque is NEVER written in Joules.'
  },
  {
    id: 'pressure-energy-density',
    dimensionalFormula: '[M L⁻¹ T⁻²]',
    dimensionalLatex: '[M L^{-1} T^{-2}]',
    quantities: ['Pressure / Stress / Moduli of Elasticity', 'Energy Density (u = Energy / Volume)'],
    physicalDistinction: 'Pressure is perpendicular force per unit area. Energy density is the amount of stored potential/electromagnetic energy packed per unit volume.',
    scalarVectorNature: 'Pressure: Isotropic Scalar | Energy Density: Scalar',
    examTrapNote: 'Energy density = [M L² T⁻²] / [L³] = [M L⁻¹ T⁻²]. Dimensional equivalence explains Bernoulli equation terms (P + ½ρv² + ρgh = constant).'
  },
  {
    id: 'impulse-momentum',
    dimensionalFormula: '[M L T⁻¹]',
    dimensionalLatex: '[M L T^{-1}]',
    quantities: ['Linear Momentum (p = mv)', 'Impulse of Force (J = F · Δt)'],
    physicalDistinction: 'Momentum is instantaneous state of motion. Impulse is time-integrated effect of a net force causing momentum change (J = Δp).',
    scalarVectorNature: 'Both are Polar Vectors',
    examTrapNote: 'By the Impulse-Momentum Theorem, Impulse directly equals Δp. Same dimension and same physical capability to cancel each other.'
  },
  {
    id: 'frequency-angular-velocity',
    dimensionalFormula: '[M⁰ L⁰ T⁻¹]',
    dimensionalLatex: '[M^0 L^0 T^{-1}]',
    quantities: ['Frequency (f)', 'Angular Velocity (ω)', 'Decay Constant (λ)', 'Velocity Gradient (dv/dx)'],
    physicalDistinction: 'Frequency is repetitive cycles per second (Hz). Angular velocity is rotation rate (rad/s). Velocity gradient is spatial shear rate (m/s per m).',
    scalarVectorNature: 'f: Scalar | ω: Axial Vector | dv/dx: Tensor component',
    examTrapNote: 'Radian is dimensionless [1], so rad/s has dimension [T⁻¹]. Frequency in Hz is also [T⁻¹].'
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 07: FULLY SOLVED TEACHING EXAMPLES (4 CORE + 2 EXPANDABLE)
// ─────────────────────────────────────────────────────────────────────────────
export const DIMENSIONS_SOLVED_EXAMPLES: DimensionSolvedExample[] = [
  // ── Example 1 (Core Visible): Speed
  {
    id: 'dim-ex-1',
    number: 1,
    title: 'Deducing the Dimensions of Speed and Velocity',
    category: 'Fundamental',
    difficulty: 'Easy',
    problemStatement: 'Using the defining kinematic relation between distance and time, find the dimensional formula of speed. Explain why changing the unit from m/s to km/h leaves the dimensional formula unchanged.',
    givenData: [
      { label: 'Distance (s)', value: 'Spatial length', dimension: '[L]' },
      { label: 'Time interval (t)', value: 'Duration', dimension: '[T]' }
    ],
    governingFormula: 'Speed = Distance / Time',
    formulaLatex: 'v = \\frac{s}{t}',
    steps: [
      {
        stepNumber: 1,
        title: 'State the Governing Physical Definition',
        detail: 'Speed is defined as distance traversed per unit time. Distance is fundamentally a length [L], and time is fundamentally [T].',
        mathExpression: '[v] = \\frac{[s]}{[t]}'
      },
      {
        stepNumber: 2,
        title: 'Substitute Fundamental Base Dimensions',
        detail: 'Replace [s] with [L] and [t] with [T]:',
        mathExpression: '[v] = \\frac{[L]}{[T]} = [L][T]^{-1}'
      },
      {
        stepNumber: 3,
        title: 'Include Mass with Zero Exponent',
        detail: 'Because speed does not depend on mass, the exponent of mass is 0:',
        mathExpression: '[v] = [M^0 L^1 T^{-1}] = [M^0 L T^{-1}]'
      },
      {
        stepNumber: 4,
        title: 'Analyze Unit Transformation Invariance',
        detail: 'Whether measured in m/s, km/h, cm/s, or miles per hour, speed always represents (Length)¹ / (Time)¹. The numerical value changes (1 m/s = 3.6 km/h), but the physical nature [LT⁻¹] is absolute and invariant.',
        mathExpression: '[1 \\text{ m/s}] = [1 \\text{ km/h}] = [L T^{-1}]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M⁰ L T⁻¹]',
      dimensionalLatex: '[M^0 L T^{-1}]',
      siUnit: 'm/s'
    },
    examTrapInsight: 'Dimensions describe physical nature, while units describe chosen scale. Never change a dimensional formula when converting units.',
    isCore: true
  },

  // ── Example 2 (Core Visible): Acceleration
  {
    id: 'dim-ex-2',
    number: 2,
    title: 'Dimensions of Linear and Gravitational Acceleration',
    category: 'Mechanical',
    difficulty: 'Easy',
    problemStatement: 'Deduce the dimensional formula of linear acceleration from first principles. Does the acceleration due to gravity (g = 9.8 m/s²) have the identical dimensional formula?',
    givenData: [
      { label: 'Velocity change (Δv)', value: 'Rate of displacement', dimension: '[L T⁻¹]' },
      { label: 'Time interval (Δt)', value: 'Elapsed time', dimension: '[T]' }
    ],
    governingFormula: 'Acceleration = Velocity change / Time',
    formulaLatex: 'a = \\frac{\\Delta v}{\\Delta t}',
    steps: [
      {
        stepNumber: 1,
        title: 'Substitute Dimensions of Velocity and Time',
        detail: 'Velocity change has identical dimensions to velocity itself: [Δv] = [v] = [L T⁻¹].',
        mathExpression: '[a] = \\frac{[\\Delta v]}{[\\Delta t]} = \\frac{[L T^{-1}]}{[T]}'
      },
      {
        stepNumber: 2,
        title: 'Apply Exponent Laws in Division',
        detail: 'Moving [T] to the numerator decrements the time exponent by 1: T⁻¹ · T⁻¹ = T⁻².',
        mathExpression: '[a] = [L] [T^{-1}] [T^{-1}] = [L T^{-2}]'
      },
      {
        stepNumber: 3,
        title: 'Compare with Gravitational Acceleration g',
        detail: 'Gravitational acceleration g is simply the gravitational force per unit mass (g = F_g / m). In free fall, g accelerates all masses at 9.8 m/s².',
        mathExpression: '[g] = [a] = [M^0 L T^{-2}]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M⁰ L T⁻²]',
      dimensionalLatex: '[M^0 L T^{-2}]',
      siUnit: 'm/s²'
    },
    examTrapInsight: 'Centripetal acceleration (v²/r), tangential acceleration (rα), and gravitational acceleration (g) all share the identical dimensional formula [M⁰ L T⁻²].',
    isCore: true
  },

  // ── Example 3 (Core Visible): Force
  {
    id: 'dim-ex-3',
    number: 3,
    title: 'Dimensions of Force via Newton\'s Second Law',
    category: 'Mechanical',
    difficulty: 'Easy',
    problemStatement: 'Using Newton\'s second law of motion (F = ma), derive the dimensional formula of force. Express the SI derived unit of force (the newton) in fundamental SI base units.',
    givenData: [
      { label: 'Mass (m)', value: 'Inertial mass', dimension: '[M]' },
      { label: 'Acceleration (a)', value: 'Rate of velocity change', dimension: '[L T⁻²]' }
    ],
    governingFormula: 'Force = Mass × Acceleration',
    formulaLatex: 'F = m \\cdot a',
    steps: [
      {
        stepNumber: 1,
        title: 'Multiply Constituent Base Dimensions',
        detail: 'Mass has dimension [M], and acceleration has dimension [L T⁻²].',
        mathExpression: '[F] = [m] \\times [a] = [M] \\times [L T^{-2}]'
      },
      {
        stepNumber: 2,
        title: 'Synthesize the Dimensional Product',
        detail: 'Combining terms yields the fundamental triad of mechanics:',
        mathExpression: '[F] = [M L T^{-2}]'
      },
      {
        stepNumber: 3,
        title: 'Translate into Fundamental Base Units',
        detail: 'Replace each dimension with its corresponding SI base unit: [M] → kg, [L] → m, [T⁻²] → s⁻².',
        mathExpression: '1 \\text{ N} = 1 \\text{ kg} \\cdot \\text{m} \\cdot \\text{s}^{-2}'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M L T⁻²]',
      dimensionalLatex: '[M L T^{-2}]',
      siUnit: 'N = kg·m·s⁻²'
    },
    examTrapInsight: 'Tension in a string, normal reaction, buoyant force, friction, electrostatic force, and gravitational weight all share [M L T⁻²]. They are all forces in nature.',
    isCore: true
  },

  // ── Example 4 (Core Visible): Pressure
  {
    id: 'dim-ex-4',
    number: 4,
    title: 'Dimensions of Pressure and Stress',
    category: 'Mechanical',
    difficulty: 'Medium',
    problemStatement: 'Derive the dimensional formula of pressure from its physical definition. Show that stress and Young\'s modulus of elasticity have the identical dimensional formula.',
    givenData: [
      { label: 'Force (F)', value: 'Normal perpendicular force', dimension: '[M L T⁻²]' },
      { label: 'Area (A)', value: 'Surface area', dimension: '[L²]' }
    ],
    governingFormula: 'Pressure = Normal Force / Area',
    formulaLatex: 'P = \\frac{F}{A}',
    steps: [
      {
        stepNumber: 1,
        title: 'Substitute Dimensions of Force and Area',
        detail: 'Force is [M L T⁻²] and area is [L²]:',
        mathExpression: '[P] = \\frac{[F]}{[A]} = \\frac{[M L T^{-2}]}{[L^2]}'
      },
      {
        stepNumber: 2,
        title: 'Simplify Powers of Length',
        detail: 'Divide [L]¹ by [L]² using index laws: 1 - 2 = -1.',
        mathExpression: '[P] = [M] [L^{1 - 2}] [T^{-2}] = [M L^{-1} T^{-2}]'
      },
      {
        stepNumber: 3,
        title: 'Correlate with Stress and Elastic Modulus',
        detail: 'Stress is internal restoring force per unit area: [Stress] = [F/A] = [M L⁻¹ T⁻²]. Young\'s modulus Y = Stress / Strain. Since strain is dimensionless [1], [Y] = [Stress] = [M L⁻¹ T⁻²].',
        mathExpression: '[Y] = \\frac{[\\text{Stress}]}{[\\text{Strain}]} = \\frac{[M L^{-1} T^{-2}]}{[1]} = [M L^{-1} T^{-2}]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M L⁻¹ T⁻²]',
      dimensionalLatex: '[M L^{-1} T^{-2}]',
      siUnit: 'Pa = N/m² = kg·m⁻¹·s⁻²'
    },
    examTrapInsight: 'Young\'s modulus, Bulk modulus, Shear modulus, Stress, Pressure, and Energy density all share [M L⁻¹ T⁻²].',
    isCore: true
  },

  // ── Example 5 (Expandable): Density
  {
    id: 'dim-ex-5',
    number: 5,
    title: 'Dimensions of Density and Relative Density Comparison',
    category: 'Thermodynamic',
    difficulty: 'Medium',
    problemStatement: 'Find the dimensional formula of mass density. Contrast it with relative density to illustrate the difference between dimensional and dimensionless quantities.',
    givenData: [
      { label: 'Mass (m)', value: 'Sample mass', dimension: '[M]' },
      { label: 'Volume (V)', value: 'Spatial capacity', dimension: '[L³]' }
    ],
    governingFormula: 'Density = Mass / Volume',
    formulaLatex: '\\rho = \\frac{m}{V}',
    steps: [
      {
        stepNumber: 1,
        title: 'Substitute Dimensions of Mass and Volume',
        detail: 'Mass is [M] and volume is [L³]:',
        mathExpression: '[\\rho] = \\frac{[m]}{[V]} = \\frac{[M]}{[L^3]} = [M L^{-3} T^0]'
      },
      {
        stepNumber: 2,
        title: 'Evaluate Relative Density Ratio',
        detail: 'Relative density is the ratio of substance density to the density of pure water:',
        mathExpression: '[\\text{RD}] = \\frac{[\\rho_{\\text{substance}}]}{[\\rho_{\\text{water}}]} = \\frac{[M L^{-3}]}{[M L^{-3}]} = [M^0 L^0 T^0] = 1'
      }
    ],
    finalAnswer: {
      dimensionalFormula: 'Density: [M L⁻³ T⁰] | Relative Density: [M⁰ L⁰ T⁰] (Dimensionless)',
      dimensionalLatex: '[M L^{-3} T^0] \\quad \\text{vs} \\quad [M^0 L^0 T^0]',
      siUnit: 'kg/m³ (Density) | Unitless (Relative Density)'
    },
    examTrapInsight: 'Density has dimensions [M L⁻³], but Relative Density is dimensionless [1]. Never report units for relative density.',
    isCore: false
  },

  // ── Example 6 (Expandable): Power
  {
    id: 'dim-ex-6',
    number: 6,
    title: 'Dimensions of Power across Mechanical and Electrical Formulations',
    category: 'Energy',
    difficulty: 'IAT Standard',
    problemStatement: 'Derive the dimensional formula of power from mechanical work. Then verify that electrical power (P = VI) yields the identical dimensional formula.',
    givenData: [
      { label: 'Work (W)', value: 'Energy expended', dimension: '[M L² T⁻²]' },
      { label: 'Time (t)', value: 'Duration', dimension: '[T]' }
    ],
    governingFormula: 'Power = Work / Time = Voltage × Current',
    formulaLatex: 'P = \\frac{W}{t} = V \\cdot I',
    steps: [
      {
        stepNumber: 1,
        title: 'Mechanical Derivation',
        detail: 'Divide work [M L² T⁻²] by time [T]:',
        mathExpression: '[P] = \\frac{[W]}{[t]} = \\frac{[M L^2 T^{-2}]}{[T]} = [M L^2 T^{-3}]'
      },
      {
        stepNumber: 2,
        title: 'Electrical Derivation',
        detail: 'Voltage V is work per unit charge: [V] = [W/q] = [M L² T⁻²] / [I T] = [M L² T⁻³ I⁻¹]. Multiply by current [I]:',
        mathExpression: '[P] = [V][I] = [M L^2 T^{-3} I^{-1}] \\times [I] = [M L^2 T^{-3}]'
      }
    ],
    finalAnswer: {
      dimensionalFormula: '[M L² T⁻³]',
      dimensionalLatex: '[M L^2 T^{-3}]',
      siUnit: 'W (watt) = J/s = kg·m²·s⁻³'
    },
    examTrapInsight: 'Regardless of whether power is mechanical (F·v), electrical (V·I or I²R), or thermal (dQ/dt), its physical dimension is universally [M L² T⁻³].',
    isCore: false
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 08: FINAL REVISION SUMMARY & RAPID DECISION REFERENCE
// ─────────────────────────────────────────────────────────────────────────────
export const DIMENSIONS_REVISION_SUMMARY = {
  keyTakeaways: [
    {
      title: 'Dimensions Represent Physical Nature',
      content: 'Dimensions denote the qualitative nature of a quantity (what base parameters make it up), independent of the chosen numerical scale or unit standard.'
    },
    {
      title: '7 Fundamental SI Pillars',
      content: 'Mechanics relies primarily on [M] (mass), [L] (length), and [T] (time). Electrodynamics introduces [I], thermodynamics [Θ], chemical systems [N], and photometry [J].'
    },
    {
      title: 'Exponent Math Rules',
      content: 'Dimensions obey product and quotient laws: [L] · [L] = [L²]; [L]/[T] = [LT⁻¹]. Square roots halve exponents: √[L²T⁻²] = [LT⁻¹].'
    },
    {
      title: 'Dimensionless Ratios Can Have Units',
      content: 'Ratios of identical dimensions (strain, friction, refractive index) have dimension [1]. Plane angle (rad) and solid angle (sr) possess units but are dimensionless [M⁰L⁰T⁰].'
    },
    {
      title: 'Identical Dimensions ≠ Identical Physics',
      content: 'Work (scalar) and Torque (vector) share [ML²T⁻²]. Pressure and Energy Density share [ML⁻¹T⁻²]. Dimensions cannot indicate vector direction or physical identity.'
    }
  ],
  rapidTable: [
    { quantity: 'Speed, Velocity', dimensions: '[M⁰ L T⁻¹]', siUnit: 'm/s' },
    { quantity: 'Acceleration (linear, g)', dimensions: '[M⁰ L T⁻²]', siUnit: 'm/s²' },
    { quantity: 'Force, Weight, Tension', dimensions: '[M L T⁻²]', siUnit: 'N' },
    { quantity: 'Work, Energy, Torque', dimensions: '[M L² T⁻²]', siUnit: 'J (work), N·m (torque)' },
    { quantity: 'Power', dimensions: '[M L² T⁻³]', siUnit: 'W' },
    { quantity: 'Pressure, Stress, Moduli', dimensions: '[M L⁻¹ T⁻²]', siUnit: 'Pa' },
    { quantity: 'Density', dimensions: '[M L⁻³ T⁰]', siUnit: 'kg/m³' },
    { quantity: 'Frequency, Angular Velocity', dimensions: '[M⁰ L⁰ T⁻¹]', siUnit: 'Hz, rad/s' },
    { quantity: 'Strain, Refractive Index, μ', dimensions: '[M⁰ L⁰ T⁰] = 1', siUnit: 'Unitless' },
    { quantity: 'Plane Angle (θ), Solid Angle (Ω)', dimensions: '[M⁰ L⁰ T⁰] = 1', siUnit: 'rad, sr' }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// OPTIONAL ADVANCED REFERENCE LIBRARY
// ─────────────────────────────────────────────────────────────────────────────
export const DIMENSIONS_ADVANCED_TOPICS = [
  {
    title: 'Dimensional Subtleties of Angles and Transcendental Functions',
    content: `In mathematical physics, plane angle is defined as the arc-to-radius ratio θ = s/r. Because both arc length s and radius r have dimensions of length [L], their ratio is dimensionless: [θ] = [L]/[L] = [M⁰ L⁰ T⁰] = 1.
    
This is why all arguments of transcendental functions (trigonometric sin(x), exponential e^x, and logarithmic ln(x)) MUST be strictly dimensionless. For example, in the wave equation y = A sin(kx - ωt), both kx and ωt must be dimensionless, which immediately yields [k] = [L⁻¹] (wave number) and [ω] = [T⁻¹] (angular frequency).`
  },
  {
    title: 'Electromagnetic Base Dimensions [I] vs [A]',
    content: `Historically in Gaussian CGS units, electric charge was defined mechanically via Coulomb's law without an independent base dimension. Modern SI (effective 1960 and updated 2019) resolved these dimensional ambiguities by defining Electric Current as an independent base quantity.
    
In modern competitive exams, both [I] and [A] are standard. Charge is [q] = [I T] = [A s]. Resistance is [R] = [M L² T⁻³ I⁻²], Capacitance is [C] = [M⁻¹ L⁻² T⁴ I²], and Magnetic Flux is [Φ] = [M L² T⁻² I⁻¹].`
  }
];
