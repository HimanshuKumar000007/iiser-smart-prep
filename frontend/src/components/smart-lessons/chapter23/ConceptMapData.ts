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
  visualizerKey: 'SphericalMirrorRayVisualizer' | 'SnellAndTIRVisualizer' | 'ThinLensMakerVisualizer' | 'PrismDispersionVisualizer';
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
  category: 'Mirrors & Reflection' | 'Refraction & TIR' | 'Lenses & Surfaces' | 'Prisms & Instruments';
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
    title: 'Geometric Reflection & Boundary Refraction',
    shortDesc: 'Spherical mirror conjugate foci, Snell’s law, lateral displacement, and critical angle TIR',
    accentColor: '#F59E0B',
    borderColor: '#D97706'
  },
  {
    id: 'stream_b',
    title: 'Curved Surfaces, Thin Lenses & Instruments',
    shortDesc: 'Lens maker’s formula, dioptric power, symmetric prism deviation, and magnifying instruments',
    accentColor: '#10B981',
    borderColor: '#059669'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Reflection of Light by Spherical Mirrors',
    shortTitle: 'Spherical Mirrors',
    description: 'Focal length f = R/2, Cartesian sign conventions, mirror equation 1/f = 1/v + 1/u, transverse magnification m = -v/u, and systematic ray construction.',
    streamId: 'stream_a',
    iconName: 'Eye',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    readTabConceptIndex: 0,
    keyFormula: '\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}, \\quad m = -\\frac{v}{u} = \\frac{f}{f - u}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'SphericalMirrorRayVisualizer',
    corePrinciples: [
      'Cartesian sign convention: Incident light direction is positive; concave mirror f < 0, convex mirror f > 0.',
      'Paraxial rays: Valid for small apertures where sin θ ≈ θ.',
      'Convex mirror always forms virtual, erect, and diminished image (m < 1) regardless of object position.'
    ],
    pitfalls: [
      'Forgetting the negative sign in mirror magnification: m = -v/u (unlike lens m = +v/u).',
      'Plugging in known signs but forgetting to keep the unknown sign inside the variable.'
    ],
    subConcepts: [
      {
        id: 'c1-1',
        title: 'Mirror Formula & Conjugate Foci',
        shortCue: '1/v + 1/u = 1/f in Cartesian coordinates',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}'
      },
      {
        id: 'c1-2',
        title: 'Transverse Magnification',
        shortCue: 'm = -v/u = f/(f - u)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'm = -\\frac{v}{u}'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Refraction of Light & Snell’s Law',
    shortTitle: 'Refraction & Snell',
    description: 'Wave-speed change across optical boundaries; Snell’s invariant n₁ sin i = n₂ sin r; lateral shift through parallel slabs; and normal apparent depth.',
    streamId: 'stream_a',
    iconName: 'Sun',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.12)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    readTabConceptIndex: 1,
    keyFormula: 'n_1 \\sin i = n_2 \\sin r, \\quad d = t \\frac{\\sin(i - r)}{\\cos r}, \\quad h_{\\mathrm{app}} = \\frac{h}{\\mu}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'SnellAndTIRVisualizer',
    corePrinciples: [
      'Frequency f remains strictly constant during refraction; wavelength λ and speed v change: λ = λ₀ / n.',
      'Rarer to denser bends towards normal (r < i); denser to rarer bends away from normal (r > i).',
      'Apparent depth of object in denser medium viewed normally from rarer medium: h_app = h_real / μ.'
    ],
    pitfalls: [
      'Confusing whether to multiply or divide by μ: Object in denser viewed from rarer is shallower (h/μ); object in rarer viewed from denser is deeper (μh).',
      'Using angles measured from the interface surface instead of the surface normal.'
    ],
    subConcepts: [
      {
        id: 'c2-1',
        title: 'Snell’s Law Invariance',
        shortCue: 'n₁ sin i = n₂ sin r',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'n_1 \\sin i = n_2 \\sin r'
      },
      {
        id: 'c2-2',
        title: 'Lateral Displacement in Glass Slab',
        shortCue: 'Emergent ray is parallel to incident ray, shifted by d',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'd = t \\frac{\\sin(i - r)}{\\cos r}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Total Internal Reflection & Optical Fibres',
    shortTitle: 'TIR & Optical Fibres',
    description: 'Conditions for 100% light reflectance at denser-to-rarer boundaries; critical angle sin C = n₂/n₁; optical fibres, numerical aperture, and natural mirages.',
    streamId: 'stream_a',
    iconName: 'Zap',
    accentHex: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.12)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    readTabConceptIndex: 2,
    keyFormula: '\\sin C = \\frac{n_2}{n_1}, \\quad \\text{NA} = \\sqrt{n_{\\mathrm{core}}^2 - n_{\\mathrm{cladding}}^2}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'SnellAndTIRVisualizer',
    corePrinciples: [
      'Two essential conditions: Light must travel from denser to rarer medium (n₁ > n₂), and angle of incidence must exceed critical angle (i > C).',
      'TIR provides 100% reflectance with zero energy loss, vastly superior to silvered mirrors.',
      'Optical fibres: Core index n₁ > Cladding index n₂ ensures light remains trapped by successive TIR bounces.'
    ],
    pitfalls: [
      'Attempting TIR from rarer to denser medium (mathematically impossible as sin r would need to be < sin i).',
      'Assuming light loses intensity upon repeated TIR reflection; loss in fibers is solely due to material absorption/scattering.'
    ],
    subConcepts: [
      {
        id: 'c3-1',
        title: 'Critical Angle Derivation',
        shortCue: 'sin C = n₂/n₁, grazing emergence at r = 90°',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sin C = \\frac{n_2}{n_1}'
      },
      {
        id: 'c3-2',
        title: 'Optical Fibre Numerical Aperture',
        shortCue: 'NA = √(n_core² - n_clad²)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\text{NA} = \\sqrt{n_1^2 - n_2^2}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Spherical Surfaces & Thin Lenses',
    shortTitle: 'Curved Surfaces & Lenses',
    description: 'Refraction at single curved surface n₂/v - n₁/u = (n₂-n₁)/R; Lens Maker’s equation; thin lens formula 1/v - 1/u = 1/f; power in dioptres P = 1/f; and thin lens combinations.',
    streamId: 'stream_b',
    iconName: 'Sliders',
    accentHex: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.12)',
    borderColor: 'rgba(139, 92, 246, 0.35)',
    readTabConceptIndex: 3,
    keyFormula: '\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}, \\quad \\frac{1}{f} = \\left(\\frac{n_l}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'ThinLensMakerVisualizer',
    corePrinciples: [
      'Single spherical surface: n₂/v - n₁/u = (n₂ - n₁) / R, where light travels from medium n₁ into medium n₂.',
      'Thin lens formula: 1/v - 1/u = 1/f (notice negative sign on u).',
      'Power in dioptres P = 1/f (with f in meters); combination of lenses in contact: P = P₁ + P₂.',
      'Immersion effect: When lens is immersed in liquid of higher index than lens, convex lens becomes diverging!'
    ],
    pitfalls: [
      'Mixing up R₁ and R₂ signs in Lens Maker’s formula: For equiconvex lens, R₁ = +R and R₂ = -R.',
      'Calculating optical power with focal length in cm instead of converting to meters.'
    ],
    subConcepts: [
      {
        id: 'c4-1',
        title: 'Single Spherical Refracting Boundary',
        shortCue: 'n₂/v - n₁/u = (n₂ - n₁)/R',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}'
      },
      {
        id: 'c4-2',
        title: 'Lens Maker’s Formula',
        shortCue: '1/f = (n_l/n_m - 1)(1/R₁ - 1/R₂)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{1}{f} = \\left(\\frac{n_l}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)'
      },
      {
        id: 'c4-3',
        title: 'Optical Power in Dioptres',
        shortCue: 'P = 1/f(m), P_eq = P₁ + P₂ in contact',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'P = \\frac{1}{f}'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Refraction Through a Prism & Dispersion',
    shortTitle: 'Prism Refraction',
    description: 'Total deviation δ = i + e - A; symmetric minimum deviation condition where r₁ = r₂ = A/2 and i = e; prism formula for refractive index μ; and chromatic dispersion.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.12)',
    borderColor: 'rgba(236, 72, 153, 0.35)',
    readTabConceptIndex: 4,
    keyFormula: '\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}, \\quad \\delta = i + e - A',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'PrismDispersionVisualizer',
    corePrinciples: [
      'Geometry of triangular prism: A = r₁ + r₂; deviation δ = i + e - A.',
      'At minimum deviation (δ = δ_m): Ray passes symmetrically through prism parallel to base, r₁ = r₂ = A/2, and i = e.',
      'Cauchy’s dispersion: μ(λ) = A + B/λ²; violet deviates most (μ_v > μ_r), red deviates least.'
    ],
    pitfalls: [
      'Using thin prism formula δ = (μ - 1)A for standard prisms with apex angle A ≥ 30°.',
      'Assuming ray is always parallel to base; it is parallel to base ONLY at the exact minimum deviation condition.'
    ],
    subConcepts: [
      {
        id: 'c5-1',
        title: 'Prism Formula for Refractive Index',
        shortCue: 'μ = sin((A + δ_m)/2) / sin(A/2)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\mu = \\frac{\\sin((A + \\delta_m)/2)}{\\sin(A/2)}'
      },
      {
        id: 'c5-2',
        title: 'Thin Prism Approximation & Dispersion',
        shortCue: 'δ = (μ - 1)A, angular dispersion θ = (μ_v - μ_r)A',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\delta = (\\mu - 1)A'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Optical Instruments: Microscopes & Telescopes',
    shortTitle: 'Optical Instruments',
    description: 'Angular magnification; Simple microscope m = 1 + D/f; Compound microscope m = -(L/f_o)(D/f_e); Astronomical telescope m = -f_o/f_e; and Cassegrain reflecting telescope advantages.',
    streamId: 'stream_b',
    iconName: 'Activity',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    readTabConceptIndex: 5,
    keyFormula: 'm_{\\mathrm{micro}} = -\\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right), \\quad m_{\\mathrm{tele}} = -\\frac{f_o}{f_e}, \\quad L_{\\mathrm{tele}} = f_o + f_e',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'SphericalMirrorRayVisualizer',
    corePrinciples: [
      'Normal adjustment (relaxed eye): Image formed at infinity (D / f_e factor).',
      'Near point adjustment (strained eye): Image formed at least distance of distinct vision D = 25 cm (1 + D / f_e factor).',
      'Compound microscope: Objective focal length f_o is small, eyepiece f_e is small, tube length L >> f_o, f_e.',
      'Astronomical telescope: Objective focal length f_o is large (high light gathering), eyepiece f_e is small.'
    ],
    pitfalls: [
      'Swapping objective and eyepiece requirements: Microscope needs small f_o, while Telescope needs large f_o!',
      'Confusing tube length at infinity (L = f_o + f_e for telescope) with compound microscope tube length.'
    ],
    subConcepts: [
      {
        id: 'c6-1',
        title: 'Compound Microscope Magnification',
        shortCue: 'm = -(L/f_o)(D/f_e) at infinity',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'm = -\\frac{L}{f_o}\\frac{D}{f_e}'
      },
      {
        id: 'c6-2',
        title: 'Astronomical & Reflecting Telescope',
        shortCue: 'm = -f_o/f_e, Tube length L = f_o + f_e',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'm = -\\frac{f_o}{f_e}'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Spherical Mirror Equation',
    category: 'Mirrors & Reflection',
    latex: '\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}, \\quad m = -\\frac{v}{u} = \\frac{f}{f - u}',
    variables: 'u: Object distance, v: Image distance, f = R/2',
    conditions: 'Paraxial rays, Cartesian sign convention',
    trap: 'Magnification has a NEGATIVE sign: m = -v/u. Real image has negative m (inverted).'
  },
  {
    id: 'f2',
    name: 'Snell’s Law of Refraction',
    category: 'Refraction & TIR',
    latex: 'n_1 \\sin i = n_2 \\sin r, \\quad \\frac{n_2}{n_1} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2}',
    variables: 'n: Refractive index, i: Incident angle, r: Refracted angle',
    conditions: 'Planar boundary between isotropic media',
    trap: 'Angles i and r MUST be measured with the surface normal, not the boundary line.'
  },
  {
    id: 'f3',
    name: 'Critical Angle & Total Internal Reflection',
    category: 'Refraction & TIR',
    latex: '\\sin C = \\frac{n_2}{n_1} \\quad (n_1 > n_2)',
    variables: 'C: Critical angle, n₁: Denser medium, n₂: Rarer medium',
    conditions: 'Light incident from denser towards rarer medium',
    trap: 'TIR occurs only when i > C; at i = C, ray grazes boundary at r = 90°.'
  },
  {
    id: 'f4',
    name: 'Apparent Depth Formula',
    category: 'Refraction & TIR',
    latex: 'h_{\\mathrm{app}} = \\frac{h_{\\mathrm{real}}}{\\mu}, \\quad \\Delta h = h\\left(1 - \\frac{1}{\\mu}\\right)',
    variables: 'h: Real depth, μ: Relative refractive index of denser medium',
    conditions: 'Normal or near-normal viewing from rarer medium',
    trap: 'If viewing rarer from denser, apparent distance is μh (appears farther away).'
  },
  {
    id: 'f5',
    name: 'Refraction at Single Curved Surface',
    category: 'Lenses & Surfaces',
    latex: '\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}',
    variables: 'n₁: Medium of incidence, n₂: Medium of refraction, R: Radius',
    conditions: 'Spherical surface of radius R',
    trap: 'Do not confuse with lens formula; note that n₁ is on u and n₂ is on v.'
  },
  {
    id: 'f6',
    name: 'Lens Maker’s Equation',
    category: 'Lenses & Surfaces',
    latex: '\\frac{1}{f} = \\left(\\frac{n_l}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)',
    variables: 'n_l: Lens index, n_m: Medium index, R₁, R₂: Curvature radii',
    conditions: 'Thin lens bounded by spherical surfaces',
    trap: 'R₁ and R₂ carry algebraic signs! For biconvex lens, R₁ > 0 and R₂ < 0.'
  },
  {
    id: 'f7',
    name: 'Thin Lens Formula & Optical Power',
    category: 'Lenses & Surfaces',
    latex: '\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\quad P = \\frac{1}{f\\text{ (m)}}',
    variables: 'P: Power in Dioptres (D), f: Focal length in meters',
    conditions: 'Thin lens in air or medium',
    trap: 'Magnification is positive: m = +v/u (opposite of mirrors).'
  },
  {
    id: 'f8',
    name: 'Prism Refractive Index Formula',
    category: 'Prisms & Instruments',
    latex: '\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}',
    variables: 'A: Prism angle, δ_m: Angle of minimum deviation',
    conditions: 'Symmetric refraction through triangular prism',
    trap: 'For thin prism only (A < 10°), formula simplifies to δ = (μ - 1)A.'
  },
  {
    id: 'f9',
    name: 'Compound Microscope Magnification',
    category: 'Prisms & Instruments',
    latex: 'm = -\\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right) \\text{ (near pt)}, \\quad m = -\\frac{L D}{f_o f_e} \\text{ (infinity)}',
    variables: 'L: Tube length, D = 25 cm, f_o: Objective focal length, f_e: Eyepiece',
    conditions: 'Compound microscope in normal adjustment',
    trap: 'Negative sign signifies that the final image is inverted with respect to object.'
  },
  {
    id: 'f10',
    name: 'Astronomical Telescope Magnification',
    category: 'Prisms & Instruments',
    latex: 'm = -\\frac{f_o}{f_e}, \\quad L = f_o + f_e',
    variables: 'f_o: Objective focal length, f_e: Eyepiece focal length, L: Tube length',
    conditions: 'Normal adjustment with final image at infinity',
    trap: 'High magnification requires large f_o and small f_e (opposite of microscope).'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Spherical Mirrors',
    targetChapter: 'Wave Optics (Ch 24)',
    relationship: 'Fermat’s Principle of Least Time',
    takeaway: 'The laws of reflection and mirror focal geometry emerge as the stationary phase path of spherical electromagnetic wavefronts.'
  },
  {
    id: 'b2',
    sourceModule: 'Refraction & Snell',
    targetChapter: 'Electromagnetic Waves (Ch 22)',
    relationship: 'Wave Speed & Boundary Field Conditions',
    takeaway: 'Refractive index n = c/v = √(ε_r μ_r) links Snell’s law directly to dielectric permittivity and magnetic permeability.'
  },
  {
    id: 'b3',
    sourceModule: 'Total Internal Reflection',
    targetChapter: 'Wave Optics (Ch 24)',
    relationship: 'Evanescent Waves & Boundary Decay',
    takeaway: 'In wave optics, TIR is accompanied by an evanescent wave penetrating into the rarer medium that decays exponentially within a single wavelength.'
  },
  {
    id: 'b4',
    sourceModule: 'Prism Dispersion',
    targetChapter: 'Dual Nature & Atomic Spectra (Ch 25-27)',
    relationship: 'Wavelength Dependence & Discrete Emission Lines',
    takeaway: 'Prisms separate white light into continuous VIBGYOR and decompose atomic emission into discrete quantum spectral lines.'
  },
  {
    id: 'b5',
    sourceModule: 'Optical Instruments',
    targetChapter: 'Wave Optics — Resolving Power',
    relationship: 'Diffraction Limit & Rayleigh Criterion',
    takeaway: 'The ultimate magnifying limit of microscopes and telescopes is governed not by geometric ray optics but by wave diffraction: θ_min = 1.22 λ / D.'
  },
  {
    id: 'b6',
    sourceModule: 'Thin Lenses',
    targetChapter: 'Human Eye & Vision Correction',
    relationship: 'Dioptric Power & Defect Correction',
    takeaway: 'Myopia is corrected by concave diverging lenses (P < 0) and hypermetropia by convex converging lenses (P > 0).'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question: 'A convex lens of glass (refractive index 1.5) has focal length 20 cm in air. What will be its focal length when immersed in water (refractive index 4/3)?',
    options: ['20 cm', '40 cm', '80 cm', '10 cm'],
    correctIndex: 2,
    explanation: 'From the Lens Maker’s formula, 1/f_air = (1.5 - 1) K = 0.5 K. In water, 1/f_water = ((1.5 / (4/3)) - 1) K = (9/8 - 1) K = (1/8) K. Dividing the two equations: f_water / f_air = 0.5 / (1/8) = 4. Hence, f_water = 4 × 20 cm = 80 cm.',
    topicTag: 'Lens Maker’s Formula'
  },
  {
    id: 'mc2',
    question: 'A point source of light is placed at the bottom of a water tank of depth h and refractive index μ. What is the area of the circular patch on the water surface through which light can emerge?',
    options: [
      'π h² / (μ² - 1)',
      'π h² (μ² - 1)',
      'π h² / μ²',
      '2π h² / √(μ² - 1)'
    ],
    correctIndex: 0,
    explanation: 'Light emerges only within the cone of semi-angle equal to the critical angle C, where sin C = 1/μ. The radius of the circle on the surface is r = h tan C = h (sin C / cos C) = h / √(μ² - 1). Therefore, the area is A = π r² = π h² / (μ² - 1).',
    topicTag: 'Total Internal Reflection'
  },
  {
    id: 'mc3',
    question: 'For an equilateral glass prism (apex angle A = 60°), the angle of minimum deviation is measured to be 30°. What is the refractive index of the prism?',
    options: ['√2 ≈ 1.414', '1.5', '√3 ≈ 1.732', '2.0'],
    correctIndex: 0,
    explanation: 'Using the prism formula: μ = sin((A + δ_m)/2) / sin(A/2) = sin((60° + 30°)/2) / sin(60°/2) = sin(45°) / sin(30°) = (1/√2) / (1/2) = 2 / √2 = √2 ≈ 1.414.',
    topicTag: 'Prism Refraction'
  },
  {
    id: 'mc4',
    question: 'To increase the magnifying power of an astronomical telescope in normal adjustment, one should:',
    options: [
      'Increase both the focal lengths of objective and eyepiece',
      'Increase the focal length of the objective and decrease that of the eyepiece',
      'Decrease the focal length of the objective and increase that of the eyepiece',
      'Decrease both focal lengths'
    ],
    correctIndex: 1,
    explanation: 'The magnifying power of an astronomical telescope in normal adjustment is m = -f_o / f_e. To increase |m|, one must increase the objective focal length f_o and decrease the eyepiece focal length f_e.',
    topicTag: 'Optical Instruments'
  },
  {
    id: 'mc5',
    question: 'A real object is placed at a distance of 15 cm in front of a concave mirror of focal length 10 cm. The image formed is:',
    options: [
      'Virtual, erect and magnified at 30 cm behind mirror',
      'Real, inverted and magnified at 30 cm in front of mirror',
      'Real, inverted and diminished at 6 cm in front of mirror',
      'Virtual, erect and diminished at 6 cm behind mirror'
    ],
    correctIndex: 1,
    explanation: 'Here u = -15 cm, f = -10 cm. Using mirror formula: 1/v = 1/f - 1/u = -1/10 - (-1/15) = -1/10 + 1/15 = -1/30. So v = -30 cm (in front of mirror, real). Magnification m = -v/u = -(-30)/(-15) = -2 (inverted and magnified).',
    topicTag: 'Spherical Mirrors'
  }
];
