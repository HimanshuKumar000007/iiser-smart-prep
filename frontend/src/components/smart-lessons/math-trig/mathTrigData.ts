export interface ConceptData {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  estimatedMinutes: number;
  sectionsCount: number;
}

export type MathTrigModuleMeta = ConceptData;

export const CONCEPTS: ConceptData[] = [
  {
    id: 1,
    slug: 'angle-measurement',
    title: 'Measurement of Angles and Unit Conversions',
    shortTitle: 'Angle Measurement',
    category: 'Foundations',
    description: 'Rotational definition of angles, degrees, minutes, seconds, geometric radian definition, arc length s = rθ, and sector area.',
    estimatedMinutes: 22,
    sectionsCount: 9,
  },
  {
    id: 2,
    slug: 'unit-circle',
    title: 'Trigonometric Functions and the Unit Circle',
    shortTitle: 'Unit Circle',
    category: 'Coordinate Geometry',
    description: 'General angle coordinate definition, unit circle coordinates P(cosθ, sinθ), tangent construction, reciprocal functions, and periodic rotation.',
    estimatedMinutes: 25,
    sectionsCount: 9,
  },
  {
    id: 3,
    slug: 'signs-values',
    title: 'Signs, Standard Values, Domain and Range',
    shortTitle: 'Signs & Values',
    category: 'Function Analysis',
    description: 'ASTC quadrant signs, exact standard values from 30-60-90 & 45-45-90 triangles, reference angles, allied angle reduction formulas, and domain/range.',
    estimatedMinutes: 24,
    sectionsCount: 9,
  },
  {
    id: 4,
    slug: 'basic-identities',
    title: 'Fundamental Trigonometric Identities',
    shortTitle: 'Basic Identities',
    category: 'Identities',
    description: 'Pythagorean identities sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = csc²θ, quotient identities, reciprocal cancellations, and proof strategies.',
    estimatedMinutes: 26,
    sectionsCount: 9,
  },
  {
    id: 5,
    slug: 'compound-angles',
    title: 'Compound Angle Identities',
    shortTitle: 'Compound Angles',
    category: 'Identities',
    description: 'Geometric derivation of cos(A - B), cos(A + B), sin(A ± B), tan(A ± B), non-distributivity sin(A+B) ≠ sin A + sin B, and exact surds for 15° and 75°.',
    estimatedMinutes: 28,
    sectionsCount: 9,
  },
  {
    id: 6,
    slug: 'multiple-angles',
    title: 'Multiple and Submultiple Angle Identities',
    shortTitle: 'Multiple Angles',
    category: 'Identities',
    description: 'Double angle sin 2θ, cos 2θ (3 forms), tan 2θ, triple angle sin 3θ, cos 3θ, tan 3θ, half-angle formulas with quadrant sign selection, and power reduction.',
    estimatedMinutes: 28,
    sectionsCount: 9,
  },
  {
    id: 7,
    slug: 'transformations',
    title: 'Transformation of Trigonometric Expressions',
    shortTitle: 'Transformations',
    category: 'Algebraic Methods',
    description: 'Sum-to-product and product-to-sum formulas, linear combination transformation a sin x + b cos x = R sin(x + φ), amplitude R = √(a²+b²), and extrema.',
    estimatedMinutes: 26,
    sectionsCount: 9,
  },
  {
    id: 8,
    slug: 'trig-equations',
    title: 'Trigonometric Equations and General Solutions',
    shortTitle: 'Trig Equations',
    category: 'Equations',
    description: 'Zero equations, general solutions sin x = sin α (nπ + (-1)ⁿα), cos x = cos α (2nπ ± α), tan x = tan α (nπ + α), and avoiding lost or extraneous roots.',
    estimatedMinutes: 30,
    sectionsCount: 9,
  },
  {
    id: 9,
    slug: 'applications',
    title: 'Applications of Trigonometric Equations',
    shortTitle: 'Applications',
    category: 'Applied Math',
    description: 'Multiple-angle equations, factored forms, mixed equations a sin x + b cos x = c, heights and distances (elevation/depression), and periodic physical models.',
    estimatedMinutes: 26,
    sectionsCount: 9,
  },
  {
    id: 10,
    slug: 'inverse-trig',
    title: 'Inverse Trigonometric Functions',
    shortTitle: 'Inverse Trig',
    category: 'Inverse Functions',
    description: 'Domain restrictions for invertibility, arcsin, arccos, arctan, arccot, arcsec, arccsc, principal value branches, and inverse vs reciprocal distinction.',
    estimatedMinutes: 28,
    sectionsCount: 9,
  },
  {
    id: 11,
    slug: 'inverse-properties',
    title: 'Properties of Inverse Trigonometric Functions',
    shortTitle: 'Inverse Properties',
    category: 'Inverse Functions',
    description: 'Complementary identities arcsin x + arccos x = π/2, negative argument properties, arctan x + arctan y with branch corrections (xy > 1), and composition f⁻¹(f(x)).',
    estimatedMinutes: 30,
    sectionsCount: 9,
  },
  {
    id: 12,
    slug: 'graphing-studio',
    title: 'Graphs of Trigonometric and Inverse Trigonometric Functions',
    shortTitle: 'Graphing Studio',
    category: 'Visual & Graphing',
    description: 'Complete graphing analysis of sin, cos, tan, cot, sec, csc and their inverses, sinusoidal transformations y = A sin(Bx + C) + D, asymptotes, and symmetries.',
    estimatedMinutes: 32,
    sectionsCount: 10,
  },
];

export const MATH_TRIG_MODULES = CONCEPTS;
