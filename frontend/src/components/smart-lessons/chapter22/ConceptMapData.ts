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
  visualizerKey: 'DisplacementCurrentVisualizer' | 'TransverseEMWaveVisualizer' | 'EMSpectrumInteractiveExplorer';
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
  category: 'Displacement Current' | 'Wave Kinematics' | 'Energy & Momentum' | 'Spectrum';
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
    title: 'Ampère-Maxwell Synthesis & Displacement Current',
    shortDesc: 'Capacitor paradox, electric flux time derivatives, and the Ampère-Maxwell circuital law',
    accentColor: '#A855F7',
    borderColor: '#7E22CE'
  },
  {
    id: 'stream_b',
    title: 'Transverse Waves, Poynting Flux & Complete Spectrum',
    shortDesc: 'E/B orthogonal wave equation, speed c = 1/√(μ0ε0), radiation pressure, and all 7 spectral bands',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: "Displacement Current — Maxwell's Correction to Ampère's Law",
    shortTitle: 'Displacement Current',
    description: "Resolution of the charging capacitor paradox; proof that time-varying electric flux generates magnetic fields, preserving current continuity via I_d = ε₀(dΦ_E/dt).",
    streamId: 'stream_a',
    iconName: 'Zap',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.12)',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}, \\quad \\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 (I_c + I_d)',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'DisplacementCurrentVisualizer',
    corePrinciples: [
      'Original Ampère’s law ∮ B·dl = μ₀ I_c failed for open surfaces bulging between capacitor plates where I_c = 0.',
      'Displacement current I_d = ε₀(dΦ_E/dt) exists wherever electric fields change with time, even in pure vacuum.',
      'Continuity: Conduction current I_c in connecting wire equals displacement current I_d in capacitor gap at every instant.'
    ],
    pitfalls: [
      'Thinking displacement current is physical moving charges; it is a time-varying electric field behaving magnetically like a current.',
      'Assuming displacement current only exists in capacitors; it exists anywhere E changes with time.'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'The Charging Capacitor Paradox',
        shortCue: 'Ampère’s law yields different B for flat vs bulging surface',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c1-2',
        title: 'Ampère-Maxwell Circuital Law',
        shortCue: '∮ B·dl = μ₀(I_c + ε₀ dΦ_E/dt)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 \\left( I_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt} \\right)'
      },
      {
        id: 'c1-3',
        title: 'Magnetic Field Inside Capacitor Gap',
        shortCue: 'B(r) = (μ₀ I_d r) / (2π R²) for r ≤ R',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'B(r) = \\frac{\\mu_0 I_d r}{2\\pi R^2}'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Electromagnetic Waves — Propagation & Energy Transport',
    shortTitle: 'EM Waves & Energy',
    description: 'Self-sustaining transverse oscillations of mutually perpendicular electric and magnetic fields; wave speed c = 1/√(μ₀ε₀), Poynting energy flux S, and radiation pressure.',
    streamId: 'stream_b',
    iconName: 'Waves',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} = \\frac{E_0}{B_0}, \\quad \\vec{S} = \\frac{1}{\\mu_0}(\\vec{E} \\times \\vec{B}), \\quad I = \\frac{1}{2}\\varepsilon_0 c E_0^2',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'TransverseEMWaveVisualizer',
    corePrinciples: [
      'Accelerating charges produce electromagnetic waves; steady currents or charges at rest do NOT radiate.',
      'Transverse nature: E and B vectors are perpendicular to each other and perpendicular to direction of propagation k̂ = (Ê × B̂).',
      'Electric and magnetic energy densities are exactly equal: u_E = 1/2 ε₀ E² = u_B = B² / (2μ₀).',
      'Momentum p = U / c (absorption) and radiation pressure P = I / c.'
    ],
    pitfalls: [
      'Forgetting that E and B are IN PHASE in vacuum EM waves; E and B peak at the exact same spatial points and moments.',
      'Confusing the ratio E₀ / B₀ = c with non-vacuum media where v = 1/√(με) = c / n.'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Transverse Vector Geometry',
        shortCue: 'k̂ = (Ê × B̂), E₀ = c B₀',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'c = \\frac{E_0}{B_0}'
      },
      {
        id: 'c2-2',
        title: 'Poynting Vector & Wave Intensity',
        shortCue: 'S = (1/μ₀)(E × B), I = 1/2 ε₀ c E₀²',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'I = \\frac{1}{2}\\varepsilon_0 c E_0^2'
      },
      {
        id: 'c2-3',
        title: 'Radiation Pressure & Momentum',
        shortCue: 'P_abs = I/c, P_refl = 2I/c',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'P_{\\mathrm{rad}} = \\frac{I}{c}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'The Complete Electromagnetic Spectrum',
    shortTitle: 'EM Spectrum',
    description: 'Classification of electromagnetic radiation into 7 major bands by wavelength, frequency, generation method, detection technique, and modern technological applications.',
    streamId: 'stream_b',
    iconName: 'Radio',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: 'c = f \\lambda, \\quad E = hf = \\frac{hc}{\\lambda}, \\quad \\text{Order: Radio} \\to \\text{Micro} \\to \\text{IR} \\to \\text{Visible} \\to \\text{UV} \\to \\text{X-ray} \\to \\gamma',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'EMSpectrumInteractiveExplorer',
    corePrinciples: [
      'All EM waves travel at identical speed c = 3 × 10⁸ m/s in vacuum regardless of frequency or wavelength.',
      'Order of increasing frequency: Radio < Microwave < Infrared < Visible < Ultraviolet < X-rays < Gamma rays.',
      'Order of increasing wavelength is the exact reverse (Radio is longest λ, Gamma is shortest λ).',
      'Photon energy E = hf increases with frequency; Gamma rays possess highest penetrating and ionizing power.'
    ],
    pitfalls: [
      'Mixing up wavelength order with frequency order (remember c = fλ implies inverse relation).',
      'Assuming sound waves or cathode rays are electromagnetic; sound is mechanical pressure wave, cathode rays are beams of electrons.'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Spectral Sequence & Wavelength Boundaries',
        shortCue: 'VIBGYOR (400-700 nm), Microwaves (mm to 0.1 m)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'c = f\\lambda'
      },
      {
        id: 'c3-2',
        title: 'Production & Detection Mechanisms',
        shortCue: 'LC circuits, magnetrons, molecular vibrations, Coolidge tube',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Displacement Current Definition',
    category: 'Displacement Current',
    latex: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}',
    variables: 'ε₀: Permittivity of free space, Φ_E: Electric flux',
    conditions: 'Time-varying electric field through open surface',
    trap: 'Displacement current is zero for constant/static electric fields.'
  },
  {
    id: 'f2',
    name: 'Ampère–Maxwell Law',
    category: 'Displacement Current',
    latex: '\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 \\left( I_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt} \\right)',
    variables: 'I_c: Conduction current, I_d: Displacement current',
    conditions: 'Arbitrary closed loop bounding open surface',
    trap: 'Total current (I_c + I_d) is continuous across all circuit boundaries.'
  },
  {
    id: 'f3',
    name: 'Speed of Light in Vacuum',
    category: 'Wave Kinematics',
    latex: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3.0 \\times 10^8 \\text{ m/s}',
    variables: 'μ₀ = 4π × 10⁻⁷ H/m, ε₀ = 8.854 × 10⁻¹² F/m',
    conditions: 'Free space / vacuum',
    trap: 'In dielectric medium of refractive index n: v = c / √(μ_r ε_r) = c / n.'
  },
  {
    id: 'f4',
    name: 'Electric to Magnetic Field Amplitude Ratio',
    category: 'Wave Kinematics',
    latex: '\\frac{E_0}{B_0} = c, \\quad \\frac{E_{\\mathrm{rms}}}{B_{\\mathrm{rms}}} = c',
    variables: 'E₀: Peak electric field (V/m), B₀: Peak magnetic field (T)',
    conditions: 'Plane electromagnetic wave propagating in vacuum',
    trap: 'E₀ and B₀ are always in phase and peak at the same spatial points.'
  },
  {
    id: 'f5',
    name: 'Poynting Vector & Wave Intensity',
    category: 'Energy & Momentum',
    latex: '\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E} \\times \\vec{B}), \\quad I = \\langle S \\rangle = \\frac{1}{2}\\varepsilon_0 c E_0^2 = \\frac{E_0 B_0}{2\\mu_0}',
    variables: 'S: Instantaneous energy flux (W/m²), I: Average intensity',
    conditions: 'Propagating EM wave in vacuum',
    trap: 'Factor of 1/2 arises from time-averaging sin²(kx - ωt) over a wave cycle.'
  },
  {
    id: 'f6',
    name: 'Equal Energy Density Partition',
    category: 'Energy & Momentum',
    latex: 'u_E = \\frac{1}{2}\\varepsilon_0 E^2, \\quad u_B = \\frac{B^2}{2\\mu_0}, \\quad \\langle u_E \\rangle = \\langle u_B \\rangle = \\frac{1}{4}\\varepsilon_0 E_0^2',
    variables: 'u_E: Electric energy density, u_B: Magnetic energy density',
    conditions: 'Electromagnetic wave in vacuum',
    trap: 'Total average energy density u_total = 1/2 ε₀ E₀² (sum of both equal halves).'
  },
  {
    id: 'f7',
    name: 'Radiation Pressure',
    category: 'Energy & Momentum',
    latex: 'P_{\\mathrm{abs}} = \\frac{I}{c}, \\quad P_{\\mathrm{refl}} = \\frac{2I}{c}',
    variables: 'I: Incident intensity, c: Speed of light',
    conditions: 'Normal incidence on completely absorbing vs reflecting surface',
    trap: 'Reflecting surface experiences double the radiation pressure due to momentum reversal.'
  },
  {
    id: 'f8',
    name: 'Photon Energy & Wave-Speed Kinematics',
    category: 'Spectrum',
    latex: 'E = hf = \\frac{hc}{\\lambda}, \\quad c = f\\lambda',
    variables: 'h: Planck constant, f: Frequency, λ: Wavelength',
    conditions: 'All electromagnetic radiation',
    trap: 'Wavelength changes when wave enters a medium (λ_med = λ/n), but frequency f remains constant.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Displacement Current',
    targetChapter: 'Current Electricity (Ch 17)',
    relationship: 'Kirchhoff’s Current Law Continuity',
    takeaway: 'Displacement current salvages Kirchhoff’s junction law at a capacitor plate: the incoming conduction current I_c exactly equals the outgoing displacement current I_d.'
  },
  {
    id: 'b2',
    sourceModule: 'Ampère-Maxwell Law',
    targetChapter: 'Moving Charges & Magnetism (Ch 18)',
    relationship: 'Symmetry of Field Generation',
    takeaway: 'Faraday’s law shows changing B generates E; Maxwell’s law shows changing E generates B, creating self-propagating electromagnetic wave pairs.'
  },
  {
    id: 'b3',
    sourceModule: 'EM Wave Speed',
    targetChapter: 'Electrostatics & Magnetism (Ch 15 & 18)',
    relationship: 'Unification of Permittivity and Permeability',
    takeaway: 'Maxwell’s derivation c = 1/√(μ₀ε₀) linked electrostatics (ε₀) and magnetostatics (μ₀) to optics (speed of light), unifying light with electromagnetism.'
  },
  {
    id: 'b4',
    sourceModule: 'Poynting Energy Flow',
    targetChapter: 'Work, Energy & Power',
    relationship: 'Conservation of Field Momentum',
    takeaway: 'Electromagnetic fields carry not just energy but linear and angular momentum p = U/c, exerting observable macroscopic radiation pressure on comets and spacecraft sails.'
  },
  {
    id: 'b5',
    sourceModule: 'EM Spectrum',
    targetChapter: 'Ray & Wave Optics (Ch 23 & 24)',
    relationship: 'Wavefront Propagation & Snell’s Law',
    takeaway: 'Ray optics and wave optics represent the visible and near-visible slices (400-700 nm) of Maxwell’s continuous infinite spectrum.'
  },
  {
    id: 'b6',
    sourceModule: 'High-Frequency Radiation',
    targetChapter: 'Dual Nature of Matter (Ch 25)',
    relationship: 'Photon Nature & Photoelectric Effect',
    takeaway: 'At high frequencies (UV, X-rays, Gamma rays), photon energy E = hf becomes so large that particle nature dominates over wave nature in interactions with matter.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question: 'A parallel plate capacitor is being charged by a steady external current I. The displacement current between the plates of the capacitor is:',
    options: [
      'Zero because no charges cross the gap',
      'Equal to I at every instant',
      'Less than I due to dielectric resistance',
      'Greater than I because of electric field buildup'
    ],
    correctIndex: 1,
    explanation: 'By Maxwell’s continuity condition, the rate of change of electric flux between the plates is dΦ_E/dt = I / ε₀. Hence, I_d = ε₀(dΦ_E/dt) = I. The displacement current in the gap is exactly equal to the conduction current in the leads.',
    topicTag: 'Displacement Current'
  },
  {
    id: 'mc2',
    question: 'In a plane electromagnetic wave propagating along the +x direction in free space, if the electric field at a certain point oscillates along the +y direction, the magnetic field at that point oscillates along:',
    options: ['+x direction', '-x direction', '+z direction', '-z direction'],
    correctIndex: 2,
    explanation: 'The direction of wave propagation is given by the Poynting vector direction k̂ = Ê × B̂. Since the wave propagates along +x (î) and E is along +y (ĵ), we require î = ĵ × B̂. From vector cross products, ĵ × k̂ = î. Thus, the magnetic field must oscillate along the +z direction (k̂).',
    topicTag: 'EM Wave Geometry'
  },
  {
    id: 'mc3',
    question: 'In an electromagnetic wave in vacuum, what is the ratio of average electric energy density ⟨u_E⟩ to average magnetic energy density ⟨u_B⟩?',
    options: ['1 : 1', 'c : 1', '1 : c²', 'c² : 1'],
    correctIndex: 0,
    explanation: 'In vacuum, ⟨u_E⟩ = (1/4) ε₀ E₀² and ⟨u_B⟩ = B₀² / (4μ₀). Using E₀ = c B₀ and c² = 1/(μ₀ε₀), we find ⟨u_E⟩ = (1/4) ε₀ (c² B₀²) = B₀² / (4μ₀) = ⟨u_B⟩. Energy is divided exactly 50-50 between electric and magnetic fields, so the ratio is 1 : 1.',
    topicTag: 'Energy Density'
  },
  {
    id: 'mc4',
    question: 'Which of the following electromagnetic radiations has the shortest wavelength?',
    options: ['Microwaves', 'Infrared rays', 'Ultraviolet rays', 'X-rays'],
    correctIndex: 3,
    explanation: 'Arranged in order of decreasing wavelength: Microwaves > Infrared > Ultraviolet > X-rays > Gamma rays. Thus, X-rays have the shortest wavelength among the options given.',
    topicTag: 'EM Spectrum'
  },
  {
    id: 'mc5',
    question: 'A beam of light carrying total power P falls normally on a completely absorbing surface. What is the total force exerted by the radiation on the surface?',
    options: ['P / c', '2P / c', 'P / c²', 'Zero'],
    correctIndex: 0,
    explanation: 'Force equals rate of change of momentum: F = dp/dt = (1/c) dU/dt = P / c for complete absorption. (If the surface were perfectly reflecting, momentum would reverse and the force would be 2P / c).',
    topicTag: 'Radiation Pressure'
  }
];
