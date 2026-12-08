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
  id: 'phy_rotation',
  chapterNumber: 6,
  title: 'System of Particles and Rotational Motion',
  subject: 'Physics',
  totalModules: 11,
  estimatedTime: '4.5 Hours',
  standard: 'IISER IAT / NCERT Class 11',
  syllabusScope: 'Centre of mass of a two-particle system, momentum conservation and centre of mass motion; Centre of mass of a rigid body; Centre of mass of a uniform rod; Moment of a force, torque, angular momentum, conservation of angular momentum with some examples; Equilibrium of rigid bodies, rigid body rotation and equations of rotational motion, comparison of linear and rotational motions; Moment of inertia, radius of gyration, values of moments of inertia for simple geometrical objects.'
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'centre_of_mass',
    slug: 'centre-of-mass',
    title: 'Centre of Mass',
    shortTitle: 'Centre of Mass',
    duration: '22 min',
    difficulty: 'Easy',
    description: 'System of particles, mass-weighted average position, two-particle system, 2D/3D coordinates, continuous mass distributions, and geometric symmetry.',
    learningMilestones: [
      'Define centre of mass as a unique mass-weighted average position',
      'Derive and calculate 2-particle and N-particle positions',
      'Resolve centre of mass into independent Cartesian components (x, y, z)',
      'Apply continuous distribution formula r_cm = (1/M)∫r dm and symmetry principles'
    ]
  },
  {
    id: 'motion_of_com',
    slug: 'motion-of-centre-of-mass',
    title: 'Motion of Centre of Mass',
    shortTitle: 'Motion of COM',
    duration: '24 min',
    difficulty: 'Medium',
    description: 'Velocity and acceleration of centre of mass, internal vs external forces, Newton’s second law for a system (F_ext = M a_cm), and trajectory invariance under internal explosions.',
    learningMilestones: [
      'Differentiate position to obtain v_cm and a_cm',
      'Prove Newton’s 2nd Law for a system: F_ext = M a_cm',
      'Demonstrate exact cancellation of internal forces via Newton’s 3rd Law',
      'Analyze projectile explosion and projectile trajectory preservation of COM'
    ]
  },
  {
    id: 'system_momentum',
    slug: 'linear-momentum-system-of-particles',
    title: 'Linear Momentum of a System of Particles',
    shortTitle: 'System Momentum',
    duration: '20 min',
    difficulty: 'Medium',
    description: 'Total linear momentum P = M v_cm, rate of change dP/dt = F_ext, and conservation of linear momentum when net external force is zero.',
    learningMilestones: [
      'Relate total system momentum directly to centre of mass velocity P = M v_cm',
      'State the conditions for system momentum conservation (F_ext = 0)',
      'Solve internal movement problems (man walking on boat, trolley on frictionless ice)',
      'Differentiate between internal impulses and external impulses'
    ]
  },
  {
    id: 'vector_product',
    slug: 'vector-product-of-two-vectors',
    title: 'Vector Product of Two Vectors',
    shortTitle: 'Vector Product',
    duration: '22 min',
    difficulty: 'Medium',
    description: 'Cross product definition, magnitude |A × B| = AB sin θ, right-hand thumb rule, anti-commutativity, unit vector identities, and Cartesian determinant calculation.',
    learningMilestones: [
      'Master right-hand thumb rule for cross-product direction',
      'Apply anti-commutative property: A × B = -(B × A)',
      'Evaluate unit-vector cyclic cross products (i × j = k, etc.)',
      'Compute 3D cross products using 3×3 matrix determinants'
    ]
  },
  {
    id: 'angular_linear_velocity',
    slug: 'angular-velocity-linear-velocity',
    title: 'Angular Velocity and Linear Velocity',
    shortTitle: 'Angular & Linear Vel',
    duration: '22 min',
    difficulty: 'Medium',
    description: 'Angular displacement, angular speed ω = dθ/dt, vector relation v = ω × r, scalar speed v = ω r_perp, angular acceleration α, and tangential vs radial acceleration.',
    learningMilestones: [
      'Define angular displacement θ and angular velocity vector ω along the axis',
      'Formulate vector cross product relation v = ω × r',
      'Resolve acceleration into tangential (a_t = α r_perp) and centripetal (a_r = ω² r_perp) components',
      'Distinguish rotation of the entire body from individual particle linear motions'
    ]
  },
  {
    id: 'torque_angular_momentum',
    slug: 'torque-and-angular-momentum',
    title: 'Torque and Angular Momentum',
    shortTitle: 'Torque & Ang Momentum',
    duration: '28 min',
    difficulty: 'Hard',
    description: 'Turning effect, torque vector τ = r × F, moment arm, angular momentum of a particle L = r × p, origin-dependence, and fundamental law τ_net = dL/dt.',
    learningMilestones: [
      'Calculate torque using perpendicular lever arm τ = F · r_perp = r F sin θ',
      'Determine vector torque direction using the right-hand rule',
      'Define angular momentum L = r × p and recognize origin dependence',
      'Derive the rotational torque law τ_net = dL/dt for an inertial reference frame'
    ]
  },
  {
    id: 'rigid_body_equilibrium',
    slug: 'equilibrium-of-a-rigid-body',
    title: 'Equilibrium of a Rigid Body',
    shortTitle: 'Rigid-Body Equilibrium',
    duration: '25 min',
    difficulty: 'Medium',
    description: 'Translational equilibrium (ΣF = 0) vs rotational equilibrium (Στ = 0), couples, principle of moments, centre of gravity vs centre of mass, and leaning ladders.',
    learningMilestones: [
      'Apply simultaneous equilibrium conditions: ΣF_ext = 0 and Στ_ext = 0',
      'Analyze couples (pure torque without translation, independent of origin)',
      'Distinguish Centre of Gravity (CG) from Centre of Mass (COM)',
      'Solve classic rigid-body statics (leaning ladders, supported beams, pivots)'
    ]
  },
  {
    id: 'moment_of_inertia',
    slug: 'moment-of-inertia',
    title: 'Moment of Inertia',
    shortTitle: 'Moment of Inertia',
    duration: '32 min',
    difficulty: 'Hard',
    description: 'Rotational inertia I = Σm_i r_i², radius of gyration k, parallel-axis theorem (I = I_cm + Md²), perpendicular-axis theorem for planar laminas, and standard geometric bodies.',
    learningMilestones: [
      'Define moment of inertia as the rotational mass analogue dependent on mass distribution',
      'Compute radius of gyration k = √(I/M)',
      'Derive and apply the Parallel-Axis Theorem (I = I_cm + Md²)',
      'Apply the Perpendicular-Axis Theorem (I_z = I_x + I_y) strictly to 2D planar laminas',
      'Memorize standard moments of inertia for rings, discs, rods, cylinders, and spheres'
    ]
  },
  {
    id: 'rotational_kinematics',
    slug: 'rotational-kinematics-fixed-axis',
    title: 'Rotational Kinematics About a Fixed Axis',
    shortTitle: 'Rotational Kinematics',
    duration: '24 min',
    difficulty: 'Medium',
    description: 'Pure fixed-axis rotation, kinematic equations for constant angular acceleration (ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ), and rotational motion graphs.',
    learningMilestones: [
      'Map linear kinematic variables (x, v, a) to rotational variables (θ, ω, α)',
      'Derive the three rotational kinematic equations under constant angular acceleration',
      'Interpret slope and area in θ–t, ω–t, and α–t rotational graphs',
      'Solve multi-stage spinning, stopping, and revolution-counting problems'
    ]
  },
  {
    id: 'rotational_dynamics',
    slug: 'rotational-dynamics-fixed-axis',
    title: 'Rotational Dynamics About a Fixed Axis',
    shortTitle: 'Rotational Dynamics',
    duration: '30 min',
    difficulty: 'Hard',
    description: 'Rotational Newton’s second law τ_axis = I_axis α, rotational kinetic energy K_rot = ½Iω², work done by torque W = ∫τ dθ, rotational work-energy theorem, and power P = τω.',
    learningMilestones: [
      'Apply Newton\'s 2nd Law for fixed-axis rotation: τ_net = I α',
      'Derive rotational kinetic energy K_rot = ½ I ω²',
      'Prove the Rotational Work–Energy Theorem: W_torque = ΔK_rot',
      'Solve coupled linear-rotational systems (flywheels, falling masses, massive pulleys)'
    ]
  },
  {
    id: 'angular_momentum_fixed_axis',
    slug: 'angular-momentum-fixed-axis',
    title: 'Angular Momentum in Rotation About a Fixed Axis',
    shortTitle: 'Fixed-Axis Ang Momentum',
    duration: '28 min',
    difficulty: 'Hard',
    description: 'Axial angular momentum L_axis = I_axis ω, torque relation τ_axis = dL_axis/dt, law of conservation of angular momentum (I₁ω₁ = I₂ω₂), mass redistribution, and coaxial disc clutching.',
    learningMilestones: [
      'Formulate axial angular momentum L_axis = I_axis ω for symmetric rotation',
      'State and prove conservation of angular momentum when net external torque vanishes',
      'Analyze reconfigurable systems (figure skater, diver tuck, person walking on turntable)',
      'Explain why rotational kinetic energy increases or decreases during internal mass rearrangement',
      'Solve inelastic coaxial disc clutching and calculate mechanical energy dissipation'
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
    id: 'rf1',
    name: 'Centre of Mass (Discrete Particles)',
    category: 'Centre of Mass & Momentum',
    latex: '\\vec{r}_{\\text{cm}} = \\frac{\\sum_{i=1}^N m_i \\vec{r}_i}{\\sum_{i=1}^N m_i} = \\frac{1}{M}\\sum_{i=1}^N m_i \\vec{r}_i',
    description: 'Mass-weighted average position vector of an N-particle discrete system.',
    variables: [
      { symbol: '\\vec{r}_{\\text{cm}}', meaning: 'Position vector of centre of mass', unit: 'm' },
      { symbol: 'm_i', meaning: 'Mass of the i-th particle', unit: 'kg' },
      { symbol: '\\vec{r}_i', meaning: 'Position vector of the i-th particle', unit: 'm' },
      { symbol: 'M', meaning: 'Total mass of the system', unit: 'kg' }
    ],
    conditions: 'Valid for any discrete system of particles in an inertial or non-inertial frame.'
  },
  {
    id: 'rf2',
    name: 'Centre of Mass (Continuous Distribution)',
    category: 'Centre of Mass & Momentum',
    latex: '\\vec{r}_{\\text{cm}} = \\frac{1}{M} \\int \\vec{r}\\,dm',
    description: 'Integrates position over infinitesimal mass elements dm across a continuous body.',
    variables: [
      { symbol: '\\vec{r}', meaning: 'Position vector of element dm', unit: 'm' },
      { symbol: 'dm', meaning: 'Infinitesimal mass element', unit: 'kg' },
      { symbol: 'M', meaning: 'Total body mass (∫ dm)', unit: 'kg' }
    ],
    conditions: 'Continuous solid, surface, or line mass with continuous density distribution.'
  },
  {
    id: 'rf3',
    name: 'Newton’s Second Law for System of Particles',
    category: 'Centre of Mass & Momentum',
    latex: '\\vec{F}_{\\text{ext}} = M \\vec{a}_{\\text{cm}} = \\frac{d\\vec{P}}{dt}',
    description: 'The centre of mass accelerates as though total mass were concentrated at that point and all external forces were applied there.',
    variables: [
      { symbol: '\\vec{F}_{\\text{ext}}', meaning: 'Vector sum of all external forces', unit: 'N' },
      { symbol: 'M', meaning: 'Total system mass', unit: 'kg' },
      { symbol: '\\vec{a}_{\\text{cm}}', meaning: 'Acceleration of centre of mass', unit: 'm/s²' },
      { symbol: '\\vec{P}', meaning: 'Total linear momentum (M v_cm)', unit: 'kg·m/s' }
    ],
    conditions: 'Constant total mass M in an inertial reference frame. Internal forces cancel by Newton’s 3rd Law.'
  },
  {
    id: 'rf4',
    name: 'Vector Product (Cross Product)',
    category: 'Vector & Kinematic Relations',
    latex: '\\vec{A} \\times \\vec{B} = (|\\vec{A}| |\\vec{B}| \\sin\\theta)\\,\\hat{n}',
    description: 'Vector perpendicular to both A and B, directed by the right-hand thumb rule.',
    variables: [
      { symbol: '\\vec{A}, \\vec{B}', meaning: 'Interacting vector operands', unit: 'varies' },
      { symbol: '\\theta', meaning: 'Angle between vectors (0 ≤ θ ≤ π)', unit: 'rad or deg' },
      { symbol: '\\hat{n}', meaning: 'Unit vector normal to plane of A and B', unit: 'dimensionless' }
    ],
    conditions: 'Anti-commutative: A × B = -(B × A). Magnitude equals area of parallelogram.'
  },
  {
    id: 'rf5',
    name: 'Linear Velocity in Rotation',
    category: 'Vector & Kinematic Relations',
    latex: '\\vec{v} = \\vec{\\omega} \\times \\vec{r}',
    description: 'Vector cross product relating angular velocity vector to instantaneous linear velocity.',
    variables: [
      { symbol: '\\vec{v}', meaning: 'Linear velocity of the point', unit: 'm/s' },
      { symbol: '\\vec{\\omega}', meaning: 'Angular velocity vector along axis of rotation', unit: 'rad/s' },
      { symbol: '\\vec{r}', meaning: 'Position vector measured from any point on rotation axis', unit: 'm' }
    ],
    conditions: 'Rigid body rotation. Scalar speed is v = ω r_perp where r_perp is perpendicular distance to axis.'
  },
  {
    id: 'rf6',
    name: 'Total Linear Acceleration in Rotation',
    category: 'Vector & Kinematic Relations',
    latex: '\\vec{a} = \\vec{a}_t + \\vec{a}_r = (\\vec{\\alpha} \\times \\vec{r}) + (\\vec{\\omega} \\times \\vec{v})',
    description: 'Decomposes acceleration into tangential (rate of speed change) and radial (centripetal direction change).',
    variables: [
      { symbol: 'a_t', meaning: 'Tangential acceleration magnitude: α r_perp', unit: 'm/s²' },
      { symbol: 'a_r', meaning: 'Centripetal/radial acceleration magnitude: ω² r_perp = v²/r_perp', unit: 'm/s²' },
      { symbol: 'a_{\\text{total}}', meaning: 'Total magnitude: √(a_t² + a_r²)', unit: 'm/s²' }
    ],
    conditions: 'Point moving in circular path of radius r_perp with angular velocity ω and angular acceleration α.'
  },
  {
    id: 'rf7',
    name: 'Torque of a Force',
    category: 'Torque & Statics',
    latex: '\\vec{\\tau} = \\vec{r} \\times \\vec{F}, \\quad \\tau = r F \\sin\\theta = F \\cdot r_\\perp',
    description: 'Moment of a force about a chosen reference point, quantifying rotational turning effect.',
    variables: [
      { symbol: '\\vec{\\tau}', meaning: 'Torque vector', unit: 'N·m' },
      { symbol: '\\vec{r}', meaning: 'Position vector from reference point to point of force application', unit: 'm' },
      { symbol: '\\vec{F}', meaning: 'Applied force vector', unit: 'N' },
      { symbol: 'r_\\perp', meaning: 'Perpendicular moment arm (r sin θ)', unit: 'm' }
    ],
    conditions: 'Origin-dependent. Always specify reference point or axis about which torque is taken.'
  },
  {
    id: 'rf8',
    name: 'Rigid-Body Static Equilibrium',
    category: 'Torque & Statics',
    latex: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\quad \\text{and} \\quad \\sum \\vec{\\tau}_{\\text{ext}} = \\vec{0}',
    description: 'Requires simultaneous vanishing of net external force (translational balance) and net external torque (rotational balance).',
    variables: [
      { symbol: '\\sum \\vec{F}_{\\text{ext}}', meaning: 'Net resultant external force vector', unit: 'N' },
      { symbol: '\\sum \\vec{\\tau}_{\\text{ext}}', meaning: 'Net external torque vector about any chosen pivot', unit: 'N·m' }
    ],
    conditions: 'Rigid body remains completely stationary. If net force is zero, net torque is independent of chosen origin.'
  },
  {
    id: 'rf9',
    name: 'Moment of Inertia (Definition)',
    category: 'Moment of Inertia',
    latex: 'I = \\sum_{i=1}^N m_i r_{\\perp,i}^2 = \\int r_\\perp^2\\,dm',
    description: 'Quantifies rotational inertia; depends on total mass, shape, and perpendicular distance from the rotation axis.',
    variables: [
      { symbol: 'I', meaning: 'Moment of inertia about specified axis', unit: 'kg·m²' },
      { symbol: 'm_i, dm', meaning: 'Mass elements', unit: 'kg' },
      { symbol: 'r_\\perp', meaning: 'Perpendicular distance of mass element from axis', unit: 'm' }
    ],
    conditions: 'Axis-dependent. Dimension is [M L²].'
  },
  {
    id: 'rf10',
    name: 'Radius of Gyration',
    category: 'Moment of Inertia',
    latex: 'k = \\sqrt{\\frac{I}{M}} \\iff I = M k^2',
    description: 'Effective radial distance from axis where the entire mass M could be concentrated to yield identical moment of inertia.',
    variables: [
      { symbol: 'k', meaning: 'Radius of gyration', unit: 'm' },
      { symbol: 'I', meaning: 'Moment of inertia about specified axis', unit: 'kg·m²' },
      { symbol: 'M', meaning: 'Total mass of the body', unit: 'kg' }
    ],
    conditions: 'Depends on shape and axis location, but is independent of total mass M.'
  },
  {
    id: 'rf11',
    name: 'Parallel-Axis Theorem (Steiner’s Theorem)',
    category: 'Moment of Inertia',
    latex: 'I = I_{\\text{cm}} + M d^2',
    description: 'Relates moment of inertia about any axis to a parallel axis passing through the body’s centre of mass.',
    variables: [
      { symbol: 'I', meaning: 'Moment of inertia about arbitrary target axis', unit: 'kg·m²' },
      { symbol: 'I_{\\text{cm}}', meaning: 'Moment of inertia about parallel axis passing through COM', unit: 'kg·m²' },
      { symbol: 'M', meaning: 'Total mass of body', unit: 'kg' },
      { symbol: 'd', meaning: 'Perpendicular distance between the two parallel axes', unit: 'm' }
    ],
    conditions: 'One of the two parallel axes MUST pass strictly through the centre of mass. Applicable to 3D bodies.'
  },
  {
    id: 'rf12',
    name: 'Perpendicular-Axis Theorem',
    category: 'Moment of Inertia',
    latex: 'I_z = I_x + I_y',
    description: 'For a 2D planar lamina lying in the xy-plane, moment of inertia about perpendicular z-axis equals sum of planar moments.',
    variables: [
      { symbol: 'I_z', meaning: 'Moment of inertia about normal z-axis', unit: 'kg·m²' },
      { symbol: 'I_x, I_y', meaning: 'Moments of inertia about perpendicular in-plane x and y axes', unit: 'kg·m²' }
    ],
    conditions: 'Strictly valid ONLY for 2D planar laminas (zero or negligible thickness). NEVER apply to 3D solid bodies.'
  },
  {
    id: 'rf13',
    name: 'Rotational Kinematic Equations (Constant α)',
    category: 'Rotational Kinematics & Dynamics',
    latex: '\\omega = \\omega_0 + \\alpha t, \\quad \\Delta\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta',
    description: 'Rotational counterparts of linear constant-acceleration kinematic equations.',
    variables: [
      { symbol: '\\omega, \\omega_0', meaning: 'Final and initial angular velocities', unit: 'rad/s' },
      { symbol: '\\alpha', meaning: 'Constant angular acceleration', unit: 'rad/s²' },
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement', unit: 'rad' },
      { symbol: 't', meaning: 'Elapsed time', unit: 's' }
    ],
    conditions: 'Rigid body rotating about a fixed axis with strictly CONSTANT angular acceleration α.'
  },
  {
    id: 'rf14',
    name: 'Fixed-Axis Rotational Newton’s Law',
    category: 'Rotational Kinematics & Dynamics',
    latex: '\\tau_{\\text{axis}} = I_{\\text{axis}} \\alpha',
    description: 'Torque component along the fixed axis produces angular acceleration proportional to moment of inertia about that axis.',
    variables: [
      { symbol: '\\tau_{\\text{axis}}', meaning: 'Net external torque along rotation axis', unit: 'N·m' },
      { symbol: 'I_{\\text{axis}}', meaning: 'Moment of inertia about rotation axis', unit: 'kg·m²' },
      { symbol: '\\alpha', meaning: 'Angular acceleration about rotation axis', unit: 'rad/s²' }
    ],
    conditions: 'Fixed-axis rotation of a rigid body with constant I about that axis.'
  },
  {
    id: 'rf15',
    name: 'Rotational Kinetic Energy & Work',
    category: 'Rotational Kinematics & Dynamics',
    latex: 'K_{\\text{rot}} = \\frac{1}{2} I \\omega^2, \\quad W_{\\text{torque}} = \\int \\tau\\,d\\theta = \\Delta K_{\\text{rot}}',
    description: 'Sum of kinetic energies of all constituent particles in a rotating rigid body and work-energy theorem for rotation.',
    variables: [
      { symbol: 'K_{\\text{rot}}', meaning: 'Rotational kinetic energy', unit: 'J' },
      { symbol: 'I', meaning: 'Moment of inertia about axis of rotation', unit: 'kg·m²' },
      { symbol: '\\omega', meaning: 'Angular speed', unit: 'rad/s' },
      { symbol: 'W_{\\text{torque}}', meaning: 'Work done by torque', unit: 'J' }
    ],
    conditions: 'Pure rotation about a fixed axis.'
  },
  {
    id: 'rf16',
    name: 'Conservation of Angular Momentum',
    category: 'Angular Momentum',
    latex: '\\tau_{\\text{ext,axis}} = 0 \\implies L_{\\text{axis}} = I \\omega = \\text{Constant} \\iff I_1 \\omega_1 = I_2 \\omega_2',
    description: 'When net external torque about a fixed axis is zero, total axial angular momentum is conserved.',
    variables: [
      { symbol: 'L_{\\text{axis}}', meaning: 'Axial angular momentum component', unit: 'kg·m²/s or J·s' },
      { symbol: 'I_1, I_2', meaning: 'Initial and final moments of inertia', unit: 'kg·m²' },
      { symbol: '\\omega_1, \\omega_2', meaning: 'Initial and final angular velocities', unit: 'rad/s' }
    ],
    conditions: 'Zero net external torque about the specific axis. Internal forces/configuration changes do not alter L.'
  }
];

export interface PracticeQuestion {
  id: string;
  conceptId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1',
    conceptId: 'centre_of_mass',
    question: 'Two particles of masses 2.0 kg and 6.0 kg are located at positions x₁ = 2.0 m and x₂ = 10.0 m along the x-axis. What is the position of the centre of mass of the system?',
    options: ['x_cm = 6.0 m', 'x_cm = 7.0 m', 'x_cm = 8.0 m', 'x_cm = 5.0 m'],
    correctAnswer: 2,
    explanation: 'x_cm = (m₁ x₁ + m₂ x₂) / (m₁ + m₂) = (2.0 × 2.0 + 6.0 × 10.0) / (2.0 + 6.0) = (4.0 + 60.0) / 8.0 = 64.0 / 8.0 = 8.0 m. Notice that x_cm is located much closer to the heavier 6.0 kg mass (distance 2 m) than the lighter 2.0 kg mass (distance 6 m).',
    difficulty: 'Easy',
    topic: 'Centre of Mass Position'
  },
  {
    id: 'q2',
    conceptId: 'motion_of_com',
    question: 'A projectile of mass 3m is launched with initial velocity u at angle θ. At the highest point of its parabolic trajectory, an internal explosion splits it into two fragments of masses m and 2m. If the fragment of mass m falls vertically downward to rest immediately after explosion, what is the velocity of the 2m fragment immediately after explosion?',
    options: ['(3/2) u cos θ horizontally forward', '2 u cos θ horizontally forward', '3 u cos θ horizontally forward', '(1/2) u cos θ horizontally forward'],
    correctAnswer: 0,
    explanation: 'At the apex, velocity before explosion is purely horizontal: v_initial = u cos θ î. Total momentum before explosion is P_initial = (3m)(u cos θ) î. Immediately after explosion, fragment 1 has mass m and v₁ = 0. By momentum conservation across the internal explosion: P_final = m(0) + 2m v₂ = P_initial ⟹ 2m v₂ = 3m u cos θ î ⟹ v₂ = (3/2) u cos θ î.',
    difficulty: 'Medium',
    topic: 'Explosions and System Momentum'
  },
  {
    id: 'q3',
    conceptId: 'system_momentum',
    question: 'A man of mass 60 kg stands at one end of a stationary wooden plank of mass 140 kg and length 10 m floating on frictionless water. If the man walks to the other end of the plank, by what distance does the plank move relative to the water?',
    options: ['2.0 m', '3.0 m', '4.0 m', '7.0 m'],
    correctAnswer: 1,
    explanation: 'Because there are no horizontal external forces acting on the man-plank system (frictionless water), the centre of mass of the system remains stationary: Δx_cm = 0. Therefore, m_man Δx_man + M_plank Δx_plank = 0. Let the plank displace by distance d in the direction opposite to the man. Then the man’s displacement relative to water is (L - d): 60(10 - d) - 140(d) = 0 ⟹ 600 - 60d - 140d = 0 ⟹ 200d = 600 ⟹ d = 3.0 m.',
    difficulty: 'Medium',
    topic: 'System Momentum & Internal Displacement'
  },
  {
    id: 'q4',
    conceptId: 'vector_product',
    question: 'Find the unit vector perpendicular to both vectors A = 2î + ĵ - k and B = î - ĵ + 2k.',
    options: [
      '(î - 5ĵ - 3k) / √35',
      '(î - 3ĵ + 3k) / √19',
      '(3î + ĵ + k) / √11',
      '(î - 5ĵ - 3k) / 6'
    ],
    correctAnswer: 0,
    explanation: 'Compute cross product A × B = |î ĵ k; 2 1 -1; 1 -1 2| = î(2 - 1) - ĵ(4 - (-1)) + k(-2 - 1) = î - 5ĵ - 3k. Its magnitude is √(1² + (-5)² + (-3)²) = √(1 + 25 + 9) = √35. The perpendicular unit vector is (î - 5ĵ - 3k) / √35.',
    difficulty: 'Medium',
    topic: 'Vector Product Calculation'
  },
  {
    id: 'q5',
    conceptId: 'angular_linear_velocity',
    question: 'A circular disc of radius 0.50 m rotates about its central perpendicular axis with an angular speed of 20 rad/s that increases at a constant rate of 10 rad/s². What is the magnitude of the total linear acceleration of a point on the rim of the disc?',
    options: ['200.1 m/s²', '200.0 m/s²', '205.0 m/s²', '5.0 m/s²'],
    correctAnswer: 0,
    explanation: 'Tangential acceleration: a_t = α r = 10 rad/s² × 0.50 m = 5.0 m/s². Radial (centripetal) acceleration: a_r = ω² r = (20 rad/s)² × 0.50 m = 400 × 0.50 = 200.0 m/s². Total linear acceleration is a = √(a_t² + a_r²) = √(5.0² + 200.0²) = √(25 + 40000) = √40025 ≈ 200.06 m/s² ≈ 200.1 m/s².',
    difficulty: 'Medium',
    topic: 'Radial and Tangential Acceleration'
  },
  {
    id: 'q6',
    conceptId: 'torque_angular_momentum',
    question: 'A particle of mass m = 2.0 kg moves in the xy-plane along the straight line y = 4.0 m with a constant velocity v = 5.0 î m/s. What is the particle’s angular momentum vector L about the origin (0, 0)?',
    options: ['-40.0 k kg·m²/s', '+40.0 k kg·m²/s', '-20.0 k kg·m²/s', '0 kg·m²/s'],
    correctAnswer: 0,
    explanation: 'Position vector is r = x î + 4.0 ĵ. Linear momentum is p = m v = 2.0 × 5.0 î = 10.0 î kg·m/s. Angular momentum about the origin is L = r × p = (x î + 4.0 ĵ) × (10.0 î) = 4.0 × 10.0 (ĵ × î) = 40.0 (-k) = -40.0 k kg·m²/s. Notice that L is completely independent of the x-coordinate, remaining constant throughout the particle’s straight-line motion!',
    difficulty: 'Hard',
    topic: 'Angular Momentum of a Straight-Line Particle'
  },
  {
    id: 'q7',
    conceptId: 'rigid_body_equilibrium',
    question: 'A uniform meter stick is balanced horizontally on a knife-edge placed at the 50 cm mark. If two masses of 0.40 kg and 0.10 kg are suspended from the 30 cm mark and 90 cm mark respectively, at what mark must a third mass of 0.20 kg be hung to maintain complete rotational equilibrium?',
    options: ['70 cm mark', '65 cm mark', '35 cm mark', '80 cm mark'],
    correctAnswer: 0,
    explanation: 'Take torque about the knife-edge pivot at the 50 cm mark. Anti-clockwise torque from the 0.40 kg mass at 30 cm (lever arm = 50 - 30 = 20 cm): τ_acw = 0.40 kg × 20 cm = 8.0 kg·cm. Clockwise torque from the 0.10 kg mass at 90 cm (lever arm = 90 - 50 = 40 cm): τ_cw = 0.10 kg × 40 cm = 4.0 kg·cm. The net anti-clockwise imbalance is 8.0 - 4.0 = 4.0 kg·cm. To balance this, the third mass of 0.20 kg must be placed on the right side of the pivot to produce an equal clockwise torque: 0.20 kg × d = 4.0 kg·cm ⟹ d = 20 cm to the right of the 50 cm mark. Hence, the location is 50 + 20 = 70 cm mark.',
    difficulty: 'Medium',
    topic: 'Lever Principle & Rotational Balance'
  },
  {
    id: 'q8',
    conceptId: 'moment_of_inertia',
    question: 'A thin uniform circular ring of mass M and radius R has moment of inertia I = MR² about its central transverse axis. What is its moment of inertia about a tangential axis in the plane of the ring?',
    options: ['(1/2) MR²', '(3/2) MR²', '2 MR²', '(3/4) MR²'],
    correctAnswer: 1,
    explanation: 'By the Perpendicular-Axis Theorem for a planar ring in the xy-plane: I_z = I_x + I_y = 2 I_diameter (by circular symmetry). Since I_z = MR², the moment of inertia about any in-plane diameter is I_dia = (1/2) MR². Now, by the Parallel-Axis Theorem, for a tangent line lying in the plane of the ring (at distance d = R from the parallel diameter through COM): I_tangent = I_dia + M R² = (1/2) MR² + MR² = (3/2) MR².',
    difficulty: 'Hard',
    topic: 'Axis Theorems for Planar Ring'
  },
  {
    id: 'q9',
    conceptId: 'rotational_kinematics',
    question: 'An electric ceiling fan rotating at 1200 rpm is switched off. It comes to rest uniformly after making 50 complete revolutions. What is the angular deceleration of the fan?',
    options: ['25.1 rad/s²', '15.7 rad/s²', '30.2 rad/s²', '12.6 rad/s²'],
    correctAnswer: 0,
    explanation: 'Initial angular velocity: ω₀ = 1200 × (2π / 60) = 40π rad/s ≈ 125.66 rad/s. Final angular velocity: ω = 0. Total angular displacement: θ = 50 revolutions × 2π rad/rev = 100π rad. Using the third rotational kinematic equation: ω² = ω₀² + 2αθ ⟹ 0 = (40π)² + 2α(100π) ⟹ 200π α = -1600π² ⟹ α = -8π rad/s² ≈ -25.13 rad/s². The angular deceleration magnitude is 25.1 rad/s².',
    difficulty: 'Medium',
    topic: 'Rotational Kinematic Equations'
  },
  {
    id: 'q10',
    conceptId: 'rotational_dynamics',
    question: 'A constant horizontal pulling force of 30 N is applied tangentially to the rim of a uniform solid cylinder of mass 4.0 kg and radius 0.20 m mounted on frictionless bearings. What is the angular acceleration of the cylinder and the rotational kinetic energy acquired after 2.0 seconds from rest?',
    options: ['α = 75 rad/s², K = 900 J', 'α = 50 rad/s², K = 450 J', 'α = 75 rad/s², K = 1800 J', 'α = 25 rad/s², K = 300 J'],
    correctAnswer: 0,
    explanation: 'Torque applied: τ = F × R = 30 N × 0.20 m = 6.0 N·m. Moment of inertia of solid cylinder: I = (1/2) M R² = 0.5 × 4.0 kg × (0.20 m)² = 2.0 × 0.04 = 0.08 kg·m². Angular acceleration: α = τ / I = 6.0 / 0.08 = 75.0 rad/s². Angular speed after 2.0 s: ω = α t = 75.0 × 2.0 = 150.0 rad/s. Rotational kinetic energy: K_rot = (1/2) I ω² = 0.5 × 0.08 × (150)² = 0.04 × 22500 = 900.0 J.',
    difficulty: 'Hard',
    topic: 'Torque, Angular Acceleration & Rotational Work'
  },
  {
    id: 'q11',
    conceptId: 'angular_momentum_fixed_axis',
    question: 'A horizontal circular platform of moment of inertia I_p = 100 kg·m² is rotating freely about its vertical symmetry axis with angular speed ω₁ = 4.0 rad/s. A child of mass 40 kg standing at the center walks radially outward to the outer edge at radius R = 1.0 m. Treating the child as a point mass, what is the new angular speed of the platform-child system?',
    options: ['2.86 rad/s', '3.20 rad/s', '2.50 rad/s', '4.00 rad/s'],
    correctAnswer: 0,
    explanation: 'No external vertical torque acts on the platform-child system, so angular momentum about the rotation axis is strictly conserved: L_initial = L_final. Initial moment of inertia: with child at center (r = 0), I_child,initial = 0, so I_initial = I_p = 100 kg·m². Final moment of inertia: child at rim (r = 1.0 m) has I_child,final = m R² = 40 × 1.0² = 40 kg·m², so I_final = I_p + m R² = 100 + 40 = 140 kg·m². Conserving angular momentum: I_initial ω₁ = I_final ω₂ ⟹ 100 × 4.0 = 140 × ω₂ ⟹ ω₂ = 400 / 140 = 20 / 7 ≈ 2.86 rad/s.',
    difficulty: 'Medium',
    topic: 'Conservation of Angular Momentum with Mass Redistribution'
  }
];
