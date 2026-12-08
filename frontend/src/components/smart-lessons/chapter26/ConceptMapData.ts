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
  visualizerKey: 'RutherfordScatteringVisualizer' | 'BohrOrbitEnergyVisualizer' | 'HydrogenSpectralSeriesVisualizer' | 'DeBroglieStandingWaveVisualizer';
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
  category: 'Rutherford Scattering' | 'Bohr Quantisation & Radii' | 'Energy Levels & Virial' | 'Spectral Series';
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
    title: 'Nuclear Discovery & Spectroscopy Paradox',
    shortDesc: 'Geiger-Marsden scattering, nuclear discovery, classical collapse paradox, and atomic line spectra',
    accentColor: '#38BDF8',
    borderColor: '#0284C7'
  },
  {
    id: 'stream_b',
    title: 'Bohr Semiclassical Model & de Broglie Waves',
    shortDesc: 'Angular momentum quantisation, stationary orbits, Rydberg series, and circular standing matter waves',
    accentColor: '#8B5CF6',
    borderColor: '#7C3AED'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Alpha-Particle Scattering & Rutherford’s Nuclear Model',
    shortTitle: 'Rutherford Scattering',
    description: 'Geiger-Marsden gold foil experiment, Coulomb central force scattering, distance of closest approach r_min, impact parameter b, and discovery of the dense massive nucleus.',
    streamId: 'stream_a',
    iconName: 'Target',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: 'r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K}, \\quad b = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{K}\\cot\\left(\\frac{\\theta}{2}\\right)',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'RutherfordScatteringVisualizer',
    corePrinciples: [
      'Over 99.8% of alpha particles pass straight through gold foil without deflection.',
      'Only about 1 in 8,000 is deflected by more than 90°, proving all positive charge and nearly all mass is concentrated in a tiny nucleus (< 10⁻¹⁴ m).',
      'Number of scattered particles obeys Rutherford cross section: N(θ) ∝ 1 / sin⁴(θ/2).'
    ],
    pitfalls: [
      'Confusing impact parameter b = 0 with maximum deflection (b = 0 gives θ = 180° head-on rebound, not 0°).',
      'Forgetting that nuclear radius R is strictly smaller than the calculated distance of closest approach r_min.'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'Distance of Closest Approach',
        shortCue: 'r_min = 2Ze² / (4πε₀ K) at b = 0',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'r_{\\min} = \\frac{2Ze^2}{4\\pi\\varepsilon_0 K}'
      },
      {
        id: 'c1-2',
        title: 'Impact Parameter & Scattering Cross-Section',
        shortCue: 'b ∝ cot(θ/2), N(θ) ∝ 1/sin⁴(θ/2)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Atomic Spectra — Emission and Absorption',
    shortTitle: 'Atomic Spectra',
    description: 'Continuous thermal emission versus discrete elemental line spectra, excitation and de-excitation mechanisms, Fraunhofer solar absorption lines, and the failure of classical electrodynamics.',
    streamId: 'stream_a',
    iconName: 'Sun',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: '\\Delta E = hf = \\frac{hc}{\\lambda} = |E_i - E_f|',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'HydrogenSpectralSeriesVisualizer',
    corePrinciples: [
      'Isolated atoms in gaseous state emit discrete, sharp line spectra unique to each chemical element.',
      'Classical electrodynamics (Larmor formula P ∝ a²) fails completely by predicting continuous radiation and orbital collapse within 10⁻¹¹ s.',
      'Photons are emitted or absorbed only when electrons jump between discrete atomic energy levels.'
    ],
    pitfalls: [
      'Assuming atomic spectra in solids are line spectra; solids exhibit broad continuous bands due to lattice overlap.',
      'Thinking absorption lines exist at every emission wavelength (at room temperature, absorption occurs only from the ground state!).'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Emission vs Absorption Lines',
        shortCue: 'Dark lines on bright background vs bright lines on dark background',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c2-2',
        title: 'Classical Orbital Collapse Paradox',
        shortCue: 'Accelerating electron radiates P ∝ a², spiraling in 10⁻¹¹ s',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: 'P = \\frac{e^2 a^2}{6\\pi\\varepsilon_0 c^3}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Bohr Model of the Hydrogen Atom',
    shortTitle: 'Bohr Hydrogen Model',
    description: 'Niels Bohr’s three quantum postulates, centripetal Coulomb balance, derivation of quantized orbital radii r_n ∝ n²/Z, orbital velocities v_n ∝ Z/n, and total energy E_n = -13.6 Z²/n² eV.',
    streamId: 'stream_b',
    iconName: 'Atom',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: 'r_n = a_0\\frac{n^2}{Z}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}, \\quad E = -K = \\frac{U}{2}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'BohrOrbitEnergyVisualizer',
    corePrinciples: [
      'Postulate 1: Electrons revolve in stationary non-radiating circular orbits.',
      'Postulate 2: Orbital angular momentum is quantized in units of ℏ: L = mvr = n(h / 2π).',
      'Postulate 3: Transition radiation condition: hf = E_i - E_f.',
      'Virial theorem applies: Total energy E is negative, kinetic energy K = -E, potential energy U = 2E.'
    ],
    pitfalls: [
      'Forgetting the Z² factor when applying formulas to hydrogen-like ions (He⁺: Z=2, Li²⁺: Z=3, Be³⁺: Z=4).',
      'Mixing up signs in the Virial relation: Potential energy U is always negative and twice the magnitude of total energy E.'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Postulates & Quantised Radii',
        shortCue: 'L = nℏ, r_n = 0.529 (n²/Z) Å',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'r_n = \\frac{\\varepsilon_0 h^2 n^2}{\\pi m_e Z e^2}'
      },
      {
        id: 'c3-2',
        title: 'Virial Energy Theorem',
        shortCue: 'E_n = -K = U/2 = -13.6 (Z²/n²) eV',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'E_n = -13.6 \\frac{Z^2}{n^2} \\text{ eV}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'The Line Spectra of the Hydrogen Atom',
    shortTitle: 'Hydrogen Line Spectra',
    description: 'Theoretical derivation of the universal Rydberg formula, Lyman, Balmer, Paschen, Brackett, and Pfund series, visible Balmer lines, series limits, and transition combinatorics N = n(n-1)/2.',
    streamId: 'stream_b',
    iconName: 'Zap',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 3,
    keyFormula: '\\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\quad N = \\frac{n(n-1)}{2}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'HydrogenSpectralSeriesVisualizer',
    corePrinciples: [
      'Lyman series (n_f = 1) lies entirely in the Ultraviolet (UV) spectrum.',
      'Balmer series (n_f = 2) contains the only visible lines in the hydrogen spectrum (H_alpha = 656.3 nm, H_beta = 486.1 nm).',
      'Paschen (n_f = 3), Brackett (n_f = 4), and Pfund (n_f = 5) all lie in the Infrared (IR) spectrum.',
      'Shortest wavelength (series limit) occurs when transition originates from n_i = ∞: λ_min = n_f² / (R_H Z²).'
    ],
    pitfalls: [
      'Confusing the longest wavelength with series limit (longest wavelength corresponds to adjacent level n_i = n_f + 1; shortest wavelength corresponds to n_i = ∞).',
      'Using N = n(n-1)/2 when emission is restricted to transitions terminating at n_f > 1.'
    ],
    subConcepts: [
      {
        id: 'c4-1',
        title: 'The Five Spectral Series',
        shortCue: 'Lyman (UV), Balmer (Visible), Paschen/Brackett/Pfund (IR)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{1}{\\lambda} = R_H \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)'
      },
      {
        id: 'c4-2',
        title: 'Transition Combinatorics & Series Limits',
        shortCue: 'N = n(n-1)/2, λ_min = n_f² / R_H',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lambda_{\\min} = \\frac{n_f^2}{R_H Z^2}'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'De Broglie’s Explanation of Bohr’s Second Postulate',
    shortTitle: 'de Broglie Quantisation',
    description: 'Phase matching of circular electron standing waves 2πr = nλ, constructive interference around circular trajectories, and the fundamental wave-mechanical derivation of angular momentum quantisation mvr = nℏ.',
    streamId: 'stream_b',
    iconName: 'Sparkles',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.12)',
    borderColor: 'rgba(139, 92, 246, 0.35)',
    readTabConceptIndex: 4,
    keyFormula: '2\\pi r_n = n \\lambda = n \\left(\\frac{h}{m_e v_n}\\right) \\implies m_e v_n r_n = n \\frac{h}{2\\pi} = n\\hbar',
    examFrequency: 'High',
    difficulty: 'Advanced',
    visualizerKey: 'DeBroglieStandingWaveVisualizer',
    corePrinciples: [
      'Only circular orbits whose circumferences contain an integral number of de Broglie wavelengths can sustain stable standing waves.',
      'Non-integral wavelengths interfere destructively with themselves, causing the wave amplitude to vanish.',
      'Transforms Bohr’s ad-hoc empirical postulate (mvr = nℏ) into a natural wave-mechanical boundary condition.'
    ],
    pitfalls: [
      'Thinking the standing wave is a transverse electromagnetic wave; it is a matter wave (probability amplitude).',
      'Forgetting that the de Broglie wavelength λ_n increases as n increases (since λ_n = 2πr_n / n ∝ n² / n = n).'
    ],
    subConcepts: [
      {
        id: 'c5-1',
        title: 'Circular Standing Wave Condition',
        shortCue: '2πr = nλ for constructive interference',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '2\\pi r_n = n \\lambda'
      },
      {
        id: 'c5-2',
        title: 'Derivation of Bohr Angular Momentum',
        shortCue: 'λ = h/p yields mvr = n(h/2π)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'm_e v_n r_n = n \\hbar'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Distance of Closest Approach',
    category: 'Rutherford Scattering',
    latex: 'r_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{K} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{4Ze^2}{m_\\alpha v^2}',
    variables: 'Z = atomic number, e = elementary charge, K = initial kinetic energy',
    conditions: 'Head-on collision (impact parameter b = 0); non-relativistic alpha particle',
    trap: 'Calculates upper limit of nuclear radius; R_nucleus < r_min'
  },
  {
    id: 'f2',
    name: 'Impact Parameter Relation',
    category: 'Rutherford Scattering',
    latex: 'b = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{K}\\cot\\left(\\frac{\\theta}{2}\\right)',
    variables: 'b = impact parameter, θ = scattering angle, K = kinetic energy',
    conditions: 'Coulomb inverse-square repulsion between point charges',
    trap: 'b = 0 gives θ = 180° (head-on reversal); b → ∞ gives θ → 0°'
  },
  {
    id: 'f3',
    name: 'Rutherford Differential Cross-Section',
    category: 'Rutherford Scattering',
    latex: 'N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}',
    variables: 'N(θ) = number of particles detected at scattering angle θ',
    conditions: 'Single scattering event in thin metallic foil',
    trap: 'As θ approaches 0, N diverges; invalid for forward beam overlap'
  },
  {
    id: 'f4',
    name: 'Bohr Angular Momentum Quantisation',
    category: 'Bohr Quantisation & Radii',
    latex: 'L_n = m_e v_n r_n = n\\frac{h}{2\\pi} = n\\hbar, \\quad n = 1, 2, 3, \\dots',
    variables: 'm_e = electron mass, v_n = speed, r_n = radius, n = principal quantum number',
    conditions: 'Hydrogen-like one-electron ions in circular orbits',
    trap: 'Does not apply to multi-electron atoms without shielding corrections'
  },
  {
    id: 'f5',
    name: 'Quantised Orbital Radius',
    category: 'Bohr Quantisation & Radii',
    latex: 'r_n = \\frac{\\varepsilon_0 h^2 n^2}{\\pi m_e Z e^2} = a_0 \\frac{n^2}{Z} \\approx 0.529\\frac{n^2}{Z} \\text{ \\AA}',
    variables: 'a_0 = Bohr radius = 0.529 Å, Z = nuclear charge, n = orbit index',
    conditions: 'Single-electron system (H, He⁺, Li²⁺)',
    trap: 'Radius scales as n² / Z, NOT n / Z'
  },
  {
    id: 'f6',
    name: 'Orbital Speed of Electron',
    category: 'Bohr Quantisation & Radii',
    latex: 'v_n = \\frac{Z e^2}{2\\varepsilon_0 h n} = c\\alpha \\frac{Z}{n} = \\left(\\frac{c}{137}\\right)\\frac{Z}{n}',
    variables: 'c = speed of light, α = fine-structure constant ≈ 1/137',
    conditions: 'Non-relativistic orbit (valid when v_n << c, typically for Z < 20)',
    trap: 'Speed decreases as 1/n; outermost electrons move slowest'
  },
  {
    id: 'f7',
    name: 'Bohr Total Energy & Virial Theorem',
    category: 'Energy Levels & Virial',
    latex: 'E_n = -13.6 \\frac{Z^2}{n^2}\\text{ eV}, \\quad K_n = -E_n, \\quad U_n = 2E_n',
    variables: 'E_n = total energy, K_n = kinetic energy, U_n = electrostatic potential energy',
    conditions: 'Coulomb central force potential V(r) ∝ 1/r',
    trap: 'Potential energy is negative; total energy is negative; kinetic energy is strictly positive'
  },
  {
    id: 'f8',
    name: 'Generalised Rydberg Formula',
    category: 'Spectral Series',
    latex: '\\frac{1}{\\lambda} = R_H Z^2 \\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right), \\quad R_H = 1.09737 \\times 10^7 \\text{ m}^{-1}',
    variables: 'R_H = Rydberg constant, n_f = lower state, n_i = upper state',
    conditions: 'Emission when n_i > n_f; absorption when n_i < n_f',
    trap: 'Multiply by Z² when applying to hydrogen-like ions (He⁺, Li²⁺)'
  },
  {
    id: 'f9',
    name: 'de Broglie Standing Wave Condition',
    category: 'Spectral Series',
    latex: '2\\pi r_n = n\\lambda = n\\frac{h}{p} \\implies L_n = n\\hbar',
    variables: 'r_n = orbit radius, λ = de Broglie wavelength, n = integer wave count',
    conditions: 'Constructive phase coherence in circular periodic orbit',
    trap: 'Wavelength λ_n = 2πr_n / n scales linearly with n (λ_n ∝ n)'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Module 01 (Rutherford Scattering)',
    targetChapter: 'Electrostatics (Chapter 15)',
    relationship: 'Coulomb Force Central Field',
    takeaway: 'Scattering trajectory is a hyperbola governed by inverse-square Coulomb potential U(r) = q₁q₂ / (4πε₀r).'
  },
  {
    id: 'b2',
    sourceModule: 'Module 02 (Atomic Spectra)',
    targetChapter: 'Dual Nature of Radiation (Chapter 25)',
    relationship: 'Photon Quanta Hypothesis',
    takeaway: 'Spectral line emission occurs when single photons of energy E = hf are emitted during atomic de-excitation.'
  },
  {
    id: 'b3',
    sourceModule: 'Module 03 (Bohr Model)',
    targetChapter: 'Gravitation & Planetary Orbits',
    relationship: 'Virial Theorem in Central Potentials',
    takeaway: 'Any 1/r potential obeys the universal Virial Theorem: total orbital energy E = -K = U/2.'
  },
  {
    id: 'b4',
    sourceModule: 'Module 04 (Line Spectra)',
    targetChapter: 'Wave Optics (Chapter 24)',
    relationship: 'Spectrometers & Diffraction Gratings',
    takeaway: 'Atomic spectral lines are resolved using diffraction gratings obeying d sin θ = mλ.'
  },
  {
    id: 'b5',
    sourceModule: 'Module 05 (de Broglie Quantisation)',
    targetChapter: 'Waves & Sound (Chapter 14)',
    relationship: 'Standing Waves & Boundary Conditions',
    takeaway: 'Quantisation is fundamentally identical to normal standing modes in a closed organ pipe or vibrating string.'
  },
  {
    id: 'b6',
    sourceModule: 'Module 03 (Energy Levels)',
    targetChapter: 'Nuclei (Chapter 27)',
    relationship: 'Nuclear Coulomb Well & Size',
    takeaway: 'Atomic transitions release eV; nuclear transitions release MeV (~ 10⁶ times more energy).'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'q1',
    question: 'In the Rutherford scattering experiment, if the kinetic energy of the incident alpha particle is doubled, the distance of closest approach r_min will become:',
    options: ['Halved (r_min / 2)', 'Doubled (2 r_min)', 'One fourth (r_min / 4)', 'Unchanged'],
    correctIndex: 0,
    explanation: 'Distance of closest approach r_min is inversely proportional to kinetic energy: r_min = 2Ze² / (4πε₀ K). Doubling K halves r_min.',
    topicTag: 'Rutherford Scattering'
  },
  {
    id: 'q2',
    question: 'According to Bohr’s model, the ratio of the radius of the first orbit of He⁺ to that of the second orbit of Li²⁺ is:',
    options: ['3 : 8', '1 : 2', '3 : 4', '9 : 4'],
    correctIndex: 0,
    explanation: 'Orbital radius r ∝ n² / Z. For He⁺ (Z=2, n=1): r₁ = 1 / 2. For Li²⁺ (Z=3, n=2): r₂ = 4 / 3. Ratio = (1/2) / (4/3) = 3 / 8.',
    topicTag: 'Bohr Radii'
  },
  {
    id: 'q3',
    question: 'If the total energy of an electron in a hydrogen atom is -3.4 eV, its kinetic energy and potential energy are respectively:',
    options: ['+3.4 eV, -6.8 eV', '-3.4 eV, +6.8 eV', '+6.8 eV, -3.4 eV', '+1.7 eV, -5.1 eV'],
    correctIndex: 0,
    explanation: 'By the Virial Theorem: Kinetic energy K = -E = -(-3.4) = +3.4 eV. Potential energy U = 2E = 2(-3.4) = -6.8 eV.',
    topicTag: 'Virial Theorem'
  },
  {
    id: 'q4',
    question: 'The ratio of the longest wavelength in the Lyman series to the longest wavelength in the Balmer series of the hydrogen atom is:',
    options: ['5 / 27', '27 / 5', '1 / 4', '4 / 9'],
    correctIndex: 0,
    explanation: 'Longest Lyman: 1/λ_L = R(1 - 1/4) = 3R/4 ⟹ λ_L = 4/(3R). Longest Balmer: 1/λ_B = R(1/4 - 1/9) = 5R/36 ⟹ λ_B = 36/(5R). Ratio = (4/3R) / (36/5R) = (4/3) * (5/36) = 5 / 27.',
    topicTag: 'Spectral Series'
  },
  {
    id: 'q5',
    question: 'What is the de Broglie wavelength of an electron in the 3rd Bohr orbit of a hydrogen atom in terms of the Bohr radius a₀?',
    options: ['2π a₀', '6π a₀', '3π a₀', '9 a₀'],
    correctIndex: 1,
    explanation: 'Radius of 3rd orbit is r₃ = a₀ n² = 9 a₀. By the de Broglie condition 2π r₃ = n λ ⟹ 2π (9 a₀) = 3 λ ⟹ λ = 6π a₀.',
    topicTag: 'de Broglie Quantisation'
  }
];
