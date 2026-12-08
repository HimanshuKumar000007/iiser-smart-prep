// =======================================================================
// IISER SmartPrep — Limits, Continuity & Discontinuities Vault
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
    "title": "Limit Existence & Algebra of Limits",
    "shortTitle": "Limit Existence",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Algebraic & Rational Function Limits",
    "shortTitle": "Algebraic Limits",
    "cardCount": 3,
    "icon": "Divide",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Trigonometric Limits & Squeeze Theorem",
    "shortTitle": "Trig Limits & Squeeze",
    "cardCount": 4,
    "icon": "Waves",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Exponential & Logarithmic Limits",
    "shortTitle": "Exp & Log Limits",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Indeterminate Forms & L'Hôpital's Rule",
    "shortTitle": "L'Hôpital's Rule",
    "cardCount": 3,
    "icon": "Zap",
    "accent": "rose"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "1^Infinity Power Indeterminate Forms",
    "shortTitle": "1^inf Power Forms",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Continuity at Points & Closed Intervals",
    "shortTitle": "Continuity Criteria",
    "cardCount": 4,
    "icon": "CheckCircle2",
    "accent": "amber"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Classification of Discontinuities",
    "shortTitle": "Discontinuity Types",
    "cardCount": 3,
    "icon": "ShieldAlert",
    "accent": "rose"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Intermediate Value Theorem & Roots",
    "shortTitle": "IVT & Bolzano",
    "cardCount": 3,
    "icon": "Target",
    "accent": "emerald"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Limit Existence & Algebra of Limits",
    "title": "Limit Existence Condition (LHL = RHL)",
    "latex": "\\lim_{x \\to a} f(x) = L \\iff \\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L \\quad (L \\in \\mathbb{R})",
    "description": "The two-sided limit of f(x) as x approaches a exists if and only if both the left-hand limit (LHL) and right-hand limit (RHL) exist, are finite, and are equal.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Point of approach in real domain",
        "unit": "Dimensionless"
      },
      {
        "symbol": "L",
        "meaning": "Finite real limit value",
        "unit": "Dimensionless"
      },
      {
        "symbol": "f(x)",
        "meaning": "Function defined in a punctured neighborhood of a",
        "unit": "Function"
      }
    ],
    "validity": [
      "Valid for functions defined on (a - \\delta, a) \\cup (a, a + \\delta); f(a) itself need not be defined."
    ],
    "examApplication": "Tested in piecewise functions, modulus |x|, floor [x], and fractional part {x} functions.",
    "iiserTips": "For [x] and {x}, LHL and RHL at integer points ALWAYS differ by 1, so limits at integers never exist.",
    "commonTrap": "Assuming that f(a) being defined means the limit exists (or vice versa).",
    "crossRefs": [
      "Module 1",
      "Formula 7",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-02",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Limit Existence & Algebra of Limits",
    "title": "Algebra of Limits",
    "latex": "\\lim (f \\pm g) = L_1 \\pm L_2, \\quad \\lim (f \\cdot g) = L_1 L_2, \\quad \\lim \\frac{f}{g} = \\frac{L_1}{L_2} \\; (L_2 \\neq 0)",
    "description": "Linearity and product/quotient distribution rules for limits of combinations of functions.",
    "variables": [
      {
        "symbol": "L_1, L_2",
        "meaning": "Finite limits of f(x) and g(x) as x -> a",
        "unit": "Real numbers"
      }
    ],
    "validity": [
      "Applicable ONLY when both individual limits L1 and L2 exist and are finite."
    ],
    "examApplication": "Splitting limits into simpler sub-limits during evaluation.",
    "iiserTips": "Never split a limit if the individual parts evaluate to indeterminate forms like \\infty - \\infty or 0 \\cdot \\infty.",
    "commonTrap": "Splitting lim [f(x) - g(x)] into lim f - lim g when each diverges to infinity.",
    "crossRefs": [
      "Module 1",
      "Formula 1"
    ],
    "isHighYield": false
  },
  {
    "id": "f-03",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Algebraic & Rational Function Limits",
    "title": "Standard Algebraic Limit",
    "latex": "\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n - 1} \\quad (n \\in \\mathbb{Q}, a > 0)",
    "description": "General power difference limit valid for any rational exponent n.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Positive real base",
        "unit": "Real number > 0"
      },
      {
        "symbol": "n",
        "meaning": "Rational exponent (integer, fraction, positive or negative)",
        "unit": "Exponent"
      }
    ],
    "validity": [
      "a > 0 for non-integer rational n."
    ],
    "examApplication": "Evaluating radical limits like (\\sqrt[3]{x} - 2)/(x - 8) without rationalization.",
    "iiserTips": "Can also be extended to: \\lim_{x \\to a} \\frac{x^m - a^m}{x^n - a^n} = \\frac{m}{n} a^{m - n}.",
    "commonTrap": "Using this formula when the denominator has a different offset than (x - a).",
    "crossRefs": [
      "Module 2",
      "Formula 4"
    ],
    "isHighYield": true
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Trigonometric Limits & Squeeze Theorem",
    "title": "Standard Sine & Tangent Limits",
    "latex": "\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{\\tan x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{\\sin^{-1} x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{\\tan^{-1} x}{x} = 1",
    "description": "Fundamental trigonometric limit based on circle sector geometric area bounds (cos x < sin x / x < 1).",
    "variables": [
      {
        "symbol": "x",
        "meaning": "Angle measured in RADIANS (not degrees)",
        "unit": "Radians"
      }
    ],
    "validity": [
      "The argument x must approach 0 in RADIANS. If x is in degrees, convert first: x° = πx/180 rad."
    ],
    "examApplication": "Appears in nearly every calculus question in IISER IAT.",
    "iiserTips": "For degrees: \\lim_{x \\to 0} \\frac{\\sin x^\\circ}{x} = \\frac{\\pi}{180}. Look out for degree symbols!",
    "commonTrap": "Forgetting to convert degrees to radians; evaluating lim sin(x°)/x = 1 instead of π/180.",
    "crossRefs": [
      "Module 3",
      "Formula 5"
    ],
    "isHighYield": true
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Trigonometric Limits & Squeeze Theorem",
    "title": "Standard Cosine Quadratic Limit",
    "latex": "\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos(kx)}{x^2} = \\frac{k^2}{2}",
    "description": "Half-angle derived limit: 1 - cos x = 2 sin^2(x/2), so (2 sin^2(x/2))/x^2 = 2 (1/4) = 1/2.",
    "variables": [
      {
        "symbol": "k",
        "meaning": "Frequency multiplier in cosine argument",
        "unit": "Real number"
      }
    ],
    "validity": [
      "Valid as x -> 0."
    ],
    "examApplication": "Evaluating 0/0 limits involving 1 - cos(ax) rapidly without expanding L'Hôpital twice.",
    "iiserTips": "\\lim_{x \\to 0} \\frac{\\cos(ax) - \\cos(bx)}{x^2} = \\frac{b^2 - a^2}{2}.",
    "commonTrap": "Squaring k in the numerator: 1 - cos(3x) has limit 3^2 / 2 = 9/2, NOT 3/2.",
    "crossRefs": [
      "Module 3",
      "Formula 4"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Trigonometric Limits & Squeeze Theorem",
    "title": "Squeeze (Sandwich) Theorem",
    "latex": "g(x) \\le f(x) \\le h(x) \\quad \\forall x \\in (a-\\delta, a+\\delta) \\setminus \\{a\\}; \\quad \\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L \\implies \\lim_{x \\to a} f(x) = L",
    "description": "Guarantees the limit of f(x) by trapping it between two functions whose limits coincide.",
    "variables": [
      {
        "symbol": "g(x), h(x)",
        "meaning": "Bounding functions below and above",
        "unit": "Functions"
      },
      {
        "symbol": "L",
        "meaning": "Common limit value",
        "unit": "Real number"
      }
    ],
    "validity": [
      "Inequality must hold in a deleted neighborhood around a."
    ],
    "examApplication": "Evaluating oscillating limits like \\lim_{x \\to 0} x^2 \\sin(1/x) = 0 because -x^2 <= x^2 sin(1/x) <= x^2.",
    "iiserTips": "Also used for sums: \\lim_{n \\to \\infty} \\left[\\frac{1}{\\sqrt{n^2+1}} + \\dots + \\frac{1}{\\sqrt{n^2+n}}\\right] = 1.",
    "commonTrap": "Applying squeeze theorem when bounding functions have different limits (L1 != L2).",
    "crossRefs": [
      "Module 3",
      "Formula 4"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Exponential & Logarithmic Limits",
    "title": "Standard Exponential & Logarithmic Limits",
    "latex": "\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a \\; (a > 0), \\quad \\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1",
    "description": "Canonical derivative-at-origin limits for exponential and natural logarithmic functions.",
    "variables": [
      {
        "symbol": "e",
        "meaning": "Euler's number (approx 2.71828)",
        "unit": "Mathematical constant"
      },
      {
        "symbol": "a",
        "meaning": "Positive base (a > 0, a != 1)",
        "unit": "Base"
      }
    ],
    "validity": [
      "x -> 0."
    ],
    "examApplication": "Evaluating rates of growth of exponentials vs linear variables.",
    "iiserTips": "\\lim_{x \\to 0} \\frac{a^x - b^x}{x} = \\ln(a/b).",
    "commonTrap": "Forgetting \\ln a for base a: \\lim (2^x - 1)/x = \\ln 2, NOT 1.",
    "crossRefs": [
      "Module 4",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Indeterminate Forms & L'Hôpital's Rule",
    "title": "L'Hôpital's Rule (0/0 and inf/inf)",
    "latex": "\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)} \\quad \\text{provided } \\frac{f(a)}{g(a)} \\in \\left\\{\\frac{0}{0}, \\frac{\\pm\\infty}{\\pm\\infty}\\right\\}",
    "description": "Calculates the limit of a quotient of two differentiable functions by differentiating the numerator and denominator separately.",
    "variables": [
      {
        "symbol": "f'(x), g'(x)",
        "meaning": "First derivatives of numerator and denominator",
        "unit": "Derivatives"
      }
    ],
    "validity": [
      "Strictly applies ONLY to 0/0 or \\pm\\infty/\\pm\\infty. g'(x) \\neq 0 in a neighborhood."
    ],
    "examApplication": "Primary workhorse for difficult rational, trigonometric, and transcendental limits.",
    "iiserTips": "Differentiate numerator and denominator SEPARATELY. Do NOT apply quotient rule!",
    "commonTrap": "Applying quotient rule to f/g instead of f'/g', or applying L'Hôpital when f(a)/g(a) is determinate (e.g. 0/1 = 0).",
    "crossRefs": [
      "Module 5",
      "Formula 9"
    ],
    "isHighYield": true
  },
  {
    "id": "f-09",
    "chapterId": 100,
    "moduleId": 6,
    "category": "1^Infinity Power Indeterminate Forms",
    "title": "1^Infinity Exponential Formula",
    "latex": "\\lim_{x \\to a} [f(x)]^{g(x)} = e^{\\lim_{x \\to a} [f(x) - 1] g(x)} \\quad \\text{when } \\lim f(x) = 1, \\; \\lim g(x) = \\infty",
    "description": "Closed-form evaluation of the 1^\\infty indeterminate form without taking logarithms manually.",
    "variables": [
      {
        "symbol": "f(x)",
        "meaning": "Base function approaching 1",
        "unit": "Function"
      },
      {
        "symbol": "g(x)",
        "meaning": "Exponent function approaching infinity",
        "unit": "Function"
      }
    ],
    "validity": [
      "Strictly requires base -> 1 and exponent -> \\pm\\infty."
    ],
    "examApplication": "Euler limits like \\lim_{x \\to 0} (1 + x)^{1/x} = e and \\lim_{n \\to \\infty} (1 + k/n)^n = e^k.",
    "iiserTips": "Also valid for \\lim_{x \\to \\infty} [f(x)/g(x)]^x where f(x)/g(x) -> 1.",
    "commonTrap": "Applying the formula when the base does NOT approach 1 (e.g. 2^\\infty = \\infty is determinate!).",
    "crossRefs": [
      "Module 6",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Continuity at Points & Closed Intervals",
    "title": "Continuity Definition at a Point",
    "latex": "f(x) \\text{ is continuous at } x = a \\iff \\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)",
    "description": "Three-fold requirement for continuity: (1) f(a) is defined, (2) two-sided limit exists, and (3) limit equals f(a).",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Point in domain of f",
        "unit": "Real number"
      },
      {
        "symbol": "f(a)",
        "meaning": "Value of function at x = a",
        "unit": "Value"
      }
    ],
    "validity": [
      "Point a must belong to the domain of f."
    ],
    "examApplication": "Finding unknown constants a and b that make a piecewise function continuous everywhere.",
    "iiserTips": "Polynomials, rational functions, sin x, cos x, e^x, and ln x are continuous everywhere on their natural domains.",
    "commonTrap": "Equating LHL and RHL to find a parameter, but forgetting to check that they also equal f(a).",
    "crossRefs": [
      "Module 7",
      "Formula 1",
      "Formula 11"
    ],
    "isHighYield": true
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Classification of Discontinuities",
    "title": "Classification of Discontinuity Types",
    "latex": "\\begin{aligned} \\text{Removable: } & \\lim_{x \\to a} f(x) \\text{ exists, but } \\neq f(a) \\\\ \\text{Jump (First Kind): } & \\lim_{x \\to a^-} f(x) \\neq \\lim_{x \\to a^+} f(x) \\; (\\text{both finite}) \\\\ \\text{Essential (Second Kind): } & \\text{At least one one-sided limit is } \\pm\\infty \\text{ or oscillates} \\end{aligned}",
    "description": "Systematic classification of function discontinuities based on the behavior of one-sided limits.",
    "variables": [
      {
        "symbol": "LHL, RHL",
        "meaning": "Left and right hand limits",
        "unit": "Real numbers"
      }
    ],
    "validity": [
      "Classification applies at an interior point of an interval."
    ],
    "examApplication": "Jump discontinuity: jump height = |RHL - LHL|. For floor function [x], jump height at integers is always 1.",
    "iiserTips": "Removable discontinuities can be fixed by defining or redefining f(a) = L. Jumps cannot be fixed by redefining one point.",
    "commonTrap": "Calling a jump discontinuity \"removable\"; a hole in a graph is removable, a vertical step is a jump.",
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
    "category": "Intermediate Value Theorem & Roots",
    "title": "Intermediate Value Theorem (IVT) & Bolzano's Theorem",
    "latex": "f \\in C[a, b], \\; f(a) f(b) < 0 \\implies \\exists c \\in (a, b) \\text{ such that } f(c) = 0",
    "description": "Bolzano's root guarantee: a continuous function that changes sign across an interval must cross zero at least once.",
    "variables": [
      {
        "symbol": "[a, b]",
        "meaning": "Closed bounded interval",
        "unit": "Interval"
      },
      {
        "symbol": "c",
        "meaning": "Root location guaranteed in open interval (a, b)",
        "unit": "Real number"
      }
    ],
    "validity": [
      "f MUST be continuous on the ENTIRE closed interval [a, b]. If f has even one discontinuity, IVT fails."
    ],
    "examApplication": "Proving existence of real roots for transcendental equations like e^x = 2 - x or x^3 - 3x + 1 = 0.",
    "iiserTips": "If f'(x) > 0 on [a, b] (strictly increasing), the root c is strictly UNIQUE.",
    "commonTrap": "Applying IVT without verifying that f is continuous across the entire interval [a, b].",
    "crossRefs": [
      "Module 9",
      "Formula 10"
    ],
    "isHighYield": true
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Angle Measurement",
    "severity": "critical",
    "title": "Trigonometric Limits in Degrees Instead of Radians",
    "description": "Evaluating lim sin(x)/x = 1 when x is measured in degrees.",
    "wrongAssumption": "\\lim_{x \\to 0} \\frac{\\sin x^\\circ}{x} = 1.",
    "correctRule": "Standard trig limit requires radians. For degrees: x^\\circ = \\frac{\\pi x}{180} \\implies \\lim_{x \\to 0} \\frac{\\sin x^\\circ}{x} = \\frac{\\pi}{180}.",
    "trapScenario": "IISER IAT examiners include both 1 and π/180 in options for degree problems."
  },
  {
    "id": "trap-02",
    "category": "L'Hôpital's Rule",
    "severity": "critical",
    "title": "Applying L'Hôpital to Determinate Expressions",
    "description": "Applying L'Hôpital's rule when the limit is NOT of indeterminate form 0/0 or inf/inf.",
    "wrongAssumption": "\\lim_{x \\to 0} \\frac{x + 1}{x + 2} = \\lim \\frac{1}{1} = 1.",
    "correctRule": "At x = 0, (x + 1)/(x + 2) = 1/2 (determinate!). L'Hôpital gives false value 1.",
    "trapScenario": "Always check that both numerator and denominator independently evaluate to 0 or infinity before differentiating."
  },
  {
    "id": "trap-03",
    "category": "1^Infinity Power Forms",
    "severity": "high",
    "title": "Applying 1^inf Formula to Non-One Bases",
    "description": "Using e^{\\lim (f - 1)g} when \\lim f(x) \\neq 1.",
    "wrongAssumption": "\\lim_{x \\to \\infty} \\left(\\frac{2x + 1}{x + 1}\\right)^x = e^{\\lim (2 - 1)x} = \\infty.",
    "correctRule": "Base approaches 2, not 1. Since 2^\\infty = \\infty, this is determinate without using e-formula.",
    "trapScenario": "Assuming any base raised to infinity requires the 1^inf formula."
  },
  {
    "id": "trap-04",
    "category": "Piecewise Limits",
    "severity": "high",
    "title": "Failing to Evaluate Left and Right Limits Separately",
    "description": "Plugging x = a directly into |x - a|/(x - a) without checking one-sided limits.",
    "wrongAssumption": "\\lim_{x \\to 0} \\frac{|x|}{x} = 1 or undefined.",
    "correctRule": "LHL as x -> 0^- is -x/x = -1. RHL as x -> 0^+ is x/x = +1. Since LHL != RHL, limit DOES NOT EXIST.",
    "trapScenario": "Selecting +1 because positive branch was tested."
  },
  {
    "id": "trap-05",
    "category": "Greatest Integer Function",
    "severity": "high",
    "title": "Continuity of [x] at Integer Points",
    "description": "Assuming f(x) = [x] is continuous at integers because [2] = 2.",
    "wrongAssumption": "[x] is continuous at x = 2.",
    "correctRule": "LHL as x -> 2^- is [1.99] = 1. RHL as x -> 2^+ is [2.01] = 2. Jump discontinuity of 1 at every integer.",
    "trapScenario": "Questions asking for points of discontinuity of f(x) = [x^2] in [0, 2]: discontinuous at x = 1, \\sqrt{2}, \\sqrt{3}, 2."
  },
  {
    "id": "trap-06",
    "category": "Algebra of Limits",
    "severity": "medium",
    "title": "Splitting Limits That Individually Diverge",
    "description": "Writing lim [f(x) - g(x)] = lim f(x) - lim g(x) when each limit is infinite.",
    "wrongAssumption": "\\lim_{x \\to 0} \\left(\\frac{1}{x} - \\frac{1}{\\sin x}\\right) = \\lim \\frac{1}{x} - \\lim \\frac{1}{\\sin x} = \\infty - \\infty = 0.",
    "correctRule": "Combine into a single fraction first: \\lim \\frac{\\sin x - x}{x \\sin x} = 0.",
    "trapScenario": "Result of indeterminate infinity - infinity depends on subtle higher-order cancellation."
  },
  {
    "id": "trap-07",
    "category": "Intermediate Value Theorem",
    "severity": "high",
    "title": "Applying IVT Across a Discontinuity",
    "description": "Claiming f(c) = 0 exists for f(x) = 1/x on [-1, 1] because f(-1) = -1 and f(1) = 1.",
    "wrongAssumption": "f(-1)f(1) < 0 implies 1/x has a root in (-1, 1).",
    "correctRule": "IVT strictly requires CONTINUITY on [a, b]. 1/x is discontinuous at x = 0, and has NO real roots.",
    "trapScenario": "Applying Bolzano's theorem to rational functions whose denominator has a zero inside the interval."
  },
  {
    "id": "trap-08",
    "category": "Cosine Limit Exponent",
    "severity": "medium",
    "title": "Missing Power of k in (1 - cos kx)/x^2",
    "description": "Evaluating lim (1 - cos 3x)/x^2 as 3/2 instead of 9/2.",
    "wrongAssumption": "\\lim_{x \\to 0} \\frac{1 - \\cos(kx)}{x^2} = \\frac{k}{2}.",
    "correctRule": "\\lim_{x \\to 0} \\frac{1 - \\cos(kx)}{x^2} = \\frac{k^2}{2}. The multiplier k is SQUARED.",
    "trapScenario": "Examiners include both 3/2 and 9/2 in options."
  },
  {
    "id": "trap-09",
    "category": "Squeeze Theorem",
    "severity": "medium",
    "title": "Assuming Squeeze Theorem Works with Unequal Outer Limits",
    "description": "Concluding f(x) -> L when g(x) <= f(x) <= h(x) but lim g != lim h.",
    "wrongAssumption": "Trapping f(x) between two bounds proves the limit exists.",
    "correctRule": "Squeeze theorem requires lim g(x) = lim h(x) = L. If bounds diverge, no conclusion can be drawn.",
    "trapScenario": "Attempting to squeeze sin(1/x) between -1 and 1 as x -> 0 (limits -1 and 1 do not match; limit oscillates)."
  },
  {
    "id": "trap-10",
    "category": "Continuity of Product",
    "severity": "medium",
    "title": "Assuming Product of Discontinuous Functions is Always Discontinuous",
    "description": "Believing that if f or g is discontinuous at a, then f*g must be discontinuous.",
    "wrongAssumption": "Discontinuous x Continuous = Discontinuous.",
    "correctRule": "If f(x) = x and g(x) = sgn(x), f is continuous and g is discontinuous at 0, but f(x)g(x) = |x| is CONTINUOUS at 0!",
    "trapScenario": "True/False questions regarding algebra of continuous and discontinuous functions."
  },
  {
    "id": "trap-11",
    "category": "Infinite Limits",
    "severity": "medium",
    "title": "Confusing \"Limit Does Not Exist\" with \"Limit is Infinity\"",
    "description": "Treating infinity as a real number limit.",
    "wrongAssumption": "\\lim_{x \\to 0} 1/x^2 = \\infty implies the limit exists.",
    "correctRule": "A limit exists strictly if it approaches a FINITE real number L. DNE with unbounded divergence to +inf is a specific non-finite behavior.",
    "trapScenario": "Questions asking \"for how many real numbers does the limit exist\": infinity is NOT a real number."
  },
  {
    "id": "trap-12",
    "category": "Removable Discontinuity",
    "severity": "medium",
    "title": "Misidentifying Jump Discontinuity as Removable",
    "description": "Believing any discontinuity at a single point is removable.",
    "wrongAssumption": "The signum function sgn(x) has a removable discontinuity at x = 0.",
    "correctRule": "sgn(x) has LHL = -1 and RHL = +1. Since one-sided limits differ, it is a JUMP discontinuity, NOT removable.",
    "trapScenario": "Attempting to \"remove\" a jump discontinuity by redefining a single point value."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "Standard Trigonometric Limit with Angle Multiplier",
    "module": "Trig Limits & Squeeze",
    "given": "\\lim_{x \\to 0} \\frac{\\sin(5x)}{\\tan(3x)}",
    "formula": "\\lim_{x \\to 0} \\frac{\\sin(ax)}{\\tan(bx)} = \\frac{a}{b}",
    "calculation": "\\frac{\\sin(5x)}{\\tan(3x)} = \\frac{\\sin(5x)}{5x} \\times \\frac{3x}{\\tan(3x)} \\times \\frac{5}{3} -> (1)(1)(5/3) = 5/3",
    "result": "5/3",
    "unit": "Dimensionless",
    "keyTakeaway": "Ratio of trigonometric arguments sin(ax)/tan(bx) yields exactly a/b as x -> 0."
  },
  {
    "id": "test-02",
    "title": "Cosine Quadratic Limit with Scaled Argument",
    "module": "Trig Limits & Squeeze",
    "given": "\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}",
    "formula": "\\lim_{x \\to 0} \\frac{1 - \\cos(kx)}{x^2} = \\frac{k^2}{2}",
    "calculation": "k = 4 -> \\frac{4^2}{2} = \\frac{16}{2} = 8",
    "result": "8",
    "unit": "Dimensionless",
    "keyTakeaway": "The frequency factor 4 is squared in the numerator: 16/2 = 8."
  },
  {
    "id": "test-03",
    "title": "1^Infinity Exponential Limit Evaluation",
    "module": "1^inf Power Forms",
    "given": "\\lim_{x \\to 0} (1 + 3x)^{2/x}",
    "formula": "\\lim f^g = e^{\\lim (f - 1)g}",
    "calculation": "f(x) = 1 + 3x -> 1, g(x) = 2/x -> \\infty; \\lim (f - 1)g = \\lim (3x)(2/x) = 6 -> e^6",
    "result": "e^6 \\approx 403.43",
    "unit": "Exact Exponential",
    "keyTakeaway": "The product of base increment 3x and exponent 2/x gives exact power 6."
  },
  {
    "id": "test-04",
    "title": "L'Hôpital's Rule on 0/0 Transcendental Form",
    "module": "L'Hôpital's Rule",
    "given": "\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2}",
    "formula": "\\lim \\frac{f''(x)}{g''(x)}",
    "calculation": "Form 0/0 -> First derivative: (2e^{2x} - 2)/(2x) = (e^{2x} - 1)/x (still 0/0) -> Second derivative: 2e^{2x} / 1 -> at x=0: 2(1)/1 = 2",
    "result": "2",
    "unit": "Dimensionless",
    "keyTakeaway": "Applying L'Hôpital twice resolves the second-order Taylor term."
  },
  {
    "id": "test-05",
    "title": "Squeeze Theorem on Oscillating Product",
    "module": "Trig Limits & Squeeze",
    "given": "\\lim_{x \\to 0} x^4 \\cos(2/x)",
    "formula": "-x^4 \\le x^4 \\cos(2/x) \\le x^4",
    "calculation": "As x -> 0, \\lim (-x^4) = 0 and \\lim (x^4) = 0; By Squeeze Theorem, \\lim x^4 \\cos(2/x) = 0",
    "result": "0",
    "unit": "Dimensionless",
    "keyTakeaway": "Squeezing between -x^4 and x^4 forces the oscillating function to 0."
  },
  {
    "id": "test-06",
    "title": "Algebraic Radical Limit Evaluation",
    "module": "Algebraic Limits",
    "given": "\\lim_{x \\to 1} \\frac{x^{1/3} - 1}{x^{1/2} - 1}",
    "formula": "\\lim_{x \\to a} \\frac{x^m - a^m}{x^n - a^n} = \\frac{m}{n} a^{m-n}",
    "calculation": "m = 1/3, n = 1/2, a = 1 -> (1/3) / (1/2) \\times 1^{(1/3 - 1/2)} = (1/3) \\times (2/1) = 2/3",
    "result": "2/3",
    "unit": "Dimensionless",
    "keyTakeaway": "Standard algebraic power limit eliminates cube-root and square-root rationalization."
  },
  {
    "id": "test-07",
    "title": "Piecewise Continuity Parameter Match",
    "module": "Continuity Criteria",
    "given": "f(x) = \\begin{cases} k x^2 + 1 & x \\le 2 \\\\ 3x - 1 & x > 2 \\end{cases} \\text{ is continuous at } x = 2",
    "formula": "\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x) = f(2)",
    "calculation": "LHL = f(2) = k(2^2) + 1 = 4k + 1; RHL = 3(2) - 1 = 5 -> 4k + 1 = 5 -> 4k = 4 -> k = 1",
    "result": "k = 1",
    "unit": "Dimensionless",
    "keyTakeaway": "Equating one-sided boundary limits determines the continuity parameter."
  },
  {
    "id": "test-08",
    "title": "Bolzano Root Existence in Polynomial",
    "module": "IVT & Bolzano",
    "given": "f(x) = x^3 - 3x + 1 \\text{ on } [1, 2]",
    "formula": "f(a) f(b) < 0 \\implies \\text{Root exists in } (a, b)",
    "calculation": "f(1) = 1 - 3 + 1 = -1 < 0; f(2) = 8 - 6 + 1 = 3 > 0 -> f(1)f(2) = (-1)(3) = -3 < 0; f is continuous on [1, 2]",
    "result": "\\text{Root exists in } (1, 2)",
    "unit": "Root Guarantee",
    "keyTakeaway": "Continuous sign change proves at least one real root lies in (1, 2)."
  },
  {
    "id": "test-09",
    "title": "Exponential Base Limit Evaluation",
    "module": "Exp & Log Limits",
    "given": "\\lim_{x \\to 0} \\frac{3^x - 2^x}{x}",
    "formula": "\\lim_{x \\to 0} \\frac{a^x - b^x}{x} = \\ln(a/b)",
    "calculation": "\\frac{3^x - 1 - (2^x - 1)}{x} = \\frac{3^x - 1}{x} - \\frac{2^x - 1}{x} -> \\ln 3 - \\ln 2 = \\ln(3/2)",
    "result": "\\ln(1.5) \\approx 0.4055",
    "unit": "Natural Log",
    "keyTakeaway": "Splitting with -1 + 1 resolves general exponential limits."
  },
  {
    "id": "test-10",
    "title": "Subtle Taylor Cancellation Limit",
    "module": "L'Hôpital's Rule",
    "given": "\\lim_{x \\to 0} \\frac{x - \\sin x}{x^3}",
    "formula": "\\sin x = x - x^3/6 + O(x^5)",
    "calculation": "x - \\sin x = x - (x - x^3/6) = x^3/6 -> \\frac{x^3/6}{x^3} = 1/6; (or 3 applications of L'Hôpital: (1 - \\cos x)/3x^2 -> \\sin x / 6x -> 1/6)",
    "result": "1/6",
    "unit": "Dimensionless",
    "keyTakeaway": "Taylor expansion yields 1/6 in one step compared to three rounds of L'Hôpital."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Indeterminate Forms vs Determinate Forms Matrix",
    "subtitle": "Complete classification of algebraic limit forms into indeterminate and determinate expressions",
    "headers": [
      "Form Type",
      "Expression",
      "Limiting Status",
      "Evaluation Technique"
    ],
    "rows": [
      [
        "Indeterminate Quotient",
        "\\frac{0}{0}",
        "Indeterminate",
        "L'Hôpital, factoring, rationalization, standard limits"
      ],
      [
        "Indeterminate Quotient",
        "\\frac{\\pm\\infty}{\\pm\\infty}",
        "Indeterminate",
        "L'Hôpital, divide by highest power of x"
      ],
      [
        "Indeterminate Product",
        "0 \\times (\\pm\\infty)",
        "Indeterminate",
        "Rewrite as \\frac{0}{1/\\infty} = \\frac{0}{0} or \\frac{\\infty}{1/0} = \\frac{\\infty}{\\infty}"
      ],
      [
        "Indeterminate Difference",
        "\\infty - \\infty",
        "Indeterminate",
        "Rationalize or bring to common denominator"
      ],
      [
        "Indeterminate Power",
        "1^\\infty",
        "Indeterminate",
        "Use \\lim f^g = e^{\\lim (f-1)g}"
      ],
      [
        "Indeterminate Power",
        "0^0",
        "Indeterminate",
        "Take natural logarithm: \\ln y = g \\ln f"
      ],
      [
        "Indeterminate Power",
        "\\infty^0",
        "Indeterminate",
        "Take natural logarithm: \\ln y = g \\ln f"
      ],
      [
        "Determinate Sum",
        "\\infty + \\infty = \\infty",
        "Determinate",
        "Direct evaluation"
      ],
      [
        "Determinate Quotient",
        "\\frac{0}{\\infty} = 0, \\; \\frac{\\text{const}}{\\infty} = 0",
        "Determinate",
        "Direct evaluation"
      ],
      [
        "Determinate Power",
        "0^\\infty = 0, \\; \\infty^\\infty = \\infty",
        "Determinate",
        "Direct evaluation"
      ]
    ],
    "keyTakeaway": "There are exactly 7 indeterminate forms in calculus: 0/0, inf/inf, 0*inf, inf-inf, 1^inf, 0^0, and inf^0."
  },
  {
    "id": "t02",
    "title": "T02: Standard Elementary Limits Master Table",
    "subtitle": "All fundamental limits required for rapid evaluation in the IISER IAT syllabus",
    "headers": [
      "Category",
      "Limit Expression",
      "Conditions / Constraints",
      "Key Application"
    ],
    "rows": [
      [
        "Trigonometric",
        "\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1",
        "x in radians",
        "Trig derivatives & limits"
      ],
      [
        "Trigonometric",
        "\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1",
        "x in radians",
        "Trig derivatives & limits"
      ],
      [
        "Trigonometric",
        "\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}",
        "x in radians",
        "Quadratic cosine reduction"
      ],
      [
        "Algebraic",
        "\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}",
        "a > 0, n in Q",
        "Derivative of power x^n"
      ],
      [
        "Exponential",
        "\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1",
        "Base e",
        "Natural exponential rate"
      ],
      [
        "Exponential",
        "\\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a",
        "a > 0",
        "General exponential rate"
      ],
      [
        "Logarithmic",
        "\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1",
        "x in (-1, 1)",
        "Natural log derivative"
      ],
      [
        "Power",
        "\\lim_{x \\to 0} (1 + x)^{1/x} = e",
        "Euler's limit",
        "Compound growth limit"
      ]
    ],
    "keyTakeaway": "Always replace standard limit components with their equivalent first-order Taylor/series approximations as x -> 0."
  },
  {
    "id": "t03",
    "title": "T03: Discontinuity Types & Diagnostic Criteria",
    "subtitle": "Rigorous mathematical classification of function discontinuities",
    "headers": [
      "Discontinuity Type",
      "LHL vs RHL",
      "Value f(a)",
      "Remediability / Action"
    ],
    "rows": [
      [
        "Removable (Hole)",
        "LHL = RHL = L (Finite)",
        "f(a) undefined or f(a) \\neq L",
        "Removable: redefine f(a) = L to make continuous"
      ],
      [
        "Jump (First Kind)",
        "LHL \\neq RHL (Both finite)",
        "Arbitrary or undefined",
        "Non-removable: jump height = |RHL - LHL| > 0"
      ],
      [
        "Essential (Infinite)",
        "At least one limit is \\pm\\infty",
        "Arbitrary or undefined",
        "Non-removable: vertical asymptote (e.g., 1/x at 0)"
      ],
      [
        "Essential (Oscillating)",
        "Limit does not exist due to oscillation",
        "Arbitrary or undefined",
        "Non-removable: infinite oscillations (e.g., sin(1/x) at 0)"
      ]
    ],
    "keyTakeaway": "A discontinuity is removable if and only if the two-sided limit exists."
  },
  {
    "id": "t04",
    "title": "T04: Continuity of Common Function Families",
    "subtitle": "Natural domains of definition and continuity properties of standard functions",
    "headers": [
      "Function Family",
      "Example f(x)",
      "Domain of Continuity",
      "Points of Discontinuity"
    ],
    "rows": [
      [
        "Polynomials",
        "a_n x^n + \\dots + a_0",
        "\\mathbb{R} (Everywhere continuous)",
        "None"
      ],
      [
        "Rational Functions",
        "P(x) / Q(x)",
        "\\{x \\in \\mathbb{R} : Q(x) \\neq 0\\}",
        "Zeros of denominator Q(x)"
      ],
      [
        "Trigonometric",
        "\\sin x, \\; \\cos x",
        "\\mathbb{R}",
        "None"
      ],
      [
        "Tangent & Secant",
        "\\tan x, \\; \\sec x",
        "x \\neq (2k + 1)\\frac{\\pi}{2}, \\; k \\in \\mathbb{Z}",
        "Odd multiples of \\pi/2 (Infinite)"
      ],
      [
        "Exponential",
        "e^x, \\; a^x",
        "\\mathbb{R}",
        "None"
      ],
      [
        "Logarithm",
        "\\ln x, \\; \\log_a x",
        "(0, \\infty)",
        "Undefined for x \\le 0"
      ],
      [
        "Greatest Integer",
        "[x] (Floor)",
        "\\mathbb{R} \\setminus \\mathbb{Z}",
        "All integers \\mathbb{Z} (Jump of 1)"
      ],
      [
        "Fractional Part",
        "{x} = x - [x]",
        "\\mathbb{R} \\setminus \\mathbb{Z}",
        "All integers \\mathbb{Z} (Jump of 1)"
      ]
    ],
    "keyTakeaway": "All elementary functions are continuous at every point in their natural domain of definition."
  },
  {
    "id": "t05",
    "title": "T05: Continuity Theorems for Real Functions",
    "subtitle": "Foundational existence theorems for continuous functions on closed bounded intervals",
    "headers": [
      "Theorem",
      "Hypothesis",
      "Conclusion",
      "Physical / Geometric Meaning"
    ],
    "rows": [
      [
        "Intermediate Value Theorem",
        "f \\in C[a, b], \\; f(a) \\neq f(b)",
        "\\forall k \\text{ between } f(a), f(b), \\; \\exists c : f(c) = k",
        "Curve passes through all intermediate levels without jumping"
      ],
      [
        "Bolzano's Root Theorem",
        "f \\in C[a, b], \\; f(a) f(b) < 0",
        "\\exists c \\in (a, b) : f(c) = 0",
        "Continuous curve crossing X-axis must intersect it"
      ],
      [
        "Extreme Value Theorem",
        "f \\in C[a, b] (Closed, bounded)",
        "\\exists c_1, c_2 : f(c_1) = M, \\; f(c_2) = m",
        "Attains its absolute maximum M and minimum m"
      ],
      [
        "Boundedness Theorem",
        "f \\in C[a, b]",
        "\\exists K > 0 : |f(x)| \\le K \\; \\forall x \\in [a, b]",
        "A continuous function on a closed interval cannot blow up to infinity"
      ]
    ],
    "keyTakeaway": "The closed and bounded interval [a, b] (compactness) is essential for the Extreme Value and Boundedness theorems."
  },
  {
    "id": "t06",
    "title": "T06: Taylor / Maclaurin Series Expansions for Limits",
    "subtitle": "First three non-zero terms of standard Maclaurin series for fast polynomial replacement as x -> 0",
    "headers": [
      "Function f(x)",
      "Maclaurin Expansion (as x -> 0)",
      "Leading Order Error",
      "Effective Use"
    ],
    "rows": [
      [
        "\\sin x",
        "x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\dots",
        "O(x^3)",
        "Replace \\sin x \\approx x - x^3/6"
      ],
      [
        "\\cos x",
        "1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\dots",
        "O(x^2)",
        "Replace 1 - \\cos x \\approx x^2/2 - x^4/24"
      ],
      [
        "\\tan x",
        "x + \\frac{x^3}{3} + \\frac{2x^5}{15} + \\dots",
        "O(x^3)",
        "Replace \\tan x - x \\approx x^3/3"
      ],
      [
        "e^x",
        "1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\dots",
        "O(x^2)",
        "Replace e^x - 1 \\approx x + x^2/2"
      ],
      [
        "\\ln(1 + x)",
        "x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots",
        "O(x^2)",
        "Replace \\ln(1 + x) \\approx x - x^2/2"
      ],
      [
        "(1 + x)^n",
        "1 + n x + \\frac{n(n - 1)}{2} x^2 + \\dots",
        "O(x^2)",
        "Binomial approximation for small x"
      ]
    ],
    "keyTakeaway": "Series expansions resolve subtle cancellations like (x - sin x)/x^3 = 1/6 in a single line."
  }
];

export const SEARCH_CHIPS: string[] = [
  "limit existence left hand limit equals right hand limit",
  "algebra of limits sum product quotient rules",
  "standard trig limit lim x->0 sin(x)/x = 1 in radians",
  "standard trig limit lim x->0 tan(x)/x = 1",
  "standard trig limit lim x->0 (1 - cos(x))/x^2 = 1/2",
  "algebraic limit lim x->a (x^n - a^n)/(x - a) = n a^(n-1)",
  "exponential limit lim x->0 (e^x - 1)/x = 1",
  "general base limit lim x->0 (a^x - 1)/x = ln a",
  "logarithmic limit lim x->0 ln(1 + x)/x = 1",
  "Euler indeterminate 1^infinity limit lim (1 + x)^(1/x) = e",
  "power limit formula lim f(x)^g(x) = e^lim [f(x)-1]g(x)",
  "L'Hopital rule 0/0 and infinity/infinity indeterminate forms",
  "Squeeze sandwich theorem g(x) <= f(x) <= h(x)",
  "continuity at point lim x->a f(x) = f(a) exists and finite",
  "continuity in closed interval [a, b] one-sided boundary limits",
  "removable discontinuity hole in graph LHL = RHL != f(a)",
  "jump non-removable discontinuity LHL != RHL both finite",
  "essential infinite discontinuity limit is +-infinity or oscillates",
  "Intermediate Value Theorem IVT f(c) = k for k between f(a) and f(b)",
  "Bolzano root theorem f(a)f(b) < 0 implies root in (a, b)",
  "Extreme Value Theorem continuous on [a, b] attains max and min",
  "continuity of composite functions continuous of continuous is continuous",
  "polynomial and rational functions continuity everywhere in domain",
  "trigonometric functions continuity in respective domains",
  "modulus function continuity everywhere non-differentiable at vertex",
  "greatest integer function [x] discontinuity at all integers",
  "fractional part function {x} discontinuity at all integers",
  "signum function sgn(x) jump discontinuity at x = 0",
  "Dirichlet function everywhere discontinuous on real line",
  "rationalization method for radical indeterminate limits"
];
