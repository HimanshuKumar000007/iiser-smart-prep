export interface MathDiffEqModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
}

export const MATH_DIFF_EQ_MODULES: MathDiffEqModuleMeta[] = [
  {
    id: 'm01-fundamentals',
    moduleNumber: 1,
    slug: 'fundamentals',
    shortTitle: 'Fundamentals',
    title: 'Definition, Order and Degree of Differential Equations',
    subtitle: 'Independent vs. dependent variables, highest-order derivatives, polynomial degree conditions, undefined degrees, and linearity.',
    readTimeMinutes: 12,
  },
  {
    id: 'm02-solution-families',
    moduleNumber: 2,
    slug: 'solution-families',
    shortTitle: 'Solution Families',
    title: 'General and Particular Solutions',
    subtitle: 'Solution curves, initial conditions, explicit vs. implicit forms, constant solutions, connected domains, and slope fields.',
    readTimeMinutes: 11,
  },
  {
    id: 'm03-formation',
    moduleNumber: 3,
    slug: 'formation',
    shortTitle: 'Formation',
    title: 'Formation of Differential Equations',
    subtitle: 'Eliminating essential arbitrary constants from algebraic, exponential, trigonometric, and geometrical curve families.',
    readTimeMinutes: 12,
  },
  {
    id: 'm04-separation',
    moduleNumber: 4,
    slug: 'separation',
    shortTitle: 'Separation',
    title: 'Solution by Separation of Variables',
    subtitle: 'Factoring dy/dx = f(x)g(y), chain-rule justification, combining constants, and recovering lost zero-factor equilibrium solutions.',
    readTimeMinutes: 13,
  },
  {
    id: 'm05-homogeneous',
    moduleNumber: 5,
    slug: 'homogeneous',
    shortTitle: 'Homogeneous',
    title: 'First-Order Homogeneous Differential Equations',
    subtitle: 'Scaling-invariant slopes F(y/x), substitution y = vx, product-rule expansion, x = vy alternative, and straight-line y = kx checks.',
    readTimeMinutes: 14,
  },
  {
    id: 'm06-linear-y',
    moduleNumber: 6,
    slug: 'linear-in-y',
    shortTitle: 'Linear in y',
    title: 'Linear Differential Equations with y as the Dependent Variable',
    subtitle: 'Normalizing dy/dx + P(x)y = Q(x), deriving integrating factor μ = e^(∫P dx), product-derivative collapse, and IVPs.',
    readTimeMinutes: 14,
  },
  {
    id: 'm07-linear-x',
    moduleNumber: 7,
    slug: 'linear-in-x',
    shortTitle: 'Linear in x',
    title: 'Linear Differential Equations with x as the Dependent Variable',
    subtitle: 'Reversing variable roles to dx/dy + P(y)x = Q(y), integrating factor in y, derivative-reversal conditions, and (g(y), y) curves.',
    readTimeMinutes: 13,
  },
  {
    id: 'm08-method-selection',
    moduleNumber: 8,
    slug: 'method-selection',
    shortTitle: 'Method Selection',
    title: 'Method Recognition, Special Cases and Applications',
    subtitle: 'Diagnostic decision tree, overlapping methods, exponential growth/decay, half-life, Newton cooling, and residual verification.',
    readTimeMinutes: 13,
  },
];

export const CONCEPTS = MATH_DIFF_EQ_MODULES;
