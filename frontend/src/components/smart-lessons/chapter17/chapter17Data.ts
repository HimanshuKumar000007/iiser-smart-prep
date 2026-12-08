export interface ConceptMeta {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  learningOutcomes: string[];
}

export interface FormulaParameter {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  category: string;
  condition: string;
  description: string;
  parameters: FormulaParameter[];
}

export interface PracticeQuestion {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'IISER IAT Level';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const CHAPTER_META = {
  id: 'phy_current_elec',
  chapterNumber: 17,
  title: 'Current Electricity',
  tagline:
    'Comprehensive mathematical foundations of electric current, electron drift mechanics, microscopic Ohm’s law, temperature coefficients, Joule heating, cell EMF and internal resistance, Kirchhoff’s loop analysis, and Wheatstone bridge networks for IISER IAT 2027.',
  totalModules: 12,
  durationMinutes: 210,
  weightage: 'Very High' as const,
  pyqFrequency: 0.88
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'electric-current',
    title: 'Electric Current: Foundations & Physical Meaning',
    subtitle: 'Charge flow rate I = dq/dt, scalar nature, conventional vs electron flow, and current density vector J',
    durationMinutes: 18,
    learningOutcomes: [
      'Define electric current as the instantaneous rate of charge transport I = dq/dt',
      'Distinguish conventional current direction from microscopic electron drift',
      'Explain why current is a scalar quantity despite having an assigned directional sense',
      'Formulate vector current density J = I/A and understand surface integral continuity'
    ]
  },
  {
    id: 'currents-in-conductors',
    title: 'Electric Currents in Conductors',
    subtitle: 'Free electron Fermi gas, random thermal motion, collision scattering, and electrical signal propagation speed',
    durationMinutes: 16,
    learningOutcomes: [
      'Contrast random thermal velocity (~10⁵ m/s) with directional drift velocity (~10⁻⁴ m/s)',
      'Explain why zero net current exists in isolated conductors in thermal equilibrium',
      'Describe the role of internal electric fields established during steady current flow',
      'Understand why light illuminates instantaneously despite sluggish electron drift'
    ]
  },
  {
    id: 'ohms-law',
    title: 'Ohm’s Law & V–I Characteristics',
    subtitle: 'Macroscopic V = IR, microscopic J = σE, Ohmic vs non-Ohmic regimes, and conductance',
    durationMinutes: 18,
    learningOutcomes: [
      'State Ohm’s law and specify the strict requirement of constant physical conditions (especially temperature)',
      'Interpret V–I and I–V graph slopes as resistance and conductance respectively',
      'Derive the microscopic vector formulation of Ohm’s law J = σE and E = ρJ',
      'Define conductance G = 1/R and its SI unit Siemens (S)'
    ]
  },
  {
    id: 'drift-velocity-resistivity',
    title: 'Drift of Electrons & Origin of Resistivity',
    subtitle: 'Rigorous derivation of vd = eEτ/m, current relation I = neAvd, conductivity σ = ne²τ/m, and mobility μ',
    durationMinutes: 24,
    learningOutcomes: [
      'Derive electron acceleration between lattice collisions and define relaxation time τ',
      'Formulate the fundamental current relation I = n e A vd step-by-step',
      'Derive microscopic electrical conductivity σ = ne²τ/m and resistivity ρ = m/(ne²τ)',
      'Define electron mobility μ = vd/E and explain its physical significance'
    ]
  },
  {
    id: 'limitations-ohms-law',
    title: 'Limitations of Ohm’s Law & Non-Ohmic Devices',
    subtitle: 'Dynamic resistance, semiconductor p-n junctions, filament heating, and thermistor characteristics',
    durationMinutes: 16,
    learningOutcomes: [
      'Identify physical mechanisms that cause deviations from linear Ohmic behavior',
      'Distinguish static resistance R_static = V/I from differential dynamic resistance r_dyn = dV/dI',
      'Analyze non-linear V–I characteristics of tungsten filaments and semiconductor diodes',
      'Explain negative differential resistance and thermistor temperature responses'
    ]
  },
  {
    id: 'resistivity-materials',
    title: 'Resistivity of Various Materials',
    subtitle: 'Geometric resistance R = ρL/A, classification of conductors, semiconductors, insulators, and nichrome wiring',
    durationMinutes: 16,
    learningOutcomes: [
      'Differentiate intrinsic material resistivity ρ from extrinsic geometric resistance R',
      'Derive the geometric scaling law R = ρL/A = 4ρL/(πd²)',
      'Compare orders of magnitude of resistivity across conductors, semiconductors, and insulators',
      'Explain material selection criteria for transmission lines (copper, aluminium) and heating elements (nichrome)'
    ]
  },
  {
    id: 'temperature-dependence',
    title: 'Temperature Dependence of Resistivity',
    subtitle: 'Temperature coefficient α, lattice phonons, semiconductor band activation, and superconductivity',
    durationMinutes: 18,
    learningOutcomes: [
      'Formulate the linear temperature approximation ρ(T) = ρ₀[1 + α(T - T₀)]',
      'Explain why metals possess positive α due to enhanced phonon collision frequency',
      'Explain why intrinsic semiconductors exhibit negative α due to exponential carrier activation n(T)',
      'Understand the near-zero temperature coefficient of manganin and constantan alloys'
    ]
  },
  {
    id: 'electrical-energy-power',
    title: 'Electrical Energy, Work & Power',
    subtitle: 'Joule’s heating law H = I²Rt, power relations P = VI = I²R = V²/R, and commercial kilowatt-hours',
    durationMinutes: 18,
    learningOutcomes: [
      'Formulate electrical work W = qV and instantaneous electrical power P = dW/dt = VI',
      'Derive Joule’s law of heating for pure resistive dissipation',
      'Distinguish series vs parallel power dissipation regimes (I²R vs V²/R)',
      'Convert commercial electrical energy units (1 kWh = 3.6 × 10⁶ J)'
    ]
  },
  {
    id: 'cells-emf-internal-resistance',
    title: 'Cells, EMF & Internal Resistance',
    subtitle: 'Non-electrostatic chemical work, open-circuit EMF, terminal voltage V = E - Ir, and maximum power transfer',
    durationMinutes: 20,
    learningOutcomes: [
      'Define Electromotive Force (EMF) as non-electrostatic energy supplied per unit charge',
      'Derive terminal voltage relationships during discharging (V = E - Ir) and charging (V = E + Ir)',
      'Formulate lost volts Ir across internal electrolyte resistance',
      'Prove the Maximum Power Transfer Theorem condition (R = r) and its practical efficiency'
    ]
  },
  {
    id: 'resistors-cells-series-parallel',
    title: 'Resistors & Cells in Series and Parallel',
    subtitle: 'Equivalent resistances, voltage/current dividers, series cell combinations, and parallel unequal EMF mixing',
    durationMinutes: 20,
    learningOutcomes: [
      'Derive equivalent resistance formulas for series (R = ∑R_i) and parallel (1/R = ∑1/R_i) networks',
      'Apply voltage divider and current divider short-cut formulas in complex circuits',
      'Determine equivalent EMF and internal resistance for series aiding and opposing cells',
      'Formulate equivalent EMF for parallel cells with unequal EMFs and internal resistances'
    ]
  },
  {
    id: 'kirchhoffs-rules',
    title: 'Kirchhoff’s Rules: Junctions, Loops & Network Analysis',
    subtitle: 'KCL charge conservation, KVL energy conservation, loop sign conventions, and systematic matrix analysis',
    durationMinutes: 24,
    learningOutcomes: [
      'State Kirchhoff’s Current Law (Junction Rule) based on electric charge conservation ∑I = 0',
      'State Kirchhoff’s Voltage Law (Loop Rule) based on electrostatic energy conservation ∑ΔV = 0',
      'Apply rigorous loop traversal sign conventions across resistive drops and battery sources',
      'Execute systematic multi-loop circuit analysis to solve simultaneous branch currents'
    ]
  },
  {
    id: 'wheatstone-bridge',
    title: 'Wheatstone Bridge & Metre Bridge',
    subtitle: 'Four-arm balanced condition P/Q = R/S, derivation via potential nodes, galvanometer null, and metre bridge',
    durationMinutes: 20,
    learningOutcomes: [
      'Construct a four-arm Wheatstone bridge network and define the galvanometer diagonal branch',
      'Derive the null deflection balance condition P/Q = R/S from Kirchhoff’s rules and nodal potentials',
      'Explain why balanced condition is independent of battery and galvanometer internal resistances',
      'Apply the metre bridge slide-wire principle to measure unknown resistances with high precision'
    ]
  }
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'current-definition',
    name: 'Electric Current Definition',
    latex: 'I = \\frac{dq}{dt} = \\lim_{\\Delta t \\to 0} \\frac{\\Delta q}{\\Delta t}',
    category: 'current',
    condition: 'General definition of charge flow rate',
    description: 'Instantaneous rate of positive charge transport across a conductor cross-section.',
    parameters: [
      { symbol: 'I', meaning: 'Electric current', unit: 'A (C/s)' },
      { symbol: 'q', meaning: 'Electric charge', unit: 'C' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ]
  },
  {
    id: 'current-density',
    name: 'Current Density Vector & Flux',
    latex: 'I = \\iint_S \\vec{J} \\cdot d\\vec{A}, \\quad J = \\frac{I}{A}',
    category: 'current',
    condition: 'Current per unit perpendicular cross-sectional area',
    description: 'Vector measure of charge flow density pointing along the local electric field.',
    parameters: [
      { symbol: 'J', meaning: 'Current density', unit: 'A/m²' },
      { symbol: 'A', meaning: 'Cross-sectional area', unit: 'm²' }
    ]
  },
  {
    id: 'ohms-law-macro',
    name: 'Ohm’s Law (Macroscopic)',
    latex: 'V = I R \\implies R = \\frac{V}{I}',
    category: 'ohms-law',
    condition: 'Conductor at constant temperature and physical dimensions',
    description: 'Linear relation between potential difference and steady current.',
    parameters: [
      { symbol: 'V', meaning: 'Potential difference', unit: 'V' },
      { symbol: 'I', meaning: 'Current', unit: 'A' },
      { symbol: 'R', meaning: 'Electrical resistance', unit: 'Ω (V/A)' }
    ]
  },
  {
    id: 'ohms-law-micro',
    name: 'Ohm’s Law (Microscopic Form)',
    latex: '\\vec{J} = \\sigma \\vec{E} = \\frac{1}{\\rho} \\vec{E}',
    category: 'ohms-law',
    condition: 'Local linear response of charge carriers to electric field',
    description: 'Vector relationship connecting current density, electrical conductivity, and field.',
    parameters: [
      { symbol: 'σ', meaning: 'Electrical conductivity', unit: 'S/m (Ω⁻¹·m⁻¹)' },
      { symbol: 'ρ', meaning: 'Resistivity', unit: 'Ω·m' },
      { symbol: 'E', meaning: 'Electric field', unit: 'V/m' }
    ]
  },
  {
    id: 'drift-velocity',
    name: 'Drift Velocity Formulation',
    latex: '\\vec{v}_d = -\\frac{e \\tau}{m} \\vec{E}, \\quad v_d = \\frac{e E \\tau}{m}',
    category: 'drift',
    condition: 'Free electrons in metallic lattice subjected to steady field E',
    description: 'Average steady directional velocity acquired by electrons between lattice collisions.',
    parameters: [
      { symbol: 'v_d', meaning: 'Drift velocity', unit: 'm/s' },
      { symbol: 'e', meaning: 'Elementary electron charge', unit: '1.602 × 10⁻¹⁹ C' },
      { symbol: 'm', meaning: 'Electron mass', unit: '9.109 × 10⁻³¹ kg' },
      { symbol: 'τ', meaning: 'Mean relaxation time', unit: 's' }
    ]
  },
  {
    id: 'current-drift-relation',
    name: 'Current–Drift Velocity Relation',
    latex: 'I = n e A v_d \\implies J = n e v_d',
    category: 'drift',
    condition: 'Uniform conductor with free electron number density n',
    description: 'Bridges macroscopic current to microscopic carrier density and drift velocity.',
    parameters: [
      { symbol: 'n', meaning: 'Number density of free electrons', unit: 'm⁻³' },
      { symbol: 'A', meaning: 'Wire cross-sectional area', unit: 'm²' }
    ]
  },
  {
    id: 'resistivity-microscopic',
    name: 'Microscopic Resistivity & Conductivity',
    latex: '\\rho = \\frac{m}{n e^2 \\tau}, \\quad \\sigma = \\frac{n e^2 \\tau}{m}',
    category: 'drift',
    condition: 'Drude classical electron gas model',
    description: 'Directly relates intrinsic material resistivity to carrier density and collision time.',
    parameters: [
      { symbol: 'ρ', meaning: 'Resistivity', unit: 'Ω·m' },
      { symbol: 'τ', meaning: 'Mean free time between collisions', unit: 's' }
    ]
  },
  {
    id: 'mobility',
    name: 'Carrier Mobility',
    latex: '\\mu = \\frac{v_d}{E} = \\frac{e \\tau}{m}',
    category: 'drift',
    condition: 'Magnitude of drift speed per unit electric field',
    description: 'Ease with which charge carriers drift through a conducting lattice.',
    parameters: [
      { symbol: 'μ', meaning: 'Electron mobility', unit: 'm²/(V·s)' }
    ]
  },
  {
    id: 'geometric-resistance',
    name: 'Resistance Geometric Scaling',
    latex: 'R = \\rho \\frac{L}{A} = \\frac{4 \\rho L}{\\pi d^2}',
    category: 'materials',
    condition: 'Uniform wire of length L and circular cross-section diameter d',
    description: 'Calculates electrical resistance from material resistivity and geometry.',
    parameters: [
      { symbol: 'L', meaning: 'Conductor length', unit: 'm' },
      { symbol: 'd', meaning: 'Conductor wire diameter', unit: 'm' }
    ]
  },
  {
    id: 'temp-coefficient',
    name: 'Temperature Dependence of Resistivity',
    latex: '\\rho(T) = \\rho_0 [1 + \\alpha(T - T_0)], \\quad R(T) = R_0 [1 + \\alpha(T - T_0)]',
    category: 'temperature',
    condition: 'Linear temperature approximation over moderate range ΔT',
    description: 'Calculates variation of resistivity with temperature coefficient α.',
    parameters: [
      { symbol: 'α', meaning: 'Temperature coefficient of resistance', unit: 'K⁻¹ or °C⁻¹' },
      { symbol: 'T₀', meaning: 'Reference temperature', unit: 'K or °C' }
    ]
  },
  {
    id: 'joule-heating',
    name: 'Joule’s Heating Law & Electrical Power',
    latex: 'P = V I = I^2 R = \\frac{V^2}{R}, \\quad H = I^2 R t',
    category: 'power',
    condition: 'Pure resistive dissipation with constant current I',
    description: 'Thermal heat dissipated per second due to electron-lattice collisions.',
    parameters: [
      { symbol: 'P', meaning: 'Electrical power', unit: 'W (J/s)' },
      { symbol: 'H', meaning: 'Joule heat produced', unit: 'J' },
      { symbol: 't', meaning: 'Time duration', unit: 's' }
    ]
  },
  {
    id: 'cell-terminal-voltage',
    name: 'Cell Terminal Potential Difference',
    latex: 'V = \\mathcal{E} - I r \\quad \\text{(discharging)}, \\quad V = \\mathcal{E} + I r \\quad \\text{(charging)}',
    category: 'cells',
    condition: 'Cell of EMF E and internal resistance r carrying current I',
    description: 'Realized voltage at cell terminals accounting for internal electrolyte drop Ir.',
    parameters: [
      { symbol: 'E', meaning: 'Electromotive force', unit: 'V' },
      { symbol: 'r', meaning: 'Internal resistance', unit: 'Ω' },
      { symbol: 'V', meaning: 'Terminal potential difference', unit: 'V' }
    ]
  },
  {
    id: 'max-power-transfer',
    name: 'Maximum Power Transfer Theorem',
    latex: 'P_{\\text{load, max}} = \\frac{\\mathcal{E}^2}{4r} \\quad \\text{when } R = r',
    category: 'cells',
    condition: 'Variable external load resistance R connected to fixed battery (E, r)',
    description: 'Maximum power delivered to an external load occurs when load resistance equals internal resistance.',
    parameters: [
      { symbol: 'R', meaning: 'Load resistance', unit: 'Ω' }
    ]
  },
  {
    id: 'parallel-cells-unequal',
    name: 'Equivalent EMF of Parallel Unequal Cells',
    latex: '\\mathcal{E}_{\\text{eq}} = \\frac{\\frac{\\mathcal{E}_1}{r_1} + \\frac{\\mathcal{E}_2}{r_2}}{\\frac{1}{r_1} + \\frac{1}{r_2}}, \\quad \\frac{1}{r_{\\text{eq}}} = \\frac{1}{r_1} + \\frac{1}{r_2}',
    category: 'cells',
    condition: 'Two cells with unequal EMFs connected in parallel with matching polarities',
    description: 'Combines two parallel battery branches into a single equivalent Thevenin source.',
    parameters: [
      { symbol: 'E_eq', meaning: 'Equivalent EMF', unit: 'V' },
      { symbol: 'r_eq', meaning: 'Equivalent internal resistance', unit: 'Ω' }
    ]
  },
  {
    id: 'kirchhoff-rules',
    name: 'Kirchhoff’s Network Laws',
    latex: '\\sum I_{\\text{junction}} = 0 \\quad (\\text{KCL}), \\qquad \\sum \\Delta V_{\\text{loop}} = 0 \\quad (\\text{KVL})',
    category: 'kirchhoff',
    condition: 'Arbitrary closed electrical network in steady state',
    description: 'Direct mathematical reflections of conservation of electric charge and conservation of energy.',
    parameters: [
      { symbol: '∑I', meaning: 'Algebraic sum of junction currents', unit: 'A' },
      { symbol: '∑ΔV', meaning: 'Algebraic sum of potential differences', unit: 'V' }
    ]
  },
  {
    id: 'wheatstone-balance',
    name: 'Wheatstone Bridge Balance Condition',
    latex: '\\frac{P}{Q} = \\frac{R}{S} \\implies I_G = 0',
    category: 'wheatstone',
    condition: 'Four-arm bridge with zero current through galvanometer',
    description: 'Balanced bridge condition where opposing nodal potentials are equal.',
    parameters: [
      { symbol: 'P, Q, R, S', meaning: 'Four bridge resistance arms', unit: 'Ω' },
      { symbol: 'I_G', meaning: 'Galvanometer current', unit: 'A' }
    ]
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1',
    title: 'Drift Velocity in Stretching Wire',
    difficulty: 'IISER IAT Level',
    question: 'A uniform copper wire of length L and cross-sectional area A carries a steady current I under potential difference V. If the wire is stretched uniformly so that its length becomes 2L while connected across the same potential difference V, what happens to the drift velocity of free electrons?',
    options: [
      'Drift velocity remains unchanged',
      'Drift velocity is halved (v_d / 2)',
      'Drift velocity is doubled (2 v_d)',
      'Drift velocity becomes one-fourth (v_d / 4)'
    ],
    correctAnswer: 1,
    explanation:
      'The drift velocity depends directly on the electric field: v_d = eEτ/m = e(V/L)τ/m. Since the potential difference V is maintained constant while the wire length L is doubled to 2L, the electric field inside the conductor becomes E\' = V/(2L) = E/2. Consequently, the drift speed is halved: v_d\' = v_d / 2.'
  },
  {
    id: 'q2',
    title: 'Current Density vs Current in Non-Uniform Wire',
    difficulty: 'Medium',
    question: 'A steady current flows through a metallic wire whose cross-sectional area decreases continuously from left to right. Along the direction of current flow, which quantity remains strictly constant?',
    options: [
      'Electric field magnitude E',
      'Current density J',
      'Drift velocity v_d',
      'Total electric current I'
    ],
    correctAnswer: 3,
    explanation:
      'By conservation of electric charge under steady-state conditions, no charge accumulates along the wire. Therefore, the total current I = ∫ J · dA is identical across every cross-section. Because area A decreases, current density J = I/A must increase, electric field E = ρJ must increase, and drift velocity v_d = J/(ne) must increase.'
  },
  {
    id: 'q3',
    title: 'Maximum Power Transfer Efficiency',
    difficulty: 'Hard',
    question: 'A battery of EMF E and internal resistance r delivers electrical power to an external resistor R. When the power delivered to R is maximized, what is the electrical efficiency η of the battery?',
    options: [
      '100%',
      '75%',
      '50%',
      '25%'
    ],
    correctAnswer: 2,
    explanation:
      'Maximum power transfer occurs when R = r. At this condition, the total power generated by the chemical EMF is P_total = E · I = I²(R + r) = 2I²r. The useful power delivered to the load is P_load = I²R = I²r. The efficiency is η = P_load / P_total = I²r / (2I²r) = 1/2 = 50%. The other 50% is unavoidably dissipated as internal Joule heat inside the battery electrolyte!'
  },
  {
    id: 'q4',
    title: 'Temperature Coefficient of Wire Mixture',
    difficulty: 'IISER IAT Level',
    question: 'A resistance thermometer uses a platinum wire (resistance R₁, temperature coefficient α₁) and a carbon resistor (resistance R₂, temperature coefficient α₂ < 0) connected in series. To design a composite resistor whose resistance is independent of temperature, what must be the ratio R₁ / R₂?',
    options: [
      'R₁ / R₂ = -α₂ / α₁',
      'R₁ / R₂ = α₁ / α₂',
      'R₁ / R₂ = √(α₁ / |α₂|)',
      'R₁ / R₂ = 1'
    ],
    correctAnswer: 0,
    explanation:
      'In series, total resistance is R_eq(T) = R₁(T) + R₂(T) = R₁[1 + α₁ΔT] + R₂[1 + α₂ΔT] = (R₁ + R₂) + (R₁α₁ + R₂α₂)ΔT. For R_eq to be temperature invariant, the coefficient of ΔT must vanish identically: R₁α₁ + R₂α₂ = 0 ⇒ R₁ / R₂ = -α₂ / α₁ = |α₂| / α₁.'
  },
  {
    id: 'q5',
    title: 'Kirchhoff Nodal Analysis in Symmetrical Cube',
    difficulty: 'Hard',
    question: 'Twelve identical resistors of resistance R each form the edges of a cube. What is the equivalent resistance between two diagonally opposite body corners of the cube?',
    options: [
      '(5/6) R',
      '(3/4) R',
      '(7/12) R',
      '(1/2) R'
    ],
    correctAnswer: 0,
    explanation:
      'Let total current entering corner A be 6I. By threefold symmetry, the three branches leaving A each carry 2I. At the next set of nodes, each branch splits equally into two branches carrying I each (6 branches total). At the final three nodes before the opposite corner B, pairs of branches recombine into three branches carrying 2I each entering B. The total potential drop along any path from A to B is V_AB = (2I)R + (I)R + (2I)R = 5IR. Since total current is 6I, R_eq = V_AB / (6I) = (5IR)/(6I) = (5/6)R.'
  },
  {
    id: 'q6',
    title: 'Metre Bridge End Corrections',
    difficulty: 'Medium',
    question: 'In a metre bridge experiment, the null point is obtained at 40.0 cm from the left end. When an unknown resistance S on the right arm is interchanged with standard resistance R on the left arm, the null point shifts to 60.0 cm. What is the ratio R / S?',
    options: [
      '2 / 3',
      '3 / 2',
      '4 / 9',
      '1'
    ],
    correctAnswer: 0,
    explanation:
      'For a balanced metre bridge, R/S = l / (100 - l). In the first configuration: R/S = 40 / 60 = 2/3. In the second configuration with arms interchanged: S/R = 60 / 40 = 3/2, which confirms R/S = 2/3.'
  }
];
