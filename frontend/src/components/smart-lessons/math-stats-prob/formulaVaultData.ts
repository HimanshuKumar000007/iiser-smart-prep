// =======================================================================
// IISER SmartPrep — Statistics & Probability Vault
// Premium Formula Vault Data Repository
// Mathematics • IISER IAT 2026 Core Syllabus
// =======================================================================

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  chapterId: number;
  moduleId: number;
  category: string;
  title: string;
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity?: string[];
  examApplication: string;
  iiserTips?: string;
  commonTrap?: string;
  crossRefs: string[];
  isHighYield: boolean;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  cardCount: number;
  icon: string;
  accent: string;
}

export interface ExamInsight {
  id: string;
  category: string;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  wrongAssumption: string;
  correctRule: string;
  trapScenario: string;
}

export interface VerifiedTestCase {
  id: string;
  title: string;
  module: string;
  given: string;
  formula: string;
  calculation: string;
  result: string;
  unit: string;
  keyTakeaway: string;
}

export interface MasterReferenceTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  keyTakeaway: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    "id": "m01",
    "number": 1,
    "title": "Measures of Dispersion & Mean Deviation",
    "shortTitle": "Dispersion & MD",
    "cardCount": 3,
    "icon": "Activity",
    "accent": "cyan"
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Variance, Standard Deviation & Scaling",
    "shortTitle": "Variance & SD",
    "cardCount": 4,
    "icon": "Sigma",
    "accent": "amber"
  },
  {
    "id": "m03",
    "number": 3,
    "title": "Combined Variance & Coefficient of Variation",
    "shortTitle": "Combined Variance & CV",
    "cardCount": 3,
    "icon": "Sliders",
    "accent": "purple"
  },
  {
    "id": "m04",
    "number": 4,
    "title": "Sample Spaces & Axiomatic Probability",
    "shortTitle": "Axiomatic Probability",
    "cardCount": 3,
    "icon": "Layers",
    "accent": "emerald"
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Addition Theorem & Mutually Exclusive Events",
    "shortTitle": "Addition Theorem",
    "cardCount": 3,
    "icon": "Split",
    "accent": "rose"
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Conditional Probability & Multiplication Rule",
    "shortTitle": "Conditional Probability",
    "cardCount": 4,
    "icon": "Zap",
    "accent": "cyan"
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Independent Events vs Pairwise Independence",
    "shortTitle": "Independent Events",
    "cardCount": 3,
    "icon": "Sparkles",
    "accent": "amber"
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Law of Total Probability & Bayes' Theorem",
    "shortTitle": "Bayes' Theorem",
    "cardCount": 4,
    "icon": "Target",
    "accent": "emerald"
  },
  {
    "id": "m09",
    "number": 9,
    "title": "Random Variables & Binomial Distribution",
    "shortTitle": "Binomial Distribution",
    "cardCount": 4,
    "icon": "Scale",
    "accent": "purple"
  }
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  {
    "id": "f-01",
    "chapterId": 100,
    "moduleId": 1,
    "category": "Measures of Dispersion & Mean Deviation",
    "title": "Mean Deviation About Mean and Median",
    "latex": "\\text{MD}(\\bar{x}) = \\frac{1}{n} \\sum_{i=1}^n |x_i - \\bar{x}|, \\quad \\text{MD}(M) = \\frac{1}{n} \\sum_{i=1}^n |x_i - M|",
    "description": "Measures the average absolute distance of observations from the arithmetic mean or the median.",
    "variables": [
      {
        "symbol": "\\bar{x}",
        "meaning": "Arithmetic mean of the data set",
        "unit": "Same as data"
      },
      {
        "symbol": "M",
        "meaning": "Median of the data set",
        "unit": "Same as data"
      },
      {
        "symbol": "n",
        "meaning": "Total number of observations",
        "unit": "Count"
      }
    ],
    "validity": [
      "Absolute values ensure positive deviations. Mean deviation about the MEDIAN is strictly MINIMAL."
    ],
    "examApplication": "Tested in conceptual comparisons: \"Sum of absolute deviations is least when taken about the: MEDIAN.\"",
    "iiserTips": "\\sum |x_i - A| is minimized when A = Median. \\sum (x_i - A)^2 is minimized when A = Mean.",
    "commonTrap": "Dropping the absolute value sign: \\sum (x_i - \\bar{x}) without absolute values ALWAYS equals exactly 0!",
    "crossRefs": [
      "Module 1",
      "Formula 2"
    ],
    "isHighYield": true
  },
  {
    "id": "f-02",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Variance, Standard Deviation & Scaling",
    "title": "Variance & Standard Deviation of Data",
    "latex": "\\sigma^2 = \\frac{1}{n} \\sum_{i=1}^n (x_i - \\bar{x})^2 = \\frac{1}{n} \\sum_{i=1}^n x_i^2 - (\\bar{x})^2, \\quad \\sigma = +\\sqrt{\\sigma^2}",
    "description": "Mean of the squared deviations from the arithmetic mean, and standard deviation as its positive square root.",
    "variables": [
      {
        "symbol": "\\sigma^2",
        "meaning": "Population variance",
        "unit": "(unit of data)^2"
      },
      {
        "symbol": "\\sigma",
        "meaning": "Standard deviation",
        "unit": "Same unit as data"
      },
      {
        "symbol": "\\bar{x}",
        "meaning": "Arithmetic mean",
        "unit": "Same unit as data"
      }
    ],
    "validity": [
      "\\sigma^2 \\ge 0. Equals 0 if and only if all observations are identical."
    ],
    "examApplication": "Standard IISER IAT problem: given \\sum x_i and \\sum x_i^2, compute variance rapidly using \\sigma^2 = \\frac{\\sum x^2}{n} - (\\frac{\\sum x}{n})^2.",
    "iiserTips": "Variance of the first n natural numbers 1, 2, ..., n is \\sigma^2 = \\frac{n^2 - 1}{12}. Memorize this formula!",
    "commonTrap": "Forgetting to subtract (\\bar{x})^2 at the end of computing \\frac{1}{n} \\sum x_i^2.",
    "crossRefs": [
      "Module 2",
      "Formula 3"
    ],
    "isHighYield": true
  },
  {
    "id": "f-03",
    "chapterId": 100,
    "moduleId": 2,
    "category": "Variance, Standard Deviation & Scaling",
    "title": "Change of Origin and Scale on Variance & SD",
    "latex": "y_i = a x_i + b \\implies \\bar{y} = a \\bar{x} + b, \\quad \\sigma_y^2 = a^2 \\sigma_x^2, \\quad \\sigma_y = |a| \\sigma_x",
    "description": "Rigorous behavior under linear transformation: adding constant b shifts mean but leaves variance and SD completely unchanged; multiplying by a scales variance by a^2 and SD by |a|.",
    "variables": [
      {
        "symbol": "a",
        "meaning": "Scale multiplier factor",
        "unit": "Dimensionless"
      },
      {
        "symbol": "b",
        "meaning": "Origin shift constant",
        "unit": "Shift parameter"
      }
    ],
    "validity": [
      "Valid for all real transformations y = ax + b."
    ],
    "examApplication": "If each observation is increased by 5, variance is UNCHANGED. If each is multiplied by -3, variance is multiplied by 9 and SD by 3.",
    "iiserTips": "Standard deviation is NEVER negative: \\sigma_y = |-3| \\sigma_x = 3 \\sigma_x.",
    "commonTrap": "Multiplying SD by a negative number when a is negative, or changing variance when adding a constant b.",
    "crossRefs": [
      "Module 2",
      "Formula 2"
    ],
    "isHighYield": true
  },
  {
    "id": "f-04",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Combined Variance & Coefficient of Variation",
    "title": "Combined Variance of Two Groups",
    "latex": "\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2} \\quad \\text{where } d_1 = \\bar{x}_1 - \\bar{x}, \\; d_2 = \\bar{x}_2 - \\bar{x}",
    "description": "Pooled variance of two combined groups with sample sizes n1, n2, means x1_bar, x2_bar, and variances \\sigma_1^2, \\sigma_2^2.",
    "variables": [
      {
        "symbol": "n_1, n_2",
        "meaning": "Sample sizes of groups 1 and 2",
        "unit": "Counts"
      },
      {
        "symbol": "\\bar{x}",
        "meaning": "Combined pooled mean \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}",
        "unit": "Mean"
      },
      {
        "symbol": "d_1, d_2",
        "meaning": "Deviations of group means from pooled mean",
        "unit": "Values"
      }
    ],
    "validity": [
      "n1, n2 >= 1."
    ],
    "examApplication": "Finding the standard deviation of a combined class of boys and girls.",
    "iiserTips": "If the two groups have EQUAL means (\\bar{x}_1 = \\bar{x}_2), then d1 = d2 = 0, so \\sigma^2 = \\frac{n_1 \\sigma_1^2 + n_2 \\sigma_2^2}{n_1 + n_2}.",
    "commonTrap": "Forgetting the mean deviation terms d1^2 and d2^2 when the two groups have different means.",
    "crossRefs": [
      "Module 3",
      "Formula 5"
    ],
    "isHighYield": false
  },
  {
    "id": "f-05",
    "chapterId": 100,
    "moduleId": 3,
    "category": "Combined Variance & Coefficient of Variation",
    "title": "Coefficient of Variation (CV)",
    "latex": "\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%",
    "description": "Normalized, dimensionless measure of relative dispersion used to compare consistency or variability across groups with different units or means.",
    "variables": [
      {
        "symbol": "\\sigma",
        "meaning": "Standard deviation",
        "unit": "Same unit as mean"
      },
      {
        "symbol": "\\bar{x}",
        "meaning": "Arithmetic mean (\\bar{x} > 0)",
        "unit": "Mean"
      },
      {
        "symbol": "\\text{CV}",
        "meaning": "Coefficient of variation percentage",
        "unit": "Percentage (%)"
      }
    ],
    "validity": [
      "Meaningful for positive ratio-scale data where mean > 0."
    ],
    "examApplication": "Greater CV means MORE VARIABLE / LESS CONSISTENT. Smaller CV means MORE CONSISTENT / STABLE.",
    "iiserTips": "For two series with the SAME mean, the one with smaller standard deviation is more consistent.",
    "commonTrap": "Calling the series with higher CV \"more consistent\"; higher CV means higher relative spread!",
    "crossRefs": [
      "Module 3",
      "Formula 2"
    ],
    "isHighYield": true
  },
  {
    "id": "f-06",
    "chapterId": 100,
    "moduleId": 4,
    "category": "Sample Spaces & Axiomatic Probability",
    "title": "Axioms of Probability & Complement Rule",
    "latex": "0 \\le P(A) \\le 1, \\quad P(S) = 1, \\quad P(\\emptyset) = 0, \\quad P(A') = 1 - P(A)",
    "description": "Kolmogorov axioms of probability: probabilities are non-negative, sample space has probability 1, and complement rule.",
    "variables": [
      {
        "symbol": "S",
        "meaning": "Universal sample space",
        "unit": "Set"
      },
      {
        "symbol": "A",
        "meaning": "Event subset of S",
        "unit": "Event"
      },
      {
        "symbol": "A'",
        "meaning": "Complementary event (\"not A\")",
        "unit": "Event"
      }
    ],
    "validity": [
      "Universal axioms across all probability distributions."
    ],
    "examApplication": "\"At least one\" problems: P(at least one success) = 1 - P(no successes) = 1 - (1 - p)^n.",
    "iiserTips": "Whenever you see \"at least one\", immediately compute 1 - P(none)!",
    "commonTrap": "Adding probabilities of non-mutually exclusive events to get values > 1.",
    "crossRefs": [
      "Module 4",
      "Formula 7"
    ],
    "isHighYield": true
  },
  {
    "id": "f-07",
    "chapterId": 100,
    "moduleId": 5,
    "category": "Addition Theorem & Mutually Exclusive Events",
    "title": "Addition Theorem of Probability",
    "latex": "P(A \\cup B) = P(A) + P(B) - P(A \\cap B); \\quad P(A \\cup B) = P(A) + P(B) \\iff A \\cap B = \\emptyset",
    "description": "Inclusion-exclusion formula for the probability of union of two events, with simplification for mutually exclusive events.",
    "variables": [
      {
        "symbol": "P(A \\cup B)",
        "meaning": "Probability of event A OR event B occurring",
        "unit": "Probability"
      },
      {
        "symbol": "P(A \\cap B)",
        "meaning": "Probability of event A AND event B occurring simultaneously",
        "unit": "Probability"
      }
    ],
    "validity": [
      "Valid for any two events A and B in sample space S."
    ],
    "examApplication": "Solving probability Venn diagrams and union/intersection problems.",
    "iiserTips": "For three events: P(A U B U C) = \\sum P(A) - \\sum P(AB) + P(ABC).",
    "commonTrap": "Confusing mutually exclusive events (P(A ∩ B) = 0) with independent events (P(A ∩ B) = P(A)P(B)).",
    "crossRefs": [
      "Module 5",
      "Formula 8",
      "Formula 9"
    ],
    "isHighYield": true
  },
  {
    "id": "f-08",
    "chapterId": 100,
    "moduleId": 6,
    "category": "Conditional Probability & Multiplication Rule",
    "title": "Conditional Probability Formula",
    "latex": "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\iff P(A \\cap B) = P(B) \\cdot P(A \\mid B) \\quad (P(B) > 0)",
    "description": "Probability of event A occurring given that event B has already occurred, shrinking the effective sample space from S down to B.",
    "variables": [
      {
        "symbol": "P(A \\mid B)",
        "meaning": "Conditional probability of A given B",
        "unit": "Probability"
      },
      {
        "symbol": "P(B)",
        "meaning": "Probability of condition event B (P(B) > 0)",
        "unit": "Probability"
      }
    ],
    "validity": [
      "P(B) > 0 (conditioning event must not be impossible)."
    ],
    "examApplication": "Urn problems without replacement, medical diagnostic testing, and dice conditioning.",
    "iiserTips": "Remember P(A' | B) = 1 - P(A | B). Conditioning on B preserves all standard probability axioms!",
    "commonTrap": "Assuming P(A | B) = P(B | A); conditioning order matters completely!",
    "crossRefs": [
      "Module 6",
      "Formula 9",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-09",
    "chapterId": 100,
    "moduleId": 7,
    "category": "Independent Events vs Pairwise Independence",
    "title": "Independent Events Condition",
    "latex": "A \\text{ and } B \\text{ are Independent} \\iff P(A \\cap B) = P(A) \\cdot P(B) \\iff P(A \\mid B) = P(A)",
    "description": "Two events are statistically independent if and only if the occurrence of one does not affect the probability of the other.",
    "variables": [
      {
        "symbol": "A, B",
        "meaning": "Events in sample space S",
        "unit": "Events"
      }
    ],
    "validity": [
      "Applicable when P(A) > 0, P(B) > 0."
    ],
    "examApplication": "Repeated coin tosses, dice throws, and independent component failure in engineering systems.",
    "iiserTips": "If A and B are independent, then: (1) A and B' are independent, (2) A' and B are independent, and (3) A' and B' are independent!",
    "commonTrap": "Assuming mutually exclusive events are independent; two disjoint non-empty events can NEVER be independent (P(AB) = 0 != P(A)P(B)).",
    "crossRefs": [
      "Module 7",
      "Formula 7",
      "Formula 8"
    ],
    "isHighYield": true
  },
  {
    "id": "f-10",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Law of Total Probability & Bayes' Theorem",
    "title": "Law of Total Probability",
    "latex": "P(B) = \\sum_{i=1}^n P(E_i) \\cdot P(B \\mid E_i)",
    "description": "Computes the total probability of an event B by summing its conditional contributions across an exhaustive partition {E1, E2, ..., En} of S.",
    "variables": [
      {
        "symbol": "E_1, \\dots, E_n",
        "meaning": "Mutually exclusive and exhaustive partition of S (\\sum P(E_i) = 1)",
        "unit": "Partition"
      },
      {
        "symbol": "B",
        "meaning": "Any observed event",
        "unit": "Event"
      }
    ],
    "validity": [
      "E_i \\cap E_j = \\emptyset for i != j, and \\bigcup E_i = S."
    ],
    "examApplication": "Multi-stage experiments (selecting a bag at random, then drawing a ball).",
    "iiserTips": "Draw a probability tree: each first branch is P(Ei), each second branch is P(B | Ei). Multiply along branches and sum them.",
    "commonTrap": "Forgetting to check that partition probabilities sum to 1: \\sum P(E_i) = 1.",
    "crossRefs": [
      "Module 8",
      "Formula 11"
    ],
    "isHighYield": true
  },
  {
    "id": "f-11",
    "chapterId": 100,
    "moduleId": 8,
    "category": "Law of Total Probability & Bayes' Theorem",
    "title": "Bayes' Theorem (Posterior Probability)",
    "latex": "P(E_k \\mid B) = \\frac{P(E_k) \\cdot P(B \\mid E_k)}{\\sum_{i=1}^n P(E_i) \\cdot P(B \\mid E_i)}",
    "description": "Calculates the updated posterior probability of cause Ek given that effect B has been observed.",
    "variables": [
      {
        "symbol": "P(E_k)",
        "meaning": "Prior probability of cause E_k",
        "unit": "Probability"
      },
      {
        "symbol": "P(B \\mid E_k)",
        "meaning": "Likelihood of evidence B given cause E_k",
        "unit": "Probability"
      },
      {
        "symbol": "P(E_k \\mid B)",
        "meaning": "Posterior probability of cause E_k given evidence B",
        "unit": "Probability"
      }
    ],
    "validity": [
      "Partition events must be exhaustive and mutually exclusive; P(B) > 0."
    ],
    "examApplication": "Extremely high yield in IISER IAT: medical test false positives, defective factory items, card selection.",
    "iiserTips": "Posterior = (Prior x Likelihood) / Total Probability.",
    "commonTrap": "Swapping numerator: putting P(B | Ek) in denominator and P(B) in numerator.",
    "crossRefs": [
      "Module 8",
      "Formula 10"
    ],
    "isHighYield": true
  },
  {
    "id": "f-12",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Random Variables & Binomial Distribution",
    "title": "Binomial Distribution Probability Mass Function",
    "latex": "P(X = k) = \\binom{n}{k} p^k q^{n - k} = \\frac{n!}{k!(n - k)!} p^k (1 - p)^{n - k} \\quad (k = 0, 1, \\dots, n)",
    "description": "Probability of obtaining exactly k successes in n independent Bernoulli trials with constant success probability p.",
    "variables": [
      {
        "symbol": "n",
        "meaning": "Fixed number of independent trials",
        "unit": "Count"
      },
      {
        "symbol": "k",
        "meaning": "Number of successes (k = 0, 1, ..., n)",
        "unit": "Count"
      },
      {
        "symbol": "p",
        "meaning": "Probability of success on a single trial",
        "unit": "Probability"
      },
      {
        "symbol": "q = 1 - p",
        "meaning": "Probability of failure",
        "unit": "Probability"
      }
    ],
    "validity": [
      "Trials must be independent, identical, with only 2 outcomes, and constant p."
    ],
    "examApplication": "Tossing n coins, shooting targets, defective component sampling with replacement.",
    "iiserTips": "Mean of Binomial Distribution is \\mu = n p; Variance is \\sigma^2 = n p q; Standard Deviation is \\sigma = \\sqrt{n p q}.",
    "commonTrap": "Notice: for a Binomial distribution, Variance = np(1-p) < np = Mean ALWAYS (Variance < Mean).",
    "crossRefs": [
      "Module 9",
      "Formula 13"
    ],
    "isHighYield": true
  },
  {
    "id": "f-13",
    "chapterId": 100,
    "moduleId": 9,
    "category": "Random Variables & Binomial Distribution",
    "title": "Expectation and Variance of a Random Variable",
    "latex": "E(X) = \\mu = \\sum x_i p_i, \\quad \\text{Var}(X) = \\sigma^2 = E(X^2) - [E(X)]^2 = \\sum x_i^2 p_i - \\mu^2",
    "description": "Expected value (population mean) and variance of a discrete random variable X with probability distribution pi.",
    "variables": [
      {
        "symbol": "x_i",
        "meaning": "Values taken by random variable X",
        "unit": "Values"
      },
      {
        "symbol": "p_i = P(X = x_i)",
        "meaning": "Probabilities (\\sum p_i = 1)",
        "unit": "Probabilities"
      }
    ],
    "validity": [
      "\\sum p_i = 1, p_i \\ge 0."
    ],
    "examApplication": "Computing fair game payouts, expected profits, and distribution spreads.",
    "iiserTips": "Linearity of expectation: E(aX + b) = a E(X) + b. For variance: Var(aX + b) = a^2 Var(X).",
    "commonTrap": "Writing Var(X) = E(X^2) - E(X); the second term MUST BE SQUARED: [E(X)]^2.",
    "crossRefs": [
      "Module 9",
      "Formula 12"
    ],
    "isHighYield": true
  }
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    "id": "trap-01",
    "category": "Mutually Exclusive vs Independent",
    "severity": "critical",
    "title": "Assuming Mutually Exclusive Events are Independent",
    "description": "Writing P(A ∩ B) = P(A)P(B) = 0 for independent events.",
    "wrongAssumption": "Mutually exclusive events are independent.",
    "correctRule": "Mutually exclusive means P(A ∩ B) = 0. Independent means P(A ∩ B) = P(A)P(B). Non-empty events can NEVER be both!",
    "trapScenario": "If P(A) = 0.4 and P(B) = 0.5, and A and B are mutually exclusive, P(A ∩ B) = 0, NOT 0.20."
  },
  {
    "id": "trap-02",
    "category": "Scaling Variance",
    "severity": "critical",
    "title": "Scaling Variance by a Instead of a^2",
    "description": "If observations are multiplied by 3, multiplying variance by 3 instead of 9.",
    "wrongAssumption": "\\sigma_{3X}^2 = 3 \\sigma_X^2.",
    "correctRule": "\\sigma_{aX}^2 = a^2 \\sigma_X^2. Multiplier is SQUARED. If multiplied by 3, variance is multiplied by 9!",
    "trapScenario": "IISER IAT questions give original variance 4; each observation is multiplied by 2 -> new variance is 4 * 4 = 16, NOT 8."
  },
  {
    "id": "trap-03",
    "category": "Shifting Variance",
    "severity": "high",
    "title": "Changing Variance When Adding a Constant",
    "description": "Adding 5 to the variance when 5 is added to each observation.",
    "wrongAssumption": "If y_i = x_i + 5, then \\sigma_y^2 = \\sigma_x^2 + 5.",
    "correctRule": "Adding a constant shifts all data points equally, leaving their spread unchanged: \\sigma_y^2 = \\sigma_x^2 strictly.",
    "trapScenario": "Distractors include original variance + shift value."
  },
  {
    "id": "trap-04",
    "category": "Binomial Distribution Constraints",
    "severity": "high",
    "title": "Binomial Distribution with Variance > Mean",
    "description": "Accepting a problem statement claiming a Binomial distribution has Mean = 4 and Variance = 5.",
    "wrongAssumption": "Any positive numbers can serve as mean and variance of a Binomial distribution.",
    "correctRule": "For a Binomial distribution, Variance = np(1-p) < np = Mean ALWAYS. A Binomial distribution with Variance >= Mean is IMPOSSIBLE.",
    "trapScenario": "Theoretical questions: \"Can a Binomial distribution have mean 3 and variance 4? Answer: No, variance must be strictly less than mean.\""
  },
  {
    "id": "trap-05",
    "category": "Negative Standard Deviation",
    "severity": "medium",
    "title": "Reporting Negative Standard Deviation After Negative Scaling",
    "description": "Reporting \\sigma_y = -2 \\sigma_x when y = -2x.",
    "wrongAssumption": "Standard deviation scales by a: \\sigma_y = a \\sigma_x.",
    "correctRule": "Standard deviation is defined as the POSITIVE square root of variance: \\sigma_y = |a| \\sigma_x = |-2| \\sigma_x = +2 \\sigma_x.",
    "trapScenario": "SD can NEVER be negative under any circumstances."
  },
  {
    "id": "trap-06",
    "category": "Sum of Raw Deviations",
    "severity": "medium",
    "title": "Evaluating Sum of Deviations from Mean Without Absolute Values",
    "description": "Calculating \\sum (x_i - \\bar{x}) instead of \\sum |x_i - \\bar{x}|.",
    "wrongAssumption": "\\sum_{i=1}^n (x_i - \\bar{x}) measures total dispersion.",
    "correctRule": "\\sum_{i=1}^n (x_i - \\bar{x}) = \\sum x_i - n\\bar{x} = n\\bar{x} - n\\bar{x} = 0 identically for EVERY dataset.",
    "trapScenario": "Algebraic questions: \\sum (x_i - \\bar{x}) is ALWAYS 0."
  },
  {
    "id": "trap-07",
    "category": "Bayes' Conditioning Order",
    "severity": "high",
    "title": "Inverting Condition in Bayes' Theorem",
    "description": "Confusing P(A | B) with P(B | A).",
    "wrongAssumption": "P(Disease | Positive Test) = P(Positive Test | Disease).",
    "correctRule": "P(Disease | Positive) is the POSTERIOR probability calculated via Bayes' formula. P(Positive | Disease) is test sensitivity.",
    "trapScenario": "A test with 99% accuracy can have P(Disease | Positive) < 50% if the disease is rare in the general population."
  },
  {
    "id": "trap-08",
    "category": "Coefficient of Variation Interpretation",
    "severity": "medium",
    "title": "Inverting Consistency vs CV Relationship",
    "description": "Concluding that higher CV means greater consistency.",
    "wrongAssumption": "Higher CV means more consistent.",
    "correctRule": "CV measures VARIABILITY. Higher CV = MORE VARIABLE (less consistent). Smaller CV = MORE CONSISTENT.",
    "trapScenario": "Comparing two cricket players: player with smaller CV is the more reliable/consistent batsman."
  },
  {
    "id": "trap-09",
    "category": "Pairwise vs Mutual Independence",
    "severity": "medium",
    "title": "Assuming Pairwise Independence Implies Mutual Independence",
    "description": "Concluding 3 events are independent because P(AB) = P(A)P(B), P(BC) = P(B)P(C), and P(AC) = P(A)P(C).",
    "wrongAssumption": "Pairwise independence guarantees mutual independence.",
    "correctRule": "Mutual independence ALSO requires P(A ∩ B ∩ C) = P(A)P(B)P(C). Pairwise independence is necessary but NOT sufficient.",
    "trapScenario": "Classic Bernstein counter-example with 2 fair coin tosses and 3 parity events."
  },
  {
    "id": "trap-10",
    "category": "Variance of Natural Numbers",
    "severity": "medium",
    "title": "Using n^2 / 12 Instead of (n^2 - 1) / 12",
    "description": "Writing \\sigma^2 = n^2 / 12 for the first n integers.",
    "wrongAssumption": "Variance of 1, 2, ..., n is n^2 / 12.",
    "correctRule": "Variance is strictly \\frac{n^2 - 1}{12}. For n = 1, variance must be (1 - 1)/12 = 0.",
    "trapScenario": "Small n tests: for n = 3, (9 - 1)/12 = 8/12 = 2/3, not 9/12."
  },
  {
    "id": "trap-11",
    "category": "At Least One Probability",
    "severity": "medium",
    "title": "Adding Probabilities for \"At Least One\" Independent Success",
    "description": "Calculating P(at least one) as n * p.",
    "wrongAssumption": "Probability of at least one head in 3 tosses is 3 * 0.5 = 1.5.",
    "correctRule": "Probabilities cannot exceed 1! Correct formula: P(at least one) = 1 - P(none) = 1 - (1 - p)^n = 1 - (0.5)^3 = 7/8.",
    "trapScenario": "Linear summation yields impossible probabilities > 1."
  },
  {
    "id": "trap-12",
    "category": "Sample Space Shrinkage in Conditional",
    "severity": "medium",
    "title": "Calculating Conditional Probability with Original Sample Space Size",
    "description": "Dividing by total sample space n(S) instead of conditioned event size n(B).",
    "wrongAssumption": "P(A | B) = n(A ∩ B) / n(S).",
    "correctRule": "P(A | B) = \\frac{n(A \\cap B)}{n(B)}. The denominator is the count of B, NOT S.",
    "trapScenario": "Dice problems: \"Sum is 8. What is probability first die is 3?\" Denominator is 5 (ways to get 8), not 36."
  }
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    "id": "test-01",
    "title": "Variance of First n Natural Numbers",
    "module": "Variance & SD",
    "given": "First 10 natural numbers: 1, 2, 3, ..., 10",
    "formula": "\\sigma^2 = \\frac{n^2 - 1}{12}",
    "calculation": "n = 10 -> \\sigma^2 = \\frac{10^2 - 1}{12} = \\frac{99}{12} = \\frac{33}{4} = 8.25",
    "result": "8.25",
    "unit": "Variance Value",
    "keyTakeaway": "The exact variance of the first 10 integers is 8.25; standard deviation is \\sqrt{8.25} \\approx 2.87."
  },
  {
    "id": "test-02",
    "title": "Linear Scaling Transformation of Variance and SD",
    "module": "Variance & SD",
    "given": "\\text{Data has mean } \\bar{x} = 20, \\; \\sigma = 4; \\text{ transformed to } y_i = -3x_i + 5",
    "formula": "\\bar{y} = a\\bar{x} + b, \\quad \\sigma_y = |a|\\sigma_x, \\quad \\sigma_y^2 = a^2 \\sigma_x^2",
    "calculation": "\\bar{y} = -3(20) + 5 = -55; \\sigma_y = |-3|(4) = 12; \\sigma_y^2 = 12^2 = 144",
    "result": "\\bar{y} = -55, \\; \\sigma_y = 12, \\; \\sigma_y^2 = 144",
    "unit": "Scaled Statistics",
    "keyTakeaway": "Adding 5 has zero impact on variance; multiplying by -3 scales SD by +3 and variance by 9."
  },
  {
    "id": "test-03",
    "title": "Bayes' Theorem False Positive Probability",
    "module": "Bayes' Theorem",
    "given": "Disease prevalence P(D) = 0.01; Test sensitivity P(+|D) = 0.99; False positive P(+|D') = 0.05. Find P(D|+)",
    "formula": "P(D \\mid +) = \\frac{P(D)P(+\\mid D)}{P(D)P(+\\mid D) + P(D')P(+\\mid D')}",
    "calculation": "Numerator = (0.01)(0.99) = 0.0099; Denominator = 0.0099 + (0.99)(0.05) = 0.0099 + 0.0495 = 0.0594 -> P(D|+) = 0.0099 / 0.0594 = 1/6 \\approx 16.67\\%",
    "result": "1/6 \\approx 16.67\\%",
    "unit": "Posterior Probability",
    "keyTakeaway": "Even with a 99% sensitive test, only ~16.7% of positive results have the rare disease."
  },
  {
    "id": "test-04",
    "title": "Binomial Distribution Mean and Variance Parameters",
    "module": "Binomial Distribution",
    "given": "A fair die is rolled 60 times; success is getting a 6 (p = 1/6)",
    "formula": "\\mu = n p, \\quad \\sigma^2 = n p q",
    "calculation": "n = 60, p = 1/6, q = 5/6; Mean = 60 \\times (1/6) = 10; Variance = 60 \\times (1/6) \\times (5/6) = 10 \\times (5/6) = 50/6 = 25/3 \\approx 8.33",
    "result": "\\mu = 10, \\; \\sigma^2 = 25/3",
    "unit": "Distribution Parameters",
    "keyTakeaway": "Variance (8.33) is strictly less than mean (10)."
  },
  {
    "id": "test-05",
    "title": "At Least One Success Complement Rule",
    "module": "Axiomatic Probability",
    "given": "Probability of hitting target is p = 0.25; target fired at 4 times independently",
    "formula": "P(\\text{at least one}) = 1 - (1 - p)^n",
    "calculation": "q = 1 - 0.25 = 0.75 = 3/4; P(none) = (3/4)^4 = 81/256 -> P(\\text{at least one}) = 1 - 81/256 = 175/256 \\approx 0.6836",
    "result": "175/256 \\approx 68.36\\%",
    "unit": "Probability",
    "keyTakeaway": "Complement probability 1 - q^n eliminates calculating individual binomial terms for k = 1, 2, 3, 4."
  },
  {
    "id": "test-06",
    "title": "Conditional Probability with Die Roll",
    "module": "Conditional Probability",
    "given": "A pair of dice is rolled. Given that the sum is 8, find the probability that the first die is 3",
    "formula": "P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}",
    "calculation": "Event B (Sum = 8): {(2,6), (3,5), (4,4), (5,3), (6,2)} -> n(B) = 5; Event A (First die = 3): {(3, 5)} -> n(A \\cap B) = 1 -> P(A|B) = 1/5 = 0.20",
    "result": "1/5 = 0.20",
    "unit": "Probability",
    "keyTakeaway": "The effective sample space shrinks from 36 down to the 5 outcomes summing to 8."
  },
  {
    "id": "test-07",
    "title": "Coefficient of Variation Consistency Comparison",
    "module": "Combined Variance & CV",
    "given": "Batsman A: mean = 50, \\sigma = 10; Batsman B: mean = 40, \\sigma = 6",
    "formula": "\\text{CV} = (\\sigma / \\bar{x}) \\times 100\\%",
    "calculation": "\\text{CV}_A = (10 / 50) \\times 100 = 20\\%; \\text{CV}_B = (6 / 40) \\times 100 = 15\\% -> \\text{CV}_B < \\text{CV}_A",
    "result": "\\text{Batsman B is more consistent (CV = 15\\% vs 20\\%)}",
    "unit": "Comparison",
    "keyTakeaway": "Batsman B has smaller relative variation, making him the more consistent performer."
  },
  {
    "id": "test-08",
    "title": "Total Probability with Multi-Bag Selection",
    "module": "Bayes' Theorem",
    "given": "Bag 1: 3 Red, 7 Black; Bag 2: 6 Red, 4 Black. A bag is chosen at random and a ball drawn",
    "formula": "P(R) = P(B_1)P(R \\mid B_1) + P(B_2)P(R \\mid B_2)",
    "calculation": "P(B1) = 0.5, P(B2) = 0.5; P(R|B1) = 3/10 = 0.3; P(R|B2) = 6/10 = 0.6 -> P(R) = 0.5(0.3) + 0.5(0.6) = 0.15 + 0.30 = 0.45",
    "result": "0.45 = 9/20",
    "unit": "Total Probability",
    "keyTakeaway": "Law of Total Probability weights each conditional draw by the probability of choosing that bag."
  },
  {
    "id": "test-09",
    "title": "Minimal Sum of Absolute Deviations Property",
    "module": "Dispersion & MD",
    "given": "Data: 2, 4, 7, 8, 9 (n = 5)",
    "formula": "A = \\text{Median} = 7",
    "calculation": "Median = 7; Sum of absolute deviations = |2-7| + |4-7| + |7-7| + |8-7| + |9-7| = 5 + 3 + 0 + 1 + 2 = 11; Check about mean (\\bar{x} = 6): |2-6| + |4-6| + |7-6| + |8-6| + |9-6| = 4 + 2 + 1 + 2 + 3 = 12 > 11 (Verified minimal!)",
    "result": "11 (Minimal at Median 7)",
    "unit": "Deviation Sum",
    "keyTakeaway": "Sum of absolute deviations is strictly smaller about median (11) than about mean (12)."
  },
  {
    "id": "test-10",
    "title": "Random Variable Expected Value and Variance",
    "module": "Binomial Distribution",
    "given": "X takes values 0, 1, 2 with probabilities 0.25, 0.50, 0.25 (Coin toss heads count)",
    "formula": "E(X) = \\sum x_i p_i, \\quad \\text{Var}(X) = \\sum x_i^2 p_i - \\mu^2",
    "calculation": "E(X) = 0(0.25) + 1(0.50) + 2(0.25) = 0.5 + 0.5 = 1.0; E(X^2) = 0^2(0.25) + 1^2(0.50) + 2^2(0.25) = 0.50 + 1.0 = 1.5; Var(X) = 1.5 - 1.0^2 = 0.5",
    "result": "E(X) = 1.0, \\; \\text{Var}(X) = 0.5",
    "unit": "Moments",
    "keyTakeaway": "Matches Binomial distribution B(2, 0.5): Mean = np = 2(0.5) = 1; Var = npq = 2(0.5)(0.5) = 0.5."
  }
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    "id": "t01",
    "title": "T01: Independence vs Mutual Exclusivity Master Comparison",
    "subtitle": "Critical distinctions between two frequently conflated probability concepts",
    "headers": [
      "Feature",
      "Mutually Exclusive (Disjoint) Events",
      "Statistically Independent Events"
    ],
    "rows": [
      [
        "Mathematical Definition",
        "A \\cap B = \\emptyset \\iff P(A \\cap B) = 0",
        "P(A \\cap B) = P(A) \\cdot P(B)"
      ],
      [
        "Conditional Probability",
        "P(A \\mid B) = 0 \\quad (\\text{Cannot happen together})",
        "P(A \\mid B) = P(A) \\quad (\\text{Occurrence gives no info})"
      ],
      [
        "Geometric Venn View",
        "Disjoint non-overlapping circles",
        "Overlapping circles with product intersection area"
      ],
      [
        "Can both hold together?",
        "IMPOSSIBLE for non-empty events (since P(A)P(B) > 0 != 0)",
        "IMPOSSIBLE for mutually exclusive events if P > 0"
      ],
      [
        "Addition Theorem",
        "P(A \\cup B) = P(A) + P(B)",
        "P(A \\cup B) = P(A) + P(B) - P(A)P(B)"
      ]
    ],
    "keyTakeaway": "Mutually exclusive events are maximally DEPENDENT: knowing B occurred tells you A definitely did not occur!"
  },
  {
    "id": "t02",
    "title": "T02: Measures of Central Tendency & Dispersion Matrix",
    "subtitle": "Summary of formulas, units, and sensitivity to shifts and scaling",
    "headers": [
      "Measure",
      "Formula",
      "Effect of Shift (x + b)",
      "Effect of Scale (a * x)"
    ],
    "rows": [
      [
        "Arithmetic Mean \\bar{x}",
        "\\frac{1}{n}\\sum x_i",
        "\\bar{x} + b",
        "a \\bar{x}"
      ],
      [
        "Median M",
        "Middle value of ordered data",
        "M + b",
        "a M"
      ],
      [
        "Range",
        "x_{\\text{max}} - x_{\\text{min}}",
        "\\text{Unchanged (Invariant)}",
        "|a| \\times \\text{Range}"
      ],
      [
        "Mean Deviation \\text{MD}",
        "\\frac{1}{n}\\sum |x_i - A|",
        "\\text{Unchanged (Invariant)}",
        "|a| \\times \\text{MD}"
      ],
      [
        "Variance \\sigma^2",
        "\\frac{1}{n}\\sum x_i^2 - (\\bar{x})^2",
        "\\text{Unchanged (Invariant)}",
        "a^2 \\times \\sigma^2"
      ],
      [
        "Standard Deviation \\sigma",
        "+\\sqrt{\\sigma^2}",
        "\\text{Unchanged (Invariant)}",
        "|a| \\times \\sigma"
      ]
    ],
    "keyTakeaway": "All dispersion measures (Range, MD, SD, Variance) are strictly invariant under change of origin (adding constant b)."
  },
  {
    "id": "t03",
    "title": "T03: Bayes' Theorem Diagnostic Workflow Table",
    "subtitle": "Systematic multi-stage table for calculating posterior probabilities",
    "headers": [
      "Partition / Cause E_i",
      "Prior Probability P(E_i)",
      "Likelihood P(B | E_i)",
      "Joint Product P(E_i) * P(B | E_i)",
      "Posterior P(E_i | B)"
    ],
    "rows": [
      [
        "E_1 (Hypothesis 1)",
        "P(E_1)",
        "P(B \\mid E_1)",
        "P(E_1) P(B \\mid E_1)",
        "\\frac{P(E_1)P(B|E_1)}{\\sum P(E_i)P(B|E_i)}"
      ],
      [
        "E_2 (Hypothesis 2)",
        "P(E_2)",
        "P(B \\mid E_2)",
        "P(E_2) P(B \\mid E_2)",
        "\\frac{P(E_2)P(B|E_2)}{\\sum P(E_i)P(B|E_i)}"
      ],
      [
        "E_3 (Hypothesis 3)",
        "P(E_3)",
        "P(B \\mid E_3)",
        "P(E_3) P(B \\mid E_3)",
        "\\frac{P(E_3)P(B|E_3)}{\\sum P(E_i)P(B|E_i)}"
      ],
      [
        "Total / Sum",
        "\\sum P(E_i) = 1",
        "N/A",
        "\\text{Total Probability } P(B)",
        "\\text{Sum} = 1.0"
      ]
    ],
    "keyTakeaway": "Summing the joint products gives the denominator P(B); dividing each product by P(B) yields normalized posteriors."
  },
  {
    "id": "t04",
    "title": "T04: Discrete Probability Distribution Parameters",
    "subtitle": "Expected value, variance, and standard deviation formulas for standard distributions",
    "headers": [
      "Distribution",
      "Parameters",
      "Mean \\mu = E(X)",
      "Variance \\sigma^2",
      "Special Condition"
    ],
    "rows": [
      [
        "General Discrete",
        "Values x_i, Probabilities p_i",
        "\\sum x_i p_i",
        "\\sum x_i^2 p_i - \\mu^2",
        "\\sum p_i = 1"
      ],
      [
        "Bernoulli Trial",
        "p = \\text{Success probability}",
        "p",
        "p q = p(1 - p)",
        "Single trial (0 or 1)"
      ],
      [
        "Binomial B(n, p)",
        "n = \\text{trials}, p = \\text{success prob}",
        "n p",
        "n p q = n p(1 - p)",
        "\\text{Var} < \\text{Mean strictly}"
      ],
      [
        "Uniform Discrete (1 to n)",
        "n = \\text{outcomes}",
        "\\frac{n + 1}{2}",
        "\\frac{n^2 - 1}{12}",
        "Equal probability 1/n"
      ]
    ],
    "keyTakeaway": "For any Binomial distribution, the variance is strictly less than the mean because q = 1 - p < 1."
  },
  {
    "id": "t05",
    "title": "T05: Probability Compound Operation Identities",
    "subtitle": "Venn algebraic formulas for compound event probabilities",
    "headers": [
      "Compound Event Description",
      "Set Notation",
      "Probability Formula in Terms of P(A), P(B), P(AB)"
    ],
    "rows": [
      [
        "Only A (A but not B)",
        "A \\cap B'",
        "P(A) - P(A \\cap B)"
      ],
      [
        "Only B (B but not A)",
        "B \\cap A'",
        "P(B) - P(A \\cap B)"
      ],
      [
        "Neither A nor B",
        "A' \\cap B' = (A \\cup B)'",
        "1 - P(A \\cup B) = 1 - P(A) - P(B) + P(A \\cap B)"
      ],
      [
        "Exactly one of A or B",
        "(A \\cap B') \\cup (B \\cap A')",
        "P(A) + P(B) - 2P(A \\cap B) = P(A \\cup B) - P(A \\cap B)"
      ],
      [
        "At least one of A or B",
        "A \\cup B",
        "P(A) + P(B) - P(A \\cap B)"
      ]
    ],
    "keyTakeaway": "Exactly one of A or B is symmetric difference: P(A △ B) = P(A) + P(B) - 2P(A ∩ B)."
  },
  {
    "id": "t06",
    "title": "T06: Variance Formulas for Natural Number Subsets",
    "subtitle": "Standard competitive exam variance formulas for rapid recall",
    "headers": [
      "Natural Number Set",
      "Sample Size",
      "Arithmetic Mean",
      "Variance \\sigma^2"
    ],
    "rows": [
      [
        "First n Natural Numbers (1, 2, ..., n)",
        "n",
        "\\frac{n + 1}{2}",
        "\\frac{n^2 - 1}{12}"
      ],
      [
        "First n Even Numbers (2, 4, ..., 2n)",
        "n",
        "n + 1",
        "\\frac{n^2 - 1}{3}"
      ],
      [
        "First n Odd Numbers (1, 3, ..., 2n-1)",
        "n",
        "n",
        "\\frac{n^2 - 1}{3}"
      ]
    ],
    "keyTakeaway": "Variance of first n even or first n odd numbers is exactly 4 times the variance of the first n integers: (n^2 - 1)/3."
  }
];

export const SEARCH_CHIPS: string[] = [
  "range of data maximum value minus minimum value",
  "mean deviation about mean MD(mean) = (1/n) sum |xi - x_bar|",
  "mean deviation about median MD(median) = (1/n) sum |xi - M|",
  "variance of ungrouped data sigma^2 = (1/n) sum (xi - x_bar)^2",
  "computational variance formula sigma^2 = (1/n) sum xi^2 - (x_bar)^2",
  "standard deviation sigma = positive square root of variance",
  "variance invariant under change of origin y = x + c",
  "variance scales with square of scale factor y = a x => sigma_y^2 = a^2 sigma_x^2",
  "standard deviation scales linearly with |a| sigma_y = |a| sigma_x",
  "coefficient of variation CV = (sigma / x_bar) x 100 percent",
  "combined variance of two groups with sizes n1 n2",
  "sample space S and elementary events",
  "classical probability definition P(A) = n(A) / n(S)",
  "axiomatic probability 0 <= P(A) <= 1 and P(S) = 1",
  "addition theorem for two events P(A U B) = P(A) + P(B) - P(A n B)",
  "addition theorem for three events P(A U B U C)",
  "mutually exclusive events disjoint sets P(A n B) = 0",
  "exhaustive events union equals sample space P(A U B) = 1",
  "complementary event rule P(A') = 1 - P(A)",
  "conditional probability formula P(A | B) = P(A n B) / P(B)",
  "multiplication theorem P(A n B) = P(A) P(B | A) = P(B) P(A | B)",
  "independent events condition P(A n B) = P(A) P(B)",
  "pairwise independent vs mutually independent events",
  "law of total probability P(B) = sum P(Ai) P(B | Ai)",
  "Bayes theorem posterior probability P(Ai | B)",
  "random variable discrete probability distribution sum pi = 1",
  "expectation expected value mean mu = sum xi pi",
  "variance of random variable Var(X) = E(X^2) - (E(X))^2",
  "Binomial distribution P(X = k) = nCk p^k q^(n-k)",
  "Binomial distribution mean = np and variance = npq"
];
