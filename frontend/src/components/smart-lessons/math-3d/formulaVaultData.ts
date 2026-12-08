// =======================================================================
// IISER SmartPrep — 3D Lines & Planes Formula Vault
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
    "title": "Coordinates, Octants & Spatial Distances",
    "shortTitle": "Coordinates & Distances",
    "cardCount": 3,
    "icon": "Compass",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Section Formula & Centroid Coordinates",
    "shortTitle": "Section & Centroids",
    "cardCount": 3,
    "icon": "Split",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Direction Cosines & Direction Ratios",
    "shortTitle": "DCs & DRs",
    "cardCount": 4,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Vector & Cartesian Equations of Lines",
    "shortTitle": "3D Line Equations",
    "cardCount": 4,
    "icon": "Zap",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Angle Between Lines & Orthogonality",
    "shortTitle": "Line Angles",
    "cardCount": 3,
    "icon": "Gauge",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Skew Lines & Shortest Distance",
    "shortTitle": "Skew Lines Distance",
    "cardCount": 4,
    "icon": "ShieldAlert",
    "accent": "rose"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Vector & Cartesian Equations of Planes",
    "shortTitle": "Plane Equations",
    "cardCount": 4,
    "icon": "Layers",
    "accent": "amber"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Intercept & Normal Forms of Planes",
    "shortTitle": "Plane Forms",
    "cardCount": 3,
    "icon": "Maximize2",
    "accent": "emerald"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Angle Between Planes & Line-Plane Angle",
    "shortTitle": "Plane Angles",
    "cardCount": 3,
    "icon": "Radio",
    "accent": "purple"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Perpendicular Distance, Foot & Reflection",
    "shortTitle": "Distance & Reflection",
    "cardCount": 4,
    "icon": "Target",
    "accent": "cyan"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Coordinates, Octants & Spatial Distances",
    "title": "3D Euclidean Distance Formula",
    "latex": "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}",
    "description": "Calculates the spatial distance between two points in 3D Euclidean space derived from the space diagonal Pythagorean theorem.",
    "variables": [
      {
        "symbol": "(x_1, y_1, z_1)",
        "meaning": "Coordinates of the initial point P",
        "unit": "Length (m / arbitrary)"
      },
      {
        "symbol": "(x_2, y_2, z_2)",
        "meaning": "Coordinates of the terminal point Q",
        "unit": "Length (m / arbitrary)"
      },
      {
        "symbol": "d",
        "meaning": "Shortest Euclidean distance between P and Q",
        "unit": "Length (m)"
      }
    ],
    "validity": [
      "Valid across all real coordinates in 3D Euclidean space \\mathbb{R}^3."
    ],
    "examApplication": "Used in IISER IAT for testing collinearity, isosceles/equilateral spatial triangles, and sphere radius calculations.",
    "iiserTips": "For collinearity checks of points A, B, C, verify AB + BC = AC or show DRs are proportional.",
    "commonTrap": "Forgetting the z-delta term or treating distances to planes as distances to axes.",
    "crossRefs": [
      "Module 1",
      "Formula 2",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-02",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Coordinates, Octants & Spatial Distances",
    "title": "Distance of Point from Coordinate Axes",
    "latex": "d_x = \\sqrt{y^2 + z^2}, \\quad d_y = \\sqrt{x^2 + z^2}, \\quad d_z = \\sqrt{x^2 + y^2}",
    "description": "Perpendicular distance from an arbitrary point P(x, y, z) to the X, Y, and Z coordinate axes.",
    "variables": [
      {
        "symbol": "x, y, z",
        "meaning": "Cartesian coordinates of point P",
        "unit": "Coordinates"
      },
      {
        "symbol": "d_x, d_y, d_z",
        "meaning": "Distances to the respective principal coordinate axes",
        "unit": "Length"
      }
    ],
    "validity": [
      "Valid for all real coordinates in \\mathbb{R}^3."
    ],
    "examApplication": "Commonly tested in locus problems such as cylinders whose axis coincides with a coordinate axis.",
    "iiserTips": "Distance from an axis involves the sum of squares of the other two coordinates.",
    "commonTrap": "Confusing distance to the X-axis (\\sqrt{y^2+z^2}) with distance to the YZ-plane (|x|).",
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
    "category": "Coordinates, Octants & Spatial Distances",
    "title": "Distance of Point from Coordinate Planes",
    "latex": "d_{xy} = |z|, \\quad d_{yz} = |x|, \\quad d_{zx} = |y|",
    "description": "Perpendicular distance of point P(x, y, z) from the XY, YZ, and ZX coordinate planes.",
    "variables": [
      {
        "symbol": "x, y, z",
        "meaning": "Coordinates of point P",
        "unit": "Coordinates"
      },
      {
        "symbol": "d_{xy}, d_{yz}, d_{zx}",
        "meaning": "Perpendicular distances to principal coordinate planes",
        "unit": "Length"
      }
    ],
    "validity": [
      "Absolute values ensure non-negative geometric distances."
    ],
    "examApplication": "High-yield in locus identification (e.g., points equidistant from planes).",
    "iiserTips": "The coordinate missing in the plane subscript gives the distance with an absolute value.",
    "commonTrap": "Dropping the absolute value sign for points located in octants with negative coordinates.",
    "crossRefs": [
      "Module 1",
      "Formula 2"
    ],
    "isHighYield": false
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Section Formula & Centroid Coordinates",
    "title": "3D Internal & External Section Formula",
    "latex": "\\vec{r} = \\frac{m \\vec{b} \\pm n \\vec{a}}{m \\pm n} \\iff x = \\frac{m x_2 \\pm n x_1}{m \\pm n}, \\; y = \\frac{m y_2 \\pm n y_1}{m \\pm n}, \\; z = \\frac{m z_2 \\pm n z_1}{m \\pm n}",
    "description": "Finds the coordinates of a point dividing the line segment joining A(x1, y1, z1) and B(x2, y2, z2) in the ratio m:n internally (+) or externally (-).",
    "variables": [
      {
        "symbol": "m, n",
        "meaning": "Ratio segments m:n",
        "unit": "Dimensionless ratio"
      },
      {
        "symbol": "(x_1, y_1, z_1), (x_2, y_2, z_2)",
        "meaning": "Coordinates of endpoints A and B",
        "unit": "Length"
      }
    ],
    "validity": [
      "m + n \\neq 0 for internal division; m \\neq n for external division."
    ],
    "examApplication": "Frequently tested in finding the ratio in which coordinate planes (e.g. XY plane z=0) divide a segment.",
    "iiserTips": "To find the ratio in which the XY-plane divides AB, set z = 0 \\implies k = -z_1 / z_2.",
    "commonTrap": "Swapping the ratio weights m and n relative to coordinates x2 and x1.",
    "crossRefs": [
      "Module 2",
      "Formula 5"
    ],
    "isHighYield": true
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Section Formula & Centroid Coordinates",
    "title": "Centroid of 3D Triangle & Tetrahedron",
    "latex": "G_{\\Delta} = \\left(\\frac{\\sum x_i}{3}, \\frac{\\sum y_i}{3}, \\frac{\\sum z_i}{3}\\right), \\quad G_{\\text{tetra}} = \\left(\\frac{\\sum_{i=1}^4 x_i}{4}, \\frac{\\sum_{i=1}^4 y_i}{4}, \\frac{\\sum_{i=1}^4 z_i}{4}\\right)",
    "description": "Coordinates of the center of mass / centroid for triangles and tetrahedra in 3-space.",
    "variables": [
      {
        "symbol": "x_i, y_i, z_i",
        "meaning": "Vertices coordinates",
        "unit": "Coordinates"
      },
      {
        "symbol": "G",
        "meaning": "Centroid position vector",
        "unit": "Coordinates"
      }
    ],
    "validity": [
      "Valid for non-degenerate triangles (3 points) and tetrahedra (4 non-coplanar points)."
    ],
    "examApplication": "Common in center of mass problems and centroid coordinate geometry.",
    "iiserTips": "Centroid of a tetrahedron divides the segment joining any vertex to the centroid of the opposite face in ratio 3:1.",
    "commonTrap": "Dividing by 3 instead of 4 for a tetrahedron.",
    "crossRefs": [
      "Module 2",
      "Formula 4"
    ],
    "isHighYield": false
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Direction Cosines & Direction Ratios",
    "title": "Direction Cosines Fundamental Identity",
    "latex": "l^2 + m^2 + n^2 = \\cos^2 \\alpha + \\cos^2 \\beta + \\cos^2 \\gamma = 1",
    "description": "Fundamental quadratic constraint on direction cosines l, m, n made with the positive X, Y, and Z axes.",
    "variables": [
      {
        "symbol": "\\alpha, \\beta, \\gamma",
        "meaning": "Direction angles with X, Y, and Z axes",
        "unit": "Radians / Degrees"
      },
      {
        "symbol": "l, m, n",
        "meaning": "Direction cosines (cos α, cos β, cos γ)",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "0 \\le \\alpha, \\beta, \\gamma \\le \\pi."
    ],
    "examApplication": "Standard IISER IAT question: given two direction angles, determine possible values of the third.",
    "iiserTips": "Also memorize the sine identity: \\sin^2 \\alpha + \\sin^2 \\beta + \\sin^2 \\gamma = 3 - 1 = 2.",
    "commonTrap": "Confusing direction cosines (l, m, n) with arbitrary direction ratios (a, b, c) which do not sum of squares to 1.",
    "crossRefs": [
      "Module 3",
      "Formula 7",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Direction Cosines & Direction Ratios",
    "title": "Relationship Between DCs and DRs",
    "latex": "l = \\frac{a}{\\pm \\sqrt{a^2 + b^2 + c^2}}, \\quad m = \\frac{b}{\\pm \\sqrt{a^2 + b^2 + c^2}}, \\quad n = \\frac{c}{\\pm \\sqrt{a^2 + b^2 + c^2}}",
    "description": "Converts arbitrary direction ratios (a, b, c) to normalized direction cosines (l, m, n).",
    "variables": [
      {
        "symbol": "a, b, c",
        "meaning": "Direction ratios (proportional to DCs)",
        "unit": "Real numbers"
      },
      {
        "symbol": "l, m, n",
        "meaning": "Normalized direction cosines",
        "unit": "Dimensionless (-1 to +1)"
      }
    ],
    "validity": [
      "a^2 + b^2 + c^2 > 0 (non-zero direction vector)."
    ],
    "examApplication": "Used constantly when setting up vector equations from Cartesian line equations.",
    "iiserTips": "The \\pm signs correspond to the two opposite orientations of a directed line.",
    "commonTrap": "Using un-normalized direction ratios in formulas that strictly require direction cosines (such as projection length).",
    "crossRefs": [
      "Module 3",
      "Formula 6"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Direction Cosines & Direction Ratios",
    "title": "Direction Ratios of Line Joining Two Points",
    "latex": "a = x_2 - x_1, \\quad b = y_2 - y_1, \\quad c = z_2 - z_1",
    "description": "Calculates the natural direction ratios of the directed segment from P(x1, y1, z1) to Q(x2, y2, z2).",
    "variables": [
      {
        "symbol": "x_i, y_i, z_i",
        "meaning": "Coordinates of endpoints",
        "unit": "Coordinates"
      },
      {
        "symbol": "a, b, c",
        "meaning": "Direction ratios of line PQ",
        "unit": "Dimensionless / Length"
      }
    ],
    "validity": [
      "P and Q must be distinct points."
    ],
    "examApplication": "Forming line and plane equations passing through given spatial points.",
    "iiserTips": "Any non-zero scalar multiple k(x2 - x1, y2 - y1, z2 - z1) also serves as valid DRs.",
    "commonTrap": "Subtracting coordinates in opposite orders (e.g., x2 - x1 but y1 - y2).",
    "crossRefs": [
      "Module 3",
      "Formula 7"
    ],
    "isHighYield": false
  },
  {
    "id": "f-09",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Vector & Cartesian Equations of Lines",
    "title": "Vector & Symmetric Cartesian Equation of a Line",
    "latex": "\\vec{r} = \\vec{a} + \\lambda \\vec{b} \\iff \\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} = \\lambda",
    "description": "Parametric and symmetric form of a straight line passing through point A(a) with direction vector b = (a, b, c).",
    "variables": [
      {
        "symbol": "\\vec{a} = (x_1, y_1, z_1)",
        "meaning": "Position vector of a fixed point on the line",
        "unit": "Length"
      },
      {
        "symbol": "\\vec{b} = a\\hat{i} + b\\hat{j} + c\\hat{k}",
        "meaning": "Direction vector parallel to the line",
        "unit": "Direction"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Real scalar parameter",
        "unit": "Scalar"
      }
    ],
    "validity": [
      "At least one direction ratio must be non-zero."
    ],
    "examApplication": "Writing general points on a line in terms of parameter λ: (x1 + aλ, y1 + bλ, z1 + cλ).",
    "iiserTips": "If a DR is 0, say a = 0, the equation is written as x = x1, (y - y1)/b = (z - z1)/c.",
    "commonTrap": "Assuming a line with a denominator of 0 is invalid; it simply means the line is perpendicular to that axis.",
    "crossRefs": [
      "Module 4",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Vector & Cartesian Equations of Lines",
    "title": "Line Passing Through Two Given Points",
    "latex": "\\vec{r} = \\vec{a} + \\lambda (\\vec{b} - \\vec{a}) \\iff \\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1} = \\frac{z - z_1}{z_2 - z_1}",
    "description": "Equation of a line uniquely determined by two distinct spatial points A(x1, y1, z1) and B(x2, y2, z2).",
    "variables": [
      {
        "symbol": "\\vec{a}, \\vec{b}",
        "meaning": "Position vectors of two given points",
        "unit": "Length"
      },
      {
        "symbol": "\\lambda",
        "meaning": "Scalar parameter along the line",
        "unit": "Scalar"
      }
    ],
    "validity": [
      "Points A and B must be distinct (\\vec{b} \\neq \\vec{a})."
    ],
    "examApplication": "Standard line construction in 3D geometry problems.",
    "iiserTips": "Parameter value λ = 0 gives point A; λ = 1 gives point B; 0 < λ < 1 gives interior segment.",
    "commonTrap": "Not matching the signs of the denominators when converting between Cartesian and vector forms.",
    "crossRefs": [
      "Module 4",
      "Formula 9"
    ],
    "isHighYield": false
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Angle Between Lines & Orthogonality",
    "title": "Angle Between Two Lines in Space",
    "latex": "\\cos \\theta = \\frac{|\\vec{b}_1 \\cdot \\vec{b}_2|}{|\\vec{b}_1| |\\vec{b}_2|} = \\frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2} \\sqrt{a_2^2 + b_2^2 + c_2^2}}",
    "description": "Computes the acute angle between two lines with direction vectors b1 and b2.",
    "variables": [
      {
        "symbol": "\\vec{b}_1, \\vec{b}_2",
        "meaning": "Direction vectors of the two lines",
        "unit": "Vectors"
      },
      {
        "symbol": "\\theta",
        "meaning": "Acute angle between the lines",
        "unit": "Radians / Degrees"
      }
    ],
    "validity": [
      "Both direction vectors must be non-zero; 0 \\le \\theta \\le \\pi/2."
    ],
    "examApplication": "Evaluating angle between lines, testing for perpendicularity or parallelism.",
    "iiserTips": "Orthogonality condition: a1 a2 + b1 b2 + c1 c2 = 0. Parallelism: a1/a2 = b1/b2 = c1/c2.",
    "commonTrap": "Using point coordinates instead of direction ratios when computing the dot product.",
    "crossRefs": [
      "Module 5",
      "Formula 12"
    ],
    "isHighYield": true
  },
  {
    "id": "f-12",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Skew Lines & Shortest Distance",
    "title": "Shortest Distance Between Skew Lines",
    "latex": "d = \\frac{|(\\vec{b}_1 \\times \\vec{b}_2) \\cdot (\\vec{a}_2 - \\vec{a}_1)|}{|\\vec{b}_1 \\times \\vec{b}_2|} = \\frac{\\left| \\begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix} \\right|}{|\\vec{b}_1 \\times \\vec{b}_2|}",
    "description": "The length of the unique common perpendicular segment connecting two non-parallel, non-intersecting skew lines.",
    "variables": [
      {
        "symbol": "\\vec{a}_1, \\vec{a}_2",
        "meaning": "Points on lines L1 and L2",
        "unit": "Position vectors"
      },
      {
        "symbol": "\\vec{b}_1, \\vec{b}_2",
        "meaning": "Direction vectors of L1 and L2",
        "unit": "Direction vectors"
      },
      {
        "symbol": "d",
        "meaning": "Shortest distance between L1 and L2",
        "unit": "Length (m)"
      }
    ],
    "validity": [
      "Lines must be non-parallel: \\vec{b}_1 \\times \\vec{b}_2 \\neq \\vec{0}."
    ],
    "examApplication": "Very high yield IISER IAT question; appears almost every year in 3D geometry.",
    "iiserTips": "If the scalar triple product numerator is 0, the lines are coplanar and intersect!",
    "commonTrap": "Using this formula for parallel lines (where b1 x b2 = 0 causes division by zero).",
    "crossRefs": [
      "Module 6",
      "Formula 13"
    ],
    "isHighYield": true
  },
  {
    "id": "f-13",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Skew Lines & Shortest Distance",
    "title": "Shortest Distance Between Parallel Lines",
    "latex": "d = \\frac{|\\vec{b} \\times (\\vec{a}_2 - \\vec{a}_1)|}{|\\vec{b}|}",
    "description": "Perpendicular distance between two parallel lines with shared direction vector b.",
    "variables": [
      {
        "symbol": "\\vec{b}",
        "meaning": "Common direction vector of the parallel lines",
        "unit": "Vector"
      },
      {
        "symbol": "\\vec{a}_1, \\vec{a}_2",
        "meaning": "Points on the respective lines",
        "unit": "Position vectors"
      }
    ],
    "validity": [
      "|\\vec{b}| \\neq 0."
    ],
    "examApplication": "Distinguishing parallel lines distance from skew lines distance.",
    "iiserTips": "Notice cross product in numerator with magnitude, rather than scalar triple product.",
    "commonTrap": "Accidentally applying the skew lines formula to parallel lines.",
    "crossRefs": [
      "Module 6",
      "Formula 12"
    ],
    "isHighYield": true
  },
  {
    "id": "f-14",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Skew Lines & Shortest Distance",
    "title": "Condition for Coplanarity of Two Lines",
    "latex": "(\\vec{b}_1 \\times \\vec{b}_2) \\cdot (\\vec{a}_2 - \\vec{a}_1) = 0 \\iff \\begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix} = 0",
    "description": "Necessary and sufficient condition for two lines in 3D space to lie in the same plane.",
    "variables": [
      {
        "symbol": "(x_1, y_1, z_1), (x_2, y_2, z_2)",
        "meaning": "Points on line 1 and line 2",
        "unit": "Coordinates"
      },
      {
        "symbol": "(a_1, b_1, c_1), (a_2, b_2, c_2)",
        "meaning": "DRs of line 1 and line 2",
        "unit": "Direction ratios"
      }
    ],
    "validity": [
      "Valid for all pairs of 3D lines."
    ],
    "examApplication": "Finding an unknown parameter k in line equations that ensures coplanarity.",
    "iiserTips": "If two lines are coplanar and not parallel, their intersection point can be found by equating general points.",
    "commonTrap": "Assuming coplanar lines must intersect (they could be parallel with proportional DRs).",
    "crossRefs": [
      "Module 6",
      "Formula 12"
    ],
    "isHighYield": true
  },
  {
    "id": "f-15",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Vector & Cartesian Equations of Planes",
    "title": "Vector Normal Form & General Plane Equation",
    "latex": "\\vec{r} \\cdot \\hat{n} = d \\iff A x + B y + C z + D = 0",
    "description": "Equation of a plane where n_hat is the unit normal vector and d is the perpendicular distance from origin.",
    "variables": [
      {
        "symbol": "\\hat{n} = l\\hat{i} + m\\hat{j} + n\\hat{k}",
        "meaning": "Unit normal vector to plane",
        "unit": "Unit vector"
      },
      {
        "symbol": "d",
        "meaning": "Perpendicular distance of plane from origin",
        "unit": "Length (d >= 0)"
      },
      {
        "symbol": "A, B, C",
        "meaning": "Direction ratios of the normal vector",
        "unit": "Coefficients"
      },
      {
        "symbol": "D",
        "meaning": "Constant term in general Cartesian form",
        "unit": "Real number"
      }
    ],
    "validity": [
      "A^2 + B^2 + C^2 > 0."
    ],
    "examApplication": "Reading the normal vector immediately from Cartesian coefficients (A, B, C).",
    "iiserTips": "To reduce Ax + By + Cz + D = 0 to normal form, divide throughout by \\pm \\sqrt{A^2 + B^2 + C^2}.",
    "commonTrap": "Forgetting that (A, B, C) are perpendicular to the plane, NOT parallel to it.",
    "crossRefs": [
      "Module 7",
      "Formula 16",
      "Formula 17"
    ],
    "isHighYield": true
  },
  {
    "id": "f-16",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Vector & Cartesian Equations of Planes",
    "title": "Plane Through Point with Given Normal Vector",
    "latex": "(\\vec{r} - \\vec{a}) \\cdot \\vec{n} = 0 \\iff A(x - x_1) + B(y - y_1) + C(z - z_1) = 0",
    "description": "Point-normal equation of a plane passing through A(x1, y1, z1) with normal vector n = (A, B, C).",
    "variables": [
      {
        "symbol": "\\vec{a} = (x_1, y_1, z_1)",
        "meaning": "Point lying on the plane",
        "unit": "Position vector"
      },
      {
        "symbol": "\\vec{n} = (A, B, C)",
        "meaning": "Vector perpendicular to the plane",
        "unit": "Normal vector"
      }
    ],
    "validity": [
      "\\vec{n} \\neq \\vec{0}."
    ],
    "examApplication": "Constructing planes passing through given points and perpendicular to given vectors or lines.",
    "iiserTips": "If plane contains a line, the normal vector of the plane must be perpendicular to the line's direction vector.",
    "commonTrap": "Setting A, B, C equal to direction ratios of a line in the plane instead of the normal.",
    "crossRefs": [
      "Module 7",
      "Formula 15"
    ],
    "isHighYield": true
  },
  {
    "id": "f-17",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Vector & Cartesian Equations of Planes",
    "title": "Plane Passing Through Three Non-Collinear Points",
    "latex": "\\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\\\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \\end{vmatrix} = 0",
    "description": "Unique plane determined by three non-collinear points A, B, and C in 3D space.",
    "variables": [
      {
        "symbol": "(x_1, y_1, z_1), (x_2, y_2, z_2), (x_3, y_3, z_3)",
        "meaning": "Coordinates of 3 non-collinear points",
        "unit": "Coordinates"
      }
    ],
    "validity": [
      "Points A, B, C must not be collinear (otherwise infinitely many planes contain them)."
    ],
    "examApplication": "Standard determinant expansion to produce the unique plane equation.",
    "iiserTips": "If the determinant evaluated with a fourth point (x4, y4, z4) is 0, the four points are coplanar.",
    "commonTrap": "Applying the formula when three points lie on a straight line (rank 1 matrix).",
    "crossRefs": [
      "Module 7",
      "Formula 15"
    ],
    "isHighYield": false
  },
  {
    "id": "f-18",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Intercept & Normal Forms of Planes",
    "title": "Intercept Form of Plane Equation",
    "latex": "\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1",
    "description": "Plane making intercepts of lengths a, b, and c on the positive or negative X, Y, and Z coordinate axes.",
    "variables": [
      {
        "symbol": "a, b, c",
        "meaning": "Intercepts on the X, Y, and Z axes respectively",
        "unit": "Length"
      }
    ],
    "validity": [
      "a, b, c \\neq 0 (plane cannot pass through origin or be parallel to axes)."
    ],
    "examApplication": "Quickly calculating volume of tetrahedron formed by plane and coordinate planes: V = (1/6)|abc|.",
    "iiserTips": "Centroid of triangle formed by intercepts (a, 0, 0), (0, b, 0), (0, 0, c) is (a/3, b/3, c/3).",
    "commonTrap": "Using intercept form when plane passes through the origin (a = b = c = 0).",
    "crossRefs": [
      "Module 8",
      "Formula 15"
    ],
    "isHighYield": true
  },
  {
    "id": "f-19",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Angle Between Planes & Line-Plane Angle",
    "title": "Dihedral Angle Between Two Planes",
    "latex": "\\cos \\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| |\\vec{n}_2|} = \\frac{|A_1 A_2 + B_1 B_2 + C_1 C_2|}{\\sqrt{A_1^2 + B_1^2 + C_1^2} \\sqrt{A_2^2 + B_2^2 + C_2^2}}",
    "description": "Angle between two planes equals the acute angle between their respective normal vectors.",
    "variables": [
      {
        "symbol": "\\vec{n}_1 = (A_1, B_1, C_1), \\vec{n}_2 = (A_2, B_2, C_2)",
        "meaning": "Normal vectors of planes",
        "unit": "Vectors"
      },
      {
        "symbol": "\\theta",
        "meaning": "Dihedral angle between the two planes",
        "unit": "Radians / Degrees"
      }
    ],
    "validity": [
      "Both normal vectors must be non-zero; 0 \\le \\theta \\le \\pi/2."
    ],
    "examApplication": "Perpendicular planes: A1 A2 + B1 B2 + C1 C2 = 0. Parallel planes: A1/A2 = B1/B2 = C1/C2.",
    "iiserTips": "Notice cosine is used for angle between two planes (like two lines).",
    "commonTrap": "Confusing dihedral angle between two planes with angle between a line and a plane.",
    "crossRefs": [
      "Module 9",
      "Formula 20"
    ],
    "isHighYield": true
  },
  {
    "id": "f-20",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Angle Between Planes & Line-Plane Angle",
    "title": "Angle Between a Line and a Plane",
    "latex": "\\sin \\phi = \\frac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}| |\\vec{n}|} = \\frac{|a A + b B + c C|}{\\sqrt{a^2 + b^2 + c^2} \\sqrt{A^2 + B^2 + C^2}}",
    "description": "Complementary angle φ between a line with direction vector b and a plane with normal vector n.",
    "variables": [
      {
        "symbol": "\\vec{b} = (a, b, c)",
        "meaning": "Direction ratios of the line",
        "unit": "Direction vector"
      },
      {
        "symbol": "\\vec{n} = (A, B, C)",
        "meaning": "Normal vector to the plane",
        "unit": "Normal vector"
      },
      {
        "symbol": "\\phi",
        "meaning": "Angle between line and plane",
        "unit": "Radians / Degrees"
      }
    ],
    "validity": [
      "\\vec{b} \\neq \\vec{0}, \\vec{n} \\neq \\vec{0}; 0 \\le \\phi \\le \\pi/2."
    ],
    "examApplication": "Crucial distinction: uses SINE because the dot product gives the angle with the normal, (90° - φ).",
    "iiserTips": "Line parallel to plane \\iff \\vec{b} \\cdot \\vec{n} = 0 (aA + bB + cC = 0). Line perpendicular \\iff a/A = b/B = c/C.",
    "commonTrap": "Writing cos φ instead of sin φ for angle between line and plane.",
    "crossRefs": [
      "Module 9",
      "Formula 19"
    ],
    "isHighYield": true
  },
  {
    "id": "f-21",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Perpendicular Distance, Foot & Reflection",
    "title": "Perpendicular Distance of Point from Plane",
    "latex": "d = \\frac{|A x_0 + B y_0 + C z_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}",
    "description": "Length of the perpendicular dropped from point P(x0, y0, z0) onto the plane Ax + By + Cz + D = 0.",
    "variables": [
      {
        "symbol": "(x_0, y_0, z_0)",
        "meaning": "Point coordinates",
        "unit": "Coordinates"
      },
      {
        "symbol": "A, B, C, D",
        "meaning": "Plane coefficients",
        "unit": "Real numbers"
      },
      {
        "symbol": "d",
        "meaning": "Shortest perpendicular distance",
        "unit": "Length"
      }
    ],
    "validity": [
      "A^2 + B^2 + C^2 > 0."
    ],
    "examApplication": "Distance to origin: d = |D| / \\sqrt{A^2 + B^2 + C^2}. Distance between parallel planes: |D1 - D2| / \\sqrt{A^2 + B^2 + C^2}.",
    "iiserTips": "Before using parallel plane distance, ensure coefficients A, B, C are scaled to match identically.",
    "commonTrap": "Subtracting D1 and D2 without making the coefficients of x, y, z identical first.",
    "crossRefs": [
      "Module 10",
      "Formula 22"
    ],
    "isHighYield": true
  },
  {
    "id": "f-22",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Perpendicular Distance, Foot & Reflection",
    "title": "Foot of Perpendicular & Image of Point in Plane",
    "latex": "\\frac{x - x_0}{A} = \\frac{y - y_0}{B} = \\frac{z - z_0}{C} = -k \\frac{A x_0 + B y_0 + C z_0 + D}{A^2 + B^2 + C^2} \\quad (k=1 \\text{ for foot}, k=2 \\text{ for image})",
    "description": "Simultaneous coordinates of the foot of the perpendicular (k=1) and the mirror reflection image (k=2) of P in the plane.",
    "variables": [
      {
        "symbol": "(x_0, y_0, z_0)",
        "meaning": "Given initial point P",
        "unit": "Coordinates"
      },
      {
        "symbol": "(x, y, z)",
        "meaning": "Coordinates of foot (k=1) or reflection image (k=2)",
        "unit": "Coordinates"
      },
      {
        "symbol": "A, B, C, D",
        "meaning": "Plane coefficients",
        "unit": "Coefficients"
      }
    ],
    "validity": [
      "A^2 + B^2 + C^2 > 0."
    ],
    "examApplication": "Extremely popular in IISER IAT: finding reflection of point or line in a plane.",
    "iiserTips": "The foot is the midpoint between point P and its image P'.",
    "commonTrap": "Using k = 2 for the foot or k = 1 for the image; memorize: factor 1 for foot, factor 2 for image.",
    "crossRefs": [
      "Module 10",
      "Formula 21"
    ],
    "isHighYield": true
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Direction Cosines",
    "severity": "critical",
    "title": "Confusing Direction Ratios with Direction Cosines",
    "description": "Using un-normalized direction ratios in place of direction cosines in formulas requiring unit length.",
    "wrongAssumption": "Assuming a^2 + b^2 + c^2 = 1 for any direction ratios (a, b, c).",
    "correctRule": "Only direction cosines satisfy l^2 + m^2 + n^2 = 1. Always divide DRs by \\sqrt{a^2 + b^2 + c^2} to get DCs.",
    "trapScenario": "IISER IAT questions give DRs (1, 2, 2) and ask for the projection; students multiply directly without dividing by 3."
  },
  {
    "id": "trap-02",
    "category": "Angle Calculations",
    "severity": "critical",
    "title": "Using Cosine for Line-Plane Angle",
    "description": "Applying cos θ to find the angle between a line and a plane instead of sin φ.",
    "wrongAssumption": "\\cos \\theta = (\\vec{b} \\cdot \\vec{n}) / (|\\vec{b}| |\\vec{n}|).",
    "correctRule": "The dot product gives the angle with the NORMAL vector. The angle with the plane is \\sin \\phi = |\\vec{b} \\cdot \\vec{n}| / (|\\vec{b}| |\\vec{n}|).",
    "trapScenario": "Options include both θ and 90° - θ; students selecting cos get the complementary angle error."
  },
  {
    "id": "trap-03",
    "category": "Line Parallelism",
    "severity": "high",
    "title": "Condition for Line Parallel to Plane",
    "description": "Assuming a line parallel to a plane must have direction vector parallel to the normal vector.",
    "wrongAssumption": "Line \\parallel Plane \\implies \\vec{b} \\parallel \\vec{n}.",
    "correctRule": "If a line is parallel to a plane, its direction vector is PERPENDICULAR to the plane's normal: \\vec{b} \\cdot \\vec{n} = 0.",
    "trapScenario": "Setting a/A = b/B = c/C for parallel line-plane problems instead of aA + bB + cC = 0."
  },
  {
    "id": "trap-04",
    "category": "Parallel Planes",
    "severity": "high",
    "title": "Distance Between Parallel Planes Without Equal Coefficients",
    "description": "Computing |D1 - D2| directly when the plane equations have different scalar multiples for A, B, C.",
    "wrongAssumption": "Distance between 2x + 2y + 2z + 4 = 0 and x + y + z + 5 = 0 is |4 - 5|.",
    "correctRule": "First scale both equations so that A, B, C are identical: 2x + 2y + 2z + 10 = 0 \\implies d = |4 - 10| / \\sqrt{4+4+4}.",
    "trapScenario": "IISER IAT distractors include |D1 - D2| computed without normalization."
  },
  {
    "id": "trap-05",
    "category": "Shortest Distance",
    "severity": "critical",
    "title": "Applying Skew Distance Formula to Parallel Lines",
    "description": "Using the skew lines formula for parallel lines where \\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}.",
    "wrongAssumption": "Attempting to evaluate |(\\vec{b}_1 \\times \\vec{b}_2) \\cdot (\\vec{a}_2 - \\vec{a}_1)| / |\\vec{b}_1 \\times \\vec{b}_2| leads to 0/0.",
    "correctRule": "For parallel lines, the distance is d = |\\vec{b} \\times (\\vec{a}_2 - \\vec{a}_1)| / |\\vec{b}|.",
    "trapScenario": "Students fail to check whether DRs are proportional before picking the distance formula."
  },
  {
    "id": "trap-06",
    "category": "Distance to Axes",
    "severity": "medium",
    "title": "Confusing Distance to Axis with Distance to Plane",
    "description": "Mistaking the distance of point P(x, y, z) from the Z-axis as |z|.",
    "wrongAssumption": "Distance from Z-axis is |z|.",
    "correctRule": "Distance from Z-axis is \\sqrt{x^2 + y^2}. Distance from XY-plane is |z|.",
    "trapScenario": "Locus of points equidistant from Z-axis and XY-plane: x^2 + y^2 = z^2 (a cone), not x^2 + y^2 + z^2 = r^2."
  },
  {
    "id": "trap-07",
    "category": "Symmetric Line Form",
    "severity": "medium",
    "title": "Misidentifying Line Direction When Coefficient of x, y, or z is Negative",
    "description": "Reading DRs directly from (1 - x)/2 = y/3 = (2 - z)/4 without standardizing.",
    "wrongAssumption": "DRs are (2, 3, 4).",
    "correctRule": "Rewrite in standard form (x - x1)/a: -(x - 1)/2 \\implies (x - 1)/(-2) = y/3 = (z - 2)/(-4). Correct DRs: (-2, 3, -4).",
    "trapScenario": "Sign errors in cross products due to failing to normalize negative numerator coefficients."
  },
  {
    "id": "trap-08",
    "category": "Section Formula",
    "severity": "medium",
    "title": "Sign of Division Ratio for Coordinate Planes",
    "description": "Assuming coordinate planes always divide line segments internally.",
    "wrongAssumption": "Setting k = z1 / z2 instead of k = -z1 / z2.",
    "correctRule": "Ratio is -z1 : z2. If negative, the plane divides the segment externally.",
    "trapScenario": "Students report internal division 2:3 when endpoints lie on the same side of the plane (external division)."
  },
  {
    "id": "trap-09",
    "category": "Intersection of Lines",
    "severity": "high",
    "title": "Assuming Non-Parallel Lines in 3D Must Intersect",
    "description": "Carrying 2D intuition into 3D: in 2D, non-parallel lines always intersect, but in 3D they can be skew.",
    "wrongAssumption": "Lines with different DRs must intersect at some point.",
    "correctRule": "In 3D, two lines with different DRs intersect IF AND ONLY IF their scalar triple product is zero.",
    "trapScenario": "Solving for intersection parameters λ and μ from two equations and forgetting to check the third equation."
  },
  {
    "id": "trap-10",
    "category": "Plane Passing Through Points",
    "severity": "medium",
    "title": "Unique Plane Through Collinear Points",
    "description": "Applying three-point plane determinant to three points lying on the same line.",
    "wrongAssumption": "Three points always determine a unique plane.",
    "correctRule": "Three COLLINEAR points lie on an infinite pencil of planes P1 + λP2 = 0.",
    "trapScenario": "Determinant becomes identically zero for all x, y, z when the three points are collinear."
  },
  {
    "id": "trap-11",
    "category": "Foot vs Image",
    "severity": "high",
    "title": "Factor Confusion in Foot vs Image Formula",
    "description": "Swapping multiplier -1 and -2 when calculating foot vs reflection image in a plane.",
    "wrongAssumption": "Using -2 for the foot of perpendicular.",
    "correctRule": "Factor is -1 for foot of perpendicular; factor is -2 for reflection mirror image.",
    "trapScenario": "Calculating the image instead of the foot, doubling the distance from the point to the plane."
  },
  {
    "id": "trap-12",
    "category": "Pencil of Planes",
    "severity": "medium",
    "title": "Omitting Parallel Plane Cases in Pencil of Planes",
    "description": "Writing P1 + λP2 = 0 and forgetting that P2 = 0 itself is a member of the pencil.",
    "wrongAssumption": "P1 + λP2 = 0 covers all planes in the family for finite values of λ.",
    "correctRule": "P2 = 0 corresponds to the limit λ -> \\infty. Check if P2 = 0 satisfies the problem condition.",
    "trapScenario": "Missing the solution corresponding to P2 = 0 when solving for an unknown plane."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "3D Distance and Collinearity Benchmark",
    "module": "Coordinates & Distances",
    "given": "A(1, 2, 3), B(4, 0, 5), C(-2, 4, 1)",
    "formula": "d = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}",
    "calculation": "AB = \\sqrt{9 + 4 + 4} = \\sqrt{17}, BC = \\sqrt{36 + 16 + 16} = \\sqrt{68} = 2\\sqrt{17}, AC = \\sqrt{9 + 4 + 4} = \\sqrt{17} -> AB + AC = 2\\sqrt{17} = BC",
    "result": "Collinear (Verified)",
    "unit": "Length Ratio",
    "keyTakeaway": "Sum of distances AB + AC = BC proves points A, B, C are collinear in 3-space."
  },
  {
    "id": "test-02",
    "title": "Direction Angles Identity Verification",
    "module": "DCs & DRs",
    "given": "\\alpha = 45^\\circ, \\beta = 60^\\circ, \\gamma \\in [0, \\pi]",
    "formula": "\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1",
    "calculation": "\\cos^2 45^\\circ + \\cos^2 60^\\circ + \\cos^2\\gamma = 1/2 + 1/4 + \\cos^2\\gamma = 3/4 + \\cos^2\\gamma = 1 -> \\cos^2\\gamma = 1/4 -> \\cos\\gamma = \\pm 1/2",
    "result": "\\gamma = 60^\\circ \\text{ or } 120^\\circ",
    "unit": "Degrees",
    "keyTakeaway": "The third direction angle has exactly two solutions in [0, 180°]."
  },
  {
    "id": "test-03",
    "title": "Perpendicular Lines Angle Condition",
    "module": "Line Angles",
    "given": "L1: (x-1)/2 = (y+1)/k = z/1, L2: (x-2)/1 = (y-3)/2 = (z+1)/(-4)",
    "formula": "a_1 a_2 + b_1 b_2 + c_1 c_2 = 0",
    "calculation": "(2)(1) + (k)(2) + (1)(-4) = 0 -> 2 + 2k - 4 = 0 -> 2k = 2 -> k = 1",
    "result": "k = 1",
    "unit": "Dimensionless",
    "keyTakeaway": "Dot product of direction vectors equals zero directly yields parameter k."
  },
  {
    "id": "test-04",
    "title": "Shortest Distance Between Skew Lines",
    "module": "Skew Lines Distance",
    "given": "L1: r = (i + 2j + 3k) + \\lambda(i - 3j + 2k), L2: r = (4i + 5j + 6k) + \\mu(2i + 3j + k)",
    "formula": "d = |(b1 \\times b2) \\cdot (a2 - a1)| / |b1 \\times b2|",
    "calculation": "b1 \\times b2 = (-9)i + 3j + 9k, |b1 \\times b2| = \\sqrt{81 + 9 + 81} = \\sqrt{171} = 3\\sqrt{19}; (a2 - a1) = 3i + 3j + 3k; Numerator = |(-9)(3) + (3)(3) + (9)(3)| = |-27 + 9 + 27| = 9 -> d = 9 / (3\\sqrt{19}) = 3/\\sqrt{19}",
    "result": "3/\\sqrt{19} \\approx 0.688",
    "unit": "Length",
    "keyTakeaway": "Systematic cross-product and scalar triple product provides exact shortest distance."
  },
  {
    "id": "test-05",
    "title": "Angle Between Line and Plane",
    "module": "Plane Angles",
    "given": "Line: (x-2)/3 = (y-1)/4 = (z-2)/12; Plane: 2x - 2y + z + 5 = 0",
    "formula": "\\sin\\phi = |aA + bB + cC| / (\\sqrt{\\sum a^2} \\sqrt{\\sum A^2})",
    "calculation": "|b| = \\sqrt{9 + 16 + 144} = 13; |n| = \\sqrt{4 + 4 + 1} = 3; Numerator = |(3)(2) + (4)(-2) + (12)(1)| = |6 - 8 + 12| = 10 -> \\sin\\phi = 10 / (13 \\times 3) = 10/39",
    "result": "\\phi = \\sin^{-1}(10/39)",
    "unit": "Radians",
    "keyTakeaway": "Notice sine gives the correct acute angle between line direction and plane face."
  },
  {
    "id": "test-06",
    "title": "Perpendicular Distance from Point to Plane",
    "module": "Distance & Reflection",
    "given": "Point P(2, -1, 3), Plane: 2x - 3y + 6z + 7 = 0",
    "formula": "d = |Ax_0 + By_0 + Cz_0 + D| / \\sqrt{A^2 + B^2 + C^2}",
    "calculation": "Numerator = |(2)(2) - 3(-1) + 6(3) + 7| = |4 + 3 + 18 + 7| = 32; Denominator = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7 -> d = 32/7",
    "result": "32/7 \\approx 4.571",
    "unit": "Length",
    "keyTakeaway": "Direct Cartesian substitution and normalization by normal magnitude."
  },
  {
    "id": "test-07",
    "title": "Foot of Perpendicular on Plane",
    "module": "Distance & Reflection",
    "given": "Point P(1, 2, 3), Plane: x + y + z = 3",
    "formula": "(x - 1)/1 = (y - 2)/1 = (z - 3)/1 = -(1 + 2 + 3 - 3) / (1 + 1 + 1) = -3/3 = -1",
    "calculation": "x = 1 - 1 = 0, y = 2 - 1 = 1, z = 3 - 1 = 2 -> Foot F(0, 1, 2); Check: 0 + 1 + 2 = 3 (Verified on plane)",
    "result": "(0, 1, 2)",
    "unit": "Coordinates",
    "keyTakeaway": "Multiplier k = -1 accurately produces the orthogonal foot lying on the plane."
  },
  {
    "id": "test-08",
    "title": "Distance Between Parallel Planes",
    "module": "Distance & Reflection",
    "given": "Plane 1: 2x + y + 2z - 8 = 0, Plane 2: 4x + 2y + 4z + 5 = 0",
    "formula": "d = |D_1 - D_2| / \\sqrt{A^2 + B^2 + C^2}",
    "calculation": "Multiply Plane 1 by 2: 4x + 2y + 4z - 16 = 0 -> A=4, B=2, C=4; d = |-16 - 5| / \\sqrt{16 + 4 + 16} = 21 / \\sqrt{36} = 21 / 6 = 7/2",
    "result": "3.5",
    "unit": "Length",
    "keyTakeaway": "Always scale coefficients to match before taking the difference of constants."
  },
  {
    "id": "test-09",
    "title": "Tetrahedron Volume from Intercept Plane",
    "module": "Plane Forms",
    "given": "Plane: x/2 + y/3 + z/4 = 1",
    "formula": "V = (1/6) |a b c|",
    "calculation": "Intercepts a = 2, b = 3, c = 4 -> V = (1/6)(2 \\times 3 \\times 4) = 24 / 6 = 4",
    "result": "4",
    "unit": "Cubic Units",
    "keyTakeaway": "Volume of the coordinate tetrahedron is exactly one-sixth of the product of intercepts."
  },
  {
    "id": "test-10",
    "title": "Coplanarity Parameter Determination",
    "module": "Skew Lines Distance",
    "given": "L1: (x-1)/2 = (y-2)/3 = (z-3)/4, L2: (x-2)/1 = (y-3)/2 = (z-4)/k",
    "formula": "\\det([a2 - a1, b1, b2]) = 0",
    "calculation": "|1 1 1; 2 3 4; 1 2 k| = 1(3k - 8) - 1(2k - 4) + 1(4 - 3) = 3k - 8 - 2k + 4 + 1 = k - 3 = 0 -> k = 3",
    "result": "k = 3",
    "unit": "Dimensionless",
    "keyTakeaway": "Determinant equals zero is the fastest algebraic test for coplanarity."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Direction Cosines vs Direction Ratios Master Comparison",
    "subtitle": "Rigorous mathematical distinctions, constraints, and geometric interpretations in 3-space",
    "headers": [
      "Attribute",
      "Direction Cosines (l, m, n)",
      "Direction Ratios (a, b, c)"
    ],
    "rows": [
      [
        "Definition",
        "l = \\cos\\alpha, m = \\cos\\beta, n = \\cos\\gamma",
        "Any numbers proportional to DCs: a = kl, b = km, c = kn"
      ],
      [
        "Uniqueness",
        "Unique up to a global sign flip (\\pm l, \\pm m, \\pm n)",
        "Infinitely many sets (scaled by non-zero scalar k)"
      ],
      [
        "Sum of Squares",
        "Always strictly equal to 1: l^2 + m^2 + n^2 = 1",
        "Arbitrary: a^2 + b^2 + c^2 = k^2 > 0"
      ],
      [
        "Unit Vector Representation",
        "\\hat{u} = l\\hat{i} + m\\hat{j} + n\\hat{k} (already normalized)",
        "\\vec{v} = a\\hat{i} + b\\hat{j} + c\\hat{k} (requires normalization)"
      ],
      [
        "Projection Formula",
        "Projection of PQ on line = |l\\Delta x + m\\Delta y + n\\Delta z|",
        "Requires division by \\sqrt{a^2 + b^2 + c^2}"
      ]
    ],
    "keyTakeaway": "Direction cosines are strictly normalized components of a unit vector; direction ratios are un-normalized direction vectors."
  },
  {
    "id": "t02",
    "title": "T02: Standard Line Forms in 3D Euclidean Space",
    "subtitle": "Vector, Cartesian symmetric, and parametric representations of 3D lines",
    "headers": [
      "Form",
      "Given Data",
      "Vector Equation",
      "Cartesian Equation"
    ],
    "rows": [
      [
        "Point-Direction Form",
        "Passes through A(a) with direction b",
        "\\vec{r} = \\vec{a} + \\lambda \\vec{b}",
        "\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}"
      ],
      [
        "Two-Point Form",
        "Passes through A(a) and B(b)",
        "\\vec{r} = \\vec{a} + \\lambda (\\vec{b} - \\vec{a})",
        "\\frac{x - x_1}{x_2 - x_1} = \\frac{y - y_1}{y_2 - y_1} = \\frac{z - z_1}{z_2 - z_1}"
      ],
      [
        "Line Parallel to X-Axis",
        "DRs = (1, 0, 0) through (x1, y1, z1)",
        "\\vec{r} = \\vec{a} + \\lambda \\hat{i}",
        "y = y_1, \\; z = z_1 \\quad (x \\text{ is free})"
      ],
      [
        "Intersection of Two Planes",
        "Planes P1 = 0 and P2 = 0",
        "Line along \\vec{n}_1 \\times \\vec{n}_2",
        "A_1 x + B_1 y + C_1 z + D_1 = 0 = A_2 x + B_2 y + C_2 z + D_2"
      ]
    ],
    "keyTakeaway": "Any general point on a line can be expressed using a single scalar parameter λ: (x1 + aλ, y1 + bλ, z1 + cλ)."
  },
  {
    "id": "t03",
    "title": "T03: Plane Equation Standard Forms & Transformations",
    "subtitle": "Complete catalog of plane representations and their conversion rules",
    "headers": [
      "Plane Form",
      "Cartesian Equation",
      "Normal Vector",
      "Key Characteristic"
    ],
    "rows": [
      [
        "Normal Form",
        "l x + m y + n z = p",
        "\\hat{n} = (l, m, n)",
        "p \\ge 0 is perpendicular distance from origin"
      ],
      [
        "Point-Normal Form",
        "A(x - x_1) + B(y - y_1) + C(z - z_1) = 0",
        "\\vec{n} = (A, B, C)",
        "Passes through (x1, y1, z1) with specified normal"
      ],
      [
        "Intercept Form",
        "\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1",
        "\\vec{n} = (1/a, 1/b, 1/c)",
        "Intercepts on coordinate axes are a, b, c"
      ],
      [
        "Three Points Form",
        "\\det([r-r_1, r_2-r_1, r_3-r_1]) = 0",
        "(\\vec{r}_2 - \\vec{r}_1) \\times (\\vec{r}_3 - \\vec{r}_1)",
        "Unique plane containing three non-collinear points"
      ],
      [
        "Pencil of Planes",
        "P_1 + \\lambda P_2 = 0",
        "\\vec{n}_1 + \\lambda \\vec{n}_2",
        "Passes through line of intersection of P1 and P2"
      ]
    ],
    "keyTakeaway": "The coefficients of x, y, z in any linear Cartesian equation Ax + By + Cz + D = 0 always represent a normal vector to the plane."
  },
  {
    "id": "t04",
    "title": "T04: Relative Positions of Two Lines in 3D Space",
    "subtitle": "Classification of parallel, coincident, intersecting, and skew lines in 3-space",
    "headers": [
      "Relationship",
      "Direction Vectors b1, b2",
      "Coplanarity Condition",
      "Shortest Distance d"
    ],
    "rows": [
      [
        "Parallel (Distinct)",
        "\\vec{b}_1 = k \\vec{b}_2",
        "Always coplanar",
        "d = \\frac{|\\vec{b} \\times (\\vec{a}_2 - \\vec{a}_1)|}{|\\vec{b}|} > 0"
      ],
      [
        "Coincident (Same Line)",
        "\\vec{b}_1 = k \\vec{b}_2 \\text{ and } \\vec{a}_2 - \\vec{a}_1 \\parallel \\vec{b}_1",
        "Coplanar",
        "d = 0 (infinite common points)"
      ],
      [
        "Intersecting",
        "\\vec{b}_1 \\nparallel \\vec{b}_2",
        "(\\vec{b}_1 \\times \\vec{b}_2) \\cdot (\\vec{a}_2 - \\vec{a}_1) = 0",
        "d = 0 (exactly one common point)"
      ],
      [
        "Skew Lines",
        "\\vec{b}_1 \\nparallel \\vec{b}_2",
        "(\\vec{b}_1 \\times \\vec{b}_2) \\cdot (\\vec{a}_2 - \\vec{a}_1) \\neq 0",
        "d = \\frac{|(\\vec{b}_1 \\times \\vec{b}_2) \\cdot (\\vec{a}_2 - \\vec{a}_1)|}{|\\vec{b}_1 \\times \\vec{b}_2|} > 0"
      ]
    ],
    "keyTakeaway": "Skew lines are non-parallel, non-intersecting lines unique to dimensions >= 3 that do not lie in any common plane."
  },
  {
    "id": "t05",
    "title": "T05: Angle and Orthogonality Conditions in 3D",
    "subtitle": "Complete matrix of angular relations between lines and planes",
    "headers": [
      "Entities",
      "Trig Function",
      "Angle Formula",
      "Perpendicularity",
      "Parallelism"
    ],
    "rows": [
      [
        "Line 1 & Line 2",
        "\\cos\\theta",
        "\\frac{|\\vec{b}_1 \\cdot \\vec{b}_2|}{|\\vec{b}_1||\\vec{b}_2|}",
        "\\vec{b}_1 \\cdot \\vec{b}_2 = 0",
        "\\vec{b}_1 = k \\vec{b}_2"
      ],
      [
        "Plane 1 & Plane 2",
        "\\cos\\theta",
        "\\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}",
        "\\vec{n}_1 \\cdot \\vec{n}_2 = 0",
        "\\vec{n}_1 = k \\vec{n}_2"
      ],
      [
        "Line & Plane",
        "\\sin\\phi",
        "\\frac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}||\\vec{n}|}",
        "\\vec{b} = k \\vec{n}",
        "\\vec{b} \\cdot \\vec{n} = 0"
      ]
    ],
    "keyTakeaway": "Between two lines or two planes, angle uses cos θ; between a line and a plane, angle uses sin φ."
  },
  {
    "id": "t06",
    "title": "T06: Distance, Foot and Reflection Summary Formulas",
    "subtitle": "Standard coordinate geometry projection formulas in 3D",
    "headers": [
      "Target Entity",
      "From Point P(x0, y0, z0)",
      "Formula / Value",
      "Interpretation"
    ],
    "rows": [
      [
        "Perpendicular Distance to Plane",
        "Ax + By + Cz + D = 0",
        "d = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}",
        "Length of perpendicular normal dropped from P"
      ],
      [
        "Distance to Origin",
        "Ax + By + Cz + D = 0",
        "d_0 = \\frac{|D|}{\\sqrt{A^2 + B^2 + C^2}}",
        "Perpendicular distance from (0, 0, 0)"
      ],
      [
        "Parallel Plane Separation",
        "Ax + By + Cz + D1 = 0, + D2 = 0",
        "d = \\frac{|D_1 - D_2|}{\\sqrt{A^2 + B^2 + C^2}}",
        "Shortest distance between two parallel planes"
      ],
      [
        "Foot of Perpendicular",
        "Ax + By + Cz + D = 0",
        "\\frac{x-x_0}{A} = \\frac{y-y_0}{B} = \\frac{z-z_0}{C} = -\\frac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}",
        "Projection point of P lying on the plane"
      ],
      [
        "Mirror Image in Plane",
        "Ax + By + Cz + D = 0",
        "\\frac{x-x_0}{A} = \\frac{y-y_0}{B} = \\frac{z-z_0}{C} = -2\\frac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}",
        "Symmetric reflection point across the plane"
      ]
    ],
    "keyTakeaway": "The factor -1 produces the foot of the perpendicular, while the factor -2 reflects the point entirely across the plane."
  }
];

export const SEARCH_CHIPS: string[] = [
  "3D distance formula d = sqrt(dx^2 + dy^2 + dz^2)",
  "3D section formula internal (m b + n a) / (m + n)",
  "centroid of tetrahedron (x1+x2+x3+x4)/4",
  "direction cosines l m n identity l^2 + m^2 + n^2 = 1",
  "direction ratios a b c proportional to direction cosines",
  "normalizing DR to DC l = a / sqrt(a^2 + b^2 + c^2)",
  "vector equation of line r = a + lambda b",
  "cartesian symmetric form (x-x1)/a = (y-y1)/b = (z-z1)/c",
  "line passing through two points (x-x1)/(x2-x1)",
  "angle between two 3D lines cos theta = (b1 . b2)/(|b1||b2|)",
  "perpendicular lines 3D condition a1 a2 + b1 b2 + c1 c2 = 0",
  "parallel lines 3D condition a1/a2 = b1/b2 = c1/c2",
  "skew lines non-parallel non-intersecting in 3D",
  "shortest distance skew lines |(b1 x b2) . (a2 - a1)| / |b1 x b2|",
  "coplanarity of two lines determinant condition = 0",
  "shortest distance between parallel lines |b x (a2 - a1)| / |b|",
  "vector equation of plane r . n_hat = d normal form",
  "general cartesian plane equation Ax + By + Cz + D = 0",
  "intercept form of plane x/a + y/b + z/c = 1",
  "plane passing through three non-collinear points",
  "angle between two planes cos theta = (n1 . n2)/(|n1||n2|)",
  "perpendicular planes A1 A2 + B1 B2 + C1 C2 = 0",
  "parallel planes A1/A2 = B1/B2 = C1/C2",
  "angle between line and plane sin phi = (b . n)/(|b||n|)",
  "line parallel to plane condition b . n = 0",
  "distance of point from plane |Ax0 + By0 + Cz0 + D| / sqrt(A^2+B^2+C^2)",
  "distance between parallel planes |D1 - D2| / sqrt(A^2+B^2+C^2)",
  "foot of perpendicular from point to plane formula",
  "image of point in plane reflection formula",
  "pencil of planes P1 + lambda P2 = 0 line of intersection"
];
