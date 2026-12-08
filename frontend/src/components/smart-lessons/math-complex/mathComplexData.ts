export interface MathComplexModuleMeta {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Complex Foundations' | 'Complex Geometry' | 'Quadratic Theory' | 'Inequalities & Solutions';
  description: string;
  estimatedMinutes: number;
  sectionsCount: number;
}

export const MATH_COMPLEX_MODULES: MathComplexModuleMeta[] = [
  {
    id: 'module-01',
    slug: 'motivation-and-introduction',
    title: 'Motivation and Introduction to Complex Numbers',
    shortTitle: 'Introduction & i',
    category: 'Complex Foundations',
    description: 'Understand the evolutionary need for complex numbers, definition of imaginary unit i, standard form z = a + ib, powers of i, and square roots of negative numbers.',
    estimatedMinutes: 20,
    sectionsCount: 9
  },
  {
    id: 'module-02',
    slug: 'cartesian-representation-argand-plane',
    title: 'Cartesian Representation and the Argand Plane',
    shortTitle: 'Argand Plane',
    category: 'Complex Foundations',
    description: 'Bijective mapping of complex numbers to ordered pairs, real and imaginary axes, four quadrants, equality of complex numbers, and Euclidean distance on the Argand plane.',
    estimatedMinutes: 22,
    sectionsCount: 9
  },
  {
    id: 'module-03',
    slug: 'algebra-of-complex-numbers',
    title: 'Algebra of Complex Numbers',
    shortTitle: 'Complex Algebra',
    category: 'Complex Foundations',
    description: 'Addition, subtraction, multiplication expansion, and division using conjugate realization. Field properties, additive and multiplicative identities and inverses.',
    estimatedMinutes: 25,
    sectionsCount: 9
  },
  {
    id: 'module-04',
    slug: 'modulus-conjugate-properties',
    title: 'Modulus, Conjugate and Their Properties',
    shortTitle: 'Modulus & Conjugate',
    category: 'Complex Foundations',
    description: 'Geometrical magnitude |z|, complex conjugate reflection, identity z·z̄ = |z|², Triangle Inequality, Reverse Triangle Inequality, and reciprocal formulas.',
    estimatedMinutes: 24,
    sectionsCount: 9
  },
  {
    id: 'module-05',
    slug: 'polar-representation-and-argument',
    title: 'Polar Representation and Argument',
    shortTitle: 'Polar Form',
    category: 'Complex Geometry',
    description: 'Modulus-argument form z = r(cos θ + i sin θ), principal argument Arg(z) ∈ (-π, π], quadrant corrections, and polar multiplication/division theorems.',
    estimatedMinutes: 26,
    sectionsCount: 9
  },
  {
    id: 'module-06',
    slug: 'geometrical-interpretation',
    title: 'Geometrical Interpretation of Complex Numbers',
    shortTitle: 'Complex Geometry',
    category: 'Complex Geometry',
    description: 'Vector addition, displacement vectors, multiplication by i as 90° counterclockwise rotation, scaling, reflection, and locus equations of circles and perpendicular bisectors.',
    estimatedMinutes: 25,
    sectionsCount: 9
  },
  {
    id: 'module-07',
    slug: 'fundamental-theorem-of-algebra',
    title: 'Fundamental Theorem of Algebra',
    shortTitle: 'FTA & Polynomial Roots',
    category: 'Quadratic Theory',
    description: 'Statement of the Fundamental Theorem of Algebra, existence of n complex roots with multiplicity, factorization, and the Complex Conjugate Root Theorem for real polynomials.',
    estimatedMinutes: 22,
    sectionsCount: 9
  },
  {
    id: 'module-08',
    slug: 'quadratic-equations-and-solutions',
    title: 'Quadratic Equations and Methods of Solution',
    shortTitle: 'Quadratic Solutions',
    category: 'Quadratic Theory',
    description: 'Standard form ax² + bx + c = 0, factorization, completing the square, quadratic formula derivation, and solving over the complex domain when discriminant is negative.',
    estimatedMinutes: 25,
    sectionsCount: 9
  },
  {
    id: 'module-09',
    slug: 'discriminant-and-nature-of-roots',
    title: 'Discriminant and Nature of Roots',
    shortTitle: 'Discriminant & Graphs',
    category: 'Quadratic Theory',
    description: 'Discriminant D = b² - 4ac, real distinct, equal, or non-real complex conjugate roots, parabolic geometry, vertex coordinates, and parameter interval solving.',
    estimatedMinutes: 24,
    sectionsCount: 9
  },
  {
    id: 'module-10',
    slug: 'roots-and-coefficients-vieta',
    title: 'Relationship Between Roots and Coefficients',
    shortTitle: "Vieta's Relations",
    category: 'Quadratic Theory',
    description: "Vieta's formulas for sum and product of roots, constructing quadratics from roots, symmetric expressions of roots, and transformed equations.",
    estimatedMinutes: 26,
    sectionsCount: 9
  },
  {
    id: 'module-11',
    slug: 'linear-inequalities-algebraic-solutions',
    title: 'Linear Inequalities and Algebraic Solutions',
    shortTitle: 'Linear Inequalities',
    category: 'Inequalities & Solutions',
    description: 'Order axioms, sign reversal when multiplying/dividing by negative numbers, algebraic solving of one-variable inequalities, fractions, and compound conditions.',
    estimatedMinutes: 24,
    sectionsCount: 9
  },
  {
    id: 'module-12',
    slug: 'graphical-representation-of-inequalities',
    title: 'Graphical Representation of Linear Inequalities',
    shortTitle: 'Number-Line Solutions',
    category: 'Inequalities & Solutions',
    description: 'Number-line plotting with open and closed endpoints, interval notation, intersection (AND) and union (OR) of solution sets, and Grand Chapter Synthesis.',
    estimatedMinutes: 25,
    sectionsCount: 9
  }
];
