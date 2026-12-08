/**
 * IISER SmartPrep — Chapter 02 Premium Formula Vault Data
 * Physics • Motion in a Straight Line • Official IISER IAT 2026 Syllabus
 * Verified against NCERT Physics Class 11 (Chapter 2 / 3 Kinematics) & Standard Halliday-Resnick-Krane.
 */

export type EntryType = 'formula' | 'rule' | 'reference_table' | 'method' | 'demonstration';

export interface VaultVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface VaultEntry {
  id: string;
  chapterId: 'phy_kinematics_1d';
  moduleId: 1 | 2 | 3;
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
    title: 'Instantaneous Velocity and Speed',
    code: 'MOD-01',
    description: 'Displacement, distance, average and instantaneous velocity, speed, direction of motion, and calculus integrals.',
    badge: 'Module 01',
    formulaCount: 9
  },
  {
    id: 2,
    title: 'Acceleration',
    code: 'MOD-02',
    description: 'Average, instantaneous acceleration, second derivatives, velocity-space chain rule, sign conventions, and motion graphs.',
    badge: 'Module 02',
    formulaCount: 6
  },
  {
    id: 3,
    title: 'Kinematic Equations for Uniformly Accelerated Motion',
    code: 'MOD-03',
    description: '5 equations of constant acceleration, turning points, nth second displacement, free fall, vertical projection, and Galileo odd numbers.',
    badge: 'Module 03',
    formulaCount: 21
  }
];

export interface SignConventionItem {
  velocitySign: string;
  accelerationSign: string;
  directionOfMotion: string;
  speedTrend: 'Speeding Up' | 'Slowing Down' | 'Instantaneous Rest';
  badgeColor: 'emerald' | 'amber' | 'rose' | 'sky';
  physicalMeaning: string;
  example: string;
}

export const SIGN_CONVENTION_MATRIX: SignConventionItem[] = [
  {
    velocitySign: 'v > 0',
    accelerationSign: 'a > 0',
    directionOfMotion: 'Positive (+x direction)',
    speedTrend: 'Speeding Up',
    badgeColor: 'emerald',
    physicalMeaning: 'Velocity and acceleration act in the same positive direction. Speed |v| increases.',
    example: 'Car moving forward in +x and pressing the accelerator.'
  },
  {
    velocitySign: 'v > 0',
    accelerationSign: 'a < 0',
    directionOfMotion: 'Positive (+x direction)',
    speedTrend: 'Slowing Down',
    badgeColor: 'amber',
    physicalMeaning: 'Velocity is positive, but acceleration opposes motion (retardation). Speed |v| decreases.',
    example: 'Car moving forward in +x and applying brakes.'
  },
  {
    velocitySign: 'v < 0',
    accelerationSign: 'a < 0',
    directionOfMotion: 'Negative (-x direction)',
    speedTrend: 'Speeding Up',
    badgeColor: 'emerald',
    physicalMeaning: 'Velocity and acceleration have the same negative sign. Speed |v| increases towards negative direction!',
    example: 'Ball dropped downwards with upward chosen as positive (v < 0, a = -g).'
  },
  {
    velocitySign: 'v < 0',
    accelerationSign: 'a > 0',
    directionOfMotion: 'Negative (-x direction)',
    speedTrend: 'Slowing Down',
    badgeColor: 'rose',
    physicalMeaning: 'Object moves backwards, but acceleration is directed forwards. Speed |v| decreases towards zero.',
    example: 'Car rolling backwards in -x while driver presses brakes or forward gas.'
  },
  {
    velocitySign: 'v = 0',
    accelerationSign: 'a ≠ 0',
    directionOfMotion: 'Turning Instant (Momentary Rest)',
    speedTrend: 'Instantaneous Rest',
    badgeColor: 'sky',
    physicalMeaning: 'Velocity passes through zero. The particle stops instantaneously and reverses direction.',
    example: 'Highest point (apex) of a vertically projected ball (v = 0, a = -g ≠ 0).'
  }
];

export interface GraphInterpretationItem {
  graphType: 'x-t (Position-Time)' | 'v-t (Velocity-Time)' | 'a-t (Acceleration-Time)';
  feature: 'Slope' | 'Area' | 'Curvature / Concavity' | 'Intercept';
  mathematicalMeaning: string;
  latex: string;
  physicalSignificance: string;
  examTrapNote: string;
}

export const GRAPH_INTERPRETATION_DATA: GraphInterpretationItem[] = [
  {
    graphType: 'x-t (Position-Time)',
    feature: 'Slope',
    mathematicalMeaning: 'Derivative dx/dt',
    latex: '\\text{Slope} = \\frac{dx}{dt} = v(t)',
    physicalSignificance: 'Instantaneous velocity. Steep positive slope = fast forward; zero slope = stationary; negative slope = moving backward.',
    examTrapNote: 'A sharp corner in an x-t graph implies infinite acceleration (physically impossible for massive bodies).'
  },
  {
    graphType: 'x-t (Position-Time)',
    feature: 'Curvature / Concavity',
    mathematicalMeaning: 'Second derivative d²x/dt²',
    latex: '\\frac{d^2x}{dt^2} = a(t)',
    physicalSignificance: 'Concave upward (∪ shaped) signifies a > 0. Concave downward (∩ shaped) signifies a < 0. Straight line indicates a = 0.',
    examTrapNote: 'Do not confuse upward concavity with positive velocity. A particle can move downward (v < 0) while accelerating upward (a > 0, concave up).'
  },
  {
    graphType: 'v-t (Velocity-Time)',
    feature: 'Slope',
    mathematicalMeaning: 'Derivative dv/dt',
    latex: '\\text{Slope} = \\frac{dv}{dt} = a(t)',
    physicalSignificance: 'Instantaneous acceleration. Horizontal line means uniform velocity (a = 0). Linear slope means constant uniform acceleration.',
    examTrapNote: 'Negative slope simply means a < 0. It is NOT necessarily slowing down (if v is negative, a negative slope means speed is increasing).'
  },
  {
    graphType: 'v-t (Velocity-Time)',
    feature: 'Area',
    mathematicalMeaning: 'Definite integral ∫ v dt',
    latex: '\\int_{t_1}^{t_2} v\\,dt = \\Delta x = x_2 - x_1',
    physicalSignificance: 'Signed area between curve and time axis equals net displacement Δx. Area above axis is positive, below is negative.',
    examTrapNote: 'Total distance D is the unsigned absolute area: D = ∫ |v| dt = |A₁| + |A₂|. Never subtract negative area when finding distance!'
  },
  {
    graphType: 'a-t (Acceleration-Time)',
    feature: 'Area',
    mathematicalMeaning: 'Definite integral ∫ a dt',
    latex: '\\int_{t_1}^{t_2} a\\,dt = \\Delta v = v_2 - v_1',
    physicalSignificance: 'Net change in velocity Δv. Does NOT yield displacement or position directly without double integration.',
    examTrapNote: 'Area under a-t gives change in velocity Δv = v - u, NOT final velocity v (unless initial velocity u = 0).'
  },
  {
    graphType: 'a-t (Acceleration-Time)',
    feature: 'Slope',
    mathematicalMeaning: 'Derivative da/dt',
    latex: '\\text{Slope} = \\frac{da}{dt} = j(t)',
    physicalSignificance: 'Jerk: rate of change of acceleration. In uniform acceleration problems, jerk = 0 (horizontal line).',
    examTrapNote: 'Kinematic equations (v = u + at, etc.) are ONLY valid when jerk = 0 (constant acceleration).'
  }
];

export interface KinematicEquationRow {
  equationNumber: number;
  name: string;
  latex: string;
  variableEliminated: string;
  bestUsedWhen: string;
}

export const KINEMATIC_EQUATIONS_TABLE: KinematicEquationRow[] = [
  {
    equationNumber: 1,
    name: 'Velocity-Time Relation',
    latex: 'v = u + at',
    variableEliminated: 'Displacement (s)',
    bestUsedWhen: 'Displacement s is unknown and not asked. Relates velocities, acceleration, and time.'
  },
  {
    equationNumber: 2,
    name: 'Displacement-Time Relation',
    latex: 's = ut + \\frac{1}{2}at^2',
    variableEliminated: 'Final Velocity (v)',
    bestUsedWhen: 'Final velocity v is not needed. Connects displacement with initial speed, acceleration, and time.'
  },
  {
    equationNumber: 3,
    name: 'Velocity-Displacement Relation',
    latex: 'v^2 = u^2 + 2as',
    variableEliminated: 'Time elapsed (t)',
    bestUsedWhen: 'Time t is completely unknown or irrelevant. Relates velocities to position/displacement directly.'
  },
  {
    equationNumber: 4,
    name: 'Average Velocity Displacement',
    latex: 's = \\left(\\frac{u+v}{2}\\right)t',
    variableEliminated: 'Acceleration (a)',
    bestUsedWhen: 'Acceleration is known to be constant, but its numerical value is neither given nor required.'
  },
  {
    equationNumber: 5,
    name: 'Reverse Displacement-Time',
    latex: 's = vt - \\frac{1}{2}at^2',
    variableEliminated: 'Initial Velocity (u)',
    bestUsedWhen: 'Final velocity v is given at stopping or reaching target, but initial launch velocity u is unknown.'
  }
];

export interface ExamInsightItem {
  id: number;
  title: string;
  category: 'Direction Reversal' | 'Average Velocity' | 'Calculus vs Algebra' | 'Free Fall' | 'Stopping & Braking' | 'Galileo Law';
  latexSummary: string;
  explanation: string;
  commonMistake: string;
  iiserTip: string;
}

export const EXAM_INSIGHTS: ExamInsightItem[] = [
  {
    id: 1,
    title: 'Displacement vs Distance Divergence at Turning Points',
    category: 'Direction Reversal',
    latexSummary: 't_{\\text{turn}} = -\\frac{u}{a} \\implies D = |s(t_{\\text{turn}})| + |s(t) - s(t_{\\text{turn}})| > |\\Delta x|',
    explanation: 'When velocity reverses direction during the time interval (i.e. 0 < t_turn < t), the particle travels forward, stops, and retraces path backward. Net displacement cancels out, but total distance always accumulates positively.',
    commonMistake: 'Directly calculating s = ut + 0.5at² and taking its absolute value as distance. That gives net displacement magnitude, which severely underestimates total distance traveled!',
    iiserTip: 'Always check if u and a have opposite signs. If so, calculate t_turn = -u/a. If t_turn < t_total, split the integral at t_turn.'
  },
  {
    id: 2,
    title: 'Average Speed is NOT the Mean of Speeds',
    category: 'Average Velocity',
    latexSummary: 'v_{\\text{avg, equal distance}} = \\frac{2v_1v_2}{v_1 + v_2} \\neq \\frac{v_1 + v_2}{2}',
    explanation: 'If a body travels two equal distances at speeds v₁ and v₂, the harmonic mean applies because more time is spent traversing the distance at the slower speed. The arithmetic mean (v₁+v₂)/2 applies ONLY for two equal time intervals.',
    commonMistake: 'Taking (v₁+v₂)/2 blindly for equal distances. That is only correct for equal time intervals.',
    iiserTip: 'IAT frequently frames questions with "first half of distance vs first half of total time". Keep harmonic mean vs arithmetic mean crystal clear.'
  },
  {
    id: 3,
    title: 'Zero Velocity does NOT Imply Zero Acceleration',
    category: 'Direction Reversal',
    latexSummary: 'v(t_0) = 0 \\not\\implies a(t_0) = 0',
    explanation: 'At the apex of a vertical throw or the exact instant a pendulum or spring reverses, v = 0. However, the force acting is still mg downwards, so a = -g ≠ 0. If acceleration were also zero, the particle would remain stationary forever!',
    commonMistake: 'Assuming that because an object is momentarily stationary at its highest point, the net force and acceleration must be zero.',
    iiserTip: 'Acceleration indicates the rate of change of velocity, not the instantaneous value of velocity itself.'
  },
  {
    id: 4,
    title: 'Deceleration vs Negative Acceleration',
    category: 'Stopping & Braking',
    latexSummary: '\\text{Deceleration} \\iff \\vec{v} \\cdot \\vec{a} < 0 \\iff v \\text{ and } a \\text{ have opposite signs}',
    explanation: 'Deceleration means the speed |v| is decreasing. A negative acceleration (a < 0) with a negative velocity (v < 0) represents acceleration (speeding up in the negative direction), NOT deceleration!',
    commonMistake: 'Treating any negative value of a as deceleration.',
    iiserTip: 'Deceleration requires speed |v| to diminish, which occurs if and only if v and a possess opposing signs.'
  },
  {
    id: 5,
    title: 'Galileo Odd Number Law for Falling Bodies',
    category: 'Galileo Law',
    latexSummary: 's_1 : s_2 : s_3 : s_4 : \\dots = 1 : 3 : 5 : 7 : \\dots \\quad (u = 0, a = \\text{const})',
    explanation: 'For a body starting from rest under uniform acceleration, the displacements traversed in successive equal consecutive time intervals Δt follow the sequence of consecutive odd natural numbers: 1 : 3 : 5 : 7 : 9...',
    commonMistake: 'Confusing displacement in the nth interval with total displacement from start (which grows as n²: 1 : 4 : 9 : 16...).',
    iiserTip: 'Use this ratio to solve water drop falling from tap or elevator problems in 10 seconds without quadratic equations.'
  },
  {
    id: 6,
    title: 'Braking Distance Scales with Speed Squared',
    category: 'Stopping & Braking',
    latexSummary: 'D_{\\text{stop}} = \\frac{u^2}{2|a|} \\implies D_{\\text{stop}} \\propto u^2',
    explanation: 'When vehicle speed doubles from 40 km/h to 80 km/h, the braking distance does not double—it quadruples (2² = 4 times)! If reaction time t_r is included, d_total = u·t_r + u²/(2a).',
    commonMistake: 'Assuming stopping distance doubles when speed doubles.',
    iiserTip: 'Remember: stopping time t_stop = u/a scales linearly with u, but stopping distance D_stop scales with u².'
  },
  {
    id: 7,
    title: 'Velocity at Midpoint of Trajectory',
    category: 'Calculus vs Algebra',
    latexSummary: 'v_{\\text{mid}} = \\sqrt{\\frac{u^2 + v^2}{2}}',
    explanation: 'For uniform acceleration over displacement s, the velocity at the spatial midpoint (s/2) is given by the root-mean-square of initial and final velocities, regardless of whether a is positive or negative.',
    commonMistake: 'Taking (u + v)/2 as the velocity at the midpoint of distance. (u+v)/2 is the velocity at the midpoint of time (t/2), not distance!',
    iiserTip: 'At t/2: v = (u+v)/2. At s/2: v = √((u²+v²)/2). Notice the sharp difference.'
  },
  {
    id: 8,
    title: 'Relative Acceleration in Free Fall is Zero',
    category: 'Free Fall',
    latexSummary: 'a_{\\text{rel}} = g - g = 0 \\implies v_{\\text{rel}}(t) = v_{\\text{rel}}(0) = \\text{const}',
    explanation: 'If two objects are dropped or thrown vertically in vacuum from different heights or at different initial velocities, their relative acceleration is a₁ - a₂ = (-g) - (-g) = 0. Therefore, relative velocity remains constant throughout!',
    commonMistake: 'Setting up complicated differential equations for two balls in free fall instead of viewing in one ball’s reference frame.',
    iiserTip: 'In the frame of ball 1, ball 2 moves with uniform constant velocity v_rel = u₂ - u₁ with separation Δx(t) = Δx₀ + (u₂ - u₁)t.'
  },
  {
    id: 9,
    title: 'Dimensional Nuance of the nth-Second Equation',
    category: 'Calculus vs Algebra',
    latexSummary: 's_n = u(1\\text{ s}) + \\frac{1}{2}a(2n - 1)(1\\text{ s})^2',
    explanation: 'The equation s_n = u + a/2(2n-1) appears to violate dimensional homogeneity because s is in meters, u is in m/s, and a is in m/s². In reality, hidden factors of 1 second and (1 second)² are suppressed in standard notation.',
    commonMistake: 'Claiming the formula is dimensionally invalid or confusing n (dimensionless counter) with time t (seconds).',
    iiserTip: 's_n is displacement over the interval from t = (n-1) seconds to t = n seconds. Its unit is meters.'
  },
  {
    id: 10,
    title: 'Successive Displacement Differences are Invariant',
    category: 'Galileo Law',
    latexSummary: '\\Delta s = s_{n+1} - s_n = a(\\Delta t)^2 = \\text{constant}',
    explanation: 'In uniform acceleration, the difference between displacements in any two consecutive equal intervals Δt is exactly a(Δt)², completely independent of the starting velocity u and the interval index n!',
    commonMistake: 'Thinking the second difference depends on the initial launch velocity.',
    iiserTip: 'If an object covers 14 m in one second and 22 m in the very next second, acceleration is immediately (22 - 14) / (1)² = 8 m/s².'
  },
  {
    id: 11,
    title: 'Vertical Symmetry in Vacuum',
    category: 'Free Fall',
    latexSummary: 't_{\\text{up}} = t_{\\text{down}} = \\frac{u}{g}, \\quad |v_{\\text{return}}| = |u_{\\text{launch}}|',
    explanation: 'In the absence of air resistance, the ascent and descent about any horizontal line are perfectly symmetric: time of ascent equals time of descent, and speed when passing a level going up equals speed going down.',
    commonMistake: 'Applying symmetry when air resistance is present. With drag: t_up < t_down and v_return < u.',
    iiserTip: 'Always verify if the question mentions vacuum or negligible air drag before using strict vertical symmetry.'
  },
  {
    id: 12,
    title: 'Position-Domain Acceleration (v dv/dx)',
    category: 'Calculus vs Algebra',
    latexSummary: 'a = v\\frac{dv}{dx} = \\frac{d}{dx}\\left(\\frac{1}{2}v^2\\right) \\implies \\int u\\,du = \\int a(x)\\,dx',
    explanation: 'When acceleration is given as a function of position x rather than time t (e.g. a = -kx or a = 3x²), you CANNOT use dv = a dt. You must substitute a = v dv/dx and integrate ∫ v dv = ∫ a(x) dx.',
    commonMistake: 'Attempting to integrate a(x) directly with respect to time.',
    iiserTip: 'Look at the independent variable immediately: a(t) → integrate with dt; a(x) → use v dv/dx; a(v) → use dt = dv/a(v).'
  },
  {
    id: 13,
    title: 'Non-Uniform Acceleration: When Kinematic Equations Fail',
    category: 'Calculus vs Algebra',
    latexSummary: 'a = f(t) \\ne \\text{const} \\implies v \\ne u + at, \\quad s \\ne ut + \\frac{1}{2}at^2',
    explanation: 'The kinematic equations are derived on the strict assumption that da/dt = 0. If acceleration varies with time (e.g. a = 6t) or velocity (e.g. a = -kv), the five algebraic equations collapse and calculus must be used.',
    commonMistake: 'Substituting a(t) into s = ut + 0.5 a t² or v² = u² + 2as.',
    iiserTip: 'Check if a is a number or a function. If it contains a variable, reach for derivatives and definite integrals.'
  },
  {
    id: 14,
    title: 'Signed Area in v-t Graph vs Particle Distance',
    category: 'Direction Reversal',
    latexSummary: '\\Delta x = A_1 - A_2, \\quad D = A_1 + A_2',
    explanation: 'In a velocity-time graph, areas above the time axis represent positive displacement, while areas below represent negative displacement. Displacement is the algebraic sum (A₁ - A₂), whereas distance is the arithmetic sum of magnitudes (|A₁| + |A₂|).',
    commonMistake: 'Calculating distance as the net algebraic area, producing zero distance for round trips.',
    iiserTip: 'If a particle moves forward 20 m and backward 20 m, displacement = 0 m, but distance = 40 m. In v-t graphs, reflect negative triangles upward when finding distance.'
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
    name: 'Standard Acceleration (Positive Direction)',
    given: 'u = 2 m/s, a = 3 m/s², t = 4 s',
    computed: 'v = 14 m/s, s = 32 m',
    latexForm: 'v = 2 + 3(4) = 14\\text{ m/s}, \\quad s = 2(4) + \\frac{1}{2}(3)(4^2) = 8 + 24 = 32\\text{ m}',
    status: 'VERIFIED',
    notes: 'Checks standard 1st and 2nd kinematic equations with positive velocity and positive acceleration.'
  },
  {
    id: 'CASE_B',
    name: 'Uniform Velocity (Zero Acceleration)',
    given: 'u = 5 m/s, a = 0 m/s², t = 4 s',
    computed: 'v = 5 m/s, s = 20 m',
    latexForm: 's = 5(4) + 0 = 20\\text{ m}, \\quad D = 20\\text{ m}',
    status: 'VERIFIED',
    notes: 'Degenerates cleanly to s = vt when a = 0.'
  },
  {
    id: 'CASE_C',
    name: 'Backward Motion (Negative Velocity, a = 0)',
    given: 'u = -4 m/s, a = 0 m/s², t = 3 s',
    computed: 'v = -4 m/s, s = -12 m, D = 12 m',
    latexForm: '\\Delta x = (-4)(3) = -12\\text{ m}, \\quad D = |-4| \\times 3 = 12\\text{ m}',
    status: 'VERIFIED',
    notes: 'Confirms proper handling of negative displacement with positive absolute distance.'
  },
  {
    id: 'CASE_D',
    name: 'Direction Reversal & Distance Divergence',
    given: 'u = 10 m/s, a = -5 m/s², t = 4 s',
    computed: 'v = -10 m/s, t_turn = 2 s, s = 0 m, D = 20 m',
    latexForm: 't_{\\text{turn}} = 2\\text{ s}, \\; s(2) = 10\\text{ m}, \\; s(4) = 0\\text{ m}, \\; D = 10 + 10 = 20\\text{ m}',
    status: 'VERIFIED',
    notes: 'Critical test case: displacement returns to zero, but total distance is 20 m due to turn around at t = 2 s.'
  },
  {
    id: 'CASE_E',
    name: 'Braking to Complete Rest (Stopping Distance)',
    given: 'u = 20 m/s, a = -4 m/s²',
    computed: 't_stop = 5 s, D_stop = 50 m',
    latexForm: 't_{\\text{stop}} = \\frac{20}{4} = 5\\text{ s}, \\quad D_{\\text{stop}} = \\frac{20^2}{2(4)} = 50\\text{ m}',
    status: 'VERIFIED',
    notes: 'Validates stopping time and quadratic stopping distance formula.'
  },
  {
    id: 'CASE_F',
    name: 'Vertical Projection under Gravity (g = 9.8 m/s²)',
    given: 'u = 19.6 m/s, g = 9.8 m/s²',
    computed: 't_up = 2 s, H = 19.6 m, T = 4 s',
    latexForm: 't_{\\text{up}} = \\frac{19.6}{9.8} = 2\\text{ s}, \\quad H = \\frac{19.6^2}{2(9.8)} = 19.6\\text{ m}, \\quad T = 4\\text{ s}',
    status: 'VERIFIED',
    notes: 'Confirms exact vertical upward throw metrics with standard gravitational acceleration.'
  },
  {
    id: 'CASE_G',
    name: 'Successive Equal Intervals & Invariant Difference',
    given: 'u = 2 m/s, a = 2 m/s², Δt = 1 s',
    computed: 's₁ = 3 m, s₂ = 5 m, s₃ = 7 m, Δs = 2 m',
    latexForm: 's_1 = 3, \\; s_2 = 5, \\; s_3 = 7 \\implies \\Delta s = 2\\text{ m} = a(\\Delta t)^2',
    status: 'VERIFIED',
    notes: 'Validates nth-second formula s_n = u + a/2(2n-1) and invariance of successive differences.'
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // ── MODULE 01: Instantaneous Velocity and Speed ────────────────────────────
  {
    id: 'eq_disp_1d',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'formula',
    title: 'Displacement in One Dimension',
    subtitle: 'Change in position coordinate',
    latex: '\\Delta x = x_2 - x_1',
    plainTextEquation: 'Delta_x = x2 - x1',
    searchTerms: ['displacement', 'delta x', 'position change', 'vector', '1d position'],
    aliases: ['Displacement vector in 1D', 'Position shift'],
    variables: [
      { symbol: '\\Delta x', meaning: 'Displacement', unit: 'm' },
      { symbol: 'x_1', meaning: 'Initial position coordinate at time t₁', unit: 'm' },
      { symbol: 'x_2', meaning: 'Final position coordinate at time t₂', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The net straight-line vector change in position from initial coordinate x₁ to final coordinate x₂. In one-dimensional motion along a straight line, direction is fully specified by an algebraic sign (+ or -).',
    whenToUse: 'When evaluating net translation of a particle between two points or reading start and end coordinates on a position axis.',
    validityConditions: 'Valid for all 1D motions regardless of acceleration or path taken between endpoints.',
    restrictions: 'Does not convey total path length traveled if turning points occurred between t₁ and t₂.',
    examInsight: 'Displacement depends solely on the initial and final states (state function in mechanics), whereas total distance is path-dependent.',
    relatedFormulaIds: ['eq_dist_disp_ineq', 'eq_v_avg', 'eq_int_v_disp']
  },
  {
    id: 'eq_dist_disp_ineq',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'rule',
    title: 'Distance vs Displacement Inequality',
    subtitle: 'Fundamental kinematic inequality',
    latex: 'D \\ge |\\Delta x|',
    plainTextEquation: 'Distance >= |Displacement|',
    searchTerms: ['distance vs displacement', 'inequality', 'path length', 'turnaround'],
    aliases: ['Path length vs displacement magnitude'],
    variables: [
      { symbol: 'D', meaning: 'Total distance traveled (path length)', unit: 'm' },
      { symbol: '\\Delta x', meaning: 'Net displacement', unit: 'm' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The total distance traveled D is always greater than or equal to the absolute magnitude of the displacement |Δx|. Equality holds if and only if the motion is strictly unidirectional along the straight line without any reversal of direction.',
    whenToUse: 'Whenever asked whether distance can equal displacement, or when evaluating particles that reverse velocity.',
    validityConditions: 'Always valid in classical kinematics.',
    restrictions: 'D = |Δx| holds ONLY when velocity does not change sign during the entire motion.',
    examInsight: 'The ratio |Δx| / D is always ≤ 1. It equals 1 for unidirectional motion and 0 for any closed round trip.',
    relatedFormulaIds: ['eq_disp_1d', 'eq_v_speed_avg', 'eq_int_speed_dist']
  },
  {
    id: 'eq_v_avg',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'formula',
    title: 'Average Velocity',
    subtitle: 'Ratio of displacement to elapsed time',
    latex: 'v_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t} = \\frac{x_2 - x_1}{t_2 - t_1}',
    plainTextEquation: 'v_avg = Delta_x / Delta_t = (x2 - x1) / (t2 - t1)',
    searchTerms: ['average velocity', 'v avg', 'displacement over time', 'secant slope'],
    aliases: ['Mean velocity', 'Secant slope on x-t graph'],
    variables: [
      { symbol: 'v_{\\text{avg}}', meaning: 'Average velocity', unit: 'm/s' },
      { symbol: '\\Delta x', meaning: 'Net displacement', unit: 'm' },
      { symbol: '\\Delta t', meaning: 'Elapsed time interval', unit: 's' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'The net displacement divided by the total time taken. Graphically, it is the slope of the secant line connecting points (t₁, x₁) and (t₂, x₂) on the position-time (x-t) curve.',
    whenToUse: 'When examining net transport over an extended finite time interval Δt.',
    validityConditions: 'Valid for any interval Δt > 0.',
    restrictions: 'Does not reflect speed variations or momentary pauses occurring inside the interval.',
    examInsight: 'Average velocity can be zero even if the particle traveled millions of kilometers, provided it returned to its start point (x₂ = x₁).',
    relatedFormulaIds: ['eq_disp_1d', 'eq_v_speed_avg', 'eq_v_inst']
  },
  {
    id: 'eq_v_speed_avg',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'formula',
    title: 'Average Speed',
    subtitle: 'Ratio of total path length to elapsed time',
    latex: 'v_{\\text{speed,avg}} = \\frac{D}{\\Delta t}',
    plainTextEquation: 'v_speed_avg = D / Delta_t',
    searchTerms: ['average speed', 'path length over time', 'total distance', 'scalar speed'],
    aliases: ['Mean speed', 'Total distance / total time'],
    variables: [
      { symbol: 'v_{\\text{speed,avg}}', meaning: 'Average speed', unit: 'm/s' },
      { symbol: 'D', meaning: 'Total distance traveled', unit: 'm' },
      { symbol: '\\Delta t', meaning: 'Total elapsed time', unit: 's' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'The scalar total distance traversed divided by the total time taken. Because D ≥ |Δx|, average speed is always greater than or equal to the magnitude of average velocity: v_{speed,avg} ≥ |v_{avg}|.',
    whenToUse: 'When evaluating odometer readings, fuel consumption, or overall rate of covering ground.',
    validityConditions: 'Always valid; D is strictly non-decreasing with time.',
    restrictions: 'Average speed cannot be negative. If motion occurred (D > 0), average speed is strictly positive.',
    examInsight: 'Never compute average speed as (v₁ + v₂)/2 unless the time spent at each speed is identical!',
    relatedFormulaIds: ['eq_v_avg', 'eq_dist_disp_ineq', 'eq_v_inst_speed']
  },
  {
    id: 'eq_v_inst',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'formula',
    title: 'Instantaneous Velocity',
    subtitle: 'First derivative of position with respect to time',
    latex: 'v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}',
    plainTextEquation: 'v = dx/dt',
    searchTerms: ['instantaneous velocity', 'dx/dt', 'tangent slope', 'derivative', 'calculus'],
    aliases: ['dx/dt', 'Tangent slope of x-t curve'],
    variables: [
      { symbol: 'v', meaning: 'Instantaneous velocity at time t', unit: 'm/s' },
      { symbol: 'x(t)', meaning: 'Position function as a function of time', unit: 'm' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'The exact velocity of a particle at a specific instant of time t. Mathematically defined as the first time-derivative of position coordinate x(t). Graphically represents the tangent slope on the x-t graph.',
    whenToUse: 'When position coordinate is expressed as a continuous mathematical function x(t) and speed/velocity at a specific clock time is needed.',
    validityConditions: 'Requires x(t) to be differentiable at time t.',
    restrictions: 'If x(t) has a cusp or discontinuity, instantaneous velocity does not exist at that point.',
    examInsight: 'If v = dx/dt = 0 at time t₀, the particle is momentarily at rest or changing direction. Look for extrema of x(t).',
    relatedFormulaIds: ['eq_v_inst_speed', 'eq_a_inst', 'eq_uniform_motion_x']
  },
  {
    id: 'eq_v_inst_speed',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'rule',
    title: 'Instantaneous Speed vs Magnitude of Velocity',
    subtitle: 'Exact instantaneous equality rule',
    latex: '|v| = \\left|\\frac{dx}{dt}\\right| = v_{\\text{instantaneous speed}}',
    plainTextEquation: '|v| = |dx/dt| = instantaneous speed',
    searchTerms: ['instantaneous speed', 'magnitude of velocity', 'speedometer reading'],
    aliases: ['Speed as magnitude of velocity'],
    variables: [
      { symbol: '|v|', meaning: 'Magnitude of instantaneous velocity', unit: 'm/s' },
      { symbol: 'dx/dt', meaning: 'Instantaneous velocity coordinate', unit: 'm/s' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'At any given infinitesimal instant, the instantaneous speed is identically equal to the absolute value (magnitude) of the instantaneous velocity. While average speed is NOT necessarily |v_{avg}|, instantaneous speed IS ALWAYS |v|.',
    whenToUse: 'When distinguishing instantaneous properties from finite-interval averages.',
    validityConditions: 'Universally valid at all points where dx/dt is defined.',
    restrictions: 'Holds only for instantaneous limits as Δt → 0. Over finite intervals, average speed ≥ |average velocity|.',
    examInsight: 'A vehicle speedometer reads instantaneous speed, which matches |v| at that split second.',
    relatedFormulaIds: ['eq_v_inst', 'eq_v_speed_avg']
  },
  {
    id: 'eq_uniform_motion_x',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'formula',
    title: 'Position in Uniform Velocity Motion',
    subtitle: 'Constant velocity linear equation',
    latex: 'x(t) = x_0 + vt',
    plainTextEquation: 'x(t) = x0 + v * t',
    searchTerms: ['uniform motion', 'constant velocity', 'x = x0 + vt', 'linear position'],
    aliases: ['Zero acceleration motion', 'Uniform 1D translation'],
    variables: [
      { symbol: 'x(t)', meaning: 'Position at time t', unit: 'm' },
      { symbol: 'x_0', meaning: 'Initial position at t = 0', unit: 'm' },
      { symbol: 'v', meaning: 'Constant uniform velocity', unit: 'm/s' },
      { symbol: 't', meaning: 'Time elapsed', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Describes the linear position-time relationship of a particle moving with constant velocity (zero acceleration). Graphically represented by a straight line on an x-t graph with constant slope v.',
    whenToUse: 'When acceleration is zero (a = 0) or forces are balanced.',
    validityConditions: 'Strictly valid only when acceleration a = 0 throughout the motion.',
    restrictions: 'Cannot be used if any net force acts or if speed changes.',
    examInsight: 'If two objects in uniform motion start at x_A and x_B with velocities v_A and v_B, they collide when x_A + v_A t = x_B + v_B t.',
    relatedFormulaIds: ['eq_v_inst', 'eq_kin_2_disp']
  },
  {
    id: 'eq_int_v_disp',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'formula',
    title: 'Displacement from Velocity Integral',
    subtitle: 'Area under the velocity-time curve',
    latex: '\\Delta x = x(t_2) - x(t_1) = \\int_{t_1}^{t_2} v(t)\\,dt',
    plainTextEquation: 'Delta_x = Integral(v(t), t1, t2)',
    searchTerms: ['integral v dt', 'displacement integral', 'area under v-t', 'signed area'],
    aliases: ['Calculus definition of displacement', '∫ v dt'],
    variables: [
      { symbol: '\\Delta x', meaning: 'Net displacement', unit: 'm' },
      { symbol: 'v(t)', meaning: 'Velocity function of time', unit: 'm/s' },
      { symbol: 't_1, t_2', meaning: 'Integration time limits', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The definite integral of the velocity function with respect to time over the interval [t₁, t₂]. Graphically equals the net signed area bounded between the v(t) curve and the horizontal time axis.',
    whenToUse: 'When velocity is given as a variable function v(t) or as a graph on a v-t coordinate plane.',
    validityConditions: 'Requires v(t) to be integrable on [t₁, t₂].',
    restrictions: 'Does not yield total distance if v(t) changes sign inside [t₁, t₂].',
    examInsight: 'Area above the time axis contributes positive displacement; area below the axis contributes negative displacement.',
    relatedFormulaIds: ['eq_disp_1d', 'eq_int_speed_dist', 'eq_kin_2_disp']
  },
  {
    id: 'eq_int_speed_dist',
    chapterId: 'phy_kinematics_1d',
    moduleId: 1,
    moduleTitle: 'Instantaneous Velocity and Speed',
    entryType: 'formula',
    title: 'Total Distance from Speed Integral',
    subtitle: 'Absolute unsigned area under velocity curve',
    latex: 'D = \\int_{t_1}^{t_2} |v(t)|\\,dt',
    plainTextEquation: 'Distance = Integral(|v(t)|, t1, t2)',
    searchTerms: ['distance integral', 'integral |v| dt', 'total path length calculus', 'unsigned area'],
    aliases: ['Absolute area under v-t graph', '∫ |v| dt'],
    variables: [
      { symbol: 'D', meaning: 'Total distance traveled', unit: 'm' },
      { symbol: '|v(t)|', meaning: 'Instantaneous speed function', unit: 'm/s' },
      { symbol: 't_1, t_2', meaning: 'Time boundaries', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The total path length traveled by integrating the absolute value of velocity over time. Graphically corresponds to reflecting all negative portions of the v-t graph above the axis and taking the total positive area.',
    whenToUse: 'When a particle reverses direction (v crosses 0) and total distance is requested.',
    validityConditions: 'Always valid for continuous or piecewise continuous velocity.',
    restrictions: 'Requires splitting the integral at every zero-crossing where v(t) = 0.',
    examInsight: 'To evaluate by hand: solve v(t) = 0 for turning times t_turn, split ∫ = ∫_{t1}^{t_turn} + ∫_{t_turn}^{t2}, and sum absolute magnitudes.',
    relatedFormulaIds: ['eq_dist_disp_ineq', 'eq_int_v_disp', 'eq_turning_point']
  },

  // ── MODULE 02: Acceleration ────────────────────────────────────────────────
  {
    id: 'eq_a_avg',
    chapterId: 'phy_kinematics_1d',
    moduleId: 2,
    moduleTitle: 'Acceleration',
    entryType: 'formula',
    title: 'Average Acceleration',
    subtitle: 'Rate of change of velocity over finite interval',
    latex: 'a_{\\text{avg}} = \\frac{\\Delta v}{\\Delta t} = \\frac{v_2 - v_1}{t_2 - t_1}',
    plainTextEquation: 'a_avg = Delta_v / Delta_t = (v2 - v1) / (t2 - t1)',
    searchTerms: ['average acceleration', 'a avg', 'rate of velocity change', 'secant on v-t'],
    aliases: ['Secant slope on v-t graph'],
    variables: [
      { symbol: 'a_{\\text{avg}}', meaning: 'Average acceleration', unit: 'm/s²' },
      { symbol: '\\Delta v', meaning: 'Change in velocity (v₂ - v₁)', unit: 'm/s' },
      { symbol: '\\Delta t', meaning: 'Elapsed time interval', unit: 's' }
    ],
    siUnit: 'm s⁻² (meter per second squared)',
    dimensionalFormula: '[M^0 L^1 T^{-2}]',
    description: 'The change in velocity divided by the time taken. Graphically equals the slope of the secant line connecting two points on the velocity-time (v-t) graph.',
    whenToUse: 'When initial and final velocities across a finite time span are known.',
    validityConditions: 'Valid for all finite intervals Δt > 0.',
    restrictions: 'Provides no information about acceleration fluctuations within the interval.',
    examInsight: 'Average acceleration has the same direction as the change in velocity vector Δv, not necessarily the velocity vector itself.',
    relatedFormulaIds: ['eq_a_inst', 'eq_kin_1_vel']
  },
  {
    id: 'eq_a_inst',
    chapterId: 'phy_kinematics_1d',
    moduleId: 2,
    moduleTitle: 'Acceleration',
    entryType: 'formula',
    title: 'Instantaneous Acceleration',
    subtitle: 'First time-derivative of velocity',
    latex: 'a = \\lim_{\\Delta t \\to 0} \\frac{\\Delta v}{\\Delta t} = \\frac{dv}{dt}',
    plainTextEquation: 'a = dv/dt',
    searchTerms: ['instantaneous acceleration', 'dv/dt', 'tangent slope v-t', 'derivative'],
    aliases: ['dv/dt', 'Slope of v-t curve'],
    variables: [
      { symbol: 'a', meaning: 'Instantaneous acceleration at time t', unit: 'm/s²' },
      { symbol: 'v(t)', meaning: 'Velocity function of time', unit: 'm/s' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    siUnit: 'm s⁻² (meter per second squared)',
    dimensionalFormula: '[M^0 L^1 T^{-2}]',
    description: 'The rate of change of velocity at an exact instant of time. Graphically represents the slope of the tangent line to the velocity-time curve at that specific point.',
    whenToUse: 'When velocity is given as an algebraic function v(t).',
    validityConditions: 'Requires v(t) to be differentiable at time t.',
    restrictions: 'Instantaneous acceleration can change sign instantly in idealized models, but physically implies impulse.',
    examInsight: 'When a particle changes direction, v = 0 momentarily, but instantaneous acceleration dv/dt can be nonzero!',
    relatedFormulaIds: ['eq_a_avg', 'eq_a_second_deriv', 'eq_a_chain_rule']
  },
  {
    id: 'eq_a_second_deriv',
    chapterId: 'phy_kinematics_1d',
    moduleId: 2,
    moduleTitle: 'Acceleration',
    entryType: 'formula',
    title: 'Acceleration as Second Derivative of Position',
    subtitle: 'Curvature and concavity of position-time graph',
    latex: 'a = \\frac{d^2x}{dt^2}',
    plainTextEquation: 'a = d^2x/dt^2',
    searchTerms: ['second derivative', 'd2x/dt2', 'curvature', 'concavity', 'x-t shape'],
    aliases: ['d²x/dt²', 'Curvature of x-t graph'],
    variables: [
      { symbol: 'a', meaning: 'Acceleration', unit: 'm/s²' },
      { symbol: 'x(t)', meaning: 'Position function', unit: 'm' }
    ],
    siUnit: 'm s⁻² (meter per second squared)',
    dimensionalFormula: '[M^0 L^1 T^{-2}]',
    description: 'Acceleration expressed as the second time derivative of the position function. Graphically corresponds to the concavity (curvature) of the position-time (x-t) graph: a > 0 is concave up (smile shape), a < 0 is concave down (frown shape).',
    whenToUse: 'When position coordinate x(t) is given and acceleration is required, or when analyzing inflection points on x-t curves.',
    validityConditions: 'Position x(t) must be twice differentiable.',
    restrictions: 'Inflection points on an x-t graph (d²x/dt² = 0) correspond to points of zero acceleration.',
    examInsight: 'Concave upward on x-t always means a > 0, even if the curve is sloping downwards (v < 0).',
    relatedFormulaIds: ['eq_v_inst', 'eq_a_inst']
  },
  {
    id: 'eq_int_a_vel',
    chapterId: 'phy_kinematics_1d',
    moduleId: 2,
    moduleTitle: 'Acceleration',
    entryType: 'formula',
    title: 'Velocity Change from Acceleration Integral',
    subtitle: 'Area under the acceleration-time curve',
    latex: '\\Delta v = v(t_2) - v(t_1) = \\int_{t_1}^{t_2} a(t)\\,dt',
    plainTextEquation: 'Delta_v = Integral(a(t), t1, t2)',
    searchTerms: ['integral a dt', 'velocity change integral', 'area under a-t', 'delta v'],
    aliases: ['∫ a dt', 'Area of a-t graph'],
    variables: [
      { symbol: '\\Delta v', meaning: 'Change in velocity', unit: 'm/s' },
      { symbol: 'a(t)', meaning: 'Acceleration function of time', unit: 'm/s²' },
      { symbol: 't_1, t_2', meaning: 'Time boundaries', unit: 's' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'The net change in velocity Δv obtained by integrating acceleration over time. Graphically equals the signed area under the a-t graph between t₁ and t₂.',
    whenToUse: 'When acceleration is given as a time-dependent function a(t) or as an a-t graph.',
    validityConditions: 'Valid for any integrable acceleration profile.',
    restrictions: 'Yields the CHANGE in velocity (v₂ - v₁), NOT final velocity v₂ directly, unless initial velocity v₁ is added.',
    examInsight: 'Common trap: students forget to add initial velocity u: v(t) = u + ∫₀ᵗ a(t) dt.',
    relatedFormulaIds: ['eq_a_inst', 'eq_kin_1_vel']
  },
  {
    id: 'eq_a_chain_rule',
    chapterId: 'phy_kinematics_1d',
    moduleId: 2,
    moduleTitle: 'Acceleration',
    entryType: 'formula',
    title: 'Acceleration via Chain Rule (Position Domain)',
    subtitle: 'Kinematic equation in spatial coordinate',
    latex: 'a = v \\frac{dv}{dx} = \\frac{d}{dx}\\left(\\frac{1}{2}v^2\\right)',
    plainTextEquation: 'a = v * (dv/dx) = d/dx(1/2 * v^2)',
    searchTerms: ['v dv/dx', 'chain rule acceleration', 'position dependent acceleration', 'a(x)'],
    aliases: ['v dv/dx', 'Spatial acceleration form'],
    variables: [
      { symbol: 'a', meaning: 'Acceleration', unit: 'm/s²' },
      { symbol: 'v', meaning: 'Instantaneous velocity', unit: 'm/s' },
      { symbol: 'dv/dx', meaning: 'Spatial gradient of velocity', unit: 's⁻¹' },
      { symbol: 'x', meaning: 'Position coordinate', unit: 'm' }
    ],
    siUnit: 'm s⁻² (meter per second squared)',
    dimensionalFormula: '[M^0 L^1 T^{-2}]',
    description: 'Derived via chain rule: a = dv/dt = (dv/dx)(dx/dt) = v (dv/dx). This is the key equation when acceleration is specified as a function of position a(x) rather than time t.',
    whenToUse: 'When given a = f(x) (e.g. spring force, gravitational field) or v = f(x).',
    validityConditions: 'Requires v(x) to be differentiable with respect to position x.',
    restrictions: 'Cannot be integrated with dt directly. Must separate variables: ∫ v dv = ∫ a(x) dx.',
    examInsight: 'Integrating both sides gives 1/2 v₂² - 1/2 v₁² = ∫ a(x) dx, which is the direct kinematic precursor to the Work-Energy Theorem (W = ΔK)!',
    relatedFormulaIds: ['eq_a_inst', 'eq_kin_3_vel_sq']
  },
  {
    id: 'eq_uniform_accel_cond',
    chapterId: 'phy_kinematics_1d',
    moduleId: 2,
    moduleTitle: 'Acceleration',
    entryType: 'rule',
    title: 'Uniform Acceleration Condition (Zero Jerk)',
    subtitle: 'Boundary condition for kinematic equations',
    latex: 'a = \\text{constant} \\iff \\frac{da}{dt} = 0 \\quad (\\text{Jerk } j = 0)',
    plainTextEquation: 'a = constant <=> da/dt = 0',
    searchTerms: ['uniform acceleration', 'constant acceleration', 'zero jerk', 'kinematic validity'],
    aliases: ['Condition for SUVAT equations', 'Constant acceleration test'],
    variables: [
      { symbol: 'a', meaning: 'Acceleration', unit: 'm/s²' },
      { symbol: 'da/dt', meaning: 'Jerk (time rate of change of acceleration)', unit: 'm/s³' }
    ],
    siUnit: 'Dimensionless criterion',
    dimensionalFormula: '[M^0 L^0 T^0]',
    description: 'The strict mathematical prerequisite for the 5 standard kinematic equations (v = u + at, etc.). Acceleration must be strictly invariant in both magnitude and direction throughout the elapsed time interval.',
    whenToUse: 'Before applying any kinematic equation, verify that acceleration is a constant numerical value.',
    validityConditions: 'a must not depend on time t, position x, or velocity v.',
    restrictions: 'If a varies with time, position, or speed (e.g. air drag kv, SHM -ω²x), kinematic equations CANNOT be used.',
    examInsight: 'Whenever you see a question where acceleration varies (e.g. a = 2t + 3), immediately abandon algebraic kinematic equations and use calculus (integration).',
    relatedFormulaIds: ['eq_kin_1_vel', 'eq_kin_2_disp', 'eq_kin_3_vel_sq']
  },

  // ── MODULE 03: Kinematic Equations for Uniformly Accelerated Motion ───────
  {
    id: 'eq_kin_1_vel',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'First Kinematic Equation (Velocity-Time)',
    subtitle: 'Eliminates displacement (s)',
    latex: 'v = u + at',
    plainTextEquation: 'v = u + a * t',
    searchTerms: ['v = u + at', 'first kinematic equation', 'velocity time', 'suvat 1'],
    aliases: ['1st equation of motion', 'v(t) for uniform acceleration'],
    variables: [
      { symbol: 'v', meaning: 'Final velocity at time t', unit: 'm/s' },
      { symbol: 'u', meaning: 'Initial velocity at t = 0', unit: 'm/s' },
      { symbol: 'a', meaning: 'Constant uniform acceleration', unit: 'm/s²' },
      { symbol: 't', meaning: 'Time elapsed', unit: 's' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Relates final velocity directly to initial velocity, constant acceleration, and elapsed time. Graphically describes a straight line on the velocity-time (v-t) graph with y-intercept u and slope a.',
    whenToUse: 'When displacement s is neither given nor asked.',
    validityConditions: 'Strictly valid only for constant acceleration (a = const).',
    restrictions: 'All vectors (v, u, a) must adhere to a consistent sign convention (+ or -).',
    examInsight: 'If a particle comes to rest, set v = 0 to get stopping time t = -u/a.',
    relatedFormulaIds: ['eq_kin_2_disp', 'eq_kin_3_vel_sq', 'eq_stopping_time']
  },
  {
    id: 'eq_kin_2_disp',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Second Kinematic Equation (Displacement-Time)',
    subtitle: 'Eliminates final velocity (v)',
    latex: 's = ut + \\frac{1}{2}at^2',
    plainTextEquation: 's = u*t + 0.5 * a * t^2',
    searchTerms: ['s = ut + 1/2at^2', 'second kinematic equation', 'displacement time', 'suvat 2'],
    aliases: ['2nd equation of motion', 's(t) parabola'],
    variables: [
      { symbol: 's', meaning: 'Net displacement (x - x₀)', unit: 'm' },
      { symbol: 'u', meaning: 'Initial velocity', unit: 'm/s' },
      { symbol: 'a', meaning: 'Constant acceleration', unit: 'm/s²' },
      { symbol: 't', meaning: 'Time elapsed', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Relates net displacement to initial velocity, acceleration, and time elapsed. Represents a parabola on the position-time (x-t) graph opening upward if a > 0 and downward if a < 0.',
    whenToUse: 'When final velocity v is not specified and not needed.',
    validityConditions: 'Constant acceleration only; t ≥ 0.',
    restrictions: 'Calculates NET DISPLACEMENT s, which does NOT equal total distance if the particle reversed direction.',
    examInsight: 'Quadratic in t: solving for time when displacement is given often yields two roots. Both may be physical (e.g. passing a window going up and coming down).',
    relatedFormulaIds: ['eq_kin_1_vel', 'eq_kin_3_vel_sq', 'eq_pos_coord_full']
  },
  {
    id: 'eq_kin_3_vel_sq',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Third Kinematic Equation (Velocity-Displacement)',
    subtitle: 'Eliminates elapsed time (t)',
    latex: 'v^2 = u^2 + 2as',
    plainTextEquation: 'v^2 = u^2 + 2 * a * s',
    searchTerms: ['v^2 = u^2 + 2as', 'third kinematic equation', 'time independent', 'suvat 3'],
    aliases: ['3rd equation of motion', 'Velocity-squared relation'],
    variables: [
      { symbol: 'v', meaning: 'Final velocity', unit: 'm/s' },
      { symbol: 'u', meaning: 'Initial velocity', unit: 'm/s' },
      { symbol: 'a', meaning: 'Constant acceleration', unit: 'm/s²' },
      { symbol: 's', meaning: 'Net displacement', unit: 'm' }
    ],
    siUnit: 'm² s⁻² (square meter per square second)',
    dimensionalFormula: '[M^0 L^2 T^{-2}]',
    description: 'Relates velocities directly to displacement without referencing time elapsed. Derived by eliminating t between the first and second kinematic equations or integrating v dv = a ds.',
    whenToUse: 'When time t is completely unknown and irrelevant to the question.',
    validityConditions: 'Valid only for uniform acceleration along a straight line.',
    restrictions: 'Gives v²; when taking the square root, you must choose the sign (+ or -) of v based on the physical direction of motion.',
    examInsight: 'At maximum vertical height, v = 0 ⇒ 0 = u² - 2gH ⇒ H = u²/(2g). Used extensively in energy methods.',
    relatedFormulaIds: ['eq_kin_1_vel', 'eq_kin_2_disp', 'eq_stopping_dist']
  },
  {
    id: 'eq_kin_4_avg_vel',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Fourth Kinematic Equation (Average Velocity Form)',
    subtitle: 'Eliminates acceleration (a)',
    latex: 's = \\left(\\frac{u + v}{2}\\right)t',
    plainTextEquation: 's = ((u + v) / 2) * t',
    searchTerms: ['s = (u+v)/2 * t', 'fourth kinematic equation', 'average velocity displacement', 'suvat 4'],
    aliases: ['Trapezoidal displacement rule', 'Eliminates acceleration'],
    variables: [
      { symbol: 's', meaning: 'Displacement', unit: 'm' },
      { symbol: 'u', meaning: 'Initial velocity', unit: 'm/s' },
      { symbol: 'v', meaning: 'Final velocity', unit: 'm/s' },
      { symbol: 't', meaning: 'Time elapsed', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Expresses displacement as the product of the arithmetic mean of initial and final velocities and time elapsed. Corresponds to finding the area of a trapezoid under the straight-line v-t graph.',
    whenToUse: 'When acceleration is known to be uniform, but its value is not given or needed.',
    validityConditions: 'Holds ONLY when acceleration is constant (ensuring v-t is a straight line).',
    restrictions: 'Fails completely if acceleration varies with time.',
    examInsight: 'Under uniform acceleration, average velocity is exactly equal to the simple mean of initial and final velocities: v_avg = (u + v)/2.',
    relatedFormulaIds: ['eq_kin_1_vel', 'eq_kin_2_disp', 'eq_v_avg_mean']
  },
  {
    id: 'eq_kin_5_reverse',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Fifth Kinematic Equation (Reverse Time Form)',
    subtitle: 'Eliminates initial velocity (u)',
    latex: 's = vt - \\frac{1}{2}at^2',
    plainTextEquation: 's = v*t - 0.5 * a * t^2',
    searchTerms: ['s = vt - 1/2at^2', 'fifth kinematic equation', 'reverse kinematics', 'suvat 5'],
    aliases: ['5th equation of motion', 'Displacement using final velocity'],
    variables: [
      { symbol: 's', meaning: 'Displacement', unit: 'm' },
      { symbol: 'v', meaning: 'Final velocity', unit: 'm/s' },
      { symbol: 'a', meaning: 'Constant acceleration', unit: 'm/s²' },
      { symbol: 't', meaning: 'Time elapsed', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Derived by substituting u = v - at into s = ut + 1/2 at². Allows direct calculation of displacement when final velocity v is known but initial launch velocity u is unknown.',
    whenToUse: 'Particularly convenient in braking problems where the object comes to rest (v = 0).',
    validityConditions: 'Constant acceleration only.',
    restrictions: 'Notice the minus sign before the 1/2 at² term.',
    examInsight: 'For a car braking to rest (v = 0), s = 0 - 1/2 (-|a|) t² = 1/2 |a| t².',
    relatedFormulaIds: ['eq_kin_2_disp', 'eq_stopping_dist']
  },
  {
    id: 'eq_pos_coord_full',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Full Coordinate Position-Time Equation',
    subtitle: 'Accounting for initial position coordinate x₀',
    latex: 'x(t) = x_0 + ut + \\frac{1}{2}at^2',
    plainTextEquation: 'x(t) = x0 + u*t + 0.5*a*t^2',
    searchTerms: ['x(t) = x0 + ut + 1/2at^2', 'position coordinate', 'initial position', 'coordinate origin'],
    aliases: ['General 1D coordinate equation'],
    variables: [
      { symbol: 'x(t)', meaning: 'Position coordinate at time t', unit: 'm' },
      { symbol: 'x_0', meaning: 'Initial position coordinate at t = 0', unit: 'm' },
      { symbol: 'u', meaning: 'Initial velocity', unit: 'm/s' },
      { symbol: 'a', meaning: 'Constant acceleration', unit: 'm/s²' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The general trajectory equation on a 1D position axis with non-zero initial position x₀. Displacement s equals x(t) - x₀.',
    whenToUse: 'When the motion does not start at the origin (x₀ ≠ 0) or when analyzing meeting points of two moving bodies.',
    validityConditions: 'Constant acceleration only.',
    restrictions: 'Sign of x₀ depends on which side of the origin the motion begins.',
    examInsight: 'Two bodies 1 and 2 collide when their coordinate functions intersect: x₁(t) = x₂(t).',
    relatedFormulaIds: ['eq_kin_2_disp', 'eq_uniform_motion_x']
  },
  {
    id: 'eq_arbitrary_start_time',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Kinematic Form with Arbitrary Starting Time',
    subtitle: 'Motion beginning at clock time t₀ ≠ 0',
    latex: 'x(t) = x_0 + u_0(t - t_0) + \\frac{1}{2}a(t - t_0)^2',
    plainTextEquation: 'x(t) = x0 + u0*(t - t0) + 0.5*a*(t - t0)^2',
    searchTerms: ['t - t0', 'arbitrary start time', 'delayed start', 'time shift'],
    aliases: ['Time-shifted kinematic equation'],
    variables: [
      { symbol: 'x(t)', meaning: 'Position at time t', unit: 'm' },
      { symbol: 't_0', meaning: 'Initial clock time when motion begins', unit: 's' },
      { symbol: 'u_0', meaning: 'Velocity at time t₀', unit: 'm/s' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Accounts for particles that begin accelerating at a delayed clock time t₀ rather than at t = 0. All time terms t are replaced with elapsed duration (t - t₀).',
    whenToUse: 'When one particle starts moving after a delay relative to another (e.g. police car starting 2 seconds after speeder passes).',
    validityConditions: 'Valid for t ≥ t₀ under constant acceleration a.',
    restrictions: 'Before t₀, the equation is not valid (particle may be at rest or moving under different rules).',
    examInsight: 'Setting Δt = t - t₀ prevents algebra errors when synchronizing multiple timers.',
    relatedFormulaIds: ['eq_pos_coord_full', 'eq_kin_2_disp']
  },
  {
    id: 'eq_motion_from_rest',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Motion Starting from Rest (u = 0)',
    subtitle: 'Simplified relationships for zero initial velocity',
    latex: 'v = at, \\quad s = \\frac{1}{2}at^2, \\quad v^2 = 2as, \\quad t = \\sqrt{\\frac{2s}{a}}',
    plainTextEquation: 'v = a*t, s = 0.5*a*t^2, v^2 = 2*a*s, t = sqrt(2s/a)',
    searchTerms: ['from rest', 'u = 0', 'starting from rest', 'simplified suvat'],
    aliases: ['Rest kinematics', 'Zero initial speed equations'],
    variables: [
      { symbol: 'v', meaning: 'Speed acquired', unit: 'm/s' },
      { symbol: 's', meaning: 'Distance traversed', unit: 'm' },
      { symbol: 'a', meaning: 'Acceleration', unit: 'm/s²' },
      { symbol: 't', meaning: 'Time taken', unit: 's' }
    ],
    siUnit: 'Standard SI kinematic units',
    dimensionalFormula: 'Various',
    description: 'High-frequency special case where initial velocity is zero (u = 0). Displacement and distance are identical because no turnaround can occur from rest without an opposing force.',
    whenToUse: 'When words like "starts from rest", "released gently", or "dropped" appear in the problem statement.',
    validityConditions: 'u = 0 and a = const.',
    restrictions: 'Cannot be used if body possessed non-zero initial speed.',
    examInsight: 'Time to cover distance s from rest scales with √s: t ∝ √s.',
    relatedFormulaIds: ['eq_kin_1_vel', 'eq_kin_2_disp', 'eq_free_fall_rest']
  },
  {
    id: 'eq_zero_accel_case',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Zero Acceleration Special Case (a = 0)',
    subtitle: 'Uniform linear motion degenerate limit',
    latex: 'v = u = \\text{constant}, \\quad s = vt',
    plainTextEquation: 'v = u, s = v * t',
    searchTerms: ['a = 0', 'zero acceleration', 'constant speed', 'uniform velocity'],
    aliases: ['Inertial motion', 'Zero net force motion'],
    variables: [
      { symbol: 'v', meaning: 'Uniform velocity', unit: 'm/s' },
      { symbol: 's', meaning: 'Displacement', unit: 'm' },
      { symbol: 't', meaning: 'Time', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The degenerate limit of the kinematic equations when net acceleration vanishes (a = 0). Newton’s First Law in action: velocity remains strictly invariant.',
    whenToUse: 'Terminal velocity stages, cruising at steady highway speed, or horizontal motion of projectiles.',
    validityConditions: 'Net force = 0, a = 0.',
    restrictions: 'Fails immediately when accelerating or braking.',
    examInsight: 'In 2D projectile motion, horizontal component follows this exact equation: x = (u cos θ) t.',
    relatedFormulaIds: ['eq_uniform_motion_x', 'eq_kin_2_disp']
  },
  {
    id: 'eq_stopping_time',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Stopping Time under Retardation',
    subtitle: 'Time required to bring moving body to complete rest',
    latex: 't_{\\text{stop}} = \\frac{u}{|a|}',
    plainTextEquation: 't_stop = u / |a|',
    searchTerms: ['stopping time', 't_stop', 'time to rest', 'braking time'],
    aliases: ['Time to stop', 'Braking duration'],
    variables: [
      { symbol: 't_{\\text{stop}}', meaning: 'Stopping time', unit: 's' },
      { symbol: 'u', meaning: 'Initial speed', unit: 'm/s' },
      { symbol: '|a|', meaning: 'Magnitude of deceleration / retarding acceleration', unit: 'm/s²' }
    ],
    siUnit: 's (second)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    description: 'The time required for an object moving with initial speed u to come to rest under constant retarding acceleration of magnitude |a|. Derived by setting v = 0 in v = u - |a|t.',
    whenToUse: 'When calculating how long braking takes before coming to a complete stop.',
    validityConditions: 'Deceleration |a| must be constant and oppose velocity until v = 0.',
    restrictions: 'Assumes braking force stops acting once object reaches zero velocity (does not push it backward).',
    examInsight: 'Stopping time is linearly proportional to initial speed: t_stop ∝ u.',
    relatedFormulaIds: ['eq_stopping_dist', 'eq_kin_1_vel']
  },
  {
    id: 'eq_stopping_dist',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Stopping Distance (Braking Distance)',
    subtitle: 'Distance covered before coming to complete halt',
    latex: 'D_{\\text{stop}} = \\frac{u^2}{2|a|}',
    plainTextEquation: 'D_stop = u^2 / (2 * |a|)',
    searchTerms: ['stopping distance', 'braking distance', 'u^2 / 2a', 'skid distance'],
    aliases: ['Braking distance', 'Distance to rest'],
    variables: [
      { symbol: 'D_{\\text{stop}}', meaning: 'Stopping distance', unit: 'm' },
      { symbol: 'u', meaning: 'Initial speed before brakes applied', unit: 'm/s' },
      { symbol: '|a|', meaning: 'Magnitude of retarding acceleration', unit: 'm/s²' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The distance an object slides or rolls while slowing to rest under constant deceleration |a|. Derived by setting v = 0 in v² = u² - 2|a|s.',
    whenToUse: 'Braking calculations, minimum stopping distance of vehicles, or maximum penetration into a medium.',
    validityConditions: 'Constant deceleration until v = 0.',
    restrictions: 'Does not include driver reaction distance (d_reaction = u · t_reaction). Total stopping distance is u·t_r + u²/(2a).',
    examInsight: 'Crucial scaling law: D_stop ∝ u². If car speed doubles, stopping distance quadruples (factor of 4)!',
    relatedFormulaIds: ['eq_stopping_time', 'eq_kin_3_vel_sq']
  },
  {
    id: 'eq_turning_point',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Turning Instant (Direction Reversal Time)',
    subtitle: 'Time when particle momentarily stops and reverses direction',
    latex: 't_{\\text{turn}} = -\\frac{u}{a}',
    plainTextEquation: 't_turn = -u / a',
    searchTerms: ['turning point', 't_turn', 'direction reversal', 'momentary rest'],
    aliases: ['Reversal instant', 'Time of zero velocity'],
    variables: [
      { symbol: 't_{\\text{turn}}', meaning: 'Instant of direction reversal', unit: 's' },
      { symbol: 'u', meaning: 'Initial velocity', unit: 'm/s' },
      { symbol: 'a', meaning: 'Constant acceleration (must oppose u)', unit: 'm/s²' }
    ],
    siUnit: 's (second)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    description: 'The exact clock time at which the velocity of a particle passes through zero (v = 0) and reverses sign, occurring only when initial velocity u and constant acceleration a possess opposite signs.',
    whenToUse: 'Essential step before calculating total distance traveled whenever u and a have opposing signs.',
    validityConditions: 'u and a must have opposing algebraic signs (u · a < 0).',
    restrictions: 'If u and a have the same sign, t_turn is negative (occurred in the past), meaning no turnaround occurs for t > 0.',
    examInsight: 'If asked for total distance in time t, first compute t_turn = -u/a. If 0 < t_turn < t, total distance is D = |s(t_turn)| + |s(t) - s(t_turn)|.',
    relatedFormulaIds: ['eq_dist_disp_ineq', 'eq_int_speed_dist', 'eq_kin_2_disp']
  },
  {
    id: 'eq_nth_sec_disp',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Displacement in the n-th Second',
    subtitle: 'Displacement during the specific 1-second interval from (n-1) to n',
    latex: 's_n = u + \\frac{a}{2}(2n - 1)',
    plainTextEquation: 's_n = u + (a/2) * (2n - 1)',
    searchTerms: ['nth second', 'displacement in nth second', 's_n', '2n-1'],
    aliases: ['Distance in nth second', 'Displacement from (n-1) to n seconds'],
    variables: [
      { symbol: 's_n', meaning: 'Displacement in the n-th second', unit: 'm' },
      { symbol: 'u', meaning: 'Initial velocity', unit: 'm/s' },
      { symbol: 'a', meaning: 'Constant acceleration', unit: 'm/s²' },
      { symbol: 'n', meaning: 'Index of second (n = 1, 2, 3...)', unit: 'dimensionless' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'Calculates the net displacement covered specifically between clock times t = (n - 1) seconds and t = n seconds: s_n = s(n) - s(n - 1).',
    whenToUse: 'When asked for distance/displacement covered during "the 5th second" or "the last second of motion".',
    validityConditions: 'Constant acceleration throughout the interval; applies to standard 1-second increments.',
    restrictions: 'Dimensionally contains hidden constants: u·(1 s) + 1/2 a·(2n-1)·(1 s)². Do not confuse n with time t.',
    examInsight: 'For motion from rest (u = 0), s_n = a/2 (2n - 1), yielding the famous odd-integer ratio: s₁ : s₂ : s₃ : ... = 1 : 3 : 5 : 7 : ...',
    relatedFormulaIds: ['eq_nth_interval_disp', 'eq_successive_diff', 'eq_motion_from_rest']
  },
  {
    id: 'eq_nth_interval_disp',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Displacement in n-th Equal Time Interval (Δt)',
    subtitle: 'Generalized interval formulation for any arbitrary Δt',
    latex: 's_n = u\\Delta t + \\frac{a}{2}(2n - 1)(\\Delta t)^2',
    plainTextEquation: 's_n = u*Delta_t + 0.5 * a * (2n - 1) * (Delta_t)^2',
    searchTerms: ['nth interval', 'arbitrary delta t', 'generalized nth second'],
    aliases: ['Generalized s_n formula'],
    variables: [
      { symbol: 's_n', meaning: 'Displacement in the n-th interval of duration Δt', unit: 'm' },
      { symbol: '\\Delta t', meaning: 'Duration of each equal time interval', unit: 's' },
      { symbol: 'n', meaning: 'Interval index (n = 1, 2, 3...)', unit: 'dimensionless' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The rigorous dimensionally-explicit generalization of the nth-second formula for consecutive equal time intervals of arbitrary duration Δt.',
    whenToUse: 'When time intervals are given in increments other than 1 second (e.g. intervals of 2 seconds or 0.5 seconds).',
    validityConditions: 'All intervals must have identical duration Δt under constant acceleration.',
    restrictions: 'Applies only when all intervals are equal.',
    examInsight: 'Notice how setting Δt = 1 s reduces this equation cleanly to s_n = u + a/2(2n - 1).',
    relatedFormulaIds: ['eq_nth_sec_disp', 'eq_successive_diff']
  },
  {
    id: 'eq_successive_diff',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'rule',
    title: 'Successive Displacement Difference Invariant',
    subtitle: 'Difference between consecutive equal interval displacements',
    latex: '\\Delta s = s_{n+1} - s_n = a(\\Delta t)^2 = \\text{constant}',
    plainTextEquation: 's_{n+1} - s_n = a * (Delta_t)^2',
    searchTerms: ['successive displacement difference', 'second difference', 's_{n+1} - s_n', 'galileo invariant'],
    aliases: ['Invariant interval difference', 'Constant second difference'],
    variables: [
      { symbol: '\\Delta s', meaning: 'Difference between consecutive displacements', unit: 'm' },
      { symbol: 'a', meaning: 'Constant acceleration', unit: 'm/s²' },
      { symbol: '\\Delta t', meaning: 'Interval duration', unit: 's' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The difference between the displacements covered in any two consecutive equal intervals of duration Δt is strictly constant and equals a(Δt)². Remarkably, this difference is completely independent of initial velocity u and interval index n!',
    whenToUse: 'High-speed problem solving: if distances in consecutive seconds are given, find acceleration instantly via a = s_{n+1} - s_n.',
    validityConditions: 'Constant acceleration and equal interval durations.',
    restrictions: 'Only holds for equal consecutive time spans.',
    examInsight: 'If a particle covers 11 m in one second and 17 m in the next second, acceleration is immediately (17 - 11)/(1)² = 6 m/s²!',
    relatedFormulaIds: ['eq_nth_sec_disp', 'eq_nth_interval_disp']
  },
  {
    id: 'eq_free_fall_rest',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Free Fall from Rest under Gravity',
    subtitle: 'Downward motion in vacuum with u = 0',
    latex: 'v = gt, \\quad h = \\frac{1}{2}gt^2, \\quad v = \\sqrt{2gh}, \\quad t = \\sqrt{\\frac{2h}{g}}',
    plainTextEquation: 'v = g*t, h = 0.5*g*t^2, v = sqrt(2gh), t = sqrt(2h/g)',
    searchTerms: ['free fall', 'dropped from rest', 'h = 1/2gt^2', 'v = sqrt(2gh)', 'gravity'],
    aliases: ['Free fall under gravity', 'Drop from height h'],
    variables: [
      { symbol: 'h', meaning: 'Vertical fall height / distance', unit: 'm' },
      { symbol: 'v', meaning: 'Impact speed after falling through height h', unit: 'm/s' },
      { symbol: 'g', meaning: 'Acceleration due to gravity (approx 9.8 m/s²)', unit: 'm/s²' },
      { symbol: 't', meaning: 'Time of fall', unit: 's' }
    ],
    siUnit: 'Standard SI kinematic units',
    dimensionalFormula: 'Various',
    description: 'Equations governing vertical motion of a body dropped from rest in a uniform gravitational field in vacuum (taking downward as positive).',
    whenToUse: 'When an object is released or dropped from a cliff, tower, or balloon at rest.',
    validityConditions: 'u = 0, constant gravitational acceleration g, negligible air resistance.',
    restrictions: 'Invalid if dropped from a moving vehicle (must include vehicle’s velocity as u) or if terminal velocity is approached.',
    examInsight: 'Impact speed depends solely on vertical drop height h: v = √(2gh). Mass does not appear (equivalence principle).',
    relatedFormulaIds: ['eq_motion_from_rest', 'eq_vert_upward_full']
  },
  {
    id: 'eq_vert_upward_full',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Vertical Upward Motion under Gravity',
    subtitle: 'Taking upward direction as positive (+y)',
    latex: 'v = u - gt, \\quad y(t) = y_0 + ut - \\frac{1}{2}gt^2, \\quad v^2 = u^2 - 2g\\Delta y',
    plainTextEquation: 'v = u - g*t, y(t) = y0 + u*t - 0.5*g*t^2, v^2 = u^2 - 2g*Delta_y',
    searchTerms: ['vertical throw', 'projected upward', 'v = u - gt', 'gravity kinematics'],
    aliases: ['Vertical projection equations', 'Upward motion in vacuum'],
    variables: [
      { symbol: 'y(t)', meaning: 'Vertical height coordinate at time t', unit: 'm' },
      { symbol: 'u', meaning: 'Initial upward launch velocity', unit: 'm/s' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' },
      { symbol: 'v', meaning: 'Vertical velocity at time t (+ going up, - coming down)', unit: 'm/s' }
    ],
    siUnit: 'm (meter) and m s⁻¹',
    dimensionalFormula: 'Various',
    description: 'Kinematic relations for an object projected vertically upward with initial speed u in vacuum, defining upward as positive (+y) so that acceleration a = -g everywhere.',
    whenToUse: 'Any vertical throw problem from ground, bridge, or tower.',
    validityConditions: 'Uniform gravitational acceleration g; no aerodynamic drag.',
    restrictions: 'Sign consistency is vital: if upward is positive, g must have a negative sign (-g) in every equation!',
    examInsight: 'Acceleration is a = -g at every point of the flight, including the exact top where v = 0.',
    relatedFormulaIds: ['eq_max_height_time', 'eq_max_height_val', 'eq_total_flight_time']
  },
  {
    id: 'eq_max_height_time',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Time to Reach Maximum Height (Ascent Time)',
    subtitle: 'Duration of upward climb until v = 0',
    latex: 't_{\\text{up}} = \\frac{u}{g}',
    plainTextEquation: 't_up = u / g',
    searchTerms: ['time of ascent', 't_up', 'time to max height', 'u/g'],
    aliases: ['Ascent duration', 'Time to peak'],
    variables: [
      { symbol: 't_{\\text{up}}', meaning: 'Time to reach maximum height', unit: 's' },
      { symbol: 'u', meaning: 'Initial upward launch speed', unit: 'm/s' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' }
    ],
    siUnit: 's (second)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    description: 'The time taken by a vertically launched body to ascend to its highest point (apex), where vertical velocity momentarily drops to zero (v = 0).',
    whenToUse: 'When asked how long an upward thrown ball takes to reach its crest.',
    validityConditions: 'Vacuum conditions with constant g.',
    restrictions: 'If air resistance is present, t_ascent < u/g.',
    examInsight: 'Time of ascent depends linearly on launch speed u.',
    relatedFormulaIds: ['eq_vert_upward_full', 'eq_max_height_val', 'eq_total_flight_time']
  },
  {
    id: 'eq_max_height_val',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Maximum Height Attained (H)',
    subtitle: 'Peak vertical altitude above projection level',
    latex: 'H = \\frac{u^2}{2g}',
    plainTextEquation: 'H = u^2 / (2 * g)',
    searchTerms: ['maximum height', 'H = u^2 / 2g', 'peak altitude', 'apex height'],
    aliases: ['Peak height', 'Vertical throw apex'],
    variables: [
      { symbol: 'H', meaning: 'Maximum vertical height above launch point', unit: 'm' },
      { symbol: 'u', meaning: 'Initial vertical launch speed', unit: 'm/s' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' }
    ],
    siUnit: 'm (meter)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    description: 'The maximum vertical elevation H attained above the launch level by a projectile thrown vertically with speed u. Derived by setting v = 0 in v² = u² - 2gH.',
    whenToUse: 'When asked for maximum altitude, peak height, or required launch speed to clear a vertical barrier.',
    validityConditions: 'Uniform gravity g; negligible air drag.',
    restrictions: 'Measures height ABOVE PROJECTION POINT. If launched from a cliff of height h₀, total height above ground is h₀ + H.',
    examInsight: 'Maximum height scales quadratically with launch speed: H ∝ u². Doubling launch speed quadruples peak height.',
    relatedFormulaIds: ['eq_max_height_time', 'eq_vert_upward_full', 'eq_stopping_dist']
  },
  {
    id: 'eq_total_flight_time',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'formula',
    title: 'Total Time of Flight (Round Trip)',
    subtitle: 'Time to return to the projection level',
    latex: 'T = 2 t_{\\text{up}} = \\frac{2u}{g}',
    plainTextEquation: 'T = 2 * u / g',
    searchTerms: ['time of flight', 'total flight time', '2u/g', 'round trip time'],
    aliases: ['Round-trip flight duration', 'Time in air'],
    variables: [
      { symbol: 'T', meaning: 'Total time of flight', unit: 's' },
      { symbol: 'u', meaning: 'Initial vertical launch speed', unit: 'm/s' },
      { symbol: 'g', meaning: 'Acceleration due to gravity', unit: 'm/s²' }
    ],
    siUnit: 's (second)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    description: 'The total duration a vertically projected object spends in the air before landing back at the exact same horizontal level from which it was launched.',
    whenToUse: 'When the particle is launched and caught/lands at the identical vertical height (Δy = 0).',
    validityConditions: 'Valid only when launch level and landing level are identical (Δy = 0) in vacuum.',
    restrictions: 'If the body falls past the launch level (e.g. thrown upward from top of a tower to ground below), total time must be solved from -h = ut - 1/2 gt².',
    examInsight: 'By time-reversal symmetry in vacuum, time of ascent exactly equals time of descent: t_up = t_down = u/g.',
    relatedFormulaIds: ['eq_max_height_time', 'eq_max_height_val', 'eq_vert_upward_full']
  },
  {
    id: 'eq_v_avg_mean',
    chapterId: 'phy_kinematics_1d',
    moduleId: 3,
    moduleTitle: 'Kinematic Equations for Uniformly Accelerated Motion',
    entryType: 'rule',
    title: 'Average Velocity Endpoint Mean Rule',
    subtitle: 'Exact equivalence under uniform acceleration',
    latex: 'v_{\\text{avg}} = \\frac{u + v}{2} \\quad (\\text{iff } a = \\text{const})',
    plainTextEquation: 'v_avg = (u + v) / 2 (only for constant acceleration)',
    searchTerms: ['(u+v)/2', 'endpoint mean', 'average velocity uniform acceleration'],
    aliases: ['Arithmetic mean velocity rule'],
    variables: [
      { symbol: 'v_{\\text{avg}}', meaning: 'Average velocity over interval', unit: 'm/s' },
      { symbol: 'u', meaning: 'Initial velocity', unit: 'm/s' },
      { symbol: 'v', meaning: 'Final velocity', unit: 'm/s' }
    ],
    siUnit: 'm s⁻¹ (meter per second)',
    dimensionalFormula: '[M^0 L^1 T^{-1}]',
    description: 'Under uniform acceleration, the average velocity over any time interval is exactly equal to the simple arithmetic average of the initial and final instantaneous velocities.',
    whenToUse: 'To quickly compute displacement s = v_avg · t without calculating acceleration.',
    validityConditions: 'Strictly requires acceleration a to be constant.',
    restrictions: 'Fails if acceleration varies with time or position.',
    examInsight: 'Also represents the instantaneous velocity of the body at the temporal midpoint (t/2) of the motion!',
    relatedFormulaIds: ['eq_kin_4_avg_vel', 'eq_v_avg']
  }
];
