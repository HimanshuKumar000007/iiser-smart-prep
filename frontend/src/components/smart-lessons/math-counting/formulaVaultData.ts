// =======================================================================
// IISER SmartPrep — Permutations, Combinations & Binomial Vault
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
    "title": "Fundamental Principles of Counting",
    "shortTitle": "Counting Principles",
    "cardCount": 2,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Factorials and Factorial Simplification",
    "shortTitle": "Factorials",
    "cardCount": 2,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Permutations and Formula Derivation",
    "shortTitle": "Permutations",
    "cardCount": 2,
    "icon": "Zap",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Permutations with Repetition and Identical Objects",
    "shortTitle": "Identical & Repeated",
    "cardCount": 2,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Restricted Arrangements",
    "shortTitle": "Restricted Arrangements",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Circular Permutations",
    "shortTitle": "Circular Permutations",
    "cardCount": 2,
    "icon": "BookOpen",
    "accent": "amber"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Combinations and Formula Derivation",
    "shortTitle": "Combinations",
    "cardCount": 2,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Properties and Identities of Combinations",
    "shortTitle": "Combination Identities",
    "cardCount": 5,
    "icon": "Sigma",
    "accent": "purple"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Applications of Permutations and Combinations",
    "shortTitle": "P&C Applications",
    "cardCount": 5,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Binomial Theorem and Its Derivation",
    "shortTitle": "Binomial Theorem",
    "cardCount": 4,
    "icon": "Sparkles",
    "accent": "amber"
  },
  {
    "id": "m11",
    "number": 11,
    "title": "Pascal's Triangle and Binomial Coefficients",
    "shortTitle": "Pascal's Triangle",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m12",
    "number": 12,
    "title": "General Term and Coefficient Extraction",
    "shortTitle": "General Term & Extraction",
    "cardCount": 3,
    "icon": "BookOpen",
    "accent": "purple"
  },
  {
    "id": "m13",
    "number": 13,
    "title": "Middle Terms in Binomial Expansion",
    "shortTitle": "Middle Terms",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m14",
    "number": 14,
    "title": "Applications and Binomial Identities",
    "shortTitle": "Binomial Applications & Identities",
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
    "category": "Fundamental Principles of Counting",
    "title": "Generalized Product Rule",
    "latex": "\\text{Total Ways} = n_1 \\times n_2 \\times n_3 \\times \\dots \\times n_k",
    "description": "For a k-stage sequential process with n_i choices at stage i.",
    "variables": [
      {
        "symbol": "m + n",
        "meaning": "If an event can occur in $m$ ways and a second mutually exclusive event can occur in $n$ ways, then either the first OR the second can occur in $m + n$ ways.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m \\times n",
        "meaning": "If a first operation has $m$ possible outcomes, and for EACH of these outcomes a second operation has $n$ possible outcomes, the sequential pair occurs in $m \\times n$ ways.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "N(\\text{Required}) = N(\\text{Total}) - N(\\text{Forbidden})",
        "meaning": "Subtracting the unwanted outcomes from the unrestricted universe to find favorable outcomes with minimal casework.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Complementary \"At Least\" Trigger: Whenever a problem contains the words \"at least one\", calculate total unrestricted outcomes minus the count where NONE of the condition is satisfied.",
    "commonTrap": "Allowing leading zero in multi-digit number formation. Correction: 034 is a 2-digit number (34), not a 3-digit number. Leading slot has 9 choices from {1..9}.",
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
    "category": "Fundamental Principles of Counting",
    "title": "Complementary Principle for \"At Least One\"",
    "latex": "N(\\ge 1 \\text{ favorable}) = N(\\text{Total unrestricted}) - N(\\text{Zero favorable})",
    "description": "Reduces an entire summation over k ≥ 1 into 1 single subtraction.",
    "variables": [
      {
        "symbol": "m + n",
        "meaning": "If an event can occur in $m$ ways and a second mutually exclusive event can occur in $n$ ways, then either the first OR the second can occur in $m + n$ ways.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m \\times n",
        "meaning": "If a first operation has $m$ possible outcomes, and for EACH of these outcomes a second operation has $n$ possible outcomes, the sequential pair occurs in $m \\times n$ ways.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "N(\\text{Required}) = N(\\text{Total}) - N(\\text{Forbidden})",
        "meaning": "Subtracting the unwanted outcomes from the unrestricted universe to find favorable outcomes with minimal casework.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Complementary \"At Least\" Trigger: Whenever a problem contains the words \"at least one\", calculate total unrestricted outcomes minus the count where NONE of the condition is satisfied.",
    "commonTrap": "Adding alternatives that share non-empty overlap without subtracting the intersection. Correction: Rule of Sum strictly requires mutually exclusive events; if overlap exists, use $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.",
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
    "category": "Factorials and Factorial Simplification",
    "title": "Factorial Recurrence & Quotients",
    "latex": "n! = n(n - 1)!, \\qquad \\frac{n!}{(n - r)!} = n(n - 1)(n - 2)\\dots(n - r + 1)",
    "description": "Expanding only the difference terms avoids calculating massive intermediate factorials.",
    "variables": [
      {
        "symbol": "n!",
        "meaning": "For non-negative integer $n$, the product of all positive integers $\\le n$: $n! = n \\times (n-1) \\times \\dots \\times 1$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "0! = 1",
        "meaning": "Derived from recurrence $n! = n(n-1)!$ at $n=1$: $1! = 1 \\cdot 0! \\implies 0! = 1$. Matches the empty product.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "E_p(n!)",
        "meaning": "Exact exponent of prime $p$ dividing $n!$: $E_p(n!) = \\sum_{k=1}^{\\infty} \\lfloor n / p^k \\rfloor$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Trailing Zeros Mental Math: To count trailing zeros in $n!$, divide by 5, keep integer quotient, divide quotient by 5, and repeat until 0. Sum quotients!",
    "commonTrap": "Assuming $0! = 0$. Correction: $0! = 1$. If $0!$ were $0$, permutation formulas like $^nP_n = n!/0!$ would result in division by zero.",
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
    "category": "Factorials and Factorial Simplification",
    "title": "Trailing Zeros in n!",
    "latex": "\\text{Trailing Zeros} = E_5(n!) = \\left\\lfloor\\frac{n}{5}\\right\\rfloor + \\left\\lfloor\\frac{n}{25}\\right\\rfloor + \\left\\lfloor\\frac{n}{125}\\right\\rfloor + \\dots",
    "description": "The factorial $n! = n(n-1)!$ quantifies permutations of $n$ distinct objects. Its boundary convention $0! = 1$ ensures algebraic consistency across all combinatorial formulas, while Legendre’s prime-power exponent formula extracts exact prime powers and trailing zeros.",
    "variables": [
      {
        "symbol": "n!",
        "meaning": "For non-negative integer $n$, the product of all positive integers $\\le n$: $n! = n \\times (n-1) \\times \\dots \\times 1$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "0! = 1",
        "meaning": "Derived from recurrence $n! = n(n-1)!$ at $n=1$: $1! = 1 \\cdot 0! \\implies 0! = 1$. Matches the empty product.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "E_p(n!)",
        "meaning": "Exact exponent of prime $p$ dividing $n!$: $E_p(n!) = \\sum_{k=1}^{\\infty} \\lfloor n / p^k \\rfloor$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Factor 2 is always in excess, so factor 5 strictly dictates powers of 10."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Trailing Zeros Mental Math: To count trailing zeros in $n!$, divide by 5, keep integer quotient, divide quotient by 5, and repeat until 0. Sum quotients!",
    "commonTrap": "Treating $(a + b)!$ as $a! + b!$ or $(ab)!$ as $a! b!$. Correction: Factorial is strictly non-linear: $(2+3)! = 5! = 120$, while $2! + 3! = 2 + 6 = 8$.",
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
    "moduleId": 3,
    "category": "Permutations and Formula Derivation",
    "title": "Permutation Formula (Slot Derivation)",
    "latex": "{}^n P_r = n(n - 1)(n - 2)\\dots(n - r + 1) = \\frac{n!}{(n - r)!}",
    "description": "First slot has n choices, second has n-1 choices, down to r-th slot with n-(r-1) choices.",
    "variables": [
      {
        "symbol": "{}^n P_r = P(n, r)",
        "meaning": "The number of distinct ordered arrangements of $r$ objects chosen from $n$ distinct objects without repetition.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Descending Factor Product: To compute $^nP_r$, write $n$ and multiply down by $r$ descending integers (e.g. $^8P_3 = 8 \\times 7 \\times 6 = 336$) without calculating $8!$ or $5!$.",
    "commonTrap": "Confusing $^nP_{n-1}$ with $(n-1)!$. Correction: ${}^nP_{n-1} = \\frac{n!}{(n-(n-1))!} = \\frac{n!}{1!} = n!$, NOT $(n-1)!$.",
    "crossRefs": [
      "Module 3",
      "Formula 4",
      "Formula 6"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Permutations and Formula Derivation",
    "title": "Special Boundary Values",
    "latex": "{}^n P_0 = 1, \\quad {}^n P_1 = n, \\quad {}^n P_{n-1} = n!, \\quad {}^n P_n = n!",
    "description": "Arranging n-1 items from n leaves 1 item for the last slot, hence matches n!. ",
    "variables": [
      {
        "symbol": "{}^n P_r = P(n, r)",
        "meaning": "The number of distinct ordered arrangements of $r$ objects chosen from $n$ distinct objects without repetition.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Descending Factor Product: To compute $^nP_r$, write $n$ and multiply down by $r$ descending integers (e.g. $^8P_3 = 8 \\times 7 \\times 6 = 336$) without calculating $8!$ or $5!$.",
    "commonTrap": "Using permutations when order does not matter (e.g. choosing team members). Correction: If role/order is irrelevant, use combinations $^nC_r$. Permutations overcount groups by $r!$.",
    "crossRefs": [
      "Module 3",
      "Formula 5",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Permutations with Repetition and Identical Objects",
    "title": "Unrestricted Repetition Formula",
    "latex": "\\text{Arrangements} = n^r \\qquad (r \\text{ slots, } n \\text{ choices per slot})",
    "description": "Applicable to digit codes, binary strings, and coin tosses.",
    "variables": [
      {
        "symbol": "n^r",
        "meaning": "Arranging $r$ slots when each slot can select any of $n$ available types with unrestricted reuse.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{n!}{p! q! r! \\dots}",
        "meaning": "Arrangements of $n$ items of which $p$ are of kind 1, $q$ are of kind 2, $r$ are of kind 3, etc. ($p + q + r + \\dots = n$).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Frequency Checklist Before Division: When solving anagrams, write out the frequency list of letters first. Sum frequencies to confirm they equal total length $n$ before computing factorials.",
    "commonTrap": "Forgetting to include single-letter factorials ($1!$) in the denominator sanity-check. Correction: While $1! = 1$, writing it ensures that the sum of denominator factorials matches numerator $n$.",
    "crossRefs": [
      "Module 4",
      "Formula 6",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Permutations with Repetition and Identical Objects",
    "title": "Multinomial Arrangement Formula",
    "latex": "\\text{Distinct Arrangements} = \\frac{n!}{p_1! p_2! \\dots p_k!} \\quad \\left(\\sum p_i = n\\right)",
    "description": "Divides out the p_i! internal permutations of identical items that do not create new arrangements.",
    "variables": [
      {
        "symbol": "n^r",
        "meaning": "Arranging $r$ slots when each slot can select any of $n$ available types with unrestricted reuse.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{n!}{p! q! r! \\dots}",
        "meaning": "Arrangements of $n$ items of which $p$ are of kind 1, $q$ are of kind 2, $r$ are of kind 3, etc. ($p + q + r + \\dots = n$).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Frequency Checklist Before Division: When solving anagrams, write out the frequency list of letters first. Sum frequencies to confirm they equal total length $n$ before computing factorials.",
    "commonTrap": "Using $n^r$ for anagrams with repeated letters. Correction: $n^r$ assumes an infinite replenishment pool; BANANA only has three As and two Ns available.",
    "crossRefs": [
      "Module 4",
      "Formula 7",
      "Formula 9"
    ],
    "isHighYield": true
  },
  {
    "id": "f-09",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Restricted Arrangements",
    "title": "Block Method Formula",
    "latex": "\\text{Ways (Together)} = (n - k + 1)! \\times k!",
    "description": "Treat k items as 1 bundle, giving n − k + 1 effective units. Multiply by k! internal permutations.",
    "variables": [
      {
        "symbol": "(n - k + 1)! \\times k!",
        "meaning": "Used when $k$ specified items must remain together. Bundle them into 1 unit, arrange the resulting units, then multiply by internal permutations of the bundle.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n! \\times {}^{n+1}C_m \\times m!",
        "meaning": "Used when $m$ specified items must NEVER be adjacent. Arrange the $n$ unrestricted items first, creating $n+1$ gaps, then choose gaps for the $m$ items.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{n!}{k!}",
        "meaning": "When $k$ specified objects must appear in a pre-assigned relative order (not necessarily adjacent).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "The \"No Two Adjacent\" Gap Formula: To seat $n$ boys and $m$ girls with no two girls together, multiply $n!$ directly by ${}^{n+1}P_m$.",
    "commonTrap": "Omitting outer end gaps in the Gap Method. Correction: $n$ seated items produce $n + 1$ gaps, NOT $n - 1$ gaps.",
    "crossRefs": [
      "Module 5",
      "Formula 8",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Restricted Arrangements",
    "title": "Gap Method Formula",
    "latex": "\\text{Ways (Separated)} = n! \\times {}^{n+1}C_m \\times m! = n! \\times {}^{n+1}P_m \\quad (m \\le n+1)",
    "description": "n unrestricted items create n + 1 gaps (including outer ends). Insert m items into distinct gaps.",
    "variables": [
      {
        "symbol": "(n - k + 1)! \\times k!",
        "meaning": "Used when $k$ specified items must remain together. Bundle them into 1 unit, arrange the resulting units, then multiply by internal permutations of the bundle.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n! \\times {}^{n+1}C_m \\times m!",
        "meaning": "Used when $m$ specified items must NEVER be adjacent. Arrange the $n$ unrestricted items first, creating $n+1$ gaps, then choose gaps for the $m$ items.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{n!}{k!}",
        "meaning": "When $k$ specified objects must appear in a pre-assigned relative order (not necessarily adjacent).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "The \"No Two Adjacent\" Gap Formula: To seat $n$ boys and $m$ girls with no two girls together, multiply $n!$ directly by ${}^{n+1}P_m$.",
    "commonTrap": "Confusing \"no two girls together\" with \"not all girls together\". Correction: \"Not all together\" = Total − (All 3 together), which still permits 2 girls together. \"No two together\" forbids ANY pair from touching and must use the Gap Method.",
    "crossRefs": [
      "Module 5",
      "Formula 9",
      "Formula 11"
    ],
    "isHighYield": false
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Restricted Arrangements",
    "title": "Relative Order Division",
    "latex": "\\text{Ways (Fixed Relative Order)} = \\frac{n!}{k!}",
    "description": "Exactly 1 out of the k! internal orderings satisfies the prescribed relative sequence.",
    "variables": [
      {
        "symbol": "(n - k + 1)! \\times k!",
        "meaning": "Used when $k$ specified items must remain together. Bundle them into 1 unit, arrange the resulting units, then multiply by internal permutations of the bundle.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n! \\times {}^{n+1}C_m \\times m!",
        "meaning": "Used when $m$ specified items must NEVER be adjacent. Arrange the $n$ unrestricted items first, creating $n+1$ gaps, then choose gaps for the $m$ items.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{n!}{k!}",
        "meaning": "When $k$ specified objects must appear in a pre-assigned relative order (not necessarily adjacent).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "The \"No Two Adjacent\" Gap Formula: To seat $n$ boys and $m$ girls with no two girls together, multiply $n!$ directly by ${}^{n+1}P_m$.",
    "commonTrap": "Omitting outer end gaps in the Gap Method. Correction: $n$ seated items produce $n + 1$ gaps, NOT $n - 1$ gaps.",
    "crossRefs": [
      "Module 5",
      "Formula 10",
      "Formula 12"
    ],
    "isHighYield": true
  },
  {
    "id": "f-12",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Circular Permutations",
    "title": "Circular Permutation Derivation",
    "latex": "\\text{Circular Permutations} = \\frac{n!}{n} = (n - 1)!",
    "description": "Fix 1 object to break rotational symmetry, then arrange the remaining n − 1 objects linearly.",
    "variables": [
      {
        "symbol": "(n - 1)!",
        "meaning": "Arrangements of $n$ distinct objects along a closed circle where rotations are considered identical.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{(n - 1)!}{2}",
        "meaning": "Circular arrangements of $n \\ge 3$ distinct beads where flipping the necklace over makes clockwise and counter-clockwise orientations identical.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Circular Gap Method: To seat $n$ boys and $m$ girls in a circle with no two girls together, arrange boys in $(n-1)!$ circular ways, producing $n$ gaps. Then arrange girls in ${}^n P_m$ ways $\\implies (n-1)! \\times {}^n P_m$.",
    "commonTrap": "Applying $(n-1)!$ when chairs are numbered or positions have distinct labels. Correction: Numbered chairs break rotational equivalence; total arrangements = $n!$.",
    "crossRefs": [
      "Module 6",
      "Formula 11",
      "Formula 13"
    ],
    "isHighYield": false
  },
  {
    "id": "f-13",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Circular Permutations",
    "title": "Necklace / Flip-Symmetric Permutations",
    "latex": "\\text{Necklace Arrangements} = \\frac{(n - 1)!}{2} \\quad (n \\ge 3)",
    "description": "In circular arrangements, rotational shifts of the entire group do not create new relative neighbor patterns, collapsing $n!$ linear arrangements into $(n-1)!$. When clockwise and counter-clockwise views are indistinguishable (necklaces/garlands), reflection symmetry further halves the count to $(n-1)!/2$.",
    "variables": [
      {
        "symbol": "(n - 1)!",
        "meaning": "Arrangements of $n$ distinct objects along a closed circle where rotations are considered identical.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{(n - 1)!}{2}",
        "meaning": "Circular arrangements of $n \\ge 3$ distinct beads where flipping the necklace over makes clockwise and counter-clockwise orientations identical.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Applies only when reflection turns clockwise into counter-clockwise indistinguishably."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Circular Gap Method: To seat $n$ boys and $m$ girls in a circle with no two girls together, arrange boys in $(n-1)!$ circular ways, producing $n$ gaps. Then arrange girls in ${}^n P_m$ ways $\\implies (n-1)! \\times {}^n P_m$.",
    "commonTrap": "Halving for people seated at a table. Correction: Humans have distinct left and right hands; people at a table are NOT flip-symmetric! Do NOT divide by 2.",
    "crossRefs": [
      "Module 6",
      "Formula 12",
      "Formula 14"
    ],
    "isHighYield": true
  },
  {
    "id": "f-14",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Combinations and Formula Derivation",
    "title": "Combination Formula Derivation",
    "latex": "{}^n C_r = \\frac{{}^n P_r}{r!} = \\frac{n!}{r!(n - r)!}",
    "description": "First select r items without order, then permute them in r! ways to form nPr.",
    "variables": [
      {
        "symbol": "{}^n C_r = C(n, r) = \\binom{n}{r}",
        "meaning": "The number of distinct unordered subsets of size $r$ chosen from $n$ distinct objects.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Symmetry Reduction Trick: When $r > n/2$, replace $r$ with $n - r$ to compute with far fewer numerator and denominator terms.",
    "commonTrap": "Using combinations when positions on the committee have distinct titles (President, Secretary). Correction: Distinguishable roles introduce order, turning the selection into a permutation $^nC_r \\times r! = {}^nP_r$.",
    "crossRefs": [
      "Module 7",
      "Formula 13",
      "Formula 15"
    ],
    "isHighYield": false
  },
  {
    "id": "f-15",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Combinations and Formula Derivation",
    "title": "High-Frequency Small Combinations",
    "latex": "{}^n C_0 = 1, \\quad {}^n C_1 = n, \\quad {}^n C_2 = \\frac{n(n - 1)}{2}, \\quad {}^n C_3 = \\frac{n(n - 1)(n - 2)}{6}, \\quad {}^n C_n = 1",
    "description": "Standard factorial values for rapid mental calculation.",
    "variables": [
      {
        "symbol": "{}^n C_r = C(n, r) = \\binom{n}{r}",
        "meaning": "The number of distinct unordered subsets of size $r$ chosen from $n$ distinct objects.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Symmetry Reduction Trick: When $r > n/2$, replace $r$ with $n - r$ to compute with far fewer numerator and denominator terms.",
    "commonTrap": "Assuming $^nC_x = {}^nC_y$ forces $x = y$ exclusively. Correction: Symmetry also allows $x + y = n$ (e.g. $^8C_3 = {}^8C_5$ with $3 + 5 = 8$).",
    "crossRefs": [
      "Module 7",
      "Formula 14",
      "Formula 16"
    ],
    "isHighYield": true
  },
  {
    "id": "f-16",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Properties and Identities of Combinations",
    "title": "Consecutive Index Ratio",
    "latex": "\\frac{\\binom{n}{r}}{\\binom{n}{r-1}} = \\frac{n - r + 1}{r}",
    "description": "Determines monotonicity of binomial coefficients; strictly > 1 when r < (n+1)/2.",
    "variables": [
      {
        "symbol": "\\binom{n}{r} = \\binom{n}{n-r}",
        "meaning": "Choosing $r$ objects to include from $n$ distinct objects is identical to choosing the $n-r$ objects to leave behind.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}",
        "meaning": "Distinguishes a specific marked element $x_0$: either $x_0$ is chosen (leaving $r-1$ to choose from $n-1$) or $x_0$ is omitted (leaving $r$ to choose from $n-1$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} = \\frac{n}{r} \\binom{n-1}{r-1}",
        "meaning": "Pulls the upper and lower indices out of the combination, enabling cancellation with variable multipliers in sums like $\\sum r \\binom{n}{r}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Index Matching in Pascal Equation: To apply $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$, check: upper indices MUST be identical ($n$), lower indices MUST differ by exactly $1$ ($r$ and $r-1$). Result takes $(n+1)$ on top and the GREATER of the two bottom indices ($r$).",
    "commonTrap": "Assuming $\\binom{n}{x} = \\binom{n}{y}$ guarantees $x = y$. Correction: Always check both $x = y$ AND $x + y = n$. Reject only if out of bounds.",
    "crossRefs": [
      "Module 8",
      "Formula 15",
      "Formula 17"
    ],
    "isHighYield": false
  },
  {
    "id": "f-17",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Properties and Identities of Combinations",
    "title": "Sum of All Subsets (Full Row Sum)",
    "latex": "\\sum_{r=0}^n \\binom{n}{r} = \\binom{n}{0} + \\binom{n}{1} + \\dots + \\binom{n}{n} = 2^n",
    "description": "Total number of subsets of an n-element set, obtained by setting x = y = 1 in (x+y)^n.",
    "variables": [
      {
        "symbol": "\\binom{n}{r} = \\binom{n}{n-r}",
        "meaning": "Choosing $r$ objects to include from $n$ distinct objects is identical to choosing the $n-r$ objects to leave behind.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}",
        "meaning": "Distinguishes a specific marked element $x_0$: either $x_0$ is chosen (leaving $r-1$ to choose from $n-1$) or $x_0$ is omitted (leaving $r$ to choose from $n-1$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} = \\frac{n}{r} \\binom{n-1}{r-1}",
        "meaning": "Pulls the upper and lower indices out of the combination, enabling cancellation with variable multipliers in sums like $\\sum r \\binom{n}{r}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Telescoping Hockey Stick Trick: When summing $\\binom{k}{r}$ where the bottom index $r$ is constant while top $k$ runs from $r$ to $n$, instantly bump BOTH indices by 1: answer is $\\binom{n+1}{r+1}$.",
    "commonTrap": "Confusing Pascal sum: writing $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r-1}$. Correction: The upper index increments by 1; the lower index retains the LARGER value.",
    "crossRefs": [
      "Module 8",
      "Formula 16",
      "Formula 18"
    ],
    "isHighYield": true
  },
  {
    "id": "f-18",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Properties and Identities of Combinations",
    "title": "Even and Odd Index Equipartition",
    "latex": "\\sum_{r \\text{ even}} \\binom{n}{r} = \\sum_{r \\text{ odd}} \\binom{n}{r} = 2^{n-1}",
    "description": "Half of all non-empty subsets have even cardinality and half have odd cardinality.",
    "variables": [
      {
        "symbol": "\\binom{n}{r} = \\binom{n}{n-r}",
        "meaning": "Choosing $r$ objects to include from $n$ distinct objects is identical to choosing the $n-r$ objects to leave behind.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}",
        "meaning": "Distinguishes a specific marked element $x_0$: either $x_0$ is chosen (leaving $r-1$ to choose from $n-1$) or $x_0$ is omitted (leaving $r$ to choose from $n-1$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} = \\frac{n}{r} \\binom{n-1}{r-1}",
        "meaning": "Pulls the upper and lower indices out of the combination, enabling cancellation with variable multipliers in sums like $\\sum r \\binom{n}{r}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Index Matching in Pascal Equation: To apply $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$, check: upper indices MUST be identical ($n$), lower indices MUST differ by exactly $1$ ($r$ and $r-1$). Result takes $(n+1)$ on top and the GREATER of the two bottom indices ($r$).",
    "commonTrap": "Assuming $\\binom{n}{x} = \\binom{n}{y}$ guarantees $x = y$. Correction: Always check both $x = y$ AND $x + y = n$. Reject only if out of bounds.",
    "crossRefs": [
      "Module 8",
      "Formula 17",
      "Formula 19"
    ],
    "isHighYield": false
  },
  {
    "id": "f-19",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Properties and Identities of Combinations",
    "title": "Hockey-Stick (Parallel Summation) Identity",
    "latex": "\\sum_{i=r}^n \\binom{i}{r} = \\binom{r}{r} + \\binom{r+1}{r} + \\dots + \\binom{n}{r} = \\binom{n+1}{r+1}",
    "description": "Summing diagonally downwards in Pascal’s triangle equals the entry down-right.",
    "variables": [
      {
        "symbol": "\\binom{n}{r} = \\binom{n}{n-r}",
        "meaning": "Choosing $r$ objects to include from $n$ distinct objects is identical to choosing the $n-r$ objects to leave behind.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}",
        "meaning": "Distinguishes a specific marked element $x_0$: either $x_0$ is chosen (leaving $r-1$ to choose from $n-1$) or $x_0$ is omitted (leaving $r$ to choose from $n-1$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} = \\frac{n}{r} \\binom{n-1}{r-1}",
        "meaning": "Pulls the upper and lower indices out of the combination, enabling cancellation with variable multipliers in sums like $\\sum r \\binom{n}{r}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Telescoping Hockey Stick Trick: When summing $\\binom{k}{r}$ where the bottom index $r$ is constant while top $k$ runs from $r$ to $n$, instantly bump BOTH indices by 1: answer is $\\binom{n+1}{r+1}$.",
    "commonTrap": "Confusing Pascal sum: writing $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r-1}$. Correction: The upper index increments by 1; the lower index retains the LARGER value.",
    "crossRefs": [
      "Module 8",
      "Formula 18",
      "Formula 20"
    ],
    "isHighYield": true
  },
  {
    "id": "f-20",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Properties and Identities of Combinations",
    "title": "Sum of Squares of Binomial Coefficients",
    "latex": "\\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}",
    "description": "Derived from coefficient of x^n in (1+x)^n (x+1)^n = (1+x)^{2n}.",
    "variables": [
      {
        "symbol": "\\binom{n}{r} = \\binom{n}{n-r}",
        "meaning": "Choosing $r$ objects to include from $n$ distinct objects is identical to choosing the $n-r$ objects to leave behind.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}",
        "meaning": "Distinguishes a specific marked element $x_0$: either $x_0$ is chosen (leaving $r-1$ to choose from $n-1$) or $x_0$ is omitted (leaving $r$ to choose from $n-1$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{r} = \\frac{n}{r} \\binom{n-1}{r-1}",
        "meaning": "Pulls the upper and lower indices out of the combination, enabling cancellation with variable multipliers in sums like $\\sum r \\binom{n}{r}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Index Matching in Pascal Equation: To apply $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$, check: upper indices MUST be identical ($n$), lower indices MUST differ by exactly $1$ ($r$ and $r-1$). Result takes $(n+1)$ on top and the GREATER of the two bottom indices ($r$).",
    "commonTrap": "Assuming $\\binom{n}{x} = \\binom{n}{y}$ guarantees $x = y$. Correction: Always check both $x = y$ AND $x + y = n$. Reject only if out of bounds.",
    "crossRefs": [
      "Module 8",
      "Formula 19",
      "Formula 21"
    ],
    "isHighYield": false
  },
  {
    "id": "f-21",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Applications of Permutations and Combinations",
    "title": "Non-Negative Integer Solutions ($x_i \\ge 0$)",
    "latex": "x_1 + x_2 + \\dots + x_r = n \\implies \\text{Solutions} = \\binom{n + r - 1}{r - 1}",
    "description": "Distributes n identical items to r distinct receivers, where a receiver may receive 0.",
    "variables": [
      {
        "symbol": "\\binom{n+r-1}{r-1}",
        "meaning": "Method to count non-negative or positive integer solutions to $x_1 + x_2 + \\dots + x_r = n$. Distributes $n$ identical objects into $r$ distinct bins.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D = \\frac{n(n-3)}{2}",
        "meaning": "Total straight lines formed by $n$ vertices is $\\binom{n}{2}$; subtracting the $n$ perimeter boundary edges leaves the internal diagonals.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{(m n)!}{(n!)^m m!}",
        "meaning": "Dividing $mn$ distinct objects into $m$ unlabeled groups of equal size $n$. The extra factor $m!$ cancels spurious order of the identical groups.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Derangement Memory Chain: Memorize the first 5 values: $D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$. In 95% of IISER problems, $n \\le 5$.",
    "commonTrap": "Forgetting to divide by $k!$ when dividing objects into $k$ groups of EQUAL size. Correction: Divide by $k!$ for equal unlabeled groups. If groups are labeled (e.g. given to Person A, B, C), multiply back by $k!$.",
    "crossRefs": [
      "Module 9",
      "Formula 20",
      "Formula 22"
    ],
    "isHighYield": true
  },
  {
    "id": "f-22",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Applications of Permutations and Combinations",
    "title": "Positive Integer Solutions ($x_i \\ge 1$)",
    "latex": "x_1 + x_2 + \\dots + x_r = n \\implies \\text{Solutions} = \\binom{n - 1}{r - 1}",
    "description": "Distributing n identical items such that each of the r receivers gets at least 1.",
    "variables": [
      {
        "symbol": "\\binom{n+r-1}{r-1}",
        "meaning": "Method to count non-negative or positive integer solutions to $x_1 + x_2 + \\dots + x_r = n$. Distributes $n$ identical objects into $r$ distinct bins.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D = \\frac{n(n-3)}{2}",
        "meaning": "Total straight lines formed by $n$ vertices is $\\binom{n}{2}$; subtracting the $n$ perimeter boundary edges leaves the internal diagonals.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{(m n)!}{(n!)^m m!}",
        "meaning": "Dividing $mn$ distinct objects into $m$ unlabeled groups of equal size $n$. The extra factor $m!$ cancels spurious order of the identical groups.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Number of Handshakes / Round-Robin Matches: In a group of $n$ people, every pair shakes hands exactly once. The total handshakes is always $\\binom{n}{2} = \\frac{n(n-1)}{2}$.",
    "commonTrap": "Selecting \"at least one woman\" by choosing 1 woman first and then picking remaining committee members freely. Correction: Use Complementary Counting (Total − No Women) OR mutually exclusive cases (1 woman + 2 women + ...).",
    "crossRefs": [
      "Module 9",
      "Formula 21",
      "Formula 23"
    ],
    "isHighYield": false
  },
  {
    "id": "f-23",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Applications of Permutations and Combinations",
    "title": "Geometric Elements from Points",
    "latex": "\\text{Straight Lines} = \\binom{n}{2} - \\binom{m}{2} + 1, \\quad \\text{Triangles} = \\binom{n}{3} - \\binom{m}{3}",
    "description": "When m out of n points are strictly collinear.",
    "variables": [
      {
        "symbol": "\\binom{n+r-1}{r-1}",
        "meaning": "Method to count non-negative or positive integer solutions to $x_1 + x_2 + \\dots + x_r = n$. Distributes $n$ identical objects into $r$ distinct bins.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D = \\frac{n(n-3)}{2}",
        "meaning": "Total straight lines formed by $n$ vertices is $\\binom{n}{2}$; subtracting the $n$ perimeter boundary edges leaves the internal diagonals.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{(m n)!}{(n!)^m m!}",
        "meaning": "Dividing $mn$ distinct objects into $m$ unlabeled groups of equal size $n$. The extra factor $m!$ cancels spurious order of the identical groups.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Derangement Memory Chain: Memorize the first 5 values: $D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$. In 95% of IISER problems, $n \\le 5$.",
    "commonTrap": "Forgetting to divide by $k!$ when dividing objects into $k$ groups of EQUAL size. Correction: Divide by $k!$ for equal unlabeled groups. If groups are labeled (e.g. given to Person A, B, C), multiply back by $k!$.",
    "crossRefs": [
      "Module 9",
      "Formula 22",
      "Formula 24"
    ],
    "isHighYield": true
  },
  {
    "id": "f-24",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Applications of Permutations and Combinations",
    "title": "Division into Unequal Groups",
    "latex": "\\text{Dividing } (a+b+c) \\text{ items into sizes } a, b, c = \\frac{(a+b+c)!}{a! b! c!}",
    "description": "When group sizes a, b, c are mutually distinct.",
    "variables": [
      {
        "symbol": "\\binom{n+r-1}{r-1}",
        "meaning": "Method to count non-negative or positive integer solutions to $x_1 + x_2 + \\dots + x_r = n$. Distributes $n$ identical objects into $r$ distinct bins.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D = \\frac{n(n-3)}{2}",
        "meaning": "Total straight lines formed by $n$ vertices is $\\binom{n}{2}$; subtracting the $n$ perimeter boundary edges leaves the internal diagonals.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{(m n)!}{(n!)^m m!}",
        "meaning": "Dividing $mn$ distinct objects into $m$ unlabeled groups of equal size $n$. The extra factor $m!$ cancels spurious order of the identical groups.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Number of Handshakes / Round-Robin Matches: In a group of $n$ people, every pair shakes hands exactly once. The total handshakes is always $\\binom{n}{2} = \\frac{n(n-1)}{2}$.",
    "commonTrap": "Selecting \"at least one woman\" by choosing 1 woman first and then picking remaining committee members freely. Correction: Use Complementary Counting (Total − No Women) OR mutually exclusive cases (1 woman + 2 women + ...).",
    "crossRefs": [
      "Module 9",
      "Formula 23",
      "Formula 25"
    ],
    "isHighYield": false
  },
  {
    "id": "f-25",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Applications of Permutations and Combinations",
    "title": "Derangement Recurrence & Values",
    "latex": "D_n = (n - 1)(D_{n-1} + D_{n-2}) \\implies D_1 = 0, D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44",
    "description": "Counts letters placed in completely wrong envelopes.",
    "variables": [
      {
        "symbol": "\\binom{n+r-1}{r-1}",
        "meaning": "Method to count non-negative or positive integer solutions to $x_1 + x_2 + \\dots + x_r = n$. Distributes $n$ identical objects into $r$ distinct bins.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D = \\frac{n(n-3)}{2}",
        "meaning": "Total straight lines formed by $n$ vertices is $\\binom{n}{2}$; subtracting the $n$ perimeter boundary edges leaves the internal diagonals.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{(m n)!}{(n!)^m m!}",
        "meaning": "Dividing $mn$ distinct objects into $m$ unlabeled groups of equal size $n$. The extra factor $m!$ cancels spurious order of the identical groups.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Derangement Memory Chain: Memorize the first 5 values: $D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$. In 95% of IISER problems, $n \\le 5$.",
    "commonTrap": "Forgetting to divide by $k!$ when dividing objects into $k$ groups of EQUAL size. Correction: Divide by $k!$ for equal unlabeled groups. If groups are labeled (e.g. given to Person A, B, C), multiply back by $k!$.",
    "crossRefs": [
      "Module 9",
      "Formula 24",
      "Formula 26"
    ],
    "isHighYield": true
  },
  {
    "id": "f-26",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Binomial Theorem and Its Derivation",
    "title": "Full Expanded Form of $(a + b)^n$",
    "latex": "(a + b)^n = \\binom{n}{0}a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\dots + \\binom{n}{n}b^n",
    "description": "First term has maximum power of a; power of a decreases by 1 while b increases by 1.",
    "variables": [
      {
        "symbol": "(a + b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r",
        "meaning": "For any positive integer $n$ and any real or complex numbers $a, b$, the expansion consists of $n+1$ terms where the sum of exponents of $a$ and $b$ in every term is identically $n$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a+b)(a+b)\\dots(a+b)",
        "meaning": "When multiplying $n$ brackets, each term is formed by choosing either $a$ or $b$ from each bracket. The term $a^{n-r}b^r$ is formed whenever we choose $b$ from exactly $r$ brackets and $a$ from the remaining $n-r$ brackets. There are $\\binom{n}{r}$ ways to make this choice.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\deg(a^{n-r}b^r) = (n-r) + r = n",
        "meaning": "Every term in the expansion of $(a+b)^n$ has total degree exactly $n$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sum of All Coefficients Shortcut: To find the sum of all coefficients in any polynomial or binomial $(c_1 x + c_2 y + \\dots)^n$, substitute $x = y = 1$.",
    "commonTrap": "Saying $(a+b)^n$ has $n$ terms. Correction: Always remember that power $n$ yields $n+1$ terms.",
    "crossRefs": [
      "Module 10",
      "Formula 25",
      "Formula 27"
    ],
    "isHighYield": false
  },
  {
    "id": "f-27",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Binomial Theorem and Its Derivation",
    "title": "Alternating Binomial Expansion $(a - b)^n$",
    "latex": "(a - b)^n = \\sum_{r=0}^n (-1)^r \\binom{n}{r} a^{n-r} b^r = \\binom{n}{0}a^n - \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 - \\dots",
    "description": "Even powers of b have positive sign; odd powers of b have negative sign.",
    "variables": [
      {
        "symbol": "(a + b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r",
        "meaning": "For any positive integer $n$ and any real or complex numbers $a, b$, the expansion consists of $n+1$ terms where the sum of exponents of $a$ and $b$ in every term is identically $n$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a+b)(a+b)\\dots(a+b)",
        "meaning": "When multiplying $n$ brackets, each term is formed by choosing either $a$ or $b$ from each bracket. The term $a^{n-r}b^r$ is formed whenever we choose $b$ from exactly $r$ brackets and $a$ from the remaining $n-r$ brackets. There are $\\binom{n}{r}$ ways to make this choice.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\deg(a^{n-r}b^r) = (n-r) + r = n",
        "meaning": "Every term in the expansion of $(a+b)^n$ has total degree exactly $n$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Fast Term Count for Coupled Powers: For $(x + a)^n + (x - a)^n$, the number of surviving terms after cancellation is $\\lfloor n/2 \\rfloor + 1$.",
    "commonTrap": "Applying $\\binom{n+k-1}{k-1}$ to $(1 + x + x^2)^n$ to count terms. Correction: Expand $(1 + x + x^2)^n = c_0 + c_1 x + \\dots + c_{2n} x^{2n}$. The powers of $x$ range continuously from $0$ to $2n$, giving $2n + 1$ terms.",
    "crossRefs": [
      "Module 10",
      "Formula 26",
      "Formula 28"
    ],
    "isHighYield": true
  },
  {
    "id": "f-28",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Binomial Theorem and Its Derivation",
    "title": "Standard $(1 + x)^n$ Unit Form",
    "latex": "(1 + x)^n = \\sum_{r=0}^n \\binom{n}{r} x^r = \\binom{n}{0} + \\binom{n}{1}x + \\binom{n}{2}x^2 + \\dots + \\binom{n}{n}x^n",
    "description": "Most useful formulation for calculus operations (differentiation and integration).",
    "variables": [
      {
        "symbol": "(a + b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r",
        "meaning": "For any positive integer $n$ and any real or complex numbers $a, b$, the expansion consists of $n+1$ terms where the sum of exponents of $a$ and $b$ in every term is identically $n$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a+b)(a+b)\\dots(a+b)",
        "meaning": "When multiplying $n$ brackets, each term is formed by choosing either $a$ or $b$ from each bracket. The term $a^{n-r}b^r$ is formed whenever we choose $b$ from exactly $r$ brackets and $a$ from the remaining $n-r$ brackets. There are $\\binom{n}{r}$ ways to make this choice.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\deg(a^{n-r}b^r) = (n-r) + r = n",
        "meaning": "Every term in the expansion of $(a+b)^n$ has total degree exactly $n$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sum of All Coefficients Shortcut: To find the sum of all coefficients in any polynomial or binomial $(c_1 x + c_2 y + \\dots)^n$, substitute $x = y = 1$.",
    "commonTrap": "Saying $(a+b)^n$ has $n$ terms. Correction: Always remember that power $n$ yields $n+1$ terms.",
    "crossRefs": [
      "Module 10",
      "Formula 27",
      "Formula 29"
    ],
    "isHighYield": false
  },
  {
    "id": "f-29",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Binomial Theorem and Its Derivation",
    "title": "Sum & Difference Pair Identities",
    "latex": "(a+b)^n + (a-b)^n = 2 [\\binom{n}{0}a^n + \\binom{n}{2}a^{n-2}b^2 + \\dots], \\quad (a+b)^n - (a-b)^n = 2 [\\binom{n}{1}a^{n-1}b + \\dots]",
    "description": "Sum retains even powers of b; difference retains odd powers of b.",
    "variables": [
      {
        "symbol": "(a + b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r",
        "meaning": "For any positive integer $n$ and any real or complex numbers $a, b$, the expansion consists of $n+1$ terms where the sum of exponents of $a$ and $b$ in every term is identically $n$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a+b)(a+b)\\dots(a+b)",
        "meaning": "When multiplying $n$ brackets, each term is formed by choosing either $a$ or $b$ from each bracket. The term $a^{n-r}b^r$ is formed whenever we choose $b$ from exactly $r$ brackets and $a$ from the remaining $n-r$ brackets. There are $\\binom{n}{r}$ ways to make this choice.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\deg(a^{n-r}b^r) = (n-r) + r = n",
        "meaning": "Every term in the expansion of $(a+b)^n$ has total degree exactly $n$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Fast Term Count for Coupled Powers: For $(x + a)^n + (x - a)^n$, the number of surviving terms after cancellation is $\\lfloor n/2 \\rfloor + 1$.",
    "commonTrap": "Applying $\\binom{n+k-1}{k-1}$ to $(1 + x + x^2)^n$ to count terms. Correction: Expand $(1 + x + x^2)^n = c_0 + c_1 x + \\dots + c_{2n} x^{2n}$. The powers of $x$ range continuously from $0$ to $2n$, giving $2n + 1$ terms.",
    "crossRefs": [
      "Module 10",
      "Formula 28",
      "Formula 30"
    ],
    "isHighYield": true
  },
  {
    "id": "f-30",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Pascal's Triangle and Binomial Coefficients",
    "title": "Row Sum Identity",
    "latex": "\\sum_{r=0}^n \\binom{n}{r} = 2^n",
    "description": "Row n sums to exactly 2^n; row 0 sums to 1, row 1 to 2, row 2 to 4, row 3 to 8, etc.",
    "variables": [
      {
        "symbol": "\\binom{n}{r} = \\binom{n-1}{r-1} + \\binom{n-1}{r}",
        "meaning": "Row $n$ has $n+1$ entries with outer boundaries equal to 1 ($\\binom{n}{0} = \\binom{n}{n} = 1$). Each inner element is the direct sum of the two numbers in row $n-1$ situated immediately above-left and above-right.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{\\lfloor n/2 \\rfloor}",
        "meaning": "Because coefficients increase strictly up to the center and then mirror symmetrically, the central coefficient(s) are strictly the largest in any row.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "F_{n+1} = \\sum_{k=0}^{\\lfloor n/2 \\rfloor} \\binom{n-k}{k}",
        "meaning": "Summing the numbers along the shallow rising diagonals of Pascal’s triangle generates the Fibonacci numbers $1, 1, 2, 3, 5, 8, 13, \\dots$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Central Coefficient Identification: For $(1+x)^{2n}$, the maximum binomial coefficient is always $\\binom{2n}{n}$. For $(1+x)^{2n+1}$, the two equal maxima are $\\binom{2n+1}{n}$ and $\\binom{2n+1}{n+1}$.",
    "commonTrap": "Confusing \"greatest binomial coefficient\" with \"numerically greatest term\". Correction: Binomial coefficient is independent of the numerical values of the variables; term value depends on them.",
    "crossRefs": [
      "Module 11",
      "Formula 29",
      "Formula 31"
    ],
    "isHighYield": false
  },
  {
    "id": "f-31",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Pascal's Triangle and Binomial Coefficients",
    "title": "Maximum Binomial Coefficient Rule",
    "latex": "\\max_{0 \\le r \\le n} \\binom{n}{r} = \\begin{cases} \\binom{n}{n/2} & \\text{if } n \\text{ is even (unique)} \\\\[6pt] \\binom{n}{\\frac{n-1}{2}} = \\binom{n}{\\frac{n+1}{2}} & \\text{if } n \\text{ is odd (two equal maxima)} \\end{cases}",
    "description": "Crucial for determining the greatest binomial coefficient in expansions.",
    "variables": [
      {
        "symbol": "\\binom{n}{r} = \\binom{n-1}{r-1} + \\binom{n-1}{r}",
        "meaning": "Row $n$ has $n+1$ entries with outer boundaries equal to 1 ($\\binom{n}{0} = \\binom{n}{n} = 1$). Each inner element is the direct sum of the two numbers in row $n-1$ situated immediately above-left and above-right.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{\\lfloor n/2 \\rfloor}",
        "meaning": "Because coefficients increase strictly up to the center and then mirror symmetrically, the central coefficient(s) are strictly the largest in any row.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "F_{n+1} = \\sum_{k=0}^{\\lfloor n/2 \\rfloor} \\binom{n-k}{k}",
        "meaning": "Summing the numbers along the shallow rising diagonals of Pascal’s triangle generates the Fibonacci numbers $1, 1, 2, 3, 5, 8, 13, \\dots$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Consecutive Coefficient Ratio Check: To test where coefficients stop growing, solve $\\frac{T_{r+1}}{T_r} \\ge 1 \\iff \\frac{n-r+1}{r} \\ge 1 \\iff r \\le \\frac{n+1}{2}$.",
    "commonTrap": "Confusing \"greatest binomial coefficient\" with \"numerically greatest term\". Correction: Binomial coefficient is independent of the numerical values of the variables; term value depends on them.",
    "crossRefs": [
      "Module 11",
      "Formula 30",
      "Formula 32"
    ],
    "isHighYield": true
  },
  {
    "id": "f-32",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Pascal's Triangle and Binomial Coefficients",
    "title": "Sierpinski Fractal Parity Pattern",
    "latex": "\\binom{n}{r} \\equiv 1 \\pmod 2 \\iff (r \\text{ AND } n) = r \\; \\text{(bitwise)}",
    "description": "Lucas Theorem consequence: an odd coefficient occurs when the binary representation of r is a subset of n.",
    "variables": [
      {
        "symbol": "\\binom{n}{r} = \\binom{n-1}{r-1} + \\binom{n-1}{r}",
        "meaning": "Row $n$ has $n+1$ entries with outer boundaries equal to 1 ($\\binom{n}{0} = \\binom{n}{n} = 1$). Each inner element is the direct sum of the two numbers in row $n-1$ situated immediately above-left and above-right.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\binom{n}{\\lfloor n/2 \\rfloor}",
        "meaning": "Because coefficients increase strictly up to the center and then mirror symmetrically, the central coefficient(s) are strictly the largest in any row.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "F_{n+1} = \\sum_{k=0}^{\\lfloor n/2 \\rfloor} \\binom{n-k}{k}",
        "meaning": "Summing the numbers along the shallow rising diagonals of Pascal’s triangle generates the Fibonacci numbers $1, 1, 2, 3, 5, 8, 13, \\dots$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Central Coefficient Identification: For $(1+x)^{2n}$, the maximum binomial coefficient is always $\\binom{2n}{n}$. For $(1+x)^{2n+1}$, the two equal maxima are $\\binom{2n+1}{n}$ and $\\binom{2n+1}{n+1}$.",
    "commonTrap": "Confusing \"greatest binomial coefficient\" with \"numerically greatest term\". Correction: Binomial coefficient is independent of the numerical values of the variables; term value depends on them.",
    "crossRefs": [
      "Module 11",
      "Formula 31",
      "Formula 33"
    ],
    "isHighYield": false
  },
  {
    "id": "f-33",
    "chapterId": 100,
    "moduleId": 12,
    "category": "General Term and Coefficient Extraction",
    "title": "Master Algebraic Power Formula for $(a x^p + b x^{-q})^n$",
    "latex": "T_{r+1} = \\binom{n}{r} a^{n-r} b^r x^{p(n-r) - q r} = \\binom{n}{r} a^{n-r} b^r x^{n p - r(p + q)}",
    "description": "Exponent of x is E(r) = np - r(p+q). Set E(r) = target power to solve for r instantly.",
    "variables": [
      {
        "symbol": "T_{r+1} = \\binom{n}{r} a^{n-r} b^r",
        "meaning": "Represents the $(r+1)$-th term in the binomial expansion of $(a+b)^n$, running from $r = 0$ (1st term) to $r = n$ ($(n+1)$-th term).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x^0",
        "meaning": "The specific term in an expansion containing powers of $x$ and $1/x$ where the net exponent of $x$ equals exactly zero.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T_{n - k + 2}",
        "meaning": "In an expansion of $n+1$ total terms, counting $k$ terms backward from the end is mathematically identical to the $(n - k + 2)$-th term from the beginning.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Constant Term Divisibility Rule: In $(x + 1/x)^n$, a term independent of $x$ exists IF AND ONLY IF $n$ is EVEN. If $n$ is odd, the constant term is strictly 0.",
    "commonTrap": "Ignoring the negative sign inside $b$ (e.g. taking $b = 1/x$ instead of $-1/x$). Correction: Write $(a - b)^n$ as $(a + (-b))^n$ and retain $(-1)^r$ in every calculation.",
    "crossRefs": [
      "Module 12",
      "Formula 32",
      "Formula 34"
    ],
    "isHighYield": true
  },
  {
    "id": "f-34",
    "chapterId": 100,
    "moduleId": 12,
    "category": "General Term and Coefficient Extraction",
    "title": "Instant $r$-Formula for Term Independent of $x$",
    "latex": "n p - r(p + q) = 0 \\implies r = \\frac{n p}{p + q}",
    "description": "Constant term exists if and only if np is divisible by (p+q).",
    "variables": [
      {
        "symbol": "T_{r+1} = \\binom{n}{r} a^{n-r} b^r",
        "meaning": "Represents the $(r+1)$-th term in the binomial expansion of $(a+b)^n$, running from $r = 0$ (1st term) to $r = n$ ($(n+1)$-th term).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x^0",
        "meaning": "The specific term in an expansion containing powers of $x$ and $1/x$ where the net exponent of $x$ equals exactly zero.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T_{n - k + 2}",
        "meaning": "In an expansion of $n+1$ total terms, counting $k$ terms backward from the end is mathematically identical to the $(n - k + 2)$-th term from the beginning.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Direct $r$ Extraction for $(a x^p + b / x^q)^n$: To find the coefficient of $x^k$, skip writing full expansion: calculate $r = \\frac{n p - k}{p + q}$. If $r$ is an integer in $[0, n]$, evaluate $T_{r+1}$; otherwise answer is 0.",
    "commonTrap": "Using $r = k$ when asked for the $k$-th term (e.g., using $r = 5$ for the 5th term). Correction: Always set $r = k - 1$ for the $k$-th term.",
    "crossRefs": [
      "Module 12",
      "Formula 33",
      "Formula 35"
    ],
    "isHighYield": false
  },
  {
    "id": "f-35",
    "chapterId": 100,
    "moduleId": 12,
    "category": "General Term and Coefficient Extraction",
    "title": "Term from End Conversion",
    "latex": "k\\text{-th term from end in } (a+b)^n = k\\text{-th term from beginning in } (b+a)^n = T_{n - k + 2}",
    "description": "Simply swap the positions of a and b to convert end queries into standard front queries.",
    "variables": [
      {
        "symbol": "T_{r+1} = \\binom{n}{r} a^{n-r} b^r",
        "meaning": "Represents the $(r+1)$-th term in the binomial expansion of $(a+b)^n$, running from $r = 0$ (1st term) to $r = n$ ($(n+1)$-th term).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x^0",
        "meaning": "The specific term in an expansion containing powers of $x$ and $1/x$ where the net exponent of $x$ equals exactly zero.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T_{n - k + 2}",
        "meaning": "In an expansion of $n+1$ total terms, counting $k$ terms backward from the end is mathematically identical to the $(n - k + 2)$-th term from the beginning.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Constant Term Divisibility Rule: In $(x + 1/x)^n$, a term independent of $x$ exists IF AND ONLY IF $n$ is EVEN. If $n$ is odd, the constant term is strictly 0.",
    "commonTrap": "Ignoring the negative sign inside $b$ (e.g. taking $b = 1/x$ instead of $-1/x$). Correction: Write $(a - b)^n$ as $(a + (-b))^n$ and retain $(-1)^r$ in every calculation.",
    "crossRefs": [
      "Module 12",
      "Formula 34",
      "Formula 36"
    ],
    "isHighYield": true
  },
  {
    "id": "f-36",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Middle Terms in Binomial Expansion",
    "title": "Single Middle Term Formula ($n$ even)",
    "latex": "T_{\\text{mid}} = T_{\\frac{n}{2} + 1} = \\binom{n}{n/2} a^{n/2} b^{n/2}",
    "description": "Binomial coefficient is the unique maximum of row n.",
    "variables": [
      {
        "symbol": "T_{\\frac{n}{2} + 1}",
        "meaning": "When $n$ is even, there are $n+1$ (odd) total terms. There is exactly 1 central term: the $(\\frac{n}{2} + 1)$-th term ($r = n/2$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T_{\\frac{n+1}{2}} \\quad \\text{and} \\quad T_{\\frac{n+3}{2}}",
        "meaning": "When $n$ is odd, there are $n+1$ (even) total terms. There are exactly 2 middle terms: the $\\frac{n+1}{2}$-th and $\\frac{n+3}{2}$-th terms ($r = \\frac{n-1}{2}$ and $r = \\frac{n+1}{2}$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|T_{r+1}| \\ge |T_r| \\quad \\text{and} \\quad |T_{r+1}| \\ge |T_{r+2}|",
        "meaning": "The term whose absolute value is largest when specific numerical values are assigned to $a$ and $b$ in $(a+b)^n$. Distinct from the middle term!",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Middle Index for Any Power: Add 1 to $n$: if $n+1$ is odd, divide by 2 and add 1/2 (giving the integer $\\frac{n}{2}+1$). If $n+1$ is even, the two middle terms are simply $\\frac{n+1}{2}$ and $\\frac{n+1}{2} + 1$.",
    "commonTrap": "Assuming that odd $n$ has 1 middle term because $n$ is \"odd\". Correction: Check the parity of $n+1$ (the total terms), not just $n$.",
    "crossRefs": [
      "Module 13",
      "Formula 35",
      "Formula 37"
    ],
    "isHighYield": false
  },
  {
    "id": "f-37",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Middle Terms in Binomial Expansion",
    "title": "Twin Middle Terms Formula ($n$ odd)",
    "latex": "T_{\\text{mid}, 1} = T_{\\frac{n+1}{2}} = \\binom{n}{\\frac{n-1}{2}} a^{\\frac{n+1}{2}} b^{\\frac{n-1}{2}}, \\quad T_{\\text{mid}, 2} = T_{\\frac{n+3}{2}} = \\binom{n}{\\frac{n+1}{2}} a^{\\frac{n-1}{2}} b^{\\frac{n+1}{2}}",
    "description": "Both terms have identical binomial coefficients since C(n, (n-1)/2) = C(n, (n+1)/2).",
    "variables": [
      {
        "symbol": "T_{\\frac{n}{2} + 1}",
        "meaning": "When $n$ is even, there are $n+1$ (odd) total terms. There is exactly 1 central term: the $(\\frac{n}{2} + 1)$-th term ($r = n/2$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T_{\\frac{n+1}{2}} \\quad \\text{and} \\quad T_{\\frac{n+3}{2}}",
        "meaning": "When $n$ is odd, there are $n+1$ (even) total terms. There are exactly 2 middle terms: the $\\frac{n+1}{2}$-th and $\\frac{n+3}{2}$-th terms ($r = \\frac{n-1}{2}$ and $r = \\frac{n+1}{2}$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|T_{r+1}| \\ge |T_r| \\quad \\text{and} \\quad |T_{r+1}| \\ge |T_{r+2}|",
        "meaning": "The term whose absolute value is largest when specific numerical values are assigned to $a$ and $b$ in $(a+b)^n$. Distinct from the middle term!",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Constant Middle Term in Inverted Variables: For $\\left(x + \\frac{a}{x}\\right)^{2n}$, the middle term is ALWAYS constant and equals $\\binom{2n}{n} a^n$.",
    "commonTrap": "Assuming that odd $n$ has 1 middle term because $n$ is \"odd\". Correction: Check the parity of $n+1$ (the total terms), not just $n$.",
    "crossRefs": [
      "Module 13",
      "Formula 36",
      "Formula 38"
    ],
    "isHighYield": true
  },
  {
    "id": "f-38",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Middle Terms in Binomial Expansion",
    "title": "Numerically Greatest Term Solver for $(1 + x)^n$",
    "latex": "r = \\left\\lfloor \\frac{(n + 1)|x|}{|x| + 1} \\right\\rfloor",
    "description": "If expression is an integer m, both Tm and Tm+1 are equal and greatest. If fractional, unique greatest is T_floor+1.",
    "variables": [
      {
        "symbol": "T_{\\frac{n}{2} + 1}",
        "meaning": "When $n$ is even, there are $n+1$ (odd) total terms. There is exactly 1 central term: the $(\\frac{n}{2} + 1)$-th term ($r = n/2$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "T_{\\frac{n+1}{2}} \\quad \\text{and} \\quad T_{\\frac{n+3}{2}}",
        "meaning": "When $n$ is odd, there are $n+1$ (even) total terms. There are exactly 2 middle terms: the $\\frac{n+1}{2}$-th and $\\frac{n+3}{2}$-th terms ($r = \\frac{n-1}{2}$ and $r = \\frac{n+1}{2}$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|T_{r+1}| \\ge |T_r| \\quad \\text{and} \\quad |T_{r+1}| \\ge |T_{r+2}|",
        "meaning": "The term whose absolute value is largest when specific numerical values are assigned to $a$ and $b$ in $(a+b)^n$. Distinct from the middle term!",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Middle Index for Any Power: Add 1 to $n$: if $n+1$ is odd, divide by 2 and add 1/2 (giving the integer $\\frac{n}{2}+1$). If $n+1$ is even, the two middle terms are simply $\\frac{n+1}{2}$ and $\\frac{n+1}{2} + 1$.",
    "commonTrap": "Assuming that odd $n$ has 1 middle term because $n$ is \"odd\". Correction: Check the parity of $n+1$ (the total terms), not just $n$.",
    "crossRefs": [
      "Module 13",
      "Formula 37",
      "Formula 39"
    ],
    "isHighYield": false
  },
  {
    "id": "f-39",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Applications and Binomial Identities",
    "title": "Remainder Formula via Binomial Modulus",
    "latex": "(1 + k)^n = 1 + \\binom{n}{1}k + \\binom{n}{2}k^2 + \\dots \\equiv 1 + n k \\pmod{k^2}",
    "description": "All terms from k^2 onwards vanish under modulo k^2.",
    "variables": [
      {
        "symbol": "a^n = (1 + k)^n \\equiv 1 + n k \\pmod{k^2}",
        "meaning": "Expressing the base in terms of the divisor (e.g., $7^{100} = (8 - 1)^{100}$ or $(1 + 48)^{50}$) and expanding binomially to discard all terms containing high powers of the modulus.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a + \\sqrt{b})^n + (a - \\sqrt{b})^n = \\text{Even Integer}",
        "meaning": "Used to prove divisibility or find $\\lfloor (a+\\sqrt{b})^n \\rfloor$. Since $0 < a - \\sqrt{b} < 1$, its power $f' = (a - \\sqrt{b})^n \\in (0, 1)$, establishing $f + f' = 1$ and $I = \\text{Even Integer} - 1$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(1 + x)^n \\approx 1 + n x + \\frac{n(n-1)}{2} x^2",
        "meaning": "When $|x| \\ll 1$, higher powers $x^3, x^4, \\dots$ become negligibly small, providing rapid decimal approximations for roots without calculators.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Fast Decimal Rooting Shortcut: To calculate $\\sqrt[k]{A}$, factor out the nearest exact $k$-th power $M^k$: $A = M^k(1 + x)$. Then apply $\\sqrt[k]{A} \\approx M\\left(1 + \\frac{x}{k}\\right)$.",
    "commonTrap": "Using $(1+x)^n \\approx 1 + nx$ when $|x| \\ge 1$. Correction: Ensure $|x| < 1$ by factoring out the largest power of the base first.",
    "crossRefs": [
      "Module 14",
      "Formula 38",
      "Formula 40"
    ],
    "isHighYield": true
  },
  {
    "id": "f-40",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Applications and Binomial Identities",
    "title": "Calculus Identity: Differentiation Method",
    "latex": "\\sum_{r=1}^n r \\binom{n}{r} x^{r-1} = n(1 + x)^{n-1} \\implies \\sum_{r=1}^n r \\binom{n}{r} = n 2^{n-1}",
    "description": "Differentiating (1+x)^n converts the power r into a linear coefficient.",
    "variables": [
      {
        "symbol": "a^n = (1 + k)^n \\equiv 1 + n k \\pmod{k^2}",
        "meaning": "Expressing the base in terms of the divisor (e.g., $7^{100} = (8 - 1)^{100}$ or $(1 + 48)^{50}$) and expanding binomially to discard all terms containing high powers of the modulus.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a + \\sqrt{b})^n + (a - \\sqrt{b})^n = \\text{Even Integer}",
        "meaning": "Used to prove divisibility or find $\\lfloor (a+\\sqrt{b})^n \\rfloor$. Since $0 < a - \\sqrt{b} < 1$, its power $f' = (a - \\sqrt{b})^n \\in (0, 1)$, establishing $f + f' = 1$ and $I = \\text{Even Integer} - 1$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(1 + x)^n \\approx 1 + n x + \\frac{n(n-1)}{2} x^2",
        "meaning": "When $|x| \\ll 1$, higher powers $x^3, x^4, \\dots$ become negligibly small, providing rapid decimal approximations for roots without calculators.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Remainder When $a^n$ is Divided by $a - 1$ or $a + 1$: Always re-express the base as $( (a-1) + 1 )^n$. Under modulo $a-1$, every term containing $(a-1)$ vanishes, leaving remainder $1^n = 1$.",
    "commonTrap": "Handling negative remainders incorrectly (e.g. $(-1)^{505} = -1$ modulo 17 reported as remainder $-1$). Correction: Add the divisor to negative remainders: $-1 \\pmod{17} \\equiv 17 - 1 = 16$.",
    "crossRefs": [
      "Module 14",
      "Formula 39",
      "Formula 41"
    ],
    "isHighYield": false
  },
  {
    "id": "f-41",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Applications and Binomial Identities",
    "title": "Calculus Identity: Integration Method",
    "latex": "\\int_0^1 (1 + x)^n dx = \\left[ \\frac{(1+x)^{n+1}}{n+1} \\right]_0^1 \\implies \\sum_{r=0}^n \\frac{\\binom{n}{r}}{r+1} = \\frac{2^{n+1}-1}{n+1}",
    "description": "Integrating (1+x)^n produces harmonic denominators r+1.",
    "variables": [
      {
        "symbol": "a^n = (1 + k)^n \\equiv 1 + n k \\pmod{k^2}",
        "meaning": "Expressing the base in terms of the divisor (e.g., $7^{100} = (8 - 1)^{100}$ or $(1 + 48)^{50}$) and expanding binomially to discard all terms containing high powers of the modulus.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a + \\sqrt{b})^n + (a - \\sqrt{b})^n = \\text{Even Integer}",
        "meaning": "Used to prove divisibility or find $\\lfloor (a+\\sqrt{b})^n \\rfloor$. Since $0 < a - \\sqrt{b} < 1$, its power $f' = (a - \\sqrt{b})^n \\in (0, 1)$, establishing $f + f' = 1$ and $I = \\text{Even Integer} - 1$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(1 + x)^n \\approx 1 + n x + \\frac{n(n-1)}{2} x^2",
        "meaning": "When $|x| \\ll 1$, higher powers $x^3, x^4, \\dots$ become negligibly small, providing rapid decimal approximations for roots without calculators.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Fast Decimal Rooting Shortcut: To calculate $\\sqrt[k]{A}$, factor out the nearest exact $k$-th power $M^k$: $A = M^k(1 + x)$. Then apply $\\sqrt[k]{A} \\approx M\\left(1 + \\frac{x}{k}\\right)$.",
    "commonTrap": "Using $(1+x)^n \\approx 1 + nx$ when $|x| \\ge 1$. Correction: Ensure $|x| < 1$ by factoring out the largest power of the base first.",
    "crossRefs": [
      "Module 14",
      "Formula 40",
      "Formula 42"
    ],
    "isHighYield": true
  },
  {
    "id": "f-42",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Applications and Binomial Identities",
    "title": "Integer Part Conjugate Equation",
    "latex": "R = (\\sqrt{A} + B)^n = I + f \\implies I = (\\sqrt{A} + B)^n + (\\sqrt{A} - B)^n - 1 \\quad (\\text{when } \\sqrt{A}-B \\in (0,1))",
    "description": "Calculates the greatest integer of high irrational powers instantly.",
    "variables": [
      {
        "symbol": "a^n = (1 + k)^n \\equiv 1 + n k \\pmod{k^2}",
        "meaning": "Expressing the base in terms of the divisor (e.g., $7^{100} = (8 - 1)^{100}$ or $(1 + 48)^{50}$) and expanding binomially to discard all terms containing high powers of the modulus.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(a + \\sqrt{b})^n + (a - \\sqrt{b})^n = \\text{Even Integer}",
        "meaning": "Used to prove divisibility or find $\\lfloor (a+\\sqrt{b})^n \\rfloor$. Since $0 < a - \\sqrt{b} < 1$, its power $f' = (a - \\sqrt{b})^n \\in (0, 1)$, establishing $f + f' = 1$ and $I = \\text{Even Integer} - 1$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(1 + x)^n \\approx 1 + n x + \\frac{n(n-1)}{2} x^2",
        "meaning": "When $|x| \\ll 1$, higher powers $x^3, x^4, \\dots$ become negligibly small, providing rapid decimal approximations for roots without calculators.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Remainder When $a^n$ is Divided by $a - 1$ or $a + 1$: Always re-express the base as $( (a-1) + 1 )^n$. Under modulo $a-1$, every term containing $(a-1)$ vanishes, leaving remainder $1^n = 1$.",
    "commonTrap": "Handling negative remainders incorrectly (e.g. $(-1)^{505} = -1$ modulo 17 reported as remainder $-1$). Correction: Add the divisor to negative remainders: $-1 \\pmod{17} \\equiv 17 - 1 = 16$.",
    "crossRefs": [
      "Module 14",
      "Formula 41",
      "Formula 43"
    ],
    "isHighYield": false
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Basic Counting Techniques",
    "severity": "critical",
    "title": "Assuming 0! = 0",
    "description": "Assuming 0! = 0.",
    "wrongAssumption": "Assuming 0! = 0.",
    "correctRule": "By empty product convention and recurrence n! = n(n-1)!, 0! = 1 strictly.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming 0! = 0.."
  },
  {
    "id": "trap-02",
    "category": "Basic Counting Techniques",
    "severity": "high",
    "title": "Allowing 0 as the leading digit of an n-digit number",
    "description": "Allowing 0 as the leading digit of an n-digit number.",
    "wrongAssumption": "Allowing 0 as the leading digit of an n-digit number.",
    "correctRule": "Leading digit must be from {1..9} (9 choices), while remaining digits have 10 choices.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Allowing 0 as the leading digit of an n-digit number.."
  },
  {
    "id": "trap-03",
    "category": "Basic Counting Techniques",
    "severity": "medium",
    "title": "Confusing \"At Least One\" with \"Exactly One\"",
    "description": "Confusing \"At Least One\" with \"Exactly One\".",
    "wrongAssumption": "Confusing \"At Least One\" with \"Exactly One\".",
    "correctRule": "\"At least one\" is best computed via Complementary Counting: Total − Zero.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Confusing \"At Least One\" with \"Exactly One\".."
  },
  {
    "id": "trap-04",
    "category": "Basic Counting Techniques",
    "severity": "critical",
    "title": "Using Permutations when the order of elements has no meaning",
    "description": "Using Permutations when the order of elements has no meaning.",
    "wrongAssumption": "Using Permutations when the order of elements has no meaning.",
    "correctRule": "Committees, hands of cards, and subsets are unordered groups; always use combinations C(n, r).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Using Permutations when the order of elements has no meaning.."
  },
  {
    "id": "trap-05",
    "category": "Basic Counting Techniques",
    "severity": "high",
    "title": "Using Combinations when roles or positions are distinct",
    "description": "Using Combinations when roles or positions are distinct.",
    "wrongAssumption": "Using Combinations when roles or positions are distinct.",
    "correctRule": "President, Secretary, Treasurer are distinct positions; order matters, so use permutations P(n, r).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Using Combinations when roles or positions are distinct.."
  },
  {
    "id": "trap-06",
    "category": "Basic Counting Techniques",
    "severity": "medium",
    "title": "Computing circular permutations on NUMBERED or fixed seats as (n-1)!",
    "description": "Computing circular permutations on NUMBERED or fixed seats as (n-1)!.",
    "wrongAssumption": "Computing circular permutations on NUMBERED or fixed seats as (n-1)!.",
    "correctRule": "If seats are numbered 1..n, the reference point is already fixed, so the count is n!, not (n-1)!.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Computing circular permutations on NUMBERED or fixed seats as (n-1)!.."
  },
  {
    "id": "trap-07",
    "category": "Basic Counting Techniques",
    "severity": "critical",
    "title": "Dividing by 2 for circular tables (as if they were necklaces)",
    "description": "Dividing by 2 for circular tables (as if they were necklaces).",
    "wrongAssumption": "Dividing by 2 for circular tables (as if they were necklaces).",
    "correctRule": "People cannot be flipped over like beads; keep (n-1)! for tables and (n-1)!/2 only for necklaces/keyrings.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Dividing by 2 for circular tables (as if they were necklaces).."
  },
  {
    "id": "trap-08",
    "category": "Basic Counting Techniques",
    "severity": "high",
    "title": "Selecting \"at least 1 woman\" by picking 1 woman first and then freely choosing the rest",
    "description": "Selecting \"at least 1 woman\" by picking 1 woman first and then freely choosing the rest.",
    "wrongAssumption": "Selecting \"at least 1 woman\" by picking 1 woman first and then freely choosing the rest.",
    "correctRule": "This double-counts committees. Use Complementary Counting: Total − All-Men.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Selecting \"at least 1 woman\" by picking 1 woman first and then freely choosing t."
  },
  {
    "id": "trap-09",
    "category": "Basic Counting Techniques",
    "severity": "medium",
    "title": "Forgetting internal permutations in the Block Method",
    "description": "Forgetting internal permutations in the Block Method.",
    "wrongAssumption": "Forgetting internal permutations in the Block Method.",
    "correctRule": "The unified block of k objects can permute internally in k! ways; multiply by k!.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Forgetting internal permutations in the Block Method.."
  },
  {
    "id": "trap-10",
    "category": "Basic Counting Techniques",
    "severity": "critical",
    "title": "Using Complementary Counting for \"No two together\" when there are 3 or more objects",
    "description": "Using Complementary Counting for \"No two together\" when there are 3 or more objects.",
    "wrongAssumption": "Using Complementary Counting for \"No two together\" when there are 3 or more objects.",
    "correctRule": "Total − All Together still includes pairs together! Use the Gap Method for \"no two together\".",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Using Complementary Counting for \"No two together\" when there are 3 or more obje."
  },
  {
    "id": "trap-11",
    "category": "Basic Counting Techniques",
    "severity": "high",
    "title": "Assuming C(n, x) = C(n, y) forces x = y",
    "description": "Assuming C(n, x) = C(n, y) forces x = y.",
    "wrongAssumption": "Assuming C(n, x) = C(n, y) forces x = y.",
    "correctRule": "Due to symmetry C(n, r) = C(n, n-r), x + y = n is the other fundamental solution.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming C(n, x) = C(n, y) forces x = y.."
  },
  {
    "id": "trap-12",
    "category": "Basic Counting Techniques",
    "severity": "medium",
    "title": "Writing Pascal’s recurrence with the wrong bottom index",
    "description": "Writing Pascal’s recurrence with the wrong bottom index.",
    "wrongAssumption": "Writing Pascal’s recurrence with the wrong bottom index.",
    "correctRule": "C(n, r) + C(n, r-1) = C(n+1, r). The bottom index takes the LARGER value (r).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Writing Pascal’s recurrence with the wrong bottom index.."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "How many 3-digit even numbers can be formed using 0, 1, 2, 3, 4, 5 without repetition?",
    "module": "Fundamental Principles of Counting",
    "given": "How many 3-digit even numbers can be formed using {0, 1, 2, 3, 4, 5} without repetition?",
    "formula": "Zero constraints require splitting into cases to protect the leading digit.",
    "calculation": "Split into mutually exclusive cases based on whether units digit is 0 or non-zero. -> Case 1 (units digit = 0): units has 1 choice. Hundreds has 5 choices (1..5), tens has 4 choices $\\implies 5 \\times 4 \\times 1 = 20$. -> Case 2 (units digit = 2 or 4): units has 2 choices. Hundreds cannot be 0 or units digit $\\implies 4$ choices. Tens has 4 choices $\\implies 4 \\times 4 \\times 2 = 32$. -> Sum of mutually exclusive cases $= 20 + 32 = 52$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Zero constraints require splitting into cases to protect the leading digit."
  },
  {
    "id": "test-02",
    "title": "Find the number of trailing zeros in 100!",
    "module": "Factorials and Factorial Simplification",
    "given": "Find the number of trailing zeros in $100!$.",
    "formula": "$100!$ ends in exactly 24 zeros.",
    "calculation": "$\\lfloor 100 / 5 \\rfloor = 20$. -> $\\lfloor 20 / 5 \\rfloor = 4$. -> $\\lfloor 4 / 5 \\rfloor = 0$. Sum $= 20 + 4 = 24$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "$100!$ ends in exactly 24 zeros."
  },
  {
    "id": "test-03",
    "title": "How many 4-letter code words can be formed from the 10 letters A, B, C, D, E, F, G, H, I, J without repetition?",
    "module": "Permutations and Formula Derivation",
    "given": "How many 4-letter code words can be formed from the 10 letters {A, B, C, D, E, F, G, H, I, J} without repetition?",
    "formula": "Code words, passwords, and assigned positions require permutations.",
    "calculation": "Choose and arrange 4 letters from 10 distinct letters. -> ${}^{10}P_4 = 10 \\times 9 \\times 8 \\times 7 = 5040$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Code words, passwords, and assigned positions require permutations."
  },
  {
    "id": "test-04",
    "title": "Find the total number of distinct permutations of the letters in MISSISSIPPI",
    "module": "Permutations with Repetition and Identical Objects",
    "given": "Find the total number of distinct permutations of the letters in MISSISSIPPI.",
    "formula": "Divide $n!$ strictly by the factorial of each letter frequency.",
    "calculation": "Total letters $n = 11$. -> Frequencies: M = 1, I = 4, S = 4, P = 2. Check: $1 + 4 + 4 + 2 = 11$. -> $\\text{Total Ways} = \\frac{11!}{1! \\cdot 4! \\cdot 4! \\cdot 2!} = \\frac{39916800}{1 \\times 24 \\times 24 \\times 2} = 34650$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Divide $n!$ strictly by the factorial of each letter frequency."
  },
  {
    "id": "test-05",
    "title": "In how many ways can 5 boys and 3 girls be seated in a row such that no two girls sit together?",
    "module": "Restricted Arrangements",
    "given": "In how many ways can 5 boys and 3 girls be seated in a row such that no two girls sit together?",
    "formula": "Gap method guarantees separation cleanly without casework.",
    "calculation": "Arrange 5 boys first: $5! = 120$ ways. -> 5 boys create $5 + 1 = 6$ gaps. -> Choose and arrange 3 girls in 6 gaps: ${}^6P_3 = 6 \\times 5 \\times 4 = 120$ ways. -> Total ways $= 120 \\times 120 = 14400$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Gap method guarantees separation cleanly without casework."
  },
  {
    "id": "test-06",
    "title": "In how many ways can 6 people be seated at a round table if 2 particular people must sit together?",
    "module": "Circular Permutations",
    "given": "In how many ways can 6 people be seated at a round table if 2 particular people must sit together?",
    "formula": "Combine the Block Method with circular $(N-1)!$ discounting.",
    "calculation": "Treat the 2 people as 1 block. -> There are now $6 - 2 + 1 = 5$ units to arrange in a circle: $(5 - 1)! = 4! = 24$ ways. -> Multiply by internal arrangements of the 2 people in the block: $2! = 2$. -> Total ways $= 24 \\times 2 = 48$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Combine the Block Method with circular $(N-1)!$ discounting."
  },
  {
    "id": "test-07",
    "title": "A committee of 5 is to be formed from 6 men and 4 women",
    "module": "Combinations and Formula Derivation",
    "given": "A committee of 5 is to be formed from 6 men and 4 women. In how many ways can it be formed if it must contain at least 3 women?",
    "formula": "Combinations govern committee selections with subgroup constraints.",
    "calculation": "Case 1 (3 women, 2 men): ${}^4C_3 \\times {}^6C_2 = 4 \\times 15 = 60$. -> Case 2 (4 women, 1 man): ${}^4C_4 \\times {}^6C_1 = 1 \\times 6 = 6$. -> Sum of mutually exclusive cases $= 60 + 6 = 66$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Combinations govern committee selections with subgroup constraints."
  },
  {
    "id": "test-08",
    "title": "If binom18r = binom18r+2, find the value of r and hence evaluate binomr5",
    "module": "Properties and Identities of Combinations",
    "given": "If $\\binom{18}{r} = \\binom{18}{r+2}$, find the value of $r$ and hence evaluate $\\binom{r}{5}$.",
    "formula": "Equality of combinations $\\binom{n}{a} = \\binom{n}{b}$ implies $a = b$ or $a + b = n$.",
    "calculation": "By symmetry, either $r = r + 2$ (impossible) or $r + (r + 2) = 18$. -> Solve: $2r + 2 = 18 \\implies 2r = 16 \\implies r = 8$. -> Evaluate $\\binom{8}{5} = \\binom{8}{3} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Equality of combinations $\\binom{n}{a} = \\binom{n}{b}$ implies $a = b$ or $a + b = n$."
  },
  {
    "id": "test-09",
    "title": "Evaluate sum_r=1^10 r binom10r",
    "module": "Properties and Identities of Combinations",
    "given": "Evaluate $\\sum_{r=1}^{10} r \\binom{10}{r}$.",
    "formula": "Using $r \\binom{n}{r} = n \\binom{n-1}{r-1}$ converts variable linear multiplier into a constant factor $n$.",
    "calculation": "Use absorption identity $r \\binom{10}{r} = 10 \\binom{9}{r-1}$. -> Factor 10 out: $10 \\sum_{r=1}^{10} \\binom{9}{r-1} = 10 \\sum_{k=0}^9 \\binom{9}{k}$. -> Row sum $\\sum_{k=0}^9 \\binom{9}{k} = 2^9 = 512$. -> Multiply: $10 \\times 512 = 5120$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Using $r \\binom{n}{r} = n \\binom{n-1}{r-1}$ converts variable linear multiplier into a constant factor $n$."
  },
  {
    "id": "test-10",
    "title": "Find the number of integral solutions to x + y + z = 12 such that x ge 1, y ge 2, z ge 3",
    "module": "Applications of Permutations and Combinations",
    "given": "Find the number of integral solutions to $x + y + z = 12$ such that $x \\ge 1, y \\ge 2, z \\ge 3$.",
    "formula": "Always shift bounded variables down to zero before applying the standard stars & bars formula.",
    "calculation": "Introduce non-negative variables: let $a = x - 1 \\ge 0$, $b = y - 2 \\ge 0$, $c = z - 3 \\ge 0$. -> Rewrite equation: $(a + 1) + (b + 2) + (c + 3) = 12 \\implies a + b + c = 6$. -> Apply stars & bars for non-negative solutions: $\\binom{N + r - 1}{r - 1} = \\binom{6 + 3 - 1}{3 - 1} = \\binom{8}{2}$. -> Compute: $\\binom{8}{2} = \\frac{8 \\times 7}{2} = 28$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Always shift bounded variables down to zero before applying the standard stars & bars formula."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Decision Guide: When to Add, Multiply, or Subtract",
    "subtitle": "Rigorous reference properties and classifications in Fundamental Principles of Counting",
    "headers": [
      "Condition / Linguistic Clue",
      "Mathematical Action",
      "Standard Formula",
      "Exam Example"
    ],
    "rows": [
      [
        "\"Either option A OR option B\" (Disjoint)",
        "ADD",
        "m + n",
        "Choosing a bus route (3 ways) OR train (2 ways) = 5 ways"
      ],
      [
        "\"Step 1 AND then Step 2\" (Sequential)",
        "MULTIPLY",
        "m \\times n",
        "Shirt (3 choices) AND trousers (2 choices) = 6 outfits"
      ],
      [
        "\"At least one\" / \"Not all\"",
        "SUBTRACT",
        "\\text{Total} - \\text{None}",
        "At least one head in 4 tosses: 2⁴ − 1 = 15"
      ],
      [
        "Overlapping alternatives (Non-disjoint)",
        "PIE (Add then subtract overlap)",
        "n(A) + n(B) - n(A \\cap B)",
        "Card is an Ace or a Heart: 4 + 13 − 1 = 16"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t02",
    "title": "T02: Comparison: Three Fundamental Arrangement Paradigms",
    "subtitle": "Rigorous reference properties and classifications in Permutations with Repetition and Identical Objects",
    "headers": [
      "Arrangement Scenario",
      "Distinguishing Feature",
      "Formula",
      "Typical Example"
    ],
    "rows": [
      [
        "Distinct, No Repetition",
        "Unique objects used at most once",
        "{}^n P_r = \\frac{n!}{(n-r)!}",
        "Forming 3-digit number from {1..9} without repetition: ⁹P₃ = 504"
      ],
      [
        "Distinct, Repetition Allowed",
        "Symbols freely reusable in slots",
        "n^r",
        "Forming 3-digit number from {1..9} with repetition: 9³ = 729"
      ],
      [
        "Identical Items in Fixed Pool",
        "Fixed multi-set of repeated letters",
        "\\frac{n!}{p! q! r!}",
        "Anagrams of BANANA: 6! / (1! 3! 2!) = 60"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t03",
    "title": "T03: Constraint Decision Matrix",
    "subtitle": "Rigorous reference properties and classifications in Restricted Arrangements",
    "headers": [
      "Condition",
      "Mandatory Method",
      "Calculation Strategy",
      "Trap to Avoid"
    ],
    "rows": [
      [
        "Specified items MUST be together",
        "Block Method",
        "Bundle into 1 unit; multiply by bundle internal k!",
        "Forgetting internal k! permutations"
      ],
      [
        "Specified items must NEVER be together",
        "Gap Method",
        "Seat unrestricted first; insert restricted into gaps",
        "Subtracting \"all together\" from total (leaves partially together!)"
      ],
      [
        "Specified items appear in fixed relative order",
        "Relative Order Division",
        "Divide total permutations by k!",
        "Assuming items must be adjacent (they can be separated)"
      ],
      [
        "Alternating arrangement (equal counts m = n)",
        "Dual Starting Positions",
        "2 \\times m! \\times m!",
        "Forgetting there are 2 starting options (e.g. BGBG... vs GBGB...)"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t04",
    "title": "T04: Crucial Binomial Summation Formulas",
    "subtitle": "Rigorous reference properties and classifications in Properties and Identities of Combinations",
    "headers": [
      "Summation Expression",
      "Closed Form",
      "Derivation Method",
      "Key Application"
    ],
    "rows": [
      [
        "\\sum_{r=0}^n \\binom{n}{r}",
        "2^n",
        "Substitute x = 1 into (1+x)^n",
        "Total number of possible committees/subsets"
      ],
      [
        "\\sum_{r=0}^n (-1)^r \\binom{n}{r}",
        "0",
        "Substitute x = -1 into (1+x)^n",
        "Alternating parity balance (n ≥ 1)"
      ],
      [
        "\\sum_{r=1}^n r \\binom{n}{r}",
        "n 2^{n-1}",
        "Differentiate (1+x)^n and set x = 1",
        "Weighted expectation / choosing committee leader"
      ],
      [
        "\\sum_{r=0}^n \\frac{1}{r+1}\\binom{n}{r}",
        "\\frac{2^{n+1}-1}{n+1}",
        "Integrate (1+x)^n from 0 to 1",
        "Harmonic and fractional index series"
      ],
      [
        "\\sum_{r=0}^n \\binom{n}{r}^2",
        "\\binom{2n}{n}",
        "Vandermonde convolution with m = n",
        "Selecting n players from 2n contestants"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t05",
    "title": "T05: Comprehensive Paradigm Navigator",
    "subtitle": "Rigorous reference properties and classifications in Applications of Permutations and Combinations",
    "headers": [
      "Problem Class",
      "Archetypal Phrasing",
      "Primary Formula",
      "Crucial Watchpoint"
    ],
    "rows": [
      [
        "Committee with At Least 1 of type X",
        "\"Select 5 people including at least 1 woman\"",
        "\\text{Total} - \\binom{\\text{Men}}{5}",
        "Never pick 1 woman first and then 4 freely (double counting!)"
      ],
      [
        "Stars & Bars (Non-negative)",
        "\"Distribute 10 identical candies to 3 children\"",
        "\\binom{10 + 3 - 1}{3 - 1} = \\binom{12}{2} = 66",
        "Applies only to IDENTICAL objects and DISTINCT receivers"
      ],
      [
        "Stars & Bars (Positive)",
        "\"Each child must receive at least 1 candy\"",
        "\\binom{10 - 1}{3 - 1} = \\binom{9}{2} = 36",
        "Lower bound transformation: let y_i = x_i - 1 ≥ 0"
      ],
      [
        "Unlabeled Group Division",
        "\"Split 12 students into 3 teams of 4\"",
        "\\frac{12!}{(4!)^3 \\times 3!} = 5775",
        "Divide by 3! because the 3 teams have equal sizes and no names"
      ],
      [
        "Labeled Group Distribution",
        "\"Assign 12 students to Room A, B, C (4 each)\"",
        "\\frac{12!}{(4!)^3} = 34650",
        "Multiply unlabeled count by 3! because rooms are distinct"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t06",
    "title": "T06: Essential Features of $(a+b)^n$ Expansion",
    "subtitle": "Rigorous reference properties and classifications in Binomial Theorem and Its Derivation",
    "headers": [
      "Feature",
      "Mathematical Rule / Value",
      "Explanation / Significance"
    ],
    "rows": [
      [
        "Number of Terms",
        "n + 1",
        "Index r runs from 0 to n inclusive"
      ],
      [
        "Sum of Exponents",
        "(n - r) + r = n",
        "Every individual term is homogeneous of degree n"
      ],
      [
        "Equidistant Coefficients",
        "\\binom{n}{r} = \\binom{n}{n-r}",
        "Coefficients from the beginning and end are equal"
      ],
      [
        "Signs in (a - b)^n",
        "(-1)^r",
        "Terms with odd index r carry a minus sign"
      ],
      [
        "Sum of Coefficients",
        "2^n \\text{ in } (1+1)^n",
        "Found by substituting all variables = 1"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t07",
    "title": "T07: Pascal's Triangle Row Directory",
    "subtitle": "Rigorous reference properties and classifications in Pascal's Triangle and Binomial Coefficients",
    "headers": [
      "Row Index $n$",
      "Binomial Expansion of $(1+x)^n$",
      "Sequence of Coefficients",
      "Row Sum $2^n$"
    ],
    "rows": [
      [
        "0",
        "1",
        "1",
        "2^0 = 1"
      ],
      [
        "1",
        "1 + x",
        "1, \\; 1",
        "2^1 = 2"
      ],
      [
        "2",
        "1 + 2x + x^2",
        "1, \\; 2, \\; 1",
        "2^2 = 4"
      ],
      [
        "3",
        "1 + 3x + 3x^2 + x^3",
        "1, \\; 3, \\; 3, \\; 1",
        "2^3 = 8"
      ],
      [
        "4",
        "1 + 4x + 6x^2 + 4x^3 + x^4",
        "1, \\; 4, \\; 6, \\; 4, \\; 1",
        "2^4 = 16"
      ],
      [
        "5",
        "1 + 5x + 10x^2 + 10x^3 + 5x^4 + x^5",
        "1, \\; 5, \\; 10, \\; 10, \\; 5, \\; 1",
        "2^5 = 32"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t08",
    "title": "T08: Target Extraction Solver Matrix",
    "subtitle": "Rigorous reference properties and classifications in General Term and Coefficient Extraction",
    "headers": [
      "Target Power Query",
      "Condition on Exponent $E(r)$",
      "Validation Check",
      "Exam Outcome if Invalid"
    ],
    "rows": [
      [
        "Coefficient of $x^k$",
        "n p - r(p + q) = k",
        "r = \\frac{n p - k}{p + q} \\in \\{0, 1, \\dots, n\\}",
        "Coefficient is 0 (term absent)"
      ],
      [
        "Term independent of $x$",
        "n p - r(p + q) = 0",
        "r = \\frac{n p}{p + q} \\in \\mathbb{Z} \\cap [0, n]",
        "No constant term exists"
      ],
      [
        "Negative power $x^{-m}$",
        "n p - r(p + q) = -m",
        "r = \\frac{n p + m}{p + q} \\in \\mathbb{Z}",
        "Coefficient is 0"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  }
];

export const SEARCH_CHIPS: string[] = [
  "fundamental principle of multiplication product rule",
  "fundamental principle of addition sum rule",
  "factorial n! recurrence and properties",
  "Legendre prime exponent formula in n!",
  "trailing zeros in n! E5(n!)",
  "permutations nPr distinct objects n! / (n-r)!",
  "permutations with repetition n^r",
  "multinomial arrangements identical objects n!/(p!q!r!)",
  "restricted permutations block tie-together method",
  "gap method for non-consecutive items",
  "circular permutations (n-1)! arrangements",
  "necklace permutations (n-1)! / 2 flip symmetry",
  "combinations nCr selection formula n! / (r!(n-r)!)",
  "Pascal identity nCr + nCr-1 = n+1Cr",
  "consecutive index ratio nCr / nCr-1 = (n-r+1) / r",
  "sum of all subsets row sum 2^n",
  "even and odd index coefficients equipartition 2^(n-1)",
  "hockey-stick parallel summation identity",
  "stars and bars non-negative solutions n+r-1Cr-1",
  "stars and bars positive solutions n-1Cr-1",
  "derangements formula D_n = n! sum (-1)^k / k!",
  "derangements D1=0 D2=1 D3=2 D4=9 D5=44",
  "binomial theorem general term T_r+1 = nCr a^(n-r) b^r",
  "middle term when n is even T_(n/2 + 1)",
  "middle terms when n is odd (n+1)/2 and (n+3)/2",
  "term independent of x zero power",
  "ratio of consecutive terms in binomial expansion",
  "numerically greatest term |T_r+1 / T_r| >= 1",
  "sum of squares of coefficients 2nCn",
  "divisibility and remainder problems (1+x)^n"
];
