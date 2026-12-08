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

export interface PeriodicMotionTableItem {
  motionType: string;
  characteristic: string;
  mathematicalRelation: string;
  periodOrFrequency: string;
  practicalExample: string;
  examPitfall: string;
}

export interface SHMDisplacementTableItem {
  parameter: string;
  symbol: string;
  cosineForm: string;
  sineForm: string;
  initialCondition: string;
  physicalMeaning: string;
}

export interface CircularMotionProjectionTableItem {
  quantityInUCM: string;
  ucmExpression: string;
  diameterProjection: string;
  shmEquivalent: string;
  phaseRelationship: string;
}

export interface KinematicsExtremaTableItem {
  quantity: string;
  symbol: string;
  generalFormula: string;
  atEquilibrium: string;
  atExtremes: string;
  phaseRelativeToX: string;
}

export interface ForceAndSpringTableItem {
  configuration: string;
  restoringForceEq: string;
  effectiveStiffness: string;
  angularFrequency: string;
  timePeriod: string;
  validityCondition: string;
}

export interface SHMEnergyTableItem {
  energyType: string;
  vsDisplacement: string;
  vsTime: string;
  maxValue: string;
  minValue: string;
  equalEnergyPosition: string;
}

export interface SimplePendulumTableItem {
  regimeOrParameter: string;
  exactExpression: string;
  smallAngleApproximation: string;
  periodFormula: string;
  dependences: string;
  limitations: string;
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

// ── 7 OFFICIAL SYLLABUS MODULES ─────────────────────────────────────────────

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'Periodic and Oscillatory Motions',
    shortTitle: 'Periodic & Oscillatory',
    description: 'Period, frequency, angular frequency, amplitude, equilibrium position, cycle distance vs displacement, and general periodic vs oscillatory classifications.',
    cardCount: 16
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Simple Harmonic Motion',
    shortTitle: 'SHM Foundations',
    description: 'SHM defining differential equation d²x/dt² + ω²x = 0, sinusoidal displacement, phase, initial conditions, quadrant-aware phase constant, and isochronism.',
    cardCount: 16
  },
  {
    id: 'module-3',
    number: 3,
    title: 'SHM and Uniform Circular Motion',
    shortTitle: 'Reference Circle & Projection',
    description: 'Reference circle geometry, projection on diameter, projected velocity and centripetal acceleration, and orthogonal phase relationship.',
    cardCount: 12
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Velocity and Acceleration in SHM',
    shortTitle: 'Velocity & Acceleration',
    description: 'v(t), v(x) = ±ω√(A²-x²), a(t), a = -ω²x, maximum speeds and accelerations, phase differences (π/2, π), and phase-space ellipses.',
    cardCount: 16
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Force Law for SHM',
    shortTitle: 'Force Law & Springs',
    description: 'Linear restoring force F = -kx, Hooke\'s law, mass-spring period T = 2π√(m/k), vertical spring equilibrium, series and parallel spring combinations, and spring cutting.',
    cardCount: 17
  },
  {
    id: 'module-6',
    number: 6,
    title: 'Energy in Simple Harmonic Motion',
    shortTitle: 'Energy in SHM',
    description: 'Kinetic energy K(x), potential energy U(x), total mechanical energy E = ½kA², energy conservation, equal energy points x = ±A/√2, and frequency doubling 2ω.',
    cardCount: 16
  },
  {
    id: 'module-7',
    number: 7,
    title: 'The Simple Pendulum',
    shortTitle: 'The Simple Pendulum',
    description: 'Restoring torque, non-linear equation, small-angle approximation sinθ ≈ θ, period T = 2π√(L/g), length and gravity scaling, mass independence, seconds pendulum, and energy.',
    cardCount: 18
  }
];

// ── 90+ MASTER FORMULA VAULT ENTRIES ────────────────────────────────────────

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ── MODULE 01: PERIODIC AND OSCILLATORY MOTIONS ──
  {
    id: 'osc-01-01',
    name: 'Condition for Periodic Motion',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'core',
    latex: 'x(t + T) = x(t), \\qquad v(t + T) = v(t)',
    description: 'A motion is periodic if the entire mechanical state (position, velocity, acceleration) repeats itself identically after a definite regular time interval T called the time period.',
    variables: [
      { symbol: 'x(t)', meaning: 'Position or displacement at time t', unit: '\\text{m}' },
      { symbol: 'T', meaning: 'Time period of one complete cycle', unit: '\\text{s}' },
      { symbol: 't', meaning: 'Time variable', unit: '\\text{s}' }
    ],
    validity: [
      'T > 0 is the smallest positive interval satisfying the relation (fundamental period)',
      'Requires an undamped, stable conservative or steadily driven system'
    ],
    whenToUse: 'Classifying whether a given mathematical trajectory or physical motion repeats cyclically in time.',
    examInsight: 'Uniform circular motion and planetary orbits are periodic but NOT oscillatory, because they do not move to-and-fro about an equilibrium point!',
    relatedIds: ['osc-01-02', 'osc-01-03', 'osc-01-05'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-01-02',
    name: 'Time Period of Periodic Motion',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'equation',
    latex: 'T = \\frac{\\Delta t}{N}',
    description: 'The time taken by an oscillating particle to execute one complete to-and-fro cycle of motion.',
    variables: [
      { symbol: 'T', meaning: 'Time period', unit: '\\text{s}' },
      { symbol: '\\Delta t', meaning: 'Total elapsed time', unit: '\\text{s}' },
      { symbol: 'N', meaning: 'Number of complete oscillations', unit: '\\text{dimensionless}' }
    ],
    validity: ['N > 0', 'Steady periodic rate'],
    whenToUse: 'Determining period from stopwatch timing data (e.g., 20 swings take 40 seconds).',
    examInsight: 'Never confuse time period T (seconds) with string tension \\mathcal{T} (newtons) in pendulum problems! Always use distinct symbols.',
    relatedIds: ['osc-01-01', 'osc-01-03', 'osc-01-04'],
    dimensions: '\\text{T}'
  },
  {
    id: 'osc-01-03',
    name: 'Frequency of Oscillation',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'core',
    latex: 'f = \\nu = \\frac{1}{T} = \\frac{N}{\\Delta t}',
    description: 'The number of complete cycles or oscillations executed per unit time.',
    variables: [
      { symbol: 'f', meaning: 'Frequency', unit: '\\text{Hz (s}^{-1}\\text{)}' },
      { symbol: 'T', meaning: 'Time period', unit: '\\text{s}' },
      { symbol: 'N', meaning: 'Cycle count', unit: '\\text{dimensionless}' },
      { symbol: '\\Delta t', meaning: 'Elapsed time', unit: '\\text{s}' }
    ],
    validity: ['T > 0', '1 Hz = 1 cycle per second'],
    whenToUse: 'Convert between period and cycle rate.',
    examInsight: 'Ordinary frequency f is measured in Hz or s^{-1}, whereas angular frequency ω is measured in rad/s. They differ by a factor of 2π!',
    relatedIds: ['osc-01-02', 'osc-01-04', 'osc-01-05'],
    dimensions: '\\text{T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-01-04',
    name: 'Angular Frequency Definition',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'core',
    latex: '\\omega = 2\\pi f = \\frac{2\\pi}{T}',
    description: 'The rate of change of the sinusoidal phase angle in radians per unit time.',
    variables: [
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: 'f', meaning: 'Ordinary frequency', unit: '\\text{Hz}' },
      { symbol: 'T', meaning: 'Time period', unit: '\\text{s}' }
    ],
    validity: ['T > 0', 'Phase completes 2π radians in one full period T'],
    whenToUse: 'Primary kinematic parameter inside all sinusoidal trigonometric arguments (ωt + φ).',
    examInsight: 'High-Yield Trap: For a physically rotating object, ω is angular velocity. For a linear spring-mass oscillator, no physical rotation exists—ω represents the phase rate in radians per second!',
    relatedIds: ['osc-01-02', 'osc-01-03', 'osc-02-01'],
    dimensions: '\\text{T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-01-05',
    name: 'Time Period from Angular Frequency',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'equation',
    latex: 'T = \\frac{2\\pi}{\\omega}',
    description: 'Inversion of the angular frequency definition to find the period of an oscillator.',
    variables: [
      { symbol: 'T', meaning: 'Time period', unit: '\\text{s}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' }
    ],
    validity: ['\\omega > 0'],
    whenToUse: 'Calculate period once ω is found from dynamic parameters (e.g. √(k/m) or √(g/L)).',
    examInsight: 'If ω = 4 rad/s: T = 2π / 4 = π/2 ≈ 1.5708 s.',
    relatedIds: ['osc-01-04', 'osc-05-04', 'osc-07-08'],
    dimensions: '\\text{T}'
  },
  {
    id: 'osc-01-06',
    name: 'Oscillation Amplitude Definition',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'core',
    latex: 'A = \\max |x(t)|, \\qquad -A \\le x(t) \\le +A',
    description: 'The maximum magnitude of displacement of the oscillating body from its stable equilibrium position.',
    variables: [
      { symbol: 'A', meaning: 'Amplitude (always non-negative, A \\ge 0)', unit: '\\text{m}' },
      { symbol: 'x(t)', meaning: 'Instantaneous displacement', unit: '\\text{m}' }
    ],
    validity: ['Symmetric linear SHM about x = 0', 'A is a scalar magnitude, never negative'],
    whenToUse: 'Defining boundary limits and turning points of oscillation.',
    examInsight: 'Peak-to-peak displacement is 2A, NOT A. Amplitude is strictly measured from the central equilibrium position to an extreme turning point.',
    relatedIds: ['osc-01-07', 'osc-02-02', 'osc-02-09'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-01-07',
    name: 'Equilibrium Position Condition',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Mechanics Foundations',
    type: 'rule',
    latex: 'F_{\\text{net}}(x_{\\text{eq}}) = 0, \\qquad \\left.\\frac{dU}{dx}\\right|_{x_{\\text{eq}}} = 0, \\qquad \\left.\\frac{d^2U}{dx^2}\\right|_{x_{\\text{eq}}} > 0',
    description: 'The stable equilibrium position is the point where net restoring force vanishes and potential energy is at a local minimum.',
    variables: [
      { symbol: 'F_{\\text{net}}', meaning: 'Net external force', unit: '\\text{N}' },
      { symbol: 'U(x)', meaning: 'Potential energy function', unit: '\\text{J}' }
    ],
    validity: ['Conservative mechanical system in stable equilibrium'],
    whenToUse: 'Locating the center of oscillation before setting up displacement coordinates.',
    examInsight: 'SHM coordinates x MUST always be measured from the stable equilibrium position, where F_net = 0, NOT from the unextended spring length!',
    relatedIds: ['osc-05-01', 'osc-05-12', 'osc-06-04'],
    dimensions: '\\text{M L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-01-08',
    name: 'Total Path Distance in One Complete Cycle',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'equation',
    latex: '\\text{Distance}_{\\text{cycle}} = 4A',
    description: 'A particle completing one full cycle travels from 0 to +A (distance A), +A back to 0 (distance A), 0 to -A (distance A), and -A back to 0 (distance A). Total distance = 4A.',
    variables: [
      { symbol: 'A', meaning: 'Amplitude of SHM', unit: '\\text{m}' }
    ],
    validity: ['One-dimensional linear SHM, A > 0'],
    whenToUse: 'Calculating odometer travel distance, work done against non-conservative friction, or average speed.',
    examInsight: 'Crucial distinction: In one complete oscillation, total path distance is 4A, while total displacement is EXACTLY ZERO!',
    relatedIds: ['osc-01-06', 'osc-01-09', 'osc-01-11'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-01-09',
    name: 'Net Displacement in One Complete Cycle',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'rule',
    latex: '\\Delta x_{\\text{cycle}} = x(t + T) - x(t) = 0',
    description: 'Because the particle returns to its exact starting position after one full cycle, the net displacement vector is identically zero.',
    variables: [
      { symbol: '\\Delta x_{\\text{cycle}}', meaning: 'Net displacement over one period', unit: '\\text{m}' }
    ],
    validity: ['Any periodic closed-loop motion'],
    whenToUse: 'Deducing net displacement or average velocity over integer numbers of periods.',
    examInsight: 'Over any integer number of cycles n: Net displacement = 0, Total distance = 4nA.',
    relatedIds: ['osc-01-08', 'osc-01-10', 'osc-01-11'],
    dimensions: '\\text{L}'
  },
  {
    id: 'osc-01-10',
    name: 'Average Velocity over a Complete Cycle',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'equation',
    latex: 'v_{\\text{avg,cycle}} = \\frac{\\Delta x_{\\text{cycle}}}{T} = 0',
    description: 'The average velocity vector over any integer number of full periods is identically zero.',
    variables: [
      { symbol: 'v_{\\text{avg,cycle}}', meaning: 'Average velocity over one period', unit: '\\text{m/s}' }
    ],
    validity: ['Complete period T (or nT)'],
    whenToUse: 'Direct answer for full-cycle velocity averages.',
    examInsight: 'Average velocity is zero, but average SPEED is strictly non-zero! Never confuse velocity with speed.',
    relatedIds: ['osc-01-08', 'osc-01-09', 'osc-01-11'],
    dimensions: '\\text{L T}^{-1}'
  },
  {
    id: 'osc-01-11',
    name: 'Average Speed over a Complete Cycle',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'core',
    latex: '\\overline{\\text{speed}} = \\frac{\\text{Distance}_{\\text{cycle}}}{T} = \\frac{4A}{T} = \\frac{4A}{2\\pi / \\omega} = \\frac{2A\\omega}{\\pi} = \\frac{2}{\\pi} v_{\\text{max}}',
    description: 'The ratio of total path distance travelled to period, equal to (2/π) times the maximum speed.',
    variables: [
      { symbol: '\\overline{\\text{speed}}', meaning: 'Average speed over one period', unit: '\\text{m/s}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: 'T', meaning: 'Period', unit: '\\text{s}' },
      { symbol: 'v_{\\text{max}}', meaning: 'Maximum speed Aω', unit: '\\text{m/s}' }
    ],
    validity: ['Linear SHM, A > 0'],
    whenToUse: 'Calculates the true average speed of an oscillating particle.',
    examInsight: 'Notice that 2/π ≈ 0.6366. The average speed of SHM is approximately 63.7% of its maximum peak speed v_max!',
    relatedIds: ['osc-01-08', 'osc-01-10', 'osc-04-04'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-01-12',
    name: 'Transit Time: Extreme to Opposite Extreme',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Time Intervals',
    type: 'equation',
    latex: '\\Delta t_{+A \\to -A} = \\frac{T}{2} = \\frac{\\pi}{\\omega}',
    description: 'The time taken to travel directly from one turning point to the opposite turning point.',
    variables: [
      { symbol: '\\Delta t', meaning: 'Elapsed time', unit: '\\text{s}' },
      { symbol: 'T', meaning: 'Full oscillation period', unit: '\\text{s}' }
    ],
    validity: ['Direct unreversed motion from +A to -A'],
    whenToUse: 'Half-cycle motion problems.',
    examInsight: 'Motion between extremes always takes T/2, regardless of whether the particle started with positive or negative velocity.',
    relatedIds: ['osc-01-02', 'osc-01-13', 'osc-01-14'],
    dimensions: '\\text{T}'
  },
  {
    id: 'osc-01-13',
    name: 'Transit Time: Equilibrium to Extreme',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Time Intervals',
    type: 'equation',
    latex: '\\Delta t_{0 \\to A} = \\frac{T}{4} = \\frac{\\pi}{2\\omega}',
    description: 'The time taken to move directly from the central equilibrium position to an extreme turning point.',
    variables: [
      { symbol: '\\Delta t', meaning: 'Elapsed transit time', unit: '\\text{s}' },
      { symbol: 'T', meaning: 'Period', unit: '\\text{s}' }
    ],
    validity: ['Direct motion from x = 0 to x = ±A without turning'],
    whenToUse: 'Quarter-cycle motion problems.',
    examInsight: 'Notice: traveling from 0 to A/2 does NOT take T/8! Because the particle decelerates as it moves outwards, it takes LESS time (T/12) to cover the first half (0 to A/2), and MORE time (T/6) to cover the second half (A/2 to A)!',
    relatedIds: ['osc-01-12', 'osc-01-14', 'osc-02-02'],
    dimensions: '\\text{T}',
    isHighYield: true
  },
  {
    id: 'osc-01-14',
    name: 'Transit Time: Equilibrium to Half-Amplitude',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Time Intervals',
    type: 'core',
    latex: '\\Delta t_{0 \\to A/2} = \\frac{T}{12}, \\qquad \\Delta t_{A/2 \\to A} = \\frac{T}{6}',
    description: 'Proves non-uniform velocity in SHM: traveling from 0 to A/2 takes T/12, while traveling from A/2 to A takes T/6 (twice as long).',
    variables: [
      { symbol: 'T', meaning: 'Full oscillation period', unit: '\\text{s}' }
    ],
    validity: ['Derived from x(t) = A sin(ωt): sin(ωt) = 1/2 => ωt = π/6 => t = (π/6) / (2π/T) = T/12'],
    whenToUse: 'High-frequency IISER IAT questions testing non-uniform SHM motion.',
    examInsight: 'Extremely High Yield! T/12 + T/6 = T/4. The particle spends twice as much time in the outer half of the swing (near turning points) as it does in the inner half (near equilibrium).',
    relatedIds: ['osc-01-13', 'osc-02-02', 'osc-04-02'],
    dimensions: '\\text{T}',
    isHighYield: true
  },
  {
    id: 'osc-01-15',
    name: 'Cycle Count over Time Interval',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Kinematics of Periodicity',
    type: 'equation',
    latex: 'N = f \\Delta t = \\frac{\\Delta t}{T}',
    description: 'Calculates the number of complete oscillations executed in a specified time interval Δt.',
    variables: [
      { symbol: 'N', meaning: 'Number of oscillations', unit: '\\text{dimensionless}' },
      { symbol: 'f', meaning: 'Frequency', unit: '\\text{Hz}' },
      { symbol: '\\Delta t', meaning: 'Time interval', unit: '\\text{s}' }
    ],
    validity: ['Constant frequency oscillator'],
    whenToUse: 'Find total cycles in a given duration.',
    examInsight: 'If f = 2 Hz, in Δt = 60 s the particle executes N = 2 × 60 = 120 complete cycles.',
    relatedIds: ['osc-01-02', 'osc-01-03'],
    dimensions: '1'
  },
  {
    id: 'osc-01-16',
    name: 'Hierarchy: Periodic vs Oscillatory vs Simple Harmonic',
    module: 'Periodic and Oscillatory Motions',
    moduleId: 1,
    category: 'Motion Classification',
    type: 'rule',
    latex: '\\text{SHM } \\subset \\text{ Oscillatory Motion } \\subset \\text{ Periodic Motion}',
    description: 'Every SHM is oscillatory; every oscillatory motion is periodic; but the reverses are NOT universally true.',
    variables: [
      { symbol: '\\subset', meaning: 'Is a strict subset of', unit: '\\text{logic}' }
    ],
    validity: ['Fundamental classification rule in classical mechanics'],
    whenToUse: 'Conceptual true/false and statement-matching questions.',
    examInsight: 'Counter-examples: (1) Earth orbiting Sun is periodic, but NOT oscillatory; (2) Anharmonic motion F = -kx³ is oscillatory, but NOT simple harmonic because acceleration is not linear with displacement!',
    relatedIds: ['osc-01-01', 'osc-02-01', 'osc-05-01'],
    dimensions: '1'
  },

  // ── MODULE 02: SIMPLE HARMONIC MOTION ──
  {
    id: 'osc-02-01',
    name: 'Defining Differential Equation of Ideal SHM',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Governing Equations',
    type: 'core',
    latex: '\\frac{d^2x}{dt^2} + \\omega^2 x = 0 \\iff a = -\\omega^2 x',
    description: 'The definitive physical and mathematical definition of Simple Harmonic Motion: acceleration is strictly directly proportional to displacement from equilibrium and directed opposite to displacement.',
    variables: [
      { symbol: 'x', meaning: 'Displacement from equilibrium', unit: '\\text{m}' },
      { symbol: 'a', meaning: 'Acceleration d²x/dt²', unit: '\\text{m/s}^2' },
      { symbol: '\\omega', meaning: 'Positive angular frequency constant', unit: '\\text{rad/s}' }
    ],
    validity: [
      'Linear restoring tendency',
      'Undamped, conservative system'
    ],
    whenToUse: 'Identifying whether a given motion or differential equation describes true SHM.',
    examInsight: 'If acceleration has any power other than x¹ (e.g. -ω²x³, -ω²|x|), the motion is periodic and oscillatory, but NOT simple harmonic!',
    relatedIds: ['osc-01-16', 'osc-02-02', 'osc-04-06'],
    dimensions: '\\text{L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-02-02',
    name: 'General Sinusoidal Displacement Equation (Cosine Form)',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Kinematics of SHM',
    type: 'core',
    latex: 'x(t) = A \\cos(\\omega t + \\phi)',
    description: 'The general standard analytical solution to the SHM differential equation, expressing position as a function of time.',
    variables: [
      { symbol: 'x(t)', meaning: 'Displacement from equilibrium at time t', unit: '\\text{m}' },
      { symbol: 'A', meaning: 'Amplitude (A \\ge 0)', unit: '\\text{m}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: 't', meaning: 'Time', unit: '\\text{s}' },
      { symbol: '\\phi', meaning: 'Initial phase angle (epoch)', unit: '\\text{rad}' }
    ],
    validity: ['All real values of t', 'Amplitude A >= 0'],
    whenToUse: 'Primary position equation in any SHM calculation.',
    examInsight: 'If particle starts from positive extreme at t = 0: x(0) = A => cosφ = 1 => φ = 0. If it starts from equilibrium moving in +x direction: x(0) = 0, v(0) > 0 => φ = -π/2 (or use sine representation with φ_s = 0).',
    relatedIds: ['osc-02-03', 'osc-02-04', 'osc-02-09'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-02-03',
    name: 'Sinusoidal Displacement Equation (Sine Form)',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Kinematics of SHM',
    type: 'equation',
    latex: 'x(t) = A \\sin(\\omega t + \\phi_s)',
    description: 'Equivalent sine representation of SHM displacement. Differs from the cosine form purely by an initial phase shift of π/2.',
    variables: [
      { symbol: 'x(t)', meaning: 'Displacement', unit: '\\text{m}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: '\\phi_s', meaning: 'Initial phase for sine form (\\phi_s = \\phi + \\pi/2)', unit: '\\text{rad}' }
    ],
    validity: ['Mathematically identical trajectory to cosine form with shifted epoch'],
    whenToUse: 'Often convenient when oscillator starts from equilibrium x(0) = 0 with positive velocity.',
    examInsight: 'Conversion identity: A cos(ωt + φ) = A sin(ωt + φ + π/2).',
    relatedIds: ['osc-02-02', 'osc-02-04'],
    dimensions: '\\text{L}'
  },
  {
    id: 'osc-02-04',
    name: 'Instantaneous Phase of SHM',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Phase Dynamics',
    type: 'core',
    latex: '\\psi(t) = \\omega t + \\phi',
    description: 'The complete angle inside the trigonometric argument, determining the state of motion (both position and direction of velocity) at instant t.',
    variables: [
      { symbol: '\\psi(t)', meaning: 'Instantaneous phase angle', unit: '\\text{rad}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: '\\phi', meaning: 'Initial phase / epoch at t = 0', unit: '\\text{rad}' }
    ],
    validity: ['Continuous linear growth with time'],
    whenToUse: 'Determining exact phase state or finding phase difference between two oscillators.',
    examInsight: 'Phase is dimensionless (dimension 1), but must strictly be computed in RADIANS in all derivative and kinematic relations.',
    relatedIds: ['osc-02-02', 'osc-02-05', 'osc-04-09'],
    dimensions: '1'
  },
  {
    id: 'osc-02-05',
    name: 'Phase Change over Time Interval',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Phase Dynamics',
    type: 'equation',
    latex: '\\Delta \\psi = \\psi(t_2) - \\psi(t_1) = \\omega (t_2 - t_1) = \\omega \\Delta t = \\frac{2\\pi}{T} \\Delta t',
    description: 'The phase advance accumulated by an oscillator over elapsed time Δt.',
    variables: [
      { symbol: '\\Delta \\psi', meaning: 'Phase change', unit: '\\text{rad}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: '\\Delta t', meaning: 'Time elapsed', unit: '\\text{s}' }
    ],
    validity: ['Constant angular frequency'],
    whenToUse: 'Calculating phase advance between two events.',
    examInsight: 'When Δt = T/4, phase changes by π/2 (90°). When Δt = T/2, phase changes by π (180°). When Δt = T, phase changes by 2π (360°).',
    relatedIds: ['osc-02-04', 'osc-01-04'],
    dimensions: '1'
  },
  {
    id: 'osc-02-06',
    name: 'Initial Displacement (Position at t = 0)',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Initial Conditions',
    type: 'equation',
    latex: 'x_0 = x(0) = A \\cos\\phi',
    description: 'The starting position of the particle at time t = 0 determined by amplitude and initial phase.',
    variables: [
      { symbol: 'x_0', meaning: 'Initial displacement', unit: '\\text{m}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: '\\phi', meaning: 'Initial phase', unit: '\\text{rad}' }
    ],
    validity: ['Cosine displacement formulation'],
    whenToUse: 'Connecting initial state to amplitude and phase.',
    examInsight: 'Knowing x_0 alone does NOT uniquely determine φ, because cosφ = x_0/A has two solutions in [0, 2π). You MUST know the sign of v_0 to fix the quadrant!',
    relatedIds: ['osc-02-07', 'osc-02-09', 'osc-02-10'],
    dimensions: '\\text{L}'
  },
  {
    id: 'osc-02-07',
    name: 'Initial Velocity (Velocity at t = 0)',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Initial Conditions',
    type: 'equation',
    latex: 'v_0 = v(0) = -A\\omega \\sin\\phi',
    description: 'The starting velocity of the particle at time t = 0 in cosine-representation SHM.',
    variables: [
      { symbol: 'v_0', meaning: 'Initial signed velocity', unit: '\\text{m/s}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: '\\phi', meaning: 'Initial phase', unit: '\\text{rad}' }
    ],
    validity: ['Cosine representation'],
    whenToUse: 'Setting up boundary conditions for the oscillator.',
    examInsight: 'Sign Trap: If the particle is released from rest at x_0 = A, then v_0 = 0 and φ = 0. If it starts from x_0 = 0 moving in positive direction, v_0 > 0 implies sinφ < 0, so φ = -π/2 or 3π/2.',
    relatedIds: ['osc-02-06', 'osc-02-09', 'osc-04-01'],
    dimensions: '\\text{L T}^{-1}'
  },
  {
    id: 'osc-02-08',
    name: 'Initial Acceleration (Acceleration at t = 0)',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Initial Conditions',
    type: 'equation',
    latex: 'a_0 = a(0) = -\\omega^2 x_0 = -A\\omega^2 \\cos\\phi',
    description: 'The instantaneous acceleration of the particle at t = 0, determined directly by initial position.',
    variables: [
      { symbol: 'a_0', meaning: 'Initial acceleration', unit: '\\text{m/s}^2' },
      { symbol: 'x_0', meaning: 'Initial displacement', unit: '\\text{m}' }
    ],
    validity: ['Directly follows from a = -ω²x at all times'],
    whenToUse: 'Deducing initial restoring force or acceleration.',
    examInsight: 'Initial acceleration depends strictly on initial displacement x_0, completely independent of initial velocity v_0!',
    relatedIds: ['osc-02-01', 'osc-02-06', 'osc-04-06'],
    dimensions: '\\text{L T}^{-2}'
  },
  {
    id: 'osc-02-09',
    name: 'Amplitude from Initial Conditions (Master Inverse Formula)',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Initial Conditions',
    type: 'core',
    latex: 'A = \\sqrt{x_0^2 + \\frac{v_0^2}{\\omega^2}}',
    description: 'Determines the total oscillation amplitude uniquely from known initial displacement x₀ and initial velocity v₀.',
    variables: [
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: 'x_0', meaning: 'Initial displacement', unit: '\\text{m}' },
      { symbol: 'v_0', meaning: 'Initial velocity', unit: '\\text{m/s}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' }
    ],
    validity: ['Linear SHM, \\omega > 0'],
    whenToUse: 'Essential exam formula when given initial position and velocity and asked to find amplitude.',
    examInsight: 'Derived from energy conservation or squaring and adding: (x_0)² + (v_0/ω)² = A²(cos²φ + sin²φ) = A²! Example: x_0 = 0.06 m, v_0 = -0.32 m/s, ω = 4 rad/s => A = √(0.06² + (-0.32/4)²) = √(0.0036 + 0.0064) = √0.01 = 0.1 m.',
    relatedIds: ['osc-02-06', 'osc-02-07', 'osc-02-10'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-02-10',
    name: 'Initial Phase from Initial Conditions (Quadrant-Aware)',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Initial Conditions',
    type: 'core',
    latex: '\\tan\\phi = -\\frac{v_0}{\\omega x_0}, \\qquad \\cos\\phi = \\frac{x_0}{A}, \\qquad \\sin\\phi = -\\frac{v_0}{A\\omega}',
    description: 'Calculates the initial phase angle φ from initial conditions, resolving the unique quadrant using both sine and cosine.',
    variables: [
      { symbol: '\\phi', meaning: 'Initial phase constant', unit: '\\text{rad}' },
      { symbol: 'x_0', meaning: 'Initial displacement', unit: '\\text{m}' },
      { symbol: 'v_0', meaning: 'Initial velocity', unit: '\\text{m/s}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' }
    ],
    validity: ['A > 0', '\\omega > 0'],
    whenToUse: 'Deducing the full analytical displacement equation from physical starting conditions.',
    examInsight: 'CRITICAL QUADRANT RULE: Do not use tanφ alone, because tan is ambiguous by π! Check signs: If x_0 > 0, φ is in Quad I or IV. If v_0 < 0, sinφ > 0, putting φ in Quad I. For x_0 = 0.06 m, v_0 = -0.32 m/s, ω = 4: cosφ = 0.6, sinφ = 0.8 => φ ≈ 0.927 rad (53.1°).',
    relatedIds: ['osc-02-06', 'osc-02-07', 'osc-02-09'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-02-11',
    name: 'Displacement at Extremes & Turning Points',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Kinematics of SHM',
    type: 'rule',
    latex: 'x = \\pm A \\iff v = 0 \\quad (\\text{Turning Points})',
    description: 'At the maximum positive and negative extremes, instantaneous velocity is momentarily zero as the particle reverses direction.',
    variables: [
      { symbol: 'x', meaning: 'Position', unit: '\\text{m}' },
      { symbol: 'v', meaning: 'Velocity', unit: '\\text{m/s}' }
    ],
    validity: ['Ideal SHM turning points'],
    whenToUse: 'Boundary condition checks.',
    examInsight: 'At x = ±A: Speed is minimum (|v| = 0), acceleration magnitude is maximum (|a| = Aω²), potential energy is maximum (U = E), and kinetic energy is zero (K = 0).',
    relatedIds: ['osc-01-06', 'osc-04-05', 'osc-06-08'],
    dimensions: '\\text{L}'
  },
  {
    id: 'osc-02-12',
    name: 'Displacement at Equilibrium Crossing',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Kinematics of SHM',
    type: 'rule',
    latex: 'x = 0 \\iff |v| = v_{\\text{max}} = A\\omega, \\quad a = 0',
    description: 'As the oscillating particle crosses the equilibrium point, acceleration is zero, restoring force is zero, and speed reaches its maximum possible value.',
    variables: [
      { symbol: 'x = 0', meaning: 'Equilibrium position', unit: '\\text{m}' }
    ],
    validity: ['All linear harmonic oscillators'],
    whenToUse: 'Equilibrium state analysis.',
    examInsight: 'At x = 0: Speed is maximum, acceleration is zero, restoring force is zero, potential energy is minimum (U = 0), and kinetic energy is maximum (K = E).',
    relatedIds: ['osc-01-07', 'osc-04-04', 'osc-06-07'],
    dimensions: '\\text{L}'
  },
  {
    id: 'osc-02-13',
    name: 'Isochronism of Linear SHM (Amplitude-Independence of Period)',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Physical Properties',
    type: 'rule',
    latex: '\\frac{dT}{dA} = 0 \\implies T \\text{ is strictly independent of amplitude } A',
    description: 'In linear SHM, the time period and frequency depend solely on system inertia (mass) and stiffness, completely independent of the oscillation amplitude.',
    variables: [
      { symbol: 'T', meaning: 'Period', unit: '\\text{s}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' }
    ],
    validity: [
      'Strictly valid for LINEAR restoring forces (F ∝ -x)',
      'Fails for nonlinear systems (e.g., simple pendulum at large angles where T increases with amplitude)'
    ],
    whenToUse: 'Deducing whether doubling amplitude changes period in ideal springs vs pendulums.',
    examInsight: 'If amplitude of a mass-spring system is doubled, its period remains UNCHANGED. The particle travels twice as far in one cycle (8A vs 4A), but moves twice as fast on average (v_max = 2Aω), taking the exact same time!',
    relatedIds: ['osc-01-02', 'osc-05-04', 'osc-07-27'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-02-14',
    name: 'Zero-Amplitude Limiting Case',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Boundary Cases',
    type: 'rule',
    latex: 'A = 0 \\implies x(t) = 0, \\; v(t) = 0, \\; a(t) = 0, \\; E = 0',
    description: 'When amplitude is zero, the oscillator remains permanently at rest at the equilibrium position.',
    variables: [
      { symbol: 'A = 0', meaning: 'Zero amplitude', unit: '\\text{m}' }
    ],
    validity: ['Trivial equilibrium solution'],
    whenToUse: 'Boundary case testing for simulation engines.',
    examInsight: 'Natural angular frequency ω = √(k/m) remains a property of the physical system even when A = 0 and the system is not visibly moving.',
    relatedIds: ['osc-01-06', 'osc-06-05'],
    dimensions: '1'
  },
  {
    id: 'osc-02-15',
    name: 'Horizontal Time Shift from Phase Constant',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Kinematics of SHM',
    type: 'equation',
    latex: 'x(t) = A \\cos\\left(\\omega (t - t_{\\text{shift}})\\right) \\implies t_{\\text{shift}} = -\\frac{\\phi}{\\omega}',
    description: 'An initial phase φ corresponds to a horizontal time-shift of the displacement-time waveform by an amount -φ/ω.',
    variables: [
      { symbol: 't_{\\text{shift}}', meaning: 'Time shift of wave peak', unit: '\\text{s}' },
      { symbol: '\\phi', meaning: 'Initial phase', unit: '\\text{rad}' }
    ],
    validity: ['Sinusoidal time translation'],
    whenToUse: 'Aligning experimental oscilloscope traces with analytical equations.',
    examInsight: 'Positive φ shifts the waveform to the left (earlier in time); negative φ shifts it to the right (delayed in time).',
    relatedIds: ['osc-02-02', 'osc-02-04'],
    dimensions: '\\text{T}'
  },
  {
    id: 'osc-02-16',
    name: 'General Linear Combination Form of SHM',
    module: 'Simple Harmonic Motion',
    moduleId: 2,
    category: 'Mathematical Representations',
    type: 'equation',
    latex: 'x(t) = B \\cos(\\omega t) + C \\sin(\\omega t), \\qquad A = \\sqrt{B^2 + C^2}, \\quad \\tan\\phi = -\\frac{C}{B}',
    description: 'Alternative linear combination of sine and cosine representing general SHM.',
    variables: [
      { symbol: 'B', meaning: 'Coefficient = x_0', unit: '\\text{m}' },
      { symbol: 'C', meaning: 'Coefficient = -v_0 / \\omega', unit: '\\text{m}' },
      { symbol: 'A', meaning: 'Total amplitude', unit: '\\text{m}' }
    ],
    validity: ['Linear differential equation superposition'],
    whenToUse: 'Solving initial value problems directly without trigonometric expansions.',
    examInsight: 'Notice that B = x(0) and C = v(0)/ω. Therefore A = √(B² + C²) identically matches √(x_0² + (v_0/ω)²)!',
    relatedIds: ['osc-02-02', 'osc-02-09'],
    dimensions: '\\text{L}'
  },

  // ── MODULE 03: SHM AND UNIFORM CIRCULAR MOTION ──
  {
    id: 'osc-03-01',
    name: 'Reference Circle (Auxiliary Circle) Radius and Amplitude',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Reference Circle',
    type: 'core',
    latex: 'R_{\\text{circle}} = A',
    description: 'The radius of the imaginary reference circle in uniform circular motion equals the amplitude A of the resulting projected simple harmonic motion.',
    variables: [
      { symbol: 'R_{\\text{circle}}', meaning: 'Radius of reference circle', unit: '\\text{m}' },
      { symbol: 'A', meaning: 'SHM amplitude', unit: '\\text{m}' }
    ],
    validity: ['Projection on any diameter'],
    whenToUse: 'Geometric representation of SHM using rotating phasors.',
    examInsight: 'Do NOT confuse the reference circle radius A with the physical spring radius or coil diameter! The reference circle is a purely mathematical construction.',
    relatedIds: ['osc-01-06', 'osc-03-02', 'osc-03-03'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-03-02',
    name: 'Angular Position of Reference Particle in UCM',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Reference Circle',
    type: 'equation',
    latex: '\\theta_{\\text{circle}}(t) = \\omega t + \\phi',
    description: 'A reference particle P rotates uniformly around the reference circle with constant angular speed ω, starting from angle φ at t = 0.',
    variables: [
      { symbol: '\\theta_{\\text{circle}}', meaning: 'Angular position on reference circle', unit: '\\text{rad}' },
      { symbol: '\\omega', meaning: 'Angular speed of UCM (rad/s)', unit: '\\text{rad/s}' },
      { symbol: '\\phi', meaning: 'Starting angular position at t = 0', unit: '\\text{rad}' }
    ],
    validity: ['Uniform circular motion (constant angular speed dθ/dt = ω)'],
    whenToUse: 'Tracking the rotating point in phasor diagrams.',
    examInsight: 'The angular position θ_circle(t) of the rotating point is IDENTICAL to the instantaneous phase ψ(t) of the projected SHM!',
    relatedIds: ['osc-02-04', 'osc-03-01', 'osc-03-03'],
    dimensions: '1'
  },
  {
    id: 'osc-03-03',
    name: 'Horizontal Diameter Projection (x-Axis SHM)',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Projections',
    type: 'core',
    latex: 'x(t) = A \\cos(\\omega t + \\phi)',
    description: 'The projection of the uniformly rotating particle onto the horizontal diameter executes pure simple harmonic motion.',
    variables: [
      { symbol: 'x(t)', meaning: 'Foot of the perpendicular on x-axis', unit: '\\text{m}' },
      { symbol: 'A', meaning: 'Circle radius', unit: '\\text{m}' }
    ],
    validity: ['Projection of UCM with radius A and angular velocity ω'],
    whenToUse: 'Connecting 2D circular motion to 1D linear oscillation.',
    examInsight: 'As the particle rotates uniformly with constant speed around the perimeter, its shadow moves back and forth along the diameter, accelerating toward the center and stopping at the edges!',
    relatedIds: ['osc-02-02', 'osc-03-01', 'osc-03-04'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-03-04',
    name: 'Vertical Diameter Projection (y-Axis SHM)',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Projections',
    type: 'equation',
    latex: 'y(t) = A \\sin(\\omega t + \\phi)',
    description: 'The projection of the uniformly rotating particle onto the vertical diameter also executes pure SHM, shifted by 90° relative to the horizontal projection.',
    variables: [
      { symbol: 'y(t)', meaning: 'Foot of the perpendicular on y-axis', unit: '\\text{m}' }
    ],
    validity: ['Vertical projection of UCM'],
    whenToUse: 'Analyzing 2D oscillations or Lissajous figures with identical frequencies.',
    examInsight: 'Together, x(t)² + y(t)² = A²(cos² + sin²) = A², confirming that uniform circular motion is the vector sum of two orthogonal SHMs of equal amplitude and 90° phase difference!',
    relatedIds: ['osc-02-03', 'osc-03-03'],
    dimensions: '\\text{L}'
  },
  {
    id: 'osc-03-05',
    name: 'Angular Frequency Equivalence in UCM and SHM',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Reference Circle',
    type: 'core',
    latex: '\\omega_{\\text{SHM}} = \\omega_{\\text{UCM}} = \\frac{2\\pi}{T}',
    description: 'The angular frequency of the projected SHM is identically equal to the constant angular velocity of the reference particle executing UCM.',
    variables: [
      { symbol: '\\omega_{\\text{SHM}}', meaning: 'SHM angular frequency', unit: '\\text{rad/s}' },
      { symbol: '\\omega_{\\text{UCM}}', meaning: 'UCM angular velocity', unit: '\\text{rad/s}' }
    ],
    validity: ['Universal correspondence'],
    whenToUse: 'Equating circular periods and oscillation periods.',
    examInsight: 'Both systems have the EXACT same time period T = 2π/ω.',
    relatedIds: ['osc-01-04', 'osc-03-02'],
    dimensions: '\\text{T}^{-1}'
  },
  {
    id: 'osc-03-06',
    name: 'Tangential Velocity of Reference Particle in UCM',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'UCM Kinematics',
    type: 'equation',
    latex: 'v_{\\text{UCM}} = A \\omega = \\text{constant}',
    description: 'The speed of the reference particle moving along the circular perimeter is strictly constant in time.',
    variables: [
      { symbol: 'v_{\\text{UCM}}', meaning: 'Linear speed of particle on circle', unit: '\\text{m/s}' },
      { symbol: 'A', meaning: 'Radius of circle', unit: '\\text{m}' },
      { symbol: '\\omega', meaning: 'Angular speed', unit: '\\text{rad/s}' }
    ],
    validity: ['Uniform circular motion'],
    whenToUse: 'Finding the maximum speed of the projected SHM.',
    examInsight: 'While v_UCM is constant along the perimeter, its horizontal projection v_x varies continuously between -Aω and +Aω!',
    relatedIds: ['osc-03-07', 'osc-04-04'],
    dimensions: '\\text{L T}^{-1}'
  },
  {
    id: 'osc-03-07',
    name: 'Projected Velocity Vector Component',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Projections',
    type: 'core',
    latex: 'v_x(t) = -v_{\\text{UCM}} \\sin(\\omega t + \\phi) = -A\\omega \\sin(\\omega t + \\phi)',
    description: 'The horizontal component of the tangential circular velocity vector equals the instantaneous velocity of the projected SHM.',
    variables: [
      { symbol: 'v_x(t)', meaning: 'Projected velocity on x-axis', unit: '\\text{m/s}' },
      { symbol: 'v_{\\text{UCM}}', meaning: 'Tangential velocity magnitude Aω', unit: '\\text{m/s}' }
    ],
    validity: ['Direction is tangent to circle: \\vec{v} points perpendicular to radius vector'],
    whenToUse: 'Geometric derivation of SHM velocity from reference circle.',
    examInsight: 'At top and bottom of circle: tangent velocity is purely horizontal (v_x = ±Aω, maximum speed). At left and right extremes: tangent velocity is purely vertical (v_x = 0, turning points).',
    relatedIds: ['osc-03-06', 'osc-04-01', 'osc-04-04'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-03-08',
    name: 'Centripetal Acceleration Magnitude in UCM',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'UCM Kinematics',
    type: 'equation',
    latex: 'a_{\\text{UCM}} = A \\omega^2 = \\frac{v_{\\text{UCM}}^2}{A} = \\text{constant}',
    description: 'The centripetal acceleration of the reference particle is constant in magnitude and points radially inwards toward the circle\'s center.',
    variables: [
      { symbol: 'a_{\\text{UCM}}', meaning: 'Centripetal acceleration magnitude', unit: '\\text{m/s}^2' }
    ],
    validity: ['Uniform circular motion'],
    whenToUse: 'Finding the maximum acceleration of projected SHM.',
    examInsight: 'The magnitude of UCM centripetal acceleration equals the MAXIMUM acceleration magnitude a_max of the projected SHM!',
    relatedIds: ['osc-03-09', 'osc-04-07'],
    dimensions: '\\text{L T}^{-2}'
  },
  {
    id: 'osc-03-09',
    name: 'Projected Acceleration Vector Component',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Projections',
    type: 'core',
    latex: 'a_x(t) = -a_{\\text{UCM}} \\cos(\\omega t + \\phi) = -A\\omega^2 \\cos(\\omega t + \\phi) = -\\omega^2 x(t)',
    description: 'The horizontal projection of the inward centripetal acceleration vector yields the SHM acceleration a = -ω²x identically.',
    variables: [
      { symbol: 'a_x(t)', meaning: 'Horizontal projected acceleration', unit: '\\text{m/s}^2' },
      { symbol: 'x(t)', meaning: 'Projected displacement', unit: '\\text{m}' }
    ],
    validity: ['Centripetal acceleration points toward (0,0)'],
    whenToUse: 'Geometric proof that circular projection satisfies a = -ω²x.',
    examInsight: 'Because the centripetal acceleration vector always points toward the center (0,0), its horizontal projection always points toward x = 0, producing the negative sign in a = -ω²x!',
    relatedIds: ['osc-02-01', 'osc-03-08', 'osc-04-06'],
    dimensions: '\\text{L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-03-10',
    name: 'Phase Difference Between Orthogonal Projections',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Projections',
    type: 'rule',
    latex: '\\Delta \\phi_{y-x} = \\frac{\\pi}{2} \\text{ rad} = 90^\\circ',
    description: 'The vertical projection y(t) leads or lags the horizontal projection x(t) by exactly a quarter-cycle (π/2 radians).',
    variables: [
      { symbol: '\\Delta \\phi', meaning: 'Phase difference', unit: '\\text{rad}' }
    ],
    validity: ['Circle projected onto orthogonal axes'],
    whenToUse: 'Phasor analysis and AC circuit analogy.',
    examInsight: 'When x reaches its positive extreme (+A), y is zero. When y reaches its extreme (+A), x is zero.',
    relatedIds: ['osc-03-03', 'osc-03-04'],
    dimensions: '1'
  },
  {
    id: 'osc-03-11',
    name: 'Reference Circle Turning Points Correspondence',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Reference Circle',
    type: 'rule',
    latex: '\\text{Circle points } (A, 0) \\text{ and } (-A, 0) \\iff \\text{SHM Turning Points } x = \\pm A',
    description: 'The intersections of the reference circle with the horizontal diameter correspond exactly to the turning points of the projected SHM.',
    variables: [
      { symbol: '(\\pm A, 0)', meaning: 'Coordinates on reference circle', unit: '\\text{m}' }
    ],
    validity: ['Horizontal projection'],
    whenToUse: 'Visualizing turning point velocities.',
    examInsight: 'At these points, the particle on the circle is moving purely vertically, so its horizontal speed component is momentarily zero.',
    relatedIds: ['osc-02-11', 'osc-03-01'],
    dimensions: '1'
  },
  {
    id: 'osc-03-12',
    name: 'Reference Circle Equilibrium Crossing Correspondence',
    module: 'SHM and Uniform Circular Motion',
    moduleId: 3,
    category: 'Reference Circle',
    type: 'rule',
    latex: '\\text{Circle points } (0, A) \\text{ and } (0, -A) \\iff \\text{SHM Equilibrium Crossing } x = 0',
    description: 'The top and bottom vertices of the reference circle project directly to the central equilibrium point x = 0.',
    variables: [
      { symbol: '(0, \\pm A)', meaning: 'Top and bottom of reference circle', unit: '\\text{m}' }
    ],
    validity: ['Horizontal projection'],
    whenToUse: 'Visualizing peak speed at equilibrium.',
    examInsight: 'At the top and bottom of the circle, the velocity vector is purely horizontal, meaning the projected particle has its maximum speed v_max = Aω.',
    relatedIds: ['osc-02-12', 'osc-03-06', 'osc-04-04'],
    dimensions: '1'
  },

  // ── MODULE 04: VELOCITY AND ACCELERATION IN SHM ──
  {
    id: 'osc-04-01',
    name: 'Instantaneous Velocity as a Function of Time',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Velocity Kinematics',
    type: 'core',
    latex: 'v(t) = \\frac{dx}{dt} = -A\\omega \\sin(\\omega t + \\phi) = A\\omega \\cos\\left(\\omega t + \\phi + \\frac{\\pi}{2}\\right)',
    description: 'The time derivative of displacement, revealing that velocity leads displacement by a phase angle of π/2 radians (90°).',
    variables: [
      { symbol: 'v(t)', meaning: 'Instantaneous signed velocity', unit: '\\text{m/s}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: '\\phi', meaning: 'Initial phase', unit: '\\text{rad}' }
    ],
    validity: ['All linear SHM trajectories'],
    whenToUse: 'Calculating velocity at a specified time t.',
    examInsight: 'Phase Lead: Velocity leads displacement by π/2. When displacement is zero, velocity is at a maximum magnitude; when displacement is at an extreme, velocity is zero.',
    relatedIds: ['osc-02-02', 'osc-04-02', 'osc-04-09'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-04-02',
    name: 'Velocity as a Function of Displacement (Master Velocity Equation)',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Velocity Kinematics',
    type: 'core',
    latex: 'v(x) = \\pm\\omega \\sqrt{A^2 - x^2}',
    description: 'Relates velocity directly to position x without requiring time t. Derived from sin² + cos² = 1 or mechanical energy conservation.',
    variables: [
      { symbol: 'v', meaning: 'Signed velocity (± indicates direction of motion)', unit: '\\text{m/s}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: 'x', meaning: 'Displacement (-A \\le x \\le +A)', unit: '\\text{m}' }
    ],
    validity: ['|x| <= A (inside physical oscillation boundaries)'],
    whenToUse: 'Primary equation when asked to find speed at a given displacement (e.g., at x = A/2).',
    examInsight: 'Sign Trap: At any given position between -A and +A, the particle can be moving to the right (+ sign) or to the left (- sign). Velocity is a vector with both signs possible!',
    relatedIds: ['osc-04-03', 'osc-04-04', 'osc-06-02'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-04-03',
    name: 'Squared Velocity-Displacement Relation',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Velocity Kinematics',
    type: 'equation',
    latex: 'v^2 = \\omega^2 (A^2 - x^2) \\iff \\frac{v^2}{\\omega^2} + x^2 = A^2',
    description: 'Quadratic relation between velocity squared and displacement squared.',
    variables: [
      { symbol: 'v^2', meaning: 'Squared speed', unit: '\\text{m}^2/\\text{s}^2' },
      { symbol: 'x^2', meaning: 'Squared displacement', unit: '\\text{m}^2' }
    ],
    validity: ['Valid throughout the oscillation'],
    whenToUse: 'Solving problems where speeds at two different positions (x_1, v_1) and (x_2, v_2) are given to find A and ω.',
    examInsight: 'High-Yield Formula for finding ω and A: Given speeds v_1 at x_1 and v_2 at x_2: \\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}, \\quad A = \\sqrt{\\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}.',
    relatedIds: ['osc-04-02', 'osc-04-04', 'osc-04-14'],
    dimensions: '\\text{L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-04-04',
    name: 'Maximum Speed in SHM',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Kinematics Extrema',
    type: 'core',
    latex: 'v_{\\text{max}} = A \\omega = \\frac{2\\pi A}{T} = 2\\pi f A',
    description: 'The maximum magnitude of velocity attained by an oscillating particle, occurring as it passes through the equilibrium position (x = 0).',
    variables: [
      { symbol: 'v_{\\text{max}}', meaning: 'Maximum speed', unit: '\\text{m/s}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: 'T', meaning: 'Time period', unit: '\\text{s}' }
    ],
    validity: ['Attained strictly at x = 0 (equilibrium)'],
    whenToUse: 'Finding peak speed or relating amplitude to period.',
    examInsight: 'If amplitude is doubled at constant frequency: v_max doubles. If period is halved at constant amplitude: v_max doubles.',
    relatedIds: ['osc-04-02', 'osc-04-05', 'osc-04-07'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-04-05',
    name: 'Speed at Turning Points',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Kinematics Extrema',
    type: 'rule',
    latex: 'v(x = \\pm A) = 0',
    description: 'Speed is momentarily zero at both extreme turning points of the motion.',
    variables: [
      { symbol: 'x = \\pm A', meaning: 'Turning points', unit: '\\text{m}' }
    ],
    validity: ['At turning points of all 1D oscillations'],
    whenToUse: 'Boundary condition calculations.',
    examInsight: 'Zero velocity does NOT mean zero acceleration! At turning points, acceleration is at its MAXIMUM possible value.',
    relatedIds: ['osc-02-11', 'osc-04-07'],
    dimensions: '\\text{L T}^{-1}'
  },
  {
    id: 'osc-04-06',
    name: 'Instantaneous Acceleration as a Function of Time',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Acceleration Kinematics',
    type: 'core',
    latex: 'a(t) = \\frac{dv}{dt} = -A\\omega^2 \\cos(\\omega t + \\phi) = A\\omega^2 \\cos(\\omega t + \\phi + \\pi)',
    description: 'The second derivative of displacement with respect to time. Proves that acceleration is exactly π radians (180°) out of phase with displacement.',
    variables: [
      { symbol: 'a(t)', meaning: 'Instantaneous acceleration', unit: '\\text{m/s}^2' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' }
    ],
    validity: ['All ideal linear SHM'],
    whenToUse: 'Finding acceleration at a specified instant t.',
    examInsight: 'Notice the phase shift of π (180°): when x is positive, a is negative; when x is negative, a is positive.',
    relatedIds: ['osc-02-02', 'osc-04-07', 'osc-04-10'],
    dimensions: '\\text{L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-04-07',
    name: 'Maximum Acceleration Magnitude in SHM',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Kinematics Extrema',
    type: 'core',
    latex: 'a_{\\text{max}} = A \\omega^2 = \\frac{4\\pi^2 A}{T^2} = \\frac{v_{\\text{max}}^2}{A} = \\omega v_{\\text{max}}',
    description: 'The maximum magnitude of acceleration, attained at the extreme turning points (x = ±A).',
    variables: [
      { symbol: 'a_{\\text{max}}', meaning: 'Maximum acceleration magnitude', unit: '\\text{m/s}^2' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' }
    ],
    validity: ['Attained at x = +A (a = -Aω²) and x = -A (a = +Aω²)'],
    whenToUse: 'Finding peak inertial force (F_inertial = m a_max) or maximum restoring acceleration.',
    examInsight: 'High-Yield Link: \\frac{a_{\\text{max}}}{v_{\\text{max}}} = \\frac{A\\omega^2}{A\\omega} = \\omega. Dividing maximum acceleration by maximum speed gives angular frequency directly!',
    relatedIds: ['osc-04-04', 'osc-04-06', 'osc-05-08'],
    dimensions: '\\text{L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-04-08',
    name: 'Acceleration at Equilibrium Position',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Kinematics Extrema',
    type: 'rule',
    latex: 'a(x = 0) = 0',
    description: 'Acceleration is zero at the equilibrium position where the net restoring force vanishes.',
    variables: [
      { symbol: 'x = 0', meaning: 'Equilibrium', unit: '\\text{m}' }
    ],
    validity: ['Follows from a = -ω²(0) = 0'],
    whenToUse: 'Equilibrium checks.',
    examInsight: 'Zero acceleration does NOT mean zero speed! Speed is maximum at this exact instant.',
    relatedIds: ['osc-02-12', 'osc-04-04'],
    dimensions: '\\text{L T}^{-2}'
  },
  {
    id: 'osc-04-09',
    name: 'Phase Difference: Velocity vs Displacement',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Phase Relationships',
    type: 'core',
    latex: '\\Delta \\phi_{v-x} = +\\frac{\\pi}{2} \\text{ rad} = +90^\\circ \\quad (v \\text{ leads } x \\text{ by } \\pi/2)',
    description: 'The velocity sinusoid leads the displacement sinusoid by a quarter of a cycle (90° or π/2 radians).',
    variables: [
      { symbol: '\\Delta \\phi_{v-x}', meaning: 'Phase lead of velocity over displacement', unit: '\\text{rad}' }
    ],
    validity: ['Linear harmonic oscillators'],
    whenToUse: 'Interpreting x-t and v-t graph shifts.',
    examInsight: 'Velocity peaks one quarter-period (T/4) before displacement reaches its peak.',
    relatedIds: ['osc-04-01', 'osc-04-10', 'osc-04-11'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-04-10',
    name: 'Phase Difference: Acceleration vs Displacement',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Phase Relationships',
    type: 'core',
    latex: '\\Delta \\phi_{a-x} = \\pi \\text{ rad} = 180^\\circ \\quad (a \\text{ and } x \\text{ are in opposite phase})',
    description: 'Acceleration is exactly in opposite phase (antiphase) to displacement, reflected mathematically by the minus sign in a = -ω²x.',
    variables: [
      { symbol: '\\Delta \\phi_{a-x}', meaning: 'Phase difference', unit: '\\text{rad}' }
    ],
    validity: ['Defining property of SHM'],
    whenToUse: 'Connecting displacement crests to acceleration troughs.',
    examInsight: 'When displacement is a maximum positive (+A), acceleration is a maximum negative (-Aω²).',
    relatedIds: ['osc-02-01', 'osc-04-06', 'osc-04-09'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-04-11',
    name: 'Phase Difference: Acceleration vs Velocity',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Phase Relationships',
    type: 'core',
    latex: '\\Delta \\phi_{a-v} = +\\frac{\\pi}{2} \\text{ rad} = +90^\\circ \\quad (a \\text{ leads } v \\text{ by } \\pi/2)',
    description: 'Acceleration leads velocity by π/2 radians (90°).',
    variables: [
      { symbol: '\\Delta \\phi_{a-v}', meaning: 'Phase difference', unit: '\\text{rad}' }
    ],
    validity: ['Universal derivative relationship: dv/dt leads v by π/2'],
    whenToUse: 'Complete phase cycle comparison.',
    examInsight: 'Phase order: a leads v by π/2; v leads x by π/2; therefore a leads x by π.',
    relatedIds: ['osc-04-09', 'osc-04-10'],
    dimensions: '1'
  },
  {
    id: 'osc-04-12',
    name: 'Time-Averaged Velocity over Full Period',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Averages',
    type: 'equation',
    latex: '\\langle v \\rangle = \\frac{1}{T} \\int_0^T v(t) \\, dt = 0',
    description: 'The time average of velocity over any integer number of complete cycles is identically zero.',
    variables: [
      { symbol: '\\langle v \\rangle', meaning: 'Time-averaged velocity', unit: '\\text{m/s}' }
    ],
    validity: ['Integral of sine over a full period is zero'],
    whenToUse: 'Full-cycle average values.',
    examInsight: 'Equal forward and backward velocities cancel out completely in the integral.',
    relatedIds: ['osc-01-10', 'osc-04-13'],
    dimensions: '\\text{L T}^{-1}'
  },
  {
    id: 'osc-04-13',
    name: 'Time-Averaged Acceleration over Full Period',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Averages',
    type: 'equation',
    latex: '\\langle a \\rangle = \\frac{1}{T} \\int_0^T a(t) \\, dt = 0',
    description: 'The time average of acceleration over any integer number of complete cycles is identically zero.',
    variables: [
      { symbol: '\\langle a \\rangle', meaning: 'Time-averaged acceleration', unit: '\\text{m/s}^2' }
    ],
    validity: ['Integral of cosine over full period is zero'],
    whenToUse: 'Full-cycle dynamic averages.',
    examInsight: 'Equal positive and negative restoring forces average to zero over a complete period.',
    relatedIds: ['osc-04-06', 'osc-04-12'],
    dimensions: '\\text{L T}^{-2}'
  },
  {
    id: 'osc-04-14',
    name: 'SHM Phase-Space Trajectory (v-x Ellipse)',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Phase Space',
    type: 'equation',
    latex: '\\frac{x^2}{A^2} + \\frac{v^2}{(A\\omega)^2} = 1',
    description: 'On a phase-space plot of velocity versus displacement, the trajectory of an ideal harmonic oscillator traces a closed ellipse.',
    variables: [
      { symbol: 'x', meaning: 'Displacement (semi-major axis = A)', unit: '\\text{m}' },
      { symbol: 'v', meaning: 'Velocity (semi-minor axis = Aω)', unit: '\\text{m/s}' }
    ],
    validity: ['Conservative undamped SHM, A > 0, \\omega > 0'],
    whenToUse: 'Phase-space orbital analysis and state space representations.',
    examInsight: 'The direction of motion in the v-x phase space is strictly CLOCKWISE: when x > 0 and v > 0, position increases until v reverses, taking the point into the lower half-plane (v < 0). If axes are normalized to x and v/ω, the ellipse becomes a perfect circle of radius A!',
    relatedIds: ['osc-04-02', 'osc-04-03', 'osc-06-03'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-04-15',
    name: 'Acceleration-Displacement (a-x) Linear Profile',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Graphical Profiles',
    type: 'rule',
    latex: 'a(x) = -\\omega^2 x \\implies \\text{Straight line through } (0,0) \\text{ with slope } m = -\\omega^2',
    description: 'A plot of acceleration versus displacement is a straight line passing through the origin with negative slope equal to -ω².',
    variables: [
      { symbol: 'a', meaning: 'Acceleration', unit: '\\text{m/s}^2' },
      { symbol: 'x', meaning: 'Displacement', unit: '\\text{m}' },
      { symbol: '-\\omega^2', meaning: 'Slope of graph', unit: '\\text{s}^{-2}' }
    ],
    validity: ['Defining signature of linear SHM'],
    whenToUse: 'Extracting angular frequency from experimental a-x graphs.',
    examInsight: 'Slope = -ω² = -4π²f² = -4π²/T². The steeper the negative slope, the higher the frequency of the oscillator!',
    relatedIds: ['osc-02-01', 'osc-04-06'],
    dimensions: '\\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-04-16',
    name: 'Velocity-Acceleration Direct Relation',
    module: 'Velocity and Acceleration in SHM',
    moduleId: 4,
    category: 'Kinematics of SHM',
    type: 'equation',
    latex: '\\frac{v^2}{\\omega^2} + \\frac{a^2}{\\omega^4} = A^2 \\iff v^2 + \\frac{a^2}{\\omega^2} = v_{\\text{max}}^2',
    description: 'Direct coupling between instantaneous velocity and instantaneous acceleration in SHM.',
    variables: [
      { symbol: 'v', meaning: 'Velocity', unit: '\\text{m/s}' },
      { symbol: 'a', meaning: 'Acceleration', unit: '\\text{m/s}^2' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' }
    ],
    validity: ['Follows from x = -a/ω² substituted into v² = ω²(A² - x²)'],
    whenToUse: 'Finding speed when acceleration is given without knowing displacement.',
    examInsight: 'When acceleration is zero (equilibrium), speed is maximum: v = v_max. When speed is zero (turning points), acceleration is maximum: a = a_max.',
    relatedIds: ['osc-04-03', 'osc-04-06'],
    dimensions: '\\text{L}^2 \\text{T}^{-2}'
  },

  // ── MODULE 05: FORCE LAW FOR SHM ──
  {
    id: 'osc-05-01',
    name: 'Linear Restoring Force Law (Hooke\'s Law for SHM)',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Force Laws',
    type: 'core',
    latex: 'F = -m\\omega^2 x = -k x',
    description: 'The net force acting on the particle is directly proportional to displacement from equilibrium and directed toward the equilibrium position.',
    variables: [
      { symbol: 'F', meaning: 'Net restoring force', unit: '\\text{N}' },
      { symbol: 'k', meaning: 'Force constant (spring stiffness)', unit: '\\text{N/m}' },
      { symbol: 'x', meaning: 'Displacement from equilibrium', unit: '\\text{m}' },
      { symbol: 'm', meaning: 'Oscillating mass', unit: '\\text{kg}' }
    ],
    validity: [
      'Hooke\'s law regime (within elastic limit)',
      'x measured from equilibrium position'
    ],
    whenToUse: 'Establishing the dynamics of mass-spring systems.',
    examInsight: 'The minus sign is mathematically essential! It signifies that the force is RESTORING: it always acts in the direction opposite to displacement to pull the mass back to equilibrium.',
    relatedIds: ['osc-02-01', 'osc-05-02', 'osc-05-03'],
    dimensions: '\\text{M L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-05-02',
    name: 'Force Constant / Spring Stiffness Identification',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Force Laws',
    type: 'core',
    latex: 'k = m\\omega^2 \\iff \\omega = \\sqrt{\\frac{k}{m}}',
    description: 'Relates spring stiffness k and oscillating mass m directly to the natural angular frequency of the oscillator.',
    variables: [
      { symbol: 'k', meaning: 'Spring constant / effective stiffness', unit: '\\text{N/m (kg/s}^2\\text{)}' },
      { symbol: 'm', meaning: 'Oscillating mass', unit: '\\text{kg}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' }
    ],
    validity: ['Linear elastic restoring force, m > 0, k > 0'],
    whenToUse: 'Calculate natural frequency from spring constant and mass.',
    examInsight: 'Notice the dimensions of spring constant k: N/m = (kg m/s²)/m = kg/s² = [M T⁻²]. It does NOT have dimensions of force!',
    relatedIds: ['osc-05-01', 'osc-05-03', 'osc-05-04'],
    dimensions: '\\text{M T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-05-03',
    name: 'Angular Frequency of Mass-Spring Oscillator',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Spring Oscillators',
    type: 'core',
    latex: '\\omega = \\sqrt{\\frac{k}{m}}',
    description: 'The natural angular frequency of an ideal undamped mass-spring oscillator.',
    variables: [
      { symbol: '\\omega', meaning: 'Natural angular frequency', unit: '\\text{rad/s}' },
      { symbol: 'k', meaning: 'Spring stiffness', unit: '\\text{N/m}' },
      { symbol: 'm', meaning: 'Mass attached to spring', unit: '\\text{kg}' }
    ],
    validity: ['Massless spring, no damping, linear elastic response'],
    whenToUse: 'Fundamental equation for spring oscillators.',
    examInsight: 'Stiffness increases frequency (ω ∝ √k); inertia decreases frequency (ω ∝ 1/√m).',
    relatedIds: ['osc-05-02', 'osc-05-04', 'osc-05-05'],
    dimensions: '\\text{T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-05-04',
    name: 'Time Period of Mass-Spring Oscillator (Master Formula)',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Spring Oscillators',
    type: 'core',
    latex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}',
    description: 'The definitive formula for the oscillation period of a mass m attached to an ideal spring of stiffness k.',
    variables: [
      { symbol: 'T', meaning: 'Time period', unit: '\\text{s}' },
      { symbol: 'm', meaning: 'Mass', unit: '\\text{kg}' },
      { symbol: 'k', meaning: 'Spring constant', unit: '\\text{N/m}' }
    ],
    validity: [
      'Massless ideal spring (spring mass m_s << m)',
      'Horizontal or vertical orientation under linear elasticity'
    ],
    whenToUse: 'Primary formula for calculating spring oscillator period.',
    examInsight: 'If mass is quadrupled (m_2 = 4m_1), period doubles (T_2 = 2T_1). If stiffness is quadrupled (k_2 = 4k_1), period halves (T_2 = T_1/2).',
    relatedIds: ['osc-05-03', 'osc-05-05', 'osc-05-06'],
    dimensions: '\\text{T}',
    isHighYield: true
  },
  {
    id: 'osc-05-05',
    name: 'Frequency of Mass-Spring Oscillator',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Spring Oscillators',
    type: 'equation',
    latex: 'f = \\frac{1}{2\\pi} \\sqrt{\\frac{k}{m}}',
    description: 'The natural cyclical frequency in Hertz for an ideal mass-spring oscillator.',
    variables: [
      { symbol: 'f', meaning: 'Frequency', unit: '\\text{Hz}' },
      { symbol: 'k', meaning: 'Spring constant', unit: '\\text{N/m}' },
      { symbol: 'm', meaning: 'Mass', unit: '\\text{kg}' }
    ],
    validity: ['m > 0, k > 0'],
    whenToUse: 'Calculate oscillations per second.',
    examInsight: 'Reciprocal of time period T.',
    relatedIds: ['osc-05-04', 'osc-01-03'],
    dimensions: '\\text{T}^{-1}'
  },
  {
    id: 'osc-05-06',
    name: 'Spring Stiffness from Measured Period and Mass',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Inversion Relations',
    type: 'equation',
    latex: 'k = \\frac{4\\pi^2 m}{T^2}',
    description: 'Deduces the spring constant from measured period T and known oscillating mass m.',
    variables: [
      { symbol: 'k', meaning: 'Spring constant', unit: '\\text{N/m}' },
      { symbol: 'm', meaning: 'Mass', unit: '\\text{kg}' },
      { symbol: 'T', meaning: 'Measured period', unit: '\\text{s}' }
    ],
    validity: ['Standard laboratory dynamic measurement method'],
    whenToUse: 'Determining spring stiffness dynamically.',
    examInsight: 'Dynamic method is more accurate than static extension because it eliminates zero-offset calibration errors.',
    relatedIds: ['osc-05-04', 'osc-05-07'],
    dimensions: '\\text{M T}^{-2}'
  },
  {
    id: 'osc-05-07',
    name: 'Oscillating Mass from Measured Period and Stiffness',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Inversion Relations',
    type: 'equation',
    latex: 'm = \\frac{k T^2}{4\\pi^2}',
    description: 'Calculates the unknown inertial mass of an object from its oscillation period in a spring setup.',
    variables: [
      { symbol: 'm', meaning: 'Inertial mass', unit: '\\text{kg}' },
      { symbol: 'k', meaning: 'Spring stiffness', unit: '\\text{N/m}' },
      { symbol: 'T', meaning: 'Period', unit: '\\text{s}' }
    ],
    validity: ['Inertial mass balance principle'],
    whenToUse: 'Spaceflight inertial mass measurement (where gravity is zero and scales fail!).',
    examInsight: 'Astronauts measure their body mass in microgravity aboard the ISS using an oscillating body-mass measurement device based directly on this equation!',
    relatedIds: ['osc-05-04', 'osc-05-06'],
    dimensions: '\\text{M}'
  },
  {
    id: 'osc-05-08',
    name: 'Maximum Restoring Force Magnitude',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Force Extrema',
    type: 'core',
    latex: 'F_{\\text{max}} = k A = m \\omega^2 A = m a_{\\text{max}}',
    description: 'The maximum magnitude of the restoring force, experienced at the extreme turning points x = ±A.',
    variables: [
      { symbol: 'F_{\\text{max}}', meaning: 'Maximum restoring force', unit: '\\text{N}' },
      { symbol: 'k', meaning: 'Spring constant', unit: '\\text{N/m}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' }
    ],
    validity: ['Occurs at x = ±A'],
    whenToUse: 'Mechanical stress calculations on spring coils and attachments.',
    examInsight: 'At equilibrium x = 0, restoring force is ZERO. At extremes x = ±A, restoring force is MAXIMUM.',
    relatedIds: ['osc-04-07', 'osc-05-01'],
    dimensions: '\\text{M L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-05-09',
    name: 'Mass Scaling of Spring Period',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Proportionalities',
    type: 'rule',
    latex: 'T \\propto \\sqrt{m} \\implies \\frac{T_2}{T_1} = \\sqrt{\\frac{m_2}{m_1}}',
    description: 'For a given spring, period scales with the square root of the attached mass.',
    variables: [
      { symbol: 'T', meaning: 'Period', unit: '\\text{s}' },
      { symbol: 'm', meaning: 'Mass', unit: '\\text{kg}' }
    ],
    validity: ['Constant spring stiffness k'],
    whenToUse: 'Predicting period changes when mass is added or detached.',
    examInsight: 'Doubling the mass increases the period by √2 ≈ 1.414 times (NOT 2 times!).',
    relatedIds: ['osc-05-04', 'osc-05-10'],
    dimensions: '1'
  },
  {
    id: 'osc-05-10',
    name: 'Stiffness Scaling of Spring Period',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Proportionalities',
    type: 'rule',
    latex: 'T \\propto \\frac{1}{\\sqrt{k}} \\implies \\frac{T_2}{T_1} = \\sqrt{\\frac{k_1}{k_2}}',
    description: 'For a given mass, period is inversely proportional to the square root of spring stiffness.',
    variables: [
      { symbol: 'T', meaning: 'Period', unit: '\\text{s}' },
      { symbol: 'k', meaning: 'Stiffness', unit: '\\text{N/m}' }
    ],
    validity: ['Constant mass m'],
    whenToUse: 'Predicting period changes when replacing springs or combining springs.',
    examInsight: 'A stiffer spring (larger k) snaps back faster, producing a shorter time period.',
    relatedIds: ['osc-05-04', 'osc-05-09'],
    dimensions: '1'
  },
  {
    id: 'osc-05-11',
    name: 'Period Ratio for Two Arbitrary Spring Oscillators',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Scaling Relations',
    type: 'equation',
    latex: '\\frac{T_2}{T_1} = \\sqrt{\\frac{m_2}{m_1} \\cdot \\frac{k_1}{k_2}}',
    description: 'General scaling formula comparing the periods of two different spring-mass oscillators.',
    variables: [
      { symbol: 'T_1, T_2', meaning: 'Periods', unit: '\\text{s}' },
      { symbol: 'm_1, m_2', meaning: 'Masses', unit: '\\text{kg}' },
      { symbol: 'k_1, k_2', meaning: 'Spring constants', unit: '\\text{N/m}' }
    ],
    validity: ['Ideal linear spring oscillators'],
    whenToUse: 'Comparative ratio problems in exams.',
    examInsight: 'If m_2 = 2m_1 and k_2 = 8k_1: T_2/T_1 = √(2/8) = √(1/4) = 1/2.',
    relatedIds: ['osc-05-04', 'osc-05-09', 'osc-05-10'],
    dimensions: '1'
  },
  {
    id: 'osc-05-12',
    name: 'Vertical Spring Equilibrium (Static Extension)',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Vertical Springs',
    type: 'core',
    latex: '\\Delta L_{\\text{eq}} = y_0 = \\frac{m g}{k} \\iff k \\Delta L_{\\text{eq}} = m g',
    description: 'When a mass m hangs vertically from an ideal spring, gravity extends the spring by ΔL_eq to reach the new stable equilibrium position.',
    variables: [
      { symbol: '\\Delta L_{\\text{eq}}', meaning: 'Static extension from unstretched natural length', unit: '\\text{m}' },
      { symbol: 'm', meaning: 'Hanging mass', unit: '\\text{kg}' },
      { symbol: 'g', meaning: 'Gravitational acceleration (9.8 m/s²)', unit: '\\text{m/s}^2' },
      { symbol: 'k', meaning: 'Spring constant', unit: '\\text{N/m}' }
    ],
    validity: ['Static equilibrium in vertical gravity field'],
    whenToUse: 'Finding the new equilibrium position for vertical oscillations.',
    examInsight: 'At this shifted equilibrium, spring tension kΔL_eq exactly balances gravitational weight mg. Net force is zero.',
    relatedIds: ['osc-01-07', 'osc-05-13'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-05-13',
    name: 'Vertical Spring-Mass Oscillation Period (Gravity Independence)',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Vertical Springs',
    type: 'core',
    latex: 'T = 2\\pi \\sqrt{\\frac{m}{k}} = 2\\pi \\sqrt{\\frac{\\Delta L_{\\text{eq}}}{g}}',
    description: 'The oscillation period of an ideal vertical spring-mass system is IDENTICAL to the horizontal period. Gravity shifts the equilibrium position but does NOT alter the period!',
    variables: [
      { symbol: 'T', meaning: 'Time period', unit: '\\text{s}' },
      { symbol: '\\Delta L_{\\text{eq}}', meaning: 'Static extension mg/k', unit: '\\text{m}' }
    ],
    validity: ['Constant gravity, linear elastic spring'],
    whenToUse: 'Proving that vertical springs oscillate with the exact same period as horizontal springs.',
    examInsight: 'MAJOR IISER TRAP: "Does the period of a vertical spring-mass oscillator change if taken to the Moon?" NO! T = 2π√(m/k). Neither m nor k depends on gravity. The static extension ΔL_eq = mg/k decreases, but T remains EXACTLY THE SAME!',
    relatedIds: ['osc-05-04', 'osc-05-12', 'osc-07-09'],
    dimensions: '\\text{T}',
    isHighYield: true
  },
  {
    id: 'osc-05-14',
    name: 'Parallel Spring Combination (Effective Stiffness)',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Spring Combinations',
    type: 'core',
    latex: 'k_{\\text{eff}} = k_1 + k_2 + \\dots + k_N, \\qquad T = 2\\pi \\sqrt{\\frac{m}{k_1 + k_2}}',
    description: 'When springs are connected in parallel, both undergo the same displacement x. The restoring forces add up, making the system stiffer.',
    variables: [
      { symbol: 'k_{\\text{eff}}', meaning: 'Effective spring constant', unit: '\\text{N/m}' },
      { symbol: 'k_1, k_2', meaning: 'Individual spring constants', unit: '\\text{N/m}' }
    ],
    validity: ['Springs undergo identical displacement x'],
    whenToUse: 'Mass supported by two or more parallel springs.',
    examInsight: 'Parallel springs always result in k_eff > k_1 and k_eff > k_2. The system is stiffer, so period is SHORTER.',
    relatedIds: ['osc-05-04', 'osc-05-15'],
    dimensions: '\\text{M T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-05-15',
    name: 'Series Spring Combination (Effective Stiffness)',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Spring Combinations',
    type: 'core',
    latex: '\\frac{1}{k_{\\text{eff}}} = \\frac{1}{k_1} + \\frac{1}{k_2} \\implies k_{\\text{eff}} = \\frac{k_1 k_2}{k_1 + k_2}, \\qquad T = 2\\pi \\sqrt{\\frac{m(k_1 + k_2)}{k_1 k_2}}',
    description: 'When springs are connected end-to-end in series, both experience the same tension force F, while their displacements add up.',
    variables: [
      { symbol: 'k_{\\text{eff}}', meaning: 'Effective spring constant in series', unit: '\\text{N/m}' }
    ],
    validity: ['Axially connected springs carrying identical force'],
    whenToUse: 'Mass attached to two or more springs end-to-end.',
    examInsight: 'Series springs always result in k_eff < k_1 and k_eff < k_2. The system is softer, so period is LONGER.',
    relatedIds: ['osc-05-04', 'osc-05-14'],
    dimensions: '\\text{M T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-05-16',
    name: 'Cutting a Spring (Inverse Length Relationship)',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Spring Properties',
    type: 'core',
    latex: 'k \\cdot L = \\text{constant} \\implies k \\propto \\frac{1}{L}',
    description: 'The spring constant of a uniform spring is inversely proportional to its natural length L.',
    variables: [
      { symbol: 'k', meaning: 'Spring constant', unit: '\\text{N/m}' },
      { symbol: 'L', meaning: 'Natural length of spring', unit: '\\text{m}' }
    ],
    validity: ['Uniform helical spring cut into pieces'],
    whenToUse: 'Problems where a spring of constant k is cut into ratio 1:2 or halved.',
    examInsight: 'If a spring is cut into two equal halves (L/2), each half has stiffness 2k! If cut into n equal parts, each part has stiffness nk.',
    relatedIds: ['osc-05-02', 'osc-05-14', 'osc-05-15'],
    dimensions: '\\text{M L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-05-17',
    name: 'Small-Displacement Restoring Force Linearization',
    module: 'Force Law for SHM',
    moduleId: 5,
    category: 'Small Oscillations',
    type: 'theorem',
    latex: 'k_{\\text{eff}} = -\\left.\\frac{dF}{dx}\\right|_{x_{\\text{eq}}} = \\left.\\frac{d^2U}{dx^2}\\right|_{x_{\\text{eq}}} \\implies \\omega \\approx \\sqrt{\\frac{k_{\\text{eff}}}{m}}',
    description: 'Any smooth conservative potential with a stable minimum (d²U/dx² > 0) produces approximately simple harmonic motion for sufficiently small displacements.',
    variables: [
      { symbol: 'k_{\\text{eff}}', meaning: 'Effective stiffness at equilibrium', unit: '\\text{N/m}' },
      { symbol: 'U(x)', meaning: 'Potential energy function', unit: '\\text{J}' }
    ],
    validity: ['Taylor expansion near stable equilibrium: U(x) ≈ U(x_eq) + ½ U\'\'(x_eq)(x-x_eq)²'],
    whenToUse: 'Finding frequency of small oscillations for atoms in molecules (Lennard-Jones), floating cylinders, or curved bowls.',
    examInsight: 'This is why SHM is the most important model in all of physics: virtually ANY system oscillating about a stable equilibrium behaves as an ideal harmonic oscillator for small amplitudes!',
    relatedIds: ['osc-01-07', 'osc-05-01', 'osc-06-04'],
    dimensions: '\\text{M T}^{-2}',
    isHighYield: true
  },

  // ── MODULE 06: ENERGY IN SIMPLE HARMONIC MOTION ──
  {
    id: 'osc-06-01',
    name: 'Instantaneous Kinetic Energy in SHM',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Kinetic Energy',
    type: 'core',
    latex: 'K = \\frac{1}{2} m v^2',
    description: 'The mechanical kinetic energy possessed by the oscillating particle due to its instantaneous velocity.',
    variables: [
      { symbol: 'K', meaning: 'Kinetic energy', unit: '\\text{J}' },
      { symbol: 'm', meaning: 'Mass', unit: '\\text{kg}' },
      { symbol: 'v', meaning: 'Instantaneous velocity', unit: '\\text{m/s}' }
    ],
    validity: ['Non-relativistic speeds (v << c)'],
    whenToUse: 'Base definition of kinetic energy.',
    examInsight: 'K >= 0 ALWAYS. Kinetic energy can never be negative.',
    relatedIds: ['osc-04-01', 'osc-06-02', 'osc-06-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-06-02',
    name: 'Kinetic Energy as a Function of Displacement',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Kinetic Energy',
    type: 'core',
    latex: 'K(x) = \\frac{1}{2} m \\omega^2 (A^2 - x^2) = \\frac{1}{2} k (A^2 - x^2)',
    description: 'Expresses kinetic energy directly as an inverted parabolic function of displacement x.',
    variables: [
      { symbol: 'K(x)', meaning: 'Kinetic energy at position x', unit: '\\text{J}' },
      { symbol: 'k', meaning: 'mω² (spring constant)', unit: '\\text{N/m}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: 'x', meaning: 'Displacement from equilibrium', unit: '\\text{m}' }
    ],
    validity: ['-A <= x <= +A'],
    whenToUse: 'Calculating kinetic energy at a given position without needing time.',
    examInsight: 'K(x) is a downward-opening parabola with maximum at x = 0 (K_max = ½kA²) and roots at x = ±A (K = 0).',
    relatedIds: ['osc-04-02', 'osc-06-04', 'osc-06-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-06-03',
    name: 'Kinetic Energy as a Function of Time',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Kinetic Energy',
    type: 'equation',
    latex: 'K(t) = \\frac{1}{2} m A^2 \\omega^2 \\sin^2(\\omega t + \\phi) = \\frac{1}{2} k A^2 \\sin^2(\\omega t + \\phi)',
    description: 'Kinetic energy variation with time, oscillating between 0 and ½kA².',
    variables: [
      { symbol: 'K(t)', meaning: 'Kinetic energy at time t', unit: '\\text{J}' }
    ],
    validity: ['Cosine displacement formulation x = A cos(ωt + φ)'],
    whenToUse: 'Time-dependent energy analysis.',
    examInsight: 'Notice the sin² term: because sin²(θ) = ½(1 - cos2θ), kinetic energy oscillates with angular frequency 2ω, NOT ω!',
    relatedIds: ['osc-04-01', 'osc-06-02', 'osc-06-15'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}'
  },
  {
    id: 'osc-06-04',
    name: 'Potential Energy as a Function of Displacement',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Potential Energy',
    type: 'core',
    latex: 'U(x) = \\frac{1}{2} k x^2 = \\frac{1}{2} m \\omega^2 x^2',
    description: 'Elastic or effective quadratic potential energy stored in the oscillator at displacement x, choosing U = 0 at equilibrium x = 0.',
    variables: [
      { symbol: 'U(x)', meaning: 'Potential energy at displacement x', unit: '\\text{J}' },
      { symbol: 'k', meaning: 'Spring constant mω²', unit: '\\text{N/m}' },
      { symbol: 'x', meaning: 'Displacement from equilibrium', unit: '\\text{m}' }
    ],
    validity: ['U = 0 reference chosen at equilibrium position x = 0'],
    whenToUse: 'Calculate potential energy stored at position x.',
    examInsight: 'U(x) is an upward-opening parabola with minimum at x = 0 (U = 0) and maximum at x = ±A (U_max = ½kA²).',
    relatedIds: ['osc-06-02', 'osc-06-05', 'osc-06-06'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-06-05',
    name: 'Total Mechanical Energy Conservation in SHM',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Total Energy',
    type: 'core',
    latex: 'E = K + U = \\frac{1}{2} m \\omega^2 A^2 = \\frac{1}{2} k A^2 = \\text{constant}',
    description: 'The total mechanical energy in ideal undamped SHM is strictly conserved: kinetic and potential energies continuously exchange, but their sum remains constant at all times and positions.',
    variables: [
      { symbol: 'E', meaning: 'Total mechanical energy', unit: '\\text{J}' },
      { symbol: 'k', meaning: 'Force constant', unit: '\\text{N/m}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: 'm', meaning: 'Mass', unit: '\\text{kg}' },
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' }
    ],
    validity: ['Undamped conservative harmonic motion (no friction/viscosity)'],
    whenToUse: 'Master energy conservation equation for solving speeds, positions, and amplitudes.',
    examInsight: 'Proof of conservation: K + U = ½k(A² - x²) + ½kx² = ½kA² (independent of x and t!). On an energy-displacement graph, total energy E is a flat horizontal line.',
    relatedIds: ['osc-06-02', 'osc-06-04', 'osc-06-07'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-06-06',
    name: 'Potential Energy as a Function of Time',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Potential Energy',
    type: 'equation',
    latex: 'U(t) = \\frac{1}{2} k A^2 \\cos^2(\\omega t + \\phi) = \\frac{1}{2} m A^2 \\omega^2 \\cos^2(\\omega t + \\phi)',
    description: 'Potential energy variation with time, oscillating between 0 and ½kA².',
    variables: [
      { symbol: 'U(t)', meaning: 'Potential energy at time t', unit: '\\text{J}' }
    ],
    validity: ['Cosine displacement representation'],
    whenToUse: 'Time-dependent potential energy calculations.',
    examInsight: 'Because cos² + sin² = 1, U(t) + K(t) = ½kA²(cos² + sin²) = ½kA² identically at every millisecond!',
    relatedIds: ['osc-06-03', 'osc-06-04', 'osc-06-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}'
  },
  {
    id: 'osc-06-07',
    name: 'Maximum Kinetic Energy at Equilibrium',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Energy Extrema',
    type: 'core',
    latex: 'K_{\\text{max}} = E = \\frac{1}{2} k A^2 = \\frac{1}{2} m v_{\\text{max}}^2 \\quad (\\text{at } x = 0)',
    description: 'At the equilibrium position x = 0, potential energy is zero and total mechanical energy is purely kinetic.',
    variables: [
      { symbol: 'K_{\\text{max}}', meaning: 'Peak kinetic energy', unit: '\\text{J}' }
    ],
    validity: ['x = 0'],
    whenToUse: 'Finding maximum velocity from total energy.',
    examInsight: 'Equating K_max = ½mv_max² to ½kA² yields v_max = A√(k/m) = Aω immediately!',
    relatedIds: ['osc-04-04', 'osc-06-05', 'osc-06-08'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}'
  },
  {
    id: 'osc-06-08',
    name: 'Maximum Potential Energy at Extremes',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Energy Extrema',
    type: 'core',
    latex: 'U_{\\text{max}} = E = \\frac{1}{2} k A^2 \\quad (\\text{at } x = \\pm A)',
    description: 'At the turning points x = ±A, velocity is zero and total mechanical energy is stored entirely as potential energy.',
    variables: [
      { symbol: 'U_{\\text{max}}', meaning: 'Peak potential energy', unit: '\\text{J}' }
    ],
    validity: ['x = ±A'],
    whenToUse: 'Finding amplitude from initial spring compression or release.',
    examInsight: 'Releasing a mass from rest with initial spring compression x_0 guarantees that A = |x_0| and E = ½k x_0².',
    relatedIds: ['osc-02-11', 'osc-06-05', 'osc-06-07'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}'
  },
  {
    id: 'osc-06-09',
    name: 'Kinetic Energy Fraction of Total Energy',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Energy Fractions',
    type: 'equation',
    latex: '\\frac{K}{E} = 1 - \\frac{x^2}{A^2}',
    description: 'The fraction of total energy present in kinetic form as a function of normalized position x/A.',
    variables: [
      { symbol: 'K/E', meaning: 'Fractional kinetic energy', unit: '\\text{dimensionless}' },
      { symbol: 'x/A', meaning: 'Normalized displacement', unit: '\\text{dimensionless}' }
    ],
    validity: ['A > 0, -A <= x <= +A'],
    whenToUse: 'Quick percentage-energy questions in exams.',
    examInsight: 'At x = 0: K/E = 1 (100%). At x = A/2: K/E = 1 - (1/2)² = 1 - 1/4 = 3/4 (75%). At x = A: K/E = 0.',
    relatedIds: ['osc-06-10', 'osc-06-13'],
    dimensions: '1'
  },
  {
    id: 'osc-06-10',
    name: 'Potential Energy Fraction of Total Energy',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Energy Fractions',
    type: 'equation',
    latex: '\\frac{U}{E} = \\frac{x^2}{A^2}',
    description: 'The fraction of total energy present in potential form as a function of normalized position x/A.',
    variables: [
      { symbol: 'U/E', meaning: 'Fractional potential energy', unit: '\\text{dimensionless}' }
    ],
    validity: ['A > 0'],
    whenToUse: 'Determining the position where potential energy is a given percentage of total energy.',
    examInsight: 'Notice that K/E + U/E = (1 - x²/A²) + x²/A² = 1 (100%) at every displacement!',
    relatedIds: ['osc-06-09', 'osc-06-13'],
    dimensions: '1'
  },
  {
    id: 'osc-06-11',
    name: 'Position of Equal Kinetic and Potential Energy',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Equipartition Points',
    type: 'core',
    latex: 'K = U \\iff \\frac{1}{2} k (A^2 - x^2) = \\frac{1}{2} k x^2 \\iff x = \\pm \\frac{A}{\\sqrt{2}} \\approx \\pm 0.7071 A',
    description: 'The exact positions where kinetic and potential energies are equal; each equals exactly half of the total energy (K = U = E/2).',
    variables: [
      { symbol: 'x', meaning: 'Equal-energy position (\\pm A/\\sqrt{2})', unit: '\\text{m}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' }
    ],
    validity: ['A > 0'],
    whenToUse: 'High-frequency IISER IAT question: "At what displacement is kinetic energy equal to potential energy?"',
    examInsight: 'EXTREMELY HIGH YIELD TRAP: Students often guess x = A/2. But at x = A/2, U is only E/4 and K is 3E/4! Equal energy occurs at x = A/√2 ≈ 0.707 A.',
    relatedIds: ['osc-06-05', 'osc-06-12', 'osc-06-13'],
    dimensions: '\\text{L}',
    isHighYield: true
  },
  {
    id: 'osc-06-12',
    name: 'Speed at Equal Kinetic and Potential Energy',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Equipartition Points',
    type: 'core',
    latex: '|v| = \\frac{A\\omega}{\\sqrt{2}} = \\frac{v_{\\text{max}}}{\\sqrt{2}} \\approx 0.7071 v_{\\text{max}}',
    description: 'The speed of the particle when passing through the equal-energy positions x = ±A/√2.',
    variables: [
      { symbol: 'v_{\\text{max}}', meaning: 'Maximum speed Aω', unit: '\\text{m/s}' }
    ],
    validity: ['At x = ±A/√2'],
    whenToUse: 'Finding velocity at equal energy points.',
    examInsight: 'At x = A/√2, speed is exactly v_max / √2.',
    relatedIds: ['osc-04-04', 'osc-06-11'],
    dimensions: '\\text{L T}^{-1}'
  },
  {
    id: 'osc-06-13',
    name: 'Energies at Half-Amplitude Position (x = A/2)',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Energy Fractions',
    type: 'core',
    latex: 'x = \\frac{A}{2} \\implies U = \\frac{1}{4} E = 25\\% E, \\qquad K = \\frac{3}{4} E = 75\\% E',
    description: 'At half the maximum amplitude, potential energy is one-fourth of the total, while kinetic energy accounts for three-fourths.',
    variables: [
      { symbol: 'E', meaning: 'Total energy ½kA²', unit: '\\text{J}' }
    ],
    validity: ['x = ±A/2'],
    whenToUse: 'Quick calculation when problem states "particle is halfway to its amplitude".',
    examInsight: 'Ratio check: At x = A/2, the ratio of kinetic to potential energy is K/U = 3/1! Kinetic energy is TRIPLE the potential energy.',
    relatedIds: ['osc-06-09', 'osc-06-10', 'osc-06-11'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-06-14',
    name: 'Time-Averaged Kinetic and Potential Energy',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Energy Averages',
    type: 'core',
    latex: '\\langle K \\rangle_t = \\langle U \\rangle_t = \\frac{1}{2} E = \\frac{1}{4} k A^2 = \\frac{1}{4} m \\omega^2 A^2',
    description: 'The time averages of kinetic energy and potential energy over any full period are IDENTICAL and each equals exactly half of total energy.',
    variables: [
      { symbol: '\\langle K \\rangle_t', meaning: 'Time average of kinetic energy', unit: '\\text{J}' },
      { symbol: '\\langle U \\rangle_t', meaning: 'Time average of potential energy', unit: '\\text{J}' },
      { symbol: 'E', meaning: 'Total mechanical energy', unit: '\\text{J}' }
    ],
    validity: ['Average over integer number of full periods T: <sin²> = <cos²> = 1/2'],
    whenToUse: 'Quantum harmonic oscillator connection and virial theorem in SHM.',
    examInsight: 'Over time, the oscillator spends exactly half its energy budget in kinetic form and half in potential form: ⟨K⟩_t = ⟨U⟩_t = E/2.',
    relatedIds: ['osc-06-05', 'osc-06-15'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-06-15',
    name: 'Frequency Doubling of Kinetic and Potential Energy',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Energy Dynamics',
    type: 'core',
    latex: '\\omega_E = 2\\omega, \\qquad f_E = 2f, \\qquad T_E = \\frac{T}{2}',
    description: 'Kinetic and potential energies oscillate with TWICE the frequency (and half the period) of the displacement itself.',
    variables: [
      { symbol: 'f_E', meaning: 'Frequency of energy oscillation', unit: '\\text{Hz}' },
      { symbol: 'f', meaning: 'Displacement oscillation frequency', unit: '\\text{Hz}' },
      { symbol: 'T_E', meaning: 'Period of energy oscillation', unit: '\\text{s}' }
    ],
    validity: ['Follows from trigonometric identities sin²θ = ½(1 - cos2θ) and cos²θ = ½(1 + cos2θ)'],
    whenToUse: 'Frequently tested in IISER IAT conceptual MCQs.',
    examInsight: 'HIGH-YIELD TRAP: If a spring-mass oscillator has frequency f = 5 Hz, its displacement oscillates at 5 Hz, but its kinetic energy oscillates at 2f = 10 Hz! In one complete cycle, kinetic energy reaches maximum TWICE (once traveling right, once traveling left).',
    relatedIds: ['osc-01-03', 'osc-06-03', 'osc-06-06'],
    dimensions: '\\text{T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-06-16',
    name: 'Energy Scaling with Amplitude and Frequency',
    module: 'Energy in SHM',
    moduleId: 6,
    category: 'Energy Scaling',
    type: 'rule',
    latex: 'E \\propto A^2, \\qquad E \\propto \\omega^2 \\propto f^2',
    description: 'Total mechanical energy is strictly proportional to the square of amplitude and the square of frequency.',
    variables: [
      { symbol: 'E', meaning: 'Total energy', unit: '\\text{J}' },
      { symbol: 'A', meaning: 'Amplitude', unit: '\\text{m}' },
      { symbol: 'f', meaning: 'Frequency', unit: '\\text{Hz}' }
    ],
    validity: ['Constant mass'],
    whenToUse: 'Predicting how energy scales when amplitude or frequency is adjusted.',
    examInsight: 'If amplitude is doubled (A -> 2A), total energy increases by FOUR times (E -> 4E). If both amplitude and frequency are doubled, energy increases by 2² × 2² = 16 times!',
    relatedIds: ['osc-06-05'],
    dimensions: '1'
  },

  // ── MODULE 07: THE SIMPLE PENDULUM ──
  {
    id: 'osc-07-01',
    name: 'Ideal Simple Pendulum Model Definition',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Pendulum Foundations',
    type: 'rule',
    latex: '\\text{Point mass } m, \\; \\text{Massless inextensible string of length } L, \\; \\text{Frictionless pivot}, \\; \\text{Uniform gravity } g',
    description: 'The physical model of a simple pendulum: a point-mass bob suspended from a fixed frictionless pivot by a light inextensible string.',
    variables: [
      { symbol: 'L', meaning: 'Length from pivot to bob center of mass', unit: '\\text{m}' },
      { symbol: 'm', meaning: 'Mass of bob', unit: '\\text{kg}' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: '\\text{m/s}^2' }
    ],
    validity: ['Ideal point-mass pendulum in vacuum'],
    whenToUse: 'Foundation of all pendulum equations.',
    examInsight: 'Length L must be measured to the CENTER OF MASS of the bob, NOT just the string length! If a bob has radius r, total length is L = L_string + r.',
    relatedIds: ['osc-07-02', 'osc-07-08', 'osc-07-09'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-07-02',
    name: 'Tangential Restoring Force on Pendulum Bob',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Dynamics of Pendulum',
    type: 'core',
    latex: 'F_t = -m g \\sin\\theta',
    description: 'The component of gravity acting tangent to the circular arc of motion, providing the restoring force directed toward the lowest equilibrium position θ = 0.',
    variables: [
      { symbol: 'F_t', meaning: 'Tangential restoring force', unit: '\\text{N}' },
      { symbol: 'm', meaning: 'Bob mass', unit: '\\text{kg}' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: '\\text{m/s}^2' },
      { symbol: '\\theta', meaning: 'Angular displacement from vertical', unit: '\\text{rad}' }
    ],
    validity: ['Exact for all angles θ in a vertical plane'],
    whenToUse: 'Resolving forces along the trajectory arc.',
    examInsight: 'Notice that F_t depends on sinθ, NOT θ. This is why pendulum motion is inherently NON-LINEAR at finite angles!',
    relatedIds: ['osc-07-03', 'osc-07-06', 'osc-07-07'],
    dimensions: '\\text{M L T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-07-03',
    name: 'Restoring Torque About Pendulum Pivot',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Dynamics of Pendulum',
    type: 'core',
    latex: '\\tau = -m g L \\sin\\theta',
    description: 'The gravitational torque about the fixed pivot point, opposing angular displacement θ.',
    variables: [
      { symbol: '\\tau', meaning: 'Restoring torque', unit: '\\text{N m}' },
      { symbol: 'L', meaning: 'Pendulum length', unit: '\\text{m}' },
      { symbol: '\\theta', meaning: 'Angular displacement', unit: '\\text{rad}' }
    ],
    validity: ['Torque calculated about pivot axis'],
    whenToUse: 'Rotational dynamics derivation using τ = I d²θ/dt².',
    examInsight: 'Torque is zero at the bottom (θ = 0) and reaches maximum magnitude at the turning points θ = ±θ_0.',
    relatedIds: ['osc-07-02', 'osc-07-04', 'osc-07-05'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}'
  },
  {
    id: 'osc-07-04',
    name: 'Moment of Inertia of Simple Pendulum Bob',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Rotational Inertia',
    type: 'equation',
    latex: 'I = m L^2',
    description: 'Moment of inertia of a point mass m rotating at distance L about the pivot.',
    variables: [
      { symbol: 'I', meaning: 'Moment of inertia', unit: '\\text{kg m}^2' }
    ],
    validity: ['Point-mass approximation (bob radius r << L)'],
    whenToUse: 'Rotational equation of motion.',
    examInsight: 'If the bob is a finite solid sphere of radius r, by parallel axis theorem I = mL² + (2/5)mr² (physical pendulum).',
    relatedIds: ['osc-07-03', 'osc-07-05'],
    dimensions: '\\text{M L}^2'
  },
  {
    id: 'osc-07-05',
    name: 'Exact Non-Linear Pendulum Equation of Motion',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Governing Equations',
    type: 'equation',
    latex: '\\frac{d^2\\theta}{dt^2} + \\frac{g}{L} \\sin\\theta = 0',
    description: 'The exact, rigorous non-linear differential equation of motion for an ideal simple pendulum at arbitrary angular displacement.',
    variables: [
      { symbol: '\\theta', meaning: 'Angular displacement', unit: '\\text{rad}' },
      { symbol: 'd^2\\theta/dt^2', meaning: 'Angular acceleration', unit: '\\text{rad/s}^2' }
    ],
    validity: ['Frictionless simple pendulum at ANY angle (even large swings)'],
    whenToUse: 'Exact non-linear dynamics.',
    examInsight: 'Because of the sinθ term, this equation does NOT describe exact linear SHM. It only reduces to SHM when sinθ can be replaced by θ!',
    relatedIds: ['osc-07-06', 'osc-07-07'],
    dimensions: '\\text{T}^{-2}'
  },
  {
    id: 'osc-07-06',
    name: 'Small-Angle Approximation for Simple Pendulum',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Approximations',
    type: 'core',
    latex: '\\sin\\theta \\approx \\theta \\quad (\\text{for } |\\theta| \\ll 1 \\text{ rad, typically } \\theta \\le 10^\\circ \\approx 0.175 \\text{ rad})',
    description: 'The Taylor expansion approximation sinθ = θ - θ³/6 + ... truncated to first order, valid when angular amplitude is small.',
    variables: [
      { symbol: '\\theta', meaning: 'Angle in RADIANS (never in degrees!)', unit: '\\text{rad}' }
    ],
    validity: [
      'Angle MUST be in radians',
      'For θ = 10° (0.1745 rad), sin(10°) = 0.1736, error is only 0.5%!'
    ],
    whenToUse: 'Linearizing the pendulum differential equation.',
    examInsight: 'CRITICAL RULE: The small-angle approximation works ONLY when θ is in radians! If you put θ = 10 into sin(10), 10 rad is completely different from 10°!',
    relatedIds: ['osc-07-05', 'osc-07-07'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-07-07',
    name: 'Linearized SHM Pendulum Differential Equation',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Governing Equations',
    type: 'core',
    latex: '\\frac{d^2\\theta}{dt^2} + \\frac{g}{L} \\theta = 0 \\iff \\alpha = -\\omega^2 \\theta',
    description: 'Under the small-angle approximation, the pendulum equation assumes the exact mathematical form of simple harmonic motion.',
    variables: [
      { symbol: '\\alpha', meaning: 'Angular acceleration d²θ/dt²', unit: '\\text{rad/s}^2' },
      { symbol: '\\omega^2', meaning: 'g/L', unit: '\\text{s}^{-2}' }
    ],
    validity: ['Small angular amplitude (|θ| << 1 rad)'],
    whenToUse: 'Proving that a simple pendulum executes SHM for small swings.',
    examInsight: 'Matches d²x/dt² + ω²x = 0 identically with angular displacement θ replacing linear displacement x.',
    relatedIds: ['osc-02-01', 'osc-07-06', 'osc-07-08'],
    dimensions: '\\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-07-08',
    name: 'Simple Pendulum Angular Frequency (Small Angle)',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Pendulum Kinematics',
    type: 'core',
    latex: '\\omega = \\sqrt{\\frac{g}{L}}',
    description: 'The natural angular frequency of small oscillations for an ideal simple pendulum.',
    variables: [
      { symbol: '\\omega', meaning: 'Angular frequency', unit: '\\text{rad/s}' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: '\\text{m/s}^2' },
      { symbol: 'L', meaning: 'Length of pendulum', unit: '\\text{m}' }
    ],
    validity: ['Small angular amplitude', 'Ideal simple pendulum'],
    whenToUse: 'Calculate pendulum angular frequency.',
    examInsight: 'Notice that mass m does NOT appear in ω = √(g/L)! A lead pendulum and an aluminum pendulum of the same length have the exact same frequency.',
    relatedIds: ['osc-07-07', 'osc-07-09', 'osc-07-10'],
    dimensions: '\\text{T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-07-09',
    name: 'Simple Pendulum Time Period (Master Formula)',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Pendulum Kinematics',
    type: 'core',
    latex: 'T = 2\\pi \\sqrt{\\frac{L}{g}}',
    description: 'The classic formula for the oscillation period of an ideal simple pendulum executing small-amplitude swings.',
    variables: [
      { symbol: 'T', meaning: 'Time period', unit: '\\text{s}' },
      { symbol: 'L', meaning: 'Length of pendulum', unit: '\\text{m}' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: '\\text{m/s}^2' }
    ],
    validity: [
      'Small angular amplitude (θ_0 << 1 rad)',
      'Point mass bob, massless string, fixed pivot',
      'No damping / air resistance'
    ],
    whenToUse: 'Primary equation for all simple pendulum timing calculations.',
    examInsight: 'Example at g = 9.8 m/s²: For L = 1.0 m, T = 2π√(1.0 / 9.8) = 2π / 3.1305 ≈ 2.007 s.',
    relatedIds: ['osc-07-08', 'osc-07-10', 'osc-07-11'],
    dimensions: '\\text{T}',
    isHighYield: true
  },
  {
    id: 'osc-07-10',
    name: 'Simple Pendulum Frequency',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Pendulum Kinematics',
    type: 'equation',
    latex: 'f = \\frac{1}{2\\pi} \\sqrt{\\frac{g}{L}}',
    description: 'The cyclical frequency in Hertz of a simple pendulum.',
    variables: [
      { symbol: 'f', meaning: 'Frequency', unit: '\\text{Hz}' }
    ],
    validity: ['Small angular amplitude'],
    whenToUse: 'Oscillations per second for a pendulum.',
    examInsight: 'Higher gravity increases frequency; longer length decreases frequency.',
    relatedIds: ['osc-07-09'],
    dimensions: '\\text{T}^{-1}'
  },
  {
    id: 'osc-07-11',
    name: 'Pendulum Length from Period',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Inversion Relations',
    type: 'equation',
    latex: 'L = \\frac{g T^2}{4\\pi^2}',
    description: 'Determines the pendulum length required to achieve a specified time period T.',
    variables: [
      { symbol: 'L', meaning: 'Length', unit: '\\text{m}' },
      { symbol: 'T', meaning: 'Desired period', unit: '\\text{s}' }
    ],
    validity: ['Small-angle regime'],
    whenToUse: 'Designing grandfather clocks and precision pendulum mechanisms.',
    examInsight: 'To double the period, length must be quadrupled (L ∝ T²).',
    relatedIds: ['osc-07-09', 'osc-07-12'],
    dimensions: '\\text{L}'
  },
  {
    id: 'osc-07-12',
    name: 'Gravitational Acceleration from Pendulum Period (Gravimetry)',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Inversion Relations',
    type: 'equation',
    latex: 'g = \\frac{4\\pi^2 L}{T^2}',
    description: 'Calculates local gravitational acceleration from measured pendulum length L and period T.',
    variables: [
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: '\\text{m/s}^2' }
    ],
    validity: ['Standard geophysical and laboratory gravimetry equation'],
    whenToUse: 'Finding local g or analyzing percentage error: Δg/g = ΔL/L + 2(ΔT/T).',
    examInsight: 'Error Analysis Link: The exponent 2 on T means timing errors have TWICE the percentage impact on g as length measurement errors!',
    relatedIds: ['osc-07-09', 'osc-07-11'],
    dimensions: '\\text{L T}^{-2}'
  },
  {
    id: 'osc-07-13',
    name: 'Length Scaling of Pendulum Period',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Proportionalities',
    type: 'rule',
    latex: 'T \\propto \\sqrt{L} \\implies \\frac{T_2}{T_1} = \\sqrt{\\frac{L_2}{L_1}}',
    description: 'Period is proportional to the square root of pendulum length.',
    variables: [
      { symbol: 'T', meaning: 'Period', unit: '\\text{s}' },
      { symbol: 'L', meaning: 'Length', unit: '\\text{m}' }
    ],
    validity: ['Constant gravitational acceleration g'],
    whenToUse: 'Evaluating thermal expansion effects on pendulum clocks.',
    examInsight: 'In summer, thermal expansion increases pendulum length L, so period T increases and the clock RUNS SLOW. In winter, length contracts and the clock RUNS FAST!',
    relatedIds: ['osc-07-09', 'osc-07-14'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-07-14',
    name: 'Gravity Scaling of Pendulum Period',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Proportionalities',
    type: 'rule',
    latex: 'T \\propto \\frac{1}{\\sqrt{g}} \\implies \\frac{T_2}{T_1} = \\sqrt{\\frac{g_1}{g_2}}',
    description: 'Period is inversely proportional to the square root of effective gravitational acceleration.',
    variables: [
      { symbol: 'T', meaning: 'Period', unit: '\\text{s}' },
      { symbol: 'g', meaning: 'Gravity', unit: '\\text{m/s}^2' }
    ],
    validity: ['Constant pendulum length L'],
    whenToUse: 'Calculating pendulum periods on the Moon, on mountains, in accelerating elevators, or at different latitudes.',
    examInsight: 'In an elevator accelerating upward with acceleration a: g_eff = g + a => period DECREASES. In an elevator in free fall (a = g): g_eff = 0 => T -> ∞ (pendulum stops oscillating!). On the Moon (g_moon ≈ g/6): period increases by √6 ≈ 2.45 times.',
    relatedIds: ['osc-07-09', 'osc-07-13'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-07-15',
    name: 'Mass Independence of Simple Pendulum Period',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Equivalence Principle',
    type: 'rule',
    latex: '\\frac{dT}{dm} = 0 \\implies T \\text{ is completely independent of bob mass } m',
    description: 'The period of an ideal simple pendulum does not depend on the mass, density, or material of the bob.',
    variables: [
      { symbol: 'm', meaning: 'Bob mass', unit: '\\text{kg}' }
    ],
    validity: ['Ideal simple pendulum (point mass bob) in vacuum'],
    whenToUse: 'Conceptual questions altering bob mass.',
    examInsight: 'Why mass cancels: Restoring torque is proportional to gravitational mass (mgLsinθ), while rotational inertia is proportional to inertial mass (mL²). By the Equivalence Principle, they cancel out exactly!',
    relatedIds: ['osc-07-01', 'osc-07-09'],
    dimensions: '1',
    isHighYield: true
  },
  {
    id: 'osc-07-16',
    name: 'Pendulum Potential Energy (Exact vs Small Angle)',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Pendulum Energy',
    type: 'core',
    latex: 'U(\\theta) = m g L (1 - \\cos\\theta) \\approx \\frac{1}{2} m g L \\theta^2 \\quad (\\text{with } \\theta \\text{ in radians})',
    description: 'Gravitational potential energy of the pendulum bob relative to its lowest equilibrium position (h = L(1 - cosθ)).',
    variables: [
      { symbol: 'U(\\theta)', meaning: 'Potential energy', unit: '\\text{J}' },
      { symbol: 'h', meaning: 'Height above bottom L(1 - cosθ)', unit: '\\text{m}' },
      { symbol: '\\theta', meaning: 'Angle in radians', unit: '\\text{rad}' }
    ],
    validity: ['Reference U = 0 at θ = 0'],
    whenToUse: 'Energy conservation in pendulum motion.',
    examInsight: 'Notice the small-angle approximation: 1 - cosθ ≈ θ²/2 yields U ≈ ½(mgL)θ² = ½ k_rot θ², confirming quadratic potential energy identical to SHM!',
    relatedIds: ['osc-06-04', 'osc-07-17', 'osc-07-18'],
    dimensions: '\\text{M L}^2 \\text{T}^{-2}',
    isHighYield: true
  },
  {
    id: 'osc-07-17',
    name: 'Maximum Bob Speed from Energy Conservation',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Pendulum Energy',
    type: 'core',
    latex: 'v_{\\text{max}} = \\sqrt{2 g L (1 - \\cos\\theta_0)} \\approx \\theta_0 \\sqrt{g L} = L \\theta_0 \\omega = A_s \\omega',
    description: 'Maximum linear speed of the bob at the lowest point, calculated both from exact energy conservation and small-angle SHM.',
    variables: [
      { symbol: 'v_{\\text{max}}', meaning: 'Maximum linear speed at bottom', unit: '\\text{m/s}' },
      { symbol: '\\theta_0', meaning: 'Angular amplitude in radians', unit: '\\text{rad}' },
      { symbol: 'A_s', meaning: 'Arc amplitude Lθ_0', unit: '\\text{m}' }
    ],
    validity: ['Released from rest at angular amplitude θ_0'],
    whenToUse: 'Finding speed of pendulum at bottom of swing.',
    examInsight: 'Comparison: For L = 1 m, g = 9.8 m/s², θ_0 = 0.1 rad (5.73°): Exact formula v_max = √(2 × 9.8 × 1 × (1 - cos 0.1)) = 0.31292 m/s. Small-angle formula v_max = 0.1 × √(9.8 × 1) = 0.31305 m/s. Difference is only 0.04%!',
    relatedIds: ['osc-04-04', 'osc-07-16'],
    dimensions: '\\text{L T}^{-1}',
    isHighYield: true
  },
  {
    id: 'osc-07-18',
    name: 'Seconds Pendulum Definition and Length',
    module: 'The Simple Pendulum',
    moduleId: 7,
    category: 'Special Cases',
    type: 'core',
    latex: 'T = 2.0 \\text{ s} \\implies L = \\frac{g}{\\pi^2} \\approx \\frac{9.80}{(3.14159)^2} \\approx 0.993 \\text{ m} \\approx 1.0 \\text{ m}',
    description: 'A seconds pendulum is a pendulum whose period is precisely 2 seconds (so each half-swing from one side to the other takes exactly 1 second).',
    variables: [
      { symbol: 'T = 2.0 \\text{ s}', meaning: 'Period of seconds pendulum', unit: '\\text{s}' },
      { symbol: 'L \\approx 0.993 \\text{ m}', meaning: 'Length at standard gravity', unit: '\\text{m}' }
    ],
    validity: ['g ≈ 9.80 m/s², small-angle regime'],
    whenToUse: 'Standard clock design and quick IISER IAT numerical questions.',
    examInsight: 'High-Yield Shortcut: Because π² ≈ 9.8696 ≈ g (9.8 m/s²), the length of a seconds pendulum on Earth is approximately 1 METRE!',
    relatedIds: ['osc-07-09', 'osc-07-11'],
    dimensions: '\\text{L}',
    isHighYield: true
  }
];

// Compatibility alias
export const FORMULA_VAULT_ENTRIES = FORMULA_VAULT_CARDS;

// ── 7 SPECIALIZED HIGH-DENSITY REFERENCE TABLES ─────────────────────────────

export const PERIODIC_MOTION_TABLE: PeriodicMotionTableItem[] = [
  {
    motionType: 'Periodic Motion',
    characteristic: 'Repeats state identically after fixed time interval T',
    mathematicalRelation: 'x(t + T) = x(t), \\; v(t + T) = v(t)',
    periodOrFrequency: 'T = \\text{const}, \\; f = 1/T',
    practicalExample: 'Earth revolving around Sun, clock hands, uniform circular motion',
    examPitfall: 'Periodic motion does NOT require moving to-and-fro about an equilibrium point.'
  },
  {
    motionType: 'Oscillatory Motion',
    characteristic: 'To-and-fro periodic motion about a stable equilibrium position',
    mathematicalRelation: 'F_{\\text{restoring}}(x) \\text{ opposes displacement}',
    periodOrFrequency: 'T = \\text{period of cycle}',
    practicalExample: 'Anharmonic spring F = -kx³, liquid in U-tube, rocking chair',
    examPitfall: 'Every oscillatory motion is periodic, but not every periodic motion is oscillatory.'
  },
  {
    motionType: 'Simple Harmonic Motion (SHM)',
    characteristic: 'Oscillatory motion where acceleration is strictly linear with negative displacement',
    mathematicalRelation: 'a = -\\omega^2 x, \\qquad F = -k x',
    periodOrFrequency: 'T = 2\\pi / \\omega = \\text{independent of amplitude}',
    practicalExample: 'Ideal spring-mass oscillator, small-angle simple pendulum',
    examPitfall: 'If restoring force has higher order terms (e.g. -kx³), the motion is NOT simple harmonic.'
  }
];

export const SHM_DISPLACEMENT_TABLE: SHMDisplacementTableItem[] = [
  {
    parameter: 'Displacement Function',
    symbol: 'x(t)',
    cosineForm: 'x(t) = A \\cos(\\omega t + \\phi)',
    sineForm: 'x(t) = A \\sin(\\omega t + \\phi_s)',
    initialCondition: 'x_0 = A \\cos\\phi',
    physicalMeaning: 'Signed distance from central equilibrium position at time t.'
  },
  {
    parameter: 'Instantaneous Phase',
    symbol: '\\psi(t)',
    cosineForm: '\\omega t + \\phi',
    sineForm: '\\omega t + \\phi_s',
    initialCondition: '\\psi(0) = \\phi',
    physicalMeaning: 'Angle determining both position and direction of motion.'
  },
  {
    parameter: 'Initial Velocity',
    symbol: 'v_0',
    cosineForm: 'v_0 = -A\\omega \\sin\\phi',
    sineForm: 'v_0 = A\\omega \\cos\\phi_s',
    initialCondition: '\\sin\\phi = -v_0 / (A\\omega)',
    physicalMeaning: 'Starting velocity vector at t = 0.'
  },
  {
    parameter: 'Amplitude from State',
    symbol: 'A',
    cosineForm: 'A = \\sqrt{x_0^2 + (v_0/\\omega)^2}',
    sineForm: 'A = \\sqrt{x_0^2 + (v_0/\\omega)^2}',
    initialCondition: 'Invariant with t',
    physicalMeaning: 'Maximum displacement magnitude from equilibrium.'
  },
  {
    parameter: 'Initial Phase Angle',
    symbol: '\\phi',
    cosineForm: '\\tan\\phi = -v_0 / (\\omega x_0)',
    sineForm: '\\tan\\phi_s = \\omega x_0 / v_0',
    initialCondition: '\\phi \\in [0, 2\\pi)',
    physicalMeaning: 'Starting phase constant fixing the initial position and direction.'
  }
];

export const CIRCULAR_MOTION_PROJECTION_TABLE: CircularMotionProjectionTableItem[] = [
  {
    quantityInUCM: 'Circle Radius',
    ucmExpression: 'R_{\\text{circle}}',
    diameterProjection: 'Maximum projection extent',
    shmEquivalent: 'Amplitude A',
    phaseLink: 'R = A identically'
  },
  {
    quantityInUCM: 'Angular Velocity',
    ucmExpression: '\\omega_{\\text{UCM}} = \\text{const}',
    diameterProjection: 'Phase rate of projection',
    shmEquivalent: 'Angular frequency \\omega_{\\text{SHM}}',
    phaseLink: '\\omega_{\\text{UCM}} = \\omega_{\\text{SHM}} = 2\\pi / T'
  },
  {
    quantityInUCM: 'Linear Speed',
    ucmExpression: 'v_{\\text{UCM}} = A\\omega \\text{ (constant)}',
    diameterProjection: 'v_x = -A\\omega \\sin(\\omega t + \\phi)',
    shmEquivalent: 'v_{\\text{max}} = A\\omega \\text{ at center}',
    phaseLink: 'v_x leads x by \\pi / 2'
  },
  {
    quantityInUCM: 'Centripetal Acceleration',
    ucmExpression: 'a_{\\text{UCM}} = A\\omega^2 \\text{ (constant)}',
    diameterProjection: 'a_x = -A\\omega^2 \\cos(\\omega t + \\phi)',
    shmEquivalent: 'a = -\\omega^2 x, \\; a_{\\text{max}} = A\\omega^2',
    phaseLink: 'a_x leads x by \\pi (antiphase)'
  }
];

export const KINEMATICS_EXTREMA_TABLE: KinematicsExtremaTableItem[] = [
  {
    quantity: 'Displacement',
    symbol: 'x',
    generalFormula: 'A \\cos(\\omega t + \\phi)',
    atEquilibrium: '0',
    atExtremes: '\\pm A',
    phaseRelativeToX: '0 rad (Reference)'
  },
  {
    quantity: 'Velocity',
    symbol: 'v',
    generalFormula: '\\pm\\omega \\sqrt{A^2 - x^2}',
    atEquilibrium: '\\pm A\\omega = \\pm v_{\\text{max}}',
    atExtremes: '0',
    phaseRelativeToX: '+\\pi / 2 \\text{ rad (Leads by } 90^\\circ\\text{)}'
  },
  {
    quantity: 'Acceleration',
    symbol: 'a',
    generalFormula: '-\\omega^2 x',
    atEquilibrium: '0',
    atExtremes: '\\mp A\\omega^2 = \\mp a_{\\text{max}}',
    phaseRelativeToX: '+\\pi \\text{ rad (Opposite phase, } 180^\\circ\\text{)}'
  },
  {
    quantity: 'Restoring Force',
    symbol: 'F',
    generalFormula: '-k x = -m\\omega^2 x',
    atEquilibrium: '0',
    atExtremes: '\\mp kA = \\mp F_{\\text{max}}',
    phaseRelativeToX: '+\\pi \\text{ rad (Opposite phase, } 180^\\circ\\text{)}'
  },
  {
    quantity: 'Kinetic Energy',
    symbol: 'K',
    generalFormula: '\\frac{1}{2}k(A^2 - x^2)',
    atEquilibrium: '\\frac{1}{2}kA^2 = E \\text{ (Maximum)}',
    atExtremes: '0 \\text{ (Minimum)}',
    phaseRelativeToX: 'Frequency is } 2\\omega'
  },
  {
    quantity: 'Potential Energy',
    symbol: 'U',
    generalFormula: '\\frac{1}{2}kx^2',
    atEquilibrium: '0 \\text{ (Minimum)}',
    atExtremes: '\\frac{1}{2}kA^2 = E \\text{ (Maximum)}',
    phaseRelativeToX: 'Frequency is } 2\\omega'
  }
];

export const FORCE_AND_SPRING_TABLE: ForceAndSpringTableItem[] = [
  {
    configuration: 'Single Spring-Mass',
    restoringForceEq: 'F = -kx',
    effectiveStiffness: 'k',
    angularFrequency: '\\omega = \\sqrt{k/m}',
    timePeriod: 'T = 2\\pi \\sqrt{m/k}',
    validityCondition: 'Massless linear spring within elastic limit'
  },
  {
    configuration: 'Vertical Spring-Mass',
    restoringForceEq: 'F_{\\text{net}} = -k y',
    effectiveStiffness: 'k',
    angularFrequency: '\\omega = \\sqrt{k/m}',
    timePeriod: 'T = 2\\pi \\sqrt{m/k} = 2\\pi \\sqrt{\\Delta L_{\\text{eq}}/g}',
    validityCondition: 'Gravity shifts equilibrium point by mg/k; period unchanged'
  },
  {
    configuration: 'Two Springs in Parallel',
    restoringForceEq: 'F = -(k_1 + k_2)x',
    effectiveStiffness: 'k_{\\text{eff}} = k_1 + k_2',
    angularFrequency: '\\omega = \\sqrt{(k_1+k_2)/m}',
    timePeriod: 'T = 2\\pi \\sqrt{m / (k_1 + k_2)}',
    validityCondition: 'Both springs experience identical displacement x'
  },
  {
    configuration: 'Two Springs in Series',
    restoringForceEq: 'F = -k_{\\text{eff}} x',
    effectiveStiffness: 'k_{\\text{eff}} = \\frac{k_1 k_2}{k_1 + k_2}',
    angularFrequency: '\\omega = \\sqrt{\\frac{k_1 k_2}{m(k_1+k_2)}}',
    timePeriod: 'T = 2\\pi \\sqrt{\\frac{m(k_1+k_2)}{k_1 k_2}}',
    validityCondition: 'Both springs experience identical tension force F'
  },
  {
    configuration: 'Spring Cut into Half',
    restoringForceEq: 'F = -(2k)x',
    effectiveStiffness: 'k\' = 2k',
    angularFrequency: '\\omega\' = \\sqrt{2k/m}',
    timePeriod: 'T\' = T / \\sqrt{2}',
    validityCondition: 'Stiffness is inversely proportional to spring length (kL = const)'
  }
];

export const SHM_ENERGY_TABLE: SHMEnergyTableItem[] = [
  {
    energyType: 'Kinetic Energy',
    vsDisplacement: 'K(x) = \\frac{1}{2}k(A^2 - x^2)',
    vsTime: 'K(t) = \\frac{1}{2}kA^2 \\sin^2(\\omega t + \\phi)',
    maxValue: 'E = \\frac{1}{2}kA^2 \\; (\\text{at } x = 0)',
    minValue: '0 \\; (\\text{at } x = \\pm A)',
    equalEnergyPosition: '|x| = A / \\sqrt{2} \\implies K = E/2'
  },
  {
    energyType: 'Potential Energy',
    vsDisplacement: 'U(x) = \\frac{1}{2}kx^2',
    vsTime: 'U(t) = \\frac{1}{2}kA^2 \\cos^2(\\omega t + \\phi)',
    maxValue: 'E = \\frac{1}{2}kA^2 \\; (\\text{at } x = \\pm A)',
    minValue: '0 \\; (\\text{at } x = 0)',
    equalEnergyPosition: '|x| = A / \\sqrt{2} \\implies U = E/2'
  },
  {
    energyType: 'Total Mechanical Energy',
    vsDisplacement: 'E = K(x) + U(x) = \\frac{1}{2}kA^2',
    vsTime: 'E = K(t) + U(t) = \\frac{1}{2}kA^2',
    maxValue: '\\frac{1}{2}kA^2 = \\text{constant}',
    minValue: '\\frac{1}{2}kA^2 = \\text{constant}',
    equalEnergyPosition: 'Constant throughout entire path and time'
  }
];

export const SIMPLE_PENDULUM_TABLE: SimplePendulumTableItem[] = [
  {
    regimeOrParameter: 'Exact Non-Linear Dynamics',
    exactExpression: '\\frac{d^2\\theta}{dt^2} + \\frac{g}{L}\\sin\\theta = 0',
    smallAngleApproximation: '\\sin\\theta \\approx \\theta',
    periodFormula: 'T(\\theta_0) = 2\\pi\\sqrt{\\frac{L}{g}}\\left(1 + \\frac{\\theta_0^2}{16} + \\dots\\right)',
    dependences: 'Increases with angular amplitude \\theta_0',
    limitations: 'Full elliptic integral; not exact SHM'
  },
  {
    regimeOrParameter: 'Small-Angle Linear SHM',
    exactExpression: '\\tau = -mgL\\sin\\theta',
    smallAngleApproximation: '\\tau \\approx -mgL\\theta',
    periodFormula: 'T = 2\\pi \\sqrt{\\frac{L}{g}}',
    dependences: 'T \\propto \\sqrt{L}, \\; T \\propto 1/\\sqrt{g}, \\; \\text{independent of } m',
    limitations: 'Requires |\\theta_0| \\le 10^\\circ (\\approx 0.175 \\text{ rad})'
  },
  {
    regimeOrParameter: 'Seconds Pendulum',
    exactExpression: 'T = 2.0 \\text{ s}',
    smallAngleApproximation: 'L = g / \\pi^2',
    periodFormula: 'L \\approx 0.993 \\text{ m} \\approx 1.0 \\text{ m}',
    dependences: 'Each tick (half-cycle) is exactly 1 second',
    limitations: 'Standard clock standard on Earth'
  },
  {
    regimeOrParameter: 'Maximum Linear Speed',
    exactExpression: 'v_{\\text{max}} = \\sqrt{2gL(1 - \\cos\\theta_0)}',
    smallAngleApproximation: 'v_{\\text{max}} \\approx \\theta_0 \\sqrt{gL}',
    periodFormula: 'Attained at lowest vertical point (\\theta = 0)',
    dependences: 'Derived from energy conservation mgh = ½mv²',
    limitations: 'Frictionless string pivot'
  }
];

// ── 30 HIGH-YIELD IISER IAT EXAM INSIGHTS & WARNINGS ────────────────────────

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    title: 'Not Every Periodic Motion is Simple Harmonic',
    trap: 'Assuming any motion that repeats after time T is simple harmonic.',
    correctConcept: 'Periodic motion only requires x(t+T) = x(t). Uniform circular motion and planetary orbits are periodic but NOT oscillatory. Anharmonic motion (e.g. F = -kx³) is oscillatory but NOT SHM!',
    formula: 'a = -\\omega^2 x \\; (\\text{Strict SHM Condition})',
    highYieldTag: 'Definitions'
  },
  {
    id: 'trap-02',
    title: 'Amplitude vs Instantaneous Displacement',
    trap: 'Confusing displacement x(t) with amplitude A.',
    correctConcept: 'Displacement x(t) varies continuously between -A and +A. Amplitude A is the MAXIMUM scalar magnitude (A >= 0).',
    formula: '-A \\le x(t) \\le +A',
    highYieldTag: 'Terminology'
  },
  {
    id: 'trap-03',
    title: 'Period and Frequency are Exact Reciprocals',
    trap: 'Mixing up f and T in calculation formulas.',
    correctConcept: 'f = 1/T. If period is 0.25 s, frequency is 4 Hz.',
    formula: 'f = \\frac{1}{T}',
    highYieldTag: 'Basic Units'
  },
  {
    id: 'trap-04',
    title: 'Angular Frequency (ω) vs Ordinary Frequency (f)',
    trap: 'Forgetting the 2π factor and treating ω and f as identical numbers.',
    correctConcept: 'ω = 2πf = 2π/T. ω has units rad/s, while f has units Hz (s⁻¹). Substituting f where ω belongs produces a factor-of-6.28 error!',
    formula: '\\omega = 2\\pi f = \\frac{2\\pi}{T}',
    highYieldTag: 'High Frequency'
  },
  {
    id: 'trap-05',
    title: 'The Defining Acceleration Relation of SHM',
    trap: 'Thinking a ∝ x or a = -kx is the definition.',
    correctConcept: 'Acceleration MUST be proportional to negative displacement: a = -ω²x. The minus sign is compulsory for stable restoring oscillation.',
    formula: 'a = -\\omega^2 x \\iff \\frac{d^2x}{dt^2} + \\omega^2 x = 0',
    highYieldTag: 'Core Physics'
  },
  {
    id: 'trap-06',
    title: 'Initial Phase Fixes Starting Position and Velocity Direction',
    trap: 'Using tanφ = -v_0/(ωx_0) without checking the quadrant.',
    correctConcept: 'tanφ is ambiguous by π radians (180°). Always check both cosφ = x_0/A and sinφ = -v_0/(Aω) to identify the correct quadrant uniquely!',
    formula: '\\cos\\phi = \\frac{x_0}{A}, \\qquad \\sin\\phi = -\\frac{v_0}{A\\omega}',
    highYieldTag: 'Calculus Trap'
  },
  {
    id: 'trap-07',
    title: 'SHM is the Diameter Projection of Uniform Circular Motion',
    trap: 'Believing the particle in circular motion oscillates back and forth along the circle.',
    correctConcept: 'The reference particle moves with constant speed in a 2D circle. Its 1D SHADOW or projection on any diameter executes SHM!',
    formula: 'x(t) = A \\cos(\\omega t + \\phi)',
    highYieldTag: 'Phasor Geometry'
  },
  {
    id: 'trap-08',
    title: 'Circular Speed is Constant, but Projected SHM Speed Varies',
    trap: 'Thinking projected speed is constant because UCM speed is constant.',
    correctConcept: 'In UCM, linear speed v_UCM = Aω is constant. But its horizontal component v_x = -Aω sin(ωt+φ) varies continuously from 0 to Aω.',
    formula: 'v_x(t) = -A\\omega \\sin(\\omega t + \\phi)',
    highYieldTag: 'Projections'
  },
  {
    id: 'trap-09',
    title: 'Velocity is Zero at Turning Points (Extremes)',
    trap: 'Thinking velocity is maximum at the ends because acceleration is maximum.',
    correctConcept: 'At x = ±A, the particle momentarily stops to reverse direction: v = 0. Its acceleration is at its MAXIMUM magnitude a_max = Aω².',
    formula: 'v(x = \\pm A) = 0, \\qquad |a|(x = \\pm A) = A\\omega^2',
    highYieldTag: 'Extrema'
  },
  {
    id: 'trap-10',
    title: 'Speed is Maximum at Equilibrium (x = 0)',
    trap: 'Assuming speed is zero at equilibrium because net force is zero.',
    correctConcept: 'Zero force means zero acceleration, which corresponds to the stationary point of velocity: speed reaches its maximum value v_max = Aω at x = 0!',
    formula: 'v_{\\text{max}} = A\\omega = \\frac{2\\pi A}{T} \\quad (\\text{at } x = 0)',
    highYieldTag: 'Extrema'
  },
  {
    id: 'trap-11',
    title: 'Acceleration Magnitude is Maximum at Extremes',
    trap: 'Assuming acceleration is zero at extremes because velocity is zero.',
    correctConcept: 'At x = ±A, the restoring force is greatest (F = kA), producing maximum acceleration magnitude: a_max = Aω².',
    formula: 'a_{\\text{max}} = A\\omega^2 = \\frac{4\\pi^2 A}{T^2}',
    highYieldTag: 'Extrema'
  },
  {
    id: 'trap-12',
    title: 'Acceleration Always Points Toward Equilibrium',
    trap: 'Thinking acceleration points in the direction of motion.',
    correctConcept: 'Acceleration opposes displacement: when x > 0, a is negative; when x < 0, a is positive. It ALWAYS points toward equilibrium.',
    formula: 'a = -\\omega^2 x',
    highYieldTag: 'Sign Convention'
  },
  {
    id: 'trap-13',
    title: 'Displacement and Acceleration are in Opposite Phase',
    trap: 'Stating phase difference between x and a is 90°.',
    correctConcept: 'Phase difference between displacement and acceleration is EXACTLY π radians (180°). They are in complete antiphase.',
    formula: '\\Delta \\phi_{a-x} = \\pi \\text{ rad} = 180^\\circ',
    highYieldTag: 'Phase Trap'
  },
  {
    id: 'trap-14',
    title: 'Velocity Can Have Either Sign at Non-Extreme Displacements',
    trap: 'Forgetting the ± in v = ±ω√(A² - x²).',
    correctConcept: 'At any position x between -A and +A, the particle can be moving forward (+v) or backward (-v). You must determine direction from context!',
    formula: 'v = \\pm\\omega \\sqrt{A^2 - x^2}',
    highYieldTag: 'Signs'
  },
  {
    id: 'trap-15',
    title: 'Spring Constant Units are N/m, NOT Newtons',
    trap: 'Confusing spring stiffness k with spring force F.',
    correctConcept: 'k is force per unit extension (N/m = kg/s²). Dimensional formula is [M T⁻²].',
    formula: 'k = \\frac{F}{x} \\implies [M T^{-2}]',
    highYieldTag: 'Dimensions'
  },
  {
    id: 'trap-16',
    title: 'Spring Oscillator Period Depends on Mass and Stiffness',
    trap: 'Assuming spring period depends on amplitude.',
    correctConcept: 'T = 2π√(m/k). For ideal springs, period is strictly INDEPENDENT of amplitude (isochronous)!',
    formula: 'T = 2\\pi \\sqrt{\\frac{m}{k}}',
    highYieldTag: 'Core Formula'
  },
  {
    id: 'trap-17',
    title: 'Vertical Spring Period is INDEPENDENT of Gravity',
    trap: 'Believing a vertical spring oscillator has a different period than a horizontal one.',
    correctConcept: 'Gravity only shifts the equilibrium position by ΔL_eq = mg/k. The effective restoring stiffness remains k, so T = 2π√(m/k) on Earth, Moon, or in zero gravity!',
    formula: 'T_{\\text{vertical}} = T_{\\text{horizontal}} = 2\\pi \\sqrt{\\frac{m}{k}}',
    highYieldTag: 'Most Frequent Trap'
  },
  {
    id: 'trap-18',
    title: 'Total Mechanical Energy is Conserved in Ideal SHM',
    trap: 'Thinking total energy oscillates with time.',
    correctConcept: 'Kinetic energy and potential energy fluctuate, but their sum E = K + U = ½kA² remains strictly CONSTANT in undamped SHM.',
    formula: 'E = K(t) + U(t) = \\frac{1}{2} k A^2 = \\text{constant}',
    highYieldTag: 'Conservation'
  },
  {
    id: 'trap-19',
    title: 'Continuous Energy Exchange Between Kinetic and Potential',
    trap: 'Believing both energies reach maximum simultaneously.',
    correctConcept: 'When K is maximum (x = 0), U is zero. When U is maximum (x = ±A), K is zero. They are in complementary quadrature.',
    formula: 'K_{\\text{max}} = U_{\\text{max}} = E',
    highYieldTag: 'Energy Dynamics'
  },
  {
    id: 'trap-20',
    title: 'Total SHM Energy Scales with Amplitude SQUARED',
    trap: 'Assuming doubling amplitude doubles the energy.',
    correctConcept: 'Energy is quadratic in amplitude: E ∝ A². Doubling amplitude quadruples the energy (4×)!',
    formula: 'E = \\frac{1}{2} k A^2 \\implies E \\propto A^2',
    highYieldTag: 'Scaling'
  },
  {
    id: 'trap-21',
    title: 'Equal Kinetic and Potential Energy Occurs at |x| = A/√2',
    trap: 'Claiming K = U at half-amplitude x = A/2.',
    correctConcept: 'At x = A/2, U is only 25% of E, and K is 75% of E! Equal energy (K = U = E/2) occurs strictly at |x| = A/√2 ≈ 0.707 A.',
    formula: 'K = U \\iff |x| = \\frac{A}{\\sqrt{2}}',
    highYieldTag: 'Classic Trap'
  },
  {
    id: 'trap-22',
    title: 'Simple Pendulum is SHM ONLY for Small Angles',
    trap: 'Applying T = 2π√(L/g) to large swings (e.g. 60° or 90°).',
    correctConcept: 'The restoring torque is τ = -mgLsinθ. Only when sinθ ≈ θ (small angle, θ <= 10°) does the equation become linear SHM. At large angles, T increases with amplitude!',
    formula: '\\sin\\theta \\approx \\theta \\quad (\\text{Small Angle Condition})',
    highYieldTag: 'Pendulum Limits'
  },
  {
    id: 'trap-23',
    title: 'Pendulum Length is Measured from Pivot to Bob Center of Mass',
    trap: 'Using string length alone when the bob has significant radius.',
    correctConcept: 'L is the distance from the pivot point to the CENTER OF MASS of the bob: L = L_string + r_bob.',
    formula: 'L = L_{\\text{string}} + r_{\\text{bob}}',
    highYieldTag: 'Geometry'
  },
  {
    id: 'trap-24',
    title: 'Small-Angle Pendulum Period is INDEPENDENT of Bob Mass',
    trap: 'Thinking heavier bobs swing slower or faster.',
    correctConcept: 'T = 2π√(L/g). Mass cancels because gravitational mass equals inertial mass. Changing bob mass does NOT change the period.',
    formula: '\\frac{dT}{dm} = 0',
    highYieldTag: 'Equivalence Principle'
  },
  {
    id: 'trap-25',
    title: 'Pendulum Amplitude Independence is an Approximation',
    trap: 'Stating that pendulum period is universally independent of amplitude for all angles.',
    correctConcept: 'Isochronism holds only to leading order for small angles. At larger angles, T increases as T ≈ 2π√(L/g) [1 + θ_0²/16].',
    formula: 'T(\\theta_0) \\approx 2\\pi \\sqrt{\\frac{L}{g}} \\left(1 + \\frac{\\theta_0^2}{16}\\right)',
    highYieldTag: 'Approximation Limits'
  },
  {
    id: 'trap-26',
    title: 'Exact Restoring Torque is Proportional to sinθ, Not θ',
    trap: 'Writing τ = -mgLθ as an exact physical law.',
    correctConcept: 'The exact physical torque is -mgLsinθ. Writing -mgLθ is a first-order Taylor approximation.',
    formula: '\\tau_{\\text{exact}} = -m g L \\sin\\theta',
    highYieldTag: 'Torque Physics'
  },
  {
    id: 'trap-27',
    title: 'Angles Must Be in Radians for sinθ ≈ θ',
    trap: 'Plugging degrees into small-angle formulas.',
    correctConcept: 'The approximation sinθ ≈ θ is mathematically valid ONLY when θ is in RADIANS. (e.g. 5° = 5π/180 = 0.0873 rad).',
    formula: '\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180^\\circ}',
    highYieldTag: 'Radian Hygiene'
  },
  {
    id: 'trap-28',
    title: 'Pendulum Period Increases when Gravity Decreases',
    trap: 'Thinking lower gravity makes a pendulum swing faster.',
    correctConcept: 'T ∝ 1/√g. On the Moon where g is 1/6th of Earth\'s, period increases by √6 ≈ 2.45 times (swings much slower!). In free fall (g_eff = 0), T -> ∞ (stops oscillating).',
    formula: 'T \\propto \\frac{1}{\\sqrt{g}}',
    highYieldTag: 'Gravity Scaling'
  },
  {
    id: 'trap-29',
    title: 'String Tension is NOT Constant Throughout Pendulum Swing',
    trap: 'Assuming string tension is always equal to mg.',
    correctConcept: 'Tension \\mathcal{T} = mg cosθ + mv²/L. At turning points (v = 0), \\mathcal{T} = mg cosθ_0 < mg. At the bottom (v = v_max), \\mathcal{T} = mg + mv_max²/L > mg!',
    formula: '\\mathcal{T} = m g \\cos\\theta + \\frac{m v^2}{L}',
    highYieldTag: 'Circular Forces'
  },
  {
    id: 'trap-30',
    title: 'Energy Frequency Doubling in SHM',
    trap: 'Assuming kinetic energy oscillates at frequency f.',
    correctConcept: 'Because K(t) ∝ sin²(ωt) = ½(1 - cos2ωt), kinetic energy oscillates at TWICE the frequency (2f) and half the period (T/2) of displacement!',
    formula: 'f_E = 2f, \\qquad T_E = \\frac{T}{2}',
    highYieldTag: 'Frequency Doubling'
  }
];

// ── 24 SCIENTIFIC BENCHMARK NUMERICAL VALIDATION TESTS ──────────────────────

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Test A: Period, Frequency & Angular Frequency Relations',
    category: 'Kinematics',
    inputs: {
      'Period (T)': '2.0 s'
    },
    expectedFormula: 'f = 1/T, \\quad \\omega = 2\\pi / T',
    expectedResult: 'f = 0.5 Hz, \\quad \\omega = 3.14159 rad/s (\\pi rad/s)',
    scientificCheck: '1 / 2.0 = 0.500 Hz; 2π / 2.0 = π ≈ 3.14159265 rad/s.'
  },
  {
    id: 'test-b',
    name: 'Test B: Number of Oscillations in Given Time',
    category: 'Kinematics',
    inputs: {
      'Frequency (f)': '2.0 Hz',
      'Elapsed Time (Δt)': '60.0 s'
    },
    expectedFormula: 'N = f \\Delta t',
    expectedResult: 'N = 120 complete oscillations',
    scientificCheck: '2.0 × 60.0 = 120 cycles.'
  },
  {
    id: 'test-c',
    name: 'Test C: SHM Displacement Function at t = 0',
    category: 'Displacement',
    inputs: {
      'Equation': 'x(t) = 0.1 cos(4t)',
      'Time (t)': '0 s'
    },
    expectedFormula: 'x(0) = A \\cos(0) = A',
    expectedResult: 'x(0) = 0.1 m, \\quad A = 0.1 m, \\quad \\omega = 4 rad/s',
    scientificCheck: '0.1 × cos(0) = 0.1 m.'
  },
  {
    id: 'test-d',
    name: 'Test D: Period and Frequency from Angular Frequency',
    category: 'Kinematics',
    inputs: {
      'Angular Frequency (ω)': '4.0 rad/s'
    },
    expectedFormula: 'T = 2\\pi / \\omega, \\quad f = \\omega / (2\\pi)',
    expectedResult: 'T ≈ 1.5708 s (\\pi/2 s), \\quad f ≈ 0.63662 Hz',
    scientificCheck: '2π / 4 = π/2 ≈ 1.570796 s; 4 / (2π) ≈ 0.6366198 Hz.'
  },
  {
    id: 'test-e',
    name: 'Test E: Maximum Speed in SHM',
    category: 'Velocity',
    inputs: {
      'Amplitude (A)': '0.1 m',
      'Angular Frequency (ω)': '4.0 rad/s'
    },
    expectedFormula: 'v_{\\text{max}} = A \\omega',
    expectedResult: 'v_max = 0.40 m/s',
    scientificCheck: '0.1 × 4.0 = 0.40 m/s.'
  },
  {
    id: 'test-f',
    name: 'Test F: Maximum Acceleration Magnitude in SHM',
    category: 'Acceleration',
    inputs: {
      'Amplitude (A)': '0.1 m',
      'Angular Frequency (ω)': '4.0 rad/s'
    },
    expectedFormula: 'a_{\\text{max}} = A \\omega^2',
    expectedResult: 'a_max = 1.60 m/s²',
    scientificCheck: '0.1 × (4.0)² = 0.1 × 16 = 1.60 m/s².'
  },
  {
    id: 'test-g',
    name: 'Test G: Instantaneous Speed from Displacement',
    category: 'Velocity',
    inputs: {
      'Amplitude (A)': '0.1 m',
      'Angular Frequency (ω)': '4.0 rad/s',
      'Displacement (x)': '0.06 m'
    },
    expectedFormula: '|v| = \\omega \\sqrt{A^2 - x^2}',
    expectedResult: '|v| = 0.32 m/s (v = \\pm 0.32 m/s)',
    scientificCheck: '4.0 × √(0.10² - 0.06²) = 4.0 × √(0.01 - 0.0036) = 4.0 × √0.0064 = 4.0 × 0.08 = 0.32 m/s.'
  },
  {
    id: 'test-h',
    name: 'Test H: Acceleration from Displacement',
    category: 'Acceleration',
    inputs: {
      'Displacement (x)': '0.06 m',
      'Angular Frequency (ω)': '4.0 rad/s'
    },
    expectedFormula: 'a = -\\omega^2 x',
    expectedResult: 'a = -0.96 m/s²',
    scientificCheck: '-(4.0)² × 0.06 = -16 × 0.06 = -0.96 m/s².'
  },
  {
    id: 'test-i',
    name: 'Test I: Amplitude & Phase from Initial Conditions',
    category: 'Initial Conditions',
    inputs: {
      'Initial Position (x_0)': '0.06 m',
      'Initial Velocity (v_0)': '-0.32 m/s',
      'Angular Frequency (ω)': '4.0 rad/s'
    },
    expectedFormula: 'A = \\sqrt{x_0^2 + (v_0/\\omega)^2}, \\quad \\cos\\phi = x_0/A, \\quad \\sin\\phi = -v_0/(A\\omega)',
    expectedResult: 'A = 0.10 m, \\quad \\phi ≈ 0.9273 rad (53.13°)',
    scientificCheck: '√(0.06² + (-0.32/4)²) = √(0.0036 + 0.0064) = 0.10 m. cosφ = 0.6, sinφ = +0.8 => φ = atan2(0.8, 0.6) ≈ 0.927295 rad.'
  },
  {
    id: 'test-j',
    name: 'Test J: Spring Constant from Angular Frequency and Mass',
    category: 'Force & Springs',
    inputs: {
      'Mass (m)': '0.50 kg',
      'Angular Frequency (ω)': '4.0 rad/s'
    },
    expectedFormula: 'k = m \\omega^2',
    expectedResult: 'k = 8.0 N/m',
    scientificCheck: '0.50 × (4.0)² = 0.50 × 16 = 8.0 N/m.'
  },
  {
    id: 'test-k',
    name: 'Test K: Total Mechanical Energy in SHM',
    category: 'Energy',
    inputs: {
      'Spring Constant (k)': '8.0 N/m',
      'Amplitude (A)': '0.10 m'
    },
    expectedFormula: 'E = \\frac{1}{2} k A^2',
    expectedResult: 'E = 0.040 J (40 mJ)',
    scientificCheck: '0.5 × 8.0 × (0.10)² = 4.0 × 0.01 = 0.040 J.'
  },
  {
    id: 'test-l',
    name: 'Test L: Potential Energy at Given Displacement',
    category: 'Energy',
    inputs: {
      'Displacement (x)': '0.06 m',
      'Spring Constant (k)': '8.0 N/m'
    },
    expectedFormula: 'U = \\frac{1}{2} k x^2',
    expectedResult: 'U = 0.0144 J (14.4 mJ)',
    scientificCheck: '0.5 × 8.0 × (0.06)² = 4.0 × 0.0036 = 0.0144 J.'
  },
  {
    id: 'test-m',
    name: 'Test M: Kinetic Energy & Conservation Check',
    category: 'Energy',
    inputs: {
      'Total Energy (E)': '0.040 J',
      'Potential Energy (U)': '0.0144 J'
    },
    expectedFormula: 'K = E - U = \\frac{1}{2} k (A^2 - x^2)',
    expectedResult: 'K = 0.0256 J (25.6 mJ), \\quad K + U = 0.040 J',
    scientificCheck: '0.040 - 0.0144 = 0.0256 J. Direct check: 0.5 × 0.50 × (0.32)² = 0.25 × 0.1024 = 0.0256 J. Matches identically!'
  },
  {
    id: 'test-n',
    name: 'Test N: Equal Kinetic and Potential Energy Position',
    category: 'Energy',
    inputs: {
      'Amplitude (A)': '0.10 m'
    },
    expectedFormula: '|x| = A / \\sqrt{2}',
    expectedResult: '|x| ≈ 0.07071 m (7.07 cm), \\quad K = U = 0.020 J',
    scientificCheck: '0.10 / √2 ≈ 0.07071068 m. U = 0.5 × 8 × (0.07071)² = 4 × 0.005 = 0.020 J = E/2.'
  },
  {
    id: 'test-o',
    name: 'Test O: Mass-Spring System Angular Frequency and Period',
    category: 'Force & Springs',
    inputs: {
      'Mass (m)': '0.50 kg',
      'Spring Constant (k)': '200.0 N/m'
    },
    expectedFormula: '\\omega = \\sqrt{k/m}, \\quad T = 2\\pi / \\omega',
    expectedResult: 'ω = 20.0 rad/s, \\quad T ≈ 0.31416 s (\\pi/10 s)',
    scientificCheck: '√(200 / 0.5) = √400 = 20.0 rad/s; 2π / 20 = π/10 ≈ 0.314159 s.'
  },
  {
    id: 'test-p',
    name: 'Test P: Vertical Spring Static Extension and Period',
    category: 'Vertical Springs',
    inputs: {
      'Mass (m)': '0.50 kg',
      'Spring Constant (k)': '200.0 N/m',
      'Gravity (g)': '9.80 m/s²'
    },
    expectedFormula: '\\Delta L_{\\text{eq}} = m g / k, \\quad T = 2\\pi \\sqrt{m/k}',
    expectedResult: 'ΔL_eq = 0.0245 m (2.45 cm), \\quad T ≈ 0.31416 s',
    scientificCheck: '(0.50 × 9.80) / 200 = 4.90 / 200 = 0.0245 m. Period matches Test O identically.'
  },
  {
    id: 'test-q',
    name: 'Test Q: Parallel Springs Effective Stiffness and Period',
    category: 'Spring Combinations',
    inputs: {
      'Spring 1 (k_1)': '100.0 N/m',
      'Spring 2 (k_2)': '300.0 N/m',
      'Mass (m)': '1.0 kg'
    },
    expectedFormula: 'k_{\\text{eff}} = k_1 + k_2, \\quad T = 2\\pi \\sqrt{m/k_{\\text{eff}}}',
    expectedResult: 'k_eff = 400.0 N/m, \\quad T ≈ 0.31416 s',
    scientificCheck: '100 + 300 = 400 N/m. T = 2π√(1.0 / 400) = 2π / 20 = π/10 ≈ 0.31416 s.'
  },
  {
    id: 'test-r',
    name: 'Test R: Series Springs Effective Stiffness and Period',
    category: 'Spring Combinations',
    inputs: {
      'Spring 1 (k_1)': '100.0 N/m',
      'Spring 2 (k_2)': '300.0 N/m',
      'Mass (m)': '1.0 kg'
    },
    expectedFormula: 'k_{\\text{eff}} = (k_1 k_2)/(k_1 + k_2), \\quad T = 2\\pi \\sqrt{m/k_{\\text{eff}}}',
    expectedResult: 'k_eff = 75.0 N/m, \\quad T ≈ 0.72552 s',
    scientificCheck: '(100 × 300) / 400 = 30000 / 400 = 75.0 N/m. T = 2π√(1.0 / 75) = 2π / 8.66025 ≈ 0.72552 s.'
  },
  {
    id: 'test-s',
    name: 'Test S: Simple Pendulum Small-Angle Period and Frequency',
    category: 'Simple Pendulum',
    inputs: {
      'Length (L)': '1.0 m',
      'Gravity (g)': '9.80 m/s²'
    },
    expectedFormula: 'T = 2\\pi \\sqrt{L/g}, \\quad \\omega = \\sqrt{g/L}',
    expectedResult: 'T ≈ 2.00709 s, \\quad \\omega ≈ 3.1305 rad/s',
    scientificCheck: '2π × √(1.0 / 9.80) = 2π / 3.130495 ≈ 2.00709 s.'
  },
  {
    id: 'test-t',
    name: 'Test T: Pendulum Length Quadrupling (Period Doubling)',
    category: 'Simple Pendulum',
    inputs: {
      'Initial Length (L_1)': 'L',
      'Final Length (L_2)': '4L',
      'Gravity (g)': 'Constant'
    },
    expectedFormula: 'T_2 / T_1 = \\sqrt{L_2 / L_1}',
    expectedResult: 'T_2 = 2.0 × T_1 (period doubles)',
    scientificCheck: '√(4.0) = 2.000.'
  },
  {
    id: 'test-u',
    name: 'Test U: Pendulum Gravity Halving (Period Increases by √2)',
    category: 'Simple Pendulum',
    inputs: {
      'Initial Gravity (g_1)': 'g',
      'Final Gravity (g_2)': 'g / 2',
      'Length (L)': 'Constant'
    },
    expectedFormula: 'T_2 / T_1 = \\sqrt{g_1 / g_2}',
    expectedResult: 'T_2 = \\sqrt{2} × T_1 ≈ 1.4142 × T_1',
    scientificCheck: '√(1 / 0.5) = √2 ≈ 1.41421356.'
  },
  {
    id: 'test-v',
    name: 'Test V: Pendulum Maximum Speed Comparison (Exact vs Small-Angle)',
    category: 'Simple Pendulum',
    inputs: {
      'Length (L)': '1.0 m',
      'Gravity (g)': '9.80 m/s²',
      'Angular Amplitude (θ_0)': '0.10 rad (5.73°)'
    },
    expectedFormula: 'v_{\\text{exact}} = \\sqrt{2gL(1-\\cos\\theta_0)}, \\quad v_{\\text{approx}} = \\theta_0 \\sqrt{gL}',
    expectedResult: 'v_exact ≈ 0.31292 m/s, \\quad v_approx ≈ 0.31305 m/s',
    scientificCheck: 'cos(0.10) = 0.995004165. 2 × 9.8 × (1 - 0.995004165) = 19.6 × 0.00499583 = 0.0979184 => √0.0979184 = 0.312919 m/s. Small angle: 0.10 × √9.80 = 0.313050 m/s. Difference is only 0.04%!'
  },
  {
    id: 'test-w',
    name: 'Test W: Seconds Pendulum Exact Length on Earth',
    category: 'Simple Pendulum',
    inputs: {
      'Period (T)': '2.0 s',
      'Gravity (g)': '9.80 m/s²'
    },
    expectedFormula: 'L = g T^2 / (4\\pi^2) = g / \\pi^2',
    expectedResult: 'L ≈ 0.99297 m ≈ 0.993 m',
    scientificCheck: '9.80 / (3.14159265)² = 9.80 / 9.8696044 = 0.992947 m.'
  },
  {
    id: 'test-x',
    name: 'Test X: Boundary and Invalid Inputs Defensive Sanitization',
    category: 'Input Validation',
    inputs: {
      'Mass': 'm <= 0 rejected (requires m > 0)',
      'Spring Constant': 'k <= 0 rejected (requires k > 0)',
      'Length': 'L <= 0 rejected (requires L > 0)',
      'Gravity': 'g <= 0 rejected (requires g > 0)',
      'Amplitude': 'A < 0 clamped to |A|'
    },
    expectedFormula: 'Defensive validation guards prevent division by zero, negative square roots, NaN, and Infinity in UI',
    expectedResult: 'Graceful fallback to physical boundaries; zero NaN or Infinity leaks',
    scientificCheck: 'Confirmed that all simulator calculation functions clamp parameters to positive physical ranges.'
  }
];
