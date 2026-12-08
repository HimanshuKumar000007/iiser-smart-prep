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
  visualizerKey: 'EnergyBandGapVisualizer' | 'PNJunctionDepletionVisualizer' | 'DiodeIVCharacteristicsVisualizer' | 'HalfAndFullWaveRectifierVisualizer';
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
  category: 'Band Theory & Materials' | 'Carrier Concentrations' | 'Junction & Diode Dynamics' | 'Rectification Circuits';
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
    title: 'Solid State Band Theory & Doped Semiconductors',
    shortDesc: 'Energy band gaps, intrinsic thermal carrier generation, donor/acceptor doping, and electrical neutrality',
    accentColor: '#10B981',
    borderColor: '#059669'
  },
  {
    id: 'stream_b',
    title: 'Junction Physics, Diode Dynamics & Rectification',
    shortDesc: 'Depletion layer, barrier potential, forward/reverse bias characteristics, and half/full-wave power rectification',
    accentColor: '#38BDF8',
    borderColor: '#0284C7'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Classification of Conductors, Insulators and Semiconductors',
    shortTitle: 'Material Classification',
    description: 'Energy band formation in solids, valence band (VB), conduction band (CB), forbidden energy gap E_g (Silicon 1.12 eV, Germanium 0.66 eV), electrical resistivity, and negative temperature coefficient of resistance in semiconductors.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: 'E_g = E_C - E_V, \\quad \\rho = \\rho_0 e^{E_g / (2 k_B T)} \\implies \\frac{d\\rho}{dT} < 0',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'EnergyBandGapVisualizer',
    corePrinciples: [
      'Metals have zero band gap (overlapping conduction and valence bands or partially filled valence bands).',
      'Semiconductors have small band gaps (E_g < 3 eV): Si has 1.12 eV; Ge has 0.66 eV at 300 K.',
      'Insulators have wide band gaps (E_g > 3 eV, e.g. Diamond E_g ≈ 5.4 eV).',
      'Semiconductors have a negative temperature coefficient of resistance (resistivity drops exponentially as T rises).'
    ],
    pitfalls: [
      'Assuming semiconductors conduct at 0 K (at 0 K, pure semiconductors are perfect insulators!).',
      'Confusing Germanium and Silicon knee voltages and band gaps (Ge has smaller E_g = 0.66 eV; Si has E_g = 1.12 eV).'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'Energy Band Gaps',
        shortCue: 'Metals (E_g=0), Semiconductors (<3 eV), Insulators (>3 eV)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'E_g = E_C - E_V'
      },
      {
        id: 'c1-2',
        title: 'Temperature Dependence of Resistivity',
        shortCue: 'Semiconductors: dρ/dT < 0; Metals: dρ/dT > 0',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Intrinsic Semiconductors',
    shortTitle: 'Intrinsic Semiconductors',
    description: 'Pure tetravalent crystal lattice (Silicon and Germanium), covalent bonding, thermal generation of electron-hole pairs, intrinsic carrier equality n_e = n_h = n_i, the mass-action law n_e n_h = n_i², and total current density J = e n_i (μ_e + μ_h) E.',
    streamId: 'stream_a',
    iconName: 'Atom',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: 'n_e = n_h = n_i, \\quad n_e n_h = n_i^2, \\quad \\sigma = e n_i (\\mu_e + \\mu_h)',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'EnergyBandGapVisualizer',
    corePrinciples: [
      'Pure semiconductor has an exact 1:1 balance between free conduction electrons and valence holes: n_e = n_h = n_i.',
      'A hole behaves physically as an effective positive charge +e with effective mass and mobility μ_h.',
      'Electron mobility is strictly greater than hole mobility in the same material: μ_e > μ_h.',
      'Total current is the sum of electron and hole currents: I = I_e + I_h.'
    ],
    pitfalls: [
      'Assuming holes exist in the conduction band (holes exist strictly in the valence band).',
      'Thinking electron and hole mobilities are identical (electrons in conduction band move faster than holes hopping in valence band).'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Electron-Hole Generation & Equality',
        shortCue: 'n_e = n_h = n_i in pure crystal',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'n_e = n_h = n_i'
      },
      {
        id: 'c2-2',
        title: 'Total Electrical Conductivity',
        shortCue: 'σ = e n_i (μ_e + μ_h), I = I_e + I_h',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sigma = e n_i (\\mu_e + \\mu_h)'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Extrinsic Semiconductors',
    shortTitle: 'Extrinsic Semiconductors',
    description: 'Doping of pure semiconductors: pentavalent donors (P, As, Sb) forming n-type (n_e >> n_h), trivalent acceptors (B, Al, In) forming p-type (n_h >> n_e), donor/acceptor discrete levels in the forbidden gap, and crystal electrical neutrality.',
    streamId: 'stream_a',
    iconName: 'Cpu',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: 'n_e n_h = n_i^2, \\quad \\text{n-type: } n_e \\approx N_D \\gg n_h, \\quad \\text{p-type: } n_h \\approx N_A \\gg n_e',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'EnergyBandGapVisualizer',
    corePrinciples: [
      'n-type: Doped with pentavalent donor atoms (P, As, Sb); majority carriers are electrons (n_e ≈ N_D); donor level sits ~0.05 eV below CB.',
      'p-type: Doped with trivalent acceptor atoms (B, Al, In); majority carriers are holes (n_h ≈ N_A); acceptor level sits ~0.05 eV above VB.',
      'Mass action law n_e n_h = n_i² holds strictly at thermal equilibrium for both intrinsic and extrinsic semiconductors!',
      'Bulk doped semiconductors remain completely electrically neutral (net charge = 0).'
    ],
    pitfalls: [
      'Believing n-type semiconductors carry a net negative charge and p-type carry a net positive charge (both are strictly electrically neutral!).',
      'Thinking doping increases both electrons and holes simultaneously (by mass-action law n_e n_h = n_i², increasing majority carriers drastically suppresses minority carriers).'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Doping Mechanisms & Types',
        shortCue: 'n-type (Pentavalent donors), p-type (Trivalent acceptors)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'n_e \\approx N_D \\quad \\text{or} \\quad n_h \\approx N_A'
      },
      {
        id: 'c3-2',
        title: 'Mass-Action Law & Neutrality',
        shortCue: 'n_e · n_h = n_i², Net crystal charge is strictly ZERO',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'n_e n_h = n_i^2'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'The p–n Junction',
    shortTitle: 'The p–n Junction',
    description: 'Formation of p-n junction in single crystal, carrier diffusion across concentration gradients, uncompensated space charge depletion layer, built-in electric field E_bi from n to p, dynamic balance of diffusion and drift currents, and barrier potential V_0.',
    streamId: 'stream_b',
    iconName: 'Zap',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    readTabConceptIndex: 3,
    keyFormula: 'V_0 = \\frac{k_B T}{e}\\ln\\left(\\frac{N_A N_D}{n_i^2}\\right), \\quad V_0 \\approx 0.7\\text{ V (Si)}, \\quad 0.3\\text{ V (Ge)}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'PNJunctionDepletionVisualizer',
    corePrinciples: [
      'Holes diffuse from p to n; electrons diffuse from n to p due to steep concentration gradients.',
      'Leaves behind uncompensated negative acceptor ions on p-side and positive donor ions on n-side, forming the depletion layer.',
      'Depletion region is completely devoid of free mobile charge carriers.',
      'Built-in electric field points from positive donor ions (n-side) to negative acceptor ions (p-side), opposing further diffusion until equilibrium.'
    ],
    pitfalls: [
      'Assuming the depletion layer has free electrons and holes; it contains ONLY immobile uncompensated dopant ions.',
      'Reversing the direction of built-in field (E_bi points strictly from n-region to p-region).'
    ],
    subConcepts: [
      {
        id: 'c4-1',
        title: 'Depletion Layer & Built-in Field',
        shortCue: 'Immobile ions create barrier potential V_0 and field from n to p',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c4-2',
        title: 'Diffusion vs Drift Equilibrium',
        shortCue: 'Net current I = I_diffusion - I_drift = 0 at equilibrium',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'I_{\\text{diffusion}} = I_{\\text{drift}}'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Semiconductor Diode',
    shortTitle: 'Semiconductor Diode',
    description: 'Anode and cathode terminals, forward bias mechanism (barrier reduced V_0 - V, depletion narrows, exponential majority injection), reverse bias mechanism (barrier increased V_0 + V, depletion widens, reverse saturation current I_s), V-I characteristics, knee voltage, and dynamic resistance.',
    streamId: 'stream_b',
    iconName: 'Activity',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.12)',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    readTabConceptIndex: 4,
    keyFormula: 'I = I_s \\left( e^{e V / (\\eta k_B T)} - 1 \\right), \\quad r_d = \\frac{\\Delta V}{\\Delta I}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'DiodeIVCharacteristicsVisualizer',
    corePrinciples: [
      'Forward bias: p-side connected to positive battery terminal, n-side to negative; barrier potential reduces to (V_0 - V); depletion layer narrows; large current flows above knee voltage.',
      'Reverse bias: p-side connected to negative, n-side to positive; barrier increases to (V_0 + V); depletion layer widens; only tiny temperature-dependent reverse saturation current I_s flows.',
      'Knee / Cut-in voltage: ~ 0.7 V for Silicon; ~ 0.3 V for Germanium.',
      'Dynamic (AC) resistance r_d = ΔV / ΔI is small in forward bias (~ 10–30 Ω) and huge in reverse bias (> 1 MΩ).'
    ],
    pitfalls: [
      'Confusing static resistance R = V/I with dynamic resistance r_d = ΔV / ΔI.',
      'Thinking reverse saturation current depends on applied reverse voltage (I_s is independent of V, but doubles every 10°C rise in temperature).'
    ],
    subConcepts: [
      {
        id: 'c5-1',
        title: 'Forward vs Reverse Biasing',
        shortCue: 'Forward lowers barrier (V_0 - V); reverse raises barrier (V_0 + V)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'V_{\\text{eff}} = V_0 \\mp V'
      },
      {
        id: 'c5-2',
        title: 'V-I Characteristics & Dynamic Resistance',
        shortCue: 'Knee voltage (0.7V Si, 0.3V Ge), r_d = ΔV / ΔI',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'r_d = \\frac{\\Delta V}{\\Delta I}'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Application of Junction Diode as a Rectifier',
    shortTitle: 'Diode Rectification',
    description: 'Conversion of bidirectional AC into unidirectional pulsating DC: half-wave rectifier (1 diode, V_dc = V_m/π, ripple frequency f), full-wave center-tapped and bridge rectifiers (2 or 4 diodes, V_dc = 2V_m/π, ripple frequency 2f), capacitor smoothing filter, and ripple factor.',
    streamId: 'stream_b',
    iconName: 'Sliders',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.12)',
    borderColor: 'rgba(139, 92, 246, 0.35)',
    readTabConceptIndex: 5,
    keyFormula: 'V_{\\text{dc}} = \\frac{2V_m}{\\pi} \\text{ (Full)}, \\quad \\eta_{\\max} = 81.2\\% \\text{ (Full)} \\quad \\text{vs.} \\quad 40.6\\% \\text{ (Half)}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'HalfAndFullWaveRectifierVisualizer',
    corePrinciples: [
      'Rectification utilizes unidirectional conductivity: diode conducts with low resistance during positive half-cycle and blocks during negative half-cycle.',
      'Half-wave rectifier: Output ripple frequency equals input AC frequency (f_ripple = f = 50 Hz); max efficiency η = 40.6%.',
      'Full-wave rectifier: Output ripple frequency is twice the input AC frequency (f_ripple = 2f = 100 Hz); max efficiency η = 81.2%.',
      'Capacitor filter: Shunt capacitor across load charges to peak voltage V_m and discharges slowly during valleys, smoothing pulsating DC.'
    ],
    pitfalls: [
      'Confusing full-wave ripple frequency (2f) with half-wave ripple frequency (f). For 50 Hz mains, full-wave ripple is 100 Hz!',
      'Thinking half-wave efficiency is 50% (it is 40.6% due to Fourier form factors).'
    ],
    subConcepts: [
      {
        id: 'c6-1',
        title: 'Half-Wave & Full-Wave Topologies',
        shortCue: 'Half-wave: f_ripple = f, η = 40.6%; Full-wave: f_ripple = 2f, η = 81.2%',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'f_{\\text{ripple, full}} = 2f'
      },
      {
        id: 'c6-2',
        title: 'Capacitor Filter & DC Smoothing',
        shortCue: 'Shunt capacitor charges to V_m, reduces ripple factor r',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'r = \\frac{1}{4\\sqrt{3} f C R_L}'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Intrinsic Carrier Balance & Mass-Action Law',
    category: 'Carrier Concentrations',
    latex: 'n_e = n_h = n_i \\quad (\\text{pure}), \\quad n_e n_h = n_i^2 \\quad (\\text{doped at equilibrium})',
    variables: 'n_e = electron concentration, n_h = hole concentration, n_i = intrinsic carrier concentration',
    conditions: 'Thermal equilibrium in non-degenerate semiconductors',
    trap: 'Mass-action law holds for BOTH intrinsic and extrinsic semiconductors'
  },
  {
    id: 'f2',
    name: 'Total Electrical Conductivity',
    category: 'Carrier Concentrations',
    latex: '\\sigma = e (n_e \\mu_e + n_h \\mu_h) = \\frac{1}{\\rho}',
    variables: 'σ = conductivity (S/m), e = elementary charge, μ_e, μ_h = mobilities, ρ = resistivity',
    conditions: 'Drift transport under low applied electric field',
    trap: 'For intrinsic: σ = e n_i(μ_e + μ_h); for n-type: σ ≈ e N_D μ_e; for p-type: σ ≈ e N_A μ_h'
  },
  {
    id: 'f3',
    name: 'Extrinsic Majority & Minority Densities',
    category: 'Carrier Concentrations',
    latex: '\\text{n-type: } n_e \\approx N_D, \\quad n_h = \\frac{n_i^2}{N_D}; \\quad \\text{p-type: } n_h \\approx N_A, \\quad n_e = \\frac{n_i^2}{N_A}',
    variables: 'N_D = donor concentration, N_A = acceptor concentration',
    conditions: 'Complete ionization of dopant impurities at room temperature',
    trap: 'Do not forget that minority carrier concentration is inversely proportional to dopant density'
  },
  {
    id: 'f4',
    name: 'Built-in Junction Barrier Potential',
    category: 'Junction & Diode Dynamics',
    latex: 'V_0 = \\frac{k_B T}{e}\\ln\\left(\\frac{N_A N_D}{n_i^2}\\right) \\approx 0.7\\text{ V (Si)}, \\quad 0.3\\text{ V (Ge)}',
    variables: 'V_0 = contact / barrier potential, k_B T / e = thermal voltage V_T ≈ 26 mV at 300 K',
    conditions: 'Abrupt step p-n junction at thermal equilibrium',
    trap: 'Barrier potential cannot be measured directly with an external voltmeter due to contact potentials'
  },
  {
    id: 'f5',
    name: 'Shockley Ideal Diode Equation',
    category: 'Junction & Diode Dynamics',
    latex: 'I = I_s \\left( e^{V / (\\eta V_T)} - 1 \\right), \\quad V_T = \\frac{k_B T}{e}',
    variables: 'I = diode current, I_s = reverse saturation current, η = ideality factor (1 for Ge, ~2 for Si)',
    conditions: 'Low-level carrier injection',
    trap: 'For V < 0 by more than a few V_T, the exponential term vanishes and current saturates at -I_s'
  },
  {
    id: 'f6',
    name: 'Dynamic AC Resistance of Diode',
    category: 'Junction & Diode Dynamics',
    latex: 'r_d = \\frac{\\Delta V}{\\Delta I} = \\frac{\\eta V_T}{I + I_s} \\approx \\frac{\\eta (26\\text{ mV})}{I_{\\text{mA}}}',
    variables: 'r_d = dynamic / incremental resistance in ohms',
    conditions: 'Small-signal AC superimposed on DC operating point',
    trap: 'Dynamic resistance r_d is NOT equal to DC resistance R = V/I'
  },
  {
    id: 'f7',
    name: 'Half-Wave Rectifier DC Voltage & Efficiency',
    category: 'Rectification Circuits',
    latex: 'V_{\\text{dc}} = \\frac{V_m}{\\pi} \\approx 0.318 V_m, \\quad I_{\\text{dc}} = \\frac{I_m}{\\pi}, \\quad \\eta_{\\max} = \\frac{4}{\\pi^2} \\approx 40.6\\%',
    variables: 'V_m = peak secondary voltage, I_m = peak current, η = conversion efficiency',
    conditions: 'Ideal diode (zero forward resistance, zero knee voltage)',
    trap: 'Output ripple frequency equals input AC frequency: f_ripple = f'
  },
  {
    id: 'f8',
    name: 'Full-Wave Rectifier DC Voltage & Efficiency',
    category: 'Rectification Circuits',
    latex: 'V_{\\text{dc}} = \\frac{2V_m}{\\pi} \\approx 0.636 V_m, \\quad I_{\\text{dc}} = \\frac{2I_m}{\\pi}, \\quad \\eta_{\\max} = \\frac{8}{\\pi^2} \\approx 81.2\\%',
    variables: 'V_m = peak voltage per half-secondary (center-tap) or full secondary (bridge)',
    conditions: 'Center-tapped transformer with 2 diodes, or bridge with 4 diodes',
    trap: 'Output ripple frequency is TWICE the line frequency: f_ripple = 2f (100 Hz for 50 Hz input)'
  },
  {
    id: 'f9',
    name: 'Rectifier Ripple Factor',
    category: 'Rectification Circuits',
    latex: 'r = \\sqrt{\\left(\\frac{I_{\\text{rms}}}{I_{\\text{dc}}}\\right)^2 - 1}, \\quad r_{\\text{half}} = 1.21, \\quad r_{\\text{full}} = 0.482',
    variables: 'r = ripple factor (measure of AC fluctuation remaining in DC output)',
    conditions: 'Unfiltered resistive load',
    trap: 'Full-wave has lower ripple (0.482 vs 1.21), making it much easier to filter with smaller capacitors'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Module 01 (Band Theory)',
    targetChapter: 'Current Electricity (Chapter 17)',
    relationship: 'Drift Velocity & Resistivity Mechanism',
    takeaway: 'Ohm’s law resistivity ρ = m/(ne²τ) shows why semiconductors have negative dρ/dT: thermal carrier generation n(T) dominates over lattice scattering τ.'
  },
  {
    id: 'b2',
    sourceModule: 'Module 02 (Intrinsic Carriers)',
    targetChapter: 'Thermal Physics (Chapter 11)',
    relationship: 'Boltzmann Thermal Population',
    takeaway: 'Carrier excitation across gap Eg follows Maxwell-Boltzmann tail exp(-Eg / 2kT), explaining exponential conductivity rise with temperature.'
  },
  {
    id: 'b3',
    sourceModule: 'Module 03 (Extrinsic Semiconductors)',
    targetChapter: 'Atoms (Chapter 26)',
    relationship: 'Hydrogenic Impurity Energy Levels',
    takeaway: 'Donor impurity binding energy is calculated using Bohr’s formula scaled down by relative permittivity ε_r² (~ 0.01–0.05 eV).'
  },
  {
    id: 'b4',
    sourceModule: 'Module 04 (p-n Junction)',
    targetChapter: 'Electrostatic Potential & Capacitance (Chapter 16)',
    relationship: 'Depletion Layer as a Voltage-Dependent Capacitor',
    takeaway: 'The depletion region behaves as a parallel-plate dielectric capacitor whose capacitance C_j ∝ 1/√(V_0 + V_R) varies with reverse voltage (varactor diode).'
  },
  {
    id: 'b5',
    sourceModule: 'Module 05 (Diode Dynamics)',
    targetChapter: 'Current Electricity (Chapter 17)',
    relationship: 'Non-Ohmic Conductor Classification',
    takeaway: 'A diode violates Ohm’s law: its V-I curve is non-linear and asymmetric (rectifying), with dynamic resistance r_d = dV/dI depending on operating point.'
  },
  {
    id: 'b6',
    sourceModule: 'Module 06 (Rectification)',
    targetChapter: 'Alternating Current (Chapter 21)',
    relationship: 'AC to DC Conversion & Harmonic Filtering',
    takeaway: 'Capacitor filters exploit AC low reactance X_C = 1/(2πfC) to shunt AC ripple frequencies to ground while passing DC to the load.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'q1',
    question: 'At absolute zero temperature (0 K), a pure intrinsic crystal of silicon behaves as:',
    options: ['A perfect insulator', 'A superconductor', 'A good conductor', 'A metallic resistor'],
    correctIndex: 0,
    explanation: 'At 0 K, thermal energy is zero. All valence electrons are locked in covalent bonds, leaving the conduction band completely empty. Hence, it behaves as a perfect insulator.',
    topicTag: 'Energy Bands'
  },
  {
    id: 'q2',
    question: 'When a pure silicon crystal is doped with a pentavalent impurity like arsenic, the resulting extrinsic semiconductor carries:',
    options: ['Zero net electric charge (neutral)', 'A net negative charge', 'A net positive charge', 'A charge that depends on temperature'],
    correctIndex: 0,
    explanation: 'Although electrons are majority carriers, each donor atom that contributes a free electron also contributes an equal positive nuclear charge. The total positive charge equals total negative charge, so the bulk crystal remains strictly neutral.',
    topicTag: 'Extrinsic Doping'
  },
  {
    id: 'q3',
    question: 'In an unbiased p-n junction at thermal equilibrium, the built-in electric field in the depletion layer is directed:',
    options: ['From n-region to p-region', 'From p-region to n-region', 'Randomly in all directions', 'Perpendicular to the junction plane'],
    correctIndex: 0,
    explanation: 'Electrons diffusing from n to p leave behind uncompensated positive donor ions on the n-side. Holes diffusing from p to n leave negative acceptor ions on the p-side. Electric field lines originate on positive charges and terminate on negative charges, so E_bi points from n to p.',
    topicTag: 'p-n Junction'
  },
  {
    id: 'q4',
    question: 'If the input alternating voltage to a full-wave bridge rectifier has a frequency of 50 Hz, the fundamental ripple frequency in the rectified output is:',
    options: ['100 Hz', '50 Hz', '25 Hz', '200 Hz'],
    correctIndex: 0,
    explanation: 'A full-wave rectifier inverts the negative half-cycles so that two output pulses occur for every full input AC cycle. Hence, output ripple frequency f_ripple = 2 × f_input = 2 × 50 Hz = 100 Hz.',
    topicTag: 'Rectifiers'
  },
  {
    id: 'q5',
    question: 'In a forward-biased p-n junction diode, as the applied voltage is increased beyond the knee voltage, the depletion layer width and the effective barrier potential respectively:',
    options: [
      'Decrease, decrease',
      'Increase, increase',
      'Decrease, increase',
      'Increase, decrease'
    ],
    correctIndex: 0,
    explanation: 'Forward bias applies an external electric field opposing the built-in barrier field. This reduces the effective potential barrier to (V_0 - V) and forces majority carriers into the junction, narrowing the depletion layer width.',
    topicTag: 'Diode Biasing'
  }
];
