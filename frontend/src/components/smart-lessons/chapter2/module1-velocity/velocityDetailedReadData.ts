/**
 * Data and Solved Examples for Module 1: Instantaneous Velocity and Speed
 * Formatted with complete step-by-step solutions for Detailed Read instructional teaching.
 */

export interface VelocitySolvedExample {
  id: string;
  number: number;
  title: string;
  category: 'Distance & Displacement' | 'Average Velocity & Speed' | 'Instantaneous Velocity' | 'Graph Analysis';
  difficulty: 'Easy' | 'Medium' | 'IAT Standard';
  problemStatement: string;
  physicalAssumptions: string[];
  governingFormula: string;
  formulaLatex: string;
  steps: {
    stepNumber: number;
    title: string;
    detail: string;
    mathExpression?: string;
  }[];
  finalResult: {
    value: string;
    unit: string;
    interpretation: string;
  };
  examTrapInsight: string;
  isCore: boolean; // 4 core (visible), 2 expandable
}

export const VELOCITY_SOLVED_EXAMPLES: VelocitySolvedExample[] = [
  // ── Example 1 (Core Visible): Multi-Stage Trajectory with Reversals
  {
    id: 'vel-ex-1',
    number: 1,
    title: 'Multi-Stage Trajectory with Direction Reversals Across the Coordinate Origin',
    category: 'Distance & Displacement',
    difficulty: 'Medium',
    problemStatement: 'A planetary exploration rover moves along a straight calibrated line on the Martian surface. It starts from an initial waypoint at x₁ = -15.0 m, travels in the positive direction past the base station origin (x = 0) to a rock outcrop at x₂ = +25.0 m. It then reverses direction and retreats leftward to an antenna site at x₃ = -10.0 m, and finally turns forward to conclude its run at x₄ = +5.0 m. Determine:\n(a) The total path length (distance) traversed across all three legs of travel,\n(b) The net displacement vector of the rover, and\n(c) The ratio of the magnitude of displacement to total distance (|Δx| / d).',
    physicalAssumptions: [
      'Motion is strictly one-dimensional along the calibrated x-axis',
      'The base station is designated as the origin (x = 0 m)',
      'Waypoints: x₁ = -15.0 m, x₂ = +25.0 m, x₃ = -10.0 m, x₄ = +5.0 m',
      'Positive x points eastward; negative x points westward'
    ],
    governingFormula: 'd = \\sum |\\Delta x_i|, \\quad \\Delta x = x_{\\text{final}} - x_{\\text{initial}}',
    formulaLatex: 'd = |x_2 - x_1| + |x_3 - x_2| + |x_4 - x_3|, \\quad \\Delta x = x_4 - x_1',
    steps: [
      {
        stepNumber: 1,
        title: 'Compute Distance for Leg 1 (x₁ = -15.0 m → x₂ = +25.0 m)',
        detail: 'The rover moves in the positive direction from west to east across the origin:',
        mathExpression: 'd_1 = |x_2 - x_1| = |+25.0\\text{ m} - (-15.0\\text{ m})| = |+40.0\\text{ m}| = 40.0\\text{ m}'
      },
      {
        stepNumber: 2,
        title: 'Compute Distance for Leg 2 (x₂ = +25.0 m → x₃ = -10.0 m)',
        detail: 'The rover reverses direction and moves westward back past the origin:',
        mathExpression: 'd_2 = |x_3 - x_2| = |-10.0\\text{ m} - (+25.0\\text{ m})| = |-35.0\\text{ m}| = 35.0\\text{ m}'
      },
      {
        stepNumber: 3,
        title: 'Compute Distance for Leg 3 (x₃ = -10.0 m → x₄ = +5.0 m)',
        detail: 'The rover turns eastward again toward the final waypoint:',
        mathExpression: 'd_3 = |x_4 - x_3| = |+5.0\\text{ m} - (-10.0\\text{ m})| = |+15.0\\text{ m}| = 15.0\\text{ m}'
      },
      {
        stepNumber: 4,
        title: 'Calculate Total Distance Traversed',
        detail: 'Sum the scalar lengths of all three continuous legs:',
        mathExpression: 'd_{\\text{total}} = d_1 + d_2 + d_3 = 40.0\\text{ m} + 35.0\\text{ m} + 15.0\\text{ m} = 90.0\\text{ m}'
      },
      {
        stepNumber: 5,
        title: 'Evaluate the Net Displacement Vector',
        detail: 'Displacement depends solely on the initial and final endpoints, independent of intermediate reversals:',
        mathExpression: '\\Delta x = x_{\\text{final}} - x_{\\text{initial}} = x_4 - x_1 = +5.0\\text{ m} - (-15.0\\text{ m}) = +20.0\\text{ m}'
      },
      {
        stepNumber: 6,
        title: 'Evaluate Efficiency Ratio (|Δx| / d)',
        detail: 'Compute the fraction of ground covered that yielded net position change:',
        mathExpression: '\\frac{|\\Delta x|}{d} = \\frac{20.0\\text{ m}}{90.0\\text{ m}} = \\frac{2}{9} \\approx 0.222 \\quad (22.2\\%)'
      }
    ],
    finalResult: {
      value: 'd = 90.0 m, Δx = +20.0 m',
      unit: '',
      interpretation: 'The rover traversed 90.0 m of total ground, but achieved a net displacement of only +20.0 m eastward (net progress was only 22.2% of total path length).'
    },
    examTrapInsight: 'Exam Trap: Never confuse displacement with distance. Intermediate turnarounds add to distance but cancel in displacement. Always compute displacement as (x_final - x_initial).',
    isCore: true
  },

  // ── Example 2 (Core Visible): Average Speed vs Average Velocity in a Round Journey
  {
    id: 'vel-ex-2',
    number: 2,
    title: 'Average Speed vs Average Velocity for a Journey with Unequal Speeds',
    category: 'Average Velocity & Speed',
    difficulty: 'Medium',
    problemStatement: 'A research vehicle travels from point A to point B (distance D = 120 km) at a constant speed of v₁ = 60 km/h, and returns from B back to A along the same route at a constant speed of v₂ = 40 km/h. Find: (a) The average speed for the entire round trip, and (b) The magnitude of the average velocity for the entire round trip.',
    physicalAssumptions: [
      'Forward trip distance: d₁ = D = 120 km with v₁ = 60 km/h',
      'Return trip distance: d₂ = D = 120 km with v₂ = 40 km/h',
      'Overall displacement is zero since initial position equals final position'
    ],
    governingFormula: 'v_{\\text{avg,speed}} = \\frac{d_{\\text{total}}}{t_1 + t_2}, \\quad v_{\\text{avg}} = \\frac{\\Delta x_{\\text{net}}}{\\Delta t}',
    formulaLatex: 'v_{\\text{avg,speed}} = \\frac{2D}{\\frac{D}{v_1} + \\frac{D}{v_2}} = \\frac{2 v_1 v_2}{v_1 + v_2}',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Time for Forward Journey (A → B)',
        detail: 'Time elapsed during the outward leg:',
        mathExpression: 't_1 = \\frac{D}{v_1} = \\frac{120\\text{ km}}{60\\text{ km/h}} = 2.0\\text{ hours}'
      },
      {
        stepNumber: 2,
        title: 'Calculate Time for Return Journey (B → A)',
        detail: 'Time elapsed during the slower return leg:',
        mathExpression: 't_2 = \\frac{D}{v_2} = \\frac{120\\text{ km}}{40\\text{ km/h}} = 3.0\\text{ hours}'
      },
      {
        stepNumber: 3,
        title: 'Compute Average Speed (Harmonic Mean Form)',
        detail: 'Total distance divided by total time elapsed:',
        mathExpression: 'v_{\\text{avg,speed}} = \\frac{120 + 120}{2.0 + 3.0} = \\frac{240\\text{ km}}{5.0\\text{ h}} = 48.0\\text{ km/h}'
      },
      {
        stepNumber: 4,
        title: 'Compute Average Velocity',
        detail: 'The car returns to the starting point A, so net displacement is zero:',
        mathExpression: 'v_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t} = \\frac{0\\text{ km}}{5.0\\text{ h}} = 0\\text{ km/h}'
      }
    ],
    finalResult: {
      value: 'Average Speed = 48.0 km/h; Average Velocity = 0 km/h',
      unit: 'km/h',
      interpretation: 'Notice that the average speed (48 km/h) is the harmonic mean of 60 and 40, NOT the arithmetic mean (which would be 50 km/h). The vehicle spends more time traveling at the slower speed.'
    },
    examTrapInsight: 'Major IAT Trap: Students frequently average 60 and 40 to write 50 km/h! The arithmetic mean (v₁ + v₂)/2 is valid ONLY when time intervals are equal, NOT when distances are equal.',
    isCore: true
  },

  // ── Example 3 (Core Visible): Instantaneous Velocity from Calculus
  {
    id: 'vel-ex-3',
    number: 3,
    title: 'Deducing Instantaneous Velocity from a Time-Dependent Position Function',
    category: 'Instantaneous Velocity',
    difficulty: 'Easy',
    problemStatement: 'The position of a laboratory cart on a linear track is described by the equation x(t) = 3t² + 2t + 1, where x is in metres and t is in seconds. (a) Derive the general expression for instantaneous velocity v(t). (b) Determine the velocity at t = 0 s and t = 3.0 s. (c) Calculate the average velocity between t = 0 s and t = 3.0 s and compare it with the instantaneous velocity at the midpoint of time.',
    physicalAssumptions: [
      'x(t) is continuously differentiable with respect to time',
      'x is in metres, t is in seconds'
    ],
    governingFormula: 'v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(3t^2 + 2t + 1)',
    formulaLatex: 'v(t) = 6t + 2',
    steps: [
      {
        stepNumber: 1,
        title: 'Differentiate Position Function to Find v(t)',
        detail: 'Apply power rule of differentiation d/dt(tⁿ) = n·tⁿ⁻¹:',
        mathExpression: 'v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(3t^2) + \\frac{d}{dt}(2t) + \\frac{d}{dt}(1) = 6t + 2\\text{ m/s}'
      },
      {
        stepNumber: 2,
        title: 'Evaluate Instantaneous Velocity at t = 0 s and t = 3.0 s',
        detail: 'Substitute the specific time values into the derivative expression:',
        mathExpression: 'v(0) = 6(0) + 2 = +2.0\\text{ m/s}, \\quad v(3) = 6(3) + 2 = 18 + 2 = +20.0\\text{ m/s}'
      },
      {
        stepNumber: 3,
        title: 'Calculate Average Velocity Between t = 0 and t = 3.0 s',
        detail: 'Find positions at endpoints: x(0) = 1.0 m, x(3) = 3(9) + 2(3) + 1 = 34.0 m:',
        mathExpression: 'v_{\\text{avg}} = \\frac{x(3) - x(0)}{3 - 0} = \\frac{34.0 - 1.0}{3.0} = \\frac{33.0}{3.0} = 11.0\\text{ m/s}'
      },
      {
        stepNumber: 4,
        title: 'Evaluate Instantaneous Velocity at Time Midpoint t = 1.5 s',
        detail: 'Substitute midpoint time t = 1.5 s into v(t) = 6t + 2:',
        mathExpression: 'v(1.5) = 6(1.5) + 2 = 9.0 + 2 = 11.0\\text{ m/s}'
      }
    ],
    finalResult: {
      value: 'v(t) = 6t + 2 m/s; v(3) = 20.0 m/s; v_avg = 11.0 m/s = v(1.5 s)',
      unit: 'm/s',
      interpretation: 'For any motion with uniform acceleration (quadratic position function x(t)), the average velocity over any interval equals the instantaneous velocity at the exact midpoint in time.'
    },
    examTrapInsight: 'Key Insight: Notice that v(0) = +2 m/s is the initial velocity (u), and the constant 1 in x(t) is the initial position x₀ at t = 0.',
    isCore: true
  },

  // ── Example 4 (Core Visible): Velocity from the Slope of an x-t Graph
  {
    id: 'vel-ex-4',
    number: 4,
    title: 'Extracting Instantaneous and Average Velocity from an x–t Graph Segment',
    category: 'Graph Analysis',
    difficulty: 'Medium',
    problemStatement: 'The position-time graph of a cyclist consists of three linear segments: (1) from t = 0 to 4 s, position changes from 0 to 20 m; (2) from t = 4 to 8 s, position remains steady at 20 m; (3) from t = 8 to 10 s, position drops from 20 m to 0 m. Determine the velocity during each segment and sketch the qualitative motion.',
    physicalAssumptions: [
      'Each segment is linear, meaning velocity is constant during that segment',
      'Slope of line segment = Δx / Δt = velocity'
    ],
    governingFormula: 'v = \\text{slope} = \\frac{x_2 - x_1}{t_2 - t_1}',
    formulaLatex: 'v_1 = \\frac{20 - 0}{4 - 0}, \\quad v_2 = \\frac{20 - 20}{8 - 4}, \\quad v_3 = \\frac{0 - 20}{10 - 8}',
    steps: [
      {
        stepNumber: 1,
        title: 'Segment 1 (t = 0 to 4 s): Positive Constant Velocity',
        detail: 'The graph is an upward-sloping straight line:',
        mathExpression: 'v_1 = \\frac{20\\text{ m} - 0\\text{ m}}{4\\text{ s} - 0\\text{ s}} = +5.0\\text{ m/s}'
      },
      {
        stepNumber: 2,
        title: 'Segment 2 (t = 4 to 8 s): Stationary (Zero Velocity)',
        detail: 'The line is horizontal (zero slope), meaning the cyclist is at rest at x = 20 m:',
        mathExpression: 'v_2 = \\frac{20\\text{ m} - 20\\text{ m}}{8\\text{ s} - 4\\text{ s}} = 0\\text{ m/s}'
      },
      {
        stepNumber: 3,
        title: 'Segment 3 (t = 8 to 10 s): Negative Constant Velocity',
        detail: 'The line slopes downward, indicating leftward motion back to the origin:',
        mathExpression: 'v_3 = \\frac{0\\text{ m} - 20\\text{ m}}{10\\text{ s} - 8\\text{ s}} = \\frac{-20\\text{ m}}{2\\text{ s}} = -10.0\\text{ m/s}'
      }
    ],
    finalResult: {
      value: 'v₁ = +5.0 m/s; v₂ = 0 m/s; v₃ = -10.0 m/s',
      unit: 'm/s',
      interpretation: 'In segment 3, the cyclist travels back toward origin twice as fast (speed = 10 m/s) as in segment 1 (speed = 5 m/s).'
    },
    examTrapInsight: 'Exam Insight: Downward slope does NOT mean decelerating! In segment 3, the slope is constant (-10 m/s), so acceleration is zero. The negative sign signifies direction toward the origin.',
    isCore: true
  },

  // ── Example 5 (Expandable): Finding Turning Point and Total Distance
  {
    id: 'vel-ex-5',
    number: 5,
    title: 'Finding the Reversal Instant and Total Distance Travelled',
    category: 'Instantaneous Velocity',
    difficulty: 'IAT Standard',
    problemStatement: 'A particle moves along a straight line according to x(t) = t³ - 6t² + 9t + 2 (in metres, t in seconds). Determine: (a) The instants when the particle momentarily comes to rest, (b) The position at each reversal, and (c) The total distance travelled between t = 0 and t = 4 s.',
    physicalAssumptions: [
      'Momentary rest (turning point) occurs when instantaneous velocity v(t) = dx/dt = 0'
    ],
    governingFormula: 'v(t) = \\frac{dx}{dt} = 0 \\implies \\text{Solve for turning points } t_i',
    formulaLatex: 'v(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3) = 0',
    steps: [
      {
        stepNumber: 1,
        title: 'Find Velocity and Set to Zero',
        detail: 'Differentiate x(t) and solve the quadratic equation:',
        mathExpression: 'v(t) = 3t^2 - 12t + 9 = 3(t^2 - 4t + 3) = 3(t - 1)(t - 3) = 0'
      },
      {
        stepNumber: 2,
        title: 'Identify Turning Points',
        detail: 'The velocity is zero at two distinct instants: t₁ = 1.0 s and t₂ = 3.0 s.',
        mathExpression: 't_1 = 1.0\\text{ s}, \\quad t_2 = 3.0\\text{ s}'
      },
      {
        stepNumber: 3,
        title: 'Calculate Positions at Key Instants (0 s, 1 s, 3 s, 4 s)',
        detail: 'Substitute each time into x(t) = t³ - 6t² + 9t + 2:',
        mathExpression: 'x(0) = 2\\text{ m}, \\quad x(1) = 6\\text{ m}, \\quad x(3) = 2\\text{ m}, \\quad x(4) = 6\\text{ m}'
      },
      {
        stepNumber: 4,
        title: 'Sum Path Lengths in Monotonic Sub-Intervals',
        detail: 'From 0 to 1 s: |6 - 2| = 4 m. From 1 to 3 s: |2 - 6| = 4 m. From 3 to 4 s: |6 - 2| = 4 m:',
        mathExpression: 'd_{\\text{total}} = |x(1) - x(0)| + |x(3) - x(1)| + |x(4) - x(3)| = 4 + 4 + 4 = 12.0\\text{ m}'
      }
    ],
    finalResult: {
      value: 'Rest at t = 1 s and 3 s; Total Distance = 12.0 m; Net Displacement = +4.0 m',
      unit: 'm',
      interpretation: 'The particle oscillated forward to 6 m, back to 2 m, and forward to 6 m. Net displacement is x(4) - x(0) = 4 m, while total distance is 12 m.'
    },
    examTrapInsight: 'High-Yield IAT Trap: If you simply plug t = 4 into x(t) and calculate x(4) - x(0) = 6 - 2 = 4 m, you get DISPLACEMENT, not distance! Whenever asked for distance, you MUST identify all turning points where v = 0.',
    isCore: false
  },

  // ── Example 6 (Expandable): Instantaneous Speed from Velocity
  {
    id: 'vel-ex-6',
    number: 6,
    title: 'Comparing Velocity and Instantaneous Speed with Sign Changes',
    category: 'Instantaneous Velocity',
    difficulty: 'Medium',
    problemStatement: 'The velocity of an automated drone moving along a guidance wire is given by v(t) = 8.0 - 4.0t (in m/s). (a) Find the velocity and instantaneous speed at t = 1.0 s, t = 2.0 s, and t = 3.0 s. (b) Describe the physical motion across this time span.',
    physicalAssumptions: [
      'Positive direction is along the forward guidance wire (+x)',
      'Speed is the magnitude of velocity: speed = |v(t)|'
    ],
    governingFormula: '\\text{Speed} = |v(t)| = |8.0 - 4.0t|',
    formulaLatex: 'v(t) = 8.0 - 4.0t, \\quad \\text{Speed} = |v(t)|',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate at t = 1.0 s (Forward Decelerating)',
        detail: 'Velocity is positive, meaning forward motion:',
        mathExpression: 'v(1) = 8.0 - 4.0(1) = +4.0\\text{ m/s}, \\quad \\text{Speed} = |+4.0| = 4.0\\text{ m/s}'
      },
      {
        stepNumber: 2,
        title: 'Evaluate at t = 2.0 s (Momentary Rest / Reversal)',
        detail: 'Velocity drops to zero:',
        mathExpression: 'v(2) = 8.0 - 4.0(2) = 0.0\\text{ m/s}, \\quad \\text{Speed} = |0.0| = 0.0\\text{ m/s}'
      },
      {
        stepNumber: 3,
        title: 'Evaluate at t = 3.0 s (Backward Accelerating)',
        detail: 'Velocity is negative, but speed is strictly positive:',
        mathExpression: 'v(3) = 8.0 - 4.0(3) = -4.0\\text{ m/s}, \\quad \\text{Speed} = |-4.0| = 4.0\\text{ m/s}'
      }
    ],
    finalResult: {
      value: 'At t = 3 s: Velocity = -4.0 m/s; Speed = 4.0 m/s',
      unit: 'm/s',
      interpretation: 'At t = 1 s and t = 3 s, the drone has identical speed (4.0 m/s), but opposite velocities (+4 m/s vs -4 m/s). Speed tells how fast it moves; velocity tells both how fast and in which direction.'
    },
    examTrapInsight: 'Exam Trap: Speed cannot be negative! Never report speed as -4 m/s. The speedometer reading is always positive.',
    isCore: false
  }
];

export const VELOCITY_REVISION_SUMMARY = {
  keyTakeaways: [
    {
      title: 'Position & Coordinate Frame',
      content: 'Position x(t) specifies coordinate relative to an origin. Its sign (+ or -) indicates which side of origin the body is located.'
    },
    {
      title: 'Distance vs Displacement',
      content: 'Distance d ≥ 0 is total path length; Displacement Δx = x₂ - x₁ is vector change in position. Always |Δx| ≤ d.'
    },
    {
      title: 'Average Speed vs Velocity',
      content: 'Average speed = d_total / Δt; Average velocity v_avg = Δx / Δt. In a closed loop trip, v_avg = 0 while speed > 0.'
    },
    {
      title: 'Instantaneous Velocity',
      content: 'v(t) = dx/dt = lim(Δt→0) Δx/Δt. Represents the exact slope of tangent to the position-time curve.'
    },
    {
      title: 'Instantaneous Speed',
      content: 'Instantaneous speed = |v(t)| = |dx/dt|. Always non-negative. Speed has magnitude only; velocity has magnitude and sign.'
    },
    {
      title: 'x–t Graph Interpretations',
      content: 'Upward slope ⟹ v > 0 (moving right); Horizontal line ⟹ v = 0 (at rest); Downward slope ⟹ v < 0 (moving left).'
    }
  ],
  rapidCheatSheet: [
    { quantity: 'Position', symbol: 'x(t)', type: 'Signed 1D Vector', formula: 'Coordinate relative to origin', unit: 'm' },
    { quantity: 'Displacement', symbol: 'Δx', type: 'Signed 1D Vector', formula: 'x₂ - x₁', unit: 'm' },
    { quantity: 'Distance', symbol: 'd', type: 'Scalar (always ≥ 0)', formula: '∑ |Δx_i| along path', unit: 'm' },
    { quantity: 'Average Velocity', symbol: 'v_avg', type: 'Signed 1D Vector', formula: 'Δx / Δt', unit: 'm/s' },
    { quantity: 'Average Speed', symbol: 'v_speed', type: 'Scalar (always ≥ 0)', formula: 'd_total / Δt', unit: 'm/s' },
    { quantity: 'Instantaneous Velocity', symbol: 'v(t)', type: 'Signed 1D Vector', formula: 'dx/dt (tangent slope)', unit: 'm/s' },
    { quantity: 'Instantaneous Speed', symbol: '|v(t)|', type: 'Scalar (always ≥ 0)', formula: '|dx/dt|', unit: 'm/s' }
  ]
};
