import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  {
    id: 'mod-09',
    number: 9,
    title: 'Fundamental Theorem of Algebra',
    shortTitle: 'Fundamental Thm of Algebra',
    priority: 'High',
    category: 'Algebraic Foundations',
    estimatedMinutes: 3,
    conceptSnapshot:
      'The Fundamental Theorem of Algebra guarantees that every non-constant polynomial with complex coefficients has at least one complex root. Consequently, a degree-\\(n\\) polynomial factors completely into exactly \\(n\\) linear factors over \\(\\mathbb{C}\\) (counted with multiplicity). For polynomials with real coefficients, non-real complex roots occur in strictly conjugate pairs \\(a \\pm ib\\), meaning any odd-degree real polynomial must possess at least one real root.',
    definitions: [
      {
        term: 'Fundamental Theorem of Algebra',
        symbol: 'P(z) = 0 \\text{ has at least one root in } \\mathbb{C}',
        definition:
          'Every non-zero single-variable polynomial of degree \\(n \\ge 1\\) with complex coefficients has at least one root in \\(\\mathbb{C}\\).',
      },
      {
        term: 'Complete Factorization Theorem',
        symbol: 'P(z) = a_n(z - \\alpha_1)(z - \\alpha_2)\\dots(z - \\alpha_n)',
        definition:
          'Every degree-\\(n\\) polynomial has exactly \\(n\\) complex roots \\(\\alpha_1, \\dots, \\alpha_n\\) when counted with algebraic multiplicity.',
        condition: '\\(a_n \\ne 0\\).',
      },
      {
        term: 'Conjugate Root Theorem',
        symbol: 'P(\\alpha + i\\beta) = 0 \\implies P(\\alpha - i\\beta) = 0',
        definition:
          'If a polynomial has strictly REAL coefficients and \\(\\alpha + i\\beta\\) (with \\(\\beta \\ne 0\\)) is a root, its complex conjugate \\(\\alpha - i\\beta\\) is also guaranteed to be a root.',
        condition: 'Coefficients of the polynomial MUST be real numbers.',
      },
    ],
    formulas: [
      {
        id: 'c9-f1',
        title: 'Polynomial Factorization over ℂ',
        latex: 'P(z) = \\sum_{k=0}^n a_k z^k = a_n \\prod_{j=1}^n (z - \\alpha_j)',
        meaning: 'Expresses any degree n polynomial as product of n complex linear factors.',
      },
      {
        id: 'c9-f2',
        title: 'Real Quadratic Factor from Conjugate Pair',
        latex: '(z - (\\alpha + i\\beta))(z - (\\alpha - i\\beta)) = z^2 - 2\\alpha z + (\\alpha^2 + \\beta^2)',
        meaning: 'Every conjugate pair generates an irreducible quadratic factor with real coefficients.',
      },
      {
        id: 'c9-f3',
        title: 'Odd-Degree Real Polynomial Root Property',
        latex: '\\deg(P) = 2m + 1 \\;\\text{with}\\; a_k \\in \\mathbb{R} \\implies \\text{At least 1 Real Root}',
        meaning: 'Non-real roots appear in pairs of 2; an odd degree cannot be partitioned solely into pairs.',
      },
    ],
    visualKey: 'fundamental-algebra',
    visualCaption:
      'Polynomial root visualizer: observe complete factorization in ℂ, real roots on horizontal axis, and conjugate pairs reflected across the real axis.',
    comparisonTables: [
      {
        title: 'Root Classification by Polynomial Degree & Coefficients',
        headers: ['Polynomial Type', 'Degree n', 'Complex Roots Total', 'Real Roots Guarantee', 'Non-Real Root Pattern'],
        rows: [
          { cells: ['Real Quadratic', '2', 'Exactly 2', '2 real OR 0 real', 'Either 0 or 1 conjugate pair (a ± ib)'], isLatexCell: [false, false, false, false, false] },
          { cells: ['Real Cubic', '3', 'Exactly 3', 'At least 1 real root guaranteed', 'Either 0 or 1 conjugate pair'], isLatexCell: [false, false, false, false, false] },
          { cells: ['Real Quartic', '4', 'Exactly 4', '4, 2, or 0 real roots', 'Either 0, 1, or 2 conjugate pairs'], isLatexCell: [false, false, false, false, false] },
          { cells: ['General Complex Coeffs', 'n', 'Exactly n', 'No guarantee of real roots', 'Conjugate pairing does NOT apply'], isLatexCell: [false, false, false, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Multiplicity Counting: A root \\(\\alpha\\) with factor \\((z - \\alpha)^m\\) counts as \\(m\\) roots toward the total of \\(n\\).',
      'Non-real roots in real polynomials: Always occur in even quantities (0, 2, 4, ...).',
      'Irrational Root Conjugate Theorem: If coefficients are rational (\\(\\mathbb{Q}\\)) and \\(p + \\sqrt{q}\\) is a root (\\(q\\) not a square), then \\(p - \\sqrt{q}\\) is also a root.',
    ],
    shortcuts: [
      {
        title: 'Cubic Real Root Deductions',
        technique:
          'If a cubic with real coefficients has one given non-real root \\(2 + 3i\\), immediately write the second root \\(2 - 3i\\). Sum of all 3 roots is \\(-b/a\\), so third root \\(\\alpha_3 = -b/a - 4\\) is real.',
        latex: '\\alpha_1 = 2 + 3i, \\; \\alpha_2 = 2 - 3i \\implies \\alpha_3 \\in \\mathbb{R}',
      },
    ],
    microExamples: [
      {
        prompt: 'Form the monic polynomial of lowest degree with real coefficients having roots 1 and \\(2 + i\\).',
        steps: [
          'Since coefficients must be real, the non-real root \\(2 + i\\) must have its conjugate \\(2 - i\\) as a root.',
          'The three roots are \\(1\\), \\(2 + i\\), and \\(2 - i\\).',
          'Combine the conjugate pair into a real quadratic: \\((x - (2 + i))(x - (2 - i)) = (x - 2)^2 - i^2 = x^2 - 4x + 5\\).',
          'Multiply by linear factor \\((x - 1)\\): \\((x - 1)(x^2 - 4x + 5) = x^3 - 5x^2 + 9x - 5\\).',
        ],
        takeaway: 'Conjugate pairs combine into irreducible real quadratics.',
      },
    ],
    traps: [
      {
        id: 't-09-1',
        trap: 'Assuming roots always occur in conjugate pairs for ANY polynomial.',
        whyWrong: 'The Conjugate Root Theorem holds ONLY when all coefficients of the polynomial are REAL numbers.',
        correction: 'If \\(P(x) = x^2 - ix - 2 = 0\\), roots are \\(2i\\) and \\(-i\\); they are NOT conjugate pairs because the coefficient \\(-i\\) is non-real.',
      },
      {
        id: 't-09-2',
        trap: 'Thinking a degree-n polynomial must have n DISTINCT roots.',
        whyWrong: 'Roots can be repeated. For example, \\((x - 2)^5 = 0\\) has only 1 distinct root with multiplicity 5.',
        correction: 'Degree \\(n\\) guarantees \\(n\\) roots COUNTED WITH MULTIPLICITY.',
      },
    ],
    rapidRecall: [
      'Degree \\(n\\) polynomial has exactly \\(n\\) complex roots counted with multiplicity',
      'Over \\(\\mathbb{C}\\), every polynomial factors completely into linear factors',
      'Real-coefficient polynomial: non-real roots occur in conjugate pairs \\(a \\pm ib\\)',
      'Every odd-degree real polynomial has at least one real root',
      'Conjugate root pairing fails if coefficients are non-real',
    ],
  },
  {
    id: 'mod-10',
    number: 10,
    title: 'Quadratic Equations and Solution Methods',
    shortTitle: 'Quadratic Equations & Methods',
    priority: 'Very High',
    category: 'Quadratic Theory',
    estimatedMinutes: 5,
    conceptSnapshot:
      'The general quadratic equation in standard form is \\(ax^2 + bx + c = 0\\) with \\(a \\ne 0\\). Solved algebraically via Factorization (when easily split), Completing the Square (by completing the binomial square \\([x + b/(2a)]^2\\)), or the universal Quadratic Formula \\(x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\). When \\(D < 0\\), the formula seamlessly yields non-real complex conjugate roots \\(x = -\\frac{b}{2a} \\pm i\\frac{\\sqrt{-D}}{2a}\\).',
    definitions: [
      {
        term: 'Standard Quadratic Equation',
        symbol: 'ax^2 + bx + c = 0',
        definition:
          'A second-degree polynomial equation where \\(a, b, c \\in \\mathbb{R}\\) (or \\(\\mathbb{C}\\)) and leading coefficient \\(a \\ne 0\\).',
        condition: 'Leading coefficient \\(a\\) cannot be zero (otherwise it degenerates to linear).',
      },
      {
        term: 'Completing the Square',
        symbol: '\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}',
        definition:
          'Algebraic restructuring that isolates the variable into a single perfect square binomial, from which square roots are extracted.',
      },
      {
        term: 'Quadratic Formula',
        symbol: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        definition:
          'The closed-form analytic formula yielding both roots of any quadratic equation for arbitrary coefficients.',
      },
    ],
    formulas: [
      {
        id: 'c10-f1',
        title: 'Master Quadratic Formula',
        latex: 'x = \\frac{-b \\pm \\sqrt{D}}{2a}, \\qquad D = b^2 - 4ac',
        meaning: 'Universal solution formula for any quadratic equation.',
      },
      {
        id: 'c10-f2',
        title: 'Complex Conjugate Roots Formula (D < 0)',
        latex: 'x = -\\frac{b}{2a} \\pm i \\frac{\\sqrt{-D}}{2a} = -\\frac{b}{2a} \\pm i \\frac{\\sqrt{4ac - b^2}}{2a}',
        meaning: 'Explicit separation into real and imaginary parts when discriminant is negative.',
      },
      {
        id: 'c10-f3',
        title: 'Equations Reducible to Quadratic (Substitution)',
        latex: 'a[f(x)]^2 + b[f(x)] + c = 0 \\implies ay^2 + by + c = 0 \\quad (\\text{where } y = f(x))',
        meaning: 'Solves biquadratic, exponential, and reciprocal equations by setting y = f(x).',
      },
    ],
    visualKey: 'quadratic-methods',
    visualCaption:
      'Solution methods comparison lab: inspect Factorization, Completing the Square, and the Quadratic Formula side-by-side.',
    comparisonTables: [
      {
        title: 'Strategic Method Selection Guide',
        headers: ['Solution Method', 'Ideal Algebraic Condition', 'Speed / Efficiency', 'Limitation / Failure Case'],
        rows: [
          { cells: ['Direct Factorization', 'D is a perfect square; rational factors obvious', 'Fastest (5–10 seconds)', 'Difficult when roots involve irrational radicals or complex numbers'], isLatexCell: [false, false, false, false] },
          { cells: ['Completing the Square', 'a = 1 and b is an even integer', 'Moderate (reveals vertex directly)', 'Cumbersome fractions if a > 1 or b is odd'], isLatexCell: [false, false, false, false] },
          { cells: ['Quadratic Formula', 'Universal for all quadratic equations', 'Reliable and algorithmic', 'Prone to arithmetic sign errors with -b and -4ac'], isLatexCell: [false, false, false, false] },
          { cells: ['Substitution y = f(x)', 'Equations of form ax⁴ + bx² + c = 0 or a²ˣ + b(aˣ) + c = 0', 'Transforms high-degree to degree 2', 'Must check domain constraints on y (e.g. y = aˣ > 0)'], isLatexCell: [false, false, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Completing the square derivation: Divide by \\(a\\) \\(\\to x^2 + \\frac{b}{a}x = -\\frac{c}{a}\\); Add \\((\\frac{b}{2a})^2\\) to both sides \\(\\to (x + \\frac{b}{2a})^2 = \\frac{b^2 - 4ac}{4a^2}\\); Take square root \\(\\to x + \\frac{b}{2a} = \\frac{\\pm \\sqrt{b^2 - 4ac}}{2a}\\).',
      'Pure imaginary roots: Occur when \\(b = 0\\) and \\(ac > 0\\) (e.g., \\(x^2 + 9 = 0 \\implies x = \\pm 3i\\)).',
      'Extraneous Roots: Squaring both sides of an equation (e.g. \\(\\sqrt{x+3} = x - 1\\)) produces a quadratic that may introduce invalid extraneous solutions. Always verify roots in the original equation!',
    ],
    shortcuts: [
      {
        title: 'Biquadratic Substitution Protocol',
        technique:
          'For \\(ax^4 + bx^2 + c = 0\\), substitute \\(y = x^2\\). Solve \\(ay^2 + by + c = 0\\). Discard \\(y < 0\\) if real roots are requested; extract \\(x = \\pm \\sqrt{y}\\) for each valid \\(y\\).',
        latex: 'x^4 - 5x^2 + 4 = 0 \\implies y^2 - 5y + 4 = 0 \\implies y = 1, 4 \\implies x = \\pm 1, \\pm 2',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve \\(x^2 - 4x + 13 = 0\\) over the complex numbers.',
        steps: [
          'Identify coefficients: \\(a = 1, b = -4, c = 13\\).',
          'Calculate discriminant: \\(D = (-4)^2 - 4(1)(13) = 16 - 52 = -36 < 0\\).',
          'Apply quadratic formula: \\(x = \\frac{-(-4) \\pm \\sqrt{-36}}{2(1)} = \\frac{4 \\pm 6i}{2} = 2 \\pm 3i\\).',
        ],
        takeaway: 'Negative discriminant directly yields complex conjugate roots.',
      },
    ],
    traps: [
      {
        id: 't-10-1',
        trap: 'Dropping the root \\(x = 0\\) by dividing through by \\(x\\) in \\(ax^2 + bx = 0\\).',
        whyWrong: 'Division by \\(x\\) assumes \\(x \\ne 0\\), instantly destroying the root \\(x = 0\\).',
        correction: 'Always factor: \\(x(ax + b) = 0 \\implies x = 0\\) or \\(x = -b/a\\).',
      },
      {
        id: 't-10-2',
        trap: 'Sign error in \\(-b\\) when \\(b\\) is already negative: writing \\(-(-4)\\) as \\(-4\\).',
        whyWrong: 'Double negative becomes positive: \\(-(-4) = +4\\).',
        correction: 'Carefully bracket: \\(-b = -(-4) = 4\\).',
      },
    ],
    rapidRecall: [
      'Standard form: \\(ax^2 + bx + c = 0\\) with \\(a \\ne 0\\)',
      'Quadratic formula: \\(x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\)',
      '\\(D < 0 \\implies x = -\\frac{b}{2a} \\pm i\\frac{\\sqrt{-D}}{2a}\\)',
      'Completing the square adds \\((b/2a)^2\\) to both sides',
      'Check for extraneous roots whenever squaring equations',
      'Never divide by \\(x\\) to solve \\(ax^2 + bx = 0\\)',
    ],
  },
  {
    id: 'mod-11',
    number: 11,
    title: 'Discriminant and Nature of Roots',
    shortTitle: 'Discriminant & Root Nature',
    priority: 'Very High',
    category: 'Quadratic Theory',
    estimatedMinutes: 5,
    conceptSnapshot:
      'The discriminant \\(D = b^2 - 4ac\\) dictates the nature of the roots of a real-coefficient quadratic without solving the equation. \\(D > 0\\) yields two distinct real roots (parabola cuts x-axis twice), \\(D = 0\\) yields two equal real roots (parabola touches x-axis), and \\(D < 0\\) yields two non-real complex conjugate roots (parabola never intersects x-axis). Combining \\(D\\), sum \\(S = -b/a\\), and product \\(P = c/a\\) fully determines root signs.',
    definitions: [
      {
        term: 'Discriminant (D)',
        symbol: 'D = b^2 - 4ac',
        definition:
          'The algebraic quantity under the square root in the quadratic formula that discriminates between real, equal, and non-real roots.',
      },
      {
        term: 'Real & Distinct Roots',
        symbol: 'D > 0',
        definition:
          'Two unique real roots. The graph of \\(y = ax^2 + bx + c\\) intersects the real \\(x\\)-axis at two distinct points.',
      },
      {
        term: 'Real & Equal Roots (Repeated Root)',
        symbol: 'D = 0',
        definition:
          'Two coinciding real roots of multiplicity 2: \\(x = -b/(2a)\\). The parabola is tangent to the real \\(x\\)-axis at its vertex.',
      },
      {
        term: 'Non-Real Complex Conjugate Roots',
        symbol: 'D < 0',
        definition:
          'Two non-real roots \\(p \\pm iq\\). The parabola lies entirely on one side of the \\(x\\)-axis without touching or intersecting it.',
      },
    ],
    formulas: [
      {
        id: 'c11-f1',
        title: 'Discriminant Expression',
        latex: 'D = b^2 - 4ac',
        meaning: 'Quantity under the radical in the quadratic formula.',
      },
      {
        id: 'c11-f2',
        title: 'Rational Roots Condition (Rational Coefficients)',
        latex: 'a, b, c \\in \\mathbb{Q} \\;\\text{and}\\; D = k^2 \\;(k \\in \\mathbb{Q}) \\implies \\text{Roots are strictly Rational}',
        meaning: 'If D is not a rational square, roots are irrational conjugate pairs p ± √q.',
      },
      {
        id: 'c11-f3',
        title: 'Sign of Real Roots Criteria',
        latex: '\\begin{cases} \\text{Both Roots Positive: } & D \\ge 0, \\; -\\frac{b}{a} > 0, \\; \\frac{c}{a} > 0 \\\\[4pt] \\text{Both Roots Negative: } & D \\ge 0, \\; -\\frac{b}{a} < 0, \\; \\frac{c}{a} > 0 \\\\[4pt] \\text{Opposite Signs: } & \\frac{c}{a} < 0 \\;(\\text{Guarantees } D > 0) \\end{cases}',
        meaning: 'Determines root signs without calculating roots.',
      },
    ],
    visualKey: 'discriminant-graph',
    visualCaption:
      'Parabolic curve on coordinate plane showing roots and vertex, plus companion mini-Argand plane for complex roots when D < 0.',
    comparisonTables: [
      {
        title: 'Discriminant vs Nature of Roots (Real Coefficients)',
        headers: ['Discriminant Value', 'Nature of Roots', 'x-Axis Intersections', 'Geometric Parabola Configuration'],
        rows: [
          { cells: ['D > 0', 'Two distinct real roots', '2 distinct intersections', 'Cuts x-axis at x₁ and x₂'], isLatexCell: [true, false, false, false] },
          { cells: ['D = 0', 'Two equal real roots (multiplicity 2)', '1 tangent point of contact', 'Vertex touches x-axis at x = -b/(2a)'], isLatexCell: [true, false, false, false] },
          { cells: ['D < 0', 'Two non-real complex conjugate roots', '0 real intersections', 'Entirely above (a > 0) or entirely below (a < 0) x-axis'], isLatexCell: [true, false, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Opposite signs automatically guarantee \\(D > 0\\): If \\(c/a < 0\\), then \\(ac < 0\\), making \\(-4ac > 0\\). Since \\(b^2 \\ge 0\\), \\(D = b^2 - 4ac > 0\\) unconditionally!',
      'Condition for Perfect Square Quadratic: \\(ax^2 + bx + c\\) is a perfect square of a linear polynomial if and only if \\(D = b^2 - 4ac = 0\\) and \\(a > 0\\).',
      'Common Real Root Condition: Two quadratics have a common root if \\((c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)\\).',
    ],
    shortcuts: [
      {
        title: 'Instant Opposite Sign Test',
        technique:
          'If the leading coefficient \\(a\\) and constant \\(c\\) have opposite signs (e.g. \\(2x^2 + 7x - 5 = 0\\)), roots are guaranteed to be real and of opposite signs without computing \\(D\\).',
        latex: 'ac < 0 \\implies D > 0 \\;\\text{strictly, with opposite sign roots}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find all real values of \\(k\\) for which \\(x^2 - 2kx + (k + 2) = 0\\) has equal roots.',
        steps: [
          'Equal roots require \\(D = 0\\).',
          'Calculate discriminant: \\(a = 1, b = -2k, c = k + 2\\).',
          '\\(D = (-2k)^2 - 4(1)(k + 2) = 4k^2 - 4k - 8 = 0\\).',
          'Divide by 4: \\(k^2 - k - 2 = 0 \\implies (k - 2)(k + 1) = 0\\).',
          'Values of \\(k\\): \\(k = 2\\) or \\(k = -1\\).',
        ],
        takeaway: 'Equal roots condition D = 0 produces an equation in the unknown parameter.',
      },
    ],
    traps: [
      {
        id: 't-11-1',
        trap: 'Assuming \\(D > 0\\) implies both roots are positive.',
        whyWrong: '\\(D > 0\\) only means the roots are REAL and DISTINCT. They could both be negative (e.g. \\(x^2 + 5x + 6 = 0 \\implies D = 1 > 0\\), roots \\(-2, -3\\)).',
        correction: 'To ensure positive roots, check THREE conditions: \\(D \\ge 0\\), \\(-b/a > 0\\), and \\(c/a > 0\\).',
      },
      {
        id: 't-11-2',
        trap: 'Plotting complex roots as intersections on the real Cartesian \\(x\\)-axis when \\(D < 0\\).',
        whyWrong: 'The real \\(x\\)-axis only displays real numbers \\(\\mathbb{R}\\). Complex roots cannot appear on a real graph.',
        correction: 'Complex roots lie in the companion Argand plane, not on the Cartesian \\(x\\)-axis.',
      },
    ],
    rapidRecall: [
      '\\(D = b^2 - 4ac\\)',
      '\\(D > 0 \\implies 2\\) distinct real roots (cuts x-axis twice)',
      '\\(D = 0 \\implies 1\\) repeated real root (touches x-axis)',
      '\\(D < 0 \\implies 2\\) non-real conjugate roots (no real x-intercepts)',
      'Both roots positive: \\(D \\ge 0, \\; -b/a > 0, \\; c/a > 0\\)',
      'Opposite signs: \\(c/a < 0\\) (automatically guarantees \\(D > 0\\))',
      'Rational roots require rational coefficients and \\(D = k^2\\)',
    ],
  },
  {
    id: 'mod-12',
    number: 12,
    title: 'Relationship Between Roots and Coefficients',
    shortTitle: 'Roots & Coefficients (Vieta)',
    priority: 'Very High',
    category: 'Quadratic Theory',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Vieta\'s formulas connect the roots \\(\\alpha, \\beta\\) of \\(ax^2 + bx + c = 0\\) directly to its coefficients: Sum \\(S = \\alpha + \\beta = -b/a\\) and Product \\(P = \\alpha\\beta = c/a\\). Any symmetric function of the roots (such as \\(\\alpha^2 + \\beta^2\\), \\(\\alpha^3 + \\beta^3\\), or \\(|\\alpha - \\beta|\\)) can be evaluated purely in terms of \\(S\\) and \\(P\\) without solving the equation.',
    definitions: [
      {
        term: "Vieta's Formulas for Quadratics",
        symbol: '\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}',
        definition:
          'Derived by equating coefficients in \\(ax^2 + bx + c = a(x - \\alpha)(x - \\beta) = a[x^2 - (\\alpha + \\beta)x + \\alpha\\beta]\\).',
      },
      {
        term: 'Symmetric Function of Roots',
        symbol: 'f(\\alpha, \\beta) = f(\\beta, \\alpha)',
        definition:
          'An algebraic expression whose value remains completely unchanged when \\(\\alpha\\) and \\(\\beta\\) are interchanged.',
      },
      {
        term: 'Newton Sum Recurrence (Power Sums)',
        symbol: 'U_n = \\alpha^n + \\beta^n',
        definition:
          'Satisfies the linear recurrence \\(a U_n + b U_{n-1} + c U_{n-2} = 0 \\iff U_n = S U_{n-1} - P U_{n-2}\\) for all \\(n \\ge 2\\).',
      },
    ],
    formulas: [
      {
        id: 'c12-f1',
        title: 'Symmetric Sum of Squares & Cubes',
        latex: '\\alpha^2 + \\beta^2 = S^2 - 2P, \\qquad \\alpha^3 + \\beta^3 = S^3 - 3PS = S(S^2 - 3P)',
        meaning: 'Expressed purely via sum S and product P.',
      },
      {
        id: 'c12-f2',
        title: 'Absolute Difference Between Roots',
        latex: '|\\alpha - \\beta| = \\sqrt{(\\alpha + \\beta)^2 - 4\\alpha\\beta} = \\sqrt{S^2 - 4P} = \\frac{\\sqrt{D}}{|a|}',
        meaning: 'Measures the horizontal distance between roots on the real axis.',
      },
      {
        id: 'c12-f3',
        title: 'Harmonic and Ratio Symmetric Identities',
        latex: '\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{S}{P}, \\qquad \\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = \\frac{S^2 - 2P}{P} \\quad (P \\ne 0)',
        meaning: 'Standard fractional symmetric evaluations.',
      },
      {
        id: 'c12-f4',
        title: 'Special Root Relation Conditions',
        latex: '\\begin{cases} \\text{Opposite Roots (}\\alpha = -\\beta\\text{):} & b = 0 \\\\[4pt] \\text{Reciprocal Roots (}\\alpha = 1/\\beta\\text{):} & c = a \\\\[4pt] \\text{One Root Zero (}\\alpha = 0\\text{):} & c = 0 \\\\[4pt] \\text{Roots in Ratio } m : n: & \\frac{(m+n)^2}{mn} = \\frac{b^2}{ac} \\end{cases}',
        meaning: 'Structural constraints linking coefficients directly to root patterns.',
      },
    ],
    visualKey: 'root-coefficient-explorer',
    visualCaption:
      'Vieta & symmetric expressions explorer: adjust coefficients to evaluate α² + β², α³ + β³, |α - β|, and higher Newton power sums.',
    comparisonTables: [
      {
        title: 'Symmetric Expressions Master Catalog',
        headers: ['Target Expression', 'Decomposition in S & P', 'Validity / Restriction', 'IISER Shortcut'],
        rows: [
          { cells: ['\\alpha^2 + \\beta^2', 'S^2 - 2P', 'Valid for all roots', 'Quick variance analog'], isLatexCell: [true, true, false, false] },
          { cells: ['\\alpha^3 + \\beta^3', 'S^3 - 3PS', 'Valid for all roots', 'S(S² - 3P)'], isLatexCell: [true, true, false, false] },
          { cells: ['(\\alpha - \\beta)^2', 'S^2 - 4P = D/a^2', 'Valid for real & complex', 'Square of root separation'], isLatexCell: [true, true, false, false] },
          { cells: ['1/\\alpha + 1/\\beta', 'S / P', 'P \\ne 0 (no root zero)', 'Ratio of sum to product'], isLatexCell: [true, true, true, false] },
          { cells: ['\\alpha^4 + \\beta^4', '(S^2 - 2P)^2 - 2P^2', 'Valid for all roots', 'Apply recurrence U₄ = S U₃ - P U₂'], isLatexCell: [true, true, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Vieta holds over \\(\\mathbb{C}\\): Formulas \\(\\alpha + \\beta = -b/a\\) and \\(\\alpha\\beta = c/a\\) remain strictly true even when roots and coefficients are non-real complex numbers.',
      'Sign in sum: \\(\\alpha + \\beta = -b/a\\) carries a negative sign; \\(\\alpha\\beta = c/a\\) carries a positive sign.',
      'Newton recurrence power: For \\(x^2 - x - 1 = 0\\), \\(S = 1, P = -1\\), giving the Fibonacci sequence \\(U_n = U_{n-1} + U_{n-2}\\).',
    ],
    shortcuts: [
      {
        title: 'Higher Power Sums via Newton Recurrence',
        technique:
          'To compute \\(\\alpha^5 + \\beta^5\\), avoid expanding \\((\\alpha+\\beta)^5\\). Use \\(U_n = S U_{n-1} - P U_{n-2}\\) iteratively from \\(U_1 = S\\) and \\(U_2 = S^2 - 2P\\).',
        latex: 'U_5 = S U_4 - P U_3',
      },
      {
        title: 'Roots in Ratio m : n',
        technique:
          'If roots are in ratio \\(m : n\\), remember: \\(\\frac{(m + n)^2}{m n} = \\frac{b^2}{ac}\\).',
        latex: '\\frac{b^2}{ac} = \\frac{(m+n)^2}{mn}',
      },
    ],
    microExamples: [
      {
        prompt: 'If \\(\\alpha\\) and \\(\\beta\\) are roots of \\(2x^2 - 3x - 5 = 0\\), evaluate \\(\\alpha^2 + \\beta^2\\).',
        steps: [
          'Find \\(S\\) and \\(P\\): \\(S = -(-3)/2 = 3/2\\); \\(P = -5/2\\).',
          'Formula: \\(\\alpha^2 + \\beta^2 = S^2 - 2P\\).',
          'Calculate: \\((3/2)^2 - 2(-5/2) = 9/4 + 5 = 9/4 + 20/4 = 29/4\\).',
        ],
        takeaway: 'Evaluate symmetric sums directly via S and P without finding roots.',
      },
    ],
    traps: [
      {
        id: 't-12-1',
        trap: 'Writing \\(\\alpha + \\beta = b/a\\) (forgetting the negative sign).',
        whyWrong: 'Expanding \\(a(x - \\alpha)(x - \\beta) = ax^2 - a(\\alpha + \\beta)x + a\\alpha\\beta\\). The linear coefficient is \\(-a(\\alpha + \\beta) = b\\), giving \\(\\alpha + \\beta = -b/a\\).',
        correction: 'Always include the minus sign: \\(\\alpha + \\beta = -b/a\\).',
      },
      {
        id: 't-12-2',
        trap: 'Evaluating \\(1/\\alpha + 1/\\beta\\) when constant term \\(c = 0\\).',
        whyWrong: 'If \\(c = 0\\), one root is \\(0\\), making \\(1/0\\) undefined.',
        correction: 'Ensure \\(P = c/a \\ne 0\\) before writing \\(S/P\\).',
      },
    ],
    rapidRecall: [
      '\\(\\alpha + \\beta = -b/a\\), \\(\\alpha\\beta = c/a\\)',
      '\\(\\alpha^2 + \\beta^2 = S^2 - 2P\\)',
      '\\(\\alpha^3 + \\beta^3 = S^3 - 3PS\\)',
      '\\(|\\alpha - \\beta| = \\sqrt{S^2 - 4P} = \\frac{\\sqrt{D}}{|a|}\\)',
      '\\(1/\\alpha + 1/\\beta = S/P\\) (when \\(P \\ne 0\\))',
      'Opposite roots \\(\\implies b = 0\\); Reciprocal roots \\(\\implies c = a\\)',
      'Newton recurrence: \\(U_n = S U_{n-1} - P U_{n-2}\\)',
    ],
  },
  {
    id: 'mod-13',
    number: 13,
    title: 'Formation and Graphical Analysis of Quadratic Equations',
    shortTitle: 'Formation & Parabola Graphs',
    priority: 'Very High',
    category: 'Quadratic Theory',
    estimatedMinutes: 5,
    conceptSnapshot:
      'A quadratic equation with given roots \\(\\alpha, \\beta\\) is formed via \\(x^2 - Sx + P = 0\\). Geometrically, \\(f(x) = ax^2 + bx + c\\) is a vertical parabola with vertex \\((-b/(2a), -D/(4a))\\) and axis of symmetry \\(x = -b/(2a)\\). It opens upward if \\(a > 0\\) (with minimum value \\(-D/(4a)\\) and range \\([-D/(4a), \\infty)\\)) and downward if \\(a < 0\\) (with maximum value \\(-D/(4a)\\)). An expression is positive for all real \\(x\\) iff \\(a > 0\\) and \\(D < 0\\).',
    definitions: [
      {
        term: 'Equation Formation Formula',
        symbol: 'x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0 \\iff x^2 - Sx + P = 0',
        definition:
          'Constructs the monic quadratic equation possessing roots \\(\\alpha\\) and \\(\\beta\\). Any non-zero scalar multiple \\(k(x^2 - Sx + P) = 0\\) gives an equivalent equation.',
      },
      {
        term: 'Vertex Form of Quadratic',
        symbol: 'f(x) = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{D}{4a} = a(x - h)^2 + k',
        definition:
          'Displays the turning point (extremum) \\((h, k) = (-b/(2a), -D/(4a))\\) directly.',
      },
      {
        term: 'Axis of Symmetry',
        symbol: 'x = -\\frac{b}{2a}',
        definition:
          'The vertical line passing through the vertex about which the parabolic graph is bilaterally symmetric.',
      },
      {
        term: 'Positive Definite Quadratic',
        symbol: 'ax^2 + bx + c > 0 \\; \\forall x \\in \\mathbb{R} \\iff a > 0 \\;\\text{and}\\; D < 0',
        definition:
          'A quadratic expression that takes strictly positive values for every real input \\(x\\). Its parabola lies entirely above the \\(x\\)-axis.',
      },
    ],
    formulas: [
      {
        id: 'c13-f1',
        title: 'Vertex & Extremum Value',
        latex: '\\text{Vertex} = \\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right) = \\left(-\\frac{b}{2a}, \\frac{4ac - b^2}{4a}\\right)',
        meaning: 'Extreme point of the parabola.',
      },
      {
        id: 'c13-f2',
        title: 'Range of Quadratic Function',
        latex: '\\text{Range}(f) = \\begin{cases} \\left[-\\frac{D}{4a}, \\infty\\right) & \\text{if } a > 0 \\;(\\text{Opens Upward}) \\\\[6pt] \\left(-\\infty, -\\frac{D}{4a}\\right] & \\text{if } a < 0 \\;(\\text{Opens Downward}) \\end{cases}',
        meaning: 'Set of all output y-values achieved by the quadratic polynomial on the real line.',
      },
      {
        id: 'c13-f3',
        title: 'Sign Criteria for Quadratic Expressions',
        latex: '\\begin{cases} ax^2 + bx + c > 0 \\;\\forall x \\iff a > 0 \\;\\text{and}\\; D < 0 \\\\[4pt] ax^2 + bx + c < 0 \\;\\forall x \\iff a < 0 \\;\\text{and}\\; D < 0 \\\\[4pt] ax^2 + bx + c \\ge 0 \\;\\forall x \\iff a > 0 \\;\\text{and}\\; D \\le 0 \\end{cases}',
        meaning: 'Definiteness conditions for real quadratic forms.',
      },
    ],
    visualKey: 'quadratic-formation',
    visualCaption:
      'Quadratic formation lab: transform roots (shifts, scalings, squares, reciprocals) and observe vertex form and parabola range.',
    comparisonTables: [
      {
        title: 'Transformation of Roots & Resulting Quadratic Equations',
        headers: ['Transformed Roots', 'New Sum S\'', 'New Product P\'', 'Transformed Equation x² - S\'x + P\' = 0'],
        rows: [
          { cells: ['\\alpha + k, \\; \\beta + k', 'S + 2k', 'P + kS + k^2', 'x^2 - (S + 2k)x + (P + kS + k^2) = 0'], isLatexCell: [true, true, true, true] },
          { cells: ['k\\alpha, \\; k\\beta', 'kS', 'k^2 P', 'x^2 - (kS)x + (k^2 P) = 0'], isLatexCell: [true, true, true, true] },
          { cells: ['-\\alpha, \\; -\\beta', '-S', 'P', 'x^2 + Sx + P = 0'], isLatexCell: [true, true, true, true] },
          { cells: ['1/\\alpha, \\; 1/\\beta', 'S / P', '1 / P', 'P x^2 - Sx + 1 = 0 \\iff cx^2 + bx + a = 0'], isLatexCell: [true, true, true, true] },
          { cells: ['\\alpha^2, \\; \\beta^2', 'S^2 - 2P', 'P^2', 'x^2 - (S^2 - 2P)x + P^2 = 0'], isLatexCell: [true, true, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Reciprocal equation shortcut: An equation whose roots are the reciprocals \\(1/\\alpha, 1/\\beta\\) is formed by simply reversing the sequence of coefficients: \\(cx^2 + bx + a = 0\\).',
      'Negative roots shortcut: An equation whose roots are \\(-\\alpha, -\\beta\\) is formed by changing the sign of the linear coefficient \\(b\\): \\(ax^2 - bx + c = 0\\).',
      'Zero leading coefficient trap: If \\(a = 0\\), \\(f(x) = bx + c\\) is a straight line, NOT a parabola. Extrema do not exist.',
    ],
    shortcuts: [
      {
        title: 'Instant Minimum/Maximum Value',
        technique:
          'To find the extremum of \\(f(x) = ax^2 + bx + c\\), calculate the \\(x\\)-coordinate \\(x_v = -b/(2a)\\) first, then evaluate \\(f(x_v)\\) directly. Often faster than computing \\(-D/(4a)\\).',
        latex: 'f_{\\text{min/max}} = f\\left(-\\frac{b}{2a}\\right)',
      },
    ],
    microExamples: [
      {
        prompt: 'Form the quadratic equation whose roots are 3 times the roots of \\(x^2 - 4x + 2 = 0\\).',
        steps: [
          'Original: \\(S = 4, P = 2\\).',
          'New roots are \\(3\\alpha, 3\\beta\\).',
          'New sum: \\(S\' = 3S = 3(4) = 12\\).',
          'New product: \\(P\' = 3^2 P = 9(2) = 18\\).',
          'Form equation: \\(x^2 - S\'x + P\' = 0 \\implies x^2 - 12x + 18 = 0\\).',
        ],
        takeaway: 'Scaling roots by k scales sum by k and product by k².',
      },
    ],
    traps: [
      {
        id: 't-13-1',
        trap: 'Assuming \\(ax^2 + bx + c > 0\\) requires \\(D > 0\\).',
        whyWrong: 'If \\(D > 0\\), the parabola cuts the \\(x\\)-axis, meaning it takes NEGATIVE values between the roots!',
        correction: 'To stay positive everywhere, the parabola must NEVER intersect the \\(x\\)-axis: \\(a > 0\\) and \\(D < 0\\).',
        latex: 'f(x) > 0 \\; \\forall x \\iff a > 0 \\;\\text{and}\\; D < 0',
      },
    ],
    rapidRecall: [
      'Equation from roots: \\(x^2 - Sx + P = 0\\)',
      'Reciprocal roots: swap coefficients \\(cx^2 + bx + a = 0\\)',
      'Vertex: \\((-b/(2a), -D/(4a))\\); Axis: \\(x = -b/(2a)\\)',
      '\\(a > 0 \\implies\\) opens up, \\(\\min = -D/(4a)\\), range \\([-D/4a, \\infty)\\)',
      '\\(a < 0 \\implies\\) opens down, \\(\\max = -D/(4a)\\), range \\((-\\infty, -D/4a]\\)',
      'Positive definite (\\(>0\\; \\forall x\\)): \\(a > 0\\) and \\(D < 0\\)',
    ],
  },
  {
    id: 'mod-14',
    number: 14,
    title: 'Linear Inequalities in One Variable',
    shortTitle: 'Linear Inequalities',
    priority: 'Very High',
    category: 'Inequalities',
    estimatedMinutes: 4,
    conceptSnapshot:
      'A linear inequality in one variable takes the form \\(ax + b > 0\\), \\(\\ge 0\\), \\(< 0\\), or \\(\\le 0\\) with \\(a \\ne 0\\). Adding or subtracting any real number preserves the inequality direction. Multiplying or dividing by a positive number preserves the direction, but multiplying or dividing by a negative number STRICTLY REVERSES the inequality symbol. Solution sets are intervals on the real line.',
    definitions: [
      {
        term: 'Linear Inequality in One Variable',
        symbol: 'ax + b > 0 \\quad (a \\ne 0)',
        definition:
          'A statement involving a linear polynomial and an inequality relation (\\(>\\), \\(\\ge\\), \\(<\\), \\(\\le\\)).',
      },
      {
        term: 'Strict vs Non-Strict Inequality',
        symbol: '> \\;\\text{or}\\; < \\;(\\text{strict}); \\quad \\ge \\;\\text{or}\\; \\le \\;(\\text{non-strict})',
        definition:
          'Strict inequalities exclude the boundary endpoint; non-strict inequalities include the boundary endpoint.',
      },
      {
        term: 'Sign Reversal Rule',
        symbol: 'x < y \\;\\text{and}\\; c < 0 \\implies cx > cy',
        definition:
          'Multiplying or dividing both sides of an inequality by any strictly negative real number reverses the direction of the inequality symbol.',
      },
    ],
    formulas: [
      {
        id: 'c14-f1',
        title: 'Master Linear Inequality Reduction',
        latex: 'ax + b > 0 \\iff ax > -b \\implies \\begin{cases} x > -\\frac{b}{a} & \\text{if } a > 0 \\\\[6pt] x < -\\frac{b}{a} & \\text{if } a < 0 \\;(\\text{Symbol Reverses}) \\end{cases}',
        meaning: 'Core reduction rule for any linear inequality.',
      },
      {
        id: 'c14-f2',
        title: 'Zero Coefficient Edge Cases (a = 0)',
        latex: '0x + b > 0 \\implies \\begin{cases} x \\in \\mathbb{R} = (-\\infty, \\infty) & \\text{if } b > 0 \\;(\\text{Always True}) \\\\[4pt] x \\in \\emptyset & \\text{if } b \\le 0 \\;(\\text{No Solution}) \\end{cases}',
        meaning: 'Degenerate inequality outcomes.',
      },
      {
        id: 'c14-f3',
        title: 'Fraction Clearing Rule',
        latex: '\\frac{ax + b}{k} > c \\implies \\begin{cases} ax + b > k c & \\text{if } k > 0 \\\\[4pt] ax + b < k c & \\text{if } k < 0 \\end{cases}',
        meaning: 'Clearing constant denominators requires checking the sign of k.',
      },
    ],
    visualKey: 'linear-inequality-solver',
    visualCaption:
      'Linear inequality solver: adjust coefficient a and constant b to observe step-by-step algebraic reduction, sign inversion alert, and number-line ray.',
    comparisonTables: [
      {
        title: 'Algebraic Operations and Inequality Preservation',
        headers: ['Operation Applied to a < b', 'Resulting Inequality', 'Symbol Status', 'Example (2 < 5)'],
        rows: [
          { cells: ['Add c to both sides', 'a + c < b + c', 'Preserved', '2 + 3 < 5 + 3 (5 < 8)'], isLatexCell: [false, true, false, false] },
          { cells: ['Subtract c from both sides', 'a - c < b - c', 'Preserved', '2 - 4 < 5 - 4 (-2 < 1)'], isLatexCell: [false, true, false, false] },
          { cells: ['Multiply by c > 0', 'ac < bc', 'Preserved', '2(3) < 5(3) (6 < 15)'], isLatexCell: [false, true, false, false] },
          { cells: ['Multiply by c < 0', 'ac > bc', 'STRICTLY REVERSED', '2(-2) > 5(-2) (-4 > -10)'], isLatexCell: [false, true, false, false] },
          { cells: ['Divide by c < 0', 'a/c > b/c', 'STRICTLY REVERSED', '2/(-1) > 5/(-1) (-2 > -5)'], isLatexCell: [false, true, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Never cross-multiply variable expressions: In \\(\\frac{1}{x} < 2\\), do NOT multiply by \\(x\\) unless you establish separate cases for \\(x > 0\\) and \\(x < 0\\), because the sign of \\(x\\) is unknown!',
      'Safe fraction clearing: Multiply by \\(x^2 > 0\\) (or move terms to one side: \\(\\frac{1 - 2x}{x} < 0\\)) to avoid sign ambiguity.',
      'Inequality solutions are sets: Unlike linear equations (which have single number solutions), linear inequalities produce entire intervals of solutions.',
    ],
    shortcuts: [
      {
        title: 'Sign Inversion Visual Check',
        technique:
          'Whenever dividing by a negative coefficient (e.g. \\(-3x \\ge 12\\)), immediately draw an arrow flipping the symbol: \\(\\ge\\) becomes \\(\\le\\), giving \\(x \\le -4\\).',
        latex: '-3x \\ge 12 \\implies x \\le \\frac{12}{-3} = -4',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve the linear inequality \\(3(2 - x) \\ge 2(2x - 5)\\).',
        steps: [
          'Expand both sides: \\(6 - 3x \\ge 4x - 10\\).',
          'Collect variable terms on one side: \\(-3x - 4x \\ge -10 - 6 \\implies -7x \\ge -16\\).',
          'Divide by \\(-7\\) (REVERSE inequality): \\(x \\le \\frac{-16}{-7} = \\frac{16}{7}\\).',
          'Interval notation: \\(x \\in \\left(-\\infty, \\frac{16}{7}\\right]\\).',
        ],
        takeaway: 'Dividing by -7 reverses ≥ to ≤.',
      },
    ],
    traps: [
      {
        id: 't-14-1',
        trap: 'Forgetting to reverse the inequality symbol when dividing by a negative number.',
        whyWrong: 'Writing \\(-2x > 6 \\implies x > -3\\) is completely false: testing \\(x = 0\\) gives \\(0 > 6\\) (false).',
        correction: 'Always flip symbol: \\(-2x > 6 \\implies x < -3\\).',
      },
      {
        id: 't-14-2',
        trap: 'Cross-multiplying by a variable whose sign is unknown (e.g. \\(\\frac{5}{x - 2} < 3\\)).',
        whyWrong: 'If \\(x - 2 < 0\\), the inequality must reverse; cross-multiplying directly ignores this case.',
        correction: 'Subtract to one side: \\(\\frac{5 - 3(x - 2)}{x - 2} < 0\\) and use the wavy curve method.',
      },
    ],
    rapidRecall: [
      'Addition/subtraction preserves inequality symbol',
      'Multiplication/division by positive number preserves symbol',
      'Multiplication/division by negative number STRICTLY REVERSES symbol',
      '\\(ax + b > 0\\) with \\(a < 0 \\implies x < -b/a\\)',
      '\\(0x > 5 \\implies \\emptyset\\); \\(0x < 5 \\implies \\mathbb{R}\\)',
      'Never cross-multiply by expressions with unknown signs',
    ],
  },
  {
    id: 'mod-15',
    number: 15,
    title: 'Graphical Representation and Combined Inequalities',
    shortTitle: 'Inequality Graphs & Systems',
    priority: 'Very High',
    category: 'Inequalities',
    estimatedMinutes: 5,
    conceptSnapshot:
      'Inequality solution sets are visually depicted on the real number line using shaded rays/segments with open circles (\\(\\circ\\)) for strict inequalities and closed circles (\\(\\bullet\\)) for inclusive endpoints. Combined inequalities follow set theory: AND denotes Intersection (\\(\\cap\\), overlapping region), while OR denotes Union (\\(\\cup\\), combination of regions). Distance-based modulus inequalities expand as \\(|x - a| \\le r \\iff a - r \\le x \\le a + r\\).',
    definitions: [
      {
        term: 'Interval Notation',
        symbol: '(a, b), \\; [a, b], \\; [a, b), \\; (a, b]',
        definition:
          'Parentheses \\(()\\) denote open (excluded) boundaries; square brackets \\([]\\) denote closed (included) boundaries. Infinity \\(\\pm \\infty\\) is ALWAYS open.',
      },
      {
        term: 'AND Compound Inequality (Intersection)',
        symbol: 'A \\cap B \\iff x \\in A \\;\\text{AND}\\; x \\in B',
        definition:
          'Solutions that satisfy BOTH inequalities simultaneously. Represents the overlapping region on the number line.',
      },
      {
        term: 'OR Compound Inequality (Union)',
        symbol: 'A \\cup B \\iff x \\in A \\;\\text{OR}\\; x \\in B',
        definition:
          'Solutions that satisfy AT LEAST ONE of the inequalities. Represents the combined coverage of both regions on the number line.',
      },
      {
        term: 'Modulus Distance Inequality',
        symbol: '|x - a| \\le r \\iff -r \\le x - a \\le r \\iff a - r \\le x \\le a + r',
        definition:
          'All numbers whose distance from \\(a\\) is at most \\(r > 0\\). Yields a bounded closed interval centered at \\(a\\).',
      },
    ],
    formulas: [
      {
        id: 'c15-f1',
        title: 'Interval Conversion Table',
        latex: '\\begin{cases} x > a \\iff (a, \\infty), & x \\ge a \\iff [a, \\infty) \\\\[4pt] x < b \\iff (-\\infty, b), & x \\le b \\iff (-\\infty, b] \\\\[4pt] a < x < b \\iff (a, b), & a \\le x \\le b \\iff [a, b] \\end{cases}',
        meaning: 'Translates inequality relations into standard mathematical intervals.',
      },
      {
        id: 'c15-f2',
        title: 'Modulus Bounded Interval (Inside / Between)',
        latex: '|x - a| < r \\iff a - r < x < a + r \\iff x \\in (a - r, a + r) \\quad (r > 0)',
        meaning: 'Bounded interval centered at a with radius r.',
      },
      {
        id: 'c15-f3',
        title: 'Modulus Exterior Rays (Outside)',
        latex: '|x - a| > r \\iff x < a - r \\quad \\text{OR} \\quad x > a + r \\iff x \\in (-\\infty, a - r) \\cup (a + r, \\infty)',
        meaning: 'Disjoint outward rays further than r from center a.',
      },
    ],
    visualKey: 'combined-inequality-line',
    visualCaption:
      'Combined inequality lab: multi-rail number line showing inequality 1, inequality 2, and combined intersection (AND) or union (OR).',
    comparisonTables: [
      {
        title: 'Logical Conjunction (AND) vs Disjunction (OR)',
        headers: ['Logical Connective', 'Set-Theoretic Meaning', 'Number Line Visualization', 'Example System & Outcome'],
        rows: [
          { cells: ['AND', 'Intersection (\\cap)', 'Only the overlapping shared segment', 'x > 1 \\;\\text{AND}\\; x \\le 4 \\implies (1, 4]'], isLatexCell: [false, true, false, true] },
          { cells: ['OR', 'Union (\\cup)', 'All shaded parts combined together', 'x < -2 \\;\\text{OR}\\; x \\ge 3 \\implies (-\\infty, -2) \\cup [3, \\infty)'], isLatexCell: [false, true, false, true] },
          { cells: ['AND (Disjoint)', 'Empty Set (\\emptyset)', 'Zero overlapping points', 'x \\ge 3 \\;\\text{AND}\\; x < 1 \\implies \\emptyset \\;(\\text{No Sol})'], isLatexCell: [false, true, false, true] },
          { cells: ['OR (Overlapping)', 'Entire Real Line (\\mathbb{R})', 'Entire number line covered', 'x > -2 \\;\\text{OR}\\; x < 3 \\implies (-\\infty, \\infty)'], isLatexCell: [false, true, false, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Infinity is never closed: Always write \\((-\\infty, a]\\) or \\([a, \\infty)\\), NEVER \\([-\\infty, a]\\). Infinity is a concept of unboundedness, not a real number.',
      'Modulus edge cases: \\(|x - a| \\le 0 \\iff x = a\\) (single point set \\(\\{a\\}\\)); \\(|x - a| < 0 \\iff \\emptyset\\) (empty set, distance is never strictly negative).',
      'Solving double inequalities \\(A \\le B \\le C\\): Solve as a simultaneous system: \\(A \\le B\\) AND \\(B \\le C\\), then find the intersection of both solution sets.',
    ],
    shortcuts: [
      {
        title: 'Three-Part Inequality Direct Operation',
        technique:
          'In \\(1 \\le 2x - 3 \\le 7\\), add 3 to all THREE parts simultaneously: \\(4 \\le 2x \\le 10\\). Divide by 2: \\(2 \\le x \\le 5\\). Solution is \\([2, 5]\\).',
        latex: '1 \\le 2x - 3 \\le 7 \\implies 4 \\le 2x \\le 10 \\implies 2 \\le x \\le 5',
      },
      {
        title: 'Instant Modulus Centering',
        technique:
          'To write \\([2, 8]\\) as a modulus inequality: Center \\(a = (2 + 8)/2 = 5\\), Radius \\(r = (8 - 2)/2 = 3\\). Equation is \\(|x - 5| \\le 3\\).',
        latex: 'x \\in [2, 8] \\iff |x - 5| \\le 3',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve the system: \\(2x - 1 > 3\\) and \\(3x + 2 \\le 17\\).',
        steps: [
          'Solve first inequality: \\(2x > 4 \\implies x > 2 \\iff (2, \\infty)\\).',
          'Solve second inequality: \\(3x \\le 15 \\implies x \\le 5 \\iff (-\\infty, 5]\\).',
          'Combine with AND (Intersection): \\((2, \\infty) \\cap (-\\infty, 5] = (2, 5]\\).',
          'Solution: \\(x \\in (2, 5]\\) (all numbers greater than 2 and up to 5).',
        ],
        takeaway: 'AND means taking the intersection of the two intervals.',
      },
      {
        prompt: 'Solve \\(|2x - 5| > 3\\).',
        steps: [
          'Split into union of two rays: \\(2x - 5 < -3\\) OR \\(2x - 5 > 3\\).',
          'First ray: \\(2x < 2 \\implies x < 1 \\iff (-\\infty, 1)\\).',
          'Second ray: \\(2x > 8 \\implies x > 4 \\iff (4, \\infty)\\).',
          'Union: \\(x \\in (-\\infty, 1) \\cup (4, \\infty)\\).',
        ],
        takeaway: '|u| > r produces two disjoint infinite rays.',
      },
    ],
    traps: [
      {
        id: 't-15-1',
        trap: 'Writing \\([-\\infty, 5]\\) with a closed bracket on negative infinity.',
        whyWrong: 'Infinity is not a real number that can be included in a set.',
        correction: 'Infinity must always carry an open parenthesis: \\((-\\infty, 5]\\).',
      },
      {
        id: 't-15-2',
        trap: 'Confusing AND with OR in word problems.',
        whyWrong: 'Using OR where AND is required replaces an intersection with a much larger union.',
        correction: 'AND = intersection (both must hold); OR = union (either holds).',
      },
      {
        id: 't-15-3',
        trap: 'Expanding \\(|x - 3| < -2\\) as \\(2 < x - 3 < -2\\).',
        whyWrong: 'Absolute value is non-negative \\(|u| \\ge 0\\); it can NEVER be less than a negative number.',
        correction: 'Recognize immediately: \\(|x - 3| < -2\\) has no solution (\\(\\emptyset\\)).',
      },
    ],
    rapidRecall: [
      'Open circle \\(\\circ\\) for strict (\\(<, >\\)); Closed circle \\(\\bullet\\) for inclusive (\\(\\le, \\ge\\))',
      'Infinity is ALWAYS open: \\((-\\infty, a]\\), \\([a, \\infty)\\)',
      'AND = Intersection (\\(\\cap\\)); OR = Union (\\(\\cup\\))',
      '\\(|x - a| \\le r \\iff a - r \\le x \\le a + r\\) (Interval)',
      '\\(|x - a| \\ge r \\iff x \\le a - r\\) OR \\(x \\ge a + r\\) (Two Rays)',
      '\\(|x| < -k \\implies \\emptyset\\); \\(|x| > -k \\implies \\mathbb{R}\\) (for \\(k > 0\\))',
    ],
  },
];
