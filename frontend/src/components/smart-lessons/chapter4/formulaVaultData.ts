/**
 * IISER SmartPrep — Chapter 04 Premium Formula Vault Data
 * Physics • Laws of Motion • Official IISER IAT 2026 Syllabus
 * Verified against NCERT Physics Class 11 (Chapter 5 Laws of Motion) & Standard Halliday-Resnick-Krane.
 */

export type EntryType = 'formula' | 'rule' | 'reference_table' | 'method' | 'demonstration';

export interface VaultVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface VaultEntry {
  id: string;
  chapterId: 'phy_laws_of_motion';
  moduleId: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  moduleTitle: string;
  entryType: EntryType;
  title: string;
  subtitle?: string;
  latex: string;
  plainTextEquation?: string;
  searchTerms: string[];
  aliases?: string[];
  variables?: VaultVariable[];
  siUnit?: string;
  dimensionalFormula?: string;
  description: string;
  whenToUse?: string;
  validityConditions?: string;
  restrictions?: string;
  examInsight?: string;
  relatedFormulaIds?: string[];
}

export interface SyllabusModuleInfo {
  id: number;
  title: string;
  code: string;
  description: string;
  badge: string;
  formulaCount: number;
}

export const SYLLABUS_MODULES: SyllabusModuleInfo[] = [
  {
    id: 1,
    title: "Inertia & Newton's First Law",
    code: 'MOD-01',
    description: 'Galileo’s concept of inertia, inertial frames of reference, Newton’s first law of motion, zero net force condition, and pseudo forces.',
    badge: 'Module 01',
    formulaCount: 5
  },
  {
    id: 2,
    title: "Newton's Second Law & Impulse",
    code: 'MOD-02',
    description: 'Momentum definition, differential second law F = dp/dt, constant-mass F = ma, impulse vector integral, average force, and rocket propulsion.',
    badge: 'Module 02',
    formulaCount: 10
  },
  {
    id: 3,
    title: "Newton's Third Law",
    code: 'MOD-03',
    description: 'Action-reaction pairs, equal and opposite simultaneous forces on different bodies, internal force cancellation, and system center-of-mass motion.',
    badge: 'Module 03',
    formulaCount: 4
  },
  {
    id: 4,
    title: 'Conservation of Linear Momentum',
    code: 'MOD-04',
    description: 'Isolated systems, vector and component-wise momentum conservation, two-body recoil, gun recoil, and energy partition in explosions.',
    badge: 'Module 04',
    formulaCount: 6
  },
  {
    id: 5,
    title: 'Equilibrium of a Particle',
    code: 'MOD-05',
    description: 'Translational equilibrium, concurrent forces, component force balance, closed polygon rule, Lami’s theorem, and symmetrical cable tensions.',
    badge: 'Module 05',
    formulaCount: 6
  },
  {
    id: 6,
    title: 'Common Forces in Mechanics & Friction',
    code: 'MOD-06',
    description: 'Weight, normal reaction, tension, Hooke’s spring law, static friction inequality, kinetic friction, inclined planes, and Atwood machines.',
    badge: 'Module 06',
    formulaCount: 25
  },
  {
    id: 7,
    title: 'Circular Motion Dynamics',
    code: 'MOD-07',
    description: 'Centripetal force as net inward force, level road skid limit, frictionless and rough banked turns, conical pendulum, and vertical circular motion.',
    badge: 'Module 07',
    formulaCount: 10
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 01: INERTIA & NEWTON'S FIRST LAW
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m1-01',
    chapterId: 'phy_laws_of_motion',
    moduleId: 1,
    moduleTitle: "Inertia & Newton's First Law",
    entryType: 'formula',
    title: "Newton's First Law of Motion",
    subtitle: 'Zero Net Force and Law of Inertia',
    latex: '\\vec{F}_{\\mathrm{net}} = \\sum \\vec{F} = \\vec{0} \\iff \\vec{v} = \\text{constant} \\iff \\vec{a} = \\vec{0}',
    plainTextEquation: 'F_net = 0 <=> v = const <=> a = 0',
    searchTerms: ["newton's first law", 'inertia', 'equilibrium', 'constant velocity', 'zero net force', 'galileo'],
    aliases: ['Law of Inertia', 'First Law'],
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{net}}', meaning: 'Vector sum of all external forces acting on the particle', unit: 'N' },
      { symbol: '\\vec{v}', meaning: 'Velocity vector of the particle', unit: 'm/s' },
      { symbol: '\\vec{a}', meaning: 'Acceleration vector of the particle', unit: 'm/s²' }
    ],
    siUnit: 'N (kg·m/s²)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'A body continues in its state of rest or of uniform motion in a straight line unless acted upon by a non-zero net external force.',
    whenToUse: 'Use to establish the baseline condition for constant velocity motion or static rest.',
    validityConditions: 'Valid strictly in inertial reference frames. In non-inertial frames, pseudo forces must be included.',
    restrictions: 'Applies to the vector sum of all external forces; internal forces always sum to zero and cannot alter the state of motion.',
    examInsight: 'If a body moves with constant velocity, net force is identically zero even if individual forces acting on it are enormous.'
  },
  {
    id: 'f-m1-02',
    chapterId: 'phy_laws_of_motion',
    moduleId: 1,
    moduleTitle: "Inertia & Newton's First Law",
    entryType: 'formula',
    title: 'Component Equilibrium Under First Law',
    subtitle: 'Orthogonal Force Balances for Constant Velocity',
    latex: '\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum F_z = 0',
    plainTextEquation: 'sum Fx = 0, sum Fy = 0, sum Fz = 0',
    searchTerms: ['component equilibrium', 'force balance', 'independent axes', 'translational equilibrium'],
    aliases: ['Cartesian First Law', 'Orthogonal Force Balance'],
    variables: [
      { symbol: '\\sum F_x', meaning: 'Algebraic sum of force components along the x-axis', unit: 'N' },
      { symbol: '\\sum F_y', meaning: 'Algebraic sum of force components along the y-axis', unit: 'N' },
      { symbol: '\\sum F_z', meaning: 'Algebraic sum of force components along the z-axis', unit: 'N' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Because forces are vectors, the first law condition requires independent algebraic balance along each mutually orthogonal spatial coordinate.',
    whenToUse: 'Use when resolving multi-force systems in 2D or 3D to set up simultaneous scalar equations for unknown tensions, reactions, or weights.',
    validityConditions: 'Valid for inertial reference frames.',
    restrictions: 'Each equation applies only to forces along that specific axis; never mix x and y components in one scalar sum.',
    examInsight: 'A particle can accelerate along the y-axis while being in perfect equilibrium along the x-axis (e.g. ideal projectile horizontal motion).'
  },
  {
    id: 'f-m1-03',
    chapterId: 'phy_laws_of_motion',
    moduleId: 1,
    moduleTitle: "Inertia & Newton's First Law",
    entryType: 'formula',
    title: 'Linear Momentum Definition',
    subtitle: 'Quantity of Motion in Classical Mechanics',
    latex: '\\vec{p} = m\\vec{v}',
    plainTextEquation: 'p = m * v',
    searchTerms: ['momentum', 'linear momentum', 'quantity of motion', 'mass times velocity'],
    aliases: ['Momentum Vector', 'Linear Momentum'],
    variables: [
      { symbol: '\\vec{p}', meaning: 'Linear momentum vector', unit: 'kg·m/s' },
      { symbol: 'm', meaning: 'Inertial mass of the particle', unit: 'kg' },
      { symbol: '\\vec{v}', meaning: 'Instantaneous velocity vector', unit: 'm/s' }
    ],
    siUnit: 'kg·m/s (or N·s)',
    dimensionalFormula: '[M L T^{-1}]',
    description: 'Linear momentum is the vector measure of the quantity of translational motion possessed by a moving particle, oriented collinear with velocity.',
    whenToUse: 'Use whenever dealing with collisions, impulses, recoil, or Newton’s second law formulation.',
    validityConditions: 'Valid for classical non-relativistic speeds (v << c).',
    restrictions: 'Momentum is a vector; direction must always be tracked using unit vectors or signed components.',
    examInsight: 'Two bodies with identical kinetic energies do not necessarily have equal momenta: K = p²/(2m), so p = √(2mK).'
  },
  {
    id: 'f-m1-04',
    chapterId: 'phy_laws_of_motion',
    moduleId: 1,
    moduleTitle: "Inertia & Newton's First Law",
    entryType: 'rule',
    title: 'Inertial vs Non-Inertial Frames',
    subtitle: 'Criterion for Applicability of Newton’s Laws',
    latex: '\\vec{a}_{\\mathrm{frame}} = \\vec{0} \\implies \\text{Inertial Frame}; \\quad \\vec{a}_{\\mathrm{frame}} \\ne \\vec{0} \\implies \\text{Non-Inertial Frame}',
    plainTextEquation: 'a_frame = 0 => Inertial; a_frame != 0 => Non-Inertial',
    searchTerms: ['inertial frame', 'non-inertial frame', 'reference frame', 'accelerating frame'],
    aliases: ['Frame Criterion', 'Reference Frame Rule'],
    variables: [
      { symbol: '\\vec{a}_{\\mathrm{frame}}', meaning: 'Acceleration of the coordinate frame relative to an inertial observer', unit: 'm/s²' }
    ],
    description: 'Newton’s laws hold in their standard form only in frames that are unaccelerated (at rest or moving with constant velocity relative to distant stars).',
    whenToUse: 'Check first before writing equations of motion: if the observer is accelerating, a pseudo force must be included.',
    validityConditions: 'Earth is approximately inertial for laboratory mechanics, neglecting small centrifugal and Coriolis effects due to daily rotation.',
    restrictions: 'In a rotating or linearly accelerating frame, apparent violations of the first law occur unless pseudo forces are introduced.',
    examInsight: 'IISER questions often ask whether Newton’s laws hold in a revolving satellite or a free-falling elevator (both are non-inertial frames).'
  },
  {
    id: 'f-m1-05',
    chapterId: 'phy_laws_of_motion',
    moduleId: 1,
    moduleTitle: "Inertia & Newton's First Law",
    entryType: 'formula',
    title: 'Pseudo (Inertial) Force in Non-Inertial Frame',
    subtitle: 'Fictitious Force for Accelerating Observers',
    latex: '\\vec{F}_{\\mathrm{pseudo}} = -m \\vec{a}_{\\mathrm{frame}}',
    plainTextEquation: 'F_pseudo = -m * a_frame',
    searchTerms: ['pseudo force', 'fictitious force', 'inertial force', 'accelerating frame', 'dAlembert'],
    aliases: ['Fictitious Force', 'D’Alembert Force'],
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{pseudo}}', meaning: 'Pseudo force applied to body in accelerating frame', unit: 'N' },
      { symbol: 'm', meaning: 'Mass of the body under observation', unit: 'kg' },
      { symbol: '\\vec{a}_{\\mathrm{frame}}', meaning: 'Acceleration of the non-inertial frame relative to an inertial observer', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'To apply Newton’s second law in a frame with acceleration a_frame, an apparent force of magnitude m·a_frame pointing opposite to a_frame must be added to all bodies.',
    whenToUse: 'Use to solve mechanics problems from the perspective of an accelerating vehicle, elevator, or rotating turntable.',
    validityConditions: 'Valid only in the accelerating coordinate system. Never include pseudo force when analyzing from ground/inertial frame!',
    restrictions: 'Pseudo force does not obey Newton’s third law (it has no reaction pair anywhere in the universe).',
    examInsight: 'Never draw pseudo force when working from the ground frame. In an elevator accelerating up at a, apparent weight N = m(g + a).'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 02: NEWTON'S SECOND LAW & IMPULSE
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m2-01',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: "Newton's Second Law (Fundamental Differential Form)",
    subtitle: 'Rate of Change of Linear Momentum',
    latex: '\\vec{F}_{\\mathrm{net}} = \\frac{d\\vec{p}}{dt} = \\frac{d}{dt}(m\\vec{v})',
    plainTextEquation: 'F_net = dp/dt = d(mv)/dt',
    searchTerms: ["newton's second law", 'rate of change of momentum', 'dp/dt', 'fundamental law of mechanics'],
    aliases: ['Second Law (General)', 'Rate of Momentum'],
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{net}}', meaning: 'Net external force vector acting on the particle', unit: 'N' },
      { symbol: '\\vec{p}', meaning: 'Linear momentum vector', unit: 'kg·m/s' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    siUnit: 'N (kg·m/s²)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'The rate of change of linear momentum of a body is directly proportional to the applied net external force and takes place in the direction of that force.',
    whenToUse: 'Use for systems with variable mass (rockets, conveyor belts) or when force is defined as a time derivative.',
    validityConditions: 'Fundamental definition of force in classical Newtonian mechanics.',
    restrictions: 'F_net is strictly the vector sum of EXTERNAL forces. Internal interactions sum to zero by the Third Law.',
    examInsight: 'F = dp/dt is the fundamental law; F = ma is a special case valid strictly when mass is invariant over time.'
  },
  {
    id: 'f-m2-02',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: 'Constant-Mass Form of Second Law',
    subtitle: 'The Standard Working Formula of Mechanics',
    latex: '\\vec{F}_{\\mathrm{net}} = m \\frac{d\\vec{v}}{dt} = m \\vec{a}',
    plainTextEquation: 'F_net = m * a',
    searchTerms: ['F = ma', 'second law constant mass', 'force equals mass acceleration', 'net force'],
    aliases: ['F = ma', 'Mass Acceleration Law'],
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{net}}', meaning: 'Net external force vector', unit: 'N' },
      { symbol: 'm', meaning: 'Constant mass of the particle', unit: 'kg' },
      { symbol: '\\vec{a}', meaning: 'Acceleration vector produced', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'When mass is constant, net external force is directly proportional to acceleration, and acceleration is strictly collinear with net force.',
    whenToUse: 'Use in almost all standard particle and rigid body dynamics problems where mass does not change.',
    validityConditions: 'Valid only for constant mass m (dm/dt = 0) and in an inertial reference frame.',
    restrictions: 'F_net causes a; a does not cause F_net. Acceleration is in the direction of NET force, not necessarily velocity!',
    examInsight: 'Test A: If m = 5 kg and F = 20 N, acceleration a = 20/5 = 4 m/s².'
  },
  {
    id: 'f-m2-03',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: 'Cartesian Component Form of Second Law',
    subtitle: 'Independent 3D Orthogonal Equations',
    latex: 'F_x = m a_x = m \\frac{d^2 x}{dt^2}, \\quad F_y = m a_y = m \\frac{d^2 y}{dt^2}, \\quad F_z = m a_z = m \\frac{d^2 z}{dt^2}',
    plainTextEquation: 'Fx = m*ax, Fy = m*ay, Fz = m*az',
    searchTerms: ['component second law', 'cartesian forces', 'independent acceleration', '3d dynamics'],
    aliases: ['Component F = ma', '3D Second Law'],
    variables: [
      { symbol: 'F_x, F_y, F_z', meaning: 'Net force components along respective axes', unit: 'N' },
      { symbol: 'a_x, a_y, a_z', meaning: 'Acceleration components along respective axes', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Newton’s second law splits into three mutually independent differential equations along the Cartesian axes.',
    whenToUse: 'Use whenever motion occurs in 2D or 3D (e.g. projectile with aerodynamic drag or inclined plane with perpendicular forces).',
    validityConditions: 'Valid in Cartesian inertial coordinates with constant mass.',
    restrictions: 'Acceleration along the x-axis is governed solely by F_x; forces in the y or z direction cannot produce acceleration along x.',
    examInsight: 'Test B: If m = 2 kg and a = 3î - 4ĵ m/s², F_net = 2(3î - 4ĵ) = 6î - 8ĵ N, with magnitude ||F|| = √(36+64) = 10 N.'
  },
  {
    id: 'f-m2-04',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: 'Variable Mass Equation (General)',
    subtitle: 'System with Mass Influx or Ejection',
    latex: '\\vec{F}_{\\mathrm{ext}} + \\vec{v}_{\\mathrm{rel}} \\frac{dm}{dt} = m \\frac{d\\vec{v}}{dt}',
    plainTextEquation: 'F_ext + v_rel * (dm/dt) = m * (dv/dt)',
    searchTerms: ['variable mass', 'rocket propulsion', 'mass change', 'ejection velocity', 'dm/dt'],
    aliases: ['Meshchersky Equation', 'Variable Mass System'],
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{ext}}', meaning: 'External force (gravity, drag)', unit: 'N' },
      { symbol: '\\vec{v}_{\\mathrm{rel}}', meaning: 'Velocity of ejected/accreted mass relative to the main body', unit: 'm/s' },
      { symbol: 'dm/dt', meaning: 'Rate of change of mass of the system', unit: 'kg/s' },
      { symbol: 'd\\vec{v}/dt', meaning: 'Acceleration of the main body', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'When a system gains or loses mass at rate dm/dt with relative exhaust velocity v_rel, momentum conservation dictates this governing dynamic equation.',
    whenToUse: 'Use for rocket flight, sand pouring onto a moving conveyor belt, or water leaking from a railcar.',
    validityConditions: 'v_rel is measured relative to the accelerating body.',
    restrictions: 'Do not simply write F = d(mv)/dt = m dv/dt + v dm/dt because v depends on the arbitrary reference frame; the physical term is v_rel dm/dt.',
    examInsight: 'For a falling raindrop accreting vapor at rest, v_rel = -v; for a rocket ejecting fuel backwards, v_rel points opposite to rocket motion.'
  },
  {
    id: 'f-m2-05',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: 'Rocket Thrust & Upward Acceleration',
    subtitle: 'Propulsion Dynamics Against Gravity',
    latex: 'F_{\\mathrm{thrust}} = v_{\\mathrm{rel}} \\left(-\\frac{dm}{dt}\\right), \\qquad a = \\frac{v_{\\mathrm{rel}}}{m} \\left(-\\frac{dm}{dt}\\right) - g',
    plainTextEquation: 'F_thrust = v_rel * (-dm/dt), a = (v_rel / m)*(-dm/dt) - g',
    searchTerms: ['rocket thrust', 'rocket acceleration', 'exhaust speed', 'fuel burn rate', 'thrust force'],
    aliases: ['Thrust Force', 'Rocket Launch Acceleration'],
    variables: [
      { symbol: 'F_{\\mathrm{thrust}}', meaning: 'Upward thrust force produced by exhaust ejection', unit: 'N' },
      { symbol: 'v_{\\mathrm{rel}}', meaning: 'Exhaust velocity relative to the rocket nozzle', unit: 'm/s' },
      { symbol: '-dm/dt', meaning: 'Positive rate of fuel consumption (mass burn rate)', unit: 'kg/s' },
      { symbol: 'm', meaning: 'Instantaneous mass of the rocket', unit: 'kg' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' }
    ],
    siUnit: 'N for thrust, m/s² for acceleration',
    dimensionalFormula: '[M L T^{-2}] for thrust',
    description: 'Thrust is generated by high-speed backward expulsion of burnt gases. The rocket accelerates upward when thrust exceeds total instantaneous weight mg.',
    whenToUse: 'Use to calculate instantaneous launch acceleration or minimum fuel consumption rate needed just to lift off (a >= 0).',
    validityConditions: 'Near Earth surface where g is roughly constant; 1D vertical motion.',
    restrictions: 'As fuel burns, total mass m decreases, so upward acceleration increases even if the fuel ejection rate is constant.',
    examInsight: 'To lift off the launchpad, initial thrust must satisfy F_thrust >= m_0 g, which requires (-dm/dt) >= m_0 g / v_rel.'
  },
  {
    id: 'f-m2-06',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: 'Tsiolkovsky Rocket Equation',
    subtitle: 'Final Velocity from Mass Ratio',
    latex: 'v(t) = v_0 + v_{\\mathrm{rel}} \\ln\\left(\\frac{m_0}{m(t)}\\right) - gt',
    plainTextEquation: 'v(t) = v0 + v_rel * ln(m0 / m) - g*t',
    searchTerms: ['tsiolkovsky', 'rocket equation', 'ideal rocket velocity', 'logarithmic mass ratio'],
    aliases: ['Ideal Rocket Equation', 'Tsiolkovsky Velocity'],
    variables: [
      { symbol: 'v(t)', meaning: 'Velocity of the rocket at time t', unit: 'm/s' },
      { symbol: 'v_0', meaning: 'Initial velocity', unit: 'm/s' },
      { symbol: 'v_{\\mathrm{rel}}', meaning: 'Relative exhaust speed of the propellant', unit: 'm/s' },
      { symbol: 'm_0', meaning: 'Initial total mass of rocket with fuel', unit: 'kg' },
      { symbol: 'm(t)', meaning: 'Remaining mass of rocket at time t', unit: 'kg' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'Integrates the rocket equation over time, establishing that burnout speed grows logarithmically with the initial-to-final mass ratio.',
    whenToUse: 'Use for rocket burnout speed or fuel mass calculation in IISER IAT mechanics problems.',
    validityConditions: 'Constant exhaust speed v_rel and constant g.',
    restrictions: 'In gravity-free outer space, the -gt gravity drag term vanishes.',
    examInsight: 'Because of the natural logarithm, increasing rocket payload speed requires exponential increases in propellant mass.'
  },
  {
    id: 'f-m2-07',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: 'Impulse of a Variable Force',
    subtitle: 'Time Integral of Applied Force',
    latex: '\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}(t) \\, dt',
    plainTextEquation: 'J = integral(F(t) dt from t1 to t2)',
    searchTerms: ['impulse', 'integral of force', 'impulsive force', 'force time integral', 'J = integral F dt'],
    aliases: ['Impulse Vector Integral', 'Impulse Definition'],
    variables: [
      { symbol: '\\vec{J}', meaning: 'Impulse vector delivered to the body', unit: 'N·s (or kg·m/s)' },
      { symbol: '\\vec{F}(t)', meaning: 'Time-dependent applied force vector', unit: 'N' },
      { symbol: 't_1, t_2', meaning: 'Initial and final time limits of the interaction', unit: 's' }
    ],
    siUnit: 'N·s (Newton-second) = kg·m/s',
    dimensionalFormula: '[M L T^{-1}]',
    description: 'Impulse measures the cumulative overall dynamic effect of a force exerted over a given finite duration of time.',
    whenToUse: 'Use for brief collisions, bat-and-ball impacts, explosions, or jumping where force varies sharply with time.',
    validityConditions: 'General definition valid for both constant and time-varying forces.',
    restrictions: 'Impulse is a vector quantity having identical units and dimensions to linear momentum.',
    examInsight: 'Test C: If constant force F = 4 N acts for Δt = 3 s, J = 4 × 3 = 12 N·s, causing Δp = 12 kg·m/s.'
  },
  {
    id: 'f-m2-08',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: 'Impulse-Momentum Theorem',
    subtitle: 'Equivalence of Impulse and Change in Momentum',
    latex: '\\vec{J} = \\Delta \\vec{p} = \\vec{p}_2 - \\vec{p}_1 = m(\\vec{v}_2 - \\vec{v}_1)',
    plainTextEquation: 'J = delta p = p2 - p1 = m*(v2 - v1)',
    searchTerms: ['impulse momentum theorem', 'change in momentum', 'J = delta p', 'collision force'],
    aliases: ['Impulse-Momentum Relation', 'Delta p = J'],
    variables: [
      { symbol: '\\vec{J}', meaning: 'Total impulse received by the body', unit: 'N·s' },
      { symbol: '\\Delta\\vec{p}', meaning: 'Change in momentum vector', unit: 'kg·m/s' },
      { symbol: '\\vec{v}_1, \\vec{v}_2', meaning: 'Initial and final velocity vectors', unit: 'm/s' }
    ],
    siUnit: 'N·s = kg·m/s',
    dimensionalFormula: '[M L T^{-1}]',
    description: 'The net impulse delivered to a particle by all external forces over any time interval equals the exact vector change in its linear momentum.',
    whenToUse: 'Use whenever a collision duration is short and internal contact forces cannot be easily parameterized as a function of time.',
    validityConditions: 'Valid for all inertial reference frames and constant mass systems.',
    restrictions: 'Vectors must be subtracted properly: Δp = p_final - p_initial. If a ball bounces back with speed v, Δp = m(-v) - mv = -2mv.',
    examInsight: 'A ball bouncing elastically off a wall experiences twice the impulse (2mv) of a sticky ball that comes to rest (mv).'
  },
  {
    id: 'f-m2-09',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'formula',
    title: 'Time-Averaged Force',
    subtitle: 'Constant Equivalent Impact Force',
    latex: '\\vec{F}_{\\mathrm{avg}} = \\frac{\\vec{J}}{\\Delta t} = \\frac{\\Delta \\vec{p}}{\\Delta t} = \\frac{m(\\vec{v}_2 - \\vec{v}_1)}{\\Delta t}',
    plainTextEquation: 'F_avg = J / delta_t = delta_p / delta_t',
    searchTerms: ['average force', 'impact force', 'F_avg = delta p / delta t', 'collision time impact'],
    aliases: ['Mean Impact Force', 'Average Force'],
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{avg}}', meaning: 'Time-averaged force during interaction', unit: 'N' },
      { symbol: '\\Delta t', meaning: 'Duration of the impact/collision', unit: 's' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'The constant force that would deliver the same total impulse over the contact duration Δt as the actual time-varying force.',
    whenToUse: 'Use to calculate the average impact force during a catch, crash, or hammer strike.',
    validityConditions: 'Δt must be the actual contact duration, not total flight time.',
    restrictions: 'Peak force F_max during collision is typically much larger than F_avg (for triangular impact, F_max = 2·F_avg).',
    examInsight: 'Why a cricketer draws their hands back: increasing collision time Δt drastically reduces average force F_avg on the hands for the same Δp.'
  },
  {
    id: 'f-m2-10',
    chapterId: 'phy_laws_of_motion',
    moduleId: 2,
    moduleTitle: "Newton's Second Law & Impulse",
    entryType: 'rule',
    title: 'Graphical Interpretation of Impulse',
    subtitle: 'Area Under Force-Time Curve',
    latex: 'J = \\text{Area under } F(t)\\text{ vs } t \\text{ graph} = \\int_{t_1}^{t_2} F(t) \\, dt',
    plainTextEquation: 'J = Area under F-t curve',
    searchTerms: ['F-t graph', 'area under force time', 'graphical impulse', 'impulse curve'],
    aliases: ['F-t Graph Rule', 'Force-Time Area'],
    variables: [
      { symbol: 'J', meaning: 'Impulse (change in momentum)', unit: 'N·s' }
    ],
    description: 'On a graph of force versus time, the geometric area bounded between the force curve, the time axis, and lines t = t1 and t = t2 equals the impulse.',
    whenToUse: 'Use when presented with triangular, rectangular, or trapezoidal F-t collision diagrams in exam questions.',
    validityConditions: 'Valid for 1D force; if force is negative, area below the time axis represents negative impulse.',
    restrictions: 'Area under an a-t graph gives change in velocity Δv, whereas area under an F-t graph gives change in momentum Δp = m·Δv.',
    examInsight: 'Common trap: confusing an F-x (force-displacement) graph whose area gives work done with an F-t graph whose area gives impulse.'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 03: NEWTON'S THIRD LAW
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m3-01',
    chapterId: 'phy_laws_of_motion',
    moduleId: 3,
    moduleTitle: "Newton's Third Law",
    entryType: 'formula',
    title: "Newton's Third Law of Motion",
    subtitle: 'Mutual Action and Reaction Forces',
    latex: '\\vec{F}_{AB} = -\\vec{F}_{BA}',
    plainTextEquation: 'F_AB = - F_BA',
    searchTerms: ["newton's third law", 'action reaction', 'equal and opposite', 'mutual forces', 'third law'],
    aliases: ['Action-Reaction Law', 'Third Law'],
    variables: [
      { symbol: '\\vec{F}_{AB}', meaning: 'Force exerted ON body A BY body B', unit: 'N' },
      { symbol: '\\vec{F}_{BA}', meaning: 'Force exerted ON body B BY body A', unit: 'N' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'To every action, there is always an equal and opposite reaction: the mutual forces of two bodies upon each other are always equal in magnitude and opposite in direction.',
    whenToUse: 'Use when establishing interactions across boundaries of subsystems, contact interfaces, or gravitational/electrostatic pairs.',
    validityConditions: 'Strictly valid in non-relativistic classical mechanics for contact forces and instantaneous action-at-a-distance.',
    restrictions: 'Action and reaction act on TWO DIFFERENT BODIES. They can NEVER cancel each other out on a single body!',
    examInsight: 'A common IISER trap asks: "Does normal force N on a resting book equal its weight mg because of Newton’s third law?" No! Both act on the book; the true reaction to weight mg is the gravitational pull of the book on Earth!'
  },
  {
    id: 'f-m3-02',
    chapterId: 'phy_laws_of_motion',
    moduleId: 3,
    moduleTitle: "Newton's Third Law",
    entryType: 'rule',
    title: 'Action-Reaction Verification Criteria',
    subtitle: 'Four Mandatory Properties of Third Law Pairs',
    latex: '\\text{Pair}(A, B): \\quad |\\vec{F}_{AB}| = |\\vec{F}_{BA}|, \\quad \\vec{F}_{AB} \\parallel -\\vec{F}_{BA}, \\quad \\text{Different Bodies}, \\quad \\text{Same Physical Nature}',
    plainTextEquation: '|F_AB| = |F_BA|, opposite directions, on different bodies, same fundamental nature',
    searchTerms: ['action reaction rules', 'third law checklist', 'reaction pair nature', 'simultaneous forces'],
    aliases: ['Third Law Checklist', 'Action-Reaction Rules'],
    variables: [],
    description: 'An action-reaction pair must satisfy four strict criteria: (1) equal magnitude, (2) strictly opposite directions, (3) act on two distinct objects, and (4) share the exact same fundamental physical origin (e.g. both gravitational, both normal contact electromagnetic, or both frictional).',
    whenToUse: 'Use to verify whether two forces mentioned in an MCQ constitute a legitimate third law pair.',
    validityConditions: 'Universal in classical mechanics.',
    restrictions: 'Never label forces acting on the same object as an action-reaction pair.',
    examInsight: 'Normal force is electromagnetic in origin; gravity is gravitational. Therefore, N and mg can never form a third-law pair under any circumstance.'
  },
  {
    id: 'f-m3-03',
    chapterId: 'phy_laws_of_motion',
    moduleId: 3,
    moduleTitle: "Newton's Third Law",
    entryType: 'formula',
    title: 'Vanishing of Internal Forces',
    subtitle: 'Internal Forces Cancel in System Vector Sum',
    latex: '\\sum \\vec{F}_{\\mathrm{int}} = \\sum_{i \\ne j} \\vec{F}_{ij} = \\vec{0}',
    plainTextEquation: 'sum F_int = sum F_ij = 0',
    searchTerms: ['internal forces', 'cancellation of internal forces', 'system net force', 'third law cancellation'],
    aliases: ['Internal Force Sum', 'Zero Internal Force'],
    variables: [
      { symbol: '\\vec{F}_{ij}', meaning: 'Force exerted on particle i by particle j within the system', unit: 'N' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Because every internal interaction occurs in equal and opposite collinear pairs (F_ij = -F_ji), the vector sum of all internal forces within any closed system is identically zero.',
    whenToUse: 'Use when treating multiple interacting bodies as a single combined system (e.g. train cars, Atwood machines, exploding shells).',
    validityConditions: 'Valid for all classical many-body systems.',
    restrictions: 'Internal forces can deform a body and do work (changing internal kinetic/potential energy), even though their vector sum is zero.',
    examInsight: 'Internal forces cannot change the total momentum of a system or accelerate its center of mass.'
  },
  {
    id: 'f-m3-04',
    chapterId: 'phy_laws_of_motion',
    moduleId: 3,
    moduleTitle: "Newton's Third Law",
    entryType: 'formula',
    title: 'Center of Mass Dynamics from External Forces',
    subtitle: 'System Governing Law',
    latex: '\\vec{F}_{\\mathrm{net, ext}} = \\sum \\vec{F}_{\\mathrm{ext}} = M_{\\mathrm{total}} \\vec{a}_{\\mathrm{cm}}',
    plainTextEquation: 'F_net,ext = M_total * a_cm',
    searchTerms: ['center of mass dynamics', 'external force acceleration', 'M a_cm', 'system second law'],
    aliases: ['System Equation of Motion', 'Center of Mass Acceleration'],
    variables: [
      { symbol: '\\vec{F}_{\\mathrm{net, ext}}', meaning: 'Vector sum of external forces only', unit: 'N' },
      { symbol: 'M_{\\mathrm{total}}', meaning: 'Total mass of the multi-body system', unit: 'kg' },
      { symbol: '\\vec{a}_{\\mathrm{cm}}', meaning: 'Acceleration of the center of mass', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'The center of mass of any system of particles moves exactly like a single point particle of mass M acted upon by the resultant of all external forces.',
    whenToUse: 'Use when analyzing multi-block systems connected by ropes or springs, or projectile shells that fragment mid-air.',
    validityConditions: 'Valid for any arbitrary system of particles.',
    restrictions: 'Individual parts of the system can accelerate differently; this equation tracks strictly the center of mass.',
    examInsight: 'If a bomb explodes mid-air, F_ext is only gravity; the center of mass continues along the exact same parabolic trajectory!'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 04: CONSERVATION OF LINEAR MOMENTUM
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m4-01',
    chapterId: 'phy_laws_of_motion',
    moduleId: 4,
    moduleTitle: 'Conservation of Linear Momentum',
    entryType: 'formula',
    title: 'Principle of Conservation of Linear Momentum',
    subtitle: 'Isolated System Invariance',
    latex: '\\vec{F}_{\\mathrm{net, ext}} = \\vec{0} \\implies \\vec{P}_{\\mathrm{total}} = \\sum_{i} m_i \\vec{v}_i = \\text{constant}',
    plainTextEquation: 'F_net,ext = 0 => P_total = sum(m_i * v_i) = constant',
    searchTerms: ['conservation of momentum', 'isolated system', 'P_initial = P_final', 'momentum invariant'],
    aliases: ['Law of Conservation of Momentum', 'Momentum Conservation'],
    variables: [
      { symbol: '\\vec{P}_{\\mathrm{total}}', meaning: 'Total linear momentum vector of the system', unit: 'kg·m/s' },
      { symbol: 'm_i', meaning: 'Mass of the i-th particle', unit: 'kg' },
      { symbol: '\\vec{v}_i', meaning: 'Velocity of the i-th particle', unit: 'm/s' }
    ],
    siUnit: 'kg·m/s',
    dimensionalFormula: '[M L T^{-1}]',
    description: 'If the net external force acting on a system of interacting particles is zero, the total linear momentum of the system remains strictly constant over time.',
    whenToUse: 'Use for all collisions (elastic and inelastic), explosions, gun recoil, and rocket propulsion.',
    validityConditions: 'Requires F_net,ext = 0 (or interaction duration Δt -> 0 so that impulsive internal forces dominate non-impulsive external forces like gravity).',
    restrictions: 'Conservation holds independently along each spatial axis (x, y, z).',
    examInsight: 'Test D: Two blocks with m1 = 2 kg (u1 = 3 m/s) and m2 = 1 kg (u2 = -1 m/s) collide. Initial P = 2(3) + 1(-1) = 5 kg·m/s. If v1 = 1 m/s, then 2(1) + 1(v2) = 5 => v2 = 3 m/s.'
  },
  {
    id: 'f-m4-02',
    chapterId: 'phy_laws_of_motion',
    moduleId: 4,
    moduleTitle: 'Conservation of Linear Momentum',
    entryType: 'rule',
    title: 'Directional Momentum Conservation',
    subtitle: 'Axis-by-Axis Conservation Rule',
    latex: 'F_{\\mathrm{ext}, x} = 0 \\implies P_x = \\text{constant}, \\quad \\text{even if } F_{\\mathrm{ext}, y} \\ne 0',
    plainTextEquation: 'F_ext,x = 0 => Px = constant (even if Fy != 0)',
    searchTerms: ['component momentum conservation', 'directional momentum', 'horizontal momentum conservation'],
    aliases: ['Directional Conservation', 'Axis Momentum'],
    variables: [],
    description: 'Linear momentum is conserved along any specific direction in which the component of external force is zero, regardless of whether forces exist along other axes.',
    whenToUse: 'Crucial for a bullet fired into a block on a smooth floor: vertical gravity/normal forces act, but horizontal external force is zero, so P_x is conserved.',
    validityConditions: 'Floor or contact surface must be frictionless in the direction of conservation.',
    restrictions: 'Never apply momentum conservation along an axis where an unbalanced external force acts.',
    examInsight: 'In projectile explosion mid-air, horizontal momentum P_x is conserved throughout, while vertical momentum P_y changes continuously due to gravity.'
  },
  {
    id: 'f-m4-03',
    chapterId: 'phy_laws_of_motion',
    moduleId: 4,
    moduleTitle: 'Conservation of Linear Momentum',
    entryType: 'formula',
    title: 'Two-Body Recoil Velocity',
    subtitle: 'Mutual Propulsion from Rest',
    latex: 'm_1 \\vec{v}_1 + m_2 \\vec{v}_2 = \\vec{0} \\implies \\vec{v}_1 = -\\frac{m_2}{m_1} \\vec{v}_2',
    plainTextEquation: 'v1 = - (m2 / m1) * v2',
    searchTerms: ['recoil velocity', 'two body recoil', 'gun recoil', 'pushing apart on ice'],
    aliases: ['Recoil Formula', 'Two-Body Separation'],
    variables: [
      { symbol: '\\vec{v}_1', meaning: 'Recoil velocity of body 1', unit: 'm/s' },
      { symbol: '\\vec{v}_2', meaning: 'Velocity of body 2 (projectile/bullet)', unit: 'm/s' },
      { symbol: 'm_1, m_2', meaning: 'Masses of body 1 and body 2', unit: 'kg' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'When two objects initially at rest separate due to internal forces (such as a spring or explosive charge), their velocities are inversely proportional to their masses and directed oppositely.',
    whenToUse: 'Use for gun recoil, skater pushing away on ice, or radioactive nucleus alpha decay.',
    validityConditions: 'Initial total momentum is zero; no horizontal external friction.',
    restrictions: 'The minus sign indicates opposite directional vectors.',
    examInsight: 'Heavier body always receives a smaller velocity: v1/v2 = m2/m1.'
  },
  {
    id: 'f-m4-04',
    chapterId: 'phy_laws_of_motion',
    moduleId: 4,
    moduleTitle: 'Conservation of Linear Momentum',
    entryType: 'formula',
    title: 'Kinetic Energy Partition in Recoil',
    subtitle: 'Inverse Mass Energy Sharing',
    latex: '\\frac{K_1}{K_2} = \\frac{p^2 / (2m_1)}{p^2 / (2m_2)} = \\frac{m_2}{m_1}',
    plainTextEquation: 'K1 / K2 = m2 / m1',
    searchTerms: ['kinetic energy partition', 'recoil kinetic energy', 'energy split explosion', 'p^2 / 2m'],
    aliases: ['Energy Partition Formula', 'Kinetic Energy Ratio in Recoil'],
    variables: [
      { symbol: 'K_1, K_2', meaning: 'Kinetic energies of the two separating bodies', unit: 'J' },
      { symbol: 'm_1, m_2', meaning: 'Masses of the two bodies', unit: 'kg' }
    ],
    siUnit: 'Dimensionless ratio',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'Because both bodies acquire equal magnitude of momentum |p|, their kinetic energies are strictly inversely proportional to their masses.',
    whenToUse: 'Use to find how much explosive energy goes into a bullet versus the recoiling rifle.',
    validityConditions: 'Valid whenever two bodies push apart from rest in an isolated interaction.',
    restrictions: 'Applies to kinetic energy; momentum magnitudes are strictly 1:1 equal.',
    examInsight: 'A light bullet receives almost all the chemical kinetic energy: if M_gun = 100·m_bullet, the bullet gets 99% of the total kinetic energy.'
  },
  {
    id: 'f-m4-05',
    chapterId: 'phy_laws_of_motion',
    moduleId: 4,
    moduleTitle: 'Conservation of Linear Momentum',
    entryType: 'formula',
    title: '2D Completely Inelastic Collision',
    subtitle: 'Coalescence in a Plane',
    latex: '(m_1 + m_2) v_x = m_1 u_{1x} + m_2 u_{2x}, \\qquad (m_1 + m_2) v_y = m_1 u_{1y} + m_2 u_{2y}',
    plainTextEquation: '(m1 + m2)*vx = m1*u1x + m2*u2x; (m1 + m2)*vy = m1*u1y + m2*u2y',
    searchTerms: ['2D inelastic collision', 'sticking collision', 'coalescence', 'two dimensional momentum'],
    aliases: ['Planar Inelastic Collision', 'Coalescence Equations'],
    variables: [
      { symbol: 'v_x, v_y', meaning: 'Components of final combined velocity', unit: 'm/s' },
      { symbol: 'u_{1x}, u_{1y}', meaning: 'Initial velocity components of mass 1', unit: 'm/s' },
      { symbol: 'u_{2x}, u_{2y}', meaning: 'Initial velocity components of mass 2', unit: 'm/s' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'When two particles collide and stick together to form a composite mass (m1 + m2), momentum is conserved independently along both orthogonal plane axes.',
    whenToUse: 'Use for vehicles locking together at an intersection or clay blobs colliding in 2D.',
    validityConditions: 'Isolated system during collision; friction between bodies and ground is negligible during impact.',
    restrictions: 'Kinetic energy is NOT conserved (maximum possible kinetic energy loss occurs).',
    examInsight: 'Final speed is √(vx² + vy²); direction of motion is θ = arctan(vy / vx).'
  },
  {
    id: 'f-m4-06',
    chapterId: 'phy_laws_of_motion',
    moduleId: 4,
    moduleTitle: 'Conservation of Linear Momentum',
    entryType: 'formula',
    title: 'Momentum Transfer Between Interacting Bodies',
    subtitle: 'Mutual Momentum Exchange',
    latex: '\\Delta \\vec{p}_1 = -\\Delta \\vec{p}_2 = \\vec{J}_{12}',
    plainTextEquation: 'delta p1 = - delta p2 = J_12',
    searchTerms: ['momentum transfer', 'mutual impulse', 'delta p1 = -delta p2'],
    aliases: ['Momentum Exchange', 'Action Reaction Impulse'],
    variables: [
      { symbol: '\\Delta\\vec{p}_1', meaning: 'Momentum change of particle 1', unit: 'kg·m/s' },
      { symbol: '\\Delta\\vec{p}_2', meaning: 'Momentum change of particle 2', unit: 'kg·m/s' },
      { symbol: '\\vec{J}_{12}', meaning: 'Impulse delivered to particle 1 by particle 2', unit: 'N·s' }
    ],
    siUnit: 'kg·m/s = N·s',
    dimensionalFormula: '[M L T^{-1}]',
    description: 'In any closed collision, whatever momentum one body loses, the other body gains by exact vector equality, mediated by the mutual contact impulse.',
    whenToUse: 'Use to check consistency of collision solutions or calculate impulse exchanged.',
    validityConditions: 'Valid for all types of collisions (elastic, inelastic, superelastic).',
    restrictions: 'Vector signs must be preserved.',
    examInsight: 'If you know the impulse delivered to one body, you automatically know the impulse on the other by Newton’s third law.'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 05: EQUILIBRIUM OF A PARTICLE
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m5-01',
    chapterId: 'phy_laws_of_motion',
    moduleId: 5,
    moduleTitle: 'Equilibrium of a Particle',
    entryType: 'formula',
    title: 'Translational Equilibrium Vector Condition',
    subtitle: 'Zero Resultant Force on a Particle',
    latex: '\\sum \\vec{F} = \\vec{0} \\iff \\vec{a} = \\vec{0}',
    plainTextEquation: 'sum F = 0 <=> a = 0',
    searchTerms: ['equilibrium of particle', 'translational equilibrium', 'concurrent forces equilibrium', 'sum F = 0'],
    aliases: ['Particle Equilibrium', 'Static Balance'],
    variables: [
      { symbol: '\\sum\\vec{F}', meaning: 'Vector resultant of all forces acting at the particle point', unit: 'N' },
      { symbol: '\\vec{a}', meaning: 'Acceleration of the particle', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'A particle is in translational equilibrium if and only if the vector sum of all concurrent forces acting on it is the null vector.',
    whenToUse: 'Use whenever a knot, hanging weight, or resting body is described as stationary or moving at steady speed.',
    validityConditions: 'Applies strictly to particles (concurrent forces). For extended rigid bodies, rotational equilibrium (Στ = 0) is also required.',
    restrictions: 'Equilibrium means zero acceleration, not necessarily zero velocity (dynamic equilibrium is at constant velocity).',
    examInsight: 'Test J: Two forces F1 = 3î + 4ĵ N and F2 = -3î - 4ĵ N act on a particle. Resultant F_net = 0, so acceleration a = 0 m/s².'
  },
  {
    id: 'f-m5-02',
    chapterId: 'phy_laws_of_motion',
    moduleId: 5,
    moduleTitle: 'Equilibrium of a Particle',
    entryType: 'formula',
    title: 'Cartesian Component Equilibrium Conditions',
    subtitle: '2D & 3D Scalar Equilibrium Equations',
    latex: '\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum F_z = 0',
    plainTextEquation: 'sum Fx = 0, sum Fy = 0, sum Fz = 0',
    searchTerms: ['scalar equilibrium', 'sum Fx 0 sum Fy 0', '2D equilibrium equations'],
    aliases: ['Component Equilibrium', 'Scalar Force Balances'],
    variables: [
      { symbol: '\\sum F_x', meaning: 'Sum of horizontal force components', unit: 'N' },
      { symbol: '\\sum F_y', meaning: 'Sum of vertical force components', unit: 'N' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Resolving concurrent forces into orthogonal axes transforms the vector equilibrium condition into independent scalar equations to solve for unknowns.',
    whenToUse: 'Standard workhorse method for solving static mechanics problems.',
    validityConditions: 'Valid in any chosen Cartesian coordinate orientation.',
    restrictions: 'Ensure coordinate signs (+ and -) are strictly observed according to chosen axes.',
    examInsight: 'Clever choice of coordinate axes (e.g. parallel and perpendicular to an incline) can make an unknown force vanish from one of the equations.'
  },
  {
    id: 'f-m5-03',
    chapterId: 'phy_laws_of_motion',
    moduleId: 5,
    moduleTitle: 'Equilibrium of a Particle',
    entryType: 'rule',
    title: 'Two-Force Collinear Principle',
    subtitle: 'Condition for Balance of Two Forces',
    latex: '\\vec{F}_1 + \\vec{F}_2 = \\vec{0} \\implies \\vec{F}_1 = -\\vec{F}_2 \\quad (|\\vec{F}_1| = |\\vec{F}_2| \\text{ and collinear})',
    plainTextEquation: 'F1 + F2 = 0 => F1 = -F2 (equal magnitude, opposite, collinear)',
    searchTerms: ['two force equilibrium', 'two forces balance', 'collinear forces'],
    aliases: ['Two-Force Principle', 'Collinear Balance'],
    variables: [],
    description: 'If a particle is in equilibrium under the action of only two forces, the two forces must be strictly equal in magnitude, opposite in direction, and share the exact same line of action.',
    whenToUse: 'Use to deduce the direction of tension along a straight two-force member or cable.',
    validityConditions: 'Applies strictly when only two forces act on the body.',
    restrictions: 'If two forces are not collinear, they form a couple and produce rotation.',
    examInsight: 'In a straight light rod or taut rope supporting a load, internal tension must act strictly along the axis of the member.'
  },
  {
    id: 'f-m5-04',
    chapterId: 'phy_laws_of_motion',
    moduleId: 5,
    moduleTitle: 'Equilibrium of a Particle',
    entryType: 'rule',
    title: 'Three Concurrent Forces: Closed Triangle Rule',
    subtitle: 'Geometric Force Polygon for Equilibrium',
    latex: '\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0} \\iff \\text{Vectors form a closed head-to-tail triangle}',
    plainTextEquation: 'F1 + F2 + F3 = 0 <=> vectors form closed triangle',
    searchTerms: ['closed triangle rule', 'force triangle', 'triangle law of equilibrium', 'three concurrent forces'],
    aliases: ['Force Triangle Rule', 'Closed Polygon Equilibrium'],
    variables: [],
    description: 'If three coplanar concurrent forces keep a particle in equilibrium, their vectors represented in magnitude and direction head-to-tail form a completely closed triangle.',
    whenToUse: 'Use for geometric graphical solutions of hanging weights with strings and struts.',
    validityConditions: 'Forces must be coplanar and concurrent.',
    restrictions: 'Any one force must be smaller than the sum of the other two: |F1 - F2| <= F3 <= F1 + F2 (triangle inequality).',
    examInsight: 'If three forces have magnitudes 3 N, 4 N, and 10 N, they CANNOT keep a body in equilibrium because 3 + 4 < 10 (triangle cannot close).'
  },
  {
    id: 'f-m5-05',
    chapterId: 'phy_laws_of_motion',
    moduleId: 5,
    moduleTitle: 'Equilibrium of a Particle',
    entryType: 'formula',
    title: "Lami's Theorem",
    subtitle: 'Sine Rule for Three Coplanar Concurrent Forces in Equilibrium',
    latex: '\\frac{F_1}{\\sin \\alpha} = \\frac{F_2}{\\sin \\beta} = \\frac{F_3}{\\sin \\gamma}',
    plainTextEquation: 'F1 / sin(alpha) = F2 / sin(beta) = F3 / sin(gamma)',
    searchTerms: ["lami's theorem", 'lamis theorem', 'sine rule forces', 'three forces sine rule', 'concurrent equilibrium'],
    aliases: ["Lami's Theorem", 'Force Sine Rule'],
    variables: [
      { symbol: 'F_1, F_2, F_3', meaning: 'Magnitudes of the three concurrent forces in equilibrium', unit: 'N' },
      { symbol: '\\alpha', meaning: 'Angle between forces F_2 and F_3', unit: 'rad or deg' },
      { symbol: '\\beta', meaning: 'Angle between forces F_1 and F_3', unit: 'rad or deg' },
      { symbol: '\\gamma', meaning: 'Angle between forces F_1 and F_2', unit: 'rad or deg' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'If three coplanar forces acting at a point keep it in equilibrium, each force is directly proportional to the sine of the angle between the other two forces.',
    whenToUse: 'Extremely fast method to find unknown string tensions at a knot without resolving into x and y components.',
    validityConditions: 'Strictly valid only for THREE coplanar, concurrent forces in complete equilibrium.',
    restrictions: 'Do not use if there are 4 or more forces, or if the particle is accelerating.',
    examInsight: 'Angles α, β, γ must sum to 360°. Always identify the angle OPPOSITE to each force vector.'
  },
  {
    id: 'f-m5-06',
    chapterId: 'phy_laws_of_motion',
    moduleId: 5,
    moduleTitle: 'Equilibrium of a Particle',
    entryType: 'formula',
    title: 'Symmetrical Two-Cable Suspension',
    subtitle: 'Tension Divergence with Sag Angle',
    latex: '2 T \\sin \\theta = mg \\implies T = \\frac{mg}{2 \\sin \\theta}',
    plainTextEquation: 'T = mg / (2 * sin(theta))',
    searchTerms: ['symmetrical suspension', 'cable tension', 'sag angle', 'tightrope tension', 'hanging load tension'],
    aliases: ['Suspension Cable Tension', 'Tightrope Formula'],
    variables: [
      { symbol: 'T', meaning: 'Tension in each symmetrical cable', unit: 'N' },
      { symbol: 'm', meaning: 'Mass of the suspended load', unit: 'kg' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' },
      { symbol: '\\theta', meaning: 'Angle made by cable with the horizontal', unit: 'deg' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'When a mass is suspended symmetrically between two identical cables at angle θ to the horizontal, vertical equilibrium dictates that upward components balance gravity.',
    whenToUse: 'Use for clotheslines, tightropes, traffic lights, and hammock tensions.',
    validityConditions: 'Symmetrical cable geometry and static equilibrium.',
    restrictions: 'As θ -> 0 (cable pulled perfectly horizontal), sin θ -> 0 and T -> infinity!',
    examInsight: 'It is physically IMPOSSIBLE to stretch a horizontal wire completely straight (θ = 0) under any non-zero load, because infinite tension would be required.'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 06: COMMON FORCES IN MECHANICS & FRICTION
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m6-01',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Gravitational Force (Weight)',
    subtitle: 'Near-Earth Downward Body Force',
    latex: '\\vec{W} = m \\vec{g}',
    plainTextEquation: 'W = m * g',
    searchTerms: ['weight', 'gravity force', 'W = mg', 'downward gravity'],
    aliases: ['Weight Force', 'Force of Gravity'],
    variables: [
      { symbol: '\\vec{W}', meaning: 'Weight vector directed towards Earth center', unit: 'N' },
      { symbol: 'm', meaning: 'Inertial mass of the body', unit: 'kg' },
      { symbol: '\\vec{g}', meaning: 'Local gravitational field acceleration', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'The gravitational force exerted on an object by the Earth, always acting vertically downward through its center of gravity.',
    whenToUse: 'Present in every mechanics free-body diagram near Earth’s surface.',
    validityConditions: 'Valid near Earth surface where g ≈ 9.8 or 10 m/s².',
    restrictions: 'Weight is a force (N), mass is an intrinsic property (kg). Weight varies with location; mass does not.',
    examInsight: 'On the Moon where g_moon ≈ g/6, an astronaut’s mass remains unchanged, but their weight is 1/6th of their Earth weight.'
  },
  {
    id: 'f-m6-02',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Normal Contact Force on Flat Ground',
    subtitle: 'Perpendicular Surface Reaction',
    latex: 'N = mg \\quad (\\text{flat horizontal surface, no vertical acceleration})',
    plainTextEquation: 'N = mg',
    searchTerms: ['normal force', 'normal reaction', 'N = mg', 'surface reaction'],
    aliases: ['Normal Reaction (Flat)', 'Normal Force'],
    variables: [
      { symbol: 'N', meaning: 'Normal force perpendicular to contact surface', unit: 'N' },
      { symbol: 'm', meaning: 'Mass of the resting body', unit: 'kg' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'The contact reaction force exerted by a surface perpendicular to itself, preventing the body from penetrating the surface.',
    whenToUse: 'Use for resting or horizontally sliding blocks on flat ground.',
    validityConditions: 'Valid ONLY when surface is horizontal, no other vertical forces act, and vertical acceleration is zero.',
    restrictions: 'Normal force is NOT automatically mg! It adjusts to balance perpendicular loads.',
    examInsight: 'If you pull upward on the block with force F_y, normal force becomes N = mg - F_y. If F_y >= mg, N = 0 and block loses contact.'
  },
  {
    id: 'f-m6-03',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Normal Contact Force on an Inclined Plane',
    subtitle: 'Perpendicular Component Balance',
    latex: 'N = mg \\cos \\theta',
    plainTextEquation: 'N = mg * cos(theta)',
    searchTerms: ['normal force incline', 'N = mg cos theta', 'incline normal reaction'],
    aliases: ['Inclined Plane Normal Force', 'N on Incline'],
    variables: [
      { symbol: 'N', meaning: 'Normal reaction perpendicular to the incline', unit: 'N' },
      { symbol: '\\theta', meaning: 'Angle of the incline with the horizontal', unit: 'deg' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'On an incline, gravity decomposes into perpendicular (mg cos θ) and parallel (mg sin θ) components. The normal force balances the perpendicular component.',
    whenToUse: 'Use on any inclined plane problem to compute normal force and maximum friction.',
    validityConditions: 'No acceleration perpendicular to the incline surface.',
    restrictions: 'As incline angle θ increases, cos θ decreases, so normal force drops. At θ = 90° (vertical wall), N = 0.',
    examInsight: 'Test F: For m = 5 kg, θ = 30°, g = 10 m/s², N = 5 × 10 × cos(30°) = 50 × (√3/2) = 25√3 ≈ 43.3 N.'
  },
  {
    id: 'f-m6-04',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Apparent Weight in an Accelerating Elevator',
    subtitle: 'Vertical Frame Normal Force',
    latex: 'N = m(g \\pm a) \\quad (+ \\text{ for upward acceleration, } - \\text{ for downward acceleration})',
    plainTextEquation: 'N = m*(g + a) [upward accel], N = m*(g - a) [downward accel]',
    searchTerms: ['elevator apparent weight', 'scale reading in elevator', 'N = m(g+a)', 'N = m(g-a)', 'pseudo force elevator'],
    aliases: ['Elevator Apparent Weight', 'Scale Reading'],
    variables: [
      { symbol: 'N', meaning: 'Normal force exerted by the scale / floor (apparent weight)', unit: 'N' },
      { symbol: 'a', meaning: 'Magnitude of vertical acceleration of the elevator', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'A scale measures the normal reaction force N. When the elevator accelerates upward, N increases; when it accelerates downward, N decreases.',
    whenToUse: 'Use for weighing scales, spring balances, or tension in an accelerating lift.',
    validityConditions: '1D vertical acceleration.',
    restrictions: 'Upward acceleration can mean speeding up upward OR slowing down downward (both have upward acceleration vector).',
    examInsight: 'In free fall (a = g downward), apparent weight N = m(g - g) = 0: true weightlessness occurs.'
  },
  {
    id: 'f-m6-05',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'rule',
    title: 'Tension in an Ideal Massless String',
    subtitle: 'Uniform Transmission of Pulling Force',
    latex: 'T_1 = T_2 = T \\quad (\\text{uniform along massless, frictionless string})',
    plainTextEquation: 'T is constant throughout ideal string',
    searchTerms: ['tension ideal string', 'massless string', 'uniform tension', 'string tension rules'],
    aliases: ['Ideal String Rule', 'Tension Transmission'],
    variables: [
      { symbol: 'T', meaning: 'Internal tensile force pulling away from attached bodies', unit: 'N' }
    ],
    description: 'An ideal string is massless and unstretchable. It can only pull (never push), and tension is strictly identical at every point along its entire length, even around frictionless massless pulleys.',
    whenToUse: 'Apply to pulleys, Atwood machines, and connected block systems.',
    validityConditions: 'Valid when string mass is negligible and pulleys are frictionless and massless.',
    restrictions: 'If the string has mass m_s, tension varies along the string: T(x) decreases towards the trailing end.',
    examInsight: 'Tension always pulls AWAY from the object under analysis at the point of attachment.'
  },
  {
    id: 'f-m6-06',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: "Hooke's Law for Ideal Elastic Spring",
    subtitle: 'Linear Restoring Spring Force',
    latex: '\\vec{F}_s = -k \\vec{x}, \\qquad |F_s| = k |\\Delta x|',
    plainTextEquation: 'Fs = -k * x',
    searchTerms: ["hooke's law", 'spring force', 'restoring force', 'F = -kx', 'spring constant'],
    aliases: ["Hooke's Law", 'Spring Restoring Force'],
    variables: [
      { symbol: '\\vec{F}_s', meaning: 'Restoring force exerted BY the spring on the attached mass', unit: 'N' },
      { symbol: 'k', meaning: 'Spring constant (stiffness)', unit: 'N/m' },
      { symbol: '\\vec{x}', meaning: 'Displacement from relaxed equilibrium length', unit: 'm' }
    ],
    siUnit: 'N (Newton); k is in N/m',
    dimensionalFormula: '[M T^{-2}] for spring constant k',
    description: 'An ideal spring exerts a restoring force directly proportional to its displacement from natural length, always pointing towards the relaxed position.',
    whenToUse: 'Use for spring balances, oscillators, and shock absorbers within elastic limits.',
    validityConditions: 'Valid within the proportional elastic limit of the spring.',
    restrictions: 'The negative sign indicates that force opposes the displacement vector.',
    examInsight: 'Spring force cannot change discontinuously: a spring stretched by x continues to exert k·x immediately after a string is cut.'
  },
  {
    id: 'f-m6-07',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Springs in Series Combination',
    subtitle: 'Equivalent Stiffness for End-to-End Springs',
    latex: '\\frac{1}{k_{\\mathrm{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2} \\implies k_{\\mathrm{eq}} = \\frac{k_1 k_2}{k_1 + k_2}',
    plainTextEquation: '1/k_eq = 1/k1 + 1/k2 => k_eq = (k1 * k2) / (k1 + k2)',
    searchTerms: ['springs in series', 'series spring constant', 'equivalent stiffness series'],
    aliases: ['Series Springs Formula', 'Equivalent Spring (Series)'],
    variables: [
      { symbol: 'k_{\\mathrm{eq}}', meaning: 'Equivalent spring constant of the series combination', unit: 'N/m' },
      { symbol: 'k_1, k_2', meaning: 'Individual spring constants', unit: 'N/m' }
    ],
    siUnit: 'N/m',
    dimensionalFormula: '[M T^{-2}]',
    description: 'When springs are connected end-to-end, each carries the identical tension force while displacements add up, making the combination softer than either spring alone.',
    whenToUse: 'Use when two or more springs are chained in line.',
    validityConditions: 'Massless ideal springs.',
    restrictions: 'Equivalent stiffness k_eq is always smaller than the smallest individual spring constant.',
    examInsight: 'Analogous to capacitors in series or resistors in parallel.'
  },
  {
    id: 'f-m6-08',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Springs in Parallel Combination',
    subtitle: 'Equivalent Stiffness for Side-by-Side Springs',
    latex: 'k_{\\mathrm{eq}} = k_1 + k_2',
    plainTextEquation: 'k_eq = k1 + k2',
    searchTerms: ['springs in parallel', 'parallel spring constant', 'equivalent stiffness parallel'],
    aliases: ['Parallel Springs Formula', 'Equivalent Spring (Parallel)'],
    variables: [
      { symbol: 'k_{\\mathrm{eq}}', meaning: 'Equivalent spring constant of parallel combination', unit: 'N/m' },
      { symbol: 'k_1, k_2', meaning: 'Individual spring constants', unit: 'N/m' }
    ],
    siUnit: 'N/m',
    dimensionalFormula: '[M T^{-2}]',
    description: 'When springs are mounted side-by-side between the same two rigid supports, both experience identical extension and their restoring forces add directly.',
    whenToUse: 'Use when a load is suspended from multiple parallel springs.',
    validityConditions: 'Both springs undergo the exact same displacement.',
    restrictions: 'Stiffness adds directly: the combination is stiffer than any individual spring.',
    examInsight: 'If a body is between two horizontal walls with spring k1 on left and k2 on right, displacing the body extends one and compresses the other; both push back in the same direction, so they act IN PARALLEL: k_eq = k1 + k2!'
  },
  {
    id: 'f-m6-09',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Cutting a Spring (Length-Stiffness Invariance)',
    subtitle: 'Inverse Relation with Unstretched Length',
    latex: 'k \\cdot L = \\text{constant} \\implies k_1 = k \\frac{L}{L_1} = k \\frac{m+n}{m}',
    plainTextEquation: 'k * L = const; if cut in ratio m:n, k1 = k*(m+n)/m, k2 = k*(m+n)/n',
    searchTerms: ['cutting a spring', 'spring cut into parts', 'stiffness length relation', 'k L = constant'],
    aliases: ['Spring Cutting Law', 'Length Stiffness Law'],
    variables: [
      { symbol: 'k', meaning: 'Original spring constant', unit: 'N/m' },
      { symbol: 'L', meaning: 'Original natural length', unit: 'm' },
      { symbol: 'k_1', meaning: 'Stiffness of the cut section of length L1', unit: 'N/m' }
    ],
    siUnit: 'N/m',
    dimensionalFormula: '[M T^{-2}]',
    description: 'The product of a spring’s stiffness and its natural length is an invariant material property (k · L = constant). Shorter springs are stiffer.',
    whenToUse: 'Use when an exam question cuts a spring into parts of given length ratio m : n.',
    validityConditions: 'Uniform spring material and wire diameter.',
    restrictions: 'Cutting in half doubles the spring constant (k_half = 2k).',
    examInsight: 'If a spring of constant k is cut into two pieces in ratio 1:2, the smaller piece has k1 = 3k and the larger piece has k2 = 1.5k.'
  },
  {
    id: 'f-m6-10',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Static Friction Inequality (Self-Adjusting)',
    subtitle: 'Adaptive Frictional Response Up to Limiting Value',
    latex: '|f_s| \\le f_{s, \\max} = \\mu_s N',
    plainTextEquation: '|f_s| <= f_{s,max} = mu_s * N',
    searchTerms: ['static friction', 'self adjusting friction', 'limiting friction', 'friction inequality', 'fs <= mu_s N'],
    aliases: ['Static Friction Law', 'Self-Adjusting Friction'],
    variables: [
      { symbol: 'f_s', meaning: 'Actual static friction force preventing relative motion', unit: 'N' },
      { symbol: 'f_{s, \\max}', meaning: 'Maximum possible static friction (limiting friction)', unit: 'N' },
      { symbol: '\\mu_s', meaning: 'Coefficient of static friction (dimensionless)', unit: '-' },
      { symbol: 'N', meaning: 'Normal contact force', unit: 'N' }
    ],
    siUnit: 'N (Newton); μ_s is dimensionless',
    dimensionalFormula: '[M L T^{-2}] for f_s; [M^0 L^0 T^0] for μ_s',
    description: 'Static friction is an adaptive, self-adjusting tangential force that matches the applied tangential load exactly in magnitude and opposes impending motion, up to a maximum limit f_s,max = μ_s N.',
    whenToUse: 'Use to verify whether an applied force will cause slipping or remain at rest.',
    validityConditions: 'Surfaces in contact without relative sliding.',
    restrictions: 'Static friction is NOT always equal to μ_s N! It only equals μ_s N at impending slip.',
    examInsight: 'Test E: If N = 50 N, μ_s = 0.4, then f_s,max = 20 N. If applied horizontal force F = 12 N, the actual static friction is EXACTLY 12 N (not 20 N!). Block remains at rest with a = 0.'
  },
  {
    id: 'f-m6-11',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Limiting Friction Threshold',
    subtitle: 'Maximum Static Resistance Before Impending Motion',
    latex: 'f_{s, \\max} = \\mu_s N',
    plainTextEquation: 'f_s,max = mu_s * N',
    searchTerms: ['limiting friction', 'maximum static friction', 'impending motion threshold', 'mu_s N'],
    aliases: ['Limiting Friction Formula', 'Max Static Friction'],
    variables: [
      { symbol: 'f_{s, \\max}', meaning: 'Limiting friction force', unit: 'N' },
      { symbol: '\\mu_s', meaning: 'Coefficient of static friction', unit: '-' },
      { symbol: 'N', meaning: 'Normal force', unit: 'N' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'The maximum static frictional resistance that two contacting surfaces can develop before slipping initiates.',
    whenToUse: 'Use when a question states: "block is on the verge of slipping" or "find minimum force to start motion".',
    validityConditions: 'Valid right at the transition point between rest and impending relative motion.',
    restrictions: 'Independent of apparent area of contact within ordinary macroscopic limits.',
    examInsight: 'If applied tangential force F exceeds f_s,max by any infinitesimal amount, the surfaces slip and friction drops abruptly to kinetic friction f_k.'
  },
  {
    id: 'f-m6-12',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Kinetic (Sliding) Friction Law',
    subtitle: 'Constant Dissipative Contact Force During Sliding',
    latex: 'f_k = \\mu_k N \\quad (\\mu_k \\le \\mu_s)',
    plainTextEquation: 'f_k = mu_k * N (mu_k <= mu_s)',
    searchTerms: ['kinetic friction', 'sliding friction', 'fk = mu_k N', 'coefficient of kinetic friction'],
    aliases: ['Kinetic Friction Law', 'Sliding Friction Formula'],
    variables: [
      { symbol: 'f_k', meaning: 'Kinetic friction force opposing relative sliding', unit: 'N' },
      { symbol: '\\mu_k', meaning: 'Coefficient of kinetic friction (typically 0.1 to 0.8)', unit: '-' },
      { symbol: 'N', meaning: 'Normal reaction force', unit: 'N' }
    ],
    siUnit: 'N (Newton); μ_k is dimensionless',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Once relative sliding begins, the friction force assumes an approximately constant magnitude f_k = μ_k N directed strictly opposite to the relative velocity vector of the contact surfaces.',
    whenToUse: 'Use whenever bodies are actively sliding against each other.',
    validityConditions: 'Active relative motion at the contact interface; moderate relative speeds.',
    restrictions: 'Direction of f_k is strictly OPPOSITE to relative velocity between the surfaces, NOT necessarily opposite to ground velocity!',
    examInsight: 'μ_k is almost universally smaller than μ_s because once asperities are in motion, microscopic cold welds have less time to form.'
  },
  {
    id: 'f-m6-13',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Angle of Friction',
    subtitle: 'Cone of Friction Tangent Relation',
    latex: '\\tan \\lambda = \\frac{f_{s, \\max}}{N} = \\mu_s \\implies \\lambda = \\arctan(\\mu_s)',
    plainTextEquation: 'tan(lambda) = f_s,max / N = mu_s => lambda = arctan(mu_s)',
    searchTerms: ['angle of friction', 'friction cone', 'tan lambda = mu_s', 'resultant contact angle'],
    aliases: ['Angle of Friction Formula', 'Friction Cone Angle'],
    variables: [
      { symbol: '\\lambda', meaning: 'Angle of friction', unit: 'rad or deg' },
      { symbol: '\\mu_s', meaning: 'Static friction coefficient', unit: '-' }
    ],
    siUnit: 'Degrees / Radians',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'The maximum angle that the total contact force R (vector resultant of normal reaction N and limiting friction f_s,max) makes with the normal to the contact plane.',
    whenToUse: 'Use in geometric mechanics problems or when finding the optimum pulling angle.',
    validityConditions: 'At the verge of impending motion.',
    restrictions: 'As long as the total contact reaction falls inside the friction cone of half-angle λ, no slip can occur.',
    examInsight: 'The angle of friction λ is mathematically identical to the angle of repose θ_r for the same pair of surfaces.'
  },
  {
    id: 'f-m6-14',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Total Contact Force (Resultant of N and f)',
    subtitle: 'Vector Composition of Normal and Tangential Reactions',
    latex: 'R_{\\mathrm{contact}} = \\sqrt{N^2 + f^2}, \\qquad R_{\\max} = N \\sqrt{1 + \\mu_s^2}',
    plainTextEquation: 'R_contact = sqrt(N^2 + f^2), R_max = N * sqrt(1 + mu_s^2)',
    searchTerms: ['total contact force', 'resultant reaction', 'R = sqrt(N^2 + f^2)', 'contact reaction magnitude'],
    aliases: ['Contact Force Resultant', 'Surface Reaction Magnitude'],
    variables: [
      { symbol: 'R_{\\mathrm{contact}}', meaning: 'Total reaction force exerted by surface', unit: 'N' },
      { symbol: 'N', meaning: 'Normal force component', unit: 'N' },
      { symbol: 'f', meaning: 'Friction force component (static or kinetic)', unit: 'N' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Surface contact consists of two orthogonal components: normal force N (perpendicular) and friction f (tangential). The total contact force is their Pythagorean vector sum.',
    whenToUse: 'Use when a question asks for "the force exerted BY the floor ON the block" (which means R, not just N!).',
    validityConditions: 'Universal for all dry surface contacts.',
    restrictions: 'Do not confuse total contact force R with normal force N. N is only the normal component.',
    examInsight: 'IISER frequently traps students by asking for the force exerted by the surface on a resting block: if F_applied = 12 N and N = 50 N, R = √(50² + 12²) ≈ 51.4 N, not 50 N!'
  },
  {
    id: 'f-m6-15',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Angle of Repose on Incline',
    subtitle: 'Critical Incline Angle for Spontaneous Sliding',
    latex: '\\tan \\theta_r = \\mu_s \\implies \\theta_r = \\arctan(\\mu_s)',
    plainTextEquation: 'tan(theta_r) = mu_s => theta_r = arctan(mu_s)',
    searchTerms: ['angle of repose', 'critical incline angle', 'tan theta = mu_s', 'sliding threshold incline'],
    aliases: ['Angle of Repose', 'Critical Sliding Angle'],
    variables: [
      { symbol: '\\theta_r', meaning: 'Angle of repose', unit: 'deg' },
      { symbol: '\\mu_s', meaning: 'Coefficient of static friction between block and incline', unit: '-' }
    ],
    siUnit: 'Degrees / Radians',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'The maximum angle of an inclined plane with the horizontal at which a body placed on it remains at rest without sliding down under its own weight.',
    whenToUse: 'Use to quickly determine whether a block on an incline slides spontaneously: if θ <= θ_r, it stays at rest; if θ > θ_r, it accelerates downward.',
    validityConditions: 'Block subject only to gravity, normal force, and friction (no extra applied forces).',
    restrictions: 'Mass of the block cancels out completely: angle of repose is independent of block mass.',
    examInsight: 'If θ <= θ_r, static friction is f_s = mg sin θ (NOT μ_s mg cos θ). Friction only reaches μ_s mg cos θ when θ = θ_r.'
  },
  {
    id: 'f-m6-16',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Acceleration on a Smooth Incline',
    subtitle: 'Frictionless Gravitational Acceleration',
    latex: 'a = g \\sin \\theta',
    plainTextEquation: 'a = g * sin(theta)',
    searchTerms: ['acceleration smooth incline', 'frictionless incline', 'a = g sin theta', 'ramp acceleration'],
    aliases: ['Smooth Ramp Acceleration', 'Frictionless Incline Formula'],
    variables: [
      { symbol: 'a', meaning: 'Acceleration down the incline', unit: 'm/s²' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' },
      { symbol: '\\theta', meaning: 'Incline angle with horizontal', unit: 'deg' }
    ],
    siUnit: 'm/s²',
    dimensionalFormula: '[L T^{-2}]',
    description: 'On a smooth frictionless incline, only the component of gravity parallel to the incline produces acceleration.',
    whenToUse: 'Use as the frictionless baseline for ramp kinematics.',
    validityConditions: 'Smooth surface (μ = 0).',
    restrictions: 'Independent of mass: all frictionless blocks accelerate down the same incline at identical rates.',
    examInsight: 'At θ = 90°, a = g sin(90°) = g (free fall); at θ = 0°, a = 0 (horizontal plane).'
  },
  {
    id: 'f-m6-17',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Acceleration on a Rough Incline (Sliding Down)',
    subtitle: 'Net Acceleration Against Kinetic Friction',
    latex: 'a_{\\mathrm{down}} = g(\\sin \\theta - \\mu_k \\cos \\theta) \\quad (\\text{for } \\tan \\theta > \\mu_k)',
    plainTextEquation: 'a_down = g*(sin(theta) - mu_k * cos(theta))',
    searchTerms: ['acceleration rough incline', 'sliding down incline', 'a = g(sin theta - mu cos theta)', 'rough ramp'],
    aliases: ['Rough Incline Downward Acceleration', 'Down-Ramp Acceleration'],
    variables: [
      { symbol: 'a_{\\mathrm{down}}', meaning: 'Acceleration down the slope', unit: 'm/s²' },
      { symbol: '\\mu_k', meaning: 'Coefficient of kinetic friction', unit: '-' }
    ],
    siUnit: 'm/s²',
    dimensionalFormula: '[L T^{-2}]',
    description: 'As a block slides down, parallel gravity mg sin θ pulls it down while kinetic friction f_k = μ_k mg cos θ resists upward along the slope.',
    whenToUse: 'Use for any block moving downward on a rough incline.',
    validityConditions: 'Block is already moving downward (relative velocity down the slope).',
    restrictions: 'If tan θ < μ_k, acceleration down is zero (block slows down and stops).',
    examInsight: 'Test F: For m = 5 kg, θ = 30°, g = 10 m/s², μ_k = 0.2: a = 10(sin 30° - 0.2 cos 30°) = 10(0.5 - 0.2 × 0.8660) = 10(0.5 - 0.1732) = 3.268 m/s².'
  },
  {
    id: 'f-m6-18',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Retardation on Rough Incline (Projected Upward)',
    subtitle: 'Cumulative Retarding Forces',
    latex: 'a_{\\mathrm{up}} = -g(\\sin \\theta + \\mu_k \\cos \\theta)',
    plainTextEquation: 'a_up = - g*(sin(theta) + mu_k * cos(theta))',
    searchTerms: ['projected up rough incline', 'sliding up ramp', 'retardation up incline', 'a = -g(sin + mu cos)'],
    aliases: ['Up-Ramp Retardation', 'Ascent Acceleration Incline'],
    variables: [
      { symbol: 'a_{\\mathrm{up}}', meaning: 'Deceleration while moving up the slope', unit: 'm/s²' }
    ],
    siUnit: 'm/s²',
    dimensionalFormula: '[L T^{-2}]',
    description: 'When projected upward, both parallel gravity (mg sin θ) and kinetic friction (f_k = μ_k mg cos θ) point down the slope, decelerating the block rapidly.',
    whenToUse: 'Use to calculate stopping distance or ascent time of a block launched up an incline.',
    validityConditions: 'Block is actively moving up the slope.',
    restrictions: 'Retardation going up is STRICTLY GREATER than acceleration coming down, because friction and gravity assist each other going up.',
    examInsight: 'Because |a_up| > |a_down|, time of ascent is always SHORTER than time of descent: t_up < t_down!'
  },
  {
    id: 'f-m6-19',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Ratio of Sliding Times (Rough vs Smooth Incline)',
    subtitle: 'Classic IISER Friction Determination Problem',
    latex: '\\frac{t_{\\mathrm{rough}}}{t_{\\mathrm{smooth}}} = \\eta = \\sqrt{\\frac{\\sin \\theta}{\\sin \\theta - \\mu_k \\cos \\theta}} \\implies \\mu_k = \\tan \\theta \\left(1 - \\frac{1}{\\eta^2}\\right)',
    plainTextEquation: 't_rough / t_smooth = eta => mu_k = tan(theta) * (1 - 1/eta^2)',
    searchTerms: ['time ratio rough smooth', 't_rough / t_smooth', 'mu_k = tan theta (1 - 1/n^2)', 'n times longer'],
    aliases: ['Time Ratio Formula', 'Incline Friction Formula'],
    variables: [
      { symbol: '\\eta', meaning: 'Ratio of descent time on rough incline to that on smooth incline of same length', unit: '-' },
      { symbol: '\\mu_k', meaning: 'Coefficient of kinetic friction', unit: '-' },
      { symbol: '\\theta', meaning: 'Incline angle', unit: 'deg' }
    ],
    siUnit: 'Dimensionless',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'For equal incline lengths s, s = 0.5 a t², so time is inversely proportional to √a. This directly yields the kinetic friction coefficient from the time dilation factor η.',
    whenToUse: 'Use immediately whenever an exam question states: "A block takes n times longer to slide down a rough incline than a smooth one of identical length."',
    validityConditions: 'Both inclines have identical length s and inclination θ; initial velocity u = 0.',
    restrictions: 'η must be > 1.',
    examInsight: 'If a block takes twice as long (η = 2) on a 45° incline, then μ_k = tan(45°) × (1 - 1/4) = 1 × 0.75 = 0.75.'
  },
  {
    id: 'f-m6-20',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Minimum Pulling Force at an Optimum Angle',
    subtitle: 'Pulling vs Pushing on a Rough Floor',
    latex: 'F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}} \\quad \\text{at an angle } \\theta = \\arctan(\\mu_s) = \\lambda',
    plainTextEquation: 'F_min = (mu_s * m * g) / sqrt(1 + mu_s^2) at theta = arctan(mu_s)',
    searchTerms: ['minimum pulling force', 'optimum angle to pull', 'pulling easier than pushing', 'F_min rough floor'],
    aliases: ['Minimum Pulling Force', 'Optimum Pull Angle'],
    variables: [
      { symbol: 'F_{\\min}', meaning: 'Minimum force magnitude required to initiate motion', unit: 'N' },
      { symbol: '\\theta', meaning: 'Optimum angle of pull with the horizontal', unit: 'deg' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Pulling upward at an angle θ decreases normal reaction (N = mg - F sin θ), reducing limiting friction. The minimum force occurs when the pull direction matches the angle of friction λ.',
    whenToUse: 'Use to find the easiest way to slide a heavy trunk across a floor.',
    validityConditions: 'Horizontal rough surface with static friction coefficient μ_s.',
    restrictions: 'Pushing downward at angle θ INCREASES normal force (N = mg + F sin θ), increasing friction; hence, pulling is always easier than pushing.',
    examInsight: 'Pushing can even lead to jamming if tan θ > 1/μ_s: no amount of push force can move the block!'
  },
  {
    id: 'f-m6-21',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Connected Blocks in Contact (Horizontal Push)',
    subtitle: 'System Acceleration and Contact Reaction',
    latex: 'a = \\frac{F}{m_1 + m_2}, \\qquad N_{\\mathrm{contact}} = \\frac{m_2}{m_1 + m_2} F',
    plainTextEquation: 'a = F / (m1 + m2), N_contact = [m2 / (m1 + m2)] * F',
    searchTerms: ['blocks in contact', 'contact force between blocks', 'pushing two blocks', 'connected bodies in contact'],
    aliases: ['Blocks in Contact Formula', 'Contact Normal Force'],
    variables: [
      { symbol: 'a', meaning: 'Common acceleration of both blocks', unit: 'm/s²' },
      { symbol: 'N_{\\mathrm{contact}}', meaning: 'Normal force at the interface between block 1 and block 2', unit: 'N' },
      { symbol: 'F', meaning: 'External force pushing on block 1 towards block 2', unit: 'N' }
    ],
    siUnit: 'm/s² for a, N for N_contact',
    dimensionalFormula: '[L T^{-2}] for a, [M L T^{-2}] for N_contact',
    description: 'When force F pushes block 1 against block 2 on a smooth surface, the entire mass accelerates together. The interface contact force N_contact accelerates only block 2.',
    whenToUse: 'Use for series of blocks pushed along a smooth table.',
    validityConditions: 'Blocks remain in contact; smooth surface.',
    restrictions: 'If force F is applied to block 2 instead, N_contact becomes [m1/(m1+m2)]F, which is different unless m1 = m2!',
    examInsight: 'Contact force is proportional to the trailing mass being accelerated forward.'
  },
  {
    id: 'f-m6-22',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Connected Blocks with String (Horizontal Pull)',
    subtitle: 'Common Acceleration and String Tension',
    latex: 'a = \\frac{F}{m_1 + m_2}, \\qquad T = \\frac{m_1}{m_1 + m_2} F',
    plainTextEquation: 'a = F / (m1 + m2), T = [m1 / (m1 + m2)] * F',
    searchTerms: ['blocks connected by string', 'string tension connected blocks', 'pulling blocks', 'horizontal string tension'],
    aliases: ['Tethered Blocks Formula', 'Connecting String Tension'],
    variables: [
      { symbol: 'a', meaning: 'Common acceleration', unit: 'm/s²' },
      { symbol: 'T', meaning: 'Tension in connecting string', unit: 'N' },
      { symbol: 'F', meaning: 'External pulling force on leading block m2', unit: 'N' },
      { symbol: 'm_1', meaning: 'Trailing mass being pulled by the string', unit: 'kg' }
    ],
    siUnit: 'N for T, m/s² for a',
    dimensionalFormula: '[M L T^{-2}] for T',
    description: 'The string tension T accelerates only the trailing mass m1: T = m1 · a = m1 · [F / (m1 + m2)].',
    whenToUse: 'Use for train carriages or connected weights pulled on a smooth surface.',
    validityConditions: 'Inextensible massless string; smooth horizontal surface.',
    restrictions: 'If friction μ exists on both blocks, a = [F - μ(m1+m2)g]/(m1+m2), but internal tension remains T = [m1/(m1+m2)]F.',
    examInsight: 'Notice that friction does not alter the tension in the connecting string as long as both blocks have the same friction coefficient μ!'
  },
  {
    id: 'f-m6-23',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Ideal Atwood Machine',
    subtitle: 'Classic Pulley System Dynamics',
    latex: 'a = \\frac{m_2 - m_1}{m_1 + m_2} g, \\qquad T = \\frac{2 m_1 m_2}{m_1 + m_2} g, \\qquad F_{\\mathrm{support}} = \\frac{4 m_1 m_2}{m_1 + m_2} g',
    plainTextEquation: 'a = [(m2 - m1)/(m1 + m2)]*g, T = [2*m1*m2/(m1 + m2)]*g, F_support = 2T',
    searchTerms: ['atwood machine', 'pulley acceleration', 'pulley tension', 'two masses on pulley', 'atwood support force'],
    aliases: ['Atwood Machine Formulas', 'Simple Pulley System'],
    variables: [
      { symbol: 'a', meaning: 'Acceleration of both masses (m2 downwards, m1 upwards, assuming m2 > m1)', unit: 'm/s²' },
      { symbol: 'T', meaning: 'Tension in the supporting string', unit: 'N' },
      { symbol: 'F_{\\mathrm{support}}', meaning: 'Total downward force on the pulley axle (support force)', unit: 'N' },
      { symbol: 'm_1, m_2', meaning: 'Hanging masses', unit: 'kg' }
    ],
    siUnit: 'm/s² for a, N for T and F_support',
    dimensionalFormula: '[L T^{-2}] for a, [M L T^{-2}] for T',
    description: 'Two unequal masses suspended over a frictionless, massless fixed pulley. The heavier mass accelerates downward while the lighter accelerates upward with equal acceleration.',
    whenToUse: 'Standard question type in IISER IAT mechanics.',
    validityConditions: 'Massless, inextensible string; massless, frictionless pulley.',
    restrictions: 'T is STRICTLY LESS than m2 g and STRICTLY GREATER than m1 g: m1 g < T < m2 g.',
    examInsight: 'Surprising result: Support force F_support = 2T = 4m1m2/(m1+m2)g is strictly LESS than the total static weight (m1+m2)g! When released, the center of mass accelerates downward.'
  },
  {
    id: 'f-m6-24',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Modified Atwood Machine (Table and Hanging Mass)',
    subtitle: 'Horizontal Block with Hanging Counterweight',
    latex: 'a = \\frac{m_2 - \\mu_k m_1}{m_1 + m_2} g, \\qquad T = \\frac{m_1 m_2 (1 + \\mu_k)}{m_1 + m_2} g',
    plainTextEquation: 'a = [(m2 - mu_k*m1)/(m1 + m2)]*g, T = [m1*m2*(1 + mu_k)/(m1 + m2)]*g',
    searchTerms: ['modified atwood machine', 'table pulley problem', 'hanging mass horizontal block', 'rough table pulley'],
    aliases: ['Modified Atwood System', 'Table Pulley Formulas'],
    variables: [
      { symbol: 'm_1', meaning: 'Mass on the horizontal table', unit: 'kg' },
      { symbol: 'm_2', meaning: 'Hanging mass', unit: 'kg' },
      { symbol: '\\mu_k', meaning: 'Kinetic friction on table (set μ_k = 0 for smooth table)', unit: '-' }
    ],
    siUnit: 'm/s² for a, N for T',
    dimensionalFormula: '[L T^{-2}] for a, [M L T^{-2}] for T',
    description: 'Mass m1 rests on a horizontal table connected via string over a corner pulley to hanging mass m2. Friction on the table opposes the motion.',
    whenToUse: 'Use for all horizontal table corner pulley setups.',
    validityConditions: 'm2 > μ_s m1 for motion to begin from rest; otherwise a = 0 and T = m2 g.',
    restrictions: 'For a smooth table (μ = 0), a = [m2/(m1+m2)]g and T = [m1 m2/(m1+m2)]g.',
    examInsight: 'If m2 <= μ_s m1, system does not move; static friction exactly equals m2 g, and tension T = m2 g.'
  },
  {
    id: 'f-m6-25',
    chapterId: 'phy_laws_of_motion',
    moduleId: 6,
    moduleTitle: 'Common Forces in Mechanics & Friction',
    entryType: 'formula',
    title: 'Two Blocks on Double Incline over Pulley',
    subtitle: 'Wedge Dual Slope Kinematics',
    latex: 'a = \\frac{m_1 \\sin \\alpha - m_2 \\sin \\beta}{m_1 + m_2} g \\quad (\\text{smooth inclines})',
    plainTextEquation: 'a = [(m1*sin(alpha) - m2*sin(beta)) / (m1 + m2)] * g',
    searchTerms: ['double incline', 'wedge pulley', 'two slopes connected by string', 'm1 sin alpha - m2 sin beta'],
    aliases: ['Double Incline Formula', 'Wedge Pulley Acceleration'],
    variables: [
      { symbol: 'm_1, m_2', meaning: 'Masses on slopes 1 and 2', unit: 'kg' },
      { symbol: '\\alpha, \\beta', meaning: 'Incline angles of slopes 1 and 2 with the horizontal', unit: 'deg' }
    ],
    siUnit: 'm/s²',
    dimensionalFormula: '[L T^{-2}]',
    description: 'Two masses on opposite slopes of a triangular wedge connected by a string over an apex pulley. Driving force is the difference between their parallel gravity components.',
    whenToUse: 'Use for double-incline wedge problems.',
    validityConditions: 'Smooth surfaces; frictionless apex pulley.',
    restrictions: 'Direction of motion is determined by which m sin θ is larger, NOT simply which mass m is heavier!',
    examInsight: 'A lighter mass on a steep incline (e.g. 2 kg at 60°) can easily pull a heavier mass on a gentle incline (e.g. 3 kg at 30°) because 2 sin 60° = 1.732 > 3 sin 30° = 1.5.'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 07: CIRCULAR MOTION DYNAMICS
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m7-01',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Centripetal Acceleration',
    subtitle: 'Inward Kinematic Acceleration of Curved Paths',
    latex: 'a_c = \\frac{v^2}{r} = \\omega^2 r = v\\omega',
    plainTextEquation: 'a_c = v^2 / r = omega^2 * r = v * omega',
    searchTerms: ['centripetal acceleration', 'a_c = v^2 / r', 'radial acceleration', 'omega^2 r', 'circular acceleration'],
    aliases: ['Centripetal Acceleration', 'Radial Acceleration Formula'],
    variables: [
      { symbol: 'a_c', meaning: 'Centripetal acceleration pointing towards center of curvature', unit: 'm/s²' },
      { symbol: 'v', meaning: 'Linear tangential speed', unit: 'm/s' },
      { symbol: 'r', meaning: 'Radius of the circular trajectory', unit: 'm' },
      { symbol: '\\omega', meaning: 'Angular velocity', unit: 'rad/s' }
    ],
    siUnit: 'm/s²',
    dimensionalFormula: '[L T^{-2}]',
    description: 'Any body moving along a curve of radius r with speed v undergoes an acceleration perpendicular to velocity, directed radially inward toward the instantaneous center of curvature.',
    whenToUse: 'Fundamental kinematic requirement for any circular path.',
    validityConditions: 'Valid for all circular trajectories (both uniform and non-uniform).',
    restrictions: 'In non-uniform circular motion, a total = √(a_c² + a_t²), where a_t = dv/dt is the tangential acceleration.',
    examInsight: 'Test I: For m = 1.5 kg, v = 6 m/s, r = 2 m: a_c = 6² / 2 = 36 / 2 = 18 m/s².'
  },
  {
    id: 'f-m7-02',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Centripetal Force (Net Inward Radial Force)',
    subtitle: 'Dynamic Requirement for Turning',
    latex: 'F_c = \\sum F_{\\mathrm{radial}} = \\frac{m v^2}{r} = m \\omega^2 r',
    plainTextEquation: 'F_c = sum F_radial = m * v^2 / r = m * omega^2 * r',
    searchTerms: ['centripetal force', 'F_c = m v^2 / r', 'net radial force', 'inward force circular motion'],
    aliases: ['Centripetal Force Law', 'Radial Force Requirement'],
    variables: [
      { symbol: 'F_c', meaning: 'Required net inward radial force', unit: 'N' },
      { symbol: 'm', meaning: 'Mass of the revolving body', unit: 'kg' },
      { symbol: 'v', meaning: 'Tangential speed', unit: 'm/s' },
      { symbol: 'r', meaning: 'Radius of the circle', unit: 'm' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Centripetal force is NOT a new physical type of force; it is the name given to the NET inward radial force supplied by real physical forces (friction, tension, gravity, or normal force).',
    whenToUse: 'Use to set up the radial equation of motion for any revolving object.',
    validityConditions: 'Inertial reference frame.',
    restrictions: 'NEVER draw an extra force labeled "centripetal force" on a free-body diagram! F_c is the RESULTANT of real forces.',
    examInsight: 'Test I: For m = 1.5 kg, v = 6 m/s, r = 2 m: F_c = m · a_c = 1.5 × 18 = 27 N.'
  },
  {
    id: 'f-m7-03',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Maximum Safe Speed on a Flat Circular Road',
    subtitle: 'Centripetal Force Provided Solely by Static Friction',
    latex: 'f_s = \\frac{m v^2}{r} \\le \\mu_s N = \\mu_s mg \\implies v_{\\max} = \\sqrt{\\mu_s r g}',
    plainTextEquation: 'v_max = sqrt(mu_s * r * g)',
    searchTerms: ['flat circular road', 'maximum speed level turn', 'skidding on flat curve', 'v_max = sqrt(mu r g)'],
    aliases: ['Level Curve Speed Limit', 'Flat Road Turning Formula'],
    variables: [
      { symbol: 'v_{\\max}', meaning: 'Maximum safe speed without skidding radially outwards', unit: 'm/s' },
      { symbol: '\\mu_s', meaning: 'Coefficient of static friction between tires and road', unit: '-' },
      { symbol: 'r', meaning: 'Radius of curvature of the circular curve', unit: 'm' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'On a flat unbanked road, the only force capable of providing the necessary inward centripetal acceleration is the lateral static friction between the tires and the asphalt.',
    whenToUse: 'Use for cars turning on level roundabouts or circular tracks.',
    validityConditions: 'Flat road (banking angle θ = 0); tires rolling without slipping.',
    restrictions: 'Notice that vehicle mass m cancels out completely: a heavy truck and a light scooter have the exact same maximum speed limit on a level turn.',
    examInsight: 'Test G: For μ_s = 0.4, r = 50 m, g = 10 m/s²: v_max = √(0.4 × 50 × 10) = √200 ≈ 14.14 m/s.'
  },
  {
    id: 'f-m7-04',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Frictionless Banked Road (Design / Optimum Speed)',
    subtitle: 'Normal Reaction Alone Supplies Centripetal Force',
    latex: 'N \\sin \\theta = \\frac{m v_0^2}{r}, \\quad N \\cos \\theta = mg \\implies \\tan \\theta = \\frac{v_0^2}{rg} \\implies v_0 = \\sqrt{rg \\tan \\theta}',
    plainTextEquation: 'tan(theta) = v0^2 / (r*g) => v0 = sqrt(r * g * tan(theta))',
    searchTerms: ['banked road design speed', 'frictionless banked turn', 'tan theta = v^2 / rg', 'optimum banking speed'],
    aliases: ['Design Speed of Banked Road', 'Ideal Banking Formula'],
    variables: [
      { symbol: 'v_0', meaning: 'Optimum / rated speed where no lateral friction is needed', unit: 'm/s' },
      { symbol: '\\theta', meaning: 'Angle of banking of the road with the horizontal', unit: 'deg' },
      { symbol: 'r', meaning: 'Radius of curvature', unit: 'm' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'By tilting the road at angle θ, the horizontal component of the normal reaction (N sin θ) supplies the entire centripetal force, allowing safe turning even on frictionless black ice.',
    whenToUse: 'Use for highway design speed or when a problem specifies "no lateral wear on tires".',
    validityConditions: 'Valid on banked curves when lateral friction is zero (v = v_0).',
    restrictions: 'At this specific speed, tire wear is minimized because friction is zero.',
    examInsight: 'Test H: For r = 50 m, g = 10 m/s², tan θ = 0.2: v_design = √(50 × 10 × 0.2) = √100 = 10 m/s.'
  },
  {
    id: 'f-m7-05',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Banked Road with Friction (Maximum Safe Speed)',
    subtitle: 'Normal Force Plus Inward Static Friction Assistance',
    latex: 'v_{\\max} = \\sqrt{rg \\left(\\frac{\\mu_s + \\tan \\theta}{1 - \\mu_s \\tan \\theta}\\right)}',
    plainTextEquation: 'v_max = sqrt(r * g * [(mu_s + tan(theta)) / (1 - mu_s * tan(theta))])',
    searchTerms: ['banked road with friction', 'maximum speed banked road', 'v_max banked turn', 'skidding up banked road'],
    aliases: ['Banked Road Upper Speed Limit', 'Max Speed on Banked Curve'],
    variables: [
      { symbol: 'v_{\\max}', meaning: 'Maximum speed before car slips radially outward/up the bank', unit: 'm/s' },
      { symbol: '\\mu_s', meaning: 'Coefficient of static friction', unit: '-' },
      { symbol: '\\theta', meaning: 'Banking angle', unit: 'deg' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'At speeds higher than design speed v_0, the car tends to slide up the incline, so static friction f_s acts DOWN the inclined road, augmenting the normal force to supply greater centripetal acceleration.',
    whenToUse: 'Use to calculate the absolute maximum safe driving speed on an engineered highway curve.',
    validityConditions: 'Tires rolling without slipping on a rough banked road.',
    restrictions: 'If μ_s tan θ >= 1 (i.e. θ >= 90° - λ), the denominator becomes <= 0: no skidding outward can occur at any finite speed!',
    examInsight: 'Setting θ = 0 in this formula immediately recovers the flat road formula v_max = √(μ_s rg).'
  },
  {
    id: 'f-m7-06',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Banked Road with Friction (Minimum Safe Speed)',
    subtitle: 'Preventing Inward Slide at Low Speeds',
    latex: 'v_{\\min} = \\sqrt{rg \\left(\\frac{\\tan \\theta - \\mu_s}{1 + \\mu_s \\tan \\theta}\\right)} \\quad (\\text{for } \\tan \\theta > \\mu_s)',
    plainTextEquation: 'v_min = sqrt(r * g * [(tan(theta) - mu_s) / (1 + mu_s * tan(theta))])',
    searchTerms: ['minimum speed banked road', 'sliding down bank', 'v_min banked turn', 'steep banking slip'],
    aliases: ['Banked Road Lower Speed Limit', 'Minimum Safe Banked Speed'],
    variables: [
      { symbol: 'v_{\\min}', meaning: 'Minimum speed required to prevent the vehicle from sliding down into the median', unit: 'm/s' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'On steeply banked curves (tan θ > μ_s), if a car drives too slowly, the component of gravity down the bank exceeds static friction, requiring a minimum speed to stay up.',
    whenToUse: 'Use for velodromes, NASCAR tracks, or steep highway ramps.',
    validityConditions: 'Valid only if tan θ > μ_s. If tan θ <= μ_s, the car can come to a complete stop (v_min = 0) without sliding down.',
    restrictions: 'Friction points UP the incline at this lower limit.',
    examInsight: 'On a standard highway where tan θ < μ_s, a car can safely park at rest on the banked road (v_min = 0).'
  },
  {
    id: 'f-m7-07',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Conical Pendulum',
    subtitle: 'Horizontal Circular Orbit of Suspended Bob',
    latex: '\\tan \\theta = \\frac{v^2}{rg}, \\qquad T_{\\mathrm{string}} = \\frac{mg}{\\cos \\theta}, \\qquad \\text{Period } T_p = 2\\pi \\sqrt{\\frac{L \\cos \\theta}{g}}',
    plainTextEquation: 'tan(theta) = v^2 / (r*g), T_string = mg / cos(theta), Period = 2*pi*sqrt((L*cos(theta))/g)',
    searchTerms: ['conical pendulum', 'period of conical pendulum', 'string tension conical', 'horizontal circle pendulum'],
    aliases: ['Conical Pendulum Formulas', 'Revolving Pendulum'],
    variables: [
      { symbol: 'T_{\\mathrm{string}}', meaning: 'Tension in the supporting string of length L', unit: 'N' },
      { symbol: '\\theta', meaning: 'Semi-vertical cone angle with the vertical', unit: 'deg' },
      { symbol: 'r', meaning: 'Radius of horizontal circle (r = L sin θ)', unit: 'm' },
      { symbol: 'T_p', meaning: 'Period of one complete revolution', unit: 's' }
    ],
    siUnit: 's for period, N for tension',
    dimensionalFormula: '[T] for period, [M L T^{-2}] for tension',
    description: 'A pendulum bob revolving in a horizontal circle with constant speed. Tension resolves into vertical component T cos θ balancing gravity and horizontal component T sin θ providing centripetal force.',
    whenToUse: 'Classic IISER question connecting circular motion with pendulum geometry.',
    validityConditions: 'Uniform horizontal circular motion; massless inextensible string.',
    restrictions: 'Notice the period depends on L cos θ (the vertical height h of the cone): T_p = 2π√(h/g).',
    examInsight: 'As semi-vertical angle θ -> 90°, cos θ -> 0 and tension T -> infinity; a conical pendulum cannot orbit in a completely horizontal plane.'
  },
  {
    id: 'f-m7-08',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Vertical Circle: Bottom Position Tension & Speed',
    subtitle: 'Point of Maximum String Tension',
    latex: 'T_{\\mathrm{bottom}} = mg + \\frac{m v_{\\mathrm{bottom}}^2}{r}, \\qquad v_{\\mathrm{bottom, min}} = \\sqrt{5gr}',
    plainTextEquation: 'T_bottom = mg + m*v^2 / r; v_bottom,min = sqrt(5*g*r) for full loop',
    searchTerms: ['vertical circle bottom', 'maximum tension vertical circle', 'v_bottom = sqrt(5gr)', 'loop the loop bottom'],
    aliases: ['Vertical Loop Bottom Tension', 'Critical Entry Speed'],
    variables: [
      { symbol: 'T_{\\mathrm{bottom}}', meaning: 'String tension at the lowest point of the loop', unit: 'N' },
      { symbol: 'v_{\\mathrm{bottom}}', meaning: 'Speed at the lowest point', unit: 'm/s' },
      { symbol: 'r', meaning: 'Radius of the vertical loop', unit: 'm' }
    ],
    siUnit: 'N for tension, m/s for speed',
    dimensionalFormula: '[M L T^{-2}] for T, [L T^{-1}] for v',
    description: 'At the bottom of a vertical circle, tension must not only supply the centripetal acceleration but also counteract the full downward force of gravity.',
    whenToUse: 'Use to determine the minimum speed required to enter a vertical loop without the string going slack.',
    validityConditions: 'Motion in a vertical plane under gravity.',
    restrictions: 'Tension is maximum at the lowest point; strings snap most frequently here.',
    examInsight: 'To complete a full vertical circle on a light string, the minimum speed at the lowest point is strictly v_bottom >= √(5gr).'
  },
  {
    id: 'f-m7-09',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Vertical Circle: Top Position Tension & Critical Speed',
    subtitle: 'Condition to Prevent String from Going Slack',
    latex: 'T_{\\mathrm{top}} = \\frac{m v_{\\mathrm{top}}^2}{r} - mg \\ge 0 \\implies v_{\\mathrm{top, min}} = \\sqrt{gr}',
    plainTextEquation: 'T_top = m*v^2/r - mg >= 0 => v_top,min = sqrt(g*r)',
    searchTerms: ['vertical circle top', 'critical speed top', 'v_top = sqrt(gr)', 'string slack condition'],
    aliases: ['Vertical Loop Top Tension', 'Critical Top Speed'],
    variables: [
      { symbol: 'T_{\\mathrm{top}}', meaning: 'String tension at the highest point of the loop', unit: 'N' },
      { symbol: 'v_{\\mathrm{top, min}}', meaning: 'Minimum critical speed at apex to maintain circular path', unit: 'm/s' }
    ],
    siUnit: 'm/s for speed, N for tension',
    dimensionalFormula: '[L T^{-1}] for speed',
    description: 'At the top of a vertical circle, gravity points toward the center, assisting tension. For the string to remain taut, tension must be >= 0, setting the minimum apex speed v_top >= √(gr).',
    whenToUse: 'Use for roller coaster loops, looping airplanes, and swinging buckets of water.',
    validityConditions: 'Flexible light string or tether (for a rigid rod, v_top can be zero!).',
    restrictions: 'If speed drops below √(gr), the string slackens and the body leaves the circle, falling into a parabola.',
    examInsight: 'For a rigid light rod, the body does not go slack, so the minimum speed at top is simply v_top = 0, which requires v_bottom = √(4gr) = 2√(gr).'
  },
  {
    id: 'f-m7-10',
    chapterId: 'phy_laws_of_motion',
    moduleId: 7,
    moduleTitle: 'Circular Motion Dynamics',
    entryType: 'formula',
    title: 'Tension Difference in Vertical Circle',
    subtitle: 'Universal 6mg Invariant for Complete Loops',
    latex: 'T_{\\mathrm{bottom}} - T_{\\mathrm{top}} = 6mg',
    plainTextEquation: 'T_bottom - T_top = 6 * m * g',
    searchTerms: ['tension difference vertical circle', 'T_bottom - T_top = 6mg', '6mg invariant'],
    aliases: ['Vertical Loop Tension Difference', '6mg Law'],
    variables: [
      { symbol: 'T_{\\mathrm{bottom}}', meaning: 'Tension at bottom', unit: 'N' },
      { symbol: 'T_{\\mathrm{top}}', meaning: 'Tension at top', unit: 'N' },
      { symbol: 'm', meaning: 'Mass of the revolving body', unit: 'kg' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'Combining energy conservation (v_bottom² - v_top² = 4gr) with Newton’s second law yields a famous universal result: the tension difference between bottom and top is ALWAYS exactly 6mg, completely independent of radius r and loop entry speed!',
    whenToUse: 'Use for quick-kill MCQs comparing tensions in vertical loops.',
    validityConditions: 'Valid for any complete circular loop on a light string under gravity.',
    restrictions: 'Radius r and speed cancel out completely.',
    examInsight: 'If m = 2 kg and g = 10 m/s², the tension at the bottom is ALWAYS 6 × 2 × 10 = 120 N greater than at the top, regardless of loop radius!'
  }
];

// ────────────────────────────────────────────────────────────────────────────
// REFERENCE TABLES & COMPARISON MATRICES
// ────────────────────────────────────────────────────────────────────────────

export interface FrictionComparisonRow {
  type: string;
  magnitude: string;
  direction: string;
  dependenceOnArea: string;
  dissipative: string;
  keyRule: string;
}

export const FRICTION_COMPARISON_TABLE: FrictionComparisonRow[] = [
  {
    type: 'Static Friction (fs)',
    magnitude: '0 <= fs <= fs,max (= mu_s * N)',
    direction: 'Opposite to impending relative motion',
    dependenceOnArea: 'Independent of apparent area',
    dissipative: 'Non-dissipative (does no net work on stationary contact)',
    keyRule: 'Self-adjusting: matches applied tangential force exactly until threshold fs,max is reached.'
  },
  {
    type: 'Limiting Friction (fs,max)',
    magnitude: 'fs,max = mu_s * N',
    direction: 'Opposite to impending relative motion',
    dependenceOnArea: 'Independent of apparent area',
    dissipative: 'Boundary threshold state',
    keyRule: 'The maximum possible static resistance. Directly proportional to normal force N.'
  },
  {
    type: 'Kinetic Friction (fk)',
    magnitude: 'fk = mu_k * N (mu_k <= mu_s)',
    direction: 'Opposite to actual relative sliding velocity',
    dependenceOnArea: 'Independent of apparent area',
    dissipative: 'Highly dissipative (converts mechanical energy into thermal energy)',
    keyRule: 'Approximately constant over moderate sliding speeds. Always smaller than limiting friction.'
  },
  {
    type: 'Rolling Friction (fr)',
    magnitude: 'fr = mu_r * (N / R)',
    direction: 'Opposite to direction of rolling',
    dependenceOnArea: 'Depends on deformation of contact surfaces',
    dissipative: 'Slightly dissipative (hysteresis in surface deformation)',
    keyRule: 'Orders of magnitude smaller than sliding friction (mu_r << mu_k), which is why wheels work.'
  }
];

export interface CommonForceRow {
  forceName: string;
  symbol: string;
  physicalOrigin: string;
  direction: string;
  magnitudeFormula: string;
  fbdRule: string;
}

export const COMMON_FORCES_TABLE: CommonForceRow[] = [
  {
    forceName: 'Gravitational Force (Weight)',
    symbol: 'W or F_g',
    physicalOrigin: 'Gravitational (Field force)',
    direction: 'Vertically downward toward Earth center',
    magnitudeFormula: 'W = m * g',
    fbdRule: 'Always present on Earth. Acts at center of gravity. No contact required.'
  },
  {
    forceName: 'Normal Contact Reaction',
    symbol: 'N',
    physicalOrigin: 'Electromagnetic (Contact force)',
    direction: 'Perpendicular (normal) to the contact surface pointing away from surface into the body',
    magnitudeFormula: 'Adjusts to constrain motion (e.g. N = mg, N = mg cos theta)',
    fbdRule: 'Present only when two bodies touch. Never assume N = mg without writing vertical force balance.'
  },
  {
    forceName: 'Tension in String',
    symbol: 'T',
    physicalOrigin: 'Electromagnetic (Intermolecular bonds)',
    direction: 'Along the string, always pulling AWAY from the object under analysis',
    magnitudeFormula: 'Determined by system equations of motion',
    fbdRule: 'Strings can only pull, never push. Constant along ideal massless, frictionless string.'
  },
  {
    forceName: 'Spring Restoring Force',
    symbol: 'F_s',
    physicalOrigin: 'Electromagnetic (Elastic lattice)',
    direction: 'Along spring axis toward relaxed natural length',
    magnitudeFormula: '|F_s| = k * |x|',
    fbdRule: 'Cannot change instantaneously when cut or released. Restoring towards x = 0.'
  },
  {
    forceName: 'Frictional Contact Force',
    symbol: 'f (fs or fk)',
    physicalOrigin: 'Electromagnetic (Microscopic asperities)',
    direction: 'Parallel to contact surface opposing relative motion',
    magnitudeFormula: 'Static: |fs| <= mu_s * N; Kinetic: fk = mu_k * N',
    fbdRule: 'Drawn parallel to the touching interface. Opposes relative motion between the two surfaces.'
  }
];

export interface CircularDynamicsRow {
  system: string;
  centripetalProvider: string;
  verticalBalance: string;
  criticalFormula: string;
  notes: string;
}

export const CIRCULAR_DYNAMICS_TABLE: CircularDynamicsRow[] = [
  {
    system: 'Flat Level Road Turn',
    centripetalProvider: 'Static lateral friction: fs = m * v^2 / r',
    verticalBalance: 'N = mg',
    criticalFormula: 'v_max = sqrt(mu_s * r * g)',
    notes: 'Mass cancels out. Skids outward if speed exceeds v_max.'
  },
  {
    system: 'Frictionless Banked Road',
    centripetalProvider: 'Normal force component: N * sin(theta) = m * v^2 / r',
    verticalBalance: 'N * cos(theta) = mg',
    criticalFormula: 'tan(theta) = v^2 / (r * g) => v_0 = sqrt(r * g * tan(theta))',
    notes: 'Design / rated speed where zero lateral friction is required. No tire wear.'
  },
  {
    system: 'Rough Banked Road (Max Speed)',
    centripetalProvider: 'N * sin(theta) + fs * cos(theta) = m * v^2 / r',
    verticalBalance: 'N * cos(theta) - fs * sin(theta) = mg',
    criticalFormula: 'v_max = sqrt(r * g * [(mu_s + tan theta)/(1 - mu_s tan theta)])',
    notes: 'Static friction acts down the incline to prevent skidding up the bank.'
  },
  {
    system: 'Conical Pendulum',
    centripetalProvider: 'Tension horizontal component: T * sin(theta) = m * v^2 / r',
    verticalBalance: 'T * cos(theta) = mg',
    criticalFormula: 'T_period = 2 * pi * sqrt((L * cos theta) / g)',
    notes: 'Period depends on vertical depth h = L cos theta. Tension T = mg / cos theta.'
  },
  {
    system: 'Vertical Circle Loop (String)',
    centripetalProvider: 'Top: T + mg = m*v^2 / r; Bottom: T - mg = m*v^2 / r',
    verticalBalance: 'Gravity continuously modulates speed via energy conservation',
    criticalFormula: 'v_top,min = sqrt(g*r); v_bottom,min = sqrt(5*g*r); T_bot - T_top = 6mg',
    notes: 'String goes slack if apex speed drops below sqrt(gr). Tension difference is always 6mg.'
  }
];

// ────────────────────────────────────────────────────────────────────────────
// EXAM INSIGHTS & PITFALLS FOR IISER IAT
// ────────────────────────────────────────────────────────────────────────────

export interface ExamInsightItem {
  id: string;
  title: string;
  concept: string;
  trap: string;
  correctApproach: string;
  examFrequency: 'Very High' | 'High' | 'Crucial';
}

export const EXAM_INSIGHTS: ExamInsightItem[] = [
  {
    id: 'trap-01',
    title: 'Static Friction is Self-Adjusting (|fs| <= mu_s * N)',
    concept: 'Module 06 — Contact Forces',
    trap: 'Assuming static friction is always equal to mu_s * N regardless of the applied force.',
    correctApproach: 'Always calculate fs,max = mu_s * N as the barrier threshold. If applied horizontal force F < fs,max, then fs = F exactly, and acceleration is ZERO. It only equals mu_s * N when slipping is impending.',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-02',
    title: 'Normal Force is NOT Always mg',
    concept: 'Module 06 — Common Forces',
    trap: 'Automatically writing N = mg without checking for incline angles, accelerating frames, or angled pulls.',
    correctApproach: 'Write ΣF_perpendicular = m · a_perpendicular. On an incline, N = mg cos θ. In an elevator accelerating up, N = m(g + a). If pulled upward at angle θ, N = mg - F sin θ.',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-03',
    title: 'Action-Reaction Pairs Act on DIFFERENT Bodies',
    concept: 'Module 03 — Newton’s Third Law',
    trap: 'Believing that weight mg and normal force N on a resting book form a Newton’s third law pair because they are equal and opposite.',
    correctApproach: 'Both N and mg act on the book. Therefore, they CANNOT be an action-reaction pair. The true reaction to weight mg is the gravitational force exerted BY the book ON the Earth (upward).',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-04',
    title: 'Centripetal Force is a NET Force, Never a New Entity',
    concept: 'Module 07 — Circular Dynamics',
    trap: 'Drawing an extra arrow labeled "centripetal force" on a free-body diagram.',
    correctApproach: 'Draw only real physical forces (friction, tension, gravity, normal). Centripetal force is simply the net radial component: ΣF_radial = m v² / r.',
    examFrequency: 'Crucial'
  },
  {
    id: 'trap-05',
    title: 'Ascent Time is Shorter than Descent Time on a Rough Incline',
    concept: 'Module 06 — Rough Incline',
    trap: 'Assuming time to go up equals time to slide down on a rough incline (like ideal projectiles).',
    correctApproach: 'Going up, gravity and friction BOTH point down the slope: |a_up| = g(sin θ + μ_k cos θ). Coming down, friction opposes gravity: a_down = g(sin θ - μ_k cos θ). Since |a_up| > a_down, t_up < t_down.',
    examFrequency: 'High'
  },
  {
    id: 'trap-06',
    title: 'Directional Momentum Conservation Along Frictionless Axis',
    concept: 'Module 04 — Momentum Conservation',
    trap: 'Discarding momentum conservation completely because vertical gravity acts during a horizontal collision.',
    correctApproach: 'Momentum is a vector! If external force along the x-axis is zero (ΣF_ext,x = 0), momentum along the x-axis is strictly conserved (P_x = constant) even if vertical forces exist.',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-07',
    title: 'Atwood Machine Axle Support Force is LESS than (m1 + m2)g',
    concept: 'Module 06 — Pulley Dynamics',
    trap: 'Thinking the ceiling hook holds total static weight (m1 + m2)g when the masses are released and accelerating.',
    correctApproach: 'When accelerating, tension is T = 2m1m2/(m1+m2)g. The hook supports F_hook = 2T = 4m1m2/(m1+m2)g, which is strictly LESS than (m1+m2)g because the system’s center of mass is accelerating downwards!',
    examFrequency: 'High'
  },
  {
    id: 'trap-08',
    title: 'Tension Difference in Vertical Circle is ALWAYS 6mg',
    concept: 'Module 07 — Vertical Circle',
    trap: 'Wasting 5 minutes doing quadratic energy derivations to find the tension difference between bottom and top of a vertical loop.',
    correctApproach: 'Remember the universal invariant: T_bottom - T_top = 6mg for ANY complete vertical circle on a string, regardless of radius r or loop velocity.',
    examFrequency: 'Crucial'
  },
  {
    id: 'trap-09',
    title: 'Spring Cut into Ratio m : n',
    concept: 'Module 06 — Springs',
    trap: 'Assuming shorter cut springs have smaller spring constants.',
    correctApproach: 'k · L = constant! A shorter spring is STIFFER. If cut in ratio 1:2, the shorter piece has k1 = 3k and the longer piece has k2 = 1.5k.',
    examFrequency: 'High'
  },
  {
    id: 'trap-10',
    title: 'Pushing vs Pulling on a Rough Surface',
    concept: 'Module 06 — Friction',
    trap: 'Assuming pulling and pushing at the same angle θ require identical effort.',
    correctApproach: 'Pulling reduces normal force (N = mg - F sin θ), lowering friction. Pushing increases normal force (N = mg + F sin θ), increasing friction. Pulling is always easier than pushing.',
    examFrequency: 'Very High'
  }
];

// ────────────────────────────────────────────────────────────────────────────
// VERIFIED TEST CASES (TESTS A THROUGH J)
// ────────────────────────────────────────────────────────────────────────────

export interface VerifiedTestCase {
  id: string;
  name: string;
  input: string;
  steps: string[];
  expectedResult: string;
  verified: boolean;
}

export const VERIFIED_TEST_CASES: VerifiedTestCase[] = [
  {
    id: 'test-a',
    name: 'Test A: Newton’s Second Law Acceleration',
    input: 'Mass m = 5 kg, Net horizontal force F = 20 N',
    steps: [
      'Apply F_net = m · a',
      'a = F_net / m = 20 N / 5 kg = 4 m/s²'
    ],
    expectedResult: 'a = 4 m/s²',
    verified: true
  },
  {
    id: 'test-b',
    name: 'Test B: Vector Second Law with Unit Vectors',
    input: 'Mass m = 2 kg, Acceleration vector a = 3î - 4ĵ m/s²',
    steps: [
      'Apply F_net = m · a = 2 · (3î - 4ĵ) = 6î - 8ĵ N',
      'Magnitude ||F|| = √(6² + (-8)²) = √(36 + 64) = √100 = 10 N'
    ],
    expectedResult: 'F_net = 6î - 8ĵ N, ||F|| = 10 N',
    verified: true
  },
  {
    id: 'test-c',
    name: 'Test C: Constant Force Impulse & Momentum Change',
    input: 'Constant force F = 4 N, Duration Δt = 3 s',
    steps: [
      'Impulse J = F · Δt = 4 N × 3 s = 12 N·s',
      'Change in momentum Δp = J = 12 kg·m/s'
    ],
    expectedResult: 'J = 12 N·s, Δp = 12 kg·m/s',
    verified: true
  },
  {
    id: 'test-d',
    name: 'Test D: 1D Momentum Conservation in Collision',
    input: 'm1 = 2 kg (u1 = 3 m/s), m2 = 1 kg (u2 = -1 m/s), Post-collision v1 = 1 m/s',
    steps: [
      'P_initial = m1 u1 + m2 u2 = 2(3) + 1(-1) = 6 - 1 = 5 kg·m/s',
      'P_final = m1 v1 + m2 v2 = 2(1) + 1(v2) = 2 + v2',
      'Conservation: 2 + v2 = 5 => v2 = 3 m/s'
    ],
    expectedResult: 'v2 = 3 m/s, P_final = 5 kg·m/s',
    verified: true
  },
  {
    id: 'test-e',
    name: 'Test E: Static Friction Threshold vs Applied Force',
    input: 'Normal force N = 50 N, μ_s = 0.4, Applied horizontal force F = 12 N',
    steps: [
      'Limiting static friction: f_s,max = μ_s · N = 0.4 × 50 = 20 N',
      'Check threshold: Applied F (12 N) < f_s,max (20 N)',
      'Static friction self-adjusts: f_s = F = 12 N (NOT 20 N!)',
      'Net force = 12 - 12 = 0 N => Acceleration a = 0 m/s² (Block remains at rest)'
    ],
    expectedResult: 'f_s = 12 N, a = 0 m/s²',
    verified: true
  },
  {
    id: 'test-f',
    name: 'Test F: Rough Incline Sliding Acceleration',
    input: 'm = 5 kg, Incline angle θ = 30°, g = 10 m/s², μ_k = 0.2',
    steps: [
      'Normal force N = mg cos 30° = 5 × 10 × (√3/2) = 25√3 ≈ 43.30 N',
      'Parallel gravity = mg sin 30° = 5 × 10 × 0.5 = 25 N',
      'Kinetic friction f_k = μ_k · N = 0.2 × 43.30 = 8.66 N',
      'Net force down slope = 25 - 8.66 = 16.34 N',
      'Acceleration a = 16.34 / 5 = 3.268 m/s²',
      'Or formula: a = g(sin 30° - 0.2 cos 30°) = 10(0.5 - 0.1732) = 3.268 m/s²'
    ],
    expectedResult: 'N = 43.30 N, f_k = 8.66 N, a = 3.268 m/s²',
    verified: true
  },
  {
    id: 'test-g',
    name: 'Test G: Maximum Speed on Flat Circular Track',
    input: 'μ_s = 0.4, Curve radius r = 50 m, g = 10 m/s²',
    steps: [
      'Formula: v_max = √(μ_s · r · g)',
      'v_max = √(0.4 × 50 × 10) = √200 ≈ 14.14 m/s (≈ 50.9 km/h)'
    ],
    expectedResult: 'v_max = 14.14 m/s (√200 m/s)',
    verified: true
  },
  {
    id: 'test-h',
    name: 'Test H: Frictionless Banked Road Design Speed',
    input: 'Radius r = 50 m, g = 10 m/s², tan θ = 0.2',
    steps: [
      'Formula: v_design = √(r · g · tan θ)',
      'v_design = √(50 × 10 × 0.2) = √100 = 10 m/s (36 km/h)'
    ],
    expectedResult: 'v_design = 10 m/s',
    verified: true
  },
  {
    id: 'test-i',
    name: 'Test I: Centripetal Acceleration and Force',
    input: 'Mass m = 1.5 kg, Speed v = 6 m/s, Radius r = 2 m',
    steps: [
      'Centripetal acceleration: a_c = v² / r = 6² / 2 = 36 / 2 = 18 m/s²',
      'Centripetal force: F_c = m · a_c = 1.5 × 18 = 27 N'
    ],
    expectedResult: 'a_c = 18 m/s², F_c = 27 N',
    verified: true
  },
  {
    id: 'test-j',
    name: 'Test J: Particle Equilibrium under Opposite Forces',
    input: 'F1 = 3î + 4ĵ N, F2 = -3î - 4ĵ N',
    steps: [
      'Resultant force ΣF = F1 + F2 = (3 - 3)î + (4 - 4)ĵ = 0î + 0ĵ = 0 N',
      'Acceleration a = ΣF / m = 0 / m = 0 m/s² (Particle in equilibrium)'
    ],
    expectedResult: 'ΣF = 0 N, a = 0 m/s²',
    verified: true
  }
];
