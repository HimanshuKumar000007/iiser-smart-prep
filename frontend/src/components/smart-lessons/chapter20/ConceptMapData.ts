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
  readTabConceptIndex: number; // Links directly to the concept in ReadTab
  keyFormula: string;
  examFrequency: 'Very High' | 'High' | 'Medium';
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  visualizerKey: 'FaradayFluxSimulator' | 'LenzLawDirectionVisualizer' | 'MotionalEMFVisualizer' | 'ACGeneratorVisualizer';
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
  category: 'Flux & Faraday' | 'Lenz & Motional' | 'Inductance' | 'AC Generation';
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
    title: 'Foundations of Electromagnetic Induction',
    shortDesc: 'Discovery, Magnetic Flux, Faraday’s Law & Lenz’s Energy Conservation',
    accentColor: '#38BDF8',
    borderColor: '#0284C7'
  },
  {
    id: 'stream_b',
    title: 'Dynamical Electrodynamics & AC Systems',
    shortDesc: 'Motional Lorentz EMF, Self/Mutual Inductance & AC Generators',
    accentColor: '#F59E0B',
    borderColor: '#D97706'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Discovery of Electromagnetic Induction',
    shortTitle: 'Faraday & Henry',
    description: 'Pioneering experiments with relative motion between coils and magnets, proving that changing magnetic fields induce transient electric currents without galvanic cells.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: '\\mathcal{E} \\propto -\\frac{d\\Phi_B}{dt}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'FaradayFluxSimulator',
    corePrinciples: [
      'Steady magnetic fields produce zero EMF in stationary loops.',
      'Relative motion between coil and magnet induces instantaneous galvanometer deflection.',
      'Faster relative motion yields higher magnitude of induced current.'
    ],
    pitfalls: [
      'Assuming magnetic field strength alone produces EMF; only time-variation dΦ/dt creates induced EMF.',
      'Confusing static magnetic force (F = qvB) with non-electrostatic induced electric field (curl E = -dB/dt).'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'Faraday-Henry Coil Experiments',
        shortCue: 'Magnet in/out produces transient deflections',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c1-2',
        title: 'Primary-Secondary Coil Coupling',
        shortCue: 'Current switching in primary induces pulse in secondary',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Magnetic Flux Formalism',
    shortTitle: 'Magnetic Flux',
    description: 'Quantitative measurement of magnetic field lines penetrating an oriented surface area; scalar dot product Φ_B = B·A = BA cos θ.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: '\\Phi_B = \\int \\vec{B} \\cdot d\\vec{A} = B A \\cos\\theta',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'FaradayFluxSimulator',
    corePrinciples: [
      'Scalar quantity measured in Weber (Wb) = Tesla·m².',
      'Flux depends on three distinct variables: magnetic field B, surface area A, and orientation angle θ.',
      'Zero flux occurs when surface plane is parallel to field lines (θ = 90° between normal n̂ and B).'
    ],
    pitfalls: [
      'Measuring θ from loop plane rather than loop normal vector n̂ (cos θ vs sin θ error).',
      'Forgetting total flux linkage in N-turn coil is λ = NΦ_B.'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Scalar Flux Product',
        shortCue: 'Φ_B = BA cos θ, SI unit Weber (Wb)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\Phi_B = B A \\cos\\theta'
      },
      {
        id: 'c2-2',
        title: 'Flux Linkage in Multi-turn Coils',
        shortCue: 'λ = NΦ_B total flux chained through N loops',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lambda = N \\Phi_B'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Faraday’s Law of Induction',
    shortTitle: 'Faraday’s Law',
    description: 'The magnitude of induced EMF in a circuit equals the time rate of change of magnetic flux through the circuit: E = -dΦ_B/dt.',
    streamId: 'stream_a',
    iconName: 'Zap',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: '\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}, \\quad q = \\frac{\\Delta \\Phi}{R}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'FaradayFluxSimulator',
    corePrinciples: [
      'Induced EMF magnitude is proportional to slope |dΦ/dt| on a Φ-t graph.',
      'Total charge flowing through circuit Δq = ΔΦ/R is independent of the rate/time taken!',
      'Induced electric fields are non-conservative: ∮ E·dl = -dΦ/dt ≠ 0.'
    ],
    pitfalls: [
      'Believing charge Δq depends on time; Δq depends solely on total flux change ΔΦ and resistance R.',
      'Neglecting the negative sign representing Lenz’s directional opposition.'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Time-Rate Differential Relation',
        shortCue: 'E = -N (dΦ/dt) instantaneous induced potential',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}'
      },
      {
        id: 'c3-2',
        title: 'Induced Charge Invariance',
        shortCue: 'q = ΔΦ/R independent of duration Δt',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'q = \\frac{\\Delta \\Phi_B}{R}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Lenz’s Law & Energy Conservation',
    shortTitle: 'Lenz’s Law',
    description: 'The polarity of induced electromotive force is always such that it tends to produce a current which opposes the change in magnetic flux that produces it.',
    streamId: 'stream_a',
    iconName: 'Magnet',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    readTabConceptIndex: 3,
    keyFormula: '\\mathcal{E} = -\\frac{d\\Phi_B}{dt}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'LenzLawDirectionVisualizer',
    corePrinciples: [
      'Direct manifestation of Newton’s third law and first law of thermodynamics in electromagnetism.',
      'Approaching North pole induces North polarity (repulsive counter-torque/force).',
      'Receding North pole induces South polarity (attractive counter-force requiring mechanical work).'
    ],
    pitfalls: [
      'Thinking induced current opposes the magnetic field; it opposes the CHANGE in flux, not the field itself!',
      'If Lenz’s law had a positive sign (+dΦ/dt), it would violate conservation of energy by spontaneous runaway acceleration.'
    ],
    subConcepts: [
      {
        id: 'c4-1',
        title: 'Right-Hand Polarity Rule',
        shortCue: 'Clockwise current = S pole, Anticlockwise current = N pole',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c4-2',
        title: 'Eddy Currents & Damping',
        shortCue: 'Circulating currents in bulk conductors produce magnetic braking',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Motional Electromotive Force',
    shortTitle: 'Motional EMF',
    description: 'Electromotive force induced by the movement of a conductor through a stationary magnetic field; microscopic origin in magnetic Lorentz force F = q(v × B).',
    streamId: 'stream_b',
    iconName: 'Activity',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 4,
    keyFormula: '\\mathcal{E} = B v l, \\quad F = \\frac{B^2 l^2 v}{R}, \\quad P = \\frac{B^2 l^2 v^2}{R}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'MotionalEMFVisualizer',
    corePrinciples: [
      'Translating rod: E = Bvl when v, B, and l are mutually perpendicular.',
      'Rotating rod of length L pivoted at one end: E = 1/2 B ω L².',
      'Strict energy equality: Mechanical power input P_mech = F·v equals electrical dissipation P_joule = I²R.'
    ],
    pitfalls: [
      'Using total length instead of effective perpendicular displacement vector between endpoints for non-straight wires.',
      'Confusing rotating rod EMF (1/2 B ω L²) with translating rod (B v L).'
    ],
    subConcepts: [
      {
        id: 'c5-1',
        title: 'Translational Sliding Conductor',
        shortCue: 'E = Bvl, retarding force F = B²l²v/R',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\mathcal{E} = B v l'
      },
      {
        id: 'c5-2',
        title: 'Rotating Rod in Transverse Field',
        shortCue: 'E = (1/2) B ω L² between pivot and rim',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\mathcal{E} = \\frac{1}{2} B \\omega L^2'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Inductance: Self & Mutual',
    shortTitle: 'Inductance',
    description: 'Electrical inertia resisting changes in current; back EMF E = -L(dI/dt) in self-inductance and E2 = -M(dI1/dt) in mutual coupling.',
    streamId: 'stream_b',
    iconName: 'Cpu',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.12)',
    borderColor: 'rgba(139, 92, 246, 0.35)',
    readTabConceptIndex: 5,
    keyFormula: 'L = \\frac{\\mu_0 N^2 A}{l}, \\quad M = \\frac{\\mu_0 N_1 N_2 A}{l}, \\quad U_B = \\frac{1}{2} L I^2',
    examFrequency: 'High',
    difficulty: 'Advanced',
    visualizerKey: 'MotionalEMFVisualizer',
    corePrinciples: [
      'Self-inductance L represents electrical mass; resists both current ramp-up and decay.',
      'Long solenoid: L = μ₀ n² A l = μ₀ N² A / l (scales as N²).',
      'Coupling coefficient k = M / √(L₁ L₂), with maximum k = 1 for tight geometric coupling.',
      'Magnetic field energy density u_B = B² / (2μ₀).'
    ],
    pitfalls: [
      'Assuming L scales linearly with N; it scales quadratically with N².',
      'Forgetting that inductors act as open circuits at t = 0 (sudden switch) and short circuits at t → ∞ (DC steady state).'
    ],
    subConcepts: [
      {
        id: 'c6-1',
        title: 'Self-Inductance & Back EMF',
        shortCue: 'E = -L(dI/dt), L = μ₀ N² A / l',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\mathcal{E} = -L \\frac{dI}{dt}'
      },
      {
        id: 'c6-2',
        title: 'Mutual Inductance & Coupling',
        shortCue: 'M = μ₀ N₁ N₂ A / l, Reciprocity M₁₂ = M₂₁',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'M = k \\sqrt{L_1 L_2}'
      },
      {
        id: 'c6-3',
        title: 'Stored Magnetic Energy',
        shortCue: 'U = (1/2) L I², energy density u_B = B²/(2μ₀)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'U_B = \\frac{1}{2} L I^2'
      }
    ]
  },
  {
    id: 'm7',
    moduleNumber: '07',
    title: 'AC Generator & Sinusoidal Induction',
    shortTitle: 'AC Generator',
    description: 'Conversion of mechanical rotational energy into alternating electrical power via rotation of an N-turn armature coil in a uniform magnetic field.',
    streamId: 'stream_b',
    iconName: 'RotateCw',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.12)',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    readTabConceptIndex: 6,
    keyFormula: '\\mathcal{E}(t) = N B A \\omega \\sin(\\omega t) = \\mathcal{E}_0 \\sin(\\omega t)',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'ACGeneratorVisualizer',
    corePrinciples: [
      'Coil rotates with constant angular velocity ω: flux Φ_B(t) = BA cos(ωt).',
      'Derivative gives sinusoidal EMF: E(t) = NBAω sin(ωt), with peak E₀ = NBAω = 2π f NBA.',
      'Slip rings and carbon brushes extract alternating current without twisting external leads.'
    ],
    pitfalls: [
      'Confusing instantaneous peak EMF E₀ with RMS EMF E_rms = E₀ / √2.',
      'Assuming EMF is maximum when flux is maximum; EMF is maximum when flux is zero (dΦ/dt is maximum at zero crossings)!'
    ],
    subConcepts: [
      {
        id: 'c7-1',
        title: 'Sinusoidal EMF Derivation',
        shortCue: 'Φ(t) = BA cos(ωt) → E(t) = E₀ sin(ωt)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\mathcal{E}_0 = N B A \\omega'
      },
      {
        id: 'c7-2',
        title: 'Slip Rings vs Split Rings',
        shortCue: 'Slip rings preserve AC; split commutators rectify to DC',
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
    name: 'Magnetic Flux Formalism',
    category: 'Flux & Faraday',
    latex: '\\Phi_B = \\vec{B} \\cdot \\vec{A} = B A \\cos\\theta',
    variables: 'B: Field (T), A: Area (m²), θ: Angle between normal n̂ and B',
    conditions: 'Uniform magnetic field across planar surface',
    trap: 'θ is the angle with surface NORMAL, not with the plane itself.'
  },
  {
    id: 'f2',
    name: 'Faraday’s Law of Induction',
    category: 'Flux & Faraday',
    latex: '\\mathcal{E} = -N \\frac{d\\Phi_B}{dt}',
    variables: 'N: Turns count, Φ_B: Magnetic flux per turn, t: Time',
    conditions: 'Arbitrary closed conducting contour',
    trap: 'Negative sign represents Lenz’s opposition; drop sign only when calculating bare magnitude.'
  },
  {
    id: 'f3',
    name: 'Induced Charge Transfer',
    category: 'Flux & Faraday',
    latex: '\\Delta q = \\frac{N \\Delta \\Phi_B}{R}',
    variables: 'Δq: Total transferred charge, R: Circuit resistance',
    conditions: 'Closed circuit with total resistance R',
    trap: 'Charge transferred is completely independent of the rate or time duration of flux change.'
  },
  {
    id: 'f4',
    name: 'Translational Motional EMF',
    category: 'Lenz & Motional',
    latex: '\\mathcal{E} = B v l',
    variables: 'B: Field, v: Velocity, l: Length of straight segment',
    conditions: 'v, B, and l mutually orthogonal',
    trap: 'For curved wire moving in field, use displacement vector connecting endpoints.'
  },
  {
    id: 'f5',
    name: 'Rotating Rod Motional EMF',
    category: 'Lenz & Motional',
    latex: '\\mathcal{E} = \\frac{1}{2} B \\omega L^2',
    variables: 'ω: Angular velocity, L: Rod length from pivot to rim',
    conditions: 'Uniform transverse B, pivoted at one terminal',
    trap: 'Factor of 1/2 comes from integrating v(r) = ωr over radius from 0 to L.'
  },
  {
    id: 'f6',
    name: 'Self-Inductance of Long Solenoid',
    category: 'Inductance',
    latex: 'L = \\mu_0 \\mu_r n^2 A l = \\frac{\\mu_0 \\mu_r N^2 A}{l}',
    variables: 'n: Turns per meter (N/l), A: Cross-section, l: Length',
    conditions: 'Ideal solenoid with negligible fringing fields (l >> r)',
    trap: 'L scales with N², not N. Doubling turns at fixed length quadruples inductance.'
  },
  {
    id: 'f7',
    name: 'Mutual Inductance of Coaxial Solenoids',
    category: 'Inductance',
    latex: 'M = \\mu_0 \\mu_r n_1 n_2 \\pi r_1^2 l = \\frac{\\mu_0 \\mu_r N_1 N_2 A_1}{l}',
    variables: 'r_1: Radius of inner coil, l: Common length',
    conditions: 'Inner coil radius determines effective flux cross-section',
    trap: 'Always use inner coil cross-sectional area A_1, never the outer coil area.'
  },
  {
    id: 'f8',
    name: 'Stored Magnetic Energy',
    category: 'Inductance',
    latex: 'U_B = \\frac{1}{2} L I^2, \\quad u_B = \\frac{B^2}{2\\mu_0}',
    variables: 'L: Inductance, I: Current, u_B: Energy density',
    conditions: 'Linear magnetic medium',
    trap: 'Energy is stored inside the magnetic field itself, analogous to 1/2 C V² in electric fields.'
  },
  {
    id: 'f9',
    name: 'AC Generator Peak EMF',
    category: 'AC Generation',
    latex: '\\mathcal{E}_0 = N B A \\omega = 2\\pi f N B A',
    variables: 'N: Turns, A: Coil area, ω: Angular speed, f: Frequency',
    conditions: 'Rigid planar coil rotating uniformly in stationary B',
    trap: 'EMF peak occurs when coil plane is parallel to field lines (flux is zero).'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Faraday’s Law',
    targetChapter: 'Electrostatics & Gauss’s Law',
    relationship: 'Conservative vs Non-conservative Electric Fields',
    takeaway: 'Electrostatic fields have ∮ E·dl = 0 (curl free). Induced electric fields produced by dB/dt have ∮ E·dl = -dΦ/dt ≠ 0, forming closed circular loop field lines with no point charge sources.'
  },
  {
    id: 'b2',
    sourceModule: 'Lenz’s Law',
    targetChapter: 'Work, Energy & Power',
    relationship: 'First Law of Thermodynamics & Braking Counter-Torque',
    takeaway: 'Electrical energy dissipated in the loop is not created from vacuum; it equals exactly the mechanical work performed against the retarding magnetic Lorentz force.'
  },
  {
    id: 'b3',
    sourceModule: 'Motional EMF',
    targetChapter: 'Moving Charges & Magnetism',
    relationship: 'Lorentz Force Origin F = q(v × B)',
    takeaway: 'Motional EMF is simply the integrated Lorentz force per unit charge acting on mobile conduction electrons inside the translating conductor.'
  },
  {
    id: 'b4',
    sourceModule: 'Self-Inductance',
    targetChapter: 'Alternating Current (Ch 21)',
    relationship: 'Inductive Reactance & Phase Lag',
    takeaway: 'Back EMF E = -L(dI/dt) causes current in AC circuits to lag 90° behind voltage, creating inductive reactance X_L = ωL.'
  },
  {
    id: 'b5',
    sourceModule: 'Mutual Inductance',
    targetChapter: 'Alternating Current — Transformers',
    relationship: 'Coupled Magnetic Circuits',
    takeaway: 'Ideal transformers operate via shared magnetic flux linkage: V_s / V_p = N_s / N_p = M / L_p.'
  },
  {
    id: 'b6',
    sourceModule: 'AC Generator',
    targetChapter: 'Oscillations & Waves (Ch 13-14)',
    relationship: 'Simple Harmonic Projection of Circular Motion',
    takeaway: 'Uniform circular rotation of the coil projects harmonic sinusoidal variation in flux Φ = BA cos(ωt) and EMF E = E₀ sin(ωt).'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question: 'A copper ring is held horizontally and a bar magnet is dropped vertically through the ring along its axis with North pole pointing downwards. What is the acceleration of the falling magnet?',
    options: [
      'Always equal to g',
      'Less than g while approaching, greater than g while falling away',
      'Less than g both while approaching and while falling away',
      'Greater than g throughout'
    ],
    correctIndex: 2,
    explanation: 'By Lenz’s law, while approaching, the induced North pole repels the falling magnet, so a < g. Once the magnet passes through and falls away, the top of the ring induces a North pole attracting the receding South pole upwards, again exerting an upward braking force, so a < g throughout the motion.',
    topicTag: 'Lenz’s Law'
  },
  {
    id: 'mc2',
    question: 'A closed conducting coil has resistance R. If the magnetic flux through it changes from Φ₁ to Φ₂ in time Δt, the total charge q passing through any section of the coil depends on:',
    options: [
      'The time duration Δt only',
      'Both the flux change (Φ₂ - Φ₁) and time Δt',
      'Only the net flux change (Φ₂ - Φ₁) and resistance R, independent of Δt',
      'The initial flux Φ₁ and final current'
    ],
    correctIndex: 2,
    explanation: 'q = ∫ I dt = ∫ (E/R) dt = (1/R) ∫ (dΦ/dt) dt = ΔΦ / R. Notice that dt cancels out! Transferred charge depends purely on the total flux change ΔΦ and resistance R, not how quickly or slowly the change occurred.',
    topicTag: 'Faraday’s Law'
  },
  {
    id: 'mc3',
    question: 'Two identical long solenoids of length l have turns N₁ and N₂ = 2N₁. What is the ratio of their self-inductances L₂ / L₁?',
    options: ['2', '4', '1/2', '1/4'],
    correctIndex: 1,
    explanation: 'Self-inductance of a solenoid is given by L = μ₀ N² A / l. Since L ∝ N², doubling the turns quadruples the inductance: L₂ / L₁ = (N₂ / N₁)² = (2)² = 4.',
    topicTag: 'Inductance'
  },
  {
    id: 'mc4',
    question: 'A metallic rod of length L rotates with angular velocity ω in a plane perpendicular to a uniform magnetic field B about one of its ends. The induced EMF across the ends of the rod is:',
    options: [
      'B ω L²',
      '(1/2) B ω L²',
      '(1/4) B ω L²',
      '2 B ω L²'
    ],
    correctIndex: 1,
    explanation: 'The linear velocity at radius r is v(r) = ωr. Integrating dE = B v(r) dr = B ω r dr from r = 0 to r = L yields E = (1/2) B ω L².',
    topicTag: 'Motional EMF'
  },
  {
    id: 'mc5',
    question: 'In an AC generator, the armature coil is in a position where the plane of the coil is perpendicular to the magnetic field. At this exact instant:',
    options: [
      'Magnetic flux is maximum and induced EMF is maximum',
      'Magnetic flux is zero and induced EMF is maximum',
      'Magnetic flux is maximum and induced EMF is zero',
      'Both magnetic flux and induced EMF are zero'
    ],
    correctIndex: 2,
    explanation: 'When the coil plane is perpendicular to B, the angle between the normal n̂ and B is θ = 0°, so flux Φ = BA cos(0°) = BA (maximum). However, induced EMF is E = -dΦ/dt = NBAω sin(0°) = 0. Peak EMF occurs 90° later when flux crosses through zero.',
    topicTag: 'AC Generator'
  }
];
