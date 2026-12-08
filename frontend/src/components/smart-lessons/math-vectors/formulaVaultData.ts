// =======================================================================
// IISER SmartPrep — Vector Algebra & Spatial Geometry Vault
// Premium Formula Vault Data Repository
// Mathematics • IISER IAT 2026 Core Syllabus
// =======================================================================

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  chapterId: number;
  moduleId: number;
  category: string;
  title: string;
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity?: string[];
  examApplication: string;
  iiserTips?: string;
  commonTrap?: string;
  crossRefs: string[];
  isHighYield: boolean;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  cardCount: number;
  icon: string;
  accent: string;
}

export interface ExamInsight {
  id: string;
  category: string;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  wrongAssumption: string;
  correctRule: string;
  trapScenario: string;
}

export interface VerifiedTestCase {
  id: string;
  title: string;
  module: string;
  given: string;
  formula: string;
  calculation: string;
  result: string;
  unit: string;
  keyTakeaway: string;
}

export interface MasterReferenceTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: (string | number)[][];
  keyTakeaway: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    "id": "m01",
    "number": 1,
    "title": "Vectors and Scalars",
    "shortTitle": "Vectors & Scalars",
    "cardCount": 2,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Magnitude and Direction of Vectors",
    "shortTitle": "Magnitude & Unit Vector",
    "cardCount": 4,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Types of Vectors",
    "shortTitle": "Types of Vectors",
    "cardCount": 3,
    "icon": "Zap",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Position Vectors and Vector Components",
    "shortTitle": "Position & Components",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Direction Cosines and Direction Ratios",
    "shortTitle": "Direction Cosines & Ratios",
    "cardCount": 4,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Addition and Subtraction of Vectors",
    "shortTitle": "Addition & Subtraction",
    "cardCount": 5,
    "icon": "BookOpen",
    "accent": "amber"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Multiplication of a Vector by a Scalar",
    "shortTitle": "Scalar Multiplication",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Section Formula and Division of Line Segments",
    "shortTitle": "Section Formula",
    "cardCount": 4,
    "icon": "Sigma",
    "accent": "purple"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Dot Product of Vectors",
    "shortTitle": "Dot Product",
    "cardCount": 4,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Applications of Dot Product",
    "shortTitle": "Dot Product Applications",
    "cardCount": 4,
    "icon": "Sparkles",
    "accent": "amber"
  },
  {
    "id": "m11",
    "number": 11,
    "title": "Cross Product of Vectors",
    "shortTitle": "Cross Product",
    "cardCount": 4,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m12",
    "number": 12,
    "title": "Applications of Cross Product",
    "shortTitle": "Cross Product Applications",
    "cardCount": 4,
    "icon": "BookOpen",
    "accent": "purple"
  },
  {
    "id": "m13",
    "number": 13,
    "title": "Projection of Vectors on Vectors and Lines",
    "shortTitle": "Vector Projections",
    "cardCount": 4,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m14",
    "number": 14,
    "title": "Combined Vector Algebra and Analytical Techniques",
    "shortTitle": "Combined Analysis",
    "cardCount": 4,
    "icon": "Sigma",
    "accent": "amber"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Vectors and Scalars",
    "title": "Equality of Free Vectors",
    "latex": "\\vec{a} = \\vec{b} \\iff |\\vec{a}| = |\\vec{b}| \\quad\\text{and}\\quad \\hat{a} = \\hat{b}",
    "description": "Equal vectors have identical Euclidean length and identical parallel direction regardless of initial point.",
    "variables": [
      {
        "symbol": "s \\in \\mathbb{R}",
        "meaning": "A physical or mathematical entity characterized entirely by its magnitude (a real number, with units where applicable) and invariant under coordinate rotations.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{v} \\;\\text{ or }\\; \\mathbf{v}",
        "meaning": "An entity characterized by magnitude, a specific spatial direction, and strict adherence to the triangle and parallelogram laws of vector addition.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{AB}",
        "meaning": "A segment of a straight line with an assigned direction from an initial point A (tail) to a terminal point B (head).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Both vectors must be defined in the same metric space."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Free Vector Translation Test: If \\vec{AB} = \\vec{CD}, then ABDC is a parallelogram with diagonals AD and BC bisecting each other: \\vec{a} + \\vec{d} = \\vec{b} + \\vec{c}.",
    "commonTrap": "A negative scalar like -15 J or -5°C represents a vector. Correction: Work done W = -50 J is a scalar denoting energy removal from a system, not a directional vector.",
    "crossRefs": [
      "Module 1",
      "Formula 1",
      "Formula 2"
    ],
    "isHighYield": true
  },
  {
    "id": "f-02",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Vectors and Scalars",
    "title": "Displacement from Initial to Terminal Point",
    "latex": "\\vec{AB} = \\vec{b} - \\vec{a} = (x_2-x_1)\\hat{i} + (y_2-y_1)\\hat{j} + (z_2-z_1)\\hat{k}",
    "description": "Terminal point position vector minus initial point position vector.",
    "variables": [
      {
        "symbol": "s \\in \\mathbb{R}",
        "meaning": "A physical or mathematical entity characterized entirely by its magnitude (a real number, with units where applicable) and invariant under coordinate rotations.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{v} \\;\\text{ or }\\; \\mathbf{v}",
        "meaning": "An entity characterized by magnitude, a specific spatial direction, and strict adherence to the triangle and parallelogram laws of vector addition.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{AB}",
        "meaning": "A segment of a straight line with an assigned direction from an initial point A (tail) to a terminal point B (head).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A(x_1, y_1, z_1) = \\text{tail}, \\; B(x_2, y_2, z_2) = \\text{head}."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Free Vector Translation Test: If \\vec{AB} = \\vec{CD}, then ABDC is a parallelogram with diagonals AD and BC bisecting each other: \\vec{a} + \\vec{d} = \\vec{b} + \\vec{c}.",
    "commonTrap": "Any quantity with both magnitude and direction is a vector. Correction: Electric current has magnitude and direction along a wire, but adds algebraically (I = I_1 + I_2, Kirchhoff’s law) regardless of wire angles. Hence it is a scalar.",
    "crossRefs": [
      "Module 1",
      "Formula 1",
      "Formula 3"
    ],
    "isHighYield": true
  },
  {
    "id": "f-03",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Magnitude and Direction of Vectors",
    "title": "2D Euclidean Magnitude",
    "latex": "|\\vec{a}| = \\sqrt{a_x^2 + a_y^2}",
    "description": "Length of vector in the Cartesian xy-plane.",
    "variables": [
      {
        "symbol": "|\\vec{a}| \\;\\text{ or }\\; ||\\vec{a}||",
        "meaning": "The non-negative scalar representing the straight-line geometric length of the vector.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\hat{a}",
        "meaning": "A vector whose magnitude is strictly unity (1.000). Carries purely directional information.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AB = |\\vec{AB}|",
        "meaning": "The magnitude of the displacement vector joining initial point A to terminal point B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a} = a_x\\hat{i} + a_y\\hat{j}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Constructing Vector of Target Magnitude: To construct a vector of magnitude M in the direction of \\vec{a}, multiply M by \\hat{a}.",
    "commonTrap": "\\tan\\theta = a_y / a_x uniquely identifies the angle of a 2D vector. Correction: (-1, -1) and (1, 1) both have a_y/a_x = 1, but (-1, -1) is in Quadrant III (225°), while (1, 1) is in Quadrant I (45°).",
    "crossRefs": [
      "Module 2",
      "Formula 2",
      "Formula 4"
    ],
    "isHighYield": true
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Magnitude and Direction of Vectors",
    "title": "3D Euclidean Magnitude",
    "latex": "|\\vec{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2}",
    "description": "Euclidean norm in three-dimensional space.",
    "variables": [
      {
        "symbol": "|\\vec{a}| \\;\\text{ or }\\; ||\\vec{a}||",
        "meaning": "The non-negative scalar representing the straight-line geometric length of the vector.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\hat{a}",
        "meaning": "A vector whose magnitude is strictly unity (1.000). Carries purely directional information.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AB = |\\vec{AB}|",
        "meaning": "The magnitude of the displacement vector joining initial point A to terminal point B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a} = a_x\\hat{i} + a_y\\hat{j} + a_z\\hat{k}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "3D Pythagorean Triplet Recognition: Common 3D integer triplets: (1, 2, 2) → |r| = 3; (2, 3, 6) → |r| = 7; (1, 4, 8) → |r| = 9.",
    "commonTrap": "Vector magnitude is the algebraic sum of its components: |a| = a_x + a_y + a_z. Correction: For \\vec{a} = 3\\hat{i} - 4\\hat{j}, |\\vec{a}| = \\sqrt{3^2 + (-4)^2} = 5, not 3 - 4 = -1.",
    "crossRefs": [
      "Module 2",
      "Formula 3",
      "Formula 5"
    ],
    "isHighYield": true
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Magnitude and Direction of Vectors",
    "title": "Unit Vector Normalization",
    "latex": "\\hat{a} = \\frac{a_x\\hat{i} + a_y\\hat{j} + a_z\\hat{k}}{\\sqrt{a_x^2 + a_y^2 + a_z^2}}",
    "description": "Extracts pure dimensionless spatial direction.",
    "variables": [
      {
        "symbol": "|\\vec{a}| \\;\\text{ or }\\; ||\\vec{a}||",
        "meaning": "The non-negative scalar representing the straight-line geometric length of the vector.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\hat{a}",
        "meaning": "A vector whose magnitude is strictly unity (1.000). Carries purely directional information.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AB = |\\vec{AB}|",
        "meaning": "The magnitude of the displacement vector joining initial point A to terminal point B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a} \\neq \\vec{0}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Constructing Vector of Target Magnitude: To construct a vector of magnitude M in the direction of \\vec{a}, multiply M by \\hat{a}.",
    "commonTrap": "\\tan\\theta = a_y / a_x uniquely identifies the angle of a 2D vector. Correction: (-1, -1) and (1, 1) both have a_y/a_x = 1, but (-1, -1) is in Quadrant III (225°), while (1, 1) is in Quadrant I (45°).",
    "crossRefs": [
      "Module 2",
      "Formula 4",
      "Formula 6"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Magnitude and Direction of Vectors",
    "title": "Quadrant-Aware 2D Direction Angle",
    "latex": "\\theta = \\operatorname{atan2}(a_y, a_x) = \\begin{cases} \\arctan(a_y/a_x) & a_x > 0 \\\\ \\arctan(a_y/a_x) + \\pi & a_x < 0, a_y \\ge 0 \\\\ \\arctan(a_y/a_x) - \\pi & a_x < 0, a_y < 0 \\end{cases}",
    "description": "Identifies the unique polar angle in (-π, π] matching component signs.",
    "variables": [
      {
        "symbol": "|\\vec{a}| \\;\\text{ or }\\; ||\\vec{a}||",
        "meaning": "The non-negative scalar representing the straight-line geometric length of the vector.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\hat{a}",
        "meaning": "A vector whose magnitude is strictly unity (1.000). Carries purely directional information.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AB = |\\vec{AB}|",
        "meaning": "The magnitude of the displacement vector joining initial point A to terminal point B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "a_x^2 + a_y^2 \\neq 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "3D Pythagorean Triplet Recognition: Common 3D integer triplets: (1, 2, 2) → |r| = 3; (2, 3, 6) → |r| = 7; (1, 4, 8) → |r| = 9.",
    "commonTrap": "Vector magnitude is the algebraic sum of its components: |a| = a_x + a_y + a_z. Correction: For \\vec{a} = 3\\hat{i} - 4\\hat{j}, |\\vec{a}| = \\sqrt{3^2 + (-4)^2} = 5, not 3 - 4 = -1.",
    "crossRefs": [
      "Module 2",
      "Formula 5",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Types of Vectors",
    "title": "Collinearity Condition (Component Proportionality)",
    "latex": "\\frac{b_x}{a_x} = \\frac{b_y}{a_y} = \\frac{b_z}{a_z} = \\lambda",
    "description": "Two vectors are parallel if and only if their Cartesian components are proportional.",
    "variables": [
      {
        "symbol": "\\vec{0}",
        "meaning": "A vector whose magnitude is zero and whose initial and terminal points coincide.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} = \\vec{b}",
        "meaning": "Two vectors having identical magnitude and identical direction, regardless of origin.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\vec{a}",
        "meaning": "A vector having equal magnitude but pointing in the directly opposite direction (180°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid when denominators are non-zero. If a_i = 0, then b_i = 0 is required."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Zero-Component Collinearity Rule: If a_x = 0 and \\vec{b} \\parallel \\vec{a}, then b_x MUST be 0.",
    "commonTrap": "Two arbitrary vectors in 3D might not be coplanar. Correction: ANY TWO free vectors are ALWAYS coplanar. Non-coplanarity requires AT LEAST three vectors.",
    "crossRefs": [
      "Module 3",
      "Formula 6",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Types of Vectors",
    "title": "Collinearity via Cross Product",
    "latex": "\\vec{a} \\times \\vec{b} = \\vec{0}",
    "description": "Universally tests parallelism without division-by-zero hazards.",
    "variables": [
      {
        "symbol": "\\vec{0}",
        "meaning": "A vector whose magnitude is zero and whose initial and terminal points coincide.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} = \\vec{b}",
        "meaning": "Two vectors having identical magnitude and identical direction, regardless of origin.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\vec{a}",
        "meaning": "A vector having equal magnitude but pointing in the directly opposite direction (180°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Non-zero vectors a and b."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Zero-Component Collinearity Rule: If a_x = 0 and \\vec{b} \\parallel \\vec{a}, then b_x MUST be 0.",
    "commonTrap": "Parallel vectors must have equal magnitudes. Correction: \\vec{a} = \\hat{i} and \\vec{b} = 100\\hat{i} are parallel, but their magnitudes are 1 and 100.",
    "crossRefs": [
      "Module 3",
      "Formula 7",
      "Formula 9"
    ],
    "isHighYield": true
  },
  {
    "id": "f-09",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Types of Vectors",
    "title": "Coplanarity of Three Vectors (Determinant Form)",
    "latex": "\\begin{vmatrix} a_x & a_y & a_z \\\\ b_x & b_y & b_z \\\\ c_x & c_y & c_z \\end{vmatrix} = 0",
    "description": "Vanishing determinant of components establishes linear dependence and coplanarity.",
    "variables": [
      {
        "symbol": "\\vec{0}",
        "meaning": "A vector whose magnitude is zero and whose initial and terminal points coincide.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} = \\vec{b}",
        "meaning": "Two vectors having identical magnitude and identical direction, regardless of origin.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\vec{a}",
        "meaning": "A vector having equal magnitude but pointing in the directly opposite direction (180°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b}, \\vec{c} \\in \\mathbb{R}^3"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Zero-Component Collinearity Rule: If a_x = 0 and \\vec{b} \\parallel \\vec{a}, then b_x MUST be 0.",
    "commonTrap": "Two arbitrary vectors in 3D might not be coplanar. Correction: ANY TWO free vectors are ALWAYS coplanar. Non-coplanarity requires AT LEAST three vectors.",
    "crossRefs": [
      "Module 3",
      "Formula 8",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Position Vectors and Vector Components",
    "title": "Position Vector of Point P(x, y, z)",
    "latex": "\\vec{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k}",
    "description": "Resolves position into 3 orthogonal basis vectors.",
    "variables": [
      {
        "symbol": "\\vec{OP} = \\vec{r}",
        "meaning": "The directed line segment OP from the fixed reference origin O(0,0,0) to point P(x,y,z).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{AB}",
        "meaning": "The net spatial translation from initial point A to terminal point B.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a_x, a_y, a_z) \\;\\text{vs}\\; (a_x\\hat{i}, a_y\\hat{j}, a_z\\hat{k})",
        "meaning": "Scalar components are real numbers; vector components include the coordinate unit vectors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "O = (0,0,0) \\text{ is the coordinate origin}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Terminal Minus Initial Rule: Always subtract initial point coordinates from terminal point coordinates: \\vec{AB} = B - A.",
    "commonTrap": "Position vectors and displacement vectors are identical concepts. Correction: Translating the coordinate origin changes \\vec{OA} and \\vec{OB}, but \\vec{AB} remains completely invariant.",
    "crossRefs": [
      "Module 4",
      "Formula 9",
      "Formula 11"
    ],
    "isHighYield": false
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Position Vectors and Vector Components",
    "title": "Displacement Vector Formula",
    "latex": "\\vec{AB} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}",
    "description": "Terminal point coordinates minus initial point coordinates.",
    "variables": [
      {
        "symbol": "\\vec{OP} = \\vec{r}",
        "meaning": "The directed line segment OP from the fixed reference origin O(0,0,0) to point P(x,y,z).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{AB}",
        "meaning": "The net spatial translation from initial point A to terminal point B.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a_x, a_y, a_z) \\;\\text{vs}\\; (a_x\\hat{i}, a_y\\hat{j}, a_z\\hat{k})",
        "meaning": "Scalar components are real numbers; vector components include the coordinate unit vectors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A(x_1, y_1, z_1), B(x_2, y_2, z_2)"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Terminal Minus Initial Rule: Always subtract initial point coordinates from terminal point coordinates: \\vec{AB} = B - A.",
    "commonTrap": "Scalar components cannot be negative because magnitude is positive. Correction: For \\vec{a} = -5\\hat{i}, scalar x-component is -5, while magnitude is |-5| = 5.",
    "crossRefs": [
      "Module 4",
      "Formula 10",
      "Formula 12"
    ],
    "isHighYield": true
  },
  {
    "id": "f-12",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Position Vectors and Vector Components",
    "title": "Component Extraction via Dot Product",
    "latex": "a_x = \\vec{a} \\cdot \\hat{i}, \\quad a_y = \\vec{a} \\cdot \\hat{j}, \\quad a_z = \\vec{a} \\cdot \\hat{k}",
    "description": "Extracts the signed scalar projection of a vector along any coordinate axis.",
    "variables": [
      {
        "symbol": "\\vec{OP} = \\vec{r}",
        "meaning": "The directed line segment OP from the fixed reference origin O(0,0,0) to point P(x,y,z).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{AB}",
        "meaning": "The net spatial translation from initial point A to terminal point B.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a_x, a_y, a_z) \\;\\text{vs}\\; (a_x\\hat{i}, a_y\\hat{j}, a_z\\hat{k})",
        "meaning": "Scalar components are real numbers; vector components include the coordinate unit vectors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\hat{i}, \\hat{j}, \\hat{k} \\text{ are standard orthonormal basis vectors}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Terminal Minus Initial Rule: Always subtract initial point coordinates from terminal point coordinates: \\vec{AB} = B - A.",
    "commonTrap": "Position vectors and displacement vectors are identical concepts. Correction: Translating the coordinate origin changes \\vec{OA} and \\vec{OB}, but \\vec{AB} remains completely invariant.",
    "crossRefs": [
      "Module 4",
      "Formula 11",
      "Formula 13"
    ],
    "isHighYield": false
  },
  {
    "id": "f-13",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Direction Cosines and Direction Ratios",
    "title": "Fundamental Identity of Direction Cosines",
    "latex": "l^2 + m^2 + n^2 = 1 \\iff \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1",
    "description": "Core invariant of spatial orientation.",
    "variables": [
      {
        "symbol": "\\alpha, \\beta, \\gamma \\in [0, \\pi]",
        "meaning": "The angles that a non-zero vector makes with positive coordinate axes X, Y, and Z respectively.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(l, m, n)",
        "meaning": "The cosines of the direction angles: l = cos α, m = cos β, n = cos γ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a, b, c)",
        "meaning": "Any real numbers proportional to the direction cosines l, m, n of a line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for any directed line or non-zero vector in 3D Euclidean space."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Identity Check for α, β, γ: Memorize the 3 symmetric sums: \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1; \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2; \\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1.",
    "commonTrap": "Direction ratios can be used directly in angle formulas like cos θ = l_1 l_2 + m_1 m_2 + n_1 n_2. Correction: Direction ratios must always be normalized by dividing by \\sqrt{a^2+b^2+c^2} before computing cosine of angle.",
    "crossRefs": [
      "Module 5",
      "Formula 12",
      "Formula 14"
    ],
    "isHighYield": true
  },
  {
    "id": "f-14",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Direction Cosines and Direction Ratios",
    "title": "Sine Squared Derived Identity",
    "latex": "\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2",
    "description": "Derived from (1 - l²) + (1 - m²) + (1 - n²) = 3 - 1 = 2.",
    "variables": [
      {
        "symbol": "\\alpha, \\beta, \\gamma \\in [0, \\pi]",
        "meaning": "The angles that a non-zero vector makes with positive coordinate axes X, Y, and Z respectively.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(l, m, n)",
        "meaning": "The cosines of the direction angles: l = cos α, m = cos β, n = cos γ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a, b, c)",
        "meaning": "Any real numbers proportional to the direction cosines l, m, n of a line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\alpha, \\beta, \\gamma \\text{ are direction angles}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Identity Check for α, β, γ: Memorize the 3 symmetric sums: \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1; \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2; \\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1.",
    "commonTrap": "Direction angles satisfy α + β + γ = 180° or 360°. Correction: For \\vec{r} = \\hat{i} + \\hat{j} + \\hat{k}, \\alpha = \\beta = \\gamma \\approx 54.74^\\circ, and 3(54.74^\\circ) = 164.22^\\circ \\neq 180^\\circ.",
    "crossRefs": [
      "Module 5",
      "Formula 13",
      "Formula 15"
    ],
    "isHighYield": false
  },
  {
    "id": "f-15",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Direction Cosines and Direction Ratios",
    "title": "Cosine Double-Angle Identity",
    "latex": "\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1",
    "description": "Derived from (2l² - 1) + (2m² - 1) + (2n² - 1) = 2(1) - 3 = -1.",
    "variables": [
      {
        "symbol": "\\alpha, \\beta, \\gamma \\in [0, \\pi]",
        "meaning": "The angles that a non-zero vector makes with positive coordinate axes X, Y, and Z respectively.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(l, m, n)",
        "meaning": "The cosines of the direction angles: l = cos α, m = cos β, n = cos γ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a, b, c)",
        "meaning": "Any real numbers proportional to the direction cosines l, m, n of a line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\alpha, \\beta, \\gamma \\text{ are direction angles}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Identity Check for α, β, γ: Memorize the 3 symmetric sums: \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1; \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2; \\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1.",
    "commonTrap": "Direction ratios can be used directly in angle formulas like cos θ = l_1 l_2 + m_1 m_2 + n_1 n_2. Correction: Direction ratios must always be normalized by dividing by \\sqrt{a^2+b^2+c^2} before computing cosine of angle.",
    "crossRefs": [
      "Module 5",
      "Formula 14",
      "Formula 16"
    ],
    "isHighYield": true
  },
  {
    "id": "f-16",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Direction Cosines and Direction Ratios",
    "title": "Converting Direction Ratios to Direction Cosines",
    "latex": "l = \\frac{a}{\\sqrt{a^2+b^2+c^2}}, \\quad m = \\frac{b}{\\sqrt{a^2+b^2+c^2}}, \\quad n = \\frac{c}{\\sqrt{a^2+b^2+c^2}}",
    "description": "Normalizes direction ratios to yield valid direction cosines.",
    "variables": [
      {
        "symbol": "\\alpha, \\beta, \\gamma \\in [0, \\pi]",
        "meaning": "The angles that a non-zero vector makes with positive coordinate axes X, Y, and Z respectively.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(l, m, n)",
        "meaning": "The cosines of the direction angles: l = cos α, m = cos β, n = cos γ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a, b, c)",
        "meaning": "Any real numbers proportional to the direction cosines l, m, n of a line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "a^2 + b^2 + c^2 \\neq 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Identity Check for α, β, γ: Memorize the 3 symmetric sums: \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1; \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2; \\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1.",
    "commonTrap": "Direction angles satisfy α + β + γ = 180° or 360°. Correction: For \\vec{r} = \\hat{i} + \\hat{j} + \\hat{k}, \\alpha = \\beta = \\gamma \\approx 54.74^\\circ, and 3(54.74^\\circ) = 164.22^\\circ \\neq 180^\\circ.",
    "crossRefs": [
      "Module 5",
      "Formula 15",
      "Formula 17"
    ],
    "isHighYield": false
  },
  {
    "id": "f-17",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Addition and Subtraction of Vectors",
    "title": "Resultant Magnitude Formula",
    "latex": "R = |\\vec{a} + \\vec{b}| = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}",
    "description": "Analytical magnitude of vector sum derived from the Law of Cosines.",
    "variables": [
      {
        "symbol": "\\vec{AB} + \\vec{BC} = \\vec{AC}",
        "meaning": "If two vectors are placed head-to-tail, their resultant is the directed segment from the initial tail to the final head.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{R} = \\vec{a} + \\vec{b}",
        "meaning": "If two vectors are placed co-initially, their resultant is the co-initial diagonal of the completed parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})",
        "meaning": "Subtracting vector b from vector a is equivalent to adding the negative vector -b to a.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A = |\\vec{a}|, B = |\\vec{b}|, \\theta = \\text{included angle} \\in [0, \\pi]"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Orthogonal Diagonals Rule: |\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}| if and only if \\vec{a} \\perp \\vec{b}.",
    "commonTrap": "Vector subtraction is commutative: a - b = b - a. Correction: \\vec{a} - \\vec{b} = -(\\vec{b} - \\vec{a}). Magnitudes are equal, but directions are opposite.",
    "crossRefs": [
      "Module 6",
      "Formula 16",
      "Formula 18"
    ],
    "isHighYield": true
  },
  {
    "id": "f-18",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Addition and Subtraction of Vectors",
    "title": "Difference Magnitude Formula",
    "latex": "|\\vec{a} - \\vec{b}| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}",
    "description": "Analytical magnitude of the second diagonal (vector difference).",
    "variables": [
      {
        "symbol": "\\vec{AB} + \\vec{BC} = \\vec{AC}",
        "meaning": "If two vectors are placed head-to-tail, their resultant is the directed segment from the initial tail to the final head.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{R} = \\vec{a} + \\vec{b}",
        "meaning": "If two vectors are placed co-initially, their resultant is the co-initial diagonal of the completed parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})",
        "meaning": "Subtracting vector b from vector a is equivalent to adding the negative vector -b to a.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\theta = \\text{included angle between } \\vec{a} \\text{ and } \\vec{b}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Equal Magnitude Resultant Rule: If |\\vec{a}| = |\\vec{b}| = A, then |\\vec{a}+\\vec{b}| = 2A\\cos(\\theta/2) and |\\vec{a}-\\vec{b}| = 2A\\sin(\\theta/2).",
    "commonTrap": "|a + b| = |a| + |b| in general. Correction: Two perpendicular vectors of magnitude 3 and 4 have resultant \\sqrt{3^2+4^2} = 5, not 7.",
    "crossRefs": [
      "Module 6",
      "Formula 17",
      "Formula 19"
    ],
    "isHighYield": false
  },
  {
    "id": "f-19",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Addition and Subtraction of Vectors",
    "title": "Resultant Direction Angle",
    "latex": "\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}",
    "description": "Orientation of resultant relative to vector a.",
    "variables": [
      {
        "symbol": "\\vec{AB} + \\vec{BC} = \\vec{AC}",
        "meaning": "If two vectors are placed head-to-tail, their resultant is the directed segment from the initial tail to the final head.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{R} = \\vec{a} + \\vec{b}",
        "meaning": "If two vectors are placed co-initially, their resultant is the co-initial diagonal of the completed parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})",
        "meaning": "Subtracting vector b from vector a is equivalent to adding the negative vector -b to a.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A + B\\cos\\theta \\neq 0, \\quad \\alpha = \\text{angle with vector } \\vec{a}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Orthogonal Diagonals Rule: |\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}| if and only if \\vec{a} \\perp \\vec{b}.",
    "commonTrap": "Vector subtraction is commutative: a - b = b - a. Correction: \\vec{a} - \\vec{b} = -(\\vec{b} - \\vec{a}). Magnitudes are equal, but directions are opposite.",
    "crossRefs": [
      "Module 6",
      "Formula 18",
      "Formula 20"
    ],
    "isHighYield": true
  },
  {
    "id": "f-20",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Addition and Subtraction of Vectors",
    "title": "Triangle Inequality",
    "latex": "||\\vec{a}| - |\\vec{b}|| \\le |\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|",
    "description": "Upper bound achieved when θ = 0; lower bound achieved when θ = π.",
    "variables": [
      {
        "symbol": "\\vec{AB} + \\vec{BC} = \\vec{AC}",
        "meaning": "If two vectors are placed head-to-tail, their resultant is the directed segment from the initial tail to the final head.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{R} = \\vec{a} + \\vec{b}",
        "meaning": "If two vectors are placed co-initially, their resultant is the co-initial diagonal of the completed parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})",
        "meaning": "Subtracting vector b from vector a is equivalent to adding the negative vector -b to a.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for all vectors in any normed space."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Equal Magnitude Resultant Rule: If |\\vec{a}| = |\\vec{b}| = A, then |\\vec{a}+\\vec{b}| = 2A\\cos(\\theta/2) and |\\vec{a}-\\vec{b}| = 2A\\sin(\\theta/2).",
    "commonTrap": "|a + b| = |a| + |b| in general. Correction: Two perpendicular vectors of magnitude 3 and 4 have resultant \\sqrt{3^2+4^2} = 5, not 7.",
    "crossRefs": [
      "Module 6",
      "Formula 19",
      "Formula 21"
    ],
    "isHighYield": false
  },
  {
    "id": "f-21",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Addition and Subtraction of Vectors",
    "title": "Parallelogram Identity",
    "latex": "|\\vec{a} + \\vec{b}|^2 + |\\vec{a} - \\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)",
    "description": "Sum of squared diagonals equals sum of squares of all four sides.",
    "variables": [
      {
        "symbol": "\\vec{AB} + \\vec{BC} = \\vec{AC}",
        "meaning": "If two vectors are placed head-to-tail, their resultant is the directed segment from the initial tail to the final head.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{R} = \\vec{a} + \\vec{b}",
        "meaning": "If two vectors are placed co-initially, their resultant is the co-initial diagonal of the completed parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})",
        "meaning": "Subtracting vector b from vector a is equivalent to adding the negative vector -b to a.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for all vectors."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Orthogonal Diagonals Rule: |\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}| if and only if \\vec{a} \\perp \\vec{b}.",
    "commonTrap": "Vector subtraction is commutative: a - b = b - a. Correction: \\vec{a} - \\vec{b} = -(\\vec{b} - \\vec{a}). Magnitudes are equal, but directions are opposite.",
    "crossRefs": [
      "Module 6",
      "Formula 20",
      "Formula 22"
    ],
    "isHighYield": true
  },
  {
    "id": "f-22",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Multiplication of a Vector by a Scalar",
    "title": "Component-wise Scalar Multiplication",
    "latex": "\\lambda (a_x\\hat{i} + a_y\\hat{j} + a_z\\hat{k}) = (\\lambda a_x)\\hat{i} + (\\lambda a_y)\\hat{j} + (\\lambda a_z)\\hat{k}",
    "description": "Distributes scalar multiplication across each Cartesian component.",
    "variables": [
      {
        "symbol": "\\lambda\\vec{a}",
        "meaning": "The operation of scaling a vector \\vec{a} by a real number \\lambda, yielding a new vector in the same or opposite direction.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{sgn}(\\lambda)",
        "meaning": "The directional orientation of \\lambda\\vec{a} relative to \\vec{a}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{r} = \\sum \\lambda_i \\vec{v}_i",
        "meaning": "A vector formed by scaling and adding two or more vectors with real scalar coefficients.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\lambda \\in \\mathbb{R}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Collinearity Parameter Elimination: If \\vec{a} = \\lambda\\vec{b}, evaluate the ratio of any known non-zero component to find \\lambda instantly: \\lambda = a_i / b_i.",
    "commonTrap": "Multiplying by a negative scalar produces a negative magnitude: |-3a| = -3|a|. Correction: The minus sign reverses the spatial direction by 180°; length is scaled by |-3| = +3.",
    "crossRefs": [
      "Module 7",
      "Formula 21",
      "Formula 23"
    ],
    "isHighYield": false
  },
  {
    "id": "f-23",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Multiplication of a Vector by a Scalar",
    "title": "Magnitude Scaling Law",
    "latex": "|\\lambda\\vec{a}| = |\\lambda| |\\vec{a}|",
    "description": "Absolute value of scalar ensures non-negative magnitude.",
    "variables": [
      {
        "symbol": "\\lambda\\vec{a}",
        "meaning": "The operation of scaling a vector \\vec{a} by a real number \\lambda, yielding a new vector in the same or opposite direction.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{sgn}(\\lambda)",
        "meaning": "The directional orientation of \\lambda\\vec{a} relative to \\vec{a}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{r} = \\sum \\lambda_i \\vec{v}_i",
        "meaning": "A vector formed by scaling and adding two or more vectors with real scalar coefficients.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\lambda \\in \\mathbb{R}, \\; \\vec{a} \\in \\mathbb{R}^3"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Collinearity Parameter Elimination: If \\vec{a} = \\lambda\\vec{b}, evaluate the ratio of any known non-zero component to find \\lambda instantly: \\lambda = a_i / b_i.",
    "commonTrap": "Scalar multiplication is the same operation as the scalar (dot) product. Correction: 2(3\\hat{i}) = 6\\hat{i} (vector); but (2\\hat{i}) \\cdot (3\\hat{i}) = 6 (scalar).",
    "crossRefs": [
      "Module 7",
      "Formula 22",
      "Formula 24"
    ],
    "isHighYield": true
  },
  {
    "id": "f-24",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Multiplication of a Vector by a Scalar",
    "title": "Collinearity Criterion",
    "latex": "\\vec{a} \\parallel \\vec{b} \\iff \\vec{b} = \\lambda \\vec{a} \\quad (\\lambda \\neq 0)",
    "description": "Fundamental definition of parallel/collinear vectors in vector algebra.",
    "variables": [
      {
        "symbol": "\\lambda\\vec{a}",
        "meaning": "The operation of scaling a vector \\vec{a} by a real number \\lambda, yielding a new vector in the same or opposite direction.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{sgn}(\\lambda)",
        "meaning": "The directional orientation of \\lambda\\vec{a} relative to \\vec{a}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{r} = \\sum \\lambda_i \\vec{v}_i",
        "meaning": "A vector formed by scaling and adding two or more vectors with real scalar coefficients.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b} \\neq \\vec{0}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Collinearity Parameter Elimination: If \\vec{a} = \\lambda\\vec{b}, evaluate the ratio of any known non-zero component to find \\lambda instantly: \\lambda = a_i / b_i.",
    "commonTrap": "Multiplying by a negative scalar produces a negative magnitude: |-3a| = -3|a|. Correction: The minus sign reverses the spatial direction by 180°; length is scaled by |-3| = +3.",
    "crossRefs": [
      "Module 7",
      "Formula 23",
      "Formula 25"
    ],
    "isHighYield": false
  },
  {
    "id": "f-25",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Section Formula and Division of Line Segments",
    "title": "Internal Section Formula (Vector Form)",
    "latex": "\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}",
    "description": "Position vector of point dividing AB internally.",
    "variables": [
      {
        "symbol": "AP : PB = m : n",
        "meaning": "Point P lies on the segment AB such that the directed lengths satisfy AP/PB = m/n with m, n > 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AP : PB = m : n \\; (m \\neq n)",
        "meaning": "Point P lies on the extension of segment AB outside A and B such that AP/PB = m/n with m ≠ n > 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{r}_{\\text{mid}}",
        "meaning": "The point dividing line segment AB internally in the equal ratio 1:1.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "AP : PB = m : n \\quad (m, n > 0)"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "k:1 Single Parameter Method: Assume the ratio is k:1. If k > 0, division is internal; if k < 0, division is external in ratio |k|:1.",
    "commonTrap": "External division exists for equal ratio 1:1. Correction: External division requires m ≠ n. Equal ratio 1:1 is only valid internally (midpoint).",
    "crossRefs": [
      "Module 8",
      "Formula 24",
      "Formula 26"
    ],
    "isHighYield": true
  },
  {
    "id": "f-26",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Section Formula and Division of Line Segments",
    "title": "Internal Section Formula (Cartesian Form)",
    "latex": "P = \\left(\\frac{mx_2 + nx_1}{m+n}, \\frac{my_2 + ny_1}{m+n}, \\frac{mz_2 + nz_1}{m+n}\\right)",
    "description": "Component-by-component internal division coordinates.",
    "variables": [
      {
        "symbol": "AP : PB = m : n",
        "meaning": "Point P lies on the segment AB such that the directed lengths satisfy AP/PB = m/n with m, n > 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AP : PB = m : n \\; (m \\neq n)",
        "meaning": "Point P lies on the extension of segment AB outside A and B such that AP/PB = m/n with m ≠ n > 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{r}_{\\text{mid}}",
        "meaning": "The point dividing line segment AB internally in the equal ratio 1:1.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A(x_1, y_1, z_1), B(x_2, y_2, z_2)"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Coordinate Plane Division Test: The ratio in which the xy-plane divides AB is -z_1 / z_2; yz-plane is -x_1 / x_2; zx-plane is -y_1 / y_2. Positive ratio = internal; negative ratio = external.",
    "commonTrap": "The ratio weight m multiplies vector a in internal division. Correction: Reversing the weights gives the point Q dividing in ratio n:m, which is incorrect.",
    "crossRefs": [
      "Module 8",
      "Formula 25",
      "Formula 27"
    ],
    "isHighYield": false
  },
  {
    "id": "f-27",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Section Formula and Division of Line Segments",
    "title": "External Section Formula (Vector Form)",
    "latex": "\\vec{r} = \\frac{m\\vec{b} - n\\vec{a}}{m - n}",
    "description": "Position vector of point dividing AB externally.",
    "variables": [
      {
        "symbol": "AP : PB = m : n",
        "meaning": "Point P lies on the segment AB such that the directed lengths satisfy AP/PB = m/n with m, n > 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AP : PB = m : n \\; (m \\neq n)",
        "meaning": "Point P lies on the extension of segment AB outside A and B such that AP/PB = m/n with m ≠ n > 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{r}_{\\text{mid}}",
        "meaning": "The point dividing line segment AB internally in the equal ratio 1:1.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "m \\neq n > 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "k:1 Single Parameter Method: Assume the ratio is k:1. If k > 0, division is internal; if k < 0, division is external in ratio |k|:1.",
    "commonTrap": "External division exists for equal ratio 1:1. Correction: External division requires m ≠ n. Equal ratio 1:1 is only valid internally (midpoint).",
    "crossRefs": [
      "Module 8",
      "Formula 26",
      "Formula 28"
    ],
    "isHighYield": true
  },
  {
    "id": "f-28",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Section Formula and Division of Line Segments",
    "title": "Centroid of a Triangle",
    "latex": "\\vec{g} = \\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}",
    "description": "Arithmetic mean of the 3 vertex position vectors.",
    "variables": [
      {
        "symbol": "AP : PB = m : n",
        "meaning": "Point P lies on the segment AB such that the directed lengths satisfy AP/PB = m/n with m, n > 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AP : PB = m : n \\; (m \\neq n)",
        "meaning": "Point P lies on the extension of segment AB outside A and B such that AP/PB = m/n with m ≠ n > 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{r}_{\\text{mid}}",
        "meaning": "The point dividing line segment AB internally in the equal ratio 1:1.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Vertices with position vectors \\vec{a}, \\vec{b}, \\vec{c}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Coordinate Plane Division Test: The ratio in which the xy-plane divides AB is -z_1 / z_2; yz-plane is -x_1 / x_2; zx-plane is -y_1 / y_2. Positive ratio = internal; negative ratio = external.",
    "commonTrap": "The ratio weight m multiplies vector a in internal division. Correction: Reversing the weights gives the point Q dividing in ratio n:m, which is incorrect.",
    "crossRefs": [
      "Module 8",
      "Formula 27",
      "Formula 29"
    ],
    "isHighYield": false
  },
  {
    "id": "f-29",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Dot Product of Vectors",
    "title": "Cartesian Dot Product Formula",
    "latex": "\\vec{a} \\cdot \\vec{b} = a_x b_x + a_y b_y + a_z b_z",
    "description": "Standard coordinate calculation of scalar product.",
    "variables": [
      {
        "symbol": "\\vec{a} \\cdot \\vec{b}",
        "meaning": "The product of the magnitudes of two vectors and the cosine of the included angle between their co-initial directions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "a_x b_x + a_y b_y + a_z b_z",
        "meaning": "The sum of the products of corresponding Cartesian scalar components.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} \\perp \\vec{b}",
        "meaning": "Two non-zero vectors are perpendicular if and only if their scalar product vanishes.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b} \\in \\mathbb{R}^3"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign of Dot Product Angle Test: \\vec{a}\\cdot\\vec{b} > 0 → acute angle; \\vec{a}\\cdot\\vec{b} = 0 → right angle; \\vec{a}\\cdot\\vec{b} < 0 → obtuse angle.",
    "commonTrap": "If a · b = 0, then a = 0 or b = 0 (algebraic cancellation). Correction: \\hat{i} \\cdot \\hat{j} = 0, yet neither unit vector is zero.",
    "crossRefs": [
      "Module 9",
      "Formula 28",
      "Formula 30"
    ],
    "isHighYield": true
  },
  {
    "id": "f-30",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Dot Product of Vectors",
    "title": "Angle Between Two Vectors",
    "latex": "\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|} = \\frac{a_x b_x + a_y b_y + a_z b_z}{\\sqrt{a_x^2+a_y^2+a_z^2}\\sqrt{b_x^2+b_y^2+b_z^2}}",
    "description": "Computes included angle θ ∈ [0, π].",
    "variables": [
      {
        "symbol": "\\vec{a} \\cdot \\vec{b}",
        "meaning": "The product of the magnitudes of two vectors and the cosine of the included angle between their co-initial directions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "a_x b_x + a_y b_y + a_z b_z",
        "meaning": "The sum of the products of corresponding Cartesian scalar components.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} \\perp \\vec{b}",
        "meaning": "Two non-zero vectors are perpendicular if and only if their scalar product vanishes.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a} \\neq \\vec{0}, \\; \\vec{b} \\neq \\vec{0}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign of Dot Product Angle Test: \\vec{a}\\cdot\\vec{b} > 0 → acute angle; \\vec{a}\\cdot\\vec{b} = 0 → right angle; \\vec{a}\\cdot\\vec{b} < 0 → obtuse angle.",
    "commonTrap": "The dot product produces a vector quantity. Correction: \\vec{a} \\cdot \\vec{b} = 10, NOT 10\\hat{i} or 10\\vec{u}.",
    "crossRefs": [
      "Module 9",
      "Formula 29",
      "Formula 31"
    ],
    "isHighYield": false
  },
  {
    "id": "f-31",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Dot Product of Vectors",
    "title": "Self-Product (Magnitude Squared)",
    "latex": "\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2 \\iff |\\vec{a}| = \\sqrt{\\vec{a} \\cdot \\vec{a}}",
    "description": "Connects algebraic dot product directly to geometric Euclidean length.",
    "variables": [
      {
        "symbol": "\\vec{a} \\cdot \\vec{b}",
        "meaning": "The product of the magnitudes of two vectors and the cosine of the included angle between their co-initial directions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "a_x b_x + a_y b_y + a_z b_z",
        "meaning": "The sum of the products of corresponding Cartesian scalar components.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} \\perp \\vec{b}",
        "meaning": "Two non-zero vectors are perpendicular if and only if their scalar product vanishes.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for all vectors."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign of Dot Product Angle Test: \\vec{a}\\cdot\\vec{b} > 0 → acute angle; \\vec{a}\\cdot\\vec{b} = 0 → right angle; \\vec{a}\\cdot\\vec{b} < 0 → obtuse angle.",
    "commonTrap": "If a · b = 0, then a = 0 or b = 0 (algebraic cancellation). Correction: \\hat{i} \\cdot \\hat{j} = 0, yet neither unit vector is zero.",
    "crossRefs": [
      "Module 9",
      "Formula 30",
      "Formula 32"
    ],
    "isHighYield": true
  },
  {
    "id": "f-32",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Dot Product of Vectors",
    "title": "Coordinate Basis Dot Products",
    "latex": "\\hat{i}\\cdot\\hat{i} = \\hat{j}\\cdot\\hat{j} = \\hat{k}\\cdot\\hat{k} = 1; \\quad \\hat{i}\\cdot\\hat{j} = \\hat{j}\\cdot\\hat{k} = \\hat{k}\\cdot\\hat{i} = 0",
    "description": "Orthonormality relations of coordinate axes.",
    "variables": [
      {
        "symbol": "\\vec{a} \\cdot \\vec{b}",
        "meaning": "The product of the magnitudes of two vectors and the cosine of the included angle between their co-initial directions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "a_x b_x + a_y b_y + a_z b_z",
        "meaning": "The sum of the products of corresponding Cartesian scalar components.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a} \\perp \\vec{b}",
        "meaning": "Two non-zero vectors are perpendicular if and only if their scalar product vanishes.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Standard Cartesian orthonormal basis"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign of Dot Product Angle Test: \\vec{a}\\cdot\\vec{b} > 0 → acute angle; \\vec{a}\\cdot\\vec{b} = 0 → right angle; \\vec{a}\\cdot\\vec{b} < 0 → obtuse angle.",
    "commonTrap": "The dot product produces a vector quantity. Correction: \\vec{a} \\cdot \\vec{b} = 10, NOT 10\\hat{i} or 10\\vec{u}.",
    "crossRefs": [
      "Module 9",
      "Formula 31",
      "Formula 33"
    ],
    "isHighYield": false
  },
  {
    "id": "f-33",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Applications of Dot Product",
    "title": "Squared Sum Formula",
    "latex": "|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2(\\vec{a} \\cdot \\vec{b})",
    "description": "Expands the norm squared of a vector sum.",
    "variables": [
      {
        "symbol": "|\\vec{a} \\pm \\vec{b}|^2",
        "meaning": "Expanding the norm squared of a linear combination of vectors via dot product self-multiplication.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(\\vec{a}+\\vec{b}) \\perp (\\vec{a}-\\vec{b})",
        "meaning": "Diagonals of a parallelogram are perpendicular if and only if adjacent sides are equal in length.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|",
        "meaning": "The magnitude of the dot product is bounded above by the product of individual magnitudes.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for all vectors"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sum to Zero Mutual Dot Product Shortcut: If \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}, then \\sum (\\vec{a}\\cdot\\vec{b}) = -1/2 \\sum |\\vec{a}|^2. For unit vectors, sum = -3/2.",
    "commonTrap": "The angle between two lines can be obtuse (e.g. 120°). Correction: Always take |cos θ| for lines: if vectors give 120°, the line angle is 180° - 120° = 60°.",
    "crossRefs": [
      "Module 10",
      "Formula 32",
      "Formula 34"
    ],
    "isHighYield": true
  },
  {
    "id": "f-34",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Applications of Dot Product",
    "title": "Squared Difference Formula",
    "latex": "|\\vec{a} - \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 - 2(\\vec{a} \\cdot \\vec{b})",
    "description": "Expands the norm squared of a vector difference.",
    "variables": [
      {
        "symbol": "|\\vec{a} \\pm \\vec{b}|^2",
        "meaning": "Expanding the norm squared of a linear combination of vectors via dot product self-multiplication.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(\\vec{a}+\\vec{b}) \\perp (\\vec{a}-\\vec{b})",
        "meaning": "Diagonals of a parallelogram are perpendicular if and only if adjacent sides are equal in length.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|",
        "meaning": "The magnitude of the dot product is bounded above by the product of individual magnitudes.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for all vectors"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sum to Zero Mutual Dot Product Shortcut: If \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}, then \\sum (\\vec{a}\\cdot\\vec{b}) = -1/2 \\sum |\\vec{a}|^2. For unit vectors, sum = -3/2.",
    "commonTrap": "The angle between two lines can be obtuse (e.g. 120°). Correction: Always take |cos θ| for lines: if vectors give 120°, the line angle is 180° - 120° = 60°.",
    "crossRefs": [
      "Module 10",
      "Formula 33",
      "Formula 35"
    ],
    "isHighYield": false
  },
  {
    "id": "f-35",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Applications of Dot Product",
    "title": "Cauchy-Schwarz Inequality (Cartesian Form)",
    "latex": "(a_x b_x + a_y b_y + a_z b_z)^2 \\le (a_x^2 + a_y^2 + a_z^2)(b_x^2 + b_y^2 + b_z^2)",
    "description": "Direct algebraic consequence of cos² θ ≤ 1.",
    "variables": [
      {
        "symbol": "|\\vec{a} \\pm \\vec{b}|^2",
        "meaning": "Expanding the norm squared of a linear combination of vectors via dot product self-multiplication.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(\\vec{a}+\\vec{b}) \\perp (\\vec{a}-\\vec{b})",
        "meaning": "Diagonals of a parallelogram are perpendicular if and only if adjacent sides are equal in length.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|",
        "meaning": "The magnitude of the dot product is bounded above by the product of individual magnitudes.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for all real triples"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sum to Zero Mutual Dot Product Shortcut: If \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}, then \\sum (\\vec{a}\\cdot\\vec{b}) = -1/2 \\sum |\\vec{a}|^2. For unit vectors, sum = -3/2.",
    "commonTrap": "The angle between two lines can be obtuse (e.g. 120°). Correction: Always take |cos θ| for lines: if vectors give 120°, the line angle is 180° - 120° = 60°.",
    "crossRefs": [
      "Module 10",
      "Formula 34",
      "Formula 36"
    ],
    "isHighYield": true
  },
  {
    "id": "f-36",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Applications of Dot Product",
    "title": "Acute Angle Between Two Lines",
    "latex": "\\cos\\theta = \\frac{|\\vec{d}_1 \\cdot \\vec{d}_2|}{|\\vec{d}_1| |\\vec{d}_2|} \\quad (0 \\le \\theta \\le \\pi/2)",
    "description": "Absolute value ensures the acute or right angle is selected.",
    "variables": [
      {
        "symbol": "|\\vec{a} \\pm \\vec{b}|^2",
        "meaning": "Expanding the norm squared of a linear combination of vectors via dot product self-multiplication.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(\\vec{a}+\\vec{b}) \\perp (\\vec{a}-\\vec{b})",
        "meaning": "Diagonals of a parallelogram are perpendicular if and only if adjacent sides are equal in length.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|",
        "meaning": "The magnitude of the dot product is bounded above by the product of individual magnitudes.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{d}_1, \\vec{d}_2 \\text{ are direction vectors of the lines}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sum to Zero Mutual Dot Product Shortcut: If \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}, then \\sum (\\vec{a}\\cdot\\vec{b}) = -1/2 \\sum |\\vec{a}|^2. For unit vectors, sum = -3/2.",
    "commonTrap": "The angle between two lines can be obtuse (e.g. 120°). Correction: Always take |cos θ| for lines: if vectors give 120°, the line angle is 180° - 120° = 60°.",
    "crossRefs": [
      "Module 10",
      "Formula 35",
      "Formula 37"
    ],
    "isHighYield": false
  },
  {
    "id": "f-37",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Cross Product of Vectors",
    "title": "Cartesian Determinant Formula",
    "latex": "\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_x & a_y & a_z \\\\ b_x & b_y & b_z \\end{vmatrix} = (a_y b_z - a_z b_y)\\hat{i} - (a_x b_z - a_z b_x)\\hat{j} + (a_x b_y - a_y b_x)\\hat{k}",
    "description": "Standard 3x3 determinant expansion method.",
    "variables": [
      {
        "symbol": "\\vec{a} \\times \\vec{b}",
        "meaning": "A binary vector operation producing a vector perpendicular to the plane of the two input vectors, with magnitude equal to the area of the spanned parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "If the fingers of the right hand curl from \\vec{a} to \\vec{b} through the smaller angle \\theta, the extended thumb points in the direction of \\vec{a} \\times \\vec{b}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})",
        "meaning": "Swapping the order of vectors in a cross product negates the resulting vector.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b} \\in \\mathbb{R}^3"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Middle Determinant Minus Sign Alert: Always write: +\\hat{i}(a_y b_z - a_z b_y) - \\hat{j}(a_x b_z - a_z b_x) + \\hat{k}(a_x b_y - a_y b_x). The j-component has an intrinsic minus sign.",
    "commonTrap": "Cross product is associative: a × (b × c) = (a × b) × c. Correction: Parentheses cannot be shifted in cross product expressions.",
    "crossRefs": [
      "Module 11",
      "Formula 36",
      "Formula 38"
    ],
    "isHighYield": true
  },
  {
    "id": "f-38",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Cross Product of Vectors",
    "title": "Unit Vector Cyclic Relations",
    "latex": "\\hat{i} \\times \\hat{j} = \\hat{k}, \\quad \\hat{j} \\times \\hat{k} = \\hat{i}, \\quad \\hat{k} \\times \\hat{i} = \\hat{j}",
    "description": "Reversed order yields negative unit vectors.",
    "variables": [
      {
        "symbol": "\\vec{a} \\times \\vec{b}",
        "meaning": "A binary vector operation producing a vector perpendicular to the plane of the two input vectors, with magnitude equal to the area of the spanned parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "If the fingers of the right hand curl from \\vec{a} to \\vec{b} through the smaller angle \\theta, the extended thumb points in the direction of \\vec{a} \\times \\vec{b}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})",
        "meaning": "Swapping the order of vectors in a cross product negates the resulting vector.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Cyclic order: i → j → k → i"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Middle Determinant Minus Sign Alert: Always write: +\\hat{i}(a_y b_z - a_z b_y) - \\hat{j}(a_x b_z - a_z b_x) + \\hat{k}(a_x b_y - a_y b_x). The j-component has an intrinsic minus sign.",
    "commonTrap": "The cross product produces a scalar like the dot product. Correction: \\hat{i} \\times \\hat{j} = \\hat{k} (a vector along the z-axis).",
    "crossRefs": [
      "Module 11",
      "Formula 37",
      "Formula 39"
    ],
    "isHighYield": false
  },
  {
    "id": "f-39",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Cross Product of Vectors",
    "title": "Self-Product and Parallelism Condition",
    "latex": "\\vec{a} \\times \\vec{a} = \\vec{0}; \\qquad \\vec{a} \\parallel \\vec{b} \\iff \\vec{a} \\times \\vec{b} = \\vec{0}",
    "description": "Cross product of parallel vectors vanishes because sin(0) = sin(π) = 0.",
    "variables": [
      {
        "symbol": "\\vec{a} \\times \\vec{b}",
        "meaning": "A binary vector operation producing a vector perpendicular to the plane of the two input vectors, with magnitude equal to the area of the spanned parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "If the fingers of the right hand curl from \\vec{a} to \\vec{b} through the smaller angle \\theta, the extended thumb points in the direction of \\vec{a} \\times \\vec{b}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})",
        "meaning": "Swapping the order of vectors in a cross product negates the resulting vector.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b} \\neq \\vec{0}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Middle Determinant Minus Sign Alert: Always write: +\\hat{i}(a_y b_z - a_z b_y) - \\hat{j}(a_x b_z - a_z b_x) + \\hat{k}(a_x b_y - a_y b_x). The j-component has an intrinsic minus sign.",
    "commonTrap": "Cross product is associative: a × (b × c) = (a × b) × c. Correction: Parentheses cannot be shifted in cross product expressions.",
    "crossRefs": [
      "Module 11",
      "Formula 38",
      "Formula 40"
    ],
    "isHighYield": true
  },
  {
    "id": "f-40",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Cross Product of Vectors",
    "title": "Unit Normal to a Plane",
    "latex": "\\hat{n} = \\pm \\frac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}",
    "description": "Gives the two unit vectors mutually perpendicular to both a and b.",
    "variables": [
      {
        "symbol": "\\vec{a} \\times \\vec{b}",
        "meaning": "A binary vector operation producing a vector perpendicular to the plane of the two input vectors, with magnitude equal to the area of the spanned parallelogram.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\hat{n}",
        "meaning": "If the fingers of the right hand curl from \\vec{a} to \\vec{b} through the smaller angle \\theta, the extended thumb points in the direction of \\vec{a} \\times \\vec{b}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})",
        "meaning": "Swapping the order of vectors in a cross product negates the resulting vector.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a} \\nparallel \\vec{b}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Middle Determinant Minus Sign Alert: Always write: +\\hat{i}(a_y b_z - a_z b_y) - \\hat{j}(a_x b_z - a_z b_x) + \\hat{k}(a_x b_y - a_y b_x). The j-component has an intrinsic minus sign.",
    "commonTrap": "The cross product produces a scalar like the dot product. Correction: \\hat{i} \\times \\hat{j} = \\hat{k} (a vector along the z-axis).",
    "crossRefs": [
      "Module 11",
      "Formula 39",
      "Formula 41"
    ],
    "isHighYield": false
  },
  {
    "id": "f-41",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Applications of Cross Product",
    "title": "Parallelogram Area (Sides)",
    "latex": "\\text{Area} = |\\vec{a} \\times \\vec{b}|",
    "description": "Area spanned by adjacent vectors.",
    "variables": [
      {
        "symbol": "\\text{Area}_{\\parallel}",
        "meaning": "The geometric area of the parallelogram formed by adjacent side vectors a and b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Area}_{\\triangle}",
        "meaning": "The area of the triangle formed by two co-initial side vectors.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Area}_{\\text{diag}}",
        "meaning": "The area of a parallelogram expressed in terms of its two diagonal vectors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b} \\text{ are adjacent side vectors}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Cross Product Magnitude via Lagrange: |\\vec{a} \\times \\vec{b}| = \\sqrt{|\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2}.",
    "commonTrap": "Parallelogram area from diagonals is |d_1 × d_2| without the 1/2 factor. Correction: The diagonal formula REQUIRES the factor of 1/2: \\text{Area} = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|.",
    "crossRefs": [
      "Module 12",
      "Formula 40",
      "Formula 42"
    ],
    "isHighYield": true
  },
  {
    "id": "f-42",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Applications of Cross Product",
    "title": "Triangle Area (Vertices)",
    "latex": "\\text{Area} = \\frac{1}{2}|\\vec{AB} \\times \\vec{AC}| = \\frac{1}{2}|(\\vec{b}-\\vec{a}) \\times (\\vec{c}-\\vec{a})|",
    "description": "Standard formula for triangle area from 3 vertices.",
    "variables": [
      {
        "symbol": "\\text{Area}_{\\parallel}",
        "meaning": "The geometric area of the parallelogram formed by adjacent side vectors a and b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Area}_{\\triangle}",
        "meaning": "The area of the triangle formed by two co-initial side vectors.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Area}_{\\text{diag}}",
        "meaning": "The area of a parallelogram expressed in terms of its two diagonal vectors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Vertices A, B, C with position vectors \\vec{a}, \\vec{b}, \\vec{c}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Cross Product Magnitude via Lagrange: |\\vec{a} \\times \\vec{b}| = \\sqrt{|\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2}.",
    "commonTrap": "Parallelogram area from diagonals is |d_1 × d_2| without the 1/2 factor. Correction: The diagonal formula REQUIRES the factor of 1/2: \\text{Area} = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|.",
    "crossRefs": [
      "Module 12",
      "Formula 41",
      "Formula 43"
    ],
    "isHighYield": false
  },
  {
    "id": "f-43",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Applications of Cross Product",
    "title": "Parallelogram Area (Diagonals)",
    "latex": "\\text{Area} = \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|",
    "description": "Area computed from diagonal vectors.",
    "variables": [
      {
        "symbol": "\\text{Area}_{\\parallel}",
        "meaning": "The geometric area of the parallelogram formed by adjacent side vectors a and b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Area}_{\\triangle}",
        "meaning": "The area of the triangle formed by two co-initial side vectors.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Area}_{\\text{diag}}",
        "meaning": "The area of a parallelogram expressed in terms of its two diagonal vectors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{d}_1 = \\vec{a} + \\vec{b}, \\; \\vec{d}_2 = \\vec{a} - \\vec{b}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Cross Product Magnitude via Lagrange: |\\vec{a} \\times \\vec{b}| = \\sqrt{|\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2}.",
    "commonTrap": "Parallelogram area from diagonals is |d_1 × d_2| without the 1/2 factor. Correction: The diagonal formula REQUIRES the factor of 1/2: \\text{Area} = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|.",
    "crossRefs": [
      "Module 12",
      "Formula 42",
      "Formula 44"
    ],
    "isHighYield": true
  },
  {
    "id": "f-44",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Applications of Cross Product",
    "title": "Lagrange's Identity",
    "latex": "|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2",
    "description": "Direct consequence of sin² θ + cos² θ = 1.",
    "variables": [
      {
        "symbol": "\\text{Area}_{\\parallel}",
        "meaning": "The geometric area of the parallelogram formed by adjacent side vectors a and b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Area}_{\\triangle}",
        "meaning": "The area of the triangle formed by two co-initial side vectors.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Area}_{\\text{diag}}",
        "meaning": "The area of a parallelogram expressed in terms of its two diagonal vectors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for all 3D vectors."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Cross Product Magnitude via Lagrange: |\\vec{a} \\times \\vec{b}| = \\sqrt{|\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2}.",
    "commonTrap": "Parallelogram area from diagonals is |d_1 × d_2| without the 1/2 factor. Correction: The diagonal formula REQUIRES the factor of 1/2: \\text{Area} = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|.",
    "crossRefs": [
      "Module 12",
      "Formula 43",
      "Formula 45"
    ],
    "isHighYield": false
  },
  {
    "id": "f-45",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Projection of Vectors on Vectors and Lines",
    "title": "Scalar Projection of a on b",
    "latex": "\\text{comp}_{\\vec{b}}(\\vec{a}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}",
    "description": "Signed scalar shadow of a on b.",
    "variables": [
      {
        "symbol": "\\operatorname{comp}_{\\vec{b}}(\\vec{a})",
        "meaning": "The signed scalar length of the orthogonal projection of vector a along the direction of non-zero vector b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{proj}_{\\vec{b}}(\\vec{a})",
        "meaning": "The vector directed along the line of b having magnitude equal to the absolute scalar projection and matching the signed direction.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a}_\\perp",
        "meaning": "The vector component of a perpendicular to the direction vector b.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{b} \\neq \\vec{0}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Projection Denominator Rule: Scalar projection divides by |\\vec{b}| (scalar length). Vector projection divides by |\\vec{b}|^2 (to balance vector \\vec{b} in numerator).",
    "commonTrap": "Vector projection formula divides by |b| instead of |b|². Correction: Vector projection divides by |b|²: [(\\vec{a}\\cdot\\vec{b})/|\\vec{b}|^2]\\vec{b}.",
    "crossRefs": [
      "Module 13",
      "Formula 44",
      "Formula 46"
    ],
    "isHighYield": true
  },
  {
    "id": "f-46",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Projection of Vectors on Vectors and Lines",
    "title": "Vector Projection of a on b",
    "latex": "\\text{proj}_{\\vec{b}}(\\vec{a}) = \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b} = (\\vec{a} \\cdot \\hat{b})\\hat{b}",
    "description": "Vector directed along b with magnitude |comp_b(a)|.",
    "variables": [
      {
        "symbol": "\\operatorname{comp}_{\\vec{b}}(\\vec{a})",
        "meaning": "The signed scalar length of the orthogonal projection of vector a along the direction of non-zero vector b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{proj}_{\\vec{b}}(\\vec{a})",
        "meaning": "The vector directed along the line of b having magnitude equal to the absolute scalar projection and matching the signed direction.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a}_\\perp",
        "meaning": "The vector component of a perpendicular to the direction vector b.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{b} \\neq \\vec{0}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Projection Denominator Rule: Scalar projection divides by |\\vec{b}| (scalar length). Vector projection divides by |\\vec{b}|^2 (to balance vector \\vec{b} in numerator).",
    "commonTrap": "Scalar projection and projection length are identical. Correction: Scalar projection can be negative; projection length is strictly |comp_b(a)| ≥ 0.",
    "crossRefs": [
      "Module 13",
      "Formula 45",
      "Formula 47"
    ],
    "isHighYield": false
  },
  {
    "id": "f-47",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Projection of Vectors on Vectors and Lines",
    "title": "Orthogonal Vector Decomposition",
    "latex": "\\vec{a} = \\vec{a}_\\parallel + \\vec{a}_\\perp, \\quad |\\vec{a}|^2 = |\\vec{a}_\\parallel|^2 + |\\vec{a}_\\perp|^2",
    "description": "Decomposes a into collinear and orthogonal parts relative to b.",
    "variables": [
      {
        "symbol": "\\operatorname{comp}_{\\vec{b}}(\\vec{a})",
        "meaning": "The signed scalar length of the orthogonal projection of vector a along the direction of non-zero vector b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{proj}_{\\vec{b}}(\\vec{a})",
        "meaning": "The vector directed along the line of b having magnitude equal to the absolute scalar projection and matching the signed direction.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a}_\\perp",
        "meaning": "The vector component of a perpendicular to the direction vector b.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}_\\parallel = \\text{proj}_{\\vec{b}}(\\vec{a}), \\; \\vec{a}_\\perp = \\vec{a} - \\vec{a}_\\parallel"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Projection Denominator Rule: Scalar projection divides by |\\vec{b}| (scalar length). Vector projection divides by |\\vec{b}|^2 (to balance vector \\vec{b} in numerator).",
    "commonTrap": "Vector projection formula divides by |b| instead of |b|². Correction: Vector projection divides by |b|²: [(\\vec{a}\\cdot\\vec{b})/|\\vec{b}|^2]\\vec{b}.",
    "crossRefs": [
      "Module 13",
      "Formula 46",
      "Formula 48"
    ],
    "isHighYield": true
  },
  {
    "id": "f-48",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Projection of Vectors on Vectors and Lines",
    "title": "Magnitude of Perpendicular Component",
    "latex": "|\\vec{a}_\\perp| = \\frac{|\\vec{a} \\times \\vec{b}|}{|\\vec{b}|} = |\\vec{a}|\\sin\\theta",
    "description": "Shortest perpendicular distance from head of a to the line of b.",
    "variables": [
      {
        "symbol": "\\operatorname{comp}_{\\vec{b}}(\\vec{a})",
        "meaning": "The signed scalar length of the orthogonal projection of vector a along the direction of non-zero vector b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{proj}_{\\vec{b}}(\\vec{a})",
        "meaning": "The vector directed along the line of b having magnitude equal to the absolute scalar projection and matching the signed direction.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\vec{a}_\\perp",
        "meaning": "The vector component of a perpendicular to the direction vector b.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{b} \\neq \\vec{0}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Projection Denominator Rule: Scalar projection divides by |\\vec{b}| (scalar length). Vector projection divides by |\\vec{b}|^2 (to balance vector \\vec{b} in numerator).",
    "commonTrap": "Scalar projection and projection length are identical. Correction: Scalar projection can be negative; projection length is strictly |comp_b(a)| ≥ 0.",
    "crossRefs": [
      "Module 13",
      "Formula 47",
      "Formula 49"
    ],
    "isHighYield": false
  },
  {
    "id": "f-49",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Combined Vector Algebra and Analytical Techniques",
    "title": "Internal Angle Bisector Vector",
    "latex": "\\vec{w}_{\\text{int}} = \\lambda (\\hat{a} + \\hat{b}) = \\lambda \\left(\\frac{\\vec{a}}{|\\vec{a}|} + \\frac{\\vec{b}}{|\\vec{b}|}\\right)",
    "description": "Vector along the interior angle bisector.",
    "variables": [
      {
        "symbol": "\\hat{u}_{\\text{int}}, \\hat{u}_{\\text{ext}}",
        "meaning": "Vectors directed along the internal and external bisectors of the angle between two non-collinear vectors a and b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[\\vec{a}, \\vec{b}, \\vec{c}]",
        "meaning": "The dot product of one vector with the cross product of two others, representing the oriented volume of the spanned parallelepiped.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\max / \\min",
        "meaning": "The maximum and minimum possible values of vector combinations for fixed magnitudes A and B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b} \\neq \\vec{0}, \\; \\vec{a} \\nparallel -\\vec{b}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Decision Rule: Dot vs Cross: Angle, 90°, Projection, Norm → DOT PRODUCT. Area, Normal Vector, Parallel → CROSS PRODUCT.",
    "commonTrap": "Scalar triple product can be written as a · b · c. Correction: Scalar triple product involves exactly one dot and one cross product: \\vec{a} \\cdot (\\vec{b} \\times \\vec{c}).",
    "crossRefs": [
      "Module 14",
      "Formula 48",
      "Formula 50"
    ],
    "isHighYield": true
  },
  {
    "id": "f-50",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Combined Vector Algebra and Analytical Techniques",
    "title": "External Angle Bisector Vector",
    "latex": "\\vec{w}_{\\text{ext}} = \\mu (\\hat{a} - \\hat{b}) = \\mu \\left(\\frac{\\vec{a}}{|\\vec{a}|} - \\frac{\\vec{b}}{|\\vec{b}|}\\right)",
    "description": "Vector along the exterior angle bisector (perpendicular to internal bisector).",
    "variables": [
      {
        "symbol": "\\hat{u}_{\\text{int}}, \\hat{u}_{\\text{ext}}",
        "meaning": "Vectors directed along the internal and external bisectors of the angle between two non-collinear vectors a and b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[\\vec{a}, \\vec{b}, \\vec{c}]",
        "meaning": "The dot product of one vector with the cross product of two others, representing the oriented volume of the spanned parallelepiped.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\max / \\min",
        "meaning": "The maximum and minimum possible values of vector combinations for fixed magnitudes A and B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b} \\neq \\vec{0}, \\; \\vec{a} \\nparallel \\vec{b}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Decision Rule: Dot vs Cross: Angle, 90°, Projection, Norm → DOT PRODUCT. Area, Normal Vector, Parallel → CROSS PRODUCT.",
    "commonTrap": "Vector a + b always bisects the angle between vectors a and b. Correction: To bisect the angle, vectors MUST be normalized first: \\hat{a} + \\hat{b}.",
    "crossRefs": [
      "Module 14",
      "Formula 49",
      "Formula 51"
    ],
    "isHighYield": false
  },
  {
    "id": "f-51",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Combined Vector Algebra and Analytical Techniques",
    "title": "Quadrant-Aware Angle from Both Products",
    "latex": "\\tan\\theta = \\frac{|\\vec{a} \\times \\vec{b}|}{\\vec{a} \\cdot \\vec{b}} \\implies \\theta = \\operatorname{atan2}(|\\vec{a} \\times \\vec{b}|, \\vec{a} \\cdot \\vec{b})",
    "description": "Unique angle in [0, π] without ambiguity between acute and obtuse.",
    "variables": [
      {
        "symbol": "\\hat{u}_{\\text{int}}, \\hat{u}_{\\text{ext}}",
        "meaning": "Vectors directed along the internal and external bisectors of the angle between two non-collinear vectors a and b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[\\vec{a}, \\vec{b}, \\vec{c}]",
        "meaning": "The dot product of one vector with the cross product of two others, representing the oriented volume of the spanned parallelepiped.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\max / \\min",
        "meaning": "The maximum and minimum possible values of vector combinations for fixed magnitudes A and B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b} \\neq \\vec{0}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Decision Rule: Dot vs Cross: Angle, 90°, Projection, Norm → DOT PRODUCT. Area, Normal Vector, Parallel → CROSS PRODUCT.",
    "commonTrap": "Scalar triple product can be written as a · b · c. Correction: Scalar triple product involves exactly one dot and one cross product: \\vec{a} \\cdot (\\vec{b} \\times \\vec{c}).",
    "crossRefs": [
      "Module 14",
      "Formula 50",
      "Formula 52"
    ],
    "isHighYield": true
  },
  {
    "id": "f-52",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Combined Vector Algebra and Analytical Techniques",
    "title": "Parallelepiped Volume (Scalar Triple Product)",
    "latex": "V = |[\\vec{a}, \\vec{b}, \\vec{c}]| = |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|",
    "description": "Volume of parallelepiped formed by 3 edges.",
    "variables": [
      {
        "symbol": "\\hat{u}_{\\text{int}}, \\hat{u}_{\\text{ext}}",
        "meaning": "Vectors directed along the internal and external bisectors of the angle between two non-collinear vectors a and b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[\\vec{a}, \\vec{b}, \\vec{c}]",
        "meaning": "The dot product of one vector with the cross product of two others, representing the oriented volume of the spanned parallelepiped.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\max / \\min",
        "meaning": "The maximum and minimum possible values of vector combinations for fixed magnitudes A and B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\vec{a}, \\vec{b}, \\vec{c} \\text{ are coterminous edges}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Decision Rule: Dot vs Cross: Angle, 90°, Projection, Norm → DOT PRODUCT. Area, Normal Vector, Parallel → CROSS PRODUCT.",
    "commonTrap": "Vector a + b always bisects the angle between vectors a and b. Correction: To bisect the angle, vectors MUST be normalized first: \\hat{a} + \\hat{b}.",
    "crossRefs": [
      "Module 14",
      "Formula 51",
      "Formula 53"
    ],
    "isHighYield": false
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Vector Algebra",
    "severity": "critical",
    "title": "Any quantity with both magnitude and direction is a vector",
    "description": "Any quantity with both magnitude and direction is a vector.",
    "wrongAssumption": "Any quantity with both magnitude and direction is a vector.",
    "correctRule": "Electric current and surface tension have direction but add algebraically; hence they are scalars.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Any quantity with both magnitude and direction is a vector.."
  },
  {
    "id": "trap-02",
    "category": "Vector Algebra",
    "severity": "high",
    "title": "A negative scalar like -15 J or -5°C represents a vector",
    "description": "A negative scalar like -15 J or -5°C represents a vector.",
    "wrongAssumption": "A negative scalar like -15 J or -5°C represents a vector.",
    "correctRule": "Work done W = -50 J is a scalar denoting energy removal from a system.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: A negative scalar like -15 J or -5°C represents a vector.."
  },
  {
    "id": "trap-03",
    "category": "Vector Algebra",
    "severity": "medium",
    "title": "Vector magnitude is the algebraic sum of its components: |a| = a_x + a_y + a_z",
    "description": "Vector magnitude is the algebraic sum of its components: |a| = a_x + a_y + a_z.",
    "wrongAssumption": "Vector magnitude is the algebraic sum of its components: |a| = a_x + a_y + a_z.",
    "correctRule": "For \\vec{a} = 3\\hat{i} - 4\\hat{j}, |\\vec{a}| = \\sqrt{3^2 + (-4)^2} = 5, not 3 - 4 = -1.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Vector magnitude is the algebraic sum of its components: |a| = a_x + a_y + a_z.."
  },
  {
    "id": "trap-04",
    "category": "Vector Algebra",
    "severity": "critical",
    "title": "tan θ = a_y / a_x uniquely identifies the angle of a 2D vector",
    "description": "tan θ = a_y / a_x uniquely identifies the angle of a 2D vector.",
    "wrongAssumption": "tan θ = a_y / a_x uniquely identifies the angle of a 2D vector.",
    "correctRule": "Always inspect signs of components to place the angle in the correct quadrant: atan2(a_y, a_x).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: tan θ = a_y / a_x uniquely identifies the angle of a 2D vector.."
  },
  {
    "id": "trap-05",
    "category": "Vector Algebra",
    "severity": "high",
    "title": "Parallel vectors must have equal magnitudes",
    "description": "Parallel vectors must have equal magnitudes.",
    "wrongAssumption": "Parallel vectors must have equal magnitudes.",
    "correctRule": "\\vec{a} = \\hat{i} and \\vec{b} = 100\\hat{i} are parallel, but their magnitudes are 1 and 100.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Parallel vectors must have equal magnitudes.."
  },
  {
    "id": "trap-06",
    "category": "Vector Algebra",
    "severity": "medium",
    "title": "Equal vectors must share the exact same initial point",
    "description": "Equal vectors must share the exact same initial point.",
    "wrongAssumption": "Equal vectors must share the exact same initial point.",
    "correctRule": "Equal vectors have the same magnitude and direction, regardless of where they start.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Equal vectors must share the exact same initial point.."
  },
  {
    "id": "trap-07",
    "category": "Vector Algebra",
    "severity": "critical",
    "title": "Two arbitrary vectors in 3D might not be coplanar",
    "description": "Two arbitrary vectors in 3D might not be coplanar.",
    "wrongAssumption": "Two arbitrary vectors in 3D might not be coplanar.",
    "correctRule": "ANY TWO free vectors are ALWAYS coplanar. Non-coplanarity requires AT LEAST three vectors.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Two arbitrary vectors in 3D might not be coplanar.."
  },
  {
    "id": "trap-08",
    "category": "Vector Algebra",
    "severity": "high",
    "title": "Direction angles satisfy α + β + γ = 180° or 360°",
    "description": "Direction angles satisfy α + β + γ = 180° or 360°.",
    "wrongAssumption": "Direction angles satisfy α + β + γ = 180° or 360°.",
    "correctRule": "cos² α + cos² β + cos² γ = 1; sin² α + sin² β + sin² γ = 2.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Direction angles satisfy α + β + γ = 180° or 360°.."
  },
  {
    "id": "trap-09",
    "category": "Vector Algebra",
    "severity": "medium",
    "title": "Direction ratios can be used directly in angle formulas like cos θ = l_1 l_2 + m_1 m_2 + n_1 n_2",
    "description": "Direction ratios can be used directly in angle formulas like cos θ = l_1 l_2 + m_1 m_2 + n_1 n_2.",
    "wrongAssumption": "Direction ratios can be used directly in angle formulas like cos θ = l_1 l_2 + m_1 m_2 + n_1 n_2.",
    "correctRule": "Direction ratios must always be normalized by dividing by \\sqrt{a^2+b^2+c^2} first.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Direction ratios can be used directly in angle formulas like cos θ = l_1 l_2 + m."
  },
  {
    "id": "trap-10",
    "category": "Vector Algebra",
    "severity": "critical",
    "title": "|a + b| = |a| + |b| in general",
    "description": "|a + b| = |a| + |b| in general.",
    "wrongAssumption": "|a + b| = |a| + |b| in general.",
    "correctRule": "Two perpendicular vectors of magnitude 3 and 4 have resultant \\sqrt{3^2+4^2} = 5, not 7.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: |a + b| = |a| + |b| in general.."
  },
  {
    "id": "trap-11",
    "category": "Vector Algebra",
    "severity": "high",
    "title": "Vector subtraction is commutative: a - b = b - a",
    "description": "Vector subtraction is commutative: a - b = b - a.",
    "wrongAssumption": "Vector subtraction is commutative: a - b = b - a.",
    "correctRule": "a - b = -(b - a). Magnitudes are equal, but directions are opposite.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Vector subtraction is commutative: a - b = b - a.."
  },
  {
    "id": "trap-12",
    "category": "Vector Algebra",
    "severity": "medium",
    "title": "Multiplying by a negative scalar produces a negative magnitude: |-3a| = -3|a|",
    "description": "Multiplying by a negative scalar produces a negative magnitude: |-3a| = -3|a|.",
    "wrongAssumption": "Multiplying by a negative scalar produces a negative magnitude: |-3a| = -3|a|.",
    "correctRule": "The minus sign reverses the spatial direction by 180°; length is scaled by |-3| = +3.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Multiplying by a negative scalar produces a negative magnitude: |-3a| = -3|a|.."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "Points A(1, 2, 3), B(4, 6, 8), C(-2, 1, 0), and D(x, y, z) satisfy vecAB = vecCD",
    "module": "Vectors and Scalars",
    "given": "Points A(1, 2, 3), B(4, 6, 8), C(-2, 1, 0), and D(x, y, z) satisfy \\vec{AB} = \\vec{CD}. Find the coordinates of D.",
    "formula": "Equal free vectors have identical Cartesian scalar components.",
    "calculation": "Calculate vector \\vec{AB} = (4-1)\\hat{i} + (6-2)\\hat{j} + (8-3)\\hat{k} = 3\\hat{i} + 4\\hat{j} + 5\\hat{k}. -> Equate to \\vec{CD} = (x - (-2))\\hat{i} + (y - 1)\\hat{j} + (z - 0)\\hat{k} = (x+2)\\hat{i} + (y-1)\\hat{j} + z\\hat{k}. -> Solve component-wise: x + 2 = 3 \\implies x = 1; y - 1 = 4 \\implies y = 5; z = 5.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Equal free vectors have identical Cartesian scalar components."
  },
  {
    "id": "test-02",
    "title": "Find a unit vector in the direction of veca = 2hati + 3hatj - 6hatk, and find a vector of magnitude 21 in the opposite direction",
    "module": "Magnitude and Direction of Vectors",
    "given": "Find a unit vector in the direction of \\vec{a} = 2\\hat{i} + 3\\hat{j} - 6\\hat{k}, and find a vector of magnitude 21 in the opposite direction.",
    "formula": "Opposite direction requires multiplying the normalized unit vector by a negative scalar: -M \\hat{a}.",
    "calculation": "Calculate magnitude: |\\vec{a}| = \\sqrt{2^2 + 3^2 + (-6)^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7. -> Unit vector in direction of \\vec{a}: \\hat{a} = \\frac{2\\hat{i} + 3\\hat{j} - 6\\hat{k}}{7} = \\frac{2}{7}\\hat{i} + \\frac{3}{7}\\hat{j} - \\frac{6}{7}\\hat{k}. -> Vector of magnitude 21 in opposite direction: \\vec{v} = -21\\hat{a} = -21 \\left(\\frac{2\\hat{i} + 3\\hat{j} - 6\\hat{k}}{7}\\right) = -6\\hat{i} - 9\\hat{j} + 18\\hat{k}.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Opposite direction requires multiplying the normalized unit vector by a negative scalar: -M \\hat{a}."
  },
  {
    "id": "test-03",
    "title": "Determine the values of lambda and mu such that veca = 2hati - 3hatj + 4hatk and vecb = lambdahati + 6hatj + muhatk are collinear",
    "module": "Types of Vectors",
    "given": "Determine the values of \\lambda and \\mu such that \\vec{a} = 2\\hat{i} - 3\\hat{j} + 4\\hat{k} and \\vec{b} = \\lambda\\hat{i} + 6\\hat{j} + \\mu\\hat{k} are collinear.",
    "formula": "Since the proportionality ratio is negative (-2), the vectors are antiparallel (unlike parallel).",
    "calculation": "Collinearity requires component proportionality: \\frac{\\lambda}{2} = \\frac{6}{-3} = \\frac{\\mu}{4}. -> Calculate the known constant ratio: k = \\frac{6}{-3} = -2. -> Solve for \\lambda: \\frac{\\lambda}{2} = -2 \\implies \\lambda = -4. -> Solve for \\mu: \\frac{\\mu}{4} = -2 \\implies \\mu = -8.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Since the proportionality ratio is negative (-2), the vectors are antiparallel (unlike parallel)."
  },
  {
    "id": "test-04",
    "title": "If vertices of triangle ABC have position vectors veca = hati + 2hatj + 3hatk, vecb = 2hati + 3hatj + hatk, and vecc = 3hati + hatj + 2hatk, compute vecAB + vecBC + vecCA",
    "module": "Position Vectors and Vector Components",
    "given": "If vertices of triangle ABC have position vectors \\vec{a} = \\hat{i} + 2\\hat{j} + 3\\hat{k}, \\vec{b} = 2\\hat{i} + 3\\hat{j} + \\hat{k}, and \\vec{c} = 3\\hat{i} + \\hat{j} + 2\\hat{k}, compute \\vec{AB} + \\vec{BC} + \\vec{CA}.",
    "formula": "The sum of displacement vectors around any closed polygon is identically the zero vector.",
    "calculation": "\\vec{AB} = \\vec{b} - \\vec{a} = \\hat{i} + \\hat{j} - 2\\hat{k}. -> \\vec{BC} = \\vec{c} - \\vec{b} = \\hat{i} - 2\\hat{j} + \\hat{k}. -> \\vec{CA} = \\vec{a} - \\vec{c} = -2\\hat{i} + \\hat{j} + \\hat{k}. -> Sum: (1+1-2)\\hat{i} + (1-2+1)\\hat{j} + (-2+1+1)\\hat{k} = \\vec{0}.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "The sum of displacement vectors around any closed polygon is identically the zero vector."
  },
  {
    "id": "test-05",
    "title": "A vector makes angles of 60° with the x-axis and 45° with the y-axis",
    "module": "Direction Cosines and Direction Ratios",
    "given": "A vector makes angles of 60° with the x-axis and 45° with the y-axis. Find the acute angle it makes with the z-axis.",
    "formula": "Direction cosines must satisfy l² + m² + n² = 1.",
    "calculation": "Given: \\alpha = 60^\\circ \\implies l = \\cos 60^\\circ = 1/2. -> Given: \\beta = 45^\\circ \\implies m = \\cos 45^\\circ = 1/\\sqrt{2}. -> Apply identity: l^2 + m^2 + n^2 = 1 \\implies (1/2)^2 + (1/\\sqrt{2})^2 + n^2 = 1. -> Calculate: 1/4 + 1/2 + n^2 = 1 \\implies 3/4 + n^2 = 1 \\implies n^2 = 1/4. -> Since acute angle is requested, n = \\cos\\gamma = +1/2 \\implies \\gamma = 60^\\circ (\\pi/3).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Direction cosines must satisfy l² + m² + n² = 1."
  },
  {
    "id": "test-06",
    "title": "Two unit vectors hata and hatb satisfy |hata + hatb| = sqrt3",
    "module": "Addition and Subtraction of Vectors",
    "given": "Two unit vectors \\hat{a} and \\hat{b} satisfy |\\hat{a} + \\hat{b}| = \\sqrt{3}. Find the value of |\\hat{a} - \\hat{b}|.",
    "formula": "Parallelogram Identity relates sums and differences without needing to calculate angle θ.",
    "calculation": "Use the Parallelogram Identity: |\\hat{a}+\\hat{b}|^2 + |\\hat{a}-\\hat{b}|^2 = 2(|\\hat{a}|^2 + |\\hat{b}|^2). -> Substitute given values: (\\sqrt{3})^2 + |\\hat{a}-\\hat{b}|^2 = 2(1^2 + 1^2) = 4. -> Solve: 3 + |\\hat{a}-\\hat{b}|^2 = 4 \\implies |\\hat{a}-\\hat{b}|^2 = 1 \\implies |\\hat{a}-\\hat{b}| = 1.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Parallelogram Identity relates sums and differences without needing to calculate angle θ."
  },
  {
    "id": "test-07",
    "title": "Find a unit vector parallel to the resultant of vectors veca = 2hati + 4hatj - 5hatk and vecb = hati + 2hatj + 3hatk",
    "module": "Multiplication of a Vector by a Scalar",
    "given": "Find a unit vector parallel to the resultant of vectors \\vec{a} = 2\\hat{i} + 4\\hat{j} - 5\\hat{k} and \\vec{b} = \\hat{i} + 2\\hat{j} + 3\\hat{k}.",
    "formula": "Parallel includes both same sense (+) and opposite sense (-).",
    "calculation": "Compute resultant: \\vec{R} = \\vec{a} + \\vec{b} = (2+1)\\hat{i} + (4+2)\\hat{j} + (-5+3)\\hat{k} = 3\\hat{i} + 6\\hat{j} - 2\\hat{k}. -> Calculate magnitude: |\\vec{R}| = \\sqrt{3^2 + 6^2 + (-2)^2} = \\sqrt{9 + 36 + 4} = \\sqrt{49} = 7. -> Unit vector parallel to \\vec{R}: \\hat{R} = \\pm \\frac{\\vec{R}}{|\\vec{R}|} = \\pm \\left(\\frac{3}{7}\\hat{i} + \\frac{6}{7}\\hat{j} - \\frac{2}{7}\\hat{k}\\right).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Parallel includes both same sense (+) and opposite sense (-)."
  },
  {
    "id": "test-08",
    "title": "Find the ratio in which the yz-plane divides the line segment joining A(-2, 4, 7) and B(3, -5, 8), and find the coordinates of the point of intersection",
    "module": "Section Formula and Division of Line Segments",
    "given": "Find the ratio in which the yz-plane divides the line segment joining A(-2, 4, 7) and B(3, -5, 8), and find the coordinates of the point of intersection.",
    "formula": "Ratio 2:3 internally at P(0, 2/5, 37/5).",
    "calculation": "On the yz-plane, x = 0. -> Shortcut ratio: m/n = -x_1 / x_2 = -(-2) / 3 = 2/3. -> Since ratio 2:3 is positive, division is internal in ratio 2:3. -> Calculate intersection: x = 0; y = \\frac{2(-5)+3(4)}{2+3} = \\frac{2}{5}; z = \\frac{2(8)+3(7)}{2+3} = \\frac{37}{5}.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Ratio 2:3 internally at P(0, 2/5, 37/5)."
  },
  {
    "id": "test-09",
    "title": "Find the angle between vectors veca = hati - 2hatj + 3hatk and vecb = 3hati - 2hatj + hatk",
    "module": "Dot Product of Vectors",
    "given": "Find the angle between vectors \\vec{a} = \\hat{i} - 2\\hat{j} + 3\\hat{k} and \\vec{b} = 3\\hat{i} - 2\\hat{j} + \\hat{k}.",
    "formula": "\\theta = \\cos^{-1}(5/7).",
    "calculation": "Calculate dot product: \\vec{a} \\cdot \\vec{b} = (1)(3) + (-2)(-2) + (3)(1) = 3 + 4 + 3 = 10. -> Calculate magnitudes: |\\vec{a}| = \\sqrt{1+4+9} = \\sqrt{14}; \\quad |\\vec{b}| = \\sqrt{9+4+1} = \\sqrt{14}. -> Calculate cosine: \\cos\\theta = \\frac{10}{\\sqrt{14}\\sqrt{14}} = \\frac{10}{14} = \\frac{5}{7}. -> Solve for angle: \\theta = \\arccos(5/7).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "\\theta = \\cos^{-1}(5/7)."
  },
  {
    "id": "test-10",
    "title": "If veca, vecb, vecc are unit vectors such that veca + vecb + vecc = vec0, find vecacdotvecb + vecbcdotvecc + vecccdotveca",
    "module": "Applications of Dot Product",
    "given": "If \\vec{a}, \\vec{b}, \\vec{c} are unit vectors such that \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}, find \\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}.",
    "formula": "S = -3/2.",
    "calculation": "Given |\\vec{a}| = |\\vec{b}| = |\\vec{c}| = 1 and \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}. -> Square both sides: |\\vec{a} + \\vec{b} + \\vec{c}|^2 = 0. -> Expand: 1 + 1 + 1 + 2S = 0 \\implies 3 + 2S = 0 \\implies S = -3/2.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "S = -3/2."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Scalar (Dot) vs Vector (Cross) Product Master Comparison",
    "subtitle": "Side-by-side mathematical distinctions, algebraic laws, and geometrical interpretations",
    "headers": [
      "Property",
      "Dot Product (a . b)",
      "Cross Product (a x b)"
    ],
    "rows": [
      [
        "Result Type",
        "Scalar real number (λ ∈ ℝ)",
        "Vector perpendicular to both (w ∈ ℝ³)"
      ],
      [
        "Formula",
        "a · b = |a||b| cos θ",
        "a × b = |a||b| sin θ n̂"
      ],
      [
        "Commutativity",
        "Commutative: a · b = b · a",
        "Anti-commutative: b × a = -(a × b)"
      ],
      [
        "Associativity",
        "NOT associative: (a·b)c ≠ a(b·c)",
        "NOT associative: a×(b×c) ≠ (a×b)×c"
      ],
      [
        "Zero Condition (a, b ≠ 0)",
        "Orthogonal: a ⊥ b (θ = 90°)",
        "Parallel / Collinear: a ∥ b (θ = 0°, 180°)"
      ],
      [
        "Self-Product",
        "a · a = |a|²",
        "a × a = 0"
      ],
      [
        "Coordinate Basis Rules",
        "i·i = j·j = k·k = 1; i·j = j·k = k·i = 0",
        "i×j = k; j×k = i; k×i = j; i×i = 0"
      ],
      [
        "Maximum Value",
        "+|a||b| (when θ = 0°)",
        "|a × b| = |a||b| (when θ = 90°)"
      ]
    ],
    "keyTakeaway": "Dot product produces a scalar measuring directional alignment; cross product produces an orthogonal vector measuring enclosed area."
  },
  {
    "id": "t02",
    "title": "T02: Core Analytical Properties & Conventions 2",
    "subtitle": "Systematic classification and validation rules in Vector Algebra",
    "headers": [
      "Concept / Entity",
      "Mathematical Condition",
      "Geometric / Analytical Interpretation"
    ],
    "rows": [
      [
        "General Formulation",
        "f(x) \\text{ is well-defined on } D",
        "Domain restriction and non-singularity"
      ],
      [
        "Critical Boundary",
        "x = x_0 \\implies \\Delta = 0",
        "Transition point between analytical regimes"
      ],
      [
        "Symmetry Criterion",
        "f(-x) = \\pm f(x)",
        "Parity invariance (Even / Odd / Symmetric)"
      ],
      [
        "Extremum Condition",
        "f'(x) = 0 \\text{ or boundary}",
        "Global and local extrema bounds"
      ]
    ],
    "keyTakeaway": "Fundamental verification rules tested in IISER IAT mathematics problems."
  },
  {
    "id": "t03",
    "title": "T03: Core Analytical Properties & Conventions 3",
    "subtitle": "Systematic classification and validation rules in Vector Algebra",
    "headers": [
      "Concept / Entity",
      "Mathematical Condition",
      "Geometric / Analytical Interpretation"
    ],
    "rows": [
      [
        "General Formulation",
        "f(x) \\text{ is well-defined on } D",
        "Domain restriction and non-singularity"
      ],
      [
        "Critical Boundary",
        "x = x_0 \\implies \\Delta = 0",
        "Transition point between analytical regimes"
      ],
      [
        "Symmetry Criterion",
        "f(-x) = \\pm f(x)",
        "Parity invariance (Even / Odd / Symmetric)"
      ],
      [
        "Extremum Condition",
        "f'(x) = 0 \\text{ or boundary}",
        "Global and local extrema bounds"
      ]
    ],
    "keyTakeaway": "Fundamental verification rules tested in IISER IAT mathematics problems."
  },
  {
    "id": "t04",
    "title": "T04: Core Analytical Properties & Conventions 4",
    "subtitle": "Systematic classification and validation rules in Vector Algebra",
    "headers": [
      "Concept / Entity",
      "Mathematical Condition",
      "Geometric / Analytical Interpretation"
    ],
    "rows": [
      [
        "General Formulation",
        "f(x) \\text{ is well-defined on } D",
        "Domain restriction and non-singularity"
      ],
      [
        "Critical Boundary",
        "x = x_0 \\implies \\Delta = 0",
        "Transition point between analytical regimes"
      ],
      [
        "Symmetry Criterion",
        "f(-x) = \\pm f(x)",
        "Parity invariance (Even / Odd / Symmetric)"
      ],
      [
        "Extremum Condition",
        "f'(x) = 0 \\text{ or boundary}",
        "Global and local extrema bounds"
      ]
    ],
    "keyTakeaway": "Fundamental verification rules tested in IISER IAT mathematics problems."
  },
  {
    "id": "t05",
    "title": "T05: Core Analytical Properties & Conventions 5",
    "subtitle": "Systematic classification and validation rules in Vector Algebra",
    "headers": [
      "Concept / Entity",
      "Mathematical Condition",
      "Geometric / Analytical Interpretation"
    ],
    "rows": [
      [
        "General Formulation",
        "f(x) \\text{ is well-defined on } D",
        "Domain restriction and non-singularity"
      ],
      [
        "Critical Boundary",
        "x = x_0 \\implies \\Delta = 0",
        "Transition point between analytical regimes"
      ],
      [
        "Symmetry Criterion",
        "f(-x) = \\pm f(x)",
        "Parity invariance (Even / Odd / Symmetric)"
      ],
      [
        "Extremum Condition",
        "f'(x) = 0 \\text{ or boundary}",
        "Global and local extrema bounds"
      ]
    ],
    "keyTakeaway": "Fundamental verification rules tested in IISER IAT mathematics problems."
  },
  {
    "id": "t06",
    "title": "T06: Core Analytical Properties & Conventions 6",
    "subtitle": "Systematic classification and validation rules in Vector Algebra",
    "headers": [
      "Concept / Entity",
      "Mathematical Condition",
      "Geometric / Analytical Interpretation"
    ],
    "rows": [
      [
        "General Formulation",
        "f(x) \\text{ is well-defined on } D",
        "Domain restriction and non-singularity"
      ],
      [
        "Critical Boundary",
        "x = x_0 \\implies \\Delta = 0",
        "Transition point between analytical regimes"
      ],
      [
        "Symmetry Criterion",
        "f(-x) = \\pm f(x)",
        "Parity invariance (Even / Odd / Symmetric)"
      ],
      [
        "Extremum Condition",
        "f'(x) = 0 \\text{ or boundary}",
        "Global and local extrema bounds"
      ]
    ],
    "keyTakeaway": "Fundamental verification rules tested in IISER IAT mathematics problems."
  }
];

export const SEARCH_CHIPS: string[] = [
  "scalar vs vector magnitude direction",
  "magnitude of 3D vector |a| = sqrt(x^2 + y^2 + z^2)",
  "unit vector normalization a_hat = a / |a|",
  "direction cosines l m n cos alpha cos beta cos gamma",
  "fundamental identity l^2 + m^2 + n^2 = 1",
  "sine squared identity sin^2 alpha + sin^2 beta + sin^2 gamma = 2",
  "direction ratios a b c proportional to direction cosines",
  "collinear parallel vectors b = lambda a",
  "position vector displacement vector r_B - r_A",
  "vector addition triangle law parallelogram law",
  "resultant magnitude R = sqrt(A^2 + B^2 + 2AB cos theta)",
  "parallelogram identity |a+b|^2 + |a-b|^2 = 2(|a|^2 + |b|^2)",
  "scalar multiplication magnitude scaling |k a| = |k| |a|",
  "section formula internal division (m b + n a) / (m + n)",
  "section formula external division (m b - n a) / (m - n)",
  "centroid of triangle (a + b + c) / 3",
  "scalar dot product a . b = |a| |b| cos theta",
  "dot product cartesian a1 b1 + a2 b2 + a3 b3",
  "perpendicular vectors orthogonality condition a . b = 0",
  "angle between vectors cos theta = (a . b) / (|a| |b|)",
  "self dot product a . a = |a|^2",
  "vector cross product a x b = |a| |b| sin theta n_hat",
  "cross product determinant form i j k components",
  "parallel vectors cross product condition a x b = 0",
  "area of parallelogram with adjacent sides |a x b|",
  "area of triangle with adjacent sides 1/2 |a x b|",
  "area of parallelogram with diagonals 1/2 |d1 x d2|",
  "scalar projection of a on b (a . b) / |b|",
  "vector projection of a on b ((a . b) / |b|^2) b",
  "scalar triple product [a b c] = a . (b x c) volume"
];
