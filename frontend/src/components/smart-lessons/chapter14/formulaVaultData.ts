export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  name: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'core' | 'conservation' | 'theorem' | 'equation' | 'rule';
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity: string[];
  signConvention?: string;
  whenToUse: string;
  examInsight: string;
  relatedIds: string[];
  dimensions?: string;
  isHighYield?: boolean;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  cardCount: number;
}

export interface WaveTypeTableItem {
  waveType: string;
  particleMotion: string;
  propagationDirection: string;
  structuralFeatures: string;
  polarizationCapability: string;
  typicalExamples: string;
  keyExamTrap: string;
}

export interface WaveQuantitiesTableItem {
  quantity: string;
  symbol: string;
  definingFormula: string;
  siUnit: string;
  dimensions: string;
  physicalSignificance: string;
}

export interface ProgressiveWaveTableItem {
  parameterOrForm: string;
  symbol: string;
  rightMovingExpression: string;
  leftMovingExpression: string;
  physicalInterpretation: string;
  boundaryOrSignRule: string;
}

export interface WaveSpeedTableItem {
  mediumOrSystem: string;
  governingSpeedFormula: string;
  elasticModulusFactor: string;
  inertialDensityFactor: string;
  temperatureOrTensionDependence: string;
  keyPhysicalAssumptions: string;
}

export interface SuperpositionTableItem {
  interferenceRegime: string;
  phaseDifferenceCondition: string;
  pathDifferenceCondition: string;
  resultantAmplitude: string;
  resultantIntensity: string;
  physicalManifestation: string;
}

export interface ReflectionTableItem {
  boundaryType: string;
  displacementPhaseChange: string;
  boundaryConstraint: string;
  reflectedWaveExpression: string;
  resultingInterference: string;
  soundAnalogy: string;
}

export interface BeatsTableItem {
  parameterOrMetric: string;
  symbol: string;
  mathematicalFormula: string;
  physicalMeaning: string;
  iiserExamPitfall: string;
}

export interface ExamInsight {
  id: string;
  title: string;
  trap: string;
  correctConcept: string;
  formula: string;
  highYieldTag: string;
}

export interface TestCase {
  id: string;
  name: string;
  category: string;
  inputs: Record<string, string>;
  expectedFormula: string;
  expectedResult: string;
  scientificCheck: string;
}

// ── 6 OFFICIAL SYLLABUS MODULES ─────────────────────────────────────────────

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'Transverse and Longitudinal Waves',
    shortTitle: 'Wave Types',
    description: 'Mechanical waves, transverse vs longitudinal modes, crests/troughs, compressions/rarefactions, wavelength, period, frequency, and wave number.',
    cardCount: 15
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Displacement Relation in a Progressive Wave',
    shortTitle: 'Progressive Waves',
    description: 'Travelling wave functions y(x,t), sign of ωt, phase velocity, particle velocity, particle acceleration, wave slopes, and the 1D wave equation.',
    cardCount: 18
  },
  {
    id: 'module-3',
    number: 3,
    title: 'Speed of a Travelling Wave',
    shortTitle: 'Wave Speed',
    description: 'v = fλ, transverse string speed v = √(F_T/μ), sound speed in fluids v = √(B/ρ), Laplace ideal-gas speed v = √(γp/ρ), and temperature dependence.',
    cardCount: 16
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Principle of Superposition of Waves',
    shortTitle: 'Superposition',
    description: 'Algebraic displacement addition, resultant amplitude A_R, constructive/destructive interference, path difference, and standing-wave node formation.',
    cardCount: 16
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Reflection of Waves',
    shortTitle: 'Boundary Reflection',
    description: 'Fixed-end reflection (π phase reversal, displacement node) vs free-end reflection (zero phase change, displacement antinode), and sound terminations.',
    cardCount: 14
  },
  {
    id: 'module-6',
    number: 6,
    title: 'Beats',
    shortTitle: 'Beats Dynamics',
    description: 'Superposition of nearby frequencies, beat frequency f_b = |f1 - f2|, beat period T_b, carrier frequency, amplitude envelope, and tuning fork calibration.',
    cardCount: 14
  }
];

// ── 85+ MASTER FORMULA VAULT ENTRIES ────────────────────────────────────────

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ── MODULE 01: Transverse and Longitudinal Waves ───────────────────────────
  {
    id: 'wave-def-freq',
    name: 'Time Period and Linear Frequency Relation',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'core',
    latex: 'f = \\frac{1}{T} = \\frac{N}{\\Delta t}',
    description: 'Defines the frequency of a wave as the reciprocal of its time period, or the total number of complete wave cycles N passing a fixed spatial coordinate divided by elapsed time Δt.',
    variables: [
      { symbol: 'f', meaning: 'Linear frequency', unit: 'Hz \\text{ or } s^{-1}' },
      { symbol: 'T', meaning: 'Time period of oscillation', unit: 's' },
      { symbol: 'N', meaning: 'Number of complete cycles', unit: '\\text{dimensionless}' },
      { symbol: '\\Delta t', meaning: 'Elapsed observation time interval', unit: 's' }
    ],
    validity: [
      'Applies to strictly periodic waves.',
      'T > 0 and Δt > 0.'
    ],
    whenToUse: 'Use to convert between wave time period and repetition frequency.',
    examInsight: 'Never write f = N/T. The correct ratio for multiple cycles is N/Δt, whereas for one single cycle it is 1/T.',
    relatedIds: ['wave-def-ang-freq', 'wave-speed-fundamental'],
    dimensions: 'T^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-def-ang-freq',
    name: 'Angular Frequency of a Wave',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'core',
    latex: '\\omega = 2\\pi f = \\frac{2\\pi}{T}',
    description: 'Measures the rate of change of the wave phase angle with respect to time for any oscillating particle in the medium.',
    variables: [
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: 'f', meaning: 'Linear frequency', unit: 'Hz' },
      { symbol: 'T', meaning: 'Time period', unit: 's' }
    ],
    validity: ['Valid for all harmonic or single-frequency mechanical oscillations.'],
    whenToUse: 'Use whenever dealing with trigonometric travelling wave arguments (kx - ωt).',
    examInsight: 'Do not confuse angular frequency ω (rad/s) with wave speed v_w (m/s) or linear frequency f (Hz). Factor of 2π is mandatory.',
    relatedIds: ['wave-def-freq', 'wave-def-k'],
    dimensions: 'T^{-1}'
  },
  {
    id: 'wave-def-wavelength',
    name: 'Wavelength (Spatial Periodicity)',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'core',
    latex: 'y(x + \\lambda, t) = y(x, t)',
    description: 'Defines wavelength λ as the minimum spatial distance between two successive medium particles that oscillate in identical phase at any given instant.',
    variables: [
      { symbol: '\\lambda', meaning: 'Wavelength (spatial period)', unit: 'm' },
      { symbol: 'x', meaning: 'Spatial coordinate along propagation direction', unit: 'm' },
      { symbol: 't', meaning: 'Time coordinate', unit: 's' },
      { symbol: 'y', meaning: 'Wave displacement', unit: 'm' }
    ],
    validity: [
      'Applies to continuous periodic spatial wave profiles.',
      'Separation between adjacent crests or adjacent troughs in a transverse wave equals λ.',
      'Separation between adjacent compression centers in a longitudinal wave equals λ.'
    ],
    whenToUse: 'Use to establish the spatial repetition distance of an undamped wave train.',
    examInsight: 'Wavelength is a spatial repetition distance, not the total distance the wave has traveled across the medium.',
    relatedIds: ['wave-def-k', 'wave-speed-fundamental'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'wave-def-k',
    name: 'Propagation Constant / Angular Wave Number',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'core',
    latex: 'k = \\frac{2\\pi}{\\lambda}',
    description: 'Angular wave number k represents the spatial phase variation of the wave per unit propagation distance.',
    variables: [
      { symbol: 'k', meaning: 'Angular wave number (propagation constant)', unit: 'rad/m' },
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' }
    ],
    validity: ['Valid for monochromatic waves in continuous media.'],
    whenToUse: 'Use to connect spatial wavelength λ with phase change per unit meter Δψ/Δx.',
    examInsight: 'Spectroscopy uses spectroscopic wave number ν̄ = 1/λ (m⁻¹), whereas physics wave mechanics strictly uses k = 2π/λ (rad/m). Check units in question text!',
    relatedIds: ['wave-def-wavelength', 'wave-phase-spatial'],
    dimensions: 'L^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-def-temporal-periodicity',
    name: 'Temporal Periodicity Condition',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'rule',
    latex: 'y(x, t + T) = y(x, t)',
    description: 'States that at any fixed spatial location x, the displacement of the medium element repeats identically after every integer multiple of time period T.',
    variables: [
      { symbol: 'T', meaning: 'Time period', unit: 's' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    validity: ['Undamped continuous harmonic or periodic wave profile.'],
    whenToUse: 'Use to identify time periodicity at a fixed observation sensor.',
    examInsight: 'Spatial periodicity is governed by λ (fixed time); temporal periodicity is governed by T (fixed position).',
    relatedIds: ['wave-def-wavelength', 'wave-def-freq'],
    dimensions: 'T'
  },
  {
    id: 'wave-def-amplitude',
    name: 'Wave Displacement Amplitude Bound',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'rule',
    latex: '-A \\le y(x,t) \\le +A, \\qquad A = |y_{\\max}|',
    description: 'Displacement amplitude A is the maximum positive magnitude of disturbance of any medium particle measured from its undisturbed equilibrium position.',
    variables: [
      { symbol: 'A', meaning: 'Wave amplitude', unit: 'm' },
      { symbol: 'y(x,t)', meaning: 'Instantaneous particle displacement', unit: 'm' }
    ],
    validity: ['A is strictly nonnegative (A ≥ 0).'],
    whenToUse: 'Use to define the envelope bounds of particle displacement.',
    examInsight: 'Peak-to-peak displacement is 2A, not A. Never confuse peak-to-peak distance with amplitude.',
    relatedIds: ['prog-harmonic-sine-right'],
    dimensions: 'L'
  },
  {
    id: 'wave-transverse-condition',
    name: 'Transverse Wave Geometry Condition',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Classification',
    type: 'rule',
    latex: '\\vec{u}_p \\cdot \\vec{v}_w = 0',
    description: 'In a transverse wave, the particle velocity vector u_p is strictly perpendicular (orthogonal) to the wave propagation velocity vector v_w.',
    variables: [
      { symbol: '\\vec{u}_p', meaning: 'Particle oscillation velocity', unit: 'm/s' },
      { symbol: '\\vec{v}_w', meaning: 'Wave phase propagation velocity', unit: 'm/s' }
    ],
    validity: [
      'Applies to purely transverse mechanical waves (e.g., stretched strings, seismic S-waves).',
      'Transverse waves require shear modulus; therefore, they propagate in solids, but not in fluids (bulk fluids have zero shear elasticity).'
    ],
    whenToUse: 'Use to classify wave mode and verify polarization capabilities.',
    examInsight: 'Transverse mechanical waves can NEVER propagate through the bulk of ideal fluids or gases because fluids cannot sustain static shear stress.',
    relatedIds: ['wave-longitudinal-condition', 'wave-speed-string'],
    dimensions: 'L^2 T^{-2}',
    isHighYield: true
  },
  {
    id: 'wave-longitudinal-condition',
    name: 'Longitudinal Wave Geometry Condition',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Classification',
    type: 'rule',
    latex: '\\vec{u}_p \\parallel \\vec{v}_w \\quad \\implies \\quad \\vec{u}_p \\times \\vec{v}_w = 0',
    description: 'In a longitudinal wave, medium particles oscillate parallel (or anti-parallel) to the direction of wave energy propagation.',
    variables: [
      { symbol: '\\vec{u}_p', meaning: 'Particle displacement velocity', unit: 'm/s' },
      { symbol: '\\vec{v}_w', meaning: 'Wave propagation velocity', unit: 'm/s' }
    ],
    validity: [
      'Applies to sound waves in fluids, acoustic waves in gases, seismic P-waves, and compression springs.',
      'Requires bulk modulus B > 0 (resistance to compression), which all phases of matter possess.'
    ],
    whenToUse: 'Use to classify sound and compression waves in fluids and solids.',
    examInsight: 'Longitudinal waves propagate through all three states of matter (solids, liquids, gases) because all matter possesses non-zero volume elasticity (bulk modulus).',
    relatedIds: ['wave-transverse-condition', 'wave-speed-sound-fluid'],
    dimensions: 'L^2 T^{-2}',
    isHighYield: true
  },
  {
    id: 'wave-particle-vs-wave-motion',
    name: 'Particle Motion vs Wave Propagation Independence',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'rule',
    latex: '\\langle \\vec{u}_p \\rangle_{\\text{cycle}} = 0, \\qquad \\vec{v}_w = \\text{constant}',
    description: 'Medium particles execute localized zero-mean oscillatory motion about their fixed equilibrium sites while the collective wave disturbance transports energy and momentum continuously across space.',
    variables: [
      { symbol: '\\vec{u}_p', meaning: 'Instantaneous particle velocity', unit: 'm/s' },
      { symbol: '\\vec{v}_w', meaning: 'Wave disturbance velocity', unit: 'm/s' }
    ],
    validity: ['Linear acoustic and mechanical wave propagation in non-dissipative media.'],
    whenToUse: 'Use to explain why waves transport energy without net transport of bulk mass.',
    examInsight: 'Particles do NOT travel across the room with a sound wave or string wave. Only energy and phase propagate continuously.',
    relatedIds: ['prog-particle-vel-formula'],
    dimensions: 'LT^{-1}'
  },
  {
    id: 'wave-crest-trough-rule',
    name: 'Crest and Trough Separation',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'rule',
    latex: '\\Delta x_{\\text{crest} \\to \\text{trough}} = \\frac{\\lambda}{2}, \\qquad \\Delta x_{\\text{crest} \\to \\text{crest}} = \\lambda',
    description: 'In a harmonic transverse wave, the distance between two consecutive crests is λ, while the distance from a crest to the immediately adjacent trough is λ/2.',
    variables: [
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' },
      { symbol: '\\Delta x', meaning: 'Distance along propagation axis', unit: 'm' }
    ],
    validity: ['Symmetric sinusoidal transverse waves.'],
    whenToUse: 'Use for spatial distance calculations between wave extrema.',
    examInsight: 'The distance between a crest and the consecutive trough is half a wavelength (λ/2), corresponding to a phase difference of π radians.',
    relatedIds: ['wave-def-wavelength'],
    dimensions: 'L'
  },
  {
    id: 'wave-compression-rarefaction-rule',
    name: 'Compression and Rarefaction Separation in Longitudinal Waves',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Kinematics',
    type: 'rule',
    latex: '\\Delta x_{C \\to R} = \\frac{\\lambda}{2}, \\qquad \\Delta x_{C \\to C} = \\lambda',
    description: 'In a harmonic longitudinal wave, the distance between two consecutive compression centers is λ, and the distance between an adjacent compression and rarefaction center is λ/2.',
    variables: [
      { symbol: '\\lambda', meaning: 'Acoustic wavelength', unit: 'm' },
      { symbol: '\\Delta x_{C \\to R}', meaning: 'Distance from compression to rarefaction', unit: 'm' }
    ],
    validity: ['Small-amplitude longitudinal acoustic waves.'],
    whenToUse: 'Use to calculate acoustic wavelength from pressure or density node profiles.',
    examInsight: 'At a compression center, the volume density and acoustic pressure are maximum, but the particle displacement is ZERO (it changes sign across the center).',
    relatedIds: ['wave-def-wavelength', 'wave-longitudinal-condition'],
    dimensions: 'L'
  },
  {
    id: 'wave-polarization-criterion',
    name: 'Wave Polarization Selectivity Criterion',
    module: 'Transverse and Longitudinal Waves',
    moduleId: 1,
    category: 'Classification',
    type: 'rule',
    latex: '\\text{Transverse Waves: Polarizable} \\quad \\iff \\quad \\vec{u}_p \\in \\text{plane} \\perp \\vec{v}_w',
    description: 'Because transverse particle oscillations occur in a plane perpendicular to propagation, their vibration direction can be confined to a single plane (polarization). Purely longitudinal scalar waves cannot undergo transverse polarization.',
    variables: [
      { symbol: '\\vec{u}_p', meaning: 'Particle oscillation direction', unit: 'm/s' }
    ],
    validity: ['Distinguishes transverse from longitudinal waves.'],
    whenToUse: 'Use when asked to experimentally distinguish whether an unknown wave is transverse or longitudinal.',
    examInsight: 'The phenomenon of polarization is the definitive experimental proof that a wave is transverse. Longitudinal waves cannot be polarized.',
    relatedIds: ['wave-transverse-condition', 'wave-longitudinal-condition'],
    isHighYield: true
  },

  // ── MODULE 02: Displacement Relation in a Progressive Wave ──────────────────
  {
    id: 'prog-general-dalembert-right',
    name: "d'Alembert Right-Travelling Wave Profile",
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Wave Equation',
    type: 'equation',
    latex: 'y(x,t) = F(x - v_w t)',
    description: 'Represents a shape-preserving wave packet or disturbance propagating toward the positive x-direction with constant speed v_w.',
    variables: [
      { symbol: 'y', meaning: 'Transverse displacement', unit: 'm' },
      { symbol: 'x', meaning: 'Position', unit: 'm' },
      { symbol: 't', meaning: 'Time', unit: 's' },
      { symbol: 'v_w', meaning: 'Wave speed', unit: 'm/s' },
      { symbol: 'F', meaning: 'Arbitrary differentiable wave function', unit: '\\text{dimensionless}' }
    ],
    validity: [
      'Nondispersive linear medium.',
      'Small disturbances preserving shape.'
    ],
    whenToUse: 'Use to verify whether an arbitrary function f(x,t) represents a travelling wave propagating in the +x direction.',
    examInsight: 'If x and t appear as (ax - bt) or (x - vt) with opposite signs, the wave travels in the POSITIVE x-direction. If they have the same sign (x + vt), it travels in the NEGATIVE x-direction.',
    relatedIds: ['prog-general-dalembert-left', 'prog-harmonic-sine-right'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'prog-general-dalembert-left',
    name: "d'Alembert Left-Travelling Wave Profile",
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Wave Equation',
    type: 'equation',
    latex: 'y(x,t) = G(x + v_w t)',
    description: 'Represents a shape-preserving wave disturbance propagating toward the negative x-direction with constant speed v_w.',
    variables: [
      { symbol: 'y', meaning: 'Transverse displacement', unit: 'm' },
      { symbol: 'x', meaning: 'Position', unit: 'm' },
      { symbol: 't', meaning: 'Time', unit: 's' },
      { symbol: 'v_w', meaning: 'Wave speed', unit: 'm/s' }
    ],
    validity: ['Nondispersive linear medium.'],
    whenToUse: 'Use to identify negative-direction travelling wave profiles.',
    examInsight: 'The plus sign in (x + vt) or (kx + ωt) indicates propagation along the NEGATIVE x-axis.',
    relatedIds: ['prog-general-dalembert-right'],
    dimensions: 'L'
  },
  {
    id: 'prog-harmonic-sine-right',
    name: 'Right-Moving Harmonic Wave Equation (Standard Sine Form)',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Travelling Wave',
    type: 'core',
    latex: 'y(x,t) = A\\sin(kx - \\omega t + \\phi)',
    description: 'Standard sinusoidal displacement equation for a plane harmonic wave propagating in the positive x-direction with amplitude A, wave number k, angular frequency ω, and initial phase constant φ.',
    variables: [
      { symbol: 'y', meaning: 'Transverse displacement', unit: 'm' },
      { symbol: 'A', meaning: 'Displacement amplitude', unit: 'm' },
      { symbol: 'k', meaning: 'Angular wave number (2π/λ)', unit: 'rad/m' },
      { symbol: '\\omega', meaning: 'Angular frequency (2πf)', unit: 'rad/s' },
      { symbol: '\\phi', meaning: 'Initial phase constant at x=0, t=0', unit: 'rad' }
    ],
    validity: [
      'A ≥ 0, k > 0, ω > 0.',
      'Linear nondispersive medium.'
    ],
    signConvention: 'The minus sign before ωt indicates positive x-axis propagation.',
    whenToUse: 'Use as the primary equation for any harmonic wave travelling to the right.',
    examInsight: 'Do not confuse with SHM x = A cos(ωt + φ). A wave depends on BOTH space (kx) and time (ωt).',
    relatedIds: ['prog-harmonic-sine-left', 'prog-phase-instantaneous'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'prog-harmonic-sine-left',
    name: 'Left-Moving Harmonic Wave Equation',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Travelling Wave',
    type: 'core',
    latex: 'y(x,t) = A\\sin(kx + \\omega t + \\phi)',
    description: 'Sinusoidal displacement equation for a plane harmonic wave propagating in the negative x-direction.',
    variables: [
      { symbol: 'y', meaning: 'Transverse displacement', unit: 'm' },
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: 'k', meaning: 'Wave number', unit: 'rad/m' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: '\\phi', meaning: 'Initial phase constant', unit: 'rad' }
    ],
    validity: ['A ≥ 0, k > 0, ω > 0.'],
    signConvention: 'The plus sign before ωt indicates negative x-axis propagation.',
    whenToUse: 'Use for harmonic waves travelling to the left.',
    examInsight: 'In y = A sin(ωt + kx), the coefficients of x and t have the same sign, confirming negative-x propagation.',
    relatedIds: ['prog-harmonic-sine-right'],
    dimensions: 'L'
  },
  {
    id: 'prog-cosine-form',
    name: 'Cosine Harmonic Wave Representation',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Travelling Wave',
    type: 'equation',
    latex: 'y(x,t) = A\\cos(kx - \\omega t + \\phi)',
    description: 'Equivalent harmonic travelling wave representation; related to the sine form by a constant phase shift of π/2.',
    variables: [
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: 'k', meaning: 'Wave number', unit: 'rad/m' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: '\\phi', meaning: 'Phase constant', unit: 'rad' }
    ],
    validity: ['Identical physics to sine form; differing only by choice of initial phase origin.'],
    whenToUse: 'Use when the initial displacement at x=0, t=0 is near maximum amplitude A.',
    examInsight: 'Cosine and sine representations describe the exact same physical wave; cos(θ) = sin(θ + π/2).',
    relatedIds: ['prog-harmonic-sine-right'],
    dimensions: 'L'
  },
  {
    id: 'prog-phase-instantaneous',
    name: 'Instantaneous Phase of a Wave',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Phase Dynamics',
    type: 'core',
    latex: '\\psi(x,t) = kx - \\omega t + \\phi',
    description: 'The argument of the sinusoidal wave function determining the state of displacement and direction of motion of a medium particle at position x and time t.',
    variables: [
      { symbol: '\\psi', meaning: 'Instantaneous phase angle', unit: 'rad' },
      { symbol: 'k', meaning: 'Wave number', unit: 'rad/m' },
      { symbol: 'x', meaning: 'Position', unit: 'm' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: 't', meaning: 'Time', unit: 's' },
      { symbol: '\\phi', meaning: 'Initial phase constant', unit: 'rad' }
    ],
    validity: ['Phase values are evaluated in radians.'],
    whenToUse: 'Use to evaluate phase at any coordinate (x,t) or compare two points in the wave.',
    examInsight: 'A point of constant phase moves such that dψ = 0 → k dx - ω dt = 0 → dx/dt = +ω/k (wave speed).',
    relatedIds: ['prog-harmonic-sine-right', 'wave-speed-phase'],
    dimensions: '\\text{dimensionless}'
  },
  {
    id: 'prog-wavelength-period-form',
    name: 'Wavelength and Period Wave Representation',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Travelling Wave',
    type: 'equation',
    latex: 'y(x,t) = A\\sin\\left[2\\pi\\left(\\frac{x}{\\lambda} - \\frac{t}{T}\\right) + \\phi\\right]',
    description: 'Explicit representation expressing the wave argument directly in terms of physical wavelength λ and period T.',
    variables: [
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' },
      { symbol: 'T', meaning: 'Time period', unit: 's' }
    ],
    validity: ['λ > 0, T > 0.'],
    whenToUse: 'Use when the problem provides wavelength and period directly.',
    examInsight: 'Notice the factor of 2π factored outside: x/λ gives cycles of distance, t/T gives cycles of time.',
    relatedIds: ['prog-harmonic-sine-right', 'wave-def-k'],
    dimensions: 'L'
  },
  {
    id: 'prog-phase-spatial',
    name: 'Spatial Phase Difference at Fixed Instant',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Phase Dynamics',
    type: 'core',
    latex: '\\Delta\\psi = k\\Delta x = \\frac{2\\pi}{\\lambda}\\Delta x',
    description: 'Calculates the phase difference between two points along the wave separated by spatial distance Δx at the exact same instant of time.',
    variables: [
      { symbol: '\\Delta\\psi', meaning: 'Spatial phase difference', unit: 'rad' },
      { symbol: 'k', meaning: 'Wave number', unit: 'rad/m' },
      { symbol: '\\Delta x', meaning: 'Spatial separation distance', unit: 'm' },
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' }
    ],
    validity: ['Evaluated at fixed time t.'],
    whenToUse: 'Use to find phase shift between two sensors along a wave.',
    examInsight: 'If Δx = λ, Δψ = 2π (identical phase). If Δx = λ/2, Δψ = π (opposite phase).',
    relatedIds: ['prog-phase-temporal', 'prog-path-difference'],
    dimensions: '\\text{dimensionless}',
    isHighYield: true
  },
  {
    id: 'prog-phase-temporal',
    name: 'Temporal Phase Difference at Fixed Position',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Phase Dynamics',
    type: 'core',
    latex: '|\\Delta\\psi| = \\omega\\Delta t = \\frac{2\\pi}{T}\\Delta t',
    description: 'Calculates the change in phase at a single fixed position in the medium over elapsed time interval Δt.',
    variables: [
      { symbol: '|\\Delta\\psi|', meaning: 'Temporal phase change magnitude', unit: 'rad' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: '\\Delta t', meaning: 'Elapsed time interval', unit: 's' },
      { symbol: 'T', meaning: 'Time period', unit: 's' }
    ],
    validity: ['Evaluated at fixed spatial coordinate x.'],
    whenToUse: 'Use to determine the phase evolution of a single medium particle across time.',
    examInsight: 'For right-moving wave, phase decreases with time (ψ = kx - ωt); its magnitude rate of change is ω.',
    relatedIds: ['prog-phase-spatial'],
    dimensions: '\\text{dimensionless}'
  },
  {
    id: 'prog-path-difference',
    name: 'Phase Difference from Path Difference',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Phase Dynamics',
    type: 'core',
    latex: '\\delta = \\frac{2\\pi}{\\lambda}\\Delta r',
    description: 'Fundamental relationship converting geometrical path difference Δr between two coherent wave paths into phase difference δ in radians.',
    variables: [
      { symbol: '\\delta', meaning: 'Phase difference', unit: 'rad' },
      { symbol: '\\Delta r', meaning: 'Path difference (r2 - r1)', unit: 'm' },
      { symbol: '\\lambda', meaning: 'Wavelength in medium', unit: 'm' }
    ],
    validity: ['Coherent waves propagating in the same homogeneous medium.'],
    whenToUse: 'Use to connect path difference directly to phase difference for interference calculations.',
    examInsight: 'Path difference of 1 full wavelength (Δr = λ) produces exactly 2π radians phase difference (constructive interference).',
    relatedIds: ['prog-phase-spatial', 'super-constructive-condition'],
    dimensions: '\\text{dimensionless}',
    isHighYield: true
  },
  {
    id: 'prog-travel-time',
    name: 'Travel Time across Distance Δx',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Kinematics',
    type: 'equation',
    latex: '\\Delta t = \\frac{\\Delta x}{v_w}',
    description: 'Calculates the time delay Δt required for a phase or wave crest to propagate across distance Δx in the medium.',
    variables: [
      { symbol: '\\Delta t', meaning: 'Time delay', unit: 's' },
      { symbol: '\\Delta x', meaning: 'Distance traveled', unit: 'm' },
      { symbol: 'v_w', meaning: 'Wave speed', unit: 'm/s' }
    ],
    validity: ['Nondispersive wave travelling in a uniform medium.'],
    whenToUse: 'Use to find wave arrival times and phase lag.',
    examInsight: 'Do not use particle velocity u_p here; the speed of disturbance transit is strictly the wave speed v_w.',
    relatedIds: ['wave-speed-fundamental'],
    dimensions: 'T'
  },
  {
    id: 'prog-particle-vel-formula',
    name: 'Particle Velocity in a Harmonic Wave',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Kinematics',
    type: 'core',
    latex: 'u_p(x,t) = \\frac{\\partial y}{\\partial t} = -A\\omega\\cos(kx - \\omega t + \\phi)',
    description: 'The velocity of a specific medium element oscillating transversely or longitudinally; obtained by taking the partial derivative of displacement with respect to time at fixed position x.',
    variables: [
      { symbol: 'u_p', meaning: 'Particle velocity', unit: 'm/s' },
      { symbol: 'A', meaning: 'Wave amplitude', unit: 'm' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: 'k', meaning: 'Wave number', unit: 'rad/m' }
    ],
    validity: ['Evaluated at fixed spatial position x.'],
    whenToUse: 'Use to calculate the physical velocity of a vibrating particle in the medium.',
    examInsight: 'Notice the minus sign resulting from the chain rule derivative of -ωt: d/dt[-ωt] = -ω. This is a very common sign mistake!',
    relatedIds: ['prog-particle-vel-max', 'prog-particle-acc-formula'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'prog-particle-vel-max',
    name: 'Maximum Particle Speed',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Kinematics',
    type: 'core',
    latex: 'u_{p,\\max} = A\\omega = 2\\pi f A',
    description: 'The maximum speed attained by any medium particle as it passes through its equilibrium position (y = 0).',
    variables: [
      { symbol: 'u_{p,\\max}', meaning: 'Maximum particle speed', unit: 'm/s' },
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: 'f', meaning: 'Frequency', unit: 'Hz' }
    ],
    validity: ['Occurs when cos(kx - ωt + φ) = ±1 (at y = 0).'],
    whenToUse: 'Use to find the peak kinetic energy or maximum velocity of vibrating medium elements.',
    examInsight: 'Maximum particle speed u_p,max = Aω is completely independent of wave speed v_w = ω/k. In fact, u_p,max / v_w = kA.',
    relatedIds: ['prog-particle-vel-formula', 'prog-particle-acc-max'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'prog-particle-acc-formula',
    name: 'Particle Acceleration in a Harmonic Wave',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Kinematics',
    type: 'core',
    latex: 'a_p(x,t) = \\frac{\\partial^2 y}{\\partial t^2} = -\\omega^2 y(x,t)',
    description: 'Particle acceleration is directly proportional and opposite to the instantaneous particle displacement, proving that every particle executes simple harmonic motion.',
    variables: [
      { symbol: 'a_p', meaning: 'Particle acceleration', unit: 'm/s^2' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: 'y', meaning: 'Instantaneous displacement', unit: 'm' }
    ],
    validity: ['Harmonic wave model in a linear medium.'],
    whenToUse: 'Use to calculate acceleration of any medium particle.',
    examInsight: 'Particle acceleration is zero at the equilibrium position (y = 0) and maximum at crests and troughs (y = ±A).',
    relatedIds: ['prog-particle-acc-max', 'prog-particle-vel-formula'],
    dimensions: 'LT^{-2}'
  },
  {
    id: 'prog-particle-acc-max',
    name: 'Maximum Particle Acceleration',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Kinematics',
    type: 'core',
    latex: 'a_{p,\\max} = A\\omega^2 = 4\\pi^2 f^2 A',
    description: 'The maximum acceleration of a medium particle, attained at the extreme displacement positions (crests and troughs, y = ±A).',
    variables: [
      { symbol: 'a_{p,\\max}', meaning: 'Maximum particle acceleration', unit: 'm/s^2' },
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' }
    ],
    validity: ['Occurs at y = ±A where particle speed is momentarily zero.'],
    whenToUse: 'Use to evaluate peak restoring force F_max = m_particle * a_p,max.',
    examInsight: 'At the extrema (crests/troughs), particle speed is ZERO but particle acceleration is at its MAXIMUM.',
    relatedIds: ['prog-particle-acc-formula', 'prog-particle-vel-max'],
    dimensions: 'LT^{-2}'
  },
  {
    id: 'prog-particle-vel-wave-slope',
    name: 'Particle Velocity and Wave Slope Relationship',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Kinematics',
    type: 'theorem',
    latex: 'u_p = -v_w \\left(\\frac{\\partial y}{\\partial x}\\right) \\quad \\text{(Right)}, \\qquad u_p = +v_w \\left(\\frac{\\partial y}{\\partial x}\\right) \\quad \\text{(Left)}',
    description: 'Relates particle velocity u_p directly to the spatial slope of the wave profile ∂y/∂x at that point and the wave propagation velocity v_w.',
    variables: [
      { symbol: 'u_p', meaning: 'Particle velocity', unit: 'm/s' },
      { symbol: 'v_w', meaning: 'Wave speed', unit: 'm/s' },
      { symbol: '\\frac{\\partial y}{\\partial x}', meaning: 'Spatial wave slope', unit: '\\text{dimensionless}' }
    ],
    validity: [
      'Applies to any shape-preserving wave y = F(x ∓ vt).',
      'Sign depends strictly on direction of wave propagation.'
    ],
    whenToUse: 'Extremely high-yield in IISER IAT! Use to determine whether a particle on a wave graph is moving upward or downward.',
    examInsight: 'For a wave moving to the right (v_w > 0), a particle on a positive slope (∂y/∂x > 0) is moving DOWNWARD (u_p < 0), while on a negative slope it moves UPWARD.',
    relatedIds: ['prog-particle-vel-formula', 'prog-general-dalembert-right'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'prog-1d-wave-equation',
    name: 'One-Dimensional Classical Wave Equation',
    module: 'Displacement Relation in a Progressive Wave',
    moduleId: 2,
    category: 'Wave Equation',
    type: 'theorem',
    latex: '\\frac{\\partial^2 y}{\\partial t^2} = v_w^2 \\frac{\\partial^2 y}{\\partial x^2}',
    description: 'The fundamental second-order linear partial differential equation governing non-dispersive wave motion in one dimension.',
    variables: [
      { symbol: 'y', meaning: 'Wave displacement', unit: 'm' },
      { symbol: 'x', meaning: 'Position', unit: 'm' },
      { symbol: 't', meaning: 'Time', unit: 's' },
      { symbol: 'v_w', meaning: 'Wave phase speed', unit: 'm/s' }
    ],
    validity: [
      'Linear medium, small amplitudes, constant wave speed v_w.',
      'Any function of the form F(x - vt) + G(x + vt) is a general solution.'
    ],
    whenToUse: 'Use to verify whether a given displacement function qualifies as a physically valid wave.',
    examInsight: 'Check the coefficient ratio: (∂²y/∂t²) / (∂²y/∂x²) = v_w². Taking the square root immediately gives the wave propagation speed.',
    relatedIds: ['prog-general-dalembert-right', 'wave-speed-phase'],
    dimensions: 'LT^{-2}'
  },

  // ── MODULE 03: Speed of a Travelling Wave ─────────────────────────────────
  {
    id: 'wave-speed-fundamental',
    name: 'Fundamental Wave Speed Relation',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Wave Speed',
    type: 'core',
    latex: 'v_w = f\\lambda = \\frac{\\lambda}{T} = \\frac{\\omega}{k}',
    description: 'The universal relationship connecting the propagation speed of any periodic wave to its frequency and wavelength, or its angular frequency and wave number.',
    variables: [
      { symbol: 'v_w', meaning: 'Wave speed', unit: 'm/s' },
      { symbol: 'f', meaning: 'Frequency', unit: 'Hz' },
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' },
      { symbol: 'T', meaning: 'Time period', unit: 's' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: 'k', meaning: 'Angular wave number', unit: 'rad/m' }
    ],
    validity: ['Valid for all continuous periodic waves.'],
    whenToUse: 'Use as the universal starting point for any calculation involving wave speed, frequency, or wavelength.',
    examInsight: 'Wave speed v_w is a property of the MEDIUM, not the source. Changing source frequency f causes wavelength λ to adjust so that v_w remains constant in a nondispersive medium.',
    relatedIds: ['wave-def-freq', 'wave-def-wavelength'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-linear-mass-density',
    name: 'Linear Mass Density of a String',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'String Waves',
    type: 'core',
    latex: '\\mu = \\frac{m_{\\text{string}}}{L} = \\rho A_{\\text{cross}} = \\rho\\pi r^2',
    description: 'Mass per unit length of a uniform string or wire, expressed either in terms of total mass and length, or volume density ρ and cross-sectional area.',
    variables: [
      { symbol: '\\mu', meaning: 'Linear mass density', unit: 'kg/m' },
      { symbol: 'm_{\\text{string}}', meaning: 'Total mass of string', unit: 'kg' },
      { symbol: 'L', meaning: 'Total length of string', unit: 'm' },
      { symbol: '\\rho', meaning: 'Volumetric mass density', unit: 'kg/m^3' },
      { symbol: 'r', meaning: 'Radius of string wire', unit: 'm' }
    ],
    validity: ['Uniform string of constant cross-section.'],
    whenToUse: 'Use to calculate μ for guitar strings, piano wires, or sonometer experiments.',
    examInsight: 'If wire radius is doubled at the same material density, μ increases by a factor of 4 (since μ ∝ r²), cutting string wave speed in half.',
    relatedIds: ['wave-speed-string'],
    dimensions: 'ML^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-speed-string',
    name: 'Transverse Wave Speed on a Stretched String',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'String Waves',
    type: 'core',
    latex: 'v_w = \\sqrt{\\frac{F_T}{\\mu}}',
    description: 'Calculates the speed of transverse waves on a flexible stretched string under tension F_T with linear mass density μ.',
    variables: [
      { symbol: 'v_w', meaning: 'Transverse wave speed', unit: 'm/s' },
      { symbol: 'F_T', meaning: 'String tension', unit: 'N' },
      { symbol: '\\mu', meaning: 'Linear mass density', unit: 'kg/m' }
    ],
    validity: [
      'Small transverse displacements.',
      'Flexible string (zero bending stiffness).',
      'Constant tension along the string (negligible string self-weight).'
    ],
    whenToUse: 'Primary equation for all string instruments, sonometer wires, and transverse wave speed problems.',
    examInsight: 'To double the wave speed on a string, tension must be increased by a factor of 4 (since v ∝ √F_T).',
    relatedIds: ['wave-linear-mass-density', 'wave-speed-string-tension-calc'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-speed-string-tension-calc',
    name: 'Tension Required from Desired Wave Speed',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'String Waves',
    type: 'equation',
    latex: 'F_T = \\mu v_w^2',
    description: 'Inversion of the string wave speed formula to determine the tension needed to sustain a target wave velocity.',
    variables: [
      { symbol: 'F_T', meaning: 'Required tension', unit: 'N' },
      { symbol: '\\mu', meaning: 'Linear density', unit: 'kg/m' },
      { symbol: 'v_w', meaning: 'Target wave speed', unit: 'm/s' }
    ],
    validity: ['Ideal uniform string under small transverse oscillations.'],
    whenToUse: 'Use when tuning string instruments or finding tension in sonometer wires.',
    examInsight: 'Tension is proportional to the square of wave speed.',
    relatedIds: ['wave-speed-string'],
    dimensions: 'MLT^{-2}'
  },
  {
    id: 'wave-speed-string-hanging',
    name: 'Transverse Wave Speed in a Heavy Hanging Rope',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'String Waves',
    type: 'equation',
    latex: 'v_w(y) = \\sqrt{gy}, \\qquad t_{\\text{total}} = 2\\sqrt{\\frac{L}{g}}',
    description: 'In a vertically hanging rope of length L and uniform mass, tension varies with distance y from the bottom free end (F_T = μgy), causing wave speed to increase upward.',
    variables: [
      { symbol: 'v_w(y)', meaning: 'Wave speed at height y from bottom', unit: 'm/s' },
      { symbol: 'y', meaning: 'Distance measured from bottom free end', unit: 'm' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s^2' },
      { symbol: 't_{\\text{total}}', meaning: 'Total time for pulse to travel from bottom to top', unit: 's' }
    ],
    validity: ['Uniform vertical rope suspended under its own weight.'],
    whenToUse: 'Classic IISER IAT problem! Use when wave speed varies along a vertical rope.',
    examInsight: 'The time taken for a pulse to travel up a heavy hanging rope is t = 2√(L/g), NOT L/v_avg. The motion is equivalent to uniform acceleration a = g/2.',
    relatedIds: ['wave-speed-string'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-speed-sound-fluid',
    name: 'Speed of Sound in a Fluid (Newton-Laplace Form)',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Sound Waves',
    type: 'core',
    latex: 'v_w = \\sqrt{\\frac{B_s}{\\rho}}',
    description: 'Speed of longitudinal sound waves in a homogeneous fluid (liquid or gas), determined by the fluid adiabatic bulk modulus B_s and mass density ρ.',
    variables: [
      { symbol: 'v_w', meaning: 'Sound speed', unit: 'm/s' },
      { symbol: 'B_s', meaning: 'Adiabatic bulk modulus of elasticity', unit: 'Pa \\text{ or } N/m^2' },
      { symbol: '\\rho', meaning: 'Equilibrium mass density', unit: 'kg/m^3' }
    ],
    validity: [
      'Small acoustic pressure perturbations.',
      'Homogeneous isotropic fluid.'
    ],
    whenToUse: 'Use for sound speed in water, ocean acoustics, and general fluid media.',
    examInsight: 'Sound travels faster in water (~1480 m/s) than in air (~343 m/s) because water is vastly less compressible (its bulk modulus is ~15,000 times larger than air, which overwhelms its density).',
    relatedIds: ['wave-speed-sound-ideal-gas'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-speed-sound-ideal-gas',
    name: 'Laplace Formula for Sound Speed in an Ideal Gas',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Sound Waves',
    type: 'core',
    latex: 'v_w = \\sqrt{\\frac{\\gamma_g p}{\\rho}}',
    description: 'Laplace correction showing that acoustic compressions and rarefactions in a gas occur adiabatically (B_adiabatic = γ_g * p), replacing Newton isothermal assumption.',
    variables: [
      { symbol: 'v_w', meaning: 'Sound speed in gas', unit: 'm/s' },
      { symbol: '\\gamma_g', meaning: 'Adiabatic index (Cp/Cv)', unit: '\\text{dimensionless}' },
      { symbol: 'p', meaning: 'Equilibrium gas pressure', unit: 'Pa' },
      { symbol: '\\rho', meaning: 'Equilibrium gas density', unit: 'kg/m^3' }
    ],
    validity: [
      'Ideal gas model.',
      'Acoustic frequencies where thermal conduction between compressions and rarefactions is negligible (true for all audible sound).'
    ],
    whenToUse: 'Use when gas pressure and density are given.',
    examInsight: 'Newton assumed isothermal sound propagation (v = √(p/ρ)), yielding ~280 m/s for air (~15% too low). Laplace corrected this by recognizing that rapid compressions are ADIABATIC (B_s = γp), yielding ~332 m/s.',
    relatedIds: ['wave-speed-sound-temp'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-speed-sound-temp',
    name: 'Sound Speed Temperature Dependency in Ideal Gas',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Sound Waves',
    type: 'core',
    latex: 'v_w = \\sqrt{\\frac{\\gamma_g R T}{M_{\\text{mol}}}}',
    description: 'Expresses ideal-gas sound speed directly in terms of absolute temperature T (Kelvin) and molar mass M_mol.',
    variables: [
      { symbol: 'v_w', meaning: 'Sound speed', unit: 'm/s' },
      { symbol: '\\gamma_g', meaning: 'Heat capacity ratio', unit: '\\text{dimensionless}' },
      { symbol: 'R', meaning: 'Universal gas constant (8.314 J/mol·K)', unit: 'J/(mol\\cdot K)' },
      { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
      { symbol: 'M_{\\text{mol}}', meaning: 'Molar mass of gas', unit: 'kg/mol' }
    ],
    validity: [
      'Ideal gas behavior.',
      'T MUST be in Kelvin (never Celsius!).',
      'M_mol must be in kg/mol (e.g., 0.0289 kg/mol for air).'
    ],
    whenToUse: 'Primary formula for calculating sound speed in air, helium, or other gases at various temperatures.',
    examInsight: 'Sound speed is independent of gas pressure at constant temperature! If pressure p doubles at constant T, density ρ also doubles, leaving p/ρ and therefore v_w completely unchanged.',
    relatedIds: ['wave-speed-sound-ideal-gas', 'wave-speed-sound-temp-ratio'],
    dimensions: 'LT^{-1}',
    isHighYield: true
  },
  {
    id: 'wave-speed-sound-temp-ratio',
    name: 'Sound Speed Ratio at Different Temperatures',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Sound Waves',
    type: 'equation',
    latex: '\\frac{v_2}{v_1} = \\sqrt{\\frac{T_2}{T_1}}',
    description: 'Direct ratio connecting sound speeds at two different absolute temperatures in the same gas.',
    variables: [
      { symbol: 'v_1, v_2', meaning: 'Sound speeds at temperatures T1 and T2', unit: 'm/s' },
      { symbol: 'T_1, T_2', meaning: 'Absolute temperatures', unit: 'K' }
    ],
    validity: ['Same gas, temperatures expressed strictly in Kelvin.'],
    whenToUse: 'Use to find the temperature at which sound speed doubles or increases by a specific percentage.',
    examInsight: 'To double the speed of sound in air, absolute temperature must be quadrupled (T2 = 4 T1 in Kelvin).',
    relatedIds: ['wave-speed-sound-temp'],
    dimensions: '\\text{dimensionless}'
  },
  {
    id: 'wave-speed-sound-linear-temp',
    name: 'Linear Temperature Approximation for Sound Speed in Air',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Sound Waves',
    type: 'equation',
    latex: 'v_w(t_C) \\approx v_0 + 0.61 t_C = 331.3 + 0.61 t_C',
    description: 'First-order Taylor approximation for the speed of sound in air near 0 °C as a function of Celsius temperature t_C.',
    variables: [
      { symbol: 'v_w', meaning: 'Speed of sound at temperature t_C', unit: 'm/s' },
      { symbol: 'v_0', meaning: 'Speed of sound at 0 °C (331.3 m/s)', unit: 'm/s' },
      { symbol: 't_C', meaning: 'Temperature in Celsius', unit: '^\\circ C' }
    ],
    validity: ['Valid for moderate temperatures near room temperature (-20 °C to +40 °C).'],
    whenToUse: 'Use for quick mental math or small temperature variation questions.',
    examInsight: 'Sound speed in air increases by approximately 0.61 m/s for every 1 °C rise in temperature.',
    relatedIds: ['wave-speed-sound-temp'],
    dimensions: 'LT^{-1}'
  },
  {
    id: 'wave-speed-solid-rod',
    name: 'Longitudinal Wave Speed in a Thin Elastic Rod',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Solid Waves',
    type: 'equation',
    latex: 'v_w = \\sqrt{\\frac{Y}{\\rho}}',
    description: 'Calculates the propagation speed of long-wavelength longitudinal compressional waves in a slender solid rod where lateral expansion is unrestricted.',
    variables: [
      { symbol: 'v_w', meaning: 'Longitudinal wave speed', unit: 'm/s' },
      { symbol: 'Y', meaning: "Young's modulus of elasticity", unit: 'Pa' },
      { symbol: '\\rho', meaning: 'Volumetric mass density', unit: 'kg/m^3' }
    ],
    validity: [
      'Slender rod where lateral sides are free to expand (stress is purely 1D uniaxial).',
      'Wavelength much larger than the diameter of the rod.'
    ],
    whenToUse: 'Use for longitudinal sound pulses traveling along metal rods or wires.',
    examInsight: 'In an infinite 3D solid, the bulk longitudinal speed is √( (B + 4G/3)/ρ ), which is higher than the slender rod value √(Y/ρ) because lateral strain is constrained.',
    relatedIds: ['wave-speed-sound-fluid'],
    dimensions: 'LT^{-1}'
  },
  {
    id: 'wave-boundary-transmission-rule',
    name: 'Frequency Invariance Across Media Boundary',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Boundary Physics',
    type: 'rule',
    latex: 'f_1 = f_2 = f_{\\text{source}}, \\qquad \\frac{\\lambda_2}{\\lambda_1} = \\frac{v_2}{v_1}',
    description: 'When a wave crosses the interface between two different media, its frequency remains strictly unchanged because boundary oscillations are driven continuously by the incident wave.',
    variables: [
      { symbol: 'f_1, f_2', meaning: 'Frequencies in media 1 and 2', unit: 'Hz' },
      { symbol: '\\lambda_1, \\lambda_2', meaning: 'Wavelengths in media 1 and 2', unit: 'm' },
      { symbol: 'v_1, v_2', meaning: 'Wave speeds in media 1 and 2', unit: 'm/s' }
    ],
    validity: ['Linear media, stationary interface, no nonlinear frequency conversion.'],
    whenToUse: 'Use whenever a sound wave enters water from air, or a string wave crosses into a heavier string.',
    examInsight: 'Frequency is determined by the source and NEVER changes upon refraction or reflection. Wavelength changes in direct proportion to wave speed: λ ∝ v.',
    relatedIds: ['wave-speed-fundamental'],
    dimensions: '\\text{dimensionless}',
    isHighYield: true
  },
  {
    id: 'wave-average-power-string',
    name: 'Average Power Transmitted by a String Wave',
    module: 'Speed of a Travelling Wave',
    moduleId: 3,
    category: 'Wave Energy',
    type: 'equation',
    latex: 'P_{\\text{avg}} = \\frac{1}{2}\\mu A^2 \\omega^2 v_w = 2\\pi^2 \\mu v_w f^2 A^2',
    description: 'Calculates the time-averaged rate of energy transfer (power) transported by a sinusoidal wave along a stretched string.',
    variables: [
      { symbol: 'P_{\\text{avg}}', meaning: 'Average transmitted power', unit: 'W' },
      { symbol: '\\mu', meaning: 'Linear mass density', unit: 'kg/m' },
      { symbol: 'A', meaning: 'Amplitude', unit: 'm' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' },
      { symbol: 'v_w', meaning: 'Wave speed', unit: 'm/s' }
    ],
    validity: ['Sinusoidal wave on an ideal flexible string under constant tension.'],
    whenToUse: 'Use to evaluate wave power and energy transport.',
    examInsight: 'Transmitted power is proportional to the square of amplitude (P ∝ A²) AND the square of frequency (P ∝ f²).',
    relatedIds: ['wave-speed-string'],
    dimensions: 'ML^2 T^{-3}'
  },

  // ── MODULE 04: Principle of Superposition of Waves ──────────────────────────
  {
    id: 'super-principle-definition',
    name: 'Principle of Superposition (Linear Summation)',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Superposition',
    type: 'core',
    latex: 'y_{\\text{net}}(x,t) = \\sum_{i=1}^N y_i(x,t) = y_1(x,t) + y_2(x,t)',
    description: 'When two or more waves overlap in a linear medium, the resultant displacement at any point and time is the algebraic sum of the individual displacements.',
    variables: [
      { symbol: 'y_{\\text{net}}', meaning: 'Resultant displacement', unit: 'm' },
      { symbol: 'y_1, y_2', meaning: 'Displacements of constituent overlapping waves', unit: 'm' }
    ],
    validity: [
      'Applies strictly to linear media (Hooke law holds, wave equation is linear).',
      'Small displacement amplitudes.'
    ],
    whenToUse: 'Starting principle for all wave interference, standing wave, and beat derivations.',
    examInsight: 'Displacements add with their signs (algebraic sum), NOT magnitudes. Peak cancels trough if amplitudes are equal.',
    relatedIds: ['super-resultant-amplitude-general'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'super-resultant-amplitude-general',
    name: 'Resultant Amplitude of Two Harmonic Waves',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Interference',
    type: 'core',
    latex: 'A_R = \\sqrt{A_1^2 + A_2^2 + 2A_1A_2\\cos\\delta}',
    description: 'Calculates the resultant amplitude resulting from the superposition of two harmonic waves having identical frequencies and wave numbers with a constant phase difference δ.',
    variables: [
      { symbol: 'A_R', meaning: 'Resultant wave amplitude', unit: 'm' },
      { symbol: 'A_1, A_2', meaning: 'Amplitudes of constituent waves', unit: 'm' },
      { symbol: '\\delta', meaning: 'Constant phase difference between the waves', unit: 'rad' }
    ],
    validity: [
      'Identical frequency f1 = f2 and wave number k1 = k2.',
      'Constant phase difference δ (coherent sources).'
    ],
    whenToUse: 'Primary formula for two-wave interference amplitude.',
    examInsight: 'Identical in mathematical form to vector addition A_R = √(A1² + A2² + 2A1A2 cos δ), where δ acts as the angle between the two phasors.',
    relatedIds: ['super-equal-amplitude', 'super-constructive-condition', 'super-destructive-condition'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'super-equal-amplitude',
    name: 'Resultant Amplitude for Equal Constituent Waves',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Interference',
    type: 'core',
    latex: 'A_R = 2A\\left|\\cos\\left(\\frac{\\delta}{2}\\right)\\right|',
    description: 'Specialized formula when both overlapping waves have the same amplitude A1 = A2 = A.',
    variables: [
      { symbol: 'A_R', meaning: 'Resultant amplitude', unit: 'm' },
      { symbol: 'A', meaning: 'Common amplitude of each wave', unit: 'm' },
      { symbol: '\\delta', meaning: 'Phase difference', unit: 'rad' }
    ],
    validity: ['A1 = A2 = A, identical frequencies.'],
    whenToUse: 'Use whenever two identical-amplitude sources interfere.',
    examInsight: 'The absolute value is mandatory because amplitude is by definition a NON-NEGATIVE physical quantity (A_R ≥ 0).',
    relatedIds: ['super-resultant-amplitude-general'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'super-equal-wave-form',
    name: 'Resultant Wave Profile for Equal Amplitudes',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Interference',
    type: 'equation',
    latex: 'y_R(x,t) = 2A\\cos\\left(\\frac{\\delta}{2}\\right)\\sin\\left(kx - \\omega t + \\frac{\\delta}{2}\\right)',
    description: 'The complete resultant wave function when two equal-amplitude waves differing by phase δ interfere; it remains a travelling wave of amplitude 2A|cos(δ/2)| with a phase offset δ/2.',
    variables: [
      { symbol: 'y_R', meaning: 'Resultant displacement', unit: 'm' },
      { symbol: 'A', meaning: 'Component amplitude', unit: 'm' },
      { symbol: '\\delta', meaning: 'Phase difference', unit: 'rad' }
    ],
    validity: ['Coherent same-frequency waves travelling in the same direction.'],
    whenToUse: 'Use to obtain the full equation of the combined travelling wave.',
    examInsight: 'The resultant wave has the EXACT same frequency ω and wavelength k as the original waves; only the amplitude and initial phase are altered.',
    relatedIds: ['super-equal-amplitude'],
    dimensions: 'L'
  },
  {
    id: 'super-constructive-condition',
    name: 'Condition for Constructive Interference',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Interference',
    type: 'core',
    latex: '\\delta = 2n\\pi, \\quad \\Delta r = n\\lambda \\quad \\implies \\quad A_{\\max} = A_1 + A_2',
    description: 'Constructive interference occurs when waves arrive in phase (phase difference is an even multiple of π, or path difference is an integer multiple of λ), producing maximum possible resultant amplitude.',
    variables: [
      { symbol: '\\delta', meaning: 'Phase difference', unit: 'rad' },
      { symbol: '\\Delta r', meaning: 'Path difference', unit: 'm' },
      { symbol: 'n', meaning: 'Integer (0, ±1, ±2, ...)', unit: '\\text{dimensionless}' },
      { symbol: 'A_{\\max}', meaning: 'Maximum resultant amplitude', unit: 'm' }
    ],
    validity: ['Coherent waves with zero initial source phase offset.'],
    whenToUse: 'Use to locate interference maxima and antinodes.',
    examInsight: 'For equal amplitudes (A1 = A2 = A), constructive interference gives A_max = 2A, and intensity increases fourfold: I_max = 4 I_0.',
    relatedIds: ['super-destructive-condition', 'super-intensity-interference'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'super-destructive-condition',
    name: 'Condition for Destructive Interference',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Interference',
    type: 'core',
    latex: '\\delta = (2n+1)\\pi, \\quad \\Delta r = \\left(n + \\frac{1}{2}\\right)\\lambda \\quad \\implies \\quad A_{\\min} = |A_1 - A_2|',
    description: 'Destructive interference occurs when waves arrive in opposite phase (phase difference is an odd multiple of π, or path difference is an odd multiple of half-wavelengths), producing minimum resultant amplitude.',
    variables: [
      { symbol: '\\delta', meaning: 'Phase difference', unit: 'rad' },
      { symbol: '\\Delta r', meaning: 'Path difference', unit: 'm' },
      { symbol: 'n', meaning: 'Integer (0, 1, 2, ...)', unit: '\\text{dimensionless}' },
      { symbol: 'A_{\\min}', meaning: 'Minimum resultant amplitude', unit: 'm' }
    ],
    validity: ['Coherent same-frequency waves.'],
    whenToUse: 'Use to locate nodes, silence points in acoustics, and interference minima.',
    examInsight: 'Complete cancellation (zero displacement) requires BOTH conditions: phase difference must be an odd multiple of π AND amplitudes must be strictly equal (A1 = A2). If A1 ≠ A2, minimum amplitude is |A1 - A2| > 0.',
    relatedIds: ['super-constructive-condition', 'super-complete-cancellation'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'super-complete-cancellation',
    name: 'Complete Destructive Cancellation',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Interference',
    type: 'rule',
    latex: 'A_R = 0 \\quad \\iff \\quad A_1 = A_2 \\quad \\text{and} \\quad \\delta = (2n+1)\\pi',
    description: 'Total destructive cancellation where resultant displacement is identically zero at all times.',
    variables: [
      { symbol: 'A_R', meaning: 'Resultant amplitude', unit: 'm' }
    ],
    validity: ['Exact amplitude equality and exact half-cycle phase shift.'],
    whenToUse: 'Use in noise cancellation and zero-intensity node analysis.',
    examInsight: 'If amplitudes differ even slightly (e.g., 5 mm and 4 mm), the waves cannot completely cancel; residual amplitude will be 1 mm.',
    relatedIds: ['super-destructive-condition'],
    dimensions: 'L'
  },
  {
    id: 'super-intensity-interference',
    name: 'Resultant Intensity of Coherent Waves',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Interference',
    type: 'core',
    latex: 'I_R = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta',
    description: 'Calculates the resultant intensity of two interfering waves, where 2√(I1 I2) cos δ is the interference cross-term.',
    variables: [
      { symbol: 'I_R', meaning: 'Resultant intensity', unit: 'W/m^2' },
      { symbol: 'I_1, I_2', meaning: 'Intensities of individual waves', unit: 'W/m^2' },
      { symbol: '\\delta', meaning: 'Phase difference', unit: 'rad' }
    ],
    validity: [
      'Coherent waves in the same linear medium.',
      'Intensity is proportional to square of amplitude (I ∝ A²).'
    ],
    whenToUse: 'Primary formula for calculating acoustic or wave intensity distribution.',
    examInsight: 'Energy is NOT destroyed during destructive interference; it is simply redistributed from minima to maxima across space. Spatial average of I_R equals I1 + I2.',
    relatedIds: ['super-intensity-equal'],
    dimensions: 'MT^{-3}',
    isHighYield: true
  },
  {
    id: 'super-intensity-equal',
    name: 'Resultant Intensity for Equal Component Waves',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Interference',
    type: 'core',
    latex: 'I_R = 4I_0\\cos^2\\left(\\frac{\\delta}{2}\\right), \\qquad I_{\\max} = 4I_0, \\quad I_{\\min} = 0',
    description: 'Resultant intensity when two coherent waves have identical individual intensity I0.',
    variables: [
      { symbol: 'I_R', meaning: 'Resultant intensity', unit: 'W/m^2' },
      { symbol: 'I_0', meaning: 'Intensity of a single constituent wave', unit: 'W/m^2' },
      { symbol: '\\delta', meaning: 'Phase difference', unit: 'rad' }
    ],
    validity: ['I1 = I2 = I0.'],
    whenToUse: 'Standard problem formula when identical coherent sources interfere.',
    examInsight: 'Notice the factor of 4: constructive interference gives 4I_0, NOT 2I_0, because amplitudes add (2A), and intensity scales quadratically with amplitude.',
    relatedIds: ['super-intensity-interference'],
    dimensions: 'MT^{-3}',
    isHighYield: true
  },
  {
    id: 'super-standing-wave-equation',
    name: 'Ideal Standing Wave Equation (Counter-Propagating Waves)',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Standing Waves',
    type: 'core',
    latex: 'y_R(x,t) = y_1 + y_2 = 2A\\sin(kx)\\cos(\\omega t)',
    description: 'Formed by the linear superposition of two identical sinusoidal waves travelling in opposite directions: y1 = A sin(kx - ωt) and y2 = A sin(kx + ωt).',
    variables: [
      { symbol: 'y_R', meaning: 'Standing wave displacement', unit: 'm' },
      { symbol: 'A', meaning: 'Amplitude of each travelling wave', unit: 'm' },
      { symbol: 'k', meaning: 'Wave number', unit: 'rad/m' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: 'rad/s' }
    ],
    validity: [
      'Identical amplitude A, frequency ω, and wavelength λ.',
      'Opposite propagation directions.'
    ],
    whenToUse: 'Primary mathematical description for standing waves on strings and in organ pipes.',
    examInsight: 'In a standing wave, space and time are COMPLETELY SEPARATED: y(x,t) = [2A sin(kx)] * [cos(ωt)]. This is not a function of (x ± vt); hence it does NOT propagate!',
    relatedIds: ['super-standing-envelope', 'super-standing-nodes'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'super-standing-envelope',
    name: 'Standing Wave Position-Dependent Amplitude Envelope',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Standing Waves',
    type: 'core',
    latex: 'A_{\\text{local}}(x) = 2A|\\sin(kx)| = 2A\\left|\\sin\\left(\\frac{2\\pi x}{\\lambda}\\right)\\right|',
    description: 'The local amplitude of particle oscillation varies periodically with position x along the medium, ranging from zero at nodes to 2A at antinodes.',
    variables: [
      { symbol: 'A_{\\text{local}}(x)', meaning: 'Position-dependent amplitude', unit: 'm' },
      { symbol: 'A', meaning: 'Constituent wave amplitude', unit: 'm' },
      { symbol: 'k', meaning: 'Wave number', unit: 'rad/m' },
      { symbol: 'x', meaning: 'Position coordinate', unit: 'm' }
    ],
    validity: ['Ideal standing wave with node at x = 0.'],
    whenToUse: 'Use to find the vibration amplitude of a specific point on a standing wave.',
    examInsight: 'Unlike a travelling wave where all particles vibrate with the same amplitude A, particles in a standing wave have different amplitudes depending on their location x.',
    relatedIds: ['super-standing-wave-equation', 'super-standing-nodes'],
    dimensions: 'L'
  },
  {
    id: 'super-standing-nodes',
    name: 'Positions of Standing Wave Nodes',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Standing Waves',
    type: 'core',
    latex: 'x_n = n\\frac{\\lambda}{2} = 0, \\; \\frac{\\lambda}{2}, \\; \\lambda, \\; \\frac{3\\lambda}{2}, \\; \\dots \\quad (n \\in \\mathbb{Z}_{\\ge 0})',
    description: 'Nodes are fixed points along the medium where the local amplitude is permanently zero; medium particles at nodes remain completely at rest.',
    variables: [
      { symbol: 'x_n', meaning: 'Position of n-th node from origin', unit: 'm' },
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' },
      { symbol: 'n', meaning: 'Node index (0, 1, 2, ...)', unit: '\\text{dimensionless}' }
    ],
    validity: ['Standing wave with fixed boundary at x = 0.'],
    whenToUse: 'Use to calculate node positions on strings and air columns.',
    examInsight: 'Distance between two consecutive nodes is ALWAYS λ/2. Distance between a node and adjacent antinode is λ/4.',
    relatedIds: ['super-standing-antinodes', 'super-node-spacing'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'super-standing-antinodes',
    name: 'Positions of Standing Wave Antinodes',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Standing Waves',
    type: 'core',
    latex: 'x_a = (2n+1)\\frac{\\lambda}{4} = \\frac{\\lambda}{4}, \\; \\frac{3\\lambda}{4}, \\; \\frac{5\\lambda}{4}, \\; \\dots',
    description: 'Antinodes are points along the medium where the oscillation amplitude achieves its maximum possible value of 2A.',
    variables: [
      { symbol: 'x_a', meaning: 'Position of antinodes', unit: 'm' },
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' },
      { symbol: 'n', meaning: 'Index (0, 1, 2, ...)', unit: '\\text{dimensionless}' }
    ],
    validity: ['Standing wave with node at x = 0.'],
    whenToUse: 'Use to locate maximum vibration positions on standing waves.',
    examInsight: 'At antinodes, displacement oscillates between +2A and -2A. At nodes, displacement is permanently 0.',
    relatedIds: ['super-standing-nodes'],
    dimensions: 'L'
  },
  {
    id: 'super-node-spacing',
    name: 'Node and Antinode Separation Intervals',
    module: 'Principle of Superposition of Waves',
    moduleId: 4,
    category: 'Standing Waves',
    type: 'rule',
    latex: '\\Delta x_{\\text{node-node}} = \\frac{\\lambda}{2}, \\quad \\Delta x_{\\text{antinode-antinode}} = \\frac{\\lambda}{2}, \\quad \\Delta x_{\\text{node-antinode}} = \\frac{\\lambda}{4}',
    description: 'Fundamental geometric spacing rules governing any standing wave: adjacent nodes are separated by λ/2, adjacent antinodes by λ/2, and adjacent node-to-antinode by λ/4.',
    variables: [
      { symbol: '\\lambda', meaning: 'Wavelength', unit: 'm' }
    ],
    validity: ['Universal for all 1D standing waves.'],
    whenToUse: 'Extremely high-yield in IISER IAT! Use for quick geometric calculations of wavelength from node positions.',
    examInsight: 'If consecutive nodes are 20 cm apart, the wavelength is λ = 2 * 20 cm = 40 cm.',
    relatedIds: ['super-standing-nodes', 'super-standing-antinodes'],
    dimensions: 'L',
    isHighYield: true
  },

  // ── MODULE 05: Reflection of Waves ─────────────────────────────────────────
  {
    id: 'refl-fixed-end-rule',
    name: 'Reflection at a Rigid / Fixed Boundary (Phase Reversal)',
    module: 'Reflection of Waves',
    moduleId: 5,
    category: 'Boundary Reflection',
    type: 'core',
    latex: '\\Delta\\phi = \\pi \\text{ rad} = 180^\\circ, \\qquad y_r(L,t) = -y_i(L,t)',
    description: 'When a transverse wave pulse or harmonic wave reflects from a rigid, immovable boundary (fixed end), the reflected displacement is inverted, corresponding to an abrupt phase reversal of π radians.',
    variables: [
      { symbol: '\\Delta\\phi', meaning: 'Phase shift upon reflection', unit: 'rad' },
      { symbol: 'y_r', meaning: 'Reflected wave displacement', unit: 'm' },
      { symbol: 'y_i', meaning: 'Incident wave displacement', unit: 'm' }
    ],
    validity: [
      'Rigid immovable boundary where net displacement must be identically zero.',
      'Linear medium.'
    ],
    whenToUse: 'Use whenever a wave pulse reflects from a wall, tied string end, or clamped boundary.',
    examInsight: 'An upward crest incident on a fixed boundary reflects as a DOWNWARD TROUGH. The rigid boundary exerts an equal and opposite reaction force (Newton third law), inverting the pulse.',
    relatedIds: ['refl-free-end-rule', 'refl-fixed-boundary-condition'],
    dimensions: '\\text{dimensionless}',
    isHighYield: true
  },
  {
    id: 'refl-fixed-boundary-condition',
    name: 'Fixed-End Boundary Constraint',
    module: 'Reflection of Waves',
    moduleId: 5,
    category: 'Boundary Conditions',
    type: 'core',
    latex: 'y_{\\text{net}}(L,t) = y_i(L,t) + y_r(L,t) = 0 \\quad \\forall t',
    description: 'Because the string is rigidly clamped at x = L, the net displacement at that boundary must vanish at all times, forcing the boundary to act as a displacement node.',
    variables: [
      { symbol: 'y_{\\text{net}}', meaning: 'Total displacement at boundary', unit: 'm' },
      { symbol: 'L', meaning: 'Location of fixed boundary', unit: 'm' }
    ],
    validity: ['Rigid boundary constraint.'],
    whenToUse: 'Boundary condition for deriving standing-wave frequencies of strings clamped at both ends.',
    examInsight: 'A fixed boundary is ALWAYS a displacement node in standing wave patterns.',
    relatedIds: ['refl-fixed-end-rule'],
    dimensions: 'L'
  },
  {
    id: 'refl-free-end-rule',
    name: 'Reflection at a Free / Open Boundary (No Phase Change)',
    module: 'Reflection of Waves',
    moduleId: 5,
    category: 'Boundary Reflection',
    type: 'core',
    latex: '\\Delta\\phi = 0, \\qquad y_r(L,t) = +y_i(L,t)',
    description: 'When a wave reflects from a completely free boundary (e.g., ring sliding frictionlessly on a rod), the reflected displacement pulse is NOT inverted; the phase change upon reflection is zero.',
    variables: [
      { symbol: '\\Delta\\phi', meaning: 'Phase shift upon reflection', unit: 'rad' },
      { symbol: 'y_r', meaning: 'Reflected displacement', unit: 'm' },
      { symbol: 'y_i', meaning: 'Incident displacement', unit: 'm' }
    ],
    validity: [
      'Massless, frictionless free boundary.',
      'Transverse restoring force at boundary vanishes.'
    ],
    whenToUse: 'Use for reflection at open string ends, massless rings, or acoustic open ends.',
    examInsight: 'An upward crest incident on a free boundary reflects as an UPWARD CREST (no inversion). The boundary displacement momentarily reaches twice the incident amplitude (2A).',
    relatedIds: ['refl-fixed-end-rule', 'refl-free-boundary-condition'],
    dimensions: '\\text{dimensionless}',
    isHighYield: true
  },
  {
    id: 'refl-free-boundary-condition',
    name: 'Free-End Zero-Slope Boundary Condition',
    module: 'Reflection of Waves',
    moduleId: 5,
    category: 'Boundary Conditions',
    type: 'theorem',
    latex: '\\left.\\frac{\\partial y}{\\partial x}\\right|_{x=L} = 0 \\quad \\implies \\quad y_{\\text{boundary}} = 2y_i',
    description: 'Because there is no transverse restraining force at a free end, the transverse tension component must vanish, requiring the spatial slope ∂y/∂x to be identically zero, forming a displacement antinode.',
    variables: [
      { symbol: '\\frac{\\partial y}{\\partial x}', meaning: 'Transverse wave slope at boundary', unit: '\\text{dimensionless}' }
    ],
    validity: ['Ideal frictionless free boundary.'],
    whenToUse: 'Use to establish the boundary condition for open-ended systems.',
    examInsight: 'A free boundary is ALWAYS a displacement antinode in standing wave patterns.',
    relatedIds: ['refl-free-end-rule'],
    dimensions: '\\text{dimensionless}'
  },
  {
    id: 'refl-harmonic-fixed-eq',
    name: 'Reflected Wave Equation for Fixed Boundary at x = 0',
    module: 'Reflection of Waves',
    moduleId: 5,
    category: 'Boundary Reflection',
    type: 'equation',
    latex: 'y_i = A\\sin(kx - \\omega t) \\quad \\implies \\quad y_r = -A\\sin(-kx - \\omega t) = A\\sin(kx + \\omega t)',
    description: 'Shows that reflection from a fixed boundary at x = 0 reverses the direction of propagation (kx → -kx) and inverts displacement (-A), yielding a left-moving wave.',
    variables: [
      { symbol: 'y_i', meaning: 'Incident right-moving wave', unit: 'm' },
      { symbol: 'y_r', meaning: 'Reflected left-moving wave', unit: 'm' }
    ],
    validity: ['Rigid boundary positioned at coordinate origin x = 0.'],
    whenToUse: 'Use to set up the counter-propagating waves that generate standing waves.',
    examInsight: 'Notice that -A sin(-kx - ωt) = +A sin(kx + ωt). The sum y_i + y_r = A sin(kx - ωt) + A sin(kx + ωt) = 2A sin(kx) cos(ωt) naturally has a node at x = 0!',
    relatedIds: ['refl-fixed-end-rule', 'super-standing-wave-equation'],
    dimensions: 'L'
  },
  {
    id: 'refl-invariance-rules',
    name: 'Invariants during Reflection at a Stationary Boundary',
    module: 'Reflection of Waves',
    moduleId: 5,
    category: 'Boundary Reflection',
    type: 'rule',
    latex: 'f_r = f_i, \\qquad v_r = v_i, \\qquad \\lambda_r = \\lambda_i, \\qquad \\vec{v}_r = -\\vec{v}_i',
    description: 'During reflection at a stationary boundary within the same medium, the frequency, wave speed magnitude, and wavelength remain perfectly invariant; only the propagation direction vector reverses.',
    variables: [
      { symbol: 'f_r, f_i', meaning: 'Reflected and incident frequencies', unit: 'Hz' },
      { symbol: 'v_r, v_i', meaning: 'Reflected and incident speeds', unit: 'm/s' },
      { symbol: '\\lambda_r, \\lambda_i', meaning: 'Reflected and incident wavelengths', unit: 'm' }
    ],
    validity: ['Stationary boundary, identical medium properties before and after reflection.'],
    whenToUse: 'Use to verify wave properties after reflection.',
    examInsight: 'Neither frequency nor wavelength nor speed changes upon reflection from a stationary wall. Only the velocity vector reverses direction (v → -v).',
    relatedIds: ['refl-fixed-end-rule', 'refl-free-end-rule'],
    dimensions: '\\text{dimensionless}',
    isHighYield: true
  },
  {
    id: 'refl-sound-pipe-ends',
    name: 'Acoustic Sound Reflection at Pipe Boundaries',
    module: 'Reflection of Waves',
    moduleId: 5,
    category: 'Acoustic Boundaries',
    type: 'rule',
    latex: '\\text{Closed End: Displacement Node} \\iff \\text{Pressure Antinode}; \\quad \\text{Open End: Displacement Antinode} \\iff \\text{Pressure Node}',
    description: 'Acoustic boundary conditions: rigid closed pipe ends prevent air particle motion (displacement node) but allow pressure to build up (pressure antinode). Open pipe ends connect to atmospheric pressure (pressure node) allowing free particle motion (displacement antinode).',
    variables: [
      { symbol: '\\xi', meaning: 'Longitudinal particle displacement', unit: 'm' },
      { symbol: '\\Delta p', meaning: 'Acoustic gauge pressure variation', unit: 'Pa' }
    ],
    validity: ['Acoustic air columns, small pipe radius compared to wavelength.'],
    whenToUse: 'Essential for organ pipe and resonance tube calculations in IISER IAT.',
    examInsight: 'Do not confuse displacement nodes with pressure nodes! A closed pipe end is a DISPLACEMENT NODE, but a PRESSURE ANTINODE.',
    relatedIds: ['refl-fixed-boundary-condition', 'refl-free-boundary-condition'],
    isHighYield: true
  },
  {
    id: 'refl-medium-interface-density',
    name: 'Reflection at Boundary Between Two Different Strings',
    module: 'Reflection of Waves',
    moduleId: 5,
    category: 'Interface Waves',
    type: 'theorem',
    latex: 'A_r = \\left(\\frac{v_2 - v_1}{v_1 + v_2}\\right) A_i, \\qquad A_t = \\left(\\frac{2v_2}{v_1 + v_2}\\right) A_i',
    description: 'Calculates the reflected amplitude A_r and transmitted amplitude A_t when a transverse wave travels from string 1 (speed v1) to string 2 (speed v2).',
    variables: [
      { symbol: 'A_r', meaning: 'Reflected wave amplitude', unit: 'm' },
      { symbol: 'A_t', meaning: 'Transmitted wave amplitude', unit: 'm' },
      { symbol: 'A_i', meaning: 'Incident wave amplitude', unit: 'm' },
      { symbol: 'v_1, v_2', meaning: 'Wave speeds in strings 1 and 2', unit: 'm/s' }
    ],
    validity: ['Continuous string knot connecting two uniform strings of different linear densities μ1 and μ2.'],
    whenToUse: 'Use when a wave travels from a rarer to a denser medium or vice versa.',
    examInsight: 'If string 2 is DENSER (μ2 > μ1 → v2 < v1), then A_r is NEGATIVE, meaning the reflected pulse is INVERTED (acts like a fixed end). If string 2 is LIGHTER (v2 > v1), A_r is POSITIVE (no inversion, acts like a free end). Transmitted wave is NEVER inverted!',
    relatedIds: ['refl-fixed-end-rule', 'refl-free-end-rule'],
    dimensions: 'L',
    isHighYield: true
  },

  // ── MODULE 06: Beats ───────────────────────────────────────────────────────
  {
    id: 'beats-frequency-def',
    name: 'Beat Frequency Formula',
    module: 'Beats',
    moduleId: 6,
    category: 'Beats Dynamics',
    type: 'core',
    latex: 'f_b = |f_1 - f_2|',
    description: 'The beat frequency f_b is the number of periodic intensity (loudness) maxima heard per second resulting from the superposition of two waves of slightly different frequencies f1 and f2.',
    variables: [
      { symbol: 'f_b', meaning: 'Beat frequency', unit: 'Hz \\text{ or } s^{-1}' },
      { symbol: 'f_1, f_2', meaning: 'Frequencies of the two interfering sources', unit: 'Hz' }
    ],
    validity: [
      'f1 and f2 must be close: |f1 - f2| << (f1 + f2)/2.',
      'For human hearing, beats are distinctly audible when f_b ≤ 10 to 12 Hz.'
    ],
    whenToUse: 'Primary formula for all beat problems, acoustic tuning, and tuning fork loading/filing.',
    examInsight: 'Beat frequency is the ABSOLUTE DIFFERENCE |f1 - f2|, NEVER the average (f1 + f2)/2. Average frequency is the carrier frequency.',
    relatedIds: ['beats-period-def', 'beats-carrier-freq'],
    dimensions: 'T^{-1}',
    isHighYield: true
  },
  {
    id: 'beats-period-def',
    name: 'Beat Period Formula',
    module: 'Beats',
    moduleId: 6,
    category: 'Beats Dynamics',
    type: 'core',
    latex: 'T_b = \\frac{1}{f_b} = \\frac{1}{|f_1 - f_2|}',
    description: 'The time interval between two successive maximum loudness peaks (or two successive sound minima).',
    variables: [
      { symbol: 'T_b', meaning: 'Beat period', unit: 's' },
      { symbol: 'f_b', meaning: 'Beat frequency', unit: 'Hz' },
      { symbol: 'f_1, f_2', meaning: 'Source frequencies', unit: 'Hz' }
    ],
    validity: ['f1 ≠ f2 (for f1 = f2, there are no beats, T_b is undefined).'],
    whenToUse: 'Use to find the time duration between successive waxing or waning of sound.',
    examInsight: 'If f1 = 256 Hz and f2 = 260 Hz, f_b = 4 Hz and the beat period is T_b = 1/4 = 0.25 s. Max loudness occurs every 0.25 s.',
    relatedIds: ['beats-frequency-def'],
    dimensions: 'T',
    isHighYield: true
  },
  {
    id: 'beats-resultant-wave-eq',
    name: 'Resultant Wave Profile for Beats (Equal Amplitudes)',
    module: 'Beats',
    moduleId: 6,
    category: 'Beats Dynamics',
    type: 'core',
    latex: 'y_R(t) = 2A\\cos\\left[\\pi(f_1 - f_2)t\\right]\\sin\\left[\\pi(f_1 + f_2)t\\right]',
    description: 'Superposition of two harmonic waves y1 = A sin(2π f1 t) and y2 = A sin(2π f2 t) at a fixed point, displaying a rapidly oscillating carrier sine wave modulated by a slow cosine envelope.',
    variables: [
      { symbol: 'y_R(t)', meaning: 'Resultant displacement at observation point', unit: 'm' },
      { symbol: 'A', meaning: 'Constituent wave amplitude', unit: 'm' },
      { symbol: 'f_1, f_2', meaning: 'Frequencies', unit: 'Hz' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    validity: ['Equal amplitudes A1 = A2 = A, fixed observation position x = 0.'],
    whenToUse: 'Use to mathematically prove why the beat frequency is |f1 - f2| rather than (f1 - f2)/2.',
    examInsight: 'The envelope cosine factor is cos[π(f1 - f2)t]. Its angular frequency is π(f1 - f2), which has frequency (f1 - f2)/2. However, because sound loudness depends on INTENSITY (cos²), loudness peaks occur TWICE per envelope cycle, making beat frequency 2 * [(f1 - f2)/2] = |f1 - f2|!',
    relatedIds: ['beats-envelope-eq', 'beats-carrier-freq'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'beats-envelope-eq',
    name: 'Beat Amplitude Envelope',
    module: 'Beats',
    moduleId: 6,
    category: 'Beats Dynamics',
    type: 'core',
    latex: 'A_{\\text{beat}}(t) = 2A\\left|\\cos\\left[\\pi(f_1 - f_2)t\\right]\\right|',
    description: 'The time-dependent amplitude envelope of the combined wave, oscillating slowly between 0 and 2A.',
    variables: [
      { symbol: 'A_{\\text{beat}}(t)', meaning: 'Instantaneous beat amplitude', unit: 'm' },
      { symbol: 'A', meaning: 'Component wave amplitude', unit: 'm' },
      { symbol: 'f_1, f_2', meaning: 'Component frequencies', unit: 'Hz' }
    ],
    validity: ['A1 = A2 = A.'],
    whenToUse: 'Use to graph the outer boundary envelope of the beat waveform.',
    examInsight: 'Amplitude is always non-negative; taking the absolute value creates two peaks per cosine cycle, giving beat frequency |f1 - f2|.',
    relatedIds: ['beats-resultant-wave-eq'],
    dimensions: 'L'
  },
  {
    id: 'beats-carrier-freq',
    name: 'Carrier (Average) Frequency in Beats',
    module: 'Beats',
    moduleId: 6,
    category: 'Beats Dynamics',
    type: 'core',
    latex: 'f_c = \\frac{f_1 + f_2}{2}',
    description: 'The average musical pitch heard during beats; this is the frequency of the rapid carrier wave oscillation inside the envelope.',
    variables: [
      { symbol: 'f_c', meaning: 'Carrier frequency', unit: 'Hz' },
      { symbol: 'f_1, f_2', meaning: 'Constituent frequencies', unit: 'Hz' }
    ],
    validity: ['Equal component amplitudes.'],
    whenToUse: 'Use to determine the musical pitch heard when two slightly out-of-tune notes are struck.',
    examInsight: 'When 440 Hz and 444 Hz are sounded together, the pitch heard is 442 Hz (carrier), and its loudness beats 4 times per second (beat frequency = 4 Hz).',
    relatedIds: ['beats-frequency-def', 'beats-resultant-wave-eq'],
    dimensions: 'T^{-1}',
    isHighYield: true
  },
  {
    id: 'beats-extrema-unequal',
    name: 'Maximum and Minimum Amplitudes for Unequal Waves',
    module: 'Beats',
    moduleId: 6,
    category: 'Beats Dynamics',
    type: 'core',
    latex: 'A_{\\max} = A_1 + A_2, \\qquad A_{\\min} = |A_1 - A_2|',
    description: 'When two waves with unequal amplitudes A1 ≠ A2 produce beats, the maximum amplitude is their sum and the minimum amplitude is their non-zero difference.',
    variables: [
      { symbol: 'A_{\\max}', meaning: 'Maximum beat amplitude (waxing)', unit: 'm' },
      { symbol: 'A_{\\min}', meaning: 'Minimum beat amplitude (waning)', unit: 'm' },
      { symbol: 'A_1, A_2', meaning: 'Amplitudes of the two sources', unit: 'm' }
    ],
    validity: ['Unequal source amplitudes A1 ≠ A2.'],
    whenToUse: 'Use when the sources have different loudness or distances from listener.',
    examInsight: 'Complete silence (A_min = 0) at the minima occurs ONLY if A1 = A2. If A1 ≠ A2, the sound dips in loudness at the minima but never completely silences.',
    relatedIds: ['beats-intensity-ratio'],
    dimensions: 'L',
    isHighYield: true
  },
  {
    id: 'beats-intensity-ratio',
    name: 'Intensity Ratio of Waxing to Waning in Beats',
    module: 'Beats',
    moduleId: 6,
    category: 'Beats Dynamics',
    type: 'equation',
    latex: '\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{A_1 + A_2}{|A_1 - A_2|}\\right)^2',
    description: 'Calculates the ratio of maximum acoustic intensity to minimum acoustic intensity during beat modulation for unequal sources.',
    variables: [
      { symbol: 'I_{\\max}/I_{\\min}', meaning: 'Contrast intensity ratio', unit: '\\text{dimensionless}' },
      { symbol: 'A_1, A_2', meaning: 'Amplitudes of the two sources', unit: 'm' }
    ],
    validity: ['A1 ≠ A2 (for A1 = A2, I_min = 0 and ratio is infinite).'],
    whenToUse: 'Use when problem gives the ratio of maximum to minimum intensity in beats.',
    examInsight: 'If I_max / I_min = 16, then (A1 + A2)/(A1 - A2) = 4 → A1/A2 = 5/3.',
    relatedIds: ['beats-extrema-unequal'],
    dimensions: '\\text{dimensionless}'
  },
  {
    id: 'beats-count-formula',
    name: 'Total Beat Count over Time Interval',
    module: 'Beats',
    moduleId: 6,
    category: 'Beats Dynamics',
    type: 'equation',
    latex: 'N_b = f_b \\Delta t = |f_1 - f_2|\\Delta t',
    description: 'Calculates the total number of audible loudness maxima N_b heard over an elapsed time interval Δt.',
    variables: [
      { symbol: 'N_b', meaning: 'Total number of beats counted', unit: '\\text{dimensionless}' },
      { symbol: 'f_b', meaning: 'Beat frequency', unit: 'Hz' },
      { symbol: '\\Delta t', meaning: 'Elapsed counting time', unit: 's' }
    ],
    validity: ['Constant beat frequency over observation window.'],
    whenToUse: 'Use when given a stopwatch count of beats (e.g., 20 beats heard in 5 seconds).',
    examInsight: 'Frequency difference is simply beat count divided by elapsed time: |f1 - f2| = N_b / Δt.',
    relatedIds: ['beats-frequency-def'],
    dimensions: '\\text{dimensionless}'
  },
  {
    id: 'beats-unknown-freq-ambiguity',
    name: 'Unknown Frequency Disambiguation Formula',
    module: 'Beats',
    moduleId: 6,
    category: 'Tuning Forks',
    type: 'rule',
    latex: 'f_2 = f_1 \\pm f_b',
    description: 'Observing a beat frequency f_b with a standard known frequency f1 leaves two possible mathematical solutions for the unknown frequency f2.',
    variables: [
      { symbol: 'f_2', meaning: 'Unknown source frequency', unit: 'Hz' },
      { symbol: 'f_1', meaning: 'Known standard frequency', unit: 'Hz' },
      { symbol: 'f_b', meaning: 'Measured beat frequency', unit: 'Hz' }
    ],
    validity: ['Beat frequency alone gives a two-fold ambiguity (f1 + fb or f1 - fb).'],
    whenToUse: 'Starting point for all tuning fork physics problems in IISER IAT.',
    examInsight: 'To decide between (+) and (-), an experimental perturbation is required: loading the prong with wax DECREASES frequency, while filing prongs INCREASES frequency.',
    relatedIds: ['beats-tuning-fork-wax-rule', 'beats-tuning-fork-filing-rule'],
    dimensions: 'T^{-1}',
    isHighYield: true
  },
  {
    id: 'beats-tuning-fork-wax-rule',
    name: 'Tuning Fork Wax Loading Rule',
    module: 'Beats',
    moduleId: 6,
    category: 'Tuning Forks',
    type: 'rule',
    latex: '\\text{Prong Loaded with Wax} \\implies m_{\\text{eff}} \\uparrow \\implies f \\downarrow',
    description: 'Attaching wax or adhesive to a tuning fork prong increases its effective vibrating inertia, causing its natural frequency to decrease strictly.',
    variables: [
      { symbol: 'f', meaning: 'Tuning fork frequency', unit: 'Hz' }
    ],
    validity: ['Small wax load on fork prongs.'],
    whenToUse: 'Crucial for solving tuning fork beat modification questions.',
    examInsight: 'If unknown fork B has 4 beats/s with 256 Hz fork A (f_B = 252 or 260 Hz), and loading B with wax REDUCES beat frequency to 2 beats/s, then f_B MUST have been 260 Hz initially (since 260 decreases toward 256).',
    relatedIds: ['beats-unknown-freq-ambiguity', 'beats-tuning-fork-filing-rule'],
    isHighYield: true
  },
  {
    id: 'beats-tuning-fork-filing-rule',
    name: 'Tuning Fork Filing Rule',
    module: 'Beats',
    moduleId: 6,
    category: 'Tuning Forks',
    type: 'rule',
    latex: '\\text{Prong Filed / Scraped} \\implies m_{\\text{eff}} \\downarrow \\implies f \\uparrow',
    description: 'Filing or scraping material from a tuning fork prong decreases its effective mass without altering its stiffness significantly, causing its natural frequency to increase.',
    variables: [
      { symbol: 'f', meaning: 'Tuning fork frequency', unit: 'Hz' }
    ],
    validity: ['Small amount of material removed from prong tips.'],
    whenToUse: 'Use to resolve unknown frequencies when prongs are filed.',
    examInsight: 'Filing ALWAYS increases fork frequency; loading with wax ALWAYS decreases fork frequency.',
    relatedIds: ['beats-tuning-fork-wax-rule'],
    isHighYield: true
  }
];

// ── 7 SPECIALIZED SCIENTIFIC REFERENCE TABLES ───────────────────────────────

export const WAVE_TYPES_TABLE: WaveTypeTableItem[] = [
  {
    waveType: 'Transverse Mechanical Wave',
    particleMotion: 'Perpendicular to wave propagation (u_p ⟂ v_w)',
    propagationDirection: 'Perpendicular to particle displacement',
    structuralFeatures: 'Alternating crests (+A) and troughs (-A)',
    polarizationCapability: 'Can be polarized in any transverse orientation',
    typicalExamples: 'Stretched guitar string, piano wire, seismic S-waves',
    keyExamTrap: 'Cannot propagate through the bulk of ideal fluids/gases because fluids have zero shear modulus.'
  },
  {
    waveType: 'Longitudinal Mechanical Wave',
    particleMotion: 'Parallel to wave propagation (u_p ∥ v_w)',
    propagationDirection: 'Same axis as particle displacement',
    structuralFeatures: 'Alternating compressions (high density) and rarefactions (low density)',
    polarizationCapability: 'Cannot undergo transverse polarization (scalar displacement along axis)',
    typicalExamples: 'Sound in air/water, organ pipes, compression spring waves, seismic P-waves',
    keyExamTrap: 'Propagates through solids, liquids, AND gases because all states of matter resist volume compression.'
  },
  {
    waveType: 'Surface Water Waves (Mixed)',
    particleMotion: 'Orbital / Elliptical (both transverse and longitudinal components)',
    propagationDirection: 'Horizontal across liquid surface',
    structuralFeatures: 'Surface crests and troughs with retrograde/circular fluid motion',
    polarizationCapability: 'Non-standard elliptical motion',
    typicalExamples: 'Ocean ripples, deep-water gravity waves',
    keyExamTrap: 'Do not label water surface waves as purely transverse; fluid elements execute 2D closed circular orbits.'
  }
];

export const WAVE_QUANTITIES_TABLE: WaveQuantitiesTableItem[] = [
  {
    quantity: 'Wavelength',
    symbol: '\\lambda',
    definingFormula: '\\lambda = v_w / f = 2\\pi / k',
    siUnit: 'm',
    dimensions: 'L',
    physicalSignificance: 'Spatial period; distance between successive identical wave phases at a fixed instant.'
  },
  {
    quantity: 'Linear Frequency',
    symbol: 'f',
    definingFormula: 'f = 1 / T = \\omega / (2\\pi)',
    siUnit: 'Hz \\text{ or } s^{-1}',
    dimensions: 'T^{-1}',
    physicalSignificance: 'Number of wave cycles passing a fixed point per second; determined by source.'
  },
  {
    quantity: 'Time Period',
    symbol: 'T',
    definingFormula: 'T = 1 / f = 2\\pi / \\omega',
    siUnit: 's',
    dimensions: 'T',
    physicalSignificance: 'Temporal period; time required for one complete wave cycle to pass a fixed point.'
  },
  {
    quantity: 'Angular Frequency',
    symbol: '\\omega',
    definingFormula: '\\omega = 2\\pi f = 2\\pi / T',
    siUnit: 'rad/s',
    dimensions: 'T^{-1}',
    physicalSignificance: 'Time rate of phase angle advancement for medium particles.'
  },
  {
    quantity: 'Angular Wave Number',
    symbol: 'k',
    definingFormula: 'k = 2\\pi / \\lambda',
    siUnit: 'rad/m',
    dimensions: 'L^{-1}',
    physicalSignificance: 'Spatial rate of phase angle advancement per unit distance along propagation axis.'
  },
  {
    quantity: 'Wave Phase Speed',
    symbol: 'v_w',
    definingFormula: 'v_w = f\\lambda = \\omega / k',
    siUnit: 'm/s',
    dimensions: 'LT^{-1}',
    physicalSignificance: 'Speed at which a constant phase condition or crest travels across the medium.'
  },
  {
    quantity: 'Maximum Particle Speed',
    symbol: 'u_{p,\\max}',
    definingFormula: 'u_{p,\\max} = A\\omega = 2\\pi f A',
    siUnit: 'm/s',
    dimensions: 'LT^{-1}',
    physicalSignificance: 'Maximum physical speed of oscillating medium elements passing equilibrium.'
  },
  {
    quantity: 'Maximum Particle Acceleration',
    symbol: 'a_{p,\\max}',
    definingFormula: 'a_{p,\\max} = A\\omega^2 = 4\\pi^2 f^2 A',
    siUnit: 'm/s^2',
    dimensions: 'LT^{-2}',
    physicalSignificance: 'Maximum physical acceleration of medium elements at crests and troughs.'
  }
];

export const PROGRESSIVE_WAVE_TABLE: ProgressiveWaveTableItem[] = [
  {
    parameterOrForm: 'Standard Harmonic (Sine)',
    symbol: 'y(x,t)',
    rightMovingExpression: 'A\\sin(kx - \\omega t + \\phi)',
    leftMovingExpression: 'A\\sin(kx + \\omega t + \\phi)',
    physicalInterpretation: 'Displacement of medium particle at position x and time t',
    boundaryOrSignRule: 'Minus sign before ωt means +x propagation; plus sign means -x propagation'
  },
  {
    parameterOrForm: 'Cosine Representation',
    symbol: 'y(x,t)',
    rightMovingExpression: 'A\\cos(kx - \\omega t + \\phi)',
    leftMovingExpression: 'A\\cos(kx + \\omega t + \\phi)',
    physicalInterpretation: 'Phase shifted by π/2 relative to standard sine representation',
    boundaryOrSignRule: 'Physically identical wave; chosen when initial displacement is at peak'
  },
  {
    parameterOrForm: 'Wavelength & Period Form',
    symbol: 'y(x,t)',
    rightMovingExpression: 'A\\sin[2\\pi(x/\\lambda - t/T) + \\phi]',
    leftMovingExpression: 'A\\sin[2\\pi(x/\\lambda + t/T) + \\phi]',
    physicalInterpretation: 'Direct representation using physical dimensions of λ and T',
    boundaryOrSignRule: 'Directly displays spatial (x/λ) and temporal (t/T) fractional progress'
  },
  {
    parameterOrForm: 'Particle Velocity',
    symbol: 'u_p(x,t)',
    rightMovingExpression: '-A\\omega\\cos(kx - \\omega t + \\phi)',
    leftMovingExpression: 'A\\omega\\cos(kx + \\omega t + \\phi)',
    physicalInterpretation: 'Instantaneous velocity of vibrating medium element (∂y/∂t)',
    boundaryOrSignRule: 'Peak magnitude is Aω; zero at crests/troughs, max at equilibrium'
  },
  {
    parameterOrForm: 'Particle Velocity vs Slope',
    symbol: 'u_p',
    rightMovingExpression: '-v_w(\\partial y / \\partial x)',
    leftMovingExpression: '+v_w(\\partial y / \\partial x)',
    physicalInterpretation: 'Relates particle motion direction directly to graph spatial slope',
    boundaryOrSignRule: 'Right-moving wave: positive slope moves down, negative slope moves up'
  }
];

export const WAVE_SPEED_TABLE: WaveSpeedTableItem[] = [
  {
    mediumOrSystem: 'Stretched String / Wire',
    governingSpeedFormula: 'v_w = \\sqrt{F_T / \\mu}',
    elasticModulusFactor: 'Tension F_T (N)',
    inertialDensityFactor: 'Linear mass density μ (kg/m)',
    temperatureOrTensionDependence: 'v_w ∝ √F_T, v_w ∝ 1/√μ',
    keyPhysicalAssumptions: 'Ideal flexible string, small transverse oscillations, constant tension'
  },
  {
    mediumOrSystem: 'Sound in Bulk Fluid (Liquid)',
    governingSpeedFormula: 'v_w = \\sqrt{B_s / \\rho}',
    elasticModulusFactor: 'Adiabatic bulk modulus B_s (Pa)',
    inertialDensityFactor: 'Volume density ρ (kg/m³)',
    temperatureOrTensionDependence: 'Increases slightly with temperature in water',
    keyPhysicalAssumptions: 'Homogeneous isotropic fluid, small acoustic pressure variations'
  },
  {
    mediumOrSystem: 'Sound in Ideal Gas (Laplace)',
    governingSpeedFormula: 'v_w = \\sqrt{\\gamma_g p / \\rho} = \\sqrt{\\gamma_g R T / M_{\\text{mol}}}',
    elasticModulusFactor: 'Adiabatic pressure B_s = γp',
    inertialDensityFactor: 'Gas density ρ (kg/m³)',
    temperatureOrTensionDependence: 'v_w ∝ √T (Kelvin); independent of pressure at constant T!',
    keyPhysicalAssumptions: 'Ideal gas, adiabatic compressions (Cp/Cv = γ), T in Kelvin'
  },
  {
    mediumOrSystem: 'Sound in Slender Solid Rod',
    governingSpeedFormula: 'v_w = \\sqrt{Y / \\rho}',
    elasticModulusFactor: "Young's modulus Y (Pa)",
    inertialDensityFactor: 'Solid density ρ (kg/m³)',
    temperatureOrTensionDependence: 'Decreases slightly with heating as Y softens',
    keyPhysicalAssumptions: 'Thin rod diameter << λ (unconstrained lateral expansion)'
  }
];

export const SUPERPOSITION_TABLE: SuperpositionTableItem[] = [
  {
    interferenceRegime: 'Constructive Interference',
    phaseDifferenceCondition: '\\delta = 2n\\pi \\quad (n = 0, 1, 2, \\dots)',
    pathDifferenceCondition: '\\Delta r = n\\lambda',
    resultantAmplitude: 'A_{\\max} = A_1 + A_2 \\quad (\\to 2A \\text{ if } A_1=A_2)',
    resultantIntensity: 'I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2 \\quad (\\to 4I_0)',
    physicalManifestation: 'Loud sound peaks, large crests, antinodes'
  },
  {
    interferenceRegime: 'Destructive Interference',
    phaseDifferenceCondition: '\\delta = (2n+1)\\pi \\quad (n = 0, 1, 2, \\dots)',
    pathDifferenceCondition: '\\Delta r = (n + 1/2)\\lambda',
    resultantAmplitude: 'A_{\\min} = |A_1 - A_2| \\quad (\\to 0 \\text{ if } A_1=A_2)',
    resultantIntensity: 'I_{\\min} = (\\sqrt{I_1} - \\sqrt{I_2})^2 \\quad (\\to 0)',
    physicalManifestation: 'Silence/nodes if equal amplitudes, reduced sound if unequal'
  },
  {
    interferenceRegime: 'Quadrature Phase (π/2)',
    phaseDifferenceCondition: '\\delta = \\pi/2 \\text{ or } 3\\pi/2',
    pathDifferenceCondition: '\\Delta r = (2n+1)\\lambda / 4',
    resultantAmplitude: 'A_R = \\sqrt{A_1^2 + A_2^2} \\quad (\\to \\sqrt{2}A)',
    resultantIntensity: 'I_R = I_1 + I_2 \\quad (\\to 2I_0)',
    physicalManifestation: 'Direct energy addition; interference cross-term vanishes'
  },
  {
    interferenceRegime: 'Counter-Propagating Waves',
    phaseDifferenceCondition: 'Opposite travelling directions (k vs -k)',
    pathDifferenceCondition: 'Two waves travelling in +x and -x',
    resultantAmplitude: 'A_{\\text{local}}(x) = 2A|\\sin(kx)|',
    resultantIntensity: 'Stationary spatial nodes and antinodes',
    physicalManifestation: 'Standing wave; no net energy transport along medium'
  }
];

export const REFLECTION_TABLE: ReflectionTableItem[] = [
  {
    boundaryType: 'Rigid / Fixed End',
    displacementPhaseChange: '\\Delta\\phi = \\pi \\text{ rad} = 180^\\circ',
    boundaryConstraint: 'Displacement permanently zero: y(L,t) = 0',
    reflectedWaveExpression: 'y_r = -A\\sin(k(2L-x) - \\omega t + \\phi)',
    resultingInterference: 'Creates a displacement NODE at the boundary',
    soundAnalogy: 'Closed pipe end (displacement node, pressure antinode)'
  },
  {
    boundaryType: 'Free / Force-Free End',
    displacementPhaseChange: '\\Delta\\phi = 0 \\text{ rad} = 0^\\circ',
    boundaryConstraint: 'Slope permanently zero: (∂y/∂x)|_L = 0',
    reflectedWaveExpression: 'y_r = +A\\sin(k(2L-x) - \\omega t + \\phi)',
    resultingInterference: 'Creates a displacement ANTINODE (amplitude 2A) at boundary',
    soundAnalogy: 'Open pipe end (displacement antinode, pressure node)'
  },
  {
    boundaryType: 'Interface: Light to Dense String',
    displacementPhaseChange: '\\Delta\\phi = \\pi \\text{ (for reflected pulse)}',
    boundaryConstraint: 'Acts partially like a fixed end (v2 < v1)',
    reflectedWaveExpression: 'A_r = [(v2 - v1)/(v1 + v2)] A_i < 0 (inverted)',
    resultingInterference: 'Partial reflection (inverted) + partial transmission (not inverted)',
    soundAnalogy: 'Sound incident from air onto solid wall'
  },
  {
    boundaryType: 'Interface: Dense to Light String',
    displacementPhaseChange: '\\Delta\\phi = 0 \\text{ (for reflected pulse)}',
    boundaryConstraint: 'Acts partially like a free end (v2 > v1)',
    reflectedWaveExpression: 'A_r = [(v2 - v1)/(v1 + v2)] A_i > 0 (upright)',
    resultingInterference: 'Partial reflection (upright) + partial transmission (not inverted)',
    soundAnalogy: 'Sound incident from water to air'
  }
];

export const BEATS_TABLE: BeatsTableItem[] = [
  {
    parameterOrMetric: 'Beat Frequency',
    symbol: 'f_b',
    mathematicalFormula: 'f_b = |f_1 - f_2|',
    physicalMeaning: 'Number of periodic loudness maxima heard per second',
    iiserExamPitfall: 'Never average the frequencies! Beat frequency is the absolute difference.'
  },
  {
    parameterOrMetric: 'Beat Period',
    symbol: 'T_b',
    mathematicalFormula: 'T_b = 1 / |f_1 - f_2|',
    physicalMeaning: 'Time elapsed between two consecutive loudness maxima',
    iiserExamPitfall: 'Undefined if f1 = f2 (no beats occur, sound amplitude is constant).'
  },
  {
    parameterOrMetric: 'Carrier Frequency',
    symbol: 'f_c',
    mathematicalFormula: 'f_c = (f_1 + f_2) / 2',
    physicalMeaning: 'Average rapid pitch perceived by the human ear',
    iiserExamPitfall: 'This is the rapid pitch heard inside the envelope, not the beat rate.'
  },
  {
    parameterOrMetric: 'Max Resultant Amplitude',
    symbol: 'A_{\\max}',
    mathematicalFormula: 'A_{\\max} = A_1 + A_2',
    physicalMeaning: 'Waxing amplitude peak when waves interfere constructively',
    iiserExamPitfall: 'Equals 2A only if component amplitudes are equal.'
  },
  {
    parameterOrMetric: 'Min Resultant Amplitude',
    symbol: 'A_{\\min}',
    mathematicalFormula: 'A_{\\min} = |A_1 - A_2|',
    physicalMeaning: 'Waning amplitude trough when waves interfere destructively',
    iiserExamPitfall: 'Equals zero only for equal amplitudes; never assume silence if A1 ≠ A2.'
  },
  {
    parameterOrMetric: 'Tuning Fork Wax Loading',
    symbol: 'f_B \\downarrow',
    mathematicalFormula: 'm_{\\text{prong}} \\uparrow \\implies f \\downarrow',
    physicalMeaning: 'Wax adds inertia, strictly lowering fork natural frequency',
    iiserExamPitfall: 'Check if beat frequency increases or decreases to resolve ambiguity.'
  },
  {
    parameterOrMetric: 'Tuning Fork Prong Filing',
    symbol: 'f_B \\uparrow',
    mathematicalFormula: 'm_{\\text{prong}} \\downarrow \\implies f \\uparrow',
    physicalMeaning: 'Filing removes mass, strictly raising fork natural frequency',
    iiserExamPitfall: 'Filing always increases frequency; opposite effect of wax.'
  }
];

// ── 30 CRITICAL IISER IAT CONCEPTUAL WARNINGS ───────────────────────────────

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    title: 'Energy Transport Without Bulk Medium Transport',
    trap: 'Believing that particles of the medium travel across the room with a travelling wave.',
    correctConcept: 'A wave transports energy, momentum, and phase disturbance; medium particles only oscillate locally about their fixed equilibrium positions with zero net displacement over a cycle.',
    formula: '\\langle \\vec{u}_p \\rangle_{\\text{cycle}} = 0, \\quad \\vec{v}_w = \\text{const}',
    highYieldTag: 'Wave Nature'
  },
  {
    id: 'trap-02',
    title: 'Transverse Wave Fluid Restriction',
    trap: 'Assuming transverse mechanical waves can travel through the interior of liquids or gases.',
    correctConcept: 'Transverse waves require resistance to shear stress (shear modulus G > 0). Bulk liquids and gases cannot sustain shear; only longitudinal waves propagate through them.',
    formula: 'G_{\\text{fluid}} = 0 \\implies v_{\\text{transverse}} = 0',
    highYieldTag: 'Medium Property'
  },
  {
    id: 'trap-03',
    title: 'Wavelength vs Amplitude Confusion',
    trap: 'Treating amplitude and wavelength as proportional or related quantities in a travelling wave.',
    correctConcept: 'Wavelength λ is the spatial repetition period along the propagation axis; amplitude A is the maximum displacement perpendicular or parallel to the axis. They are completely independent.',
    formula: '\\lambda = v_w / f, \\qquad A = |y_{\\max}|',
    highYieldTag: 'Definitions'
  },
  {
    id: 'trap-04',
    title: 'Compression Center Particle Displacement',
    trap: 'Assuming medium particles have maximum displacement at the center of a sound compression.',
    correctConcept: 'At a compression center, density and pressure are maximum, but particle displacement is ZERO because particles on both sides are converging toward it with opposite signs.',
    formula: '\\Delta p = \\text{max} \\iff y = 0',
    highYieldTag: 'Sound Waves'
  },
  {
    id: 'trap-05',
    title: 'Wave Speed vs Particle Velocity',
    trap: 'Confusing wave propagation speed v_w with particle oscillation velocity u_p.',
    correctConcept: 'Wave speed v_w = ω/k is a constant property of the medium. Particle velocity u_p = ∂y/∂t oscillates harmonically between -Aω and +Aω.',
    formula: 'v_w = \\frac{\\omega}{k}, \\qquad u_{p,\\max} = A\\omega',
    highYieldTag: 'Kinematics'
  },
  {
    id: 'trap-06',
    title: 'Sign of ωt and Wave Direction',
    trap: 'Thinking y = A sin(kx + ωt) travels in the positive x direction because of the plus sign.',
    correctConcept: 'The plus sign in (kx + ωt) means constant phase requires x to decrease as t increases; hence it travels in the NEGATIVE x-direction. (kx - ωt) travels to the RIGHT.',
    formula: 'kx - \\omega t \\implies +x, \\quad kx + \\omega t \\implies -x',
    highYieldTag: 'Wave Direction'
  },
  {
    id: 'trap-07',
    title: 'Wave Slope vs Particle Velocity',
    trap: 'Guessing particle motion direction on a wave profile without using the negative sign.',
    correctConcept: 'For a right-moving wave, u_p = -v_w (∂y/∂x). Particles on an upward slope (∂y/∂x > 0) are moving DOWNWARD; particles on a downward slope move UPWARD.',
    formula: 'u_p = -v_w\\left(\\frac{\\partial y}{\\partial x}\\right)',
    highYieldTag: 'High-Yield Trap'
  },
  {
    id: 'trap-08',
    title: 'Particle Acceleration Phase',
    trap: 'Assuming particle acceleration in a wave is maximum when particle speed is maximum.',
    correctConcept: 'Particle acceleration is a_p = -ω² y. It is maximum (Aω²) at crests and troughs where particle velocity is momentarily ZERO, and zero at equilibrium.',
    formula: 'a_p = -\\omega^2 y, \\quad a_{p,\\max} = A\\omega^2',
    highYieldTag: 'Harmonic Motion'
  },
  {
    id: 'trap-09',
    title: 'Wave Speed and Source Frequency',
    trap: 'Believing that increasing the source frequency makes a sound or string wave travel faster.',
    correctConcept: 'In a nondispersive medium, wave speed depends ONLY on medium elasticity and inertia (v = √(T/μ) or √(γp/ρ)). Increasing f simply shortens wavelength (λ = v/f).',
    formula: 'v_w = \\text{constant}, \\quad \\lambda \\propto \\frac{1}{f}',
    highYieldTag: 'Medium Speed'
  },
  {
    id: 'trap-10',
    title: 'Ideal Gas Sound Speed and Pressure',
    trap: 'Thinking sound travels faster in higher atmospheric pressure air.',
    correctConcept: 'At constant temperature, increasing gas pressure also increases density proportionally (p/ρ = RT/M = const). Therefore, sound speed in an ideal gas is completely independent of pressure!',
    formula: 'v_w = \\sqrt{\\frac{\\gamma RT}{M_{\\text{mol}}}} \\quad (\\text{independent of } p)',
    highYieldTag: 'Acoustics'
  },
  {
    id: 'trap-11',
    title: 'Sound Speed Temperature Unit',
    trap: 'Plugging Celsius temperature into v ∝ √T.',
    correctConcept: 'The temperature dependence of sound speed strictly requires absolute temperature in KELVIN: v_w ∝ √(T_in_Kelvin).',
    formula: 'v_w \\propto \\sqrt{T_K}, \\quad T_K = t_C + 273.15',
    highYieldTag: 'Numerical Trap'
  },
  {
    id: 'trap-12',
    title: 'Refraction Across Medium Boundary',
    trap: 'Assuming frequency changes when a sound wave enters water from air.',
    correctConcept: 'Frequency is governed by the driving source and remains completely invariant when crossing a boundary. Because sound speed increases in water (~1480 vs 340 m/s), wavelength increases by the same factor.',
    formula: 'f_1 = f_2, \\qquad \\frac{\\lambda_2}{\\lambda_1} = \\frac{v_2}{v_1}',
    highYieldTag: 'Boundary Physics'
  },
  {
    id: 'trap-13',
    title: 'String Tension vs Wave Speed Scaling',
    trap: 'Assuming doubling string tension doubles the wave speed.',
    correctConcept: 'Wave speed is proportional to the SQUARE ROOT of tension (v ∝ √F_T). Tension must be quadrupled to double the wave speed.',
    formula: 'v_w \\propto \\sqrt{F_T} \\implies F_T \\times 4 \\to v_w \\times 2',
    highYieldTag: 'String Waves'
  },
  {
    id: 'trap-14',
    title: 'Heavy Vertical Rope Travel Time',
    trap: 'Calculating pulse transit time along a heavy hanging rope as L / v_bottom or L / v_top.',
    correctConcept: 'Wave speed varies as v(y) = √(gy). Transit time from bottom to top is obtained by integration: t = ∫ dy/√(gy) = 2√(L/g).',
    formula: 't = 2\\sqrt{\\frac{L}{g}}',
    highYieldTag: 'IISER Classic'
  },
  {
    id: 'trap-15',
    title: 'Superposition Principle Linearity',
    trap: 'Adding wave intensities directly instead of displacements.',
    correctConcept: 'Superposition adds signed DISPLACEMENTS algebraically: y_net = y1 + y2. Intensities do not simply add; they interfere via cross-term 2√(I1 I2) cos δ.',
    formula: 'y_R = y_1 + y_2, \\quad I_R = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta',
    highYieldTag: 'Superposition'
  },
  {
    id: 'trap-16',
    title: 'Complete Cancellation Requirement',
    trap: 'Believing that any destructive interference produces total silence (zero amplitude).',
    correctConcept: 'Total destructive cancellation (A_R = 0) occurs ONLY if amplitudes are strictly equal (A1 = A2) AND phase difference is an odd multiple of π. If A1 ≠ A2, minimum amplitude is |A1 - A2| > 0.',
    formula: 'A_{\\min} = |A_1 - A_2| = 0 \\iff A_1 = A_2',
    highYieldTag: 'Interference'
  },
  {
    id: 'trap-17',
    title: 'Coherent Interference Peak Intensity',
    trap: 'Thinking the maximum intensity of two equal coherent waves is 2I_0.',
    correctConcept: 'Constructive interference doubles amplitude (A_max = 2A), so intensity quadruples: I_max ∝ (2A)² = 4I_0, not 2I_0.',
    formula: 'I_{\\max} = 4I_0, \\qquad I_{\\min} = 0',
    highYieldTag: 'Intensity'
  },
  {
    id: 'trap-18',
    title: 'Energy Conservation in Destructive Interference',
    trap: 'Claiming energy is destroyed at destructive interference nodes.',
    correctConcept: 'Energy is never destroyed; it is spatially redistributed from destructive regions into constructive regions. Spatial average of I_R equals I1 + I2.',
    formula: '\\langle I_R \\rangle_{\\text{space}} = I_1 + I_2',
    highYieldTag: 'Energy Conservation'
  },
  {
    id: 'trap-19',
    title: 'Standing Wave vs Travelling Wave',
    trap: 'Treating a standing wave as if it has a phase velocity propagating along the medium.',
    correctConcept: 'In a standing wave, y(x,t) = 2A sin(kx) cos(ωt), space and time are separable. Fixed nodes stay at rest forever; no net energy is transported along the medium.',
    formula: 'P_{\\text{net, avg}} = 0 \\text{ in standing wave}',
    highYieldTag: 'Standing Waves'
  },
  {
    id: 'trap-20',
    title: 'Node and Antinode Spacing',
    trap: 'Confusing node-to-node distance with wavelength.',
    correctConcept: 'Adjacent nodes are separated by λ/2 (half a wavelength). Adjacent node and antinode are separated by λ/4.',
    formula: '\\Delta x_{\\text{node-node}} = \\frac{\\lambda}{2}, \\quad \\Delta x_{\\text{node-antinode}} = \\frac{\\lambda}{4}',
    highYieldTag: 'Geometry'
  },
  {
    id: 'trap-21',
    title: 'Fixed-End Phase Inversion',
    trap: 'Assuming an incident wave crest reflects as an upright crest from a rigid wall.',
    correctConcept: 'A fixed boundary forces net displacement to zero, producing an inverted reflected pulse (phase reversal of π radians or 180°). Crest reflects as trough.',
    formula: '\\Delta\\phi_{\\text{fixed}} = \\pi \\implies y_r = -y_i',
    highYieldTag: 'Boundary Reflection'
  },
  {
    id: 'trap-22',
    title: 'Free-End Reflection Behavior',
    trap: 'Thinking free-end reflection also introduces a π phase change.',
    correctConcept: 'A free boundary has zero transverse restraining force; the reflected wave is NOT inverted (phase change Δφ = 0). Crest reflects as crest.',
    formula: '\\Delta\\phi_{\\text{free}} = 0 \\implies y_r = +y_i',
    highYieldTag: 'Boundary Reflection'
  },
  {
    id: 'trap-23',
    title: 'Frequency in Reflection',
    trap: 'Assuming reflected frequency changes because wave propagation direction reverses.',
    correctConcept: 'Reflection from a stationary boundary preserves frequency, wavelength, and speed magnitude exactly: f_r = f_i, v_r = v_i, λ_r = λ_i.',
    formula: 'f_r = f_i, \\quad v_r = v_i, \\quad \\lambda_r = \\lambda_i',
    highYieldTag: 'Reflection'
  },
  {
    id: 'trap-24',
    title: 'Acoustic Pipe Boundary Displacements vs Pressures',
    trap: 'Assuming a closed organ pipe end is a pressure node.',
    correctConcept: 'A closed rigid pipe end is a DISPLACEMENT NODE (air cannot move), but a PRESSURE ANTINODE (pressure variations are maximum). An open end is a displacement antinode and pressure node.',
    formula: '\\text{Closed end: } y = 0 \\iff \\Delta p = \\text{max}',
    highYieldTag: 'Organ Pipes'
  },
  {
    id: 'trap-25',
    title: 'Beat Frequency vs Average Frequency',
    trap: 'Calculating beat frequency as (f1 + f2)/2.',
    correctConcept: 'Beat frequency is strictly the ABSOLUTE DIFFERENCE |f1 - f2|. The average (f1 + f2)/2 is the carrier pitch heard inside the envelope.',
    formula: 'f_b = |f_1 - f_2|, \\qquad f_c = \\frac{f_1 + f_2}{2}',
    highYieldTag: 'Beats'
  },
  {
    id: 'trap-26',
    title: 'Beat Period Reciprocal',
    trap: 'Dividing carrier frequency to find beat period.',
    correctConcept: 'Beat period T_b is the reciprocal of the beat frequency: T_b = 1/f_b = 1/|f1 - f2|.',
    formula: 'T_b = \\frac{1}{|f_1 - f_2|}',
    highYieldTag: 'Beats'
  },
  {
    id: 'trap-27',
    title: 'Equal Frequencies Beat Existence',
    trap: 'Assuming identical frequencies (f1 = f2) produce a beat period of zero or infinity.',
    correctConcept: 'When f1 = f2, the beat frequency is zero (f_b = 0). There is NO periodic beat modulation; the two waves interfere with a constant, stationary amplitude.',
    formula: 'f_1 = f_2 \\implies f_b = 0 \\quad (\\text{no beats})',
    highYieldTag: 'Beats'
  },
  {
    id: 'trap-28',
    title: 'Tuning Fork Wax vs Filing Effect',
    trap: 'Confusing the effect of wax loading with filing on a tuning fork.',
    correctConcept: 'Wax increases prong inertia → frequency strictly DECREASES. Filing removes prong mass → frequency strictly INCREASES.',
    formula: '\\text{Wax: } f \\downarrow, \\qquad \\text{Filing: } f \\uparrow',
    highYieldTag: 'Tuning Forks'
  },
  {
    id: 'trap-29',
    title: 'Unequal Amplitude Beat Silence',
    trap: 'Expecting complete silence at beat minima when source amplitudes are unequal.',
    correctConcept: 'If A1 ≠ A2, minimum beat amplitude is |A1 - A2| > 0. The sound modulates between loud and soft, but never drops to zero volume.',
    formula: 'A_{\\min} = |A_1 - A_2| > 0',
    highYieldTag: 'Beats'
  },
  {
    id: 'trap-30',
    title: 'Doppler Effect and Wave Optics Scope Boundary',
    trap: 'Attempting to apply Doppler shift or diffraction formulas inside the core Waves syllabus.',
    correctConcept: 'The official IISER IAT Waves syllabus is strictly bounded to mechanical waves, progressive wave equations, wave speed, superposition, reflection, and beats. Doppler effect and wave optics belong to distinct units.',
    formula: '\\text{Syllabus: 6 Modules strictly observed}',
    highYieldTag: 'Exam Syllabus'
  }
];

// ── 26 SCIENTIFIC NUMERICAL VALIDATION TESTS (TESTS A–Z) ───────────────────

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Frequency, Time Period, and Angular Frequency',
    category: 'Kinematics',
    inputs: { 'Linear frequency f': '5.00 Hz' },
    expectedFormula: 'T = 1/f, \\quad \\omega = 2\\pi f',
    expectedResult: 'T = 0.200 s, \\quad \\omega = 31.416 rad/s (10\\pi rad/s)',
    scientificCheck: 'Exact reciprocal check: 5 Hz * 0.2 s = 1.000.'
  },
  {
    id: 'test-b',
    name: 'Fundamental Wave Speed from Wavelength and Frequency',
    category: 'Wave Speed',
    inputs: { 'Frequency f': '50.0 Hz', 'Wavelength \\lambda': '2.00 m' },
    expectedFormula: 'v_w = f\\lambda',
    expectedResult: 'v_w = 100.000 m/s',
    scientificCheck: 'Exact dimensional check: [s^-1] * [m] = [m/s].'
  },
  {
    id: 'test-c',
    name: 'Angular Wave Number from Wavelength',
    category: 'Kinematics',
    inputs: { 'Wavelength \\lambda': '0.500 m' },
    expectedFormula: 'k = 2\\pi / \\lambda',
    expectedResult: 'k = 12.566 rad/m (4\\pi rad/m)',
    scientificCheck: 'Spatial phase shift per meter: 4π rad/m.'
  },
  {
    id: 'test-d',
    name: 'Progressive Wave Parameter Extraction',
    category: 'Progressive Wave',
    inputs: { 'Wave equation': 'y(x,t) = 0.05 sin(4\\pi x - 20\\pi t)' },
    expectedFormula: 'A = 0.05 m, \\quad k = 4\\pi, \\quad \\omega = 20\\pi',
    expectedResult: 'A = 0.050 m, \\quad \\lambda = 0.500 m, \\quad f = 10.0 Hz, \\quad v_w = 5.000 m/s',
    scientificCheck: 'Wave speed: v_w = ω/k = (20π)/(4π) = 5 m/s directed in +x direction.'
  },
  {
    id: 'test-e',
    name: 'Displacement at Specific Spatial Position and Time',
    category: 'Progressive Wave',
    inputs: { 'Equation': 'y = 0.05 sin(4\\pi x - 20\\pi t)', 'x': '0.125 m', 't': '0.000 s' },
    expectedFormula: 'y = 0.05 sin[4\\pi(0.125)] = 0.05 sin(\\pi/2)',
    expectedResult: 'y = +0.050 m (+A)',
    scientificCheck: 'Sin(π/2) = 1.000, yielding peak displacement.'
  },
  {
    id: 'test-f',
    name: 'Maximum Particle Speed in Harmonic Wave',
    category: 'Kinematics',
    inputs: { 'Amplitude A': '0.050 m', 'Angular frequency \\omega': '20\\pi rad/s' },
    expectedFormula: 'u_{p,\\max} = A\\omega',
    expectedResult: 'u_{p,\\max} = 3.142 m/s (\\pi m/s)',
    scientificCheck: 'Notice: u_p,max (3.142 m/s) is strictly distinct from wave speed v_w (5.000 m/s).'
  },
  {
    id: 'test-g',
    name: 'Maximum Particle Acceleration',
    category: 'Kinematics',
    inputs: { 'Amplitude A': '0.050 m', 'Angular frequency \\omega': '20\\pi rad/s' },
    expectedFormula: 'a_{p,\\max} = A\\omega^2',
    expectedResult: 'a_{p,\\max} = 197.392 m/s^2 (20\\pi^2 m/s^2)',
    scientificCheck: 'Exact harmonic relation: 0.05 * (20π)² = 0.05 * 400π² = 20π² m/s².'
  },
  {
    id: 'test-h',
    name: 'Spatial Phase Difference Between Two Points',
    category: 'Phase Dynamics',
    inputs: { 'Wavelength \\lambda': '0.500 m', 'Separation \\Delta x': '0.125 m' },
    expectedFormula: '\\Delta\\psi = (2\\pi / \\lambda)\\Delta x',
    expectedResult: '\\Delta\\psi = 1.571 rad (\\pi/2 rad = 90^\\circ)',
    scientificCheck: 'Separation is exactly λ/4, producing a quarter-cycle (π/2) phase shift.'
  },
  {
    id: 'test-i',
    name: 'Wave Travel Time Across Distance',
    category: 'Kinematics',
    inputs: { 'Wave speed v_w': '5.000 m/s', 'Distance \\Delta x': '0.125 m' },
    expectedFormula: '\\Delta t = \\Delta x / v_w',
    expectedResult: '\\Delta t = 0.025 s (25.0 ms)',
    scientificCheck: 'Exact transit check: 0.125 / 5 = 0.025 s.'
  },
  {
    id: 'test-j',
    name: 'Transverse Wave Speed on a Stretched String',
    category: 'String Waves',
    inputs: { 'Tension F_T': '100.0 N', 'Linear mass density \\mu': '0.010 kg/m' },
    expectedFormula: 'v_w = \\sqrt{F_T / \\mu}',
    expectedResult: 'v_w = 100.000 m/s',
    scientificCheck: '√(100 / 0.01) = √10000 = 100 m/s.'
  },
  {
    id: 'test-k',
    name: 'Wave Speed Scaling Under Tension Quadrupling',
    category: 'String Waves',
    inputs: { 'New tension F_T2': '400.0 N', 'Linear density \\mu': '0.010 kg/m' },
    expectedFormula: 'v_{w2} = \\sqrt{F_{T2} / \\mu} = v_1 \\sqrt{4}',
    expectedResult: 'v_{w2} = 200.000 m/s (Doubled speed)',
    scientificCheck: 'Exact scaling check: v ∝ √Tension.'
  },
  {
    id: 'test-l',
    name: 'Sound Speed in Air via Laplace Ideal-Gas Formula',
    category: 'Sound Waves',
    inputs: { 'Adiabatic index \\gamma': '1.400', 'Pressure p': '100000 Pa', 'Density \\rho': '1.200 kg/m^3' },
    expectedFormula: 'v_w = \\sqrt{\\gamma p / \\rho}',
    expectedResult: 'v_w = 341.565 m/s',
    scientificCheck: '√(1.4 * 100000 / 1.2) = √(116666.67) ≈ 341.565 m/s.'
  },
  {
    id: 'test-m',
    name: 'Sound Speed in Water (Bulk Fluid)',
    category: 'Sound Waves',
    inputs: { 'Bulk modulus B_s': '2.20 \\times 10^9 Pa', 'Density \\rho': '1000 kg/m^3' },
    expectedFormula: 'v_w = \\sqrt{B_s / \\rho}',
    expectedResult: 'v_w = 1483.240 m/s',
    scientificCheck: '√(2.2e9 / 1000) = √2200000 ≈ 1483.24 m/s.'
  },
  {
    id: 'test-n',
    name: 'Sound Wavelength in Room-Temperature Air',
    category: 'Sound Waves',
    inputs: { 'Sound speed v_w': '340.0 m/s', 'Frequency f': '500.0 Hz' },
    expectedFormula: '\\lambda = v_w / f',
    expectedResult: '\\lambda = 0.680 m (68.0 cm)',
    scientificCheck: '340 / 500 = 0.68 m.'
  },
  {
    id: 'test-o',
    name: 'Constructive Interference Resultant Amplitude',
    category: 'Superposition',
    inputs: { 'Amplitude A_1': '0.030 m', 'Amplitude A_2': '0.040 m', 'Phase diff \\delta': '0.0 rad' },
    expectedFormula: 'A_R = A_1 + A_2',
    expectedResult: 'A_R = 0.070 m',
    scientificCheck: 'Cos(0) = 1 → √(0.03² + 0.04² + 2*0.03*0.04) = 0.070 m.'
  },
  {
    id: 'test-p',
    name: 'Destructive Interference Resultant Amplitude',
    category: 'Superposition',
    inputs: { 'Amplitude A_1': '0.030 m', 'Amplitude A_2': '0.040 m', 'Phase diff \\delta': '\\pi rad' },
    expectedFormula: 'A_R = |A_1 - A_2|',
    expectedResult: 'A_R = 0.010 m',
    scientificCheck: 'Cos(π) = -1 → √(0.03² + 0.04² - 2*0.03*0.04) = |0.03 - 0.04| = 0.010 m.'
  },
  {
    id: 'test-q',
    name: 'Quadrature Interference Resultant Amplitude',
    category: 'Superposition',
    inputs: { 'Amplitude A_1': '0.030 m', 'Amplitude A_2': '0.040 m', 'Phase diff \\delta': '\\pi/2 rad' },
    expectedFormula: 'A_R = \\sqrt{A_1^2 + A_2^2}',
    expectedResult: 'A_R = 0.050 m',
    scientificCheck: 'Cos(π/2) = 0 → √(0.0009 + 0.0016) = √0.0025 = 0.050 m (Pythagorean 3-4-5).'
  },
  {
    id: 'test-r',
    name: 'Complete Destructive Cancellation',
    category: 'Superposition',
    inputs: { 'Amplitude A_1': '0.020 m', 'Amplitude A_2': '0.020 m', 'Phase diff \\delta': '\\pi rad' },
    expectedFormula: 'A_R = |A_1 - A_2| = 0',
    expectedResult: 'A_R = 0.000 m (Complete Silence)',
    scientificCheck: 'Identical amplitudes in exact phase opposition cancel to zero.'
  },
  {
    id: 'test-s',
    name: 'Standing Wave Node and Antinode Spacing',
    category: 'Standing Waves',
    inputs: { 'Wavelength \\lambda': '0.500 m' },
    expectedFormula: '\\Delta x_{\\text{node-node}} = \\lambda/2, \\quad x_{a1} = \\lambda/4',
    expectedResult: '\\Delta x_{\\text{node}} = 0.250 m, \\quad x_{\\text{antinode 1}} = 0.125 m',
    scientificCheck: 'λ/2 = 0.25 m, λ/4 = 0.125 m.'
  },
  {
    id: 'test-t',
    name: 'Fixed-End Transverse Pulse Inversion Check',
    category: 'Reflection',
    inputs: { 'Incident pulse': 'Upward crest (+A)', 'Boundary': 'Rigid clamp at x = L' },
    expectedFormula: 'y_r(L,t) = -y_i(L,t) \\implies \\Delta\\phi = \\pi',
    expectedResult: 'Reflected pulse is inverted (Downward trough -A)',
    scientificCheck: 'Net boundary displacement identically zero: +A + (-A) = 0.'
  },
  {
    id: 'test-u',
    name: 'Free-End Transverse Pulse Upright Reflection Check',
    category: 'Reflection',
    inputs: { 'Incident pulse': 'Upward crest (+A)', 'Boundary': 'Frictionless free ring' },
    expectedFormula: 'y_r(L,t) = +y_i(L,t) \\implies \\Delta\\phi = 0',
    expectedResult: 'Reflected pulse is upright (Upward crest +A)',
    scientificCheck: 'Boundary slope is zero; maximum boundary excursion reaches 2A.'
  },
  {
    id: 'test-v',
    name: 'Beat Frequency, Period, and Carrier Frequency',
    category: 'Beats',
    inputs: { 'Frequency f_1': '256.0 Hz', 'Frequency f_2': '260.0 Hz' },
    expectedFormula: 'f_b = |f_1 - f_2|, \\quad T_b = 1/f_b, \\quad f_c = (f_1+f_2)/2',
    expectedResult: 'f_b = 4.000 Hz, \\quad T_b = 0.250 s, \\quad f_c = 258.000 Hz',
    scientificCheck: 'Beat frequency is 4 Hz; listener hears pitch of 258 Hz pulsating 4 times per second.'
  },
  {
    id: 'test-w',
    name: 'Equal-Amplitude Beat Envelope Extrema',
    category: 'Beats',
    inputs: { 'Amplitude A_1': '0.010 m', 'Amplitude A_2': '0.010 m' },
    expectedFormula: 'A_{\\max} = 2A, \\quad A_{\\min} = 0',
    expectedResult: 'A_{\\max} = 0.020 m, \\quad A_{\\min} = 0.000 m',
    scientificCheck: 'Equal constituent amplitudes produce full modulation depth between 0 and 2A.'
  },
  {
    id: 'test-x',
    name: 'Unequal-Amplitude Beat Envelope Extrema',
    category: 'Beats',
    inputs: { 'Amplitude A_1': '0.030 m', 'Amplitude A_2': '0.020 m' },
    expectedFormula: 'A_{\\max} = A_1 + A_2, \\quad A_{\\min} = |A_1 - A_2|',
    expectedResult: 'A_{\\max} = 0.050 m, \\quad A_{\\min} = 0.010 m',
    scientificCheck: 'Modulation depth is incomplete; minimum amplitude is 1.0 cm (never drops to silence).'
  },
  {
    id: 'test-y',
    name: 'Total Beat Count Over Time Interval',
    category: 'Beats',
    inputs: { 'Beat frequency f_b': '5.00 Hz', 'Time interval \\Delta t': '10.0 s' },
    expectedFormula: 'N_b = f_b \\Delta t',
    expectedResult: 'N_b = 50 beats',
    scientificCheck: '5 beats/s * 10 s = 50 complete beat cycles.'
  },
  {
    id: 'test-z',
    name: 'Identical Frequencies Beat Elimination Check',
    category: 'Beats',
    inputs: { 'Frequency f_1': '400.0 Hz', 'Frequency f_2': '400.0 Hz' },
    expectedFormula: 'f_b = |f_1 - f_2| = 0',
    expectedResult: 'f_b = 0.000 Hz (No Beats, Constant Intensity)',
    scientificCheck: 'Zero frequency difference eliminates periodic beat envelope modulation.'
  }
];
