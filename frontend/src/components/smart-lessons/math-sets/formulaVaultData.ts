// =======================================================================
// IISER SmartPrep — Sets, Relations & Functions Formula Vault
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
    "title": "Sets and Their Representation",
    "shortTitle": "Sets & Forms",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Types of Sets, Subsets and Power Sets",
    "shortTitle": "Subsets & Power Sets",
    "cardCount": 4,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Intervals on the Real Line",
    "shortTitle": "Real Intervals",
    "cardCount": 2,
    "icon": "Zap",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Set Operations and Algebra of Sets",
    "shortTitle": "Set Algebra",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Venn Diagrams and Cardinality",
    "shortTitle": "Venn & Counting",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Ordered Pairs and Cartesian Products",
    "shortTitle": "Cartesian Product",
    "cardCount": 3,
    "icon": "BookOpen",
    "accent": "amber"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Relations and Their Types",
    "shortTitle": "Relations",
    "cardCount": 4,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Equivalence Relations",
    "shortTitle": "Equivalence",
    "cardCount": 2,
    "icon": "Sigma",
    "accent": "purple"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Functions, Domain, Codomain and Range",
    "shortTitle": "Domain & Range",
    "cardCount": 2,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Types of Functions",
    "shortTitle": "Function Types",
    "cardCount": 2,
    "icon": "Sparkles",
    "accent": "amber"
  },
  {
    "id": "m11",
    "number": 11,
    "title": "Composition and Inverse of Functions",
    "shortTitle": "Comp. & Inverse",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m12",
    "number": 12,
    "title": "Algebra of Real-Valued Functions",
    "shortTitle": "Function Algebra",
    "cardCount": 2,
    "icon": "BookOpen",
    "accent": "purple"
  },
  {
    "id": "m13",
    "number": 13,
    "title": "Standard Real-Valued Functions and Graphs",
    "shortTitle": "Standard Graphs",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m14",
    "number": 14,
    "title": "Graph Transformations and Domain-Range Shortcuts",
    "shortTitle": "Transformations",
    "cardCount": 2,
    "icon": "Sigma",
    "accent": "amber"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Sets and Their Representation",
    "title": "Standard Number Set Hierarchy",
    "latex": "\\mathbb{N} \\subset \\mathbb{W} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}",
    "description": "Every natural number is whole, integer, rational, real, and complex.",
    "variables": [
      {
        "symbol": "A = \\{x : P(x)\\}",
        "meaning": "A collection is well-defined iff for every object $x$, there is an unambiguous rule deciding $x \\in A$ or $x \\notin A$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\{a, b, c\\}",
        "meaning": "Lists every distinct element separated by commas inside braces $\\{ \\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\{x \\in U : P(x)\\}",
        "meaning": "Specifies a characterizing property $P(x)$ satisfied exclusively by elements of the set.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Standard Indian/NCERT convention: ℕ = {1, 2, 3, …}"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Universe-First Filter: When converting set-builder $\\{x \\in U : P(x)\\}$ to roster, filter candidates from $U$ first ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{R}$) before solving $P(x)$.",
    "commonTrap": "Assuming an element $x \\in A$ must satisfy $x \\subseteq A$. Correction: In $A = \\{1, \\{2\\}\\}$, $1 \\in A$ yet $1 \\not\\subseteq A$ (and $\\{2\\} \\in A$, whereas $\\{\\{2\\}\\} \\subseteq A$).",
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
    "category": "Sets and Their Representation",
    "title": "Rational Numbers Set-Builder Definition",
    "latex": "\\mathbb{Q} = \\left\\{\\frac{p}{q} : p, q \\in \\mathbb{Z},\\; q \\neq 0,\\; \\gcd(p, q) = 1\\right\\}",
    "description": "A set is a well-defined unordered collection of distinct mathematical objects called elements. Precision in notation separates valid membership assertions ($\\in$) from set inclusion ($\\subseteq$) and clarifies standard number systems from $\\mathbb{N}$ to $\\mathbb{C}$.",
    "variables": [
      {
        "symbol": "A = \\{x : P(x)\\}",
        "meaning": "A collection is well-defined iff for every object $x$, there is an unambiguous rule deciding $x \\in A$ or $x \\notin A$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\{a, b, c\\}",
        "meaning": "Lists every distinct element separated by commas inside braces $\\{ \\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\{x \\in U : P(x)\\}",
        "meaning": "Specifies a characterizing property $P(x)$ satisfied exclusively by elements of the set.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "q ≠ 0 is mandatory; irrational numbers are ℝ \\ ℚ."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Universe-First Filter: When converting set-builder $\\{x \\in U : P(x)\\}$ to roster, filter candidates from $U$ first ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{R}$) before solving $P(x)$.",
    "commonTrap": "Counting repeated letters in a word set. Correction: Letters in \"MATHEMATICS\" form $\\{M, A, T, H, E, I, C, S\\}$ with $8$ distinct elements, not $11$.",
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
    "category": "Sets and Their Representation",
    "title": "Set Equality Criterion (Double Inclusion)",
    "latex": "A = B \\iff (A \\subseteq B \\text{ and } B \\subseteq A)",
    "description": "Standard proof strategy for proving two sets coincide.",
    "variables": [
      {
        "symbol": "A = \\{x : P(x)\\}",
        "meaning": "A collection is well-defined iff for every object $x$, there is an unambiguous rule deciding $x \\in A$ or $x \\notin A$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\{a, b, c\\}",
        "meaning": "Lists every distinct element separated by commas inside braces $\\{ \\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\{x \\in U : P(x)\\}",
        "meaning": "Specifies a characterizing property $P(x)$ satisfied exclusively by elements of the set.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Universe-First Filter: When converting set-builder $\\{x \\in U : P(x)\\}$ to roster, filter candidates from $U$ first ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{R}$) before solving $P(x)$.",
    "commonTrap": "Confusing $\\emptyset$ (empty set) with $\\{0\\}$ (singleton containing zero). Correction: $n(\\emptyset) = 0$ while $n(\\{0\\}) = 1$. Thus $\\emptyset \\neq \\{0\\}$.",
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
    "moduleId": 2,
    "category": "Types of Sets, Subsets and Power Sets",
    "title": "Total Subsets & Power Set Cardinality",
    "latex": "|\\mathcal{P}(A)| = 2^n \\quad \\text{for } n(A) = n",
    "description": "Every finite set of size $n$ generates an entire boolean lattice of $2^n$ subsets inside its power set $\\mathcal{P}(A)$. Mastery of subset counting, proper vs improper subsets, and nested braces prevents classic IAT cardinality errors.",
    "variables": [
      {
        "symbol": "\\emptyset, \\; \\{a\\}",
        "meaning": "$\\emptyset$ has $0$ elements; a singleton has exactly $1$ element.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\sim B \\text{ vs } A = B",
        "meaning": "Equivalent sets share the same cardinality ($n(A)=n(B)$); equal sets share exact identical elements ($A=B \\implies A \\sim B$, converse false).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\subseteq B, \\; A \\subset B",
        "meaning": "$A \\subseteq B$ if every element of $A$ lies in $B$; $A \\subset B$ (proper) requires $A \\subseteq B$ AND $A \\neq B$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Each of the n elements has 2 choices (in or out)."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Difference of Two Power Sets: Factor out the smaller power $2^n$; the leftover odd factor uniquely determines $m - n$!",
    "commonTrap": "Confusing $\\emptyset$ with $\\{\\emptyset\\}$. Correction: $|\\mathcal{P}(\\emptyset)| = 2^0 = 1$, giving $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$, which is NOT empty.",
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
    "category": "Types of Sets, Subsets and Power Sets",
    "title": "Proper & Non-Empty Subsets",
    "latex": "\\text{Proper} = 2^n - 1, \\quad \\text{Non-empty} = 2^n - 1, \\quad \\text{Non-empty Proper} = 2^n - 2 \\; (n \\ge 1)",
    "description": "Every finite set of size $n$ generates an entire boolean lattice of $2^n$ subsets inside its power set $\\mathcal{P}(A)$. Mastery of subset counting, proper vs improper subsets, and nested braces prevents classic IAT cardinality errors.",
    "variables": [
      {
        "symbol": "\\emptyset, \\; \\{a\\}",
        "meaning": "$\\emptyset$ has $0$ elements; a singleton has exactly $1$ element.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\sim B \\text{ vs } A = B",
        "meaning": "Equivalent sets share the same cardinality ($n(A)=n(B)$); equal sets share exact identical elements ($A=B \\implies A \\sim B$, converse false).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\subseteq B, \\; A \\subset B",
        "meaning": "$A \\subseteq B$ if every element of $A$ lies in $B$; $A \\subset B$ (proper) requires $A \\subseteq B$ AND $A \\neq B$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Difference of Two Power Sets: Factor out the smaller power $2^n$; the leftover odd factor uniquely determines $m - n$!",
    "commonTrap": "Writing $2 \\subseteq \\{1, 2, 3\\}$. Correction: $2$ is a number, not a set. Use $2 \\in \\{1, 2, 3\\}$ or $\\{2\\} \\subseteq \\{1, 2, 3\\}$.",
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
    "category": "Types of Sets, Subsets and Power Sets",
    "title": "Fixed-Size & Constrained Subset Counts",
    "latex": "\\text{Size } r = \\binom{n}{r}, \\qquad \\text{Containing } k \\text{ fixed elements} = 2^{n - k}",
    "description": "Every finite set of size $n$ generates an entire boolean lattice of $2^n$ subsets inside its power set $\\mathcal{P}(A)$. Mastery of subset counting, proper vs improper subsets, and nested braces prevents classic IAT cardinality errors.",
    "variables": [
      {
        "symbol": "\\emptyset, \\; \\{a\\}",
        "meaning": "$\\emptyset$ has $0$ elements; a singleton has exactly $1$ element.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\sim B \\text{ vs } A = B",
        "meaning": "Equivalent sets share the same cardinality ($n(A)=n(B)$); equal sets share exact identical elements ($A=B \\implies A \\sim B$, converse false).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\subseteq B, \\; A \\subset B",
        "meaning": "$A \\subseteq B$ if every element of $A$ lies in $B$; $A \\subset B$ (proper) requires $A \\subseteq B$ AND $A \\neq B$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "0 ≤ r ≤ n and 0 ≤ k ≤ n."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Difference of Two Power Sets: Factor out the smaller power $2^n$; the leftover odd factor uniquely determines $m - n$!",
    "commonTrap": "Confusing $\\emptyset$ with $\\{\\emptyset\\}$. Correction: $|\\mathcal{P}(\\emptyset)| = 2^0 = 1$, giving $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$, which is NOT empty.",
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
    "category": "Types of Sets, Subsets and Power Sets",
    "title": "Nested Power Set Cardinality",
    "latex": "|\\mathcal{P}(\\mathcal{P}(A))| = 2^{2^n}, \\qquad |\\mathcal{P}(\\mathcal{P}(\\mathcal{P}(\\emptyset)))| = 2^{2^1} = 4",
    "description": "Apply 2^(·) repeatedly at each nesting level.",
    "variables": [
      {
        "symbol": "\\emptyset, \\; \\{a\\}",
        "meaning": "$\\emptyset$ has $0$ elements; a singleton has exactly $1$ element.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\sim B \\text{ vs } A = B",
        "meaning": "Equivalent sets share the same cardinality ($n(A)=n(B)$); equal sets share exact identical elements ($A=B \\implies A \\sim B$, converse false).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\subseteq B, \\; A \\subset B",
        "meaning": "$A \\subseteq B$ if every element of $A$ lies in $B$; $A \\subset B$ (proper) requires $A \\subseteq B$ AND $A \\neq B$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Difference of Two Power Sets: Factor out the smaller power $2^n$; the leftover odd factor uniquely determines $m - n$!",
    "commonTrap": "Writing $2 \\subseteq \\{1, 2, 3\\}$. Correction: $2$ is a number, not a set. Use $2 \\in \\{1, 2, 3\\}$ or $\\{2\\} \\subseteq \\{1, 2, 3\\}$.",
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
    "category": "Intervals on the Real Line",
    "title": "Interval Operations & Complements",
    "latex": "[a, b]^c = (-\\infty, a) \\cup (b, \\infty), \\qquad (a, b)^c = (-\\infty, a] \\cup [b, \\infty)",
    "description": "Complement in ℝ flips included endpoints [ ] to excluded ( ) and vice versa.",
    "variables": [
      {
        "symbol": "(a, b)",
        "meaning": "$\\{x \\in \\mathbb{R} : a < x < b\\}$; endpoints $a, b$ excluded.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[a, b]",
        "meaning": "$\\{x \\in \\mathbb{R} : a \\le x \\le b\\}$; both endpoints included ($a \\le b$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[a, b),\\; (a, \\infty)",
        "meaning": "Includes exactly one finite endpoint (e.g. $[a, \\infty) = \\{x \\in \\mathbb{R} : x \\ge a\\}$).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Boundary Point Probe: After writing a domain or wavy-curve solution interval, plug the finite boundary points individually into the expression to verify $[$ vs $($.",
    "commonTrap": "Writing $[-\\infty, a]$ or $[a, \\infty]$. Correction: $\\pm\\infty$ are NOT real numbers and can NEVER be enclosed in square brackets.",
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
    "category": "Intervals on the Real Line",
    "title": "Length of Bounded Interval",
    "latex": "\\ell((a, b)) = \\ell([a, b]) = \\ell([a, b)) = b - a \\quad (a \\le b)",
    "description": "All four finite interval types contain uncountably infinitely many real numbers when a < b.",
    "variables": [
      {
        "symbol": "(a, b)",
        "meaning": "$\\{x \\in \\mathbb{R} : a < x < b\\}$; endpoints $a, b$ excluded.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[a, b]",
        "meaning": "$\\{x \\in \\mathbb{R} : a \\le x \\le b\\}$; both endpoints included ($a \\le b$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[a, b),\\; (a, \\infty)",
        "meaning": "Includes exactly one finite endpoint (e.g. $[a, \\infty) = \\{x \\in \\mathbb{R} : x \\ge a\\}$).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Boundary Point Probe: After writing a domain or wavy-curve solution interval, plug the finite boundary points individually into the expression to verify $[$ vs $($.",
    "commonTrap": "Confusing $(1, 3)$ with roster set $\\{1, 3\\}$. Correction: $(1, 3)$ contains infinitely many reals strictly between $1$ and $3$; $\\{1, 3\\}$ contains only two numbers.",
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
    "category": "Set Operations and Algebra of Sets",
    "title": "De Morgan's Laws",
    "latex": "(A \\cup B)^c = A^c \\cap B^c, \\qquad (A \\cap B)^c = A^c \\cup B^c",
    "description": "Complement reverses union and intersection.",
    "variables": [
      {
        "symbol": "A \\cup B, \\; A \\cap B",
        "meaning": "$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$; $A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A - B, \\; A^c",
        "meaning": "$A - B = A \\cap B^c = \\{x \\in A : x \\notin B\\}$; $A^c = U - A$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\Delta B",
        "meaning": "Elements belonging to exactly one of $A$ or $B$: $(A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Dual-Principle & Subset-Test Trick: To verify any set identity quickly in an MCQ, assign atomic region numbers ${1, 2, 3, 4}$ (Only $A$, $A\\cap B$, Only $B$, Outside) and test both LHS and RHS in 15 seconds!",
    "commonTrap": "Cancellation law error: assuming $A \\cup B = A \\cup C \\implies B = C$. Correction: False! Take $A = U$, then $U \\cup B = U = U \\cup C$ for ANY $B, C$. Cancellation needs BOTH $A \\cup B = A \\cup C$ AND $A \\cap B = A \\cap C$.",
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
    "category": "Set Operations and Algebra of Sets",
    "title": "Distributive Laws",
    "latex": "A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C), \\quad A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)",
    "description": "BOTH ∪ over ∩ AND ∩ over ∪ distribute (unlike +, × in arithmetic!).",
    "variables": [
      {
        "symbol": "A \\cup B, \\; A \\cap B",
        "meaning": "$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$; $A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A - B, \\; A^c",
        "meaning": "$A - B = A \\cap B^c = \\{x \\in A : x \\notin B\\}$; $A^c = U - A$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\Delta B",
        "meaning": "Elements belonging to exactly one of $A$ or $B$: $(A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Dual-Principle & Subset-Test Trick: To verify any set identity quickly in an MCQ, assign atomic region numbers ${1, 2, 3, 4}$ (Only $A$, $A\\cap B$, Only $B$, Outside) and test both LHS and RHS in 15 seconds!",
    "commonTrap": "Assuming $(A - B) \\cup B = A$. Correction: $(A - B) \\cup B = A \\cup B$, which equals $A$ ONLY if $B \\subseteq A$.",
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
    "category": "Set Operations and Algebra of Sets",
    "title": "Difference & Symmetric Difference Identities",
    "latex": "A - B = A \\cap B^c, \\quad A \\Delta B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)",
    "description": "Set operations ($\\cup, \\cap, -, ^c, \\Delta$) satisfy a complete Boolean algebra isomorphic to propositional logic ($\\lor, \\land, \\neg, \\oplus$). De Morgan’s, Distributive, and Absorption laws compress multi-set expressions rapidly.",
    "variables": [
      {
        "symbol": "A \\cup B, \\; A \\cap B",
        "meaning": "$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$; $A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A - B, \\; A^c",
        "meaning": "$A - B = A \\cap B^c = \\{x \\in A : x \\notin B\\}$; $A^c = U - A$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\Delta B",
        "meaning": "Elements belonging to exactly one of $A$ or $B$: $(A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Notice also A - (B ∪ C) = (A - B) ∩ (A - C)."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Dual-Principle & Subset-Test Trick: To verify any set identity quickly in an MCQ, assign atomic region numbers ${1, 2, 3, 4}$ (Only $A$, $A\\cap B$, Only $B$, Outside) and test both LHS and RHS in 15 seconds!",
    "commonTrap": "Cancellation law error: assuming $A \\cup B = A \\cup C \\implies B = C$. Correction: False! Take $A = U$, then $U \\cup B = U = U \\cup C$ for ANY $B, C$. Cancellation needs BOTH $A \\cup B = A \\cup C$ AND $A \\cap B = A \\cap C$.",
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
    "category": "Venn Diagrams and Cardinality",
    "title": "Two-Set Inclusion-Exclusion",
    "latex": "n(A \\cup B) = n(A) + n(B) - n(A \\cap B)",
    "description": "Disjoint case: n(A ∩ B) = 0 ⇒ n(A ∪ B) = n(A) + n(B).",
    "variables": [
      {
        "symbol": "n(A \\cup B)",
        "meaning": "Alternating sum adding singles, subtracting pairs, adding triples to count union without overlap duplication.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_1, \\dots, R_7",
        "meaning": "Disjoint compartments representing exact combinations (e.g. $A \\cap B^c \\cap C^c$ is \"Only $A$\").",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Coefficient Sum Sanity Check: Plug an element lying in all 3 sets ($R_7$): in \"Exactly 2\" ($1+1+1-3=0$), in \"At least 2\" ($1+1+1-2=1$), in \"Exactly 1\" ($1+1+1-2(3)+3=0$)!",
    "commonTrap": "Assuming $n(U) = n(A \\cup B \\cup C)$. Correction: Always check whether $n((A \\cup B \\cup C)^c)$ (elements in none of the sets) can be non-zero.",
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
    "category": "Venn Diagrams and Cardinality",
    "title": "Three-Set Inclusion-Exclusion",
    "latex": "n(A \\cup B \\cup C) = n(A)+n(B)+n(C) - n(A\\cap B)-n(B\\cap C)-n(C\\cap A) + n(A\\cap B\\cap C)",
    "description": "Counts \"at least one of A, B, or C\".",
    "variables": [
      {
        "symbol": "n(A \\cup B)",
        "meaning": "Alternating sum adding singles, subtracting pairs, adding triples to count union without overlap duplication.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_1, \\dots, R_7",
        "meaning": "Disjoint compartments representing exact combinations (e.g. $A \\cap B^c \\cap C^c$ is \"Only $A$\").",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Coefficient Sum Sanity Check: Plug an element lying in all 3 sets ($R_7$): in \"Exactly 2\" ($1+1+1-3=0$), in \"At least 2\" ($1+1+1-2=1$), in \"Exactly 1\" ($1+1+1-2(3)+3=0$)!",
    "commonTrap": "Treating \"$14$ read both $A$ and $B$\" as \"$14$ read ONLY $A$ and $B$\". Correction: \"Both $A$ and $B$\" means $n(A \\cap B)$, which INCLUDES $n(A \\cap B \\cap C)$. Subtract $n(A\\cap B\\cap C)$ before adding \"only $A$ & $B$\".",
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
    "category": "Venn Diagrams and Cardinality",
    "title": "Exact-Count Three-Set Formulas",
    "latex": "\\begin{aligned} n(\\text{Exactly } 2) &= n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 3n(A\\cap B\\cap C) \\\\ n(\\text{At least } 2) &= n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 2n(A\\cap B\\cap C) \\\\ n(\\text{Exactly } 1) &= n(A)+n(B)+n(C) - 2\\sum n(A\\cap B) + 3n(A\\cap B\\cap C) \\end{aligned}",
    "description": "Venn diagrams decompose universal space into $2^k$ disjoint atomic regions ($4$ for two sets, $8$ for three sets). Filling regions from the innermost intersection outward prevents double-counting in Inclusion-Exclusion problems.",
    "variables": [
      {
        "symbol": "n(A \\cup B)",
        "meaning": "Alternating sum adding singles, subtracting pairs, adding triples to count union without overlap duplication.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_1, \\dots, R_7",
        "meaning": "Disjoint compartments representing exact combinations (e.g. $A \\cap B^c \\cap C^c$ is \"Only $A$\").",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Coefficients derive directly from counting how many times each region is covered."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Coefficient Sum Sanity Check: Plug an element lying in all 3 sets ($R_7$): in \"Exactly 2\" ($1+1+1-3=0$), in \"At least 2\" ($1+1+1-2=1$), in \"Exactly 1\" ($1+1+1-2(3)+3=0$)!",
    "commonTrap": "Assuming $n(U) = n(A \\cup B \\cup C)$. Correction: Always check whether $n((A \\cup B \\cup C)^c)$ (elements in none of the sets) can be non-zero.",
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
    "moduleId": 6,
    "category": "Ordered Pairs and Cartesian Products",
    "title": "Equality of Ordered Pairs",
    "latex": "(a, b) = (c, d) \\iff (a = c \\text{ and } b = d)",
    "description": "Contrast with sets: {1, 2} = {2, 1}, whereas (1, 2) ≠ (2, 1).",
    "variables": [
      {
        "symbol": "(a, b)",
        "meaning": "A pair of objects in fixed order: $a$ is the first coordinate (abscissa) and $b$ is the second coordinate (ordinate).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\times B",
        "meaning": "$A \\times B = \\{(a, b) : a \\in A \\text{ and } b \\in B\\}$; similarly $A \\times B \\times C = \\{(a, b, c) : a\\in A, b\\in B, c\\in C\\}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Shared Element Overlap Trick: Since $(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A)$, count $k$ shared elements directly and square it!",
    "commonTrap": "Equating $(A \\times B) \\times C$ with $A \\times (B \\times C)$ strictly. Correction: $((a, b), c)$ is a nested pair, whereas $(a, b, c)$ is an ordered triple (though in natural identification both have size $|A||B||C|$).",
    "crossRefs": [
      "Module 6",
      "Formula 15",
      "Formula 17"
    ],
    "isHighYield": false
  },
  {
    "id": "f-17",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Ordered Pairs and Cartesian Products",
    "title": "Cartesian Product Cardinality",
    "latex": "n(A \\times B) = n(A) \\cdot n(B), \\qquad n(A \\times B \\times C) = n(A) \\cdot n(B) \\cdot n(C)",
    "description": "Cartesian products pair elements across sets while preserving coordinate order, bridging abstract set theory to coordinate geometry ($\\mathbb{R} \\times \\mathbb{R} = \\mathbb{R}^2$) and establishing the ambient space from which relations are carved.",
    "variables": [
      {
        "symbol": "(a, b)",
        "meaning": "A pair of objects in fixed order: $a$ is the first coordinate (abscissa) and $b$ is the second coordinate (ordinate).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\times B",
        "meaning": "$A \\times B = \\{(a, b) : a \\in A \\text{ and } b \\in B\\}$; similarly $A \\times B \\times C = \\{(a, b, c) : a\\in A, b\\in B, c\\in C\\}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "If either set is empty, product is ∅; if any factor is infinite and all others non-empty, product is infinite."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Shared Element Overlap Trick: Since $(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A)$, count $k$ shared elements directly and square it!",
    "commonTrap": "Assuming $A \\times B = B \\times A$. Correction: Generally $A \\times B \\neq B \\times A$ unless $A = B$ or one of them is $\\emptyset$.",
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
    "category": "Ordered Pairs and Cartesian Products",
    "title": "Distributivity of Cartesian Product",
    "latex": "A \\times (B \\cup C) = (A \\times B) \\cup (A \\times C), \\qquad A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)",
    "description": "Also distributes over set difference: A × (B − C) = (A × B) − (A × C).",
    "variables": [
      {
        "symbol": "(a, b)",
        "meaning": "A pair of objects in fixed order: $a$ is the first coordinate (abscissa) and $b$ is the second coordinate (ordinate).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\times B",
        "meaning": "$A \\times B = \\{(a, b) : a \\in A \\text{ and } b \\in B\\}$; similarly $A \\times B \\times C = \\{(a, b, c) : a\\in A, b\\in B, c\\in C\\}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Shared Element Overlap Trick: Since $(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A)$, count $k$ shared elements directly and square it!",
    "commonTrap": "Equating $(A \\times B) \\times C$ with $A \\times (B \\times C)$ strictly. Correction: $((a, b), c)$ is a nested pair, whereas $(a, b, c)$ is an ordered triple (though in natural identification both have size $|A||B||C|$).",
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
    "moduleId": 7,
    "category": "Relations and Their Types",
    "title": "Total Relations Between Sets",
    "latex": "N_{\\text{total}}(A \\to B) = 2^{mn} \\qquad (n(A) = m,\\; n(B) = n)",
    "description": "A binary relation from $A$ to $B$ is simply any subset $R \\subseteq A \\times B$. Classifying relations on $A$—reflexive, symmetric, transitive, and antisymmetric—reduces cleanly to diagonal, transpose, and path properties of directed graphs and Boolean matrices.",
    "variables": [
      {
        "symbol": "R \\subseteq A \\times B,\\; R^{-1}",
        "meaning": "Domain $= \\{a : (a,b)\\in R\\}$, Range $= \\{b : (a,b)\\in R\\} \\subseteq B$, and $R^{-1} = \\{(b,a) : (a,b) \\in R\\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\emptyset,\\; A\\times A,\\; I_A",
        "meaning": "$\\emptyset$ has no pairs; $A \\times A$ has all pairs; $I_A = \\{(a, a) : a \\in A\\}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Every subset of A × B is a valid relation."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Vacuous Truth Detector: If NO pair $(a,b)$ and $(b,c)$ chains together in $R$, transitivity holds AUTOMATICALLY (vacuously true)! Likewise if no $a\\neq b$ has both $(a,b)$ and $(b,a)$, antisymmetry holds.",
    "commonTrap": "Assuming a symmetric relation cannot be antisymmetric. Correction: Any subset of the identity relation $I_A$ is BOTH symmetric and antisymmetric.",
    "crossRefs": [
      "Module 7",
      "Formula 18",
      "Formula 20"
    ],
    "isHighYield": true
  },
  {
    "id": "f-20",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Relations and Their Types",
    "title": "Relations on Set A with n Elements",
    "latex": "N_{\\text{total}} = 2^{n^2}, \\qquad N_{\\text{reflexive}} = 2^{n^2 - n}",
    "description": "n diagonal pairs (a, a) are fixed in every reflexive relation; remaining n² − n pairs are free.",
    "variables": [
      {
        "symbol": "R \\subseteq A \\times B,\\; R^{-1}",
        "meaning": "Domain $= \\{a : (a,b)\\in R\\}$, Range $= \\{b : (a,b)\\in R\\} \\subseteq B$, and $R^{-1} = \\{(b,a) : (a,b) \\in R\\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\emptyset,\\; A\\times A,\\; I_A",
        "meaning": "$\\emptyset$ has no pairs; $A \\times A$ has all pairs; $I_A = \\{(a, a) : a \\in A\\}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Vacuous Truth Detector: If NO pair $(a,b)$ and $(b,c)$ chains together in $R$, transitivity holds AUTOMATICALLY (vacuously true)! Likewise if no $a\\neq b$ has both $(a,b)$ and $(b,a)$, antisymmetry holds.",
    "commonTrap": "Marking the empty relation $\\emptyset$ on non-empty $A$ as reflexive. Correction: $\\emptyset$ is NOT reflexive (since $(a,a) \\notin \\emptyset$), yet it IS vacuously symmetric, transitive, and antisymmetric!",
    "crossRefs": [
      "Module 7",
      "Formula 19",
      "Formula 21"
    ],
    "isHighYield": false
  },
  {
    "id": "f-21",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Relations and Their Types",
    "title": "Symmetric & Reflexive-Symmetric Relations",
    "latex": "N_{\\text{symmetric}} = 2^{\\frac{n(n+1)}{2}}, \\qquad N_{\\text{ref \\& sym}} = 2^{\\frac{n(n-1)}{2}}",
    "description": "n diagonal bits + n(n − 1)/2 conjugate pairs {(a, b), (b, a)}.",
    "variables": [
      {
        "symbol": "R \\subseteq A \\times B,\\; R^{-1}",
        "meaning": "Domain $= \\{a : (a,b)\\in R\\}$, Range $= \\{b : (a,b)\\in R\\} \\subseteq B$, and $R^{-1} = \\{(b,a) : (a,b) \\in R\\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\emptyset,\\; A\\times A,\\; I_A",
        "meaning": "$\\emptyset$ has no pairs; $A \\times A$ has all pairs; $I_A = \\{(a, a) : a \\in A\\}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Vacuous Truth Detector: If NO pair $(a,b)$ and $(b,c)$ chains together in $R$, transitivity holds AUTOMATICALLY (vacuously true)! Likewise if no $a\\neq b$ has both $(a,b)$ and $(b,a)$, antisymmetry holds.",
    "commonTrap": "Assuming a symmetric relation cannot be antisymmetric. Correction: Any subset of the identity relation $I_A$ is BOTH symmetric and antisymmetric.",
    "crossRefs": [
      "Module 7",
      "Formula 20",
      "Formula 22"
    ],
    "isHighYield": true
  },
  {
    "id": "f-22",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Relations and Their Types",
    "title": "Antisymmetric Relations Count",
    "latex": "N_{\\text{antisymmetric}} = 2^n \\cdot 3^{\\frac{n(n-1)}{2}}",
    "description": "Diagonal pairs have 2 choices each (0 or 1); each unordered pair {a, b} (a ≠ b) has 3 allowed choices: neither, (a, b) only, or (b, a) only.",
    "variables": [
      {
        "symbol": "R \\subseteq A \\times B,\\; R^{-1}",
        "meaning": "Domain $= \\{a : (a,b)\\in R\\}$, Range $= \\{b : (a,b)\\in R\\} \\subseteq B$, and $R^{-1} = \\{(b,a) : (a,b) \\in R\\}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\emptyset,\\; A\\times A,\\; I_A",
        "meaning": "$\\emptyset$ has no pairs; $A \\times A$ has all pairs; $I_A = \\{(a, a) : a \\in A\\}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Vacuous Truth Detector: If NO pair $(a,b)$ and $(b,c)$ chains together in $R$, transitivity holds AUTOMATICALLY (vacuously true)! Likewise if no $a\\neq b$ has both $(a,b)$ and $(b,a)$, antisymmetry holds.",
    "commonTrap": "Marking the empty relation $\\emptyset$ on non-empty $A$ as reflexive. Correction: $\\emptyset$ is NOT reflexive (since $(a,a) \\notin \\emptyset$), yet it IS vacuously symmetric, transitive, and antisymmetric!",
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
    "moduleId": 8,
    "category": "Equivalence Relations",
    "title": "Equivalence Class Disjointness Dichotomy",
    "latex": "[a] = [b] \\iff (a, b) \\in R, \\qquad [a] \\cap [b] = \\emptyset \\iff (a, b) \\notin R",
    "description": "Two equivalence classes are either completely identical or totally disjoint — never partially overlapping!",
    "variables": [
      {
        "symbol": "R \\text{ or } \\sim",
        "meaning": "A relation on non-empty set $A$ that is simultaneously Reflexive, Symmetric, and Transitive.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[a] = \\{x \\in A : (x, a) \\in R\\}",
        "meaning": "The subset of all elements in $A$ related to $a$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\{A_1, A_2, \\dots, A_k\\}",
        "meaning": "A family of non-empty subsets that are pairwise disjoint ($A_i \\cap A_j = \\emptyset$) and whose union is $A$ ($\\bigcup A_i = A$).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Function-Kernel Shortcut: Any relation defined by $a \\sim b \\iff f(a) = f(b)$ for a well-defined function $f$ is AUTOMATICALLY an equivalence relation (classes are level sets of $f$).",
    "commonTrap": "Believing $aRb$ and $cRb$ implies $aRc$ without reversing the second pair. Correction: Correct transitivity pattern needs $(a,b)$ and $(b,c)$, though symmetry lets you flip $(c,b) \\to (b,c)$. Always verify Symmetry BEFORE applying such flips!",
    "crossRefs": [
      "Module 8",
      "Formula 22",
      "Formula 24"
    ],
    "isHighYield": true
  },
  {
    "id": "f-24",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Equivalence Relations",
    "title": "Congruence Modulo n",
    "latex": "a \\equiv b \\pmod n \\iff n \\mid (a - b) \\qquad (n \\in \\mathbb{N})",
    "description": "Produces exactly n distinct equivalence classes [0], [1], …, [n − 1] over ℤ.",
    "variables": [
      {
        "symbol": "R \\text{ or } \\sim",
        "meaning": "A relation on non-empty set $A$ that is simultaneously Reflexive, Symmetric, and Transitive.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[a] = \\{x \\in A : (x, a) \\in R\\}",
        "meaning": "The subset of all elements in $A$ related to $a$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\{A_1, A_2, \\dots, A_k\\}",
        "meaning": "A family of non-empty subsets that are pairwise disjoint ($A_i \\cap A_j = \\emptyset$) and whose union is $A$ ($\\bigcup A_i = A$).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Function-Kernel Shortcut: Any relation defined by $a \\sim b \\iff f(a) = f(b)$ for a well-defined function $f$ is AUTOMATICALLY an equivalence relation (classes are level sets of $f$).",
    "commonTrap": "Believing $aRb$ and $cRb$ implies $aRc$ without reversing the second pair. Correction: Correct transitivity pattern needs $(a,b)$ and $(b,c)$, though symmetry lets you flip $(c,b) \\to (b,c)$. Always verify Symmetry BEFORE applying such flips!",
    "crossRefs": [
      "Module 8",
      "Formula 23",
      "Formula 25"
    ],
    "isHighYield": false
  },
  {
    "id": "f-25",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Functions, Domain, Codomain and Range",
    "title": "Master Domain Restrictions Toolkit",
    "latex": "\\frac{1}{g(x)} \\Rightarrow g(x)\\neq 0, \\quad \\sqrt[2k]{g(x)} \\Rightarrow g(x)\\ge 0, \\quad \\log_b g(x) \\Rightarrow g(x)>0,\\; b>0, b\\neq 1",
    "description": "Odd-order roots (∛g(x)) impose NO sign restriction on g(x); compound expressions require INTERSECTION of all restrictions.",
    "variables": [
      {
        "symbol": "f: A \\to B",
        "meaning": "Relation $f \\subseteq A \\times B$ where every $x \\in A$ has ONE and ONLY ONE $y \\in B$ with $(x, y) \\in f$ ($y = f(x)$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(x),\\; f^{-1}(S)",
        "meaning": "$y = f(x)$ is the unique image of $x$; preimage $f^{-1}(\\{y\\}) = \\{x \\in A : f(x) = y\\}$ can have $0, 1$, or many points.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f = g",
        "meaning": "$\\text{Dom}(f) = \\text{Dom}(g)$, same codomain convention, AND $f(x) = g(x)$ for every $x$ in the domain.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Log-Root Combined Guard: For $\\frac{1}{\\sqrt{g(x)}}$ immediately write strict inequality $g(x) > 0$ (combining $g \\ge 0$ and $g \\neq 0$ in one step).",
    "commonTrap": "Claiming $f(x) = \\ln(x^2)$ and $g(x) = 2\\ln x$ are equal functions. Correction: Dom$(f) = \\mathbb{R}\\setminus\\{0\\}$ whereas Dom$(g) = (0, \\infty)$, so $f \\neq g$!",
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
    "moduleId": 9,
    "category": "Functions, Domain, Codomain and Range",
    "title": "Rational Quadratic Discriminant Method for Range",
    "latex": "y = \\frac{ax^2+bx+c}{px^2+qx+r} \\implies (py-a)x^2 + (qy-b)x + (ry-c) = 0,\\; \\Delta \\ge 0",
    "description": "A function $f: A \\to B$ is a specialized relation assigning every element in Domain $A$ to a UNIQUE image in Codomain $B$. Natural domain hunting intersects every algebraic guard simultaneously, while range calculation tracks attainable outputs.",
    "variables": [
      {
        "symbol": "f: A \\to B",
        "meaning": "Relation $f \\subseteq A \\times B$ where every $x \\in A$ has ONE and ONLY ONE $y \\in B$ with $(x, y) \\in f$ ($y = f(x)$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(x),\\; f^{-1}(S)",
        "meaning": "$y = f(x)$ is the unique image of $x$; preimage $f^{-1}(\\{y\\}) = \\{x \\in A : f(x) = y\\}$ can have $0, 1$, or many points.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f = g",
        "meaning": "$\\text{Dom}(f) = \\text{Dom}(g)$, same codomain convention, AND $f(x) = g(x)$ for every $x$ in the domain.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Must also separately check the special value y = a/p where leading coefficient vanishes!"
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Log-Root Combined Guard: For $\\frac{1}{\\sqrt{g(x)}}$ immediately write strict inequality $g(x) > 0$ (combining $g \\ge 0$ and $g \\neq 0$ in one step).",
    "commonTrap": "Missing the leading-coefficient collapse in rational discriminant range problems. Correction: In $y = \\frac{x^2}{x^2+1}$, setting $(y-1)x^2 + y = 0$ assumes $y \\neq 1$; check $y = 1$ manually ($0\\cdot x^2 + 1 = 0$ impossible $\\implies 1$ is excluded, range $[0, 1)$).",
    "crossRefs": [
      "Module 9",
      "Formula 25",
      "Formula 27"
    ],
    "isHighYield": false
  },
  {
    "id": "f-27",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Types of Functions",
    "title": "Finite Function Counting Formulas (|A| = m, |B| = n)",
    "latex": "\\text{Total} = n^m, \\qquad \\text{One-One} = \\frac{n!}{(n-m)!} \\; (n \\ge m), \\qquad \\text{Bijective} = n! \\; (m = n)",
    "description": "Injectivity (1-1), surjectivity (onto), parity (even/odd), periodicity, and monotonicity govern invertibility and equation solving. Crucially, whether a function is injective or surjective depends heavily on its declared domain and codomain.",
    "variables": [
      {
        "symbol": "f(x_1)=f(x_2)\\implies x_1=x_2",
        "meaning": "Distinct inputs produce distinct outputs. Not injective $\\implies$ Many-One.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Range}(f) = \\text{Codomain}(f)",
        "meaning": "Every codomain element has at least one preimage. Strict subset $\\text{Range} \\subsetneq \\text{Codomain} \\implies$ Into.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "1\\text{-}1 \\text{ and Onto}",
        "meaning": "Perfect pairing between Domain and Codomain; exact condition for two-sided invertibility.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "If m > n, One-One count = 0 (Pigeonhole Principle). If m ≠ n, Bijective count = 0."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Fast Finite Injection Check: With $m$ domain elements and $n$ codomain elements: if $m > n$, injectivity is IMPOSSIBLE; if $m < n$, surjectivity is IMPOSSIBLE.",
    "commonTrap": "Assuming every constant function has a fundamental period. Correction: Every $T > 0$ satisfies $c = c$, so a constant function is periodic with **NO smallest positive (fundamental) period**.",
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
    "category": "Types of Functions",
    "title": "Advanced: Onto Function Count (PIE)",
    "latex": "N_{\\text{onto}}(A \\to B) = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k} (n - k)^m \\qquad (m \\ge n)",
    "description": "Injectivity (1-1), surjectivity (onto), parity (even/odd), periodicity, and monotonicity govern invertibility and equation solving. Crucially, whether a function is injective or surjective depends heavily on its declared domain and codomain.",
    "variables": [
      {
        "symbol": "f(x_1)=f(x_2)\\implies x_1=x_2",
        "meaning": "Distinct inputs produce distinct outputs. Not injective $\\implies$ Many-One.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Range}(f) = \\text{Codomain}(f)",
        "meaning": "Every codomain element has at least one preimage. Strict subset $\\text{Range} \\subsetneq \\text{Codomain} \\implies$ Into.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "1\\text{-}1 \\text{ and Onto}",
        "meaning": "Perfect pairing between Domain and Codomain; exact condition for two-sided invertibility.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "If m < n, Onto count = 0; supplementary competitive IAT counting formula."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Fast Finite Injection Check: With $m$ domain elements and $n$ codomain elements: if $m > n$, injectivity is IMPOSSIBLE; if $m < n$, surjectivity is IMPOSSIBLE.",
    "commonTrap": "Saying $f(x) = x^2$ is unconditionally \"many-one and into\". Correction: With domain/codomain $\\mathbb{R} \\to \\mathbb{R}$, yes; but $f: [0,\\infty) \\to [0,\\infty)$ IS **bijective**! Domain & codomain matter.",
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
    "moduleId": 11,
    "category": "Composition and Inverse of Functions",
    "title": "Composition Associativity & Non-Commutativity",
    "latex": "(f \\circ g) \\circ h = f \\circ (g \\circ h), \\qquad \\text{generally } f \\circ g \\neq g \\circ f",
    "description": "Order matters: inner function acts FIRST on x.",
    "variables": [
      {
        "symbol": "(f \\circ g)(x) = f(g(x))",
        "meaning": "Apply $g$ first, then feed $g(x)$ into $f$. Requires $\\text{Range}(g) \\subseteq \\text{Dom}(f)$ (or restrict domain to ${x\\in D_g : g(x)\\in D_f}$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f^{-1}: B \\to A",
        "meaning": "Exists iff $f: A \\to B$ is bijective; defined by $f^{-1}(y) = x \\iff f(x) = y$. Domain and Range interchange.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Three-Step Inverse Solver: Write $y = f(x) \\to$ solve algebraically for $x$ in terms of $y$ (picking the branch matching the restricted domain!) $\\to$ swap $x$ and $y$.",
    "commonTrap": "Assuming $\\text{Dom}(f \\circ g) = \\text{Dom}(g)$. Correction: If $g(x) = x - 3$ ($\\text{Dom}=\\mathbb{R}$) and $f(u) = \\sqrt{u}$, then $f(g(x)) = \\sqrt{x-3}$ has smaller domain $[3, \\infty)$.",
    "crossRefs": [
      "Module 11",
      "Formula 28",
      "Formula 30"
    ],
    "isHighYield": true
  },
  {
    "id": "f-30",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Composition and Inverse of Functions",
    "title": "Inverse Identities",
    "latex": "f^{-1} \\circ f = I_A, \\qquad f \\circ f^{-1} = I_B, \\qquad (f^{-1})^{-1} = f",
    "description": "Composition chains functions sequentially ($f(g(x))$) whenever the inner outputs land inside the outer domain, while an inverse $f^{-1}$ reverses the mapping arrow cleanly iff $f$ is bijective—reflecting the graph across $y = x$.",
    "variables": [
      {
        "symbol": "(f \\circ g)(x) = f(g(x))",
        "meaning": "Apply $g$ first, then feed $g(x)$ into $f$. Requires $\\text{Range}(g) \\subseteq \\text{Dom}(f)$ (or restrict domain to ${x\\in D_g : g(x)\\in D_f}$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f^{-1}: B \\to A",
        "meaning": "Exists iff $f: A \\to B$ is bijective; defined by $f^{-1}(y) = x \\iff f(x) = y$. Domain and Range interchange.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid when f: A → B is bijective."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Three-Step Inverse Solver: Write $y = f(x) \\to$ solve algebraically for $x$ in terms of $y$ (picking the branch matching the restricted domain!) $\\to$ swap $x$ and $y$.",
    "commonTrap": "Confusing inverse function $f^{-1}(x)$ with reciprocal $[f(x)]^{-1} = \\frac{1}{f(x)}$. Correction: In function notation, superscript $-1$ means compositional inverse, NOT multiplicative reciprocal.",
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
    "category": "Composition and Inverse of Functions",
    "title": "Shoes-and-Socks Reversal Law",
    "latex": "(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}",
    "description": "Composition chains functions sequentially ($f(g(x))$) whenever the inner outputs land inside the outer domain, while an inverse $f^{-1}$ reverses the mapping arrow cleanly iff $f$ is bijective—reflecting the graph across $y = x$.",
    "variables": [
      {
        "symbol": "(f \\circ g)(x) = f(g(x))",
        "meaning": "Apply $g$ first, then feed $g(x)$ into $f$. Requires $\\text{Range}(g) \\subseteq \\text{Dom}(f)$ (or restrict domain to ${x\\in D_g : g(x)\\in D_f}$).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f^{-1}: B \\to A",
        "meaning": "Exists iff $f: A \\to B$ is bijective; defined by $f^{-1}(y) = x \\iff f(x) = y$. Domain and Range interchange.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "When f and g are suitably invertible; order reverses upon inversion."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Three-Step Inverse Solver: Write $y = f(x) \\to$ solve algebraically for $x$ in terms of $y$ (picking the branch matching the restricted domain!) $\\to$ swap $x$ and $y$.",
    "commonTrap": "Assuming $\\text{Dom}(f \\circ g) = \\text{Dom}(g)$. Correction: If $g(x) = x - 3$ ($\\text{Dom}=\\mathbb{R}$) and $f(u) = \\sqrt{u}$, then $f(g(x)) = \\sqrt{x-3}$ has smaller domain $[3, \\infty)$.",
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
    "moduleId": 12,
    "category": "Algebra of Real-Valued Functions",
    "title": "Pointwise Sum, Difference, Product & Scalar Multiple",
    "latex": "\\begin{aligned} (f \\pm g)(x) &= f(x) \\pm g(x), & \\text{Dom} &= D_f \\cap D_g \\\\ (fg)(x) &= f(x)g(x), & \\text{Dom} &= D_f \\cap D_g \\\\ (kf)(x) &= k \\cdot f(x), & \\text{Dom} &= D_f \\end{aligned}",
    "description": "Pointwise arithmetic ($f \\pm g, fg, f/g, kf, |f|$) combines real functions only over the intersection of their domains, with quotient rules further puncturing out every zero of the denominator.",
    "variables": [
      {
        "symbol": "f: D \\to \\mathbb{R}",
        "meaning": "Real-valued if codomain $\\subseteq \\mathbb{R}$; Real function if BOTH domain and codomain $\\subseteq \\mathbb{R}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Domain Before Cancellation: ALWAYS record excluded points ($g(x) = 0$, inner radical $< 0$) BEFORE factoring or simplifying algebraic fractions.",
    "commonTrap": "Multiplying $\\sqrt{x - 1}\\cdot\\sqrt{x - 2} = \\sqrt{(x-1)(x-2)}$ blindly. Correction: RHS is defined on $(-\\infty, 1] \\cup [2, \\infty)$, while LHS requires BOTH $x\\ge 1$ and $x\\ge 2 \\implies [2, \\infty)$ only!",
    "crossRefs": [
      "Module 12",
      "Formula 31",
      "Formula 33"
    ],
    "isHighYield": false
  },
  {
    "id": "f-33",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Algebra of Real-Valued Functions",
    "title": "Quotient & Absolute Value of a Function",
    "latex": "\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)} \\; (g(x)\\neq 0), \\quad |f|(x) = |f(x)|",
    "description": "Pointwise arithmetic ($f \\pm g, fg, f/g, kf, |f|$) combines real functions only over the intersection of their domains, with quotient rules further puncturing out every zero of the denominator.",
    "variables": [
      {
        "symbol": "f: D \\to \\mathbb{R}",
        "meaning": "Real-valued if codomain $\\subseteq \\mathbb{R}$; Real function if BOTH domain and codomain $\\subseteq \\mathbb{R}$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Dom(f/g) = (D_f ∩ D_g) \\ {x : g(x) = 0}; Dom(|f|) = D_f."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Domain Before Cancellation: ALWAYS record excluded points ($g(x) = 0$, inner radical $< 0$) BEFORE factoring or simplifying algebraic fractions.",
    "commonTrap": "Multiplying $\\sqrt{x - 1}\\cdot\\sqrt{x - 2} = \\sqrt{(x-1)(x-2)}$ blindly. Correction: RHS is defined on $(-\\infty, 1] \\cup [2, \\infty)$, while LHS requires BOTH $x\\ge 1$ and $x\\ge 2 \\implies [2, \\infty)$ only!",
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
    "moduleId": 13,
    "category": "Standard Real-Valued Functions and Graphs",
    "title": "Fundamental Floor-Fractional Identity",
    "latex": "x = \\lfloor x \\rfloor + \\{x\\}, \\qquad \\lfloor x \\rfloor \\le x < \\lfloor x \\rfloor + 1, \\qquad 0 \\le \\{x\\} < 1",
    "description": "Splits every real number into its integer floor (rounded down) and non-negative remainder.",
    "variables": [
      {
        "symbol": "|x|",
        "meaning": "$|x - a|$ measures exact Euclidean distance between $x$ and $a$ on $\\mathbb{R}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{sgn}(x)",
        "meaning": "$1$ if $x>0$, $0$ if $x=0$, $-1$ if $x<0$. Equivalent to $|x|/x$ away from $0$, with $\\operatorname{sgn}(0)=0$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\lfloor x \\rfloor, \\; \\{x\\}",
        "meaning": "$\\lfloor x \\rfloor =$ greatest integer $\\le x$; $\\{x\\} = x - \\lfloor x \\rfloor \\in [0, 1)$, periodic with period $1$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign-Splitting |x - a| Sums: Min value of $|x - a_1| + |x - a_2| + \\dots + |x - a_k|$ (for sorted $a_i$) occurs at the **median** of ${a_1, \\dots, a_k}$!",
    "commonTrap": "Simplifying $\\sqrt{x^2} = x$. Correction: Always $\\sqrt{x^2} = |x|$ ($= -x$ when $x < 0$).",
    "crossRefs": [
      "Module 13",
      "Formula 33",
      "Formula 35"
    ],
    "isHighYield": false
  },
  {
    "id": "f-35",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Standard Real-Valued Functions and Graphs",
    "title": "Negative Argument Floor & Mirror Identities",
    "latex": "\\lfloor -x \\rfloor = \\begin{cases} -\\lfloor x \\rfloor, & x \\in \\mathbb{Z} \\\\ -\\lfloor x \\rfloor - 1, & x \\notin \\mathbb{Z} \\end{cases}, \\qquad \\{ -x \\} = 1 - \\{x\\} \\; (x \\notin \\mathbb{Z})",
    "description": "Explains why ⌊−1.2⌋ = −2 and {−1.2} = 0.8.",
    "variables": [
      {
        "symbol": "|x|",
        "meaning": "$|x - a|$ measures exact Euclidean distance between $x$ and $a$ on $\\mathbb{R}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{sgn}(x)",
        "meaning": "$1$ if $x>0$, $0$ if $x=0$, $-1$ if $x<0$. Equivalent to $|x|/x$ away from $0$, with $\\operatorname{sgn}(0)=0$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\lfloor x \\rfloor, \\; \\{x\\}",
        "meaning": "$\\lfloor x \\rfloor =$ greatest integer $\\le x$; $\\{x\\} = x - \\lfloor x \\rfloor \\in [0, 1)$, periodic with period $1$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign-Splitting |x - a| Sums: Min value of $|x - a_1| + |x - a_2| + \\dots + |x - a_k|$ (for sorted $a_i$) occurs at the **median** of ${a_1, \\dots, a_k}$!",
    "commonTrap": "Joining branches of $1/x$, $\\operatorname{sgn}(x)$, or $\\lfloor x \\rfloor$ across jump/infinite discontinuities. Correction: Mark excluded jumps with hollow circles ($\\circ$) and asymptotes with dashed lines.",
    "crossRefs": [
      "Module 13",
      "Formula 34",
      "Formula 36"
    ],
    "isHighYield": true
  },
  {
    "id": "f-36",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Standard Real-Valued Functions and Graphs",
    "title": "Modulus Inequalities & Square-Root Bridge",
    "latex": "\\sqrt{x^2} = |x|, \\qquad |x - a| < r \\iff a - r < x < a + r \\; (r > 0)",
    "description": "Center-radius interpretation solves 1D absolute value inequalities in seconds.",
    "variables": [
      {
        "symbol": "|x|",
        "meaning": "$|x - a|$ measures exact Euclidean distance between $x$ and $a$ on $\\mathbb{R}$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\operatorname{sgn}(x)",
        "meaning": "$1$ if $x>0$, $0$ if $x=0$, $-1$ if $x<0$. Equivalent to $|x|/x$ away from $0$, with $\\operatorname{sgn}(0)=0$.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\lfloor x \\rfloor, \\; \\{x\\}",
        "meaning": "$\\lfloor x \\rfloor =$ greatest integer $\\le x$; $\\{x\\} = x - \\lfloor x \\rfloor \\in [0, 1)$, periodic with period $1$.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign-Splitting |x - a| Sums: Min value of $|x - a_1| + |x - a_2| + \\dots + |x - a_k|$ (for sorted $a_i$) occurs at the **median** of ${a_1, \\dots, a_k}$!",
    "commonTrap": "Writing $\\lfloor -1.2 \\rfloor = -1$ or $\\{-1.2\\} = -0.2$. Correction: $\\lfloor -1.2 \\rfloor = -2$ and $\\{-1.2\\} = 0.8 \\in [0, 1)$.",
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
    "moduleId": 14,
    "category": "Graph Transformations and Domain-Range Shortcuts",
    "title": "General Affine Graph Transformation",
    "latex": "y = a\\,f\\big(b(x - h)\\big) + k \\qquad (a \\neq 0,\\; b \\neq 0)",
    "description": "Scale x by 1/|b| (reflect across y-axis if b < 0), shift right by h, scale y by |a| (reflect across x-axis if a < 0), shift up by k.",
    "variables": [
      {
        "symbol": "a f(bx - h) + k",
        "meaning": "Outer parameters ($a, k, |\\cdot|$ outside) transform outputs vertically; inner parameters ($b, h, |\\cdot|$ inside) act horizontally in reverse algebra direction.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Root-Counting by Curve Intersection: Rewrite an equation $f(|x|) = k$ or $|x^2 - 4| = mx + c$ as intersection of a transformed standard curve with a line—count exact crossings visually without casework errors!",
    "commonTrap": "Reading $f(2x - 6)$ as shifted right by $6$. Correction: Factor out $2$: $f(2(x - 3))$ moves right by **$3$**, not $6$ (set inner argument $= 0$).",
    "crossRefs": [
      "Module 14",
      "Formula 36",
      "Formula 38"
    ],
    "isHighYield": true
  },
  {
    "id": "f-38",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Graph Transformations and Domain-Range Shortcuts",
    "title": "Modulus Fold Rules",
    "latex": "y = |f(x)|: \\text{ reflect } f(x)<0 \\text{ over } x\\text{-axis}; \\qquad y = f(|x|): \\text{ copy } x\\ge 0 \\text{ across } y\\text{-axis}",
    "description": "Every complicated curve built from a standard template decomposes into horizontal/vertical shifts, scalings, axis reflections, and modulus folds. Knowing which changes act on $x$ (horizontally, often counter-intuitively inverted) vs on $y$ (vertically, directly) gives instant domain, range, and solution counts.",
    "variables": [
      {
        "symbol": "a f(bx - h) + k",
        "meaning": "Outer parameters ($a, k, |\\cdot|$ outside) transform outputs vertically; inner parameters ($b, h, |\\cdot|$ inside) act horizontally in reverse algebra direction.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "f(|x|) is ALWAYS an even function; |f(x)| always has Range ⊆ [0, ∞)."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Root-Counting by Curve Intersection: Rewrite an equation $f(|x|) = k$ or $|x^2 - 4| = mx + c$ as intersection of a transformed standard curve with a line—count exact crossings visually without casework errors!",
    "commonTrap": "Saying $y = f(2x)$ stretches the graph horizontally by factor $2$. Correction: It **compresses** horizontally by factor $1/2$ because reaching the same $f(u)$ now needs half the $x$-value.",
    "crossRefs": [
      "Module 14",
      "Formula 37",
      "Formula 39"
    ],
    "isHighYield": false
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Sets and Logic",
    "severity": "critical",
    "title": "Equating ∅ with 0 or ∅",
    "description": "Equating ∅ with {0} or {∅}.",
    "wrongAssumption": "Equating ∅ with {0} or {∅}.",
    "correctRule": "n(∅) = 0, while n({0}) = n({∅}) = 1.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Equating ∅ with {0} or {∅}.."
  },
  {
    "id": "trap-02",
    "category": "Sets and Logic",
    "severity": "high",
    "title": "Confusing x ∈ A with x ⊆ A",
    "description": "Confusing x ∈ A with x ⊆ A.",
    "wrongAssumption": "Confusing x ∈ A with x ⊆ A.",
    "correctRule": "∈ denotes element membership; ⊆ denotes subset inclusion between sets.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Confusing x ∈ A with x ⊆ A.."
  },
  {
    "id": "trap-03",
    "category": "Sets and Logic",
    "severity": "medium",
    "title": "Including 0 in natural numbers ℕ",
    "description": "Including 0 in natural numbers ℕ.",
    "wrongAssumption": "Including 0 in natural numbers ℕ.",
    "correctRule": "NCERT/IAT defines ℕ = {1, 2, 3, …}; Whole numbers 𝕎 = {0, 1, 2, …}.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Including 0 in natural numbers ℕ.."
  },
  {
    "id": "trap-04",
    "category": "Sets and Logic",
    "severity": "critical",
    "title": "Counting duplicate entries inside roster braces",
    "description": "Counting duplicate entries inside roster braces.",
    "wrongAssumption": "Counting duplicate entries inside roster braces.",
    "correctRule": "{a, a, b} = {a, b} has cardinality 2, not 3.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Counting duplicate entries inside roster braces.."
  },
  {
    "id": "trap-05",
    "category": "Sets and Logic",
    "severity": "high",
    "title": "Applying 2ⁿ − 2 non-empty proper subsets formula when n = 0",
    "description": "Applying 2ⁿ − 2 non-empty proper subsets formula when n = 0.",
    "wrongAssumption": "Applying 2ⁿ − 2 non-empty proper subsets formula when n = 0.",
    "correctRule": "Formula 2ⁿ − 2 requires n ≥ 1; for ∅, count is 0.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Applying 2ⁿ − 2 non-empty proper subsets formula when n = 0.."
  },
  {
    "id": "trap-06",
    "category": "Sets and Logic",
    "severity": "medium",
    "title": "Assuming 𝒫(A) ∪ 𝒫(B) = 𝒫(A ∪ B)",
    "description": "Assuming 𝒫(A) ∪ 𝒫(B) = 𝒫(A ∪ B).",
    "wrongAssumption": "Assuming 𝒫(A) ∪ 𝒫(B) = 𝒫(A ∪ B).",
    "correctRule": "Only holds if A ⊆ B or B ⊆ A (equality fails whenever elements come from both A\\B and B\\A).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming 𝒫(A) ∪ 𝒫(B) = 𝒫(A ∪ B).."
  },
  {
    "id": "trap-07",
    "category": "Sets and Logic",
    "severity": "critical",
    "title": "Enclosing +∞ or −∞ in square brackets [ ]",
    "description": "Enclosing +∞ or −∞ in square brackets [ ].",
    "wrongAssumption": "Enclosing +∞ or −∞ in square brackets [ ].",
    "correctRule": "Infinity is never a real number; always use open parentheses (-∞, ∞).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Enclosing +∞ or −∞ in square brackets [ ].."
  },
  {
    "id": "trap-08",
    "category": "Sets and Logic",
    "severity": "high",
    "title": "Assuming intersection of two intervals cannot be a single point",
    "description": "Assuming intersection of two intervals cannot be a single point.",
    "wrongAssumption": "Assuming intersection of two intervals cannot be a single point.",
    "correctRule": "[1, 3] ∩ [3, 5] = {3}, a closed singleton.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming intersection of two intervals cannot be a single point.."
  },
  {
    "id": "trap-09",
    "category": "Sets and Logic",
    "severity": "medium",
    "title": "Forgetting to flip ∪ and ∩ under De Morgan’s complement",
    "description": "Forgetting to flip ∪ and ∩ under De Morgan’s complement.",
    "wrongAssumption": "Forgetting to flip ∪ and ∩ under De Morgan’s complement.",
    "correctRule": "(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ and (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Forgetting to flip ∪ and ∩ under De Morgan’s complement.."
  },
  {
    "id": "trap-10",
    "category": "Sets and Logic",
    "severity": "critical",
    "title": "Assuming A − B = B − A or A − (B − C) = (A − B) − C",
    "description": "Assuming A − B = B − A or A − (B − C) = (A − B) − C.",
    "wrongAssumption": "Assuming A − B = B − A or A − (B − C) = (A − B) − C.",
    "correctRule": "Set difference is neither commutative nor associative.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming A − B = B − A or A − (B − C) = (A − B) − C.."
  },
  {
    "id": "trap-11",
    "category": "Sets and Logic",
    "severity": "high",
    "title": "Cancelling A from A ∪ B = A ∪ C to infer B = C",
    "description": "Cancelling A from A ∪ B = A ∪ C to infer B = C.",
    "wrongAssumption": "Cancelling A from A ∪ B = A ∪ C to infer B = C.",
    "correctRule": "Needs BOTH A ∪ B = A ∪ C AND A ∩ B = A ∩ C.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Cancelling A from A ∪ B = A ∪ C to infer B = C.."
  },
  {
    "id": "trap-12",
    "category": "Sets and Logic",
    "severity": "medium",
    "title": "Reading \"A and B\" in Venn word problems as \"ONLY A and B\"",
    "description": "Reading \"A and B\" in Venn word problems as \"ONLY A and B\".",
    "wrongAssumption": "Reading \"A and B\" in Venn word problems as \"ONLY A and B\".",
    "correctRule": "\"A and B\" is n(A ∩ B), which still contains n(A ∩ B ∩ C).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Reading \"A and B\" in Venn word problems as \"ONLY A and B\".."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "Write A = x in mathbbZ : x^2 < 5 and B = x in mathbbN : x^2 < 5 in roster form",
    "module": "Sets and Their Representation",
    "given": "Write $A = \\{x \\in \\mathbb{Z} : x^2 < 5\\}$ and $B = \\{x \\in \\mathbb{N} : x^2 < 5\\}$ in roster form.",
    "formula": "Changing the universe from $\\mathbb{Z}$ to $\\mathbb{N}$ drops negative roots and zero.",
    "calculation": "For $A$, integers satisfying $x^2 < 5$ are $-2, -1, 0, 1, 2$, so $A = \\{-2, -1, 0, 1, 2\\}$. -> For $B$, convention $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ gives only $1, 2$, so $B = \\{1, 2\\}$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Changing the universe from $\\mathbb{Z}$ to $\\mathbb{N}$ drops negative roots and zero."
  },
  {
    "id": "test-02",
    "title": "Find the number of subsets of A = 1, 2, 3, 4, 5 containing 1 and 2 but excluding 5",
    "module": "Types of Sets, Subsets and Power Sets",
    "given": "Find the number of subsets of $A = \\{1, 2, 3, 4, 5\\}$ containing $1$ and $2$ but excluding $5$.",
    "formula": "Any element forced IN or forced OUT removes 1 from the exponent of $2$.",
    "calculation": "Choices for $1, 2, 5$ are locked (only $1$ way each). -> Remaining $5 - 3 = 2$ elements ($3$ and $4$) each have $2$ binary choices $\\implies 2^2 = 4$ subsets.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Any element forced IN or forced OUT removes 1 from the exponent of $2$."
  },
  {
    "id": "test-03",
    "title": "Compute ([1, 5) cap (2, 7])^c in mathbbR",
    "module": "Intervals on the Real Line",
    "given": "Compute $([1, 5) \\cap (2, 7])^c$ in $\\mathbb{R}$.",
    "formula": "Overlap uses max of left bounds & min of right bounds; strictness always beats non-strictness in $\\cap$.",
    "calculation": "Intersection takes the stricter bounds: $(2, 5)$. -> Complement reverses endpoints: $(-\\infty, 2] \\cup [5, \\infty)$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Overlap uses max of left bounds & min of right bounds; strictness always beats non-strictness in $\\cap$."
  },
  {
    "id": "test-04",
    "title": "Simplify [A cup (A cap B)^c] cap B",
    "module": "Set Operations and Algebra of Sets",
    "given": "Simplify $[A \\cup (A \\cap B)^c] \\cap B$.",
    "formula": "Replace set differences & complements using $A - B = A \\cap B^c$ and De Morgan first.",
    "calculation": "Apply De Morgan: $(A \\cap B)^c = A^c \\cup B^c$. -> Group $A \\cup A^c = U$, so $A \\cup A^c \\cup B^c = U$. -> Then $U \\cap B = B$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Replace set differences & complements using $A - B = A \\cap B^c$ and De Morgan first."
  },
  {
    "id": "test-05",
    "title": "In 100 students: 50 take Math (M), 45 take Physics (P), 20 take both",
    "module": "Venn Diagrams and Cardinality",
    "given": "In $100$ students: $50$ take Math ($M$), $45$ take Physics ($P$), $20$ take both. Find how many take ONLY Math and how many take NEITHER.",
    "formula": "Writing atomic counts directly inside circles eliminates formula confusion.",
    "calculation": "Fill inside-out: center $n(M \\cap P) = 20$. -> Only Math $= 50 - 20 = 30$; Only Physics $= 45 - 20 = 25$. -> Union $= 30 + 20 + 25 = 75 \\implies$ Neither $= 100 - 75 = 25$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Writing atomic counts directly inside circles eliminates formula confusion."
  },
  {
    "id": "test-06",
    "title": "If A and B share 3 common elements, how many elements belong to (A times B) cap (B times A)?",
    "module": "Ordered Pairs and Cartesian Products",
    "given": "If $A$ and $B$ share $3$ common elements, how many elements belong to $(A \\times B) \\cap (B \\times A)$?",
    "formula": "Never enumerate $A \\times B$ manually when $(A\\cap C)\\times(B\\cap D)$ applies.",
    "calculation": "Use $(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A)$. -> Size $= n(A \\cap B) \\times n(B \\cap A) = 3 \\times 3 = 9$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Never enumerate $A \\times B$ manually when $(A\\cap C)\\times(B\\cap D)$ applies."
  },
  {
    "id": "test-07",
    "title": "Check R = (1, 1), (2, 2), (3, 3) on A = 1, 2, 3 for symmetry and antisymmetry",
    "module": "Relations and Their Types",
    "given": "Check $R = \\{(1, 1), (2, 2), (3, 3)\\}$ on $A = \\{1, 2, 3\\}$ for symmetry and antisymmetry.",
    "formula": "Symmetric and antisymmetric are NOT opposites; diagonal subsets satisfy both.",
    "calculation": "Symmetric: no off-diagonal $(a,b)$ exists, and $(a,a)$ matches itself $\\implies$ Symmetric. -> Antisymmetric: whenever $(a,b)\\in R$ and $(b,a)\\in R$, we indeed have $a = b \\implies$ Antisymmetric.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Symmetric and antisymmetric are NOT opposites; diagonal subsets satisfy both."
  },
  {
    "id": "test-08",
    "title": "What is the smallest equivalence relation on A = 1, 2, 3 containing (1, 2)?",
    "module": "Equivalence Relations",
    "given": "What is the smallest equivalence relation on $A = \\{1, 2, 3\\}$ containing $(1, 2)$?",
    "formula": "Close by partitioning the set into the coarsest independent blocks forced by given pairs.",
    "calculation": "Must include diagonal: $(1,1), (2,2), (3,3)$. -> Must close $(1,2)$ symmetrically: add $(2,1)$. Now ${1,2}$ and ${3}$ are classes $\\implies 5$ pairs.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Close by partitioning the set into the coarsest independent blocks forced by given pairs."
  },
  {
    "id": "test-09",
    "title": "Find the domain of f(x) = sqrtx - 1 + sqrt5 - x",
    "module": "Functions, Domain, Codomain and Range",
    "given": "Find the domain of $f(x) = \\sqrt{x - 1} + \\sqrt{5 - x}$.",
    "formula": "Sum of two radicals must satisfy both radicands simultaneously.",
    "calculation": "First root requires $x - 1 \\ge 0 \\implies x \\ge 1$. -> Second root requires $5 - x \\ge 0 \\implies x \\le 5$. -> Intersection gives $[1, 5]$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Sum of two radicals must satisfy both radicands simultaneously."
  },
  {
    "id": "test-10",
    "title": "Find the number of onto functions from A = 1, 2, 3, 4 (m=4) onto B = a, b (n=2)",
    "module": "Types of Functions",
    "given": "Find the number of onto functions from $A = \\{1, 2, 3, 4\\}$ ($m=4$) onto $B = \\{a, b\\}$ ($n=2$).",
    "formula": "For $n=2$, Onto count is simply $2^m - 2$ directly from PIE.",
    "calculation": "Total functions $= 2^4 = 16$. -> Subtract non-onto functions where every input goes to all-$a$ ($1$) or all-$b$ ($1$): $16 - 2 = 14$.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "For $n=2$, Onto count is simply $2^m - 2$ directly from PIE."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Standard Set Symbols & Number Systems",
    "subtitle": "Rigorous reference properties and classifications in Sets and Their Representation",
    "headers": [
      "Symbol",
      "Meaning / Definition",
      "Example / Convention"
    ],
    "rows": [
      [
        "\\in, \\; \\notin",
        "Belongs to / does not belong to",
        "3 \\in \\mathbb{N},\\; -1 \\notin \\mathbb{N}"
      ],
      [
        ": \\text{ or } \\mid",
        "Such that (in set-builder form)",
        "\\{x : x^2 = 4\\} = \\{-2, 2\\}"
      ],
      [
        "\\mathbb{N}, \\; \\mathbb{W}",
        "Natural numbers & Whole numbers",
        "\\mathbb{N} = \\{1,2,3,\\dots\\},\\; \\mathbb{W} = \\{0\\} \\cup \\mathbb{N}"
      ],
      [
        "\\mathbb{Z}, \\; \\mathbb{Q}",
        "Integers & Rationals",
        "\\mathbb{Z}^+ = \\mathbb{N};\\; \\pi \\notin \\mathbb{Q}"
      ],
      [
        "\\mathbb{R}, \\; \\mathbb{C}",
        "Real & Complex numbers",
        "\\mathbb{R} = \\mathbb{Q} \\cup (\\mathbb{R}\\setminus\\mathbb{Q})"
      ],
      [
        "\\emptyset \\text{ or } \\{\\}",
        "Empty / Null set (cardinality 0)",
        "\\{x \\in \\mathbb{R} : x^2 = -1\\} = \\emptyset"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t02",
    "title": "T02: Membership (∈) vs Subset (⊆) Decision Matrix",
    "subtitle": "Rigorous reference properties and classifications in Types of Sets, Subsets and Power Sets",
    "headers": [
      "Notation",
      "Left-Side Type",
      "Right-Side Type",
      "Test for A = {1, {2}}"
    ],
    "rows": [
      [
        "x \\in A",
        "Element / Member",
        "Set",
        "1 \\in A \\text{ (True)},\\; \\{2\\} \\in A \\text{ (True)}"
      ],
      [
        "S \\subseteq A",
        "Set",
        "Set",
        "\\{1\\} \\subseteq A \\text{ (True)},\\; \\{2\\} \\subseteq A \\text{ (False)}"
      ],
      [
        "S \\subsetneq A",
        "Strict smaller set",
        "Superset",
        "\\emptyset \\subsetneq A,\\; \\{\\{2\\}\\} \\subsetneq A"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t03",
    "title": "T03: Simultaneous Interval Notation Reference",
    "subtitle": "Rigorous reference properties and classifications in Intervals on the Real Line",
    "headers": [
      "Type",
      "Interval",
      "Inequality",
      "Set-Builder Form"
    ],
    "rows": [
      [
        "Open",
        "(a, b)",
        "a < x < b",
        "\\{x \\in \\mathbb{R} : a < x < b\\}"
      ],
      [
        "Closed",
        "[a, b]",
        "a \\le x \\le b",
        "\\{x \\in \\mathbb{R} : a \\le x \\le b\\}"
      ],
      [
        "Left-Closed",
        "[a, b)",
        "a \\le x < b",
        "\\{x \\in \\mathbb{R} : a \\le x < b\\}"
      ],
      [
        "Unbounded Right",
        "[a, \\infty)",
        "x \\ge a",
        "\\{x \\in \\mathbb{R} : x \\ge a\\}"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t04",
    "title": "T04: Complete Algebra of Sets Formula Table",
    "subtitle": "Rigorous reference properties and classifications in Set Operations and Algebra of Sets",
    "headers": [
      "Law Name",
      "Identity",
      "Meaning",
      "Common Mistake"
    ],
    "rows": [
      [
        "Commutative",
        "A\\cup B = B\\cup A,\\; A\\cap B = B\\cap A",
        "Order does not matter",
        "Assuming A - B = B - A"
      ],
      [
        "Associative",
        "(A\\cup B)\\cup C = A\\cup(B\\cup C)",
        "Grouping invariance for ∪, ∩, Δ",
        "Assuming A - (B - C) = (A - B) - C"
      ],
      [
        "Idempotent",
        "A \\cup A = A,\\; A \\cap A = A",
        "Repeated set collapses",
        "Treating like 2A or A²"
      ],
      [
        "Identity",
        "A \\cup \\emptyset = A,\\; A \\cap U = A",
        "∅ identities ∪; U identities ∩",
        "Swapping ∅ and U"
      ],
      [
        "Domination",
        "A \\cup U = U,\\; A \\cap \\emptyset = \\emptyset",
        "Universal & empty absorbers",
        "Confusing with identity law"
      ],
      [
        "Complement",
        "A \\cup A^c = U,\\; A \\cap A^c = \\emptyset",
        "Partition of U",
        "Thinking Aᶜ can intersect A"
      ],
      [
        "Double Complement",
        "(A^c)^c = A",
        "Involution",
        "None when careful"
      ],
      [
        "Absorption",
        "A \\cup (A \\cap B) = A,\\; A \\cap (A \\cup B) = A",
        "Outer set absorbs inner nested term",
        "Expanding needlessly"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t05",
    "title": "T05: Three-Set Cardinality Visual Cheat Sheet",
    "subtitle": "Rigorous reference properties and classifications in Venn Diagrams and Cardinality",
    "headers": [
      "Target Phrase",
      "Set Expression",
      "Counting Formula"
    ],
    "rows": [
      [
        "Only A",
        "A \\cap B^c \\cap C^c",
        "n(A) - n(A\\cap B) - n(A\\cap C) + n(A\\cap B\\cap C)"
      ],
      [
        "Exactly 1 set",
        "(A \\text{ only}) \\cup (B \\text{ only}) \\cup (C \\text{ only})",
        "\\sum n(A) - 2\\sum n(A\\cap B) + 3n(A\\cap B\\cap C)"
      ],
      [
        "Exactly 2 sets",
        "\\bigcup (A\\cap B\\cap C^c)",
        "\\sum n(A\\cap B) - 3n(A\\cap B\\cap C)"
      ],
      [
        "At least 1 set",
        "A \\cup B \\cup C",
        "\\sum n(A) - \\sum n(A\\cap B) + n(A\\cap B\\cap C)"
      ],
      [
        "At least 2 sets",
        "(A\\cap B)\\cup(B\\cap C)\\cup(C\\cap A)",
        "\\sum n(A\\cap B) - 2n(A\\cap B\\cap C)"
      ],
      [
        "All 3 sets",
        "A \\cap B \\cap C",
        "n(A\\cap B\\cap C)"
      ],
      [
        "None of the 3",
        "(A \\cup B \\cup C)^c",
        "n(U) - n(A \\cup B \\cup C)"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t06",
    "title": "T06: Relation Types Identification & Counterexample Table",
    "subtitle": "Rigorous reference properties and classifications in Relations and Their Types",
    "headers": [
      "Type",
      "Mathematical Condition",
      "Example on {1,2}",
      "Counterexample / Fast Check"
    ],
    "rows": [
      [
        "Reflexive",
        "(a,a) \\in R \\; \\forall a \\in A",
        "\\{(1,1),(2,2)\\}",
        "Fail if any diagonal M_{ii} = 0"
      ],
      [
        "Symmetric",
        "(a,b)\\in R \\implies (b,a)\\in R",
        "\\{(1,2),(2,1)\\}",
        "Fail: \\{(1,2)\\}; Check M = M^T"
      ],
      [
        "Transitive",
        "(a,b),(b,c)\\in R \\implies (a,c)\\in R",
        "\\{(1,2),(2,3),(1,3)\\}",
        "Fail: \\{(1,2),(2,1)\\} lacking (1,1)"
      ],
      [
        "Antisymmetric",
        "(a,b)\\in R \\land (b,a)\\in R \\implies a=b",
        "\\{(1,1),(1,2)\\}",
        "Fail: distinct pair has BOTH edges"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t07",
    "title": "T07: Equivalence Verification & Single-Property Failures",
    "subtitle": "Rigorous reference properties and classifications in Equivalence Relations",
    "headers": [
      "Relation on Specified Set",
      "Ref?",
      "Sym?",
      "Trans?",
      "Verdict"
    ],
    "rows": [
      [
        "a \\equiv b \\pmod 5 \\text{ on } \\mathbb{Z}",
        "Yes",
        "Yes",
        "Yes",
        "Equivalence Relation (5 classes)"
      ],
      [
        "L_1 \\parallel L_2 \\text{ on coplanar lines}",
        "Yes",
        "Yes",
        "Yes",
        "Equivalence Relation (directions)"
      ],
      [
        "L_1 \\perp L_2 \\text{ on lines}",
        "No",
        "Yes",
        "No",
        "Fails Reflexive & Transitive"
      ],
      [
        "a \\le b \\text{ on } \\mathbb{R}",
        "Yes",
        "No",
        "Yes",
        "Partial Order (Fails Symmetry only)"
      ],
      [
        "|a - b| \\le 1 \\text{ on } \\mathbb{Z}",
        "Yes",
        "Yes",
        "No",
        "Fails Transitivity only: (1,2),(2,3) ⇏ (1,3)"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t08",
    "title": "T08: High-Speed Range Determination Methods",
    "subtitle": "Rigorous reference properties and classifications in Functions, Domain, Codomain and Range",
    "headers": [
      "Function Form",
      "Best Method",
      "Key Idea / Output"
    ],
    "rows": [
      [
        "ax^2 + bx + c",
        "Completing the square",
        "a>0 \\Rightarrow [\\frac{4ac-b^2}{4a}, \\infty);\\; a<0 \\Rightarrow (-\\infty, \\frac{4ac-b^2}{4a}]"
      ],
      [
        "\\frac{P_2(x)}{Q_2(x)}",
        "Quadratic discriminant Δ ≥ 0",
        "Require x \\in \\mathbb{R} \\implies B^2 - 4AC \\ge 0; check leading ratio"
      ],
      [
        "a\\sin x + b\\cos x",
        "Cauchy / R-method",
        "Range is [-\\sqrt{a^2+b^2},\\; \\sqrt{a^2+b^2}]"
      ],
      [
        "x + \\frac{1}{x} \\; (x \\neq 0)",
        "AM ≥ GM inequality",
        "(-\\infty, -2] \\cup [2, \\infty)"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  }
];

export const SEARCH_CHIPS: string[] = [
  "empty set null set phi cardinality zero",
  "power set cardinality 2^n subsets",
  "proper subsets 2^n - 1",
  "De Morgan laws union intersection complement",
  "distributive law set algebra",
  "symmetric difference delta formula",
  "inclusion exclusion principle 2 sets",
  "inclusion exclusion principle 3 sets",
  "cartesian product cardinality |A x B| = mn",
  "total relations 2^(mn)",
  "reflexive relation diagonal elements",
  "symmetric relation aRb implies bRa",
  "transitive relation aRb and bRc implies aRc",
  "equivalence relation and partitions",
  "congruence modulo n equivalence classes",
  "injective function one-one horizontal line test",
  "surjective function onto range equals codomain",
  "bijective function invertible one-one onto",
  "composite function (f o g)(x) domain",
  "inverse function f^-1(x) reflection across y=x",
  "algebra of real functions domain intersection",
  "modulus function |x| properties and graphs",
  "signum function sgn(x) definition",
  "greatest integer function floor [x]",
  "fractional part function {x} = x - [x]",
  "even function f(-x) = f(x) y-axis symmetry",
  "odd function f(-x) = -f(x) origin symmetry",
  "vertical horizontal graph transformations",
  "polynomial rational domain restrictions",
  "onto functions count Stirling numbers"
];
