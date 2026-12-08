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
  visualizerKey: 'PhotoelectricEffectSimulator' | 'ClassicalWaveFailureComparisonVisualizer' | 'DeBroglieMatterWaveVisualizer';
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
  category: 'Emission & Threshold' | 'Photoelectric Curves' | 'Einstein Quantum' | 'Matter Waves';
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
    title: 'Photoelectric Phenomenon & Classical Breakdown',
    shortDesc: 'Work function, electron emission mechanisms, parametric I-V curves, and failure of continuous wave theory',
    accentColor: '#EC4899',
    borderColor: '#DB2777'
  },
  {
    id: 'stream_b',
    title: 'Einstein Quantum Equation, Photons & Matter Waves',
    shortDesc: 'Photon energy quanta E = hf, photon momentum p = h/λ, and de Broglie matter wave hypothesis',
    accentColor: '#8B5CF6',
    borderColor: '#7C3AED'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Electron Emission & Surface Barriers',
    shortTitle: 'Electron Emission',
    description: 'Conduction electron binding potential, work function φ, surface dipole layers, and comparison of thermionic, photoelectric, field, and secondary emission mechanisms.',
    streamId: 'stream_a',
    iconName: 'Zap',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.12)',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: 'W = \\phi = h f_0 = \\frac{hc}{\\lambda_0}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'PhotoelectricEffectSimulator',
    corePrinciples: [
      'Work function φ is the minimum energy required by an electron to escape the metallic surface barrier.',
      'Cesium has the lowest work function (φ ≈ 2.14 eV); Platinum has one of the highest (φ ≈ 5.65 eV).',
      'Four emission modes: Thermionic (heat), Photoelectric (light), Field emission (high electric field ~10⁸ V/m), Secondary (fast ion/electron bombardment).'
    ],
    pitfalls: [
      'Assuming work function is an atomic property; φ depends heavily on surface purity, crystal orientation, and contamination.',
      'Confusing field emission with thermionic emission.'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'Work Function & Threshold Boundary',
        shortCue: 'φ = hf₀ = hc/λ₀ in electron-volts (eV)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\phi = h f_0'
      },
      {
        id: 'c1-2',
        title: 'Four Emission Modes',
        shortCue: 'Thermionic, photoelectric, field, secondary',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Photoelectric Effect Experimental Setup',
    shortTitle: 'Photoelectric Apparatus',
    description: 'Evacuated quartz-tube apparatus, photosensitive cathode emitter, collector anode, photocurrent generation, and retarding potential cutoff.',
    streamId: 'stream_a',
    iconName: 'Activity',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: 'K_{\\max} = e V_s = \\frac{1}{2} m_e v_{\\max}^2',
    examFrequency: 'Very High',
    difficulty: 'Foundational',
    visualizerKey: 'PhotoelectricEffectSimulator',
    corePrinciples: [
      'Quartz window allows ultraviolet radiation to pass without glass absorption.',
      'Collector potential can be made positive (accelerating) or negative (retarding/braking).',
      'Stopping potential V_s is the negative potential at which photocurrent drops strictly to zero.'
    ],
    pitfalls: [
      'Thinking stopping potential depends on light intensity; V_s depends strictly on frequency and cathode work function!',
      'Assuming all emitted photoelectrons possess maximum kinetic energy K_max (collisions in metal give a broad energy spectrum from 0 to K_max).'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Apparatus Geometry & Quartz Window',
        shortCue: 'High vacuum prevents electron-gas collisions',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      },
      {
        id: 'c2-2',
        title: 'Stopping Potential Definition',
        shortCue: 'K_max = e V_s is the retarding cutoff',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'e V_s = K_{\\max}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Experimental Study of Photoelectric Effect',
    shortTitle: 'I-V Characteristics',
    description: 'Systematic parametric study: linear scaling of saturation photocurrent with light intensity, collector potential curves, and universal linear Vs-f response.',
    streamId: 'stream_a',
    iconName: 'Sliders',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: 'V_s = \\frac{h}{e}f - \\frac{\\phi}{e}, \\quad \\text{Slope} = \\frac{h}{e} \\approx 4.14 \\times 10^{-15} \\text{ V}\\cdot\\text{s}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'PhotoelectricEffectSimulator',
    corePrinciples: [
      'Saturation photocurrent is directly proportional to incident light intensity at fixed frequency.',
      'Stopping potential V_s is completely independent of intensity for monochromatic light.',
      'Plot of V_s versus frequency f is a straight line with slope h/e that is identical for ALL metals!',
      'The x-intercept of V_s-f graph gives threshold frequency f₀; y-intercept gives -φ/e.'
    ],
    pitfalls: [
      'Confusing the slope of K_max vs f (slope = h) with the slope of V_s vs f (slope = h/e).',
      'Thinking higher intensity shifts the stopping potential to more negative values.'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Photocurrent vs Potential Curves',
        shortCue: 'Saturation current ∝ intensity, same V_s for same f',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c3-2',
        title: 'Universal Vs vs Frequency Response',
        shortCue: 'Linear graph, universal slope h/e for all metals',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'V_s = \\frac{h}{e}f - \\frac{\\phi}{e}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Failure of Classical Wave Theory',
    shortTitle: 'Classical Wave Failure',
    description: 'Direct contradictions between classical Maxwellian wave theory and experimental observations: threshold frequency contradiction, kinetic energy vs intensity, and the impossible time lag.',
    streamId: 'stream_a',
    iconName: 'ShieldAlert',
    accentHex: '#EF4444',
    accentBg: 'rgba(239, 68, 68, 0.12)',
    borderColor: 'rgba(239, 68, 68, 0.35)',
    readTabConceptIndex: 3,
    keyFormula: '\\tau_{\\mathrm{classical}} = \\frac{\\phi}{\\pi r_{\\mathrm{atom}}^2 I} \\sim 10^3\\text{ s} \\quad \\text{vs.} \\quad \\tau_{\\mathrm{exp}} < 10^{-9}\\text{ s}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'ClassicalWaveFailureComparisonVisualizer',
    corePrinciples: [
      'Continuous wave spreading over atomic cross-section predicts hours of accumulation time, contradicting experimental instantaneous emission (< 1 ns).',
      'Wave theory predicts any frequency should eject electrons if intensity is high enough, contradicting threshold frequency f₀.',
      'Wave theory predicts K_max depends on intensity (wave amplitude), contradicting experimental dependence purely on frequency.'
    ],
    pitfalls: [
      'Assuming wave theory fails because light is not a wave; wave theory succeeds in propagation (interference/diffraction) but fails in point energy exchange.',
      'Forgetting the magnitude of classical time lag (~hours to days).'
    ],
    subConcepts: [
      {
        id: 'c4-1',
        title: 'The Three Irreconcilable Contradictions',
        shortCue: 'Time lag, threshold frequency, intensity vs energy',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c4-2',
        title: 'Classical Energy Dilution Calculation',
        shortCue: 'Continuous wavefront spreads energy over 10¹⁰ atoms',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: '\\tau = \\frac{\\phi}{I A_{\\mathrm{atom}}}'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Einstein’s Photoelectric Equation',
    shortTitle: 'Einstein’s Equation',
    description: 'Planck-Einstein localized light quantum hypothesis E = hf; conservation of energy derivation hf = φ + K_max; threshold wavelength λ₀ = hc/φ; and eV-nm shortcut conversions.',
    streamId: 'stream_b',
    iconName: 'Zap',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 4,
    keyFormula: 'K_{\\max} = hf - \\phi = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right) = e V_s',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'PhotoelectricEffectSimulator',
    corePrinciples: [
      'Light consists of discrete energy packets (photons) of energy E = hf.',
      'One photon interacts with exactly one electron (1-to-1 quantum collision).',
      'Energy conservation: Incident photon energy hf is split into work function φ to escape surface plus leftover maximum kinetic energy K_max.'
    ],
    pitfalls: [
      'Using SI Joules when variables are given in eV; remember 1 eV = 1.6 × 10⁻¹⁹ J and shortcut hc ≈ 1240 eV·nm.',
      'Assuming two weak photons can combine their energies to eject an electron (extremely rare multi-photon events only at extreme laser intensities).'
    ],
    subConcepts: [
      {
        id: 'c5-1',
        title: 'Conservation Derivation',
        shortCue: 'hf = φ + K_max = φ + e V_s',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'h f = \\phi + K_{\\max}'
      },
      {
        id: 'c5-2',
        title: 'Wavelength Form & hc Shortcut',
        shortCue: 'K_max = 1240/λ(nm) - φ(eV)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'K_{\\max} = \\frac{hc}{\\lambda} - \\phi'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Particle Nature of Light — The Photon',
    shortTitle: 'The Photon',
    description: 'Photons as discrete electromagnetic field quanta: zero rest mass, energy E = hf, momentum p = h/λ, photon flux, momentum transfer, radiation pressure, and wave-particle duality.',
    streamId: 'stream_b',
    iconName: 'Sun',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    readTabConceptIndex: 5,
    keyFormula: 'p = \\frac{E}{c} = \\frac{h}{\\lambda}, \\quad P_{\\mathrm{rad}} = \\frac{I}{c} \\text{ (abs)}, \\quad P_{\\mathrm{rad}} = \\frac{2I}{c} \\text{ (refl)}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'DeBroglieMatterWaveVisualizer',
    corePrinciples: [
      'In all interactions with matter, radiation behaves as if made of particles called photons.',
      'Each photon has speed c, energy E = hf, and momentum p = h/λ.',
      'Rest mass of photon is strictly zero: m₀ = 0.',
      'Photons are electrically neutral and cannot be deflected by electric or magnetic fields.',
      'In photon-particle collisions, total energy and total momentum are conserved, but the number of photons may not be conserved (absorbed/created).'
    ],
    pitfalls: [
      'Attempting to calculate photon rest mass using m = E/c² (that is relativistic dynamic mass, rest mass is strictly zero).',
      'Thinking photons slow down when entering glass; photons are absorbed and re-emitted by atoms at speed c between atoms.'
    ],
    subConcepts: [
      {
        id: 'c6-1',
        title: 'Photon Momentum & Invariance',
        shortCue: 'p = h/λ = E/c, zero rest mass',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'p = \\frac{h}{\\lambda}'
      },
      {
        id: 'c6-2',
        title: 'Photon Flux & Radiation Force',
        shortCue: 'N/t = P / (hf), Force F = (1 + R) P / c',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'F = \\frac{(1 + R)P}{c}'
      }
    ]
  },
  {
    id: 'm7',
    moduleNumber: '07',
    title: 'Wave Nature of Matter — de Broglie Hypothesis',
    shortTitle: 'Matter Waves',
    description: 'de Broglie matter wave hypothesis λ = h/p = h/√(2mE); electron wavelength formula λ = 1.227/√V nm; Davisson-Germer electron diffraction proof; and wave-particle complementarity.',
    streamId: 'stream_b',
    iconName: 'Atom',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.12)',
    borderColor: 'rgba(139, 92, 246, 0.35)',
    readTabConceptIndex: 6,
    keyFormula: '\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2m q V}}, \\quad \\lambda_e = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'DeBroglieMatterWaveVisualizer',
    corePrinciples: [
      'Nature is symmetrical; if light has wave-particle duality, material particles must also exhibit wave properties.',
      'de Broglie wavelength: λ = h/p = h / (mv) = h / √(2m K).',
      'Charged particle accelerated through potential V: λ = h / √(2m q V).',
      'For electron: λ = 1.227 / √V nm (at V = 54 V, λ = 1.67 Å, matching crystal interatomic spacing).',
      'Macroscopic objects have imperceptibly tiny wavelengths due to large mass in denominator (~10⁻³⁴ m).'
    ],
    pitfalls: [
      'Using the electron shortcut formula 1.227/√V for protons or alpha particles (mass and charge differ!).',
      'Confusing de Broglie matter waves with electromagnetic waves; matter waves are probability amplitude waves, not physical transverse E/B fields.'
    ],
    subConcepts: [
      {
        id: 'c7-1',
        title: 'Universal de Broglie Relation',
        shortCue: 'λ = h/p = h/√(2mE)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lambda = \\frac{h}{p}'
      },
      {
        id: 'c7-2',
        title: 'Accelerated Particle Wavelengths',
        shortCue: 'Electron: 1.227/√V nm; Thermal: h/√(3mkT)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\lambda_e = \\frac{1.227}{\\sqrt{V}}\\text{ nm}'
      },
      {
        id: 'c7-3',
        title: 'Davisson-Germer Experiment',
        shortCue: 'Nickel crystal Bragg diffraction at 54 V, 50°',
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
    name: 'Work Function & Threshold Relations',
    category: 'Emission & Threshold',
    latex: '\\phi = h f_0 = \\frac{hc}{\\lambda_0} \\approx \\frac{1240}{\\lambda_0\\text{ (nm)}} \\text{ eV}',
    variables: 'φ: Work function (eV), f₀: Threshold frequency, λ₀: Threshold wavelength',
    conditions: 'Photosensitive surface in vacuum',
    trap: 'Emission occurs only when f ≥ f₀ or λ ≤ λ₀.'
  },
  {
    id: 'f2',
    name: 'Maximum Kinetic Energy & Stopping Potential',
    category: 'Photoelectric Curves',
    latex: 'K_{\\max} = e V_s = \\frac{1}{2} m_e v_{\\max}^2',
    variables: 'V_s: Stopping potential (Volts), e: Elementary charge',
    conditions: 'Retarding potential applied to collector anode',
    trap: 'Stopping potential depends strictly on frequency and metal, NEVER on light intensity.'
  },
  {
    id: 'f3',
    name: 'Universal Stopping Potential vs Frequency Linear Slope',
    category: 'Photoelectric Curves',
    latex: 'V_s = \\left(\\frac{h}{e}\\right) f - \\frac{\\phi}{e}',
    variables: 'Slope = h/e ≈ 4.14 × 10⁻¹⁵ V·s, x-intercept = f₀, y-intercept = -φ/e',
    conditions: 'Photoelectric emission from any clean metal',
    trap: 'The slope h/e is universal and completely independent of the metal used!'
  },
  {
    id: 'f4',
    name: 'Einstein’s Photoelectric Equation',
    category: 'Einstein Quantum',
    latex: 'K_{\\max} = hf - \\phi = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)',
    variables: 'h: Planck constant, f: Frequency, λ: Wavelength',
    conditions: 'Monochromatic light incident on photosensitive surface',
    trap: 'Energy conservation in 1-to-1 photon-electron collision.'
  },
  {
    id: 'f5',
    name: 'Photon Momentum & Energy',
    category: 'Einstein Quantum',
    latex: 'E = hf = \\frac{hc}{\\lambda}, \\quad p = \\frac{E}{c} = \\frac{h}{\\lambda}',
    variables: 'E: Photon energy, p: Linear momentum, c: Speed of light',
    conditions: 'Free photons in vacuum (rest mass m₀ = 0)',
    trap: 'Photons have momentum despite having zero rest mass!'
  },
  {
    id: 'f6',
    name: 'Radiation Force & Pressure',
    category: 'Einstein Quantum',
    latex: 'F = \\frac{(1 + R)P}{c}, \\quad P_{\\mathrm{rad}} = \\frac{(1 + R)I}{c}',
    variables: 'R: Reflection coefficient (0 for black absorber, 1 for mirror), P: Beam power',
    conditions: 'Normal incidence of light beam',
    trap: 'A reflecting surface experiences twice the radiation pressure of an absorbing surface.'
  },
  {
    id: 'f7',
    name: 'Universal de Broglie Wavelength',
    category: 'Matter Waves',
    latex: '\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2m K}}',
    variables: 'p: Momentum, m: Mass, K: Kinetic energy',
    conditions: 'Non-relativistic particle velocity (v << c)',
    trap: 'For relativistic speeds (K ~ mc²), use relativistic momentum p = √(E² - m₀²c⁴)/c.'
  },
  {
    id: 'f8',
    name: 'Accelerated Electron de Broglie Wavelength',
    category: 'Matter Waves',
    latex: '\\lambda_e = \\frac{h}{\\sqrt{2m_e e V}} = \\frac{1.227}{\\sqrt{V}}\\text{ nm} = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}',
    variables: 'V: Accelerating potential difference in Volts',
    conditions: 'Electron accelerated from rest through potential V (V < 10 kV)',
    trap: 'This 1.227 shortcut applies ONLY to electrons! Do not use for protons or alpha particles.'
  },
  {
    id: 'f9',
    name: 'Thermal Gas Molecule de Broglie Wavelength',
    category: 'Matter Waves',
    latex: '\\lambda = \\frac{h}{\\sqrt{3m k_B T}}',
    variables: 'k_B: Boltzmann constant, T: Absolute temperature (K)',
    conditions: 'Ideal gas molecule with mean kinetic energy K = 3/2 k_B T',
    trap: 'For a neutron in thermal equilibrium with moderator at temperature T, use 3m k_B T.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Photoelectric Effect',
    targetChapter: 'Wave Optics (Ch 24)',
    relationship: 'Wave-Particle Complementarity',
    takeaway: 'Light behaves as a wave during propagation (interference, diffraction, polarization) and as a stream of localized particles (photons) during absorption and emission.'
  },
  {
    id: 'b2',
    sourceModule: 'Einstein’s Equation',
    targetChapter: 'Atoms & Bohr Model (Ch 26)',
    relationship: 'Discrete Energy Transitions',
    takeaway: 'Einstein’s photon quantum E = hf paved the way for Bohr’s quantization of atomic energy levels and Rydberg spectral line emissions.'
  },
  {
    id: 'b3',
    sourceModule: 'The Photon',
    targetChapter: 'Electromagnetic Waves (Ch 22)',
    relationship: 'Classical vs Quantum Field Theory',
    takeaway: 'Maxwell’s continuous Poynting energy flow S is the macroscopic statistical average of trillions of individual quantum photon packets.'
  },
  {
    id: 'b4',
    sourceModule: 'de Broglie Matter Waves',
    targetChapter: 'Atoms — Bohr Angular Momentum Quantization',
    relationship: 'Standing Waves Around Nucleus',
    takeaway: 'Bohr’s mysterious postulate L = n(h/2π) is naturally explained as a stable standing de Broglie electron wave fitting integral wavelengths around orbit: 2πr = nλ.'
  },
  {
    id: 'b5',
    sourceModule: 'Davisson-Germer Experiment',
    targetChapter: 'Wave Optics — Bragg Diffraction',
    relationship: 'Crystal Lattice Diffraction',
    takeaway: 'Electrons scatter off crystal lattice planes obeying Bragg’s law 2d sin θ = nλ, verifying de Broglie’s matter wavelength experimentally.'
  },
  {
    id: 'b6',
    sourceModule: 'Radiation Pressure',
    targetChapter: 'Classical Mechanics & Astrophysics',
    relationship: 'Solar Radiation Pressure & Stellar Stability',
    takeaway: 'Radiation pressure from photon momentum p = h/λ supports massive stars against gravitational collapse and drives comet dust tails away from the Sun.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question: 'The work function of a metal is 4.0 eV. For emission of photoelectrons of zero kinetic energy, the wavelength of incident light should be approximately:',
    options: ['310 nm', '540 nm', '124 nm', '620 nm'],
    correctIndex: 0,
    explanation: 'For zero kinetic energy, photon energy equals the work function: E = φ = 4.0 eV. Using the shortcut hc ≈ 1240 eV·nm: λ₀ = 1240 / φ = 1240 / 4.0 = 310 nm.',
    topicTag: 'Work Function'
  },
  {
    id: 'mc2',
    question: 'In a photoelectric experiment, if the intensity of incident monochromatic light is doubled while keeping frequency constant, which of the following doubles?',
    options: [
      'Maximum kinetic energy of photoelectrons',
      'Stopping potential',
      'Saturation photocurrent',
      'Threshold frequency'
    ],
    correctIndex: 2,
    explanation: 'Doubling the light intensity doubles the number of incident photons per second, which doubles the rate of emitted photoelectrons and therefore doubles the saturation photocurrent. K_max and stopping potential V_s depend strictly on frequency, which is unchanged.',
    topicTag: 'Photoelectric Characteristics'
  },
  {
    id: 'mc3',
    question: 'A proton and an alpha particle are accelerated from rest through the same potential difference V. What is the ratio of their de Broglie wavelengths λ_p / λ_α?',
    options: ['2√2 : 1', '1 : 2√2', '2 : 1', '4 : 1'],
    correctIndex: 0,
    explanation: 'de Broglie wavelength is λ = h / √(2mqV). Hence, λ ∝ 1 / √(m q). The ratio is λ_p / λ_α = √((m_α q_α) / (m_p q_p)). Since m_α = 4m_p and q_α = 2q_p: λ_p / λ_α = √((4 × 2) / (1 × 1)) = √8 = 2√2 : 1.',
    topicTag: 'Matter Waves'
  },
  {
    id: 'mc4',
    question: 'The slope of the graph between the stopping potential V_s and the frequency f of incident radiation in a photoelectric experiment gives:',
    options: [
      'Planck constant h',
      'Work function φ',
      'Ratio h / e',
      'Ratio e / h'
    ],
    correctIndex: 2,
    explanation: 'From Einstein’s equation e V_s = hf - φ, we obtain V_s = (h/e) f - (φ/e). Comparing with the straight-line equation y = mx + c, the slope m is strictly equal to h / e.',
    topicTag: 'Photoelectric Equation'
  },
  {
    id: 'mc5',
    question: 'What is the de Broglie wavelength of an electron accelerated from rest across a potential difference of 100 V?',
    options: ['1.227 Å', '0.1227 Å', '12.27 Å', '122.7 Å'],
    correctIndex: 0,
    explanation: 'Using the shortcut formula for electrons: λ = 1.227 / √V nm = 1.227 / √100 = 1.227 / 10 = 0.1227 nm = 1.227 Å.',
    topicTag: 'Matter Waves'
  }
];
