import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── Module 07: Axiomatic and Classical Probability ─────────────────────────
  {
    id: 'm07-axiomatic-probability',
    number: 7,
    title: 'Axiomatic and Classical Probability',
    shortTitle: 'Probability Axioms',
    priority: 'Very High',
    category: 'Part B · Probability',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Kolmogorov’s 1933 axiomatic framework builds ALL of modern probability—both finite and continuous, symmetric and loaded—from just three axioms: non-negativity P(A) ≥ 0, unit normalization P(S) = 1, and additivity for mutually exclusive events. Classical probability P(A) = n(A)/n(S) emerges immediately as the special case where all elementary outcomes ωᵢ ∈ S carry equal weight 1/n(S). From these three axioms alone follow P(∅) = 0, complement rule P(Aᶜ) = 1 − P(A), monotonicity, and odds conversion.',
    definitions: [
      {
        term: 'Axiom I (Non-Negativity)',
        symbol: 'P(A) \\ge 0 \\quad \\forall A \\subseteq S',
        definition:
          'Every event probability is a real number greater than or equal to zero; negative probabilities are impossible.',
      },
      {
        term: 'Axiom II (Normalization / Certainty)',
        symbol: 'P(S) = 1',
        definition:
          'The probability of the entire sample space (some outcome occurring) equals 1 exactly.',
      },
      {
        term: 'Axiom III (Disjoint Additivity)',
        symbol: 'A \\cap B = \\emptyset \\implies P(A \\cup B) = P(A) + P(B)',
        definition:
          'For pairwise mutually exclusive events, the probability of their union equals the sum of individual probabilities.',
      },
      {
        term: 'Odds in Favor vs Odds Against',
        symbol: '\\text{Odds in favor } a : b \\implies P(A) = \\frac{a}{a + b}',
        definition:
          'Ratio P(A) : P(Aᶜ) = a : b gives odds in favor; reversed ratio P(Aᶜ) : P(A) = b : a gives odds against.',
      },
    ],
    formulas: [
      {
        id: 'prob-axioms-core',
        title: 'Kolmogorov Theorems Derived from Axioms',
        latex: 'P(\\emptyset) = 0, \\qquad P(A^c) = 1 - P(A), \\qquad 0 \\le P(A) \\le 1',
        meaning: 'Follow directly from S = S ⊔ ∅ and S = A ⊔ Aᶜ via Axioms I–III.',
      },
      {
        id: 'prob-monotonicity',
        title: 'Monotonicity & Difference Law',
        latex: 'A \\subseteq B \\implies P(B \\setminus A) = P(B) - P(A) \\ge 0 \\implies P(A) \\le P(B)',
        meaning: 'Because B = A ⊔ (B \\ A) and P(B \\ A) ≥ 0 by Axiom I, a subset can never exceed its superset in probability.',
      },
      {
        id: 'prob-classical-weighted',
        title: 'Classical Equally Likely vs Weighted Finite Space',
        latex: 'P_{\\text{classical}}(A) = \\frac{n(A)}{n(S)}, \\qquad P_{\\text{weighted}}(A) = \\sum_{\\omega_i \\in A} p_i \\quad \\left(\\sum_{i=1}^k p_i = 1,\\; p_i \\ge 0\\right)',
        meaning: 'For biased dice or loaded coins, count sums weights pᵢ instead of raw cardinalities!',
        commonMistake: 'Using n(A)/n(S) when outcomes are weighted/biased (non-equally likely).',
      },
    ],
    visualKey: 'axioms-prob-lab',
    visualCaption:
      'Test elementary outcome weights ω₁…ω₄ against Kolmogorov’s non-negativity and normalization axioms and normalize invalid probability assignments.',
    propertiesAndPatterns: [
      'A probability space requires BOTH pᵢ ≥ 0 for every elementary outcome AND ∑ pᵢ = 1 over all ωᵢ ∈ S.',
      'Caution on infinite/continuous spaces: P(E) = 0 does NOT strictly force E = ∅ (e.g., hitting an exact rational point x = 0.5 on [0, 1] has zero length/probability, yet is a possible outcome!).',
      'Complement Inversion Principle: whenever direct counting of "at least one" or "at least k" requires many disjoint cases, count the tiny complement 1 − P(Aᶜ) instead.',
      'Checking feasibility of linear probability problems: always confirm every derived probability falls inside [0, 1] and sums of disjoint partition pieces equal 1.',
    ],
    shortcuts: [
      {
        title: 'Odds ↔ Probability Instant Converter',
        technique: 'If odds in favor of A are m : n, then P(A) = m/(m+n). If odds AGAINST A are m : n, then P(A) = n/(m+n)!',
        latex: '\\text{Odds against } m:n \\implies P(A) = \\frac{n}{m + n}',
      },
      {
        title: 'Biased Die Weight Equation',
        technique: 'When a die is weighted so P(k) ∝ k (or k²), set P(k) = c·k, solve c·∑k = 1 ⇒ c = 1/21, then sum P(k) over the target event.',
      },
    ],
    microExamples: [
      {
        prompt: 'A die is loaded so the probability of face k is proportional to k (k = 1,…,6). Find P(even face).',
        steps: [
          'Set P(k) = c·k for k = 1, 2, 3, 4, 5, 6.',
          'By Axiom II: ∑P(k) = c(1 + 2 + 3 + 4 + 5 + 6) = 21c = 1 ⇒ c = 1/21.',
          'By Axiom III: P(even) = P(2) + P(4) + P(6) = (2 + 4 + 6)/21 = 12/21 = 4/7.',
        ],
        takeaway: 'In weighted spaces, classical 3/6 = 1/2 is wrong; Axiom II fixes the normalizing constant c first.',
      },
    ],
    traps: [
      {
        id: 'm07-trap-01',
        trap: 'Confusing odds in favor with probability (writing P(A) = 3/4 when odds are 3:4).',
        whyWrong: 'Odds 3:4 means 3 favorable vs 4 unfavorable out of 3 + 4 = 7 total parts.',
        correction: 'Odds a:b translates to probability a/(a + b) = 3/7.',
      },
      {
        id: 'm07-trap-02',
        trap: 'Applying P(A) = n(A)/n(S) to biased coins, loaded dice, or unequally spaced intervals.',
        whyWrong: 'n(A)/n(S) holds ONLY when all elementary outcomes in S are equally likely.',
        correction: 'Sum the actual probability weights pᵢ over outcomes in A.',
      },
    ],
    rapidRecall: [
      '3 Kolmogorov Axioms: P(A) ≥ 0, P(S) = 1, disjoint P(A ⊔ B) = P(A) + P(B)',
      '0 ≤ P(A) ≤ 1, P(∅) = 0, P(Aᶜ) = 1 − P(A), A ⊆ B ⇒ P(A) ≤ P(B)',
      'Odds in favor a:b ⇒ P(A) = a/(a+b); Odds against a:b ⇒ P(A) = b/(a+b)',
      'For biased trials, solve ∑pᵢ = 1 before summing weights over event A',
    ],
  },

  // ── Module 08: Complement, Union and Intersection Probabilities ────────────
  {
    id: 'm08-combined-events',
    number: 8,
    title: 'Complement, Union and Intersection Probabilities',
    shortTitle: 'Event Probability',
    priority: 'Very High',
    category: 'Part B · Probability',
    estimatedMinutes: 13,
    conceptSnapshot:
      'When two events A and B overlap, adding P(A) + P(B) double-counts the intersection P(A ∩ B), requiring the Addition Theorem P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Decomposing S into four disjoint atomic regions—Only A, Both, Only B, and Neither—makes every composite question effortless. Moreover, because every probability lies in [0, 1], P(A ∩ B) cannot be chosen arbitrarily; it is strictly trapped inside the Fréchet probability bounds [max(0, P(A)+P(B)−1), min(P(A), P(B))].',
    definitions: [
      {
        term: 'Addition Theorem (2 Events)',
        symbol: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
        definition:
          'Exact probability that at least one of A or B occurs, subtracting double-counted overlap P(A ∩ B).',
      },
      {
        term: 'Fréchet Probability Bounds',
        symbol: '\\max(0, P(A)+P(B)-1) \\le P(A \\cap B) \\le \\min(P(A), P(B))',
        definition:
          'Tight lower and upper feasibility limits on P(A ∩ B) given marginal probabilities P(A) and P(B).',
      },
      {
        term: 'Boole’s Union Bound',
        symbol: 'P\\left(\\bigcup_{i=1}^n A_i\\right) \\le \\sum_{i=1}^n P(A_i)',
        definition:
          'Upper bound holding for ANY collection of events (independent, dependent, or overlapping).',
      },
    ],
    formulas: [
      {
        id: 'prob-venn-atomic',
        title: 'Four Atomic Region Equations (2 Events)',
        latex: 'P(\\text{Only } A) = P(A) - P(A \\cap B), \\qquad P(\\text{Exactly One}) = P(A) + P(B) - 2P(A \\cap B)',
        meaning: 'Notice factor 2 in Exactly One because the overlap A ∩ B is excluded from BOTH A and B!',
        commonMistake: 'Subtracting P(A ∩ B) only once (computing P(A ∪ B) instead of P(Exactly One)).',
      },
      {
        id: 'prob-neither',
        title: 'Neither Event & At Most One',
        latex: 'P(A^c \\cap B^c) = 1 - P(A \\cup B), \\qquad P(\\text{At most one}) = 1 - P(A \\cap B)',
        meaning: 'Complement of union is "neither"; complement of intersection is "not both / at most one".',
      },
      {
        id: 'prob-3event-ie',
        title: '3-Event Inclusion–Exclusion Principle',
        latex: 'P(A \\cup B \\cup C) = P(A)+P(B)+P(C) - P(A\\cap B)-P(B\\cap C)-P(C\\cap A) + P(A\\cap B\\cap C)',
        meaning: 'Alternating signs (+ singles − pairs + triple) avoid overcounting overlaps.',
      },
      {
        id: 'prob-3event-exact',
        title: 'Exactly One & Exactly Two of Three Events',
        latex: '\\begin{aligned} P(\\text{Exactly 1}) &= \\sum P(A) - 2\\sum P(A\\cap B) + 3P(A\\cap B\\cap C) \\\\ P(\\text{Exactly 2}) &= \\sum P(A\\cap B) - 3P(A\\cap B\\cap C) \\end{aligned}',
        meaning: 'Ultra-high-yield IISER IAT formulas directly solving 3-circle Venn problems without drawing 8 regions.',
      },
    ],
    visualKey: 'frechet-bounds-lab',
    visualCaption:
      'Vary P(A), P(B), and P(A ∩ B) to watch the legal Fréchet window, the 4-slice universe decomposition, and P(Exactly One) vs P(Neither) adjust live.',
    propertiesAndPatterns: [
      'Because P(A ∪ B) ≤ 1 always, P(A) + P(B) − P(A ∩ B) ≤ 1 ⇒ P(A ∩ B) ≥ P(A) + P(B) − 1 (Bonferroni / Fréchet lower bound).',
      'Since A ∩ B ⊆ A and A ∩ B ⊆ B, monotonicity guarantees P(A ∩ B) ≤ min(P(A), P(B)).',
      'Notice the symmetry: P(A ∪ B) + P(A ∩ B) = P(A) + P(B) always holds!',
      'At least two of {A, B, C} occurs with probability P(A∩B) + P(B∩C) + P(C∩A) − 2P(A∩B∩C).',
    ],
    shortcuts: [
      {
        title: 'Bonferroni Quick Min/Max Overlap',
        technique: 'Asked "at least what % satisfy BOTH A and B?" Use P(A) + P(B) − 1 immediately (or 0 if negative). Asked "at most what %?" Use min(P(A), P(B)).',
        latex: '\\max(0, P(A)+P(B)-1) \\le P(A\\cap B) \\le \\min(P(A), P(B))',
      },
      {
        title: '2-Circle Venn Balance Check',
        technique: 'Always verify the 4 atomic pieces sum strictly to 1: P(Only A) + P(A∩B) + P(Only B) + P(Neither) = 1.',
      },
    ],
    microExamples: [
      {
        prompt: 'In a cohort, 70% passed Physics (A) and 60% passed Chemistry (B). Find the minimum and maximum possible percentage who passed BOTH.',
        steps: [
          'Minimum P(A ∩ B) = max(0, 0.70 + 0.60 − 1) = 0.30 (30%, achieved when P(A ∪ B) = 1).',
          'Maximum P(A ∩ B) = min(0.70, 0.60) = 0.60 (60%, achieved when B ⊆ A).',
        ],
        takeaway: 'Fréchet bounds instantly lock the feasible range of any overlap without knowing dependence structure.',
      },
    ],
    traps: [
      {
        id: 'm08-trap-01',
        trap: 'Subtracting P(A ∩ B) once instead of 2·P(A ∩ B) for "Exactly one of A, B".',
        whyWrong: 'P(A) + P(B) − P(A ∩ B) includes the overlap once (giving A ∪ B = "at least one").',
        correction: 'Subtract 2·P(A ∩ B): P(Exactly One) = P(A) + P(B) − 2P(A ∩ B).',
        latex: 'P(A \\triangle B) = P(A) + P(B) - 2P(A \\cap B)',
      },
      {
        id: 'm08-trap-02',
        trap: 'Claiming P(A ∩ B) = 0 when P(A) = 0.7 and P(B) = 0.6.',
        whyWrong: '0.7 + 0.6 = 1.3 > 1, making A ∪ B > 1 impossible! Fréchet lower bound forces P(A ∩ B) ≥ 0.3.',
        correction: 'If P(A) + P(B) > 1, events A and B CANNOT be mutually exclusive.',
      },
    ],
    rapidRecall: [
      'P(A ∪ B) = P(A) + P(B) − P(A ∩ B); P(A ∪ B) = P(A) + P(B) ⇔ A ∩ B = ∅',
      'P(Only A) = P(A) − P(A∩B); P(Exactly One) = P(A) + P(B) − 2P(A∩B)',
      'P(Neither) = 1 − P(A ∪ B); P(At most one) = 1 − P(A ∩ B)',
      'Fréchet bounds: max(0, P(A)+P(B)−1) ≤ P(A∩B) ≤ min(P(A), P(B))',
      '3-event Exactly 1 = ∑P(A) − 2∑P(AB) + 3P(ABC); Exactly 2 = ∑P(AB) − 3P(ABC)',
    ],
  },

  // ── Module 09: Conditional Probability ─────────────────────────────────────
  {
    id: 'm09-conditional-probability',
    number: 9,
    title: 'Conditional Probability',
    shortTitle: 'Conditional',
    priority: 'Very High',
    category: 'Part B · Probability',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Receiving new information "event B has occurred" discards every outcome outside B and renormalizes the remaining universe B to total probability 1. Consequently, the conditional probability P(A | B) equals P(A ∩ B)/P(B) (valid whenever P(B) > 0). Crucially, conditioning on a fixed B obeys every Kolmogorov axiom—P(Aᶜ | B) = 1 − P(A | B) and inclusion-exclusion hold verbatim—but conditioning order is strictly asymmetric: P(A | B) ≠ P(B | A) in general.',
    definitions: [
      {
        term: 'Conditional Probability of A Given B',
        symbol: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}',
        definition:
          'Updated probability of A after restricting the sample space S exclusively to outcomes inside B.',
        condition: 'P(B) > 0',
      },
      {
        term: 'Restricted Classical Ratio',
        symbol: 'P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}',
        definition:
          'In finite equally likely spaces, conditioning simply replaces denominator n(S) with n(B).',
        condition: 'n(B) > 0',
      },
      {
        term: 'Conditioning Asymmetry',
        symbol: 'P(A \\mid B) \\neq P(B \\mid A) \\quad (\\text{unless } P(A) = P(B) \\text{ or } P(A\\cap B)=0)',
        definition:
          'Swapping the event and the given condition changes the denominator from P(B) to P(A).',
      },
    ],
    formulas: [
      {
        id: 'prob-cond-def',
        title: 'Fundamental Conditional Probability Ratio',
        latex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}',
        condition: 'P(A), P(B) > 0',
        meaning: 'Notice P(A | B) · P(B) = P(B | A) · P(A) = P(A ∩ B).',
        commonMistake: 'Using n(S) instead of n(B) in the denominator, or equating P(A | B) with P(B | A).',
      },
      {
        id: 'prob-cond-axioms',
        title: 'Kolmogorov Axioms Under Conditioning on Fixed B',
        latex: 'P(A^c \\mid B) = 1 - P(A \\mid B), \\qquad P(A \\cup C \\mid B) = P(A \\mid B) + P(C \\mid B) - P(A \\cap C \\mid B)',
        condition: 'P(B) > 0',
        meaning: 'You can complement and add unions inside the vertical bar | B as long as the given event B stays identical!',
        commonMistake: 'Writing P(A | Bᶜ) = 1 − P(A | B) (WRONG! Complements only apply to the left event, NEVER the conditioning event!).',
      },
    ],
    visualKey: 'conditional-sample-shrink-lab',
    visualCaption:
      'Watch sample space S collapse onto conditioning event B (width rescaled to 100%) and compare P(A | B) against the reversed conditional P(B | A).',
    propertiesAndPatterns: [
      'Boundary Cases: If B ⊆ A, then P(A | B) = 1 (knowing B guarantees A). If A ∩ B = ∅, then P(A | B) = 0.',
      'Golden Rule on Complements: P(Aᶜ | B) = 1 − P(A | B) is TRUE; P(A | Bᶜ) = 1 − P(A | B) is FALSE!',
      'In two-child / family puzzles ("at least one boy" vs "elder is a boy"), list ALL equally likely ordered pairs {BB, BG, GB, GG} first: "at least one B" shrinks to 3 pairs (P(both B) = 1/3), whereas "elder is B" shrinks to 2 pairs (P(both B) = 1/2)!',
      'By symmetry, P(A | B) / P(B | A) = P(A) / P(B) whenever P(A ∩ B) > 0.',
    ],
    shortcuts: [
      {
        title: 'Direct Sample-Space Pruning (Zero Fraction Algebra)',
        technique: 'For dice/cards/coins, DO NOT compute P(A∩B) and P(B) over n(S) separately. Immediately list ONLY the outcomes satisfying B, count n(B), and count how many of those satisfy A!',
        latex: 'P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}',
      },
      {
        title: 'P(Aᶜ | B) vs P(A | Bᶜ) Guard',
        technique: 'To find P(A | Bᶜ), NEVER use 1 − P(A | B). Compute [P(A) − P(A∩B)] / [1 − P(B)] directly.',
      },
    ],
    microExamples: [
      {
        prompt: 'A pair of fair dice is rolled. Given that the two numbers appearing are different, find the probability that their sum is 6.',
        steps: [
          'Condition B ("numbers are different"): excludes the 6 doublets {(1,1),…,(6,6)}, so n(B) = 36 − 6 = 30.',
          'Event A ("sum = 6"): outcomes in S are {(1,5), (2,4), (3,3), (4,2), (5,1)}.',
          'Inside B (excluding doublet (3,3)): A ∩ B = {(1,5), (2,4), (4,2), (5,1)} ⇒ n(A ∩ B) = 4.',
          'P(A | B) = 4 / 30 = 2 / 15.',
        ],
        takeaway: 'Notice how conditioning on distinct faces eliminates (3,3) from BOTH numerator (5 → 4) and denominator (36 → 30)!',
      },
    ],
    traps: [
      {
        id: 'm09-trap-01',
        trap: 'Assuming P(A | Bᶜ) = 1 − P(A | B).',
        whyWrong: 'P(· | B) and P(· | Bᶜ) live on two completely different denominators P(B) and 1−P(B).',
        correction: 'Complement identity applies ONLY to the target event on the left: P(Aᶜ | B) = 1 − P(A | B).',
        latex: 'P(A^c \\mid B) = 1 - P(A \\mid B), \\qquad P(A \\mid B^c) = \\frac{P(A) - P(A\\cap B)}{1 - P(B)}',
      },
      {
        id: 'm09-trap-02',
        trap: 'Dividing by total sample space n(S) = 36 in a conditional dice question.',
        whyWrong: 'Given B means non-B outcomes no longer exist; denominator must be n(B).',
        correction: 'Always divide by n(B), never n(S).',
      },
      {
        id: 'm09-trap-03',
        trap: 'Equating P(A | B) with P(B | A) (Prosecutor’s Fallacy).',
        whyWrong: 'P(Wet | Rain) ≈ 1 while P(Rain | Wet) could be 0.3 (sprinklers exist!).',
        correction: 'Keep track of which event follows the vertical bar "|".',
      },
    ],
    rapidRecall: [
      'P(A | B) = P(A ∩ B)/P(B) = n(A ∩ B)/n(B) (valid iff P(B) > 0)',
      'P(Aᶜ | B) = 1 − P(A | B) TRUE; P(A | Bᶜ) = 1 − P(A | B) FALSE',
      'P(A | B) = P(B | A) ONLY when P(A) = P(B) (or P(A∩B) = 0)',
      'Two-child puzzle: P(2 boys | ≥1 boy) = 1/3, P(2 boys | elder boy) = 1/2',
    ],
  },

  // ── Module 10: Multiplication Theorem of Probability ───────────────────────
  {
    id: 'm10-multiplication-theorem',
    number: 10,
    title: 'Multiplication Theorem of Probability',
    shortTitle: 'Multiplication',
    priority: 'Very High',
    category: 'Part B · Probability',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Cross-multiplying the conditional probability formula transforms ratios into a sequential chain rule for joint intersections: P(A ∩ B) = P(A)·P(B | A). Extending by induction produces the general k-step probability tree rule P(A₁ ∩ A₂ ∩ … ∩ Aₖ) = P(A₁)P(A₂ | A₁)…P(Aₖ | A₁…Aₖ₋₁). Without replacement shrinks denominator counts by 1 at each step (matching unordered hypergeometric combinations), while with replacement keeps denominators frozen.',
    definitions: [
      {
        term: 'Multiplication Theorem (2 Events)',
        symbol: 'P(A \\cap B) = P(A)\\,P(B \\mid A) = P(B)\\,P(A \\mid B)',
        definition:
          'Joint probability of two sequential or simultaneous events equals prior probability of the first multiplied by conditional probability of the second given the first.',
      },
      {
        term: 'Probability Chain Rule (n Events)',
        symbol: 'P(A_1 \\cap \\dots \\cap A_n) = P(A_1)\\,P(A_2 \\mid A_1)\\cdots P(A_n \\mid A_1 \\cap \\dots \\cap A_{n-1})',
        definition:
          'Product of conditional branch probabilities along a root-to-leaf path in a sequential tree diagram.',
      },
      {
        term: 'Sampling Without vs With Replacement',
        definition:
          'Without replacement alters remaining pool sizes (dependent steps); with replacement restores initial counts after each draw (independent identical steps).',
      },
    ],
    formulas: [
      {
        id: 'prob-mult-3events',
        title: '3-Step Multiplication Chain Rule',
        latex: 'P(A \\cap B \\cap C) = P(A)\\,P(B \\mid A)\\,P(C \\mid A \\cap B)',
        condition: 'P(A \\cap B) > 0',
        meaning: 'Standard formula for 3 sequential card/urn draws without replacement.',
      },
      {
        id: 'prob-seq-vs-comb',
        title: 'Equivalence of Sequential Tree & Unordered Combinations (k Reds from R, B)',
        latex: '\\text{Ordered all-Red: } \\frac{R}{N}\\cdot\\frac{R-1}{N-1}\\cdots\\frac{R-k+1}{N-k+1} = \\frac{\\binom{R}{k}}{\\binom{N}{k}} \\quad (N = R + B)',
        meaning: 'Any specific mixed order (e.g., RBR) has equal probability, and multiplying by C(k_total, k) yields the exact hypergeometric fraction!',
        commonMistake: 'Forgetting to multiply by permutation arrangements when order is unspecified ("1 Red and 1 Blue" = RB or BR, factor 2!).',
      },
    ],
    visualKey: 'sequential-tree-replacement-lab',
    visualCaption:
      'Toggle With vs Without Replacement on a 2- or 3-draw urn tree to verify branch products, terminal sum = 1, combination equivalence, and Polya’s second-draw symmetry.',
    propertiesAndPatterns: [
      'Unobserved Symmetry (Polya / Draw-Order Invariance): Drawing balls WITHOUT replacement from R Red + B Blue without observing earlier draws gives P(k-th ball is Red) = R/(R+B) for EVERY k = 1, 2, …, R+B!',
      'At the start of an unordered "one Red and one Blue" problem without replacement, either sum both tree paths P(RB) + P(BR) OR use combinations C(R,1)C(B,1)/C(R+B,2)—both match identically.',
      'In "with replacement" sampling, tree probabilities factor cleanly as Binomial trials: C(n, k) p^k (1−p)^{n−k}.',
      'Terminal joint probabilities across ALL leaf branches of a probability tree MUST sum identically to 1.0000.',
    ],
    shortcuts: [
      {
        title: 'Second Draw Blind Symmetry Shortcut',
        technique: 'Asked "2 cards drawn without replacement; what is P(2nd card is an Ace)?" Ignore the 1st card completely: by symmetry over all permutations, P(2nd Ace) = 4/52 = 1/13!',
        latex: 'P(\\text{draw } k \\text{ has property } E) = P(\\text{draw } 1 \\text{ has property } E)',
      },
      {
        title: 'Mixed Order Multiplier Check',
        technique: 'Tree path P(R, B) gives ONLY "Red first, Blue second". If question says "one Red, one Blue" (unordered), multiply by 2! = 2 (or use combinations directly).',
      },
    ],
    microExamples: [
      {
        prompt: 'An urn holds 5 Red and 3 Blue balls. Two balls are drawn one by one without replacement. Find P(both Red) and P(one Red, one Blue).',
        steps: [
          'P(both Red) = P(R₁ ∩ R₂) = (5/8) × (4/7) = 20/56 = 5/14.',
          'Check via combinations: C(5,2)/C(8,2) = 10/28 = 5/14 (exact match!).',
          'P(one Red, one Blue) = P(R₁B₂) + P(B₁R₂) = (5/8)(3/7) + (3/8)(5/7) = 15/56 + 15/56 = 30/56 = 15/28.',
        ],
        takeaway: 'Never forget the second reversed path B₁R₂ when order is unspecified.',
      },
    ],
    traps: [
      {
        id: 'm10-trap-01',
        trap: 'Reporting P(R₁B₂) = (5/8)(3/7) as the probability of getting "one Red and one Blue".',
        whyWrong: 'Omits the equally valid reversed order B₁R₂.',
        correction: 'Sum all valid paths (R₁B₂ + B₁R₂) or compute unordered combinations C(5,1)C(3,1)/C(8,2).',
      },
      {
        id: 'm10-trap-02',
        trap: 'Keeping the denominator constant (e.g. (5/8)(4/8)) when sampling WITHOUT replacement.',
        whyWrong: 'Removing a ball reduces total pool size from N to N − 1 on the next draw.',
        correction: 'Decrement both numerator (if same color) and denominator by 1 after each draw without replacement.',
      },
    ],
    rapidRecall: [
      'P(A ∩ B) = P(A)P(B | A); 3-step: P(A)P(B|A)P(C|A∩B)',
      'Sum of all leaf probabilities in a complete probability tree = 1.0000',
      'Without replacement: ordered sequential product == unordered C(R,k)/C(N,k)',
      'Blind k-th draw symmetry: P(k-th ball is Red) = P(1st ball is Red) = R/N',
      'For unordered mixed draws ("one R, one B"), include ALL orderings (RB and BR)',
    ],
  },

  // ── Module 11: Independent and Dependent Events ────────────────────────────
  {
    id: 'm11-independent-events',
    number: 11,
    title: 'Independent and Dependent Events',
    shortTitle: 'Independence',
    priority: 'Very High',
    category: 'Part B · Probability',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Two events A and B are statistically independent if knowing that B occurred leaves the probability of A completely unchanged: P(A | B) = P(A), or equivalently P(A ∩ B) = P(A)·P(B). A critical IIT/IISER trap is equating independence with mutual exclusivity: positive-probability disjoint events are MAXIMALLY DEPENDENT because knowing B forces A to have probability 0! Independence also extends automatically to complements and drives "at least one success" via 1 − ∏(1 − pᵢ) and Binomial trials.',
    definitions: [
      {
        term: 'Statistical Independence (2 Events)',
        symbol: 'P(A \\cap B) = P(A)\\,P(B)',
        definition:
          'Probabilistic definition requiring the joint probability to factor cleanly as the product of marginals (equivalently P(A|B) = P(A) when P(B)>0).',
      },
      {
        term: 'Mutual Independence (3 Events)',
        symbol: 'P(AB)=P(A)P(B),\\; P(BC)=P(B)P(C),\\; P(AC)=P(A)P(C),\\; P(ABC)=P(A)P(B)P(C)',
        definition:
          'ALL FOUR product equations (3 pairwise + 1 triple) must hold simultaneously. Pairwise alone is insufficient!',
      },
      {
        term: 'Binomial Distribution (n Independent Bernoulli Trials)',
        symbol: 'P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}, \\quad \\mu = np, \\; \\sigma^2 = npq',
        definition:
          'Count of successes across n independent identical trials with constant success probability p and q = 1 − p.',
      },
    ],
    formulas: [
      {
        id: 'prob-indep-complements',
        title: 'Complement Inheritance Theorem',
        latex: 'A, B \\text{ independent} \\implies (A, B^c), \\; (A^c, B), \\; (A^c, B^c) \\text{ are ALL independent}',
        meaning: 'Allows replacing P(A ∪ B) with 1 − P(Aᶜ)P(Bᶜ) effortlessly.',
      },
      {
        id: 'prob-at-least-one',
        title: 'At Least One Independent Success Formula',
        latex: 'P\\left(\\bigcup_{i=1}^n A_i\\right) = 1 - \\prod_{i=1}^n [1 - P(A_i)]',
        condition: 'A_1, \\dots, A_n \\text{ mutually independent}',
        meaning: 'Standard formula for "problem solved by at least one student" or "target hit at least once".',
        commonMistake: 'Adding probabilities ∑ P(Aᵢ) (which can exceed 1!) or applying 1 − ∏(1 − P(Aᵢ)) when events are dependent.',
      },
      {
        id: 'prob-binomial-bounds',
        title: 'Binomial Moments Inequality',
        latex: '\\mu = np, \\qquad \\sigma^2 = npq = \\mu(1-p) < \\mu \\quad (0 < p < 1)',
        meaning: 'In any non-degenerate Binomial distribution, Variance is STRICTLY LESS than Mean!',
        commonMistake: 'Accepting parameters like Mean = 4, Variance = 5 for a Binomial random variable (impossible!).',
      },
    ],
    visualKey: 'independence-vs-disjoint-lab',
    visualCaption:
      'Toggle Independent vs Mutually Exclusive on a 1×1 probability grid to see P(A | B) = P(A) under independence collapse to P(A | B) = 0 under disjointness.',
    propertiesAndPatterns: [
      'Mutually Exclusive vs Independent: If P(A) > 0 and P(B) > 0, then P(A)P(B) > 0 while disjointness forces P(A ∩ B) = 0. Thus positive-probability disjoint events can NEVER be independent!',
      'Only impossible/certain events (P(A) = 0 or P(A) = 1) are independent of every event (including themselves when P = 0 or 1).',
      'Bernstein Counterexample (Pairwise ≠ Mutual): Toss 2 fair coins {HH, HT, TH, TT}. Let A={1st H}, B={2nd H}, C={same face}. Then P(A)=P(B)=P(C)=1/2 and P(AB)=P(BC)=P(AC)=1/4 (pairwise independent!), YET P(A∩B∩C) = P({HH}) = 1/4 ≠ 1/8!',
      'Because "solved by A, B, C" uses P(solved) = 1 − (1−p₁)(1−p₂)(1−p₃), you can also find P(solved by ONLY A) = p₁(1−p₂)(1−p₃) directly.',
    ],
    comparisonTables: [
      {
        title: 'Mutually Exclusive vs Statistically Independent',
        headers: ['Feature', 'Mutually Exclusive (Disjoint)', 'Statistically Independent'],
        rows: [
          { cells: ['Defining Equation', 'P(A \\cap B) = 0', 'P(A \\cap B) = P(A)\\cdot P(B)'], isLatexCell: [false, true, true] },
          { cells: ['Conditional P(A | B)', '0', 'P(A)'], isLatexCell: [false, true, true] },
          { cells: ['Nature of Concept', 'Pure Set Geometry (A∩B = ∅)', 'Probabilistic Numerical Relation'] },
          { cells: ['Union P(A ∪ B)', 'P(A) + P(B)', '1 - (1 - P(A))(1 - P(B))'], isLatexCell: [false, true, true] },
          { cells: ['Can Both Hold (P>0)?', 'NEVER (0 ≠ P(A)P(B))', 'NEVER (unless P(A)=0 or P(B)=0)'] },
        ],
      },
    ],
    shortcuts: [
      {
        title: '"At Least One Solves" 5-Second Method',
        technique: 'Convert every student/component success probability pᵢ into failure probability qᵢ = 1 − pᵢ, multiply all qᵢ, and subtract from 1.',
        latex: 'P(\\text{solved}) = 1 - q_1 q_2 \\cdots q_n',
      },
      {
        title: 'Testing Independence from Word Problems',
        technique: 'Compute P(A), P(B), and P(A∩B) separately; never guess independence from intuition! Check |P(A∩B) − P(A)P(B)| = 0 numerically.',
      },
    ],
    microExamples: [
      {
        prompt: 'Three researchers solve an IISER problem independently with probabilities 1/2, 1/3, and 1/4. Find P(problem solved) and P(solved by exactly one).',
        steps: [
          'Failure probabilities: q₁ = 1/2, q₂ = 2/3, q₃ = 3/4.',
          'P(none solves) = (1/2)(2/3)(3/4) = 1/4 ⇒ P(problem solved) = 1 − 1/4 = 3/4.',
          'P(only 1 solves) = (1/2)(2/3)(3/4) + (1/2)(1/3)(3/4) + (1/2)(2/3)(1/4) = 6/24 + 3/24 + 2/24 = 11/24.',
        ],
        takeaway: 'Independent complements allow instant multiplication along any combination of successes and failures.',
      },
    ],
    traps: [
      {
        id: 'm11-trap-01',
        trap: 'Claiming mutually exclusive events are independent (or writing P(A∪B) = P(A)+P(B) for independent events).',
        whyWrong: 'Disjointness means zero overlap; independence means product overlap P(A)P(B) > 0.',
        correction: 'Positive-probability disjoint events are strictly DEPENDENT.',
      },
      {
        id: 'm11-trap-02',
        trap: 'Checking only P(AB)=P(A)P(B), P(BC)=P(B)P(C), P(AC)=P(A)P(C) to declare 3 events mutually independent.',
        whyWrong: 'Pairwise independence fails to enforce P(A∩B∩C) = P(A)P(B)P(C).',
        correction: 'Verify ALL 4 conditions (3 pairwise + 1 triple intersection).',
      },
      {
        id: 'm11-trap-03',
        trap: 'Accepting a Binomial distribution with Mean = 5 and Variance = 6.',
        whyWrong: 'npq < np always since 0 < q < 1.',
        correction: 'Reject any Binomial claim where Variance ≥ Mean (> 0).',
      },
    ],
    rapidRecall: [
      'Independent ⇔ P(A∩B) = P(A)P(B) ⇔ P(A|B) = P(A)',
      'Positive-prob mutually exclusive events are NEVER independent!',
      'A, B indep ⇒ (A,Bᶜ), (Aᶜ,B), (Aᶜ,Bᶜ) all independent',
      'Mutual indep of 3 events needs BOTH 3 pairwise AND P(A∩B∩C) = P(A)P(B)P(C)',
      'At least one independent success: 1 − ∏(1 − pᵢ); Binomial: σ² = npq < np = μ',
    ],
  },

  // ── Module 12: Partitions and Total Probability Theorem ────────────────────
  {
    id: 'm12-total-probability',
    number: 12,
    title: 'Partitions and Total Probability Theorem',
    shortTitle: 'Total Probability',
    priority: 'Very High',
    category: 'Part B · Probability',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Often an event A is too hard to measure directly across S, yet becomes crystal clear once we condition on which mutually exclusive, exhaustive stage or source Bᵢ occurred first. Because S = B₁ ⊔ B₂ ⊔ … ⊔ Bₙ splits A into disjoint slices A = (A ∩ B₁) ⊔ … ⊔ (A ∩ Bₙ), Axiom III plus the Multiplication Rule yields the Law of Total Probability: P(A) = ∑ P(Bᵢ) P(A | Bᵢ).',
    definitions: [
      {
        term: 'Partition of Sample Space S',
        symbol: 'B_i \\cap B_j = \\emptyset \\; (i \\neq j), \\quad \\bigcup_{i=1}^n B_i = S, \\quad P(B_i) > 0',
        definition:
          'Collection of pairwise disjoint, exhaustive hypotheses covering 100% of S so ∑ P(Bᵢ) = 1.',
      },
      {
        term: 'Law of Total Probability',
        symbol: 'P(A) = \\sum_{i=1}^n P(B_i)\\,P(A \\mid B_i)',
        definition:
          'Weighted average of conditional probabilities of event A across all partition hypotheses Bᵢ.',
      },
    ],
    formulas: [
      {
        id: 'prob-total-law',
        title: 'Law of Total Probability (n-Part Partition)',
        latex: 'P(A) = \\sum_{i=1}^n P(A \\cap B_i) = \\sum_{i=1}^n P(B_i)\\,P(A \\mid B_i)',
        condition: '\\sum_{i=1}^n P(B_i) = 1,\\; B_i \\cap B_j = \\emptyset',
        meaning: 'Decomposes unconditional probability P(A) into multi-stage tree branches.',
        commonMistake: 'Taking simple unweighted average (1/n)∑P(A | Bᵢ) when priors P(Bᵢ) are unequal!',
      },
      {
        id: 'prob-two-part',
        title: 'Binary Partition Form (B and Bᶜ)',
        latex: 'P(A) = P(B)\\,P(A \\mid B) + P(B^c)\\,P(A \\mid B^c)',
        meaning: 'Most common two-bag, two-machine, or diseased/healthy decomposition.',
      },
    ],
    visualKey: 'total-probability-partition-lab',
    visualCaption:
      'Adjust partition priors P(B₁), P(B₂), P(B₃) (column widths) and conditional likelihoods P(A | Bᵢ) (shaded heights) to watch the sum of shaded slice areas equal P(A).',
    propertiesAndPatterns: [
      'Check normalization BEFORE summing: verify ∑ P(Bᵢ) = 1 and Bᵢ ∩ Bⱼ = ∅.',
      'Transfer-Ball Urn Problems ("transfer 1 ball blindly from Bag 1 to Bag 2, then draw from Bag 2"): use the color of the transferred ball as the 2-part partition {B₁ = Red transferred, B₂ = Black transferred}!',
      'Notice a remarkable invariance in "transfer 1 ball from Urn 1 (R, B) to identical Urn 2 (R, B)" and then draw from Urn 2: P(2nd Urn Red) = R/(R+B) remains completely unchanged!',
      'The denominator of Bayes’ Theorem IS identically the Law of Total Probability P(A).',
    ],
    shortcuts: [
      {
        title: '2-Stage Probability Tree Template',
        technique: 'Draw 1st column for Partition priors P(Bᵢ), 2nd column for P(A | Bᵢ). Multiply straight across each branch and add the A-leaves vertically.',
      },
      {
        title: 'Weighted Average Sanity Check',
        technique: 'P(A) MUST always lie strictly between min_i P(A | Bᵢ) and max_i P(A | Bᵢ)! If your answer falls outside [min, max], an arithmetic mistake occurred.',
        latex: '\\min_i P(A \\mid B_i) \\le P(A) \\le \\max_i P(A \\mid B_i)',
      },
    ],
    microExamples: [
      {
        prompt: 'Bag I has 3 Red, 4 Black balls; Bag II has 5 Red, 6 Black balls. One ball is transferred randomly from Bag I to Bag II, then a ball is drawn from Bag II. Find P(drawn ball is Red).',
        steps: [
          'Partition based on transferred ball from Bag I: P(T_R) = 3/7, P(T_B) = 4/7.',
          'Given T_R, Bag II has 6 Red, 6 Black (12 total) ⇒ P(Red | T_R) = 6/12.',
          'Given T_B, Bag II has 5 Red, 7 Black (12 total) ⇒ P(Red | T_B) = 5/12.',
          'P(Red) = (3/7)(6/12) + (4/7)(5/12) = (18 + 20)/84 = 38/84 = 19/42.',
        ],
        takeaway: 'Partitioning on the hidden intermediate state turns complex two-bag problems into 3-line arithmetic.',
      },
    ],
    traps: [
      {
        id: 'm12-trap-01',
        trap: 'Averaging P(A | Bᵢ) equally without weighting by P(Bᵢ).',
        whyWrong: 'Only valid when P(B₁) = P(B₂) = … = P(Bₙ) = 1/n.',
        correction: 'Always weight each likelihood by its exact prior P(Bᵢ).',
      },
      {
        id: 'm12-trap-02',
        trap: 'Applying Law of Total Probability to overlapping (non-disjoint) sets Bᵢ.',
        whyWrong: 'Overlap B₁ ∩ B₂ gets double-counted.',
        correction: 'Ensure Bᵢ form a mutually exclusive and exhaustive partition (∑P(Bᵢ) = 1).',
      },
    ],
    rapidRecall: [
      'Partition: pairwise disjoint (Bᵢ ∩ Bⱼ = ∅) & exhaustive (∑ P(Bᵢ) = 1)',
      'Law of Total Probability: P(A) = ∑ P(Bᵢ) P(A | Bᵢ)',
      'Sanity bound: min P(A|Bᵢ) ≤ P(A) ≤ max P(A|Bᵢ)',
      'Transfer-ball problems: partition on the color of the transferred ball!',
    ],
  },

  // ── Module 13: Bayes' Theorem and Reverse Conditional Probability ──────────
  {
    id: 'm13-bayes-theorem',
    number: 13,
    title: "Bayes' Theorem and Reverse Conditional Probability",
    shortTitle: "Bayes' Theorem",
    priority: 'Very High',
    category: 'Part B · Probability',
    estimatedMinutes: 14,
    conceptSnapshot:
      "Bayes' Theorem reverses conditional inference: given forward likelihoods P(A | Bᵢ) and prior source probabilities P(Bᵢ), observing effect A updates our belief back to cause Bₖ via P(Bₖ | A) = [P(Bₖ)P(A | Bₖ)] / ∑ P(Bᵢ)P(A | Bᵢ). Its most celebrated scientific insight—tested heavily in IISER IAT—is the Base-Rate Fallacy: even a 99% accurate medical diagnostic test yields a low posterior P(Disease | +) if the disease base rate P(Disease) is rare, because false positives from the vast healthy population dominate.",
    definitions: [
      {
        term: 'Prior Probability',
        symbol: 'P(B_k)',
        definition:
          'Initial probability of hypothesis/source Bₖ before observing evidence A.',
      },
      {
        term: 'Likelihood',
        symbol: 'P(A \\mid B_k)',
        definition:
          'Forward probability that hypothesis Bₖ generates observed evidence A (e.g. test sensitivity).',
      },
      {
        term: 'Posterior Probability',
        symbol: 'P(B_k \\mid A)',
        definition:
          'Revised probability of cause Bₖ after conditioning on the observed evidence A.',
      },
      {
        term: 'Natural Frequency Method',
        definition:
          'Replacing decimals with a concrete cohort (e.g., N = 1,000 subjects) to count True Positives vs False Positives directly as whole numbers.',
      },
    ],
    formulas: [
      {
        id: 'prob-bayes-master',
        title: "Bayes' Theorem (General n-Partition Form)",
        latex: 'P(B_k \\mid A) = \\frac{P(B_k)\\,P(A \\mid B_k)}{\\sum_{i=1}^n P(B_i)\\,P(A \\mid B_i)} = \\frac{P(B_k)\\,P(A \\mid B_k)}{P(A)}',
        condition: 'P(A) > 0, \\; \\sum_{i=1}^n P(B_i) = 1',
        meaning: 'Posterior = (Prior × Likelihood) / Total Evidence Probability.',
        commonMistake: 'Confusing P(Bₖ | A) with P(A | Bₖ), or dropping the prior P(Bₖ) in the numerator.',
      },
      {
        id: 'prob-bayes-odds',
        title: 'Odds Form of Bayes’ Rule (Binary Hypotheses)',
        latex: '\\frac{P(H \\mid E)}{P(H^c \\mid E)} = \\frac{P(H)}{P(H^c)} \\times \\frac{P(E \\mid H)}{P(E \\mid H^c)}',
        meaning: 'Posterior Odds = Prior Odds × Likelihood Ratio (Bayes Factor). Lightning-fast for 2 hypotheses!',
      },
      {
        id: 'lpp-corner-point-note',
        title: 'Bonus Ch. 14 Bridge: Linear Programming Corner-Point Theorem',
        latex: 'Z = ax + by \\text{ achieves extrema at feasible corner vertices } V_k \\in \\mathcal{F}',
        meaning: 'On a bounded convex polygon, evaluate Z at all vertices. If unbounded, check if open half-plane ax+by > M (for max) or < m (for min) has NO overlap with feasible region!',
        commonMistake: 'Accepting the largest corner value M when the feasible region is unbounded without checking ax + by > M!',
      },
    ],
    visualKey: 'bayes-theorem-posterior-lab',
    visualCaption:
      'Vary prior prevalence P(H₁), sensitivity P(E | H₁), and false alarm rate P(E | H₂) to watch natural frequencies out of 1,000 cases expose the base-rate fallacy.',
    propertiesAndPatterns: [
      'Sum of all posteriors across the partition ALWAYS equals 1: ∑_{k=1}^n P(Bₖ | A) = 1 (because Bayes simply renormalizes joint slices P(Bₖ ∩ A) by their sum P(A)).',
      'Equal-Prior Cancellation: Whenever all causes are equally likely beforehand (e.g., picking one of 3 boxes at random: P(B₁)=P(B₂)=P(B₃)=1/3), the 1/n factor cancels out of numerator and denominator: P(Bₖ | A) = P(A | Bₖ) / ∑ P(A | Bᵢ)!',
      'Base-Rate Fallacy: A test with 99% sensitivity and 5% false positive rate on a 1% prevalence disease produces 9.9 true positives vs 49.5 false positives per 1,000 people ⇒ P(D | +) = 9.9 / 59.4 = 1/6 ≈ 16.7%!',
      'Sequential Bayes Updating: After one positive test yields posterior p′, use p′ as the NEW prior for an independent second test.',
    ],
    shortcuts: [
      {
        title: 'Equal-Prior Cancellation Trick',
        technique: 'When boxes/coins/factories are picked uniformly at random (P(Bᵢ) = 1/n), skip writing 1/n completely and compute Likelihood_k / ∑ Likelihood_i!',
        latex: 'P(B_i) = \\frac{1}{n} \\implies P(B_k \\mid A) = \\frac{P(A \\mid B_k)}{\\sum_{i=1}^n P(A \\mid B_i)}',
      },
      {
        title: 'Natural Frequency Decimal Eraser',
        technique: 'In medical testing with decimal percentages (0.5%, 98%, 4%), scale immediately to N = 10,000 people to convert all calculations into clean integers!',
      },
    ],
    microExamples: [
      {
        prompt: 'A disease affects 1% of a population. A test has 99% sensitivity P(+|D) and 5% false positive rate P(+|Dᶜ). Find P(D | +).',
        steps: [
          'Using N = 10,000 people: 100 have disease D, 9,900 are healthy Dᶜ.',
          'True Positives (D ∩ +) = 99% of 100 = 99.',
          'False Positives (Dᶜ ∩ +) = 5% of 9,900 = 495.',
          'Total Positives = 99 + 495 = 594 ⇒ P(D | +) = 99 / 594 = 1 / 6 ≈ 16.67%.',
        ],
        takeaway: 'Despite a 99% accurate test, 5 out of 6 positive results are false positives due to the low 1% base rate!',
      },
    ],
    traps: [
      {
        id: 'm13-trap-01',
        trap: 'Assuming P(Disease | +) equals Test Sensitivity P(+ | Disease) = 99%.',
        whyWrong: 'Ignores both the disease base rate P(D) and the false positive rate P(+ | Dᶜ) on the huge healthy majority.',
        correction: 'Always compute Bayes posterior P(D | +) including the false-positive denominator.',
      },
      {
        id: 'm13-trap-02',
        trap: 'Dropping prior weights P(Bᵢ) when causes are NOT equally likely.',
        whyWrong: 'Only uniform priors cancel; unequal machine shares (60% vs 40%) shift posterior strongly.',
        correction: 'Multiply every likelihood P(A | Bᵢ) by its exact prior P(Bᵢ).',
      },
    ],
    rapidRecall: [
      'Bayes: P(Bₖ | A) = P(Bₖ)P(A|Bₖ) / ∑ P(Bᵢ)P(A|Bᵢ); always ∑ P(Bₖ | A) = 1',
      'Equal priors P(Bᵢ) = 1/n cancel out: P(Bₖ | A) = P(A|Bₖ) / ∑ P(A|Bᵢ)',
      'Base-rate fallacy: rare prior makes most positives false positives unless false positive ≈ 0',
      'Odds form: Posterior Odds = Prior Odds × [P(E|H) / P(E|Hᶜ)]',
      'LPP Corner-Point: bounded extrema sit at vertices; check open half-plane ax+by > M if unbounded!',
    ],
  },
];
