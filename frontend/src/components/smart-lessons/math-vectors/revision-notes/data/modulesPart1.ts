import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── MODULE 01 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-01',
    number: 1,
    title: 'Vectors and Scalars',
    shortTitle: 'Vectors & Scalars',
    priority: 'High',
    category: 'Foundations of Vectors',
    estimatedMinutes: 12,
    conceptSnapshot:
      'A scalar quantity is completely specified by a single real numerical magnitude with units. A vector quantity possesses both magnitude and direction and, crucially, obeys the laws of vector addition. In Euclidean vector algebra, vectors are treated as free vectors: parallel translation without changing length or orientation preserves the identity of the vector.',
    definitions: [
      {
        term: 'Scalar Quantity',
        symbol: 's \\in \\mathbb{R}',
        definition:
          'A physical or mathematical entity characterized entirely by its magnitude (a real number, with units where applicable) and invariant under coordinate rotations.',
        condition: 'Examples: mass, time, temperature, distance, speed, energy.',
      },
      {
        term: 'Vector Quantity',
        symbol: '\\vec{v} \\;\\text{ or }\\; \\mathbf{v}',
        definition:
          'An entity characterized by magnitude, a specific spatial direction, and strict adherence to the triangle and parallelogram laws of vector addition.',
        condition: 'Examples: displacement, velocity, acceleration, force, linear momentum.',
      },
      {
        term: 'Directed Line Segment',
        symbol: '\\vec{AB}',
        definition:
          'A segment of a straight line with an assigned direction from an initial point A (tail) to a terminal point B (head).',
        condition: 'Magnitude is |AB|. Reversing endpoints gives \\vec{BA} = -\\vec{AB}.',
      },
      {
        term: 'Free Vector',
        symbol: '\\vec{AB} = \\vec{CD}',
        definition:
          'A vector whose identity depends solely on its magnitude and orientation, independent of its initial position in space.',
        condition: 'Translating a vector parallel to itself leaves it completely unchanged.',
      },
    ],
    formulas: [
      {
        id: 'free-vec-equality',
        title: 'Equality of Free Vectors',
        latex: '\\vec{a} = \\vec{b} \\iff |\\vec{a}| = |\\vec{b}| \\quad\\text{and}\\quad \\hat{a} = \\hat{b}',
        condition: 'Both vectors must be defined in the same metric space.',
        meaning: 'Equal vectors have identical Euclidean length and identical parallel direction regardless of initial point.',
        commonMistake: 'Assuming equal vectors must start at the same origin point.',
      },
      {
        id: 'directed-segment-diff',
        title: 'Displacement from Initial to Terminal Point',
        latex: '\\vec{AB} = \\vec{b} - \\vec{a} = (x_2-x_1)\\hat{i} + (y_2-y_1)\\hat{j} + (z_2-z_1)\\hat{k}',
        condition: 'A(x_1, y_1, z_1) = \\text{tail}, \\; B(x_2, y_2, z_2) = \\text{head}.',
        meaning: 'Terminal point position vector minus initial point position vector.',
      },
    ],
    visualKey: 'vector-scalar',
    visualCaption: 'Free vector invariance under spatial translation and scalar vs vector properties.',
    propertiesAndPatterns: [
      'Two directed line segments represent the exact same free vector if and only if they form opposite parallel sides of a parallelogram.',
      'Electric current, pressure, and surface tension have directions associated with them in physical contexts, but are NOT vectors because they do not obey the triangle law of vector addition.',
      'Finite 3D rotations do NOT commute (R_1 R_2 ≠ R_2 R_1) and are therefore NOT vectors. However, infinitesimal rotations d\\vec{\\theta} are true vectors.',
      'A negative scalar (such as -5°C or -10 J) does NOT indicate a vector; it simply indicates a magnitude below an arbitrary reference zero.',
    ],
    shortcuts: [
      {
        title: 'Instant Free Vector Translation Test',
        technique:
          'If \\vec{AB} = \\vec{CD}, then ABDC is a parallelogram with diagonals AD and BC bisecting each other: \\vec{a} + \\vec{d} = \\vec{b} + \\vec{c}.',
        latex: '\\vec{b} - \\vec{a} = \\vec{d} - \\vec{c} \\iff \\vec{a} + \\vec{d} = \\vec{b} + \\vec{c}',
      },
    ],
    microExamples: [
      {
        prompt:
          'Points A(1, 2, 3), B(4, 6, 8), C(-2, 1, 0), and D(x, y, z) satisfy \\vec{AB} = \\vec{CD}. Find the coordinates of D.',
        steps: [
          'Calculate vector \\vec{AB} = (4-1)\\hat{i} + (6-2)\\hat{j} + (8-3)\\hat{k} = 3\\hat{i} + 4\\hat{j} + 5\\hat{k}.',
          'Equate to \\vec{CD} = (x - (-2))\\hat{i} + (y - 1)\\hat{j} + (z - 0)\\hat{k} = (x+2)\\hat{i} + (y-1)\\hat{j} + z\\hat{k}.',
          'Solve component-wise: x + 2 = 3 \\implies x = 1; y - 1 = 4 \\implies y = 5; z = 5.',
        ],
        takeaway: 'Equal free vectors have identical Cartesian scalar components.',
      },
    ],
    traps: [
      {
        id: 'trap-01-scalar-dir',
        trap: 'Any quantity with both magnitude and direction is a vector.',
        whyWrong:
          'A quantity is a vector if and only if it transforms according to the vector rotation law and obeys the triangle law of vector addition.',
        correction:
          'Electric current has magnitude and direction along a wire, but adds algebraically (I = I_1 + I_2, Kirchhoff’s law) regardless of wire angles. Hence it is a scalar.',
        latex: 'I = I_1 + I_2 \\;\\text{(Scalar addition)}',
      },
      {
        id: 'trap-01-negative-scalar',
        trap: 'A negative scalar like -15 J or -5°C represents a vector.',
        whyWrong: 'Negative scalars simply represent values below an arbitrary reference zero or signed energy work.',
        correction: 'Work done W = -50 J is a scalar denoting energy removal from a system, not a directional vector.',
        latex: 'W = \\vec{F} \\cdot \\vec{d} \\in \\mathbb{R}',
      },
    ],
    rapidRecall: [
      'Scalar = Magnitude only. Vector = Magnitude + Direction + Triangle law of addition.',
      'Free vectors are invariant under parallel translation in space.',
      'Finite spatial rotations do NOT commute and are NOT vectors; infinitesimal rotations d\\vec{\\theta} are vectors.',
      '\\vec{AB} = -\\vec{BA}; initial and terminal points determine vector orientation.',
    ],
  },

  // ── MODULE 02 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-02',
    number: 2,
    title: 'Magnitude and Direction of Vectors',
    shortTitle: 'Magnitude & Unit Vector',
    priority: 'Very High',
    category: 'Vector Metrics',
    estimatedMinutes: 15,
    conceptSnapshot:
      'The magnitude of a vector is its Euclidean length, defined as the square root of the sum of squared Cartesian components: |a| = √(a_x² + a_y² + a_z²). Normalizing a non-zero vector yields a unit vector of magnitude 1 pointing along its exact orientation: â = a/|a|. In two dimensions, direction requires quadrant-aware trigonometric resolution rather than naive inverse tangent.',
    definitions: [
      {
        term: 'Vector Magnitude (Euclidean Norm)',
        symbol: '|\\vec{a}| \\;\\text{ or }\\; ||\\vec{a}||',
        definition: 'The non-negative scalar representing the straight-line geometric length of the vector.',
        condition: '|\\vec{a}| \\ge 0 \\;\\forall\\; \\vec{a}; \\quad |\\vec{a}| = 0 \\iff \\vec{a} = \\vec{0}.',
      },
      {
        term: 'Unit Vector',
        symbol: '\\hat{a}',
        definition: 'A vector whose magnitude is strictly unity (1.000). Carries purely directional information.',
        condition: '\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|} \\quad (|\\vec{a}| \\neq 0).',
      },
      {
        term: 'Distance between Two Points',
        symbol: 'AB = |\\vec{AB}|',
        definition: 'The magnitude of the displacement vector joining initial point A to terminal point B.',
        condition: 'AB = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}.',
      },
    ],
    formulas: [
      {
        id: 'vec-mag-2d',
        title: '2D Euclidean Magnitude',
        latex: '|\\vec{a}| = \\sqrt{a_x^2 + a_y^2}',
        condition: '\\vec{a} = a_x\\hat{i} + a_y\\hat{j}',
        meaning: 'Length of vector in the Cartesian xy-plane.',
      },
      {
        id: 'vec-mag-3d',
        title: '3D Euclidean Magnitude',
        latex: '|\\vec{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2}',
        condition: '\\vec{a} = a_x\\hat{i} + a_y\\hat{j} + a_z\\hat{k}',
        meaning: 'Euclidean norm in three-dimensional space.',
      },
      {
        id: 'unit-vector-norm',
        title: 'Unit Vector Normalization',
        latex: '\\hat{a} = \\frac{a_x\\hat{i} + a_y\\hat{j} + a_z\\hat{k}}{\\sqrt{a_x^2 + a_y^2 + a_z^2}}',
        condition: '\\vec{a} \\neq \\vec{0}',
        meaning: 'Extracts pure dimensionless spatial direction.',
        commonMistake: 'Attempting to normalize the zero vector (0/0 is undefined).',
      },
      {
        id: 'quadrant-aware-angle',
        title: 'Quadrant-Aware 2D Direction Angle',
        latex: '\\theta = \\operatorname{atan2}(a_y, a_x) = \\begin{cases} \\arctan(a_y/a_x) & a_x > 0 \\\\ \\arctan(a_y/a_x) + \\pi & a_x < 0, a_y \\ge 0 \\\\ \\arctan(a_y/a_x) - \\pi & a_x < 0, a_y < 0 \\end{cases}',
        condition: 'a_x^2 + a_y^2 \\neq 0',
        meaning: 'Identifies the unique polar angle in (-π, π] matching component signs.',
      },
    ],
    visualKey: 'vector-magnitude-explorer',
    visualCaption: 'Euclidean norm calculation, component projection triangles, and unit vector normalization.',
    propertiesAndPatterns: [
      'Every non-zero vector factors uniquely as the product of its magnitude and its unit vector: \\vec{a} = |\\vec{a}|\\,\\hat{a}.',
      'The zero vector \\vec{0} = 0\\hat{i} + 0\\hat{j} + 0\\hat{k} has magnitude strictly 0, but its direction is indeterminate and cannot be normalized.',
      'Multiplying a vector by scalar k scales its magnitude by |k|: |k\\vec{a}| = |k||\\vec{a}|.',
    ],
    shortcuts: [
      {
        title: '3D Pythagorean Triplet Recognition',
        technique:
          'Common 3D integer triplets: (1, 2, 2) → |r| = 3; (2, 3, 6) → |r| = 7; (1, 4, 8) → |r| = 9.',
        latex: '2^2 + 3^2 + 6^2 = 4 + 9 + 36 = 49 = 7^2',
      },
      {
        title: 'Constructing Vector of Target Magnitude',
        technique: 'To construct a vector of magnitude M in the direction of \\vec{a}, multiply M by \\hat{a}.',
        latex: '\\vec{v} = M \\hat{a} = M \\frac{\\vec{a}}{|\\vec{a}|}',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find a unit vector in the direction of \\vec{a} = 2\\hat{i} + 3\\hat{j} - 6\\hat{k}, and find a vector of magnitude 21 in the opposite direction.',
        steps: [
          'Calculate magnitude: |\\vec{a}| = \\sqrt{2^2 + 3^2 + (-6)^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7.',
          'Unit vector in direction of \\vec{a}: \\hat{a} = \\frac{2\\hat{i} + 3\\hat{j} - 6\\hat{k}}{7} = \\frac{2}{7}\\hat{i} + \\frac{3}{7}\\hat{j} - \\frac{6}{7}\\hat{k}.',
          'Vector of magnitude 21 in opposite direction: \\vec{v} = -21\\hat{a} = -21 \\left(\\frac{2\\hat{i} + 3\\hat{j} - 6\\hat{k}}{7}\\right) = -6\\hat{i} - 9\\hat{j} + 18\\hat{k}.',
        ],
        takeaway: 'Opposite direction requires multiplying the normalized unit vector by a negative scalar: -M \\hat{a}.',
      },
    ],
    traps: [
      {
        id: 'trap-02-comp-sum',
        trap: 'Vector magnitude is the algebraic sum of its components: |a| = a_x + a_y + a_z.',
        whyWrong: 'Magnitude is the Euclidean norm \\sqrt{a_x^2 + a_y^2 + a_z^2}, which is strictly non-negative.',
        correction: 'For \\vec{a} = 3\\hat{i} - 4\\hat{j}, |\\vec{a}| = \\sqrt{3^2 + (-4)^2} = 5, not 3 - 4 = -1.',
        latex: '|\\vec{a}| = \\sqrt{\\sum a_i^2} \\ge 0',
      },
      {
        id: 'trap-02-arctan-quadrant',
        trap: '\\tan\\theta = a_y / a_x uniquely identifies the angle of a 2D vector.',
        whyWrong: '\\arctan only returns angles in (-π/2, π/2). Vectors in opposite quadrants give identical ratios.',
        correction: '(-1, -1) and (1, 1) both have a_y/a_x = 1, but (-1, -1) is in Quadrant III (225°), while (1, 1) is in Quadrant I (45°).',
        latex: '\\theta = \\operatorname{atan2}(a_y, a_x)',
      },
    ],
    rapidRecall: [
      '|\\vec{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2} \\ge 0; |\\vec{a}| = 0 \\iff \\vec{a} = \\vec{0}.',
      '\\hat{a} = \\vec{a}/|\\vec{a}| is dimensionless with |\\hat{a}| = 1.',
      'Vector of magnitude M in direction \\vec{a} is M\\hat{a}; in opposite direction is -M\\hat{a}.',
      'The zero vector cannot be normalized (0/0 is undefined).',
    ],
  },

  // ── MODULE 03 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-03',
    number: 3,
    title: 'Types of Vectors',
    shortTitle: 'Types of Vectors',
    priority: 'High',
    category: 'Vector Classification',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Vectors are classified according to specific geometric constraints: magnitude (zero vs unit), orientation relative to one another (parallel/collinear vs antiparallel), shared geometric locus (co-initial, coplanar), or mutual angle (orthogonal). Understanding their precise mathematical conditions prevents misinterpreting boundary cases.',
    definitions: [
      {
        term: 'Zero (Null) Vector',
        symbol: '\\vec{0}',
        definition: 'A vector whose magnitude is zero and whose initial and terminal points coincide.',
        condition: '|\\vec{0}| = 0; \\quad \\vec{a} + \\vec{0} = \\vec{a}; \\quad \\text{Direction is indeterminate}.',
      },
      {
        term: 'Equal Vectors',
        symbol: '\\vec{a} = \\vec{b}',
        definition: 'Two vectors having identical magnitude and identical direction, regardless of origin.',
        condition: '|\\vec{a}| = |\\vec{b}| \\;\\text{ and }\\; \\hat{a} = \\hat{b}.',
      },
      {
        term: 'Negative of a Vector',
        symbol: '-\\vec{a}',
        definition: 'A vector having equal magnitude but pointing in the directly opposite direction (180°).',
        condition: '|-\\vec{a}| = |\\vec{a}|; \\quad \\vec{a} + (-\\vec{a}) = \\vec{0}.',
      },
      {
        term: 'Collinear (Parallel) Vectors',
        symbol: '\\vec{b} = \\lambda \\vec{a}',
        definition: 'Two or more vectors parallel to the same straight line, regardless of magnitude or sense.',
        condition: '\\lambda > 0 \\implies \\text{Like (parallel)}; \\; \\lambda < 0 \\implies \\text{Unlike (antiparallel)}.',
      },
      {
        term: 'Coplanar Vectors',
        symbol: '[\\vec{a}, \\vec{b}, \\vec{c}] = 0',
        definition: 'Vectors that lie in or can be translated to lie in a common geometric plane.',
        condition: 'ANY two free vectors are ALWAYS coplanar. Three vectors are coplanar iff [a, b, c] = 0.',
      },
      {
        term: 'Orthogonal Vectors',
        symbol: '\\vec{a} \\perp \\vec{b}',
        definition: 'Two non-zero vectors whose included angle is exactly 90° (π/2 radians).',
        condition: '\\vec{a} \\cdot \\vec{b} = 0 \\iff a_x b_x + a_y b_y + a_z b_z = 0.',
      },
    ],
    formulas: [
      {
        id: 'collinear-prop',
        title: 'Collinearity Condition (Component Proportionality)',
        latex: '\\frac{b_x}{a_x} = \\frac{b_y}{a_y} = \\frac{b_z}{a_z} = \\lambda',
        condition: 'Valid when denominators are non-zero. If a_i = 0, then b_i = 0 is required.',
        meaning: 'Two vectors are parallel if and only if their Cartesian components are proportional.',
      },
      {
        id: 'collinear-cross',
        title: 'Collinearity via Cross Product',
        latex: '\\vec{a} \\times \\vec{b} = \\vec{0}',
        condition: 'Non-zero vectors a and b.',
        meaning: 'Universally tests parallelism without division-by-zero hazards.',
      },
      {
        id: 'coplanar-det',
        title: 'Coplanarity of Three Vectors (Determinant Form)',
        latex: '\\begin{vmatrix} a_x & a_y & a_z \\\\ b_x & b_y & b_z \\\\ c_x & c_y & c_z \\end{vmatrix} = 0',
        condition: '\\vec{a}, \\vec{b}, \\vec{c} \\in \\mathbb{R}^3',
        meaning: 'Vanishing determinant of components establishes linear dependence and coplanarity.',
      },
    ],
    visualKey: 'vector-types',
    visualCaption: 'Visual comparison of zero, unit, equal, negative, collinear, co-initial, coplanar, and orthogonal vectors.',
    propertiesAndPatterns: [
      'Any two free vectors are always coplanar because their tails can be brought together at a common origin, uniquely spanning a plane.',
      'Three vectors are linearly dependent if and only if they are coplanar.',
      'Unit coordinate vectors form a right-handed orthonormal basis: |\\hat{i}| = |\\hat{j}| = |\\hat{k}| = 1, and \\hat{i} \\cdot \\hat{j} = \\hat{j} \\cdot \\hat{k} = \\hat{k} \\cdot \\hat{i} = 0.',
    ],
    shortcuts: [
      {
        title: 'Zero-Component Collinearity Rule',
        technique: 'If a_x = 0 and \\vec{b} \\parallel \\vec{a}, then b_x MUST be 0.',
        latex: '\\vec{b} = \\lambda\\vec{a} \\implies b_x = \\lambda(0) = 0',
      },
    ],
    microExamples: [
      {
        prompt:
          'Determine the values of \\lambda and \\mu such that \\vec{a} = 2\\hat{i} - 3\\hat{j} + 4\\hat{k} and \\vec{b} = \\lambda\\hat{i} + 6\\hat{j} + \\mu\\hat{k} are collinear.',
        steps: [
          'Collinearity requires component proportionality: \\frac{\\lambda}{2} = \\frac{6}{-3} = \\frac{\\mu}{4}.',
          'Calculate the known constant ratio: k = \\frac{6}{-3} = -2.',
          'Solve for \\lambda: \\frac{\\lambda}{2} = -2 \\implies \\lambda = -4.',
          'Solve for \\mu: \\frac{\\mu}{4} = -2 \\implies \\mu = -8.',
        ],
        takeaway: 'Since the proportionality ratio is negative (-2), the vectors are antiparallel (unlike parallel).',
      },
    ],
    traps: [
      {
        id: 'trap-03-parallel-mag',
        trap: 'Parallel vectors must have equal magnitudes.',
        whyWrong: 'Parallel vectors only require identical or directly opposite orientations; magnitudes can differ arbitrarily.',
        correction: '\\vec{a} = \\hat{i} and \\vec{b} = 100\\hat{i} are parallel, but their magnitudes are 1 and 100.',
        latex: '\\vec{b} = \\lambda\\vec{a} \\;(\\lambda \\neq 1)',
      },
      {
        id: 'trap-03-coplanar-two',
        trap: 'Two arbitrary vectors in 3D might not be coplanar.',
        whyWrong: 'Any two free vectors can be translated to a common origin O. Two intersecting lines at O uniquely define a single plane.',
        correction: 'ANY TWO free vectors are ALWAYS coplanar. Non-coplanarity requires AT LEAST three vectors.',
        latex: '\\text{dim}(\\text{span}(\\vec{a}, \\vec{b})) \\le 2',
      },
    ],
    rapidRecall: [
      'Zero vector: magnitude 0, indeterminate direction, cannot be normalized.',
      'Equal vectors: identical magnitude AND direction. Parallel translation preserves equality.',
      'Collinear vectors: \\vec{b} = \\lambda\\vec{a} \\iff \\vec{a} \\times \\vec{b} = \\vec{0}.',
      'ANY 2 vectors are ALWAYS coplanar; 3 vectors are coplanar iff [a, b, c] = 0.',
    ],
  },

  // ── MODULE 04 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-04',
    number: 4,
    title: 'Position Vectors and Vector Components',
    shortTitle: 'Position & Components',
    priority: 'Very High',
    category: 'Vector Coordinates',
    estimatedMinutes: 15,
    conceptSnapshot:
      'A position vector specifies the location of a point relative to a chosen reference origin. A displacement vector represents the translation from one point to another and is completely independent of origin translation. In Cartesian space, any vector resolves uniquely into three mutually perpendicular components along the coordinate axes.',
    definitions: [
      {
        term: 'Position Vector',
        symbol: '\\vec{OP} = \\vec{r}',
        definition: 'The directed line segment OP from the fixed reference origin O(0,0,0) to point P(x,y,z).',
        condition: 'Position vectors are bound to the choice of origin. Shifting the origin shifts the position vector.',
      },
      {
        term: 'Displacement Vector',
        symbol: '\\vec{AB}',
        definition: 'The net spatial translation from initial point A to terminal point B.',
        condition: '\\vec{AB} = \\vec{r}_B - \\vec{r}_A = (x_2-x_1)\\hat{i} + (y_2-y_1)\\hat{j} + (z_2-z_1)\\hat{k}. Invariant under origin translation.',
      },
      {
        term: 'Scalar vs Vector Components',
        symbol: '(a_x, a_y, a_z) \\;\\text{vs}\\; (a_x\\hat{i}, a_y\\hat{j}, a_z\\hat{k})',
        definition: 'Scalar components are real numbers; vector components include the coordinate unit vectors.',
        condition: 'Scalar components can be negative; vector components point along axes.',
      },
    ],
    formulas: [
      {
        id: 'position-vec-cart',
        title: 'Position Vector of Point P(x, y, z)',
        latex: '\\vec{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k}',
        condition: 'O = (0,0,0) \\text{ is the coordinate origin}',
        meaning: 'Resolves position into 3 orthogonal basis vectors.',
      },
      {
        id: 'displacement-vec-formula',
        title: 'Displacement Vector Formula',
        latex: '\\vec{AB} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}',
        condition: 'A(x_1, y_1, z_1), B(x_2, y_2, z_2)',
        meaning: 'Terminal point coordinates minus initial point coordinates.',
      },
      {
        id: 'comp-extraction-dot',
        title: 'Component Extraction via Dot Product',
        latex: 'a_x = \\vec{a} \\cdot \\hat{i}, \\quad a_y = \\vec{a} \\cdot \\hat{j}, \\quad a_z = \\vec{a} \\cdot \\hat{k}',
        condition: '\\hat{i}, \\hat{j}, \\hat{k} \\text{ are standard orthonormal basis vectors}',
        meaning: 'Extracts the signed scalar projection of a vector along any coordinate axis.',
      },
    ],
    visualKey: 'vector-components-3d',
    visualCaption: '3D isometric cuboid showing rectangular components, coordinate shadows, and displacement vector.',
    propertiesAndPatterns: [
      'Reversing the order of endpoints produces the negative vector: \\vec{BA} = -\\vec{AB}.',
      'The scalar components of a vector along coordinate axes equal its dot products with the coordinate unit vectors.',
      'The diagonal of the rectangular cuboid formed by projections has length \\sqrt{a_x^2 + a_y^2 + a_z^2}.',
    ],
    shortcuts: [
      {
        title: 'Terminal Minus Initial Rule',
        technique: 'Always subtract initial point coordinates from terminal point coordinates: \\vec{AB} = B - A.',
        latex: '\\vec{AB} = \\vec{b} - \\vec{a}',
      },
    ],
    microExamples: [
      {
        prompt:
          'If vertices of triangle ABC have position vectors \\vec{a} = \\hat{i} + 2\\hat{j} + 3\\hat{k}, \\vec{b} = 2\\hat{i} + 3\\hat{j} + \\hat{k}, and \\vec{c} = 3\\hat{i} + \\hat{j} + 2\\hat{k}, compute \\vec{AB} + \\vec{BC} + \\vec{CA}.',
        steps: [
          '\\vec{AB} = \\vec{b} - \\vec{a} = \\hat{i} + \\hat{j} - 2\\hat{k}.',
          '\\vec{BC} = \\vec{c} - \\vec{b} = \\hat{i} - 2\\hat{j} + \\hat{k}.',
          '\\vec{CA} = \\vec{a} - \\vec{c} = -2\\hat{i} + \\hat{j} + \\hat{k}.',
          'Sum: (1+1-2)\\hat{i} + (1-2+1)\\hat{j} + (-2+1+1)\\hat{k} = \\vec{0}.',
        ],
        takeaway: 'The sum of displacement vectors around any closed polygon is identically the zero vector.',
      },
    ],
    traps: [
      {
        id: 'trap-04-pos-disp',
        trap: 'Position vectors and displacement vectors are identical concepts.',
        whyWrong: 'Position vectors change when the origin changes; displacement vectors depend only on the relative points.',
        correction: 'Translating the coordinate origin changes \\vec{OA} and \\vec{OB}, but \\vec{AB} remains completely invariant.',
        latex: '\\vec{AB} = \\vec{r}_B - \\vec{r}_A \\;\\text{(Origin invariant)}',
      },
      {
        id: 'trap-04-scalar-negative',
        trap: 'Scalar components cannot be negative because magnitude is positive.',
        whyWrong: 'Scalar components are signed projections that specify orientation along coordinate axes.',
        correction: 'For \\vec{a} = -5\\hat{i}, scalar x-component is -5, while magnitude is |-5| = 5.',
        latex: 'a_x \\in \\mathbb{R}',
      },
    ],
    rapidRecall: [
      '\\vec{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k} (position vector of P relative to origin).',
      '\\vec{AB} = \\vec{b} - \\vec{a} = (x_2-x_1)\\hat{i} + (y_2-y_1)\\hat{j} + (z_2-z_1)\\hat{k}.',
      '\\vec{AB} = -\\vec{BA}; \\; \\vec{AB} + \\vec{BC} + \\vec{CA} = \\vec{0}.',
      'Scalar component = coordinate scalar; Vector component = scalar × unit vector.',
    ],
  },

  // ── MODULE 05 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-05',
    number: 5,
    title: 'Direction Cosines and Direction Ratios',
    shortTitle: 'Direction Cosines & Ratios',
    priority: 'Very High',
    category: 'Spatial Orientation',
    estimatedMinutes: 18,
    conceptSnapshot:
      'Direction angles α, β, γ are the angles a directed line or non-zero vector makes with the positive x, y, and z axes. Their cosines, denoted l = cos α, m = cos β, n = cos γ, are direction cosines and strictly satisfy the fundamental identity l² + m² + n² = 1. Direction ratios are any real numbers proportional to direction cosines.',
    definitions: [
      {
        term: 'Direction Angles',
        symbol: '\\alpha, \\beta, \\gamma \\in [0, \\pi]',
        definition: 'The angles that a non-zero vector makes with positive coordinate axes X, Y, and Z respectively.',
        condition: 'Direction angles lie in [0, 180°]. They do NOT sum to 180° in general!',
      },
      {
        term: 'Direction Cosines (DCs)',
        symbol: '(l, m, n)',
        definition: 'The cosines of the direction angles: l = cos α, m = cos β, n = cos γ.',
        condition: 'Strictly satisfy l^2 + m^2 + n^2 = 1. A unit vector has components equal to its DCs.',
      },
      {
        term: 'Direction Ratios (DRs)',
        symbol: '(a, b, c)',
        definition: 'Any real numbers proportional to the direction cosines l, m, n of a line.',
        condition: 'l/a = m/b = n/c = 1/\\sqrt{a^2+b^2+c^2}.',
      },
    ],
    formulas: [
      {
        id: 'dc-fund-identity',
        title: 'Fundamental Identity of Direction Cosines',
        latex: 'l^2 + m^2 + n^2 = 1 \\iff \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
        condition: 'Valid for any directed line or non-zero vector in 3D Euclidean space.',
        meaning: 'Core invariant of spatial orientation.',
      },
      {
        id: 'dc-sin-sq-identity',
        title: 'Sine Squared Derived Identity',
        latex: '\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2',
        condition: '\\alpha, \\beta, \\gamma \\text{ are direction angles}',
        meaning: 'Derived from (1 - l²) + (1 - m²) + (1 - n²) = 3 - 1 = 2.',
      },
      {
        id: 'dc-cos-double-identity',
        title: 'Cosine Double-Angle Identity',
        latex: '\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1',
        condition: '\\alpha, \\beta, \\gamma \\text{ are direction angles}',
        meaning: 'Derived from (2l² - 1) + (2m² - 1) + (2n² - 1) = 2(1) - 3 = -1.',
      },
      {
        id: 'dr-to-dc-norm',
        title: 'Converting Direction Ratios to Direction Cosines',
        latex: 'l = \\frac{a}{\\sqrt{a^2+b^2+c^2}}, \\quad m = \\frac{b}{\\sqrt{a^2+b^2+c^2}}, \\quad n = \\frac{c}{\\sqrt{a^2+b^2+c^2}}',
        condition: 'a^2 + b^2 + c^2 \\neq 0',
        meaning: 'Normalizes direction ratios to yield valid direction cosines.',
      },
    ],
    visualKey: 'direction-cosines-explorer',
    visualCaption: 'Interactive 3D angle compass showing direction angles α, β, γ and verification of l² + m² + n² = 1.',
    propertiesAndPatterns: [
      'The direction cosines of the coordinate axes are: X-axis: (1, 0, 0); Y-axis: (0, 1, 0); Z-axis: (0, 0, 1).',
      'If a directed line is reversed in orientation, all its direction cosines change sign: (-l, -m, -n).',
      'For a vector of magnitude r and direction cosines l, m, n, its Cartesian vector is \\vec{r} = r(l\\hat{i} + m\\hat{j} + n\\hat{k}).',
    ],
    shortcuts: [
      {
        title: 'Instant Identity Check for α, β, γ',
        technique:
          'Memorize the 3 symmetric sums: \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1; \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2; \\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1.',
        latex: '\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1',
      },
    ],
    microExamples: [
      {
        prompt:
          'A vector makes angles of 60° with the x-axis and 45° with the y-axis. Find the acute angle it makes with the z-axis.',
        steps: [
          'Given: \\alpha = 60^\\circ \\implies l = \\cos 60^\\circ = 1/2.',
          'Given: \\beta = 45^\\circ \\implies m = \\cos 45^\\circ = 1/\\sqrt{2}.',
          'Apply identity: l^2 + m^2 + n^2 = 1 \\implies (1/2)^2 + (1/\\sqrt{2})^2 + n^2 = 1.',
          'Calculate: 1/4 + 1/2 + n^2 = 1 \\implies 3/4 + n^2 = 1 \\implies n^2 = 1/4.',
          'Since acute angle is requested, n = \\cos\\gamma = +1/2 \\implies \\gamma = 60^\\circ (\\pi/3).',
        ],
        takeaway: 'Direction cosines must satisfy l² + m² + n² = 1.',
      },
    ],
    traps: [
      {
        id: 'trap-05-sum-angles',
        trap: 'Direction angles satisfy α + β + γ = 180° or 360°.',
        whyWrong: 'Direction angles do NOT sum to any constant angle; only their squared cosines sum to unity.',
        correction: 'For \\vec{r} = \\hat{i} + \\hat{j} + \\hat{k}, \\alpha = \\beta = \\gamma \\approx 54.74^\\circ, and 3(54.74^\\circ) = 164.22^\\circ \\neq 180^\\circ.',
        latex: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
      },
      {
        id: 'trap-05-dr-vs-dc',
        trap: 'Direction ratios can be used directly in angle formulas like cos θ = l_1 l_2 + m_1 m_2 + n_1 n_2.',
        whyWrong: 'Direction ratios are unnormalized scalars whose sum of squares is not 1.',
        correction: 'Direction ratios must always be normalized by dividing by \\sqrt{a^2+b^2+c^2} before computing cosine of angle.',
        latex: 'l_i = a_i / \\sqrt{\\sum a_k^2}',
      },
    ],
    rapidRecall: [
      'l = \\cos\\alpha, m = \\cos\\beta, n = \\cos\\gamma; \\quad l^2 + m^2 + n^2 = 1.',
      '\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2; \\quad \\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1.',
      'Direction ratios a, b, c normalize via l = a/\\sqrt{a^2+b^2+c^2}.',
      'Angle between lines: \\cos\\theta = |l_1 l_2 + m_1 m_2 + n_1 n_2|.',
    ],
  },

  // ── MODULE 06 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-06',
    number: 6,
    title: 'Addition and Subtraction of Vectors',
    shortTitle: 'Addition & Subtraction',
    priority: 'Very High',
    category: 'Vector Operations',
    estimatedMinutes: 16,
    conceptSnapshot:
      'Vector addition combines directed quantities according to head-to-tail (Triangle Law) or co-initial (Parallelogram Law) geometric constructions. Analytically, components add algebraically. The magnitude of the resultant R depends critically on the included angle θ: R = √(A² + B² + 2AB cos θ), bounded strictly by the Triangle Inequality: ||A| - |B|| ≤ |A + B| ≤ |A| + |B|.',
    definitions: [
      {
        term: 'Triangle Law of Vector Addition',
        symbol: '\\vec{AB} + \\vec{BC} = \\vec{AC}',
        definition:
          'If two vectors are placed head-to-tail, their resultant is the directed segment from the initial tail to the final head.',
        condition: 'Fundamental geometric axiom of vector spaces.',
      },
      {
        term: 'Parallelogram Law of Vector Addition',
        symbol: '\\vec{R} = \\vec{a} + \\vec{b}',
        definition:
          'If two vectors are placed co-initially, their resultant is the co-initial diagonal of the completed parallelogram.',
        condition: 'Equivalent to the Triangle Law by parallel translation.',
      },
      {
        term: 'Vector Subtraction',
        symbol: '\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})',
        definition: 'Subtracting vector b from vector a is equivalent to adding the negative vector -b to a.',
        condition: 'The two diagonals of a parallelogram represent \\vec{a}+\\vec{b} and \\vec{a}-\\vec{b}.',
      },
    ],
    formulas: [
      {
        id: 'resultant-mag-formula',
        title: 'Resultant Magnitude Formula',
        latex: 'R = |\\vec{a} + \\vec{b}| = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}',
        condition: 'A = |\\vec{a}|, B = |\\vec{b}|, \\theta = \\text{included angle} \\in [0, \\pi]',
        meaning: 'Analytical magnitude of vector sum derived from the Law of Cosines.',
      },
      {
        id: 'difference-mag-formula',
        title: 'Difference Magnitude Formula',
        latex: '|\\vec{a} - \\vec{b}| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}',
        condition: '\\theta = \\text{included angle between } \\vec{a} \\text{ and } \\vec{b}',
        meaning: 'Analytical magnitude of the second diagonal (vector difference).',
      },
      {
        id: 'resultant-dir-angle',
        title: 'Resultant Direction Angle',
        latex: '\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}',
        condition: 'A + B\\cos\\theta \\neq 0, \\quad \\alpha = \\text{angle with vector } \\vec{a}',
        meaning: 'Orientation of resultant relative to vector a.',
      },
      {
        id: 'triangle-inequality',
        title: 'Triangle Inequality',
        latex: '||\\vec{a}| - |\\vec{b}|| \\le |\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|',
        condition: 'Valid for all vectors in any normed space.',
        meaning: 'Upper bound achieved when θ = 0; lower bound achieved when θ = π.',
      },
      {
        id: 'parallelogram-identity',
        title: 'Parallelogram Identity',
        latex: '|\\vec{a} + \\vec{b}|^2 + |\\vec{a} - \\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)',
        condition: 'Valid for all vectors.',
        meaning: 'Sum of squared diagonals equals sum of squares of all four sides.',
      },
    ],
    visualKey: 'vector-addition-lab',
    visualCaption: 'Triangle and Parallelogram laws of addition, vector difference, and triangle inequality bounds.',
    propertiesAndPatterns: [
      'Vector addition is commutative (\\vec{a} + \\vec{b} = \\vec{b} + \\vec{a}) and associative ((\\vec{a} + \\vec{b}) + \\vec{c} = \\vec{a} + (\\vec{b} + \\vec{c})).',
      'Vector subtraction is NOT commutative: \\vec{a} - \\vec{b} = -(\\vec{b} - \\vec{a}).',
      'When two vectors of equal magnitude A have included angle θ, their resultant is R = 2A\\cos(\\theta/2) along the angle bisector.',
    ],
    shortcuts: [
      {
        title: 'Equal Magnitude Resultant Rule',
        technique:
          'If |\\vec{a}| = |\\vec{b}| = A, then |\\vec{a}+\\vec{b}| = 2A\\cos(\\theta/2) and |\\vec{a}-\\vec{b}| = 2A\\sin(\\theta/2).',
        latex: 'R = 2A\\cos(\\theta/2), \\quad D = 2A\\sin(\\theta/2)',
      },
      {
        title: 'Orthogonal Diagonals Rule',
        technique: '|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}| if and only if \\vec{a} \\perp \\vec{b}.',
        latex: '|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}| \\iff \\vec{a} \\perp \\vec{b}',
      },
    ],
    microExamples: [
      {
        prompt:
          'Two unit vectors \\hat{a} and \\hat{b} satisfy |\\hat{a} + \\hat{b}| = \\sqrt{3}. Find the value of |\\hat{a} - \\hat{b}|.',
        steps: [
          'Use the Parallelogram Identity: |\\hat{a}+\\hat{b}|^2 + |\\hat{a}-\\hat{b}|^2 = 2(|\\hat{a}|^2 + |\\hat{b}|^2).',
          'Substitute given values: (\\sqrt{3})^2 + |\\hat{a}-\\hat{b}|^2 = 2(1^2 + 1^2) = 4.',
          'Solve: 3 + |\\hat{a}-\\hat{b}|^2 = 4 \\implies |\\hat{a}-\\hat{b}|^2 = 1 \\implies |\\hat{a}-\\hat{b}| = 1.',
        ],
        takeaway: 'Parallelogram Identity relates sums and differences without needing to calculate angle θ.',
      },
    ],
    traps: [
      {
        id: 'trap-06-linear-mag-sum',
        trap: '|a + b| = |a| + |b| in general.',
        whyWrong: 'Linear sum of magnitudes holds only when vectors are parallel in the exact same direction (θ = 0).',
        correction: 'Two perpendicular vectors of magnitude 3 and 4 have resultant \\sqrt{3^2+4^2} = 5, not 7.',
        latex: '|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|',
      },
      {
        id: 'trap-06-subtraction-comm',
        trap: 'Vector subtraction is commutative: a - b = b - a.',
        whyWrong: 'Subtraction reverses direction: \\vec{a} - \\vec{b} and \\vec{b} - \\vec{a} are opposite vectors.',
        correction: '\\vec{a} - \\vec{b} = -(\\vec{b} - \\vec{a}). Magnitudes are equal, but directions are opposite.',
        latex: '\\vec{a} - \\vec{b} = -(\\vec{b} - \\vec{a})',
      },
    ],
    rapidRecall: [
      'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}; \\quad D = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}.',
      '|\\vec{a} + \\vec{b}|^2 + |\\vec{a} - \\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2) (Parallelogram Law).',
      '|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}| \\iff \\vec{a} \\perp \\vec{b}.',
      'Equal magnitudes: R = 2A\\cos(\\theta/2), D = 2A\\sin(\\theta/2).',
    ],
  },

  // ── MODULE 07 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-07',
    number: 7,
    title: 'Multiplication of a Vector by a Scalar',
    shortTitle: 'Scalar Multiplication',
    priority: 'High',
    category: 'Vector Operations',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Multiplying a vector a by a real scalar λ scales its magnitude by |λ| while preserving (if λ > 0) or inverting (if λ < 0) its direction. Scalar multiplication is distributive over vector and scalar addition. Two non-zero vectors are collinear if and only if one is a scalar multiple of the other.',
    definitions: [
      {
        term: 'Scalar Multiplication',
        symbol: '\\lambda\\vec{a}',
        definition:
          'The operation of scaling a vector \\vec{a} by a real number \\lambda, yielding a new vector in the same or opposite direction.',
        condition: '|\\lambda\\vec{a}| = |\\lambda||\\vec{a}|.',
      },
      {
        term: 'Sense of Scaled Vector',
        symbol: '\\operatorname{sgn}(\\lambda)',
        definition: 'The directional orientation of \\lambda\\vec{a} relative to \\vec{a}.',
        condition: '\\lambda > 0: \\text{Same sense}; \\quad \\lambda < 0: \\text{Opposite sense}; \\quad \\lambda = 0: \\text{Null vector } \\vec{0}.',
      },
      {
        term: 'Linear Combination',
        symbol: '\\vec{r} = \\sum \\lambda_i \\vec{v}_i',
        definition: 'A vector formed by scaling and adding two or more vectors with real scalar coefficients.',
        condition: 'Two non-parallel vectors \\vec{a}, \\vec{b} span all vectors in their plane: \\vec{r} = x\\vec{a} + y\\vec{b}.',
      },
    ],
    formulas: [
      {
        id: 'scalar-mult-comp',
        title: 'Component-wise Scalar Multiplication',
        latex: '\\lambda (a_x\\hat{i} + a_y\\hat{j} + a_z\\hat{k}) = (\\lambda a_x)\\hat{i} + (\\lambda a_y)\\hat{j} + (\\lambda a_z)\\hat{k}',
        condition: '\\lambda \\in \\mathbb{R}',
        meaning: 'Distributes scalar multiplication across each Cartesian component.',
      },
      {
        id: 'mag-scaling-law',
        title: 'Magnitude Scaling Law',
        latex: '|\\lambda\\vec{a}| = |\\lambda| |\\vec{a}|',
        condition: '\\lambda \\in \\mathbb{R}, \\; \\vec{a} \\in \\mathbb{R}^3',
        meaning: 'Absolute value of scalar ensures non-negative magnitude.',
      },
      {
        id: 'collinear-criterion',
        title: 'Collinearity Criterion',
        latex: '\\vec{a} \\parallel \\vec{b} \\iff \\vec{b} = \\lambda \\vec{a} \\quad (\\lambda \\neq 0)',
        condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}',
        meaning: 'Fundamental definition of parallel/collinear vectors in vector algebra.',
      },
    ],
    visualKey: 'scalar-multiplication-explorer',
    visualCaption: 'Interactive scalar slider scaling vector magnitude and reversing direction for negative scalars.',
    propertiesAndPatterns: [
      'Distributive over vector addition: \\lambda(\\vec{a} + \\vec{b}) = \\lambda\\vec{a} + \\lambda\\vec{b}.',
      'Distributive over scalar addition: (\\lambda + \\mu)\\vec{a} = \\lambda\\vec{a} + \\mu\\vec{a}.',
      'Associative with scalars: \\lambda(\\mu\\vec{a}) = (\\lambda\\mu)\\vec{a}.',
      'Identity scalar: 1\\vec{a} = \\vec{a}; \\quad (-1)\\vec{a} = -\\vec{a}; \\quad 0\\vec{a} = \\vec{0}.',
    ],
    shortcuts: [
      {
        title: 'Collinearity Parameter Elimination',
        technique:
          'If \\vec{a} = \\lambda\\vec{b}, evaluate the ratio of any known non-zero component to find \\lambda instantly: \\lambda = a_i / b_i.',
        latex: '\\lambda = a_x / b_x',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find a unit vector parallel to the resultant of vectors \\vec{a} = 2\\hat{i} + 4\\hat{j} - 5\\hat{k} and \\vec{b} = \\hat{i} + 2\\hat{j} + 3\\hat{k}.',
        steps: [
          'Compute resultant: \\vec{R} = \\vec{a} + \\vec{b} = (2+1)\\hat{i} + (4+2)\\hat{j} + (-5+3)\\hat{k} = 3\\hat{i} + 6\\hat{j} - 2\\hat{k}.',
          'Calculate magnitude: |\\vec{R}| = \\sqrt{3^2 + 6^2 + (-2)^2} = \\sqrt{9 + 36 + 4} = \\sqrt{49} = 7.',
          'Unit vector parallel to \\vec{R}: \\hat{R} = \\pm \\frac{\\vec{R}}{|\\vec{R}|} = \\pm \\left(\\frac{3}{7}\\hat{i} + \\frac{6}{7}\\hat{j} - \\frac{2}{7}\\hat{k}\\right).',
        ],
        takeaway: 'Parallel includes both same sense (+) and opposite sense (-).',
      },
    ],
    traps: [
      {
        id: 'trap-07-neg-mag',
        trap: 'Multiplying by a negative scalar produces a negative magnitude: |-3a| = -3|a|.',
        whyWrong: 'Magnitude is strictly non-negative: |\\lambda\\vec{a}| = |\\lambda||\\vec{a}|.',
        correction: 'The minus sign reverses the spatial direction by 180°; length is scaled by |-3| = +3.',
        latex: '|-3\\vec{a}| = 3|\\vec{a}| \\ge 0',
      },
      {
        id: 'trap-07-scalar-vs-dot',
        trap: 'Scalar multiplication is the same operation as the scalar (dot) product.',
        whyWrong: 'Scalar multiplication scales a vector by a real number, producing a vector (λa ∈ ℝ³). Dot product multiplies two vectors, producing a scalar (a·b ∈ ℝ).',
        correction: '2(3\\hat{i}) = 6\\hat{i} (vector); but (2\\hat{i}) \\cdot (3\\hat{i}) = 6 (scalar).',
        latex: '\\lambda\\vec{a} \\in \\mathbb{R}^3 \\;\\text{vs}\\; \\vec{a}\\cdot\\vec{b} \\in \\mathbb{R}',
      },
    ],
    rapidRecall: [
      '\\lambda\\vec{a} scales magnitude by |\\lambda|; reverses direction if \\lambda < 0.',
      '|\\lambda\\vec{a}| = |\\lambda||\\vec{a}| \\ge 0.',
      '\\vec{a} \\parallel \\vec{b} \\iff \\vec{b} = \\lambda\\vec{a} (collinearity).',
      'Distributive laws: \\lambda(\\vec{a}+\\vec{b}) = \\lambda\\vec{a} + \\lambda\\vec{b}, (\\lambda+\\mu)\\vec{a} = \\lambda\\vec{a} + \\mu\\vec{a}.',
    ],
  },
];
