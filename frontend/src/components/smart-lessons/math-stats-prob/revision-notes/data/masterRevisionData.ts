import {
  ConceptTrapItem,
  DecisionTreeNode,
  DispersionTransformRow,
  EventTranslationRow,
  HighYieldArchetype,
} from '../types';

export const DISPERSION_TRANSFORM_MATRIX: DispersionTransformRow[] = [
  {
    measure: 'Arithmetic Mean',
    symbol: '\\bar{x}',
    transformedFormula: '\\bar{y} = a\\bar{x} + b',
    shiftEffectPlusB: 'Shifts by +b',
    scaleEffectTimesA: 'Scales by a (keeps sign)',
    examPitfall: 'Only location measures carry +b; spread measures drop +b.',
  },
  {
    measure: 'Median',
    symbol: 'M',
    transformedFormula: 'M_y = \\begin{cases} aM_x + b, & a \\ge 0 \\\\ aM_x + b, & a < 0 \\end{cases}',
    shiftEffectPlusB: 'Shifts by +b',
    scaleEffectTimesA: 'Scales by a (order reverses if a < 0, middle stays middle)',
    examPitfall: 'Do not replace M_x with |a|M_x; negative a negates the median too.',
  },
  {
    measure: 'Range',
    symbol: 'R = x_{\\max} - x_{\\min}',
    transformedFormula: 'R_y = |a|\\,R_x',
    shiftEffectPlusB: 'Invariant (0 change)',
    scaleEffectTimesA: 'Scales by |a|',
    examPitfall: 'For a < 0, x_max and x_min swap roles so R_y stays positive!',
  },
  {
    measure: 'Mean Deviation (about Mean or Median)',
    symbol: '\\text{MD}',
    transformedFormula: '\\text{MD}_y = |a|\\,\\text{MD}_x',
    shiftEffectPlusB: 'Invariant (0 change)',
    scaleEffectTimesA: 'Scales by |a|',
    examPitfall: 'Absolute brackets drop negative signs on a; MD is never negative.',
  },
  {
    measure: 'Variance',
    symbol: '\\sigma^2',
    transformedFormula: '\\sigma_y^2 = a^2\\,\\sigma_x^2',
    shiftEffectPlusB: 'Invariant (0 change)',
    scaleEffectTimesA: 'Multiplies by a²',
    examPitfall: 'Classic IAT trap: multiplying σ² by a (or |a|) instead of squaring to a²!',
  },
  {
    measure: 'Standard Deviation',
    symbol: '\\sigma = +\\sqrt{\\sigma^2}',
    transformedFormula: '\\sigma_y = |a|\\,\\sigma_x',
    shiftEffectPlusB: 'Invariant (0 change)',
    scaleEffectTimesA: 'Scales by |a|',
    examPitfall: 'Reporting negative SD when a < 0 (e.g., y = −2x + 5 ⇒ σ_y = 2σ_x, NOT −2σ_x).',
  },
  {
    measure: 'Coefficient of Variation',
    symbol: '\\text{CV} = \\frac{\\sigma}{|\\bar{x}|}\\times 100\\%',
    transformedFormula: '\\text{CV}_y = \\frac{|a|\\sigma_x}{|a\\bar{x} + b|}\\times 100\\%',
    shiftEffectPlusB: 'CHANGES when b ≠ 0!',
    scaleEffectTimesA: 'Invariant when b = 0 & a ≠ 0',
    examPitfall: 'CV is scale-invariant ONLY for pure scaling (b = 0); adding +b alters denominator |x̄ + b|!',
  },
];

export const EVENT_LANGUAGE_MATRIX: EventTranslationRow[] = [
  {
    verbalPhrase: 'At least one of A or B',
    setNotation: 'A \\cup B',
    probabilityFormula: 'P(A) + P(B) - P(A \\cap B)',
    vennMeaning: 'Only A + Overlap + Only B',
    canonicalNote: 'If mutually exclusive: P(A)+P(B). If independent: 1 − (1−P(A))(1−P(B)).',
  },
  {
    verbalPhrase: 'Both A and B occur',
    setNotation: 'A \\cap B',
    probabilityFormula: 'P(A)\\,P(B \\mid A)',
    vennMeaning: 'Center intersection lens',
    canonicalNote: 'Equals 0 if disjoint; equals P(A)P(B) if independent.',
  },
  {
    verbalPhrase: 'Only A (A occurs, B does not)',
    setNotation: 'A \\setminus B = A \\cap B^c',
    probabilityFormula: 'P(A) - P(A \\cap B)',
    vennMeaning: 'Left crescent outside B',
    canonicalNote: 'If A, B independent: P(A)(1 − P(B)).',
  },
  {
    verbalPhrase: 'Neither A nor B occurs',
    setNotation: '(A \\cup B)^c = A^c \\cap B^c',
    probabilityFormula: '1 - P(A \\cup B)',
    vennMeaning: 'Exterior of A ∪ B inside S',
    canonicalNote: 'De Morgan I; equals P(Aᶜ)P(Bᶜ) when independent.',
  },
  {
    verbalPhrase: 'Exactly one of A or B',
    setNotation: 'A \\triangle B = (A\\cap B^c) \\cup (A^c\\cap B)',
    probabilityFormula: 'P(A) + P(B) - 2P(A \\cap B)',
    vennMeaning: 'Left crescent + Right crescent',
    canonicalNote: 'Remember factor 2 on P(A ∩ B)!',
  },
  {
    verbalPhrase: 'Not both / At most one of A, B',
    setNotation: '(A \\cap B)^c = A^c \\cup B^c',
    probabilityFormula: '1 - P(A \\cap B)',
    vennMeaning: 'Everything except A ∩ B',
    canonicalNote: 'De Morgan II; equals P(Neither) + P(Exactly One).',
  },
  {
    verbalPhrase: 'Exactly one of A, B, C (3 events)',
    setNotation: '\\bigsqcup_{\\text{cyc}} (A \\cap B^c \\cap C^c)',
    probabilityFormula: '\\sum P(A) - 2\\sum P(A\\cap B) + 3P(A\\cap B\\cap C)',
    vennMeaning: 'Three outer single-petal regions',
    canonicalNote: 'Coefficients (+1, −2, +3) eliminate double/triple overlap cleanly.',
  },
  {
    verbalPhrase: 'At least two of A, B, C',
    setNotation: '(A\\cap B) \\cup (B\\cap C) \\cup (C\\cap A)',
    probabilityFormula: '\\sum P(A\\cap B) - 2P(A\\cap B\\cap C)',
    vennMeaning: 'Three 2-way lenses + center triple',
    canonicalNote: 'Subtract 2·P(ABC), whereas "Exactly two" subtracts 3·P(ABC).',
  },
  {
    verbalPhrase: 'A occurs given B already occurred',
    setNotation: 'A \\mid B \\; (\\text{universe } S \\to B)',
    probabilityFormula: '\\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)}',
    vennMeaning: 'Ratio of overlap slice inside B',
    canonicalNote: 'Strictly asymmetric: P(A | B) ≠ P(B | A) in general.',
  },
];

export const STATS_PROB_DECISION_TREE: DecisionTreeNode[] = [
  {
    id: 'sp-dt-01',
    question: 'Is the question transforming data via y = ax + b or comparing consistency across two units/means?',
    detail: 'Statistics scaling, shift, or dimensionless comparison.',
    recommendation: {
      technique: 'Affine Dispersion & CV Rules',
      formulaLatex: '\\sigma_y = |a|\\sigma_x, \\; \\sigma_y^2 = a^2\\sigma_x^2, \\; \\text{CV} = \\frac{\\sigma}{|\\bar{x}|}\\times 100\\%',
      example: 'Smaller CV = more consistent; +b shift never alters Range, MD, σ, or σ².',
    },
  },
  {
    id: 'sp-dt-02',
    question: 'Are two statistical groups with sizes n₁, n₂ and distinct means x̄₁ ≠ x̄₂ being merged?',
    detail: 'Pooled mean and variance calculation.',
    recommendation: {
      technique: 'Combined (Pooled) Variance Formula',
      formulaLatex: '\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}, \\quad d_k = \\bar{x}_k - \\bar{x}',
      example: 'Never forget d₁², d₂² between-group mean offsets unless x̄₁ = x̄₂.',
    },
  },
  {
    id: 'sp-dt-03',
    question: 'Are you drawing r items simultaneously (order irrelevant) from a finite homogeneous pool?',
    detail: 'Single-stage subset counting over equally likely selections.',
    recommendation: {
      technique: 'Hypergeometric Combinations C(n, r)',
      formulaLatex: 'P = \\frac{\\binom{R}{k}\\binom{B}{r-k}}{\\binom{R+B}{r}}',
      example: 'Drawing 3 cards or 2 balls together from one urn ⇒ combinations in 1 line.',
    },
  },
  {
    id: 'sp-dt-04',
    question: 'Does the experiment proceed in ordered dependent steps (e.g. without replacement or blind transfer)?',
    detail: 'Each stage alters remaining counts or chooses a sub-experiment.',
    recommendation: {
      technique: 'Sequential Probability Tree & Chain Rule',
      formulaLatex: 'P(A_1 \\cap A_2 \\cap \\dots \\cap A_k) = P(A_1)P(A_2 \\mid A_1)\\cdots P(A_k \\mid A_1\\cdots A_{k-1})',
      example: 'Multiply probabilities along branches; sum distinct valid orderings (RB + BR).',
    },
  },
  {
    id: 'sp-dt-05',
    question: 'Do multiple independent actors or repeated trials attempt success ("at least one hits/solves")?',
    detail: 'Independent components or fixed Bernoulli trials.',
    recommendation: {
      technique: 'Independent Complement / Binomial Distribution',
      formulaLatex: 'P(\\ge 1) = 1 - \\prod_{i=1}^n (1 - p_i), \\qquad P(X=k) = \\binom{n}{k}p^k(1-p)^{n-k}',
      example: '1 − q₁q₂q₃ beats adding 7 disjoint sub-cases in 5 seconds.',
    },
  },
  {
    id: 'sp-dt-06',
    question: 'Are you given marginal probabilities P(A), P(B) and asked for min/max overlap or union/exactly-one?',
    detail: 'Set-theoretic probability bounds without assuming independence.',
    recommendation: {
      technique: 'Addition Theorem & Fréchet Bounds',
      formulaLatex: '\\max(0, P(A)+P(B)-1) \\le P(A\\cap B) \\le \\min(P(A), P(B))',
      example: 'P(Only A) = P(A)−P(A∩B); P(Exactly 1) = P(A)+P(B)−2P(A∩B).',
    },
  },
  {
    id: 'sp-dt-07',
    question: 'Are you finding forward probability P(E) of an outcome produced across multiple disjoint causes B₁…Bₙ?',
    detail: 'Multi-stage selection: first pick source/bag Bᵢ, then observe E.',
    recommendation: {
      technique: 'Law of Total Probability',
      formulaLatex: 'P(E) = \\sum_{i=1}^n P(B_i)\\,P(E \\mid B_i)',
      example: 'Transfer 1 ball from Bag I to Bag II, then find P(Red from Bag II).',
    },
  },
  {
    id: 'sp-dt-08',
    question: 'Are you observing the final outcome E and asked backwards: "what is P(it came from cause Bₖ)?"',
    detail: 'Reverse conditional inference (posterior from prior + likelihood).',
    recommendation: {
      technique: "Bayes' Theorem / Natural Frequency Grid",
      formulaLatex: 'P(B_k \\mid E) = \\frac{P(B_k)\\,P(E \\mid B_k)}{\\sum_{i=1}^n P(B_i)\\,P(E \\mid B_i)}',
      example: 'Medical positive test P(Disease | +) or factory defective machine P(M₂ | Defective).',
    },
  },
  {
    id: 'sp-dt-09',
    question: 'Are you optimizing a linear objective Z = ax + by subject to linear inequality constraints (LPP)?',
    detail: 'Linear Programming feasible region and Corner-Point Theorem.',
    recommendation: {
      technique: 'Corner-Point Vertex Test + Unbounded Half-Plane Guard',
      formulaLatex: '\\text{Test } Z(V_k) \\text{ at vertices; if unbounded, verify } \\{ax+by > M\\} \\cap \\mathcal{F} = \\emptyset',
      example: 'If feasible polygon is unbounded, max M exists iff open half-plane ax+by > M avoids feasible region.',
    },
  },
];

export const CONCEPT_TRAPS_MASTER: ConceptTrapItem[] = [
  // ── Traps 01–12: Statistics (Dispersion, Variance, Grouped Data, CV) ──
  {
    id: 'sp-trap-01',
    trap: 'Using raw signed deviation sum ∑(xᵢ − x̄) as a dispersion measure.',
    whyWrong: 'Positive and negative deviations from the arithmetic mean always cancel identically to 0.',
    correction: 'Take absolute values |xᵢ − x̄| (MD) or squares (xᵢ − x̄)² (Variance).',
    latex: '\\sum_{i=1}^n (x_i - \\bar{x}) \\equiv 0',
  },
  {
    id: 'sp-trap-02',
    trap: 'Assuming Mean Deviation is minimized about the Arithmetic Mean x̄.',
    whyWrong: 'Mean minimizes SQUARED deviations ∑(xᵢ − a)²; Median minimizes ABSOLUTE deviations ∑|xᵢ − a|.',
    correction: 'MD(Median) ≤ MD(Mean) always holds.',
    latex: '\\arg\\min_a \\sum |x_i - a| = M',
  },
  {
    id: 'sp-trap-03',
    trap: 'Scaling Variance by a (or |a|) instead of a² under yᵢ = axᵢ + b.',
    whyWrong: 'Variance has squared units: (ay − aȳ)² = a²(xᵢ − x̄)².',
    correction: 'Multiply variance by a², and multiply SD by |a|.',
    latex: '\\sigma_{ax+b}^2 = a^2\\sigma_x^2, \\qquad \\sigma_{ax+b} = |a|\\sigma_x',
  },
  {
    id: 'sp-trap-04',
    trap: 'Reporting a negative Standard Deviation when data is multiplied by a negative scalar (e.g. y = −2x).',
    whyWrong: 'Standard deviation is defined as the positive square root +√σ² ≥ 0.',
    correction: 'Always wrap scalar multiplier in absolute value: σ_y = |a|σ_x = +2σ_x.',
  },
  {
    id: 'sp-trap-05',
    trap: 'Changing Range, MD, Variance, or SD when a constant b is added to every observation.',
    whyWrong: 'Shifting every point by +b moves the center by +b without altering distances between points.',
    correction: 'All dispersion metrics (R, MD, σ, σ²) are 100% invariant under origin shift.',
  },
  {
    id: 'sp-trap-06',
    trap: 'Forgetting to subtract (x̄)² in shortcut variance formula (1/n)∑xᵢ² − (x̄)².',
    whyWrong: '(1/n)∑xᵢ² is the second raw moment (mean square), NOT the variance.',
    correction: 'Subtract (x̄)² (and make sure x̄ is squared!).',
  },
  {
    id: 'sp-trap-07',
    trap: 'Using n² / 12 instead of (n² − 1) / 12 for variance of first n natural numbers.',
    whyWrong: 'At n = 1, {1} has zero spread so σ² must be 0; n²/12 gives 1/12 ≠ 0!',
    correction: 'Variance of {1,…,n} is (n²−1)/12; for any AP with diff d, it is d²(n²−1)/12.',
    latex: '\\sigma^2_{\\{1,\\dots,n\\}} = \\frac{n^2 - 1}{12}',
  },
  {
    id: 'sp-trap-08',
    trap: 'Forgetting factor h² in grouped step-deviation variance σ² = h²[∑fᵢuᵢ²/N − ū²].',
    whyWrong: 'Leaving off h² gives Var(u), not Var(x); multiplying by h instead of h² mixes SD and variance.',
    correction: 'Multiply Var(u) by h² (or multiply √Var(u) by |h| for SD).',
  },
  {
    id: 'sp-trap-09',
    trap: 'Dividing grouped data sums by class count k instead of total frequency N = ∑fᵢ.',
    whyWrong: 'Each class occurs fᵢ times, so total observations is N = ∑fᵢ.',
    correction: 'Always divide ∑fᵢxᵢ and ∑fᵢ(xᵢ − x̄)² by N = ∑fᵢ.',
  },
  {
    id: 'sp-trap-10',
    trap: 'Drawing unequal-width grouped histograms with raw frequency fᵢ as height instead of frequency density fᵢ/wᵢ.',
    whyWrong: 'Histogram perception relies on rectangle AREA; doubling class width without halving height exaggerates that bin 2×.',
    correction: 'Plot rectangle height = Frequency Density = fᵢ / class width.',
  },
  {
    id: 'sp-trap-11',
    trap: 'Calling the dataset with LARGER Coefficient of Variation "more consistent".',
    whyWrong: 'CV = (σ/|x̄|)×100% measures relative spread/volatility.',
    correction: 'Smaller CV = MORE consistent; Larger CV = MORE variable.',
  },
  {
    id: 'sp-trap-12',
    trap: 'Omitting d₁² and d₂² in pooled variance when merging two groups with different means.',
    whyWrong: 'If x̄₁ ≠ x̄₂, separation between the two group means adds extra spread to the combined sample.',
    correction: 'Include n₁d₁² + n₂d₂² where d_k = x̄_k − x̄_pooled.',
    latex: '\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}',
  },

  // ── Traps 13–24: Sample Spaces, Axioms, Addition, Conditional, Independence ──
  {
    id: 'sp-trap-13',
    trap: 'Treating unordered coin counts {0H, 1H, 2H} or dice sums {2,…,12} as equally likely.',
    whyWrong: 'HT and TH are distinct ordered outcomes giving 1H twice the weight of 2H.',
    correction: 'Construct ordered spaces of size 2ⁿ (coins) or 6ⁿ (dice).',
  },
  {
    id: 'sp-trap-14',
    trap: 'Writing De Morgan’s Law as (A ∪ B)ᶜ = Aᶜ ∪ Bᶜ.',
    whyWrong: 'Failing to flip ∪ to ∩ turns "neither" into "at most one".',
    correction: '(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ and (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ.',
  },
  {
    id: 'sp-trap-15',
    trap: 'Converting "Odds in favor 3:5" to P(A) = 3/5.',
    whyWrong: 'Odds 3:5 means 3 favorable vs 5 unfavorable out of 3 + 5 = 8 total parts.',
    correction: 'Odds a:b ⇒ P(A) = a/(a + b) = 3/8.',
  },
  {
    id: 'sp-trap-16',
    trap: 'Subtracting P(A ∩ B) only once when computing P(Exactly one of A, B).',
    whyWrong: 'P(A) + P(B) − P(A ∩ B) gives P(A ∪ B) ("at least one"), keeping the overlap.',
    correction: 'Subtract 2·P(A ∩ B): P(Only A or Only B) = P(A) + P(B) − 2P(A ∩ B).',
  },
  {
    id: 'sp-trap-17',
    trap: 'Choosing P(A ∩ B) outside the Fréchet bounds [max(0, P(A)+P(B)−1), min(P(A), P(B))].',
    whyWrong: 'Makes P(A ∪ B) > 1 or P(Only A) < 0, violating Kolmogorov axioms.',
    correction: 'Always verify Fréchet lower and upper bounds before answering.',
  },
  {
    id: 'sp-trap-18',
    trap: 'Equating Mutually Exclusive (A ∩ B = ∅) with Statistically Independent.',
    whyWrong: 'For positive probabilities, disjointness forces P(A ∩ B) = 0 ≠ P(A)P(B).',
    correction: 'Positive-probability mutually exclusive events are NEVER independent!',
    latex: 'A \\cap B = \\emptyset \\; (P(A),P(B)>0) \\implies P(A\\mid B) = 0 \\neq P(A)',
  },
  {
    id: 'sp-trap-19',
    trap: 'Assuming pairwise independence of A, B, C guarantees mutual independence.',
    whyWrong: 'Bernstein’s 2-coin parity events are pairwise independent yet P(A∩B∩C) = 1/4 ≠ 1/8.',
    correction: 'Check ALL 4 identities, including the triple product P(A∩B∩C) = P(A)P(B)P(C).',
  },
  {
    id: 'sp-trap-20',
    trap: 'Adding probabilities linearly for "at least one success" across independent trials (n·p).',
    whyWrong: 'Overlaps occur and sums easily exceed 1.0.',
    correction: 'Use complement product: P(at least one) = 1 − ∏(1 − pᵢ).',
  },
  {
    id: 'sp-trap-21',
    trap: 'Writing P(A | Bᶜ) = 1 − P(A | B).',
    whyWrong: 'Complements work ONLY on the left of the bar (P(Aᶜ | B) = 1 − P(A | B)), NEVER on the conditioning event!',
    correction: 'Compute P(A | Bᶜ) = [P(A) − P(A ∩ B)] / [1 − P(B)].',
  },
  {
    id: 'sp-trap-22',
    trap: 'Using original universe size n(S) instead of conditioned size n(B) in conditional probability.',
    whyWrong: 'Given B discards all outcomes outside B.',
    correction: 'P(A | B) = n(A ∩ B) / n(B).',
  },
  {
    id: 'sp-trap-23',
    trap: 'Forgetting to decrement pool size when sampling WITHOUT replacement, or omitting reversed orders.',
    whyWrong: 'Sequential draws without replacement change both numerator and denominator; "1R and 1B" includes RB + BR.',
    correction: 'Multiply conditional tree branches and sum every valid ordering.',
  },
  {
    id: 'sp-trap-24',
    trap: 'Accepting a Binomial distribution with Variance ≥ Mean (> 0).',
    whyWrong: 'Binomial Variance = np(1−p) is strictly less than Mean = np whenever 0 < p < 1.',
    correction: 'Reject any Binomial parameter claim having σ² ≥ μ.',
  },

  // ── Traps 25–32: Total Probability, Bayes' Theorem & LPP Corner-Point Traps ──
  {
    id: 'sp-trap-25',
    trap: 'Reversing P(A | B) and P(B | A) in Bayes’ problems (confusing Sensitivity with Posterior).',
    whyWrong: 'P(+ | Disease) ignores base rate P(Disease) and false positives P(+ | Healthy).',
    correction: 'Apply Bayes: P(D | +) = P(D)P(+ | D) / P(+).',
  },
  {
    id: 'sp-trap-26',
    trap: 'Dropping prior weights P(Bᵢ) in Total Probability / Bayes when sources are unequally likely.',
    whyWrong: 'Uniform cancellation applies ONLY when all P(Bᵢ) = 1/n.',
    correction: 'Check ∑ P(Bᵢ) = 1 and weight every likelihood by its exact prior.',
  },
  {
    id: 'sp-trap-27',
    trap: 'Computing P(Disease | +) without including False Positives P(Dᶜ)P(+ | Dᶜ) in denominator.',
    whyWrong: 'Without false positives, the fraction collapses trivially to 1.',
    correction: 'Denominator P(+) MUST sum over EVERY hypothesis in the partition.',
  },
  {
    id: 'sp-trap-28',
    trap: 'Assuming P(A) = 0 implies A = ∅ in continuous sample spaces.',
    whyWrong: 'Picking any exact point x = 0.5 on [0, 1] has geometric length/probability 0 yet is a valid outcome.',
    correction: 'In continuous spaces, P(A) = 0 means zero measure, not logical impossibility.',
  },
  {
    id: 'sp-trap-29',
    trap: 'Writing CV_y = CV_x when a constant b ≠ 0 is added to all observations (y = x + b).',
    whyWrong: 'σ stays constant while |x̄| shifts to |x̄ + b|, reducing or increasing CV!',
    correction: 'CV is shift-dependent and only invariant under pure positive scaling y = cx.',
  },
  {
    id: 'sp-trap-30',
    trap: 'In Linear Programming (LPP), accepting corner-point max M when feasible region is UNBOUNDED.',
    whyWrong: 'On an unbounded region, Z = ax + by might grow to +∞ inside the feasible set even if M is largest among vertices!',
    correction: 'Plot open half-plane ax + by > M; max M exists ONLY if this open half-plane shares NO points with the feasible region.',
    latex: '\\mathcal{F} \\text{ unbounded: max } M \\text{ exists} \\iff \\{(x,y): ax+by > M\\} \\cap \\mathcal{F} = \\emptyset',
  },
  {
    id: 'sp-trap-31',
    trap: 'Testing non-feasible intersection points of LPP boundary lines that violate other constraints.',
    whyWrong: 'Two constraint lines can intersect outside the feasible polygon.',
    correction: 'Substitute every candidate vertex back into ALL inequality constraints (including x ≥ 0, y ≥ 0) before evaluating Z.',
  },
  {
    id: 'sp-trap-32',
    trap: 'Forgetting that if two adjacent corner points give the SAME optimal Z value in LPP, infinitely many optima exist.',
    whyWrong: 'Choosing only one vertex misses multi-correct statements about the entire edge segment.',
    correction: 'Every point on the line segment joining two equal-optimal adjacent vertices achieves the exact same optimal Z!',
  },
];

export const RAPID_RECALL_CHECKLIST: string[] = [
  '∑(xᵢ − x̄) = 0 identically for EVERY dataset; ∑(xᵢ − a)² minimized at a = x̄',
  '∑|xᵢ − a| is minimized at a = Median M ⇒ MD(M) ≤ MD(x̄) ≤ σ',
  'Variance shortcut: σ² = (1/n)∑xᵢ² − (x̄)²; SD σ = +√σ² ≥ 0',
  'Affine rule y = ax + b: ȳ = ax̄ + b, σ_y = |a|σ_x, σ_y² = a²σ_x², MD_y = |a|MD_x',
  'First n natural numbers {1,…,n}: x̄ = (n+1)/2 and σ² = (n² − 1)/12',
  'Any n-term AP with common difference d: σ² = d²(n² − 1)/12',
  'Grouped step-deviation uᵢ = (xᵢ − A)/h: x̄ = A + h·ū, σ² = h²[∑fᵢuᵢ²/N − ū²]',
  'Unequal class width histogram height = Frequency Density = fᵢ / widthᵢ',
  'Combined variance: σ² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)] / (n₁ + n₂)',
  'CV = (σ / |x̄|) × 100%: unitless; SMALLER CV = MORE consistent; changes under +b shift',
  'Two-dice sum s count: n(i + j = s) = 6 − |s − 7| (out of 36 ordered cells)',
  'De Morgan: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ ("neither"); (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ ("not both")',
  'Odds in favor a:b ⇒ P = a/(a+b); Odds against a:b ⇒ P = b/(a+b)',
  'Addition theorem: P(A ∪ B) = P(A) + P(B) − P(A ∩ B); P(A∪B) + P(A∩B) = P(A)+P(B)',
  'P(Only A) = P(A) − P(A∩B); P(Exactly One) = P(A) + P(B) − 2P(A∩B)',
  'Fréchet bounds: max(0, P(A)+P(B)−1) ≤ P(A∩B) ≤ min(P(A), P(B))',
  '3-event Exact counts: Exactly 1 = ∑P(A) − 2∑P(AB) + 3P(ABC); Exactly 2 = ∑P(AB) − 3P(ABC)',
  'Conditional: P(A | B) = P(A∩B)/P(B) = n(A∩B)/n(B); P(Aᶜ|B) = 1 − P(A|B)',
  'Conditioning trap: P(A | Bᶜ) ≠ 1 − P(A | B) and P(A | B) ≠ P(B | A)',
  'Polya draw symmetry: without replacement blindly, P(k-th draw Red) = P(1st draw Red)',
  'Independence ⇔ P(A∩B) = P(A)P(B) ⇔ P(A|B) = P(A); inherits to (A,Bᶜ), (Aᶜ,Bᶜ)',
  'Positive-prob mutually exclusive events (P(A∩B)=0) are NEVER independent!',
  '3 events mutually independent needs 3 pairwise products AND P(A∩B∩C) = P(A)P(B)P(C)',
  'At least one independent success: P = 1 − ∏(1 − pᵢ)',
  'Binomial X ~ Bin(n, p): μ = np, σ² = np(1−p) < μ strictly whenever 0 < p < 1',
  'Law of Total Probability: P(A) = ∑ P(Bᵢ)P(A | Bᵢ) across disjoint exhaustive partition',
  "Bayes' Theorem: P(Bₖ|A) = P(Bₖ)P(A|Bₖ)/∑P(Bᵢ)P(A|Bᵢ); equal priors 1/n cancel out!",
  'LPP Corner-Point: bounded optimum sits at polygon vertex; check open half-plane if unbounded!',
];

export const HIGH_YIELD_IAT_PATTERNS: HighYieldArchetype[] = [
  {
    title: 'Archetype 1: Pooled Variance of Two Combined Groups',
    description:
      'Merging two cohorts with sizes n₁, n₂, means x̄₁ ≠ x̄₂, and variances σ₁², σ₂² into one combined dataset.',
    technique:
      'Compute pooled mean x̄ first, find offsets d₁ = x̄₁ − x̄ and d₂ = x̄₂ − x̄, then insert d₁² and d₂² inside the weighted variance sum.',
    formula: '\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}',
    frequency: 'Top-tier IISER IAT / JEE Main Statistics calculation.',
  },
  {
    title: 'Archetype 2: Medical Diagnosis & Base-Rate Fallacy (Bayes)',
    description:
      'Computing true posterior P(Disease | +) when test sensitivity and false-positive rates are given alongside rare population prevalence.',
    technique:
      'Convert decimals into integer counts out of N = 1,000 or 10,000 subjects: Posterior = True Positives / (True Positives + False Positives).',
    formula: 'P(D \\mid +) = \\frac{P(D)\\,P(+ \\mid D)}{P(D)\\,P(+ \\mid D) + P(D^c)\\,P(+ \\mid D^c)}',
    frequency: 'Tested relentlessly in conceptual & numerical Probability.',
  },
  {
    title: 'Archetype 3: "At Least One Solves / Hits" Independent Complements',
    description:
      'Multiple solvers or shots act independently with individual success rates p₁, p₂, …, pₙ; find probability of problem solved or exactly one solver.',
    technique:
      'Invert every pᵢ to failure qᵢ = 1 − pᵢ; compute 1 − ∏qᵢ for "at least one", or sum pᵢ∏_{j≠i}qⱼ for "exactly one".',
    formula: 'P(\\text{at least one}) = 1 - \\prod_{i=1}^n (1 - p_i)',
    frequency: 'Guaranteed 4-mark speed question on almost every exam.',
  },
  {
    title: 'Archetype 4: Affine Transformation & Arithmetic Progression Variance',
    description:
      'Finding new mean, SD, variance, or CV after linear rescaling yᵢ = axᵢ + b, or finding variance of evenly spaced integers.',
    technique:
      'Ignore +b completely for spread! Apply σ_y = |a|σ_x, σ_y² = a²σ_x², or AP shortcut d²(n² − 1)/12.',
    formula: 'y_i = ax_i + b \\implies \\sigma_y = |a|\\sigma_x, \\quad \\sigma^2_{\\text{AP}} = \\frac{d^2(n^2-1)}{12}',
    frequency: 'High yield 30-second conceptual killer.',
  },
  {
    title: 'Archetype 5: Sample-Space Shrinking Conditional Probability',
    description:
      'Conditioned dice, card, or family questions ("given sum is 8", "given at least one boy", "given distinct faces").',
    technique:
      'Discard every outcome violating the condition B immediately, count n(B), and count n(A ∩ B) directly inside B.',
    formula: 'P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}',
    frequency: 'Frequent multi-trap conceptual & numerical problem.',
  },
  {
    title: 'Archetype 6: Linear Programming Corner-Point & Unbounded Check',
    description:
      'Maximizing or minimizing Z = ax + by over linear inequality constraints ax + by ≤ c, x ≥ 0, y ≥ 0 (Chapter 14 LPP bridge).',
    technique:
      'Plot feasible region, solve intersecting boundary pairs for ALL feasible vertices Vₖ, evaluate Z(Vₖ); if feasible region is unbounded, verify open half-plane ax + by > M (or < m) does NOT intersect the feasible region!',
    formula: 'Z_{\\text{opt}} \\in \\{Z(V_k) : V_k \\text{ feasible corner vertex}\\}',
    frequency: 'Standard NCERT / IAT Linear Programming 4-mark question.',
  },
];
