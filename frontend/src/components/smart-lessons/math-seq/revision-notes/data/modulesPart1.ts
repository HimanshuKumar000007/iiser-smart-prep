import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── Module 01: Sequence Foundations, Notation & Monotonicity ───────────
  {
    id: 'seq-mod-01',
    number: 1,
    title: 'Sequence Foundations, Notation & Monotonicity',
    shortTitle: 'Foundations & Monotonicity',
    priority: 'High',
    category: 'Foundations',
    estimatedMinutes: 12,
    conceptSnapshot:
      'A real sequence is a function a: N -> R whose domain is the set of positive integers {1, 2, 3, ...}, denoted (a_n) or {a_n}. The elements a_n represent discrete terms. A series is the formal sum of sequence terms, characterized by its sequence of partial sums S_n = sum_{k=1}^n a_k. Sequences are classified by monotonicity (strictly increasing, decreasing, non-decreasing) and boundedness, which determine their convergence properties under the Monotone Convergence Theorem.',
    definitions: [
      {
        term: 'Real Sequence',
        symbol: '(a_n)_{n=1}^\\infty',
        definition:
          'A mapping from the natural numbers N = {1, 2, 3, ...} to R. The value at n is written a_n and called the nth term or general term.',
        condition: 'n \\in \\mathbb{N}',
      },
      {
        term: 'Partial Sum (Series)',
        symbol: 'S_n = \\sum_{k=1}^n a_k',
        definition:
          'The sum of the first n terms of sequence (a_n). The sequence of partial sums (S_n) governs the convergence and summation of the infinite series.',
      },
      {
        term: 'Monotonic Sequence',
        symbol: 'a_{n+1} \\ge a_n \\text{ or } a_{n+1} \\le a_n',
        definition:
          'A sequence that is monotonically increasing (a_{n+1} >= a_n for all n) or monotonically decreasing (a_{n+1} <= a_n for all n). If the inequalities are strict (> or <), it is strictly monotonic.',
      },
      {
        term: 'Bounded Sequence',
        symbol: 'm \\le a_n \\le M',
        definition:
          'A sequence bounded above if there exists M in R such that a_n <= M for all n, and bounded below if a_n >= m for all n. A sequence bounded both above and below is bounded.',
      },
    ],
    formulas: [
      {
        id: 'term-sum-recovery',
        title: 'Recovery of nth Term from Partial Sums',
        latex: 'a_n = \\begin{cases} S_1, & n = 1 \\\\ S_n - S_{n-1}, & n \\ge 2 \\end{cases}',
        condition: 'n \\ge 1',
        meaning: 'The nth term is always the difference between the nth and (n-1)th partial sums.',
        commonMistake: 'Applying a_n = S_n - S_{n-1} blindly at n = 1 without checking S_0 (which may not equal 0).',
      },
      {
        id: 'monotonicity-difference-test',
        title: 'Difference Test for Monotonicity',
        latex: '\\Delta a_n = a_{n+1} - a_n \\begin{cases} > 0 & \\implies \\text{strictly increasing} \\\\ < 0 & \\implies \\text{strictly decreasing} \\\\ = 0 & \\implies \\text{constant sequence} \\end{cases}',
        meaning: 'Sign of consecutive difference determines monotonic direction for arbitrary real sequences.',
      },
      {
        id: 'monotonicity-ratio-test',
        title: 'Ratio Test for Positive Terms',
        latex: '\\frac{a_{n+1}}{a_n} \\begin{cases} > 1 & \\implies \\text{strictly increasing} \\\\ < 1 & \\implies \\text{strictly decreasing} \\end{cases}',
        condition: 'a_n > 0 \\; \\forall n',
        meaning: 'Comparing consecutive ratio to 1 is especially effective for factorials and exponential terms.',
        commonMistake: 'Using ratio test without verifying that all terms are strictly positive (negative terms reverse inequalities).',
      },
      {
        id: 'monotone-convergence-thm',
        title: 'Monotone Convergence Theorem',
        latex: '(a_n) \\text{ bounded} + \\text{monotonic} \\implies \\lim_{n \\to \\infty} a_n \\text{ exists in } \\mathbb{R}',
        meaning: 'Every bounded monotonic sequence of real numbers converges to a finite limit (supremum or infimum).',
      },
    ],
    visualKey: 'sequence-plotter-lab',
    visualCaption:
      'Interactive discrete sequence visualizer: plot stem heights a_n, track running partial sums S_n, test monotonicity conditions, and inspect bounded behavior.',
    propertiesAndPatterns: [
      'A sequence is completely determined either by an explicit formula a_n = f(n) or by a recurrence relation with initial boundary conditions.',
      'If S_n is given as a polynomial in n with a non-zero constant term (e.g. S_n = A n^2 + B n + C with C != 0), the sequence satisfies a_n = S_n - S_{n-1} only for n >= 2, and the first term a_1 = S_1 != 2A + (B - A).',
      'Boundedness alone does not guarantee convergence (e.g. a_n = (-1)^n oscillates between -1 and +1).',
      'Monotonicity alone does not guarantee convergence (e.g. a_n = n^2 diverges to +infinity).',
      'Both boundedness and monotonicity together are sufficient to guarantee convergence in R.',
    ],
    shortcuts: [
      {
        title: 'Quick Verification of S_n Validity',
        technique: 'Always check if S_0 = 0. If S_0 != 0, the first term a_1 breaks the general pattern of a_n.',
        latex: 'S_0 = 0 \\implies a_1 = S_1 - S_0 \\text{ fits general formula}',
      },
      {
        title: 'Derivative Test for Monotonicity',
        technique: 'If a_n = f(n) for a differentiable function f(x) on [1, infinity), examine f\'(x). If f\'(x) > 0 for all x >= 1, (a_n) is strictly increasing.',
        latex: 'f\'(x) > 0 \\implies a_{n+1} > a_n',
      },
    ],
    microExamples: [
      {
        prompt: 'Given S_n = 3n^2 + 5n + 2, find a_1 and a_n for n >= 2. Does (a_n) form an A.P. from the first term?',
        steps: [
          'Calculate a_1 = S_1 = 3(1)^2 + 5(1) + 2 = 10.',
          'For n >= 2, a_n = S_n - S_{n-1} = [3n^2 + 5n + 2] - [3(n-1)^2 + 5(n-1) + 2].',
          'Simplify: a_n = 3(2n - 1) + 5 = 6n + 2.',
          'Test n = 1 in the formula: 6(1) + 2 = 8 != 10.',
          'Hence a_1 = 10, while a_2 = 14, a_3 = 20, a_4 = 26. The sequence is 10, 14, 20, 26, ... which forms an A.P. starting only from the 2nd term!',
        ],
        takeaway: 'A non-zero constant term in S_n corrupts the first term a_1, so the sequence is an A.P. only from n = 2 onwards.',
      },
    ],
    traps: [
      {
        id: 'trap-s0-nonzero',
        trap: 'Assuming a_1 = S_1 - S_0 when S_n formula has a constant term.',
        whyWrong: 'S_0 represents a sum of 0 terms and must physically be 0. If an algebraic expression yields S_0 != 0, it is invalid at n=0.',
        correction: 'Always calculate a_1 directly as S_1, and compute a_n = S_n - S_{n-1} strictly for n >= 2.',
        latex: 'a_1 = S_1, \\quad a_n = S_n - S_{n-1} \\; (n \\ge 2)',
      },
      {
        id: 'trap-ratio-negative',
        trap: 'Applying a_{n+1}/a_n > 1 to prove a sequence is increasing when terms are negative.',
        whyWrong: 'For negative terms, -2 / -4 = 0.5 < 1, yet -2 > -4 (the sequence is actually increasing).',
        correction: 'Ratio test is valid only when all terms a_n > 0. For alternating or negative sequences, use the difference test a_{n+1} - a_n.',
      },
    ],
    rapidRecall: [
      'a_n = S_n - S_{n-1} is valid strictly for n >= 2; a_1 = S_1',
      'S_0 must be 0 for a_n to follow the same formula for all n >= 1',
      'Delta a_n = a_{n+1} - a_n > 0 defines strictly increasing',
      'a_{n+1}/a_n > 1 requires a_n > 0 for all n',
      'Monotone + bounded => convergence in R',
    ],
  },

  // ── Module 02: Arithmetic Progression (A.P.) & General Term ────────────
  {
    id: 'seq-mod-02',
    number: 2,
    title: 'Arithmetic Progression (A.P.) & General Term',
    shortTitle: 'A.P. & General Term',
    priority: 'Very High',
    category: 'Progressions',
    estimatedMinutes: 14,
    conceptSnapshot:
      'An Arithmetic Progression (A.P.) is a sequence in which each term after the first differs from the preceding term by a constant value d, called the common difference. The general term is a linear function of n: a_n = a + (n-1)d = dn + (a - d). The slope of the line equals d. A key symmetry property is that the sum of terms equidistant from the beginning and the end is invariant: a_k + a_{n-k+1} = a_1 + a_n.',
    definitions: [
      {
        term: 'Arithmetic Progression (A.P.)',
        symbol: 'a, a+d, a+2d, \\dots',
        definition:
          'A sequence of numbers such that the difference between any two successive members is a constant d: a_{k+1} - a_k = d for all k in N.',
      },
      {
        term: 'Common Difference',
        symbol: 'd = a_k - a_{k-1}',
        definition:
          'The constant difference between consecutive terms. Can be positive (increasing A.P.), negative (decreasing A.P.), or zero (constant sequence).',
      },
      {
        term: 'Equidistant Terms',
        symbol: 'a_k, \\; a_{n-k+1}',
        definition:
          'The kth term from the beginning (a_k) and the kth term from the end (a_{n-k+1}) in an n-term A.P. Their sum is always constant and equal to a_1 + a_n.',
      },
      {
        term: 'Symmetric Term Selection',
        definition:
          'Choosing symmetric representations for unknown terms in an A.P. to cancel d when summed: 3 terms: (a-d, a, a+d); 4 terms: (a-3d, a-d, a+d, a+3d) with common difference 2d.',
      },
    ],
    formulas: [
      {
        id: 'ap-general-term',
        title: 'nth Term of an A.P.',
        latex: 'a_n = a + (n-1)d',
        meaning: 'Where a = first term (a_1), d = common difference, n = term index.',
        commonMistake: 'Writing a + nd instead of a + (n-1)d.',
      },
      {
        id: 'ap-diff-from-two-terms',
        title: 'Common Difference from Arbitrary Terms',
        latex: 'd = \\frac{a_p - a_q}{p - q}',
        condition: 'p \\neq q',
        meaning: 'Slope of the discrete linear progression: change in term value divided by change in index.',
      },
      {
        id: 'ap-term-from-end',
        title: 'mth Term from the End of a Finite A.P.',
        latex: 'a\'_m = l - (m - 1)d = a_{n - m + 1}',
        condition: '1 \\le m \\le n',
        meaning: 'Where l = a_n is the last term, and n is total number of terms.',
      },
      {
        id: 'ap-equidistant-sum',
        title: 'Sum of Equidistant Terms Property',
        latex: 'a_k + a_{n - k + 1} = a_1 + a_n = 2a + (n-1)d',
        condition: '1 \\le k \\le n',
        meaning: 'In a finite A.P., terms symmetrically placed around the center have a constant pairwise sum.',
      },
      {
        id: 'ap-three-numbers-condition',
        title: 'Three Numbers in A.P.',
        latex: 'a, b, c \\text{ in A.P.} \\iff 2b = a + c',
        meaning: 'The middle term is the arithmetic mean of the two outer terms.',
      },
    ],
    visualKey: 'ap-explorer-lab',
    visualCaption:
      'Interactive linear A.P. generator: adjust first term a and common difference d, visualize discrete steps, inspect symmetric terms, and find any target index.',
    propertiesAndPatterns: [
      'If each term of an A.P. is increased, decreased, multiplied, or divided by a non-zero constant k, the resulting sequence is still an A.P. with common difference d (for +/-) or k*d (for *) or d/k (for /).',
      'If (a_n) and (b_n) are two A.P.s with common differences d_1 and d_2, then (a_n +/- b_n) is an A.P. with common difference d_1 +/- d_2.',
      'The sequence of terms common to two arithmetic progressions with common differences d_1 and d_2 forms another A.P. with common difference d = LCM(d_1, d_2).',
      'If a_n is a linear function of n, a_n = A n + B, then (a_n) is an A.P. with first term a_1 = A + B and common difference d = A (the coefficient of n).',
    ],
    shortcuts: [
      {
        title: 'Coefficient of n is Always Common Difference',
        technique: 'In any linear expression a_n = An + B, the common difference d is immediately the coefficient A. No need to subtract a_2 - a_1.',
        latex: 'a_n = An + B \\implies d = A, \\quad a = A + B',
      },
      {
        title: 'Common Terms of Two A.P.s',
        technique: 'Find the first common term c_1 by direct inspection, then the common difference of the intersection A.P. is LCM(d_1, d_2).',
        latex: 'd_{\\text{common}} = \\text{LCM}(d_1, d_2)',
      },
      {
        title: 'Selection of Terms in A.P.',
        technique: 'For odd number of terms (3, 5): use (a-d, a, a+d). For even number (4, 6): use (a-3d, a-d, a+d, a+3d) with common difference 2d.',
      },
    ],
    microExamples: [
      {
        prompt: 'If the 7th term of an A.P. is 40 and the 13th term is 76, find the 20th term.',
        steps: [
          'Use d = (a_13 - a_7) / (13 - 7) = (76 - 40) / 6 = 36 / 6 = 6.',
          'Find a_20 using a_20 = a_13 + (20 - 13)d = 76 + 7(6) = 76 + 42 = 118.',
          'Alternatively: a_1 = a_7 - 6d = 40 - 36 = 4, so a_20 = 4 + 19(6) = 118.',
        ],
        takeaway: 'Jump directly between indices using a_p = a_q + (p-q)d without explicitly solving for a_1.',
      },
    ],
    traps: [
      {
        id: 'trap-even-sym-diff',
        trap: 'Assuming common difference is d when choosing symmetric 4 terms (a-3d, a-d, a+d, a+3d).',
        whyWrong: 'The difference between consecutive terms (a-d) - (a-3d) = 2d, not d.',
        correction: 'Remember that for 4 symmetric terms, the step size is 2d, so after finding d, the actual common difference of the sequence is 2d.',
        latex: '\\text{Common difference} = (a-d) - (a-3d) = 2d',
      },
      {
        id: 'trap-mth-from-end',
        trap: 'Writing the mth term from the end as a_{n-m}.',
        whyWrong: 'The index is n - m + 1 (1-based index). For example, the 1st term from the end is the nth term, not (n-1)th.',
        correction: 'Always use index n - m + 1.',
        latex: 'a\'_m = a_{n - m + 1}',
      },
    ],
    rapidRecall: [
      'a_n = a + (n-1)d is linear in n',
      'Coefficient of n in a_n is the common difference d',
      'd = (a_p - a_q) / (p - q)',
      'a_k + a_{n-k+1} = a_1 + a_n (equidistant symmetry)',
      'Intersection of two A.P.s has common difference LCM(d_1, d_2)',
    ],
  },

  // ── Module 03: Sum of Finite Arithmetic Series & Recovery from Sn ───────
  {
    id: 'seq-mod-03',
    number: 3,
    title: 'Sum of Finite Arithmetic Series & Recovery from Sn',
    shortTitle: 'A.P. Sum & Recovery',
    priority: 'Very High',
    category: 'Progressions',
    estimatedMinutes: 15,
    conceptSnapshot:
      'The sum S_n of an A.P. is derived via Gauss pairwise summation (adding the series forward and reversed), yielding 2S_n = n(a + l). Thus S_n = (n/2)(2a + (n-1)d) = (n/2)(a + l). Crucially, S_n is a pure quadratic in n with no constant term: S_n = A n^2 + B n, where the coefficient of n^2 is d/2 (so d = 2A) and a = A + B. In IISER IAT, problems frequently ask for the ratio of mth terms given the ratio of sums S_n / S\'_n, solved instantaneously by the substitution n -> 2m - 1.',
    definitions: [
      {
        term: 'Arithmetic Series',
        symbol: 'S_n = \\sum_{k=1}^n [a + (k-1)d]',
        definition:
          'The indicated sum of the terms of an arithmetic progression.',
      },
      {
        term: 'Gauss Summation Principle',
        definition:
          'Writing S_n in increasing order and in reversed order; adding corresponding pairs yields n identical pairs each equal to (a + l), giving 2S_n = n(a + l).',
      },
      {
        term: 'Pure Quadratic Form of Sn',
        symbol: 'S_n = An^2 + Bn',
        definition:
          'A necessary and sufficient condition for a sequence to be an A.P. from the first term is that its sum of n terms is quadratic in n with zero constant term (S_0 = 0).',
      },
    ],
    formulas: [
      {
        id: 'ap-sum-first-last',
        title: 'Sum of A.P. (First and Last Term)',
        latex: 'S_n = \\frac{n}{2}(a + l)',
        meaning: 'Half the number of terms times the sum of the first and last terms.',
      },
      {
        id: 'ap-sum-standard',
        title: 'Sum of A.P. (Standard Form)',
        latex: 'S_n = \\frac{n}{2}[2a + (n-1)d]',
        meaning: 'Expands l = a + (n-1)d into the first-last formula.',
        commonMistake: 'Writing a + (n-1)d inside instead of 2a + (n-1)d.',
      },
      {
        id: 'ap-sum-quadratic-relation',
        title: 'Quadratic Form Parameters',
        latex: 'S_n = An^2 + Bn \\implies d = 2A, \\quad a = A + B',
        meaning: 'Direct extraction of common difference and first term from S_n quadratic coefficients.',
      },
      {
        id: 'ap-sum-ratio-to-term-ratio',
        title: 'Sum Ratio to Term Ratio Identity',
        latex: '\\frac{S_n}{S\'_n} = \\frac{f(n)}{g(n)} \\implies \\frac{a_m}{a\'_m} = \\frac{f(2m - 1)}{g(2m - 1)}',
        meaning: 'To find the ratio of mth terms from ratio of sums of n terms, replace n by 2m - 1.',
      },
      {
        id: 'ap-term-ratio-to-sum-ratio',
        title: 'Term Ratio to Sum Ratio Identity',
        latex: '\\frac{a_n}{a\'_n} = \\frac{\\phi(n)}{\\psi(n)} \\implies \\frac{S_m}{S\'_m} = \\frac{\\phi\\left(\\frac{m+1}{2}\\right)}{\\psi\\left(\\frac{m+1}{2}\\right)}',
        meaning: 'Inverse transformation: replace n by (m + 1)/2.',
      },
    ],
    visualKey: 'ap-sum-staircase-lab',
    visualCaption:
      'Gauss inverted staircase explorer: visualize 2Sn as an n by (a + l) rectangle, watch term recovery an = Sn - Sn-1, and test the 2m - 1 sum-to-term ratio theorem.',
    propertiesAndPatterns: [
      'The average value of an n-term A.P. is its mean: S_n / n = (a + l) / 2 = a + (n-1)d / 2.',
      'If an A.P. has an odd number of terms (n = 2m + 1), the sum is S_n = n * a_{m+1} (number of terms times the middle term).',
      'If S_p = q and S_q = p for an A.P., then S_{p+q} = -(p + q). (Classic JEE/IAT identity).',
      'If S_p = S_q (with p != q) for an A.P., then S_{p+q} = 0.',
      'If a_1, a_2, ..., a_n are in A.P., then 1/(a_1 a_2) + 1/(a_2 a_3) + ... + 1/(a_{n-1} a_n) = (n - 1) / (a_1 a_n).',
    ],
    shortcuts: [
      {
        title: 'Sum Ratio to mth Term Ratio Shortcut',
        technique: 'Whenever given S_n / S\'_n = f(n)/g(n), immediately substitute n = 2m - 1 to get a_m / a\'_m.',
        latex: 'n \\leftarrow 2m - 1',
      },
      {
        title: 'Instant Common Difference from S_n',
        technique: 'Double the coefficient of n^2 in S_n to get d instantly. First term is the sum of coefficients.',
        latex: 'S_n = 5n^2 - 3n \\implies d = 2(5) = 10, \\quad a = 5 - 3 = 2',
      },
      {
        title: 'Sp = q and Sq = p Property',
        technique: 'If S_p = q and S_q = p, the sum of first (p+q) terms is always -(p+q).',
        latex: 'S_{p+q} = -(p+q)',
      },
    ],
    microExamples: [
      {
        prompt: 'If the ratio of the sums of n terms of two arithmetic progressions is (7n + 1) : (4n + 27), find the ratio of their 11th terms.',
        steps: [
          'Given S_n / S\'_n = (7n + 1) / (4n + 27).',
          'We need a_11 / a\'_11, so set m = 11.',
          'Apply the replacement rule: substitute n = 2m - 1 = 2(11) - 1 = 21.',
          'Evaluate: a_11 / a\'_11 = [7(21) + 1] / [4(21) + 27] = [147 + 1] / [84 + 27] = 148 / 111.',
          'Simplify by dividing by 37: 148 / 111 = 4 / 3.',
        ],
        takeaway: 'Substituting n = 2m - 1 reduces a full-page derivation to a 15-second calculation.',
      },
    ],
    traps: [
      {
        id: 'trap-ratio-plug-m',
        trap: 'Plugging n = m directly into S_n / S\'_n to find a_m / a\'_m.',
        whyWrong: 'S_m / S\'_m gives the ratio of sums of m terms, NOT the ratio of the mth terms.',
        correction: 'Because a_m / a\'_m = [a_1 + (m-1)d_1] / [a\'_1 + (m-1)d\'_2] = [2a_1 + (2m-2)d_1] / [2a\'_1 + (2m-2)d\'_2], we must equate (n-1) = 2m-2, which requires n = 2m - 1.',
        latex: 'n = 2m - 1 \\; (\\text{NOT } n = m)',
      },
      {
        id: 'trap-sn-constant-d',
        trap: 'Assuming d = 2A for S_n = An^2 + Bn + C when C != 0.',
        whyWrong: 'If C != 0, the sequence is not an A.P. from n = 1; a_1 is distorted.',
        correction: 'Check C. If C = 0, it is a true A.P. with d = 2A and a_1 = A + B. If C != 0, the A.P. holds only for n >= 2.',
      },
    ],
    rapidRecall: [
      'S_n = (n/2)(2a + (n-1)d) = (n/2)(a + l)',
      'S_n = An^2 + Bn => d = 2A, a = A + B',
      'S_n / S\'_n => a_m / a\'_m by substituting n = 2m - 1',
      'S_p = q and S_q = p => S_{p+q} = -(p+q)',
      'S_p = S_q => S_{p+q} = 0',
    ],
  },

  // ── Module 04: Geometric Progression (G.P.) & 7 Ratio Regimes ──────────
  {
    id: 'seq-mod-04',
    number: 4,
    title: 'Geometric Progression (G.P.) & 7 Ratio Regimes',
    shortTitle: 'G.P. & 7 Ratio Regimes',
    priority: 'Very High',
    category: 'Progressions',
    estimatedMinutes: 14,
    conceptSnapshot:
      'A Geometric Progression (G.P.) is a sequence of non-zero terms where each term after the first is obtained by multiplying the previous term by a fixed non-zero constant r, called the common ratio: a_{k+1} / a_k = r. The nth term is an exponential function of n: a_n = a r^{n-1}. The behavior of a G.P. is partitioned into 7 distinct regimes based on r: r > 1 (exponential growth), r = 1 (constant), 0 < r < 1 (decay to 0), r = 0 (trivial), -1 < r < 0 (damped alternating oscillation), r = -1 (bistable flip-flop +/- a), and r < -1 (explosive alternating oscillation).',
    definitions: [
      {
        term: 'Geometric Progression (G.P.)',
        symbol: 'a, ar, ar^2, \\dots',
        definition:
          'A sequence of non-zero real numbers where the quotient of consecutive terms is invariant: a_{k+1}/a_k = r for all k in N.',
        condition: 'a \\neq 0, \\; r \\neq 0',
      },
      {
        term: 'Common Ratio',
        symbol: 'r = \\frac{a_{k+1}}{a_k}',
        definition:
          'The constant multiplying factor relating consecutive terms.',
      },
      {
        term: 'Equidistant Terms Product',
        symbol: 'a_k \\cdot a_{n-k+1} = a_1 \\cdot a_n',
        definition:
          'In a finite G.P., the product of terms equidistant from the beginning and end is invariant and equals the product of the first and last terms.',
      },
      {
        term: 'Symmetric G.P. Selection',
        definition:
          'For 3 terms in G.P.: (a/r, a, ar) with common ratio r. For 4 terms in G.P.: (a/r^3, a/r, ar, ar^3) with common ratio r^2.',
      },
    ],
    formulas: [
      {
        id: 'gp-general-term',
        title: 'nth Term of a G.P.',
        latex: 'a_n = a r^{n-1}',
        meaning: 'Where a = first term (a_1), r = common ratio, n = term index.',
        commonMistake: 'Writing a r^n instead of a r^{n-1}.',
      },
      {
        id: 'gp-ratio-from-terms',
        title: 'Common Ratio from Arbitrary Indices',
        latex: 'r = \\left( \\frac{a_p}{a_q} \\right)^{\\frac{1}{p - q}}',
        condition: 'p \\neq q, \\; a_q \\neq 0',
        meaning: 'Ratio of terms corresponds to r raised to the difference of their indices.',
      },
      {
        id: 'gp-equidistant-product',
        title: 'Product of Equidistant Terms Property',
        latex: 'a_k \\cdot a_{n - k + 1} = a_1 \\cdot a_n = a^2 r^{n-1}',
        condition: '1 \\le k \\le n',
        meaning: 'The geometric analogue to the A.P. equidistant sum invariance.',
      },
      {
        id: 'gp-three-terms-condition',
        title: 'Three Numbers in G.P.',
        latex: 'a, b, c \\text{ in G.P.} \\iff b^2 = ac \\iff b = \\pm \\sqrt{ac}',
        meaning: 'The middle term squared equals the product of the two outer terms.',
      },
      {
        id: 'gp-log-relation',
        title: 'Logarithm of Positive G.P. is an A.P.',
        latex: 'a_n > 0 \\text{ in G.P.} \\implies \\ln(a_n) = \\ln a + (n-1)\\ln r \\text{ is in A.P.}',
        condition: 'a_n > 0, \\; r > 0',
        meaning: 'Logarithmic bijection transforms geometric multiplications into arithmetic additions.',
      },
    ],
    visualKey: 'gp-explorer-lab',
    visualCaption:
      'Interactive 7-regime G.P. explorer: toggle between exponential growth (r > 1), damped decay (0 < r < 1), alternating flip-flop (r = -1), and explosive oscillation (r < -1).',
    propertiesAndPatterns: [
      'If every term of a G.P. is multiplied, divided, or raised to an integer power k, the resulting sequence is still a G.P. with common ratio r (for * or /) or r^k (for powers).',
      'If (a_n) and (b_n) are two G.P.s with common ratios r_1 and r_2, then (a_n * b_n) is a G.P. with common ratio r_1 * r_2.',
      'The reciprocals (1/a_n) of a G.P. form another G.P. with first term 1/a and common ratio 1/r.',
      'If three non-zero terms form a G.P., they cannot form an A.P. unless r = 1.',
      'For positive terms, a_1 * a_2 * ... * a_n = (a_1 * a_n)^{n/2} = a^n r^{n(n-1)/2}.',
    ],
    shortcuts: [
      {
        title: 'Logarithmic Bridge Between G.P. and A.P.',
        technique: 'Whenever a problem has products of G.P. terms, take logs to convert it into a linear A.P. problem.',
        latex: '\\log a_n = \\log a + (n-1)\\log r',
      },
      {
        title: '3-Term G.P. Product Simplification',
        technique: 'When the product of 3 terms in G.P. is given as P, write them as a/r, a, ar. Their product is a^3 = P, giving a = P^{1/3} immediately.',
        latex: '\\left(\\frac{a}{r}\\right)(a)(ar) = a^3 = P \\implies a = P^{1/3}',
      },
    ],
    microExamples: [
      {
        prompt: 'The product of three consecutive terms in a G.P. is 216 and their sum is 19. Find the terms.',
        steps: [
          'Let the terms be a/r, a, ar.',
          'Product: (a/r) * a * (ar) = a^3 = 216 => a = 6.',
          'Sum: 6/r + 6 + 6r = 19 => 6/r + 6r = 13.',
          'Multiply by r: 6r^2 - 13r + 6 = 0.',
          'Factor: (2r - 3)(3r - 2) = 0 => r = 3/2 or r = 2/3.',
          'For r = 3/2: terms are 6 / (3/2) = 4, 6, 6*(3/2) = 9 (terms: 4, 6, 9).',
          'For r = 2/3: terms are 9, 6, 4. Both yield the set {4, 6, 9}.',
        ],
        takeaway: 'Symmetric variable choice (a/r, a, ar) eliminates r in the product equation instantly.',
      },
    ],
    traps: [
      {
        id: 'trap-gp-ratio-sign',
        trap: 'Assuming r must be positive when solving b^2 = ac.',
        whyWrong: 'b^2 = ac means b = +/- sqrt(ac). For example, 3, -6, 12 is a valid G.P. with r = -2.',
        correction: 'Always account for negative common ratio r unless the problem explicitly states terms are positive.',
        latex: 'r = \\pm \\sqrt{a_3 / a_1}',
      },
      {
        id: 'trap-gp-r-one',
        trap: 'Dividing by (1 - r) in general G.P. formulas when r = 1.',
        whyWrong: 'When r = 1, (1 - r) = 0, causing division by zero.',
        correction: 'For r = 1, all terms are equal to a, so a_n = a and S_n = n * a.',
      },
    ],
    rapidRecall: [
      'a_n = a r^{n-1}',
      'a_k * a_{n-k+1} = a_1 * a_n (equidistant product invariance)',
      'b^2 = ac for three terms in G.P.',
      'ln(G.P.) = A.P. for positive terms',
      '7 ratio regimes: r>1, r=1, 0<r<1, r=0, -1<r<0, r=-1, r<-1',
    ],
  },

  // ── Module 05: Sum of Finite Geometric Series & Power Sums ─────────────
  {
    id: 'seq-mod-05',
    number: 5,
    title: 'Sum of Finite Geometric Series & Power Sums',
    shortTitle: 'G.P. Finite Sums',
    priority: 'Very High',
    category: 'Progressions',
    estimatedMinutes: 14,
    conceptSnapshot:
      'The sum S_n of a finite G.P. is established via the Euler/Gauss shift-subtraction multiplier: multiplying S_n by r and subtracting rS_n from S_n cascades an internal collapse where all intermediate terms cancel, leaving (1 - r)S_n = a - a r^n. This yields S_n = a(1 - r^n) / (1 - r) for r != 1. For r = 1, S_n = na. Additional key relations include the product of n terms P_n = (a_1 a_n)^{n/2} and the reciprocal sum S\'_n = S_n / (a^2 r^{n-1}).',
    definitions: [
      {
        term: 'Geometric Series',
        symbol: 'S_n = \\sum_{k=1}^n a r^{k-1} = a + ar + ar^2 + \\dots + ar^{n-1}',
        definition:
          'The sum of the first n terms of a geometric progression.',
      },
      {
        term: 'Shift-Cancellation Principle',
        definition:
          'Multiplying a geometric sum by its ratio r shifts powers of r by 1: subtracting (1 - r)S_n cancels all interior terms ar, ar^2, ..., ar^{n-1}, leaving only the first term minus the post-last term a r^n.',
      },
      {
        term: 'Product of n Terms (Pn)',
        symbol: 'P_n = \\prod_{k=1}^n a_k',
        definition:
          'The product of the first n terms of a G.P., related to S_n and reciprocal sum S\'_n by P_n^2 = (S_n / S\'_n)^n.',
      },
    ],
    formulas: [
      {
        id: 'gp-sum-finite-r-not-one',
        title: 'Sum of Finite G.P. (r != 1)',
        latex: 'S_n = \\frac{a(1 - r^n)}{1 - r} = \\frac{a(r^n - 1)}{r - 1}',
        condition: 'r \\neq 1',
        meaning: 'Use (1 - r^n)/(1 - r) when |r| < 1 and (r^n - 1)/(r - 1) when |r| > 1 for positive denominators.',
        commonMistake: 'Writing r^{n-1} instead of r^n in the numerator.',
      },
      {
        id: 'gp-sum-finite-r-one',
        title: 'Sum of G.P. for r = 1',
        latex: 'S_n = n \\cdot a',
        condition: 'r = 1',
        meaning: 'Constant sequence of n copies of a.',
      },
      {
        id: 'gp-product-n-terms',
        title: 'Product of First n Terms of a G.P.',
        latex: 'P_n = a^n r^{\\frac{n(n-1)}{2}} = \\left( a_1 \\cdot a_n \\right)^{\\frac{n}{2}}',
        meaning: 'Geometric mean raised to the nth power.',
      },
      {
        id: 'gp-reciprocal-sum-relation',
        title: 'Sum of Reciprocals of a G.P.',
        latex: 'S\'_n = \\sum_{k=1}^n \\frac{1}{a_k} = \\frac{S_n}{a^2 r^{n-1}} = \\frac{S_n}{a_1 a_n}',
        meaning: 'The sum of reciprocals is proportional to S_n divided by the product of end terms.',
      },
      {
        id: 'gp-master-product-sum-identity',
        title: 'Master Identity Linking Sn, S\'n and Pn',
        latex: 'P_n^2 = \\left( \\frac{S_n}{S\'_n} \\right)^n',
        meaning: 'Classic JEE/IISER relation connecting sum, reciprocal sum, and product of a finite G.P.',
      },
    ],
    visualKey: 'gp-sum-lab',
    visualCaption:
      'Shift-subtraction visualizer: watch Sn and rSn align, witness complete interior cancellation, and verify the remaining term identity (1 - r)Sn = a(1 - r^n).',
    propertiesAndPatterns: [
      'If S_n, S_{2n}, S_{3n} are the sums of n, 2n, 3n terms of a G.P., then S_n * (S_{3n} - S_{2n}) = (S_{2n} - S_n)^2. (Famous invariant).',
      'The terms grouped into blocks of n: T_1 = S_n, T_2 = S_{2n} - S_n, T_3 = S_{3n} - S_{2n} themselves form a new G.P. with common ratio r^n!',
      'For any G.P., S_n * (1 + r^n) = S_{2n}.',
      'Sum of consecutive powers of a number: 1 + 2 + 4 + ... + 2^{n-1} = 2^n - 1.',
      'Sum of alternating powers: 1 - r + r^2 - r^3 + ... + (-1)^{n-1} r^{n-1} = (1 - (-r)^n) / (1 + r).',
    ],
    shortcuts: [
      {
        title: 'Block Sums Form a G.P.',
        technique: 'When given sums of n, 2n, 3n terms, form the disjoint blocks: B_1 = S_n, B_2 = S_{2n} - S_n, B_3 = S_{3n} - S_{2n}. These blocks are in G.P. with ratio r^n.',
        latex: 'B_2 / B_1 = B_3 / B_2 = r^n',
      },
      {
        title: 'Repeated Digit Numbers as Geometric Series',
        technique: 'A number consisting of n repeated digits d (e.g. 777...7) equals (d/9)(10^n - 1).',
        latex: '\\underbrace{d d \\dots d}_{n \\text{ digits}} = \\frac{d}{9}(10^n - 1)',
      },
    ],
    microExamples: [
      {
        prompt: 'If the sum of first 3 terms of a G.P. is 16 and sum of next 3 terms is 128, find the sum of first 9 terms.',
        steps: [
          'Let B_1 = S_3 = 16.',
          'Next 3 terms: B_2 = S_6 - S_3 = 128.',
          'Since block sums form a G.P., common ratio is R = B_2 / B_1 = 128 / 16 = 8 (which is r^3).',
          'Next block of 3 terms: B_3 = S_9 - S_6 = B_2 * R = 128 * 8 = 1024.',
          'Total sum of 9 terms: S_9 = B_1 + B_2 + B_3 = 16 + 128 + 1024 = 1168.',
        ],
        takeaway: 'Using block G.P. properties eliminates finding the individual values of a and r.',
      },
    ],
    traps: [
      {
        id: 'trap-gp-sum-power',
        trap: 'Writing S_n = a(1 - r^{n-1}) / (1 - r).',
        whyWrong: 'The highest term has power r^{n-1}, so after multiplying by r and subtracting, the uncancelled term is a r^n, not a r^{n-1}.',
        correction: 'The exponent in the numerator is ALWAYS the number of terms n, never n-1.',
        latex: 'S_n = \\frac{a(1 - r^n)}{1 - r}',
      },
      {
        id: 'trap-next-n-terms',
        trap: 'Confusing "sum of next n terms" with S_{2n}.',
        whyWrong: 'The sum of the next n terms is S_{2n} - S_n, whereas S_{2n} is the sum of all 2n terms from the beginning.',
        correction: '\\text{Next } n \\text{ terms} = S_{2n} - S_n = a r^n \\left( \\frac{1 - r^n}{1 - r} \\right) = r^n S_n.',
      },
    ],
    rapidRecall: [
      'S_n = a(1 - r^n) / (1 - r) for r != 1',
      'S_n = na for r = 1',
      'Block sums B_1 = S_n, B_2 = S_{2n} - S_n, B_3 = S_{3n} - S_{2n} form a G.P. with ratio r^n',
      'P_n = (a_1 a_n)^{n/2}',
      'P_n^2 = (S_n / S\'_n)^n where S\'_n is sum of reciprocals',
    ],
  },
];
