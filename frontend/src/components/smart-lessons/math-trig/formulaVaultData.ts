// =======================================================================
// IISER SmartPrep — Trigonometric & Inverse Trigonometric Vault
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
    "title": "Measurement of Angles and Conversions",
    "shortTitle": "Angle Measures & Conversions",
    "cardCount": 4,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Unit Circle and Trigonometric Functions",
    "shortTitle": "Unit Circle & The 6 Functions",
    "cardCount": 3,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Standard Values, Signs and Periodicity",
    "shortTitle": "Standard Values & ASTC Signs",
    "cardCount": 3,
    "icon": "Zap",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Fundamental Trigonometric Identities",
    "shortTitle": "Pythagorean & Reciprocal Identities",
    "cardCount": 4,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Allied and Compound Angles",
    "shortTitle": "Allied & Compound Angles",
    "cardCount": 4,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Double, Triple and Half-Angle Identities",
    "shortTitle": "Double, Triple & Half Angles",
    "cardCount": 4,
    "icon": "BookOpen",
    "accent": "amber"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Product-to-Sum and Sum-to-Product Identities",
    "shortTitle": "Product-Sum (C-D) Identities",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Graphs of Trigonometric Functions",
    "shortTitle": "Graphs of the 6 Functions",
    "cardCount": 3,
    "icon": "Sigma",
    "accent": "purple"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Trigonometric Graph Transformations",
    "shortTitle": "Graph Transformations & Modulations",
    "cardCount": 3,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Trigonometric Equations and General Solutions",
    "shortTitle": "Equations & General Solutions",
    "cardCount": 4,
    "icon": "Sparkles",
    "accent": "amber"
  },
  {
    "id": "m11",
    "number": 11,
    "title": "Applications of Trigonometric Equations",
    "shortTitle": "Equation Solving Toolkit & Aux Form",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m12",
    "number": 12,
    "title": "Inverse Trigonometric Functions",
    "shortTitle": "Inverse Trig & Principal Branches",
    "cardCount": 2,
    "icon": "BookOpen",
    "accent": "purple"
  },
  {
    "id": "m13",
    "number": 13,
    "title": "Properties and Identities of Inverse Functions",
    "shortTitle": "Inverse Trig Identities & Compositions",
    "cardCount": 4,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m14",
    "number": 14,
    "title": "Graphs of Inverse Trigonometric Functions",
    "shortTitle": "Graphs of Inverse Functions",
    "cardCount": 3,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m15",
    "number": 15,
    "title": "Advanced Simplification and Problem-Solving Techniques",
    "shortTitle": "Advanced Extrema & Triangle Identities",
    "cardCount": 3,
    "icon": "Zap",
    "accent": "emerald"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Measurement of Angles and Conversions",
    "title": "Degree-Radian Conversion Principle",
    "latex": "\\pi \\text{ rad} = 180^\\circ \\implies 1\\text{ rad} = \\frac{180^\\circ}{\\pi}, \\quad 1^\\circ = \\frac{\\pi}{180} \\text{ rad}",
    "description": "To convert degrees to radians, multiply by π/180. To convert radians to degrees, multiply by 180/π.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "An angle situated in a Cartesian coordinate system whose vertex coincides with the origin (0, 0) and whose initial side lies along the positive x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{rad}",
        "meaning": "The ratio of subtended arc length s to radius r in a circle: \\theta = s/r. Because it is a ratio of two lengths, radian measure is a dimensionless real number.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\theta \\equiv \\theta_0 \\pmod{2\\pi}",
        "meaning": "Two angles in standard position that share the exact same terminal side. Their angular measures differ by an integer multiple of full rotations (2π radians or 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Exact conversions require rational fractions of π rather than rounded decimals."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Clock Face Hands Angle Shortcut: At H hours and M minutes, the angle between the hour and minute hands is given by |30H − 5.5M| degrees.",
    "commonTrap": "Assuming coterminal angles have identical geometric rotation history. Correction: Distinguish between the state of the ray (coterminal) and the winding number (total cumulative rotation).",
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
    "category": "Measurement of Angles and Conversions",
    "title": "Arc Length & Sector Area of a Circle",
    "latex": "s = r\\theta, \\quad A_{\\text{sector}} = \\frac{1}{2}r^2\\theta = \\frac{1}{2}rs",
    "description": "Arc length s is linear in θ; sector area A is proportional to θ and quadratic in radius r.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "An angle situated in a Cartesian coordinate system whose vertex coincides with the origin (0, 0) and whose initial side lies along the positive x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{rad}",
        "meaning": "The ratio of subtended arc length s to radius r in a circle: \\theta = s/r. Because it is a ratio of two lengths, radian measure is a dimensionless real number.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\theta \\equiv \\theta_0 \\pmod{2\\pi}",
        "meaning": "Two angles in standard position that share the exact same terminal side. Their angular measures differ by an integer multiple of full rotations (2π radians or 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\theta \\text{ MUST be expressed in radians, with } \\theta > 0."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Mental Degree-to-Radian Reduction: Factor out common divisors from 180: multiples of 30° have denominator 6 (30°=π/6, 150°=5π/6); multiples of 45° have denominator 4 (45°=π/4, 135°=3π/4); multiples of 60° have denominator 3 (60°=π/3, 120°=2π/3).",
    "commonTrap": "Using θ in degrees inside s = rθ or A = ½r²θ. Correction: Always convert θ to radians: θ_rad = θ_deg × π/180 before evaluating geometric lengths or areas.",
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
    "category": "Measurement of Angles and Conversions",
    "title": "Sexagesimal Subdivisions",
    "latex": "1^\\circ = 60' \\text{ (arcminutes)}, \\quad 1' = 60'' \\text{ (arcseconds)} \\implies 1^\\circ = 3600''",
    "description": "Used for high-precision angular astronomical measurements and nautical coordinate systems.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "An angle situated in a Cartesian coordinate system whose vertex coincides with the origin (0, 0) and whose initial side lies along the positive x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{rad}",
        "meaning": "The ratio of subtended arc length s to radius r in a circle: \\theta = s/r. Because it is a ratio of two lengths, radian measure is a dimensionless real number.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\theta \\equiv \\theta_0 \\pmod{2\\pi}",
        "meaning": "Two angles in standard position that share the exact same terminal side. Their angular measures differ by an integer multiple of full rotations (2π radians or 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Clock Face Hands Angle Shortcut: At H hours and M minutes, the angle between the hour and minute hands is given by |30H − 5.5M| degrees.",
    "commonTrap": "Assuming coterminal angles have identical geometric rotation history. Correction: Distinguish between the state of the ray (coterminal) and the winding number (total cumulative rotation).",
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
    "category": "Measurement of Angles and Conversions",
    "title": "Area of a Circular Segment",
    "latex": "A_{\\text{segment}} = A_{\\text{sector}} - A_{\\Delta} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)",
    "description": "An angle is formed by rotating a ray about its endpoint (vertex) from an initial side to a terminal side. By universal convention, counterclockwise rotation generates positive angles, while clockwise rotation generates negative angles. Angular magnitude is measured in the Sexagesimal system (degrees, arcminutes, arcseconds) or the Circular system (radians). One radian is the central angle subtended in a circle by an arc whose length equals the radius, establishing the fundamental equivalence π radians = 180°.",
    "variables": [
      {
        "symbol": "\\theta",
        "meaning": "An angle situated in a Cartesian coordinate system whose vertex coincides with the origin (0, 0) and whose initial side lies along the positive x-axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{rad}",
        "meaning": "The ratio of subtended arc length s to radius r in a circle: \\theta = s/r. Because it is a ratio of two lengths, radian measure is a dimensionless real number.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\theta \\equiv \\theta_0 \\pmod{2\\pi}",
        "meaning": "Two angles in standard position that share the exact same terminal side. Their angular measures differ by an integer multiple of full rotations (2π radians or 360°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\theta \\text{ in radians; triangle area is } \\frac{1}{2}r^2\\sin\\theta."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Mental Degree-to-Radian Reduction: Factor out common divisors from 180: multiples of 30° have denominator 6 (30°=π/6, 150°=5π/6); multiples of 45° have denominator 4 (45°=π/4, 135°=3π/4); multiples of 60° have denominator 3 (60°=π/3, 120°=2π/3).",
    "commonTrap": "Using θ in degrees inside s = rθ or A = ½r²θ. Correction: Always convert θ to radians: θ_rad = θ_deg × π/180 before evaluating geometric lengths or areas.",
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
    "moduleId": 2,
    "category": "Unit Circle and Trigonometric Functions",
    "title": "Coordinates of Point on Unit Circle",
    "latex": "P(x, y) = (\\cos\\theta, \\sin\\theta), \\quad x^2 + y^2 = \\cos^2\\theta + \\sin^2\\theta = 1",
    "description": "Direct algebraic manifestation of the Pythagorean theorem on the circle of radius 1.",
    "variables": [
      {
        "symbol": "P(\\cos\\theta, \\sin\\theta)",
        "meaning": "If the terminal side of an angle θ in standard position intersects the circle x² + y² = 1 at P(x, y), then cos θ = x and sin θ = y for all θ ∈ ℝ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\tan\\theta = \\frac{y}{x}, \\quad \\cot\\theta = \\frac{x}{y}",
        "meaning": "tan θ represents the slope of the terminal radius vector, defined for all x ≠ 0 (θ ≠ π/2 + kπ). cot θ is the reciprocal ratio, defined for all y ≠ 0 (θ ≠ kπ).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\sec\\theta = \\frac{1}{x}, \\quad \\csc\\theta = \\frac{1}{y}",
        "meaning": "sec θ = 1/cos θ for cos θ ≠ 0; csc θ = 1/sin θ for sin θ ≠ 0. Geometrically, they represent the intercepts of the tangent line drawn to the unit circle at point P.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unit Circle Tangent & Secant Ray Geometry: Draw the tangent line to the circle at P(cos θ, sin θ). Its x-intercept is (sec θ, 0) and its y-intercept is (0, csc θ). This visually proves that sec θ and cos θ share the same sign.",
    "commonTrap": "Accepting solutions to sec x = 0.5 or csc x = -0.8. Correction: Instantly reject any equation of the form sec x = k or csc x = k where |k| < 1.",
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
    "category": "Unit Circle and Trigonometric Functions",
    "title": "Domain and Range of Fundamental Functions",
    "latex": "\\begin{aligned} &\\sin\\theta, \\cos\\theta: \\text{Domain } \\mathbb{R}, \\; \\text{Range } [-1, 1] \\\\ &\\tan\\theta: \\text{Domain } \\mathbb{R}\\setminus\\left\\{(2k+1)\\frac{\\pi}{2}\\right\\}, \\; \\text{Range } \\mathbb{R} \\\\ &\\sec\\theta, \\csc\\theta: \\text{Range } (-\\infty, -1] \\cup [1, \\infty) \\end{aligned}",
    "description": "The modern definition of trigonometric functions transcends right-triangle geometry by defining them for all real numbers via the unit circle x² + y² = 1. For any real angle θ, a terminal ray from the origin intersects the unit circle at a unique point P(x, y). Cosine is defined as the horizontal coordinate x, and sine is defined as the vertical coordinate y. The remaining four functions (tangent, cotangent, secant, cosecant) are defined as coordinate ratios and reciprocals wherever their denominators do not vanish.",
    "variables": [
      {
        "symbol": "P(\\cos\\theta, \\sin\\theta)",
        "meaning": "If the terminal side of an angle θ in standard position intersects the circle x² + y² = 1 at P(x, y), then cos θ = x and sin θ = y for all θ ∈ ℝ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\tan\\theta = \\frac{y}{x}, \\quad \\cot\\theta = \\frac{x}{y}",
        "meaning": "tan θ represents the slope of the terminal radius vector, defined for all x ≠ 0 (θ ≠ π/2 + kπ). cot θ is the reciprocal ratio, defined for all y ≠ 0 (θ ≠ kπ).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\sec\\theta = \\frac{1}{x}, \\quad \\csc\\theta = \\frac{1}{y}",
        "meaning": "sec θ = 1/cos θ for cos θ ≠ 0; csc θ = 1/sin θ for sin θ ≠ 0. Geometrically, they represent the intercepts of the tangent line drawn to the unit circle at point P.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unit Circle Tangent & Secant Ray Geometry: Draw the tangent line to the circle at P(cos θ, sin θ). Its x-intercept is (sec θ, 0) and its y-intercept is (0, csc θ). This visually proves that sec θ and cos θ share the same sign.",
    "commonTrap": "Evaluating tan(90°) or tan(270°) as a massive finite number. Correction: State tan(π/2) is undefined. Never write tan(90°) = ∞ as a real number.",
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
    "category": "Unit Circle and Trigonometric Functions",
    "title": "Reference Angle Reduction",
    "latex": "\\theta_{\\text{ref}} = \\begin{cases} \\theta & \\text{Quad I} \\\\ \\pi - \\theta & \\text{Quad II} \\\\ \\theta - \\pi & \\text{Quad III} \\\\ 2\\pi - \\theta & \\text{Quad IV} \\end{cases}",
    "description": "The modern definition of trigonometric functions transcends right-triangle geometry by defining them for all real numbers via the unit circle x² + y² = 1. For any real angle θ, a terminal ray from the origin intersects the unit circle at a unique point P(x, y). Cosine is defined as the horizontal coordinate x, and sine is defined as the vertical coordinate y. The remaining four functions (tangent, cotangent, secant, cosecant) are defined as coordinate ratios and reciprocals wherever their denominators do not vanish.",
    "variables": [
      {
        "symbol": "P(\\cos\\theta, \\sin\\theta)",
        "meaning": "If the terminal side of an angle θ in standard position intersects the circle x² + y² = 1 at P(x, y), then cos θ = x and sin θ = y for all θ ∈ ℝ.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\tan\\theta = \\frac{y}{x}, \\quad \\cot\\theta = \\frac{x}{y}",
        "meaning": "tan θ represents the slope of the terminal radius vector, defined for all x ≠ 0 (θ ≠ π/2 + kπ). cot θ is the reciprocal ratio, defined for all y ≠ 0 (θ ≠ kπ).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\sec\\theta = \\frac{1}{x}, \\quad \\csc\\theta = \\frac{1}{y}",
        "meaning": "sec θ = 1/cos θ for cos θ ≠ 0; csc θ = 1/sin θ for sin θ ≠ 0. Geometrically, they represent the intercepts of the tangent line drawn to the unit circle at point P.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\theta_{\\text{ref}} \\in [0, \\pi/2] \\text{ is always acute and non-negative.}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unit Circle Tangent & Secant Ray Geometry: Draw the tangent line to the circle at P(cos θ, sin θ). Its x-intercept is (sec θ, 0) and its y-intercept is (0, csc θ). This visually proves that sec θ and cos θ share the same sign.",
    "commonTrap": "Accepting solutions to sec x = 0.5 or csc x = -0.8. Correction: Instantly reject any equation of the form sec x = k or csc x = k where |k| < 1.",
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
    "category": "Standard Values, Signs and Periodicity",
    "title": "Square-Root Construction Pattern (0° to 90°)",
    "latex": "\\sin\\theta = \\frac{\\sqrt{0}}{2}, \\; \\frac{\\sqrt{1}}{2}, \\; \\frac{\\sqrt{2}}{2}, \\; \\frac{\\sqrt{3}}{2}, \\; \\frac{\\sqrt{4}}{2} \\implies 0, \\; \\frac{1}{2}, \\; \\frac{1}{\\sqrt{2}}, \\; \\frac{\\sqrt{3}}{2}, \\; 1",
    "description": "Reversing this sequence directly yields the cosine values from 0° to 90°.",
    "variables": [
      {
        "symbol": "\\text{A - S - T - C}",
        "meaning": "Quad I: All positive. Quad II: Sine (and csc) positive. Quad III: Tangent (and cot) positive. Quad IV: Cosine (and sec) positive.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T",
        "meaning": "The smallest positive real number T such that f(x + T) = f(x) for all x in the domain of f. For sin, cos, sec, csc, T = 2π; for tan and cot, T = π.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(-x) = \\pm f(x)",
        "meaning": "Even functions satisfy f(-x) = f(x) (graph is symmetric across y-axis): cos(-x) = cos x, sec(-x) = sec x. Odd functions satisfy f(-x) = -f(x) (origin symmetric): sin, tan, csc, cot.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Sign Determination via Quadrant Parity: To find the sign of any standard angle: compute its quadrant (Q = 1 + ⌊θ/90°⌋ mod 4). Apply ASTC. For cos(-120°): cos(-120°) = cos(120°) [even parity]. 120° is in QII where cos is negative. Reference angle = 60°. Hence cos(-120°) = -cos(60°) = -1/2.",
    "commonTrap": "Assuming tan x has period 2π like sin x and cos x. Correction: The fundamental period of tan x and cot x is π, not 2π.",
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
    "category": "Standard Values, Signs and Periodicity",
    "title": "Periodicity Relations",
    "latex": "\\sin(x + 2k\\pi) = \\sin x, \\quad \\cos(x + 2k\\pi) = \\cos x, \\quad \\tan(x + k\\pi) = \\tan x, \\quad k \\in \\mathbb{Z}",
    "description": "Exact evaluation of trigonometric functions at standard angles (0, π/6, π/4, π/3, π/2 and their quadrant reflections) is an indispensable skill for the IISER IAT. The sign of each function across the four Cartesian quadrants is governed by the ASTC rule (\"All Silver Tea Cups\"). Furthermore, all six functions are periodic: sine, cosine, secant, and cosecant repeat every 2π radians, whereas tangent and cotangent repeat every π radians. Cosine and secant exhibit even symmetry, while the remaining four functions exhibit odd symmetry.",
    "variables": [
      {
        "symbol": "\\text{A - S - T - C}",
        "meaning": "Quad I: All positive. Quad II: Sine (and csc) positive. Quad III: Tangent (and cot) positive. Quad IV: Cosine (and sec) positive.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T",
        "meaning": "The smallest positive real number T such that f(x + T) = f(x) for all x in the domain of f. For sin, cos, sec, csc, T = 2π; for tan and cot, T = π.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(-x) = \\pm f(x)",
        "meaning": "Even functions satisfy f(-x) = f(x) (graph is symmetric across y-axis): cos(-x) = cos x, sec(-x) = sec x. Odd functions satisfy f(-x) = -f(x) (origin symmetric): sin, tan, csc, cot.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Sign Determination via Quadrant Parity: To find the sign of any standard angle: compute its quadrant (Q = 1 + ⌊θ/90°⌋ mod 4). Apply ASTC. For cos(-120°): cos(-120°) = cos(120°) [even parity]. 120° is in QII where cos is negative. Reference angle = 60°. Hence cos(-120°) = -cos(60°) = -1/2.",
    "commonTrap": "Treating cos(-x) as -cos x. Correction: cos(-x) = +cos x and sec(-x) = +sec x. Cosine absorbs the negative sign.",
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
    "moduleId": 3,
    "category": "Standard Values, Signs and Periodicity",
    "title": "Parity / Negative Angle Identities",
    "latex": "\\cos(-x) = \\cos x, \\quad \\sec(-x) = \\sec x; \\quad \\sin(-x) = -\\sin x, \\quad \\tan(-x) = -\\tan x",
    "description": "Exact evaluation of trigonometric functions at standard angles (0, π/6, π/4, π/3, π/2 and their quadrant reflections) is an indispensable skill for the IISER IAT. The sign of each function across the four Cartesian quadrants is governed by the ASTC rule (\"All Silver Tea Cups\"). Furthermore, all six functions are periodic: sine, cosine, secant, and cosecant repeat every 2π radians, whereas tangent and cotangent repeat every π radians. Cosine and secant exhibit even symmetry, while the remaining four functions exhibit odd symmetry.",
    "variables": [
      {
        "symbol": "\\text{A - S - T - C}",
        "meaning": "Quad I: All positive. Quad II: Sine (and csc) positive. Quad III: Tangent (and cot) positive. Quad IV: Cosine (and sec) positive.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T",
        "meaning": "The smallest positive real number T such that f(x + T) = f(x) for all x in the domain of f. For sin, cos, sec, csc, T = 2π; for tan and cot, T = π.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(-x) = \\pm f(x)",
        "meaning": "Even functions satisfy f(-x) = f(x) (graph is symmetric across y-axis): cos(-x) = cos x, sec(-x) = sec x. Odd functions satisfy f(-x) = -f(x) (origin symmetric): sin, tan, csc, cot.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Sign Determination via Quadrant Parity: To find the sign of any standard angle: compute its quadrant (Q = 1 + ⌊θ/90°⌋ mod 4). Apply ASTC. For cos(-120°): cos(-120°) = cos(120°) [even parity]. 120° is in QII where cos is negative. Reference angle = 60°. Hence cos(-120°) = -cos(60°) = -1/2.",
    "commonTrap": "Assuming tan x has period 2π like sin x and cos x. Correction: The fundamental period of tan x and cot x is π, not 2π.",
    "crossRefs": [
      "Module 3",
      "Formula 9",
      "Formula 11"
    ],
    "isHighYield": false
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Fundamental Trigonometric Identities",
    "title": "Primary Pythagorean Identity",
    "latex": "\\sin^2 x + \\cos^2 x = 1 \\implies \\sin^2 x = 1 - \\cos^2 x, \\quad \\cos^2 x = 1 - \\sin^2 x",
    "description": "Coordinates of points on the unit circle satisfy x² + y² = 1.",
    "variables": [
      {
        "symbol": "Trigonometric",
        "meaning": "An equation involving trigonometric functions of an unknown variable that is satisfied for all values of the variable for which both sides of the equation are defined.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Reciprocal",
        "meaning": "Definitions expressing functions in terms of sine and cosine: tan x = sin x/cos x, cot x = cos x/sin x, sec x = 1/cos x, csc x = 1/sin x.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid for all x ∈ ℝ."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Evaluation via (sec x + tan x) Reciprocal: If sec x + tan x = p, then sec x = (p + 1/p)/2 and tan x = (p - 1/p)/2. Then sin x = tan x / sec x = (p² - 1)/(p² + 1).",
    "commonTrap": "Dividing by cos x without checking if cos x = 0. Correction: State cos x ≠ 0 before transforming to 1 + tan²x = sec²x.",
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
    "category": "Fundamental Trigonometric Identities",
    "title": "Tangent-Secant Pythagorean Identity",
    "latex": "1 + \\tan^2 x = \\sec^2 x \\iff \\sec^2 x - \\tan^2 x = 1 \\iff (\\sec x - \\tan x)(\\sec x + \\tan x) = 1",
    "description": "Derived by dividing the primary identity by cos²x.",
    "variables": [
      {
        "symbol": "Trigonometric",
        "meaning": "An equation involving trigonometric functions of an unknown variable that is satisfied for all values of the variable for which both sides of the equation are defined.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Reciprocal",
        "meaning": "Definitions expressing functions in terms of sine and cosine: tan x = sin x/cos x, cot x = cos x/sin x, sec x = 1/cos x, csc x = 1/sin x.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "x \\neq (2k+1)\\frac{\\pi}{2}, \\quad k \\in \\mathbb{Z}."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Evaluation via (sec x + tan x) Reciprocal: If sec x + tan x = p, then sec x = (p + 1/p)/2 and tan x = (p - 1/p)/2. Then sin x = tan x / sec x = (p² - 1)/(p² + 1).",
    "commonTrap": "Confusing sin²x with sin(x²). Correction: Always write (sin x)² if notation is ambiguous; sin²x ≠ sin(x²).",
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
    "moduleId": 4,
    "category": "Fundamental Trigonometric Identities",
    "title": "Cotangent-Cosecant Pythagorean Identity",
    "latex": "1 + \\cot^2 x = \\csc^2 x \\iff \\csc^2 x - \\cot^2 x = 1 \\iff (\\csc x - \\cot x)(\\csc x + \\cot x) = 1",
    "description": "Derived by dividing the primary identity by sin²x.",
    "variables": [
      {
        "symbol": "Trigonometric",
        "meaning": "An equation involving trigonometric functions of an unknown variable that is satisfied for all values of the variable for which both sides of the equation are defined.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Reciprocal",
        "meaning": "Definitions expressing functions in terms of sine and cosine: tan x = sin x/cos x, cot x = cos x/sin x, sec x = 1/cos x, csc x = 1/sin x.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "x \\neq k\\pi, \\quad k \\in \\mathbb{Z}."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Evaluation via (sec x + tan x) Reciprocal: If sec x + tan x = p, then sec x = (p + 1/p)/2 and tan x = (p - 1/p)/2. Then sin x = tan x / sec x = (p² - 1)/(p² + 1).",
    "commonTrap": "Dividing by cos x without checking if cos x = 0. Correction: State cos x ≠ 0 before transforming to 1 + tan²x = sec²x.",
    "crossRefs": [
      "Module 4",
      "Formula 12",
      "Formula 14"
    ],
    "isHighYield": true
  },
  {
    "id": "f-14",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Fundamental Trigonometric Identities",
    "title": "Fourth and Sixth Power Decompositions",
    "latex": "\\begin{aligned} &\\sin^4 x + \\cos^4 x = (\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x\\cos^2 x = 1 - 2\\sin^2 x\\cos^2 x \\\\ &\\sin^6 x + \\cos^6 x = (\\sin^2 x + \\cos^2 x)^3 - 3\\sin^2 x\\cos^2 x = 1 - 3\\sin^2 x\\cos^2 x \\end{aligned}",
    "description": "Crucial simplification identities frequently tested in competitive examinations.",
    "variables": [
      {
        "symbol": "Trigonometric",
        "meaning": "An equation involving trigonometric functions of an unknown variable that is satisfied for all values of the variable for which both sides of the equation are defined.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Reciprocal",
        "meaning": "Definitions expressing functions in terms of sine and cosine: tan x = sin x/cos x, cot x = cos x/sin x, sec x = 1/cos x, csc x = 1/sin x.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Evaluation via (sec x + tan x) Reciprocal: If sec x + tan x = p, then sec x = (p + 1/p)/2 and tan x = (p - 1/p)/2. Then sin x = tan x / sec x = (p² - 1)/(p² + 1).",
    "commonTrap": "Confusing sin²x with sin(x²). Correction: Always write (sin x)² if notation is ambiguous; sin²x ≠ sin(x²).",
    "crossRefs": [
      "Module 4",
      "Formula 13",
      "Formula 15"
    ],
    "isHighYield": false
  },
  {
    "id": "f-15",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Allied and Compound Angles",
    "title": "Sine Addition and Subtraction",
    "latex": "\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B",
    "description": "Sine preserves sign (+ matches +, − matches −); alternates sin and cos terms.",
    "variables": [
      {
        "symbol": "Compound",
        "meaning": "The algebraic sum or difference of two or more angles, such as A + B, A − B, or A + B + C.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\cdot \\frac{\\pi}{2} \\pm x, \\quad n \\in \\mathbb{Z}",
        "meaning": "Angles whose sum or difference with x is an integral multiple of π/2 (90°). These include complementary (π/2 − x) and supplementary (π − x) angles.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Co-Functions",
        "meaning": "Pairs of trigonometric functions whose values are equal for complementary angles: (sin, cos), (tan, cot), (sec, csc). Note: co-sine = complementary sine.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Cotangent Compound Angle Form: cot(A + B) = (cot A cot B − 1) / (cot B + cot A). Notice cot B is written first in the denominator for subtraction consistency.",
    "commonTrap": "Writing cos(A + B) = cos A cos B + sin A sin B. Correction: Remember: Cosine is contrarian (+ becomes −, − becomes +).",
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
    "category": "Allied and Compound Angles",
    "title": "Cosine Addition and Subtraction",
    "latex": "\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B",
    "description": "Cosine flips sign (+ becomes −, − becomes +); groups like terms together.",
    "variables": [
      {
        "symbol": "Compound",
        "meaning": "The algebraic sum or difference of two or more angles, such as A + B, A − B, or A + B + C.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\cdot \\frac{\\pi}{2} \\pm x, \\quad n \\in \\mathbb{Z}",
        "meaning": "Angles whose sum or difference with x is an integral multiple of π/2 (90°). These include complementary (π/2 − x) and supplementary (π − x) angles.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Co-Functions",
        "meaning": "Pairs of trigonometric functions whose values are equal for complementary angles: (sin, cos), (tan, cot), (sec, csc). Note: co-sine = complementary sine.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "The (1 + tan A)(1 + tan B) = 2 Theorem: Whenever A + B = 45° (π/4) or 225° (5π/4): tan(A + B) = 1 ⇒ (tan A + tan B)/(1 - tan A tan B) = 1 ⇒ tan A + tan B + tan A tan B = 1 ⇒ (1 + tan A)(1 + tan B) = 2.",
    "commonTrap": "Assuming sin(A + B) = sin A + sin B. Correction: Always expand via compound angle formulas: sin(A + B) = sin A cos B + cos A sin B.",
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
    "category": "Allied and Compound Angles",
    "title": "Tangent Addition and Subtraction",
    "latex": "\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}",
    "description": "Compound angle formulas describe trigonometric functions of sums and differences of angles: A ± B. From the fundamental geometric derivation of cos(A − B) on the unit circle, all remaining addition and subtraction identities follow. Allied angles are angles related to x in the form n·(π/2) ± x. A universal master rule resolves allied angles: if n is odd, the function changes to its co-function (sin ↔ cos, tan ↔ cot, sec ↔ csc); if n is even, the function is preserved. The overall sign (+ or −) is strictly determined by the quadrant of the original angle.",
    "variables": [
      {
        "symbol": "Compound",
        "meaning": "The algebraic sum or difference of two or more angles, such as A + B, A − B, or A + B + C.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\cdot \\frac{\\pi}{2} \\pm x, \\quad n \\in \\mathbb{Z}",
        "meaning": "Angles whose sum or difference with x is an integral multiple of π/2 (90°). These include complementary (π/2 − x) and supplementary (π − x) angles.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Co-Functions",
        "meaning": "Pairs of trigonometric functions whose values are equal for complementary angles: (sin, cos), (tan, cot), (sec, csc). Note: co-sine = complementary sine.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A, B, A \\pm B \\neq (2k+1)\\frac{\\pi}{2}, \\quad 1 \\mp \\tan A\\tan B \\neq 0."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Cotangent Compound Angle Form: cot(A + B) = (cot A cot B − 1) / (cot B + cot A). Notice cot B is written first in the denominator for subtraction consistency.",
    "commonTrap": "Writing cos(A + B) = cos A cos B + sin A sin B. Correction: Remember: Cosine is contrarian (+ becomes −, − becomes +).",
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
    "category": "Allied and Compound Angles",
    "title": "Exact Values for 15° (π/12) and 75° (5π/12)",
    "latex": "\\begin{aligned} &\\sin 15^\\circ = \\cos 75^\\circ = \\frac{\\sqrt{6}-\\sqrt{2}}{4}, \\quad \\cos 15^\\circ = \\sin 75^\\circ = \\frac{\\sqrt{6}+\\sqrt{2}}{4} \\\\ &\\tan 15^\\circ = \\cot 75^\\circ = 2 - \\sqrt{3}, \\quad \\tan 75^\\circ = \\cot 15^\\circ = 2 + \\sqrt{3} \\end{aligned}",
    "description": "Derived using 45° − 30° and 45° + 30°.",
    "variables": [
      {
        "symbol": "Compound",
        "meaning": "The algebraic sum or difference of two or more angles, such as A + B, A − B, or A + B + C.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\cdot \\frac{\\pi}{2} \\pm x, \\quad n \\in \\mathbb{Z}",
        "meaning": "Angles whose sum or difference with x is an integral multiple of π/2 (90°). These include complementary (π/2 − x) and supplementary (π − x) angles.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Co-Functions",
        "meaning": "Pairs of trigonometric functions whose values are equal for complementary angles: (sin, cos), (tan, cot), (sec, csc). Note: co-sine = complementary sine.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "The (1 + tan A)(1 + tan B) = 2 Theorem: Whenever A + B = 45° (π/4) or 225° (5π/4): tan(A + B) = 1 ⇒ (tan A + tan B)/(1 - tan A tan B) = 1 ⇒ tan A + tan B + tan A tan B = 1 ⇒ (1 + tan A)(1 + tan B) = 2.",
    "commonTrap": "Assuming sin(A + B) = sin A + sin B. Correction: Always expand via compound angle formulas: sin(A + B) = sin A cos B + cos A sin B.",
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
    "category": "Double, Triple and Half-Angle Identities",
    "title": "Double-Angle Formulas for Sine & Cosine",
    "latex": "\\begin{aligned} &\\sin 2x = 2\\sin x\\cos x = \\frac{2\\tan x}{1+\\tan^2 x} \\\\ &\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x = \\frac{1-\\tan^2 x}{1+\\tan^2 x} \\end{aligned}",
    "description": "Double-angle identities express functions of 2x in terms of functions of x, obtained by setting B = A in the compound angle formulas. Cosine double-angle has three equivalent forms: cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x, which invert directly into the power-reduction (half-angle) identities. Triple-angle identities expand sin 3x and cos 3x in cubic polynomials. The Weierstrass substitution t = tan(x/2) parametrically rationalizes all trigonometric expressions into polynomials of t, a cornerstone technique for integration and algebraic equations.",
    "variables": [
      {
        "symbol": "Double-Angle",
        "meaning": "Identities relating trigonometric functions of 2x to functions of x. Key forms include sin 2x = 2 sin x cos x and cos 2x = cos²x − sin²x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Power-Reduction",
        "meaning": "Identities that lower the exponent of squared trigonometric terms into linear double-angle terms: sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "t = \\tan(x/2)",
        "meaning": "A universal rational parametrization where sin x = 2t/(1 + t²), cos x = (1 − t²)/(1 + t²), and tan x = 2t/(1 − t²). Valid for x ≠ (2k + 1)π.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Simplifying √(1 + sin 2x) and √(1 − sin 2x): Express 1 as sin²x + cos²x and sin 2x as 2 sin x cos x: 1 ± sin 2x = (cos x ± sin x)². Therefore, √(1 ± sin 2x) = |cos x ± sin x|.",
    "commonTrap": "Simplifying √(cos²x) as cos x without absolute value. Correction: Always retain absolute values: √(cos²x) = |cos x|.",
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
    "category": "Double, Triple and Half-Angle Identities",
    "title": "Double-Angle Formula for Tangent",
    "latex": "\\tan 2x = \\frac{2\\tan x}{1 - \\tan^2 x}",
    "description": "Double-angle identities express functions of 2x in terms of functions of x, obtained by setting B = A in the compound angle formulas. Cosine double-angle has three equivalent forms: cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x, which invert directly into the power-reduction (half-angle) identities. Triple-angle identities expand sin 3x and cos 3x in cubic polynomials. The Weierstrass substitution t = tan(x/2) parametrically rationalizes all trigonometric expressions into polynomials of t, a cornerstone technique for integration and algebraic equations.",
    "variables": [
      {
        "symbol": "Double-Angle",
        "meaning": "Identities relating trigonometric functions of 2x to functions of x. Key forms include sin 2x = 2 sin x cos x and cos 2x = cos²x − sin²x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Power-Reduction",
        "meaning": "Identities that lower the exponent of squared trigonometric terms into linear double-angle terms: sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "t = \\tan(x/2)",
        "meaning": "A universal rational parametrization where sin x = 2t/(1 + t²), cos x = (1 − t²)/(1 + t²), and tan x = 2t/(1 − t²). Valid for x ≠ (2k + 1)π.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "x \\neq (2k+1)\\frac{\\pi}{4}, \\; x \\neq (2k+1)\\frac{\\pi}{2}."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Simplifying √(1 + sin 2x) and √(1 − sin 2x): Express 1 as sin²x + cos²x and sin 2x as 2 sin x cos x: 1 ± sin 2x = (cos x ± sin x)². Therefore, √(1 ± sin 2x) = |cos x ± sin x|.",
    "commonTrap": "Selecting the sign of ±√[(1 - cos x)/2] based on the quadrant of x instead of x/2. Correction: If x = 300° (QIV), then x/2 = 150° (QII). Thus sin(x/2) > 0 and cos(x/2) < 0!",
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
    "category": "Double, Triple and Half-Angle Identities",
    "title": "Triple-Angle Formulas (3x)",
    "latex": "\\begin{aligned} &\\sin 3x = 3\\sin x - 4\\sin^3 x \\\\ &\\cos 3x = 4\\cos^3 x - 3\\cos x \\\\ &\\tan 3x = \\frac{3\\tan x - \\tan^3 x}{1 - 3\\tan^2 x} \\end{aligned}",
    "description": "Memory code: Sine is 3-4-3 (3 sin - 4 sin³); Cosine is 4-3-3 (4 cos³ - 3 cos).",
    "variables": [
      {
        "symbol": "Double-Angle",
        "meaning": "Identities relating trigonometric functions of 2x to functions of x. Key forms include sin 2x = 2 sin x cos x and cos 2x = cos²x − sin²x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Power-Reduction",
        "meaning": "Identities that lower the exponent of squared trigonometric terms into linear double-angle terms: sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "t = \\tan(x/2)",
        "meaning": "A universal rational parametrization where sin x = 2t/(1 + t²), cos x = (1 − t²)/(1 + t²), and tan x = 2t/(1 − t²). Valid for x ≠ (2k + 1)π.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Simplifying √(1 + sin 2x) and √(1 − sin 2x): Express 1 as sin²x + cos²x and sin 2x as 2 sin x cos x: 1 ± sin 2x = (cos x ± sin x)². Therefore, √(1 ± sin 2x) = |cos x ± sin x|.",
    "commonTrap": "Simplifying √(cos²x) as cos x without absolute value. Correction: Always retain absolute values: √(cos²x) = |cos x|.",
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
    "moduleId": 6,
    "category": "Double, Triple and Half-Angle Identities",
    "title": "Half-Angle Formulas (x/2)",
    "latex": "\\sin\\frac{x}{2} = \\pm\\sqrt{\\frac{1 - \\cos x}{2}}, \\quad \\cos\\frac{x}{2} = \\pm\\sqrt{\\frac{1 + \\cos x}{2}}, \\quad \\tan\\frac{x}{2} = \\frac{\\sin x}{1 + \\cos x} = \\frac{1 - \\cos x}{\\sin x}",
    "description": "Double-angle identities express functions of 2x in terms of functions of x, obtained by setting B = A in the compound angle formulas. Cosine double-angle has three equivalent forms: cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x, which invert directly into the power-reduction (half-angle) identities. Triple-angle identities expand sin 3x and cos 3x in cubic polynomials. The Weierstrass substitution t = tan(x/2) parametrically rationalizes all trigonometric expressions into polynomials of t, a cornerstone technique for integration and algebraic equations.",
    "variables": [
      {
        "symbol": "Double-Angle",
        "meaning": "Identities relating trigonometric functions of 2x to functions of x. Key forms include sin 2x = 2 sin x cos x and cos 2x = cos²x − sin²x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Power-Reduction",
        "meaning": "Identities that lower the exponent of squared trigonometric terms into linear double-angle terms: sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "t = \\tan(x/2)",
        "meaning": "A universal rational parametrization where sin x = 2t/(1 + t²), cos x = (1 − t²)/(1 + t²), and tan x = 2t/(1 − t²). Valid for x ≠ (2k + 1)π.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Sign in ± is determined strictly by the quadrant in which x/2 terminates."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Simplifying √(1 + sin 2x) and √(1 − sin 2x): Express 1 as sin²x + cos²x and sin 2x as 2 sin x cos x: 1 ± sin 2x = (cos x ± sin x)². Therefore, √(1 ± sin 2x) = |cos x ± sin x|.",
    "commonTrap": "Selecting the sign of ±√[(1 - cos x)/2] based on the quadrant of x instead of x/2. Correction: If x = 300° (QIV), then x/2 = 150° (QII). Thus sin(x/2) > 0 and cos(x/2) < 0!",
    "crossRefs": [
      "Module 6",
      "Formula 21",
      "Formula 23"
    ],
    "isHighYield": false
  },
  {
    "id": "f-23",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Product-to-Sum and Sum-to-Product Identities",
    "title": "Product-to-Sum Identities",
    "latex": "\\begin{aligned} &2\\sin A\\cos B = \\sin(A+B) + \\sin(A-B) \\\\ &2\\cos A\\sin B = \\sin(A+B) - \\sin(A-B) \\\\ &2\\cos A\\cos B = \\cos(A+B) + \\cos(A-B) \\\\ &2\\sin A\\sin B = \\cos(A-B) - \\cos(A+B) \\end{aligned}",
    "description": "Notice the reversed angle order cos(A - B) - cos(A + B) in the product of two sines.",
    "variables": [
      {
        "symbol": "Product-to-Sum",
        "meaning": "Identities that convert products of two sinusoids into sums or differences of single sinusoids, derived by adding or subtracting the compound angle equations.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Sum-to-Product",
        "meaning": "Identities obtained by setting A + B = C and A − B = D (so A = (C+D)/2 and B = (C-D)/2), converting sinusoidal additions into products of factors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Telescoping Product Rapid Evaluation: To evaluate cos 20° cos 40° cos 80°: n = 3, θ = 20°. Formula gives sin(2³ × 20°) / (2³ sin 20°) = sin 160° / (8 sin 20°). Since sin 160° = sin 20°, terms cancel to yield exactly 1/8!",
    "commonTrap": "Writing sin A cos B = sin(A+B) + sin(A-B) without the factor of 1/2. Correction: sin A cos B = ½ [sin(A+B) + sin(A-B)].",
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
    "category": "Product-to-Sum and Sum-to-Product Identities",
    "title": "Sum-to-Product (C-D) Identities",
    "latex": "\\begin{aligned} &\\sin C + \\sin D = 2\\sin\\left(\\frac{C+D}{2}\\right)\\cos\\left(\\frac{C-D}{2}\\right) \\\\ &\\sin C - \\sin D = 2\\cos\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right) \\\\ &\\cos C + \\cos D = 2\\cos\\left(\\frac{C+D}{2}\\right)\\cos\\left(\\frac{C-D}{2}\\right) \\\\ &\\cos C - \\cos D = -2\\sin\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right) = 2\\sin\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{D-C}{2}\\right) \\end{aligned}",
    "description": "Product-to-sum and sum-to-product (frequently called C-D formulas) are powerful algebraic mechanisms for factoring trigonometric sums into multiplicative products, and conversely for linearizing products into manageable terms. In calculus and physics, they explain acoustic beats and wave interference. In IISER IAT mathematics, they are indispensable for solving trigonometric equations, evaluating telescoping series, and proving factorization identities.",
    "variables": [
      {
        "symbol": "Product-to-Sum",
        "meaning": "Identities that convert products of two sinusoids into sums or differences of single sinusoids, derived by adding or subtracting the compound angle equations.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Sum-to-Product",
        "meaning": "Identities obtained by setting A + B = C and A − B = D (so A = (C+D)/2 and B = (C-D)/2), converting sinusoidal additions into products of factors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Telescoping Product Rapid Evaluation: To evaluate cos 20° cos 40° cos 80°: n = 3, θ = 20°. Formula gives sin(2³ × 20°) / (2³ sin 20°) = sin 160° / (8 sin 20°). Since sin 160° = sin 20°, terms cancel to yield exactly 1/8!",
    "commonTrap": "Writing cos C − cos D = +2 sin((C+D)/2) sin((C-D)/2). Correction: Always include the minus sign: -2 sin((C+D)/2) sin((C-D)/2) or write sin((D-C)/2).",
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
    "category": "Product-to-Sum and Sum-to-Product Identities",
    "title": "Continuous Doubling Cosine Product Identity",
    "latex": "\\cos\\theta\\cos 2\\theta\\cos 4\\theta \\cdots \\cos(2^{n-1}\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}",
    "description": "Derived by repeatedly multiplying and dividing by 2 sin θ.",
    "variables": [
      {
        "symbol": "Product-to-Sum",
        "meaning": "Identities that convert products of two sinusoids into sums or differences of single sinusoids, derived by adding or subtracting the compound angle equations.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Sum-to-Product",
        "meaning": "Identities obtained by setting A + B = C and A − B = D (so A = (C+D)/2 and B = (C-D)/2), converting sinusoidal additions into products of factors.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\sin\\theta \\neq 0."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Telescoping Product Rapid Evaluation: To evaluate cos 20° cos 40° cos 80°: n = 3, θ = 20°. Formula gives sin(2³ × 20°) / (2³ sin 20°) = sin 160° / (8 sin 20°). Since sin 160° = sin 20°, terms cancel to yield exactly 1/8!",
    "commonTrap": "Writing sin A cos B = sin(A+B) + sin(A-B) without the factor of 1/2. Correction: sin A cos B = ½ [sin(A+B) + sin(A-B)].",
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
    "moduleId": 8,
    "category": "Graphs of Trigonometric Functions",
    "title": "Sine & Cosine Graph Properties",
    "latex": "\\begin{aligned} &y = \\sin x: \\text{Domain } \\mathbb{R}, \\; \\text{Range } [-1, 1], \\; T = 2\\pi, \\; \\text{Zeros: } n\\pi, \\; \\text{Max at } \\frac{\\pi}{2}+2n\\pi \\\\ &y = \\cos x: \\text{Domain } \\mathbb{R}, \\; \\text{Range } [-1, 1], \\; T = 2\\pi, \\; \\text{Zeros: } (2n+1)\\frac{\\pi}{2}, \\; \\text{Max at } 2n\\pi \\end{aligned}",
    "description": "Graphical literacy in trigonometry is critical for predicting solution counts, recognizing periodic bounds, and understanding asymptotic behavior. The six standard trigonometric functions fall into two categories: smooth continuous waves (sine and cosine, bounded within [−1, 1] with period 2π) and unbounded discontinuous functions punctuated by vertical asymptotes (tangent, cotangent with period π; secant, cosecant with period 2π). Vertical asymptotes occur precisely at the zeros of their respective denominator functions.",
    "variables": [
      {
        "symbol": "x = c",
        "meaning": "A vertical line x = c where |f(x)| → ∞ as x → c. Occurs wherever the denominator of a trigonometric ratio vanishes.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Zeros",
        "meaning": "Points on the x-axis where f(x) = 0. For sin x and tan x, zeros are at x = nπ; for cos x and cot x, zeros are at x = (2n + 1)π/2 (n ∈ ℤ).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Zero and Extremum Alternation Pattern: For any standard sinusoidal wave: between any two consecutive zeros lies an extremum (peak or trough). The distance from a zero to the next peak is T/4 (a quarter period).",
    "commonTrap": "Drawing tan x or cot x as a continuous line through vertical asymptotes. Correction: Never connect the positive branch of tan x to the negative branch across an asymptote.",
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
    "category": "Graphs of Trigonometric Functions",
    "title": "Tangent & Cotangent Graph Properties",
    "latex": "\\begin{aligned} &y = \\tan x: T = \\pi, \\; \\text{Asymptotes: } x = (2n+1)\\frac{\\pi}{2}, \\; \\text{Zeros: } n\\pi, \\; \\text{Strictly increasing on } \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) \\\\ &y = \\cot x: T = \\pi, \\; \\text{Asymptotes: } x = n\\pi, \\; \\text{Zeros: } (2n+1)\\frac{\\pi}{2}, \\; \\text{Strictly decreasing on } (0, \\pi) \\end{aligned}",
    "description": "Graphical literacy in trigonometry is critical for predicting solution counts, recognizing periodic bounds, and understanding asymptotic behavior. The six standard trigonometric functions fall into two categories: smooth continuous waves (sine and cosine, bounded within [−1, 1] with period 2π) and unbounded discontinuous functions punctuated by vertical asymptotes (tangent, cotangent with period π; secant, cosecant with period 2π). Vertical asymptotes occur precisely at the zeros of their respective denominator functions.",
    "variables": [
      {
        "symbol": "x = c",
        "meaning": "A vertical line x = c where |f(x)| → ∞ as x → c. Occurs wherever the denominator of a trigonometric ratio vanishes.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Zeros",
        "meaning": "Points on the x-axis where f(x) = 0. For sin x and tan x, zeros are at x = nπ; for cos x and cot x, zeros are at x = (2n + 1)π/2 (n ∈ ℤ).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Zero and Extremum Alternation Pattern: For any standard sinusoidal wave: between any two consecutive zeros lies an extremum (peak or trough). The distance from a zero to the next peak is T/4 (a quarter period).",
    "commonTrap": "Confusing the zeros of cot x with the zeros of tan x. Correction: Zeros of cot x occur at asymptotes of tan x, and vice-versa.",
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
    "category": "Graphs of Trigonometric Functions",
    "title": "Secant & Cosecant Graph Properties",
    "latex": "\\begin{aligned} &y = \\sec x: T = 2\\pi, \\; \\text{Range } (-\\infty, -1] \\cup [1, \\infty), \\; \\text{Asymptotes: } x = (2n+1)\\frac{\\pi}{2}, \\; \\text{U-shaped branches} \\\\ &y = \\csc x: T = 2\\pi, \\; \\text{Range } (-\\infty, -1] \\cup [1, \\infty), \\; \\text{Asymptotes: } x = n\\pi, \\; \\text{U-shaped branches} \\end{aligned}",
    "description": "Graphical literacy in trigonometry is critical for predicting solution counts, recognizing periodic bounds, and understanding asymptotic behavior. The six standard trigonometric functions fall into two categories: smooth continuous waves (sine and cosine, bounded within [−1, 1] with period 2π) and unbounded discontinuous functions punctuated by vertical asymptotes (tangent, cotangent with period π; secant, cosecant with period 2π). Vertical asymptotes occur precisely at the zeros of their respective denominator functions.",
    "variables": [
      {
        "symbol": "x = c",
        "meaning": "A vertical line x = c where |f(x)| → ∞ as x → c. Occurs wherever the denominator of a trigonometric ratio vanishes.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Zeros",
        "meaning": "Points on the x-axis where f(x) = 0. For sin x and tan x, zeros are at x = nπ; for cos x and cot x, zeros are at x = (2n + 1)π/2 (n ∈ ℤ).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Zero and Extremum Alternation Pattern: For any standard sinusoidal wave: between any two consecutive zeros lies an extremum (peak or trough). The distance from a zero to the next peak is T/4 (a quarter period).",
    "commonTrap": "Drawing tan x or cot x as a continuous line through vertical asymptotes. Correction: Never connect the positive branch of tan x to the negative branch across an asymptote.",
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
    "category": "Trigonometric Graph Transformations",
    "title": "Canonical Sinusoidal Wave Transformation",
    "latex": "y = A\\sin(Bx + C) + D = A\\sin\\left[B\\left(x + \\frac{C}{B}\\right)\\right] + D",
    "description": "\\text{Amplitude } = |A|, \\; \\text{Period } T = \\frac{2\\pi}{|B|}, \\; \\text{Phase Shift } = -\\frac{C}{B}, \\; \\text{Midline } y = D.",
    "variables": [
      {
        "symbol": "|A|",
        "meaning": "Half the vertical distance between the maximum and minimum values of a periodic sinusoidal wave: Amplitude = (y_max − y_min)/2 = |A|.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\frac{C}{B}",
        "meaning": "The horizontal displacement of the wave relative to the origin. Writing the argument as B(x + C/B) shows that the graph shifts left if C/B > 0 and right if C/B < 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = D",
        "meaning": "The horizontal reference line halfway between the peak and trough of the wave: y = (y_max + y_min)/2 = D.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "A \\neq 0, \\; B \\neq 0."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Amplitude & Midline Extractor: Given any sinusoidal wave with maximum M and minimum m: Midline D = (M + m)/2; Amplitude A = (M − m)/2. Function range is [m, M].",
    "commonTrap": "Claiming y = 4 tan(x) has an amplitude of 4. Correction: Only sinusoids (sine/cosine) possess amplitude.",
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
    "category": "Trigonometric Graph Transformations",
    "title": "Range of Transformed Sinusoid",
    "latex": "\\text{Range } = [D - |A|, \\; D + |A|], \\quad y_{\\text{max}} = D + |A|, \\quad y_{\\text{min}} = D - |A|",
    "description": "Any general sinusoidal function can be expressed in the canonical form y = A sin(Bx + C) + D or y = A cos(Bx + C) + D. The parameter A controls vertical stretching/compression and determines amplitude |A|. The parameter B controls horizontal scaling and establishes the fundamental period T = 2π/|B|. The parameter C specifies the horizontal phase shift −C/B, and D shifts the wave vertically, defining the oscillating midline y = D. Applying non-linear transformations such as absolute values |f(x)| or powers f(x)² halves the fundamental period of sine and cosine.",
    "variables": [
      {
        "symbol": "|A|",
        "meaning": "Half the vertical distance between the maximum and minimum values of a periodic sinusoidal wave: Amplitude = (y_max − y_min)/2 = |A|.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\frac{C}{B}",
        "meaning": "The horizontal displacement of the wave relative to the origin. Writing the argument as B(x + C/B) shows that the graph shifts left if C/B > 0 and right if C/B < 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = D",
        "meaning": "The horizontal reference line halfway between the peak and trough of the wave: y = (y_max + y_min)/2 = D.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Amplitude & Midline Extractor: Given any sinusoidal wave with maximum M and minimum m: Midline D = (M + m)/2; Amplitude A = (M − m)/2. Function range is [m, M].",
    "commonTrap": "Reading the phase shift of sin(3x + π) as −π. Correction: Phase shift = −C/B = −π/3.",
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
    "category": "Trigonometric Graph Transformations",
    "title": "Period of Absolute and Squared Sinusoids",
    "latex": "\\text{Period of } |\\sin x|, \\; |\\cos x|, \\; \\sin^2 x, \\; \\cos^2 x = \\pi \\quad (\\text{Halved from } 2\\pi)",
    "description": "Reflecting negative lobes above the x-axis causes the wave pattern to repeat twice as fast.",
    "variables": [
      {
        "symbol": "|A|",
        "meaning": "Half the vertical distance between the maximum and minimum values of a periodic sinusoidal wave: Amplitude = (y_max − y_min)/2 = |A|.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\frac{C}{B}",
        "meaning": "The horizontal displacement of the wave relative to the origin. Writing the argument as B(x + C/B) shows that the graph shifts left if C/B > 0 and right if C/B < 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "y = D",
        "meaning": "The horizontal reference line halfway between the peak and trough of the wave: y = (y_max + y_min)/2 = D.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Amplitude & Midline Extractor: Given any sinusoidal wave with maximum M and minimum m: Midline D = (M + m)/2; Amplitude A = (M − m)/2. Function range is [m, M].",
    "commonTrap": "Claiming y = 4 tan(x) has an amplitude of 4. Correction: Only sinusoids (sine/cosine) possess amplitude.",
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
    "moduleId": 10,
    "category": "Trigonometric Equations and General Solutions",
    "title": "General Solution for Sine",
    "latex": "\\sin x = \\sin\\alpha \\iff x = n\\pi + (-1)^n\\alpha, \\quad n \\in \\mathbb{Z}",
    "description": "For even n = 2m: x = 2mπ + α; For odd n = 2m+1: x = (2m+1)π − α.",
    "variables": [
      {
        "symbol": "Principal",
        "meaning": "Solutions of a trigonometric equation lying strictly within the interval [0, 2π). Every standard equation typically has one or two principal solutions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\in \\mathbb{Z}",
        "meaning": "An expression containing an arbitrary integer parameter n that generates all possible infinite real solutions of the trigonometric equation.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\alpha \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\text{ is the principal root; requires } |k| \\le 1."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unified Squared Equation Shortcut: Whenever an equation simplifies to sin²x = k, cos²x = k, or tan²x = k: find the acute angle α such that sin²α = k. The general solution is ALWAYS x = nπ ± α. You never need to branch into positive and negative cases separately!",
    "commonTrap": "Solving cos 2x = 0 by writing x = π/4 and adding 2nπ: x = 2nπ + π/4. Correction: Set 2x = (2n + 1)π/2 ⇒ x = (2n + 1)π/4 = nπ/2 + π/4.",
    "crossRefs": [
      "Module 10",
      "Formula 31",
      "Formula 33"
    ],
    "isHighYield": false
  },
  {
    "id": "f-33",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Trigonometric Equations and General Solutions",
    "title": "General Solution for Cosine",
    "latex": "\\cos x = \\cos\\alpha \\iff x = 2n\\pi \\pm \\alpha, \\quad n \\in \\mathbb{Z}",
    "description": "Reflects the even symmetry of cosine across the x-axis.",
    "variables": [
      {
        "symbol": "Principal",
        "meaning": "Solutions of a trigonometric equation lying strictly within the interval [0, 2π). Every standard equation typically has one or two principal solutions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\in \\mathbb{Z}",
        "meaning": "An expression containing an arbitrary integer parameter n that generates all possible infinite real solutions of the trigonometric equation.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\alpha \\in [0, \\pi]; \\; \\text{requires } |k| \\le 1."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unified Squared Equation Shortcut: Whenever an equation simplifies to sin²x = k, cos²x = k, or tan²x = k: find the acute angle α such that sin²α = k. The general solution is ALWAYS x = nπ ± α. You never need to branch into positive and negative cases separately!",
    "commonTrap": "Dividing sin 2x = sin x by sin x to get 2 cos x = 1. Correction: Bring terms to one side and factor: sin x(2 cos x - 1) = 0.",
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
    "category": "Trigonometric Equations and General Solutions",
    "title": "General Solution for Tangent",
    "latex": "\\tan x = \\tan\\alpha \\iff x = n\\pi + \\alpha, \\quad n \\in \\mathbb{Z}",
    "description": "Repeats cleanly every π radians without sign alternation.",
    "variables": [
      {
        "symbol": "Principal",
        "meaning": "Solutions of a trigonometric equation lying strictly within the interval [0, 2π). Every standard equation typically has one or two principal solutions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\in \\mathbb{Z}",
        "meaning": "An expression containing an arbitrary integer parameter n that generates all possible infinite real solutions of the trigonometric equation.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\alpha \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right); \\; x, \\alpha \\neq (2k+1)\\frac{\\pi}{2}."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unified Squared Equation Shortcut: Whenever an equation simplifies to sin²x = k, cos²x = k, or tan²x = k: find the acute angle α such that sin²α = k. The general solution is ALWAYS x = nπ ± α. You never need to branch into positive and negative cases separately!",
    "commonTrap": "Solving cos 2x = 0 by writing x = π/4 and adding 2nπ: x = 2nπ + π/4. Correction: Set 2x = (2n + 1)π/2 ⇒ x = (2n + 1)π/4 = nπ/2 + π/4.",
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
    "category": "Trigonometric Equations and General Solutions",
    "title": "General Solution for Squared Functions",
    "latex": "\\sin^2 x = \\sin^2\\alpha, \\quad \\cos^2 x = \\cos^2\\alpha, \\quad \\tan^2 x = \\tan^2\\alpha \\iff x = n\\pi \\pm \\alpha, \\quad n \\in \\mathbb{Z}",
    "description": "Universal unified formula for all three squared trigonometric equations.",
    "variables": [
      {
        "symbol": "Principal",
        "meaning": "Solutions of a trigonometric equation lying strictly within the interval [0, 2π). Every standard equation typically has one or two principal solutions.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\in \\mathbb{Z}",
        "meaning": "An expression containing an arbitrary integer parameter n that generates all possible infinite real solutions of the trigonometric equation.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unified Squared Equation Shortcut: Whenever an equation simplifies to sin²x = k, cos²x = k, or tan²x = k: find the acute angle α such that sin²α = k. The general solution is ALWAYS x = nπ ± α. You never need to branch into positive and negative cases separately!",
    "commonTrap": "Dividing sin 2x = sin x by sin x to get 2 cos x = 1. Correction: Bring terms to one side and factor: sin x(2 cos x - 1) = 0.",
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
    "moduleId": 11,
    "category": "Applications of Trigonometric Equations",
    "title": "Auxiliary Angle Transformation",
    "latex": "a\\sin x + b\\cos x = \\sqrt{a^2 + b^2}\\sin(x + \\varphi) = \\sqrt{a^2 + b^2}\\cos(x - \\psi)",
    "description": "Synthesizes two out-of-phase sinusoids of the same frequency into one wave.",
    "variables": [
      {
        "symbol": "R = \\sqrt{a^2 + b^2}",
        "meaning": "A transformation converting a linear combination of sine and cosine into a single sinusoidal function: a sin x + b cos x = R sin(x + φ), where cos φ = a/R and sin φ = b/R.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Quadratic",
        "meaning": "An equation of the form A f²(x) + B f(x) + C = 0. Solved via standard quadratic formula, followed by filtering roots that satisfy the real range of f(x).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "\\tan\\varphi = \\frac{b}{a}, \\quad \\tan\\psi = \\frac{a}{b}."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Solvability Check: Before attempting to solve 3 sin x + 4 cos x = 6: compute R = √(3² + 4²) = 5. Since 6 > 5, declare \"No Real Solutions\" immediately without doing any algebra!",
    "commonTrap": "Attempting full analytical solutions when |c| > √(a² + b²). Correction: Always check |c| ≤ √(a² + b²) before starting trigonometric steps.",
    "crossRefs": [
      "Module 11",
      "Formula 35",
      "Formula 37"
    ],
    "isHighYield": false
  },
  {
    "id": "f-37",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Applications of Trigonometric Equations",
    "title": "Bounds of a sin x + b cos x",
    "latex": "-\\sqrt{a^2 + b^2} \\le a\\sin x + b\\cos x \\le \\sqrt{a^2 + b^2}",
    "description": "Maximum value is +√(a² + b²); Minimum value is −√(a² + b²). Range is [-R, R].",
    "variables": [
      {
        "symbol": "R = \\sqrt{a^2 + b^2}",
        "meaning": "A transformation converting a linear combination of sine and cosine into a single sinusoidal function: a sin x + b cos x = R sin(x + φ), where cos φ = a/R and sin φ = b/R.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Quadratic",
        "meaning": "An equation of the form A f²(x) + B f(x) + C = 0. Solved via standard quadratic formula, followed by filtering roots that satisfy the real range of f(x).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Extrema of General Linear Combinations: The maximum of a sin x + b cos x + d is d + √(a² + b²); the minimum is d − √(a² + b²).",
    "commonTrap": "Squaring both sides of a sin x + b cos x = c to eliminate terms. Correction: Always use the auxiliary angle method rather than squaring both sides.",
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
    "category": "Applications of Trigonometric Equations",
    "title": "Solvability Criterion for a sin x + b cos x = c",
    "latex": "|c| \\le \\sqrt{a^2 + b^2} \\iff c^2 \\le a^2 + b^2",
    "description": "If c² > a² + b², the equation has exactly ZERO real solutions.",
    "variables": [
      {
        "symbol": "R = \\sqrt{a^2 + b^2}",
        "meaning": "A transformation converting a linear combination of sine and cosine into a single sinusoidal function: a sin x + b cos x = R sin(x + φ), where cos φ = a/R and sin φ = b/R.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Quadratic",
        "meaning": "An equation of the form A f²(x) + B f(x) + C = 0. Solved via standard quadratic formula, followed by filtering roots that satisfy the real range of f(x).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Solvability Check: Before attempting to solve 3 sin x + 4 cos x = 6: compute R = √(3² + 4²) = 5. Since 6 > 5, declare \"No Real Solutions\" immediately without doing any algebra!",
    "commonTrap": "Attempting full analytical solutions when |c| > √(a² + b²). Correction: Always check |c| ≤ √(a² + b²) before starting trigonometric steps.",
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
    "moduleId": 12,
    "category": "Inverse Trigonometric Functions",
    "title": "NCERT Standard Principal Value Branches",
    "latex": "\\begin{aligned} &\\sin^{-1}x: \\text{Domain } [-1, 1], \\quad \\text{Principal Range } \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\\\ &\\cos^{-1}x: \\text{Domain } [-1, 1], \\quad \\text{Principal Range } [0, \\pi] \\\\ &\\tan^{-1}x: \\text{Domain } \\mathbb{R}, \\quad \\text{Principal Range } \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) \\\\ &\\cot^{-1}x: \\text{Domain } \\mathbb{R}, \\quad \\text{Principal Range } (0, \\pi) \\\\ &\\sec^{-1}x: \\text{Domain } |x| \\ge 1, \\quad \\text{Principal Range } [0, \\pi] \\setminus \\left\\{\\frac{\\pi}{2}\\right\\} \\\\ &\\csc^{-1}x: \\text{Domain } |x| \\ge 1, \\quad \\text{Principal Range } \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\setminus \\{0\\} \\end{aligned}",
    "description": "Because all six trigonometric functions are periodic and many-to-one over their natural domains, they do not possess global inverses. To define single-valued inverse trigonometric functions, their domains must be restricted to standard intervals where the functions are strictly monotonic (bijective). The outputs of these restricted inverses constitute the Principal Value Branches. In IISER IAT and NCERT conventions, sin⁻¹x maps to [−π/2, π/2], cos⁻¹x maps to [0, π], and tan⁻¹x maps to (−π/2, π/2). Evaluating inverse compositions outside their principal ranges requires modular folding.",
    "variables": [
      {
        "symbol": "f^{-1}(x)",
        "meaning": "The function that maps a real ratio x in its domain back to its unique angle θ in the designated principal value branch such that f(θ) = x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Principal",
        "meaning": "The universally standardized range of an inverse trigonometric function that guarantees a unique, well-defined angle output for every valid input ratio.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Folding Angles into the Principal Branch: To evaluate sin⁻¹(sin θ) when θ ∉ [−π/2, π/2]: find an angle α in [−π/2, π/2] such that sin α = sin θ. For θ in QII: α = π − θ; in QIII: α = π − θ; in QIV: α = θ − 2π. For cos⁻¹(cos θ), fold into [0, π].",
    "commonTrap": "Writing cos⁻¹(-1/2) = -cos⁻¹(1/2) = -π/3. Correction: cos⁻¹(-x) = π - cos⁻¹x ⇒ cos⁻¹(-1/2) = π - π/3 = 2π/3.",
    "crossRefs": [
      "Module 12",
      "Formula 38",
      "Formula 40"
    ],
    "isHighYield": true
  },
  {
    "id": "f-40",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Inverse Trigonometric Functions",
    "title": "Key Principal Values",
    "latex": "\\sin^{-1}\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}, \\quad \\cos^{-1}\\left(-\\frac{1}{2}\\right) = \\frac{2\\pi}{3}, \\quad \\tan^{-1}(-1) = -\\frac{\\pi}{4}, \\quad \\cot^{-1}(-\\sqrt{3}) = \\frac{5\\pi}{6}",
    "description": "Because all six trigonometric functions are periodic and many-to-one over their natural domains, they do not possess global inverses. To define single-valued inverse trigonometric functions, their domains must be restricted to standard intervals where the functions are strictly monotonic (bijective). The outputs of these restricted inverses constitute the Principal Value Branches. In IISER IAT and NCERT conventions, sin⁻¹x maps to [−π/2, π/2], cos⁻¹x maps to [0, π], and tan⁻¹x maps to (−π/2, π/2). Evaluating inverse compositions outside their principal ranges requires modular folding.",
    "variables": [
      {
        "symbol": "f^{-1}(x)",
        "meaning": "The function that maps a real ratio x in its domain back to its unique angle θ in the designated principal value branch such that f(θ) = x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Principal",
        "meaning": "The universally standardized range of an inverse trigonometric function that guarantees a unique, well-defined angle output for every valid input ratio.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Folding Angles into the Principal Branch: To evaluate sin⁻¹(sin θ) when θ ∉ [−π/2, π/2]: find an angle α in [−π/2, π/2] such that sin α = sin θ. For θ in QII: α = π − θ; in QIII: α = π − θ; in QIV: α = θ − 2π. For cos⁻¹(cos θ), fold into [0, π].",
    "commonTrap": "Treating sin⁻¹x as 1/sin x. Correction: sin⁻¹x = arcsin x; (sin x)⁻¹ = csc x. Never conflate the two.",
    "crossRefs": [
      "Module 12",
      "Formula 39",
      "Formula 41"
    ],
    "isHighYield": false
  },
  {
    "id": "f-41",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Properties and Identities of Inverse Functions",
    "title": "Complementary Inverse Sums",
    "latex": "\\begin{aligned} &\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}, \\quad x \\in [-1, 1] \\\\ &\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}, \\quad x \\in \\mathbb{R} \\\\ &\\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2}, \\quad |x| \\ge 1 \\end{aligned}",
    "description": "Inverse trigonometric identities govern algebraic manipulation of inverse functions. Complementary identities establish that sin⁻¹x + cos⁻¹x = π/2 for all x ∈ [−1, 1]. Reciprocal relations connect csc⁻¹x = sin⁻¹(1/x) and sec⁻¹x = cos⁻¹(1/x). Addition of inverse tangents, tan⁻¹x + tan⁻¹y, requires careful boundary checking: when xy > 1, a quadrant correction of +π (if x, y > 0) or −π (if x, y < 0) must be applied to prevent invalid wraps into the wrong quadrant.",
    "variables": [
      {
        "symbol": "Complementary",
        "meaning": "Identities equating the sum of co-inverse functions to π/2: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, and sec⁻¹x + csc⁻¹x = π/2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Quadrant",
        "meaning": "The value of xy dictates whether the sum tan⁻¹x + tan⁻¹y exceeds π/2, necessitating an adjustment by ±π to remain within the principal range (−π/2, π/2).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Right-Triangle Substitution for Composites: To evaluate sin(cos⁻¹(3/5) + tan⁻¹(1/2)): let α = cos⁻¹(3/5) (so cos α = 3/5, sin α = 4/5) and β = tan⁻¹(1/2) (so tan β = 1/2, sin β = 1/√5, cos β = 2/√5). Then apply sin(α + β) = sin α cos β + cos α sin β.",
    "commonTrap": "Assuming cot⁻¹x = tan⁻¹(1/x) for negative x. Correction: For x < 0, cot⁻¹x = π + tan⁻¹(1/x).",
    "crossRefs": [
      "Module 13",
      "Formula 40",
      "Formula 42"
    ],
    "isHighYield": true
  },
  {
    "id": "f-42",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Properties and Identities of Inverse Functions",
    "title": "Addition of Inverse Tangents (3-Case Formula)",
    "latex": "\\tan^{-1}x + \\tan^{-1}y = \\begin{cases} \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy < 1 \\\\ \\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy > 1, \\; x > 0, \\; y > 0 \\\\ -\\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy > 1, \\; x < 0, \\; y < 0 \\\\ \\frac{\\pi}{2} & xy = 1, \\; x > 0 \\end{cases}",
    "description": "Guarantees the output lies in the mathematically valid sum range.",
    "variables": [
      {
        "symbol": "Complementary",
        "meaning": "Identities equating the sum of co-inverse functions to π/2: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, and sec⁻¹x + csc⁻¹x = π/2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Quadrant",
        "meaning": "The value of xy dictates whether the sum tan⁻¹x + tan⁻¹y exceeds π/2, necessitating an adjustment by ±π to remain within the principal range (−π/2, π/2).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Right-Triangle Substitution for Composites: To evaluate sin(cos⁻¹(3/5) + tan⁻¹(1/2)): let α = cos⁻¹(3/5) (so cos α = 3/5, sin α = 4/5) and β = tan⁻¹(1/2) (so tan β = 1/2, sin β = 1/√5, cos β = 2/√5). Then apply sin(α + β) = sin α cos β + cos α sin β.",
    "commonTrap": "Using tan⁻¹[(x+y)/(1-xy)] when xy > 1. Correction: Always add π when xy > 1 and x, y > 0.",
    "crossRefs": [
      "Module 13",
      "Formula 41",
      "Formula 43"
    ],
    "isHighYield": false
  },
  {
    "id": "f-43",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Properties and Identities of Inverse Functions",
    "title": "Reciprocal Conversions",
    "latex": "\\csc^{-1}x = \\sin^{-1}\\left(\\frac{1}{x}\\right), \\; |x| \\ge 1; \\quad \\cot^{-1}x = \\begin{cases} \\tan^{-1}\\left(\\frac{1}{x}\\right) & x > 0 \\\\ \\pi + \\tan^{-1}\\left(\\frac{1}{x}\\right) & x < 0 \\end{cases}",
    "description": "Inverse trigonometric identities govern algebraic manipulation of inverse functions. Complementary identities establish that sin⁻¹x + cos⁻¹x = π/2 for all x ∈ [−1, 1]. Reciprocal relations connect csc⁻¹x = sin⁻¹(1/x) and sec⁻¹x = cos⁻¹(1/x). Addition of inverse tangents, tan⁻¹x + tan⁻¹y, requires careful boundary checking: when xy > 1, a quadrant correction of +π (if x, y > 0) or −π (if x, y < 0) must be applied to prevent invalid wraps into the wrong quadrant.",
    "variables": [
      {
        "symbol": "Complementary",
        "meaning": "Identities equating the sum of co-inverse functions to π/2: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, and sec⁻¹x + csc⁻¹x = π/2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Quadrant",
        "meaning": "The value of xy dictates whether the sum tan⁻¹x + tan⁻¹y exceeds π/2, necessitating an adjustment by ±π to remain within the principal range (−π/2, π/2).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Right-Triangle Substitution for Composites: To evaluate sin(cos⁻¹(3/5) + tan⁻¹(1/2)): let α = cos⁻¹(3/5) (so cos α = 3/5, sin α = 4/5) and β = tan⁻¹(1/2) (so tan β = 1/2, sin β = 1/√5, cos β = 2/√5). Then apply sin(α + β) = sin α cos β + cos α sin β.",
    "commonTrap": "Assuming cot⁻¹x = tan⁻¹(1/x) for negative x. Correction: For x < 0, cot⁻¹x = π + tan⁻¹(1/x).",
    "crossRefs": [
      "Module 13",
      "Formula 42",
      "Formula 44"
    ],
    "isHighYield": true
  },
  {
    "id": "f-44",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Properties and Identities of Inverse Functions",
    "title": "Trigonometric-Inverse Composite Identities",
    "latex": "\\cos(\\sin^{-1}x) = \\sqrt{1 - x^2}, \\quad \\sin(\\cos^{-1}x) = \\sqrt{1 - x^2}, \\quad \\sin(\\tan^{-1}x) = \\frac{x}{\\sqrt{1 + x^2}}, \\quad \\cos(\\tan^{-1}x) = \\frac{1}{\\sqrt{1 + x^2}}",
    "description": "Inverse trigonometric identities govern algebraic manipulation of inverse functions. Complementary identities establish that sin⁻¹x + cos⁻¹x = π/2 for all x ∈ [−1, 1]. Reciprocal relations connect csc⁻¹x = sin⁻¹(1/x) and sec⁻¹x = cos⁻¹(1/x). Addition of inverse tangents, tan⁻¹x + tan⁻¹y, requires careful boundary checking: when xy > 1, a quadrant correction of +π (if x, y > 0) or −π (if x, y < 0) must be applied to prevent invalid wraps into the wrong quadrant.",
    "variables": [
      {
        "symbol": "Complementary",
        "meaning": "Identities equating the sum of co-inverse functions to π/2: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, and sec⁻¹x + csc⁻¹x = π/2.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Quadrant",
        "meaning": "The value of xy dictates whether the sum tan⁻¹x + tan⁻¹y exceeds π/2, necessitating an adjustment by ±π to remain within the principal range (−π/2, π/2).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Right-Triangle Substitution for Composites: To evaluate sin(cos⁻¹(3/5) + tan⁻¹(1/2)): let α = cos⁻¹(3/5) (so cos α = 3/5, sin α = 4/5) and β = tan⁻¹(1/2) (so tan β = 1/2, sin β = 1/√5, cos β = 2/√5). Then apply sin(α + β) = sin α cos β + cos α sin β.",
    "commonTrap": "Using tan⁻¹[(x+y)/(1-xy)] when xy > 1. Correction: Always add π when xy > 1 and x, y > 0.",
    "crossRefs": [
      "Module 13",
      "Formula 43",
      "Formula 45"
    ],
    "isHighYield": false
  },
  {
    "id": "f-45",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Graphs of Inverse Trigonometric Functions",
    "title": "Graphs of sin⁻¹x and cos⁻¹x",
    "latex": "\\begin{aligned} &y = \\sin^{-1}x: \\text{Domain } [-1, 1], \\; \\text{Range } [-\\pi/2, \\pi/2], \\; \\text{Strictly increasing, odd symmetry about } (0, 0) \\\\ &y = \\cos^{-1}x: \\text{Domain } [-1, 1], \\; \\text{Range } [0, \\pi], \\; \\text{Strictly decreasing, center of symmetry at } (0, \\pi/2) \\end{aligned}",
    "description": "The graph of any inverse function y = f⁻¹(x) is obtained geometrically by reflecting the graph of the restricted bijection y = f(x) across the identity line y = x. This reflection swaps the coordinates of every point: (a, b) on y = f(x) maps to (b, a) on y = f⁻¹(x), interchanging domain and range completely. Vertical asymptotes of the original function transform into horizontal asymptotes for the inverse function (for example, tan x has vertical asymptotes at x = ±π/2, so tan⁻¹x has horizontal asymptotes at y = ±π/2).",
    "variables": [
      {
        "symbol": "y = x",
        "meaning": "Reflecting a function curve across the line y = x swaps its inputs and outputs. Only functions that pass the horizontal line test (strictly monotonic) yield valid single-valued function curves upon reflection.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Horizontal",
        "meaning": "Horizontal lines y = L approached by the curve as x → ±∞. tan⁻¹x has asymptotes y = ±π/2; cot⁻¹x has asymptotes y = 0 and y = π.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Endpoint Slope Rule for sin⁻¹ and cos⁻¹: The curves y = sin⁻¹x and y = cos⁻¹x enter their endpoints x = ±1 with vertical tangents (infinite slope). Never sketch them terminating horizontally.",
    "commonTrap": "Believing tan⁻¹x has vertical asymptotes. Correction: Domain is all real numbers; range is bounded by horizontal asymptotes.",
    "crossRefs": [
      "Module 14",
      "Formula 44",
      "Formula 46"
    ],
    "isHighYield": true
  },
  {
    "id": "f-46",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Graphs of Inverse Trigonometric Functions",
    "title": "Graphs of tan⁻¹x and cot⁻¹x",
    "latex": "\\begin{aligned} &y = \\tan^{-1}x: \\text{Domain } \\mathbb{R}, \\; \\text{Range } (-\\pi/2, \\pi/2), \\; \\text{Horizontal asymptotes } y = \\pm\\frac{\\pi}{2} \\\\ &y = \\cot^{-1}x: \\text{Domain } \\mathbb{R}, \\; \\text{Range } (0, \\pi), \\; \\text{Horizontal asymptotes } y = 0 \\text{ and } y = \\pi \\end{aligned}",
    "description": "The graph of any inverse function y = f⁻¹(x) is obtained geometrically by reflecting the graph of the restricted bijection y = f(x) across the identity line y = x. This reflection swaps the coordinates of every point: (a, b) on y = f(x) maps to (b, a) on y = f⁻¹(x), interchanging domain and range completely. Vertical asymptotes of the original function transform into horizontal asymptotes for the inverse function (for example, tan x has vertical asymptotes at x = ±π/2, so tan⁻¹x has horizontal asymptotes at y = ±π/2).",
    "variables": [
      {
        "symbol": "y = x",
        "meaning": "Reflecting a function curve across the line y = x swaps its inputs and outputs. Only functions that pass the horizontal line test (strictly monotonic) yield valid single-valued function curves upon reflection.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Horizontal",
        "meaning": "Horizontal lines y = L approached by the curve as x → ±∞. tan⁻¹x has asymptotes y = ±π/2; cot⁻¹x has asymptotes y = 0 and y = π.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Endpoint Slope Rule for sin⁻¹ and cos⁻¹: The curves y = sin⁻¹x and y = cos⁻¹x enter their endpoints x = ±1 with vertical tangents (infinite slope). Never sketch them terminating horizontally.",
    "commonTrap": "Reflecting the entire unbounded periodic wave of sin x across y = x. Correction: Only reflect the restricted branch [−π/2, π/2].",
    "crossRefs": [
      "Module 14",
      "Formula 45",
      "Formula 47"
    ],
    "isHighYield": false
  },
  {
    "id": "f-47",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Graphs of Inverse Trigonometric Functions",
    "title": "Graphs of sec⁻¹x and csc⁻¹x",
    "latex": "\\begin{aligned} &y = \\sec^{-1}x: \\text{Domain } |x| \\ge 1, \\; \\text{Range } [0, \\pi] \\setminus \\{\\pi/2\\}, \\; \\text{Horizontal asymptote } y = \\frac{\\pi}{2} \\\\ &y = \\csc^{-1}x: \\text{Domain } |x| \\ge 1, \\; \\text{Range } [-\\pi/2, \\pi/2] \\setminus \\{0\\}, \\; \\text{Horizontal asymptote } y = 0 \\end{aligned}",
    "description": "The graph of any inverse function y = f⁻¹(x) is obtained geometrically by reflecting the graph of the restricted bijection y = f(x) across the identity line y = x. This reflection swaps the coordinates of every point: (a, b) on y = f(x) maps to (b, a) on y = f⁻¹(x), interchanging domain and range completely. Vertical asymptotes of the original function transform into horizontal asymptotes for the inverse function (for example, tan x has vertical asymptotes at x = ±π/2, so tan⁻¹x has horizontal asymptotes at y = ±π/2).",
    "variables": [
      {
        "symbol": "y = x",
        "meaning": "Reflecting a function curve across the line y = x swaps its inputs and outputs. Only functions that pass the horizontal line test (strictly monotonic) yield valid single-valued function curves upon reflection.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Horizontal",
        "meaning": "Horizontal lines y = L approached by the curve as x → ±∞. tan⁻¹x has asymptotes y = ±π/2; cot⁻¹x has asymptotes y = 0 and y = π.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Endpoint Slope Rule for sin⁻¹ and cos⁻¹: The curves y = sin⁻¹x and y = cos⁻¹x enter their endpoints x = ±1 with vertical tangents (infinite slope). Never sketch them terminating horizontally.",
    "commonTrap": "Believing tan⁻¹x has vertical asymptotes. Correction: Domain is all real numbers; range is bounded by horizontal asymptotes.",
    "crossRefs": [
      "Module 14",
      "Formula 46",
      "Formula 48"
    ],
    "isHighYield": true
  },
  {
    "id": "f-48",
    "chapterId": 100,
    "moduleId": 15,
    "category": "Advanced Simplification and Problem-Solving Techniques",
    "title": "Master Extrema & Bounds Table",
    "latex": "\\begin{aligned} &-\\sqrt{2} \\le \\sin x + \\cos x \\le \\sqrt{2} \\\\ &-\\frac{1}{2} \\le \\sin x\\cos x \\le \\frac{1}{2} \\quad (\\text{since } \\sin x\\cos x = \\frac{1}{2}\\sin 2x) \\\\ &\\frac{1}{2} \\le \\sin^4 x + \\cos^4 x = 1 - 2\\sin^2 x\\cos^2 x \\le 1 \\\\ &\\frac{1}{4} \\le \\sin^6 x + \\cos^6 x = 1 - 3\\sin^2 x\\cos^2 x \\le 1 \\end{aligned}",
    "description": "This culminating module presents high-leverage analytical techniques tailored for the IISER IAT. These include tight bounds on symmetric combinations like sin x + cos x ∈ [−√2, √2] and sin x cos x ∈ [−1/2, 1/2], the symmetric sum-product parameterization S = sin x + cos x and P = sin x cos x (where S² = 1 + 2P), and conditional triangle identities where A + B + C = π (such as tan A + tan B + tan C = tan A tan B tan C). Mastering these patterns enables rapid elimination of options and instantaneous evaluations.",
    "variables": [
      {
        "symbol": "Symmetric",
        "meaning": "An expression in sin x and cos x that remains invariant when sin x and cos x are swapped. It can always be rewritten as a polynomial in S = sin x + cos x and P = sin x cos x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Conditional",
        "meaning": "A trigonometric identity that holds under the specific constraint that the angles form a non-degenerate triangle: A + B + C = π (180°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Option Elimination via Extremum Bounds: If an equation is sin⁴x + cos⁴x = 1.5: immediately recognize that the maximum possible value of sin⁴x + cos⁴x is 1. Reject without solving: NO REAL SOLUTION.",
    "commonTrap": "Applying AM-GM to tan x + cot x when x is in Quadrant II or IV. Correction: State tan x > 0 and cot x > 0 (or apply to absolute values): tan x + cot x ≥ 2 for x > 0, and tan x + cot x ≤ −2 for x < 0.",
    "crossRefs": [
      "Module 15",
      "Formula 47",
      "Formula 49"
    ],
    "isHighYield": false
  },
  {
    "id": "f-49",
    "chapterId": 100,
    "moduleId": 15,
    "category": "Advanced Simplification and Problem-Solving Techniques",
    "title": "Symmetric S-P Parameterization",
    "latex": "S = \\sin x + \\cos x, \\; P = \\sin x\\cos x \\implies S^2 = 1 + 2P \\iff P = \\frac{S^2 - 1}{2}",
    "description": "This culminating module presents high-leverage analytical techniques tailored for the IISER IAT. These include tight bounds on symmetric combinations like sin x + cos x ∈ [−√2, √2] and sin x cos x ∈ [−1/2, 1/2], the symmetric sum-product parameterization S = sin x + cos x and P = sin x cos x (where S² = 1 + 2P), and conditional triangle identities where A + B + C = π (such as tan A + tan B + tan C = tan A tan B tan C). Mastering these patterns enables rapid elimination of options and instantaneous evaluations.",
    "variables": [
      {
        "symbol": "Symmetric",
        "meaning": "An expression in sin x and cos x that remains invariant when sin x and cos x are swapped. It can always be rewritten as a polynomial in S = sin x + cos x and P = sin x cos x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Conditional",
        "meaning": "A trigonometric identity that holds under the specific constraint that the angles form a non-degenerate triangle: A + B + C = π (180°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "S \\in [-\\sqrt{2}, \\sqrt{2}], \\; P \\in [-1/2, 1/2]."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Triangle Tangent Sum Shortcut: If tan A, tan B, tan C are roots of a cubic equation x³ − p x² + q x − r = 0 in a triangle: then tan A + tan B + tan C = p and tan A tan B tan C = r. By the identity p = r!",
    "commonTrap": "Using tan A + tan B + tan C = tan A tan B tan C in a right-angled triangle. Correction: The identity requires all three angles to be non-right angles.",
    "crossRefs": [
      "Module 15",
      "Formula 48",
      "Formula 50"
    ],
    "isHighYield": true
  },
  {
    "id": "f-50",
    "chapterId": 100,
    "moduleId": 15,
    "category": "Advanced Simplification and Problem-Solving Techniques",
    "title": "Master Conditional Triangle Identities (A + B + C = π)",
    "latex": "\\begin{aligned} &\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C \\quad (\\text{Sum } = \\text{ Product}) \\\\ &\\cot A\\cot B + \\cot B\\cot C + \\cot C\\cot A = 1 \\\\ &\\sin 2A + \\sin 2B + \\sin 2C = 4\\sin A\\sin B\\sin C \\\\ &\\cos^2 A + \\cos^2 B + \\cos^2 C + 2\\cos A\\cos B\\cos C = 1 \\end{aligned}",
    "description": "This culminating module presents high-leverage analytical techniques tailored for the IISER IAT. These include tight bounds on symmetric combinations like sin x + cos x ∈ [−√2, √2] and sin x cos x ∈ [−1/2, 1/2], the symmetric sum-product parameterization S = sin x + cos x and P = sin x cos x (where S² = 1 + 2P), and conditional triangle identities where A + B + C = π (such as tan A + tan B + tan C = tan A tan B tan C). Mastering these patterns enables rapid elimination of options and instantaneous evaluations.",
    "variables": [
      {
        "symbol": "Symmetric",
        "meaning": "An expression in sin x and cos x that remains invariant when sin x and cos x are swapped. It can always be rewritten as a polynomial in S = sin x + cos x and P = sin x cos x.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "Conditional",
        "meaning": "A trigonometric identity that holds under the specific constraint that the angles form a non-degenerate triangle: A + B + C = π (180°).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Assumes non-right triangles for tangent expressions."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Option Elimination via Extremum Bounds: If an equation is sin⁴x + cos⁴x = 1.5: immediately recognize that the maximum possible value of sin⁴x + cos⁴x is 1. Reject without solving: NO REAL SOLUTION.",
    "commonTrap": "Applying AM-GM to tan x + cot x when x is in Quadrant II or IV. Correction: State tan x > 0 and cot x > 0 (or apply to absolute values): tan x + cot x ≥ 2 for x > 0, and tan x + cot x ≤ −2 for x < 0.",
    "crossRefs": [
      "Module 15",
      "Formula 49",
      "Formula 51"
    ],
    "isHighYield": false
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Trigonometry",
    "severity": "critical",
    "title": "Using θ in degrees inside s = rθ or A = ½r²θ",
    "description": "Using θ in degrees inside s = rθ or A = ½r²θ.",
    "wrongAssumption": "Using θ in degrees inside s = rθ or A = ½r²θ.",
    "correctRule": "Always convert θ from degrees to radians before evaluating geometric lengths or areas.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Using θ in degrees inside s = rθ or A = ½r²θ.."
  },
  {
    "id": "trap-02",
    "category": "Trigonometry",
    "severity": "high",
    "title": "Assuming π radians equals 360°",
    "description": "Assuming π radians equals 360°.",
    "wrongAssumption": "Assuming π radians equals 360°.",
    "correctRule": "π rad = 180°, 2π rad = 360°.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming π radians equals 360°.."
  },
  {
    "id": "trap-03",
    "category": "Trigonometry",
    "severity": "medium",
    "title": "Writing tan 90° = ∞ as a real number",
    "description": "Writing tan 90° = ∞ as a real number.",
    "wrongAssumption": "Writing tan 90° = ∞ as a real number.",
    "correctRule": "State tan 90° is undefined (or lim_{x→π/2⁻} tan x = +∞).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Writing tan 90° = ∞ as a real number.."
  },
  {
    "id": "trap-04",
    "category": "Trigonometry",
    "severity": "critical",
    "title": "Accepting solutions to sec x = 0",
    "description": "Accepting solutions to sec x = 0.5 or csc x = -0.7.",
    "wrongAssumption": "Accepting solutions to sec x = 0.5 or csc x = -0.7.",
    "correctRule": "sec x and csc x have range (−∞, −1] ∪ [1, ∞); reject any magnitude < 1.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Accepting solutions to sec x = 0.5 or csc x = -0.7.."
  },
  {
    "id": "trap-05",
    "category": "Trigonometry",
    "severity": "high",
    "title": "Treating tan x as having period 2π like sine and cosine",
    "description": "Treating tan x as having period 2π like sine and cosine.",
    "wrongAssumption": "Treating tan x as having period 2π like sine and cosine.",
    "correctRule": "tan(x + π) = tan x and cot(x + π) = cot x; fundamental period is π.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Treating tan x as having period 2π like sine and cosine.."
  },
  {
    "id": "trap-06",
    "category": "Trigonometry",
    "severity": "medium",
    "title": "Believing cos(-x) = -cos x",
    "description": "Believing cos(-x) = -cos x.",
    "wrongAssumption": "Believing cos(-x) = -cos x.",
    "correctRule": "cos(-x) = +cos x and sec(-x) = +sec x (even functions).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Believing cos(-x) = -cos x.."
  },
  {
    "id": "trap-07",
    "category": "Trigonometry",
    "severity": "critical",
    "title": "Confusing sin²x with sin(x²)",
    "description": "Confusing sin²x with sin(x²).",
    "wrongAssumption": "Confusing sin²x with sin(x²).",
    "correctRule": "sin²x = (sin x)² ≠ sin(x²).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Confusing sin²x with sin(x²).."
  },
  {
    "id": "trap-08",
    "category": "Trigonometry",
    "severity": "high",
    "title": "Dividing an equation by a trigonometric factor without checking for zero",
    "description": "Dividing an equation by a trigonometric factor without checking for zero.",
    "wrongAssumption": "Dividing an equation by a trigonometric factor without checking for zero.",
    "correctRule": "Bring all terms to one side and factor: sin x(2 cos x − 1) = 0.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Dividing an equation by a trigonometric factor without checking for zero.."
  },
  {
    "id": "trap-09",
    "category": "Trigonometry",
    "severity": "medium",
    "title": "Assuming sin(A + B) = sin A + sin B",
    "description": "Assuming sin(A + B) = sin A + sin B.",
    "wrongAssumption": "Assuming sin(A + B) = sin A + sin B.",
    "correctRule": "Always expand via compound angle formulas: sin(A + B) = sin A cos B + cos A sin B.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming sin(A + B) = sin A + sin B.."
  },
  {
    "id": "trap-10",
    "category": "Trigonometry",
    "severity": "critical",
    "title": "Writing cos(A + B) = cos A cos B + sin A sin B",
    "description": "Writing cos(A + B) = cos A cos B + sin A sin B.",
    "wrongAssumption": "Writing cos(A + B) = cos A cos B + sin A sin B.",
    "correctRule": "cos(A + B) = cos A cos B − sin A sin B.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Writing cos(A + B) = cos A cos B + sin A sin B.."
  },
  {
    "id": "trap-11",
    "category": "Trigonometry",
    "severity": "high",
    "title": "Selecting the sign of ±√[(1 - cos x)/2] using the quadrant of x",
    "description": "Selecting the sign of ±√[(1 - cos x)/2] using the quadrant of x.",
    "wrongAssumption": "Selecting the sign of ±√[(1 - cos x)/2] using the quadrant of x.",
    "correctRule": "Determine which quadrant x/2 terminates in to choose + or −.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Selecting the sign of ±√[(1 - cos x)/2] using the quadrant of x.."
  },
  {
    "id": "trap-12",
    "category": "Trigonometry",
    "severity": "medium",
    "title": "Simplifying √(cos²x) as cos x without absolute value",
    "description": "Simplifying √(cos²x) as cos x without absolute value.",
    "wrongAssumption": "Simplifying √(cos²x) as cos x without absolute value.",
    "correctRule": "Always write √(cos²x) = |cos x|.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Simplifying √(cos²x) as cos x without absolute value.."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "Find the length of an arc of a circle of radius 14 cm which subtends an angle of 36° at the center (use π ≈ 22/7)",
    "module": "Measurement of Angles and Conversions",
    "given": "Find the length of an arc of a circle of radius 14 cm which subtends an angle of 36° at the center (use π ≈ 22/7).",
    "formula": "Never compute s = 14 × 36; angular measure must always be in radians.",
    "calculation": "Step 1: Convert central angle θ from degrees to radians: θ = 36° × (π/180) = π/5 rad. -> Step 2: Apply the arc length formula s = rθ: s = 14 × (π/5) = 14 × (22 / 35) = 308 / 35 = 8.8 cm.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Never compute s = 14 × 36; angular measure must always be in radians."
  },
  {
    "id": "test-02",
    "title": "A pendulum of length 75 cm swings through an arc of length 15 cm",
    "module": "Measurement of Angles and Conversions",
    "given": "A pendulum of length 75 cm swings through an arc of length 15 cm. Find the angle in radians and degrees through which it swings.",
    "formula": "Direct division of two metric lengths automatically yields pure radians.",
    "calculation": "Step 1: Using θ = s/r = 15/75 = 1/5 rad = 0.2 rad. -> Step 2: Convert to degrees: θ = 0.2 × (180/π) = 36/π degrees ≈ 11.46° (or 11° 27' 33'').",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Direct division of two metric lengths automatically yields pure radians."
  },
  {
    "id": "test-03",
    "title": "If the terminal side of an angle θ in standard position passes through the point (-3, 4), find all six trigonometric functions of θ",
    "module": "Unit Circle and Trigonometric Functions",
    "given": "If the terminal side of an angle θ in standard position passes through the point (-3, 4), find all six trigonometric functions of θ.",
    "formula": "Dividing Cartesian coordinates by r scales the point to the unit circle.",
    "calculation": "Step 1: Compute radius distance r: r = √((-3)² + 4²) = √(9 + 16) = 5. -> Step 2: Evaluate sine and cosine coordinates: cos θ = x/r = -3/5, sin θ = y/r = 4/5. -> Step 3: Evaluate quotient and reciprocal functions: tan θ = y/x = -4/3, cot θ = -3/4, sec θ = -5/3, csc θ = 5/4.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Dividing Cartesian coordinates by r scales the point to the unit circle."
  },
  {
    "id": "test-04",
    "title": "Determine the exact sign and reference angle of θ = 220°",
    "module": "Unit Circle and Trigonometric Functions",
    "given": "Determine the exact sign and reference angle of θ = 220°.",
    "formula": "Quadrant determines sign; reference angle determines numerical magnitude.",
    "calculation": "Step 1: 180° < 220° < 270°, so θ lies in Quadrant III. -> Step 2: Reference angle θ_ref = 220° - 180° = 40°. -> Step 3: In Quadrant III, x < 0 and y < 0, hence sin 220° = -sin 40°, cos 220° = -cos 40°, tan 220° = +tan 40°.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Quadrant determines sign; reference angle determines numerical magnitude."
  },
  {
    "id": "test-05",
    "title": "Find the exact value of sin(765°) and tan(-495°)",
    "module": "Standard Values, Signs and Periodicity",
    "given": "Find the exact value of sin(765°) and tan(-495°).",
    "formula": "Strip full periods first, then apply even/odd parity and reference angles.",
    "calculation": "Step 1: For sin(765°), subtract multiples of 360°: 765° = 2 × 360° + 45° = 720° + 45°. Since period is 360°, sin(765°) = sin(45°) = 1/√2. -> Step 2: For tan(-495°), use odd parity: tan(-495°) = -tan(495°). -> Step 3: Subtract multiples of 180°: 495° = 2 × 180° + 135°. So tan(495°) = tan(135°) = -tan(45°) = -1. -> Step 4: Therefore, tan(-495°) = -(-1) = 1.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Strip full periods first, then apply even/odd parity and reference angles."
  },
  {
    "id": "test-06",
    "title": "Evaluate cos(570°) sin(510°) + sin(-330°) cos(-390°)",
    "module": "Standard Values, Signs and Periodicity",
    "given": "Evaluate cos(570°) sin(510°) + sin(-330°) cos(-390°).",
    "formula": "Careful reduction of individual terms simplifies composite expressions to zero.",
    "calculation": "Step 1: cos(570°) = cos(570° - 360°) = cos(210°) = -cos(30°) = -√3/2. -> Step 2: sin(510°) = sin(510° - 360°) = sin(150°) = sin(30°) = 1/2. -> Step 3: sin(-330°) = -sin(330°) = -(-sin 30°) = 1/2. -> Step 4: cos(-390°) = cos(390°) = cos(30°) = √3/2. -> Step 5: Product sum: (-√3/2)(1/2) + (1/2)(√3/2) = -√3/4 + √3/4 = 0.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Careful reduction of individual terms simplifies composite expressions to zero."
  },
  {
    "id": "test-07",
    "title": "If sec θ + tan θ = 3, find the value of sin θ and determine the quadrant of θ",
    "module": "Fundamental Trigonometric Identities",
    "given": "If sec θ + tan θ = 3, find the value of sin θ and determine the quadrant of θ.",
    "formula": "The conjugate reciprocal pair eliminates quadratic calculations entirely.",
    "calculation": "Step 1: Since sec²θ - tan²θ = 1, sec θ - tan θ = 1 / (sec θ + tan θ) = 1/3. -> Step 2: Add equations: 2 sec θ = 3 + 1/3 = 10/3 ⇒ sec θ = 5/3 (so cos θ = 3/5). -> Step 3: Subtract equations: 2 tan θ = 3 - 1/3 = 8/3 ⇒ tan θ = 4/3. -> Step 4: Compute sin θ = tan θ × cos θ = (4/3) × (3/5) = 4/5. -> Step 5: Since cos θ > 0 and sin θ > 0, θ lies in Quadrant I.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "The conjugate reciprocal pair eliminates quadratic calculations entirely."
  },
  {
    "id": "test-08",
    "title": "Prove that (sin⁴θ − cos⁴θ + 1) cosec²θ = 2",
    "module": "Fundamental Trigonometric Identities",
    "given": "Prove that (sin⁴θ − cos⁴θ + 1) cosec²θ = 2.",
    "formula": "Grouping (1 - cos²θ) into sin²θ immediately collapses the expression.",
    "calculation": "Step 1: Factor difference of squares: sin⁴θ - cos⁴θ = (sin²θ - cos²θ)(sin²θ + cos²θ) = (sin²θ - cos²θ)(1) = sin²θ - cos²θ. -> Step 2: Substitute into expression: sin²θ - cos²θ + 1 = sin²θ + (1 - cos²θ) = sin²θ + sin²θ = 2 sin²θ. -> Step 3: Multiply by cosec²θ: (2 sin²θ)(1 / sin²θ) = 2.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Grouping (1 - cos²θ) into sin²θ immediately collapses the expression."
  },
  {
    "id": "test-09",
    "title": "Evaluate (1 + tan 10°)(1 + tan 35°)",
    "module": "Allied and Compound Angles",
    "given": "Evaluate (1 + tan 10°)(1 + tan 35°).",
    "formula": "Zero algebra required when recognizing the 45° angle sum pattern.",
    "calculation": "Step 1: Check angle sum: 10° + 35° = 45°. -> Step 2: Apply the shortcut identity (1 + tan A)(1 + tan B) = 2 for A + B = 45°. -> Step 3: Direct result = 2.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Zero algebra required when recognizing the 45° angle sum pattern."
  },
  {
    "id": "test-10",
    "title": "Find the value of sin(105°) + cos(105°)",
    "module": "Allied and Compound Angles",
    "given": "Find the value of sin(105°) + cos(105°).",
    "formula": "Alternatively, sin 105° + cos 105° = sin 105° + sin(-15°) = 2 sin 45° cos 60° = 2(1/√2)(1/2) = 1/√2.",
    "calculation": "Step 1: sin 105° = sin(60° + 45°) = sin 60° cos 45° + cos 60° sin 45° = (√3/2)(1/√2) + (1/2)(1/√2) = (√6 + √2)/4. -> Step 2: cos 105° = cos(60° + 45°) = cos 60° cos 45° - sin 60° sin 45° = (1/2)(1/√2) - (√3/2)(1/√2) = (√2 - √6)/4. -> Step 3: Sum them: [(√6 + √2) + (√2 - √6)] / 4 = 2√2 / 4 = √2/2 = 1/√2.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Alternatively, sin 105° + cos 105° = sin 105° + sin(-15°) = 2 sin 45° cos 60° = 2(1/√2)(1/2) = 1/√2."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Standard Trigonometric Ratios Table",
    "subtitle": "Exact radical and rational values across key unit-circle angles in radians and degrees",
    "headers": [
      "Angle (deg)",
      "Angle (rad)",
      "sin(theta)",
      "cos(theta)",
      "tan(theta)"
    ],
    "rows": [
      [
        "",
        "",
        "0",
        "1",
        "0"
      ],
      [
        "",
        "",
        "1/2",
        "\\sqrt{3}/2",
        "1/\\sqrt{3}"
      ],
      [
        "",
        "",
        "1/\\sqrt{2}",
        "1/\\sqrt{2}",
        "1"
      ],
      [
        "",
        "",
        "\\sqrt{3}/2",
        "1/2",
        "\\sqrt{3}"
      ],
      [
        "",
        "",
        "1",
        "0",
        "Undef"
      ],
      [
        "",
        "",
        "\\sqrt{3}/2",
        "-1/2",
        "-\\sqrt{3}"
      ],
      [
        "",
        "",
        "1/\\sqrt{2}",
        "-1/\\sqrt{2}",
        "-1"
      ],
      [
        "",
        "",
        "1/2",
        "-\\sqrt{3}/2",
        "-1/\\sqrt{3}"
      ],
      [
        "",
        "",
        "0",
        "-1",
        "0"
      ],
      [
        "",
        "",
        "-1/2",
        "-\\sqrt{3}/2",
        "1/\\sqrt{3}"
      ]
    ],
    "keyTakeaway": "Memorize exact radical values (especially 15°, 75°, 18° and 36°) for rapid calculation."
  },
  {
    "id": "t02",
    "title": "T02: Trigonometric Function Domains, Ranges & Periods",
    "subtitle": "Fundamental analytical properties of the six standard trigonometric functions",
    "headers": [
      "Function",
      "Domain",
      "Range",
      "Fundamental Period"
    ],
    "rows": [
      [
        "",
        "\\mathbb{R}",
        "[-1, 1]",
        "2\\pi"
      ],
      [
        "",
        "\\mathbb{R}",
        "[-1, 1]",
        "2\\pi"
      ],
      [
        "",
        "\\mathbb{R} \\setminus \\{(2n+1)\\frac{\\pi}{2}\\}",
        "\\mathbb{R}",
        "\\pi"
      ],
      [
        "",
        "\\mathbb{R} \\setminus \\{n\\pi\\}",
        "\\mathbb{R}",
        "\\pi"
      ],
      [
        "",
        "\\mathbb{R} \\setminus \\{(2n+1)\\frac{\\pi}{2}\\}",
        "(-\\infty, -1] \\cup [1, \\infty)",
        "2\\pi"
      ],
      [
        "",
        "\\mathbb{R} \\setminus \\{n\\pi\\}",
        "(-\\infty, -1] \\cup [1, \\infty)",
        "2\\pi"
      ]
    ],
    "keyTakeaway": "Tangent and secant have vertical asymptotes where cos(x) = 0; cotangent and cosecant where sin(x) = 0."
  },
  {
    "id": "t03",
    "title": "T03: Core Analytical Properties & Conventions 3",
    "subtitle": "Systematic classification and validation rules in Trigonometry",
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
    "subtitle": "Systematic classification and validation rules in Trigonometry",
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
    "subtitle": "Systematic classification and validation rules in Trigonometry",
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
    "subtitle": "Systematic classification and validation rules in Trigonometry",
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
  "radian degree conversion pi rad = 180 deg",
  "arc length s = r theta area of sector 1/2 r^2 theta",
  "unit circle definitions sin theta = y cos theta = x",
  "ASTC quadrant rule All Silver Tea Cups signs",
  "fundamental pythagorean identity sin^2 + cos^2 = 1",
  "secant identity 1 + tan^2 = sec^2",
  "cosecant identity 1 + cot^2 = csc^2",
  "compound angle sin(A +- B) = sinA cosB +- cosA sinB",
  "compound angle cos(A +- B) = cosA cosB -+ sinA sinB",
  "compound angle tan(A +- B) = (tanA +- tanB)/(1 -+ tanA tanB)",
  "double angle sin 2A = 2 sin A cos A = 2 tan A / (1 + tan^2 A)",
  "double angle cos 2A = cos^2 A - sin^2 A = 2 cos^2 A - 1",
  "double angle tan 2A = 2 tan A / (1 - tan^2 A)",
  "triple angle sin 3A = 3 sin A - 4 sin^3 A",
  "triple angle cos 3A = 4 cos^3 A - 3 cos A",
  "triple angle tan 3A = (3 tan A - tan^3 A) / (1 - 3 tan^2 A)",
  "half angle formulas power reduction sin^2(A/2)",
  "product to sum 2 sin A cos B = sin(A+B) + sin(A-B)",
  "sum to product sin C + sin D = 2 sin((C+D)/2) cos((C-D)/2)",
  "general solution sin x = sin alpha x = n pi + (-1)^n alpha",
  "general solution cos x = cos alpha x = 2n pi +- alpha",
  "general solution tan x = tan alpha x = n pi + alpha",
  "general solution squared equations x = n pi +- alpha",
  "auxiliary angle linear combination a sin x + b cos x",
  "range of a sin x + b cos x [-sqrt(a^2+b^2), +sqrt(a^2+b^2)]",
  "inverse sine principal branch [-pi/2, pi/2]",
  "inverse cosine principal branch [0, pi]",
  "inverse tangent principal branch (-pi/2, pi/2)",
  "complementary inverse sum sin^-1 x + cos^-1 x = pi/2",
  "tan^-1 x + tan^-1 y = tan^-1((x+y)/(1-xy)) xy < 1"
];
