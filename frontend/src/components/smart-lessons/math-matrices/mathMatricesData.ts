export interface MathMatricesModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
}

export const MATH_MATRICES_MODULES: MathMatricesModuleMeta[] = [
  {
    id: 'module-01-basics',
    moduleNumber: 1,
    slug: 'matrix-basics',
    shortTitle: 'Matrix Basics',
    title: 'Matrix Foundations — Understanding Mathematical Arrays',
    subtitle: 'Concept of matrices, entry notation a_ij, matrix order m x n, total entry count, and equality of matrices.',
    readTimeMinutes: 16,
  },
  {
    id: 'module-02-types',
    moduleNumber: 2,
    slug: 'matrix-types',
    shortTitle: 'Matrix Types',
    title: 'Matrix Classification — Structures and Special Properties',
    subtitle: 'Row, column, rectangular, square, zero, diagonal, scalar, identity, triangular, symmetric, and skew-symmetric matrices.',
    readTimeMinutes: 20,
  },
  {
    id: 'module-03-operations',
    moduleNumber: 3,
    slug: 'basic-operations',
    shortTitle: 'Basic Operations',
    title: 'Basic Matrix Algebra — Combining and Scaling Matrices',
    subtitle: 'Matrix addition, subtraction, negative matrices, scalar multiplication, and entry-wise algebraic proofs.',
    readTimeMinutes: 18,
  },
  {
    id: 'module-04-multiplication',
    moduleNumber: 4,
    slug: 'matrix-multiplication',
    shortTitle: 'Multiplication',
    title: 'Matrix Multiplication — Row-by-Column Products and Noncommutative Algebra',
    subtitle: 'Order compatibility, summation formula, noncommutativity, associativity, zero divisors, powers, and 2D transformations.',
    readTimeMinutes: 28,
  },
  {
    id: 'module-05-transpose',
    moduleNumber: 5,
    slug: 'transpose-symmetry',
    shortTitle: 'Transpose',
    title: 'Transpose — Interchanging Rows and Columns',
    subtitle: 'Transpose order reversal, (AB)^T = B^T A^T derivation, symmetric & skew-symmetric matrices, and unique S + K decomposition.',
    readTimeMinutes: 22,
  },
  {
    id: 'module-06-elementary',
    moduleNumber: 6,
    slug: 'elementary-operations',
    shortTitle: 'Elementary Operations',
    title: 'Elementary Transformations — Matrix Simplification and Reversible Operations',
    subtitle: 'Row & column interchange, nonzero scaling, replacement operations, reversibility proofs, and row-echelon reduction.',
    readTimeMinutes: 22,
  },
  {
    id: 'module-07-invertibility',
    moduleNumber: 7,
    slug: 'invertibility',
    shortTitle: 'Invertibility',
    title: 'Invertible Matrices — Definition, Mathematical Properties and Uniqueness',
    subtitle: 'Invertibility definition, proof of uniqueness of inverse, (AB)^(-1) = B^(-1) A^(-1), and [A | I] elementary row reduction.',
    readTimeMinutes: 24,
  },
  {
    id: 'module-08-determinants',
    moduleNumber: 8,
    slug: 'determinants',
    shortTitle: 'Determinants',
    title: 'Determinants — Definition, Evaluation and Geometrical Meaning',
    subtitle: 'Scalar determinant functions of orders 1, 2, and 3, Sarrus rule, orientation, and signed area/volume scale factors.',
    readTimeMinutes: 22,
  },
  {
    id: 'module-09-properties',
    moduleNumber: 9,
    slug: 'determinant-laws',
    shortTitle: 'Determinant Laws',
    title: 'Determinant Laws — Mathematical Properties and Efficient Evaluation',
    subtitle: 'Transpose invariance, interchange sign flip, det(kA) = k^n det(A), replacement invariance, and product/inverse laws.',
    readTimeMinutes: 26,
  },
  {
    id: 'module-10-minors-cofactors',
    moduleNumber: 10,
    slug: 'minors-cofactors',
    shortTitle: 'Minors & Cofactors',
    title: 'Minors and Cofactors — Determinant Expansion and Coordinate Geometry',
    subtitle: 'Minor subdeterminants, alternating cofactor signs, false-row zero identity, triangle area, and 3-point collinearity.',
    readTimeMinutes: 24,
  },
  {
    id: 'module-11-adjoint-inverse',
    moduleNumber: 11,
    slug: 'adjoint-inverse',
    shortTitle: 'Adjoint & Inverse',
    title: 'Adjoint and Inverse — Cofactor Construction and Fundamental Matrix Identities',
    subtitle: 'Adjugate C^T, proof of A adj(A) = det(A) I, derivation of A^(-1) = adj(A)/det(A), and necessary/sufficient invertibility condition.',
    readTimeMinutes: 26,
  },
  {
    id: 'module-12-applications',
    moduleNumber: 12,
    slug: 'applications',
    shortTitle: 'Applications',
    title: 'Applied Matrix Algebra — Linear Systems and Mathematical Applications',
    subtitle: 'AX = B formulation, matrix inverse method, consistency classification, Cramer’s rule, and matrix equations.',
    readTimeMinutes: 24,
  },
];

export const CONCEPTS = MATH_MATRICES_MODULES;
