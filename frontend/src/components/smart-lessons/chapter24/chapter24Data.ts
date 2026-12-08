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
  category: 'Wavefronts' | 'Reflection/Refraction' | 'Superposition' | 'Interference' | 'Diffraction' | 'Polarisation';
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
  id: 'phy_wave_optics',
  number: 24,
  title: 'Wave Optics',
  ncertChapter: 'NCERT Class 12 • Chapter 10',
  subject: 'Physics',
  totalConcepts: 6,
  estimatedMinutes: 180,
  weightage: 'High',
  priorityScore: 91,
  canonicalSyllabus: [
    'Huygens’ principle and wavefronts (spherical, cylindrical, plane)',
    'Reflection and refraction of plane waves using Huygens’ principle',
    'Coherent and incoherent addition of waves and resultant intensity',
    'Interference of light waves and Young’s double-slit experiment (YDSE)',
    'Diffraction of light: Fraunhofer single-slit diffraction and central maximum',
    'Polarisation of light: Transverse nature, Malus’ law, and Brewster’s law'
  ]
};

export const CONCEPTS: ConceptMetadata[] = [
  {
    id: 'huygens-wavefronts',
    number: 1,
    title: 'Huygens’ Principle and Wavefronts',
    shortTitle: 'Huygens & Wavefronts',
    description: 'Physical meaning of wavefronts (spherical, cylindrical, plane), rays as wavefront normals, secondary wavelets of radius r = vΔt, and geometrical envelope construction of propagating light waves.',
    difficulty: 'Foundation',
    estimatedMinutes: 26,
    keyEquation: 'v = f\\lambda, \\quad r = v\\Delta t'
  },
  {
    id: 'reflection-refraction',
    number: 2,
    title: 'Reflection & Refraction Using Huygens’ Principle',
    shortTitle: 'Reflection & Refraction',
    description: 'Geometrical proof of the law of reflection i = r and Snell’s law of refraction n₁ sin i = n₂ sin r via equal-time wavefront construction; frequency invariance and wavelength contraction λ’ = λ/n.',
    difficulty: 'Moderate',
    estimatedMinutes: 28,
    keyEquation: 'i = r, \\quad \\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}, \\quad \\lambda\' = \\frac{\\lambda}{n}'
  },
  {
    id: 'wave-superposition',
    number: 3,
    title: 'Coherent and Incoherent Addition of Waves',
    shortTitle: 'Wave Superposition',
    description: 'Superposition principle for electric fields, phasor derivation of resultant amplitude A² = A₁² + A₂² + 2A₁A₂ cos φ, interference intensity I = I₁ + I₂ + 2√(I₁I₂) cos φ, and incoherent time averaging ⟨I⟩ = I₁ + I₂.',
    difficulty: 'Moderate',
    estimatedMinutes: 30,
    keyEquation: 'I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi, \\quad \\langle I_{\\text{incoh}}\\rangle = I_1 + I_2'
  },
  {
    id: 'ydse-interference',
    number: 4,
    title: 'Interference of Light and Young’s Experiment',
    shortTitle: 'Young’s Experiment (YDSE)',
    description: 'Far-field path difference Δ = d sin θ ≈ dy/D, conditions for constructive and destructive fringes, fringe width β = λD/d, fringe visibility, medium immersion β’ = β/n, and thin transparent sheet fringe displacement Δy = (D/d)(n-1)t.',
    difficulty: 'Advanced',
    estimatedMinutes: 36,
    keyEquation: '\\beta = \\frac{\\lambda D}{d}, \\quad I(y) = 4I_0 \\cos^2\\left(\\frac{\\pi d y}{\\lambda D}\\right), \\quad \\Delta y = \\frac{D}{d}(n - 1)t'
  },
  {
    id: 'single-slit-diffraction',
    number: 5,
    title: 'Diffraction of Light: Single-Slit Fraunhofer',
    shortTitle: 'Single-Slit Diffraction',
    description: 'Wavelet interference across an aperture, derivation of diffraction minima condition a sin θ = mλ, linear width of central maximum W = 2λD/a, sinc² intensity profile, and rigorous interference vs diffraction comparison.',
    difficulty: 'Advanced',
    estimatedMinutes: 32,
    keyEquation: 'a \\sin \\theta = m\\lambda \\quad (m = \\pm 1, \\pm 2, \\dots), \\quad W_{\\text{central}} \\approx \\frac{2\\lambda D}{a}'
  },
  {
    id: 'polarisation-malus',
    number: 6,
    title: 'Polarisation of Light & Malus’ Law',
    shortTitle: 'Polarisation & Malus',
    description: 'Transverse proof of EM waves, unpolarised vs linearly polarised light, half-intensity transmission I₀/2, Malus’ law I = I₀ cos² θ, 3-polaroid cascade, and Brewster’s angle tan i_B = n₂/n₁ for complete polarization by reflection.',
    difficulty: 'Advanced',
    estimatedMinutes: 28,
    keyEquation: 'I = I_0 \\cos^2 \\theta, \\quad \\tan i_B = \\frac{n_2}{n_1}'
  }
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'f-v-lambda',
    name: 'Wave Speed Equation',
    latex: 'v = f\\lambda = \\frac{\\omega}{k}',
    category: 'Wavefronts',
    description: 'Fundamental relationship connecting wave speed v, frequency f, and wavelength λ in any isotropic medium.',
    conditions: 'Linear, homogeneous, isotropic dielectric medium.'
  },
  {
    id: 'f-wavelet-radius',
    name: 'Huygens Wavelet Radius',
    latex: 'r = v\\Delta t',
    category: 'Wavefronts',
    description: 'Radius of secondary spherical wavelets emitted by every point on an existing wavefront after elapsed time Δt.',
    conditions: 'Uniform propagation speed v throughout the time interval Δt.'
  },
  {
    id: 'f-snell-huygens',
    name: 'Snell’s Law of Refraction',
    latex: 'n_1 \\sin i = n_2 \\sin r \\iff \\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}',
    category: 'Reflection/Refraction',
    description: 'Governs ray bending at a planar interface between two media of indices n₁ and n₂, derived from equal-time wavefront traversal.',
    conditions: 'Planar boundary, monochromatic plane wave.'
  },
  {
    id: 'f-wavelength-medium',
    name: 'Wavelength Contraction in Medium',
    latex: '\\lambda_n = \\frac{\\lambda_0}{n}',
    category: 'Reflection/Refraction',
    description: 'Light wavelength reduces proportionally to refractive index n while frequency f remains strictly invariant.',
    conditions: 'Stationary boundary, non-dispersive medium.'
  },
  {
    id: 'f-superposition-amp',
    name: 'Resultant Wave Amplitude',
    latex: 'A^2 = A_1^2 + A_2^2 + 2A_1 A_2 \\cos\\phi',
    category: 'Superposition',
    description: 'Resultant electric field amplitude from two mutually coherent harmonic waves meeting with phase difference φ.',
    conditions: 'Same frequency, identical polarization plane.'
  },
  {
    id: 'f-equal-amp-superposition',
    name: 'Equal-Amplitude Resultant',
    latex: 'A = 2A_0 \\left|\\cos\\frac{\\phi}{2}\\right|',
    category: 'Superposition',
    description: 'Resultant field amplitude when two coherent interfering waves have equal individual amplitude A₀.',
    conditions: 'A₁ = A₂ = A₀, same polarization.'
  },
  {
    id: 'f-superposition-intensity',
    name: 'Interference Intensity Equation',
    latex: 'I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi',
    category: 'Superposition',
    description: 'Instantaneous/time-averaged intensity of two superposed coherent beams showing the interference cross-term.',
    conditions: 'Constant relative phase difference φ, mutually coherent.'
  },
  {
    id: 'f-incoherent-intensity',
    name: 'Incoherent Intensity Addition',
    latex: '\\langle I_{\\text{incoh}}\\rangle = I_1 + I_2',
    category: 'Superposition',
    description: 'Total intensity from independent sources with rapidly fluctuating random phase where ⟨cos φ⟩ = 0.',
    conditions: 'Mutually incoherent sources, measurement time ≫ coherence time.'
  },
  {
    id: 'f-ydse-path-diff',
    name: 'YDSE Paraxial Path Difference',
    latex: '\\Delta = d \\sin\\theta \\approx \\frac{dy}{D}',
    category: 'Interference',
    description: 'Optical path difference between rays from two pinhole/slit sources separated by d arriving at coordinate y on screen at distance D.',
    conditions: 'Far-field approximation D ≫ d and small angle θ (y ≪ D).'
  },
  {
    id: 'f-ydse-fringe-width',
    name: 'Interference Fringe Width',
    latex: '\\beta = \\frac{\\lambda D}{d}',
    category: 'Interference',
    description: 'Uniform spatial separation between consecutive bright fringes (or consecutive dark fringes) in standard YDSE.',
    conditions: 'Monochromatic light, paraxial approximation, air/vacuum medium.'
  },
  {
    id: 'f-ydse-intensity-y',
    name: 'YDSE Screen Intensity Distribution',
    latex: 'I(y) = 4I_0 \\cos^2\\left(\\frac{\\pi d y}{\\lambda D}\\right)',
    category: 'Interference',
    description: 'Harmonic cos² intensity distribution across the observation screen for two equal-intensity slits (I₁ = I₂ = I₀).',
    conditions: 'Symmetric slits, negligible single-slit diffraction envelope.'
  },
  {
    id: 'f-fringe-visibility',
    name: 'Michelson Fringe Visibility',
    latex: 'V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}} = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}',
    category: 'Interference',
    description: 'Measure of fringe contrast and interference quality; equals 1 (100%) for equal amplitudes and drops towards 0 as contrast vanishes.',
    conditions: 'Fully coherent beams of identical polarization.'
  },
  {
    id: 'f-ydse-sheet-shift',
    name: 'Transparent Sheet Fringe Shift',
    latex: '\\Delta y = \\frac{D}{d}(n - 1)t',
    category: 'Interference',
    description: 'Physical displacement of the entire fringe pattern towards the slit covered by a transparent sheet of thickness t and index n.',
    conditions: 'Thin non-absorbing sheet, normal incidence approximation.'
  },
  {
    id: 'f-diffraction-minima',
    name: 'Single-Slit Diffraction Minima',
    latex: 'a \\sin\\theta = m\\lambda \\quad (m = \\pm 1, \\pm 2, \\dots)',
    category: 'Diffraction',
    description: 'Condition for zero net intensity due to destructive cancellation between paired wavelets across single slit of width a.',
    conditions: 'Fraunhofer far-field diffraction, m ≠ 0.'
  },
  {
    id: 'f-central-max-width',
    name: 'Linear Width of Central Maximum',
    latex: 'W_{\\text{central}} \\approx \\frac{2\\lambda D}{a} = 2\\beta_{\\text{diff}}',
    category: 'Diffraction',
    description: 'Distance between the first minima on either side of the central peak, exactly twice the width of secondary maxima.',
    conditions: 'Small-angle paraxial approximation θ₁ ≈ λ/a.'
  },
  {
    id: 'f-diffraction-intensity',
    name: 'Fraunhofer Sinc² Intensity Profile',
    latex: 'I(\\theta) = I_0 \\left(\\frac{\\sin\\alpha}{\\alpha}\\right)^2, \\quad \\alpha = \\frac{\\pi a \\sin\\theta}{\\lambda}',
    category: 'Diffraction',
    description: 'Diffraction intensity profile showing rapid falloff of secondary maxima (4.5%, 1.6%, 0.8% of peak I₀).',
    conditions: 'Uniform plane wave illumination across ideal single rectangular slit.'
  },
  {
    id: 'f-malus-law',
    name: 'Malus’ Law of Polarisation',
    latex: 'I = I_0 \\cos^2\\theta',
    category: 'Polarisation',
    description: 'Transmitted light intensity when linearly polarised light of intensity I₀ passes through an analyser tilted at angle θ.',
    conditions: 'Ideal linear polariser/analyser with zero absorption along transmission axis.'
  },
  {
    id: 'f-brewster-law',
    name: 'Brewster’s Law of Complete Polarisation',
    latex: '\\tan i_B = \\frac{n_2}{n_1}',
    category: 'Polarisation',
    description: 'Angle of incidence at which reflected light is 100% linearly polarised perpendicular to the plane of incidence, with reflected ray ⊥ refracted ray.',
    conditions: 'Non-magnetic dielectric boundary, non-absorbing media.'
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'wo-q1',
    conceptId: 'huygens-wavefronts',
    question: 'A point source of light is placed at the focal point of a converging lens. What is the nature of the wavefront emerging from the lens?',
    options: [
      'Spherical converging wavefront',
      'Cylindrical expanding wavefront',
      'Plane wavefront propagating along the principal axis',
      'Hyperbolic wavefront'
    ],
    correctIndex: 2,
    explanation: 'Rays originating from the focus of a converging lens emerge parallel to the principal axis after refraction. The surfaces perpendicular to parallel rays are planes, so the emerging wavefront is a plane wavefront.',
    difficulty: 'Standard'
  },
  {
    id: 'wo-q2',
    conceptId: 'reflection-refraction',
    question: 'A beam of monochromatic light of wavelength 600 nm in air enters a glass block of refractive index 1.50. What are the frequency and wavelength of the light inside the glass? (Take c = 3 × 10⁸ m/s)',
    options: [
      'f = 5.0 × 10¹⁴ Hz, λ = 600 nm',
      'f = 5.0 × 10¹⁴ Hz, λ = 400 nm',
      'f = 3.33 × 10¹⁴ Hz, λ = 400 nm',
      'f = 7.5 × 10¹⁴ Hz, λ = 900 nm'
    ],
    correctIndex: 1,
    explanation: 'Frequency is determined strictly by the source oscillator and remains invariant across interfaces: f = c/λ₀ = (3×10⁸)/(600×10⁻⁹) = 5.0×10¹⁴ Hz. Inside glass, speed drops to v = c/n, so wavelength contracts to λ = λ₀/n = 600/1.50 = 400 nm.',
    difficulty: 'Standard'
  },
  {
    id: 'wo-q3',
    conceptId: 'wave-superposition',
    question: 'Two coherent monochromatic light waves with intensity ratio 9:1 interfere on a screen. What is the ratio of maximum to minimum intensity in the resulting interference pattern?',
    options: [
      '9 : 1',
      '4 : 1',
      '16 : 1',
      '2 : 1'
    ],
    correctIndex: 1,
    explanation: 'Given I₁/I₂ = 9/1 ⇒ A₁/A₂ = √(I₁/I₂) = 3/1. Maximum amplitude is A_max = A₁ + A₂ = 3 + 1 = 4. Minimum amplitude is A_min = A₁ - A₂ = 3 - 1 = 2. Therefore, I_max / I_min = (A_max / A_min)² = (4/2)² = 2² = 4/1.',
    difficulty: 'IISER Level'
  },
  {
    id: 'wo-q4',
    conceptId: 'ydse-interference',
    question: 'In a Young’s double-slit experiment, when a thin mica sheet of thickness 12 μm and refractive index 1.50 is introduced in front of one of the slits, the central bright fringe shifts to the position previously occupied by the 10th bright fringe. What is the wavelength of the light used?',
    options: [
      '500 nm',
      '600 nm',
      '450 nm',
      '720 nm'
    ],
    correctIndex: 1,
    explanation: 'The optical path difference introduced by the sheet is Δ = (n - 1)t. For the central fringe to shift to the position of the m-th bright fringe, (n - 1)t = mλ. Here m = 10, so λ = (n - 1)t / 10 = (1.50 - 1)(12 × 10⁻⁶ m) / 10 = (0.50 × 12 × 10⁻⁶) / 10 = 6.0 × 10⁻⁷ m = 600 nm.',
    difficulty: 'IISER Level'
  },
  {
    id: 'wo-q5',
    conceptId: 'single-slit-diffraction',
    question: 'In a single-slit Fraunhofer diffraction experiment with slit width a = 0.20 mm and screen distance D = 1.0 m illuminated by light of λ = 500 nm, what is the distance between the first minimum on the left and the second minimum on the right of the central peak?',
    options: [
      '5.0 mm',
      '7.5 mm',
      '10.0 mm',
      '2.5 mm'
    ],
    correctIndex: 1,
    explanation: 'Positions of minima are given by y_m = mλD/a. For m = -1 (first left minimum), y₋₁ = -λD/a. For m = +2 (second right minimum), y₂ = +2λD/a. The distance between them is Δy = y₂ - y₋₁ = 3λD/a = 3 × (500×10⁻⁹ × 1.0) / (0.20×10⁻³) = 3 × (2.5 × 10⁻³ m) = 7.5 mm.',
    difficulty: 'IISER Level'
  },
  {
    id: 'wo-q6',
    conceptId: 'polarisation-malus',
    question: 'Unpolarised light of intensity I₀ is incident on a system of three ideal polaroids. The first and third polaroids are crossed (axes at 0° and 90°). The middle polaroid is oriented with its transmission axis at 45° to both. What is the transmitted intensity emerging from the third polaroid?',
    options: [
      '0',
      'I₀ / 4',
      'I₀ / 8',
      'I₀ / 16'
    ],
    correctIndex: 2,
    explanation: '1) After polaroid 1 (unpolarised light): I₁ = I₀/2, polarized at 0°. 2) After polaroid 2 (axis at 45°): by Malus’ law, I₂ = I₁ cos²(45°) = (I₀/2)(1/√2)² = I₀/4, polarized at 45°. 3) After polaroid 3 (axis at 90°, so angle between pol 2 and pol 3 is 90° - 45° = 45°): I₃ = I₂ cos²(45°) = (I₀/4)(1/√2)² = I₀/8.',
    difficulty: 'IISER Level'
  }
];
