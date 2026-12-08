export interface MathLimitsModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
}

export const MATH_LIMITS_MODULES: MathLimitsModuleMeta[] = [
  {
    id: 'm1-limit-foundations',
    moduleNumber: 1,
    slug: 'limit-foundations',
    shortTitle: 'Limit Foundations',
    title: 'Foundations of Limits and Intuitive Understanding',
    subtitle: 'Approaching a point x → a, numerical tables, removable holes, and value vs. limit.',
    readTimeMinutes: 10,
  },
  {
    id: 'm2-one-sided',
    moduleNumber: 2,
    slug: 'one-sided-limits',
    shortTitle: 'One-Sided Limits',
    title: 'Left-Hand, Right-Hand and Two-Sided Limits',
    subtitle: 'Agreement of LHL and RHL, signum, floor steps, infinite behaviour, and domain endpoints.',
    readTimeMinutes: 11,
  },
  {
    id: 'm3-limit-laws',
    moduleNumber: 3,
    slug: 'limit-laws',
    shortTitle: 'Limit Laws',
    title: 'Algebraic Properties of Limits',
    subtitle: 'Operations on finite limits, quotient/composition validity conditions, Squeeze Theorem, and indeterminate forms.',
    readTimeMinutes: 11,
  },
  {
    id: 'm4-algebraic-limits',
    moduleNumber: 4,
    slug: 'algebraic-limits',
    shortTitle: 'Algebraic Limits',
    title: 'Limits of Polynomial and Rational Functions',
    subtitle: 'Direct substitution, factorization, difference-of-powers, rationalization, and limits at infinity.',
    readTimeMinutes: 12,
  },
  {
    id: 'm5-trig-limits',
    moduleNumber: 5,
    slug: 'trigonometric-limits',
    shortTitle: 'Trigonometric Limits',
    title: 'Standard Trigonometric Limits and Derivations',
    subtitle: 'Radian unit-circle proof of sin(x)/x → 1, tangent/cosine identities, and squeezed oscillations.',
    readTimeMinutes: 12,
  },
  {
    id: 'm6-exp-log-inverse',
    moduleNumber: 6,
    slug: 'exponential-inverse-limits',
    shortTitle: 'Exponential & Inverse',
    title: 'Exponential, Logarithmic and Inverse Function Limits',
    subtitle: 'Euler constant e, noncircular standard limits, reflection symmetry, and principal inverse trig bounds.',
    readTimeMinutes: 12,
  },
  {
    id: 'm7-continuity',
    moduleNumber: 7,
    slug: 'continuity-point-interval',
    shortTitle: 'Continuity',
    title: 'Continuity at a Point and Over an Interval',
    subtitle: 'The three continuity criteria, endpoint one-sided continuity, and sharp corners.',
    readTimeMinutes: 11,
  },
  {
    id: 'm8-continuity-laws',
    moduleNumber: 8,
    slug: 'continuity-laws',
    shortTitle: 'Continuity Laws',
    title: 'Algebraic Properties of Continuous Functions',
    subtitle: 'Sum, product, quotient, composition, monotonic inverses, and the Intermediate Value Theorem.',
    readTimeMinutes: 11,
  },
  {
    id: 'm9-function-families',
    moduleNumber: 9,
    slug: 'function-continuity-atlas',
    shortTitle: 'Function Families',
    title: 'Limits and Continuity of Different Functions',
    subtitle: 'Complete domain-aware continuity atlas for algebraic, trig, exp/log, inverse, and step families.',
    readTimeMinutes: 12,
  },
  {
    id: 'm10-discontinuities',
    moduleNumber: 10,
    slug: 'discontinuities-parameters',
    shortTitle: 'Discontinuities',
    title: 'Piecewise Functions, Discontinuities and Parameter-Based Continuity',
    subtitle: 'Removable vs. jump vs. infinite vs. oscillatory discontinuities and solving continuity parameters.',
    readTimeMinutes: 12,
  },
];

export const CONCEPTS = MATH_LIMITS_MODULES;
