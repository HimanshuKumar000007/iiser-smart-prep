import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  {
    id: 'mod-08',
    number: 8,
    title: 'Equivalence Relations',
    shortTitle: 'Equivalence',
    priority: 'Very High',
    category: 'Equivalence',
    estimatedMinutes: 4,
    conceptSnapshot:
      'An equivalence relation generalizes "equality" into Reflexivity, Symmetry, and Transitivity. Its fundamental theorem guarantees that any equivalence relation cleanly partitions the underlying set into mutually disjoint equivalence classes.',
    definitions: [
      {
        term: 'Equivalence Relation',
        symbol: 'R \\text{ or } \\sim',
        definition: 'A relation on non-empty set $A$ that is simultaneously Reflexive, Symmetric, and Transitive.',
      },
      {
        term: 'Equivalence Class',
        symbol: '[a] = \\{x \\in A : (x, a) \\in R\\}',
        definition: 'The subset of all elements in $A$ related to $a$.',
      },
      {
        term: 'Partition of Set A',
        symbol: '\\{A_1, A_2, \\dots, A_k\\}',
        definition: 'A family of non-empty subsets that are pairwise disjoint ($A_i \\cap A_j = \\emptyset$) and whose union is $A$ ($\\bigcup A_i = A$).',
      },
    ],
    formulas: [
      {
        id: 'm8-f1',
        title: 'Equivalence Class Disjointness Dichotomy',
        latex: '[a] = [b] \\iff (a, b) \\in R, \\qquad [a] \\cap [b] = \\emptyset \\iff (a, b) \\notin R',
        meaning: 'Two equivalence classes are either completely identical or totally disjoint — never partially overlapping!',
      },
      {
        id: 'm8-f2',
        title: 'Congruence Modulo n',
        latex: 'a \\equiv b \\pmod n \\iff n \\mid (a - b) \\qquad (n \\in \\mathbb{N})',
        meaning: 'Produces exactly n distinct equivalence classes [0], [1], …, [n − 1] over ℤ.',
      },
    ],
    visualKey: 'equivalence-partition',
    comparisonTables: [
      {
        title: 'Equivalence Verification & Single-Property Failures',
        headers: ['Relation on Specified Set', 'Ref?', 'Sym?', 'Trans?', 'Verdict'],
        rows: [
          { cells: ['a \\equiv b \\pmod 5 \\text{ on } \\mathbb{Z}', 'Yes', 'Yes', 'Yes', 'Equivalence Relation (5 classes)'], isLatexCell: [true, false, false, false, false] },
          { cells: ['L_1 \\parallel L_2 \\text{ on coplanar lines}', 'Yes', 'Yes', 'Yes', 'Equivalence Relation (directions)'], isLatexCell: [true, false, false, false, false] },
          { cells: ['L_1 \\perp L_2 \\text{ on lines}', 'No', 'Yes', 'No', 'Fails Reflexive & Transitive'], isLatexCell: [true, false, false, false, false] },
          { cells: ['a \\le b \\text{ on } \\mathbb{R}', 'Yes', 'No', 'Yes', 'Partial Order (Fails Symmetry only)'], isLatexCell: [true, false, false, false, false] },
          { cells: ['|a - b| \\le 1 \\text{ on } \\mathbb{Z}', 'Yes', 'Yes', 'No', 'Fails Transitivity only: (1,2),(2,3) ⇏ (1,3)'], isLatexCell: [true, false, false, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Why classes cannot overlap: if $c \\in [a] \\cap [b]$, then $a \\sim c$ and $c \\sim b$, so by transitivity $a \\sim b$, forcing $[a] = [b]$.',
      'Smallest equivalence relation on $A$ is $I_A$ ($n$ singleton classes); largest is $A \\times A$ ($1$ single class $A$).',
      'Counting equivalence relations on $n$ elements uses Bell numbers $B_n$ ($B_1=1, B_2=2, B_3=5, B_4=15$).',
    ],
    shortcuts: [
      {
        title: 'Function-Kernel Shortcut',
        technique: 'Any relation defined by $a \\sim b \\iff f(a) = f(b)$ for a well-defined function $f$ is AUTOMATICALLY an equivalence relation (classes are level sets of $f$).',
      },
    ],
    microExamples: [
      {
        prompt: 'What is the smallest equivalence relation on $A = \\{1, 2, 3\\}$ containing $(1, 2)$?',
        steps: [
          'Must include diagonal: $(1,1), (2,2), (3,3)$.',
          'Must close $(1,2)$ symmetrically: add $(2,1)$. Now $\{1,2\}$ and $\{3\}$ are classes $\\implies 5$ pairs.',
        ],
        takeaway: 'Close by partitioning the set into the coarsest independent blocks forced by given pairs.',
      },
    ],
    traps: [
      {
        id: 'm8-t1',
        trap: 'Believing $aRb$ and $cRb$ implies $aRc$ without reversing the second pair.',
        correction: 'Correct transitivity pattern needs $(a,b)$ and $(b,c)$, though symmetry lets you flip $(c,b) \\to (b,c)$. Always verify Symmetry BEFORE applying such flips!',
      },
    ],
    rapidRecall: [
      'Equivalence = Reflexive + Symmetric + Transitive.',
      'Distinct equivalence classes partition $A$: mutually disjoint and union equals $A$.',
      'Equality-type conditions $f(x) = f(y)$ always define equivalence relations.',
    ],
  },
  {
    id: 'mod-09',
    number: 9,
    title: 'Functions, Domain, Codomain and Range',
    shortTitle: 'Domain & Range',
    priority: 'Very High',
    category: 'Mappings',
    estimatedMinutes: 5,
    conceptSnapshot:
      'A function $f: A \\to B$ is a specialized relation assigning every element in Domain $A$ to a UNIQUE image in Codomain $B$. Natural domain hunting intersects every algebraic guard simultaneously, while range calculation tracks attainable outputs.',
    definitions: [
      {
        term: 'Function & Uniqueness Rule',
        symbol: 'f: A \\to B',
        definition: 'Relation $f \\subseteq A \\times B$ where every $x \\in A$ has ONE and ONLY ONE $y \\in B$ with $(x, y) \\in f$ ($y = f(x)$).',
      },
      {
        term: 'Image & Preimage',
        symbol: 'f(x),\\; f^{-1}(S)',
        definition: '$y = f(x)$ is the unique image of $x$; preimage $f^{-1}(\\{y\\}) = \\{x \\in A : f(x) = y\\}$ can have $0, 1$, or many points.',
      },
      {
        term: 'Equality of Functions',
        symbol: 'f = g',
        definition: '$\\text{Dom}(f) = \\text{Dom}(g)$, same codomain convention, AND $f(x) = g(x)$ for every $x$ in the domain.',
      },
    ],
    formulas: [
      {
        id: 'm9-f1',
        title: 'Master Domain Restrictions Toolkit',
        latex: '\\frac{1}{g(x)} \\Rightarrow g(x)\\neq 0, \\quad \\sqrt[2k]{g(x)} \\Rightarrow g(x)\\ge 0, \\quad \\log_b g(x) \\Rightarrow g(x)>0,\\; b>0, b\\neq 1',
        meaning: 'Odd-order roots (∛g(x)) impose NO sign restriction on g(x); compound expressions require INTERSECTION of all restrictions.',
      },
      {
        id: 'm9-f2',
        title: 'Rational Quadratic Discriminant Method for Range',
        latex: 'y = \\frac{ax^2+bx+c}{px^2+qx+r} \\implies (py-a)x^2 + (qy-b)x + (ry-c) = 0,\\; \\Delta \\ge 0',
        condition: 'Must also separately check the special value y = a/p where leading coefficient vanishes!',
      },
    ],
    visualKey: 'domain-toolkit',
    comparisonTables: [
      {
        title: 'High-Speed Range Determination Methods',
        headers: ['Function Form', 'Best Method', 'Key Idea / Output'],
        rows: [
          { cells: ['ax^2 + bx + c', 'Completing the square', 'a>0 \\Rightarrow [\\frac{4ac-b^2}{4a}, \\infty);\\; a<0 \\Rightarrow (-\\infty, \\frac{4ac-b^2}{4a}]'], isLatexCell: [true, false, true] },
          { cells: ['\\frac{P_2(x)}{Q_2(x)}', 'Quadratic discriminant Δ ≥ 0', 'Require x \\in \\mathbb{R} \\implies B^2 - 4AC \\ge 0; check leading ratio'], isLatexCell: [true, false, true] },
          { cells: ['a\\sin x + b\\cos x', 'Cauchy / R-method', 'Range is [-\\sqrt{a^2+b^2},\\; \\sqrt{a^2+b^2}]'], isLatexCell: [true, false, true] },
          { cells: ['x + \\frac{1}{x} \\; (x \\neq 0)', 'AM ≥ GM inequality', '(-\\infty, -2] \\cup [2, \\infty)'], isLatexCell: [true, false, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Vertical Line Test: a curve in $\\mathbb{R}^2$ represents $y = f(x)$ iff every vertical line cuts it at most ONCE.',
      'Always $\\text{Range}(f) \\subseteq \\text{Codomain}(f)$; codomain is declared in the definition, range is computed.',
      'Composition compatibility: $f(g(x))$ requires BOTH $x \\in \\text{Dom}(g)$ AND $g(x) \\in \\text{Dom}(f)$.',
    ],
    shortcuts: [
      {
        title: 'Log-Root Combined Guard',
        technique: 'For $\\frac{1}{\\sqrt{g(x)}}$ immediately write strict inequality $g(x) > 0$ (combining $g \\ge 0$ and $g \\neq 0$ in one step).',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the domain of $f(x) = \\sqrt{x - 1} + \\sqrt{5 - x}$.',
        steps: [
          'First root requires $x - 1 \\ge 0 \\implies x \\ge 1$.',
          'Second root requires $5 - x \\ge 0 \\implies x \\le 5$.',
          'Intersection gives $[1, 5]$.',
        ],
        takeaway: 'Sum of two radicals must satisfy both radicands simultaneously.',
      },
    ],
    traps: [
      {
        id: 'm9-t1',
        trap: 'Missing the leading-coefficient collapse in rational discriminant range problems.',
        correction: 'In $y = \\frac{x^2}{x^2+1}$, setting $(y-1)x^2 + y = 0$ assumes $y \\neq 1$; check $y = 1$ manually ($0\\cdot x^2 + 1 = 0$ impossible $\\implies 1$ is excluded, range $[0, 1)$).',
      },
      {
        id: 'm9-t2',
        trap: 'Claiming $f(x) = \\ln(x^2)$ and $g(x) = 2\\ln x$ are equal functions.',
        correction: 'Dom$(f) = \\mathbb{R}\\setminus\\{0\\}$ whereas Dom$(g) = (0, \\infty)$, so $f \\neq g$!',
      },
    ],
    rapidRecall: [
      'Denominator $\\neq 0$, Even-root $\\ge 0$, Radical-denominator $> 0$, Log argument $> 0$.',
      'Vertical line test checks Function validity; Codomain vs Range differs unless onto.',
    ],
  },
  {
    id: 'mod-10',
    number: 10,
    title: 'Types of Functions',
    shortTitle: 'Function Types',
    priority: 'Very High',
    category: 'Mappings',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Injectivity (1-1), surjectivity (onto), parity (even/odd), periodicity, and monotonicity govern invertibility and equation solving. Crucially, whether a function is injective or surjective depends heavily on its declared domain and codomain.',
    definitions: [
      {
        term: 'Injective (One-One) vs Many-One',
        symbol: 'f(x_1)=f(x_2)\\implies x_1=x_2',
        definition: 'Distinct inputs produce distinct outputs. Not injective $\\implies$ Many-One.',
      },
      {
        term: 'Surjective (Onto) vs Into',
        symbol: '\\text{Range}(f) = \\text{Codomain}(f)',
        definition: 'Every codomain element has at least one preimage. Strict subset $\\text{Range} \\subsetneq \\text{Codomain} \\implies$ Into.',
      },
      {
        term: 'Bijective',
        symbol: '1\\text{-}1 \\text{ and Onto}',
        definition: 'Perfect pairing between Domain and Codomain; exact condition for two-sided invertibility.',
      },
      {
        term: 'Even, Odd & Periodic',
        symbol: 'f(-x)=\\pm f(x),\\; f(x+T)=f(x)',
        definition: 'On symmetric domain: Even ($f(-x)=f(x)$), Odd ($f(-x)=-f(x)$). Fundamental period is least $T > 0$.',
      },
    ],
    formulas: [
      {
        id: 'm10-f1',
        title: 'Finite Function Counting Formulas (|A| = m, |B| = n)',
        latex: '\\text{Total} = n^m, \\qquad \\text{One-One} = \\frac{n!}{(n-m)!} \\; (n \\ge m), \\qquad \\text{Bijective} = n! \\; (m = n)',
        condition: 'If m > n, One-One count = 0 (Pigeonhole Principle). If m ≠ n, Bijective count = 0.',
      },
      {
        id: 'm10-f2',
        title: 'Advanced: Onto Function Count (PIE)',
        latex: 'N_{\\text{onto}}(A \\to B) = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k} (n - k)^m \\qquad (m \\ge n)',
        condition: 'If m < n, Onto count = 0; supplementary competitive IAT counting formula.',
      },
    ],
    visualKey: 'function-mapping',
    comparisonTables: [
      {
        title: 'Verification Methods for Function Classes',
        headers: ['Property', 'Algebraic Test', 'Graphical / Calculus Test'],
        rows: [
          { cells: ['One-One (Injective)', 'f(x_1) = f(x_2) \\implies x_1 = x_2', 'Horizontal line cuts graph ≤ 1 time; strictly monotonic f\'(x)≥0 or ≤0 (isolated 0s)'], isLatexCell: [false, true, false] },
          { cells: ['Onto (Surjective)', '\\text{Solve } y = f(x) \\text{ for all } y\\in B', '\\text{Every horizontal line } y=b\\in B \\text{ hits graph} \\ge 1 \\text{ time}'], isLatexCell: [false, true, true] },
          { cells: ['Even / Odd', 'f(-x) = f(x) \\;/\\; f(-x) = -f(x)', 'Even: symmetric about y-axis; Odd: symmetric about origin'], isLatexCell: [false, true, false] },
          { cells: ['Periodic', 'f(x+T) = f(x) \\; \\forall x', 'Graph repeats identically every horizontal shift T > 0'], isLatexCell: [false, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Unique decomposition on symmetric domain: $f(x) = \\underbrace{\\frac{f(x)+f(-x)}{2}}_{\\text{Even}} + \\underbrace{\\frac{f(x)-f(-x)}{2}}_{\\text{Odd}}$.',
      'Every strictly increasing or strictly decreasing continuous function is guaranteed One-One.',
      'An odd continuous function passing through $0$ always satisfies $f(0) = 0$. Note: $f(x) = 0$ is BOTH even and odd!',
    ],
    shortcuts: [
      {
        title: 'Fast Finite Injection Check',
        technique: 'With $m$ domain elements and $n$ codomain elements: if $m > n$, injectivity is IMPOSSIBLE; if $m < n$, surjectivity is IMPOSSIBLE.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the number of onto functions from $A = \\{1, 2, 3, 4\\}$ ($m=4$) onto $B = \\{a, b\\}$ ($n=2$).',
        steps: [
          'Total functions $= 2^4 = 16$.',
          'Subtract non-onto functions where every input goes to all-$a$ ($1$) or all-$b$ ($1$): $16 - 2 = 14$.',
        ],
        takeaway: 'For $n=2$, Onto count is simply $2^m - 2$ directly from PIE.',
      },
    ],
    traps: [
      {
        id: 'm10-t1',
        trap: 'Saying $f(x) = x^2$ is unconditionally "many-one and into".',
        correction: 'With domain/codomain $\\mathbb{R} \\to \\mathbb{R}$, yes; but $f: [0,\\infty) \\to [0,\\infty)$ IS **bijective**! Domain & codomain matter.',
      },
      {
        id: 'm10-t2',
        trap: 'Assuming every constant function has a fundamental period.',
        correction: 'Every $T > 0$ satisfies $c = c$, so a constant function is periodic with **NO smallest positive (fundamental) period**.',
      },
    ],
    rapidRecall: [
      'Vertical Line $\\implies$ Function; Horizontal Line $\\implies$ One-One.',
      'Strict monotonicity on an interval $\\implies$ Injective.',
      'Domain & codomain choice can turn a many-one/into rule into a bijection.',
    ],
  },
  {
    id: 'mod-11',
    number: 11,
    title: 'Composition and Inverse of Functions',
    shortTitle: 'Comp. & Inverse',
    priority: 'Very High',
    category: 'Transformations',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Composition chains functions sequentially ($f(g(x))$) whenever the inner outputs land inside the outer domain, while an inverse $f^{-1}$ reverses the mapping arrow cleanly iff $f$ is bijective—reflecting the graph across $y = x$.',
    definitions: [
      {
        term: 'Composition f ∘ g',
        symbol: '(f \\circ g)(x) = f(g(x))',
        definition: 'Apply $g$ first, then feed $g(x)$ into $f$. Requires $\\text{Range}(g) \\subseteq \\text{Dom}(f)$ (or restrict domain to $\{x\\in D_g : g(x)\\in D_f\}$).',
      },
      {
        term: 'Inverse Function',
        symbol: 'f^{-1}: B \\to A',
        definition: 'Exists iff $f: A \\to B$ is bijective; defined by $f^{-1}(y) = x \\iff f(x) = y$. Domain and Range interchange.',
      },
    ],
    formulas: [
      {
        id: 'm11-f1',
        title: 'Composition Associativity & Non-Commutativity',
        latex: '(f \\circ g) \\circ h = f \\circ (g \\circ h), \\qquad \\text{generally } f \\circ g \\neq g \\circ f',
        meaning: 'Order matters: inner function acts FIRST on x.',
      },
      {
        id: 'm11-f2',
        title: 'Inverse Identities',
        latex: 'f^{-1} \\circ f = I_A, \\qquad f \\circ f^{-1} = I_B, \\qquad (f^{-1})^{-1} = f',
        condition: 'Valid when f: A → B is bijective.',
      },
      {
        id: 'm11-f3',
        title: 'Shoes-and-Socks Reversal Law',
        latex: '(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}',
        condition: 'When f and g are suitably invertible; order reverses upon inversion.',
      },
    ],
    visualKey: 'composition-inverse',
    propertiesAndPatterns: [
      'Graphical symmetry: $(a, b) \\in f \\iff (b, a) \\in f^{-1}$, so the graph of $f^{-1}$ is the mirror reflection of $f$ across $y = x$.',
      'Interchange rule: $\\text{Dom}(f^{-1}) = \\text{Range}(f)$ and $\\text{Range}(f^{-1}) = \\text{Dom}(f)$.',
      'Solutions of $f(x) = f^{-1}(x)$: every solution of $f(x) = x$ is one, and if $f$ is **strictly increasing**, ALL intersections lie exclusively on $y = x$!',
    ],
    shortcuts: [
      {
        title: 'Three-Step Inverse Solver',
        technique: 'Write $y = f(x) \\to$ solve algebraically for $x$ in terms of $y$ (picking the branch matching the restricted domain!) $\\to$ swap $x$ and $y$.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find $f^{-1}$ for $f: [1, \\infty) \\to [2, \\infty)$ given by $f(x) = (x - 1)^2 + 2$.',
        steps: [
          'Set $y = (x - 1)^2 + 2 \\implies (x - 1)^2 = y - 2 \\implies x - 1 = \\pm\\sqrt{y - 2}$.',
          'Since domain is $x \\ge 1$, $x - 1 \\ge 0$, forcing the $+$ branch: $x = 1 + \\sqrt{y - 2}$.',
          'Hence $f^{-1}(x) = 1 + \\sqrt{x - 2}$ on $[2, \\infty) \\to [1, \\infty)$.',
        ],
        takeaway: 'Restricted domain determines the $\\pm$ sign unambiguously when inverting a quadratic.',
      },
    ],
    traps: [
      {
        id: 'm11-t1',
        trap: 'Confusing inverse function $f^{-1}(x)$ with reciprocal $[f(x)]^{-1} = \\frac{1}{f(x)}$.',
        correction: 'In function notation, superscript $-1$ means compositional inverse, NOT multiplicative reciprocal.',
      },
      {
        id: 'm11-t2',
        trap: 'Assuming $\\text{Dom}(f \\circ g) = \\text{Dom}(g)$.',
        correction: 'If $g(x) = x - 3$ ($\\text{Dom}=\\mathbb{R}$) and $f(u) = \\sqrt{u}$, then $f(g(x)) = \\sqrt{x-3}$ has smaller domain $[3, \\infty)$.',
      },
    ],
    rapidRecall: [
      '$(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$ (reverse order!).',
      '$f^{-1}(x)$ swaps Domain and Range and reflects across $y = x$.',
      'Non-injective quadratics become invertible once restricted to one side of the vertex.',
    ],
  },
  {
    id: 'mod-12',
    number: 12,
    title: 'Algebra of Real-Valued Functions',
    shortTitle: 'Function Algebra',
    priority: 'High',
    category: 'Real Functions',
    estimatedMinutes: 3,
    conceptSnapshot:
      'Pointwise arithmetic ($f \\pm g, fg, f/g, kf, |f|$) combines real functions only over the intersection of their domains, with quotient rules further puncturing out every zero of the denominator.',
    definitions: [
      {
        term: 'Real vs Real-Valued Function',
        symbol: 'f: D \\to \\mathbb{R}',
        definition: 'Real-valued if codomain $\\subseteq \\mathbb{R}$; Real function if BOTH domain and codomain $\\subseteq \\mathbb{R}$.',
      },
    ],
    formulas: [
      {
        id: 'm12-f1',
        title: 'Pointwise Sum, Difference, Product & Scalar Multiple',
        latex: '\\begin{aligned} (f \\pm g)(x) &= f(x) \\pm g(x), & \\text{Dom} &= D_f \\cap D_g \\\\ (fg)(x) &= f(x)g(x), & \\text{Dom} &= D_f \\cap D_g \\\\ (kf)(x) &= k \\cdot f(x), & \\text{Dom} &= D_f \\end{aligned}',
      },
      {
        id: 'm12-f2',
        title: 'Quotient & Absolute Value of a Function',
        latex: '\\left(\\frac{f}{g}\\right)(x) = \\frac{f(x)}{g(x)} \\; (g(x)\\neq 0), \\quad |f|(x) = |f(x)|',
        condition: 'Dom(f/g) = (D_f ∩ D_g) \\ {x : g(x) = 0}; Dom(|f|) = D_f.',
      },
    ],
    visualKey: 'function-algebra',
    propertiesAndPatterns: [
      'Even $\\pm$ Even = Even; Odd $\\pm$ Odd = Odd; Even $+$ Odd = Neither (unless one is identically zero).',
      'Parity multiplication/division matches sign rules: Even $\\times$ Even = Even, Odd $\\times$ Odd = Even, Even $\\times$ Odd = Odd.',
      'Periodic algebra caveat: sum of two periodic functions $f + g$ with periods $T_1, T_2$ is periodic iff $T_1 / T_2 \\in \\mathbb{Q}$.',
    ],
    shortcuts: [
      {
        title: 'Domain Before Cancellation',
        technique: 'ALWAYS record excluded points ($g(x) = 0$, inner radical $< 0$) BEFORE factoring or simplifying algebraic fractions.',
      },
    ],
    microExamples: [
      {
        prompt: 'Compare $f(x) = \\frac{x^2 - 9}{x - 3}$ and $g(x) = x + 3$.',
        steps: [
          'Although $\\frac{x^2-9}{x-3} = x+3$ for $x \\neq 3$, $f(3)$ is undefined ($0/0$).',
          'So $\\text{Dom}(f) = \\mathbb{R} \\setminus \\{3\\} \\neq \\text{Dom}(g) = \\mathbb{R}$; hence $f \\neq g$.',
        ],
        takeaway: 'Cancelling common factors removes the formula discrepancy, NOT the hole at $x=3$.',
      },
    ],
    traps: [
      {
        id: 'm12-t1',
        trap: 'Multiplying $\\sqrt{x - 1}\\cdot\\sqrt{x - 2} = \\sqrt{(x-1)(x-2)}$ blindly.',
        correction: 'RHS is defined on $(-\\infty, 1] \\cup [2, \\infty)$, while LHS requires BOTH $x\\ge 1$ and $x\\ge 2 \\implies [2, \\infty)$ only!',
      },
    ],
    rapidRecall: [
      'Compute $D_f \\cap D_g$ BEFORE algebra simplification.',
      'Quotient $f/g$ must also delete $\{x : g(x) = 0\}$.',
      'Algebraic cancellation never heals a domain hole.',
    ],
  },
  {
    id: 'mod-13',
    number: 13,
    title: 'Standard Real-Valued Functions and Graphs',
    shortTitle: 'Standard Graphs',
    priority: 'Very High',
    category: 'Real Functions',
    estimatedMinutes: 8,
    conceptSnapshot:
      'Visual fluency across the 17 canonical real-valued functions turns domain, range, symmetry, asymptote, and piecewise-inequality questions into instant mental pictures—especially around modulus ($|x|$), signum ($\\operatorname{sgn} x$), greatest integer ($\\lfloor x \\rfloor$), and fractional part ($\\{x\\}$).',
    definitions: [
      {
        term: 'Modulus Function (Distance)',
        symbol: '|x|',
        definition: '$|x - a|$ measures exact Euclidean distance between $x$ and $a$ on $\\mathbb{R}$.',
      },
      {
        term: 'Signum Function',
        symbol: '\\operatorname{sgn}(x)',
        definition: '$1$ if $x>0$, $0$ if $x=0$, $-1$ if $x<0$. Equivalent to $|x|/x$ away from $0$, with $\\operatorname{sgn}(0)=0$.',
      },
      {
        term: 'Floor & Fractional Part',
        symbol: '\\lfloor x \\rfloor, \\; \\{x\\}',
        definition: '$\\lfloor x \\rfloor =$ greatest integer $\\le x$; $\\{x\\} = x - \\lfloor x \\rfloor \\in [0, 1)$, periodic with period $1$.',
      },
    ],
    formulas: [
      {
        id: 'm13-f1',
        title: 'Fundamental Floor-Fractional Identity',
        latex: 'x = \\lfloor x \\rfloor + \\{x\\}, \\qquad \\lfloor x \\rfloor \\le x < \\lfloor x \\rfloor + 1, \\qquad 0 \\le \\{x\\} < 1',
        meaning: 'Splits every real number into its integer floor (rounded down) and non-negative remainder.',
      },
      {
        id: 'm13-f2',
        title: 'Negative Argument Floor & Mirror Identities',
        latex: '\\lfloor -x \\rfloor = \\begin{cases} -\\lfloor x \\rfloor, & x \\in \\mathbb{Z} \\\\ -\\lfloor x \\rfloor - 1, & x \\notin \\mathbb{Z} \\end{cases}, \\qquad \\{ -x \\} = 1 - \\{x\\} \\; (x \\notin \\mathbb{Z})',
        meaning: 'Explains why ⌊−1.2⌋ = −2 and {−1.2} = 0.8.',
      },
      {
        id: 'm13-f3',
        title: 'Modulus Inequalities & Square-Root Bridge',
        latex: '\\sqrt{x^2} = |x|, \\qquad |x - a| < r \\iff a - r < x < a + r \\; (r > 0)',
        meaning: 'Center-radius interpretation solves 1D absolute value inequalities in seconds.',
      },
    ],
    visualKey: 'standard-functions',
    propertiesAndPatterns: [
      'Sum $\\lfloor x \\rfloor + \\lfloor -x \\rfloor = 0$ for integers and $-1$ for non-integers.',
      'Step functions ($\\lfloor x \\rfloor, \\lceil x \\rceil, \\{x\\}$) have jump discontinuities at every integer $x \\in \\mathbb{Z}$.',
      'Graphs with vertical/horizontal asymptotes ($1/x, \\ln x, a^x$) never cross or touch their missing asymptotes unless a non-rational curve crosses a horizontal asymptote in a finite region.',
    ],
    shortcuts: [
      {
        title: 'Sign-Splitting |x - a| Sums',
        technique: 'Min value of $|x - a_1| + |x - a_2| + \\dots + |x - a_k|$ (for sorted $a_i$) occurs at the **median** of $\{a_1, \\dots, a_k\}$!',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\lfloor -1.2 \\rfloor + \\{-1.2\\} + \\operatorname{sgn}(-1.2)$.',
        steps: [
          '$\\lfloor -1.2 \\rfloor = -2$ (largest integer $\\le -1.2$).',
          '$\\{-1.2\\} = -1.2 - (-2) = +0.8$.',
          '$\\operatorname{sgn}(-1.2) = -1 \\implies -2 + 0.8 - 1 = -2.2$.',
        ],
        takeaway: 'Notice $\\lfloor x \\rfloor + \\{x\\}$ automatically reconstructs $x = -1.2$.',
      },
    ],
    traps: [
      {
        id: 'm13-t1',
        trap: 'Writing $\\lfloor -1.2 \\rfloor = -1$ or $\\{-1.2\\} = -0.2$.',
        correction: '$\\lfloor -1.2 \\rfloor = -2$ and $\\{-1.2\\} = 0.8 \\in [0, 1)$.',
      },
      {
        id: 'm13-t2',
        trap: 'Simplifying $\\sqrt{x^2} = x$.',
        correction: 'Always $\\sqrt{x^2} = |x|$ ($= -x$ when $x < 0$).',
      },
      {
        id: 'm13-t3',
        trap: 'Joining branches of $1/x$, $\\operatorname{sgn}(x)$, or $\\lfloor x \\rfloor$ across jump/infinite discontinuities.',
        correction: 'Mark excluded jumps with hollow circles ($\\circ$) and asymptotes with dashed lines.',
      },
    ],
    rapidRecall: [
      'Explore all 17 functions interactively in the Gallery above before jumping to Module 14.',
      '$\\sqrt{x^2} = |x|$; $\\operatorname{sgn}(0) = 0$; $\\lfloor x \\rfloor \\in \\mathbb{Z}$; $\\{x\\} \\in [0, 1)$.',
    ],
  },
  {
    id: 'mod-14',
    number: 14,
    title: 'Graph Transformations and Domain-Range Shortcuts',
    shortTitle: 'Transformations',
    priority: 'Very High',
    category: 'Graphs & Visuals',
    estimatedMinutes: 6,
    conceptSnapshot:
      'Every complicated curve built from a standard template decomposes into horizontal/vertical shifts, scalings, axis reflections, and modulus folds. Knowing which changes act on $x$ (horizontally, often counter-intuitively inverted) vs on $y$ (vertically, directly) gives instant domain, range, and solution counts.',
    definitions: [
      {
        term: 'Outer (y-space) vs Inner (x-space) Actions',
        symbol: 'a f(bx - h) + k',
        definition: 'Outer parameters ($a, k, |\\cdot|$ outside) transform outputs vertically; inner parameters ($b, h, |\\cdot|$ inside) act horizontally in reverse algebra direction.',
      },
    ],
    formulas: [
      {
        id: 'm14-f1',
        title: 'General Affine Graph Transformation',
        latex: 'y = a\\,f\\big(b(x - h)\\big) + k \\qquad (a \\neq 0,\\; b \\neq 0)',
        meaning: 'Scale x by 1/|b| (reflect across y-axis if b < 0), shift right by h, scale y by |a| (reflect across x-axis if a < 0), shift up by k.',
      },
      {
        id: 'm14-f2',
        title: 'Modulus Fold Rules',
        latex: 'y = |f(x)|: \\text{ reflect } f(x)<0 \\text{ over } x\\text{-axis}; \\qquad y = f(|x|): \\text{ copy } x\\ge 0 \\text{ across } y\\text{-axis}',
        condition: 'f(|x|) is ALWAYS an even function; |f(x)| always has Range ⊆ [0, ∞).',
      },
    ],
    visualKey: 'graph-transformations',
    comparisonTables: [
      {
        title: 'Master Graph Transformation Reference Table',
        headers: ['Transformation', 'Geometrical Effect', 'Domain / Range Impact', 'Common Mistake'],
        rows: [
          { cells: ['y = f(x) + a', 'Shift UP by a (down if a < 0)', 'Dom same; Range shifts +a', 'Shifting horizontally by mistake'], isLatexCell: [true, false, false, false] },
          { cells: ['y = f(x - a)', 'Shift RIGHT by a (a > 0)', 'Dom shifts +a; Range same', 'Shifting LEFT for x − a'], isLatexCell: [true, false, false, false] },
          { cells: ['y = f(x + a)', 'Shift LEFT by a (a > 0)', 'Dom shifts −a; Range same', 'Shifting RIGHT for x + a'], isLatexCell: [true, false, false, false] },
          { cells: ['y = -f(x)', 'Reflect across x-axis', 'Dom same; Range negated', 'Reflecting across y-axis'], isLatexCell: [true, false, false, false] },
          { cells: ['y = f(-x)', 'Reflect across y-axis', 'Dom negated; Range same', 'Negating output instead of input'], isLatexCell: [true, false, false, false] },
          { cells: ['y = af(x)', 'Vertical stretch (|a|>1) / shrink (0<|a|<1); flip over x if a<0', 'Dom same; Range × a (reversed if a<0)', 'Forgetting negative a flips range interval'], isLatexCell: [true, false, false, false] },
          { cells: ['y = f(ax)', 'Horizontal shrink (|a|>1) / stretch (0<|a|<1); flip over y if a<0', 'Dom ÷ a; Range same', 'Stretching horizontally when a > 1'], isLatexCell: [true, false, false, false] },
          { cells: ['y = |f(x)|', 'Portion below x-axis flips upward; above stays unchanged', 'Dom same; Range → {|y| : y ∈ Range(f)}', 'Deleting below-axis branch instead of reflecting'], isLatexCell: [true, false, false, false] },
          { cells: ['y = f(|x|)', 'Erase x < 0 branch; mirror x ≥ 0 branch across y-axis', 'Dom symmetric (-d, d); Range = f(Dom ∩ [0,∞))', 'Reflecting y < 0 instead of x ≥ 0'], isLatexCell: [true, false, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Factor horizontal scales cleanly BEFORE reading horizontal shift: $f(2x - 6) = f(2(x - 3))$ shifts right by $3$, NOT $6$!',
      'To combine $|f(x)|$ and $f(|x|)$ ($y = |f(|x|)|$), first construct $f(|x|)$ (erase left, mirror right), then fold everything below the $x$-axis upward.',
    ],
    shortcuts: [
      {
        title: 'Root-Counting by Curve Intersection',
        technique: 'Rewrite an equation $f(|x|) = k$ or $|x^2 - 4| = mx + c$ as intersection of a transformed standard curve with a line—count exact crossings visually without casework errors!',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the Range of $g(x) = 3 - 2|x + 4|$ immediately using transformations.',
        steps: [
          'Start with $|x| \\ge 0$ (Range $[0, \\infty)$).',
          'Shift $x+4$ left leaves Range $[0, \\infty)$ unchanged.',
          'Multiply by $-2$: flips to $(-\\infty, 0]$; add $3$: shifts up to $(-\\infty, 3]$.',
        ],
        takeaway: 'Track vertical operations ($\\times (-2)$ then $+3$) directly on the base range $[0, \\infty)$.',
      },
    ],
    traps: [
      {
        id: 'm14-t1',
        trap: 'Saying $y = f(2x)$ stretches the graph horizontally by factor $2$.',
        correction: 'It **compresses** horizontally by factor $1/2$ because reaching the same $f(u)$ now needs half the $x$-value.',
      },
      {
        id: 'm14-t2',
        trap: 'Reading $f(2x - 6)$ as shifted right by $6$.',
        correction: 'Factor out $2$: $f(2(x - 3))$ moves right by **$3$**, not $6$ (set inner argument $= 0$).',
      },
    ],
    rapidRecall: [
      'Inner $x$-changes invert: $f(x - h)$ shifts RIGHT; $f(ax)$ ($a>1$) compresses by $1/a$.',
      'Outer $y$-changes act literally: $af(x) + k$ scales by $a$ then shifts by $k$.',
      '$|f(x)|$ flips bottom up; $f(|x|)$ erases left and mirrors right.',
    ],
  },
];
