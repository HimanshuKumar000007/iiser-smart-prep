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
  number: 20,
  title: 'Electromagnetic Induction',
  subtitle: 'Changing Magnetic Flux, Faraday’s Law, Lenz’s Law, Motional EMF, Inductance & AC Generation.',
  description: 'A comprehensive, mathematically rigorous, and intuitively grounded exploration of electromagnetic induction: from Faraday’s and Henry’s foundational discoveries and flux linkage calculations to motional Lorentz electromotive force, energy conservation, self and mutual inductance, and alternating current generation.',
  readTime: '65 min',
  conceptsCount: 7
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'discovery-faraday-henry',
    number: '01',
    title: 'Discovery of Electromagnetic Induction',
    shortTitle: 'Faraday & Henry',
    description: 'Pioneering experiments with coils, moving magnets, and transient currents; foundational observations that changing magnetic flux generates electromotive force without chemical batteries.',
    duration: '8 min',
    difficulty: 'Foundational',
    keyEquation: '\\mathcal{E} \\propto -\\frac{d\\Phi_B}{dt}',
    readTime: '8 min'
  },
  {
    id: 'magnetic-flux',
    number: '02',
    title: 'Magnetic Flux and Flux Linkage',
    shortTitle: 'Magnetic Flux',
    description: 'Quantitative definition of magnetic flux over oriented planar and curved surfaces, area vectors, angle conventions, dimensional analysis, and multi-turn flux linkage.',
    duration: '9 min',
    difficulty: 'Foundational',
    keyEquation: '\\Phi_B = \\int_S \\vec{B} \\cdot d\\vec{A} = BA\\cos\\theta, \\quad \\lambda = N\\Phi_B',
    readTime: '9 min'
  },
  {
    id: 'faradays-law',
    number: '03',
    title: 'Faraday’s Law and Induced EMF',
    shortTitle: 'Faraday’s Law',
    description: 'Quantitative formulation of Faraday’s law, instantaneous vs average EMF, the three canonical methods of flux alteration, and time-dependent polynomial and harmonic flux analysis.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: '\\mathcal{E} = -\\frac{d\\lambda}{dt} = -N\\frac{d\\Phi_B}{dt}',
    readTime: '10 min'
  },
  {
    id: 'lenzs-law-energy',
    number: '04',
    title: 'Direction of Induction and Energy Conservation',
    shortTitle: 'Lenz’s Law',
    description: 'Lenz’s law as a mandatory consequence of the first and second laws of thermodynamics, polarity determination rules, mechanical opposing forces, and macroscopic eddy current damping.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: '\\oint \\vec{E} \\cdot d\\vec{\\ell} = -\\frac{d\\Phi_B}{dt}, \\quad \\vec{F}_{\\text{drag}} = -\\gamma \\vec{v}',
    readTime: '10 min'
  },
  {
    id: 'motional-emf',
    number: '05',
    title: 'Motional EMF and Magnetic Forces',
    shortTitle: 'Motional EMF',
    description: 'Microscopic Lorentz force origin on conduction electrons, straight rod translation, sliding rails system, mechanical-to-electrical energy balance (P_mech = P_elec), and rotating rod/disc geometry.',
    duration: '10 min',
    difficulty: 'Core',
    keyEquation: '\\mathcal{E} = B\\ell v, \\quad \\mathcal{E}_{\\text{rot}} = \\frac{1}{2}B\\omega\\ell^2, \\quad P_{\\text{mech}} = \\frac{B^2\\ell^2 v^2}{R} = I^2 R',
    readTime: '10 min'
  },
  {
    id: 'inductance',
    number: '06',
    title: 'Self-Inductance, Mutual Inductance and Stored Energy',
    shortTitle: 'Inductance',
    description: 'Electromagnetic inertia, self-inductance of solenoids, magnetic back-EMF, stored magnetic energy in magnetic fields, mutual inductance coefficients, and series RL transient response.',
    duration: '10 min',
    difficulty: 'Advanced',
    keyEquation: 'L = \\mu_0\\mu_r\\frac{N^2 A}{\\ell}, \\quad U_B = \\frac{1}{2}LI^2, \\quad M = k\\sqrt{L_1 L_2}, \\quad \\tau = \\frac{L}{R}',
    readTime: '10 min'
  },
  {
    id: 'ac-generator',
    number: '07',
    title: 'The Alternating Current Generator',
    shortTitle: 'AC Generator',
    description: 'Mechanical-to-electrical energy conversion via armature rotation in uniform magnetic fields, slip rings vs commutators, phase orthogonality of flux and EMF, peak vs RMS values, and load torque.',
    duration: '8 min',
    difficulty: 'Core',
    keyEquation: '\\mathcal{E}(t) = NBA\\omega\\sin(\\omega t) = \\mathcal{E}_0\\sin(\\omega t), \\quad \\mathcal{E}_{\\text{rms}} = \\frac{\\mathcal{E}_0}{\\sqrt{2}}',
    readTime: '8 min'
  }
];

export interface FormulaItem {
  id: string;
  name: string;
  formula: string;
  description: string;
  variables: string;
  category: 'Flux & Faraday' | 'Motional EMF' | 'Inductance' | 'AC Generator';
}

export const FORMULAS: FormulaItem[] = [
  {
    id: 'flux-definition',
    name: 'Magnetic Flux (Uniform Field)',
    formula: '\\Phi_B = \\vec{B} \\cdot \\vec{A} = BA\\cos\\theta',
    category: 'Flux & Faraday',
    description: 'Flux of uniform magnetic field B through flat area A, where θ is angle between field vector and surface normal vector n̂.',
    variables: 'B: magnetic field (T), A: loop area (m²), θ: angle with area normal'
  },
  {
    id: 'flux-linkage',
    name: 'Total Flux Linkage',
    formula: '\\lambda = N\\Phi_B = NBA\\cos\\theta',
    category: 'Flux & Faraday',
    description: 'Total magnetic flux linked through an N-turn tightly wound coil with identical turns.',
    variables: 'N: number of turns, λ: flux linkage (Wb-turns)'
  },
  {
    id: 'faraday-law-scalar',
    name: 'Faraday’s Law of Electromagnetic Induction',
    formula: '\\mathcal{E} = -N\\frac{d\\Phi_B}{dt} = -\\frac{d\\lambda}{dt}',
    category: 'Flux & Faraday',
    description: 'Induced electromotive force equals the negative time rate of change of total magnetic flux linkage.',
    variables: 'E: induced EMF (V), dΦ/dt: rate of change of flux (Wb/s)'
  },
  {
    id: 'faraday-avg-emf',
    name: 'Average Induced EMF',
    formula: '\\mathcal{E}_{\\text{avg}} = -N\\frac{\\Delta\\Phi_B}{\\Delta t}',
    category: 'Flux & Faraday',
    description: 'Time-averaged EMF induced over a macroscopic time interval Δt.',
    variables: 'ΔΦ: total flux change, Δt: elapsed time interval'
  },
  {
    id: 'induced-charge',
    name: 'Total Induced Charge',
    formula: '\\Delta q = \\int I\\,dt = \\frac{N|\\Delta\\Phi_B|}{R}',
    category: 'Flux & Faraday',
    description: 'Total charge transported through a circuit of resistance R during flux change. Completely independent of the time interval Δt!',
    variables: 'Δq: net charge transferred (C), R: circuit resistance (Ω)'
  },
  {
    id: 'motional-emf-straight',
    name: 'Translational Motional EMF',
    formula: '\\mathcal{E} = B\\ell v',
    category: 'Motional EMF',
    description: 'EMF generated across ends of a straight conductor of length ℓ translating with speed v perpendicular to uniform magnetic field B.',
    variables: 'B: magnetic field (T), ℓ: conductor length (m), v: speed (m/s)'
  },
  {
    id: 'motional-emf-vector',
    name: 'Generalized Motional EMF',
    formula: '\\mathcal{E} = \\int (\\vec{v} \\times \\vec{B}) \\cdot d\\vec{\\ell}',
    category: 'Motional EMF',
    description: 'Line integral of magnetic Lorentz force per unit charge along an arbitrary moving conductor contour.',
    variables: 'v: local velocity, B: magnetic field, dℓ: line element'
  },
  {
    id: 'rotational-motional-emf',
    name: 'Rotational Motional EMF (Rod / Disc)',
    formula: '\\mathcal{E}_{\\text{rot}} = \\frac{1}{2}B\\omega\\ell^2',
    category: 'Motional EMF',
    description: 'EMF between the pivot and free tip of a rod (or center and rim of a circular disc of radius ℓ) rotating at angular speed ω in perpendicular field B.',
    variables: 'ω: angular velocity (rad/s), ℓ: radius or rod length (m)'
  },
  {
    id: 'rails-magnetic-force',
    name: 'Magnetic Retarding Force on Sliding Rod',
    formula: 'F_B = I\\ell B = \\frac{B^2\\ell^2 v}{R}',
    category: 'Motional EMF',
    description: 'Opposing magnetic Lorentz drag force acting on a conducting rod sliding across rails with closed loop resistance R.',
    variables: 'F_B: retarding magnetic force (N), R: loop resistance (Ω)'
  },
  {
    id: 'rails-power-balance',
    name: 'Motional Mechanical-Electrical Power Balance',
    formula: 'P_{\\text{mech}} = F_{\\text{ext}}v = \\frac{B^2\\ell^2 v^2}{R} = I^2 R = P_{\\text{elec}}',
    category: 'Motional EMF',
    description: 'Demonstration of energy conservation: external mechanical power supplied equals instantaneous Joule thermal dissipation.',
    variables: 'P_mech: mechanical power input, P_elec: Joule heat rate (W)'
  },
  {
    id: 'self-inductance-def',
    name: 'Self-Inductance Definition',
    formula: 'L = \\frac{N\\Phi_B}{I} = \\frac{\\lambda}{I}',
    category: 'Inductance',
    description: 'Ratio of total magnetic flux linkage of a circuit to the current carrying that flux.',
    variables: 'L: self-inductance (H), I: electric current (A)'
  },
  {
    id: 'self-induced-back-emf',
    name: 'Self-Induced Back EMF',
    formula: '\\mathcal{E}_L = -L\\frac{dI}{dt}',
    category: 'Inductance',
    description: 'Back-EMF generated by an inductor opposing the instantaneous rate of current change.',
    variables: 'E_L: self-induced voltage (V), dI/dt: rate of current change'
  },
  {
    id: 'solenoid-inductance',
    name: 'Self-Inductance of a Long Solenoid',
    formula: 'L = \\mu_0\\mu_r\\frac{N^2 A}{\\ell} = \\mu_0\\mu_r n^2 A\\ell',
    category: 'Inductance',
    description: 'Inductance of a long cylindrical solenoid with total turns N (or turn density n = N/ℓ), cross-sectional area A, and core relative permeability μ_r.',
    variables: 'μ_0: 4π×10⁻⁷ H/m, μ_r: core permeability, n: N/ℓ'
  },
  {
    id: 'mutual-inductance-def',
    name: 'Mutual Inductance',
    formula: 'M = \\frac{N_2\\Phi_{21}}{I_1}, \\quad \\mathcal{E}_2 = -M\\frac{dI_1}{dt}',
    category: 'Inductance',
    description: 'Flux linkage in secondary coil due to primary current I_1, and corresponding mutually induced EMF.',
    variables: 'M: mutual inductance (H), E_2: secondary induced EMF (V)'
  },
  {
    id: 'coaxial-solenoids-mutual',
    name: 'Mutual Inductance of Coaxial Solenoids',
    formula: 'M = \\mu_0\\mu_r n_1 n_2 \\pi r_1^2 \\ell',
    category: 'Inductance',
    description: 'Mutual inductance of two concentric coaxial solenoids of length ℓ, where inner solenoid has radius r_1 and turn density n_1.',
    variables: 'r_1: radius of inner solenoid (m), n_1, n_2: turn densities'
  },
  {
    id: 'coupling-coefficient',
    name: 'Coupling Coefficient',
    formula: 'M = k\\sqrt{L_1 L_2} \\quad (0 \\le k \\le 1)',
    category: 'Inductance',
    description: 'Measure of magnetic flux linking two coils. k = 1 represents ideal tight coupling; k = 0 represents orthogonal/isolated coils.',
    variables: 'k: dimensionless coupling factor (0 to 1)'
  },
  {
    id: 'magnetic-energy-inductor',
    name: 'Stored Magnetic Energy in Inductor',
    formula: 'U_B = \\frac{1}{2}LI^2',
    category: 'Inductance',
    description: 'Work done against self-induced back-EMF to establish current I, stored in the magnetic field of the inductor.',
    variables: 'U_B: magnetic potential energy (J), L: inductance (H)'
  },
  {
    id: 'magnetic-energy-density',
    name: 'Magnetic Energy Density',
    formula: 'u_B = \\frac{B^2}{2\\mu_0\\mu_r}',
    category: 'Inductance',
    description: 'Energy stored per unit volume in a magnetic field B.',
    variables: 'u_B: volumetric energy density (J/m³)'
  },
  {
    id: 'rl-time-constant',
    name: 'RL Circuit Time Constant',
    formula: '\\tau = \\frac{L}{R}',
    category: 'Inductance',
    description: 'Characteristic time for current in series RL circuit to reach ~63.2% of steady-state value during growth, or decay to ~36.8%.',
    variables: 'τ: inductive time constant (s), L: inductance, R: resistance'
  },
  {
    id: 'rl-current-growth',
    name: 'RL Current Growth Transient',
    formula: 'I(t) = \\frac{\\mathcal{E}}{R}\\left(1 - e^{-t/\\tau}\\right)',
    category: 'Inductance',
    description: 'Current as a function of time after closing switch on a DC source with series R and L.',
    variables: 'E/R: steady-state current I_0, e: base of natural logarithm'
  },
  {
    id: 'generator-emf-instantaneous',
    name: 'AC Generator Instantaneous EMF',
    formula: '\\mathcal{E}(t) = NBA\\omega\\sin(\\omega t) = \\mathcal{E}_0\\sin(\\omega t)',
    category: 'AC Generator',
    description: 'Instantaneous EMF produced by N-turn coil of area A rotating at angular speed ω in uniform magnetic field B.',
    variables: 'E_0: peak voltage (V), ω: angular frequency (rad/s)'
  },
  {
    id: 'generator-peak-rms',
    name: 'Peak and RMS Electromotive Force',
    formula: '\\mathcal{E}_0 = NBA\\omega, \\quad \\mathcal{E}_{\\text{rms}} = \\frac{\\mathcal{E}_0}{\\sqrt{2}} \\approx 0.707\\,\\mathcal{E}_0',
    category: 'AC Generator',
    description: 'Peak amplitude and effective root-mean-square voltage delivered to an external resistive circuit.',
    variables: 'E_rms: RMS root-mean-square voltage (V)'
  }
];

export interface PracticeQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Medium' | 'Hard';
  topic: string;
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'emi-q1',
    question: 'A copper ring is held horizontally and a bar magnet is dropped vertically through the center of the ring with its North pole pointing downward. As the magnet enters the ring, its acceleration is a_1, and as it exits from the bottom of the ring, its acceleration is a_2. If g is the acceleration due to gravity, which relation is correct?',
    options: [
      'a_1 < g and a_2 < g',
      'a_1 < g and a_2 > g',
      'a_1 > g and a_2 < g',
      'a_1 = g and a_2 = g'
    ],
    correctIndex: 0,
    explanation: 'By Lenz\'s law, as the North pole approaches the ring, the induced current produces an upward North pole that repels the magnet, resulting in an upward magnetic force F_B, so a_1 = g - F_B/m < g. As the magnet exits with its South pole receding downward, the induced current reverses to create an upward North pole that attracts the receding South pole, again exerting an upward magnetic force F_B\', so a_2 = g - F_B\'/m < g. In both cases, the induced magnetic force always opposes relative motion, so the downward acceleration is strictly less than g at both entry and exit.',
    difficulty: 'Medium',
    topic: 'Lenz’s Law & Energy Conservation'
  },
  {
    id: 'emi-q2',
    question: 'A circular coil of 50 turns and radius 10 cm has a total resistance of 4 Ω. It is placed with its plane perpendicular to a uniform magnetic field of 0.8 T. If the coil is flipped through 180° in 0.2 s, what is the total charge that flows through the cross-section of the wire?',
    options: [
      '0.20 C',
      '0.314 C',
      '0.628 C',
      '0.785 C'
    ],
    correctIndex: 2,
    explanation: 'Area A = π r^2 = π (0.1)^2 = 0.01π m^2. Initial flux per turn Φ_1 = B A = (0.8)(0.01π) = 0.008π Wb. After a 180° flip, the normal is antiparallel, so Φ_2 = -0.008π Wb. Net change in flux per turn ΔΦ_B = |Φ_2 - Φ_1| = 2 B A = 0.016π Wb. Total induced charge Δq = N |ΔΦ_B| / R = (50 × 0.016π) / 4 = 0.8π / 4 = 0.2π ≈ 0.6283 C. Note that induced charge is completely independent of the flip time (0.2 s)!',
    difficulty: 'Medium',
    topic: 'Faraday’s Law & Induced Charge'
  },
  {
    id: 'emi-q3',
    question: 'A metal rod of length L is rotated at a constant angular velocity ω about an axis perpendicular to the rod passing through a point at distance L/3 from one end. A uniform magnetic field B acts parallel to the axis of rotation. The potential difference developed between the two ends of the rod is:',
    options: [
      '(1/2) B ω L^2',
      '(1/6) B ω L^2',
      '(1/9) B ω L^2',
      '(1/3) B ω L^2'
    ],
    correctIndex: 1,
    explanation: 'Let the pivot be O at x = 0. The short segment extends from x = -L/3 to 0 and the long segment extends from x = 0 to +2L/3. The potential at any radial coordinate r relative to the pivot O is V(r) - V(O) = (1/2) B ω r^2. Therefore, V_long - V(O) = (1/2) B ω (2L/3)^2 = (2/9) B ω L^2. For the short end: V_short - V(O) = (1/2) B ω (-L/3)^2 = (1/18) B ω L^2. Since both tips are at higher potential than the pivot, the potential difference between the two ends is |V_long - V_short| = [(2/9) - (1/18)] B ω L^2 = (3/18) B ω L^2 = (1/6) B ω L^2.',
    difficulty: 'Hard',
    topic: 'Rotational Motional EMF'
  },
  {
    id: 'emi-q4',
    question: 'A long solenoid of radius R_1 with n_1 turns per unit length is surrounded coaxially by another solenoid of radius R_2 (where R_2 > R_1) with n_2 turns per unit length. The length of the system is ℓ. What is the mutual inductance M of this pair of solenoids?',
    options: [
      'μ_0 n_1 n_2 π R_1^2 ℓ',
      'μ_0 n_1 n_2 π R_2^2 ℓ',
      'μ_0 n_1 n_2 π (R_2^2 - R_1^2) ℓ',
      'μ_0 (n_1 + n_2) π R_1 R_2 ℓ'
    ],
    correctIndex: 0,
    explanation: 'When a current I_1 passes through the inner solenoid, it produces an internal magnetic field B_1 = μ_0 n_1 I_1. This field is confined to the cross-sectional area A_1 = π R_1^2 of the inner solenoid; the field outside the inner solenoid is virtually zero. Therefore, the magnetic flux through each turn of the outer solenoid is Φ_{21} = B_1 A_1 = μ_0 n_1 I_1 (π R_1^2). Total flux linkage in outer solenoid (which has N_2 = n_2 ℓ turns) is λ_2 = N_2 Φ_{21} = (n_2 ℓ)(μ_0 n_1 I_1 π R_1^2). Hence, mutual inductance M = λ_2 / I_1 = μ_0 n_1 n_2 π R_1^2 ℓ. Note that the smaller radius R_1 always dictates the mutual flux!',
    difficulty: 'Hard',
    topic: 'Mutual Inductance'
  },
  {
    id: 'emi-q5',
    question: 'An inductor of inductance L = 2 H and resistance R = 10 Ω is connected across a 50 V DC battery at t = 0. What is the rate of increase of current (dI/dt) at the instant when the current has reached 2 A?',
    options: [
      '25 A/s',
      '15 A/s',
      '10 A/s',
      '5 A/s'
    ],
    correctIndex: 1,
    explanation: 'Applying Kirchhoff’s loop rule around the series RL circuit: V_0 - I R - L (dI/dt) = 0. Rearranging gives L (dI/dt) = V_0 - I R. When I = 2 A: L (dI/dt) = 50 - (2)(10) = 50 - 20 = 30 V. Therefore, dI/dt = 30 / L = 30 / 2 = 15 A/s.',
    difficulty: 'Medium',
    topic: 'RL Circuit Transients'
  }
];
