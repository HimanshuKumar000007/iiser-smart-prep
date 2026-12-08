/**
 * IISER SmartPrep — Chapter 05 Premium Formula Vault Data
 * Physics • Work, Energy and Power • Official IISER IAT 2026 Syllabus
 * Verified against NCERT Physics Class 11 (Chapter 6 Work, Energy and Power) & Standard Halliday-Resnick-Krane.
 */

export type EntryType = 'formula' | 'rule' | 'reference_table' | 'method' | 'demonstration';

export interface VaultVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface VaultEntry {
  id: string;
  chapterId: 'phy_work_energy_power';
  moduleId: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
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
    title: 'Work and Kinetic Energy',
    code: 'MOD-01',
    description: 'Work done by constant force, sign conventions, zero work conditions, kinetic energy definition, and momentum-kinetic energy equivalence.',
    badge: 'Module 01',
    formulaCount: 8
  },
  {
    id: 2,
    title: 'Work–Energy Theorem',
    code: 'MOD-02',
    description: 'Work–energy theorem statement, net work equivalence to kinetic-energy change, stopping distance, and constant-acceleration kinematics connection.',
    badge: 'Module 02',
    formulaCount: 6
  },
  {
    id: 3,
    title: 'Work Done by Variable Forces',
    code: 'MOD-03',
    description: 'Line integrals, 1D force integration, signed area under F-x graphs, linear and power-law forces, and variable-force work–energy theorem.',
    badge: 'Module 03',
    formulaCount: 8
  },
  {
    id: 4,
    title: 'Potential Energy and Conservative Forces',
    code: 'MOD-04',
    description: 'Conservative forces, potential energy definition W_c = -ΔU, force as negative gradient F = -dU/dx, closed-path work, and equilibrium stability.',
    badge: 'Module 04',
    formulaCount: 9
  },
  {
    id: 5,
    title: 'Conservation of Mechanical Energy',
    code: 'MOD-05',
    description: 'Mechanical energy E = K + U, conservation in conservative systems, non-conservative work W_nc, frictional dissipation, and energy loss.',
    badge: 'Module 05',
    formulaCount: 8
  },
  {
    id: 6,
    title: 'Potential Energy of a Spring',
    code: 'MOD-06',
    description: 'Hooke’s law, spring potential energy U = 1/2 k x², spring work W_s = -ΔU_s, external work, and horizontal mass-spring oscillator energy.',
    badge: 'Module 06',
    formulaCount: 9
  },
  {
    id: 7,
    title: 'Power',
    code: 'MOD-07',
    description: 'Average power, instantaneous power P = F · v = F v cos θ, energy transfer rates, kilowatt-hour conversion, and mechanical efficiency.',
    badge: 'Module 07',
    formulaCount: 9
  },
  {
    id: 8,
    title: 'Collisions',
    code: 'MOD-08',
    description: 'Isolated momentum conservation, elastic collisions, inelastic collisions, coefficient of restitution e, 1D velocity formulas, and kinetic-energy loss.',
    badge: 'Module 08',
    formulaCount: 15
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 01: WORK AND KINETIC ENERGY
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m1-01',
    chapterId: 'phy_work_energy_power',
    moduleId: 1,
    moduleTitle: 'Work and Kinetic Energy',
    entryType: 'formula',
    title: 'Work Done by a Constant Force',
    subtitle: 'Scalar Product of Force and Displacement Vectors',
    latex: 'W = \\vec{F} \\cdot \\vec{s} = F s \\cos \\theta',
    plainTextEquation: 'W = F * s * cos(theta)',
    searchTerms: ['work', 'constant force work', 'W = F s cos theta', 'dot product work', 'scalar product'],
    aliases: ['Work Definition', 'Constant Force Work'],
    variables: [
      { symbol: 'W', meaning: 'Work done by the specified constant force', unit: 'J' },
      { symbol: 'F', meaning: 'Magnitude of the constant force vector', unit: 'N' },
      { symbol: 's', meaning: 'Magnitude of the straight-line displacement vector', unit: 'm' },
      { symbol: '\\theta', meaning: 'Angle between the force vector and displacement vector', unit: 'rad or deg' }
    ],
    siUnit: 'J (Joule) = N·m = kg·m²·s⁻²',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Work done on a particle by a constant force is the scalar product of the force and displacement vectors. Work is a scalar quantity having magnitude and algebraic sign.',
    whenToUse: 'Use when a force does not change in magnitude or direction over the entire straight-line displacement.',
    validityConditions: 'Valid strictly for constant force vector along straight-line displacement.',
    restrictions: 'Do not use simple F·s when force varies with position or path is curved (use line integral).',
    examInsight: 'Work is a scalar, but it CAN be negative! The algebraic sign depends entirely on cos θ.'
  },
  {
    id: 'f-m1-02',
    chapterId: 'phy_work_energy_power',
    moduleId: 1,
    moduleTitle: 'Work and Kinetic Energy',
    entryType: 'formula',
    title: 'Positive Work (Force Assisting Motion)',
    subtitle: 'Acute Angle Between Force and Displacement',
    latex: 'W = + F s \\quad (\\text{for } \\theta = 0^\\circ); \\qquad W > 0 \\quad (\\text{for } 0^\\circ \\le \\theta < 90^\\circ)',
    plainTextEquation: 'W = + F * s (when theta = 0 deg); W > 0 for acute angles',
    searchTerms: ['positive work', 'force parallel to motion', 'acute angle work', 'energy added to particle'],
    aliases: ['Positive Work Rule', 'Parallel Force Work'],
    variables: [
      { symbol: 'W', meaning: 'Positive work done (energy transferred to body)', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'When the angle between force and displacement is acute (0° <= θ < 90°), cos θ > 0. The force has a forward component along motion, doing positive work and adding energy to the body.',
    whenToUse: 'Use for driving forces, falling objects pulled by gravity, or pulling a cart forward.',
    validityConditions: 'Force component along displacement points in the direction of motion.',
    restrictions: 'Positive work increases kinetic energy if no opposing forces act.',
    examInsight: 'If an engine pulls a car forward, the driving traction force does positive work.'
  },
  {
    id: 'f-m1-03',
    chapterId: 'phy_work_energy_power',
    moduleId: 1,
    moduleTitle: 'Work and Kinetic Energy',
    entryType: 'formula',
    title: 'Negative Work (Force Opposing Motion)',
    subtitle: 'Obtuse Angle Between Force and Displacement',
    latex: 'W = - F s \\quad (\\text{for } \\theta = 180^\\circ); \\qquad W < 0 \\quad (\\text{for } 90^\\circ < \\theta \\le 180^\\circ)',
    plainTextEquation: 'W = - F * s (when theta = 180 deg); W < 0 for obtuse angles',
    searchTerms: ['negative work', 'force opposing motion', 'friction work', 'retarding force work'],
    aliases: ['Negative Work Rule', 'Opposing Force Work'],
    variables: [
      { symbol: 'W', meaning: 'Negative work done (energy removed from body)', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'When the angle between force and displacement is obtuse (90° < θ <= 180°), cos θ < 0. The force opposes motion, removing kinetic energy from the particle.',
    whenToUse: 'Use for kinetic friction, braking forces, or gravity acting on an upward-projected projectile.',
    validityConditions: 'Force component opposes displacement.',
    restrictions: 'Negative work does not mean "negative energy substance"; it signifies energy removal from the body.',
    examInsight: 'Kinetic friction on a sliding block always points at 180° to relative displacement, doing negative work W = -f_k s.'
  },
  {
    id: 'f-m1-04',
    chapterId: 'phy_work_energy_power',
    moduleId: 1,
    moduleTitle: 'Work and Kinetic Energy',
    entryType: 'formula',
    title: 'Zero Work Conditions',
    subtitle: 'Perpendicular Force or Zero Displacement',
    latex: 'W = F s \\cos(90^\\circ) = 0 \\quad (\\text{if } \\vec{F} \\perp \\vec{s}); \\qquad W = 0 \\quad (\\text{if } s = 0)',
    plainTextEquation: 'W = 0 when theta = 90 deg or s = 0',
    searchTerms: ['zero work', 'perpendicular force work', 'normal force zero work', 'centripetal zero work'],
    aliases: ['Zero Work Criterion', 'Orthogonal Force Work'],
    variables: [],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'A force does zero translational work if: (1) displacement s = 0 (static situation), or (2) the force vector is everywhere perpendicular to displacement (θ = 90°, cos 90° = 0).',
    whenToUse: 'Use to quickly eliminate perpendicular forces (e.g. normal force on flat ground, centripetal force) from work calculations.',
    validityConditions: 'Force must remain perpendicular to displacement at every point along the path.',
    restrictions: 'Normal force is NOT always zero work in every situation! For example, normal force from an ascending elevator floor does positive work N·h on the passenger.',
    examInsight: 'Centripetal force in uniform circular motion always points radially inward while displacement is tangential (θ = 90°), so centripetal force NEVER does work!'
  },
  {
    id: 'f-m1-05',
    chapterId: 'phy_work_energy_power',
    moduleId: 1,
    moduleTitle: 'Work and Kinetic Energy',
    entryType: 'formula',
    title: 'Net Work on a Particle',
    subtitle: 'Algebraic Sum of Individual Works',
    latex: 'W_{\\mathrm{net}} = \\sum_{i} W_i = \\vec{F}_{\\mathrm{net}} \\cdot \\vec{s}',
    plainTextEquation: 'W_net = sum(W_i) = F_net . s',
    searchTerms: ['net work', 'total work', 'sum of works', 'W_net'],
    aliases: ['Total Work Formula', 'Net Work Equation'],
    variables: [
      { symbol: 'W_{\\mathrm{net}}', meaning: 'Net total work done by all external forces', unit: 'J' },
      { symbol: 'W_i', meaning: 'Work done by individual force i', unit: 'J' },
      { symbol: '\\vec{F}_{\\mathrm{net}}', meaning: 'Vector sum of all external forces', unit: 'N' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'The net work done on a particle equals the algebraic sum of the individual works done by each force, which is identical to the work done by the resultant net force vector.',
    whenToUse: 'Use to compute the total kinetic-energy change via the work–energy theorem.',
    validityConditions: 'Valid for all particles in classical mechanics.',
    restrictions: 'Ensure each individual work W_i is calculated with its own correct algebraic sign before summing.',
    examInsight: 'If W_net = 0, the body’s speed remains unchanged (v_f = v_i), even if individual forces do massive positive and negative work.'
  },
  {
    id: 'f-m1-06',
    chapterId: 'phy_work_energy_power',
    moduleId: 1,
    moduleTitle: 'Work and Kinetic Energy',
    entryType: 'formula',
    title: 'Translational Kinetic Energy',
    subtitle: 'Energy of Motion of a Classical Particle',
    latex: 'K = \\frac{1}{2} m v^2',
    plainTextEquation: 'K = 0.5 * m * v^2',
    searchTerms: ['kinetic energy', 'K = 1/2 m v^2', 'translational kinetic energy', 'energy of motion'],
    aliases: ['Kinetic Energy Formula', 'Half m v squared'],
    variables: [
      { symbol: 'K', meaning: 'Translational kinetic energy', unit: 'J' },
      { symbol: 'm', meaning: 'Inertial mass of the particle', unit: 'kg' },
      { symbol: 'v', meaning: 'Instantaneous speed (scalar magnitude of velocity)', unit: 'm/s' }
    ],
    siUnit: 'J (Joule) = kg·m²·s⁻²',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Kinetic energy is the scalar measure of the energy possessed by a body due to its translational motion. It is strictly non-negative (K >= 0) and depends on speed squared.',
    whenToUse: 'Fundamental energy state of any moving particle.',
    validityConditions: 'Classical non-relativistic translational motion (v << c) with constant mass.',
    restrictions: 'Kinetic energy depends on the reference frame because speed v is frame-dependent.',
    examInsight: 'Doubling a particle’s speed quadruples its kinetic energy (K ∝ v²). If speed increases by 100%, kinetic energy increases by 300%!'
  },
  {
    id: 'f-m1-07',
    chapterId: 'phy_work_energy_power',
    moduleId: 1,
    moduleTitle: 'Work and Kinetic Energy',
    entryType: 'formula',
    title: 'Kinetic Energy and Momentum Relation',
    subtitle: 'Quadratic Coupling of K and p',
    latex: 'K = \\frac{p^2}{2m} \\iff p = \\sqrt{2mK}',
    plainTextEquation: 'K = p^2 / (2m) <=> p = sqrt(2 * m * K)',
    searchTerms: ['kinetic energy momentum', 'K = p^2 / 2m', 'p = sqrt(2mK)', 'momentum energy formula'],
    aliases: ['p-K Relation', 'Kinetic Energy Momentum Formula'],
    variables: [
      { symbol: 'K', meaning: 'Kinetic energy', unit: 'J' },
      { symbol: 'p', meaning: 'Linear momentum magnitude (p = mv)', unit: 'kg·m/s' },
      { symbol: 'm', meaning: 'Mass of the particle', unit: 'kg' }
    ],
    siUnit: 'J for K, kg·m/s for p',
    dimensionalFormula: '[M L^2 T^{-2}] for K, [M L T^{-1}] for p',
    description: 'Direct mathematical link between linear momentum magnitude p and kinetic energy K. For two bodies with equal momentum, the lighter mass has greater kinetic energy.',
    whenToUse: 'High-frequency IISER IAT questions comparing kinetic energy and momentum of different particles.',
    validityConditions: 'Classical mechanics (v << c).',
    restrictions: 'p is momentum magnitude; momentum is a vector whereas kinetic energy is a scalar.',
    examInsight: 'If momentum of a body increases by 50%, its new kinetic energy is (1.5)² = 2.25 times, representing a 125% increase!'
  },
  {
    id: 'f-m1-08',
    chapterId: 'phy_work_energy_power',
    moduleId: 1,
    moduleTitle: 'Work and Kinetic Energy',
    entryType: 'rule',
    title: 'Work vs Torque Unit and Dimensional Distinction',
    subtitle: 'Identical Base Units, Completely Distinct Physics',
    latex: '1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}; \\quad [\\text{Work}] = [\\text{Torque}] = [M L^2 T^{-2}]',
    plainTextEquation: '1 J = 1 N.m; Dimensions of Work and Torque are both [M L^2 T^-2]',
    searchTerms: ['work vs torque', 'joule vs newton metre', 'dimensional equivalence work torque'],
    aliases: ['Unit Equivalence Rule', 'Work Torque Distinction'],
    variables: [],
    description: 'Work and torque share identical base dimensions [M L² T⁻²]. However, work is a scalar product (F s cos θ) expressed in Joules (J), whereas torque is a vector cross product (r × F) conventionally expressed in N·m, NEVER in Joules.',
    whenToUse: 'Important conceptual distinction tested in dimensional analysis and units questions.',
    validityConditions: 'Universal in SI physics.',
    restrictions: 'Never state that torque is measured in Joules.',
    examInsight: 'IISER questions frequently ask: "Name two physical quantities with identical dimensions but different tensor rank / units." Work (scalar, J) and Torque (pseudovector, N·m) is the classic answer!'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 02: WORK–ENERGY THEOREM
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m2-01',
    chapterId: 'phy_work_energy_power',
    moduleId: 2,
    moduleTitle: 'Work–Energy Theorem',
    entryType: 'formula',
    title: 'The Work–Energy Theorem (Fundamental Statement)',
    subtitle: 'Net Work Equals Change in Kinetic Energy',
    latex: 'W_{\\mathrm{net}} = \\Delta K = K_f - K_i = \\frac{1}{2}m(v_f^2 - v_i^2)',
    plainTextEquation: 'W_net = Delta K = K_f - K_i = 0.5 * m * (v_f^2 - v_i^2)',
    searchTerms: ['work energy theorem', 'W_net = delta K', 'work kinetic energy relation', 'W = Kf - Ki'],
    aliases: ['Work–Energy Principle', 'Fundamental Work-Energy Theorem'],
    variables: [
      { symbol: 'W_{\\mathrm{net}}', meaning: 'Work done by ALL forces (conservative, non-conservative, external)', unit: 'J' },
      { symbol: '\\Delta K', meaning: 'Change in kinetic energy', unit: 'J' },
      { symbol: 'v_i, v_f', meaning: 'Initial and final speeds of the particle', unit: 'm/s' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'The net work done on a particle by the resultant of all external forces acting on it equals the exact change in the particle’s kinetic energy.',
    whenToUse: 'The most powerful scalar tool in mechanics to relate forces and speeds without integrating time equations.',
    validityConditions: 'Valid for both constant and variable forces in an inertial reference frame.',
    restrictions: 'W_net must include EVERY force that acts (gravity, friction, tension, applied push/pull).',
    examInsight: 'Test B: For m = 2 kg, v_i = 3 m/s, v_f = 5 m/s: W_net = 1/2(2)(5² - 3²) = 25 - 9 = 16 J.'
  },
  {
    id: 'f-m2-02',
    chapterId: 'phy_work_energy_power',
    moduleId: 2,
    moduleTitle: 'Work–Energy Theorem',
    entryType: 'formula',
    title: 'Final Speed from Net Work',
    subtitle: 'Scalar Speed Determination',
    latex: 'v_f = \\sqrt{v_i^2 + \\frac{2W_{\\mathrm{net}}}{m}} \\quad (\\text{provided } v_i^2 + \\frac{2W_{\\mathrm{net}}}{m} \\ge 0)',
    plainTextEquation: 'v_f = sqrt(v_i^2 + 2*W_net / m)',
    searchTerms: ['final speed from work', 'v_f = sqrt(v_i^2 + 2W/m)', 'speed work energy'],
    aliases: ['Final Speed Equation', 'Speed from Net Work'],
    variables: [
      { symbol: 'v_f', meaning: 'Final speed of the particle', unit: 'm/s' },
      { symbol: 'v_i', meaning: 'Initial speed', unit: 'm/s' },
      { symbol: 'W_{\\mathrm{net}}', meaning: 'Net work done on particle', unit: 'J' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'Rearrangement of the work–energy theorem giving the final speed directly from net work. Speed is inherently scalar (independent of trajectory shape).',
    whenToUse: 'Use to find the speed of an object sliding down curved frictionless tracks or ramps.',
    validityConditions: 'Expression under radical must be non-negative.',
    restrictions: 'Yields speed magnitude, not velocity direction.',
    examInsight: 'On any smooth curved hill of vertical drop h, W_net = mgh, so v_f = √(v_i² + 2gh), regardless of how winding the slope is!'
  },
  {
    id: 'f-m2-03',
    chapterId: 'phy_work_energy_power',
    moduleId: 2,
    moduleTitle: 'Work–Energy Theorem',
    entryType: 'formula',
    title: 'Stopping Work and Stopping Distance',
    subtitle: 'Bringing a Moving Body to Complete Rest',
    latex: 'W_{\\mathrm{net}} = -\\frac{1}{2} m u^2; \\qquad s = \\frac{m u^2}{2 F_{\\mathrm{opposing}}}',
    plainTextEquation: 'W_net = -0.5 * m * u^2; s = (m * u^2) / (2 * F)',
    searchTerms: ['stopping distance', 'stopping work', 's = m u^2 / 2F', 'braking distance'],
    aliases: ['Stopping Distance Formula', 'Braking Work'],
    variables: [
      { symbol: 's', meaning: 'Distance travelled before coming to rest', unit: 'm' },
      { symbol: 'u', meaning: 'Initial speed before braking', unit: 'm/s' },
      { symbol: 'F_{\\mathrm{opposing}}', meaning: 'Constant retarding force (e.g. friction or brakes)', unit: 'N' }
    ],
    siUnit: 'm for distance, J for work',
    dimensionalFormula: '[L] for distance',
    description: 'To bring a particle with initial speed u to rest (v_f = 0), the net retarding work must exactly cancel the initial kinetic energy: -F s = -1/2 m u².',
    whenToUse: 'Use for car braking distances, bullet penetrating a wooden block, or sliding to rest.',
    validityConditions: 'Constant opposing net force.',
    restrictions: 'Stopping distance is proportional to SPEED SQUARED (s ∝ u²). Doubling car speed quadruples braking distance!',
    examInsight: 'If a car traveling at 40 km/h stops in 10 m, the same car under identical braking force at 80 km/h requires 40 m to stop!'
  },
  {
    id: 'f-m2-04',
    chapterId: 'phy_work_energy_power',
    moduleId: 2,
    moduleTitle: 'Work–Energy Theorem',
    entryType: 'formula',
    title: 'Work–Energy Theorem and Third Kinematic Law',
    subtitle: 'Connection Between Newtonian Dynamics and Kinematics',
    latex: 'F_{\\mathrm{net}} s = \\frac{1}{2}m(v^2 - u^2) \\iff v^2 = u^2 + 2 a s \\quad (\\text{where } F_{\\mathrm{net}} = ma)',
    plainTextEquation: 'F*s = 0.5*m*(v^2 - u^2) <=> v^2 = u^2 + 2as',
    searchTerms: ['v^2 = u^2 + 2as work energy', 'third kinematic equation work', 'Newton second law work energy'],
    aliases: ['Kinematic Work Connection', 'v^2 = u^2 + 2as derivation'],
    variables: [
      { symbol: 'a', meaning: 'Constant acceleration', unit: 'm/s²' }
    ],
    siUnit: 'm²/s²',
    dimensionalFormula: '[L^2 T^{-2}]',
    description: 'The work–energy theorem for 1D constant force F = ma directly reproduces the famous third kinematic equation v² = u² + 2as upon dividing both sides by mass m.',
    whenToUse: 'Use to conceptually bridge Chapter 02 kinematics with Chapter 05 work–energy methods.',
    validityConditions: '1D motion under constant acceleration.',
    restrictions: 'Applies to constant acceleration; for variable acceleration, the integral form must be used.',
    examInsight: 'Kinematics tracks time; the work–energy theorem bypasses time completely, connecting speed directly to distance.'
  },
  {
    id: 'f-m2-05',
    chapterId: 'phy_work_energy_power',
    moduleId: 2,
    moduleTitle: 'Work–Energy Theorem',
    entryType: 'rule',
    title: 'Work–Energy Theorem in Non-Inertial Frames',
    subtitle: 'Inclusion of Pseudo-Force Work',
    latex: 'W_{\\mathrm{real}} + W_{\\mathrm{pseudo}} = \\Delta K_{\\mathrm{rel}}',
    plainTextEquation: 'W_real + W_pseudo = Delta K_rel',
    searchTerms: ['work energy non-inertial frame', 'pseudo force work', 'accelerating frame work energy'],
    aliases: ['Non-Inertial Work–Energy Theorem', 'Pseudo Work Rule'],
    variables: [
      { symbol: 'W_{\\mathrm{pseudo}}', meaning: 'Work done by pseudo force: integral(-m a_frame . dr)', unit: 'J' },
      { symbol: '\\Delta K_{\\mathrm{rel}}', meaning: 'Change in kinetic energy measured in the accelerating frame', unit: 'J' }
    ],
    description: 'To apply the work–energy theorem inside an accelerating reference frame, the work done by the fictitious pseudo force (-m a_frame) must be included alongside real forces.',
    whenToUse: 'Use when analyzing sliding blocks on an accelerating wedge or inside an elevator.',
    validityConditions: 'Non-inertial accelerating reference frame.',
    restrictions: 'In the ground (inertial) frame, NEVER include pseudo-force work.',
    examInsight: 'Solving from the ground frame is almost always safer and avoids pseudo-work integration errors.'
  },
  {
    id: 'f-m2-06',
    chapterId: 'phy_work_energy_power',
    moduleId: 2,
    moduleTitle: 'Work–Energy Theorem',
    entryType: 'rule',
    title: 'Zero Change in Kinetic Energy Condition',
    subtitle: 'Balancing Positive and Negative Works',
    latex: '\\Delta K = 0 \\iff W_{\\mathrm{net}} = 0 \\iff \\sum W_{\\mathrm{positive}} = \\sum |W_{\\mathrm{negative}}|',
    plainTextEquation: 'Delta K = 0 <=> W_net = 0',
    searchTerms: ['constant speed work', 'zero kinetic energy change', 'W_net = 0'],
    aliases: ['Zero Delta K Rule', 'Speed Invariance Criterion'],
    variables: [],
    description: 'If a particle starts and ends with the exact same speed, net work done on it is strictly zero. Individual forces may perform huge amounts of work, but their positive and negative contributions exactly cancel.',
    whenToUse: 'Use when lifting an object slowly at constant speed: W_hand + W_gravity = 0 => W_hand = +mgh.',
    validityConditions: 'Initial speed equals final speed (v_i = v_f).',
    restrictions: 'Does not imply that forces were zero; only that their net work is zero.',
    examInsight: 'Lifting a book of mass m through height h at constant speed: W_gravity = -mgh, so your hand does W_applied = +mgh. Net work is ZERO.'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 03: WORK DONE BY VARIABLE FORCES
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m3-01',
    chapterId: 'phy_work_energy_power',
    moduleId: 3,
    moduleTitle: 'Work Done by Variable Forces',
    entryType: 'formula',
    title: 'Differential Work and General Line Integral',
    subtitle: 'Infinitesimal Work Along a Trajectory',
    latex: 'dW = \\vec{F} \\cdot d\\vec{r} = F \\cos\\theta \\, ds \\implies W = \\int_{\\mathcal{C}} \\vec{F} \\cdot d\\vec{r}',
    plainTextEquation: 'dW = F . dr; W = integral(F . dr along curve C)',
    searchTerms: ['variable force work', 'integral F dr', 'line integral of force', 'dW = F . dr'],
    aliases: ['General Work Integral', 'Line Integral of Force'],
    variables: [
      { symbol: 'dW', meaning: 'Infinitesimal work element', unit: 'J' },
      { symbol: '\\vec{F}', meaning: 'Position-dependent force vector', unit: 'N' },
      { symbol: 'd\\vec{r}', meaning: 'Infinitesimal displacement vector dx î + dy ĵ + dz k̂', unit: 'm' },
      { symbol: '\\mathcal{C}', meaning: 'Actual physical path followed by the particle', unit: '-' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'When force varies in magnitude or direction along a path, total work is calculated as the line integral of the dot product of force and infinitesimal displacement.',
    whenToUse: 'Use whenever force is a function of position r, time t, or velocity v.',
    validityConditions: 'Valid along the actual continuous trajectory of the particle.',
    restrictions: 'Path must be specified unless the force is conservative.',
    examInsight: 'In Cartesian coordinates: W = ∫ (F_x dx + F_y dy + F_z dz).'
  },
  {
    id: 'f-m3-02',
    chapterId: 'phy_work_energy_power',
    moduleId: 3,
    moduleTitle: 'Work Done by Variable Forces',
    entryType: 'formula',
    title: 'One-Dimensional Variable Force Integral',
    subtitle: 'Definite Integral of Position-Dependent Force',
    latex: 'W = \\int_{x_i}^{x_f} F_x(x) \\, dx',
    plainTextEquation: 'W = integral(F_x(x) dx from x_i to x_f)',
    searchTerms: ['1D variable force', 'integral F(x) dx', 'definite integral work', 'W = int F dx'],
    aliases: ['1D Work Integral', 'Position Dependent Work'],
    variables: [
      { symbol: 'F_x(x)', meaning: 'Force component along the x-axis as a function of position', unit: 'N' },
      { symbol: 'x_i, x_f', meaning: 'Initial and final position coordinates along the x-axis', unit: 'm' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'For straight-line motion along the x-axis under a force F_x(x), work is the definite integral of the force function from initial position x_i to final position x_f.',
    whenToUse: 'Use for springs, gravitational fields, electrostatic forces, or polynomial force laws F(x) = ax + b.',
    validityConditions: '1D motion along the x-axis.',
    restrictions: 'Integration direction matters: integrating from x_f to x_i reverses the sign of work.',
    examInsight: 'Test C: For F_x(x) = 2x + 3 from x = 0 to x = 2 m: W = [x² + 3x]₀² = (4 + 6) - 0 = 10 J.'
  },
  {
    id: 'f-m3-03',
    chapterId: 'phy_work_energy_power',
    moduleId: 3,
    moduleTitle: 'Work Done by Variable Forces',
    entryType: 'rule',
    title: 'Graphical Work: Signed Area Under F-x Curve',
    subtitle: 'Geometric Interpretation of Force–Displacement Graphs',
    latex: 'W = \\text{Signed Area under } F_x(x) \\text{ vs } x \\text{ curve} = \\text{Area}_{\\text{above}} - \\text{Area}_{\\text{below}}',
    plainTextEquation: 'W = Area under F-x curve = Area_above - Area_below',
    searchTerms: ['area under F-x graph', 'force displacement graph area', 'graphical work', 'signed area'],
    aliases: ['F-x Graph Area Rule', 'Graphical Work Interpretation'],
    variables: [],
    description: 'On a graph of force F_x versus position x, geometric area bounded above the x-axis represents positive work (+), while area below the x-axis represents negative work (-). Net work is their algebraic sum.',
    whenToUse: 'Use when exam questions provide triangular, trapezoidal, or piecewise linear F-x diagrams.',
    validityConditions: 'Horizontal axis MUST be position x (m), NOT time t (which would give impulse!).',
    restrictions: 'Never treat area below the horizontal axis as positive work.',
    examInsight: 'Crucial IISER trap: Confusing an F-x graph (Area = Work = ΔK) with an F-t graph (Area = Impulse = Δp).'
  },
  {
    id: 'f-m3-04',
    chapterId: 'phy_work_energy_power',
    moduleId: 3,
    moduleTitle: 'Work Done by Variable Forces',
    entryType: 'formula',
    title: 'Work from a Linear Force Function',
    subtitle: 'Analytical Solution for F(x) = ax + b',
    latex: 'F_x(x) = ax + b \\implies W = \\frac{a}{2}(x_f^2 - x_i^2) + b(x_f - x_i)',
    plainTextEquation: 'W = (a/2)*(x_f^2 - x_i^2) + b*(x_f - x_i)',
    searchTerms: ['linear force work', 'F = ax + b work', 'trapezoidal work formula'],
    aliases: ['Linear Force Formula', 'Trapezoidal Work'],
    variables: [
      { symbol: 'a', meaning: 'Slope of force-position line', unit: 'N/m' },
      { symbol: 'b', meaning: 'Force intercept at x = 0', unit: 'N' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Exact analytical integration of a linear force function F(x) = ax + b over interval [x_i, x_f]. Geometrically equivalent to the area of a trapezoid.',
    whenToUse: 'Use for quick-kill solutions of linear ramp forces.',
    validityConditions: 'Valid across intervals where the linear relationship holds.',
    restrictions: 'Ensure a has units N/m and b has units N.',
    examInsight: 'If F = 2x + 3 from x = 0 to 2 m: W = (2/2)(4 - 0) + 3(2 - 0) = 4 + 6 = 10 J.'
  },
  {
    id: 'f-m3-05',
    chapterId: 'phy_work_energy_power',
    moduleId: 3,
    moduleTitle: 'Work Done by Variable Forces',
    entryType: 'formula',
    title: 'Work from a Power-Law Force',
    subtitle: 'Integration of Monomial Force Laws F = k x^n',
    latex: 'F_x(x) = k x^n \\implies W = \\frac{k}{n+1}(x_f^{n+1} - x_i^{n+1}) \\quad (n \\ne -1)',
    plainTextEquation: 'W = [k / (n+1)] * (x_f^(n+1) - x_i^(n+1)) for n != -1',
    searchTerms: ['power law force', 'F = k x^n work', 'polynomial force work'],
    aliases: ['Power-Law Work Formula', 'Monomial Force Integral'],
    variables: [
      { symbol: 'k', meaning: 'Force constant', unit: 'N/m^n' },
      { symbol: 'n', meaning: 'Exponent of position dependence', unit: '-' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'General integration formula for power-law forces. For a spring (n = 1, k = -k_s), it yields -1/2 k_s(x_f² - x_i²). For n = -1, the integral is logarithmic W = k ln(x_f / x_i).',
    whenToUse: 'Use for non-linear elastic springs (e.g. F = -cx³), molecular potentials, or aerodynamic drag approximations.',
    validityConditions: 'n ≠ -1; interval does not cross singularities (such as x = 0 for negative n).',
    restrictions: 'Units of k depend on the exponent n: [k] = N·m⁻ⁿ.',
    examInsight: 'For F = -cx³, W = -c/4 (x_f⁴ - x_i⁴).'
  },
  {
    id: 'f-m3-06',
    chapterId: 'phy_work_energy_power',
    moduleId: 3,
    moduleTitle: 'Work Done by Variable Forces',
    entryType: 'formula',
    title: 'Work Done by a Time-Varying Force',
    subtitle: 'Integration Over Velocity and Time',
    latex: 'W = \\int_{t_i}^{t_f} \\vec{F}(t) \\cdot \\vec{v}(t) \\, dt = \\int_{t_i}^{t_f} P(t) \\, dt',
    plainTextEquation: 'W = integral(F(t) . v(t) dt from t_i to t_f)',
    searchTerms: ['time varying force work', 'integral F(t) v(t) dt', 'work from power integral'],
    aliases: ['Time-Dependent Work', 'Power Integral for Work'],
    variables: [
      { symbol: '\\vec{F}(t)', meaning: 'Time-dependent force vector', unit: 'N' },
      { symbol: '\\vec{v}(t)', meaning: 'Instantaneous velocity vector', unit: 'm/s' },
      { symbol: 'P(t)', meaning: 'Instantaneous power: F(t) · v(t)', unit: 'W' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'When force and velocity are known as functions of time t, work is obtained by integrating their instantaneous dot product (instantaneous power P) over the time interval.',
    whenToUse: 'Use when motion is parameterized by time t rather than position x.',
    validityConditions: 'Continuous force and velocity functions over [t_i, t_f].',
    restrictions: 'Always compute the vector dot product before integrating scalar time.',
    examInsight: 'If a constant force F acts on a body starting from rest, v(t) = at = (F/m)t, so W = ∫ F(F/m)t dt = 1/2 (F²/m)t².'
  },
  {
    id: 'f-m3-07',
    chapterId: 'phy_work_energy_power',
    moduleId: 3,
    moduleTitle: 'Work Done by Variable Forces',
    entryType: 'formula',
    title: 'Variable-Force Work–Energy Theorem',
    subtitle: 'Proof via Calculus of Infinitesimal Work Elements',
    latex: 'W_{\\mathrm{net}} = \\int_{x_i}^{x_f} F_{\\mathrm{net}} \\, dx = \\int_{v_i}^{v_f} m v \\, dv = \\frac{1}{2}m(v_f^2 - v_i^2)',
    plainTextEquation: 'W_net = integral(F dx) = integral(m v dv) = 0.5*m*(v_f^2 - v_i^2)',
    searchTerms: ['variable force work energy theorem', 'calculus proof work energy', 'integral m v dv'],
    aliases: ['Calculus Work–Energy Theorem', 'Differential Work Energy Proof'],
    variables: [],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Rigorous calculus proof that the work–energy theorem holds universally for variable forces: substituting F = m(dv/dt) and dx = v dt transforms the position integral into ∫ mv dv = 1/2 m(v_f² - v_i²).',
    whenToUse: 'Proves the universal validity of W_net = ΔK even when force varies wildly along the path.',
    validityConditions: 'Classical constant-mass particle.',
    restrictions: 'Path must be continuous.',
    examInsight: 'This confirms that W_net = ΔK is an exact theorem of Newtonian mechanics, not an empirical approximation.'
  },
  {
    id: 'f-m3-08',
    chapterId: 'phy_work_energy_power',
    moduleId: 3,
    moduleTitle: 'Work Done by Variable Forces',
    entryType: 'formula',
    title: 'Piecewise Force Work Integration',
    subtitle: 'Partitioning Discontinuous Force Functions',
    latex: 'W_{\\mathrm{total}} = \\sum_{k=1}^{n} W_k = \\int_{x_0}^{x_1} F_1(x)\\,dx + \\int_{x_1}^{x_2} F_2(x)\\,dx + \\dots',
    plainTextEquation: 'W_total = sum(W_k) = int_x0^x1 F1 dx + int_x1^x2 F2 dx + ...',
    searchTerms: ['piecewise force work', 'segmented work', 'multistage force'],
    aliases: ['Piecewise Work Rule', 'Segmented Force Integration'],
    variables: [],
    description: 'When the force law changes abruptly across different spatial zones (e.g. entering a rough patch or hitting a spring buffer), total work is the algebraic sum of the integrals over each separate segment.',
    whenToUse: 'Use for composite graphs (e.g. 0 to 2 m constant, 2 to 4 m linear ramp).',
    validityConditions: 'Valid across piecewise continuous intervals.',
    restrictions: 'Do not extrapolate a single force law beyond its domain of definition.',
    examInsight: 'Calculate the geometric area of each geometric shape (rectangle, triangle) separately and sum them algebraically.'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 04: POTENTIAL ENERGY AND CONSERVATIVE FORCES
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m4-01',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'formula',
    title: 'Potential Energy Definition from Conservative Work',
    subtitle: 'Negative Work of a Conservative Force',
    latex: 'W_c = -\\Delta U = -(U_f - U_i) = U_i - U_f',
    plainTextEquation: 'W_c = - Delta U = U_i - U_f',
    searchTerms: ['potential energy definition', 'W_c = -delta U', 'conservative force work', 'U_i - U_f'],
    aliases: ['Potential Energy Relation', 'Conservative Work Equation'],
    variables: [
      { symbol: 'W_c', meaning: 'Work done BY the conservative force', unit: 'J' },
      { symbol: '\\Delta U', meaning: 'Change in potential energy (U_f - U_i)', unit: 'J' },
      { symbol: 'U_i, U_f', meaning: 'Initial and final potential energies', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Potential energy U can only be defined for conservative forces. The work done BY a conservative force equals the exact negative change in the system’s potential energy.',
    whenToUse: 'Fundamental definition of potential energy in all branches of physics.',
    validityConditions: 'Applicable strictly to CONSERVATIVE forces (gravity, springs, electrostatic).',
    restrictions: 'Never attempt to define a potential energy function for non-conservative forces like friction or air drag!',
    examInsight: 'When a body falls, gravity does POSITIVE work (W_g > 0), so gravitational potential energy DECREASES (ΔU_g < 0).'
  },
  {
    id: 'f-m4-02',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'rule',
    title: 'Arbitrary Reference Level of Potential Energy',
    subtitle: 'Only Differences in Potential Energy Have Physical Meaning',
    latex: 'U(x) = U_0(x) + C \\implies \\Delta U = U(x_f) - U(x_i) = U_0(x_f) - U_0(x_i)',
    plainTextEquation: 'U(x) = U0(x) + C; Delta U is independent of constant C',
    searchTerms: ['reference level potential energy', 'arbitrary zero potential', 'potential difference physical'],
    aliases: ['Reference Zero Rule', 'Potential Energy Invariance'],
    variables: [
      { symbol: 'C', meaning: 'Arbitrary constant reference value', unit: 'J' }
    ],
    description: 'The absolute numerical value of potential energy at any point is physically arbitrary and depends on the chosen zero-reference level. Only potential-energy DIFFERENCES (ΔU) are physically observable and produce force.',
    whenToUse: 'Choose the zero reference level (e.g. ground level y = 0 or natural spring length x = 0) to make calculations simplest.',
    validityConditions: 'Universal property of potential energy.',
    restrictions: 'A negative potential energy value (U < 0) is physically completely valid.',
    examInsight: 'Shifting the reference level by adding +100 J changes U everywhere, but changes ΔU by exactly ZERO and leaves all forces completely unaffected.'
  },
  {
    id: 'f-m4-03',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'formula',
    title: '1D Conservative Force from Potential Energy',
    subtitle: 'Negative Spatial Derivative of Potential Energy',
    latex: 'F_x = -\\frac{dU}{dx}',
    plainTextEquation: 'F_x = - dU/dx',
    searchTerms: ['force from potential energy', 'F = -dU/dx', 'negative spatial derivative', 'slope of potential energy'],
    aliases: ['Force-Potential Derivative', 'Negative Gradient 1D'],
    variables: [
      { symbol: 'F_x', meaning: 'Force component along the x-axis', unit: 'N' },
      { symbol: 'dU/dx', meaning: 'Derivative (slope) of potential energy with respect to position', unit: 'J/m = N' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'In 1D, conservative force is the negative derivative of potential energy with respect to position. A particle is always pushed in the direction of DECREASING potential energy (downhill on a U-x plot).',
    whenToUse: 'Use to find force, equilibrium points, and oscillation frequencies from a given U(x) function.',
    validityConditions: 'Differentiable 1D conservative potential function.',
    restrictions: 'The minus sign is essential! Force points opposite to the slope dU/dx.',
    examInsight: 'If dU/dx > 0 (positive slope), F_x < 0 (force pushes in negative x direction). If dU/dx < 0, F_x > 0.'
  },
  {
    id: 'f-m4-04',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'formula',
    title: '3D Conservative Force as Negative Gradient',
    subtitle: 'Vector Gradient of Multi-Dimensional Potential',
    latex: '\\vec{F} = -\\nabla U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right)',
    plainTextEquation: 'F = - grad(U) = -(dU/dx i + dU/dy j + dU/dz k)',
    searchTerms: ['gradient of potential', 'F = -grad U', '3D conservative force', 'partial derivatives potential'],
    aliases: ['Negative Gradient Law', '3D Force from Potential'],
    variables: [
      { symbol: '\\vec{F}', meaning: '3D force vector', unit: 'N' },
      { symbol: '\\nabla U', meaning: 'Gradient vector of scalar potential field U(x, y, z)', unit: 'N' }
    ],
    siUnit: 'N (Newton)',
    dimensionalFormula: '[M L T^{-2}]',
    description: 'In 3D space, conservative force is the negative gradient vector of the scalar potential energy field. The force vector points in the direction of steepest potential descent.',
    whenToUse: 'Use for 3D potential functions such as U(x, y, z) = k(x² + y² + z²).',
    validityConditions: 'Differentiable scalar potential field in 3D.',
    restrictions: 'Each Cartesian component is evaluated via partial differentiation holding other variables constant.',
    examInsight: 'If U(x, y) = 3x²y, then F_x = -∂U/∂x = -6xy and F_y = -∂U/∂y = -3x².'
  },
  {
    id: 'f-m4-05',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'formula',
    title: 'Closed-Path and Path-Independence Criteria',
    subtitle: 'Two Definitive Properties of Conservative Forces',
    latex: '\\oint \\vec{F}_c \\cdot d\\vec{r} = 0 \\iff W_c(A \\rightarrow B) = U(A) - U(B) \\quad (\\text{path-independent})',
    plainTextEquation: 'oint F_c . dr = 0 <=> Work depends only on endpoints',
    searchTerms: ['closed path work zero', 'conservative force criteria', 'path independent work', 'loop integral zero'],
    aliases: ['Conservative Force Criteria', 'Path Independence Principle'],
    variables: [],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'A force is conservative if and only if: (1) Work done around any closed loop is zero, OR (2) Work done between any two points depends solely on the endpoints, completely independent of the path taken.',
    whenToUse: 'Use to test whether a given force field is conservative or non-conservative.',
    validityConditions: 'Conservative force field.',
    restrictions: 'For non-conservative forces like friction, work around a closed loop is strictly negative (W_friction < 0).',
    examInsight: 'If you push a block around a closed circle of perimeter L on a rough table, work done by friction is -μ_k N L ≠ 0!'
  },
  {
    id: 'f-m4-06',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'formula',
    title: 'Gravitational Potential Energy Near Earth’s Surface',
    subtitle: 'Linear Height Dependence in Uniform Field',
    latex: 'U_g(y) = m g y + C; \\qquad \\Delta U_g = m g (y_f - y_i)',
    plainTextEquation: 'U_g = m * g * y; Delta U_g = m * g * (y_f - y_i)',
    searchTerms: ['gravitational potential energy', 'U = mgh', 'Delta U = mg delta h', 'gravity potential'],
    aliases: ['Gravitational Potential Energy', 'U = mgy'],
    variables: [
      { symbol: 'U_g', meaning: 'Gravitational potential energy', unit: 'J' },
      { symbol: 'm', meaning: 'Mass of the body', unit: 'kg' },
      { symbol: 'g', meaning: 'Local gravitational acceleration', unit: 'm/s²' },
      { symbol: 'y', meaning: 'Vertical coordinate directed upwards', unit: 'm' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Near Earth’s surface where g is uniform, gravitational potential energy increases linearly with vertical height y measured upward.',
    whenToUse: 'Use for all standard terrestrial mechanics problems (ramps, pendulums, falling masses).',
    validityConditions: 'Heights small compared to Earth’s radius (h << R_earth) so g is constant.',
    restrictions: 'At astronomical distances, use the universal inverse-r form U = -G M m / r.',
    examInsight: 'Test D: For m = 2 kg, g = 10 m/s², height gain Δy = 3 m: ΔU_g = 2 × 10 × 3 = 60 J, and W_gravity = -60 J.'
  },
  {
    id: 'f-m4-07',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'formula',
    title: 'Work Done by Gravity',
    subtitle: 'Direct Height Difference Formula',
    latex: 'W_g = m g (y_i - y_f) = -\\Delta U_g',
    plainTextEquation: 'W_g = m * g * (y_i - y_f) = - Delta U_g',
    searchTerms: ['work done by gravity', 'W_g = mg(y_i - y_f)', 'gravity work formula'],
    aliases: ['Gravity Work Formula', 'Work of Weight'],
    variables: [
      { symbol: 'W_g', meaning: 'Work done by gravitational weight force', unit: 'J' },
      { symbol: 'y_i - y_f', meaning: 'Net vertical downward displacement', unit: 'm' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Work done by gravity depends ONLY on initial and final vertical heights, completely independent of horizontal displacement or path trajectory.',
    whenToUse: 'Use on roller coasters, pendulum swings, or ski slopes to compute gravity work in one step.',
    validityConditions: 'Uniform gravity approximation.',
    restrictions: 'Horizontal displacement does zero work because gravity is strictly vertical (cos 90° = 0).',
    examInsight: 'A body moving down a staircase or curved slide experiences the exact same gravitational work mgh as one dropped vertically.'
  },
  {
    id: 'f-m4-08',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'rule',
    title: 'Equilibrium Types from Potential Energy Curves',
    subtitle: 'Stable, Unstable, and Neutral Equilibrium Criteria',
    latex: '\\frac{dU}{dx} = 0 \\implies \\text{Equilibrium}; \\quad \\frac{d^2U}{dx^2} > 0 \\implies \\text{Stable}; \\quad \\frac{d^2U}{dx^2} < 0 \\implies \\text{Unstable}; \\quad \\frac{d^2U}{dx^2} = 0 \\implies \\text{Neutral}',
    plainTextEquation: 'dU/dx = 0 => Equilibrium. d2U/dx2 > 0: Stable; d2U/dx2 < 0: Unstable; d2U/dx2 = 0: Neutral',
    searchTerms: ['equilibrium stability', 'stable equilibrium', 'unstable equilibrium', 'd2U/dx2 > 0', 'potential energy curve'],
    aliases: ['Equilibrium Stability Rule', 'U-x Curve Classification'],
    variables: [],
    description: 'At equilibrium, force F = -dU/dx = 0 (horizontal tangent). The second derivative determines stability: (1) Local minimum (d²U/dx² > 0) is STABLE (restoring force); (2) Local maximum (d²U/dx² < 0) is UNSTABLE (destabilizing force); (3) Flat region (d²U/dx² = 0) is NEUTRAL.',
    whenToUse: 'Standard question type analyzing potential energy curves U(x).',
    validityConditions: 'Differentiable 1D potential energy curve.',
    restrictions: 'Higher order derivatives must be evaluated if d²U/dx² = 0.',
    examInsight: 'Small oscillations around a stable equilibrium have angular frequency ω = √[(d²U/dx²) / m].'
  },
  {
    id: 'f-m4-09',
    chapterId: 'phy_work_energy_power',
    moduleId: 4,
    moduleTitle: 'Potential Energy and Conservative Forces',
    entryType: 'rule',
    title: 'Conservative vs Non-Conservative Forces Comparison',
    subtitle: 'Thermodynamic and Path Differences',
    latex: 'W_c \\text{ is path-independent (stores recoverable energy)}; \\quad W_{\\mathrm{nc}} \\text{ is path-dependent (dissipates into heat/sound)}',
    plainTextEquation: 'Conservative forces store recoverable U; Non-conservative dissipate energy',
    searchTerms: ['conservative vs non-conservative', 'dissipative forces', 'path dependent friction', 'reversible energy'],
    aliases: ['Force Classification Rule', 'Conservative Criteria'],
    variables: [],
    description: 'Conservative forces (gravity, springs, electrostatic) store energy reversibly as potential energy without loss. Non-conservative forces (friction, viscosity, drag) dissipate mechanical energy into thermal or acoustic energy.',
    whenToUse: 'Use to decide whether mechanical energy is conserved in a problem.',
    validityConditions: 'Universal classification in mechanics.',
    restrictions: 'Friction always opposes instantaneous relative velocity, making its work accumulate monotonically with total path length.',
    examInsight: 'If non-conservative forces do work, mechanical energy E = K + U is NOT conserved!'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 05: CONSERVATION OF MECHANICAL ENERGY
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m5-01',
    chapterId: 'phy_work_energy_power',
    moduleId: 5,
    moduleTitle: 'Conservation of Mechanical Energy',
    entryType: 'formula',
    title: 'Mechanical Energy Definition',
    subtitle: 'Sum of Kinetic and Potential Energy',
    latex: 'E_{\\mathrm{mech}} = K + U',
    plainTextEquation: 'E_mech = K + U',
    searchTerms: ['mechanical energy', 'E = K + U', 'total mechanical energy', 'kinetic plus potential'],
    aliases: ['Mechanical Energy Formula', 'Total Mechanical Energy'],
    variables: [
      { symbol: 'E_{\\mathrm{mech}}', meaning: 'Total mechanical energy of the system', unit: 'J' },
      { symbol: 'K', meaning: 'Total kinetic energy', unit: 'J' },
      { symbol: 'U', meaning: 'Total potential energy (gravitational, elastic, etc.)', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Total mechanical energy of a system is defined as the sum of its macroscopic kinetic energy and all relevant internal potential energies.',
    whenToUse: 'State variable tracked in all energy conservation analyses.',
    validityConditions: 'All potential energy forms relevant to the system must be included in U.',
    restrictions: 'Does not include microscopic thermal energy or chemical energy.',
    examInsight: 'In an isolated conservative system, K and U continuously transform into each other while E_mech remains strictly constant.'
  },
  {
    id: 'f-m5-02',
    chapterId: 'phy_work_energy_power',
    moduleId: 5,
    moduleTitle: 'Conservation of Mechanical Energy',
    entryType: 'formula',
    title: 'Principle of Conservation of Mechanical Energy',
    subtitle: 'Constant Mechanical Energy Under Conservative Forces',
    latex: 'K_i + U_i = K_f + U_f \\iff \\Delta E_{\\mathrm{mech}} = 0 \\quad (\\text{when } W_{\\mathrm{nc}} = 0)',
    plainTextEquation: 'K_i + U_i = K_f + U_f <=> Delta E_mech = 0',
    searchTerms: ['conservation of mechanical energy', 'K_i + U_i = K_f + U_f', 'conservative system', 'Delta E = 0'],
    aliases: ['Law of Conservation of Mechanical Energy', 'Energy Conservation Equation'],
    variables: [
      { symbol: 'K_i, U_i', meaning: 'Initial kinetic and potential energies', unit: 'J' },
      { symbol: 'K_f, U_f', meaning: 'Final kinetic and potential energies', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'If only conservative forces perform work on a system (no friction, no drag, no external non-conservative work), the total mechanical energy remains strictly constant over time.',
    whenToUse: 'Use for pendulums, roller coasters on smooth tracks, ideal springs, and projectile motion in vacuum.',
    validityConditions: 'W_nc = 0 (no non-conservative forces do net work).',
    restrictions: 'Mechanical energy is NOT universally conserved: friction, inelastic collisions, and motors alter E_mech.',
    examInsight: 'Decrease in potential energy equals increase in kinetic energy: -ΔU = ΔK.'
  },
  {
    id: 'f-m5-03',
    chapterId: 'phy_work_energy_power',
    moduleId: 5,
    moduleTitle: 'Conservation of Mechanical Energy',
    entryType: 'formula',
    title: 'Gravitational Speed–Height Conservation',
    subtitle: 'Energy Exchange Under Uniform Gravity',
    latex: '\\frac{1}{2} m v_i^2 + m g y_i = \\frac{1}{2} m v_f^2 + m g y_f \\implies v_f = \\sqrt{v_i^2 + 2g(y_i - y_f)}',
    plainTextEquation: '0.5*m*v_i^2 + m*g*y_i = 0.5*m*v_f^2 + m*g*y_f => v_f = sqrt(v_i^2 + 2*g*(y_i - y_f))',
    searchTerms: ['gravitational energy conservation', 'v_f = sqrt(v_i^2 + 2gh)', 'falling body speed', 'height to speed'],
    aliases: ['Gravitational Velocity Formula', 'Height-Speed Relation'],
    variables: [
      { symbol: 'y_i - y_f', meaning: 'Vertical drop height h', unit: 'm' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'When a body moves under gravity without friction, mass m cancels completely: final speed depends solely on initial speed and net vertical drop (y_i - y_f).',
    whenToUse: 'Use for sliding down any smooth ramp, loop-the-loop, or swinging pendulum.',
    validityConditions: 'Frictionless surface, vacuum (no air drag).',
    restrictions: 'Independent of path shape or mass of the body.',
    examInsight: 'Two bodies of masses 1 kg and 100 kg released from the same height on a frictionless curved track reach the bottom with IDENTICAL speed.'
  },
  {
    id: 'f-m5-04',
    chapterId: 'phy_work_energy_power',
    moduleId: 5,
    moduleTitle: 'Conservation of Mechanical Energy',
    entryType: 'formula',
    title: 'Torricelli Free-Fall Speed from Rest',
    subtitle: 'Speed After Dropping Through Vertical Height h',
    latex: 'v = \\sqrt{2gh}',
    plainTextEquation: 'v = sqrt(2 * g * h)',
    searchTerms: ['v = sqrt(2gh)', 'free fall speed', 'torricelli speed', 'drop through height h'],
    aliases: ['Torricelli Speed', 'Free Fall Velocity'],
    variables: [
      { symbol: 'v', meaning: 'Speed acquired after vertical descent h', unit: 'm/s' },
      { symbol: 'h', meaning: 'Vertical drop height', unit: 'm' },
      { symbol: 'g', meaning: 'Gravitational acceleration', unit: 'm/s²' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'The speed acquired by a body released from rest after falling through a vertical height h under gravity alone: mgh = 1/2 mv² => v = √(2gh).',
    whenToUse: 'Universal shortcut for free fall, smooth ramps, or pendulum bob released from height h.',
    validityConditions: 'Released from rest (v_i = 0); no non-conservative dissipation.',
    restrictions: 'Applies to vertical displacement h; horizontal displacement does not contribute.',
    examInsight: 'Test E: Falling from rest through h = 5 m with g = 10 m/s²: v = √(2 × 10 × 5) = √100 = 10 m/s.'
  },
  {
    id: 'f-m5-05',
    chapterId: 'phy_work_energy_power',
    moduleId: 5,
    moduleTitle: 'Conservation of Mechanical Energy',
    entryType: 'formula',
    title: 'Work of Non-Conservative Forces (Extended Theorem)',
    subtitle: 'Change in Mechanical Energy Equals Non-Conservative Work',
    latex: 'W_{\\mathrm{nc}} = \\Delta E_{\\mathrm{mech}} = (K_f + U_f) - (K_i + U_i)',
    plainTextEquation: 'W_nc = Delta E_mech = (K_f + U_f) - (K_i + U_i)',
    searchTerms: ['work non-conservative forces', 'W_nc = delta E', 'extended work energy theorem', 'dissipative work'],
    aliases: ['Extended Work–Energy Theorem', 'Non-Conservative Energy Equation'],
    variables: [
      { symbol: 'W_{\\mathrm{nc}}', meaning: 'Work done by non-conservative forces (friction, drag, applied motor)', unit: 'J' },
      { symbol: '\\Delta E_{\\mathrm{mech}}', meaning: 'Net change in mechanical energy', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'When non-conservative forces act, the change in total mechanical energy exactly equals the work done by those non-conservative forces: K_i + U_i + W_nc = K_f + U_f.',
    whenToUse: 'Use whenever friction, air drag, or a motor is present in an energy problem.',
    validityConditions: 'All conservative forces are accounted for via potential energy U.',
    restrictions: 'If W_nc < 0 (friction), mechanical energy decreases; if W_nc > 0 (motor), mechanical energy increases.',
    examInsight: 'This equation elegantly separates conservative forces (inside U) from dissipative forces (inside W_nc).'
  },
  {
    id: 'f-m5-06',
    chapterId: 'phy_work_energy_power',
    moduleId: 5,
    moduleTitle: 'Conservation of Mechanical Energy',
    entryType: 'formula',
    title: 'Frictional Energy Dissipation',
    subtitle: 'Mechanical Energy Converted to Thermal Energy',
    latex: 'W_f = - f_k D = - \\mu_k N D \\implies \\Delta E_{\\mathrm{mech}} = - \\mu_k N D',
    plainTextEquation: 'W_f = - f_k * D = - mu_k * N * D',
    searchTerms: ['frictional energy loss', 'W_friction = - f_k D', 'thermal energy dissipated friction'],
    aliases: ['Friction Work Formula', 'Frictional Dissipation Equation'],
    variables: [
      { symbol: 'W_f', meaning: 'Work done by kinetic friction (always negative)', unit: 'J' },
      { symbol: 'f_k', meaning: 'Kinetic friction force: μ_k N', unit: 'N' },
      { symbol: 'D', meaning: 'Total distance slid along the contact surface', unit: 'm' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Kinetic friction always opposes relative sliding, doing negative work -f_k D that irreversibly converts mechanical energy into internal thermal energy.',
    whenToUse: 'Use to calculate stopping distance on rough surfaces or temperature rise from friction.',
    validityConditions: 'Constant kinetic friction coefficient μ_k and normal force N along distance D.',
    restrictions: 'D is total distance travelled, NOT net vector displacement!',
    examInsight: 'If a body slides 5 m right and then 5 m left back to the start, D = 10 m (NOT zero!). Friction work is -10 f_k.'
  },
  {
    id: 'f-m5-07',
    chapterId: 'phy_work_energy_power',
    moduleId: 5,
    moduleTitle: 'Conservation of Mechanical Energy',
    entryType: 'formula',
    title: 'Mechanical Energy Loss (Dissipation Magnitude)',
    subtitle: 'Positive Quantifier of Energy Converted to Other Forms',
    latex: 'E_{\\mathrm{loss}} = E_{\\mathrm{mech}, i} - E_{\\mathrm{mech}, f} = - W_{\\mathrm{nc}} \\ge 0',
    plainTextEquation: 'E_loss = E_mech,i - E_mech,f = - W_nc >= 0',
    searchTerms: ['energy loss', 'mechanical energy lost', 'dissipated energy', 'E_loss = E_i - E_f'],
    aliases: ['Energy Loss Formula', 'Dissipated Energy Expression'],
    variables: [
      { symbol: 'E_{\\mathrm{loss}}', meaning: 'Positive magnitude of mechanical energy lost', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'The positive quantity representing mechanical energy converted into non-mechanical forms (heat, sound, deformation). By the First Law of Thermodynamics, total energy is conserved.',
    whenToUse: 'Use when questions ask: "How much mechanical energy was lost to friction?"',
    validityConditions: 'E_mech,i >= E_mech,f for passive dissipative systems.',
    restrictions: 'Energy is NOT destroyed; it is transformed into microscopic thermal energy.',
    examInsight: 'Always state E_loss as a positive value: "15 J of mechanical energy was lost as heat."'
  },
  {
    id: 'f-m5-08',
    chapterId: 'phy_work_energy_power',
    moduleId: 5,
    moduleTitle: 'Conservation of Mechanical Energy',
    entryType: 'formula',
    title: 'Rough Incline Energy Balance',
    subtitle: 'Combined Gravity, Friction, and Kinetic Energy on a Slope',
    latex: 'm g h = \\frac{1}{2} m v^2 + f_k L = \\frac{1}{2} m v^2 + \\mu_k m g \\cos\\theta \\left(\\frac{h}{\\sin\\theta}\\right)',
    plainTextEquation: 'm*g*h = 0.5*m*v^2 + f_k * L',
    searchTerms: ['rough incline energy balance', 'mgh = 1/2 mv^2 + fk L', 'sliding down rough incline energy'],
    aliases: ['Rough Incline Energy Equation', 'Slope Energy Balance'],
    variables: [
      { symbol: 'h', meaning: 'Vertical height of the incline', unit: 'm' },
      { symbol: 'L', meaning: 'Length along the incline slope (L = h / sin θ)', unit: 'm' },
      { symbol: '\\theta', meaning: 'Incline angle', unit: 'deg' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Initial potential energy mgh converts into final kinetic energy (1/2 mv²) PLUS work done against friction (f_k L = μ_k mg cos θ · L).',
    whenToUse: 'Fastest method to find the velocity of a block sliding down a rough incline of height h.',
    validityConditions: 'Constant friction coefficient μ_k and straight incline.',
    restrictions: 'Block must start from rest; otherwise add 1/2 m u² to the left-hand side.',
    examInsight: 'Dividing by m yields gh = 1/2 v² + μ_k g h cot θ, which shows mass m cancels out!'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 06: POTENTIAL ENERGY OF A SPRING
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m6-01',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Hooke’s Law for an Ideal Elastic Spring',
    subtitle: 'Linear Restoring Spring Force',
    latex: 'F_s = - k x, \\qquad |F_s| = k |x|',
    plainTextEquation: 'F_s = - k * x; |F_s| = k * |x|',
    searchTerms: ["hooke's law", 'spring force', 'F = -kx', 'restoring force spring', 'spring constant k'],
    aliases: ["Hooke's Law", 'Linear Spring Restoring Force'],
    variables: [
      { symbol: 'F_s', meaning: 'Restoring force exerted BY the spring on the attached body', unit: 'N' },
      { symbol: 'k', meaning: 'Spring constant (stiffness)', unit: 'N/m' },
      { symbol: 'x', meaning: 'Signed deformation from natural unstretched length (x > 0: stretched, x < 0: compressed)', unit: 'm' }
    ],
    siUnit: 'N (Newton); k is in N/m = kg/s²',
    dimensionalFormula: '[M T^{-2}] for k; [M L T^{-2}] for F_s',
    description: 'An ideal spring exerts a restoring force directly proportional to its deformation from natural length, always directed opposite to the displacement towards the relaxed equilibrium position.',
    whenToUse: 'Fundamental law for linear elastic elements.',
    validityConditions: 'Valid within the elastic proportional limit.',
    restrictions: 'x is measured strictly from the relaxed natural length, NOT from the fixed wall!',
    examInsight: 'If x > 0 (stretched to the right), F_s < 0 (spring pulls back to the left). If x < 0 (compressed), F_s > 0 (spring pushes back to the right).'
  },
  {
    id: 'f-m6-02',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Spring Potential Energy',
    subtitle: 'Parabolic Elastic Energy Storage',
    latex: 'U_s = \\frac{1}{2} k x^2',
    plainTextEquation: 'U_s = 0.5 * k * x^2',
    searchTerms: ['spring potential energy', 'U = 1/2 k x^2', 'elastic potential energy', 'spring energy stored'],
    aliases: ['Spring Potential Energy Formula', 'Elastic Energy Expression'],
    variables: [
      { symbol: 'U_s', meaning: 'Potential energy stored in the deformed spring', unit: 'J' },
      { symbol: 'k', meaning: 'Spring stiffness constant', unit: 'N/m' },
      { symbol: 'x', meaning: 'Deformation (elongation or compression) from relaxed length', unit: 'm' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'The elastic potential energy stored in a spring with zero reference chosen at its natural length (x = 0). Because x is squared, U_s is ALWAYS positive for both extension and compression.',
    whenToUse: 'Use whenever a spring is stretched or compressed by distance x.',
    validityConditions: 'Ideal linear spring obeying Hooke’s law.',
    restrictions: 'U_s >= 0 always; a spring cannot store negative elastic potential energy.',
    examInsight: 'Test F: For k = 200 N/m, x = 0.10 m: U_s = 1/2 × 200 × (0.10)² = 100 × 0.01 = 1 J.'
  },
  {
    id: 'f-m6-03',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Change in Spring Potential Energy',
    subtitle: 'Energy Difference Between Two Deformation States',
    latex: '\\Delta U_s = U_f - U_i = \\frac{1}{2} k (x_f^2 - x_i^2)',
    plainTextEquation: 'Delta U_s = 0.5 * k * (x_f^2 - x_i^2)',
    searchTerms: ['change in spring potential energy', 'Delta U_s', '1/2 k (xf^2 - xi^2)'],
    aliases: ['Delta U_s Formula', 'Spring Energy Difference'],
    variables: [
      { symbol: 'x_i, x_f', meaning: 'Initial and final spring deformations', unit: 'm' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'The change in stored elastic energy as the spring deformation changes from x_i to x_f. It is positive if deformation increases (|x_f| > |x_i|) and negative if it relaxes towards zero.',
    whenToUse: 'Use when a spring is stretched further from an already extended state.',
    validityConditions: 'Linear spring behavior throughout.',
    restrictions: 'Notice that stretching from 0 to x requires 1/2 k x², but stretching further from x to 2x requires 1/2 k (4x² - x²) = 3/2 k x² (THREE TIMES MORE WORK!).',
    examInsight: 'Common trap: Stretching a spring from x to 2x requires 3 times more work than stretching from 0 to x, NOT the same work!'
  },
  {
    id: 'f-m6-04',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Work Done by the Spring Force',
    subtitle: 'Negative Change in Spring Potential Energy',
    latex: 'W_s = - \\Delta U_s = \\frac{1}{2} k (x_i^2 - x_f^2)',
    plainTextEquation: 'W_s = 0.5 * k * (x_i^2 - x_f^2)',
    searchTerms: ['work done by spring', 'W_s = 1/2 k (xi^2 - xf^2)', 'spring work formula'],
    aliases: ['Spring Work Formula', 'Work Done by Elastic Force'],
    variables: [
      { symbol: 'W_s', meaning: 'Work done BY the spring force', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Work done BY the spring on the attached body. When a spring returns towards its natural length (relaxing), it does positive work; when being pulled away from natural length, it does negative work.',
    whenToUse: 'Use in the work–energy theorem when spring force is treated as an external force.',
    validityConditions: 'Ideal linear spring.',
    restrictions: 'Do not confuse W_s (work done BY the spring) with W_ext (work done BY YOU ON the spring). They are equal and opposite in quasi-static motion.',
    examInsight: 'Test F: Releasing a spring from x = 0.10 m back to natural length (x = 0): W_s = 1/2 × 200 × (0.10² - 0) = +1 J.'
  },
  {
    id: 'f-m6-05',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Work Done by an External Agent to Stretch a Spring',
    subtitle: 'Quasi-Static External Work',
    latex: 'W_{\\mathrm{ext}} = \\Delta U_s = \\frac{1}{2} k (x_f^2 - x_i^2) \\quad (\\text{quasi-static, } \\Delta K = 0)',
    plainTextEquation: 'W_ext = Delta U_s = 0.5 * k * (x_f^2 - x_i^2)',
    searchTerms: ['external work on spring', 'work to stretch a spring', 'W_ext = 1/2 k x^2'],
    aliases: ['External Spring Work', 'Work Required to Extend Spring'],
    variables: [
      { symbol: 'W_{\\mathrm{ext}}', meaning: 'Work done BY the external agent stretching the spring slowly', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'The work done by an external applied force pulling a spring slowly without accelerating it (quasi-static process, F_ext = -F_s = kx) equals the positive change in stored potential energy.',
    whenToUse: 'Use to find energy required to compress or stretch a spring.',
    validityConditions: 'Quasi-static stretching (negligible kinetic energy change).',
    restrictions: 'If pulled rapidly, part of the external work goes into accelerating the attached mass (ΔK > 0).',
    examInsight: 'Work done to stretch a spring from natural length to x is W_ext = +1/2 k x².'
  },
  {
    id: 'f-m6-06',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Spring Energy in Terms of Restoring Force',
    subtitle: 'F² / 2k Formulation',
    latex: 'U_s = \\frac{F_s^2}{2k}',
    plainTextEquation: 'U_s = F_s^2 / (2*k)',
    searchTerms: ['spring energy force', 'U = F^2 / 2k', 'spring potential energy from force'],
    aliases: ['Force-Energy Spring Relation', 'U = F^2 / 2k Formula'],
    variables: [
      { symbol: 'F_s', meaning: 'Magnitude of the spring force at the given extension (F_s = kx)', unit: 'N' },
      { symbol: 'k', meaning: 'Spring constant', unit: 'N/m' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Expresses spring potential energy directly in terms of the applied tension force F_s rather than extension x. Analogous to capacitor electrostatic energy U = Q²/(2C) or inductor energy U = 1/2 L I².',
    whenToUse: 'Extremely fast when two springs are subjected to the SAME force (e.g. series connection): the softer spring stores MORE energy (U ∝ 1/k)!',
    validityConditions: 'Linear spring.',
    restrictions: 'Do not confuse with U = 1/2 k x² where energy is proportional to k for the same extension x.',
    examInsight: 'For equal stretching force F: U ∝ 1/k (weaker spring stores more energy). For equal extension x: U ∝ k (stiffer spring stores more energy).'
  },
  {
    id: 'f-m6-07',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Horizontal Mass–Spring Mechanical Energy',
    subtitle: 'Continuous Energy Exchange in Ideal Oscillator',
    latex: 'E = \\frac{1}{2} m v^2 + \\frac{1}{2} k x^2 = \\text{constant}',
    plainTextEquation: 'E = 0.5 * m * v^2 + 0.5 * k * x^2 = constant',
    searchTerms: ['mass spring energy', 'E = 1/2 mv^2 + 1/2 kx^2', 'oscillator mechanical energy'],
    aliases: ['Mass-Spring Energy Conservation', 'Oscillator Energy Formula'],
    variables: [
      { symbol: 'E', meaning: 'Total constant mechanical energy of the mass-spring system', unit: 'J' },
      { symbol: 'x', meaning: 'Displacement from equilibrium', unit: 'm' },
      { symbol: 'v', meaning: 'Speed of the mass', unit: 'm/s' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'In a frictionless horizontal mass-spring system, mechanical energy continuously shuttles between kinetic energy of the mass (1/2 mv²) and elastic potential energy of the spring (1/2 kx²), keeping their sum invariant.',
    whenToUse: 'Use to find speed at any position x or maximum displacement amplitude A.',
    validityConditions: 'Frictionless horizontal table, massless spring.',
    restrictions: 'At maximum displacement (x = ±A), v = 0 and E = 1/2 k A². At equilibrium (x = 0), U = 0 and E = 1/2 m v_max².',
    examInsight: 'When x = A / √2, kinetic and potential energies are EXACTLY EQUAL: K = U = E/2!'
  },
  {
    id: 'f-m6-08',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Maximum Speed of Mass–Spring System',
    subtitle: 'Speed at Equilibrium Crossing',
    latex: 'v_{\\max} = A \\sqrt{\\frac{k}{m}} = \\omega A',
    plainTextEquation: 'v_max = A * sqrt(k / m) = omega * A',
    searchTerms: ['maximum speed spring', 'v_max = A sqrt(k/m)', 'amplitude speed relation spring'],
    aliases: ['Maximum Oscillator Speed', 'Peak Spring Velocity'],
    variables: [
      { symbol: 'v_{\\max}', meaning: 'Maximum speed attained as the mass passes through equilibrium (x = 0)', unit: 'm/s' },
      { symbol: 'A', meaning: 'Amplitude of oscillation (maximum extension)', unit: 'm' },
      { symbol: 'm', meaning: 'Mass attached to the spring', unit: 'kg' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'Equating maximum potential energy at the turning point (1/2 k A²) to maximum kinetic energy at the center (1/2 m v_max²) yields the peak speed.',
    whenToUse: 'Use to find the release speed or maximum speed in spring-loaded launches.',
    validityConditions: 'Energy conservation (no damping/friction).',
    restrictions: 'v_max is achieved strictly at the natural equilibrium point (x = 0).',
    examInsight: 'Doubling amplitude A doubles maximum speed; doubling spring constant k increases speed by √2.'
  },
  {
    id: 'f-m6-09',
    chapterId: 'phy_work_energy_power',
    moduleId: 6,
    moduleTitle: 'Potential Energy of a Spring',
    entryType: 'formula',
    title: 'Vertical Mass–Spring Equilibrium Extension',
    subtitle: 'Gravity Balancing Spring Force',
    latex: 'k x_0 = m g \\implies x_0 = \\frac{m g}{k}',
    plainTextEquation: 'x_0 = (m * g) / k',
    searchTerms: ['vertical spring equilibrium', 'x_0 = mg/k', 'equilibrium extension vertical spring'],
    aliases: ['Static Spring Extension', 'Vertical Equilibrium Stretch'],
    variables: [
      { symbol: 'x_0', meaning: 'Static equilibrium extension under weight mg', unit: 'm' }
    ],
    siUnit: 'm (metre)',
    dimensionalFormula: '[L]',
    description: 'When a mass m hangs vertically from a spring, the new equilibrium position is shifted downward by x_0 = mg/k where spring tension balances weight.',
    whenToUse: 'Use for hanging spring balances and vertical oscillations.',
    validityConditions: 'Static equilibrium.',
    restrictions: 'If the mass is gently attached and released from rest at natural length, the MAXIMUM extension is 2 x_0 = 2mg/k, NOT mg/k!',
    examInsight: 'Releasing a mass from rest at natural length causes it to overshoot the equilibrium point and drop to a maximum stretch of 2mg/k before oscillating back up!'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 07: POWER
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m7-01',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Average Power',
    subtitle: 'Time Rate of Doing Work',
    latex: 'P_{\\mathrm{avg}} = \\frac{W}{\\Delta t} = \\frac{\\Delta E}{\\Delta t}',
    plainTextEquation: 'P_avg = W / delta_t = delta_E / delta_t',
    searchTerms: ['average power', 'P = W / delta t', 'rate of work', 'power definition'],
    aliases: ['Average Power Formula', 'Mean Power Rate'],
    variables: [
      { symbol: 'P_{\\mathrm{avg}}', meaning: 'Average power delivered or consumed', unit: 'W' },
      { symbol: 'W', meaning: 'Total work done during time interval', unit: 'J' },
      { symbol: '\\Delta t', meaning: 'Elapsed time interval', unit: 's' }
    ],
    siUnit: 'W (Watt) = J/s = kg·m²·s⁻³',
    dimensionalFormula: '[M L^2 T^{-3}]',
    description: 'Power is the time rate at which work is done or energy is transferred. Average power measures total energy transferred divided by the total elapsed duration.',
    whenToUse: 'Use when total energy and total time are given (e.g. pump lifting water into a tank over 10 minutes).',
    validityConditions: 'Time interval Δt > 0.',
    restrictions: 'Average power does not describe instantaneous spikes or variations.',
    examInsight: 'Two cranes can do the identical amount of work lifting 1000 kg by 10 m (W = 10⁵ J), but the crane that takes 10 s has 10 times the power of one taking 100 s.'
  },
  {
    id: 'f-m7-02',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Instantaneous Power',
    subtitle: 'Differential Rate of Work',
    latex: 'P = \\frac{dW}{dt}',
    plainTextEquation: 'P = dW / dt',
    searchTerms: ['instantaneous power', 'P = dW/dt', 'derivative of work'],
    aliases: ['Instantaneous Power Formula', 'Differential Power'],
    variables: [
      { symbol: 'P', meaning: 'Instantaneous power at time t', unit: 'W' }
    ],
    siUnit: 'W (Watt)',
    dimensionalFormula: '[M L^2 T^{-3}]',
    description: 'Instantaneous power is the limiting value of average power as the time interval approaches zero—the time derivative of work done.',
    whenToUse: 'Use when work or energy is specified as an explicit function of time W(t).',
    validityConditions: 'Differentiable work function W(t).',
    restrictions: 'Instantaneous power can fluctuate wildly while average power remains constant.',
    examInsight: 'If W(t) = 3t² + 5t, instantaneous power at t = 2 s is P = dW/dt = 6t + 5 = 17 W.'
  },
  {
    id: 'f-m7-03',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Instantaneous Power from Force and Velocity',
    subtitle: 'Vector Dot Product Formulation',
    latex: 'P = \\vec{F} \\cdot \\vec{v} = F v \\cos \\theta',
    plainTextEquation: 'P = F . v = F * v * cos(theta)',
    searchTerms: ['P = F . v', 'power force velocity', 'F v cos theta', 'mechanical power'],
    aliases: ['Force-Velocity Power Law', 'Dot Product Power'],
    variables: [
      { symbol: 'P', meaning: 'Instantaneous power delivered by force F', unit: 'W' },
      { symbol: '\\vec{F}', meaning: 'Applied force vector', unit: 'N' },
      { symbol: '\\vec{v}', meaning: 'Instantaneous velocity vector', unit: 'm/s' },
      { symbol: '\\theta', meaning: 'Angle between force vector and velocity vector', unit: 'deg' }
    ],
    siUnit: 'W (Watt)',
    dimensionalFormula: '[M L^2 T^{-3}]',
    description: 'The instantaneous power delivered by a force to a moving particle is the scalar dot product of the force and instantaneous velocity vectors.',
    whenToUse: 'Use for moving vehicles, airplanes against drag, or elevators at speed v.',
    validityConditions: 'Valid universally in classical mechanics.',
    restrictions: 'If force is perpendicular to velocity (θ = 90°), instantaneous power is identically ZERO.',
    examInsight: 'Test G: For F = 20 N, v = 3 m/s, θ = 60°: P = 20 × 3 × cos 60° = 60 × 0.5 = 30 W.'
  },
  {
    id: 'f-m7-04',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Collinear and Opposing Power Signs',
    subtitle: 'Directional Energy Delivery vs Removal',
    latex: 'P = + F v \\quad (\\text{for } \\theta = 0^\\circ); \\qquad P = - F v \\quad (\\text{for } \\theta = 180^\\circ); \\qquad P = 0 \\quad (\\text{for } \\theta = 90^\\circ)',
    plainTextEquation: 'P = + F*v (forward); P = - F*v (opposing); P = 0 (perpendicular)',
    searchTerms: ['collinear power', 'negative power', 'zero power', 'power signs'],
    aliases: ['Power Direction Rules', 'Signed Power Convention'],
    variables: [],
    siUnit: 'W (Watt)',
    dimensionalFormula: '[M L^2 T^{-3}]',
    description: 'Power is positive when force assists motion (energy injected into system), negative when force opposes motion (energy extracted from system, e.g. braking or generator mode), and zero when perpendicular.',
    whenToUse: 'Use to track whether a component supplies or absorbs power.',
    validityConditions: 'Standard sign convention.',
    restrictions: 'Negative power does not mean non-physical; it represents energy absorption.',
    examInsight: 'A regenerative braking system absorbs negative mechanical power from the wheels to recharge the battery.'
  },
  {
    id: 'f-m7-05',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Energy Calculation from Power Integral',
    subtitle: 'Cumulative Energy Delivered Over Time',
    latex: 'W = \\int_{t_i}^{t_f} P(t) \\, dt \\implies W = P \\Delta t \\quad (\\text{for constant power})',
    plainTextEquation: 'W = integral(P(t) dt) = P * delta_t for constant P',
    searchTerms: ['energy from power', 'integral P dt', 'W = P delta t', 'area under P-t graph'],
    aliases: ['Energy-Power Integral', 'Work from Power Formula'],
    variables: [
      { symbol: 'W', meaning: 'Total energy delivered or work performed', unit: 'J' },
      { symbol: 'P(t)', meaning: 'Time-dependent power function', unit: 'W' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Work done or energy transferred is the time integral of instantaneous power. On a graph of power versus time (P-t), the area under the curve represents total energy.',
    whenToUse: 'Use to calculate electricity consumption or engine output over time.',
    validityConditions: 'Integrable power function over time.',
    restrictions: 'For variable power, never simply multiply average by time without checking constancy.',
    examInsight: 'On a P-t graph, Area = Energy (J). On an F-t graph, Area = Impulse (N·s). On an F-x graph, Area = Work (J).'
  },
  {
    id: 'f-m7-06',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Kilowatt-Hour to Joule Conversion',
    subtitle: 'Commercial Unit of Electrical Energy',
    latex: '1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ J} = 3.6\\text{ MJ}',
    plainTextEquation: '1 kWh = 1000 W * 3600 s = 3.6 * 10^6 J = 3.6 MJ',
    searchTerms: ['kilowatt hour', '1 kWh in joules', '3.6 x 10^6 J', 'commercial energy unit'],
    aliases: ['Kilowatt-Hour Conversion', 'kWh to Joules'],
    variables: [],
    siUnit: 'J (Joule) — kWh is a unit of ENERGY, not power!',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'The kilowatt-hour (kWh) is the commercial unit of electrical energy consumed by a device operating at 1 kilowatt (1000 W) for 1 hour (3600 s).',
    whenToUse: 'Use for household electricity billing and industrial energy conversions.',
    validityConditions: 'Standard conversion.',
    restrictions: 'Never state that kilowatt-hour is a unit of power! Power is kW; energy is kWh.',
    examInsight: 'High-yield exam question: "What physical quantity does 1 kWh measure?" Answer: ENERGY, not power!'
  },
  {
    id: 'f-m7-07',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Mechanical Efficiency of Machines',
    subtitle: 'Ratio of Useful Output to Total Input',
    latex: '\\eta = \\frac{E_{\\mathrm{useful, out}}}{E_{\\mathrm{input}}} = \\frac{P_{\\mathrm{useful, out}}}{P_{\\mathrm{input}}}, \\qquad \\eta_{\\%} = 100 \\times \\eta',
    plainTextEquation: 'eta = P_useful / P_input = E_useful / E_input',
    searchTerms: ['efficiency', 'machine efficiency', 'eta = P_out / P_in', 'useful power ratio'],
    aliases: ['Efficiency Formula', 'Mechanical Efficiency'],
    variables: [
      { symbol: '\\eta', meaning: 'Fractional efficiency (0 <= η <= 1)', unit: '-' },
      { symbol: 'P_{\\mathrm{useful, out}}', meaning: 'Useful output power delivered', unit: 'W' },
      { symbol: 'P_{\\mathrm{input}}', meaning: 'Total input power supplied', unit: 'W' }
    ],
    siUnit: 'Dimensionless (often expressed as percentage %)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'Efficiency measures the fraction of input power or energy converted into useful work. For any real machine, friction and thermal losses dictate that η < 1 (or < 100%).',
    whenToUse: 'Use for electric motors, water pumps, automobile engines, and generators.',
    validityConditions: 'Passive real machines.',
    restrictions: 'Cannot exceed 100% (violates conservation of energy).',
    examInsight: 'If a 2 kW motor operates a pump with 75% efficiency, useful water-pumping power is 0.75 × 2000 = 1500 W.'
  },
  {
    id: 'f-m7-08',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Vehicle Cruising Power Against Aerodynamic Drag',
    subtitle: 'Cubic Speed Scaling of Engine Power',
    latex: 'F_{\\mathrm{drag}} = c v^2 \\implies P = F_{\\mathrm{drag}} v = c v^3',
    plainTextEquation: 'P = c * v^3 (cubic dependence of cruising power on speed)',
    searchTerms: ['power against drag', 'P = c v^3', 'cruising power cubic', 'aerodynamic drag power'],
    aliases: ['Drag Power Law', 'Cubic Velocity Power'],
    variables: [
      { symbol: 'c', meaning: 'Aerodynamic drag coefficient parameter (1/2 ρ C_d A)', unit: 'kg/m' },
      { symbol: 'v', meaning: 'Cruising speed of vehicle', unit: 'm/s' }
    ],
    siUnit: 'W (Watt)',
    dimensionalFormula: '[M L^2 T^{-3}]',
    description: 'At highway speeds where aerodynamic drag dominates (F_drag ∝ v²), the required engine cruising power scales with the CUBE of velocity (P = F·v ∝ v³).',
    whenToUse: 'Use to explain fuel consumption at high highway speeds.',
    validityConditions: 'Turbulent aerodynamic drag regime.',
    restrictions: 'Doubling cruising speed increases required engine power by EIGHT TIMES (2³ = 8)!',
    examInsight: 'Why cars consume vastly more fuel at 120 km/h than at 60 km/h: power required to overcome drag increases by (2)³ = 8-fold!'
  },
  {
    id: 'f-m7-09',
    chapterId: 'phy_work_energy_power',
    moduleId: 7,
    moduleTitle: 'Power',
    entryType: 'formula',
    title: 'Constant Power Acceleration Kinematics',
    subtitle: 'Velocity and Position Scaling Over Time',
    latex: 'P = \\text{const} \\implies v(t) = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}, \\qquad x(t) = \\sqrt{\\frac{8P}{9m}} t^{3/2} \\propto t^{3/2}',
    plainTextEquation: 'v(t) = sqrt(2Pt/m) proportional to t^(1/2); x(t) proportional to t^(3/2)',
    searchTerms: ['constant power acceleration', 'v proportional to t^(1/2)', 'x proportional to t^(3/2)', 'engine constant power'],
    aliases: ['Constant Power Kinematics', 't^(1/2) Velocity Law'],
    variables: [
      { symbol: 'P', meaning: 'Constant engine power output', unit: 'W' },
      { symbol: 't', meaning: 'Time elapsed from rest', unit: 's' }
    ],
    siUnit: 'm/s for v, m for x',
    dimensionalFormula: '[L T^{-1}] for v, [L] for x',
    description: 'When an engine delivers constant power P from rest (W = Pt = 1/2 m v²), velocity grows as t^(1/2) and displacement grows as t^(3/2), NOT uniformly accelerated motion!',
    whenToUse: 'Classic high-difficulty IISER IAT mechanics question.',
    validityConditions: 'Starting from rest under constant net power.',
    restrictions: 'Acceleration is NOT constant: a(t) = dv/dt ∝ t^(-1/2) diverges at t = 0.',
    examInsight: 'Under constant power, v ∝ t^(1/2) and x ∝ t^(3/2); under constant force, v ∝ t and x ∝ t².'
  },

  // ──────────────────────────────────────────────────────────────────────────
  // MODULE 08: COLLISIONS
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'f-m8-01',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Conservation of Linear Momentum in Collisions',
    subtitle: 'Universal Governing Law for All Isolated Impacts',
    latex: '\\vec{P}_i = \\vec{P}_f \\iff m_1 \\vec{u}_1 + m_2 \\vec{u}_2 = m_1 \\vec{v}_1 + m_2 \\vec{v}_2',
    plainTextEquation: 'm1*u1 + m2*u2 = m1*v1 + m2*v2',
    searchTerms: ['collision momentum conservation', 'm1 u1 + m2 u2', 'isolated collision', 'conservation of momentum collision'],
    aliases: ['Collision Momentum Law', 'Impact Momentum Conservation'],
    variables: [
      { symbol: 'm_1, m_2', meaning: 'Masses of the colliding bodies', unit: 'kg' },
      { symbol: '\\vec{u}_1, \\vec{u}_2', meaning: 'Initial velocities immediately before impact', unit: 'm/s' },
      { symbol: '\\vec{v}_1, \\vec{v}_2', meaning: 'Final velocities immediately after impact', unit: 'm/s' }
    ],
    siUnit: 'kg·m/s (or N·s)',
    dimensionalFormula: '[M L T^{-1}]',
    description: 'During a collision, internal contact forces are enormous and brief (impulsive), completely dominating non-impulsive external forces like gravity. Linear momentum is strictly conserved across ALL collisions (elastic and inelastic).',
    whenToUse: 'First step in every collision problem regardless of collision type.',
    validityConditions: 'Negligible external impulse during the brief impact duration Δt.',
    restrictions: 'Momentum is conserved in all collisions; kinetic energy is NOT.',
    examInsight: 'Momentum conservation alone provides only 1 scalar equation in 1D, but there are 2 unknown final velocities (v1, v2). A second relation (restitution e or energy) is mandatory!'
  },
  {
    id: 'f-m8-02',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Kinetic Energy Conservation in Elastic Collisions',
    subtitle: 'Ideal Reversible Impact Criterion',
    latex: 'K_i = K_f \\iff \\frac{1}{2} m_1 u_1^2 + \\frac{1}{2} m_2 u_2^2 = \\frac{1}{2} m_1 v_1^2 + \\frac{1}{2} m_2 v_2^2',
    plainTextEquation: '0.5*m1*u1^2 + 0.5*m2*u2^2 = 0.5*m1*v1^2 + 0.5*m2*v2^2',
    searchTerms: ['elastic collision kinetic energy', 'K_i = K_f', 'elastic collision energy conservation'],
    aliases: ['Elastic Collision Energy Law', 'Kinetic Energy Invariance'],
    variables: [
      { symbol: 'K_i, K_f', meaning: 'Total kinetic energy immediately before and after impact', unit: 'J' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'In an ideal elastic collision, total kinetic energy is conserved between the pre-collision and post-collision states (no mechanical energy lost to heat, sound, or permanent deformation).',
    whenToUse: 'Use when a question explicitly specifies "elastic collision" or e = 1.',
    validityConditions: 'Elastic impact (e = 1).',
    restrictions: 'Kinetic energy need not be constant during the brief moment of contact deformation when it temporarily transforms into elastic strain energy.',
    examInsight: 'Test H: m1 = 2 kg, m2 = 1 kg, u1 = 3 m/s, u2 = 0. Initial K = 1/2(2)(9) = 9 J. Elastic final velocities: v1 = 1 m/s, v2 = 4 m/s. Final K = 1/2(2)(1) + 1/2(1)(16) = 1 + 8 = 9 J!'
  },
  {
    id: 'f-m8-03',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Coefficient of Restitution (Newton’s Restitution Law)',
    subtitle: 'Ratio of Relative Separation Speed to Relative Approach Speed',
    latex: 'e = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{\\text{relative speed of separation}}{\\text{relative speed of approach}}',
    plainTextEquation: 'e = (v2 - v1) / (u1 - u2)',
    searchTerms: ['coefficient of restitution', 'e = (v2 - v1)/(u1 - u2)', 'restitution formula', 'newton restitution law'],
    aliases: ["Newton's Law of Restitution", 'Coefficient of Restitution e'],
    variables: [
      { symbol: 'e', meaning: 'Coefficient of restitution (dimensionless parameter 0 <= e <= 1)', unit: '-' },
      { symbol: 'u_1 - u_2', meaning: 'Relative approach speed along the line of impact (positive if approaching)', unit: 'm/s' },
      { symbol: 'v_2 - v_1', meaning: 'Relative separation speed along the line of impact', unit: 'm/s' }
    ],
    siUnit: 'Dimensionless ratio',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'The coefficient of restitution e measures the elasticity of a collision along the normal line of impact: (1) e = 1 for perfectly elastic; (2) 0 < e < 1 for partially inelastic; (3) e = 0 for perfectly inelastic.',
    whenToUse: 'Universal second equation to solve all 1D collision problems.',
    validityConditions: 'Valid along the line of impact (common normal).',
    restrictions: 'Sign convention must be strictly maintained: u1 > u2 initially for impact to occur.',
    examInsight: 'For an elastic collision (e = 1): relative speed of separation equals relative speed of approach: v2 - v1 = u1 - u2.'
  },
  {
    id: 'f-m8-04',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'General 1D Post-Collision Velocity Formulas',
    subtitle: 'Unified Expressions for Arbitrary Restitution e',
    latex: 'v_1 = \\frac{(m_1 - e m_2)u_1 + (1+e)m_2 u_2}{m_1 + m_2}, \\qquad v_2 = \\frac{(1+e)m_1 u_1 + (m_2 - e m_1)u_2}{m_1 + m_2}',
    plainTextEquation: 'v1 = [(m1 - e*m2)*u1 + (1+e)*m2*u2] / (m1 + m2); v2 = [(1+e)*m1*u1 + (m2 - e*m1)*u2] / (m1 + m2)',
    searchTerms: ['general collision velocity formula', 'v1 v2 restitution formula', '1D collision velocities arbitrary e'],
    aliases: ['General 1D Collision Formulas', 'Arbitrary e Velocity Equations'],
    variables: [
      { symbol: 'v_1, v_2', meaning: 'Final velocities of body 1 and body 2 after 1D collision', unit: 'm/s' },
      { symbol: 'e', meaning: 'Coefficient of restitution', unit: '-' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'Master analytical solution for any head-on collision between two masses for any coefficient of restitution e. Setting e = 1 yields elastic formulas; setting e = 0 yields perfectly inelastic formulas.',
    whenToUse: 'Universal master shortcut for any 1D collision problem in IISER IAT.',
    validityConditions: '1D collision along a straight line; negligible external impulse.',
    restrictions: 'Signed velocities: keep direction signs (+ or -) consistent.',
    examInsight: 'Test J: m1 = 2 kg, m2 = 1 kg, u1 = 3 m/s, u2 = 0, e = 0.5: v1 = (2 - 0.5×1)(3)/3 = 1.5 m/s; v2 = (1.5)(2)(3)/3 = 3 m/s.'
  },
  {
    id: 'f-m8-05',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: '1D Elastic Collision Velocities (e = 1)',
    subtitle: 'Classic NCERT Elastic Impact Solutions',
    latex: 'v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u_1 + \\frac{2m_2}{m_1 + m_2}u_2, \\qquad v_2 = \\frac{2m_1}{m_1 + m_2}u_1 + \\frac{m_2 - m_1}{m_1 + m_2}u_2',
    plainTextEquation: 'v1 = [(m1 - m2)/(m1 + m2)]*u1 + [2*m2/(m1 + m2)]*u2; v2 = [2*m1/(m1 + m2)]*u1 + [(m2 - m1)/(m1 + m2)]*u2',
    searchTerms: ['1D elastic collision formulas', 'elastic collision velocity equations', 'v1 v2 elastic collision'],
    aliases: ['Elastic Velocity Formulas', '1D Elastic Collision Equations'],
    variables: [],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'Derived by setting e = 1 in the general restitution formulas, satisfying both momentum and kinetic energy conservation simultaneously.',
    whenToUse: 'Standard workhorse formulas for all head-on elastic collision problems.',
    validityConditions: 'Head-on elastic collision (e = 1).',
    restrictions: 'Sign of initial velocities must be maintained.',
    examInsight: 'Test H: m1 = 2 kg, m2 = 1 kg, u1 = 3 m/s, u2 = 0: v1 = (2-1)/(3) × 3 = 1 m/s; v2 = 2(2)/(3) × 3 = 4 m/s.'
  },
  {
    id: 'f-m8-06',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'rule',
    title: 'Equal Masses Elastic Collision: Complete Velocity Exchange',
    subtitle: 'm1 = m2 Interchange of Velocities',
    latex: 'm_1 = m_2 \\quad (e = 1) \\implies v_1 = u_2, \\qquad v_2 = u_1',
    plainTextEquation: 'If m1 = m2 and e = 1 => v1 = u2 and v2 = u1 (velocities swap)',
    searchTerms: ['equal masses elastic collision', 'velocity exchange collision', 'm1 = m2 elastic', 'newton cradle velocity swap'],
    aliases: ['Velocity Exchange Rule', 'Equal Mass Elastic Theorem'],
    variables: [],
    description: 'When two equal masses undergo a head-on elastic collision, they completely exchange their velocities! If the target was initially at rest (u2 = 0), the striking body comes to a dead stop (v1 = 0) and the target moves off with the full initial speed (v2 = u1).',
    whenToUse: 'Instant mental shortcut for Newton’s cradle, billiard balls, or equal-mass particle impacts.',
    validityConditions: 'm1 = m2 and e = 1 (elastic).',
    restrictions: 'Does NOT apply if collision is inelastic (e < 1).',
    examInsight: 'In an elastic collision between two identical 1 kg balls where ball 1 moves at 5 m/s and ball 2 is at rest: ball 1 stops dead (v1 = 0) and ball 2 shoots forward at 5 m/s!'
  },
  {
    id: 'f-m8-07',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Elastic Collision with Massive Stationary Target (m2 >> m1)',
    subtitle: 'Rebound Off a Massive Rigid Barrier',
    latex: 'm_2 \\gg m_1, \\quad u_2 = 0 \\implies v_1 \\approx - u_1, \\qquad v_2 \\approx 0',
    plainTextEquation: 'If m2 >> m1 and u2 = 0 => v1 = -u1, v2 = 0',
    searchTerms: ['massive target collision', 'ball bouncing off wall', 'm2 >> m1 elastic', 'rebound off wall'],
    aliases: ['Rigid Wall Collision Formula', 'Heavy Target Limit'],
    variables: [],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'When a light particle collides elastically with an extremely massive stationary body (such as a ball bouncing off a massive brick wall), the light particle rebounds with unchanged speed in the opposite direction while the wall remains essentially stationary.',
    whenToUse: 'Use for balls bouncing off walls, floors, or heavy trucks.',
    validityConditions: 'm2 / m1 -> infinity; e = 1.',
    restrictions: 'Momentum is transferred to the wall (Δp = -2 m1 u1), even though wall velocity change is unmeasurably tiny.',
    examInsight: 'If the wall itself is moving towards the ball at speed u2, the ball rebounds with speed v1 = -(u1 + 2u2)!'
  },
  {
    id: 'f-m8-08',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Elastic Collision with Massive Projectile (m1 >> m2)',
    subtitle: 'Heavy Striker Unperturbed, Light Target Flung Ahead',
    latex: 'm_1 \\gg m_2, \\quad u_2 = 0 \\implies v_1 \\approx u_1, \\qquad v_2 \\approx 2 u_1',
    plainTextEquation: 'If m1 >> m2 and u2 = 0 => v1 = u1, v2 = 2*u1',
    searchTerms: ['massive projectile collision', 'm1 >> m2 elastic', 'target flung at 2u1', 'heavy bowling ball collision'],
    aliases: ['Heavy Projectile Limit', 'Double Velocity Target Launch'],
    variables: [],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'When a massive projectile strikes a stationary light particle elastically (e.g. a heavy bowling ball hitting a ping-pong ball), the massive striker continues moving with practically unchanged speed u1, while the light particle is launched forward at TWICE the striker’s speed (v2 = 2u1).',
    whenToUse: 'Use for gravitational slingshots or heavy bats hitting light balls.',
    validityConditions: 'm1 >> m2, u2 = 0, e = 1.',
    restrictions: 'Light target receives speed 2u1, NOT u1!',
    examInsight: 'A heavy hammer moving at 10 m/s hits a stationary golf ball: the golf ball shoots forward at 20 m/s!'
  },
  {
    id: 'f-m8-09',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Perfectl' + 'y Inelastic Collision Common Final Velocity',
    subtitle: 'Bodies Stick Together After Impact (e = 0)',
    latex: 'v_f = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2} \\implies v_f = \\frac{m_1 u_1}{m_1 + m_2} \\quad (\\text{if } u_2 = 0)',
    plainTextEquation: 'v_f = (m1*u1 + m2*u2) / (m1 + m2); if u2 = 0: vf = m1*u1 / (m1 + m2)',
    searchTerms: ['perfectly inelastic collision', 'common final velocity', 'bodies stick together', 'e = 0 collision'],
    aliases: ['Coalescence Velocity Formula', 'Perfect Inelastic Speed'],
    variables: [
      { symbol: 'v_f', meaning: 'Common final velocity of combined mass (m1 + m2)', unit: 'm/s' }
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[L T^{-1}]',
    description: 'In a perfectly inelastic collision (e = 0), the colliding bodies coalesce and move together with a single common velocity determined purely by conservation of linear momentum.',
    whenToUse: 'Use when bodies stick together (clay, bullet lodged in wood, coupling train cars).',
    validityConditions: 'e = 0, bodies remain attached after impact.',
    restrictions: 'Maximum possible kinetic energy loss occurs in this collision type.',
    examInsight: 'Test I: m1 = 2 kg, m2 = 1 kg, u1 = 3 m/s, u2 = 0: v_f = (2×3)/(2+1) = 6/3 = 2 m/s.'
  },
  {
    id: 'f-m8-10',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Reduced Mass of a Two-Body System',
    subtitle: 'Effective Inertia in Relative Motion',
    latex: '\\mu_r = \\frac{m_1 m_2}{m_1 + m_2} \\iff \\frac{1}{\\mu_r} = \\frac{1}{m_1} + \\frac{1}{m_2}',
    plainTextEquation: 'mu_r = (m1 * m2) / (m1 + m2)',
    searchTerms: ['reduced mass', 'mu_r = m1 m2 / (m1 + m2)', 'two-body reduced mass'],
    aliases: ['Reduced Mass Formula', 'Effective Two-Body Mass'],
    variables: [
      { symbol: '\\mu_r', meaning: 'Reduced mass of the two interacting bodies', unit: 'kg' }
    ],
    siUnit: 'kg (kilogram)',
    dimensionalFormula: '[M]',
    description: 'Reduced mass μ_r simplifies the two-body problem into an equivalent single-body relative motion problem. Reduced mass is ALWAYS smaller than either individual mass: μ_r < min(m1, m2).',
    whenToUse: 'Use in collision kinetic energy loss formulas and molecular vibrational energies.',
    validityConditions: 'Two interacting bodies.',
    restrictions: 'Do not confuse symbol μ_r with coefficient of friction μ!',
    examInsight: 'For two equal masses m1 = m2 = m, the reduced mass is μ_r = m/2. For m1 = 2 kg, m2 = 1 kg: μ_r = 2/3 kg.'
  },
  {
    id: 'f-m8-11',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Kinetic Energy Loss in a 1D Collision with Restitution e',
    subtitle: 'General Energy Dissipation Formula',
    latex: '\\Delta K_{\\mathrm{loss}} = K_i - K_f = \\frac{1}{2} \\mu_r (1 - e^2)(u_1 - u_2)^2 = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(1 - e^2)(u_1 - u_2)^2',
    plainTextEquation: 'Delta K_loss = 0.5 * mu_r * (1 - e^2) * (u1 - u2)^2',
    searchTerms: ['kinetic energy loss collision', 'Delta K loss restitution e', 'energy loss formula collision', '1/2 mu (1-e^2) u_rel^2'],
    aliases: ['General Collision Energy Loss', 'Dissipated Collision Energy'],
    variables: [
      { symbol: '\\Delta K_{\\mathrm{loss}}', meaning: 'Loss of kinetic energy during impact', unit: 'J' },
      { symbol: 'e', meaning: 'Coefficient of restitution', unit: '-' },
      { symbol: 'u_1 - u_2', meaning: 'Relative approach speed', unit: 'm/s' }
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'Master formula giving the exact loss of kinetic energy in any 1D collision. For elastic collision (e = 1), 1 - e² = 0 => zero loss. For perfectly inelastic collision (e = 0), loss is maximum.',
    whenToUse: 'Fastest formula to solve collision energy loss questions in seconds without calculating v1 and v2 first!',
    validityConditions: '1D collision, standard restitution model, 0 <= e <= 1.',
    restrictions: 'Energy loss is proportional to (1 - e²) and relative approach speed squared.',
    examInsight: 'Test J: m1 = 2, m2 = 1, u1 = 3, u2 = 0, e = 0.5: ΔK_loss = 1/2(2/3)(1 - 0.25)(3²) = (1/3)(0.75)(9) = 2.25 J!'
  },
  {
    id: 'f-m8-12',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Kinetic Energy Loss in Perfectly Inelastic Collision (e = 0)',
    subtitle: 'Maximum Energy Dissipation in Sticking Impact',
    latex: 'K_{\\mathrm{lost}} = \\frac{1}{2} \\frac{m_1 m_2}{m_1 + m_2} (u_1 - u_2)^2',
    plainTextEquation: 'K_lost = 0.5 * [m1*m2/(m1+m2)] * (u1 - u2)^2',
    searchTerms: ['perfectly inelastic energy loss', 'maximum kinetic energy loss', 'K_lost = 1/2 mu u^2'],
    aliases: ['Perfect Inelastic Energy Loss', 'Maximum Collision Loss'],
    variables: [],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M L^2 T^{-2}]',
    description: 'When bodies stick together (e = 0), the kinetic energy loss equals exactly the kinetic energy of the system in the center-of-mass frame: 1/2 μ_r u_rel².',
    whenToUse: 'Use whenever a bullet embeds in a block or two cars couple together.',
    validityConditions: 'Perfect coalescence (e = 0).',
    restrictions: 'Kinetic energy cannot drop below 1/2 (m1+m2) v_cm² because momentum must remain conserved.',
    examInsight: 'Test I: m1 = 2 kg, m2 = 1 kg, u1 = 3 m/s, u2 = 0: K_lost = 1/2(2×1/3)(3²) = (1/3)(9) = 3 J. (Initial K = 9 J, Final K = 6 J).'
  },
  {
    id: 'f-m8-13',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Bouncing Ball Height After n Bounces',
    subtitle: 'Geometric Decay with Coefficient of Restitution e',
    latex: 'h_n = e^{2n} h_0, \\qquad v_n = e^n v_0, \\qquad t_{\\mathrm{total}} = \\sqrt{\\frac{2h_0}{g}} \\left(\\frac{1+e}{1-e}\\right)',
    plainTextEquation: 'h_n = e^(2n) * h_0; v_n = e^n * v_0; t_total = sqrt(2h0/g) * [(1+e)/(1-e)]',
    searchTerms: ['bouncing ball height', 'h_n = e^(2n) h_0', 'total time bouncing ball', 'successive bounces restitution'],
    aliases: ['Bouncing Ball Formulas', 'Successive Rebounds Law'],
    variables: [
      { symbol: 'h_n', meaning: 'Height attained after n bounces', unit: 'm' },
      { symbol: 'h_0', meaning: 'Initial drop height', unit: 'm' },
      { symbol: 'n', meaning: 'Number of bounces', unit: '-' },
      { symbol: 't_{\\mathrm{total}}', meaning: 'Total time before the ball stops bouncing completely', unit: 's' }
    ],
    siUnit: 'm for height, s for time',
    dimensionalFormula: '[L] for height, [T] for time',
    description: 'Each rebound from a flat stationary floor scales the velocity by e (v_n = e·v_{n-1}) and therefore height by e² (h_n = e²·h_{n-1} = e^(2n) h_0). The infinite series for total time converges to a finite duration!',
    whenToUse: 'Classic high-frequency IISER IAT problem on successive rebounds.',
    validityConditions: 'Ball dropped vertically from rest onto a fixed rigid floor with constant restitution e.',
    restrictions: 'e < 1 for finite bouncing duration.',
    examInsight: 'If a ball dropped from height h rebounds to h/4 on the first bounce, then e² = 1/4 => e = 0.5. After 2 bounces, it rises to h₂ = (0.5)⁴ h = h/16.'
  },
  {
    id: 'f-m8-14',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'formula',
    title: 'Two-Dimensional (Oblique) Collision Momentum Components',
    subtitle: 'Independent Conservation Along Orthogonal Axes',
    latex: 'm_1 u_{1x} + m_2 u_{2x} = m_1 v_{1x} + m_2 v_{2x}, \\qquad m_1 u_{1y} + m_2 u_{2y} = m_1 v_{1y} + m_2 v_{2y}',
    plainTextEquation: 'P_x,i = P_x,f and P_y,i = P_y,f',
    searchTerms: ['2D collision momentum', 'oblique collision', 'two dimensional collision components'],
    aliases: ['2D Collision Momentum Conservation', 'Oblique Impact Equations'],
    variables: [],
    siUnit: 'kg·m/s',
    dimensionalFormula: '[M L T^{-1}]',
    description: 'In an isolated 2D collision, linear momentum is conserved independently along both the x-axis and y-axis. For an elastic collision, total scalar kinetic energy is also conserved: 1/2 m1 u1² + 1/2 m2 u2² = 1/2 m1 v1² + 1/2 m2 v2².',
    whenToUse: 'Use for glance collisions, billiard ball scattering, or nuclear scattering.',
    validityConditions: 'Isolated 2D collision.',
    restrictions: 'Requires geometry or scattering angle information to uniquely solve for final velocities.',
    examInsight: 'Test K: For two equal 1 kg masses with u1 = (2,0) and u2 = (0,0), post-collision v1 = (1,1) and v2 = (1,-1): total momentum is (2,0) kg·m/s and total kinetic energy is 2 J.'
  },
  {
    id: 'f-m8-15',
    chapterId: 'phy_work_energy_power',
    moduleId: 8,
    moduleTitle: 'Collisions',
    entryType: 'rule',
    title: 'Equal Masses 2D Elastic Collision with Stationary Target',
    subtitle: 'Right-Angle (90°) Scattering Law',
    latex: 'm_1 = m_2, \\quad \\vec{u}_2 = \\vec{0}, \\quad e = 1 \\implies \\vec{v}_1 \\cdot \\vec{v}_2 = 0 \\iff \\theta_1 + \\theta_2 = 90^\\circ',
    plainTextEquation: 'If m1 = m2, u2 = 0, and e = 1 => v1 . v2 = 0 (particles scatter at 90 degrees)',
    searchTerms: ['90 degree scattering', 'right angle collision', 'equal masses 2D elastic', 'perpendicular departure'],
    aliases: ['Right-Angle Scattering Theorem', '90° Oblique Elastic Rule'],
    variables: [
      { symbol: '\\theta_1, \\theta_2', meaning: 'Scattering angles of the two bodies relative to the initial incident direction', unit: 'deg' }
    ],
    description: 'When a particle collides elastically with an identical stationary mass in 2D (non-head-on impact), the two particles always emerge at STRICTLY 90° (perpendicular) to each other: θ1 + θ2 = 90° (provided neither velocity is zero).',
    whenToUse: 'Use for instant solutions of billiard ball glance collisions and proton-proton scattering.',
    validityConditions: 'm1 = m2, u2 = 0, elastic collision (e = 1), non-zero final speeds.',
    restrictions: 'Does NOT apply if collision is head-on (then target moves at 0° and striker stops) or inelastic.',
    examInsight: 'If ball 1 deflects at 30° to the original line, ball 2 is GUARANTEED to deflect at 60° on the opposite side: 30° + 60° = 90°!'
  }
];

// ────────────────────────────────────────────────────────────────────────────
// REFERENCE TABLES & COMPARISON MATRICES
// ────────────────────────────────────────────────────────────────────────────

export interface CollisionComparisonRow {
  type: string;
  restitution: string;
  momentumConserved: string;
  kineticEnergyConserved: string;
  relativeSpeeds: string;
  keyCharacteristic: string;
}

export const COLLISION_COMPARISON_TABLE: CollisionComparisonRow[] = [
  {
    type: 'Perfect' + 'ly Elastic',
    restitution: 'e = 1',
    momentumConserved: 'Yes (Isolated system)',
    kineticEnergyConserved: 'Strictly conserved (K_f = K_i)',
    relativeSpeeds: 'v_sep = u_app',
    keyCharacteristic: 'No permanent deformation, heat, or sound. Equal masses exchange velocities in 1D.'
  },
  {
    type: 'Partially Inelastic',
    restitution: '0 < e < 1',
    momentumConserved: 'Yes (Isolated system)',
    kineticEnergyConserved: 'Decreases (K_f < K_i)',
    relativeSpeeds: 'v_sep = e * u_app',
    keyCharacteristic: 'Typical real-world collision. Kinetic energy is partially converted into internal thermal/sound energy.'
  },
  {
    type: 'Perfect' + 'ly Inelastic',
    restitution: 'e = 0',
    momentumConserved: 'Yes (Isolated system)',
    kineticEnergyConserved: 'Decreases (Maximum possible kinetic energy loss)',
    relativeSpeeds: 'v_sep = 0 (Common velocity)',
    keyCharacteristic: 'Bodies coalesce and move together with single final velocity v_f. Delta K_loss = 1/2 mu_r u_rel².'
  },
  {
    type: 'Superelastic (Explosive)',
    restitution: 'e > 1',
    momentumConserved: 'Yes (Isolated system)',
    kineticEnergyConserved: 'Increases (K_f > K_i)',
    relativeSpeeds: 'v_sep > u_app',
    keyCharacteristic: 'Internal chemical or elastic strain energy is released during separation (e.g. spring-loaded release, explosion).'
  }
];

export interface ConservativeForceRow {
  property: string;
  conservativeForce: string;
  nonConservativeForce: string;
}

export const CONSERVATIVE_FORCES_TABLE: ConservativeForceRow[] = [
  {
    property: 'Work along closed path (∮ F · dr)',
    conservativeForce: 'Strictly ZERO (∮ F_c · dr = 0)',
    nonConservativeForce: 'Non-zero (generally negative for friction: ∮ f · dr < 0)'
  },
  {
    property: 'Path dependence of work',
    conservativeForce: 'Path INDEPENDENT (depends only on initial & final points)',
    nonConservativeForce: 'Path DEPENDENT (proportional to total path length travelled)'
  },
  {
    property: 'Associated Potential Energy',
    conservativeForce: 'Exists: W_c = -ΔU and F = -∇U',
    nonConservativeForce: 'Cannot be defined as a single-valued position potential'
  },
  {
    property: 'Energy reversibility',
    conservativeForce: 'Completely reversible (stores recoverable mechanical energy)',
    nonConservativeForce: 'Irreversible dissipation into microscopic thermal/acoustic energy'
  },
  {
    property: 'Examples in Mechanics',
    conservativeForce: 'Gravitational force (mg), Ideal spring force (-kx), Electrostatic force',
    nonConservativeForce: 'Kinetic friction, Viscous drag, Air resistance, Applied motor propulsion'
  }
];

export interface EnergyScenarioRow {
  scenario: string;
  governingEquation: string;
  mechanicalEnergyState: string;
  examApplication: string;
}

export const ENERGY_SCENARIOS_TABLE: EnergyScenarioRow[] = [
  {
    scenario: 'Pure Conservative Motion (Vacuum)',
    governingEquation: '1/2 m v_i² + m g y_i = 1/2 m v_f² + m g y_f',
    mechanicalEnergyState: 'Strictly Conserved (ΔE_mech = 0)',
    examApplication: 'Smooth roller coasters, pendulums, projectiles in vacuum. Speed depends only on vertical drop h.'
  },
  {
    scenario: 'Motion with Kinetic Friction',
    governingEquation: 'K_i + U_i - f_k D = K_f + U_f',
    mechanicalEnergyState: 'Decreases by W_f = -f_k D',
    examApplication: 'Rough ramps, sliding blocks. Distance D is total path length, not net vector displacement.'
  },
  {
    scenario: 'Ideal Mass-Spring Oscillator',
    governingEquation: '1/2 m v² + 1/2 k x² = 1/2 k A² = constant',
    mechanicalEnergyState: 'Strictly Conserved',
    examApplication: 'Horizontal mass-spring systems. Max speed at x = 0 (v_max = A√(k/m)); K = U at x = A/√2.'
  },
  {
    scenario: 'Falling with Terminal Air Drag',
    governingEquation: 'm g h = 1/2 m v_term² + E_thermal',
    mechanicalEnergyState: 'Decreases continuously into thermal drag',
    examApplication: 'Parachutes, raindrops. Speed asymptotes to constant v_term when drag equals weight.'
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
    title: 'Work Can Be Negative (Scalar with Sign)',
    concept: 'Module 01 — Work Definition',
    trap: 'Assuming work is always positive because it is a scalar quantity.',
    correctApproach: 'Work is a scalar, but cos θ can be negative! When 90° < θ <= 180°, work is NEGATIVE, removing kinetic energy from the body.',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-02',
    title: 'Normal Force Does NOT Always Do Zero Work',
    concept: 'Module 01 — Work',
    trap: 'Believing normal force always does zero work because it is perpendicular to the surface.',
    correctApproach: 'Normal force does zero work only when the contact surface is stationary. In an elevator accelerating upwards, the normal force on a passenger does POSITIVE work (N · h > 0)!',
    examFrequency: 'High'
  },
  {
    id: 'trap-03',
    title: 'Stopping Distance Scales as Speed Squared (s ∝ u²)',
    concept: 'Module 02 — Work–Energy Theorem',
    trap: 'Thinking stopping distance is directly proportional to speed u.',
    correctApproach: 'From F·s = 1/2 m u², stopping distance s = m u² / (2F). Doubling car speed (2u) quadruples stopping distance (4s)!',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-04',
    title: 'F-x Area vs F-t Area Distinction',
    concept: 'Module 03 — Variable Forces',
    trap: 'Confusing the physical meaning of area under F-x and F-t curves.',
    correctApproach: 'Area under Force–Position (F-x) graph = WORK = Change in Kinetic Energy (ΔK). Area under Force–Time (F-t) graph = IMPULSE = Change in Linear Momentum (Δp).',
    examFrequency: 'Crucial'
  },
  {
    id: 'trap-05',
    title: 'Conservative Work Equals NEGATIVE Potential Energy Change',
    concept: 'Module 04 — Potential Energy',
    trap: 'Writing W_c = +ΔU instead of W_c = -ΔU.',
    correctApproach: 'Remember: W_c = -ΔU = U_i - U_f. When an object falls, gravity does POSITIVE work, so gravitational potential energy DECREASES.',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-06',
    title: 'Stretching a Spring from x to 2x Takes 3 Times More Work',
    concept: 'Module 06 — Springs',
    trap: 'Assuming stretching from x to 2x requires the same work as stretching from 0 to x.',
    correctApproach: 'W_ext = 1/2 k(x_f² - x_i²). From 0 to x: 1/2 k x². From x to 2x: 1/2 k ((2x)² - x²) = 3/2 k x² (THREE TIMES AS MUCH WORK!).',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-07',
    title: 'Equal Stretching Force: Weaker Spring Stores MORE Energy',
    concept: 'Module 06 — Springs',
    trap: 'Assuming a stiffer spring always stores more energy.',
    correctApproach: 'For equal force F: U = F² / (2k) ∝ 1/k. The softer spring stretches much farther (x = F/k) and stores MORE energy than the stiff spring!',
    examFrequency: 'High'
  },
  {
    id: 'trap-08',
    title: 'Kilowatt-Hour is a Unit of ENERGY, Not Power',
    concept: 'Module 07 — Power',
    trap: 'Selecting power as the physical dimension of 1 kWh.',
    correctApproach: '1 kWh = 1 kW × 1 hour = 1000 W × 3600 s = 3.6 × 10⁶ J. It has dimensions [M L² T⁻²] and measures commercial electrical ENERGY.',
    examFrequency: 'Very High'
  },
  {
    id: 'trap-09',
    title: 'Momentum is Conserved in ALL Isolated Collisions; Kinetic Energy is NOT',
    concept: 'Module 08 — Collisions',
    trap: 'Assuming kinetic energy is conserved in every collision where momentum is conserved.',
    correctApproach: 'Total momentum is conserved in ALL collisions (elastic, inelastic, perfectly inelastic) because external impulse is zero. Kinetic energy is conserved ONLY in elastic collisions (e = 1).',
    examFrequency: 'Crucial'
  },
  {
    id: 'trap-10',
    title: 'Equal Masses Oblique Elastic Collision Scatters at Exactly 90°',
    concept: 'Module 08 — Collisions',
    trap: 'Performing 10-minute trigonometric derivations during the exam.',
    correctApproach: 'When two equal masses collide elastically with target at rest in 2D, vector momentum and kinetic energy conservation mathematically dictate that v1 · v2 = 0, so θ1 + θ2 = 90°!',
    examFrequency: 'Crucial'
  }
];

// ────────────────────────────────────────────────────────────────────────────
// VERIFIED TEST CASES (TESTS A THROUGH L)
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
    name: 'Test A: Constant-Force Work',
    input: 'F = 10 N, s = 5 m, θ = 60°',
    steps: [
      'Apply W = F · s · cos θ',
      'W = 10 × 5 × cos(60°) = 50 × 0.5 = 25 J'
    ],
    expectedResult: 'W = 25 J',
    verified: true
  },
  {
    id: 'test-b',
    name: 'Test B: Work–Energy Theorem',
    input: 'm = 2 kg, v_i = 3 m/s, v_f = 5 m/s',
    steps: [
      'Apply W_net = ΔK = 1/2 m (v_f² - v_i²)',
      'W_net = 1/2 × 2 × (5² - 3²) = 25 - 9 = 16 J'
    ],
    expectedResult: 'W_net = 16 J',
    verified: true
  },
  {
    id: 'test-c',
    name: 'Test C: Variable-Force Integration',
    input: 'F_x(x) = 2x + 3 from x = 0 to x = 2 m',
    steps: [
      'Integrate W = ∫ (2x + 3) dx from 0 to 2',
      'Antiderivative = [x² + 3x]₀² = (2² + 3×2) - 0 = 4 + 6 = 10 J'
    ],
    expectedResult: 'W = 10 J',
    verified: true
  },
  {
    id: 'test-d',
    name: 'Test D: Gravitational Potential Energy & Work',
    input: 'm = 2 kg, g = 10 m/s², height gain Δy = 3 m',
    steps: [
      'Potential energy increase: ΔU_g = m g Δy = 2 × 10 × 3 = 60 J',
      'Work done by gravity: W_g = -ΔU_g = -60 J'
    ],
    expectedResult: 'ΔU_g = +60 J, W_g = -60 J',
    verified: true
  },
  {
    id: 'test-e',
    name: 'Test E: Torricelli Free Fall from Rest',
    input: 'Released from rest, vertical drop h = 5 m, g = 10 m/s²',
    steps: [
      'Apply conservation of mechanical energy: mgh = 1/2 mv²',
      'v = √(2gh) = √(2 × 10 × 5) = √100 = 10 m/s'
    ],
    expectedResult: 'v = 10 m/s',
    verified: true
  },
  {
    id: 'test-f',
    name: 'Test F: Spring Potential Energy & Return Work',
    input: 'k = 200 N/m, x = 0.10 m',
    steps: [
      'Stored potential energy: U_s = 1/2 k x² = 1/2 × 200 × (0.10)² = 1 J',
      'Return work from 0.10 m to 0 m: W_s = 1/2 k (x_i² - x_f²) = 1/2 × 200 × (0.01 - 0) = +1 J'
    ],
    expectedResult: 'U_s = 1 J, W_s = +1 J',
    verified: true
  },
  {
    id: 'test-g',
    name: 'Test G: Instantaneous Power',
    input: 'F = 20 N, v = 3 m/s, θ = 60°',
    steps: [
      'Apply P = F · v · cos θ',
      'P = 20 × 3 × cos(60°) = 60 × 0.5 = 30 W'
    ],
    expectedResult: 'P = 30 W',
    verified: true
  },
  {
    id: 'test-h',
    name: 'Test H: 1D Elastic Collision (e = 1)',
    input: 'm1 = 2 kg, m2 = 1 kg, u1 = 3 m/s, u2 = 0, e = 1',
    steps: [
      'v1 = [(2-1)/(2+1)](3) = (1/3)(3) = 1 m/s',
      'v2 = [2(2)/(2+1)](3) = (4/3)(3) = 4 m/s',
      'Momentum check: P_i = 2(3) = 6 kg·m/s; P_f = 2(1) + 1(4) = 6 kg·m/s (Conserved)',
      'Kinetic energy check: K_i = 1/2(2)(9) = 9 J; K_f = 1/2(2)(1) + 1/2(1)(16) = 1 + 8 = 9 J (Conserved)'
    ],
    expectedResult: 'v1 = 1 m/s, v2 = 4 m/s, K_loss = 0 J',
    verified: true
  },
  {
    id: 'test-i',
    name: 'Test I: Perfectly Inelastic Collision (e = 0)',
    input: 'm1 = 2 kg, m2 = 1 kg, u1 = 3 m/s, u2 = 0, e = 0',
    steps: [
      'v_f = (m1 u1)/(m1 + m2) = (2 × 3)/3 = 2 m/s',
      'Initial K: K_i = 1/2(2)(3²) = 9 J',
      'Final K: K_f = 1/2(2 + 1)(2²) = 1/2(3)(4) = 6 J',
      'Kinetic energy loss: K_loss = 9 - 6 = 3 J'
    ],
    expectedResult: 'v_f = 2 m/s, K_loss = 3 J',
    verified: true
  },
  {
    id: 'test-j',
    name: 'Test J: Partially Inelastic Collision (e = 0.5)',
    input: 'm1 = 2 kg, m2 = 1 kg, u1 = 3 m/s, u2 = 0, e = 0.5',
    steps: [
      'v1 = [(2 - 0.5×1)(3)]/3 = 1.5 m/s',
      'v2 = [(1 + 0.5)(2)(3)]/3 = 3 m/s',
      'P_f = 2(1.5) + 1(3) = 6 kg·m/s',
      'K_f = 1/2(2)(1.5²) + 1/2(1)(3²) = 2.25 + 4.5 = 6.75 J',
      'K_loss = 9 - 6.75 = 2.25 J (Matches formula: 1/2 μ_r (1-e²) u_rel² = 1/2(2/3)(0.75)(9) = 2.25 J)'
    ],
    expectedResult: 'v1 = 1.5 m/s, v2 = 3 m/s, K_loss = 2.25 J',
    verified: true
  },
  {
    id: 'test-k',
    name: 'Test K: 2D Collision Momentum Components',
    input: 'm1 = 1 kg, m2 = 1 kg, u1 = (2,0), u2 = (0,0), v1 = (1,1), v2 = (1,-1)',
    steps: [
      'P_x check: 1(2) + 0 = 1(1) + 1(1) = 2 kg·m/s',
      'P_y check: 0 + 0 = 1(1) + 1(-1) = 0 kg·m/s',
      'K check: K_i = 1/2(1)(2²) = 2 J; K_f = 1/2(1)(1²+1²) + 1/2(1)(1²+(-1)²) = 1 + 1 = 2 J'
    ],
    expectedResult: 'P = (2,0) kg·m/s, K = 2 J (Conserved)',
    verified: true
  },
  {
    id: 'test-l',
    name: 'Test L: Boundary and Edge Cases',
    input: 'F = 0, s = 0, θ = 90°, x = 0, e = 1, e = 0',
    steps: [
      'F = 0 => W = 0; s = 0 => W = 0; θ = 90° => W = 0',
      'x = 0 => U_s = 0; x = -0.1 m => U_s = +1 J (compression stores positive energy)',
      'e = 1 => K_loss = 0; e = 0 => K_loss = maximum'
    ],
    expectedResult: 'All edge cases mathematically consistent',
    verified: true
  }
];
