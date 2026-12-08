import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  {
    id: 'mod-08',
    number: 8,
    title: 'Properties and Identities of Combinations',
    shortTitle: 'Combination Identities',
    priority: 'Very High',
    category: 'Core Combinatorics',
    estimatedMinutes: 4,
    conceptSnapshot:
      'Combinations obey structural algebraic symmetries and recurrences. Pascal\'s recurrence $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$ forms the backbone of binomial generation, while absorption $\\binom{n}{r} = \\frac{n}{r}\\binom{n-1}{r-1}$ and Vandermonde convolution allow systematic evaluation of complex summation series in IISER IAT.',
    definitions: [
      {
        term: 'Symmetry Property',
        symbol: '\\binom{n}{r} = \\binom{n}{n-r}',
        definition:
          'Choosing $r$ objects to include from $n$ distinct objects is identical to choosing the $n-r$ objects to leave behind.',
        condition: '$0 \\le r \\le n$. If $\\binom{n}{x} = \\binom{n}{y}$, then either $x = y$ or $x + y = n$.',
      },
      {
        term: 'Pascal\'s Recurrence Identity',
        symbol: '\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}',
        definition:
          'Distinguishes a specific marked element $x_0$: either $x_0$ is chosen (leaving $r-1$ to choose from $n-1$) or $x_0$ is omitted (leaving $r$ to choose from $n-1$).',
      },
      {
        term: 'Absorption / Extraction Identity',
        symbol: '\\binom{n}{r} = \\frac{n}{r} \\binom{n-1}{r-1}',
        definition:
          'Pulls the upper and lower indices out of the combination, enabling cancellation with variable multipliers in sums like $\\sum r \\binom{n}{r}$.',
        condition: '$r \\ge 1$.',
      },
      {
        term: 'Vandermonde\'s Convolution',
        symbol: '\\sum_{k=0}^r \\binom{m}{k} \\binom{n}{r-k} = \\binom{m+n}{r}',
        definition:
          'Splits a pool of $m+n$ objects into two groups of sizes $m$ and $n$, choosing $k$ from group 1 and $r-k$ from group 2.',
      },
    ],
    formulas: [
      {
        id: 'c8-f1',
        title: 'Consecutive Index Ratio',
        latex: '\\frac{\\binom{n}{r}}{\\binom{n}{r-1}} = \\frac{n - r + 1}{r}',
        meaning: 'Determines monotonicity of binomial coefficients; strictly > 1 when r < (n+1)/2.',
      },
      {
        id: 'c8-f2',
        title: 'Sum of All Subsets (Full Row Sum)',
        latex: '\\sum_{r=0}^n \\binom{n}{r} = \\binom{n}{0} + \\binom{n}{1} + \\dots + \\binom{n}{n} = 2^n',
        meaning: 'Total number of subsets of an n-element set, obtained by setting x = y = 1 in (x+y)^n.',
      },
      {
        id: 'c8-f3',
        title: 'Even and Odd Index Equipartition',
        latex: '\\sum_{r \\text{ even}} \\binom{n}{r} = \\sum_{r \\text{ odd}} \\binom{n}{r} = 2^{n-1}',
        meaning: 'Half of all non-empty subsets have even cardinality and half have odd cardinality.',
      },
      {
        id: 'c8-f4',
        title: 'Hockey-Stick (Parallel Summation) Identity',
        latex: '\\sum_{i=r}^n \\binom{i}{r} = \\binom{r}{r} + \\binom{r+1}{r} + \\dots + \\binom{n}{r} = \\binom{n+1}{r+1}',
        meaning: 'Summing diagonally downwards in Pascal’s triangle equals the entry down-right.',
      },
      {
        id: 'c8-f5',
        title: 'Sum of Squares of Binomial Coefficients',
        latex: '\\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}',
        meaning: 'Derived from coefficient of x^n in (1+x)^n (x+1)^n = (1+x)^{2n}.',
      },
    ],
    visualKey: 'combination-identities',
    visualCaption:
      'Interactive explorer of symmetry, Pascal addition, hockey-stick diagonal sums, and Vandermonde convolution.',
    comparisonTables: [
      {
        title: 'Crucial Binomial Summation Formulas',
        headers: ['Summation Expression', 'Closed Form', 'Derivation Method', 'Key Application'],
        rows: [
          { cells: ['\\sum_{r=0}^n \\binom{n}{r}', '2^n', 'Substitute x = 1 into (1+x)^n', 'Total number of possible committees/subsets'], isLatexCell: [true, true, false, false] },
          { cells: ['\\sum_{r=0}^n (-1)^r \\binom{n}{r}', '0', 'Substitute x = -1 into (1+x)^n', 'Alternating parity balance (n ≥ 1)'], isLatexCell: [true, true, false, false] },
          { cells: ['\\sum_{r=1}^n r \\binom{n}{r}', 'n 2^{n-1}', 'Differentiate (1+x)^n and set x = 1', 'Weighted expectation / choosing committee leader'], isLatexCell: [true, true, false, false] },
          { cells: ['\\sum_{r=0}^n \\frac{1}{r+1}\\binom{n}{r}', '\\frac{2^{n+1}-1}{n+1}', 'Integrate (1+x)^n from 0 to 1', 'Harmonic and fractional index series'], isLatexCell: [true, true, false, false] },
          { cells: ['\\sum_{r=0}^n \\binom{n}{r}^2', '\\binom{2n}{n}', 'Vandermonde convolution with m = n', 'Selecting n players from 2n contestants'], isLatexCell: [true, true, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Maximum value of $\\binom{n}{r}$: when $n$ is even, maximum occurs at unique $r = n/2$; when $n$ is odd, two equal maxima occur at $r = (n-1)/2$ and $r = (n+1)/2$.',
      'Unimodality: $\\binom{n}{0} < \\binom{n}{1} < \\dots < \\binom{n}{\\lfloor n/2 \\rfloor} = \\dots > \\binom{n}{n}$.',
      'If $\\binom{n}{x} = \\binom{n}{y}$ and $x \\ne y$, then $x + y = n$.',
      'Double index extraction: $\\binom{n}{r} = \\frac{n(n-1)}{r(r-1)} \\binom{n-2}{r-2}$. Useful for evaluating $\\sum r(r-1)\\binom{n}{r} = n(n-1)2^{n-2}$.',
    ],
    shortcuts: [
      {
        title: 'Index Matching in Pascal Equation',
        technique:
          'To apply $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$, check: upper indices MUST be identical ($n$), lower indices MUST differ by exactly $1$ ($r$ and $r-1$). Result takes $(n+1)$ on top and the GREATER of the two bottom indices ($r$).',
        latex: '\\binom{12}{5} + \\binom{12}{4} = \\binom{13}{5}',
      },
      {
        title: 'Telescoping Hockey Stick Trick',
        technique:
          'When summing $\\binom{k}{r}$ where the bottom index $r$ is constant while top $k$ runs from $r$ to $n$, instantly bump BOTH indices by 1: answer is $\\binom{n+1}{r+1}$.',
        latex: '\\sum_{k=2}^{10} \\binom{k}{2} = \\binom{11}{3} = 165',
      },
    ],
    microExamples: [
      {
        prompt: 'If $\\binom{18}{r} = \\binom{18}{r+2}$, find the value of $r$ and hence evaluate $\\binom{r}{5}$.',
        steps: [
          'By symmetry, either $r = r + 2$ (impossible) or $r + (r + 2) = 18$.',
          'Solve: $2r + 2 = 18 \\implies 2r = 16 \\implies r = 8$.',
          'Evaluate $\\binom{8}{5} = \\binom{8}{3} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$.',
        ],
        takeaway: 'Equality of combinations $\\binom{n}{a} = \\binom{n}{b}$ implies $a = b$ or $a + b = n$.',
      },
      {
        prompt: 'Evaluate $\\sum_{r=1}^{10} r \\binom{10}{r}$.',
        steps: [
          'Use absorption identity $r \\binom{10}{r} = 10 \\binom{9}{r-1}$.',
          'Factor 10 out: $10 \\sum_{r=1}^{10} \\binom{9}{r-1} = 10 \\sum_{k=0}^9 \\binom{9}{k}$.',
          'Row sum $\\sum_{k=0}^9 \\binom{9}{k} = 2^9 = 512$.',
          'Multiply: $10 \\times 512 = 5120$.',
        ],
        takeaway: 'Using $r \\binom{n}{r} = n \\binom{n-1}{r-1}$ converts variable linear multiplier into a constant factor $n$.',
      },
    ],
    traps: [
      {
        id: 't-08-1',
        trap: 'Assuming $\\binom{n}{x} = \\binom{n}{y}$ guarantees $x = y$.',
        whyWrong: 'Because of reflection symmetry $\\binom{n}{r} = \\binom{n}{n-r}$, $x + y = n$ is the alternative and common solution in competitive exams.',
        correction: 'Always check both $x = y$ AND $x + y = n$. Reject only if out of bounds.',
        latex: '\\binom{n}{x} = \\binom{n}{y} \\implies x = y \\quad \\text{OR} \\quad x + y = n',
      },
      {
        id: 't-08-2',
        trap: 'Confusing Pascal sum: writing $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r-1}$.',
        whyWrong: 'The bottom index of the sum must be the MAXIMUM of the two lower indices ($r$, not $r-1$).',
        correction: 'The upper index increments by 1; the lower index retains the LARGER value.',
        latex: '\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{\\max(r, r-1)} = \\binom{n+1}{r}',
      },
    ],
    rapidRecall: [
      '$\\binom{n}{r} = \\binom{n}{n-r}$',
      '$\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$',
      '$\\binom{n}{r} = \\frac{n}{r}\\binom{n-1}{r-1}$',
      '$\\frac{\\binom{n}{r}}{\\binom{n}{r-1}} = \\frac{n-r+1}{r}$',
      '$\\sum_{r=0}^n \\binom{n}{r} = 2^n$, $\\sum_{r=0}^n (-1)^r \\binom{n}{r} = 0$',
      '$\\sum_{r \\text{ even}} \\binom{n}{r} = \\sum_{r \\text{ odd}} \\binom{n}{r} = 2^{n-1}$',
      '$\\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}$',
    ],
  },
  {
    id: 'mod-09',
    number: 9,
    title: 'Applications of Permutations and Combinations',
    shortTitle: 'P&C Applications',
    priority: 'Very High',
    category: 'Problem-Solving Patterns',
    estimatedMinutes: 5,
    conceptSnapshot:
      'IISER IAT combinatorics problems typically map to one of five classical paradigms: Committee Selection (with gender/skill quotas), Geometry (lines, triangles, diagonals), Stars and Bars (integer solutions of sums), Group Division & Distribution, and Derangements ($D_n$). Recognizing which archetype a problem belongs to instantly yields the correct formula.',
    definitions: [
      {
        term: 'Stars and Bars (Fictitious Dividers)',
        symbol: '\\binom{n+r-1}{r-1}',
        definition:
          'Method to count non-negative or positive integer solutions to $x_1 + x_2 + \\dots + x_r = n$. Distributes $n$ identical objects into $r$ distinct bins.',
      },
      {
        term: 'Number of Diagonals in an $n$-gon',
        symbol: 'D = \\frac{n(n-3)}{2}',
        definition:
          'Total straight lines formed by $n$ vertices is $\\binom{n}{2}$; subtracting the $n$ perimeter boundary edges leaves the internal diagonals.',
      },
      {
        term: 'Equal Group Division vs Distribution',
        symbol: '\\frac{(m n)!}{(n!)^m m!}',
        definition:
          'Dividing $mn$ distinct objects into $m$ unlabeled groups of equal size $n$. The extra factor $m!$ cancels spurious order of the identical groups.',
      },
      {
        term: 'Derangements ($D_n$)',
        symbol: 'D_n = n! \\sum_{k=0}^n \\frac{(-1)^k}{k!}',
        definition:
          'Permutations of $n$ distinct elements where NO element appears in its original position ($f(i) \\ne i$ for all $i$).',
      },
    ],
    formulas: [
      {
        id: 'c9-f1',
        title: 'Non-Negative Integer Solutions ($x_i \\ge 0$)',
        latex: 'x_1 + x_2 + \\dots + x_r = n \\implies \\text{Solutions} = \\binom{n + r - 1}{r - 1}',
        meaning: 'Distributes n identical items to r distinct receivers, where a receiver may receive 0.',
      },
      {
        id: 'c9-f2',
        title: 'Positive Integer Solutions ($x_i \\ge 1$)',
        latex: 'x_1 + x_2 + \\dots + x_r = n \\implies \\text{Solutions} = \\binom{n - 1}{r - 1}',
        meaning: 'Distributing n identical items such that each of the r receivers gets at least 1.',
      },
      {
        id: 'c9-f3',
        title: 'Geometric Elements from Points',
        latex: '\\text{Straight Lines} = \\binom{n}{2} - \\binom{m}{2} + 1, \\quad \\text{Triangles} = \\binom{n}{3} - \\binom{m}{3}',
        meaning: 'When m out of n points are strictly collinear.',
      },
      {
        id: 'c9-f4',
        title: 'Division into Unequal Groups',
        latex: '\\text{Dividing } (a+b+c) \\text{ items into sizes } a, b, c = \\frac{(a+b+c)!}{a! b! c!}',
        meaning: 'When group sizes a, b, c are mutually distinct.',
      },
      {
        id: 'c9-f5',
        title: 'Derangement Recurrence & Values',
        latex: 'D_n = (n - 1)(D_{n-1} + D_{n-2}) \\implies D_1 = 0, D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44',
        meaning: 'Counts letters placed in completely wrong envelopes.',
      },
    ],
    visualKey: 'decision-tree-applications',
    visualCaption:
      'Interactive visual decision engine diagnosing committee quotas, stars & bars, geometric intersections, and group divisions.',
    comparisonTables: [
      {
        title: 'Comprehensive Paradigm Navigator',
        headers: ['Problem Class', 'Archetypal Phrasing', 'Primary Formula', 'Crucial Watchpoint'],
        rows: [
          { cells: ['Committee with At Least 1 of type X', '"Select 5 people including at least 1 woman"', '\\text{Total} - \\binom{\\text{Men}}{5}', 'Never pick 1 woman first and then 4 freely (double counting!)'], isLatexCell: [false, false, true, false] },
          { cells: ['Stars & Bars (Non-negative)', '"Distribute 10 identical candies to 3 children"', '\\binom{10 + 3 - 1}{3 - 1} = \\binom{12}{2} = 66', 'Applies only to IDENTICAL objects and DISTINCT receivers'], isLatexCell: [false, false, true, false] },
          { cells: ['Stars & Bars (Positive)', '"Each child must receive at least 1 candy"', '\\binom{10 - 1}{3 - 1} = \\binom{9}{2} = 36', 'Lower bound transformation: let y_i = x_i - 1 ≥ 0'], isLatexCell: [false, false, true, false] },
          { cells: ['Unlabeled Group Division', '"Split 12 students into 3 teams of 4"', '\\frac{12!}{(4!)^3 \\times 3!} = 5775', 'Divide by 3! because the 3 teams have equal sizes and no names'], isLatexCell: [false, false, true, false] },
          { cells: ['Labeled Group Distribution', '"Assign 12 students to Room A, B, C (4 each)"', '\\frac{12!}{(4!)^3} = 34650', 'Multiply unlabeled count by 3! because rooms are distinct'], isLatexCell: [false, false, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Intersection of Lines: $n$ straight lines, no two parallel and no three concurrent, intersect at $\\binom{n}{2}$ points and divide the plane into $1 + \\frac{n(n+1)}{2}$ regions.',
      'Intersection of Circles: $n$ circles intersect at at most $2 \\binom{n}{2} = n(n-1)$ points.',
      'Derangement approximation: for large $n$, $D_n \\approx \\text{round}\\left(\\frac{n!}{e}\\right)$.',
      'Lower-bound shifting: if $x_1 \\ge 2, x_2 \\ge 3, x_3 \\ge 0$ with $x_1+x_2+x_3=15$, substitute $y_1 = x_1-2, y_2 = x_2-3, y_3 = x_3$ to get $y_1+y_2+y_3 = 10$, giving $\\binom{10+3-1}{3-1} = \\binom{12}{2} = 66$.',
    ],
    shortcuts: [
      {
        title: 'Number of Handshakes / Round-Robin Matches',
        technique: 'In a group of $n$ people, every pair shakes hands exactly once. The total handshakes is always $\\binom{n}{2} = \\frac{n(n-1)}{2}$.',
        latex: '\\text{Matches} = \\binom{n}{2} = \\frac{n(n-1)}{2}',
      },
      {
        title: 'Instant Derangement Memory Chain',
        technique: 'Memorize the first 5 values: $D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$. In 95% of IISER problems, $n \\le 5$.',
        latex: 'D_1=0, \\; D_2=1, \\; D_3=2, \\; D_4=9, \\; D_5=44',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the number of integral solutions to $x + y + z = 12$ such that $x \\ge 1, y \\ge 2, z \\ge 3$.',
        steps: [
          'Introduce non-negative variables: let $a = x - 1 \\ge 0$, $b = y - 2 \\ge 0$, $c = z - 3 \\ge 0$.',
          'Rewrite equation: $(a + 1) + (b + 2) + (c + 3) = 12 \\implies a + b + c = 6$.',
          'Apply stars & bars for non-negative solutions: $\\binom{N + r - 1}{r - 1} = \\binom{6 + 3 - 1}{3 - 1} = \\binom{8}{2}$.',
          'Compute: $\\binom{8}{2} = \\frac{8 \\times 7}{2} = 28$.',
        ],
        takeaway: 'Always shift bounded variables down to zero before applying the standard stars & bars formula.',
      },
      {
        prompt: 'How many diagonals does a regular decagon (10-gon) have?',
        steps: [
          'A polygon with $n$ vertices has $\\binom{n}{2}$ total lines joining any two vertices.',
          'Subtract the $n$ sides of the polygon: Diagonals $= \\binom{n}{2} - n = \\frac{n(n-3)}{2}$.',
          'Substitute $n = 10$: $\\frac{10 \\times 7}{2} = 35$ diagonals.',
        ],
        takeaway: 'Formula $\\frac{n(n-3)}{2}$ comes from $\\binom{n}{2} - n$.',
      },
    ],
    traps: [
      {
        id: 't-09-1',
        trap: 'Selecting "at least one woman" by choosing 1 woman first and then picking remaining committee members freely.',
        whyWrong: 'This causes massive overcounting. A committee with women $W_1, W_2$ is counted once when $W_1$ is picked first and $W_2$ later, and again when $W_2$ is picked first and $W_1$ later.',
        correction: 'Use Complementary Counting (Total − No Women) OR mutually exclusive cases (1 woman + 2 women + ...).',
        latex: '\\text{Correct} = \\binom{\\text{Total}}{k} - \\binom{\\text{Men}}{k}',
      },
      {
        id: 't-09-2',
        trap: 'Forgetting to divide by $k!$ when dividing objects into $k$ groups of EQUAL size.',
        whyWrong: 'If group sizes are equal and the groups have no names (unlabeled), permuting the groups among themselves yields the exact same partition.',
        correction: 'Divide by $k!$ for equal unlabeled groups. If groups are labeled (e.g. given to Person A, B, C), multiply back by $k!$.',
        latex: '\\text{Unlabeled} = \\frac{(k m)!}{(m!)^k k!}, \\quad \\text{Labeled} = \\frac{(k m)!}{(m!)^k}',
      },
    ],
    rapidRecall: [
      '$x_1+\\dots+x_r = n, x_i \\ge 0 \\implies \\binom{n+r-1}{r-1}$',
      '$x_1+\\dots+x_r = n, x_i \\ge 1 \\implies \\binom{n-1}{r-1}$',
      'Polygon diagonals: $D = \\frac{n(n-3)}{2}$',
      'Collinear lines: $\\binom{n}{2} - \\binom{m}{2} + 1$; triangles: $\\binom{n}{3} - \\binom{m}{3}$',
      'Derangements: $D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$',
      'Division into equal groups: divide by $k!$ for unlabeled; do not divide for labeled',
    ],
  },
  {
    id: 'mod-10',
    number: 10,
    title: 'Binomial Theorem and Its Derivation',
    shortTitle: 'Binomial Theorem',
    priority: 'Very High',
    category: 'Binomial Theory',
    estimatedMinutes: 4,
    conceptSnapshot:
      'The Binomial Theorem expands any integer power of a binomial sum $(a+b)^n$ into a sum of $n+1$ homogeneous monomial terms. Derived via combinatorial selection—choosing either $a$ or $b$ from each of the $n$ identical factors $(a+b)$—its coefficients are given by combinations $\\binom{n}{r}$.',
    definitions: [
      {
        term: 'Binomial Expansion Statement',
        symbol: '(a + b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r',
        definition:
          'For any positive integer $n$ and any real or complex numbers $a, b$, the expansion consists of $n+1$ terms where the sum of exponents of $a$ and $b$ in every term is identically $n$.',
        condition: '$n \\in \\mathbb{N}$, $r \\in \\{0, 1, 2, \\dots, n\\}$.',
      },
      {
        term: 'Combinatorial Derivation Logic',
        symbol: '(a+b)(a+b)\\dots(a+b)',
        definition:
          'When multiplying $n$ brackets, each term is formed by choosing either $a$ or $b$ from each bracket. The term $a^{n-r}b^r$ is formed whenever we choose $b$ from exactly $r$ brackets and $a$ from the remaining $n-r$ brackets. There are $\\binom{n}{r}$ ways to make this choice.',
      },
      {
        term: 'Homogeneity Property',
        symbol: '\\deg(a^{n-r}b^r) = (n-r) + r = n',
        definition:
          'Every term in the expansion of $(a+b)^n$ has total degree exactly $n$.',
      },
    ],
    formulas: [
      {
        id: 'c10-f1',
        title: 'Full Expanded Form of $(a + b)^n$',
        latex: '(a + b)^n = \\binom{n}{0}a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\dots + \\binom{n}{n}b^n',
        meaning: 'First term has maximum power of a; power of a decreases by 1 while b increases by 1.',
      },
      {
        id: 'c10-f2',
        title: 'Alternating Binomial Expansion $(a - b)^n$',
        latex: '(a - b)^n = \\sum_{r=0}^n (-1)^r \\binom{n}{r} a^{n-r} b^r = \\binom{n}{0}a^n - \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 - \\dots',
        meaning: 'Even powers of b have positive sign; odd powers of b have negative sign.',
      },
      {
        id: 'c10-f3',
        title: 'Standard $(1 + x)^n$ Unit Form',
        latex: '(1 + x)^n = \\sum_{r=0}^n \\binom{n}{r} x^r = \\binom{n}{0} + \\binom{n}{1}x + \\binom{n}{2}x^2 + \\dots + \\binom{n}{n}x^n',
        meaning: 'Most useful formulation for calculus operations (differentiation and integration).',
      },
      {
        id: 'c10-f4',
        title: 'Sum & Difference Pair Identities',
        latex: '(a+b)^n + (a-b)^n = 2 [\\binom{n}{0}a^n + \\binom{n}{2}a^{n-2}b^2 + \\dots], \\quad (a+b)^n - (a-b)^n = 2 [\\binom{n}{1}a^{n-1}b + \\dots]',
        meaning: 'Sum retains even powers of b; difference retains odd powers of b.',
      },
    ],
    visualKey: 'binomial-builder',
    visualCaption:
      'Interactive $(a \\pm b)^n$ binomial expansion builder showing term coefficients, power gradients, and parity.',
    comparisonTables: [
      {
        title: 'Essential Features of $(a+b)^n$ Expansion',
        headers: ['Feature', 'Mathematical Rule / Value', 'Explanation / Significance'],
        rows: [
          { cells: ['Number of Terms', 'n + 1', 'Index r runs from 0 to n inclusive'], isLatexCell: [false, true, false] },
          { cells: ['Sum of Exponents', '(n - r) + r = n', 'Every individual term is homogeneous of degree n'], isLatexCell: [false, true, false] },
          { cells: ['Equidistant Coefficients', '\\binom{n}{r} = \\binom{n}{n-r}', 'Coefficients from the beginning and end are equal'], isLatexCell: [false, true, false] },
          { cells: ['Signs in (a - b)^n', '(-1)^r', 'Terms with odd index r carry a minus sign'], isLatexCell: [false, true, false] },
          { cells: ['Sum of Coefficients', '2^n \\text{ in } (1+1)^n', 'Found by substituting all variables = 1'], isLatexCell: [false, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Number of terms in $(a+b+c)^n$: given by multinomial partition $\\binom{n + 3 - 1}{3 - 1} = \\binom{n+2}{2} = \\frac{(n+1)(n+2)}{2}$.',
      'Number of terms in $(a_1 + a_2 + \\dots + a_k)^n$: exactly $\\binom{n+k-1}{k-1}$.',
      'The number of terms in $(a+b)^n + (a-b)^n$: if $n$ is even, $\\frac{n}{2} + 1$; if $n$ is odd, $\\frac{n+1}{2}$.',
      'The number of terms in $(a+b)^n - (a-b)^n$: if $n$ is even, $\\frac{n}{2}$; if $n$ is odd, $\\frac{n+1}{2}$.',
    ],
    shortcuts: [
      {
        title: 'Sum of All Coefficients Shortcut',
        technique:
          'To find the sum of all coefficients in any polynomial or binomial $(c_1 x + c_2 y + \\dots)^n$, substitute $x = y = 1$.',
        latex: '\\text{Sum of coeffs of } (3x - 2y)^7 = (3(1) - 2(1))^7 = 1^7 = 1',
      },
      {
        title: 'Fast Term Count for Coupled Powers',
        technique:
          'For $(x + a)^n + (x - a)^n$, the number of surviving terms after cancellation is $\\lfloor n/2 \\rfloor + 1$.',
        latex: '(x + a)^{100} + (x - a)^{100} \\implies \\frac{100}{2} + 1 = 51 \\text{ terms}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the number of terms in the expansion of $(x + y + z)^{10}$.',
        steps: [
          'Recognize this as a multinomial expansion $(x_1 + x_2 + x_3)^n$ with $n = 10, k = 3$.',
          'Each distinct term corresponds to a non-negative integer solution of $p_1 + p_2 + p_3 = 10$.',
          'Use stars and bars: $\\binom{n + k - 1}{k - 1} = \\binom{10 + 3 - 1}{3 - 1} = \\binom{12}{2}$.',
          'Compute: $\\frac{12 \\times 11}{2} = 66$ terms.',
        ],
        takeaway: 'Number of terms in a $k$-nomial power $n$ is given by $\\binom{n+k-1}{k-1}$.',
      },
      {
        prompt: 'Evaluate $(\\sqrt{2} + 1)^5 - (\\sqrt{2} - 1)^5$.',
        steps: [
          'Use $(a+b)^5 - (a-b)^5 = 2[\\binom{5}{1}a^4 b + \\binom{5}{3}a^2 b^3 + \\binom{5}{5}b^5]$.',
          'Substitute $a = \\sqrt{2}, b = 1$: $2[5(\\sqrt{2})^4(1) + 10(\\sqrt{2})^2(1)^3 + 1(1)^5]$.',
          'Calculate: $2[5(4) + 10(2) + 1] = 2[20 + 20 + 1] = 2[41] = 82$.',
        ],
        takeaway: 'Coupled conjugate expansion cancels radical terms and produces a pure integer rapidly.',
      },
    ],
    traps: [
      {
        id: 't-10-1',
        trap: 'Saying $(a+b)^n$ has $n$ terms.',
        whyWrong: 'The index $r$ ranges from $0$ to $n$, which comprises $n - 0 + 1 = n + 1$ distinct terms.',
        correction: 'Always remember that power $n$ yields $n+1$ terms.',
        latex: '\\text{Number of terms in } (a+b)^n = n + 1',
      },
      {
        id: 't-10-2',
        trap: 'Applying $\\binom{n+k-1}{k-1}$ to $(1 + x + x^2)^n$ to count terms.',
        whyWrong: 'Powers of $x$ overlap! For example, $x^1 \\cdot x^1 = x^2 \\cdot 1 = x^2$. The variables are NOT independent.',
        correction: 'Expand $(1 + x + x^2)^n = c_0 + c_1 x + \\dots + c_{2n} x^{2n}$. The powers of $x$ range continuously from $0$ to $2n$, giving $2n + 1$ terms.',
        latex: '\\text{Terms in } (1 + x + x^2)^n = 2n + 1',
      },
    ],
    rapidRecall: [
      '$(a+b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r$',
      'Total number of terms is $n+1$',
      'Sum of coefficients: set all variables $= 1$',
      '$(a+b)^n + (a-b)^n = 2[T_1 + T_3 + T_5 + \\dots]$',
      '$(a+b)^n - (a-b)^n = 2[T_2 + T_4 + T_6 + \\dots]$',
      'Terms in $(a_1+\\dots+a_k)^n = \\binom{n+k-1}{k-1}$ (for independent variables)',
    ],
  },
  {
    id: 'mod-11',
    number: 11,
    title: "Pascal's Triangle and Binomial Coefficients",
    shortTitle: "Pascal's Triangle",
    priority: 'High',
    category: 'Binomial Theory',
    estimatedMinutes: 3,
    conceptSnapshot:
      "Pascal's Triangle is the geometric array of binomial coefficients $\\binom{n}{r}$ arranged in triangular rows $n \\ge 0$. Each interior number is the sum of the two directly above it. The triangle exhibits profound symmetries, sum rules, Fibonacci diagonals, and maximum coefficient structures vital for competitive examinations.",
    definitions: [
      {
        term: "Pascal's Triangle Construction Rule",
        symbol: '\\binom{n}{r} = \\binom{n-1}{r-1} + \\binom{n-1}{r}',
        definition:
          'Row $n$ has $n+1$ entries with outer boundaries equal to 1 ($\\binom{n}{0} = \\binom{n}{n} = 1$). Each inner element is the direct sum of the two numbers in row $n-1$ situated immediately above-left and above-right.',
      },
      {
        term: 'Central / Maximum Binomial Coefficient',
        symbol: '\\binom{n}{\\lfloor n/2 \\rfloor}',
        definition:
          'Because coefficients increase strictly up to the center and then mirror symmetrically, the central coefficient(s) are strictly the largest in any row.',
      },
      {
        term: 'Shallow Diagonals (Fibonacci Sequence)',
        symbol: 'F_{n+1} = \\sum_{k=0}^{\\lfloor n/2 \\rfloor} \\binom{n-k}{k}',
        definition:
          'Summing the numbers along the shallow rising diagonals of Pascal’s triangle generates the Fibonacci numbers $1, 1, 2, 3, 5, 8, 13, \\dots$.',
      },
    ],
    formulas: [
      {
        id: 'c11-f1',
        title: 'Row Sum Identity',
        latex: '\\sum_{r=0}^n \\binom{n}{r} = 2^n',
        meaning: 'Row n sums to exactly 2^n; row 0 sums to 1, row 1 to 2, row 2 to 4, row 3 to 8, etc.',
      },
      {
        id: 'c11-f2',
        title: 'Maximum Binomial Coefficient Rule',
        latex: '\\max_{0 \\le r \\le n} \\binom{n}{r} = \\begin{cases} \\binom{n}{n/2} & \\text{if } n \\text{ is even (unique)} \\\\[6pt] \\binom{n}{\\frac{n-1}{2}} = \\binom{n}{\\frac{n+1}{2}} & \\text{if } n \\text{ is odd (two equal maxima)} \\end{cases}',
        meaning: 'Crucial for determining the greatest binomial coefficient in expansions.',
      },
      {
        id: 'c11-f3',
        title: 'Sierpinski Fractal Parity Pattern',
        latex: '\\binom{n}{r} \\equiv 1 \\pmod 2 \\iff (r \\text{ AND } n) = r \\; \\text{(bitwise)}',
        meaning: 'Lucas Theorem consequence: an odd coefficient occurs when the binary representation of r is a subset of n.',
      },
    ],
    visualKey: 'pascals-triangle',
    visualCaption:
      "Interactive Pascal's Triangle with row summation counters, parent element highlighting, and symmetry axes.",
    comparisonTables: [
      {
        title: "Pascal's Triangle Row Directory",
        headers: ['Row Index $n$', 'Binomial Expansion of $(1+x)^n$', 'Sequence of Coefficients', 'Row Sum $2^n$'],
        rows: [
          { cells: ['0', '1', '1', '2^0 = 1'], isLatexCell: [true, true, true, true] },
          { cells: ['1', '1 + x', '1, \\; 1', '2^1 = 2'], isLatexCell: [true, true, true, true] },
          { cells: ['2', '1 + 2x + x^2', '1, \\; 2, \\; 1', '2^2 = 4'], isLatexCell: [true, true, true, true] },
          { cells: ['3', '1 + 3x + 3x^2 + x^3', '1, \\; 3, \\; 3, \\; 1', '2^3 = 8'], isLatexCell: [true, true, true, true] },
          { cells: ['4', '1 + 4x + 6x^2 + 4x^3 + x^4', '1, \\; 4, \\; 6, \\; 4, \\; 1', '2^4 = 16'], isLatexCell: [true, true, true, true] },
          { cells: ['5', '1 + 5x + 10x^2 + 10x^3 + 5x^4 + x^5', '1, \\; 5, \\; 10, \\; 10, \\; 5, \\; 1', '2^5 = 32'], isLatexCell: [true, true, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Horizontal symmetry: every row reads identically backwards and forwards due to $\\binom{n}{r} = \\binom{n}{n-r}$.',
      'Prime Rows: if $p$ is a prime number, every entry in row $p$ (except the boundary $1$s) is divisible by $p$.',
      'The Hockey-Stick pattern: a diagonal line of numbers starting from the border and turning $90^\\circ$ down-right at the end satisfies $\\sum_{k=r}^n \\binom{k}{r} = \\binom{n+1}{r+1}$.',
    ],
    shortcuts: [
      {
        title: 'Instant Central Coefficient Identification',
        technique:
          'For $(1+x)^{2n}$, the maximum binomial coefficient is always $\\binom{2n}{n}$. For $(1+x)^{2n+1}$, the two equal maxima are $\\binom{2n+1}{n}$ and $\\binom{2n+1}{n+1}$.',
        latex: '\\max \\text{ in } (1+x)^{12} = \\binom{12}{6} = 924',
      },
      {
        title: 'Consecutive Coefficient Ratio Check',
        technique:
          'To test where coefficients stop growing, solve $\\frac{T_{r+1}}{T_r} \\ge 1 \\iff \\frac{n-r+1}{r} \\ge 1 \\iff r \\le \\frac{n+1}{2}$.',
      },
    ],
    microExamples: [
      {
        prompt: 'Which binomial coefficient in the expansion of $(1+x)^{14}$ has the greatest value?',
        steps: [
          'Identify the power: $n = 14$, which is an even integer.',
          'For even $n$, there is a unique maximum coefficient at $r = n / 2 = 14 / 2 = 7$.',
          'The greatest coefficient is $\\binom{14}{7} = \\frac{14!}{7! 7!} = 3432$.',
        ],
        takeaway: 'Even power has 1 unique maximum at $r = n/2$.',
      },
    ],
    traps: [
      {
        id: 't-11-1',
        trap: 'Confusing "greatest binomial coefficient" with "numerically greatest term".',
        whyWrong: 'The binomial coefficient is strictly $\\binom{n}{r}$ and depends only on $n$. The numerically greatest term depends on $a$ and $b$ (e.g. $(2 + 5x)^{10}$) and requires calculating $|T_{r+1} / T_r| \\ge 1$.',
        correction: 'Binomial coefficient is independent of the numerical values of the variables; term value depends on them.',
      },
    ],
    rapidRecall: [
      '$\\binom{n}{r} = \\binom{n-1}{r-1} + \\binom{n-1}{r}$',
      'Row sum: $\\sum_{r=0}^n \\binom{n}{r} = 2^n$',
      'Maximum coefficient for even $n$: $\\binom{n}{n/2}$',
      'Maximum coefficients for odd $n$: $\\binom{n}{(n-1)/2}$ and $\\binom{n}{(n+1)/2}$',
      'Fibonacci numbers appear along shallow diagonals',
    ],
  },
  {
    id: 'mod-12',
    number: 12,
    title: 'General Term and Coefficient Extraction',
    shortTitle: 'General Term & Extraction',
    priority: 'Very High',
    category: 'Core Techniques',
    estimatedMinutes: 5,
    conceptSnapshot:
      'The general term $T_{r+1} = \\binom{n}{r} a^{n-r} b^r$ is the single most powerful analytical weapon in binomial expansions. It enables extracting the coefficient of any target power $x^k$, locating the term independent of $x$ ($x^0$), finding the $k$-th term from the end, and proving non-existence of specific powers in rational binomial expressions.',
    definitions: [
      {
        term: 'General Term ($T_{r+1}$)',
        symbol: 'T_{r+1} = \\binom{n}{r} a^{n-r} b^r',
        definition:
          'Represents the $(r+1)$-th term in the binomial expansion of $(a+b)^n$, running from $r = 0$ (1st term) to $r = n$ ($(n+1)$-th term).',
        condition: '$0 \\le r \\le n$ and $r \\in \\mathbb{Z}$.',
      },
      {
        term: 'Term Independent of $x$ (Constant Term)',
        symbol: 'x^0',
        definition:
          'The specific term in an expansion containing powers of $x$ and $1/x$ where the net exponent of $x$ equals exactly zero.',
        condition: 'The exponent equation $E(r) = 0$ must yield an integer solution $r \\in \\{0, 1, \\dots, n\\}$. If $r$ is fractional or out of range, no constant term exists (coefficient = 0).',
      },
      {
        term: '$k$-th Term from the End',
        symbol: 'T_{n - k + 2}',
        definition:
          'In an expansion of $n+1$ total terms, counting $k$ terms backward from the end is mathematically identical to the $(n - k + 2)$-th term from the beginning.',
      },
    ],
    formulas: [
      {
        id: 'c12-f1',
        title: 'Master Algebraic Power Formula for $(a x^p + b x^{-q})^n$',
        latex: 'T_{r+1} = \\binom{n}{r} a^{n-r} b^r x^{p(n-r) - q r} = \\binom{n}{r} a^{n-r} b^r x^{n p - r(p + q)}',
        meaning: 'Exponent of x is E(r) = np - r(p+q). Set E(r) = target power to solve for r instantly.',
      },
      {
        id: 'c12-f2',
        title: 'Instant $r$-Formula for Term Independent of $x$',
        latex: 'n p - r(p + q) = 0 \\implies r = \\frac{n p}{p + q}',
        meaning: 'Constant term exists if and only if np is divisible by (p+q).',
      },
      {
        id: 'c12-f3',
        title: 'Term from End Conversion',
        latex: 'k\\text{-th term from end in } (a+b)^n = k\\text{-th term from beginning in } (b+a)^n = T_{n - k + 2}',
        meaning: 'Simply swap the positions of a and b to convert end queries into standard front queries.',
      },
    ],
    visualKey: 'general-term-lab',
    visualCaption:
      'Interactive extraction lab: dial powers and rational exponents to isolate coefficients and test for constant terms.',
    comparisonTables: [
      {
        title: 'Target Extraction Solver Matrix',
        headers: ['Target Power Query', 'Condition on Exponent $E(r)$', 'Validation Check', 'Exam Outcome if Invalid'],
        rows: [
          { cells: ['Coefficient of $x^k$', 'n p - r(p + q) = k', 'r = \\frac{n p - k}{p + q} \\in \\{0, 1, \\dots, n\\}', 'Coefficient is 0 (term absent)'], isLatexCell: [true, true, true, false] },
          { cells: ['Term independent of $x$', 'n p - r(p + q) = 0', 'r = \\frac{n p}{p + q} \\in \\mathbb{Z} \\cap [0, n]', 'No constant term exists'], isLatexCell: [true, true, true, false] },
          { cells: ['Negative power $x^{-m}$', 'n p - r(p + q) = -m', 'r = \\frac{n p + m}{p + q} \\in \\mathbb{Z}', 'Coefficient is 0'], isLatexCell: [true, true, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Crucial Index Offset: the $m$-th term has index $r = m - 1$. For example, the 5th term ($T_5$) has $r = 4$.',
      'Sign Alternation: for $(a - b)^n$, $T_{r+1} = (-1)^r \\binom{n}{r} a^{n-r} b^r$. Never drop the $(-1)^r$ factor!',
      'Multinomial General Term: for $(a + b + c)^n$, the general term is $\\frac{n!}{p! q! r!} a^p b^q c^r$ with $p + q + r = n$.',
    ],
    shortcuts: [
      {
        title: 'Direct $r$ Extraction for $(a x^p + b / x^q)^n$',
        technique:
          'To find the coefficient of $x^k$, skip writing full expansion: calculate $r = \\frac{n p - k}{p + q}$. If $r$ is an integer in $[0, n]$, evaluate $T_{r+1}$; otherwise answer is 0.',
        latex: 'r = \\frac{n p - k}{p + q}',
      },
      {
        title: 'Constant Term Divisibility Rule',
        technique:
          'In $(x + 1/x)^n$, a term independent of $x$ exists IF AND ONLY IF $n$ is EVEN. If $n$ is odd, the constant term is strictly 0.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the term independent of $x$ in the expansion of $\\left(2x^2 - \\frac{1}{x}\\right)^9$.',
        steps: [
          'Identify parameters: $n = 9, p = 2, q = 1, a = 2, b = -1$.',
          'Calculate $r$: $r = \\frac{n p}{p + q} = \\frac{9 \\times 2}{2 + 1} = \\frac{18}{3} = 6$.',
          'Since $r = 6$ is an integer $\\le 9$, the constant term is $T_{6+1} = T_7$.',
          'Evaluate: $T_7 = \\binom{9}{6} (2x^2)^{9-6} \\left(-\\frac{1}{x}\\right)^6 = \\binom{9}{3} 2^3 (-1)^6 (x^6 \\cdot x^{-6})$.',
          'Compute: $\\binom{9}{3} = 84$, $2^3 = 8$, so $T_7 = 84 \\times 8 = 672$.',
        ],
        takeaway: 'Formula $r = \\frac{np}{p+q}$ directly yields $r = 6$ in seconds without writing long algebra.',
      },
      {
        prompt: 'Find the 4th term from the end in the expansion of $\\left(\\frac{x^3}{2} - \\frac{2}{x^2}\\right)^9$.',
        steps: [
          'The $k$-th term from the end is the $(n - k + 2)$-th term from the beginning.',
          'Here $n = 9, k = 4 \\implies 9 - 4 + 2 = 7$-th term ($T_7$, so $r = 6$).',
          'Equivalently, expand $\\left(-\\frac{2}{x^2} + \\frac{x^3}{2}\\right)^9$ from the beginning and find $T_4$ ($r = 3$).',
          'Using $T_7$ in original: $\\binom{9}{6}\\left(\\frac{x^3}{2}\\right)^3\\left(-\\frac{2}{x^2}\\right)^6 = 84 \\cdot \\frac{x^9}{8} \\cdot \\frac{64}{x^{12}} = 672 x^{-3}$.',
        ],
        takeaway: 'Converting "from end" to "from beginning" prevents orientation errors.',
      },
    ],
    traps: [
      {
        id: 't-12-1',
        trap: 'Using $r = k$ when asked for the $k$-th term (e.g., using $r = 5$ for the 5th term).',
        whyWrong: 'The general term is $T_{r+1}$. Therefore, the 5th term has $r = 4$, the 1st term has $r = 0$.',
        correction: 'Always set $r = k - 1$ for the $k$-th term.',
        latex: 'k\\text{-th term } T_k \\implies r = k - 1',
      },
      {
        id: 't-12-2',
        trap: 'Ignoring the negative sign inside $b$ (e.g. taking $b = 1/x$ instead of $-1/x$).',
        whyWrong: 'If $r$ is odd, the term will have a negative sign. Dropping the minus produces the opposite sign.',
        correction: 'Write $(a - b)^n$ as $(a + (-b))^n$ and retain $(-1)^r$ in every calculation.',
      },
    ],
    rapidRecall: [
      'General term: $T_{r+1} = \\binom{n}{r} a^{n-r} b^r$',
      'For $(a x^p + b x^{-q})^n$: exponent of $x$ is $n p - r(p+q)$',
      'Term independent of $x$: $r = \\frac{n p}{p + q}$',
      'Coefficient of $x^k$: $r = \\frac{n p - k}{p + q}$',
      '$k$-th term from end is $(n - k + 2)$-th term from beginning',
      'If $r \\notin \\mathbb{Z}$ or $r \\notin [0, n]$, the coefficient is 0',
    ],
  },
  {
    id: 'mod-13',
    number: 13,
    title: 'Middle Terms in Binomial Expansion',
    shortTitle: 'Middle Terms',
    priority: 'Very High',
    category: 'Core Techniques',
    estimatedMinutes: 4,
    conceptSnapshot:
      'Because the binomial coefficients follow a symmetric unimodal distribution, the middle terms possess the largest binomial coefficients. The number and position of middle terms depend strictly on the parity of $n$: an even power $n = 2m$ yields 1 unique middle term, while an odd power $n = 2m+1$ yields 2 equal-coefficient middle terms.',
    definitions: [
      {
        term: 'Middle Term Position (Even $n = 2m$)',
        symbol: 'T_{\\frac{n}{2} + 1}',
        definition:
          'When $n$ is even, there are $n+1$ (odd) total terms. There is exactly 1 central term: the $(\\frac{n}{2} + 1)$-th term ($r = n/2$).',
      },
      {
        term: 'Middle Term Positions (Odd $n = 2m+1$)',
        symbol: 'T_{\\frac{n+1}{2}} \\quad \\text{and} \\quad T_{\\frac{n+3}{2}}',
        definition:
          'When $n$ is odd, there are $n+1$ (even) total terms. There are exactly 2 middle terms: the $\\frac{n+1}{2}$-th and $\\frac{n+3}{2}$-th terms ($r = \\frac{n-1}{2}$ and $r = \\frac{n+1}{2}$).',
      },
      {
        term: 'Numerically Greatest Term (NGT)',
        symbol: '|T_{r+1}| \\ge |T_r| \\quad \\text{and} \\quad |T_{r+1}| \\ge |T_{r+2}|',
        definition:
          'The term whose absolute value is largest when specific numerical values are assigned to $a$ and $b$ in $(a+b)^n$. Distinct from the middle term!',
      },
    ],
    formulas: [
      {
        id: 'c13-f1',
        title: 'Single Middle Term Formula ($n$ even)',
        latex: 'T_{\\text{mid}} = T_{\\frac{n}{2} + 1} = \\binom{n}{n/2} a^{n/2} b^{n/2}',
        meaning: 'Binomial coefficient is the unique maximum of row n.',
      },
      {
        id: 'c13-f2',
        title: 'Twin Middle Terms Formula ($n$ odd)',
        latex: 'T_{\\text{mid}, 1} = T_{\\frac{n+1}{2}} = \\binom{n}{\\frac{n-1}{2}} a^{\\frac{n+1}{2}} b^{\\frac{n-1}{2}}, \\quad T_{\\text{mid}, 2} = T_{\\frac{n+3}{2}} = \\binom{n}{\\frac{n+1}{2}} a^{\\frac{n-1}{2}} b^{\\frac{n+1}{2}}',
        meaning: 'Both terms have identical binomial coefficients since C(n, (n-1)/2) = C(n, (n+1)/2).',
      },
      {
        id: 'c13-f3',
        title: 'Numerically Greatest Term Solver for $(1 + x)^n$',
        latex: 'r = \\left\\lfloor \\frac{(n + 1)|x|}{|x| + 1} \\right\\rfloor',
        meaning: 'If expression is an integer m, both Tm and Tm+1 are equal and greatest. If fractional, unique greatest is T_floor+1.',
      },
    ],
    visualKey: 'middle-terms-ribbon',
    visualCaption:
      'Horizontal term sequence ribbon highlighting single middle term for even n and twin middle terms for odd n.',
    comparisonTables: [
      {
        title: 'Even vs Odd Power Middle Term Rule',
        headers: ['Property', 'Even Power $n = 2m$', 'Odd Power $n = 2m + 1$'],
        rows: [
          { cells: ['Total Terms ($n+1$)', 'Odd number of terms (2m + 1)', 'Even number of terms (2m + 2)'], isLatexCell: [false, false, false] },
          { cells: ['Number of Middle Terms', 'Exactly ONE middle term', 'Exactly TWO middle terms'], isLatexCell: [false, false, false] },
          { cells: ['Middle Term Index', 'T_{m+1} = T_{\\frac{n}{2} + 1}', 'T_{m+1} \\text{ and } T_{m+2}'], isLatexCell: [true, true, true] },
          { cells: ['Value of $r$', 'r = n / 2', 'r = \\frac{n-1}{2} \\; \\text{ and } \\; r = \\frac{n+1}{2}'], isLatexCell: [true, true, true] },
          { cells: ['Example ($n=8$ vs $n=9$)', 'n=8 \\implies T_5 \\text{ is middle}', 'n=9 \\implies T_5, T_6 \\text{ are middle}'], isLatexCell: [false, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Maximum coefficient magnitude: in the expansion of $(1+x)^n$, the middle term has the largest coefficient of all terms.',
      'Symmetry of middle term in $(x + 1/x)^{2n}$: the middle term is $T_{n+1} = \\binom{2n}{n} x^0 = \\binom{2n}{n}$, which is independent of $x$!',
      'In $(a - b)^n$ with odd $n$, the two middle terms have opposite signs: one is positive and the other is negative.',
    ],
    shortcuts: [
      {
        title: 'Instant Middle Index for Any Power',
        technique:
          'Add 1 to $n$: if $n+1$ is odd, divide by 2 and add 1/2 (giving the integer $\\frac{n}{2}+1$). If $n+1$ is even, the two middle terms are simply $\\frac{n+1}{2}$ and $\\frac{n+1}{2} + 1$.',
      },
      {
        title: 'Constant Middle Term in Inverted Variables',
        technique:
          'For $\\left(x + \\frac{a}{x}\\right)^{2n}$, the middle term is ALWAYS constant and equals $\\binom{2n}{n} a^n$.',
        latex: 'T_{\\text{mid}} = \\binom{2n}{n} a^n',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the middle term in the expansion of $\\left(\\frac{x}{3} + 9y\\right)^{10}$.',
        steps: [
          'Power $n = 10$, which is even. Total terms $= 11$.',
          'Number of middle terms $= 1$, located at $T_{\\frac{10}{2} + 1} = T_6$ ($r = 5$).',
          'Formula: $T_6 = \\binom{10}{5} \\left(\\frac{x}{3}\\right)^5 (9y)^5$.',
          'Notice $\\left(\\frac{1}{3}\\right)^5 \\times 9^5 = \\left(\\frac{9}{3}\\right)^5 = 3^5 = 243$.',
          'Compute: $\\binom{10}{5} = 252$. Thus $T_6 = 252 \\times 243 \\, x^5 y^5 = 61236 \\, x^5 y^5$.',
        ],
        takeaway: 'Combine numerical fractions early before multiplying large factorials.',
      },
    ],
    traps: [
      {
        id: 't-13-1',
        trap: 'Assuming that odd $n$ has 1 middle term because $n$ is "odd".',
        whyWrong: 'If $n$ is odd, the number of terms is $n+1$, which is EVEN! An even set of terms has two middle elements.',
        correction: 'Check the parity of $n+1$ (the total terms), not just $n$.',
      },
    ],
    rapidRecall: [
      'Even $n \\implies 1$ middle term: $T_{\\frac{n}{2} + 1}$ ($r = n/2$)',
      'Odd $n \\implies 2$ middle terms: $T_{\\frac{n+1}{2}}$ and $T_{\\frac{n+3}{2}}$',
      'Middle terms carry the maximum binomial coefficient $\\binom{n}{\\lfloor n/2 \\rfloor}$',
      'For $(x + 1/x)^{2n}$, the middle term is independent of $x$ and equals $\\binom{2n}{n}$',
    ],
  },
  {
    id: 'mod-14',
    number: 14,
    title: 'Applications and Binomial Identities',
    shortTitle: 'Binomial Applications & Identities',
    priority: 'Very High',
    category: 'Advanced Mastery',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Binomial expansion is a powerhouse for number-theoretic divisibility, finding large-power remainders, calculating fractional approximations via $(1+x)^n \\approx 1 + nx$, isolating integer/fractional parts ($I + f$), and summing advanced series via calculus (differentiation & integration). These methods regularly appear in IISER IAT to test deep mathematical maturity.',
    definitions: [
      {
        term: 'Divisibility and Remainder Arithmetic',
        symbol: 'a^n = (1 + k)^n \\equiv 1 + n k \\pmod{k^2}',
        definition:
          'Expressing the base in terms of the divisor (e.g., $7^{100} = (8 - 1)^{100}$ or $(1 + 48)^{50}$) and expanding binomially to discard all terms containing high powers of the modulus.',
      },
      {
        term: 'Integer and Fractional Part Technique ($I + f$)',
        symbol: '(a + \\sqrt{b})^n + (a - \\sqrt{b})^n = \\text{Even Integer}',
        definition:
          'Used to prove divisibility or find $\\lfloor (a+\\sqrt{b})^n \\rfloor$. Since $0 < a - \\sqrt{b} < 1$, its power $f\' = (a - \\sqrt{b})^n \\in (0, 1)$, establishing $f + f\' = 1$ and $I = \\text{Even Integer} - 1$.',
      },
      {
        term: 'Small-$x$ Binomial Approximation',
        symbol: '(1 + x)^n \\approx 1 + n x + \\frac{n(n-1)}{2} x^2',
        definition:
          'When $|x| \\ll 1$, higher powers $x^3, x^4, \\dots$ become negligibly small, providing rapid decimal approximations for roots without calculators.',
        condition: '$|x| < 1$. Holds for any rational exponent $n \\in \\mathbb{Q}$.',
      },
    ],
    formulas: [
      {
        id: 'c14-f1',
        title: 'Remainder Formula via Binomial Modulus',
        latex: '(1 + k)^n = 1 + \\binom{n}{1}k + \\binom{n}{2}k^2 + \\dots \\equiv 1 + n k \\pmod{k^2}',
        meaning: 'All terms from k^2 onwards vanish under modulo k^2.',
      },
      {
        id: 'c14-f2',
        title: 'Calculus Identity: Differentiation Method',
        latex: '\\sum_{r=1}^n r \\binom{n}{r} x^{r-1} = n(1 + x)^{n-1} \\implies \\sum_{r=1}^n r \\binom{n}{r} = n 2^{n-1}',
        meaning: 'Differentiating (1+x)^n converts the power r into a linear coefficient.',
      },
      {
        id: 'c14-f3',
        title: 'Calculus Identity: Integration Method',
        latex: '\\int_0^1 (1 + x)^n dx = \\left[ \\frac{(1+x)^{n+1}}{n+1} \\right]_0^1 \\implies \\sum_{r=0}^n \\frac{\\binom{n}{r}}{r+1} = \\frac{2^{n+1}-1}{n+1}',
        meaning: 'Integrating (1+x)^n produces harmonic denominators r+1.',
      },
      {
        id: 'c14-f4',
        title: 'Integer Part Conjugate Equation',
        latex: 'R = (\\sqrt{A} + B)^n = I + f \\implies I = (\\sqrt{A} + B)^n + (\\sqrt{A} - B)^n - 1 \\quad (\\text{when } \\sqrt{A}-B \\in (0,1))',
        meaning: 'Calculates the greatest integer of high irrational powers instantly.',
      },
    ],
    visualKey: 'binomial-identities-vault',
    visualCaption:
      'Interactive laboratory for small-x decimal approximations, remainder congruences, and integer-fractional conjugate analysis.',
    comparisonTables: [
      {
        title: 'Advanced Binomial Evaluation Framework',
        headers: ['Problem Type', 'Algebraic Strategy', 'Canonical Formula / Transformation', 'Classic Exam Example'],
        rows: [
          { cells: ['Remainder of $a^n$ div by $m$', 'Write $a = k m \\pm 1$ or $a^2 = k m \\pm 1$', '(1 + k m)^n \\equiv 1 \\pmod m', 'Find remainder when $3^{100}$ is divided by 8: $(9)^{50} = (8+1)^{50} \\equiv 1$'], isLatexCell: [false, false, true, false] },
          { cells: ['Last two digits of $a^n$', 'Expand modulo $100 = 10^2$', '(10 k \\pm 1)^n \\pmod{100}', 'Last two digits of $7^4 = 2401 \\equiv 01 \\implies 7^{400} \\equiv 01$'], isLatexCell: [false, false, true, false] },
          { cells: ['Series with $r$ in numerator', 'Differentiate $(1+x)^n$', '\\sum r \\binom{n}{r} = n 2^{n-1}', 'Find $\\sum_{r=1}^{20} r \\binom{20}{r} = 20 \\times 2^{19}$'], isLatexCell: [false, false, true, false] },
          { cells: ['Series with $r+1$ in denominator', 'Integrate $(1+x)^n$', '\\sum \\frac{\\binom{n}{r}}{r+1} = \\frac{2^{n+1}-1}{n+1}', 'Evaluate $\\sum_{r=0}^8 \\frac{\\binom{8}{r}}{r+1} = \\frac{2^9 - 1}{9} = \\frac{511}{9}$'], isLatexCell: [false, false, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Last digit periodicity: powers of numbers repeat in modular cycles of length 4 (or 1, 2).',
      'If $n$ is prime, $(a+b)^p \\equiv a^p + b^p \\pmod p$ (Freshman’s Dream mod $p$), because $\\binom{p}{r}$ is divisible by $p$ for all $1 \\le r \\le p-1$.',
      'Numerically Greatest Term condition: in $(1+x)^n$, the term $T_{r+1}$ is numerically greatest when $r = \\left\\lfloor \\frac{(n+1)|x|}{|x|+1} \\right\\rfloor$.',
    ],
    shortcuts: [
      {
        title: 'Remainder When $a^n$ is Divided by $a - 1$ or $a + 1$',
        technique:
          'Always re-express the base as $( (a-1) + 1 )^n$. Under modulo $a-1$, every term containing $(a-1)$ vanishes, leaving remainder $1^n = 1$.',
        latex: '7^{100} = (8 - 1)^{100} = (8k + 1) \\implies 7^{100} \\equiv 1 \\pmod 8',
      },
      {
        title: 'Fast Decimal Rooting Shortcut',
        technique:
          'To calculate $\\sqrt[k]{A}$, factor out the nearest exact $k$-th power $M^k$: $A = M^k(1 + x)$. Then apply $\\sqrt[k]{A} \\approx M\\left(1 + \\frac{x}{k}\\right)$.',
        latex: '\\sqrt{101} = \\sqrt{100(1 + 0.01)} = 10(1 + 0.005) = 10.05',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the remainder when $2^{2024}$ is divided by 17.',
        steps: [
          'Relate power of 2 to 17: note that $2^4 = 16 = 17 - 1$.',
          'Express the exponent: $2024 = 4 \\times 506$.',
          'Rewrite: $2^{2024} = (2^4)^{506} = 16^{506} = (17 - 1)^{506}$.',
          'Expand binomially modulo 17: $(17 - 1)^{506} = 17k + (-1)^{506} = 17k + 1$.',
          'The remainder is $1$.',
        ],
        takeaway: 'Grouping powers near multiples of the divisor turns multi-digit exponents into $(-1)^m$ arithmetic.',
      },
      {
        prompt: 'Prove that $9^n - 8n - 1$ is divisible by 64 for all $n \\in \\mathbb{N}$.',
        steps: [
          'Write $9$ as $1 + 8$ and expand $(1 + 8)^n$.',
          '$(1 + 8)^n = \\binom{n}{0} + \\binom{n}{1}(8) + \\binom{n}{2}(8^2) + \\dots + \\binom{n}{n}(8^n)$.',
          'Simplify first two terms: $1 + 8n + 64[\\binom{n}{2} + 8\\binom{n}{3} + \\dots]$.',
          'Subtract $(8n + 1)$: $9^n - 8n - 1 = 64 \\times M$, where $M$ is an integer.',
          'Therefore, $9^n - 8n - 1$ is strictly divisible by 64.',
        ],
        takeaway: 'Binomial theorem is the standard proof technique for divisibility by squares of integers $k^2$.',
      },
    ],
    traps: [
      {
        id: 't-14-1',
        trap: 'Handling negative remainders incorrectly (e.g. $(-1)^{505} = -1$ modulo 17 reported as remainder $-1$).',
        whyWrong: 'A mathematical remainder must be non-negative: $0 \\le R < \\text{Divisor}$.',
        correction: 'Add the divisor to negative remainders: $-1 \\pmod{17} \\equiv 17 - 1 = 16$.',
        latex: 'R = -1 \\implies R_{\\text{valid}} = 17 - 1 = 16',
      },
      {
        id: 't-14-2',
        trap: 'Using $(1+x)^n \\approx 1 + nx$ when $|x| \\ge 1$.',
        whyWrong: 'The binomial series for non-integer exponents diverges if $|x| \\ge 1$.',
        correction: 'Ensure $|x| < 1$ by factoring out the largest power of the base first.',
      },
    ],
    rapidRecall: [
      '$(1 + k)^n \\equiv 1 + n k \\pmod{k^2}$',
      'Negative remainder fix: $R = -m \\equiv \\text{Divisor} - m$',
      '$\\sum_{r=1}^n r \\binom{n}{r} = n 2^{n-1}$',
      '$\\sum_{r=0}^n \\frac{\\binom{n}{r}}{r+1} = \\frac{2^{n+1}-1}{n+1}$',
      'Integer part: $(a+\\sqrt{b})^n + (a-\\sqrt{b})^n = \\text{Even Integer}$',
      'Small-$x$ approximation: $(1+x)^n \\approx 1 + n x + \\frac{n(n-1)}{2} x^2$ for $|x| \\ll 1$',
    ],
  },
];
