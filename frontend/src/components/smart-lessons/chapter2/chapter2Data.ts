/**
 * Physics Chapter 2: Motion in a Straight Line
 * Comprehensive data model covering 3 structured concepts per official IISER IAT syllabus:
 * 1. Instantaneous Velocity and Speed
 * 2. Acceleration
 * 3. Kinematic Equations for Uniformly Accelerated Motion
 */

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  rawText: string;
  variables: { symbol: string; meaning: string }[];
  whenToApply: string;
  note?: string;
}

export interface SolvedExampleItem {
  id: string;
  title: string;
  examTag?: string;
  problem: string;
  given: string[];
  formula: string;
  substitution: string;
  answer: string;
  explanation: string;
}

export interface ExamTipItem {
  type: 'tip' | 'mistake' | 'remember';
  title: string;
  content: string;
}

export interface ConceptCheckQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ConceptData {
  id: number;
  slug: string;
  title: string;
  duration: string;
  summary: string;
  introduction: string;
  theoryParagraphs: {
    heading: string;
    content: string;
    keyPoints?: string[];
    callout?: {
      type: 'tip' | 'warning' | 'info';
      text: string;
    };
  }[];
  keyTakeaways: string[];
  commonMistakes: {
    mistake: string;
    correction: string;
    explanation: string;
  }[];
  iatFocusPoints: string[];
}

export const CHAPTER_META = {
  subject: 'Physics',
  chapterNumber: 2,
  title: 'Motion in a Straight Line',
  description: 'Master instantaneous velocity, speed, acceleration, and kinematic equations for uniformly accelerated motion with graph analysis for IISER IAT.',
  weightage: 'High',
  weightageLabel: 'High Weightage',
  revisionTime: '25 min',
  examImportance: '1–2 Questions in IAT every year (High Yield)',
  yearlyQuestions: '1–2 Qs in IAT every year',
  totalConcepts: 3,
};

export const LEARNING_OUTCOMES = [
  'Reference frames, position x(t), scalar distance vs vector displacement, average speed vs average velocity',
  'Instantaneous velocity as limiting rate v = dx/dt, instantaneous speed |v|, direction signs and x-t tangent slope',
  'Average acceleration and instantaneous acceleration a = dv/dt = d²x/dt², positive/negative acceleration vs speeding up/slowing down',
  'Velocity–time graph analysis: slope as acceleration, signed area as displacement, area under |v| as total distance',
  'Derivation and rigorous application of kinematic equations: v = u + at, s = ut + ½at², v² = u² + 2as, s = ½(u+v)t for 1D uniform acceleration and vertical free fall under gravity'
];

export const CONCEPTS: ConceptData[] = [
  // ── Concept 1 ─────────────────────────────────────────────────────────────
  {
    id: 1,
    slug: 'instantaneous-velocity-and-speed',
    title: 'Instantaneous Velocity and Speed',
    duration: '22 min',
    summary: 'Coordinate frame, position x(t), path length vs displacement, average velocity vs average speed, instantaneous velocity v = dx/dt, speed |v|, and x-t slope interpretation.',
    introduction: 'Kinematics is the description of motion without regard to the forces causing it. In one-dimensional motion, an object moves along a single straight line. Understanding position as a function of time, the distinction between path length and displacement, and taking the infinitesimal limit Δt → 0 unlocks the exact concept of instantaneous velocity.',
    theoryParagraphs: [
      {
        heading: 'Reference Frames, Coordinate Axis, and Position x(t)',
        content: 'To describe the motion of an object along a straight line, we establish an origin (O), a coordinate axis (typically the x-axis), and a clock to measure time t. The position x(t) specifies the exact coordinate of the object at time t relative to the chosen origin. The sign of x indicates which side of the origin the object occupies.'
      },
      {
        heading: 'Distance (Path Length) vs Displacement (Δx)',
        content: 'Distance is the total actual length of the path traversed by the object during its motion. It is a strictly non-negative scalar (d ≥ 0). Displacement Δx = x₂ - x₁ is the vector change in position from initial coordinate x₁ to final coordinate x₂. In 1D motion, displacement carries a sign (+ or -) indicating its direction along the axis. The magnitude of displacement is always less than or equal to the total distance travelled (|Δx| ≤ d).'
      },
      {
        heading: 'Average Speed vs Average Velocity',
        content: 'Average speed is defined as total distance divided by total elapsed time: v_avg,speed = d_total / Δt. Average velocity is defined as total displacement divided by total elapsed time: v_avg = Δx / Δt. If a particle reverses direction, distance continues to accumulate while displacement may cancel partially or completely. Hence average speed can be strictly greater than the magnitude of average velocity.'
      },
      {
        heading: 'Instantaneous Velocity: The Calculus Limit',
        content: 'Instantaneous velocity represents the velocity of the particle at a specific instant of time t. It is defined as the mathematical limit of the average velocity as the time interval approaches zero: v(t) = lim(Δt→0) Δx/Δt = dx/dt. It represents the first derivative of position with respect to time and the exact instantaneous slope of the tangent to the position-time curve.'
      },
      {
        heading: 'Instantaneous Speed and Direction',
        content: 'Instantaneous speed is strictly the magnitude of instantaneous velocity: speed = |v(t)| = |dx/dt|. Unlike average speed, which is NOT generally equal to the magnitude of average velocity, instantaneous speed is ALWAYS identically equal to the magnitude of instantaneous velocity because over an infinitesimal interval dt, the path length equals the magnitude of displacement (|dx| = ds).'
      }
    ],
    keyTakeaways: [
      'Displacement Δx = x_final - x_initial can be positive, negative, or zero; distance d is always ≥ 0.',
      '|Δx| ≤ d holds always. Equality holds only for motion along a straight line without reversing direction.',
      'Instantaneous velocity v = dx/dt equals the slope of the tangent to the x-t graph at that instant.',
      'Instantaneous speed = |v| at any instant. Speed has no sign.',
      'Negative velocity indicates motion in the negative coordinate direction; it does not mean the object is slowing down.'
    ],
    commonMistakes: [
      {
        mistake: 'Assuming average speed equals the magnitude of average velocity.',
        correction: 'Average speed = d_total / Δt, which accounts for reversals; |v_avg| = |Δx| / Δt. They are only equal if no reversal occurred.',
        explanation: 'In a round trip from home to school (2 km) and back (2 km) in 1 hour, average speed is 4 km/h, but average velocity is 0 km/h.'
      },
      {
        mistake: 'Thinking negative velocity means slowing down.',
        correction: 'The sign of velocity indicates direction along the axis; magnitude determines speed.',
        explanation: 'An object moving at v = -25 m/s is moving faster than an object moving at v = +5 m/s. It is simply traveling in the negative direction.'
      }
    ],
    iatFocusPoints: [
      'Calculating distance vs displacement in piecewise 1D journeys with turning points.',
      'Differentiating polynomials, exponentials, or trigonometric position functions x(t) to find instantaneous velocity.',
      'Determining turning points by finding times where v(t) = dx/dt = 0.',
      'Evaluating tangent slopes on curved x-t graphs to deduce signs and relative magnitudes of velocity.'
    ]
  },

  // ── Concept 2 ─────────────────────────────────────────────────────────────
  {
    id: 2,
    slug: 'acceleration',
    title: 'Acceleration',
    duration: '24 min',
    summary: 'Rate of change of velocity, average acceleration a_avg = Δv/Δt, instantaneous acceleration a = dv/dt = d²x/dt², speeding up vs slowing down, and v-t graph slope and area analysis.',
    introduction: 'Whenever an object\'s velocity changes—whether in magnitude, direction, or both—it experiences acceleration. In one-dimensional motion, velocity changes only in magnitude or flips direction along the coordinate line. The relationship between the signs of velocity and acceleration dictates whether a particle speeds up or slows down.',
    theoryParagraphs: [
      {
        heading: 'Physical Meaning of Acceleration',
        content: 'Acceleration is the time rate of change of velocity. Its SI unit is metre per second squared (m/s² or m·s⁻²), and its dimensional formula is [M⁰ L T⁻²]. Because velocity is a vector, acceleration describes how rapidly the velocity vector is changing in time.'
      },
      {
        heading: 'Average and Instantaneous Acceleration',
        content: 'Average acceleration over a time interval Δt is given by a_avg = Δv/Δt = (v₂ - v₁) / (t₂ - t₁). Instantaneous acceleration is the limit of average acceleration as Δt → 0: a(t) = lim(Δt→0) Δv/Δt = dv/dt = d²x/dt². It represents the slope of the tangent to the velocity-time curve at that instant.'
      },
      {
        heading: 'The 4-Case Speed vs Acceleration Rule (Crucial Concept)',
        content: 'A positive acceleration does NOT always mean speeding up, and a negative acceleration does NOT always mean slowing down. Speeding up occurs when velocity and acceleration share the SAME sign (v · a > 0). Slowing down occurs when velocity and acceleration have OPPOSITE signs (v · a < 0). If a car travels leftward with v = -15 m/s and acceleration a = -4 m/s², its speed increases to 19 m/s! This is speeding up in the negative direction.'
      },
      {
        heading: 'Uniform vs Non-Uniform Acceleration',
        content: 'If acceleration remains invariant in magnitude and direction across all time, the motion is uniformly accelerated (a = constant). In this special case, average acceleration equals instantaneous acceleration at all instants. If acceleration varies with time, position, or velocity (e.g., a = kt, a = -kv), the motion is non-uniform and kinematic equations cannot be applied without calculus integration.'
      },
      {
        heading: 'Velocity–Time (v-t) Graph Interpretations',
        content: 'The slope of the v-t graph equals acceleration: a = dv/dt. A straight line indicates uniform acceleration; a horizontal line indicates zero acceleration (constant velocity). Furthermore, the definite integral of velocity with respect to time represents displacement: Δx = ∫ v dt (the signed area between the curve and the time axis). Total distance is given by d = ∫ |v| dt (the geometric sum of all positive and negative areas taken as positive magnitudes).'
      }
    ],
    keyTakeaways: [
      'Acceleration a = dv/dt = d²x/dt² measures the rate of change of velocity, not position.',
      'Speed increases if and only if v and a have the same sign (v · a > 0).',
      'Speed decreases if and only if v and a have opposite signs (v · a < 0).',
      'Slope of v-t curve = instantaneous acceleration.',
      'Signed area between v-t curve and time axis = net displacement Δx.',
      'Total unsigned area between v-t curve and time axis = total distance travelled.'
    ],
    commonMistakes: [
      {
        mistake: 'Using "deceleration" and "negative acceleration" interchangeably.',
        correction: 'Deceleration means the magnitude of speed is decreasing (v · a < 0). Negative acceleration simply means the vector points in the -x direction.',
        explanation: 'If v = -10 m/s and a = -2 m/s², acceleration is negative, but the object is accelerating (speeding up) from 10 m/s to 12 m/s.'
      },
      {
        mistake: 'Assuming zero velocity implies zero acceleration.',
        correction: 'Velocity can be instantaneously zero while acceleration is non-zero.',
        explanation: 'At the maximum height of a vertically projected stone, v = 0, but gravitational acceleration is still g = 9.8 m/s² downward.'
      }
    ],
    iatFocusPoints: [
      'Extracting acceleration from slopes and displacement from areas of multi-segment v-t graphs.',
      'Calculating distance when a v-t graph crosses the time axis (separating positive and negative regions).',
      'Differentiating velocity functions v(t) or taking second derivatives of x(t) to evaluate acceleration at specific times.',
      'Identifying the instant an object reverses direction (v = 0 with a ≠ 0).'
    ]
  },

  // ── Concept 3 ─────────────────────────────────────────────────────────────
  {
    id: 3,
    slug: 'kinematic-equations-uniformly-accelerated-motion',
    title: 'Kinematic Equations for Uniformly Accelerated Motion',
    duration: '28 min',
    summary: 'The 4 fundamental kinematic equations for constant acceleration, algebraic and graphical derivations, coordinate sign conventions, stopping distance/time, and free-fall under gravity.',
    introduction: 'When acceleration is strictly constant (uniform), the relationships between initial velocity u, final velocity v, acceleration a, time elapsed t, and displacement s can be formulated into four powerful kinematic equations. Mastering coordinate sign conventions and the physical limitations of these equations is the single most tested skill in IAT mechanics.',
    theoryParagraphs: [
      {
        heading: 'The Constant Acceleration Condition',
        content: 'The kinematic equations v = u + at, s = ut + ½at², v² = u² + 2as, and s = ½(u+v)t are valid ONLY when acceleration is strictly constant in time (a = constant). If acceleration depends on time (a = 2t), position (a = -kx), or velocity (a = -bv), these equations FAIL and direct integration must be performed.'
      },
      {
        heading: 'The Four Fundamental Equations and Their Derivations',
        content: '1. First Equation: From definition a = (v - u)/t ⟹ v = u + at.\n2. Average Velocity Form: For linear v(t), average velocity is exactly the arithmetic mean: v_avg = (u + v)/2 ⟹ s = v_avg · t = [(u + v)/2]t.\n3. Second Equation: Substituting v = u + at into s = [(u + v)/2]t gives s = ut + ½at². Graphically, this corresponds to decomposing the v-t trapezoid into a rectangle of area (u · t) and a triangle of area ½(at · t).\n4. Third Equation: Eliminating time t = (v - u)/a in s = [(u + v)/2]t gives s = (v² - u²)/(2a) ⟹ v² = u² + 2as.'
      },
      {
        heading: 'Coordinate Axis and Sign Convention Protocol',
        content: 'Never rely on arbitrary formulas for upward or downward motion. Establish a clear coordinate axis:\n1. Choose an origin (typically the launch point).\n2. Choose a positive direction (e.g., upward = +y, downward = -y).\n3. Assign signs to all quantities consistently: initial velocity u, acceleration a, and displacement s.'
      },
      {
        heading: 'Vertical Motion Under Gravity (Free Fall)',
        content: 'Near Earth\'s surface, in the absence of air resistance, all bodies fall with a constant downward acceleration g ≈ 9.8 m/s² (or 10 m/s² when specified). Taking upward as positive: a = -g. For a stone projected upward with initial speed u:\n• Time to reach highest point: t_up = u/g\n• Maximum height reached: H_max = u² / (2g)\n• Total time of flight: T = 2u/g\n• Speed upon returning to launch level: |v| = u\nAt the apex, v = 0, but acceleration remains a = -g downward!'
      },
      {
        heading: 'Stopping Distance and Stopping Time',
        content: 'When a vehicle with initial speed u brakes with constant deceleration a_ret = a:\n• Stopping time: v = u - at = 0 ⟹ t_stop = u / a (proportional to u)\n• Stopping distance: v² = u² - 2as = 0 ⟹ s_stop = u² / (2a) (proportional to u²!)\nIf vehicle speed doubles (2u), stopping time doubles, but stopping distance quadruples (4×)!'
      }
    ],
    keyTakeaways: [
      'Kinematic equations apply strictly when a = constant. Check this condition before applying any formula!',
      'v = u + at (connects v, u, a, t; no displacement s)',
      's = ut + ½at² (connects s, u, a, t; no final velocity v)',
      'v² = u² + 2as (connects v, u, a, s; no time t)',
      's = ½(u + v)t (connects s, u, v, t; valid for constant a)',
      'Stopping distance scales with u²; stopping time scales with u.',
      'In vertical free-fall (upward positive): a = -g at every point of the trajectory, including the momentary stop at apex.'
    ],
    commonMistakes: [
      {
        mistake: 'Applying v² = u² + 2as to variable acceleration problems (e.g. a = 3t).',
        correction: 'If acceleration varies with time, integrate: v = ∫ a dt and s = ∫ v dt.',
        explanation: 'Kinematic formulas assume a is constant throughout the time interval.'
      },
      {
        mistake: 'Confusing displacement s with total distance d when velocity reverses.',
        correction: 'In s = ut + ½at², s is net displacement from the start point, not total distance travelled.',
        explanation: 'If a ball is thrown upward and caught back at the same level, s = 0, while total distance d = 2H_max.'
      }
    ],
    iatFocusPoints: [
      'Calculating distance travelled in the n-th second: s_n = u + ½a(2n - 1).',
      'Solving two-body chase/meeting problems (equating positions x_A(t) = x_B(t)).',
      'Vertical motion problems involving objects dropped from moving balloons or elevators.',
      'Extracting stopping distances, reaction-time displacements, and multi-stage motions.'
    ]
  }
];

export const FORMULAS_DATA: FormulaItem[] = [
  {
    id: 'f1',
    name: 'Displacement in 1D',
    latex: '\\Delta x = x_2 - x_1',
    rawText: 'Δx = x₂ - x₁',
    variables: [
      { symbol: 'x_1', meaning: 'Initial coordinate at time t₁' },
      { symbol: 'x_2', meaning: 'Final coordinate at time t₂' },
      { symbol: '\\Delta x', meaning: 'Net displacement along axis' }
    ],
    whenToApply: 'To find net position change between two coordinates.',
    note: 'Signed scalar in 1D. Positive for rightward/upward; negative for leftward/downward.'
  },
  {
    id: 'f2',
    name: 'Average Velocity',
    latex: 'v_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t} = \\frac{x_2 - x_1}{t_2 - t_1}',
    rawText: 'v_avg = Δx / Δt',
    variables: [
      { symbol: '\\Delta x', meaning: 'Total displacement' },
      { symbol: '\\Delta t', meaning: 'Total elapsed time' },
      { symbol: 'v_{\\text{avg}}', meaning: 'Average velocity vector (signed in 1D)' }
    ],
    whenToApply: 'When calculating overall rate of position change over a finite interval.',
    note: 'Depends only on initial and final positions, not on path taken.'
  },
  {
    id: 'f3',
    name: 'Average Speed',
    latex: '\\text{Average Speed} = \\frac{\\text{Total Distance}}{\\text{Total Time}} = \\frac{d_{\\text{total}}}{\\Delta t}',
    rawText: 'Average Speed = d_total / Δt',
    variables: [
      { symbol: 'd_{\\text{total}}', meaning: 'Total path length traversed (always ≥ 0)' },
      { symbol: '\\Delta t', meaning: 'Total elapsed time' }
    ],
    whenToApply: 'When asked for speed averaged over a journey.',
    note: 'Always ≥ |v_avg|. Equality holds only if motion is unidirectional without reversals.'
  },
  {
    id: 'f4',
    name: 'Instantaneous Velocity',
    latex: 'v(t) = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}',
    rawText: 'v(t) = dx/dt',
    variables: [
      { symbol: 'x(t)', meaning: 'Position function of time' },
      { symbol: 'v(t)', meaning: 'Instantaneous velocity' }
    ],
    whenToApply: 'When position function x(t) is known and velocity at a specific instant is required.',
    note: 'Equals tangent slope of x-t curve at that instant.'
  },
  {
    id: 'f5',
    name: 'Instantaneous Speed',
    latex: '\\text{Speed} = |v(t)| = \\left|\\frac{dx}{dt}\\right|',
    rawText: 'Speed = |v(t)|',
    variables: [
      { symbol: 'v(t)', meaning: 'Instantaneous velocity' }
    ],
    whenToApply: 'When the rate of motion without directional sign is requested.',
    note: 'Always strictly non-negative.'
  },
  {
    id: 'f6',
    name: 'Average Acceleration',
    latex: 'a_{\\text{avg}} = \\frac{\\Delta v}{\\Delta t} = \\frac{v_2 - v_1}{t_2 - t_1}',
    rawText: 'a_avg = Δv / Δt',
    variables: [
      { symbol: '\\Delta v', meaning: 'Change in velocity' },
      { symbol: '\\Delta t', meaning: 'Time interval' }
    ],
    whenToApply: 'When calculating average rate of change of velocity over a finite interval.',
    note: 'SI unit: m/s². Dimension: [M⁰ L T⁻²].'
  },
  {
    id: 'f7',
    name: 'Instantaneous Acceleration',
    latex: 'a(t) = \\lim_{\\Delta t \\to 0} \\frac{\\Delta v}{\\Delta t} = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}',
    rawText: 'a(t) = dv/dt = d²x/dt²',
    variables: [
      { symbol: 'v(t)', meaning: 'Velocity function' },
      { symbol: 'x(t)', meaning: 'Position function' },
      { symbol: 'a(t)', meaning: 'Instantaneous acceleration' }
    ],
    whenToApply: 'When velocity or position is given as a function of time.',
    note: 'Equals tangent slope of v-t curve at that instant.'
  },
  {
    id: 'f8',
    name: 'Kinematic 1: Velocity–Time Relation',
    latex: 'v = u + at',
    rawText: 'v = u + at',
    variables: [
      { symbol: 'u', meaning: 'Initial velocity at t = 0' },
      { symbol: 'v', meaning: 'Final velocity at time t' },
      { symbol: 'a', meaning: 'Constant acceleration' },
      { symbol: 't', meaning: 'Time elapsed' }
    ],
    whenToApply: 'When acceleration is constant and displacement s is neither given nor required.',
    note: 'Strictly requires a = constant.'
  },
  {
    id: 'f9',
    name: 'Kinematic 2: Position–Time Relation',
    latex: 's = ut + \\frac{1}{2}at^2',
    rawText: 's = ut + ½at²',
    variables: [
      { symbol: 's', meaning: 'Displacement (x - x₀)' },
      { symbol: 'u', meaning: 'Initial velocity' },
      { symbol: 'a', meaning: 'Constant acceleration' },
      { symbol: 't', meaning: 'Time interval' }
    ],
    whenToApply: 'When acceleration is constant and final velocity v is not involved.',
    note: 's is net displacement, NOT total distance if object turns around.'
  },
  {
    id: 'f10',
    name: 'Kinematic 3: Velocity–Displacement Relation',
    latex: 'v^2 = u^2 + 2as',
    rawText: 'v² = u² + 2as',
    variables: [
      { symbol: 'u', meaning: 'Initial velocity' },
      { symbol: 'v', meaning: 'Final velocity' },
      { symbol: 'a', meaning: 'Constant acceleration' },
      { symbol: 's', meaning: 'Displacement' }
    ],
    whenToApply: 'When acceleration is constant and elapsed time t is unknown and not needed.',
    note: 'Squaring eliminates sign of v; determine physical direction from problem context.'
  },
  {
    id: 'f11',
    name: 'Kinematic 4: Average Velocity Displacement Relation',
    latex: 's = \\left(\\frac{u + v}{2}\\right)t',
    rawText: 's = ½(u + v)t',
    variables: [
      { symbol: 's', meaning: 'Displacement' },
      { symbol: 'u', meaning: 'Initial velocity' },
      { symbol: 'v', meaning: 'Final velocity' },
      { symbol: 't', meaning: 'Time elapsed' }
    ],
    whenToApply: 'When acceleration is constant, and acceleration a is neither given nor required.',
    note: 'Corresponds to area of a trapezoid under the v-t line.'
  },
  {
    id: 'f12',
    name: 'Displacement in the n-th Second',
    latex: 's_n = u + \\frac{a}{2}(2n - 1)',
    rawText: 's_n = u + a/2(2n - 1)',
    variables: [
      { symbol: 's_n', meaning: 'Displacement between t = (n-1) s and t = n s' },
      { symbol: 'u', meaning: 'Initial velocity' },
      { symbol: 'a', meaning: 'Constant acceleration' },
      { symbol: 'n', meaning: 'Specific second index (e.g. 5th second ⟹ n = 5)' }
    ],
    whenToApply: 'When distance or displacement in one specific second interval is asked.',
    note: 'Derived from s(n) - s(n-1). Dimensional homogeneity holds because the implied factor (1 s) is suppressed.'
  },
  {
    id: 'f13',
    name: 'Stopping Distance and Stopping Time',
    latex: 's_{\\text{stop}} = \\frac{u^2}{2a_{\\text{ret}}}, \\quad t_{\\text{stop}} = \\frac{u}{a_{\\text{ret}}}',
    rawText: 's_stop = u²/(2a), t_stop = u/a',
    variables: [
      { symbol: 'u', meaning: 'Initial speed before braking' },
      { symbol: 'a_{\\text{ret}}', meaning: 'Retarding acceleration (deceleration magnitude)' },
      { symbol: 's_{\\text{stop}}', meaning: 'Distance required to come to complete rest' },
      { symbol: 't_{\\text{stop}}', meaning: 'Time taken to come to complete rest' }
    ],
    whenToApply: 'Braking vehicle problems where final speed v = 0.',
    note: 'Notice s_stop ∝ u². Doubling speed quadruples braking distance.'
  },
  {
    id: 'f14',
    name: 'Vertical Free Fall Formulas (Upward Positive)',
    latex: 'H_{\\text{max}} = \\frac{u^2}{2g}, \\quad t_{\\text{up}} = \\frac{u}{g}, \\quad T_{\\text{total}} = \\frac{2u}{g}',
    rawText: 'H_max = u²/(2g), t_up = u/g, T_total = 2u/g',
    variables: [
      { symbol: 'u', meaning: 'Initial upward launch speed' },
      { symbol: 'g', meaning: 'Gravitational acceleration (9.8 or 10 m/s²)' },
      { symbol: 'H_{\\text{max}}', meaning: 'Maximum altitude above launch point' },
      { symbol: 'T_{\\text{total}}', meaning: 'Round-trip time of flight' }
    ],
    whenToApply: 'Objects thrown vertically upward in vacuum or negligible air drag.',
    note: 'At apex, velocity v = 0, but acceleration a = -g downward.'
  }
];

export const PYQ_DATA = [
  {
    id: 'pyq-ms-1',
    year: 'IAT 2024',
    topic: 'Instantaneous Velocity & Turning Points',
    question: 'A particle moves along the x-axis such that its position is given by x(t) = 2t³ - 9t² + 12t + 4 (in metres, with t in seconds). What is the total distance travelled by the particle between t = 0 s and t = 3 s?',
    options: ['9 m', '11 m', '13 m', '15 m'],
    correctIndex: 1,
    explanation: 'Step 1: Find velocity v(t) = dx/dt = 6t² - 18t + 12 = 6(t² - 3t + 2) = 6(t - 1)(t - 2).\nStep 2: Velocity is zero at turning points t = 1 s and t = 2 s.\nStep 3: Evaluate positions:\nx(0) = 4 m\nx(1) = 2(1) - 9(1) + 12(1) + 4 = 9 m\nx(2) = 2(8) - 9(4) + 12(2) + 4 = 16 - 36 + 24 + 4 = 8 m\nx(3) = 2(27) - 9(9) + 12(3) + 4 = 54 - 81 + 36 + 4 = 13 m.\nStep 4: Calculate distances in each segment:\nt = 0 to 1 s: |9 - 4| = 5 m\nt = 1 to 2 s: |8 - 9| = 1 m\nt = 2 to 3 s: |13 - 8| = 5 m\nTotal distance = 5 + 1 + 5 = 11 m. (Net displacement would only be 13 - 4 = 9 m!). Option B is correct.'
  },
  {
    id: 'pyq-ms-2',
    year: 'IAT 2023',
    topic: 'Velocity-Time Graph Area and Distance',
    question: 'The velocity-time graph of an object moving along a line consists of a triangle from t = 0 to t = 4 s reaching peak v = +10 m/s at t = 2 s, followed by an inverted triangle from t = 4 to t = 6 s reaching v = -6 m/s at t = 5 s. What are the net displacement and total distance travelled from t = 0 to t = 6 s?',
    options: [
      'Displacement = 14 m, Distance = 26 m',
      'Displacement = 26 m, Distance = 26 m',
      'Displacement = 14 m, Distance = 14 m',
      'Displacement = 20 m, Distance = 26 m'
    ],
    correctIndex: 0,
    explanation: 'Step 1: Area of positive region (t = 0 to 4 s): A₁ = ½ × base × height = ½ × 4 s × 10 m/s = +20 m.\nStep 2: Area of negative region (t = 4 to 6 s): A₂ = ½ × base × height = ½ × (6 - 4) s × (-6 m/s) = -6 m.\nStep 3: Net displacement = A₁ + A₂ = 20 + (-6) = +14 m.\nStep 4: Total distance = |A₁| + |A₂| = 20 + 6 = 26 m.\nOption A is correct.'
  },
  {
    id: 'pyq-ms-3',
    year: 'IAT 2022',
    topic: 'Stopping Distance Ratio',
    question: 'A car travelling at 72 km/h can be stopped by applying brakes over a distance of 40 m with constant deceleration. If the same car travels at 108 km/h, what is the minimum stopping distance under identical braking conditions?',
    options: ['60 m', '80 m', '90 m', '120 m'],
    correctIndex: 2,
    explanation: 'Step 1: Convert velocities to m/s:\nu₁ = 72 × (5/18) = 20 m/s.\nu₂ = 108 × (5/18) = 30 m/s.\nStep 2: Stopping distance formula with v = 0 and constant deceleration a: v² = u² - 2as ⟹ s = u² / (2a).\nStep 3: For identical braking deceleration, s ∝ u²:\ns₂ / s₁ = (u₂ / u₁)² = (30 / 20)² = (3/2)² = 9/4 = 2.25.\nStep 4: Calculate s₂ = 2.25 × s₁ = 2.25 × 40 m = 90 m. Option C is correct.'
  },
  {
    id: 'pyq-ms-4',
    year: 'IAT 2021',
    topic: 'Vertical Motion with Balloon Release',
    question: 'A hot-air balloon is ascending vertically at a constant speed of 10 m/s. When the balloon is at a height of 75 m above the ground, a stone is gently released from it. Taking g = 10 m/s², how much time does the stone take to hit the ground?',
    options: ['3 s', '5 s', '6 s', '7.5 s'],
    correctIndex: 1,
    explanation: 'Step 1: The stone shares the balloon\'s velocity at the instant of release: u = +10 m/s (upward).\nStep 2: Set origin at the release point (75 m above ground). Choose upward as positive.\nInitial velocity u = +10 m/s.\nAcceleration a = -g = -10 m/s².\nDisplacement when stone reaches ground: s = -75 m (since ground is 75 m below release point).\nStep 3: Apply s = ut + ½at²:\n-75 = 10t + ½(-10)t²\n-75 = 10t - 5t²\n5t² - 10t - 75 = 0\nDivide by 5: t² - 2t - 15 = 0.\nFactor: (t - 5)(t + 3) = 0.\nSince time must be positive, t = 5 s. Option B is correct.'
  },
  {
    id: 'pyq-ms-5',
    year: 'IAT 2020',
    topic: 'Two-Body Meeting Problem',
    question: 'Car A starts from rest at the origin with uniform acceleration a = 4 m/s². At the same instant, Car B is at x = 100 m travelling toward the right with constant speed v_B = 10 m/s. At what time t and position x does Car A overtake Car B?',
    options: [
      't = 10 s, x = 100 m',
      't = 10 s, x = 200 m',
      't = 20 s, x = 400 m',
      't = 5 s, x = 50 m'
    ],
    correctIndex: 1,
    explanation: 'Step 1: Write position functions of both cars starting at t = 0:\nFor Car A (starts from origin with u_A = 0, a_A = 4 m/s²):\nx_A(t) = 0 + 0 + ½(4)t² = 2t².\nFor Car B (starts at x_0 = 100 m with constant v_B = 10 m/s, a_B = 0):\nx_B(t) = 100 + 10t.\nStep 2: Overtake occurs when positions are equal: x_A(t) = x_B(t):\n2t² = 100 + 10t ⟹ 2t² - 10t - 100 = 0 ⟹ t² - 5t - 50 = 0.\nStep 3: Factor the quadratic equation:\n(t - 10)(t + 5) = 0 ⟹ t = 10 s (since time t > 0).\nStep 4: Find the position of overtake:\nx = 2(10)² = 200 m (or x_B = 100 + 10(10) = 200 m).\nCar A overtakes Car B at t = 10 s and position x = 200 m. Option B is correct.'
  }
];
