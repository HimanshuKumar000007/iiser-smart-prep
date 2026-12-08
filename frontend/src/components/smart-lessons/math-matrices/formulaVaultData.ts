// =======================================================================
// IISER SmartPrep — Matrices & Determinants Formula Vault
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
    "title": "Introduction, Notation, Order and Equality of Matrices",
    "shortTitle": "Order & Equality",
    "cardCount": 2,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Types of Matrices",
    "shortTitle": "Matrix Types",
    "cardCount": 3,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Matrix Addition, Subtraction and Scalar Multiplication",
    "shortTitle": "Addition & Scaling",
    "cardCount": 2,
    "icon": "Zap",
    "accent": "emerald"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Matrix Multiplication and Its Properties",
    "shortTitle": "Multiplication",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "purple"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Transpose, Symmetric and Skew-Symmetric Matrices",
    "shortTitle": "Transpose & Symmetry",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Elementary Row and Column Operations",
    "shortTitle": "Elementary Ops",
    "cardCount": 2,
    "icon": "BookOpen",
    "accent": "amber"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Invertible Matrices and Uniqueness of Inverse",
    "shortTitle": "Invertibility & Uniqueness",
    "cardCount": 2,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Determinants of Matrices up to 3 × 3",
    "shortTitle": "Determinants up to 3×3",
    "cardCount": 3,
    "icon": "Sigma",
    "accent": "purple"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Properties of Determinants",
    "shortTitle": "Determinant Properties",
    "cardCount": 2,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Minors, Cofactors and Expansion",
    "shortTitle": "Minors & Cofactors",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "amber"
  },
  {
    "id": "m11",
    "number": 11,
    "title": "Geometrical Applications of Determinants",
    "shortTitle": "Geometric Apps & Area",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "emerald"
  },
  {
    "id": "m12",
    "number": 12,
    "title": "Adjoint and Inverse of a Square Matrix",
    "shortTitle": "Adjoint & Inverse",
    "cardCount": 2,
    "icon": "BookOpen",
    "accent": "purple"
  },
  {
    "id": "m13",
    "number": 13,
    "title": "Inverse Using Elementary Transformations",
    "shortTitle": "Gauss-Jordan Inversion",
    "cardCount": 2,
    "icon": "Layers",
    "accent": "cyan"
  },
  {
    "id": "m14",
    "number": 14,
    "title": "Applications to Systems of Linear Equations",
    "shortTitle": "Linear Systems & Cramer",
    "cardCount": 3,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m15",
    "number": 15,
    "title": "Combined Matrix Algebra and Analytical Shortcuts",
    "shortTitle": "Analytical Toolkit",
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
    "category": "Introduction, Notation, Order and Equality of Matrices",
    "title": "General Matrix Representation",
    "latex": "A = [a_{ij}]_{m \\times n} = \\begin{bmatrix} a_{11} & a_{12} & \\dots & a_{1n} \\\\ a_{21} & a_{22} & \\dots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\dots & a_{mn} \\end{bmatrix}",
    "description": "m denotes the number of rows (horizontal), n denotes columns (vertical). Total elements = mn.",
    "variables": [
      {
        "symbol": "A = [a_{ij}]_{m \\times n}",
        "meaning": "A rectangular arrangement of real or complex numbers, or functions, in rows and columns enclosed within square brackets [ ] or parentheses ( ).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m \\times n",
        "meaning": "The dimensions of a matrix having m rows and n columns. Total number of entries is given by the product mn.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "a_{ij}",
        "meaning": "The entry situated in the ith row and jth column, where 1 ≤ i ≤ m and 1 ≤ j ≤ n.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Matrix Construction from Formula: When elements are defined as a_{ij} = f(i, j), substitute row index i and column index j directly. For example, if a_{ij} = |i - 2j| in a 2×2 matrix: a_{11} = |1-2|=1, a_{12} = |1-4|=3, a_{21} = |2-2|=0, a_{22} = |2-4|=2.",
    "commonTrap": "Treating a matrix as a scalar number or evaluating it as a determinant. Correction: Use square brackets [ ] for matrices and vertical bars | | for determinants.",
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
    "category": "Introduction, Notation, Order and Equality of Matrices",
    "title": "Matrix Equality Criterion",
    "latex": "A = B \\iff \\text{order}(A) = \\text{order}(B) \\quad \\text{and} \\quad a_{ij} = b_{ij} \\quad \\forall i, j",
    "description": "Element-by-element equality must hold across every single index position.",
    "variables": [
      {
        "symbol": "A = [a_{ij}]_{m \\times n}",
        "meaning": "A rectangular arrangement of real or complex numbers, or functions, in rows and columns enclosed within square brackets [ ] or parentheses ( ).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "m \\times n",
        "meaning": "The dimensions of a matrix having m rows and n columns. Total number of entries is given by the product mn.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "a_{ij}",
        "meaning": "The entry situated in the ith row and jth column, where 1 ≤ i ≤ m and 1 ≤ j ≤ n.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Possible Orders for N Elements: Find all positive integer factorizations of N. For example, if N = 12 elements, the possible orders are 1×12, 12×1, 2×6, 6×2, 3×4, 4×3 (6 distinct orders). If N is prime (e.g. 13), only 1×N and N×1 are possible.",
    "commonTrap": "Writing order as columns × rows instead of rows × columns. Correction: Always remember \"RC\" (Row × Column, like Roman Catholic or Remote Control).",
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
    "category": "Types of Matrices",
    "title": "Inclusion Hierarchy of Diagonal Matrices",
    "latex": "\\text{Identity Matrix} \\subset \\text{Scalar Matrix} \\subset \\text{Diagonal Matrix} \\subset \\text{Square Matrix}",
    "description": "Every identity matrix is scalar; every scalar matrix is diagonal; every diagonal matrix is square.",
    "variables": [
      {
        "symbol": "1 \\times n \\quad \\& \\quad m \\times 1",
        "meaning": "A row matrix has exactly 1 row; a column matrix has exactly 1 column.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\times n",
        "meaning": "A matrix having an equal number of rows and columns (m = n).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{diag}(d_1, \\dots, d_n)",
        "meaning": "A square matrix where all non-diagonal entries are 0 (a_{ij} = 0 for i ≠ j).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Skew-Symmetric Verification: Check two conditions: (1) Main diagonal is strictly all zeros, and (2) Off-diagonal mirror pairs are exact negatives (a_{ij} = -a_{ji}).",
    "commonTrap": "Forgetting that diagonal entries of a real skew-symmetric matrix must be zero. Correction: Any matrix with non-zero diagonal entries cannot be skew-symmetric.",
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
    "category": "Types of Matrices",
    "title": "Skew-Symmetric Diagonal Condition",
    "latex": "A^T = -A \\implies a_{ii} = -a_{ii} \\implies 2a_{ii} = 0 \\implies a_{ii} = 0 \\quad \\forall i",
    "description": "Every main diagonal entry of a real skew-symmetric matrix must be identically zero.",
    "variables": [
      {
        "symbol": "1 \\times n \\quad \\& \\quad m \\times 1",
        "meaning": "A row matrix has exactly 1 row; a column matrix has exactly 1 column.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\times n",
        "meaning": "A matrix having an equal number of rows and columns (m = n).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{diag}(d_1, \\dots, d_n)",
        "meaning": "A square matrix where all non-diagonal entries are 0 (a_{ij} = 0 for i ≠ j).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Symmetric Matrix Check: Fold the matrix along the main diagonal. If mirror elements match (a_{12} = a_{21}, a_{13} = a_{31}, a_{23} = a_{32}), the matrix is symmetric.",
    "commonTrap": "Assuming every diagonal matrix is a scalar matrix. Correction: A scalar matrix requires all diagonal entries to be identical (e.g. diag(4, 4, 4)).",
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
    "category": "Types of Matrices",
    "title": "Supplementary Analytical Classifications",
    "latex": "\\begin{aligned} \\text{Idempotent}: &\\quad A^2 = A \\implies A^n = A \\\\ \\text{Involutory}: &\\quad A^2 = I \\implies A^{-1} = A \\\\ \\text{Nilpotent}: &\\quad A^k = O \\quad (k \\in \\mathbb{N}) \\\\ \\text{Orthogonal}: &\\quad A^T A = I \\implies A^{-1} = A^T \\end{aligned}",
    "description": "Power-invariant and self-inverse algebraic structures tested in IISER examination problems.",
    "variables": [
      {
        "symbol": "1 \\times n \\quad \\& \\quad m \\times 1",
        "meaning": "A row matrix has exactly 1 row; a column matrix has exactly 1 column.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "n \\times n",
        "meaning": "A matrix having an equal number of rows and columns (m = n).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\text{diag}(d_1, \\dots, d_n)",
        "meaning": "A square matrix where all non-diagonal entries are 0 (a_{ij} = 0 for i ≠ j).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Skew-Symmetric Verification: Check two conditions: (1) Main diagonal is strictly all zeros, and (2) Off-diagonal mirror pairs are exact negatives (a_{ij} = -a_{ji}).",
    "commonTrap": "Forgetting that diagonal entries of a real skew-symmetric matrix must be zero. Correction: Any matrix with non-zero diagonal entries cannot be skew-symmetric.",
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
    "category": "Matrix Addition, Subtraction and Scalar Multiplication",
    "title": "Properties of Matrix Addition",
    "latex": "\\begin{aligned} A + B &= B + A & (\\text{Commutative}) \\\\ (A + B) + C &= A + (B + C) & (\\text{Associative}) \\\\ A + O &= A & (\\text{Additive Identity}) \\\\ A + (-A) &= O & (\\text{Additive Inverse}) \\end{aligned}",
    "description": "Valid whenever matrices have compatible identical orders.",
    "variables": [
      {
        "symbol": "A + B = [a_{ij} + b_{ij}]",
        "meaning": "The matrix obtained by adding corresponding elements of two matrices of the same order.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A - B = [a_{ij} - b_{ij}]",
        "meaning": "Defined as A + (-B), subtracting corresponding elements of identical-order matrices.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\lambda A = [\\lambda a_{ij}]",
        "meaning": "Multiplying every element of matrix A by the real or complex scalar λ.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Solving Linear Matrix Equations: To solve 2X + 3A = B for matrix X: isolate X algebraically as X = ½(B - 3A). Compute 3A, subtract from B, then divide every entry by 2.",
    "commonTrap": "Attempting to add a row vector [1, 2, 3] to a column vector [[1], [2], [3]]. Correction: Only matrices with identical (m, n) can be added or subtracted.",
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
    "category": "Matrix Addition, Subtraction and Scalar Multiplication",
    "title": "Properties of Scalar Multiplication",
    "latex": "\\begin{aligned} k(A + B) &= kA + kB \\\\ (k + m)A &= kA + mA \\\\ k(mA) &= (km)A \\\\ 1A &= A, \\quad (-1)A = -A, \\quad 0A = O \\end{aligned}",
    "description": "Scalar multiplication distributes over both matrix addition and scalar addition.",
    "variables": [
      {
        "symbol": "A + B = [a_{ij} + b_{ij}]",
        "meaning": "The matrix obtained by adding corresponding elements of two matrices of the same order.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A - B = [a_{ij} - b_{ij}]",
        "meaning": "Defined as A + (-B), subtracting corresponding elements of identical-order matrices.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\lambda A = [\\lambda a_{ij}]",
        "meaning": "Multiplying every element of matrix A by the real or complex scalar λ.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Solving Linear Matrix Equations: To solve 2X + 3A = B for matrix X: isolate X algebraically as X = ½(B - 3A). Compute 3A, subtract from B, then divide every entry by 2.",
    "commonTrap": "Confusing scalar multiplication of a matrix with scalar multiplication of a determinant. Correction: For an n×n matrix: det(kA) = k^n det(A).",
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
    "category": "Matrix Multiplication and Its Properties",
    "title": "Matrix Multiplication Algorithm",
    "latex": "c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\dots + a_{in}b_{nj} = \\sum_{k=1}^n a_{ik}b_{kj}",
    "description": "Compute dot product between Row i of the first matrix and Column j of the second matrix.",
    "variables": [
      {
        "symbol": "A_{m \\times n} B_{n \\times p} = C_{m \\times p}",
        "meaning": "Matrix multiplication AB is valid if and only if inner dimensions match: columns of A = rows of B = n. The resulting product has outer dimensions m × p.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "c_{ij} = \\sum_{k=1}^n a_{ik} b_{kj}",
        "meaning": "The entry in the ith row and jth column of AB is the sum of products of corresponding entries of the ith row of A and the jth column of B.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AB = BA",
        "meaning": "Two square matrices of the same order commute if AB = BA. In general, matrices do not commute.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Compatibility Check: Write orders side-by-side: (m × n)(n × p). Inner numbers must be identical (n = n). Outer numbers give the product order (m × p).",
    "commonTrap": "Multiplying matrices element-wise: [a_{ij} · b_{ij}]. Correction: Use c_{ij} = ∑ a_{ik} b_{kj}.",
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
    "moduleId": 4,
    "category": "Matrix Multiplication and Its Properties",
    "title": "Core Algebraic Properties",
    "latex": "\\begin{aligned} (AB)C &= A(BC) & (\\text{Associative}) \\\\ A(B + C) &= AB + AC & (\\text{Left Distributive}) \\\\ (A + B)C &= AC + BC & (\\text{Right Distributive}) \\\\ AI_n &= A = I_m A & (\\text{Multiplicative Identity}) \\\\ AB &\\ne BA \\quad (\\text{in general}) & (\\text{Non-Commutative}) \\end{aligned}",
    "description": "All properties require compatible orders for multiplication and addition.",
    "variables": [
      {
        "symbol": "A_{m \\times n} B_{n \\times p} = C_{m \\times p}",
        "meaning": "Matrix multiplication AB is valid if and only if inner dimensions match: columns of A = rows of B = n. The resulting product has outer dimensions m × p.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "c_{ij} = \\sum_{k=1}^n a_{ik} b_{kj}",
        "meaning": "The entry in the ith row and jth column of AB is the sum of products of corresponding entries of the ith row of A and the jth column of B.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AB = BA",
        "meaning": "Two square matrices of the same order commute if AB = BA. In general, matrices do not commute.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Powers of Diagonal Matrices: If D = diag(d_1, d_2, d_3), then D^k = diag(d_1^k, d_2^k, d_3^k). Simply raise each diagonal element to power k!",
    "commonTrap": "Assuming AB = BA or (A+B)(A-B) = A² - B². Correction: Preserve product order strictly: always write AB and BA distinctly.",
    "crossRefs": [
      "Module 4",
      "Formula 8",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Matrix Multiplication and Its Properties",
    "title": "Binomial Expansion for Matrices",
    "latex": "(A + B)^2 = A^2 + AB + BA + B^2 \\ne A^2 + 2AB + B^2 \\quad (\\text{unless } AB = BA)",
    "description": "Standard algebraic identities apply if and only if the matrices commute.",
    "variables": [
      {
        "symbol": "A_{m \\times n} B_{n \\times p} = C_{m \\times p}",
        "meaning": "Matrix multiplication AB is valid if and only if inner dimensions match: columns of A = rows of B = n. The resulting product has outer dimensions m × p.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "c_{ij} = \\sum_{k=1}^n a_{ik} b_{kj}",
        "meaning": "The entry in the ith row and jth column of AB is the sum of products of corresponding entries of the ith row of A and the jth column of B.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "AB = BA",
        "meaning": "Two square matrices of the same order commute if AB = BA. In general, matrices do not commute.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Compatibility Check: Write orders side-by-side: (m × n)(n × p). Inner numbers must be identical (n = n). Outer numbers give the product order (m × p).",
    "commonTrap": "Multiplying matrices element-wise: [a_{ij} · b_{ij}]. Correction: Use c_{ij} = ∑ a_{ik} b_{kj}.",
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
    "moduleId": 5,
    "category": "Transpose, Symmetric and Skew-Symmetric Matrices",
    "title": "Essential Transpose Properties",
    "latex": "\\begin{aligned} (A^T)^T &= A \\\\ (A + B)^T &= A^T + B^T \\\\ (kA)^T &= kA^T \\\\ (AB)^T &= B^T A^T & (\\text{Reversal Law}) \\\\ (ABC)^T &= C^T B^T A^T \\end{aligned}",
    "description": "Transposition of products reverses the order of all factors.",
    "variables": [
      {
        "symbol": "A^T \\text{ or } A'",
        "meaning": "The matrix obtained by interchanging rows into columns: if A is m × n, then Aᵀ is n × m with (Aᵀ)_{ij} = a_{ji}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^T = A",
        "meaning": "A square matrix where every element equals its reflection across the main diagonal: a_{ij} = a_{ji}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^T = -A",
        "meaning": "A square matrix where a_{ij} = -a_{ji}. All diagonal entries are strictly zero: a_{ii} = 0.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Reversal Law Mnemonic: Taking transposes or inverses of a chain always reverses factor sequence: (ABCD)ᵀ = DᵀCᵀBᵀAᵀ.",
    "commonTrap": "Assuming that every symmetric matrix is invertible. Correction: Symmetry guarantees a_{ij} = a_{ji}, but does not guarantee non-zero determinant.",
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
    "moduleId": 5,
    "category": "Transpose, Symmetric and Skew-Symmetric Matrices",
    "title": "Symmetric & Skew-Symmetric Decomposition",
    "latex": "A = \\underbrace{\\frac{1}{2}(A + A^T)}_{\\text{Symmetric } S} + \\underbrace{\\frac{1}{2}(A - A^T)}_{\\text{Skew-Symmetric } K}",
    "description": "Verification: Sᵀ = ½(Aᵀ + A) = S, and Kᵀ = ½(Aᵀ - A) = -K.",
    "variables": [
      {
        "symbol": "A^T \\text{ or } A'",
        "meaning": "The matrix obtained by interchanging rows into columns: if A is m × n, then Aᵀ is n × m with (Aᵀ)_{ij} = a_{ji}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^T = A",
        "meaning": "A square matrix where every element equals its reflection across the main diagonal: a_{ij} = a_{ji}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^T = -A",
        "meaning": "A square matrix where a_{ij} = -a_{ji}. All diagonal entries are strictly zero: a_{ii} = 0.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Immediate Skew-Symmetric Rejection: If any entry on the main diagonal is non-zero, the matrix is NOT skew-symmetric. Immediate disqualification.",
    "commonTrap": "Writing (AB)ᵀ = AᵀBᵀ without reversing the product. Correction: Always invert the sequence of factors when applying transpose to a product.",
    "crossRefs": [
      "Module 5",
      "Formula 11",
      "Formula 13"
    ],
    "isHighYield": false
  },
  {
    "id": "f-13",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Transpose, Symmetric and Skew-Symmetric Matrices",
    "title": "Symmetry of Products",
    "latex": "AA^T \\text{ and } A^T A \\text{ are always symmetric matrices for any real matrix } A",
    "description": "(AAᵀ)ᵀ = (Aᵀ)ᵀ Aᵀ = AAᵀ.",
    "variables": [
      {
        "symbol": "A^T \\text{ or } A'",
        "meaning": "The matrix obtained by interchanging rows into columns: if A is m × n, then Aᵀ is n × m with (Aᵀ)_{ij} = a_{ji}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^T = A",
        "meaning": "A square matrix where every element equals its reflection across the main diagonal: a_{ij} = a_{ji}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^T = -A",
        "meaning": "A square matrix where a_{ij} = -a_{ji}. All diagonal entries are strictly zero: a_{ii} = 0.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Reversal Law Mnemonic: Taking transposes or inverses of a chain always reverses factor sequence: (ABCD)ᵀ = DᵀCᵀBᵀAᵀ.",
    "commonTrap": "Assuming that every symmetric matrix is invertible. Correction: Symmetry guarantees a_{ij} = a_{ji}, but does not guarantee non-zero determinant.",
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
    "moduleId": 6,
    "category": "Elementary Row and Column Operations",
    "title": "Effect of Elementary Operations on Determinants",
    "latex": "\\begin{aligned} R_i \\leftrightarrow R_j &\\implies \\det(B) = -\\det(A) & (\\text{Sign Flips}) \\\\ R_i \\rightarrow k R_i &\\implies \\det(B) = k \\det(A) & (\\text{Scales by } k) \\\\ R_i \\rightarrow R_i + k R_j &\\implies \\det(B) = \\det(A) & (\\text{Value Invariant!}) \\end{aligned}",
    "description": "Row replacement preserves determinant value; interchange changes sign; scaling multiplies value.",
    "variables": [
      {
        "symbol": "R_i \\leftrightarrow R_j \\quad \\text{or} \\quad C_i \\leftrightarrow C_j",
        "meaning": "Interchanging all entries of the ith row (or column) with the jth row (or column).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_i \\rightarrow k R_i \\quad (k \\ne 0)",
        "meaning": "Multiplying every element of the ith row (or column) by a non-zero scalar k.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_i \\rightarrow R_i + k R_j \\quad (i \\ne j)",
        "meaning": "Adding k times the entries of the jth row to the ith row, leaving all other rows unchanged.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Creating Zeros for Determinant Expansion: Use R_2 → R_2 - kR_1 and R_3 → R_3 - mR_1 to create zeros below a pivot element. The determinant value is 100% preserved and can then be expanded effortlessly along that column.",
    "commonTrap": "Multiplying a row by 0: R_i → 0 · R_i. Correction: Scalar multiplier k must be strictly non-zero (k ≠ 0).",
    "crossRefs": [
      "Module 6",
      "Formula 13",
      "Formula 15"
    ],
    "isHighYield": false
  },
  {
    "id": "f-15",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Elementary Row and Column Operations",
    "title": "Elementary Matrices Correspondence",
    "latex": "E \\cdot A \\text{ performs ERO on } A; \\quad A \\cdot E \\text{ performs ECO on } A",
    "description": "Pre-multiplication by an elementary matrix applies row operations; post-multiplication applies column operations.",
    "variables": [
      {
        "symbol": "R_i \\leftrightarrow R_j \\quad \\text{or} \\quad C_i \\leftrightarrow C_j",
        "meaning": "Interchanging all entries of the ith row (or column) with the jth row (or column).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_i \\rightarrow k R_i \\quad (k \\ne 0)",
        "meaning": "Multiplying every element of the ith row (or column) by a non-zero scalar k.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_i \\rightarrow R_i + k R_j \\quad (i \\ne j)",
        "meaning": "Adding k times the entries of the jth row to the ith row, leaving all other rows unchanged.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Creating Zeros for Determinant Expansion: Use R_2 → R_2 - kR_1 and R_3 → R_3 - mR_1 to create zeros below a pivot element. The determinant value is 100% preserved and can then be expanded effortlessly along that column.",
    "commonTrap": "Writing R_1 → 2R_1 + 3R_2 as a single elementary operation. Correction: To keep determinant invariant, the target row coefficient must remain strictly 1: R_1 → R_1 + kR_2.",
    "crossRefs": [
      "Module 6",
      "Formula 14",
      "Formula 16"
    ],
    "isHighYield": true
  },
  {
    "id": "f-16",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Invertible Matrices and Uniqueness of Inverse",
    "title": "Rigorous Proof of Uniqueness of Inverse",
    "latex": "\\begin{aligned} &\\text{Let } B \\text{ and } C \\text{ be inverses of } A: \\quad AB = BA = I, \\quad AC = CA = I. \\\\ &\\text{Then: } B = B \\cdot I = B(AC) = (BA)C = I \\cdot C = C. \\\\ &\\therefore B = C \\quad (\\text{The inverse is strictly unique!}) \\end{aligned}",
    "description": "Derivation relies directly on associative grouping: B(AC) = (BA)C.",
    "variables": [
      {
        "symbol": "AB = BA = I \\iff B = A^{-1}",
        "meaning": "A square matrix A for which there exists a square matrix B of the same order satisfying AB = BA = I.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\det(A) = 0",
        "meaning": "A square matrix having determinant zero. A singular matrix has no multiplicative inverse.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "B = C = A^{-1}",
        "meaning": "If a square matrix possesses an inverse, that inverse is mathematically unique.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Determinant of Inverse: det(A⁻¹) = 1 / det(A). If det(A) = 4, then det(A⁻¹) = 1/4 without finding a single entry of A⁻¹!",
    "commonTrap": "Obtaining A⁻¹ by taking the reciprocal (1/x) of every entry of A. Correction: Never invert individual matrix entries.",
    "crossRefs": [
      "Module 7",
      "Formula 15",
      "Formula 17"
    ],
    "isHighYield": false
  },
  {
    "id": "f-17",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Invertible Matrices and Uniqueness of Inverse",
    "title": "Essential Invertibility Identities",
    "latex": "\\begin{aligned} (A^{-1})^{-1} &= A \\\\ (AB)^{-1} &= B^{-1}A^{-1} & (\\text{Reversal Law}) \\\\ (A^T)^{-1} &= (A^{-1})^T \\\\ (kA)^{-1} &= \\frac{1}{k} A^{-1} \\quad (k \\ne 0) \\\\ \\det(A^{-1}) &= \\frac{1}{\\det(A)} \\end{aligned}",
    "description": "Fundamental properties governing inverse matrices under products, transposes, and determinants.",
    "variables": [
      {
        "symbol": "AB = BA = I \\iff B = A^{-1}",
        "meaning": "A square matrix A for which there exists a square matrix B of the same order satisfying AB = BA = I.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\det(A) = 0",
        "meaning": "A square matrix having determinant zero. A singular matrix has no multiplicative inverse.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "B = C = A^{-1}",
        "meaning": "If a square matrix possesses an inverse, that inverse is mathematically unique.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "2×2 Inverse Shortcut: For A = [[a, b], [c, d]]: A⁻¹ = (1 / (ad - bc)) · [[d, -b], [-c, a]]. Swap diagonal entries, negate off-diagonal entries, divide by det.",
    "commonTrap": "Writing (AB)⁻¹ = A⁻¹B⁻¹. Correction: Always reverse factor order: (ABC)⁻¹ = C⁻¹B⁻¹A⁻¹.",
    "crossRefs": [
      "Module 7",
      "Formula 16",
      "Formula 18"
    ],
    "isHighYield": true
  },
  {
    "id": "f-18",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Determinants of Matrices up to 3 × 3",
    "title": "3×3 Row 1 Expansion Formula",
    "latex": "\\begin{vmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{vmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)",
    "description": "Expand along the first row with alternating signs (+, -, +).",
    "variables": [
      {
        "symbol": "\\det(A) \\text{ or } |A|",
        "meaning": "A scalar function defined solely for square matrices that encodes geometric scaling, invertibility, and linear transformation volume expansion.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|[a]| = a",
        "meaning": "For a 1×1 matrix, the determinant equals the entry itself (note: not absolute value; can be negative).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc",
        "meaning": "Product of the main diagonal entries minus the product of the off-diagonal entries.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Zero-Hunter Strategy: Before expanding, scan for the line with the highest count of zeros. Expanding along a line with two zeros in a 3×3 determinant reduces the calculation to a single 2×2 determinant!",
    "commonTrap": "Confusing determinant of a 1×1 matrix with absolute value: |[-5]| = 5. Correction: Determinant of [a] is a, which can be strictly negative.",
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
    "category": "Determinants of Matrices up to 3 × 3",
    "title": "Sarrus Rule for 3×3 Determinants",
    "latex": "\\det(A) = (aei + bfg + cdh) - (ceg + afh + bdi)",
    "description": "Sum of products along the three down-right diagonals minus sum of products along the three up-right diagonals.",
    "variables": [
      {
        "symbol": "\\det(A) \\text{ or } |A|",
        "meaning": "A scalar function defined solely for square matrices that encodes geometric scaling, invertibility, and linear transformation volume expansion.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|[a]| = a",
        "meaning": "For a 1×1 matrix, the determinant equals the entry itself (note: not absolute value; can be negative).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc",
        "meaning": "Product of the main diagonal entries minus the product of the off-diagonal entries.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Zero-Hunter Strategy: Before expanding, scan for the line with the highest count of zeros. Expanding along a line with two zeros in a 3×3 determinant reduces the calculation to a single 2×2 determinant!",
    "commonTrap": "Using the Sarrus rule on a 4×4 determinant. Correction: Sarrus rule is strictly valid ONLY for 3×3 determinants.",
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
    "category": "Determinants of Matrices up to 3 × 3",
    "title": "Geometric Interpretation of Determinant",
    "latex": "|\\det(A)| = \\text{Area scaling factor in 2D} \\quad (\\text{Volume scaling factor in 3D})",
    "description": "Sign indicates orientation (positive = preserves orientation; negative = reflects orientation). det = 0 collapses area to 0.",
    "variables": [
      {
        "symbol": "\\det(A) \\text{ or } |A|",
        "meaning": "A scalar function defined solely for square matrices that encodes geometric scaling, invertibility, and linear transformation volume expansion.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "|[a]| = a",
        "meaning": "For a 1×1 matrix, the determinant equals the entry itself (note: not absolute value; can be negative).",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc",
        "meaning": "Product of the main diagonal entries minus the product of the off-diagonal entries.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Zero-Hunter Strategy: Before expanding, scan for the line with the highest count of zeros. Expanding along a line with two zeros in a 3×3 determinant reduces the calculation to a single 2×2 determinant!",
    "commonTrap": "Confusing determinant of a 1×1 matrix with absolute value: |[-5]| = 5. Correction: Determinant of [a] is a, which can be strictly negative.",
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
    "category": "Properties of Determinants",
    "title": "Master Determinant Invariance & Zero Rules",
    "latex": "\\begin{aligned} \\text{P1 (Transpose)}: &\\quad \\det(A^T) = \\det(A) \\\\ \\text{P2 (Interchange)}: &\\quad R_i \\leftrightarrow R_j \\implies \\det \\to -\\det \\\\ \\text{P3 (Identical)}: &\\quad R_i = R_j \\implies \\det(A) = 0 \\\\ \\text{P4 (Proportional)}: &\\quad R_i = k R_j \\implies \\det(A) = 0 \\\\ \\text{P5 (Zero Line)}: &\\quad R_i = \\mathbf{0} \\implies \\det(A) = 0 \\\\ \\text{P6 (Factor out line)}: &\\quad \\text{Factor extracted from a SINGLE row/col} \\\\ \\text{P7 (Full matrix scale)}: &\\quad \\det(kA) = k^n \\det(A) \\quad (\\text{for } n \\times n) \\\\ \\text{P8 (Replacement)}: &\\quad R_i \\to R_i + k R_j \\implies \\det \\text{ is unchanged} \\end{aligned}",
    "description": "Foundational determinant algebraic laws 01 through 08.",
    "variables": [
      {
        "symbol": "R_i \\rightarrow R_i + k R_j \\implies \\det \\text{ unchanged}",
        "meaning": "Adding any scalar multiple of one row (or column) to another leaves the determinant value unchanged.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_i \\leftrightarrow R_j \\implies \\det(B) = -\\det(A)",
        "meaning": "Interchanging any two rows or two columns changes the sign of the determinant.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_i = R_j \\text{ or } R_i = kR_j \\implies \\det(A) = 0",
        "meaning": "If any two rows or columns are identical or proportional, the determinant is identically zero.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Triangular Reduction Shortcut: Use row replacements R_i → R_i + kR_j to reduce the matrix to upper triangular form. The determinant is then simply the product of diagonal entries!",
    "commonTrap": "Writing det(kA) = k det(A) for an n×n matrix. Correction: Always include the dimension exponent: det(kA) = kⁿ det(A).",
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
    "category": "Properties of Determinants",
    "title": "Master Multiplicative, Power & Symmetry Rules",
    "latex": "\\begin{aligned} \\text{P9 (Linearity)}: &\\quad \\det \\text{ is linear in any SINGLE row or column} \\\\ \\text{P10 (Triangular)}: &\\quad \\det(A) = a_{11} a_{22} \\dots a_{nn} \\quad (\\text{product of diagonals}) \\\\ \\text{P11 (Product)}: &\\quad \\det(AB) = \\det(A) \\det(B) \\\\ \\text{P12 (Identity)}: &\\quad \\det(I) = 1 \\\\ \\text{P13 (Inverse)}: &\\quad \\det(A^{-1}) = \\frac{1}{\\det(A)} \\\\ \\text{P14 (Powers)}: &\\quad \\det(A^k) = (\\det A)^k \\\\ \\text{P15 (Negative)}: &\\quad \\det(-A) = (-1)^n \\det(A) \\\\ \\text{P16 (Odd Skew-Symm)}: &\\quad A^T = -A, \\, n \\text{ odd} \\implies \\det(A) = 0 \\\\ \\text{P17 (Orthogonal)}: &\\quad A^T A = I \\implies \\det(A) = \\pm 1 \\end{aligned}",
    "description": "Determinant algebraic laws 09 through 17.",
    "variables": [
      {
        "symbol": "R_i \\rightarrow R_i + k R_j \\implies \\det \\text{ unchanged}",
        "meaning": "Adding any scalar multiple of one row (or column) to another leaves the determinant value unchanged.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_i \\leftrightarrow R_j \\implies \\det(B) = -\\det(A)",
        "meaning": "Interchanging any two rows or two columns changes the sign of the determinant.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "R_i = R_j \\text{ or } R_i = kR_j \\implies \\det(A) = 0",
        "meaning": "If any two rows or columns are identical or proportional, the determinant is identically zero.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Factor Extraction from Multiple Rows: If row 1 has common factor a, row 2 has factor b, row 3 has factor c: pull out abc outside: det = abc · |simplified|.",
    "commonTrap": "Assuming det(A + B) = det(A) + det(B). Correction: Never distribute det across addition: det(A + B) ≠ det(A) + det(B).",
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
    "moduleId": 10,
    "category": "Minors, Cofactors and Expansion",
    "title": "Cofactor Definition & Sign Rule",
    "latex": "C_{ij} = (-1)^{i+j} M_{ij} = \\begin{cases} +M_{ij} & \\text{if } i + j \\text{ is even} \\\\ -M_{ij} & \\text{if } i + j \\text{ is odd} \\end{cases}",
    "description": "Determines the signed cofactor of element a_{ij}.",
    "variables": [
      {
        "symbol": "M_{ij}",
        "meaning": "The determinant of the (n-1)×(n-1) submatrix left after deleting the ith row and jth column of matrix A.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "C_{ij} = (-1)^{i+j} M_{ij}",
        "meaning": "The minor M_{ij} multiplied by the position sign (-1)^{i+j}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(-1)^{i+j}",
        "meaning": "For 3×3: [[+, -, +], [-, +, -], [+, -, +]]. Sign is +1 if (i+j) is even; -1 if (i+j) is odd.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Checkerboard Sign Check: Corner entries and the center entry of a 3×3 matrix always have POSITIVE signs (+). Edge-center entries (top-mid, bottom-mid, left-mid, right-mid) have NEGATIVE signs (-).",
    "commonTrap": "Assuming the cofactor matrix C is the adjoint matrix. Correction: Never forget to transpose the cofactor matrix to obtain adj(A).",
    "crossRefs": [
      "Module 10",
      "Formula 22",
      "Formula 24"
    ],
    "isHighYield": true
  },
  {
    "id": "f-24",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Minors, Cofactors and Expansion",
    "title": "Laplace Cofactor Expansion Theorems",
    "latex": "\\begin{aligned} \\sum_{j=1}^n a_{ij} C_{ij} &= \\det(A) & (\\text{Expansion along Row } i) \\\\ \\sum_{i=1}^n a_{ij} C_{ij} &= \\det(A) & (\\text{Expansion along Column } j) \\end{aligned}",
    "description": "Sum of elements times their own cofactors equals the determinant.",
    "variables": [
      {
        "symbol": "M_{ij}",
        "meaning": "The determinant of the (n-1)×(n-1) submatrix left after deleting the ith row and jth column of matrix A.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "C_{ij} = (-1)^{i+j} M_{ij}",
        "meaning": "The minor M_{ij} multiplied by the position sign (-1)^{i+j}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(-1)^{i+j}",
        "meaning": "For 3×3: [[+, -, +], [-, +, -], [+, -, +]]. Sign is +1 if (i+j) is even; -1 if (i+j) is odd.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Checkerboard Sign Check: Corner entries and the center entry of a 3×3 matrix always have POSITIVE signs (+). Edge-center entries (top-mid, bottom-mid, left-mid, right-mid) have NEGATIVE signs (-).",
    "commonTrap": "Confusing minor M_{ij} with cofactor C_{ij}. Correction: Always check if (i+j) is odd; if so, C_{ij} = -M_{ij}.",
    "crossRefs": [
      "Module 10",
      "Formula 23",
      "Formula 25"
    ],
    "isHighYield": false
  },
  {
    "id": "f-25",
    "chapterId": 100,
    "moduleId": 10,
    "category": "Minors, Cofactors and Expansion",
    "title": "Orthogonal Zero-Sum Cofactor Identity",
    "latex": "\\sum_{j=1}^n a_{ij} C_{kj} = 0 \\quad (\\text{for } i \\ne k)",
    "description": "Multiplying elements of row i with cofactors of a different row k produces 0. Leads directly to A · adj(A) = det(A) · I.",
    "variables": [
      {
        "symbol": "M_{ij}",
        "meaning": "The determinant of the (n-1)×(n-1) submatrix left after deleting the ith row and jth column of matrix A.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "C_{ij} = (-1)^{i+j} M_{ij}",
        "meaning": "The minor M_{ij} multiplied by the position sign (-1)^{i+j}.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "(-1)^{i+j}",
        "meaning": "For 3×3: [[+, -, +], [-, +, -], [+, -, +]]. Sign is +1 if (i+j) is even; -1 if (i+j) is odd.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast Checkerboard Sign Check: Corner entries and the center entry of a 3×3 matrix always have POSITIVE signs (+). Edge-center entries (top-mid, bottom-mid, left-mid, right-mid) have NEGATIVE signs (-).",
    "commonTrap": "Assuming the cofactor matrix C is the adjoint matrix. Correction: Never forget to transpose the cofactor matrix to obtain adj(A).",
    "crossRefs": [
      "Module 10",
      "Formula 24",
      "Formula 26"
    ],
    "isHighYield": true
  },
  {
    "id": "f-26",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Geometrical Applications of Determinants",
    "title": "Area of Triangle via Determinant",
    "latex": "\\text{Area}(\\Delta ABC) = \\frac{1}{2} |\\Delta| = \\frac{1}{2} \\left| \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} \\right|",
    "description": "Must take absolute value |Δ| because geometric area cannot be negative.",
    "variables": [
      {
        "symbol": "\\Delta = \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}",
        "meaning": "The coordinate determinant whose magnitude scaled by ½ represents the area of ΔABC.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\Delta = 0",
        "meaning": "Three points A, B, C in the Cartesian plane lie on the same straight line if and only if Δ = 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{1}{2} \\Delta",
        "meaning": "Positive if vertices A, B, C are traversed counter-clockwise; negative if traversed clockwise.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Translation to Origin Shortcut: Shift point A(x₁, y₁) to origin (0, 0) by subtracting (x₁, y₁) from all three points. The area determinant simplifies to a 2×2 determinant: Area = ½ |(x₂ - x₁)(y₃ - y₁) - (x₃ - x₁)(y₂ - y₁)|.",
    "commonTrap": "Forgetting the factor of ½ in the triangle area formula. Correction: Always multiply by ½: Area = ½ |Δ|.",
    "crossRefs": [
      "Module 11",
      "Formula 25",
      "Formula 27"
    ],
    "isHighYield": false
  },
  {
    "id": "f-27",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Geometrical Applications of Determinants",
    "title": "Expanded Coordinate Area Formula",
    "latex": "\\text{Area} = \\frac{1}{2} |x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|",
    "description": "Obtained by expanding the 3×3 determinant along the third column or using shoelace algorithm.",
    "variables": [
      {
        "symbol": "\\Delta = \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}",
        "meaning": "The coordinate determinant whose magnitude scaled by ½ represents the area of ΔABC.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\Delta = 0",
        "meaning": "Three points A, B, C in the Cartesian plane lie on the same straight line if and only if Δ = 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{1}{2} \\Delta",
        "meaning": "Positive if vertices A, B, C are traversed counter-clockwise; negative if traversed clockwise.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Translation to Origin Shortcut: Shift point A(x₁, y₁) to origin (0, 0) by subtracting (x₁, y₁) from all three points. The area determinant simplifies to a 2×2 determinant: Area = ½ |(x₂ - x₁)(y₃ - y₁) - (x₃ - x₁)(y₂ - y₁)|.",
    "commonTrap": "Solving for an unknown coordinate with given area A without considering both ± signs. Correction: Always set Δ = +2k and Δ = -2k.",
    "crossRefs": [
      "Module 11",
      "Formula 26",
      "Formula 28"
    ],
    "isHighYield": true
  },
  {
    "id": "f-28",
    "chapterId": 100,
    "moduleId": 11,
    "category": "Geometrical Applications of Determinants",
    "title": "Condition for Three Collinear Points",
    "latex": "\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} = 0 \\iff A, B, C \\text{ are collinear}",
    "description": "Degenerate triangle with zero enclosed area.",
    "variables": [
      {
        "symbol": "\\Delta = \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}",
        "meaning": "The coordinate determinant whose magnitude scaled by ½ represents the area of ΔABC.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\Delta = 0",
        "meaning": "Three points A, B, C in the Cartesian plane lie on the same straight line if and only if Δ = 0.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "\\frac{1}{2} \\Delta",
        "meaning": "Positive if vertices A, B, C are traversed counter-clockwise; negative if traversed clockwise.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Translation to Origin Shortcut: Shift point A(x₁, y₁) to origin (0, 0) by subtracting (x₁, y₁) from all three points. The area determinant simplifies to a 2×2 determinant: Area = ½ |(x₂ - x₁)(y₃ - y₁) - (x₃ - x₁)(y₂ - y₁)|.",
    "commonTrap": "Forgetting the factor of ½ in the triangle area formula. Correction: Always multiply by ½: Area = ½ |Δ|.",
    "crossRefs": [
      "Module 11",
      "Formula 27",
      "Formula 29"
    ],
    "isHighYield": false
  },
  {
    "id": "f-29",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Adjoint and Inverse of a Square Matrix",
    "title": "2×2 Adjoint & Inverse Shortcut",
    "latex": "A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\implies \\text{adj}(A) = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}, \\quad A^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}",
    "description": "Swap main diagonal entries (a ↔ d); change signs of off-diagonal entries (b → -b, c → -c); divide by det.",
    "variables": [
      {
        "symbol": "\\text{adj}(A) = C^T",
        "meaning": "The transpose of the cofactor matrix of a square matrix A.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\cdot \\text{adj}(A) = \\text{adj}(A) \\cdot A = \\det(A) \\cdot I",
        "meaning": "The universal identity connecting any square matrix, its adjoint, and its determinant.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^{-1} = \\frac{\\text{adj}(A)}{\\det(A)}",
        "meaning": "The exact formula for the multiplicative inverse of an invertible square matrix (det A ≠ 0).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast det(adj A) Calculation: Never calculate the 9 entries of adj(A) just to find its determinant! For 3×3: det(adj A) = (det A)². If det(A) = 3, det(adj A) = 3² = 9 instantly.",
    "commonTrap": "Writing det(adj A) = (det A)ⁿ instead of (det A)^{n-1}. Correction: For order n: det(adj A) = (det A)^{n-1}. For 3×3, the exponent is 2.",
    "crossRefs": [
      "Module 12",
      "Formula 28",
      "Formula 30"
    ],
    "isHighYield": true
  },
  {
    "id": "f-30",
    "chapterId": 100,
    "moduleId": 12,
    "category": "Adjoint and Inverse of a Square Matrix",
    "title": "Master Adjoint Power & Determinant Identities",
    "latex": "\\begin{aligned} \\det(\\text{adj}(A)) &= (\\det A)^{n-1} \\\\ \\text{adj}(\\text{adj}(A)) &= (\\det A)^{n-2} A \\quad (n \\ge 3) \\\\ \\det(\\text{adj}(\\text{adj}(A))) &= (\\det A)^{(n-1)^2} \\\\ \\text{adj}(kA) &= k^{n-1} \\text{adj}(A) \\\\ \\text{adj}(AB) &= \\text{adj}(B) \\text{adj}(A) \\quad (\\text{Reversal Law}) \\end{aligned}",
    "description": "Essential formula identities frequently tested in IISER / JEE advanced matrix problems.",
    "variables": [
      {
        "symbol": "\\text{adj}(A) = C^T",
        "meaning": "The transpose of the cofactor matrix of a square matrix A.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A \\cdot \\text{adj}(A) = \\text{adj}(A) \\cdot A = \\det(A) \\cdot I",
        "meaning": "The universal identity connecting any square matrix, its adjoint, and its determinant.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^{-1} = \\frac{\\text{adj}(A)}{\\det(A)}",
        "meaning": "The exact formula for the multiplicative inverse of an invertible square matrix (det A ≠ 0).",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Fast det(adj A) Calculation: Never calculate the 9 entries of adj(A) just to find its determinant! For 3×3: det(adj A) = (det A)². If det(A) = 3, det(adj A) = 3² = 9 instantly.",
    "commonTrap": "Forgetting to transpose the cofactor matrix to obtain the adjoint. Correction: Always swap rows and columns of the cofactor matrix: adj(A) = Cᵀ.",
    "crossRefs": [
      "Module 12",
      "Formula 29",
      "Formula 31"
    ],
    "isHighYield": false
  },
  {
    "id": "f-31",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Inverse Using Elementary Transformations",
    "title": "Gauss-Jordan Reduction Flow",
    "latex": "[A \\mid I] \\xrightarrow{R_i \\leftrightarrow R_j} \\dots \\xrightarrow{R_i \\rightarrow k R_i} \\dots \\xrightarrow{R_i \\rightarrow R_i + c R_j} [I \\mid A^{-1}]",
    "description": "Systematic elimination: normalize pivot to 1, then eliminate all entries above and below the pivot.",
    "variables": [
      {
        "symbol": "[A \\mid I_n]",
        "meaning": "An n × 2n partitioned matrix containing matrix A on the left and identity matrix I on the right.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[A \\mid I] \\xrightarrow{\\text{ERO}} [I \\mid A^{-1}]",
        "meaning": "Because each ERO corresponds to left-multiplication by an elementary matrix E_k: E_p ... E_2 E_1 A = I implies E_p ... E_1 I = A⁻¹.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "a_{ii}^{(k)}",
        "meaning": "The non-zero diagonal entry used to eliminate all other entries in its column.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Systematic 3-Step Column Clearance: For each column k from 1 to n: (1) Ensure pivot a_{kk} ≠ 0 via row interchange if needed, (2) Normalize pivot to 1 via R_k → (1/a_{kk})R_k, (3) Clear all other entries in column k via R_i → R_i - a_{ik}R_k.",
    "commonTrap": "Applying an operation to matrix A but forgetting to apply it to the identity matrix I on the right. Correction: Always transform the entire row across both blocks simultaneously.",
    "crossRefs": [
      "Module 13",
      "Formula 30",
      "Formula 32"
    ],
    "isHighYield": true
  },
  {
    "id": "f-32",
    "chapterId": 100,
    "moduleId": 13,
    "category": "Inverse Using Elementary Transformations",
    "title": "Singularity Detection via ERO",
    "latex": "\\text{If any row of } A \\text{ becomes } [0, 0, \\dots, 0] \\implies \\det(A) = 0 \\implies A^{-1} \\text{ does not exist}",
    "description": "A zero row means matrix rank is less than n, confirming non-invertibility.",
    "variables": [
      {
        "symbol": "[A \\mid I_n]",
        "meaning": "An n × 2n partitioned matrix containing matrix A on the left and identity matrix I on the right.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "[A \\mid I] \\xrightarrow{\\text{ERO}} [I \\mid A^{-1}]",
        "meaning": "Because each ERO corresponds to left-multiplication by an elementary matrix E_k: E_p ... E_2 E_1 A = I implies E_p ... E_1 I = A⁻¹.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "a_{ii}^{(k)}",
        "meaning": "The non-zero diagonal entry used to eliminate all other entries in its column.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Systematic 3-Step Column Clearance: For each column k from 1 to n: (1) Ensure pivot a_{kk} ≠ 0 via row interchange if needed, (2) Normalize pivot to 1 via R_k → (1/a_{kk})R_k, (3) Clear all other entries in column k via R_i → R_i - a_{ik}R_k.",
    "commonTrap": "Mixing elementary row operations with elementary column operations while inverting. Correction: Strictly stick to row operations from start to finish.",
    "crossRefs": [
      "Module 13",
      "Formula 31",
      "Formula 33"
    ],
    "isHighYield": false
  },
  {
    "id": "f-33",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Applications to Systems of Linear Equations",
    "title": "Cramer’s Rule for 3 Variables",
    "latex": "x = \\frac{D_1}{D}, \\quad y = \\frac{D_2}{D}, \\quad z = \\frac{D_3}{D} \\quad (\\text{provided } D \\ne 0)",
    "description": "D = det(A); D_1, D_2, D_3 replace column 1, 2, 3 with constant column B.",
    "variables": [
      {
        "symbol": "AX = B",
        "meaning": "Representation where A is n×n coefficient matrix, X is n×1 variable column, and B is n×1 constant column.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "X = A^{-1} B",
        "meaning": "Multiplying both sides on the left by A⁻¹ gives the unique solution vector X.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x_i = \\frac{D_i}{D}",
        "meaning": "Formula where D = det(A), and D_i is the determinant obtained by replacing the ith column of A with the constant column B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Homogeneous Non-Trivial Shortcut: When a problem states \"the homogeneous system has a non-trivial solution\", immediately set the coefficient determinant D = 0 and solve for the unknown parameter.",
    "commonTrap": "Writing X = BA⁻¹ instead of X = A⁻¹B. Correction: Always multiply A⁻¹ on the left: X = A⁻¹B.",
    "crossRefs": [
      "Module 14",
      "Formula 32",
      "Formula 34"
    ],
    "isHighYield": true
  },
  {
    "id": "f-34",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Applications to Systems of Linear Equations",
    "title": "Classification of Solutions for Square Systems",
    "latex": "\\begin{aligned} D \\ne 0 &\\implies \\text{Unique solution (Consistent)} \\\\ D = 0 \\text{ and at least one } D_i \\ne 0 &\\implies \\text{No solution (Inconsistent, Parallel Planes)} \\\\ D = 0 \\text{ and } D_1 = D_2 = D_3 = 0 &\\implies \\text{Infinitely many or No solution (Check Row Reduction)} \\end{aligned}",
    "description": "Diagnostic criteria for determining system solvability.",
    "variables": [
      {
        "symbol": "AX = B",
        "meaning": "Representation where A is n×n coefficient matrix, X is n×1 variable column, and B is n×1 constant column.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "X = A^{-1} B",
        "meaning": "Multiplying both sides on the left by A⁻¹ gives the unique solution vector X.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x_i = \\frac{D_i}{D}",
        "meaning": "Formula where D = det(A), and D_i is the determinant obtained by replacing the ith column of A with the constant column B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Homogeneous Non-Trivial Shortcut: When a problem states \"the homogeneous system has a non-trivial solution\", immediately set the coefficient determinant D = 0 and solve for the unknown parameter.",
    "commonTrap": "Concluding that D = 0 automatically implies \"No Solution\". Correction: Use row reduction on [A | B] to distinguish between no solution and infinitely many solutions.",
    "crossRefs": [
      "Module 14",
      "Formula 33",
      "Formula 35"
    ],
    "isHighYield": false
  },
  {
    "id": "f-35",
    "chapterId": 100,
    "moduleId": 14,
    "category": "Applications to Systems of Linear Equations",
    "title": "Homogeneous Linear Systems AX = O",
    "latex": "\\begin{aligned} \\det(A) \\ne 0 &\\implies X = \\mathbf{0} \\quad (\\text{Only Trivial Solution } x = y = z = 0) \\\\ \\det(A) = 0 &\\implies \\text{Infinitely many non-trivial (non-zero) solutions exist} \\end{aligned}",
    "description": "A homogeneous system is ALWAYS consistent because X = O is always a solution.",
    "variables": [
      {
        "symbol": "AX = B",
        "meaning": "Representation where A is n×n coefficient matrix, X is n×1 variable column, and B is n×1 constant column.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "X = A^{-1} B",
        "meaning": "Multiplying both sides on the left by A⁻¹ gives the unique solution vector X.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "x_i = \\frac{D_i}{D}",
        "meaning": "Formula where D = det(A), and D_i is the determinant obtained by replacing the ith column of A with the constant column B.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Homogeneous Non-Trivial Shortcut: When a problem states \"the homogeneous system has a non-trivial solution\", immediately set the coefficient determinant D = 0 and solve for the unknown parameter.",
    "commonTrap": "Writing X = BA⁻¹ instead of X = A⁻¹B. Correction: Always multiply A⁻¹ on the left: X = A⁻¹B.",
    "crossRefs": [
      "Module 14",
      "Formula 34",
      "Formula 36"
    ],
    "isHighYield": true
  },
  {
    "id": "f-36",
    "chapterId": 100,
    "moduleId": 15,
    "category": "Combined Matrix Algebra and Analytical Shortcuts",
    "title": "Master Trace Properties",
    "latex": "\\begin{aligned} \\text{tr}(A + B) &= \\text{tr}(A) + \\text{tr}(B) \\\\ \\text{tr}(kA) &= k \\text{tr}(A) \\\\ \\text{tr}(A^T) &= \\text{tr}(A) \\\\ \\text{tr}(AB) &= \\text{tr}(BA) \\quad (\\text{Cyclic Permutation}) \\end{aligned}",
    "description": "Trace is linear and invariant under transposition and cyclic product permutation.",
    "variables": [
      {
        "symbol": "\\text{tr}(A) = \\sum_{i=1}^n a_{ii}",
        "meaning": "The sum of the main diagonal entries of a square matrix.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^2 - \\text{tr}(A)A + \\det(A)I = O",
        "meaning": "Every 2×2 matrix satisfies this characteristic polynomial equation identically.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^{-1} = \\frac{1}{q}(pI - A)",
        "meaning": "If A² - pA + qI = O with q ≠ 0, factor as A(pI - A) = qI to read off the inverse instantly.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Rapid A^n for 2×2 via Cayley-Hamilton: Compute tr(A) and det(A). Write A² = tr(A)A - det(A)I. Multiply by A to get A³ = tr(A)A² - det(A)A, substitute A², and simplify recursively.",
    "commonTrap": "Attempting to find A⁻¹ from A² - 4A = O when the constant term q is 0. Correction: Polynomial inversion requires a non-zero scalar identity term qI (q ≠ 0).",
    "crossRefs": [
      "Module 15",
      "Formula 35",
      "Formula 37"
    ],
    "isHighYield": false
  },
  {
    "id": "f-37",
    "chapterId": 100,
    "moduleId": 15,
    "category": "Combined Matrix Algebra and Analytical Shortcuts",
    "title": "2×2 Cayley-Hamilton Identity",
    "latex": "A^2 - (a + d)A + (ad - bc)I = O \\iff A^2 - \\text{tr}(A)A + \\det(A)I = O",
    "description": "Enables instant reduction of high matrix powers A³, A⁴, A^n into linear combinations c₁A + c₂I.",
    "variables": [
      {
        "symbol": "\\text{tr}(A) = \\sum_{i=1}^n a_{ii}",
        "meaning": "The sum of the main diagonal entries of a square matrix.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^2 - \\text{tr}(A)A + \\det(A)I = O",
        "meaning": "Every 2×2 matrix satisfies this characteristic polynomial equation identically.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^{-1} = \\frac{1}{q}(pI - A)",
        "meaning": "If A² - pA + qI = O with q ≠ 0, factor as A(pI - A) = qI to read off the inverse instantly.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Determinant Parameter Strategy: If question asks \"Find λ such that matrix is singular\", don’t guess! Write det(A(λ)) = 0, expand as a polynomial in λ, and factor the roots.",
    "commonTrap": "Attempting to find A⁻¹ from A² - 4A = O when the constant term q is 0. Correction: Polynomial inversion requires a non-zero scalar identity term qI (q ≠ 0).",
    "crossRefs": [
      "Module 15",
      "Formula 36",
      "Formula 38"
    ],
    "isHighYield": true
  },
  {
    "id": "f-38",
    "chapterId": 100,
    "moduleId": 15,
    "category": "Combined Matrix Algebra and Analytical Shortcuts",
    "title": "Inverse Extraction from Matrix Polynomial",
    "latex": "A^2 - pA + qI = O \\implies A(pI - A) = qI \\implies A \\cdot \\left[\\frac{pI - A}{q}\\right] = I \\implies A^{-1} = \\frac{pI - A}{q}",
    "description": "Derives A⁻¹ algebraically without computing minors or cofactors.",
    "variables": [
      {
        "symbol": "\\text{tr}(A) = \\sum_{i=1}^n a_{ii}",
        "meaning": "The sum of the main diagonal entries of a square matrix.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^2 - \\text{tr}(A)A + \\det(A)I = O",
        "meaning": "Every 2×2 matrix satisfies this characteristic polynomial equation identically.",
        "unit": "Mathematical Object"
      },
      {
        "symbol": "A^{-1} = \\frac{1}{q}(pI - A)",
        "meaning": "If A² - pA + qI = O with q ≠ 0, factor as A(pI - A) = qI to read off the inverse instantly.",
        "unit": "Mathematical Object"
      }
    ],
    "validity": [
      "Valid across the natural domain of definition in real and complex linear algebra."
    ],
    "examApplication": "Directly tested in IISER IAT multiple-choice questions requiring rapid calculation, matrix determinants, and algebraic transformation.",
    "iiserTips": "Rapid A^n for 2×2 via Cayley-Hamilton: Compute tr(A) and det(A). Write A² = tr(A)A - det(A)I. Multiply by A to get A³ = tr(A)A² - det(A)A, substitute A², and simplify recursively.",
    "commonTrap": "Attempting to find A⁻¹ from A² - 4A = O when the constant term q is 0. Correction: Polynomial inversion requires a non-zero scalar identity term qI (q ≠ 0).",
    "crossRefs": [
      "Module 15",
      "Formula 37",
      "Formula 39"
    ],
    "isHighYield": false
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Matrices & Determinants",
    "severity": "critical",
    "title": "Writing order as columns × rows instead of rows × columns",
    "description": "Writing order as columns × rows instead of rows × columns.",
    "wrongAssumption": "Writing order as columns × rows instead of rows × columns.",
    "correctRule": "Remember \"RC\" (Row × Column).",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Writing order as columns × rows instead of rows × columns.."
  },
  {
    "id": "trap-02",
    "category": "Matrices & Determinants",
    "severity": "high",
    "title": "Assuming matrices containing identical numbers are equal",
    "description": "Assuming matrices containing identical numbers are equal.",
    "wrongAssumption": "Assuming matrices containing identical numbers are equal.",
    "correctRule": "[[1, 2], [3, 4]] ≠ [[1, 3], [2, 4]].",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Assuming matrices containing identical numbers are equal.."
  },
  {
    "id": "trap-03",
    "category": "Matrices & Determinants",
    "severity": "medium",
    "title": "Adding matrices of different orders",
    "description": "Adding matrices of different orders.",
    "wrongAssumption": "Adding matrices of different orders.",
    "correctRule": "Order(A) must strictly equal Order(B).",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Adding matrices of different orders.."
  },
  {
    "id": "trap-04",
    "category": "Matrices & Determinants",
    "severity": "critical",
    "title": "Multiplying matrices element-wise: [a_ij · b_ij]",
    "description": "Multiplying matrices element-wise: [a_{ij} · b_{ij}].",
    "wrongAssumption": "Multiplying matrices element-wise: [a_{ij} · b_{ij}].",
    "correctRule": "Use c_{ij} = ∑ a_{ik} b_{kj}.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Multiplying matrices element-wise: [a_{ij} · b_{ij}].."
  },
  {
    "id": "trap-05",
    "category": "Matrices & Determinants",
    "severity": "high",
    "title": "Assuming matrix multiplication is commutative: AB = BA",
    "description": "Assuming matrix multiplication is commutative: AB = BA.",
    "wrongAssumption": "Assuming matrix multiplication is commutative: AB = BA.",
    "correctRule": "Treat AB and BA as completely separate products.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Assuming matrix multiplication is commutative: AB = BA.."
  },
  {
    "id": "trap-06",
    "category": "Matrices & Determinants",
    "severity": "medium",
    "title": "Expanding (A + B)² as A² + 2AB + B²",
    "description": "Expanding (A + B)² as A² + 2AB + B².",
    "wrongAssumption": "Expanding (A + B)² as A² + 2AB + B².",
    "correctRule": "Write (A + B)² = A² + AB + BA + B² unless explicitly told AB = BA.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Expanding (A + B)² as A² + 2AB + B².."
  },
  {
    "id": "trap-07",
    "category": "Matrices & Determinants",
    "severity": "critical",
    "title": "Assuming (A + B)(A - B) = A² - B²",
    "description": "Assuming (A + B)(A - B) = A² - B².",
    "wrongAssumption": "Assuming (A + B)(A - B) = A² - B².",
    "correctRule": "Keep cross terms: A² - AB + BA - B².",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Assuming (A + B)(A - B) = A² - B².."
  },
  {
    "id": "trap-08",
    "category": "Matrices & Determinants",
    "severity": "high",
    "title": "Concluding that AB = O implies A = O or B = O",
    "description": "Concluding that AB = O implies A = O or B = O.",
    "wrongAssumption": "Concluding that AB = O implies A = O or B = O.",
    "correctRule": "Never assume either matrix is zero from AB = O.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Concluding that AB = O implies A = O or B = O.."
  },
  {
    "id": "trap-09",
    "category": "Matrices & Determinants",
    "severity": "medium",
    "title": "Cancelling A from AB = AC to conclude B = C",
    "description": "Cancelling A from AB = AC to conclude B = C.",
    "wrongAssumption": "Cancelling A from AB = AC to conclude B = C.",
    "correctRule": "Multiply by A⁻¹ on the left only when A is invertible.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Cancelling A from AB = AC to conclude B = C.."
  },
  {
    "id": "trap-10",
    "category": "Matrices & Determinants",
    "severity": "critical",
    "title": "Writing (AB)ᵀ = AᵀBᵀ without reversing order",
    "description": "Writing (AB)ᵀ = AᵀBᵀ without reversing order.",
    "wrongAssumption": "Writing (AB)ᵀ = AᵀBᵀ without reversing order.",
    "correctRule": "Always reverse factor sequence: (ABC)ᵀ = CᵀBᵀAᵀ.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Writing (AB)ᵀ = AᵀBᵀ without reversing order.."
  },
  {
    "id": "trap-11",
    "category": "Matrices & Determinants",
    "severity": "high",
    "title": "Assuming a diagonal matrix must have non-zero diagonal entries",
    "description": "Assuming a diagonal matrix must have non-zero diagonal entries.",
    "wrongAssumption": "Assuming a diagonal matrix must have non-zero diagonal entries.",
    "correctRule": "diag(0, 3, 0) is a valid diagonal matrix.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Assuming a diagonal matrix must have non-zero diagonal entries.."
  },
  {
    "id": "trap-12",
    "category": "Matrices & Determinants",
    "severity": "medium",
    "title": "Forgetting that real skew-symmetric matrices have zero diagonal",
    "description": "Forgetting that real skew-symmetric matrices have zero diagonal.",
    "wrongAssumption": "Forgetting that real skew-symmetric matrices have zero diagonal.",
    "correctRule": "Any real matrix with non-zero diagonal cannot be skew-symmetric.",
    "trapScenario": "IISER IAT examiners design distractors around this trap: Forgetting that real skew-symmetric matrices have zero diagonal.."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "If a matrix has 18 elements, what are the possible orders it can have?",
    "module": "Introduction, Notation, Order and Equality of Matrices",
    "given": "If a matrix has 18 elements, what are the possible orders it can have?",
    "formula": "Total possible orders equal the number of ordered integer factor pairs.",
    "calculation": "Order is m × n with m, n ∈ ℕ such that m · n = 18. -> The factor pairs of 18 are: (1, 18), (2, 9), (3, 6), (6, 3), (9, 2), (18, 1). -> There are exactly 6 possible distinct matrix orders.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Total possible orders equal the number of ordered integer factor pairs."
  },
  {
    "id": "test-02",
    "title": "Find x, y if [[x + y, 2], [5, xy]] = [[6, 2], [5, 8]]",
    "module": "Introduction, Notation, Order and Equality of Matrices",
    "given": "Find x, y if [[x + y, 2], [5, xy]] = [[6, 2], [5, 8]].",
    "formula": "Matrix equality equates corresponding cells directly into simultaneous equations.",
    "calculation": "By matrix equality, corresponding elements must match: -> x + y = 6 and xy = 8. -> Solving the quadratic t² - 6t + 8 = 0 gives roots t = 2, 4. -> Thus (x, y) = (2, 4) or (4, 2).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Matrix equality equates corresponding cells directly into simultaneous equations."
  },
  {
    "id": "test-03",
    "title": "If A = [[0, 2x-3], [5, 0]] is skew-symmetric, find x",
    "module": "Types of Matrices",
    "given": "If A = [[0, 2x-3], [5, 0]] is skew-symmetric, find x.",
    "formula": "In skew-symmetric matrices, off-diagonal mirror elements satisfy a_{ij} + a_{ji} = 0.",
    "calculation": "For skew-symmetry: a_{12} = -a_{21}. -> Here a_{12} = 2x - 3 and a_{21} = 5. -> Therefore: 2x - 3 = -(5) => 2x = -2 => x = -1. -> Also check diagonal: both entries are 0 (valid).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "In skew-symmetric matrices, off-diagonal mirror elements satisfy a_{ij} + a_{ji} = 0."
  },
  {
    "id": "test-04",
    "title": "If 2A - B = [[3, 8], [-1, 0]] and B = [[1, 2], [3, 4]], find matrix A",
    "module": "Matrix Addition, Subtraction and Scalar Multiplication",
    "given": "If 2A - B = [[3, 8], [-1, 0]] and B = [[1, 2], [3, 4]], find matrix A.",
    "formula": "Matrix equations can be solved using ordinary algebraic isolation since addition is commutative.",
    "calculation": "Rearrange the matrix equation: 2A = [[3, 8], [-1, 0]] + B. -> Add corresponding elements: 2A = [[3+1, 8+2], [-1+3, 0+4]] = [[4, 10], [2, 4]]. -> Multiply by scalar ½: A = [[2, 5], [1, 2]].",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Matrix equations can be solved using ordinary algebraic isolation since addition is commutative."
  },
  {
    "id": "test-05",
    "title": "Show that AB = O for non-zero matrices A = [[0, 1], [0, 2]] and B = [[3, 5], [0, 0]]",
    "module": "Matrix Multiplication and Its Properties",
    "given": "Show that AB = O for non-zero matrices A = [[0, 1], [0, 2]] and B = [[3, 5], [0, 0]].",
    "formula": "Matrix algebra contains non-trivial zero divisors.",
    "calculation": "Row 1 of A · Col 1 of B: 0(3) + 1(0) = 0. -> Row 1 of A · Col 2 of B: 0(5) + 1(0) = 0. -> Row 2 of A · Col 1 of B: 0(3) + 2(0) = 0. -> Row 2 of A · Col 2 of B: 0(5) + 2(0) = 0. -> Result AB = [[0, 0], [0, 0]] = O even though A ≠ O and B ≠ O.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Matrix algebra contains non-trivial zero divisors."
  },
  {
    "id": "test-06",
    "title": "Express A = [[3, 5], [1, -1]] as the sum of a symmetric and a skew-symmetric matrix",
    "module": "Transpose, Symmetric and Skew-Symmetric Matrices",
    "given": "Express A = [[3, 5], [1, -1]] as the sum of a symmetric and a skew-symmetric matrix.",
    "formula": "S is symmetric (3=3), K has zero diagonal and -2 = -(2).",
    "calculation": "Compute transpose: Aᵀ = [[3, 1], [5, -1]]. -> Symmetric S = ½(A + Aᵀ) = ½[[6, 6], [6, -2]] = [[3, 3], [3, -1]]. -> Skew-symmetric K = ½(A - Aᵀ) = ½[[0, 4], [-4, 0]] = [[0, 2], [-2, 0]]. -> Check: S + K = [[3+0, 3+2], [3-2, -1+0]] = [[3, 5], [1, -1]] = A. Valid!",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "S is symmetric (3=3), K has zero diagonal and -2 = -(2)."
  },
  {
    "id": "test-07",
    "title": "Apply R2 → R2 - 2R1 on matrix [[1, 3], [2, 7]]",
    "module": "Elementary Row and Column Operations",
    "given": "Apply R2 → R2 - 2R1 on matrix [[1, 3], [2, 7]].",
    "formula": "Row replacement creates zeros without changing determinant magnitude.",
    "calculation": "Row 1 remains [1, 3]. -> Row 2 entry 1: 2 - 2(1) = 0. -> Row 2 entry 2: 7 - 2(3) = 1. -> Resultant matrix: [[1, 3], [0, 1]]. Notice det([[1, 3], [2, 7]]) = 7-6 = 1, and det([[1, 3], [0, 1]]) = 1-0 = 1 (invariant!).",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Row replacement creates zeros without changing determinant magnitude."
  },
  {
    "id": "test-08",
    "title": "If A and B are invertible matrices of order 3 with det(A) = 2 and det(B) = -3, find det(2 A⁻¹ Bᵀ)",
    "module": "Invertible Matrices and Uniqueness of Inverse",
    "given": "If A and B are invertible matrices of order 3 with det(A) = 2 and det(B) = -3, find det(2 A⁻¹ Bᵀ).",
    "formula": "Determinants of inverse expressions evaluate instantly without matrix elements.",
    "calculation": "Use scaling property for 3×3 matrix: det(2M) = 2³ det(M) = 8 det(M). -> Use multiplicative property: det(A⁻¹ Bᵀ) = det(A⁻¹) · det(Bᵀ). -> det(A⁻¹) = 1/det(A) = 1/2. -> det(Bᵀ) = det(B) = -3. -> Result: 8 · (1/2) · (-3) = 8 · (-1.5) = -12.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Determinants of inverse expressions evaluate instantly without matrix elements."
  },
  {
    "id": "test-09",
    "title": "Evaluate |A| = [[3, 0, 0], [4, 2, -1], [7, 5, 6]]",
    "module": "Determinants of Matrices up to 3 × 3",
    "given": "Evaluate |A| = [[3, 0, 0], [4, 2, -1], [7, 5, 6]].",
    "formula": "Expanding along a line with zeros saves immense examination time.",
    "calculation": "Row 1 has two zeros: [3, 0, 0]. Expand along Row 1! -> det(A) = 3 · |[[2, -1], [5, 6]]| - 0 + 0. -> 2×2 subdeterminant = 2(6) - (-1)(5) = 12 + 5 = 17. -> det(A) = 3 · 17 = 51.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Expanding along a line with zeros saves immense examination time."
  },
  {
    "id": "test-10",
    "title": "If A is a 3×3 matrix with det(A) = 5, find det(2A) and det(A³)",
    "module": "Properties of Determinants",
    "given": "If A is a 3×3 matrix with det(A) = 5, find det(2A) and det(A³).",
    "formula": "Scalar scaling scales by kⁿ; matrix powers raise determinant to the same power.",
    "calculation": "Order n = 3. -> det(2A) = 2³ det(A) = 8 · 5 = 40. -> det(A³) = (det A)³ = 5³ = 125.",
    "result": "Verified Exact",
    "unit": "Dimensionless",
    "keyTakeaway": "Scalar scaling scales by kⁿ; matrix powers raise determinant to the same power."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Core Analytical Properties & Conventions 1",
    "subtitle": "Systematic classification and validation rules in Matrices & Determinants",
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
    "subtitle": "Systematic classification and validation rules in Matrices & Determinants",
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
    "subtitle": "Systematic classification and validation rules in Matrices & Determinants",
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
    "subtitle": "Systematic classification and validation rules in Matrices & Determinants",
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
    "subtitle": "Systematic classification and validation rules in Matrices & Determinants",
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
    "subtitle": "Systematic classification and validation rules in Matrices & Determinants",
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
  "matrix multiplication order compatibility (m x k)(k x n)",
  "transpose of product reversal law (AB)^T = B^T A^T",
  "symmetric matrix A^T = A and skew-symmetric A^T = -A",
  "determinant of transpose det(A^T) = det(A)",
  "determinant row column operation invariances",
  "scalar factor in determinant det(kA) = k^n det(A)",
  "multiplicative property det(AB) = det(A) det(B)",
  "minor M_ij and cofactor C_ij = (-1)^(i+j) M_ij",
  "Laplace cofactor expansion along row or column",
  "row expansion with different row cofactors equals zero",
  "area of triangle using 3x3 determinant",
  "collinearity of three points determinant equals zero",
  "adjoint of matrix adj(A) transpose of cofactor matrix",
  "fundamental identity A adj(A) = adj(A) A = det(A) I",
  "inverse matrix formula A^-1 = (1/det(A)) adj(A)",
  "determinant of adjoint det(adj(A)) = (det(A))^(n-1)",
  "adjoint of adjoint adj(adj(A)) = (det(A))^(n-2) A",
  "determinant of adj(adj(A)) = (det(A))^((n-1)^2)",
  "inverse of product reversal law (AB)^-1 = B^-1 A^-1",
  "orthogonal matrix A A^T = I and det(A) = +-1",
  "trace of square matrix sum of diagonal elements",
  "elementary row operations elementary matrices",
  "Cramer rule unique solution x_i = det(A_i) / det(A)",
  "homogeneous system AX = 0 non-trivial solution det(A) = 0",
  "inconsistent system det(A) = 0 and adj(A)B != 0",
  "infinitely many solutions det(A) = 0 and adj(A)B = 0",
  "rank of matrix linearly independent rows",
  "skew-symmetric odd order determinant always zero",
  "idempotent matrix A^2 = A eigenvalues 0 and 1",
  "nilpotent matrix A^k = 0 and det(A) = 0"
];
