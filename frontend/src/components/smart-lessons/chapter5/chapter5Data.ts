export interface ConceptMeta {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  learningMilestones: string[];
}

export const CHAPTER_META = {
  id: 'phy_work_energy',
  chapterNumber: 5,
  title: 'Work, Energy and Power',
  subject: 'Physics',
  totalModules: 9,
  estimatedTime: '3.2 Hours',
  standard: 'IISER IAT / NCERT Class 11',
  syllabusScope: 'Work done by constant & variable forces; Work–energy theorem; Kinetic and potential energy; Conservative & nonconservative forces; Conservation of mechanical energy; Spring potential energy; Power; Elastic and inelastic collisions.'
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'work_meaning',
    slug: 'work-and-physical-meaning',
    title: 'Work and Its Physical Meaning',
    shortTitle: 'Work Definition',
    duration: '18 min',
    difficulty: 'Easy',
    description: 'Physical meaning of mechanical work, scalar product W = F · s = Fs cos θ, positive, negative, and zero work, and SI units.',
    learningMilestones: [
      'Contrast everyday effort with mechanical work',
      'Master scalar product definition W = F · s',
      'Distinguish positive, negative, and zero work',
      'Understand normal force and frictional work conditions'
    ]
  },
  {
    id: 'kinetic_work_energy',
    slug: 'kinetic-energy-work-energy-theorem',
    title: 'Kinetic Energy and the Work–Energy Theorem',
    shortTitle: 'Work-Energy Theorem',
    duration: '22 min',
    difficulty: 'Medium',
    description: 'Definition and derivation of kinetic energy K = ½mv², work–energy theorem W_net = ΔK for constant forces, and frame dependence.',
    learningMilestones: [
      'Derive K = ½mv² from Newton\'s Second Law',
      'Formulate Work-Energy Theorem W_net = ΔK',
      'Interpret physical sign of net work',
      'Compare kinetic energy with momentum p²/(2m)'
    ]
  },
  {
    id: 'variable_work',
    slug: 'work-done-by-variable-force',
    title: 'Work Done by a Variable Force',
    shortTitle: 'Variable Force Work',
    duration: '20 min',
    difficulty: 'Medium',
    description: 'Limitations of constant-force formulas, Riemann sum discretization, integral definition W = ∫ F_x dx, and signed area under F–x graphs.',
    learningMilestones: [
      'Explain why W = Fs cos θ fails for changing forces',
      'Formulate definite integral W = ∫ F_x(x) dx',
      'Interpret signed area under F–x curves vs F–t curves',
      'Compute work for linear, spring, and polynomial forces'
    ]
  },
  {
    id: 'variable_work_energy',
    slug: 'work-energy-theorem-variable-force',
    title: 'Work–Energy Theorem for a Variable Force',
    shortTitle: 'Variable Work-Energy',
    duration: '22 min',
    difficulty: 'Hard',
    description: 'Differential and integral derivations of W_net = ΔK for position-dependent and curved trajectories, and multi-force work accumulation.',
    learningMilestones: [
      'Derive work-energy theorem via calculus: F_net · dr = m v · dv',
      'Integrate net variable work to find final speed',
      'Sum work over multi-force piecewise trajectories',
      'Avoid common single-force misapplications'
    ]
  },
  {
    id: 'potential_energy',
    slug: 'potential-energy-conservative-forces',
    title: 'Potential Energy and Conservative Forces',
    shortTitle: 'Potential Energy',
    duration: '20 min',
    difficulty: 'Medium',
    description: 'Configuration energy, conservative vs nonconservative forces, path-independence, W_c = -ΔU, gravitational potential energy, and F_x = -dU/dx.',
    learningMilestones: [
      'Define potential energy as configuration energy',
      'Distinguish conservative vs nonconservative forces',
      'Derive fundamental relation W_conservative = -ΔU',
      'Relate 1D force to potential gradient F_x = -dU/dx'
    ]
  },
  {
    id: 'mechanical_conservation',
    slug: 'conservation-of-mechanical-energy',
    title: 'Conservation of Mechanical Energy',
    shortTitle: 'Mechanical Conservation',
    duration: '25 min',
    difficulty: 'Medium',
    description: 'Total mechanical energy E_mech = K + U, isolated conservative system conservation, free fall, frictionless ramps, pendulums, and nonconservative work W_nc = ΔE_mech.',
    learningMilestones: [
      'State conservation of mechanical energy: K_i + U_i = K_f + U_f',
      'Analyze gravitational potential-kinetic exchange in free fall',
      'Prove path-independence of speed on frictionless inclines',
      'Incorporate nonconservative work: W_nc = ΔE_mech'
    ]
  },
  {
    id: 'spring_potential',
    slug: 'potential-energy-of-spring',
    title: 'Potential Energy of a Spring',
    shortTitle: 'Spring Energy',
    duration: '20 min',
    difficulty: 'Medium',
    description: 'Hooke\'s law restoring force F_s = -kx, work in stretching/compression, elastic potential energy U_s = ½kx², and spring work W_s = ½k(x_i² - x_f²).',
    learningMilestones: [
      'Analyze Hooke\'s law restoring direction F_s = -kx',
      'Derive elastic potential energy U_s = ½kx² from area/integration',
      'Calculate spring work W_s = ½k(x_i² - x_f²)',
      'Solve horizontal and vertical spring-mass dynamics'
    ]
  },
  {
    id: 'power',
    slug: 'power',
    title: 'Power and Efficiency',
    shortTitle: 'Power & Efficiency',
    duration: '18 min',
    difficulty: 'Easy',
    description: 'Rate of energy transfer, average power P_avg = ΔW/Δt, instantaneous power P = dW/dt = F · v, SI watt, mechanical efficiency, and vehicle engines.',
    learningMilestones: [
      'Distinguish work done from rate of doing work',
      'Derive instantaneous power equation P = F · v = Fv cos θ',
      'Apply power concepts to elevator lifting and vehicle acceleration',
      'Define dimensionless mechanical efficiency η = P_useful / P_input'
    ]
  },
  {
    id: 'collisions',
    slug: 'collisions',
    title: 'Collisions in One & Two Dimensions',
    shortTitle: 'Collisions Dynamics',
    duration: '28 min',
    difficulty: 'Hard',
    description: 'Impulsive contact interactions, isolated-system momentum conservation, elastic vs inelastic collisions, coefficient of restitution e, and kinetic energy loss.',
    learningMilestones: [
      'Differentiate momentum conservation from kinetic energy conservation',
      'Solve 1D perfectly elastic collisions using relative speed relation',
      'Derive common velocity and kinetic energy loss for perfectly inelastic collisions',
      'Apply coefficient of restitution e across collision regimes'
    ]
  }
];

export interface FormulaItem {
  id: string;
  name: string;
  category: string;
  latex: string;
  description: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  conditions: string;
}

export const FORMULAS: FormulaItem[] = [
  {
    id: 'f1',
    name: 'Work Done by Constant Force',
    category: 'Work & Energy Foundations',
    latex: 'W = \\vec{F} \\cdot \\vec{s} = F s \\cos\\theta',
    description: 'Scalar product of constant force and displacement vector.',
    variables: [
      { symbol: 'W', meaning: 'Work done', unit: 'J (Joules)' },
      { symbol: 'F', meaning: 'Magnitude of force', unit: 'N' },
      { symbol: 's', meaning: 'Magnitude of displacement', unit: 'm' },
      { symbol: '\\theta', meaning: 'Angle between force and displacement vectors', unit: 'rad or deg' }
    ],
    conditions: 'Valid strictly for constant force along straight displacement of a particle.'
  },
  {
    id: 'f2',
    name: 'Work Done by 1D Variable Force',
    category: 'Variable Force Work',
    latex: 'W = \\int_{x_i}^{x_f} F_x(x)\\,dx',
    description: 'Work computed as the definite integral (signed area under F–x curve).',
    variables: [
      { symbol: 'W', meaning: 'Work done', unit: 'J' },
      { symbol: 'F_x(x)', meaning: 'Position-dependent force component', unit: 'N' },
      { symbol: 'x_i, x_f', meaning: 'Initial and final positions', unit: 'm' }
    ],
    conditions: '1D motion where force is a continuous or piecewise function of position.'
  },
  {
    id: 'f3',
    name: 'Work as a Vector Line Integral',
    category: 'Variable Force Work',
    latex: 'W = \\int_C \\vec{F} \\cdot d\\vec{r} = \\int (F_x dx + F_y dy + F_z dz)',
    description: 'Work done by arbitrary 3D force along trajectory curve C.',
    variables: [
      { symbol: '\\vec{F}', meaning: 'Force vector field', unit: 'N' },
      { symbol: 'd\\vec{r}', meaning: 'Infinitesimal displacement element', unit: 'm' },
      { symbol: 'C', meaning: 'Trajectory path', unit: 'dimensionless' }
    ],
    conditions: 'General formulation for any force along any path.'
  },
  {
    id: 'f4',
    name: 'Translational Kinetic Energy',
    category: 'Work & Energy Foundations',
    latex: 'K = \\frac{1}{2}mv^2 = \\frac{p^2}{2m}',
    description: 'Energy of motion of a particle with mass m and speed v.',
    variables: [
      { symbol: 'K', meaning: 'Kinetic energy', unit: 'J' },
      { symbol: 'm', meaning: 'Mass of particle', unit: 'kg' },
      { symbol: 'v', meaning: 'Speed relative to reference frame', unit: 'm/s' },
      { symbol: 'p', meaning: 'Magnitude of linear momentum (p = mv)', unit: 'kg·m/s' }
    ],
    conditions: 'Classical non-relativistic speed (v << c). Always scalar and K ≥ 0.'
  },
  {
    id: 'f5',
    name: 'Work–Energy Theorem (Net Work)',
    category: 'Work & Energy Foundations',
    latex: 'W_{\\text{net}} = \\Delta K = K_f - K_i = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2',
    description: 'The net work done by all acting forces equals the change in kinetic energy.',
    variables: [
      { symbol: 'W_{\\text{net}}', meaning: 'Work done by vector sum of ALL external forces', unit: 'J' },
      { symbol: '\\Delta K', meaning: 'Change in kinetic energy', unit: 'J' }
    ],
    conditions: 'Valid in an inertial reference frame for particles and non-deformable bodies.'
  },
  {
    id: 'f6',
    name: 'Conservative Force & Potential Energy',
    category: 'Potential Energy & Conservation',
    latex: 'W_c = -\\Delta U = -(U_f - U_i) = U_i - U_f',
    description: 'Work done by a conservative force equals the negative change in potential energy.',
    variables: [
      { symbol: 'W_c', meaning: 'Work done by conservative force', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Change in potential energy', unit: 'J' }
    ],
    conditions: 'Applies strictly to conservative interactions (gravity, electrostatic, ideal spring).'
  },
  {
    id: 'f7',
    name: '1D Force from Potential Gradient',
    category: 'Potential Energy & Conservation',
    latex: 'F_x = -\\frac{dU}{dx}',
    description: 'Conservative force is the negative spatial derivative of potential energy.',
    variables: [
      { symbol: 'F_x', meaning: 'Force component in x-direction', unit: 'N' },
      { symbol: 'dU/dx', meaning: 'Spatial derivative (slope) of U(x)', unit: 'J/m = N' }
    ],
    conditions: '1D conservative force field. In 3D: F = -∇U.'
  },
  {
    id: 'f8',
    name: 'Gravitational Potential Energy (Near Earth)',
    category: 'Potential Energy & Conservation',
    latex: 'U_g(y) = m g y',
    description: 'Potential energy of mass m at height y above chosen reference plane (y = 0).',
    variables: [
      { symbol: 'U_g', meaning: 'Gravitational potential energy', unit: 'J' },
      { symbol: 'm', meaning: 'Mass', unit: 'kg' },
      { symbol: 'g', meaning: 'Local gravitational acceleration', unit: 'm/s²' },
      { symbol: 'y', meaning: 'Vertical coordinate above datum', unit: 'm' }
    ],
    conditions: 'Near-surface approximation where g is uniform (height drop h << R_Earth).'
  },
  {
    id: 'f9',
    name: 'Conservation of Mechanical Energy',
    category: 'Potential Energy & Conservation',
    latex: 'E_{\\text{mech}} = K + U = \\text{constant} \\implies K_i + U_i = K_f + U_f',
    description: 'Total mechanical energy remains constant when only conservative forces do work.',
    variables: [
      { symbol: 'E_{\\text{mech}}', meaning: 'Total mechanical energy', unit: 'J' },
      { symbol: 'K, U', meaning: 'Total kinetic and potential energy', unit: 'J' }
    ],
    conditions: 'Isolated system where work done by nonconservative forces W_nc = 0.'
  },
  {
    id: 'f10',
    name: 'Work-Energy with Nonconservative Forces',
    category: 'Potential Energy & Conservation',
    latex: 'W_{\\text{nc}} = \\Delta E_{\\text{mech}} = (K_f + U_f) - (K_i + U_i)',
    description: 'Work done by nonconservative forces (friction, drag) equals change in mechanical energy.',
    variables: [
      { symbol: 'W_{\\text{nc}}', meaning: 'Work by nonconservative forces', unit: 'J' },
      { symbol: '\\Delta E_{\\text{mech}}', meaning: 'Mechanical energy change (usually < 0)', unit: 'J' }
    ],
    conditions: 'All conservative interactions are represented by U; remainder is grouped in W_nc.'
  },
  {
    id: 'f11',
    name: 'Hooke\'s Law Restoring Force',
    category: 'Spring Dynamics',
    latex: 'F_s = -k x',
    description: 'Restoring force exerted by an ideal elastic spring displaced by x from natural length.',
    variables: [
      { symbol: 'F_s', meaning: 'Spring force', unit: 'N' },
      { symbol: 'k', meaning: 'Spring constant / stiffness', unit: 'N/m' },
      { symbol: 'x', meaning: 'Displacement from unstretched natural length', unit: 'm' }
    ],
    conditions: 'Within elastic proportional limit of the spring.'
  },
  {
    id: 'f12',
    name: 'Elastic Potential Energy of Spring',
    category: 'Spring Dynamics',
    latex: 'U_s = \\frac{1}{2}k x^2',
    description: 'Energy stored in a spring extended or compressed by displacement x.',
    variables: [
      { symbol: 'U_s', meaning: 'Elastic potential energy', unit: 'J' },
      { symbol: 'k', meaning: 'Spring constant', unit: 'N/m' },
      { symbol: 'x', meaning: 'Extension (x > 0) or compression (x < 0)', unit: 'm' }
    ],
    conditions: 'Ideal massless spring with U = 0 defined at natural length x = 0.'
  },
  {
    id: 'f13',
    name: 'Work Done by Spring Force',
    category: 'Spring Dynamics',
    latex: 'W_s = \\frac{1}{2}k(x_i^2 - x_f^2) = -\\Delta U_s',
    description: 'Work exerted by the spring on an attached body from position x_i to x_f.',
    variables: [
      { symbol: 'W_s', meaning: 'Work done by spring', unit: 'J' },
      { symbol: 'x_i, x_f', meaning: 'Initial and final displacements from natural length', unit: 'm' }
    ],
    conditions: 'Ideal spring. Positive when spring moves toward natural length; negative when displaced away.'
  },
  {
    id: 'f14',
    name: 'Average & Instantaneous Power',
    category: 'Power & Dynamics',
    latex: 'P_{\\text{avg}} = \\frac{\\Delta W}{\\Delta t}, \\quad P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v} = F v \\cos\\theta',
    description: 'Rate at which work is performed or energy is transferred.',
    variables: [
      { symbol: 'P', meaning: 'Instantaneous power', unit: 'W (Watt) = J/s' },
      { symbol: '\\vec{F}', meaning: 'Applied force vector', unit: 'N' },
      { symbol: '\\vec{v}', meaning: 'Instantaneous velocity vector', unit: 'm/s' },
      { symbol: '\\theta', meaning: 'Angle between force and velocity', unit: 'rad or deg' }
    ],
    conditions: 'Instantaneous scalar product of force and current velocity.'
  },
  {
    id: 'f15',
    name: '1D Elastic Collision Velocities',
    category: 'Collision Mechanics',
    latex: 'v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u_1 + \\frac{2m_2}{m_1 + m_2}u_2, \\quad v_2 = \\frac{2m_1}{m_1 + m_2}u_1 + \\frac{m_2 - m_1}{m_1 + m_2}u_2',
    description: 'Exact post-collision velocities for head-on perfectly elastic collision (e = 1).',
    variables: [
      { symbol: 'm_1, m_2', meaning: 'Masses of colliding bodies', unit: 'kg' },
      { symbol: 'u_1, u_2', meaning: 'Initial velocities', unit: 'm/s' },
      { symbol: 'v_1, v_2', meaning: 'Final velocities', unit: 'm/s' }
    ],
    conditions: '1D isolated system where both total momentum and kinetic energy are conserved.'
  },
  {
    id: 'f16',
    name: 'Coefficient of Restitution & Inelastic Loss',
    category: 'Collision Mechanics',
    latex: 'e = \\frac{v_2 - v_1}{u_1 - u_2}, \\quad \\Delta K_{\\text{loss}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(1 - e^2)(u_1 - u_2)^2',
    description: 'Ratio of separation speed to approach speed along line of impact and kinetic energy loss.',
    variables: [
      { symbol: 'e', meaning: 'Coefficient of restitution (0 ≤ e ≤ 1)', unit: 'dimensionless' },
      { symbol: '\\Delta K_{\\text{loss}}', meaning: 'Kinetic energy dissipated into heat/deformation', unit: 'J' }
    ],
    conditions: 'Passive 1D collision along line of impact. For e = 0, bodies move with v_common = (m1 u1 + m2 u2)/(m1 + m2).'
  }
];

export interface PracticeQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  conceptTested: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 1,
    question: 'A crate of mass 20.0 kg is pulled 5.0 m along a rough horizontal floor by a constant force F = 80.0 N directed at an angle of 37.0° above the horizontal (cos 37.0° = 0.80, sin 37.0° = 0.60). If the coefficient of kinetic friction is μ_k = 0.20 and g = 9.80 m/s², what is the net work done on the crate?',
    options: ['320.0 J', '172.0 J', '148.0 J', '96.0 J'],
    correctAnswer: 1,
    explanation: '1) Work by applied force: W_F = F · s · cos 37° = 80.0 × 5.0 × 0.80 = 320.0 J. 2) Vertical equilibrium: N + F sin 37° = mg ⟹ N = 20.0 × 9.80 - 80.0 × 0.60 = 196.0 - 48.0 = 148.0 N. 3) Friction force: f_k = μ_k · N = 0.20 × 148.0 = 29.6 N. 4) Work by friction: W_f = - f_k · s = - 29.6 × 5.0 = - 148.0 J. 5) Net work: W_net = W_F + W_f = 320.0 - 148.0 = 172.0 J.',
    conceptTested: 'Net Work Calculation with Angled Force & Friction',
    difficulty: 'Medium'
  },
  {
    id: 2,
    question: 'A 2.0 kg block is moving along the x-axis under the influence of a position-dependent force F(x) = (6x - 4) N, where x is in meters. If the block has a speed of 3.0 m/s at x = 1.0 m, what is its speed at x = 3.0 m?',
    options: ['4.0 m/s', '5.0 m/s', '6.0 m/s', '7.0 m/s'],
    correctAnswer: 1,
    explanation: 'By the Work-Energy Theorem: W_net = ΔK = ½ m (v_f² - v_i²). 1) Compute work by integrating F(x): W = ∫₁³ (6x - 4) dx = [3x² - 4x]₁³ = (3·3² - 4·3) - (3·1² - 4·1) = (27 - 12) - (3 - 4) = 15 - (-1) = 16.0 J. 2) Equate to ΔK: 16.0 J = ½ (2.0) (v_f² - 3.0²) ⟹ 16.0 = v_f² - 9.0 ⟹ v_f² = 25.0 ⟹ v_f = 5.0 m/s.',
    conceptTested: 'Work-Energy Theorem for a 1D Variable Force',
    difficulty: 'Medium'
  },
  {
    id: 3,
    question: 'A particle moves in a 1D conservative force field with potential energy function U(x) = 2x³ - 9x² + 12x + 5 (where U is in Joules and x is in meters). At which position does the particle experience zero force in a stable equilibrium?',
    options: ['x = 1.0 m', 'x = 2.0 m', 'x = 3.0 m', 'x = 0.5 m'],
    correctAnswer: 1,
    explanation: 'Force is related to potential energy by F(x) = -dU/dx. 1) dU/dx = 6x² - 18x + 12. For equilibrium F = 0 ⟹ 6(x² - 3x + 2) = 0 ⟹ (x - 1)(x - 2) = 0 ⟹ x = 1.0 m or x = 2.0 m. 2) For STABLE equilibrium, U(x) must be a local minimum, requiring d²U/dx² > 0. Second derivative: d²U/dx² = 12x - 18. At x = 1.0 m: 12(1) - 18 = -6 < 0 (Unstable). At x = 2.0 m: 12(2) - 18 = +6 > 0 (Stable minimum). Thus stable equilibrium is at x = 2.0 m.',
    conceptTested: 'Potential Energy Gradient, Equilibrium & Stability',
    difficulty: 'Hard'
  },
  {
    id: 4,
    question: 'A mass m is attached to a light spring of stiffness k resting on a frictionless horizontal floor. The spring is compressed by a distance x_0 from its natural length and released from rest. What is the maximum speed attained by the mass during oscillation?',
    options: ['x_0 √(k / m)', 'x_0 √(2k / m)', 'x_0 (k / m)', '½ x_0 √(k / m)'],
    correctAnswer: 0,
    explanation: 'By Conservation of Mechanical Energy: E_total = K + U_s = constant. At maximum compression x = x_0, speed is zero: E_total = 0 + ½ k x_0². Maximum speed occurs at the equilibrium position (x = 0), where potential energy is completely converted into kinetic energy: ½ m v_max² = ½ k x_0² ⟹ v_max = x_0 √(k / m).',
    conceptTested: 'Spring Potential Energy to Kinetic Energy Conversion',
    difficulty: 'Easy'
  },
  {
    id: 5,
    question: 'An electric motor with 80% mechanical efficiency lifts an elevator car of total mass 1200 kg vertically upward at a constant speed of 2.50 m/s. Taking g = 9.80 m/s², what electrical power must be supplied to the motor?',
    options: ['29.4 kW', '36.75 kW', '23.52 kW', '42.0 kW'],
    correctAnswer: 1,
    explanation: '1) Tension required to lift at constant speed: T = mg = 1200 kg × 9.80 m/s² = 11,760 N. 2) Useful output power: P_out = T · v = 11,760 N × 2.50 m/s = 29,400 W = 29.40 kW. 3) Given efficiency η = P_out / P_in = 0.80: P_in = P_out / 0.80 = 29.40 kW / 0.80 = 36.75 kW.',
    conceptTested: 'Instantaneous Power and Mechanical Efficiency',
    difficulty: 'Medium'
  },
  {
    id: 6,
    question: 'A body of mass 4.0 kg moving at 6.0 m/s collides head-on with a stationary body of mass 2.0 kg. If the collision is perfectly elastic (e = 1.0), what are the velocities of the 4.0 kg and 2.0 kg bodies after collision?',
    options: [
      'v1 = 2.0 m/s, v2 = 8.0 m/s',
      'v1 = 3.0 m/s, v2 = 6.0 m/s',
      'v1 = 0.0 m/s, v2 = 12.0 m/s',
      'v1 = 1.5 m/s, v2 = 9.0 m/s'
    ],
    correctAnswer: 0,
    explanation: 'For a 1D elastic collision with stationary target (u2 = 0): v1 = ((m1 - m2)/(m1 + m2)) u1 = ((4.0 - 2.0)/(4.0 + 2.0)) × 6.0 = (2/6) × 6.0 = 2.0 m/s. v2 = ((2 m1)/(m1 + m2)) u1 = (2 × 4.0 / 6.0) × 6.0 = (8/6) × 6.0 = 8.0 m/s. Check momentum: Initial P = 4×6 = 24 kg·m/s; Final P = 4×2 + 2×8 = 8 + 16 = 24 kg·m/s (Conserved). Check energy: Initial K = ½(4)(36) = 72 J; Final K = ½(4)(4) + ½(2)(64) = 8 + 64 = 72 J (Conserved).',
    conceptTested: '1D Perfectly Elastic Collision Formulae',
    difficulty: 'Medium'
  },
  {
    id: 7,
    question: 'A 0.50 kg clay ball traveling horizontally at 12.0 m/s collides with and sticks completely to an initially stationary 1.50 kg wooden block resting on a frictionless table. What percentage of the initial kinetic energy is lost in this collision?',
    options: ['25%', '50%', '75%', '85%'],
    correctAnswer: 2,
    explanation: '1) Initial kinetic energy: K_i = ½ m1 u1² = ½ (0.50) (12.0)² = 0.50 × 0.50 × 144 = 36.0 J. 2) By momentum conservation, common velocity: v_common = (m1 u1) / (m1 + m2) = (0.50 × 12.0) / (0.50 + 1.50) = 6.0 / 2.0 = 3.0 m/s. 3) Final kinetic energy: K_f = ½ (m1 + m2) v_common² = ½ (2.0) (3.0)² = 9.0 J. 4) Kinetic energy lost: ΔK_loss = 36.0 - 9.0 = 27.0 J. 5) Fractional loss: 27.0 / 36.0 = 0.75 = 75%. (Alternatively: fraction lost = m2 / (m1 + m2) = 1.50 / 2.00 = 75%).',
    conceptTested: 'Completely Inelastic Collision and Kinetic Energy Dissipation',
    difficulty: 'Easy'
  },
  {
    id: 8,
    question: 'A simple pendulum consists of a bob of mass m suspended by a light string of length L. The bob is released from rest when the string is horizontal (θ = 90° from vertical). What is the tension in the string when the bob passes through the lowest vertical point?',
    options: ['mg', '2 mg', '3 mg', '5 mg'],
    correctAnswer: 2,
    explanation: '1) By conservation of mechanical energy from horizontal to lowest point: m g L = ½ m v². Thus v² = 2 g L. 2) At the lowest point, the radial net force provides centripetal acceleration: T - mg = m v² / L ⟹ T = mg + m(2 g L / L) = mg + 2 mg = 3 mg.',
    conceptTested: 'Mechanical Energy Conservation in Vertical Circular Motion',
    difficulty: 'Medium'
  },
  {
    id: 9,
    question: 'A particle is acted upon by a nonconservative friction force while traversing a closed loop of perimeter 10.0 m on a rough horizontal plane. The magnitude of the kinetic friction force is a constant 5.0 N throughout the journey. What is the total work done by friction over the complete closed loop?',
    options: ['0.0 J', '-50.0 J', '+50.0 J', '-25.0 J'],
    correctAnswer: 1,
    explanation: 'Friction is a NONCONSERVATIVE force. Its direction opposes the instantaneous displacement vector at every point along the path (cos 180° = -1). Therefore, the work done by friction along any path of total distance s is W_friction = - f_k · s = - 5.0 N × 10.0 m = -50.0 J. It does NOT vanish over a closed loop! (Only conservative forces satisfy ∮ F · dr = 0).',
    conceptTested: 'Nonconservative Force Work Over a Closed Path',
    difficulty: 'Easy'
  },
  {
    id: 10,
    question: 'A car of mass M starts from rest at t = 0 and accelerates along a straight road under a constant mechanical power output P. Neglecting all air resistance and friction, how does the displacement x of the car scale with elapsed time t?',
    options: ['x ∝ t', 'x ∝ t^(3/2)', 'x ∝ t^2', 'x ∝ t^(1/2)'],
    correctAnswer: 1,
    explanation: '1) Constant power means rate of work is constant: W = P · t. 2) By Work-Energy theorem from rest: ½ M v² = P · t ⟹ v(t) = √(2P/M) · t^(1/2). 3) Since v = dx/dt, integrate to find displacement: x(t) = ∫₀ᵗ v(t\') dt\' = √(2P/M) · [ (t^(3/2)) / (3/2) ] = ⅔ √(2P/M) · t^(3/2). Thus x ∝ t^(3/2).',
    conceptTested: 'Constant Power Motion & Velocity-Displacement Scaling',
    difficulty: 'Hard'
  }
];
