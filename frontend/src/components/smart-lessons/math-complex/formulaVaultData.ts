// =======================================================================
// IISER SmartPrep — Complex Numbers & Quadratic Equations Vault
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
    "title": "Introduction to Complex Numbers",
    "shortTitle": "Intro to Complex Numbers",
    "cardCount": 2,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Algebra of Complex Numbers",
    "shortTitle": "Complex Algebra",
    "cardCount": 3,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Powers of i and Algebraic Simplification",
    "shortTitle": "Powers of i",
    "cardCount": 4,
    "icon": "Zap",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Modulus and Conjugate",
    "shortTitle": "Modulus & Conjugate",
    "cardCount": 5,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Argand Plane and Geometric Interpretation",
    "shortTitle": "Argand Plane",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Argument and Polar Representation",
    "shortTitle": "Argument & Polar Form",
    "cardCount": 4,
    "icon": "BookOpen",
    "accent": "amber"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Geometric Interpretation of Complex Operations",
    "shortTitle": "Geometric Operations",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Complex Number Loci and Inequalities",
    "shortTitle": "Complex Loci & Regions",
    "cardCount": 4,
    "icon": "Sigma",
    "accent": "purple"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Fundamental Theorem of Algebra",
    "shortTitle": "Fundamental Thm of Algebra",
    "cardCount": 3,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Quadratic Equations and Solution Methods",
    "shortTitle": "Quadratic Equations & Methods",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "amber"
  },
  {
    "id": "m11",
    "number": 11,
    "title": "Discriminant and Nature of Roots",
    "shortTitle": "Discriminant & Root Nature",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m12",
    "number": 12,
    "title": "Relationship Between Roots and Coefficients",
    "shortTitle": "Roots & Coefficients (Vieta)",
    "cardCount": 4,
    "icon": "BookOpen",
    "accent": "purple"
  },
  {
    "id": "m13",
    "number": 13,
    "title": "Formation and Graphical Analysis of Quadratic Equations",
    "shortTitle": "Formation & Parabola Graphs",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m14",
    "number": 14,
    "title": "Linear Inequalities in One Variable",
    "shortTitle": "Linear Inequalities",
    "cardCount": 3,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m15",
    "number": 15,
    "title": "Graphical Representation and Combined Inequalities",
    "shortTitle": "Inequality Graphs & Systems",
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
    "category": "Introduction to Complex Numbers",
    "title": "Ordered Pair Representation",
    "latex": "z = (a, b) \\in \\mathbb{R}^2 \\iff z = a + ib",
    "description": "Establishes a bijective correspondence between complex numbers and points in the Cartesian plane.",
    "variables": [
      {
        "symbol": "i = \\sqrt{-1}, \\quad i^2 = -1",
        "meaning": "The fundamental algebraic entity defined such that its square equals \\(-1\\). Solves the equation \\(x^2 + 1 = 0\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z = a + ib",
        "meaning": "A complex number \\(z\\) expressed as a linear combination of its real part \\(a = \\text{Re}(z)\\) and imaginary coefficient \\(b = \\text{Im}(z)\\), where \\(a, b \\in \\mathbb{R}\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Re}(z) = a, \\quad \\text{Im}(z) = b",
        "meaning": "\\(\\text{Re}(z)\\) is the real component; \\(\\text{Im}(z)\\) is the real multiplier of \\(i\\). Notice \\(\\text{Im}(z)\\) is a real number, not containing \\(i\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "System Decoupling Technique: Whenever given an equation \\(F(z) = G(z)\\), instantly decouple into two real equations: \\(\\text{Re}(F) = \\text{Re}(G)\\) and \\(\\text{Im}(F) = \\text{Im}(G)\\). Solve simultaneously.",
    "commonTrap": "Writing inequalities like \\(3 + 2i > 1 + 4i\\). Correction: Inequalities are valid only for moduli: \\(|3 + 2i| = \\sqrt{13} < |1 + 4i| = \\sqrt{17}\\).",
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
    "category": "Introduction to Complex Numbers",
    "title": "Component Equivalence Criterion",
    "latex": "z_1 = z_2 \\iff \\text{Re}(z_1) = \\text{Re}(z_2) \\quad \\text{and} \\quad \\text{Im}(z_1) = \\text{Im}(z_2)",
    "description": "Converts a single complex equation into a system of two independent real equations.",
    "variables": [
      {
        "symbol": "i = \\sqrt{-1}, \\quad i^2 = -1",
        "meaning": "The fundamental algebraic entity defined such that its square equals \\(-1\\). Solves the equation \\(x^2 + 1 = 0\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z = a + ib",
        "meaning": "A complex number \\(z\\) expressed as a linear combination of its real part \\(a = \\text{Re}(z)\\) and imaginary coefficient \\(b = \\text{Im}(z)\\), where \\(a, b \\in \\mathbb{R}\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{Re}(z) = a, \\quad \\text{Im}(z) = b",
        "meaning": "\\(\\text{Re}(z)\\) is the real component; \\(\\text{Im}(z)\\) is the real multiplier of \\(i\\). Notice \\(\\text{Im}(z)\\) is a real number, not containing \\(i\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "System Decoupling Technique: Whenever given an equation \\(F(z) = G(z)\\), instantly decouple into two real equations: \\(\\text{Re}(F) = \\text{Re}(G)\\) and \\(\\text{Im}(F) = \\text{Im}(G)\\). Solve simultaneously.",
    "commonTrap": "Stating that the imaginary part of \\(a + ib\\) is \\(ib\\). Correction: \\(\\text{Im}(3 + 4i) = 4\\), never \\(4i\\).",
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
    "category": "Algebra of Complex Numbers",
    "title": "Master Division Formula",
    "latex": "\\frac{a + ib}{c + id} = \\frac{(a + ib)(c - id)}{(c + id)(c - id)} = \\frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}",
    "description": "Converts any rational complex quotient into canonical a + ib form.",
    "variables": [
      {
        "symbol": "z_1 \\pm z_2 = (a \\pm c) + i(b \\pm d)",
        "meaning": "Add or subtract corresponding real parts and imaginary parts independently. Identical to 2D vector addition.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_1 z_2 = (ac - bd) + i(ad + bc)",
        "meaning": "Derived by expanding \\((a + ib)(c + id) = ac + i(ad) + i(bc) + i^2(bd)\\) and substituting \\(i^2 = -1\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{z_1}{z_2} = \\frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}",
        "meaning": "Multiply numerator and denominator by the complex conjugate \\(\\bar{z}_2 = c - id\\) so that the denominator becomes the real scalar \\(|z_2|^2 = c^2 + d^2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unimodular Inverse Trick: If \\(|z| = 1\\), then \\(\\frac{1}{z} = \\bar{z}\\) instantly, because \\(z \\bar{z} = |z|^2 = 1\\).",
    "commonTrap": "Assuming \\(\\frac{1}{a + ib} = \\frac{1}{a} + \\frac{1}{ib}\\). Correction: Multiply by conjugate: \\(\\frac{a - ib}{a^2 + b^2}\\).",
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
    "category": "Algebra of Complex Numbers",
    "title": "Square of Sum & Difference",
    "latex": "(a + ib)^2 = (a^2 - b^2) + 2abi, \\qquad (a - ib)^2 = (a^2 - b^2) - 2abi",
    "description": "Notice the minus sign in a² - b² due to i² = -1.",
    "variables": [
      {
        "symbol": "z_1 \\pm z_2 = (a \\pm c) + i(b \\pm d)",
        "meaning": "Add or subtract corresponding real parts and imaginary parts independently. Identical to 2D vector addition.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_1 z_2 = (ac - bd) + i(ad + bc)",
        "meaning": "Derived by expanding \\((a + ib)(c + id) = ac + i(ad) + i(bc) + i^2(bd)\\) and substituting \\(i^2 = -1\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{z_1}{z_2} = \\frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}",
        "meaning": "Multiply numerator and denominator by the complex conjugate \\(\\bar{z}_2 = c - id\\) so that the denominator becomes the real scalar \\(|z_2|^2 = c^2 + d^2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Fast Reciprocal of Standard Values: To invert \\(a + ib\\), mentally take conjugate \\(a - ib\\) and divide both terms by \\(a^2 + b^2\\).",
    "commonTrap": "Multiplying complex numbers component-wise: \\((a+ib)(c+id) = ac + i(bd)\\). Correction: Always expand via FOIL: \\((ac - bd) + i(ad + bc)\\).",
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
    "category": "Algebra of Complex Numbers",
    "title": "Difference of Squares with i",
    "latex": "a^2 + b^2 = (a + ib)(a - ib)",
    "description": "Factorization of sum of two real squares into complex linear factors.",
    "variables": [
      {
        "symbol": "z_1 \\pm z_2 = (a \\pm c) + i(b \\pm d)",
        "meaning": "Add or subtract corresponding real parts and imaginary parts independently. Identical to 2D vector addition.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_1 z_2 = (ac - bd) + i(ad + bc)",
        "meaning": "Derived by expanding \\((a + ib)(c + id) = ac + i(ad) + i(bc) + i^2(bd)\\) and substituting \\(i^2 = -1\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{z_1}{z_2} = \\frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}",
        "meaning": "Multiply numerator and denominator by the complex conjugate \\(\\bar{z}_2 = c - id\\) so that the denominator becomes the real scalar \\(|z_2|^2 = c^2 + d^2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Unimodular Inverse Trick: If \\(|z| = 1\\), then \\(\\frac{1}{z} = \\bar{z}\\) instantly, because \\(z \\bar{z} = |z|^2 = 1\\).",
    "commonTrap": "Assuming \\(\\frac{1}{a + ib} = \\frac{1}{a} + \\frac{1}{ib}\\). Correction: Multiply by conjugate: \\(\\frac{a - ib}{a^2 + b^2}\\).",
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
    "moduleId": 3,
    "category": "Powers of i and Algebraic Simplification",
    "title": "Fundamental Cyclic Values",
    "latex": "i^{4k} = 1, \\quad i^{4k+1} = i, \\quad i^{4k+2} = -1, \\quad i^{4k+3} = -i",
    "description": "Determines the value of any large integer power of i.",
    "variables": [
      {
        "symbol": "1 \\to i \\to -1 \\to -i \\to 1",
        "meaning": "Multiplication by \\(i\\) corresponds geometrically to a \\(+90^\\circ\\) anticlockwise rotation. Four successive rotations return to \\(1\\) (\\(360^\\circ\\)).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n = 4q + r \\implies i^n = i^r",
        "meaning": "Where \\(q \\in \\mathbb{Z}\\) and remainder \\(r \\in \\{0, 1, 2, 3\\}\\). Extends to negative exponents by taking modular remainder \\(\\pmod 4\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0",
        "meaning": "The sum of any four consecutive integer powers of \\(i\\) is zero: \\(1 + i + (-1) + (-i) = 0\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Power of (1 + i) Reduction: When evaluating \\((1 + i)^n\\), write as \\([(1 + i)^2]^{n/2} = (2i)^{n/2} = 2^{n/2} i^{n/2}\\).",
    "commonTrap": "Writing \\(\\sqrt{-2} \\times \\sqrt{-3} = \\sqrt{(-2)(-3)} = \\sqrt{6}\\). Correction: Always factor \\(i\\) out first: \\((i\\sqrt{2})(i\\sqrt{3}) = i^2 \\sqrt{6} = -\\sqrt{6}\\).",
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
    "moduleId": 3,
    "category": "Powers of i and Algebraic Simplification",
    "title": "Negative Power Rules",
    "latex": "i^{-1} = \\frac{1}{i} = -i, \\quad i^{-2} = -1, \\quad i^{-3} = i, \\quad i^{-4} = 1",
    "description": "Derived by multiplying numerator and denominator by i.",
    "variables": [
      {
        "symbol": "1 \\to i \\to -1 \\to -i \\to 1",
        "meaning": "Multiplication by \\(i\\) corresponds geometrically to a \\(+90^\\circ\\) anticlockwise rotation. Four successive rotations return to \\(1\\) (\\(360^\\circ\\)).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n = 4q + r \\implies i^n = i^r",
        "meaning": "Where \\(q \\in \\mathbb{Z}\\) and remainder \\(r \\in \\{0, 1, 2, 3\\}\\). Extends to negative exponents by taking modular remainder \\(\\pmod 4\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0",
        "meaning": "The sum of any four consecutive integer powers of \\(i\\) is zero: \\(1 + i + (-1) + (-i) = 0\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Unit Quotient Evaluation: Recognize \\(\\left(\\frac{1+i}{1-i}\\right)^n = i^n\\). If \\(n\\) is a multiple of 4, the value is 1.",
    "commonTrap": "Writing \\(\\sqrt{-2} \\times \\sqrt{-3} = \\sqrt{(-2)(-3)} = \\sqrt{6}\\). Correction: Always factor \\(i\\) out first: \\((i\\sqrt{2})(i\\sqrt{3}) = i^2 \\sqrt{6} = -\\sqrt{6}\\).",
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
    "category": "Powers of i and Algebraic Simplification",
    "title": "High-Yield Binomial Powers of (1 ± i)",
    "latex": "(1 + i)^2 = 2i, \\quad (1 - i)^2 = -2i, \\quad (1 + i)^4 = -4, \\quad (1 - i)^4 = -4",
    "description": "Reduces large powers: (1+i)^{2n} = (2i)^n.",
    "variables": [
      {
        "symbol": "1 \\to i \\to -1 \\to -i \\to 1",
        "meaning": "Multiplication by \\(i\\) corresponds geometrically to a \\(+90^\\circ\\) anticlockwise rotation. Four successive rotations return to \\(1\\) (\\(360^\\circ\\)).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n = 4q + r \\implies i^n = i^r",
        "meaning": "Where \\(q \\in \\mathbb{Z}\\) and remainder \\(r \\in \\{0, 1, 2, 3\\}\\). Extends to negative exponents by taking modular remainder \\(\\pmod 4\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0",
        "meaning": "The sum of any four consecutive integer powers of \\(i\\) is zero: \\(1 + i + (-1) + (-i) = 0\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Power of (1 + i) Reduction: When evaluating \\((1 + i)^n\\), write as \\([(1 + i)^2]^{n/2} = (2i)^{n/2} = 2^{n/2} i^{n/2}\\).",
    "commonTrap": "Writing \\(\\sqrt{-2} \\times \\sqrt{-3} = \\sqrt{(-2)(-3)} = \\sqrt{6}\\). Correction: Always factor \\(i\\) out first: \\((i\\sqrt{2})(i\\sqrt{3}) = i^2 \\sqrt{6} = -\\sqrt{6}\\).",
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
    "category": "Powers of i and Algebraic Simplification",
    "title": "Unit Quotient Identities",
    "latex": "\\frac{1 + i}{1 - i} = i, \\qquad \\frac{1 - i}{1 + i} = -i",
    "description": "Direct multiplication by conjugate collapses quotient into ±i.",
    "variables": [
      {
        "symbol": "1 \\to i \\to -1 \\to -i \\to 1",
        "meaning": "Multiplication by \\(i\\) corresponds geometrically to a \\(+90^\\circ\\) anticlockwise rotation. Four successive rotations return to \\(1\\) (\\(360^\\circ\\)).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n = 4q + r \\implies i^n = i^r",
        "meaning": "Where \\(q \\in \\mathbb{Z}\\) and remainder \\(r \\in \\{0, 1, 2, 3\\}\\). Extends to negative exponents by taking modular remainder \\(\\pmod 4\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0",
        "meaning": "The sum of any four consecutive integer powers of \\(i\\) is zero: \\(1 + i + (-1) + (-i) = 0\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Unit Quotient Evaluation: Recognize \\(\\left(\\frac{1+i}{1-i}\\right)^n = i^n\\). If \\(n\\) is a multiple of 4, the value is 1.",
    "commonTrap": "Writing \\(\\sqrt{-2} \\times \\sqrt{-3} = \\sqrt{(-2)(-3)} = \\sqrt{6}\\). Correction: Always factor \\(i\\) out first: \\((i\\sqrt{2})(i\\sqrt{3}) = i^2 \\sqrt{6} = -\\sqrt{6}\\).",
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
    "category": "Modulus and Conjugate",
    "title": "Component Extraction via Conjugates",
    "latex": "\\text{Re}(z) = \\frac{z + \\bar{z}}{2}, \\qquad \\text{Im}(z) = \\frac{z - \\bar{z}}{2i}",
    "description": "Converts complex expressions into pure real and imaginary parts.",
    "variables": [
      {
        "symbol": "|z| = \\sqrt{a^2 + b^2}",
        "meaning": "A non-negative real number representing the length of the position vector of \\(z = a + ib\\) from the origin \\((0, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\bar{z} = a - ib",
        "meaning": "Obtained by reversing the sign of the imaginary component. Geometrically, it is the reflection of \\(z\\) across the real axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z \\bar{z} = |z|^2 = |\\bar{z}|^2 = a^2 + b^2",
        "meaning": "The product of a complex number with its conjugate is always a non-negative real number equal to the square of its modulus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Modulus of Product Expansion: Never expand complicated products before taking modulus. Use \\(|z_1 z_2 \\dots| = |z_1||z_2|\\dots\\) directly.",
    "commonTrap": "Assuming \\(|z_1 + z_2| = |z_1| + |z_2|\\). Correction: Use \\(|z_1 + z_2| \\le |z_1| + |z_2|\\). Equality holds iff \\(\\text{Arg}(z_1) = \\text{Arg}(z_2)\\).",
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
    "category": "Modulus and Conjugate",
    "title": "Conjugate Distribution Laws",
    "latex": "\\overline{z_1 \\pm z_2} = \\bar{z}_1 \\pm \\bar{z}_2, \\quad \\overline{z_1 z_2} = \\bar{z}_1 \\bar{z}_2, \\quad \\overline{\\left(\\frac{z_1}{z_2}\\right)} = \\frac{\\bar{z}_1}{\\bar{z}_2}, \\quad \\overline{z^n} = (\\bar{z})^n",
    "description": "Conjugation distributes over all algebraic operations.",
    "variables": [
      {
        "symbol": "|z| = \\sqrt{a^2 + b^2}",
        "meaning": "A non-negative real number representing the length of the position vector of \\(z = a + ib\\) from the origin \\((0, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\bar{z} = a - ib",
        "meaning": "Obtained by reversing the sign of the imaginary component. Geometrically, it is the reflection of \\(z\\) across the real axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z \\bar{z} = |z|^2 = |\\bar{z}|^2 = a^2 + b^2",
        "meaning": "The product of a complex number with its conjugate is always a non-negative real number equal to the square of its modulus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Maximum/Minimum Distance on Circle: If \\(|z - z_0| = r\\), then maximum of \\(|z - p|\\) is \\(|p - z_0| + r\\), and minimum is \\(||p - z_0| - r|\\).",
    "commonTrap": "Confusing \\(|z|^2\\) with \\(z^2\\). Correction: Remember \\(|z|^2 = z \\bar{z}\\), not \\(z \\cdot z\\).",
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
    "category": "Modulus and Conjugate",
    "title": "Modulus Multiplicative & Division Laws",
    "latex": "|z_1 z_2| = |z_1||z_2|, \\qquad \\left|\\frac{z_1}{z_2}\\right| = \\frac{|z_1|}{|z_2|}, \\qquad |z^n| = |z|^n",
    "description": "Modulus splits across products and quotients, but NEVER across sums!",
    "variables": [
      {
        "symbol": "|z| = \\sqrt{a^2 + b^2}",
        "meaning": "A non-negative real number representing the length of the position vector of \\(z = a + ib\\) from the origin \\((0, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\bar{z} = a - ib",
        "meaning": "Obtained by reversing the sign of the imaginary component. Geometrically, it is the reflection of \\(z\\) across the real axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z \\bar{z} = |z|^2 = |\\bar{z}|^2 = a^2 + b^2",
        "meaning": "The product of a complex number with its conjugate is always a non-negative real number equal to the square of its modulus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Modulus of Product Expansion: Never expand complicated products before taking modulus. Use \\(|z_1 z_2 \\dots| = |z_1||z_2|\\dots\\) directly.",
    "commonTrap": "Assuming \\(|z_1 + z_2| = |z_1| + |z_2|\\). Correction: Use \\(|z_1 + z_2| \\le |z_1| + |z_2|\\). Equality holds iff \\(\\text{Arg}(z_1) = \\text{Arg}(z_2)\\).",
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
    "category": "Modulus and Conjugate",
    "title": "Comprehensive Triangle Inequalities",
    "latex": "||z_1| - |z_2|| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|",
    "description": "Defines the absolute lower and upper bounds for distances between complex numbers.",
    "variables": [
      {
        "symbol": "|z| = \\sqrt{a^2 + b^2}",
        "meaning": "A non-negative real number representing the length of the position vector of \\(z = a + ib\\) from the origin \\((0, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\bar{z} = a - ib",
        "meaning": "Obtained by reversing the sign of the imaginary component. Geometrically, it is the reflection of \\(z\\) across the real axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z \\bar{z} = |z|^2 = |\\bar{z}|^2 = a^2 + b^2",
        "meaning": "The product of a complex number with its conjugate is always a non-negative real number equal to the square of its modulus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Maximum/Minimum Distance on Circle: If \\(|z - z_0| = r\\), then maximum of \\(|z - p|\\) is \\(|p - z_0| + r\\), and minimum is \\(||p - z_0| - r|\\).",
    "commonTrap": "Confusing \\(|z|^2\\) with \\(z^2\\). Correction: Remember \\(|z|^2 = z \\bar{z}\\), not \\(z \\cdot z\\).",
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
    "category": "Modulus and Conjugate",
    "title": "Parallelogram Law of Complex Numbers",
    "latex": "|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)",
    "description": "Sum of squares of diagonals of a parallelogram equals sum of squares of all 4 sides.",
    "variables": [
      {
        "symbol": "|z| = \\sqrt{a^2 + b^2}",
        "meaning": "A non-negative real number representing the length of the position vector of \\(z = a + ib\\) from the origin \\((0, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\bar{z} = a - ib",
        "meaning": "Obtained by reversing the sign of the imaginary component. Geometrically, it is the reflection of \\(z\\) across the real axis.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z \\bar{z} = |z|^2 = |\\bar{z}|^2 = a^2 + b^2",
        "meaning": "The product of a complex number with its conjugate is always a non-negative real number equal to the square of its modulus.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Modulus of Product Expansion: Never expand complicated products before taking modulus. Use \\(|z_1 z_2 \\dots| = |z_1||z_2|\\dots\\) directly.",
    "commonTrap": "Assuming \\(|z_1 + z_2| = |z_1| + |z_2|\\). Correction: Use \\(|z_1 + z_2| \\le |z_1| + |z_2|\\). Equality holds iff \\(\\text{Arg}(z_1) = \\text{Arg}(z_2)\\).",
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
    "category": "Argand Plane and Geometric Interpretation",
    "title": "Geometric Transformation Dictionary",
    "latex": "\\bar{z} = (a, -b) \\;[\\text{Reflect } x], \\quad -\\bar{z} = (-a, b) \\;[\\text{Reflect } y], \\quad -z = (-a, -b) \\;[180^\\circ \\text{ origin}]",
    "description": "Basic symmetry operations in the complex plane.",
    "variables": [
      {
        "symbol": "\\mathbb{C} \\cong \\mathbb{R}^2",
        "meaning": "A plane with mutually perpendicular axes: the horizontal Real Axis and vertical Imaginary Axis. The complex number \\(z = a + ib\\) is plotted at coordinates \\((a, b)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z_1 - z_2| = \\sqrt{(a - c)^2 + (b - d)^2}",
        "meaning": "The Euclidean distance between the points representing \\(z_1 = a + ib\\) and \\(z_2 = c + id\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_{\\text{mid}} = \\frac{z_1 + z_2}{2}",
        "meaning": "The complex number representing the midpoint of the segment joining \\(z_1\\) and \\(z_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Right-Angle Rotation by i: To rotate any vector by \\(90^\\circ\\) anticlockwise, swap components and negate the new real part: \\((a, b) \\to (-b, a)\\).",
    "commonTrap": "Confusing vector addition with multiplying coordinates. Correction: \\(z_1 + z_2\\) is diagonal of parallelogram; \\(z_1 z_2\\) is rotation and scaling.",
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
    "category": "Argand Plane and Geometric Interpretation",
    "title": "Rotational Multiplication by i",
    "latex": "i z = i(a + ib) = -b + ia \\implies \\text{Rotate } +90^\\circ \\text{ anticlockwise}",
    "description": "Multiplication by i rotates the vector by 90 degrees without altering magnitude.",
    "variables": [
      {
        "symbol": "\\mathbb{C} \\cong \\mathbb{R}^2",
        "meaning": "A plane with mutually perpendicular axes: the horizontal Real Axis and vertical Imaginary Axis. The complex number \\(z = a + ib\\) is plotted at coordinates \\((a, b)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z_1 - z_2| = \\sqrt{(a - c)^2 + (b - d)^2}",
        "meaning": "The Euclidean distance between the points representing \\(z_1 = a + ib\\) and \\(z_2 = c + id\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_{\\text{mid}} = \\frac{z_1 + z_2}{2}",
        "meaning": "The complex number representing the midpoint of the segment joining \\(z_1\\) and \\(z_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Distance Calculation: To find the distance between \\(z_1 = 3 + 4i\\) and \\(z_2 = -1 + 7i\\), compute \\(|z_1 - z_2| = |(3 - (-1)) + (4 - 7)i| = |4 - 3i| = \\sqrt{4^2 + (-3)^2} = 5\\).",
    "commonTrap": "Confusing vector addition with multiplying coordinates. Correction: \\(z_1 + z_2\\) is diagonal of parallelogram; \\(z_1 z_2\\) is rotation and scaling.",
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
    "category": "Argand Plane and Geometric Interpretation",
    "title": "Section Formula (Internal & External)",
    "latex": "z = \\frac{m z_2 + n z_1}{m + n} \\;(\\text{internal}), \\qquad z = \\frac{m z_2 - n z_1}{m - n} \\;(\\text{external})",
    "description": "Divides the segment joining z1 and z2 in the ratio m : n.",
    "variables": [
      {
        "symbol": "\\mathbb{C} \\cong \\mathbb{R}^2",
        "meaning": "A plane with mutually perpendicular axes: the horizontal Real Axis and vertical Imaginary Axis. The complex number \\(z = a + ib\\) is plotted at coordinates \\((a, b)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z_1 - z_2| = \\sqrt{(a - c)^2 + (b - d)^2}",
        "meaning": "The Euclidean distance between the points representing \\(z_1 = a + ib\\) and \\(z_2 = c + id\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_{\\text{mid}} = \\frac{z_1 + z_2}{2}",
        "meaning": "The complex number representing the midpoint of the segment joining \\(z_1\\) and \\(z_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Right-Angle Rotation by i: To rotate any vector by \\(90^\\circ\\) anticlockwise, swap components and negate the new real part: \\((a, b) \\to (-b, a)\\).",
    "commonTrap": "Confusing vector addition with multiplying coordinates. Correction: \\(z_1 + z_2\\) is diagonal of parallelogram; \\(z_1 z_2\\) is rotation and scaling.",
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
    "moduleId": 6,
    "category": "Argument and Polar Representation",
    "title": "Quadrant-Aware Argument Formula",
    "latex": "\\text{Arg}(z) = \\begin{cases} \\alpha & \\text{Quad I } (a>0, b>0) \\\\[4pt] \\pi - \\alpha & \\text{Quad II } (a<0, b>0) \\\\[4pt] -(\\pi - \\alpha) = -\\pi + \\alpha & \\text{Quad III } (a<0, b<0) \\\\[4pt] -\\alpha & \\text{Quad IV } (a>0, b<0) \\end{cases}",
    "description": "Where alpha = arctan(|b/a|) is the acute reference angle.",
    "variables": [
      {
        "symbol": "z = r(\\cos\\theta + i\\sin\\theta) = r\\text{ cis }\\theta = r e^{i\\theta}",
        "meaning": "Representation in terms of radial distance \\(r = |z|\\) and direction angle \\(\\theta\\). \\(a = r\\cos\\theta\\) and \\(b = r\\sin\\theta\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\pi < \\text{Arg}(z) \\le \\pi",
        "meaning": "The unique angle measured from the positive real axis to the position vector of \\(z\\). Counterclockwise angles are positive \\((0, \\pi]\\); clockwise angles are negative \\((-\\pi, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\arg(z) = \\text{Arg}(z) + 2k\\pi, \\quad k \\in \\mathbb{Z}",
        "meaning": "Infinitely many equivalent angles differing by integer multiples of \\(2\\pi\\) representing the same geometric direction.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Acute Reference Angle Protocol: 1. Calculate acute \\(\\alpha = \\arctan\\left|\\frac{b}{a}\\right|\\). 2. Inspect signs of \\(a\\) and \\(b\\) to assign quadrant. 3. Apply: Q1: \\(\\alpha\\); Q2: \\(\\pi - \\alpha\\); Q3: \\(-(\\pi - \\alpha)\\); Q4: \\(-\\alpha\\).",
    "commonTrap": "Using \\(\\theta = \\arctan(b/a)\\) blindly without checking the quadrant. Correction: Always use reference angle \\(\\alpha\\) and quadrant adjustment: \\(\\theta = -3\\pi/4\\).",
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
    "category": "Argument and Polar Representation",
    "title": "Standard Polar Forms of Unit Numbers",
    "latex": "1 = \\text{cis } 0, \\quad i = \\text{cis } \\frac{\\pi}{2}, \\quad -1 = \\text{cis } \\pi, \\quad -i = \\text{cis }\\left(-\\frac{\\pi}{2}\\right)",
    "description": "Fundamental axial constants in polar form.",
    "variables": [
      {
        "symbol": "z = r(\\cos\\theta + i\\sin\\theta) = r\\text{ cis }\\theta = r e^{i\\theta}",
        "meaning": "Representation in terms of radial distance \\(r = |z|\\) and direction angle \\(\\theta\\). \\(a = r\\cos\\theta\\) and \\(b = r\\sin\\theta\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\pi < \\text{Arg}(z) \\le \\pi",
        "meaning": "The unique angle measured from the positive real axis to the position vector of \\(z\\). Counterclockwise angles are positive \\((0, \\pi]\\); clockwise angles are negative \\((-\\pi, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\arg(z) = \\text{Arg}(z) + 2k\\pi, \\quad k \\in \\mathbb{Z}",
        "meaning": "Infinitely many equivalent angles differing by integer multiples of \\(2\\pi\\) representing the same geometric direction.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Acute Reference Angle Protocol: 1. Calculate acute \\(\\alpha = \\arctan\\left|\\frac{b}{a}\\right|\\). 2. Inspect signs of \\(a\\) and \\(b\\) to assign quadrant. 3. Apply: Q1: \\(\\alpha\\); Q2: \\(\\pi - \\alpha\\); Q3: \\(-(\\pi - \\alpha)\\); Q4: \\(-\\alpha\\).",
    "commonTrap": "Giving \\(\\text{Arg}(0) = 0\\). Correction: Argument of \\(0\\) is strictly undefined.",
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
    "category": "Argument and Polar Representation",
    "title": "Argument Product & Quotient Rules",
    "latex": "\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2) + 2k\\pi, \\qquad \\text{Arg}\\left(\\frac{z_1}{z_2}\\right) = \\text{Arg}(z_1) - \\text{Arg}(z_2) + 2k\\pi",
    "description": "Arguments add under multiplication and subtract under division, adjusted into (-pi, pi].",
    "variables": [
      {
        "symbol": "z = r(\\cos\\theta + i\\sin\\theta) = r\\text{ cis }\\theta = r e^{i\\theta}",
        "meaning": "Representation in terms of radial distance \\(r = |z|\\) and direction angle \\(\\theta\\). \\(a = r\\cos\\theta\\) and \\(b = r\\sin\\theta\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\pi < \\text{Arg}(z) \\le \\pi",
        "meaning": "The unique angle measured from the positive real axis to the position vector of \\(z\\). Counterclockwise angles are positive \\((0, \\pi]\\); clockwise angles are negative \\((-\\pi, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\arg(z) = \\text{Arg}(z) + 2k\\pi, \\quad k \\in \\mathbb{Z}",
        "meaning": "Infinitely many equivalent angles differing by integer multiples of \\(2\\pi\\) representing the same geometric direction.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Acute Reference Angle Protocol: 1. Calculate acute \\(\\alpha = \\arctan\\left|\\frac{b}{a}\\right|\\). 2. Inspect signs of \\(a\\) and \\(b\\) to assign quadrant. 3. Apply: Q1: \\(\\alpha\\); Q2: \\(\\pi - \\alpha\\); Q3: \\(-(\\pi - \\alpha)\\); Q4: \\(-\\alpha\\).",
    "commonTrap": "Using \\(\\theta = \\arctan(b/a)\\) blindly without checking the quadrant. Correction: Always use reference angle \\(\\alpha\\) and quadrant adjustment: \\(\\theta = -3\\pi/4\\).",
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
    "category": "Argument and Polar Representation",
    "title": "Euler Form (cis notation)",
    "latex": "e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\implies z = r e^{i\\theta}",
    "description": "Compact exponential formulation connecting trigonometry with complex numbers.",
    "variables": [
      {
        "symbol": "z = r(\\cos\\theta + i\\sin\\theta) = r\\text{ cis }\\theta = r e^{i\\theta}",
        "meaning": "Representation in terms of radial distance \\(r = |z|\\) and direction angle \\(\\theta\\). \\(a = r\\cos\\theta\\) and \\(b = r\\sin\\theta\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "-\\pi < \\text{Arg}(z) \\le \\pi",
        "meaning": "The unique angle measured from the positive real axis to the position vector of \\(z\\). Counterclockwise angles are positive \\((0, \\pi]\\); clockwise angles are negative \\((-\\pi, 0)\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\arg(z) = \\text{Arg}(z) + 2k\\pi, \\quad k \\in \\mathbb{Z}",
        "meaning": "Infinitely many equivalent angles differing by integer multiples of \\(2\\pi\\) representing the same geometric direction.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Acute Reference Angle Protocol: 1. Calculate acute \\(\\alpha = \\arctan\\left|\\frac{b}{a}\\right|\\). 2. Inspect signs of \\(a\\) and \\(b\\) to assign quadrant. 3. Apply: Q1: \\(\\alpha\\); Q2: \\(\\pi - \\alpha\\); Q3: \\(-(\\pi - \\alpha)\\); Q4: \\(-\\alpha\\).",
    "commonTrap": "Giving \\(\\text{Arg}(0) = 0\\). Correction: Argument of \\(0\\) is strictly undefined.",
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
    "category": "Geometric Interpretation of Complex Operations",
    "title": "Polar Multiplication Law",
    "latex": "z_1 z_2 = r_1 r_2 [\\cos(\\theta_1 + \\theta_2) + i\\sin(\\theta_1 + \\theta_2)]",
    "description": "Length is multiplied; angle is rotated.",
    "variables": [
      {
        "symbol": "\\vec{z}_1 + \\vec{z}_2",
        "meaning": "The sum \\(z_1 + z_2\\) is the fourth vertex of the parallelogram formed by origin \\(0\\), \\(z_1\\), and \\(z_2\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_1 z_2 = (r_1 r_2) \\text{ cis}(\\theta_1 + \\theta_2)",
        "meaning": "Multiplication multiplies moduli \\(r_1 r_2\\) and adds arguments \\(\\theta_1 + \\theta_2\\). If \\(|z_2| = 1\\), it is a pure rotation without scaling.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{z_1}{z_2} = \\left(\\frac{r_1}{r_2}\\right) \\text{ cis}(\\theta_1 - \\theta_2)",
        "meaning": "Division divides moduli \\(r_1 / r_2\\) and subtracts arguments \\(\\theta_1 - \\theta_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "De Moivre High-Power Evaluation: To compute \\((1 + i\\sqrt{3})^{12}\\), convert to polar \\([2 \\text{ cis}(\\pi/3)]^{12} = 2^{12} \\text{ cis}(12 \\cdot \\pi/3) = 4096 \\text{ cis}(4\\pi) = 4096(1) = 4096\\).",
    "commonTrap": "Assuming \\(\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2)\\) without range reduction. Correction: Subtract \\(2\\pi\\) to restore principal range: \\(3\\pi/2 - 2\\pi = -\\pi/2\\).",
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
    "category": "Geometric Interpretation of Complex Operations",
    "title": "Polar Division Law",
    "latex": "\\frac{z_1}{z_2} = \\frac{r_1}{r_2} [\\cos(\\theta_1 - \\theta_2) + i\\sin(\\theta_1 - \\theta_2)]",
    "description": "Length is scaled down; angle is rotated clockwise by theta2.",
    "variables": [
      {
        "symbol": "\\vec{z}_1 + \\vec{z}_2",
        "meaning": "The sum \\(z_1 + z_2\\) is the fourth vertex of the parallelogram formed by origin \\(0\\), \\(z_1\\), and \\(z_2\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_1 z_2 = (r_1 r_2) \\text{ cis}(\\theta_1 + \\theta_2)",
        "meaning": "Multiplication multiplies moduli \\(r_1 r_2\\) and adds arguments \\(\\theta_1 + \\theta_2\\). If \\(|z_2| = 1\\), it is a pure rotation without scaling.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{z_1}{z_2} = \\left(\\frac{r_1}{r_2}\\right) \\text{ cis}(\\theta_1 - \\theta_2)",
        "meaning": "Division divides moduli \\(r_1 / r_2\\) and subtracts arguments \\(\\theta_1 - \\theta_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "De Moivre High-Power Evaluation: To compute \\((1 + i\\sqrt{3})^{12}\\), convert to polar \\([2 \\text{ cis}(\\pi/3)]^{12} = 2^{12} \\text{ cis}(12 \\cdot \\pi/3) = 4096 \\text{ cis}(4\\pi) = 4096(1) = 4096\\).",
    "commonTrap": "Assuming \\(\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2)\\) without range reduction. Correction: Subtract \\(2\\pi\\) to restore principal range: \\(3\\pi/2 - 2\\pi = -\\pi/2\\).",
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
    "category": "Geometric Interpretation of Complex Operations",
    "title": "De Moivre's Power Formula",
    "latex": "z^n = [r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)",
    "description": "Raises modulus to power n while multiplying argument by n.",
    "variables": [
      {
        "symbol": "\\vec{z}_1 + \\vec{z}_2",
        "meaning": "The sum \\(z_1 + z_2\\) is the fourth vertex of the parallelogram formed by origin \\(0\\), \\(z_1\\), and \\(z_2\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "z_1 z_2 = (r_1 r_2) \\text{ cis}(\\theta_1 + \\theta_2)",
        "meaning": "Multiplication multiplies moduli \\(r_1 r_2\\) and adds arguments \\(\\theta_1 + \\theta_2\\). If \\(|z_2| = 1\\), it is a pure rotation without scaling.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{z_1}{z_2} = \\left(\\frac{r_1}{r_2}\\right) \\text{ cis}(\\theta_1 - \\theta_2)",
        "meaning": "Division divides moduli \\(r_1 / r_2\\) and subtracts arguments \\(\\theta_1 - \\theta_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "De Moivre High-Power Evaluation: To compute \\((1 + i\\sqrt{3})^{12}\\), convert to polar \\([2 \\text{ cis}(\\pi/3)]^{12} = 2^{12} \\text{ cis}(12 \\cdot \\pi/3) = 4096 \\text{ cis}(4\\pi) = 4096(1) = 4096\\).",
    "commonTrap": "Assuming \\(\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2)\\) without range reduction. Correction: Subtract \\(2\\pi\\) to restore principal range: \\(3\\pi/2 - 2\\pi = -\\pi/2\\).",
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
    "category": "Complex Number Loci and Inequalities",
    "title": "Circle Equation in Cartesian Coordinates",
    "latex": "|z - (x_0 + iy_0)| = r \\iff (x - x_0)^2 + (y - y_0)^2 = r^2",
    "description": "Converts complex modulus circle into standard Cartesian circle equation.",
    "variables": [
      {
        "symbol": "|z - z_0| = r",
        "meaning": "Set of all points \\(z\\) at constant Euclidean distance \\(r > 0\\) from a fixed center \\(z_0\\). Represents the circle boundary.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z - z_0| \\le r \\;(\\text{closed}), \\quad |z - z_0| < r \\;(\\text{open})",
        "meaning": "\\(\\le r\\) includes interior points and solid boundary; \\(< r\\) includes interior points and excludes dashed boundary.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z - z_1| = |z - z_2|",
        "meaning": "Set of all points \\(z\\) equidistant from two distinct points \\(z_1\\) and \\(z_2\\). Represents the perpendicular bisector line of the segment \\(z_1 z_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Circle Modulus Bound Trick: If \\(|z - 3| = 2\\), find bounds of \\(|z|\\): center \\(z_0 = 3\\), radius \\(r = 2\\). Minimum \\(|z| = |3| - 2 = 1\\); Maximum \\(|z| = |3| + 2 = 5\\).",
    "commonTrap": "Assuming \\(|z - z_1| = k|z - z_2|\\) is always a straight line. Correction: Check \\(k\\): \\(k = 1 \\implies\\) line; \\(k \\ne 1 \\implies\\) circle.",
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
    "category": "Complex Number Loci and Inequalities",
    "title": "Perpendicular Bisector Equation",
    "latex": "|z - z_1|^2 = |z - z_2|^2 \\iff z(\\bar{z}_1 - \\bar{z}_2) + \\bar{z}(z_1 - z_2) = |z_1|^2 - |z_2|^2",
    "description": "Linear equation in z and z_bar defining a straight line.",
    "variables": [
      {
        "symbol": "|z - z_0| = r",
        "meaning": "Set of all points \\(z\\) at constant Euclidean distance \\(r > 0\\) from a fixed center \\(z_0\\). Represents the circle boundary.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z - z_0| \\le r \\;(\\text{closed}), \\quad |z - z_0| < r \\;(\\text{open})",
        "meaning": "\\(\\le r\\) includes interior points and solid boundary; \\(< r\\) includes interior points and excludes dashed boundary.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z - z_1| = |z - z_2|",
        "meaning": "Set of all points \\(z\\) equidistant from two distinct points \\(z_1\\) and \\(z_2\\). Represents the perpendicular bisector line of the segment \\(z_1 z_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Bisector Check: To test if a point \\(w\\) lies on \\(|z - z_1| = |z - z_2|\\), compute the two Euclidean distances directly. If equal, \\(w\\) lies on the line.",
    "commonTrap": "Including the center in a ray locus: thinking \\(\\text{Arg}(z - z_0) = \\theta\\) starts at and includes \\(z_0\\). Correction: The ray strictly excludes its vertex \\(z_0\\).",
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
    "category": "Complex Number Loci and Inequalities",
    "title": "Extremum Distances from Point to Circle",
    "latex": "\\max |p - z| = |p - z_0| + r, \\qquad \\min |p - z| = ||p - z_0| - r|",
    "description": "Maximum and minimum distances from an external point p to circle |z - z0| = r.",
    "variables": [
      {
        "symbol": "|z - z_0| = r",
        "meaning": "Set of all points \\(z\\) at constant Euclidean distance \\(r > 0\\) from a fixed center \\(z_0\\). Represents the circle boundary.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z - z_0| \\le r \\;(\\text{closed}), \\quad |z - z_0| < r \\;(\\text{open})",
        "meaning": "\\(\\le r\\) includes interior points and solid boundary; \\(< r\\) includes interior points and excludes dashed boundary.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z - z_1| = |z - z_2|",
        "meaning": "Set of all points \\(z\\) equidistant from two distinct points \\(z_1\\) and \\(z_2\\). Represents the perpendicular bisector line of the segment \\(z_1 z_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Circle Modulus Bound Trick: If \\(|z - 3| = 2\\), find bounds of \\(|z|\\): center \\(z_0 = 3\\), radius \\(r = 2\\). Minimum \\(|z| = |3| - 2 = 1\\); Maximum \\(|z| = |3| + 2 = 5\\).",
    "commonTrap": "Assuming \\(|z - z_1| = k|z - z_2|\\) is always a straight line. Correction: Check \\(k\\): \\(k = 1 \\implies\\) line; \\(k \\ne 1 \\implies\\) circle.",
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
    "category": "Complex Number Loci and Inequalities",
    "title": "Apollonius Circle Locus",
    "latex": "\\left|\\frac{z - z_1}{z - z_2}\\right| = k \\quad (k \\ne 1, k > 0) \\implies \\text{Circle of Apollonius}",
    "description": "If k = 1, locus is perpendicular bisector; if k != 1, locus is a circle.",
    "variables": [
      {
        "symbol": "|z - z_0| = r",
        "meaning": "Set of all points \\(z\\) at constant Euclidean distance \\(r > 0\\) from a fixed center \\(z_0\\). Represents the circle boundary.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z - z_0| \\le r \\;(\\text{closed}), \\quad |z - z_0| < r \\;(\\text{open})",
        "meaning": "\\(\\le r\\) includes interior points and solid boundary; \\(< r\\) includes interior points and excludes dashed boundary.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|z - z_1| = |z - z_2|",
        "meaning": "Set of all points \\(z\\) equidistant from two distinct points \\(z_1\\) and \\(z_2\\). Represents the perpendicular bisector line of the segment \\(z_1 z_2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Bisector Check: To test if a point \\(w\\) lies on \\(|z - z_1| = |z - z_2|\\), compute the two Euclidean distances directly. If equal, \\(w\\) lies on the line.",
    "commonTrap": "Including the center in a ray locus: thinking \\(\\text{Arg}(z - z_0) = \\theta\\) starts at and includes \\(z_0\\). Correction: The ray strictly excludes its vertex \\(z_0\\).",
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
    "category": "Fundamental Theorem of Algebra",
    "title": "Polynomial Factorization over ℂ",
    "latex": "P(z) = \\sum_{k=0}^n a_k z^k = a_n \\prod_{j=1}^n (z - \\alpha_j)",
    "description": "Expresses any degree n polynomial as product of n complex linear factors.",
    "variables": [
      {
        "symbol": "P(z) = 0 \\text{ has at least one root in } \\mathbb{C}",
        "meaning": "Every non-zero single-variable polynomial of degree \\(n \\ge 1\\) with complex coefficients has at least one root in \\(\\mathbb{C}\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P(z) = a_n(z - \\alpha_1)(z - \\alpha_2)\\dots(z - \\alpha_n)",
        "meaning": "Every degree-\\(n\\) polynomial has exactly \\(n\\) complex roots \\(\\alpha_1, \\dots, \\alpha_n\\) when counted with algebraic multiplicity.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P(\\alpha + i\\beta) = 0 \\implies P(\\alpha - i\\beta) = 0",
        "meaning": "If a polynomial has strictly REAL coefficients and \\(\\alpha + i\\beta\\) (with \\(\\beta \\ne 0\\)) is a root, its complex conjugate \\(\\alpha - i\\beta\\) is also guaranteed to be a root.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Cubic Real Root Deductions: If a cubic with real coefficients has one given non-real root \\(2 + 3i\\), immediately write the second root \\(2 - 3i\\). Sum of all 3 roots is \\(-b/a\\), so third root \\(\\alpha_3 = -b/a - 4\\) is real.",
    "commonTrap": "Thinking a degree-n polynomial must have n DISTINCT roots. Correction: Degree \\(n\\) guarantees \\(n\\) roots COUNTED WITH MULTIPLICITY.",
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
    "category": "Fundamental Theorem of Algebra",
    "title": "Real Quadratic Factor from Conjugate Pair",
    "latex": "(z - (\\alpha + i\\beta))(z - (\\alpha - i\\beta)) = z^2 - 2\\alpha z + (\\alpha^2 + \\beta^2)",
    "description": "Every conjugate pair generates an irreducible quadratic factor with real coefficients.",
    "variables": [
      {
        "symbol": "P(z) = 0 \\text{ has at least one root in } \\mathbb{C}",
        "meaning": "Every non-zero single-variable polynomial of degree \\(n \\ge 1\\) with complex coefficients has at least one root in \\(\\mathbb{C}\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P(z) = a_n(z - \\alpha_1)(z - \\alpha_2)\\dots(z - \\alpha_n)",
        "meaning": "Every degree-\\(n\\) polynomial has exactly \\(n\\) complex roots \\(\\alpha_1, \\dots, \\alpha_n\\) when counted with algebraic multiplicity.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P(\\alpha + i\\beta) = 0 \\implies P(\\alpha - i\\beta) = 0",
        "meaning": "If a polynomial has strictly REAL coefficients and \\(\\alpha + i\\beta\\) (with \\(\\beta \\ne 0\\)) is a root, its complex conjugate \\(\\alpha - i\\beta\\) is also guaranteed to be a root.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Cubic Real Root Deductions: If a cubic with real coefficients has one given non-real root \\(2 + 3i\\), immediately write the second root \\(2 - 3i\\). Sum of all 3 roots is \\(-b/a\\), so third root \\(\\alpha_3 = -b/a - 4\\) is real.",
    "commonTrap": "Assuming roots always occur in conjugate pairs for ANY polynomial. Correction: If \\(P(x) = x^2 - ix - 2 = 0\\), roots are \\(2i\\) and \\(-i\\); they are NOT conjugate pairs because the coefficient \\(-i\\) is non-real.",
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
    "category": "Fundamental Theorem of Algebra",
    "title": "Odd-Degree Real Polynomial Root Property",
    "latex": "\\deg(P) = 2m + 1 \\;\\text{with}\\; a_k \\in \\mathbb{R} \\implies \\text{At least 1 Real Root}",
    "description": "Non-real roots appear in pairs of 2; an odd degree cannot be partitioned solely into pairs.",
    "variables": [
      {
        "symbol": "P(z) = 0 \\text{ has at least one root in } \\mathbb{C}",
        "meaning": "Every non-zero single-variable polynomial of degree \\(n \\ge 1\\) with complex coefficients has at least one root in \\(\\mathbb{C}\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P(z) = a_n(z - \\alpha_1)(z - \\alpha_2)\\dots(z - \\alpha_n)",
        "meaning": "Every degree-\\(n\\) polynomial has exactly \\(n\\) complex roots \\(\\alpha_1, \\dots, \\alpha_n\\) when counted with algebraic multiplicity.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "P(\\alpha + i\\beta) = 0 \\implies P(\\alpha - i\\beta) = 0",
        "meaning": "If a polynomial has strictly REAL coefficients and \\(\\alpha + i\\beta\\) (with \\(\\beta \\ne 0\\)) is a root, its complex conjugate \\(\\alpha - i\\beta\\) is also guaranteed to be a root.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Cubic Real Root Deductions: If a cubic with real coefficients has one given non-real root \\(2 + 3i\\), immediately write the second root \\(2 - 3i\\). Sum of all 3 roots is \\(-b/a\\), so third root \\(\\alpha_3 = -b/a - 4\\) is real.",
    "commonTrap": "Thinking a degree-n polynomial must have n DISTINCT roots. Correction: Degree \\(n\\) guarantees \\(n\\) roots COUNTED WITH MULTIPLICITY.",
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
    "category": "Quadratic Equations and Solution Methods",
    "title": "Master Quadratic Formula",
    "latex": "x = \\frac{-b \\pm \\sqrt{D}}{2a}, \\qquad D = b^2 - 4ac",
    "description": "Universal solution formula for any quadratic equation.",
    "variables": [
      {
        "symbol": "ax^2 + bx + c = 0",
        "meaning": "A second-degree polynomial equation where \\(a, b, c \\in \\mathbb{R}\\) (or \\(\\mathbb{C}\\)) and leading coefficient \\(a \\ne 0\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}",
        "meaning": "Algebraic restructuring that isolates the variable into a single perfect square binomial, from which square roots are extracted.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        "meaning": "The closed-form analytic formula yielding both roots of any quadratic equation for arbitrary coefficients.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Biquadratic Substitution Protocol: For \\(ax^4 + bx^2 + c = 0\\), substitute \\(y = x^2\\). Solve \\(ay^2 + by + c = 0\\). Discard \\(y < 0\\) if real roots are requested; extract \\(x = \\pm \\sqrt{y}\\) for each valid \\(y\\).",
    "commonTrap": "Dropping the root \\(x = 0\\) by dividing through by \\(x\\) in \\(ax^2 + bx = 0\\). Correction: Always factor: \\(x(ax + b) = 0 \\implies x = 0\\) or \\(x = -b/a\\).",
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
    "category": "Quadratic Equations and Solution Methods",
    "title": "Complex Conjugate Roots Formula (D < 0)",
    "latex": "x = -\\frac{b}{2a} \\pm i \\frac{\\sqrt{-D}}{2a} = -\\frac{b}{2a} \\pm i \\frac{\\sqrt{4ac - b^2}}{2a}",
    "description": "Explicit separation into real and imaginary parts when discriminant is negative.",
    "variables": [
      {
        "symbol": "ax^2 + bx + c = 0",
        "meaning": "A second-degree polynomial equation where \\(a, b, c \\in \\mathbb{R}\\) (or \\(\\mathbb{C}\\)) and leading coefficient \\(a \\ne 0\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}",
        "meaning": "Algebraic restructuring that isolates the variable into a single perfect square binomial, from which square roots are extracted.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        "meaning": "The closed-form analytic formula yielding both roots of any quadratic equation for arbitrary coefficients.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Biquadratic Substitution Protocol: For \\(ax^4 + bx^2 + c = 0\\), substitute \\(y = x^2\\). Solve \\(ay^2 + by + c = 0\\). Discard \\(y < 0\\) if real roots are requested; extract \\(x = \\pm \\sqrt{y}\\) for each valid \\(y\\).",
    "commonTrap": "Sign error in \\(-b\\) when \\(b\\) is already negative: writing \\(-(-4)\\) as \\(-4\\). Correction: Carefully bracket: \\(-b = -(-4) = 4\\).",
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
    "category": "Quadratic Equations and Solution Methods",
    "title": "Equations Reducible to Quadratic (Substitution)",
    "latex": "a[f(x)]^2 + b[f(x)] + c = 0 \\implies ay^2 + by + c = 0 \\quad (\\text{where } y = f(x))",
    "description": "Solves biquadratic, exponential, and reciprocal equations by setting y = f(x).",
    "variables": [
      {
        "symbol": "ax^2 + bx + c = 0",
        "meaning": "A second-degree polynomial equation where \\(a, b, c \\in \\mathbb{R}\\) (or \\(\\mathbb{C}\\)) and leading coefficient \\(a \\ne 0\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}",
        "meaning": "Algebraic restructuring that isolates the variable into a single perfect square binomial, from which square roots are extracted.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        "meaning": "The closed-form analytic formula yielding both roots of any quadratic equation for arbitrary coefficients.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Biquadratic Substitution Protocol: For \\(ax^4 + bx^2 + c = 0\\), substitute \\(y = x^2\\). Solve \\(ay^2 + by + c = 0\\). Discard \\(y < 0\\) if real roots are requested; extract \\(x = \\pm \\sqrt{y}\\) for each valid \\(y\\).",
    "commonTrap": "Dropping the root \\(x = 0\\) by dividing through by \\(x\\) in \\(ax^2 + bx = 0\\). Correction: Always factor: \\(x(ax + b) = 0 \\implies x = 0\\) or \\(x = -b/a\\).",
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
    "moduleId": 11,
    "category": "Discriminant and Nature of Roots",
    "title": "Discriminant Expression",
    "latex": "D = b^2 - 4ac",
    "description": "Quantity under the radical in the quadratic formula.",
    "variables": [
      {
        "symbol": "D = b^2 - 4ac",
        "meaning": "The algebraic quantity under the square root in the quadratic formula that discriminates between real, equal, and non-real roots.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D > 0",
        "meaning": "Two unique real roots. The graph of \\(y = ax^2 + bx + c\\) intersects the real \\(x\\)-axis at two distinct points.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D = 0",
        "meaning": "Two coinciding real roots of multiplicity 2: \\(x = -b/(2a)\\). The parabola is tangent to the real \\(x\\)-axis at its vertex.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Opposite Sign Test: If the leading coefficient \\(a\\) and constant \\(c\\) have opposite signs (e.g. \\(2x^2 + 7x - 5 = 0\\)), roots are guaranteed to be real and of opposite signs without computing \\(D\\).",
    "commonTrap": "Plotting complex roots as intersections on the real Cartesian \\(x\\)-axis when \\(D < 0\\). Correction: Complex roots lie in the companion Argand plane, not on the Cartesian \\(x\\)-axis.",
    "crossRefs": [
      "Module 11",
      "Formula 34",
      "Formula 36"
    ],
    "isHighYield": true
  },
  {
    "id": "f-36",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Discriminant and Nature of Roots",
    "title": "Rational Roots Condition (Rational Coefficients)",
    "latex": "a, b, c \\in \\mathbb{Q} \\;\\text{and}\\; D = k^2 \\;(k \\in \\mathbb{Q}) \\implies \\text{Roots are strictly Rational}",
    "description": "If D is not a rational square, roots are irrational conjugate pairs p ± √q.",
    "variables": [
      {
        "symbol": "D = b^2 - 4ac",
        "meaning": "The algebraic quantity under the square root in the quadratic formula that discriminates between real, equal, and non-real roots.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D > 0",
        "meaning": "Two unique real roots. The graph of \\(y = ax^2 + bx + c\\) intersects the real \\(x\\)-axis at two distinct points.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D = 0",
        "meaning": "Two coinciding real roots of multiplicity 2: \\(x = -b/(2a)\\). The parabola is tangent to the real \\(x\\)-axis at its vertex.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Opposite Sign Test: If the leading coefficient \\(a\\) and constant \\(c\\) have opposite signs (e.g. \\(2x^2 + 7x - 5 = 0\\)), roots are guaranteed to be real and of opposite signs without computing \\(D\\).",
    "commonTrap": "Assuming \\(D > 0\\) implies both roots are positive. Correction: To ensure positive roots, check THREE conditions: \\(D \\ge 0\\), \\(-b/a > 0\\), and \\(c/a > 0\\).",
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
    "category": "Discriminant and Nature of Roots",
    "title": "Sign of Real Roots Criteria",
    "latex": "\\begin{cases} \\text{Both Roots Positive: } & D \\ge 0, \\; -\\frac{b}{a} > 0, \\; \\frac{c}{a} > 0 \\\\[4pt] \\text{Both Roots Negative: } & D \\ge 0, \\; -\\frac{b}{a} < 0, \\; \\frac{c}{a} > 0 \\\\[4pt] \\text{Opposite Signs: } & \\frac{c}{a} < 0 \\;(\\text{Guarantees } D > 0) \\end{cases}",
    "description": "Determines root signs without calculating roots.",
    "variables": [
      {
        "symbol": "D = b^2 - 4ac",
        "meaning": "The algebraic quantity under the square root in the quadratic formula that discriminates between real, equal, and non-real roots.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D > 0",
        "meaning": "Two unique real roots. The graph of \\(y = ax^2 + bx + c\\) intersects the real \\(x\\)-axis at two distinct points.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "D = 0",
        "meaning": "Two coinciding real roots of multiplicity 2: \\(x = -b/(2a)\\). The parabola is tangent to the real \\(x\\)-axis at its vertex.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Opposite Sign Test: If the leading coefficient \\(a\\) and constant \\(c\\) have opposite signs (e.g. \\(2x^2 + 7x - 5 = 0\\)), roots are guaranteed to be real and of opposite signs without computing \\(D\\).",
    "commonTrap": "Plotting complex roots as intersections on the real Cartesian \\(x\\)-axis when \\(D < 0\\). Correction: Complex roots lie in the companion Argand plane, not on the Cartesian \\(x\\)-axis.",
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
    "moduleId": 12,
    "category": "Relationship Between Roots and Coefficients",
    "title": "Symmetric Sum of Squares & Cubes",
    "latex": "\\alpha^2 + \\beta^2 = S^2 - 2P, \\qquad \\alpha^3 + \\beta^3 = S^3 - 3PS = S(S^2 - 3P)",
    "description": "Expressed purely via sum S and product P.",
    "variables": [
      {
        "symbol": "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        "meaning": "Derived by equating coefficients in \\(ax^2 + bx + c = a(x - \\alpha)(x - \\beta) = a[x^2 - (\\alpha + \\beta)x + \\alpha\\beta]\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(\\alpha, \\beta) = f(\\beta, \\alpha)",
        "meaning": "An algebraic expression whose value remains completely unchanged when \\(\\alpha\\) and \\(\\beta\\) are interchanged.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "U_n = \\alpha^n + \\beta^n",
        "meaning": "Satisfies the linear recurrence \\(a U_n + b U_{n-1} + c U_{n-2} = 0 \\iff U_n = S U_{n-1} - P U_{n-2}\\) for all \\(n \\ge 2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Higher Power Sums via Newton Recurrence: To compute \\(\\alpha^5 + \\beta^5\\), avoid expanding \\((\\alpha+\\beta)^5\\). Use \\(U_n = S U_{n-1} - P U_{n-2}\\) iteratively from \\(U_1 = S\\) and \\(U_2 = S^2 - 2P\\).",
    "commonTrap": "Writing \\(\\alpha + \\beta = b/a\\) (forgetting the negative sign). Correction: Always include the minus sign: \\(\\alpha + \\beta = -b/a\\).",
    "crossRefs": [
      "Module 12",
      "Formula 37",
      "Formula 39"
    ],
    "isHighYield": false
  },
  {
    "id": "f-39",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Relationship Between Roots and Coefficients",
    "title": "Absolute Difference Between Roots",
    "latex": "|\\alpha - \\beta| = \\sqrt{(\\alpha + \\beta)^2 - 4\\alpha\\beta} = \\sqrt{S^2 - 4P} = \\frac{\\sqrt{D}}{|a|}",
    "description": "Measures the horizontal distance between roots on the real axis.",
    "variables": [
      {
        "symbol": "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        "meaning": "Derived by equating coefficients in \\(ax^2 + bx + c = a(x - \\alpha)(x - \\beta) = a[x^2 - (\\alpha + \\beta)x + \\alpha\\beta]\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(\\alpha, \\beta) = f(\\beta, \\alpha)",
        "meaning": "An algebraic expression whose value remains completely unchanged when \\(\\alpha\\) and \\(\\beta\\) are interchanged.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "U_n = \\alpha^n + \\beta^n",
        "meaning": "Satisfies the linear recurrence \\(a U_n + b U_{n-1} + c U_{n-2} = 0 \\iff U_n = S U_{n-1} - P U_{n-2}\\) for all \\(n \\ge 2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Roots in Ratio m : n: If roots are in ratio \\(m : n\\), remember: \\(\\frac{(m + n)^2}{m n} = \\frac{b^2}{ac}\\).",
    "commonTrap": "Evaluating \\(1/\\alpha + 1/\\beta\\) when constant term \\(c = 0\\). Correction: Ensure \\(P = c/a \\ne 0\\) before writing \\(S/P\\).",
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
    "category": "Relationship Between Roots and Coefficients",
    "title": "Harmonic and Ratio Symmetric Identities",
    "latex": "\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{S}{P}, \\qquad \\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = \\frac{S^2 - 2P}{P} \\quad (P \\ne 0)",
    "description": "Standard fractional symmetric evaluations.",
    "variables": [
      {
        "symbol": "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        "meaning": "Derived by equating coefficients in \\(ax^2 + bx + c = a(x - \\alpha)(x - \\beta) = a[x^2 - (\\alpha + \\beta)x + \\alpha\\beta]\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(\\alpha, \\beta) = f(\\beta, \\alpha)",
        "meaning": "An algebraic expression whose value remains completely unchanged when \\(\\alpha\\) and \\(\\beta\\) are interchanged.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "U_n = \\alpha^n + \\beta^n",
        "meaning": "Satisfies the linear recurrence \\(a U_n + b U_{n-1} + c U_{n-2} = 0 \\iff U_n = S U_{n-1} - P U_{n-2}\\) for all \\(n \\ge 2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Higher Power Sums via Newton Recurrence: To compute \\(\\alpha^5 + \\beta^5\\), avoid expanding \\((\\alpha+\\beta)^5\\). Use \\(U_n = S U_{n-1} - P U_{n-2}\\) iteratively from \\(U_1 = S\\) and \\(U_2 = S^2 - 2P\\).",
    "commonTrap": "Writing \\(\\alpha + \\beta = b/a\\) (forgetting the negative sign). Correction: Always include the minus sign: \\(\\alpha + \\beta = -b/a\\).",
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
    "moduleId": 12,
    "category": "Relationship Between Roots and Coefficients",
    "title": "Special Root Relation Conditions",
    "latex": "\\begin{cases} \\text{Opposite Roots (}\\alpha = -\\beta\\text{):} & b = 0 \\\\[4pt] \\text{Reciprocal Roots (}\\alpha = 1/\\beta\\text{):} & c = a \\\\[4pt] \\text{One Root Zero (}\\alpha = 0\\text{):} & c = 0 \\\\[4pt] \\text{Roots in Ratio } m : n: & \\frac{(m+n)^2}{mn} = \\frac{b^2}{ac} \\end{cases}",
    "description": "Structural constraints linking coefficients directly to root patterns.",
    "variables": [
      {
        "symbol": "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        "meaning": "Derived by equating coefficients in \\(ax^2 + bx + c = a(x - \\alpha)(x - \\beta) = a[x^2 - (\\alpha + \\beta)x + \\alpha\\beta]\\).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(\\alpha, \\beta) = f(\\beta, \\alpha)",
        "meaning": "An algebraic expression whose value remains completely unchanged when \\(\\alpha\\) and \\(\\beta\\) are interchanged.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "U_n = \\alpha^n + \\beta^n",
        "meaning": "Satisfies the linear recurrence \\(a U_n + b U_{n-1} + c U_{n-2} = 0 \\iff U_n = S U_{n-1} - P U_{n-2}\\) for all \\(n \\ge 2\\).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Roots in Ratio m : n: If roots are in ratio \\(m : n\\), remember: \\(\\frac{(m + n)^2}{m n} = \\frac{b^2}{ac}\\).",
    "commonTrap": "Evaluating \\(1/\\alpha + 1/\\beta\\) when constant term \\(c = 0\\). Correction: Ensure \\(P = c/a \\ne 0\\) before writing \\(S/P\\).",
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
    "moduleId": 13,
    "category": "Formation and Graphical Analysis of Quadratic Equations",
    "title": "Vertex & Extremum Value",
    "latex": "\\text{Vertex} = \\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right) = \\left(-\\frac{b}{2a}, \\frac{4ac - b^2}{4a}\\right)",
    "description": "Extreme point of the parabola.",
    "variables": [
      {
        "symbol": "x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0 \\iff x^2 - Sx + P = 0",
        "meaning": "Constructs the monic quadratic equation possessing roots \\(\\alpha\\) and \\(\\beta\\). Any non-zero scalar multiple \\(k(x^2 - Sx + P) = 0\\) gives an equivalent equation.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(x) = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{D}{4a} = a(x - h)^2 + k",
        "meaning": "Displays the turning point (extremum) \\((h, k) = (-b/(2a), -D/(4a))\\) directly.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x = -\\frac{b}{2a}",
        "meaning": "The vertical line passing through the vertex about which the parabolic graph is bilaterally symmetric.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Minimum/Maximum Value: To find the extremum of \\(f(x) = ax^2 + bx + c\\), calculate the \\(x\\)-coordinate \\(x_v = -b/(2a)\\) first, then evaluate \\(f(x_v)\\) directly. Often faster than computing \\(-D/(4a)\\).",
    "commonTrap": "Assuming \\(ax^2 + bx + c > 0\\) requires \\(D > 0\\). Correction: To stay positive everywhere, the parabola must NEVER intersect the \\(x\\)-axis: \\(a > 0\\) and \\(D < 0\\).",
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
    "category": "Formation and Graphical Analysis of Quadratic Equations",
    "title": "Range of Quadratic Function",
    "latex": "\\text{Range}(f) = \\begin{cases} \\left[-\\frac{D}{4a}, \\infty\\right) & \\text{if } a > 0 \\;(\\text{Opens Upward}) \\\\[6pt] \\left(-\\infty, -\\frac{D}{4a}\\right] & \\text{if } a < 0 \\;(\\text{Opens Downward}) \\end{cases}",
    "description": "Set of all output y-values achieved by the quadratic polynomial on the real line.",
    "variables": [
      {
        "symbol": "x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0 \\iff x^2 - Sx + P = 0",
        "meaning": "Constructs the monic quadratic equation possessing roots \\(\\alpha\\) and \\(\\beta\\). Any non-zero scalar multiple \\(k(x^2 - Sx + P) = 0\\) gives an equivalent equation.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(x) = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{D}{4a} = a(x - h)^2 + k",
        "meaning": "Displays the turning point (extremum) \\((h, k) = (-b/(2a), -D/(4a))\\) directly.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x = -\\frac{b}{2a}",
        "meaning": "The vertical line passing through the vertex about which the parabolic graph is bilaterally symmetric.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Minimum/Maximum Value: To find the extremum of \\(f(x) = ax^2 + bx + c\\), calculate the \\(x\\)-coordinate \\(x_v = -b/(2a)\\) first, then evaluate \\(f(x_v)\\) directly. Often faster than computing \\(-D/(4a)\\).",
    "commonTrap": "Assuming \\(ax^2 + bx + c > 0\\) requires \\(D > 0\\). Correction: To stay positive everywhere, the parabola must NEVER intersect the \\(x\\)-axis: \\(a > 0\\) and \\(D < 0\\).",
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
    "category": "Formation and Graphical Analysis of Quadratic Equations",
    "title": "Sign Criteria for Quadratic Expressions",
    "latex": "\\begin{cases} ax^2 + bx + c > 0 \\;\\forall x \\iff a > 0 \\;\\text{and}\\; D < 0 \\\\[4pt] ax^2 + bx + c < 0 \\;\\forall x \\iff a < 0 \\;\\text{and}\\; D < 0 \\\\[4pt] ax^2 + bx + c \\ge 0 \\;\\forall x \\iff a > 0 \\;\\text{and}\\; D \\le 0 \\end{cases}",
    "description": "Definiteness conditions for real quadratic forms.",
    "variables": [
      {
        "symbol": "x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0 \\iff x^2 - Sx + P = 0",
        "meaning": "Constructs the monic quadratic equation possessing roots \\(\\alpha\\) and \\(\\beta\\). Any non-zero scalar multiple \\(k(x^2 - Sx + P) = 0\\) gives an equivalent equation.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "f(x) = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{D}{4a} = a(x - h)^2 + k",
        "meaning": "Displays the turning point (extremum) \\((h, k) = (-b/(2a), -D/(4a))\\) directly.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x = -\\frac{b}{2a}",
        "meaning": "The vertical line passing through the vertex about which the parabolic graph is bilaterally symmetric.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Minimum/Maximum Value: To find the extremum of \\(f(x) = ax^2 + bx + c\\), calculate the \\(x\\)-coordinate \\(x_v = -b/(2a)\\) first, then evaluate \\(f(x_v)\\) directly. Often faster than computing \\(-D/(4a)\\).",
    "commonTrap": "Assuming \\(ax^2 + bx + c > 0\\) requires \\(D > 0\\). Correction: To stay positive everywhere, the parabola must NEVER intersect the \\(x\\)-axis: \\(a > 0\\) and \\(D < 0\\).",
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
    "category": "Linear Inequalities in One Variable",
    "title": "Master Linear Inequality Reduction",
    "latex": "ax + b > 0 \\iff ax > -b \\implies \\begin{cases} x > -\\frac{b}{a} & \\text{if } a > 0 \\\\[6pt] x < -\\frac{b}{a} & \\text{if } a < 0 \\;(\\text{Symbol Reverses}) \\end{cases}",
    "description": "Core reduction rule for any linear inequality.",
    "variables": [
      {
        "symbol": "ax + b > 0 \\quad (a \\ne 0)",
        "meaning": "A statement involving a linear polynomial and an inequality relation (\\(>\\), \\(\\ge\\), \\(<\\), \\(\\le\\)).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "> \\;\\text{or}\\; < \\;(\\text{strict}); \\quad \\ge \\;\\text{or}\\; \\le \\;(\\text{non-strict})",
        "meaning": "Strict inequalities exclude the boundary endpoint; non-strict inequalities include the boundary endpoint.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x < y \\;\\text{and}\\; c < 0 \\implies cx > cy",
        "meaning": "Multiplying or dividing both sides of an inequality by any strictly negative real number reverses the direction of the inequality symbol.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign Inversion Visual Check: Whenever dividing by a negative coefficient (e.g. \\(-3x \\ge 12\\)), immediately draw an arrow flipping the symbol: \\(\\ge\\) becomes \\(\\le\\), giving \\(x \\le -4\\).",
    "commonTrap": "Cross-multiplying by a variable whose sign is unknown (e.g. \\(\\frac{5}{x - 2} < 3\\)). Correction: Subtract to one side: \\(\\frac{5 - 3(x - 2)}{x - 2} < 0\\) and use the wavy curve method.",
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
    "category": "Linear Inequalities in One Variable",
    "title": "Zero Coefficient Edge Cases (a = 0)",
    "latex": "0x + b > 0 \\implies \\begin{cases} x \\in \\mathbb{R} = (-\\infty, \\infty) & \\text{if } b > 0 \\;(\\text{Always True}) \\\\[4pt] x \\in \\emptyset & \\text{if } b \\le 0 \\;(\\text{No Solution}) \\end{cases}",
    "description": "Degenerate inequality outcomes.",
    "variables": [
      {
        "symbol": "ax + b > 0 \\quad (a \\ne 0)",
        "meaning": "A statement involving a linear polynomial and an inequality relation (\\(>\\), \\(\\ge\\), \\(<\\), \\(\\le\\)).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "> \\;\\text{or}\\; < \\;(\\text{strict}); \\quad \\ge \\;\\text{or}\\; \\le \\;(\\text{non-strict})",
        "meaning": "Strict inequalities exclude the boundary endpoint; non-strict inequalities include the boundary endpoint.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x < y \\;\\text{and}\\; c < 0 \\implies cx > cy",
        "meaning": "Multiplying or dividing both sides of an inequality by any strictly negative real number reverses the direction of the inequality symbol.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign Inversion Visual Check: Whenever dividing by a negative coefficient (e.g. \\(-3x \\ge 12\\)), immediately draw an arrow flipping the symbol: \\(\\ge\\) becomes \\(\\le\\), giving \\(x \\le -4\\).",
    "commonTrap": "Forgetting to reverse the inequality symbol when dividing by a negative number. Correction: Always flip symbol: \\(-2x > 6 \\implies x < -3\\).",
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
    "category": "Linear Inequalities in One Variable",
    "title": "Fraction Clearing Rule",
    "latex": "\\frac{ax + b}{k} > c \\implies \\begin{cases} ax + b > k c & \\text{if } k > 0 \\\\[4pt] ax + b < k c & \\text{if } k < 0 \\end{cases}",
    "description": "Clearing constant denominators requires checking the sign of k.",
    "variables": [
      {
        "symbol": "ax + b > 0 \\quad (a \\ne 0)",
        "meaning": "A statement involving a linear polynomial and an inequality relation (\\(>\\), \\(\\ge\\), \\(<\\), \\(\\le\\)).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "> \\;\\text{or}\\; < \\;(\\text{strict}); \\quad \\ge \\;\\text{or}\\; \\le \\;(\\text{non-strict})",
        "meaning": "Strict inequalities exclude the boundary endpoint; non-strict inequalities include the boundary endpoint.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x < y \\;\\text{and}\\; c < 0 \\implies cx > cy",
        "meaning": "Multiplying or dividing both sides of an inequality by any strictly negative real number reverses the direction of the inequality symbol.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Sign Inversion Visual Check: Whenever dividing by a negative coefficient (e.g. \\(-3x \\ge 12\\)), immediately draw an arrow flipping the symbol: \\(\\ge\\) becomes \\(\\le\\), giving \\(x \\le -4\\).",
    "commonTrap": "Cross-multiplying by a variable whose sign is unknown (e.g. \\(\\frac{5}{x - 2} < 3\\)). Correction: Subtract to one side: \\(\\frac{5 - 3(x - 2)}{x - 2} < 0\\) and use the wavy curve method.",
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
    "category": "Graphical Representation and Combined Inequalities",
    "title": "Interval Conversion Table",
    "latex": "\\begin{cases} x > a \\iff (a, \\infty), & x \\ge a \\iff [a, \\infty) \\\\[4pt] x < b \\iff (-\\infty, b), & x \\le b \\iff (-\\infty, b] \\\\[4pt] a < x < b \\iff (a, b), & a \\le x \\le b \\iff [a, b] \\end{cases}",
    "description": "Translates inequality relations into standard mathematical intervals.",
    "variables": [
      {
        "symbol": "(a, b), \\; [a, b], \\; [a, b), \\; (a, b]",
        "meaning": "Parentheses \\(()\\) denote open (excluded) boundaries; square brackets \\([]\\) denote closed (included) boundaries. Infinity \\(\\pm \\infty\\) is ALWAYS open.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\cap B \\iff x \\in A \\;\\text{AND}\\; x \\in B",
        "meaning": "Solutions that satisfy BOTH inequalities simultaneously. Represents the overlapping region on the number line.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\cup B \\iff x \\in A \\;\\text{OR}\\; x \\in B",
        "meaning": "Solutions that satisfy AT LEAST ONE of the inequalities. Represents the combined coverage of both regions on the number line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Three-Part Inequality Direct Operation: In \\(1 \\le 2x - 3 \\le 7\\), add 3 to all THREE parts simultaneously: \\(4 \\le 2x \\le 10\\). Divide by 2: \\(2 \\le x \\le 5\\). Solution is \\([2, 5]\\).",
    "commonTrap": "Writing \\([-\\infty, 5]\\) with a closed bracket on negative infinity. Correction: Infinity must always carry an open parenthesis: \\((-\\infty, 5]\\).",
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
    "category": "Graphical Representation and Combined Inequalities",
    "title": "Modulus Bounded Interval (Inside / Between)",
    "latex": "|x - a| < r \\iff a - r < x < a + r \\iff x \\in (a - r, a + r) \\quad (r > 0)",
    "description": "Bounded interval centered at a with radius r.",
    "variables": [
      {
        "symbol": "(a, b), \\; [a, b], \\; [a, b), \\; (a, b]",
        "meaning": "Parentheses \\(()\\) denote open (excluded) boundaries; square brackets \\([]\\) denote closed (included) boundaries. Infinity \\(\\pm \\infty\\) is ALWAYS open.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\cap B \\iff x \\in A \\;\\text{AND}\\; x \\in B",
        "meaning": "Solutions that satisfy BOTH inequalities simultaneously. Represents the overlapping region on the number line.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\cup B \\iff x \\in A \\;\\text{OR}\\; x \\in B",
        "meaning": "Solutions that satisfy AT LEAST ONE of the inequalities. Represents the combined coverage of both regions on the number line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Instant Modulus Centering: To write \\([2, 8]\\) as a modulus inequality: Center \\(a = (2 + 8)/2 = 5\\), Radius \\(r = (8 - 2)/2 = 3\\). Equation is \\(|x - 5| \\le 3\\).",
    "commonTrap": "Confusing AND with OR in word problems. Correction: AND = intersection (both must hold); OR = union (either holds).",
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
    "category": "Graphical Representation and Combined Inequalities",
    "title": "Modulus Exterior Rays (Outside)",
    "latex": "|x - a| > r \\iff x < a - r \\quad \\text{OR} \\quad x > a + r \\iff x \\in (-\\infty, a - r) \\cup (a + r, \\infty)",
    "description": "Disjoint outward rays further than r from center a.",
    "variables": [
      {
        "symbol": "(a, b), \\; [a, b], \\; [a, b), \\; (a, b]",
        "meaning": "Parentheses \\(()\\) denote open (excluded) boundaries; square brackets \\([]\\) denote closed (included) boundaries. Infinity \\(\\pm \\infty\\) is ALWAYS open.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\cap B \\iff x \\in A \\;\\text{AND}\\; x \\in B",
        "meaning": "Solutions that satisfy BOTH inequalities simultaneously. Represents the overlapping region on the number line.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\cup B \\iff x \\in A \\;\\text{OR}\\; x \\in B",
        "meaning": "Solutions that satisfy AT LEAST ONE of the inequalities. Represents the combined coverage of both regions on the number line.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex analysis."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, functional analysis, and algebraic transformation.",
    "iiserTips": "Three-Part Inequality Direct Operation: In \\(1 \\le 2x - 3 \\le 7\\), add 3 to all THREE parts simultaneously: \\(4 \\le 2x \\le 10\\). Divide by 2: \\(2 \\le x \\le 5\\). Solution is \\([2, 5]\\).",
    "commonTrap": "Expanding \\(|x - 3| < -2\\) as \\(2 < x - 3 < -2\\). Correction: Recognize immediately: \\(|x - 3| < -2\\) has no solution (\\(\\emptyset\\)).",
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
    "category": "Complex & Quadratics",
    "severity": "critical",
    "title": "Stating that the imaginary part of 3 + 4i is 4i",
    "description": "Stating that the imaginary part of 3 + 4i is 4i.",
    "wrongAssumption": "Stating that the imaginary part of 3 + 4i is 4i.",
    "correctRule": "Im(z) is strictly the real coefficient 4, never containing i.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Stating that the imaginary part of 3 + 4i is 4i.."
  },
  {
    "id": "trap-02",
    "category": "Complex & Quadratics",
    "severity": "high",
    "title": "Comparing two arbitrary complex numbers: writing 2 + 3i > 1 + i",
    "description": "Comparing two arbitrary complex numbers: writing 2 + 3i > 1 + i.",
    "wrongAssumption": "Comparing two arbitrary complex numbers: writing 2 + 3i > 1 + i.",
    "correctRule": "No ordering exists in ℂ. Inequalities can only compare real numbers or moduli.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Comparing two arbitrary complex numbers: writing 2 + 3i > 1 + i.."
  },
  {
    "id": "trap-03",
    "category": "Complex & Quadratics",
    "severity": "medium",
    "title": "Assuming √(a)√(b) = √(ab) holds for all real numbers",
    "description": "Assuming √(a)√(b) = √(ab) holds for all real numbers.",
    "wrongAssumption": "Assuming √(a)√(b) = √(ab) holds for all real numbers.",
    "correctRule": "Fails when both are negative: √(-2)√(-3) = i√2 · i√3 = -√6, not +√6.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming √(a)√(b) = √(ab) holds for all real numbers.."
  },
  {
    "id": "trap-04",
    "category": "Complex & Quadratics",
    "severity": "critical",
    "title": "Assuming i³ = 1",
    "description": "Assuming i³ = 1.",
    "wrongAssumption": "Assuming i³ = 1.",
    "correctRule": "i³ = i² · i = -1 · i = -i. Only multiples of 4 give 1 (i⁴ = 1).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming i³ = 1.."
  },
  {
    "id": "trap-05",
    "category": "Complex & Quadratics",
    "severity": "high",
    "title": "Adding complex numbers by multiplying parts",
    "description": "Adding complex numbers by multiplying parts.",
    "wrongAssumption": "Adding complex numbers by multiplying parts.",
    "correctRule": "Addition is component-wise: (a+ib) + (c+id) = (a+c) + i(b+d).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Adding complex numbers by multiplying parts.."
  },
  {
    "id": "trap-06",
    "category": "Complex & Quadratics",
    "severity": "medium",
    "title": "Multiplying complex numbers component-wise: (a+ib)(c+id) = ac + i(bd)",
    "description": "Multiplying complex numbers component-wise: (a+ib)(c+id) = ac + i(bd).",
    "wrongAssumption": "Multiplying complex numbers component-wise: (a+ib)(c+id) = ac + i(bd).",
    "correctRule": "Distribute via FOIL and apply i² = -1: (ac - bd) + i(ad + bc).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Multiplying complex numbers component-wise: (a+ib)(c+id) = ac + i(bd).."
  },
  {
    "id": "trap-07",
    "category": "Complex & Quadratics",
    "severity": "critical",
    "title": "Splitting complex fractions: 1/(a + ib) = 1/a + 1/(ib)",
    "description": "Splitting complex fractions: 1/(a + ib) = 1/a + 1/(ib).",
    "wrongAssumption": "Splitting complex fractions: 1/(a + ib) = 1/a + 1/(ib).",
    "correctRule": "Fractions cannot split denominators. Multiply by conjugate: (a - ib)/(a² + b²).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Splitting complex fractions: 1/(a + ib) = 1/a + 1/(ib).."
  },
  {
    "id": "trap-08",
    "category": "Complex & Quadratics",
    "severity": "high",
    "title": "Confusing |z|² with z²",
    "description": "Confusing |z|² with z².",
    "wrongAssumption": "Confusing |z|² with z².",
    "correctRule": "|z|² = a² + b² (pure real scalar); z² = (a² - b²) + 2abi (complex number).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Confusing |z|² with z².."
  },
  {
    "id": "trap-09",
    "category": "Complex & Quadratics",
    "severity": "medium",
    "title": "Assuming |z₁ + z₂| = |z₁| + |z₂|",
    "description": "Assuming |z₁ + z₂| = |z₁| + |z₂|.",
    "wrongAssumption": "Assuming |z₁ + z₂| = |z₁| + |z₂|.",
    "correctRule": "By Triangle Inequality: |z₁ + z₂| ≤ |z₁| + |z₂|. Equality holds iff Arg(z₁) = Arg(z₂).",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assuming |z₁ + z₂| = |z₁| + |z₂|.."
  },
  {
    "id": "trap-10",
    "category": "Complex & Quadratics",
    "severity": "critical",
    "title": "Claiming Arg(0) = 0",
    "description": "Claiming Arg(0) = 0.",
    "wrongAssumption": "Claiming Arg(0) = 0.",
    "correctRule": "The argument of 0 is mathematically undefined because 0 points in no direction.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Claiming Arg(0) = 0.."
  },
  {
    "id": "trap-11",
    "category": "Complex & Quadratics",
    "severity": "high",
    "title": "Calculating Arg(z) solely as arctan(b/a)",
    "description": "Calculating Arg(z) solely as arctan(b/a).",
    "wrongAssumption": "Calculating Arg(z) solely as arctan(b/a).",
    "correctRule": "arctan fails quadrant detection (e.g. -1 - i gives arctan(1) = π/4 instead of -3π/4). Always use quadrant adjustment.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Calculating Arg(z) solely as arctan(b/a).."
  },
  {
    "id": "trap-12",
    "category": "Complex & Quadratics",
    "severity": "medium",
    "title": "Assigning Arg(-5) = -π instead of π",
    "description": "Assigning Arg(-5) = -π instead of π.",
    "wrongAssumption": "Assigning Arg(-5) = -π instead of π.",
    "correctRule": "Principal argument interval is (-π, π]. The negative real axis carries Arg = π strictly.",
    "trapScenario": "IISER IAT examiners design options specifically matching this error: Assigning Arg(-5) = -π instead of π.."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "Find real values of (x) and (y) such that ((3x - 2) + i(y + 4) = 7 - 2i)",
    "module": "Introduction to Complex Numbers",
    "given": "Find real values of \\(x\\) and \\(y\\) such that \\((3x - 2) + i(y + 4) = 7 - 2i\\).",
    "formula": "Equating components turns 1 complex equation into 2 independent linear equations.",
    "calculation": "Equate real parts: \\(3x - 2 = 7 \\implies 3x = 9 \\implies x = 3\\). -> Equate imaginary parts: \\(y + 4 = -2 \\implies y = -6\\). -> Conclude: \\(x = 3, y = -6\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Equating components turns 1 complex equation into 2 independent linear equations."
  },
  {
    "id": "test-02",
    "title": "Express (frac2 + 3i1 - 2i) in standard (a + ib) form",
    "module": "Algebra of Complex Numbers",
    "given": "Express \\(\\frac{2 + 3i}{1 - 2i}\\) in standard \\(a + ib\\) form.",
    "formula": "Conjugate multiplication turns complex division into real scalar division.",
    "calculation": "Multiply numerator and denominator by conjugate \\(1 + 2i\\): \\(\\frac{(2 + 3i)(1 + 2i)}{(1 - 2i)(1 + 2i)}\\). -> Expand numerator: \\(2(1) + 2(2i) + 3i(1) + 3i(2i) = 2 + 4i + 3i + 6(-1) = -4 + 7i\\). -> Simplify denominator: \\(1^2 + (-2)^2 = 1 + 4 = 5\\). -> Combine: \\(-\\frac{4}{5} + \\frac{7}{5}i\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Conjugate multiplication turns complex division into real scalar division."
  },
  {
    "id": "test-03",
    "title": "Evaluate (i^2023 + i^2024 + i^2025 + i^2026)",
    "module": "Powers of i and Algebraic Simplification",
    "given": "Evaluate \\(i^{2023} + i^{2024} + i^{2025} + i^{2026}\\).",
    "formula": "Any block of 4 consecutive powers of i sums to zero.",
    "calculation": "Notice these are 4 consecutive integer powers: \\(2023, 2024, 2025, 2026\\). -> Factor out \\(i^{2023}\\): \\(i^{2023}(1 + i + i^2 + i^3)\\). -> Since \\(1 + i - 1 - i = 0\\), the entire sum is \\(i^{2023} \\times 0 = 0\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Any block of 4 consecutive powers of i sums to zero."
  },
  {
    "id": "test-04",
    "title": "If (|z| = 2), find the maximum and minimum values of (|z + 3 - 4i|)",
    "module": "Modulus and Conjugate",
    "given": "If \\(|z| = 2\\), find the maximum and minimum values of \\(|z + 3 - 4i|\\).",
    "formula": "Triangle inequality gives instantaneous bounds for distances from circles.",
    "calculation": "Rewrite expression as distance from \\(w = -(3 - 4i) = -3 + 4i\\): \\(|z - (-3 + 4i)|\\). -> Calculate modulus of center: \\(|-3 + 4i| = \\sqrt{(-3)^2 + 4^2} = 5\\). -> Apply triangle inequality bounds: \\(|z| = 2\\), distance to origin is 5. -> \\(\\max = 5 + 2 = 7\\); \\(\\min = |5 - 2| = 3\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Triangle inequality gives instantaneous bounds for distances from circles."
  },
  {
    "id": "test-05",
    "title": "Find the midpoint and length of the segment connecting (z_1 = 1 + 5i) and (z_2 = 7 - 3i)",
    "module": "Argand Plane and Geometric Interpretation",
    "given": "Find the midpoint and length of the segment connecting \\(z_1 = 1 + 5i\\) and \\(z_2 = 7 - 3i\\).",
    "formula": "Midpoint is average of numbers; distance is modulus of difference.",
    "calculation": "Midpoint: \\(z_{\\text{mid}} = \\frac{(1 + 7) + (5 - 3)i}{2} = \\frac{8 + 2i}{2} = 4 + i\\). -> Length: \\(|z_1 - z_2| = |(1 - 7) + (5 - (-3))i| = |-6 + 8i| = \\sqrt{(-6)^2 + 8^2} = 10\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Midpoint is average of numbers; distance is modulus of difference."
  },
  {
    "id": "test-06",
    "title": "Convert (z = -1 - isqrt3) into polar form",
    "module": "Argument and Polar Representation",
    "given": "Convert \\(z = -1 - i\\sqrt{3}\\) into polar form.",
    "formula": "Quadrant III requires subtracting alpha from pi and negating.",
    "calculation": "Calculate modulus: \\(r = \\sqrt{(-1)^2 + (-\\sqrt{3})^2} = \\sqrt{1 + 3} = 2\\). -> Find acute reference angle: \\(\\tan\\alpha = |-\\sqrt{3}/(-1)| = \\sqrt{3} \\implies \\alpha = \\pi/3\\). -> Identify quadrant: \\(a < 0, b < 0 \\implies\\) Quadrant III. -> Calculate principal argument: \\(\\theta = -(\\pi - \\pi/3) = -2\\pi/3\\). -> Write polar form: \\(2[\\cos(-2\\pi/3) + i\\sin(-2\\pi/3)]\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Quadrant III requires subtracting alpha from pi and negating."
  },
  {
    "id": "test-07",
    "title": "If (z = 3 + 4i), what complex number results from rotating (z) counterclockwise by (90^circ)?",
    "module": "Geometric Interpretation of Complex Operations",
    "given": "If \\(z = 3 + 4i\\), what complex number results from rotating \\(z\\) counterclockwise by \\(90^\\circ\\)?",
    "formula": "Multiplication by i swaps components: (a, b) -> (-b, a).",
    "calculation": "Counterclockwise rotation by \\(90^\\circ\\) corresponds to multiplying by \\(i\\). -> Compute: \\(i(3 + 4i) = 3i + 4i^2 = 3i - 4 = -4 + 3i\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Multiplication by i swaps components: (a, b) -> (-b, a)."
  },
  {
    "id": "test-08",
    "title": "Identify the locus of (z) satisfying (|z - 2i| = |z + 2i|)",
    "module": "Complex Number Loci and Inequalities",
    "given": "Identify the locus of \\(z\\) satisfying \\(|z - 2i| = |z + 2i|\\).",
    "formula": "Equal distance from 2i and -2i identifies the real axis.",
    "calculation": "Recognize form: \\(|z - z_1| = |z - z_2|\\) with \\(z_1 = 2i\\) and \\(z_2 = -2i\\). -> The segment connects \\((0, 2)\\) and \\((0, -2)\\) along the imaginary axis. -> The perpendicular bisector passes through midpoint \\((0, 0)\\) and is horizontal. -> Therefore, the locus is the entire Real Axis: \\(\\text{Im}(z) = 0\\) (or \\(y = 0\\)).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Equal distance from 2i and -2i identifies the real axis."
  },
  {
    "id": "test-09",
    "title": "Form the monic polynomial of lowest degree with real coefficients having roots 1 and (2 + i)",
    "module": "Fundamental Theorem of Algebra",
    "given": "Form the monic polynomial of lowest degree with real coefficients having roots 1 and \\(2 + i\\).",
    "formula": "Conjugate pairs combine into irreducible real quadratics.",
    "calculation": "Since coefficients must be real, the non-real root \\(2 + i\\) must have its conjugate \\(2 - i\\) as a root. -> The three roots are \\(1\\), \\(2 + i\\), and \\(2 - i\\). -> Combine the conjugate pair into a real quadratic: \\((x - (2 + i))(x - (2 - i)) = (x - 2)^2 - i^2 = x^2 - 4x + 5\\). -> Multiply by linear factor \\((x - 1)\\): \\((x - 1)(x^2 - 4x + 5) = x^3 - 5x^2 + 9x - 5\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Conjugate pairs combine into irreducible real quadratics."
  },
  {
    "id": "test-10",
    "title": "Solve (x^2 - 4x + 13 = 0) over the complex numbers",
    "module": "Quadratic Equations and Solution Methods",
    "given": "Solve \\(x^2 - 4x + 13 = 0\\) over the complex numbers.",
    "formula": "Negative discriminant directly yields complex conjugate roots.",
    "calculation": "Identify coefficients: \\(a = 1, b = -4, c = 13\\). -> Calculate discriminant: \\(D = (-4)^2 - 4(1)(13) = 16 - 52 = -36 < 0\\). -> Apply quadratic formula: \\(x = \\frac{-(-4) \\pm \\sqrt{-36}}{2(1)} = \\frac{4 \\pm 6i}{2} = 2 \\pm 3i\\).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Negative discriminant directly yields complex conjugate roots."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Classification of Numbers in the Complex Plane",
    "subtitle": "Rigorous reference properties and classifications in Introduction to Complex Numbers",
    "headers": [
      "Classification",
      "Algebraic Condition",
      "Canonical Example",
      "Argand Plane Position"
    ],
    "rows": [
      [
        "Purely Real",
        "b = \\text{Im}(z) = 0",
        "z = 5 = 5 + 0i",
        "Lies strictly on the horizontal Real Axis"
      ],
      [
        "Purely Imaginary",
        "a = \\text{Re}(z) = 0, \\; b \\ne 0",
        "z = -3i = 0 - 3i",
        "Lies strictly on the vertical Imaginary Axis"
      ],
      [
        "General Complex",
        "a \\ne 0, \\; b \\ne 0",
        "z = 3 + 4i",
        "Interior of one of the 4 quadrants"
      ],
      [
        "Zero Complex Number",
        "a = 0 \\;\\text{and}\\; b = 0",
        "z = 0 = 0 + 0i",
        "The Origin (0, 0)"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t02",
    "title": "T02: Field Properties of Complex Numbers",
    "subtitle": "Rigorous reference properties and classifications in Algebra of Complex Numbers",
    "headers": [
      "Property",
      "Addition (z₁ + z₂)",
      "Multiplication (z₁ · z₂)",
      "Condition / Note"
    ],
    "rows": [
      [
        "Closure",
        "z_1 + z_2 \\in \\mathbb{C}",
        "z_1 z_2 \\in \\mathbb{C}",
        "Always produces a complex number"
      ],
      [
        "Commutativity",
        "z_1 + z_2 = z_2 + z_1",
        "z_1 z_2 = z_2 z_1",
        "Order of operands does not matter"
      ],
      [
        "Identity Element",
        "0 = 0 + 0i",
        "1 = 1 + 0i",
        "z + 0 = z, \\; z \\cdot 1 = z"
      ],
      [
        "Inverse Element",
        "-z = -a - ib",
        "z^{-1} = \\frac{\\bar{z}}{|z|^2}",
        "z + (-z) = 0, \\; z \\cdot z^{-1} = 1 \\;(z \\ne 0)"
      ],
      [
        "Distributivity",
        "z_1(z_2 + z_3) = z_1 z_2 + z_1 z_3",
        "Multiplication distributes over addition",
        "Forms an algebraic field"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t03",
    "title": "T03: Modular Reductions of iⁿ",
    "subtitle": "Rigorous reference properties and classifications in Powers of i and Algebraic Simplification",
    "headers": [
      "Remainder r = n mod 4",
      "Value of iⁿ",
      "Geometric Angle",
      "Negative Exponent Equivalent"
    ],
    "rows": [
      [
        "r = 0",
        "1",
        "0° / 360°",
        "i^{-4k} = 1"
      ],
      [
        "r = 1",
        "i",
        "+90° (North)",
        "i^{-3} = i"
      ],
      [
        "r = 2",
        "-1",
        "180° (West)",
        "i^{-2} = -1"
      ],
      [
        "r = 3",
        "-i",
        "270° / -90° (South)",
        "i^{-1} = -i"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t04",
    "title": "T04: Properties of Modulus vs Conjugate",
    "subtitle": "Rigorous reference properties and classifications in Modulus and Conjugate",
    "headers": [
      "Property",
      "Algebraic Expression",
      "Geometric Meaning",
      "Key Checkpoint"
    ],
    "rows": [
      [
        "Self-conjugate",
        "z = \\bar{z} \\iff \\text{Im}(z) = 0",
        "Point lies on Real Axis",
        "z is purely real"
      ],
      [
        "Anti-conjugate",
        "z = -\\bar{z} \\iff \\text{Re}(z) = 0",
        "Point lies on Imaginary Axis",
        "z is purely imaginary"
      ],
      [
        "Modulus of Conjugate",
        "|\\bar{z}| = |z| = |-z| = |-\\bar{z}|",
        "All 4 points equidistant from origin",
        "Distance is sign-invariant"
      ],
      [
        "Unimodular Condition",
        "|z| = 1 \\implies \\bar{z} = 1/z",
        "Point lies on the unit circle",
        "Crucial for simplification"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t05",
    "title": "T05: Four Quadrants in the Argand Plane",
    "subtitle": "Rigorous reference properties and classifications in Argand Plane and Geometric Interpretation",
    "headers": [
      "Quadrant / Location",
      "Sign of a = Re(z)",
      "Sign of b = Im(z)",
      "Principal Argument Range",
      "Example Point"
    ],
    "rows": [
      [
        "Quadrant I",
        "a > 0",
        "b > 0",
        "0 < \\theta < \\pi/2",
        "z = 2 + 3i"
      ],
      [
        "Quadrant II",
        "a < 0",
        "b > 0",
        "\\pi/2 < \\theta < \\pi",
        "z = -2 + 3i"
      ],
      [
        "Quadrant III",
        "a < 0",
        "b < 0",
        "-\\pi < \\theta < -\\pi/2",
        "z = -2 - 3i"
      ],
      [
        "Quadrant IV",
        "a > 0",
        "b < 0",
        "-\\pi/2 < \\theta < 0",
        "z = 2 - 3i"
      ],
      [
        "Positive Real Axis",
        "a > 0",
        "b = 0",
        "\\theta = 0",
        "z = 4"
      ],
      [
        "Negative Real Axis",
        "a < 0",
        "b = 0",
        "\\theta = \\pi",
        "z = -4"
      ],
      [
        "Positive Imag Axis",
        "a = 0",
        "b > 0",
        "\\theta = \\pi/2",
        "z = 4i"
      ],
      [
        "Negative Imag Axis",
        "a = 0",
        "b < 0",
        "\\theta = -\\pi/2",
        "z = -4i"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t06",
    "title": "T06: Canonical Polar Forms for Common Complex Numbers",
    "subtitle": "Rigorous reference properties and classifications in Argument and Polar Representation",
    "headers": [
      "Cartesian z",
      "Modulus r",
      "Reference Angle α",
      "Principal Arg θ",
      "Polar Representation"
    ],
    "rows": [
      [
        "1 + i",
        "\\sqrt{2}",
        "\\pi/4",
        "\\pi/4",
        "\\sqrt{2}[\\cos(\\pi/4) + i\\sin(\\pi/4)]"
      ],
      [
        "-1 + i",
        "\\sqrt{2}",
        "\\pi/4",
        "3\\pi/4",
        "\\sqrt{2}[\\cos(3\\pi/4) + i\\sin(3\\pi/4)]"
      ],
      [
        "-1 - i",
        "\\sqrt{2}",
        "\\pi/4",
        "-3\\pi/4",
        "\\sqrt{2}[\\cos(-3\\pi/4) + i\\sin(-3\\pi/4)]"
      ],
      [
        "1 - i",
        "\\sqrt{2}",
        "\\pi/4",
        "-\\pi/4",
        "\\sqrt{2}[\\cos(-\\pi/4) + i\\sin(-\\pi/4)]"
      ],
      [
        "1 + i\\sqrt{3}",
        "2",
        "\\pi/3",
        "\\pi/3",
        "2[\\cos(\\pi/3) + i\\sin(\\pi/3)]"
      ],
      [
        "-\\sqrt{3} + i",
        "2",
        "\\pi/6",
        "5\\pi/6",
        "2[\\cos(5\\pi/6) + i\\sin(5\\pi/6)]"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t07",
    "title": "T07: Geometric Transformation Matrix",
    "subtitle": "Rigorous reference properties and classifications in Geometric Interpretation of Complex Operations",
    "headers": [
      "Operation",
      "Transformation Effect",
      "Modulus Change",
      "Argument Change"
    ],
    "rows": [
      [
        "Multiply by i",
        "Rotate +90° counterclockwise",
        "Modulus unchanged (|i| = 1)",
        "\\theta \\to \\theta + \\pi/2"
      ],
      [
        "Multiply by -i",
        "Rotate 90° clockwise",
        "Modulus unchanged (|-i| = 1)",
        "\\theta \\to \\theta - \\pi/2"
      ],
      [
        "Multiply by -1",
        "Point reflection through origin (180°)",
        "Modulus unchanged (|-1| = 1)",
        "\\theta \\to \\theta + \\pi"
      ],
      [
        "Conjugation z̄",
        "Reflection across Real Axis",
        "Modulus unchanged (|z̄| = |z|)",
        "\\theta \\to -\\theta"
      ],
      [
        "Multiply by k > 0",
        "Pure scaling / dilation along same ray",
        "Scaled by k",
        "Argument unchanged"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  },
  {
    "id": "t08",
    "title": "T08: Standard Complex Loci Directory",
    "subtitle": "Rigorous reference properties and classifications in Complex Number Loci and Inequalities",
    "headers": [
      "Complex Equation / Inequality",
      "Geometric Locus Description",
      "Boundary Status",
      "IISER Exam Tip"
    ],
    "rows": [
      [
        "|z - z_0| = r",
        "Circle centered at z₀ of radius r",
        "Solid boundary line",
        "Points strictly on the perimeter"
      ],
      [
        "|z - z_0| \\le r",
        "Closed circular disk",
        "Solid boundary included",
        "Interior plus perimeter"
      ],
      [
        "|z - z_0| < r",
        "Open circular disk",
        "Dashed boundary excluded",
        "Strictly interior points"
      ],
      [
        "|z - z_1| = |z - z_2|",
        "Perpendicular bisector of z₁z₂",
        "Straight line",
        "If z₁ = a, z₂ = -a, bisector is imaginary axis"
      ],
      [
        "\\text{Re}(z) = c",
        "Vertical line x = c",
        "Straight vertical line",
        "Infinite extent parallel to Im axis"
      ],
      [
        "\\text{Im}(z) = d",
        "Horizontal line y = d",
        "Straight horizontal line",
        "Infinite extent parallel to Re axis"
      ]
    ],
    "keyTakeaway": "Essential property table for rapid elimination of incorrect IISER IAT options."
  }
];

export const SEARCH_CHIPS: string[] = [
  "imaginary unit i powers cycle i -1 -i 1",
  "complex number cartesian form z = x + iy",
  "modulus |z| = sqrt(x^2 + y^2) euclidean distance",
  "conjugate z* = x - iy reflection across real axis",
  "modulus squared identity z z* = |z|^2",
  "triangle inequality |z1 + z2| <= |z1| + |z2|",
  "reverse triangle inequality |z1 - z2| >= ||z1| - |z2||",
  "polar form z = r (cos theta + i sin theta)",
  "Euler form z = r e^(i theta)",
  "principal argument Arg(z) interval (-pi, pi]",
  "De Moivre theorem (cos theta + i sin theta)^n",
  "cube roots of unity 1 omega omega^2 properties",
  "1 + omega + omega^2 = 0 and omega^3 = 1",
  "distance formula between complex numbers |z1 - z2|",
  "circle locus equation |z - z0| = r",
  "perpendicular bisector locus |z - z1| = |z - z2|",
  "fundamental theorem of algebra n roots in C",
  "quadratic formula roots x = (-b +- sqrt(D)) / (2a)",
  "discriminant D = b^2 - 4ac real equal complex roots",
  "Vieta formulas sum of roots -b/a product c/a",
  "difference of roots |alpha - beta| = sqrt(D) / |a|",
  "symmetric expressions of roots alpha^2 + beta^2",
  "condition for common root between two quadratics",
  "sign of quadratic expression vertex (-b/2a, -D/4a)",
  "linear inequalities in one variable algebraic solution",
  "multiplying negative flips inequality sign",
  "wavy curve method sign scheme test points",
  "rational inequalities denominator cannot be zero",
  "modulus inequalities |x| <= a iff -a <= x <= a",
  "modulus inequalities |x| >= a iff x <= -a or x >= a"
];
