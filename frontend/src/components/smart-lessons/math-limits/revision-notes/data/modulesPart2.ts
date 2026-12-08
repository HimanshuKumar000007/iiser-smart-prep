import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── Module 06: Exponential, Logarithmic & Inverse Function Limits ───────
  {
    id: 'limits-mod-06',
    number: 6,
    title: 'Exponential, Logarithmic and Inverse Function Limits',
    shortTitle: 'Exponential & Inverse Limits',
    priority: 'Very High',
    category: 'Transcendental Methods',
    estimatedMinutes: 14,
    conceptSnapshot:
      'The natural exponential base e is defined via the compound growth limit e = lim_{x -> infty} (1 + 1/x)^x = lim_{t -> 0} (1 + t)^{1/t} approx 2.71828. This yields the universal 1^infty indeterminate form reduction: if f(x) -> 1 and g(x) -> infty, then lim [f(x)]^{g(x)} = e^{lim g(x)[f(x) - 1]}. Other standard limits include lim_{x -> 0} (a^x - 1)/x = ln a, lim_{x -> 0} ln(1 + x)/x = 1, and for inverse trigonometric functions lim_{x -> 0} (arcsin x)/x = 1 and lim_{x -> 0} (arctan x)/x = 1.',
    definitions: [
      {
        term: 'Euler Number e',
        symbol: 'e = \\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n \\approx 2.718281828',
        definition:
          'The unique real base of the natural exponential and logarithmic functions whose tangent slope at x = 0 is exactly 1.',
      },
      {
        term: '1^\\infty Indeterminate Form',
        definition:
          'A power indeterminate form where the base approaches 1 while the exponent approaches infinity simultaneously.',
      },
      {
        term: 'Exponential Standard Limit',
        symbol: '\\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a \\quad (a > 0)',
        definition:
          'The instantaneous rate of change of the exponential curve a^x at x = 0, equal to the natural logarithm of the base.',
        condition: 'a > 0',
      },
      {
        term: 'Logarithmic Standard Limit',
        symbol: '\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1',
        definition:
          'The first-order linear approximation of the natural logarithm near 1.',
        condition: 'x > -1, \\; x \\neq 0',
      },
    ],
    formulas: [
      {
        id: 'one-to-inf-master-formula',
        title: 'Universal 1^\\infty Master Reduction Theorem',
        latex: '\\lim_{x \\to a} [f(x)]^{g(x)} = e^{\\lim_{x \\to a} g(x)[f(x) - 1]} \\quad (\\text{when } f(x) \\to 1, \\; g(x) \\to \\infty)',
        condition: '\\lim f(x) = 1, \\; \\lim g(x) = \\infty',
        meaning: 'Converts base-power indeterminacy into a standard product in the exponential power.',
        commonMistake: 'Applying this formula when the base f(x) does NOT approach 1 (e.g. 2^infty is infinity, not e^L).',
      },
      {
        id: 'exp-ratio-formula',
        title: 'Standard Exponential Limit',
        latex: '\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a',
        condition: 'a > 0',
        meaning: 'Derives the derivative of a^x at the origin.',
      },
      {
        id: 'log-ratio-formula',
        title: 'Standard Logarithmic Limit',
        latex: '\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{\\log_a(1 + x)}{x} = \\frac{1}{\\ln a} = \\log_a e',
        condition: 'a > 0, \\; a \\neq 1',
        meaning: 'Normalized logarithmic slope at unity.',
      },
      {
        id: 'inverse-trig-limits',
        title: 'Standard Inverse Trigonometric Limits',
        latex: '\\lim_{x \\to 0} \\frac{\\arcsin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{\\arctan x}{x} = 1',
        meaning: 'Inverse trigonometric functions inherit unit slope from their primary functions by reflection.',
      },
      {
        id: 'arctan-at-infinity',
        title: 'Arctangent Limits at Infinity',
        latex: '\\lim_{x \\to \\infty} \\arctan x = \\frac{\\pi}{2}, \\quad \\lim_{x \\to -\\infty} \\arctan x = -\\frac{\\pi}{2}',
        meaning: 'Horizontal asymptotes of the inverse tangent function.',
      },
    ],
    visualKey: 'exponential-log-limits-lab',
    visualCaption:
      'Exponential & logarithmic lab: test 1^infinity reduction with parameter k, verify (1 + kx)^(1/x) -> e^k, and observe numerical convergence of (e^x - 1)/x and ln(1+x)/x.',
    propertiesAndPatterns: [
      'Dominance hierarchy at infinity: (\\ln x)^a \\ll x^b \\ll c^x \\ll x! \\ll x^x as x -> infty (for positive constants a, b and c > 1).',
      'Polynomial beats logarithm: lim_{x -> infty} (\\ln x / x^p) = 0 for any p > 0.',
      'Exponential beats polynomial: lim_{x -> infty} (x^p / e^x) = 0 for any power p.',
      'For (cos x)^{1/x^2} as x -> 0: base cos x -> 1, exponent 1/x^2 -> infty. The form is 1^infty, yielding e^{lim (1/x^2)(cos x - 1)} = e^{-1/2} = 1/\\sqrt{e}.',
    ],
    shortcuts: [
      {
        title: 'Instant 1^\\infty Evaluation',
        technique: 'When given lim (1 + ax/n)^n as n -> infty, the answer is immediately e^{ax}. For (cos x)^{1/x^2}, write e^{-1/2} immediately.',
        latex: '\\lim_{x \\to 0} (\\cos x)^{\\frac{1}{x^2}} = e^{-\\frac{1}{2}} = \\frac{1}{\\sqrt{e}}',
      },
      {
        title: 'a^x - b^x Difference Shortcut',
        technique: 'For (a^x - b^x)/x as x -> 0, the answer is always ln(a/b).',
        latex: '\\lim_{x \\to 0} \\frac{a^x - b^x}{x} = \\ln\\left(\\frac{a}{b}\\right)',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate lim_{x -> 0} ((1 + 2x) / (1 - 3x))^(1/x).',
        steps: [
          'Check base as x -> 0: (1 + 0)/(1 - 0) = 1. Exponent is 1/0 -> infty. Form is 1^infty.',
          'Apply master formula: L = e^{lim_{x -> 0} (1/x) [f(x) - 1]}.',
          'Compute f(x) - 1: [(1 + 2x)/(1 - 3x)] - 1 = [(1 + 2x) - (1 - 3x)] / (1 - 3x) = 5x / (1 - 3x).',
          'Multiply by g(x) = 1/x: (1/x) * [5x / (1 - 3x)] = 5 / (1 - 3x).',
          'Take limit as x -> 0: 5 / (1 - 0) = 5.',
          'Result: L = e^5.',
        ],
        takeaway: '1^infty problems collapse into basic algebra once converted to the exponent e^{lim g(f - 1)}.',
      },
    ],
    traps: [
      {
        id: 'trap-1-pow-inf-algebraic',
        trap: 'Assuming 1^infty is always equal to 1 because 1^anything = 1.',
        whyWrong: 'In calculus, "1^infty" means (approaching 1)^(approaching infty). For example, (1 + 1/n)^n -> e approx 2.718, NOT 1.',
        correction: '1^infty is an indeterminate form; always use e^{lim g(f - 1)}.',
      },
      {
        id: 'trap-base-not-approaching-one',
        trap: 'Applying e^{lim g(f - 1)} to limits like (2 + x)^(1/x).',
        whyWrong: 'As x -> 0, the base is 2, not 1! The form is 2^infty, which diverges, not 1^infty.',
        correction: 'Verify lim f(x) = 1 before applying the 1^infty reduction theorem.',
      },
    ],
    rapidRecall: [
      '1^infty form: lim f^g = e^{lim g(f - 1)} (when f -> 1, g -> infty)',
      'lim_{x -> 0} (cos x)^{1/x^2} = e^{-1/2} = 1/sqrt(e)',
      'lim_{x -> 0} (a^x - b^x)/x = ln(a/b)',
      'lim_{x -> 0} (e^x - 1)/x = 1, lim_{x -> 0} ln(1 + x)/x = 1',
      'Growth hierarchy: log << polynomial << exponential << factorial << x^x',
    ],
  },

  // ── Module 07: Continuity at a Point and Over an Interval ───────────────
  {
    id: 'limits-mod-07',
    number: 7,
    title: 'Continuity at a Point and Over an Interval',
    shortTitle: 'Continuity Criteria',
    priority: 'Very High',
    category: 'Continuity',
    estimatedMinutes: 13,
    conceptSnapshot:
      'A real-valued function f is continuous at an interior point x = a if and only if three non-negotiable criteria are simultaneously satisfied: (1) f(a) is defined (a lies in the domain), (2) the two-sided limit lim_{x -> a} f(x) exists and is finite, and (3) the limit equals the function value: lim_{x -> a} f(x) = f(a). Over a closed interval [a, b], continuity requires interior continuity on (a, b) plus right-continuity at left endpoint a (lim_{x -> a^+} f(x) = f(a)) and left-continuity at right endpoint b (lim_{x -> b^-} f(x) = f(b)). Geometrically, a continuous curve can be traced without lifting the pencil.',
    definitions: [
      {
        term: 'Continuity at a Point',
        symbol: '\\lim_{x \\to a} f(x) = f(a)',
        definition:
          'A function f is continuous at x = a if its limiting value as x approaches a exists, is finite, and coincides exactly with the actual evaluated function value f(a).',
        condition: 'a \\in \\text{Domain}(f)',
      },
      {
        term: 'Three Cardinal Continuity Criteria',
        definition:
          '1. f(a) exists and is finite. 2. lim_{x -> a} f(x) exists and is finite (LHL = RHL). 3. lim_{x -> a} f(x) = f(a).',
      },
      {
        term: 'Right-Continuity and Left-Continuity',
        symbol: '\\lim_{x \\to a^+} f(x) = f(a), \\quad \\lim_{x \\to b^-} f(x) = f(b)',
        definition:
          'One-sided continuity required at the endpoints of a closed interval [a, b].',
      },
      {
        term: 'Continuity on an Open / Closed Interval',
        definition:
          'Continuous on (a, b) if continuous at every point in (a, b). Continuous on [a, b] if continuous on (a, b), right-continuous at a, and left-continuous at b.',
      },
    ],
    formulas: [
      {
        id: 'continuity-fundamental-equation',
        title: 'Master Continuity Criterion at a Point',
        latex: '\\lim_{h \\to 0^+} f(a - h) = \\lim_{h \\to 0^+} f(a + h) = f(a) \\quad (\\text{LHL} = \\text{RHL} = f(a))',
        meaning: 'Unifies one-sided limits and function value into a single operational equation.',
      },
      {
        id: 'continuity-closed-interval',
        title: 'Closed Interval Continuity Condition',
        latex: 'f \\in C[a, b] \\iff \\begin{cases} f \\text{ is continuous on } (a, b) \\\\ \\lim_{x \\to a^+} f(x) = f(a) \\\\ \\lim_{x \\to b^-} f(x) = f(b) \\end{cases}',
        meaning: 'Rigorous definition of continuity on [a, b].',
      },
      {
        id: 'continuity-composition',
        title: 'Continuity of Composite Functions',
        latex: 'g \\text{ continuous at } a, \\; f \\text{ continuous at } g(a) \\implies (f \\circ g) \\text{ continuous at } a',
        meaning: 'The composition of continuous functions is continuous.',
      },
    ],
    visualKey: 'continuity-criteria-lab',
    visualCaption:
      'Continuity criteria lab: inspect all 4 scenarios (continuous, hole with missing point, hole with displaced point, and jump step), and verify the 3 cardinal continuity checklist items.',
    propertiesAndPatterns: [
      'A function can be continuous at a point even if it has a sharp corner (e.g. f(x) = |x| at x = 0 is continuous, though not differentiable).',
      'If a function is continuous on a closed bounded interval [a, b], it is bounded and attains its absolute maximum and minimum values (Extreme Value Theorem).',
      'The set of points where a function is continuous is always a union of intervals or open sets.',
      'Dirichlet Function: f(x) = 1 if x in Q, 0 if x not in Q is discontinuous at EVERY real number.',
    ],
    shortcuts: [
      {
        title: 'Instant 3-Point Mental Checklist',
        technique: 'To verify continuity at x = a: 1. Is f(a) a real number? 2. Does LHL = RHL? 3. Does that limit equal f(a)? If all three are YES, continuous.',
      },
    ],
    microExamples: [
      {
        prompt: 'Check whether f(x) = { (sin 3x)/x for x != 0; 3 for x = 0 } is continuous at x = 0.',
        steps: [
          'Condition 1: f(0) is given as 3 (defined).',
          'Condition 2: Compute lim_{x -> 0} f(x) = lim_{x -> 0} [(sin 3x)/(3x) * 3] = 1 * 3 = 3 (limit exists).',
          'Condition 3: Compare limit and value: lim_{x -> 0} f(x) = 3 = f(0).',
          'Conclusion: All 3 criteria pass. f(x) is continuous at x = 0.',
        ],
        takeaway: 'Defining f(0) equal to the limit value repairs the removable hole and creates a continuous function.',
      },
    ],
    traps: [
      {
        id: 'trap-differentiability-confusion',
        trap: 'Assuming sharp corners mean a function is discontinuous.',
        whyWrong: 'Sharp corners (like |x| at x = 0) fail DIFFERENTIABILITY, not continuity. |x| is fully continuous everywhere.',
        correction: 'Continuity requires no breaks in the curve. Corners are continuous.',
      },
      {
        id: 'trap-endpoint-two-sided-check',
        trap: 'Checking two-sided limits at the boundary endpoints of a closed interval [a, b].',
        whyWrong: 'Points outside [a, b] are not in the domain; checking LHL at a or RHL at b is mathematically invalid.',
        correction: 'At endpoint a check ONLY right-continuity (x -> a^+); at endpoint b check ONLY left-continuity (x -> b^-).',
      },
    ],
    rapidRecall: [
      'Continuity at a: LHL = RHL = f(a) (finite real number)',
      'Sharp corners (like |x|) ARE continuous (differentiability fails, not continuity)',
      'At endpoints of [a, b]: only one-sided limits are checked',
      'Extreme Value Theorem: continuous on [a, b] guarantees max and min exist',
      'Composite of continuous functions is continuous',
    ],
  },

  // ── Module 08: Algebraic Properties of Continuous Functions & IVT ───────
  {
    id: 'limits-mod-08',
    number: 8,
    title: 'Algebraic Properties of Continuous Functions & Intermediate Value Theorem',
    shortTitle: 'Continuity Laws & IVT',
    priority: 'Very High',
    category: 'Continuity',
    estimatedMinutes: 14,
    conceptSnapshot:
      'If f and g are continuous at x = a, then f + g, f - g, f * g, and c * f are all continuous at a. The quotient f/g is continuous at a provided g(a) != 0. The cornerstone of mathematical analysis is the Intermediate Value Theorem (IVT): if f is continuous on [a, b] and k is any real number strictly between f(a) and f(b), then there exists at least one c in (a, b) such that f(c) = k. Bolzano Theorem (Sign-Change Corollary) proves that if f(a) and f(b) have opposite signs (f(a) * f(b) < 0), the equation f(x) = 0 has at least one real root in (a, b).',
    definitions: [
      {
        term: 'Algebra of Continuous Functions',
        definition:
          'Continuity is preserved under addition, subtraction, multiplication, and non-zero division.',
      },
      {
        term: 'Intermediate Value Theorem (IVT)',
        symbol: 'f \\in C[a, b] \\implies \\forall k \\in (f(a), f(b)), \\; \\exists c \\in (a, b) : f(c) = k',
        definition:
          'A continuous function on a closed interval cannot jump over any intermediate value; its range on [a, b] is a continuous closed interval [m, M].',
        condition: 'f \\text{ continuous on } [a, b]',
      },
      {
        term: 'Bolzano Root Existence Theorem',
        symbol: 'f(a) \\cdot f(b) < 0 \\implies \\exists c \\in (a, b) : f(c) = 0',
        definition:
          'A continuous curve that transitions from below the x-axis to above the x-axis must cross the x-axis at least once.',
        condition: 'f \\in C[a, b], \\; f(a)f(b) < 0',
      },
      {
        term: 'Extreme Value Theorem (Weierstrass)',
        definition:
          'Every continuous function on a closed bounded interval [a, b] attains its global supremum (maximum) and infimum (minimum) at least once.',
      },
    ],
    formulas: [
      {
        id: 'ivt-formal-statement',
        title: 'Intermediate Value Theorem',
        latex: 'f \\in C[a, b], \\; k \\in (f(a), f(b)) \\implies \\exists c \\in (a, b) \\text{ s.t. } f(c) = k',
        meaning: 'Every horizontal line y = k between the endpoint values must intersect the graph at least once.',
      },
      {
        id: 'bolzano-root-theorem',
        title: 'Bolzano Sign-Change Root Criterion',
        latex: 'f \\in C[a, b] \\text{ and } f(a) \\cdot f(b) < 0 \\implies \\exists c \\in (a, b) \\text{ s.t. } f(c) = 0',
        meaning: 'Opposite signs at endpoints guarantee at least one real root.',
        commonMistake: 'Applying Bolzano theorem to discontinuous functions like f(x) = 1/x on [-1, 1], which has f(-1)*f(1) < 0 but NO root.',
      },
      {
        id: 'quotient-continuity-condition',
        title: 'Quotient Function Continuity Condition',
        latex: 'f, g \\in C(a) \\implies \\frac{f}{g} \\in C(a) \\iff g(a) \\neq 0',
        meaning: 'Zeros of the denominator introduce points of discontinuity.',
      },
    ],
    visualKey: 'intermediate-value-thm-lab',
    visualCaption:
      'IVT interactive lab: move horizontal target line y = k across endpoints f(a) and f(b), observe guaranteed root point c, and compare against a discontinuous step function where IVT fails completely.',
    propertiesAndPatterns: [
      'IVT guarantees the EXISTENCE of a solution c; it does not claim uniqueness. A function may cross y = k multiple times (e.g. sin x).',
      'Odd-degree polynomial theorem: Every polynomial of odd degree (degree 1, 3, 5, ...) with real coefficients has at least one real root (because lim_{x -> -infty} P(x) and lim_{x -> infty} P(x) have opposite signs).',
      'If f is continuous and strictly monotonic on [a, b], then the value c in IVT is UNIQUE.',
      'Continuous image of an interval is an interval: If I is an interval and f is continuous, then f(I) is an interval.',
    ],
    shortcuts: [
      {
        title: 'Instant Odd-Degree Real Root Proof',
        technique: 'Any odd degree polynomial equation P(x) = 0 has at least one real root by IVT. No discriminant needed.',
        latex: '\\deg(P) \\text{ is odd} \\implies \\text{at least one real root in } \\mathbb{R}',
      },
      {
        title: 'Root Interval Trapping by Sign Evaluation',
        technique: 'To locate a real root of f(x) = 0, evaluate f at integers x = 0, 1, 2, ... The root is trapped in the first interval where f(x) flips sign.',
      },
    ],
    microExamples: [
      {
        prompt: 'Show that the equation x^3 - 3x - 1 = 0 has a real root in the interval (1, 2).',
        steps: [
          'Let f(x) = x^3 - 3x - 1. As a polynomial, f(x) is continuous everywhere on R, and specifically on [1, 2].',
          'Evaluate at left endpoint: f(1) = 1^3 - 3(1) - 1 = 1 - 3 - 1 = -3 < 0.',
          'Evaluate at right endpoint: f(2) = 2^3 - 3(2) - 1 = 8 - 6 - 1 = +1 > 0.',
          'Check sign product: f(1) * f(2) = (-3) * (+1) = -3 < 0 (opposite signs!).',
          'By Bolzano\'s Theorem, there exists at least one real number c in (1, 2) such that c^3 - 3c - 1 = 0.',
        ],
        takeaway: 'Verifying polynomial continuity and opposite endpoint signs rigorously proves root existence.',
      },
    ],
    traps: [
      {
        id: 'trap-ivt-discontinuous',
        trap: 'Applying IVT to f(x) = 1/x on [-1, 1] to claim 1/x = 0 has a root.',
        whyWrong: 'f(-1) = -1 < 0 and f(1) = 1 > 0, but f(x) = 1/x is DISCONTINUOUS at x = 0. IVT requires continuity throughout the entire closed interval [a, b].',
        correction: 'Always verify continuity on [a, b] before invoking IVT.',
      },
      {
        id: 'trap-ivt-uniqueness',
        trap: 'Claiming that IVT proves there is ONLY ONE root in (a, b).',
        whyWrong: 'IVT guarantees at least one root. There could be 3, 5, or infinitely many roots unless f is strictly monotonic.',
        correction: 'IVT proves existence, not uniqueness.',
      },
    ],
    rapidRecall: [
      'IVT: f in C[a, b] => attains all values between f(a) and f(b)',
      'Bolzano: f(a) * f(b) < 0 with continuity => at least one root in (a, b)',
      'Every odd-degree polynomial has at least one real root',
      'Continuity of f and g => continuity of f + g, f - g, f * g, and f/g (g != 0)',
      'Weierstrass EVT: continuous on closed interval attains max and min',
    ],
  },

  // ── Module 09: Limits & Continuity of Real-Valued Functions Atlas ───────
  {
    id: 'limits-mod-09',
    number: 9,
    title: 'Limits and Continuity of Real-Valued Functions',
    shortTitle: 'Function Continuity Atlas',
    priority: 'Very High',
    category: 'Atlas',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Standard elementary functions are continuous at every single point in their natural domains: (1) Polynomials on R, (2) Rational functions P(x)/Q(x) on R \\ {x : Q(x) = 0}, (3) Sine and Cosine on R; Tangent on R \\ {(2k+1)pi/2}, (4) Exponential a^x on R; Logarithmic ln x on (0, infty), (5) Inverse trig arcsin and arccos on [-1, 1]; arctan on R. Discontinuities in real-valued functions arise strictly from division by zero, non-coinciding piecewise branch boundaries, or domain endpoints.',
    definitions: [
      {
        term: 'Elementary Function Continuity Principle',
        definition:
          'Every elementary function (algebraic, exponential, logarithmic, trigonometric, and inverse trigonometric) is continuous at every interior point of its domain of definition.',
      },
      {
        term: 'Natural Domain',
        definition:
          'The largest subset of R on which the analytical formula defines a valid real number.',
      },
      {
        term: 'Removable Singularity vs Pole',
        definition:
          'In rational functions P/Q, a root of Q(x) that is also a root of P(x) with equal or higher multiplicity produces a removable hole; a root of Q(x) with strictly higher multiplicity produces a vertical asymptote (pole).',
      },
    ],
    formulas: [
      {
        id: 'domain-continuity-atlas',
        title: 'Master Elementary Function Continuity Table',
        latex: '\\begin{cases} P(x) \\in C(\\mathbb{R}) \\\\ \\frac{P(x)}{Q(x)} \\in C(\\{x: Q(x) \\neq 0\\}) \\\\ \\sin x, \\cos x \\in C(\\mathbb{R}) \\\\ e^x \\in C(\\mathbb{R}), \\; \\ln x \\in C((0, \\infty)) \\\\ \\arctan x \\in C(\\mathbb{R}), \\; \\arcsin x \\in C([-1, 1]) \\end{cases}',
        meaning: 'Complete reference for where standard functions are continuous.',
      },
      {
        id: 'composite-continuity-chain',
        title: 'Composite Limit Evaluation by Direct Substitution',
        latex: 'g \\text{ continuous at } a, \\; f \\text{ continuous at } g(a) \\implies \\lim_{x \\to a} f(g(x)) = f\\left( \\lim_{x \\to a} g(x) \\right) = f(g(a))',
        meaning: 'Limits can be pushed inside continuous functions.',
      },
    ],
    visualKey: 'function-continuity-atlas-lab',
    visualCaption:
      'Function continuity atlas: inspect domain, continuity profile, and boundary limit properties for polynomials, rational fractions, trigonometric, exponential, and inverse functions.',
    propertiesAndPatterns: [
      'A rational function P(x)/Q(x) can NEVER have jump or oscillatory discontinuities; its only possible discontinuities are removable holes or vertical asymptotes.',
      'Absolute value |f(x)| is continuous wherever f(x) is continuous (from ||f(x)| - |f(a)|| <= |f(x) - f(a)|).',
      'The converse is false: |f(x)| can be continuous while f(x) is discontinuous (e.g. f(x) = sgn(x) has |f(x)| = 1 everywhere except 0).',
      'Greatest integer function [f(x)] is discontinuous at all points where f(x) passes through an integer with non-zero slope.',
    ],
    shortcuts: [
      {
        title: 'Pushing Limits Inside Continuous Functions',
        technique: 'If f is continuous, pull it outside the limit: lim e^{g(x)} = e^{lim g(x)}, lim ln(g(x)) = ln(lim g(x)).',
        latex: '\\lim_{x \\to a} f(g(x)) = f\\left(\\lim_{x \\to a} g(x)\\right)',
      },
    ],
    microExamples: [
      {
        prompt: 'Find all points of discontinuity of f(x) = 1 / (x^2 - 5x + 6).',
        steps: [
          'f(x) is a rational function with numerator P(x) = 1 and denominator Q(x) = x^2 - 5x + 6.',
          'Rational functions are continuous everywhere except where Q(x) = 0.',
          'Factor denominator: x^2 - 5x + 6 = (x - 2)(x - 3) = 0.',
          'Roots are x = 2 and x = 3.',
          'Since numerator is non-zero (1 != 0), both x = 2 and x = 3 are infinite discontinuities (vertical asymptotes).',
          'Continuity domain is R \\ {2, 3}.',
        ],
        takeaway: 'Rational function discontinuities occur strictly at the real roots of the denominator.',
      },
    ],
    traps: [
      {
        id: 'trap-cancel-before-domain',
        trap: 'Simplifying f(x) = (x - 2)/(x - 2) = 1 and claiming its domain is R.',
        whyWrong: 'The domain must be established on the ORIGINAL unsimplified expression. At x = 2, f(2) = 0/0 which is undefined.',
        correction: 'f(x) = 1 for all x in R \\ {2}. It has a removable hole at x = 2.',
      },
      {
        id: 'trap-mod-converse-continuity',
        trap: 'Assuming f(x) is continuous because |f(x)| is continuous.',
        whyWrong: 'If f(x) flips between +1 and -1, |f(x)| = 1 is perfectly continuous, yet f(x) has severe jump discontinuities.',
        correction: 'f continuous => |f| continuous. The converse is false.',
      },
    ],
    rapidRecall: [
      'Every elementary function is continuous across its natural domain',
      'Rational functions only have holes or vertical asymptotes (no jumps)',
      'f continuous => |f| continuous (converse is FALSE)',
      'lim f(g(x)) = f(lim g(x)) when f is continuous',
      'Establish domain on the original expression before algebraic simplification',
    ],
  },

  // ── Module 10: Piecewise Functions, Discontinuities & Parameter Solving ─
  {
    id: 'limits-mod-10',
    number: 10,
    title: 'Piecewise Functions, Discontinuities and Parameter-Based Continuity',
    shortTitle: 'Discontinuities & Parameters',
    priority: 'Very High',
    category: 'Exam Techniques',
    estimatedMinutes: 15,
    conceptSnapshot:
      'Discontinuities are classified into 4 mutually exclusive categories: (1) Removable Discontinuity: LHL = RHL = L, but f(a) != L or is undefined (repairable by redefining f(a) = L), (2) Jump Discontinuity (First Kind): LHL and RHL are finite but unequal (LHL != RHL; jump size = |RHL - LHL|), (3) Infinite / Essential Discontinuity (Second Kind): At least one one-sided limit is +/- infty, (4) Oscillatory Discontinuity: Limit fails to exist due to infinite frequency oscillation. In IISER IAT, continuity parameters (e.g. finding constants a and b such that a piecewise function is continuous) are solved by setting LHL = RHL = f(junction point) to construct simultaneous linear systems.',
    definitions: [
      {
        term: 'Removable Discontinuity',
        symbol: '\\lim_{x \\to a} f(x) = L \\in \\mathbb{R}, \\; f(a) \\neq L \\text{ or undefined}',
        definition:
          'A point where the two-sided limit exists, but does not match the function value. Can be made continuous by redefining f(a) = L.',
      },
      {
        term: 'Jump Discontinuity (First Kind)',
        symbol: '\\lim_{x \\to a^-} f(x) \\neq \\lim_{x \\to a^+} f(x) \\quad (\\text{both finite})',
        definition:
          'A point where one-sided limits exist and are finite, but differ by a non-zero jump magnitude.',
      },
      {
        term: 'Infinite Discontinuity (Second Kind)',
        symbol: '\\lim_{x \\to a^-} f(x) = \\pm\\infty \\text{ or } \\lim_{x \\to a^+} f(x) = \\pm\\infty',
        definition:
          'A vertical asymptote where the function blows up unbounded.',
      },
      {
        term: 'Parameter-Based Continuity Condition',
        definition:
          'Equating LHL, RHL, and f(junction) to solve for unknown coefficients in piecewise function definitions.',
      },
    ],
    formulas: [
      {
        id: 'piecewise-junction-equation',
        title: 'Master Piecewise Junction System',
        latex: 'f(x) = \\begin{cases} g(x), & x \\le c \\\\ h(x), & x > c \\end{cases} \\implies \\lim_{x \\to c^-} g(x) = \\lim_{x \\to c^+} h(x) = g(c)',
        meaning: 'The two branches must meet with zero jump gap at the junction point c.',
      },
      {
        id: 'jump-magnitude-formula',
        title: 'Jump Magnitude Formula',
        latex: '\\Delta = |\\text{RHL} - \\text{LHL}| = |\\lim_{x \\to a^+} f(x) - \\lim_{x \\to a^-} f(x)|',
        meaning: 'Quantifies the vertical gap in the graph.',
      },
      {
        id: 'two-parameter-piecewise-system',
        title: 'Two-Parameter Junction System',
        latex: '\\begin{cases} \\text{LHL}(c_1) = \\text{RHL}(c_1) \\\\ \\text{LHL}(c_2) = \\text{RHL}(c_2) \\end{cases} \\implies \\text{Solve } 2 \\times 2 \\text{ linear system for } a, b',
        meaning: 'Constructs two linear equations in two unknowns a and b across two junction points.',
      },
    ],
    visualKey: 'discontinuity-classifier-lab',
    visualCaption:
      'Discontinuity taxonomy and parameter solver: adjust parameter k on piecewise branches until junction gap collapses to zero, and explore all 4 discontinuity classes.',
    propertiesAndPatterns: [
      'Removable discontinuities are the ONLY discontinuities that can be repaired by altering the function at a single isolated point.',
      'Jump discontinuities can NEVER be made continuous by altering f(a), because the two branches approach fundamentally different heights.',
      'If f has a jump discontinuity at a and g has a jump discontinuity at a, their sum f + g can be continuous (e.g. f(x) = [x], g(x) = -[x] => f + g = 0 everywhere).',
      'Product of discontinuous functions can be continuous: sgn(x) * sgn(x) = 1 everywhere except 0.',
    ],
    shortcuts: [
      {
        title: 'Direct Branch Substitution at Junction',
        technique: 'When both branches g(x) and h(x) are polynomials or elementary functions, simply set g(c) = h(c) to solve for the parameter in 10 seconds.',
        latex: 'g(c) = h(c)',
      },
      {
        title: 'Jump Size in Floor Functions',
        technique: 'For f(x) = a[x] + b, the jump at every integer is always equal to a.',
        latex: '\\Delta = |a|',
      },
    ],
    microExamples: [
      {
        prompt: 'Find k such that f(x) = { k x^2 + 1 (x <= 2); 3x - k (x > 2) } is continuous at x = 2.',
        steps: [
          'Compute LHL and f(2): As x -> 2^-, f(x) = k x^2 + 1. So LHL = k(2)^2 + 1 = 4k + 1.',
          'Compute RHL: As x -> 2^+, f(x) = 3x - k. So RHL = 3(2) - k = 6 - k.',
          'Equate for continuity: LHL = RHL => 4k + 1 = 6 - k.',
          'Solve linear equation: 5k = 5 => k = 1.',
          'Verify: At k = 1, LHL = 4(1) + 1 = 5, RHL = 6 - 1 = 5. Left and right branches meet seamlessly at (2, 5).',
        ],
        takeaway: 'Equating LHL and RHL at the boundary point immediately yields the required parameter value.',
      },
    ],
    traps: [
      {
        id: 'trap-forget-f-at-junction',
        trap: 'Equating LHL = RHL without verifying that f(c) equals this value.',
        whyWrong: 'If f(c) is defined separately by a third clause, LHL = RHL only gives limit existence; if f(c) != limit, a removable hole remains.',
        correction: 'Always ensure LHL = RHL = f(c).',
      },
      {
        id: 'trap-jump-reparability',
        trap: 'Attempting to make a jump discontinuity continuous by redefining f(a).',
        whyWrong: 'No single point can simultaneously connect two branches that approach different heights from left and right.',
        correction: 'Only removable discontinuities can be repaired by redefining f(a). Jump discontinuities are permanent.',
      },
    ],
    rapidRecall: [
      'Removable: limit exists, f(a) != limit (REPAIRABLE)',
      'Jump: LHL != RHL, both finite (IRREPARABLE by single point)',
      'Infinite: at least one side blows up to +/- infinity',
      'Oscillatory: limit fails due to infinite frequency vibration',
      'Parameter solving: Set LHL = RHL = f(c) at every boundary junction',
    ],
  },
];
