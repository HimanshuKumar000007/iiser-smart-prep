// =======================================================================
// IISER SmartPrep — Sequences, Series & Progression Vault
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
    "title": "Arithmetic Progressions & Linear Sums",
    "shortTitle": "AP & Sums",
    "cardCount": 4,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Arithmetic Means & Mean Insertion",
    "shortTitle": "Arithmetic Means",
    "cardCount": 3,
    "icon": "Split",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Geometric Progressions & Finite Sums",
    "shortTitle": "GP & Finite Sums",
    "cardCount": 4,
    "icon": "TrendingUp",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Infinite Geometric Series & Convergence",
    "shortTitle": "Infinite GP Sum",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Geometric Means & Mean Insertion",
    "shortTitle": "Geometric Means",
    "cardCount": 3,
    "icon": "Target",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "AM-GM-HM Inequality & Optimization",
    "shortTitle": "AM-GM Inequality",
    "cardCount": 4,
    "icon": "Scale",
    "accent": "amber"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Arithmetico-Geometric Progressions",
    "shortTitle": "AGP Series",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Sum of Special Natural Number Powers",
    "shortTitle": "Special Series",
    "cardCount": 4,
    "icon": "Sigma",
    "accent": "purple"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Telescoping Series & Partial Fractions",
    "shortTitle": "Telescoping Sums",
    "cardCount": 3,
    "icon": "Zap",
    "accent": "rose"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Arithmetic Progressions & Linear Sums",
    "title": "Arithmetic Progression General Term",
    "latex": "a_n = a + (n - 1)d",
    "description": "Calculates the nth term of an AP with first term a and constant common difference d = an - an-1.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "First term of the sequence a_1",
        "unit": "Dimensionless"
      },
      {
        "symbol": "d",
        "meaning": "Constant common difference (a_{k+1} - a_k)",
        "unit": "Dimensionless"
      },
      {
        "symbol": "n",
        "meaning": "Positive integer index (n in N)",
        "unit": "Count"
      },
      {
        "symbol": "a_n",
        "meaning": "Value of the nth term",
        "unit": "Dimensionless"
      }
    ],
    "validity": [
      "Valid for all n \\in \\mathbb{N}; common difference d can be positive, negative, or zero."
    ],
    "examApplication": "Finding term number, establishing linear recurrence, and identifying common terms between two APs.",
    "iiserTips": "If an is linear in n (an = An + B), the sequence is strictly an AP with common difference d = A.",
    "commonTrap": "Writing a + nd instead of a + (n - 1)d for the nth term.",
    "crossRefs": [
      "Module 1",
      "Formula 2",
      "Formula 4"
    ],
    "isHighYield": true
  },
  {
    "id": "f-02",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Arithmetic Progressions & Linear Sums",
    "title": "Sum of First n Terms of an AP",
    "latex": "S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right] = \\frac{n}{2}(a + l)",
    "description": "Gauss pairing summation formula for the first n terms of an arithmetic progression, where l = an is the last term.",
    "variables": [
      {
        "symbol": "S_n",
        "meaning": "Sum of the first n terms",
        "unit": "Sum"
      },
      {
        "symbol": "a",
        "meaning": "First term",
        "unit": "Value"
      },
      {
        "symbol": "l",
        "meaning": "Last term (a_n)",
        "unit": "Value"
      },
      {
        "symbol": "n",
        "meaning": "Number of terms being summed",
        "unit": "Count"
      }
    ],
    "validity": [
      "n \\in \\mathbb{N}."
    ],
    "examApplication": "Sum of AP terms is quadratic in n with no constant term: Sn = An^2 + Bn. Common difference d = 2A.",
    "iiserTips": "If ratio of sums of two APs is given as S_n / S'_n = f(n), ratio of nth terms is a_n / a'_n = f(2n - 1).",
    "commonTrap": "Applying Sn formula when n is not an integer or assuming non-zero constant term in pure AP sum.",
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
    "category": "Arithmetic Progressions & Linear Sums",
    "title": "Term Extraction from Partial Sum Function",
    "latex": "a_n = S_n - S_{n-1} \\quad (n \\ge 2), \\quad a_1 = S_1",
    "description": "Recovers the nth term of ANY sequence from its partial sum formula Sn.",
    "variables": [
      {
        "symbol": "S_n",
        "meaning": "Sum of first n terms",
        "unit": "Sum"
      },
      {
        "symbol": "a_n",
        "meaning": "The nth individual term",
        "unit": "Value"
      }
    ],
    "validity": [
      "Valid for any sequence (AP, GP, or arbitrary series); n >= 2 for the difference."
    ],
    "examApplication": "Extremely popular: given Sn = 3n^2 + 5n, find an = 6n + 2.",
    "iiserTips": "Always check n = 1 separately! If a1 = S1 does not match the formula for n=1, the AP starts at n=2.",
    "commonTrap": "Evaluating an = Sn - Sn-1 for n=1 directly, which requires S0 (often undefined).",
    "crossRefs": [
      "Module 1",
      "Formula 2"
    ],
    "isHighYield": true
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Arithmetic Progressions & Linear Sums",
    "title": "Standard Symmetric Choice of AP Terms",
    "latex": "3 \\text{ terms: } a - d, a, a + d; \\quad 4 \\text{ terms: } a - 3d, a - d, a + d, a + 3d",
    "description": "Symmetric variable choices that eliminate the common difference when summing consecutive terms.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Middle term or symmetry center",
        "unit": "Value"
      },
      {
        "symbol": "d",
        "meaning": "Common difference (or half-difference for 4 terms)",
        "unit": "Value"
      }
    ],
    "validity": [
      "For 4 terms, the common difference is 2d, NOT d."
    ],
    "examApplication": "Problems stating \"the sum of 3 numbers in AP is 15\" -> 3a = 15 -> a = 5 immediately.",
    "iiserTips": "For 5 terms: a - 2d, a - d, a, a + d, a + 2d with common difference d.",
    "commonTrap": "Assuming the common difference is d when using (a - 3d, a - d, a + d, a + 3d); it is 2d!",
    "crossRefs": [
      "Module 1",
      "Formula 1"
    ],
    "isHighYield": false
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Arithmetic Means & Mean Insertion",
    "title": "Arithmetic Mean & Insertion of n AMs",
    "latex": "A = \\frac{a + b}{2}, \\quad d = \\frac{b - a}{n + 1}, \\quad A_k = a + k \\frac{b - a}{n + 1}",
    "description": "Single arithmetic mean of two numbers, and formula for the kth inserted arithmetic mean when n AMs are placed between a and b.",
    "variables": [
      {
        "symbol": "a, b",
        "meaning": "Boundary numbers",
        "unit": "Values"
      },
      {
        "symbol": "n",
        "meaning": "Number of AMs inserted between a and b",
        "unit": "Count"
      },
      {
        "symbol": "A_k",
        "meaning": "The kth inserted arithmetic mean",
        "unit": "Value"
      }
    ],
    "validity": [
      "n \\in \\mathbb{N}."
    ],
    "examApplication": "Sum of n arithmetic means inserted between a and b is n times the single AM: \\sum_{k=1}^n A_k = n \\frac{a + b}{2}.",
    "iiserTips": "Remember there are (n + 2) total terms in the resulting AP, so common difference denominator is n + 1.",
    "commonTrap": "Dividing by n instead of (n + 1) when finding the step difference d.",
    "crossRefs": [
      "Module 2",
      "Formula 1"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Geometric Progressions & Finite Sums",
    "title": "Geometric Progression General Term",
    "latex": "a_n = a r^{n - 1}",
    "description": "Calculates the nth term of a GP with first term a and common ratio r = an / an-1.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "First term of the GP",
        "unit": "Value"
      },
      {
        "symbol": "r",
        "meaning": "Constant common ratio (a_{k+1}/a_k)",
        "unit": "Ratio"
      },
      {
        "symbol": "n",
        "meaning": "Term position index",
        "unit": "Count"
      }
    ],
    "validity": [
      "Valid for all n \\in \\mathbb{N}; a \\neq 0, r \\neq 0."
    ],
    "examApplication": "Exponential growth, radioactive decay, and compound interest calculations.",
    "iiserTips": "If an is geometric, ln(an) = ln(a) + (n - 1)ln(r) forms an AP with common difference ln(r).",
    "commonTrap": "Using r^n instead of r^(n-1) for the nth term.",
    "crossRefs": [
      "Module 3",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Geometric Progressions & Finite Sums",
    "title": "Sum of First n Terms of a GP",
    "latex": "S_n = \\frac{a(r^n - 1)}{r - 1} = \\frac{a(1 - r^n)}{1 - r} \\quad (r \\neq 1); \\quad S_n = n a \\quad (r = 1)",
    "description": "Sum of the first n terms of a finite geometric sequence.",
    "variables": [
      {
        "symbol": "S_n",
        "meaning": "Sum of first n terms",
        "unit": "Sum"
      },
      {
        "symbol": "a",
        "meaning": "First term",
        "unit": "Value"
      },
      {
        "symbol": "r",
        "meaning": "Common ratio",
        "unit": "Ratio"
      },
      {
        "symbol": "n",
        "meaning": "Number of terms",
        "unit": "Count"
      }
    ],
    "validity": [
      "Formula requires r \\neq 1. If r = 1, each term is a, so sum is na."
    ],
    "examApplication": "Geometric series sums in algebra, optics, and radioactive decay chains.",
    "iiserTips": "For alternating series with negative r, powers r^n alternate in sign: (-r)^n.",
    "commonTrap": "Using the formula for r = 1, resulting in an undefined 0/0 division.",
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
    "moduleId": 4,
    "category": "Infinite Geometric Series & Convergence",
    "title": "Sum of an Infinite Geometric Progression",
    "latex": "S_\\infty = \\lim_{n \\to \\infty} S_n = \\frac{a}{1 - r} \\iff |r| < 1",
    "description": "Closed-form sum of an infinite geometric progression under the strict convergence criterion |r| < 1.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "First term",
        "unit": "Value"
      },
      {
        "symbol": "r",
        "meaning": "Common ratio satisfying -1 < r < 1",
        "unit": "Dimensionless ratio"
      },
      {
        "symbol": "S_\\infty",
        "meaning": "Finite limiting sum of the infinite series",
        "unit": "Sum"
      }
    ],
    "validity": [
      "Strictly convergent if and only if |r| < 1. If |r| \\ge 1, the series diverges."
    ],
    "examApplication": "Recurring decimals (e.g., 0.333... or 0.2323...), bouncing ball total distance, and fractal perimeters.",
    "iiserTips": "Total distance of a ball dropped from height h with restitution coefficient e: H = h(1 + e^2)/(1 - e^2).",
    "commonTrap": "Applying S_inf = a/(1-r) when |r| >= 1 (e.g. 1 + 2 + 4 + ... does NOT equal 1/(1-2) = -1!).",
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
    "category": "Geometric Means & Mean Insertion",
    "title": "Geometric Mean & Insertion of n GMs",
    "latex": "G = \\sqrt{ab}, \\quad r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}, \\quad G_k = a \\left(\\frac{b}{a}\\right)^{\\frac{k}{n+1}}",
    "description": "Geometric mean of two positive numbers, and formula for the kth inserted GM when n GMs are placed between a and b.",
    "variables": [
      {
        "symbol": "a, b",
        "meaning": "Positive real numbers",
        "unit": "Values > 0"
      },
      {
        "symbol": "n",
        "meaning": "Number of geometric means inserted",
        "unit": "Count"
      },
      {
        "symbol": "G_k",
        "meaning": "The kth geometric mean",
        "unit": "Value"
      }
    ],
    "validity": [
      "a, b > 0 for real geometric means."
    ],
    "examApplication": "Product of n geometric means inserted between a and b is (\\sqrt{ab})^n: \\prod_{k=1}^n G_k = G^n.",
    "iiserTips": "Notice the product of inserted GMs is the nth power of the single GM, directly analogous to the sum of AMs.",
    "commonTrap": "Taking negative roots or dividing exponent by n instead of (n + 1).",
    "crossRefs": [
      "Module 5",
      "Formula 5"
    ],
    "isHighYield": false
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 6,
    "category": "AM-GM-HM Inequality & Optimization",
    "title": "AM-GM-HM Fundamental Inequality",
    "latex": "\\text{AM} \\ge \\text{GM} \\ge \\text{HM} \\iff \\frac{a_1 + a_2 + \\dots + a_n}{n} \\ge \\left(a_1 a_2 \\dots a_n\\right)^{\\frac{1}{n}} \\ge \\frac{n}{\\frac{1}{a_1} + \\frac{1}{a_2} + \\dots + \\frac{1}{a_n}}",
    "description": "Fundamental algebraic inequality for any set of positive real numbers, with equality holding if and only if all terms are equal.",
    "variables": [
      {
        "symbol": "a_1, a_2, \\dots, a_n",
        "meaning": "Positive real numbers (a_i > 0)",
        "unit": "Real numbers"
      },
      {
        "symbol": "n",
        "meaning": "Number of terms",
        "unit": "Count"
      }
    ],
    "validity": [
      "Strictly requires positive real numbers a_i > 0. Equality holds \\iff a_1 = a_2 = \\dots = a_n."
    ],
    "examApplication": "Finding minimum values of expressions like x + 1/x >= 2, or maximum products under constant sums.",
    "iiserTips": "For 2 numbers: GM^2 = AM x HM. Also, minimum of a 2^x + b 2^-x is 2\\sqrt{ab}.",
    "commonTrap": "Applying AM-GM to terms that can be negative, where the inequality completely fails.",
    "crossRefs": [
      "Module 6",
      "Formula 11"
    ],
    "isHighYield": true
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 6,
    "category": "AM-GM-HM Inequality & Optimization",
    "title": "Weighted AM-GM Inequality",
    "latex": "\\frac{w_1 x_1 + w_2 x_2 + \\dots + w_n x_n}{w_1 + w_2 + \\dots + w_n} \\ge \\left(x_1^{w_1} x_2^{w_2} \\dots x_n^{w_n}\\right)^{\\frac{1}{w_1 + \\dots + w_n}}",
    "description": "Weighted generalization of AM-GM for positive terms xi with positive weights wi.",
    "variables": [
      {
        "symbol": "x_i",
        "meaning": "Positive numbers",
        "unit": "Values > 0"
      },
      {
        "symbol": "w_i",
        "meaning": "Positive weights / exponents",
        "unit": "Weights > 0"
      }
    ],
    "validity": [
      "x_i > 0, w_i > 0."
    ],
    "examApplication": "Maximizing x^a y^b subject to x + y = c by splitting terms proportionally.",
    "iiserTips": "To maximize x^2 y^3 when 2x + 3y = 10, write as 2(x/1) + 3(y/1) and apply AM-GM.",
    "commonTrap": "Failing to balance coefficients so that variables cancel in the product.",
    "crossRefs": [
      "Module 6",
      "Formula 10"
    ],
    "isHighYield": false
  },
  {
    "id": "f-12",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Arithmetico-Geometric Progressions",
    "title": "Sum of Infinite AGP Series",
    "latex": "S_\\infty = \\frac{a}{1 - r} + \\frac{d r}{(1 - r)^2} \\iff |r| < 1",
    "description": "Closed-form sum of an infinite arithmetico-geometric series a + (a+d)r + (a+2d)r^2 + ...",
    "variables": [
      {
        "symbol": "a",
        "meaning": "First term of the AP component",
        "unit": "Value"
      },
      {
        "symbol": "d",
        "meaning": "Common difference of the AP component",
        "unit": "Value"
      },
      {
        "symbol": "r",
        "meaning": "Common ratio of the GP component (|r| < 1)",
        "unit": "Ratio"
      }
    ],
    "validity": [
      "Converges strictly if and only if |r| < 1."
    ],
    "examApplication": "Standard IISER IAT problem: evaluate 1 + 2/3 + 3/9 + 4/27 + ... -> a=1, d=1, r=1/3.",
    "iiserTips": "Derive or verify using the shift-and-subtract technique: evaluate S - rS = a + dr + dr^2 + ...",
    "commonTrap": "Forgetting the square in the denominator of the second term: (1 - r)^2.",
    "crossRefs": [
      "Module 7",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-13",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Sum of Special Natural Number Powers",
    "title": "Sum of First n Natural Numbers",
    "latex": "\\sum_{k=1}^n k = 1 + 2 + 3 + \\dots + n = \\frac{n(n + 1)}{2}",
    "description": "Gauss summation formula for the sum of the first n positive integers.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Upper summation index",
        "unit": "Positive integer"
      }
    ],
    "validity": [
      "n \\in \\mathbb{N}."
    ],
    "examApplication": "Handshake problems, round-robin tournament matches, and polynomial degree sums.",
    "iiserTips": "Also equals the binomial coefficient \\binom{n+1}{2}.",
    "commonTrap": "Writing n(n-1)/2 instead of n(n+1)/2.",
    "crossRefs": [
      "Module 8",
      "Formula 14",
      "Formula 15"
    ],
    "isHighYield": true
  },
  {
    "id": "f-14",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Sum of Special Natural Number Powers",
    "title": "Sum of Squares of First n Natural Numbers",
    "latex": "\\sum_{k=1}^n k^2 = 1^2 + 2^2 + 3^2 + \\dots + n^2 = \\frac{n(n + 1)(2n + 1)}{6}",
    "description": "Closed-form cubic polynomial for the sum of the squares of the first n natural numbers.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Number of terms",
        "unit": "Positive integer"
      }
    ],
    "validity": [
      "n \\in \\mathbb{N}."
    ],
    "examApplication": "Variance calculations in statistics, moments of inertia, and finite Riemann sums.",
    "iiserTips": "Notice 2n + 1 = (n) + (n + 1), which helps in quick algebraic checks.",
    "commonTrap": "Dividing by 4 or 3 instead of 6.",
    "crossRefs": [
      "Module 8",
      "Formula 13",
      "Formula 15"
    ],
    "isHighYield": true
  },
  {
    "id": "f-15",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Sum of Special Natural Number Powers",
    "title": "Sum of Cubes of First n Natural Numbers",
    "latex": "\\sum_{k=1}^n k^3 = 1^3 + 2^3 + 3^3 + \\dots + n^3 = \\left[\\frac{n(n + 1)}{2}\\right]^2 = \\left(\\sum_{k=1}^n k\\right)^2",
    "description": "Nicomachus theorem: the sum of the cubes of the first n natural numbers is exactly the square of their sum.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Number of terms",
        "unit": "Positive integer"
      }
    ],
    "validity": [
      "n \\in \\mathbb{N}."
    ],
    "examApplication": "Rapid simplification in series summation problems where sum of cubes appears.",
    "iiserTips": "\\sum k^3 - \\sum k = \\binom{n+1}{2}^2 - \\binom{n+1}{2} = \\binom{n+1}{2}\\binom{n}{2}.",
    "commonTrap": "Confusing \\sum k^3 with (\\sum k)^3 (it is the SQUARE of the sum, not the cube!).",
    "crossRefs": [
      "Module 8",
      "Formula 13",
      "Formula 14"
    ],
    "isHighYield": true
  },
  {
    "id": "f-16",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Telescoping Series & Partial Fractions",
    "title": "Telescoping Sum of Reciprocal Products",
    "latex": "\\sum_{k=1}^n \\frac{1}{k(k + 1)} = \\sum_{k=1}^n \\left(\\frac{1}{k} - \\frac{1}{k+1}\\right) = 1 - \\frac{1}{n + 1} = \\frac{n}{n + 1}",
    "description": "Classic telescoping series where internal terms cancel pairwise, leaving only the boundary terms.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Number of terms in the sum",
        "unit": "Count"
      }
    ],
    "validity": [
      "n \\ge 1. As n -> \\infty, the infinite series sum is \\lim_{n\\to\\infty} \\frac{n}{n+1} = 1."
    ],
    "examApplication": "High-yield in IISER IAT: evaluate \\sum_{k=1}^\\infty 1/(k(k+2)) or 1/(k(k+1)(k+2)).",
    "iiserTips": "General rule: 1/(k(k+d)) = (1/d)[1/k - 1/(k+d)]. For d=2, two terms survive at both ends.",
    "commonTrap": "Forgetting the factor 1/d in front of the partial fraction decomposition.",
    "crossRefs": [
      "Module 9",
      "Formula 13"
    ],
    "isHighYield": true
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Infinite GP",
    "severity": "critical",
    "title": "Applying Infinite GP Formula When |r| >= 1",
    "description": "Using a/(1-r) for divergent geometric series where |r| >= 1.",
    "wrongAssumption": "1 + 2 + 4 + 8 + ... = 1 / (1 - 2) = -1.",
    "correctRule": "The formula S_inf = a/(1-r) is ONLY valid when |r| < 1. For |r| >= 1, the series diverges.",
    "trapScenario": "IISER IAT questions give a series like 1 + 3x + 9x^2 + ... and ask for sum without stating x range; students apply formula without checking |3x| < 1."
  },
  {
    "id": "trap-02",
    "category": "AM-GM Inequality",
    "severity": "critical",
    "title": "Applying AM-GM to Non-Positive Variables",
    "description": "Using AM >= GM when terms can be negative, leading to false minimums.",
    "wrongAssumption": "x + 1/x >= 2 for all real x.",
    "correctRule": "AM-GM requires strictly POSITIVE real numbers. For negative x, x + 1/x <= -2.",
    "trapScenario": "Finding minimum of x + 1/x for x < 0: the maximum is -2, not minimum 2."
  },
  {
    "id": "trap-03",
    "category": "Recovery of nth Term",
    "severity": "high",
    "title": "Ignoring n = 1 in an = Sn - Sn-1",
    "description": "Assuming an = Sn - Sn-1 applies to n = 1 without verifying a1 = S1.",
    "wrongAssumption": "If Sn = 2n^2 + 3n + 1, then an = Sn - Sn-1 = 4n + 1 for all n >= 1.",
    "correctRule": "For n = 1, a1 = S1 = 2 + 3 + 1 = 6. But 4(1) + 1 = 5 != 6. The AP starts at n = 2!",
    "trapScenario": "A non-zero constant term in Sn means the sequence is NOT an AP from the first term."
  },
  {
    "id": "trap-04",
    "category": "Symmetric AP Choice",
    "severity": "medium",
    "title": "Common Difference in 4-Term Symmetric AP",
    "description": "Assuming common difference is d when using (a - 3d, a - d, a + d, a + 3d).",
    "wrongAssumption": "Common difference is d.",
    "correctRule": "The common difference between consecutive terms is (a - d) - (a - 3d) = 2d!",
    "trapScenario": "Students solve for d = 2 and report common difference as 2 instead of 2d = 4."
  },
  {
    "id": "trap-05",
    "category": "Inserted Means Count",
    "severity": "medium",
    "title": "Denominator in Mean Insertion Step",
    "description": "Dividing by n instead of (n + 1) when finding the step difference or ratio.",
    "wrongAssumption": "d = (b - a) / n.",
    "correctRule": "Inserting n means creates (n + 2) total terms, with (n + 1) steps: d = (b - a) / (n + 1).",
    "trapScenario": "Calculating the 3rd inserted AM with step (b - a)/n instead of (b - a)/(n + 1)."
  },
  {
    "id": "trap-06",
    "category": "Special Series Sums",
    "severity": "high",
    "title": "Confusing Sum of Cubes with Cube of Sum",
    "description": "Mistaking \\sum k^3 = (\\sum k)^2 for (\\sum k)^3.",
    "wrongAssumption": "\\sum k^3 = [n(n+1)/2]^3.",
    "correctRule": "\\sum k^3 = [n(n+1)/2]^2 = (\\sum k)^2. The sum of cubes is the SQUARE of the sum of integers.",
    "trapScenario": "Cubing the sum of integers instead of squaring it, leading to a degree 6 polynomial error."
  },
  {
    "id": "trap-07",
    "category": "Ratio of AP Sums to Terms",
    "severity": "high",
    "title": "Incorrect Substitution When Finding Term Ratio from Sum Ratio",
    "description": "Substituting n directly into the sum ratio instead of (2n - 1).",
    "wrongAssumption": "If Sn / S'n = (7n + 1)/(4n + 27), then an / a'n = (7n + 1)/(4n + 27).",
    "correctRule": "To find the ratio of nth terms an / a'n, replace n with (2n - 1) in the sum ratio: (7(2n-1) + 1)/(4(2n-1) + 27).",
    "trapScenario": "Direct substitution gives the ratio of average terms, not the nth terms."
  },
  {
    "id": "trap-08",
    "category": "Common Terms in Two APs",
    "severity": "medium",
    "title": "Finding the Common Difference of Overlapping APs",
    "description": "Assuming the common difference of the intersection AP is d1 + d2.",
    "wrongAssumption": "Common difference of common terms is d1 + d2.",
    "correctRule": "The common terms form an AP whose common difference is LCM(d1, d2).",
    "trapScenario": "For AP1 with d=3 and AP2 with d=4, the common terms have common difference LCM(3, 4) = 12."
  },
  {
    "id": "trap-09",
    "category": "AM-GM Equality Condition",
    "severity": "medium",
    "title": "Claiming Extrema Without Verifying Equality Feasibility",
    "description": "Applying AM-GM to find minimum without checking whether the equality condition can be satisfied.",
    "wrongAssumption": "Minimum of f(x) is the AM-GM bound regardless of domain constraints.",
    "correctRule": "Equality in AM-GM holds IF AND ONLY IF all terms are equal. Ensure the equality point lies within the domain.",
    "trapScenario": "Finding minimum of x + 4/x for x in [3, 5]; equality x = 4/x -> x = 2 is OUTSIDE the interval!"
  },
  {
    "id": "trap-10",
    "category": "AGP Denominator Exponent",
    "severity": "medium",
    "title": "Missing Square in Infinite AGP Denominator",
    "description": "Writing dr / (1 - r) instead of dr / (1 - r)^2 in the second term of infinite AGP.",
    "wrongAssumption": "S_inf = a/(1 - r) + dr/(1 - r).",
    "correctRule": "The second term has (1 - r)^2 in the denominator: S_inf = a/(1 - r) + dr/(1 - r)^2.",
    "trapScenario": "Underestimating the sum of an AGP by a factor of 1/(1 - r)."
  },
  {
    "id": "trap-11",
    "category": "Telescoping Factor Pre-multiplier",
    "severity": "medium",
    "title": "Omitting Pre-factor in Partial Fractions",
    "description": "Writing 1/(k(k+3)) = 1/k - 1/(k+3) without dividing by 3.",
    "wrongAssumption": "1/(k(k+3)) = 1/k - 1/(k+3).",
    "correctRule": "1/k - 1/(k+3) = 3/(k(k+3)). Therefore, 1/(k(k+3)) = (1/3)[1/k - 1/(k+3)].",
    "trapScenario": "Resulting sum is off by a factor of 3."
  },
  {
    "id": "trap-12",
    "category": "Negative Ratio in GP",
    "severity": "medium",
    "title": "Sign Errors with Alternating GP Powers",
    "description": "Writing (-r)^n as -r^n without checking whether n is even or odd.",
    "wrongAssumption": "1 - r + r^2 - r^3 + ... has common ratio r.",
    "correctRule": "The common ratio is (-r). For even powers it is positive; for odd powers it is negative.",
    "trapScenario": "Using r instead of -r in the sum formula S_inf = a / (1 - (-r)) = a / (1 + r)."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "AP Recovery and 10th Term Evaluation",
    "module": "AP & Sums",
    "given": "S_n = 3n^2 + 5n",
    "formula": "a_n = S_n - S_{n-1} = 6n + 2",
    "calculation": "S_1 = 3(1) + 5(1) = 8; a_1 = 8; a_n = (3n^2 + 5n) - [3(n-1)^2 + 5(n-1)] = 6n + 2 -> a_{10} = 6(10) + 2 = 62",
    "result": "62",
    "unit": "Dimensionless",
    "keyTakeaway": "The sequence is an AP with first term 8 and common difference 6; a10 = 62 verified."
  },
  {
    "id": "test-02",
    "title": "Ratio of AP Terms from Sum Ratio",
    "module": "AP & Sums",
    "given": "S_n / S'_n = (7n + 1) / (4n + 27); find a_{11} / a'_{11}",
    "formula": "a_n / a'_n = f(2n - 1)",
    "calculation": "n = 11 -> replace n with 2(11) - 1 = 21 -> a_{11} / a'_{11} = [7(21) + 1] / [4(21) + 27] = (147 + 1) / (84 + 27) = 148 / 111 = 4/3",
    "result": "4/3",
    "unit": "Ratio",
    "keyTakeaway": "Replacing n with (2n - 1) gives the exact ratio of the 11th terms in one step."
  },
  {
    "id": "test-03",
    "title": "Sum of n Inserted Arithmetic Means",
    "module": "Arithmetic Means",
    "given": "Insert 10 AMs between 2 and 22",
    "formula": "\\sum_{k=1}^n A_k = n \\frac{a + b}{2}",
    "calculation": "A = (2 + 22) / 2 = 12; Sum of 10 AMs = 10 \\times 12 = 120; Check: d = (22 - 2)/11 = 20/11 -> sum = 120 (Verified)",
    "result": "120",
    "unit": "Sum",
    "keyTakeaway": "Sum of n inserted arithmetic means is strictly n times the single AM."
  },
  {
    "id": "test-04",
    "title": "Infinite GP Sum and Recurring Decimal Conversion",
    "module": "Infinite GP Sum",
    "given": "Convert 0.232323... to vulgar fraction",
    "formula": "S_\\infty = a / (1 - r)",
    "calculation": "a = 23/100, r = 1/100 -> S_\\infty = (23/100) / (1 - 1/100) = (23/100) / (99/100) = 23/99",
    "result": "23/99",
    "unit": "Rational Fraction",
    "keyTakeaway": "Infinite GP summation provides the exact vulgar fraction of any recurring decimal."
  },
  {
    "id": "test-05",
    "title": "Bouncing Ball Total Distance Traveled",
    "module": "Infinite GP Sum",
    "given": "Ball dropped from h = 10 m, rebound coefficient e = 0.5 (rebound height e^2 h = 0.25 h)",
    "formula": "D = h \\frac{1 + e^2}{1 - e^2}",
    "calculation": "D = 10 \\times \\frac{1 + 0.25}{1 - 0.25} = 10 \\times \\frac{1.25}{0.75} = 10 \\times \\frac{5}{3} = 50/3 \\approx 16.67 \\text{ m}",
    "result": "50/3 \\text{ m}",
    "unit": "Meters",
    "keyTakeaway": "Includes original downward fall plus 2x the infinite geometric progression of bounces."
  },
  {
    "id": "test-06",
    "title": "AM-GM Optimization for Minimum Value",
    "module": "AM-GM Inequality",
    "given": "f(x) = 4e^x + 9e^{-x} \\text{ for } x \\in \\mathbb{R}",
    "formula": "\\frac{A + B}{2} \\ge \\sqrt{AB} \\implies A + B \\ge 2\\sqrt{AB}",
    "calculation": "A = 4e^x > 0, B = 9e^{-x} > 0 -> 4e^x + 9e^{-x} \\ge 2\\sqrt{4e^x \\times 9e^{-x}} = 2\\sqrt{36} = 12; Equality when 4e^x = 9e^{-x} -> e^{2x} = 9/4 -> x = \\ln(3/2)",
    "result": "12 (\\text{at } x = \\ln(1.5))",
    "unit": "Minimum Value",
    "keyTakeaway": "AM-GM gives the global minimum 12, achievable at real x = ln(1.5)."
  },
  {
    "id": "test-07",
    "title": "Infinite AGP Sum Evaluation",
    "module": "AGP Series",
    "given": "S = 1 + 2/3 + 3/9 + 4/27 + 5/81 + ...",
    "formula": "S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2}",
    "calculation": "a = 1, d = 1, r = 1/3 -> S_\\infty = \\frac{1}{1 - 1/3} + \\frac{(1)(1/3)}{(1 - 1/3)^2} = \\frac{1}{2/3} + \\frac{1/3}{4/9} = \\frac{3}{2} + \\frac{3}{4} = \\frac{9}{4} = 2.25",
    "result": "9/4 = 2.25",
    "unit": "Exact Sum",
    "keyTakeaway": "Standard AGP formula yields 9/4 with zero algebraic shifting."
  },
  {
    "id": "test-08",
    "title": "Sum of Squares of First 10 Natural Numbers",
    "module": "Special Series",
    "given": "n = 10, \\sum_{k=1}^{10} k^2",
    "formula": "\\sum_{k=1}^n k^2 = \\frac{n(n + 1)(2n + 1)}{6}",
    "calculation": "\\frac{10 \\times 11 \\times 21}{6} = \\frac{10 \\times 11 \\times 7}{2} = 5 \\times 11 \\times 7 = 385",
    "result": "385",
    "unit": "Sum",
    "keyTakeaway": "Exact integer sum of squares formula matches 1 + 4 + 9 + ... + 100 = 385."
  },
  {
    "id": "test-09",
    "title": "Sum of Cubes Comparison with Square of Sum",
    "module": "Special Series",
    "given": "n = 10, \\sum_{k=1}^{10} k^3",
    "formula": "\\sum k^3 = [n(n+1)/2]^2",
    "calculation": "\\sum k = 10(11)/2 = 55 -> \\sum k^3 = 55^2 = 3025; Check: 1 + 8 + 27 + ... + 1000 = 3025 (Verified)",
    "result": "3025",
    "unit": "Sum",
    "keyTakeaway": "Nicomachus theorem: 55^2 = 3025 verified."
  },
  {
    "id": "test-10",
    "title": "Telescoping Series Evaluation to Infinity",
    "module": "Telescoping Sums",
    "given": "S = \\sum_{k=1}^\\infty \\frac{1}{k(k + 2)}",
    "formula": "S_\\infty = \\frac{1}{2}\\left(1 + \\frac{1}{2}\\right) = \\frac{3}{4}",
    "calculation": "\\frac{1}{k(k+2)} = \\frac{1}{2}\\left(\\frac{1}{k} - \\frac{1}{k+2}\\right); S_n = \\frac{1}{2}[1 + 1/2 - 1/(n+1) - 1/(n+2)] -> S_\\infty = \\frac{1}{2}(3/2) = 3/4",
    "result": "3/4 = 0.75",
    "unit": "Limit Sum",
    "keyTakeaway": "Two boundary terms survive at the lower end, yielding exactly 3/4."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Arithmetic vs Geometric Progression Master Matrix",
    "subtitle": "Side-by-side comparison of definitions, recurrence relations, general terms, and sum formulas",
    "headers": [
      "Feature",
      "Arithmetic Progression (AP)",
      "Geometric Progression (GP)"
    ],
    "rows": [
      [
        "Defining Property",
        "Constant difference: a_{n} - a_{n-1} = d",
        "Constant ratio: a_{n} / a_{n-1} = r"
      ],
      [
        "General Term",
        "a_n = a + (n - 1)d",
        "a_n = a r^{n - 1}"
      ],
      [
        "Sum of First n Terms",
        "S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)",
        "S_n = \\frac{a(r^n - 1)}{r - 1} \\quad (r \\neq 1)"
      ],
      [
        "Infinite Sum S_inf",
        "Diverges to \\pm\\infty (unless a = d = 0)",
        "Converges to \\frac{a}{1 - r} \\iff |r| < 1"
      ],
      [
        "Single Mean",
        "A = \\frac{a + b}{2}",
        "G = \\sqrt{ab} \\quad (a, b > 0)"
      ],
      [
        "Growth Character",
        "Linear growth: an = O(n), Sn = O(n^2)",
        "Exponential growth: an = O(r^n), Sn = O(r^n)"
      ]
    ],
    "keyTakeaway": "AP represents linear additive growth; GP represents multiplicative exponential growth."
  },
  {
    "id": "t02",
    "title": "T02: Standard Natural Number Power Sums Catalog",
    "subtitle": "Closed polynomial formulas, factoring, and binomial identities for integer power sums",
    "headers": [
      "Power p",
      "Sum Expression \\sum_{k=1}^n k^p",
      "Closed Polynomial Form",
      "Leading Term & Asymptotics"
    ],
    "rows": [
      [
        "p = 0",
        "\\sum_{k=1}^n 1 = 1 + 1 + \\dots + 1",
        "n",
        "n"
      ],
      [
        "p = 1",
        "\\sum_{k=1}^n k = 1 + 2 + \\dots + n",
        "\\frac{n(n + 1)}{2} = \\binom{n+1}{2}",
        "\\frac{1}{2} n^2"
      ],
      [
        "p = 2",
        "\\sum_{k=1}^n k^2 = 1^2 + 2^2 + \\dots + n^2",
        "\\frac{n(n + 1)(2n + 1)}{6}",
        "\\frac{1}{3} n^3"
      ],
      [
        "p = 3",
        "\\sum_{k=1}^n k^3 = 1^3 + 2^3 + \\dots + n^3",
        "\\left[\\frac{n(n + 1)}{2}\\right]^2",
        "\\frac{1}{4} n^4"
      ],
      [
        "Odd Integers",
        "1 + 3 + 5 + \\dots + (2n - 1)",
        "n^2",
        "n^2"
      ],
      [
        "Even Integers",
        "2 + 4 + 6 + \\dots + 2n",
        "n(n + 1)",
        "n^2"
      ]
    ],
    "keyTakeaway": "The sum \\sum_{k=1}^n k^p is always a polynomial in n of degree p + 1 with leading coefficient 1/(p + 1)."
  },
  {
    "id": "t03",
    "title": "T03: Means Hierarchy & Properties (AM, GM, HM)",
    "subtitle": "Definitions, formulas, and relationship between the Pythagorean means",
    "headers": [
      "Mean Type",
      "Formula for Two Positive Numbers a, b",
      "Formula for n Positive Numbers",
      "Key Invariant / Property"
    ],
    "rows": [
      [
        "Arithmetic Mean (AM)",
        "A = \\frac{a + b}{2}",
        "A = \\frac{\\sum x_i}{n}",
        "Preserves the total linear sum \\sum x_i"
      ],
      [
        "Geometric Mean (GM)",
        "G = \\sqrt{ab}",
        "G = \\left(\\prod x_i\\right)^{1/n}",
        "Preserves the total product \\prod x_i"
      ],
      [
        "Harmonic Mean (HM)",
        "H = \\frac{2ab}{a + b}",
        "H = \\frac{n}{\\sum (1/x_i)}",
        "Preserves total rate (average speed over equal distances)"
      ],
      [
        "Hierarchy Order",
        "A \\ge G \\ge H",
        "A \\ge G \\ge H",
        "Equality holds \\iff all x_i are identical"
      ],
      [
        "Geometric Relation",
        "G^2 = A \\times H",
        "Valid for 2 positive numbers",
        "GM is the geometric mean of AM and HM"
      ]
    ],
    "keyTakeaway": "AM >= GM >= HM is the primary tool for algebraic optimization when variables are positive."
  },
  {
    "id": "t04",
    "title": "T04: Insertion of Means Between Two Numbers a and b",
    "subtitle": "Step differences, common ratios, and summation / product identities",
    "headers": [
      "Mean Type",
      "Step Parameter",
      "k-th Inserted Mean",
      "Collective Sum / Product"
    ],
    "rows": [
      [
        "n Arithmetic Means",
        "d = \\frac{b - a}{n + 1}",
        "A_k = a + k \\frac{b - a}{n + 1}",
        "\\sum_{k=1}^n A_k = n \\times \\frac{a + b}{2} = n A"
      ],
      [
        "n Geometric Means",
        "r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}",
        "G_k = a \\left(\\frac{b}{a}\\right)^{\\frac{k}{n+1}}",
        "\\prod_{k=1}^n G_k = (\\sqrt{ab})^n = G^n"
      ],
      [
        "n Harmonic Means",
        "D = \\frac{1/b - 1/a}{n + 1}",
        "\\frac{1}{H_k} = \\frac{1}{a} + k D",
        "\\sum_{k=1}^n \\frac{1}{H_k} = n \\times \\frac{1/a + 1/b}{2} = \\frac{n}{H}"
      ]
    ],
    "keyTakeaway": "The sum of n inserted AMs is n times the single AM; the product of n inserted GMs is the nth power of the single GM."
  },
  {
    "id": "t05",
    "title": "T05: Common Telescoping Series Patterns",
    "subtitle": "Partial fraction decompositions that enable catastrophic cancellation in infinite series",
    "headers": [
      "General Term a_k",
      "Partial Fraction Decomposition",
      "Partial Sum S_n",
      "Sum to Infinity S_inf"
    ],
    "rows": [
      [
        "\\frac{1}{k(k + 1)}",
        "\\frac{1}{k} - \\frac{1}{k+1}",
        "1 - \\frac{1}{n+1}",
        "1"
      ],
      [
        "\\frac{1}{k(k + 2)}",
        "\\frac{1}{2}\\left(\\frac{1}{k} - \\frac{1}{k+2}\\right)",
        "\\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{n+1} - \\frac{1}{n+2}\\right)",
        "\\frac{3}{4}"
      ],
      [
        "\\frac{1}{(2k - 1)(2k + 1)}",
        "\\frac{1}{2}\\left(\\frac{1}{2k-1} - \\frac{1}{2k+1}\\right)",
        "\\frac{1}{2}\\left(1 - \\frac{1}{2n+1}\\right)",
        "\\frac{1}{2}"
      ],
      [
        "\\frac{1}{k(k+1)(k+2)}",
        "\\frac{1}{2}\\left(\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)}\\right)",
        "\\frac{1}{2}\\left(\\frac{1}{2} - \\frac{1}{(n+1)(n+2)}\\right)",
        "\\frac{1}{4}"
      ]
    ],
    "keyTakeaway": "Express the numerator as the difference of the outermost factors in the denominator to telescope the sum."
  },
  {
    "id": "t06",
    "title": "T06: Convergence Criteria for Special Infinite Series",
    "subtitle": "Rapid reference tests for series convergence and divergence",
    "headers": [
      "Series Name",
      "Standard Form",
      "Convergence Condition",
      "Sum When Convergent"
    ],
    "rows": [
      [
        "Geometric Series",
        "\\sum_{k=0}^\\infty a r^k",
        "|r| < 1",
        "S = \\frac{a}{1 - r}"
      ],
      [
        "p-Series",
        "\\sum_{k=1}^\\infty \\frac{1}{k^p}",
        "p > 1 (Diverges for p \\le 1)",
        "\\zeta(2) = \\frac{\\pi^2}{6}, \\zeta(4) = \\frac{\\pi^4}{90}"
      ],
      [
        "Harmonic Series",
        "\\sum_{k=1}^\\infty \\frac{1}{k}",
        "Always Diverges (p = 1)",
        "Partial sums grow as \\ln n + \\gamma"
      ],
      [
        "Arithmetico-Geometric",
        "\\sum_{k=0}^\\infty (a + kd)r^k",
        "|r| < 1",
        "S = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2}"
      ]
    ],
    "keyTakeaway": "Any infinite geometric series or AGP diverges if the common ratio |r| >= 1."
  }
];

export const SEARCH_CHIPS: string[] = [
  "arithmetic progression general term an = a + (n - 1)d",
  "sum of arithmetic progression Sn = (n/2)[2a + (n-1)d]",
  "AP sum with first and last terms Sn = (n/2)(a + l)",
  "recovering nth term from sum an = Sn - Sn-1",
  "arithmetic mean AM = (a + b) / 2",
  "insertion of n arithmetic means d = (b - a) / (n + 1)",
  "sum of n arithmetic means n times AM(a, b)",
  "geometric progression general term an = a r^(n - 1)",
  "sum of geometric progression Sn = a (r^n - 1) / (r - 1)",
  "sum of infinite GP S_inf = a / (1 - r) for |r| < 1",
  "geometric mean GM = sqrt(ab) for positive numbers",
  "insertion of n geometric means r = (b/a)^(1/(n+1))",
  "product of n geometric means (GM(a, b))^n",
  "AM GM HM fundamental inequality AM >= GM >= HM",
  "AM GM equality condition holds iff all numbers are equal",
  "harmonic progression HP reciprocal of AP",
  "harmonic mean HM = 2ab / (a + b)",
  "relation between AM GM HM GM^2 = AM x HM",
  "arithmetico-geometric progression AGP general term (a+(n-1)d)r^(n-1)",
  "sum of infinite AGP S_inf = a/(1-r) + dr/(1-r)^2",
  "sum of first n natural numbers sum k = n(n+1)/2",
  "sum of squares of n natural numbers sum k^2 = n(n+1)(2n+1)/6",
  "sum of cubes of n natural numbers sum k^3 = [n(n+1)/2]^2",
  "sum of cubes equals square of sum of integers",
  "telescoping series method of differences partial fractions",
  "sum of odds 1 + 3 + ... + (2n-1) = n^2",
  "sum of evens 2 + 4 + ... + 2n = n(n+1)",
  "Cauchy Schwarz inequality (sum ai bi)^2 <= (sum ai^2)(sum bi^2)",
  "weighted AM GM inequality sum wi xi / sum wi",
  "convergent series ratio test and comparison test"
];
