export interface ConceptMeta {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  learningOutcomes: string[];
}

export interface FormulaParameter {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  category: string;
  condition: string;
  description: string;
  parameters: FormulaParameter[];
}

export interface PracticeQuestion {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'IISER IAT Level';
  question: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  formulaUsed?: string;
  examTip?: string;
}

export const CHAPTER_META = {
  id: 'phy_waves',
  chapterNumber: 14,
  title: 'Waves',
  tagline:
    'Comprehensive mathematical foundations of transverse and longitudinal mechanical waves, wave speed derivations, the one-dimensional wave equation, superposition, boundary reflection, standing waves, and acoustic beats for IISER IAT 2027.',
  totalModules: 6,
  durationMinutes: 150,
  weightage: 'Medium' as const,
  pyqFrequency: 0.65
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'transverse-longitudinal',
    title: 'Transverse & Longitudinal Waves',
    subtitle: 'Disturbances, elastic restoring forces, particle oscillation vs waveform propagation, crests/troughs, compressions/rarefactions, and polarization',
    durationMinutes: 25,
    learningOutcomes: [
      'Understand wave propagation as the transport of energy and momentum without bulk matter transport',
      'Distinguish transverse particle oscillation from longitudinal particle oscillation',
      'Analyze pressure and density variations in longitudinal sound waves',
      'Explain polarization as an exclusive diagnostic property of transverse waves'
    ]
  },
  {
    id: 'progressive-wave',
    title: 'Displacement in a Progressive Wave',
    subtitle: 'Sinusoidal wave function y(x,t), sign conventions for propagation direction, wave number k, phase difference, particle velocity, and the 1D wave equation',
    durationMinutes: 30,
    learningOutcomes: [
      'Master the progressive wave function y(x,t) = A sin(kx ∓ ωt + φ) and the physical meaning of sign conventions',
      'Derive and calculate wave number k = 2π/λ, angular frequency ω = 2πf, and wave velocity v = ω/k',
      'Derive phase difference relations Δφ = (2π/λ)Δx and Δφ = (2π/T)Δt',
      'Differentiate between wave propagation speed v and harmonic particle velocity vy = ∂y/∂t',
      'Verify that sinusoidal travelling waves satisfy the 1D wave differential equation ∂²y/∂t² = v² ∂²y/∂x²'
    ]
  },
  {
    id: 'wave-speed',
    title: 'Speed of a Travelling Wave',
    subtitle: 'Physical origin of wave speed: elasticity vs inertia, string tension v = √(FT/μ), Newton-Laplace fluid sound speed, and ideal gas v = √(γRT/M)',
    durationMinutes: 25,
    learningOutcomes: [
      'Derive the transverse wave speed on a stretched string v = √(FT/μ) from segmental dynamic equilibrium',
      'Understand why wave speed is strictly governed by medium properties rather than source frequency',
      'Analyze Newton’s isothermal error and Laplace’s adiabatic correction for sound speed in fluids',
      'Master the ideal-gas sound speed relation v = √(γRT/M) and temperature scaling v ∝ √T'
    ]
  },
  {
    id: 'superposition',
    title: 'Principle of Superposition',
    subtitle: 'Linear algebraic wave addition, two-wave interference, resultant amplitude AR, standing waves, nodes/antinodes, and fixed-string harmonics',
    durationMinutes: 25,
    learningOutcomes: [
      'Apply the principle of linear superposition y_res = y1 + y2 to interfering wavefronts',
      'Derive the resultant amplitude formula AR = √(A1² + A2² + 2A1A2 cos Δφ)',
      'Derive the standing wave equation y(x,t) = 2A sin(kx) cos(ωt) and locate nodes and antinodes',
      'Determine the natural frequencies fn = nv/(2L) and harmonics for strings fixed at both ends'
    ]
  },
  {
    id: 'reflection',
    title: 'Reflection of Waves',
    subtitle: 'Rigid boundary phase reversal (π rad shift), free-end reflection, transmission across string junctions, and acoustic impedance boundaries',
    durationMinutes: 20,
    learningOutcomes: [
      'Explain why reflection from a rigid fixed boundary induces a π radian (180°) phase inversion',
      'Understand why reflection from an open free boundary retains identical phase without inversion',
      'Analyze amplitude and phase behavior across light-to-heavy and heavy-to-light string junctions',
      'Connect acoustic reflections, echoes, and reverberation times to boundary properties'
    ]
  },
  {
    id: 'beats',
    title: 'Beats & Acoustic Superposition',
    subtitle: 'Superposition of waves with slightly different frequencies, sum-to-product derivation, envelope modulation, beat frequency f_beat = |f1 - f2|, and tuning',
    durationMinutes: 25,
    learningOutcomes: [
      'Derive the beat equation y(t) = 2A cos[π(f1 - f2)t] sin[π(f1 + f2)t] using sum-to-product trigonometric identities',
      'Understand why loudness peaks twice per envelope cycle, establishing f_beat = |f1 - f2|',
      'Differentiate between spatial interference patterns and time-dependent acoustic beats',
      'Apply beat frequency principles to musical tuning, fork loading (wax), and fork filing'
    ]
  }
];

export const FORMULAS: FormulaItem[] = [
  {
    id: 'prog-wave-pos',
    name: 'Progressive Wave (Positive x-direction)',
    latex: 'y(x,t) = A \\sin(kx - \\omega t + \\phi)',
    category: 'Progressive Waves',
    condition: 'Undamped, non-dispersive medium propagating toward +x',
    description: 'Displacement y of a medium particle at position x and time t.',
    parameters: [
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: 'k', meaning: 'Angular wave number = 2\\pi / \\lambda', unit: 'rad/m' },
      { symbol: '\\omega', meaning: 'Angular frequency = 2\\pi f', unit: 'rad/s' },
      { symbol: '\\phi', meaning: 'Initial phase constant', unit: 'rad' }
    ]
  },
  {
    id: 'wave-speed-rel',
    name: 'Fundamental Wave Speed Relation',
    latex: 'v = \\frac{\\omega}{k} = f\\lambda = \\frac{\\lambda}{T}',
    category: 'Progressive Waves',
    condition: 'General periodic travelling wave',
    description: 'Relationship between propagation speed, angular parameters, and source frequency.',
    parameters: [
      { symbol: 'v', meaning: 'Phase propagation velocity', unit: 'm/s' },
      { symbol: 'f', meaning: 'Frequency', unit: 'Hz' },
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' }
    ]
  },
  {
    id: 'phase-diff-path',
    name: 'Phase Difference vs Path Difference',
    latex: '\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x',
    category: 'Phase Relations',
    condition: 'Observed simultaneously at time t for two spatial points',
    description: 'Calculates the relative phase angle between two particles separated by distance Δx.',
    parameters: [
      { symbol: '\\Delta\\phi', meaning: 'Phase difference', unit: 'rad' },
      { symbol: '\\Delta x', meaning: 'Spatial separation / path difference', unit: 'm' }
    ]
  },
  {
    id: 'particle-velocity',
    name: 'Particle Velocity in Travelling Wave',
    latex: 'v_y(x,t) = \\frac{\\partial y}{\\partial t} = -v \\cdot \\frac{\\partial y}{\\partial x}',
    category: 'Kinematics',
    condition: 'Transverse wave propagating along +x',
    description: 'Connects particle velocity to wave velocity and local wave slope.',
    parameters: [
      { symbol: 'v_y', meaning: 'Transverse particle velocity', unit: 'm/s' },
      { symbol: '\\partial y / \\partial x', meaning: 'Spatial slope of the wave profile', unit: 'dimensionless' }
    ]
  },
  {
    id: 'wave-equation',
    name: '1D Classical Wave Differential Equation',
    latex: '\\frac{\\partial^2 y}{\\partial t^2} = v^2 \\frac{\\partial^2 y}{\\partial x^2}',
    category: 'Differential Form',
    condition: 'Linear, non-dispersive, homogeneous medium',
    description: 'Fundamental second-order partial differential equation governing all classical non-dispersive waves.',
    parameters: [
      { symbol: 'v', meaning: 'Wave phase speed', unit: 'm/s' }
    ]
  },
  {
    id: 'string-speed',
    name: 'Transverse Wave Speed on a Stretched String',
    latex: 'v = \\sqrt{\\frac{F_T}{\\mu}} = \\sqrt{\\frac{F_T}{\\rho A}}',
    category: 'Wave Speed',
    condition: 'Small-amplitude transverse disturbance, flexible string',
    description: 'Wave speed determined by restoring tension and inertial linear mass density.',
    parameters: [
      { symbol: 'F_T', meaning: 'String tension', unit: 'N' },
      { symbol: '\\mu', meaning: 'Linear mass density (mass per unit length)', unit: 'kg/m' }
    ]
  },
  {
    id: 'sound-speed-laplace',
    name: 'Laplace Adiabatic Sound Speed in an Ideal Gas',
    latex: 'v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M}}',
    category: 'Wave Speed',
    condition: 'Ideal gas under adiabatic acoustic compression and rarefaction',
    description: 'Corrected acoustic speed accounting for the absence of thermal equilibration across acoustic wavelengths.',
    parameters: [
      { symbol: '\\gamma', meaning: 'Adiabatic index (Cp / Cv)', unit: 'dimensionless' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
      { symbol: 'M', meaning: 'Molar mass of the gas', unit: 'kg/mol' }
    ]
  },
  {
    id: 'resultant-amplitude',
    name: 'Interference Resultant Amplitude',
    latex: 'A_R = \\sqrt{A_1^2 + A_2^2 + 2A_1A_2\\cos\\Delta\\phi}',
    category: 'Superposition',
    condition: 'Two coherent waves of identical frequency',
    description: 'Resultant amplitude obtained from vector/phasor algebraic superposition.',
    parameters: [
      { symbol: 'A_1, A_2', meaning: 'Component wave amplitudes', unit: 'm' },
      { symbol: '\\Delta\\phi', meaning: 'Phase difference between waves', unit: 'rad' }
    ]
  },
  {
    id: 'standing-wave-eq',
    name: 'Standing Wave on a Fixed String',
    latex: 'y(x,t) = [2A\\sin(kx)] \\cos(\\omega t)',
    category: 'Standing Waves',
    condition: 'Superposition of two identical waves travelling in opposite directions with fixed end at x=0',
    description: 'Stationary oscillation profile with spatially dependent amplitude and stationary nodes.',
    parameters: [
      { symbol: '2A\\sin(kx)', meaning: 'Spatial amplitude profile', unit: 'm' }
    ]
  },
  {
    id: 'fixed-string-harmonics',
    name: 'Harmonics of a String Fixed at Both Ends',
    latex: 'f_n = n \\left(\\frac{v}{2L}\\right) = \\frac{n}{2L}\\sqrt{\\frac{F_T}{\\mu}}, \\quad n \\in \\{1, 2, 3, \\dots\\}',
    category: 'Standing Waves',
    condition: 'Both ends strictly clamped (nodes at x = 0 and x = L)',
    description: 'Discrete natural resonant frequencies forming integer multiples of the fundamental mode.',
    parameters: [
      { symbol: 'n', meaning: 'Harmonic mode number', unit: 'integer' },
      { symbol: 'L', meaning: 'Length of the stretched string', unit: 'm' }
    ]
  },
  {
    id: 'beat-frequency',
    name: 'Acoustic Beat Frequency',
    latex: 'f_{\\text{beat}} = |f_1 - f_2|, \\quad T_{\\text{beat}} = \\frac{1}{|f_1 - f_2|}',
    category: 'Beats',
    condition: 'Collinear waves of slightly differing frequencies (f1 ≈ f2)',
    description: 'Rate of periodic modulation of acoustic loudness resulting from time-dependent phase drift.',
    parameters: [
      { symbol: 'f_1, f_2', meaning: 'Frequencies of the superposing sources', unit: 'Hz' }
    ]
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1',
    title: 'Transverse vs Longitudinal Identification',
    difficulty: 'Easy',
    question: 'Why can sound waves propagate through liquids and gases only as longitudinal waves, whereas transverse mechanical waves cannot propagate through the bulk of an ideal fluid?',
    options: [
      { id: 'A', text: 'Fluids have zero inertia, so they cannot support transverse momentum transfer.' },
      { id: 'B', text: 'Fluids possess volume elasticity (bulk modulus) but possess zero shear modulus of elasticity.' },
      { id: 'C', text: 'Transverse waves require absolute vacuum to support particle shear.' },
      { id: 'D', text: 'Fluid particles collide too frequently to allow longitudinal compression.' }
    ],
    correctAnswer: 'B',
    explanation: 'Transverse mechanical waves require an elastic restoring force against shear deformation (shear modulus G). Ideal fluids (liquids and gases) cannot sustain static shear stress (G = 0) and deform continuously. However, fluids possess finite bulk modulus (B > 0) resisting volumetric compression, supporting longitudinal waves.',
    formulaUsed: 'v_{\\text{transverse}} = \\sqrt{G/\\rho} = 0, \\quad v_{\\text{longitudinal}} = \\sqrt{B/\\rho} > 0',
    examTip: 'Remember: Water-surface ripples are gravity-capillary waves confined to the boundary interface; bulk water cannot transmit transverse sound.'
  },
  {
    id: 'q2',
    title: 'Progressive Wave Propagation Direction',
    difficulty: 'Easy',
    question: 'A transverse progressive wave is described by y(x,t) = 0.05 sin(4πx + 10πt - π/6) in SI units. What is the direction and speed of propagation of this wave?',
    options: [
      { id: 'A', text: 'Positive x-direction with speed 2.5 m/s' },
      { id: 'B', text: 'Negative x-direction with speed 2.5 m/s' },
      { id: 'C', text: 'Positive x-direction with speed 0.4 m/s' },
      { id: 'D', text: 'Negative x-direction with speed 0.4 m/s' }
    ],
    correctAnswer: 'B',
    explanation: 'In the wave argument (kx + ωt), both the spatial variable x and time variable t carry identical positive signs (+). To maintain constant phase (kx + ωt = C), as t increases, x must decrease (dx/dt = -ω/k < 0). Thus, the wave travels in the negative x-direction with speed v = ω/k = (10π) / (4π) = 2.5 m/s.',
    formulaUsed: 'v = \\frac{\\omega}{k} = \\frac{10\\pi}{4\\pi} = 2.5\\text{ m/s}',
    examTip: 'Opposite signs (kx - ωt) indicate propagation toward +x; identical signs (kx + ωt) indicate propagation toward -x.'
  },
  {
    id: 'q3',
    title: 'Phase Difference from Spatial Separation',
    difficulty: 'Medium',
    question: 'In a travelling wave with frequency f = 500 Hz and wave speed v = 340 m/s, what is the phase difference between two points along the propagation path separated by Δx = 17 cm?',
    options: [
      { id: 'A', text: 'π/4 radians' },
      { id: 'B', text: 'π/2 radians' },
      { id: 'C', text: 'π radians' },
      { id: 'D', text: '2π radians' }
    ],
    correctAnswer: 'B',
    explanation: 'First, find the wavelength: λ = v / f = 340 / 500 = 0.68 m = 68 cm. The phase difference is given by Δφ = (2π / λ)Δx = (2π / 0.68) × 0.17 = (2π / 4) = π/2 radians (90°).',
    formulaUsed: '\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi f}{v}\\Delta x',
    examTip: 'Always convert distances to standard SI units (meters) before computing ratios with wavelength.'
  },
  {
    id: 'q4',
    title: 'Sound Speed Temperature Scaling',
    difficulty: 'Medium',
    question: 'At what Celsius temperature will the speed of sound in dry air be double its value at 0 °C?',
    options: [
      { id: 'A', text: '1092 °C' },
      { id: 'B', text: '819 °C' },
      { id: 'C', text: '546 °C' },
      { id: 'D', text: '273 °C' }
    ],
    correctAnswer: 'B',
    explanation: 'Wave speed in an ideal gas scales as v ∝ √T, where T must be in kelvin. For v2 = 2 v1, we require T2 = 4 T1. Given T1 = 0 °C = 273.15 K, T2 = 4 × 273.15 K = 1092.6 K. Converting back to Celsius: t2 = 1092.6 - 273.15 = 819.45 °C ≈ 819 °C.',
    formulaUsed: '\\frac{v_2}{v_1} = \\sqrt{\\frac{T_2}{T_1}} \\implies T_2 = 4T_1',
    examTip: 'A common student blunder is quadrupling the Celsius temperature (4 × 0 = 0 °C). Always convert to absolute temperature in kelvin first!'
  },
  {
    id: 'q5',
    title: 'Rigid Boundary Reflection Inversion',
    difficulty: 'Medium',
    question: 'A transverse displacement pulse y_inc(x,t) = A exp[-(x - vt)²] travelling on a string encounters a rigid clamped support at x = 0. What is the expression for the reflected pulse?',
    options: [
      { id: 'A', text: 'y_ref(x,t) = +A exp[-(x + vt)²]' },
      { id: 'B', text: 'y_ref(x,t) = -A exp[-(x + vt)²]' },
      { id: 'C', text: 'y_ref(x,t) = -A exp[-(x - vt)²]' },
      { id: 'D', text: 'Zero (the pulse is completely absorbed)' }
    ],
    correctAnswer: 'B',
    explanation: 'At a rigidly fixed support (x = 0), the boundary condition enforces total displacement y(0,t) = y_inc(0,t) + y_ref(0,t) = 0 for all t. The reflected wave must travel in the opposite direction (+vt) and possess an inverted sign (-A), corresponding to a phase shift of π radians: y_ref(x,t) = -A exp[-(x + vt)²].',
    formulaUsed: 'y_{\\text{boundary}}(0,t) = 0 \\implies y_{\\text{ref}} = -y_{\\text{inc}}',
    examTip: 'Fixed boundary = π phase flip (crest reflects as trough). Free boundary = 0 phase shift (crest reflects as crest).'
  },
  {
    id: 'q6',
    title: 'Beats & Tuning Fork Loading',
    difficulty: 'IISER IAT Level',
    question: 'A tuning fork A of unknown frequency produces 4 beats per second with a standard tuning fork B of frequency 256 Hz. When a small piece of wax is attached to a prong of fork A, the beat frequency decreases to 2 beats per second. What is the original frequency of fork A?',
    options: [
      { id: 'A', text: '252 Hz' },
      { id: 'B', text: '260 Hz' },
      { id: 'C', text: '254 Hz' },
      { id: 'D', text: '258 Hz' }
    ],
    correctAnswer: 'B',
    explanation: 'The original frequency of A could be fA = 256 ± 4 = 260 Hz or 252 Hz. Attaching wax increases the prong inertia, thereby strictly reducing the natural frequency of fork A (fA\' < fA). If fA were 252 Hz, decreasing it would make it 251 or 250 Hz, increasing the beat frequency |fA\' - 256| to 5 or 6 Hz. Since the beat frequency decreased to 2 Hz, fA must have decreased from 260 Hz toward 256 Hz (fA\' = 258 Hz). Hence, original fA = 260 Hz.',
    formulaUsed: 'f_{\\text{beat}} = |f_A - f_B|, \\quad \\text{Waxing} \\implies f_A \\downarrow',
    examTip: 'Waxing/loading a prong decreases frequency; filing/shaving a prong increases frequency.'
  }
];
