export type StatsProbGroup = 'Part A · Statistics' | 'Part B · Probability';

export interface MathStatsProbModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  group: StatsProbGroup;
  readTimeMinutes: number;
}

export const MATH_STATS_PROB_MODULES: MathStatsProbModuleMeta[] = [
  {
    id: 'm01-dispersion',
    moduleNumber: 1,
    slug: 'dispersion',
    shortTitle: 'Dispersion',
    title: 'Introduction to Measures of Dispersion',
    subtitle: 'Why averages hide spread, arithmetic mean & median, range, and signed deviations summing to zero.',
    group: 'Part A · Statistics',
    readTimeMinutes: 11,
  },
  {
    id: 'm02-mean-deviation',
    moduleNumber: 2,
    slug: 'mean-deviation',
    shortTitle: 'Mean Deviation',
    title: 'Mean Deviation of Grouped and Ungrouped Data',
    subtitle: 'Absolute deviations |xᵢ − a|, MD about mean vs. median, frequency weighting, and median-minimization property.',
    group: 'Part A · Statistics',
    readTimeMinutes: 12,
  },
  {
    id: 'm03-variance-sd',
    moduleNumber: 3,
    slug: 'variance-and-sd',
    shortTitle: 'Variance & SD',
    title: 'Variance and Standard Deviation of Ungrouped Data',
    subtitle: 'Squared deviations, σ² and σ, units, shortcut formula derivation, translation invariance, and scaling by |a|.',
    group: 'Part A · Statistics',
    readTimeMinutes: 13,
  },
  {
    id: 'm04-grouped-data',
    moduleNumber: 4,
    slug: 'grouped-data',
    shortTitle: 'Grouped Data',
    title: 'Variance and Standard Deviation of Grouped Data',
    subtitle: 'Class marks, frequency density histograms, direct, assumed-mean, step-deviation methods, and coefficient of variation.',
    group: 'Part A · Statistics',
    readTimeMinutes: 14,
  },
  {
    id: 'm05-sample-spaces',
    moduleNumber: 5,
    slug: 'sample-spaces',
    shortTitle: 'Sample Spaces',
    title: 'Random Experiments, Outcomes and Sample Spaces',
    subtitle: 'Random trials, ordered outcome sets, two-dice grids, 2ⁿ & 6ⁿ counting, and equally likely vs. general models.',
    group: 'Part B · Probability',
    readTimeMinutes: 11,
  },
  {
    id: 'm06-events',
    moduleNumber: 6,
    slug: 'events',
    shortTitle: 'Events',
    title: 'Events and Set-Theoretic Event Operations',
    subtitle: 'Events as subsets A ⊆ S, complement, union, intersection, difference, De Morgan laws, mutually exclusive & exhaustive events.',
    group: 'Part B · Probability',
    readTimeMinutes: 12,
  },
  {
    id: 'm07-axiomatic-probability',
    moduleNumber: 7,
    slug: 'probability-axioms',
    shortTitle: 'Probability Axioms',
    title: 'Axiomatic and Classical Probability',
    subtitle: 'Three Kolmogorov axioms, proofs of P(∅)=0, P(Aᶜ)=1−P(A), monotonicity, classical n(A)/n(S), and weighted spaces.',
    group: 'Part B · Probability',
    readTimeMinutes: 12,
  },
  {
    id: 'm08-combined-events',
    moduleNumber: 8,
    slug: 'event-probability',
    shortTitle: 'Event Probability',
    title: 'Complement, Union and Intersection Probabilities',
    subtitle: 'Addition theorem P(A∪B), exactly one, neither event, 3-set inclusion-exclusion, and Fréchet probability bounds.',
    group: 'Part B · Probability',
    readTimeMinutes: 13,
  },
  {
    id: 'm09-conditional-probability',
    moduleNumber: 9,
    slug: 'conditional-probability',
    shortTitle: 'Conditional',
    title: 'Conditional Probability',
    subtitle: 'Restricted sample spaces, P(A|B) = P(A∩B)/P(B), reversing P(A|B) vs. P(B|A), and conditional axioms.',
    group: 'Part B · Probability',
    readTimeMinutes: 13,
  },
  {
    id: 'm10-multiplication-theorem',
    moduleNumber: 10,
    slug: 'multiplication-theorem',
    shortTitle: 'Multiplication',
    title: 'Multiplication Theorem of Probability',
    subtitle: 'Joint probability chains P(A∩B) = P(A)P(B|A), probability trees, with/without replacement, and combinations link.',
    group: 'Part B · Probability',
    readTimeMinutes: 13,
  },
  {
    id: 'm11-independent-events',
    moduleNumber: 11,
    slug: 'independence',
    shortTitle: 'Independence',
    title: 'Independent and Dependent Events',
    subtitle: 'P(A∩B) = P(A)P(B), mutually exclusive vs. independent trap, complements, pairwise vs. mutual independence, and at-least-one.',
    group: 'Part B · Probability',
    readTimeMinutes: 13,
  },
  {
    id: 'm12-total-probability',
    moduleNumber: 12,
    slug: 'total-probability',
    shortTitle: 'Total Probability',
    title: 'Partitions and Total Probability Theorem',
    subtitle: 'Mutually exclusive exhaustive partitions B₁…Bₙ, full derivation P(A) = Σ P(Bᵢ)P(A|Bᵢ), and probability-tree weights.',
    group: 'Part B · Probability',
    readTimeMinutes: 12,
  },
  {
    id: 'm13-bayes-theorem',
    moduleNumber: 13,
    slug: 'bayes-theorem',
    shortTitle: "Bayes' Theorem",
    title: "Bayes' Theorem and Reverse Conditional Probability",
    subtitle: 'Deriving posterior probability from priors and likelihoods, natural frequency grids, base-rate updating, and normalization.',
    group: 'Part B · Probability',
    readTimeMinutes: 14,
  },
];

export const CONCEPTS = MATH_STATS_PROB_MODULES;
