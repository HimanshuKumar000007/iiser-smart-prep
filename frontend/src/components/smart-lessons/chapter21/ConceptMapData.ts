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
  visualizerKey: 'PhasorDiagramVisualizer' | 'SeriesLCRResonanceVisualizer' | 'ACPowerFactorVisualizer' | 'TransformerEfficiencyVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: {
    id: string;
    title: string;
    shortCue: string;
    hasFormula: boolean;
    hasTrap: boolean;
    isHighYield: boolean;
    formula?: string;
  }[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Single Elements' | 'Phasors & Impedance' | 'Resonance & Q' | 'Power & Transformers';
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
    title: 'Single-Element AC & Phasor Geometry',
    shortDesc: 'Resistive dissipation, rotating phasors, inductive lag, and capacitive lead',
    accentColor: '#38BDF8',
    borderColor: '#0284C7'
  },
  {
    id: 'stream_b',
    title: 'Series Resonance, Power Factor & Transformers',
    shortDesc: 'LCR series impedance, sharp resonance, Q-factor, wattless current & transformers',
    accentColor: '#F59E0B',
    borderColor: '#D97706'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'AC Voltage Applied to a Resistor',
    shortTitle: 'Resistor AC',
    description: 'Sinusoidal AC voltage across a pure resistor; in-phase current, Joule heating, and derivation of root-mean-square (RMS) effective current.',
    streamId: 'stream_a',
    iconName: 'Activity',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: 'I_{\\mathrm{rms}} = \\frac{I_0}{\\sqrt{2}}, \\quad V_{\\mathrm{rms}} = \\frac{V_0}{\\sqrt{2}}, \\quad P_{\\mathrm{avg}} = I_{\\mathrm{rms}}^2 R',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'PhasorDiagramVisualizer',
    corePrinciples: [
      'Current and voltage are strictly in phase: phase difference φ = 0.',
      'RMS current equals the DC current that generates identical Joule heating in the same resistor over a full cycle.',
      'Average value of sinusoidal current over a full period is zero: ⟨i(t)⟩ = 0; over half cycle it is 2I₀/π ≈ 0.637 I₀.'
    ],
    pitfalls: [
      'Confusing full-cycle average (0) with RMS value (I₀/√2 ≈ 0.707 I₀).',
      'Using peak values directly in P = I₀²R instead of dividing by 2 (P_avg = 1/2 I₀²R).'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'RMS Effective Current Derivation',
        shortCue: 'I_rms = I₀/√2 from integral of sin²(ωt)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'I_{\\mathrm{rms}} = \\frac{I_0}{\\sqrt{2}} \\approx 0.707 I_0'
      },
      {
        id: 'c1-2',
        title: 'In-Phase Waveforms',
        shortCue: 'v(t) and i(t) cross zero simultaneously',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Phasor Representation of AC Voltages',
    shortTitle: 'Phasor Geometry',
    description: 'Representation of sinusoidal alternating voltages and currents as 2D vectors rotating counterclockwise at angular velocity ω; reduces differential equations to vector algebra.',
    streamId: 'stream_a',
    iconName: 'RotateCw',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: '\\vec{V} = \\vec{V}_R + \\vec{V}_L + \\vec{V}_C, \\quad V_0 = \\sqrt{V_R^2 + (V_L - V_C)^2}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'PhasorDiagramVisualizer',
    corePrinciples: [
      'A phasor is a vector whose length equals peak amplitude (V₀ or I₀) rotating with angular speed ω.',
      'The vertical projection on the y-axis gives instantaneous value: v(t) = V₀ sin(ωt).',
      'Phase angles between quantities are represented by constant spatial angles between phasors.'
    ],
    pitfalls: [
      'Adding AC voltages algebraically across series components; AC voltages must be added as vectors/phasors!',
      'Rotating clockwise instead of the standard counterclockwise positive trigonometric convention.'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Rotating Vector Projection',
        shortCue: 'y-component = instantaneous value v(t)',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c2-2',
        title: 'Phasor Addition Rule',
        shortCue: 'V_total = √(V_R² + (V_L - V_C)²)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'V_0 = \\sqrt{V_R^2 + (V_L - V_C)^2}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'AC Voltage Applied to an Inductor',
    shortTitle: 'Inductor AC',
    description: 'Back EMF opposing current rate of change; current lags applied voltage by 90° (π/2 rad); inductive reactance XL = ωL and zero average power dissipation.',
    streamId: 'stream_a',
    iconName: 'Cpu',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: 'X_L = \\omega L = 2\\pi f L, \\quad i(t) = I_0 \\sin\\left(\\omega t - \\frac{\\pi}{2}\\right), \\quad P_{\\mathrm{avg}} = 0',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'PhasorDiagramVisualizer',
    corePrinciples: [
      'Current lags voltage by 90°: when voltage is peak, current is zero.',
      'Inductive reactance X_L = ωL increases linearly with frequency; blocks high-frequency AC (choke coil).',
      'Average power over a full cycle is zero: energy absorbed during quarter-cycle is returned to source in next quarter.'
    ],
    pitfalls: [
      'Forgetting that inductors behave as short-circuits to DC (f = 0, X_L = 0) and open-circuits to infinite frequency.',
      'Confusing lag and lead: mnemonic CIVIL (in an Inductor L, Voltage leads current: V before I).'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Inductive Reactance',
        shortCue: 'X_L = 2π f L in Ohms (Ω)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'X_L = \\omega L'
      },
      {
        id: 'c3-2',
        title: 'Quarter-Cycle Phase Lag',
        shortCue: 'Current lags voltage by π/2 radians',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'AC Voltage Applied to a Capacitor',
    shortTitle: 'Capacitor AC',
    description: 'Alternating charge/discharge cycle; current leads voltage by 90° (π/2 rad); capacitive reactance XC = 1/(ωC); DC blocking filter.',
    streamId: 'stream_a',
    iconName: 'Zap',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    readTabConceptIndex: 3,
    keyFormula: 'X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}, \\quad i(t) = I_0 \\sin\\left(\\omega t + \\frac{\\pi}{2}\\right), \\quad P_{\\mathrm{avg}} = 0',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'PhasorDiagramVisualizer',
    corePrinciples: [
      'Current leads voltage by 90°: maximum current occurs when capacitor charge is zero (maximum rate of charge dq/dt).',
      'Capacitive reactance X_C = 1/(ωC) is inversely proportional to frequency; blocks DC completely (f = 0, X_C → ∞).',
      'Ideal capacitor dissipates zero average power: P_avg = 0.'
    ],
    pitfalls: [
      'Assuming capacitor conducts direct current; steady DC current is zero after full charging.',
      'Thinking current passes through dielectric gap; current is displacement current / charge displacement on plates.'
    ],
    subConcepts: [
      {
        id: 'c4-1',
        title: 'Capacitive Reactance',
        shortCue: 'X_C = 1/(2π f C) in Ohms (Ω)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'X_C = \\frac{1}{\\omega C}'
      },
      {
        id: 'c4-2',
        title: 'Current Leading Voltage',
        shortCue: 'i(t) peaks 90° before v(t)',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Series LCR Circuit & Electrical Resonance',
    shortTitle: 'Series LCR Circuit',
    description: 'Impedance triangle, net reactive phase angle, electrical resonance condition XL = XC, minimum impedance Z = R, maximum current, and sharpness Quality factor Q.',
    streamId: 'stream_b',
    iconName: 'Sliders',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 4,
    keyFormula: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'SeriesLCRResonanceVisualizer',
    corePrinciples: [
      'Total impedance Z = √(R² + (X_L - X_C)²); phase angle tan φ = (X_L - X_C) / R.',
      'At resonance (ω₀ = 1/√(LC)): X_L = X_C, Z = R (minimum), I = V/R (maximum), and φ = 0 (unity power factor).',
      'Quality factor Q = ω₀L/R = 1/R √(L/C) determines selectivity and voltage magnification across reactive elements: V_L = V_C = Q·V.'
    ],
    pitfalls: [
      'Assuming voltage across inductor or capacitor cannot exceed applied source voltage; at high Q resonance, V_L = V_C = Q V >> V!',
      'Using parallel resonance formulas for series LCR.'
    ],
    subConcepts: [
      {
        id: 'c5-1',
        title: 'Impedance Triangle & Phase Angle',
        shortCue: 'Z = √(R² + (X_L - X_C)²), tan φ = (X_L - X_C)/R',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}'
      },
      {
        id: 'c5-2',
        title: 'Resonant Frequency & Sharpness Q',
        shortCue: 'f₀ = 1/(2π√LC), Q = (1/R)√(L/C)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Power in AC Circuit & Power Factor',
    shortTitle: 'Power Factor',
    description: 'Instantaneous vs average AC power; power factor cos φ = R/Z; true power vs apparent power; wattless current in reactive circuits.',
    streamId: 'stream_b',
    iconName: 'Gauge',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.12)',
    borderColor: 'rgba(139, 92, 246, 0.35)',
    readTabConceptIndex: 5,
    keyFormula: 'P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi, \\quad \\cos\\phi = \\frac{R}{Z}, \\quad I_{\\mathrm{wattless}} = I_{\\mathrm{rms}}\\sin\\phi',
    examFrequency: 'High',
    difficulty: 'Advanced',
    visualizerKey: 'ACPowerFactorVisualizer',
    corePrinciples: [
      'Average power P_avg = V_rms I_rms cos φ, where cos φ = R/Z is the dimensionless power factor (0 ≤ cos φ ≤ 1).',
      'For pure L or pure C, φ = ±90°, cos φ = 0, so P_avg = 0 (Wattless current).',
      'Power transmission grids require high power factor (close to 1) to minimize I²R transmission line losses.'
    ],
    pitfalls: [
      'Assuming low power factor draws less current from grid; low power factor requires MUCH HIGHER current for the same real power output!',
      'Neglecting power factor when calculating power ratings: Apparent power (VA) ≠ True power (Watts).'
    ],
    subConcepts: [
      {
        id: 'c6-1',
        title: 'Average Power Formulation',
        shortCue: 'P = V_rms I_rms cos φ',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi'
      },
      {
        id: 'c6-2',
        title: 'Wattless Current Component',
        shortCue: 'I_wattless = I_rms sin φ draws zero net power',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'I_{\\mathrm{wattless}} = I_{\\mathrm{rms}} \\sin\\phi'
      }
    ]
  },
  {
    id: 'm7',
    moduleNumber: '07',
    title: 'Transformers & Grid Transmission',
    shortTitle: 'Transformers',
    description: 'Mutual induction device for stepping AC voltages up or down; turns ratio k = Ns/Np; efficiency η and energy loss mechanisms (copper, iron/eddy, hysteresis, flux leakage).',
    streamId: 'stream_b',
    iconName: 'Cpu',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.12)',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    readTabConceptIndex: 6,
    keyFormula: '\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = k, \\quad \\eta = \\frac{P_{\\mathrm{out}}}{P_{\\mathrm{in}}} = \\frac{V_s I_s}{V_p I_p}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'TransformerEfficiencyVisualizer',
    corePrinciples: [
      'Step-up transformer: N_s > N_p → V_s > V_p and I_s < I_p.',
      'Step-down transformer: N_s < N_p → V_s < V_p and I_s > I_p.',
      'Transformers operate ONLY on alternating current (dΦ/dt required); applying DC causes primary winding burnout due to low resistance.'
    ],
    pitfalls: [
      'Attempting to step up DC voltage with a transformer (dΦ/dt = 0 leads to zero secondary EMF and primary coil short-circuit).',
      'Assuming power increases in step-up transformers; conservation of energy strictly dictates P_out ≤ P_in.'
    ],
    subConcepts: [
      {
        id: 'c7-1',
        title: 'Turns Ratio & Voltage Transformation',
        shortCue: 'V_s / V_p = N_s / N_p',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{V_s}{V_p} = \\frac{N_s}{N_p}'
      },
      {
        id: 'c7-2',
        title: 'Transformer Core Losses',
        shortCue: 'Lamination minimizes eddy currents; soft iron minimizes hysteresis',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'RMS Effective Values',
    category: 'Single Elements',
    latex: 'I_{\\mathrm{rms}} = \\frac{I_0}{\\sqrt{2}} \\approx 0.707 I_0, \\quad V_{\\mathrm{rms}} = \\frac{V_0}{\\sqrt{2}}',
    variables: 'I_0, V_0: Peak amplitudes; I_rms, V_rms: Effective values',
    conditions: 'Pure sinusoidal AC waveforms only',
    trap: 'For square or triangular waves, RMS ratios differ (e.g., square wave I_rms = I₀).'
  },
  {
    id: 'f2',
    name: 'Inductive Reactance',
    category: 'Single Elements',
    latex: 'X_L = \\omega L = 2\\pi f L',
    variables: 'ω: Angular frequency (rad/s), L: Inductance (H)',
    conditions: 'Ideal inductor with zero internal wire resistance',
    trap: 'X_L ∝ f. At DC (f = 0), X_L = 0 (pure short-circuit).'
  },
  {
    id: 'f3',
    name: 'Capacitive Reactance',
    category: 'Single Elements',
    latex: 'X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}',
    variables: 'C: Capacitance (F)',
    conditions: 'Ideal capacitor with infinite leakage resistance',
    trap: 'X_C ∝ 1/f. At DC (f = 0), X_C → ∞ (complete open-circuit).'
  },
  {
    id: 'f4',
    name: 'Series LCR Total Impedance',
    category: 'Phasors & Impedance',
    latex: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}',
    variables: 'R: Resistance, X_L, X_C: Reactances, Z: Impedance (Ω)',
    conditions: 'Series connection of R, L, and C in steady-state AC',
    trap: 'Z is NOT R + X_L + X_C. Reactive elements oppose each other vectorially.'
  },
  {
    id: 'f5',
    name: 'Phase Angle in Series LCR',
    category: 'Phasors & Impedance',
    latex: '\\tan\\phi = \\frac{X_L - X_C}{R}, \\quad \\cos\\phi = \\frac{R}{Z}',
    variables: 'φ: Phase angle by which voltage leads current',
    conditions: 'Series LCR circuit',
    trap: 'If X_C > X_L, tan φ < 0, meaning current leads voltage.'
  },
  {
    id: 'f6',
    name: 'Resonant Frequency',
    category: 'Resonance & Q',
    latex: 'f_0 = \\frac{1}{2\\pi\\sqrt{LC}}, \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}',
    variables: 'L: Inductance (H), C: Capacitance (F)',
    conditions: 'Series LCR circuit at electrical resonance (X_L = X_C)',
    trap: 'Resonant frequency is completely independent of circuit resistance R.'
  },
  {
    id: 'f7',
    name: 'Quality Factor (Sharpness)',
    category: 'Resonance & Q',
    latex: 'Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{\\omega_0}{2\\Delta \\omega}',
    variables: '2Δω: Bandwidth between half-power points',
    conditions: 'Series LCR circuit',
    trap: 'Lower resistance R produces higher Q and sharper tuning response.'
  },
  {
    id: 'f8',
    name: 'Average AC Power Dissipation',
    category: 'Power & Transformers',
    latex: 'P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi = I_{\\mathrm{rms}}^2 R',
    variables: 'cos φ: Power factor',
    conditions: 'Arbitrary linear AC load',
    trap: 'Only the resistive component dissipates energy; reactive elements store and return energy.'
  },
  {
    id: 'f9',
    name: 'Ideal Transformer Relations',
    category: 'Power & Transformers',
    latex: '\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = k',
    variables: 'k: Turns ratio, N: Turns count, V: Voltage, I: Current',
    conditions: '100% flux linkage, zero winding resistance, zero core loss',
    trap: 'Step-up voltage means step-down current! V_s I_s = V_p I_p (power invariant).'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Resistor AC',
    targetChapter: 'Current Electricity (Ch 17)',
    relationship: 'Ohm’s Law & Joule Heating Generalization',
    takeaway: 'Ohm’s law v = iR holds instantaneously at every microsecond in AC, with effective heating matching DC when RMS values are used.'
  },
  {
    id: 'b2',
    sourceModule: 'Inductor AC',
    targetChapter: 'Electromagnetic Induction (Ch 20)',
    relationship: 'Lenz’s Back EMF Opposition',
    takeaway: 'The 90° phase lag in inductors is the direct dynamic consequence of Lenz’s back EMF E = -L(dI/dt) resisting current rate of change.'
  },
  {
    id: 'b3',
    sourceModule: 'Capacitor AC',
    targetChapter: 'Electrostatic Potential & Capacitance (Ch 16)',
    relationship: 'Displacement Current & Plate Charging',
    takeaway: 'AC current through a capacitor is mediated by continuous time-varying electric flux between plates: I_d = ε₀(dΦ_E/dt).'
  },
  {
    id: 'b4',
    sourceModule: 'Series LCR Resonance',
    targetChapter: 'Oscillations (Ch 13)',
    relationship: 'Mechanical-Electrical Damped Harmonic Oscillator Analogy',
    takeaway: 'Electrical inductance L acts as mass m, resistance R acts as friction damping coefficient b, and 1/C acts as spring constant k.'
  },
  {
    id: 'b5',
    sourceModule: 'Power Factor',
    targetChapter: 'Moving Charges & Magnetism (Ch 18)',
    relationship: 'Reactive Grid Currents & Generator Loads',
    takeaway: 'Low power factor demands larger generator armatures and thicker cables to carry reactive wattless current without delivering useful work.'
  },
  {
    id: 'b6',
    sourceModule: 'Transformers',
    targetChapter: 'Electromagnetic Induction (Ch 20)',
    relationship: 'Mutual Inductance & Eddy Current Laminations',
    takeaway: 'Transformers demonstrate high-efficiency mutual flux linkage, where laminating the soft iron core prevents damaging eddy current loops.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question: 'A capacitor of capacitance C and a bulb are connected in series to an AC source. If the operating frequency of the AC source is increased, the brightness of the bulb will:',
    options: [
      'Decrease',
      'Increase',
      'Remain unchanged',
      'First increase then decrease'
    ],
    correctIndex: 1,
    explanation: 'Capacitive reactance is X_C = 1/(2π f C). Increasing the frequency f decreases X_C, thereby decreasing the total circuit impedance Z = √(R² + X_C²). This increases the current I = V/Z, making the bulb glow brighter.',
    topicTag: 'Capacitor AC'
  },
  {
    id: 'mc2',
    question: 'In a series LCR circuit, the voltages across the resistor, inductor, and capacitor are measured to be V_R = 40 V, V_L = 80 V, and V_C = 50 V. What is the total voltage of the AC source?',
    options: ['170 V', '50 V', '90 V', '70 V'],
    correctIndex: 1,
    explanation: 'AC voltages must be added vectorially using phasors, NOT scalar arithmetic! V_total = √(V_R² + (V_L - V_C)²) = √(40² + (80 - 50)²) = √(1600 + 900) = √2500 = 50 V.',
    topicTag: 'Series LCR Circuit'
  },
  {
    id: 'mc3',
    question: 'At electrical resonance in a series LCR circuit, which of the following statements is FALSE?',
    options: [
      'The impedance of the circuit is purely resistive and minimum',
      'The power factor of the circuit is unity (cos φ = 1)',
      'The current in the circuit is minimum',
      'The voltages across L and C are equal in magnitude but 180° out of phase'
    ],
    correctIndex: 2,
    explanation: 'At resonance, impedance Z = R is at its MINIMUM value, which means current I = V/Z is at its MAXIMUM value, not minimum! (Statement 3 is false, hence the correct answer).',
    topicTag: 'Resonance'
  },
  {
    id: 'mc4',
    question: 'What is the average power dissipated in an ideal choke coil of inductance L connected to an AC source of RMS voltage V and frequency f?',
    options: [
      'V² / (2π f L)',
      'Zero',
      '(1/2) L I²',
      'V I'
    ],
    correctIndex: 1,
    explanation: 'An ideal choke coil has pure inductance L and zero internal resistance R = 0. Its phase difference is φ = 90°, so power factor cos φ = 0. Therefore, P_avg = V_rms I_rms cos(90°) = 0 W.',
    topicTag: 'Power Factor'
  },
  {
    id: 'mc5',
    question: 'A step-down transformer is connected to 2200 V mains supply and supplies an output current of 40 A at 220 V. Assuming an ideal transformer with 100% efficiency, the current in the primary winding is:',
    options: ['4 A', '400 A', '2 A', '0.4 A'],
    correctIndex: 0,
    explanation: 'For an ideal transformer, input power equals output power: V_p I_p = V_s I_s. Substituting values: 2200 × I_p = 220 × 40. Therefore, I_p = (220 × 40) / 2200 = 4 A.',
    topicTag: 'Transformers'
  }
];
