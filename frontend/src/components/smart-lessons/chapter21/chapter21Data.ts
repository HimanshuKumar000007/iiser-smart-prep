export interface ConceptMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  duration: string;
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  keyEquation: string;
  readTime: string;
}

export interface ChapterMeta {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  readTime: string;
  conceptsCount: number;
}

export const CHAPTER_META: ChapterMeta = {
  number: 21,
  title: 'Alternating Current',
  subtitle: 'Phasor Algebra, Reactive Impedance, LCR Resonance, AC Power Factor & Grid Transformers.',
  description: 'A comprehensive, mathematically rigorous, and intuitively grounded exploration of alternating currents and voltages: from pure resistive dissipation and rotating phasor geometry to reactive phase shifts, series LCR electrical resonance, power factor minimization of losses, and mutual induction transformers.',
  readTime: '70 min',
  conceptsCount: 7
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'resistor-ac',
    number: '01',
    title: 'AC Voltage Applied to a Resistor',
    shortTitle: 'Resistor AC',
    description: 'Fundamental sinusoidal definitions, Ohm’s law in AC, in-phase voltage and current, RMS heating equivalence, and average power dissipation.',
    duration: '9 min',
    difficulty: 'Foundational',
    keyEquation: 'v(t)=V_0\\sin(\\omega t), \\quad i(t)=I_0\\sin(\\omega t), \\quad V_{\\mathrm{rms}}=\\frac{V_0}{\\sqrt{2}}, \\quad P_{\\mathrm{avg}}=I_{\\mathrm{rms}}^2 R',
    readTime: '9 min'
  },
  {
    id: 'phasors',
    number: '02',
    title: 'Representation by Phasors',
    shortTitle: 'Phasors & Angles',
    description: 'Rotating-vector representation of sinusoidal quantities, projection kinematics, phase difference convention, geometric vector addition, and R-L-C phase overview.',
    duration: '9 min',
    difficulty: 'Foundational',
    keyEquation: '\\vec{V} = V_0 \\angle \\phi_v, \\quad \\Delta\\phi = \\phi_v - \\phi_i, \\quad A = \\sqrt{A_x^2 + A_y^2}',
    readTime: '9 min'
  },
  {
    id: 'inductor-ac',
    number: '03',
    title: 'AC Voltage Applied to an Inductor',
    shortTitle: 'Inductor AC',
    description: 'Opposition to changing flux, self-induction, mathematical proof of 90° phase lag, inductive reactance frequency scaling, magnetic energy oscillation, and zero average real power.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: 'i(t)=I_0\\sin\\left(\\omega t - \\frac{\\pi}{2}\\right), \\quad X_L=\\omega L=2\\pi fL, \\quad U_B=\\frac{1}{2}Li^2',
    readTime: '10 min'
  },
  {
    id: 'capacitor-ac',
    number: '04',
    title: 'AC Voltage Applied to a Capacitor',
    shortTitle: 'Capacitor AC',
    description: 'Displacement mechanism, cyclic charging and discharging, mathematical proof of 90° phase lead, capacitive reactance inverse frequency scaling, and electrostatic field energy.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: 'i(t)=I_0\\sin\\left(\\omega t + \\frac{\\pi}{2}\\right), \\quad X_C=\\frac{1}{\\omega C}=\\frac{1}{2\\pi fC}, \\quad U_E=\\frac{1}{2}Cv^2',
    readTime: '10 min'
  },
  {
    id: 'series-lcr',
    number: '05',
    title: 'Series LCR Circuit',
    shortTitle: 'Series LCR & Resonance',
    description: 'Series impedance derivation via phasor addition, phase angle calculation, condition for electrical resonance, voltage magnification, quality factor Q, and bandwidth selectivity.',
    duration: '12 min',
    difficulty: 'Advanced',
    keyEquation: 'Z=\\sqrt{R^2+(X_L-X_C)^2}, \\quad \\tan\\phi=\\frac{X_L-X_C}{R}, \\quad \\omega_0=\\frac{1}{\\sqrt{LC}}, \\quad Q=\\frac{\\omega_0 L}{R}',
    readTime: '12 min'
  },
  {
    id: 'power-factor',
    number: '06',
    title: 'Power in AC Circuit: The Power Factor',
    shortTitle: 'Power & Power Factor',
    description: 'Instantaneous power derivation, average real power, power factor cos(phi) = R/Z, apparent and reactive power triangle, and industrial power factor correction using parallel capacitors.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: 'P=V_{\\mathrm{rms}}I_{\\mathrm{rms}}\\cos\\phi, \\quad \\cos\\phi=\\frac{R}{Z}, \\quad S^2=P^2+Q^2',
    readTime: '10 min'
  },
  {
    id: 'transformers',
    number: '07',
    title: 'Transformers',
    shortTitle: 'Transformers',
    description: 'Mutual flux induction, transformation turns ratio, step-up vs step-down physics, power conservation, practical loss mechanisms, why steady DC fails, and high-voltage grid transmission.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: '\\frac{V_s}{V_p}=\\frac{N_s}{N_p}=\\frac{I_p}{I_s}, \\quad \\eta=\\frac{P_{\\mathrm{out}}}{P_{\\mathrm{in}}}\\times 100\\%, \\quad P_{\\mathrm{loss}}=\\left(\\frac{P}{V}\\right)^2 R_{\\mathrm{line}}',
    readTime: '10 min'
  }
];

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  description: string;
  variables: { symbol: string; meaning: string }[];
  category: 'Resistor & Fundamentals' | 'Phasors & Reactance' | 'Series LCR & Resonance' | 'Power & Energy' | 'Transformers & Grid';
}

export const FORMULAS: FormulaItem[] = [
  {
    id: 'f-v-sin',
    name: 'Sinusoidal Instantaneous Voltage',
    latex: 'v(t) = V_0 \\sin(\\omega t) = V_0 \\sin(2\\pi f t)',
    description: 'Mathematical expression for an ideal alternating sinusoidal electromotive force.',
    variables: [
      { symbol: 'v(t)', meaning: 'Instantaneous voltage at time t (V)' },
      { symbol: 'V_0', meaning: 'Peak voltage or voltage amplitude (V)' },
      { symbol: '\\omega', meaning: 'Angular frequency = 2*pi*f (rad/s)' },
      { symbol: 'f', meaning: 'Oscillation frequency in Hertz (Hz)' }
    ],
    category: 'Resistor & Fundamentals'
  },
  {
    id: 'f-rms-voltage',
    name: 'Root-Mean-Square (RMS) Voltage',
    latex: 'V_{\\mathrm{rms}} = \\frac{V_0}{\\sqrt{2}} \\approx 0.7071 V_0',
    description: 'Equivalent DC voltage delivering the same thermal energy across an identical resistor over a full cycle.',
    variables: [
      { symbol: 'V_{\\mathrm{rms}}', meaning: 'Root-mean-square voltage (V)' },
      { symbol: 'V_0', meaning: 'Peak voltage amplitude (V)' }
    ],
    category: 'Resistor & Fundamentals'
  },
  {
    id: 'f-rms-current',
    name: 'Root-Mean-Square (RMS) Current',
    latex: 'I_{\\mathrm{rms}} = \\frac{I_0}{\\sqrt{2}} \\approx 0.7071 I_0',
    description: 'Effective AC current value producing equivalent resistive Joule heating as steady DC.',
    variables: [
      { symbol: 'I_{\\mathrm{rms}}', meaning: 'Root-mean-square current (A)' },
      { symbol: 'I_0', meaning: 'Peak current amplitude (A)' }
    ],
    category: 'Resistor & Fundamentals'
  },
  {
    id: 'f-avg-half',
    name: 'Average Voltage Over Half-Cycle',
    latex: 'V_{\\mathrm{avg,half}} = \\frac{2}{\\pi} V_0 \\approx 0.6366 V_0',
    description: 'Mean rectified voltage over one positive half-cycle (average over full cycle is identically zero).',
    variables: [
      { symbol: 'V_{\\mathrm{avg,half}}', meaning: 'Average half-cycle voltage (V)' },
      { symbol: 'V_0', meaning: 'Peak voltage amplitude (V)' }
    ],
    category: 'Resistor & Fundamentals'
  },
  {
    id: 'f-p-resistor',
    name: 'Average Power in Pure Resistor',
    latex: 'P_{\\mathrm{avg}} = V_{\\mathrm{rms}} I_{\\mathrm{rms}} = I_{\\mathrm{rms}}^2 R = \\frac{V_{\\mathrm{rms}}^2}{R}',
    description: 'Mean rate of thermal electrical energy dissipation in a purely resistive AC circuit.',
    variables: [
      { symbol: 'P_{\\mathrm{avg}}', meaning: 'Average real power dissipated (W)' },
      { symbol: 'R', meaning: 'Ohmic resistance (\\Omega)' }
    ],
    category: 'Resistor & Fundamentals'
  },
  {
    id: 'f-phase-diff',
    name: 'Phase Difference Between Waveforms',
    latex: '\\Delta\\phi = \\phi_v - \\phi_i = \\omega \\Delta t = 2\\pi f \\Delta t',
    description: 'Angular offset between source voltage and circuit current waveforms.',
    variables: [
      { symbol: '\\Delta\\phi', meaning: 'Phase difference (rad or deg)' },
      { symbol: '\\Delta t', meaning: 'Time displacement between zero-crossings (s)' }
    ],
    category: 'Phasors & Reactance'
  },
  {
    id: 'f-xl',
    name: 'Inductive Reactance',
    latex: 'X_L = \\omega L = 2\\pi f L',
    description: 'Opposition presented by an ideal inductor to the flow of sinusoidal alternating current.',
    variables: [
      { symbol: 'X_L', meaning: 'Inductive reactance in ohms (\\Omega)' },
      { symbol: 'L', meaning: 'Self-inductance in henrys (H)' },
      { symbol: 'f', meaning: 'AC frequency (Hz)' }
    ],
    category: 'Phasors & Reactance'
  },
  {
    id: 'f-xc',
    name: 'Capacitive Reactance',
    latex: 'X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}',
    description: 'Opposition offered by an ideal capacitor to alternating current due to counter-EMF.',
    variables: [
      { symbol: 'X_C', meaning: 'Capacitive reactance in ohms (\\Omega)' },
      { symbol: 'C', meaning: 'Capacitance in farads (F)' },
      { symbol: 'f', meaning: 'AC frequency (Hz)' }
    ],
    category: 'Phasors & Reactance'
  },
  {
    id: 'f-z-series',
    name: 'Series LCR Total Impedance',
    latex: 'Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}',
    description: 'Total opposition offered by a series combination of resistance, inductance, and capacitance to AC.',
    variables: [
      { symbol: 'Z', meaning: 'Total circuit impedance (\\Omega)' },
      { symbol: 'R', meaning: 'Resistance (\\Omega)' },
      { symbol: 'X_L, X_C', meaning: 'Inductive and capacitive reactances (\\Omega)' }
    ],
    category: 'Series LCR & Resonance'
  },
  {
    id: 'f-tan-phi',
    name: 'Series LCR Phase Angle',
    latex: '\\tan\\phi = \\frac{X_L - X_C}{R} = \\frac{\\omega L - \\frac{1}{\\omega C}}{R}',
    description: 'Phase angle by which the supply voltage leads the series circuit current.',
    variables: [
      { symbol: '\\phi', meaning: 'Phase angle between V and I (rad or deg)' }
    ],
    category: 'Series LCR & Resonance'
  },
  {
    id: 'f-resonance-freq',
    name: 'Resonant Angular & Cyclic Frequency',
    latex: '\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad f_0 = \\frac{1}{2\\pi \\sqrt{LC}}',
    description: 'Frequency at which inductive and capacitive reactances cancel, producing minimum impedance Z = R.',
    variables: [
      { symbol: '\\omega_0', meaning: 'Resonant angular frequency (rad/s)' },
      { symbol: 'f_0', meaning: 'Natural resonant cyclic frequency (Hz)' }
    ],
    category: 'Series LCR & Resonance'
  },
  {
    id: 'f-q-factor',
    name: 'Quality Factor (Q-Factor)',
    latex: 'Q = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{f_0}{\\Delta f}',
    description: 'Figure of merit measuring the sharpness of resonance and reactive voltage magnification.',
    variables: [
      { symbol: 'Q', meaning: 'Dimensionless quality factor' },
      { symbol: '\\Delta\\omega', meaning: 'Half-power bandwidth (rad/s) = R/L' }
    ],
    category: 'Series LCR & Resonance'
  },
  {
    id: 'f-bandwidth',
    name: 'Series Resonance Bandwidth',
    latex: '\\Delta\\omega = \\omega_2 - \\omega_1 = \\frac{R}{L}, \\qquad \\Delta f = \\frac{R}{2\\pi L}',
    description: 'Difference between upper and lower frequencies at which power drops to half of peak resonance value.',
    variables: [
      { symbol: '\\Delta f', meaning: 'Full width at half maximum (FWHM) bandwidth (Hz)' }
    ],
    category: 'Series LCR & Resonance'
  },
  {
    id: 'f-power-avg',
    name: 'Average Real Power in AC Circuit',
    latex: 'P = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\cos\\phi = I_{\\mathrm{rms}}^2 Z \\cos\\phi = I_{\\mathrm{rms}}^2 R',
    description: 'True average rate of electrical energy permanently dissipated into work or heat per second.',
    variables: [
      { symbol: 'P', meaning: 'Real active power in watts (W)' },
      { symbol: '\\cos\\phi', meaning: 'Power factor of the circuit' }
    ],
    category: 'Power & Energy'
  },
  {
    id: 'f-power-factor',
    name: 'Power Factor Definition',
    latex: '\\text{Power Factor} = \\cos\\phi = \\frac{R}{Z} = \\frac{P}{S}',
    description: 'Ratio of real active power dissipated to total apparent power drawn from the source.',
    variables: [
      { symbol: '\\cos\\phi', meaning: 'Power factor (dimensionless, 0 to 1)' },
      { symbol: 'R', meaning: 'Resistance (\\Omega)' },
      { symbol: 'Z', meaning: 'Total impedance (\\Omega)' }
    ],
    category: 'Power & Energy'
  },
  {
    id: 'f-power-triangle',
    name: 'Power Triangle (Real, Reactive, Apparent)',
    latex: 'S^2 = P^2 + Q^2, \\qquad S = V_{\\mathrm{rms}} I_{\\mathrm{rms}}, \\quad Q = V_{\\mathrm{rms}} I_{\\mathrm{rms}} \\sin\\phi',
    description: 'Pythagorean relation between apparent power S (VA), active power P (W), and reactive power Q (VAR).',
    variables: [
      { symbol: 'S', meaning: 'Apparent power in volt-amperes (VA)' },
      { symbol: 'P', meaning: 'Active true power in watts (W)' },
      { symbol: 'Q', meaning: 'Reactive wattless power in volt-amps reactive (VAR)' }
    ],
    category: 'Power & Energy'
  },
  {
    id: 'f-wattless-current',
    name: 'Wattless Current (Idle Current)',
    latex: 'I_{\\mathrm{wattless}} = I_{\\mathrm{rms}} \\sin\\phi',
    description: 'Component of AC current 90° out of phase with source voltage that consumes zero net real power.',
    variables: [
      { symbol: 'I_{\\mathrm{wattless}}', meaning: 'Reactive current component (A)' }
    ],
    category: 'Power & Energy'
  },
  {
    id: 'f-transformer-ratio',
    name: 'Transformer Transformation Turns Ratio',
    latex: '\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = k',
    description: 'Ratio of secondary induced EMF to primary applied voltage in an ideal magnetic core.',
    variables: [
      { symbol: 'V_s, V_p', meaning: 'Secondary and primary RMS voltages (V)' },
      { symbol: 'N_s, N_p', meaning: 'Number of turns on secondary and primary coils' },
      { symbol: 'k', meaning: 'Transformation ratio (k > 1 step-up, k < 1 step-down)' }
    ],
    category: 'Transformers & Grid'
  },
  {
    id: 'f-transformer-current',
    name: 'Ideal Transformer Current Relation',
    latex: '\\frac{I_s}{I_p} = \\frac{N_p}{N_s} = \\frac{1}{k}',
    description: 'Inverse current transformation ratio preserving conservation of energy (V_p*I_p = V_s*I_s).',
    variables: [
      { symbol: 'I_s, I_p', meaning: 'Secondary and primary RMS currents (A)' }
    ],
    category: 'Transformers & Grid'
  },
  {
    id: 'f-transformer-efficiency',
    name: 'Transformer Efficiency',
    latex: '\\eta = \\frac{P_{\\mathrm{out}}}{P_{\\mathrm{in}}} \\times 100\\% = \\frac{V_s I_s \\cos\\phi_s}{V_p I_p \\cos\\phi_p} \\times 100\\%',
    description: 'Percentage of input power successfully delivered to the secondary electrical load.',
    variables: [
      { symbol: '\\eta', meaning: 'Efficiency percentage (%)' },
      { symbol: 'P_{\\mathrm{out}}', meaning: 'Power delivered to secondary load (W)' },
      { symbol: 'P_{\\mathrm{in}}', meaning: 'Power supplied to primary winding (W)' }
    ],
    category: 'Transformers & Grid'
  },
  {
    id: 'f-transmission-loss',
    name: 'Transmission Line Power Loss',
    latex: 'P_{\\mathrm{loss}} = I_{\\mathrm{line}}^2 R_{\\mathrm{line}} = \\left(\\frac{P_{\\mathrm{trans}}}{V_{\\mathrm{line}}}\\right)^2 R_{\\mathrm{line}}',
    description: 'Joule thermal dissipation in grid cables inversely proportional to the square of transmission voltage.',
    variables: [
      { symbol: 'P_{\\mathrm{loss}}', meaning: 'Power lost as heat in transmission wires (W)' },
      { symbol: 'V_{\\mathrm{line}}', meaning: 'Transmission grid voltage (V)' },
      { symbol: 'R_{\\mathrm{line}}', meaning: 'Total electrical resistance of power lines (\\Omega)' }
    ],
    category: 'Transformers & Grid'
  }
];

export interface BenchmarkQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceExam: string;
  difficulty: 'Moderate' | 'Hard' | 'IISER Advanced';
}

export const PRACTICE_QUESTIONS: BenchmarkQuestion[] = [
  {
    id: 'ac-q1',
    question: 'A 220 V, 50 Hz AC source is connected across an ideal series LCR circuit with R = 20 Ω, L = 0.1 H, and C = 25 μF. At electrical resonance, the voltage across the inductor VL and capacitor VC will be:',
    options: [
      'VL = VC = 0 V',
      'VL = VC = 220 V',
      'VL = VC = 345.4 V',
      'VL = VC = 690.8 V'
    ],
    correctIndex: 2,
    explanation: 'At resonance, omega_0 = 1/sqrt(LC) = 1/sqrt(0.1 * 25e-6) = 1/sqrt(2.5e-6) = 1/0.001581 = 632.46 rad/s. Reactance X_L = omega_0 * L = 632.46 * 0.1 = 63.25 Ω. Current at resonance is I_0 = V_rms / R = 220 / 20 = 11 A. Thus V_L = V_C = I * X_L = 11 * 63.25 = 695.7 V (or using exact 50 Hz if off-resonance). Here Q = (1/R)*sqrt(L/C) = (1/20)*sqrt(4000) = 63.25 / 20 = 3.162. V_L = Q * V = 3.162 * 220 = 695.7 V. The reactive voltages vastly exceed the supply voltage!',
    sourceExam: 'IISER IAT Benchmark',
    difficulty: 'Moderate'
  },
  {
    id: 'ac-q2',
    question: 'In an AC circuit, the instantaneous voltage is v(t) = 100 sin(100 t) V and instantaneous current is i(t) = 100 sin(100 t + π/3) mA. What is the average power dissipated over one complete period?',
    options: [
      '10 W',
      '5 W',
      '2.5 W',
      '1.25 W'
    ],
    correctIndex: 2,
    explanation: 'P_avg = (1/2) * V_0 * I_0 * cos(phi). Here V_0 = 100 V, I_0 = 100 mA = 0.1 A, and phase angle phi = π/3 (current leads by 60°). P_avg = 0.5 * 100 * 0.1 * cos(60°) = 5 * 0.5 = 2.5 W. Since current leads voltage, the circuit is capacitive.',
    sourceExam: 'IISER IAT Pattern',
    difficulty: 'Moderate'
  },
  {
    id: 'ac-q3',
    question: 'A series LCR circuit has R = 10 Ω, L = 2 mH, and C = 5 μF. If the resistance R is halved while keeping L and C unchanged, the quality factor Q and bandwidth Δω will respectively:',
    options: [
      'Q doubles, Δω doubles',
      'Q doubles, Δω is halved',
      'Q is halved, Δω doubles',
      'Q remains unchanged, Δω is halved'
    ],
    correctIndex: 1,
    explanation: 'Q = (1/R)*sqrt(L/C). Halving R multiplies Q by 2 (Q doubles, making resonance twice as sharp). Bandwidth Δω = R/L. Halving R cuts the bandwidth in half (Δω is halved).',
    sourceExam: 'JEE Advanced / IISER IAT',
    difficulty: 'Hard'
  },
  {
    id: 'ac-q4',
    question: 'An ideal step-down transformer has 2000 turns in primary and 200 turns in secondary. The primary is connected to 220 V AC supply, and the secondary feeds a 22 Ω resistive bulb. What is the current drawn by the primary winding?',
    options: [
      '10 A',
      '1 A',
      '0.1 A',
      '0.01 A'
    ],
    correctIndex: 2,
    explanation: 'Secondary voltage V_s = V_p * (N_s / N_p) = 220 * (200 / 2000) = 22 V. Secondary current I_s = V_s / R_L = 22 / 22 = 1 A. For an ideal transformer, V_p * I_p = V_s * I_s, hence I_p = I_s * (N_s / N_p) = 1 * (200 / 2000) = 0.1 A.',
    sourceExam: 'NCERT Exemplar / IISER IAT',
    difficulty: 'Moderate'
  },
  {
    id: 'ac-q5',
    question: 'A choke coil of resistance R and inductance L is connected to a 50 Hz AC line. If the power factor of the coil is 0.8, what is the ratio of its inductive reactance XL to resistance R?',
    options: [
      '0.60',
      '0.75',
      '1.33',
      '1.25'
    ],
    correctIndex: 1,
    explanation: 'Power factor cos(phi) = R/Z = 0.8 = 4/5. In a right-angled impedance triangle where adjacent = 4 and hypotenuse = 5, the opposite side (X_L) must be 3. Thus sin(phi) = 3/5 = 0.6. The ratio X_L / R = tan(phi) = sin(phi) / cos(phi) = 0.6 / 0.8 = 3/4 = 0.75.',
    sourceExam: 'IISER Aptitude Test',
    difficulty: 'Hard'
  }
];
