// =======================================================================
// IISER SmartPrep — Differentiation & Applications Vault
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
    "title": "First Principles & Differentiability",
    "shortTitle": "First Principles",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Product, Quotient & Chain Rules",
    "shortTitle": "Core Rules",
    "cardCount": 4,
    "icon": "Sliders",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Trigonometric & Inverse Trig Derivatives",
    "shortTitle": "Trig Derivatives",
    "cardCount": 4,
    "icon": "Waves",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Exponential & Logarithmic Differentiation",
    "shortTitle": "Exp & Log Diff",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Implicit & Parametric Differentiation",
    "shortTitle": "Implicit & Parametric",
    "cardCount": 4,
    "icon": "Split",
    "accent": "rose"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Second Order Derivatives & Curvature",
    "shortTitle": "Second Derivatives",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Tangents, Normals & Orthogonal Curves",
    "shortTitle": "Tangents & Normals",
    "cardCount": 4,
    "icon": "Compass",
    "accent": "amber"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Monotonicity & Sign of First Derivative",
    "shortTitle": "Monotonicity",
    "cardCount": 3,
    "icon": "TrendingUp",
    "accent": "emerald"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Maxima, Minima & Optimization",
    "shortTitle": "Maxima & Minima",
    "cardCount": 4,
    "icon": "Target",
    "accent": "purple"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Mean Value Theorems (Rolle & LMVT)",
    "shortTitle": "Rolle & LMVT",
    "cardCount": 3,
    "icon": "Scale",
    "accent": "rose"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "First Principles & Differentiability",
    "title": "Derivative from First Principles",
    "latex": "f'(x) = \\frac{df}{dx} = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h} = \\lim_{t \\to x} \\frac{f(t) - f(x)}{t - x}",
    "description": "The fundamental definition of the derivative as the instantaneous rate of change and the limiting slope of secant lines.",
    "variables": [
      {
        "symbol": "f(x)",
        "meaning": "Primary function",
        "unit": "Function"
      },
      {
        "symbol": "h",
        "meaning": "Infinitesimal increment in independent variable",
        "unit": "Real number"
      },
      {
        "symbol": "f'(x)",
        "meaning": "First derivative / instantaneous rate of change",
        "unit": "Rate (unit of f / unit of x)"
      }
    ],
    "validity": [
      "Limit must exist and be finite."
    ],
    "examApplication": "Tested directly in definition questions and piecewise functions at boundary joints.",
    "iiserTips": "For f to be differentiable at a: LHD = \\lim_{h \\to 0^-} \\frac{f(a+h)-f(a)}{h} must equal RHD = \\lim_{h \\to 0^+} \\frac{f(a+h)-f(a)}{h}.",
    "commonTrap": "Assuming a continuous function is always differentiable: f(x) = |x| is continuous at 0 but NOT differentiable (LHD = -1 != RHD = 1).",
    "crossRefs": [
      "Module 1",
      "Formula 2"
    ],
    "isHighYield": true
  },
  {
    "id": "f-02",
    "chapterId": 100,
    "moduleId": 1,
    "category": "First Principles & Differentiability",
    "title": "Differentiability Implies Continuity",
    "latex": "f \\text{ is differentiable at } x = a \\implies f \\text{ is continuous at } x = a \\quad (\\text{Converse is FALSE})",
    "description": "Differentiability is a strictly stronger condition than continuity. Corner points and cusps are continuous but non-differentiable.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Point in domain",
        "unit": "Real number"
      }
    ],
    "validity": [
      "One-way logical implication."
    ],
    "examApplication": "Eliminating non-continuous functions immediately when differentiability is asserted.",
    "iiserTips": "If f is discontinuous at a, it is AUTOMATICALLY non-differentiable at a (contrapositive).",
    "commonTrap": "Believing continuity implies differentiability; corner points (like |x| or x^{2/3}) have no unique tangent slope.",
    "crossRefs": [
      "Module 1",
      "Formula 1"
    ],
    "isHighYield": true
  },
  {
    "id": "f-03",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Product, Quotient & Chain Rules",
    "title": "Leibniz Product & Quotient Rules",
    "latex": "\\frac{d}{dx}[u \\cdot v] = u' v + u v', \\quad \\frac{d}{dx}\\left[\\frac{u}{v}\\right] = \\frac{u' v - u v'}{v^2} \\; (v \\neq 0)",
    "description": "Differentiation rules for products and quotients of two differentiable functions.",
    "variables": [
      {
        "symbol": "u, v",
        "meaning": "Differentiable functions of x",
        "unit": "Functions"
      },
      {
        "symbol": "u', v'",
        "meaning": "First derivatives with respect to x",
        "unit": "Derivatives"
      }
    ],
    "validity": [
      "v(x) \\neq 0 for quotient rule."
    ],
    "examApplication": "Standard calculus manipulation in algebraic and transcendental expressions.",
    "iiserTips": "In quotient rule, the numerator starts with the derivative of the TOP: u'v - uv'. Never start with uv'!",
    "commonTrap": "Writing (uv)' = u'v' or swapping the minus sign in quotient rule to uv' - u'v.",
    "crossRefs": [
      "Module 2",
      "Formula 4"
    ],
    "isHighYield": true
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Product, Quotient & Chain Rules",
    "title": "Chain Rule for Composite Functions",
    "latex": "\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x) \\iff \\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}",
    "description": "Differentiates composite functions by taking the derivative of the outer function evaluated at the inner function, multiplied by the inner derivative.",
    "variables": [
      {
        "symbol": "f(u)",
        "meaning": "Outer function",
        "unit": "Function"
      },
      {
        "symbol": "g(x)",
        "meaning": "Inner function (u = g(x))",
        "unit": "Function"
      }
    ],
    "validity": [
      "g must be differentiable at x, and f differentiable at g(x)."
    ],
    "examApplication": "Nested functions: d/dx[sin(ln(x^2 + 1))] = cos(ln(x^2 + 1)) * (1/(x^2 + 1)) * 2x.",
    "iiserTips": "Work from outermost shell inward, multiplying by derivatives of each successive layer.",
    "commonTrap": "Forgetting to multiply by the derivative of the innermost term (chain rule truncation).",
    "crossRefs": [
      "Module 2",
      "Formula 3"
    ],
    "isHighYield": true
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Trigonometric & Inverse Trig Derivatives",
    "title": "Derivatives of Standard Trigonometric Functions",
    "latex": "\\frac{d}{dx}\\sin x = \\cos x, \\quad \\frac{d}{dx}\\cos x = -\\sin x, \\quad \\frac{d}{dx}\\tan x = \\sec^2 x, \\quad \\frac{d}{dx}\\sec x = \\sec x \\tan x",
    "description": "Standard differentiation formulas for trigonometric functions with argument in radians.",
    "variables": [
      {
        "symbol": "x",
        "meaning": "Angle in radians",
        "unit": "Radians"
      }
    ],
    "validity": [
      "x in natural domain of definition (e.g., cos x != 0 for tan x and sec x)."
    ],
    "examApplication": "Differentiation of periodic, wave, and harmonic functions.",
    "iiserTips": "All trigonometric \"co-\" functions (cos, cot, csc) have NEGATIVE signs in their derivatives!",
    "commonTrap": "Forgetting the negative sign in the derivative of cosine (d/dx cos x = -sin x).",
    "crossRefs": [
      "Module 3",
      "Formula 6"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Trigonometric & Inverse Trig Derivatives",
    "title": "Derivatives of Inverse Trigonometric Functions",
    "latex": "\\frac{d}{dx}\\sin^{-1} x = \\frac{1}{\\sqrt{1 - x^2}}, \\quad \\frac{d}{dx}\\cos^{-1} x = \\frac{-1}{\\sqrt{1 - x^2}}, \\quad \\frac{d}{dx}\\tan^{-1} x = \\frac{1}{1 + x^2}",
    "description": "Derivatives of the principal branches of inverse trigonometric functions.",
    "variables": [
      {
        "symbol": "x",
        "meaning": "Function argument",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "|x| < 1 for sin^-1 and cos^-1; x \\in \\mathbb{R} for tan^-1."
    ],
    "examApplication": "Extensively tested: finding derivatives after trigonometric substitution.",
    "iiserTips": "Notice: d/dx[sin^-1 x + cos^-1 x] = d/dx[π/2] = 0, verifying their derivatives are exact negatives of each other.",
    "commonTrap": "Including a square root in the derivative of tan^-1 x; tan^-1 x has 1/(1 + x^2) without a radical.",
    "crossRefs": [
      "Module 3",
      "Formula 5"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Exponential & Logarithmic Differentiation",
    "title": "Derivatives of Exponential & Logarithmic Functions",
    "latex": "\\frac{d}{dx} e^x = e^x, \\quad \\frac{d}{dx} a^x = a^x \\ln a, \\quad \\frac{d}{dx} \\ln|x| = \\frac{1}{x}, \\quad \\frac{d}{dx} \\log_a|x| = \\frac{1}{x \\ln a}",
    "description": "Exponential functions are proportional to their values; logarithmic functions produce reciprocal arguments.",
    "variables": [
      {
        "symbol": "e",
        "meaning": "Base of natural logarithm",
        "unit": "Constant"
      },
      {
        "symbol": "a",
        "meaning": "Positive base (a > 0, a != 1)",
        "unit": "Base"
      }
    ],
    "validity": [
      "x != 0 for ln|x|; a > 0 for a^x."
    ],
    "examApplication": "Population growth, decay rates, and calculus of logarithmic functions.",
    "iiserTips": "Notice d/dx ln|x| = 1/x for BOTH positive and negative x!",
    "commonTrap": "Forgetting the factor ln a when differentiating general exponential a^x.",
    "crossRefs": [
      "Module 4",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Exponential & Logarithmic Differentiation",
    "title": "Logarithmic Differentiation for Variable Exponents",
    "latex": "y = [u(x)]^{v(x)} \\implies \\frac{dy}{dx} = [u(x)]^{v(x)} \\left[ v'(x) \\ln u(x) + \\frac{v(x) u'(x)}{u(x)} \\right]",
    "description": "Differentiates functions where both the base and the exponent are variables by taking natural logarithm: ln y = v ln u.",
    "variables": [
      {
        "symbol": "u(x)",
        "meaning": "Variable base (u > 0)",
        "unit": "Function"
      },
      {
        "symbol": "v(x)",
        "meaning": "Variable exponent",
        "unit": "Function"
      }
    ],
    "validity": [
      "u(x) > 0 for real logarithms."
    ],
    "examApplication": "Differentiating expressions like x^x, (sin x)^{cos x}, or long products of factors.",
    "iiserTips": "For y = x^x, dy/dx = x^x (1 + ln x). This derivative is zero at x = 1/e (critical point!).",
    "commonTrap": "Treating x^x as a power rule x*x^{x-1} or as an exponential x^x ln x; BOTH base and exponent vary!",
    "crossRefs": [
      "Module 4",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-09",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Implicit & Parametric Differentiation",
    "title": "Parametric Differentiation & Second Derivative",
    "latex": "\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}, \\quad \\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\div \\frac{dx}{dt} = \\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{\\frac{dx}{dt}}",
    "description": "First and second derivatives when x and y are given in terms of a common parameter t.",
    "variables": [
      {
        "symbol": "t",
        "meaning": "Common parameter (e.g., time or angle)",
        "unit": "Parameter"
      },
      {
        "symbol": "x(t), y(t)",
        "meaning": "Parametric coordinates",
        "unit": "Coordinates"
      }
    ],
    "validity": [
      "dx/dt \\neq 0."
    ],
    "examApplication": "Conic parametric curves (parabola x = at^2, y = 2at; circle/ellipse x = a cos t, y = b sin t).",
    "iiserTips": "For second derivative, differentiate dy/dx with respect to t, THEN DIVIDE by dx/dt!",
    "commonTrap": "Writing d^2y/dx^2 = (d^2y/dt^2) / (d^2x/dt^2). This is one of the most common errors in all of calculus!",
    "crossRefs": [
      "Module 5",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Tangents, Normals & Orthogonal Curves",
    "title": "Equations of Tangent and Normal Lines",
    "latex": "\\text{Tangent: } y - y_0 = m (x - x_0), \\quad \\text{Normal: } y - y_0 = -\\frac{1}{m} (x - x_0) \\quad \\text{where } m = f'(x_0)",
    "description": "Point-slope forms of the tangent line (slope m = dy/dx) and the perpendicular normal line (slope -1/m) at curve point (x0, y0).",
    "variables": [
      {
        "symbol": "(x_0, y_0)",
        "meaning": "Point of tangency lying on the curve",
        "unit": "Coordinates"
      },
      {
        "symbol": "m = f'(x_0)",
        "meaning": "Tangent slope at (x0, y0)",
        "unit": "Slope"
      }
    ],
    "validity": [
      "Curve must be differentiable at x0. If m = 0, tangent is y = y0, normal is x = x0."
    ],
    "examApplication": "Finding equations of tangents from an external point, finding parallel tangents, and computing intercepts.",
    "iiserTips": "Subtangent length = |y0 / m|; Subnormal length = |y0 * m|.",
    "commonTrap": "Using a point (x0, y0) that does NOT lie on the curve without first solving for the point of tangency.",
    "crossRefs": [
      "Module 7",
      "Formula 9"
    ],
    "isHighYield": true
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Monotonicity & Sign of First Derivative",
    "title": "Monotonicity Criterion (Increasing & Decreasing)",
    "latex": "f'(x) > 0 \\; \\forall x \\in (a, b) \\implies f \\text{ is strictly increasing}; \\quad f'(x) < 0 \\; \\forall x \\in (a, b) \\implies f \\text{ is strictly decreasing}",
    "description": "Sign of first derivative determines whether a function increases or decreases along an interval.",
    "variables": [
      {
        "symbol": "f'(x)",
        "meaning": "First derivative of function",
        "unit": "Slope"
      }
    ],
    "validity": [
      "f must be continuous on [a, b] and differentiable on (a, b)."
    ],
    "examApplication": "Determining intervals of increase/decrease and establishing inequalities (e.g. sin x < x for x > 0).",
    "iiserTips": "f'(x) can vanish at isolated points (e.g. f(x) = x^3 has f'(0) = 0) and the function remains STRICTLY increasing.",
    "commonTrap": "Assuming f is not strictly increasing just because f'(x) = 0 at a single isolated point.",
    "crossRefs": [
      "Module 8",
      "Formula 12"
    ],
    "isHighYield": true
  },
  {
    "id": "f-12",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Maxima, Minima & Optimization",
    "title": "First and Second Derivative Tests for Extrema",
    "latex": "f'(c) = 0 \\implies \\begin{cases} f''(c) < 0 & \\implies \\text{Local Maximum at } x = c \\\\ f''(c) > 0 & \\implies \\text{Local Minimum at } x = c \\\\ f''(c) = 0 & \\implies \\text{Test inconclusive (use 1st derivative test)} \\end{cases}",
    "description": "Second derivative concavity test at a stationary critical point c where f'(c) = 0.",
    "variables": [
      {
        "symbol": "c",
        "meaning": "Stationary critical point where f'(c) = 0",
        "unit": "Real number"
      },
      {
        "symbol": "f''(c)",
        "meaning": "Second derivative (concavity) at c",
        "unit": "Curvature"
      }
    ],
    "validity": [
      "f must be twice differentiable in a neighborhood of c."
    ],
    "examApplication": "Standard optimization problems: maximizing volume, minimizing surface area or distance.",
    "iiserTips": "If f''(c) = 0, check the first derivative sign change: (+) to (-) is a maximum, (-) to (+) is a minimum, no sign change is an inflection point.",
    "commonTrap": "Concluding that f''(c) = 0 means an inflection point; for f(x) = x^4 at 0, f''(0) = 0 but x = 0 is a local MINIMUM!",
    "crossRefs": [
      "Module 9",
      "Formula 11"
    ],
    "isHighYield": true
  },
  {
    "id": "f-13",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Mean Value Theorems (Rolle & LMVT)",
    "title": "Lagrange's Mean Value Theorem (LMVT) & Rolle's Theorem",
    "latex": "f \\in C[a, b], \\; f \\in D(a, b) \\implies \\exists c \\in (a, b) : f'(c) = \\frac{f(b) - f(a)}{b - a} \\quad (\\text{Rolle if } f(a) = f(b) \\implies f'(c) = 0)",
    "description": "There exists at least one point c in (a, b) where the tangent is parallel to the secant line joining endpoints (a, f(a)) and (b, f(b)).",
    "variables": [
      {
        "symbol": "[a, b]",
        "meaning": "Closed interval where f is continuous",
        "unit": "Interval"
      },
      {
        "symbol": "c",
        "meaning": "Point in open interval (a, b) where tangent matches secant slope",
        "unit": "Point"
      }
    ],
    "validity": [
      "f must be continuous on [a, b] AND differentiable on (a, b)."
    ],
    "examApplication": "Proving inequalities (e.g., e^x > 1 + x), proving uniqueness of roots, and finding c explicitly.",
    "iiserTips": "Rolle's theorem is the special case where secant slope is zero: f(a) = f(b) \\implies f'(c) = 0.",
    "commonTrap": "Applying Rolle or LMVT when f is not differentiable at even one point inside (a, b) (e.g. f(x) = |x| on [-1, 1]).",
    "crossRefs": [
      "Module 10",
      "Formula 1"
    ],
    "isHighYield": true
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Parametric Differentiation",
    "severity": "critical",
    "title": "False Formula for Second Derivative of Parametric Curves",
    "description": "Writing d^2y/dx^2 = (d^2y/dt^2) / (d^2x/dt^2).",
    "wrongAssumption": "\\frac{d^2y}{dx^2} = \\frac{y''(t)}{x''(t)}.",
    "correctRule": "\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\div \\frac{dx}{dt} = \\frac{1}{x'(t)} \\frac{d}{dt}\\left(\\frac{y'(t)}{x'(t)}\\right).",
    "trapScenario": "For x = a cos t, y = a sin t: y''/x'' = -sin t / -cos t = tan t, but TRUE d^2y/dx^2 is -1/(a sin^3 t) = -1/a csc^3 t!"
  },
  {
    "id": "trap-02",
    "category": "Differentiability vs Continuity",
    "severity": "critical",
    "title": "Assuming Continuity Guarantees Differentiability",
    "description": "Believing that if a function has no breaks, its derivative must exist.",
    "wrongAssumption": "Continuous everywhere implies differentiable everywhere.",
    "correctRule": "f(x) = |x| has a sharp corner at x = 0; LHD = -1 != RHD = 1. Continuous, but NOT differentiable.",
    "trapScenario": "Questions asking for points where f(x) = |x - 1| + |x - 2| is NOT differentiable: x = 1 and x = 2."
  },
  {
    "id": "trap-03",
    "category": "Quotient Rule Order",
    "severity": "high",
    "title": "Swapping Numerator Terms in Quotient Rule",
    "description": "Writing (uv' - u'v) / v^2 instead of (u'v - uv') / v^2.",
    "wrongAssumption": "Quotient rule numerator can be subtracted in either order.",
    "correctRule": "Always differentiate the TOP first: \\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{u'v - uv'}{v^2}.",
    "trapScenario": "Introduces a global sign error into the slope of tangents and critical point tests."
  },
  {
    "id": "trap-04",
    "category": "Inflection Points",
    "severity": "high",
    "title": "Assuming f''(c) = 0 Implies a Point of Inflection",
    "description": "Classifying x = c as an inflection point solely because the second derivative vanishes.",
    "wrongAssumption": "f''(c) = 0 \\implies Inflection point.",
    "correctRule": "An inflection point requires a SIGN CHANGE of f''(x) across c. For f(x) = x^4, f''(0) = 0, but f''(x) = 12x^2 >= 0 everywhere (local minimum, not inflection!).",
    "trapScenario": "Questions giving f(x) = x^4 - 2x^2 and asking for number of inflection points."
  },
  {
    "id": "trap-05",
    "category": "Logarithmic Differentiation",
    "severity": "medium",
    "title": "Applying Power Rule to Functions with Variable Exponents",
    "description": "Writing d/dx [x^x] = x * x^{x-1} = x^x.",
    "wrongAssumption": "\\frac{d}{dx} x^x = x^x or x x^{x-1}.",
    "correctRule": "Both base and exponent vary! Take logs: y = x^x \\implies \\ln y = x \\ln x \\implies y'/y = 1 + \\ln x \\implies y' = x^x(1 + \\ln x).",
    "trapScenario": "Missing the factor (1 + ln x) completely."
  },
  {
    "id": "trap-06",
    "category": "Chain Rule Inner Derivative",
    "severity": "medium",
    "title": "Forgetting the Inner Derivative of Arguments",
    "description": "Differentiating sin(2x) as cos(2x) without multiplying by 2.",
    "wrongAssumption": "\\frac{d}{dx}\\sin(2x) = \\cos(2x).",
    "correctRule": "\\frac{d}{dx}\\sin(2x) = 2 \\cos(2x). Always multiply by d/dx of the inner argument.",
    "trapScenario": "Underestimating rate of change by a factor of 2, leading to incorrect tangent slope."
  },
  {
    "id": "trap-07",
    "category": "Rolle's Theorem Hypotheses",
    "severity": "high",
    "title": "Applying Rolle's Theorem When f(a) != f(b)",
    "description": "Asserting f'(c) = 0 without checking that the function takes equal values at interval endpoints.",
    "wrongAssumption": "Continuous and differentiable on [a, b] guarantees a zero derivative.",
    "correctRule": "Rolle requires f(a) = f(b). If f(a) != f(b), use LMVT, which guarantees f'(c) = [f(b) - f(a)] / (b - a) != 0.",
    "trapScenario": "Using Rolle's theorem on f(x) = x^2 on [0, 2]: f(0) = 0 != f(2) = 4, f'(x) = 2x is never 0 in (0, 2)."
  },
  {
    "id": "trap-08",
    "category": "Tangent Equation Slope",
    "severity": "medium",
    "title": "Using External Point Coordinates as Tangency Point",
    "description": "Plugging an external point (h, k) directly into the point-slope formula as (x0, y0).",
    "wrongAssumption": "Tangent from (0, 0) to y = x^2 has equation y - 0 = f'(0)(x - 0).",
    "correctRule": "First set up the tangent at an unknown point (t, t^2): y - t^2 = 2t(x - t), THEN substitute the external point (0, 0) to solve for t.",
    "trapScenario": "External point tangents require solving for the tangency parameter t."
  },
  {
    "id": "trap-09",
    "category": "Strict Monotonicity",
    "severity": "medium",
    "title": "Assuming f'(x) = 0 at a Single Point Violates Strict Monotonicity",
    "description": "Believing that f(x) = x^3 is not strictly increasing because f'(0) = 0.",
    "wrongAssumption": "Strictly increasing requires f'(x) > 0 strictly everywhere with no exceptions.",
    "correctRule": "If f'(x) >= 0 and vanishes ONLY at isolated points without staying zero over an interval, f is STILL strictly increasing.",
    "trapScenario": "Classifying f(x) = x + sin x as non-monotonic because f'(x) = 1 + cos x = 0 at odd multiples of π."
  },
  {
    "id": "trap-10",
    "category": "Subnormal and Subtangent",
    "severity": "medium",
    "title": "Confusing Subtangent with Subnormal",
    "description": "Mixing up |y / m| and |y * m|.",
    "wrongAssumption": "Subtangent = y * m.",
    "correctRule": "Subtangent = |y / m| (divided by slope); Subnormal = |y * m| (multiplied by slope).",
    "trapScenario": "Questions asking for the curve whose subnormal is constant: y dy/dx = c -> y^2 = 2cx + k (a parabola)."
  },
  {
    "id": "trap-11",
    "category": "Inverse Trig Derivative Sign",
    "severity": "medium",
    "title": "Sign Confusion in Inverse Trig Derivatives",
    "description": "Giving positive derivative for arccos or arccot.",
    "wrongAssumption": "\\frac{d}{dx}\\cos^{-1} x = \\frac{1}{\\sqrt{1 - x^2}}.",
    "correctRule": "d/dx[cos^-1 x] = -1 / \\sqrt{1 - x^2}. The co-inverse functions have NEGATIVE derivatives.",
    "trapScenario": "Sign errors in calculus integrals and differential equations involving inverse trigs."
  },
  {
    "id": "trap-12",
    "category": "Second Derivative Test Failure",
    "severity": "medium",
    "title": "Declaring No Extrema When f''(c) = 0",
    "description": "Assuming that f''(c) = 0 means the critical point cannot be a local extremum.",
    "wrongAssumption": "f''(c) = 0 means no maximum or minimum exists.",
    "correctRule": "f''(c) = 0 merely means the second derivative test is INCONCLUSIVE. Fall back to the First Derivative Test!",
    "trapScenario": "For f(x) = x^4, f''(0) = 0, but f' changes from (-) to (+) across 0, so x = 0 is a local minimum."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "Product and Chain Rule Composite Evaluation",
    "module": "Core Rules",
    "given": "f(x) = x^2 \\sin(3x); find f'(\\pi/6)",
    "formula": "f'(x) = 2x \\sin(3x) + 3x^2 \\cos(3x)",
    "calculation": "At x = \\pi/6: 3x = \\pi/2; \\sin(\\pi/2) = 1, \\cos(\\pi/2) = 0 -> f'(\\pi/6) = 2(\\pi/6)(1) + 3(\\pi^2/36)(0) = \\pi/3",
    "result": "\\pi/3 \\approx 1.047",
    "unit": "Slope",
    "keyTakeaway": "Cosine term vanishes at π/2, leaving cleanly π/3."
  },
  {
    "id": "test-02",
    "title": "Critical Point and Minimum of x^x",
    "module": "Exp & Log Diff",
    "given": "f(x) = x^x \\; (x > 0)",
    "formula": "f'(x) = x^x (1 + \\ln x) = 0",
    "calculation": "1 + \\ln x = 0 -> \\ln x = -1 -> x = 1/e; f(1/e) = (1/e)^{1/e} = e^{-1/e}",
    "result": "x = 1/e, \\; f(1/e) = e^{-1/e} \\approx 0.692",
    "unit": "Minimum Point",
    "keyTakeaway": "The global minimum of x^x occurs strictly at x = 1/e."
  },
  {
    "id": "test-03",
    "title": "Parametric Second Derivative Evaluation",
    "module": "Implicit & Parametric",
    "given": "x = a \\cos t, \\; y = a \\sin t; find d^2y/dx^2 \\text{ at } t = \\pi/4",
    "formula": "\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}(dy/dx)}{dx/dt} = -\\frac{1}{a \\sin^3 t}",
    "calculation": "dy/dx = (a \\cos t)/(-a \\sin t) = -\\cot t; \\frac{d}{dt}(-\\cot t) = \\csc^2 t; dx/dt = -a \\sin t -> d^2y/dx^2 = \\frac{\\csc^2 t}{-a \\sin t} = -\\frac{1}{a \\sin^3 t}; \\text{At } t=\\pi/4: \\sin(\\pi/4) = 1/\\sqrt{2} -> -\\frac{1}{a (1/2\\sqrt{2})} = -\\frac{2\\sqrt{2}}{a}",
    "result": "-\\frac{2\\sqrt{2}}{a}",
    "unit": "Curvature",
    "keyTakeaway": "Dividing by dx/dt produces the correct power of sin^3 t in the denominator."
  },
  {
    "id": "test-04",
    "title": "Tangent Line to Parabola",
    "module": "Tangents & Normals",
    "given": "y^2 = 4x \\text{ at point } (1, 2)",
    "formula": "y - y_0 = m(x - x_0) \\quad \\text{where } m = \\frac{2}{y_0}",
    "calculation": "2y dy/dx = 4 -> dy/dx = 2/y; at (1, 2): m = 2/2 = 1; Equation: y - 2 = 1(x - 1) -> x - y + 1 = 0",
    "result": "x - y + 1 = 0",
    "unit": "Line Equation",
    "keyTakeaway": "The tangent to y^2 = 4ax at (x0, y0) is yy0 = 2a(x + x0)."
  },
  {
    "id": "test-05",
    "title": "Lagrange MVT Point Determination",
    "module": "Rolle & LMVT",
    "given": "f(x) = x^2 - 4x + 3 \\text{ on } [1, 4]",
    "formula": "f'(c) = \\frac{f(b) - f(a)}{b - a}",
    "calculation": "f(1) = 1 - 4 + 3 = 0; f(4) = 16 - 16 + 3 = 3; Secant slope = (3 - 0)/(4 - 1) = 3/3 = 1; f'(c) = 2c - 4 = 1 -> 2c = 5 -> c = 2.5 \\in (1, 4)",
    "result": "c = 2.5",
    "unit": "Point in Interval",
    "keyTakeaway": "For any quadratic, the LMVT point c is always exactly the midpoint: (a + b)/2 = (1 + 4)/2 = 2.5."
  },
  {
    "id": "test-06",
    "title": "Global Maximum of (ln x)/x",
    "module": "Maxima & Minima",
    "given": "f(x) = \\frac{\\ln x}{x} \\; (x > 0)",
    "formula": "f'(x) = \\frac{1 - \\ln x}{x^2} = 0",
    "calculation": "1 - \\ln x = 0 -> \\ln x = 1 -> x = e; f''(e) = ( -1/e \\cdot e^2 - 2e(0) ) / e^4 = -e/e^4 = -1/e^3 < 0 (Maximum!) -> f(e) = 1/e",
    "result": "x = e, \\; f(e) = 1/e \\approx 0.368",
    "unit": "Maximum Value",
    "keyTakeaway": "Proves ln(pi)/pi < ln(e)/e = 1/e -> pi ln e < e ln pi -> ln(e^pi) > ln(pi^e) -> e^pi > pi^e."
  },
  {
    "id": "test-07",
    "title": "Rate of Change of Sphere Volume vs Surface Area",
    "module": "Core Rules",
    "given": "V = \\frac{4}{3}\\pi r^3, \\; S = 4\\pi r^2",
    "formula": "\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt} = S \\frac{dr}{dt}",
    "calculation": "If dr/dt = 2 cm/s and r = 5 cm: S = 4\\pi(25) = 100\\pi; dV/dt = (100\\pi)(2) = 200\\pi \\text{ cm}^3/\\text{s}",
    "result": "200\\pi \\approx 628.32 \\text{ cm}^3/\\text{s}",
    "unit": "cm^3/s",
    "keyTakeaway": "Derivative of volume with respect to radius equals surface area: dV/dr = S."
  },
  {
    "id": "test-08",
    "title": "Subnormal of Parabola Invariance",
    "module": "Tangents & Normals",
    "given": "y^2 = 4ax",
    "formula": "\\text{Subnormal} = |y \\cdot y'|",
    "calculation": "2y y' = 4a -> y y' = 2a -> \\text{Subnormal} = |2a| (Constant for all points on parabola!)",
    "result": "2a \\text{ (Constant)}",
    "unit": "Length",
    "keyTakeaway": "The subnormal of any standard parabola is independent of the point of contact."
  },
  {
    "id": "test-09",
    "title": "Point of Inflection in Cubic Polynomial",
    "module": "Maxima & Minima",
    "given": "f(x) = x^3 - 6x^2 + 9x + 1",
    "formula": "f''(x) = 6x - 12 = 0",
    "calculation": "6x - 12 = 0 -> x = 2; f''(x) changes sign from (-) for x < 2 to (+) for x > 2; f(2) = 8 - 24 + 18 + 1 = 3 -> Inflection point (2, 3)",
    "result": "(2, 3)",
    "unit": "Coordinates",
    "keyTakeaway": "Cubic curves always possess exactly one point of inflection at x = -b/(3a)."
  },
  {
    "id": "test-10",
    "title": "Rolle's Theorem Parameter Verification",
    "module": "Rolle & LMVT",
    "given": "f(x) = \\sin x \\text{ on } [0, \\pi]",
    "formula": "f(0) = f(\\pi) = 0 \\implies f'(c) = \\cos c = 0",
    "calculation": "\\cos c = 0 \\text{ for } c \\in (0, \\pi) -> c = \\pi/2 \\in (0, \\pi)",
    "result": "c = \\pi/2",
    "unit": "Point",
    "keyTakeaway": "Horizontal tangent of sine occurs at its crest c = π/2."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Elementary Derivatives Master Reference Table",
    "subtitle": "Complete list of basic, trigonometric, inverse trigonometric, exponential and logarithmic derivatives",
    "headers": [
      "Function f(x)",
      "Derivative f'(x)",
      "Domain of Differentiability",
      "Key Restriction"
    ],
    "rows": [
      [
        "x^n",
        "n x^{n-1}",
        "\\mathbb{R} \\; (n \\in \\mathbb{N})",
        "x > 0 if n is not an integer"
      ],
      [
        "\\sin x",
        "\\cos x",
        "\\mathbb{R}",
        "Angle in radians"
      ],
      [
        "\\cos x",
        "-\\sin x",
        "\\mathbb{R}",
        "Minus sign required"
      ],
      [
        "\\tan x",
        "\\sec^2 x",
        "x \\neq (2k+1)\\pi/2",
        "Undefined at vertical asymptotes"
      ],
      [
        "\\cot x",
        "-\\csc^2 x",
        "x \\neq k\\pi",
        "Minus sign required"
      ],
      [
        "\\sec x",
        "\\sec x \\tan x",
        "x \\neq (2k+1)\\pi/2",
        "Secant times tangent"
      ],
      [
        "\\csc x",
        "-\\csc x \\cot x",
        "x \\neq k\\pi",
        "Minus sign required"
      ],
      [
        "e^x",
        "e^x",
        "\\mathbb{R}",
        "Own derivative"
      ],
      [
        "a^x",
        "a^x \\ln a",
        "\\mathbb{R}",
        "a > 0, a \\neq 1"
      ],
      [
        "\\ln|x|",
        "\\frac{1}{x}",
        "x \\neq 0",
        "Applies to negative x as well"
      ],
      [
        "\\sin^{-1} x",
        "\\frac{1}{\\sqrt{1 - x^2}}",
        "(-1, 1)",
        "Open interval strictly"
      ],
      [
        "\\cos^{-1} x",
        "\\frac{-1}{\\sqrt{1 - x^2}}",
        "(-1, 1)",
        "Exact negative of arcsin"
      ],
      [
        "\\tan^{-1} x",
        "\\frac{1}{1 + x^2}",
        "\\mathbb{R}",
        "No square root in denominator"
      ]
    ],
    "keyTakeaway": "All trigonometric co-functions have negative signs in their derivatives."
  },
  {
    "id": "t02",
    "title": "T02: Differentiability vs Continuity Comprehensive Comparison",
    "subtitle": "Relationships, counter-examples, and diagnostic tests at critical points",
    "headers": [
      "Property",
      "Continuity at x = a",
      "Differentiability at x = a",
      "Relationship & Examples"
    ],
    "rows": [
      [
        "Definition",
        "\\lim_{x \\to a} f(x) = f(a)",
        "\\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h} = L",
        "Diff \\implies Cont; Cont \\nRightarrow Diff"
      ],
      [
        "Geometric Meaning",
        "No break or hole in curve",
        "Unique, non-vertical tangent exists",
        "Corner/cusp is continuous but not differentiable"
      ],
      [
        "Standard Counter-Example",
        "f(x) = |x| at x = 0",
        "Continuous at 0 (f(0) = 0)",
        "LHD = -1 \\neq RHD = +1 (Not differentiable)"
      ],
      [
        "Vertical Tangent Example",
        "f(x) = x^{1/3} at x = 0",
        "Continuous at 0 (f(0) = 0)",
        "f'(x) = 1/(3x^{2/3}) \\to \\infty (Infinite slope)"
      ],
      [
        "Discontinuous Function",
        "f(x) = [x] at x = 1",
        "Discontinuous (LHL = 0, RHL = 1)",
        "Automatically non-differentiable"
      ]
    ],
    "keyTakeaway": "A continuous function can fail to be differentiable in two ways: by having a sharp corner (LHD != RHD) or a vertical tangent (|f'| -> inf)."
  },
  {
    "id": "t03",
    "title": "T03: First vs Second Derivative Diagnostic Matrix",
    "subtitle": "Determining monotonicity, concavity, extrema, and points of inflection",
    "headers": [
      "Derivative Condition",
      "Geometric Behavior of f(x)",
      "Classification",
      "Action / Next Step"
    ],
    "rows": [
      [
        "f'(x) > 0",
        "Graph rises from left to right",
        "Strictly Increasing",
        "No extremum"
      ],
      [
        "f'(x) < 0",
        "Graph falls from left to right",
        "Strictly Decreasing",
        "No extremum"
      ],
      [
        "f'(c) = 0 \\text{ and } f''(c) < 0",
        "Concave down (cap shape)",
        "Local Maximum",
        "Maximum value = f(c)"
      ],
      [
        "f'(c) = 0 \\text{ and } f''(c) > 0",
        "Concave up (cup shape)",
        "Local Minimum",
        "Minimum value = f(c)"
      ],
      [
        "f''(x) > 0",
        "Tangent lines lie below curve",
        "Concave Upwards",
        "f'(x) is increasing"
      ],
      [
        "f''(x) < 0",
        "Tangent lines lie above curve",
        "Concave Downwards",
        "f'(x) is decreasing"
      ],
      [
        "f''(c) = 0 \\text{ with sign change}",
        "Concavity switches across x = c",
        "Point of Inflection",
        "Tangent crosses the curve at (c, f(c))"
      ]
    ],
    "keyTakeaway": "First derivative gives direction (increasing/decreasing); second derivative gives curvature/concavity."
  },
  {
    "id": "t04",
    "title": "T04: Tangent, Normal & Sub-Segment Geometric Lengths",
    "subtitle": "Length formulas for tangent, normal, subtangent, and subnormal at P(x0, y0)",
    "headers": [
      "Geometric Segment",
      "Formula",
      "Slope Dependency m = f'(x0)",
      "Geometric Orientation"
    ],
    "rows": [
      [
        "Tangent Line Equation",
        "y - y_0 = m(x - x_0)",
        "Slope m",
        "Touches curve at (x0, y0)"
      ],
      [
        "Normal Line Equation",
        "y - y_0 = -\\frac{1}{m}(x - x_0)",
        "Slope -1/m",
        "Perpendicular to tangent at (x0, y0)"
      ],
      [
        "Length of Subtangent",
        "ST = \\left|\\frac{y_0}{m}\\right|",
        "Inversely proportional to slope |m|",
        "Projection of tangent on X-axis"
      ],
      [
        "Length of Subnormal",
        "SN = |y_0 \\cdot m|",
        "Directly proportional to slope |m|",
        "Projection of normal on X-axis"
      ],
      [
        "Length of Tangent",
        "PT = \\left|\\frac{y_0}{m}\\right| \\sqrt{1 + m^2}",
        "Hypotenuse of subtangent triangle",
        "Segment from point to X-intercept"
      ],
      [
        "Length of Normal",
        "PN = |y_0| \\sqrt{1 + m^2}",
        "Hypotenuse of subnormal triangle",
        "Segment from point to X-intercept"
      ]
    ],
    "keyTakeaway": "For any parabola y^2 = 4ax, the subnormal is CONSTANT and equals 2a for all points."
  },
  {
    "id": "t05",
    "title": "T05: Rolle's Theorem vs Lagrange's MVT Comparison",
    "subtitle": "Hypotheses, geometric interpretations, and physical meanings of mean value theorems",
    "headers": [
      "Feature",
      "Rolle's Theorem",
      "Lagrange's Mean Value Theorem (LMVT)"
    ],
    "rows": [
      [
        "Continuity Requirement",
        "Continuous on [a, b]",
        "Continuous on [a, b]"
      ],
      [
        "Differentiability",
        "Differentiable on (a, b)",
        "Differentiable on (a, b)"
      ],
      [
        "Boundary Value Condition",
        "f(a) = f(b) (Mandatory)",
        "None (f(a) and f(b) can be any values)"
      ],
      [
        "Conclusion",
        "\\exists c \\in (a, b) : f'(c) = 0",
        "\\exists c \\in (a, b) : f'(c) = \\frac{f(b) - f(a)}{b - a}"
      ],
      [
        "Geometric Meaning",
        "Horizontal tangent somewhere in (a, b)",
        "Tangent parallel to chord connecting endpoints"
      ],
      [
        "Physical Interpretation",
        "If average velocity is zero, instantaneous velocity is zero somewhere",
        "Instantaneous speed equals average speed somewhere on the trip"
      ]
    ],
    "keyTakeaway": "Rolle's theorem guarantees a stationary point; LMVT generalizes it to any non-horizontal secant chord."
  },
  {
    "id": "t06",
    "title": "T06: Common Functions and Their Derivatives at Critical Points",
    "subtitle": "Special points of interest, vertical slopes, and extrema for benchmark functions",
    "headers": [
      "Function f(x)",
      "Derivative f'(x)",
      "Critical Points",
      "Nature at Critical Point"
    ],
    "rows": [
      [
        "x^x \\; (x > 0)",
        "x^x(1 + \\ln x)",
        "x = 1/e \\approx 0.368",
        "Global Minimum: f(1/e) = e^{-1/e} \\approx 0.692"
      ],
      [
        "\\frac{\\ln x}{x} \\; (x > 0)",
        "\\frac{1 - \\ln x}{x^2}",
        "x = e \\approx 2.718",
        "Global Maximum: f(e) = 1/e \\approx 0.368 \\implies e^\\pi > \\pi^e"
      ],
      [
        "x e^{-x}",
        "e^{-x}(1 - x)",
        "x = 1",
        "Global Maximum: f(1) = 1/e"
      ],
      [
        "x + \\frac{1}{x} \\; (x > 0)",
        "1 - \\frac{1}{x^2}",
        "x = 1",
        "Local Minimum: f(1) = 2 (by AM-GM)"
      ],
      [
        "|x|^3",
        "3x|x|",
        "x = 0",
        "Differentiable at 0 (f'(0) = 0, f''(0) = 0), point of inflection"
      ]
    ],
    "keyTakeaway": "The maximum of (ln x)/x occurring at x = e proves the famous inequality e^pi > pi^e."
  }
];

export const SEARCH_CHIPS: string[] = [
  "derivative from first principles f'(x) = lim (f(x+h) - f(x))/h",
  "differentiability implies continuity but converse is false",
  "power rule d/dx x^n = n x^(n-1)",
  "product rule Leibniz (u v)' = u' v + u v'",
  "quotient rule (u / v)' = (u' v - u v') / v^2",
  "chain rule for composite functions d/dx f(g(x)) = f'(g(x)) g'(x)",
  "derivatives of trigonometric sin cos tan sec csc cot",
  "derivative of sin x is cos x and cos x is -sin x",
  "derivative of tan x is sec^2 x",
  "derivatives of inverse trigonometric sin^-1 cos^-1 tan^-1",
  "derivative of sin^-1 x = 1 / sqrt(1 - x^2)",
  "derivative of tan^-1 x = 1 / (1 + x^2)",
  "exponential derivative d/dx e^x = e^x and a^x = a^x ln a",
  "logarithmic derivative d/dx ln x = 1/x and log_a x = 1/(x ln a)",
  "implicit differentiation dy/dx using chain rule on y",
  "logarithmic differentiation for variable base and exponent y = u^v",
  "parametric differentiation dy/dx = (dy/dt) / (dx/dt)",
  "second derivative parametric d^2y/dx^2 = (d/dt(dy/dx)) / (dx/dt)",
  "tangent equation y - y0 = f'(x0)(x - x0)",
  "normal equation y - y0 = (-1 / f'(x0))(x - x0)",
  "length of sub-tangent |y / m| and sub-normal |y m|",
  "angle between two curves intersection of tangents",
  "rate of change ds/dt velocity dv/dt acceleration",
  "strictly increasing function f'(x) > 0 for all x",
  "strictly decreasing function f'(x) < 0 for all x",
  "critical points where f'(x) = 0 or f'(x) does not exist",
  "first derivative test sign change for local extrema",
  "second derivative test f''(c) < 0 local max f''(c) > 0 local min",
  "point of inflection where concavity changes f''(x) = 0",
  "Rolle theorem f(a)=f(b) implies f'(c)=0 and Lagrange MVT"
];
