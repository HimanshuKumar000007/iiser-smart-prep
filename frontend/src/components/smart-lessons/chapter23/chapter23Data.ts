export interface ConceptMetadata {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  difficulty: 'Foundation' | 'Moderate' | 'Advanced';
  estimatedMinutes: number;
  keyEquation?: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  category: 'Mirrors' | 'Refraction' | 'TIR' | 'Lenses' | 'Prisms' | 'Instruments';
  description: string;
  conditions?: string;
}

export interface PracticeQuestion {
  id: string;
  conceptId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Standard' | 'IISER Level';
}

export const CHAPTER_META = {
  id: 'phy_ray_optics',
  number: 23,
  title: 'Ray Optics and Optical Instruments',
  ncertChapter: 'NCERT Class 12 • Chapter 09',
  subject: 'Physics',
  totalConcepts: 6,
  estimatedMinutes: 180,
  weightage: 'High',
  priorityScore: 90,
  canonicalSyllabus: [
    'Reflection of light by spherical mirrors',
    'Refraction of light and Snell’s law',
    'Total internal reflection and optical fibres',
    'Refraction at spherical surfaces and by lenses',
    'Refraction through a prism and dispersion',
    'Optical instruments: Human eye, microscopes, and telescopes'
  ]
};

export const CONCEPTS: ConceptMetadata[] = [
  {
    id: 'reflection-mirrors',
    number: 1,
    title: 'Reflection by Spherical Mirrors',
    shortTitle: 'Spherical Mirrors',
    description: 'Paraxial focal relation f = R/2, Cartesian sign conventions, mirror equation 1/f = 1/v + 1/u, transverse magnification m = -v/u, and systematic ray construction for all real and virtual image formation cases.',
    difficulty: 'Foundation',
    estimatedMinutes: 28,
    keyEquation: '\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}, \\quad m = -\\frac{v}{u}'
  },
  {
    id: 'refraction-light',
    number: 2,
    title: 'Refraction of Light & Snell’s Law',
    shortTitle: 'Refraction & Snell',
    description: 'Bending of light across optical boundaries, absolute & relative refractive index n = c/v, frequency invariance, wave-speed geometry, lateral shift through glass slabs, and normal apparent depth & shift.',
    difficulty: 'Moderate',
    estimatedMinutes: 28,
    keyEquation: 'n_1 \\sin i = n_2 \\sin r, \\quad d = t \\frac{\\sin(i - r)}{\\cos r}, \\quad h_{\\text{app}} = \\frac{h}{\\mu}'
  },
  {
    id: 'total-internal-reflection',
    number: 3,
    title: 'Total Internal Reflection & Fibres',
    shortTitle: 'TIR & Optical Fibres',
    description: 'Conditions for complete light trapping, critical angle derivation sin C = n₂/n₁, 100% reflectance vs partial transmission, step-index optical fibres, acceptance cone, numerical aperture, and atmospheric mirages.',
    difficulty: 'Moderate',
    estimatedMinutes: 28,
    keyEquation: '\\sin C = \\frac{n_2}{n_1}, \\quad \\text{NA} = \\sqrt{n_1^2 - n_2^2} = n_0 \\sin \\theta_{\\max}'
  },
  {
    id: 'spherical-surfaces-lenses',
    number: 4,
    title: 'Spherical Surfaces & Thin Lenses',
    shortTitle: 'Curved Surfaces & Lenses',
    description: 'Single spherical boundary refraction n₂/v - n₁/u = (n₂-n₁)/R, Lens Maker’s formula, thin lens formula 1/v - 1/u = 1/f, convex/concave image cases, optical power in dioptres P = 1/f, and thin lens combinations.',
    difficulty: 'Advanced',
    estimatedMinutes: 34,
    keyEquation: '\\frac{1}{f} = \\left(\\frac{n_l}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\quad P = \\frac{1}{f}'
  },
  {
    id: 'refraction-prism',
    number: 5,
    title: 'Refraction Through a Prism & Dispersion',
    shortTitle: 'Prisms & Dispersion',
    description: 'Prism geometric relations r₁ + r₂ = A and δ = i + e - A, condition of minimum deviation, exact refractive index determination, thin prism approximation δ ≈ (n-1)A, angular dispersion, and Cauchy wavelength dependence.',
    difficulty: 'Advanced',
    estimatedMinutes: 30,
    keyEquation: 'n = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}, \\quad \\delta \\approx (n - 1)A'
  },
  {
    id: 'optical-instruments',
    number: 6,
    title: 'Optical Instruments: Eye, Microscopes & Telescopes',
    shortTitle: 'Optical Instruments',
    description: 'Visual angle & angular magnification, human eye accommodation (D = 25 cm), simple magnifier, compound microscope M ≈ (L/fₒ)(D/fₑ), astronomical telescope M = fₒ/fₑ, reflecting Cassegrain systems, and resolving power.',
    difficulty: 'Advanced',
    estimatedMinutes: 32,
    keyEquation: 'M_{\\text{micro}} \\approx -\\frac{L}{f_o}\\frac{D}{f_e}, \\quad |M_{\\text{tele}}| = \\frac{f_o}{f_e}, \\quad L = f_o + f_e'
  }
];

export const FORMULAS: FormulaItem[] = [
  // Mirrors
  {
    id: 'f-r-half',
    name: 'Paraxial Focal Length of Spherical Mirror',
    latex: 'f = \\frac{R}{2}',
    category: 'Mirrors',
    description: 'Relates focal length to radius of curvature under paraxial approximation (small aperture, rays near principal axis).',
    conditions: 'Valid only for paraxial rays on spherical mirrors in homogeneous media.'
  },
  {
    id: 'mirror-equation',
    name: 'Mirror Equation',
    latex: '\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}',
    category: 'Mirrors',
    description: 'Relates object distance u, image distance v, and focal length f for spherical and plane mirrors.',
    conditions: 'Cartesian sign convention strictly required: pole as origin, incident light direction as positive.'
  },
  {
    id: 'mirror-magnification',
    name: 'Mirror Transverse Magnification',
    latex: 'm = \\frac{h_i}{h_o} = -\\frac{v}{u} = \\frac{f}{f - u} = \\frac{f - v}{f}',
    category: 'Mirrors',
    description: 'Ratio of image height to object height. Negative sign denotes real, inverted image; positive sign denotes virtual, erect image.',
    conditions: 'Transverse (perpendicular to principal axis) image sizing.'
  },

  // Refraction
  {
    id: 'snells-law',
    name: 'Snell’s Law of Refraction',
    latex: 'n_1 \\sin i = n_2 \\sin r \\implies \\frac{\\sin i}{\\sin r} = \\frac{n_2}{n_1} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2}',
    category: 'Refraction',
    description: 'Governs light ray bending across an optical interface. Frequency remains strictly constant.',
    conditions: 'Isotropic, stationary boundary between two transparent dielectric media.'
  },
  {
    id: 'lateral-displacement',
    name: 'Lateral Shift Through Parallel Glass Slab',
    latex: 'd = t \\frac{\\sin(i - r)}{\\cos r} \\approx t \\cdot i \\left(1 - \\frac{1}{n}\\right) \\quad [\\text{for small } i]',
    category: 'Refraction',
    description: 'Perpendicular displacement between emergent ray and original incident ray passing through a parallel-sided slab of thickness t.',
    conditions: 'Parallel faces; emergent ray is strictly parallel to incident ray.'
  },
  {
    id: 'apparent-depth',
    name: 'Apparent Depth & Apparent Shift (Near-Normal Viewing)',
    latex: 'h_{\\text{app}} = \\frac{h_{\\text{real}}}{\\mu}, \\quad \\Delta s = h_{\\text{real}}\\left(1 - \\frac{1}{\\mu}\\right)',
    category: 'Refraction',
    description: 'Apparent elevation of an object immersed in a denser medium when viewed along near-normal paraxial sightlines from a rarer medium.',
    conditions: 'Paraxial rays near normal incidence (cos r ≈ 1).'
  },

  // TIR
  {
    id: 'critical-angle',
    name: 'Critical Angle for Total Internal Reflection',
    latex: '\\sin C = \\frac{n_2}{n_1} = \\frac{1}{n_{\\text{rel}}} \\quad (n_1 > n_2)',
    category: 'TIR',
    description: 'The angle of incidence in the denser medium for which the angle of refraction into the rarer medium equals exactly 90 degrees.',
    conditions: 'Light must propagate from denser (n₁) to rarer (n₂) medium with i ≥ C.'
  },
  {
    id: 'numerical-aperture',
    name: 'Optical Fibre Numerical Aperture & Acceptance Angle',
    latex: '\\text{NA} = \\sin \\theta_{\\max} = \\frac{\\sqrt{n_{\\text{core}}^2 - n_{\\text{clad}}^2}}{n_0}',
    category: 'TIR',
    description: 'Light-gathering ability and maximum cone half-angle θ_max for rays entering a step-index optical fibre that undergo total internal reflection.',
    conditions: 'Step-index cylindrical fibre immersed in external medium n₀ (typically air, n₀ = 1).'
  },

  // Lenses & Curved Surfaces
  {
    id: 'spherical-refraction',
    name: 'Refraction at a Single Spherical Surface',
    latex: '\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}',
    category: 'Lenses',
    description: 'Paraxial conjugate relation for light traveling from medium n₁ to medium n₂ across a spherical interface of radius of curvature R.',
    conditions: 'Paraxial approximation; pole at vertex; Cartesian signs for u, v, R.'
  },
  {
    id: 'lens-makers-formula',
    name: 'Lens Maker’s Formula',
    latex: '\\frac{1}{f} = \\left(\\frac{n_l}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)',
    category: 'Lenses',
    description: 'Relates the focal length of a thin lens to its material refractive index, surrounding medium index, and radii of curvature of both faces.',
    conditions: 'Thin lens approximation (thickness t ≪ R₁, R₂, f).'
  },
  {
    id: 'thin-lens-formula',
    name: 'Thin Lens Equation & Magnification',
    latex: '\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\quad m = \\frac{h_i}{h_o} = \\frac{v}{u} = \\frac{f}{f + u}',
    category: 'Lenses',
    description: 'Conjugate foci equation for a thin lens. Notice the minus sign between v and u, contrasting with the plus sign in mirror equation.',
    conditions: 'Thin lens in uniform surrounding medium.'
  },
  {
    id: 'lens-power',
    name: 'Optical Power & Combination of Lenses in Contact',
    latex: 'P = \\frac{1}{f\\text{ (in metres)}}, \\quad P_{\\text{eq}} = P_1 + P_2 + \\dots, \\quad \\frac{1}{F_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2}',
    category: 'Lenses',
    description: 'Measures lens converging/diverging power in Dioptres (1 D = 1 m⁻¹). Power adds algebraically for thin lenses in contact.',
    conditions: 'Lenses in physical contact with negligible axial separation.'
  },

  // Prisms
  {
    id: 'prism-geometry',
    name: 'Prism Angle & Deviation Relations',
    latex: 'r_1 + r_2 = A, \\quad \\delta = i + e - A',
    category: 'Prisms',
    description: 'Fundamental geometrical relations connecting internal refraction angles to prism angle A, and net angular deviation δ to incident and emergent angles.',
    conditions: 'Triangular prism of refracting angle A.'
  },
  {
    id: 'minimum-deviation',
    name: 'Prism Formula at Minimum Deviation',
    latex: 'n = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)} \\quad \\left[\\text{at } \\delta = \\delta_m: i = e, \\, r_1 = r_2 = \\frac{A}{2}\\right]',
    category: 'Prisms',
    description: 'Precision formula used in spectrometers to determine the absolute refractive index of a prism material by measuring A and minimum deviation δ_m.',
    conditions: 'Symmetric ray path inside prism (ray parallel to base for isosceles prism).'
  },
  {
    id: 'thin-prism-deviation',
    name: 'Thin Prism Angular Deviation & Dispersion',
    latex: '\\delta \\approx (n - 1)A, \\quad \\theta = \\delta_V - \\delta_R \\approx (n_V - n_R)A, \\quad \\omega = \\frac{n_V - n_R}{n_Y - 1}',
    category: 'Prisms',
    description: 'Small angle approximation for thin prisms (A < 10°). Defines angular dispersion θ and dispersive power ω.',
    conditions: 'Prism apex angle A < 10° in radians.'
  },

  // Instruments
  {
    id: 'simple-microscope',
    name: 'Simple Magnifier Magnifying Power',
    latex: 'M_D = 1 + \\frac{D}{f} \\quad [\\text{at Near Point}], \\quad M_\\infty = \\frac{D}{f} \\quad [\\text{Normal Adjustment / Relaxed Eye}]',
    category: 'Instruments',
    description: 'Angular magnification produced by a short focal length convex lens acting as a magnifying glass. D = 25 cm.',
    conditions: 'Object placed within focal distance (u ≤ f).'
  },
  {
    id: 'compound-microscope',
    name: 'Compound Microscope Magnification',
    latex: 'M = m_o M_e \\approx -\\frac{L}{f_o} \\left(1 + \\frac{D}{f_e}\\right) \\quad [\\text{at } D], \\quad |M_\\infty| \\approx \\frac{L}{f_o} \\frac{D}{f_e} \\quad [\\text{at } \\infty]',
    category: 'Instruments',
    description: 'Two-stage magnification using short focal length objective and eyepiece separated by optical tube length L.',
    conditions: 'f_o ≪ f_e ≪ D; object placed just beyond focal point of objective (u_o ≳ f_o).'
  },
  {
    id: 'astronomical-telescope',
    name: 'Astronomical Telescope Magnification & Tube Length',
    latex: '|M_\\infty| = \\frac{f_o}{f_e}, \\quad L = f_o + f_e \\quad [\\text{Normal Adjustment}]; \\quad M_D = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right), \\quad L_D = f_o + u_e',
    category: 'Instruments',
    description: 'Two-lens refracting telescope designed for distant celestial objects. Final image is inverted in standard Keplerian arrangement.',
    conditions: 'Large objective focal length f_o and small eyepiece focal length f_e (f_o ≫ f_e).'
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'pq-1',
    conceptId: 'reflection-mirrors',
    question: 'A concave mirror of focal length 15 cm forms a real image three times the size of the object. What is the distance of the object from the mirror?',
    options: ['10 cm', '20 cm', '25 cm', '30 cm'],
    correctIndex: 1,
    explanation: 'For a real image formed by a concave mirror, magnification m = -3. Using m = f / (f - u) with f = -15 cm: -3 = -15 / (-15 - u) => 45 + 3u = -15 => 3u = -60 => u = -20 cm. Hence object distance is 20 cm in front of mirror.',
    difficulty: 'Standard'
  },
  {
    id: 'pq-2',
    conceptId: 'refraction-light',
    question: 'A rectangular glass block (n = 1.5) of thickness 6 cm is placed over a postage stamp. By what distance does the stamp appear raised when viewed normally from above?',
    options: ['1.5 cm', '2.0 cm', '3.0 cm', '4.0 cm'],
    correctIndex: 1,
    explanation: 'Apparent shift Δs = t(1 - 1/n) = 6 cm × (1 - 1/1.5) = 6 × (1 - 2/3) = 6 × 1/3 = 2.0 cm.',
    difficulty: 'Standard'
  },
  {
    id: 'pq-3',
    conceptId: 'total-internal-reflection',
    question: 'An optical fibre has a core of refractive index 1.62 and a cladding of refractive index 1.52. The maximum angle of incidence in air at the fibre entrance for total internal reflection inside the core is closest to:',
    options: ['18.2°', '24.5°', '34.1°', '48.6°'],
    correctIndex: 2,
    explanation: 'Numerical aperture NA = sin θ_max = √(n_core² - n_clad²) = √(1.62² - 1.52²) = √((1.62 - 1.52)(1.62 + 1.52)) = √(0.10 × 3.14) = √0.314 ≈ 0.560. Thus θ_max = arcsin(0.560) ≈ 34.1°.',
    difficulty: 'IISER Level'
  },
  {
    id: 'pq-4',
    conceptId: 'spherical-surfaces-lenses',
    question: 'A biconvex lens of glass (n = 1.5) has focal length 20 cm in air. If it is completely immersed in water (n = 1.33), its new focal length is:',
    options: ['40 cm', '60 cm', '80 cm', '100 cm'],
    correctIndex: 2,
    explanation: 'From Lens Maker’s formula: 1/f_air = (1.5 - 1) × K = 0.5 K => K = 1 / (0.5 × 20) = 0.1 cm⁻¹. In water: 1/f_water = (1.5/1.333 - 1) × K = (9/8 - 1) × 0.1 = (1/8) × 0.1 = 1/80 cm⁻¹. Therefore, f_water = 80 cm (it quadruples in water!).',
    difficulty: 'IISER Level'
  },
  {
    id: 'pq-5',
    conceptId: 'refraction-prism',
    question: 'A glass prism of angle 60° gives a minimum angle of deviation of 30°. The refractive index of the glass material is:',
    options: ['1.33', '√2 ≈ 1.414', '1.50', '√3 ≈ 1.732'],
    correctIndex: 1,
    explanation: 'n = sin((A + δ_m)/2) / sin(A/2) = sin((60° + 30°)/2) / sin(60°/2) = sin(45°) / sin(30°) = (1/√2) / (1/2) = 2/√2 = √2 ≈ 1.414.',
    difficulty: 'Standard'
  }
];
