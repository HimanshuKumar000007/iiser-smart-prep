export interface ConceptMapSubConcept {
  id: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  isHighYield: boolean;
  formula?: string;
}

export interface ConceptMapModule {
  id: string;
  moduleNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  streamId: string;
  iconName: string;
  accentHex: string;
  accentBg: string;
  borderColor: string;
  readTabConceptIndex: number;
  keyFormula: string;
  examFrequency: 'Very High' | 'High' | 'Medium';
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  visualizerKey: 'MatrixMultiplicationVisualizer' | 'DeterminantExpansionVisualizer' | 'MatrixInverseAdjointVisualizer' | 'LinearSystemCramerVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Matrix Operations & Multiplications' | 'Transpose & Symmetry' | 'Determinant Properties' | 'Adjoint & Inverse Systems';
  latex: string;
  variables: string;
  conditions: string;
  trap: string;
}

export interface ConceptBridge {
  id: string;
  sourceModule: string;
  targetChapter: string;
  relationship: string;
  takeaway: string;
}

export interface MicroChallenge {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const STREAMS = [
  {
    id: 'stream_a',
    title: 'Matrix Algebra, Operations & Invertibility',
    shortDesc: 'Order compatibility, row-by-column multiplication, transpose reversal, symmetric decomposition, and inverse uniqueness',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Determinants, Adjoints & Linear Systems',
    shortDesc: '3x3 Laplace expansions, multilinearity laws, minors & cofactors, adjugate matrix, and Cramer consistency',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Matrix Operations & Noncommutative Products',
    shortTitle: 'Operations & Products',
    description: 'Matrix order compatibility m×n, entry-wise addition, scalar scaling, and row-by-column product summation demonstrating general noncommutativity AB ≠ BA and zero divisors.',
    streamId: 'stream_a',
    iconName: 'Grid',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 3,
    keyFormula: 'c_{ij} = \\sum_{k=1}^n a_{ik} b_{kj}, \\quad AB \\ne BA \\text{ in general}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'MatrixMultiplicationVisualizer',
    corePrinciples: [
      'Multiplication AB requires columns of A to equal rows of B: (m×n)(n×p) = m×p.',
      'Matrix multiplication is noncommutative: even when defined, AB ≠ BA in general.',
      'Zero divisors exist: AB = O does not imply A = O or B = O.'
    ],
    pitfalls: [
      'Assuming (A + B)² = A² + 2AB + B²; it actually equals A² + AB + BA + B².',
      'Cancelling matrices: AB = AC does NOT imply B = C unless A is invertible.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Order Compatibility for Products',
        shortCue: '(m×n) × (n×p) yields (m×p)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '(m \\times n)(n \\times p) = m \\times p'
      },
      {
        id: 'c1_2',
        title: 'Noncommutativity & Algebraic Expansions',
        shortCue: 'AB ≠ BA; (A+B)(A-B) = A² - AB + BA - B²',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'AB \\ne BA'
      },
      {
        id: 'c1_3',
        title: 'Zero Divisors & Nilpotent Matrices',
        shortCue: 'AB = O without A = O or B = O',
        hasFormula: false,
        hasTrap: true,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Transpose, Symmetry & Invertibility',
    shortTitle: 'Transpose & Symmetry',
    description: 'Interchanging rows and columns, reversal law (AB)ᵀ = BᵀAᵀ, symmetric Aᵀ = A, skew-symmetric Aᵀ = -A matrices, unique symmetric-skew decomposition, and uniqueness of matrix inverse.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.1)',
    borderColor: 'rgba(14, 165, 233, 0.3)',
    readTabConceptIndex: 4,
    keyFormula: '(AB)^T = B^T A^T, \\quad A = \\frac{1}{2}(A + A^T) + \\frac{1}{2}(A - A^T)',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'MatrixMultiplicationVisualizer',
    corePrinciples: [
      'Transpose of product reverses factors: (AB)ᵀ = BᵀAᵀ and (ABC)ᵀ = CᵀBᵀAᵀ.',
      'Every square matrix A is uniquely expressible as sum of symmetric and skew-symmetric parts.',
      'If a matrix inverse exists, it is mathematically unique: AB = BA = I.'
    ],
    pitfalls: [
      'Forgetting that diagonal entries of a skew-symmetric matrix must be strictly zero (a_ii = -a_ii).',
      'Assuming (A + B)ᵀ has factor reversal; only products reverse: (A + B)ᵀ = Aᵀ + Bᵀ.'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Transpose Reversal Law',
        shortCue: '(AB)ᵀ = BᵀAᵀ',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '(AB)^T = B^T A^T'
      },
      {
        id: 'c2_2',
        title: 'Symmetric & Skew-Symmetric Split',
        shortCue: 'A = ½(A + Aᵀ) + ½(A - Aᵀ)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'A = \\frac{A+A^T}{2} + \\frac{A-A^T}{2}'
      },
      {
        id: 'c2_3',
        title: 'Uniqueness of Matrix Inverse',
        shortCue: 'AB = I and CA = I ⟹ B = C',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Elementary Row Operations & Echelon Forms',
    shortTitle: 'Elementary Transformations',
    description: 'The three reversible elementary row operations, elementary matrices, computing matrix inverses via augmented Gauss-Jordan elimination [A | I] ∼ [I | A⁻¹], and rank concepts.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.1)',
    borderColor: 'rgba(56, 189, 248, 0.3)',
    readTabConceptIndex: 5,
    keyFormula: 'R_i \\leftrightarrow R_j, \\quad R_i \\to k R_i, \\quad R_i \\to R_i + k R_j \\implies [A \\mid I] \\sim [I \\mid A^{-1}]',
    examFrequency: 'Medium',
    difficulty: 'Core',
    visualizerKey: 'MatrixMultiplicationVisualizer',
    corePrinciples: [
      'Elementary row operations correspond to pre-multiplying by invertible elementary matrices.',
      'Row operations preserve solution spaces of linear systems without altering rank.',
      'If [A | I] yields a row of zeros in the left partition, A is non-invertible.'
    ],
    pitfalls: [
      'Mixing row operations with column operations when finding A⁻¹ via row reduction.',
      'Applying non-invertible scaling k = 0 in R_i → k R_i.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Three Elementary Row Operations',
        shortCue: 'Interchange, nonzero scaling, and row replacement',
        hasFormula: true,
        hasTrap: true,
        isHighYield: false,
        formula: 'R_i \\to R_i + k R_j'
      },
      {
        id: 'c3_2',
        title: 'Gauss-Jordan Inverse Algorithm',
        shortCue: '[A | I] transformed to [I | A⁻¹]',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '[A \\mid I] \\sim [I \\mid A^{-1}]'
      },
      {
        id: 'c3_3',
        title: 'Singularity Detection via Zero Rows',
        shortCue: 'Row of zeros on left means det(A) = 0',
        hasFormula: false,
        hasTrap: true,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: '3×3 Determinants & Algebraic Properties',
    shortTitle: 'Determinants & Properties',
    description: 'Laplace cofactor expansion of square matrices up to order 3, multilinear alternating properties, transpose invariance det(Aᵀ) = det(A), scalar scaling det(kA) = kⁿ det(A), and det(AB) = det(A)det(B).',
    streamId: 'stream_b',
    iconName: 'Sparkles',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    readTabConceptIndex: 7,
    keyFormula: '\\det(kA) = k^n \\det(A), \\quad \\det(AB) = \\det(A)\\det(B), \\quad \\det(A^T) = \\det(A)',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'DeterminantExpansionVisualizer',
    corePrinciples: [
      'Interchanging any two rows or columns flips the determinant sign: |A\'| = -|A|.',
      'Adding a scalar multiple of a row to another leaves the determinant unchanged: R_i → R_i + kR_j.',
      'If any row/column is all zeros or proportional to another, the determinant is identically zero.'
    ],
    pitfalls: [
      'Factoring a scalar k from an n×n matrix: det(kA) = kⁿ det(A), NOT k det(A).',
      'Assuming det(A + B) = det(A) + det(B); determinant is NOT linear over addition.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Scalar Scaling Law: det(kA) = kⁿ det(A)',
        shortCue: 'Factor of k pulled out of each of the n rows',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\det(kA) = k^n \\det(A)'
      },
      {
        id: 'c4_2',
        title: 'Multiplicative Law: det(AB) = det(A)det(B)',
        shortCue: 'det(A⁻¹) = 1 / det(A)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\det(AB) = \\det(A)\\det(B)'
      },
      {
        id: 'c4_3',
        title: 'Row Addition Invariance',
        shortCue: 'R_i → R_i + k R_j leaves |A| unchanged',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '|A| = |A_{\\text{replaced}}|'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Minors, Cofactors & Geometric Area',
    shortTitle: 'Minors, Cofactors & Area',
    description: 'Minor subdeterminants M_ij, alternating signs C_ij = (-1)ᶦ⁺ʲ M_ij, false cofactor expansion vanishing identity, triangle area formula via determinant, and 3-point collinearity testing.',
    streamId: 'stream_b',
    iconName: 'Grid',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.1)',
    borderColor: 'rgba(236, 72, 153, 0.3)',
    readTabConceptIndex: 9,
    keyFormula: 'C_{ij} = (-1)^{i+j} M_{ij}, \\quad \\text{Area} = \\frac{1}{2} \\left| \\det \\begin{bmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{bmatrix} \\right|',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'DeterminantExpansionVisualizer',
    corePrinciples: [
      'Multiplying entries of row i by cofactors of row i yields det(A); by cofactors of row j (j≠i) yields 0.',
      'Area of triangle formed by (x₁, y₁), (x₂, y₂), (x₃, y₃) is ½ the absolute value of the 3×3 coordinate determinant.',
      'Collinearity of 3 points is identical to the vanishing of the coordinate determinant.'
    ],
    pitfalls: [
      'Missing the absolute value sign on triangle area (determinants can be negative signed areas).',
      'Confusing false cofactors: sum a_ik C_jk = 0 whenever i ≠ j.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Cofactor Formula & Sign Matrix',
        shortCue: 'C_ij = (-1)ᶦ⁺ʲ M_ij with checkerboard signs',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'C_{ij} = (-1)^{i+j} M_{ij}'
      },
      {
        id: 'c5_2',
        title: 'False Cofactors Vanishing Theorem',
        shortCue: '∑ a_ik C_jk = 0 for i ≠ j',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sum_{k} a_{ik} C_{jk} = 0 \\quad (i \\ne j)'
      },
      {
        id: 'c5_3',
        title: 'Coordinate Triangle Area & Collinearity',
        shortCue: 'Area = ½|det|; Collinear ⟺ det = 0',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\Delta = \\frac{1}{2}|\\det[x_i, y_i, 1]|'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Adjoint, Inverse Formula & Linear Systems',
    shortTitle: 'Adjoint, Inverse & AX = B',
    description: 'Adjoint matrix as transpose of cofactors adj(A) = Cᵀ, fundamental identity A adj(A) = det(A)I, inverse formula A⁻¹ = adj(A)/det(A), Cramer’s rule, and linear systems AX = B consistency.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 10,
    keyFormula: 'A \\operatorname{adj}(A) = |A|I, \\quad A^{-1} = \\frac{\\operatorname{adj}(A)}{|A|}, \\quad X = A^{-1} B',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'LinearSystemCramerVisualizer',
    corePrinciples: [
      'Adjoint adj(A) is the transpose of the cofactor matrix: [adj(A)]_ij = C_ji.',
      'det(adj(A)) = |A|ⁿ⁻¹ for an n×n matrix A.',
      'Linear system AX = B has unique solution X = A⁻¹B if |A| ≠ 0; if |A| = 0 and (adj A)B ≠ O, no solution (inconsistent).'
    ],
    pitfalls: [
      'Forgetting to transpose the cofactor matrix when constructing the adjoint: adj(A) = Cᵀ, NOT C.',
      'Using Cramer\'s rule when D = 0 without testing whether Dx, Dy are also zero.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Adjoint Matrix & Fundamental Identity',
        shortCue: 'A adj(A) = |A| I; det(adj A) = |A|ⁿ⁻¹',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'A \\operatorname{adj}(A) = |A|I'
      },
      {
        id: 'c6_2',
        title: 'Explicit Matrix Inverse Formula',
        shortCue: 'A⁻¹ = adj(A) / |A| when |A| ≠ 0',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'A^{-1} = \\frac{1}{|A|}\\operatorname{adj}(A)'
      },
      {
        id: 'c6_3',
        title: 'Consistency of Linear Systems AX = B',
        shortCue: '|A| ≠ 0 ⟹ Unique; |A| = 0 ⟹ Infinite or No Solution',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'X = A^{-1} B'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Row-by-Column Matrix Multiplication',
    category: 'Matrix Operations & Multiplications',
    latex: 'c_{ij} = [AB]_{ij} = \\sum_{k=1}^n a_{ik} b_{kj}',
    variables: 'A: m×n matrix, B: n×p matrix, C = AB: m×p matrix',
    conditions: 'Columns of A must equal rows of B',
    trap: 'Computing entry-wise products instead of row-by-column inner products.'
  },
  {
    id: 'f2',
    name: 'Transpose Reversal Law',
    category: 'Transpose & Symmetry',
    latex: '(AB)^T = B^T A^T, \\quad (ABC)^T = C^T B^T A^T',
    variables: 'A, B: compatible square or rectangular matrices',
    conditions: 'Matrix product AB must be defined',
    trap: 'Writing (AB)ᵀ = AᵀBᵀ; matrix product transpose reverses the sequence of factors.'
  },
  {
    id: 'f3',
    name: 'Symmetric & Skew-Symmetric Decomposition',
    category: 'Transpose & Symmetry',
    latex: 'A = \\frac{1}{2}(A + A^T) + \\frac{1}{2}(A - A^T)',
    variables: 'A: any real square matrix',
    conditions: 'A must be square (n×n)',
    trap: 'Assuming diagonal entries of skew-symmetric part can be non-zero; diagonal of (A - Aᵀ) is identically zero.'
  },
  {
    id: 'f4',
    name: 'Scalar Scaling of Determinant',
    category: 'Determinant Properties',
    latex: '\\det(kA) = k^n \\det(A)',
    variables: 'A: n×n square matrix, k: scalar real number, n: matrix order',
    conditions: 'Square matrix of dimension n×n',
    trap: 'Pulling k out without exponent n: det(2A) = 8 det(A) for 3×3 matrix, NOT 2 det(A).'
  },
  {
    id: 'f5',
    name: 'Determinant Product Law',
    category: 'Determinant Properties',
    latex: '\\det(AB) = \\det(A)\\det(B), \\quad \\det(A^{-1}) = \\frac{1}{\\det(A)}',
    variables: 'A, B: n×n square matrices',
    conditions: 'A and B must be square of equal order',
    trap: 'Assuming det(A + B) = det(A) + det(B); determinant does not distribute over addition.'
  },
  {
    id: 'f6',
    name: 'Cofactor Matrix & Expansion',
    category: 'Adjoint & Inverse Systems',
    latex: 'C_{ij} = (-1)^{i+j} M_{ij}, \\quad \\sum_{k=1}^n a_{ik} C_{jk} = \\begin{cases} \\det(A), & i = j \\\\ 0, & i \\ne j \\end{cases}',
    variables: 'M_ij: minor determinant omitting row i and col j, C_ij: cofactor',
    conditions: 'Valid for any row or column expansion of square matrix A',
    trap: 'Multiplying row i by cofactors of row j (i ≠ j) produces exactly zero, not det(A).'
  },
  {
    id: 'f7',
    name: 'Fundamental Adjoint Identity',
    category: 'Adjoint & Inverse Systems',
    latex: 'A \\operatorname{adj}(A) = \\operatorname{adj}(A) A = \\det(A) I_n',
    variables: 'A: n×n square matrix, adj(A) = Cᵀ: adjugate matrix',
    conditions: 'Valid for all square matrices (even singular ones)',
    trap: 'Forgetting to transpose cofactors to get adjoint: adj(A)_ij = C_ji.'
  },
  {
    id: 'f8',
    name: 'Adjoint Determinant & Power Law',
    category: 'Adjoint & Inverse Systems',
    latex: '\\det(\\operatorname{adj}(A)) = (\\det(A))^{n-1}, \\quad \\operatorname{adj}(\\operatorname{adj}(A)) = (\\det(A))^{n-2} A',
    variables: 'A: n×n square matrix, n: matrix dimension (typically n=3)',
    conditions: 'n ≥ 2',
    trap: 'Using power n instead of n-1: for a 3×3 matrix, |adj(A)| = |A|², NOT |A|³.'
  },
  {
    id: 'f9',
    name: 'Explicit Inverse Matrix Formula',
    category: 'Adjoint & Inverse Systems',
    latex: 'A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A) \\iff \\det(A) \\ne 0',
    variables: 'A: n×n matrix, A⁻¹: unique multiplicative inverse',
    conditions: 'det(A) ≠ 0 (non-singular matrix)',
    trap: 'Attempting to invert a singular matrix with det(A) = 0.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Matrix Operations & Products',
    targetChapter: 'Vectors & Coordinate Geometry',
    relationship: 'A 2×2 matrix represents a 2D linear geometric transformation (rotation, reflection, shear, scaling) acting on position vectors.',
    takeaway: 'Vector rotation by angle θ is matrix multiplication by R(θ) = [cos θ, -sin θ; sin θ, cos θ].'
  },
  {
    id: 'b2',
    sourceModule: 'Transpose & Symmetry',
    targetChapter: 'Conic Sections & Quadrics',
    relationship: 'General quadratic form ax² + 2hxy + by² is represented as matrix product XᵀAX where A is a symmetric matrix.',
    takeaway: 'Diagonalizing symmetric matrix A removes the xy cross-term and rotates ellipse/hyperbola principal axes.'
  },
  {
    id: 'b3',
    sourceModule: 'Determinant Properties',
    targetChapter: 'Vectors (Scalar Triple Product)',
    relationship: 'Scalar triple product [a⃗ b⃗ c⃗] is precisely the 3×3 determinant of vector coordinates.',
    takeaway: 'Coplanarity of three spatial vectors is identical to singularity det(M) = 0.'
  },
  {
    id: 'b4',
    sourceModule: 'Minors & Cofactors',
    targetChapter: 'Coordinate Geometry (Area of Triangle)',
    relationship: 'Area of triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) is evaluated by expanding a 3×3 coordinate determinant.',
    takeaway: 'Vanishing of coordinate determinant is the universal analytic test for 3-point collinearity.'
  },
  {
    id: 'b5',
    sourceModule: 'Linear Systems AX = B',
    targetChapter: 'Three-Dimensional Geometry',
    relationship: 'A system of 3 linear equations in x, y, z represents the intersection of three spatial planes.',
    takeaway: 'Unique solution corresponds to intersecting at a single point; inconsistent system corresponds to parallel or prism-shaped planes.'
  },
  {
    id: 'b6',
    sourceModule: 'Adjoint Matrix Properties',
    targetChapter: 'Complex Numbers',
    relationship: 'Complex numbers a + ib map isomorphically to 2×2 real matrices of form [a, -b; b, a].',
    takeaway: 'Modulus |z|² = a² + b² equals the determinant of the matrix representation.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'q1',
    question: 'If A is a 3×3 square matrix with |A| = 4, what is the value of |2A|?',
    options: ['8', '16', '32', '64'],
    correctIndex: 2,
    explanation: 'For an n×n matrix, |kA| = kⁿ|A|. Here n = 3, so |2A| = 2³|A| = 8 × 4 = 32.',
    topicTag: 'Determinant Scaling'
  },
  {
    id: 'q2',
    question: 'If A is a 3×3 matrix with |A| = 5, what is |adj(A)|?',
    options: ['5', '25', '125', '1/5'],
    correctIndex: 1,
    explanation: 'Using the identity |adj(A)| = |A|ⁿ⁻¹. For a 3×3 matrix (n = 3), |adj(A)| = |A|³⁻¹ = |A|² = 5² = 25.',
    topicTag: 'Adjoint Determinant'
  },
  {
    id: 'q3',
    question: 'For any square matrix A, what is the value of (A - Aᵀ)ᵀ?',
    options: ['A - Aᵀ', '-(A - Aᵀ)', 'A + Aᵀ', 'O'],
    correctIndex: 1,
    explanation: '(A - Aᵀ)ᵀ = Aᵀ - (Aᵀ)ᵀ = Aᵀ - A = -(A - Aᵀ). Thus, A - Aᵀ is always a skew-symmetric matrix.',
    topicTag: 'Transpose & Symmetry'
  },
  {
    id: 'q4',
    question: 'If A and B are invertible matrices of the same order, what is (AB)⁻¹?',
    options: ['A⁻¹B⁻¹', 'B⁻¹A⁻¹', 'AB', '-(AB)'],
    correctIndex: 1,
    explanation: 'By the reversal law of inverses: (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = A(I)A⁻¹ = AA⁻¹ = I. Hence, (AB)⁻¹ = B⁻¹A⁻¹.',
    topicTag: 'Matrix Inversion'
  },
  {
    id: 'q5',
    question: 'In a system of linear equations AX = B, if |A| = 0 and (adj A)B ≠ O, what can be concluded about the solutions?',
    options: ['Unique solution exists', 'Infinitely many solutions exist', 'No solution exists (inconsistent)', 'Trivial solution X = 0 exists'],
    correctIndex: 2,
    explanation: 'When |A| = 0 and (adj A)B ≠ O, the matrix equation has no solutions; the system is inconsistent (lines/planes are parallel and non-intersecting).',
    topicTag: 'Linear Systems Consistency'
  }
];
