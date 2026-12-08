import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  {
    id: 'mat-08-determinants-intro',
    number: 8,
    title: 'Determinants of Matrices up to 3 × 3',
    shortTitle: 'Determinants up to 3×3',
    priority: 'Very High',
    category: 'Determinants',
    estimatedMinutes: 18,
    conceptSnapshot:
      'A determinant is a unique scalar value assigned to every square matrix. For order 1, |[a]| = a. For order 2, det = ad - bc. For order 3, the determinant can be evaluated by Laplace cofactor expansion along any row or column, or by the Sarrus diagonal rule. Geometrically, the absolute value of a 2×2 determinant measures planar area scaling, and det(A) = 0 indicates that the matrix is singular and collapses dimensions.',
    definitions: [
      {
        term: 'Determinant',
        symbol: '\\det(A) \\text{ or } |A|',
        definition:
          'A scalar function defined solely for square matrices that encodes geometric scaling, invertibility, and linear transformation volume expansion.',
        condition: 'Defined only for square matrices (n × n)',
      },
      {
        term: 'Order 1 Determinant',
        symbol: '|[a]| = a',
        definition: 'For a 1×1 matrix, the determinant equals the entry itself (note: not absolute value; can be negative).',
      },
      {
        term: 'Order 2 Determinant',
        symbol: '\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc',
        definition: 'Product of the main diagonal entries minus the product of the off-diagonal entries.',
      },
      {
        term: 'Order 3 Determinant',
        symbol: '\\det(A) = a_{11} C_{11} + a_{12} C_{12} + a_{13} C_{13}',
        definition: 'Evaluated by Laplace expansion along any row or column using signed 2×2 subdeterminants.',
      },
    ],
    formulas: [
      {
        id: 'f-det-3x3-expansion',
        title: '3×3 Row 1 Expansion Formula',
        latex: '\\begin{vmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{vmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)',
        meaning: 'Expand along the first row with alternating signs (+, -, +).',
      },
      {
        id: 'f-sarrus-formula',
        title: 'Sarrus Rule for 3×3 Determinants',
        latex: '\\det(A) = (aei + bfg + cdh) - (ceg + afh + bdi)',
        meaning: 'Sum of products along the three down-right diagonals minus sum of products along the three up-right diagonals.',
        commonMistake: 'Applying Sarrus rule to 4×4 or higher determinants, where it completely fails.',
      },
      {
        id: 'f-geo-meaning-det',
        title: 'Geometric Interpretation of Determinant',
        latex: '|\\det(A)| = \\text{Area scaling factor in 2D} \\quad (\\text{Volume scaling factor in 3D})',
        meaning: 'Sign indicates orientation (positive = preserves orientation; negative = reflects orientation). det = 0 collapses area to 0.',
      },
    ],
    visualKey: 'determinant-calculator-lab',
    visualCaption:
      'Interactive Determinant Calculator: compute 2×2 and 3×3 determinants with editable entries, Sarrus diagonal breakdown, and Laplace expansion along any selected row or column.',
    propertiesAndPatterns: [
      'A matrix is an array of numbers enclosed in [ ]; a determinant is a scalar number enclosed in vertical bars | |.',
      'Determinant can be expanded along ANY row or ANY column; all 6 expansions yield identically the same numerical value.',
      'Always choose the row or column with the most zeros to minimize computational effort.',
    ],
    shortcuts: [
      {
        title: 'Zero-Hunter Strategy',
        technique:
          'Before expanding, scan for the line with the highest count of zeros. Expanding along a line with two zeros in a 3×3 determinant reduces the calculation to a single 2×2 determinant!',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate |A| = [[3, 0, 0], [4, 2, -1], [7, 5, 6]].',
        steps: [
          'Row 1 has two zeros: [3, 0, 0]. Expand along Row 1!',
          'det(A) = 3 · |[[2, -1], [5, 6]]| - 0 + 0.',
          '2×2 subdeterminant = 2(6) - (-1)(5) = 12 + 5 = 17.',
          'det(A) = 3 · 17 = 51.',
        ],
        takeaway: 'Expanding along a line with zeros saves immense examination time.',
      },
    ],
    traps: [
      {
        id: 't-08-det-1x1-abs',
        trap: 'Confusing determinant of a 1×1 matrix with absolute value: |[-5]| = 5.',
        whyWrong: 'The vertical bars represent determinant notation, NOT absolute value. For A = [-5], det(A) = -5.',
        correction: 'Determinant of [a] is a, which can be strictly negative.',
      },
      {
        id: 't-08-sarrus-higher-dim',
        trap: 'Using the Sarrus rule on a 4×4 determinant.',
        whyWrong: 'Sarrus rule only accounts for 6 permutations; a 4×4 determinant has 4! = 24 permutations.',
        correction: 'Sarrus rule is strictly valid ONLY for 3×3 determinants.',
      },
    ],
    rapidRecall: [
      'Determinants exist ONLY for square matrices (n × n).',
      '2×2 formula: ad - bc.',
      '3×3: Expand along any row/column with (+, -, +) sign pattern or use Sarrus rule.',
      'det(A) = 0 indicates a singular matrix with no inverse.',
      '|det(A)| represents geometric transformation area scaling.',
    ],
  },
  {
    id: 'mat-09-properties-determinants',
    number: 9,
    title: 'Properties of Determinants',
    shortTitle: 'Determinant Properties',
    priority: 'Very High',
    category: 'Determinants',
    estimatedMinutes: 22,
    conceptSnapshot:
      'The 17 fundamental properties of determinants provide powerful algebraic shortcuts that evaluate complex determinants without expansion. Row replacement preserves value; row interchange reverses sign; proportional or identical lines yield zero; and scalar multiplication of an entire n×n matrix scales the determinant by kⁿ. These properties form the core of IISER determinant questions.',
    definitions: [
      {
        term: 'Property of Invariance (Row Replacement)',
        symbol: 'R_i \\rightarrow R_i + k R_j \\implies \\det \\text{ unchanged}',
        definition: 'Adding any scalar multiple of one row (or column) to another leaves the determinant value unchanged.',
      },
      {
        term: 'Property of Reflection (Sign Reversal)',
        symbol: 'R_i \\leftrightarrow R_j \\implies \\det(B) = -\\det(A)',
        definition: 'Interchanging any two rows or two columns changes the sign of the determinant.',
      },
      {
        term: 'Identical & Proportional Lines',
        symbol: 'R_i = R_j \\text{ or } R_i = kR_j \\implies \\det(A) = 0',
        definition: 'If any two rows or columns are identical or proportional, the determinant is identically zero.',
      },
      {
        term: 'Matrix Scaling Property',
        symbol: '\\det(kA) = k^n \\det(A)',
        definition: 'Multiplying an entire n×n matrix by scalar k multiplies its determinant by kⁿ.',
      },
    ],
    formulas: [
      {
        id: 'f-det-props-1-to-8',
        title: 'Master Determinant Invariance & Zero Rules',
        latex: '\\begin{aligned} \\text{P1 (Transpose)}: &\\quad \\det(A^T) = \\det(A) \\\\ \\text{P2 (Interchange)}: &\\quad R_i \\leftrightarrow R_j \\implies \\det \\to -\\det \\\\ \\text{P3 (Identical)}: &\\quad R_i = R_j \\implies \\det(A) = 0 \\\\ \\text{P4 (Proportional)}: &\\quad R_i = k R_j \\implies \\det(A) = 0 \\\\ \\text{P5 (Zero Line)}: &\\quad R_i = \\mathbf{0} \\implies \\det(A) = 0 \\\\ \\text{P6 (Factor out line)}: &\\quad \\text{Factor extracted from a SINGLE row/col} \\\\ \\text{P7 (Full matrix scale)}: &\\quad \\det(kA) = k^n \\det(A) \\quad (\\text{for } n \\times n) \\\\ \\text{P8 (Replacement)}: &\\quad R_i \\to R_i + k R_j \\implies \\det \\text{ is unchanged} \\end{aligned}',
        meaning: 'Foundational determinant algebraic laws 01 through 08.',
      },
      {
        id: 'f-det-props-9-to-17',
        title: 'Master Multiplicative, Power & Symmetry Rules',
        latex: '\\begin{aligned} \\text{P9 (Linearity)}: &\\quad \\det \\text{ is linear in any SINGLE row or column} \\\\ \\text{P10 (Triangular)}: &\\quad \\det(A) = a_{11} a_{22} \\dots a_{nn} \\quad (\\text{product of diagonals}) \\\\ \\text{P11 (Product)}: &\\quad \\det(AB) = \\det(A) \\det(B) \\\\ \\text{P12 (Identity)}: &\\quad \\det(I) = 1 \\\\ \\text{P13 (Inverse)}: &\\quad \\det(A^{-1}) = \\frac{1}{\\det(A)} \\\\ \\text{P14 (Powers)}: &\\quad \\det(A^k) = (\\det A)^k \\\\ \\text{P15 (Negative)}: &\\quad \\det(-A) = (-1)^n \\det(A) \\\\ \\text{P16 (Odd Skew-Symm)}: &\\quad A^T = -A, \\, n \\text{ odd} \\implies \\det(A) = 0 \\\\ \\text{P17 (Orthogonal)}: &\\quad A^T A = I \\implies \\det(A) = \\pm 1 \\end{aligned}',
        meaning: 'Determinant algebraic laws 09 through 17.',
      },
    ],
    visualKey: 'determinant-property-lab',
    visualCaption:
      'Interactive Determinant Property Lab: test all 17 fundamental determinant identities with live numerical matrices, extracted factors, and sign-tracking.',
    propertiesAndPatterns: [
      'Linearity applies to ONE line at a time: |[a+x, b+y, c+z]| can be split into two determinants, but you CANNOT split arbitrary additions across the whole matrix.',
      'det(A + B) ≠ det(A) + det(B) in general! Determinants are NOT additive over matrix sums.',
      'Odd-order skew-symmetric proof: det(A) = det(Aᵀ) = det(-A) = (-1)ⁿ det(A). If n is odd, (-1)ⁿ = -1 => det(A) = -det(A) => 2det(A) = 0 => det(A) = 0.',
    ],
    shortcuts: [
      {
        title: 'Factor Extraction from Multiple Rows',
        technique: 'If row 1 has common factor a, row 2 has factor b, row 3 has factor c: pull out abc outside: det = abc · |simplified|.',
      },
      {
        title: 'Triangular Reduction Shortcut',
        technique: 'Use row replacements R_i → R_i + kR_j to reduce the matrix to upper triangular form. The determinant is then simply the product of diagonal entries!',
      },
    ],
    microExamples: [
      {
        prompt: 'If A is a 3×3 matrix with det(A) = 5, find det(2A) and det(A³).',
        steps: [
          'Order n = 3.',
          'det(2A) = 2³ det(A) = 8 · 5 = 40.',
          'det(A³) = (det A)³ = 5³ = 125.',
        ],
        takeaway: 'Scalar scaling scales by kⁿ; matrix powers raise determinant to the same power.',
      },
      {
        prompt: 'Prove det([[0, a, b], [-a, 0, c], [-b, -c, 0]]) = 0 without expanding.',
        steps: [
          'Notice A is a 3×3 skew-symmetric matrix (a_{ii} = 0 and a_{ij} = -a_{ji}).',
          'Order n = 3 is an odd number.',
          'By Property 16, the determinant of any real skew-symmetric matrix of odd order is identically zero.',
        ],
        takeaway: 'Zero determinant can be recognized instantly from matrix symmetry.',
      },
    ],
    traps: [
      {
        id: 't-09-det-sum',
        trap: 'Assuming det(A + B) = det(A) + det(B).',
        whyWrong: 'Determinants are non-linear over full matrix addition. Counterexample: A = [[1, 0], [0, 0]], B = [[0, 0], [0, 1]]. det(A)=0, det(B)=0, but det(A+B) = det(I) = 1 ≠ 0+0.',
        correction: 'Never distribute det across addition: det(A + B) ≠ det(A) + det(B).',
      },
      {
        id: 't-09-scaling-power',
        trap: 'Writing det(kA) = k det(A) for an n×n matrix.',
        whyWrong: 'Every row contributes a factor of k. For n rows, the cumulative factor is kⁿ.',
        correction: 'Always include the dimension exponent: det(kA) = kⁿ det(A).',
      },
    ],
    rapidRecall: [
      'det(Aᵀ) = det(A); det(AB) = det(A)det(B); det(A⁻¹) = 1/det(A).',
      'det(kA) = kⁿ det(A) for n × n matrix.',
      'Row swap flips sign (-1); row replacement R_i → R_i + kR_j leaves det unchanged.',
      'Identical or proportional rows/columns => det = 0.',
      'Triangular / diagonal matrix => det = product of diagonal entries.',
      'Odd-order skew-symmetric matrix => det = 0.',
    ],
  },
  {
    id: 'mat-10-minors-cofactors',
    number: 10,
    title: 'Minors, Cofactors and Expansion',
    shortTitle: 'Minors & Cofactors',
    priority: 'Very High',
    category: 'Cofactors',
    estimatedMinutes: 18,
    conceptSnapshot:
      'The minor M_{ij} of entry a_{ij} is the determinant of the submatrix obtained by deleting the ith row and jth column. The cofactor C_{ij} is the signed minor: C_{ij} = (-1)^{i+j} M_{ij}. The sum of products of entries of any row with their corresponding cofactors equals det(A), whereas multiplying entries of one row with cofactors of a DIFFERENT row yields zero (orthogonal zero-sum identity).',
    definitions: [
      {
        term: 'Minor',
        symbol: 'M_{ij}',
        definition: 'The determinant of the (n-1)×(n-1) submatrix left after deleting the ith row and jth column of matrix A.',
      },
      {
        term: 'Cofactor',
        symbol: 'C_{ij} = (-1)^{i+j} M_{ij}',
        definition: 'The minor M_{ij} multiplied by the position sign (-1)^{i+j}.',
      },
      {
        term: 'Checkerboard Sign Pattern',
        symbol: '(-1)^{i+j}',
        definition: 'For 3×3: [[+, -, +], [-, +, -], [+, -, +]]. Sign is +1 if (i+j) is even; -1 if (i+j) is odd.',
      },
      {
        term: 'Cofactor Matrix',
        symbol: 'C = [C_{ij}]_{n \\times n}',
        definition: 'The matrix whose entries are the cofactors of the corresponding elements of A.',
      },
    ],
    formulas: [
      {
        id: 'f-cofactor-formula',
        title: 'Cofactor Definition & Sign Rule',
        latex: 'C_{ij} = (-1)^{i+j} M_{ij} = \\begin{cases} +M_{ij} & \\text{if } i + j \\text{ is even} \\\\ -M_{ij} & \\text{if } i + j \\text{ is odd} \\end{cases}',
        meaning: 'Determines the signed cofactor of element a_{ij}.',
      },
      {
        id: 'f-laplace-expansion-general',
        title: 'Laplace Cofactor Expansion Theorems',
        latex: '\\begin{aligned} \\sum_{j=1}^n a_{ij} C_{ij} &= \\det(A) & (\\text{Expansion along Row } i) \\\\ \\sum_{i=1}^n a_{ij} C_{ij} &= \\det(A) & (\\text{Expansion along Column } j) \\end{aligned}',
        meaning: 'Sum of elements times their own cofactors equals the determinant.',
      },
      {
        id: 'f-orthogonal-cofactor-identity',
        title: 'Orthogonal Zero-Sum Cofactor Identity',
        latex: '\\sum_{j=1}^n a_{ij} C_{kj} = 0 \\quad (\\text{for } i \\ne k)',
        meaning: 'Multiplying elements of row i with cofactors of a different row k produces 0. Leads directly to A · adj(A) = det(A) · I.',
      },
    ],
    visualKey: 'minor-cofactor-explorer',
    visualCaption:
      'Interactive Minor & Cofactor Explorer: click any matrix cell to visualize row/column deletion, minor submatrix evaluation, checkerboard sign mapping, and orthogonal zero-sum checks.',
    propertiesAndPatterns: [
      'For a 3×3 matrix, there are exactly 9 minors and 9 cofactors.',
      'The sign of cofactor C_{ij} depends purely on the sum of coordinates (i + j), NOT on whether the numerical entry a_{ij} is positive or negative!',
      'The orthogonal identity ∑ a_{ij} C_{kj} = 0 reflects the fact that it evaluates the determinant of a matrix having two identical rows (row i and row k).',
    ],
    shortcuts: [
      {
        title: 'Fast Checkerboard Sign Check',
        technique: 'Corner entries and the center entry of a 3×3 matrix always have POSITIVE signs (+). Edge-center entries (top-mid, bottom-mid, left-mid, right-mid) have NEGATIVE signs (-).',
      },
    ],
    microExamples: [
      {
        prompt: 'Find M12 and C12 for A = [[2, -3, 5], [6, 0, 4], [1, 5, -7]].',
        steps: [
          'To find M12: delete Row 1 and Col 2. Submatrix = [[6, 4], [1, -7]].',
          'M12 = 6(-7) - 4(1) = -42 - 4 = -46.',
          'Position sign: (-1)^{1+2} = (-1)³ = -1.',
          'C12 = (-1) · M12 = (-1)(-46) = +46.',
        ],
        takeaway: 'Minor is the subdeterminant; cofactor incorporates the coordinate sign (-1)^{i+j}.',
      },
    ],
    traps: [
      {
        id: 't-10-minor-vs-cofactor',
        trap: 'Confusing minor M_{ij} with cofactor C_{ij}.',
        whyWrong: 'A minor has no sign factor; a cofactor includes (-1)^{i+j}. They differ by a minus sign whenever i+j is odd.',
        correction: 'Always check if (i+j) is odd; if so, C_{ij} = -M_{ij}.',
      },
      {
        id: 't-10-cofactor-matrix-vs-adj',
        trap: 'Assuming the cofactor matrix C is the adjoint matrix.',
        whyWrong: 'The adjoint is the TRANSPOSE of the cofactor matrix: adj(A) = Cᵀ.',
        correction: 'Never forget to transpose the cofactor matrix to obtain adj(A).',
      },
    ],
    rapidRecall: [
      'Minor M_{ij}: delete row i, col j and take (n-1)×(n-1) determinant.',
      'Cofactor C_{ij} = (-1)^{i+j} M_{ij}.',
      'Row expansion: ∑ a_{ij} C_{ij} = det(A).',
      'Different row expansion: ∑ a_{ij} C_{kj} = 0 (for i ≠ k).',
      'Adjoint adj(A) = [C_{ij}]ᵀ (transpose of cofactor matrix).',
    ],
  },
  {
    id: 'mat-11-geometric-applications',
    number: 11,
    title: 'Geometrical Applications of Determinants',
    shortTitle: 'Geometric Apps & Area',
    priority: 'High',
    category: 'Applications',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Determinants provide an elegant coordinate formula for the area of a triangle formed by three vertices (x₁, y₁), (x₂, y₂), (x₃, y₃). The geometric area is ½ |Δ|, where Δ is the 3×3 coordinate determinant with a final column of ones. If Δ = 0, the three points are collinear. This directly connects to the 2D vector cross-product magnitude ½ |AB × AC| from Chapter 05.',
    definitions: [
      {
        term: 'Triangle Area Determinant',
        symbol: '\\Delta = \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}',
        definition: 'The coordinate determinant whose magnitude scaled by ½ represents the area of ΔABC.',
      },
      {
        term: 'Collinearity Criterion',
        symbol: '\\Delta = 0',
        definition: 'Three points A, B, C in the Cartesian plane lie on the same straight line if and only if Δ = 0.',
      },
      {
        term: 'Signed Area',
        symbol: '\\frac{1}{2} \\Delta',
        definition: 'Positive if vertices A, B, C are traversed counter-clockwise; negative if traversed clockwise.',
      },
    ],
    formulas: [
      {
        id: 'f-triangle-area-det',
        title: 'Area of Triangle via Determinant',
        latex: '\\text{Area}(\\Delta ABC) = \\frac{1}{2} |\\Delta| = \\frac{1}{2} \\left| \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} \\right|',
        meaning: 'Must take absolute value |Δ| because geometric area cannot be negative.',
      },
      {
        id: 'f-triangle-area-expanded',
        title: 'Expanded Coordinate Area Formula',
        latex: '\\text{Area} = \\frac{1}{2} |x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|',
        meaning: 'Obtained by expanding the 3×3 determinant along the third column or using shoelace algorithm.',
      },
      {
        id: 'f-collinear-condition',
        title: 'Condition for Three Collinear Points',
        latex: '\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} = 0 \\iff A, B, C \\text{ are collinear}',
        meaning: 'Degenerate triangle with zero enclosed area.',
      },
    ],
    visualKey: 'triangle-area-lab',
    visualCaption:
      'Interactive Triangle Area Explorer: adjust vertex coordinates in the 2D Cartesian plane, observe signed and absolute determinant values, and test collinearity.',
    propertiesAndPatterns: [
      'The factor of ½ is mandatory; omitting it yields the area of the parallelogram formed by the displacement vectors.',
      'Interchanging two vertices reverses the determinant sign (by Property 2 of determinants), but taking absolute value preserves the identical geometric area.',
      'Finding unknown coordinates: If area is given as k sq units, set ½ Δ = ±k (both positive and negative signs must be solved!).',
    ],
    shortcuts: [
      {
        title: 'Translation to Origin Shortcut',
        technique:
          'Shift point A(x₁, y₁) to origin (0, 0) by subtracting (x₁, y₁) from all three points. The area determinant simplifies to a 2×2 determinant: Area = ½ |(x₂ - x₁)(y₃ - y₁) - (x₃ - x₁)(y₂ - y₁)|.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the area of the triangle with vertices (3, 8), (-4, 2), and (5, -1).',
        steps: [
          'Set up determinant Δ = |[[3, 8, 1], [-4, 2, 1], [5, -1, 1]]|.',
          'Expand: 3(2 - (-1)) - 8(-4 - 5) + 1(4 - 10) = 3(3) - 8(-9) + 1(-6) = 9 + 72 - 6 = 75.',
          'Area = ½ |Δ| = ½ |75| = 37.5 sq units.',
        ],
        takeaway: 'Area is half the absolute value of the coordinate determinant.',
      },
      {
        prompt: 'Find k if points (k, 2-2k), (-k+1, 2k), and (-4-k, 6-2k) are collinear.',
        steps: [
          'For collinearity: determinant Δ = 0.',
          'Substitute points into coordinate determinant and simplify using row operations: R2 → R2 - R1, R3 → R3 - R1.',
          'Solving the resulting linear equation yields k = -1 or k = 1/2.',
        ],
        takeaway: 'Collinearity conditions generate parameter equations directly via Δ = 0.',
      },
    ],
    traps: [
      {
        id: 't-11-missing-half',
        trap: 'Forgetting the factor of ½ in the triangle area formula.',
        whyWrong: 'The determinant alone computes the area of the enclosing parallelogram, which is double the triangle area.',
        correction: 'Always multiply by ½: Area = ½ |Δ|.',
      },
      {
        id: 't-11-missing-plus-minus',
        trap: 'Solving for an unknown coordinate with given area A without considering both ± signs.',
        whyWrong: 'Since Area = ½ |Δ|, we have Δ = ± 2(Area). Omitting the negative sign misses valid geometric solutions.',
        correction: 'Always set Δ = +2k and Δ = -2k.',
      },
    ],
    rapidRecall: [
      'Triangle area = ½ |Δ|, where Δ = |[[x_1, y_1, 1], [x_2, y_2, 1], [x_3, y_3, 1]]|.',
      'Collinear points: Δ = 0 (zero area).',
      'When area is given, solve Δ = ± 2(Area) for unknown coordinates.',
      'Vector connection: Area = ½ |AB × AC|.',
    ],
  },
  {
    id: 'mat-12-adjoint-inverse',
    number: 12,
    title: 'Adjoint and Inverse of a Square Matrix',
    shortTitle: 'Adjoint & Inverse',
    priority: 'Very High',
    category: 'Invertibility',
    estimatedMinutes: 22,
    conceptSnapshot:
      'The adjoint adj(A) is the transpose of the cofactor matrix Cᵀ. The fundamental identity states A · adj(A) = adj(A) · A = det(A) · I. If det(A) ≠ 0, the inverse is given by A⁻¹ = adj(A) / det(A). For a 2×2 matrix, the inverse is found by swapping diagonal elements and negating off-diagonal elements. Key adjoint identities include det(adj A) = (det A)^{n-1} and adj(adj A) = (det A)^{n-2} A.',
    definitions: [
      {
        term: 'Adjoint (Classical Adjugate)',
        symbol: '\\text{adj}(A) = C^T',
        definition: 'The transpose of the cofactor matrix of a square matrix A.',
      },
      {
        term: 'Fundamental Adjoint Identity',
        symbol: 'A \\cdot \\text{adj}(A) = \\text{adj}(A) \\cdot A = \\det(A) \\cdot I',
        definition: 'The universal identity connecting any square matrix, its adjoint, and its determinant.',
      },
      {
        term: 'Inverse Formula',
        symbol: 'A^{-1} = \\frac{\\text{adj}(A)}{\\det(A)}',
        definition: 'The exact formula for the multiplicative inverse of an invertible square matrix (det A ≠ 0).',
        condition: 'det(A) ≠ 0',
      },
    ],
    formulas: [
      {
        id: 'f-2x2-inv-shortcut',
        title: '2×2 Adjoint & Inverse Shortcut',
        latex: 'A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\implies \\text{adj}(A) = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}, \\quad A^{-1} = \\frac{1}{ad - bc} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}',
        meaning: 'Swap main diagonal entries (a ↔ d); change signs of off-diagonal entries (b → -b, c → -c); divide by det.',
      },
      {
        id: 'f-adj-determinant-identities',
        title: 'Master Adjoint Power & Determinant Identities',
        latex: '\\begin{aligned} \\det(\\text{adj}(A)) &= (\\det A)^{n-1} \\\\ \\text{adj}(\\text{adj}(A)) &= (\\det A)^{n-2} A \\quad (n \\ge 3) \\\\ \\det(\\text{adj}(\\text{adj}(A))) &= (\\det A)^{(n-1)^2} \\\\ \\text{adj}(kA) &= k^{n-1} \\text{adj}(A) \\\\ \\text{adj}(AB) &= \\text{adj}(B) \\text{adj}(A) \\quad (\\text{Reversal Law}) \\end{aligned}',
        meaning: 'Essential formula identities frequently tested in IISER / JEE advanced matrix problems.',
      },
    ],
    visualKey: 'adjoint-inverse-lab',
    visualCaption:
      'Interactive Adjoint & Inverse Lab: step through the 4-stage pipeline (Matrix A → Cofactors C → Adjoint Cᵀ → Inverse A⁻¹) with live A · adj(A) = det(A)I verification.',
    propertiesAndPatterns: [
      'A singular matrix (det A = 0) still HAS an adjoint, but it does NOT have an inverse!',
      'If A is symmetric (Aᵀ = A), then adj(A) is also symmetric.',
      'If A is diagonal, adj(A) is also diagonal.',
      'The determinant of adj(A) for a 3×3 matrix is (det A)², NOT (det A)³.',
    ],
    shortcuts: [
      {
        title: 'Fast det(adj A) Calculation',
        technique: 'Never calculate the 9 entries of adj(A) just to find its determinant! For 3×3: det(adj A) = (det A)². If det(A) = 3, det(adj A) = 3² = 9 instantly.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the inverse of A = [[2, 3], [1, 4]].',
        steps: [
          'Calculate determinant: det(A) = (2)(4) - (3)(1) = 8 - 3 = 5 ≠ 0 (invertible).',
          'Find adjoint using 2×2 shortcut: swap diagonal (2 ↔ 4) and negate off-diagonal (3 → -3, 1 → -1).',
          'adj(A) = [[4, -3], [-1, 2]].',
          'Divide by det(A) = 5: A⁻¹ = 1/5 [[4, -3], [-1, 2]] = [[0.8, -0.6], [-0.2, 0.4]].',
          'Check: A · A⁻¹ = [[2(0.8)+3(-0.2), 2(-0.6)+3(0.4)], [1(0.8)+4(-0.2), 1(-0.6)+4(0.4)]] = [[1, 0], [0, 1]] = I. Verified!',
        ],
        takeaway: '2×2 inverse shortcut executes in under 15 seconds.',
      },
      {
        prompt: 'If A is a 3×3 matrix with det(A) = 4, find det(adj(2A)).',
        steps: [
          'First evaluate adj(2A) using scaling rule: adj(kA) = k^{n-1} adj(A).',
          'For n = 3: adj(2A) = 2^{3-1} adj(A) = 4 adj(A).',
          'Now take determinant: det(4 adj(A)).',
          'Using det(kM) = k^n det(M) for n=3: det(4 adj(A)) = 4³ det(adj A).',
          'Use det(adj A) = (det A)^{n-1} = 4² = 16.',
          'Result: 4³ · 16 = 64 · 16 = 1024.',
        ],
        takeaway: 'Combine scalar adjoint rules with determinant scaling laws carefully.',
      },
    ],
    traps: [
      {
        id: 't-12-cofactor-transpose',
        trap: 'Forgetting to transpose the cofactor matrix to obtain the adjoint.',
        whyWrong: 'adj(A) is defined as Cᵀ (transpose of cofactors). Using C directly gives an incorrect adjoint.',
        correction: 'Always swap rows and columns of the cofactor matrix: adj(A) = Cᵀ.',
      },
      {
        id: 't-12-det-adj-power',
        trap: 'Writing det(adj A) = (det A)ⁿ instead of (det A)^{n-1}.',
        whyWrong: 'Taking determinant of A · adj(A) = det(A)I gives det(A) · det(adj A) = (det A)ⁿ => det(adj A) = (det A)^{n-1}.',
        correction: 'For order n: det(adj A) = (det A)^{n-1}. For 3×3, the exponent is 2.',
      },
    ],
    rapidRecall: [
      'adj(A) = Cᵀ (transpose of cofactor matrix).',
      'Fundamental identity: A · adj(A) = adj(A) · A = det(A) · I.',
      'A⁻¹ = adj(A) / det(A) (exists iff det(A) ≠ 0).',
      '2×2 shortcut: swap diagonal, negate off-diagonal, divide by det.',
      'det(adj A) = (det A)^{n-1}; adj(kA) = k^{n-1} adj(A).',
      'adj(AB) = adj(B) · adj(A) (reversal law).',
    ],
  },
  {
    id: 'mat-13-elementary-inversion',
    number: 13,
    title: 'Inverse Using Elementary Transformations',
    shortTitle: 'Gauss-Jordan Inversion',
    priority: 'High',
    category: 'Transformations',
    estimatedMinutes: 16,
    conceptSnapshot:
      'The Gauss–Jordan method inverts a matrix by applying elementary row operations to the augmented matrix [A | I]. As row operations transform the left block A into the identity matrix I, the exact same operations simultaneously transform the right block I into A⁻¹: [A | I] → [I | A⁻¹]. If any row of the left block becomes entirely zero during reduction, the matrix is singular and has no inverse.',
    definitions: [
      {
        term: 'Augmented Matrix for Inversion',
        symbol: '[A \\mid I_n]',
        definition: 'An n × 2n partitioned matrix containing matrix A on the left and identity matrix I on the right.',
      },
      {
        term: 'Gauss–Jordan Inversion Principle',
        symbol: '[A \\mid I] \\xrightarrow{\\text{ERO}} [I \\mid A^{-1}]',
        definition:
          'Because each ERO corresponds to left-multiplication by an elementary matrix E_k: E_p ... E_2 E_1 A = I implies E_p ... E_1 I = A⁻¹.',
      },
      {
        term: 'Pivot Element',
        symbol: 'a_{ii}^{(k)}',
        definition: 'The non-zero diagonal entry used to eliminate all other entries in its column.',
      },
    ],
    formulas: [
      {
        id: 'f-gauss-jordan-scheme',
        title: 'Gauss-Jordan Reduction Flow',
        latex: '[A \\mid I] \\xrightarrow{R_i \\leftrightarrow R_j} \\dots \\xrightarrow{R_i \\rightarrow k R_i} \\dots \\xrightarrow{R_i \\rightarrow R_i + c R_j} [I \\mid A^{-1}]',
        meaning: 'Systematic elimination: normalize pivot to 1, then eliminate all entries above and below the pivot.',
      },
      {
        id: 'f-singularity-detection',
        title: 'Singularity Detection via ERO',
        latex: '\\text{If any row of } A \\text{ becomes } [0, 0, \\dots, 0] \\implies \\det(A) = 0 \\implies A^{-1} \\text{ does not exist}',
        meaning: 'A zero row means matrix rank is less than n, confirming non-invertibility.',
      },
    ],
    visualKey: 'gauss-jordan-lab',
    visualCaption:
      'Interactive Gauss-Jordan Inversion Lab: step through augmented matrix reduction [A | I] → [I | A⁻¹] with pivot normalization and row elimination.',
    propertiesAndPatterns: [
      'Row operations ONLY: If you begin with elementary row operations on [A | I], you must use ROW operations exclusively until completion. Mixing row and column operations invalidates the result.',
      'Column operation analog: For elementary column operations, set up the vertically augmented block [A ; I] and apply ECO until the upper block becomes I.',
      'Zero pivot handling: If the pivot element is zero, interchange the current row with any lower row having a non-zero entry in that column (R_i ↔ R_k).',
    ],
    shortcuts: [
      {
        title: 'Systematic 3-Step Column Clearance',
        technique:
          'For each column k from 1 to n: (1) Ensure pivot a_{kk} ≠ 0 via row interchange if needed, (2) Normalize pivot to 1 via R_k → (1/a_{kk})R_k, (3) Clear all other entries in column k via R_i → R_i - a_{ik}R_k.',
      },
    ],
    microExamples: [
      {
        prompt: 'Use elementary row operations to invert A = [[1, 2], [3, 7]].',
        steps: [
          'Setup augmented matrix: [A | I] = [[1, 2 | 1, 0], [3, 7 | 0, 1]].',
          'Eliminate below pivot 1: R2 → R2 - 3R1 => [[1, 2 | 1, 0], [0, 1 | -3, 1]].',
          'Eliminate above pivot 2: R1 → R1 - 2R2 => [[1, 0 | 1 - 2(-3), 0 - 2(1)], [0, 1 | -3, 1]] = [[1, 0 | 7, -2], [0, 1 | -3, 1]].',
          'Left block is I₂. Right block is A⁻¹ = [[7, -2], [-3, 1]].',
          'Verify: [[1, 2], [3, 7]] [[7, -2], [-3, 1]] = [[7-6, -2+2], [21-21, -6+7]] = [[1, 0], [0, 1]]. Correct!',
        ],
        takeaway: 'Systematic elimination transforms [A | I] directly into [I | A⁻¹].',
      },
    ],
    traps: [
      {
        id: 't-13-mixing-row-col',
        trap: 'Mixing elementary row operations with elementary column operations while inverting.',
        whyWrong: 'Row operations represent pre-multiplication (E·A), while column operations represent post-multiplication (A·E). Mixing them destroys the identity [I | A⁻¹].',
        correction: 'Strictly stick to row operations from start to finish.',
      },
      {
        id: 't-13-forgetting-right-block',
        trap: 'Applying an operation to matrix A but forgetting to apply it to the identity matrix I on the right.',
        whyWrong: 'The augmented matrix is a single unified 2n-wide matrix. Every operation MUST be performed across all 2n columns.',
        correction: 'Always transform the entire row across both blocks simultaneously.',
      },
    ],
    rapidRecall: [
      'Setup: [A | I] (n × 2n augmented matrix).',
      'Goal: Apply EROs until left block becomes I => right block becomes A⁻¹.',
      'Never mix row and column operations.',
      'If a row of zeros appears in left block, A is singular (no inverse).',
      'Row interchange R_i ↔ R_k resolves zero pivots.',
    ],
  },
  {
    id: 'mat-14-linear-systems',
    number: 14,
    title: 'Applications to Systems of Linear Equations',
    shortTitle: 'Linear Systems & Cramer',
    priority: 'Very High',
    category: 'Applications',
    estimatedMinutes: 20,
    conceptSnapshot:
      'A system of linear equations can be written in matrix form as AX = B, where A is the coefficient matrix, X is the variable matrix, and B is the constant column. If det(A) ≠ 0, the system has a unique solution given by X = A⁻¹B or via Cramer’s rule x_i = D_i / D. If det(A) = 0, the system is either inconsistent (no solution) or consistent with infinitely many solutions.',
    definitions: [
      {
        term: 'Matrix Equation Form',
        symbol: 'AX = B',
        definition: 'Representation where A is n×n coefficient matrix, X is n×1 variable column, and B is n×1 constant column.',
      },
      {
        term: 'Matrix Inversion Method',
        symbol: 'X = A^{-1} B',
        definition: 'Multiplying both sides on the left by A⁻¹ gives the unique solution vector X.',
        condition: 'Requires det(A) ≠ 0',
      },
      {
        term: 'Cramer’s Rule',
        symbol: 'x_i = \\frac{D_i}{D}',
        definition:
          'Formula where D = det(A), and D_i is the determinant obtained by replacing the ith column of A with the constant column B.',
        condition: 'Requires D ≠ 0',
      },
      {
        term: 'Consistent vs Inconsistent',
        symbol: '\\text{Consistent: } \\ge 1 \\text{ solution}; \\quad \\text{Inconsistent: 0 solutions}',
        definition: 'A system is consistent if at least one solution exists; inconsistent if no solution satisfies all equations.',
      },
    ],
    formulas: [
      {
        id: 'f-cramer-rule-3var',
        title: 'Cramer’s Rule for 3 Variables',
        latex: 'x = \\frac{D_1}{D}, \\quad y = \\frac{D_2}{D}, \\quad z = \\frac{D_3}{D} \\quad (\\text{provided } D \\ne 0)',
        meaning: 'D = det(A); D_1, D_2, D_3 replace column 1, 2, 3 with constant column B.',
      },
      {
        id: 'f-consistency-classification',
        title: 'Classification of Solutions for Square Systems',
        latex: '\\begin{aligned} D \\ne 0 &\\implies \\text{Unique solution (Consistent)} \\\\ D = 0 \\text{ and at least one } D_i \\ne 0 &\\implies \\text{No solution (Inconsistent, Parallel Planes)} \\\\ D = 0 \\text{ and } D_1 = D_2 = D_3 = 0 &\\implies \\text{Infinitely many or No solution (Check Row Reduction)} \\end{aligned}',
        meaning: 'Diagnostic criteria for determining system solvability.',
      },
      {
        id: 'f-homogeneous-system',
        title: 'Homogeneous Linear Systems AX = O',
        latex: '\\begin{aligned} \\det(A) \\ne 0 &\\implies X = \\mathbf{0} \\quad (\\text{Only Trivial Solution } x = y = z = 0) \\\\ \\det(A) = 0 &\\implies \\text{Infinitely many non-trivial (non-zero) solutions exist} \\end{aligned}',
        meaning: 'A homogeneous system is ALWAYS consistent because X = O is always a solution.',
      },
    ],
    visualKey: 'linear-system-solver-lab',
    visualCaption:
      'Interactive Linear System Solver: explore matrix equation AX = B, calculate Cramer determinants D, D₁, D₂, and observe straight-line geometric intersections.',
    propertiesAndPatterns: [
      'Cramer’s rule requires D ≠ 0. If D = 0, Cramer’s rule CANNOT be used to find solutions directly.',
      'Left-multiplication requirement: AX = B implies X = A⁻¹B, NEVER BA⁻¹. Because matrix multiplication is non-commutative, you must multiply by A⁻¹ from the left.',
      'Homogeneous systems AX = O never have "no solution"; the trivial zero solution x = y = z = 0 always satisfies every equation.',
    ],
    shortcuts: [
      {
        title: 'Homogeneous Non-Trivial Shortcut',
        technique: 'When a problem states "the homogeneous system has a non-trivial solution", immediately set the coefficient determinant D = 0 and solve for the unknown parameter.',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve the system 2x + 5y = 1, 3x + 2y = 7 using Cramer’s rule.',
        steps: [
          'D = |[[2, 5], [3, 2]]| = 2(2) - 5(3) = 4 - 15 = -11 ≠ 0 (Unique solution).',
          'D1 (replace col 1 with [[1], [7]]): |[[1, 5], [7, 2]]| = 1(2) - 5(7) = 2 - 35 = -33.',
          'D2 (replace col 2 with [[1], [7]]): |[[2, 1], [3, 7]]| = 2(7) - 1(3) = 14 - 3 = 11.',
          'x = D1 / D = -33 / -11 = 3.',
          'y = D2 / D = 11 / -11 = -1.',
          'Solution: (x, y) = (3, -1). Check: 2(3)+5(-1) = 1, 3(3)+2(-1) = 7. Verified!',
        ],
        takeaway: 'Cramer’s rule solves 2-variable systems directly through three simple 2×2 determinants.',
      },
    ],
    traps: [
      {
        id: 't-14-det-zero-conclusion',
        trap: 'Concluding that D = 0 automatically implies "No Solution".',
        whyWrong: 'If D = 0 and all D_i = 0, the system may have infinitely many solutions (coincident equations).',
        correction: 'Use row reduction on [A | B] to distinguish between no solution and infinitely many solutions.',
      },
      {
        id: 't-14-mult-side',
        trap: 'Writing X = BA⁻¹ instead of X = A⁻¹B.',
        whyWrong: 'A⁻¹(AX) = (A⁻¹A)X = IX = X requires multiplying from the LEFT. B·A⁻¹ is mathematically wrong and usually dimensionally invalid.',
        correction: 'Always multiply A⁻¹ on the left: X = A⁻¹B.',
      },
    ],
    rapidRecall: [
      'Matrix equation: AX = B. Unique solution X = A⁻¹B iff det(A) ≠ 0.',
      'Cramer’s rule: x = D₁/D, y = D₂/D, z = D₃/D (valid iff D ≠ 0).',
      'D = 0 and some D_i ≠ 0 => Inconsistent (No Solution).',
      'Homogeneous AX = O: D ≠ 0 => only trivial zero solution; D = 0 => non-trivial solutions exist.',
    ],
  },
  {
    id: 'mat-15-combined-shortcuts',
    number: 15,
    title: 'Combined Matrix Algebra and Analytical Shortcuts',
    shortTitle: 'Analytical Toolkit',
    priority: 'Very High',
    category: 'Synthesis',
    estimatedMinutes: 20,
    conceptSnapshot:
      'Mastering IISER-level matrix questions requires rapid problem classification and specialized analytical shortcuts. Key techniques include solving parameter problems via det(A) = 0, evaluating high powers A^n through polynomial relations (A² = pA + qI), extracting inverse matrices from matrix polynomials A⁻¹ = (pI - A)/q, utilizing trace properties, and applying the 2×2 Cayley-Hamilton identity A² - tr(A)A + det(A)I = O.',
    definitions: [
      {
        term: 'Trace of a Matrix',
        symbol: '\\text{tr}(A) = \\sum_{i=1}^n a_{ii}',
        definition: 'The sum of the main diagonal entries of a square matrix.',
      },
      {
        term: 'Cayley-Hamilton Identity (2×2)',
        symbol: 'A^2 - \\text{tr}(A)A + \\det(A)I = O',
        definition: 'Every 2×2 matrix satisfies this characteristic polynomial equation identically.',
      },
      {
        term: 'Polynomial Inverse Technique',
        symbol: 'A^{-1} = \\frac{1}{q}(pI - A)',
        definition: 'If A² - pA + qI = O with q ≠ 0, factor as A(pI - A) = qI to read off the inverse instantly.',
      },
    ],
    formulas: [
      {
        id: 'f-trace-identities',
        title: 'Master Trace Properties',
        latex: '\\begin{aligned} \\text{tr}(A + B) &= \\text{tr}(A) + \\text{tr}(B) \\\\ \\text{tr}(kA) &= k \\text{tr}(A) \\\\ \\text{tr}(A^T) &= \\text{tr}(A) \\\\ \\text{tr}(AB) &= \\text{tr}(BA) \\quad (\\text{Cyclic Permutation}) \\end{aligned}',
        meaning: 'Trace is linear and invariant under transposition and cyclic product permutation.',
      },
      {
        id: 'f-cayley-2x2',
        title: '2×2 Cayley-Hamilton Identity',
        latex: 'A^2 - (a + d)A + (ad - bc)I = O \\iff A^2 - \\text{tr}(A)A + \\det(A)I = O',
        meaning: 'Enables instant reduction of high matrix powers A³, A⁴, A^n into linear combinations c₁A + c₂I.',
      },
      {
        id: 'f-poly-inverse-derivation',
        title: 'Inverse Extraction from Matrix Polynomial',
        latex: 'A^2 - pA + qI = O \\implies A(pI - A) = qI \\implies A \\cdot \\left[\\frac{pI - A}{q}\\right] = I \\implies A^{-1} = \\frac{pI - A}{q}',
        meaning: 'Derives A⁻¹ algebraically without computing minors or cofactors.',
      },
    ],
    visualKey: 'combined-matrix-lab',
    visualCaption:
      'Interactive Analytical Toolkit & Decision Tree: classify matrix questions into 8 standard archetypes and access instant formula recommendations.',
    propertiesAndPatterns: [
      'Idempotent power: If A² = A, then A^n = A for all n ≥ 1. If (I - A) is considered, (I - A)² = I - 2A + A² = I - 2A + A = I - A (also idempotent!).',
      'Involutory power: If A² = I, then A^n = I for even n, and A^n = A for odd n. Also A⁻¹ = A.',
      'Nilpotent determinant: If A^k = O, then det(A^k) = (det A)^k = 0 => det(A) = 0.',
      'Cyclic trace trick: tr(ABC) = tr(BCA) = tr(CAB), but tr(ABC) ≠ tr(BAC) in general.',
    ],
    shortcuts: [
      {
        title: 'Rapid A^n for 2×2 via Cayley-Hamilton',
        technique:
          'Compute tr(A) and det(A). Write A² = tr(A)A - det(A)I. Multiply by A to get A³ = tr(A)A² - det(A)A, substitute A², and simplify recursively.',
      },
      {
        title: 'Determinant Parameter Strategy',
        technique:
          'If question asks "Find λ such that matrix is singular", don’t guess! Write det(A(λ)) = 0, expand as a polynomial in λ, and factor the roots.',
      },
    ],
    microExamples: [
      {
        prompt: 'If A = [[3, 1], [-1, 2]], find A² using trace and determinant.',
        steps: [
          'tr(A) = 3 + 2 = 5.',
          'det(A) = (3)(2) - (1)(-1) = 6 + 1 = 7.',
          'By Cayley-Hamilton: A² - 5A + 7I = O.',
          'Therefore: A² = 5A - 7I.',
          'Substitute A and I: A² = 5[[3, 1], [-1, 2]] - 7[[1, 0], [0, 1]] = [[15-7, 5-0], [-5-0, 10-7]] = [[8, 5], [-5, 3]].',
        ],
        takeaway: 'Cayley-Hamilton computes matrix powers without tedious row-column multiplication.',
      },
      {
        prompt: 'If A satisfies A² - 4A + 3I = O, find A⁻¹.',
        steps: [
          'Isolate the identity term: A² - 4A = -3I => A(4I - A) = 3I.',
          'Divide by 3: A · [(4I - A) / 3] = I.',
          'By definition of inverse: A⁻¹ = ⅓(4I - A).',
        ],
        takeaway: 'Inverse is read directly from polynomial identities in one step.',
      },
    ],
    traps: [
      {
        id: 't-15-poly-div-zero',
        trap: 'Attempting to find A⁻¹ from A² - 4A = O when the constant term q is 0.',
        whyWrong: 'If there is no non-zero identity term (q = 0), A(A - 4I) = O, which means A may be singular and non-invertible.',
        correction: 'Polynomial inversion requires a non-zero scalar identity term qI (q ≠ 0).',
      },
    ],
    rapidRecall: [
      'Trace tr(A) = sum of main diagonal entries. tr(AB) = tr(BA).',
      '2×2 Cayley-Hamilton: A² - tr(A)A + det(A)I = O.',
      'Polynomial inverse: A² - pA + qI = O => A⁻¹ = (pI - A)/q (q ≠ 0).',
      'Idempotent: A² = A => A^n = A. Involutory: A² = I => A⁻¹ = A.',
      'Singular parameter problems: set det(A) = 0.',
    ],
  },
];
