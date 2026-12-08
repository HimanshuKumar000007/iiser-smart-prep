import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  {
    id: 'mod-01',
    number: 1,
    title: 'Sets and Their Representation',
    shortTitle: 'Sets & Forms',
    priority: 'High',
    category: 'Foundations',
    estimatedMinutes: 3,
    conceptSnapshot:
      'A set is a well-defined unordered collection of distinct mathematical objects called elements. Precision in notation separates valid membership assertions ($\\in$) from set inclusion ($\\subseteq$) and clarifies standard number systems from $\\mathbb{N}$ to $\\mathbb{C}$.',
    definitions: [
      {
        term: 'Well-Defined Set',
        symbol: 'A = \\{x : P(x)\\}',
        definition:
          'A collection is well-defined iff for every object $x$, there is an unambiguous rule deciding $x \\in A$ or $x \\notin A$.',
        condition: 'Subjective adjectives ("good", "tall", "clever") fail well-definedness.',
      },
      {
        term: 'Roster / Tabular Form',
        symbol: '\\{a, b, c\\}',
        definition: 'Lists every distinct element separated by commas inside braces $\\{ \\}$.',
      },
      {
        term: 'Set-Builder Form',
        symbol: '\\{x \\in U : P(x)\\}',
        definition: 'Specifies a characterizing property $P(x)$ satisfied exclusively by elements of the set.',
      },
      {
        term: 'Equal Sets',
        symbol: 'A = B',
        definition: 'Two sets having the exact same elements: $\\forall x,\\; (x \\in A \\iff x \\in B)$.',
      },
    ],
    formulas: [
      {
        id: 'm1-f1',
        title: 'Standard Number Set Hierarchy',
        latex: '\\mathbb{N} \\subset \\mathbb{W} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}',
        condition: 'Standard Indian/NCERT convention: ℕ = {1, 2, 3, …}',
        meaning: 'Every natural number is whole, integer, rational, real, and complex.',
      },
      {
        id: 'm1-f2',
        title: 'Rational Numbers Set-Builder Definition',
        latex: '\\mathbb{Q} = \\left\\{\\frac{p}{q} : p, q \\in \\mathbb{Z},\\; q \\neq 0,\\; \\gcd(p, q) = 1\\right\\}',
        condition: 'q ≠ 0 is mandatory; irrational numbers are ℝ \\ ℚ.',
      },
      {
        id: 'm1-f3',
        title: 'Set Equality Criterion (Double Inclusion)',
        latex: 'A = B \\iff (A \\subseteq B \\text{ and } B \\subseteq A)',
        meaning: 'Standard proof strategy for proving two sets coincide.',
      },
    ],
    visualKey: 'set-symbols',
    comparisonTables: [
      {
        title: 'Standard Set Symbols & Number Systems',
        headers: ['Symbol', 'Meaning / Definition', 'Example / Convention'],
        rows: [
          { cells: ['\\in, \\; \\notin', 'Belongs to / does not belong to', '3 \\in \\mathbb{N},\\; -1 \\notin \\mathbb{N}'], isLatexCell: [true, false, true] },
          { cells: [': \\text{ or } \\mid', 'Such that (in set-builder form)', '\\{x : x^2 = 4\\} = \\{-2, 2\\}'], isLatexCell: [true, false, true] },
          { cells: ['\\mathbb{N}, \\; \\mathbb{W}', 'Natural numbers & Whole numbers', '\\mathbb{N} = \\{1,2,3,\\dots\\},\\; \\mathbb{W} = \\{0\\} \\cup \\mathbb{N}'], isLatexCell: [true, false, true] },
          { cells: ['\\mathbb{Z}, \\; \\mathbb{Q}', 'Integers & Rationals', '\\mathbb{Z}^+ = \\mathbb{N};\\; \\pi \\notin \\mathbb{Q}'], isLatexCell: [true, false, true] },
          { cells: ['\\mathbb{R}, \\; \\mathbb{C}', 'Real & Complex numbers', '\\mathbb{R} = \\mathbb{Q} \\cup (\\mathbb{R}\\setminus\\mathbb{Q})'], isLatexCell: [true, false, true] },
          { cells: ['\\emptyset \\text{ or } \\{\\}', 'Empty / Null set (cardinality 0)', '\\{x \\in \\mathbb{R} : x^2 = -1\\} = \\emptyset'], isLatexCell: [true, false, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Order independence: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$.',
      'Repetition collapse: $\\{1, 1, 2, 2, 3\\} = \\{1, 2, 3\\}$ has cardinality $3$, not $5$.',
      'Always verify the base universe $U$ when converting set-builder to roster: $\\{x \\in \\mathbb{N} : x^2 - 4 = 0\\} = \\{2\\}$, whereas over $\\mathbb{Z}$ it is $\\{-2, 2\\}$.',
    ],
    shortcuts: [
      {
        title: 'Universe-First Filter',
        technique: 'When converting set-builder $\\{x \\in U : P(x)\\}$ to roster, filter candidates from $U$ first ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{R}$) before solving $P(x)$.',
      },
    ],
    microExamples: [
      {
        prompt: 'Write $A = \\{x \\in \\mathbb{Z} : x^2 < 5\\}$ and $B = \\{x \\in \\mathbb{N} : x^2 < 5\\}$ in roster form.',
        steps: [
          'For $A$, integers satisfying $x^2 < 5$ are $-2, -1, 0, 1, 2$, so $A = \\{-2, -1, 0, 1, 2\\}$.',
          'For $B$, convention $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ gives only $1, 2$, so $B = \\{1, 2\\}$.',
        ],
        takeaway: 'Changing the universe from $\\mathbb{Z}$ to $\\mathbb{N}$ drops negative roots and zero.',
      },
    ],
    traps: [
      {
        id: 'm1-t1',
        trap: 'Confusing $\\emptyset$ (empty set) with $\\{0\\}$ (singleton containing zero).',
        correction: '$n(\\emptyset) = 0$ while $n(\\{0\\}) = 1$. Thus $\\emptyset \\neq \\{0\\}$.',
      },
      {
        id: 'm1-t2',
        trap: 'Assuming an element $x \\in A$ must satisfy $x \\subseteq A$.',
        correction: 'In $A = \\{1, \\{2\\}\\}$, $1 \\in A$ yet $1 \\not\\subseteq A$ (and $\\{2\\} \\in A$, whereas $\\{\\{2\\}\\} \\subseteq A$).',
      },
      {
        id: 'm1-t3',
        trap: 'Counting repeated letters in a word set.',
        correction: 'Letters in "MATHEMATICS" form $\\{M, A, T, H, E, I, C, S\\}$ with $8$ distinct elements, not $11$.',
      },
    ],
    rapidRecall: [
      'NCERT / IAT uses $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$ (0 is in $\\mathbb{W}$, not $\\mathbb{N}$).',
      'Repetition and permutation do NOT alter set identity.',
      '$\\in$ connects an element to a set; $\\subseteq$ connects a set to a set.',
    ],
  },
  {
    id: 'mod-02',
    number: 2,
    title: 'Types of Sets, Subsets and Power Sets',
    shortTitle: 'Subsets & Power Sets',
    priority: 'High',
    category: 'Set Hierarchy',
    estimatedMinutes: 4,
    conceptSnapshot:
      'Every finite set of size $n$ generates an entire boolean lattice of $2^n$ subsets inside its power set $\\mathcal{P}(A)$. Mastery of subset counting, proper vs improper subsets, and nested braces prevents classic IAT cardinality errors.',
    definitions: [
      {
        term: 'Empty & Singleton Sets',
        symbol: '\\emptyset, \\; \\{a\\}',
        definition: '$\\emptyset$ has $0$ elements; a singleton has exactly $1$ element.',
      },
      {
        term: 'Equivalent vs Equal Sets',
        symbol: 'A \\sim B \\text{ vs } A = B',
        definition: 'Equivalent sets share the same cardinality ($n(A)=n(B)$); equal sets share exact identical elements ($A=B \\implies A \\sim B$, converse false).',
      },
      {
        term: 'Subset & Proper Subset',
        symbol: 'A \\subseteq B, \\; A \\subset B',
        definition: '$A \\subseteq B$ if every element of $A$ lies in $B$; $A \\subset B$ (proper) requires $A \\subseteq B$ AND $A \\neq B$.',
      },
      {
        term: 'Power Set',
        symbol: '\\mathcal{P}(A) = \\{S : S \\subseteq A\\}',
        definition: 'The set whose elements are all possible subsets of $A$ (always includes $\\emptyset$ and $A$).',
      },
    ],
    formulas: [
      {
        id: 'm2-f1',
        title: 'Total Subsets & Power Set Cardinality',
        latex: '|\\mathcal{P}(A)| = 2^n \\quad \\text{for } n(A) = n',
        condition: 'Each of the n elements has 2 choices (in or out).',
      },
      {
        id: 'm2-f2',
        title: 'Proper & Non-Empty Subsets',
        latex: '\\text{Proper} = 2^n - 1, \\quad \\text{Non-empty} = 2^n - 1, \\quad \\text{Non-empty Proper} = 2^n - 2 \\; (n \\ge 1)',
        commonMistake: 'For n = 0 (∅), non-empty proper subsets is 0, NOT −1.',
      },
      {
        id: 'm2-f3',
        title: 'Fixed-Size & Constrained Subset Counts',
        latex: '\\text{Size } r = \\binom{n}{r}, \\qquad \\text{Containing } k \\text{ fixed elements} = 2^{n - k}',
        condition: '0 ≤ r ≤ n and 0 ≤ k ≤ n.',
      },
      {
        id: 'm2-f4',
        title: 'Nested Power Set Cardinality',
        latex: '|\\mathcal{P}(\\mathcal{P}(A))| = 2^{2^n}, \\qquad |\\mathcal{P}(\\mathcal{P}(\\mathcal{P}(\\emptyset)))| = 2^{2^1} = 4',
        meaning: 'Apply 2^(·) repeatedly at each nesting level.',
      },
    ],
    visualKey: 'power-set',
    comparisonTables: [
      {
        title: 'Membership (∈) vs Subset (⊆) Decision Matrix',
        headers: ['Notation', 'Left-Side Type', 'Right-Side Type', 'Test for A = {1, {2}}'],
        rows: [
          { cells: ['x \\in A', 'Element / Member', 'Set', '1 \\in A \\text{ (True)},\\; \\{2\\} \\in A \\text{ (True)}'], isLatexCell: [true, false, false, true] },
          { cells: ['S \\subseteq A', 'Set', 'Set', '\\{1\\} \\subseteq A \\text{ (True)},\\; \\{2\\} \\subseteq A \\text{ (False)}'], isLatexCell: [true, false, false, true] },
          { cells: ['S \\subsetneq A', 'Strict smaller set', 'Superset', '\\emptyset \\subsetneq A,\\; \\{\\{2\\}\\} \\subsetneq A'], isLatexCell: [true, false, false, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Every set is a subset of itself ($A \\subseteq A$), and $\\emptyset$ is a subset of every set ($\\emptyset \\subseteq A$).',
      'Disjoint sets satisfy $A \\cap B = \\emptyset$; overlapping sets satisfy $A \\cap B \\neq \\emptyset$.',
      '$\\mathcal{P}(A) \\cap \\mathcal{P}(B) = \\mathcal{P}(A \\cap B)$ always holds, whereas $\\mathcal{P}(A) \\cup \\mathcal{P}(B) \\subseteq \\mathcal{P}(A \\cup B)$ (equality holds only if $A \\subseteq B$ or $B \\subseteq A$).',
    ],
    shortcuts: [
      {
        title: 'Difference of Two Power Sets',
        latex: '2^m - 2^n = 56 \\implies 2^n(2^{m-n} - 1) = 8 \\times 7 \\implies n = 3,\\; m = 6',
        technique: 'Factor out the smaller power $2^n$; the leftover odd factor uniquely determines $m - n$!',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the number of subsets of $A = \\{1, 2, 3, 4, 5\\}$ containing $1$ and $2$ but excluding $5$.',
        steps: [
          'Choices for $1, 2, 5$ are locked (only $1$ way each).',
          'Remaining $5 - 3 = 2$ elements ($3$ and $4$) each have $2$ binary choices $\\implies 2^2 = 4$ subsets.',
        ],
        takeaway: 'Any element forced IN or forced OUT removes 1 from the exponent of $2$.',
      },
    ],
    traps: [
      {
        id: 'm2-t1',
        trap: 'Confusing $\\emptyset$ with $\\{\\emptyset\\}$.',
        correction: '$|\\mathcal{P}(\\emptyset)| = 2^0 = 1$, giving $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$, which is NOT empty.',
      },
      {
        id: 'm2-t2',
        trap: 'Writing $2 \\subseteq \\{1, 2, 3\\}$.',
        correction: '$2$ is a number, not a set. Use $2 \\in \\{1, 2, 3\\}$ or $\\{2\\} \\subseteq \\{1, 2, 3\\}$.',
      },
    ],
    rapidRecall: [
      'Equal $\\implies$ Equivalent, NEVER conversely.',
      'Total subsets $= 2^n$, proper $= 2^n - 1$, non-empty proper $= 2^n - 2$ ($n \\ge 1$).',
      'Counting subsets with $k$ pinned elements leaves $2^{n-k}$ combinations.',
    ],
  },
  {
    id: 'mod-03',
    number: 3,
    title: 'Intervals on the Real Line',
    shortTitle: 'Real Intervals',
    priority: 'High',
    category: 'Real Line',
    estimatedMinutes: 3,
    conceptSnapshot:
      'Intervals are connected subsets of $\\mathbb{R}$ used to express domains, ranges, and inequality solutions. Checking endpoint inclusion separately and remembering that $\\pm\\infty$ are never closed prevents sign-chart mistakes.',
    definitions: [
      {
        term: 'Open Interval',
        symbol: '(a, b)',
        definition: '$\\{x \\in \\mathbb{R} : a < x < b\\}$; endpoints $a, b$ excluded.',
      },
      {
        term: 'Closed Interval',
        symbol: '[a, b]',
        definition: '$\\{x \\in \\mathbb{R} : a \\le x \\le b\\}$; both endpoints included ($a \\le b$).',
      },
      {
        term: 'Half-Open / Unbounded',
        symbol: '[a, b),\\; (a, \\infty)',
        definition: 'Includes exactly one finite endpoint (e.g. $[a, \\infty) = \\{x \\in \\mathbb{R} : x \\ge a\\}$).',
      },
    ],
    formulas: [
      {
        id: 'm3-f1',
        title: 'Interval Operations & Complements',
        latex: '[a, b]^c = (-\\infty, a) \\cup (b, \\infty), \\qquad (a, b)^c = (-\\infty, a] \\cup [b, \\infty)',
        meaning: 'Complement in ℝ flips included endpoints [ ] to excluded ( ) and vice versa.',
      },
      {
        id: 'm3-f2',
        title: 'Length of Bounded Interval',
        latex: '\\ell((a, b)) = \\ell([a, b]) = \\ell([a, b)) = b - a \\quad (a \\le b)',
        meaning: 'All four finite interval types contain uncountably infinitely many real numbers when a < b.',
      },
    ],
    visualKey: 'intervals',
    comparisonTables: [
      {
        title: 'Simultaneous Interval Notation Reference',
        headers: ['Type', 'Interval', 'Inequality', 'Set-Builder Form'],
        rows: [
          { cells: ['Open', '(a, b)', 'a < x < b', '\\{x \\in \\mathbb{R} : a < x < b\\}'], isLatexCell: [false, true, true, true] },
          { cells: ['Closed', '[a, b]', 'a \\le x \\le b', '\\{x \\in \\mathbb{R} : a \\le x \\le b\\}'], isLatexCell: [false, true, true, true] },
          { cells: ['Left-Closed', '[a, b)', 'a \\le x < b', '\\{x \\in \\mathbb{R} : a \\le x < b\\}'], isLatexCell: [false, true, true, true] },
          { cells: ['Unbounded Right', '[a, \\infty)', 'x \\ge a', '\\{x \\in \\mathbb{R} : x \\ge a\\}'], isLatexCell: [false, true, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'A closed singleton interval $[a, a] = \\{a\\}$, whereas $(a, a) = (a, a] = [a, a) = \\emptyset$.',
      'Intersection of two closed touching intervals $[a, c] \\cap [c, b] = \\{c\\}$ is a single point, whereas $[a, c) \\cap [c, b] = \\emptyset$.',
      'Union of two intervals is NOT necessarily a single interval (e.g. $(1, 2) \\cup (4, 5)$ stays a disjoint union).',
    ],
    shortcuts: [
      {
        title: 'Boundary Point Probe',
        technique: 'After writing a domain or wavy-curve solution interval, plug the finite boundary points individually into the expression to verify $[$ vs $($.',
      },
    ],
    microExamples: [
      {
        prompt: 'Compute $([1, 5) \\cap (2, 7])^c$ in $\\mathbb{R}$.',
        steps: [
          'Intersection takes the stricter bounds: $(2, 5)$.',
          'Complement reverses endpoints: $(-\\infty, 2] \\cup [5, \\infty)$.',
        ],
        takeaway: 'Overlap uses max of left bounds & min of right bounds; strictness always beats non-strictness in $\\cap$.',
      },
    ],
    traps: [
      {
        id: 'm3-t1',
        trap: 'Writing $[-\\infty, a]$ or $[a, \\infty]$.',
        correction: '$\\pm\\infty$ are NOT real numbers and can NEVER be enclosed in square brackets.',
      },
      {
        id: 'm3-t2',
        trap: 'Confusing $(1, 3)$ with roster set $\\{1, 3\\}$.',
        correction: '$(1, 3)$ contains infinitely many reals strictly between $1$ and $3$; $\\{1, 3\\}$ contains only two numbers.',
      },
    ],
    rapidRecall: [
      'Square bracket $[\\;]$ = solid dot (included); parenthesis $(\\;)$ = hollow circle (excluded).',
      'Complement flips brackets: closed $[\\;]$ becomes open $(\\;)$, and open becomes closed.',
      'Always test boundary points separately in rational/radical inequalities.',
    ],
  },
  {
    id: 'mod-04',
    number: 4,
    title: 'Set Operations and Algebra of Sets',
    shortTitle: 'Set Algebra',
    priority: 'Very High',
    category: 'Set Algebra',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Set operations ($\\cup, \\cap, -, ^c, \\Delta$) satisfy a complete Boolean algebra isomorphic to propositional logic ($\\lor, \\land, \\neg, \\oplus$). De Morgan’s, Distributive, and Absorption laws compress multi-set expressions rapidly.',
    definitions: [
      {
        term: 'Union & Intersection',
        symbol: 'A \\cup B, \\; A \\cap B',
        definition: '$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$; $A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$.',
      },
      {
        term: 'Difference & Complement',
        symbol: 'A - B, \\; A^c',
        definition: '$A - B = A \\cap B^c = \\{x \\in A : x \\notin B\\}$; $A^c = U - A$.',
      },
      {
        term: 'Symmetric Difference',
        symbol: 'A \\Delta B',
        definition: 'Elements belonging to exactly one of $A$ or $B$: $(A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$.',
      },
    ],
    formulas: [
      {
        id: 'm4-f1',
        title: "De Morgan's Laws",
        latex: '(A \\cup B)^c = A^c \\cap B^c, \\qquad (A \\cap B)^c = A^c \\cup B^c',
        meaning: 'Complement reverses union and intersection.',
        commonMistake: 'Writing (A ∪ B)ᶜ = Aᶜ ∪ Bᶜ without flipping ∪ to ∩.',
      },
      {
        id: 'm4-f2',
        title: 'Distributive Laws',
        latex: 'A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C), \\quad A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)',
        meaning: 'BOTH ∪ over ∩ AND ∩ over ∪ distribute (unlike +, × in arithmetic!).',
      },
      {
        id: 'm4-f3',
        title: 'Difference & Symmetric Difference Identities',
        latex: 'A - B = A \\cap B^c, \\quad A \\Delta B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)',
        condition: 'Notice also A - (B ∪ C) = (A - B) ∩ (A - C).',
      },
    ],
    visualKey: 'set-logic',
    comparisonTables: [
      {
        title: 'Complete Algebra of Sets Formula Table',
        headers: ['Law Name', 'Identity', 'Meaning', 'Common Mistake'],
        rows: [
          { cells: ['Commutative', 'A\\cup B = B\\cup A,\\; A\\cap B = B\\cap A', 'Order does not matter', 'Assuming A - B = B - A'], isLatexCell: [false, true, false, false] },
          { cells: ['Associative', '(A\\cup B)\\cup C = A\\cup(B\\cup C)', 'Grouping invariance for ∪, ∩, Δ', 'Assuming A - (B - C) = (A - B) - C'], isLatexCell: [false, true, false, false] },
          { cells: ['Idempotent', 'A \\cup A = A,\\; A \\cap A = A', 'Repeated set collapses', 'Treating like 2A or A²'], isLatexCell: [false, true, false, false] },
          { cells: ['Identity', 'A \\cup \\emptyset = A,\\; A \\cap U = A', '∅ identities ∪; U identities ∩', 'Swapping ∅ and U'], isLatexCell: [false, true, false, false] },
          { cells: ['Domination', 'A \\cup U = U,\\; A \\cap \\emptyset = \\emptyset', 'Universal & empty absorbers', 'Confusing with identity law'], isLatexCell: [false, true, false, false] },
          { cells: ['Complement', 'A \\cup A^c = U,\\; A \\cap A^c = \\emptyset', 'Partition of U', 'Thinking Aᶜ can intersect A'], isLatexCell: [false, true, false, false] },
          { cells: ['Double Complement', '(A^c)^c = A', 'Involution', 'None when careful'], isLatexCell: [false, true, false, false] },
          { cells: ['Absorption', 'A \\cup (A \\cap B) = A,\\; A \\cap (A \\cup B) = A', 'Outer set absorbs inner nested term', 'Expanding needlessly'], isLatexCell: [false, true, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      '$A \\subseteq B \\iff A \\cup B = B \\iff A \\cap B = A \\iff A - B = \\emptyset \\iff B^c \\subseteq A^c$.',
      'Difference distributes over intersection & union only via De Morgan: $A - (B \\cap C) = (A - B) \\cup (A - C)$.',
      'Symmetric difference satisfies $A \\Delta \\emptyset = A$, $A \\Delta A = \\emptyset$, and $(A \\Delta B) \\Delta C = A \\Delta (B \\Delta C)$ (associative!).',
    ],
    shortcuts: [
      {
        title: 'Dual-Principle & Subset-Test Trick',
        technique: 'To verify any set identity quickly in an MCQ, assign atomic region numbers $\{1, 2, 3, 4\}$ (Only $A$, $A\\cap B$, Only $B$, Outside) and test both LHS and RHS in 15 seconds!',
      },
    ],
    microExamples: [
      {
        prompt: 'Simplify $[A \\cup (A \\cap B)^c] \\cap B$.',
        steps: [
          'Apply De Morgan: $(A \\cap B)^c = A^c \\cup B^c$.',
          'Group $A \\cup A^c = U$, so $A \\cup A^c \\cup B^c = U$.',
          'Then $U \\cap B = B$.',
        ],
        takeaway: 'Replace set differences & complements using $A - B = A \\cap B^c$ and De Morgan first.',
      },
    ],
    traps: [
      {
        id: 'm4-t1',
        trap: 'Cancellation law error: assuming $A \\cup B = A \\cup C \\implies B = C$.',
        correction: 'False! Take $A = U$, then $U \\cup B = U = U \\cup C$ for ANY $B, C$. Cancellation needs BOTH $A \\cup B = A \\cup C$ AND $A \\cap B = A \\cap C$.',
      },
      {
        id: 'm4-t2',
        trap: 'Assuming $(A - B) \\cup B = A$.',
        correction: '$(A - B) \\cup B = A \\cup B$, which equals $A$ ONLY if $B \\subseteq A$.',
      },
    ],
    rapidRecall: [
      '$A - B = A \\cap B^c$ converts every difference into pure intersection.',
      'Absorption ($A \\cup (A \\cap B) = A$) cuts expressions immediately.',
      'Set operations map cleanly: $\\cup \\leftrightarrow \\text{OR}$, $\\cap \\leftrightarrow \\text{AND}$, $^c \\leftrightarrow \\text{NOT}$, $\\Delta \\leftrightarrow \\text{XOR}$.',
    ],
  },
  {
    id: 'mod-05',
    number: 5,
    title: 'Venn Diagrams and Cardinality',
    shortTitle: 'Venn & Counting',
    priority: 'Very High',
    category: 'Venn & Logic',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Venn diagrams decompose universal space into $2^k$ disjoint atomic regions ($4$ for two sets, $8$ for three sets). Filling regions from the innermost intersection outward prevents double-counting in Inclusion-Exclusion problems.',
    definitions: [
      {
        term: 'Principle of Inclusion-Exclusion (PIE)',
        symbol: 'n(A \\cup B)',
        definition: 'Alternating sum adding singles, subtracting pairs, adding triples to count union without overlap duplication.',
      },
      {
        term: 'Atomic / Min-Term Regions',
        symbol: 'R_1, \\dots, R_7',
        definition: 'Disjoint compartments representing exact combinations (e.g. $A \\cap B^c \\cap C^c$ is "Only $A$").',
      },
    ],
    formulas: [
      {
        id: 'm5-f1',
        title: 'Two-Set Inclusion-Exclusion',
        latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
        meaning: 'Disjoint case: n(A ∩ B) = 0 ⇒ n(A ∪ B) = n(A) + n(B).',
      },
      {
        id: 'm5-f2',
        title: 'Three-Set Inclusion-Exclusion',
        latex: 'n(A \\cup B \\cup C) = n(A)+n(B)+n(C) - n(A\\cap B)-n(B\\cap C)-n(C\\cap A) + n(A\\cap B\\cap C)',
        meaning: 'Counts "at least one of A, B, or C".',
      },
      {
        id: 'm5-f3',
        title: 'Exact-Count Three-Set Formulas',
        latex: '\\begin{aligned} n(\\text{Exactly } 2) &= n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 3n(A\\cap B\\cap C) \\\\ n(\\text{At least } 2) &= n(A\\cap B)+n(B\\cap C)+n(C\\cap A) - 2n(A\\cap B\\cap C) \\\\ n(\\text{Exactly } 1) &= n(A)+n(B)+n(C) - 2\\sum n(A\\cap B) + 3n(A\\cap B\\cap C) \\end{aligned}',
        condition: 'Coefficients derive directly from counting how many times each region is covered.',
      },
    ],
    visualKey: 'venn-explorer',
    comparisonTables: [
      {
        title: 'Three-Set Cardinality Visual Cheat Sheet',
        headers: ['Target Phrase', 'Set Expression', 'Counting Formula'],
        rows: [
          { cells: ['Only A', 'A \\cap B^c \\cap C^c', 'n(A) - n(A\\cap B) - n(A\\cap C) + n(A\\cap B\\cap C)'], isLatexCell: [false, true, true] },
          { cells: ['Exactly 1 set', '(A \\text{ only}) \\cup (B \\text{ only}) \\cup (C \\text{ only})', '\\sum n(A) - 2\\sum n(A\\cap B) + 3n(A\\cap B\\cap C)'], isLatexCell: [false, true, true] },
          { cells: ['Exactly 2 sets', '\\bigcup (A\\cap B\\cap C^c)', '\\sum n(A\\cap B) - 3n(A\\cap B\\cap C)'], isLatexCell: [false, true, true] },
          { cells: ['At least 1 set', 'A \\cup B \\cup C', '\\sum n(A) - \\sum n(A\\cap B) + n(A\\cap B\\cap C)'], isLatexCell: [false, true, true] },
          { cells: ['At least 2 sets', '(A\\cap B)\\cup(B\\cap C)\\cup(C\\cap A)', '\\sum n(A\\cap B) - 2n(A\\cap B\\cap C)'], isLatexCell: [false, true, true] },
          { cells: ['All 3 sets', 'A \\cap B \\cap C', 'n(A\\cap B\\cap C)'], isLatexCell: [false, true, true] },
          { cells: ['None of the 3', '(A \\cup B \\cup C)^c', 'n(U) - n(A \\cup B \\cup C)'], isLatexCell: [false, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Min/Max bounds for two sets inside universe $U$: $\\max(0, n(A)+n(B)-n(U)) \\le n(A \\cap B) \\le \\min(n(A), n(B))$.',
      'Always fill Venn regions inside-out: $n(A\\cap B\\cap C) \\to$ "only pairwise" overlaps $\\to$ "only single" leaves $\\to$ "none".',
    ],
    shortcuts: [
      {
        title: 'Coefficient Sum Sanity Check',
        technique: 'Plug an element lying in all 3 sets ($R_7$): in "Exactly 2" ($1+1+1-3=0$), in "At least 2" ($1+1+1-2=1$), in "Exactly 1" ($1+1+1-2(3)+3=0$)!',
      },
    ],
    microExamples: [
      {
        prompt: 'In $100$ students: $50$ take Math ($M$), $45$ take Physics ($P$), $20$ take both. Find how many take ONLY Math and how many take NEITHER.',
        steps: [
          'Fill inside-out: center $n(M \\cap P) = 20$.',
          'Only Math $= 50 - 20 = 30$; Only Physics $= 45 - 20 = 25$.',
          'Union $= 30 + 20 + 25 = 75 \\implies$ Neither $= 100 - 75 = 25$.',
        ],
        takeaway: 'Writing atomic counts directly inside circles eliminates formula confusion.',
      },
    ],
    traps: [
      {
        id: 'm5-t1',
        trap: 'Treating "$14$ read both $A$ and $B$" as "$14$ read ONLY $A$ and $B$".',
        correction: '"Both $A$ and $B$" means $n(A \\cap B)$, which INCLUDES $n(A \\cap B \\cap C)$. Subtract $n(A\\cap B\\cap C)$ before adding "only $A$ & $B$".',
      },
      {
        id: 'm5-t2',
        trap: 'Assuming $n(U) = n(A \\cup B \\cup C)$.',
        correction: 'Always check whether $n((A \\cup B \\cup C)^c)$ (elements in none of the sets) can be non-zero.',
      },
    ],
    rapidRecall: [
      'Subtract $2n(A\\cap B\\cap C)$ for "at least 2", subtract $3n(A\\cap B\\cap C)$ for "exactly 2".',
      'Bounds: $n(A\\cap B) \\le \\min(n(A), n(B))$ and $n(A\\cup B) \\ge \\max(n(A), n(B))$.',
    ],
  },
  {
    id: 'mod-06',
    number: 6,
    title: 'Ordered Pairs and Cartesian Products',
    shortTitle: 'Cartesian Product',
    priority: 'High',
    category: 'Products',
    estimatedMinutes: 3,
    conceptSnapshot:
      'Cartesian products pair elements across sets while preserving coordinate order, bridging abstract set theory to coordinate geometry ($\\mathbb{R} \\times \\mathbb{R} = \\mathbb{R}^2$) and establishing the ambient space from which relations are carved.',
    definitions: [
      {
        term: 'Ordered Pair',
        symbol: '(a, b)',
        definition: 'A pair of objects in fixed order: $a$ is the first coordinate (abscissa) and $b$ is the second coordinate (ordinate).',
      },
      {
        term: 'Cartesian Product',
        symbol: 'A \\times B',
        definition: '$A \\times B = \\{(a, b) : a \\in A \\text{ and } b \\in B\\}$; similarly $A \\times B \\times C = \\{(a, b, c) : a\\in A, b\\in B, c\\in C\\}$.',
      },
    ],
    formulas: [
      {
        id: 'm6-f1',
        title: 'Equality of Ordered Pairs',
        latex: '(a, b) = (c, d) \\iff (a = c \\text{ and } b = d)',
        meaning: 'Contrast with sets: {1, 2} = {2, 1}, whereas (1, 2) ≠ (2, 1).',
      },
      {
        id: 'm6-f2',
        title: 'Cartesian Product Cardinality',
        latex: 'n(A \\times B) = n(A) \\cdot n(B), \\qquad n(A \\times B \\times C) = n(A) \\cdot n(B) \\cdot n(C)',
        condition: 'If either set is empty, product is ∅; if any factor is infinite and all others non-empty, product is infinite.',
      },
      {
        id: 'm6-f3',
        title: 'Distributivity of Cartesian Product',
        latex: 'A \\times (B \\cup C) = (A \\times B) \\cup (A \\times C), \\qquad A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)',
        meaning: 'Also distributes over set difference: A × (B − C) = (A × B) − (A × C).',
      },
    ],
    visualKey: 'cartesian-grid',
    propertiesAndPatterns: [
      '$A \\times B = B \\times A \\iff A = B$ or $A = \\emptyset$ or $B = \\emptyset$.',
      '$A \\times \\emptyset = \\emptyset \\times A = \\emptyset$.',
      '$\\mathbb{R} \\times \\mathbb{R} = \\mathbb{R}^2$ represents the entire 2D Euclidean Cartesian plane; $\\mathbb{R}^3$ represents 3D space.',
      'Intersection commutes with product: $(A \\times B) \\cap (C \\times D) = (A \\cap C) \\times (B \\cap D)$.',
    ],
    shortcuts: [
      {
        title: 'Shared Element Overlap Trick',
        latex: 'n(A \\cap B) = k \\implies n\\big((A \\times B) \\cap (B \\times A)\\big) = k^2',
        technique: 'Since $(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A)$, count $k$ shared elements directly and square it!',
      },
    ],
    microExamples: [
      {
        prompt: 'If $A$ and $B$ share $3$ common elements, how many elements belong to $(A \\times B) \\cap (B \\times A)$?',
        steps: [
          'Use $(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A)$.',
          'Size $= n(A \\cap B) \\times n(B \\cap A) = 3 \\times 3 = 9$.',
        ],
        takeaway: 'Never enumerate $A \\times B$ manually when $(A\\cap C)\\times(B\\cap D)$ applies.',
      },
    ],
    traps: [
      {
        id: 'm6-t1',
        trap: 'Equating $(A \\times B) \\times C$ with $A \\times (B \\times C)$ strictly.',
        correction: '$((a, b), c)$ is a nested pair, whereas $(a, b, c)$ is an ordered triple (though in natural identification both have size $|A||B||C|$).',
      },
      {
        id: 'm6-t2',
        trap: 'Assuming $A \\times B = B \\times A$.',
        correction: 'Generally $A \\times B \\neq B \\times A$ unless $A = B$ or one of them is $\\emptyset$.',
      },
    ],
    rapidRecall: [
      'Cartesian products contain ordered pairs, never unordered 2-element sets.',
      '$A \\times \\emptyset = \\emptyset$.',
      'Common pairs between $A \\times B$ and $B \\times A$ equal $[n(A \\cap B)]^2$.',
    ],
  },
  {
    id: 'mod-07',
    number: 7,
    title: 'Relations and Their Types',
    shortTitle: 'Relations',
    priority: 'Very High',
    category: 'Relations',
    estimatedMinutes: 5,
    conceptSnapshot:
      'A binary relation from $A$ to $B$ is simply any subset $R \\subseteq A \\times B$. Classifying relations on $A$—reflexive, symmetric, transitive, and antisymmetric—reduces cleanly to diagonal, transpose, and path properties of directed graphs and Boolean matrices.',
    definitions: [
      {
        term: 'Binary Relation & Inverse',
        symbol: 'R \\subseteq A \\times B,\\; R^{-1}',
        definition: 'Domain $= \\{a : (a,b)\\in R\\}$, Range $= \\{b : (a,b)\\in R\\} \\subseteq B$, and $R^{-1} = \\{(b,a) : (a,b) \\in R\\}$.',
      },
      {
        term: 'Empty, Universal & Identity',
        symbol: '\\emptyset,\\; A\\times A,\\; I_A',
        definition: '$\\emptyset$ has no pairs; $A \\times A$ has all pairs; $I_A = \\{(a, a) : a \\in A\\}$.',
      },
    ],
    formulas: [
      {
        id: 'm7-f1',
        title: 'Total Relations Between Sets',
        latex: 'N_{\\text{total}}(A \\to B) = 2^{mn} \\qquad (n(A) = m,\\; n(B) = n)',
        condition: 'Every subset of A × B is a valid relation.',
      },
      {
        id: 'm7-f2',
        title: 'Relations on Set A with n Elements',
        latex: 'N_{\\text{total}} = 2^{n^2}, \\qquad N_{\\text{reflexive}} = 2^{n^2 - n}',
        meaning: 'n diagonal pairs (a, a) are fixed in every reflexive relation; remaining n² − n pairs are free.',
      },
      {
        id: 'm7-f3',
        title: 'Symmetric & Reflexive-Symmetric Relations',
        latex: 'N_{\\text{symmetric}} = 2^{\\frac{n(n+1)}{2}}, \\qquad N_{\\text{ref \\& sym}} = 2^{\\frac{n(n-1)}{2}}',
        meaning: 'n diagonal bits + n(n − 1)/2 conjugate pairs {(a, b), (b, a)}.',
      },
      {
        id: 'm7-f4',
        title: 'Antisymmetric Relations Count',
        latex: 'N_{\\text{antisymmetric}} = 2^n \\cdot 3^{\\frac{n(n-1)}{2}}',
        meaning: 'Diagonal pairs have 2 choices each (0 or 1); each unordered pair {a, b} (a ≠ b) has 3 allowed choices: neither, (a, b) only, or (b, a) only.',
      },
    ],
    visualKey: 'relation-matrix',
    comparisonTables: [
      {
        title: 'Relation Types Identification & Counterexample Table',
        headers: ['Type', 'Mathematical Condition', 'Example on {1,2}', 'Counterexample / Fast Check'],
        rows: [
          { cells: ['Reflexive', '(a,a) \\in R \\; \\forall a \\in A', '\\{(1,1),(2,2)\\}', 'Fail if any diagonal M_{ii} = 0'], isLatexCell: [false, true, true, false] },
          { cells: ['Symmetric', '(a,b)\\in R \\implies (b,a)\\in R', '\\{(1,2),(2,1)\\}', 'Fail: \\{(1,2)\\}; Check M = M^T'], isLatexCell: [false, true, true, false] },
          { cells: ['Transitive', '(a,b),(b,c)\\in R \\implies (a,c)\\in R', '\\{(1,2),(2,3),(1,3)\\}', 'Fail: \\{(1,2),(2,1)\\} lacking (1,1)'], isLatexCell: [false, true, true, false] },
          { cells: ['Antisymmetric', '(a,b)\\in R \\land (b,a)\\in R \\implies a=b', '\\{(1,1),(1,2)\\}', 'Fail: distinct pair has BOTH edges'], isLatexCell: [false, true, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'A relation CAN be BOTH symmetric and antisymmetric simultaneously: $I_A$ and $\\emptyset$ satisfy both! Antisymmetric is NOT "not symmetric".',
      '$R$ is symmetric $\\iff R = R^{-1}$; $\\text{Dom}(R^{-1}) = \\text{Range}(R)$ and $\\text{Range}(R^{-1}) = \\text{Dom}(R)$.',
    ],
    shortcuts: [
      {
        title: 'Vacuous Truth Detector',
        technique: 'If NO pair $(a,b)$ and $(b,c)$ chains together in $R$, transitivity holds AUTOMATICALLY (vacuously true)! Likewise if no $a\\neq b$ has both $(a,b)$ and $(b,a)$, antisymmetry holds.',
      },
    ],
    microExamples: [
      {
        prompt: 'Check $R = \\{(1, 1), (2, 2), (3, 3)\\}$ on $A = \\{1, 2, 3\\}$ for symmetry and antisymmetry.',
        steps: [
          'Symmetric: no off-diagonal $(a,b)$ exists, and $(a,a)$ matches itself $\\implies$ Symmetric.',
          'Antisymmetric: whenever $(a,b)\\in R$ and $(b,a)\\in R$, we indeed have $a = b \\implies$ Antisymmetric.',
        ],
        takeaway: 'Symmetric and antisymmetric are NOT opposites; diagonal subsets satisfy both.',
      },
    ],
    traps: [
      {
        id: 'm7-t1',
        trap: 'Marking the empty relation $\\emptyset$ on non-empty $A$ as reflexive.',
        correction: '$\\emptyset$ is NOT reflexive (since $(a,a) \\notin \\emptyset$), yet it IS vacuously symmetric, transitive, and antisymmetric!',
      },
      {
        id: 'm7-t2',
        trap: 'Assuming a symmetric relation cannot be antisymmetric.',
        correction: 'Any subset of the identity relation $I_A$ is BOTH symmetric and antisymmetric.',
      },
    ],
    rapidRecall: [
      'Total relations on $n$ elements: $2^{n^2}$; Reflexive: $2^{n^2-n}$; Symmetric: $2^{n(n+1)/2}$; Antisymmetric: $2^n \\cdot 3^{n(n-1)/2}$.',
      'Check matrix $M_R$: Reflexive $\\iff$ main diagonal all $1$s; Symmetric $\\iff M_R = M_R^T$.',
    ],
  },
];
