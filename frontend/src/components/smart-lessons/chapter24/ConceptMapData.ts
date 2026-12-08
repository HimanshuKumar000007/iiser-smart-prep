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
  visualizerKey: 'HuygensWavefrontVisualizer' | 'YDSEInterferencePatternVisualizer' | 'SingleSlitDiffractionVisualizer' | 'MalusLawPolarizationVisualizer';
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
  category: 'Wavefronts' | 'Superposition' | 'Interference (YDSE)' | 'Diffraction & Polarisation';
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
    title: 'Wavefronts, Refraction & Coherent Superposition',
    shortDesc: 'Huygens’ wavelets, geometric reflection/refraction proofs, and algebraic vector addition of wave fields',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Interference, Diffraction & Wave Polarisation',
    shortDesc: 'Young’s double slit experiment, Fraunhofer diffraction envelope, and transverse Malus-Brewster polarization',
    accentColor: '#8B5CF6',
    borderColor: '#7C3AED'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Huygens’ Principle and Wavefronts',
    shortTitle: 'Huygens & Wavefronts',
    description: 'Surfaces of constant optical phase (spherical, cylindrical, plane); rays as wavefront normals; secondary wavelets spreading at speed v; and forward envelope construction.',
    streamId: 'stream_a',
    iconName: 'Waves',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: 'v = f\\lambda, \\quad r = v\\Delta t',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'HuygensWavefrontVisualizer',
    corePrinciples: [
      'A wavefront is the locus of all adjacent points oscillating with identical optical phase.',
      'Light rays are always perpendicular to the wavefront surface at every point.',
      'Point source yields spherical wavefronts; line source yields cylindrical wavefronts; distant source yields plane wavefronts.'
    ],
    pitfalls: [
      'Believing secondary wavelets travel backwards; Huygens’ postulate applies strictly to the forward envelope.',
      'Confusing wavefront shape with ray paths; rays are orthogonal trajectories.'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'Wavefront Topologies',
        shortCue: 'Spherical (point), cylindrical (line), plane (infinity)',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      },
      {
        id: 'c1-2',
        title: 'Secondary Wavelet Construction',
        shortCue: 'Forward tangent surface creates new wavefront',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'r = v\\Delta t'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Reflection & Refraction by Wave Theory',
    shortTitle: 'Wave Reflection & Refraction',
    description: 'Equal-time geometric proofs using Huygens’ wavelets; wave-speed reduction in denser media v = c/n; frequency invariance f’ = f; and wavelength contraction λ’ = λ/n.',
    streamId: 'stream_a',
    iconName: 'Sun',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: 'i = r, \\quad \\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}, \\quad \\lambda\' = \\frac{\\lambda}{n}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'HuygensWavefrontVisualizer',
    corePrinciples: [
      'Wave theory proved Snell’s law: v₁/v₂ = sin i / sin r, proving light travels SLOWER in optically denser media (contrasting Newton’s corpuscular theory).',
      'Frequency f is an intrinsic property of the emitting source; it NEVER changes upon entering a new optical medium.',
      'Wavelength inside medium contracts: λ_med = λ_vac / n.'
    ],
    pitfalls: [
      'Assuming frequency changes upon refraction (frequency is conserved!).',
      'Confusing wave velocity in medium v = c/n with group velocity in dispersive media.'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Wave Theory Proof of Snell’s Law',
        shortCue: 'Equal transit times across boundary prove n₁ sin i = n₂ sin r',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}'
      },
      {
        id: 'c2-2',
        title: 'Wavelength Contraction',
        shortCue: 'λ_med = λ / n, frequency f remains invariant',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\lambda_{\\mathrm{med}} = \\frac{\\lambda_0}{n}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Coherent and Incoherent Addition of Waves',
    shortTitle: 'Wave Superposition',
    description: 'Vector addition of electric field amplitudes; resultant intensity I = I₁ + I₂ + 2√(I₁I₂) cos φ; coherent interference vs incoherent time-averaged intensity ⟨I⟩ = I₁ + I₂.',
    streamId: 'stream_a',
    iconName: 'Activity',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: 'I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi, \\quad I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2, \\quad \\langle I_{\\mathrm{incoh}}\\rangle = I_1 + I_2',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'YDSEInterferencePatternVisualizer',
    corePrinciples: [
      'Coherence requires constant phase difference over time (Δφ = const); independent sources cannot be mutually coherent.',
      'Constructive interference (in-phase): φ = 2nπ → I_max = (√I₁ + √I₂)² (for equal sources, 4I₀).',
      'Destructive interference (out-of-phase): φ = (2n + 1)π → I_min = (√I₁ - √I₂)² (for equal sources, 0).',
      'Incoherent sources: ⟨cos φ⟩ = 0 over time, so intensities simply add: I = I₁ + I₂.'
    ],
    pitfalls: [
      'Assuming two independent light bulbs can produce visible interference fringes (random atomic transitions scramble phase on nanosecond scales).',
      'Thinking energy is destroyed at destructive interference; energy is merely redistributed from minima to maxima.'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Interference Intensity Equation',
        shortCue: 'I = I₁ + I₂ + 2√(I₁I₂) cos φ',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi'
      },
      {
        id: 'c3-2',
        title: 'Visibility & Contrast',
        shortCue: 'V = (I_max - I_min) / (I_max + I_min)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Interference & Young’s Double-Slit Experiment (YDSE)',
    shortTitle: 'Young’s Experiment (YDSE)',
    description: 'Path difference Δ = d sin θ ≈ dy/D; fringe width β = λD/d; central bright fringe; medium immersion effect β’ = β/n; and thin mica sheet fringe displacement Δy = (D/d)(n-1)t.',
    streamId: 'stream_b',
    iconName: 'Sliders',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.12)',
    borderColor: 'rgba(139, 92, 246, 0.35)',
    readTabConceptIndex: 3,
    keyFormula: '\\beta = \\frac{\\lambda D}{d}, \\quad I(y) = 4I_0 \\cos^2\\left(\\frac{\\pi d y}{\\lambda D}\\right), \\quad \\Delta y = \\frac{D}{d}(n - 1)t',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'YDSEInterferencePatternVisualizer',
    corePrinciples: [
      'Bright fringes occur at path difference Δ = nλ; dark fringes at Δ = (n - 1/2)λ.',
      'Fringe width β = λD/d is uniform and identical for all bright and dark fringes.',
      'Immersing apparatus in water of index n contracts fringe width: β’ = β / n.',
      'Inserting thin sheet of thickness t and index n in front of one slit shifts the entire pattern by Δy = (D/d)(n - 1)t towards that slit.'
    ],
    pitfalls: [
      'Assuming fringe width changes with order n in YDSE (unlike diffraction, YDSE fringes have uniform width β).',
      'Confusing linear fringe width β = λD/d with angular fringe width θ = λ/d (independent of D).'
    ],
    subConcepts: [
      {
        id: 'c4-1',
        title: 'Fringe Width & Geometry',
        shortCue: 'β = λD/d, angular width θ = λ/d',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\beta = \\frac{\\lambda D}{d}'
      },
      {
        id: 'c4-2',
        title: 'Thin Sheet Path Retardation',
        shortCue: 'Fringe shift Δy = (D/d)(n - 1)t',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\Delta y = \\frac{D}{d}(n - 1)t'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Diffraction of Light: Single-Slit Fraunhofer',
    shortTitle: 'Single-Slit Diffraction',
    description: 'Bending of light around edges; single-slit minima condition a sin θ = mλ; central maximum width W = 2λD/a; secondary maxima intensity decay; and comparison with YDSE.',
    streamId: 'stream_b',
    iconName: 'Radio',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.12)',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    readTabConceptIndex: 4,
    keyFormula: 'a \\sin\\theta = m\\lambda \\text{ (minima)}, \\quad W_{\\mathrm{central}} = \\frac{2\\lambda D}{a}, \\quad I = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'SingleSlitDiffractionVisualizer',
    corePrinciples: [
      'Condition for diffraction minima: a sin θ = mλ (m = ±1, ±2, ...); notice contrast with YDSE maxima formula!',
      'Central maximum has double the width of secondary maxima: W_central = 2(λD/a) = 2β.',
      'Intensity decays rapidly: Central max = I₀, 1st secondary max ≈ I₀ / 22 (4.5%), 2nd secondary max ≈ I₀ / 61 (1.6%).'
    ],
    pitfalls: [
      'Confusing single-slit minima condition (a sin θ = mλ) with double-slit maxima condition (d sin θ = nλ).',
      'Believing diffraction fringes have equal brightness; secondary maxima are extremely faint compared to central peak.'
    ],
    subConcepts: [
      {
        id: 'c5-1',
        title: 'Fraunhofer Minima Condition',
        shortCue: 'a sin θ = mλ (destructive interference across slit)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'a \\sin\\theta = m\\lambda'
      },
      {
        id: 'c5-2',
        title: 'Central Maximum Angular Width',
        shortCue: '2θ = 2λ / a, linear width W = 2λD / a',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'W = \\frac{2\\lambda D}{a}'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Polarisation of Light & Malus’s Law',
    shortTitle: 'Polarisation & Malus',
    description: 'Definitive proof of transverse wave nature of light; unpolarized vs linearly polarized light; Polaroid transmission I₁ = I₀/2; Malus’s law I = I₀ cos²θ; and Brewster’s polarization angle tan i_p = μ.',
    streamId: 'stream_b',
    iconName: 'Sun',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    readTabConceptIndex: 5,
    keyFormula: 'I = I_0 \\cos^2\\theta, \\quad \\tan i_p = \\mu, \\quad r_p + i_p = 90^\\circ',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'MalusLawPolarizationVisualizer',
    corePrinciples: [
      'Polarisation occurs ONLY in transverse waves; longitudinal sound waves cannot be polarized.',
      'Passing unpolarized light through an ideal polaroid reduces intensity strictly to 50%: I₁ = I₀ / 2.',
      'Malus’s law: Transmission through second rotated polaroid (analyzer) is I = I₁ cos²θ.',
      'Brewster’s Law: At incident angle tan i_p = μ, reflected light is 100% plane-polarized perpendicular to plane of incidence, and reflected ray is perpendicular to refracted ray.'
    ],
    pitfalls: [
      'Forgetting that the first polaroid cuts unpolarized light by 50% regardless of its orientation angle!',
      'Assuming sound waves can be polarized (longitudinal waves oscillate parallel to propagation).'
    ],
    subConcepts: [
      {
        id: 'c6-1',
        title: 'Malus’s Law Transmission',
        shortCue: 'I = I₀ cos²θ between analyzer and polarizer',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'I = I_0 \\cos^2\\theta'
      },
      {
        id: 'c6-2',
        title: 'Brewster’s Angle & Complete Polarization',
        shortCue: 'tan i_p = μ, reflected ray ⊥ refracted ray',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\tan i_p = \\mu'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Wavelength in Refracting Medium',
    category: 'Wavefronts',
    latex: '\\lambda\' = \\frac{\\lambda}{n}, \\quad v = \\frac{c}{n}',
    variables: 'n: Refractive index, λ: Vacuum wavelength, f: Frequency',
    conditions: 'Homogeneous isotropic dielectric medium',
    trap: 'Frequency f is strictly invariant across all boundaries.'
  },
  {
    id: 'f2',
    name: 'Superposition Resultant Intensity',
    category: 'Superposition',
    latex: 'I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi',
    variables: 'I₁, I₂: Slit intensities, φ: Mutual phase difference',
    conditions: 'Coherent electromagnetic waves of identical frequency',
    trap: 'If sources are incoherent, phase averages to zero: I = I₁ + I₂.'
  },
  {
    id: 'f3',
    name: 'Maximum & Minimum Interference Intensities',
    category: 'Superposition',
    latex: 'I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2, \\quad I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2',
    variables: 'Equal sources (I₁ = I₂ = I₀): I_max = 4I₀, I_min = 0',
    conditions: 'Coherent waves at Δφ = 2nπ (max) and (2n+1)π (min)',
    trap: 'I_max is 4I₀, NOT 2I₀! Amplitude doubles, so intensity quadruples.'
  },
  {
    id: 'f4',
    name: 'YDSE Fringe Width',
    category: 'Interference (YDSE)',
    latex: '\\beta = \\frac{\\lambda D}{d}, \\quad \\theta = \\frac{\\lambda}{d}',
    variables: 'λ: Wavelength, D: Screen distance, d: Slit separation',
    conditions: 'Small angle approximation (d << D, y << D)',
    trap: 'Fringe width β is uniform across the entire field of view in YDSE.'
  },
  {
    id: 'f5',
    name: 'Thin Film Fringe Displacement',
    category: 'Interference (YDSE)',
    latex: '\\Delta y = \\frac{D}{d}(n - 1)t = \\frac{\\beta}{\\lambda}(n - 1)t',
    variables: 't: Film thickness, n: Refractive index of film',
    conditions: 'Transparent sheet placed across one slit aperture',
    trap: 'Pattern shifts towards the slit covered by the sheet, with no change in fringe width β.'
  },
  {
    id: 'f6',
    name: 'Single-Slit Fraunhofer Minima Condition',
    category: 'Diffraction & Polarisation',
    latex: 'a \\sin\\theta = m\\lambda \\quad (m = \\pm 1, \\pm 2, \\dots)',
    variables: 'a: Slit width, m: Non-zero integer order',
    conditions: 'Parallel ray incidence from distant/collimated source',
    trap: 'Notice that a sin θ = mλ is MINIMA for diffraction, whereas d sin θ = nλ is MAXIMA for YDSE!'
  },
  {
    id: 'f7',
    name: 'Central Diffraction Maximum Linear Width',
    category: 'Diffraction & Polarisation',
    latex: 'W_{\\mathrm{central}} = \\frac{2\\lambda D}{a} = 2\\beta_{\\mathrm{secondary}}',
    variables: 'W: Total linear span between first minima on either side',
    conditions: 'Fraunhofer single-slit geometry',
    trap: 'The central maximum is TWICE as wide as secondary maxima.'
  },
  {
    id: 'f8',
    name: 'Malus’s Law of Polarization',
    category: 'Diffraction & Polarisation',
    latex: 'I = I_0 \\cos^2\\theta',
    variables: 'I₀: Intensity of linearly polarized light, θ: Angle between axes',
    conditions: 'Ideal Polaroid analyzer',
    trap: 'If light entering first polaroid is unpolarized, intensity is I_unpol / 2.'
  },
  {
    id: 'f9',
    name: 'Brewster’s Law of Complete Polarization',
    category: 'Diffraction & Polarisation',
    latex: '\\tan i_p = \\mu, \\quad i_p + r_p = 90^\\circ',
    variables: 'i_p: Polarizing angle, μ: Refractive index of dielectric',
    conditions: 'Reflection at dielectric boundary',
    trap: 'At Brewster angle, the reflected and refracted rays are mutually perpendicular.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Wavefronts & Huygens',
    targetChapter: 'Ray Optics (Ch 23)',
    relationship: 'Ray Trajectory as Wavefront Normal',
    takeaway: 'Geometric rays in ray optics are simply the orthogonal trajectories showing the local direction of energy propagation of wavefronts.'
  },
  {
    id: 'b2',
    sourceModule: 'Snell Wave Proof',
    targetChapter: 'Electromagnetic Waves (Ch 22)',
    relationship: 'Phase Velocity & Boundary Conditions',
    takeaway: 'Wave speed v = 1/√(με) explains why light slows down in denser materials and validates Snell’s law as phase matching along interfaces.'
  },
  {
    id: 'b3',
    sourceModule: 'Coherent Superposition',
    targetChapter: 'Oscillations & Waves (Ch 13 & 14)',
    relationship: 'Linear Superposition & Phasor Addition',
    takeaway: 'The interference intensity equation I = I₁ + I₂ + 2√(I₁I₂) cos φ is identical to the mathematical superposition of two simple harmonic oscillators.'
  },
  {
    id: 'b4',
    sourceModule: 'Young’s Experiment (YDSE)',
    targetChapter: 'Dual Nature of Matter (Ch 25)',
    relationship: 'de Broglie Matter Wave Interference',
    takeaway: 'Electrons, neutrons, and C₆₀ buckyballs display the identical double-slit interference fringe pattern with fringe width β = λ_dB D / d.'
  },
  {
    id: 'b5',
    sourceModule: 'Single-Slit Diffraction',
    targetChapter: 'Ray Optics — Optical Instruments',
    relationship: 'Resolving Power & Airy Discs',
    takeaway: 'The diffraction limit sets the fundamental resolution boundary of telescopes and microscopes via Rayleigh’s criterion θ = 1.22 λ / D.'
  },
  {
    id: 'b6',
    sourceModule: 'Polarisation & Malus',
    targetChapter: 'Electromagnetic Waves (Ch 22)',
    relationship: 'Transverse Vector Field Oscillation',
    takeaway: 'Polarization provides irrefutable proof that light waves are transverse vector oscillations (E and B), rejecting longitudinal scalar pressure models.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question: 'In Young’s double-slit experiment, if the entire apparatus is immersed in water of refractive index 4/3, the fringe width will:',
    options: [
      'Increase by a factor of 4/3',
      'Decrease to 3/4 of its initial value',
      'Remain unchanged',
      'Disappear completely'
    ],
    correctIndex: 1,
    explanation: 'Fringe width is β = λD/d. In water, the wavelength contracts to λ’ = λ / n = λ / (4/3) = (3/4)λ. Since D and d remain unchanged, the new fringe width becomes β’ = (3/4)β (decreases to 3/4 of initial value).',
    topicTag: 'YDSE Interference'
  },
  {
    id: 'mc2',
    question: 'Two coherent monochromatic light beams of intensities I and 4I are superimposed. What are the maximum and minimum possible intensities in the resulting interference pattern?',
    options: ['5I and 3I', '9I and I', '9I and 3I', '5I and I'],
    correctIndex: 1,
    explanation: 'I_max = (√I₁ + √I₂)² = (√I + √4I)² = (√I + 2√I)² = (3√I)² = 9I. I_min = (√I₁ - √I₂)² = (√4I - √I)² = (2√I - √I)² = (√I)² = I. Therefore, the extremes are 9I and I.',
    topicTag: 'Coherent Superposition'
  },
  {
    id: 'mc3',
    question: 'In a single-slit Fraunhofer diffraction experiment with a slit of width a, the first diffraction minimum occurs at an angle of 30° for light of wavelength 6000 Å. The slit width a is:',
    options: ['1.2 × 10⁻⁶ m', '6.0 × 10⁻⁷ m', '3.0 × 10⁻⁶ m', '2.4 × 10⁻⁵ m'],
    correctIndex: 0,
    explanation: 'For a single slit, the condition for minima is a sin θ = mλ. For the first minimum (m = 1): a sin(30°) = 1 × λ → a (0.5) = 6000 × 10⁻¹⁰ m. Therefore, a = (6000 × 10⁻¹⁰) / 0.5 = 1.2 × 10⁻⁶ m.',
    topicTag: 'Single-Slit Diffraction'
  },
  {
    id: 'mc4',
    question: 'Unpolarized light of intensity I₀ is incident on a system of two Polaroid sheets whose transmission axes are inclined at 60° to each other. The intensity of light transmitted through the system is:',
    options: ['I₀ / 4', 'I₀ / 8', '3I₀ / 8', 'I₀ / 2'],
    correctIndex: 1,
    explanation: 'After passing through the first polaroid, the unpolarized light becomes linearly polarized with intensity I₁ = I₀ / 2. By Malus’s law, transmission through the second polaroid is I₂ = I₁ cos²(60°) = (I₀ / 2) × (1/2)² = (I₀ / 2) × (1/4) = I₀ / 8.',
    topicTag: 'Polarisation'
  },
  {
    id: 'mc5',
    question: 'When light is reflected from the surface of a glass plate of refractive index μ at Brewster’s angle i_p, the angle between the reflected ray and the refracted ray is:',
    options: ['0°', '45°', '90°', '180°'],
    correctIndex: 2,
    explanation: 'By Brewster’s law, tan i_p = μ. From Snell’s law, μ = sin i_p / sin r_p. Equating both: sin i_p / cos i_p = sin i_p / sin r_p → cos i_p = sin r_p = cos(90° - r_p). Therefore, i_p + r_p = 90°. The angle between reflected and refracted rays is 180° - (i_p + r_p) = 180° - 90° = 90° (strictly perpendicular).',
    topicTag: 'Brewster’s Law'
  }
];
