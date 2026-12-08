export interface VaultEntry {
  id: string;
  name: string;
  module: string;
  moduleId: number;
  category: string;
  type: 'core' | 'conservation' | 'theorem' | 'equation' | 'rule';
  latex: string;
  description: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  validity: string[];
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
  coverage: string;
  cardCount: number;
}

export interface MomentOfInertiaItem {
  id: string;
  body: string;
  massNotation: string;
  dimensions: string;
  axis: string;
  latex: string;
  radiusOfGyration: string;
  conditions: string;
}

export interface AnalogyItem {
  linearQuantity: string;
  linearSymbol: string;
  rotationalQuantity: string;
  rotationalSymbol: string;
  linearFormula: string;
  rotationalFormula: string;
  relationship: string;
  caveat: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'm1-com',
    number: 1,
    title: 'Centre of Mass',
    shortTitle: 'Centre of Mass',
    coverage: 'Discrete systems, coordinate components, two-particle lever rule, continuous mass distributions, density forms, symmetric shapes, composite and cut-out methods.',
    cardCount: 10
  },
  {
    id: 'm2-com-motion',
    number: 2,
    title: 'Centre of Mass Motion & System Momentum',
    shortTitle: 'COM Motion & Momentum',
    coverage: 'COM velocity, acceleration, total linear momentum, external force law, Newton 3rd law cancellation of internal forces, momentum conservation, and external impulse.',
    cardCount: 8
  },
  {
    id: 'm3-cross-product',
    number: 3,
    title: 'Vector Product of Two Vectors',
    shortTitle: 'Vector Cross Product',
    coverage: 'Cross product definition, right-hand rule, anticommutativity, parallel/perpendicular conditions, unit vector circle, 3x3 determinant expansion, and geometric area.',
    cardCount: 8
  },
  {
    id: 'm4-angular-velocity',
    number: 4,
    title: 'Angular Velocity & Linear Velocity',
    shortTitle: 'Angular & Linear Velocity',
    coverage: 'Angular displacement, velocity, acceleration, vector cross relation v = ω × r, tangential and radial/centripetal acceleration vectors, period, and frequency.',
    cardCount: 8
  },
  {
    id: 'm5-torque-angular-momentum',
    number: 5,
    title: 'Torque & Angular Momentum',
    shortTitle: 'Torque & Angular Momentum',
    coverage: 'Torque definition τ = r × F, lever arm d = r sinθ, z-axis component, particle angular momentum L = r × p, dynamic law τ_ext = dL/dt, and angular impulse.',
    cardCount: 8
  },
  {
    id: 'm6-rigid-body-equilibrium',
    number: 6,
    title: 'Equilibrium of a Rigid Body',
    shortTitle: 'Rigid-Body Equilibrium',
    coverage: 'Translational equilibrium, rotational equilibrium, coplanar 2D equilibrium, principle of moments, force couples, static vs dynamic states, and beam balance methods.',
    cardCount: 8
  },
  {
    id: 'm7-moment-of-inertia',
    number: 7,
    title: 'Moment of Inertia',
    shortTitle: 'Moment of Inertia',
    coverage: 'Discrete & continuous inertia, radius of gyration, parallel-axis theorem, perpendicular-axis theorem, additivity, and standard bodies (rod, ring, disc, cylinder, sphere).',
    cardCount: 12
  },
  {
    id: 'm8-rotational-kinematics',
    number: 8,
    title: 'Fixed-Axis Rotational Kinematics',
    shortTitle: 'Rotational Kinematics',
    coverage: 'Angular variables, five constant angular acceleration kinematic equations, rest initial conditions, revolutions count, and calculus/graphical slope and area interpretations.',
    cardCount: 8
  },
  {
    id: 'm9-rotational-dynamics',
    number: 9,
    title: 'Fixed-Axis Rotational Dynamics',
    shortTitle: 'Rotational Dynamics',
    coverage: 'Axial torque law τ = Iα, rotational kinetic energy, rotational work, rotational work-energy theorem, rotational power, and rolling kinetic energy decomposition.',
    cardCount: 8
  },
  {
    id: 'm10-angular-momentum-rotation',
    number: 10,
    title: 'Angular Momentum in Fixed-Axis Rotation',
    shortTitle: 'Fixed-Axis Angular Momentum',
    coverage: 'Axial angular momentum L_z = I_z ω, axial torque relation, angular impulse, conservation with changing inertia (I1ω1 = I2ω2), and rotational kinetic energy scaling K ∝ 1/I.',
    cardCount: 8
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ── MODULE 01: CENTRE OF MASS ──────────────────────────────────────────────
  {
    id: 'c6-com-01',
    name: 'Total Mass of a Particle System',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'core',
    latex: 'M = \\sum_{i=1}^{n} m_i',
    description: 'The total mass of a system containing n particles, assumed nonnegative and strictly positive for physical systems.',
    variables: [
      { symbol: 'M', meaning: 'Total mass of the system', unit: 'kg' },
      { symbol: 'm_i', meaning: 'Mass of the i-th particle', unit: 'kg' },
      { symbol: 'n', meaning: 'Total number of particles', unit: 'dimensionless' }
    ],
    validity: ['Non-relativistic speeds (m_i constant)', 'Physical masses m_i > 0', 'Total mass M > 0'],
    whenToUse: 'When computing normalising denominators for centre of mass or evaluating total inertia.',
    examInsight: 'Mass is a strictly scalar, additive physical quantity. In classical mechanics, total mass remains invariant under all internal and external interactions.',
    relatedIds: ['c6-com-02', 'c6-com-03', 'c6-com-09'],
    dimensions: '[M] = M',
    isHighYield: true
  },
  {
    id: 'c6-com-02',
    name: 'Centre of Mass (Discrete Vector Form)',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'core',
    latex: '\\vec{R}_{\\mathrm{CM}} = \\frac{\\sum_{i} m_i \\vec{r}_i}{M} = \\frac{\\sum_{i} m_i \\vec{r}_i}{\\sum_{i} m_i}',
    description: 'The mass-weighted mean position vector of a discrete system of particles.',
    variables: [
      { symbol: '\\vec{R}_{\\mathrm{CM}}', meaning: 'Position vector of the centre of mass', unit: 'm' },
      { symbol: 'm_i', meaning: 'Mass of particle i', unit: 'kg' },
      { symbol: '\\vec{r}_i', meaning: 'Position vector of particle i from reference origin', unit: 'm' },
      { symbol: 'M', meaning: 'Total mass of the system', unit: 'kg' }
    ],
    validity: ['Inertial or non-inertial frame (definition is purely geometric)', 'Fixed particle count', 'M > 0'],
    whenToUse: 'To find the unique spatial point representing the entire mass distribution of a discrete system.',
    examInsight: 'The position vector R_CM depends on the choice of origin, but the relative position of the centre of mass with respect to the particles is strictly origin-independent.',
    relatedIds: ['c6-com-01', 'c6-com-03', 'c6-com-06'],
    dimensions: '[R_CM] = L',
    isHighYield: true
  },
  {
    id: 'c6-com-03',
    name: 'Centre of Mass Cartesian Coordinates',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'equation',
    latex: 'x_{\\mathrm{CM}} = \\frac{\\sum m_i x_i}{M}, \\quad y_{\\mathrm{CM}} = \\frac{\\sum m_i y_i}{M}, \\quad z_{\\mathrm{CM}} = \\frac{\\sum m_i z_i}{M}',
    description: 'Scalar component decomposition of the centre of mass position vector along the Cartesian axes.',
    variables: [
      { symbol: 'x_{\\mathrm{CM}}, y_{\\mathrm{CM}}, z_{\\mathrm{CM}}', meaning: 'Cartesian coordinates of the centre of mass', unit: 'm' },
      { symbol: 'x_i, y_i, z_i', meaning: 'Cartesian coordinates of particle i', unit: 'm' },
      { symbol: 'm_i', meaning: 'Mass of particle i', unit: 'kg' }
    ],
    validity: ['Orthogonal Cartesian coordinate system', 'Discrete point masses'],
    whenToUse: 'When particle positions are specified along separate coordinate axes.',
    examInsight: 'Each coordinate component is calculated independently. A symmetry plane perpendicular to an axis guarantees that the COM coordinate along that axis lies on the plane of symmetry.',
    relatedIds: ['c6-com-02', 'c6-com-04', 'c6-com-05'],
    dimensions: '[x_CM] = L',
    isHighYield: false
  },
  {
    id: 'c6-com-04',
    name: 'Two-Particle Centre of Mass',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'equation',
    latex: 'x_{\\mathrm{CM}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}',
    description: 'The 1D centre of mass position for two point masses along a coordinate line.',
    variables: [
      { symbol: 'x_{\\mathrm{CM}}', meaning: 'Position of centre of mass on line', unit: 'm' },
      { symbol: 'm_1, m_2', meaning: 'Masses of the two particles', unit: 'kg' },
      { symbol: 'x_1, x_2', meaning: 'Positions of the two particles', unit: 'm' }
    ],
    validity: ['1D colinear alignment', 'm_1, m_2 > 0'],
    whenToUse: 'Binary particle systems, diatomic molecules, binary star models, and two-body collision problems.',
    examInsight: 'If m1 = m2, x_CM = (x1 + x2)/2, exactly at the midpoint. As m2 >> m1, x_CM -> x2.',
    relatedIds: ['c6-com-05', 'c6-com-06'],
    dimensions: '[x_CM] = L',
    isHighYield: true
  },
  {
    id: 'c6-com-05',
    name: 'Two-Particle Distance Lever Relationship',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'rule',
    latex: 'm_1 d_1 = m_2 d_2 \\implies \\frac{d_1}{d_2} = \\frac{m_2}{m_1}',
    description: 'The centre of mass divides the line segment connecting two masses in the inverse ratio of their masses.',
    variables: [
      { symbol: 'd_1', meaning: 'Distance of particle 1 from centre of mass', unit: 'm' },
      { symbol: 'd_2', meaning: 'Distance of particle 2 from centre of mass', unit: 'm' },
      { symbol: 'm_1, m_2', meaning: 'Masses of particles 1 and 2', unit: 'kg' }
    ],
    validity: ['Two positive point masses', 'd1 + d2 = total separation d'],
    whenToUse: 'Quick distance calculation without setting up arbitrary coordinate axes: d1 = m2*d/(m1+m2).',
    examInsight: 'The centre of mass always lies closer to the heavier mass. If m1 = 3 kg and m2 = 1 kg with separation d = 4 m, then d1 = 1 m and d2 = 3 m.',
    relatedIds: ['c6-com-04', 'c6-com-06'],
    dimensions: '[m d] = M L',
    isHighYield: true
  },
  {
    id: 'c6-com-06',
    name: 'Continuous Mass Distribution Centre of Mass',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'core',
    latex: '\\vec{R}_{\\mathrm{CM}} = \\frac{1}{M} \\int \\vec{r}\\,dm = \\frac{\\int \\vec{r}\\,dm}{\\int dm}',
    description: 'Integral definition for the centre of mass of a continuous extended rigid body.',
    variables: [
      { symbol: '\\vec{R}_{\\mathrm{CM}}', meaning: 'Centre of mass position vector', unit: 'm' },
      { symbol: 'dm', meaning: 'Infinitesimal mass element', unit: 'kg' },
      { symbol: '\\vec{r}', meaning: 'Position vector of mass element dm', unit: 'm' },
      { symbol: 'M', meaning: 'Total mass of the continuous body (M = \\int dm)', unit: 'kg' }
    ],
    validity: ['Continuous mass continuum', 'Convergent integration over volume/area/length'],
    whenToUse: 'Calculating the centre of mass for rods, discs, plates, hemispheres, cones, and irregular continuous solids.',
    examInsight: 'Always exploit symmetry first! If a body has a point, line, or plane of symmetry, the centre of mass must lie at that point, on that line, or in that plane.',
    relatedIds: ['c6-com-07', 'c6-com-08'],
    dimensions: '[R_CM] = L',
    isHighYield: true
  },
  {
    id: 'c6-com-07',
    name: 'Mass Density Relationships (1D, 2D, 3D)',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'rule',
    latex: 'dm = \\lambda\\,dl \\quad \\text{(1D)}, \\quad dm = \\sigma\\,dA \\quad \\text{(2D)}, \\quad dm = \\rho\\,dV \\quad \\text{(3D)}',
    description: 'Differential mass element expressions in terms of linear (λ), surface (σ), and volume (ρ) mass density.',
    variables: [
      { symbol: '\\lambda', meaning: 'Linear mass density (M/L for uniform)', unit: 'kg/m' },
      { symbol: '\\sigma', meaning: 'Surface mass density (M/A for uniform)', unit: 'kg/m²' },
      { symbol: '\\rho', meaning: 'Volume mass density (M/V for uniform)', unit: 'kg/m³' }
    ],
    validity: ['Thin wires/rods (1D)', 'Thin sheets/laminas (2D)', '3D solid bodies (3D)'],
    whenToUse: 'Converting geometric integration coordinates (dl, dA, dV) into differential mass dm.',
    examInsight: 'Never mix density types! A hollow sphere is a 2D surface (dm = σ dA = σ 2πr² sinθ dθ), whereas a solid sphere is 3D volume (dm = ρ dV = ρ 4πr² dr).',
    relatedIds: ['c6-com-06', 'c6-com-08'],
    dimensions: '[λ]=M L⁻¹, [σ]=M L⁻², [ρ]=M L⁻³',
    isHighYield: false
  },
  {
    id: 'c6-com-08',
    name: 'Standard Uniform Shapes COM Quick Index',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'equation',
    latex: 'y_{\\mathrm{ring}} = \\frac{2R}{\\pi}, \\quad y_{\\mathrm{disc}} = \\frac{4R}{3\\pi}, \\quad y_{\\mathrm{hemi,shell}} = \\frac{R}{2}, \\quad y_{\\mathrm{solid,hemi}} = \\frac{3R}{8}',
    description: 'Centre of mass positions measured from the diametrical base/centre for standard uniform curved shapes.',
    variables: [
      { symbol: 'R', meaning: 'Radius of the circular/spherical geometry', unit: 'm' },
      { symbol: 'y_{\\mathrm{ring}}', meaning: 'Semicircular wire COM distance from diameter', unit: 'm' },
      { symbol: 'y_{\\mathrm{disc}}', meaning: 'Semicircular plate COM distance from diameter', unit: 'm' },
      { symbol: 'y_{\\mathrm{solid,hemi}}', meaning: 'Solid hemisphere COM distance from flat face', unit: 'm' }
    ],
    validity: ['Uniform density bodies', 'Measured from centre along symmetry axis'],
    whenToUse: 'Direct substitution in IISER exam problems involving semicircular rings, plates, or hemispheres.',
    examInsight: 'Notice the progression: Wire (2R/π ≈ 0.637R) > Disc (4R/3π ≈ 0.424R) > Solid hemisphere (3R/8 = 0.375R). Mass concentrated further out pushes the COM higher.',
    relatedIds: ['c6-com-06', 'c6-com-10'],
    dimensions: '[y] = L',
    isHighYield: true
  },
  {
    id: 'c6-com-09',
    name: 'Composite Systems Centre of Mass',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'equation',
    latex: '\\vec{R}_{\\mathrm{CM}} = \\frac{\\sum_{j} M_j \\vec{R}_j}{\\sum_{j} M_j}',
    description: 'Replacing extended sub-parts with equivalent point masses concentrated at their respective centres of mass.',
    variables: [
      { symbol: 'M_j', meaning: 'Total mass of the j-th sub-body', unit: 'kg' },
      { symbol: '\\vec{R}_j', meaning: 'Position of centre of mass of the j-th sub-body', unit: 'm' }
    ],
    validity: ['Sub-bodies treated as rigid pieces', 'Consistent coordinate origin'],
    whenToUse: 'T-shaped, L-shaped, or dumbbell structures composed of multiple uniform geometric shapes.',
    examInsight: 'An extended body of mass M whose COM is at R can be treated as a single point mass M at R for the purpose of finding the total system COM.',
    relatedIds: ['c6-com-02', 'c6-com-10'],
    dimensions: '[R_CM] = L',
    isHighYield: true
  },
  {
    id: 'c6-com-10',
    name: 'Cut-Out (Mass-Subtraction) Method',
    module: 'Centre of Mass',
    moduleId: 1,
    category: 'Centre of Mass',
    type: 'rule',
    latex: '\\vec{R}_{\\mathrm{rem}} = \\frac{M_{\\mathrm{orig}} \\vec{R}_{\\mathrm{orig}} - M_{\\mathrm{cut}} \\vec{R}_{\\mathrm{cut}}}{M_{\\mathrm{orig}} - M_{\\mathrm{cut}}}',
    description: 'Finding the centre of mass of an object with a hole or cavity by treating the removed region as negative mass.',
    variables: [
      { symbol: '\\vec{R}_{\\mathrm{rem}}', meaning: 'COM position of the remaining body', unit: 'm' },
      { symbol: 'M_{\\mathrm{orig}}, M_{\\mathrm{cut}}', meaning: 'Mass of full original body and removed part', unit: 'kg' },
      { symbol: '\\vec{R}_{\\mathrm{orig}}, \\vec{R}_{\\mathrm{cut}}', meaning: 'COM position of full body and removed piece', unit: 'm' }
    ],
    validity: ['Uniform density throughout original body', 'M_rem = M_orig - M_cut > 0'],
    whenToUse: 'Discs with circular holes, sphere cavities, or plates with square punch-outs.',
    examInsight: 'Negative mass is purely a mathematical superposition trick. For uniform thickness, masses can be replaced directly with areas (A_orig and A_cut).',
    relatedIds: ['c6-com-08', 'c6-com-09'],
    dimensions: '[R_rem] = L',
    isHighYield: true
  },

  // ── MODULE 02: CENTRE OF MASS MOTION & SYSTEM MOMENTUM ──────────────────────
  {
    id: 'c6-mot-01',
    name: 'Centre of Mass Velocity',
    module: 'Centre of Mass Motion & System Momentum',
    moduleId: 2,
    category: 'System Momentum',
    type: 'core',
    latex: '\\vec{V}_{\\mathrm{CM}} = \\frac{d\\vec{R}_{\\mathrm{CM}}}{dt} = \\frac{\\sum m_i \\vec{v}_i}{M}',
    description: 'The velocity of the centre of mass of a system with constant particle masses.',
    variables: [
      { symbol: '\\vec{V}_{\\mathrm{CM}}', meaning: 'Velocity of the centre of mass', unit: 'm/s' },
      { symbol: 'm_i', meaning: 'Mass of particle i', unit: 'kg' },
      { symbol: '\\vec{v}_i', meaning: 'Velocity vector of particle i', unit: 'm/s' },
      { symbol: 'M', meaning: 'Total mass of the system', unit: 'kg' }
    ],
    validity: ['Constant masses dm_i/dt = 0', 'Inertial reference frame'],
    whenToUse: 'Connecting individual particle kinematics to system-level motion.',
    examInsight: 'If two particles have equal and opposite velocities (v1 = -v2) and equal masses (m1 = m2), V_CM = 0 even though both particles are moving rapidly!',
    relatedIds: ['c6-mot-02', 'c6-mot-03'],
    dimensions: '[V_CM] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-mot-02',
    name: 'Centre of Mass Acceleration',
    module: 'Centre of Mass Motion & System Momentum',
    moduleId: 2,
    category: 'System Momentum',
    type: 'core',
    latex: '\\vec{A}_{\\mathrm{CM}} = \\frac{d\\vec{V}_{\\mathrm{CM}}}{dt} = \\frac{\\sum m_i \\vec{a}_i}{M}',
    description: 'The acceleration of the centre of mass resulting from particle accelerations.',
    variables: [
      { symbol: '\\vec{A}_{\\mathrm{CM}}', meaning: 'Acceleration of the centre of mass', unit: 'm/s²' },
      { symbol: '\\vec{a}_i', meaning: 'Acceleration vector of particle i', unit: 'm/s²' },
      { symbol: 'm_i, M', meaning: 'Particle mass and total mass', unit: 'kg' }
    ],
    validity: ['Constant mass system', 'Inertial frame of reference'],
    whenToUse: 'Tracking system trajectory under combined forces.',
    examInsight: 'Internal forces can accelerate individual particles vigorously (e.g. exploding grenade), but cannot accelerate the centre of mass.',
    relatedIds: ['c6-mot-01', 'c6-mot-04'],
    dimensions: '[A_CM] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-mot-03',
    name: 'Total Linear Momentum of a System',
    module: 'Centre of Mass Motion & System Momentum',
    moduleId: 2,
    category: 'System Momentum',
    type: 'equation',
    latex: '\\vec{P} = \\sum_{i} m_i \\vec{v}_i = M \\vec{V}_{\\mathrm{CM}}',
    description: 'The total linear momentum of a multi-particle system equals total mass multiplied by centre-of-mass velocity.',
    variables: [
      { symbol: '\\vec{P}', meaning: 'Total linear momentum vector', unit: 'kg·m/s' },
      { symbol: 'M', meaning: 'Total system mass', unit: 'kg' },
      { symbol: '\\vec{V}_{\\mathrm{CM}}', meaning: 'Velocity of centre of mass', unit: 'm/s' }
    ],
    validity: ['Fixed total mass M', 'Inertial frame'],
    whenToUse: 'Translational dynamics of multi-body systems, explosions, and recoil calculations.',
    examInsight: 'The system momentum in the centre-of-mass frame is identically zero: P_CM = 0. This makes the COM frame the most convenient frame for analyzing collisions.',
    relatedIds: ['c6-mot-01', 'c6-mot-04', 'c6-mot-06'],
    dimensions: '[P] = M L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-mot-04',
    name: "Newton's Second Law for a System of Particles",
    module: 'Centre of Mass Motion & System Momentum',
    moduleId: 2,
    category: 'System Momentum',
    type: 'core',
    latex: '\\vec{F}_{\\mathrm{ext}} = \\frac{d\\vec{P}}{dt} = M \\vec{A}_{\\mathrm{CM}}',
    description: 'The net external force on a system equals the time rate of change of total linear momentum, producing centre-of-mass acceleration.',
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{ext}}', meaning: 'Vector sum of all external forces acting on system', unit: 'N' },
      { symbol: '\\vec{P}', meaning: 'Total linear momentum of the system', unit: 'kg·m/s' },
      { symbol: '\\vec{A}_{\\mathrm{CM}}', meaning: 'Acceleration of centre of mass', unit: 'm/s²' }
    ],
    validity: ['Closed system of constant total mass M', 'Inertial reference frame'],
    whenToUse: 'Determining the overall translational motion of any complex, rotating, or vibrating body.',
    examInsight: 'Only EXTERNAL forces can accelerate the COM! Internal interactions cancel in pairs due to Newton’s third law: sum(F_internal) = 0.',
    relatedIds: ['c6-mot-03', 'c6-mot-05', 'c6-mot-06'],
    dimensions: '[F] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-mot-05',
    name: 'Cancellation of Internal Forces',
    module: 'Centre of Mass Motion & System Momentum',
    moduleId: 2,
    category: 'System Momentum',
    type: 'theorem',
    latex: '\\sum \\vec{F}_{\\mathrm{internal}} = \\sum_{i \\ne j} \\vec{F}_{ij} = \\vec{0}',
    description: 'Internal interaction forces between particles within a system sum to zero by Newton third law (F_ij = -F_ji).',
    variables: [
      { symbol: '\\vec{F}_{ij}', meaning: 'Force exerted on particle i by particle j', unit: 'N' },
      { symbol: '\\vec{F}_{ji}', meaning: 'Force exerted on particle j by particle i', unit: 'N' }
    ],
    validity: ['Newtonian action-reaction pairs (strong form, collinear forces)', 'Isolated or non-isolated system'],
    whenToUse: 'Explaining why internal tensions, springs, chemical bonds, or muscles cannot accelerate a system.',
    examInsight: 'A person cannot lift themselves up by pulling their own hair! The upward pull by hands is exactly balanced by the downward pull on arms—net internal force is zero.',
    relatedIds: ['c6-mot-04', 'c6-mot-06'],
    dimensions: '[F] = M L T⁻²',
    isHighYield: false
  },
  {
    id: 'c6-mot-06',
    name: 'Conservation of Total Linear Momentum',
    module: 'Centre of Mass Motion & System Momentum',
    moduleId: 2,
    category: 'System Momentum',
    type: 'conservation',
    latex: '\\vec{F}_{\\mathrm{ext}} = \\vec{0} \\implies \\vec{P} = \\text{constant} \\implies \\vec{V}_{\\mathrm{CM}} = \\text{constant}',
    description: 'When net external force on a system vanishes, total momentum is conserved and the centre of mass moves with constant velocity.',
    variables: [
      { symbol: '\\vec{P}', meaning: 'Total linear momentum vector', unit: 'kg·m/s' },
      { symbol: '\\vec{V}_{\\mathrm{CM}}', meaning: 'Velocity of the centre of mass', unit: 'm/s' }
    ],
    validity: ['Net external force F_ext = 0 (or impulse integral = 0)', 'Inertial frame'],
    whenToUse: 'Explosions, radioactive decay, bullet-block collisions, boat-walking problems, and skater pushes.',
    examInsight: 'If a projectile in mid-air explodes, the fragments scatter violently, but their centre of mass continues along the exact original parabolic trajectory until fragments hit the ground!',
    relatedIds: ['c6-mot-03', 'c6-mot-04', 'c6-mot-07'],
    dimensions: '[P] = M L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-mot-07',
    name: 'Constant External Force COM Kinematics',
    module: 'Centre of Mass Motion & System Momentum',
    moduleId: 2,
    category: 'System Momentum',
    type: 'equation',
    latex: '\\vec{R}_{\\mathrm{CM}}(t) = \\vec{R}_{\\mathrm{CM},0} + \\vec{V}_{\\mathrm{CM},0}t + \\frac{1}{2}\\vec{A}_{\\mathrm{CM}}t^2',
    description: 'Position of centre of mass as a function of time under constant external net force.',
    variables: [
      { symbol: '\\vec{R}_{\\mathrm{CM}}(t)', meaning: 'Position of COM at time t', unit: 'm' },
      { symbol: '\\vec{V}_{\\mathrm{CM},0}', meaning: 'Initial COM velocity at t = 0', unit: 'm/s' },
      { symbol: '\\vec{A}_{\\mathrm{CM}}', meaning: 'Constant COM acceleration = F_ext / M', unit: 'm/s²' }
    ],
    validity: ['Constant external force F_ext', 'Constant mass M'],
    whenToUse: 'Trajectory calculations for systems under gravity, uniform electric fields, or constant thrust.',
    examInsight: 'The COM obeys the exact kinematic equations of a single particle of mass M under force F_ext, completely ignoring all internal oscillations or rotations.',
    relatedIds: ['c6-mot-04', 'c6-mot-06'],
    dimensions: '[R] = L',
    isHighYield: false
  },
  {
    id: 'c6-mot-08',
    name: 'External Linear Impulse',
    module: 'Centre of Mass Motion & System Momentum',
    moduleId: 2,
    category: 'System Momentum',
    type: 'equation',
    latex: '\\vec{J}_{\\mathrm{ext}} = \\int_{t_i}^{t_f} \\vec{F}_{\\mathrm{ext}}\\,dt = \\Delta\\vec{P} = M\\Delta\\vec{V}_{\\mathrm{CM}}',
    description: 'The time integral of net external force delivers an impulse equal to the total momentum change of the system.',
    variables: [
      { symbol: '\\vec{J}_{\\mathrm{ext}}', meaning: 'Net external linear impulse', unit: 'N·s or kg·m/s' },
      { symbol: '\\Delta\\vec{P}', meaning: 'Change in total system momentum', unit: 'kg·m/s' },
      { symbol: 'M\\Delta\\vec{V}_{\\mathrm{CM}}', meaning: 'Total mass times change in COM velocity', unit: 'kg·m/s' }
    ],
    validity: ['Fixed mass system', 'Inertial frame'],
    whenToUse: 'Sudden collisions, batting, explosions with external impact, or rocket staging.',
    examInsight: 'If an external force acts for an infinitesimally brief duration (e.g. hammer blow), the position of the COM does not change instantaneously, but its velocity jumps by J_ext / M.',
    relatedIds: ['c6-mot-03', 'c6-mot-04'],
    dimensions: '[J] = M L T⁻¹',
    isHighYield: false
  },

  // ── MODULE 03: VECTOR PRODUCT OF TWO VECTORS ───────────────────────────────
  {
    id: 'c6-vec-01',
    name: 'Vector Cross Product Definition',
    module: 'Vector Product of Two Vectors',
    moduleId: 3,
    category: 'Vector Product',
    type: 'core',
    latex: '\\vec{C} = \\vec{A} \\times \\vec{B} = AB\\sin\\theta\\,\\hat{n}',
    description: 'The vector product of two vectors produces a vector perpendicular to both, whose magnitude is proportional to the sine of the enclosed angle.',
    variables: [
      { symbol: '\\vec{C}', meaning: 'Resultant cross-product vector', unit: 'same as [A][B]' },
      { symbol: 'A, B', meaning: 'Magnitudes of vectors A and B', unit: 'respective units' },
      { symbol: '\\theta', meaning: 'Angle between vectors (0 ≤ θ ≤ π)', unit: 'rad or degrees' },
      { symbol: '\\hat{n}', meaning: 'Unit normal vector specified by right-hand rule', unit: 'dimensionless' }
    ],
    validity: ['3D Euclidean vector space', '0 ≤ θ ≤ π'],
    whenToUse: 'Torque (r × F), angular momentum (r × p), linear velocity (ω × r), and magnetic force (q v × B).',
    examInsight: 'Never confuse dot product with cross product! Dot product gives a SCALAR (A B cosθ); cross product gives a VECTOR (A B sinθ n̂) perpendicular to the plane of A and B.',
    relatedIds: ['c6-vec-02', 'c6-vec-03', 'c6-vec-08'],
    dimensions: '[C] = [A][B]',
    isHighYield: true
  },
  {
    id: 'c6-vec-02',
    name: 'Anticommutative Property of Cross Product',
    module: 'Vector Product of Two Vectors',
    moduleId: 3,
    category: 'Vector Product',
    type: 'rule',
    latex: '\\vec{A} \\times \\vec{B} = -\\left(\\vec{B} \\times \\vec{A}\\right)',
    description: 'Reversing the order of vectors in a cross product inverts the direction of the resultant vector.',
    variables: [
      { symbol: '\\vec{A}, \\vec{B}', meaning: 'Three-dimensional vectors', unit: 'arbitrary' }
    ],
    validity: ['All real 3D vector fields'],
    whenToUse: 'Reordering terms in vector equations or changing perspective in right-hand rule rotations.',
    examInsight: 'Cross product is NOT commutative! A × B ≠ B × A. Reversing sequence introduces a crucial minus sign that can completely flip torque or angular momentum direction.',
    relatedIds: ['c6-vec-01', 'c6-vec-04'],
    dimensions: '[A][B]',
    isHighYield: true
  },
  {
    id: 'c6-vec-03',
    name: 'Collinear and Perpendicular Cross Product Conditions',
    module: 'Vector Product of Two Vectors',
    moduleId: 3,
    category: 'Vector Product',
    type: 'rule',
    latex: '\\vec{A} \\parallel \\vec{B} \\implies \\vec{A}\\times\\vec{B} = \\vec{0}, \\quad \\vec{A} \\perp \\vec{B} \\implies |\\vec{A}\\times\\vec{B}| = AB',
    description: 'The cross product vanishes when vectors are parallel or antiparallel (sin 0° = sin 180° = 0) and reaches maximum magnitude when perpendicular (sin 90° = 1).',
    variables: [
      { symbol: '\\vec{A} \\parallel \\vec{B}', meaning: 'Collinear vectors (θ = 0° or 180°)', unit: 'dimensionless' },
      { symbol: '\\vec{A} \\perp \\vec{B}', meaning: 'Orthogonal vectors (θ = 90°)', unit: 'dimensionless' }
    ],
    validity: ['Non-zero vector magnitudes A, B > 0'],
    whenToUse: 'Testing collinearity of vectors and finding maximum torque or angular momentum.',
    examInsight: 'A vector crossed with itself is always the null vector: A × A = 0. Similarly, (k A) × A = 0 for any scalar k.',
    relatedIds: ['c6-vec-01', 'c6-vec-05'],
    dimensions: '[A][B]',
    isHighYield: true
  },
  {
    id: 'c6-vec-04',
    name: 'Unit Vector Right-Hand Cyclic Products',
    module: 'Vector Product of Two Vectors',
    moduleId: 3,
    category: 'Vector Product',
    type: 'equation',
    latex: '\\hat{i}\\times\\hat{j} = \\hat{k}, \\quad \\hat{j}\\times\\hat{k} = \\hat{i}, \\quad \\hat{k}\\times\\hat{i} = \\hat{j}, \\quad \\hat{i}\\times\\hat{i} = \\hat{j}\\times\\hat{j} = \\hat{k}\\times\\hat{k} = \\vec{0}',
    description: 'Cyclic right-handed multiplication rules for standard Cartesian orthonormal unit vectors.',
    variables: [
      { symbol: '\\hat{i}, \\hat{j}, \\hat{k}', meaning: 'Unit vectors along x, y, and z axes', unit: 'dimensionless' }
    ],
    validity: ['Right-handed Cartesian coordinate system'],
    whenToUse: 'Evaluating vector products in component form without determinants.',
    examInsight: 'Remember the cyclic circle: i -> j -> k -> i. Moving clockwise gives positive sign; moving counter-clockwise (e.g. j × i) gives negative sign (-k).',
    relatedIds: ['c6-vec-01', 'c6-vec-02', 'c6-vec-05'],
    dimensions: 'dimensionless',
    isHighYield: true
  },
  {
    id: 'c6-vec-05',
    name: '3x3 Determinant Representation of Cross Product',
    module: 'Vector Product of Two Vectors',
    moduleId: 3,
    category: 'Vector Product',
    type: 'core',
    latex: '\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix}',
    description: 'Systematic determinant method for computing cross products from Cartesian components.',
    variables: [
      { symbol: 'A_x, A_y, A_z', meaning: 'Components of vector A', unit: 'units of A' },
      { symbol: 'B_x, B_y, B_z', meaning: 'Components of vector B', unit: 'units of B' }
    ],
    validity: ['Right-handed orthogonal coordinate system'],
    whenToUse: 'Standard numerical cross product calculation when vectors are given in unit-vector notation.',
    examInsight: 'Expand along the first row: i(Ay Bz - Az By) - j(Ax Bz - Az Bx) + k(Ax By - Ay Bx). Watch the minus sign on the ĵ term!',
    relatedIds: ['c6-vec-04', 'c6-vec-06'],
    dimensions: '[A][B]',
    isHighYield: true
  },
  {
    id: 'c6-vec-06',
    name: 'Cartesian Component Form of Cross Product',
    module: 'Vector Product of Two Vectors',
    moduleId: 3,
    category: 'Vector Product',
    type: 'equation',
    latex: 'C_x = A_y B_z - A_z B_y, \\quad C_y = A_z B_x - A_x B_z, \\quad C_z = A_x B_y - A_y B_x',
    description: 'Explicit scalar formula for each Cartesian component of the cross product C = A × B.',
    variables: [
      { symbol: 'C_x, C_y, C_z', meaning: 'Scalar components of the cross product vector C', unit: '[A][B]' }
    ],
    validity: ['Right-handed orthogonal basis'],
    whenToUse: 'Direct code calculation or manual component-by-component algebraic evaluation.',
    examInsight: 'Notice the cyclic subscript index permutation: x -> y z, y -> z x, z -> x y. Each component is a difference of cross-terms.',
    relatedIds: ['c6-vec-05', 'c6-vec-07'],
    dimensions: '[C] = [A][B]',
    isHighYield: false
  },
  {
    id: 'c6-vec-07',
    name: 'Distributive and Scalar Multiplication Laws',
    module: 'Vector Product of Two Vectors',
    moduleId: 3,
    category: 'Vector Product',
    type: 'rule',
    latex: '\\vec{A} \\times (\\vec{B} + \\vec{C}) = \\vec{A} \\times \\vec{B} + \\vec{A} \\times \\vec{C}, \\quad (k\\vec{A}) \\times \\vec{B} = k(\\vec{A} \\times \\vec{B})',
    description: 'Linearity and distributive properties of the vector cross product over vector addition and scalar multiplication.',
    variables: [
      { symbol: 'k', meaning: 'Real scalar multiplier', unit: 'dimensionless' },
      { symbol: '\\vec{A}, \\vec{B}, \\vec{C}', meaning: 'Three-dimensional vectors', unit: 'arbitrary' }
    ],
    validity: ['All real 3D vector fields and real scalars k'],
    whenToUse: 'Expanding complex torque or angular momentum vector equations.',
    examInsight: 'Vector cross product is distributive, but NEVER associative: A × (B × C) ≠ (A × B) × C in general!',
    relatedIds: ['c6-vec-01', 'c6-vec-02'],
    dimensions: '[A][B]',
    isHighYield: false
  },
  {
    id: 'c6-vec-08',
    name: 'Geometric Area of Parallelogram and Triangle',
    module: 'Vector Product of Two Vectors',
    moduleId: 3,
    category: 'Vector Product',
    type: 'equation',
    latex: '\\text{Area}_{\\mathrm{parallelogram}} = |\\vec{A} \\times \\vec{B}|, \\quad \\text{Area}_{\\triangle} = \\frac{1}{2} |\\vec{A} \\times \\vec{B}|',
    description: 'The magnitude of the cross product of two adjacent vectors equals the area of the spanned parallelogram.',
    variables: [
      { symbol: '\\vec{A}, \\vec{B}', meaning: 'Vectors forming adjacent sides of shape', unit: 'm' },
      { symbol: '\\text{Area}', meaning: 'Planar area enclosed by vectors', unit: 'm²' }
    ],
    validity: ['Planar geometric shapes formed by displacement vectors'],
    whenToUse: 'Finding areas of triangles or parallelograms with specified vertex coordinate vectors.',
    examInsight: 'If three points have position vectors a, b, c, the triangle area is 1/2 |(b - a) × (c - a)|. If this cross product is zero, the three points are collinear.',
    relatedIds: ['c6-vec-01', 'c6-vec-03'],
    dimensions: 'L²',
    isHighYield: true
  },

  // ── MODULE 04: ANGULAR VELOCITY & LINEAR VELOCITY ───────────────────────────
  {
    id: 'c6-ang-01',
    name: 'Angular Displacement and Velocity',
    module: 'Angular Velocity & Linear Velocity',
    moduleId: 4,
    category: 'Angular Motion',
    type: 'core',
    latex: '\\Delta\\theta = \\theta_f - \\theta_i, \\quad \\omega = \\frac{d\\theta}{dt} = \\lim_{\\Delta t \\to 0} \\frac{\\Delta\\theta}{\\Delta t}',
    description: 'Angular displacement in radians and the instantaneous rate of change of angular position about a fixed rotation axis.',
    variables: [
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement', unit: 'rad' },
      { symbol: '\\omega', meaning: 'Signed instantaneous angular velocity', unit: 'rad/s' },
      { symbol: 't', meaning: 'Elapsed time', unit: 's' }
    ],
    validity: ['Rotation about a specified fixed axis', 'Radians strictly required for derivative relationships'],
    whenToUse: 'Fundamental kinematics of rotating shafts, wheels, pulleys, and celestial bodies.',
    examInsight: 'Finite angular displacements do not commute under vector addition (θ1 + θ2 ≠ θ2 + θ1), so finite angle is NOT a vector. However, infinitesimal dθ and angular velocity ω ARE true axial vectors!',
    relatedIds: ['c6-ang-02', 'c6-ang-03'],
    dimensions: '[ω] = T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-ang-02',
    name: 'Angular Acceleration',
    module: 'Angular Velocity & Linear Velocity',
    moduleId: 4,
    category: 'Angular Motion',
    type: 'core',
    latex: '\\alpha = \\frac{d\\omega}{dt} = \\frac{d^2\\theta}{dt^2}',
    description: 'The time rate of change of angular velocity about the rotation axis.',
    variables: [
      { symbol: '\\alpha', meaning: 'Signed angular acceleration', unit: 'rad/s²' },
      { symbol: '\\omega', meaning: 'Signed angular velocity', unit: 'rad/s' }
    ],
    validity: ['Fixed rotation axis', 'Radians per second squared'],
    whenToUse: 'Accelerating or braking rotating machinery, flywheels, and turbines.',
    examInsight: 'If ω and α have the same sign, the body is speeding up; if they have opposite signs, the body is slowing down (angular deceleration).',
    relatedIds: ['c6-ang-01', 'c6-ang-05'],
    dimensions: '[α] = T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-ang-03',
    name: 'Linear Velocity via Vector Cross Product',
    module: 'Angular Velocity & Linear Velocity',
    moduleId: 4,
    category: 'Angular Motion',
    type: 'core',
    latex: '\\vec{v} = \\vec{\\omega} \\times \\vec{r}',
    description: 'Vector relation connecting linear velocity of any point in a rotating rigid body to angular velocity and position vector.',
    variables: [
      { symbol: '\\vec{v}', meaning: 'Linear velocity vector of the point', unit: 'm/s' },
      { symbol: '\\vec{\\omega}', meaning: 'Angular velocity axial vector along rotation axis', unit: 'rad/s' },
      { symbol: '\\vec{r}', meaning: 'Position vector measured from an origin on the rotation axis', unit: 'm' }
    ],
    validity: ['Rigid body rotation about a fixed axis or point', 'Origin lies on the rotation axis'],
    whenToUse: 'Finding the 3D direction and magnitude of linear velocity of any point on a rotating structure.',
    examInsight: 'Linear velocity v is always perpendicular to both ω and r! The right-hand rule with fingers along ω curling toward r yields the tangential velocity direction.',
    relatedIds: ['c6-ang-01', 'c6-ang-04'],
    dimensions: '[v] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-ang-04',
    name: 'Linear Speed and Perpendicular Distance',
    module: 'Angular Velocity & Linear Velocity',
    moduleId: 4,
    category: 'Angular Motion',
    type: 'equation',
    latex: 'v = r_{\\perp} |\\omega| = r \\sin\\phi\\,|\\omega|',
    description: 'Scalar magnitude of linear speed depends strictly on the perpendicular distance from the rotation axis, not distance from origin.',
    variables: [
      { symbol: 'v', meaning: 'Linear tangential speed', unit: 'm/s' },
      { symbol: 'r_{\\perp}', meaning: 'Perpendicular distance from point to the rotation axis', unit: 'm' },
      { symbol: '|\\omega|', meaning: 'Angular speed magnitude', unit: 'rad/s' },
      { symbol: '\\phi', meaning: 'Angle between position vector r and rotation axis', unit: 'rad' }
    ],
    validity: ['Rotation about a fixed axis', 'r_perp ≥ 0'],
    whenToUse: 'Linear speed of rim particles, belt drives, latitude-dependent speed on rotating Earth.',
    examInsight: 'On the rotating Earth, all points have the SAME angular speed ω = 7.29 × 10⁻⁵ rad/s, but linear speed v = ω R cos(latitude) is maximum at equator (465 m/s) and ZERO at the poles!',
    relatedIds: ['c6-ang-03', 'c6-ang-05'],
    dimensions: '[v] = L T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-ang-05',
    name: 'Tangential and Radial (Centripetal) Acceleration',
    module: 'Angular Velocity & Linear Velocity',
    moduleId: 4,
    category: 'Angular Motion',
    type: 'equation',
    latex: 'a_t = r_{\\perp} \\alpha, \\quad a_r = \\frac{v^2}{r_{\\perp}} = r_{\\perp} \\omega^2',
    description: 'Components of linear acceleration tangent to the path (rate of speed change) and radially inward toward the axis (rate of direction change).',
    variables: [
      { symbol: 'a_t', meaning: 'Tangential acceleration component', unit: 'm/s²' },
      { symbol: 'a_r', meaning: 'Centripetal/radial acceleration component (directed inward)', unit: 'm/s²' },
      { symbol: 'r_{\\perp}', meaning: 'Perpendicular radius of the circular path', unit: 'm' }
    ],
    validity: ['Circular trajectory of radius r_perp', 'Consistent SI units (rad/s, rad/s²)'],
    whenToUse: 'Resolving total linear acceleration of rotating particles into normal and tangential axes.',
    examInsight: 'Even if angular speed is constant (α = 0 => at = 0), radial acceleration ar = r ω² is NON-ZERO! A rotating particle always accelerates unless ω = 0.',
    relatedIds: ['c6-ang-02', 'c6-ang-04', 'c6-ang-06'],
    dimensions: '[a] = L T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-ang-06',
    name: 'Total Linear Acceleration Vector Decomposition',
    module: 'Angular Velocity & Linear Velocity',
    moduleId: 4,
    category: 'Angular Motion',
    type: 'core',
    latex: '\\vec{a} = \\vec{\\alpha} \\times \\vec{r} + \\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r}) \\implies a = \\sqrt{a_t^2 + a_r^2} = r_{\\perp}\\sqrt{\\alpha^2 + \\omega^4}',
    description: 'Total linear acceleration vector expressed as the orthogonal sum of tangential acceleration and inward centripetal acceleration.',
    variables: [
      { symbol: '\\vec{a}', meaning: 'Total linear acceleration vector', unit: 'm/s²' },
      { symbol: '\\vec{\\alpha} \\times \\vec{r}', meaning: 'Tangential acceleration vector a_t', unit: 'm/s²' },
      { symbol: '\\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})', meaning: 'Inward centripetal acceleration vector a_r', unit: 'm/s²' }
    ],
    validity: ['Fixed rotation axis', 'Origin located on rotation axis'],
    whenToUse: 'Finding net force F = m a on a particle in non-uniform circular motion or spinning body.',
    examInsight: 'The angle made by total acceleration with the radius is tan β = at / ar = α / ω². If α = 0, β = 0° (purely centripetal).',
    relatedIds: ['c6-ang-05', 'c6-ang-07'],
    dimensions: '[a] = L T⁻²',
    isHighYield: false
  },
  {
    id: 'c6-ang-07',
    name: 'Period and Rotational Frequency Relations',
    module: 'Angular Velocity & Linear Velocity',
    moduleId: 4,
    category: 'Angular Motion',
    type: 'equation',
    latex: 'T = \\frac{2\\pi}{|\\omega|}, \\quad f = \\frac{1}{T} = \\frac{|\\omega|}{2\\pi} \\implies |\\omega| = 2\\pi f = \\frac{2\\pi}{T}',
    description: 'Relationships connecting angular speed (rad/s), rotational frequency (Hz or rev/s), and period of revolution (s).',
    variables: [
      { symbol: 'T', meaning: 'Period of one complete revolution', unit: 's' },
      { symbol: 'f', meaning: 'Rotational frequency (revolutions per second)', unit: 'Hz or s⁻¹' },
      { symbol: '\\omega', meaning: 'Angular speed', unit: 'rad/s' }
    ],
    validity: ['Uniform rotational motion (ω = constant)', 'Positive period T > 0'],
    whenToUse: 'Converting motor RPM (revolutions per minute) to rad/s: ω = 2π(RPM)/60 = π(RPM)/30.',
    examInsight: 'In IISER questions, speed is frequently given in RPM. Always convert immediately: 600 RPM = 600 × 2π / 60 = 20π rad/s ≈ 62.83 rad/s.',
    relatedIds: ['c6-ang-01', 'c6-ang-04'],
    dimensions: '[T] = T, [f] = T⁻¹, [ω] = T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-ang-08',
    name: 'Arc Length and Angular Displacement',
    module: 'Angular Velocity & Linear Velocity',
    moduleId: 4,
    category: 'Angular Motion',
    type: 'equation',
    latex: 's = r_{\\perp} |\\Delta\\theta|',
    description: 'The scalar arc length traversed by a rotating point in non-reversing circular travel.',
    variables: [
      { symbol: 's', meaning: 'Linear distance / arc length along circular trajectory', unit: 'm' },
      { symbol: 'r_{\\perp}', meaning: 'Perpendicular radius from rotation axis', unit: 'm' },
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement', unit: 'rad' }
    ],
    validity: ['Monotonic unidirectional rotation (no direction reversals)', 'Δθ measured in radians'],
    whenToUse: 'Calculating unwound rope length from a drum or linear displacement of rolling wheels.',
    examInsight: 'Never plug degrees into s = r θ! 1 complete turn = 2π radians, giving s = 2πr (circumference).',
    relatedIds: ['c6-ang-01', 'c6-ang-04'],
    dimensions: '[s] = L',
    isHighYield: false
  },

  // ── MODULE 05: TORQUE & ANGULAR MOMENTUM ────────────────────────────────────
  {
    id: 'c6-trq-01',
    name: 'Torque (Moment of Force) Vector Definition',
    module: 'Torque & Angular Momentum',
    moduleId: 5,
    category: 'Torque',
    type: 'core',
    latex: '\\vec{\\tau} = \\vec{r} \\times \\vec{F}',
    description: 'The rotational turning effect produced by a force about a chosen reference origin.',
    variables: [
      { symbol: '\\vec{\\tau}', meaning: 'Torque vector about origin O', unit: 'N·m' },
      { symbol: '\\vec{r}', meaning: 'Position vector from origin O to point of force application', unit: 'm' },
      { symbol: '\\vec{F}', meaning: 'Applied force vector', unit: 'N' }
    ],
    validity: ['Specified origin of torque O', 'Inertial reference frame or COM frame'],
    whenToUse: 'Calculating turning tendencies, moments of forces, and rotational dynamics.',
    examInsight: 'Torque has SI unit N·m, but NEVER call it Joules! Energy is a scalar dot product; torque is a vector cross product perpendicular to the plane of r and F.',
    relatedIds: ['c6-trq-02', 'c6-trq-03', 'c6-trq-07'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-trq-02',
    name: 'Torque Magnitude and Lever Arm Form',
    module: 'Torque & Angular Momentum',
    moduleId: 5,
    category: 'Torque',
    type: 'equation',
    latex: '|\\vec{\\tau}| = r F \\sin\\theta = F d, \\quad \\text{where } d = r\\sin\\theta = r_{\\perp}',
    description: 'The torque magnitude equals the force multiplied by the perpendicular distance (lever arm) from the pivot to the line of action of the force.',
    variables: [
      { symbol: '|\\vec{\\tau}|', meaning: 'Magnitude of torque', unit: 'N·m' },
      { symbol: 'F', meaning: 'Magnitude of applied force', unit: 'N' },
      { symbol: 'd', meaning: 'Perpendicular lever arm distance to line of action', unit: 'm' },
      { symbol: '\\theta', meaning: 'Angle between position vector r and force vector F', unit: 'rad or degrees' }
    ],
    validity: ['0 ≤ θ ≤ π', 'd is the true perpendicular distance'],
    whenToUse: 'Wrench problems, seesaws, door handles, and lever mechanics.',
    examInsight: 'To maximise torque with minimum force, push at θ = 90° at the maximum possible distance from the hinges (d = r), as on standard door handles.',
    relatedIds: ['c6-trq-01', 'c6-trq-04'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-trq-03',
    name: 'Torque Component along Fixed z-Axis',
    module: 'Torque & Angular Momentum',
    moduleId: 5,
    category: 'Torque',
    type: 'equation',
    latex: '\\tau_z = x F_y - y F_x',
    description: 'The axial component of torque about the z-axis for planar forces acting in the xy-plane.',
    variables: [
      { symbol: '\\tau_z', meaning: 'Torque component about z-axis (positive = counterclockwise)', unit: 'N·m' },
      { symbol: 'x, y', meaning: 'Coordinates of point of application of force', unit: 'm' },
      { symbol: 'F_x, F_y', meaning: 'Components of applied force in xy-plane', unit: 'N' }
    ],
    validity: ['Planar 2D forces in xy-plane', 'Rotation restricted to z-axis'],
    whenToUse: 'Fixed-axis pulley and wheel calculations with Cartesian force components.',
    examInsight: 'Notice the standard sign convention: counter-clockwise (CCW) rotation corresponds to positive τz (+k̂); clockwise (CW) corresponds to negative τz (-k̂).',
    relatedIds: ['c6-trq-01', 'c6-trq-02'],
    dimensions: '[τ_z] = M L² T⁻²',
    isHighYield: false
  },
  {
    id: 'c6-trq-04',
    name: 'Zero Torque Conditions',
    module: 'Torque & Angular Momentum',
    moduleId: 5,
    category: 'Torque',
    type: 'rule',
    latex: '\\vec{\\tau}_O = \\vec{0} \\iff \\vec{F} = \\vec{0}, \\quad \\vec{r} = \\vec{0}, \\quad \\text{or } \\vec{r} \\parallel \\vec{F} \\;(\\theta = 0^\\circ, 180^\\circ)',
    description: 'Torque about an origin vanishes if the force is zero, applied at the origin, or if its line of action passes directly through the origin.',
    variables: [
      { symbol: '\\vec{\\tau}_O', meaning: 'Torque about origin O', unit: 'N·m' }
    ],
    validity: ['Measured about specific point O'],
    whenToUse: 'Central force problems (e.g. planetary gravity, Coulomb force) where force points along r.',
    examInsight: 'Central forces always produce ZERO torque about the force center! This guarantees that angular momentum is strictly conserved in planetary orbits (Kepler’s 2nd law).',
    relatedIds: ['c6-trq-01', 'c6-trq-07'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-trq-05',
    name: 'Angular Momentum of a Single Particle',
    module: 'Torque & Angular Momentum',
    moduleId: 5,
    category: 'Angular Momentum',
    type: 'core',
    latex: '\\vec{L} = \\vec{r} \\times \\vec{p} = m\\left(\\vec{r} \\times \\vec{v}\\right)',
    description: 'The moment of linear momentum of a particle about a chosen reference point.',
    variables: [
      { symbol: '\\vec{L}', meaning: 'Angular momentum vector about origin O', unit: 'kg·m²/s' },
      { symbol: '\\vec{r}', meaning: 'Position vector of particle from origin O', unit: 'm' },
      { symbol: '\\vec{p}', meaning: 'Linear momentum vector = m v', unit: 'kg·m/s' },
      { symbol: 'm', meaning: 'Particle mass', unit: 'kg' }
    ],
    validity: ['Specified origin O', 'Non-relativistic particle velocity'],
    whenToUse: 'Tracking angular momentum of orbital satellites, projectiles, or particles striking targets.',
    examInsight: 'A particle moving in a straight line at constant speed CAN HAVE NON-ZERO ANGULAR MOMENTUM about an origin not on its trajectory! |L| = m v d, where d is the perpendicular distance to the path.',
    relatedIds: ['c6-trq-06', 'c6-trq-07'],
    dimensions: '[L] = M L² T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-trq-06',
    name: 'Angular Momentum Magnitude and z-Component',
    module: 'Torque & Angular Momentum',
    moduleId: 5,
    category: 'Angular Momentum',
    type: 'equation',
    latex: '|\\vec{L}| = r p \\sin\\theta = m v r_{\\perp}, \\quad L_z = x p_y - y p_x = m(x v_y - y v_x)',
    description: 'Scalar magnitude and planar z-axis projection of a particle’s angular momentum.',
    variables: [
      { symbol: '|\\vec{L}|', meaning: 'Magnitude of angular momentum', unit: 'kg·m²/s' },
      { symbol: 'L_z', meaning: 'Angular momentum component along z-axis', unit: 'kg·m²/s' },
      { symbol: 'r_{\\perp}', meaning: 'Perpendicular distance from origin to velocity vector', unit: 'm' }
    ],
    validity: ['Planar motion in xy-plane', 'Right-handed Cartesian coordinates'],
    whenToUse: '2D scattering and collision problems involving linear and rotational trajectories.',
    examInsight: 'Notice the perfect structural symmetry between torque and angular momentum: τz = x Fy - y Fx and Lz = x py - y px.',
    relatedIds: ['c6-trq-03', 'c6-trq-05'],
    dimensions: '[L] = M L² T⁻¹',
    isHighYield: false
  },
  {
    id: 'c6-trq-07',
    name: 'Dynamic Law Relating Torque and Angular Momentum',
    module: 'Torque & Angular Momentum',
    moduleId: 5,
    category: 'Torque',
    type: 'core',
    latex: '\\vec{\\tau}_{\\mathrm{ext}} = \\frac{d\\vec{L}}{dt}',
    description: 'The time rate of change of total angular momentum about a fixed origin equals the net external torque about that same origin.',
    variables: [
      { symbol: '\\vec{\\tau}_{\\mathrm{ext}}', meaning: 'Net external torque about origin O', unit: 'N·m' },
      { symbol: '\\vec{L}', meaning: 'Total angular momentum about origin O', unit: 'kg·m²/s' }
    ],
    validity: ['Torque and angular momentum evaluated about the SAME fixed point in an inertial frame (or about the system COM)'],
    whenToUse: 'The fundamental equation of rotational dynamics connecting cause (torque) to effect (change in L).',
    examInsight: 'CRITICAL CONDITION: The origin O must be fixed in an inertial frame OR located at the centre of mass! Applying τ = dL/dt about an accelerating point that is not the COM requires fictitious pseudo-torques.',
    relatedIds: ['c6-trq-01', 'c6-trq-05', 'c6-trq-08'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-trq-08',
    name: 'Angular Impulse and Angular Momentum Conservation',
    module: 'Torque & Angular Momentum',
    moduleId: 5,
    category: 'Angular Momentum',
    type: 'conservation',
    latex: '\\Delta\\vec{L} = \\int_{t_i}^{t_f} \\vec{\\tau}_{\\mathrm{ext}}\\,dt, \\quad \\vec{\\tau}_{\\mathrm{ext}} = \\vec{0} \\implies \\vec{L} = \\text{constant}',
    description: 'Angular impulse equals the change in angular momentum. If net external torque vanishes, total angular momentum is conserved.',
    variables: [
      { symbol: '\\Delta\\vec{L}', meaning: 'Change in angular momentum vector', unit: 'kg·m²/s' },
      { symbol: '\\vec{\\tau}_{\\mathrm{ext}}', meaning: 'Net external torque vector', unit: 'N·m' }
    ],
    validity: ['Fixed inertial origin or COM', 'Zero net external torque over duration for conservation'],
    whenToUse: 'Collisions between moving particles and pivoted rods, ice-skater spins, diving, helicopter tail rotors.',
    examInsight: 'Linear momentum conservation requires F_ext = 0; angular momentum conservation requires τ_ext = 0. One can be conserved while the other is NOT!',
    relatedIds: ['c6-trq-07', 'c6-mot-06'],
    dimensions: '[L] = M L² T⁻¹',
    isHighYield: true
  },

  // ── MODULE 06: EQUILIBRIUM OF A RIGID BODY ─────────────────────────────────
  {
    id: 'c6-eq-01',
    name: 'Translational Equilibrium Condition',
    module: 'Equilibrium of a Rigid Body',
    moduleId: 6,
    category: 'Equilibrium',
    type: 'core',
    latex: '\\sum \\vec{F} = \\vec{0} \\iff \\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum F_z = 0',
    description: 'A rigid body is in translational equilibrium when the vector sum of all external forces acting on it is zero.',
    variables: [
      { symbol: '\\sum \\vec{F}', meaning: 'Vector sum of all external forces', unit: 'N' },
      { symbol: 'F_x, F_y, F_z', meaning: 'Cartesian components of external forces', unit: 'N' }
    ],
    validity: ['Inertial reference frame', 'Zero linear acceleration A_CM = 0'],
    whenToUse: 'First step in static equilibrium problems (beams, ladders, trusses, suspended signs).',
    examInsight: 'Translational equilibrium guarantees A_CM = 0, but DOES NOT prevent the body from rotating! A force couple satisfies sum(F) = 0 while spinning violently.',
    relatedIds: ['c6-eq-02', 'c6-eq-03'],
    dimensions: '[F] = M L T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-eq-02',
    name: 'Rotational Equilibrium Condition',
    module: 'Equilibrium of a Rigid Body',
    moduleId: 6,
    category: 'Equilibrium',
    type: 'core',
    latex: '\\sum \\vec{\\tau}_O = \\vec{0} \\iff \\sum \\tau_{O,x} = 0, \\quad \\sum \\tau_{O,y} = 0, \\quad \\sum \\tau_{O,z} = 0',
    description: 'A rigid body is in rotational equilibrium when the vector sum of all external torques about any chosen reference origin O is zero.',
    variables: [
      { symbol: '\\sum \\vec{\\tau}_O', meaning: 'Sum of all external torques about origin O', unit: 'N·m' }
    ],
    validity: ['Consistent reference origin O', 'Zero angular acceleration α = 0'],
    whenToUse: 'Second step in static equilibrium problems to eliminate unknown reaction forces.',
    examInsight: 'If sum(F) = 0, then if the torque sums to zero about ONE origin, it automatically sums to zero about EVERY origin in the universe!',
    relatedIds: ['c6-eq-01', 'c6-eq-03', 'c6-eq-05'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-eq-03',
    name: 'Complete Rigid-Body Static Equilibrium',
    module: 'Equilibrium of a Rigid Body',
    moduleId: 6,
    category: 'Equilibrium',
    type: 'theorem',
    latex: '\\sum \\vec{F} = \\vec{0} \\quad \\text{AND} \\quad \\sum \\vec{\\tau}_O = \\vec{0}',
    description: 'Complete mechanical equilibrium requires simultaneous vanishing of both net external force and net external torque.',
    variables: [
      { symbol: '\\sum \\vec{F}', meaning: 'Net external force', unit: 'N' },
      { symbol: '\\sum \\vec{\\tau}_O', meaning: 'Net external torque about origin O', unit: 'N·m' }
    ],
    validity: ['Rigid body (no deformation)', 'Stationary state: V_CM = 0 and ω = 0'],
    whenToUse: 'General static mechanics problems: leaning ladders, cranes, bridge supports, architectural trusses.',
    examInsight: 'In 2D coplanar mechanics, this provides exactly 3 independent scalar equations: sum(Fx) = 0, sum(Fy) = 0, and sum(τz) = 0. A problem with more than 3 unknowns is statically indeterminate.',
    relatedIds: ['c6-eq-01', 'c6-eq-02', 'c6-eq-04'],
    dimensions: '[F] = M L T⁻², [τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-eq-04',
    name: 'Principle of Moments (Seesaw / Lever Law)',
    module: 'Equilibrium of a Rigid Body',
    moduleId: 6,
    category: 'Equilibrium',
    type: 'equation',
    latex: '\\sum \\tau_{\\mathrm{clockwise}} = \\sum \\tau_{\\mathrm{counterclockwise}} \\implies F_1 d_1 = F_2 d_2',
    description: 'For rotational balance about a pivot, the sum of clockwise moments must exactly equal the sum of counterclockwise moments.',
    variables: [
      { symbol: 'F_1, F_2', meaning: 'Opposing perpendicular forces', unit: 'N' },
      { symbol: 'd_1, d_2', meaning: 'Perpendicular lever arms from the pivot', unit: 'm' }
    ],
    validity: ['Single pivot axis', 'All torque contributions accounted for'],
    whenToUse: 'Crowbars, beam balances, seesaws, wheelbarrows, and biological joint biomechanics.',
    examInsight: 'Clever choice of pivot: ALWAYS take moments about the point where the greatest number of unknown forces act (such as a hinge or support pin) to eliminate them from the torque equation!',
    relatedIds: ['c6-eq-02', 'c6-eq-06'],
    dimensions: '[F d] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-eq-05',
    name: 'Mechanical Force Couple',
    module: 'Equilibrium of a Rigid Body',
    moduleId: 6,
    category: 'Equilibrium',
    type: 'core',
    latex: '\\vec{F}_{\\mathrm{net}} = \\vec{F} + (-\\vec{F}) = \\vec{0}, \\quad \\tau_{\\mathrm{couple}} = F d',
    description: 'Two equal, opposite, and non-collinear parallel forces whose resultant force is zero but produces a pure torque independent of origin.',
    variables: [
      { symbol: 'F', meaning: 'Magnitude of each force in the couple', unit: 'N' },
      { symbol: 'd', meaning: 'Perpendicular separation between lines of action', unit: 'm' },
      { symbol: '\\tau_{\\mathrm{couple}}', meaning: 'Pure couple torque', unit: 'N·m' }
    ],
    validity: ['Equal and opposite parallel forces separated by distance d'],
    whenToUse: 'Turning a tap with two fingers, steering a car with two hands, winding a clock, magnetic dipole in uniform field.',
    examInsight: 'UNIQUE PROPERTY: The torque of a couple is the SAME about ANY origin in the plane! It causes pure rotation with zero centre-of-mass translational acceleration.',
    relatedIds: ['c6-eq-01', 'c6-eq-02'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-eq-06',
    name: 'Mechanical Advantage of a Lever',
    module: 'Equilibrium of a Rigid Body',
    moduleId: 6,
    category: 'Equilibrium',
    type: 'equation',
    latex: '\\mathrm{MA} = \\frac{F_{\\mathrm{load}}}{F_{\\mathrm{effort}}} = \\frac{d_{\\mathrm{effort}}}{d_{\\mathrm{load}}}',
    description: 'The factor by which a mechanism multiplies the input effort force at the expense of proportional displacement.',
    variables: [
      { symbol: '\\mathrm{MA}', meaning: 'Mechanical advantage', unit: 'dimensionless' },
      { symbol: 'F_{\\mathrm{load}}', meaning: 'Resistance force overcome', unit: 'N' },
      { symbol: 'F_{\\mathrm{effort}}', meaning: 'Input force applied', unit: 'N' },
      { symbol: 'd_{\\mathrm{effort}}, d_{\\mathrm{load}}', meaning: 'Lever arms of effort and load from pivot', unit: 'm' }
    ],
    validity: ['Frictionless pivot', 'Rigid light beam'],
    whenToUse: 'Levers of Class 1 (pliers), Class 2 (wheelbarrow), and Class 3 (tweezers, human forearm).',
    examInsight: 'If MA > 1, effort needed is smaller than the load, but the effort arm must move through a proportionally larger distance to conserve mechanical work.',
    relatedIds: ['c6-eq-04', 'c6-eq-05'],
    dimensions: 'dimensionless',
    isHighYield: false
  },
  {
    id: 'c6-eq-07',
    name: 'Static versus Dynamic Equilibrium',
    module: 'Equilibrium of a Rigid Body',
    moduleId: 6,
    category: 'Equilibrium',
    type: 'rule',
    latex: '\\text{Static: } \\vec{V}_{\\mathrm{CM}} = \\vec{0}, \\; \\vec{\\omega} = \\vec{0}; \\quad \\text{Dynamic: } \\vec{V}_{\\mathrm{CM}} = \\text{const}, \\; \\vec{\\omega} = \\text{const}',
    description: 'Equilibrium implies zero acceleration (A_CM = 0, α = 0). It does not require velocities to be zero.',
    variables: [
      { symbol: '\\vec{V}_{\\mathrm{CM}}', meaning: 'Velocity of centre of mass', unit: 'm/s' },
      { symbol: '\\vec{\\omega}', meaning: 'Angular velocity', unit: 'rad/s' }
    ],
    validity: ['Net force = 0 and net torque = 0'],
    whenToUse: 'Differentiating stationary objects from steady rotating or gliding structures.',
    examInsight: 'A ceiling fan rotating at a strictly constant angular speed with its center at rest is in complete dynamic mechanical equilibrium!',
    relatedIds: ['c6-eq-01', 'c6-eq-02'],
    dimensions: 'qualitative',
    isHighYield: false
  },
  {
    id: 'c6-eq-08',
    name: 'Uniform Beam Supported at Two Ends',
    module: 'Equilibrium of a Rigid Body',
    moduleId: 6,
    category: 'Equilibrium',
    type: 'equation',
    latex: 'N_A + N_B = W_{\\mathrm{beam}} + \\sum W_{\\mathrm{loads}}, \\quad N_B L = W_{\\mathrm{beam}}\\frac{L}{2} + \\sum W_i x_i',
    description: 'Vertical reaction force balances and moment equations for a horizontal beam of length L.',
    variables: [
      { symbol: 'N_A, N_B', meaning: 'Support normal reaction forces at ends A and B', unit: 'N' },
      { symbol: 'W_{\\mathrm{beam}}', meaning: 'Weight of the uniform beam acting at L/2', unit: 'N' },
      { symbol: 'W_i, x_i', meaning: 'Point load weight and its distance from support A', unit: 'N, m' }
    ],
    validity: ['Horizontal beam', 'Simply supported at both ends', 'Vertical loads'],
    whenToUse: 'Standard bridge support and beam load calculations.',
    examInsight: 'Always remember the weight of the beam itself! A uniform beam has its gravitational force W acting precisely at its centre of mass (x = L/2).',
    relatedIds: ['c6-eq-03', 'c6-eq-04'],
    dimensions: '[N] = M L T⁻²',
    isHighYield: true
  },

  // ── MODULE 07: MOMENT OF INERTIA ───────────────────────────────────────────
  {
    id: 'c6-moi-01',
    name: 'Moment of Inertia (Discrete and Continuous)',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'core',
    latex: 'I = \\sum_{i} m_i r_{\\perp i}^2 \\quad \\text{(Discrete)}, \\quad I = \\int r_{\\perp}^2\\,dm \\quad \\text{(Continuous)}',
    description: 'The rotational analogue of mass, measuring a rigid body’s resistance to angular acceleration about a specified rotation axis.',
    variables: [
      { symbol: 'I', meaning: 'Moment of inertia about the specified axis', unit: 'kg·m²' },
      { symbol: 'r_{\\perp}', meaning: 'Perpendicular distance of mass element from the rotation axis', unit: 'm' },
      { symbol: 'dm', meaning: 'Differential mass element', unit: 'kg' }
    ],
    validity: ['Rigid body', 'Specified axis of rotation', 'r_perp is perpendicular distance to axis'],
    whenToUse: 'Determining rotational inertia for any system of masses or geometric solid.',
    examInsight: 'Moment of inertia is NOT an intrinsic property of a body like mass! It depends intimately on the chosen axis of rotation and how mass is distributed relative to that axis.',
    relatedIds: ['c6-moi-02', 'c6-moi-03', 'c6-moi-04'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-02',
    name: 'Radius of Gyration Definition',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'equation',
    latex: 'I = M k_g^2 \\implies k_g = \\sqrt{\\frac{I}{M}}',
    description: 'The radial distance from the axis at which the entire mass could be concentrated without altering its moment of inertia.',
    variables: [
      { symbol: 'k_g', meaning: 'Radius of gyration about specified axis', unit: 'm' },
      { symbol: 'I', meaning: 'Moment of inertia about that axis', unit: 'kg·m²' },
      { symbol: 'M', meaning: 'Total mass of the body', unit: 'kg' }
    ],
    validity: ['Positive mass M > 0', 'Consistent rotation axis'],
    whenToUse: 'Comparing rotational inertia across different shapes or normalizing rolling mechanics.',
    examInsight: 'Notice that kg depends strictly on the shape and axis, never on total mass M. For a ring about center, kg = R; for a disc, kg = R/√2; for a solid sphere, kg = √(2/5) R.',
    relatedIds: ['c6-moi-01', 'c6-moi-05', 'c6-moi-07'],
    dimensions: '[k_g] = L',
    isHighYield: true
  },
  {
    id: 'c6-moi-03',
    name: 'Parallel-Axis Theorem (Steiner’s Theorem)',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'theorem',
    latex: 'I = I_{\\mathrm{CM}} + M d^2',
    description: 'The moment of inertia about any axis equals the moment of inertia about a parallel axis passing through the centre of mass plus Md².',
    variables: [
      { symbol: 'I', meaning: 'Moment of inertia about arbitrary parallel axis', unit: 'kg·m²' },
      { symbol: 'I_{\\mathrm{CM}}', meaning: 'Moment of inertia about parallel axis through centre of mass', unit: 'kg·m²' },
      { symbol: 'M', meaning: 'Total mass of the rigid body', unit: 'kg' },
      { symbol: 'd', meaning: 'Perpendicular distance between the two parallel axes', unit: 'm' }
    ],
    validity: ['Rigid body', 'Two axes must be strictly PARALLEL', 'One axis MUST pass through the CENTRE OF MASS'],
    whenToUse: 'Finding moment of inertia about tangents, rim edges, rod ends, and offset shafts.',
    examInsight: 'FATAL EXAM ERROR: You CANNOT use I2 = I1 + M d² between two arbitrary axes unless one of them passes through the COM! If neither is COM, first find I_CM = I1 - M d1², then I2 = I_CM + M d2².',
    relatedIds: ['c6-moi-01', 'c6-moi-04', 'c6-moi-05'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-04',
    name: 'Perpendicular-Axis Theorem',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'theorem',
    latex: 'I_z = I_x + I_y',
    description: 'For a flat 2D planar lamina, the moment of inertia about a normal axis equals the sum of moments about two mutually perpendicular in-plane axes.',
    variables: [
      { symbol: 'I_z', meaning: 'Moment of inertia about axis perpendicular to the plane', unit: 'kg·m²' },
      { symbol: 'I_x, I_y', meaning: 'Moments of inertia about two mutually perpendicular axes in the plane', unit: 'kg·m²' }
    ],
    validity: ['STRICTLY for 2D flat planar laminas (zero or negligible thickness)', 'All three axes intersect at a common concurrent origin'],
    whenToUse: 'Deducing diametrical moments of inertia of rings, discs, and plates from their central perpendicular values.',
    examInsight: 'NEVER apply the perpendicular axis theorem to 3D solid bodies (spheres, cylinders, cubes)! It is physically valid ONLY for 2D laminas. For a disc: Iz = 1/2 MR² => Ix + Iy = 2 I_dia => I_dia = 1/4 MR².',
    relatedIds: ['c6-moi-01', 'c6-moi-03', 'c6-moi-06'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-05',
    name: 'Thin Uniform Rod Moments of Inertia',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'equation',
    latex: 'I_{\\mathrm{centre}} = \\frac{1}{12} M L^2, \\quad I_{\\mathrm{end}} = \\frac{1}{3} M L^2',
    description: 'Moments of inertia of a slender uniform rod of length L and mass M about axes perpendicular to the rod.',
    variables: [
      { symbol: 'M', meaning: 'Total mass of the rod', unit: 'kg' },
      { symbol: 'L', meaning: 'Total length of the rod', unit: 'm' },
      { symbol: 'I_{\\mathrm{centre}}', meaning: 'Inertia about axis through centre (COM) perpendicular to rod', unit: 'kg·m²' },
      { symbol: 'I_{\\mathrm{end}}', meaning: 'Inertia about axis through one end perpendicular to rod', unit: 'kg·m²' }
    ],
    validity: ['Slender rod (radius << length)', 'Uniform mass distribution'],
    whenToUse: 'Physical pendulums, rotating linkages, batons, helicopter blades.',
    examInsight: 'Parallel axis check: I_end = I_CM + M(L/2)² = 1/12 ML² + 1/4 ML² = 4/12 ML² = 1/3 ML². The end axis has 4 TIMES the inertia of the center axis!',
    relatedIds: ['c6-moi-03', 'c6-moi-01'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-06',
    name: 'Thin Uniform Ring (Hoop) Moments of Inertia',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'equation',
    latex: 'I_{\\mathrm{central}} = M R^2, \\quad I_{\\mathrm{diameter}} = \\frac{1}{2} M R^2, \\quad I_{\\mathrm{tangent,\\perp}} = 2 M R^2, \\quad I_{\\mathrm{tangent,\\parallel}} = \\frac{3}{2} M R^2',
    description: 'Moments of inertia for a thin circular ring about central, diametrical, and tangent axes.',
    variables: [
      { symbol: 'M', meaning: 'Total mass of the ring', unit: 'kg' },
      { symbol: 'R', meaning: 'Radius of the ring', unit: 'm' }
    ],
    validity: ['Thin ring (cross-sectional thickness << R)', 'Uniform circular hoop'],
    whenToUse: 'Bicycle rims, flywheels with light spokes, hoops rolling down inclines.',
    examInsight: 'For central axis, EVERY particle of mass dm is at the exact same distance R from the axis: I = integral(R² dm) = R² integral(dm) = MR².',
    relatedIds: ['c6-moi-04', 'c6-moi-07'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-07',
    name: 'Uniform Circular Disc Moments of Inertia',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'equation',
    latex: 'I_{\\mathrm{central}} = \\frac{1}{2} M R^2, \\quad I_{\\mathrm{diameter}} = \\frac{1}{4} M R^2, \\quad I_{\\mathrm{tangent,\\perp}} = \\frac{3}{2} M R^2, \\quad I_{\\mathrm{tangent,\\parallel}} = \\frac{5}{4} M R^2',
    description: 'Moments of inertia for a flat uniform circular disc of mass M and radius R.',
    variables: [
      { symbol: 'M', meaning: 'Mass of the disc', unit: 'kg' },
      { symbol: 'R', meaning: 'Radius of the disc', unit: 'm' }
    ],
    validity: ['Thin uniform circular disc', 'Consistent axis specification'],
    whenToUse: 'Solid wheels, record players, disc brakes, rotating turntables.',
    examInsight: 'A solid disc has exactly HALF the moment of inertia of a ring of the same mass and radius (1/2 MR² vs MR²) because disc mass is distributed closer to the axis.',
    relatedIds: ['c6-moi-06', 'c6-moi-08'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-08',
    name: 'Uniform Cylinders (Solid and Thin-Walled Hollow)',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'equation',
    latex: 'I_{\\mathrm{solid\\,cyl}} = \\frac{1}{2} M R^2, \\quad I_{\\mathrm{hollow\\,cyl}} = M R^2, \\quad I_{\\mathrm{thick\\,annular}} = \\frac{1}{2} M (R_{\\mathrm{outer}}^2 + R_{\\mathrm{inner}}^2)',
    description: 'Moments of inertia of solid, hollow thin-walled, and thick annular cylinders about their longitudinal geometric symmetry axes.',
    variables: [
      { symbol: 'M', meaning: 'Total mass of the cylinder', unit: 'kg' },
      { symbol: 'R', meaning: 'Radius of cylinder', unit: 'm' },
      { symbol: 'R_{\\mathrm{outer}}, R_{\\mathrm{inner}}', meaning: 'Outer and inner radii of thick annular cylinder', unit: 'm' }
    ],
    validity: ['Rotation about central cylindrical longitudinal axis', 'Uniform density'],
    whenToUse: 'Rollers, pipes, driveshafts, and pulleys of finite axial length.',
    examInsight: 'Length L does NOT appear in the formula for rotation about the longitudinal axis! A cylinder of length 10 cm and length 10 m have the same I = 1/2 MR² for the same total mass M.',
    relatedIds: ['c6-moi-06', 'c6-moi-07'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-09',
    name: 'Uniform Solid Sphere Moments of Inertia',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'equation',
    latex: 'I_{\\mathrm{diameter}} = \\frac{2}{5} M R^2, \\quad I_{\\mathrm{tangent}} = \\frac{7}{5} M R^2',
    description: 'Moments of inertia of a solid uniform sphere about any diametrical axis and about a tangent.',
    variables: [
      { symbol: 'M', meaning: 'Mass of the solid sphere', unit: 'kg' },
      { symbol: 'R', meaning: 'Radius of the sphere', unit: 'm' }
    ],
    validity: ['Uniform solid spherical body', 'Any axis through centre is a diameter by spherical symmetry'],
    whenToUse: 'Billiard balls, planets, marbles rolling down ramps, ball bearings.',
    examInsight: 'Parallel-axis theorem: I_tangent = I_CM + M R² = 2/5 MR² + MR² = 7/5 MR². The factor 2/5 is one of the most tested constants in IISER physics.',
    relatedIds: ['c6-moi-10', 'c6-moi-03'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-10',
    name: 'Uniform Thin Spherical Shell Moments of Inertia',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'equation',
    latex: 'I_{\\mathrm{diameter}} = \\frac{2}{3} M R^2, \\quad I_{\\mathrm{tangent}} = \\frac{5}{3} M R^2',
    description: 'Moments of inertia of a hollow, thin-walled spherical shell about any diameter and about a tangent.',
    variables: [
      { symbol: 'M', meaning: 'Mass of the spherical shell', unit: 'kg' },
      { symbol: 'R', meaning: 'Radius of the spherical shell', unit: 'm' }
    ],
    validity: ['Thin shell (wall thickness << R)', 'Uniform spherical distribution'],
    whenToUse: 'Ping-pong balls, hollow metal globes, soap bubbles.',
    examInsight: 'Comparison: Hollow sphere (2/3 ≈ 0.667 MR²) has greater moment of inertia than solid sphere (2/5 = 0.400 MR²) of same mass and radius because all hollow mass is at distance R.',
    relatedIds: ['c6-moi-09', 'c6-moi-03'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },
  {
    id: 'c6-moi-11',
    name: 'Uniform Rectangular Plate (Lamina)',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'equation',
    latex: 'I_{\\mathrm{central,\\perp}} = \\frac{1}{12} M (a^2 + b^2), \\quad I_{x} = \\frac{1}{12} M b^2, \\quad I_{y} = \\frac{1}{12} M a^2',
    description: 'Moments of inertia of a uniform rectangular plate of sides a and b about central axes in-plane and perpendicular.',
    variables: [
      { symbol: 'M', meaning: 'Mass of rectangular plate', unit: 'kg' },
      { symbol: 'a, b', meaning: 'Side lengths of the plate', unit: 'm' }
    ],
    validity: ['Thin rectangular lamina in xy-plane', 'Axes pass through center of mass'],
    whenToUse: 'Solar panels, doors, rectangular trapdoors, book covers.',
    examInsight: 'Notice that I_z = I_x + I_y = 1/12 M b² + 1/12 M a² = 1/12 M (a² + b²), perfectly satisfying the perpendicular-axis theorem!',
    relatedIds: ['c6-moi-04', 'c6-moi-05'],
    dimensions: '[I] = M L²',
    isHighYield: false
  },
  {
    id: 'c6-moi-12',
    name: 'Additivity of Moment of Inertia',
    module: 'Moment of Inertia',
    moduleId: 7,
    category: 'Moment of Inertia',
    type: 'rule',
    latex: 'I_{\\mathrm{total}} = \\sum_{j} I_j',
    description: 'For any compound body composed of multiple attached parts, total moment of inertia about a common axis is the simple scalar sum of individual moments.',
    variables: [
      { symbol: 'I_{\\mathrm{total}}', meaning: 'Total moment of inertia about the chosen axis', unit: 'kg·m²' },
      { symbol: 'I_j', meaning: 'Moment of inertia of j-th component about that SAME axis', unit: 'kg·m²' }
    ],
    validity: ['All individual I_j MUST be computed about the EXACT SAME rotation axis'],
    whenToUse: 'Dumbbells (two spheres on a rod), spoked wheels, hammer pendulums, cut-out bodies (I_rem = I_orig - I_cut).',
    examInsight: 'Cut-out theorem for inertia: I_remaining = I_original - I_removed (provided all evaluated about the identical axis).',
    relatedIds: ['c6-moi-01', 'c6-com-10'],
    dimensions: '[I] = M L²',
    isHighYield: true
  },

  // ── MODULE 08: FIXED-AXIS ROTATIONAL KINEMATICS ────────────────────────────
  {
    id: 'c6-kin-01',
    name: 'First Rotational Kinematic Equation',
    module: 'Fixed-Axis Rotational Kinematics',
    moduleId: 8,
    category: 'Rotational Kinematics',
    type: 'core',
    latex: '\\omega = \\omega_0 + \\alpha t',
    description: 'Angular velocity as a linear function of time under constant angular acceleration.',
    variables: [
      { symbol: '\\omega', meaning: 'Final angular velocity at time t', unit: 'rad/s' },
      { symbol: '\\omega_0', meaning: 'Initial angular velocity at t = 0', unit: 'rad/s' },
      { symbol: '\\alpha', meaning: 'Constant angular acceleration', unit: 'rad/s²' },
      { symbol: 't', meaning: 'Elapsed time', unit: 's' }
    ],
    validity: ['Strictly CONSTANT angular acceleration α', 'Fixed axis of rotation'],
    whenToUse: 'Finding final spin rate of wheels or motors after an acceleration interval.',
    examInsight: 'Exact analogue of v = u + at. Ensure consistent signs: if wheel is slowing down, α has opposite sign to ω.',
    relatedIds: ['c6-kin-02', 'c6-kin-03'],
    dimensions: '[ω] = T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-kin-02',
    name: 'Second Rotational Kinematic Equation',
    module: 'Fixed-Axis Rotational Kinematics',
    moduleId: 8,
    category: 'Rotational Kinematics',
    type: 'core',
    latex: '\\Delta\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2',
    description: 'Angular displacement as a quadratic function of time under constant angular acceleration.',
    variables: [
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement in radians', unit: 'rad' },
      { symbol: '\\omega_0', meaning: 'Initial angular velocity', unit: 'rad/s' },
      { symbol: '\\alpha', meaning: 'Constant angular acceleration', unit: 'rad/s²' },
      { symbol: 't', meaning: 'Time duration', unit: 's' }
    ],
    validity: ['Constant angular acceleration α', 'Fixed axis of rotation'],
    whenToUse: 'Determining total angle turned or number of revolutions during acceleration.',
    examInsight: 'To find number of revolutions N turned, compute N = Δθ / (2π). If Δθ = 20π rad, the body made exactly 10 full turns.',
    relatedIds: ['c6-kin-01', 'c6-kin-03', 'c6-kin-04'],
    dimensions: 'dimensionless (rad)',
    isHighYield: true
  },
  {
    id: 'c6-kin-03',
    name: 'Third Rotational Kinematic Equation',
    module: 'Fixed-Axis Rotational Kinematics',
    moduleId: 8,
    category: 'Rotational Kinematics',
    type: 'core',
    latex: '\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta',
    description: 'Time-independent relation connecting angular velocities, angular acceleration, and angular displacement.',
    variables: [
      { symbol: '\\omega', meaning: 'Final angular velocity', unit: 'rad/s' },
      { symbol: '\\omega_0', meaning: 'Initial angular velocity', unit: 'rad/s' },
      { symbol: '\\alpha', meaning: 'Constant angular acceleration', unit: 'rad/s²' },
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement', unit: 'rad' }
    ],
    validity: ['Constant angular acceleration α', 'Fixed rotation axis'],
    whenToUse: 'When elapsed time t is neither given nor requested (e.g. stopping in N revolutions).',
    examInsight: 'Stopping in N revolutions: ω = 0, Δθ = 2π N => α = -ω0² / (4π N). Stopping distance in angle scales quadratically with initial angular speed!',
    relatedIds: ['c6-kin-01', 'c6-kin-02'],
    dimensions: '[ω²] = T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-kin-04',
    name: 'Fourth Rotational Kinematic Equation (Average Velocity)',
    module: 'Fixed-Axis Rotational Kinematics',
    moduleId: 8,
    category: 'Rotational Kinematics',
    type: 'equation',
    latex: '\\Delta\\theta = \\left(\\frac{\\omega_0 + \\omega}{2}\\right) t = \\omega_{\\mathrm{avg}} t',
    description: 'Angular displacement equals average angular velocity multiplied by elapsed time.',
    variables: [
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement', unit: 'rad' },
      { symbol: '\\omega_0, \\omega', meaning: 'Initial and final angular velocities', unit: 'rad/s' },
      { symbol: 't', meaning: 'Elapsed time', unit: 's' }
    ],
    validity: ['Constant angular acceleration α (linear velocity profile)', 'Fixed axis'],
    whenToUse: 'Quick calculation when angular acceleration α is unknown.',
    examInsight: 'Because acceleration is constant, the graph of ω against t is a straight line, and the average value is simply the arithmetic mean of initial and final velocities.',
    relatedIds: ['c6-kin-01', 'c6-kin-02'],
    dimensions: 'dimensionless (rad)',
    isHighYield: false
  },
  {
    id: 'c6-kin-05',
    name: 'Fifth Rotational Kinematic Equation',
    module: 'Fixed-Axis Rotational Kinematics',
    moduleId: 8,
    category: 'Rotational Kinematics',
    type: 'equation',
    latex: '\\Delta\\theta = \\omega t - \\frac{1}{2}\\alpha t^2',
    description: 'Angular displacement expressed in terms of final angular velocity and acceleration.',
    variables: [
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement', unit: 'rad' },
      { symbol: '\\omega', meaning: 'Final angular velocity', unit: 'rad/s' },
      { symbol: '\\alpha', meaning: 'Constant angular acceleration', unit: 'rad/s²' },
      { symbol: 't', meaning: 'Elapsed time', unit: 's' }
    ],
    validity: ['Constant angular acceleration α'],
    whenToUse: 'Braking problems where final angular velocity is known (e.g. coming to rest: ω = 0 => Δθ = -1/2 α t²).',
    examInsight: 'Equivalent to s = v t - 1/2 a t² in linear kinematics.',
    relatedIds: ['c6-kin-02', 'c6-kin-03'],
    dimensions: 'dimensionless (rad)',
    isHighYield: false
  },
  {
    id: 'c6-kin-06',
    name: 'Rotation Starting from Rest Special Cases',
    module: 'Fixed-Axis Rotational Kinematics',
    moduleId: 8,
    category: 'Rotational Kinematics',
    type: 'equation',
    latex: '\\omega_0 = 0 \\implies \\omega = \\alpha t, \\quad \\Delta\\theta = \\frac{1}{2}\\alpha t^2, \\quad \\omega^2 = 2\\alpha\\Delta\\theta',
    description: 'Simplified kinematic relations for a body accelerating from stationary rest.',
    variables: [
      { symbol: '\\omega', meaning: 'Final angular velocity', unit: 'rad/s' },
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement from rest', unit: 'rad' },
      { symbol: '\\alpha', meaning: 'Angular acceleration', unit: 'rad/s²' }
    ],
    validity: ['Initial angular speed ω0 = 0', 'Constant α'],
    whenToUse: 'Motors switching on, turntables spinning up from rest.',
    examInsight: 'Ratio of angles turned in successive equal time intervals t: Δθ1 : Δθ2 : Δθ3 = 1 : 3 : 5 (Galileo’s odd-number rule holds for rotation too!).',
    relatedIds: ['c6-kin-01', 'c6-kin-02', 'c6-kin-03'],
    dimensions: 'dimensionless / T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-kin-07',
    name: 'Number of Revolutions from Angular Displacement',
    module: 'Fixed-Axis Rotational Kinematics',
    moduleId: 8,
    category: 'Rotational Kinematics',
    type: 'equation',
    latex: 'N = \\frac{\\Delta\\theta}{2\\pi} = \\frac{\\omega_0 t + \\frac{1}{2}\\alpha t^2}{2\\pi}',
    description: 'Total number of full revolutions executed during an angular displacement.',
    variables: [
      { symbol: 'N', meaning: 'Number of complete revolutions', unit: 'revolutions' },
      { symbol: '\\Delta\\theta', meaning: 'Total angular displacement in radians', unit: 'rad' }
    ],
    validity: ['Continuous fixed-axis rotation', 'Δθ in radians'],
    whenToUse: 'IISER questions asking how many turns a wheel makes before stopping.',
    examInsight: 'Always divide radians by 2π! A common mistake is dividing by 360 (degrees). 1 revolution = 2π radians = 360°.',
    relatedIds: ['c6-kin-02', 'c6-ang-07'],
    dimensions: 'dimensionless',
    isHighYield: true
  },
  {
    id: 'c6-kin-08',
    name: 'Calculus and Graphical Interpretations for Rotation',
    module: 'Fixed-Axis Rotational Kinematics',
    moduleId: 8,
    category: 'Rotational Kinematics',
    type: 'rule',
    latex: '\\Delta\\theta = \\int_{t_i}^{t_f} \\omega(t)\\,dt, \\quad \\Delta\\omega = \\int_{t_i}^{t_f} \\alpha(t)\\,dt, \\quad \\omega\\,d\\omega = \\alpha\\,d\\theta',
    description: 'Integral calculus formulations and corresponding graphical interpretations for non-constant angular acceleration.',
    variables: [
      { symbol: '\\omega(t)', meaning: 'Time-dependent angular velocity', unit: 'rad/s' },
      { symbol: '\\alpha(t)', meaning: 'Time-dependent angular acceleration', unit: 'rad/s²' }
    ],
    validity: ['Variable or constant angular acceleration', 'Fixed rotation axis'],
    whenToUse: 'When α(t) or α(θ) is non-constant, or when analyzing rotational graphs.',
    examInsight: 'On an ω-t graph: Slope gives instantaneous angular acceleration α; Signed area under curve gives angular displacement Δθ.',
    relatedIds: ['c6-kin-01', 'c6-kin-03'],
    dimensions: '[Δθ] = 1, [Δω] = T⁻¹',
    isHighYield: false
  },

  // ── MODULE 09: FIXED-AXIS ROTATIONAL DYNAMICS ──────────────────────────────
  {
    id: 'c6-dyn-01',
    name: "Newton's Second Law for Fixed-Axis Rotation",
    module: 'Fixed-Axis Rotational Dynamics',
    moduleId: 9,
    category: 'Rotational Dynamics',
    type: 'core',
    latex: '\\tau_{\\mathrm{net},z} = I_z \\alpha \\implies \\alpha = \\frac{\\tau_{\\mathrm{net},z}}{I_z}',
    description: 'The net external axial torque about a fixed axis produces an angular acceleration inversely proportional to the moment of inertia.',
    variables: [
      { symbol: '\\tau_{\\mathrm{net},z}', meaning: 'Net external torque component along rotation axis', unit: 'N·m' },
      { symbol: 'I_z', meaning: 'Moment of inertia about the fixed rotation axis', unit: 'kg·m²' },
      { symbol: '\\alpha', meaning: 'Angular acceleration about the axis', unit: 'rad/s²' }
    ],
    validity: ['Rigid body with constant I_z', 'Stationary fixed rotation axis (or axis passing through COM)'],
    whenToUse: 'Primary dynamical equation to solve for angular acceleration from applied torques.',
    examInsight: 'Never write vec(τ) = I vec(α) as a universal vector law! In general 3D mechanics, I is a 3x3 inertia tensor. τ_z = I_z α is strictly valid for fixed-axis or principal-axis rotation.',
    relatedIds: ['c6-dyn-02', 'c6-dyn-03', 'c6-moi-01'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-dyn-02',
    name: 'Angular Velocity under Constant Axial Torque',
    module: 'Fixed-Axis Rotational Dynamics',
    moduleId: 9,
    category: 'Rotational Dynamics',
    type: 'equation',
    latex: '\\omega(t) = \\omega_0 + \\left(\\frac{\\tau_{\\mathrm{net},z}}{I_z}\\right) t',
    description: 'Spin rate as a function of time under steady applied torque.',
    variables: [
      { symbol: '\\omega(t)', meaning: 'Angular velocity at time t', unit: 'rad/s' },
      { symbol: '\\omega_0', meaning: 'Initial angular velocity', unit: 'rad/s' },
      { symbol: '\\tau_{\\mathrm{net},z}', meaning: 'Constant net torque', unit: 'N·m' },
      { symbol: 'I_z', meaning: 'Moment of inertia', unit: 'kg·m²' }
    ],
    validity: ['Constant axial torque', 'Constant moment of inertia I_z > 0'],
    whenToUse: 'Flywheels spun by falling masses, motor-driven drums, braking rotors.',
    examInsight: 'A massive flywheel (large I) requires prolonged torque application to reach target speed, but resists fluctuations effectively.',
    relatedIds: ['c6-dyn-01', 'c6-kin-01'],
    dimensions: '[ω] = T⁻¹',
    isHighYield: false
  },
  {
    id: 'c6-dyn-03',
    name: 'Rotational Kinetic Energy',
    module: 'Fixed-Axis Rotational Dynamics',
    moduleId: 9,
    category: 'Rotational Dynamics',
    type: 'core',
    latex: 'K_{\\mathrm{rot}} = \\frac{1}{2} I_z \\omega^2 = \\frac{L_z^2}{2 I_z}',
    description: 'The kinetic energy of a rigid body rotating about a stationary fixed axis.',
    variables: [
      { symbol: 'K_{\\mathrm{rot}}', meaning: 'Rotational kinetic energy', unit: 'J' },
      { symbol: 'I_z', meaning: 'Moment of inertia about rotation axis', unit: 'kg·m²' },
      { symbol: '\\omega', meaning: 'Angular speed', unit: 'rad/s' },
      { symbol: 'L_z', meaning: 'Axial angular momentum = I_z ω', unit: 'kg·m²/s' }
    ],
    validity: ['Rigid body rotating about a stationary fixed axis', 'I_z > 0'],
    whenToUse: 'Energy conservation in rotating mechanisms, flywheels, energy storage.',
    examInsight: 'Exact analogue of translational K = 1/2 m v² = p² / (2m). Notice that K_rot is strictly non-negative (K_rot ≥ 0) regardless of the sign of ω.',
    relatedIds: ['c6-dyn-04', 'c6-dyn-06', 'c6-moi-01'],
    dimensions: '[K] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-dyn-04',
    name: 'Work Done by Torque',
    module: 'Fixed-Axis Rotational Dynamics',
    moduleId: 9,
    category: 'Rotational Dynamics',
    type: 'equation',
    latex: 'dW = \\tau_z\\,d\\theta \\implies W = \\int_{\\theta_i}^{\\theta_f} \\tau_z(\\theta)\\,d\\theta = \\tau_z \\Delta\\theta \\quad \\text{(for constant } \\tau_z\\text{)}',
    description: 'Work done by an axial torque over an angular displacement equals torque multiplied by angle turned.',
    variables: [
      { symbol: 'W', meaning: 'Work performed by torque', unit: 'J' },
      { symbol: '\\tau_z', meaning: 'Axial torque', unit: 'N·m' },
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement in radians', unit: 'rad' }
    ],
    validity: ['Rotation about fixed axis', 'Torque and angular displacement about same axis'],
    whenToUse: 'Calculating work done by motors, braking pads, or torsional springs (W = -1/2 κ θ²).',
    examInsight: 'Work has unit Joules because 1 N·m × 1 rad = 1 J (radian is dimensionless). If torque opposes rotation (braking), work done is negative.',
    relatedIds: ['c6-dyn-03', 'c6-dyn-05'],
    dimensions: '[W] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-dyn-05',
    name: 'Rotational Work–Energy Theorem',
    module: 'Fixed-Axis Rotational Dynamics',
    moduleId: 9,
    category: 'Rotational Dynamics',
    type: 'theorem',
    latex: 'W_{\\mathrm{net}} = \\Delta K_{\\mathrm{rot}} = \\frac{1}{2} I_z (\\omega_f^2 - \\omega_i^2)',
    description: 'The net work done by all external torques on a fixed-axis rigid body equals the change in its rotational kinetic energy.',
    variables: [
      { symbol: 'W_{\\mathrm{net}}', meaning: 'Total work done by all acting torques', unit: 'J' },
      { symbol: '\\omega_i, \\omega_f', meaning: 'Initial and final angular velocities', unit: 'rad/s' },
      { symbol: 'I_z', meaning: 'Moment of inertia about fixed axis', unit: 'kg·m²' }
    ],
    validity: ['Rigid body', 'Fixed axis of rotation', 'Constant moment of inertia'],
    whenToUse: 'Direct speed calculation without evaluating angular acceleration or time.',
    examInsight: 'Analogue of W_net = ΔK_trans. If friction torque τ_f brings a wheel spinning at ω0 to rest, W_friction = -τ_f Δθ = -1/2 I ω0².',
    relatedIds: ['c6-dyn-03', 'c6-dyn-04'],
    dimensions: '[W] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-dyn-06',
    name: 'Rotational Power',
    module: 'Fixed-Axis Rotational Dynamics',
    moduleId: 9,
    category: 'Rotational Dynamics',
    type: 'equation',
    latex: 'P = \\frac{dW}{dt} = \\tau_z \\omega',
    description: 'Instantaneous rate of work done by an axial torque rotating at angular velocity ω.',
    variables: [
      { symbol: 'P', meaning: 'Instantaneous rotational power', unit: 'W (Watts) = J/s' },
      { symbol: '\\tau_z', meaning: 'Applied axial torque', unit: 'N·m' },
      { symbol: '\\omega', meaning: 'Instantaneous angular velocity', unit: 'rad/s' }
    ],
    validity: ['Torque and angular velocity about the same axis'],
    whenToUse: 'Engine horsepower ratings, turbine power output, electric drill motors.',
    examInsight: 'Exact analogue of translational P = F · v. For motor specs given in RPM: P = τ (2π N / 60). At fixed engine power P, lower gears produce higher torque at lower RPM!',
    relatedIds: ['c6-dyn-04', 'c6-dyn-03'],
    dimensions: '[P] = M L² T⁻³',
    isHighYield: true
  },
  {
    id: 'c6-dyn-07',
    name: 'Combined Planar Rolling Kinetic Energy',
    module: 'Fixed-Axis Rotational Dynamics',
    moduleId: 9,
    category: 'Rotational Dynamics',
    type: 'equation',
    latex: 'K_{\\mathrm{total}} = \\frac{1}{2} M V_{\\mathrm{CM}}^2 + \\frac{1}{2} I_{\\mathrm{CM}} \\omega^2 = \\frac{1}{2} M V_{\\mathrm{CM}}^2 \\left(1 + \\frac{k_g^2}{R^2}\\right)',
    description: 'The total kinetic energy of a rolling body is the sum of translational kinetic energy of the centre of mass and rotational kinetic energy about the centre of mass.',
    variables: [
      { symbol: 'K_{\\mathrm{total}}', meaning: 'Total mechanical kinetic energy', unit: 'J' },
      { symbol: 'M', meaning: 'Total mass', unit: 'kg' },
      { symbol: 'V_{\\mathrm{CM}}', meaning: 'Velocity of centre of mass', unit: 'm/s' },
      { symbol: 'I_{\\mathrm{CM}}', meaning: 'Moment of inertia about axis through COM', unit: 'kg·m²' },
      { symbol: 'k_g', meaning: 'Radius of gyration about COM axis', unit: 'm' }
    ],
    validity: ['Planar rolling motion', 'For pure rolling without slipping: V_CM = R ω'],
    whenToUse: 'Bodies rolling down ramps: speed at bottom v = √(2gh / (1 + kg²/R²)).',
    examInsight: 'Race down the incline! The body with the SMALLEST kg²/R² reaches the bottom first: Solid sphere (2/5 = 0.40) > Disc (1/2 = 0.50) > Hollow sphere (2/3 ≈ 0.67) > Ring (1.0). The solid sphere always wins!',
    relatedIds: ['c6-dyn-03', 'c6-moi-02'],
    dimensions: '[K] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-dyn-08',
    name: 'Tangential Force and Axial Torque Relation',
    module: 'Fixed-Axis Rotational Dynamics',
    moduleId: 9,
    category: 'Rotational Dynamics',
    type: 'equation',
    latex: '\\tau_z = r_{\\perp} F_t, \\quad a_t = r_{\\perp} \\alpha \\implies F_t = m a_t',
    description: 'Connection between the tangential force component at distance r and the resulting axial torque.',
    variables: [
      { symbol: 'F_t', meaning: 'Tangential component of force', unit: 'N' },
      { symbol: 'r_{\\perp}', meaning: 'Perpendicular lever arm radius', unit: 'm' },
      { symbol: 'a_t', meaning: 'Tangential linear acceleration', unit: 'm/s²' }
    ],
    validity: ['Rigid body', 'Fixed axis of rotation'],
    whenToUse: 'Belt drives, rim friction, tension pulling unwinding ropes from spools.',
    examInsight: 'Radial forces (pointing toward or away from the axis) produce zero torque (lever arm = 0). Only tangential forces contribute to axial torque.',
    relatedIds: ['c6-dyn-01', 'c6-trq-02'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: false
  },

  // ── MODULE 10: ANGULAR MOMENTUM IN FIXED-AXIS ROTATION ─────────────────────
  {
    id: 'c6-lrot-01',
    name: 'Axial Angular Momentum of a Rigid Body',
    module: 'Angular Momentum in Fixed-Axis Rotation',
    moduleId: 10,
    category: 'Fixed-Axis Angular Momentum',
    type: 'core',
    latex: 'L_z = I_z \\omega',
    description: 'The component of angular momentum along a fixed rotation axis equals the moment of inertia about that axis multiplied by the signed angular velocity.',
    variables: [
      { symbol: 'L_z', meaning: 'Axial component of angular momentum', unit: 'kg·m²/s' },
      { symbol: 'I_z', meaning: 'Moment of inertia about the fixed axis', unit: 'kg·m²' },
      { symbol: '\\omega', meaning: 'Signed angular velocity about the axis', unit: 'rad/s' }
    ],
    validity: ['Rotation about a stationary fixed z-axis', 'L_z is the projection along the axis'],
    whenToUse: 'Calculating angular momentum of spinning flywheels, gyroscopes, and figure skaters.',
    examInsight: 'CRITICAL DISTINCTION: L_z = I_z ω does NOT mean the entire vector L is parallel to ω! Unless the axis is a principal axis of symmetry, the total vector L wobbles around the axis, creating dynamic bearing reactions.',
    relatedIds: ['c6-lrot-02', 'c6-lrot-04', 'c6-trq-05'],
    dimensions: '[L] = M L² T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-lrot-02',
    name: 'Axial Torque and Rate of Change of Angular Momentum',
    module: 'Angular Momentum in Fixed-Axis Rotation',
    moduleId: 10,
    category: 'Fixed-Axis Angular Momentum',
    type: 'core',
    latex: '\\tau_{\\mathrm{ext},z} = \\frac{dL_z}{dt} = \\frac{d}{dt}(I_z \\omega)',
    description: 'Net external axial torque equals the time rate of change of axial angular momentum.',
    variables: [
      { symbol: '\\tau_{\\mathrm{ext},z}', meaning: 'Net external torque along rotation axis', unit: 'N·m' },
      { symbol: 'L_z', meaning: 'Axial angular momentum', unit: 'kg·m²/s' }
    ],
    validity: ['Fixed axis in an inertial reference frame'],
    whenToUse: 'Problems where either ω or I_z varies with time (e.g. skater folding arms or dust settling on spinning disc).',
    examInsight: 'If I_z is constant, d(I_z ω)/dt = I_z (dω/dt) = I_z α. But if I_z changes with time, τ_ext = I_z α + ω (dI_z/dt)!',
    relatedIds: ['c6-lrot-01', 'c6-lrot-03', 'c6-dyn-01'],
    dimensions: '[τ] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-lrot-03',
    name: 'Axial Angular Impulse',
    module: 'Angular Momentum in Fixed-Axis Rotation',
    moduleId: 10,
    category: 'Fixed-Axis Angular Momentum',
    type: 'equation',
    latex: '\\Delta L_z = \\int_{t_i}^{t_f} \\tau_{\\mathrm{ext},z}\\,dt = \\tau_{\\mathrm{ext},z} \\Delta t \\quad \\text{(for constant torque)}',
    description: 'The time integral of axial torque produces an identical change in axial angular momentum.',
    variables: [
      { symbol: '\\Delta L_z', meaning: 'Change in axial angular momentum', unit: 'kg·m²/s' },
      { symbol: '\\tau_{\\mathrm{ext},z}', meaning: 'External axial torque', unit: 'N·m' },
      { symbol: '\\Delta t', meaning: 'Duration of torque application', unit: 's' }
    ],
    validity: ['Constant or variable torque about fixed axis'],
    whenToUse: 'Braking time calculations, hammer strikes on spinning turntables, impulsive torque impacts.',
    examInsight: 'Exact analogue of linear impulse J = F Δt = Δp. A constant torque of 6 N·m acting for 2 s changes angular momentum by exactly 12 kg·m²/s.',
    relatedIds: ['c6-lrot-02', 'c6-mot-08'],
    dimensions: '[L] = M L² T⁻¹',
    isHighYield: false
  },
  {
    id: 'c6-lrot-04',
    name: 'Conservation of Axial Angular Momentum',
    module: 'Angular Momentum in Fixed-Axis Rotation',
    moduleId: 10,
    category: 'Fixed-Axis Angular Momentum',
    type: 'conservation',
    latex: '\\tau_{\\mathrm{ext},z} = 0 \\implies L_z = \\text{constant}',
    description: 'In the absence of external axial torque, the total axial angular momentum of a rotating system is strictly conserved.',
    variables: [
      { symbol: 'L_z', meaning: 'Total axial angular momentum', unit: 'kg·m²/s' }
    ],
    validity: ['Net external torque about the rotation axis is zero', 'Fixed rotation axis'],
    whenToUse: 'Spinning figure skaters, diving acrobatics, collapsing rotating stars (neutron stars/pulsars).',
    examInsight: 'Angular momentum can be conserved along ONE axis even if external forces exist, provided those external forces exert ZERO torque about that specific axis!',
    relatedIds: ['c6-lrot-01', 'c6-lrot-05', 'c6-trq-08'],
    dimensions: '[L] = M L² T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-lrot-05',
    name: 'Conservation with Variable Moment of Inertia',
    module: 'Angular Momentum in Fixed-Axis Rotation',
    moduleId: 10,
    category: 'Fixed-Axis Angular Momentum',
    type: 'conservation',
    latex: 'I_1 \\omega_1 = I_2 \\omega_2 \\implies \\frac{\\omega_2}{\\omega_1} = \\frac{I_1}{I_2}',
    description: 'When external torque is zero, decreasing moment of inertia forces a proportional increase in angular speed.',
    variables: [
      { symbol: 'I_1, I_2', meaning: 'Initial and final moments of inertia', unit: 'kg·m²' },
      { symbol: '\\omega_1, \\omega_2', meaning: 'Initial and final angular speeds', unit: 'rad/s' }
    ],
    validity: ['Zero external axial torque', 'I1, I2 > 0'],
    whenToUse: 'Ice skater pulling arms inward, child walking toward center of a merry-go-round, supernova core collapse.',
    examInsight: 'Classic pulsar physics: A collapsing star whose radius shrinks by a factor of 10⁴ has its inertia decrease by 10⁸, so its rotation speed increases by 10⁸, spinning hundreds of times per second!',
    relatedIds: ['c6-lrot-04', 'c6-lrot-06'],
    dimensions: '[I ω] = M L² T⁻¹',
    isHighYield: true
  },
  {
    id: 'c6-lrot-06',
    name: 'Rotational Kinetic Energy in Terms of Angular Momentum',
    module: 'Angular Momentum in Fixed-Axis Rotation',
    moduleId: 10,
    category: 'Fixed-Axis Angular Momentum',
    type: 'equation',
    latex: 'K_{\\mathrm{rot}} = \\frac{L_z^2}{2 I_z} \\implies \\frac{K_2}{K_1} = \\frac{I_1}{I_2} \\quad \\text{(for constant } L_z\\text{)}',
    description: 'Expressing rotational kinetic energy in terms of conserved angular momentum and moment of inertia.',
    variables: [
      { symbol: 'K_{\\mathrm{rot}}', meaning: 'Rotational kinetic energy', unit: 'J' },
      { symbol: 'L_z', meaning: 'Conserved axial angular momentum', unit: 'kg·m²/s' },
      { symbol: 'I_z', meaning: 'Moment of inertia', unit: 'kg·m²' }
    ],
    validity: ['Fixed-axis rotation', 'Conserved angular momentum L_z = constant'],
    whenToUse: 'Energy tracking during configuration changes with no external torque.',
    examInsight: 'PARADOX ALERT: If L is conserved and I decreases, K_rot INCREASES (K ∝ 1/I)! Where does the extra kinetic energy come from? From the internal muscular work done pulling the arms inward against centrifugal force!',
    relatedIds: ['c6-lrot-05', 'c6-dyn-03', 'c6-lrot-07'],
    dimensions: '[K] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-lrot-07',
    name: 'Internal Work in Changing Rotational Inertia',
    module: 'Angular Momentum in Fixed-Axis Rotation',
    moduleId: 10,
    category: 'Fixed-Axis Angular Momentum',
    type: 'equation',
    latex: 'W_{\\mathrm{internal}} = \\Delta K_{\\mathrm{rot}} = \\frac{L_z^2}{2}\\left(\\frac{1}{I_2} - \\frac{1}{I_1}\\right)',
    description: 'The work done by internal forces when pulling masses inward against centrifugal tendencies during spin.',
    variables: [
      { symbol: 'W_{\\mathrm{internal}}', meaning: 'Work performed by internal forces/muscles', unit: 'J' },
      { symbol: 'L_z', meaning: 'Conserved axial angular momentum', unit: 'kg·m²/s' },
      { symbol: 'I_1, I_2', meaning: 'Initial and final moments of inertia (I2 < I1)', unit: 'kg·m²' }
    ],
    validity: ['Zero external torque', 'Decreasing inertia I_2 < I_1 produces positive work'],
    whenToUse: 'Explaining why angular momentum conservation does NOT conserve mechanical kinetic energy.',
    examInsight: 'Never confuse conservation of angular momentum with conservation of mechanical energy! They are completely independent principles.',
    relatedIds: ['c6-lrot-06', 'c6-lrot-08'],
    dimensions: '[W] = M L² T⁻²',
    isHighYield: true
  },
  {
    id: 'c6-lrot-08',
    name: 'Angular Momentum vs Energy Conservation Comparison',
    module: 'Angular Momentum in Fixed-Axis Rotation',
    moduleId: 10,
    category: 'Fixed-Axis Angular Momentum',
    type: 'rule',
    latex: '\\tau_{\\mathrm{ext},z} = 0 \\centernot\\implies \\Delta K_{\\mathrm{rot}} = 0; \\quad W_{\\mathrm{nc}} = 0 \\centernot\\implies \\vec{L} = \\text{const}',
    description: 'Angular momentum conservation requires zero external torque; mechanical energy conservation requires zero non-conservative work. Neither implies the other.',
    variables: [
      { symbol: '\\tau_{\\mathrm{ext},z}', meaning: 'External torque', unit: 'N·m' },
      { symbol: 'K_{\\mathrm{rot}}', meaning: 'Rotational kinetic energy', unit: 'J' },
      { symbol: 'W_{\\mathrm{nc}}', meaning: 'Non-conservative work', unit: 'J' }
    ],
    validity: ['Fundamental physical principles'],
    whenToUse: 'Conceptual questions testing the independence of conservation laws.',
    examInsight: 'In an inelastic collision of a lump of clay sticking to a pivoted stationary rod, angular momentum about the pivot IS conserved (τ_ext = 0), but kinetic energy IS NOT conserved (converted to heat).',
    relatedIds: ['c6-lrot-04', 'c6-lrot-06', 'c6-trq-08'],
    dimensions: 'conceptual',
    isHighYield: true
  }
];

// ── REFERENCE TABLES ──────────────────────────────────────────────────────────

export const MOMENT_OF_INERTIA_TABLE: MomentOfInertiaItem[] = [
  {
    id: 'moi-rod-center',
    body: 'Thin Uniform Rod',
    massNotation: 'M',
    dimensions: 'Length L',
    axis: 'Through centre (COM), perpendicular to rod length',
    latex: 'I = \\frac{1}{12} M L^2',
    radiusOfGyration: 'k_g = \\frac{L}{\\sqrt{12}}',
    conditions: 'Slender rod (thickness << L), uniform density'
  },
  {
    id: 'moi-rod-end',
    body: 'Thin Uniform Rod',
    massNotation: 'M',
    dimensions: 'Length L',
    axis: 'Through one end, perpendicular to rod length',
    latex: 'I = \\frac{1}{3} M L^2',
    radiusOfGyration: 'k_g = \\frac{L}{\\sqrt{3}}',
    conditions: 'Slender rod, derived via parallel-axis: 1/12 + 1/4 = 1/3'
  },
  {
    id: 'moi-ring-central',
    body: 'Thin Circular Ring (Hoop)',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Through centre, perpendicular to the plane of the ring',
    latex: 'I = M R^2',
    radiusOfGyration: 'k_g = R',
    conditions: 'All mass elements equidistant (r = R) from axis'
  },
  {
    id: 'moi-ring-diameter',
    body: 'Thin Circular Ring (Hoop)',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Along any diameter in the plane of the ring',
    latex: 'I = \\frac{1}{2} M R^2',
    radiusOfGyration: 'k_g = \\frac{R}{\\sqrt{2}}',
    conditions: 'Derived via perpendicular-axis theorem: Ix + Iy = Iz = MR²'
  },
  {
    id: 'moi-ring-tangent-perp',
    body: 'Thin Circular Ring (Hoop)',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Tangent to rim, perpendicular to the plane of the ring',
    latex: 'I = 2 M R^2',
    radiusOfGyration: 'k_g = \\sqrt{2} R',
    conditions: 'Parallel-axis from central axis: MR² + MR² = 2MR²'
  },
  {
    id: 'moi-ring-tangent-inplane',
    body: 'Thin Circular Ring (Hoop)',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Tangent to rim, in the plane of the ring',
    latex: 'I = \\frac{3}{2} M R^2',
    radiusOfGyration: 'k_g = \\sqrt{\\frac{3}{2}} R',
    conditions: 'Parallel-axis from diameter: 1/2 MR² + MR² = 3/2 MR²'
  },
  {
    id: 'moi-disc-central',
    body: 'Uniform Circular Disc',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Through centre (COM), perpendicular to the disc plane',
    latex: 'I = \\frac{1}{2} M R^2',
    radiusOfGyration: 'k_g = \\frac{R}{\\sqrt{2}}',
    conditions: 'Uniform surface mass density σ, flat circular plate'
  },
  {
    id: 'moi-disc-diameter',
    body: 'Uniform Circular Disc',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Along any diameter in the plane of the disc',
    latex: 'I = \\frac{1}{4} M R^2',
    radiusOfGyration: 'k_g = \\frac{R}{2}',
    conditions: 'Perpendicular-axis: 2 I_dia = I_central = 1/2 MR²'
  },
  {
    id: 'moi-disc-tangent-perp',
    body: 'Uniform Circular Disc',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Tangent to rim, perpendicular to the disc plane',
    latex: 'I = \\frac{3}{2} M R^2',
    radiusOfGyration: 'k_g = \\sqrt{\\frac{3}{2}} R',
    conditions: 'Parallel-axis from central: 1/2 MR² + MR² = 3/2 MR²'
  },
  {
    id: 'moi-disc-tangent-inplane',
    body: 'Uniform Circular Disc',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Tangent to rim, in the plane of the disc',
    latex: 'I = \\frac{5}{4} M R^2',
    radiusOfGyration: 'k_g = \\frac{\\sqrt{5}}{2} R',
    conditions: 'Parallel-axis from diameter: 1/4 MR² + MR² = 5/4 MR²'
  },
  {
    id: 'moi-solid-cylinder-long',
    body: 'Uniform Solid Cylinder',
    massNotation: 'M',
    dimensions: 'Radius R, Length L',
    axis: 'Central longitudinal cylindrical symmetry axis',
    latex: 'I = \\frac{1}{2} M R^2',
    radiusOfGyration: 'k_g = \\frac{R}{\\sqrt{2}}',
    conditions: 'Length L does not affect inertia about symmetry axis'
  },
  {
    id: 'moi-hollow-cylinder-thin',
    body: 'Thin-Walled Hollow Cylinder (Pipe)',
    massNotation: 'M',
    dimensions: 'Radius R, Length L',
    axis: 'Central longitudinal symmetry axis',
    latex: 'I = M R^2',
    radiusOfGyration: 'k_g = R',
    conditions: 'Wall thickness negligible; identical to circular ring'
  },
  {
    id: 'moi-thick-annular-cylinder',
    body: 'Uniform Thick Annular Cylinder',
    massNotation: 'M',
    dimensions: 'Inner R1, Outer R2',
    axis: 'Central longitudinal symmetry axis',
    latex: 'I = \\frac{1}{2} M (R_1^2 + R_2^2)',
    radiusOfGyration: 'k_g = \\sqrt{\\frac{R_1^2 + R_2^2}{2}}',
    conditions: 'Reduces to solid cylinder when R1 = 0'
  },
  {
    id: 'moi-solid-sphere-dia',
    body: 'Uniform Solid Sphere',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Along any diameter passing through centre (COM)',
    latex: 'I = \\frac{2}{5} M R^2',
    radiusOfGyration: 'k_g = \\sqrt{\\frac{2}{5}} R',
    conditions: 'Uniform volume mass density ρ throughout solid sphere'
  },
  {
    id: 'moi-solid-sphere-tangent',
    body: 'Uniform Solid Sphere',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Tangent to the outer surface',
    latex: 'I = \\frac{7}{5} M R^2',
    radiusOfGyration: 'k_g = \\sqrt{\\frac{7}{5}} R',
    conditions: 'Parallel-axis theorem: 2/5 MR² + MR² = 7/5 MR²'
  },
  {
    id: 'moi-hollow-sphere-dia',
    body: 'Thin Uniform Spherical Shell',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Along any diameter passing through centre',
    latex: 'I = \\frac{2}{3} M R^2',
    radiusOfGyration: 'k_g = \\sqrt{\\frac{2}{3}} R',
    conditions: 'Hollow thin shell; mass distributed exclusively at radius R'
  },
  {
    id: 'moi-hollow-sphere-tangent',
    body: 'Thin Uniform Spherical Shell',
    massNotation: 'M',
    dimensions: 'Radius R',
    axis: 'Tangent to the outer surface',
    latex: 'I = \\frac{5}{3} M R^2',
    radiusOfGyration: 'k_g = \\sqrt{\\frac{5}{3}} R',
    conditions: 'Parallel-axis theorem: 2/3 MR² + MR² = 5/3 MR²'
  },
  {
    id: 'moi-rect-lamina-center',
    body: 'Uniform Rectangular Lamina (Plate)',
    massNotation: 'M',
    dimensions: 'Sides a and b',
    axis: 'Through centre, perpendicular to the plate plane',
    latex: 'I = \\frac{1}{12} M (a^2 + b^2)',
    radiusOfGyration: 'k_g = \\sqrt{\\frac{a^2 + b^2}{12}}',
    conditions: 'Derived from sum of two orthogonal 1D rod integrations'
  }
];

export const TRANSLATIONAL_ROTATIONAL_ANALOGY_TABLE: AnalogyItem[] = [
  {
    linearQuantity: 'Linear Displacement',
    linearSymbol: 's or x',
    rotationalQuantity: 'Angular Displacement',
    rotationalSymbol: '\\theta',
    linearFormula: 'v = dx/dt',
    rotationalFormula: '\\omega = d\\theta/dt',
    relationship: 's = r_\\perp \\theta',
    caveat: 'θ must strictly be measured in radians'
  },
  {
    linearQuantity: 'Linear Velocity',
    linearSymbol: 'v',
    rotationalQuantity: 'Angular Velocity',
    rotationalSymbol: '\\omega',
    linearFormula: 'a = dv/dt',
    rotationalFormula: '\\alpha = d\\omega/dt',
    relationship: '\\vec{v} = \\vec{\\omega} \\times \\vec{r}',
    caveat: 'All rigid body points share ω, but v scales with r_perp'
  },
  {
    linearQuantity: 'Linear Acceleration',
    linearSymbol: 'a',
    rotationalQuantity: 'Angular Acceleration',
    rotationalSymbol: '\\alpha',
    linearFormula: 'v = v_0 + a t',
    rotationalFormula: '\\omega = \\omega_0 + \\alpha t',
    relationship: 'a_t = r_\\perp \\alpha',
    caveat: 'Radial inward acceleration ar = r ω² exists even when α = 0'
  },
  {
    linearQuantity: 'Inertial Mass',
    linearSymbol: 'm',
    rotationalQuantity: 'Moment of Inertia',
    rotationalSymbol: 'I',
    linearFormula: 'm = \\text{const}',
    rotationalFormula: 'I = \\int r_\\perp^2 dm',
    relationship: 'I = m k_g^2',
    caveat: 'm is intrinsic; I depends heavily on chosen rotation axis'
  },
  {
    linearQuantity: 'Net Force',
    linearSymbol: 'F',
    rotationalQuantity: 'Net Torque',
    rotationalSymbol: '\\tau',
    linearFormula: 'F_{\\text{net}} = m a',
    rotationalFormula: '\\tau_z = I_z \\alpha',
    relationship: '\\vec{\\tau} = \\vec{r} \\times \\vec{F}',
    caveat: 'τ depends on chosen origin; N·m is torque, never Joules'
  },
  {
    linearQuantity: 'Linear Momentum',
    linearSymbol: 'p',
    rotationalQuantity: 'Angular Momentum',
    rotationalSymbol: 'L',
    linearFormula: 'p = m v',
    rotationalFormula: 'L_z = I_z \\omega',
    relationship: '\\vec{L} = \\vec{r} \\times \\vec{p}',
    caveat: 'L_z = I_z ω is axial; vec(L) is not generally parallel to vec(ω)'
  },
  {
    linearQuantity: 'Translational Kinetic Energy',
    linearSymbol: 'K = \\frac{1}{2}mv^2',
    rotationalQuantity: 'Rotational Kinetic Energy',
    rotationalSymbol: 'K_{\\text{rot}} = \\frac{1}{2}I\\omega^2',
    linearFormula: 'K = p^2 / (2m)',
    rotationalFormula: 'K_{\\text{rot}} = L_z^2 / (2I_z)',
    relationship: 'K_{\\text{total}} = \\frac{1}{2}M V_{\\text{CM}}^2 + \\frac{1}{2}I_{\\text{CM}}\\omega^2',
    caveat: 'Decreasing I at constant L INCREASES K_rot via internal work'
  },
  {
    linearQuantity: 'Mechanical Work',
    linearSymbol: 'W = \\int F\\,dx',
    rotationalQuantity: 'Rotational Work',
    rotationalSymbol: 'W = \\int \\tau\\,d\\theta',
    linearFormula: 'W = F s \\cos\\theta',
    rotationalFormula: 'W = \\tau_z \\Delta\\theta',
    relationship: 'W_{\\text{net}} = \\Delta K_{\\text{rot}}',
    caveat: 'Angle must be in radians (N·m × rad = J)'
  },
  {
    linearQuantity: 'Power Output',
    linearSymbol: 'P = \\vec{F}\\cdot\\vec{v}',
    rotationalQuantity: 'Rotational Power',
    rotationalSymbol: 'P = \\tau_z \\omega',
    linearFormula: 'P = F v \\cos\\theta',
    rotationalFormula: 'P = \\tau_z (2\\pi N / 60)',
    relationship: '1 W = 1 J/s',
    caveat: 'Constant power means torque drops as rotation speed rises'
  }
];

export const CONSERVATION_CONDITIONS_TABLE = [
  {
    law: 'Conservation of Linear Momentum',
    condition: '\\vec{F}_{\\mathrm{ext}} = \\vec{0}',
    conservedQuantity: '\\vec{P} = M\\vec{V}_{\\mathrm{CM}} = \\text{constant}',
    violationExample: 'External wall collision, friction from ground, gravity on projectile',
    keyNote: 'Internal interactions cancel in pairs; individual particle velocities may change.'
  },
  {
    law: 'Conservation of Angular Momentum',
    condition: '\\vec{\\tau}_{\\mathrm{ext}} = \\vec{0} \\quad (\\text{or } \\tau_{\\mathrm{ext},z} = 0)',
    conservedQuantity: '\\vec{L} = \\text{constant} \\quad (\\text{or } L_z = I_z\\omega = \\text{const})',
    violationExample: 'External friction torque, bearing resistance, unaligned support forces',
    keyNote: 'Conserving L does NOT imply conserving kinetic energy; internal work can alter K_rot.'
  },
  {
    law: 'Conservation of Mechanical Energy',
    condition: 'W_{\\mathrm{nc}} = 0 \\quad (\\text{only conservative forces})',
    conservedQuantity: 'E_{\\mathrm{mech}} = K + U = \\text{constant}',
    violationExample: 'Inelastic collisions, sliding friction dissipation, plastic deformation',
    keyNote: 'In pure rolling without slipping, static friction does ZERO work, conserving mechanical energy!'
  }
];

// ── 10 HIGH-YIELD IISER EXAM INSIGHTS ────────────────────────────────────────

export const EXAM_INSIGHTS = [
  {
    id: 'trap-1',
    title: 'Torque vs Work: Identical Dimensions, Fundamentally Different Physics',
    tag: 'SI Units & Vectors',
    content: 'Both torque and work have the dimension [M L² T⁻²] and base units N·m. However, work is a scalar product (W = F · s) measuring energy transfer in Joules (J). Torque is a vector product (τ = r × F) representing rotational turning tendency. Never write torque in Joules!'
  },
  {
    id: 'trap-2',
    title: 'The Great Angular Momentum Vector Misconception: L⃗ ≠ I ω⃗ in General',
    tag: 'Rotational Vectors',
    content: 'Many students believe L⃗ = I ω⃗ is a universal vector equation. It is NOT! In three dimensions, moment of inertia is a 3×3 tensor. The angular momentum vector L⃗ is parallel to ω⃗ ONLY if the body rotates about a principal axis of symmetry. Otherwise, L⃗ wobbles out of alignment with ω⃗.'
  },
  {
    id: 'trap-3',
    title: 'Zero Net Momentum Does NOT Imply Stationary Particles',
    tag: 'System Momentum',
    content: 'A system can have exactly zero total linear momentum (P = 0 => V_CM = 0) while individual constituents move at tremendous speeds. For instance, an exploding firework or two masses connected by a compressed vibrating spring have P = 0 throughout.'
  },
  {
    id: 'trap-4',
    title: 'Perpendicular-Axis Theorem Applies ONLY to 2D Planar Laminas',
    tag: 'Axis Theorems',
    content: 'A classic trap in IISER exams is applying Iz = Ix + Iy to solid 3D bodies like spheres or cylinders. This theorem is mathematically valid ONLY for infinitely flat 2D sheets where z = 0 for all mass elements. Never apply it to 3D solid objects!'
  },
  {
    id: 'trap-5',
    title: 'Parallel-Axis Theorem Requires One Axis Through the CENTRE OF MASS',
    tag: 'Axis Theorems',
    content: 'You cannot use I_2 = I_1 + M d² directly between any two parallel axes unless one of them passes through the centre of mass! The correct pathway is: I_CM = I_1 - M d_1², then I_2 = I_CM + M d_2². Forgetting this leads to massive over-calculation.'
  },
  {
    id: 'trap-6',
    title: 'Angular Momentum Conservation Does NOT Conserve Kinetic Energy',
    tag: 'Conservation Paradox',
    content: 'When an ice skater pulls their arms inward, external torque is zero so L = I ω is conserved. Because I decreases, ω increases. Rotational energy K = L² / (2I) INCREASES inversely with I! The extra kinetic energy is generated by internal muscular work.'
  },
  {
    id: 'trap-7',
    title: 'A Moving Particle in a Straight Line CAN Have Non-Zero Angular Momentum',
    tag: 'Angular Momentum',
    content: 'A bullet moving at constant speed along y = d has angular momentum about the origin L = m v d = constant. Angular momentum is not restricted to circular paths; it depends strictly on the position vector r × p.'
  },
  {
    id: 'trap-8',
    title: 'Equilibrium Requires BOTH Net Force and Net Torque to Vanish',
    tag: 'Rigid-Body Equilibrium',
    content: 'A force couple (e.g. turning a steering wheel with two opposite hands) has net external force = 0, so the centre of mass cannot accelerate. But it produces a non-zero torque τ = F d, causing intense angular acceleration. Full equilibrium requires BOTH ΣF = 0 and Στ = 0.'
  },
  {
    id: 'trap-9',
    title: 'Incline Rolling Race: The Smallest Radius of Gyration ALWAYS Wins',
    tag: 'Rolling Dynamics',
    content: 'When bodies roll without slipping down an incline, linear acceleration is a = g sinθ / (1 + kg²/R²). Mass M and radius R completely cancel out! The body with the lowest kg²/R² wins: Solid Sphere (0.4) > Disc (0.5) > Hollow Sphere (0.67) > Ring (1.0).'
  },
  {
    id: 'trap-10',
    title: 'Static Friction Does ZERO Work in Pure Rolling Without Slipping',
    tag: 'Energy & Rolling',
    content: 'In pure rolling without slipping, the point of contact with the ground is instantaneously at rest (v_contact = 0). Therefore, the static friction force acts on a stationary point, doing ZERO mechanical work! Mechanical energy is conserved despite friction.'
  }
];

// ── 15 SCIENTIFIC NUMERICAL BENCHMARK TEST CASES (TESTS A THROUGH O) ─────────

export interface TestCase {
  id: string;
  name: string;
  category: string;
  inputs: Record<string, string>;
  expectedFormula: string;
  expectedResult: string;
  scientificCheck: string;
}

export const VERIFIED_TEST_CASES: TestCase[] = [
  {
    id: 'test-a',
    name: 'Test A — Two-Particle Centre of Mass',
    category: 'Centre of Mass',
    inputs: { 'Mass m1': '2.0 kg', 'Position x1': '0.0 m', 'Mass m2': '3.0 kg', 'Position x2': '10.0 m' },
    expectedFormula: 'x_CM = (m1*x1 + m2*x2) / (m1 + m2)',
    expectedResult: 'x_CM = 6.0 m',
    scientificCheck: 'x_CM = (2*0 + 3*10) / (2+3) = 30 / 5 = 6.0 m. Verified exact match.'
  },
  {
    id: 'test-b',
    name: 'Test B — Centre-of-Mass Velocity & Zero Momentum',
    category: 'System Momentum',
    inputs: { 'Particle 1': 'm1 = 2 kg, v1 = +3 m/s', 'Particle 2': 'm2 = 3 kg, v2 = -2 m/s' },
    expectedFormula: 'P = m1 v1 + m2 v2, V_CM = P / M',
    expectedResult: 'P = 0 kg·m/s, V_CM = 0.0 m/s',
    scientificCheck: 'P = 2(+3) + 3(-2) = 6 - 6 = 0 kg·m/s. V_CM = 0 / 5 = 0 m/s. Particles are still moving.'
  },
  {
    id: 'test-c',
    name: 'Test C — Centre-of-Mass Acceleration under External Force',
    category: 'System Momentum',
    inputs: { 'Total mass M': '5.0 kg', 'External force F_ext': '10.0 N (+x)' },
    expectedFormula: 'A_CM,x = F_ext,x / M',
    expectedResult: 'A_CM,x = 2.0 m/s²',
    scientificCheck: 'A_CM = 10.0 N / 5.0 kg = 2.0 m/s². Internal forces do not affect this acceleration.'
  },
  {
    id: 'test-d',
    name: 'Test D — Vector Cross Product Anticommutativity',
    category: 'Vector Product',
    inputs: { 'Vector A': '2.0 i^', 'Vector B': '3.0 j^' },
    expectedFormula: 'A x B = (2 i^) x (3 j^) = 6 k^; B x A = -6 k^',
    expectedResult: 'A x B = +6.0 k^, B x A = -6.0 k^',
    scientificCheck: 'i^ x j^ = +k^; j^ x i^ = -k^. Verified anticommutative sign inversion.'
  },
  {
    id: 'test-e',
    name: 'Test E — Torque Magnitude via Lever Arm',
    category: 'Torque',
    inputs: { 'Force F': '10.0 N', 'Perpendicular lever arm d': '0.5 m' },
    expectedFormula: '|τ| = F * d',
    expectedResult: '|τ| = 5.0 N·m',
    scientificCheck: '10.0 N * 0.5 m = 5.0 N·m. Perpendicular distance provides maximum turning moment.'
  },
  {
    id: 'test-f',
    name: 'Test F — Uniform Rod Moments of Inertia (Centre vs End)',
    category: 'Moment of Inertia',
    inputs: { 'Mass M': '3.0 kg', 'Length L': '2.0 m' },
    expectedFormula: 'I_CM = (1/12) M L², I_end = (1/3) M L²',
    expectedResult: 'I_CM = 1.0 kg·m², I_end = 4.0 kg·m²',
    scientificCheck: 'I_CM = 1/12 * 3 * 4 = 1.0 kg·m²; I_end = 1/3 * 3 * 4 = 4.0 kg·m². End axis is 4x center.'
  },
  {
    id: 'test-g',
    name: 'Test G — Uniform Disc Central Moment of Inertia',
    category: 'Moment of Inertia',
    inputs: { 'Mass M': '2.0 kg', 'Radius R': '0.5 m' },
    expectedFormula: 'I = (1/2) M R²',
    expectedResult: 'I = 0.25 kg·m²',
    scientificCheck: 'I = 0.5 * 2.0 * (0.5)² = 1.0 * 0.25 = 0.25 kg·m². Verified.'
  },
  {
    id: 'test-h',
    name: 'Test H — Parallel-Axis Theorem Verification',
    category: 'Moment of Inertia',
    inputs: { 'I_CM': '0.25 kg·m²', 'Mass M': '2.0 kg', 'Offset d': '0.5 m' },
    expectedFormula: 'I = I_CM + M d²',
    expectedResult: 'I = 0.75 kg·m²',
    scientificCheck: 'I = 0.25 + 2.0 * (0.5)² = 0.25 + 0.50 = 0.75 kg·m².'
  },
  {
    id: 'test-i',
    name: 'Test I — Fixed-Axis Rotational Kinematics',
    category: 'Rotational Kinematics',
    inputs: { 'Initial ω0': '2.0 rad/s', 'Angular accel α': '3.0 rad/s²', 'Time t': '4.0 s' },
    expectedFormula: 'ω = ω0 + α t, Δθ = ω0 t + 0.5 α t²',
    expectedResult: 'ω = 14.0 rad/s, Δθ = 32.0 rad',
    scientificCheck: 'ω = 2 + 3(4) = 14 rad/s; Δθ = 2(4) + 0.5(3)(16) = 8 + 24 = 32 rad.'
  },
  {
    id: 'test-j',
    name: 'Test J — Rotational Kinetic Energy Calculation',
    category: 'Rotational Dynamics',
    inputs: { 'Moment of inertia I': '0.5 kg·m²', 'Angular speed ω': '4.0 rad/s' },
    expectedFormula: 'K_rot = (1/2) I ω²',
    expectedResult: 'K_rot = 4.0 J',
    scientificCheck: 'K_rot = 0.5 * 0.5 * (4.0)² = 0.25 * 16 = 4.0 J.'
  },
  {
    id: 'test-k',
    name: 'Test K — Rotational Dynamics Angular Acceleration',
    category: 'Rotational Dynamics',
    inputs: { 'Net axial torque τ': '6.0 N·m', 'Moment of inertia I': '2.0 kg·m²' },
    expectedFormula: 'α = τ_net / I',
    expectedResult: 'α = 3.0 rad/s²',
    scientificCheck: 'α = 6.0 N·m / 2.0 kg·m² = 3.0 rad/s².'
  },
  {
    id: 'test-l',
    name: 'Test L — Axial Angular Impulse and Momentum Change',
    category: 'Fixed-Axis Angular Momentum',
    inputs: { 'Constant torque τ': '6.0 N·m', 'Duration Δt': '2.0 s' },
    expectedFormula: 'ΔL_z = τ * Δt',
    expectedResult: 'ΔL_z = 12.0 kg·m²/s',
    scientificCheck: 'ΔL_z = 6.0 N·m * 2.0 s = 12.0 kg·m²/s = 12.0 N·m·s.'
  },
  {
    id: 'test-m',
    name: 'Test M — Angular Momentum Conservation & Kinetic Energy Increase',
    category: 'Fixed-Axis Angular Momentum',
    inputs: { 'Initial I1': '4.0 kg·m²', 'Initial ω1': '2.0 rad/s', 'Final I2': '2.0 kg·m²' },
    expectedFormula: 'ω2 = (I1 * ω1) / I2; K1 = 0.5 I1 ω1²; K2 = 0.5 I2 ω2²',
    expectedResult: 'L = 8.0 kg·m²/s, ω2 = 4.0 rad/s, K1 = 8.0 J, K2 = 16.0 J',
    scientificCheck: 'L = 4*2 = 8 kg·m²/s (conserved); ω2 = 8/2 = 4 rad/s; K1 = 0.5(4)(4) = 8 J; K2 = 0.5(2)(16) = 16 J. K doubled!'
  },
  {
    id: 'test-n',
    name: 'Test N — Rigid-Body Equilibrium Moment Balance',
    category: 'Equilibrium',
    inputs: { 'Clockwise torque': '4.0 N·m', 'Counterclockwise torque': '4.0 N·m' },
    expectedFormula: 'τ_net = τ_CCW - τ_CW',
    expectedResult: 'τ_net = 0.0 N·m (Rotational Equilibrium)',
    scientificCheck: '4.0 - 4.0 = 0.0 N·m. Rotational equilibrium satisfied. Net force must separately equal zero.'
  },
  {
    id: 'test-o',
    name: 'Test O — Edge Cases (Zero/Negative Vectors & Div by Zero)',
    category: 'Edge Cases',
    inputs: { 'Parallel cross product': '3 i^ x 6 i^', 'Zero lever arm': 'd = 0 m', 'Zero total mass': 'M = 0' },
    expectedFormula: 'Cross = 0, Torque = 0, Error check M > 0',
    expectedResult: 'Cross = 0 k^, τ = 0 N·m, NaN prevented',
    scientificCheck: 'Safe fallbacks guard against division by zero in all calculation engines.'
  }
];
