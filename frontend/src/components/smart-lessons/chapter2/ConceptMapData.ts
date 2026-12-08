/**
 * IISER SmartPrep — Chapter 02 Motion in a Straight Line
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 3 Core Syllabus Modules × 8 High-Yield Revision Branches = 24 Comprehensive Branches
 * High-yield formulas, physical derivations, exam traps, active recall, and micro-numericals.
 */

/* ── Type Definitions ─────────────────────────────────────────────────────── */

export type Difficulty = 'foundation' | 'application' | 'challenge';

export interface RecallItem {
  id: string;
  question: string;
  answer: string;
  explanation?: string;
  difficulty: Difficulty;
  conceptId?: string;
}

export interface NumericalExample {
  id: string;
  moduleId: string;
  title: string;
  question: string;
  formula?: string;
  steps: string[];
  answer: string;
  insight: string;
}

export interface ExamTrapItem {
  id: number;
  misconception: string;
  correction: string;
  example?: string;
  reason: string;
}

export interface MasterFormulaItem {
  name: string;
  formulaLatex: string;
  condition: string;
  notes: string;
  category: 'Velocity & Speed' | 'Acceleration' | 'Kinematic Equations' | 'Graphs & Calculus' | 'Free Fall & Stopping';
}

export interface MicroDetail {
  keyIdea: string;
  formula?: string;
  formulaLabel?: string;
  example?: string;
  examTrap?: string;
  recallQuestion: string;
  recallAnswer: string;
  isHighYield?: boolean;
  specialType?:
    | 'xt_positive'
    | 'xt_negative'
    | 'xt_turning'
    | 'vt_constant_a'
    | 'vt_reversal'
    | 'at_constant'
    | 'four_case_signs'
    | 'stopping_distance'
    | 'free_fall_apex';
}

export interface ConceptChildBranch {
  id: string;
  name: string;
  symbol?: string;
  formulaLatex?: string;
  baseUnitExpression?: string;
  memoryCue: string;
  hasTrap?: boolean;
  trapNote?: string;
}

export interface ConceptSubNode {
  id: string;
  code: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  detail: MicroDetail;
  children?: ConceptChildBranch[];
}

export interface ConceptModuleData {
  id: string;
  moduleIndex: number;
  moduleNumber: number;
  streamId: 'stream_a' | 'stream_b';
  title: string;
  shortTitle: string;
  conceptCue: string;
  color: 'cyan' | 'amber' | 'emerald' | 'violet' | 'rose';
  iconName: string;
  outgoingProposition?: {
    targetModuleId: string;
    label: string;
    description: string;
  };
  concepts: ConceptSubNode[];
}

export interface StreamData {
  id: 'stream_a' | 'stream_b';
  title: string;
  subtitle: string;
  guidingQuestion: string;
  color: string;
  moduleIds: string[];
}

export interface CrossLinkData {
  id: string;
  sourceId: string;
  targetId: string;
  sourceLabel: string;
  targetLabel: string;
  relationLabel: string;
  proposition: string;
  pedagogicalNote: string;
}

export interface MicroChallengeItem {
  id: number;
  title: string;
  question: string;
  answer: string;
  explanation: string;
  category: string;
}

/* ── Chapter Focus & Metadata ────────────────────────────────────────────── */

export const CHAPTER_FOCUS = {
  chapterNumber: '02',
  subject: 'PHYSICS',
  chapterTitle: 'Motion in a Straight Line',
  focusQuestion: 'How do position, velocity, and acceleration mathematically govern 1D motion and kinematic problem-solving?',
  description:
    'Complete NCERT-aligned academic concept map covering instantaneous velocity & speed, acceleration, and kinematic equations for uniformly accelerated motion with graph calculus for IISER IAT.',
  stats: {
    streams: 2,
    modules: 3,
    concepts: 24,
    propositions: 8,
    crossLinks: 8
  }
};

/* ── Two Conceptual Streams ──────────────────────────────────────────────── */

export const STREAMS: StreamData[] = [
  {
    id: 'stream_a',
    title: 'Stream A · Kinematic Rates & Derivatives',
    subtitle: 'Position, Velocity & Acceleration Fundamentals',
    guidingQuestion: 'How do instantaneous rates of change describe straight-line motion and direction changes?',
    color: 'cyan',
    moduleIds: ['m1', 'm2']
  },
  {
    id: 'stream_b',
    title: 'Stream B · Uniform Acceleration & Kinematics',
    subtitle: 'Closed-Form Equations & Physical Applications',
    guidingQuestion: 'How do constant-acceleration equations, motion graphs, free fall, and stopping dynamics govern problem-solving?',
    color: 'amber',
    moduleIds: ['m3']
  }
];

/* ── Cross-Concept Scientific Links (8 Required Master Links) ────────────── */

export const CROSS_LINKS: CrossLinkData[] = [
  {
    id: 'cl_1',
    sourceId: 'm1',
    targetId: 'm2',
    sourceLabel: 'Velocity',
    targetLabel: 'Acceleration',
    relationLabel: 'time derivative',
    proposition: 'Instantaneous acceleration is the limiting time derivative of velocity: a = dv/dt.',
    pedagogicalNote: 'Position differentiated once yields velocity; differentiated twice yields acceleration.'
  },
  {
    id: 'cl_2',
    sourceId: 'm2',
    targetId: 'm1',
    sourceLabel: 'Acceleration',
    targetLabel: 'Velocity',
    relationLabel: 'time integral',
    proposition: 'Signed area under an a–t curve gives net change in velocity: Δv = ∫ a dt.',
    pedagogicalNote: 'Integration reverses differentiation: integrating a(t) gives velocity change, not displacement directly.'
  },
  {
    id: 'cl_3',
    sourceId: 'm1',
    targetId: 'm3',
    sourceLabel: 'Velocity',
    targetLabel: 'Displacement',
    relationLabel: 'signed area integral',
    proposition: 'Signed area under a v–t curve gives net displacement: Δx = ∫ v dt.',
    pedagogicalNote: 'Area above the time axis is positive displacement; area below is negative displacement.'
  },
  {
    id: 'cl_4',
    sourceId: 'm2',
    targetId: 'm3',
    sourceLabel: 'Acceleration',
    targetLabel: 'Kinematic Equations',
    relationLabel: 'invariance condition',
    proposition: 'Kinematic equations strictly require acceleration to remain constant: a = const.',
    pedagogicalNote: 'If acceleration varies with time or position, closed-form equations fail and direct calculus integration is mandatory.'
  },
  {
    id: 'cl_5',
    sourceId: 'm3',
    targetId: 'm1',
    sourceLabel: 'Kinematic Equations',
    targetLabel: 'Average Velocity',
    relationLabel: 'arithmetic mean property',
    proposition: 'Under constant acceleration, average velocity is exactly the arithmetic mean: v_avg = (u + v)/2.',
    pedagogicalNote: 'This arithmetic mean property fails whenever acceleration is non-constant.'
  },
  {
    id: 'cl_6',
    sourceId: 'm3',
    targetId: 'm2',
    sourceLabel: 'Kinematic Equations',
    targetLabel: 'Free Fall',
    relationLabel: 'downward gravitational field',
    proposition: 'Free-fall motion applies constant downward acceleration a = -g ≈ -9.8 m/s² everywhere along the trajectory.',
    pedagogicalNote: 'At the apex, velocity momentarily vanishes (v = 0) while acceleration remains downward at g.'
  },
  {
    id: 'cl_7',
    sourceId: 'm1',
    targetId: 'm3',
    sourceLabel: 'Turning Point',
    targetLabel: 'Distance vs Displacement',
    relationLabel: 'interval splitting',
    proposition: 'When velocity crosses zero, the interval must be split at the turning point to compute total distance.',
    pedagogicalNote: 'Displacement is final minus initial position; total distance requires summing absolute path segments.'
  },
  {
    id: 'cl_8',
    sourceId: 'm3',
    targetId: 'm2',
    sourceLabel: 'Braking Dynamics',
    targetLabel: 'Retardation',
    relationLabel: 'quadratic stopping scale',
    proposition: 'Stopping distance scales with the square of initial speed: s_stop ∝ u² under constant deceleration.',
    pedagogicalNote: 'Doubling initial speed quadruples the stopping distance while only doubling stopping time.'
  }
];

/* ── 3 Major Syllabus Modules × 8 Subtopics = 24 Branches ────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ════════ MODULE 01: INSTANTANEOUS VELOCITY AND SPEED ═════════════════════ */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Instantaneous Velocity and Speed',
    shortTitle: 'Velocity & Speed',
    conceptCue: 'Position, displacement, average vs instantaneous rates, and x–t graph slopes.',
    color: 'cyan',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'differentiated with respect to time yields ▾',
      description: 'The time rate of change of velocity gives acceleration'
    },
    concepts: [
      {
        id: 'm1_c1',
        code: '1.1',
        title: 'Position and Reference Point',
        shortCue: 'Origin, coordinate axis, position coordinate x(t)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            "Position specifies a particle's exact location along a chosen straight-line axis relative to a defined origin and chosen positive direction.",
          formula: '\\Delta x = x_2 - x_1',
          formulaLabel: 'Position Coordinate and Displacement',
          example: 'Moving from x = -3 m to x = +5 m gives displacement Δx = 5 - (-3) = +8 m.',
          examTrap:
            'A negative position coordinate (e.g., x = -10 m) does not mean the particle is moving in the negative direction. Position specifies location, not velocity.',
          recallQuestion: 'Can a particle have a negative position coordinate and a positive velocity simultaneously?',
          recallAnswer: 'Yes. It simply means the particle is located to the left of the origin and moving toward the right.',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_c1_sub1',
            name: 'Origin & Coordinate Axis',
            symbol: 'x = 0',
            formulaLatex: 'x(t)',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Always choose the origin and positive coordinate direction first.',
            hasTrap: false
          },
          {
            id: 'm1_c1_sub2',
            name: 'Position Vector (1D)',
            symbol: '\\vec{r}',
            formulaLatex: '\\vec{r} = x\\,\\hat{i}',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'In 1D motion, vector signs (+/-) completely replace unit vector notation.',
            hasTrap: true,
            trapNote: 'Do not drop the sign: +x and -x define physically opposite directions.'
          }
        ]
      },
      {
        id: 'm1_c2',
        code: '1.2',
        title: 'Distance vs Displacement',
        shortCue: 'Scalar path length vs signed vector Δx',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Distance is the total scalar path length travelled (always d ≥ 0). Displacement is the change in position Δx = x_f - x_i (signed vector in 1D).',
          formula: '\\text{Distance} \\ge |\\text{Displacement}| \\quad (d \\ge |\\Delta x|)',
          formulaLabel: 'Distance–Displacement Inequality',
          example: 'A particle moves 10 m right and 6 m left: Distance = 16 m, Displacement = +4 m.',
          examTrap:
            'Returning to the starting point yields zero displacement (Δx = 0), but the total distance travelled is strictly non-zero.',
          recallQuestion: 'Under what specific condition is total distance travelled exactly equal to the magnitude of displacement?',
          recallAnswer: 'Only when the particle moves strictly in one direction along a straight line without reversing.',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_c2_sub1',
            name: 'Total Path Length',
            symbol: 'd',
            formulaLatex: 'd = \\int |v(t)|\\,dt',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Scalar, path-dependent, always non-negative (d >= 0).',
            hasTrap: false
          },
          {
            id: 'm1_c2_sub2',
            name: 'Net Displacement',
            symbol: '\\Delta x',
            formulaLatex: '\\Delta x = x_f - x_i = \\int v(t)\\,dt',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Vector, path-independent, depends solely on initial and final positions.',
            hasTrap: true,
            trapNote: 'Displacement can be positive, negative, or zero; distance can never be negative.'
          }
        ]
      },
      {
        id: 'm1_c3',
        code: '1.3',
        title: 'Average Velocity and Speed',
        shortCue: 'Δx/Δt vs total distance/total time',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Average velocity is displacement divided by elapsed time (v_avg = Δx/Δt). Average speed is total distance divided by elapsed time (v_sp = d/Δt).',
          formula: 'v_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t}, \\quad \\text{Average Speed} = \\frac{\\text{Total Distance}}{\\Delta t}',
          formulaLabel: 'Average Velocity and Average Speed Formulations',
          example: 'Moving 10 m right then 6 m left in 4 s gives v_avg = +4/4 = +1 m/s, but Average Speed = 16/4 = 4 m/s.',
          examTrap:
            'Average speed is NOT generally the magnitude of average velocity! Average speed equals |v_avg| only if motion is unidirectional without reversal.',
          recallQuestion: 'Can average velocity be zero over a finite time interval while average speed is non-zero?',
          recallAnswer: 'Yes. Any round trip returning to the start has Δx = 0 (v_avg = 0), while distance and average speed are positive.',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_c3_sub1',
            name: 'Average Velocity',
            symbol: 'v_avg',
            formulaLatex: 'v_{\\text{avg}} = \\frac{x_2 - x_1}{t_2 - t_1}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Secant slope connecting initial and final points on an x–t curve.',
            hasTrap: false
          },
          {
            id: 'm1_c3_sub2',
            name: 'Average Speed',
            symbol: 'v_sp',
            formulaLatex: 'v_{\\text{sp}} = \\frac{\\sum d_i}{\\sum t_i}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Always v_sp >= |v_avg| for any time interval.',
            hasTrap: true,
            trapNote: 'For equal distance halves, v_avg = 2v₁v₂/(v₁+v₂), NOT the arithmetic average (v₁+v₂)/2!'
          }
        ]
      },
      {
        id: 'm1_c4',
        code: '1.4',
        title: 'Instantaneous Velocity',
        shortCue: 'v = dx/dt, limiting rate of change',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Instantaneous velocity is the limiting rate of change of position as the time interval approaches zero (v = dx/dt). It equals the slope of the tangent to the x–t curve.',
          formula: 'v(t) = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}',
          formulaLabel: 'Calculus Derivative Definition of Velocity',
          example: 'If x(t) = 3t² - 2t + 1, then v(t) = dx/dt = 6t - 2. At t = 2 s, v = 10 m/s.',
          examTrap:
            'Do not confuse secant slope (average velocity over a finite interval) with tangent slope (instantaneous velocity at an exact instant).',
          recallQuestion: 'What does the slope of the tangent to an x–t curve at time t represent physically?',
          recallAnswer: 'Instantaneous velocity at that precise instant.',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_c4_sub1',
            name: 'Derivative Definition',
            symbol: 'v(t)',
            formulaLatex: 'v = \\frac{dx}{dt}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'First time derivative of position coordinate.',
            hasTrap: false
          },
          {
            id: 'm1_c4_sub2',
            name: 'Tangent Slope on x-t',
            symbol: '\\tan\\theta',
            formulaLatex: 'v = \\left.\\frac{dx}{dt}\\right|_{t_0}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Steeper slope = higher speed; positive slope = moving right; negative slope = moving left.',
            hasTrap: true,
            trapNote: 'A horizontal tangent (slope = 0) indicates instantaneous rest (v = 0).'
          }
        ]
      },
      {
        id: 'm1_c5',
        code: '1.5',
        title: 'Instantaneous Speed',
        shortCue: 'Speed = |v|, magnitude of velocity',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Instantaneous speed is strictly the absolute magnitude of instantaneous velocity: Speed = |v| = |dx/dt|. In 1D motion, speed can never be negative.',
          formula: '\\text{Speed} = |v(t)| = \\left|\\frac{dx}{dt}\\right|',
          formulaLabel: 'Instantaneous Speed Formulation',
          example: 'If instantaneous velocity is v = -8 m/s, the instantaneous speed is strictly |v| = 8 m/s.',
          examTrap:
            'Velocity can be positive, negative, or zero; instantaneous speed is strictly non-negative. Negative velocity does not imply negative speed.',
          recallQuestion: 'A particle moves with instantaneous velocity v = -15 m/s. What is its instantaneous speed?',
          recallAnswer: '15 m/s. Speed is the absolute scalar magnitude of velocity.',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_c5_sub1',
            name: 'Magnitude Relation',
            symbol: '|v|',
            formulaLatex: '|v| \\ge 0',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Instantaneous speed is always equal to the magnitude of instantaneous velocity.',
            hasTrap: false
          },
          {
            id: 'm1_c5_sub2',
            name: 'Direction Invariance',
            symbol: '\\text{Scalar}',
            formulaLatex: '\\text{Speed} = \\frac{ds}{dt}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Speedometer measures instantaneous speed, completely indifferent to direction.',
            hasTrap: true,
            trapNote: 'While instantaneous speed = |v|, average speed is NOT generally equal to |v_avg|.'
          }
        ]
      },
      {
        id: 'm1_c6',
        code: '1.6',
        title: 'Position–Time (x–t) Graphs',
        shortCue: 'Slopes, curvatures, and kinematic states',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The slope of an x–t graph gives velocity. A straight upward line means constant positive velocity; downward means negative velocity; horizontal means rest.',
          formula: '\\text{Slope of } x\\text{--}t = \\frac{dx}{dt} = v',
          formulaLabel: 'x–t Graph Fundamental Slope Rule',
          example: 'Straight line rising 10 m in 2 s represents constant velocity v = 10/2 = +5 m/s.',
          examTrap:
            'The vertical y-value of an x–t graph indicates position, NOT velocity! An object at x = 100 m can be completely at rest if the line is horizontal.',
          recallQuestion: 'What does a horizontal line on an x–t graph represent?',
          recallAnswer: 'The object is at rest (position is unchanged, slope = velocity = 0).',
          isHighYield: true,
          specialType: 'xt_positive'
        },
        children: [
          {
            id: 'm1_c6_sub1',
            name: 'Constant Positive Velocity',
            symbol: 'v > 0',
            formulaLatex: 'x(t) = x_0 + vt',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Straight line with positive slope.',
            hasTrap: false
          },
          {
            id: 'm1_c6_sub2',
            name: 'Curved x–t (Acceleration)',
            symbol: '\\text{Curvature}',
            formulaLatex: '\\frac{d^2x}{dt^2} \\neq 0',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Concave up (∪) = positive acceleration; concave down (∩) = negative acceleration.',
            hasTrap: true,
            trapNote: 'Curvature indicates acceleration, while tangent slope indicates instantaneous velocity.'
          }
        ]
      },
      {
        id: 'm1_c7',
        code: '1.7',
        title: 'Rest, Turning Points and Direction',
        shortCue: 'v = 0 with velocity sign change',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A particle reverses direction when velocity changes sign (+ to - or - to +). At a smooth turning point, instantaneous velocity is momentarily zero (v = 0).',
          formula: 'v(t_{\\text{turn}}) = 0 \\quad \\text{and} \\quad v(t^-) \\cdot v(t^+) < 0',
          formulaLabel: 'Condition for Direction Reversal',
          example: 'For x(t) = t² - 4t + 3, v(t) = 2t - 4. Velocity is zero at t = 2 s, where motion reverses from leftward to rightward.',
          examTrap:
            'Instantaneous rest (v = 0) does NOT mean acceleration is zero! At the apex of vertical throw, v = 0, but a = -g downward.',
          recallQuestion: 'Does a momentary zero velocity always guarantee that the particle reverses direction?',
          recallAnswer: 'No. The particle reverses only if velocity changes sign across that point (e.g., in x = t³, v = 3t² = 0 at t = 0, but v remains non-negative).',
          isHighYield: true,
          specialType: 'xt_turning'
        },
        children: [
          {
            id: 'm1_c7_sub1',
            name: 'Turning Point Apex',
            symbol: 'v = 0',
            formulaLatex: '\\left.\\frac{dx}{dt}\\right|_{t_{\\text{turn}}} = 0',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Tangent on x–t graph is horizontal at turning points.',
            hasTrap: false
          },
          {
            id: 'm1_c7_sub2',
            name: 'Direction Reversal Check',
            symbol: '\\text{Sign flip}',
            formulaLatex: 'v(t^-) \\cdot v(t^+) < 0',
            baseUnitExpression: '\\text{dimensionless}',
            memoryCue: 'Speed decreases to zero then increases in opposite direction.',
            hasTrap: true,
            trapNote: 'Check sign of velocity before and after to verify an actual reversal.'
          }
        ]
      },
      {
        id: 'm1_c8',
        code: '1.8',
        title: 'Piecewise Motion & Exam Traps',
        shortCue: 'Multi-interval motion and direction shifts',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When motion consists of multiple segments with direction changes, distance and displacement must be calculated separately by splitting intervals at turning points.',
          formula: '\\Delta x = \\sum \\Delta x_i, \\quad d = \\sum |\\Delta x_i|',
          formulaLabel: 'Piecewise Path Decomposition',
          example: 'Moving +4 m/s for 3 s then -2 m/s for 2 s: Displacement = (4×3) + (-2×2) = +8 m; Distance = 12 + 4 = 16 m.',
          examTrap:
            'Never substitute total time into displacement equations to find distance if the particle reversed direction during that interval!',
          recallQuestion: 'Does negative velocity make displacement negative, distance negative, or both?',
          recallAnswer: 'Displacement contributions can be negative, but distance contributions are strictly positive.',
          isHighYield: true
        },
        children: [
          {
            id: 'm1_c8_sub1',
            name: 'Signed Sum (Displacement)',
            symbol: '\\sum \\Delta x',
            formulaLatex: '\\Delta x = \\int_0^T v(t)\\,dt',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Net vector shift from start to finish.',
            hasTrap: false
          },
          {
            id: 'm1_c8_sub2',
            name: 'Absolute Sum (Distance)',
            symbol: '\\sum |\\Delta x|',
            formulaLatex: 'd = \\int_0^T |v(t)|\\,dt',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Always split at v = 0 to sum path segments positively.',
            hasTrap: true,
            trapNote: 'Sum of absolute segments is strictly required when velocity crosses zero.'
          }
        ]
      }
    ]
  },

  /* ════════ MODULE 02: ACCELERATION ═════════════════════════════════════════ */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Acceleration',
    shortTitle: 'Acceleration',
    conceptCue: 'Rate of change of velocity, sign conventions, 4-case speeding/slowing rule, and v–t / a–t graphs.',
    color: 'violet',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'when acceleration is constant, yields ▾',
      description: 'Permits closed-form algebraic kinematic equations'
    },
    concepts: [
      {
        id: 'm2_c1',
        code: '2.1',
        title: 'Meaning of Acceleration',
        shortCue: 'Rate of change of velocity with time',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Acceleration describes how rapidly the velocity vector changes with time. Its SI unit is m/s² and its dimensional formula is [M⁰ L T⁻²].',
          formula: '[a] = \\text{L}\\text{T}^{-2}, \\quad \\text{SI Unit: m/s}^2',
          formulaLabel: 'Dimensional and Unit Definition of Acceleration',
          example: 'A car cruising at 120 km/h with constant velocity has zero acceleration (a = 0).',
          examTrap:
            'A particle moving at high speed can have zero acceleration. Acceleration measures change in velocity, NOT the magnitude of speed itself.',
          recallQuestion: 'Can an object have a very high speed but zero acceleration?',
          recallAnswer: 'Yes. Any object moving with uniform, constant velocity has a = 0 regardless of how large its speed is.',
          isHighYield: true
        },
        children: [
          {
            id: 'm2_c1_sub1',
            name: 'Rate of Velocity Change',
            symbol: 'a',
            formulaLatex: 'a = \\frac{d\\vec{v}}{dt}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Acceleration occurs whenever velocity magnitude OR direction changes.',
            hasTrap: false
          },
          {
            id: 'm2_c1_sub2',
            name: 'Dimensions & Units',
            symbol: '[LT⁻²]',
            formulaLatex: '\\text{m/s}^2 = \\text{m}\\cdot\\text{s}^{-2}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Rate of change of velocity per second.',
            hasTrap: true,
            trapNote: 'Do not confuse m/s (velocity) with m/s² (acceleration).'
          }
        ]
      },
      {
        id: 'm2_c2',
        code: '2.2',
        title: 'Average Acceleration',
        shortCue: 'a_avg = Δv/Δt, secant slope on v–t',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Average acceleration over a time interval Δt is the total change in velocity divided by the time elapsed: a_avg = (v₂ - v₁)/(t₂ - t₁).',
          formula: 'a_{\\text{avg}} = \\frac{\\Delta v}{\\Delta t} = \\frac{v_2 - v_1}{t_2 - t_1}',
          formulaLabel: 'Average Acceleration Formulation',
          example: 'Velocity changes from +20 m/s to +8 m/s in 4 s: a_avg = (8 - 20)/4 = -3 m/s².',
          examTrap:
            'Average acceleration does not disclose how velocity changed during the interval; it is simply the overall secant slope.',
          recallQuestion: 'A particle accelerates from 0 to 15 m/s in 5 s. What is its average acceleration?',
          recallAnswer: '+3 m/s².',
          isHighYield: false
        },
        children: [
          {
            id: 'm2_c2_sub1',
            name: 'Secant Formulation',
            symbol: 'a_avg',
            formulaLatex: 'a_{\\text{avg}} = \\frac{v(t_2) - v(t_1)}{t_2 - t_1}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Slope of chord connecting two points on a v–t curve.',
            hasTrap: false
          },
          {
            id: 'm2_c2_sub2',
            name: 'Velocity Change Ratio',
            symbol: '\\Delta v',
            formulaLatex: '\\Delta v = a_{\\text{avg}}\\,\\Delta t',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Positive a_avg means net velocity increased in positive direction.',
            hasTrap: true,
            trapNote: 'Average acceleration equals instantaneous acceleration ONLY if acceleration is uniform.'
          }
        ]
      },
      {
        id: 'm2_c3',
        code: '2.3',
        title: 'Instantaneous Acceleration',
        shortCue: 'a = dv/dt = d²x/dt² = v(dv/dx)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Instantaneous acceleration is the limit of average acceleration as Δt → 0: a = dv/dt = d²x/dt². In position form, the chain rule gives a = v(dv/dx).',
          formula: 'a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2} = v\\frac{dv}{dx}',
          formulaLabel: 'Differential Forms of Acceleration',
          example: 'If v(t) = 3t² - 4t + 2, then a(t) = dv/dt = 6t - 4. At t = 2 s, a = 8 m/s².',
          examTrap:
            'When velocity is given as a function of position x, e.g., v(x), use a = v(dv/dx), NOT simply dv/dx!',
          recallQuestion: 'If velocity is expressed as a function of position v(x), what is the formula for acceleration?',
          recallAnswer: 'a = v(dv/dx) (obtained via chain rule: dv/dt = (dv/dx)(dx/dt) = v dv/dx).',
          isHighYield: true
        },
        children: [
          {
            id: 'm2_c3_sub1',
            name: 'Time Derivative Form',
            symbol: 'dv/dt',
            formulaLatex: 'a = \\frac{d^2x}{dt^2}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Second derivative of position with respect to time.',
            hasTrap: false
          },
          {
            id: 'm2_c3_sub2',
            name: 'Spatial Form (Chain Rule)',
            symbol: 'v(dv/dx)',
            formulaLatex: 'a = v\\frac{dv}{dx}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Essential whenever velocity is expressed in terms of position x rather than time t.',
            hasTrap: true,
            trapNote: 'Forgetting the multiplier v in v dv/dx is one of the most common IAT mistakes.'
          }
        ]
      },
      {
        id: 'm2_c4',
        code: '2.4',
        title: 'Positive and Negative Acceleration',
        shortCue: 'Directional sign relative to coordinate axis',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The sign of acceleration (+ or -) indicates strictly its direction along the chosen coordinate axis. It does not by itself determine whether the particle speeds up or slows down.',
          formula: 'a > 0 \\iff \\vec{a} \\text{ points along } +x, \\quad a < 0 \\iff \\vec{a} \\text{ points along } -x',
          formulaLabel: 'Coordinate Sign Convention for Acceleration',
          example: 'A car moving leftward (v = -20 m/s) with a = -5 m/s² is accelerating in the negative direction, increasing its speed to 25 m/s.',
          examTrap:
            'Negative acceleration does NOT always mean slowing down! If velocity is also negative, negative acceleration speeds the object up in the negative direction.',
          recallQuestion: 'Does negative acceleration always mean the particle is slowing down?',
          recallAnswer: 'No! If velocity is negative, negative acceleration causes speed to increase.',
          isHighYield: true,
          specialType: 'four_case_signs'
        },
        children: [
          {
            id: 'm2_c4_sub1',
            name: 'Positive Acceleration',
            symbol: 'a > 0',
            formulaLatex: '\\vec{a} = +|a|\\,\\hat{i}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Force / acceleration points toward positive coordinate axis.',
            hasTrap: false
          },
          {
            id: 'm2_c4_sub2',
            name: 'Negative Acceleration',
            symbol: 'a < 0',
            formulaLatex: '\\vec{a} = -|a|\\,\\hat{i}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Force / acceleration points toward negative coordinate axis.',
            hasTrap: true,
            trapNote: 'Direction of acceleration is independent of the location (sign of x) of the particle.'
          }
        ]
      },
      {
        id: 'm2_c5',
        code: '2.5',
        title: 'Acceleration vs Retardation (4-Case Rule)',
        shortCue: 'v·a > 0 speeds up; v·a < 0 slows down',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Speed increases if and only if velocity and acceleration share the SAME sign (v · a > 0). Speed decreases (retardation/deceleration) if and only if they have OPPOSITE signs (v · a < 0).',
          formula: 'v \\cdot a > 0 \\implies \\text{Speeding Up}, \\quad v \\cdot a < 0 \\implies \\text{Slowing Down (Retardation)}',
          formulaLabel: 'Universal 4-Case Speed Criterion',
          example: 'Case A: v = +10, a = -2 ⟹ slowing down. Case B: v = -10, a = -2 ⟹ speeding up!',
          examTrap:
            'Never treat "negative acceleration" and "retardation" as universal synonyms. Retardation strictly means decrease in speed magnitude.',
          recallQuestion: 'A particle moves with v = -8 m/s and a = -2 m/s². Is its speed increasing or decreasing?',
          recallAnswer: 'Increasing. Both v and a are negative (v · a = (-8)(-2) = +16 > 0), so it is speeding up.',
          isHighYield: true,
          specialType: 'four_case_signs'
        },
        children: [
          {
            id: 'm2_c5_sub1',
            name: 'Speeding Up Condition',
            symbol: 'v \\cdot a > 0',
            formulaLatex: '\\frac{d|v|}{dt} > 0',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Velocity and acceleration act in the same direction.',
            hasTrap: false
          },
          {
            id: 'm2_c5_sub2',
            name: 'Retardation Condition',
            symbol: 'v \\cdot a < 0',
            formulaLatex: '\\frac{d|v|}{dt} < 0',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Velocity and acceleration act in opposite directions.',
            hasTrap: true,
            trapNote: 'Deceleration refers to d|v|/dt < 0, regardless of whether a is positive or negative.'
          }
        ]
      },
      {
        id: 'm2_c6',
        code: '2.6',
        title: 'Velocity–Time (v–t) Graphs',
        shortCue: 'Slope gives a, signed area gives Δx',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The slope of a v–t graph equals instantaneous acceleration (a = dv/dt). The signed area between the v–t curve and the time axis equals net displacement (Δx = ∫ v dt).',
          formula: '\\text{Slope} = a = \\frac{dv}{dt}, \\quad \\text{Signed Area} = \\Delta x = \\int v\\,dt',
          formulaLabel: 'v–t Graph Dual Calculus Properties',
          example: 'A constant velocity of +6 m/s for 4 s gives a rectangular area = 6 × 4 = +24 m displacement.',
          examTrap:
            'Do not confuse slope with area! Slope gives acceleration (derivative); area gives displacement (integral).',
          recallQuestion: 'What two fundamental physical quantities are obtained from a v–t graph?',
          recallAnswer: 'Acceleration (from the tangent slope) and net displacement (from the signed area).',
          isHighYield: true,
          specialType: 'vt_constant_a'
        },
        children: [
          {
            id: 'm2_c6_sub1',
            name: 'Slope = Acceleration',
            symbol: 'dv/dt',
            formulaLatex: 'a = \\frac{v_2 - v_1}{t_2 - t_1}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-2}',
            memoryCue: 'Straight line = uniform acceleration; horizontal line = zero acceleration.',
            hasTrap: false
          },
          {
            id: 'm2_c6_sub2',
            name: 'Area = Displacement',
            symbol: '\\int v\\,dt',
            formulaLatex: '\\Delta x = \\text{Area}_{(+)} - \\text{Area}_{(-)}',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Signed area gives displacement; sum of absolute areas gives total distance.',
            hasTrap: true,
            trapNote: 'Areas below the time axis are negative displacement contributions!'
          }
        ]
      },
      {
        id: 'm2_c7',
        code: '2.7',
        title: 'Acceleration–Time (a–t) Graphs',
        shortCue: 'Signed area gives change in velocity Δv',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The signed area under an a–t curve between t₁ and t₂ represents the net change in velocity: Δv = v₂ - v₁ = ∫ a dt. It does NOT directly yield displacement.',
          formula: '\\Delta v = v_2 - v_1 = \\int_{t_1}^{t_2} a(t)\\,dt',
          formulaLabel: 'a–t Graph Area Theorem',
          example: 'Constant acceleration a = 3 m/s² for 5 s gives velocity change Δv = 3 × 5 = +15 m/s.',
          examTrap:
            'The area under an a–t graph gives CHANGE IN VELOCITY (Δv), NOT displacement, and NOT final velocity unless v_initial = 0!',
          recallQuestion: 'What does the area under an acceleration–time curve represent physically?',
          recallAnswer: 'Change in velocity (Δv = v_final - v_initial).',
          isHighYield: true,
          specialType: 'at_constant'
        },
        children: [
          {
            id: 'm2_c7_sub1',
            name: 'Velocity Change Integral',
            symbol: '\\Delta v',
            formulaLatex: 'v(t) = v_0 + \\int_0^t a(t)\\,dt',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Area above axis adds velocity; area below axis subtracts velocity.',
            hasTrap: false
          },
          {
            id: 'm2_c7_sub2',
            name: 'Constant a Horizontal Line',
            symbol: 'a = \\text{const}',
            formulaLatex: '\\Delta v = a\\,\\Delta t',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Rectangle of height a and width Δt.',
            hasTrap: true,
            trapNote: 'To find displacement from an a–t graph, you must first construct v(t) and integrate again.'
          }
        ]
      },
      {
        id: 'm2_c8',
        code: '2.8',
        title: 'Variable Acceleration & Calculus Integration',
        shortCue: 'When a varies, kinematic formulas fail',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When acceleration varies with time or position (e.g., a = 2t, a = -kv), the standard kinematic equations FAIL. Direct calculus integration is mandatory.',
          formula: 'v(t) = v_0 + \\int_{t_0}^t a(\\tau)\\,d\\tau, \\quad x(t) = x_0 + \\int_{t_0}^t v(\\tau)\\,d\\tau',
          formulaLabel: 'Calculus Integration for Non-Uniform Motion',
          example: 'Given v(t) = t², acceleration a(t) = 2t (varies with time). Kinematic formulas cannot be applied.',
          examTrap:
            'Never substitute variable acceleration into v = u + at or s = ut + ½at²! Only integration yields correct results.',
          recallQuestion: 'If acceleration is zero throughout an interval, does that prove the particle is at rest?',
          recallAnswer: 'No. The particle can move with constant, uniform non-zero velocity.',
          isHighYield: true
        },
        children: [
          {
            id: 'm2_c8_sub1',
            name: 'Time-Dependent a(t)',
            symbol: 'a(t)',
            formulaLatex: 'v = \\int a(t)\\,dt, \\quad x = \\int v(t)\\,dt',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Integrate twice with respect to time, applying initial conditions.',
            hasTrap: false
          },
          {
            id: 'm2_c8_sub2',
            name: 'Position-Dependent a(x)',
            symbol: 'a(x)',
            formulaLatex: '\\int v\\,dv = \\int a(x)\\,dx',
            baseUnitExpression: '\\text{m}^2\\cdot\\text{s}^{-2}',
            memoryCue: 'Separate variables using v dv = a dx.',
            hasTrap: true,
            trapNote: 'Remember to integrate v dv to ½(v² - v₀²).'
          }
        ]
      }
    ]
  },

  /* ════════ MODULE 03: KINEMATIC EQUATIONS FOR UNIFORM ACCELERATION ═════════ */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_b',
    title: 'Kinematic Equations for Uniformly Accelerated Motion',
    shortTitle: 'Kinematic Equations',
    conceptCue: 'Constant acceleration formulas, algebraic derivations, free fall under gravity, and stopping dynamics.',
    color: 'amber',
    iconName: 'Sigma',
    concepts: [
      {
        id: 'm3_c1',
        code: '3.1',
        title: 'Constant-Acceleration Conditions',
        shortCue: 'Prerequisites: straight line and a = constant',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The four kinematic equations strictly require motion along a single straight line and acceleration invariant in magnitude and direction across the entire time interval.',
          formula: 'a = \\text{constant} \\quad (\\vec{a} \\text{ is uniform in time})',
          formulaLabel: 'Fundamental Validity Condition',
          example: 'Free fall near Earth surface (neglecting air drag) has constant downward acceleration a = -g ≈ -9.8 m/s².',
          examTrap:
            'Applying kinematic equations to systems with varying acceleration (e.g., simple harmonic motion, drag resistance) leads to completely incorrect answers.',
          recallQuestion: 'Under what precise physical condition are the standard kinematic equations valid?',
          recallAnswer: 'Strictly when acceleration is constant (uniform in magnitude and direction) over the entire time interval.',
          isHighYield: true
        },
        children: [
          {
            id: 'm3_c1_sub1',
            name: 'Single 1D Axis',
            symbol: '1D',
            formulaLatex: 'x \\in \\mathbb{R}',
            baseUnitExpression: '\\text{dimensionless}',
            memoryCue: 'Straight-line motion with a fixed positive direction.',
            hasTrap: false
          },
          {
            id: 'm3_c1_sub2',
            name: 'Invariant a',
            symbol: 'a = \\text{const}',
            formulaLatex: '\\frac{da}{dt} = 0',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-3}',
            memoryCue: 'Zero jerk (da/dt = 0). Acceleration does not change.',
            hasTrap: true,
            trapNote: 'Always verify a = const before selecting a kinematic equation.'
          }
        ]
      },
      {
        id: 'm3_c2',
        code: '3.2',
        title: 'First Equation of Motion',
        shortCue: 'v = u + at, velocity–time relation',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Connects initial velocity u, final velocity v, acceleration a, and elapsed time t. Derived directly from the definition a = (v - u)/t.',
          formula: 'v = u + at',
          formulaLabel: 'First Kinematic Equation (v–t Relation)',
          example: 'With u = 5 m/s, a = 2 m/s², and t = 4 s: v = 5 + (2 × 4) = 13 m/s.',
          examTrap:
            'Always use signed velocity and acceleration values! If a car moves at u = +20 m/s and brakes with a = -4 m/s², then v = 20 + (-4)(3) = +8 m/s.',
          recallQuestion: 'Which kinematic equation directly relates velocity, acceleration, and time without displacement?',
          recallAnswer: 'v = u + at.',
          isHighYield: true
        },
        children: [
          {
            id: 'm3_c2_sub1',
            name: 'Linear Velocity Growth',
            symbol: 'v(t)',
            formulaLatex: 'v = u + at',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Velocity is a linear function of time when a = const.',
            hasTrap: false
          },
          {
            id: 'm3_c2_sub2',
            name: 'Algebraic Derivation',
            symbol: 'a = \\Delta v / t',
            formulaLatex: 'a = \\frac{v - u}{t} \\implies v - u = at',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Rearrangement of average acceleration definition.',
            hasTrap: true,
            trapNote: 'Never forget the sign of acceleration when braking or falling.'
          }
        ]
      },
      {
        id: 'm3_c3',
        code: '3.3',
        title: 'Second Equation of Motion',
        shortCue: 's = ut + ½at², position–time relation',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Relates displacement s, initial velocity u, acceleration a, and time t. Position is quadratic in time. Geometrically, s equals rectangle area (ut) plus triangle area (½at²).',
          formula: 's = ut + \\frac{1}{2}at^2 \\quad \\iff \\quad x(t) = x_0 + ut + \\frac{1}{2}at^2',
          formulaLabel: 'Second Kinematic Equation (Displacement–Time)',
          example: 'With u = 5 m/s, a = 2 m/s², and t = 4 s: s = (5×4) + ½(2)(16) = 20 + 16 = 36 m.',
          examTrap:
            'This formula computes NET DISPLACEMENT s, NOT necessarily total path distance if the particle reverses direction during the interval!',
          recallQuestion: 'In the equation s = ut + ½at², what geometric areas on a v–t graph do the two terms represent?',
          recallAnswer: 'ut represents the initial rectangle area; ½at² represents the upper triangular acceleration area.',
          isHighYield: true
        },
        children: [
          {
            id: 'm3_c3_sub1',
            name: 'Displacement Form',
            symbol: 's',
            formulaLatex: 's = ut + \\frac{1}{2}at^2',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Net displacement relative to initial position.',
            hasTrap: false
          },
          {
            id: 'm3_c3_sub2',
            name: 'Absolute Position Form',
            symbol: 'x(t)',
            formulaLatex: 'x(t) = x_0 + ut + \\frac{1}{2}at^2',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Parabolic position-time trajectory.',
            hasTrap: true,
            trapNote: 'Remember that s = x - x₀; if starting from non-zero origin, add x₀ to find position.'
          }
        ]
      },
      {
        id: 'm3_c4',
        code: '3.4',
        title: 'Third Equation of Motion',
        shortCue: 'v² = u² + 2as, time-independent relation',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Connects initial velocity u, final velocity v, acceleration a, and displacement s without requiring elapsed time t. Derived by eliminating t between the first and average-velocity equations.',
          formula: 'v^2 = u^2 + 2as',
          formulaLabel: 'Third Kinematic Equation (Velocity–Displacement)',
          example: 'With u = 10 m/s, a = -2 m/s², and final stop v = 0: 0 = 100 + 2(-2)s ⟹ 4s = 100 ⟹ s = 25 m.',
          examTrap:
            'Because velocity is squared (v²), taking the square root gives |v|. You must deduce the physical sign (+ or -) from physical context (e.g., downward motion = negative).',
          recallQuestion: 'Which kinematic equation is best used when time t is neither given nor required?',
          recallAnswer: 'v² = u² + 2as.',
          isHighYield: true
        },
        children: [
          {
            id: 'm3_c4_sub1',
            name: 'Time Elimination',
            symbol: 't \\to 0',
            formulaLatex: '2as = v^2 - u^2',
            baseUnitExpression: '\\text{m}^2\\cdot\\text{s}^{-2}',
            memoryCue: 'Work–energy theorem predecessor in kinematics.',
            hasTrap: false
          },
          {
            id: 'm3_c4_sub2',
            name: 'Sign Ambiguity in Root',
            symbol: '\\pm\\sqrt{\\dots}',
            formulaLatex: 'v = \\pm\\sqrt{u^2 + 2as}',
            baseUnitExpression: '\\text{m}\\cdot\\text{s}^{-1}',
            memoryCue: 'Always check direction of motion when taking the square root.',
            hasTrap: true,
            trapNote: 'A falling object has negative velocity: choose the minus sign v = -√(u² + 2as)!'
          }
        ]
      },
      {
        id: 'm3_c5',
        code: '3.5',
        title: 'Average-Velocity Relation',
        shortCue: 'v_avg = (u + v)/2 for constant a',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Under strictly constant acceleration, velocity changes linearly, making average velocity exactly the arithmetic mean of initial and final velocities: v_avg = (u + v)/2.',
          formula: 's = \\left(\\frac{u + v}{2}\\right)t, \\quad v_{\\text{avg}} = \\frac{u + v}{2}',
          formulaLabel: 'Arithmetic Mean Average Velocity Relation',
          example: 'A car accelerates uniformly from 4 m/s to 12 m/s in 5 s: v_avg = (4 + 12)/2 = 8 m/s, s = 8 × 5 = 40 m.',
          examTrap:
            'The formula v_avg = (u + v)/2 is valid ONLY for constant acceleration! It is completely false for variable acceleration or equal-distance split intervals.',
          recallQuestion: 'When is average velocity equal to the simple arithmetic average of initial and final velocities?',
          recallAnswer: 'Strictly when acceleration is constant throughout that time interval.',
          isHighYield: false
        },
        children: [
          {
            id: 'm3_c5_sub1',
            name: 'Trapezoid Area Formula',
            symbol: 's',
            formulaLatex: 's = v_{\\text{avg}}\\,t = \\frac{u + v}{2}\\,t',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Area of trapezoid under v–t graph.',
            hasTrap: false
          },
          {
            id: 'm3_c5_sub2',
            name: 'No Acceleration Term',
            symbol: '\\text{No } a',
            formulaLatex: 's = \\frac{1}{2}(u + v)t',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Quick shortcut when u, v, and t are known without calculating a.',
            hasTrap: true,
            trapNote: 'Do not use this formula if acceleration changes during the interval.'
          }
        ]
      },
      {
        id: 'm3_c6',
        code: '3.6',
        title: 'Motion Graphs & Area Method',
        shortCue: 'Geometric derivations from v–t trapezoid',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'All kinematic equations can be derived geometrically from the v–t graph. The slope is acceleration (a = (v-u)/t) and the area of the trapezoid is displacement (s = ut + ½at²).',
          formula: '\\text{Displacement } s = \\text{Area}(\\text{Rectangle}) + \\text{Area}(\\text{Triangle}) = ut + \\frac{1}{2}at^2',
          formulaLabel: 'Geometric Area Derivation of Kinematic Formula',
          example: 'For v = 4 + 3t from t = 0 to 4 s: Rectangle = 4 × 4 = 16 m; Triangle = ½(12)(4) = 24 m; Total s = 40 m.',
          examTrap:
            'If the v–t line dips below the time axis, you must treat the lower triangle area as negative displacement!',
          recallQuestion: 'In a v–t graph, what does the triangular area above the initial velocity level represent?',
          recallAnswer: '½at², the additional displacement gained exclusively due to acceleration.',
          isHighYield: true,
          specialType: 'vt_reversal'
        },
        children: [
          {
            id: 'm3_c6_sub1',
            name: 'Rectangle Component',
            symbol: 'ut',
            formulaLatex: 's_{\\text{base}} = u\\cdot t',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Displacement that would have occurred without acceleration.',
            hasTrap: false
          },
          {
            id: 'm3_c6_sub2',
            name: 'Triangle Component',
            symbol: '½at²',
            formulaLatex: 's_{\\text{acc}} = \\frac{1}{2}at^2',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Extra displacement contributed by accelerating.',
            hasTrap: true,
            trapNote: 'If a is negative, the triangle area subtracts from ut.'
          }
        ]
      },
      {
        id: 'm3_c7',
        code: '3.7',
        title: 'Free Fall & Vertical Motion',
        shortCue: 'a = -g, apex rest, flight time T = 2u/g',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Near Earth surface, neglecting air resistance, all objects fall with constant downward acceleration a = -g ≈ -9.8 m/s² (or -10 m/s² when specified). At the highest point, v = 0 while a = -g.',
          formula: 't_{\\text{up}} = \\frac{u}{g}, \\quad H = \\frac{u^2}{2g}, \\quad T_{\\text{total}} = \\frac{2u}{g}',
          formulaLabel: 'Standard Free-Fall Vertical Motion Relations',
          example: 'A ball thrown upward with u = 20 m/s (g = 10 m/s²): time to apex t_up = 20/10 = 2 s; max height H = 400/20 = 20 m.',
          examTrap:
            'At the highest point, velocity is zero (v = 0), but acceleration is NOT zero! Gravitational acceleration remains g downward at all times.',
          recallQuestion: 'What is the acceleration of a ball thrown vertically upward at the instant it reaches its highest point?',
          recallAnswer: 'g downward (approximately 9.8 m/s² downward).',
          isHighYield: true,
          specialType: 'free_fall_apex'
        },
        children: [
          {
            id: 'm3_c7_sub1',
            name: 'Apex Maximum Height',
            symbol: 'H_max',
            formulaLatex: 'H = \\frac{u^2}{2g}',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Derived from v² = u² - 2gH = 0.',
            hasTrap: false
          },
          {
            id: 'm3_c7_sub2',
            name: 'Total Flight Time',
            symbol: 'T',
            formulaLatex: 'T = \\frac{2u}{g}',
            baseUnitExpression: '\\text{s}',
            memoryCue: 'Time of ascent equals time of descent (t_up = t_down = u/g).',
            hasTrap: true,
            trapNote: 'Symmetry holds only if the ball returns to the exact same launch level.'
          }
        ]
      },
      {
        id: 'm3_c8',
        code: '3.8',
        title: 'Braking, Turning & Numerical Shortcuts',
        shortCue: 'Stopping distance s ∝ u², n-th second s_n',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Stopping distance is proportional to the SQUARE of initial speed: s_stop = u²/(2a_ret) ⟹ s_stop ∝ u². Doubling initial speed quadruples stopping distance.',
          formula: 's_{\\text{stop}} = \\frac{u^2}{2a_{\\text{ret}}}, \\quad s_n = u + \\frac{a}{2}(2n - 1)',
          formulaLabel: 'Stopping Distance and n-th Second Displacement',
          example: 'Car travelling at 12 m/s braking at -2 m/s²: stopping time t = 12/2 = 6 s; stopping distance s = 144/4 = 36 m.',
          examTrap:
            'Stopping distance is NOT proportional to initial speed! It is quadratic: if initial speed doubles from 30 km/h to 60 km/h, stopping distance becomes 4× greater.',
          recallQuestion: 'If a car doubles its initial speed while maintaining the same constant braking deceleration, how does its stopping distance change?',
          recallAnswer: 'It quadruples (increases by a factor of 4, since s_stop ∝ u²).',
          isHighYield: true,
          specialType: 'stopping_distance'
        },
        children: [
          {
            id: 'm3_c8_sub1',
            name: 'Quadratic Stopping Scale',
            symbol: 's \\propto u^2',
            formulaLatex: 's_{\\text{stop}} = \\frac{u^2}{2a}',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Stopping distance scales with u²; stopping time scales with u.',
            hasTrap: false
          },
          {
            id: 'm3_c8_sub2',
            name: 'n-th Second Displacement',
            symbol: 's_n',
            formulaLatex: 's_n = u + \\frac{a}{2}(2n - 1)',
            baseUnitExpression: '\\text{m}',
            memoryCue: 'Displacement during the single n-th second (s_n = s(n) - s(n-1)).',
            hasTrap: true,
            trapNote: 'Notice dimensionally: 2n-1 has units of seconds, so formula is dimensionally sound.'
          }
        ]
      }
    ]
  }
];

/* ── 5 Micro-Challenges for the Quiz Modal ────────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Displacement vs Distance in Turning Motion',
    category: 'Velocity & Speed',
    question:
      'A particle moves along the x-axis according to x(t) = t² - 4t + 3 (x in metres, t in seconds). What is its net displacement and total distance travelled between t = 0 and t = 3 s?',
    answer: 'Displacement = -3 m; Total Distance = 5 m.',
    explanation:
      '1. Positions: x(0) = 3 m, x(3) = 9 - 12 + 3 = 0 m. Net displacement Δx = x(3) - x(0) = 0 - 3 = -3 m.\n2. Turning point: v(t) = dx/dt = 2t - 4 = 0 ⟹ t = 2 s. Position at turning point: x(2) = 4 - 8 + 3 = -1 m.\n3. Segment 1 (t=0 to 2): moves from +3 to -1 m ⟹ distance d₁ = |(-1) - 3| = 4 m.\n4. Segment 2 (t=2 to 3): moves from -1 to 0 m ⟹ distance d₂ = |0 - (-1)| = 1 m.\n5. Total distance = 4 + 1 = 5 m.'
  },
  {
    id: 2,
    title: 'Speeding Up with Negative Acceleration',
    category: 'Acceleration Signs',
    question:
      'A particle has initial velocity v = -12 m/s and constant acceleration a = -3 m/s². What is its velocity and speed after t = 2 s? Is the particle speeding up or slowing down?',
    answer: 'v = -18 m/s; Speed = 18 m/s; The particle is speeding up.',
    explanation:
      '1. Velocity: v = u + at = -12 + (-3)(2) = -18 m/s.\n2. Speed: |v| = |-18| = 18 m/s (increased from 12 m/s to 18 m/s).\n3. Because velocity and acceleration share the same negative sign (v · a = (-12)(-3) > 0), the force pushes in the direction of motion, speeding the particle up in the negative direction.'
  },
  {
    id: 3,
    title: 'Dual Interpretations of Motion Graphs',
    category: 'Graph Calculus',
    question:
      'State what physical quantity is represented by: (A) the slope of an x–t graph, (B) the slope of a v–t graph, (C) the signed area under a v–t graph, and (D) the signed area under an a–t graph.',
    answer:
      '(A) Instantaneous velocity, (B) Instantaneous acceleration, (C) Net displacement, (D) Change in velocity (Δv).',
    explanation:
      'A. dx/dt is the slope of x–t curve ⟹ instantaneous velocity.\nB. dv/dt is the slope of v–t curve ⟹ instantaneous acceleration.\nC. ∫ v dt is the area under v–t curve ⟹ net displacement.\nD. ∫ a dt is the area under a–t curve ⟹ change in velocity Δv = v_final - v_initial.'
  },
  {
    id: 4,
    title: 'Quadratic Scaling of Stopping Distance',
    category: 'Kinematics & Braking',
    question:
      'A sports car travelling at 20 m/s requires 25 m to brake to a complete stop under constant maximum deceleration. If the car instead travels at 40 m/s with the same braking deceleration, what will its new stopping distance be?',
    answer: '100 m (4 times larger).',
    explanation:
      '1. From v² = u² - 2as = 0, stopping distance is s = u²/(2a).\n2. Because deceleration a is invariant, s ∝ u².\n3. The speed doubled (40/20 = 2), so stopping distance increases by (2)² = 4 times.\n4. New stopping distance = 4 × 25 m = 100 m.'
  },
  {
    id: 5,
    title: 'Apex Acceleration in Vertical Free Fall',
    category: 'Free Fall Dynamics',
    question:
      'A ball is projected vertically upward from ground level with speed u = 25 m/s. At the highest point of its trajectory, what are its instantaneous velocity and instantaneous acceleration (neglecting air resistance)?',
    answer: 'Velocity = 0 m/s; Acceleration = 9.8 m/s² downward (a = -g).',
    explanation:
      '1. At the peak apex, the ball momentarily stops rising before beginning its descent, so instantaneous velocity is strictly 0 m/s.\n2. However, the gravitational pull of the Earth acts continuously on the ball. Therefore, acceleration is non-zero and equals g ≈ 9.8 m/s² downward at all points, including the apex.'
  }
];

/* ── High-Yield Master Formula Snapshot ───────────────────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Instantaneous Velocity',
    formulaLatex: 'v = \\frac{dx}{dt} = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t}',
    condition: 'General 1D motion',
    notes: 'Slope of tangent to position–time (x–t) curve.',
    category: 'Velocity & Speed'
  },
  {
    name: 'Instantaneous Speed',
    formulaLatex: '\\text{Speed} = |v| = \\left|\\frac{dx}{dt}\\right|',
    condition: 'General 1D motion',
    notes: 'Strictly non-negative scalar magnitude.',
    category: 'Velocity & Speed'
  },
  {
    name: 'Average Velocity',
    formulaLatex: 'v_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t} = \\frac{x_f - x_i}{t_f - t_i}',
    condition: 'Any time interval Δt',
    notes: 'Secant slope connecting endpoints on x–t graph.',
    category: 'Velocity & Speed'
  },
  {
    name: 'Average Speed',
    formulaLatex: 'v_{\\text{sp}} = \\frac{\\text{Total Distance}}{\\Delta t} = \\frac{\\int |v|\\,dt}{\\Delta t}',
    condition: 'Any time interval Δt',
    notes: 'Always v_sp ≥ |v_avg|.',
    category: 'Velocity & Speed'
  },
  {
    name: 'Instantaneous Acceleration',
    formulaLatex: 'a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2} = v\\frac{dv}{dx}',
    condition: 'General 1D motion',
    notes: 'Slope of tangent to velocity–time (v–t) curve.',
    category: 'Acceleration'
  },
  {
    name: 'Speeding Up vs Slowing Down',
    formulaLatex: 'v \\cdot a > 0 \\implies \\text{Speeding Up}, \\quad v \\cdot a < 0 \\implies \\text{Slowing Down}',
    condition: '1D straight line motion',
    notes: 'Same signs accelerate; opposite signs decelerate.',
    category: 'Acceleration'
  },
  {
    name: 'First Kinematic Equation',
    formulaLatex: 'v = u + at',
    condition: 'Strictly constant acceleration (a = const)',
    notes: 'Linear velocity evolution in time.',
    category: 'Kinematic Equations'
  },
  {
    name: 'Second Kinematic Equation',
    formulaLatex: 's = ut + \\frac{1}{2}at^2 \\quad (x = x_0 + ut + \\frac{1}{2}at^2)',
    condition: 'Strictly constant acceleration (a = const)',
    notes: 'Quadratic position evolution in time; computes net displacement.',
    category: 'Kinematic Equations'
  },
  {
    name: 'Third Kinematic Equation',
    formulaLatex: 'v^2 = u^2 + 2as',
    condition: 'Strictly constant acceleration (a = const)',
    notes: 'Time-independent velocity–displacement relation.',
    category: 'Kinematic Equations'
  },
  {
    name: 'Average Velocity Equation',
    formulaLatex: 's = \\left(\\frac{u + v}{2}\\right)t, \\quad v_{\\text{avg}} = \\frac{u + v}{2}',
    condition: 'Strictly constant acceleration (a = const)',
    notes: 'Arithmetic average is valid ONLY for constant a.',
    category: 'Kinematic Equations'
  },
  {
    name: 'Displacement in n-th Second',
    formulaLatex: 's_n = u + \\frac{a}{2}(2n - 1)',
    condition: 'Strictly constant acceleration (a = const)',
    notes: 'Displacement between t = (n-1) and t = n seconds.',
    category: 'Kinematic Equations'
  },
  {
    name: 'Displacement from v–t Area',
    formulaLatex: '\\Delta x = \\int_{t_1}^{t_2} v(t)\\,dt',
    condition: 'General motion',
    notes: 'Signed area between v–t curve and time axis.',
    category: 'Graphs & Calculus'
  },
  {
    name: 'Velocity Change from a–t Area',
    formulaLatex: '\\Delta v = \\int_{t_1}^{t_2} a(t)\\,dt',
    condition: 'General motion',
    notes: 'Signed area between a–t curve and time axis.',
    category: 'Graphs & Calculus'
  },
  {
    name: 'Vertical Free Fall Ascent Time & Max Height',
    formulaLatex: 't_{\\text{up}} = \\frac{u}{g}, \\quad H = \\frac{u^2}{2g}',
    condition: 'Uniform gravity g, negligible air drag',
    notes: 'At apex, v = 0 while a = -g downward.',
    category: 'Free Fall & Stopping'
  },
  {
    name: 'Total Flight Time in Vertical Throw',
    formulaLatex: 'T_{\\text{total}} = \\frac{2u}{g} = 2t_{\\text{up}}',
    condition: 'Return to same launch height, negligible air drag',
    notes: 'Ascent time equals descent time under symmetric gravity.',
    category: 'Free Fall & Stopping'
  },
  {
    name: 'Braking Stopping Distance and Time',
    formulaLatex: 's_{\\text{stop}} = \\frac{u^2}{2a_{\\text{ret}}} \\propto u^2, \\quad t_{\\text{stop}} = \\frac{u}{a_{\\text{ret}}} \\propto u',
    condition: 'Constant braking deceleration a_ret',
    notes: 'Stopping distance quadruples if initial speed doubles.',
    category: 'Free Fall & Stopping'
  }
];

/* ── Thematic Revision Pathways ───────────────────────────────────────────── */

export const REVISION_TRACKS = [
  {
    id: 'track_1',
    title: 'Track 1 · Understand Motion',
    subtitle: 'From Coordinates to Rates',
    description: 'Master reference points, distance vs displacement, instantaneous velocity limits, and speed.',
    steps: ['Position & Origin', 'Displacement vs Distance', 'Average Velocity', 'Instantaneous Limit dx/dt', 'x–t Slope Interpretation']
  },
  {
    id: 'track_2',
    title: 'Track 2 · Changing Motion & Graphs',
    subtitle: 'Acceleration & Graph Calculus',
    description: 'Master rate of velocity change, the 4-case sign rule, v–t slope/area, and a–t integrals.',
    steps: ['Acceleration Meaning', 'Instantaneous dv/dt & v(dv/dx)', '4-Case Speed Criterion', 'v–t Graph Slope & Area', 'a–t Area = Δv']
  },
  {
    id: 'track_3',
    title: 'Track 3 · Solve Motion Problems',
    subtitle: 'Kinematic Equations & Applications',
    description: 'Solve constant-acceleration problems with kinematic equations, free-fall dynamics, and braking.',
    steps: ['Constant a Condition', 'Three Master Equations', 'Average Velocity (u+v)/2', 'Free Fall Apex & Flight Time', 'Quadratic Braking s ∝ u²']
  }
];
