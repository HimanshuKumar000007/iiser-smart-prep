/**
 * Data and Solved Examples for Module 3: Kinematic Equations for Uniformly Accelerated Motion
 * Formatted with complete step-by-step solutions for Detailed Read instructional teaching.
 */

export interface KinematicsSolvedExample {
  id: string;
  number: number;
  title: string;
  category: 'Velocity & Acceleration' | 'Displacement Calculation' | 'Stopping Motion' | 'Vertical Free Fall' | 'Direction Reversal' | 'Multi-Stage Analysis';
  difficulty: 'Easy' | 'Medium' | 'IAT Standard';
  problemContext: string;
  givenValues: string[];
  coordinateConvention: string;
  applicableEquation: string;
  equationLatex: string;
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
  isCore: boolean; // 6 core (visible), 2 expandable
}

export const KINEMATICS_SOLVED_EXAMPLES: KinematicsSolvedExample[] = [
  // ── Example 1 (Core Visible): Finding Final Velocity
  {
    id: 'kin-ex-1',
    number: 1,
    title: 'Finding Final Velocity Under Constant Linear Acceleration',
    category: 'Velocity & Acceleration',
    difficulty: 'Easy',
    problemContext: 'A bullet is fired into a ballistic gel block with an initial velocity of u = +350 m/s. The block exerts a uniform retarding force that decelerates the bullet at a constant rate of a = -7.0 × 10⁴ m/s². The bullet emerges from the other side of the block after an elapsed time of t = 2.0 × 10⁻³ s (2.0 ms). Determine the exit velocity of the bullet.',
    givenValues: [
      'Initial velocity u = +350 m/s',
      'Acceleration a = -7.0 × 10⁴ m/s² (retarding)',
      'Time duration t = 2.0 × 10⁻³ s'
    ],
    coordinateConvention: 'Forward direction of the bullet is chosen as positive (+x).',
    applicableEquation: 'v = u + at',
    equationLatex: 'v = u + at',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify Values and Substitute into Kinematic Equation 1',
        detail: 'Substitute initial velocity, negative acceleration, and time:',
        mathExpression: 'v = 350\\text{ m/s} + (-7.0 \\times 10^4\\text{ m/s}^2)(2.0 \\times 10^{-3}\\text{ s})'
      },
      {
        stepNumber: 2,
        title: 'Evaluate the Product at',
        detail: 'Multiply acceleration by time:',
        mathExpression: 'a \\cdot t = (-7.0 \\times 10^4) \\times (2.0 \\times 10^{-3}) = -140\\text{ m/s}'
      },
      {
        stepNumber: 3,
        title: 'Compute Final Exit Velocity',
        detail: 'Subtract the lost velocity:',
        mathExpression: 'v = 350\\text{ m/s} - 140\\text{ m/s} = +210\\text{ m/s}'
      }
    ],
    finalResult: {
      value: 'v = +210 m/s',
      unit: '',
      interpretation: 'The bullet loses 140 m/s of speed during its passage through the gel and emerges moving forward at 210 m/s.'
    },
    examTrapInsight: 'Sign Consistency: Retardation or deceleration means acceleration opposes velocity. Since u > 0, we must write a = -7.0 × 10⁴ m/s².',
    isCore: true
  },

  // ── Example 2 (Core Visible): Finding Displacement
  {
    id: 'kin-ex-2',
    number: 2,
    title: 'Calculating Displacement and Checking Traversed Distance',
    category: 'Displacement Calculation',
    difficulty: 'Easy',
    problemContext: 'A maglev train departs from an outer platform at t = 0 with initial velocity u = +12.0 m/s and undergoes uniform acceleration a = +1.5 m/s² for a duration of t = 8.0 s. Find: (a) The net displacement of the train, and (b) The final velocity attained at the end of the 8.0 s period.',
    givenValues: [
      'Initial velocity u = +12.0 m/s',
      'Uniform acceleration a = +1.5 m/s²',
      'Time interval t = 8.0 s'
    ],
    coordinateConvention: 'Track forward direction is positive (+x).',
    applicableEquation: 's = ut + ½at², \\quad v = u + at',
    equationLatex: 's = ut + \\frac{1}{2}at^2, \\quad v = u + at',
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate Constant Velocity Component (u · t)',
        detail: 'Displacement attributable to initial speed:',
        mathExpression: 's_{\\text{rect}} = u \\cdot t = (12.0\\text{ m/s})(8.0\\text{ s}) = 96.0\\text{ m}'
      },
      {
        stepNumber: 2,
        title: 'Evaluate Accelerated Component (½ a · t²)',
        detail: 'Additional displacement gained through acceleration:',
        mathExpression: 's_{\\text{tri}} = \\frac{1}{2} a t^2 = \\frac{1}{2}(1.5\\text{ m/s}^2)(8.0\\text{ s})^2 = 0.75 \\times 64 = 48.0\\text{ m}'
      },
      {
        stepNumber: 3,
        title: 'Sum to Find Total Displacement',
        detail: 'Combine both components:',
        mathExpression: 's = s_{\\text{rect}} + s_{\\text{tri}} = 96.0\\text{ m} + 48.0\\text{ m} = +144.0\\text{ m}'
      },
      {
        stepNumber: 4,
        title: 'Calculate Final Velocity at t = 8.0 s',
        detail: 'Apply v = u + at:',
        mathExpression: 'v = 12.0\\text{ m/s} + (1.5\\text{ m/s}^2)(8.0\\text{ s}) = 12.0 + 12.0 = +24.0\\text{ m/s}'
      }
    ],
    finalResult: {
      value: 'Displacement s = +144.0 m; Final Velocity v = +24.0 m/s',
      unit: 'm, m/s',
      interpretation: 'Notice that average velocity is (u + v)/2 = (12 + 24)/2 = 18.0 m/s. Multiplying by 8.0 s yields exactly 18 × 8 = 144 m, confirming consistency.'
    },
    examTrapInsight: 'Alternative Check: Always verify using the average velocity relation s = ½(u + v)t when u, v, and t are known.',
    isCore: true
  },

  // ── Example 3 (Core Visible): Finding Stopping Time
  {
    id: 'kin-ex-3',
    number: 3,
    title: 'Determining the Braking Duration to Achieve Complete Rest',
    category: 'Stopping Motion',
    difficulty: 'Easy',
    problemContext: 'A metro train cruising at 72.0 km/h approaches a station. The engineer applies brakes that generate a maximum safe deceleration of 2.5 m/s². How many seconds does the train take to come to a complete standstill?',
    givenValues: [
      'Initial speed u = 72.0 km/h',
      'Deceleration magnitude a_ret = 2.5 m/s²',
      'Final velocity v = 0 m/s (complete stop)'
    ],
    coordinateConvention: 'Direction of train motion is positive (+x); braking acceleration is negative: a = -2.5 m/s².',
    applicableEquation: 'v = u + at \\implies t_{\\text{stop}} = \\frac{u}{a_{\\text{ret}}}',
    equationLatex: 't_{\\text{stop}} = \\frac{u}{a_{\\text{ret}}}',
    steps: [
      {
        stepNumber: 1,
        title: 'Convert Velocity from km/h to SI Base Units (m/s)',
        detail: 'Multiply by the standard conversion factor 5/18:',
        mathExpression: 'u = 72.0 \\times \\frac{5}{18}\\text{ m/s} = 4 \\times 5 = +20.0\\text{ m/s}'
      },
      {
        stepNumber: 2,
        title: 'Apply Kinematic Equation with v = 0',
        detail: 'Substitute v = 0, u = 20 m/s, and a = -2.5 m/s²:',
        mathExpression: '0 = 20.0\\text{ m/s} + (-2.5\\text{ m/s}^2)t \\implies 2.5 t = 20.0'
      },
      {
        stepNumber: 3,
        title: 'Solve for Stopping Time t_stop',
        detail: 'Divide initial velocity by deceleration magnitude:',
        mathExpression: 't = \\frac{20.0\\text{ m/s}}{2.5\\text{ m/s}^2} = 8.0\\text{ s}'
      }
    ],
    finalResult: {
      value: 'Stopping Time = 8.0 s',
      unit: 's',
      interpretation: 'The train requires exactly 8.0 seconds of constant 2.5 m/s² deceleration to bring all passengers smoothly to rest.'
    },
    examTrapInsight: 'Unit Trap: Never plug km/h directly into kinematic formulas where acceleration is in m/s²! Conversion to m/s is mandatory.',
    isCore: true
  },

  // ── Example 4 (Core Visible): Finding Stopping Distance
  {
    id: 'kin-ex-4',
    number: 4,
    title: 'Stopping Distance Scaling with Initial Speed (The Quadratic Law)',
    category: 'Stopping Motion',
    difficulty: 'Medium',
    problemContext: 'A car travelling at 54.0 km/h on dry asphalt requires a minimum distance of 18.0 m to stop after the brakes are applied. If the same car on the same road travels at 108.0 km/h (speed doubled), what will be its minimum stopping distance under identical braking?',
    givenValues: [
      'Condition 1: u₁ = 54.0 km/h = 15.0 m/s, s₁ = 18.0 m, v₁ = 0',
      'Condition 2: u₂ = 108.0 km/h = 30.0 m/s, v₂ = 0, identical braking deceleration a'
    ],
    coordinateConvention: 'Motion direction is positive (+x); deceleration is a.',
    applicableEquation: 'v^2 = u^2 - 2as \\implies s_{\\text{stop}} = \\frac{u^2}{2a}',
    equationLatex: 's_{\\text{stop}} = \\frac{u^2}{2a}',
    steps: [
      {
        stepNumber: 1,
        title: 'Convert Velocities to SI Units (m/s)',
        detail: 'u₁ = 54 × (5/18) = 15.0 m/s; u₂ = 108 × (5/18) = 30.0 m/s:',
        mathExpression: 'u_1 = 15.0\\text{ m/s}, \\quad u_2 = 30.0\\text{ m/s} = 2u_1'
      },
      {
        stepNumber: 2,
        title: 'Establish the Quadratic Scaling Ratio',
        detail: 'From v² = u² - 2as = 0, stopping distance is directly proportional to u²:',
        mathExpression: '\\frac{s_2}{s_1} = \\frac{u_2^2 / (2a)}{u_1^2 / (2a)} = \\left(\\frac{u_2}{u_1}\\right)^2'
      },
      {
        stepNumber: 3,
        title: 'Substitute the Velocity Ratio (Factor of 2)',
        detail: 'Because speed doubles (u₂/u₁ = 2), stopping distance quadruples:',
        mathExpression: '\\frac{s_2}{s_1} = (2)^2 = 4 \\implies s_2 = 4 \\times s_1 = 4 \\times 18.0\\text{ m} = 72.0\\text{ m}'
      }
    ],
    finalResult: {
      value: 's₂ = 72.0 m',
      unit: 'm',
      interpretation: 'Doubling speed does not double the braking distance—it quadruples it! This is why highway speeding increases collision severity dramatically.'
    },
    examTrapInsight: 'High-Yield Formula: s_stop ∝ u² holds whenever braking deceleration is constant. If speed increases by factor k, stopping distance increases by factor k².',
    isCore: true
  },

  // ── Example 5 (Core Visible): Vertical Motion Under Gravity
  {
    id: 'kin-ex-5',
    number: 5,
    title: 'Ball Projected Vertically Upward from the Edge of a Cliff',
    category: 'Vertical Free Fall',
    difficulty: 'IAT Standard',
    problemContext: 'A student standing on the edge of a vertical cliff of height H = 40.0 m throws a stone vertically upward with an initial speed of u = +15.0 m/s. The stone rises, momentarily stops, and falls past the cliff edge to strike the ground below. Taking g = 10.0 m/s² and neglecting air drag, determine: (a) The maximum height reached above the cliff, (b) The total time elapsed before the stone strikes the ground, and (c) The impact speed of the stone.',
    givenValues: [
      'Initial velocity u = +15.0 m/s (upward)',
      'Cliff height H = 40.0 m',
      'Acceleration due to gravity g = 10.0 m/s² (downward)',
      'Displacement upon hitting ground: s = -40.0 m (40 m below launch)'
    ],
    coordinateConvention: 'Origin at launch point on cliff edge. Upward direction is positive (+y). Therefore, u = +15.0 m/s, a = -g = -10.0 m/s², and ground displacement s = -40.0 m.',
    applicableEquation: 'v^2 = u^2 + 2as, \\quad s = ut + ½at²',
    equationLatex: 'H_{\\text{max}} = \\frac{u^2}{2g}, \\quad s = ut - \\frac{1}{2}gt^2',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Maximum Height Above Cliff Edge',
        detail: 'At apex, velocity v = 0:',
        mathExpression: 'v^2 = u^2 - 2g H_{\\text{max}} = 0 \\implies H_{\\text{max}} = \\frac{u^2}{2g} = \\frac{(15.0)^2}{2(10.0)} = \\frac{225}{20} = +11.25\\text{ m}'
      },
      {
        stepNumber: 2,
        title: 'Set up Quadratic Equation for Total Time of Flight to Ground',
        detail: 'Set ground displacement s = -40.0 m in s = ut + ½at²:',
        mathExpression: '-40.0 = 15.0 t + \\frac{1}{2}(-10.0)t^2 \\implies -40.0 = 15.0 t - 5.0 t^2'
      },
      {
        stepNumber: 3,
        title: 'Solve Quadratic Equation 5t² - 15t - 40 = 0',
        detail: 'Divide throughout by 5: t² - 3t - 8 = 0. Use quadratic formula:',
        mathExpression: 't = \\frac{-(-3) \\pm \\sqrt{(-3)^2 - 4(1)(-8)}}{2(1)} = \\frac{3 \\pm \\sqrt{9 + 32}}{2} = \\frac{3 \\pm \\sqrt{41}}{2} \\approx \\frac{3 + 6.403}{2} = 4.70\\text{ s}'
      },
      {
        stepNumber: 4,
        title: 'Calculate Impact Velocity at the Ground',
        detail: 'Apply v² = u² + 2as with s = -40.0 m:',
        mathExpression: 'v^2 = (15.0)^2 + 2(-10.0)(-40.0) = 225 + 800 = 1025 \\implies |v| = \\sqrt{1025} \\approx 32.0\\text{ m/s}'
      }
    ],
    finalResult: {
      value: 'H_max = 11.25 m above cliff; Total time t = 4.70 s; Impact speed = 32.0 m/s',
      unit: 'm, s, m/s',
      interpretation: 'Notice that a single quadratic equation handled the entire round trip including the rise, fall, and plunge past the cliff! The downward impact velocity is v = -32.0 m/s.'
    },
    examTrapInsight: 'Major Time-Saving Tip: Do NOT split the problem into separate "upward leg" and "downward leg" calculations unless asked! Using s = -40.0 m with consistent signs handles the entire journey in one clean equation.',
    isCore: true
  },

  // ── Example 6 (Core Visible): Motion with Reversal
  {
    id: 'kin-ex-6',
    number: 6,
    title: 'Displacement versus Total Distance in a Reversing Accelerated Motion',
    category: 'Direction Reversal',
    difficulty: 'Medium',
    problemContext: 'A remote-controlled rover starts from the origin x = 0 at t = 0 with initial velocity u = +10.0 m/s. It experiences a constant opposing acceleration of a = -2.0 m/s². Determine: (a) The displacement and position at t = 8.0 s, and (b) The total distance travelled by the rover in those 8.0 s.',
    givenValues: [
      'Initial velocity u = +10.0 m/s',
      'Constant acceleration a = -2.0 m/s²',
      'Total time t = 8.0 s'
    ],
    coordinateConvention: 'Rightward motion is positive (+x); opposing acceleration is a = -2.0 m/s².',
    applicableEquation: 'v = u + at, \\quad s = ut + ½at²',
    equationLatex: 'v(t) = 10 - 2t, \\quad s(t) = 10t - t^2',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate Net Displacement at t = 8.0 s',
        detail: 'Substitute directly into kinematic equation 2:',
        mathExpression: 's(8) = (10.0)(8.0) + \\frac{1}{2}(-2.0)(8.0)^2 = 80.0 - 64.0 = +16.0\\text{ m}'
      },
      {
        stepNumber: 2,
        title: 'Find the Reversal Point (Turning Point v = 0)',
        detail: 'Set velocity to zero to identify when the rover turns around:',
        mathExpression: 'v = 10.0 - 2.0 t = 0 \\implies t_{\\text{rev}} = \\frac{10.0}{2.0} = 5.0\\text{ s}'
      },
      {
        stepNumber: 3,
        title: 'Find Furthest Forward Position Reached (at t = 5.0 s)',
        detail: 'Evaluate position at t = 5.0 s:',
        mathExpression: 'x(5) = 10(5) - \\frac{1}{2}(2)(5)^2 = 50 - 25 = +25.0\\text{ m}'
      },
      {
        stepNumber: 4,
        title: 'Calculate Total Distance by Adding Forward and Backward Legs',
        detail: 'Forward leg: 0 to 25 m (d₁ = 25 m). Backward leg: 25 m to 16 m (d₂ = |16 - 25| = 9 m):',
        mathExpression: 'd_{\\text{total}} = d_1 + d_2 = 25.0\\text{ m} + 9.0\\text{ m} = 34.0\\text{ m}'
      }
    ],
    finalResult: {
      value: 'Displacement = +16.0 m; Total Distance = 34.0 m',
      unit: 'm',
      interpretation: 'The rover travelled 25 metres forward, stopped momentarily at t = 5 s, and travelled 9 metres backward. Its net displacement is +16 m, but its odometer reads 34 m.'
    },
    examTrapInsight: 'Classic IAT Trap: s = ut + ½at² ALWAYS gives net displacement! It will NEVER give total distance if the particle reverses during the interval.',
    isCore: true
  },

  // ── Example 7 (Expandable): Piecewise Constant Acceleration
  {
    id: 'kin-ex-7',
    number: 7,
    title: 'Three-Phase Motion: Acceleration, Cruise, and Braking',
    category: 'Multi-Stage Analysis',
    difficulty: 'IAT Standard',
    problemContext: 'An elevator in a high-rise building starts from rest on the ground floor. It accelerates upward at a₁ = +2.0 m/s² for t₁ = 3.0 s, travels at constant speed for t₂ = 6.0 s, and finally decelerates at a₃ = -3.0 m/s² until it comes to rest at the observation deck. Find: (a) Maximum cruising velocity, (b) Braking time t₃, and (c) Total height of the observation deck.',
    givenValues: [
      'Phase 1: u₁ = 0, a₁ = +2.0 m/s², t₁ = 3.0 s',
      'Phase 2: a₂ = 0, t₂ = 6.0 s',
      'Phase 3: a₃ = -3.0 m/s², v_final = 0'
    ],
    coordinateConvention: 'Upward direction is positive (+y).',
    applicableEquation: 'v = u + at, \\quad s = ut + ½at²',
    equationLatex: 'v_{\\text{max}} = a_1 t_1, \\quad s_{\\text{total}} = s_1 + s_2 + s_3',
    steps: [
      {
        stepNumber: 1,
        title: 'Phase 1 (Acceleration Leg)',
        detail: 'Compute top cruising velocity and distance gained:',
        mathExpression: 'v_{\\text{max}} = 0 + (2.0)(3.0) = 6.0\\text{ m/s}, \\quad s_1 = 0 + \\frac{1}{2}(2.0)(3.0)^2 = 9.0\\text{ m}'
      },
      {
        stepNumber: 2,
        title: 'Phase 2 (Constant Velocity Leg)',
        detail: 'Displacement during steady cruising:',
        mathExpression: 's_2 = v_{\\text{max}} \\times t_2 = (6.0\\text{ m/s})(6.0\\text{ s}) = 36.0\\text{ m}'
      },
      {
        stepNumber: 3,
        title: 'Phase 3 (Braking Leg)',
        detail: 'Find stopping time t₃ and braking displacement s₃:',
        mathExpression: 't_3 = \\frac{v_{\\text{max}}}{a_{\\text{ret}}} = \\frac{6.0}{3.0} = 2.0\\text{ s}, \\quad s_3 = \\frac{v_{\\text{max}}^2}{2 a_{\\text{ret}}} = \\frac{(6.0)^2}{2(3.0)} = \\frac{36}{6} = 6.0\\text{ m}'
      },
      {
        stepNumber: 4,
        title: 'Calculate Total Height of Observation Deck',
        detail: 'Sum displacements from all three phases:',
        mathExpression: 'H_{\\text{deck}} = s_1 + s_2 + s_3 = 9.0\\text{ m} + 36.0\\text{ m} + 6.0\\text{ m} = 51.0\\text{ m}'
      }
    ],
    finalResult: {
      value: 'v_max = 6.0 m/s; Braking time = 2.0 s; Total height = 51.0 m',
      unit: 'm/s, s, m',
      interpretation: 'Total transit duration is 3 + 6 + 2 = 11 seconds to rise 51 metres, with an average speed of 51 / 11 ≈ 4.64 m/s.'
    },
    examTrapInsight: 'Piecewise Strategy: In multi-phase problems, the final velocity of one phase becomes the initial velocity of the next phase.',
    isCore: false
  },

  // ── Example 8 (Expandable): Velocity-Time Graph Analysis
  {
    id: 'kin-ex-8',
    number: 8,
    title: 'Comprehensive Kinematic Extraction from a Multi-Segment v-t Graph',
    category: 'Multi-Stage Analysis',
    difficulty: 'Medium',
    problemContext: 'A test car moves along a track. Its v-t graph forms a triangle rising from 0 to +16 m/s in 4 s, then drops to 0 at t = 10 s (duration 6 s). Determine the average velocity and average acceleration over the complete 10 s interval.',
    givenValues: [
      'Peak velocity: v = +16 m/s at t = 4 s',
      'Start: v(0) = 0; End: v(10) = 0'
    ],
    coordinateConvention: 'Forward track direction is positive.',
    applicableEquation: 'v_{\\text{avg}} = \\frac{\\text{Area under } v(t)}{\\Delta t}, \\quad a_{\\text{avg}} = \\frac{v_{\\text{final}} - v_{\\text{initial}}}{\\Delta t}',
    equationLatex: 's = \\frac{1}{2} \\times \\text{base} \\times \\text{height}, \\quad v_{\\text{avg}} = \\frac{s}{\\Delta t}',
    steps: [
      {
        stepNumber: 1,
        title: 'Compute Area Under the v-t Triangle (Displacement)',
        detail: 'Area of triangle with base 10 s and height 16 m/s:',
        mathExpression: 's = \\frac{1}{2} \\times 10.0\\text{ s} \\times 16.0\\text{ m/s} = 80.0\\text{ m}'
      },
      {
        stepNumber: 2,
        title: 'Calculate Average Velocity Over 10 s',
        detail: 'Divide net displacement by total elapsed time:',
        mathExpression: 'v_{\\text{avg}} = \\frac{80.0\\text{ m}}{10.0\\text{ s}} = +8.0\\text{ m/s}'
      },
      {
        stepNumber: 3,
        title: 'Calculate Overall Average Acceleration Over 10 s',
        detail: 'Compare endpoints v(0) = 0 and v(10) = 0:',
        mathExpression: 'a_{\\text{avg}} = \\frac{v(10) - v(0)}{10 - 0} = \\frac{0 - 0}{10} = 0.0\\text{ m/s}^2'
      }
    ],
    finalResult: {
      value: 'Displacement = 80.0 m; v_avg = +8.0 m/s; a_avg = 0.0 m/s²',
      unit: 'm, m/s, m/s²',
      interpretation: 'Even though the car accelerated at +4 m/s² and decelerated at -2.67 m/s², its net change in velocity across the 10 seconds is zero, so the average acceleration is identically zero.'
    },
    examTrapInsight: 'Exam Insight: Do NOT average the acceleration of the two legs (+4 and -2.67)/2! Average acceleration depends strictly on endpoints Δv / Δt.',
    isCore: false
  }
];

export const KINEMATICS_REVISION_SUMMARY = {
  keyEquations: [
    {
      name: 'First Equation of Motion',
      formula: 'v = u + at',
      missingVariable: 'Displacement (s)',
      whenToUse: 'When time t, acceleration a, and velocities u, v are involved without distance.'
    },
    {
      name: 'Second Equation of Motion',
      formula: 's = ut + ½at²',
      missingVariable: 'Final Velocity (v)',
      whenToUse: 'To find displacement when initial velocity, constant acceleration, and time are known.'
    },
    {
      name: 'Third Equation of Motion',
      formula: 'v² = u² + 2as',
      missingVariable: 'Time Elapsed (t)',
      whenToUse: 'When time is neither given nor required; connects velocity change directly to displacement.'
    },
    {
      name: 'Fourth Equation (Average Form)',
      formula: 's = ½(u + v)t',
      missingVariable: 'Acceleration (a)',
      whenToUse: 'When acceleration is known to be constant, but its numerical value is not given.'
    },
    {
      name: 'Displacement in n-th Second',
      formula: 's_n = u + ½a(2n - 1)',
      missingVariable: 'Full duration',
      whenToUse: 'To find distance covered in one specific isolated second interval.'
    }
  ],
  keyTakeaways: [
    {
      title: 'Condition for Applicability',
      content: 'All kinematic formulas require a = constant. If acceleration varies with time or position, you MUST integrate.'
    },
    {
      title: 'Coordinate Sign Rigor',
      content: 'Pick a positive direction (+x or +y) at the start and adhere to it. For upward positive in free fall, a = -g always.'
    },
    {
      title: 'Stopping Distance Ratio',
      content: 'Stopping distance scales with u² (s_stop = u² / 2a). Doubling initial speed quadruples braking distance.'
    },
    {
      title: 'Vertical Free Fall Symmetry',
      content: 'Time of rise equals time of fall (t_up = t_down = u/g). At apex, v = 0 while a = -g ≠ 0.'
    },
    {
      title: 'Distance vs Displacement in s(t)',
      content: 's in s = ut + ½at² is net displacement from launch point. If the particle turns around, total distance > |s|.'
    },
    {
      title: 'Single-Equation Free Fall',
      content: 'Use s = -H for an object landing below the launch point. One quadratic handles the entire journey.'
    }
  ]
};
