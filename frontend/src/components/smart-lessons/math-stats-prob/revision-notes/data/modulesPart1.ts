import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── Module 01: Introduction to Measures of Dispersion ───────────────────────
  {
    id: 'm01-dispersion',
    number: 1,
    title: 'Introduction to Measures of Dispersion',
    shortTitle: 'Dispersion',
    priority: 'High',
    category: 'Part A · Statistics',
    estimatedMinutes: 11,
    conceptSnapshot:
      'Measures of central tendency (mean x̄, median M, mode) collapse an entire dataset to a single representative value, concealing how tightly or wildly observations cluster around that center. Dispersion quantifies scatter, spread, and reliability. Because raw signed deviations from the arithmetic mean ALWAYS cancel identically to zero (∑(xᵢ − x̄) = 0), every genuine dispersion metric must neutralize signs—either via extreme bounds (Range), absolute magnitudes (Mean Deviation), or squaring (Variance & Standard Deviation).',
    definitions: [
      {
        term: 'Arithmetic Mean',
        symbol: '\\bar{x} = \\frac{1}{n} \\sum_{i=1}^n x_i',
        definition:
          'Balance center of the dataset; uniquely satisfies the zero-sum signed deviation balance identity.',
      },
      {
        term: 'Median (Positional Center)',
        symbol: 'M',
        definition:
          'Middle order statistic after sorting values ascending: the ((n+1)/2)-th term for odd n, or average of the (n/2)-th and (n/2 + 1)-th terms for even n. Robust to extreme outliers.',
      },
      {
        term: 'Range',
        symbol: 'R = x_{\\max} - x_{\\min}',
        definition:
          'Simplest absolute measure of spread equal to the difference between largest and smallest observations. Uses only two points and ignores internal clustering.',
      },
      {
        term: 'Signed Deviation Balance',
        symbol: '\\sum_{i=1}^n (x_i - \\bar{x}) = 0',
        definition:
          'Fundamental algebraic identity proving why raw deviations from the mean cannot measure spread: positive and negative excesses always cancel identically.',
      },
    ],
    formulas: [
      {
        id: 'stat-mean-formula',
        title: 'Arithmetic Mean (Ungrouped & Frequency Weighted)',
        latex: '\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i, \\qquad \\bar{x} = \\frac{1}{N}\\sum_{i=1}^k f_i x_i \\quad \\left(N = \\sum f_i\\right)',
        meaning: 'First raw moment; linear center of mass of the distribution.',
        commonMistake: 'Dividing by k (number of distinct classes) instead of N = ∑ fᵢ (total frequency).',
      },
      {
        id: 'stat-zero-dev-identity',
        title: 'Zero Sum of Signed Deviations from Mean',
        latex: '\\sum_{i=1}^n (x_i - \\bar{x}) = \\sum_{i=1}^n x_i - n\\bar{x} = 0',
        meaning: 'Holds identically for EVERY finite real dataset regardless of spread or skewness.',
        commonMistake: 'Thinking a zero sum of deviations implies zero dispersion in the data.',
      },
      {
        id: 'stat-range-formula',
        title: 'Range & Coefficient of Range',
        latex: 'R = x_{\\max} - x_{\\min}, \\qquad \\text{Coeff. of Range} = \\frac{x_{\\max} - x_{\\min}}{x_{\\max} + x_{\\min}}',
        condition: 'x_{\\max} + x_{\\min} \\neq 0',
        meaning: 'Range depends only on extreme boundaries; adding interior points never changes R.',
      },
    ],
    visualKey: 'dispersion-overview-lab',
    visualCaption:
      'Compare two datasets sharing the exact same mean and median on an aligned coordinate scale to watch signed deviations balance to zero while spread explodes.',
    propertiesAndPatterns: [
      'Identical mean and median do NOT imply identical distributions: [4, 5, 5, 6] and [0, 5, 5, 10] share x̄ = 5 and M = 5, yet standard deviation jumps from 0.71 to 3.54.',
      'All measures of dispersion (Range, MD, Variance, SD) are strictly ≥ 0, attaining 0 if and only if all observations are identical (x₁ = x₂ = … = xₙ).',
      'Shift Invariance: Adding a constant b to every observation leaves Range, Mean Deviation, Variance, and SD completely unchanged.',
      'Outlier Sensitivity: Adding one extreme outlier alters Range immediately and shifts Mean and SD strongly, whereas Median remains stable.',
    ],
    comparisonTables: [
      {
        title: 'Quick Comparison of Measures of Dispersion',
        headers: ['Measure', 'Uses All Data?', 'Outlier Sensitivity', 'Origin Shift (+b)', 'Algebraic Tractability'],
        rows: [
          { cells: ['Range (R)', 'No (only extremes)', 'Extreme', 'Unchanged', 'Poor'] },
          { cells: ['Mean Deviation (MD)', 'Yes', 'Moderate', 'Unchanged', 'Non-differentiable at |x−a|=0'] },
          { cells: ['Variance (σ²) / SD (σ)', 'Yes', 'High (squared)', 'Unchanged', 'Excellent (pooled & linear rules)'] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Zero-Sum Missing Observation Trick',
        technique: 'If n − 1 deviations from the mean are known, the missing deviation is minus the sum of the rest because ∑(xᵢ − x̄) = 0.',
        latex: 'd_n = -\\sum_{i=1}^{n-1} d_i',
      },
      {
        title: 'Symmetric Dataset Center Shortcut',
        technique: 'For any evenly spaced arithmetic progression a, a+d, …, a+(n−1)d, Mean = Median = (first + last)/2 immediately.',
        latex: '\\bar{x} = M = \\frac{x_{\\min} + x_{\\max}}{2}',
      },
    ],
    microExamples: [
      {
        prompt: 'Dataset A = [10, 12, 14, 16, 18] and Dataset B = [2, 8, 14, 20, 26]. Compare their Mean, Median, and Range.',
        steps: [
          'Both datasets are symmetric around 14 with n = 5, so Mean_A = Mean_B = 14 and Median_A = Median_B = 14.',
          'Range_A = 18 − 10 = 8, whereas Range_B = 26 − 2 = 24.',
          'Signed deviations from 14: A has (−4, −2, 0, +2, +4) summing to 0; B has (−12, −6, 0, +6, +12) summing to 0.',
        ],
        takeaway: 'Central tendency cannot distinguish spread; B has 3× the dispersion of A despite identical Mean and Median.',
      },
    ],
    traps: [
      {
        id: 'm01-trap-01',
        trap: 'Reporting ∑(xᵢ − x̄) as a measure of total deviation.',
        whyWrong: 'Positive and negative deviations cancel identically to 0 for every dataset.',
        correction: 'Always take absolute values |xᵢ − x̄| or squares (xᵢ − x̄)² before summing.',
        latex: '\\sum_{i=1}^n (x_i - \\bar{x}) \\equiv 0',
      },
      {
        id: 'm01-trap-02',
        trap: 'Changing Range when a constant b is added to every observation.',
        whyWrong: '(x_max + b) − (x_min + b) = x_max − x_min.',
        correction: 'Range is strictly invariant under origin shift (+b); it only scales by |a| under yᵢ = axᵢ + b.',
      },
    ],
    rapidRecall: [
      'Mean and Median measure center; Range, MD, Variance, SD measure spread',
      '∑(xᵢ − x̄) = 0 ALWAYS; never use signed sum as dispersion',
      'Range R = x_max − x_min ignores all interior observations',
      'All dispersion measures ≥ 0; equal to 0 ⇔ all xᵢ are equal',
      'Adding constant b shifts Mean/Median by +b, leaves R, MD, σ unchanged',
    ],
  },

  // ── Module 02: Mean Deviation of Grouped & Ungrouped Data ──────────────────
  {
    id: 'm02-mean-deviation',
    number: 2,
    title: 'Mean Deviation of Grouped and Ungrouped Data',
    shortTitle: 'Mean Deviation',
    priority: 'High',
    category: 'Part A · Statistics',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Mean Deviation (MD) about a chosen center a averages the absolute distances |xᵢ − a| across all N observations. It directly preserves the original unit of measurement and is less distorted by extreme outliers than variance. Crucially, the objective function F(a) = (1/n)∑|xᵢ − a| is convex and piecewise linear, attaining its unique global minimum when the pivot a equals the Median M—a classic IISER IAT conceptual theorem.',
    definitions: [
      {
        term: 'Mean Deviation about Mean',
        symbol: '\\text{MD}(\\bar{x}) = \\frac{1}{N} \\sum_{i=1}^k f_i |x_i - \\bar{x}|',
        definition:
          'Weighted average absolute distance of observations (or class marks xᵢ in grouped data) from the arithmetic mean x̄.',
      },
      {
        term: 'Mean Deviation about Median',
        symbol: '\\text{MD}(M) = \\frac{1}{N} \\sum_{i=1}^k f_i |x_i - M|',
        definition:
          'Weighted average absolute distance from the median M; mathematically minimal among all possible choices of center a ∈ ℝ.',
      },
      {
        term: 'Continuous Grouped Median',
        symbol: 'M = l + \\left(\\frac{\\frac{N}{2} - F}{f}\\right) h',
        definition:
          'Interpolated median inside the median class [l, l+h], where F is cumulative frequency preceding the median class and f is median class frequency.',
      },
      {
        term: 'Median Minimization Property',
        symbol: '\\min_{a \\in \\mathbb{R}} \\sum_{i=1}^n |x_i - a| \\text{ occurs at } a = M',
        definition:
          'Shifting a left or right of the median moves more points farther away than closer, strictly increasing the sum of absolute deviations.',
      },
    ],
    formulas: [
      {
        id: 'stat-md-ungrouped',
        title: 'Mean Deviation for Ungrouped Data',
        latex: '\\text{MD}(a) = \\frac{1}{n} \\sum_{i=1}^n |x_i - a| \\quad (a = \\bar{x} \\text{ or } M)',
        meaning: 'Average L₁ distance from pivot a; same unit as observations xᵢ.',
      },
      {
        id: 'stat-md-grouped',
        title: 'Mean Deviation for Discrete / Grouped Frequency Table',
        latex: '\\text{MD}(a) = \\frac{1}{N} \\sum_{i=1}^k f_i |x_i - a|, \\qquad N = \\sum_{i=1}^k f_i',
        meaning: 'For continuous intervals, xᵢ is the class midpoint (lower + upper)/2.',
        commonMistake: 'Forgetting to multiply |xᵢ − a| by its frequency fᵢ before summing.',
      },
      {
        id: 'stat-md-min-ineq',
        title: 'Median Optimality Inequality',
        latex: '\\text{MD}(M) \\le \\text{MD}(a) \\quad \\forall a \\in \\mathbb{R}, \\qquad \\text{specifically } \\text{MD}(M) \\le \\text{MD}(\\bar{x})',
        meaning: 'Equality holds when x̄ = M (e.g., symmetric distributions) or between duplicate middle elements for even n.',
      },
      {
        id: 'stat-md-affine',
        title: 'Affine Transformation of Mean Deviation',
        latex: 'y_i = ax_i + b \\implies \\text{MD}_y = |a|\\,\\text{MD}_x',
        meaning: 'Origin shift b vanishes inside |(axᵢ+b) − (a·ā+b)| = |a||xᵢ−ā|; scaling multiplies MD by |a|.',
      },
    ],
    visualKey: 'mean-deviation-median-lab',
    visualCaption:
      'Drag pivot a across the number line to trace the convex V-shaped objective curve MD(a) and watch it hit its lowest vertex right at the Median M.',
    propertiesAndPatterns: [
      'Sum of absolute deviations ∑|xᵢ − a| is minimized at a = Median M, whereas sum of squared deviations ∑(xᵢ − a)² is minimized at a = Mean x̄.',
      'For any even-sized sorted dataset where the two middle values differ (x_{n/2} < x_{n/2+1}), ∑|xᵢ − a| attains the exact same minimum at EVERY point in the closed interval [x_{n/2}, x_{n/2+1}].',
      'Standard ordering: for typical unimodal data, MD(M) ≤ MD(x̄) ≤ σ (mean deviation never exceeds standard deviation by Cauchy–Schwarz / Jensen inequality!).',
      'In continuous grouped tables, replacing an interval by its class mark assumes uniform or midpoint concentration within each bin.',
    ],
    shortcuts: [
      {
        title: '2-Point / Symmetric MD Instant Check',
        technique: 'For any two numbers {u, v} (or symmetric n/2 copies of u and n/2 copies of v), both Mean and Median equal (u+v)/2, and MD = |u − v|/2.',
        latex: '\\text{MD}(\\{u, v\\}) = \\frac{|u - v|}{2}',
      },
      {
        title: 'Mean vs Median Minimum Selector',
        technique: 'Read the exponent in the question carefully: power 1 (|x − a|) ⇒ Median; power 2 ((x − a)²) ⇒ Arithmetic Mean.',
      },
    ],
    microExamples: [
      {
        prompt: 'For the skewed dataset [1, 2, 3, 7, 17], verify that MD(Median) < MD(Mean).',
        steps: [
          'Sorted values: 1, 2, 3, 7, 17 (n = 5). Median M = 3rd value = 3.',
          'Mean x̄ = (1 + 2 + 3 + 7 + 17) / 5 = 30 / 5 = 6.',
          'MD(M) = (|1−3| + |2−3| + |3−3| + |7−3| + |17−3|) / 5 = (2 + 1 + 0 + 4 + 14)/5 = 21/5 = 4.2.',
          'MD(x̄) = (|1−6| + |2−6| + |3−6| + |7−6| + |17−6|) / 5 = (5 + 4 + 3 + 1 + 11)/5 = 24/5 = 4.8.',
        ],
        takeaway: '4.2 < 4.8 strictly confirms MD(M) < MD(x̄) whenever the data is asymmetric and M ≠ x̄.',
      },
    ],
    traps: [
      {
        id: 'm02-trap-01',
        trap: 'Claiming ∑|xᵢ − a| is minimized at the Arithmetic Mean x̄.',
        whyWrong: 'x̄ minimizes squared deviations ∑(xᵢ − a)², NOT absolute deviations.',
        correction: 'Absolute deviation sum is ALWAYS minimized at the Median M.',
        latex: '\\arg\\min_a \\sum |x_i - a| = M, \\qquad \\arg\\min_a \\sum (x_i - a)^2 = \\bar{x}',
      },
      {
        id: 'm02-trap-02',
        trap: 'Computing Median without sorting the observations first.',
        whyWrong: 'Unsorted middle index picks a random point, breaking both M and MD(M).',
        correction: 'Always sort ascending before finding M or cumulative frequencies F.',
      },
    ],
    rapidRecall: [
      '∑|xᵢ − a| is minimized at a = Median; ∑(xᵢ − a)² is minimized at a = Mean',
      'MD(M) ≤ MD(x̄) ≤ σ always holds (Cauchy–Schwarz inequality)',
      'If yᵢ = axᵢ + b, then MD_y = |a|·MD_x (shift b has zero effect)',
      'Always sort data before finding Median; multiply by fᵢ in frequency tables',
    ],
  },

  // ── Module 03: Variance and Standard Deviation of Ungrouped Data ───────────
  {
    id: 'm03-variance-sd',
    number: 3,
    title: 'Variance and Standard Deviation of Ungrouped Data',
    shortTitle: 'Variance & SD',
    priority: 'Very High',
    category: 'Part A · Statistics',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Variance σ² averages the squared deviations (xᵢ − x̄)² from the mean, and Standard Deviation σ = +√σ² restores the original data units. Squaring makes variance smooth, strictly non-negative, and algebraically supercharged: it obeys exact affine scaling (σ²_{ax+b} = a²σ²_x), yields closed-form formulas for natural numbers (n²−1)/12, and enables exact pooled variance formulas when combining multiple groups.',
    definitions: [
      {
        term: 'Population Variance',
        symbol: '\\sigma^2 = \\frac{1}{n} \\sum_{i=1}^n (x_i - \\bar{x})^2',
        definition:
          'Mean of squared deviations from the arithmetic mean; unit is (data unit)².',
      },
      {
        term: 'Standard Deviation',
        symbol: '\\sigma = +\\sqrt{\\sigma^2} \\ge 0',
        definition:
          'Principal (non-negative) square root of variance; matches original unit of observations and never takes negative values.',
      },
      {
        term: 'Root-Mean-Square Identity',
        symbol: '\\sigma^2 = \\overline{x^2} - (\\bar{x})^2',
        definition:
          'Shortcut identity equating variance to the mean of squares minus the square of the mean.',
      },
      {
        term: 'Combined (Pooled) Variance',
        symbol: '\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}',
        definition:
          'Exact variance of two merged datasets of sizes n₁, n₂ with group means x̄₁, x̄₂, pooled mean x̄, and offsets d₁ = x̄₁ − x̄, d₂ = x̄₂ − x̄.',
      },
    ],
    formulas: [
      {
        id: 'stat-var-shortcut',
        title: 'Computational Shortcut Formula for Variance',
        latex: '\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^n x_i^2 - (\\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^n x_i^2 - \\left(\\frac{1}{n}\\sum_{i=1}^n x_i\\right)^2',
        meaning: 'Fastest formula when ∑xᵢ and ∑xᵢ² are supplied directly in exam problems.',
        commonMistake: 'Forgetting to square x̄ in the subtracted term (writing − x̄ instead of − x̄²).',
      },
      {
        id: 'stat-var-affine',
        title: 'Change of Origin & Scale (yᵢ = axᵢ + b)',
        latex: '\\bar{y} = a\\bar{x} + b, \\qquad \\sigma_y^2 = a^2 \\sigma_x^2, \\qquad \\sigma_y = |a|\\sigma_x',
        meaning: 'Adding b shifts the center only; multiplying by a scales variance by a² and SD by |a|.',
        commonMistake: 'Scaling variance by a instead of a², or reporting negative SD when a < 0.',
      },
      {
        id: 'stat-var-natural',
        title: 'Variance of First n Natural Numbers (1, 2, …, n)',
        latex: '\\bar{x} = \\frac{n + 1}{2}, \\qquad \\sigma^2 = \\frac{n^2 - 1}{12}, \\qquad \\sigma = \\sqrt{\\frac{n^2 - 1}{12}}',
        condition: 'n \\in \\mathbb{Z}^+',
        meaning: 'Derived from ∑k = n(n+1)/2 and ∑k² = n(n+1)(2n+1)/6. Immediately gives AP variance d²(n²−1)/12!',
        commonMistake: 'Misremembering numerator as n² instead of n² − 1 (fails at n = 1 where σ² must be 0).',
      },
      {
        id: 'stat-var-ap',
        title: 'Variance of Any n-Term Arithmetic Progression (common diff d)',
        latex: '\\sigma^2 = \\frac{d^2(n^2 - 1)}{12}, \\qquad \\sigma = |d|\\sqrt{\\frac{n^2 - 1}{12}}',
        meaning: 'Follows instantly because AP term a + (k−1)d is an affine transform of k ∈ {1, …, n} with scale d.',
      },
      {
        id: 'stat-var-combined',
        title: 'Combined Variance of Two Merged Series',
        latex: '\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1+n_2}, \\qquad \\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}, \\quad d_k = \\bar{x}_k - \\bar{x}',
        meaning: 'Combines within-group variance and between-group mean separation d₁², d₂².',
        commonMistake: 'Taking simple weighted average (n₁σ₁² + n₂σ₂²)/(n₁ + n₂) when x̄₁ ≠ x̄₂.',
      },
    ],
    visualKey: 'variance-scale-shift-lab',
    visualCaption:
      'Adjust scale multiplier a and shift b in real time to observe y = ax + b preserving spread under shift (+b) while scaling σ by |a| and σ² by a².',
    propertiesAndPatterns: [
      'Mean Minimization Theorem: ∑(xᵢ − a)² = ∑(xᵢ − x̄)² + n(x̄ − a)², which is strictly minimized at a = x̄.',
      'For any non-negative sequence, replacing a single observation xₖ with xₖ′ modifies ∑x and ∑x² linearly—making "wrongly read observation corrected" problems 2-line algebra.',
      'For any AP of odd or even integers (e.g. 1, 3, 5, …, 2n−1 or 2, 4, …, 2n), d = 2 ⇒ σ² = 4·(n²−1)/12 = (n²−1)/3.',
      'Cauchy–Schwarz / Variance Bound: on any bounded dataset xᵢ ∈ [m, M], Popoviciu inequality guarantees σ² ≤ (M − m)² / 4.',
    ],
    shortcuts: [
      {
        title: 'First n Odd / Even Integers Variance',
        technique: 'Both {1, 3, …, 2n−1} and {2, 4, …, 2n} are APs with common difference d = 2, so both share identical variance!',
        latex: '\\sigma^2 = \\frac{2^2(n^2 - 1)}{12} = \\frac{n^2 - 1}{3}',
      },
      {
        title: 'Equal-Size Combined Variance Shortcut (n₁ = n₂)',
        technique: 'When two groups have equal sizes n₁ = n₂, d₁² = d₂² = ((x̄₁ − x̄₂)/2)², collapsing pooled variance to one step:',
        latex: '\\sigma^2 = \\frac{\\sigma_1^2 + \\sigma_2^2}{2} + \\frac{(\\bar{x}_1 - \\bar{x}_2)^2}{4}',
      },
    ],
    microExamples: [
      {
        prompt: 'If a dataset has x̄ = 20 and σ = 4, find the mean, SD, and variance of yᵢ = −3xᵢ + 5.',
        steps: [
          'Transformed mean: ȳ = −3(20) + 5 = −55.',
          'Transformed SD: σ_y = |−3| · σ_x = 3 × 4 = 12 (NOT −12!).',
          'Transformed variance: σ_y² = (−3)² · σ_x² = 9 × 16 = 144.',
        ],
        takeaway: 'Origin shift (+5) leaves SD and variance untouched; negative scaling (−3) flips sign only in the mean, never in SD.',
      },
      {
        prompt: 'Mean and variance of 5 observations are 4 and 5.2. Three observations are 1, 2, 6. Find the other two.',
        steps: [
          '∑xᵢ = 5 × 4 = 20 ⇒ 1 + 2 + 6 + a + b = 20 ⇒ a + b = 11.',
          'σ² = (∑xᵢ²)/5 − 4² = 5.2 ⇒ ∑xᵢ² = 5(21.2) = 106.',
          '1² + 2² + 6² + a² + b² = 106 ⇒ 41 + a² + b² = 106 ⇒ a² + b² = 65.',
          'Solving a + b = 11 and a² + b² = 65 gives ab = (121 − 65)/2 = 28 ⇒ {a, b} = {4, 7}.',
        ],
        takeaway: 'Always translate Mean and Variance immediately into ∑xᵢ and ∑xᵢ² equations.',
      },
    ],
    traps: [
      {
        id: 'm03-trap-01',
        trap: 'Reporting σ_y = a · σ_x when a < 0 (giving a negative standard deviation).',
        whyWrong: 'Standard deviation is the principal non-negative square root +√σ² ≥ 0.',
        correction: 'Always take absolute value: σ_y = |a| σ_x.',
        latex: '\\sigma_{ax+b} = |a|\\,\\sigma_x \\ge 0',
      },
      {
        id: 'm03-trap-02',
        trap: 'Adding +b to variance when every data point increases by +b.',
        whyWrong: 'Every point shifts together, so (xᵢ + b) − (x̄ + b) = xᵢ − x̄ identically.',
        correction: 'Variance and SD are 100% invariant under constant shifts.',
      },
      {
        id: 'm03-trap-03',
        trap: 'Using (n₁σ₁² + n₂σ₂²)/(n₁ + n₂) for combined variance when x̄₁ ≠ x̄₂.',
        whyWrong: 'Omits the inter-group dispersion term n₁d₁² + n₂d₂².',
        correction: 'Always add d_k² = (x̄_k − x̄)² inside each group weight.',
      },
    ],
    rapidRecall: [
      'σ² = (1/n)∑xᵢ² − (x̄)² and σ = +√σ² ≥ 0',
      'First n naturals: σ² = (n² − 1)/12; AP diff d: σ² = d²(n² − 1)/12',
      'y = ax + b ⇒ ȳ = ax̄ + b, σ_y = |a|σ_x, σ_y² = a²σ_x²',
      'Combined variance: [n₁(σ₁²+d₁²) + n₂(σ₂²+d₂²)] / (n₁+n₂)',
      'Variance = 0 ⇔ all data values are identical',
    ],
  },

  // ── Module 04: Variance & SD of Grouped Data + CV ──────────────────────────
  {
    id: 'm04-grouped-data',
    number: 4,
    title: 'Variance and Standard Deviation of Grouped Data',
    shortTitle: 'Grouped Data',
    priority: 'High',
    category: 'Part A · Statistics',
    estimatedMinutes: 14,
    conceptSnapshot:
      'For large discrete or continuous grouped frequency distributions, exact raw values inside each interval [Lᵢ, Uᵢ] are summarized by class marks xᵢ = (Lᵢ + Uᵢ)/2 weighted by frequency fᵢ (N = ∑fᵢ). To eliminate huge arithmetic squares, we shift origin to an Assumed Mean A (dᵢ = xᵢ − A) and scale by class width h (uᵢ = (xᵢ − A)/h). Because standard deviation scales by |h| and variance scales by h², forgetting the factor h² at the final step is the #1 grouped-data exam error. Finally, the Coefficient of Variation (CV = (σ/|x̄|) × 100%) normalizes spread into a unitless percentage for consistency comparisons.',
    definitions: [
      {
        term: 'Class Mark (Midpoint)',
        symbol: 'x_i = \\frac{L_i + U_i}{2}',
        definition:
          'Representative center of continuous interval [Lᵢ, Uᵢ]. Must use continuous boundaries (subtract/add 0.5 for inclusive integer classes, though midpoint itself is unchanged!).',
      },
      {
        term: 'Step-Deviation Variable',
        symbol: 'u_i = \\frac{x_i - A}{h}',
        definition:
          'Affine rescaling of class marks by assumed mean A and positive class step h > 0 to shrink calculations to small integers {−2, −1, 0, +1, +2}.',
      },
      {
        term: 'Frequency Density',
        symbol: 'D_i = \\frac{f_i}{U_i - L_i}',
        definition:
          'Histogram bar height ensuring rectangle area (width × height) equals class frequency fᵢ even when class widths vary.',
      },
      {
        term: 'Coefficient of Variation (CV)',
        symbol: '\\text{CV} = \\frac{\\sigma}{|\\bar{x}|} \\times 100\\%',
        definition:
          'Dimensionless relative dispersion metric comparing variability across datasets with different units or scales. Lower CV = MORE consistent.',
        condition: '\\bar{x} \\neq 0',
      },
    ],
    formulas: [
      {
        id: 'stat-grouped-direct',
        title: 'Direct Frequency Variance Formula',
        latex: '\\bar{x} = \\frac{1}{N}\\sum_{i=1}^k f_i x_i, \\qquad \\sigma^2 = \\frac{1}{N}\\sum_{i=1}^k f_i x_i^2 - (\\bar{x})^2',
        meaning: 'Exact discrete/grouped variance using raw class marks xᵢ.',
      },
      {
        id: 'stat-grouped-assumed',
        title: 'Assumed Mean Variance Formula (dᵢ = xᵢ − A)',
        latex: '\\bar{x} = A + \\frac{1}{N}\\sum_{i=1}^k f_i d_i, \\qquad \\sigma^2 = \\frac{1}{N}\\sum_{i=1}^k f_i d_i^2 - \\left(\\frac{1}{N}\\sum_{i=1}^k f_i d_i\\right)^2',
        meaning: 'Origin shift A cancels cleanly inside variance, leaving no correction multiplier.',
      },
      {
        id: 'stat-grouped-stepdev',
        title: 'Step-Deviation Variance Formula (uᵢ = (xᵢ − A)/h)',
        latex: '\\bar{x} = A + h\\left(\\frac{\\sum f_i u_i}{N}\\right), \\qquad \\sigma^2 = h^2 \\left[ \\frac{\\sum f_i u_i^2}{N} - \\left(\\frac{\\sum f_i u_i}{N}\\right)^2 \\right], \\qquad \\sigma = h\\,\\sigma_u',
        condition: 'h > 0',
        meaning: 'Since xᵢ = h uᵢ + A, variance scales by h² and SD scales by h.',
        commonMistake: 'Multiplying σ²_u by h instead of h², or forgetting h completely!',
      },
      {
        id: 'stat-cv-formula',
        title: 'Coefficient of Variation (CV)',
        latex: '\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\% \\quad (\\bar{x} > 0)',
        meaning: 'Higher CV = more dispersed / erratic; Lower CV = more uniform / consistent.',
        commonMistake: 'Interpreting higher CV as higher consistency (backwards!).',
      },
    ],
    visualKey: 'grouped-data-step-dev-lab',
    visualCaption:
      'Adjust class frequencies fᵢ, assumed mean A, and step scale h to verify Direct = Assumed Mean = Step-Deviation variance and compare CV consistency.',
    propertiesAndPatterns: [
      'All three methods (Direct, Assumed Mean, Step-Deviation) yield the EXACT same x̄, σ², and σ for any valid choice of A ∈ ℝ and h > 0.',
      'Even if class intervals have unequal widths (e.g., 0–10, 10–30, 30–40), you can still pick ANY constant convenient h > 0 in step-deviation as long as you compute uᵢ = (xᵢ − A)/h faithfully!',
      'CV is dimensionless and independent of positive scaling (yᵢ = cxᵢ for c > 0 leaves CV unchanged because both σ and x̄ scale by c!), BUT CV changes under origin shift (+b).',
      'If two series share the same arithmetic mean (x̄₁ = x̄₂), comparing CV reduces directly to comparing σ₁ vs σ₂.',
    ],
    shortcuts: [
      {
        title: 'Symmetric Frequency Table Instant Mean & Zero ∑fu',
        technique: 'If class marks are symmetric around the central class mark A and frequencies mirror equally (f₁=f₅, f₂=f₄), pick A = center mark: then ∑fᵢuᵢ = 0 immediately, giving x̄ = A and σ² = h²(∑fᵢuᵢ²)/N!',
        latex: '\\sum f_i u_i = 0 \\implies \\sigma^2 = \\frac{h^2}{N}\\sum f_i u_i^2',
      },
      {
        title: 'Consistent Player / Series Selector',
        technique: 'Compute σ/x̄ for both series (no need to even multiply by 100 if comparing ratios): smaller ratio wins consistency.',
      },
    ],
    microExamples: [
      {
        prompt: 'In a step-deviation table with h = 10, N = 50, A = 25, ∑fᵢuᵢ = 15, and ∑fᵢuᵢ² = 105, find x̄, σ, and CV.',
        steps: [
          'ū = ∑fᵢuᵢ / N = 15 / 50 = 0.3.',
          'x̄ = A + h·ū = 25 + 10(0.3) = 28.',
          'σ_u² = (105/50) − (0.3)² = 2.10 − 0.09 = 2.01.',
          'σ² = h² · σ_u² = 10² × 2.01 = 201 ⇒ σ = √201 ≈ 14.18.',
          'CV = (14.18 / 28) × 100% ≈ 50.6%.',
        ],
        takeaway: 'Keep calculations in small u-units until the very last line, then multiply mean by h and variance by h².',
      },
    ],
    traps: [
      {
        id: 'm04-trap-01',
        trap: 'Writing σ² = h·[∑fᵢuᵢ²/N − (∑fᵢuᵢ/N)²] instead of multiplying by h².',
        whyWrong: 'Variance has squared units, so scale factor h enters as h², whereas SD uses h.',
        correction: 'Multiply σ²_u by h², or compute σ_u = √Var(u) first and then σ = h·σ_u.',
        latex: '\\sigma_x^2 = h^2 \\sigma_u^2, \\qquad \\sigma_x = h\\sigma_u',
      },
      {
        id: 'm04-trap-02',
        trap: 'Concluding that a higher Coefficient of Variation means greater consistency.',
        whyWrong: 'CV = (σ/x̄)×100% measures relative variability, NOT stability.',
        correction: 'Smaller CV = more consistent; Larger CV = more variable/erratic.',
      },
    ],
    rapidRecall: [
      'Class mark xᵢ = (Lower + Upper)/2; N = ∑fᵢ (never divide by class count k)',
      'Step-deviation: x̄ = A + h·ū and σ² = h²[∑fᵢuᵢ²/N − ū²] (don’t drop h²!)',
      'Unequal class widths require Frequency Density = fᵢ / widthᵢ in histograms',
      'CV = (σ / |x̄|) × 100%: unitless; smaller CV = MORE consistent',
      'Positive scaling y = cx (c > 0) leaves CV unchanged; shift +b changes CV',
    ],
  },

  // ── Module 05: Random Experiments, Outcomes & Sample Spaces ────────────────
  {
    id: 'm05-sample-spaces',
    number: 5,
    title: 'Random Experiments, Outcomes and Sample Spaces',
    shortTitle: 'Sample Spaces',
    priority: 'High',
    category: 'Part B · Probability',
    estimatedMinutes: 11,
    conceptSnapshot:
      'Probability begins by specifying a random experiment whose outcomes cannot be predicted with certainty before execution, yet whose complete set of elementary outcomes—the Sample Space S—is fully known. Mastering ordered tuples (6ⁿ for n dice, 2ⁿ for n coins) versus unordered selections (combinations C(n, r)) prevents the single biggest counting blunder in classical probability: building a sample space whose points are not equally likely.',
    definitions: [
      {
        term: 'Random Experiment',
        definition:
          'A repeatable trial with multiple well-defined possible results whose exact outcome on any single run cannot be predicted beforehand.',
      },
      {
        term: 'Sample Point (Elementary Outcome)',
        symbol: '\\omega \\in S',
        definition:
          'Single atomic, indivisible outcome of one execution of the experiment.',
      },
      {
        term: 'Sample Space',
        symbol: 'S',
        definition:
          'Universal set containing all possible elementary outcomes of a random experiment (finite, countably infinite, or uncountable/continuous).',
      },
      {
        term: 'Equally Likely Outcomes',
        symbol: 'P(\\{\\omega_i\\}) = \\frac{1}{n(S)}',
        definition:
          'Symmetry condition where every elementary outcome in a finite sample space S carries identical probability weight.',
      },
    ],
    formulas: [
      {
        id: 'prob-coin-dice-counts',
        title: 'Standard Product Sample Space Cardinalities',
        latex: 'n(S_{n\\text{ coins}}) = 2^n, \\qquad n(S_{n\\text{ dice}}) = 6^n, \\qquad n(S_{\\text{cards}}) = 52',
        meaning: 'Ordered Cartesian product counting treats dice/coins as distinguishable positions.',
        commonMistake: 'Treating unordered coin sums (e.g., {0H, 1H, 2H} = 3 outcomes) as equally likely instead of {HH, HT, TH, TT} = 4 outcomes.',
      },
      {
        id: 'prob-replacement-counts',
        title: 'Ordered vs Unordered Sampling of r from n Objects',
        latex: '\\text{With replacement: } n^r, \\quad \\text{Ordered w/o repl.: } P(n,r) = \\frac{n!}{(n-r)!}, \\quad \\text{Unordered w/o repl.: } \\binom{n}{r} = \\frac{n!}{r!(n-r)!}',
        condition: '0 \\le r \\le n',
        meaning: 'Both ordered P(n,r) and unordered C(n,r) spaces give identical probabilities when numerator and denominator use the SAME convention.',
      },
    ],
    visualKey: 'sample-space-grid-lab',
    visualCaption:
      'Switch between the Two-Dice 6×6 ordered coordinate grid (36 outcomes) and the n-Coin 2ⁿ outcome generator to see exact subsets highlighted.',
    propertiesAndPatterns: [
      'Even when two identical dice or coins are tossed simultaneously, always construct the ORDERED sample space ((i, j) or HT vs TH) to keep all outcomes equally likely!',
      'Standard 52-card deck breakdown: 4 suits (Spades ♠, Hearts ♥, Diamonds ♦, Clubs ♣) × 13 ranks (A, 2–10, J, Q, K); 26 Red + 26 Black; 12 Face Cards (J, Q, K in 4 suits); 4 Aces.',
      'Countably infinite sample space example: tossing a coin until the first Head appears gives S = {H, TH, TTH, TTTH, …}.',
      'Continuous sample space example: picking a random real number x ∈ [0, 1] or random point inside a disk/square (geometric probability uses length/area ratios).',
    ],
    shortcuts: [
      {
        title: 'Two-Dice Sum Count Triangle (1-to-6-to-1)',
        technique: 'For sum s ∈ {2, …, 12} on two fair dice, count n(sum = s) instantly without listing cells:',
        latex: 'n(i + j = s) = 6 - |s - 7| = \\begin{cases} s - 1, & 2 \\le s \\le 7 \\\\ 13 - s, & 7 \\le s \\le 12 \\end{cases}',
      },
      {
        title: 'Exact Consistency Rule',
        technique: 'Never mix ordered numerator with unordered denominator! If denominator is C(52, 2) = 1326, numerator MUST also count unordered pairs.',
      },
    ],
    microExamples: [
      {
        prompt: 'Two fair coins are tossed. Why is P(one Head, one Tail) equal to 1/2 and NOT 1/3?',
        steps: [
          'The naive list {2 Heads, 1 Head + 1 Tail, 2 Tails} has 3 outcomes, which are NOT equally likely.',
          'Ordered sample space S = {HH, HT, TH, TT} has n(S) = 2² = 4 equally likely outcomes.',
          'Event E = {HT, TH} has n(E) = 2 ⇒ P(E) = 2/4 = 1/2.',
        ],
        takeaway: 'Always model identical coins/dice using distinguishable ordered tuples so symmetry holds.',
      },
    ],
    traps: [
      {
        id: 'm05-trap-01',
        trap: 'Assuming two-dice sums {2, 3, …, 12} are equally likely (1/11 each).',
        whyWrong: 'Sum = 2 occurs only once {(1,1)}, while Sum = 7 occurs 6 times {(1,6)…(6,1)}.',
        correction: 'Always count ordered pairs inside the 6×6 = 36 cell sample space.',
        latex: 'P(\\text{Sum}=7) = \\frac{6}{36} = \\frac{1}{6}, \\qquad P(\\text{Sum}=2) = \\frac{1}{36}',
      },
      {
        id: 'm05-trap-02',
        trap: 'Mixing ordered numerator P(n, r) with unordered denominator C(n, r).',
        whyWrong: 'Overcounts favorable cases by r!.',
        correction: 'Keep both numerator and denominator strictly ordered OR both strictly unordered.',
      },
    ],
    rapidRecall: [
      'n coins ⇒ 2ⁿ ordered outcomes; n dice ⇒ 6ⁿ ordered outcomes',
      'Two-dice sum s count: n(i + j = s) = 6 − |s − 7| (max 6 at s = 7)',
      '52 cards: 26 Red/Black, 13 per suit, 12 Face cards (4J, 4Q, 4K), 4 Aces',
      'Always use ordered tuples for identical coins/dice to preserve equal likelihood',
      'Keep numerator & denominator consistently ordered or unordered',
    ],
  },

  // ── Module 06: Events & Set-Theoretic Event Operations ─────────────────────
  {
    id: 'm06-events',
    number: 6,
    title: 'Events and Set-Theoretic Event Operations',
    shortTitle: 'Events',
    priority: 'High',
    category: 'Part B · Probability',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Every event E is mathematically a subset of the sample space S (E ⊆ S). Logical connectives ("and", "or", "not", "only", "neither", "exactly one") translate one-to-one into Boolean set algebra (∩, ∪, ᶜ, \\, △). De Morgan’s Laws provide the indispensable duality bridge for "at least one" and "neither" problems by converting unions into intersections of complements.',
    definitions: [
      {
        term: 'Event (Simple vs Compound)',
        symbol: 'E \\subseteq S',
        definition:
          'Any subset of the sample space S. A simple (elementary) event has cardinality |E| = 1; a compound event has |E| ≥ 2.',
      },
      {
        term: 'Sure Event & Impossible Event',
        symbol: 'S \\text{ (Sure)}, \\quad \\emptyset \\text{ (Impossible)}',
        definition:
          'S always occurs on every trial; ∅ contains zero outcomes and never occurs.',
      },
      {
        term: 'Mutually Exclusive (Disjoint) Events',
        symbol: 'A \\cap B = \\emptyset',
        definition:
          'Events sharing no common outcome; they cannot occur simultaneously in a single trial.',
      },
      {
        term: 'Exhaustive Events',
        symbol: 'A_1 \\cup A_2 \\cup \\dots \\cup A_k = S',
        definition:
          'Collection of events whose union covers the entire sample space S (at least one must occur on every trial).',
      },
    ],
    formulas: [
      {
        id: 'prob-set-ops',
        title: 'Core Boolean Event Translations',
        latex: '\\text{Only } A = A \\setminus B = A \\cap B^c, \\qquad \\text{Exactly One} = A \\triangle B = (A \\cap B^c) \\cup (A^c \\cap B)',
        meaning: 'Partitions A ∪ B into three mutually exclusive atomic slices: (A∩Bᶜ), (A∩B), and (Aᶜ∩B).',
      },
      {
        id: 'prob-demorgan-1',
        title: "De Morgan's Law I (Neither A nor B)",
        latex: '(A \\cup B)^c = A^c \\cap B^c',
        meaning: '"Not (A or B)" is identical to "Not A AND Not B".',
        commonMistake: 'Writing (A ∪ B)ᶜ = Aᶜ ∪ Bᶜ (forgetting to flip ∪ to ∩!).',
      },
      {
        id: 'prob-demorgan-2',
        title: "De Morgan's Law II (Not Both A and B)",
        latex: '(A \\cap B)^c = A^c \\cup B^c',
        meaning: '"Not both A and B" (at most one occurs) equals "Not A OR Not B".',
      },
      {
        id: 'prob-subset-count',
        title: 'Number of Distinct Events on Finite S',
        latex: '|\\mathcal{P}(S)| = 2^{n(S)}',
        meaning: 'Power set cardinality counts all possible events (including ∅ and S).',
      },
    ],
    visualKey: 'set-event-algebra-venn-lab',
    visualCaption:
      'Toggle Boolean event operations across overlapping, disjoint, and exhaustive scenarios to watch Venn regions and sample outcomes update live.',
    propertiesAndPatterns: [
      'Partition of A: A = (A ∩ B) ⊔ (A ∩ Bᶜ), where ⊔ denotes disjoint union—giving P(A) = P(A ∩ B) + P(A ∩ Bᶜ).',
      'Distributive Laws: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) and A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).',
      'Pairwise disjointness vs Exhaustiveness: Two events can be mutually exclusive without being exhaustive (e.g. rolling 1 vs rolling 6 on a die), or exhaustive without being mutually exclusive (e.g. ≤ 4 vs ≥ 3).',
      'Complements of elementary outcomes form a mutually exclusive and exhaustive partition of S.',
    ],
    comparisonTables: [
      {
        title: 'Verbal Phrase → Set Algebra Dictionary',
        headers: ['Verbal Event Description', 'Set Formula', 'Venn Atomic Regions'],
        rows: [
          { cells: ['At least one of A, B', 'A \\cup B', 'Only A + Both + Only B'], isLatexCell: [false, true, false] },
          { cells: ['Both A and B', 'A \\cap B', 'Center overlap'], isLatexCell: [false, true, false] },
          { cells: ['A but not B (Only A)', 'A \\setminus B = A \\cap B^c', 'Left crescent'], isLatexCell: [false, true, false] },
          { cells: ['Neither A nor B', '(A \\cup B)^c = A^c \\cap B^c', 'Outer rectangle'], isLatexCell: [false, true, false] },
          { cells: ['Exactly one of A, B', '(A \\cap B^c) \\cup (A^c \\cap B)', 'Left + Right crescents'], isLatexCell: [false, true, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'De Morgan Flip Rule',
        technique: 'When pushing complement (ᶜ) inside parentheses, negate every event AND flip ∪ ↔ ∩ simultaneously.',
        latex: '\\left(\\bigcup_{i=1}^n A_i\\right)^c = \\bigcap_{i=1}^n A_i^c',
      },
      {
        title: '"At Most One" Instant Translation',
        technique: '"At most one of A, B" means "not both", which is (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ = Neither + Exactly One.',
      },
    ],
    microExamples: [
      {
        prompt: 'On a die roll S = {1,2,3,4,5,6}, let A = {2,4,6} (even) and B = {3,6} (multiple of 3). Find A\\B, A△B, and (A∪B)ᶜ.',
        steps: [
          'A ∩ B = {6}; A ∪ B = {2, 3, 4, 6}.',
          'Only A: A \\ B = {2, 4}.',
          'Exactly One: A △ B = {2, 4} ∪ {3} = {2, 3, 4}.',
          'Neither: (A ∪ B)ᶜ = S \\ {2, 3, 4, 6} = {1, 5} = Aᶜ ∩ Bᶜ.',
        ],
        takeaway: 'Checking De Morgan: Aᶜ = {1,3,5} and Bᶜ = {1,2,4,5}, whose intersection is indeed {1,5}.',
      },
    ],
    traps: [
      {
        id: 'm06-trap-01',
        trap: 'Writing (A ∪ B)ᶜ = Aᶜ ∪ Bᶜ.',
        whyWrong: 'Leaving ∪ unchanged corresponds to (A ∩ B)ᶜ ("not both"), NOT "neither".',
        correction: 'De Morgan always flips union to intersection: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ.',
        latex: '(A \\cup B)^c = A^c \\cap B^c',
      },
      {
        id: 'm06-trap-02',
        trap: 'Thinking Mutually Exclusive implies Exhaustive (or assuming Aᶜ = B automatically).',
        whyWrong: 'Disjoint sets can leave outcomes outside A ∪ B inside S.',
        correction: 'A and B are complements iff BOTH A ∩ B = ∅ AND A ∪ B = S.',
      },
    ],
    rapidRecall: [
      'Events are subsets E ⊆ S; |P(S)| = 2^{n(S)} possible events',
      'De Morgan I: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ ("neither"); De Morgan II: (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ ("not both")',
      'Only A = A ∩ Bᶜ; Exactly one = (A ∩ Bᶜ) ∪ (Aᶜ ∩ B)',
      'Mutually exclusive ⇔ A ∩ B = ∅; Exhaustive ⇔ A₁ ∪ … ∪ Aₖ = S',
    ],
  },
];
