/**
 * IISER SmartPrep — Chapter 03 Motion in a Plane
 * Academic Content Master Dataset aligned with official IISER IAT 2026/2027 and NCERT Class 11.
 * 
 * 9 Core Syllabus Modules covering:
 * 1. Scalars and vectors
 * 2. Multiplication of vectors by real numbers
 * 3. Addition and subtraction of vectors – graphical method
 * 4. Resolution of vectors
 * 5. Vector addition – analytical method
 * 6. Motion in a plane
 * 7. Motion in a plane with constant acceleration
 * 8. Projectile motion
 * 9. Uniform circular motion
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
  category: 'Vector Algebra' | 'Resolution & Components' | '2D Kinematics' | 'Projectile Motion' | 'Circular Motion';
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
    | 'vector_resolution'
    | 'vector_addition'
    | 'projectile_trajectory'
    | 'projectile_angles'
    | 'circular_orbit'
    | 'horizontal_projection'
    | 'interactive_projectile'
    | 'interactive_centripetal';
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
    title: 'Vector Foundations & Operations',
    subtitle: 'Modules 01 - 05: Mathematical Language of 2D Space',
    description:
      'Geometric representation, scalar scaling, graphical and analytical addition, resolution into Cartesian coordinates, and dot/cross foundations.',
    accentColor: '#38BDF8',
    pedagogicalRole: 'Foundational vector calculus required for planar dynamics and field theories',
    moduleIds: ['m1', 'm2', 'm3', 'm4', 'm5']
  },
  {
    id: 'stream_b',
    title: 'Planar Kinematics & Orbital Dynamics',
    subtitle: 'Modules 06 - 09: Trajectories in Two Dimensions',
    description:
      'Parametric coordinates, independent orthogonal superposition, parabolic projectile trajectories, and uniform circular dynamics.',
    accentColor: '#F59E0B',
    pedagogicalRole: 'Core 2D motion models tested extensively in IISER IAT, NEST, and JEE Advanced',
    moduleIds: ['m6', 'm7', 'm8', 'm9']
  }
];

/* ── MODULE 01: SCALARS AND VECTORS ───────────────────────────────────────── */

const MODULE_1_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c1_1',
    code: '01.1',
    title: 'Scalar vs Vector Quantities',
    shortCue: 'Magnitude vs Direction + Triangle Law',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'A physical quantity is a vector only if it possesses both magnitude and direction, AND obeys the triangle/parallelogram law of vector addition.',
      formula: '\\text{Vector } \\vec{A} = |A|\\hat{A} \\quad (\\text{Obeys } \\vec{A} + \\vec{B} = \\vec{B} + \\vec{A})',
      formulaLabel: 'Vector Definition & Commutativity',
      example: 'Current has direction and magnitude, but adds algebraically (Kirchhoff\'s Current Law), so it is a scalar/tensor, NOT a vector.',
      examTrap: 'Having a direction does NOT automatically make a quantity a vector. Finite rotation has magnitude and axis, but is NOT a vector because finite rotations do not commute.',
      recallQuestion: 'Why is electric current classified as a scalar even though it flows in a specific direction along a wire?',
      recallAnswer: 'Current adds algebraically according to Kirchhoff\'s junction law (I = I₁ + I₂) rather than obeying vector addition rules like the triangle or parallelogram law.',
      isHighYield: true
    },
    children: [
      {
        id: 'c1_1_a',
        name: 'Direction & Commutativity',
        memoryCue: 'Must satisfy commutativity of addition A + B = B + A',
        hasTrap: true,
        trapNote: 'Pressure and current have direction but fail vector addition'
      },
      {
        id: 'c1_1_b',
        name: 'Polar vs Axial Vectors',
        memoryCue: 'Polar = displacement/force; Axial = angular velocity/torque',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c1_2',
    code: '01.2',
    title: 'Position & Displacement Vectors',
    shortCue: 'Space Coordinates to Path-Independent Shift',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Position vector r locates a particle relative to an origin; displacement Δr is the straight-line vector from initial to final position regardless of path.',
      formula: '\\Delta\\vec{r} = \\vec{r}_2 - \\vec{r}_1 = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j}',
      formulaLabel: 'Displacement Vector in 2D',
      example: 'Moving from (1, 2) m to (4, 6) m gives displacement Δr = 3î + 4ĵ m with magnitude |Δr| = 5 m.',
      examTrap: 'Displacement is independent of the choice of origin, whereas position vectors depend entirely on the reference frame origin.',
      recallQuestion: 'If a particle completes one full circle of radius R, what are its distance and displacement?',
      recallAnswer: 'Distance = 2πR (total path length), while displacement = 0 (particle returns to starting position).',
      isHighYield: true
    },
    children: [
      {
        id: 'c1_2_a',
        name: 'Origin Independence of Δr',
        memoryCue: 'Shift of origin changes r₁ and r₂ but leaves Δr invariant',
        hasTrap: false
      },
      {
        id: 'c1_2_b',
        name: 'Distance ≥ |Displacement|',
        memoryCue: 'Equality holds only for 1D unidirectional straight motion',
        hasTrap: true,
        trapNote: 'In 2D planar motion with curvature, distance is strictly greater'
      }
    ]
  },
  {
    id: 'c1_3',
    code: '01.3',
    title: 'Unit Vectors & Directional Basis',
    shortCue: 'Dimensionless Direction Specifiers',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'A unit vector has a magnitude of exactly 1 and no physical units or dimensions; it specifies sole spatial orientation.',
      formula: '\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|} = \\frac{\\vec{A}}{A}, \\quad |\\hat{A}| = 1, \\quad [\\hat{A}] = [M^0 L^0 T^0]',
      formulaLabel: 'Unit Vector Definition',
      example: 'For force F = 3î + 4ĵ N, unit vector in the direction of force is (3î + 4ĵ)/5 = 0.6î + 0.8ĵ.',
      examTrap: 'Never attach units to unit vectors! Even if A is in Newtons, Â is pure dimensionless direction.',
      recallQuestion: 'If vector Â = 0.6î + 0.8ĵ, what is its magnitude and dimension?',
      recallAnswer: 'Magnitude = √(0.6² + 0.8²) = 1; it is strictly dimensionless with zero physical units.',
      isHighYield: true
    },
    children: [
      {
        id: 'c1_3_a',
        name: 'Cartesian Unit Vectors',
        symbol: 'î, ĵ, k̂',
        memoryCue: 'Mutually orthogonal unit vectors along x, y, and z axes',
        hasTrap: false
      },
      {
        id: 'c1_3_b',
        name: 'Normalizing any Vector',
        memoryCue: 'Divide vector by its Euclidean norm |A|',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c1_4',
    code: '01.4',
    title: 'Null Vector & Vector Equality',
    shortCue: 'Zero Magnitude & Indeterminate Direction',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'A null vector has zero magnitude and an arbitrary/indeterminate direction. Vector equality requires identical magnitude, direction, and physical dimensions.',
      formula: '\\vec{0} = 0\\hat{i} + 0\\hat{j}, \\quad \\vec{A} - \\vec{A} = \\vec{0}, \\quad \\vec{A} \\times \\vec{A} = \\vec{0}',
      formulaLabel: 'Zero Vector Properties',
      example: 'The acceleration of a body moving with uniform velocity is the zero vector 0 m/s².',
      examTrap: 'Writing A - A = 0 (scalar zero) is mathematically wrong in vector algebra; the result is the zero vector 0.',
      recallQuestion: 'What is the physical necessity of defining a null vector in kinematics?',
      recallAnswer: 'To ensure vector spaces remain closed under subtraction (A - A = 0) and vector cross products of parallel vectors.',
      isHighYield: false
    },
    children: [
      {
        id: 'c1_4_a',
        name: 'Vector Equality Criteria',
        memoryCue: 'Identical magnitude, identical direction, identical physical dimensions',
        hasTrap: true,
        trapNote: 'Cannot equate a velocity vector of 5 m/s to a force vector of 5 N'
      }
    ]
  }
];

/* ── MODULE 02: MULTIPLICATION OF VECTORS BY REAL NUMBERS ─────────────────── */

const MODULE_2_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c2_1',
    code: '02.1',
    title: 'Scalar Multiplication λA',
    shortCue: 'Magnitude Scaling by Factor |λ|',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Multiplying vector A by a real scalar λ yields a new vector λA whose magnitude is |λ| times |A|.',
      formula: '|\\lambda\\vec{A}| = |\\lambda||\\vec{A}|, \\quad \\lambda(\\vec{A} + \\vec{B}) = \\lambda\\vec{A} + \\lambda\\vec{B}',
      formulaLabel: 'Scalar Scaling Law',
      example: 'If A = 2î + 3ĵ m and λ = 3, then 3A = 6î + 9ĵ m with magnitude |3A| = 3|A|.',
      examTrap: 'Multiplying by a scalar preserves the line of action (collinear vector), but changes magnitude and possibly direction sign.',
      recallQuestion: 'What happens to the direction and magnitude of vector A when multiplied by λ = +2.5?',
      recallAnswer: 'Magnitude increases to 2.5 times the original; direction remains completely unchanged.',
      isHighYield: false
    },
    children: [
      {
        id: 'c2_1_a',
        name: 'Distributive Property',
        memoryCue: 'λ(A + B) = λA + λB and (λ + μ)A = λA + μA',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c2_2',
    code: '02.2',
    title: 'Negative Scalar Multiplier (λ < 0)',
    shortCue: 'Exact 180° Direction Inversion',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'When multiplied by a negative real number (λ < 0), the vector reverses its spatial direction by exactly 180° (anti-parallel).',
      formula: '(-1)\\vec{A} = -\\vec{A}, \\quad \\lambda < 0 \\implies \\text{Direction is opposite to } \\vec{A}',
      formulaLabel: 'Direction Inversion',
      example: 'If velocity v = 10î m/s, then -2v = -20î m/s (speed doubled to 20 m/s, moving backwards along -x).',
      examTrap: 'Never say the magnitude becomes negative! Magnitude is always strictly non-negative: |-2v| = +20 m/s.',
      recallQuestion: 'If A is multiplied by λ = -3, what are the new magnitude and angle relative to A?',
      recallAnswer: 'New magnitude is 3|A|; angle relative to original vector is exactly 180° (opposite direction).',
      isHighYield: true
    },
    children: [
      {
        id: 'c2_2_a',
        name: 'Anti-Parallel Collinearity',
        memoryCue: 'Vectors are collinear if B = λA for any real λ ≠ 0',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c2_3',
    code: '02.3',
    title: 'Dimensional Vector Scaling',
    shortCue: 'Scalar Multiplier Possessing Units',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'When the scalar multiplier has physical dimensions, the resulting vector represents a completely new physical quantity.',
      formula: '\\vec{F} = m\\vec{a} \\quad [\\text{kg} \\cdot \\text{m/s}^2 = \\text{N}], \\quad \\vec{p} = m\\vec{v} \\quad [\\text{kg}\\cdot\\text{m/s}]',
      formulaLabel: 'Newton\'s Second Law & Linear Momentum',
      example: 'Multiplying acceleration a (m/s²) by scalar mass m (kg) creates force F (Newtons), collinear with a.',
      examTrap: 'Mass is always positive, so F and a are strictly parallel in classical Newtonian mechanics.',
      recallQuestion: 'Why are force and acceleration always parallel in non-relativistic mechanics?',
      recallAnswer: 'Because F = ma, where mass m is a positive scalar multiplier, maintaining the exact direction of vector a.',
      isHighYield: true
    },
    children: [
      {
        id: 'c2_3_a',
        name: 'Collinear Vector Equations',
        memoryCue: 'p = mv and F = ma: vector inherits orientation from kinematic parent',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 03: GRAPHICAL ADDITION AND SUBTRACTION OF VECTORS ─────────────── */

const MODULE_3_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c3_1',
    code: '03.1',
    title: 'Triangle Law of Vector Addition',
    shortCue: 'Head-to-Tail Sequential Composition',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'If two vectors are represented in magnitude and direction by two sides of a triangle taken in the same order (head-to-tail), their resultant is given by the third side taken in the reverse order.',
      formula: '\\vec{R} = \\vec{A} + \\vec{B} \\quad (\\text{Tail of } \\vec{B} \\text{ on Head of } \\vec{A})',
      formulaLabel: 'Triangle Addition Law',
      example: 'Walking 4 km East then 3 km North creates a right-angled displacement triangle with hypotenuse resultant R = 5 km at 37° North of East.',
      examTrap: 'The closing side must be taken in the REVERSE order (from the tail of the first to the head of the second).',
      recallQuestion: 'If vectors A, B, and C form the three consecutive sides of a closed triangle in the same cyclic order, what is their sum?',
      recallAnswer: 'The sum is the null vector 0 (A + B + C = 0), representing zero net displacement.',
      isHighYield: true,
      specialType: 'vector_addition'
    },
    children: [
      {
        id: 'c3_1_a',
        name: 'Head-to-Tail Rule',
        memoryCue: 'Connect tail of second to head of first',
        hasTrap: false
      },
      {
        id: 'c3_1_b',
        name: 'Commutativity A + B = B + A',
        memoryCue: 'Order of sequential displacement does not alter final arrival point',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c3_2',
    code: '03.2',
    title: 'Parallelogram Law (Graphical)',
    shortCue: 'Co-Initial Vectors & Main Diagonal',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'If two vectors acting at a point are represented by the adjacent sides of a parallelogram drawn from a common origin, their resultant is the diagonal passing through that origin.',
      formula: '\\vec{R} = \\vec{A} + \\vec{B} \\quad (\\text{Diagonal through common tail})',
      formulaLabel: 'Parallelogram Law',
      example: 'Two concurrent tugboats pulling a ship with cables at angle θ produce a forward resultant along the parallelogram diagonal.',
      examTrap: 'The resultant is the diagonal starting from the common tail point, NOT the opposite diagonal between the heads.',
      recallQuestion: 'Which diagonal of the parallelogram formed by co-initial vectors A and B represents vector addition?',
      recallAnswer: 'The main diagonal passing through the common tail (co-initial point) represents A + B.',
      isHighYield: true,
      specialType: 'vector_addition'
    },
    children: [
      {
        id: 'c3_2_a',
        name: 'Co-Initial Representation',
        memoryCue: 'Tail-to-tail setup ideal for concurrent forces and fields',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c3_3',
    code: '03.3',
    title: 'Vector Subtraction A - B',
    shortCue: 'Addition of Negative Vector: A + (-B)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Subtracting vector B from vector A is defined as adding the negative of vector B to vector A: A - B = A + (-B).',
      formula: '\\vec{D} = \\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B}), \\quad |\\vec{A} - \\vec{B}| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}',
      formulaLabel: 'Vector Subtraction Law',
      example: 'In circular motion, change in velocity Δv = v₂ - v₁ is found by reversing v₁ and adding to v₂.',
      examTrap: 'Vector subtraction is NOT commutative: A - B = -(B - A). Their magnitudes are equal, but directions are exactly opposite.',
      recallQuestion: 'What does the secondary diagonal connecting the arrowheads of co-initial vectors A and B represent?',
      recallAnswer: 'It represents the difference vector: pointing towards A it is A - B, and pointing towards B it is B - A.',
      isHighYield: true
    },
    children: [
      {
        id: 'c3_3_a',
        name: 'Non-Commutative Subtraction',
        memoryCue: 'A - B ≠ B - A; in fact A - B = -(B - A)',
        hasTrap: true,
        trapNote: 'Direction flips by 180° when reversing subtraction order'
      }
    ]
  },
  {
    id: 'c3_4',
    code: '03.4',
    title: 'Polygon Law & Equilibrium',
    shortCue: 'Multiple Vector Summation in Closed Loop',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'To add n vectors, place them head-to-tail sequentially. The closing side from the first tail to the last head is the net resultant. If the polygon closes on itself, net sum is zero.',
      formula: '\\vec{R} = \\sum_{i=1}^n \\vec{A}_i, \\quad \\sum_{i=1}^n \\vec{F}_i = \\vec{0} \\implies \\text{Equilibrium}',
      formulaLabel: 'Polygon Law of Vectors',
      example: 'Three coplanar forces of 3 N, 4 N, and 5 N form a closed 3-4-5 right triangle, maintaining a particle in static equilibrium.',
      examTrap: 'What is the minimum number of unequal coplanar vectors that can sum to zero? Exactly 3 (triangle inequality must be satisfied).',
      recallQuestion: 'What is the minimum number of coplanar, non-zero vectors with unequal magnitudes that can yield a zero resultant?',
      recallAnswer: 'Minimum 3 vectors (such that the largest magnitude is less than or equal to the sum of the other two).',
      isHighYield: true
    },
    children: [
      {
        id: 'c3_4_a',
        name: 'Closed Polygon Equilibrium',
        memoryCue: 'Tail meets head of last vector → net vector is zero',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 04: RESOLUTION OF VECTORS ─────────────────────────────────────── */

const MODULE_4_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c4_1',
    code: '04.1',
    title: 'Rectangular Cartesian Components',
    shortCue: 'Ax = A cos θ, Ay = A sin θ',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Any 2D vector can be uniquely decomposed into two mutually perpendicular projections along the x and y axes.',
      formula: 'A_x = A\\cos\\theta, \\quad A_y = A\\sin\\theta, \\quad (\\theta \\text{ measured from } +x\\text{-axis})',
      formulaLabel: 'Orthogonal 2D Components',
      example: 'A velocity of 20 m/s at 30° to the horizontal resolves into vx = 20 cos 30° = 17.32 m/s and vy = 20 sin 30° = 10 m/s.',
      examTrap: 'Always check which axis the angle θ is measured from! If θ is measured with the vertical (y-axis), then Ay = A cos θ and Ax = A sin θ.',
      recallQuestion: 'If a vector of magnitude 10 N makes an angle of 60° with the vertical y-axis, what are its horizontal and vertical components?',
      recallAnswer: 'Horizontal component Ax = 10 sin 60° = 5√3 N (~8.66 N); Vertical component Ay = 10 cos 60° = 5 N.',
      isHighYield: true,
      specialType: 'vector_resolution'
    },
    children: [
      {
        id: 'c4_1_a',
        name: 'Angle Reference Convention',
        memoryCue: 'Component adjacent to angle gets cos θ; component opposite gets sin θ',
        hasTrap: true,
        trapNote: 'Do not blindly assign cos to x; cos always goes to adjacent side'
      }
    ]
  },
  {
    id: 'c4_2',
    code: '04.2',
    title: 'Magnitude & Direction Reconstruction',
    shortCue: 'A = √(Ax² + Ay²), θ = atan2(Ay, Ax)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Given components Ax and Ay, vector magnitude is obtained via the Pythagorean theorem, and orientation via 4-quadrant trigonometry.',
      formula: 'A = |\\vec{A}| = \\sqrt{A_x^2 + A_y^2}, \\quad \\tan\\theta = \\frac{A_y}{A_x}',
      formulaLabel: 'Reconstruction from Components',
      example: 'If Ax = -3 and Ay = +4, then A = √((-3)² + 4²) = 5. Since x < 0 and y > 0, θ is in Quadrant II: θ = 180° - 53° = 127°.',
      examTrap: 'Simple arctan(Ay/Ax) on a calculator gives -53° for both (-3, 4) and (3, -4). Always inspect the signs of Ax and Ay to locate the correct quadrant!',
      recallQuestion: 'A vector has components Ax = -4 m and Ay = -4 m. What is its magnitude and direction angle relative to +x?',
      recallAnswer: 'Magnitude = 4√2 m (~5.66 m); Quadrant III angle = 180° + 45° = 225° (or -135°).',
      isHighYield: true
    },
    children: [
      {
        id: 'c4_2_a',
        name: '4-Quadrant ArcTan Logic',
        memoryCue: 'Q1: θ, Q2: 180°-θ, Q3: 180°+θ, Q4: 360°-θ',
        hasTrap: true,
        trapNote: 'Signs of Ax and Ay determine the actual physical direction'
      }
    ]
  },
  {
    id: 'c4_3',
    code: '04.3',
    title: 'Cartesian Unit Vector Expansion',
    shortCue: 'A = Axî + Ayĵ',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Every planar vector is expressible as a linear combination of the standard orthonormal basis vectors î and ĵ.',
      formula: '\\vec{A} = A_x\\hat{i} + A_y\\hat{j}, \\quad \\hat{i} \\cdot \\hat{i} = \\hat{j} \\cdot \\hat{j} = 1, \\quad \\hat{i} \\cdot \\hat{j} = 0',
      formulaLabel: 'Basis Vector Expansion',
      example: 'Position r(t) = 3tî + 4t²ĵ m. At t = 2 s, r = 6î + 16ĵ m.',
      examTrap: 'Basis vectors î and ĵ have fixed spatial directions, so their time derivatives in Cartesian frames are zero: dî/dt = 0, dĵ/dt = 0.',
      recallQuestion: 'What are the time derivatives of Cartesian unit vectors î and ĵ in a stationary reference frame?',
      recallAnswer: 'Zero (dî/dt = 0, dĵ/dt = 0) because Cartesian unit vectors have constant magnitude (1) and fixed directions.',
      isHighYield: false
    },
    children: [
      {
        id: 'c4_3_a',
        name: 'Orthonormality Property',
        memoryCue: 'Orthogonal (perpendicular) and normalized to unit length',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c4_4',
    code: '04.4',
    title: '3D Resolution & Direction Cosines',
    shortCue: 'cos²α + cos²β + cos²γ = 1',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'In 3D space, vector A makes angles α, β, γ with the x, y, z axes. Their cosines l, m, n are called direction cosines.',
      formula: 'l = \\cos\\alpha = \\frac{A_x}{A}, \\; m = \\cos\\beta = \\frac{A_y}{A}, \\; n = \\cos\\gamma = \\frac{A_z}{A} \\implies l^2 + m^2 + n^2 = 1',
      formulaLabel: 'Direction Cosine Identity',
      example: 'If a vector makes 60° with x-axis and 60° with y-axis, then cos² 60° + cos² 60° + cos² γ = 1/4 + 1/4 + cos² γ = 1, so cos γ = 1/√2 (γ = 45°).',
      examTrap: 'Remember that sin²α + sin²β + sin²γ = 2 (derived from 3 - (cos²α + cos²β + cos²γ) = 3 - 1 = 2).',
      recallQuestion: 'What is the value of sin²α + sin²β + sin²γ for any 3D vector?',
      recallAnswer: '2, because (1 - cos²α) + (1 - cos²β) + (1 - cos²γ) = 3 - (l² + m² + n²) = 3 - 1 = 2.',
      isHighYield: true
    },
    children: [
      {
        id: 'c4_4_a',
        name: 'Direction Sines Sum to 2',
        memoryCue: 'sin²α + sin²β + sin²γ = 2',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 05: VECTOR ADDITION — ANALYTICAL METHOD ───────────────────────── */

const MODULE_5_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c5_1',
    code: '05.1',
    title: 'Component-Wise Algebraic Addition',
    shortCue: 'Rx = Ax + Bx, Ry = Ay + By',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Vector addition reduces to independent scalar arithmetic along each orthogonal Cartesian coordinate axis.',
      formula: '\\vec{R} = \\vec{A} + \\vec{B} = (A_x + B_x)\\hat{i} + (A_y + B_y)\\hat{j}',
      formulaLabel: 'Component Summation Rule',
      example: 'Adding A = 3î - 2ĵ and B = -1î + 5ĵ yields R = (3 - 1)î + (-2 + 5)ĵ = 2î + 3ĵ.',
      examTrap: 'Never add x-components to y-components! Orthogonal directions are mutually decoupled.',
      recallQuestion: 'If A = 4î + 3ĵ and B = -4î + 3ĵ, what is the resultant R and its direction?',
      recallAnswer: 'R = 0î + 6ĵ = 6ĵ (magnitude 6 units pointing purely along the positive y-axis).',
      isHighYield: false
    },
    children: [
      {
        id: 'c5_1_a',
        name: 'N-Vector Component Table',
        memoryCue: 'Sum all x-projections, sum all y-projections, combine via Pythagoras',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c5_2',
    code: '05.2',
    title: 'Resultant Magnitude Law',
    shortCue: 'R = √(A² + B² + 2AB cos θ)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'The magnitude of the resultant of two vectors of magnitudes A and B inclined at angle θ is given by the cosine law.',
      formula: 'R = |\\vec{A} + \\vec{B}| = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}',
      formulaLabel: 'Analytical Resultant Formula',
      example: 'If two equal forces F act at 120°, R = √(F² + F² + 2F² cos 120°) = √(2F² - F²) = F (resultant equals the individual force).',
      examTrap: 'θ is the angle between vectors when placed tail-to-tail. If placed head-to-tail, the interior angle is (180° - θ).',
      recallQuestion: 'At what angle θ between two equal vectors of magnitude F is their resultant also equal to F?',
      recallAnswer: 'θ = 120°, because cos 120° = -1/2, making R = √(F² + F² - F²) = F.',
      isHighYield: true,
      specialType: 'vector_addition'
    },
    children: [
      {
        id: 'c5_2_a',
        name: 'Equal Vectors Special Case',
        formulaLatex: 'R = 2F\\cos(\\theta/2)',
        memoryCue: 'Resultant of two equal magnitudes F bisects the angle θ',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c5_3',
    code: '05.3',
    title: 'Resultant Direction Angle α',
    shortCue: 'tan α = (B sin θ) / (A + B cos θ)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'The angle α made by the resultant R with vector A depends on both magnitudes and the mutual angle θ.',
      formula: '\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}',
      formulaLabel: 'Resultant Orientation Formula',
      example: 'If A = B, tan α = (A sin θ)/(A + A cos θ) = sin θ / (1 + cos θ) = tan(θ/2), so α = θ/2 (exact angle bisection).',
      examTrap: 'If the denominator A + B cos θ = 0, α = 90°, meaning the resultant is perpendicular to vector A.',
      recallQuestion: 'What is the condition on magnitudes A, B and angle θ such that the resultant R is perpendicular to vector A?',
      recallAnswer: 'A + B cos θ = 0, which requires cos θ = -A/B (meaning B > A and θ must be obtuse).',
      isHighYield: true
    },
    children: [
      {
        id: 'c5_3_a',
        name: 'Perpendicular Resultant',
        memoryCue: 'cos θ = -A/B → Resultant is perpendicular to smaller vector A',
        hasTrap: true,
        trapNote: 'Only possible if B > A since |cos θ| ≤ 1'
      }
    ]
  },
  {
    id: 'c5_4',
    code: '05.4',
    title: 'Extreme Angle Cases',
    shortCue: '0°: A+B, 180°: |A-B|, 90°: √(A²+B²)',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'The resultant magnitude is bounded between minimum |A - B| (at 180°) and maximum (A + B) (at 0°).',
      formula: '|A - B| \\le R \\le (A + B), \\quad \\theta = 90^\\circ \\implies R = \\sqrt{A^2 + B^2}',
      formulaLabel: 'Resultant Bounds',
      example: 'For vectors of 7 N and 5 N, possible resultant magnitudes range continuously from 2 N to 12 N.',
      examTrap: 'A set of forces can maintain equilibrium only if the largest force is ≤ the sum of all remaining forces.',
      recallQuestion: 'Can three forces of magnitudes 3 N, 5 N, and 9 N be in equilibrium?',
      recallAnswer: 'No, because 3 + 5 = 8 N < 9 N; they cannot form a closed triangle, so net force cannot be zero.',
      isHighYield: true
    },
    children: [
      {
        id: 'c5_4_a',
        name: 'Triangle Inequality Test',
        memoryCue: 'Largest side ≤ Sum of two smaller sides',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 06: MOTION IN A PLANE ─────────────────────────────────────────── */

const MODULE_6_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c6_1',
    code: '06.1',
    title: 'Position Vector in 2D Space',
    shortCue: 'r(t) = x(t)î + y(t)ĵ',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Planar motion is specified parametrically by coordinates x(t) and y(t) as independent functions of time.',
      formula: '\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}, \\quad |\\vec{r}(t)| = \\sqrt{x(t)^2 + y(t)^2}',
      formulaLabel: 'Parametric Planar Position',
      example: 'A particle moves with x = 3t and y = 4t - 5t². At t = 1 s, r = 3î - 1ĵ m.',
      examTrap: 'The trajectory equation y = f(x) is obtained by eliminating time t between x(t) and y(t).',
      recallQuestion: 'How do you obtain the Cartesian trajectory equation y(x) from parametric expressions x(t) and y(t)?',
      recallAnswer: 'Solve for t in terms of x from x(t), and substitute that expression for t into y(t).',
      isHighYield: false
    },
    children: [
      {
        id: 'c6_1_a',
        name: 'Parametric Trajectory Elimination',
        memoryCue: 'x(t) → t(x) → y(t(x)) yields the geometric path in xy plane',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c6_2',
    code: '06.2',
    title: 'Average & Instantaneous Velocity',
    shortCue: 'v = dr/dt = vxî + vyĵ',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Instantaneous velocity is the time derivative of the position vector; its components are the rates of change of x and y coordinates.',
      formula: '\\vec{v} = \\lim_{\\Delta t \\to 0} \\frac{\\Delta\\vec{r}}{\\Delta t} = \\frac{d\\vec{r}}{dt} = \\frac{dx}{dt}\\hat{i} + \\frac{dy}{dt}\\hat{j} = v_x\\hat{i} + v_y\\hat{j}',
      formulaLabel: '2D Velocity Vector',
      example: 'If r = (2t²)î + (3t)ĵ, then v = dr/dt = (4t)î + 3ĵ. At t = 1 s, v = 4î + 3ĵ m/s with speed |v| = 5 m/s.',
      examTrap: 'Speed is the magnitude of velocity: v = √(vx² + vy²). It is NOT equal to d|r|/dt (rate of change of distance from origin)!',
      recallQuestion: 'Why is instantaneous speed |v| generally not equal to d|r|/dt?',
      recallAnswer: 'Because d|r|/dt measures only how fast the distance from origin changes (radial speed), ignoring tangential movement.',
      isHighYield: true
    },
    children: [
      {
        id: 'c6_2_a',
        name: 'Instantaneous Speed Formula',
        formulaLatex: 'v = |\\vec{v}| = \\sqrt{v_x^2 + v_y^2}',
        memoryCue: 'Scalar speed is magnitude of velocity vector',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c6_3',
    code: '06.3',
    title: 'Velocity Direction & Path Tangency',
    shortCue: 'Velocity is Always Tangent to Trajectory',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'The direction of velocity at any point on a curved path is along the tangent to the path at that point in the direction of motion.',
      formula: '\\tan\\theta = \\frac{v_y}{v_x} = \\frac{dy/dt}{dx/dt} = \\frac{dy}{dx}',
      formulaLabel: 'Trajectory Slope Equals Velocity Angle',
      example: 'Water droplets flying off a rotating bicycle tire leave along the tangent to the tire circumference.',
      examTrap: 'While velocity is always strictly tangent to the path, acceleration is generally NOT tangent to the path!',
      recallQuestion: 'What is the relationship between the slope of the trajectory dy/dx and the velocity components vx and vy?',
      recallAnswer: 'dy/dx = (dy/dt) / (dx/dt) = vy / vx = tan θ, proving velocity vector is everywhere tangent to the trajectory curve.',
      isHighYield: true
    },
    children: [
      {
        id: 'c6_3_a',
        name: 'Instantaneous Heading Angle',
        memoryCue: 'θ = arctan(vy/vx) gives instantaneous travel direction',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c6_4',
    code: '06.4',
    title: '2D Acceleration & Curvature Decomposition',
    shortCue: 'a = at t̂ + an n̂ = (dv/dt) t̂ + (v²/ρ) n̂',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Acceleration in 2D curves decomposes into a tangential component changing speed and a normal (centripetal) component bending direction.',
      formula: '\\vec{a} = \\frac{d\\vec{v}}{dt} = a_x\\hat{i} + a_y\\hat{j} = \\frac{dv}{dt}\\hat{t} + \\frac{v^2}{\\rho}\\hat{n}',
      formulaLabel: 'Tangential & Normal Acceleration',
      example: 'In uniform circular motion, speed is constant so at = 0, leaving pure normal acceleration an = v²/r directed towards center.',
      examTrap: 'Acceleration points towards the concave (inner) side of the curved path, NEVER towards the convex side.',
      recallQuestion: 'If a particle moves with constant speed along a curved path, is its acceleration zero?',
      recallAnswer: 'No! Although tangential acceleration is zero (dv/dt = 0), normal acceleration an = v²/ρ is non-zero due to changing direction.',
      isHighYield: true
    },
    children: [
      {
        id: 'c6_4_a',
        name: 'Tangential vs Normal Roles',
        memoryCue: 'Tangential changes speed; Normal bends direction',
        hasTrap: true,
        trapNote: 'Direction of acceleration always leans towards inner curvature'
      }
    ]
  }
];

/* ── MODULE 07: MOTION IN A PLANE WITH CONSTANT ACCELERATION ──────────────── */

const MODULE_7_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c7_1',
    code: '07.1',
    title: 'Orthogonal Motion Independence',
    shortCue: 'x and y Motions are Completely Decoupled',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'A two-dimensional motion can be treated as two separate, simultaneous, and independent one-dimensional motions with constant acceleration along perpendicular directions.',
      formula: 'a_x = \\text{const}, \\quad a_y = \\text{const} \\implies x(t) \\perp y(t)',
      formulaLabel: 'Galileo\'s Principle of Superposition',
      example: 'A bullet dropped vertically and a bullet fired horizontally from the same height hit flat ground at the exact same instant (neglecting air resistance).',
      examTrap: 'The only common variable connecting the two independent orthogonal motions is time t.',
      recallQuestion: 'Why does horizontal velocity of a projectile remain unchanged throughout flight under ideal gravity?',
      recallAnswer: 'Because gravity acts purely in the vertical direction (ay = -g, ax = 0); perpendicular force produces zero horizontal acceleration.',
      isHighYield: true
    },
    children: [
      {
        id: 'c7_1_a',
        name: 'Time as Sole Coupling Parameter',
        memoryCue: 'Solve for time in one axis, plug into the other axis',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c7_2',
    code: '07.2',
    title: '2D Velocity Vector Equation',
    shortCue: 'v = u + at → vx = ux + axt, vy = uy + ayt',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Velocity at time t is obtained by vector addition of initial velocity u and acceleration vector multiplied by time.',
      formula: '\\vec{v}(t) = \\vec{u} + \\vec{a}t = (u_x + a_x t)\\hat{i} + (u_y + a_y t)\\hat{j}',
      formulaLabel: '2D Velocity-Time Relation',
      example: 'Initial velocity u = 3î m/s and constant acceleration a = 2ĵ m/s² gives velocity v(2) = 3î + 4ĵ m/s with speed 5 m/s.',
      examTrap: 'Valid ONLY when acceleration vector a is strictly constant in both magnitude and direction!',
      recallQuestion: 'Under what physical condition is the vector equation v = u + at valid in 2D?',
      recallAnswer: 'Only when acceleration vector a is constant in both magnitude and spatial direction throughout the motion.',
      isHighYield: false
    },
    children: [
      {
        id: 'c7_2_a',
        name: 'Scalar Component Form',
        formulaLatex: 'v_x = u_x + a_x t, \\quad v_y = u_y + a_y t',
        memoryCue: 'Separate linear equations in time for each coordinate',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c7_3',
    code: '07.3',
    title: '2D Displacement Vector Equation',
    shortCue: 'r(t) = r₀ + ut + ½at²',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Displacement in 2D is the vector sum of initial position, linear velocity displacement, and quadratic acceleration displacement.',
      formula: '\\vec{r}(t) = \\vec{r}_0 + \\vec{u}t + \\frac{1}{2}\\vec{a}t^2 = \\left(x_0 + u_x t + \\frac{1}{2}a_x t^2\\right)\\hat{i} + \\left(y_0 + u_y t + \\frac{1}{2}a_y t^2\\right)\\hat{j}',
      formulaLabel: '2D Position-Time Relation',
      example: 'Dropping a stone from a moving train: stone moves with constant horizontal train speed while accelerating downward under gravity.',
      examTrap: 'Do not forget that both u and a are vectors; their relative angle determines whether the path is a straight line or a parabola.',
      recallQuestion: 'If acceleration a is parallel or anti-parallel to initial velocity u in 2D, what is the shape of the trajectory?',
      recallAnswer: 'A straight line, because there is no normal acceleration to bend the velocity direction.',
      isHighYield: true
    },
    children: [
      {
        id: 'c7_3_a',
        name: 'Straight Line Condition',
        memoryCue: 'u × a = 0 (collinear) → 1D straight line trajectory in 2D plane',
        hasTrap: false
      },
      {
        id: 'c7_3_b',
        name: 'Parabolic Condition',
        memoryCue: 'u not parallel to constant a → Parabolic trajectory',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c7_4',
    code: '07.4',
    title: 'Cartesian Path Equation by Eliminating t',
    shortCue: 'Parabola in General Coordinates',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Whenever acceleration is constant and not parallel to initial velocity, the trajectory is always a parabola.',
      formula: 'x = u_x t \\implies t = \\frac{x}{u_x} \\implies y = u_y\\left(\\frac{x}{u_x}\\right) + \\frac{1}{2}a_y\\left(\\frac{x}{u_x}\\right)^2',
      formulaLabel: 'Geometric Path Derivation',
      example: 'When ax = 0 and ay = -g, this directly yields the classic projectile parabola y = x tan θ - gx²/(2u² cos²θ).',
      examTrap: 'If acceleration varies with time or position, the trajectory is generally non-parabolic (e.g., elliptical or cubic).',
      recallQuestion: 'What geometric curve describes the motion of a particle subjected to a constant force not aligned with initial velocity?',
      recallAnswer: 'A parabola, with its symmetry axis parallel to the direction of the constant force.',
      isHighYield: true
    },
    children: [
      {
        id: 'c7_4_a',
        name: 'Symmetry Axis Alignment',
        memoryCue: 'Parabola axis always points along the direction of net acceleration vector',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 08: PROJECTILE MOTION ─────────────────────────────────────────── */

const MODULE_8_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c8_1',
    code: '08.1',
    title: 'Kinematic Splitting of Projectile',
    shortCue: 'ax = 0 (Uniform), ay = -g (Constant Accel)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'A projectile is any object thrown into space with initial velocity that moves purely under the influence of gravity (neglecting air resistance).',
      formula: 'u_x = u\\cos\\theta, \\; a_x = 0 \\implies v_x = u\\cos\\theta; \\quad u_y = u\\sin\\theta, \\; a_y = -g \\implies v_y = u\\sin\\theta - gt',
      formulaLabel: 'Decoupled Projectile Equations',
      example: 'At the highest point of flight, vy = 0, but vx = u cos θ remains unchanged, so velocity is NOT zero!',
      examTrap: 'At the apex, velocity is minimum (u cos θ), NOT zero! Kinetic energy at the highest point is K_top = 1/2 m u² cos²θ = K₀ cos²θ.',
      recallQuestion: 'What is the speed and acceleration of a projectile at the peak of its trajectory?',
      recallAnswer: 'Speed is u cos θ (purely horizontal); acceleration is g directed vertically downward (perpendicular to velocity).',
      isHighYield: true,
      specialType: 'projectile_trajectory'
    },
    children: [
      {
        id: 'c8_1_a',
        name: 'Apex Speed & KE',
        formulaLatex: 'v_{\\text{top}} = u\\cos\\theta, \\quad K_{\\text{top}} = K_0\\cos^2\\theta',
        memoryCue: 'Minimum speed occurs at the apex; never drops to zero unless θ = 90°',
        hasTrap: true,
        trapNote: 'Do not confuse with vertical 1D throw where apex speed is zero'
      }
    ]
  },
  {
    id: 'c8_2',
    code: '08.2',
    title: 'Parabolic Trajectory Equation',
    shortCue: 'y = x tan θ - gx² / (2u² cos²θ) = x tan θ (1 - x/R)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'The mathematical equation of the projectile trajectory in terms of launch angle θ and range R.',
      formula: 'y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)',
      formulaLabel: 'Trajectory Equation & Range Factored Form',
      example: 'If y = √3 x - 5x², comparing with y = x tan θ (1 - x/R) immediately gives tan θ = √3 (θ = 60°) and range R = √3/5 m.',
      examTrap: 'The factored form y = x tan θ (1 - x/R) is the ultimate IISER/JEE shortcut for rapid problem solving.',
      recallQuestion: 'From the trajectory equation y = ax - bx², how do you quickly find the launch angle and horizontal range?',
      recallAnswer: 'Launch angle tan θ = a; Horizontal range R = a/b (since at y = 0, x = a/b).',
      isHighYield: true,
      specialType: 'projectile_trajectory'
    },
    children: [
      {
        id: 'c8_2_a',
        name: 'Range-Factored Shortcut',
        formulaLatex: 'y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)',
        memoryCue: 'Directly relates coordinates (x, y) to range R and launch angle θ',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c8_3',
    code: '08.3',
    title: 'Time of Flight (T)',
    shortCue: 'T = (2u sin θ) / g = 2uy / g',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Total time the projectile remains in the air between launch and landing on level ground.',
      formula: 'T = \\frac{2u\\sin\\theta}{g} = \\frac{2u_y}{g}, \\quad t_{\\text{up}} = t_{\\text{down}} = \\frac{u\\sin\\theta}{g} = \\frac{T}{2}',
      formulaLabel: 'Time of Flight Formula',
      example: 'Launching at 20 m/s at 30° gives uy = 10 m/s; with g = 10 m/s², T = 2(10)/10 = 2.0 s.',
      examTrap: 'Time of flight depends SOLELY on the vertical component uy and gravity g; it is completely independent of horizontal speed ux!',
      recallQuestion: 'Two projectiles are launched with different horizontal speeds but reach the exact same maximum height. How do their times of flight compare?',
      recallAnswer: 'Their times of flight are identical, because T = 2√(2H/g), which depends solely on max height H (or uy).',
      isHighYield: true
    },
    children: [
      {
        id: 'c8_3_a',
        name: 'Time of Ascent & Descent',
        memoryCue: 'Symmetric flight: time to rise equals time to fall (t_up = T/2)',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c8_4',
    code: '08.4',
    title: 'Maximum Height (H)',
    shortCue: 'H = (u² sin²θ) / (2g) = uy² / (2g)',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'The greatest vertical elevation attained above the horizontal launch plane, occurring when vy = 0.',
      formula: 'H = \\frac{u^2\\sin^2\\theta}{2g} = \\frac{u_y^2}{2g}',
      formulaLabel: 'Maximum Height Formula',
      example: 'At θ = 90° (vertical throw), H_max = u²/(2g). At θ = 45°, H = u²/(4g) = R_max / 4.',
      examTrap: 'At maximum range (θ = 45°), maximum height is exactly one-quarter of the range: H = R/4.',
      recallQuestion: 'What is the ratio of maximum height to horizontal range when launched at θ = 45°?',
      recallAnswer: 'H / R = (tan 45°) / 4 = 1/4, so H = R / 4.',
      isHighYield: true
    },
    children: [
      {
        id: 'c8_4_a',
        name: 'Height-Range Ratio Identity',
        formulaLatex: '\\frac{H}{R} = \\frac{\\tan\\theta}{4} \\implies R\\tan\\theta = 4H',
        memoryCue: 'Golden ratio: R tan θ = 4H holds for any launch angle',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c8_5',
    code: '08.5',
    title: 'Horizontal Range & Complementary Angles',
    shortCue: 'R = (u² sin 2θ)/g; Equal Range for θ and (90° - θ)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Horizontal distance traversed before landing. Maximum range occurs at 45°. Angles θ and (90° - θ) yield identical ranges.',
      formula: 'R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2u_x u_y}{g}, \\quad R_{\\text{max}} = \\frac{u^2}{g} \\;(\\theta = 45^\\circ)',
      formulaLabel: 'Horizontal Range Formula',
      example: 'Angles 30° and 60° produce the same range, but the 60° trajectory achieves 3× the maximum height of the 30° trajectory.',
      examTrap: 'While ranges are identical for complementary angles θ and (90°-θ), times of flight and heights differ: T₁/T₂ = tan θ and H₁/H₂ = tan²θ.',
      recallQuestion: 'For two complementary launch angles θ and (90° - θ) with identical launch speed, what is the product of their times of flight T₁ T₂?',
      recallAnswer: 'T₁ T₂ = (2/g) R, directly proportional to the horizontal range R.',
      isHighYield: true,
      specialType: 'projectile_angles'
    },
    children: [
      {
        id: 'c8_5_a',
        name: 'Complementary Angle Product Laws',
        formulaLatex: 'T_1 T_2 = \\frac{2R}{g}, \\quad R = 4\\sqrt{H_1 H_2}',
        memoryCue: 'R = 4√(H₁ H₂) is a classic high-yield IISER/JEE relation',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c8_6',
    code: '08.6',
    title: 'Horizontal Launch from Height h',
    shortCue: 't = √(2h/g), R = u√(2h/g)',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Projecting an object horizontally (θ = 0°) from a cliff of height h creates half of a full symmetric parabola.',
      formula: 't = \\sqrt{\\frac{2h}{g}}, \\quad R = u\\sqrt{\\frac{2h}{g}}, \\quad v_{\\text{impact}} = \\sqrt{u^2 + 2gh}',
      formulaLabel: 'Horizontal Cliff Launch',
      example: 'An airplane flying horizontally at 100 m/s at altitude 500 m drops a package: time to hit ground is √(2×500/10) = 10 s, landing 1000 m ahead.',
      examTrap: 'The time to fall from height h is completely independent of horizontal speed u; a dropped ball and a horizontally projected ball hit at the exact same instant.',
      recallQuestion: 'A bullet is fired horizontally from a rifle while a casing is dropped simultaneously from the same height. Which hits the ground first?',
      recallAnswer: 'Both hit the ground simultaneously, because vertical motion is completely decoupled from horizontal speed (both fall under ay = -g with uy = 0).',
      isHighYield: true,
      specialType: 'horizontal_projection'
    },
    children: [
      {
        id: 'c8_6_a',
        name: 'Impact Velocity Vector',
        formulaLatex: 'v = \\sqrt{u^2 + 2gh}, \\quad \\tan\\beta = \\frac{\\sqrt{2gh}}{u}',
        memoryCue: 'vx remains u; vy grows to √(2gh) via free fall',
        hasTrap: false
      }
    ]
  }
];

/* ── MODULE 09: UNIFORM CIRCULAR MOTION ───────────────────────────────────── */

const MODULE_9_CONCEPTS: ConceptSubNode[] = [
  {
    id: 'c9_1',
    code: '09.1',
    title: 'Angular Kinematics: θ, ω, T, ν',
    shortCue: 'ω = dθ/dt = 2π/T = 2πν',
    hasFormula: true,
    hasTrap: false,
    detail: {
      keyIdea: 'Rotational motion around a circular orbit is characterized by angular displacement θ (radians) and angular velocity ω (rad/s).',
      formula: '\\omega = \\frac{d\\theta}{dt} = \\frac{2\\pi}{T} = 2\\pi\\nu, \\quad [\\omega] = \\text{rad/s} = [T^{-1}]',
      formulaLabel: 'Angular Velocity & Period',
      example: 'The second hand of a clock completes 2π rad in 60 s, giving ω = 2π/60 = π/30 rad/s (~0.105 rad/s).',
      examTrap: 'Radian is a dimensionless supplementary unit; the dimensional formula for angular velocity ω is simply [T⁻¹].',
      recallQuestion: 'What is the angular speed of the hour hand of a standard 12-hour analog clock?',
      recallAnswer: 'ω = 2π / (12 × 3600 s) = 2π / 43200 = π / 21600 rad/s (~1.45 × 10⁻⁴ rad/s).',
      isHighYield: false
    },
    children: [
      {
        id: 'c9_1_a',
        name: 'Clock Hands Angular Speeds',
        memoryCue: 'Second: π/30 rad/s; Minute: π/1800 rad/s; Hour: π/21600 rad/s',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c9_2',
    code: '09.2',
    title: 'Linear vs Angular Speed Relation',
    shortCue: 'v = ωr (Vector: v = ω × r)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Linear tangential speed v along the circular perimeter is directly proportional to radius r and angular speed ω.',
      formula: 'v = \\omega r, \\quad \\vec{v} = \\vec{\\omega} \\times \\vec{r}',
      formulaLabel: 'Tangential Velocity Formula',
      example: 'On a rotating merry-go-round, a child twice as far from the center moves with twice the tangential speed (v = ωr).',
      examTrap: 'In vector cross product form, v = ω × r. Writing r × ω gives the wrong direction (opposite sign)!',
      recallQuestion: 'Two points A and B on a rigid rotating disc are at distances r and 2r from the center. What is the ratio of their linear speeds v_A / v_B?',
      recallAnswer: '1 / 2, because linear speed v = ωr is proportional to radius for rigid body rotation with identical ω.',
      isHighYield: true
    },
    children: [
      {
        id: 'c9_2_a',
        name: 'Vector Cross Product Form',
        formulaLatex: '\\vec{v} = \\vec{\\omega} \\times \\vec{r} \\quad (\\vec{v} \\perp \\vec{\\omega}, \\vec{v} \\perp \\vec{r})',
        memoryCue: 'Right-hand rule: fingers curl with rotation, thumb gives ω axis',
        hasTrap: false
      }
    ]
  },
  {
    id: 'c9_3',
    code: '09.3',
    title: 'Centripetal Acceleration (ac)',
    shortCue: 'ac = v²/r = ω²r = 4π²r/T² (Radially Inward)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'In uniform circular motion, speed is constant but velocity direction continuously turns, demanding an acceleration strictly directed toward the center.',
      formula: 'a_c = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}, \\quad \\vec{a}_c = -\\omega^2\\vec{r} = -\\frac{v^2}{r}\\hat{r}',
      formulaLabel: 'Centripetal Acceleration Formula',
      example: 'A car rounding a curve of radius 50 m at 10 m/s experiences centripetal acceleration ac = 10²/50 = 2 m/s² inward.',
      examTrap: 'Centripetal acceleration has constant magnitude in UCM, but its vector direction rotates continuously, so vector ac is NOT constant!',
      recallQuestion: 'In uniform circular motion, is the acceleration vector constant?',
      recallAnswer: 'No! The magnitude is constant (v²/r), but the vector direction changes continuously as it always points toward the moving center.',
      isHighYield: true,
      specialType: 'circular_orbit'
    },
    children: [
      {
        id: 'c9_3_a',
        name: 'Centripetal Force Law',
        formulaLatex: 'F_c = m a_c = \\frac{m v^2}{r} = m \\omega^2 r',
        memoryCue: 'Centripetal force is not a new physical force; tension, gravity, or friction provides it',
        hasTrap: true,
        trapNote: 'Centripetal force is a kinematic role fulfilled by real forces'
      }
    ]
  },
  {
    id: 'c9_4',
    code: '09.4',
    title: 'Perpendicularity & Non-Uniform Preview',
    shortCue: 'v ⊥ r, ac ⊥ v → Zero Work Done (W = 0)',
    hasFormula: true,
    hasTrap: true,
    detail: {
      keyIdea: 'Since centripetal acceleration is strictly perpendicular to velocity at every instant, centripetal force does zero work: power P = F · v = 0.',
      formula: '\\vec{v} \\cdot \\vec{a}_c = 0 \\implies P = \\vec{F}_c \\cdot \\vec{v} = 0 \\implies W = \\Delta K = 0',
      formulaLabel: 'Zero Work & Kinetic Energy Invariance',
      example: 'The Earth orbiting the Sun in an ideal circular orbit experiences zero net work from gravitational centripetal attraction.',
      examTrap: 'In non-uniform circular motion, net acceleration is anet = √(ac² + at²), where tangential acceleration at = dv/dt changes speed.',
      recallQuestion: 'How much work is done by the centripetal force on an object during one half-revolution of uniform circular motion?',
      recallAnswer: 'Zero work, because the force is everywhere perpendicular to instantaneous displacement (F · dr = 0 at every point).',
      isHighYield: true
    },
    children: [
      {
        id: 'c9_4_a',
        name: 'Non-Uniform Net Acceleration',
        formulaLatex: 'a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2} = \\sqrt{\\left(\\frac{v^2}{r}\\right)^2 + \\left(\\frac{dv}{dt}\\right)^2}',
        memoryCue: 'ac changes direction; at changes speed',
        hasTrap: false
      }
    ]
  }
];

/* ── ALL 9 MODULES MASTER LIST ────────────────────────────────────────────── */

export const CONCEPT_MODULES: ConceptModuleData[] = [
  {
    id: 'm1',
    moduleIndex: 0,
    moduleNumber: 1,
    streamId: 'stream_a',
    title: 'Scalars and Vectors',
    shortTitle: 'Scalars & Vectors',
    conceptCue: 'Directionless magnitudes vs directed quantities obeying vector algebra',
    color: 'cyan',
    iconName: 'Compass',
    outgoingProposition: {
      targetModuleId: 'm2',
      label: 'scaled by scalar factor λ',
      description: 'Multiplying vectors by real numbers scales magnitude and inverts direction'
    },
    concepts: MODULE_1_CONCEPTS
  },
  {
    id: 'm2',
    moduleIndex: 1,
    moduleNumber: 2,
    streamId: 'stream_a',
    title: 'Multiplication of Vectors by Real Numbers',
    shortTitle: 'Scalar Multiplication',
    conceptCue: 'Scaling magnitude and inverting direction via real scalar factor λ',
    color: 'violet',
    iconName: 'Sigma',
    outgoingProposition: {
      targetModuleId: 'm3',
      label: 'combined geometrically',
      description: 'Triangle and parallelogram geometric methods for vector addition and subtraction'
    },
    concepts: MODULE_2_CONCEPTS
  },
  {
    id: 'm3',
    moduleIndex: 2,
    moduleNumber: 3,
    streamId: 'stream_a',
    title: 'Addition & Subtraction — Graphical Method',
    shortTitle: 'Graphical Vectors',
    conceptCue: 'Head-to-tail triangle law, parallelogram law, and polygon equilibrium',
    color: 'emerald',
    iconName: 'GitBranch',
    outgoingProposition: {
      targetModuleId: 'm4',
      label: 'decomposed into components',
      description: 'Orthogonal decomposition onto Cartesian axes Ax = A cos θ, Ay = A sin θ'
    },
    concepts: MODULE_3_CONCEPTS
  },
  {
    id: 'm4',
    moduleIndex: 3,
    moduleNumber: 4,
    streamId: 'stream_a',
    title: 'Resolution of Vectors',
    shortCue: 'Orthogonal Cartesian Projections',
    conceptCue: 'Decomposing vectors into orthogonal Cartesian basis components',
    color: 'cyan',
    iconName: 'Split',
    outgoingProposition: {
      targetModuleId: 'm5',
      label: 'added algebraically',
      description: 'Component-wise analytical summation and cosine resultant magnitude'
    },
    concepts: MODULE_4_CONCEPTS
  },
  {
    id: 'm5',
    moduleIndex: 4,
    moduleNumber: 5,
    streamId: 'stream_a',
    title: 'Vector Addition — Analytical Method',
    shortCue: 'Algebraic Resultant Law',
    conceptCue: 'Cosine law R = √(A² + B² + 2AB cos θ) and direction tan α',
    color: 'rose',
    iconName: 'Calculator',
    outgoingProposition: {
      targetModuleId: 'm6',
      label: 'applied to 2D trajectory',
      description: 'Kinematics of planar position, velocity tangency, and acceleration vectors'
    },
    concepts: MODULE_5_CONCEPTS
  },
  {
    id: 'm6',
    moduleIndex: 5,
    moduleNumber: 6,
    streamId: 'stream_b',
    title: 'Motion in a Plane',
    shortCue: 'Planar Kinematics',
    conceptCue: 'Parametric coordinates r(t), velocity tangency, and acceleration vectors',
    color: 'amber',
    iconName: 'Activity',
    outgoingProposition: {
      targetModuleId: 'm7',
      label: 'under constant acceleration',
      description: 'Orthogonal independence and decoupled 2D kinematic equations'
    },
    concepts: MODULE_6_CONCEPTS
  },
  {
    id: 'm7',
    moduleIndex: 6,
    moduleNumber: 7,
    streamId: 'stream_b',
    title: 'Motion with Constant Acceleration',
    shortCue: '2D Constant Acceleration',
    conceptCue: 'Decoupled orthogonal equations: v = u + at, r = r₀ + ut + ½at²',
    color: 'violet',
    iconName: 'Cpu',
    outgoingProposition: {
      targetModuleId: 'm8',
      label: 'under uniform gravity g',
      description: 'Projectile motion: parabolic trajectory, range, height, and flight time'
    },
    concepts: MODULE_7_CONCEPTS
  },
  {
    id: 'm8',
    moduleIndex: 7,
    moduleNumber: 8,
    streamId: 'stream_b',
    title: 'Projectile Motion',
    shortCue: 'Parabolic Trajectory',
    conceptCue: 'Decoupled kinematics under gravity: T = 2u sin θ / g, H, and Range R',
    color: 'amber',
    iconName: 'TrendingUp',
    outgoingProposition: {
      targetModuleId: 'm9',
      label: 'radial constraint applied',
      description: 'Constant radius constraint yields circular kinematics and centripetal acceleration'
    },
    concepts: MODULE_8_CONCEPTS
  },
  {
    id: 'm9',
    moduleIndex: 8,
    moduleNumber: 9,
    streamId: 'stream_b',
    title: 'Uniform Circular Motion',
    shortCue: 'Orbital Dynamics',
    conceptCue: 'Constant speed, angular velocity ω, period T, and centripetal ac = v²/r',
    color: 'emerald',
    iconName: 'RotateCw',
    concepts: MODULE_9_CONCEPTS
  }
];

/* ── SCIENTIFIC CROSS-CONCEPT CONNECTIONS ─────────────────────────────────── */

export const CROSS_LINKS: CrossConceptLink[] = [
  {
    id: 'cl_1',
    sourceId: 'c1_3',
    targetId: 'c4_3',
    sourceModuleId: 'm1',
    targetModuleId: 'm4',
    label: 'basis expansion',
    relationship: 'Unit vectors î, ĵ form the orthonormal basis for general vector resolution',
    significance: 'Allows any 2D vector to be written as A = Axî + Ayĵ'
  },
  {
    id: 'cl_2',
    sourceId: 'c3_1',
    targetId: 'c5_2',
    sourceModuleId: 'm3',
    targetModuleId: 'm5',
    label: 'geometric to algebraic',
    relationship: 'Triangle addition law proves the cosine magnitude formula R = √(A² + B² + 2AB cos θ)',
    significance: 'Connects graphical tail-to-head geometry directly to analytical calculation'
  },
  {
    id: 'cl_3',
    sourceId: 'c4_1',
    targetId: 'c7_1',
    sourceModuleId: 'm4',
    targetModuleId: 'm7',
    label: 'orthogonal decoupling',
    relationship: 'Cartesian resolution enables Galileo\'s principle of independent x and y motions',
    significance: 'Converts complex 2D planar kinematics into two simple 1D problems'
  },
  {
    id: 'cl_4',
    sourceId: 'c7_1',
    targetId: 'c8_1',
    sourceModuleId: 'm7',
    targetModuleId: 'm8',
    label: 'projectile splitting',
    relationship: 'Independence of axes gives ax = 0 (uniform motion) and ay = -g (free fall)',
    significance: 'Fundamental core mechanism for solving all projectile problems'
  },
  {
    id: 'cl_5',
    sourceId: 'c6_3',
    targetId: 'c9_2',
    sourceModuleId: 'm6',
    targetModuleId: 'm9',
    label: 'tangential velocity',
    relationship: 'Velocity is always tangent to curved path, giving v = ωr perpendicular to radius',
    significance: 'Guarantees that linear velocity in circular motion is perpendicular to position vector'
  },
  {
    id: 'cl_6',
    sourceId: 'c8_2',
    targetId: 'c8_5',
    sourceModuleId: 'm8',
    targetModuleId: 'm8',
    label: 'factored range form',
    relationship: 'Trajectory equation y = x tan θ (1 - x/R) relates local coordinates to horizontal range',
    significance: 'Saves 2–3 algebra steps in IISER trajectory questions'
  },
  {
    id: 'cl_7',
    sourceId: 'c9_3',
    targetId: 'c9_4',
    sourceModuleId: 'm9',
    targetModuleId: 'm9',
    label: 'zero work proof',
    relationship: 'Since centripetal acceleration ac is perpendicular to velocity v, F_c · v = 0',
    significance: 'Explains why uniform circular motion requires zero power and does zero work'
  },
  {
    id: 'cl_8',
    sourceId: 'c5_4',
    targetId: 'c9_4',
    sourceModuleId: 'm5',
    targetModuleId: 'm9',
    label: 'orthogonal vector sum',
    relationship: 'Tangential and centripetal accelerations are at 90°, so anet = √(ac² + at²)',
    significance: 'Applies Pythagoras to net acceleration in non-uniform circular motion'
  }
];

/* ── RECALL CHALLENGES (5 Micro-Challenges for Quiz Modal) ────────────────── */

export const MICRO_CHALLENGES: MicroChallengeItem[] = [
  {
    id: 1,
    title: 'Acceleration in Uniform Circular Motion',
    topic: 'Centripetal Kinematics',
    prompt: 'A car traverses a circular track of radius R at a strictly constant speed v. Is the car accelerating? If yes, what is its direction and magnitude?',
    hint: 'Recall that velocity is a vector possessing both magnitude (speed) and direction.',
    solution: 'Yes! The car has non-zero centripetal acceleration ac = v²/R directed radially inward toward the track center. Even though speed is constant, the velocity vector continuously rotates direction.',
    conceptRef: 'Module 09 · Subtopic 09.3'
  },
  {
    id: 2,
    title: 'Complementary Launch Angles Trajectory Contrast',
    topic: 'Projectile Motion',
    prompt: 'Two projectiles are fired from ground level with the same initial speed u at angles 30° and 60° to the horizontal. How do their horizontal ranges and maximum heights compare?',
    hint: 'Range formula contains sin 2θ, whereas height formula contains sin²θ.',
    solution: 'Their horizontal ranges are identical (R₁ = R₂) because sin(2 × 30°) = sin 60° = sin 120° = sin(2 × 60°). However, the 60° projectile reaches 3× the height of the 30° projectile: H₆₀ / H₃₀ = sin² 60° / sin² 30° = (3/4) / (1/4) = 3.',
    conceptRef: 'Module 08 · Subtopic 08.5'
  },
  {
    id: 3,
    title: 'Minimum Unequal Vectors for Equilibrium',
    topic: 'Vector Algebra',
    prompt: 'What is the minimum number of coplanar, non-zero vectors with strictly unequal magnitudes that can sum to zero?',
    hint: 'Consider geometric polygon closure and the triangle inequality.',
    solution: 'Minimum 3 vectors. Two unequal vectors cannot cancel because their opposite directions require equal magnitudes (|A| = |B|). Three unequal vectors can form a closed triangle as long as the largest magnitude is strictly less than the sum of the other two.',
    conceptRef: 'Module 03 · Subtopic 03.4'
  },
  {
    id: 4,
    title: 'Work Done by Centripetal Force in Half-Orbit',
    topic: 'Circular Dynamics & Work-Energy',
    prompt: 'A satellite of mass m executes a uniform circular orbit around the Earth. What is the total work done by Earth\'s gravity during a half-revolution?',
    hint: 'Inspect the angle between gravitational force and displacement at every point.',
    solution: 'Zero Joules. At every point on the circular orbit, gravitational force is perpendicular to instantaneous velocity (F · v = 0). The angle between force and displacement is always 90° (cos 90° = 0), so work done over any interval is identically zero.',
    conceptRef: 'Module 09 · Subtopic 09.4'
  },
  {
    id: 5,
    title: 'Projectile Apex Velocity and Kinetic Energy',
    topic: 'Projectile Apex Dynamics',
    prompt: 'A projectile is launched with kinetic energy K₀ at 60° to the horizontal. What are its speed and kinetic energy at the highest point of its trajectory?',
    hint: 'Only the vertical velocity vy vanishes at the apex; horizontal velocity vx remains constant.',
    solution: 'At the apex, vy = 0 and vx = u cos 60° = u / 2. Therefore, speed at the highest point is u/2. Kinetic energy is K_apex = 1/2 m (u/2)² = 1/4 (1/2 m u²) = K₀ / 4 (exactly 25% of initial launch KE).',
    conceptRef: 'Module 08 · Subtopic 08.1'
  }
];

/* ── MASTER FORMULA SNAPSHOT (18 High-Yield Kinematics & Vector Formulas) ─── */

export const FORMULA_SNAPSHOT: MasterFormulaItem[] = [
  {
    name: 'Unit Vector Definition',
    formulaLatex: '\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|} = \\frac{\\vec{A}}{\\sqrt{A_x^2 + A_y^2}}',
    condition: '|A| > 0',
    notes: 'Dimensionless direction specifier with unit magnitude.',
    category: 'Vector Algebra'
  },
  {
    name: 'Analytical Resultant Law',
    formulaLatex: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}',
    condition: 'θ is angle between vectors tail-to-tail',
    notes: 'Cosine law for vector addition magnitude.',
    category: 'Vector Algebra'
  },
  {
    name: 'Resultant Direction Angle',
    formulaLatex: '\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}',
    condition: 'A + B cos θ ≠ 0',
    notes: 'Angle α measured relative to vector A.',
    category: 'Vector Algebra'
  },
  {
    name: 'Vector Subtraction Magnitude',
    formulaLatex: '|\\vec{A} - \\vec{B}| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}',
    condition: 'θ is tail-to-tail angle',
    notes: 'Equals secondary diagonal in parallelogram.',
    category: 'Vector Algebra'
  },
  {
    name: '2D Rectangular Components',
    formulaLatex: 'A_x = A\\cos\\theta, \\quad A_y = A\\sin\\theta',
    condition: 'θ measured from +x-axis',
    notes: 'Orthogonal Cartesian projections.',
    category: 'Resolution & Components'
  },
  {
    name: 'Magnitude & Heading from Components',
    formulaLatex: 'A = \\sqrt{A_x^2 + A_y^2}, \\quad \\theta = \\text{atan2}(A_y, A_x)',
    condition: 'Use 4-quadrant trigonometry',
    notes: 'Reconstructs vector from Cartesian components.',
    category: 'Resolution & Components'
  },
  {
    name: '3D Direction Cosines Identity',
    formulaLatex: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1 \\implies \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2',
    condition: 'α, β, γ are angles with x, y, z axes',
    notes: 'Standard direction cosines identity in ℝ³.',
    category: 'Resolution & Components'
  },
  {
    name: '2D Velocity Vector',
    formulaLatex: '\\vec{v} = \\frac{d\\vec{r}}{dt} = \\frac{dx}{dt}\\hat{i} + \\frac{dy}{dt}\\hat{j} = v_x\\hat{i} + v_y\\hat{j}',
    condition: 'Stationary Cartesian basis (dî/dt = 0)',
    notes: 'Always tangent to the trajectory curve.',
    category: '2D Kinematics'
  },
  {
    name: '2D Constant-Acceleration Velocity',
    formulaLatex: '\\vec{v}(t) = \\vec{u} + \\vec{a}t \\iff v_x = u_x + a_x t, \\; v_y = u_y + a_y t',
    condition: 'Vector a = const in magnitude and direction',
    notes: 'Decoupled orthogonal velocity evolution.',
    category: '2D Kinematics'
  },
  {
    name: '2D Constant-Acceleration Position',
    formulaLatex: '\\vec{r}(t) = \\vec{r}_0 + \\vec{u}t + \\frac{1}{2}\\vec{a}t^2',
    condition: 'Vector a = const',
    notes: 'Quadratic parametric position vector in 2D.',
    category: '2D Kinematics'
  },
  {
    name: 'Projectile Trajectory Equation',
    formulaLatex: 'y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)',
    condition: 'Uniform gravity g, no air resistance',
    notes: 'Parabolic path equation in coordinate space.',
    category: 'Projectile Motion'
  },
  {
    name: 'Projectile Time of Flight',
    formulaLatex: 'T = \\frac{2u\\sin\\theta}{g} = \\frac{2u_y}{g}',
    condition: 'Level ground landing (y = 0)',
    notes: 'Total duration in air; depends solely on uy.',
    category: 'Projectile Motion'
  },
  {
    name: 'Projectile Maximum Height',
    formulaLatex: 'H = \\frac{u^2\\sin^2\\theta}{2g} = \\frac{u_y^2}{2g}',
    condition: 'Occurs when vy = 0',
    notes: 'Maximum vertical elevation above launch plane.',
    category: 'Projectile Motion'
  },
  {
    name: 'Projectile Horizontal Range',
    formulaLatex: 'R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2u_x u_y}{g}',
    condition: 'Level ground; maximum at θ = 45°',
    notes: 'Identical range for complementary angles θ and (90°-θ).',
    category: 'Projectile Motion'
  },
  {
    name: 'Height-to-Range Ratio',
    formulaLatex: '\\frac{H}{R} = \\frac{\\tan\\theta}{4} \\iff R\\tan\\theta = 4H',
    condition: 'Valid for all launch angles θ',
    notes: 'Universal geometric relation for parabolic flight.',
    category: 'Projectile Motion'
  },
  {
    name: 'Horizontal Cliff Projection Range',
    formulaLatex: 'R = u\\sqrt{\\frac{2h}{g}}, \\quad t = \\sqrt{\\frac{2h}{g}}',
    condition: 'Horizontal launch (θ = 0°) from height h',
    notes: 'Half-parabola flight from elevated platform.',
    category: 'Projectile Motion'
  },
  {
    name: 'Centripetal Acceleration',
    formulaLatex: 'a_c = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}',
    condition: 'Uniform circular orbit of radius r',
    notes: 'Directed strictly radially inward toward center.',
    category: 'Circular Motion'
  },
  {
    name: 'Non-Uniform Net Acceleration',
    formulaLatex: 'a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2} = \\sqrt{\\left(\\frac{v^2}{r}\\right)^2 + \\left(\\frac{dv}{dt}\\right)^2}',
    condition: 'Circular motion with changing speed',
    notes: 'Vector sum of normal and tangential accelerations.',
    category: 'Circular Motion'
  }
];

/* ── REVISION TRACKS (Fast Guided Study Pathways) ─────────────────────────── */

export const REVISION_TRACKS: RevisionTrack[] = [
  {
    id: 'track_high_yield',
    title: 'IISER High-Yield Core',
    description: 'Essential vector algebra, projectile range shortcuts, and circular dynamics (15 mins)',
    targetMinutes: 15,
    badge: 'High Yield',
    accent: '#38BDF8',
    conceptIds: ['c1_1', 'c1_3', 'c3_1', 'c4_1', 'c5_2', 'c7_1', 'c8_1', 'c8_2', 'c8_5', 'c9_3']
  },
  {
    id: 'track_vectors',
    title: 'Vector Master Track',
    description: 'Complete vector addition, resolution, 4-quadrant trigonometry, and direction cosines (12 mins)',
    targetMinutes: 12,
    badge: 'Vector Algebra',
    accent: '#A78BFA',
    conceptIds: ['c1_1', 'c1_2', 'c1_3', 'c2_2', 'c3_1', 'c3_2', 'c3_3', 'c4_1', 'c4_2', 'c4_4', 'c5_2', 'c5_3']
  },
  {
    id: 'track_projectiles',
    title: 'Projectile & Orbit Deep-Dive',
    description: 'Trajectory analysis, complementary angle laws, cliff projection, and centripetal kinematics (15 mins)',
    targetMinutes: 15,
    badge: '2D Trajectories',
    accent: '#F59E0B',
    conceptIds: ['c6_2', 'c6_3', 'c6_4', 'c7_1', 'c7_3', 'c8_1', 'c8_2', 'c8_3', 'c8_4', 'c8_5', 'c8_6', 'c9_2', 'c9_3', 'c9_4']
  }
];
