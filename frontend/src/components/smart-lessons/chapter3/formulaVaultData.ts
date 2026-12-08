/**
 * IISER SmartPrep — Chapter 03 Premium Formula Vault Data
 * Physics • Motion in a Plane • Official IISER IAT 2026 Syllabus
 * Verified against NCERT Physics Class 11 (Chapter 4 Vectors & 2D Kinematics) & Standard Halliday-Resnick-Krane.
 */

export type EntryType = 'formula' | 'rule' | 'reference_table' | 'method' | 'demonstration';

export interface VaultVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface VaultEntry {
  id: string;
  chapterId: 'phy_plane_motion';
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
    title: 'Scalars, Vectors & Scalar Multiplication',
    code: 'MOD-01',
    description: 'Scalars, vectors, magnitude, zero vector, negative vector, unit vectors, and scalar multiplication properties.',
    badge: 'Module 01',
    formulaCount: 8
  },
  {
    id: 2,
    title: 'Graphical Vector Addition & Subtraction',
    code: 'MOD-02',
    description: 'Triangle, parallelogram, polygon methods, graphical subtraction, resultant magnitude, direction, and magnitude bounds.',
    badge: 'Module 02',
    formulaCount: 8
  },
  {
    id: 3,
    title: 'Resolution & Analytical Vector Addition',
    code: 'MOD-03',
    description: 'Cartesian components, resolution along perpendicular axes, resultant magnitude/direction via atan2, and multiple vectors.',
    badge: 'Module 03',
    formulaCount: 9
  },
  {
    id: 4,
    title: 'Motion in a Plane (Vector Kinematics)',
    code: 'MOD-04',
    description: '2D position vector, displacement, average and instantaneous velocity, speed, acceleration vectors, and calculus integrals.',
    badge: 'Module 04',
    formulaCount: 8
  },
  {
    id: 5,
    title: 'Constant Acceleration in Two Dimensions',
    code: 'MOD-05',
    description: 'Vector and component-wise 2D kinematic equations, independence of x and y motions, and time-independent relations.',
    badge: 'Module 05',
    formulaCount: 8
  },
  {
    id: 6,
    title: 'Projectile Motion',
    code: 'MOD-06',
    description: 'Trajectory equation, time of flight, horizontal range, maximum height, complementary angles, and horizontal projection.',
    badge: 'Module 06',
    formulaCount: 16
  },
  {
    id: 7,
    title: 'Uniform Circular Motion',
    code: 'MOD-07',
    description: 'Angular speed, period, frequency, linear velocity, centripetal acceleration vector and magnitude, arc vs chord displacement.',
    badge: 'Module 07',
    formulaCount: 12
  }
];

export interface ProjectileComparisonRow {
  quantity: string;
  generalOrArbitraryHeight: string;
  sameHeightShortcut: string;
  validityRestriction: string;
}

export const PROJECTILE_COMPARISON_TABLE: ProjectileComparisonRow[] = [
  {
    quantity: 'Horizontal Velocity (v_x)',
    generalOrArbitraryHeight: 'v_x = u\\cos\\theta',
    sameHeightShortcut: 'v_x = u\\cos\\theta = \\text{const}',
    validityRestriction: 'Always constant when air drag is neglected (a_x = 0).'
  },
  {
    quantity: 'Vertical Velocity (v_y)',
    generalOrArbitraryHeight: 'v_y = u\\sin\\theta - gt',
    sameHeightShortcut: 'v_{y,\\text{return}} = -u\\sin\\theta',
    validityRestriction: 'Decreases linearly at rate g; negative on downward flight.'
  },
  {
    quantity: 'Apex Time (t_H)',
    generalOrArbitraryHeight: 't_H = \\frac{u\\sin\\theta}{g}',
    sameHeightShortcut: 't_H = \\frac{1}{2}T',
    validityRestriction: 'Exact time when vertical velocity component vanishes (v_y = 0).'
  },
  {
    quantity: 'Maximum Height (H)',
    generalOrArbitraryHeight: 'y_{\\max} = y_0 + \\frac{u^2\\sin^2\\theta}{2g}',
    sameHeightShortcut: 'H = \\frac{u^2\\sin^2\\theta}{2g}',
    validityRestriction: 'H is the rise ABOVE launch level; add y_0 if launched from height.'
  },
  {
    quantity: 'Time of Flight (T)',
    generalOrArbitraryHeight: '0 = y_0 + u\\sin\\theta\\,t - \\frac{1}{2}gt^2',
    sameHeightShortcut: 'T = \\frac{2u\\sin\\theta}{g}',
    validityRestriction: 'Shortcut 2u sinθ/g holds ONLY when landing height equals launch height (Δy = 0).'
  },
  {
    quantity: 'Horizontal Range (R)',
    generalOrArbitraryHeight: 'R = u\\cos\\theta \\cdot T_{\\text{actual}}',
    sameHeightShortcut: 'R = \\frac{u^2\\sin2\\theta}{g}',
    validityRestriction: 'Shortcut u²sin2θ/g fails completely if target is above or below launch level.'
  },
  {
    quantity: 'Maximum Range Angle',
    generalOrArbitraryHeight: '\\theta_{\\text{opt}} < 45^\\circ \\text{ (downhill/height)}',
    sameHeightShortcut: '\\theta = 45^\\circ \\implies R_{\\max} = \\frac{u^2}{g}',
    validityRestriction: '45° maximum applies strictly to same-height projection.'
  },
  {
    quantity: 'Trajectory Form',
    generalOrArbitraryHeight: 'y = y_0 + (x - x_0)\\tan\\theta - \\frac{g(x-x_0)^2}{2u^2\\cos^2\\theta}',
    sameHeightShortcut: 'y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)',
    validityRestriction: 'Parabolic path valid whenever a_x = 0 and a_y = -g in vacuum.'
  }
];

export interface VectorSpecialCaseItem {
  angleDescription: string;
  includedAngle: string;
  resultantMagnitudeFormula: string;
  numericalExample: string;
  physicalSignificance: string;
}

export const VECTOR_SPECIAL_CASES_TABLE: VectorSpecialCaseItem[] = [
  {
    angleDescription: 'Collinear (Same Direction)',
    includedAngle: '\\theta = 0^\\circ \\implies \\cos\\theta = 1',
    resultantMagnitudeFormula: 'R_{\\max} = A + B',
    numericalExample: '3 + 4 = 7',
    physicalSignificance: 'Maximum possible resultant magnitude for two vectors.'
  },
  {
    angleDescription: 'Anti-parallel (Opposite Directions)',
    includedAngle: '\\theta = 180^\\circ \\implies \\cos\\theta = -1',
    resultantMagnitudeFormula: 'R_{\\min} = |A - B|',
    numericalExample: '|3 - 4| = 1',
    physicalSignificance: 'Minimum possible resultant magnitude for two vectors.'
  },
  {
    angleDescription: 'Orthogonal (Perpendicular)',
    includedAngle: '\\theta = 90^\\circ \\implies \\cos\\theta = 0',
    resultantMagnitudeFormula: 'R = \\sqrt{A^2 + B^2}',
    numericalExample: '\\sqrt{3^2 + 4^2} = 5',
    physicalSignificance: 'Pythagorean resultant; cross term vanishes identically.'
  },
  {
    angleDescription: 'Equal Magnitudes at Angle θ',
    includedAngle: 'A = B, \\quad \\text{Angle } \\theta',
    resultantMagnitudeFormula: 'R = 2A\\cos\\left(\\frac{\\theta}{2}\\right)',
    numericalExample: 'A=B, \\theta=60^\\circ \\implies R = A\\sqrt{3}',
    physicalSignificance: 'Resultant bisects the angle between the two equal vectors exactly.'
  },
  {
    angleDescription: 'Equal Magnitudes at 120°',
    includedAngle: 'A = B, \\quad \\theta = 120^\\circ',
    resultantMagnitudeFormula: 'R = 2A\\cos(60^\\circ) = A',
    numericalExample: 'A = 5, B = 5 \\implies R = 5',
    physicalSignificance: 'High-frequency IAT trap: two vectors sum to a resultant equal to their own magnitude!'
  }
];

export interface ExamInsightItem {
  id: number;
  title: string;
  category: 'Vectors' | '2D Kinematics' | 'Projectile Motion' | 'Circular Motion';
  latexSummary: string;
  explanation: string;
  commonMistake: string;
  iiserTip: string;
}

export const EXAM_INSIGHTS: ExamInsightItem[] = [
  {
    id: 1,
    title: 'Vector Addition vs Magnitude Addition',
    category: 'Vectors',
    latexSummary: '|\\vec A + \\vec B| \\le |\\vec A| + |\\vec B| \\quad (\\text{Equality iff } \\theta = 0^\\circ)',
    explanation: 'The magnitude of a vector sum is never equal to the algebraic sum of magnitudes unless the vectors are strictly collinear and point in the same direction. In all other cases, R < A + B due to the triangle inequality.',
    commonMistake: 'Directly adding magnitudes (e.g. assuming 3 N + 4 N always equals 7 N).',
    iiserTip: 'Always check the included angle θ: R = √(A² + B² + 2AB cosθ). The resultant lies in the closed interval [|A - B|, A + B].'
  },
  {
    id: 2,
    title: 'atan2 vs Ordinary Inverse Tangent (Quadrant Ambiguity)',
    category: 'Vectors',
    latexSummary: '\\theta = \\operatorname{atan2}(A_y, A_x) \\neq \\arctan\\left(\\frac{A_y}{A_x}\\right)',
    explanation: 'Ordinary arctan(-4/-3) gives arctan(4/3) ≈ 53.13°, placing the vector in the 1st quadrant, whereas (-3, -4) lies in the 3rd quadrant (233.13° or -126.87°). atan2 inspects the individual signs of both components to uniquely resolve the correct quadrant.',
    commonMistake: 'Using simple tan⁻¹(y/x) and misidentifying vectors in the 2nd and 3rd quadrants.',
    iiserTip: 'If Ax < 0 and Ay > 0: θ = 180° - tan⁻¹(|Ay|/|Ax|). If Ax < 0 and Ay < 0: θ = 180° + tan⁻¹(|Ay|/|Ax|).'
  },
  {
    id: 3,
    title: 'Velocity is Tangent to Path; Acceleration is NOT',
    category: '2D Kinematics',
    latexSummary: '\\vec v \\parallel d\\vec r/dt, \\quad \\vec a \\not\\parallel \\vec v \\text{ in curved paths}',
    explanation: 'At every instant of smooth motion, the instantaneous velocity vector is strictly tangent to the particle trajectory. However, the acceleration vector points toward the concave (inner) side of the trajectory curve to change the velocity direction.',
    commonMistake: 'Assuming acceleration must be aligned with velocity or tangent to the trajectory.',
    iiserTip: 'Only in 1D straight-line motion are velocity and acceleration collinear. In 2D plane motion, acceleration generally has both tangential and normal components.'
  },
  {
    id: 4,
    title: 'Independence of x and y Motions (Galileo Principle)',
    category: '2D Kinematics',
    latexSummary: 'a_x \\text{ affects only } v_x \\text{ and } x; \\quad a_y \\text{ affects only } v_y \\text{ and } y',
    explanation: 'Perpendicular Cartesian motions are completely decoupled: horizontal velocity does not affect vertical fall time, and vertical acceleration does not change horizontal speed. Both components share only the single scalar parameter: elapsed time t.',
    commonMistake: 'Believing a bullet fired horizontally from a cliff takes longer to hit the ground than a dropped bullet.',
    iiserTip: 'Both bullets hit the ground simultaneously because both start with uy = 0 and fall under identical ay = -g: t = √(2h/g).'
  },
  {
    id: 5,
    title: 'Apex of Projectile Motion: Velocity vs Acceleration',
    category: 'Projectile Motion',
    latexSummary: 'v_{y,\\text{apex}} = 0, \\quad v_{\\text{apex}} = u\\cos\\theta \\neq 0, \\quad \\vec a = -g\\hat j \\neq \\vec 0',
    explanation: 'At the maximum height of a projectile, the vertical velocity component is zero (vy = 0). However, the particle is NOT at rest: horizontal velocity remains vx = u cosθ. Furthermore, gravitational acceleration continues acting downwards at full strength: a = g downwards.',
    commonMistake: 'Stating that velocity or net force is zero at the apex of projectile motion.',
    iiserTip: 'At the apex, velocity and acceleration are strictly perpendicular to each other: v⃗ · a⃗ = 0.'
  },
  {
    id: 6,
    title: 'Range Shortcut Validity (u²sin2θ / g Restriction)',
    category: 'Projectile Motion',
    latexSummary: 'R = \\frac{u^2\\sin2\\theta}{g} \\iff y_{\\text{final}} = y_{\\text{initial}} = 0',
    explanation: 'The standard formula R = u² sin2θ / g is derived on the strict condition that the launch and landing elevations are identical (Δy = 0). If a projectile is launched from a cliff or toward an elevated target, this formula is mathematically invalid.',
    commonMistake: 'Using u²sin2θ/g to calculate horizontal distance for projection from the top of a tower.',
    iiserTip: 'For arbitrary heights, solve for flight time from -h = u sinθ · t - ½ g t² first, then multiply by u cosθ: R = u cosθ · t.'
  },
  {
    id: 7,
    title: 'Complementary Launch Angles & Range Invariance',
    category: 'Projectile Motion',
    latexSummary: 'R(\\theta) = R(90^\\circ - \\theta), \\quad T_1 T_2 = \\frac{2R}{g}, \\quad \\frac{H_1}{H_2} = \\tan^2\\theta',
    explanation: 'For the same launch speed u on level ground, angles θ and (90° - θ) yield identical horizontal ranges because sin(2(90° - θ)) = sin(180° - 2θ) = sin(2θ). However, the steeper trajectory has a longer flight time and greater maximum height!',
    commonMistake: 'Assuming complementary trajectories are completely identical.',
    iiserTip: 'Product of flight times for complementary angles: T₁·T₂ = (2u sinθ/g)(2u cosθ/g) = 2(u²sin2θ/g)/g = 2R/g.'
  },
  {
    id: 8,
    title: 'Range-to-Height Ratio Relationship',
    category: 'Projectile Motion',
    latexSummary: 'R = 4H\\cot\\theta \\iff \\frac{R}{H} = \\frac{4}{\\tan\\theta}',
    explanation: 'A celebrated IISER IAT shortcut connecting range and maximum height on level ground. At θ = 45° where range is maximized, R = 4H cot(45°) = 4H. Thus, maximum range is exactly four times the maximum height!',
    commonMistake: 'Thinking range equals maximum height at 45° launch.',
    iiserTip: 'If a problem states "horizontal range equals maximum height (R = H)", immediately set 4 cotθ = 1 ⇒ tanθ = 4 ⇒ θ = arctan(4) ≈ 76°.'
  },
  {
    id: 9,
    title: 'Circular Motion: Constant Speed vs Varying Velocity',
    category: 'Circular Motion',
    latexSummary: '|\\vec v| = v = \\text{constant}, \\quad \\frac{d\\vec v}{dt} = \\vec a_c \\neq \\vec 0',
    explanation: 'In Uniform Circular Motion (UCM), the speed (magnitude of velocity) is strictly constant, but the velocity vector changes direction at every microsecond. Therefore, UCM is an accelerated motion with nonzero centripetal acceleration ac = v²/r directed toward the center.',
    commonMistake: 'Claiming that zero tangential acceleration implies zero net acceleration in UCM.',
    iiserTip: 'In UCM: at = dv/dt = 0 (rate of speed change is zero), but ac = v²/r ≠ 0 (rate of direction change is nonzero).'
  },
  {
    id: 10,
    title: 'Centripetal Acceleration Vector is NOT Constant',
    category: 'Circular Motion',
    latexSummary: '|\\vec a_c| = \\frac{v^2}{r} = \\text{const}, \\quad \\vec a_c(t) = -\\omega^2\\vec r(t) \\neq \\text{const}',
    explanation: 'Although the magnitude of centripetal acceleration is constant (v²/r = rω²), its vector direction rotates continuously along with the radius vector to always point toward the center. Because its direction varies, acceleration is NOT a constant vector.',
    commonMistake: 'Applying constant acceleration kinematic equations (v = u + at, etc.) to uniform circular motion.',
    iiserTip: 'Kinematic equations (v = u + at) require a⃗ to be constant in BOTH magnitude and direction. They CANNOT be applied to circular motion over finite intervals.'
  },
  {
    id: 11,
    title: 'One Complete Revolution Metrics (Displacement vs Distance)',
    category: 'Circular Motion',
    latexSummary: '\\text{After 1 rev: } \\Delta\\vec r = \\vec 0, \\quad D = 2\\pi r, \\quad \\vec v_{\\text{avg}} = \\vec 0, \\quad v_{\\text{speed,avg}} = \\frac{2\\pi r}{T} = v',
    explanation: 'After completing one full revolution on a circle of radius r, the particle returns to its exact starting point. Net displacement is zero, and average velocity vector is zero. However, total path length (distance) is 2πr, and average speed equals constant linear speed v.',
    commonMistake: 'Reporting zero average speed for a closed circular orbit.',
    iiserTip: 'Displacement over any angle Δθ is the chord length: |Δr⃗| = 2r |sin(Δθ/2)|. For a half-revolution (Δθ = π): chord displacement is 2r (diameter), while distance is πr.'
  },
  {
    id: 12,
    title: 'Perpendicularity in Uniform Circular Motion',
    category: 'Circular Motion',
    latexSummary: '\\vec v \\perp \\vec r \\implies \\vec v \\cdot \\vec r = 0; \\quad \\vec a_c \\perp \\vec v \\implies \\vec a_c \\cdot \\vec v = 0',
    explanation: 'In UCM with the origin at the circle center, the velocity vector is strictly tangential and perpendicular to the radius vector. Similarly, centripetal acceleration points radially inward, making it strictly perpendicular to the tangential velocity at all times.',
    commonMistake: 'Thinking centripetal acceleration does work on the particle.',
    iiserTip: 'Because a⃗c ⊥ v⃗, power P = F⃗ · v⃗ = 0 and work done by the centripetal force is identically zero over any interval!'
  }
];

export interface VerifiedTestCase {
  id: string;
  name: string;
  given: string;
  computed: string;
  latexForm: string;
  status: 'VERIFIED';
  notes: string;
}

export const VERIFIED_TEST_CASES: VerifiedTestCase[] = [
  {
    id: 'CASE_A',
    name: 'Vector Resolution & Magnitude Reconstruction',
    given: 'A = 10 units, θ = 30° from +x axis',
    computed: 'Ax = 5√3 ≈ 8.6603, Ay = 5, |A| = 10',
    latexForm: 'A_x = 10\\cos 30^\\circ = 5\\sqrt{3}, \\quad A_y = 10\\sin 30^\\circ = 5, \\quad \\sqrt{A_x^2 + A_y^2} = 10',
    status: 'VERIFIED',
    notes: 'Validates rectangular resolution and reconstruction of vector magnitude from Cartesian components.'
  },
  {
    id: 'CASE_B',
    name: 'Analytical Vector Addition & Subtraction',
    given: 'A = 3i + 4j, B = -1i + 2j',
    computed: 'R = 2i + 6j, |R| = √40 = 2√10; D = A - B = 4i + 2j, |D| = √20 = 2√5',
    latexForm: '\\vec R = (3 - 1)\\hat i + (4 + 2)\\hat j = 2\\hat i + 6\\hat j, \\quad |\\vec R| = \\sqrt{4 + 36} = 2\\sqrt{10}',
    status: 'VERIFIED',
    notes: 'Confirms component-wise summation, subtraction, and Pythagoras magnitudes.'
  },
  {
    id: 'CASE_C',
    name: 'Perpendicular Vectors Resultant',
    given: 'A = 3, B = 4, θ = 90°',
    computed: 'R = 5, tan φ = 4/3 ⇒ φ ≈ 53.13°',
    latexForm: 'R = \\sqrt{3^2 + 4^2 + 2(3)(4)\\cos 90^\\circ} = \\sqrt{9 + 16 + 0} = 5',
    status: 'VERIFIED',
    notes: 'Cross-product angle term 2AB cosθ vanishes identically for perpendicular vectors.'
  },
  {
    id: 'CASE_D',
    name: 'Constant Acceleration in a Plane (2D Vector SUVAT)',
    given: 'r0 = (1, -2) m, u = (3, 4) m/s, a = (2, -1) m/s², t = 2 s',
    computed: 'v = (7, 2) m/s, r = (11, 4) m',
    latexForm: '\\vec v = (3+2\\cdot2)\\hat i + (4-1\\cdot2)\\hat j = 7\\hat i + 2\\hat j, \\quad \\vec r = (1+3\\cdot2+\\tfrac{1}{2}\\cdot2\\cdot4)\\hat i + (-2+4\\cdot2+\\tfrac{1}{2}(-1)\\cdot4)\\hat j = 11\\hat i + 4\\hat j',
    status: 'VERIFIED',
    notes: 'Validates 2D independent component kinematics with initial position offset.'
  },
  {
    id: 'CASE_E',
    name: 'Level-Ground Projectile Motion',
    given: 'u = 20 m/s, θ = 30°, g = 10 m/s²',
    computed: 'ux = 10√3 m/s, uy = 10 m/s, t_H = 1 s, H = 5 m, T = 2 s, R = 20√3 ≈ 34.64 m',
    latexForm: 't_H = \\frac{10}{10} = 1\\text{ s}, \\; H = \\frac{10^2}{2(10)} = 5\\text{ m}, \\; T = \\frac{2(10)}{10} = 2\\text{ s}, \\; R = \\frac{20^2\\sin 60^\\circ}{10} = 20\\sqrt{3}\\text{ m}',
    status: 'VERIFIED',
    notes: 'Confirms standard projectile shortcuts, apex height, flight time, and horizontal range.'
  },
  {
    id: 'CASE_F',
    name: 'Horizontal Projection from a Height',
    given: 'u = 10 m/s horizontal, h = 20 m, g = 10 m/s²',
    computed: 'T = 2 s, R = 20 m, vy = -20 m/s, v_impact = 10√5 ≈ 22.36 m/s',
    latexForm: 'T = \\sqrt{\\frac{2(20)}{10}} = 2\\text{ s}, \\quad R = 10(2) = 20\\text{ m}, \\quad v = \\sqrt{10^2 + 2(10)(20)} = 10\\sqrt{5}\\text{ m/s}',
    status: 'VERIFIED',
    notes: 'Checks zero initial vertical velocity (uy = 0) and ground impact speed via kinematics and energy conservation.'
  },
  {
    id: 'CASE_G',
    name: 'Uniform Circular Motion',
    given: 'r = 2 m, Period T = 4 s',
    computed: 'f = 0.25 Hz, ω = π/2 rad/s, v = π m/s, ac = π²/2 m/s², 1-rev D = 4π m, Δr = 0',
    latexForm: 'f = \\frac{1}{4} = 0.25\\text{ Hz}, \\quad \\omega = \\frac{2\\pi}{4} = \\frac{\\pi}{2}\\text{ rad/s}, \\quad v = 2\\left(\\frac{\\pi}{2}\\right) = \\pi\\text{ m/s}, \\quad a_c = \\frac{\\pi^2}{2}\\text{ m/s}^2',
    status: 'VERIFIED',
    notes: 'Validates complete circular motion parameter chain from period to centripetal acceleration.'
  },
  {
    id: 'CASE_H',
    name: 'Zero-Value & Boundary Regimes',
    given: 'Zero vector: A = 0; Zero accel: a = 0; θ = 0° horizontal; θ = 90° vertical',
    computed: 'θ = 0° ⇒ H = 0, R = 0; θ = 90° ⇒ ux = 0, R = 0, H = u²/(2g)',
    latexForm: '\\theta = 90^\\circ \\implies R = \\frac{u^2\\sin 180^\\circ}{g} = 0, \\quad H = \\frac{u^2\\sin^2 90^\\circ}{2g} = \\frac{u^2}{2g}',
    status: 'VERIFIED',
    notes: 'Confirms smooth mathematical limits without singularities, NaN, or undefined division.'
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ── MODULE 01: Scalars, Vectors & Scalar Multiplication ────────────────────
  {
    id: 'eq_scalar_def',
    chapterId: 'phy_plane_motion',
    moduleId: 1,
    moduleTitle: 'Scalars, Vectors & Scalar Multiplication',
    entryType: 'rule',
    title: 'Scalar Quantity Definition & Properties',
    subtitle: 'Magnitude and unit without spatial direction',
    latex: 'Q = (\\text{magnitude}) \\times (\\text{unit})',
    plainTextEquation: 'Scalar = magnitude * unit',
    searchTerms: ['scalar', 'magnitude', 'scalar quantities', 'mass', 'temperature', 'speed'],
    aliases: ['Pure magnitude quantity', 'Directionless physical quantity'],
    variables: [
      { symbol: 'Q', meaning: 'Physical scalar quantity (e.g. mass m, time t, temperature T, work W)' }
    ],
    siUnit: 'Specific to physical quantity (kg, s, K, J)',
    dimensionalFormula: 'Specific to quantity',
    description: 'A physical quantity that is completely specified by a single real number (its magnitude) together with an appropriate measurement unit. Scalars obey ordinary algebraic addition and do NOT have an associated direction in space.',
    whenToUse: 'When dealing with mass, distance, speed, time, work, energy, charge, or temperature.',
    validityConditions: 'Valid across all classical coordinate transformations (invariant under rotations).',
    restrictions: 'Scalars can be negative (e.g. temperature -10°C, electric potential -5 V, work done by friction). A negative scalar does NOT imply direction.',
    examInsight: 'Never confuse negative scalars with directional vectors. Negative work or negative charge indicates a state on a 1D real scale, not a spatial heading.',
    relatedFormulaIds: ['eq_vector_def', 'eq_scalar_mult']
  },
  {
    id: 'eq_vector_def',
    chapterId: 'phy_plane_motion',
    moduleId: 1,
    moduleTitle: 'Scalars, Vectors & Scalar Multiplication',
    entryType: 'formula',
    title: 'Vector Quantity & Magnitude Representation',
    subtitle: 'Quantity possessing magnitude, direction, and obeying vector addition',
    latex: '\\vec A = |\\vec A|\\,\\hat A = A\\,\\hat A',
    plainTextEquation: 'Vector A = |A| * unit_vector_A',
    searchTerms: ['vector', 'magnitude', '|A|', 'arrow notation', 'direction'],
    aliases: ['Vector magnitude', 'Spatial directed quantity'],
    variables: [
      { symbol: '\\vec A', meaning: 'Vector quantity' },
      { symbol: '|\\vec A| \\text{ or } A', meaning: 'Magnitude of vector A (nonnegative scalar)', unit: 'Same as vector' },
      { symbol: '\\hat A', meaning: 'Dimensionless unit vector in direction of A' }
    ],
    siUnit: 'Specific to quantity (m, m/s, m/s², N)',
    dimensionalFormula: 'Specific to quantity',
    description: 'A physical quantity that possesses both a magnitude and a direction in space, and critically, obeys the parallelogram/triangle laws of vector addition. Represented symbolically with an arrow above the letter.',
    whenToUse: 'When analyzing displacement, velocity, acceleration, force, momentum, or fields.',
    validityConditions: 'Must satisfy triangle/parallelogram vector addition laws.',
    restrictions: 'A quantity having magnitude and direction is NOT necessarily a vector if it does not obey vector addition (e.g. finite rotations, electric current).',
    examInsight: 'Electric current has magnitude and direction along a wire, but is a SCALAR because currents at a junction add algebraically (I = I₁ + I₂), not by the parallelogram law.',
    relatedFormulaIds: ['eq_scalar_def', 'eq_unit_vector', 'eq_zero_vector']
  },
  {
    id: 'eq_zero_vector',
    chapterId: 'phy_plane_motion',
    moduleId: 1,
    moduleTitle: 'Scalars, Vectors & Scalar Multiplication',
    entryType: 'formula',
    title: 'Zero Vector (Null Vector)',
    subtitle: 'Vector with zero magnitude and indeterminate direction',
    latex: '|\\vec 0| = 0, \\quad \\vec A + \\vec 0 = \\vec A, \\quad \\vec A - \\vec A = \\vec 0',
    plainTextEquation: '|0| = 0, A + 0 = A, A - A = 0',
    searchTerms: ['zero vector', 'null vector', '|0| = 0', 'additive identity'],
    aliases: ['Null vector', 'Identity vector for addition'],
    variables: [
      { symbol: '\\vec 0', meaning: 'Zero vector' },
      { symbol: '|\\vec 0|', meaning: 'Magnitude of zero vector (0)' }
    ],
    siUnit: 'Same as corresponding vector quantity (e.g. m/s)',
    dimensionalFormula: 'Same as vector',
    description: 'A vector whose magnitude is identically zero. Its direction is arbitrary or indeterminate. It serves as the unique additive identity in vector space.',
    whenToUse: 'When evaluating the sum of equal and opposite vectors, position vector of origin, or acceleration of stationary body.',
    validityConditions: 'Defined in all vector spaces.',
    restrictions: 'A unit vector cannot be defined for the zero vector because dividing by magnitude zero is undefined.',
    examInsight: 'The velocity of a stationary particle or position vector of the origin relative to itself is the zero vector. Its direction is undefined, NOT "all directions".',
    relatedFormulaIds: ['eq_vector_def', 'eq_neg_vector']
  },
  {
    id: 'eq_neg_vector',
    chapterId: 'phy_plane_motion',
    moduleId: 1,
    moduleTitle: 'Scalars, Vectors & Scalar Multiplication',
    entryType: 'formula',
    title: 'Negative Vector (Additive Inverse)',
    subtitle: 'Equal magnitude with exactly reversed direction',
    latex: '|-\\vec A| = |\\vec A| = A, \\quad \\vec A + (-\\vec A) = \\vec 0',
    plainTextEquation: '|-A| = |A|, A + (-A) = 0',
    searchTerms: ['negative vector', '-A', 'opposite vector', 'additive inverse'],
    aliases: ['Opposite vector', 'Direction reversed vector'],
    variables: [
      { symbol: '-\\vec A', meaning: 'Negative of vector A' },
      { symbol: '\\vec A', meaning: 'Original vector' }
    ],
    siUnit: 'Same as vector A',
    dimensionalFormula: 'Same as vector A',
    description: 'The negative of vector A is defined as a vector having the exact same magnitude as A, but pointing in the strictly opposite spatial direction (rotated by 180° or π radians).',
    whenToUse: 'Essential foundation for vector subtraction: subtracting B is defined as adding the negative vector (-B).',
    validityConditions: 'Valid for all nonzero vectors A.',
    restrictions: 'Magnitude | -A | is ALWAYS positive or zero. Magnitude is NEVER negative.',
    examInsight: 'Writing |-A| = -|A| is a fatal error. The negative sign outside a vector reverses its arrow; the magnitude remains positive: |-A| = +A.',
    relatedFormulaIds: ['eq_vector_def', 'eq_graph_subtraction']
  },
  {
    id: 'eq_unit_vector',
    chapterId: 'phy_plane_motion',
    moduleId: 1,
    moduleTitle: 'Scalars, Vectors & Scalar Multiplication',
    entryType: 'formula',
    title: 'Unit Vector Definition',
    subtitle: 'Dimensionless vector of unit magnitude indicating pure direction',
    latex: '\\hat A = \\frac{\\vec A}{|\\vec A|} = \\frac{\\vec A}{A} \\quad (\\vec A \\neq \\vec 0), \\quad |\\hat A| = 1',
    plainTextEquation: 'unit_vector_A = A / |A|, |unit_vector_A| = 1',
    searchTerms: ['unit vector', 'hat notation', 'direction vector', 'A / |A|'],
    aliases: ['Direction vector', 'Normalized vector'],
    variables: [
      { symbol: '\\hat A', meaning: 'Unit vector in direction of A (dimensionless)' },
      { symbol: '\\vec A', meaning: 'Original vector' },
      { symbol: 'A', meaning: 'Magnitude of A' }
    ],
    siUnit: 'Dimensionless (pure directional indicator)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'A vector whose magnitude is exactly unity (1) and whose sole physical purpose is to specify a direction in space. Obtained by dividing any nonzero vector by its own scalar magnitude.',
    whenToUse: 'When specifying orientation, normalizing directions, or constructing component bases.',
    validityConditions: 'Strictly requires vector A to be nonzero (|A| > 0).',
    restrictions: 'Unit vectors have no physical dimensions or SI units, even if the parent vector has units of meters or Newtons.',
    examInsight: 'A unit vector has magnitude 1, but NO physical units. A unit vector in the direction of velocity (m/s) is completely dimensionless.',
    relatedFormulaIds: ['eq_cartesian_unit_vectors', 'eq_vector_def']
  },
  {
    id: 'eq_cartesian_unit_vectors',
    chapterId: 'phy_plane_motion',
    moduleId: 1,
    moduleTitle: 'Scalars, Vectors & Scalar Multiplication',
    entryType: 'formula',
    title: 'Standard Cartesian Base Unit Vectors (î, ĵ)',
    subtitle: 'Orthogonal basis unit vectors along coordinate axes',
    latex: '|\\hat i| = |\\hat j| = 1, \\quad \\hat i \\perp \\hat j',
    plainTextEquation: '|i| = 1, |j| = 1, i perp j',
    searchTerms: ['i hat', 'j hat', 'cartesian unit vectors', 'orthogonal basis', 'basis vectors'],
    aliases: ['Orthogonal coordinate basis', 'Standard Cartesian unit vectors'],
    variables: [
      { symbol: '\\hat i', meaning: 'Unit vector along positive x-axis' },
      { symbol: '\\hat j', meaning: 'Unit vector along positive y-axis' }
    ],
    siUnit: 'Dimensionless',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'The standard fixed mutually perpendicular unit vectors pointing along the positive x and y axes of a Cartesian reference frame. Any 2D vector can be uniquely decomposed as A = Ax î + Ay ĵ.',
    whenToUse: 'Decomposing vectors into orthogonal Cartesian components.',
    validityConditions: 'Fixed inertial Cartesian frame.',
    restrictions: 'In polar coordinates, radial and tangential unit vectors change direction with position; Cartesian î and ĵ are strictly constant in direction.',
    examInsight: 'dî/dt = 0 and dĵ/dt = 0 in Cartesian coordinates. In polar coordinates, dȓ/dt = dθ/dt θ̂ ≠ 0.',
    relatedFormulaIds: ['eq_unit_vector', 'eq_cartesian_rep']
  },
  {
    id: 'eq_scalar_mult',
    chapterId: 'phy_plane_motion',
    moduleId: 1,
    moduleTitle: 'Scalars, Vectors & Scalar Multiplication',
    entryType: 'formula',
    title: 'Multiplication of a Vector by a Real Number',
    subtitle: 'Scaling vector magnitude and direction',
    latex: '\\vec B = k\\vec A, \\quad |\\vec B| = |k|\\,|\\vec A|',
    plainTextEquation: 'B = k * A, |B| = |k| * |A|',
    searchTerms: ['scalar multiplication', 'scaling vector', 'kA', 'real number multiplier'],
    aliases: ['Vector scaling', 'Multiplication by scalar'],
    variables: [
      { symbol: 'k', meaning: 'Real scalar multiplier' },
      { symbol: '\\vec A', meaning: 'Original vector' },
      { symbol: '\\vec B', meaning: 'Scaled resultant vector' }
    ],
    siUnit: 'Unit of k × Unit of A',
    dimensionalFormula: 'Dim(k) × Dim(A)',
    description: 'Multiplying a vector A by a real scalar k yields a new vector B whose magnitude is scaled by |k|. If k > 0, direction is unchanged; if k < 0, direction is reversed; if k = 0, B is the zero vector.',
    whenToUse: 'Computing momentum p = m v, force F = m a, or reversing vector direction.',
    validityConditions: 'Valid for all real numbers k.',
    restrictions: 'If k carries physical dimensions (e.g. mass m in p = mv), the resulting vector has different physical dimensions and units than the original vector.',
    examInsight: 'Multiplying by a dimensionless scalar (e.g. -2) keeps the same units but doubles length and flips arrow. Multiplying by a dimensional scalar (mass m) creates an entirely new physical quantity (momentum).',
    relatedFormulaIds: ['eq_scalar_mult_props', 'eq_neg_vector']
  },
  {
    id: 'eq_scalar_mult_props',
    chapterId: 'phy_plane_motion',
    moduleId: 1,
    moduleTitle: 'Scalars, Vectors & Scalar Multiplication',
    entryType: 'rule',
    title: 'Algebraic Properties of Scalar Multiplication',
    subtitle: 'Distributive and associative laws',
    latex: 'k(\\vec A + \\vec B) = k\\vec A + k\\vec B, \\quad (k + m)\\vec A = k\\vec A + m\\vec A, \\quad k(m\\vec A) = (km)\\vec A',
    plainTextEquation: 'k(A + B) = kA + kB, (k + m)A = kA + mA',
    searchTerms: ['distributive law', 'associative law', 'scalar multiplication properties'],
    aliases: ['Vector space scaling axioms'],
    variables: [
      { symbol: 'k, m', meaning: 'Real numbers' },
      { symbol: '\\vec A, \\vec B', meaning: 'Vectors' }
    ],
    siUnit: 'Standard vector units',
    dimensionalFormula: 'Various',
    description: 'Fundamental algebraic rules governing the multiplication of vectors by scalars, including distributivity over vector addition and scalar addition, and associativity of scalar multipliers.',
    whenToUse: 'Expanding or factoring vector expressions in mechanics.',
    validityConditions: 'Universally valid in linear vector spaces.',
    restrictions: 'Applies to real scalars; not to be confused with dot product (vector · vector) or cross product (vector × vector).',
    examInsight: 'Enables component-wise scaling: k(Ax î + Ay ĵ) = (k Ax)î + (k Ay)ĵ.',
    relatedFormulaIds: ['eq_scalar_mult', 'eq_cartesian_rep']
  },

  // ── MODULE 02: Graphical Vector Addition & Subtraction ─────────────────────
  {
    id: 'eq_triangle_method',
    chapterId: 'phy_plane_motion',
    moduleId: 2,
    moduleTitle: 'Graphical Vector Addition & Subtraction',
    entryType: 'method',
    title: 'Triangle Law of Vector Addition',
    subtitle: 'Head-to-tail geometric construction',
    latex: '\\vec R = \\vec A + \\vec B \\quad (\\text{Head-to-Tail})',
    plainTextEquation: 'R = A + B (Head to Tail)',
    searchTerms: ['triangle law', 'head to tail', 'vector addition', 'triangle method'],
    aliases: ['Head-to-tail rule', 'Triangle addition rule'],
    variables: [
      { symbol: '\\vec R', meaning: 'Resultant vector' },
      { symbol: '\\vec A', meaning: 'First vector' },
      { symbol: '\\vec B', meaning: 'Second vector placed with tail at head of A' }
    ],
    siUnit: 'Same as vectors A and B',
    dimensionalFormula: 'Same as vectors A and B',
    description: 'If two vectors are represented in magnitude and direction by two sides of a triangle taken in the same order (head-to-tail), their resultant is represented in magnitude and direction by the third side taken in the reverse order (tail of first to head of second).',
    whenToUse: 'Adding two vectors geometrically or visualizing resultant displacement.',
    validityConditions: 'Vectors must represent the same physical quantity (cannot add force to velocity).',
    restrictions: 'Free vectors may be translated parallel to themselves; bound vectors (localized forces with line of action) must be treated carefully.',
    examInsight: 'If three vectors form a closed triangle in cyclic order (head-to-tail returning to origin), their resultant is identically the zero vector: A⃗ + B⃗ + C⃗ = 0⃗.',
    relatedFormulaIds: ['eq_parallelogram_law', 'eq_polygon_law']
  },
  {
    id: 'eq_parallelogram_law',
    chapterId: 'phy_plane_motion',
    moduleId: 2,
    moduleTitle: 'Graphical Vector Addition & Subtraction',
    entryType: 'method',
    title: 'Parallelogram Law of Vector Addition',
    subtitle: 'Tail-to-tail geometric construction',
    latex: '\\vec R = \\vec A + \\vec B \\quad (\\text{Tail-to-Tail Diagonal})',
    plainTextEquation: 'R = A + B (Tail to Tail Diagonal)',
    searchTerms: ['parallelogram law', 'tail to tail', 'diagonal of parallelogram'],
    aliases: ['Parallelogram addition rule', 'Tail-to-tail method'],
    variables: [
      { symbol: '\\vec R', meaning: 'Resultant vector represented by co-initial diagonal' },
      { symbol: '\\vec A, \\vec B', meaning: 'Vectors starting from common origin point' }
    ],
    siUnit: 'Same as vectors A and B',
    dimensionalFormula: 'Same as vectors A and B',
    description: 'If two vectors acting simultaneously at a point are represented in magnitude and direction by the two adjacent sides of a parallelogram drawn from that point, their resultant is represented by the diagonal passing through that common origin.',
    whenToUse: 'When two vectors (such as concurrent forces or velocities) act from the same origin point.',
    validityConditions: 'Vectors must be concurrent and of identical physical dimensions.',
    restrictions: 'The diagonal must originate from the common tail point. The other diagonal represents vector difference A⃗ - B⃗.',
    examInsight: 'Diagonal 1 from shared tail = A⃗ + B⃗. Diagonal 2 connecting heads = B⃗ - A⃗ (or A⃗ - B⃗ depending on arrow direction).',
    relatedFormulaIds: ['eq_triangle_method', 'eq_resultant_mag', 'eq_graph_subtraction']
  },
  {
    id: 'eq_polygon_law',
    chapterId: 'phy_plane_motion',
    moduleId: 2,
    moduleTitle: 'Graphical Vector Addition & Subtraction',
    entryType: 'method',
    title: 'Polygon Law of Vector Addition',
    subtitle: 'Head-to-tail extension for multiple vectors',
    latex: '\\vec R = \\sum_{i=1}^n \\vec A_i = \\vec A_1 + \\vec A_2 + \\vec A_3 + \\cdots + \\vec A_n',
    plainTextEquation: 'R = A1 + A2 + A3 + ... + An',
    searchTerms: ['polygon law', 'multiple vectors', 'closed polygon', 'chain of vectors'],
    aliases: ['Chain rule of vector addition', 'Polygon method'],
    variables: [
      { symbol: '\\vec R', meaning: 'Resultant vector connecting tail of A₁ to head of A_n' },
      { symbol: '\\vec A_i', meaning: 'Sequential vectors placed head-to-tail' }
    ],
    siUnit: 'Same as individual vectors',
    dimensionalFormula: 'Same as individual vectors',
    description: 'If a number of vectors are represented in magnitude and direction by the sides of an open polygon taken in order (head-to-tail), their resultant is represented by the closing side of the polygon drawn from the starting tail to the final head.',
    whenToUse: 'Adding 3 or more vectors graphically.',
    validityConditions: 'All vectors must possess identical physical dimensions.',
    restrictions: 'If the polygon closes on itself (final head touches starting tail), the resultant is the zero vector (∑ A_i = 0).',
    examInsight: 'If n equal vectors of magnitude A are arranged symmetrically at angles 2π/n, they form a regular closed polygon, so their resultant is zero.',
    relatedFormulaIds: ['eq_triangle_method', 'eq_multi_vector_add']
  },
  {
    id: 'eq_graph_subtraction',
    chapterId: 'phy_plane_motion',
    moduleId: 2,
    moduleTitle: 'Graphical Vector Addition & Subtraction',
    entryType: 'formula',
    title: 'Graphical Vector Subtraction',
    subtitle: 'Addition of reversed negative vector',
    latex: '\\vec D = \\vec A - \\vec B = \\vec A + (-\\vec B)',
    plainTextEquation: 'D = A - B = A + (-B)',
    searchTerms: ['vector subtraction', 'A - B', 'difference vector', 'relative velocity foundation'],
    aliases: ['Vector difference', 'Addition of additive inverse'],
    variables: [
      { symbol: '\\vec D', meaning: 'Difference vector' },
      { symbol: '\\vec A', meaning: 'Vector being subtracted from' },
      { symbol: '\\vec B', meaning: 'Vector being subtracted' }
    ],
    siUnit: 'Same as vectors A and B',
    dimensionalFormula: 'Same as vectors A and B',
    description: 'Vector subtraction is defined as the addition of the negative vector: reverse the arrow of vector B by 180° to obtain (-B), then add (-B) to vector A using the standard triangle or parallelogram method.',
    whenToUse: 'Calculating change in velocity Δv = v₂ - v₁, displacement Δr = r₂ - r₁, or relative velocity v_rel = v_A - v_B.',
    validityConditions: 'Vectors must have identical dimensions.',
    restrictions: 'Vector subtraction is NOT commutative: A⃗ - B⃗ ≠ B⃗ - A⃗ (in fact, A⃗ - B⃗ = -(B⃗ - A⃗)).',
    examInsight: 'In a parallelogram formed by A⃗ and B⃗: main diagonal = A⃗ + B⃗; cross diagonal pointing from head of B to head of A = A⃗ - B⃗.',
    relatedFormulaIds: ['eq_neg_vector', 'eq_diff_mag', 'eq_parallelogram_law']
  },
  {
    id: 'eq_resultant_mag',
    chapterId: 'phy_plane_motion',
    moduleId: 2,
    moduleTitle: 'Graphical Vector Addition & Subtraction',
    entryType: 'formula',
    title: 'Resultant Magnitude (Analytical Law of Cosines)',
    subtitle: 'Magnitude of vector sum with included angle θ',
    latex: 'R = |\\vec A + \\vec B| = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}',
    plainTextEquation: 'R = sqrt(A^2 + B^2 + 2*A*B*cos(theta))',
    searchTerms: ['resultant magnitude', 'R = sqrt(A^2+B^2+2ABcos theta)', 'law of cosines vectors', 'vector sum formula'],
    aliases: ['Magnitude of vector sum', 'Parallelogram resultant magnitude'],
    variables: [
      { symbol: 'R', meaning: 'Magnitude of resultant vector (R ≥ 0)' },
      { symbol: 'A, B', meaning: 'Magnitudes of individual vectors (A ≥ 0, B ≥ 0)' },
      { symbol: '\\theta', meaning: 'Included angle between A and B when placed tail-to-tail (0 ≤ θ ≤ 180°)' }
    ],
    siUnit: 'Same as A and B',
    dimensionalFormula: 'Same as A and B',
    description: 'Calculates the scalar magnitude of the resultant vector R when two vectors of magnitudes A and B with tail-to-tail angle θ are added together. Notice the positive sign (+ 2AB cosθ), contrasting with standard triangle geometry.',
    whenToUse: 'Determining the magnitude of resultant force, net velocity, or combined displacement.',
    validityConditions: 'θ must be the angle between vectors placed tail-to-tail (0 ≤ θ ≤ π).',
    restrictions: 'Yields only MAGNITUDE R; does not give the direction angle φ.',
    examInsight: 'When θ = 90°, cos 90° = 0, reducing to Pythagoras: R = √(A² + B²). When θ = 120° and A = B, R = √(A² + A² - A²) = A.',
    relatedFormulaIds: ['eq_diff_mag', 'eq_resultant_dir', 'eq_resultant_bounds']
  },
  {
    id: 'eq_diff_mag',
    chapterId: 'phy_plane_motion',
    moduleId: 2,
    moduleTitle: 'Graphical Vector Addition & Subtraction',
    entryType: 'formula',
    title: 'Magnitude of Vector Difference',
    subtitle: 'Magnitude of A - B with included angle θ',
    latex: '|\\vec A - \\vec B| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}',
    plainTextEquation: '|A - B| = sqrt(A^2 + B^2 - 2*A*B*cos(theta))',
    searchTerms: ['magnitude of difference', '|A - B|', 'vector difference formula', 'change in velocity magnitude'],
    aliases: ['Difference magnitude', 'Change in vector magnitude'],
    variables: [
      { symbol: '|\\vec A - \\vec B|', meaning: 'Magnitude of difference vector' },
      { symbol: 'A, B', meaning: 'Magnitudes of vectors' },
      { symbol: '\\theta', meaning: 'Included angle between original vectors A and B (tail-to-tail)' }
    ],
    siUnit: 'Same as A and B',
    dimensionalFormula: 'Same as A and B',
    description: 'Calculates the magnitude of the vector difference A - B. Derived by substituting the angle between A and (-B), which is (180° - θ), into the resultant formula: cos(180° - θ) = -cosθ.',
    whenToUse: 'Finding the magnitude of velocity change |Δv| when speed is constant but direction changes by θ: |Δv| = 2v sin(θ/2).',
    validityConditions: 'θ is the tail-to-tail angle between original A and B.',
    restrictions: 'Do not confuse |A⃗ - B⃗| with the scalar difference |A| - |B|.',
    examInsight: 'If |A⃗ + B⃗| = |A⃗ - B⃗|, then squaring both sides gives 2AB cosθ = -2AB cosθ ⇒ 4AB cosθ = 0 ⇒ θ = 90°. The vectors are perpendicular!',
    relatedFormulaIds: ['eq_resultant_mag', 'eq_graph_subtraction']
  },
  {
    id: 'eq_resultant_dir',
    chapterId: 'phy_plane_motion',
    moduleId: 2,
    moduleTitle: 'Graphical Vector Addition & Subtraction',
    entryType: 'formula',
    title: 'Direction of Resultant Vector (Angle φ)',
    subtitle: 'Angle made by resultant with vector A',
    latex: '\\tan\\phi = \\frac{B\\sin\\theta}{A + B\\cos\\theta}, \\quad \\phi = \\operatorname{atan2}(B\\sin\\theta, A + B\\cos\\theta)',
    plainTextEquation: 'tan(phi) = (B * sin(theta)) / (A + B * cos(theta))',
    searchTerms: ['resultant direction', 'tan phi', 'angle of resultant', 'direction formula'],
    aliases: ['Resultant orientation angle', 'Direction relative to vector A'],
    variables: [
      { symbol: '\\phi', meaning: 'Angle between resultant R and vector A' },
      { symbol: '\\theta', meaning: 'Included angle between A and B' },
      { symbol: 'A, B', meaning: 'Magnitudes of vectors A and B' }
    ],
    siUnit: 'rad or degrees (dimensionless angle)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'Specifies the spatial direction of the resultant vector R relative to vector A. Derived by dropping a perpendicular from the head of the resultant to the extended baseline of vector A.',
    whenToUse: 'When both magnitude and directional heading of a resultant are requested.',
    validityConditions: 'Valid for all nonzero resultants R.',
    restrictions: 'If A + B cosθ = 0 (denominator vanishes), φ = 90° (resultant is perpendicular to A).',
    examInsight: 'If A = B, then tan φ = A sinθ / (A(1 + cosθ)) = sinθ / (1 + cosθ) = tan(θ/2), proving the resultant bisects the angle: φ = θ/2.',
    relatedFormulaIds: ['eq_resultant_mag', 'eq_atan2_dir']
  },
  {
    id: 'eq_resultant_bounds',
    chapterId: 'phy_plane_motion',
    moduleId: 2,
    moduleTitle: 'Graphical Vector Addition & Subtraction',
    entryType: 'rule',
    title: 'Resultant Magnitude Bounds Inequality',
    subtitle: 'Extreme limits of vector summation',
    latex: '|A - B| \\le |\\vec A + \\vec B| \\le A + B',
    plainTextEquation: '|A - B| <= |A + B| <= A + B',
    searchTerms: ['resultant bounds', 'maximum resultant', 'minimum resultant', 'vector inequality'],
    aliases: ['Triangle inequality for vectors', 'Resultant range'],
    variables: [
      { symbol: 'A + B', meaning: 'Maximum resultant magnitude (when θ = 0°)' },
      { symbol: '|A - B|', meaning: 'Minimum resultant magnitude (when θ = 180°)' }
    ],
    siUnit: 'Same as vectors A and B',
    dimensionalFormula: 'Same as vectors A and B',
    description: 'The magnitude of the resultant of two vectors of magnitudes A and B can never be greater than (A + B) and can never be less than |A - B|. Any value in between is achievable by choosing an appropriate angle θ.',
    whenToUse: 'Testing whether a given set of forces or displacements can yield a specified resultant or balance to zero.',
    validityConditions: 'A and B are nonnegative scalar magnitudes.',
    restrictions: 'If three vectors A, B, C can form a closed triangle (equilibrium), each vector magnitude must be ≤ sum of other two.',
    examInsight: 'Classic IISER question: "Which of the following sets of forces CANNOT yield zero resultant?" Check if largest force > sum of other two.',
    relatedFormulaIds: ['eq_resultant_mag', 'eq_diff_mag']
  },

  // ── MODULE 03: Resolution & Analytical Vector Addition ─────────────────────
  {
    id: 'eq_cartesian_rep',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Cartesian Vector Representation in 2D',
    subtitle: 'Decomposition into orthogonal basis components',
    latex: '\\vec A = A_x\\hat i + A_y\\hat j',
    plainTextEquation: 'A = Ax * i + Ay * j',
    searchTerms: ['cartesian representation', 'vector components', 'Ax i + Ay j', '2D resolution'],
    aliases: ['Component form', 'Rectangular vector form'],
    variables: [
      { symbol: '\\vec A', meaning: '2D vector' },
      { symbol: 'A_x', meaning: 'Signed scalar component along x-axis', unit: 'Same as A' },
      { symbol: 'A_y', meaning: 'Signed scalar component along y-axis', unit: 'Same as A' },
      { symbol: '\\hat i, \\hat j', meaning: 'Cartesian unit vectors' }
    ],
    siUnit: 'Same as vector A',
    dimensionalFormula: 'Same as vector A',
    description: 'Expresses any vector in a plane as the unique linear combination of two mutually orthogonal vector components Ax î and Ay ĵ along the Cartesian axes.',
    whenToUse: 'Standard working form for all analytical vector mechanics and calculus in a plane.',
    validityConditions: 'Requires mutually perpendicular (orthogonal) coordinate axes.',
    restrictions: 'Ax and Ay are SCALARS with algebraic signs (+ or -). Ax î is a vector component.',
    examInsight: 'Never confuse scalar component Ax with vector component Ax î. Ax is a real number; Ax î is a directed vector.',
    relatedFormulaIds: ['eq_cartesian_unit_vectors', 'eq_res_x', 'eq_res_y']
  },
  {
    id: 'eq_res_x',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Resolution Along the Horizontal (x) Axis',
    subtitle: 'Orthogonal projection on the x-axis',
    latex: 'A_x = A\\cos\\theta',
    plainTextEquation: 'Ax = A * cos(theta)',
    searchTerms: ['Ax = A cos theta', 'horizontal component', 'x projection', 'resolution'],
    aliases: ['x-component', 'Horizontal projection'],
    variables: [
      { symbol: 'A_x', meaning: 'Signed horizontal component' },
      { symbol: 'A', meaning: 'Magnitude of vector A (A ≥ 0)' },
      { symbol: '\\theta', meaning: 'Angle made by vector A with positive x-axis' }
    ],
    siUnit: 'Same as vector A',
    dimensionalFormula: 'Same as vector A',
    description: 'Calculates the horizontal Cartesian component by projecting vector A onto the x-axis. The sign of Ax is automatically determined by cosθ for the respective quadrant.',
    whenToUse: 'Resolving velocity, force, or displacement along the horizontal axis.',
    validityConditions: 'θ is measured counter-clockwise from positive x-axis.',
    restrictions: 'If angle α is given relative to the vertical (y-axis), then Ax = A sinα!',
    examInsight: 'Always verify which axis the given angle θ touches: the adjacent side takes cosθ, the opposite side takes sinθ.',
    relatedFormulaIds: ['eq_res_y', 'eq_cartesian_rep', 'eq_mag_from_comp']
  },
  {
    id: 'eq_res_y',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Resolution Along the Vertical (y) Axis',
    subtitle: 'Orthogonal projection on the y-axis',
    latex: 'A_y = A\\sin\\theta',
    plainTextEquation: 'Ay = A * sin(theta)',
    searchTerms: ['Ay = A sin theta', 'vertical component', 'y projection'],
    aliases: ['y-component', 'Vertical projection'],
    variables: [
      { symbol: 'A_y', meaning: 'Signed vertical component' },
      { symbol: 'A', meaning: 'Magnitude of vector A' },
      { symbol: '\\theta', meaning: 'Angle with positive x-axis' }
    ],
    siUnit: 'Same as vector A',
    dimensionalFormula: 'Same as vector A',
    description: 'Calculates the vertical Cartesian component by projecting vector A onto the y-axis. Automatically preserves quadrant signs.',
    whenToUse: 'Resolving upward/downward velocity, normal forces, or vertical displacements.',
    validityConditions: 'θ is measured relative to positive x-axis.',
    restrictions: 'Do not take absolute values when signed components are required for vector addition.',
    examInsight: 'In projectile motion, vertical component uy = u sinθ changes continuously under gravity, while horizontal component ux = u cosθ remains constant.',
    relatedFormulaIds: ['eq_res_x', 'eq_cartesian_rep', 'eq_mag_from_comp']
  },
  {
    id: 'eq_mag_from_comp',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Vector Magnitude from Cartesian Components',
    subtitle: 'Pythagorean reconstruction of magnitude',
    latex: 'A = |\\vec A| = \\sqrt{A_x^2 + A_y^2}',
    plainTextEquation: 'A = sqrt(Ax^2 + Ay^2)',
    searchTerms: ['magnitude from components', 'sqrt(Ax^2 + Ay^2)', 'pythagorean magnitude'],
    aliases: ['Reconstructed magnitude', 'Vector length from components'],
    variables: [
      { symbol: 'A', meaning: 'Vector magnitude (always ≥ 0)' },
      { symbol: 'A_x, A_y', meaning: 'Cartesian components' }
    ],
    siUnit: 'Same as components',
    dimensionalFormula: 'Same as components',
    description: 'Reconstructs the nonnegative length (magnitude) of a 2D vector from its orthogonal Cartesian components using the Pythagorean theorem.',
    whenToUse: 'When components are known and overall magnitude of force, velocity, or displacement is required.',
    validityConditions: 'Valid for orthogonal Cartesian axes.',
    restrictions: 'Magnitude A is strictly nonnegative (A ≥ 0). Even if Ax and Ay are negative, A is positive.',
    examInsight: 'Useful check: A is always ≥ |Ax| and A ≥ |Ay|. If your calculated magnitude is smaller than either component, an algebraic error occurred.',
    relatedFormulaIds: ['eq_cartesian_rep', 'eq_atan2_dir', 'eq_unit_vector_comp']
  },
  {
    id: 'eq_atan2_dir',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Vector Direction Angle from Components (atan2)',
    subtitle: 'Quadrant-safe orientation angle',
    latex: '\\theta = \\operatorname{atan2}(A_y, A_x) = \\begin{cases} \\arctan(A_y/A_x) & A_x > 0 \\\\ \\arctan(A_y/A_x) + \\pi & A_x < 0, A_y \\ge 0 \\\\ \\arctan(A_y/A_x) - \\pi & A_x < 0, A_y < 0 \\\\ +\\pi/2 & A_x = 0, A_y > 0 \\\\ -\\pi/2 & A_x = 0, A_y < 0 \\end{cases}',
    plainTextEquation: 'theta = atan2(Ay, Ax)',
    searchTerms: ['atan2', 'direction from components', 'quadrant angle', 'tan^-1(y/x)'],
    aliases: ['Quadrant-safe angle', 'Four-quadrant inverse tangent'],
    variables: [
      { symbol: '\\theta', meaning: 'Direction angle measured counter-clockwise from +x axis' },
      { symbol: 'A_x, A_y', meaning: 'Signed Cartesian components' }
    ],
    siUnit: 'rad or degrees',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'Computes the unique direction angle θ in the full circle (-π to +π or 0 to 2π) by inspecting the individual signs of both Ax and Ay. Prevents the disastrous 180° ambiguity of standard arctan(Ay/Ax).',
    whenToUse: 'Whenever finding the orientation angle of any vector whose x-component may be negative.',
    validityConditions: 'Undefined only for the zero vector (Ax = Ay = 0).',
    restrictions: 'Standard arctan gives identical results for (-1, -1) and (+1, +1); atan2 correctly separates them into 3rd and 1st quadrants.',
    examInsight: 'Never trust a blind arctan(y/x) button on a calculator for vectors in the 2nd or 3rd quadrants.',
    relatedFormulaIds: ['eq_mag_from_comp', 'eq_cartesian_rep']
  },
  {
    id: 'eq_unit_vector_comp',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Unit Vector in Component Form',
    subtitle: 'Normalized directional vector from components',
    latex: '\\hat A = \\frac{A_x\\hat i + A_y\\hat j}{\\sqrt{A_x^2 + A_y^2}} = \\cos\\theta\\,\\hat i + \\sin\\theta\\,\\hat j',
    plainTextEquation: 'unit_vector_A = (Ax*i + Ay*j) / sqrt(Ax^2 + Ay^2)',
    searchTerms: ['unit vector components', 'cos theta i + sin theta j', 'normalized components'],
    aliases: ['Unit vector expansion', 'Direction cosines in 2D'],
    variables: [
      { symbol: '\\hat A', meaning: 'Dimensionless unit vector' },
      { symbol: '\\cos\\theta, \\sin\\theta', meaning: 'Direction cosines in 2D' }
    ],
    siUnit: 'Dimensionless',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'Decomposes a unit vector into direction cosines along the x and y axes: cosθ î + sinθ ĵ. It has magnitude √(cos²θ + sin²θ) = 1.',
    whenToUse: 'Finding a vector of specified magnitude M in the direction of vector A: B⃗ = M Â.',
    validityConditions: 'A ≠ 0⃗ (Ax² + Ay² > 0).',
    restrictions: 'Undefined for the zero vector.',
    examInsight: 'To find a force of 50 N acting along vector A = 3î + 4ĵ: Â = (3î + 4ĵ)/5 = 0.6î + 0.8ĵ; F⃗ = 50(0.6î + 0.8ĵ) = 30î + 40ĵ N.',
    relatedFormulaIds: ['eq_unit_vector', 'eq_mag_from_comp']
  },
  {
    id: 'eq_analytical_add',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Analytical Vector Addition (Component Method)',
    subtitle: 'Algebraic sum of Cartesian components',
    latex: '\\vec R = \\vec A + \\vec B \\implies R_x = A_x + B_x, \\quad R_y = A_y + B_y',
    plainTextEquation: 'R = A + B => Rx = Ax + Bx, Ry = Ay + By',
    searchTerms: ['analytical addition', 'Rx = Ax + Bx', 'component addition', 'vector sum'],
    aliases: ['Component-wise addition', 'Analytical resultant'],
    variables: [
      { symbol: 'R_x, R_y', meaning: 'Components of resultant vector' },
      { symbol: 'A_x, B_x', meaning: 'x-components of individual vectors' },
      { symbol: 'A_y, B_y', meaning: 'y-components of individual vectors' }
    ],
    siUnit: 'Same as vectors A and B',
    dimensionalFormula: 'Same as vectors A and B',
    description: 'The definitive method for adding vectors mathematically: resolve each vector into its Cartesian components, add the x-components algebraically to find Rx, add the y-components algebraically to find Ry, then find R = √(Rx² + Ry²).',
    whenToUse: 'Adding any two or more vectors with arbitrary directions.',
    validityConditions: 'All components must be measured in the same coordinate frame.',
    restrictions: 'Do NOT mix components: never add Ax to By.',
    examInsight: 'Component addition converts vector geometry into simple high-school arithmetic. It eliminates all messy oblique-triangle trigonometry.',
    relatedFormulaIds: ['eq_analytical_sub', 'eq_multi_vector_add', 'eq_mag_from_comp']
  },
  {
    id: 'eq_analytical_sub',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Analytical Vector Subtraction',
    subtitle: 'Difference of Cartesian components',
    latex: '\\vec D = \\vec A - \\vec B \\implies D_x = A_x - B_x, \\quad D_y = A_y - B_y',
    plainTextEquation: 'D = A - B => Dx = Ax - Bx, Dy = Ay - By',
    searchTerms: ['analytical subtraction', 'Dx = Ax - Bx', 'component subtraction', 'vector difference'],
    aliases: ['Component-wise subtraction', 'Relative vector components'],
    variables: [
      { symbol: 'D_x, D_y', meaning: 'Components of difference vector' }
    ],
    siUnit: 'Same as vectors A and B',
    dimensionalFormula: 'Same as vectors A and B',
    description: 'Subtracting vector B from vector A is accomplished by taking the algebraic difference of their corresponding Cartesian components: Dx = Ax - Bx and Dy = Ay - By.',
    whenToUse: 'Relative motion problems: v_AB = v_A - v_B; velocity change Δv = v_final - v_initial.',
    validityConditions: 'Same coordinate basis.',
    restrictions: 'Order matters: A - B is the negative of B - A.',
    examInsight: 'In rain-man problems, velocity of rain relative to man is v_rm = v_rain - v_man = (v_rx - v_mx)î + (v_ry - v_my)ĵ.',
    relatedFormulaIds: ['eq_analytical_add', 'eq_graph_subtraction']
  },
  {
    id: 'eq_multi_vector_add',
    chapterId: 'phy_plane_motion',
    moduleId: 3,
    moduleTitle: 'Resolution & Analytical Vector Addition',
    entryType: 'formula',
    title: 'Multiple Vector Addition & Equilibrium Condition',
    subtitle: 'Summation across n vectors in a plane',
    latex: 'R_x = \\sum_{i=1}^n A_{ix}, \\quad R_y = \\sum_{i=1}^n A_{iy}, \\quad \\vec R = \\vec 0 \\iff \\sum A_{ix} = 0 \\text{ and } \\sum A_{iy} = 0',
    plainTextEquation: 'Rx = sum(Aix), Ry = sum(Aiy), R = 0 <=> sum(Aix) = 0 and sum(Aiy) = 0',
    searchTerms: ['multiple vectors', 'equilibrium', 'sum Aix = 0', 'sum Aiy = 0', 'coplanar vectors'],
    aliases: ['Coplanar concurrent vector sum', 'Analytical equilibrium test'],
    variables: [
      { symbol: 'R_x, R_y', meaning: 'Net resultant components' },
      { symbol: 'A_{ix}, A_{iy}', meaning: 'Components of the i-th vector' }
    ],
    siUnit: 'Standard vector units',
    dimensionalFormula: 'Standard vector dimensions',
    description: 'To sum any arbitrary number of coplanar vectors, sum all horizontal components algebraically to obtain Rx, and all vertical components to obtain Ry. For complete equilibrium (zero resultant), both sums must vanish independently.',
    whenToUse: 'Equilibrium of concurrent forces or summing multiple displacements.',
    validityConditions: 'Valid for any finite number of vectors in a plane.',
    restrictions: 'Both Rx and Ry must independently equal zero. If Rx = 0 but Ry ≠ 0, the system is NOT in equilibrium.',
    examInsight: 'A single vector equation R⃗ = 0⃗ in a plane is strictly equivalent to TWO independent scalar equations: ∑ Ax = 0 and ∑ Ay = 0.',
    relatedFormulaIds: ['eq_analytical_add', 'eq_polygon_law']
  },

  // ── MODULE 04: Motion in a Plane (Vector Kinematics) ───────────────────────
  {
    id: 'eq_pos_vector_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 4,
    moduleTitle: 'Motion in a Plane (Vector Kinematics)',
    entryType: 'formula',
    title: 'Position Vector in Two Dimensions',
    subtitle: 'Location of a particle relative to coordinate origin',
    latex: '\\vec r(t) = x(t)\\hat i + y(t)\\hat j, \\quad |\\vec r| = \\sqrt{x^2 + y^2}',
    plainTextEquation: 'r(t) = x(t)*i + y(t)*j, |r| = sqrt(x^2 + y^2)',
    searchTerms: ['position vector', 'r(t)', 'x i + y j', '2D position', 'distance from origin'],
    aliases: ['Radius vector', '2D coordinate vector'],
    variables: [
      { symbol: '\\vec r(t)', meaning: 'Position vector at time t', unit: 'm' },
      { symbol: 'x(t), y(t)', meaning: 'Cartesian coordinate functions', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Specifies the instantaneous spatial coordinates (x, y) of a particle in a plane relative to an established coordinate origin. The magnitude |r| is the direct straight-line distance from the origin.',
    whenToUse: 'Tracking trajectory paths and defining kinematics states in 2D.',
    validityConditions: 'Established origin and fixed Cartesian coordinate axes.',
    restrictions: 'Position vector depends on the choice of origin, whereas displacement is independent of the origin.',
    examInsight: 'Shifting the origin changes r⃗, but does NOT change displacement Δr⃗, velocity v⃗, or acceleration a⃗.',
    relatedFormulaIds: ['eq_disp_vector_2d', 'eq_vel_vector_2d']
  },
  {
    id: 'eq_disp_vector_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 4,
    moduleTitle: 'Motion in a Plane (Vector Kinematics)',
    entryType: 'formula',
    title: 'Displacement Vector in a Plane',
    subtitle: 'Straight-line change in position vector',
    latex: '\\Delta\\vec r = \\vec r_2 - \\vec r_1 = (x_2 - x_1)\\hat i + (y_2 - y_1)\\hat j = \\Delta x\\hat i + \\Delta y\\hat j',
    plainTextEquation: 'Delta_r = r2 - r1 = (x2 - x1)*i + (y2 - y1)*j',
    searchTerms: ['displacement vector', 'delta r', 'r2 - r1', 'net translation in plane'],
    aliases: ['Net 2D displacement', 'Translation vector'],
    variables: [
      { symbol: '\\Delta\\vec r', meaning: 'Displacement vector', unit: 'm' },
      { symbol: '\\vec r_1, \\vec r_2', meaning: 'Initial and final position vectors', unit: 'm' },
      { symbol: '\\Delta x, \\Delta y', meaning: 'Component displacements', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The net directed vector change in position from r₁ to r₂. Its magnitude |Δr⃗| = √((Δx)² + (Δy)²) is the straight-line chord distance, which is strictly ≤ total path length traveled.',
    whenToUse: 'Calculating net movement over a time interval Δt.',
    validityConditions: 'Independent of the chosen origin.',
    restrictions: 'Does not convey total path length traveled along a curved trajectory.',
    examInsight: 'Displacement magnitude |Δr⃗| = straight line. Distance D = arc length. D ≥ |Δr⃗|; equality holds only for straight line motion without turnaround.',
    relatedFormulaIds: ['eq_pos_vector_2d', 'eq_avg_vel_2d']
  },
  {
    id: 'eq_avg_vel_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 4,
    moduleTitle: 'Motion in a Plane (Vector Kinematics)',
    entryType: 'formula',
    title: 'Average Velocity Vector in a Plane',
    subtitle: 'Displacement vector divided by elapsed time',
    latex: '\\vec v_{\\text{avg}} = \\frac{\\Delta\\vec r}{\\Delta t} = \\frac{\\Delta x}{\\Delta t}\\hat i + \\frac{\\Delta y}{\\Delta t}\\hat j = v_{\\text{avg},x}\\hat i + v_{\\text{avg},y}\\hat j',
    plainTextEquation: 'v_avg = Delta_r / Delta_t = (Delta_x / Delta_t)*i + (Delta_y / Delta_t)*j',
    searchTerms: ['average velocity 2d', 'v_avg vector', 'delta r / delta t', 'mean velocity'],
    aliases: ['2D mean velocity', 'Secant velocity vector'],
    variables: [
      { symbol: '\\vec v_{\\text{avg}}', meaning: 'Average velocity vector', unit: 'm/s' },
      { symbol: '\\Delta\\vec r', meaning: 'Displacement vector', unit: 'm' },
      { symbol: '\\Delta t', meaning: 'Elapsed time interval', unit: 's' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'The net displacement vector divided by elapsed time. Points in the exact same spatial direction as the displacement vector Δr⃗.',
    whenToUse: 'Calculating overall transit rate over an extended finite time span.',
    validityConditions: 'Valid for any interval Δt > 0.',
    restrictions: 'Does not reflect velocity fluctuations or trajectory curvature between endpoints.',
    examInsight: 'If a particle completes a closed loop and returns to start (r₂ = r₁), its average velocity vector is identically zero: v⃗_avg = 0⃗.',
    relatedFormulaIds: ['eq_disp_vector_2d', 'eq_vel_vector_2d']
  },
  {
    id: 'eq_vel_vector_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 4,
    moduleTitle: 'Motion in a Plane (Vector Kinematics)',
    entryType: 'formula',
    title: 'Instantaneous Velocity Vector & Tangent Direction',
    subtitle: 'First derivative of position vector with respect to time',
    latex: '\\vec v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta\\vec r}{\\Delta t} = \\frac{d\\vec r}{dt} = \\frac{dx}{dt}\\hat i + \\frac{dy}{dt}\\hat j = v_x\\hat i + v_y\\hat j',
    plainTextEquation: 'v = dr/dt = (dx/dt)*i + (dy/dt)*j = vx*i + vy*j',
    searchTerms: ['instantaneous velocity', 'dr/dt', 'tangent velocity', 'vx i + vy j', 'calculus velocity'],
    aliases: ['Velocity vector', 'Tangential velocity in plane'],
    variables: [
      { symbol: '\\vec v', meaning: 'Instantaneous velocity vector', unit: 'm/s' },
      { symbol: 'v_x = dx/dt', meaning: 'Horizontal velocity component', unit: 'm/s' },
      { symbol: 'v_y = dy/dt', meaning: 'Vertical velocity component', unit: 'm/s' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'The instantaneous time rate of change of position. At every point on a smooth trajectory where v ≠ 0, the velocity vector is strictly tangent to the path in the direction of motion.',
    whenToUse: 'Finding velocity components and direction when position r(t) is given as a function of time.',
    validityConditions: 'Requires r(t) to be differentiable at time t.',
    restrictions: 'Direction is undefined if particle is momentarily stationary (v = 0).',
    examInsight: 'The slope of the trajectory curve in the xy plane is dy/dx = (dy/dt)/(dx/dt) = vy/vx. This confirms v⃗ is tangent to the path.',
    relatedFormulaIds: ['eq_speed_inst_2d', 'eq_accel_vector_2d']
  },
  {
    id: 'eq_speed_inst_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 4,
    moduleTitle: 'Motion in a Plane (Vector Kinematics)',
    entryType: 'formula',
    title: 'Instantaneous Speed in a Plane',
    subtitle: 'Magnitude of instantaneous velocity vector',
    latex: 'v = |\\vec v| = \\sqrt{v_x^2 + v_y^2} = \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}',
    plainTextEquation: 'v = |v| = sqrt(vx^2 + vy^2)',
    searchTerms: ['speed', 'magnitude of velocity', 'sqrt(vx^2 + vy^2)', 'scalar speed in 2d'],
    aliases: ['Scalar speed', 'Speedometer reading in 2D'],
    variables: [
      { symbol: 'v', meaning: 'Instantaneous speed (scalar, v ≥ 0)', unit: 'm/s' },
      { symbol: 'v_x, v_y', meaning: 'Velocity components', unit: 'm/s' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'The scalar magnitude of the instantaneous velocity vector. Always nonnegative (v ≥ 0). Equals the time derivative of arc length: v = ds/dt.',
    whenToUse: 'Determining kinetic energy K = ½mv² or scalar rate of traversing a path.',
    validityConditions: 'Always valid.',
    restrictions: 'Speed can remain constant even when velocity is changing continuously (as in uniform circular motion).',
    examInsight: 'If speed v is constant, acceleration must be perpendicular to velocity (v⃗ · a⃗ = 0). Any parallel component of acceleration changes the speed!',
    relatedFormulaIds: ['eq_vel_vector_2d', 'eq_accel_vector_2d']
  },
  {
    id: 'eq_accel_vector_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 4,
    moduleTitle: 'Motion in a Plane (Vector Kinematics)',
    entryType: 'formula',
    title: 'Instantaneous Acceleration Vector in a Plane',
    subtitle: 'First derivative of velocity and second derivative of position',
    latex: '\\vec a = \\frac{d\\vec v}{dt} = \\frac{d^2\\vec r}{dt^2} = \\frac{dv_x}{dt}\\hat i + \\frac{dv_y}{dt}\\hat j = a_x\\hat i + a_y\\hat j, \\quad a = \\sqrt{a_x^2 + a_y^2}',
    plainTextEquation: 'a = dv/dt = d^2r/dt^2 = ax*i + ay*j, a = sqrt(ax^2 + ay^2)',
    searchTerms: ['acceleration vector 2d', 'dv/dt', 'd2r/dt2', 'ax i + ay j', '2D acceleration'],
    aliases: ['Acceleration vector', 'Second derivative of position'],
    variables: [
      { symbol: '\\vec a', meaning: 'Instantaneous acceleration vector', unit: 'm/s²' },
      { symbol: 'a_x = d^2x/dt^2', meaning: 'Horizontal acceleration component', unit: 'm/s²' },
      { symbol: 'a_y = d^2y/dt^2', meaning: 'Vertical acceleration component', unit: 'm/s²' }
    ],
    siUnit: 'm s⁻² (meter per second squared)',
    dimensionalFormula: '[M^0 L^1 T^{-2}]',
    description: 'The time rate of change of the velocity vector. In 2D plane motion, acceleration can change both the magnitude (speed) and the direction of velocity. Points towards the concave side of the path.',
    whenToUse: 'When velocity or position functions of time are given and net acceleration is requested.',
    validityConditions: 'Requires v(t) to be differentiable.',
    restrictions: 'Acceleration is NOT necessarily in the direction of velocity or tangent to the trajectory.',
    examInsight: 'Acceleration can be decomposed into: tangential acceleration at = dv/dt (changes speed) and normal centripetal acceleration an = v²/ρ (changes direction).',
    relatedFormulaIds: ['eq_vel_vector_2d', 'eq_speed_inst_2d']
  },
  {
    id: 'eq_int_vel_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 4,
    moduleTitle: 'Motion in a Plane (Vector Kinematics)',
    entryType: 'formula',
    title: 'Velocity from Acceleration Vector Integral',
    subtitle: 'Definite integral of acceleration vector over time',
    latex: '\\vec v(t) = \\vec v(t_0) + \\int_{t_0}^t \\vec a(\\tau)\\,d\\tau = \\left[v_{0x} + \\int_{t_0}^t a_x(\\tau)\\,d\\tau\\right]\\hat i + \\left[v_{0y} + \\int_{t_0}^t a_y(\\tau)\\,d\\tau\\right]\\hat j',
    plainTextEquation: 'v(t) = v0 + Integral(a(tau), t0, t)',
    searchTerms: ['integral a dt', 'velocity from acceleration integral', 'calculus 2d kinematics'],
    aliases: ['Vector integral of acceleration', '∫ a dt in 2D'],
    variables: [
      { symbol: '\\vec v(t)', meaning: 'Velocity at time t', unit: 'm/s' },
      { symbol: '\\vec v(t_0)', meaning: 'Initial velocity vector at time t₀', unit: 'm/s' },
      { symbol: '\\vec a(\\tau)', meaning: 'Acceleration vector as a function of time', unit: 'm/s²' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Integrates time-dependent acceleration vector to obtain velocity. Each Cartesian component is integrated completely independently with its respective initial velocity constant.',
    whenToUse: 'When acceleration is a variable function of time: a⃗(t) = (3t)î + (2t²)ĵ.',
    validityConditions: 'Acceleration must be integrable over [t₀, t].',
    restrictions: 'Always remember to add the initial velocity vector v⃗₀! Integrating a⃗(t) gives only the CHANGE in velocity Δv⃗.',
    examInsight: 'If a⃗ is constant, this collapses to standard v⃗ = u⃗ + a⃗ t.',
    relatedFormulaIds: ['eq_accel_vector_2d', 'eq_int_pos_2d', 'eq_suvat_vel_2d']
  },
  {
    id: 'eq_int_pos_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 4,
    moduleTitle: 'Motion in a Plane (Vector Kinematics)',
    entryType: 'formula',
    title: 'Position from Velocity Vector Integral',
    subtitle: 'Definite integral of velocity vector over time',
    latex: '\\vec r(t) = \\vec r(t_0) + \\int_{t_0}^t \\vec v(\\tau)\\,d\\tau = \\left[x_0 + \\int_{t_0}^t v_x(\\tau)\\,d\\tau\\right]\\hat i + \\left[y_0 + \\int_{t_0}^t v_y(\\tau)\\,d\\tau\\right]\\hat j',
    plainTextEquation: 'r(t) = r0 + Integral(v(tau), t0, t)',
    searchTerms: ['integral v dt', 'position from velocity integral', 'trajectory integration'],
    aliases: ['Vector integral of velocity', '∫ v dt in 2D'],
    variables: [
      { symbol: '\\vec r(t)', meaning: 'Position vector at time t', unit: 'm' },
      { symbol: '\\vec r(t_0)', meaning: 'Initial position vector (x₀ î + y₀ ĵ)', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Integrates the velocity vector with respect to time to determine position coordinates in the plane. Component-wise integration yields x(t) and y(t) directly.',
    whenToUse: 'When velocity is given as a time function and trajectory equation y(x) or position is required.',
    validityConditions: 'Integrable velocity components.',
    restrictions: 'Yields net displacement; to find path length, one must integrate speed: D = ∫ |v(t)| dt.',
    examInsight: 'To eliminate time and find the trajectory equation y(x), solve x(t) for t and substitute into y(t).',
    relatedFormulaIds: ['eq_pos_vector_2d', 'eq_int_vel_2d', 'eq_suvat_pos_2d']
  },

  // ── MODULE 05: Constant Acceleration in Two Dimensions ─────────────────────
  {
    id: 'eq_suvat_vel_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 5,
    moduleTitle: 'Constant Acceleration in Two Dimensions',
    entryType: 'formula',
    title: 'Vector Velocity Equation for Constant Acceleration',
    subtitle: '1st 2D kinematic equation in vector form',
    latex: '\\vec v = \\vec u + \\vec a t \\iff v_x = u_x + a_x t, \\quad v_y = u_y + a_y t',
    plainTextEquation: 'v = u + a * t <=> vx = ux + ax*t, vy = uy + ay*t',
    searchTerms: ['v = u + at 2d', 'vector velocity equation', '2d constant acceleration velocity'],
    aliases: ['1st vector kinematic equation', 'v⃗(t) in 2D'],
    variables: [
      { symbol: '\\vec v', meaning: 'Final velocity vector at time t', unit: 'm/s' },
      { symbol: '\\vec u', meaning: 'Initial velocity vector at t = 0', unit: 'm/s' },
      { symbol: '\\vec a', meaning: 'Constant uniform acceleration vector', unit: 'm/s²' },
      { symbol: 't', meaning: 'Time elapsed', unit: 's' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Relates final velocity vector to initial velocity, constant acceleration vector, and elapsed time. Decouples completely into two independent 1D scalar equations sharing time t.',
    whenToUse: 'When acceleration vector is strictly constant and velocity at time t is needed.',
    validityConditions: 'Acceleration vector a⃗ must be strictly constant in both magnitude and direction.',
    restrictions: 'CANNOT be used in uniform circular motion because the acceleration vector rotates continuously!',
    examInsight: 'To find when velocity becomes perpendicular to initial velocity, set v⃗ · u⃗ = 0: (u⃗ + a⃗ t) · u⃗ = 0 ⇒ t = -u² / (a⃗ · u⃗).',
    relatedFormulaIds: ['eq_suvat_pos_2d', 'eq_suvat_comp_x']
  },
  {
    id: 'eq_suvat_pos_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 5,
    moduleTitle: 'Constant Acceleration in Two Dimensions',
    entryType: 'formula',
    title: 'Vector Position Equation for Constant Acceleration',
    subtitle: '2nd 2D kinematic equation in vector form',
    latex: '\\vec r(t) = \\vec r_0 + \\vec u t + \\frac{1}{2}\\vec a t^2 \\iff \\begin{cases} x(t) = x_0 + u_x t + \\frac{1}{2}a_x t^2 \\\\ y(t) = y_0 + u_y t + \\frac{1}{2}a_y t^2 \\end{cases}',
    plainTextEquation: 'r(t) = r0 + u*t + 0.5*a*t^2',
    searchTerms: ['r = r0 + ut + 1/2at^2 2d', 'vector position equation', '2d displacement equation'],
    aliases: ['2nd vector kinematic equation', 'General 2D trajectory equation'],
    variables: [
      { symbol: '\\vec r(t)', meaning: 'Position vector at time t', unit: 'm' },
      { symbol: '\\vec r_0', meaning: 'Initial position vector (x₀, y₀)', unit: 'm' },
      { symbol: '\\vec u', meaning: 'Initial velocity vector', unit: 'm/s' },
      { symbol: '\\vec a', meaning: 'Constant acceleration vector', unit: 'm/s²' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The general vector position-time equation for 2D motion with constant acceleration. Represents a parabolic trajectory in the plane unless u⃗ and a⃗ are collinear (which produces a straight line).',
    whenToUse: 'Calculating particle position or displacement in a plane under uniform acceleration (e.g. projectile, uniform electric field).',
    validityConditions: 'Strictly constant acceleration vector a⃗.',
    restrictions: 'If acceleration varies with time or position, calculus integration must be used instead.',
    examInsight: 'Trajectory is a straight line if and only if initial velocity u⃗ is parallel or anti-parallel to a⃗ (or u⃗ = 0⃗). Otherwise, it is ALWAYS a parabola.',
    relatedFormulaIds: ['eq_suvat_vel_2d', 'eq_suvat_comp_y', 'eq_proj_pos_vec']
  },
  {
    id: 'eq_suvat_avg_vel_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 5,
    moduleTitle: 'Constant Acceleration in Two Dimensions',
    entryType: 'formula',
    title: 'Average Velocity under 2D Constant Acceleration',
    subtitle: 'Endpoint vector mean rule',
    latex: '\\vec v_{\\text{avg}} = \\frac{\\vec u + \\vec v}{2}, \\quad \\Delta\\vec r = \\left(\\frac{\\vec u + \\vec v}{2}\\right)t',
    plainTextEquation: 'v_avg = (u + v) / 2, Delta_r = ((u + v) / 2) * t',
    searchTerms: ['average velocity vector', '(u + v) / 2 2d', 'endpoint mean vector'],
    aliases: ['Vector average velocity formula', 'Displacement without acceleration in 2D'],
    variables: [
      { symbol: '\\vec v_{\\text{avg}}', meaning: 'Average velocity vector', unit: 'm/s' },
      { symbol: '\\Delta\\vec r', meaning: 'Displacement vector', unit: 'm' }
    ],
    siUnit: 'm s⁻¹ and m',
    dimensionalFormula: 'Standard kinematic dimensions',
    description: 'For any motion with constant acceleration vector a⃗, the average velocity vector over interval t is strictly equal to the arithmetic average of initial and final velocity vectors.',
    whenToUse: 'Quickly calculating displacement when acceleration is unknown but velocities are given.',
    validityConditions: 'Constant acceleration vector a⃗ = const.',
    restrictions: 'Fails completely if acceleration changes magnitude or direction.',
    examInsight: 'Also represents the instantaneous velocity vector at the temporal midpoint (t/2) of the motion!',
    relatedFormulaIds: ['eq_suvat_vel_2d', 'eq_suvat_pos_2d']
  },
  {
    id: 'eq_suvat_comp_x',
    chapterId: 'phy_plane_motion',
    moduleId: 5,
    moduleTitle: 'Constant Acceleration in Two Dimensions',
    entryType: 'formula',
    title: 'Horizontal Component Kinematic Equations',
    subtitle: 'Independent 1D motion along x-axis',
    latex: 'v_x = u_x + a_x t, \\quad x = x_0 + u_x t + \\frac{1}{2}a_x t^2, \\quad v_x^2 = u_x^2 + 2a_x(x - x_0)',
    plainTextEquation: 'vx = ux + ax*t, x = x0 + ux*t + 0.5*ax*t^2, vx^2 = ux^2 + 2*ax*(x - x0)',
    searchTerms: ['horizontal kinematics', 'x component equations', 'vx^2 = ux^2 + 2ax delta_x'],
    aliases: ['x-axis SUVAT equations'],
    variables: [
      { symbol: 'v_x, u_x', meaning: 'Final and initial horizontal velocity components', unit: 'm/s' },
      { symbol: 'a_x', meaning: 'Horizontal acceleration component', unit: 'm/s²' },
      { symbol: 'x - x_0', meaning: 'Horizontal displacement', unit: 'm' }
    ],
    siUnit: 'Standard SI kinematic units',
    dimensionalFormula: 'Various',
    description: 'The standard 1D kinematic relationships applied specifically along the x-coordinate axis. Completely unaffected by vertical acceleration ay.',
    whenToUse: 'Solving for horizontal distance, horizontal speed, or time.',
    validityConditions: 'ax must be constant.',
    restrictions: 'Time-independent squared relation vx² = ux² + 2ax Δx does not determine the algebraic sign of vx.',
    examInsight: 'In projectile motion, ax = 0, so vx = ux = const, and x = x₀ + ux t.',
    relatedFormulaIds: ['eq_suvat_comp_y', 'eq_suvat_vel_2d']
  },
  {
    id: 'eq_suvat_comp_y',
    chapterId: 'phy_plane_motion',
    moduleId: 5,
    moduleTitle: 'Constant Acceleration in Two Dimensions',
    entryType: 'formula',
    title: 'Vertical Component Kinematic Equations',
    subtitle: 'Independent 1D motion along y-axis',
    latex: 'v_y = u_y + a_y t, \\quad y = y_0 + u_y t + \\frac{1}{2}a_y t^2, \\quad v_y^2 = u_y^2 + 2a_y(y - y_0)',
    plainTextEquation: 'vy = uy + ay*t, y = y0 + uy*t + 0.5*ay*t^2, vy^2 = uy^2 + 2*ay*(y - y0)',
    searchTerms: ['vertical kinematics', 'y component equations', 'vy^2 = uy^2 + 2ay delta_y'],
    aliases: ['y-axis SUVAT equations'],
    variables: [
      { symbol: 'v_y, u_y', meaning: 'Final and initial vertical velocity components', unit: 'm/s' },
      { symbol: 'a_y', meaning: 'Vertical acceleration component', unit: 'm/s²' },
      { symbol: 'y - y_0', meaning: 'Vertical displacement', unit: 'm' }
    ],
    siUnit: 'Standard SI kinematic units',
    dimensionalFormula: 'Various',
    description: 'The standard 1D kinematic relationships applied along the vertical y-coordinate axis. Governs vertical ascent, descent, and apex states.',
    whenToUse: 'Calculating vertical height, vertical impact velocity, and time to ground.',
    validityConditions: 'ay must be constant.',
    restrictions: 'Ensure consistent sign convention: if upward is positive, gravity gives ay = -g.',
    examInsight: 'At the apex of a projectile, set vy = 0 in vy² = uy² - 2g(y - y₀) to immediately obtain H = uy²/(2g).',
    relatedFormulaIds: ['eq_suvat_comp_x', 'eq_proj_max_height']
  },
  {
    id: 'eq_suvat_speed_dir',
    chapterId: 'phy_plane_motion',
    moduleId: 5,
    moduleTitle: 'Constant Acceleration in Two Dimensions',
    entryType: 'formula',
    title: 'Instantaneous Speed and Direction in 2D Kinematics',
    subtitle: 'Combining orthogonal velocity components at time t',
    latex: 'v(t) = \\sqrt{v_x(t)^2 + v_y(t)^2}, \\quad \\theta_v(t) = \\operatorname{atan2}(v_y(t), v_x(t))',
    plainTextEquation: 'v = sqrt(vx^2 + vy^2), theta_v = atan2(vy, vx)',
    searchTerms: ['speed at time t', 'velocity direction angle', 'resultant speed 2d kinematics'],
    aliases: ['Instantaneous velocity magnitude and heading'],
    variables: [
      { symbol: 'v(t)', meaning: 'Speed at time t', unit: 'm/s' },
      { symbol: '\\theta_v(t)', meaning: 'Direction of motion relative to +x axis' }
    ],
    siUnit: 'm s⁻¹ and rad',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Combines the independent horizontal and vertical velocity components at any instant t into the overall scalar speed and spatial heading angle.',
    whenToUse: 'Determining impact speed with ground, angle of strike, or minimum speed during flight.',
    validityConditions: 'Always valid.',
    restrictions: 'Direction angle θv is undefined if v = 0.',
    examInsight: 'Minimum speed in projectile motion occurs at the apex where vy = 0, so v_min = vx = u cosθ.',
    relatedFormulaIds: ['eq_suvat_comp_x', 'eq_suvat_comp_y', 'eq_proj_speed_any_t']
  },
  {
    id: 'eq_independence_principle',
    chapterId: 'phy_plane_motion',
    moduleId: 5,
    moduleTitle: 'Constant Acceleration in Two Dimensions',
    entryType: 'rule',
    title: 'Principle of Independence of Perpendicular Motions',
    subtitle: 'Galilean decoupling of orthogonal coordinates',
    latex: 'x(t) \\perp y(t) \\implies t_x = t_y = t',
    plainTextEquation: 'x motion is independent of y motion; shared parameter is t',
    searchTerms: ['independence of motions', 'decoupling', 'galileo principle 2d', 'shared time'],
    aliases: ['Orthogonal coordinate independence'],
    variables: [
      { symbol: 't', meaning: 'Universal elapsed clock time connecting x and y motions' }
    ],
    siUnit: 's (second)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    description: 'A 2D motion can be treated as two completely independent 1D motions along the perpendicular x and y axes. The only parameter that couples the two motions is the shared elapsed time t.',
    whenToUse: 'Foundational framework for solving all 2D kinematics, projectiles, and charged particles in uniform fields.',
    validityConditions: 'Valid in classical mechanics with orthogonal axes.',
    restrictions: 'Fails if a coupling force exists that depends on both coordinates simultaneously (e.g. magnetic Lorentz force q v⃗ × B⃗ or air drag depending on total speed |v|).',
    examInsight: 'If air resistance is introduced, vx and vy are no longer independent because drag force depends on total speed √(vx² + vy²).',
    relatedFormulaIds: ['eq_suvat_comp_x', 'eq_suvat_comp_y']
  },
  {
    id: 'eq_special_cases_2d',
    chapterId: 'phy_plane_motion',
    moduleId: 5,
    moduleTitle: 'Constant Acceleration in Two Dimensions',
    entryType: 'rule',
    title: 'Special Trajectory Shapes under 2D Acceleration',
    subtitle: 'Straight line vs parabolic paths',
    latex: '\\vec u \\parallel \\vec a \\implies \\text{Straight Line}; \\quad \\vec u \\not\\parallel \\vec a \\implies \\text{Parabola}',
    plainTextEquation: 'u parallel a => straight line; u not parallel a => parabola',
    searchTerms: ['trajectory shape', 'straight line vs parabola', 'cross product u x a'],
    aliases: ['Classification of 2D trajectories'],
    variables: [
      { symbol: '\\vec u', meaning: 'Initial velocity vector' },
      { symbol: '\\vec a', meaning: 'Constant acceleration vector' }
    ],
    siUnit: 'Dimensionless criterion',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'Under constant acceleration a⃗, if the initial velocity u⃗ is zero or points directly along a⃗ (or directly opposite to a⃗), the trajectory is a straight line. If u⃗ makes any angle other than 0° or 180° with a⃗, the path is strictly a parabola.',
    whenToUse: 'Predicting trajectory geometry in gravity or uniform electric fields.',
    validityConditions: 'Acceleration vector a⃗ must be constant.',
    restrictions: 'If a⃗ rotates (as in circular motion), the trajectory is circular, NOT parabolic.',
    examInsight: 'A charged particle enters a uniform electric field: if it enters parallel to E⃗, path is straight line; if it enters at an angle, path is a parabola.',
    relatedFormulaIds: ['eq_suvat_pos_2d', 'eq_proj_trajectory']
  },

  // ── MODULE 06: Projectile Motion ───────────────────────────────────────────
  {
    id: 'eq_proj_assumptions',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'rule',
    title: 'Ideal Projectile Motion Assumptions',
    subtitle: 'Standard physical model conditions',
    latex: 'a_x = 0, \\quad a_y = -g = -9.8\\text{ m/s}^2 \\quad (\\vec a = -g\\hat j)',
    plainTextEquation: 'ax = 0, ay = -g = -9.8 m/s^2',
    searchTerms: ['projectile assumptions', 'ax = 0', 'ay = -g', 'ideal projectile'],
    aliases: ['Standard projectile model', 'Negligible air resistance model'],
    variables: [
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' },
      { symbol: 'a_x', meaning: 'Horizontal acceleration (0)' },
      { symbol: 'a_y', meaning: 'Vertical acceleration (-g)' }
    ],
    siUnit: 'm s⁻²',
    dimensionalFormula: '[M^0 L^1 T^{-2}]',
    description: 'The standard projectile model assumes: 1) constant gravitational acceleration directed downward (-g ĵ); 2) air resistance is negligible; 3) Earth is flat over the trajectory range; 4) Earth rotation is neglected.',
    whenToUse: 'All standard physics projectile calculations.',
    validityConditions: 'Speeds much smaller than terminal velocity, altitudes much smaller than Earth radius.',
    restrictions: 'Invalid for high-speed artillery where aerodynamic drag, spin (Magnus effect), and Coriolis forces are significant.',
    examInsight: 'Because ax = 0, the horizontal momentum of the projectile is conserved throughout flight in the absence of air drag.',
    relatedFormulaIds: ['eq_proj_init_comps', 'eq_proj_trajectory']
  },
  {
    id: 'eq_proj_init_comps',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Initial Velocity Components of a Projectile',
    subtitle: 'Launch speed u at elevation angle θ',
    latex: 'u_x = u\\cos\\theta, \\quad u_y = u\\sin\\theta',
    plainTextEquation: 'ux = u * cos(theta), uy = u * sin(theta)',
    searchTerms: ['ux = u cos theta', 'uy = u sin theta', 'initial velocity components', 'launch angle'],
    aliases: ['Launch velocity components', 'Resolved initial speed'],
    variables: [
      { symbol: 'u', meaning: 'Initial launch speed (magnitude, u ≥ 0)', unit: 'm/s' },
      { symbol: '\\theta', meaning: 'Launch angle above horizontal plane (0° ≤ θ ≤ 90°)' },
      { symbol: 'u_x', meaning: 'Initial horizontal velocity component', unit: 'm/s' },
      { symbol: 'u_y', meaning: 'Initial vertical velocity component', unit: 'm/s' }
    ],
    siUnit: 'm s⁻¹',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Resolves the launch speed u into its horizontal component ux (which remains invariant throughout flight) and vertical component uy (which governs apex height and flight time).',
    whenToUse: 'First step in solving every projectile motion problem.',
    validityConditions: 'θ is measured relative to the horizontal ground.',
    restrictions: 'If angle is given with respect to the vertical, cos and sin are swapped!',
    examInsight: 'Always write down ux = u cosθ and uy = u sinθ before writing any other formula. It prevents trigonometric confusion later.',
    relatedFormulaIds: ['eq_proj_vel_comps', 'eq_proj_pos_vec']
  },
  {
    id: 'eq_proj_vel_comps',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Velocity Components at Any Instant t',
    subtitle: 'Constant horizontal and decelerating vertical components',
    latex: 'v_x(t) = u\\cos\\theta, \\quad v_y(t) = u\\sin\\theta - gt',
    plainTextEquation: 'vx(t) = u*cos(theta), vy(t) = u*sin(theta) - g*t',
    searchTerms: ['vx = u cos theta', 'vy = u sin theta - gt', 'velocity at time t projectile'],
    aliases: ['Instantaneous projectile velocity components'],
    variables: [
      { symbol: 'v_x(t)', meaning: 'Horizontal velocity (constant)', unit: 'm/s' },
      { symbol: 'v_y(t)', meaning: 'Vertical velocity at clock time t', unit: 'm/s' }
    ],
    siUnit: 'm s⁻¹',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Describes the velocity state of the projectile at any time t: horizontal velocity remains strictly invariant, while vertical velocity decreases linearly with time at rate g.',
    whenToUse: 'Calculating velocity, direction, or speed at a given time.',
    validityConditions: 'Valid while projectile is in air (0 ≤ t ≤ T).',
    restrictions: 'vy becomes negative during the descent phase after passing the apex.',
    examInsight: 'Change in velocity after time t is purely vertical: Δv⃗ = v⃗(t) - u⃗ = -(gt) ĵ. The magnitude of velocity change is simply gt!',
    relatedFormulaIds: ['eq_proj_pos_comps', 'eq_proj_speed_any_t']
  },
  {
    id: 'eq_proj_pos_comps',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Coordinates (x, y) at Any Instant t',
    subtitle: 'Linear horizontal and quadratic vertical positions',
    latex: 'x(t) = x_0 + u\\cos\\theta\\cdot t, \\quad y(t) = y_0 + u\\sin\\theta\\cdot t - \\frac{1}{2}gt^2',
    plainTextEquation: 'x(t) = x0 + u*cos(theta)*t, y(t) = y0 + u*sin(theta)*t - 0.5*g*t^2',
    searchTerms: ['x(t) projectile', 'y(t) projectile', 'parametric trajectory', 'coordinates at time t'],
    aliases: ['Parametric equations of projectile motion'],
    variables: [
      { symbol: 'x(t), y(t)', meaning: 'Coordinates of projectile at time t', unit: 'm' },
      { symbol: 'x_0, y_0', meaning: 'Launch coordinates (usually 0, 0)', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The fundamental parametric position equations of projectile motion. Gives the exact spatial location (x, y) of the projectile at any elapsed time t.',
    whenToUse: 'Finding position, clearance over a wall, or coordinate coordinates at specific times.',
    validityConditions: 'Valid while in flight.',
    restrictions: 'Ground collision terminates the motion; equations do not apply after landing.',
    examInsight: 'To clear a barrier of height h at distance d, check if y(t_d) > h, where t_d = d / (u cosθ).',
    relatedFormulaIds: ['eq_proj_pos_vec', 'eq_proj_trajectory']
  },
  {
    id: 'eq_proj_pos_vec',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Full Vector Trajectory Formulation',
    subtitle: 'Compact vector position and velocity representations',
    latex: '\\vec r(t) = [u\\cos\\theta\\,t]\\hat i + \\left[u\\sin\\theta\\,t - \\frac{1}{2}gt^2\\right]\\hat j, \\quad \\vec v(t) = [u\\cos\\theta]\\hat i + [u\\sin\\theta - gt]\\hat j',
    plainTextEquation: 'r(t) = (u*cos(theta)*t)*i + (u*sin(theta)*t - 0.5*g*t^2)*j',
    searchTerms: ['vector projectile', 'r(t) vector', 'v(t) vector projectile'],
    aliases: ['Vector equation of projectile motion'],
    variables: [
      { symbol: '\\vec r(t)', meaning: 'Position vector in plane' },
      { symbol: '\\vec v(t)', meaning: 'Velocity vector in plane' }
    ],
    siUnit: 'm and m/s',
    dimensionalFormula: 'Standard kinematics',
    description: 'The elegant vector form of projectile motion starting from origin: r⃗(t) = u⃗ t + ½ g⃗ t², where g⃗ = -g ĵ.',
    whenToUse: 'Advanced vector kinematics or dot product applications (e.g. finding when v⃗ ⊥ u⃗).',
    validityConditions: 'Constant gravitational field.',
    restrictions: 'Assumes launch from origin r⃗₀ = 0⃗.',
    examInsight: 'Notice r⃗(t) = (u⃗ t) + (½ g⃗ t²). Geometrically, this means the projectile position is obtained by moving along the unaccelerated straight line u⃗ t and then dropping vertically by ½ gt²!',
    relatedFormulaIds: ['eq_proj_pos_comps', 'eq_proj_trajectory']
  },
  {
    id: 'eq_proj_speed_any_t',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Instantaneous Speed & Direction at Any Time t',
    subtitle: 'Resultant speed and trajectory tangent angle',
    latex: 'v(t) = \\sqrt{u^2\\cos^2\\theta + (u\\sin\\theta - gt)^2} = \\sqrt{u^2 - 2gy(t)}, \\quad \\tan\\phi(t) = \\frac{u\\sin\\theta - gt}{u\\cos\\theta}',
    plainTextEquation: 'v(t) = sqrt(u^2*cos^2(theta) + (u*sin(theta) - g*t)^2), tan(phi) = vy / vx',
    searchTerms: ['speed at time t projectile', 'tan phi', 'direction of motion projectile'],
    aliases: ['Instantaneous projectile speed', 'Angle of motion at time t'],
    variables: [
      { symbol: 'v(t)', meaning: 'Instantaneous speed at time t', unit: 'm/s' },
      { symbol: '\\phi(t)', meaning: 'Instantaneous angle with horizontal (+ up, - down)' }
    ],
    siUnit: 'm s⁻¹ and rad',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Calculates the speed and tilt angle of the projectile at any clock time t. Notice the energy-conservation identity v(t) = √(u² - 2gy), showing speed depends solely on vertical altitude y!',
    whenToUse: 'Finding speed at a given altitude or angle of trajectory at time t.',
    validityConditions: 'In-flight regime (0 ≤ t ≤ T).',
    restrictions: 'At the apex, vy = 0, giving minimum speed v_min = u cosθ.',
    examInsight: 'Speed at any height y is v = √(u² - 2gy), completely independent of launch angle θ! Only the direction depends on θ.',
    relatedFormulaIds: ['eq_proj_vel_comps', 'eq_proj_apex_vel']
  },
  {
    id: 'eq_proj_trajectory',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Equation of the Projectile Trajectory (Parabola)',
    subtitle: 'Eliminating time t between x and y coordinates',
    latex: 'y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)',
    plainTextEquation: 'y = x*tan(theta) - (g*x^2) / (2*u^2*cos^2(theta)) = x*tan(theta)*(1 - x/R)',
    searchTerms: ['equation of trajectory', 'trajectory parabola', 'y = x tan theta', '1 - x/R'],
    aliases: ['Trajectory equation', 'Parabolic path formula'],
    variables: [
      { symbol: 'y', meaning: 'Vertical coordinate', unit: 'm' },
      { symbol: 'x', meaning: 'Horizontal coordinate', unit: 'm' },
      { symbol: 'R', meaning: 'Horizontal range on level ground', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The direct geometric relation between y and x obtained by eliminating t = x/(u cosθ). It proves that the path is an inverted parabola (y = ax - bx²). The factored form y = x tanθ (1 - x/R) is one of the most powerful problem-solving shortcuts in physics.',
    whenToUse: 'When given coordinates (x, y) without time, or finding launch angle to hit a target.',
    validityConditions: 'Launch from origin (0, 0) with nonzero horizontal velocity (u cosθ ≠ 0).',
    restrictions: 'Cannot be used for pure vertical projection (θ = 90° where cosθ = 0).',
    examInsight: 'Factored form y = x tanθ (1 - x/R) lets you solve problems where a projectile passes through coordinates (x, y) with range R in 15 seconds without quadratic expansions!',
    relatedFormulaIds: ['eq_proj_pos_comps', 'eq_proj_range_level']
  },
  {
    id: 'eq_proj_apex_time',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Time to Reach Maximum Height (Apex Time)',
    subtitle: 'Ascent duration until vertical velocity vanishes',
    latex: 't_H = \\frac{u\\sin\\theta}{g} = \\frac{u_y}{g}',
    plainTextEquation: 't_H = (u * sin(theta)) / g = uy / g',
    searchTerms: ['time to maximum height', 't_H', 'ascent time projectile', 'u sin theta / g'],
    aliases: ['Ascent time', 'Time to apex'],
    variables: [
      { symbol: 't_H', meaning: 'Time to reach maximum height', unit: 's' },
      { symbol: 'u_y = u\\sin\\theta', meaning: 'Initial vertical velocity component', unit: 'm/s' }
    ],
    siUnit: 's (second)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    description: 'The time required for the projectile to ascend to its highest point (apex), derived by setting vertical velocity vy = u sinθ - gt = 0.',
    whenToUse: 'Calculating duration of ascent or half-flight time on level ground.',
    validityConditions: 'Launch with upward component (uy > 0) in uniform gravity.',
    restrictions: 'Only measures time to highest point; does not equal total flight time if landing height differs from launch height.',
    examInsight: 'Depends strictly on the vertical velocity component uy. Two projectiles launched with different speeds but the same uy take the EXACT same time to reach their apexes!',
    relatedFormulaIds: ['eq_proj_max_height', 'eq_proj_flight_time_level']
  },
  {
    id: 'eq_proj_max_height',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Maximum Height Attained (H)',
    subtitle: 'Peak vertical elevation above launch level',
    latex: 'H = \\frac{u^2\\sin^2\\theta}{2g} = \\frac{u_y^2}{2g}',
    plainTextEquation: 'H = (u^2 * sin^2(theta)) / (2 * g) = uy^2 / (2 * g)',
    searchTerms: ['maximum height projectile', 'H = u^2 sin^2 theta / 2g', 'peak elevation'],
    aliases: ['Apex height', 'Maximum altitude'],
    variables: [
      { symbol: 'H', meaning: 'Maximum vertical rise above launch elevation', unit: 'm' },
      { symbol: 'u_y = u\\sin\\theta', meaning: 'Vertical velocity component', unit: 'm/s' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The maximum vertical height H attained above the launch position. Derived by setting vy = 0 in vy² = uy² - 2gH.',
    whenToUse: 'Determining barrier clearance, apex altitude, or maximum vertical reach.',
    validityConditions: 'Uniform gravity g; negligible air drag.',
    restrictions: 'Gives rise ABOVE LAUNCH POINT. If launched from a cliff of height h, total altitude above ground is h + H.',
    examInsight: 'H is maximized at θ = 90° (pure vertical throw), where H_max = u²/(2g). At θ = 45°, H = u²/(4g) = R_max / 4.',
    relatedFormulaIds: ['eq_proj_apex_time', 'eq_proj_range_level', 'eq_proj_range_height_ratio']
  },
  {
    id: 'eq_proj_flight_time_level',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Time of Flight on Level Ground (T)',
    subtitle: 'Total duration until return to launch elevation',
    latex: 'T = 2 t_H = \\frac{2u\\sin\\theta}{g} = \\frac{2u_y}{g}',
    plainTextEquation: 'T = (2 * u * sin(theta)) / g = 2 * uy / g',
    searchTerms: ['time of flight', 'T = 2u sin theta / g', 'total flight time level ground'],
    aliases: ['Total flight duration', 'Air time on flat ground'],
    variables: [
      { symbol: 'T', meaning: 'Total time of flight', unit: 's' }
    ],
    siUnit: 's (second)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    description: 'The total duration spent in the air before landing back at the exact same horizontal elevation from which it was launched (Δy = 0). By vertical symmetry in vacuum, time of ascent equals time of descent: T = 2 t_H.',
    whenToUse: 'Flat-ground flight time calculations.',
    validityConditions: 'Landing elevation must equal launch elevation (y_final = y_initial = 0).',
    restrictions: 'DO NOT USE if launched from a cliff, roof, or inclined plane!',
    examInsight: 'If two balls are launched at different angles but reach the same maximum height H, they must have the same uy, and therefore have the EXACT SAME flight time T!',
    relatedFormulaIds: ['eq_proj_apex_time', 'eq_proj_range_level']
  },
  {
    id: 'eq_proj_range_level',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Horizontal Range on Level Ground (R)',
    subtitle: 'Horizontal span between launch and landing on same level',
    latex: 'R = u_x \\cdot T = (u\\cos\\theta)\\left(\\frac{2u\\sin\\theta}{g}\\right) = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2u_x u_y}{g}',
    plainTextEquation: 'R = (u^2 * sin(2*theta)) / g = (2 * ux * uy) / g',
    searchTerms: ['horizontal range', 'R = u^2 sin 2theta / g', 'range level ground', '2 ux uy / g'],
    aliases: ['Level ground range', 'Ballistic range'],
    variables: [
      { symbol: 'R', meaning: 'Horizontal range on level ground', unit: 'm' },
      { symbol: 'u_x, u_y', meaning: 'Initial velocity components', unit: 'm/s' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The horizontal distance traversed before returning to the original launch elevation. Can be formulated using components: R = 2 ux uy / g.',
    whenToUse: 'Level ground range calculations.',
    validityConditions: 'Launch and landing at identical vertical height.',
    restrictions: 'Fails for elevated targets or projection from cliffs.',
    examInsight: 'Component form R = 2 ux uy / g is exceptionally fast when velocity is given in vector form: u⃗ = 30î + 40ĵ ⇒ R = 2(30)(40)/10 = 240 m.',
    relatedFormulaIds: ['eq_proj_max_range', 'eq_proj_comp_angles', 'eq_proj_range_height_ratio']
  },
  {
    id: 'eq_proj_max_range',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Maximum Horizontal Range Condition (θ = 45°)',
    subtitle: 'Optimal launch angle on level ground',
    latex: 'R_{\\max} = \\frac{u^2}{g} \\quad \\text{at } \\theta = 45^\\circ',
    plainTextEquation: 'R_max = u^2 / g at theta = 45 degrees',
    searchTerms: ['maximum range', '45 degrees', 'R_max = u^2 / g', 'optimal launch angle'],
    aliases: ['Peak horizontal range', 'Optimal 45-degree rule'],
    variables: [
      { symbol: 'R_{\\max}', meaning: 'Maximum achievable range for given launch speed u', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Because sin(2θ) has a maximum value of 1 when 2θ = 90°, the maximum horizontal range on level ground occurs at launch angle θ = 45°, yielding R_max = u²/g.',
    whenToUse: 'Finding maximum throwing distance or required launch speed for a given target range.',
    validityConditions: 'Level ground only (launch and impact at same altitude) with fixed u and g.',
    restrictions: 'Does NOT hold if target is elevated or depressed: for launch from a height h, optimal angle is θ_opt = arcsin(1 / √(2 + 2gh/u²)) < 45°!',
    examInsight: 'IAT conceptual trap: if throwing from a cliff to ground below, the optimal angle is strictly LESS than 45°.',
    relatedFormulaIds: ['eq_proj_range_level', 'eq_proj_range_height_ratio']
  },
  {
    id: 'eq_proj_comp_angles',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'rule',
    title: 'Complementary Launch Angles Rule (θ and 90° - θ)',
    subtitle: 'Equal range with differing trajectories',
    latex: 'R(\\theta) = R(90^\\circ - \\theta), \\quad T_1 T_2 = \\frac{2R}{g}, \\quad \\frac{H_1}{H_2} = \\tan^2\\theta',
    plainTextEquation: 'R(theta) = R(90 - theta), T1*T2 = 2R/g, H1/H2 = tan^2(theta)',
    searchTerms: ['complementary angles', 'theta and 90-theta', 'same range', 'T1 T2 = 2R/g'],
    aliases: ['Dual launch angle theorem', 'Complementary range identity'],
    variables: [
      { symbol: 'T_1, T_2', meaning: 'Flight times at angles θ and (90° - θ)', unit: 's' },
      { symbol: 'H_1, H_2', meaning: 'Maximum heights at angles θ and (90° - θ)', unit: 'm' }
    ],
    siUnit: 'Dimensionless relations',
    dimensionalFormula: 'Various',
    description: 'For a given launch speed u on flat ground, two complementary launch angles θ and (90° - θ) yield the exact same horizontal range R. The steeper angle achieves a greater maximum height and longer flight time.',
    whenToUse: 'Problems stating "two angles produce the same range R".',
    validityConditions: 'Identical launch speed u on level ground.',
    restrictions: 'Heights H₁ and H₂ are NOT equal; H₁ + H₂ = u²/(2g).',
    examInsight: 'Memorize these high-frequency relations: T₁·T₂ = 2R/g and H₁·H₂ = R²/16.',
    relatedFormulaIds: ['eq_proj_range_level', 'eq_proj_range_height_ratio']
  },
  {
    id: 'eq_proj_horiz_projection',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Horizontal Projection from a Height h',
    subtitle: 'Zero initial vertical velocity (uy = 0)',
    latex: 'T = \\sqrt{\\frac{2h}{g}}, \\quad R = u\\sqrt{\\frac{2h}{g}}, \\quad v_{\\text{impact}} = \\sqrt{u^2 + 2gh}',
    plainTextEquation: 'T = sqrt(2h/g), R = u*sqrt(2h/g), v_impact = sqrt(u^2 + 2gh)',
    searchTerms: ['horizontal projection', 'thrown horizontally from cliff', 'T = sqrt(2h/g)', 'v_impact = sqrt(u^2 + 2gh)'],
    aliases: ['Cliff horizontal throw', 'Zero elevation angle projection'],
    variables: [
      { symbol: 'h', meaning: 'Height of launch above ground', unit: 'm' },
      { symbol: 'u', meaning: 'Horizontal launch speed', unit: 'm/s' },
      { symbol: 'v_{\\text{impact}}', meaning: 'Speed when striking the ground', unit: 'm/s' }
    ],
    siUnit: 'Standard SI units',
    dimensionalFormula: 'Various',
    description: 'Special case where a projectile is launched horizontally (θ = 0°) from a height h. Vertical motion is identical to free fall from rest (uy = 0), while horizontal motion proceeds at constant speed u.',
    whenToUse: 'Bombs dropped from horizontal flying aircraft, balls rolled off a table edge, or stones thrown horizontally from a cliff.',
    validityConditions: 'uy = 0; ground is h meters vertically below.',
    restrictions: 'Impact angle with horizontal is given by tanφ = vy/vx = √(2gh)/u.',
    examInsight: 'Flight time T = √(2h/g) is completely independent of horizontal speed u! A bullet fired horizontally at 500 m/s hits the ground in the exact same time as a bullet dropped from the same height.',
    relatedFormulaIds: ['eq_proj_arbitrary_height', 'eq_proj_speed_any_t']
  },
  {
    id: 'eq_proj_arbitrary_height',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'formula',
    title: 'Projection from an Arbitrary Height (General Quadratic)',
    subtitle: 'Launch from elevation y₀ with landing at y = 0',
    latex: '0 = y_0 + u\\sin\\theta\\cdot t - \\frac{1}{2}gt^2 \\implies t = \\frac{u\\sin\\theta + \\sqrt{u^2\\sin^2\\theta + 2gy_0}}{g}',
    plainTextEquation: '0 = y0 + u*sin(theta)*t - 0.5*g*t^2',
    searchTerms: ['projection from height', 'cliff projectile', 'arbitrary height', 'quadratic flight time'],
    aliases: ['Elevated launch formula', 'General vertical quadratic'],
    variables: [
      { symbol: 'y_0', meaning: 'Launch height above ground (y₀ > 0)', unit: 'm' },
      { symbol: 't', meaning: 'Physical positive flight time until ground impact', unit: 's' }
    ],
    siUnit: 's (second)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    description: 'The general quadratic equation required when a projectile is launched at an angle θ from an elevated cliff or tower of height y₀. One must solve the quadratic and select the positive real root for time.',
    whenToUse: 'Any problem where the landing surface is at a different vertical elevation than the launch point.',
    validityConditions: 'Constant gravity g.',
    restrictions: 'Never substitute the level-ground shortcut 2u sinθ / g into an elevated launch problem.',
    examInsight: 'Once flight time t is found from the quadratic, horizontal range is simply R = (u cosθ) · t.',
    relatedFormulaIds: ['eq_proj_horiz_projection', 'eq_proj_flight_time_level']
  },
  {
    id: 'eq_proj_range_height_ratio',
    chapterId: 'phy_plane_motion',
    moduleId: 6,
    moduleTitle: 'Projectile Motion',
    entryType: 'rule',
    title: 'Range-to-Height Ratio Relationship (R = 4H cotθ)',
    subtitle: 'Direct connection between range and maximum rise',
    latex: 'R = 4H\\cot\\theta \\iff \\frac{R}{H} = \\frac{4}{\\tan\\theta}',
    plainTextEquation: 'R = 4 * H * cot(theta) <=> R / H = 4 / tan(theta)',
    searchTerms: ['R = 4H cot theta', 'range to height ratio', 'R / H', '4H / R = tan theta'],
    aliases: ['Range-height proportionality', 'High-speed projectile shortcut'],
    variables: [
      { symbol: 'R', meaning: 'Horizontal range on level ground', unit: 'm' },
      { symbol: 'H', meaning: 'Maximum height', unit: 'm' }
    ],
    siUnit: 'Dimensionless ratio',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'Derived by dividing R = (u² 2 sinθ cosθ)/g by H = (u² sin²θ)/(2g): R/H = 4 cosθ/sinθ = 4 cotθ. This powerful invariant connects range and maximum height without needing launch speed u or gravity g!',
    whenToUse: 'When a problem relates range R directly to maximum height H (e.g. "R = 2H" or "R = H").',
    validityConditions: 'Valid on level ground for 0° < θ < 90°.',
    restrictions: 'Fails for non-level terrain.',
    examInsight: 'If R = H, then tanθ = 4 ⇒ θ = arctan(4) ≈ 75.96°. If θ = 45°, R = 4H.',
    relatedFormulaIds: ['eq_proj_max_height', 'eq_proj_range_level']
  },

  // ── MODULE 07: Uniform Circular Motion ─────────────────────────────────────
  {
    id: 'eq_angular_disp',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Angular Displacement (Δθ)',
    subtitle: 'Angle swept by position vector in radians',
    latex: '\\Delta\\theta = \\theta_2 - \\theta_1 = \\frac{s}{r}',
    plainTextEquation: 'Delta_theta = theta2 - theta1 = s / r',
    searchTerms: ['angular displacement', 'delta theta', 's / r', 'radians'],
    aliases: ['Swept angle', 'Circular angular change'],
    variables: [
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement', unit: 'rad (radian)' },
      { symbol: 's', meaning: 'Arc length traversed along circumference', unit: 'm' },
      { symbol: 'r', meaning: 'Radius of circular trajectory', unit: 'm' }
    ],
    siUnit: 'rad (radian, dimensionless named SI unit)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'The angle swept by the position radius vector relative to the center of rotation. In SI, it is measured in radians: 1 revolution = 2π radians = 360°.',
    whenToUse: 'Tracking rotation angle or converting between arc length and angle.',
    validityConditions: 'Valid for all circular paths.',
    restrictions: 'For continuous rotation, use unwrapped angle (e.g. 5 revolutions = 10π rad) to represent total rotation.',
    examInsight: 'Angular displacement is dimensionless ([M⁰ L⁰ T⁰]). It has a unit (radian), but no physical dimensions.',
    relatedFormulaIds: ['eq_angular_speed', 'eq_arc_length']
  },
  {
    id: 'eq_angular_speed',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Angular Velocity and Angular Speed (ω, Ω)',
    subtitle: 'Time rate of change of angular position',
    latex: '\\omega = \\frac{d\\theta}{dt}, \\quad \\Omega = |\\omega| = \\frac{2\\pi}{T} = 2\\pi f',
    plainTextEquation: 'omega = d(theta)/dt, Omega = 2*pi/T = 2*pi*f',
    searchTerms: ['angular velocity', 'angular speed', 'omega', '2pi/T', '2pi f'],
    aliases: ['Rotational speed', 'Angular frequency'],
    variables: [
      { symbol: '\\omega', meaning: 'Signed angular velocity about perpendicular axis', unit: 'rad/s' },
      { symbol: '\\Omega', meaning: 'Nonnegative angular speed', unit: 'rad/s' },
      { symbol: 'T', meaning: 'Time period of one revolution', unit: 's' },
      { symbol: 'f', meaning: 'Rotational frequency', unit: 'Hz or s⁻¹' }
    ],
    siUnit: 'rad s⁻¹',
    dimensionalFormula: '[M^0 L^0 T^{-1}]',
    description: 'The rate at which the radius vector rotates. In Uniform Circular Motion (UCM), angular speed Ω is strictly constant and directly related to period T and frequency f.',
    whenToUse: 'Relating rotational rates to time periods and frequencies.',
    validityConditions: 'UCM requires constant angular speed (dω/dt = 0).',
    restrictions: 'Do not confuse angular speed (rad/s) with linear speed v (m/s).',
    examInsight: 'Angular speed of the second hand of a watch: T = 60 s ⇒ ω = 2π/60 = π/30 rad/s. Hour hand: T = 12 h = 43200 s ⇒ ω = 2π/43200 rad/s.',
    relatedFormulaIds: ['eq_angular_disp', 'eq_period_freq', 'eq_linear_tangential_speed']
  },
  {
    id: 'eq_period_freq',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Period and Frequency in Circular Motion',
    subtitle: 'Time per revolution and revolutions per second',
    latex: 'T = \\frac{1}{f} = \\frac{2\\pi}{\\Omega}, \\quad f = \\frac{1}{T} = \\frac{\\Omega}{2\\pi}',
    plainTextEquation: 'T = 1/f = 2*pi/Omega, f = 1/T = Omega / (2*pi)',
    searchTerms: ['period and frequency', 'T = 1/f', 'frequency', 'period of revolution'],
    aliases: ['Reciprocal period-frequency relation'],
    variables: [
      { symbol: 'T', meaning: 'Period (time to complete 1 revolution)', unit: 's' },
      { symbol: 'f', meaning: 'Frequency (number of revolutions per second)', unit: 'Hz (Hertz)' }
    ],
    siUnit: 's (period) and s⁻¹ / Hz (frequency)',
    dimensionalFormula: '[T^1] and [T^{-1}]',
    description: 'Defines the exact reciprocal relationship between the period T (duration of one complete 360° cycle) and frequency f (cycles per unit time).',
    whenToUse: 'Converting between RPM (revolutions per minute), frequency in Hz, and period.',
    validityConditions: 'Periodic uniform motion with T > 0.',
    restrictions: 'If speed is in rpm (revolutions per minute), divide by 60 to convert to Hz: f = rpm / 60.',
    examInsight: '1 rpm = 2π/60 rad/s = π/30 rad/s.',
    relatedFormulaIds: ['eq_angular_speed', 'eq_linear_tangential_speed']
  },
  {
    id: 'eq_linear_tangential_speed',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Linear Tangential Speed (v = rω)',
    subtitle: 'Relation between linear speed, radius, and angular speed',
    latex: 'v = r\\Omega = \\frac{2\\pi r}{T} = 2\\pi r f',
    plainTextEquation: 'v = r * Omega = (2*pi*r) / T = 2*pi*r*f',
    searchTerms: ['v = r omega', 'linear speed', 'tangential speed', '2pi r / T'],
    aliases: ['Tangential speed', 'Circumferential speed'],
    variables: [
      { symbol: 'v', meaning: 'Linear speed along circular perimeter', unit: 'm/s' },
      { symbol: 'r', meaning: 'Radius of circular orbit', unit: 'm' },
      { symbol: '\\Omega', meaning: 'Angular speed', unit: 'rad/s' }
    ],
    siUnit: 'm s⁻¹',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Connects the linear scalar speed v of the particle along the circumference to the circular radius r and the angular speed Ω.',
    whenToUse: 'Calculating linear velocity magnitude from rotational parameters.',
    validityConditions: 'Rigid rotation or circular trajectory of fixed radius r.',
    restrictions: 'All points on a rigid rotating disc share the same ω, but linear speed v increases proportionally with radius r (v ∝ r).',
    examInsight: 'On a spinning vinyl record or carousel: points near the rim move much faster linearly than points near the center, even though all points share the identical angular speed ω.',
    relatedFormulaIds: ['eq_angular_speed', 'eq_centripetal_accel_mag']
  },
  {
    id: 'eq_centripetal_accel_mag',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Centripetal Acceleration Magnitude (a_c)',
    subtitle: 'Inward radial acceleration maintaining circular path',
    latex: 'a_c = \\frac{v^2}{r} = r\\Omega^2 = v\\Omega = \\frac{4\\pi^2 r}{T^2} = 4\\pi^2 r f^2',
    plainTextEquation: 'a_c = v^2 / r = r * Omega^2 = (4*pi^2*r) / T^2',
    searchTerms: ['centripetal acceleration', 'a_c = v^2/r', 'r omega^2', 'radial acceleration magnitude'],
    aliases: ['Radial acceleration', 'Normal acceleration in circle'],
    variables: [
      { symbol: 'a_c', meaning: 'Centripetal acceleration magnitude', unit: 'm/s²' },
      { symbol: 'v', meaning: 'Linear speed', unit: 'm/s' },
      { symbol: 'r', meaning: 'Orbit radius', unit: 'm' }
    ],
    siUnit: 'm s⁻²',
    dimensionalFormula: '[M^0 L^1 T^{-2}]',
    description: 'The magnitude of the acceleration required to continuously bend the velocity vector into a circular trajectory of radius r. Always directed strictly towards the center of curvature.',
    whenToUse: 'Calculating centripetal acceleration, required centripetal force F_c = m v²/r, or banking angles.',
    validityConditions: 'Valid for circular motion of radius r > 0.',
    restrictions: 'Does not speed up or slow down the particle; it changes ONLY the direction of motion.',
    examInsight: 'If radius r is halved while keeping linear speed v constant: ac doubles (ac ∝ 1/r). But if r is halved keeping angular speed ω constant: ac is halved (ac ∝ r)! Always verify which quantity is held constant.',
    relatedFormulaIds: ['eq_linear_tangential_speed', 'eq_centripetal_accel_vec']
  },
  {
    id: 'eq_circ_pos_vec',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Circular Position Vector as a Function of Time',
    subtitle: 'Parametric polar-Cartesian representation',
    latex: '\\vec r(t) = r\\cos(\\omega t + \\theta_0)\\hat i + r\\sin(\\omega t + \\theta_0)\\hat j, \\quad |\\vec r(t)| = r',
    plainTextEquation: 'r(t) = r*cos(omega*t + theta0)*i + r*sin(omega*t + theta0)*j',
    searchTerms: ['circular position vector', 'r cos(omega t) i + r sin(omega t) j', 'parametric circle'],
    aliases: ['Cartesian vector form of circle'],
    variables: [
      { symbol: '\\vec r(t)', meaning: 'Position vector of particle' },
      { symbol: '\\omega', meaning: 'Constant signed angular velocity', unit: 'rad/s' },
      { symbol: 'r', meaning: 'Radius of circle', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The exact vector position of a particle executing uniform circular motion centered at the origin. Notice that x²(t) + y²(t) = r² cos²(ωt) + r² sin²(ωt) = r² for all t.',
    whenToUse: 'Differentiating to find velocity and acceleration vectors analytically.',
    validityConditions: 'Center of circle fixed at origin; constant angular speed.',
    restrictions: 'If center is at (xc, yc), add offset vector rc = xc î + yc ĵ.',
    examInsight: 'Taking the first time derivative d/dt yields tangential velocity; taking the second derivative d²/dt² immediately proves a⃗ = -ω² r⃗!',
    relatedFormulaIds: ['eq_tangential_vel_vec', 'eq_centripetal_accel_vec']
  },
  {
    id: 'eq_tangential_vel_vec',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Tangential Velocity Vector in Circular Motion',
    subtitle: 'First derivative of circular position vector',
    latex: '\\vec v(t) = \\frac{d\\vec r}{dt} = r\\omega\\left[-\\sin(\\omega t + \\theta_0)\\hat i + \\cos(\\omega t + \\theta_0)\\hat j\\right], \\quad \\vec v \\cdot \\vec r = 0',
    plainTextEquation: 'v(t) = r*omega*(-sin(omega*t)*i + cos(omega*t)*j), v . r = 0',
    searchTerms: ['tangential velocity vector', 'v . r = 0', 'perpendicular velocity circle'],
    aliases: ['Instantaneous circular velocity vector'],
    variables: [
      { symbol: '\\vec v(t)', meaning: 'Tangential velocity vector', unit: 'm/s' }
    ],
    siUnit: 'm s⁻¹',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'The velocity vector is strictly tangent to the circle at every point. Computing the dot product v⃗ · r⃗ gives -r²ω sinθ cosθ + r²ω cosθ sinθ = 0, mathematically proving v⃗ ⊥ r⃗.',
    whenToUse: 'Vector mechanics of circular motion and determining direction of motion at specific clock times.',
    validityConditions: 'UCM centered at origin.',
    restrictions: 'Direction rotates at angular rate ω; vector is NOT constant.',
    examInsight: 'If the string breaks, centripetal force vanishes and the particle flies off along the TANGENT with velocity v⃗(t), NOT radially outward.',
    relatedFormulaIds: ['eq_circ_pos_vec', 'eq_centripetal_accel_vec']
  },
  {
    id: 'eq_centripetal_accel_vec',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Centripetal Acceleration Vector Relation',
    subtitle: 'Vector pointing antiparallel to radius vector toward center',
    latex: '\\vec a_c(t) = \\frac{d\\vec v}{dt} = -\\omega^2\\vec r(t) = -\\omega^2[r\\cos(\\omega t)\\hat i + r\\sin(\\omega t)\\hat j]',
    plainTextEquation: 'a_c(t) = -omega^2 * r(t)',
    searchTerms: ['centripetal acceleration vector', 'a = -omega^2 r', 'inward acceleration vector'],
    aliases: ['Inward radial acceleration vector'],
    variables: [
      { symbol: '\\vec a_c(t)', meaning: 'Centripetal acceleration vector', unit: 'm/s²' },
      { symbol: '\\vec r(t)', meaning: 'Position radius vector from center', unit: 'm' }
    ],
    siUnit: 'm s⁻²',
    dimensionalFormula: '[M^0 L^1 T^{-2}]',
    description: 'The master vector relation a⃗c = -ω² r⃗. The minus sign proves that the acceleration vector points in the exact opposite direction to the radius vector r⃗—meaning it points directly inward towards the center.',
    whenToUse: 'Proving centripetal direction and evaluating acceleration at specific times.',
    validityConditions: 'Valid for uniform circular motion centered at origin.',
    restrictions: 'If center is not at origin, a⃗c = -ω² (r⃗ - r⃗_center).',
    examInsight: 'This simple equation a⃗ = -ω² r⃗ is also the defining differential equation of Simple Harmonic Motion (SHM) in each coordinate component: d²x/dt² = -ω²x!',
    relatedFormulaIds: ['eq_circ_pos_vec', 'eq_centripetal_accel_mag']
  },
  {
    id: 'eq_arc_length',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Arc Length (Distance Traveled along Circle)',
    subtitle: 'Total path length traversed on circular perimeter',
    latex: 'D = r|\\Delta\\theta| = v \\Delta t = r\\Omega\\,\\Delta t',
    plainTextEquation: 'Distance = r * |Delta_theta| = v * Delta_t',
    searchTerms: ['arc length', 'distance circular motion', 'r delta theta', 'circumferential distance'],
    aliases: ['Circular path length', 'Traversed arc distance'],
    variables: [
      { symbol: 'D', meaning: 'Total distance traveled along perimeter', unit: 'm' },
      { symbol: '\\Delta\\theta', meaning: 'Total unwrapped angular displacement', unit: 'rad' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The scalar total distance traversed by the particle along the circumference of the circle. Increases monotonically with time: D = v · t.',
    whenToUse: 'Computing total odometer distance traveled on a circular track.',
    validityConditions: 'Motion in fixed circle of radius r without direction reversals.',
    restrictions: 'Does not equal straight-line chord displacement!',
    examInsight: 'In half a revolution (Δθ = π): distance D = πr ≈ 3.14r. Displacement chord length is 2r. Distance > Displacement.',
    relatedFormulaIds: ['eq_chord_disp', 'eq_angular_disp']
  },
  {
    id: 'eq_chord_disp',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Displacement Magnitude across Angle Δθ (Chord Length)',
    subtitle: 'Straight-line separation between two points on a circle',
    latex: '|\\Delta\\vec r| = 2r\\left|\\sin\\left(\\frac{\\Delta\\theta}{2}\\right)\\right|',
    plainTextEquation: '|Delta_r| = 2 * r * |sin(Delta_theta / 2)|',
    searchTerms: ['chord displacement', 'displacement circular motion', '2r sin(theta/2)', 'chord length'],
    aliases: ['Circular chord length formula', 'Magnitude of displacement in circle'],
    variables: [
      { symbol: '|\\Delta\\vec r|', meaning: 'Straight-line displacement magnitude', unit: 'm' },
      { symbol: '\\Delta\\theta', meaning: 'Angular displacement between initial and final points' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Calculates the direct straight-line vector displacement magnitude between any two points separated by angle Δθ on a circle of radius r. Derived from isosceles triangle geometry.',
    whenToUse: 'Finding displacement magnitude after sweeping an angle of 60°, 90°, 120°, or 180°.',
    validityConditions: 'Points on a circular arc of radius r.',
    restrictions: 'Yields the straight line chord, NOT the curved arc distance.',
    examInsight: 'Key benchmark values: Δθ = 60° ⇒ |Δr⃗| = 2r sin(30°) = r; Δθ = 90° ⇒ |Δr⃗| = r√2; Δθ = 120° ⇒ |Δr⃗| = r√3; Δθ = 180° ⇒ |Δr⃗| = 2r (diameter).',
    relatedFormulaIds: ['eq_arc_length', 'eq_full_rev_metrics']
  },
  {
    id: 'eq_full_rev_metrics',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'rule',
    title: 'Complete Revolution Kinematic Metrics',
    subtitle: 'Displacement, distance, and velocities over one full cycle',
    latex: '\\Delta\\vec r_{\\text{rev}} = \\vec 0, \\quad D_{\\text{rev}} = 2\\pi r, \\quad \\vec v_{\\text{avg}} = \\vec 0, \\quad v_{\\text{speed,avg}} = \\frac{2\\pi r}{T} = v',
    plainTextEquation: 'Delta_r = 0, Distance = 2*pi*r, v_avg = 0, avg_speed = v',
    searchTerms: ['full revolution metrics', 'one complete revolution', 'displacement = 0 circle'],
    aliases: ['Complete cycle metrics'],
    variables: [
      { symbol: 'T', meaning: 'Period of revolution', unit: 's' }
    ],
    siUnit: 'm and m/s',
    dimensionalFormula: 'Standard kinematics',
    description: 'Summarizes the essential contrast in UCM after completing one full revolution (360° or 2π rad): because the particle returns to its start point, displacement is zero and average velocity vector is zero; but total distance is 2πr and average speed equals constant linear speed v.',
    whenToUse: 'Conceptual questions on average velocity vs speed in circular tracks.',
    validityConditions: 'One or any integer number of complete revolutions.',
    restrictions: 'Holds only for full integer revolutions (n = 1, 2, 3...).',
    examInsight: 'A runner completes a 400 m circular lap in 50 s. Distance = 400 m, displacement = 0 m. Average speed = 8 m/s, average velocity = 0 m/s.',
    relatedFormulaIds: ['eq_chord_disp', 'eq_arc_length']
  },
  {
    id: 'eq_vel_change_circ',
    chapterId: 'phy_plane_motion',
    moduleId: 7,
    moduleTitle: 'Uniform Circular Motion',
    entryType: 'formula',
    title: 'Magnitude of Velocity Change in Circular Motion',
    subtitle: 'Change in velocity vector across angle Δθ',
    latex: '|\\Delta\\vec v| = |\\vec v_2 - \\vec v_1| = 2v\\left|\\sin\\left(\\frac{\\Delta\\theta}{2}\\right)\\right|',
    plainTextEquation: '|Delta_v| = 2 * v * |sin(Delta_theta / 2)|',
    searchTerms: ['change in velocity circle', '|v2 - v1| circle', '2v sin(theta/2)', 'velocity difference'],
    aliases: ['Vector velocity change on circle'],
    variables: [
      { symbol: '|\\Delta\\vec v|', meaning: 'Magnitude of velocity change vector', unit: 'm/s' },
      { symbol: 'v', meaning: 'Constant linear speed', unit: 'm/s' },
      { symbol: '\\Delta\\theta', meaning: 'Angle swept by particle' }
    ],
    siUnit: 'm s⁻¹',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Although speed remains constant (|v₁| = |v₂| = v), the velocity vector changes direction by angle Δθ. The magnitude of this vector difference is given by 2v sin(Δθ/2).',
    whenToUse: 'Finding average acceleration a_avg = |Δv⃗| / Δt across a circular arc.',
    validityConditions: 'Uniform circular motion with constant speed v.',
    restrictions: 'Notice this is |v⃗₂ - v⃗₁|, NOT the scalar change in speed (which is zero!).',
    examInsight: 'In half a revolution (Δθ = 180°), velocity reverses from +v to -v: |Δv⃗| = 2v sin(90°) = 2v. The change in velocity is 2v, NOT zero!',
    relatedFormulaIds: ['eq_centripetal_accel_mag', 'eq_chord_disp']
  }
];
