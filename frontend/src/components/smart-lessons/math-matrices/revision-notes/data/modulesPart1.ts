import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  {
    id: 'mat-01-intro-order',
    number: 1,
    title: 'Introduction, Notation, Order and Equality of Matrices',
    shortTitle: 'Order & Equality',
    priority: 'High',
    category: 'Fundamentals',
    estimatedMinutes: 12,
    conceptSnapshot:
      'A matrix is an ordered rectangular array of numbers or functions arranged in horizontal rows and vertical columns. The order of a matrix having m rows and n columns is strictly written as m × n, containing a total of mn elements. Two matrices are equal if and only if they possess identical orders and their corresponding elements are equal.',
    definitions: [
      {
        term: 'Matrix',
        symbol: 'A = [a_{ij}]_{m \\times n}',
        definition:
          'A rectangular arrangement of real or complex numbers, or functions, in rows and columns enclosed within square brackets [ ] or parentheses ( ).',
      },
      {
        term: 'Order of a Matrix',
        symbol: 'm \\times n',
        definition:
          'The dimensions of a matrix having m rows and n columns. Total number of entries is given by the product mn.',
      },
      {
        term: 'Element Address',
        symbol: 'a_{ij}',
        definition:
          'The entry situated in the ith row and jth column, where 1 ≤ i ≤ m and 1 ≤ j ≤ n.',
      },
      {
        term: 'Equality of Matrices',
        symbol: 'A = B \\iff a_{ij} = b_{ij}',
        definition:
          'Two matrices A and B are equal if and only if: (i) they have the same order, and (ii) every corresponding pair of elements is identically equal.',
      },
    ],
    formulas: [
      {
        id: 'f-order-general',
        title: 'General Matrix Representation',
        latex: 'A = [a_{ij}]_{m \\times n} = \\begin{bmatrix} a_{11} & a_{12} & \\dots & a_{1n} \\\\ a_{21} & a_{22} & \\dots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\dots & a_{mn} \\end{bmatrix}',
        meaning: 'm denotes the number of rows (horizontal), n denotes columns (vertical). Total elements = mn.',
      },
      {
        id: 'f-equality-rule',
        title: 'Matrix Equality Criterion',
        latex: 'A = B \\iff \\text{order}(A) = \\text{order}(B) \\quad \\text{and} \\quad a_{ij} = b_{ij} \\quad \\forall i, j',
        meaning: 'Element-by-element equality must hold across every single index position.',
        commonMistake: 'Checking only that the matrices contain the same set of numbers rather than equal elements at equal coordinate positions.',
      },
    ],
    visualKey: 'matrix-order-explorer',
    visualCaption:
      'Interactive Matrix Order Explorer: adjust row and column counts, select an element to inspect its coordinate address, and generate matrices using algebraic element rules.',
    propertiesAndPatterns: [
      'A matrix having order m × n contains mn elements. Conversely, if a matrix has N elements, the possible orders are all integer factor pairs (m, n) such that m · n = N.',
      'A matrix is not a single number or scalar value; it is an organized array of values with no numerical determinant value until explicitly evaluated as a square determinant.',
      'Matrix coordinate notation always puts the row index first and column index second: a_{ij} is row i, column j.',
    ],
    shortcuts: [
      {
        title: 'Possible Orders for N Elements',
        technique:
          'Find all positive integer factorizations of N. For example, if N = 12 elements, the possible orders are 1×12, 12×1, 2×6, 6×2, 3×4, 4×3 (6 distinct orders). If N is prime (e.g. 13), only 1×N and N×1 are possible.',
      },
      {
        title: 'Matrix Construction from Formula',
        technique:
          'When elements are defined as a_{ij} = f(i, j), substitute row index i and column index j directly. For example, if a_{ij} = |i - 2j| in a 2×2 matrix: a_{11} = |1-2|=1, a_{12} = |1-4|=3, a_{21} = |2-2|=0, a_{22} = |2-4|=2.',
      },
    ],
    microExamples: [
      {
        prompt: 'If a matrix has 18 elements, what are the possible orders it can have?',
        steps: [
          'Order is m × n with m, n ∈ ℕ such that m · n = 18.',
          'The factor pairs of 18 are: (1, 18), (2, 9), (3, 6), (6, 3), (9, 2), (18, 1).',
          'There are exactly 6 possible distinct matrix orders.',
        ],
        takeaway: 'Total possible orders equal the number of ordered integer factor pairs.',
      },
      {
        prompt: 'Find x, y if [[x + y, 2], [5, xy]] = [[6, 2], [5, 8]].',
        steps: [
          'By matrix equality, corresponding elements must match:',
          'x + y = 6 and xy = 8.',
          'Solving the quadratic t² - 6t + 8 = 0 gives roots t = 2, 4.',
          'Thus (x, y) = (2, 4) or (4, 2).',
        ],
        takeaway: 'Matrix equality equates corresponding cells directly into simultaneous equations.',
      },
    ],
    traps: [
      {
        id: 't-01-order-reversal',
        trap: 'Writing order as columns × rows instead of rows × columns.',
        whyWrong: 'Standard mathematical convention is strictly rows first, columns second (m × n).',
        correction: 'Always remember "RC" (Row × Column, like Roman Catholic or Remote Control).',
      },
      {
        id: 't-01-matrix-vs-det',
        trap: 'Treating a matrix as a scalar number or evaluating it as a determinant.',
        whyWrong: 'A matrix is an array of data, not a single scalar quantity. A determinant is a scalar associated only with square matrices.',
        correction: 'Use square brackets [ ] for matrices and vertical bars | | for determinants.',
      },
    ],
    rapidRecall: [
      'Order of a matrix: m × n (m horizontal rows, n vertical columns).',
      'Total number of entries in an m × n matrix is mn.',
      'Address a_{ij}: row index i first, column index j second.',
      'A = B requires BOTH: (1) identical order, and (2) a_{ij} = b_{ij} for all i, j.',
    ],
  },
  {
    id: 'mat-02-types',
    number: 2,
    title: 'Types of Matrices',
    shortTitle: 'Matrix Types',
    priority: 'Very High',
    category: 'Classifications',
    estimatedMinutes: 15,
    conceptSnapshot:
      'Matrices are classified based on their dimensions (row, column, rectangular, square) and entry patterns (zero, diagonal, scalar, identity, triangular, symmetric, skew-symmetric, orthogonal). Recognizing these archetypes allows instant application of specialized algebraic properties, traces, and determinant shortcuts.',
    definitions: [
      {
        term: 'Row & Column Matrices',
        symbol: '1 \\times n \\quad \\& \\quad m \\times 1',
        definition: 'A row matrix has exactly 1 row; a column matrix has exactly 1 column.',
      },
      {
        term: 'Square Matrix',
        symbol: 'n \\times n',
        definition: 'A matrix having an equal number of rows and columns (m = n).',
      },
      {
        term: 'Diagonal Matrix',
        symbol: '\\text{diag}(d_1, \\dots, d_n)',
        definition: 'A square matrix where all non-diagonal entries are 0 (a_{ij} = 0 for i ≠ j).',
      },
      {
        term: 'Scalar Matrix',
        symbol: '\\lambda I_n',
        definition: 'A diagonal matrix whose main diagonal entries are all identical scalars.',
      },
      {
        term: 'Identity Matrix',
        symbol: 'I_n',
        definition: 'A scalar matrix whose diagonal entries are all 1: a_{ii} = 1, a_{ij} = 0 (i ≠ j).',
      },
      {
        term: 'Triangular Matrices',
        symbol: 'U \\quad \\& \\quad L',
        definition: 'Upper triangular: a_{ij} = 0 for i > j. Lower triangular: a_{ij} = 0 for i < j.',
      },
      {
        term: 'Symmetric Matrix',
        symbol: 'A^T = A',
        definition: 'A square matrix satisfying a_{ij} = a_{ji} across the main diagonal.',
      },
      {
        term: 'Skew-Symmetric Matrix',
        symbol: 'A^T = -A',
        definition: 'A square matrix satisfying a_{ij} = -a_{ji}. All diagonal entries must be 0 (a_{ii} = 0).',
      },
    ],
    formulas: [
      {
        id: 'f-diag-scalar-id',
        title: 'Inclusion Hierarchy of Diagonal Matrices',
        latex: '\\text{Identity Matrix} \\subset \\text{Scalar Matrix} \\subset \\text{Diagonal Matrix} \\subset \\text{Square Matrix}',
        meaning: 'Every identity matrix is scalar; every scalar matrix is diagonal; every diagonal matrix is square.',
      },
      {
        id: 'f-skew-diagonal-zero',
        title: 'Skew-Symmetric Diagonal Condition',
        latex: 'A^T = -A \\implies a_{ii} = -a_{ii} \\implies 2a_{ii} = 0 \\implies a_{ii} = 0 \\quad \\forall i',
        meaning: 'Every main diagonal entry of a real skew-symmetric matrix must be identically zero.',
      },
      {
        id: 'f-special-matrix-powers',
        title: 'Supplementary Analytical Classifications',
        latex: '\\begin{aligned} \\text{Idempotent}: &\\quad A^2 = A \\implies A^n = A \\\\ \\text{Involutory}: &\\quad A^2 = I \\implies A^{-1} = A \\\\ \\text{Nilpotent}: &\\quad A^k = O \\quad (k \\in \\mathbb{N}) \\\\ \\text{Orthogonal}: &\\quad A^T A = I \\implies A^{-1} = A^T \\end{aligned}',
        meaning: 'Power-invariant and self-inverse algebraic structures tested in IISER examination problems.',
      },
    ],
    visualKey: 'matrix-type-explorer',
    visualCaption:
      'Interactive Matrix Taxonomy Explorer: select among 13 matrix classifications to view illuminated coordinate structures, diagonal patterns, and specific high-yield traps.',
    propertiesAndPatterns: [
      'Determinant of any diagonal, scalar, or triangular matrix is simply the product of its diagonal elements: det(A) = a_{11} a_{22} ... a_{nn}.',
      'The determinant of an odd-order (1×1, 3×3, 5×5) real skew-symmetric matrix is always 0.',
      'A zero matrix need NOT be square; O_{2×3} is a valid null matrix.',
      'A diagonal matrix CAN have zeros on its main diagonal. For example, diag(0, 5, 0) is a valid diagonal matrix.',
    ],
    shortcuts: [
      {
        title: 'Fast Symmetric Matrix Check',
        technique: 'Fold the matrix along the main diagonal. If mirror elements match (a_{12} = a_{21}, a_{13} = a_{31}, a_{23} = a_{32}), the matrix is symmetric.',
      },
      {
        title: 'Fast Skew-Symmetric Verification',
        technique: 'Check two conditions: (1) Main diagonal is strictly all zeros, and (2) Off-diagonal mirror pairs are exact negatives (a_{ij} = -a_{ji}).',
      },
    ],
    microExamples: [
      {
        prompt: 'If A = [[0, 2x-3], [5, 0]] is skew-symmetric, find x.',
        steps: [
          'For skew-symmetry: a_{12} = -a_{21}.',
          'Here a_{12} = 2x - 3 and a_{21} = 5.',
          'Therefore: 2x - 3 = -(5) => 2x = -2 => x = -1.',
          'Also check diagonal: both entries are 0 (valid).',
        ],
        takeaway: 'In skew-symmetric matrices, off-diagonal mirror elements satisfy a_{ij} + a_{ji} = 0.',
      },
    ],
    traps: [
      {
        id: 't-02-scalar-vs-diag',
        trap: 'Assuming every diagonal matrix is a scalar matrix.',
        whyWrong: 'A diagonal matrix only requires off-diagonal entries to be zero; its diagonal entries can be unequal (e.g. diag(2, 5, -1)).',
        correction: 'A scalar matrix requires all diagonal entries to be identical (e.g. diag(4, 4, 4)).',
      },
      {
        id: 't-02-skew-diagonal',
        trap: 'Forgetting that diagonal entries of a real skew-symmetric matrix must be zero.',
        whyWrong: 'Since a_{ii} = -a_{ii}, we have 2a_{ii} = 0 => a_{ii} = 0.',
        correction: 'Any matrix with non-zero diagonal entries cannot be skew-symmetric.',
      },
    ],
    rapidRecall: [
      'Square matrix: m = n. Has diagonal, determinant, trace.',
      'Diagonal: a_{ij} = 0 for i ≠ j. Scalar: a_{ii} = λ, a_{ij} = 0. Identity: a_{ii} = 1, a_{ij} = 0.',
      'Upper triangular: zeros below diagonal (i > j). Lower triangular: zeros above diagonal (i < j).',
      'Symmetric: A^T = A. Skew-Symmetric: A^T = -A (diagonal entries are 0).',
      'Idempotent: A² = A. Involutory: A² = I. Orthogonal: A^T A = I.',
    ],
  },
  {
    id: 'mat-03-addition-scaling',
    number: 3,
    title: 'Matrix Addition, Subtraction and Scalar Multiplication',
    shortTitle: 'Addition & Scaling',
    priority: 'Very High',
    category: 'Operations',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Matrix addition and subtraction are strictly entry-wise operations defined if and only if both matrices have identical orders. Scalar multiplication distributes across every single entry of the matrix. These operations satisfy commutative, associative, and distributive laws analogous to scalar arithmetic.',
    definitions: [
      {
        term: 'Matrix Addition',
        symbol: 'A + B = [a_{ij} + b_{ij}]',
        definition: 'The matrix obtained by adding corresponding elements of two matrices of the same order.',
        condition: 'order(A) = order(B)',
      },
      {
        term: 'Matrix Subtraction',
        symbol: 'A - B = [a_{ij} - b_{ij}]',
        definition: 'Defined as A + (-B), subtracting corresponding elements of identical-order matrices.',
      },
      {
        term: 'Scalar Multiplication',
        symbol: '\\lambda A = [\\lambda a_{ij}]',
        definition: 'Multiplying every element of matrix A by the real or complex scalar λ.',
      },
      {
        term: 'Additive Identity & Inverse',
        symbol: 'O \\quad \\& \\quad -A',
        definition: 'A + O = A and A + (-A) = O, where O has the same order as A.',
      },
    ],
    formulas: [
      {
        id: 'f-add-properties',
        title: 'Properties of Matrix Addition',
        latex: '\\begin{aligned} A + B &= B + A & (\\text{Commutative}) \\\\ (A + B) + C &= A + (B + C) & (\\text{Associative}) \\\\ A + O &= A & (\\text{Additive Identity}) \\\\ A + (-A) &= O & (\\text{Additive Inverse}) \\end{aligned}',
        meaning: 'Valid whenever matrices have compatible identical orders.',
      },
      {
        id: 'f-scalar-distrib',
        title: 'Properties of Scalar Multiplication',
        latex: '\\begin{aligned} k(A + B) &= kA + kB \\\\ (k + m)A &= kA + mA \\\\ k(mA) &= (km)A \\\\ 1A &= A, \\quad (-1)A = -A, \\quad 0A = O \\end{aligned}',
        meaning: 'Scalar multiplication distributes over both matrix addition and scalar addition.',
      },
    ],
    visualKey: 'matrix-operations-lab',
    visualCaption:
      'Interactive Matrix Operations Lab: test addition, subtraction, and scalar multiplication with live cell highlighting and dimension incompatibility alerts.',
    propertiesAndPatterns: [
      'Matrices of different orders CANNOT be added or subtracted; A_{2×2} + B_{2×3} is completely undefined.',
      'Scalar multiplication multiplies EVERY entry by λ. In contrast, in determinants, multiplying by λ scales only a SINGLE row or column!',
      'Matrix subtraction is NOT commutative: A - B = -(B - A) ≠ B - A.',
    ],
    shortcuts: [
      {
        title: 'Solving Linear Matrix Equations',
        technique:
          'To solve 2X + 3A = B for matrix X: isolate X algebraically as X = ½(B - 3A). Compute 3A, subtract from B, then divide every entry by 2.',
      },
    ],
    microExamples: [
      {
        prompt: 'If 2A - B = [[3, 8], [-1, 0]] and B = [[1, 2], [3, 4]], find matrix A.',
        steps: [
          'Rearrange the matrix equation: 2A = [[3, 8], [-1, 0]] + B.',
          'Add corresponding elements: 2A = [[3+1, 8+2], [-1+3, 0+4]] = [[4, 10], [2, 4]].',
          'Multiply by scalar ½: A = [[2, 5], [1, 2]].',
        ],
        takeaway: 'Matrix equations can be solved using ordinary algebraic isolation since addition is commutative.',
      },
    ],
    traps: [
      {
        id: 't-03-mismatched-addition',
        trap: 'Attempting to add a row vector [1, 2, 3] to a column vector [[1], [2], [3]].',
        whyWrong: 'Order of row vector is 1×3; order of column vector is 3×1. Since 1×3 ≠ 3×1, addition is impossible.',
        correction: 'Only matrices with identical (m, n) can be added or subtracted.',
      },
      {
        id: 't-03-scalar-vs-det-scale',
        trap: 'Confusing scalar multiplication of a matrix with scalar multiplication of a determinant.',
        whyWrong: 'In a matrix, kA multiplies all mn entries by k. In a determinant, k|A| multiplies entries of only ONE row or column.',
        correction: 'For an n×n matrix: det(kA) = k^n det(A).',
      },
    ],
    rapidRecall: [
      'Addition requires identical order: order(A) = order(B).',
      'A + B = B + A (commutative); (A + B) + C = A + (B + C) (associative).',
      'Additive identity is the zero matrix O of the same order.',
      'λA multiplies every single element of A by λ.',
    ],
  },
  {
    id: 'mat-04-multiplication',
    number: 4,
    title: 'Matrix Multiplication and Its Properties',
    shortTitle: 'Multiplication',
    priority: 'Very High',
    category: 'Operations',
    estimatedMinutes: 20,
    conceptSnapshot:
      'Matrix multiplication AB is defined if and only if the number of columns in A equals the number of rows in B. The resulting entry c_{ij} is the dot product of the ith row of A and the jth column of B. Matrix multiplication is strictly associative and distributive, but NOT generally commutative (AB ≠ BA). AB = O does not imply that either A or B is zero.',
    definitions: [
      {
        term: 'Compatibility Condition',
        symbol: 'A_{m \\times n} B_{n \\times p} = C_{m \\times p}',
        definition:
          'Matrix multiplication AB is valid if and only if inner dimensions match: columns of A = rows of B = n. The resulting product has outer dimensions m × p.',
      },
      {
        term: 'Row-by-Column Formula',
        symbol: 'c_{ij} = \\sum_{k=1}^n a_{ik} b_{kj}',
        definition:
          'The entry in the ith row and jth column of AB is the sum of products of corresponding entries of the ith row of A and the jth column of B.',
      },
      {
        term: 'Commuting Matrices',
        symbol: 'AB = BA',
        definition:
          'Two square matrices of the same order commute if AB = BA. In general, matrices do not commute.',
      },
      {
        term: 'Zero Divisors',
        symbol: 'AB = O \\not\\implies A = O \\text{ or } B = O',
        definition:
          'Non-zero matrices can multiply to produce the zero matrix. Ordinary scalar zero-product rule fails for matrices.',
      },
    ],
    formulas: [
      {
        id: 'f-mult-algorithm',
        title: 'Matrix Multiplication Algorithm',
        latex: 'c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\dots + a_{in}b_{nj} = \\sum_{k=1}^n a_{ik}b_{kj}',
        meaning: 'Compute dot product between Row i of the first matrix and Column j of the second matrix.',
      },
      {
        id: 'f-mult-properties',
        title: 'Core Algebraic Properties',
        latex: '\\begin{aligned} (AB)C &= A(BC) & (\\text{Associative}) \\\\ A(B + C) &= AB + AC & (\\text{Left Distributive}) \\\\ (A + B)C &= AC + BC & (\\text{Right Distributive}) \\\\ AI_n &= A = I_m A & (\\text{Multiplicative Identity}) \\\\ AB &\\ne BA \\quad (\\text{in general}) & (\\text{Non-Commutative}) \\end{aligned}',
        meaning: 'All properties require compatible orders for multiplication and addition.',
      },
      {
        id: 'f-binomial-matrix',
        title: 'Binomial Expansion for Matrices',
        latex: '(A + B)^2 = A^2 + AB + BA + B^2 \\ne A^2 + 2AB + B^2 \\quad (\\text{unless } AB = BA)',
        meaning: 'Standard algebraic identities apply if and only if the matrices commute.',
      },
    ],
    visualKey: 'matrix-multiplication-lab',
    visualCaption:
      'Interactive Matrix Multiplication Lab: select output entries to trace corresponding row-column dot products, and compare AB with BA to witness non-commutativity.',
    propertiesAndPatterns: [
      'Order mismatch: Even when AB exists, BA may not exist (e.g. A is 2×3, B is 3×4 => AB is 2×4, but BA is 3×4 with 2×3 which is impossible).',
      'Different orders: Even if both AB and BA exist, their orders may differ (e.g. A is 2×3, B is 3×2 => AB is 2×2, while BA is 3×3).',
      'Same order but unequal: Even when A and B are both n×n square, AB and BA almost always have completely different numerical entries.',
      'Cancellation fails: AB = AC does NOT imply B = C unless A is invertible (det A ≠ 0).',
    ],
    shortcuts: [
      {
        title: 'Fast Compatibility Check',
        technique: 'Write orders side-by-side: (m × n)(n × p). Inner numbers must be identical (n = n). Outer numbers give the product order (m × p).',
      },
      {
        title: 'Powers of Diagonal Matrices',
        technique: 'If D = diag(d_1, d_2, d_3), then D^k = diag(d_1^k, d_2^k, d_3^k). Simply raise each diagonal element to power k!',
      },
    ],
    microExamples: [
      {
        prompt: 'Show that AB = O for non-zero matrices A = [[0, 1], [0, 2]] and B = [[3, 5], [0, 0]].',
        steps: [
          'Row 1 of A · Col 1 of B: 0(3) + 1(0) = 0.',
          'Row 1 of A · Col 2 of B: 0(5) + 1(0) = 0.',
          'Row 2 of A · Col 1 of B: 0(3) + 2(0) = 0.',
          'Row 2 of A · Col 2 of B: 0(5) + 2(0) = 0.',
          'Result AB = [[0, 0], [0, 0]] = O even though A ≠ O and B ≠ O.',
        ],
        takeaway: 'Matrix algebra contains non-trivial zero divisors.',
      },
    ],
    traps: [
      {
        id: 't-04-elementwise-mult',
        trap: 'Multiplying matrices element-wise: [a_{ij} · b_{ij}].',
        whyWrong: 'Matrix multiplication is row-by-column dot product summation, never entry-by-entry multiplication.',
        correction: 'Use c_{ij} = ∑ a_{ik} b_{kj}.',
      },
      {
        id: 't-04-commutativity',
        trap: 'Assuming AB = BA or (A+B)(A-B) = A² - B².',
        whyWrong: '(A+B)(A-B) = A² - AB + BA - B². Unless AB = BA, -AB and +BA do not cancel.',
        correction: 'Preserve product order strictly: always write AB and BA distinctly.',
      },
    ],
    rapidRecall: [
      'Multiplication valid iff inner dimensions match: (m × n)(n × p) → (m × p).',
      'c_{ij} = dot product of Row i of A with Column j of B.',
      'Matrix multiplication is associative (AB)C = A(BC) and distributive.',
      'Matrix multiplication is NOT commutative: AB ≠ BA in general.',
      'AB = O does NOT imply A = O or B = O.',
      'AB = AC does NOT imply B = C unless A is invertible.',
    ],
  },
  {
    id: 'mat-05-transpose',
    number: 5,
    title: 'Transpose, Symmetric and Skew-Symmetric Matrices',
    shortTitle: 'Transpose & Symmetry',
    priority: 'Very High',
    category: 'Operations',
    estimatedMinutes: 16,
    conceptSnapshot:
      'The transpose Aᵀ is formed by interchanging the rows and columns of A. A square matrix is symmetric if Aᵀ = A and skew-symmetric if Aᵀ = -A. Every real square matrix can be uniquely decomposed as the sum of a symmetric matrix S = ½(A + Aᵀ) and a skew-symmetric matrix K = ½(A - Aᵀ). Transpose of a product reverses order: (AB)ᵀ = BᵀAᵀ.',
    definitions: [
      {
        term: 'Transpose of a Matrix',
        symbol: 'A^T \\text{ or } A\'',
        definition: 'The matrix obtained by interchanging rows into columns: if A is m × n, then Aᵀ is n × m with (Aᵀ)_{ij} = a_{ji}.',
      },
      {
        term: 'Symmetric Matrix',
        symbol: 'A^T = A',
        definition: 'A square matrix where every element equals its reflection across the main diagonal: a_{ij} = a_{ji}.',
      },
      {
        term: 'Skew-Symmetric Matrix',
        symbol: 'A^T = -A',
        definition: 'A square matrix where a_{ij} = -a_{ji}. All diagonal entries are strictly zero: a_{ii} = 0.',
      },
      {
        term: 'Unique Decomposition Theorem',
        symbol: 'A = S + K',
        definition: 'Every real square matrix can be uniquely expressed as A = ½(A + Aᵀ) + ½(A - Aᵀ), where S is symmetric and K is skew-symmetric.',
      },
    ],
    formulas: [
      {
        id: 'f-transpose-props',
        title: 'Essential Transpose Properties',
        latex: '\\begin{aligned} (A^T)^T &= A \\\\ (A + B)^T &= A^T + B^T \\\\ (kA)^T &= kA^T \\\\ (AB)^T &= B^T A^T & (\\text{Reversal Law}) \\\\ (ABC)^T &= C^T B^T A^T \\end{aligned}',
        meaning: 'Transposition of products reverses the order of all factors.',
      },
      {
        id: 'f-decomp-formula',
        title: 'Symmetric & Skew-Symmetric Decomposition',
        latex: 'A = \\underbrace{\\frac{1}{2}(A + A^T)}_{\\text{Symmetric } S} + \\underbrace{\\frac{1}{2}(A - A^T)}_{\\text{Skew-Symmetric } K}',
        meaning: 'Verification: Sᵀ = ½(Aᵀ + A) = S, and Kᵀ = ½(Aᵀ - A) = -K.',
      },
      {
        id: 'f-symm-products',
        title: 'Symmetry of Products',
        latex: 'AA^T \\text{ and } A^T A \\text{ are always symmetric matrices for any real matrix } A',
        meaning: '(AAᵀ)ᵀ = (Aᵀ)ᵀ Aᵀ = AAᵀ.',
      },
    ],
    visualKey: 'matrix-transpose-explorer',
    visualCaption:
      'Interactive Transpose & Decomposition Explorer: reflect rectangular and square matrices across the main diagonal and inspect S + K decomposition.',
    propertiesAndPatterns: [
      'If A is any square matrix, then A + Aᵀ is always symmetric, and A - Aᵀ is always skew-symmetric.',
      'The product of two symmetric matrices A and B is symmetric if and only if they commute: (AB)ᵀ = BᵀAᵀ = BA = AB.',
      'If A is skew-symmetric, then A² is symmetric, because (A²)ᵀ = (Aᵀ)² = (-A)² = A².',
      'For any odd integer n (such as 3×3), det(A) of a real skew-symmetric matrix is always 0.',
    ],
    shortcuts: [
      {
        title: 'Immediate Skew-Symmetric Rejection',
        technique: 'If any entry on the main diagonal is non-zero, the matrix is NOT skew-symmetric. Immediate disqualification.',
      },
      {
        title: 'Reversal Law Mnemonic',
        technique: 'Taking transposes or inverses of a chain always reverses factor sequence: (ABCD)ᵀ = DᵀCᵀBᵀAᵀ.',
      },
    ],
    microExamples: [
      {
        prompt: 'Express A = [[3, 5], [1, -1]] as the sum of a symmetric and a skew-symmetric matrix.',
        steps: [
          'Compute transpose: Aᵀ = [[3, 1], [5, -1]].',
          'Symmetric S = ½(A + Aᵀ) = ½[[6, 6], [6, -2]] = [[3, 3], [3, -1]].',
          'Skew-symmetric K = ½(A - Aᵀ) = ½[[0, 4], [-4, 0]] = [[0, 2], [-2, 0]].',
          'Check: S + K = [[3+0, 3+2], [3-2, -1+0]] = [[3, 5], [1, -1]] = A. Valid!',
        ],
        takeaway: 'S is symmetric (3=3), K has zero diagonal and -2 = -(2).',
      },
    ],
    traps: [
      {
        id: 't-05-product-transpose',
        trap: 'Writing (AB)ᵀ = AᵀBᵀ without reversing the product.',
        whyWrong: 'Row-column multiplication requires reversing factors: (AB)ᵀ = BᵀAᵀ.',
        correction: 'Always invert the sequence of factors when applying transpose to a product.',
      },
      {
        id: 't-05-symmetric-invertible',
        trap: 'Assuming that every symmetric matrix is invertible.',
        whyWrong: 'A symmetric matrix can have det = 0 (e.g. [[1, 1], [1, 1]] has det = 0).',
        correction: 'Symmetry guarantees a_{ij} = a_{ji}, but does not guarantee non-zero determinant.',
      },
    ],
    rapidRecall: [
      '(Aᵀ)ᵀ = A; (A + B)ᵀ = Aᵀ + Bᵀ; (AB)ᵀ = BᵀAᵀ (reversal law).',
      'Symmetric: Aᵀ = A. Skew-Symmetric: Aᵀ = -A (a_{ii} = 0).',
      'A = ½(A + Aᵀ) + ½(A - Aᵀ) decomposes any square matrix uniquely into S + K.',
      'AAᵀ and AᵀA are always symmetric.',
      'Determinant of any odd-order skew-symmetric matrix is 0.',
    ],
  },
  {
    id: 'mat-06-elementary-ops',
    number: 6,
    title: 'Elementary Row and Column Operations',
    shortTitle: 'Elementary Ops',
    priority: 'Very High',
    category: 'Transformations',
    estimatedMinutes: 15,
    conceptSnapshot:
      'There are six elementary matrix operations: three for rows (ERO) and three for columns (ECO). These include interchanging two lines, multiplying a line by a non-zero scalar, and adding a scalar multiple of one line to another. Elementary operations are reversible, preserve matrix rank, and serve as the operational engine for matrix inversion and Gaussian elimination.',
    definitions: [
      {
        term: 'Line Interchange',
        symbol: 'R_i \\leftrightarrow R_j \\quad \\text{or} \\quad C_i \\leftrightarrow C_j',
        definition: 'Interchanging all entries of the ith row (or column) with the jth row (or column).',
      },
      {
        term: 'Non-Zero Scalar Scaling',
        symbol: 'R_i \\rightarrow k R_i \\quad (k \\ne 0)',
        definition: 'Multiplying every element of the ith row (or column) by a non-zero scalar k.',
        condition: 'k ≠ 0 (multiplying by zero is NOT an elementary operation)',
      },
      {
        term: 'Line Replacement / Addition',
        symbol: 'R_i \\rightarrow R_i + k R_j \\quad (i \\ne j)',
        definition: 'Adding k times the entries of the jth row to the ith row, leaving all other rows unchanged.',
        condition: 'i ≠ j',
      },
      {
        term: 'Equivalent Matrices',
        symbol: 'A \\sim B',
        definition: 'Matrix B is row-equivalent to A if B can be obtained from A via a finite sequence of elementary row operations.',
      },
    ],
    formulas: [
      {
        id: 'f-ero-effects',
        title: 'Effect of Elementary Operations on Determinants',
        latex: '\\begin{aligned} R_i \\leftrightarrow R_j &\\implies \\det(B) = -\\det(A) & (\\text{Sign Flips}) \\\\ R_i \\rightarrow k R_i &\\implies \\det(B) = k \\det(A) & (\\text{Scales by } k) \\\\ R_i \\rightarrow R_i + k R_j &\\implies \\det(B) = \\det(A) & (\\text{Value Invariant!}) \\end{aligned}',
        meaning: 'Row replacement preserves determinant value; interchange changes sign; scaling multiplies value.',
      },
      {
        id: 'f-elementary-matrices',
        title: 'Elementary Matrices Correspondence',
        latex: 'E \\cdot A \\text{ performs ERO on } A; \\quad A \\cdot E \\text{ performs ECO on } A',
        meaning: 'Pre-multiplication by an elementary matrix applies row operations; post-multiplication applies column operations.',
      },
    ],
    visualKey: 'elementary-operations-lab',
    visualCaption:
      'Interactive Elementary Transformations Lab: execute R_i ↔ R_j, R_i → kR_i, and R_i → R_i + kR_j with real-time determinant factor tracking and undo history.',
    propertiesAndPatterns: [
      'Every elementary operation is completely reversible. The inverse of R_i ↔ R_j is itself; the inverse of R_i → kR_i is R_i → (1/k)R_i; the inverse of R_i → R_i + kR_j is R_i → R_i - kR_j.',
      'Row replacement R_i → R_i + kR_j is the most powerful simplification tool because it NEVER alters the value of the determinant.',
      'Never perform an elementary operation of the form R_i → 0 · R_i. It collapses matrix rank and destroys reversibility.',
    ],
    shortcuts: [
      {
        title: 'Creating Zeros for Determinant Expansion',
        technique:
          'Use R_2 → R_2 - kR_1 and R_3 → R_3 - mR_1 to create zeros below a pivot element. The determinant value is 100% preserved and can then be expanded effortlessly along that column.',
      },
    ],
    microExamples: [
      {
        prompt: 'Apply R2 → R2 - 2R1 on matrix [[1, 3], [2, 7]].',
        steps: [
          'Row 1 remains [1, 3].',
          'Row 2 entry 1: 2 - 2(1) = 0.',
          'Row 2 entry 2: 7 - 2(3) = 1.',
          'Resultant matrix: [[1, 3], [0, 1]]. Notice det([[1, 3], [2, 7]]) = 7-6 = 1, and det([[1, 3], [0, 1]]) = 1-0 = 1 (invariant!).',
        ],
        takeaway: 'Row replacement creates zeros without changing determinant magnitude.',
      },
    ],
    traps: [
      {
        id: 't-06-zero-scaling',
        trap: 'Multiplying a row by 0: R_i → 0 · R_i.',
        whyWrong: 'Multiplication by 0 is irreversible, so it is strictly forbidden in elementary operations.',
        correction: 'Scalar multiplier k must be strictly non-zero (k ≠ 0).',
      },
      {
        id: 't-06-row-mixing',
        trap: 'Writing R_1 → 2R_1 + 3R_2 as a single elementary operation.',
        whyWrong: 'This is a compound operation: scaling R_1 by 2, then adding 3R_2. It scales the determinant by 2!',
        correction: 'To keep determinant invariant, the target row coefficient must remain strictly 1: R_1 → R_1 + kR_2.',
      },
    ],
    rapidRecall: [
      'Six elementary operations: 3 row (ERO) and 3 column (ECO).',
      'R_i ↔ R_j reverses determinant sign (× -1).',
      'R_i → kR_i multiplies determinant by k (k ≠ 0).',
      'R_i → R_i + kR_j leaves determinant completely unchanged.',
      'Every elementary operation has an exact elementary inverse.',
    ],
  },
  {
    id: 'mat-07-invertible-uniqueness',
    number: 7,
    title: 'Invertible Matrices and Uniqueness of Inverse',
    shortTitle: 'Invertibility & Uniqueness',
    priority: 'Very High',
    category: 'Invertibility',
    estimatedMinutes: 16,
    conceptSnapshot:
      'A square matrix A is invertible if there exists a matrix B such that AB = BA = I, in which case B is the unique inverse A⁻¹. A matrix is invertible if and only if it is non-singular (det A ≠ 0). The proof of uniqueness of inverse is explicitly mandated in the IISER syllabus and relies on matrix associativity: B = BI = B(AC) = (BA)C = IC = C.',
    definitions: [
      {
        term: 'Invertible (Non-Singular) Matrix',
        symbol: 'AB = BA = I \\iff B = A^{-1}',
        definition:
          'A square matrix A for which there exists a square matrix B of the same order satisfying AB = BA = I.',
        condition: 'det(A) ≠ 0',
      },
      {
        term: 'Singular Matrix',
        symbol: '\\det(A) = 0',
        definition: 'A square matrix having determinant zero. A singular matrix has no multiplicative inverse.',
      },
      {
        term: 'Uniqueness of Inverse',
        symbol: 'B = C = A^{-1}',
        definition: 'If a square matrix possesses an inverse, that inverse is mathematically unique.',
      },
    ],
    formulas: [
      {
        id: 'f-uniqueness-proof',
        title: 'Rigorous Proof of Uniqueness of Inverse',
        latex: '\\begin{aligned} &\\text{Let } B \\text{ and } C \\text{ be inverses of } A: \\quad AB = BA = I, \\quad AC = CA = I. \\\\ &\\text{Then: } B = B \\cdot I = B(AC) = (BA)C = I \\cdot C = C. \\\\ &\\therefore B = C \\quad (\\text{The inverse is strictly unique!}) \\end{aligned}',
        meaning: 'Derivation relies directly on associative grouping: B(AC) = (BA)C.',
      },
      {
        id: 'f-inv-identities',
        title: 'Essential Invertibility Identities',
        latex: '\\begin{aligned} (A^{-1})^{-1} &= A \\\\ (AB)^{-1} &= B^{-1}A^{-1} & (\\text{Reversal Law}) \\\\ (A^T)^{-1} &= (A^{-1})^T \\\\ (kA)^{-1} &= \\frac{1}{k} A^{-1} \\quad (k \\ne 0) \\\\ \\det(A^{-1}) &= \\frac{1}{\\det(A)} \\end{aligned}',
        meaning: 'Fundamental properties governing inverse matrices under products, transposes, and determinants.',
      },
    ],
    visualKey: 'invertibility-visualizer',
    visualCaption:
      'Interactive Invertibility & Uniqueness Visualizer: follow the 5-step algebraic associativity proof and explore why matrix division is invalid.',
    propertiesAndPatterns: [
      'Invertibility condition: A square matrix A is invertible if and only if det(A) ≠ 0.',
      'One-sided inverse theorem: For finite square matrices of the same order, if AB = I, then automatically BA = I.',
      'Reversal law: (AB)⁻¹ = B⁻¹A⁻¹. Factors must be inverted and their multiplication sequence reversed.',
      'Self-inverse: If A² = I (involutory matrix), then A⁻¹ = A.',
    ],
    shortcuts: [
      {
        title: 'Determinant of Inverse',
        technique: 'det(A⁻¹) = 1 / det(A). If det(A) = 4, then det(A⁻¹) = 1/4 without finding a single entry of A⁻¹!',
      },
      {
        title: '2×2 Inverse Shortcut',
        technique: 'For A = [[a, b], [c, d]]: A⁻¹ = (1 / (ad - bc)) · [[d, -b], [-c, a]]. Swap diagonal entries, negate off-diagonal entries, divide by det.',
      },
    ],
    microExamples: [
      {
        prompt: 'If A and B are invertible matrices of order 3 with det(A) = 2 and det(B) = -3, find det(2 A⁻¹ Bᵀ).',
        steps: [
          'Use scaling property for 3×3 matrix: det(2M) = 2³ det(M) = 8 det(M).',
          'Use multiplicative property: det(A⁻¹ Bᵀ) = det(A⁻¹) · det(Bᵀ).',
          'det(A⁻¹) = 1/det(A) = 1/2.',
          'det(Bᵀ) = det(B) = -3.',
          'Result: 8 · (1/2) · (-3) = 8 · (-1.5) = -12.',
        ],
        takeaway: 'Determinants of inverse expressions evaluate instantly without matrix elements.',
      },
    ],
    traps: [
      {
        id: 't-07-element-reciprocals',
        trap: 'Obtaining A⁻¹ by taking the reciprocal (1/x) of every entry of A.',
        whyWrong: 'Matrix inversion is NOT entry-wise reciprocation. The inverse requires adj(A) / det(A).',
        correction: 'Never invert individual matrix entries.',
      },
      {
        id: 't-07-inverse-reversal',
        trap: 'Writing (AB)⁻¹ = A⁻¹B⁻¹.',
        whyWrong: 'Because matrix multiplication is non-commutative, the inverse reverses factor order: (AB)⁻¹ = B⁻¹A⁻¹.',
        correction: 'Always reverse factor order: (ABC)⁻¹ = C⁻¹B⁻¹A⁻¹.',
      },
    ],
    rapidRecall: [
      'A is invertible iff A is square and det(A) ≠ 0.',
      'Uniqueness proof: B = BI = B(AC) = (BA)C = IC = C.',
      '(AB)⁻¹ = B⁻¹A⁻¹ (reversal law).',
      '(A^T)⁻¹ = (A⁻¹)^T and det(A⁻¹) = 1 / det(A).',
      'For 2×2: A⁻¹ = (1 / det) · [[d, -b], [-c, a]].',
    ],
  },
];
