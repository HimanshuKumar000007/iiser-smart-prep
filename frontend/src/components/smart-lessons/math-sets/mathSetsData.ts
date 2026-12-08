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

export type MathSetsModuleMeta = ConceptData;

export const CONCEPTS: ConceptData[] = [
  {
    id: 1,
    slug: 'representations',
    title: 'Sets and Their Representations',
    shortTitle: 'Representations',
    category: 'Foundations',
    description: 'Well-defined collections, distinctness, roster form, set-builder notation, descriptive forms, and cardinality.',
    estimatedMinutes: 20,
    sectionsCount: 9,
  },
  {
    id: 2,
    slug: 'subsets-intervals',
    title: 'Subsets, Types of Sets and Intervals',
    shortTitle: 'Subsets & Intervals',
    category: 'Set Hierarchy',
    description: 'Subset relations, empty set, universal set, finite/infinite, power set with 2^n cardinality, and real-line intervals.',
    estimatedMinutes: 22,
    sectionsCount: 9,
  },
  {
    id: 3,
    slug: 'operations',
    title: 'Operations on Sets',
    shortTitle: 'Operations',
    category: 'Set Algebra',
    description: 'Union, intersection, set differences, complements, symmetric difference, and the two-set inclusion-exclusion formula.',
    estimatedMinutes: 22,
    sectionsCount: 9,
  },
  {
    id: 4,
    slug: 'laws-venn',
    title: 'Properties of Set Operations and Venn Diagrams',
    shortTitle: 'Laws & Venn',
    category: 'Venn & Logic',
    description: 'Commutative, associative, distributive, De Morgan laws, 3-set Venn diagrams, and 7-region inclusion-exclusion.',
    estimatedMinutes: 25,
    sectionsCount: 9,
  },
  {
    id: 5,
    slug: 'cartesian-products',
    title: 'Ordered Pairs and Cartesian Products',
    shortTitle: 'Cartesian Product',
    category: 'Products',
    description: 'Ordered pairs, pair equality, Cartesian product A × B, non-commutativity, cardinality |A × B|, and the Cartesian plane R².',
    estimatedMinutes: 18,
    sectionsCount: 9,
  },
  {
    id: 6,
    slug: 'relations',
    title: 'Relations and Their Types',
    shortTitle: 'Relations',
    category: 'Relations',
    description: 'Relations as subsets of A × B, domain, codomain, range, total relations 2^(mn), reflexive, symmetric, transitive, and antisymmetric properties.',
    estimatedMinutes: 25,
    sectionsCount: 9,
  },
  {
    id: 7,
    slug: 'equivalence',
    title: 'Equivalence Relations and Classes',
    shortTitle: 'Equivalence',
    category: 'Equivalence',
    description: 'Reflexive + symmetric + transitive relations, congruence modulo n, equivalence classes [a], and partition of sets.',
    estimatedMinutes: 24,
    sectionsCount: 9,
  },
  {
    id: 8,
    slug: 'functions',
    title: 'Functions and Their Types',
    shortTitle: 'Functions',
    category: 'Mappings',
    description: 'Functions as special relations, domain, codomain, range, injective (one-one), surjective (onto), and bijective mappings.',
    estimatedMinutes: 26,
    sectionsCount: 9,
  },
  {
    id: 9,
    slug: 'composition-inverse',
    title: 'Composition and Inverse of Functions',
    shortTitle: 'Comp. & Inverse',
    category: 'Transformations',
    description: 'Function composition (f ∘ g)(x), domain conditions, non-commutativity, inverse f⁻¹(x), bijection requirement, and reflection across y = x.',
    estimatedMinutes: 25,
    sectionsCount: 9,
  },
  {
    id: 10,
    slug: 'algebraic-operations',
    title: 'Algebraic Operations on Real-Valued Functions',
    shortTitle: 'Function Algebra',
    category: 'Real Functions',
    description: 'Addition, subtraction, multiplication, and quotient of real functions, common domain intersections, and zero-exclusion rules.',
    estimatedMinutes: 22,
    sectionsCount: 9,
  },
  {
    id: 11,
    slug: 'special-functions',
    title: 'Important Types of Real-Valued Functions',
    shortTitle: 'Special Functions',
    category: 'Real Functions',
    description: 'Polynomial, rational, modulus |x|, signum sgn(x), greatest integer [x], and fractional part {x} functions with domains and ranges.',
    estimatedMinutes: 28,
    sectionsCount: 9,
  },
  {
    id: 12,
    slug: 'graphical-representation',
    title: 'Graphical Representation of Functions',
    shortTitle: 'Graph Studio',
    category: 'Graphs & Visuals',
    description: 'Domain and range from graphs, intercepts, even/odd symmetries, vertical and horizontal translations, modulus graphs, and line tests.',
    estimatedMinutes: 30,
    sectionsCount: 10,
  },
];

export const MATH_SETS_MODULES = CONCEPTS;

