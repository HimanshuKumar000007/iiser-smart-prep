/**
 * IISER SmartPrep — Chapter 06 System of Particles and Rotational Motion
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 11 Core Syllabus Modules covering:
 * 1. Centre of mass (two-particle, continuous, symmetry, cavity)
 * 2. Motion of centre of mass (v_cm, a_cm, F_ext = M a_cm, internal force cancellation)
 * 3. Linear momentum of a system of particles (P = M v_cm, conservation, man on boat)
 * 4. Vector product of two vectors (cross product, right-hand rule, anti-commutativity)
 * 5. Angular velocity and its relation with linear velocity (v = ω × r, a_t, a_c)
 * 6. Torque and angular momentum (τ = r × F, L = r × p, τ_net = dL/dt, origin dependence)
 * 7. Equilibrium of a rigid body (ΣF = 0, Στ = 0, couples, CG vs COM, ladders)
 * 8. Moment of inertia (theorems, radius of gyration, standard geometrical bodies)
 * 9. Kinematics of rotational motion about a fixed axis (constant α equations, rotational graphs)
 * 10. Dynamics of rotational motion about a fixed axis (τ = Iα, K_rot = ½Iω², rolling on incline)
 * 11. Angular momentum in case of rotations about a fixed axis (L = Iω, conservation, clutch)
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
  category: 'Centre of Mass' | 'Vector Products & Kinematics' | 'Torque & Equilibrium' | 'Moment of Inertia' | 'Rotational Dynamics & Angular Momentum';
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
    | 'centre_of_mass'
    | 'motion_of_com_explosion'
    | 'vector_product_right_hand'
    | 'torque_lever_arm'
    | 'rigid_body_equilibrium'
    | 'moment_of_inertia_theorems'
    | 'angular_momentum_conservation'
    | 'interactive_torque'
    | 'interactive_angular_momentum';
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
  streamId: 'stream_a' | 'stream_b' | 'stream_c';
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
  id: 'stream_a' | 'stream_b' | 'stream_c';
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

/* ── Three Learning Streams ───────────────────────────────────────────────── */

export const STREAM_A: StreamData = {
  id: 'stream_a',
  title: 'Centre of Mass, System Momentum & Vector Products',
  subtitle: 'From Mass Distribution to Vector Algebra Foundations',
  description:
    'Establishes the definition of centre of mass, internal force cancellation, system momentum conservation, and the formal mathematical vector cross product.',
  accentColor: '#38BDF8',
  pedagogicalRole: 'Translational System Foundations',
  moduleIds: ['m1', 'm2', 'm3', 'm4']
};

export const STREAM_B: StreamData = {
  id: 'stream_b',
  title: 'Angular Kinematics, Torque & Rigid-Body Equilibrium',
  subtitle: 'Rotational Vectors, Turning Effectiveness & Static Balance',
  description:
    'Examines angular kinematics, vector relation v = ω × r, torque vector formulation τ = r × F, and simultaneous translational and rotational equilibrium conditions.',
  accentColor: '#F59E0B',
  pedagogicalRole: 'Rotational Kinematics & Statics',
  moduleIds: ['m5', 'm6', 'm7']
};

export const STREAM_C: StreamData = {
  id: 'stream_c',
  title: 'Moment of Inertia, Rotational Dynamics & Angular Momentum',
  subtitle: 'Rotational Inertia, Torque Law & Conservation Principles',
  description:
    'Covers moment of inertia theorems, radius of gyration, rotational Newton\'s second law τ = Iα, rotational work-energy, and conservation of angular momentum.',
  accentColor: '#A78BFA',
  pedagogicalRole: 'Rotational Dynamics & Conservation',
  moduleIds: ['m8', 'm9', 'm10', 'm11']
};

/* ── 11 Core Syllabus Modules ─────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  /* ── Module 01: Centre of Mass ──────────────────────────────────────────── */
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Centre of Mass',
    shortTitle: 'Centre of Mass',
    conceptCue: 'Mass-weighted average position, two-particle system, continuous mass distributions, and cavities.',
    color: 'cyan',
    iconName: 'Target',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'differentiates to',
      description: 'Differentiating COM coordinates gives COM velocity and acceleration.'
    },
    concepts: [
      {
        id: 'c1_1',
        code: '6.1.1',
        title: 'Definition of Centre of Mass & Discrete Formula',
        shortCue: 'r_cm = (Σ m_i r_i) / M',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'The centre of mass (COM) of a system of particles is the unique point where the entire mass of the system can be considered concentrated for analyzing translational motion. For discrete particles: r_cm = (Σ m_i r_i) / M.',
          formula: '\\vec{r}_{\\text{cm}} = \\frac{\\sum_{i=1}^n m_i \\vec{r}_i}{\\sum_{i=1}^n m_i} = \\frac{1}{M}\\sum_{i=1}^n m_i \\vec{r}_i',
          formulaLabel: 'Discrete Centre of Mass Vector Definition',
          example: 'For two particles m₁ and m₂ separated by distance L, with m₁ at x = 0: x_cm = m₂ L / (m₁ + m₂). Notice m₁ r₁ = m₂ r₂ (lever rule).',
          examTrap:
            'The centre of mass does NOT have to lie inside the material of the body! For a hollow ring, hollow cylinder, or L-shaped bracket, the COM lies in the empty hollow space.',
          recallQuestion: 'Where does the centre of mass of a uniform circular ring lie?',
          recallAnswer: 'At its geometric center, where there is no actual material.',
          isHighYield: true,
          specialType: 'centre_of_mass'
        },
        children: [
          {
            id: 'c1_1_a',
            name: 'Lever Principle of COM',
            formulaLatex: 'm_1 r_1 = m_2 r_2 \\iff \\frac{r_1}{r_2} = \\frac{m_2}{m_1}',
            memoryCue: 'COM is closer to the heavier mass; distance is inversely proportional to mass.'
          },
          {
            id: 'c1_1_b',
            name: 'Cartesian Separation',
            formulaLatex: 'x_{\\text{cm}} = \\frac{\\sum m_i x_i}{M}, \\quad y_{\\text{cm}} = \\frac{\\sum m_i y_i}{M}, \\quad z_{\\text{cm}} = \\frac{\\sum m_i z_i}{M}',
            memoryCue: 'Coordinate axes are mathematically independent.'
          }
        ]
      },
      {
        id: 'c1_2',
        code: '6.1.2',
        title: 'Continuous Mass Distribution & Symmetry',
        shortCue: 'r_cm = (1/M) ∫ r dm',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For continuous rigid bodies, the summation is replaced by integration over mass elements: r_cm = (1/M) ∫ r dm. If a body possesses a plane of geometric symmetry and uniform mass density, its COM must lie on that plane.',
          formula: '\\vec{r}_{\\text{cm}} = \\frac{1}{M} \\int \\vec{r} \\, dm = \\frac{\\int \\vec{r} \\rho(\\vec{r}) \\, dV}{\\int \\rho(\\vec{r}) \\, dV}',
          formulaLabel: 'Continuous Mass Distribution Integral Formulation',
          example: 'Uniform thin rod of length L: x_cm = L/2. Semicircular thin wire: y_cm = 2R/π. Semicircular lamina disc: y_cm = 4R/(3π). Solid hemisphere: y_cm = 3R/8. Hollow hemisphere: y_cm = R/2.',
          examTrap:
            'Memorize the difference: Semicircular wire is 2R/π ≈ 0.637R; semicircular flat disc is 4R/(3π) ≈ 0.424R; solid hemisphere is 3R/8 = 0.375R. Do not mix them up!',
          recallQuestion: 'What is the centre of mass height for a uniform solid right circular cone of height h?',
          recallAnswer: 'h/4 from the flat base (or 3h/4 from the apex).',
          isHighYield: true
        }
      },
      {
        id: 'c1_3',
        code: '6.1.3',
        title: 'Cavity & Negative Mass Technique',
        shortCue: 'x_cm = (M₁ x₁ - M₂ x₂) / (M₁ - M₂)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When a symmetrical portion is cut out or removed from a uniform body, the remaining COM is solved treating the cavity as negative mass: r_cm = (M_total r_total - M_removed r_removed) / (M_total - M_removed).',
          formula: 'x_{\\text{cm}} = \\frac{A_1 x_1 - A_2 x_2}{A_1 - A_2} = \\frac{M_1 x_1 - M_2 x_2}{M_1 - M_2}',
          formulaLabel: 'Negative Mass Superposition Principle for Cavities',
          example: 'From a uniform disc of radius R, a circular hole of radius R/2 is cut touching the circumference. The COM shifts in the opposite direction by x = -R/6.',
          examTrap:
            'For 2D plates, mass is proportional to AREA (πR²), whereas for 3D spheres/cylinders, mass is proportional to VOLUME (4/3 πR³). Never use area ratios for spherical cavities!',
          recallQuestion: 'In what direction does the centre of mass shift when a cavity is excavated from an object?',
          recallAnswer: 'Directly away from the center of the cavity, along the symmetry axis.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 02: Motion of Centre of Mass ────────────────────────────────── */
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Motion of Centre of Mass',
    shortTitle: 'Motion of COM',
    conceptCue: 'v_cm, a_cm, Newton’s second law for systems F_ext = M a_cm, and internal force cancellation.',
    color: 'amber',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'leads to',
      description: 'Conservation of total linear momentum when external forces vanish.'
    },
    concepts: [
      {
        id: 'c2_1',
        code: '6.2.1',
        title: 'Velocity and Acceleration of Centre of Mass',
        shortCue: 'v_cm = (Σ m_i v_i)/M, a_cm = (Σ m_i a_i)/M',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Differentiating r_cm with respect to time yields velocity v_cm = (Σ m_i v_i)/M. Differentiating once more yields acceleration a_cm = (Σ m_i a_i)/M.',
          formula: '\\vec{v}_{\\text{cm}} = \\frac{1}{M}\\sum m_i \\vec{v}_i, \\quad \\vec{a}_{\\text{cm}} = \\frac{1}{M}\\sum m_i \\vec{a}_i',
          formulaLabel: 'Kinematic Derivatives of the Centre of Mass',
          example: 'Two blocks of masses 2 kg and 3 kg move toward each other at 4 m/s and 2 m/s. Taking the 2 kg block’s direction as positive: v_cm = [2(4) + 3(-2)] / 5 = +0.4 m/s.',
          examTrap:
            'Always assign positive/negative signs to velocities according to a chosen reference axis. Velocities are VECTORS!',
          recallQuestion: 'If a system has zero centre of mass velocity, does every particle in the system have to be at rest?',
          recallAnswer: 'No! Particles can move with equal and opposite momenta (e.g. diatomic molecules vibrating or gas particles in a container).',
          isHighYield: true
        }
      },
      {
        id: 'c2_2',
        code: '6.2.2',
        title: 'Newton\'s Second Law for a System of Particles',
        shortCue: 'F_ext = M a_cm (Σ F_int = 0)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Summing Newton\'s second law over all particles: Σ F_i = Σ F_i,ext + Σ F_i,int = M a_cm. By Newton\'s third law, internal forces occur in equal and opposite collinear pairs (f_ij = -f_ji), so their vector sum vanishes identically: Σ F_int = 0. Therefore, only external forces can accelerate the centre of mass: F_ext = M a_cm.',
          formula: '\\vec{F}_{\\text{ext}} = \\sum \\vec{F}_{i,\\text{ext}} = M \\vec{a}_{\\text{cm}} = \\frac{d\\vec{P}}{dt}',
          formulaLabel: 'Newton\'s Second Law for an Extended System',
          example: 'When a projectile explodes in flight, the internal explosive forces cannot accelerate the COM. If gravity is the only external force, a_cm = g downward at all times.',
          examTrap:
            'Internal forces CAN change the shape, kinetic energy, and velocities of individual parts, but CANNOT accelerate the centre of mass of the system!',
          recallQuestion: 'Can internal forces do non-zero work on a system?',
          recallAnswer: 'Yes! For example, chemical explosion energy or muscular contractions do internal work, changing the kinetic energy without changing a_cm.',
          isHighYield: true,
          specialType: 'motion_of_com_explosion'
        }
      }
    ]
  },

  /* ── Module 03: Linear Momentum of a System of Particles ────────────────── */
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Linear Momentum of a System of Particles',
    shortTitle: 'System Momentum',
    conceptCue: 'P = M v_cm, rate of change dP/dt = F_ext, and internal relative shifts (man on boat).',
    color: 'emerald',
    iconName: 'ArrowRight',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'requires',
      description: 'Vector cross products to formulate rotational angular quantities.'
    },
    concepts: [
      {
        id: 'c3_1',
        code: '6.3.1',
        title: 'Conservation of Linear Momentum',
        shortCue: 'If F_ext = 0 ⇒ P = const, v_cm = const',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'The total linear momentum P of a system of particles equals the total mass multiplied by the velocity of the centre of mass: P = M v_cm. When net external force is zero (F_ext = 0), dP/dt = 0, so total momentum is conserved and v_cm remains strictly constant.',
          formula: '\\vec{P} = \\sum m_i \\vec{v}_i = M \\vec{v}_{\\text{cm}} \\quad \\text{and} \\quad \\vec{F}_{\\text{ext}} = 0 \\implies \\vec{P} = \\text{constant}',
          formulaLabel: 'System Linear Momentum Conservation Principle',
          example: 'A radioactive nucleus at rest (P = 0) decays into two fragments. Since F_ext = 0, m₁v₁ + m₂v₂ = 0 ⇒ fragments fly apart in exactly opposite directions with m₁v₁ = m₂v₂.',
          examTrap:
            'Momentum conservation applies component-wise: even if F_y ≠ 0 (e.g. gravity), if F_x,ext = 0, horizontal momentum P_x is strictly conserved!',
          recallQuestion: 'Under what exact condition is total system linear momentum conserved along a particular Cartesian axis?',
          recallAnswer: 'When the net external force component along that specific axis is zero (F_ext,x = 0).',
          isHighYield: true
        }
      },
      {
        id: 'c3_2',
        code: '6.3.2',
        title: 'Internal Shifts & Man on a Boat Dynamics',
        shortCue: 'Δx_cm = 0 ⇒ m₁ Δx₁ + m₂ Δx₂ = 0',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'When an isolated system starts from rest with F_ext = 0, the COM position cannot shift: Δx_cm = 0 ⇒ m₁ Δx₁ + m₂ Δx₂ = 0. For a man of mass m walking distance L on a boat of mass M floating on frictionless water, the boat shifts backward by Δx_boat = -m L / (M + m).',
          formula: '\\Delta x_{\\text{boat}} = -\\frac{m}{M + m} \\Delta x_{\\text{rel}} \\quad \\iff \\quad \\Delta x_{\\text{cm}} = 0',
          formulaLabel: 'Relative Shift Formula for Frictionless Isolated Systems',
          example: 'A 60 kg man walks 4 m on a 140 kg boat. The boat shifts backward by (60 × 4) / (140 + 60) = 240 / 200 = 1.2 m relative to the shore.',
          examTrap:
            'The man moves (4 - 1.2) = 2.8 m relative to the water/shore, not 4 m! Always distinguish relative displacement from displacement relative to the ground.',
          recallQuestion: 'A person standing on one end of a stationary plank on frictionless ice walks to the other end. Does the centre of mass of the person-plus-plank system move?',
          recallAnswer: 'No, the COM of the system remains completely stationary relative to the ice.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 04: Vector Product of Two Vectors ───────────────────────────── */
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Vector Product of Two Vectors',
    shortTitle: 'Vector Product',
    conceptCue: 'Cross product A × B = AB sin θ n̂, right-hand thumb rule, anti-commutativity, and determinant method.',
    color: 'violet',
    iconName: 'Compass',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'defines',
      description: 'Linear-angular connection v = ω × r and torque τ = r × F.'
    },
    concepts: [
      {
        id: 'c4_1',
        code: '6.4.1',
        title: 'Definition, Magnitude & Right-Hand Rule',
        shortCue: 'A × B = AB sin θ n̂ (perpendicular to both)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The vector (cross) product of two vectors A and B is a vector C perpendicular to the plane containing A and B, with magnitude |C| = AB sin θ (where 0 ≤ θ ≤ π). Direction is given by the right-hand thumb rule.',
          formula: '\\vec{A} \\times \\vec{B} = (A B \\sin\\theta) \\hat{n} \\quad \\text{where } \\hat{n} \\perp \\vec{A} \\text{ and } \\hat{n} \\perp \\vec{B}',
          formulaLabel: 'Mathematical Definition of Vector Cross Product',
          example: 'If A and B are collinear (θ = 0° or 180°), sin θ = 0 ⇒ A × B = 0. Therefore, A × A = 0 for any vector.',
          examTrap:
            'The cross product is ANTI-COMMUTATIVE: A × B = -(B × A). Changing the order flips the vector direction by 180°!',
          recallQuestion: 'What does the magnitude |A × B| represent geometrically?',
          recallAnswer: 'The geometric area of the parallelogram formed by vectors A and B.',
          isHighYield: true,
          specialType: 'vector_product_right_hand'
        },
        children: [
          {
            id: 'c4_1_a',
            name: 'Anti-Commutative Property',
            formulaLatex: '\\vec{A} \\times \\vec{B} = -(\\vec{B} \\times \\vec{A})',
            memoryCue: 'Order matters! Reversing vectors reverses direction.'
          },
          {
            id: 'c4_1_b',
            name: 'Distributive Over Addition',
            formulaLatex: '\\vec{A} \\times (\\vec{B} + \\vec{C}) = \\vec{A} \\times \\vec{B} + \\vec{A} \\times \\vec{C}',
            memoryCue: 'Standard linear distributivity holds.'
          }
        ]
      },
      {
        id: 'c4_2',
        code: '6.4.2',
        title: 'Cartesian Unit Vectors & 3×3 Determinant Evaluation',
        shortCue: 'i × j = k, j × k = i, k × i = j',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Unit vectors obey cyclic right-hand rules: î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ, and î × î = ĵ × ĵ = k̂ × k̂ = 0. In Cartesian components, A × B is computed via the 3×3 matrix determinant.',
          formula: '\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix} = \\hat{i}(A_y B_z - A_z B_y) - \\hat{j}(A_x B_z - A_z B_x) + \\hat{k}(A_x B_y - A_y B_x)',
          formulaLabel: 'Determinant Formula for 3D Vector Cross Product',
          example: 'For A = 2î + 3ĵ and B = î - 2k̂: A × B = î(3(-2) - 0) - ĵ(2(-2) - 0) + k̂(0 - 3) = -6î + 4ĵ - 3k̂.',
          examTrap:
            'Remember the negative sign in front of the ĵ component in standard determinant expansion: -ĵ(A_x B_z - A_z B_x)!',
          recallQuestion: 'Evaluate the unit vector cross product k̂ × ĵ.',
          recallAnswer: '-î (counter-cyclic gives negative unit vector).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 05: Angular Velocity and Relation with Linear Velocity ──────── */
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_b',
    title: 'Angular Velocity & Linear Velocity',
    shortTitle: 'Angular & Linear Vel',
    conceptCue: 'v = ω × r, tangential acceleration a_t = α r, centripetal acceleration a_c = ω² r.',
    color: 'rose',
    iconName: 'RotateCw',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'couples to',
      description: 'Torque and angular momentum vector cross products.'
    },
    concepts: [
      {
        id: 'c5_1',
        code: '6.5.1',
        title: 'Angular Velocity Vector & Cross Product Relation',
        shortCue: 'v = ω × r, v = ω r_perp',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Angular velocity ω is an axial vector pointing along the axis of rotation by the right-hand thumb rule. Every particle in a rigid body rotating about a fixed axis shares the exact same angular velocity ω, but their linear speeds depend on perpendicular distance to the axis: v = ω × r, giving scalar speed v = ω r_perp.',
          formula: '\\vec{v} = \\vec{\\omega} \\times \\vec{r} \\quad \\text{and} \\quad v = \\omega r_{\\perp} = \\omega r \\sin\\phi',
          formulaLabel: 'Vector Relation Connecting Linear and Angular Velocity',
          example: 'Points on Earth\'s equator travel at v = ω R ≈ 465 m/s, whereas points at the North/South poles have r_perp = 0 ⇒ v = 0 m/s.',
          examTrap:
            'Do not write v = r × ω! Cross products are anti-commutative; v = ω × r points in the correct direction of motion, while r × ω points backwards!',
          recallQuestion: 'Do all particles in a rotating rigid body have the same linear velocity?',
          recallAnswer: 'No, linear velocity v = ω r_perp increases with distance from the axis, though angular velocity ω is identical.',
          isHighYield: true
        }
      },
      {
        id: 'c5_2',
        code: '6.5.2',
        title: 'Tangential vs Centripetal Radial Acceleration',
        shortCue: 'a_t = α r_perp, a_c = ω² r_perp = v²/r',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Differentiating v = ω × r gives total linear acceleration: a = (dω/dt) × r + ω × (dr/dt) = α × r + ω × v. The tangential acceleration a_t = α × r changes speed, while centripetal radial acceleration a_c = ω × v = -ω² r_perp changes direction.',
          formula: '\\vec{a} = \\vec{a}_t + \\vec{a}_c = (\\vec{\\alpha} \\times \\vec{r}) + \\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r}), \\quad a = \\sqrt{a_t^2 + a_c^2} = \\sqrt{(\\alpha r)^2 + (\\omega^2 r)^2}',
          formulaLabel: 'Total Particle Acceleration in Non-Uniform Circular Motion',
          example: 'A wheel accelerating from rest at α = 2 rad/s² reaches ω = 4 rad/s at t = 2 s. For a point at r = 0.5 m: a_t = 2(0.5) = 1 m/s², a_c = (16)(0.5) = 8 m/s². Total a = √(1 + 64) ≈ 8.06 m/s².',
          examTrap:
            'For uniform rotation (ω = const, α = 0), tangential acceleration is zero, but centripetal acceleration is NON-ZERO (a_c = ω² r).',
          recallQuestion: 'What is the angle between tangential acceleration a_t and centripetal acceleration a_c?',
          recallAnswer: 'Exactly 90° (they are mutually orthogonal).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 06: Torque and Angular Momentum ─────────────────────────────── */
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Torque and Angular Momentum',
    shortTitle: 'Torque & Ang Momentum',
    conceptCue: 'τ = r × F, L = r × p, fundamental law τ_net = dL/dt, and origin dependence.',
    color: 'cyan',
    iconName: 'Zap',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'balances in',
      description: 'Zero net torque ensures rotational equilibrium of rigid bodies.'
    },
    concepts: [
      {
        id: 'c6_1',
        code: '6.6.1',
        title: 'Torque & Perpendicular Lever Arm',
        shortCue: 'τ = r × F = r F sin θ = F r_perp',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Torque (moment of a force) measures the turning or twisting effectiveness of a force about a chosen reference point: τ = r × F. Magnitude is τ = r F sin θ = F r_perp, where r_perp is the perpendicular distance from the pivot to the force\'s line of action.',
          formula: '\\vec{\\tau} = \\vec{r} \\times \\vec{F} = (r F \\sin\\theta) \\hat{n} = F r_{\\perp}',
          formulaLabel: 'Vector Formulation of Torque (Moment of a Force)',
          example: 'Applying 50 N perpendicularly (θ = 90°) at the end of a 0.8 m wrench produces torque τ = 0.8 × 50 = 40 N·m.',
          examTrap:
            'Torque has the same dimensional formula as work [M L² T⁻²], but torque is a VECTOR with SI unit Newton-meter (N·m), whereas work is a SCALAR with unit Joule (J). Never express torque in Joules!',
          recallQuestion: 'What is the torque about the origin of a force whose line of action passes through the origin?',
          recallAnswer: 'Zero, because lever arm r_perp = 0.',
          isHighYield: true,
          specialType: 'torque_lever_arm'
        }
      },
      {
        id: 'c6_2',
        code: '6.6.2',
        title: 'Angular Momentum of a Particle & Origin Dependence',
        shortCue: 'L = r × p = r m v sin θ = m v r_perp',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Angular momentum of a particle about reference origin O is the moment of its linear momentum: L = r × p = m(r × v). Magnitude is L = m v r_perp. Notice that L explicitly depends on the choice of origin O!',
          formula: '\\vec{L} = \\vec{r} \\times \\vec{p} = m (\\vec{r} \\times \\vec{v}) = (m v r_{\\perp}) \\hat{n}',
          formulaLabel: 'Angular Momentum of a Particle',
          example: 'A particle of mass m moving in a straight line at constant speed v at perpendicular distance d from the origin has constant angular momentum L = mvd at all times!',
          examTrap:
            'A particle moving in a straight line CAN have non-zero angular momentum! L is zero only if the straight path passes directly through the reference origin (d = 0).',
          recallQuestion: 'What are the SI dimensions and units of angular momentum?',
          recallAnswer: 'Dimensions [M L² T⁻¹]; SI unit is kg·m²/s or Joule-second (J·s).',
          isHighYield: true
        }
      },
      {
        id: 'c6_3',
        code: '6.6.3',
        title: 'Fundamental Law of Rotational Dynamics',
        shortCue: 'τ_net = dL/dt (Rotational Newton\'s 2nd Law)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Differentiating L = r × p with respect to time: dL/dt = (dr/dt) × p + r × (dp/dt) = (v × mv) + r × F_net. Since v × v = 0, we arrive at the fundamental rotational law: τ_net = dL/dt.',
          formula: '\\vec{\\tau}_{\\text{net}} = \\frac{d\\vec{L}}{dt} \\iff \\sum \\vec{\\tau}_{\\text{ext}} = \\frac{d\\vec{L}_{\\text{total}}}{dt}',
          formulaLabel: 'Fundamental Equation of Rotational Motion',
          example: 'Planetary orbits: Gravitational force is central (F points toward Sun), so τ = r × F = 0 ⇒ dL/dt = 0 ⇒ Kepler’s Second Law (areal velocity dA/dt = L/(2m) = const).',
          examTrap:
            'Both τ and L must be computed about the SAME reference origin, and that origin must be an inertial reference point or the system\'s centre of mass!',
          recallQuestion: 'If the net external torque on a system is zero, what physical quantity remains constant?',
          recallAnswer: 'Total angular momentum L (Law of Conservation of Angular Momentum).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 07: Equilibrium of a Rigid Body ─────────────────────────────── */
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Equilibrium of a Rigid Body',
    shortTitle: 'Rigid-Body Equilibrium',
    conceptCue: 'Translational equilibrium ΣF = 0, rotational equilibrium Στ = 0, couples, and CG vs COM.',
    color: 'emerald',
    iconName: 'Scale',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'requires',
      description: 'Moment of inertia to evaluate rotational acceleration when torque is non-zero.'
    },
    concepts: [
      {
        id: 'c7_1',
        code: '6.7.1',
        title: 'Conditions for Mechanical Equilibrium',
        shortCue: 'Σ F_ext = 0 (trans) and Σ τ_ext = 0 (rot)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'A rigid body is in complete mechanical equilibrium if and only if two independent conditions are satisfied simultaneously: (1) Translational equilibrium: Σ F_ext = 0 (a_cm = 0); (2) Rotational equilibrium: Σ τ_ext = 0 about ANY arbitrary point (α = 0).',
          formula: '\\sum \\vec{F}_{\\text{ext}} = 0 \\quad \\text{and} \\quad \\sum \\vec{\\tau}_{\\text{ext}} = 0',
          formulaLabel: 'Complete Equilibrium Equations for a Rigid Body',
          example: 'A meter rule balanced at its midpoint on a knife-edge: weights on either side satisfy m₁ g d₁ = m₂ g d₂ (Principle of Moments).',
          examTrap:
            'Zero net force does NOT guarantee equilibrium! Two equal and opposite parallel forces at different points produce zero net force, but create a net turning couple (τ ≠ 0)!',
          recallQuestion: 'If a body is in translational equilibrium (ΣF = 0), does its net torque depend on the choice of reference origin?',
          recallAnswer: 'No! When ΣF = 0, the net torque is identical about EVERY point in space.',
          isHighYield: true,
          specialType: 'rigid_body_equilibrium'
        }
      },
      {
        id: 'c7_2',
        code: '6.7.2',
        title: 'Couples & Pure Turning Moments',
        shortCue: 'Couple torque = F × d (independent of origin)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'A couple consists of two equal and opposite forces whose lines of action do not coincide. A couple produces zero translational acceleration (ΣF = 0) but pure rotational torque. Its torque magnitude τ = F d (where d is the perpendicular separation arm) is completely independent of origin location.',
          formula: '\\vec{\\tau}_{\\text{couple}} = \\vec{r}_{12} \\times \\vec{F} \\quad \\text{with magnitude } \\tau = F d',
          formulaLabel: 'Torque of a Couple (Moment of a Couple)',
          example: 'Turning a water tap or turning a screwdriver involves applying two equal and opposite forces at opposite sides of the diameter.',
          examTrap:
            'A single force CANNOT balance a couple. To achieve equilibrium against a couple, another opposing couple of equal magnitude must be applied!',
          recallQuestion: 'Does a couple cause linear translation of a body?',
          recallAnswer: 'No, a couple produces purely rotational motion about the centre of mass.',
          isHighYield: false
        }
      },
      {
        id: 'c7_3',
        code: '6.7.3',
        title: 'Centre of Gravity (CG) vs Centre of Mass (COM)',
        shortCue: 'CG = COM in uniform gravitational field',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Centre of Mass (COM) is the mass-weighted average position. Centre of Gravity (CG) is the point where the net gravitational torque on the body is zero. In a uniform gravitational field (g = const), CG coincides exactly with COM. In a non-uniform field (e.g. mountain-sized asteroid), CG lies slightly below COM.',
          formula: '\\sum \\vec{\\tau}_{g} = \\sum (\\vec{r}_i \\times m_i \\vec{g}) = \\vec{r}_{\\text{cg}} \\times (M\\vec{g}) = 0',
          formulaLabel: 'Centre of Gravity Definition from Gravitational Torque Balance',
          example: 'For ordinary laboratory objects on Earth, g is uniform to 10 decimal places, so CG and COM are physically identical.',
          examTrap:
            'If g varies with height, CG is shifted toward the stronger gravitational field (downward), separating from COM!',
          recallQuestion: 'Under what physical condition does the Centre of Gravity differ from the Centre of Mass?',
          recallAnswer: 'When the body is large enough that the external gravitational field g is non-uniform across its dimensions.',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 08: Moment of Inertia ───────────────────────────────────────── */
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_c',
    title: 'Moment of Inertia',
    shortTitle: 'Moment of Inertia',
    conceptCue: 'I = Σ m_i r_i², radius of gyration k = √(I/M), parallel & perpendicular axis theorems, and standard bodies.',
    color: 'amber',
    iconName: 'Layers',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'governs',
      description: 'Moment of inertia sets the rotational acceleration in fixed-axis kinematics.'
    },
    concepts: [
      {
        id: 'c8_1',
        code: '6.8.1',
        title: 'Definition of Moment of Inertia & Radius of Gyration',
        shortCue: 'I = Σ m_i r_i² = M k²',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Moment of inertia I is the rotational analogue of mass, measuring a rigid body\'s resistance to rotational acceleration about a specific axis: I = Σ m_i r_i² = ∫ r² dm. The radius of gyration k is the effective radial distance at which total mass M could be concentrated: I = M k² ⇒ k = √(I/M).',
          formula: 'I = \\sum_{i} m_i r_i^2 = \\int r^2 \\, dm = M k^2 \\iff k = \\sqrt{\\frac{I}{M}}',
          formulaLabel: 'Moment of Inertia and Radius of Gyration Definitions',
          example: 'For a uniform circular ring about central axis: I = M R² ⇒ k = R. For a solid disc: I = ½M R² ⇒ k = R/√2 ≈ 0.707 R.',
          examTrap:
            'Moment of inertia is NOT a fixed constant of a body; it depends entirely on: (1) body mass, (2) mass distribution shape, and (3) position and orientation of the rotation axis!',
          recallQuestion: 'What are the SI units and dimensions of moment of inertia?',
          recallAnswer: 'SI unit is kg·m²; dimensions are [M L² T⁰].',
          isHighYield: true,
          specialType: 'moment_of_inertia_theorems'
        }
      },
      {
        id: 'c8_2',
        code: '6.8.2',
        title: 'Parallel-Axis Theorem (Steiner\'s Theorem)',
        shortCue: 'I = I_cm + M d²',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'The moment of inertia I about any arbitrary axis equals the moment of inertia I_cm about a parallel axis passing through the centre of mass PLUS M d², where d is the perpendicular separation between the two axes: I = I_cm + M d².',
          formula: 'I = I_{\\text{cm}} + M d^2',
          formulaLabel: 'Parallel-Axis Theorem (Valid for ANY 3D Rigid Body)',
          example: 'Uniform rod of length L about its end: I_end = I_cm + M(L/2)² = (1/12)ML² + (1/4)ML² = (1/3)ML².',
          examTrap:
            'CRITICAL EXAM TRAP: The base axis MUST pass through the CENTRE OF MASS! You cannot directly apply I₂ = I₁ + M d² between two arbitrary non-COM axes. You must go through I_cm: I₂ = (I₁ - M d₁²) + M d₂².',
          recallQuestion: 'About which parallel axis does a rigid body have minimum moment of inertia?',
          recallAnswer: 'About the axis passing through its Centre of Mass (I_cm).',
          isHighYield: true
        }
      },
      {
        id: 'c8_3',
        code: '6.8.3',
        title: 'Perpendicular-Axis Theorem (Planar Laminas)',
        shortCue: 'I_z = I_x + I_y (2D planar bodies only)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For a flat 2D planar body (lamina) lying in the xy-plane, the moment of inertia about the z-axis (perpendicular to lamina) equals the sum of moments of inertia about any two mutually perpendicular coplanar axes x and y intersecting at the origin: I_z = I_x + I_y.',
          formula: 'I_z = I_x + I_y \\quad \\text{(strictly valid ONLY for 2D flat planar laminas)}',
          formulaLabel: 'Perpendicular-Axis Theorem',
          example: 'For a uniform circular disc: by symmetry I_x = I_y = I_diameter. Since I_z = ½MR², I_x + I_x = ½MR² ⇒ I_diameter = ¼MR²!',
          examTrap:
            'DO NOT apply the perpendicular-axis theorem to 3D bodies like solid spheres, cones, or thick cylinders! It is valid ONLY for zero-thickness 2D planar laminas.',
          recallQuestion: 'Can the perpendicular-axis theorem be used to find the moment of inertia of a solid sphere?',
          recallAnswer: 'No! The theorem is strictly limited to 2D planar laminas.',
          isHighYield: true
        }
      },
      {
        id: 'c8_4',
        code: '6.8.4',
        title: 'Standard Geometrical Moments of Inertia Table',
        shortCue: 'Ring MR², Disc ½MR², Solid Sphere ⅖MR², Hollow Sphere ⅔MR²',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Standard formulas about central symmetry axes: Ring: MR²; Thin Disc: ½MR²; Solid Cylinder: ½MR²; Hollow Cylinder: MR²; Solid Sphere: ⅖MR²; Thin Spherical Shell (Hollow): ⅔MR²; Thin Rod (central): (1/12)ML²; Thin Rod (end): (1/3)ML².',
          formula: 'I_{\\text{ring}} = MR^2 > I_{\\text{disc}} = \\frac{1}{2}MR^2 > I_{\\text{sphere, solid}} = \\frac{2}{5}MR^2',
          formulaLabel: 'Standard Geometrical Moments of Inertia Hierarchy',
          example: 'For equal mass M and radius R, ranking from largest to smallest inertia: Ring (1.0) > Hollow Sphere (0.67) > Disc/Solid Cylinder (0.50) > Solid Sphere (0.40).',
          examTrap:
            'Solid sphere has ⅖MR² = 0.4 MR², while hollow spherical shell has ⅔MR² ≈ 0.67 MR² because the hollow shell has all its mass at maximum radius R!',
          recallQuestion: 'Rank a solid sphere, a disc, and a ring of equal mass and radius in increasing order of moment of inertia.',
          recallAnswer: 'Solid Sphere (0.4) < Disc (0.5) < Ring (1.0).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 09: Kinematics of Rotational Motion About a Fixed Axis ───────── */
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_c',
    title: 'Rotational Kinematics About a Fixed Axis',
    shortTitle: 'Rotational Kinematics',
    conceptCue: 'Pure rotation, constant α equations (ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ), and revolutions.',
    color: 'violet',
    iconName: 'Gauge',
    outgoingProposition: {
      targetModuleId: 'm10',
      label: 'driven by',
      description: 'Torque dynamics produce angular acceleration α via τ = Iα.'
    },
    concepts: [
      {
        id: 'c9_1',
        code: '6.9.1',
        title: 'Kinematic Equations of Rotational Motion',
        shortCue: 'ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Under constant angular acceleration α, rotational motion directly mirrors 1D linear kinematics with exact variable mapping: x ↔ θ, v ↔ ω, a ↔ α.',
          formula: '\\omega = \\omega_0 + \\alpha t, \\quad \\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha \\theta',
          formulaLabel: 'Rotational Kinematic Equations for Constant Angular Acceleration',
          example: 'A motor spins down from 1200 rpm to rest in 10 s. Initial ω₀ = 1200 × (2π/60) = 40π rad/s. Retardation α = (0 - 40π)/10 = -4π rad/s². Angle θ = ½(40π)(10) = 200π rad. Total revolutions N = 200π / 2π = 100 rev.',
          examTrap:
            'Always convert revolutions per minute (rpm) into radians per second (rad/s) before applying kinematic equations: 1 rpm = 2π / 60 = π / 30 rad/s!',
          recallQuestion: 'How many radians are in one complete revolution?',
          recallAnswer: '2π radians (≈ 6.283 rad).',
          isHighYield: true
        }
      },
      {
        id: 'c9_2',
        code: '6.9.2',
        title: 'Rotational Motion Graphs & Calculus',
        shortCue: 'Slope of ω–t gives α, Area under ω–t gives Δθ',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'For variable angular acceleration: ω = dθ/dt and α = dω/dt = ω(dω/dθ). The slope of the angular velocity-time graph (ω–t) gives instantaneous angular acceleration α; the signed area under the ω–t graph gives total angular displacement Δθ.',
          formula: '\\Delta \\theta = \\int_{t_i}^{t_f} \\omega(t) \\, dt \\quad \\text{and} \\quad \\Delta \\omega = \\int_{t_i}^{t_f} \\alpha(t) \\, dt',
          formulaLabel: 'Integral Calculus Relations for Variable Angular Motion',
          example: 'For α(t) = 3t² starting from rest: ω(t) = t³, and θ(t) = ¼ t⁴.',
          examTrap:
            'Do not use ω = ω₀ + αt if angular acceleration depends on time α(t) or angle α(θ). You MUST integrate!',
          recallQuestion: 'What physical quantity is represented by the area under an angular velocity vs time (ω–t) graph?',
          recallAnswer: 'Total angular displacement Δθ (in radians).',
          isHighYield: false
        }
      }
    ]
  },

  /* ── Module 10: Dynamics of Rotational Motion About a Fixed Axis ─────────── */
  {
    id: 'm10',
    moduleIndex: 9,
    moduleNumber: 10,
    streamId: 'stream_c',
    title: 'Rotational Dynamics About a Fixed Axis',
    shortTitle: 'Rotational Dynamics',
    conceptCue: 'τ = I α, rotational kinetic energy K_rot = ½Iω², work-energy theorem, and rolling on an incline.',
    color: 'rose',
    iconName: 'Flame',
    outgoingProposition: {
      targetModuleId: 'm11',
      label: 'conserves',
      description: 'Axial angular momentum L = Iω is conserved in the absence of external torque.'
    },
    concepts: [
      {
        id: 'c10_1',
        code: '6.10.1',
        title: 'Newton\'s Second Law for Rotation & Rotational Kinetic Energy',
        shortCue: 'τ_axis = I_axis α, K_rot = ½Iω²',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'Summing tangential forces over all rotating particles gives the rotational equivalent of F = ma: τ_net = I α. The total kinetic energy of pure rotation is K_rot = ½ Σ m_i v_i² = ½ (Σ m_i r_i²) ω² = ½ I ω².',
          formula: '\\tau_{\\text{net}} = I \\alpha \\quad \\text{and} \\quad K_{\\text{rot}} = \\frac{1}{2}I \\omega^2 = \\frac{L^2}{2I}',
          formulaLabel: 'Rotational Newton\'s Law and Rotational Kinetic Energy',
          example: 'A flywheel of I = 4 kg·m² accelerated by net torque 20 N·m experiences α = 20/4 = 5 rad/s². At ω = 10 rad/s, K_rot = ½(4)(100) = 200 J.',
          examTrap:
            'Notice the exact correspondence: F ↔ τ, m ↔ I, v ↔ ω, p ↔ L, K = ½mv² ↔ K = ½Iω², K = p²/(2m) ↔ K = L²/(2I)!',
          recallQuestion: 'What is the rotational work done by a constant torque τ in turning through angle θ?',
          recallAnswer: 'W_rot = τ θ (Rotational Work–Energy Theorem W_rot = ΔK_rot).',
          isHighYield: true,
          specialType: 'interactive_torque'
        }
      },
      {
        id: 'c10_2',
        code: '6.10.2',
        title: 'Rolling Motion Down an Incline',
        shortCue: 'a = (g sin θ) / (1 + k²/R²)',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'Pure rolling combines translation of COM and rotation about COM: v_cm = ω R. Total kinetic energy is K_total = K_trans + K_rot = ½M v_cm² + ½I_cm ω² = ½M v_cm² (1 + k²/R²). Acceleration down an incline of angle θ is a = (g sin θ) / (1 + I_cm/(MR²)).',
          formula: 'a = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}} = \\frac{g \\sin\\theta}{1 + \\frac{I_{\\text{cm}}}{MR^2}} \\quad \\text{and} \\quad v = \\sqrt{\\frac{2gh}{1 + \\frac{k^2}{R^2}}}',
          formulaLabel: 'Acceleration and Velocity for Pure Rolling Down an Incline',
          example: 'Values of (1 + k²/R²): Solid Sphere = 1 + 0.4 = 1.4; Disc = 1 + 0.5 = 1.5; Hollow Sphere = 1 + 0.67 = 1.67; Ring = 1 + 1.0 = 2.0. Therefore, the Solid Sphere rolls down fastest and wins the race!',
          examTrap:
            'A sliding block on a frictionless incline (zero rolling) accelerates at g sin θ and beats ALL rolling objects because zero energy is diverted into rotation!',
          recallQuestion: 'If a ring, disc, and solid sphere of identical radius roll down an incline without slipping, which reaches the bottom first?',
          recallAnswer: 'The solid sphere (smallest moment of inertia fraction k²/R² = 0.4 ⇒ highest acceleration).',
          isHighYield: true
        }
      }
    ]
  },

  /* ── Module 11: Angular Momentum in Rotations About a Fixed Axis ─────────── */
  {
    id: 'm11',
    moduleIndex: 10,
    moduleNumber: 11,
    streamId: 'stream_c',
    title: 'Angular Momentum in Fixed-Axis Rotations',
    shortTitle: 'Fixed-Axis Ang Momentum',
    conceptCue: 'L = Iω, conservation of angular momentum I₁ω₁ = I₂ω₂, spinning skater, and coaxial clutch.',
    color: 'cyan',
    iconName: 'Shield',
    concepts: [
      {
        id: 'c11_1',
        code: '6.11.1',
        title: 'Axial Angular Momentum & Conservation Law',
        shortCue: 'L_axis = I_axis ω, I₁ ω₁ = I₂ ω₂ when τ_ext = 0',
        hasFormula: true,
        hasTrap: true,
        detail: {
          keyIdea:
            'For a symmetric body rotating about a principal axis of symmetry, the angular momentum vector L is aligned with the rotation axis: L = I ω. If net external torque about the axis is zero (τ_ext = 0), axial angular momentum is conserved: I₁ ω₁ = I₂ ω₂.',
          formula: 'L = I \\omega \\quad \\text{and} \\quad \\tau_{\\text{ext}} = 0 \\implies I_1 \\omega_1 = I_2 \\omega_2 = \\text{constant}',
          formulaLabel: 'Conservation of Angular Momentum About a Fixed Axis',
          example: 'A figure skater pulls arms inward, reducing moment of inertia from I₁ to I₂ = I₁/3. Angular speed triples: ω₂ = 3ω₁.',
          examTrap:
            'Rotational kinetic energy is NOT conserved when mass moves radially! Because K = L²/(2I), reducing I by 3× INCREASES kinetic energy by 3× (K₂ = 3K₁). The skater\'s muscles do positive internal work!',
          recallQuestion: 'A turntable rotating freely has a lump of clay dropped vertically onto it. Does angular momentum change?',
          recallAnswer: 'No, because the vertical impact exerts zero torque about the vertical rotation axis.',
          isHighYield: true,
          specialType: 'angular_momentum_conservation'
        }
      },
      {
        id: 'c11_2',
        code: '6.11.2',
        title: 'Inelastic Coaxial Disc Clutching & Energy Loss',
        shortCue: 'ω_common = (I₁ ω₁ + I₂ ω₂) / (I₁ + I₂)',
        hasFormula: true,
        hasTrap: false,
        detail: {
          keyIdea:
            'When two coaxial discs of moments of inertia I₁ and I₂ spinning at ω₁ and ω₂ are brought into contact, friction between their faces is internal. Total angular momentum is conserved, leading to common angular speed ω_com = (I₁ω₁ + I₂ω₂) / (I₁ + I₂). Kinetic energy is dissipated as heat: ΔK_loss = ½ [I₁I₂ / (I₁ + I₂)] (ω₁ - ω₂)²',
          formula: '\\omega_{\\text{com}} = \\frac{I_1 \\omega_1 + I_2 \\omega_2}{I_1 + I_2} \\quad \\text{and} \\quad \\Delta K_{\\text{loss}} = \\frac{1}{2} \\frac{I_1 I_2}{I_1 + I_2} (\\omega_1 - \\omega_2)^2',
          formulaLabel: 'Common Angular Velocity and Energy Dissipation in Disc Clutching',
          example: 'A disc of I₁ = I spinning at ω is coupled to a stationary disc of I₂ = 2I. Final ω_com = (I ω + 0)/3I = ω/3. Initial K = ½Iω², final K = ½(3I)(ω/3)² = (1/6)Iω². Two-thirds (66.7%) of kinetic energy is lost as heat!',
          examTrap:
            'Notice the mathematical identicality to 1D completely inelastic collision: replace m with I, and v with ω!',
          recallQuestion: 'In a coaxial disc clutch, is mechanical kinetic energy conserved?',
          recallAnswer: 'No, slipping friction dissipates kinetic energy into heat until both discs reach a common angular speed.',
          isHighYield: true,
          specialType: 'interactive_angular_momentum'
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
    label: 'concentrates mass for',
    relationship: 'Internal forces cancel so F_ext = M a_cm',
    significance: 'Reduces an N-body system to a single point mass trajectory.'
  },
  {
    id: 'link_2',
    sourceId: 'c2_2',
    targetId: 'c3_1',
    sourceModuleId: 'm2',
    targetModuleId: 'm3',
    label: 'integrates to',
    relationship: 'Zero external force implies conserved linear momentum',
    significance: 'Connects Newton\'s second law directly to momentum conservation.'
  },
  {
    id: 'link_3',
    sourceId: 'c4_1',
    targetId: 'c5_1',
    sourceModuleId: 'm4',
    targetModuleId: 'm5',
    label: 'defines cross vector',
    relationship: 'Vector velocity defined via cross product v = ω × r',
    significance: 'Bridges angular axial rotation with tangential linear velocities.'
  },
  {
    id: 'link_4',
    sourceId: 'c4_1',
    targetId: 'c6_1',
    sourceModuleId: 'm4',
    targetModuleId: 'm6',
    label: 'defines torque',
    relationship: 'Torque defined as moment of force: τ = r × F',
    significance: 'Translates linear Newtonian push into rotational turning moment.'
  },
  {
    id: 'link_5',
    sourceId: 'c6_1',
    targetId: 'c7_1',
    sourceModuleId: 'm6',
    targetModuleId: 'm7',
    label: 'balance condition',
    relationship: 'Zero net torque ensures rotational equilibrium',
    significance: 'Second essential condition for complete rigid-body static equilibrium.'
  },
  {
    id: 'link_6',
    sourceId: 'c8_1',
    targetId: 'c10_1',
    sourceModuleId: 'm8',
    targetModuleId: 'm10',
    label: 'rotational inertia',
    relationship: 'Moment of inertia sets dynamic torque response τ = I α',
    significance: 'Exact rotational parallel to Newton\'s second law F = ma.'
  },
  {
    id: 'link_7',
    sourceId: 'c9_1',
    targetId: 'c10_1',
    sourceModuleId: 'm9',
    targetModuleId: 'm10',
    label: 'kinematic acceleration',
    relationship: 'Angular acceleration α integrated gives kinematic equations',
    significance: 'Links dynamic torque causes with kinematic angle and speed effects.'
  },
  {
    id: 'link_8',
    sourceId: 'c10_1',
    targetId: 'c11_1',
    sourceModuleId: 'm10',
    targetModuleId: 'm11',
    label: 'axial momentum',
    relationship: 'Angular momentum L = I ω conserved when τ = 0',
    significance: 'Fundamental invariance governing astronomical spins and gyro stabilization.'
  }
];

/* ── 5 Micro-Challenges for Quick Quiz Modal ──────────────────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Centre of Mass of Circular Disc with Off-Center Hole',
    topic: 'Centre of Mass & Cavities',
    prompt:
      'From a uniform circular disc of radius R and mass M, a circular hole of radius R/2 is cut such that the perimeter of the hole touches the outer edge of the disc. What is the distance of the centre of mass of the remaining portion from the original center?',
    hint: 'Use the negative mass method: A₁ = πR² at x₁ = 0; A₂ = π(R/2)² = πR²/4 at x₂ = R/2.',
    solution:
      'Using the area superposition formula: x_cm = (A₁ x₁ - A₂ x₂) / (A₁ - A₂) = [0 - (πR²/4)(R/2)] / [πR² - πR²/4] = [-(πR³/8)] / [3πR²/4] = -R/6. The centre of mass shifts directly away from the hole by a distance of R/6.',
    conceptRef: 'Concept 6.1.3'
  },
  {
    id: 2,
    title: 'Man Walking on a Floating Boat',
    topic: 'Linear Momentum & Relative Shifts',
    prompt:
      'A man of mass 50 kg stands on one end of a 150 kg boat of length 4 m floating stationary on calm, frictionless water. If the man walks from one end of the boat to the other, what is the displacement of the boat relative to the water?',
    hint: 'No external horizontal forces act on the (man + boat) system, so Δx_cm = 0.',
    solution:
      'Let the boat shift by Δx_b. The man\'s displacement relative to the water is (L + Δx_b). Setting total momentum / COM displacement to zero: m (L + Δx_b) + M (Δx_b) = 0 ⇒ 50(4 + Δx_b) + 150(Δx_b) = 0 ⇒ 200 + 200 Δx_b = 0 ⇒ Δx_b = -1.0 m. The boat shifts 1 meter in the direction opposite to the man\'s walk.',
    conceptRef: 'Concept 6.3.2'
  },
  {
    id: 3,
    title: 'Parallel-Axis Theorem Application on a Thin Rod',
    topic: 'Moment of Inertia Theorems',
    prompt:
      'A uniform thin rod has length L and mass M. Its moment of inertia about a transverse axis through one end is (1/3)ML². Find its moment of inertia about a parallel axis located at a distance of L/4 from that same end.',
    hint: 'First find I_cm about the center (d = L/2), then apply the parallel-axis theorem to the new axis at distance |L/2 - L/4| = L/4 from the COM.',
    solution:
      'Never apply Steiner\'s theorem directly between two non-COM axes! First, I_cm = I_end - M(L/2)² = (1/3)ML² - (1/4)ML² = (1/12)ML². The new axis is at x = L/4 from the end, which is at distance d = L/2 - L/4 = L/4 from the centre of mass. Therefore: I_new = I_cm + M(L/4)² = (1/12)ML² + (1/16)ML² = (4 + 3)ML² / 48 = (7/48)ML².',
    conceptRef: 'Concept 6.8.2'
  },
  {
    id: 4,
    title: 'Rolling Race Down an Incline',
    topic: 'Rotational Dynamics of Rolling',
    prompt:
      'A solid cylinder and a hollow cylinder (pipe) of identical mass and external radius are released simultaneously from rest at the top of an inclined plane. If both roll without slipping, which reaches the bottom first, and what is the ratio of their accelerations?',
    hint: 'Use the acceleration formula for pure rolling: a = (g sin θ) / (1 + I_cm/(MR²)).',
    solution:
      'For solid cylinder: I = ½MR² ⇒ 1 + I/(MR²) = 1 + 0.5 = 1.5 ⇒ a_solid = (g sin θ) / 1.5 = ⅔ g sin θ. For hollow cylinder: I = MR² ⇒ 1 + I/(MR²) = 1 + 1 = 2.0 ⇒ a_hollow = (g sin θ) / 2.0 = ½ g sin θ. Ratio a_solid / a_hollow = (⅔) / (½) = 4/3. The solid cylinder accelerates faster and reaches the bottom first!',
    conceptRef: 'Concept 6.10.2'
  },
  {
    id: 5,
    title: 'Spinning Skater Kinetic Energy Gain',
    topic: 'Angular Momentum Conservation',
    prompt:
      'A figure skater spins with angular speed ω₀ with arms outstretched. When she pulls her arms in, her moment of inertia decreases to 40% of its initial value (I_final = 0.4 I_initial). What is the ratio of her final rotational kinetic energy to her initial rotational kinetic energy?',
    hint: 'Angular momentum L is conserved because external torque is zero. Express kinetic energy as K = L² / (2I).',
    solution:
      'Since τ_ext = 0, L_initial = L_final = L. Rotational kinetic energy can be written as K = L² / (2I). Therefore, K_final / K_initial = [L² / (2 I_final)] / [L² / (2 I_initial)] = I_initial / I_final = I_initial / (0.4 I_initial) = 1 / 0.4 = 2.5. Her rotational kinetic energy increases by 250% (a 150% gain) due to the internal muscular work she performed pulling her arms inward against the centrifugal inertial effect.',
    conceptRef: 'Concept 6.11.1'
  }
];

/* ── 20 High-Yield Formula Snapshot for Formula Modal ─────────────────────── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Discrete Centre of Mass',
    formulaLatex: '\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i} = \\frac{1}{M}\\sum m_i \\vec{r}_i',
    condition: 'Discrete distribution of n particles',
    notes: 'Independent along Cartesian axes x, y, z.',
    category: 'Centre of Mass'
  },
  {
    name: 'Continuous Centre of Mass',
    formulaLatex: '\\vec{r}_{\\text{cm}} = \\frac{1}{M} \\int \\vec{r} \\, dm',
    condition: 'Continuous mass density distribution',
    notes: 'dm = λ dl (1D), σ dA (2D), ρ dV (3D).',
    category: 'Centre of Mass'
  },
  {
    name: 'Cavity COM Shift',
    formulaLatex: 'x_{\\text{cm}} = \\frac{A_1 x_1 - A_2 x_2}{A_1 - A_2}',
    condition: 'Portion removed from uniform planar body',
    notes: 'Superposition with negative mass for the cavity.',
    category: 'Centre of Mass'
  },
  {
    name: 'Motion of COM (Newton\'s 2nd Law)',
    formulaLatex: '\\vec{F}_{\\text{ext}} = M \\vec{a}_{\\text{cm}} = \\frac{d\\vec{P}}{dt}',
    condition: 'Any isolated or non-isolated system',
    notes: 'Internal forces cancel identically by Newton\'s 3rd Law.',
    category: 'Centre of Mass'
  },
  {
    name: 'Total System Momentum',
    formulaLatex: '\\vec{P} = M \\vec{v}_{\\text{cm}} = \\text{const} \\iff \\vec{F}_{\\text{ext}} = 0',
    condition: 'Isolated system with zero net external force',
    notes: 'Valid even if internal collisions or explosions occur.',
    category: 'Centre of Mass'
  },
  {
    name: 'Vector Cross Product',
    formulaLatex: '\\vec{A} \\times \\vec{B} = (A B \\sin\\theta) \\hat{n} = -(\\vec{B} \\times \\vec{A})',
    condition: 'Any two 3D vectors',
    notes: 'Direction determined by right-hand thumb rule.',
    category: 'Vector Products & Kinematics'
  },
  {
    name: 'Linear from Angular Velocity',
    formulaLatex: '\\vec{v} = \\vec{\\omega} \\times \\vec{r} \\iff v = \\omega r_{\\perp}',
    condition: 'Rigid body rotating about fixed axis',
    notes: 'ω is an axial vector pointing along the rotation axis.',
    category: 'Vector Products & Kinematics'
  },
  {
    name: 'Total Linear Acceleration',
    formulaLatex: 'a = \\sqrt{a_t^2 + a_c^2} = \\sqrt{(\\alpha r)^2 + (\\omega^2 r)^2}',
    condition: 'Non-uniform circular motion',
    notes: 'Tangential a_t changes speed; centripetal a_c changes direction.',
    category: 'Vector Products & Kinematics'
  },
  {
    name: 'Torque (Moment of a Force)',
    formulaLatex: '\\vec{\\tau} = \\vec{r} \\times \\vec{F} = (r F \\sin\\theta) \\hat{n} = F r_{\\perp}',
    condition: 'About chosen reference origin O',
    notes: 'SI unit N·m; dimensional formula [M L² T⁻²].',
    category: 'Torque & Equilibrium'
  },
  {
    name: 'Angular Momentum of a Particle',
    formulaLatex: '\\vec{L} = \\vec{r} \\times \\vec{p} = m (\\vec{r} \\times \\vec{v})',
    condition: 'Point mass with linear momentum p about origin',
    notes: 'Depends explicitly on the choice of origin point.',
    category: 'Torque & Equilibrium'
  },
  {
    name: 'Rotational Newton\'s Law',
    formulaLatex: '\\vec{\\tau}_{\\text{net}} = \\frac{d\\vec{L}}{dt}',
    condition: 'Inertial frame or about system Centre of Mass',
    notes: 'Fundamental rotational dynamic law.',
    category: 'Torque & Equilibrium'
  },
  {
    name: 'Rigid-Body Equilibrium',
    formulaLatex: '\\sum \\vec{F}_{\\text{ext}} = 0 \\quad \\text{and} \\quad \\sum \\vec{\\tau}_{\\text{ext}} = 0',
    condition: 'Static and steady dynamic equilibrium',
    notes: 'Net force and net torque must both vanish.',
    category: 'Torque & Equilibrium'
  },
  {
    name: 'Moment of Inertia Definition',
    formulaLatex: 'I = \\sum m_i r_i^2 = \\int r^2 \\, dm = M k^2',
    condition: 'Rigid body about a specified axis',
    notes: 'k is radius of gyration: k = √(I/M).',
    category: 'Moment of Inertia'
  },
  {
    name: 'Parallel-Axis Theorem',
    formulaLatex: 'I = I_{\\text{cm}} + M d^2',
    condition: 'Valid for ANY 3D rigid body',
    notes: 'One axis MUST pass through the Centre of Mass.',
    category: 'Moment of Inertia'
  },
  {
    name: 'Perpendicular-Axis Theorem',
    formulaLatex: 'I_z = I_x + I_y',
    condition: 'Strictly valid ONLY for 2D flat planar laminas',
    notes: 'z-axis perpendicular to lamina plane at origin.',
    category: 'Moment of Inertia'
  },
  {
    name: 'Rotational Kinematics (Constant α)',
    formulaLatex: '\\omega = \\omega_0 + \\alpha t, \\quad \\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha \\theta',
    condition: 'Constant angular acceleration α',
    notes: 'Direct rotational analogues of linear equations.',
    category: 'Rotational Dynamics & Angular Momentum'
  },
  {
    name: 'Fixed-Axis Torque & Newton\'s 2nd Law',
    formulaLatex: '\\tau_{\\text{axis}} = I \\alpha',
    condition: 'Fixed-axis rotation about symmetry axis',
    notes: 'Rotational counterpart to F = ma.',
    category: 'Rotational Dynamics & Angular Momentum'
  },
  {
    name: 'Rotational Kinetic Energy',
    formulaLatex: 'K_{\\text{rot}} = \\frac{1}{2}I \\omega^2 = \\frac{L^2}{2I}',
    condition: 'Pure fixed-axis rotation',
    notes: 'Rotational counterpart to K = ½mv² = p²/(2m).',
    category: 'Rotational Dynamics & Angular Momentum'
  },
  {
    name: 'Pure Rolling Acceleration Down Incline',
    formulaLatex: 'a = \\frac{g \\sin\\theta}{1 + \\frac{I_{\\text{cm}}}{MR^2}} = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}}',
    condition: 'Rolling without slipping on incline of angle θ',
    notes: 'Solid sphere (1.4) beats disc (1.5) and ring (2.0).',
    category: 'Rotational Dynamics & Angular Momentum'
  },
  {
    name: 'Axial Angular Momentum & Conservation',
    formulaLatex: 'L = I \\omega = \\text{const} \\iff \\tau_{\\text{ext}} = 0',
    condition: 'Isolated system with zero net external torque',
    notes: 'I₁ ω₁ = I₂ ω₂; internal mass shifts alter kinetic energy.',
    category: 'Rotational Dynamics & Angular Momentum'
  }
];
