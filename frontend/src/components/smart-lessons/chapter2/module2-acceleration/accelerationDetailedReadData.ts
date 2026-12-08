/**
 * Data and Solved Examples for Module 2: Acceleration
 * Formatted with complete step-by-step solutions for Detailed Read instructional teaching.
 */

export interface AccelerationSolvedExample {
  id: string;
  number: number;
  title: string;
  category: 'Average Acceleration' | 'Instantaneous Acceleration' | 'Sign Analysis' | 'Graph Analysis';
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

export const ACCELERATION_SOLVED_EXAMPLES: AccelerationSolvedExample[] = [
  // ── Example 1 (Core Visible): Average Acceleration Calculation
  {
    id: 'acc-ex-1',
    number: 1,
    title: 'Calculating Average Acceleration Across Finite Time Intervals',
    category: 'Average Acceleration',
    difficulty: 'Easy',
    problemStatement: 'A sports car accelerates along a straight test track. At t₁ = 2.0 s, its speedometer reads v₁ = +10.0 m/s. At t₂ = 7.0 s, its speedometer reads v₂ = +25.0 m/s. (a) Compute the average acceleration a_avg over this 5.0 s interval. (b) If the driver then slams the brakes, bringing the car from +25.0 m/s to a complete halt in 2.5 s, find the average braking acceleration.',
    physicalAssumptions: [
      'Motion is strictly one-dimensional along the positive x-axis',
      'Acceleration is averaged over the given finite time duration Δt'
    ],
    governingFormula: 'a_{\\text{avg}} = \\frac{\\Delta v}{\\Delta t} = \\frac{v_2 - v_1}{t_2 - t_1}',
    formulaLatex: 'a_{\\text{avg}} = \\frac{v_2 - v_1}{t_2 - t_1}',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Average Acceleration for Acceleration Leg (t = 2 to 7 s)',
        detail: 'Compute Δv and Δt:',
        mathExpression: 'a_{\\text{avg,1}} = \\frac{+25.0\\text{ m/s} - (+10.0\\text{ m/s})}{7.0\\text{ s} - 2.0\\text{ s}} = \\frac{+15.0\\text{ m/s}}{5.0\\text{ s}} = +3.0\\text{ m/s}^2'
      },
      {
        stepNumber: 2,
        title: 'Calculate Average Acceleration for Braking Leg (Stop in 2.5 s)',
        detail: 'Initial velocity is +25.0 m/s, final velocity is 0 m/s:',
        mathExpression: 'a_{\\text{avg,2}} = \\frac{0\\text{ m/s} - (+25.0\\text{ m/s})}{2.5\\text{ s}} = \\frac{-25.0\\text{ m/s}}{2.5\\text{ s}} = -10.0\\text{ m/s}^2'
      }
    ],
    finalResult: {
      value: 'a_avg,1 = +3.0 m/s²; a_avg,2 = -10.0 m/s²',
      unit: 'm/s²',
      interpretation: 'In the first leg, velocity and acceleration have identical positive signs, so the car speeds up. In the second leg, velocity is positive while acceleration is negative, so the car slows down.'
    },
    examTrapInsight: 'Exam Trap: Always remember Δv = v_final - v_initial. A common error is subtracting final from initial, which produces an incorrect sign.',
    isCore: true
  },

  // ── Example 2 (Core Visible): Instantaneous Acceleration from v(t)
  {
    id: 'acc-ex-2',
    number: 2,
    title: 'Evaluating Instantaneous Acceleration from a Velocity Function',
    category: 'Instantaneous Acceleration',
    difficulty: 'Easy',
    problemStatement: 'The velocity of an electric locomotive traveling on a straight rail is given by v(t) = 4t² + 3t (in m/s, with t in seconds). (a) Derive the expression for the instantaneous acceleration a(t). (b) Calculate the acceleration at t = 0 s and t = 2.0 s. (c) Determine the average acceleration between t = 0 s and t = 2.0 s and compare with a(t).',
    physicalAssumptions: [
      'Velocity function v(t) is continuously differentiable with respect to time',
      'Acceleration is the derivative: a(t) = dv/dt'
    ],
    governingFormula: 'a(t) = \\frac{dv}{dt} = \\frac{d}{dt}(4t^2 + 3t) = 8t + 3',
    formulaLatex: 'a(t) = 8t + 3',
    steps: [
      {
        stepNumber: 1,
        title: 'Differentiate Velocity Function to Find a(t)',
        detail: 'Apply power rule d/dt(tⁿ) = n·tⁿ⁻¹ to each term:',
        mathExpression: 'a(t) = \\frac{dv}{dt} = \\frac{d}{dt}(4t^2) + \\frac{d}{dt}(3t) = 8t + 3\\text{ m/s}^2'
      },
      {
        stepNumber: 2,
        title: 'Evaluate Instantaneous Acceleration at t = 0 s and t = 2.0 s',
        detail: 'Substitute time values into a(t) = 8t + 3:',
        mathExpression: 'a(0) = 8(0) + 3 = +3.0\\text{ m/s}^2, \\quad a(2) = 8(2) + 3 = 16 + 3 = +19.0\\text{ m/s}^2'
      },
      {
        stepNumber: 3,
        title: 'Calculate Average Acceleration Between t = 0 and t = 2.0 s',
        detail: 'Find velocities at boundaries: v(0) = 0 m/s; v(2) = 4(4) + 3(2) = 22 m/s:',
        mathExpression: 'a_{\\text{avg}} = \\frac{v(2) - v(0)}{2.0 - 0} = \\frac{22.0 - 0}{2.0} = 11.0\\text{ m/s}^2'
      }
    ],
    finalResult: {
      value: 'a(t) = 8t + 3 m/s²; a(2) = 19.0 m/s²; a_avg = 11.0 m/s²',
      unit: 'm/s²',
      interpretation: 'Because acceleration depends linearly on time (a = 8t + 3), this is NON-UNIFORM acceleration. Notice that a_avg = 11 m/s² is exactly the value of instantaneous acceleration at midpoint t = 1.0 s: a(1) = 8(1) + 3 = 11 m/s².'
    },
    examTrapInsight: 'Important Check: Notice that at t = 0, the locomotive has zero velocity (v(0) = 0), yet its acceleration is non-zero (a(0) = 3 m/s²). An object can start from rest with an instantaneous acceleration!',
    isCore: true
  },

  // ── Example 3 (Core Visible): Negative Velocity and Negative Acceleration (Speeding Up!)
  {
    id: 'acc-ex-3',
    number: 3,
    title: 'Motion with Negative Velocity and Negative Acceleration (Speeding Up Leftward)',
    category: 'Sign Analysis',
    difficulty: 'Medium',
    problemStatement: 'A particle moves along the x-axis with an initial velocity of u = -12.0 m/s (moving leftward). It experiences a constant acceleration of a = -3.0 m/s². (a) What is its velocity after t = 4.0 s? (b) What is its instantaneous speed at t = 0 s and t = 4.0 s? (c) Did the particle speed up or slow down during this interval?',
    physicalAssumptions: [
      'Rightward is chosen as positive (+x); leftward is negative (-x)',
      'Acceleration is constant: a = -3.0 m/s²'
    ],
    governingFormula: 'v = u + at, \\quad \\text{Speed} = |v|',
    formulaLatex: 'v = -12.0 + (-3.0)t',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Final Velocity at t = 4.0 s',
        detail: 'Substitute u = -12.0 m/s, a = -3.0 m/s², and t = 4.0 s:',
        mathExpression: 'v = -12.0\\text{ m/s} + (-3.0\\text{ m/s}^2)(4.0\\text{ s}) = -12.0 - 12.0 = -24.0\\text{ m/s}'
      },
      {
        stepNumber: 2,
        title: 'Compare Instantaneous Speeds (Magnitudes)',
        detail: 'Speed is the scalar magnitude of velocity:',
        mathExpression: '\\text{Speed}_0 = |-12.0\\text{ m/s}| = 12.0\\text{ m/s}, \\quad \\text{Speed}_4 = |-24.0\\text{ m/s}| = 24.0\\text{ m/s}'
      },
      {
        stepNumber: 3,
        title: 'Assess Speeding Up vs Slowing Down',
        detail: 'Compute the sign of the product v · a at all times:',
        mathExpression: 'v \\cdot a = (-12.0) \\times (-3.0) = +36.0 > 0 \\implies \\text{Speed INCREASES!}'
      }
    ],
    finalResult: {
      value: 'v = -24.0 m/s; Speed increases from 12.0 m/s to 24.0 m/s',
      unit: 'm/s',
      interpretation: 'Even though the acceleration is negative (-3 m/s²), the particle is SPEEDING UP because velocity is also negative. Negative acceleration means an acceleration directed leftward.'
    },
    examTrapInsight: 'CRITICAL CONCEPTUAL TRAP: Negative acceleration DOES NOT mean slowing down! Deceleration occurs if and only if v and a have OPPOSITE signs (v · a < 0). Here v · a > 0, so the body accelerates in the negative direction.',
    isCore: true
  },

  // ── Example 4 (Core Visible): Acceleration and Displacement from a v-t Graph
  {
    id: 'acc-ex-4',
    number: 4,
    title: 'Extracting Acceleration from Slope and Displacement from Area on a v–t Graph',
    category: 'Graph Analysis',
    difficulty: 'Medium',
    problemStatement: 'A particle starts from rest at the origin. Its velocity-time graph has three segments: (1) t = 0 to 4 s: linear rise from v = 0 to +12 m/s; (2) t = 4 to 8 s: horizontal line at v = +12 m/s; (3) t = 8 to 12 s: linear drop from v = +12 m/s to 0 m/s. Find: (a) Acceleration in each segment, and (b) Total displacement travelled in 12 s.',
    physicalAssumptions: [
      'Slope of v-t line = acceleration',
      'Area under v-t graph = net displacement'
    ],
    governingFormula: 'a = \\frac{\\Delta v}{\\Delta t}, \\quad \\Delta x = \\text{Area under } v(t)',
    formulaLatex: 'a = \\text{slope}, \\quad s = \\text{Area of trapezoid}',
    steps: [
      {
        stepNumber: 1,
        title: 'Compute Acceleration for Each Segment',
        detail: 'Calculate slopes for the three intervals:',
        mathExpression: 'a_1 = \\frac{12 - 0}{4 - 0} = +3.0\\text{ m/s}^2, \\quad a_2 = \\frac{12 - 12}{8 - 4} = 0\\text{ m/s}^2, \\quad a_3 = \\frac{0 - 12}{12 - 8} = -3.0\\text{ m/s}^2'
      },
      {
        stepNumber: 2,
        title: 'Compute Displacement via Geometric Trapezoid Area',
        detail: 'The graph forms a symmetrical trapezoid with parallel sides 12 s and (8 - 4) = 4 s, and height 12 m/s:',
        mathExpression: 's = \\frac{1}{2}(b_1 + b_2) \\times h = \\frac{1}{2}(12\\text{ s} + 4\\text{ s}) \\times 12\\text{ m/s} = \\frac{1}{2}(16) \\times 12 = 96.0\\text{ m}'
      }
    ],
    finalResult: {
      value: 'a₁ = +3.0 m/s²; a₂ = 0 m/s²; a₃ = -3.0 m/s²; Displacement = 96.0 m',
      unit: 'm',
      interpretation: 'The particle speeds up uniformly at 3 m/s² for 4 s (covering 24 m), cruises at 12 m/s for 4 s (covering 48 m), and brakes symmetrically at -3 m/s² for 4 s (covering 24 m). Total displacement is 24 + 48 + 24 = 96 m.'
    },
    examTrapInsight: 'Exam Tip: You can calculate the area as individual geometric shapes (Triangle + Rectangle + Triangle) or directly via the trapezoid formula ½(b₁ + b₂)h. Both yield identical results.',
    isCore: true
  },

  // ── Example 5 (Expandable): Finding Acceleration from Position Function
  {
    id: 'acc-ex-5',
    number: 5,
    title: 'Finding When Acceleration Vanishes from a Cubic Position Function',
    category: 'Instantaneous Acceleration',
    difficulty: 'IAT Standard',
    problemStatement: 'The position of a particle on the x-axis is given by x(t) = 2t³ - 9t² + 12t - 4 (with x in metres and t in seconds). Find: (a) The velocity function v(t), (b) The acceleration function a(t), (c) The instant of time when acceleration is zero, and (d) The velocity of the particle at that zero-acceleration instant.',
    physicalAssumptions: [
      'Velocity is the first derivative: v(t) = dx/dt',
      'Acceleration is the second derivative: a(t) = d²x/dt²'
    ],
    governingFormula: 'v(t) = \\frac{dx}{dt}, \\quad a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}',
    formulaLatex: 'a(t) = 12t - 18',
    steps: [
      {
        stepNumber: 1,
        title: 'First Derivative: Velocity v(t)',
        detail: 'Differentiate x(t) with respect to time:',
        mathExpression: 'v(t) = \\frac{dx}{dt} = \\frac{d}{dt}(2t^3 - 9t^2 + 12t - 4) = 6t^2 - 18t + 12\\text{ m/s}'
      },
      {
        stepNumber: 2,
        title: 'Second Derivative: Acceleration a(t)',
        detail: 'Differentiate v(t) with respect to time:',
        mathExpression: 'a(t) = \\frac{dv}{dt} = \\frac{d}{dt}(6t^2 - 18t + 12) = 12t - 18\\text{ m/s}^2'
      },
      {
        stepNumber: 3,
        title: 'Find Instant When Acceleration Vanishes (a = 0)',
        detail: 'Set a(t) = 0 and solve for t:',
        mathExpression: '12t - 18 = 0 \\implies 12t = 18 \\implies t = \\frac{18}{12} = 1.5\\text{ s}'
      },
      {
        stepNumber: 4,
        title: 'Compute Velocity at t = 1.5 s',
        detail: 'Substitute t = 1.5 into v(t) = 6t² - 18t + 12:',
        mathExpression: 'v(1.5) = 6(1.5)^2 - 18(1.5) + 12 = 6(2.25) - 27 + 12 = 13.5 - 27 + 12 = -1.5\\text{ m/s}'
      }
    ],
    finalResult: {
      value: 'a = 0 at t = 1.5 s; v(1.5) = -1.5 m/s',
      unit: 'm/s',
      interpretation: 'At t = 1.5 s, the object is momentarily moving with a constant rate of -1.5 m/s. This point is an inflection point of the x-t curve where curvature switches from concave down to concave up.'
    },
    examTrapInsight: 'High-Yield Trap: Notice that velocity is NOT zero when acceleration is zero! An object moving at constant velocity has a = 0 while v ≠ 0.',
    isCore: false
  },

  // ── Example 6 (Expandable): Reversal of Direction on a Line
  {
    id: 'acc-ex-6',
    number: 6,
    title: 'Kinematic Analysis of an Object Reversing Direction Under Constant Acceleration',
    category: 'Sign Analysis',
    difficulty: 'Medium',
    problemStatement: 'A particle starts at x = 0 at t = 0 with initial velocity u = +16.0 m/s and experiences a constant deceleration of a = -4.0 m/s². Find: (a) Time taken to momentarily stop, (b) Position at the reversal point, and (c) Position and velocity at t = 6.0 s.',
    physicalAssumptions: [
      'Acceleration is constant: a = -4.0 m/s²',
      'Reversal occurs at the instant v = 0'
    ],
    governingFormula: 'v = u + at, \\quad s = ut + \\frac{1}{2}at^2',
    formulaLatex: 'v = 16 - 4t, \\quad x = 16t - 2t^2',
    steps: [
      {
        stepNumber: 1,
        title: 'Find Time to Momentary Rest (v = 0)',
        detail: 'Set final velocity to zero:',
        mathExpression: '0 = 16.0 - 4.0t \\implies t_{\\text{rev}} = \\frac{16.0}{4.0} = 4.0\\text{ s}'
      },
      {
        stepNumber: 2,
        title: 'Calculate Position at Reversal Instant t = 4.0 s',
        detail: 'Substitute t = 4.0 s into s = ut + ½at²:',
        mathExpression: 'x_{\\text{rev}} = 16(4) - \\frac{1}{2}(4)(4)^2 = 64 - 32 = +32.0\\text{ m}'
      },
      {
        stepNumber: 3,
        title: 'Calculate State at t = 6.0 s',
        detail: 'Substitute t = 6.0 s:',
        mathExpression: 'v(6) = 16 - 4(6) = -8.0\\text{ m/s}, \\quad x(6) = 16(6) - 2(6)^2 = 96 - 72 = +24.0\\text{ m}'
      }
    ],
    finalResult: {
      value: 'Reversal at t = 4 s, x = +32 m; At t = 6 s: x = +24 m, v = -8 m/s',
      unit: 'm, m/s',
      interpretation: 'The particle traveled rightward to +32 m, stopped at t = 4 s, and began accelerating leftward. By t = 6 s, it is at x = +24 m moving leftward at 8 m/s.'
    },
    examTrapInsight: 'Exam Trap: Total distance at t = 6 s is 32 m (forward) + 8 m (backward) = 40 m! Its displacement is only +24 m.',
    isCore: false
  }
];

export const ACCELERATION_REVISION_SUMMARY = {
  keyTakeaways: [
    {
      title: 'Definition of Acceleration',
      content: 'Acceleration a = dv/dt = d²x/dt² is the rate of change of velocity. SI unit: m/s². Dimensions: [M⁰ L T⁻²].'
    },
    {
      title: 'Average vs Instantaneous',
      content: 'a_avg = Δv / Δt over a finite duration. a(t) = dv/dt is the instantaneous slope of the v-t curve at that instant.'
    },
    {
      title: 'Speeding Up vs Slowing Down',
      content: 'Speed increases if and only if v and a share the same sign (v · a > 0). Speed decreases if v and a have opposite signs (v · a < 0).'
    },
    {
      title: 'Negative Acceleration ≠ Slowing Down',
      content: 'Negative acceleration means vector a points in the -x direction. If v is also negative, the particle accelerates (speeds up).'
    },
    {
      title: 'v–t Graph Slope',
      content: 'Slope of v-t graph = acceleration. Straight line ⟹ uniform acceleration; horizontal line ⟹ zero acceleration.'
    },
    {
      title: 'v–t Graph Area',
      content: 'Signed area under v-t graph = net displacement Δx. Unsigned geometric area under |v(t)| = total distance d.'
    }
  ],
  rapidCheatSheet: [
    { concept: 'Average Acceleration', formula: 'a_avg = (v₂ - v₁) / (t₂ - t₁)', meaning: 'Rate of change over interval Δt' },
    { concept: 'Instantaneous Acceleration', formula: 'a = dv/dt = d²x/dt²', meaning: 'Tangent slope of v-t curve at time t' },
    { concept: 'Speeding Up (1D)', formula: 'v · a > 0', meaning: 'v and a point in the same direction' },
    { concept: 'Slowing Down (1D)', formula: 'v · a < 0', meaning: 'v and a point in opposite directions' },
    { concept: 'v = 0 with a ≠ 0', formula: 'Apex of vertical toss', meaning: 'Instantaneous rest at turning point' },
    { concept: 'Displacement from v-t', formula: 'Δx = ∫ v dt', meaning: 'Signed area between curve & time axis' },
    { concept: 'Distance from v-t', formula: 'd = ∫ |v| dt', meaning: 'Total positive area enclosed' }
  ]
};
