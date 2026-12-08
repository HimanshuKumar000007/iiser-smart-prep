export interface MathVectorsModuleMeta {
  id: string;
  moduleNumber: number;
  shortTitle: string;
  title: string;
  description: string;
  readTimeMinutes: number;
  coreFormulasCount: number;
  solvedExamplesCount: number;
}

export const CONCEPTS: MathVectorsModuleMeta[] = [
  {
    id: 'module-01-scalars-vectors',
    moduleNumber: 1,
    shortTitle: 'Vectors & Scalars',
    title: 'Introduction to Vectors and Scalars',
    description: 'Understand the mathematical distinction between scalar and vector quantities, directed line segments, initial and terminal points, and free vector invariance under translation.',
    readTimeMinutes: 20,
    coreFormulasCount: 4,
    solvedExamplesCount: 4,
  },
  {
    id: 'module-02-magnitude-direction',
    moduleNumber: 2,
    shortTitle: 'Magnitude & Direction',
    title: 'Magnitude and Direction of a Vector',
    description: 'Pythagorean derivations of 2D and 3D vector magnitudes, spatial space diagonals, orientation angles, and normalization into unit vectors.',
    readTimeMinutes: 24,
    coreFormulasCount: 6,
    solvedExamplesCount: 4,
  },
  {
    id: 'module-03-direction-cosines',
    moduleNumber: 3,
    shortTitle: 'Direction Cosines',
    title: 'Direction Cosines and Direction Ratios',
    description: 'Direction angles with coordinate axes, direction cosines l, m, n, the fundamental sum-of-squares identity l² + m² + n² = 1, and proportional direction ratios.',
    readTimeMinutes: 26,
    coreFormulasCount: 6,
    solvedExamplesCount: 5,
  },
  {
    id: 'module-04-types-position',
    moduleNumber: 4,
    shortTitle: 'Vector Types',
    title: 'Types of Vectors and Position Vectors',
    description: 'Zero vectors, unit vectors, equal vectors, collinear and parallel vectors, coinitial vectors, coplanar systems, position vectors relative to an origin, and displacement vectors.',
    readTimeMinutes: 25,
    coreFormulasCount: 5,
    solvedExamplesCount: 5,
  },
  {
    id: 'module-05-negative-components',
    moduleNumber: 5,
    shortTitle: 'Components',
    title: 'Negative Vectors and Vector Components',
    description: 'Additive inverse negative vectors, orthogonal decomposition along Cartesian basis directions i, j, k, signed scalar components vs vector components, and vector reconstruction.',
    readTimeMinutes: 22,
    coreFormulasCount: 5,
    solvedExamplesCount: 4,
  },
  {
    id: 'module-06-vector-addition',
    moduleNumber: 6,
    shortTitle: 'Vector Addition',
    title: 'Addition and Subtraction of Vectors',
    description: 'Triangle law, parallelogram law, polygon law, cosine-law resultant magnitude derivation, resultant orientation formula, and vector difference geometry.',
    readTimeMinutes: 30,
    coreFormulasCount: 6,
    solvedExamplesCount: 5,
  },
  {
    id: 'module-07-scalar-multiplication',
    moduleNumber: 7,
    shortTitle: 'Scalar Multiplication',
    title: 'Multiplication of a Vector by a Scalar',
    description: 'Scaling vectors, magnitude stretching and shrinkage, direction reversal via negative scalars, algebraic distributivity, linear combinations, and collinearity testing.',
    readTimeMinutes: 20,
    coreFormulasCount: 5,
    solvedExamplesCount: 4,
  },
  {
    id: 'module-08-section-formula',
    moduleNumber: 8,
    shortTitle: 'Section Formula',
    title: 'Position Vector and Division of Line Segments',
    description: 'Internal division derivation, external division derivation, Cartesian midpoint coordinates, harmonic conjugates, parametric segments, and triangle centroid formula.',
    readTimeMinutes: 25,
    coreFormulasCount: 6,
    solvedExamplesCount: 5,
  },
  {
    id: 'module-09-dot-product',
    moduleNumber: 9,
    shortTitle: 'Dot Product',
    title: 'Scalar Product of Two Vectors',
    description: 'Algebraic and geometric scalar product definitions, Cartesian component expansions, orthogonality criterion, angles between vectors, self-product, and Cauchy-Schwarz inequality.',
    readTimeMinutes: 28,
    coreFormulasCount: 7,
    solvedExamplesCount: 5,
  },
  {
    id: 'module-10-cross-product',
    moduleNumber: 10,
    shortTitle: 'Cross Product',
    title: 'Vector Product of Two Vectors',
    description: 'Right-hand rule normal vectors, determinant mnemonic expansion, anticommutativity, parallelism condition, unit normal vectors, parallelogram areas, and triangle areas.',
    readTimeMinutes: 32,
    coreFormulasCount: 8,
    solvedExamplesCount: 6,
  },
  {
    id: 'module-11-projections',
    moduleNumber: 11,
    shortTitle: 'Projections',
    title: 'Projection of a Vector on Another Vector or Line',
    description: 'Signed scalar projections, geometric shadow lengths, vector projection along lines, and orthogonal decomposition into parallel and perpendicular vector components.',
    readTimeMinutes: 24,
    coreFormulasCount: 5,
    solvedExamplesCount: 6,
  },
  {
    id: 'module-12-applications',
    moduleNumber: 12,
    shortTitle: 'Applications',
    title: 'Geometrical Applications of Vector Algebra',
    description: 'Master decision framework for vector operations, spatial distances, angles between line directions, 3-point collinearity, triangle classification, and vector identity proofs.',
    readTimeMinutes: 30,
    coreFormulasCount: 6,
    solvedExamplesCount: 6,
  },
];

export const MATH_VECTORS_MODULES = CONCEPTS;
