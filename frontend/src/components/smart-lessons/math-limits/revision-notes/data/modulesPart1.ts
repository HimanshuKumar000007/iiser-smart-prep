import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── Module 01: Foundations of Limits & Intuitive Understanding ────────
  {
    id: 'limits-mod-01',
    number: 1,
    title: 'Foundations of Limits and Intuitive Understanding',
    shortTitle: 'Limit Foundations',
    priority: 'Very High',
    category: 'Foundations',
    estimatedMinutes: 12,
    conceptSnapshot:
      'The limit of a real-valued function f(x) as x approaches a is the value L that f(x) becomes arbitrarily close to as x gets closer to a from either side, without x actually needing to equal a. Formally, for every epsilon > 0, there exists delta > 0 such that 0 < |x - a| < delta implies |f(x) - L| < epsilon. The fundamental distinction between value f(a) and limit lim_{x -> a} f(x) is central to calculus: f(a) can be completely undefined or displaced by a removable hole without affecting the existence or value of the limit.',
    definitions: [
      {
        term: 'Intuitive Limit',
        symbol: '\\lim_{x \\to a} f(x) = L',
        definition:
          'As the independent variable x approaches the real number a arbitrarily closely from both sides (with x != a), the dependent variable f(x) approaches the finite real number L.',
      },
      {
        term: 'Formal Epsilon-Delta Definition',
        symbol: '\\forall \\varepsilon > 0, \\; \\exists \\delta > 0 : 0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon',
        definition:
          'Rigorous Cauchy/Weierstrass definition guaranteeing that f(x) can be trapped in any arbitrarily narrow horizontal band (L - eps, L + eps) by restricting x to a sufficiently small punctured delta-neighborhood of a.',
        condition: '\\varepsilon > 0, \\; \\delta > 0',
      },
      {
        term: 'Punctured Delta-Neighborhood',
        symbol: '0 < |x - a| < \\delta',
        definition:
          'The set of all points x in (a - delta, a + delta) excluding the central point x = a itself. Emphasizes that limits depend exclusively on local surrounding behavior, never on f(a).',
      },
      {
        term: 'Removable Hole',
        definition:
          'A point x = a where the two-sided limit L exists and is finite, but f(a) is undefined or f(a) != L. The discontinuity can be removed by assigning or redefining f(a) = L.',
      },
    ],
    formulas: [
      {
        id: 'limit-formal-statement',
        title: 'Formal Epsilon-Delta Criterion',
        latex: '\\lim_{x \\to a} f(x) = L \\iff \\forall \\varepsilon > 0, \\; \\exists \\delta > 0 \\text{ s.t. } 0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon',
        meaning: 'Quantifies the idea that f(x) stays within distance epsilon of L for all x within delta of a (except possibly a).',
        commonMistake: 'Writing |x - a| < delta without 0 < |x - a|, which incorrectly includes the point x = a itself.',
      },
      {
        id: 'limit-linear-delta',
        title: 'Linear Function Delta Relation',
        latex: 'f(x) = mx + c \\implies \\delta = \\frac{\\varepsilon}{|m|} \\quad (m \\neq 0)',
        condition: 'm \\neq 0',
        meaning: 'For linear functions, the horizontal error window delta scales inversely with the line slope.',
      },
      {
        id: 'limit-value-independence',
        title: 'Independence of Limit from Function Value',
        latex: '\\lim_{x \\to a} f(x) = L \\centernot\\implies f(a) = L',
        meaning: 'The existence and value of the limit is completely decoupled from the value f(a).',
      },
    ],
    visualKey: 'epsilon-delta-approach-lab',
    visualCaption:
      'Interactive epsilon-delta visualizer: drag epsilon to watch delta expand or contract, probe points around removable holes, and inspect numerical approach convergence.',
    propertiesAndPatterns: [
      'Uniqueness of Limits: If a limit exists as x -> a, it is unique. A function cannot approach two different finite values as x -> a.',
      'Local Property: The limit of f(x) as x -> a depends solely on the values of f in an open interval containing a, not on the global domain.',
      'If two functions f and g agree on a punctured neighborhood of a (i.e. f(x) = g(x) for all x != a), then lim_{x -> a} f(x) = lim_{x -> a} g(x).',
      'If f(x) is bounded in a neighborhood of a and g(x) -> 0 as x -> a, then lim_{x -> a} [f(x) * g(x)] = 0.',
    ],
    shortcuts: [
      {
        title: 'Direct Replacement at Removable Holes',
        technique: 'When evaluating 0/0 rational functions with a removable hole, cancel the common factor (x - a) and substitute x = a directly into the reduced expression.',
        latex: '\\lim_{x \\to a} \\frac{(x - a)g(x)}{(x - a)h(x)} = \\frac{g(a)}{h(a)} \\quad (h(a) \\neq 0)',
      },
    ],
    microExamples: [
      {
        prompt: 'Prove that lim_{x -> 3} (4x - 5) = 7 using the epsilon-delta definition.',
        steps: [
          'Let epsilon > 0 be given. We must find delta > 0 such that 0 < |x - 3| < delta implies |(4x - 5) - 7| < epsilon.',
          'Simplify: |(4x - 5) - 7| = |4x - 12| = 4|x - 3|.',
          'We require 4|x - 3| < epsilon, which is equivalent to |x - 3| < epsilon / 4.',
          'Choose delta = epsilon / 4. Then 0 < |x - 3| < delta implies |(4x - 5) - 7| = 4|x - 3| < 4(epsilon / 4) = epsilon.',
        ],
        takeaway: 'For any linear function f(x) = mx + c, choosing delta = epsilon / |m| always establishes the limit rigorously.',
      },
    ],
    traps: [
      {
        id: 'trap-fa-equals-limit',
        trap: 'Assuming that f(a) must exist for lim_{x -> a} f(x) to exist.',
        whyWrong: 'The limit examines behavior near a, never at a. For example, f(x) = (x^2 - 1)/(x - 1) is completely undefined at x = 1, yet its limit as x -> 1 is 2.',
        correction: 'Never confuse undefined f(a) with the non-existence of a limit.',
      },
      {
        id: 'trap-numerical-false-limit',
        trap: 'Relying exclusively on 2 or 3 calculator values to claim a limit exists.',
        whyWrong: 'Functions like sin(pi/x) or sin(1/x) can evaluate to 0 at sample points x = 1/(k*pi) while oscillating violently between -1 and +1.',
        correction: 'Always back numerical observations with analytical factorization or squeeze bounds.',
      },
    ],
    rapidRecall: [
      'lim_{x -> a} f(x) = L depends strictly on x near a, NEVER on f(a)',
      'Uniqueness: A finite limit, if it exists, is always unique',
      '0 < |x - a| < delta explicitly excludes the center point x = a',
      'For linear f(x) = mx + c: delta = epsilon / |m|',
      'f(x) = g(x) for all x != a => lim f(x) = lim g(x)',
    ],
  },

  // ── Module 02: One-Sided Limits (LHL, RHL & Existence) ──────────────────
  {
    id: 'limits-mod-02',
    number: 2,
    title: 'Left-Hand, Right-Hand and Two-Sided Limits',
    shortTitle: 'One-Sided Limits',
    priority: 'Very High',
    category: 'Foundations',
    estimatedMinutes: 13,
    conceptSnapshot:
      'The two-sided limit lim_{x -> a} f(x) exists and equals L if and only if both the Left-Hand Limit (LHL) and Right-Hand Limit (RHL) exist independently, are finite, and are equal: lim_{x -> a^-} f(x) = lim_{x -> a^+} f(x) = L. In IISER IAT, one-sided limits are critical whenever dealing with piecewise functions, modular absolute values |x - a|, signum functions sgn(x), greatest integer functions [x], fractional part functions {x}, and domain boundaries.',
    definitions: [
      {
        term: 'Left-Hand Limit (LHL)',
        symbol: 'LHL = \\lim_{x \\to a^-} f(x) = \\lim_{h \\to 0^+} f(a - h)',
        definition:
          'The limit of f(x) as x approaches a strictly from values smaller than a (from the left on the real number line).',
      },
      {
        term: 'Right-Hand Limit (RHL)',
        symbol: 'RHL = \\lim_{x \\to a^+} f(x) = \\lim_{h \\to 0^+} f(a + h)',
        definition:
          'The limit of f(x) as x approaches a strictly from values greater than a (from the right on the real number line).',
      },
      {
        term: 'Necessary & Sufficient Criterion for Two-Sided Limit',
        symbol: '\\lim_{x \\to a} f(x) = L \\iff \\text{LHL} = \\text{RHL} = L',
        definition:
          'A two-sided limit exists if and only if both one-sided limits are finite and coincide.',
      },
      {
        term: 'Jump Discontinuity',
        symbol: '\\Delta = |\\text{RHL} - \\text{LHL}|',
        definition:
          'When both LHL and RHL exist and are finite, but LHL != RHL. The absolute difference is the jump of the function.',
      },
    ],
    formulas: [
      {
        id: 'h-substitution-lhl',
        title: 'h-Substitution for Left-Hand Limit',
        latex: '\\lim_{x \\to a^-} f(x) = \\lim_{h \\to 0^+} f(a - h) \\quad (h > 0)',
        meaning: 'Transforms one-sided approach into a standard right-sided approach to zero with h > 0.',
      },
      {
        id: 'h-substitution-rhl',
        title: 'h-Substitution for Right-Hand Limit',
        latex: '\\lim_{x \\to a^+} f(x) = \\lim_{h \\to 0^+} f(a + h) \\quad (h > 0)',
        meaning: 'Standardizes evaluation by replacing x with a + h where h > 0.',
      },
      {
        id: 'signum-standard-limit',
        title: 'Signum Function at Zero',
        latex: '\\lim_{x \\to 0^-} \\frac{|x|}{x} = -1, \\quad \\lim_{x \\to 0^+} \\frac{|x|}{x} = +1 \\implies \\lim_{x \\to 0} \\frac{|x|}{x} \\text{ DNE}',
        meaning: 'Classic non-existent limit due to jump of magnitude 2.',
      },
      {
        id: 'floor-integer-limits',
        title: 'Greatest Integer Function Limits at Integer n',
        latex: '\\lim_{x \\to n^-} \\lfloor x \\rfloor = n - 1, \\quad \\lim_{x \\to n^+} \\lfloor x \\rfloor = n \\implies \\lim_{x \\to n} \\lfloor x \\rfloor \\text{ DNE}',
        condition: 'n \\in \\mathbb{Z}',
        meaning: 'Step discontinuity of unit jump 1 at every integer.',
      },
      {
        id: 'fractional-part-limits',
        title: 'Fractional Part Function Limits at Integer n',
        latex: '\\lim_{x \\to n^-} \\{x\\} = 1, \\quad \\lim_{x \\to n^+} \\{x\\} = 0 \\implies \\lim_{x \\to n} \\{x\\} \\text{ DNE}',
        condition: 'n \\in \\mathbb{Z}',
        meaning: 'Since {x} = x - [x], fractional part drops from 1 to 0 at every integer.',
      },
    ],
    visualKey: 'one-sided-limits-lab',
    visualCaption:
      'One-sided limits lab: adjust approach offset h -> 0+, witness LHL vs RHL on signum, floor steps, and piecewise curves, and verify the two-sided limit existence condition.',
    propertiesAndPatterns: [
      'If a function is defined only on one side of a point (e.g. f(x) = sqrt(x) at x = 0), the limit as x -> 0 is defined as the single one-sided limit lim_{x -> 0^+} sqrt(x) = 0.',
      'For any modular term |x - a|, evaluate LHL by replacing |x - a| with -(x - a) and RHL by replacing |x - a| with +(x - a).',
      'For floor function [x - c], as x -> c^-, x - c is slightly negative, so [x - c] = -1. As x -> c^+, x - c is slightly positive, so [x - c] = 0.',
      'If LHL = +infinity and RHL = +infinity, the limit is often written as +infinity (infinite limit), but strictly does not exist in R.',
    ],
    shortcuts: [
      {
        title: 'Universal Modulus Replacement Rule',
        technique: 'In any limit with |expression| as x -> a: if expression -> 0, substitute x = a - h to force expression < 0 (drop mod with - sign), and x = a + h to force expression > 0 (drop mod with + sign).',
        latex: '|x - a| = \\begin{cases} -(x - a), & x \\to a^- \\\\ +(x - a), & x \\to a^+ \\end{cases}',
      },
      {
        title: 'Instant Floor Value at x -> n',
        technique: 'At an integer n: for x -> n^-, write x = n - 0.001 => [x] = n - 1. For x -> n^+, write x = n + 0.001 => [x] = n.',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate lim_{x -> 2} (|x - 2| / (x - 2)).',
        steps: [
          'Compute LHL: set x = 2 - h with h > 0. Then |2 - h - 2| / (2 - h - 2) = |-h| / (-h) = h / (-h) = -1.',
          'Compute RHL: set x = 2 + h with h > 0. Then |2 + h - 2| / (2 + h - 2) = |h| / h = h / h = +1.',
          'Compare: LHL = -1 and RHL = +1.',
          'Since LHL != RHL, the two-sided limit does NOT exist (DNE).',
        ],
        takeaway: 'Whenever absolute values vanish at the limit point, one-sided limits must be tested separately.',
      },
    ],
    traps: [
      {
        id: 'trap-cancel-mod-directly',
        trap: 'Canceling |x - a| / (x - a) as 1 without checking sign.',
        whyWrong: '|x - a| is not identical to (x - a); it equals -(x - a) when x < a.',
        correction: 'Always split into left-hand and right-hand limits when absolute values are present.',
      },
      {
        id: 'trap-floor-substitution',
        trap: 'Substituting x = n directly into [x] before taking the limit.',
        whyWrong: 'Floor function is discontinuous. [lim x] != lim [x]. As x -> 2^-, [x] = 1, NOT [2] = 2.',
        correction: 'Evaluate the floor operator on the infinitesimal neighborhood before taking limits.',
      },
    ],
    rapidRecall: [
      'Two-sided limit exists <=> LHL = RHL = L (finite)',
      'LHL: x = a - h (h > 0); RHL: x = a + h (h > 0)',
      'At integers: lim_{x -> n^-} [x] = n - 1, lim_{x -> n^+} [x] = n',
      'At integers: lim_{x -> n^-} {x} = 1, lim_{x -> n^+} {x} = 0',
      'Jump = |RHL - LHL| for jump discontinuities',
    ],
  },

  // ── Module 03: Algebraic Properties of Limits & Squeeze Theorem ─────────
  {
    id: 'limits-mod-03',
    number: 3,
    title: 'Algebraic Properties of Limits & Squeeze Theorem',
    shortTitle: 'Limit Laws & Squeeze',
    priority: 'Very High',
    category: 'Theorems',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Limit operations follow strict algebraic laws provided the individual limits exist and are finite: the limit of a sum, difference, product, and scalar multiple is the sum, difference, product, and scalar multiple of the limits. The quotient law lim(f/g) = (lim f)/(lim g) holds if and only if lim g != 0. When standard algebra fails due to indeterminate forms (0/0, inf/inf, 0*inf, inf-inf) or oscillatory behavior, the Squeeze (Sandwich) Theorem provides the definitive tool: if g(x) <= f(x) <= h(x) in a punctured neighborhood of a and lim g(x) = lim h(x) = L, then lim f(x) = L.',
    definitions: [
      {
        term: 'Algebraic Limit Laws',
        definition:
          'Theorems establishing that limit operations commute with standard arithmetic operations (+, -, *, /) provided all component limits exist and are finite real numbers.',
      },
      {
        term: 'Squeeze (Sandwich / Pinching) Theorem',
        symbol: 'g(x) \\le f(x) \\le h(x) \\implies \\lim f(x) = L',
        definition:
          'If a function f(x) is trapped between two bounding functions g(x) and h(x) near a, and both bounds converge to the same limit L as x -> a, then f(x) must also converge to L.',
        condition: 'g(x) \\le f(x) \\le h(x) \\; \\forall x \\in (a - \\delta, a + \\delta) \\setminus \\{a\\}',
      },
      {
        term: 'Indeterminate Form',
        definition:
          'An algebraic expression resulting from direct substitution whose limit cannot be determined without further analytical transformation (the 7 standard forms: 0/0, inf/inf, 0*inf, inf-inf, 1^inf, 0^0, inf^0).',
      },
      {
        term: 'Bounded Times Vanishing Theorem',
        symbol: '\\lim_{x \\to a} [\\text{bounded} \\cdot \\text{vanishing}] = 0',
        definition:
          'If lim_{x -> a} g(x) = 0 and |f(x)| <= M in a neighborhood of a, then lim_{x -> a} [f(x) * g(x)] = 0.',
      },
    ],
    formulas: [
      {
        id: 'limit-sum-law',
        title: 'Sum and Difference Limit Law',
        latex: '\\lim_{x \\to a} [f(x) \\pm g(x)] = \\lim_{x \\to a} f(x) \\pm \\lim_{x \\to a} g(x)',
        condition: '\\lim f \\text{ and } \\lim g \\text{ must exist finitely}',
        meaning: 'Limit distributes over addition and subtraction.',
      },
      {
        id: 'limit-product-law',
        title: 'Product Limit Law',
        latex: '\\lim_{x \\to a} [f(x) \\cdot g(x)] = \\left( \\lim_{x \\to a} f(x) \\right) \\cdot \\left( \\lim_{x \\to a} g(x) \\right)',
        condition: '\\lim f, \\; \\lim g \\in \\mathbb{R}',
        meaning: 'Limit distributes over multiplication.',
      },
      {
        id: 'limit-quotient-law',
        title: 'Quotient Limit Law',
        latex: '\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{\\lim_{x \\to a} f(x)}{\\lim_{x \\to a} g(x)}',
        condition: '\\lim_{x \\to a} g(x) \\neq 0 \\text{ and both limits finite}',
        meaning: 'Quotient law fails if the denominator limit is zero.',
        commonMistake: 'Applying quotient law when denominator approaches 0, producing false undefined conclusions instead of indeterminate form analysis.',
      },
      {
        id: 'squeeze-theorem-statement',
        title: 'Squeeze Theorem Formal Statement',
        latex: 'g(x) \\le f(x) \\le h(x) \\text{ and } \\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L \\implies \\lim_{x \\to a} f(x) = L',
        meaning: 'Envelope bounding guarantees central limit convergence.',
      },
      {
        id: 'bounded-vanishing-standard',
        title: 'Bounded Times Vanishing Canonical Identity',
        latex: '\\lim_{x \\to 0} x^n \\sin\\left(\\frac{1}{x}\\right) = 0 \\quad (n > 0)',
        condition: 'n > 0',
        meaning: 'Because |sin(1/x)| <= 1, multiplying by x^n -> 0 squashes oscillations to 0.',
      },
    ],
    visualKey: 'limit-laws-squeeze-lab',
    visualCaption:
      'Squeeze theorem lab: adjust probe x -> 0, watch upper envelope h(x) and lower envelope g(x) pinch oscillating f(x) = x^2 sin(1/x) directly into 0.',
    propertiesAndPatterns: [
      'Limit laws can only be applied in reverse if the individual component limits are known to exist.',
      'If lim [f(x) + g(x)] exists, it does NOT imply that lim f(x) and lim g(x) exist separately (e.g. f(x) = 1/x and g(x) = -1/x).',
      'If lim f(x) exists and lim [f(x) + g(x)] exists, then lim g(x) MUST exist.',
      'If f(x) <= g(x) for all x near a, then lim f(x) <= lim g(x) (Weak inequality is preserved; strict inequality f(x) < g(x) does NOT guarantee lim f < lim g).',
    ],
    shortcuts: [
      {
        title: 'Bounded Times Zero Shortcut',
        technique: 'Whenever you see a term like sin(anything) or cos(anything) multiplied by a factor tending to 0, immediately write the limit as 0 by bounded-times-vanishing.',
        latex: '\\lim_{x \\to a} g(x) = 0 \\text{ and } |f(x)| \\le M \\implies \\lim_{x \\to a} f(x)g(x) = 0',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate lim_{x -> 0} x^2 cos(2/x).',
        steps: [
          'Note that cos(2/x) oscillates indefinitely between -1 and +1 as x -> 0; its individual limit does not exist.',
          'Establish bounds: -1 <= cos(2/x) <= 1 for all x != 0.',
          'Multiply through by x^2 (which is > 0 for x != 0): -x^2 <= x^2 cos(2/x) <= x^2.',
          'Take limits of the outer bounds: lim_{x -> 0} (-x^2) = 0 and lim_{x -> 0} (x^2) = 0.',
          'By the Squeeze Theorem, lim_{x -> 0} x^2 cos(2/x) = 0.',
        ],
        takeaway: 'Do not split into lim x^2 * lim cos(2/x) because the second limit does not exist. Use Squeeze Theorem.',
      },
    ],
    traps: [
      {
        id: 'trap-split-nonexistent-limits',
        trap: 'Splitting lim [f(x) * g(x)] into [lim f(x)] * [lim g(x)] when one limit does not exist.',
        whyWrong: 'The product law applies ONLY when both component limits exist independently.',
        correction: 'Use the Squeeze Theorem or bounded-times-vanishing theorem instead.',
      },
      {
        id: 'trap-strict-inequality-limit',
        trap: 'Assuming f(x) < g(x) implies lim f(x) < lim g(x).',
        whyWrong: 'Limits preserve weak inequalities, not strict ones. For example, 0 < 1/x^2 for all x != 0, but as x -> infty, both limits are 0.',
        correction: 'f(x) < g(x) implies strictly lim f(x) <= lim g(x).',
      },
    ],
    rapidRecall: [
      'Limit laws require both component limits to exist finitely',
      'Quotient law requires denominator limit != 0',
      'Squeeze theorem: g <= f <= h and lim g = lim h = L => lim f = L',
      'lim [vanishing * bounded] = 0 (instant zero rule)',
      'Strict inequalities f < g become weak inequalities lim f <= lim g',
    ],
  },

  // ── Module 04: Limits of Polynomial and Rational Functions ─────────────
  {
    id: 'limits-mod-04',
    number: 4,
    title: 'Limits of Polynomial and Rational Functions',
    shortTitle: 'Algebraic Limits',
    priority: 'Very High',
    category: 'Algebraic Methods',
    estimatedMinutes: 14,
    conceptSnapshot:
      'For any polynomial P(x), the limit as x -> a is evaluated by direct substitution: lim P(x) = P(a). For a rational function R(x) = P(x)/Q(x), if Q(a) != 0, direct substitution yields R(a). If P(a) = Q(a) = 0 (indeterminate form 0/0), by the Factor Theorem (x - a) is a common factor of both P and Q; canceling this factor resolves the limit. When square roots are present, multiplying by the algebraic conjugate rationalizes the expression. For limits as x -> infty, the behavior is determined entirely by the highest degree terms of numerator and denominator.',
    definitions: [
      {
        term: 'Polynomial Limit Property',
        symbol: '\\lim_{x \\to a} P(x) = P(a)',
        definition:
          'Polynomials are continuous everywhere on R; limits are evaluated by direct evaluation.',
      },
      {
        term: '0/0 Algebraic Indeterminacy',
        definition:
          'Occurs when numerator and denominator both evaluate to zero at x = a, indicating that (x - a) is a common algebraic factor that must be factored out and canceled.',
      },
      {
        term: 'Conjugate Rationalization',
        definition:
          'Multiplying numerator and denominator by the algebraic conjugate (sqrt(A) + sqrt(B)) to utilize the difference of squares identity (sqrt(A) - sqrt(B))(sqrt(A) + sqrt(B)) = A - B.',
      },
      {
        term: 'Rational Behavior at Infinity',
        definition:
          'Governed by degree comparison: deg(P) < deg(Q) yields 0; deg(P) = deg(Q) yields leading coefficient ratio; deg(P) > deg(Q) diverges to +/- infty.',
      },
    ],
    formulas: [
      {
        id: 'power-diff-standard-limit',
        title: 'Master Power Difference Limit',
        latex: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1} \\quad (n \\in \\mathbb{Q}, \\; a > 0)',
        condition: 'a > 0',
        meaning: 'Derives the power rule of differentiation; valid for all rational exponents n.',
        commonMistake: 'Writing n a^n instead of n a^{n-1}.',
      },
      {
        id: 'power-diff-ratio-limit',
        title: 'Two-Exponent Power Difference Ratio',
        latex: '\\lim_{x \\to a} \\frac{x^m - a^m}{x^n - a^n} = \\frac{m}{n} a^{m - n}',
        condition: 'n \\neq 0, \\; a > 0',
        meaning: 'Ratio of two power difference limits.',
      },
      {
        id: 'rational-limit-at-infinity',
        title: 'Degree Law for Rational Limits at Infinity',
        latex: '\\lim_{x \\to \\infty} \\frac{a_p x^p + \\dots}{b_q x^q + \\dots} = \\begin{cases} 0, & p < q \\\\ \\frac{a_p}{b_q}, & p = q \\\\ \\pm\\infty, & p > q \\end{cases}',
        meaning: 'Lower-order terms become negligible compared to dominant leading powers.',
      },
      {
        id: 'conjugate-diff-squares',
        title: 'Radical Conjugate Transformation',
        latex: '\\sqrt{f(x)} - \\sqrt{g(x)} = \\frac{f(x) - g(x)}{\\sqrt{f(x)} + \\sqrt{g(x)}}',
        meaning: 'Converts radical differences into fractions where terms can be factored.',
      },
    ],
    visualKey: 'algebraic-indeterminate-lab',
    visualCaption:
      'Algebraic indeterminate lab: adjust powers n and base a for x^n - a^n, test conjugate radicals, and explore leading degree comparisons at infinity.',
    propertiesAndPatterns: [
      'In rational limits as x -> infty, divide every term in both numerator and denominator by the highest power of x present in the denominator.',
      'Be extremely careful with sqrt(x^2) as x -> -infty: sqrt(x^2) = |x| = -x (NOT +x!). Failing to write -x produces wrong sign errors in limits at -infty.',
      'If lim_{x -> a} [P(x)/Q(x)] is finite and Q(a) = 0, then P(a) MUST equal 0 (otherwise the limit would diverge to +/- infty). This is frequently used to solve for unknown parameters.',
    ],
    shortcuts: [
      {
        title: 'Quick Power Ratio Formula',
        technique: 'When both numerator and denominator have x^p - a^p, write (m/n) * a^(m-n) immediately without factoring.',
        latex: '\\lim_{x \\to a} \\frac{x^m - a^m}{x^n - a^n} = \\frac{m}{n} a^{m - n}',
      },
      {
        title: 'Sqrt at -Infinity Sign Guard',
        technique: 'When pulling x out of sqrt(x^2) as x -> -infty, always write -x.',
        latex: 'x \\to -\\infty \\implies \\sqrt{x^2} = -x',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate lim_{x -> 2} (x^5 - 32) / (x^3 - 8).',
        steps: [
          'Recognize 32 = 2^5 and 8 = 2^3.',
          'Expression is (x^5 - 2^5) / (x^3 - 2^3).',
          'Apply the power ratio formula with m = 5, n = 3, a = 2: (m/n) * a^(m-n).',
          'Calculate: (5/3) * 2^(5 - 3) = (5/3) * 2^2 = (5/3) * 4 = 20/3.',
        ],
        takeaway: 'Evaluating using the standard power formula takes 5 seconds instead of long polynomial division.',
      },
    ],
    traps: [
      {
        id: 'trap-sqrt-negative-infinity',
        trap: 'Writing sqrt(x^2 + 1) = x sqrt(1 + 1/x^2) when x -> -infty.',
        whyWrong: 'For negative x, x is negative while sqrt is positive, so sqrt(x^2) = |x| = -x.',
        correction: 'When factoring out of a square root as x -> -infty, write -x sqrt(1 + 1/x^2).',
        latex: '\\sqrt{x^2} = |x| = -x \\quad (x < 0)',
      },
      {
        id: 'trap-indeterminate-division',
        trap: 'Dividing 0 by 0 and claiming the answer is 1 or 0.',
        whyWrong: '0/0 is indeterminate; its value depends entirely on the relative rates at which numerator and denominator approach zero.',
        correction: 'Always factor, rationalize, or apply standard limits to resolve 0/0.',
      },
    ],
    rapidRecall: [
      'lim_{x -> a} (x^n - a^n)/(x - a) = n a^{n-1}',
      'lim_{x -> a} (x^m - a^m)/(x^n - a^n) = (m/n) a^{m-n}',
      'deg(P) = deg(Q) => limit at infinity is ratio of leading coefficients',
      'sqrt(x^2) = -x as x -> -infinity (watch the sign!)',
      'Denominator -> 0 with finite limit => Numerator MUST -> 0',
    ],
  },

  // ── Module 05: Standard Trigonometric Limits & Derivations ──────────────
  {
    id: 'limits-mod-05',
    number: 5,
    title: 'Standard Trigonometric Limits and Derivations',
    shortTitle: 'Trigonometric Limits',
    priority: 'Very High',
    category: 'Trigonometric Methods',
    estimatedMinutes: 14,
    conceptSnapshot:
      'The foundational trigonometric limit is lim_{x -> 0} (sin x / x) = 1, proven via the unit-circle area inequality cos x < sin x / x < 1 and the Squeeze Theorem. CRITICAL REQUIREMENT: x MUST be measured in radians; if x is in degrees, the limit is pi/180. From this anchor, all other standard trig limits flow: lim_{x -> 0} (tan x / x) = 1, lim_{x -> 0} ((1 - cos x)/x^2) = 1/2, and lim_{x -> 0} ((x - sin x)/x^3) = 1/6. When arguments are scaled, match the denominator argument exactly: lim_{x -> 0} (sin(kx)/(kx)) = 1.',
    definitions: [
      {
        term: 'Fundamental Trigonometric Limit',
        symbol: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1',
        definition:
          'The ratio of the sine of an angle to the angle itself approaches 1 as the angle approaches zero, provided the angle is measured in radians.',
        condition: 'x \\text{ in radians}, \\; x \\neq 0',
      },
      {
        term: 'Unit Circle Area Sector Inequality',
        symbol: '\\sin x < x < \\tan x \\quad (x \\in (0, \\pi/2))',
        definition:
          'Geometric ordering comparing the area of inner triangle (1/2 sin x), circular sector (1/2 x), and outer tangent triangle (1/2 tan x).',
      },
      {
        term: 'Cosine Quadratic Drop',
        symbol: '\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}',
        definition:
          'Characterizes the second-order parabolic curvature of cosine near its peak at x = 0; derived via the half-angle identity 1 - cos x = 2 sin^2(x/2).',
      },
    ],
    formulas: [
      {
        id: 'trig-sin-over-x',
        title: 'Standard Sine Limit (Radians)',
        latex: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1',
        condition: 'x \\text{ in radians}',
        meaning: 'Sine and its radian angle become asymptotically indistinguishable near zero.',
      },
      {
        id: 'trig-tan-over-x',
        title: 'Standard Tangent Limit',
        latex: '\\lim_{x \\to 0} \\frac{\\tan x}{x} = \\lim_{x \\to 0} \\left( \\frac{\\sin x}{x} \\cdot \\frac{1}{\\cos x} \\right) = 1 \\cdot 1 = 1',
        meaning: 'Tangent also shares the same asymptotic linear slope at origin.',
      },
      {
        id: 'trig-one-minus-cos-over-x2',
        title: 'Cosine Second-Order Limit',
        latex: '\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{x^2} = 2 \\cdot \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{2}',
        meaning: 'Requires x^2 in denominator because 1 - cos x is quadratic in small x.',
        commonMistake: 'Dividing by x instead of x^2: lim (1 - cos x)/x = 0, NOT 1/2.',
      },
      {
        id: 'trig-degree-limit',
        title: 'Sine Limit in Degrees',
        latex: '\\lim_{x \\to 0} \\frac{\\sin x^\\circ}{x} = \\lim_{x \\to 0} \\frac{\\sin\\left(\\frac{\\pi x}{180}\\right)}{x} = \\frac{\\pi}{180}',
        meaning: 'Demonstrates why radians are the natural mathematical measure in calculus.',
      },
      {
        id: 'trig-cos-diff-limit',
        title: 'Difference of Cosines Limit',
        latex: '\\lim_{x \\to 0} \\frac{\\cos(ax) - \\cos(bx)}{x^2} = \\frac{b^2 - a^2}{2}',
        meaning: 'High-frequency exam shortcut derived from (1 - cos bx) - (1 - cos ax).',
      },
    ],
    visualKey: 'trig-limits-unit-circle-lab',
    visualCaption:
      'Unit circle area lab: explore angle theta in radians, observe triangle vs sector vs tangent areas, and witness sin(theta)/theta -> 1 and (1 - cos theta)/theta^2 -> 1/2.',
    propertiesAndPatterns: [
      'Argument Matching Principle: Whenever evaluating lim_{f(x) -> 0} [sin(f(x)) / g(x)], multiply and divide by f(x) to form [sin(f(x))/f(x)] * [f(x)/g(x)].',
      'For small x in radians: sin x approx x, tan x approx x, and cos x approx 1 - x^2/2.',
      'lim_{x -> 0} (sin x / x) = 1, but for x > 0: sin x < x, which implies sin x / x < 1. Therefore, lim_{x -> 0} [sin x / x] (floor function) = 0!',
      'Similarly, for x > 0: tan x > x, so tan x / x > 1. Therefore, lim_{x -> 0} [tan x / x] = 1.',
    ],
    shortcuts: [
      {
        title: 'Argument Multiplier Balancing',
        technique: 'To evaluate lim_{x -> 0} sin(ax)/sin(bx), multiply by (ax)/(bx) * (bx)/(ax) to get a/b instantly.',
        latex: '\\lim_{x \\to 0} \\frac{\\sin(ax)}{\\sin(bx)} = \\frac{a}{b}, \\quad \\lim_{x \\to 0} \\frac{\\tan(ax)}{\\tan(bx)} = \\frac{a}{b}',
      },
      {
        title: 'Difference of Cosines in 3 Seconds',
        technique: 'For [cos(ax) - cos(bx)] / x^2, the answer is always (b^2 - a^2) / 2.',
        latex: '\\lim_{x \\to 0} \\frac{\\cos(ax) - \\cos(bx)}{x^2} = \\frac{b^2 - a^2}{2}',
      },
      {
        title: '1 - cos(ax) Replacement',
        technique: 'Instantly replace (1 - cos(ax)) with (a^2 x^2)/2 in any product or limit.',
        latex: '1 - \\cos(ax) \\sim \\frac{a^2 x^2}{2}',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate lim_{x -> 0} (1 - cos(4x)) / (x sin(2x)).',
        steps: [
          'Replace 1 - cos(4x) by 4^2 * x^2 / 2 = 16 x^2 / 2 = 8 x^2.',
          'Replace sin(2x) by 2x.',
          'Denominator becomes x * (2x) = 2 x^2.',
          'Divide: 8 x^2 / (2 x^2) = 8 / 2 = 4.',
        ],
        takeaway: 'Asymptotic small-angle substitutions (1 - cos kx ~ k^2 x^2 / 2, sin kx ~ kx) solve trigonometric limits instantly.',
      },
    ],
    traps: [
      {
        id: 'trap-sin-deg-vs-rad',
        trap: 'Evaluating lim_{x -> 0} (sin x^deg / x) as 1.',
        whyWrong: 'Calculus derivatives and trig limits are valid strictly in radians. In degrees, x^deg = pi * x / 180 rad.',
        correction: 'The limit is pi / 180.',
        latex: '\\lim_{x \\to 0} \\frac{\\sin x^\\circ}{x} = \\frac{\\pi}{180}',
      },
      {
        id: 'trap-floor-sin-over-x',
        trap: 'Evaluating lim_{x -> 0} [sin x / x] as [1] = 1.',
        whyWrong: 'For all x != 0 near 0, sin x < x, which means sin x / x < 1 (e.g. 0.999...). The greatest integer [0.999...] is 0, NOT 1!',
        correction: '\\lim_{x \\to 0} \\left\\lfloor \\frac{\\sin x}{x} \\right\\rfloor = 0, \\quad \\text{whereas} \\quad \\lim_{x \\to 0} \\left\\lfloor \\frac{\\tan x}{x} \\right\\rfloor = 1',
      },
    ],
    rapidRecall: [
      'lim_{x -> 0} sin(x)/x = 1 (strictly in radians!)',
      'lim_{x -> 0} (1 - cos x)/x^2 = 1/2',
      'lim_{x -> 0} sin(ax)/sin(bx) = a/b',
      'lim_{x -> 0} [cos(ax) - cos(bx)] / x^2 = (b^2 - a^2) / 2',
      'lim_{x -> 0} [sin x / x] = 0 (floor trap!), lim_{x -> 0} [tan x / x] = 1',
    ],
  },
];
