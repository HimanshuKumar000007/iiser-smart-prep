// =======================================================================
// IISER SmartPrep — Coordinate Geometry: Lines & Conics Vault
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
  rows: string[][];
  keyTakeaway: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    "id": "m01",
    "number": 1,
    "title": "Cartesian Coordinate System & Foundations",
    "shortTitle": "Cartesian System",
    "cardCount": 5,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Shifting of Origin & Transformation of Coordinates",
    "shortTitle": "Shifting of Origin",
    "cardCount": 2,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Slope & Inclination of Straight Lines",
    "shortTitle": "Slope & Inclination",
    "cardCount": 2,
    "icon": "Zap",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Angle Between Two Lines & Orthogonality Conditions",
    "shortTitle": "Angle Between Lines",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "The 6 Standard Forms of Straight Line Equations",
    "shortTitle": "Forms of Straight Lines",
    "cardCount": 6,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "General Linear Equations & Line Intersections",
    "shortTitle": "Line Relationships",
    "cardCount": 3,
    "icon": "BookOpen",
    "accent": "amber"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Distance of a Point from a Line & Parallel Line Separation",
    "shortTitle": "Point-Line Distance",
    "cardCount": 5,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Conic Sections & Degenerate Conics from 3D Cones",
    "shortTitle": "Conic Sections Overview",
    "cardCount": 2,
    "icon": "Sigma",
    "accent": "purple"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Circle: Standard, General & Diameter Forms",
    "shortTitle": "Circle Equations",
    "cardCount": 4,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Circle Properties, Tangents & Power of a Point",
    "shortTitle": "Circle Properties",
    "cardCount": 4,
    "icon": "Sparkles",
    "accent": "amber"
  },
  {
    "id": "m11",
    "number": 11,
    "title": "Parabola: The 4 Standard Forms & Structural Properties",
    "shortTitle": "Parabola Standard Forms",
    "cardCount": 4,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m12",
    "number": 12,
    "title": "Parabola: Parametric Coordinates, Focal Chords & Tangents",
    "shortTitle": "Parabola Applications",
    "cardCount": 4,
    "icon": "BookOpen",
    "accent": "purple"
  },
  {
    "id": "m13",
    "number": 13,
    "title": "Ellipse: Standard Forms, Geometry & String Property",
    "shortTitle": "Ellipse Standard Forms",
    "cardCount": 5,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m14",
    "number": 14,
    "title": "Hyperbola: Standard Forms, Asymptotes & Rectangular Hyperbola",
    "shortTitle": "Hyperbola Standard Forms",
    "cardCount": 5,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m15",
    "number": 15,
    "title": "Master Conic Comparison, Second-Degree Classification & Synthesis",
    "shortTitle": "Conic Comparison & Synthesis",
    "cardCount": 2,
    "icon": "Zap",
    "accent": "emerald"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Cartesian Coordinate System & Foundations",
    "title": "Distance Formula",
    "latex": "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
    "description": "Euclidean distance between points P_1(x_1, y_1) and P_2(x_2, y_2).",
    "variables": [
      {
        "symbol": "\\mathbb{R}^2",
        "meaning": "A plane defined by two mutually perpendicular directed lines (x-axis and y-axis) intersecting at origin (0, 0), establishing a bijection between points and ordered pairs (x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x, y",
        "meaning": "The abscissa x is the perpendicular directed distance from the y-axis; the ordinate y is the perpendicular directed distance from the x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m:n",
        "meaning": "A ratio dividing a directed segment AB. Internal division means the point lies between A and B (positive ratio m/n > 0); external division means the point lies on the line extension outside segment AB (treated as negative ratio -n).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Area of Polygon (Shoelace Formula): List vertices in counterclockwise order (x_1, y_1), ..., (x_n, y_n), repeat (x_1, y_1). Sum cross-products downward minus cross-products upward, divide by 2.",
    "commonTrap": "Writing external division as (mx_2 + nx_1)/(m - n). Correction: Correct formula is (mx_2 - nx_1)/(m - n).",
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
    "category": "Cartesian Coordinate System & Foundations",
    "title": "Section Formula (Internal & External)",
    "latex": "P = \\left( \\frac{m x_2 \\pm n x_1}{m \\pm n}, \\; \\frac{m y_2 \\pm n y_1}{m \\pm n} \\right)",
    "description": "Divides line segment AB in ratio m:n.",
    "variables": [
      {
        "symbol": "\\mathbb{R}^2",
        "meaning": "A plane defined by two mutually perpendicular directed lines (x-axis and y-axis) intersecting at origin (0, 0), establishing a bijection between points and ordered pairs (x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x, y",
        "meaning": "The abscissa x is the perpendicular directed distance from the y-axis; the ordinate y is the perpendicular directed distance from the x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m:n",
        "meaning": "A ratio dividing a directed segment AB. Internal division means the point lies between A and B (positive ratio m/n > 0); external division means the point lies on the line extension outside segment AB (treated as negative ratio -n).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "m \\pm n \\neq 0; \\; + \\text{ for internal, } - \\text{ for external}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Collinearity Test via Determinant: To check if 3 points are collinear, evaluate determinant |x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)| = 0. Faster than finding two slopes when coefficients are fractions.",
    "commonTrap": "Assuming a point with a zero coordinate belongs to Quadrant I or II. Correction: Points on coordinate axes do not belong to any quadrant.",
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
    "moduleId": 1,
    "category": "Cartesian Coordinate System & Foundations",
    "title": "Midpoint Formula",
    "latex": "M = \\left( \\frac{x_1 + x_2}{2}, \\; \\frac{y_1 + y_2}{2} \\right)",
    "description": "Special case of section formula with m : n = 1 : 1.",
    "variables": [
      {
        "symbol": "\\mathbb{R}^2",
        "meaning": "A plane defined by two mutually perpendicular directed lines (x-axis and y-axis) intersecting at origin (0, 0), establishing a bijection between points and ordered pairs (x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x, y",
        "meaning": "The abscissa x is the perpendicular directed distance from the y-axis; the ordinate y is the perpendicular directed distance from the x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m:n",
        "meaning": "A ratio dividing a directed segment AB. Internal division means the point lies between A and B (positive ratio m/n > 0); external division means the point lies on the line extension outside segment AB (treated as negative ratio -n).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Area of Polygon (Shoelace Formula): List vertices in counterclockwise order (x_1, y_1), ..., (x_n, y_n), repeat (x_1, y_1). Sum cross-products downward minus cross-products upward, divide by 2.",
    "commonTrap": "Writing external division as (mx_2 + nx_1)/(m - n). Correction: Correct formula is (mx_2 - nx_1)/(m - n).",
    "crossRefs": [
      "Module 1",
      "Formula 2",
      "Formula 4"
    ],
    "isHighYield": true
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Cartesian Coordinate System & Foundations",
    "title": "Area of Triangle (Determinant Form)",
    "latex": "\\Delta = \\frac{1}{2} \\left| \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} \\right| = \\frac{1}{2} |x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|",
    "description": "Area is always non-negative. Zero area implies collinearity.",
    "variables": [
      {
        "symbol": "\\mathbb{R}^2",
        "meaning": "A plane defined by two mutually perpendicular directed lines (x-axis and y-axis) intersecting at origin (0, 0), establishing a bijection between points and ordered pairs (x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x, y",
        "meaning": "The abscissa x is the perpendicular directed distance from the y-axis; the ordinate y is the perpendicular directed distance from the x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m:n",
        "meaning": "A ratio dividing a directed segment AB. Internal division means the point lies between A and B (positive ratio m/n > 0); external division means the point lies on the line extension outside segment AB (treated as negative ratio -n).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Collinearity Test via Determinant: To check if 3 points are collinear, evaluate determinant |x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)| = 0. Faster than finding two slopes when coefficients are fractions.",
    "commonTrap": "Assuming a point with a zero coordinate belongs to Quadrant I or II. Correction: Points on coordinate axes do not belong to any quadrant.",
    "crossRefs": [
      "Module 1",
      "Formula 3",
      "Formula 5"
    ],
    "isHighYield": true
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Cartesian Coordinate System & Foundations",
    "title": "Centroid of Triangle",
    "latex": "G = \\left( \\frac{x_1 + x_2 + x_3}{3}, \\; \\frac{y_1 + y_2 + y_3}{3} \\right)",
    "description": "Point of concurrency of the medians, dividing each median in ratio 2:1.",
    "variables": [
      {
        "symbol": "\\mathbb{R}^2",
        "meaning": "A plane defined by two mutually perpendicular directed lines (x-axis and y-axis) intersecting at origin (0, 0), establishing a bijection between points and ordered pairs (x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x, y",
        "meaning": "The abscissa x is the perpendicular directed distance from the y-axis; the ordinate y is the perpendicular directed distance from the x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m:n",
        "meaning": "A ratio dividing a directed segment AB. Internal division means the point lies between A and B (positive ratio m/n > 0); external division means the point lies on the line extension outside segment AB (treated as negative ratio -n).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Area of Polygon (Shoelace Formula): List vertices in counterclockwise order (x_1, y_1), ..., (x_n, y_n), repeat (x_1, y_1). Sum cross-products downward minus cross-products upward, divide by 2.",
    "commonTrap": "Writing external division as (mx_2 + nx_1)/(m - n). Correction: Correct formula is (mx_2 - nx_1)/(m - n).",
    "crossRefs": [
      "Module 1",
      "Formula 4",
      "Formula 6"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Shifting of Origin & Transformation of Coordinates",
    "title": "Coordinate Transformation Laws",
    "latex": "x = X + h, \\quad y = Y + k \\iff X = x - h, \\quad Y = y - k",
    "description": "Substitute x = X + h and y = Y + k into an existing equation f(x, y) = 0 to get the new equation F(X, Y) = 0.",
    "variables": [
      {
        "symbol": "Translation",
        "meaning": "Shifting the origin of the coordinate system to a new point (h, k) while keeping the axes parallel to their original directions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "X = x - h, \\quad Y = y - k",
        "meaning": "Direct relationship between old coordinates (x, y) and new transformed coordinates (X, Y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Invariance",
        "meaning": "Pure translation of axes preserves Euclidean distances between any two points and the slope of any straight line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Derivative Trick for Conic Center: To find the origin (h, k) that eliminates first-degree terms in F(x, y) = 0, solve simultaneous partial derivatives: ∂F/∂x = 0 and ∂F/∂y = 0.",
    "commonTrap": "Substituting X = x + h when transforming an equation. Correction: To transform f(x, y) = 0 into new system, substitute x = X + h, y = Y + k.",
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
    "moduleId": 2,
    "category": "Shifting of Origin & Transformation of Coordinates",
    "title": "Origin to Eliminate First-Degree Linear Terms",
    "latex": "h = \\frac{hf - bg}{ab - h^2}, \\quad k = \\frac{gh - af}{ab - h^2}",
    "description": "Center of the conic ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0.",
    "variables": [
      {
        "symbol": "Translation",
        "meaning": "Shifting the origin of the coordinate system to a new point (h, k) while keeping the axes parallel to their original directions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "X = x - h, \\quad Y = y - k",
        "meaning": "Direct relationship between old coordinates (x, y) and new transformed coordinates (X, Y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Invariance",
        "meaning": "Pure translation of axes preserves Euclidean distances between any two points and the slope of any straight line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "ab - h^2 \\neq 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Derivative Trick for Conic Center: To find the origin (h, k) that eliminates first-degree terms in F(x, y) = 0, solve simultaneous partial derivatives: ∂F/∂x = 0 and ∂F/∂y = 0.",
    "commonTrap": "Substituting X = x + h when transforming an equation. Correction: To transform f(x, y) = 0 into new system, substitute x = X + h, y = Y + k.",
    "crossRefs": [
      "Module 2",
      "Formula 6",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Slope & Inclination of Straight Lines",
    "title": "Slope through Two Points",
    "latex": "m = \\frac{y_2 - y_1}{x_2 - x_1}",
    "description": "Vertical change divided by horizontal change.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "The angle θ formed by the line with the positive x-axis measured in the anticlockwise direction, where 0^\\circ \\le \\theta < 180^\\circ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m = \\tan\\theta",
        "meaning": "The tangent of the inclination angle θ. Represents the rate of vertical change with respect to horizontal change (rise over run).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "x_1 \\neq x_2"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant General Form Slope: In 3x + 4y - 7 = 0, slope is simply -3/4. For 5x - 2y + 1 = 0, slope is -5/(-2) = 5/2.",
    "commonTrap": "Assuming inclination can be 180° or negative. Correction: Always ensure 0° ≤ θ < 180°.",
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
    "category": "Slope & Inclination of Straight Lines",
    "title": "Slope from General Form Ax + By + C = 0",
    "latex": "m = -\\frac{A}{B}",
    "description": "Slope of any non-vertical general linear equation.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "The angle θ formed by the line with the positive x-axis measured in the anticlockwise direction, where 0^\\circ \\le \\theta < 180^\\circ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m = \\tan\\theta",
        "meaning": "The tangent of the inclination angle θ. Represents the rate of vertical change with respect to horizontal change (rise over run).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "B \\neq 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant General Form Slope: In 3x + 4y - 7 = 0, slope is simply -3/4. For 5x - 2y + 1 = 0, slope is -5/(-2) = 5/2.",
    "commonTrap": "Writing slope of vertical line x = 3 as 0. Correction: Vertical line has undefined slope; horizontal line has slope 0.",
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
    "category": "Angle Between Two Lines & Orthogonality Conditions",
    "title": "Acute Angle Between Two Lines",
    "latex": "\\tan\\theta = \\left| \\frac{m_2 - m_1}{1 + m_1 m_2} \\right|",
    "description": "Yields the acute angle θ in [0, 90°]. The obtuse angle is 180° - θ.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "The smaller non-negative angle θ in [0, π/2] formed at the intersection of two straight lines.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Parallel",
        "meaning": "Two lines with slopes m_1 and m_2 are parallel if and only if m_1 = m_2, or in general forms A_1/A_2 = B_1/B_2 ≠ C_1/C_2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Perpendicular",
        "meaning": "Two lines are perpendicular if and only if m_1 m_2 = -1 (one is negative reciprocal of the other), or A_1 A_2 + B_1 B_2 = 0.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "1 + m_1 m_2 \\neq 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Perpendicular Line Construction: To write a line perpendicular to 3x - 5y + 8 = 0 through (1, 2), swap coefficients and flip sign: 5x + 3y + λ = 0. Plug in (1, 2): 5(1) + 3(2) = 11, so 5x + 3y = 11.",
    "commonTrap": "Using m_1 m_2 = -1 when one line is vertical. Correction: Use vector or general form condition: A_1 A_2 + B_1 B_2 = 0, which holds for all lines.",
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
    "category": "Angle Between Two Lines & Orthogonality Conditions",
    "title": "Condition for Parallelism",
    "latex": "m_1 = m_2 \\iff A_1 B_2 - A_2 B_1 = 0 \\iff \\frac{A_1}{A_2} = \\frac{B_1}{B_2}",
    "description": "Lines have identical direction and never meet in the affine plane.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "The smaller non-negative angle θ in [0, π/2] formed at the intersection of two straight lines.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Parallel",
        "meaning": "Two lines with slopes m_1 and m_2 are parallel if and only if m_1 = m_2, or in general forms A_1/A_2 = B_1/B_2 ≠ C_1/C_2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Perpendicular",
        "meaning": "Two lines are perpendicular if and only if m_1 m_2 = -1 (one is negative reciprocal of the other), or A_1 A_2 + B_1 B_2 = 0.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Perpendicular Line Construction: To write a line perpendicular to 3x - 5y + 8 = 0 through (1, 2), swap coefficients and flip sign: 5x + 3y + λ = 0. Plug in (1, 2): 5(1) + 3(2) = 11, so 5x + 3y = 11.",
    "commonTrap": "Using m_1 m_2 = -1 when one line is vertical. Correction: Use vector or general form condition: A_1 A_2 + B_1 B_2 = 0, which holds for all lines.",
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
    "category": "Angle Between Two Lines & Orthogonality Conditions",
    "title": "Condition for Perpendicularity",
    "latex": "m_1 m_2 = -1 \\iff A_1 A_2 + B_1 B_2 = 0",
    "description": "Lines intersect at exactly 90°.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "The smaller non-negative angle θ in [0, π/2] formed at the intersection of two straight lines.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Parallel",
        "meaning": "Two lines with slopes m_1 and m_2 are parallel if and only if m_1 = m_2, or in general forms A_1/A_2 = B_1/B_2 ≠ C_1/C_2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Perpendicular",
        "meaning": "Two lines are perpendicular if and only if m_1 m_2 = -1 (one is negative reciprocal of the other), or A_1 A_2 + B_1 B_2 = 0.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Perpendicular Line Construction: To write a line perpendicular to 3x - 5y + 8 = 0 through (1, 2), swap coefficients and flip sign: 5x + 3y + λ = 0. Plug in (1, 2): 5(1) + 3(2) = 11, so 5x + 3y = 11.",
    "commonTrap": "Using m_1 m_2 = -1 when one line is vertical. Correction: Use vector or general form condition: A_1 A_2 + B_1 B_2 = 0, which holds for all lines.",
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
    "category": "The 6 Standard Forms of Straight Line Equations",
    "title": "1. Point-Slope Form",
    "latex": "y - y_1 = m(x - x_1)",
    "description": "Passes through (x_1, y_1) with slope m.",
    "variables": [
      {
        "symbol": "y = mx + c",
        "meaning": "Represents a line with slope m and y-intercept (0, c).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{x}{a} + \\frac{y}{b} = 1",
        "meaning": "Line with non-zero x-intercept a and y-intercept b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x\\cos\\omega + y\\sin\\omega = p",
        "meaning": "Line whose perpendicular distance from origin is p (p ≥ 0) and the normal segment makes angle ω with the positive x-axis (0 ≤ ω < 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Normal Form Conversion Rule: To put Ax + By + C = 0 in normal form, rewrite as -Ax - By = C (ensuring RHS is positive). Then divide throughout by sqrt(A^2 + B^2).",
    "commonTrap": "Trying to express a line through origin in intercept form x/a + y/b = 1. Correction: Lines through origin have no intercept form; use y = mx or Ax + By = 0.",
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
    "category": "The 6 Standard Forms of Straight Line Equations",
    "title": "2. Two-Point Form",
    "latex": "y - y_1 = \\frac{y_2 - y_1}{x_2 - x_1}(x - x_1)",
    "description": "Passes through (x_1, y_1) and (x_2, y_2).",
    "variables": [
      {
        "symbol": "y = mx + c",
        "meaning": "Represents a line with slope m and y-intercept (0, c).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{x}{a} + \\frac{y}{b} = 1",
        "meaning": "Line with non-zero x-intercept a and y-intercept b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x\\cos\\omega + y\\sin\\omega = p",
        "meaning": "Line whose perpendicular distance from origin is p (p ≥ 0) and the normal segment makes angle ω with the positive x-axis (0 ≤ ω < 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "x_1 \\neq x_2"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Normal Form Conversion Rule: To put Ax + By + C = 0 in normal form, rewrite as -Ax - By = C (ensuring RHS is positive). Then divide throughout by sqrt(A^2 + B^2).",
    "commonTrap": "Leaving p as a negative number in normal form x cos ω + y sin ω = p. Correction: Multiply equation by -1 to make RHS positive before reading ω and p.",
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
    "category": "The 6 Standard Forms of Straight Line Equations",
    "title": "3. Slope-Intercept Form",
    "latex": "y = mx + c",
    "description": "Slope m, y-intercept c.",
    "variables": [
      {
        "symbol": "y = mx + c",
        "meaning": "Represents a line with slope m and y-intercept (0, c).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{x}{a} + \\frac{y}{b} = 1",
        "meaning": "Line with non-zero x-intercept a and y-intercept b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x\\cos\\omega + y\\sin\\omega = p",
        "meaning": "Line whose perpendicular distance from origin is p (p ≥ 0) and the normal segment makes angle ω with the positive x-axis (0 ≤ ω < 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Normal Form Conversion Rule: To put Ax + By + C = 0 in normal form, rewrite as -Ax - By = C (ensuring RHS is positive). Then divide throughout by sqrt(A^2 + B^2).",
    "commonTrap": "Trying to express a line through origin in intercept form x/a + y/b = 1. Correction: Lines through origin have no intercept form; use y = mx or Ax + By = 0.",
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
    "category": "The 6 Standard Forms of Straight Line Equations",
    "title": "4. Intercept Form",
    "latex": "\\frac{x}{a} + \\frac{y}{b} = 1",
    "description": "x-intercept a, y-intercept b.",
    "variables": [
      {
        "symbol": "y = mx + c",
        "meaning": "Represents a line with slope m and y-intercept (0, c).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{x}{a} + \\frac{y}{b} = 1",
        "meaning": "Line with non-zero x-intercept a and y-intercept b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x\\cos\\omega + y\\sin\\omega = p",
        "meaning": "Line whose perpendicular distance from origin is p (p ≥ 0) and the normal segment makes angle ω with the positive x-axis (0 ≤ ω < 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "a, b \\neq 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Normal Form Conversion Rule: To put Ax + By + C = 0 in normal form, rewrite as -Ax - By = C (ensuring RHS is positive). Then divide throughout by sqrt(A^2 + B^2).",
    "commonTrap": "Leaving p as a negative number in normal form x cos ω + y sin ω = p. Correction: Multiply equation by -1 to make RHS positive before reading ω and p.",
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
    "moduleId": 5,
    "category": "The 6 Standard Forms of Straight Line Equations",
    "title": "5. Normal (Perpendicular) Form",
    "latex": "x\\cos\\omega + y\\sin\\omega = p",
    "description": "p is length of normal from origin; ω is angle of normal.",
    "variables": [
      {
        "symbol": "y = mx + c",
        "meaning": "Represents a line with slope m and y-intercept (0, c).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{x}{a} + \\frac{y}{b} = 1",
        "meaning": "Line with non-zero x-intercept a and y-intercept b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x\\cos\\omega + y\\sin\\omega = p",
        "meaning": "Line whose perpendicular distance from origin is p (p ≥ 0) and the normal segment makes angle ω with the positive x-axis (0 ≤ ω < 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "p \\ge 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Normal Form Conversion Rule: To put Ax + By + C = 0 in normal form, rewrite as -Ax - By = C (ensuring RHS is positive). Then divide throughout by sqrt(A^2 + B^2).",
    "commonTrap": "Trying to express a line through origin in intercept form x/a + y/b = 1. Correction: Lines through origin have no intercept form; use y = mx or Ax + By = 0.",
    "crossRefs": [
      "Module 5",
      "Formula 16",
      "Formula 18"
    ],
    "isHighYield": true
  },
  {
    "id": "f-18",
    "chapterId": 100,
    "moduleId": 5,
    "category": "The 6 Standard Forms of Straight Line Equations",
    "title": "6. General Form",
    "latex": "Ax + By + C = 0",
    "description": "Unified form covering all lines, including vertical lines (B = 0).",
    "variables": [
      {
        "symbol": "y = mx + c",
        "meaning": "Represents a line with slope m and y-intercept (0, c).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{x}{a} + \\frac{y}{b} = 1",
        "meaning": "Line with non-zero x-intercept a and y-intercept b.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x\\cos\\omega + y\\sin\\omega = p",
        "meaning": "Line whose perpendicular distance from origin is p (p ≥ 0) and the normal segment makes angle ω with the positive x-axis (0 ≤ ω < 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A^2 + B^2 > 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Normal Form Conversion Rule: To put Ax + By + C = 0 in normal form, rewrite as -Ax - By = C (ensuring RHS is positive). Then divide throughout by sqrt(A^2 + B^2).",
    "commonTrap": "Leaving p as a negative number in normal form x cos ω + y sin ω = p. Correction: Multiply equation by -1 to make RHS positive before reading ω and p.",
    "crossRefs": [
      "Module 5",
      "Formula 17",
      "Formula 19"
    ],
    "isHighYield": false
  },
  {
    "id": "f-19",
    "chapterId": 100,
    "moduleId": 6,
    "category": "General Linear Equations & Line Intersections",
    "title": "Intersection Coordinates (Cramer's Rule)",
    "latex": "x = \\frac{B_1 C_2 - B_2 C_1}{A_1 B_2 - A_2 B_1}, \\quad y = \\frac{A_2 C_1 - A_1 C_2}{A_1 B_2 - A_2 B_1}",
    "description": "Exact coordinates of the intersection of two lines.",
    "variables": [
      {
        "symbol": "(x_0, y_0)",
        "meaning": "The unique solution to a system of two non-parallel linear equations in two variables.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Concurrent",
        "meaning": "Three or more straight lines that pass through a single common point of intersection.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "L_1 + \\lambda L_2 = 0",
        "meaning": "Represents every line passing through the intersection of L_1 = 0 and L_2 = 0 for parameter λ ∈ ℝ.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A_1 B_2 - A_2 B_1 \\neq 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Family of Lines Method: To find a line through the intersection of L_1 = 0 and L_2 = 0 passing through a point P, substitute P directly into L_1 + λ L_2 = 0 to solve for λ without computing intersection coordinates.",
    "commonTrap": "Assuming determinant = 0 alone guarantees concurrency. Correction: Ensure at least two lines are not parallel before concluding concurrency from determinant = 0.",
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
    "category": "General Linear Equations & Line Intersections",
    "title": "Condition for Concurrency of 3 Lines",
    "latex": "\\begin{vmatrix} A_1 & B_1 & C_1 \\\\ A_2 & B_2 & C_2 \\\\ A_3 & B_3 & C_3 \\end{vmatrix} = 0",
    "description": "Three lines L_1, L_2, L_3 are concurrent if this 3x3 determinant equals zero.",
    "variables": [
      {
        "symbol": "(x_0, y_0)",
        "meaning": "The unique solution to a system of two non-parallel linear equations in two variables.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Concurrent",
        "meaning": "Three or more straight lines that pass through a single common point of intersection.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "L_1 + \\lambda L_2 = 0",
        "meaning": "Represents every line passing through the intersection of L_1 = 0 and L_2 = 0 for parameter λ ∈ ℝ.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Family of Lines Method: To find a line through the intersection of L_1 = 0 and L_2 = 0 passing through a point P, substitute P directly into L_1 + λ L_2 = 0 to solve for λ without computing intersection coordinates.",
    "commonTrap": "Assuming determinant = 0 alone guarantees concurrency. Correction: Ensure at least two lines are not parallel before concluding concurrency from determinant = 0.",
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
    "category": "General Linear Equations & Line Intersections",
    "title": "Family of Lines through Intersection",
    "latex": "(A_1 x + B_1 y + C_1) + \\lambda(A_2 x + B_2 y + C_2) = 0",
    "description": "Represents every line passing through the intersection of L_1 = 0 and L_2 = 0.",
    "variables": [
      {
        "symbol": "(x_0, y_0)",
        "meaning": "The unique solution to a system of two non-parallel linear equations in two variables.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Concurrent",
        "meaning": "Three or more straight lines that pass through a single common point of intersection.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "L_1 + \\lambda L_2 = 0",
        "meaning": "Represents every line passing through the intersection of L_1 = 0 and L_2 = 0 for parameter λ ∈ ℝ.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Family of Lines Method: To find a line through the intersection of L_1 = 0 and L_2 = 0 passing through a point P, substitute P directly into L_1 + λ L_2 = 0 to solve for λ without computing intersection coordinates.",
    "commonTrap": "Assuming determinant = 0 alone guarantees concurrency. Correction: Ensure at least two lines are not parallel before concluding concurrency from determinant = 0.",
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
    "category": "Distance of a Point from a Line & Parallel Line Separation",
    "title": "Perpendicular Distance Formula",
    "latex": "d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}",
    "description": "Distance from point P(x_0, y_0) to line Ax + By + C = 0.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "The shortest Euclidean distance from a given point to any point on a straight line, measured along the normal.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "N(x, y)",
        "meaning": "The point of intersection of the given line with the perpendicular line drawn through the external point.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P'(x', y')",
        "meaning": "The point such that the given line is the perpendicular bisector of the segment connecting the point P and its image P'.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Parallel Distance Normalization: If lines are 3x + 4y - 5 = 0 and 6x + 8y + 10 = 0, first divide the second by 2: 3x + 4y + 5 = 0. Then d = |(-5) - 5| / sqrt(3^2 + 4^2) = 10 / 5 = 2.",
    "commonTrap": "Using d = |C_1 - C_2|/sqrt(A^2 + B^2) on 2x + 3y + 4 = 0 and 4x + 6y + 12 = 0 without scaling. Correction: Scale one equation so A and B match before computing |C_1 - C_2|.",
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
    "category": "Distance of a Point from a Line & Parallel Line Separation",
    "title": "Distance from Origin",
    "latex": "d = \\frac{|C|}{\\sqrt{A^2 + B^2}}",
    "description": "Special case of point-line distance formula with x_0 = 0, y_0 = 0.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "The shortest Euclidean distance from a given point to any point on a straight line, measured along the normal.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "N(x, y)",
        "meaning": "The point of intersection of the given line with the perpendicular line drawn through the external point.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P'(x', y')",
        "meaning": "The point such that the given line is the perpendicular bisector of the segment connecting the point P and its image P'.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Parallel Distance Normalization: If lines are 3x + 4y - 5 = 0 and 6x + 8y + 10 = 0, first divide the second by 2: 3x + 4y + 5 = 0. Then d = |(-5) - 5| / sqrt(3^2 + 4^2) = 10 / 5 = 2.",
    "commonTrap": "Using d = |C_1 - C_2|/sqrt(A^2 + B^2) on 2x + 3y + 4 = 0 and 4x + 6y + 12 = 0 without scaling. Correction: Scale one equation so A and B match before computing |C_1 - C_2|.",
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
    "category": "Distance of a Point from a Line & Parallel Line Separation",
    "title": "Distance Between Parallel Lines",
    "latex": "d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}",
    "description": "Separation between Ax + By + C_1 = 0 and Ax + By + C_2 = 0.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "The shortest Euclidean distance from a given point to any point on a straight line, measured along the normal.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "N(x, y)",
        "meaning": "The point of intersection of the given line with the perpendicular line drawn through the external point.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P'(x', y')",
        "meaning": "The point such that the given line is the perpendicular bisector of the segment connecting the point P and its image P'.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\text{Coefficients of } x \\text{ and } y \\text{ must be identical}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Parallel Distance Normalization: If lines are 3x + 4y - 5 = 0 and 6x + 8y + 10 = 0, first divide the second by 2: 3x + 4y + 5 = 0. Then d = |(-5) - 5| / sqrt(3^2 + 4^2) = 10 / 5 = 2.",
    "commonTrap": "Using d = |C_1 - C_2|/sqrt(A^2 + B^2) on 2x + 3y + 4 = 0 and 4x + 6y + 12 = 0 without scaling. Correction: Scale one equation so A and B match before computing |C_1 - C_2|.",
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
    "moduleId": 7,
    "category": "Distance of a Point from a Line & Parallel Line Separation",
    "title": "Foot of Perpendicular Formula",
    "latex": "\\frac{x - x_0}{A} = \\frac{y - y_0}{B} = -\\frac{Ax_0 + By_0 + C}{A^2 + B^2}",
    "description": "Gives coordinates (x, y) of the foot of the perpendicular from (x_0, y_0).",
    "variables": [
      {
        "symbol": "d",
        "meaning": "The shortest Euclidean distance from a given point to any point on a straight line, measured along the normal.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "N(x, y)",
        "meaning": "The point of intersection of the given line with the perpendicular line drawn through the external point.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P'(x', y')",
        "meaning": "The point such that the given line is the perpendicular bisector of the segment connecting the point P and its image P'.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Parallel Distance Normalization: If lines are 3x + 4y - 5 = 0 and 6x + 8y + 10 = 0, first divide the second by 2: 3x + 4y + 5 = 0. Then d = |(-5) - 5| / sqrt(3^2 + 4^2) = 10 / 5 = 2.",
    "commonTrap": "Using d = |C_1 - C_2|/sqrt(A^2 + B^2) on 2x + 3y + 4 = 0 and 4x + 6y + 12 = 0 without scaling. Correction: Scale one equation so A and B match before computing |C_1 - C_2|.",
    "crossRefs": [
      "Module 7",
      "Formula 24",
      "Formula 26"
    ],
    "isHighYield": true
  },
  {
    "id": "f-26",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Distance of a Point from a Line & Parallel Line Separation",
    "title": "Image (Reflection) of a Point in a Line",
    "latex": "\\frac{x - x_0}{A} = \\frac{y - y_0}{B} = -2\\frac{Ax_0 + By_0 + C}{A^2 + B^2}",
    "description": "Gives coordinates (x, y) of the reflection of (x_0, y_0) across the line.",
    "variables": [
      {
        "symbol": "d",
        "meaning": "The shortest Euclidean distance from a given point to any point on a straight line, measured along the normal.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "N(x, y)",
        "meaning": "The point of intersection of the given line with the perpendicular line drawn through the external point.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P'(x', y')",
        "meaning": "The point such that the given line is the perpendicular bisector of the segment connecting the point P and its image P'.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Parallel Distance Normalization: If lines are 3x + 4y - 5 = 0 and 6x + 8y + 10 = 0, first divide the second by 2: 3x + 4y + 5 = 0. Then d = |(-5) - 5| / sqrt(3^2 + 4^2) = 10 / 5 = 2.",
    "commonTrap": "Using d = |C_1 - C_2|/sqrt(A^2 + B^2) on 2x + 3y + 4 = 0 and 4x + 6y + 12 = 0 without scaling. Correction: Scale one equation so A and B match before computing |C_1 - C_2|.",
    "crossRefs": [
      "Module 7",
      "Formula 25",
      "Formula 27"
    ],
    "isHighYield": false
  },
  {
    "id": "f-27",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Conic Sections & Degenerate Conics from 3D Cones",
    "title": "Focus-Directrix Equation of a Conic",
    "latex": "SP^2 = e^2 PM^2 \\iff (x - x_0)^2 + (y - y_0)^2 = e^2 \\frac{(Ax + By + C)^2}{A^2 + B^2}",
    "description": "S(x_0, y_0) is focus, Ax + By + C = 0 is directrix, e is eccentricity.",
    "variables": [
      {
        "symbol": "\\frac{SP}{PM} = e",
        "meaning": "The locus of a point P moving in a plane such that the ratio of its distance from a fixed point S (focus) to its perpendicular distance from a fixed straight line (directrix) is a constant e (eccentricity).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "e",
        "meaning": "A non-negative dimensionless parameter determining conic shape: Circle e = 0, Ellipse 0 < e < 1, Parabola e = 1, Hyperbola e > 1.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Degenerate",
        "meaning": "The limiting geometric configuration obtained when the cutting plane passes directly through the cone's apex, collapsing the curve into a point, line, or pair of lines.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity Recognition: Circle: e = 0. Ellipse: 0 < e < 1. Parabola: e = 1. Hyperbola: e > 1. Rectangular hyperbola: e = √2.",
    "commonTrap": "Confusing the plane angle β measured with the cone axis vs with the base. Correction: Always verify the reference axis: β with axis => β = 90° is circle, β = α is parabola.",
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
    "category": "Conic Sections & Degenerate Conics from 3D Cones",
    "title": "Plane Angle Classification Criterion",
    "latex": "\\begin{cases} \\beta = 90^\\circ & \\implies \\text{Circle } (e = 0) \\\\ \\alpha < \\beta < 90^\\circ & \\implies \\text{Ellipse } (0 < e < 1) \\\\ \\beta = \\alpha & \\implies \\text{Parabola } (e = 1) \\\\ 0 \\le \\beta < \\alpha & \\implies \\text{Hyperbola } (e > 1) \\end{cases}",
    "description": "α is semi-vertical angle, β is angle between plane and cone axis.",
    "variables": [
      {
        "symbol": "\\frac{SP}{PM} = e",
        "meaning": "The locus of a point P moving in a plane such that the ratio of its distance from a fixed point S (focus) to its perpendicular distance from a fixed straight line (directrix) is a constant e (eccentricity).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "e",
        "meaning": "A non-negative dimensionless parameter determining conic shape: Circle e = 0, Ellipse 0 < e < 1, Parabola e = 1, Hyperbola e > 1.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Degenerate",
        "meaning": "The limiting geometric configuration obtained when the cutting plane passes directly through the cone's apex, collapsing the curve into a point, line, or pair of lines.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\text{Cutting plane does NOT pass through apex}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity Recognition: Circle: e = 0. Ellipse: 0 < e < 1. Parabola: e = 1. Hyperbola: e > 1. Rectangular hyperbola: e = √2.",
    "commonTrap": "Confusing the plane angle β measured with the cone axis vs with the base. Correction: Always verify the reference axis: β with axis => β = 90° is circle, β = α is parabola.",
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
    "category": "Circle: Standard, General & Diameter Forms",
    "title": "Standard Form of Circle",
    "latex": "(x - h)^2 + (y - k)^2 = r^2",
    "description": "Center (h, k), radius r > 0.",
    "variables": [
      {
        "symbol": "Circle",
        "meaning": "The locus of a point in a plane which moves such that its distance from a fixed point (center) is constant (radius).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0",
        "meaning": "The equation of a circle having endpoints of a diameter at A(x_1, y_1) and B(x_2, y_2).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Point",
        "meaning": "A circle whose radius is zero: g^2 + f^2 - c = 0, consisting solely of its center (-g, -f).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Mental Radius & Center Extraction: Given 2x^2 + 2y^2 - 8x + 12y - 10 = 0, first divide by 2: x^2 + y^2 - 4x + 6y - 5 = 0. Center is (-(-4/2), -(6/2)) = (2, -3). Radius r = sqrt(2^2 + (-3)^2 - (-5)) = sqrt(4 + 9 + 5) = sqrt(18) = 3*sqrt(2).",
    "commonTrap": "Finding g, f, c before dividing by the coefficient of x^2. Correction: Always divide the entire equation by the x^2 coefficient first.",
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
    "category": "Circle: Standard, General & Diameter Forms",
    "title": "General Form of Circle",
    "latex": "x^2 + y^2 + 2gx + 2fy + c = 0",
    "description": "Center is (-g, -f), radius r = sqrt(g^2 + f^2 - c).",
    "variables": [
      {
        "symbol": "Circle",
        "meaning": "The locus of a point in a plane which moves such that its distance from a fixed point (center) is constant (radius).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0",
        "meaning": "The equation of a circle having endpoints of a diameter at A(x_1, y_1) and B(x_2, y_2).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Point",
        "meaning": "A circle whose radius is zero: g^2 + f^2 - c = 0, consisting solely of its center (-g, -f).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "g^2 + f^2 - c \\ge 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Mental Radius & Center Extraction: Given 2x^2 + 2y^2 - 8x + 12y - 10 = 0, first divide by 2: x^2 + y^2 - 4x + 6y - 5 = 0. Center is (-(-4/2), -(6/2)) = (2, -3). Radius r = sqrt(2^2 + (-3)^2 - (-5)) = sqrt(4 + 9 + 5) = sqrt(18) = 3*sqrt(2).",
    "commonTrap": "Reading center of x^2 + y^2 + 6x - 8y = 0 as (3, -4). Correction: Always negate the halved linear coefficients: Center = (-g, -f).",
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
    "category": "Circle: Standard, General & Diameter Forms",
    "title": "Intercepts Made on Coordinate Axes",
    "latex": "\\text{x-intercept} = 2\\sqrt{g^2 - c}, \\quad \\text{y-intercept} = 2\\sqrt{f^2 - c}",
    "description": "Length of chords intercepted on the x-axis and y-axis.",
    "variables": [
      {
        "symbol": "Circle",
        "meaning": "The locus of a point in a plane which moves such that its distance from a fixed point (center) is constant (radius).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0",
        "meaning": "The equation of a circle having endpoints of a diameter at A(x_1, y_1) and B(x_2, y_2).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Point",
        "meaning": "A circle whose radius is zero: g^2 + f^2 - c = 0, consisting solely of its center (-g, -f).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Mental Radius & Center Extraction: Given 2x^2 + 2y^2 - 8x + 12y - 10 = 0, first divide by 2: x^2 + y^2 - 4x + 6y - 5 = 0. Center is (-(-4/2), -(6/2)) = (2, -3). Radius r = sqrt(2^2 + (-3)^2 - (-5)) = sqrt(4 + 9 + 5) = sqrt(18) = 3*sqrt(2).",
    "commonTrap": "Finding g, f, c before dividing by the coefficient of x^2. Correction: Always divide the entire equation by the x^2 coefficient first.",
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
    "category": "Circle: Standard, General & Diameter Forms",
    "title": "Diameter Form of Circle",
    "latex": "(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0",
    "description": "Circle with diameter endpoints (x_1, y_1) and (x_2, y_2). Derived from angle in a semicircle being 90° (dot product of vectors = 0).",
    "variables": [
      {
        "symbol": "Circle",
        "meaning": "The locus of a point in a plane which moves such that its distance from a fixed point (center) is constant (radius).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0",
        "meaning": "The equation of a circle having endpoints of a diameter at A(x_1, y_1) and B(x_2, y_2).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Point",
        "meaning": "A circle whose radius is zero: g^2 + f^2 - c = 0, consisting solely of its center (-g, -f).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Mental Radius & Center Extraction: Given 2x^2 + 2y^2 - 8x + 12y - 10 = 0, first divide by 2: x^2 + y^2 - 4x + 6y - 5 = 0. Center is (-(-4/2), -(6/2)) = (2, -3). Radius r = sqrt(2^2 + (-3)^2 - (-5)) = sqrt(4 + 9 + 5) = sqrt(18) = 3*sqrt(2).",
    "commonTrap": "Reading center of x^2 + y^2 + 6x - 8y = 0 as (3, -4). Correction: Always negate the halved linear coefficients: Center = (-g, -f).",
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
    "category": "Circle Properties, Tangents & Power of a Point",
    "title": "Tangency Condition (Slope Form)",
    "latex": "c^2 = r^2(1 + m^2) \\iff y = mx \\pm r\\sqrt{1 + m^2}",
    "description": "Equations of the two tangents of slope m to x^2 + y^2 = r^2.",
    "variables": [
      {
        "symbol": "S_1",
        "meaning": "Value obtained by substituting point coordinates (x_1, y_1) into the normalized circle expression S(x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "d = r",
        "meaning": "A straight line is tangent to a circle if and only if the perpendicular distance from the center to the line equals the circle's radius.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T = 0",
        "meaning": "The chord joining the points of contact of the two tangents drawn from an external point P(x_1, y_1) to the circle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Chord Length via Distance d: Never solve the quadratic intersection between line and circle to find chord length! Compute distance from center d = |c|/sqrt(1+m^2), then Chord = 2*sqrt(r^2 - d^2). 10x faster.",
    "commonTrap": "Using T = 0 as a tangent equation when P(x_1, y_1) is outside the circle. Correction: T = 0 is a tangent only if P lies ON the circle (S_1 = 0). If outside, it is the chord joining the two contact points.",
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
    "category": "Circle Properties, Tangents & Power of a Point",
    "title": "Tangent at a Point on Circle (T = 0)",
    "latex": "x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0",
    "description": "Equation of the tangent at point of contact P.",
    "variables": [
      {
        "symbol": "S_1",
        "meaning": "Value obtained by substituting point coordinates (x_1, y_1) into the normalized circle expression S(x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "d = r",
        "meaning": "A straight line is tangent to a circle if and only if the perpendicular distance from the center to the line equals the circle's radius.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T = 0",
        "meaning": "The chord joining the points of contact of the two tangents drawn from an external point P(x_1, y_1) to the circle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "P(x_1, y_1) \\text{ lies ON the circle}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Chord Length via Distance d: Never solve the quadratic intersection between line and circle to find chord length! Compute distance from center d = |c|/sqrt(1+m^2), then Chord = 2*sqrt(r^2 - d^2). 10x faster.",
    "commonTrap": "Using T = 0 as a tangent equation when P(x_1, y_1) is outside the circle. Correction: T = 0 is a tangent only if P lies ON the circle (S_1 = 0). If outside, it is the chord joining the two contact points.",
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
    "category": "Circle Properties, Tangents & Power of a Point",
    "title": "Length of Tangent from External Point",
    "latex": "L = \\sqrt{S_1} = \\sqrt{x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c}",
    "description": "Distance from external point P to either point of tangency.",
    "variables": [
      {
        "symbol": "S_1",
        "meaning": "Value obtained by substituting point coordinates (x_1, y_1) into the normalized circle expression S(x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "d = r",
        "meaning": "A straight line is tangent to a circle if and only if the perpendicular distance from the center to the line equals the circle's radius.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T = 0",
        "meaning": "The chord joining the points of contact of the two tangents drawn from an external point P(x_1, y_1) to the circle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "S_1 > 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Chord Length via Distance d: Never solve the quadratic intersection between line and circle to find chord length! Compute distance from center d = |c|/sqrt(1+m^2), then Chord = 2*sqrt(r^2 - d^2). 10x faster.",
    "commonTrap": "Using T = 0 as a tangent equation when P(x_1, y_1) is outside the circle. Correction: T = 0 is a tangent only if P lies ON the circle (S_1 = 0). If outside, it is the chord joining the two contact points.",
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
    "category": "Circle Properties, Tangents & Power of a Point",
    "title": "Length of Intercepted Chord",
    "latex": "\\text{Length} = 2\\sqrt{r^2 - d^2}",
    "description": "d is perpendicular distance from center to the line.",
    "variables": [
      {
        "symbol": "S_1",
        "meaning": "Value obtained by substituting point coordinates (x_1, y_1) into the normalized circle expression S(x, y).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "d = r",
        "meaning": "A straight line is tangent to a circle if and only if the perpendicular distance from the center to the line equals the circle's radius.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T = 0",
        "meaning": "The chord joining the points of contact of the two tangents drawn from an external point P(x_1, y_1) to the circle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "d < r"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Chord Length via Distance d: Never solve the quadratic intersection between line and circle to find chord length! Compute distance from center d = |c|/sqrt(1+m^2), then Chord = 2*sqrt(r^2 - d^2). 10x faster.",
    "commonTrap": "Using T = 0 as a tangent equation when P(x_1, y_1) is outside the circle. Correction: T = 0 is a tangent only if P lies ON the circle (S_1 = 0). If outside, it is the chord joining the two contact points.",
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
    "category": "Parabola: The 4 Standard Forms & Structural Properties",
    "title": "1. Standard Form (Opens Right)",
    "latex": "y^2 = 4ax \\quad (a > 0)",
    "description": "Focus (a, 0), Directrix x = -a, Vertex (0, 0), Axis y = 0, Latus Rectum = 4a.",
    "variables": [
      {
        "symbol": "e = 1",
        "meaning": "Conic section whose eccentricity is strictly 1: SP = PM for every point P on the curve.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Focus",
        "meaning": "The fixed point S is the focus; the fixed line L is the directrix.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Latus",
        "meaning": "The focal chord perpendicular to the axis of symmetry. Its length is 4a, and its midpoint is the focus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant a and Focus Identifier: In y^2 = 12x, 4a = 12 => a = 3. Since y is squared and x is positive, it opens right: Focus is (3, 0), directrix x = -3. In x^2 = -8y, 4a = 8 => a = 2. Opens down: Focus is (0, -2), directrix y = 2.",
    "commonTrap": "Confusing y^2 = 4ax (axis y = 0) with x^2 = 4ay (axis x = 0). Correction: y^2 => axis is horizontal (y = 0); x^2 => axis is vertical (x = 0).",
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
    "category": "Parabola: The 4 Standard Forms & Structural Properties",
    "title": "2. Standard Form (Opens Left)",
    "latex": "y^2 = -4ax \\quad (a > 0)",
    "description": "Focus (-a, 0), Directrix x = a, Vertex (0, 0), Axis y = 0, Latus Rectum = 4a.",
    "variables": [
      {
        "symbol": "e = 1",
        "meaning": "Conic section whose eccentricity is strictly 1: SP = PM for every point P on the curve.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Focus",
        "meaning": "The fixed point S is the focus; the fixed line L is the directrix.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Latus",
        "meaning": "The focal chord perpendicular to the axis of symmetry. Its length is 4a, and its midpoint is the focus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant a and Focus Identifier: In y^2 = 12x, 4a = 12 => a = 3. Since y is squared and x is positive, it opens right: Focus is (3, 0), directrix x = -3. In x^2 = -8y, 4a = 8 => a = 2. Opens down: Focus is (0, -2), directrix y = 2.",
    "commonTrap": "Saying length of latus rectum of y^2 = -8x is -8. Correction: Length of latus rectum is always |4a| = 8.",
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
    "category": "Parabola: The 4 Standard Forms & Structural Properties",
    "title": "3. Standard Form (Opens Up)",
    "latex": "x^2 = 4ay \\quad (a > 0)",
    "description": "Focus (0, a), Directrix y = -a, Vertex (0, 0), Axis x = 0, Latus Rectum = 4a.",
    "variables": [
      {
        "symbol": "e = 1",
        "meaning": "Conic section whose eccentricity is strictly 1: SP = PM for every point P on the curve.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Focus",
        "meaning": "The fixed point S is the focus; the fixed line L is the directrix.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Latus",
        "meaning": "The focal chord perpendicular to the axis of symmetry. Its length is 4a, and its midpoint is the focus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant a and Focus Identifier: In y^2 = 12x, 4a = 12 => a = 3. Since y is squared and x is positive, it opens right: Focus is (3, 0), directrix x = -3. In x^2 = -8y, 4a = 8 => a = 2. Opens down: Focus is (0, -2), directrix y = 2.",
    "commonTrap": "Confusing y^2 = 4ax (axis y = 0) with x^2 = 4ay (axis x = 0). Correction: y^2 => axis is horizontal (y = 0); x^2 => axis is vertical (x = 0).",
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
    "category": "Parabola: The 4 Standard Forms & Structural Properties",
    "title": "4. Standard Form (Opens Down)",
    "latex": "x^2 = -4ay \\quad (a > 0)",
    "description": "Focus (0, -a), Directrix y = a, Vertex (0, 0), Axis x = 0, Latus Rectum = 4a.",
    "variables": [
      {
        "symbol": "e = 1",
        "meaning": "Conic section whose eccentricity is strictly 1: SP = PM for every point P on the curve.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Focus",
        "meaning": "The fixed point S is the focus; the fixed line L is the directrix.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Latus",
        "meaning": "The focal chord perpendicular to the axis of symmetry. Its length is 4a, and its midpoint is the focus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant a and Focus Identifier: In y^2 = 12x, 4a = 12 => a = 3. Since y is squared and x is positive, it opens right: Focus is (3, 0), directrix x = -3. In x^2 = -8y, 4a = 8 => a = 2. Opens down: Focus is (0, -2), directrix y = 2.",
    "commonTrap": "Saying length of latus rectum of y^2 = -8x is -8. Correction: Length of latus rectum is always |4a| = 8.",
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
    "category": "Parabola: Parametric Coordinates, Focal Chords & Tangents",
    "title": "Focal Chord Endpoints Relation",
    "latex": "t_1 t_2 = -1 \\iff t_2 = -\\frac{1}{t_1}",
    "description": "If P(at_1^2, 2at_1) and Q(at_2^2, 2at_2) are ends of a focal chord, their parameters multiply to -1.",
    "variables": [
      {
        "symbol": "(at^2, 2at)",
        "meaning": "Universal single-parameter representation of points on y^2 = 4ax for parameter t ∈ ℝ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Focal",
        "meaning": "Any chord of the parabola that passes through its focus S(a, 0).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = mx + \\frac{a}{m}",
        "meaning": "Condition of tangency for line y = mx + c with y^2 = 4ax is c = a/m.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Harmonic Mean Property of Focal Segments: If a focal chord is divided into segments of lengths l_1 and l_2 by the focus S, then 2/(1/l_1 + 1/l_2) = 2a => 1/l_1 + 1/l_2 = 1/a. Tested frequently in IISER IAT.",
    "commonTrap": "Using y = mx + a/m when slope m = 0. Correction: y = mx + a/m is valid only for m ≠ 0.",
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
    "category": "Parabola: Parametric Coordinates, Focal Chords & Tangents",
    "title": "Length of Focal Chord",
    "latex": "\\text{Length} = a\\left(t + \\frac{1}{t}\\right)^2 = a\\left(t - \\frac{1}{t}\\right)^2 + 4a \\ge 4a",
    "description": "Minimum length is 4a, achieved when t = ±1 (the latus rectum).",
    "variables": [
      {
        "symbol": "(at^2, 2at)",
        "meaning": "Universal single-parameter representation of points on y^2 = 4ax for parameter t ∈ ℝ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Focal",
        "meaning": "Any chord of the parabola that passes through its focus S(a, 0).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = mx + \\frac{a}{m}",
        "meaning": "Condition of tangency for line y = mx + c with y^2 = 4ax is c = a/m.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Harmonic Mean Property of Focal Segments: If a focal chord is divided into segments of lengths l_1 and l_2 by the focus S, then 2/(1/l_1 + 1/l_2) = 2a => 1/l_1 + 1/l_2 = 1/a. Tested frequently in IISER IAT.",
    "commonTrap": "Using y = mx + a/m when slope m = 0. Correction: y = mx + a/m is valid only for m ≠ 0.",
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
    "category": "Parabola: Parametric Coordinates, Focal Chords & Tangents",
    "title": "Tangent in Slope Form",
    "latex": "y = mx + \\frac{a}{m} \\quad (m \\neq 0)",
    "description": "Line y = mx + c is tangent to y^2 = 4ax if and only if c = a/m.",
    "variables": [
      {
        "symbol": "(at^2, 2at)",
        "meaning": "Universal single-parameter representation of points on y^2 = 4ax for parameter t ∈ ℝ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Focal",
        "meaning": "Any chord of the parabola that passes through its focus S(a, 0).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = mx + \\frac{a}{m}",
        "meaning": "Condition of tangency for line y = mx + c with y^2 = 4ax is c = a/m.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Harmonic Mean Property of Focal Segments: If a focal chord is divided into segments of lengths l_1 and l_2 by the focus S, then 2/(1/l_1 + 1/l_2) = 2a => 1/l_1 + 1/l_2 = 1/a. Tested frequently in IISER IAT.",
    "commonTrap": "Using y = mx + a/m when slope m = 0. Correction: y = mx + a/m is valid only for m ≠ 0.",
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
    "category": "Parabola: Parametric Coordinates, Focal Chords & Tangents",
    "title": "Tangent in Parametric Form",
    "latex": "t y = x + a t^2",
    "description": "Slope of tangent at parameter t is 1/t.",
    "variables": [
      {
        "symbol": "(at^2, 2at)",
        "meaning": "Universal single-parameter representation of points on y^2 = 4ax for parameter t ∈ ℝ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Focal",
        "meaning": "Any chord of the parabola that passes through its focus S(a, 0).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = mx + \\frac{a}{m}",
        "meaning": "Condition of tangency for line y = mx + c with y^2 = 4ax is c = a/m.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Harmonic Mean Property of Focal Segments: If a focal chord is divided into segments of lengths l_1 and l_2 by the focus S, then 2/(1/l_1 + 1/l_2) = 2a => 1/l_1 + 1/l_2 = 1/a. Tested frequently in IISER IAT.",
    "commonTrap": "Using y = mx + a/m when slope m = 0. Correction: y = mx + a/m is valid only for m ≠ 0.",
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
    "category": "Ellipse: Standard Forms, Geometry & String Property",
    "title": "Standard Form (Horizontal: a > b)",
    "latex": "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1",
    "description": "Major axis 2a along x-axis, minor axis 2b along y-axis.",
    "variables": [
      {
        "symbol": "0 < e < 1",
        "meaning": "Conic section with eccentricity strictly between 0 and 1, formed by cutting a cone across a single nappe.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "SP + S'P = 2a",
        "meaning": "The sum of focal distances of any point on the ellipse is constant and equal to the length of the major axis 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x^2 + y^2 = a^2",
        "meaning": "The circle described on the major axis of the ellipse as diameter. Parametric point is P(a cos θ, b sin θ) where θ is the eccentric angle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "a > b"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity from Standard Form: In 9x^2 + 16y^2 = 144 => x^2/16 + y^2/9 = 1. a^2 = 16, b^2 = 9. e = sqrt(1 - 9/16) = sqrt(7/16) = sqrt(7)/4.",
    "commonTrap": "Computing latus rectum of x^2/9 + y^2/25 = 1 as 2(25)/3 = 50/3. Correction: For vertical ellipse (b > a), Latus Rectum is 2a^2/b = 2(9)/5 = 18/5.",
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
    "category": "Ellipse: Standard Forms, Geometry & String Property",
    "title": "Eccentricity & Focal Distance Formula",
    "latex": "c^2 = a^2 - b^2 \\iff b^2 = a^2(1 - e^2) \\iff e = \\sqrt{1 - \\frac{b^2}{a^2}}",
    "description": "Relates semi-major a, semi-minor b, and eccentricity e.",
    "variables": [
      {
        "symbol": "0 < e < 1",
        "meaning": "Conic section with eccentricity strictly between 0 and 1, formed by cutting a cone across a single nappe.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "SP + S'P = 2a",
        "meaning": "The sum of focal distances of any point on the ellipse is constant and equal to the length of the major axis 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x^2 + y^2 = a^2",
        "meaning": "The circle described on the major axis of the ellipse as diameter. Parametric point is P(a cos θ, b sin θ) where θ is the eccentric angle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity from Standard Form: In 9x^2 + 16y^2 = 144 => x^2/16 + y^2/9 = 1. a^2 = 16, b^2 = 9. e = sqrt(1 - 9/16) = sqrt(7/16) = sqrt(7)/4.",
    "commonTrap": "Computing latus rectum of x^2/9 + y^2/25 = 1 as 2(25)/3 = 50/3. Correction: For vertical ellipse (b > a), Latus Rectum is 2a^2/b = 2(9)/5 = 18/5.",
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
    "category": "Ellipse: Standard Forms, Geometry & String Property",
    "title": "Length of Latus Rectum",
    "latex": "\\text{LR} = \\frac{2b^2}{a}",
    "description": "Length of focal chord perpendicular to major axis.",
    "variables": [
      {
        "symbol": "0 < e < 1",
        "meaning": "Conic section with eccentricity strictly between 0 and 1, formed by cutting a cone across a single nappe.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "SP + S'P = 2a",
        "meaning": "The sum of focal distances of any point on the ellipse is constant and equal to the length of the major axis 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x^2 + y^2 = a^2",
        "meaning": "The circle described on the major axis of the ellipse as diameter. Parametric point is P(a cos θ, b sin θ) where θ is the eccentric angle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "a > b"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity from Standard Form: In 9x^2 + 16y^2 = 144 => x^2/16 + y^2/9 = 1. a^2 = 16, b^2 = 9. e = sqrt(1 - 9/16) = sqrt(7/16) = sqrt(7)/4.",
    "commonTrap": "Computing latus rectum of x^2/9 + y^2/25 = 1 as 2(25)/3 = 50/3. Correction: For vertical ellipse (b > a), Latus Rectum is 2a^2/b = 2(9)/5 = 18/5.",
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
    "category": "Ellipse: Standard Forms, Geometry & String Property",
    "title": "Condition of Tangency & Slope Form",
    "latex": "y = mx \\pm \\sqrt{a^2 m^2 + b^2} \\iff c^2 = a^2 m^2 + b^2",
    "description": "Line y = mx + c is tangent to x^2/a^2 + y^2/b^2 = 1.",
    "variables": [
      {
        "symbol": "0 < e < 1",
        "meaning": "Conic section with eccentricity strictly between 0 and 1, formed by cutting a cone across a single nappe.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "SP + S'P = 2a",
        "meaning": "The sum of focal distances of any point on the ellipse is constant and equal to the length of the major axis 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x^2 + y^2 = a^2",
        "meaning": "The circle described on the major axis of the ellipse as diameter. Parametric point is P(a cos θ, b sin θ) where θ is the eccentric angle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity from Standard Form: In 9x^2 + 16y^2 = 144 => x^2/16 + y^2/9 = 1. a^2 = 16, b^2 = 9. e = sqrt(1 - 9/16) = sqrt(7/16) = sqrt(7)/4.",
    "commonTrap": "Computing latus rectum of x^2/9 + y^2/25 = 1 as 2(25)/3 = 50/3. Correction: For vertical ellipse (b > a), Latus Rectum is 2a^2/b = 2(9)/5 = 18/5.",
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
    "moduleId": 13,
    "category": "Ellipse: Standard Forms, Geometry & String Property",
    "title": "Director Circle of Ellipse",
    "latex": "x^2 + y^2 = a^2 + b^2",
    "description": "Locus of intersection of mutually perpendicular tangents to the ellipse.",
    "variables": [
      {
        "symbol": "0 < e < 1",
        "meaning": "Conic section with eccentricity strictly between 0 and 1, formed by cutting a cone across a single nappe.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "SP + S'P = 2a",
        "meaning": "The sum of focal distances of any point on the ellipse is constant and equal to the length of the major axis 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x^2 + y^2 = a^2",
        "meaning": "The circle described on the major axis of the ellipse as diameter. Parametric point is P(a cos θ, b sin θ) where θ is the eccentric angle.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity from Standard Form: In 9x^2 + 16y^2 = 144 => x^2/16 + y^2/9 = 1. a^2 = 16, b^2 = 9. e = sqrt(1 - 9/16) = sqrt(7/16) = sqrt(7)/4.",
    "commonTrap": "Computing latus rectum of x^2/9 + y^2/25 = 1 as 2(25)/3 = 50/3. Correction: For vertical ellipse (b > a), Latus Rectum is 2a^2/b = 2(9)/5 = 18/5.",
    "crossRefs": [
      "Module 13",
      "Formula 48",
      "Formula 50"
    ],
    "isHighYield": true
  },
  {
    "id": "f-50",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Hyperbola: Standard Forms, Asymptotes & Rectangular Hyperbola",
    "title": "Standard Form of Hyperbola",
    "latex": "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1",
    "description": "Transverse axis along x-axis (length 2a), conjugate axis along y-axis (length 2b).",
    "variables": [
      {
        "symbol": "e > 1",
        "meaning": "Conic section whose eccentricity is strictly greater than 1, cutting both nappes of a double cone.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|SP - S'P| = 2a",
        "meaning": "The difference of the distances of any point on the hyperbola from the two foci is constant and equals the transverse axis length 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = \\pm \\frac{b}{a}x",
        "meaning": "Straight lines passing through the center that the hyperbola approaches asymptotically at infinity without intersecting.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity of Rectangular Hyperbola: Any rectangular hyperbola x^2 - y^2 = a^2 or xy = c^2 has eccentricity exactly equal to sqrt(2). Never needs calculation.",
    "commonTrap": "Connecting the two branches of a hyperbola through x = 0. Correction: Always draw two separate, disjoint curves asymptotic to y = ±(b/a)x.",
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
    "category": "Hyperbola: Standard Forms, Asymptotes & Rectangular Hyperbola",
    "title": "Eccentricity & Focal Distance Formula",
    "latex": "c^2 = a^2 + b^2 \\iff b^2 = a^2(e^2 - 1) \\iff e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1",
    "description": "Relates semi-transverse a, semi-conjugate b, and eccentricity e.",
    "variables": [
      {
        "symbol": "e > 1",
        "meaning": "Conic section whose eccentricity is strictly greater than 1, cutting both nappes of a double cone.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|SP - S'P| = 2a",
        "meaning": "The difference of the distances of any point on the hyperbola from the two foci is constant and equals the transverse axis length 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = \\pm \\frac{b}{a}x",
        "meaning": "Straight lines passing through the center that the hyperbola approaches asymptotically at infinity without intersecting.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity of Rectangular Hyperbola: Any rectangular hyperbola x^2 - y^2 = a^2 or xy = c^2 has eccentricity exactly equal to sqrt(2). Never needs calculation.",
    "commonTrap": "Writing e = sqrt(1 - b^2/a^2) for hyperbola. Correction: Hyperbola uses PLUS: e = sqrt(1 + b^2/a^2) > 1.",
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
    "category": "Hyperbola: Standard Forms, Asymptotes & Rectangular Hyperbola",
    "title": "Equations of Asymptotes",
    "latex": "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0 \\iff y = \\pm \\frac{b}{a}x",
    "description": "Combined equation differs from hyperbola equation only in the constant term (0 instead of 1).",
    "variables": [
      {
        "symbol": "e > 1",
        "meaning": "Conic section whose eccentricity is strictly greater than 1, cutting both nappes of a double cone.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|SP - S'P| = 2a",
        "meaning": "The difference of the distances of any point on the hyperbola from the two foci is constant and equals the transverse axis length 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = \\pm \\frac{b}{a}x",
        "meaning": "Straight lines passing through the center that the hyperbola approaches asymptotically at infinity without intersecting.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity of Rectangular Hyperbola: Any rectangular hyperbola x^2 - y^2 = a^2 or xy = c^2 has eccentricity exactly equal to sqrt(2). Never needs calculation.",
    "commonTrap": "Connecting the two branches of a hyperbola through x = 0. Correction: Always draw two separate, disjoint curves asymptotic to y = ±(b/a)x.",
    "crossRefs": [
      "Module 14",
      "Formula 51",
      "Formula 53"
    ],
    "isHighYield": false
  },
  {
    "id": "f-53",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Hyperbola: Standard Forms, Asymptotes & Rectangular Hyperbola",
    "title": "Condition of Tangency & Slope Form",
    "latex": "y = mx \\pm \\sqrt{a^2 m^2 - b^2} \\iff c^2 = a^2 m^2 - b^2",
    "description": "Line y = mx + c is tangent to x^2/a^2 - y^2/b^2 = 1.",
    "variables": [
      {
        "symbol": "e > 1",
        "meaning": "Conic section whose eccentricity is strictly greater than 1, cutting both nappes of a double cone.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|SP - S'P| = 2a",
        "meaning": "The difference of the distances of any point on the hyperbola from the two foci is constant and equals the transverse axis length 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = \\pm \\frac{b}{a}x",
        "meaning": "Straight lines passing through the center that the hyperbola approaches asymptotically at infinity without intersecting.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "a^2 m^2 > b^2"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity of Rectangular Hyperbola: Any rectangular hyperbola x^2 - y^2 = a^2 or xy = c^2 has eccentricity exactly equal to sqrt(2). Never needs calculation.",
    "commonTrap": "Writing e = sqrt(1 - b^2/a^2) for hyperbola. Correction: Hyperbola uses PLUS: e = sqrt(1 + b^2/a^2) > 1.",
    "crossRefs": [
      "Module 14",
      "Formula 52",
      "Formula 54"
    ],
    "isHighYield": true
  },
  {
    "id": "f-54",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Hyperbola: Standard Forms, Asymptotes & Rectangular Hyperbola",
    "title": "Director Circle of Hyperbola",
    "latex": "x^2 + y^2 = a^2 - b^2",
    "description": "Locus of intersection of perpendicular tangents. Real only if a > b; empty if a < b; point if a = b.",
    "variables": [
      {
        "symbol": "e > 1",
        "meaning": "Conic section whose eccentricity is strictly greater than 1, cutting both nappes of a double cone.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|SP - S'P| = 2a",
        "meaning": "The difference of the distances of any point on the hyperbola from the two foci is constant and equals the transverse axis length 2a.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = \\pm \\frac{b}{a}x",
        "meaning": "Straight lines passing through the center that the hyperbola approaches asymptotically at infinity without intersecting.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "a > b"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Instant Eccentricity of Rectangular Hyperbola: Any rectangular hyperbola x^2 - y^2 = a^2 or xy = c^2 has eccentricity exactly equal to sqrt(2). Never needs calculation.",
    "commonTrap": "Connecting the two branches of a hyperbola through x = 0. Correction: Always draw two separate, disjoint curves asymptotic to y = ±(b/a)x.",
    "crossRefs": [
      "Module 14",
      "Formula 53",
      "Formula 55"
    ],
    "isHighYield": false
  },
  {
    "id": "f-55",
    "chapterId": 100,
    "moduleId": 15,
    "category": "Master Conic Comparison, Second-Degree Classification & Synthesis",
    "title": "3x3 Discriminant Determinant",
    "latex": "\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = abc + 2fgh - af^2 - bg^2 - ch^2",
    "description": "Δ = 0 implies degenerate conic; Δ ≠ 0 implies non-degenerate conic.",
    "variables": [
      {
        "symbol": "ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0",
        "meaning": "The most general polynomial equation of degree 2 in two variables, describing all conics in arbitrary orientation and translation.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix}",
        "meaning": "Determinant of the 3x3 symmetric matrix associated with the second-degree curve: Δ = abc + 2fgh - af^2 - bg^2 - ch^2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "h^2 - ab",
        "meaning": "Invariant under translation and rotation of axes, determining the type of conic (parabolic = 0, elliptic < 0, hyperbolic > 0).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "3-Second Conic Identification Test: Given Ax^2 + By^2 + ... = 0 with no xy term (h = 0): If A = B > 0 => Circle. If one variable squared, other linear => Parabola. If A, B have SAME sign and A ≠ B => Ellipse. If A, B have OPPOSITE signs => Hyperbola.",
    "commonTrap": "Classifying a second-degree equation as an ellipse solely because h^2 - ab < 0. Correction: Always verify Δ ≠ 0 before classifying into non-degenerate conics.",
    "crossRefs": [
      "Module 15",
      "Formula 54",
      "Formula 56"
    ],
    "isHighYield": true
  },
  {
    "id": "f-56",
    "chapterId": 100,
    "moduleId": 15,
    "category": "Master Conic Comparison, Second-Degree Classification & Synthesis",
    "title": "Classification Rules (When Δ ≠ 0)",
    "latex": "\\begin{cases} a = b \\text{ and } h = 0 & \\implies \\text{Circle } (e = 0) \\\\ h^2 - ab = 0 & \\implies \\text{Parabola } (e = 1) \\\\ h^2 - ab < 0 & \\implies \\text{Ellipse } (0 < e < 1) \\\\ h^2 - ab > 0 & \\implies \\text{Hyperbola } (e > 1) \\\\ h^2 - ab > 0 \\text{ and } a + b = 0 & \\implies \\text{Rectangular Hyperbola } (e = \\sqrt{2}) \\end{cases}",
    "description": "Exhaustive classification of all non-degenerate conic sections.",
    "variables": [
      {
        "symbol": "ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0",
        "meaning": "The most general polynomial equation of degree 2 in two variables, describing all conics in arbitrary orientation and translation.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix}",
        "meaning": "Determinant of the 3x3 symmetric matrix associated with the second-degree curve: Δ = abc + 2fgh - af^2 - bg^2 - ch^2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "h^2 - ab",
        "meaning": "Invariant under translation and rotation of axes, determining the type of conic (parabolic = 0, elliptic < 0, hyperbolic > 0).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\Delta \\neq 0"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "3-Second Conic Identification Test: Given Ax^2 + By^2 + ... = 0 with no xy term (h = 0): If A = B > 0 => Circle. If one variable squared, other linear => Parabola. If A, B have SAME sign and A ≠ B => Ellipse. If A, B have OPPOSITE signs => Hyperbola.",
    "commonTrap": "Classifying a second-degree equation as an ellipse solely because h^2 - ab < 0. Correction: Always verify Δ ≠ 0 before classifying into non-degenerate conics.",
    "crossRefs": [
      "Module 15",
      "Formula 55",
      "Formula 57"
    ],
    "isHighYield": false
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Coordinate Geometry",
    "severity": "critical",
    "title": "Treating points on the x-axis or y-axis as belonging to Quadrants I, II, III, or IV",
    "description": "Treating points on the x-axis or y-axis as belonging to Quadrants I, II, III, or IV.",
    "wrongAssumption": "Treating points on the x-axis or y-axis as belonging to Quadrants I, II, III, or IV.",
    "correctRule": "Explicitly classify them as \"On x-axis\" or \"On y-axis\".",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Treating points on the x-axis or y-axis as belonging to Quadrants I, II, III, or."
  },
  {
    "id": "trap-02",
    "category": "Coordinate Geometry",
    "severity": "high",
    "title": "Writing external division as (mx_2 + nx_1)/(m - n)",
    "description": "Writing external division as (mx_2 + nx_1)/(m - n).",
    "wrongAssumption": "Writing external division as (mx_2 + nx_1)/(m - n).",
    "correctRule": "Correct formula is (mx_2 - nx_1)/(m - n).",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Writing external division as (mx_2 + nx_1)/(m - n).."
  },
  {
    "id": "trap-03",
    "category": "Coordinate Geometry",
    "severity": "medium",
    "title": "Omitting the absolute value when computing triangle area from determinant",
    "description": "Omitting the absolute value when computing triangle area from determinant.",
    "wrongAssumption": "Omitting the absolute value when computing triangle area from determinant.",
    "correctRule": "Area is always non-negative: Area = (1/2)|Det|.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Omitting the absolute value when computing triangle area from determinant.."
  },
  {
    "id": "trap-04",
    "category": "Coordinate Geometry",
    "severity": "critical",
    "title": "Assuming slopes or distances change when the origin is shifted",
    "description": "Assuming slopes or distances change when the origin is shifted.",
    "wrongAssumption": "Assuming slopes or distances change when the origin is shifted.",
    "correctRule": "Distances, slopes, and areas are strictly invariant under origin shifting.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Assuming slopes or distances change when the origin is shifted.."
  },
  {
    "id": "trap-05",
    "category": "Coordinate Geometry",
    "severity": "high",
    "title": "Substituting X = x + h when transforming f(x, y) = 0 to new origin (h, k)",
    "description": "Substituting X = x + h when transforming f(x, y) = 0 to new origin (h, k).",
    "wrongAssumption": "Substituting X = x + h when transforming f(x, y) = 0 to new origin (h, k).",
    "correctRule": "Substitute x = X + h and y = Y + k into the equation.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Substituting X = x + h when transforming f(x, y) = 0 to new origin (h, k).."
  },
  {
    "id": "trap-06",
    "category": "Coordinate Geometry",
    "severity": "medium",
    "title": "Claiming the slope of a vertical line is 0",
    "description": "Claiming the slope of a vertical line is 0.",
    "wrongAssumption": "Claiming the slope of a vertical line is 0.",
    "correctRule": "Vertical line has undefined slope; horizontal line has slope 0.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Claiming the slope of a vertical line is 0.."
  },
  {
    "id": "trap-07",
    "category": "Coordinate Geometry",
    "severity": "critical",
    "title": "Believing the inclination angle θ of a line can be 180° or negative",
    "description": "Believing the inclination angle θ of a line can be 180° or negative.",
    "wrongAssumption": "Believing the inclination angle θ of a line can be 180° or negative.",
    "correctRule": "0° ≤ θ < 180°.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Believing the inclination angle θ of a line can be 180° or negative.."
  },
  {
    "id": "trap-08",
    "category": "Coordinate Geometry",
    "severity": "high",
    "title": "Using m_1 m_2 = -1 to test perpendicularity when one line is vertical",
    "description": "Using m_1 m_2 = -1 to test perpendicularity when one line is vertical.",
    "wrongAssumption": "Using m_1 m_2 = -1 to test perpendicularity when one line is vertical.",
    "correctRule": "Use general condition A_1 A_2 + B_1 B_2 = 0, which works universally.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Using m_1 m_2 = -1 to test perpendicularity when one line is vertical.."
  },
  {
    "id": "trap-09",
    "category": "Coordinate Geometry",
    "severity": "medium",
    "title": "Reading slope of Ax + By + C = 0 as A/B",
    "description": "Reading slope of Ax + By + C = 0 as A/B.",
    "wrongAssumption": "Reading slope of Ax + By + C = 0 as A/B.",
    "correctRule": "Slope is -A/B.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Reading slope of Ax + By + C = 0 as A/B.."
  },
  {
    "id": "trap-10",
    "category": "Coordinate Geometry",
    "severity": "critical",
    "title": "Leaving p negative in Normal Form x cos ω + y sin ω = p",
    "description": "Leaving p negative in Normal Form x cos ω + y sin ω = p.",
    "wrongAssumption": "Leaving p negative in Normal Form x cos ω + y sin ω = p.",
    "correctRule": "Multiply equation by -1 to make RHS positive before determining ω.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Leaving p negative in Normal Form x cos ω + y sin ω = p.."
  },
  {
    "id": "trap-11",
    "category": "Coordinate Geometry",
    "severity": "high",
    "title": "Attempting to put a line through origin into Intercept Form x/a + y/b = 1",
    "description": "Attempting to put a line through origin into Intercept Form x/a + y/b = 1.",
    "wrongAssumption": "Attempting to put a line through origin into Intercept Form x/a + y/b = 1.",
    "correctRule": "Lines through origin have no intercept form; use y = mx or Ax + By = 0.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Attempting to put a line through origin into Intercept Form x/a + y/b = 1.."
  },
  {
    "id": "trap-12",
    "category": "Coordinate Geometry",
    "severity": "medium",
    "title": "Concluding 3 lines are concurrent solely because their 3x3 determinant equals 0",
    "description": "Concluding 3 lines are concurrent solely because their 3x3 determinant equals 0.",
    "wrongAssumption": "Concluding 3 lines are concurrent solely because their 3x3 determinant equals 0.",
    "correctRule": "Check that lines are not parallel before deducing concurrency from Det = 0.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Concluding 3 lines are concurrent solely because their 3x3 determinant equals 0.."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "Find the ratio in which the y-axis divides the segment joining (-3, 4) and (2, -1)",
    "module": "Cartesian Coordinate System & Foundations",
    "given": "Find the ratio in which the y-axis divides the segment joining (-3, 4) and (2, -1).",
    "formula": "The y-axis divides the line segment internally in the ratio 3:2.",
    "calculation": "Any point on the y-axis has x = 0. -> Let ratio be k : 1. By section formula, x = (k(2) + 1(-3))/(k + 1) = 0. -> 2k - 3 = 0 => k = 3/2.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "The y-axis divides the line segment internally in the ratio 3:2."
  },
  {
    "id": "test-02",
    "title": "To what point should the origin be shifted so that x^2 + y^2 - 4x + 6y - 12 = 0 has no first-degree terms?",
    "module": "Shifting of Origin & Transformation of Coordinates",
    "given": "To what point should the origin be shifted so that x^2 + y^2 - 4x + 6y - 12 = 0 has no first-degree terms?",
    "formula": "New origin is the center of the circle (2, -3).",
    "calculation": "Differentiate w.r.t x: 2x - 4 = 0 => x = 2. -> Differentiate w.r.t y: 2y + 6 = 0 => y = -3. -> So the new origin is (2, -3). -> Equation becomes X^2 + Y^2 = 12 + 4 + 9 = 25.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "New origin is the center of the circle (2, -3)."
  },
  {
    "id": "test-03",
    "title": "Find the inclination of the line joining (2, 3) and (2 - sqrt(3), 4)",
    "module": "Slope & Inclination of Straight Lines",
    "given": "Find the inclination of the line joining (2, 3) and (2 - sqrt(3), 4).",
    "formula": "Inclination θ is 150° (5π/6 radians).",
    "calculation": "m = (4 - 3)/((2 - sqrt(3)) - 2) = 1/(-sqrt(3)) = -1/sqrt(3). -> Since m < 0, θ lies in Quadrant II: θ = 180° - 30° = 150°.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Inclination θ is 150° (5π/6 radians)."
  },
  {
    "id": "test-04",
    "title": "Find the acute angle between the lines 2x - y + 3 = 0 and x + 3y - 5 = 0",
    "module": "Angle Between Two Lines & Orthogonality Conditions",
    "given": "Find the acute angle between the lines 2x - y + 3 = 0 and x + 3y - 5 = 0.",
    "formula": "Acute angle is arctan(7).",
    "calculation": "m_1 = -2/(-1) = 2; m_2 = -1/3. -> tan θ = |( -1/3 - 2 ) / ( 1 + 2(-1/3) )| = |(-7/3) / (1/3)| = |-7| = 7. -> θ = arctan(7) ≈ 81.87°.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Acute angle is arctan(7)."
  },
  {
    "id": "test-05",
    "title": "Convert sqrt(3)x + y - 8 = 0 into Normal Form and find p and ω",
    "module": "The 6 Standard Forms of Straight Line Equations",
    "given": "Convert sqrt(3)x + y - 8 = 0 into Normal Form and find p and ω.",
    "formula": "Normal form is x cos 30° + y sin 30° = 4, with p = 4 and ω = 30°.",
    "calculation": "sqrt(3)x + y = 8 (RHS is positive 8). -> Divide by sqrt((sqrt(3))^2 + 1^2) = sqrt(3 + 1) = 2. -> (sqrt(3)/2)x + (1/2)y = 4. -> cos ω = sqrt(3)/2, sin ω = 1/2 => ω = 30°.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Normal form is x cos 30° + y sin 30° = 4, with p = 4 and ω = 30°."
  },
  {
    "id": "test-06",
    "title": "Find the value of k for which 2x - 3y + 1 = 0, x + y - 2 = 0, and 3x - 4y + k = 0 are concurrent",
    "module": "General Linear Equations & Line Intersections",
    "given": "Find the value of k for which 2x - 3y + 1 = 0, x + y - 2 = 0, and 3x - 4y + k = 0 are concurrent.",
    "formula": "Lines are concurrent for k = 1.",
    "calculation": "Solve first two lines: adding 3*(second) to first: 2x - 3y + 1 + 3x + 3y - 6 = 0 => 5x - 5 = 0 => x = 1. -> Then y = 2 - x = 1. Intersection point is (1, 1). -> Substitute (1, 1) into third line: 3(1) - 4(1) + k = 0 => k = 1.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Lines are concurrent for k = 1."
  },
  {
    "id": "test-07",
    "title": "Find the distance between parallel lines 2x - 3y + 7 = 0 and 4x - 6y - 5 = 0",
    "module": "Distance of a Point from a Line & Parallel Line Separation",
    "given": "Find the distance between parallel lines 2x - 3y + 7 = 0 and 4x - 6y - 5 = 0.",
    "formula": "Distance is 19 / (2√13) units.",
    "calculation": "Multiply first line by 2: 4x - 6y + 14 = 0. -> Second line: 4x - 6y - 5 = 0. -> d = |14 - (-5)| / sqrt(4^2 + (-6)^2) = 19 / sqrt(16 + 36) = 19 / sqrt(52) = 19 / (2*sqrt(13)).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Distance is 19 / (2√13) units."
  },
  {
    "id": "test-08",
    "title": "If semi-vertical angle α = 30° and cutting plane tilt is β = 45° without passing through the apex, what conic is formed?",
    "module": "Conic Sections & Degenerate Conics from 3D Cones",
    "given": "If semi-vertical angle α = 30° and cutting plane tilt is β = 45° without passing through the apex, what conic is formed?",
    "formula": "The section is an ellipse (0 < e < 1).",
    "calculation": "Compare β with α: α = 30°, β = 45°. -> Here 30° < 45° < 90°, so α < β < 90°. -> The plane cuts across a single nappe in a closed curve.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "The section is an ellipse (0 < e < 1)."
  },
  {
    "id": "test-09",
    "title": "Find the equation of the circle having (1, 2) and (3, 8) as opposite ends of a diameter",
    "module": "Circle: Standard, General & Diameter Forms",
    "given": "Find the equation of the circle having (1, 2) and (3, 8) as opposite ends of a diameter.",
    "formula": "x^2 + y^2 - 4x - 10y + 19 = 0.",
    "calculation": "Use Diameter Form: (x - 1)(x - 3) + (y - 2)(y - 8) = 0. -> (x^2 - 4x + 3) + (y^2 - 10y + 16) = 0. -> x^2 + y^2 - 4x - 10y + 19 = 0.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "x^2 + y^2 - 4x - 10y + 19 = 0."
  },
  {
    "id": "test-10",
    "title": "Find the length of the chord cut off by x + y - 2 = 0 on circle x^2 + y^2 = 16",
    "module": "Circle Properties, Tangents & Power of a Point",
    "given": "Find the length of the chord cut off by x + y - 2 = 0 on circle x^2 + y^2 = 16.",
    "formula": "Chord length is 2√14 units.",
    "calculation": "Center is (0, 0), radius r = 4. -> Perpendicular distance d = |0 + 0 - 2| / sqrt(1^2 + 1^2) = 2 / sqrt(2) = sqrt(2). -> Chord length = 2 * sqrt(r^2 - d^2) = 2 * sqrt(16 - 2) = 2 * sqrt(14).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Chord length is 2√14 units."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Core Analytical Properties & Conventions 1",
    "subtitle": "Systematic classification and validation rules in Coordinate Geometry",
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
    "id": "t02",
    "title": "T02: Core Analytical Properties & Conventions 2",
    "subtitle": "Systematic classification and validation rules in Coordinate Geometry",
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
    "subtitle": "Systematic classification and validation rules in Coordinate Geometry",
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
    "subtitle": "Systematic classification and validation rules in Coordinate Geometry",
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
    "subtitle": "Systematic classification and validation rules in Coordinate Geometry",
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
    "subtitle": "Systematic classification and validation rules in Coordinate Geometry",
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
  "slope of line m = tan theta = (y2 - y1) / (x2 - x1)",
  "point slope form y - y1 = m (x - x1)",
  "two point form (y - y1) / (y2 - y1) = (x - x1) / (x2 - x1)",
  "slope intercept form y = m x + c",
  "intercept form x/a + y/b = 1",
  "normal perpendicular form x cos alpha + y sin alpha = p",
  "angle between two lines tan theta = |(m1 - m2) / (1 + m1 m2)|",
  "parallel lines condition m1 = m2",
  "perpendicular lines orthogonality condition m1 m2 = -1",
  "perpendicular distance from point to line |Ax0 + By0 + C| / sqrt(A^2 + B^2)",
  "distance between parallel lines |C1 - C2| / sqrt(A^2 + B^2)",
  "general second degree equation conic discriminant delta",
  "standard circle equation (x - h)^2 + (y - k)^2 = r^2",
  "general circle equation x^2 + y^2 + 2gx + 2fy + c = 0",
  "center (-g, -f) and radius sqrt(g^2 + f^2 - c)",
  "tangent to circle at point xx1 + yy1 = r^2",
  "condition of tangency c^2 = r^2 (1 + m^2)",
  "length of tangent from external point sqrt(S1)",
  "parabola standard form y^2 = 4ax focus (a, 0)",
  "parabola latus rectum length 4a directrix x = -a",
  "parabola tangent condition c = a / m",
  "parabola parametric coordinates (a t^2, 2 a t)",
  "ellipse standard form x^2/a^2 + y^2/b^2 = 1 (a > b)",
  "ellipse eccentricity e = sqrt(1 - b^2/a^2)",
  "ellipse foci (+-ae, 0) and directrices x = +-a/e",
  "ellipse focal radii sum SP + S'P = 2a",
  "hyperbola standard form x^2/a^2 - y^2/b^2 = 1",
  "hyperbola eccentricity e = sqrt(1 + b^2/a^2)",
  "hyperbola focal radii difference |SP - S'P| = 2a",
  "rectangular hyperbola xy = c^2 eccentricity sqrt(2)"
];
