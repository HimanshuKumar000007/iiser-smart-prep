/**
 * IISER SmartPrep — Chapter 05 Work, Energy and Power
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 9 Core Syllabus Modules covering:
 * 1. Notions of work and kinetic energy: The work-energy theorem
 * 2. Work (Scalar product W = F · d = F d cos θ, positive, negative, zero)
 * 3. Kinetic energy (K = ½mv² = p²/(2m))
 * 4. Work done by a variable force (W = ∫ F(x) dx, area under F-x curve)
 * 5. The work-energy theorem for a variable force (Calculus derivation W_net = ΔK)
 * 6. The concept of potential energy (F = -dU/dx, conservative vs nonconservative)
 * 7. The conservation of mechanical energy (E_mech = K + U = const, loops, inclines)
 * 8. The potential energy of a spring (Hooke's law, U_s = ½kx², oscillation)
 * 9. Power & Collisions (P = F · v, elastic, inelastic, restitution e, 1D & 2D)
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
  category: 'Work & Dot Product' | 'Work-Energy Theorem' | 'Potential Energy & Springs' | 'Conservation of Energy' | 'Power & Collisions';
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
    | 'work_dot_product'
    | 'variable_force_work'
    | 'potential_energy_well'
    | 'spring_potential'
    | 'mechanical_conservation'
    | 'collisions_restitution'
    | 'interactive_spring'
    | 'interactive_collision';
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

/* ── Two Learning Streams ─────────────────────────────────────────────────── */

export const STREAM_A: StreamData = {
  id: 'stream_a',
  title: 'Work Foundations & The Work–Energy Theorem',
  subtitle: 'From Scalar Dot Products to Definite Riemann Path Integrals',
  description:
    'Establishes the mechanical definition of work W = F · d, its sign conventions, scalar nature, Riemann integral for variable forces, and the foundational calculus proof of the Work–Energy Theorem W_net = ΔK.',
  accentColor: '#38BDF8',
  pedagogicalRole: 'Foundational Mechanical Formulation',
  moduleIds: ['m1', 'm2', 'm3', 'm4']
};

export const STREAM_B: StreamData = {
  id: 'stream_b',
  title: 'Mechanical Energy Conservation, Springs, Power & Collisions',
  subtitle: 'State Functions, Elastic Potentials, Transfer Rates & Impact Regimes',
  description:
    'Examines potential energy as configuration energy, conservative fields (F = -dU/dx), mechanical energy conservation (ΔK + ΔU = 0), Hooke\'s restoring potential, instantaneous power delivery, and 1D/2D collisions governed by restitution e.',
  accentColor: '#A78BFA',
  pedagogicalRole: 'Conservative Dynamics & Impact Physics',
  moduleIds: ['m5', 'm6', 'm7', 'm8', 'm9']
};

/* ── 9 Core Syllabus Modules ──────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Notions of Work & Physical Meaning ──────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Work and Its Physical Meaning',
    shortTitle: 'Work Definition',
    conceptCue: 'Scalar product W = F · d = F d cos θ, positive, negative, and zero work conditions.',
    color: 'cyan',
    iconName: 'Flame',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'accumulates to',
      description: 'Net work done by all acting forces equals the change in kinetic energy.'
    },
    concepts: [
      {
        id: 'c1_1',
        code: '5.1.1',
        title: 'Scalar Product Definition of Work',
        shortCue: 'W = F · d = F d cos θ',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Mechanical work requires both a force and a non-zero displacement along the force\'s line of action. It is defined mathematically by the scalar dot product: W = F · d = F d cos θ, where θ is the angle between F and d.',
          formula: 'W = \\vec{F} \\cdot \\vec{d} = F d \\cos\\theta = F_x d_x + F_y d_y + F_z d_z',
          formulaLabel: 'Scalar Product Definition of Mechanical Work',
          example: 'A force of 20 N pulling a sled at 60° to the horizontal over 5 m does work W = 20 × 5 × cos(60°) = 50 J.',
          examTrap:
            'Holding a heavy suitcase stationary requires physiological muscular effort, but mechanical work is strictly ZERO because displacement d = 0.',
          recallQuestion: 'What are the SI dimensions and base units of mechanical work?',
          recallAnswer: 'Dimensions [M L² T⁻²]; SI derived unit is the Joule (1 J = 1 N·m = 1 kg·m²·s⁻²).',
          isHighYield: true,
          specialType: 'work_dot_product'
        },
        children: [
          {
            id: 'c1_1_a',
            name: 'Displacement Component along Force',
            symbol: 'F_parallel = F cos θ',
            formulaLatex: 'W = (F \\cos\\theta) d',
            memoryCue: 'Only the component parallel to displacement does mechanical work.'
          },
          {
            id: 'c1_1_b',
            name: 'Perpendicular Component',
            symbol: 'F_perp = F sin θ',
            formulaLatex: 'W_{\\perp} = 0',
            memoryCue: 'Forces strictly normal to motion do zero work and alter only velocity direction.'
          }
        ]
      },
      {
        id: 'c1_2',
        code: '5.1.2',
        title: 'Sign Conventions of Work',
        shortCue: 'Positive, Negative & Zero Work',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Work is a scalar quantity but carries physical sign: W > 0 if 0° ≤ θ < 90° (adds kinetic energy), W = 0 if θ = 90° (preserves speed), and W < 0 if 90° < θ ≤ 180° (removes kinetic energy).',
          formula: '\\text{Sign}(W) = \\text{sgn}(\\cos\\theta)',
          formulaLabel: 'Work Sign Determined by Vector Alignment',
          example: 'When a stone is thrown vertically upward, gravity does negative work (-mgh) during ascent and positive work (+mgh) during descent.',
          examTrap:
            'Centripetal force on an object in uniform circular motion always acts perpendicular to instantaneous velocity (θ = 90°); hence W_centripetal = 0 over any path length!',
          recallQuestion: 'Under what exact geometric condition is work done by a non-zero force equal to zero?',
          recallAnswer: 'When the angle θ between force vector F and displacement vector d is exactly 90° (cos 90° = 0).',
          isHighYield: true
        },
        children: [
          {
            id: 'c1_2_a',
            name: 'Positive Work',
            formulaLatex: 'W > 0 \\iff 0^\\circ \\le \\theta < 90^\\circ',
            memoryCue: 'Force accelerates the body; energy transferred into the particle.'
          },
          {
            id: 'c1_2_b',
            name: 'Negative Work',
            formulaLatex: 'W < 0 \\iff 90^\\circ < \\theta \\le 180^\\circ',
            memoryCue: 'Force decelerates the body; kinetic energy dissipated or stored as potential.'
          }
        ]
      },
      {
        id: 'c1_3',
        code: '5.1.3',
        title: 'Work Done by Friction & Normal Force',
        shortCue: 'Dissipation & Constraint Forces',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Kinetic friction f_k always opposes relative sliding at the contact interface, usually doing negative work (-f_k d). Normal force N is perpendicular to the contact surface, but can do non-zero work if the contact surface itself moves (e.g., an accelerating elevator floor).',
          formula: 'W_{\\text{fric}} = -f_k d = -\\mu_k N d',
          formulaLabel: 'Work Done by Kinetic Friction on Flat Surface',
          example: 'A block sliding 4 m on a floor with μ_k = 0.2 and m = 5 kg loses W = -(0.2 × 5 × 9.8 × 4) = -39.2 J as heat.',
          examTrap:
            'Students often claim "Normal force never does work." FALSE! In an ascending accelerating elevator, the floor normal force does POSITIVE work on the passenger because both N and d point upward!',
          recallQuestion: 'Can static friction do positive work on a body? Give an example.',
          recallAnswer: 'Yes! When a car accelerates forward, static friction from the road on the drive tires pushes the car forward in the direction of motion, doing positive work.',
          isHighYield: true
        }
      },
      {
        id: 'c1_4',
        code: '5.1.4',
        title: 'Frame Dependence of Work',
        shortCue: 'Work depends on Reference Frame',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Displacement d depends on the observer\'s reference frame. Consequently, the work done by a given force is frame-dependent, even though the force itself is identical across all inertial frames.',
          formula: 'W_S \\ne W_{S\'} \\quad \\text{because } \\vec{d}_S \\ne \\vec{d}_{S\'}',
          formulaLabel: 'Inertial Frame Transformation of Work',
          example: 'A person holding a book stationary inside a moving train does zero work in the train\'s frame (d = 0), but positive work in the platform observer\'s frame (d = v_train · t).',
          examTrap:
            'Do not assume work is invariant across observers. Both W_net and ΔK transform consistently across inertial frames so the Work-Energy Theorem holds in every inertial frame!',
          recallQuestion: 'Is the Work-Energy Theorem valid in non-inertial reference frames?',
          recallAnswer: 'Yes, provided pseudo-forces (inertial forces -m·a_frame) are included in the calculation of net work W_net.',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 02: Kinetic Energy & The Work–Energy Theorem ────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Kinetic Energy & Work–Energy Theorem',
    shortTitle: 'Work-Energy Theorem',
    conceptCue: 'K = ½mv² = p²/(2m), and W_net = ΔK derived for constant force.',
    color: 'amber',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'generalizes to',
      description: 'Extended from constant forces to arbitrary position-dependent forces.'
    },
    concepts: [
      {
        id: 'c2_1',
        code: '5.2.1',
        title: 'Kinetic Energy Formulation & Momentum Relation',
        shortCue: 'K = ½mv² = p²/(2m)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Kinetic energy K is the energy possessed by a body of mass m in virtue of its motion at speed v. It is a strictly positive scalar (K ≥ 0). Its connection with linear momentum p = mv is fundamental for IISER IAT mechanics problems.',
          formula: 'K = \\frac{1}{2}mv^2 = \\frac{p^2}{2m} \\iff p = \\sqrt{2mK}',
          formulaLabel: 'Kinetic Energy and Momentum Duality',
          example: 'If a body\'s linear momentum is increased by 50%, its new kinetic energy becomes (1.5)² K = 2.25 K (a 125% increase).',
          examTrap:
            'If a light body and a heavy body have the same momentum p, the lighter body has GREATER kinetic energy because K ∝ 1/m for constant p!',
          recallQuestion: 'If two bodies of masses m₁ and m₂ have equal kinetic energy, what is the ratio of their linear momenta p₁/p₂?',
          recallAnswer: 'p₁ / p₂ = √(m₁ / m₂).',
          isHighYield: true
        },
        children: [
          {
            id: 'c2_1_a',
            name: 'Constant Momentum Scaling',
            formulaLatex: 'p = \\text{const} \\implies K \\propto \\frac{1}{m}',
            memoryCue: 'Lighter object carries more kinetic energy.'
          },
          {
            id: 'c2_1_b',
            name: 'Constant Kinetic Energy Scaling',
            formulaLatex: 'K = \\text{const} \\implies p \\propto \\sqrt{m}',
            memoryCue: 'Heavier object carries more momentum.'
          }
        ]
      },
      {
        id: 'c2_2',
        code: '5.2.2',
        title: 'Derivation of Work–Energy Theorem (Constant Force)',
        shortCue: 'W_net = F d = m a d = ½m(v² - u²)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'From the kinematic equation v² - u² = 2as, multiplying both sides by ½m yields ½mv² - ½mu² = m a s = F_net s = W_net. Hence, the net work done by all acting forces equals the change in kinetic energy.',
          formula: 'W_{\\text{net}} = \\Delta K = K_f - K_i = \\frac{1}{2}m v_f^2 - \\frac{1}{2}m v_i^2',
          formulaLabel: 'Work-Energy Theorem for Constant Acceleration',
          example: 'A 1000 kg car accelerates from 10 m/s to 30 m/s. W_net = ½(1000)(900 - 100) = 400,000 J = 400 kJ.',
          examTrap:
            'The work-energy theorem requires NET work from ALL forces combined (conservative, nonconservative, internal, external). Never substitute work done by only a single force into W_net = ΔK!',
          recallQuestion: 'If the net work done on a particle is negative, does its speed increase, decrease, or remain constant?',
          recallAnswer: 'Its speed decreases, because W_net < 0 implies ΔK = K_f - K_i < 0, so v_f < v_i.',
          isHighYield: true
        }
      },
      {
        id: 'c2_3',
        code: '5.2.3',
        title: 'Stopping Distance & Stopping Time Traps',
        shortCue: 'd_stop ∝ v² vs t_stop ∝ v',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a braking force F_brake is applied: W_brake = -F_brake · d_stop = -½mv² ⇒ d_stop = mv² / (2 F_brake) ∝ v². Conversely, impulse F_brake · t_stop = mv ⇒ t_stop = mv / F_brake ∝ v.',
          formula: 'd_{\\text{stop}} = \\frac{v_0^2}{2\\mu_k g} \\quad \\text{and} \\quad t_{\\text{stop}} = \\frac{v_0}{\\mu_k g}',
          formulaLabel: 'Stopping Distance and Stopping Time Under Friction',
          example: 'Doubling the initial vehicle speed from 40 km/h to 80 km/h quadruples the stopping distance (2² = 4×), but only doubles the stopping time (2×).',
          examTrap:
            'Do not confuse stopping distance with stopping time! Distance scales quadratically with speed (v²), while stopping time scales linearly with speed (v).',
          recallQuestion: 'A car moving at speed v skids to a stop in distance S. What distance does it skid if initial speed is 3v under the same braking force?',
          recallAnswer: '9S, because stopping distance is proportional to v² (3² = 9).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 03: Work Done by a Variable Force ────────────────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Work Done by a Variable Force',
    shortTitle: 'Variable Force Work',
    conceptCue: 'Riemann sum discretization W = ∫ F(x) dx, and signed area under F–x curves.',
    color: 'emerald',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'leads to',
      description: 'Calculus derivation of the work-energy theorem for position-varying forces.'
    },
    concepts: [
      {
        id: 'c3_1',
        code: '5.3.1',
        title: 'Riemann Integral Formulation of Work',
        shortCue: 'W = lim Δx→0 Σ F(x) Δx = ∫ F(x) dx',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'When force varies with position F(x), the displacement is subdivided into infinitesimal steps dx over which force is approximately constant: dW = F(x) dx. Summing over [x_i, x_f] gives the definite Riemann integral.',
          formula: 'W = \\lim_{\\Delta x \\to 0} \\sum_{j} F(x_j) \\Delta x = \\int_{x_i}^{x_f} F(x) \\, dx',
          formulaLabel: 'Definite Integral for 1D Variable Force Work',
          example: 'For force F(x) = 3x² + 2x, work from x = 0 to x = 2 m is W = [x³ + x²]₀² = 8 + 4 = 12 J.',
          examTrap:
            'Do not use average force (F_initial + F_final)/2 unless force is strictly linear with position. For nonlinear forces (e.g. F ∝ 1/x² or F ∝ x³), you MUST integrate!',
          recallQuestion: 'How is work calculated when force F(x, y, z) acts in three dimensions along a curved path?',
          recallAnswer: 'By the line integral W = ∫_C F · dr = ∫ (F_x dx + F_y dy + F_z dz).',
          isHighYield: true,
          specialType: 'variable_force_work'
        }
      },
      {
        id: 'c3_2',
        code: '5.3.2',
        title: 'Signed Area Under Force–Displacement Graph',
        shortCue: 'Area under F–x curve = Work Done',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The signed area under the F–x graph represents mechanical work: areas above the displacement axis are positive work, while areas below the axis are negative work.',
          formula: 'W = \\text{Area}_{\\text{above}} - \\text{Area}_{\\text{below}} = \\int_{x_i}^{x_f} F(x) \\, dx',
          formulaLabel: 'Geometric Graphical Area Representation',
          example: 'A triangular F–x pulse of base 4 m and peak height 10 N does work W = ½ × 4 × 10 = 20 J.',
          examTrap:
            'CRITICAL EXAM TRAP: Area under F–x curve gives WORK (J), whereas Area under F–t curve gives IMPULSE (N·s = change in momentum). Never mix up the horizontal axis!',
          recallQuestion: 'What physical quantity is given by the area under a Force vs Time (F–t) graph versus Force vs Position (F–x) graph?',
          recallAnswer: 'F–t area gives Impulse (Δp); F–x area gives Work (W = ΔK).',
          isHighYield: true
        }
      },
      {
        id: 'c3_3',
        code: '5.3.3',
        title: 'Work Done by Inverse-Square Forces',
        shortCue: 'W = -GMm(1/r_f - 1/r_i)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'For radial inverse-square forces such as Newtonian gravitation F(r) = -G M m / r²: work done moving from r_i to r_f is W = ∫_{r_i}^{r_f} (-G M m / r²) dr = G M m (1/r_f - 1/r_i).',
          formula: 'W_{\\text{grav}} = \\int_{r_i}^{r_f} -\\frac{G M m}{r^2} \\, dr = G M m \\left( \\frac{1}{r_f} - \\frac{1}{r_i} \\right)',
          formulaLabel: 'Work of Gravitational Field Moving Between Radii',
          example: 'Bringing a mass from infinity (r_i = ∞) to Earth\'s surface (r_f = R) yields positive work W = G M m / R.',
          examTrap:
            'Pay strict attention to whether the problem asks for work done BY the field (W_field = -ΔU) or work done BY an external agent (W_ext = +ΔU). They have opposite signs!',
          recallQuestion: 'What is the work done by gravity when a satellite completes one full circular orbit of radius R?',
          recallAnswer: 'Zero, because gravitational force is perpendicular to instantaneous velocity at every point (F ⟂ v).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 04: Work–Energy Theorem for a Variable Force ─────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Work–Energy Theorem for Variable Force',
    shortTitle: 'Variable Work-Energy',
    conceptCue: 'Calculus derivation via chain rule: F dx = m v dv, yielding ∫ F dx = ΔK.',
    color: 'violet',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'separates into',
      description: 'Internal conservative work expressed as negative change in potential energy.'
    },
    concepts: [
      {
        id: 'c4_1',
        code: '5.4.1',
        title: 'Calculus Proof of Work–Energy Theorem',
        shortCue: 'dW = F dx = m (dv/dt) dx = m v dv',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'By definition, a = dv/dt = (dv/dx)(dx/dt) = v (dv/dx). Substituting into Newton\'s second law gives F = m v (dv/dx) ⇒ F dx = m v dv. Integrating both sides from (x_i, v_i) to (x_f, v_f) gives W_net = ½m v_f² - ½m v_i² = ΔK.',
          formula: '\\int_{x_i}^{x_f} F \\, dx = \\int_{v_i}^{v_f} m v \\, dv = \\left[ \\frac{1}{2}mv^2 \\right]_{v_i}^{v_f} = \\Delta K',
          formulaLabel: 'General Calculus Derivation of Work-Energy Theorem',
          example: 'A particle of mass 2 kg moves along the x-axis under F = 6x. Initial speed at x = 0 is 4 m/s. Work from 0 to 2 m is ∫₀² 6x dx = 12 J. Final K = ½(2)(16) + 12 = 28 J ⇒ v = √28 ≈ 5.29 m/s.',
          examTrap:
            'This theorem is valid for BOTH conservative and non-conservative forces, and for ANY path in 3D space!',
          recallQuestion: 'Write down the differential relation connecting infinitesimal work dW to infinitesimal velocity change dv.',
          recallAnswer: 'dW = m v dv = d(½mv²).',
          isHighYield: true
        }
      },
      {
        id: 'c4_2',
        code: '5.4.2',
        title: 'Work Partitioning: Multi-Force Decomposition',
        shortCue: 'W_net = W_cons + W_noncons + W_ext = ΔK',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Net work is the algebraic sum of work done by all constituent forces: W_net = W_c + W_nc + W_ext. Defining conservative work as W_c = -ΔU rearranges the equation to W_nc + W_ext = ΔK + ΔU = ΔE_mech.',
          formula: 'W_c + W_{nc} + W_{\\text{ext}} = \\Delta K \\iff W_{nc} + W_{\\text{ext}} = \\Delta (K + U) = \\Delta E_{\\text{mech}}',
          formulaLabel: 'Decomposition of the Work-Energy Theorem',
          example: 'A crate pulled up a rough ramp: W_gravity (-mgh) + W_friction (-f_k d) + W_pull = ΔK.',
          examTrap:
            'Never count potential energy AND work done by gravity simultaneously on the same side of the equation! W_gravity is already accounted for by -ΔU_grav.',
          recallQuestion: 'If only conservative forces act on an isolated system, what does the decomposed Work-Energy Theorem reduce to?',
          recallAnswer: 'ΔK + ΔU = 0, which is the Conservation of Mechanical Energy: E_mech = K + U = constant.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 05: The Concept of Potential Energy ─────────────────────────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Potential Energy & Conservative Forces',
    shortTitle: 'Potential Energy',
    conceptCue: 'Configuration energy, closed-loop invariance ∮ F · dr = 0, and F = -dU/dx.',
    color: 'rose',
    iconName: 'Shield',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'yields',
      description: 'Total mechanical energy invariance in isolated conservative systems.'
    },
    concepts: [
      {
        id: 'c5_1',
        code: '5.5.1',
        title: 'Definition of Potential Energy as Configuration Energy',
        shortCue: 'U depends only on mutual spatial coordinates',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Potential energy U is the energy stored in a system due to the relative spatial positions or internal configurations of its interacting parts. It belongs to the interacting SYSTEM, not to an isolated single particle.',
          formula: '\\Delta U = U_f - U_i = -W_c = -\\int_{\\vec{r}_i}^{\\vec{r}_f} \\vec{F}_c \\cdot d\\vec{r}',
          formulaLabel: 'Fundamental Definition of Potential Energy Change',
          example: 'Gravitational potential energy mgh belongs to the Earth-object system, not to the object alone.',
          examTrap:
            'The absolute value of potential energy U has no unique physical meaning; only the difference ΔU is physically measurable. The reference datum U = 0 can be chosen arbitrarily.',
          recallQuestion: 'Can potential energy be defined for friction or viscous drag forces?',
          recallAnswer: 'No, because potential energy can ONLY be defined for conservative forces where work is path-independent.',
          isHighYield: true
        }
      },
      {
        id: 'c5_2',
        code: '5.5.2',
        title: 'Conservative vs Non-Conservative Forces',
        shortCue: '∮ F · dr = 0 for conservative forces',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A force is conservative if: (1) Work done around any closed loop is zero: ∮ F · dr = 0; (2) Work between two points is completely independent of the path taken. Examples: Gravity, Electrostatic force, Ideal Spring force. Non-conservative examples: Friction, Viscosity.',
          formula: '\\oint \\vec{F}_c \\cdot d\\vec{r} = 0 \\quad \\text{and} \\quad \\vec{\\nabla} \\times \\vec{F}_c = 0',
          formulaLabel: 'Mathematical Criteria for Conservative Vector Fields',
          example: 'Moving a mass from height 0 to h and back to 0: W_grav = -mgh + mgh = 0 J. Friction over same closed loop does W = -2μmgL ≠ 0.',
          examTrap:
            'Do not assume every central force is conservative without checking: a force F = f(r) r̂ is always conservative, but magnetic force F = q(v × B) is non-conservative because it depends on velocity!',
          recallQuestion: 'What is the work done by a conservative force along any closed round-trip path?',
          recallAnswer: 'Strictly zero (∮ F · dr = 0).',
          isHighYield: true
        }
      },
      {
        id: 'c5_3',
        code: '5.5.3',
        title: 'Force Gradient & Equilibrium States',
        shortCue: 'F = -dU/dx, dU/dx = 0 at equilibrium',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'In 1D, conservative force is the negative derivative of potential energy: F_x = -dU/dx. Force always points toward regions of lower potential energy. At equilibrium, F = 0 ⇒ dU/dx = 0. Stable if d²U/dx² > 0 (local minimum), Unstable if d²U/dx² < 0 (local maximum), Neutral if d²U/dx² = 0.',
          formula: 'F_x = -\\frac{dU}{dx} \\quad \\text{and in 3D: } \\vec{F} = -\\vec{\\nabla}U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right)',
          formulaLabel: '1D and 3D Force-Potential Gradient Relations',
          example: 'For U(x) = ax² - bx: F = -(2ax - b) = 0 at x = b/(2a). Since d²U/dx² = 2a > 0 (for a > 0), it is a stable equilibrium.',
          examTrap:
            'Remember the MINUS sign: F = -dU/dx! Students often forget the minus sign, predicting force pushes toward higher potential instead of lower potential.',
          recallQuestion: 'What condition on d²U/dx² distinguishes stable equilibrium from unstable equilibrium?',
          recallAnswer: 'Stable equilibrium requires d²U/dx² > 0 (potential well minimum); unstable equilibrium requires d²U/dx² < 0 (potential crest maximum).',
          isHighYield: true,
          specialType: 'potential_energy_well'
        }
      }
    ]
  },

  /* ── Module 06: Conservation of Mechanical Energy ────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Conservation of Mechanical Energy',
    shortTitle: 'Mechanical Conservation',
    conceptCue: 'E_mech = K + U = const, vertical loops, frictionless inclines, and nonconservative losses.',
    color: 'cyan',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'applied to',
      description: 'Elastic systems storing mechanical energy in Hookean springs.'
    },
    concepts: [
      {
        id: 'c6_1',
        code: '5.6.1',
        title: 'Principle of Mechanical Energy Conservation',
        shortCue: 'K_i + U_i = K_f + U_f when W_nc = 0',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'In an isolated system where only conservative forces do work, the total mechanical energy E = K + U remains constant throughout the motion: ΔE_mech = ΔK + ΔU = 0. Kinetic energy is transformed into potential energy and vice versa without any loss.',
          formula: 'E_{\\text{mech}} = K + U = \\text{constant} \\iff \\frac{1}{2}mv_i^2 + U(x_i) = \\frac{1}{2}mv_f^2 + U(x_f)',
          formulaLabel: 'Conservation of Mechanical Energy for Isolated Conservative Systems',
          example: 'A ball dropped from height h reaches ground with speed v = √(2gh), completely independent of its mass or the angle of a frictionless ramp!',
          examTrap:
            'Mass cancels out in v = √(2gh), but total energy is proportional to mass (E = mgh). A 10 kg rock and a 1 kg stone hit the ground at the same speed, but the 10 kg rock delivers 10× more impact energy!',
          recallQuestion: 'Does the speed of a particle sliding down a frictionless incline depend on the incline\'s slope angle θ?',
          recallAnswer: 'No, speed depends only on vertical descent height h: v = √(2gh). Time of descent depends on θ, but final speed does not.',
          isHighYield: true,
          specialType: 'mechanical_conservation'
        }
      },
      {
        id: 'c6_2',
        code: '5.6.2',
        title: 'Motion in a Vertical Circle',
        shortCue: 'v_bottom ≥ √(5gR) to loop the loop',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For a mass on a string in a vertical circle of radius R: critical condition at top requires tension T_top ≥ 0 ⇒ v_top ≥ √(gR). By mechanical energy conservation between bottom and top: ½m v_bottom² = ½m v_top² + mg(2R) ⇒ v_bottom ≥ √(5gR).',
          formula: 'v_{\\text{top, min}} = \\sqrt{gR}, \\quad v_{\\text{bottom, min}} = \\sqrt{5gR}, \\quad T_{\\text{bottom}} - T_{\\text{top}} = 6mg',
          formulaLabel: 'Critical Speeds and Tension Difference in Vertical Loop',
          example: 'At the minimum looping speed, the tension difference between bottom and top is ALWAYS exactly 6mg, regardless of string length or speed!',
          examTrap:
            'If the mass is attached to a light RIGID ROD instead of a flexible string, it only needs v_top = 0 to complete the circle, giving v_bottom, min = √(4gR) = 2√(gR)!',
          recallQuestion: 'What is the tension difference between the lowest and highest points of a vertical loop executing complete circular motion on a light string?',
          recallAnswer: 'T_bottom - T_top = 6mg.',
          isHighYield: true
        }
      },
      {
        id: 'c6_3',
        code: '5.6.3',
        title: 'Dissipative Systems & Work of Nonconservative Forces',
        shortCue: 'W_nc = ΔE_mech = E_f - E_i',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'When friction or fluid resistance acts, mechanical energy is NOT conserved. The work done by nonconservative forces equals the change in total mechanical energy: W_nc = ΔE_mech = (K_f + U_f) - (K_i + U_i) < 0.',
          formula: 'W_{\\text{nc}} = \\Delta E_{\\text{mech}} = (K_f + U_f) - (K_i + U_i) = -Q_{\\text{thermal}}',
          formulaLabel: 'Mechanical Energy Loss to Thermal Dissipation',
          example: 'A skier descends a 50 m hill (m = 60 kg) reaching bottom at 20 m/s. Initial E = 60 × 9.8 × 50 = 29,400 J. Final E = ½(60)(400) = 12,000 J. W_friction = 12,000 - 29,400 = -17,400 J.',
          examTrap:
            'Energy is NEVER destroyed! Total energy of the universe is conserved; mechanical energy is merely converted to thermal, acoustic, or internal chemical energy.',
          recallQuestion: 'State the generalized work-energy principle including nonconservative forces.',
          recallAnswer: 'W_nc + W_ext = ΔK + ΔU = ΔE_mech.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 07: Potential Energy of a Spring ────────────────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Potential Energy of a Spring',
    shortTitle: 'Spring Energy',
    conceptCue: 'Hooke\'s law F_s = -kx, spring work W_s = ½k(x_i² - x_f²), and elastic potential U_s = ½kx².',
    color: 'emerald',
    iconName: 'Waves',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'leads to',
      description: 'Power delivery and energy transfer rates across mechanical components.'
    },
    concepts: [
      {
        id: 'c7_1',
        code: '5.7.1',
        title: 'Hooke\'s Law Restoring Force & Spring Work',
        shortCue: 'F_s = -kx, W_s = ½k(x_i² - x_f²)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For an ideal massless spring, the restoring force is proportional and opposite to displacement from equilibrium: F_s = -kx, where k is the spring stiffness (N/m). The work done BY the spring when displaced from x_i to x_f is W_s = ∫_{x_i}^{x_f} (-kx) dx = ½k(x_i² - x_f²).',
          formula: 'F_s = -kx \\quad \\text{and} \\quad W_s = \\frac{1}{2}k(x_i^2 - x_f^2)',
          formulaLabel: 'Hooke\'s Law and Work Done by Spring Restoring Force',
          example: 'Stretching a spring from x = 0 to x = 0.1 m with k = 200 N/m: W_spring = ½(200)(0 - 0.01) = -1.0 J. External agent does +1.0 J.',
          examTrap:
            'Notice that stretching a spring by an additional Δx takes MORE work than the initial stretch: W from 0 to x is ½kx², but from x to 2x is ½k[(2x)² - x²] = 1.5 kx² (3× more work)!',
          recallQuestion: 'A spring of stiffness k is cut into two equal halves. What is the spring constant of each half?',
          recallAnswer: '2k, because spring stiffness is inversely proportional to length (k ∝ 1/L).',
          isHighYield: true,
          specialType: 'spring_potential'
        }
      },
      {
        id: 'c7_2',
        code: '5.7.2',
        title: 'Elastic Potential Energy Formula',
        shortCue: 'U_s = ½kx²',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Elastic potential energy is defined with reference U_s(0) = 0 at the relaxed natural length: U_s(x) = ½kx². Because x is squared, potential energy is strictly POSITIVE for both elongation (x > 0) and compression (x < 0).',
          formula: 'U_s = \\frac{1}{2}kx^2 = \\frac{F_s^2}{2k}',
          formulaLabel: 'Elastic Potential Energy of an Ideal Spring',
          example: 'Compressing a car bumper spring (k = 50,000 N/m) by 0.2 m stores U = ½(50,000)(0.04) = 1,000 J.',
          examTrap:
            'Do not write U = -½kx²! Restoring force has a negative sign (F = -kx), but potential energy is strictly POSITIVE (U = +½kx²).',
          recallQuestion: 'If a spring is stretched such that its restoring force doubles, by what factor does its stored potential energy increase?',
          recallAnswer: '4 times, because U = F² / (2k) ∝ F² (2² = 4).',
          isHighYield: true,
          specialType: 'interactive_spring'
        }
      },
      {
        id: 'c7_3',
        code: '5.7.3',
        title: 'Vertical Spring-Mass Equilibrium & Oscillations',
        shortCue: 'x_0 = mg/k equilibrium shift',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a mass m hangs vertically from a spring, it reaches equilibrium at extension x_0 = mg/k. If released from the relaxed position (x = 0), mechanical energy conservation gives mg x_max = ½k x_max² ⇒ x_max = 2mg/k = 2x_0! The mass oscillates symmetrically around x_0.',
          formula: 'x_0 = \\frac{mg}{k} \\quad \\text{and} \\quad x_{\\text{max}} = 2x_0 = \\frac{2mg}{k}',
          formulaLabel: 'Vertical Spring Static Equilibrium vs Dynamic Max Extension',
          example: 'A 2 kg mass attached to a spring with k = 100 N/m hanging at rest stretches it by x_0 = (2 × 9.8)/100 = 0.196 m. If released from x = 0, it drops 0.392 m.',
          examTrap:
            'Classic IISER trap: Static equilibrium stretch is mg/k, but dynamic release maximum extension is 2mg/k! Do not equate static equilibrium with maximum drop.',
          recallQuestion: 'A block of mass m is gently released from rest from the unstretched position of a vertical spring. What is its maximum elongation?',
          recallAnswer: '2mg / k.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 08: Power and Mechanical Efficiency ─────────────────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Power and Efficiency',
    shortTitle: 'Power & Efficiency',
    conceptCue: 'P = dW/dt = F · v = F v cos θ, SI unit watt, vehicle dynamics and efficiency η.',
    color: 'amber',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'culminates in',
      description: 'Impulsive force limits and kinetic energy redistribution in collisions.'
    },
    concepts: [
      {
        id: 'c8_1',
        code: '5.8.1',
        title: 'Instantaneous & Average Power Formulation',
        shortCue: 'P = dW/dt = F · v',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Power measures the time rate at which work is done or energy is transferred. Average power is P_avg = ΔW / Δt. Instantaneous power is the limit as Δt → 0: P = dW/dt = F · (dr/dt) = F · v = F v cos θ.',
          formula: 'P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v} = F v \\cos\\theta',
          formulaLabel: 'Scalar Product Definition of Instantaneous Power',
          example: 'An elevator motor pulling a 1500 kg cabin upward at constant speed 3 m/s delivers P = F v = (1500 × 9.8) × 3 = 44,100 W = 44.1 kW.',
          examTrap:
            'If force and velocity are perpendicular (θ = 90°), power is zero. A car navigating a level circular bend has zero centripetal power delivery (P_centripetal = F_c · v = 0).',
          recallQuestion: 'What is 1 horsepower in SI Watts?',
          recallAnswer: '1 hp = 746 Watts.',
          isHighYield: true
        }
      },
      {
        id: 'c8_2',
        code: '5.8.2',
        title: 'Constant Power Vehicle Acceleration',
        shortCue: 'P = F v = m v (dv/dt) ⇒ v ∝ t^(1/2), x ∝ t^(3/2)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When an engine operates at constant power P: P = m v (dv/dt) ⇒ v dv = (P/m) dt. Integrating yields ½v² = (P/m)t ⇒ v(t) = √(2Pt/m) ∝ t^(1/2). Integrating once more gives position x(t) = (2/3)√(2P/m) t^(3/2) ∝ t^(3/2).',
          formula: 'v(t) = \\sqrt{\\frac{2P}{m}} t^{1/2} \\quad \\text{and} \\quad x(t) = \\frac{2}{3}\\sqrt{\\frac{2P}{m}} t^{3/2}',
          formulaLabel: 'Kinematics Under Constant Power Delivery',
          example: 'Under constant power, as speed v increases, the available driving force F = P/v decreases! This is why vehicles cannot maintain peak acceleration at high speeds.',
          examTrap:
            'Under constant FORCE, a = const, v ∝ t, x ∝ t². Under constant POWER, a decreases (a ∝ t^(-1/2)), v ∝ t^(1/2), and x ∝ t^(3/2)! Never use v = at for constant power.',
          recallQuestion: 'How does the velocity of a particle starting from rest scale with time t under constant power delivery?',
          recallAnswer: 'v ∝ t^(1/2) (proportional to the square root of time).',
          isHighYield: true
        }
      },
      {
        id: 'c8_3',
        code: '5.8.3',
        title: 'Mechanical Efficiency of Machines',
        shortCue: 'η = P_useful / P_input × 100%',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Efficiency η is the ratio of useful work or power output to total work or power input: η = W_out / W_in = P_out / P_in. Due to friction and thermal dissipation, real mechanical systems always have η < 100%.',
          formula: '\\eta = \\frac{P_{\\text{useful}}}{P_{\\text{input}}} \\times 100\\% = \\frac{W_{\\text{useful}}}{W_{\\text{input}}} \\times 100\\%',
          formulaLabel: 'Mechanical Machine Efficiency Percentage',
          example: 'A water pump rated at 2 kW lifts 1000 kg of water to a height of 10 m in 60 s. Useful power = (1000 × 9.8 × 10) / 60 = 1633 W. Efficiency η = 1633 / 2000 = 81.7%.',
          examTrap:
            'Efficiency is dimensionless. In multi-stage machines connected in series, the overall efficiency is the PRODUCT of the individual efficiencies: η_total = η₁ × η₂.',
          recallQuestion: 'If two machines of efficiencies 80% and 50% operate in series, what is the combined overall efficiency?',
          recallAnswer: '40% (0.80 × 0.50 = 0.40).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 09: Collisions in One & Two Dimensions ───────────────────────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: 'Collisions in One & Two Dimensions',
    shortTitle: 'Collisions Dynamics',
    conceptCue: 'Impulsive contact, restitution e, perfectly elastic vs inelastic collisions, and 2D glancing impacts.',
    color: 'rose',
    iconName: 'ArrowLeftRight',
    concepts: [
      {
        id: 'c9_1',
        code: '5.9.1',
        title: 'Coefficient of Restitution (Newton\'s Restitution Law)',
        shortCue: 'e = (v₂ - v₁) / (u₁ - u₂)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The coefficient of restitution e measures the elasticity of a collision along the line of impact: e = (relative speed of separation) / (relative speed of approach). For perfectly elastic collisions e = 1; for inelastic collisions 0 < e < 1; for perfectly inelastic collisions e = 0.',
          formula: 'e = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{\\text{relative speed of separation}}{\\text{relative speed of approach}}',
          formulaLabel: 'Coefficient of Restitution Definition',
          example: 'A ball dropped from height h rebounds to height h\'. Since u = √(2gh) and v = √(2gh\'), e = v/u = √(h\'/h). After n bounces, h_n = e^(2n) h.',
          examTrap:
            'Momentum is conserved in ALL collisions (elastic or inelastic) because impact forces are internal. Kinetic energy is conserved ONLY if e = 1!',
          recallQuestion: 'A ball dropped from height H rebounds to height H/4. What is the coefficient of restitution e?',
          recallAnswer: 'e = √( (H/4) / H ) = 1/2 = 0.5.',
          isHighYield: true,
          specialType: 'collisions_restitution'
        }
      },
      {
        id: 'c9_2',
        code: '5.9.2',
        title: '1D Perfectly Elastic Collisions (e = 1)',
        shortCue: 'Velocity exchange for equal masses m₁ = m₂',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Solving simultaneous conservation of momentum (m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂) and conservation of kinetic energy yields the final velocities: v₁ = [(m₁ - m₂)u₁ + 2m₂u₂] / (m₁ + m₂) and v₂ = [2m₁u₁ + (m₂ - m₁)u₂] / (m₁ + m₂).',
          formula: 'v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u_1 + \\frac{2m_2}{m_1 + m_2}u_2, \\quad v_2 = \\frac{2m_1}{m_1 + m_2}u_1 + \\frac{m_2 - m_1}{m_1 + m_2}u_2',
          formulaLabel: 'Final Velocities in 1D Perfectly Elastic Head-on Collision',
          example: 'Equal masses (m₁ = m₂): v₁ = u₂ and v₂ = u₁. The two colliding bodies completely exchange their velocities!',
          examTrap:
            'If a light particle (m₁) hits a stationary massive target (m₂ ≫ m₁): v₁ ≈ -u₁ (rebounds at same speed) and v₂ ≈ 0. If massive particle (m₁) hits tiny stationary target (m₂ ≪ m₁): v₁ ≈ u₁ and v₂ ≈ 2u₁!',
          recallQuestion: 'Two identical billiard balls collide head-on elastically. If ball 1 moves at 5 m/s and ball 2 is at rest, what are their velocities after impact?',
          recallAnswer: 'Ball 1 comes to rest (v₁ = 0 m/s), and ball 2 shoots forward at 5 m/s (v₂ = 5 m/s).',
          isHighYield: true,
          specialType: 'interactive_collision'
        }
      },
      {
        id: 'c9_3',
        code: '5.9.3',
        title: 'Completely Inelastic Collisions & Kinetic Energy Loss',
        shortCue: 'e = 0, bodies stick together, ΔK_max',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'In a perfectly inelastic collision (e = 0), the two bodies stick together and move with a common final velocity: v_common = (m₁u₁ + m₂u₂) / (m₁ + m₂). The kinetic energy loss is maximal: ΔK_loss = ½ [m₁m₂ / (m₁ + m₂)] (u₁ - u₂)²',
          formula: 'v_{\\text{com}} = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2} \\quad \\text{and} \\quad \\Delta K_{\\text{loss}} = \\frac{1}{2}\\mu (u_1 - u_2)^2 \\quad \\left(\\mu = \\frac{m_1 m_2}{m_1 + m_2}\\right)',
          formulaLabel: 'Common Velocity and Energy Dissipation in Inelastic Impact',
          example: 'A 10 g bullet moving at 400 m/s embeds into a 3.99 kg stationary block. v_com = (0.01 × 400) / 4.0 = 1.0 m/s. 99.75% of initial kinetic energy is dissipated as heat/sound!',
          examTrap:
            'Students often think ALL kinetic energy is lost in perfectly inelastic collisions. FALSE! Momentum conservation requires the center of mass to keep moving, so K_com = ½(m₁+m₂)v_com² CANNOT be lost unless total initial momentum was zero!',
          recallQuestion: 'Can total kinetic energy become zero after a perfectly inelastic collision of two moving particles?',
          recallAnswer: 'Yes, if and only if the particles had equal and opposite linear momenta (p₁ = -p₂) before collision.',
          isHighYield: true
        }
      },
      {
        id: 'c9_4',
        code: '5.9.4',
        title: '2D Glancing Collisions & Target at Rest',
        shortCue: 'm₁ = m₂ elastic impact with stationary target ⇒ 90° angle',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'In a 2D collision, momentum is conserved independently along both x and y axes: m₁u₁ = m₁v₁ cos θ₁ + m₂v₂ cos θ₂ (x-axis) and 0 = m₁v₁ sin θ₁ - m₂v₂ sin θ₂ (y-axis). For equal masses (m₁ = m₂) in an elastic collision with a stationary target, the two bodies ALWAYS scatter at 90° to each other (θ₁ + θ₂ = 90°)!',
          formula: '\\theta_1 + \\theta_2 = 90^\\circ \\iff (m_1 = m_2, \\quad u_2 = 0, \\quad e = 1)',
          formulaLabel: 'Right-Angle Scattering Theorem for Equal Mass Elastic Impacts',
          example: 'A proton scattering elastically off a stationary proton always produces two proton tracks separated by 90° in laboratory cloud chambers.',
          examTrap:
            'The 90° scattering theorem requires THREE strict conditions: (1) equal masses m₁ = m₂, (2) target at rest u₂ = 0, (3) perfectly elastic impact e = 1. If any condition fails, the angle is not 90°!',
          recallQuestion: 'If a moving particle of mass m elastically collides with a stationary particle of equal mass m in a 2D glancing impact, what is the angle between their final velocity vectors?',
          recallAnswer: '90° (perpendicular scattering).',
          isHighYield: true
        }
      }
    ]
  }
];

/* ── Cross-Concept Links ──────────────────────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'link_1',
    sourceId: 'c1_1',
    targetId: 'c2_2',
    sourceModuleId: 'm1',
    targetModuleId: 'm2',
    label: 'accumulates to',
    relationship: 'Net Work equals change in Kinetic Energy',
    significance: 'Integrates all acting forces into a single scalar energy transfer equation W_net = ΔK.'
  },
  {
    id: 'link_2',
    sourceId: 'c2_2',
    targetId: 'c4_1',
    sourceModuleId: 'm2',
    targetModuleId: 'm4',
    label: 'generalizes to calculus',
    relationship: 'Chain rule connects F dx to m v dv',
    significance: 'Extends constant acceleration kinematics to arbitrary position-dependent vector fields.'
  },
  {
    id: 'link_3',
    sourceId: 'c3_1',
    targetId: 'c5_1',
    sourceModuleId: 'm3',
    targetModuleId: 'm5',
    label: 'defines potential',
    relationship: 'Negative work of conservative force yields ΔU',
    significance: 'Defines configuration energy as the negative path integral of conservative field forces.'
  },
  {
    id: 'link_4',
    sourceId: 'c5_3',
    targetId: 'c6_1',
    sourceModuleId: 'm5',
    targetModuleId: 'm6',
    label: 'conserves energy',
    relationship: 'Stable wells oscillate with constant E = K + U',
    significance: 'Local potential minima confine particles into bound trajectories with constant mechanical energy.'
  },
  {
    id: 'link_5',
    sourceId: 'c7_1',
    targetId: 'c5_3',
    sourceModuleId: 'm7',
    targetModuleId: 'm5',
    label: 'parabolic well',
    relationship: 'Hooke restoring force F = -kx gives U = ½kx²',
    significance: 'Taylor expansion of any smooth potential near stable equilibrium is approximately quadratic (Hookean).'
  },
  {
    id: 'link_6',
    sourceId: 'c7_2',
    targetId: 'c6_1',
    sourceModuleId: 'm7',
    targetModuleId: 'm6',
    label: 'energy exchange',
    relationship: 'Spring potential converts fully into kinetic energy',
    significance: 'Underpins simple harmonic motion where ½kx² + ½mv² = constant.'
  },
  {
    id: 'link_7',
    sourceId: 'c8_1',
    targetId: 'c1_1',
    sourceModuleId: 'm8',
    targetModuleId: 'm1',
    label: 'time derivative',
    relationship: 'Power is rate of work delivery: P = dW/dt',
    significance: 'Connects mechanical effort over time to instantaneous driving force and speed.'
  },
  {
    id: 'link_8',
    sourceId: 'c9_1',
    targetId: 'c2_1',
    sourceModuleId: 'm9',
    targetModuleId: 'm2',
    label: 'energy loss in impact',
    relationship: 'Restitution e determines fraction of kinetic energy retained',
    significance: 'Directly bridges momentum conservation with kinetic energy dissipation across collisions.'
  }
];

/* ── 5 Micro-Challenges for Quick Quiz Modal ──────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Work Done by Normal Force on an Ascending Elevator',
    topic: 'Work Definition',
    prompt:
      'A passenger of mass 70 kg stands in an elevator that accelerates upward from rest at 2 m/s² through a height of 5 m. Take g = 9.8 m/s². What is the work done by the normal force on the passenger?',
    hint: 'First find the normal force from Newton\'s second law (N - mg = ma), then compute W_N = N · d · cos 0°.',
    solution:
      'N = m(g + a) = 70 × (9.8 + 2.0) = 70 × 11.8 = 826 N. Since displacement is upward and N is upward, θ = 0°. W_N = 826 N × 5 m × cos 0° = +4130 J. (Note: Gravity does -3430 J, so W_net = +700 J = ΔK = ½ × 70 × 20).',
    conceptRef: 'Concept 5.1.3'
  },
  {
    id: 2,
    title: 'Momentum vs Kinetic Energy Percentage Increase',
    topic: 'Kinetic Energy & Momentum',
    prompt:
      'If the linear momentum of a body is increased by 20%, by what percentage does its kinetic energy increase?',
    hint: 'Use K = p² / (2m). New momentum p\' = 1.20 p.',
    solution:
      'K\' = (p\')² / (2m) = (1.20 p)² / (2m) = 1.44 [p² / (2m)] = 1.44 K. The percentage increase is ((K\' - K) / K) × 100% = (1.44 - 1.00) × 100% = +44%.',
    conceptRef: 'Concept 5.2.1'
  },
  {
    id: 3,
    title: 'Work Done by Position-Dependent Variable Force',
    topic: 'Variable Force Work',
    prompt:
      'A particle of mass 2 kg moves along the x-axis under the force F(x) = (4 - 2x) N. What is the work done by this force as the particle moves from x = 0 to x = 3 m, and at what position does the particle have maximum kinetic energy?',
    hint: 'Integrate F(x) dx from 0 to 3 m. Maximum kinetic energy occurs where net force F(x) = 0.',
    solution:
      'W = ∫₀³ (4 - 2x) dx = [4x - x²]₀³ = (12 - 9) - 0 = +3 J. Maximum kinetic energy occurs where dK/dx = F(x) = 0 ⇒ 4 - 2x = 0 ⇒ x = 2 m. (From 0 to 2 m force speeds it up; after 2 m force opposes motion).',
    conceptRef: 'Concept 5.3.1'
  },
  {
    id: 4,
    title: 'Dynamic Vertical Spring Drop vs Static Stretch',
    topic: 'Spring Potential Energy',
    prompt:
      'A block of mass 1 kg is attached to a vertical spring of stiffness k = 100 N/m and released from rest when the spring is completely relaxed (x = 0). What is the maximum speed attained by the block during its descent? (g = 10 m/s²)',
    hint: 'Maximum speed occurs at the equilibrium position x_0 = mg/k, NOT at the bottom turning point!',
    solution:
      'At equilibrium: x_0 = mg / k = (1 × 10) / 100 = 0.1 m. By energy conservation from release (x = 0, v = 0) to equilibrium (x = x_0): mg x_0 = ½ k x_0² + ½ m v_max² ⇒ (1)(10)(0.1) = ½(100)(0.01) + ½(1) v_max² ⇒ 1.0 = 0.5 + 0.5 v_max² ⇒ 0.5 v_max² = 0.5 ⇒ v_max = 1.0 m/s.',
    conceptRef: 'Concept 5.7.3'
  },
  {
    id: 5,
    title: 'Elastic Collision 90° Scattering Angle Proof',
    topic: 'Collisions Dynamics',
    prompt:
      'A billiard ball moving with speed u collides elastically with an identical stationary billiard ball in a glancing 2D impact. If neither ball rotates, prove what the angle between their velocity vectors is after the collision.',
    hint: 'Vector momentum conservation gives u = v₁ + v₂. Kinetic energy conservation gives u² = v₁² + v₂². Take the dot product of u with itself.',
    solution:
      'Conservation of momentum: u⃗ = v⃗₁ + v⃗₂. Squaring both sides: u² = |v⃗₁ + v⃗₂|² = v₁² + v₂² + 2 v⃗₁ · v⃗₂. Conservation of kinetic energy (since masses are equal and e = 1): ½ m u² = ½ m v₁² + ½ m v₂² ⇒ u² = v₁² + v₂². Equating the two expressions for u²: v₁² + v₂² = v₁² + v₂² + 2 v⃗₁ · v⃗₂ ⇒ 2 v⃗₁ · v⃗₂ = 0 ⇒ v⃗₁ · v⃗₂ = 0. Therefore, the angle between the two final velocities is strictly 90°!',
    conceptRef: 'Concept 5.9.4'
  }
];

/* ── 18 High-Yield Formula Snapshot for Formula Modal ─────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Work Scalar Product',
    formulaLatex: 'W = \\vec{F} \\cdot \\vec{d} = F d \\cos\\theta',
    condition: 'Constant force vector F over displacement d',
    notes: 'Positive for θ < 90°, zero for θ = 90°, negative for θ > 90°.',
    category: 'Work & Dot Product'
  },
  {
    name: 'Cartesian Component Work',
    formulaLatex: 'W = F_x \\Delta x + F_y \\Delta y + F_z \\Delta z',
    condition: '3D constant force and displacement vectors',
    notes: 'Scalar sum of individual coordinate work contributions.',
    category: 'Work & Dot Product'
  },
  {
    name: 'Kinetic Energy',
    formulaLatex: 'K = \\frac{1}{2}mv^2 = \\frac{p^2}{2m}',
    condition: 'Classical non-relativistic speeds (v ≪ c)',
    notes: 'Strictly non-negative scalar; p = √(2mK).',
    category: 'Work-Energy Theorem'
  },
  {
    name: 'Work–Energy Theorem (Net)',
    formulaLatex: 'W_{\\text{net}} = \\Delta K = K_f - K_i = \\frac{1}{2}m(v_f^2 - v_i^2)',
    condition: 'Valid in all inertial frames for all forces',
    notes: 'Includes work done by internal, external, conservative, and dissipative forces.',
    category: 'Work-Energy Theorem'
  },
  {
    name: 'Variable Force 1D Work Integral',
    formulaLatex: 'W = \\int_{x_i}^{x_f} F(x) \\, dx',
    condition: 'Position-dependent force along straight line',
    notes: 'Equals signed geometric area under F–x curve.',
    category: 'Work & Dot Product'
  },
  {
    name: '3D Path Line Integral of Work',
    formulaLatex: 'W = \\int_{C} \\vec{F} \\cdot d\\vec{r} = \\int (F_x dx + F_y dy + F_z dz)',
    condition: 'Arbitrary 3D curved trajectory C',
    notes: 'Independent of path if and only if force is conservative.',
    category: 'Work & Dot Product'
  },
  {
    name: 'Potential Energy Definition',
    formulaLatex: '\\Delta U = U_f - U_i = -W_c = -\\int_{\\vec{r}_i}^{\\vec{r}_f} \\vec{F}_c \\cdot d\\vec{r}',
    condition: 'Conservative forces only',
    notes: 'Minus sign ensures force points toward decreasing potential energy.',
    category: 'Potential Energy & Springs'
  },
  {
    name: '1D Force from Potential Gradient',
    formulaLatex: 'F_x = -\\frac{dU}{dx}',
    condition: '1D conservative potential function U(x)',
    notes: 'Stable equilibrium at local minimum (d²U/dx² > 0); unstable at maximum.',
    category: 'Potential Energy & Springs'
  },
  {
    name: 'Hooke\'s Law Restoring Force',
    formulaLatex: 'F_s = -kx',
    condition: 'Ideal massless spring within elastic limit',
    notes: 'k is spring constant (N/m); x is elongation or compression.',
    category: 'Potential Energy & Springs'
  },
  {
    name: 'Work Done by Spring',
    formulaLatex: 'W_s = \\frac{1}{2}k(x_i^2 - x_f^2)',
    condition: 'Moving between spring positions x_i and x_f',
    notes: 'Negative when moving away from equilibrium; positive when returning.',
    category: 'Potential Energy & Springs'
  },
  {
    name: 'Elastic Potential Energy of Spring',
    formulaLatex: 'U_s = \\frac{1}{2}kx^2',
    condition: 'Reference U(0) = 0 at natural relaxed length',
    notes: 'Strictly positive for both compression (x < 0) and stretch (x > 0).',
    category: 'Potential Energy & Springs'
  },
  {
    name: 'Mechanical Energy Conservation',
    formulaLatex: 'E_{\\text{mech}} = K + U = \\text{const} \\iff \\Delta K + \\Delta U = 0',
    condition: 'Isolated system with only conservative forces doing work',
    notes: 'Kinetic and potential energy trade off with zero net loss.',
    category: 'Conservation of Energy'
  },
  {
    name: 'Nonconservative Work Energy Loss',
    formulaLatex: 'W_{\\text{nc}} = \\Delta E_{\\text{mech}} = (K_f + U_f) - (K_i + U_i)',
    condition: 'Systems with friction, drag, or internal dissipation',
    notes: 'W_nc < 0 represents mechanical energy converted into heat.',
    category: 'Conservation of Energy'
  },
  {
    name: 'Vertical Loop Minimum Looping Speeds',
    formulaLatex: 'v_{\\text{top}} = \\sqrt{gR}, \\quad v_{\\text{bottom}} = \\sqrt{5gR}, \\quad T_{\\text{bot}} - T_{\\text{top}} = 6mg',
    condition: 'Mass m on light inextensible string of radius R',
    notes: 'For rigid rod, v_top, min = 0 and v_bottom, min = √(4gR) = 2√(gR).',
    category: 'Conservation of Energy'
  },
  {
    name: 'Instantaneous Power',
    formulaLatex: 'P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v} = F v \\cos\\theta',
    condition: 'Instantaneous velocity v and driving force F',
    notes: 'SI unit Watt (1 W = 1 J/s); 1 hp = 746 W.',
    category: 'Power & Collisions'
  },
  {
    name: 'Constant Power Acceleration',
    formulaLatex: 'v(t) = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}, \\quad x(t) = \\frac{2}{3}\\sqrt{\\frac{2P}{m}}t^{3/2} \\propto t^{3/2}',
    condition: 'Body accelerated from rest under constant net power P',
    notes: 'Driving force decreases as speed increases: F = P/v.',
    category: 'Power & Collisions'
  },
  {
    name: 'Coefficient of Restitution',
    formulaLatex: 'e = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{\\text{separation speed}}{\\text{approach speed}}',
    condition: 'Along common normal line of impact',
    notes: 'e = 1 (elastic), 0 < e < 1 (inelastic), e = 0 (perfectly inelastic).',
    category: 'Power & Collisions'
  },
  {
    name: '1D Elastic Collision Velocities',
    formulaLatex: 'v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u_1 + \\frac{2m_2}{m_1 + m_2}u_2, \\quad v_2 = \\frac{2m_1}{m_1 + m_2}u_1 + \\frac{m_2 - m_1}{m_1 + m_2}u_2',
    condition: 'Head-on perfectly elastic collision (e = 1)',
    notes: 'If m₁ = m₂, velocities are completely exchanged: v₁ = u₂, v₂ = u₁.',
    category: 'Power & Collisions'
  }
];
