import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── Module 06: Infinite Geometric Series, Convergence & Decimals ────────
  {
    id: 'seq-mod-06',
    number: 6,
    title: 'Infinite Geometric Series, Convergence & Recurring Decimals',
    shortTitle: 'Infinite G.P. & Decimals',
    priority: 'Very High',
    category: 'Progressions',
    estimatedMinutes: 15,
    conceptSnapshot:
      'An infinite geometric series a + ar + ar^2 + ... converges to a finite real sum if and only if |r| < 1 (strictly -1 < r < 1). In that domain, lim_{n -> infty} r^n = 0, collapsing S_n to S_infty = a / (1 - r). If |r| >= 1, the series diverges (either to +/- infty or oscillating without limit). Infinite geometric series provide the rigorous analytic foundation for evaluating recurring decimals: pure recurring decimals (e.g., 0.333...) and mixed recurring decimals (e.g., 0.1666...) are converted to rational fractions p/q via the formula (Entire number - Non-repeating part) / (9 for each repeating digit, 0 for each non-repeating digit).',
    definitions: [
      {
        term: 'Infinite Geometric Series',
        symbol: 'S_\\infty = \\sum_{k=0}^\\infty a r^k = a + ar + ar^2 + \\dots',
        definition:
          'The limit of the sequence of partial sums S_n as n approaches infinity: S_infty = lim_{n -> infty} S_n.',
      },
      {
        term: 'Condition of Convergence',
        symbol: '|r| < 1 \\iff -1 < r < 1',
        definition:
          'The necessary and sufficient criterion for the infinite geometric series to converge to a finite real number.',
        condition: '|r| < 1, \\; r \\neq 0',
      },
      {
        term: 'Pure Recurring Decimal',
        symbol: '0.\\overline{a_1 a_2 \\dots a_k}',
        definition:
          'A repeating decimal where the periodic block of digits begins immediately after the decimal point.',
      },
      {
        term: 'Mixed Recurring Decimal',
        symbol: '0.b_1 \\dots b_m \\overline{a_1 \\dots a_k}',
        definition:
          'A recurring decimal where a non-repeating block of m digits precedes the periodic repeating block of k digits.',
      },
    ],
    formulas: [
      {
        id: 'infinite-gp-sum',
        title: 'Sum to Infinity of a G.P.',
        latex: 'S_\\infty = \\frac{a}{1 - r}',
        condition: '|r| < 1',
        meaning: 'First term divided by (1 - common ratio).',
        commonMistake: 'Applying this formula when |r| >= 1 (e.g. 1 + 2 + 4 + ... != 1/(1-2) = -1 in standard real analysis).',
      },
      {
        id: 'pure-recurring-decimal',
        title: 'Pure Recurring Decimal to Fraction',
        latex: '0.\\overline{d_1 d_2 \\dots d_k} = \\frac{d_1 d_2 \\dots d_k}{10^k - 1} = \\frac{d_1 d_2 \\dots d_k}{\\underbrace{99\\dots 9}_{k \\text{ nines}}}',
        meaning: 'The periodic block divided by a string of k nines.',
      },
      {
        id: 'mixed-recurring-decimal',
        title: 'Mixed Recurring Decimal Master Formula',
        latex: '0.a_1 \\dots a_m \\overline{b_1 \\dots b_k} = \\frac{\\text{Entire number after dot} - \\text{Non-repeating part}}{\\underbrace{99\\dots 9}_{k \\text{ nines}} \\underbrace{00\\dots 0}_{m \\text{ zeros}}}',
        meaning: 'General conversion for any mixed recurring decimal to fraction p/q in lowest terms.',
      },
      {
        id: 'infinite-gp-remainder',
        title: 'Remainder after n Terms (Truncation Error)',
        latex: 'R_n = S_\\infty - S_n = \\frac{a r^n}{1 - r}',
        condition: '|r| < 1',
        meaning: 'Measures the error of approximating an infinite series by its nth partial sum.',
      },
    ],
    visualKey: 'infinite-gp-convergence-lab',
    visualCaption:
      'Convergence lab: test ratio r inside and outside (-1, 1), observe partial sum stabilization at a / (1 - r), and use the interactive recurring decimal converter.',
    propertiesAndPatterns: [
      'If |r| >= 1, the series diverges: for r >= 1 it grows unbounded; for r <= -1 it oscillates indefinitely.',
      'Sum of squares of an infinite G.P.: If a + ar + ar^2 + ... = S, then a^2 + a^2 r^2 + a^2 r^4 + ... = a^2 / (1 - r^2) = S^2 * (1 - r) / (1 + r).',
      'If every term of an infinite G.P. is equal to the sum of all subsequent terms, then a_n = sum_{k=n+1}^infty a_k => a r^{n-1} = a r^n / (1 - r) => 1 = r / (1 - r) => r = 1/2.',
      'If a_1 = a and r in (-1, 1), then -|a|/(1-|r|) <= S_infty <= |a|/(1-|r|).',
    ],
    shortcuts: [
      {
        title: 'Term Equals Sum of All Following Terms',
        technique: 'If each term of an infinite G.P. equals the sum of all terms that follow it, the common ratio is always r = 1/2.',
        latex: 'a_n = \\sum_{k=n+1}^\\infty a_k \\implies r = \\frac{1}{2}',
      },
      {
        title: 'Instant Mixed Decimal Conversion',
        technique: 'For 0.23555... (0.23\\bar{5}): subtract non-repeating digits from all digits (235 - 23 = 212), divide by 900 (one 9 for 5, two 0s for 23).',
        latex: '0.23\\overline{5} = \\frac{235 - 23}{900} = \\frac{212}{900} = \\frac{53}{225}',
      },
    ],
    microExamples: [
      {
        prompt: 'Convert the mixed repeating decimal 0.142857142857... and 0.41666... into simplified fractions.',
        steps: [
          'For 0.\\overline{142857}: Pure recurring with 6 digits. Formula: 142857 / 999999.',
          'Divide numerator and denominator by 142857: 142857 / 999999 = 1 / 7.',
          'For 0.41\\overline{6}: Mixed recurring with non-repeating "41" (2 digits) and repeating "6" (1 digit).',
          'Numerator: 416 - 41 = 375. Denominator: one 9 and two 0s = 900.',
          'Fraction: 375 / 900 = (375 / 75) / (900 / 75) = 5 / 12.',
        ],
        takeaway: 'Applying the nines-and-zeros rule eliminates writing out geometric series by hand.',
      },
    ],
    traps: [
      {
        id: 'trap-convergence-interval',
        trap: 'Using S_infty = a / (1 - r) when r = 1 or r = -1.',
        whyWrong: 'For r = 1, the series is a + a + a + ... which diverges. For r = -1, S_n oscillates between a and 0.',
        correction: 'The formula S_infty = a / (1 - r) is valid ONLY when |r| < 1. It has no physical or real meaning for |r| >= 1.',
        latex: '|r| < 1 \\iff -1 < r < 1',
      },
      {
        id: 'trap-recurring-denominator-zeros',
        trap: 'Putting zeros for digits before the decimal point in the denominator.',
        whyWrong: 'The number of zeros in the denominator depends strictly on the non-repeating digits AFTER the decimal point.',
        correction: 'For 2.3\\bar{5}, write as 2 + 0.3\\bar{5} = 2 + (35 - 3)/90 = 2 + 32/90 = 2 + 16/45 = 106/45.',
      },
    ],
    rapidRecall: [
      'S_infty = a / (1 - r) strictly for |r| < 1',
      'If |r| >= 1, the infinite G.P. diverges',
      'Each term = sum of remaining terms => r = 1/2',
      'Pure repeating: digits / 99...9',
      'Mixed repeating: (all - non-repeating) / (99...9 00...0)',
    ],
  },

  // ── Module 07: Arithmetic Mean (A.M.) & Geometric Mean (G.M.) Insertion ──
  {
    id: 'seq-mod-07',
    number: 7,
    title: 'Arithmetic Mean (A.M.) & Geometric Mean (G.M.) Insertion',
    shortTitle: 'Means & n-Mean Insertion',
    priority: 'Very High',
    category: 'Means',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Given two positive numbers a and b, their single Arithmetic Mean is A = (a + b) / 2 and their Geometric Mean is G = sqrt(ab). When n arithmetic means A_1, ..., A_n are inserted between a and b, the total sequence contains n + 2 terms in A.P. with step d = (b - a) / (n + 1). The sum of these n A.M.s is always n times the single mean: sum A_k = n * ((a + b)/2). Similarly, inserting n geometric means G_1, ..., G_n yields a G.P. with ratio r = (b/a)^{1/(n+1)}, and their product is the single mean raised to the nth power: prod G_k = (sqrt(ab))^n. Combining with the Harmonic Mean H = 2ab / (a + b), we have the universal relation G^2 = A * H.',
    definitions: [
      {
        term: 'Single Arithmetic Mean (A.M.)',
        symbol: 'A = \\frac{a + b}{2}',
        definition:
          'The intermediate number between a and b such that a, A, b form an A.P.',
      },
      {
        term: 'Single Geometric Mean (G.M.)',
        symbol: 'G = \\sqrt{ab}',
        definition:
          'The intermediate positive number between positive a and b such that a, G, b form a G.P.',
        condition: 'a > 0, \\; b > 0',
      },
      {
        term: 'Insertion of n Arithmetic Means',
        symbol: 'a, A_1, A_2, \\dots, A_n, b',
        definition:
          'Inserting n numbers between a and b such that the (n + 2) numbers form an A.P. with common difference d = (b - a) / (n + 1).',
      },
      {
        term: 'Insertion of n Geometric Means',
        symbol: 'a, G_1, G_2, \\dots, G_n, b',
        definition:
          'Inserting n positive numbers between positive a and b such that the (n + 2) numbers form a G.P. with common ratio r = (b/a)^{1/(n+1)}.',
        condition: 'a, b > 0',
      },
    ],
    formulas: [
      {
        id: 'am-insertion-diff',
        title: 'Common Difference for n A.M.s Insertion',
        latex: 'd = \\frac{b - a}{n + 1}, \\quad A_k = a + k \\cdot \\frac{b - a}{n + 1}',
        condition: '1 \\le k \\le n',
        meaning: 'Step size when dividing the interval [a, b] into (n + 1) equal subintervals.',
      },
      {
        id: 'am-sum-n-means',
        title: 'Sum of n Inserted Arithmetic Means',
        latex: '\\sum_{k=1}^n A_k = n \\left( \\frac{a + b}{2} \\right) = n \\cdot A',
        meaning: 'The sum of all n inserted arithmetic means is exactly n times the single arithmetic mean.',
      },
      {
        id: 'gm-insertion-ratio',
        title: 'Common Ratio for n G.M.s Insertion',
        latex: 'r = \\left( \\frac{b}{a} \\right)^{\\frac{1}{n + 1}}, \\quad G_k = a r^k = a \\left( \\frac{b}{a} \\right)^{\\frac{k}{n + 1}}',
        condition: '1 \\le k \\le n, \\; a, b > 0',
        meaning: 'Geometric multiplier when dividing the ratio b/a into (n + 1) equal logarithmic steps.',
      },
      {
        id: 'gm-product-n-means',
        title: 'Product of n Inserted Geometric Means',
        latex: '\\prod_{k=1}^n G_k = (\\sqrt{ab})^n = G^n',
        meaning: 'The product of all n inserted geometric means is the single geometric mean raised to the power n.',
      },
      {
        id: 'means-fundamental-relation',
        title: 'Relation Between A.M., G.M., and H.M.',
        latex: 'G^2 = A \\cdot H \\quad \\left( \\text{where } H = \\frac{2ab}{a+b} \\right)',
        condition: 'a, b > 0',
        meaning: 'The geometric mean is always the geometric mean of the arithmetic and harmonic means.',
      },
    ],
    visualKey: 'am-gm-means-insertion-lab',
    visualCaption:
      'Interactive means insertion explorer: compare linear equal-step AM placement against exponential logarithmic GM placement between endpoints a and b.',
    propertiesAndPatterns: [
      'Total terms after inserting n means is ALWAYS n + 2: the endpoints are term 1 (a) and term n + 2 (b).',
      'The kth A.M. from the start is A_k = a + kd; the kth A.M. from the end is A\'_k = b - kd. Notice A_k + A\'_k = a + b.',
      'If A and G are the A.M. and G.M. between two positive numbers a and b, the numbers themselves are the roots of the quadratic equation: x^2 - 2Ax + G^2 = 0, giving a, b = A +/- sqrt(A^2 - G^2).',
      'For two positive numbers: A >= G >= H. Equality holds if and only if a = b.',
      'If a, b, c are in A.P., then 2b = a + c. If in G.P., b^2 = ac. If in H.P., b = 2ac / (a + c).',
    ],
    shortcuts: [
      {
        title: 'Find Numbers from A and G in 5 Seconds',
        technique: 'To find numbers whose A.M. is A and G.M. is G, use a, b = A +/- sqrt((A - G)(A + G)).',
        latex: 'a, b = A \\pm \\sqrt{A^2 - G^2}',
      },
      {
        title: 'Sum of n A.M.s is n * A',
        technique: 'Never sum the A.M.s individually. Immediately write n * (a + b) / 2.',
        latex: '\\sum_{k=1}^n A_k = n \\cdot A',
      },
      {
        title: 'Product of n G.M.s is G^n',
        technique: 'Never multiply G.M.s individually. Immediately compute (sqrt(ab))^n.',
        latex: '\\prod_{k=1}^n G_k = (\\sqrt{ab})^n',
      },
    ],
    microExamples: [
      {
        prompt: 'Insert 3 arithmetic means between 8 and 24, and verify that their sum equals 3 * A.',
        steps: [
          'Here a = 8, b = 24, n = 3.',
          'Common difference d = (24 - 8) / (3 + 1) = 16 / 4 = 4.',
          'Means: A_1 = 8 + 4 = 12, A_2 = 12 + 4 = 16, A_3 = 16 + 4 = 20.',
          'Sum of means = 12 + 16 + 20 = 48.',
          'Single A.M. = (8 + 24) / 2 = 16. Formula: n * A = 3 * 16 = 48 (verified!).',
        ],
        takeaway: 'Dividing by (n + 1) correctly spaces the means between the 2 boundary points.',
      },
    ],
    traps: [
      {
        id: 'trap-am-gm-denominator',
        trap: 'Using n instead of (n + 1) in the denominator for d or r.',
        whyWrong: 'Inserting n means creates (n + 1) intervals between the n + 2 terms.',
        correction: 'Always divide by (n + 1): d = (b - a)/(n + 1) and r = (b/a)^{1/(n+1)}.',
        latex: 'd = \\frac{b-a}{n+1}, \\quad r = \\left(\\frac{b}{a}\\right)^{\\frac{1}{n+1}}',
      },
      {
        id: 'trap-gm-negative-endpoints',
        trap: 'Attempting to insert real geometric means between numbers of opposite signs.',
        whyWrong: 'If a and b have opposite signs, b/a < 0, so (b/a)^{1/(n+1)} may not exist in R for even (n+1), and intermediate terms cannot maintain a single sign.',
        correction: 'G.M. insertion is strictly defined for positive numbers a, b > 0 in standard IISER IAT syllabus.',
      },
    ],
    rapidRecall: [
      'Inserting n means gives (n + 2) total terms',
      'd = (b - a) / (n + 1) for A.M. insertion',
      'Sum of n A.M.s = n * A = n * (a + b) / 2',
      'r = (b/a)^{1/(n+1)} for G.M. insertion',
      'Product of n G.M.s = G^n = (sqrt(ab))^n',
      'G^2 = A * H (fundamental mean relation)',
    ],
  },

  // ── Module 08: The AM–GM Inequality & Extrema Applications ──────────────
  {
    id: 'seq-mod-08',
    number: 8,
    title: 'The AM–GM Inequality & Extrema Applications',
    shortTitle: 'AM-GM Inequality & Min/Max',
    priority: 'Very High',
    category: 'Inequalities',
    estimatedMinutes: 16,
    conceptSnapshot:
      'The Arithmetic Mean - Geometric Mean (AM-GM) inequality states that for any collection of n non-negative real numbers, their arithmetic mean is greater than or equal to their geometric mean: (x_1 + x_2 + ... + x_n)/n >= (x_1 x_2 ... x_n)^{1/n}, with equality holding if and only if all terms are identical: x_1 = x_2 = ... = x_n. In IISER IAT, AM-GM is the premier non-calculus tool for finding extrema: to find the minimum of a sum, partition the terms so that their product is constant; to find the maximum of a product, partition so that their sum is constant. The weighted AM-GM generalizes this for powers.',
    definitions: [
      {
        term: 'AM-GM Inequality',
        symbol: 'A \\ge G',
        definition:
          'For any non-negative real numbers a_1, a_2, ..., a_n, their arithmetic mean is at least their geometric mean.',
        condition: 'a_i \\ge 0 \\; \\forall i',
      },
      {
        term: 'Condition of Equality',
        symbol: 'a_1 = a_2 = \\dots = a_n',
        definition:
          'Equality A = G holds if and only if all variables are equal to each other.',
      },
      {
        term: 'Weighted AM-GM Inequality',
        symbol: '\\frac{\\sum w_i a_i}{\\sum w_i} \\ge \\left( \\prod a_i^{w_i} \\right)^{\\frac{1}{\\sum w_i}}',
        definition:
          'Generalization with positive weights w_1, ..., w_n for positive numbers a_1, ..., a_n.',
        condition: 'a_i > 0, \\; w_i > 0',
      },
      {
        term: 'AM-GM-HM Chain',
        symbol: 'A \\ge G \\ge H',
        definition:
          'Universal ordering of the three classical Pythagorean means for positive reals.',
        condition: 'a_i > 0',
      },
    ],
    formulas: [
      {
        id: 'am-gm-standard',
        title: 'Standard n-Variable AM-GM Inequality',
        latex: '\\frac{a_1 + a_2 + \\dots + a_n}{n} \\ge \\left( a_1 a_2 \\dots a_n \\right)^{\\frac{1}{n}}',
        condition: 'a_1, a_2, \\dots, a_n \\ge 0',
        meaning: 'Sum of n non-negative terms is bounded below by n times the nth root of their product.',
      },
      {
        id: 'am-gm-two-variable-min',
        title: 'Reciprocal Minimum Identity',
        latex: 'x + \\frac{c}{x} \\ge 2\\sqrt{c} \\quad (x > 0, \\; c > 0)',
        condition: 'x > 0',
        meaning: 'Minimum value is 2*sqrt(c), attained at x = c/x => x = sqrt(c).',
      },
      {
        id: 'am-gm-weighted',
        title: 'Weighted AM-GM Formula',
        latex: '\\frac{m x + n y}{m + n} \\ge \\left( x^m y^n \\right)^{\\frac{1}{m + n}}',
        condition: 'x, y > 0; \\; m, n \\in \\mathbb{N}',
        meaning: 'Split x into m equal parts and y into n equal parts to maximize x^m y^n when (x + y) is fixed.',
      },
      {
        id: 'am-gm-three-variables',
        title: '3-Variable Form',
        latex: '\\frac{a + b + c}{3} \\ge \\sqrt[3]{abc}',
        condition: 'a, b, c \\ge 0',
        meaning: 'Equality holds iff a = b = c.',
      },
      {
        id: 'am-gm-hm-chain-two-var',
        title: 'Two-Variable AM-GM-HM Chain',
        latex: '\\frac{a + b}{2} \\ge \\sqrt{ab} \\ge \\frac{2ab}{a + b}',
        condition: 'a, b > 0',
        meaning: 'Complete mean hierarchy: Arithmetic >= Geometric >= Harmonic.',
      },
    ],
    visualKey: 'am-gm-geometric-proof-lab',
    visualCaption:
      'Geometric semicircle proof of AM >= GM: diameter is (a + b), radius is the AM (a+b)/2, and altitude from point of contact is the GM sqrt(ab). The altitude never exceeds the radius!',
    propertiesAndPatterns: [
      'AM-GM applies ONLY to positive (or non-negative) numbers. It fails catastrophically if any term is negative.',
      'To find the minimum of a sum, arrange terms such that all variables cancel in their product, leaving a pure constant.',
      'To find the maximum of a product x^p y^q subject to ax + by = C, split ax into p equal parts and by into q equal parts: ax/p = by/q.',
      'If sum of positive numbers is constant, their product is maximum when all numbers are equal.',
      'If product of positive numbers is constant, their sum is minimum when all numbers are equal.',
    ],
    shortcuts: [
      {
        title: 'Min of x + 1/x is 2',
        technique: 'For any positive real x, x + 1/x >= 2. For negative x, x + 1/x <= -2.',
        latex: 'x > 0 \\implies x + \\frac{1}{x} \\ge 2',
      },
      {
        title: 'Optimal Splitting for x^p y^q Maxima',
        technique: 'To maximize x^p y^q given ax + by = C, set each individual term equal: (ax)/p = (by)/q.',
        latex: '\\frac{ax}{p} = \\frac{by}{q} = \\frac{C}{p + q}',
      },
      {
        title: 'Sum of Reciprocals Shortcut',
        technique: 'For positive numbers with a + b + c = 1: (1/a + 1/b + 1/c) >= 9, from (a+b+c)(1/a+1/b+1/c) >= 3 * 3 = 9.',
        latex: '(a_1 + \\dots + a_n)\\left(\\frac{1}{a_1} + \\dots + \\frac{1}{a_n}\\right) \\ge n^2',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the minimum value of 4x^2 + 9/x^2 for x != 0.',
        steps: [
          'Notice x^2 > 0 for all x != 0. Let a = 4x^2 and b = 9/x^2.',
          'Both terms are strictly positive.',
          'Apply 2-variable AM-GM: (a + b)/2 >= sqrt(a * b).',
          'Product: a * b = (4x^2) * (9/x^2) = 36 (x cancels completely!).',
          'Therefore: (4x^2 + 9/x^2)/2 >= sqrt(36) = 6.',
          'Multiply by 2: 4x^2 + 9/x^2 >= 12.',
          'Equality occurs when 4x^2 = 9/x^2 => 4x^4 = 9 => x^2 = 3/2 (which is real).',
        ],
        takeaway: 'Because the product is a pure constant and the equality condition has real solutions, 12 is the exact minimum.',
      },
    ],
    traps: [
      {
        id: 'trap-amgm-negative',
        trap: 'Applying AM-GM to expressions that can take negative values.',
        whyWrong: 'AM-GM requires non-negative terms. For example, x + 1/x for x = -1 gives -2, not +2.',
        correction: 'Always verify x_i > 0 before invoking AM-GM. If x < 0, set y = -x > 0 and analyze -(y + c/y).',
      },
      {
        id: 'trap-amgm-equality-unattainable',
        trap: 'Declaring a minimum from AM-GM when equality cannot be attained.',
        whyWrong: 'If the equality condition requires a_1 = a_2 but no valid real x can satisfy it, the bound is correct but is NOT the minimum (it is an infimum or loose bound).',
        correction: 'Always verify that a real value of the variable exists such that all terms in the AM-GM equality condition are satisfied simultaneously.',
      },
    ],
    rapidRecall: [
      'AM >= GM holds for all non-negative numbers',
      'Equality holds if and only if all terms are equal',
      'Sum is minimum when product is constant',
      'Product is maximum when sum is constant',
      '(sum a_i) * (sum 1/a_i) >= n^2 for positive reals',
      'Always verify that equality can actually be achieved',
    ],
  },

  // ── Module 09: Special Series & Telescoping Sums ────────────────────────
  {
    id: 'seq-mod-09',
    number: 9,
    title: 'Special Series (sum n, sum n^2, sum n^3) & Telescoping Sums',
    shortTitle: 'Special Series & Telescoping',
    priority: 'Very High',
    category: 'Special Series',
    estimatedMinutes: 16,
    conceptSnapshot:
      'The foundational power sums of natural numbers are sum_{k=1}^n k = n(n+1)/2, sum_{k=1}^n k^2 = n(n+1)(2n+1)/6, and sum_{k=1}^n k^3 = [n(n+1)/2]^2 = (sum k)^2. The identity sum k^3 = (sum k)^2 is proven geometrically via Nicomachus gnomons: concentric L-shaped bands around nested squares. For fractional and composite series, the method of telescoping differences expresses the general term as a difference of successive terms t_k = f(k) - f(k+1) or partial fractions, triggering an internal collapse where all intermediate terms cancel, leaving only boundary terms.',
    definitions: [
      {
        term: 'Sigma Notation (Summation)',
        symbol: '\\sum_{k=1}^n a_k = a_1 + a_2 + \\dots + a_n',
        definition:
          'Compact mathematical operator denoting the sum of terms indexed by k from lower limit 1 to upper limit n.',
      },
      {
        term: 'Nicomachus Theorem',
        symbol: '\\sum_{k=1}^n k^3 = \\left( \\sum_{k=1}^n k \\right)^2',
        definition:
          'The sum of the first n cubes equals the square of the sum of the first n natural numbers.',
      },
      {
        term: 'Telescoping Series',
        symbol: '\\sum_{k=1}^n [f(k) - f(k+1)] = f(1) - f(n+1)',
        definition:
          'A series in which subsequent terms cancel out in pairs, collapsing an n-term sum into a simple difference of two boundary values.',
      },
      {
        term: 'Method of Differences',
        definition:
          'A technique where the differences of consecutive terms form a recognizable progression (A.P. or G.P.), allowing evaluation of the nth term via a_n = a_1 + sum_{k=1}^{n-1} Delta a_k.',
      },
    ],
    formulas: [
      {
        id: 'sum-natural-numbers',
        title: 'Sum of First n Natural Numbers',
        latex: '\\sum_{k=1}^n k = \\frac{n(n + 1)}{2}',
        meaning: 'Triangular numbers T_n.',
      },
      {
        id: 'sum-squares',
        title: 'Sum of First n Squares',
        latex: '\\sum_{k=1}^n k^2 = \\frac{n(n + 1)(2n + 1)}{6}',
        meaning: 'Square pyramidal numbers.',
        commonMistake: 'Writing (2n - 1) instead of (2n + 1).',
      },
      {
        id: 'sum-cubes',
        title: 'Sum of First n Cubes',
        latex: '\\sum_{k=1}^n k^3 = \\left[ \\frac{n(n + 1)}{2} \\right]^2 = \\left( \\sum_{k=1}^n k \\right)^2',
        meaning: 'Square of the sum of first n integers.',
      },
      {
        id: 'telescoping-partial-fractions',
        title: 'Classic Partial Fractions Telescoping Sum',
        latex: '\\sum_{k=1}^n \\frac{1}{k(k + 1)} = \\sum_{k=1}^n \\left( \\frac{1}{k} - \\frac{1}{k + 1} \\right) = 1 - \\frac{1}{n + 1} = \\frac{n}{n + 1}',
        meaning: 'Sum converges to 1 as n -> infinity.',
      },
      {
        id: 'telescoping-general-difference',
        title: 'Generalized Two-Factor Denominator Sum',
        latex: '\\sum_{k=1}^n \\frac{1}{(ak + b)(a(k+1) + b)} = \\frac{1}{a} \\left( \\frac{1}{a + b} - \\frac{1}{a(n+1) + b} \\right)',
        meaning: 'Factor out 1/d where d is the difference between factors in the denominator.',
      },
      {
        id: 'sum-odd-numbers',
        title: 'Sum of First n Odd Numbers',
        latex: '\\sum_{k=1}^n (2k - 1) = 1 + 3 + 5 + \\dots + (2n - 1) = n^2',
        meaning: 'Sum of first n odd positive integers is always a perfect square.',
      },
    ],
    visualKey: 'special-series-cube-square-lab',
    visualCaption:
      'Nicomachus gnomon square-to-cube proof: expand nested k by k square bands, visualize how the kth L-shaped gnomon has area k * (k^2) = k^3, proving sum k^3 = (sum k)^2.',
    propertiesAndPatterns: [
      'Linearly independent operator: sum (c_1 a_k + c_2 b_k) = c_1 sum a_k + c_2 sum b_k.',
      'Sum of products of consecutive integers: sum_{k=1}^n k(k+1) = n(n+1)(n+2) / 3.',
      'Sum of products of 3 consecutive integers: sum_{k=1}^n k(k+1)(k+2) = n(n+1)(n+2)(n+3) / 4.',
      'General rule for products: sum_{k=1}^n k(k+1)...(k+r-1) = [k(k+1)...(k+r)] / (r+1).',
      'Sum of squares of first n odd numbers: sum_{k=1}^n (2k - 1)^2 = n(4n^2 - 1) / 3.',
      'Sum of squares of first n even numbers: sum_{k=1}^n (2k)^2 = 4 sum k^2 = 2n(n+1)(2n+1) / 3.',
    ],
    shortcuts: [
      {
        title: 'Consecutive Factor Integration Shortcut',
        technique: 'To sum k(k+1)...(k+r-1), just add one more factor at the end (k+r) and divide by the new total number of factors (r+1).',
        latex: '\\sum_{k=1}^n k(k+1) = \\frac{n(n+1)(n+2)}{3}',
      },
      {
        title: 'Telescoping 3-Factor Denominator',
        technique: 'For 1/[k(k+1)(k+2)], the difference between outer factors is 2. The sum is (1/2) * [ 1/(1*2) - 1/((n+1)(n+2)) ].',
        latex: '\\sum_{k=1}^\\infty \\frac{1}{k(k+1)(k+2)} = \\frac{1}{2} \\cdot \\frac{1}{1 \\cdot 2} = \\frac{1}{4}',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate the sum S_n = sum_{k=1}^n (3k^2 - 2k + 1).',
        steps: [
          'Split by linearity: S_n = 3 sum k^2 - 2 sum k + sum 1.',
          'Substitute standard formulas: S_n = 3 [n(n+1)(2n+1)/6] - 2 [n(n+1)/2] + n.',
          'Simplify terms: S_n = [n(n+1)(2n+1)/2] - n(n+1) + n.',
          'Factor out n/2: S_n = (n/2) * [ (n+1)(2n+1) - 2(n+1) + 2 ].',
          'Expand inside: 2n^2 + 3n + 1 - 2n - 2 + 2 = 2n^2 + n + 1.',
          'Final closed form: S_n = (n/2)(2n^2 + n + 1).',
        ],
        takeaway: 'Expand using linearity, then factor out common terms like n or n/6 before combining polynomials.',
      },
    ],
    traps: [
      {
        id: 'trap-sum-of-products',
        trap: 'Assuming sum (a_k * b_k) = (sum a_k) * (sum b_k).',
        whyWrong: 'Summation distributes over addition, NEVER over multiplication!',
        correction: 'Always expand products into polynomials before distributing sigma: sum k(k+1) = sum (k^2 + k) = sum k^2 + sum k.',
        latex: '\\sum (a_k b_k) \\neq \\left(\\sum a_k\\right) \\left(\\sum b_k\\right)',
      },
      {
        id: 'trap-sum-constant',
        trap: 'Writing sum_{k=1}^n c = c instead of n * c.',
        whyWrong: 'Adding the constant c across n terms produces n copies of c, so sum_{k=1}^n c = nc.',
        correction: '\\sum_{k=1}^n c = n \\cdot c',
      },
    ],
    rapidRecall: [
      'sum k = n(n+1)/2',
      'sum k^2 = n(n+1)(2n+1)/6',
      'sum k^3 = [n(n+1)/2]^2 = (sum k)^2',
      'sum (2k - 1) = n^2',
      'sum 1/[k(k+1)] = n/(n+1)',
      'sum k(k+1)...(k+r-1) = n(n+1)...(n+r) / (r+1)',
    ],
  },

  // ── Module 10: Arithmetico-Geometric Progression & Master Synthesis ────
  {
    id: 'seq-mod-10',
    number: 10,
    title: 'Arithmetico-Geometric Progression (A.G.P.) & Master Series Synthesis',
    shortTitle: 'A.G.P. & Master Synthesis',
    priority: 'Very High',
    category: 'Advanced Progressions',
    estimatedMinutes: 16,
    conceptSnapshot:
      'An Arithmetico-Geometric Progression (A.G.P.) is a sequence formed by multiplying the corresponding terms of an Arithmetic Progression and a Geometric Progression: a, (a+d)r, (a+2d)r^2, ..., (a+(n-1)d)r^{n-1}. The nth term is t_n = (a + (n-1)d)r^{n-1}. Sums of A.G.P. are evaluated universally via the shift-subtraction method: compute S_n - r S_n, which converts the complicated series into a single initial term plus a standard pure G.P., minus a trailing term. For |r| < 1, the infinite sum converges cleanly to S_infty = a / (1 - r) + dr / (1 - r)^2. For higher-order polynomial series, the method of differences strips polynomial degrees step by step.',
    definitions: [
      {
        term: 'Arithmetico-Geometric Progression (A.G.P.)',
        symbol: 'a, (a+d)r, (a+2d)r^2, \\dots, (a+(n-1)d)r^{n-1}',
        definition:
          'A progression whose terms are the term-by-term product of an A.P. (a, a+d, a+2d, ...) and a G.P. (1, r, r^2, ...).',
      },
      {
        term: 'General Term of an A.G.P.',
        symbol: 't_n = [a + (n-1)d] r^{n-1}',
        definition:
          'Product of the nth term of the linear A.P. and the nth term of the exponential G.P.',
      },
      {
        term: 'Infinite A.G.P. Convergence',
        symbol: '|r| < 1',
        definition:
          'An infinite A.G.P. converges if and only if the common ratio of its geometric component satisfies |r| < 1.',
        condition: '|r| < 1',
      },
      {
        term: 'Shift-Subtraction Multiplier Operator',
        symbol: '(1 - r)S_n',
        definition:
          'The fundamental algebraic transformation for all A.G.P.s: subtracting r*S_n shifted by one column isolates the common difference d across a pure geometric series.',
      },
    ],
    formulas: [
      {
        id: 'agp-infinite-sum',
        title: 'Sum to Infinity of an A.G.P.',
        latex: 'S_\\infty = \\frac{a}{1 - r} + \\frac{d \\cdot r}{(1 - r)^2}',
        condition: '|r| < 1',
        meaning: 'First term divided by (1 - r) plus the difference term d*r divided by (1 - r)^2.',
        commonMistake: 'Forgetting the r factor in the numerator of the second term (writing d/(1-r)^2 instead of dr/(1-r)^2).',
      },
      {
        id: 'agp-finite-sum',
        title: 'Sum of First n Terms of an A.G.P.',
        latex: 'S_n = \\frac{a}{1 - r} + \\frac{d r (1 - r^{n-1})}{(1 - r)^2} - \\frac{[a + (n-1)d] r^n}{1 - r}',
        condition: 'r \\neq 1',
        meaning: 'Closed form obtained after dividing (1 - r)S_n by (1 - r).',
      },
      {
        id: 'agp-shift-subtraction-identity',
        title: 'Shift-Subtraction Operator Identity',
        latex: '(1 - r)S_n = a + d r \\left( \\frac{1 - r^{n-1}}{1 - r} \\right) - [a + (n-1)d] r^n',
        condition: 'r \\neq 1',
        meaning: 'The working equation from which all finite and infinite A.G.P. results are derived.',
      },
      {
        id: 'polynomial-differences-order',
        title: 'Polynomial Difference Theorem',
        latex: '\\Delta^k a_n = \\text{constant} \\iff a_n \\text{ is a polynomial in } n \\text{ of degree } k',
        meaning: 'First differences constant => A.P. (degree 1). Second differences constant => Quadratic (degree 2).',
      },
    ],
    visualKey: 'agp-and-master-series-lab',
    visualCaption:
      'Interactive A.G.P. lab: enter a, d, r, visualize column-wise shift subtraction Sn - rSn, see intermediate terms collapse into a pure GP, and compute exact finite and infinite sums.',
    propertiesAndPatterns: [
      'If d = 0, the A.G.P. reduces to a pure G.P. with sum a / (1 - r).',
      'If r = 1, the A.G.P. reduces to a pure A.P. with sum (n/2)(2a + (n-1)d).',
      'For second-order A.G.P. (e.g. sum n^2 r^n), apply the shift-subtraction multiplier twice: compute (1 - r)S, then multiply by (1 - r) again to obtain (1 - r)^2 S.',
      'Sum of natural-weighted infinite series: 1*r + 2*r^2 + 3*r^3 + ... = r / (1 - r)^2 for |r| < 1.',
      'Sum of square-weighted infinite series: 1^2*r + 2^2*r^2 + 3^2*r^3 + ... = r(1 + r) / (1 - r)^3 for |r| < 1.',
    ],
    shortcuts: [
      {
        title: 'Natural-Weighted Geometric Sum in 5 Seconds',
        technique: 'Whenever you see sum_{n=1}^infty n r^n for |r| < 1, immediately write r / (1 - r)^2.',
        latex: '\\sum_{n=1}^\\infty n r^n = \\frac{r}{(1 - r)^2}',
      },
      {
        title: 'Square-Weighted Geometric Sum Shortcut',
        technique: 'Whenever you see sum_{n=1}^infty n^2 r^n for |r| < 1, write r(1 + r) / (1 - r)^3.',
        latex: '\\sum_{n=1}^\\infty n^2 r^n = \\frac{r(1 + r)}{(1 - r)^3}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the sum to infinity of the series: S = 1 + 4/5 + 7/25 + 10/125 + ...',
        steps: [
          'Identify components: Numerators form an A.P.: 1, 4, 7, 10, ... => a = 1, d = 3.',
          'Denominators form a G.P.: 1, 5, 25, 125, ... => common ratio r = 1/5.',
          'Check convergence: |r| = 1/5 < 1 (converges!).',
          'Apply the master infinite A.G.P. formula: S_infty = a / (1 - r) + dr / (1 - r)^2.',
          'Calculate first term: a / (1 - r) = 1 / (1 - 1/5) = 1 / (4/5) = 5/4.',
          'Calculate second term: dr / (1 - r)^2 = [3 * (1/5)] / (4/5)^2 = (3/5) / (16/25) = (3/5) * (25/16) = 15/16.',
          'Add: S_infty = 5/4 + 15/16 = 20/16 + 15/16 = 35/16.',
        ],
        takeaway: 'Directly identifying a, d, r and applying S_infty = a/(1-r) + dr/(1-r)^2 evaluates the sum in under 30 seconds.',
      },
    ],
    traps: [
      {
        id: 'trap-agp-missing-r-numerator',
        trap: 'Writing the second term of S_infty as d / (1 - r)^2 instead of dr / (1 - r)^2.',
        whyWrong: 'The difference d appears alongside r in the shifted subtraction (e.g. (a+d)r - ar = dr). Omitting r leads to dimensional and numerical errors.',
        correction: 'The correct term is always \\frac{d \\cdot r}{(1 - r)^2}.',
        latex: 'S_\\infty = \\frac{a}{1 - r} + \\frac{d \\cdot r}{(1 - r)^2}',
      },
      {
        id: 'trap-agp-finite-trailing-term',
        trap: 'Forgetting the trailing term -[a + (n-1)d]r^n / (1 - r) when evaluating finite A.G.P. sums.',
        whyWrong: 'In a finite sum of n terms, multiplying by r shifts the nth term outside, leaving an uncancelled final term.',
        correction: 'Always include the subtracted trailing term for finite sums.',
      },
    ],
    rapidRecall: [
      'A.G.P. general term: t_n = [a + (n-1)d] r^{n-1}',
      'S_infty = a/(1-r) + dr/(1-r)^2 strictly for |r| < 1',
      'sum n r^n = r / (1 - r)^2',
      'sum n^2 r^n = r(1 + r) / (1 - r)^3',
      'Method of shift-subtraction: multiply by r and subtract',
      'kth order differences constant => polynomial of degree k',
    ],
  },
];
