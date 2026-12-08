import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  {
    id: 'mod-01',
    number: 1,
    title: 'Fundamental Principles of Counting',
    shortTitle: 'Counting Principles',
    priority: 'Very High',
    category: 'Foundations',
    estimatedMinutes: 3,
    conceptSnapshot:
      'The foundational axioms of combinatorics dictate when to add mutually exclusive outcomes (Rule of Sum) and when to multiply sequential multi-stage choices (Rule of Product). Mastering complementary counting ("Total − Unwanted") eliminates lengthy casework in "at least one" problems.',
    definitions: [
      {
        term: 'Rule of Sum (Addition Principle)',
        symbol: 'm + n',
        definition:
          'If an event can occur in $m$ ways and a second mutually exclusive event can occur in $n$ ways, then either the first OR the second can occur in $m + n$ ways.',
        condition: 'Events must have zero overlap (disjoint sets).',
      },
      {
        term: 'Rule of Product (Multiplication Principle)',
        symbol: 'm \\times n',
        definition:
          'If a first operation has $m$ possible outcomes, and for EACH of these outcomes a second operation has $n$ possible outcomes, the sequential pair occurs in $m \\times n$ ways.',
        condition: 'Number of second-stage options must remain constant regardless of which first-stage option was chosen.',
      },
      {
        term: 'Complementary Counting',
        symbol: 'N(\\text{Required}) = N(\\text{Total}) - N(\\text{Forbidden})',
        definition:
          'Subtracting the unwanted outcomes from the unrestricted universe to find favorable outcomes with minimal casework.',
      },
    ],
    formulas: [
      {
        id: 'c1-f1',
        title: 'Generalized Product Rule',
        latex: '\\text{Total Ways} = n_1 \\times n_2 \\times n_3 \\times \\dots \\times n_k',
        meaning: 'For a k-stage sequential process with n_i choices at stage i.',
      },
      {
        id: 'c1-f2',
        title: 'Complementary Principle for "At Least One"',
        latex: 'N(\\ge 1 \\text{ favorable}) = N(\\text{Total unrestricted}) - N(\\text{Zero favorable})',
        meaning: 'Reduces an entire summation over k ≥ 1 into 1 single subtraction.',
      },
    ],
    visualKey: 'counting-tree',
    comparisonTables: [
      {
        title: 'Decision Guide: When to Add, Multiply, or Subtract',
        headers: ['Condition / Linguistic Clue', 'Mathematical Action', 'Standard Formula', 'Exam Example'],
        rows: [
          { cells: ['"Either option A OR option B" (Disjoint)', 'ADD', 'm + n', 'Choosing a bus route (3 ways) OR train (2 ways) = 5 ways'], isLatexCell: [false, false, true, false] },
          { cells: ['"Step 1 AND then Step 2" (Sequential)', 'MULTIPLY', 'm \\times n', 'Shirt (3 choices) AND trousers (2 choices) = 6 outfits'], isLatexCell: [false, false, true, false] },
          { cells: ['"At least one" / "Not all"', 'SUBTRACT', '\\text{Total} - \\text{None}', 'At least one head in 4 tosses: 2⁴ − 1 = 15'], isLatexCell: [false, false, true, false] },
          { cells: ['Overlapping alternatives (Non-disjoint)', 'PIE (Add then subtract overlap)', 'n(A) + n(B) - n(A \\cap B)', 'Card is an Ace or a Heart: 4 + 13 − 1 = 16'], isLatexCell: [false, false, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Multi-stage independence: the identity of the choice in stage 1 may vary, but the count of choices available in stage 2 must remain invariant.',
      'Digit restrictions: in standard multi-digit numbers (e.g. 4-digit numbers), the leading digit CANNOT be 0 ($9$ choices: $1..9$, not $10$).',
    ],
    shortcuts: [
      {
        title: 'Complementary "At Least" Trigger',
        technique: 'Whenever a problem contains the words "at least one", calculate total unrestricted outcomes minus the count where NONE of the condition is satisfied.',
      },
    ],
    microExamples: [
      {
        prompt: 'How many 3-digit even numbers can be formed using {0, 1, 2, 3, 4, 5} without repetition?',
        steps: [
          'Split into mutually exclusive cases based on whether units digit is 0 or non-zero.',
          'Case 1 (units digit = 0): units has 1 choice. Hundreds has 5 choices (1..5), tens has 4 choices $\\implies 5 \\times 4 \\times 1 = 20$.',
          'Case 2 (units digit = 2 or 4): units has 2 choices. Hundreds cannot be 0 or units digit $\\implies 4$ choices. Tens has 4 choices $\\implies 4 \\times 4 \\times 2 = 32$.',
          'Sum of mutually exclusive cases $= 20 + 32 = 52$.',
        ],
        takeaway: 'Zero constraints require splitting into cases to protect the leading digit.',
      },
    ],
    traps: [
      {
        id: 'c1-t1',
        trap: 'Adding alternatives that share non-empty overlap without subtracting the intersection.',
        correction: 'Rule of Sum strictly requires mutually exclusive events; if overlap exists, use $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.',
      },
      {
        id: 'c1-t2',
        trap: 'Allowing leading zero in multi-digit number formation.',
        correction: '034 is a 2-digit number (34), not a 3-digit number. Leading slot has 9 choices from {1..9}.',
      },
    ],
    rapidRecall: [
      'AND $\\implies$ Multiply; OR (disjoint) $\\implies$ Add.',
      '"At least one" $\\implies$ Total unrestricted minus None.',
      'Check leading digit constraints ($0$ forbidden at start).',
    ],
  },
  {
    id: 'mod-02',
    number: 2,
    title: 'Factorials and Factorial Simplification',
    shortTitle: 'Factorials',
    priority: 'High',
    category: 'Foundations',
    estimatedMinutes: 3,
    conceptSnapshot:
      'The factorial $n! = n(n-1)!$ quantifies permutations of $n$ distinct objects. Its boundary convention $0! = 1$ ensures algebraic consistency across all combinatorial formulas, while Legendre’s prime-power exponent formula extracts exact prime powers and trailing zeros.',
    definitions: [
      {
        term: 'Factorial Function',
        symbol: 'n!',
        definition: 'For non-negative integer $n$, the product of all positive integers $\\le n$: $n! = n \\times (n-1) \\times \\dots \\times 1$.',
        condition: 'Defined for non-negative integers n ∈ {0, 1, 2, …}.',
      },
      {
        term: 'Zero Factorial Boundary',
        symbol: '0! = 1',
        definition: 'Derived from recurrence $n! = n(n-1)!$ at $n=1$: $1! = 1 \\cdot 0! \\implies 0! = 1$. Matches the empty product.',
      },
      {
        term: "Legendre's Formula",
        symbol: 'E_p(n!)',
        definition: 'Exact exponent of prime $p$ dividing $n!$: $E_p(n!) = \\sum_{k=1}^{\\infty} \\lfloor n / p^k \\rfloor$.',
      },
    ],
    formulas: [
      {
        id: 'c2-f1',
        title: 'Factorial Recurrence & Quotients',
        latex: 'n! = n(n - 1)!, \\qquad \\frac{n!}{(n - r)!} = n(n - 1)(n - 2)\\dots(n - r + 1)',
        meaning: 'Expanding only the difference terms avoids calculating massive intermediate factorials.',
      },
      {
        id: 'c2-f2',
        title: 'Trailing Zeros in n!',
        latex: '\\text{Trailing Zeros} = E_5(n!) = \\left\\lfloor\\frac{n}{5}\\right\\rfloor + \\left\\lfloor\\frac{n}{25}\\right\\rfloor + \\left\\lfloor\\frac{n}{125}\\right\\rfloor + \\dots',
        condition: 'Factor 2 is always in excess, so factor 5 strictly dictates powers of 10.',
      },
    ],
    visualKey: 'factorial-expansion',
    propertiesAndPatterns: [
      'Cancellation identity: $\\frac{(n+1)! - n!}{n!} = \\frac{(n+1)n! - n!}{n!} = (n+1) - 1 = n$.',
      'Telescoping factorial sum: $\\sum_{r=1}^n r \\cdot r! = \\sum_{r=1}^n ((r+1) - 1)r! = \\sum_{r=1}^n ((r+1)! - r!) = (n+1)! - 1$.',
      'Even product: $2 \\cdot 4 \\cdot 6 \\dots (2n) = 2^n \\cdot n!$; Odd product: $1 \\cdot 3 \\cdot 5 \\dots (2n-1) = \\frac{(2n)!}{2^n \\cdot n!}$.',
    ],
    shortcuts: [
      {
        title: 'Trailing Zeros Mental Math',
        technique: 'To count trailing zeros in $n!$, divide by 5, keep integer quotient, divide quotient by 5, and repeat until 0. Sum quotients!',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the number of trailing zeros in $100!$.',
        steps: [
          '$\\lfloor 100 / 5 \\rfloor = 20$.',
          '$\\lfloor 20 / 5 \\rfloor = 4$.',
          '$\\lfloor 4 / 5 \\rfloor = 0$. Sum $= 20 + 4 = 24$.',
        ],
        takeaway: '$100!$ ends in exactly 24 zeros.',
      },
    ],
    traps: [
      {
        id: 'c2-t1',
        trap: 'Treating $(a + b)!$ as $a! + b!$ or $(ab)!$ as $a! b!$.',
        correction: 'Factorial is strictly non-linear: $(2+3)! = 5! = 120$, while $2! + 3! = 2 + 6 = 8$.',
      },
      {
        id: 'c2-t2',
        trap: 'Assuming $0! = 0$.',
        correction: '$0! = 1$. If $0!$ were $0$, permutation formulas like $^nP_n = n!/0!$ would result in division by zero.',
      },
    ],
    rapidRecall: [
      '$0! = 1$ and $1! = 1$.',
      'Never expand full factorials; cancel common $(n-r)!$ first.',
      'Trailing zeros in $n!$ is given by $E_5(n!) = \\lfloor n/5 \\rfloor + \\lfloor n/25 \\rfloor + \\dots$',
    ],
  },
  {
    id: 'mod-03',
    number: 3,
    title: 'Permutations and Formula Derivation',
    shortTitle: 'Permutations',
    priority: 'Very High',
    category: 'Arrangements',
    estimatedMinutes: 4,
    conceptSnapshot:
      'A permutation is an ordered arrangement of distinct objects. Deriving $^nP_r$ through sequential slot filling highlights why order matters and explains the transition from unrestricted slots ($n^r$) to non-repetition products.',
    definitions: [
      {
        term: 'Permutation',
        symbol: '{}^n P_r = P(n, r)',
        definition: 'The number of distinct ordered arrangements of $r$ objects chosen from $n$ distinct objects without repetition.',
        condition: '0 ≤ r ≤ n with integers n, r.',
      },
    ],
    formulas: [
      {
        id: 'c3-f1',
        title: 'Permutation Formula (Slot Derivation)',
        latex: '{}^n P_r = n(n - 1)(n - 2)\\dots(n - r + 1) = \\frac{n!}{(n - r)!}',
        meaning: 'First slot has n choices, second has n-1 choices, down to r-th slot with n-(r-1) choices.',
      },
      {
        id: 'c3-f2',
        title: 'Special Boundary Values',
        latex: '{}^n P_0 = 1, \\quad {}^n P_1 = n, \\quad {}^n P_{n-1} = n!, \\quad {}^n P_n = n!',
        meaning: 'Arranging n-1 items from n leaves 1 item for the last slot, hence matches n!. ',
      },
    ],
    visualKey: 'permutation-slots',
    propertiesAndPatterns: [
      'Order dependency: $(A, B, C) \\neq (C, B, A)$. Whenever roles, positions, ranks, or sequence slots are distinguished, order matters.',
      'Connection to factorial: $^nP_n = n!$ arranges all $n$ distinct objects in a linear row.',
      'Recurrence relation: $^nP_r = {}^{n-1}P_r + r \\cdot {}^{n-1}P_{r-1}$.',
    ],
    shortcuts: [
      {
        title: 'Descending Factor Product',
        technique: 'To compute $^nP_r$, write $n$ and multiply down by $r$ descending integers (e.g. $^8P_3 = 8 \\times 7 \\times 6 = 336$) without calculating $8!$ or $5!$.',
      },
    ],
    microExamples: [
      {
        prompt: 'How many 4-letter code words can be formed from the 10 letters {A, B, C, D, E, F, G, H, I, J} without repetition?',
        steps: [
          'Choose and arrange 4 letters from 10 distinct letters.',
          '${}^{10}P_4 = 10 \\times 9 \\times 8 \\times 7 = 5040$.',
        ],
        takeaway: 'Code words, passwords, and assigned positions require permutations.',
      },
    ],
    traps: [
      {
        id: 'c3-t1',
        trap: 'Using permutations when order does not matter (e.g. choosing team members).',
        correction: 'If role/order is irrelevant, use combinations $^nC_r$. Permutations overcount groups by $r!$.',
      },
      {
        id: 'c3-t2',
        trap: 'Confusing $^nP_{n-1}$ with $(n-1)!$.',
        correction: '${}^nP_{n-1} = \\frac{n!}{(n-(n-1))!} = \\frac{n!}{1!} = n!$, NOT $(n-1)!$.',
      },
    ],
    rapidRecall: [
      'Order matters $\\implies$ Permutations.',
      '${}^nP_r = \\frac{n!}{(n-r)!} = n(n-1)\\dots(n-r+1)$ ($r$ descending factors).',
      '${}^nP_0 = 1$ and ${}^nP_n = {}^nP_{n-1} = n!$.',
    ],
  },
  {
    id: 'mod-04',
    number: 4,
    title: 'Permutations with Repetition and Identical Objects',
    shortTitle: 'Identical & Repeated',
    priority: 'Very High',
    category: 'Arrangements',
    estimatedMinutes: 4,
    conceptSnapshot:
      'When symbols can be freely reused, each slot independently has $n$ choices ($n^r$). Conversely, when a fixed collection contains groups of indistinguishable items, the unconstrained $n!$ arrangements overcount by permutations within identical groups, requiring division by $p! q! r!$.',
    definitions: [
      {
        term: 'Permutations with Repetition',
        symbol: 'n^r',
        definition: 'Arranging $r$ slots when each slot can select any of $n$ available types with unrestricted reuse.',
      },
      {
        term: 'Multinomial Permutations (Identical Items)',
        symbol: '\\frac{n!}{p! q! r! \\dots}',
        definition: 'Arrangements of $n$ items of which $p$ are of kind 1, $q$ are of kind 2, $r$ are of kind 3, etc. ($p + q + r + \\dots = n$).',
      },
    ],
    formulas: [
      {
        id: 'c4-f1',
        title: 'Unrestricted Repetition Formula',
        latex: '\\text{Arrangements} = n^r \\qquad (r \\text{ slots, } n \\text{ choices per slot})',
        meaning: 'Applicable to digit codes, binary strings, and coin tosses.',
      },
      {
        id: 'c4-f2',
        title: 'Multinomial Arrangement Formula',
        latex: '\\text{Distinct Arrangements} = \\frac{n!}{p_1! p_2! \\dots p_k!} \\quad \\left(\\sum p_i = n\\right)',
        meaning: 'Divides out the p_i! internal permutations of identical items that do not create new arrangements.',
      },
    ],
    visualKey: 'multinomial-anagrams',
    comparisonTables: [
      {
        title: 'Comparison: Three Fundamental Arrangement Paradigms',
        headers: ['Arrangement Scenario', 'Distinguishing Feature', 'Formula', 'Typical Example'],
        rows: [
          { cells: ['Distinct, No Repetition', 'Unique objects used at most once', '{}^n P_r = \\frac{n!}{(n-r)!}', 'Forming 3-digit number from {1..9} without repetition: ⁹P₃ = 504'], isLatexCell: [false, false, true, false] },
          { cells: ['Distinct, Repetition Allowed', 'Symbols freely reusable in slots', 'n^r', 'Forming 3-digit number from {1..9} with repetition: 9³ = 729'], isLatexCell: [false, false, true, false] },
          { cells: ['Identical Items in Fixed Pool', 'Fixed multi-set of repeated letters', '\\frac{n!}{p! q! r!}', 'Anagrams of BANANA: 6! / (1! 3! 2!) = 60'], isLatexCell: [false, false, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Subscript thought-experiment: if 3 identical As in BANANA are tagged $A_1, A_2, A_3$, there are $3! = 6$ ways to shuffle them that produce the exact same word string.',
      'Multinomial coefficients appear directly in generalized expansions $(x_1 + x_2 + \\dots + x_k)^n$.',
    ],
    shortcuts: [
      {
        title: 'Frequency Checklist Before Division',
        technique: 'When solving anagrams, write out the frequency list of letters first. Sum frequencies to confirm they equal total length $n$ before computing factorials.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the total number of distinct permutations of the letters in MISSISSIPPI.',
        steps: [
          'Total letters $n = 11$.',
          'Frequencies: M = 1, I = 4, S = 4, P = 2. Check: $1 + 4 + 4 + 2 = 11$.',
          '$\\text{Total Ways} = \\frac{11!}{1! \\cdot 4! \\cdot 4! \\cdot 2!} = \\frac{39916800}{1 \\times 24 \\times 24 \\times 2} = 34650$.',
        ],
        takeaway: 'Divide $n!$ strictly by the factorial of each letter frequency.',
      },
    ],
    traps: [
      {
        id: 'c4-t1',
        trap: 'Using $n^r$ for anagrams with repeated letters.',
        correction: '$n^r$ assumes an infinite replenishment pool; BANANA only has three As and two Ns available.',
      },
      {
        id: 'c4-t2',
        trap: 'Forgetting to include single-letter factorials ($1!$) in the denominator sanity-check.',
        correction: 'While $1! = 1$, writing it ensures that the sum of denominator factorials matches numerator $n$.',
      },
    ],
    rapidRecall: [
      'Free repetition across $r$ slots $\\implies n^r$.',
      'Fixed identical items $\\implies \\frac{n!}{p! q! r! \\dots}$.',
      'Always verify that the sum of multiplicities $\\sum p_i = n$.',
    ],
  },
  {
    id: 'mod-05',
    number: 5,
    title: 'Restricted Arrangements',
    shortTitle: 'Restricted Arrangements',
    priority: 'Very High',
    category: 'Arrangements',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Restricted permutations form the core of competitive combinatorics. Master the Block Method (bundling items that must remain together), the Gap Method (inserting items that must never be adjacent), and Relative Order divisions ($n!/k!$).',
    definitions: [
      {
        term: 'Block Method (Tie / String Method)',
        symbol: '(n - k + 1)! \\times k!',
        definition: 'Used when $k$ specified items must remain together. Bundle them into 1 unit, arrange the resulting units, then multiply by internal permutations of the bundle.',
      },
      {
        term: 'Gap Method (Separation Method)',
        symbol: 'n! \\times {}^{n+1}C_m \\times m!',
        definition: 'Used when $m$ specified items must NEVER be adjacent. Arrange the $n$ unrestricted items first, creating $n+1$ gaps, then choose gaps for the $m$ items.',
        condition: 'Requires m ≤ n + 1.',
      },
      {
        term: 'Fixed Relative Order',
        symbol: '\\frac{n!}{k!}',
        definition: 'When $k$ specified objects must appear in a pre-assigned relative order (not necessarily adjacent).',
      },
    ],
    formulas: [
      {
        id: 'c5-f1',
        title: 'Block Method Formula',
        latex: '\\text{Ways (Together)} = (n - k + 1)! \\times k!',
        meaning: 'Treat k items as 1 bundle, giving n − k + 1 effective units. Multiply by k! internal permutations.',
      },
      {
        id: 'c5-f2',
        title: 'Gap Method Formula',
        latex: '\\text{Ways (Separated)} = n! \\times {}^{n+1}C_m \\times m! = n! \\times {}^{n+1}P_m \\quad (m \\le n+1)',
        meaning: 'n unrestricted items create n + 1 gaps (including outer ends). Insert m items into distinct gaps.',
      },
      {
        id: 'c5-f3',
        title: 'Relative Order Division',
        latex: '\\text{Ways (Fixed Relative Order)} = \\frac{n!}{k!}',
        meaning: 'Exactly 1 out of the k! internal orderings satisfies the prescribed relative sequence.',
      },
    ],
    visualKey: 'restricted-arrangements',
    comparisonTables: [
      {
        title: 'Constraint Decision Matrix',
        headers: ['Condition', 'Mandatory Method', 'Calculation Strategy', 'Trap to Avoid'],
        rows: [
          { cells: ['Specified items MUST be together', 'Block Method', 'Bundle into 1 unit; multiply by bundle internal k!', 'Forgetting internal k! permutations'], isLatexCell: [false, false, false, false] },
          { cells: ['Specified items must NEVER be together', 'Gap Method', 'Seat unrestricted first; insert restricted into gaps', 'Subtracting "all together" from total (leaves partially together!)'], isLatexCell: [false, false, false, false] },
          { cells: ['Specified items appear in fixed relative order', 'Relative Order Division', 'Divide total permutations by k!', 'Assuming items must be adjacent (they can be separated)'], isLatexCell: [false, false, false, false] },
          { cells: ['Alternating arrangement (equal counts m = n)', 'Dual Starting Positions', '2 \\times m! \\times m!', 'Forgetting there are 2 starting options (e.g. BGBG... vs GBGB...)'], isLatexCell: [false, false, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      '"Not all together" vs "No two together": "Not all together" = Total − (All together) via complement. "No two together" is MUCH stricter and REQUIRES the Gap Method.',
      'Gaps include both outer extremes: 4 seated people generate $4 + 1 = 5$ possible gaps.',
    ],
    shortcuts: [
      {
        title: 'The "No Two Adjacent" Gap Formula',
        latex: 'n! \\times {}^{n+1}P_m',
        technique: 'To seat $n$ boys and $m$ girls with no two girls together, multiply $n!$ directly by ${}^{n+1}P_m$.',
      },
    ],
    microExamples: [
      {
        prompt: 'In how many ways can 5 boys and 3 girls be seated in a row such that no two girls sit together?',
        steps: [
          'Arrange 5 boys first: $5! = 120$ ways.',
          '5 boys create $5 + 1 = 6$ gaps.',
          'Choose and arrange 3 girls in 6 gaps: ${}^6P_3 = 6 \\times 5 \\times 4 = 120$ ways.',
          'Total ways $= 120 \\times 120 = 14400$.',
        ],
        takeaway: 'Gap method guarantees separation cleanly without casework.',
      },
    ],
    traps: [
      {
        id: 'c5-t1',
        trap: 'Confusing "no two girls together" with "not all girls together".',
        correction: '"Not all together" = Total − (All 3 together), which still permits 2 girls together. "No two together" forbids ANY pair from touching and must use the Gap Method.',
      },
      {
        id: 'c5-t2',
        trap: 'Omitting outer end gaps in the Gap Method.',
        correction: '$n$ seated items produce $n + 1$ gaps, NOT $n - 1$ gaps.',
      },
    ],
    rapidRecall: [
      'Together $\\implies$ Block method $(n-k+1)! \\times k!$.',
      'No two together $\\implies$ Gap method $n! \\times {}^{n+1}P_m$.',
      'Fixed relative order $\\implies n!/k!$.',
    ],
  },
  {
    id: 'mod-06',
    number: 6,
    title: 'Circular Permutations',
    shortTitle: 'Circular Permutations',
    priority: 'High',
    category: 'Arrangements',
    estimatedMinutes: 3,
    conceptSnapshot:
      'In circular arrangements, rotational shifts of the entire group do not create new relative neighbor patterns, collapsing $n!$ linear arrangements into $(n-1)!$. When clockwise and counter-clockwise views are indistinguishable (necklaces/garlands), reflection symmetry further halves the count to $(n-1)!/2$.',
    definitions: [
      {
        term: 'Circular Permutation',
        symbol: '(n - 1)!',
        definition: 'Arrangements of $n$ distinct objects along a closed circle where rotations are considered identical.',
      },
      {
        term: 'Necklace / Garland Permutation',
        symbol: '\\frac{(n - 1)!}{2}',
        definition: 'Circular arrangements of $n \\ge 3$ distinct beads where flipping the necklace over makes clockwise and counter-clockwise orientations identical.',
      },
    ],
    formulas: [
      {
        id: 'c6-f1',
        title: 'Circular Permutation Derivation',
        latex: '\\text{Circular Permutations} = \\frac{n!}{n} = (n - 1)!',
        meaning: 'Fix 1 object to break rotational symmetry, then arrange the remaining n − 1 objects linearly.',
      },
      {
        id: 'c6-f2',
        title: 'Necklace / Flip-Symmetric Permutations',
        latex: '\\text{Necklace Arrangements} = \\frac{(n - 1)!}{2} \\quad (n \\ge 3)',
        condition: 'Applies only when reflection turns clockwise into counter-clockwise indistinguishably.',
      },
    ],
    visualKey: 'circular-permutations',
    propertiesAndPatterns: [
      'Breaking circular symmetry: once the first person is seated, a frame of reference is established and all subsequent seats become distinguishable!',
      'Gaps in a circle: $n$ people seated in a circle create exactly $n$ gaps (unlike a line, which creates $n + 1$ gaps).',
      'Numbered seats: if chairs are numbered $1, 2, \\dots, n$, circular rotational symmetry is destroyed and the answer reverts to $n!$.',
    ],
    shortcuts: [
      {
        title: 'Circular Gap Method',
        technique: 'To seat $n$ boys and $m$ girls in a circle with no two girls together, arrange boys in $(n-1)!$ circular ways, producing $n$ gaps. Then arrange girls in ${}^n P_m$ ways $\\implies (n-1)! \\times {}^n P_m$.',
      },
    ],
    microExamples: [
      {
        prompt: 'In how many ways can 6 people be seated at a round table if 2 particular people must sit together?',
        steps: [
          'Treat the 2 people as 1 block.',
          'There are now $6 - 2 + 1 = 5$ units to arrange in a circle: $(5 - 1)! = 4! = 24$ ways.',
          'Multiply by internal arrangements of the 2 people in the block: $2! = 2$.',
          'Total ways $= 24 \\times 2 = 48$.',
        ],
        takeaway: 'Combine the Block Method with circular $(N-1)!$ discounting.',
      },
    ],
    traps: [
      {
        id: 'c6-t1',
        trap: 'Applying $(n-1)!$ when chairs are numbered or positions have distinct labels.',
        correction: 'Numbered chairs break rotational equivalence; total arrangements = $n!$.',
      },
      {
        id: 'c6-t2',
        trap: 'Halving for people seated at a table.',
        correction: 'Humans have distinct left and right hands; people at a table are NOT flip-symmetric! Do NOT divide by 2.',
      },
    ],
    rapidRecall: [
      'Round table (seating) $\\implies (n-1)!$.',
      'Necklace / Garland (flip-symmetric) $\\implies \\frac{(n-1)!}{2}$.',
      'In a circle of $n$ items, there are $n$ gaps (not $n+1$).',
    ],
  },
  {
    id: 'mod-07',
    number: 7,
    title: 'Combinations and Formula Derivation',
    shortTitle: 'Combinations',
    priority: 'Very High',
    category: 'Selections',
    estimatedMinutes: 4,
    conceptSnapshot:
      'A combination is an unordered selection of objects where grouping alone matters. Because every selection of $r$ distinct objects generates $r!$ distinct permutations, combinations divide out the order: $^nC_r = {}^nP_r / r!$.',
    definitions: [
      {
        term: 'Combination',
        symbol: '{}^n C_r = C(n, r) = \\binom{n}{r}',
        definition: 'The number of distinct unordered subsets of size $r$ chosen from $n$ distinct objects.',
        condition: '0 ≤ r ≤ n with integers n, r.',
      },
    ],
    formulas: [
      {
        id: 'c7-f1',
        title: 'Combination Formula Derivation',
        latex: '{}^n C_r = \\frac{{}^n P_r}{r!} = \\frac{n!}{r!(n - r)!}',
        meaning: 'First select r items without order, then permute them in r! ways to form nPr.',
      },
      {
        id: 'c7-f2',
        title: 'High-Frequency Small Combinations',
        latex: '{}^n C_0 = 1, \\quad {}^n C_1 = n, \\quad {}^n C_2 = \\frac{n(n - 1)}{2}, \\quad {}^n C_3 = \\frac{n(n - 1)(n - 2)}{6}, \\quad {}^n C_n = 1',
        meaning: 'Standard factorial values for rapid mental calculation.',
      },
    ],
    visualKey: 'combination-selection',
    propertiesAndPatterns: [
      'Selection vs Arrangement bridge: Selection = Combination ($^nC_r$); Selection + Assignment of roles = Permutation ($^nC_r \\times r! = {}^nP_r$).',
      'Symmetry identity: $^nC_r = {}^nC_{n-r}$. If $^nC_x = {}^nC_y$, then either $x = y$ or $x + y = n$.',
    ],
    shortcuts: [
      {
        title: 'Symmetry Reduction Trick',
        latex: '{}^{10}C_8 = {}^{10}C_{10 - 8} = {}^{10}C_2 = \\frac{10 \\times 9}{2} = 45',
        technique: 'When $r > n/2$, replace $r$ with $n - r$ to compute with far fewer numerator and denominator terms.',
      },
    ],
    microExamples: [
      {
        prompt: 'A committee of 5 is to be formed from 6 men and 4 women. In how many ways can it be formed if it must contain at least 3 women?',
        steps: [
          'Case 1 (3 women, 2 men): ${}^4C_3 \\times {}^6C_2 = 4 \\times 15 = 60$.',
          'Case 2 (4 women, 1 man): ${}^4C_4 \\times {}^6C_1 = 1 \\times 6 = 6$.',
          'Sum of mutually exclusive cases $= 60 + 6 = 66$.',
        ],
        takeaway: 'Combinations govern committee selections with subgroup constraints.',
      },
    ],
    traps: [
      {
        id: 'c7-t1',
        trap: 'Using combinations when positions on the committee have distinct titles (President, Secretary).',
        correction: 'Distinguishable roles introduce order, turning the selection into a permutation $^nC_r \\times r! = {}^nP_r$.',
      },
      {
        id: 'c7-t2',
        trap: 'Assuming $^nC_x = {}^nC_y$ forces $x = y$ exclusively.',
        correction: 'Symmetry also allows $x + y = n$ (e.g. $^8C_3 = {}^8C_5$ with $3 + 5 = 8$).',
      },
    ],
    rapidRecall: [
      'Order irrelevant $\\implies$ Combination $^nC_r$.',
      '${}^nC_r = \\frac{n!}{r!(n-r)!}$.',
      'Symmetry: ${}^nC_r = {}^nC_{n-r}$; if ${}^nC_x = {}^nC_y$, then $x=y$ or $x+y=n$.',
    ],
  },
];
