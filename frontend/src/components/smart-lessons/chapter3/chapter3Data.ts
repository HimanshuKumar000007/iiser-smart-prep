export interface ConceptMeta {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  duration: string;
  summary: string;
  keyTopics: string[];
}

export interface FormulaItem {
  id: string;
  name: string;
  category: 'vector_algebra' | 'components' | '2d_kinematics' | 'projectile_motion' | 'circular_motion';
  latex: string;
  description: string;
  variables: { symbol: string; meaning: string; siUnit?: string }[];
  iiserTip: string;
  pitfall: string;
}

export interface PracticeQuestion {
  id: string;
  conceptId: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  explanation: string;
  difficulty: 'Foundation' | 'Moderate' | 'IISER Advanced';
  sourceTag: string;
}

export interface ConceptMapNode {
  id: string;
  label: string;
  conceptNumber: number;
  description: string;
  connections: string[];
  category: 'foundation' | 'algebra' | 'kinematics' | 'dynamics';
}

export const CHAPTER_META = {
  id: 'phy_motion_plane',
  title: 'Motion in a Plane',
  subtitle: '2D Kinematics, Vector Algebra, Projectile Motion & Uniform Circular Motion',
  subject: 'Physics',
  chapterNumber: 3,
  totalDuration: '3.5 Hours',
  syllabusRef: 'NCERT Class 11 Chapter 3 / IAT 2026 Syllabus',
  description:
    'Comprehensive master-level curriculum covering 2D vectors, resolution, relative velocity, parametric plane kinematics, projectile trajectory, and uniform circular dynamics.',
};

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 1,
    slug: 'scalars-and-vectors',
    title: 'Scalars and Vectors',
    shortTitle: 'Scalars & Vectors',
    duration: '20 min',
    summary:
      'Fundamental distinction between directionless scalar quantities and directed vector quantities, position vectors, displacement, and unit vector algebra.',
    keyTopics: ['Scalar vs Vector', 'Position & Displacement Vector', 'Unit Vector', 'Zero / Null Vector', 'Equal & Collinear Vectors'],
  },
  {
    id: 2,
    slug: 'multiplication-by-real-numbers',
    title: 'Multiplication of Vectors by Real Numbers',
    shortTitle: 'Scalar Mult.',
    duration: '15 min',
    summary:
      'Scaling vector magnitude and reversing direction via real factor λ, dimensional scaling (e.g. mass × acceleration = force).',
    keyTopics: ['Scalar Multiplier λ', 'Magnitude Scaling', 'Direction Reversal for λ < 0', 'Dimensional Vector Scaling'],
  },
  {
    id: 3,
    slug: 'graphical-addition-subtraction',
    title: 'Addition and Subtraction of Vectors — Graphical Method',
    shortTitle: 'Graphical Vectors',
    duration: '20 min',
    summary:
      'Head-to-tail triangle law, parallelogram law of vectors, polygon law for multiple vectors, and graphical subtraction as addition of negative vector.',
    keyTopics: ['Triangle Law of Addition', 'Parallelogram Law (Graphical)', 'Vector Subtraction A - B', 'Polygon Law'],
  },
  {
    id: 4,
    slug: 'resolution-of-vectors',
    title: 'Resolution of Vectors',
    shortTitle: 'Resolution',
    duration: '25 min',
    summary:
      'Orthogonal decomposition in 2D Cartesian plane (Ax = A cos θ, Ay = A sin θ), 4-quadrant arctan (atan2), unit base vectors î and ĵ, and 3D direction cosines.',
    keyTopics: ['Rectangular Components', 'Base Unit Vectors î & ĵ', 'Direction Angle & 4-Quadrant atan2', '3D Direction Cosines'],
  },
  {
    id: 5,
    slug: 'analytical-vector-addition',
    title: 'Vector Addition — Analytical Method',
    shortTitle: 'Analytical Addition',
    duration: '20 min',
    summary:
      'Component-wise analytical addition, algebraic resultant formula R = √(A² + B² + 2AB cos θ), orientation angle tan α = (B sin θ)/(A + B cos θ), and extreme cases.',
    keyTopics: ['Resultant Magnitude Formula', 'Resultant Direction Angle α', 'Special Angles (0°, 90°, 180°)', 'Multi-Vector Component Summation'],
  },
  {
    id: 6,
    slug: 'motion-in-a-plane',
    title: 'Motion in a Plane',
    shortTitle: '2D Plane Motion',
    duration: '25 min',
    summary:
      'Parametric position vector r(t), average and instantaneous velocity vector tangent to path, and 2D acceleration vector with tangential and normal curvature components.',
    keyTopics: ['Parametric Position r(t)', 'Instantaneous Velocity v = dr/dt', 'Trajectory Tangency', 'Acceleration a = dv/dt'],
  },
  {
    id: 7,
    slug: 'constant-acceleration-in-plane',
    title: 'Motion in a Plane with Constant Acceleration',
    shortTitle: '2D Const. Accel.',
    duration: '25 min',
    summary:
      'Superposition principle: complete independence of orthogonal x and y motions, 2D kinematic equations in vector and scalar component form.',
    keyTopics: ['Orthogonal Independence', 'v(t) = v₀ + at in 2D', 'r(t) = r₀ + v₀t + ½at²', 'Parametric to Cartesian Elimination'],
  },
  {
    id: 8,
    slug: 'projectile-motion',
    title: 'Projectile Motion',
    shortTitle: 'Projectile Motion',
    duration: '35 min',
    summary:
      'Kinematic decomposition under downward gravitational field g: parabolic trajectory equation, time of flight, maximum height, horizontal range, and projections from elevated platforms.',
    keyTopics: ['Parabolic Trajectory y(x)', 'Time of Flight T', 'Maximum Height H', 'Horizontal Range R', 'Complementary Angles', 'Horizontal Projection from Height'],
  },
  {
    id: 9,
    slug: 'uniform-circular-motion',
    title: 'Uniform Circular Motion',
    shortTitle: 'Circular Motion',
    duration: '25 min',
    summary:
      'Constant speed motion along circular orbit, angular velocity ω, period T, frequency ν, and centripetal acceleration ac = v²/r = ω²r directed radially inward toward circle center.',
    keyTopics: ['Angular Velocity ω & Period T', 'Tangential Velocity v = ωr', 'Centripetal Acceleration ac = v²/r', 'Vector Derivative Derivation'],
  },
];

export const FORMULAS_DATA: FormulaItem[] = [
  {
    id: 'unit_vector',
    name: 'Unit Vector Definition',
    category: 'vector_algebra',
    latex: '\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|} = \\frac{\\vec{A}}{A}',
    description: 'A dimensionless vector having unit magnitude (|Â| = 1) specifying solely the directional orientation of A.',
    variables: [
      { symbol: '\\hat{A}', meaning: 'Unit vector along A' },
      { symbol: '\\vec{A}', meaning: 'Original vector' },
      { symbol: 'A = |\\vec{A}|', meaning: 'Scalar magnitude of vector' },
    ],
    iiserTip: 'Unit vectors have no physical units or dimensions; they only specify orientation in space.',
    pitfall: 'Do not forget that dividing by magnitude creates a dimensionless direction, even if A has physical units like N or m/s.',
  },
  {
    id: 'scalar_mult',
    name: 'Vector Multiplication by Scalar',
    category: 'vector_algebra',
    latex: '\\vec{B} = \\lambda \\vec{A} \\implies |\\vec{B}| = |\\lambda| |\\vec{A}|',
    description: 'Multiplies magnitude by |λ|. If λ > 0, direction is preserved; if λ < 0, direction is precisely reversed by 180°.',
    variables: [
      { symbol: '\\lambda', meaning: 'Real scalar multiplier' },
      { symbol: '\\vec{A}', meaning: 'Initial vector' },
      { symbol: '\\vec{B}', meaning: 'Scaled vector' },
    ],
    iiserTip: 'When multiplying a vector by a dimensional scalar (such as m·a = F), the resultant vector gains new physical dimensions.',
    pitfall: 'Magnitude is strictly non-negative: |B| = |λ|A, never negative.',
  },
  {
    id: 'vector_resolution_2d',
    name: 'Cartesian Resolution in 2D',
    category: 'components',
    latex: 'A_x = A \\cos\\theta, \\quad A_y = A \\sin\\theta, \\quad |\\vec{A}| = \\sqrt{A_x^2 + A_y^2}',
    description: 'Decomposes any 2D vector into two mutually perpendicular components along standard orthogonal axes.',
    variables: [
      { symbol: 'A_x, A_y', meaning: 'Orthogonal scalar components along x and y' },
      { symbol: 'A', meaning: 'Magnitude of vector' },
      { symbol: '\\theta', meaning: 'Angle measured counterclockwise from positive x-axis' },
    ],
    iiserTip: 'The component adjacent to angle θ gets the cosine factor; the opposite component gets the sine factor.',
    pitfall: 'Standard arctan gives angles in (-90°, +90°). Use quadrant-aware atan2(Ay, Ax) when Ax < 0.',
  },
  {
    id: 'atan2_angle',
    name: 'Quadrant-Aware Angle (atan2)',
    category: 'components',
    latex: '\\theta = \\operatorname{atan2}(A_y, A_x) = \\begin{cases} \\arctan(A_y/A_x) & A_x > 0 \\\\ \\arctan(A_y/A_x) + 180^\\circ & A_x < 0, A_y \\ge 0 \\\\ \\arctan(A_y/A_x) - 180^\\circ & A_x < 0, A_y < 0 \\\\ +90^\\circ & A_x = 0, A_y > 0 \\\\ -90^\\circ & A_x = 0, A_y < 0 \\end{cases}',
    description: 'Unambiguously calculates the true physical direction of a vector across all 4 Cartesian quadrants.',
    variables: [
      { symbol: 'A_x', meaning: 'Horizontal component' },
      { symbol: 'A_y', meaning: 'Vertical component' },
    ],
    iiserTip: 'Always sketch the vector in the quadrant to ensure your angle correctly reflects the signs of Ax and Ay.',
    pitfall: 'Blindly typing tan⁻¹(Ay/Ax) on a calculator yields the exact same answer for (-2, -2) as for (+2, +2)!',
  },
  {
    id: 'analytical_resultant_mag',
    name: 'Analytical Resultant of Two Vectors',
    category: 'vector_algebra',
    latex: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}',
    description: 'Gives the exact magnitude of the resultant vector R = A + B where θ is the angle between their tails.',
    variables: [
      { symbol: 'R', meaning: 'Magnitude of resultant vector' },
      { symbol: 'A, B', meaning: 'Magnitudes of vectors A and B' },
      { symbol: '\\theta', meaning: 'Angle between tail-to-tail vectors (0° ≤ θ ≤ 180°)' },
    ],
    iiserTip: 'Maximum resultant R_max = A + B (at θ = 0°); Minimum resultant R_min = |A - B| (at θ = 180°).',
    pitfall: 'Ensure θ is the angle between tails or heads, NOT the exterior angle between the head of A and tail of B.',
  },
  {
    id: 'analytical_resultant_dir',
    name: 'Direction of Analytical Resultant',
    category: 'vector_algebra',
    latex: '\\tan\\alpha = \\frac{B \\sin\\theta}{A + B \\cos\\theta}',
    description: 'Calculates the inclination angle α of the resultant vector R with respect to the vector A.',
    variables: [
      { symbol: '\\alpha', meaning: 'Angle of R relative to A' },
      { symbol: '\\theta', meaning: 'Angle between vectors A and B' },
    ],
    iiserTip: 'If A = B, the resultant R bisects the angle between them: α = θ/2.',
    pitfall: 'Remember that α is relative to A. If you want the angle relative to B, swap A and B in the formula.',
  },
  {
    id: 'perpendicular_resultant_condition',
    name: 'Condition for Perpendicular Resultant (R ⊥ A)',
    category: 'vector_algebra',
    latex: '\\cos\\theta = -\\frac{A}{B} \\quad (B > A), \\quad R = \\sqrt{B^2 - A^2}',
    description: 'When the resultant R of two vectors A and B is perpendicular to A, tan α diverges (α = 90°), giving cos θ = -A/B and R = √(B² - A²).',
    variables: [
      { symbol: 'A, B', meaning: 'Magnitudes of vectors (B > A)' },
      { symbol: '\\theta', meaning: 'Obtuse angle between vectors (90° < θ < 180°)' },
      { symbol: 'R', meaning: 'Resultant magnitude: R = √(B² - A²)' },
    ],
    iiserTip: 'For R to be perpendicular to A, B must be strictly greater than A. If B = A, θ = 180° yields the null vector R = 0 (undefined direction).',
    pitfall: 'Never write cos θ = -B/A! A is in the numerator because R is perpendicular to A.',
  },
  {
    id: 'kinematics_2d_position',
    name: '2D Position & Displacement Vector',
    category: '2d_kinematics',
    latex: '\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}, \\quad \\Delta\\vec{r} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j}',
    description: 'Tracks the coordinates of a particle on a 2D Cartesian plane over continuous time t.',
    variables: [
      { symbol: '\\vec{r}(t)', meaning: 'Instantaneous position vector at time t', siUnit: 'm' },
      { symbol: '\\Delta\\vec{r}', meaning: 'Displacement vector between two positions', siUnit: 'm' },
    ],
    iiserTip: 'Displacement depends solely on endpoints (r₂ - r₁), completely independent of the actual curved path length.',
    pitfall: 'Do not confuse distance traveled (scalar arc length ∫ |v| dt) with magnitude of displacement |Δr|.',
  },
  {
    id: 'kinematics_2d_velocity',
    name: 'Instantaneous 2D Velocity Vector',
    category: '2d_kinematics',
    latex: '\\vec{v}(t) = \\frac{d\\vec{r}}{dt} = \\frac{dx}{dt}\\hat{i} + \\frac{dy}{dt}\\hat{j} = v_x\\hat{i} + v_y\\hat{j}',
    description: 'Vector derivative of position with respect to time; always directed strictly tangent to the path curve.',
    variables: [
      { symbol: '\\vec{v}', meaning: 'Instantaneous velocity vector', siUnit: 'm/s' },
      { symbol: 'v_x, v_y', meaning: 'Orthogonal velocity components', siUnit: 'm/s' },
      { symbol: '|\\vec{v}|', meaning: 'Instantaneous speed = √(vx² + vy²)', siUnit: 'm/s' },
    ],
    iiserTip: 'The direction of velocity at any point on a curved path is always strictly tangential to the trajectory curve at that point.',
    pitfall: 'Speed is the magnitude of instantaneous velocity, but average speed is NOT generally the magnitude of average velocity.',
  },
  {
    id: 'kinematics_2d_const_accel',
    name: '2D Kinematics with Constant Acceleration',
    category: '2d_kinematics',
    latex: '\\vec{v} = \\vec{v}_0 + \\vec{a}t, \\quad \\vec{r} = \\vec{r}_0 + \\vec{v}_0 t + \\frac{1}{2}\\vec{a}t^2',
    description: 'General vector kinematic relations for motion under uniform acceleration a = ax î + ay ĵ.',
    variables: [
      { symbol: '\\vec{v}_0', meaning: 'Initial velocity vector at t = 0', siUnit: 'm/s' },
      { symbol: '\\vec{a}', meaning: 'Constant acceleration vector', siUnit: 'm/s²' },
      { symbol: '\\vec{r}_0', meaning: 'Initial position vector at t = 0', siUnit: 'm' },
    ],
    iiserTip: 'The motion along x is completely decoupled from the motion along y. Solve each 1D problem separately!',
    pitfall: 'These vector formulas are valid ONLY when acceleration a is constant in both magnitude AND direction.',
  },
  {
    id: 'projectile_trajectory',
    name: 'Projectile Trajectory Equation',
    category: 'projectile_motion',
    latex: 'y = x\\tan\\theta - \\frac{g}{2u^2\\cos^2\\theta}x^2 = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)',
    description: 'Cartesian equation of projectile trajectory relating vertical position y directly to horizontal displacement x.',
    variables: [
      { symbol: 'u', meaning: 'Initial launch speed', siUnit: 'm/s' },
      { symbol: '\\theta', meaning: 'Launch angle with horizontal' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', siUnit: 'm/s²' },
      { symbol: 'R', meaning: 'Horizontal range on level ground', siUnit: 'm' },
    ],
    iiserTip: 'The second form y = x tan θ (1 - x/R) is exceptionally useful in IISER IAT for rapid algebraic solutions.',
    pitfall: 'This parabolic equation assumes negligible air resistance and flat, uniform gravitational field g = -g ĵ.',
  },
  {
    id: 'projectile_time_of_flight',
    name: 'Time of Flight (Level Ground)',
    category: 'projectile_motion',
    latex: 'T = \\frac{2u_y}{g} = \\frac{2u\\sin\\theta}{g}',
    description: 'Total elapsed time from ground launch to landing back at the identical horizontal launch elevation.',
    variables: [
      { symbol: 'T', meaning: 'Total time of flight', siUnit: 's' },
      { symbol: 'u_y = u\\sin\\theta', meaning: 'Initial vertical velocity component', siUnit: 'm/s' },
      { symbol: 'g', meaning: 'Gravitational acceleration (9.8 or 10)', siUnit: 'm/s²' },
    ],
    iiserTip: 'Time to reach maximum height is exactly half the total flight time: t_apex = T / 2 = (u sin θ) / g.',
    pitfall: 'Do NOT use T = (2u sin θ)/g for launches from cliffs or towers where launch and landing elevations differ!',
  },
  {
    id: 'projectile_max_height',
    name: 'Maximum Height of Projectile',
    category: 'projectile_motion',
    latex: 'H = \\frac{u_y^2}{2g} = \\frac{u^2\\sin^2\\theta}{2g}',
    description: 'The vertical elevation above launch level where the vertical velocity component vy momentarily equals zero.',
    variables: [
      { symbol: 'H', meaning: 'Maximum vertical altitude above launch point', siUnit: 'm' },
      { symbol: 'u_y', meaning: 'Initial vertical velocity component', siUnit: 'm/s' },
    ],
    iiserTip: 'At maximum height, the particle velocity is NOT zero! It equals vx = u cos θ horizontally.',
    pitfall: 'At the apex, the acceleration is still g downwards, NOT zero.',
  },
  {
    id: 'projectile_horizontal_range',
    name: 'Horizontal Range on Level Ground',
    category: 'projectile_motion',
    latex: 'R = u_x T = \\frac{u^2\\sin 2\\theta}{g}',
    description: 'Total horizontal distance covered by projectile before returning to the original launch elevation.',
    variables: [
      { symbol: 'R', meaning: 'Horizontal range', siUnit: 'm' },
      { symbol: 'u_x = u\\cos\\theta', meaning: 'Horizontal constant velocity', siUnit: 'm/s' },
      { symbol: 'T', meaning: 'Total flight time', siUnit: 's' },
    ],
    iiserTip: 'Maximum range R_max = u²/g occurs at θ = 45°. Angles θ and (90° - θ) yield identical ranges for identical launch speed.',
    pitfall: 'When comparing complementary angles θ and (90° - θ), their ranges are equal, but their heights and flight times differ!',
  },
  {
    id: 'centripetal_acceleration',
    name: 'Centripetal Acceleration (UCM)',
    category: 'circular_motion',
    latex: 'a_c = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}',
    description: 'Radially inward acceleration responsible solely for continuously rotating the direction of the velocity vector.',
    variables: [
      { symbol: 'a_c', meaning: 'Centripetal acceleration (radially inward)', siUnit: 'm/s²' },
      { symbol: 'v', meaning: 'Linear tangential speed', siUnit: 'm/s' },
      { symbol: 'r', meaning: 'Radius of circular trajectory', siUnit: 'm' },
      { symbol: '\\omega', meaning: 'Angular speed = 2π/T', siUnit: 'rad/s' },
      { symbol: 'T', meaning: 'Period of one full revolution', siUnit: 's' },
    ],
    iiserTip: 'In vector form: a_c = -ω² r = -(v²/r) r. The negative sign confirms the vector points toward the orbit center.',
    pitfall: 'Centripetal acceleration changes direction continuously at every instant! Hence in UCM, acceleration is NOT constant.',
  },
  {
    id: 'angular_linear_velocity',
    name: 'Angular-Linear Kinematic Link',
    category: 'circular_motion',
    latex: 'v = \\omega r, \\quad \\vec{v} = \\vec{\\omega} \\times \\vec{r}',
    description: 'Relates linear tangential speed v to circular radius r and angular velocity vector ω along axis of rotation.',
    variables: [
      { symbol: 'v', meaning: 'Linear tangential speed', siUnit: 'm/s' },
      { symbol: '\\omega', meaning: 'Angular speed in radians per second', siUnit: 'rad/s' },
      { symbol: 'r', meaning: 'Radius of circular path', siUnit: 'm' },
    ],
    iiserTip: 'In Uniform Circular Motion, speed |v| is constant, but velocity v is NOT constant because its direction is always turning.',
    pitfall: 'Always convert rpm (revolutions per minute) to rad/s: ω = (2π × rpm) / 60.',
  },
];

export const PYQ_DATA: PracticeQuestion[] = [
  {
    id: 'pyq_3_01',
    conceptId: 1,
    question: 'Which of the following physical quantities has both magnitude and direction, yet is classified as a SCALAR because it does not obey the triangle law of vector addition?',
    options: [
      'Electric current',
      'Magnetic dipole moment',
      'Torque',
      'Angular momentum'
    ],
    correctAnswer: 0,
    explanation:
      'Electric current has magnitude and an assigned directional sense along a wire, but when two wires carrying currents I₁ and I₂ intersect at an angle θ, the net current at the junction is simply the algebraic sum I₁ + I₂ (Kirchhoff\'s Current Law), independent of θ. Because it does not obey vector addition laws, current is a scalar quantity.',
    difficulty: 'Foundation',
    sourceTag: 'NCERT Exemplar / IISER IAT Core',
  },
  {
    id: 'pyq_3_02',
    conceptId: 2,
    question: 'A vector A has magnitude 6 units pointing due North. If it is multiplied by the scalar λ = -2.5 s⁻¹, the resulting vector λA has:',
    options: [
      'Magnitude 15 units pointing due North',
      'Magnitude 15 s⁻¹ units pointing due South',
      'Magnitude -15 units pointing due South',
      'Magnitude 15 units pointing due South'
    ],
    correctAnswer: 1,
    explanation:
      'The magnitude of a scaled vector is |λ|·|A| = |-2.5 s⁻¹| × 6 units = 15 s⁻¹ units. Because the scalar multiplier is negative (λ < 0), the vector direction is precisely inverted by 180°: North becomes South. Vector magnitudes are strictly non-negative scalars, and new dimensional units are preserved.',
    difficulty: 'Foundation',
    sourceTag: 'IISER IAT Conceptual',
  },
  {
    id: 'pyq_3_03',
    conceptId: 3,
    question: 'Two vectors A and B have equal magnitudes |A| = |B| = 10 units. If the magnitude of their sum |A + B| is equal to the magnitude of their difference |A - B|, what is the angle between A and B?',
    options: [
      '0°',
      '45°',
      '90°',
      '180°'
    ],
    correctAnswer: 2,
    explanation:
      'Squaring both sides of |A + B| = |A - B| gives:\nA² + B² + 2A·B = A² + B² - 2A·B\n4(A · B) = 0 ⟹ 4AB cos θ = 0.\nSince A and B are non-zero, cos θ = 0 ⟹ θ = 90°. When two vectors are mutually perpendicular, their vector sum and vector difference have identical magnitudes (forming the equal diagonals of a rectangle).',
    difficulty: 'Moderate',
    sourceTag: 'IAT 2021 Benchmark',
  },
  {
    id: 'pyq_3_04',
    conceptId: 4,
    question: 'A force vector in the xy-plane has components Fx = -40 N and Fy = +40 N. The true direction of this force measured counterclockwise from the positive x-axis is:',
    options: [
      '-45°',
      '45°',
      '135°',
      '225°'
    ],
    correctAnswer: 2,
    explanation:
      'Since Fx < 0 and Fy > 0, the force lies in Quadrant II. While a basic calculator tan⁻¹(40 / -40) gives -45°, the physical angle in Quadrant II is θ = 180° + (-45°) = 135° (or atan2(40, -40) = 135°). IISER questions frequently test this exact 4-quadrant disambiguation.',
    difficulty: 'Moderate',
    sourceTag: 'IISER IAT 2023 Style',
  },
  {
    id: 'pyq_3_05',
    conceptId: 5,
    question: 'The resultant of two forces P and Q has magnitude R. If Q is doubled in magnitude while keeping its direction unchanged, the new resultant is found to be perpendicular to P. Which relationship correctly relates P, Q, and the angle θ between them?',
    options: [
      'P + 2Q cos θ = 0',
      '2P + Q cos θ = 0',
      'P = 2Q sin θ',
      'Q = 2P cos θ'
    ],
    correctAnswer: 0,
    explanation:
      'The direction angle α of resultant relative to P is given by tan α = (Q\' sin θ) / (P + Q\' cos θ). When Q\' = 2Q and the new resultant is perpendicular to P, α = 90°, which means tan α ➔ ∞. For the fraction to diverge to infinity, the denominator must vanish:\nP + 2Q cos θ = 0 ⟹ cos θ = -P / (2Q).',
    difficulty: 'IISER Advanced',
    sourceTag: 'Classic Advanced Mechanics',
  },
  {
    id: 'pyq_3_06',
    conceptId: 6,
    question: 'A particle moves in the xy-plane according to the parametric equations x(t) = 3t² - 6t and y(t) = 4t² - 8t. What is the path followed by the particle?',
    options: [
      'A parabola opening along the y-axis',
      'A circle of radius 5 units',
      'A straight line passing through the origin',
      'An ellipse with semi-major axis 4'
    ],
    correctAnswer: 2,
    explanation:
      'Notice that x(t) = 3(t² - 2t) and y(t) = 4(t² - 2t). Dividing y(t) by x(t) yields:\ny / x = 4 / 3 ⟹ y = (4/3)x.\nSince y is directly proportional to x with a constant slope of 4/3, the trajectory is a straight line through the origin, even though both x(t) and y(t) individually accelerate quadratically with time!',
    difficulty: 'Moderate',
    sourceTag: 'IISER Aptitude Test Prototype',
  },
  {
    id: 'pyq_3_07',
    conceptId: 7,
    question: 'A particle starts from the origin at t = 0 with initial velocity v₀ = 5.0 î m/s and moves in the xy-plane with constant acceleration a = (3.0 î + 2.0 ĵ) m/s². At the instant the particle\'s x-coordinate is 84 m, what is its y-coordinate?',
    options: [
      '36 m',
      '48 m',
      '72 m',
      '96 m'
    ],
    correctAnswer: 0,
    explanation:
      'Step 1: Solve along x to find time t:\nx(t) = v₀x t + ½ ax t² ⟹ 84 = 5t + ½(3)t² ⟹ 1.5t² + 5t - 84 = 0.\nMultiply by 2: 3t² + 10t - 168 = 0. Solving via quadratic formula:\nt = [-10 ± √(100 - 4(3)(-168))] / 6 = [-10 ± √(100 + 2016)] / 6 = [-10 ± 46] / 6 = 36 / 6 = 6.0 s.\nStep 2: Solve along y at t = 6.0 s (with v₀y = 0):\ny(6) = v₀y t + ½ ay t² = 0 + ½(2.0)(6.0)² = 36 m.',
    difficulty: 'Moderate',
    sourceTag: 'NCERT Class 11 Exemplar',
  },
  {
    id: 'pyq_3_08',
    conceptId: 8,
    question: 'A projectile launched from level ground at angle θ has horizontal range R and maximum height H. If R = 4√3 H, what is the launch angle θ?',
    options: [
      '15°',
      '30°',
      '45°',
      '60°'
    ],
    correctAnswer: 1,
    explanation:
      'Use the master relation between Range and Maximum Height:\nR = (u² sin 2θ)/g = 2(u² sin θ cos θ)/g.\nH = (u² sin² θ)/(2g).\nDividing H by R gives: H / R = tan θ / 4 ⟹ R = 4H / tan θ.\nWe are given R = 4√3 H. Therefore:\n4H / tan θ = 4√3 H ⟹ tan θ = 1 / √3 ⟹ θ = 30°.',
    difficulty: 'Moderate',
    sourceTag: 'IAT 2022 Verified',
  },
  {
    id: 'pyq_3_09',
    conceptId: 9,
    question: 'A stone tied to the end of a string 80 cm long is whirled in a horizontal circle with a constant speed. If the stone makes 14 revolutions in 25 seconds, what is the magnitude of its acceleration (take π = 22/7)?',
    options: [
      '8.8 m/s²',
      '9.9 m/s²',
      '12.4 m/s²',
      '14.6 m/s²'
    ],
    correctAnswer: 1,
    explanation:
      'Frequency ν = 14 / 25 rev/s = 0.56 Hz.\nAngular velocity ω = 2πν = 2 × (22/7) × (14/25) = (44 × 2) / 25 = 88 / 25 = 3.52 rad/s.\nCentripetal acceleration ac = ω² r = (3.52)² × 0.80 m = 12.39 × 0.80 ≈ 9.91 m/s² ≈ 9.9 m/s².',
    difficulty: 'Foundation',
    sourceTag: 'NCERT Exercise Problem',
  },
  {
    id: 'pyq_3_10',
    conceptId: 8,
    question: 'Two projectiles are thrown with the same initial speed u at complementary angles θ₁ = θ and θ₂ = 90° - θ. If H₁ and H₂ are their respective maximum heights and R is their common horizontal range, which of the following is strictly true?',
    options: [
      'R = 4√(H₁ H₂)',
      'R = 2√(H₁ H₂)',
      'R = √(H₁ H₂)',
      'R = 16 H₁ H₂'
    ],
    correctAnswer: 0,
    explanation:
      'H₁ = (u² sin² θ) / (2g) and H₂ = (u² cos² θ) / (2g).\nMultiplying H₁ and H₂:\nH₁ H₂ = (u⁴ sin² θ cos² θ) / (4g²) = [ (u² sin 2θ) / (4g) ]² = [ R / 4 ]².\nTaking the square root on both sides:\n√(H₁ H₂) = R / 4 ⟹ R = 4√(H₁ H₂).\nThis is a classic high-frequency IISER IAT / JEE identity.',
    difficulty: 'IISER Advanced',
    sourceTag: 'IISER Aptitude Test Standard',
  },
];

export const MAP_NODES: ConceptMapNode[] = [
  {
    id: 'm1_scalars_vectors',
    label: '1. Scalars & Vectors',
    conceptNumber: 1,
    description: 'Magnitude only vs. Magnitude + Direction + Triangle law compliance.',
    connections: ['m2_mult', 'm3_graphical', 'm4_resolution'],
    category: 'foundation',
  },
  {
    id: 'm2_mult',
    label: '2. Multiplication by Reals',
    conceptNumber: 2,
    description: 'Scaling vector length by |λ| and directional reversal for λ < 0.',
    connections: ['m3_graphical', 'm4_resolution'],
    category: 'algebra',
  },
  {
    id: 'm3_graphical',
    label: '3. Graphical Addition',
    conceptNumber: 3,
    description: 'Head-to-tail triangle law and parallelogram geometric addition.',
    connections: ['m5_analytical'],
    category: 'algebra',
  },
  {
    id: 'm4_resolution',
    label: '4. Vector Resolution',
    conceptNumber: 4,
    description: 'Decomposing into Ax = A cos θ and Ay = A sin θ orthogonal bases.',
    connections: ['m5_analytical', 'm6_plane_motion'],
    category: 'algebra',
  },
  {
    id: 'm5_analytical',
    label: '5. Analytical Addition',
    conceptNumber: 5,
    description: 'Algebraic formula R = √(A² + B² + 2AB cos θ) and tan α orientation.',
    connections: ['m6_plane_motion', 'm7_const_accel'],
    category: 'algebra',
  },
  {
    id: 'm6_plane_motion',
    label: '6. Motion in a Plane',
    conceptNumber: 6,
    description: 'Parametric kinematics r(t), tangential v(t), and acceleration a(t).',
    connections: ['m7_const_accel', 'm9_circular'],
    category: 'kinematics',
  },
  {
    id: 'm7_const_accel',
    label: '7. 2D Constant Acceleration',
    conceptNumber: 7,
    description: 'Orthogonal decoupling principle: independent 1D motions along x and y.',
    connections: ['m8_projectile'],
    category: 'kinematics',
  },
  {
    id: 'm8_projectile',
    label: '8. Projectile Motion',
    conceptNumber: 8,
    description: 'Ballistic trajectory under constant gravity: Parabola y(x), H, T, and R.',
    connections: ['m9_circular'],
    category: 'dynamics',
  },
  {
    id: 'm9_circular',
    label: '9. Uniform Circular Motion',
    conceptNumber: 9,
    description: 'Constant speed rotational orbit with radially inward centripetal acceleration ac = v²/r.',
    connections: [],
    category: 'dynamics',
  },
];
