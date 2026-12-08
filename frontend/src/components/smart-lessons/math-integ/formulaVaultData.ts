// =======================================================================
// IISER SmartPrep — Integral Calculus & Areas Vault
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
    "title": "Fundamental Antiderivatives & Power Forms",
    "shortTitle": "Antiderivatives",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Method of Substitution & Transformations",
    "shortTitle": "Substitution Method",
    "cardCount": 4,
    "icon": "Sliders",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Integration by Parts & ILATE Rule",
    "shortTitle": "By Parts & ILATE",
    "cardCount": 3,
    "icon": "Split",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Special Exponential Form e^x[f(x) + f'(x)]",
    "shortTitle": "Special Exp Integrals",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Partial Fractions & Rational Integrals",
    "shortTitle": "Partial Fractions",
    "cardCount": 3,
    "icon": "Divide",
    "accent": "rose"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Standard Quadratic & Radical Forms",
    "shortTitle": "Standard Quadratic Forms",
    "cardCount": 4,
    "icon": "Sigma",
    "accent": "cyan"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Definite Integrals & Fundamental Theorem",
    "shortTitle": "Fundamental Theorem",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "amber"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "King's Property & Definite Symmetries",
    "shortTitle": "King's Rule & Symmetries",
    "cardCount": 4,
    "icon": "Scale",
    "accent": "emerald"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Leibniz Integral Rule & Riemann Sums",
    "shortTitle": "Leibniz Rule & Sums",
    "cardCount": 3,
    "icon": "Zap",
    "accent": "purple"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Area Under Curves & Between Intersections",
    "shortTitle": "Area Under Curves",
    "cardCount": 4,
    "icon": "Maximize2",
    "accent": "rose"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Fundamental Antiderivatives & Power Forms",
    "title": "General Power Rule for Antiderivatives",
    "latex": "\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1); \\quad \\int \\frac{1}{x} \\, dx = \\ln|x| + C",
    "description": "The fundamental power rule of integration as the inverse operation of differentiation, with the critical logarithmic exception at n = -1.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Real exponent (n != -1)",
        "unit": "Exponent"
      },
      {
        "symbol": "C",
        "meaning": "Arbitrary constant of integration",
        "unit": "Constant"
      },
      {
        "symbol": "|x|",
        "meaning": "Absolute value ensuring positive logarithmic argument",
        "unit": "Real number"
      }
    ],
    "validity": [
      "Power rule requires n != -1. For n = -1, antiderivative is strictly ln|x|."
    ],
    "examApplication": "Every integral problem requires algebraic power reduction before evaluation.",
    "iiserTips": "Never omit the absolute value in ln|x|! When integrating over negative intervals, ln(-x) is positive and well-defined.",
    "commonTrap": "Applying the power rule to x^{-1} and writing x^0 / 0 = undefined instead of ln|x|.",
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
    "category": "Fundamental Antiderivatives & Power Forms",
    "title": "Standard Trigonometric Integrals",
    "latex": "\\int \\sin x \\, dx = -\\cos x + C, \\quad \\int \\cos x \\, dx = \\sin x + C, \\quad \\int \\sec^2 x \\, dx = \\tan x + C, \\quad \\int \\csc^2 x \\, dx = -\\cot x + C",
    "description": "Basic antiderivatives of trigonometric functions derived from elementary differentiation rules.",
    "variables": [
      {
        "symbol": "x",
        "meaning": "Angle measured in radians",
        "unit": "Radians"
      },
      {
        "symbol": "C",
        "meaning": "Constant of integration",
        "unit": "Constant"
      }
    ],
    "validity": [
      "x in domain of definition."
    ],
    "examApplication": "Standard trigonometric substitution and indefinite integrals.",
    "iiserTips": "Notice: integral of sin x has a MINUS sign (-cos x), while derivative of sin x has a plus sign (+cos x).",
    "commonTrap": "Forgetting the minus sign when integrating sin x (writing +cos x instead of -cos x).",
    "crossRefs": [
      "Module 1",
      "Formula 3"
    ],
    "isHighYield": true
  },
  {
    "id": "f-03",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Fundamental Antiderivatives & Power Forms",
    "title": "Logarithmic Trigonometric Integrals",
    "latex": "\\int \\tan x \\, dx = \\ln|\\sec x| + C, \\quad \\int \\cot x \\, dx = \\ln|\\sin x| + C, \\quad \\int \\sec x \\, dx = \\ln|\\sec x + \\tan x| + C",
    "description": "Antiderivatives of non-square trigonometric functions expressed as natural logarithms of trigonometric linear combinations.",
    "variables": [
      {
        "symbol": "x",
        "meaning": "Angle argument",
        "unit": "Radians"
      }
    ],
    "validity": [
      "x in natural domain (sec x != 0, sin x != 0)."
    ],
    "examApplication": "Frequent step in rational trigonometric integrals and trigonometric substitutions.",
    "iiserTips": "Another form for secant: \\int \\sec x \\, dx = \\ln|\\tan(\\frac{\\pi}{4} + \\frac{x}{2})| + C.",
    "commonTrap": "Confusing \\int \\sec^2 x \\, dx = \\tan x with \\int \\sec x \\, dx = \\ln|\\sec x + \\tan x|.",
    "crossRefs": [
      "Module 1",
      "Formula 2"
    ],
    "isHighYield": true
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Method of Substitution & Transformations",
    "title": "Integration by Substitution (u-Substitution)",
    "latex": "\\int f(g(x)) g'(x) \\, dx = \\int f(u) \\, du \\quad \\text{where } u = g(x)",
    "description": "Reverses the chain rule by identifying an inner function u = g(x) whose derivative du = g'(x) dx appears in the integrand.",
    "variables": [
      {
        "symbol": "u = g(x)",
        "meaning": "Substitution variable",
        "unit": "Function"
      },
      {
        "symbol": "du = g'(x) dx",
        "meaning": "Differential element",
        "unit": "Differential"
      }
    ],
    "validity": [
      "g must be differentiable, and f continuous on the range of g."
    ],
    "examApplication": "Standard technique for almost all non-elementary integrals in IISER IAT.",
    "iiserTips": "For definite integrals, ALWAYS change the limits of integration simultaneously: \\int_a^b f(g(x)) g'(x) dx = \\int_{g(a)}^{g(b)} f(u) du.",
    "commonTrap": "Substituting u = g(x) but forgetting to replace dx with du / g'(x) (leaving mixed x and u variables).",
    "crossRefs": [
      "Module 2",
      "Formula 5"
    ],
    "isHighYield": true
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Integration by Parts & ILATE Rule",
    "title": "Integration by Parts & ILATE Priority",
    "latex": "\\int u \\, v \\, dx = u \\int v \\, dx - \\int \\left( u' \\int v \\, dx \\right) dx \\quad \\text{Priority: } \\text{I} > \\text{L} > \\text{A} > \\text{T} > \\text{E}",
    "description": "Reverses the product rule: u is chosen by priority Inverse > Logarithmic > Algebraic > Trigonometric > Exponential.",
    "variables": [
      {
        "symbol": "u",
        "meaning": "First function (differentiated in second integral)",
        "unit": "Function"
      },
      {
        "symbol": "v",
        "meaning": "Second function (integrated twice)",
        "unit": "Function"
      }
    ],
    "validity": [
      "Both u and v must be continuously differentiable."
    ],
    "examApplication": "Integrating products like x sin x, x^2 e^x, and single functions like ln x (written as 1 * ln x).",
    "iiserTips": "For single functions like \\int \\ln x \\, dx or \\int \\sin^{-1} x \\, dx, choose u = f(x) and v = 1.",
    "commonTrap": "Choosing an easy-to-differentiate exponential as u and hard-to-integrate trig as v (violating ILATE).",
    "crossRefs": [
      "Module 3",
      "Formula 6"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Special Exponential Form e^x[f(x) + f'(x)]",
    "title": "Special Exponential Antiderivative Form",
    "latex": "\\int e^x \\left[ f(x) + f'(x) \\right] dx = e^x f(x) + C, \\quad \\int e^{kx} \\left[ k f(x) + f'(x) \\right] dx = e^{kx} f(x) + C",
    "description": "Recognizes the product rule derivative d/dx[e^x f(x)] = e^x f'(x) + e^x f(x) to evaluate integrals in one step.",
    "variables": [
      {
        "symbol": "f(x)",
        "meaning": "Primary function",
        "unit": "Function"
      },
      {
        "symbol": "f'(x)",
        "meaning": "Exact first derivative of f(x)",
        "unit": "Derivative"
      },
      {
        "symbol": "e^x",
        "meaning": "Natural exponential multiplier",
        "unit": "Exponential"
      }
    ],
    "validity": [
      "Integrand must match the exact sum of a function and its derivative."
    ],
    "examApplication": "One of the most frequently asked templates in IISER IAT mathematics.",
    "iiserTips": "For \\int \\frac{x e^x}{(x+1)^2} dx, write x = (x + 1) - 1 \\implies e^x [1/(x+1) - 1/(x+1)^2] = e^x / (x + 1).",
    "commonTrap": "Missing a sign in f'(x), e.g., for f(x) = 1/x, f'(x) = -1/x^2 (requires minus sign!).",
    "crossRefs": [
      "Module 4",
      "Formula 5"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Standard Quadratic & Radical Forms",
    "title": "Standard Quadratic Reciprocal Integrals",
    "latex": "\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a} \\tan^{-1}\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a} \\ln\\left|\\frac{x - a}{x + a}\\right| + C",
    "description": "Exact analytical antiderivatives of reciprocal quadratic polynomials with real roots or complex roots.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Positive constant (a > 0)",
        "unit": "Real number"
      },
      {
        "symbol": "x",
        "meaning": "Integration variable",
        "unit": "Real number"
      }
    ],
    "validity": [
      "a > 0; |x| != a for x^2 - a^2."
    ],
    "examApplication": "Completing the square in denominators Ax^2 + Bx + C to reduce to standard forms.",
    "iiserTips": "Notice: 1/(x^2 + a^2) has factor 1/a, while 1/(x^2 - a^2) has factor 1/(2a).",
    "commonTrap": "Forgetting the 1/a factor in the arctangent integral, or swapping numerator and denominator in ln|(x-a)/(x+a)|.",
    "crossRefs": [
      "Module 6",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Standard Quadratic & Radical Forms",
    "title": "Standard Radical Quadratic Integrals",
    "latex": "\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\left(\\frac{x}{a}\\right) + C, \\quad \\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = \\ln\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C",
    "description": "Antiderivatives involving square roots of quadratic expressions in the denominator.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Positive parameter",
        "unit": "Constant"
      }
    ],
    "validity": [
      "|x| < a for \\sqrt{a^2 - x^2}; x^2 + a^2 > 0; |x| > a for x^2 - a^2."
    ],
    "examApplication": "Standard circular and hyperbolic trigonometric substitutions.",
    "iiserTips": "Notice that \\int 1/\\sqrt{a^2 - x^2} dx has NO 1/a factor in front (unlike arctangent)!",
    "commonTrap": "Writing (1/a) sin^-1(x/a); arcsin does NOT have a 1/a pre-multiplier!",
    "crossRefs": [
      "Module 6",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-09",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Definite Integrals & Fundamental Theorem",
    "title": "Fundamental Theorem of Calculus (FTC)",
    "latex": "\\text{FTC-1: } \\frac{d}{dx} \\int_a^x f(t) \\, dt = f(x), \\quad \\text{FTC-2: } \\int_a^b f(x) \\, dx = F(b) - F(a) \\; (F' = f)",
    "description": "Connects differentiation and integration: FTC-1 establishes accumulation functions, FTC-2 provides net change evaluation.",
    "variables": [
      {
        "symbol": "f(t)",
        "meaning": "Continuous integrand",
        "unit": "Function"
      },
      {
        "symbol": "F(x)",
        "meaning": "Any antiderivative of f (F'(x) = f(x))",
        "unit": "Function"
      },
      {
        "symbol": "a, b",
        "meaning": "Lower and upper integration limits",
        "unit": "Real numbers"
      }
    ],
    "validity": [
      "f must be continuous on the closed interval [a, b]."
    ],
    "examApplication": "The foundation of all definite integral evaluations in physics and mathematics.",
    "iiserTips": "If f has a discontinuity inside [a, b], split the integral at the discontinuity point.",
    "commonTrap": "Applying FTC directly across a vertical asymptote (e.g. \\int_{-1}^1 1/x^2 dx != [-1/x]_{-1}^1 = -2; integral DIVERGES!).",
    "crossRefs": [
      "Module 7",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 8,
    "category": "King's Property & Definite Symmetries",
    "title": "King's Property (Interval Reflection Invariance)",
    "latex": "\\int_a^b f(x) \\, dx = \\int_a^b f(a + b - x) \\, dx, \\quad \\int_0^a f(x) \\, dx = \\int_0^a f(a - x) \\, dx",
    "description": "Reflects the variable across the interval midpoint (x -> a + b - x) leaving the value of the definite integral unchanged.",
    "variables": [
      {
        "symbol": "a, b",
        "meaning": "Lower and upper limits of integration",
        "unit": "Real numbers"
      },
      {
        "symbol": "a + b - x",
        "meaning": "Symmetric reflection coordinate",
        "unit": "Real number"
      }
    ],
    "validity": [
      "f must be integrable on [a, b]."
    ],
    "examApplication": "The single most powerful trick in competitive exams: evaluating I, then adding I + I = 2I to cancel denominators.",
    "iiserTips": "Classic problem: I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} dx. King's gives 2I = \\int_0^{\\pi/2} 1 dx = \\pi/2 \\implies I = \\pi/4.",
    "commonTrap": "Forgetting to divide by 2 after adding the original integral I and reflected integral I.",
    "crossRefs": [
      "Module 8",
      "Formula 11"
    ],
    "isHighYield": true
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 8,
    "category": "King's Property & Definite Symmetries",
    "title": "Even and Odd Function Symmetries",
    "latex": "\\int_{-a}^a f(x) \\, dx = \\begin{cases} 2 \\int_0^a f(x) \\, dx & \\text{if } f(-x) = f(x) \\; (\\text{Even}) \\\\ 0 & \\text{if } f(-x) = -f(x) \\; (\\text{Odd}) \\end{cases}",
    "description": "Symmetric limits [-a, a] eliminate odd function integrands completely to 0 and double even function integrands.",
    "variables": [
      {
        "symbol": "[-a, a]",
        "meaning": "Interval symmetric about the origin",
        "unit": "Interval"
      }
    ],
    "validity": [
      "Domain must be strictly symmetric: [-a, a]."
    ],
    "examApplication": "Instantly eliminates monstrous-looking odd integrands: \\int_{-\\pi}^\\pi x^{2025} \\cos x \\, dx = 0.",
    "iiserTips": "For composite integrands f(x) = (odd) + (even), split and evaluate the odd component to 0 instantly.",
    "commonTrap": "Using the odd function = 0 rule when limits are NOT symmetric (e.g. from 0 to a instead of -a to a).",
    "crossRefs": [
      "Module 8",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-12",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Leibniz Integral Rule & Riemann Sums",
    "title": "Leibniz Rule for Differentiation Under Integral Sign",
    "latex": "\\frac{d}{dx} \\left[ \\int_{u(x)}^{v(x)} f(t) \\, dt \\right] = f(v(x)) \\cdot v'(x) - f(u(x)) \\cdot u'(x)",
    "description": "Differentiates a definite integral with variable upper and lower limits using the chain rule on accumulator functions.",
    "variables": [
      {
        "symbol": "u(x), v(x)",
        "meaning": "Differentiable lower and upper limit functions",
        "unit": "Functions"
      },
      {
        "symbol": "f(t)",
        "meaning": "Continuous integrand",
        "unit": "Function"
      }
    ],
    "validity": [
      "f continuous; u and v differentiable with respect to x."
    ],
    "examApplication": "Evaluating 0/0 limits involving integrals using L'Hôpital's rule.",
    "iiserTips": "Remember both terms: top limit substitution multiplied by v'(x), MINUS bottom limit substitution multiplied by u'(x).",
    "commonTrap": "Forgetting to multiply by the derivative of the limit functions (v'(x) and u'(x)).",
    "crossRefs": [
      "Module 9",
      "Formula 9"
    ],
    "isHighYield": true
  },
  {
    "id": "f-13",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Area Under Curves & Between Intersections",
    "title": "Area Under Curve & Between Two Curves",
    "latex": "A = \\int_a^b |f(x)| \\, dx, \\quad A_{\\text{between}} = \\int_a^b |f(x) - g(x)| \\, dx = \\int_c^d |x_1(y) - x_2(y)| \\, dy",
    "description": "Geometric area enclosed by one or two curves between intersection boundaries.",
    "variables": [
      {
        "symbol": "f(x), g(x)",
        "meaning": "Upper and lower boundary curves",
        "unit": "Length"
      },
      {
        "symbol": "a, b",
        "meaning": "X-coordinates of intersection points",
        "unit": "Length"
      },
      {
        "symbol": "A",
        "meaning": "Enclosed positive geometric area",
        "unit": "Area (units^2)"
      }
    ],
    "validity": [
      "Absolute values ensure area is strictly non-negative."
    ],
    "examApplication": "Finding area between parabola and line, ellipse area (π a b), and circles.",
    "iiserTips": "Standard shortcut: Area enclosed by parabola y^2 = 4ax and line y = mx is A = \\frac{8 a^2}{3 m^3}.",
    "commonTrap": "Integrating f(x) without absolute value when curve crosses below the X-axis (producing negative cancellation).",
    "crossRefs": [
      "Module 10",
      "Formula 9"
    ],
    "isHighYield": true
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Indefinite vs Definite",
    "severity": "critical",
    "title": "Integrating Across a Vertical Asymptote",
    "description": "Applying FTC blindly to functions with infinite discontinuities inside the limits of integration.",
    "wrongAssumption": "\\int_{-1}^1 \\frac{1}{x^2} dx = \\left[-\\frac{1}{x}\\right]_{-1}^1 = -1 - (1) = -2.",
    "correctRule": "1/x^2 is positive everywhere, so its integral CANNOT be negative (-2)! The integrand blows up to infinity at x = 0; the integral diverges.",
    "trapScenario": "IISER IAT distractors include -2 for this divergent improper integral."
  },
  {
    "id": "trap-02",
    "category": "King's Property",
    "severity": "high",
    "title": "Forgetting to Divide by 2 in King's Property",
    "description": "Evaluating I + I = 2I = K and reporting K as the answer instead of K/2.",
    "wrongAssumption": "Answer is \\int_a^b 1 dx = b - a.",
    "correctRule": "Since 2I = \\int_a^b 1 dx = b - a, the actual integral is I = \\frac{b - a}{2}.",
    "trapScenario": "For \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x} dx, options include both π/2 and π/4."
  },
  {
    "id": "trap-03",
    "category": "Substitution Limits",
    "severity": "critical",
    "title": "Failing to Change Integration Limits During u-Substitution",
    "description": "Changing variables from x to u but keeping the original x limits.",
    "wrongAssumption": "\\int_0^1 x e^{x^2} dx = \\left[\\frac{1}{2} e^u\\right]_0^1 = \\frac{1}{2}(e - 1). (Correct only by coincidence when limits are 0 and 1).",
    "correctRule": "Always update limits: when x = a, u = g(a); when x = b, u = g(b). Never evaluate u at original x limits.",
    "trapScenario": "Using original limits when limits are [1, 2]: u goes from 1 to 4, not 1 to 2."
  },
  {
    "id": "trap-04",
    "category": "Area vs Definite Integral",
    "severity": "high",
    "title": "Confusing Net Definite Integral with Geometric Area",
    "description": "Integrating f(x) directly without absolute value when finding enclosed area.",
    "wrongAssumption": "Area under y = sin x from 0 to 2π is \\int_0^{2\\pi} \\sin x dx = [-\\cos x]_0^{2\\pi} = -1 - (-1) = 0.",
    "correctRule": "The definite integral is 0, but the GEOMETRIC AREA is \\int_0^\\pi \\sin x dx + |\\int_\\pi^{2\\pi} \\sin x dx| = 2 + 2 = 4!",
    "trapScenario": "Questions asking for \"area enclosed by y = sin x and X-axis from 0 to 2π\": answer is 4, NOT 0."
  },
  {
    "id": "trap-05",
    "category": "Logarithmic Antiderivative",
    "severity": "medium",
    "title": "Omitting Absolute Value in Logarithmic Integrals",
    "description": "Writing \\int 1/x dx = ln x instead of ln|x|.",
    "wrongAssumption": "\\int_{-2}^{-1} 1/x dx is undefined because ln of negative numbers is undefined.",
    "correctRule": "\\int 1/x dx = \\ln|x| + C \\implies [\\ln|x|]_{-2}^{-1} = \\ln 1 - \\ln 2 = -\\ln 2.",
    "trapScenario": "Integrals over negative intervals require absolute value inside the logarithm."
  },
  {
    "id": "trap-06",
    "category": "Special Exponential Form",
    "severity": "medium",
    "title": "Sign Inversion in f'(x) for e^x[f(x) + f'(x)]",
    "description": "Assuming a plus sign in f'(x) when the derivative naturally carries a negative sign.",
    "wrongAssumption": "\\int e^x \\left(\\frac{1}{x} + \\frac{1}{x^2}\\right) dx = e^x / x.",
    "correctRule": "d/dx[1/x] = -1/x^2. The form requires e^x [1/x - 1/x^2] = e^x / x. With a plus sign, the formula does NOT apply directly!",
    "trapScenario": "Carefully check whether f'(x) is added or subtracted."
  },
  {
    "id": "trap-07",
    "category": "Leibniz Rule Chain Rule",
    "severity": "high",
    "title": "Omitting Limit Derivatives in Leibniz Differentiation",
    "description": "Differentiating an integral accumulator without multiplying by the derivative of the limit functions.",
    "wrongAssumption": "\\frac{d}{dx} \\int_0^{x^2} \\sin t \\, dt = \\sin(x^2).",
    "correctRule": "\\frac{d}{dx} \\int_0^{x^2} \\sin t \\, dt = \\sin(x^2) \\cdot \\frac{d}{dx}(x^2) = 2x \\sin(x^2).",
    "trapScenario": "Missing the factor 2x leads to completely wrong limit values in L'Hôpital problems."
  },
  {
    "id": "trap-08",
    "category": "Radical Quadratic Pre-multipliers",
    "severity": "medium",
    "title": "Adding False 1/a Factor to Arcsin Integral",
    "description": "Writing \\int 1/\\sqrt{a^2 - x^2} dx = (1/a) sin^-1(x/a).",
    "wrongAssumption": "All quadratic reciprocal integrals have a 1/a factor in front.",
    "correctRule": "\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\left(\\frac{x}{a}\\right) + C (NO 1/a factor!). Only \\tan^{-1} has 1/a.",
    "trapScenario": "Dividing the correct answer by a."
  },
  {
    "id": "trap-09",
    "category": "Improper Fraction Decomposition",
    "severity": "medium",
    "title": "Decomposing Rational Functions Without Initial Polynomial Division",
    "description": "Applying partial fractions to P(x)/Q(x) when deg(P) >= deg(Q).",
    "wrongAssumption": "\\frac{x^2 + 1}{x^2 - 1} = \\frac{A}{x - 1} + \\frac{B}{x + 1}.",
    "correctRule": "Since degrees are equal (2 = 2), divide first: \\frac{x^2 + 1}{x^2 - 1} = 1 + \\frac{2}{x^2 - 1} = 1 + \\frac{1}{x - 1} - \\frac{1}{x + 1}.",
    "trapScenario": "Missing the polynomial quotient term 1, which integrates to x."
  },
  {
    "id": "trap-10",
    "category": "Even/Odd Function Domain",
    "severity": "medium",
    "title": "Applying Even/Odd Symmetry to Asymmetric Intervals",
    "description": "Evaluating an odd function to 0 when limits are [0, a] instead of [-a, a].",
    "wrongAssumption": "\\int_0^\\pi \\sin x dx = 0 because sin x is an odd function.",
    "correctRule": "Zero integral strictly requires SYMMETRIC limits [-a, a]. On [0, \\pi], \\int_0^\\pi \\sin x dx = 2!",
    "trapScenario": "Applying zero rule when lower limit is 0 instead of -a."
  },
  {
    "id": "trap-11",
    "category": "Area Between Intersecting Curves",
    "severity": "medium",
    "title": "Subtracting in Wrong Order Between Intersections",
    "description": "Subtracting lower curve from upper curve without checking which is on top.",
    "wrongAssumption": "Area between f and g is always \\int (f - g) dx.",
    "correctRule": "Area is \\int (y_{\\text{upper}} - y_{\\text{lower}}) dx. If curves cross, split into sub-intervals where the sign is constant.",
    "trapScenario": "Negative area cancels out positive area when curves cross over in the interval."
  },
  {
    "id": "trap-12",
    "category": "Integration by Parts Sign",
    "severity": "medium",
    "title": "Minus Sign Error in Integration by Parts",
    "description": "Writing u \\int v dx + \\int u' (\\int v dx) dx.",
    "wrongAssumption": "Integration by parts adds the second integral.",
    "correctRule": "Integration by parts SUBTRACTS the second integral: \\int u v dx = u \\int v dx - \\int (u' \\int v dx) dx.",
    "trapScenario": "Double negative signs when integrating functions like cos x or e^{-x} lead to sign errors."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "King's Property Definite Integral Evaluation",
    "module": "King's Rule & Symmetries",
    "given": "I = \\int_0^{\\pi/2} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x} dx",
    "formula": "I = \\int_0^a f(a - x) dx \\implies 2I = \\int_0^a 1 dx",
    "calculation": "f(\\pi/2 - x) = \\frac{\\cos^3 x}{\\cos^3 x + \\sin^3 x}; I + I = 2I = \\int_0^{\\pi/2} \\frac{\\sin^3 x + \\cos^3 x}{\\sin^3 x + \\cos^3 x} dx = \\int_0^{\\pi/2} 1 dx = \\pi/2 -> I = \\pi/4",
    "result": "\\pi/4 \\approx 0.785",
    "unit": "Exact Integral",
    "keyTakeaway": "King's property cancels the numerator and denominator completely, giving half the interval width."
  },
  {
    "id": "test-02",
    "title": "Special Exponential Form Evaluation",
    "module": "Special Exp Integrals",
    "given": "\\int e^x \\left( \\frac{1}{x} - \\frac{1}{x^2} \\right) dx",
    "formula": "\\int e^x [f(x) + f'(x)] dx = e^x f(x) + C",
    "calculation": "Let f(x) = 1/x \\implies f'(x) = -1/x^2; Integrand is exact form e^x [f(x) + f'(x)] -> e^x (1/x) + C",
    "result": "\\frac{e^x}{x} + C",
    "unit": "Antiderivative",
    "keyTakeaway": "Direct identification of f(x) = 1/x eliminates integration by parts."
  },
  {
    "id": "test-03",
    "title": "Leibniz Rule Differentiation of Definite Integral",
    "module": "Leibniz Rule & Sums",
    "given": "F(x) = \\int_1^{x^2} \\sqrt{t^3 + 1} dt; \\text{ find } F'(2)",
    "formula": "F'(x) = f(v(x)) v'(x)",
    "calculation": "v(x) = x^2, v'(x) = 2x; F'(x) = \\sqrt{(x^2)^3 + 1} \\cdot (2x) = 2x \\sqrt{x^6 + 1}; At x = 2: F'(2) = 2(2) \\sqrt{2^6 + 1} = 4 \\sqrt{64 + 1} = 4\\sqrt{65}",
    "result": "4\\sqrt{65} \\approx 32.25",
    "unit": "Derivative Value",
    "keyTakeaway": "Chain rule multiplier 2x must be included."
  },
  {
    "id": "test-04",
    "title": "Area Between Parabola and Line Shortcut Verification",
    "module": "Area Under Curves",
    "given": "y^2 = 4x \\text{ and } y = x",
    "formula": "A = \\frac{8 a^2}{3 m^3}",
    "calculation": "4a = 4 \\implies a = 1; m = 1 -> A = \\frac{8(1^2)}{3(1^3)} = \\frac{8}{3}; Integration check: intersections at x = 0 and x = 4; \\int_0^4 (2\\sqrt{x} - x) dx = [\\frac{4}{3} x^{3/2} - \\frac{x^2}{2}]_0^4 = \\frac{4}{3}(8) - 8 = \\frac{32}{3} - \\frac{24}{3} = \\frac{8}{3} (Verified)",
    "result": "8/3",
    "unit": "Square Units",
    "keyTakeaway": "The formula 8a^2 / (3m^3) matches the exact double integration result in one line."
  },
  {
    "id": "test-05",
    "title": "Odd Function Symmetry on Symmetric Interval",
    "module": "King's Rule & Symmetries",
    "given": "\\int_{-\\pi/4}^{\\pi/4} \\frac{x^5 + x \\cos x + \\tan x}{x^2 + 1} dx",
    "formula": "f(-x) = -f(x) \\implies \\int_{-a}^a f(x) dx = 0",
    "calculation": "f(-x) = \\frac{(-x)^5 + (-x)\\cos(-x) + \\tan(-x)}{(-x)^2 + 1} = -\\frac{x^5 + x\\cos x + \\tan x}{x^2 + 1} = -f(x); Integrand is strictly ODD -> Integral = 0",
    "result": "0",
    "unit": "Exact Integral",
    "keyTakeaway": "Testing parity f(-x) = -f(x) resolves the integral to zero immediately."
  },
  {
    "id": "test-06",
    "title": "Integration by Parts of Natural Logarithm",
    "module": "By Parts & ILATE",
    "given": "\\int_1^e \\ln x \\, dx",
    "formula": "\\int u v dx = u \\int v dx - \\int (u' \\int v dx) dx",
    "calculation": "u = \\ln x, v = 1; \\int \\ln x dx = x \\ln x - \\int x (1/x) dx = x \\ln x - x; [x \\ln x - x]_1^e = (e \\ln e - e) - (1 \\ln 1 - 1) = (e - e) - (0 - 1) = 0 - (-1) = 1",
    "result": "1",
    "unit": "Exact Value",
    "keyTakeaway": "Antiderivative of ln x is x ln x - x; definite integral from 1 to e equals exactly 1."
  },
  {
    "id": "test-07",
    "title": "Standard Quadratic Arctangent Integral",
    "module": "Standard Quadratic Forms",
    "given": "\\int_0^1 \\frac{dx}{x^2 + 3}",
    "formula": "\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a} \\tan^{-1}\\left(\\frac{x}{a}\\right)",
    "calculation": "a = \\sqrt{3} -> [\\frac{1}{\\sqrt{3}} \\tan^{-1}(x/\\sqrt{3})]_0^1 = \\frac{1}{\\sqrt{3}} \\tan^{-1}(1/\\sqrt{3}) - 0 = \\frac{1}{\\sqrt{3}} (\\frac{\\pi}{6}) = \\frac{\\pi}{6\\sqrt{3}}",
    "result": "\\frac{\\pi}{6\\sqrt{3}}",
    "unit": "Exact Value",
    "keyTakeaway": "Normalized pre-multiplier 1/a = 1/\\sqrt{3} gives exact radical result."
  },
  {
    "id": "test-08",
    "title": "Area of Ellipse Benchmark",
    "module": "Area Under Curves",
    "given": "\\frac{x^2}{9} + \\frac{y^2}{4} = 1",
    "formula": "A = \\pi a b",
    "calculation": "a = 3, b = 2 -> A = \\pi(3)(2) = 6\\pi",
    "result": "6\\pi \\approx 18.85",
    "unit": "Square Units",
    "keyTakeaway": "Area of an ellipse is strictly π a b."
  },
  {
    "id": "test-09",
    "title": "Definite Integral of Fractional Part Function",
    "module": "Antiderivatives",
    "given": "\\int_0^3 \\{x\\} \\, dx",
    "formula": "\\{x\\} = x - [x] \\text{ has period } 1; \\int_0^n \\{x\\} dx = n \\int_0^1 x dx",
    "calculation": "\\int_0^1 x dx = [x^2/2]_0^1 = 1/2; \\int_0^3 \\{x\\} dx = 3 \\times (1/2) = 3/2",
    "result": "1.5",
    "unit": "Exact Area",
    "keyTakeaway": "Fractional part function consists of n identical right triangles of base 1 and height 1, area n/2."
  },
  {
    "id": "test-10",
    "title": "Area Between Two Parabolas Shortcut",
    "module": "Area Under Curves",
    "given": "y^2 = 4x \\text{ and } x^2 = 4y",
    "formula": "A = \\frac{16 a b}{3}",
    "calculation": "4a = 4 \\implies a = 1; 4b = 4 \\implies b = 1 -> A = \\frac{16(1)(1)}{3} = \\frac{16}{3}",
    "result": "16/3 \\approx 5.33",
    "unit": "Square Units",
    "keyTakeaway": "Shortcut 16ab/3 gives the area enclosed by two mutually inverse standard parabolas."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Indefinite Integration Standard Forms Matrix",
    "subtitle": "Complete catalog of fundamental algebraic, trigonometric, and transcendental antiderivatives",
    "headers": [
      "Function f(x)",
      "Antiderivative \\int f(x) dx",
      "Domain / Restriction",
      "Derivation Source"
    ],
    "rows": [
      [
        "x^n",
        "\\frac{x^{n+1}}{n+1} + C",
        "n \\neq -1",
        "Power rule reversal"
      ],
      [
        "\\frac{1}{x}",
        "\\ln|x| + C",
        "x \\neq 0",
        "Logarithmic derivative"
      ],
      [
        "e^{kx}",
        "\\frac{1}{k} e^{kx} + C",
        "k \\neq 0",
        "Exponential scale rule"
      ],
      [
        "a^x",
        "\\frac{a^x}{\\ln a} + C",
        "a > 0, a \\neq 1",
        "General exponential base"
      ],
      [
        "\\sin x",
        "-\\cos x + C",
        "\\mathbb{R}",
        "Minus sign required"
      ],
      [
        "\\cos x",
        "\\sin x + C",
        "\\mathbb{R}",
        "Positive sine antiderivative"
      ],
      [
        "\\sec^2 x",
        "\\tan x + C",
        "x \\neq (2k+1)\\pi/2",
        "Tangent derivative reversal"
      ],
      [
        "\\csc^2 x",
        "-\\cot x + C",
        "x \\neq k\\pi",
        "Cotangent derivative reversal"
      ],
      [
        "\\sec x \\tan x",
        "\\sec x + C",
        "x \\neq (2k+1)\\pi/2",
        "Secant derivative reversal"
      ],
      [
        "\\csc x \\cot x",
        "-\\csc x + C",
        "x \\neq k\\pi",
        "Cosecant derivative reversal"
      ]
    ],
    "keyTakeaway": "Always include the arbitrary constant of integration + C for all indefinite integrals."
  },
  {
    "id": "t02",
    "title": "T02: Special Quadratic Forms Master Reference Table",
    "subtitle": "Nine canonical quadratic integral formulas classified by algebraic and radical structure",
    "headers": [
      "Quadratic Type",
      "Denominator Form",
      "Exact Antiderivative Formula",
      "Pre-Multiplier"
    ],
    "rows": [
      [
        "Rational Sum",
        "\\frac{1}{x^2 + a^2}",
        "\\frac{1}{a} \\tan^{-1}\\left(\\frac{x}{a}\\right) + C",
        "1/a"
      ],
      [
        "Rational Difference",
        "\\frac{1}{x^2 - a^2}",
        "\\frac{1}{2a} \\ln\\left|\\frac{x - a}{x + a}\\right| + C",
        "1/(2a)"
      ],
      [
        "Rational Difference",
        "\\frac{1}{a^2 - x^2}",
        "\\frac{1}{2a} \\ln\\left|\\frac{a + x}{a - x}\\right| + C",
        "1/(2a)"
      ],
      [
        "Radical Difference",
        "\\frac{1}{\\sqrt{a^2 - x^2}}",
        "\\sin^{-1}\\left(\\frac{x}{a}\\right) + C",
        "None (1)"
      ],
      [
        "Radical Sum",
        "\\frac{1}{\\sqrt{x^2 + a^2}}",
        "\\ln\\left|x + \\sqrt{x^2 + a^2}\\right| + C",
        "None (1)"
      ],
      [
        "Radical Difference",
        "\\frac{1}{\\sqrt{x^2 - a^2}}",
        "\\ln\\left|x + \\sqrt{x^2 - a^2}\\right| + C",
        "None (1)"
      ],
      [
        "Numerator Radical",
        "\\sqrt{a^2 - x^2}",
        "\\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\left(\\frac{x}{a}\\right) + C",
        "Half sum"
      ],
      [
        "Numerator Radical",
        "\\sqrt{x^2 + a^2}",
        "\\frac{x}{2}\\sqrt{x^2 + a^2} + \\frac{a^2}{2}\\ln|x + \\sqrt{x^2 + a^2}| + C",
        "Half sum"
      ]
    ],
    "keyTakeaway": "The three radical denominator integrals have NO fraction pre-multiplier, while the rational forms have 1/a or 1/(2a)."
  },
  {
    "id": "t03",
    "title": "T03: Definite Integral Properties & Symmetry Rules",
    "subtitle": "Eight foundational algebraic transformation rules for definite integration",
    "headers": [
      "Property Name",
      "Mathematical Statement",
      "Condition",
      "Key Benefit"
    ],
    "rows": [
      [
        "Dummy Variable",
        "\\int_a^b f(x) dx = \\int_a^b f(t) dt",
        "f integrable",
        "Integration variable is arbitrary"
      ],
      [
        "Limit Reversal",
        "\\int_a^b f(x) dx = -\\int_b^a f(x) dx",
        "f integrable",
        "Swapping limits introduces minus sign"
      ],
      [
        "Interval Splitting",
        "\\int_a^b f(x) dx = \\int_a^c f(x) dx + \\int_c^b f(x) dx",
        "c in [a, b]",
        "Essential for piecewise & |x| functions"
      ],
      [
        "King's Rule",
        "\\int_a^b f(x) dx = \\int_a^b f(a + b - x) dx",
        "f integrable",
        "Denominator cancellation under addition"
      ],
      [
        "Origin Reflection",
        "\\int_0^a f(x) dx = \\int_0^a f(a - x) dx",
        "Special King's",
        "Most popular IISER IAT formula"
      ],
      [
        "Even Function",
        "\\int_{-a}^a f(x) dx = 2 \\int_0^a f(x) dx",
        "f(-x) = f(x)",
        "Reduces evaluation range to [0, a]"
      ],
      [
        "Odd Function",
        "\\int_{-a}^a f(x) dx = 0",
        "f(-x) = -f(x)",
        "Evaluates complex integrals instantly to zero"
      ],
      [
        "Periodic Invariance",
        "\\int_0^{nT} f(x) dx = n \\int_0^T f(x) dx",
        "f(x + T) = f(x)",
        "Extracts integer period multiplier n"
      ]
    ],
    "keyTakeaway": "Always test if the integrand is odd on symmetric limits [-a, a] before doing any manual integration."
  },
  {
    "id": "t04",
    "title": "T04: Standard Area Under Curves Quick Formulas",
    "subtitle": "Closed geometric formulas for standard areas between conics and lines",
    "headers": [
      "Boundary Curves",
      "Intersection Points",
      "Closed Area Formula",
      "Special Parameter"
    ],
    "rows": [
      [
        "Ellipse",
        "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1",
        "A = \\pi a b",
        "Circle is special case a = b \\implies \\pi r^2"
      ],
      [
        "Parabola & Line",
        "y^2 = 4ax \\text{ and } y = mx",
        "A = \\frac{8 a^2}{3 m^3}",
        "Inverse cube of line slope"
      ],
      [
        "Two Parabolas",
        "y^2 = 4ax \\text{ and } x^2 = 4by",
        "A = \\frac{16 a b}{3}",
        "Sixteen-thirds product of focal lengths"
      ],
      [
        "Parabola & Latus Rectum",
        "y^2 = 4ax \\text{ and } x = a",
        "A = \\frac{8 a^2}{3}",
        "Special case m -> \\infty of chord area"
      ],
      [
        "Sine Wave Loop",
        "y = \\sin x \\text{ on } [0, \\pi]",
        "A = 2",
        "Single arch area equals exactly 2"
      ]
    ],
    "keyTakeaway": "Area between y^2 = 4ax and x^2 = 4by is always 16ab/3, saving 5 minutes of calculation in exam conditions."
  },
  {
    "id": "t05",
    "title": "T05: Integration by Parts Selection Table (ILATE Rule)",
    "subtitle": "Optimal priority assignment for choice of first function u(x)",
    "headers": [
      "Priority",
      "Function Type (ILATE)",
      "Examples",
      "Role in Parts Formula"
    ],
    "rows": [
      [
        "1 (Highest)",
        "I - Inverse Trigonometric",
        "\\sin^{-1} x, \\; \\tan^{-1} x, \\; \\cos^{-1} x",
        "Must be u (cannot easily integrate)"
      ],
      [
        "2",
        "L - Logarithmic",
        "\\ln x, \\; \\log_a x, \\; \\ln(x + 1)",
        "Must be u (derivative is simple rational 1/x)"
      ],
      [
        "3",
        "A - Algebraic",
        "x, \\; x^2, \\; x^n, \\; \\sqrt{x}",
        "Choose as u to reduce power, or v with exp/trig"
      ],
      [
        "4",
        "T - Trigonometric",
        "\\sin x, \\; \\cos x, \\; \\sec^2 x",
        "Choose as v (integrates cyclically)"
      ],
      [
        "5 (Lowest)",
        "E - Exponential",
        "e^x, \\; a^x, \\; e^{kx}",
        "Ideal choice for v (easily integrated)"
      ]
    ],
    "keyTakeaway": "Always choose u from the top of the ILATE list and v from the bottom."
  },
  {
    "id": "t06",
    "title": "T06: Partial Fraction Decompositions for Rational Functions",
    "subtitle": "Standard forms for decomposing P(x)/Q(x) where deg(P) < deg(Q)",
    "headers": [
      "Denominator Factor Type",
      "Denominator Structure",
      "Partial Fraction Decomposition Form",
      "Solving Method"
    ],
    "rows": [
      [
        "Distinct Linear",
        "(x - a)(x - b)",
        "\\frac{A}{x - a} + \\frac{B}{x - b}",
        "Cover-up method (Heaviside)"
      ],
      [
        "Repeated Linear",
        "(x - a)^2",
        "\\frac{A}{x - a} + \\frac{B}{(x - a)^2}",
        "Equating coefficients"
      ],
      [
        "Distinct Quadratic",
        "(x - a)(x^2 + b^2)",
        "\\frac{A}{x - a} + \\frac{Bx + C}{x^2 + b^2}",
        "Substitute x = a, then compare powers"
      ],
      [
        "Repeated Quadratic",
        "(x^2 + a^2)^2",
        "\\frac{Ax + B}{x^2 + a^2} + \\frac{Cx + D}{(x^2 + a^2)^2}",
        "Equating coefficients"
      ]
    ],
    "keyTakeaway": "If deg(P) >= deg(Q), long polynomial division is MANDATORY before performing partial fraction decomposition."
  }
];

export const SEARCH_CHIPS: string[] = [
  "indefinite integral antiderivative int f(x) dx = F(x) + C",
  "power rule integration int x^n dx = x^(n+1)/(n+1) n != -1",
  "logarithmic integration int 1/x dx = ln |x| + C",
  "exponential integrals int e^x dx = e^x and int a^x dx = a^x / ln a",
  "trigonometric integrals int sin x dx = -cos x and int cos x dx = sin x",
  "integral of tan x = ln |sec x| and cot x = ln |sin x|",
  "integral of sec x = ln |sec x + tan x|",
  "integral of csc x = ln |csc x - cot x|",
  "integration by substitution int f(g(x)) g'(x) dx",
  "integration by parts ILATE rule int u v dx = u int v dx - int (u' int v dx) dx",
  "special exponential integral int e^x [f(x) + f'(x)] dx = e^x f(x) + C",
  "partial fractions linear non-repeated and quadratic factors",
  "standard form int 1 / (x^2 + a^2) dx = (1/a) tan^-1(x/a)",
  "standard form int 1 / (x^2 - a^2) dx = (1/2a) ln |(x-a)/(x+a)|",
  "standard form int 1 / sqrt(a^2 - x^2) dx = sin^-1(x/a)",
  "standard form int 1 / sqrt(x^2 +- a^2) dx = ln |x + sqrt(x^2 +- a^2)|",
  "quadratic root integral int sqrt(a^2 - x^2) dx = (x/2)sqrt + (a^2/2)sin^-1",
  "Fundamental Theorem of Calculus FTC part 1 and part 2",
  "definite integral as limit of Riemann sum lim (1/n) sum f(r/n)",
  "Leibniz rule differentiation under integral sign d/dx int_u^v f(t) dt",
  "King property int_a^b f(x) dx = int_a^b f(a + b - x) dx",
  "zero to a property int_0^a f(x) dx = int_0^a f(a - x) dx",
  "even function symmetry int_-a^a f(x) dx = 2 int_0^a f(x) dx",
  "odd function symmetry int_-a^a f(x) dx = 0",
  "half interval property int_0^2a f(x) dx when f(2a-x) = +-f(x)",
  "periodic function integral int_0^nT f(x) dx = n int_0^T f(x) dx",
  "area under curve y = f(x) from a to b int_a^b |f(x)| dx",
  "area between two curves int_a^b |f(x) - g(x)| dx",
  "area of ellipse standard form pi a b",
  "area between parabola y^2=4ax and line y=mx 8a^2 / (3m^3)"
];
