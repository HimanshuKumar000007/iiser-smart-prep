/**
 * IISER SmartPrep — Chapter 04 Laws of Motion
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 8 Core Syllabus Modules covering:
 * 1. The law of inertia
 * 2. Newton's first law of motion
 * 3. Newton's second law of motion
 * 4. Newton's third law of motion
 * 5. Conservation of momentum
 * 6. Equilibrium of a particle
 * 7. Common forces in mechanics (Friction, Tension, Normal, Spring)
 * 8. Circular motion — Dynamics
 * 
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
  category: 'Fundamental Laws' | 'Momentum & Impulse' | 'Equilibrium & FBD' | 'Friction & Contact' | 'Circular Dynamics';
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
    | 'inertia_galileo'
    | 'fbd_incline'
    | 'impulse_graph'
    | 'action_reaction'
    | 'momentum_recoil'
    | 'particle_equilibrium'
    | 'friction_curve'
    | 'banked_road'
    | 'interactive_friction'
    | 'interactive_banked';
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
  description: string;
  accentColor: string;
  pedagogicalRole: string;
  moduleIds: string[];
}

export interface CrossConceptLink {
  id: string;
  sourceId: string;
  targetId: string;
  sourceModuleId: string;
  targetModuleId: string;
  label: string;
  relationship: string;
  significance: string;
}

export interface MicroChallengeItem {
  id: number;
  title: string;
  topic: string;
  prompt: string;
  hint: string;
  solution: string;
  conceptRef: string;
}

export interface RevisionTrack {
  id: string;
  title: string;
  description: string;
  targetMinutes: number;
  badge: string;
  accent: string;
  conceptIds: string[];
}

/* ── STREAMS DEFINITION ───────────────────────────────────────────────────── */

export const CONCEPT_STREAMS: StreamData[] = [
  {
    id: 'stream_a',
    title: 'Newtonian Laws & Conservation Principles',
    subtitle: 'Modules 01 - 05: Core Dynamics & Conservation Foundations',
    description:
      'Inertial reference frames, Galileo\'s thought experiment, First Law definition of force, Second Law momentum rate F = dp/dt, Third Law interaction pairs, and momentum conservation.',
    accentColor: '#38BDF8',
    pedagogicalRole: 'Universal principles governing all classical mechanics problems',
    moduleIds: ['m1', 'm2', 'm3', 'm4', 'm5']
  },
  {
    id: 'stream_b',
    title: 'Statics, Contact Mechanics & Circular Dynamics',
    subtitle: 'Modules 06 - 08: Applied Forces, Equilibrium & Curved Motion',
    description:
      'Concurrent force equilibrium (Lami\'s theorem), free-body diagram isolation, static and kinetic friction thresholds, normal contact forces, and banked turns.',
    accentColor: '#F59E0B',
    pedagogicalRole: 'Applied problem-solving paradigms for IISER IAT, NEST, and JEE Advanced',
    moduleIds: ['m6', 'm7', 'm8']
  }
];

/* ── MODULE 01: THE LAW OF INERTIA ────────────────────────────────────────── */

const MODULE_1_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c1_1',
    code: '01.1',
    title: 'Physical Meaning of Inertia',
    shortCue: 'Inherent Resistance to Velocity Change',
    hasFormula: false,
    hasTrap: true,
    detail: {
      keyIdea: 'Inertia is the inherent property of all material bodies by virtue of which they resist any change in their state of rest or of uniform motion in a straight line.',
      example: 'A stationary boulder requires a force to move, and once rolling in vacuum, it requires a force to stop.',
      examTrap: 'Inertia is NOT a force! It is an intrinsic property of matter measured quantitatively by inertial mass, not a physical vector force.',
      recallQuestion: 'Why is it incorrect to say that a moving projectile continues forward due to its "force of inertia"?',
      recallAnswer: 'Because inertia is an intrinsic resistance to acceleration (a scalar property proportional to mass), NOT an applied force.',
      isHighYield: true
    },
    children: [
      {
        id: 'c1_1_a',
        name: 'Inertia is Not a Force',
        memoryCue: 'Inertia describes state retention; force causes state change',
        hasTrap: true,
        trapNote: 'Never draw an "inertia force" on a body in an inertial frame'
      }
    ]
  },
  {
    id: 'c1_2',
    code: '01.2',
    title: 'Three Manifestations of Inertia',
    shortCue: 'Inertia of Rest, Motion & Direction',
    hasFormula: false,
    hasTrap: false,
    detail: {
      keyIdea: 'Inertia manifests in three distinct physical scenarios: resistance to starting from rest, resistance to stopping uniform motion, and resistance to changing travel direction.',
      example: 'Passengers lurch backward when a bus accelerates (rest), pitch forward when it brakes (motion), and lean outward during sharp turns (direction).',
      examTrap: 'The outward lean during a curve is due to inertia of direction wanting to keep moving straight, not an active outward push.',
      recallQuestion: 'When a mudguard is placed over a spinning bicycle tire, which form of inertia is it designed to block?',
      recallAnswer: 'Inertia of direction: rotating mud drops detach tangentially and fly straight off due to directional inertia.',
      isHighYield: false
    },
    children: [
      {
        id: 'c1_2_a',
        name: 'Inertia of Rest',
        memoryCue: 'Dust flying off a beaten carpet; coin dropping into tumbler when card is flicked',
        hasTrap: false
      },
      {
        id: 'c1_2_b',
        name: 'Inertia of Direction',
        memoryCue: 'Sparks flying off a grinder along tangents',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c1_3',
    code: '01.3',
    title: 'Mass as Measure of Inertia',
    shortCue: 'Inertial Mass mi = F / a',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Mass is the quantitative measure of inertia. A body with greater mass requires a proportionally larger net force to achieve the same acceleration.',
      formula: 'm_{\\text{inertial}} = \\frac{F_{\\text{net}}}{a}, \\quad m_i \\equiv m_g \\;(\\text{Equivalence Principle})',
      formulaLabel: 'Inertial Mass Definition',
      example: 'A 2000 kg truck and a 20 kg bicycle pushed with the same 100 N force accelerate at 0.05 m/s² and 5 m/s² respectively.',
      examTrap: 'Do not confuse mass (measure of inertia in kg) with weight (gravitational pull W = mg in Newtons, which varies with local g).',
      recallQuestion: 'If an astronaut travels to deep interstellar space where gravity is zero, does their inertia change?',
      recallAnswer: 'No! Their mass and inertia remain identical; pushing them still requires force F = ma to produce acceleration.',
      isHighYield: true
    },
    children: [
      {
        id: 'c1_3_a',
        name: 'Mass vs Weight',
        memoryCue: 'Mass is invariant scalar [kg]; Weight is local gravitational vector [N]',
        hasTrap: true,
        trapNote: 'Weight vanishes in deep space, but inertia remains completely unchanged'
      }
    ]
  },
  {
    id: 'c1_4',
    code: '01.4',
    title: 'Galileo’s Inclined Plane Insight',
    shortCue: 'Double Incline & Horizontal Plane Limit',
    hasFormula: false,
    hasTrap: false,
    detail: {
      keyIdea: 'Galileo rolled balls down smooth double inclined planes, observing that the ball rises to the same vertical height regardless of slope. On a flat horizontal plane, it continues indefinitely.',
      example: 'Reducing the slope of the second incline makes the ball travel farther to attain the same height; at zero slope, it never stops.',
      examTrap: 'Aristotle wrongly believed force is needed to maintain motion; Galileo proved force is needed only to CHANGE motion.',
      recallQuestion: 'How did Galileo disprove Aristotle\'s law that an external force is required to keep a body moving with uniform velocity?',
      recallAnswer: 'By demonstrating that on a frictionless horizontal plane, a body continues in perpetual uniform motion without requiring any driving force.',
      isHighYield: true,
      specialType: 'inertia_galileo'
    },
    children: [
      {
        id: 'c1_4_a',
        name: 'Horizontal Frictionless Limit',
        memoryCue: 'Zero net force → Perpetual uniform motion at constant velocity',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 02: NEWTON'S FIRST LAW OF MOTION ──────────────────────────────── */

const MODULE_2_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c2_1',
    code: '02.1',
    title: 'Formal First Law & Net Force',
    shortCue: 'ΣF_ext = 0 ⟹ v = const (a = 0)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Every body continues in its state of rest or of uniform motion in a straight line unless compelled to change that state by an applied external net force.',
      formula: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\iff \\frac{d\\vec{v}}{dt} = \\vec{0} \\iff \\vec{v} = \\text{constant}',
      formulaLabel: 'Newton\'s First Law of Motion',
      example: 'A spacecraft drifting in deep space with engines turned off continues moving at 20,000 km/h in a straight line forever.',
      examTrap: 'Zero net force does NOT mean zero velocity! It means velocity is CONSTANT (magnitude and direction do not change).',
      recallQuestion: 'If a particle is moving along a curved path with constant speed, can the net external force on it be zero?',
      recallAnswer: 'No! Changing direction means velocity is changing (dv/dt ≠ 0), which strictly requires a non-zero net external force (centripetal force).',
      isHighYield: true
    },
    children: [
      {
        id: 'c2_1_a',
        name: 'Qualitative Definition of Force',
        memoryCue: 'First law defines force qualitatively as the agency that changes velocity',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c2_2',
    code: '02.2',
    title: 'Inertial vs Non-Inertial Frames',
    shortCue: 'Inertial: a_frame = 0; Non-Inertial: F_pseudo = -m a_frame',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'An inertial frame is one in which Newton\'s laws hold without pseudo forces (stationary or moving at constant velocity). An accelerating frame requires fictitious pseudo forces.',
      formula: '\\vec{F}_{\\text{pseudo}} = -m \\vec{a}_{\\text{frame}}, \\quad \\vec{F}_{\\text{apparent}} = \\vec{F}_{\\text{real}} - m\\vec{a}_{\\text{frame}}',
      formulaLabel: 'Pseudo Force in Non-Inertial Frames',
      example: 'In an accelerating car (a = +3î m/s²), an object experiences an apparent pseudo force -3mî m/s² backward.',
      examTrap: 'Pseudo force acts strictly opposite to frame acceleration and acts through the center of mass of the isolated body.',
      recallQuestion: 'Is the Earth an exact inertial reference frame?',
      recallAnswer: 'No, strictly speaking, because Earth rotates about its axis and orbits the Sun, creating centripetal and Coriolis accelerations (though small for everyday events).',
      isHighYield: true
    },
    children: [
      {
        id: 'c2_2_a',
        name: 'Pseudo Force Direction Rule',
        memoryCue: 'Magnitude = m · a_frame, Direction = Exactly opposite to a_frame',
        hasTrap: true,
        trapNote: 'Never apply pseudo force if observing from ground / inertial frame'
      }
    ]
  },
  {
    id: 'c2_3',
    code: '02.3',
    title: 'Free-Body Diagram (FBD) Isolation',
    shortCue: 'Isolate Body & Draw Only Forces Acting ON It',
    hasFormula: false,
    hasTrap: true,
    detail: {
      keyIdea: 'A Free-Body Diagram represents the chosen body isolated from its surroundings, displaying all external forces acting ON it by other bodies.',
      example: 'For a block on a rough incline, forces are: downward gravity mg, perpendicular normal reaction N, and uphill friction fs.',
      examTrap: 'NEVER include forces exerted BY the body on other objects! Only draw forces acting ON the body.',
      recallQuestion: 'What are the three essential steps in drawing an unambiguous Free-Body Diagram?',
      recallAnswer: '1. Isolate the body; 2. Identify all contact and field forces acting ON it; 3. Choose a convenient coordinate frame aligned with expected acceleration.',
      isHighYield: true,
      specialType: 'fbd_incline'
    },
    children: [
      {
        id: 'c2_3_a',
        name: 'Coordinate Frame Alignment',
        memoryCue: 'Align one axis parallel to acceleration (e.g. along incline)',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c2_4',
    code: '02.4',
    title: 'Balanced Forces & Equilibrium',
    shortCue: 'Static Rest vs Dynamic Constant Velocity',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'When multiple forces act on a body such that their vector sum is zero, the forces are balanced, maintaining static rest or dynamic uniform velocity.',
      formula: '\\vec{F}_1 + \\vec{F}_2 + \\dots + \\vec{F}_n = \\vec{0} \\implies a = 0',
      formulaLabel: 'Force Balance Condition',
      example: 'A paratrooper falling at terminal velocity experiences balanced forces: downward gravity equals upward air drag (F_net = 0, a = 0).',
      examTrap: 'Falling at constant terminal velocity is in dynamic equilibrium; net force is zero even though motion is rapid.',
      recallQuestion: 'A raindrop falls at constant terminal speed. What is the net force acting on the raindrop?',
      recallAnswer: 'Zero Newtons, because constant velocity means acceleration is zero, requiring net force to be zero.',
      isHighYield: false
    },
    children: [
      {
        id: 'c2_4_a',
        name: 'Terminal Velocity Balance',
        memoryCue: 'Downwards mg = Upwards drag → a = 0',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 03: NEWTON'S SECOND LAW OF MOTION ─────────────────────────────── */

const MODULE_3_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c3_1',
    code: '03.1',
    title: 'Linear Momentum (p = mv)',
    shortCue: 'Vector Quantity of Motion: p = mv',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Linear momentum is the product of mass and velocity of a body; it is a vector quantity pointing in the exact direction of velocity.',
      formula: '\\vec{p} = m\\vec{v}, \\quad [p] = \\text{kg}\\cdot\\text{m/s} = \\text{N}\\cdot\\text{s}, \\quad [M L T^{-1}]',
      formulaLabel: 'Linear Momentum Formula',
      example: 'A 0.1 kg cricket ball at 40 m/s has p = 4 kg·m/s; a 1000 kg car at 0.004 m/s has the same momentum.',
      examTrap: 'Two bodies with identical kinetic energy have different momenta if their masses differ: p = √(2mK), so p ∝ √m for equal K.',
      recallQuestion: 'A light body and a heavy body have the same kinetic energy. Which one has greater linear momentum?',
      recallAnswer: 'The heavy body, because p = √(2mK); for identical kinetic energy K, momentum is directly proportional to √m.',
      isHighYield: true
    },
    children: [
      {
        id: 'c3_1_a',
        name: 'Momentum vs Kinetic Energy',
        formulaLatex: 'K = \\frac{p^2}{2m} \\iff p = \\sqrt{2mK}',
        memoryCue: 'Same p → lighter has more K; Same K → heavier has more p',
        hasTrap: true,
        trapNote: 'Extremely popular IISER IAT conceptual comparison question'
      }
    ]
  },
  {
    id: 'c3_2',
    code: '03.2',
    title: 'Fundamental Law: F_net = dp/dt',
    shortCue: 'Rate of Change of Momentum',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'The rate of change of linear momentum of a body is directly proportional to the applied net force and takes place in the direction of that force.',
      formula: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = \\frac{d(m\\vec{v})}{dt} = m\\frac{d\\vec{v}}{dt} + \\vec{v}\\frac{dm}{dt}',
      formulaLabel: 'Newton\'s Second Law (Fundamental Form)',
      example: 'In rocket propulsion, mass changes as fuel burns, so F_thrust = v_rel (dm/dt).',
      examTrap: 'F = ma is valid ONLY when mass m is constant! For variable-mass systems (rockets, conveyors), use F = dp/dt.',
      recallQuestion: 'Under what physical condition does Newton\'s second law reduce to F = ma?',
      recallAnswer: 'Strictly when the mass of the body remains constant with time (dm/dt = 0).',
      isHighYield: true
    },
    children: [
      {
        id: 'c3_2_a',
        name: 'Variable Mass Systems',
        formulaLatex: '\\vec{F}_{\\text{thrust}} = \\vec{v}_{\\text{rel}}\\left(-\\frac{dm}{dt}\\right)',
        memoryCue: 'Rockets gain acceleration as mass continuously decreases',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c3_3',
    code: '03.3',
    title: 'Constant-Mass Formulation: F = ma',
    shortCue: 'Vector Law: Fx = max, Fy = may, Fz = maz',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'When mass is constant, net force equals mass times acceleration. Acceleration is always strictly parallel to net force.',
      formula: '\\vec{F}_{\\text{net}} = m\\vec{a} \\iff F_x = m a_x, \\; F_y = m a_y, \\; F_z = m a_z',
      formulaLabel: 'Constant-Mass Equation of Motion',
      example: 'A force F = 6î + 8ĵ N applied to a 2 kg block produces acceleration a = 3î + 4ĵ m/s² with magnitude |a| = 5 m/s².',
      examTrap: 'Acceleration at time t depends SOLELY on the net force at that same instant t; force has no memory of past motions.',
      recallQuestion: 'Can an object have a velocity directed North while its net force is directed South?',
      recallAnswer: 'Yes! A car moving North while braking has velocity North and acceleration/force South (slowing down).',
      isHighYield: true
    },
    children: [
      {
        id: 'c3_3_a',
        name: 'Orthogonal Component Independence',
        memoryCue: 'Fx affects only ax; Fy affects only ay',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c3_4',
    code: '03.4',
    title: 'Impulse of a Force (J = Δp)',
    shortCue: 'J = ∫ F dt = F_avg Δt = Δp',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Impulse is the integral of force over time, equal to the total change in linear momentum. For short-duration collisions, a large average force acts over small time Δt.',
      formula: '\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\vec{F}_{\\text{avg}}\\,\\Delta t = \\Delta\\vec{p} = m\\vec{v}_f - m\\vec{v}_i',
      formulaLabel: 'Impulse-Momentum Theorem',
      example: 'A cricket fielder pulls hands backward while catching to increase impact duration Δt, drastically reducing impact force F_avg = Δp/Δt.',
      examTrap: 'Area under a Force-Time (F-t) graph represents IMPULSE (change in momentum Δp), NOT work done!',
      recallQuestion: 'What does the area under a Force versus Time (F-t) curve represent?',
      recallAnswer: 'The impulse J of the force, which equals the change in linear momentum Δp of the body.',
      isHighYield: true,
      specialType: 'impulse_graph'
    },
    children: [
      {
        id: 'c3_4_a',
        name: 'Force Reduction by Time Extension',
        memoryCue: 'Pulling hands in cricket, seatbelts, airbags: extend Δt → reduce F_avg',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c3_5',
    code: '03.5',
    title: 'Apparent Weight in a Lift / Elevator',
    shortCue: 'N = m(g ± a)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'A scale measures normal reaction N (apparent weight), not true gravity mg. Upward acceleration increases apparent weight; downward acceleration decreases it.',
      formula: 'N = m(g + a) \\;(\\text{Upward } a), \\quad N = m(g - a) \\;(\\text{Downward } a), \\quad N = 0 \\;(\\text{Free Fall } a = g)',
      formulaLabel: 'Apparent Weight in Accelerating Frame',
      example: 'A 60 kg person in a lift accelerating downward at 2 m/s² feels N = 60(9.8 - 2) = 468 N (scale reads ~47.7 kg).',
      examTrap: 'Moving downward with CONSTANT velocity means a = 0, so scale reads exact true weight N = mg.',
      recallQuestion: 'What does a weighing scale read when the cable of an elevator snaps and it falls freely under gravity?',
      recallAnswer: 'Zero (N = m(g - g) = 0); the person experiences complete weightlessness.',
      isHighYield: true
    },
    children: [
      {
        id: 'c3_5_a',
        name: 'Weightlessness Condition',
        memoryCue: 'Free fall a = g → Normal reaction N = 0',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 04: NEWTON'S THIRD LAW OF MOTION ──────────────────────────────── */

const MODULE_4_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c4_1',
    code: '04.1',
    title: 'Action-Reaction Formalism: F_AB = -F_BA',
    shortCue: 'To Every Action There is an Equal & Opposite Reaction',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Forces always occur in matched pairs. If body A exerts a force on body B, body B simultaneously exerts an equal and opposite force on body A.',
      formula: '\\vec{F}_{AB} = -\\vec{F}_{BA}, \\quad |\\vec{F}_{AB}| = |\\vec{F}_{BA}|',
      formulaLabel: 'Newton\'s Third Law',
      example: 'A rifle pushes a bullet forward with 5000 N; the bullet pushes the rifle backward with the exact same 5000 N.',
      examTrap: 'Action and reaction NEVER act on the same body! They act on two distinct interacting bodies, so they can NEVER cancel each other out.',
      recallQuestion: 'If action and reaction are always equal and opposite, why do they not cancel each other out to produce zero acceleration?',
      recallAnswer: 'Because action and reaction act on two DIFFERENT bodies; to find acceleration of a body, only forces acting ON THAT BODY are summed.',
      isHighYield: true,
      specialType: 'action_reaction'
    },
    children: [
      {
        id: 'c4_1_a',
        name: 'Simultaneous Occurrence',
        memoryCue: 'No time lag: action and reaction occur at the exact same instant',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c4_2',
    code: '04.2',
    title: 'Book on Table: Third Law Distinction',
    shortCue: 'Normal Reaction vs Gravitational Weight Pair',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'For a book resting on a table, the normal reaction N and weight mg are equal and opposite due to the FIRST LAW (equilibrium), NOT the Third Law!',
      formula: 'N - mg = 0 \\;(\\text{1st Law Equilibrium}), \\quad \\vec{N}_{\\text{book on table}} = -\\vec{N}_{\\text{table on book}} \\;(\\text{3rd Law Pair})',
      formulaLabel: 'First Law vs Third Law Distinction',
      example: 'The true Third Law partner of the book\'s gravitational weight is the upward gravitational pull exerted by the book on the center of the Earth.',
      examTrap: 'Saying "N and mg are an action-reaction pair" is the #1 most common physics misconception in IISER/JEE mechanics!',
      recallQuestion: 'What is the true Newton\'s Third Law reaction partner to the downward gravitational force (weight) of a book on a table?',
      recallAnswer: 'The upward gravitational force exerted by the book on the Earth.',
      isHighYield: true
    },
    children: [
      {
        id: 'c4_2_a',
        name: 'Same Physical Origin Rule',
        memoryCue: 'Third law pairs must share the exact same physical nature (both gravitational, both contact, etc.)',
        hasTrap: true,
        trapNote: 'N is electromagnetic contact; mg is gravitational. They cannot be a 3rd law pair!'
      }
    ]
  },
  {
    id: 'c4_3',
    code: '04.3',
    title: 'Walking & Ground Contact Mechanics',
    shortCue: 'Friction as Driving Force for Forward Locomotion',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'When walking, a person pushes backward on the ground with their foot. By Newton\'s third law, the ground exerts an equal and opposite forward friction force that propels the person.',
      formula: '\\vec{f}_{\\text{ground on foot}} = -\\vec{f}_{\\text{foot on ground}} \\implies F_{\\text{propulsion}} = f_{\\text{static}}',
      formulaLabel: 'Terrestrial Locomotion Mechanics',
      example: 'Walking on frictionless ice is impossible because you cannot exert a backward force, so the ice cannot exert a forward driving force.',
      examTrap: 'Friction does NOT always oppose motion! In walking and car acceleration, static friction is the sole forward driving force.',
      recallQuestion: 'In which direction does friction act on the feet of a person walking forward?',
      recallAnswer: 'In the FORWARD direction (opposite to the backward push of the foot against the ground).',
      isHighYield: true
    },
    children: [
      {
        id: 'c4_3_a',
        name: 'Propulsion Friction',
        memoryCue: 'Push ground backward → ground pushes you forward',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c4_4',
    code: '04.4',
    title: 'Horse-Cart Paradox Resolved',
    shortCue: 'System Separation & Net Ground Friction',
    hasFormula: false,
    hasTrap: false,
    detail: {
      keyIdea: 'The horse pulls the cart forward, and the cart pulls the horse backward with equal force. The system accelerates forward because the horse pushes the ground backward with a force greater than cart friction.',
      example: 'F_net_horse = f_ground_on_horse - T_cart > 0, so the horse accelerates forward, dragging the cart.',
      examTrap: 'Never analyze the horse and cart as a single closed system when looking for internal tensions; internal forces cancel out.',
      recallQuestion: 'How does a horse accelerate a cart if the cart pulls back on the horse with an equal force?',
      recallAnswer: 'The forward force exerted by the ground on the horse\'s hooves exceeds the backward tension from the cart.',
      isHighYield: false
    },
    children: [
      {
        id: 'c4_4_a',
        name: 'Internal vs External Forces',
        memoryCue: 'Tension between horse and cart is internal; ground friction is external',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 05: CONSERVATION OF LINEAR MOMENTUM ───────────────────────────── */

const MODULE_5_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c5_1',
    code: '05.1',
    title: 'Isolated System Momentum Invariance',
    shortCue: 'ΣF_ext = 0 ⟹ P_total = const',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'In an isolated system (where the vector sum of all external forces is zero), the total linear momentum of the system remains strictly constant in time.',
      formula: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\implies \\frac{d\\vec{P}_{\\text{total}}}{dt} = \\vec{0} \\implies \\vec{P}_{\\text{total}} = \\sum_{i=1}^n m_i \\vec{v}_i = \\text{constant}',
      formulaLabel: 'Principle of Conservation of Linear Momentum',
      example: 'Two colliding billiard balls exchange momentum via internal contact forces, but their total vector momentum remains invariant.',
      examTrap: 'Momentum is conserved along ANY AXIS where net external force is zero, even if external forces act along other axes!',
      recallQuestion: 'Can linear momentum be conserved along the horizontal x-axis during a collision even if gravity acts vertically?',
      recallAnswer: 'Yes! Since gravity acts purely vertically (Fy ≠ 0, Fx = 0), horizontal momentum Px is strictly conserved.',
      isHighYield: true,
      specialType: 'momentum_recoil'
    },
    children: [
      {
        id: 'c5_1_a',
        name: 'Directional Momentum Conservation',
        memoryCue: 'If F_ext,x = 0 → Px is conserved independently of Py',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c5_2',
    code: '05.2',
    title: 'Rifle Recoil & Explosive Fission',
    shortCue: 'M V_recoil + m v_bullet = 0 ⟹ V = -(m/M) v',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'A rifle and bullet initially at rest have zero total momentum. When fired, the bullet acquires forward momentum, imparting an equal backward momentum to the rifle.',
      formula: 'M\\vec{V}_{\\text{recoil}} + m\\vec{v}_{\\text{bullet}} = \\vec{0} \\implies \\vec{V}_{\\text{recoil}} = -\\frac{m}{M}\\vec{v}_{\\text{bullet}}',
      formulaLabel: 'Recoil Velocity Formula',
      example: 'A 4 kg rifle firing a 0.02 kg bullet at 400 m/s recoils at V = -(0.02/4) × 400 = -2.0 m/s backward.',
      examTrap: 'While momenta are equal and opposite, kinetic energies are vastly unequal! K_bullet / K_rifle = M / m (the lighter bullet carries almost all the energy).',
      recallQuestion: 'A rifle of mass M fires a bullet of mass m with muzzle velocity v. What is the ratio of kinetic energy of the bullet to the rifle?',
      recallAnswer: 'K_bullet / K_rifle = M / m (inversely proportional to mass, so the light bullet receives the overwhelming majority of explosive kinetic energy).',
      isHighYield: true,
      specialType: 'momentum_recoil'
    },
    children: [
      {
        id: 'c5_2_a',
        name: 'Kinetic Energy Partitioning',
        formulaLatex: '\\frac{K_1}{K_2} = \\frac{m_2}{m_1} \\quad (\\text{for } p_1 = p_2)',
        memoryCue: 'Lighter fragment gets the lion\'s share of explosive kinetic energy',
        hasTrap: true,
        trapNote: 'Classic IISER IAT trap: momenta are equal, but kinetic energies are NOT'
      }
    ]
  },
  {
    id: 'c5_3',
    code: '05.3',
    title: 'Elastic vs Inelastic Collisions',
    shortCue: 'Elastic: ΔK = 0; Inelastic: ΔK < 0; Momentum Always Conserved',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Linear momentum is conserved in ALL collisions (elastic or inelastic). Kinetic energy is conserved ONLY in perfectly elastic collisions.',
      formula: 'e = \\frac{v_2 - v_1}{u_1 - u_2} = \\begin{cases} 1 & \\text{Elastic} \\\\ 0 < e < 1 & \\text{Inelastic} \\\\ 0 & \\text{Completely Inelastic} \\end{cases}',
      formulaLabel: 'Coefficient of Restitution (e)',
      example: 'In a completely inelastic collision (e = 0), colliding bodies stick together and move with a single common velocity V = (m₁u₁ + m₂u₂) / (m₁ + m₂).',
      examTrap: 'Never assume kinetic energy is conserved unless the problem explicitly states "perfectly elastic collision"!',
      recallQuestion: 'What physical quantity is conserved in all collisions without exception in an isolated system?',
      recallAnswer: 'Total linear momentum (kinetic energy is only conserved in perfectly elastic collisions).',
      isHighYield: true
    },
    children: [
      {
        id: 'c5_3_a',
        name: 'Completely Inelastic Maximum Loss',
        formulaLatex: '\\Delta K_{\\text{loss}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2',
        memoryCue: 'Bodies stick together → maximum possible kinetic energy loss',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c5_4',
    code: '05.4',
    title: '2D Oblique Collisions',
    shortCue: 'Conserve Px and Py Independently',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'In two-dimensional collisions, momentum conservation must be satisfied independently along two mutually perpendicular axes.',
      formula: 'm_1 u_{1x} + m_2 u_{2x} = m_1 v_{1x} + m_2 v_{2x}, \\quad m_1 u_{1y} + m_2 u_{2y} = m_1 v_{1y} + m_2 v_{2y}',
      formulaLabel: '2D Vector Momentum Conservation',
      example: 'When two equal masses collide elastically in 2D with one initially at rest, they always scatter at 90° to each other (glancing collision).',
      examTrap: 'For identical mass elastic collisions where target is at rest, the angle between outgoing velocity vectors is always exactly 90° (unless head-on).',
      recallQuestion: 'A billiard ball strikes another identical stationary billiard ball in an elastic non-head-on collision. What is the angle between their post-collision velocities?',
      recallAnswer: 'Exactly 90° (orthogonal scatter angle).',
      isHighYield: true
    },
    children: [
      {
        id: 'c5_4_a',
        name: 'Identical Mass 90° Scatter',
        memoryCue: 'm₁ = m₂, elastic, u₂ = 0 → v₁ · v₂ = 0 (θ = 90°)',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 06: EQUILIBRIUM OF A PARTICLE ─────────────────────────────────── */

const MODULE_6_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c6_1',
    code: '06.1',
    title: 'Concurrent Force Equilibrium',
    shortCue: 'ΣFx = 0, ΣFy = 0, ΣFz = 0',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'A particle is in translational equilibrium if the vector sum of all external concurrent forces acting on it is the zero vector.',
      formula: '\\sum \\vec{F} = \\vec{0} \\iff \\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum F_z = 0',
      formulaLabel: 'Equilibrium Conditions in Cartesian Components',
      example: 'A lamp suspended by two angled cords: vertical tension components balance weight mg; horizontal tension components cancel each other.',
      examTrap: 'Equilibrium means zero acceleration (a = 0), which includes bodies moving at constant velocity, not just static bodies at rest.',
      recallQuestion: 'What is the difference between static equilibrium and dynamic equilibrium of a particle?',
      recallAnswer: 'Static equilibrium occurs when v = 0 and a = 0 (particle at rest); Dynamic equilibrium occurs when v = constant ≠ 0 and a = 0 (particle in uniform motion).',
      isHighYield: false,
      specialType: 'particle_equilibrium'
    },
    children: [
      {
        id: 'c6_1_a',
        name: 'Static vs Dynamic Equivalence',
        memoryCue: 'Both have a = 0 and net force = 0',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c6_2',
    code: '06.2',
    title: 'Lami’s Theorem for 3 Concurrent Vectors',
    shortCue: 'F1/sin α = F2/sin β = F3/sin γ',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'If three coplanar concurrent forces keep a particle in equilibrium, each force magnitude is proportional to the sine of the angle between the other two forces.',
      formula: '\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}',
      formulaLabel: 'Lami\'s Theorem Formula',
      example: 'A 10 kg mass suspended from the junction of two strings making 120° angles with each other: tensions are immediately obtained via Lami\'s theorem without component resolution.',
      examTrap: 'Lami\'s theorem is valid ONLY for THREE concurrent forces in equilibrium! It cannot be used for 4 or more forces.',
      recallQuestion: 'Under what specific conditions can Lami\'s theorem be applied to a mechanics problem?',
      recallAnswer: 'Strictly when exactly THREE coplanar, concurrent forces hold a particle in equilibrium.',
      isHighYield: true,
      specialType: 'particle_equilibrium'
    },
    children: [
      {
        id: 'c6_2_a',
        name: 'Opposite Angle Definition',
        memoryCue: 'α is the angle between F₂ and F₃; β is angle between F₁ and F₃',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c6_3',
    code: '06.3',
    title: 'Systematic 7-Step FBD Methodology',
    shortCue: 'Isolate → Axes → Project → ΣF = ma',
    hasFormula: false,
    hasTrap: false,
    detail: {
      keyIdea: 'The foolproof algorithm for solving any classical mechanics problem: 1. Identify system; 2. Isolate each body; 3. Draw all real external forces; 4. Choose axes aligned with motion; 5. Resolve forces; 6. Write ΣF = ma; 7. Solve simultaneous equations.',
      example: 'Connected Atwood machine: write T - m₁g = m₁a for ascending mass and m₂g - T = m₂a for descending mass, then add to eliminate tension T.',
      examTrap: 'Always write separate FBDs and separate equations of motion for each connected body.',
      recallQuestion: 'Why is it usually best to choose one coordinate axis parallel to the incline for a block sliding on an inclined plane?',
      recallAnswer: 'Because acceleration occurs purely along the incline (a_parallel = a), while perpendicular acceleration is zero (a_perpendicular = 0, so N = mg cos θ).',
      isHighYield: true,
      specialType: 'fbd_incline'
    },
    children: [
      {
        id: 'c6_3_a',
        name: 'Atwood Machine Equation',
        formulaLatex: 'a = \\frac{m_2 - m_1}{m_1 + m_2}g, \\quad T = \\frac{2m_1 m_2}{m_1 + m_2}g',
        memoryCue: 'Net pulling force / Total mass gives acceleration',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c6_4',
    code: '06.4',
    title: 'Pulley & String Constraint Relations',
    shortCue: 'Length Invariance: l = x1 + x2 + const ⟹ a1 = a2',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Inextensible strings enforce kinematic constraints connecting the accelerations of different bodies in pulley systems.',
      formula: '\\sum \\vec{T} \\cdot \\vec{a} = 0 \\iff \\sum T_i a_i = 0 \\;(\\text{Virtual Work Shortcut})',
      formulaLabel: 'Constraint Virtual Work Shortcut',
      example: 'For a movable pulley where the string doubles back, if body A moves by x, the connected body B moves by x/2, so a_B = a_A / 2.',
      examTrap: 'Always check if pulleys are fixed or movable! A movable pulley halves the acceleration and doubles the lifting force.',
      recallQuestion: 'What is the virtual work shortcut for finding constraint relations in complex pulley-block systems?',
      recallAnswer: 'Sum of the dot products of tension and acceleration for all bodies equals zero: Σ T · a = 0.',
      isHighYield: true
    },
    children: [
      {
        id: 'c6_4_a',
        name: 'Virtual Work Shortcut',
        memoryCue: 'Σ T · a = 0 quickly reveals acceleration ratios without writing length derivatives',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 07: COMMON FORCES IN MECHANICS ────────────────────────────────── */

const MODULE_7_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c7_1',
    code: '07.1',
    title: 'Normal Contact Force (N ≠ mg in General)',
    shortCue: 'Electromagnetic Surface Repulsion Perpendicular to Interface',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Normal force is a self-adjusting contact force perpendicular to the contact interface that prevents interpenetration of matter.',
      formula: 'N = mg\\cos\\theta \\;(\\text{Incline}), \\quad N = mg \\pm F\\sin\\theta \\;(\\text{Angled Pull/Push}), \\quad N = m(g \\pm a) \\;(\\text{Lift})',
      formulaLabel: 'Normal Force on Incline & Level Plane',
      example: 'Pushing a lawnmower downward at angle θ increases normal reaction N = mg + F sin θ, which increases friction and makes it harder to push than to pull.',
      examTrap: 'N is NOT always equal to mg! It is mg cos θ on an incline, and changes whenever any other vertical force or acceleration acts.',
      recallQuestion: 'Why is it easier to pull a heavy lawn roller than to push it across a rough lawn?',
      recallAnswer: 'Pulling has an upward vertical force component that reduces normal force (N = mg - F sin θ), lowering friction. Pushing increases N (N = mg + F sin θ), increasing friction.',
      isHighYield: true,
      specialType: 'fbd_incline'
    },
    children: [
      {
        id: 'c7_1_a',
        name: 'Pulling vs Pushing Lawnmower',
        memoryCue: 'Pull reduces N → less friction; Push increases N → more friction',
        hasTrap: true,
        trapNote: 'Classic IISER/NCERT mechanics conceptual question'
      }
    ]
  },
  {
    id: 'c7_2',
    code: '07.2',
    title: 'Ideal String Tension & Massless Pulley',
    shortCue: 'T is Uniform along Massless String',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Tension is an electromagnetic pulling force transmitted along a string. For an ideal (massless, frictionless) string, tension T is uniform throughout its length.',
      formula: 'T_1 = T_2 = T \\;(\\text{Massless String & Frictionless Pulley}), \\quad T_1 - T_2 = m_{\\text{string}} a',
      formulaLabel: 'Tension Uniformity Condition',
      example: 'If a string has mass m_s, tension varies from end to end: T(x) decreases toward the free end as less mass is accelerated.',
      examTrap: 'Tension ALWAYS pulls AWAY from the isolated body at the attachment point; strings cannot push!',
      recallQuestion: 'Under what physical condition does the tension in a string vary from point to point along its length?',
      recallAnswer: 'When the string has mass (m_string ≠ 0) and is accelerating, or when it wraps around a rough pulley with friction.',
      isHighYield: false
    },
    children: [
      {
        id: 'c7_2_a',
        name: 'String Tension Rule',
        memoryCue: 'Tension always pulls away from the body; never pushes',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c7_3',
    code: '07.3',
    title: 'Hooke’s Law & Spring Force',
    shortCue: 'F_spring = -kx',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'An ideal spring exerts a restoring force directly proportional and opposite to its displacement from equilibrium.',
      formula: 'F_s = -k x, \\quad k_1 l_1 = k_2 l_2 = \\text{constant} \\implies k \\propto \\frac{1}{l}',
      formulaLabel: 'Hooke\'s Law & Spring Constant Scaling',
      example: 'Cutting a spring of stiffness k in half doubles the spring constant of each piece to 2k.',
      examTrap: 'When a spring is cut into parts of ratio 1:2, the smaller piece has k₁ = 3k and the larger piece has k₂ = (3/2)k.',
      recallQuestion: 'If a spring of spring constant k is cut into two equal halves, what is the spring constant of each half?',
      recallAnswer: '2k (cutting length in half doubles the stiffness, because k · L = constant).',
      isHighYield: true
    },
    children: [
      {
        id: 'c7_3_a',
        name: 'Series & Parallel Combinations',
        formulaLatex: 'k_{\\text{parallel}} = k_1 + k_2, \\quad \\frac{1}{k_{\\text{series}}} = \\frac{1}{k_1} + \\frac{1}{k_2}',
        memoryCue: 'Parallel springs add directly; Series springs add reciprocally',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c7_4',
    code: '07.4',
    title: 'Static Friction & Limiting Value',
    shortCue: '0 ≤ fs ≤ fs,max = μs N (Self-Adjusting Force)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Static friction is a self-adjusting tangential contact force that prevents relative motion. It exactly matches the applied force up to a maximum threshold called limiting friction.',
      formula: '0 \\le f_s \\le f_{s,\\text{max}}, \\quad f_{s,\\text{max}} = \\mu_s N, \\quad \\tan\\lambda = \\mu_s \\;(\\text{Angle of Friction})',
      formulaLabel: 'Static & Limiting Friction Laws',
      example: 'If limiting friction is 20 N and you push with 5 N, static friction is EXACTLY 5 N (not 20 N), keeping the block at rest.',
      examTrap: 'Formula fs = μs N gives ONLY the MAXIMUM limiting friction! For any applied force F < μs N, fs = F.',
      recallQuestion: 'A 5 kg block sits on a floor with μs = 0.4 (limiting friction = 19.6 N). If you push with 10 N, what is the friction force?',
      recallAnswer: '10 N (static friction self-adjusts to exactly balance the 10 N push; it is NOT 19.6 N).',
      isHighYield: true,
      specialType: 'friction_curve'
    },
    children: [
      {
        id: 'c7_4_a',
        name: 'Self-Adjusting Nature',
        memoryCue: 'fs = F_applied as long as F_applied ≤ μs N',
        hasTrap: true,
        trapNote: 'Never automatically write fs = μs N without checking if motion has started'
      }
    ]
  },
  {
    id: 'c7_5',
    code: '07.5',
    title: 'Kinetic Friction & Angle of Repose',
    shortCue: 'fk = μk N (μk < μs); Angle of Repose θ = arctan(μs)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Once relative sliding begins, friction drops to a constant kinetic value fk = μk N (where μk < μs). The angle of repose is the maximum incline angle for which a block remains at rest.',
      formula: 'f_k = \\mu_k N, \\quad \\mu_k < \\mu_s, \\quad \\theta_{\\text{repose}} = \\lambda = \\arctan(\\mu_s), \\quad a = g(\\sin\\theta - \\mu_k\\cos\\theta)',
      formulaLabel: 'Kinetic Friction & Incline Acceleration',
      example: 'A block on an incline slides with acceleration a = g(sin θ - μk cos θ) only when θ > θ_repose.',
      examTrap: 'Kinetic friction opposes RELATIVE motion between surfaces, NOT necessarily the motion of the body relative to ground.',
      recallQuestion: 'What is the relationship between the angle of repose θ and the angle of friction λ?',
      recallAnswer: 'They are strictly equal: tan θ_repose = tan λ = μs.',
      isHighYield: true,
      specialType: 'friction_curve'
    },
    children: [
      {
        id: 'c7_5_a',
        name: 'Acceleration Down Rough Incline',
        formulaLatex: 'a = g(\\sin\\theta - \\mu_k\\cos\\theta)',
        memoryCue: 'Only accelerates if tan θ > μk',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 08: CIRCULAR MOTION — DYNAMICS ────────────────────────────────── */

const MODULE_8_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c8_1',
    code: '08.1',
    title: 'Centripetal Force Requirement',
    shortCue: 'ΣF_radial = m v² / r = m ω² r (Toward Center)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Centripetal force is NOT a new or independent force of nature! It is the net real radial force required to keep an object on a curved trajectory.',
      formula: 'F_c = \\frac{m v^2}{r} = m \\omega^2 r, \\quad \\sum \\vec{F}_{\\text{radial}} = m a_c',
      formulaLabel: 'Centripetal Force Requirement',
      example: 'In planetary motion, gravity provides Fc; in a car turn, static friction provides Fc; in a whirling bucket, string tension provides Fc.',
      examTrap: 'NEVER draw "centripetal force" as an extra force arrow on an FBD in an inertial frame! It is the NET RESULTANT of real forces.',
      recallQuestion: 'Why is it an error to add a "centripetal force" arrow on a free-body diagram of a satellite orbiting Earth?',
      recallAnswer: 'Because gravitational force IS the centripetal force; adding Fc would be double-counting the force.',
      isHighYield: true
    },
    children: [
      {
        id: 'c8_1_a',
        name: 'Kinematic Role vs Real Force',
        memoryCue: 'Fc is a job description; real forces (gravity, friction, tension) fulfill the job',
        hasTrap: true,
        trapNote: 'Never draw Fc as an independent arrow alongside real physical forces'
      }
    ]
  },
  {
    id: 'c8_2',
    code: '08.2',
    title: 'Level Road Turning with Friction',
    shortCue: 'v_max = √(μs r g)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'When a vehicle negotiates a flat level curve of radius r, centripetal force is supplied purely by static friction between tires and road.',
      formula: 'f_s = \\frac{m v^2}{r} \\le \\mu_s N = \\mu_s m g \\implies v_{\\text{max}} = \\sqrt{\\mu_s r g}',
      formulaLabel: 'Maximum Safe Speed on Level Road',
      example: 'For a turn of radius 40 m with μs = 0.4 and g = 9.8 m/s², v_max = √(0.4 × 40 × 9.8) = 12.5 m/s (~45 km/h).',
      examTrap: 'It is STATIC friction, NOT kinetic friction, that provides centripetal force during non-skidding turns.',
      recallQuestion: 'A car negotiates an unbanked circular curve of radius r. What provides the centripetal force?',
      recallAnswer: 'Static friction between the car tires and the road surface directed toward the center of the curve.',
      isHighYield: true
    },
    children: [
      {
        id: 'c8_2_a',
        name: 'Mass Independence',
        memoryCue: 'v_max = √(μs r g) is independent of car mass m',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c8_3',
    code: '08.3',
    title: 'Frictionless Banked Road Turn',
    shortCue: 'v_opt = √(r g tan θ) ⟹ tan θ = v² / (r g)',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Roads are banked (tilted inward at angle θ) so that the horizontal component of the normal reaction N sin θ supplies centripetal force with zero reliance on friction.',
      formula: 'N\\sin\\theta = \\frac{m v^2}{r}, \\quad N\\cos\\theta = m g \\implies \\tan\\theta = \\frac{v^2}{r g} \\iff v_{\\text{opt}} = \\sqrt{r g \\tan\\theta}',
      formulaLabel: 'Optimum Banking Speed Formula',
      example: 'At the design speed v_opt, tires experience zero sideways friction, eliminating tire wear completely.',
      examTrap: 'Banking angle depends ONLY on design speed v and radius r, completely independent of vehicle mass.',
      recallQuestion: 'What provides the centripetal force for a train rounding a frictionless banked track at the optimum speed?',
      recallAnswer: 'The horizontal component of the normal reaction from the rails (N sin θ).',
      isHighYield: true,
      specialType: 'banked_road'
    },
    children: [
      {
        id: 'c8_3_a',
        name: 'Optimum Speed Zero Wear',
        memoryCue: 'Zero lateral friction needed when traveling at v = √(rg tan θ)',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c8_4',
    code: '08.4',
    title: 'Rough Banked Road Speed Bounds',
    shortCue: 'v_max & v_min with Friction μs',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'On a rough banked road, friction can act down the slope (preventing skidding outward at high speed) or up the slope (preventing slipping inward at low speed).',
      formula: 'v_{\\text{max}} = \\sqrt{r g \\left(\\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s \\tan\\theta}\\right)}, \\quad v_{\\text{min}} = \\sqrt{r g \\left(\\frac{\\tan\\theta - \\mu_s}{1 + \\mu_s \\tan\\theta}\\right)}',
      formulaLabel: 'Maximum & Minimum Safe Speeds on Banked Incline',
      example: 'If tan θ ≤ μs, v_min = 0, meaning a vehicle can stand stationary on the banked curve without sliding down.',
      examTrap: 'At v_max, friction points DOWN the bank. At v_min, friction points UP the bank.',
      recallQuestion: 'In which direction does friction act on a car traveling FASTER than the optimum banking speed on a curved road?',
      recallAnswer: 'Down the inclined bank (assisting the normal component to provide the larger required centripetal force).',
      isHighYield: true,
      specialType: 'banked_road'
    },
    children: [
      {
        id: 'c8_4_a',
        name: 'Friction Direction Reversal',
        memoryCue: 'Speeding up → friction acts down bank; Slowing down → friction acts up bank',
        hasTrap: true,
        trapNote: 'Inspect whether vehicle tends to slide upward or downward'
      }
    ]
  },
  {
    id: 'c8_5',
    code: '08.5',
    title: 'Whirling Stone & Vertical Circle Constraints',
    shortCue: 'Top: v ≥ √(rg), Bottom: v ≥ √(5rg)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'In vertical circular motion under gravity, speed varies continuously. For a mass on a string to complete the circle, tension must not vanish at the apex: T_top ≥ 0.',
      formula: 'v_{\\text{top}} \\ge \\sqrt{r g}, \\quad v_{\\text{bottom}} \\ge \\sqrt{5 r g}, \\quad T_{\\text{bottom}} - T_{\\text{top}} = 6 m g',
      formulaLabel: 'Vertical Circle Critical Speeds & Tension Difference',
      example: 'The difference in string tension between bottom and top is always exactly 6mg, completely independent of initial speed!',
      examTrap: 'For a mass attached to a rigid massless ROD (cannot slack), the critical top speed is zero: v_top ≥ 0, which requires v_bottom ≥ √(4rg) = 2√(rg).',
      recallQuestion: 'What is the minimum speed at the lowest point of a vertical circle for a mass attached to a light inextensible string to loop the loop?',
      recallAnswer: 'v_bottom = √(5rg) (ensuring string tension T ≥ 0 at the highest point where v_top = √(rg)).',
      isHighYield: true
    },
    children: [
      {
        id: 'c8_5_a',
        name: 'String vs Rigid Rod Critical Speeds',
        formulaLatex: '\\text{String: } v_{\\text{bot}} = \\sqrt{5rg}; \\quad \\text{Rod: } v_{\\text{bot}} = \\sqrt{4rg} = 2\\sqrt{rg}',
        memoryCue: 'A rod can support compression, so v_top can drop to 0',
        hasTrap: true,
        trapNote: 'Extremely frequent IISER IAT / JEE trap: check if connector is string or rod'
      }
    ]
  }
];

/* ── ALL 8 MODULES MASTER LIST ────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'The Law of Inertia',
    shortTitle: 'Law of Inertia',
    conceptCue: 'Inherent resistance to velocity change & Galileo\'s thought experiment',
    color: 'cyan',
    iconName: 'Shield',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'formalized as vector law',
      description: 'First law defines force as the agency that overcomes inertia'
    },
    concepts: MODULE_1_CONCEPTS
  },
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Newton\'s First Law of Motion',
    shortTitle: 'First Law',
    conceptCue: 'Inertial frames, zero net force condition, and FBD isolation',
    color: 'violet',
    iconName: 'Scale',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'quantified by momentum rate',
      description: 'Second law provides quantitative force measurement F = dp/dt'
    },
    concepts: MODULE_2_CONCEPTS
  },
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Newton\'s Second Law of Motion',
    shortTitle: 'Second Law',
    conceptCue: 'Rate of momentum change F = dp/dt, F = ma, impulse & apparent weight',
    color: 'amber',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'forces occur in interaction pairs',
      description: 'Third law establishes that single isolated forces do not exist in nature'
    },
    concepts: MODULE_3_CONCEPTS
  },
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Newton\'s Third Law of Motion',
    shortTitle: 'Third Law',
    conceptCue: 'Action-reaction pairs F_AB = -F_BA acting on distinct interacting bodies',
    color: 'rose',
    iconName: 'ArrowLeftRight',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'implies system momentum conservation',
      description: 'Internal action-reaction cancellation leads directly to momentum conservation'
    },
    concepts: MODULE_4_CONCEPTS
  },
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: 'Conservation of Linear Momentum',
    shortTitle: 'Momentum Conservation',
    conceptCue: 'Isolated system momentum invariance, rifle recoil, and collision dynamics',
    color: 'emerald',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'applied to zero acceleration statics',
      description: 'Equilibrium represents the special case where net external force is zero'
    },
    concepts: MODULE_5_CONCEPTS
  },
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Equilibrium of a Particle',
    shortCue: 'Particle Equilibrium',
    conceptCue: 'Concurrent forces ΣF = 0, Lami\'s theorem, and systematic 7-step FBDs',
    color: 'cyan',
    iconName: 'Anchor',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'governed by specific force laws',
      description: 'Analyzing contact mechanics: friction, normal reaction, tension, and springs'
    },
    concepts: MODULE_6_CONCEPTS
  },
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Common Forces in Mechanics',
    shortCue: 'Forces & Friction',
    conceptCue: 'Static & kinetic friction, normal contact N, string tension, Hooke\'s spring',
    color: 'amber',
    iconName: 'Sliders',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'directed along curved trajectories',
      description: 'Radial forces provide required centripetal acceleration in circular motion'
    },
    concepts: MODULE_7_CONCEPTS
  },
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Circular Motion — Dynamics',
    shortCue: 'Circular Dynamics',
    conceptCue: 'Centripetal requirement mv²/r, level roads, banked turns, vertical circles',
    color: 'emerald',
    iconName: 'RotateCw',
    concepts: MODULE_8_CONCEPTS
  }
];

/* ── SCIENTIFIC CROSS-CONCEPT CONNECTIONS ─────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'cl_1',
    sourceId: 'c1_3',
    targetId: 'c3_3',
    sourceModuleId: 'm1',
    targetModuleId: 'm3',
    label: 'inertial mass definition',
    relationship: 'Mass defined as inertia measure in M1 enters directly as proportionality factor F = ma in M3',
    significance: 'Connects foundational concept of inertia to quantitative dynamics'
  },
  {
    id: 'cl_2',
    sourceId: 'c2_1',
    targetId: 'c6_1',
    sourceModuleId: 'm2',
    targetModuleId: 'm6',
    label: 'equilibrium foundation',
    relationship: 'First law condition ΣF = 0 defines both inertial motion and particle equilibrium',
    significance: 'Translational equilibrium is Newton\'s First Law applied to isolated systems'
  },
  {
    id: 'cl_3',
    sourceId: 'c3_2',
    targetId: 'c5_1',
    sourceModuleId: 'm3',
    targetModuleId: 'm5',
    label: 'law to conservation',
    relationship: 'F_ext = dP/dt ⟹ if ΣF_ext = 0, then total momentum P must be constant',
    significance: 'Proves linear momentum conservation directly from Newton\'s second law'
  },
  {
    id: 'cl_4',
    sourceId: 'c4_1',
    targetId: 'c5_1',
    sourceModuleId: 'm4',
    targetModuleId: 'm5',
    label: 'internal force cancellation',
    relationship: 'Third law action-reaction pairs F_AB = -F_BA sum to zero internally, preserving total momentum',
    significance: 'Explains why internal forces can never change the total momentum of a system'
  },
  {
    id: 'cl_5',
    sourceId: 'c2_3',
    targetId: 'c7_1',
    sourceModuleId: 'm2',
    targetModuleId: 'm7',
    label: 'FBD normal force',
    relationship: 'Normal force is resolved onto FBD coordinate axes to calculate friction and acceleration',
    significance: 'Enables accurate calculation of N on inclines and accelerating frames'
  },
  {
    id: 'cl_6',
    sourceId: 'c7_4',
    targetId: 'c8_2',
    sourceModuleId: 'm7',
    targetModuleId: 'm8',
    label: 'friction as centripetal',
    relationship: 'Static friction fs ≤ μs N provides centripetal force on level curved roads, giving v_max = √(μs r g)',
    significance: 'Bridges contact mechanics with curved trajectory requirements'
  },
  {
    id: 'cl_7',
    sourceId: 'c7_1',
    targetId: 'c8_3',
    sourceModuleId: 'm7',
    targetModuleId: 'm8',
    label: 'normal reaction banking',
    relationship: 'Normal component N sin θ provides centripetal acceleration on banked road turns',
    significance: 'Eliminates friction dependence for vehicles traveling at optimum speed'
  },
  {
    id: 'cl_8',
    sourceId: 'c3_4',
    targetId: 'c5_2',
    sourceModuleId: 'm3',
    targetModuleId: 'm5',
    label: 'impulse in collisions',
    relationship: 'Explosive recoil and collisions equate impulse J = Δp exchanged between interacting bodies',
    significance: 'Connects impulse-momentum theorem with explosive recoil and ballistic events'
  }
];

/* ── RECALL CHALLENGES (5 Micro-Challenges for Quiz Modal) ────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Is Normal Force Always Equal to Weight?',
    topic: 'Contact Mechanics Misconception',
    prompt: 'A student claims that the normal contact force N exerted by a surface on a resting object is always equal in magnitude to its gravitational weight mg. Is this statement correct? Provide counterexamples.',
    hint: 'Consider an inclined plane, an accelerating elevator, or pushing a lawnmower.',
    solution: 'Incorrect! N = mg holds only on a horizontal, unaccelerated surface with no other vertical forces. On an incline, N = mg cos θ. In a lift accelerating upward, N = m(g + a). When pushing a mower with downward angled force F sin θ, N = mg + F sin θ.',
    conceptRef: 'Module 07 · Subtopic 07.1'
  },
  {
    id: 2,
    title: 'Why Action and Reaction Never Cancel',
    topic: 'Newton\'s Third Law',
    prompt: 'Newton\'s Third Law states that every action force has an equal and opposite reaction force. Why doesn\'t this mean that every force in nature cancels out to produce zero net acceleration?',
    hint: 'Check which body each force acts ON.',
    solution: 'Action and reaction act on two DIFFERENT, distinct bodies! To determine the acceleration of an object, you sum only the forces acting ON that single object. For example, in kicking a ball, the foot exerts a force on the ball (accelerating it), while the ball exerts a reaction force on the foot.',
    conceptRef: 'Module 04 · Subtopic 04.1'
  },
  {
    id: 3,
    title: 'Static Friction Force Value Under Sub-Limiting Push',
    topic: 'Friction Self-Adjustment',
    prompt: 'A 10 kg block rests on a horizontal floor with static friction coefficient μs = 0.5 (g = 9.8 m/s²). The maximum limiting friction is 49 N. A horizontal push of 15 N is applied to the block. What is the magnitude of the friction force acting on the block?',
    hint: 'Remember that static friction is a self-adjusting force.',
    solution: 'The friction force is exactly 15 N (NOT 49 N). Static friction self-adjusts to balance the applied force (fs = F_applied = 15 N) so that net force remains zero and the block stays at rest. The value μs N = 49 N is merely the upper threshold.',
    conceptRef: 'Module 07 · Subtopic 07.4'
  },
  {
    id: 4,
    title: 'Kinetic Energy vs Momentum in Rifle Recoil',
    topic: 'Conservation of Linear Momentum',
    prompt: 'A rifle of mass 4 kg fires a bullet of mass 0.02 kg. Both have equal and opposite linear momenta. How do their kinetic energies compare? Why does the bullet penetrate targets while the rifle kick is survivable?',
    hint: 'Use the relation K = p² / (2m).',
    solution: 'Since p is identical for both, K = p² / (2m) means kinetic energy is inversely proportional to mass: K_bullet / K_rifle = M_rifle / m_bullet = 4 / 0.02 = 200. The bullet receives 200 times more kinetic energy (99.5% of total chemical energy), while the heavy rifle absorbs only 0.5% of the energy.',
    conceptRef: 'Module 05 · Subtopic 05.2'
  },
  {
    id: 5,
    title: 'Centripetal Force on a Free-Body Diagram',
    topic: 'Circular Dynamics & FBD Hygiene',
    prompt: 'When drawing a Free-Body Diagram for a car rounding a curved road, should you draw an arrow labeled "Centripetal Force" directed toward the center of the curve?',
    hint: 'Differentiate between a physical force and a kinematic requirement.',
    solution: 'NO! Centripetal force is not an independent physical force. It is the net radial result provided by real forces (in this case, static friction from the tires, or the normal component on a banked road). Drawing an extra arrow for Fc would be double-counting the force and invalidates Newton\'s second law.',
    conceptRef: 'Module 08 · Subtopic 08.1'
  }
];

/* ── MASTER FORMULA SNAPSHOT (18 High-Yield Mechanics Formulas) ───────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Newton\'s Second Law (Fundamental)',
    formulaLatex: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\frac{d\\vec{v}}{dt} + \\vec{v}\\frac{dm}{dt}',
    condition: 'General systems (including variable mass)',
    notes: 'Reduces to F = ma only when mass m = const.',
    category: 'Fundamental Laws'
  },
  {
    name: 'Newton\'s Second Law (Constant Mass)',
    formulaLatex: '\\vec{F}_{\\text{net}} = m\\vec{a} \\iff F_x = ma_x, \\; F_y = ma_y, \\; F_z = ma_z',
    condition: 'Mass m is strictly constant',
    notes: 'Acceleration vector is always parallel to net force.',
    category: 'Fundamental Laws'
  },
  {
    name: 'Newton\'s Third Law',
    formulaLatex: '\\vec{F}_{AB} = -\\vec{F}_{BA} \\iff |\\vec{F}_{AB}| = |\\vec{F}_{BA}|',
    condition: 'Mutual interaction between bodies A and B',
    notes: 'Action and reaction act on different bodies.',
    category: 'Fundamental Laws'
  },
  {
    name: 'Pseudo Force in Accelerating Frame',
    formulaLatex: '\\vec{F}_{\\text{pseudo}} = -m \\vec{a}_{\\text{frame}}',
    condition: 'Non-inertial reference frame',
    notes: 'Acts through center of mass, opposite to frame acceleration.',
    category: 'Fundamental Laws'
  },
  {
    name: 'Linear Momentum & Kinetic Energy Relation',
    formulaLatex: 'p = mv = \\sqrt{2mK} \\iff K = \\frac{p^2}{2m}',
    condition: 'Classical non-relativistic mechanics',
    notes: 'Equal p ⟹ lighter body has more K; Equal K ⟹ heavier body has more p.',
    category: 'Momentum & Impulse'
  },
  {
    name: 'Impulse-Momentum Theorem',
    formulaLatex: '\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\vec{F}_{\\text{avg}}\\,\\Delta t = \\Delta\\vec{p}',
    condition: 'Valid for all forces and collisions',
    notes: 'Equals area under Force-Time (F-t) curve.',
    category: 'Momentum & Impulse'
  },
  {
    name: 'Conservation of Linear Momentum',
    formulaLatex: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\implies \\vec{P}_{\\text{total}} = \\sum m_i \\vec{v}_i = \\text{const}',
    condition: 'Isolated system (zero net external force)',
    notes: 'Applies independently along any axis with F_ext = 0.',
    category: 'Momentum & Impulse'
  },
  {
    name: 'Rifle Recoil Velocity',
    formulaLatex: '\\vec{V}_{\\text{recoil}} = -\\frac{m}{M}\\vec{v}_{\\text{bullet}}',
    condition: 'Initial system at rest, zero external horizontal force',
    notes: 'Kinetic energy ratio K_bullet / K_rifle = M / m.',
    category: 'Momentum & Impulse'
  },
  {
    name: 'Coefficient of Restitution',
    formulaLatex: 'e = \\frac{v_2 - v_1}{u_1 - u_2} \\quad (e = 1 \\text{ Elastic}, \\; e = 0 \\text{ Completely Inelastic})',
    condition: '1D collinear collision',
    notes: 'Measures elasticity of contact interaction.',
    category: 'Momentum & Impulse'
  },
  {
    name: 'Lami\'s Theorem for 3 Concurrent Forces',
    formulaLatex: '\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}',
    condition: 'Exactly 3 coplanar concurrent forces in equilibrium',
    notes: 'Angles α, β, γ are between opposite pairs.',
    category: 'Equilibrium & FBD'
  },
  {
    name: 'Atwood Machine Acceleration & Tension',
    formulaLatex: 'a = \\left(\\frac{m_2 - m_1}{m_1 + m_2}\\right)g, \\quad T = \\left(\\frac{2m_1 m_2}{m_1 + m_2}\\right)g',
    condition: 'Massless, frictionless pulley and inextensible string',
    notes: 'Standard connected mass benchmark.',
    category: 'Equilibrium & FBD'
  },
  {
    name: 'Normal Force on Inclined Plane',
    formulaLatex: 'N = mg\\cos\\theta',
    condition: 'Incline of angle θ, no other perpendicular forces',
    notes: 'Reduces to mg when θ = 0° (flat surface).',
    category: 'Friction & Contact'
  },
  {
    name: 'Static Limiting Friction',
    formulaLatex: 'f_{s,\\text{max}} = \\mu_s N \\implies 0 \\le f_s \\le \\mu_s N',
    condition: 'Surfaces at rest relative to each other',
    notes: 'Self-adjusts to match applied force until threshold.',
    category: 'Friction & Contact'
  },
  {
    name: 'Kinetic Friction & Incline Acceleration',
    formulaLatex: 'f_k = \\mu_k N, \\quad a = g(\\sin\\theta - \\mu_k\\cos\\theta)',
    condition: 'Surfaces sliding relative to each other (θ > θ_repose)',
    notes: 'μk is slightly less than μs.',
    category: 'Friction & Contact'
  },
  {
    name: 'Centripetal Force Requirement',
    formulaLatex: 'F_c = \\frac{m v^2}{r} = m \\omega^2 r = m \\left(\\frac{4\\pi^2 r}{T^2}\\right)',
    condition: 'Circular path of radius r at speed v',
    notes: 'Must be provided by real forces (gravity, friction, tension).',
    category: 'Circular Dynamics'
  },
  {
    name: 'Maximum Speed on Unbanked Flat Road',
    formulaLatex: 'v_{\\text{max}} = \\sqrt{\\mu_s r g}',
    condition: 'Level circular turn relying purely on static friction',
    notes: 'Independent of vehicle mass m.',
    category: 'Circular Dynamics'
  },
  {
    name: 'Optimum Frictionless Banking Speed',
    formulaLatex: '\\tan\\theta = \\frac{v^2}{r g} \\iff v_{\\text{opt}} = \\sqrt{r g \\tan\\theta}',
    condition: 'Banked curve of angle θ with zero lateral friction',
    notes: 'Normal force horizontal component N sin θ provides Fc.',
    category: 'Circular Dynamics'
  },
  {
    name: 'Critical Speeds in Vertical Circle',
    formulaLatex: 'v_{\\text{top}} \\ge \\sqrt{rg}, \\quad v_{\\text{bottom}} \\ge \\sqrt{5rg}, \\quad T_{\\text{bot}} - T_{\\text{top}} = 6mg',
    condition: 'Mass m on inextensible light string under gravity',
    notes: 'Tension difference is exactly 6mg for all looped circles.',
    category: 'Circular Dynamics'
  }
];

/* ── REVISION TRACKS (Fast Guided Study Pathways) ─────────────────────────── */

export const REVISION_TRACKS: RevisionTrack[] = [
  {
    id: 'track_high_yield',
    title: 'IISER High-Yield Core',
    description: 'Newton\'s laws, FBD principles, friction thresholds, and banked curve dynamics (15 mins)',
    targetMinutes: 15,
    badge: 'High Yield',
    accent: '#38BDF8',
    conceptIds: ['c1_3', 'c2_1', 'c2_3', 'c3_2', 'c3_4', 'c4_1', 'c5_1', 'c7_1', 'c7_4', 'c8_3']
  },
  {
    id: 'track_laws_momentum',
    title: 'Laws & Momentum Master Track',
    description: 'Inertia, momentum rate F = dp/dt, third-law pairs, and recoil conservation (15 mins)',
    targetMinutes: 15,
    badge: 'Laws & Momentum',
    accent: '#A78BFA',
    conceptIds: ['c1_1', 'c1_4', 'c2_1', 'c2_2', 'c3_1', 'c3_2', 'c3_4', 'c4_1', 'c4_2', 'c5_1', 'c5_2', 'c5_3']
  },
  {
    id: 'track_friction_circular',
    title: 'Friction, FBD & Circular Dynamics',
    description: 'Incline FBDs, static vs kinetic friction, Lami\'s theorem, and vertical/banked circular motion (15 mins)',
    targetMinutes: 15,
    badge: 'Friction & Circular',
    accent: '#F59E0B',
    conceptIds: ['c2_3', 'c6_1', 'c6_2', 'c6_3', 'c7_1', 'c7_4', 'c7_5', 'c8_1', 'c8_2', 'c8_3', 'c8_4', 'c8_5']
  }
];
