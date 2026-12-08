import {
  DiscontinuityComparisonRow,
  IndeterminateFormRow,
  DecisionTreeNode,
  ConceptTrapItem,
} from '../types';

export const INDETERMINATE_FORMS_MASTER: IndeterminateFormRow[] = [
  {
    form: '0 / 0',
    algebraicStructure: '\\frac{f(x)}{g(x)} \\quad (f \\to 0, \\; g \\to 0)',
    primaryReductionTechnique: 'Factorization, Conjugate Rationalization, Standard Trig/Exp Limits, or L\'Hôpital\'s Rule.',
    standardFormula: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}, \\quad \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1',
    warningPitfall: 'Never claim 0/0 is 0 or 1. Cancel common factor (x - a) first.',
  },
  {
    form: '\\infty / \\infty',
    algebraicStructure: '\\frac{f(x)}{g(x)} \\quad (f \\to \\pm\\infty, \\; g \\to \\pm\\infty)',
    primaryReductionTechnique: 'Divide by highest denominator power; growth hierarchy comparison; or L\'Hôpital\'s Rule.',
    standardFormula: '\\lim_{x \\to \\infty} \\frac{a_p x^p + \\dots}{b_q x^q + \\dots} = \\begin{cases} a_p/b_q & p=q \\\\ 0 & p<q \\\\ \\pm\\infty & p>q \\end{cases}',
    warningPitfall: 'Watch the sign of \\sqrt{x^2} = -x as x \\to -\\infty.',
  },
  {
    form: '0 \\cdot \\infty',
    algebraicStructure: 'f(x) \\cdot g(x) \\quad (f \\to 0, \\; g \\to \\pm\\infty)',
    primaryReductionTechnique: 'Invert one factor to convert into 0/0 or \\infty/\\infty: f / (1/g) or g / (1/f).',
    standardFormula: '\\lim_{x \\to 0^+} x \\ln x = \\lim_{x \\to 0^+} \\frac{\\ln x}{1/x} = 0',
    warningPitfall: 'Choose to invert the easier factor into the denominator (usually algebraic powers over transcendental logs).',
  },
  {
    form: '\\infty - \\infty',
    algebraicStructure: 'f(x) - g(x) \\quad (f \\to \\infty, \\; g \\to \\infty)',
    primaryReductionTechnique: 'Combine fractions over a common denominator or multiply by conjugate to eliminate square roots.',
    standardFormula: '\\lim_{x \\to \\infty} (\\sqrt{x^2 + ax} - x) = \\frac{a}{2}',
    warningPitfall: '\\infty - \\infty is NOT 0. The difference depends entirely on the leading sub-dominant terms.',
  },
  {
    form: '1^\\infty',
    algebraicStructure: '[f(x)]^{g(x)} \\quad (f \\to 1, \\; g \\to \\infty)',
    primaryReductionTechnique: 'Master exponential formula: e^{\\lim g(x)[f(x) - 1]}.',
    standardFormula: '\\lim_{x \\to 0} (1 + kx)^{\\frac{1}{x}} = e^k, \\quad \\lim_{x \\to 0} (\\cos x)^{\\frac{1}{x^2}} = e^{-1/2}',
    warningPitfall: '1^\\infty is NOT 1. Do not apply if base does not approach 1.',
  },
  {
    form: '0^0',
    algebraicStructure: '[f(x)]^{g(x)} \\quad (f \\to 0^+, \\; g \\to 0)',
    primaryReductionTechnique: 'Take natural logarithm: y = f^g \\implies \\ln y = g \\ln f (converted to 0 \\cdot -\\infty).',
    standardFormula: '\\lim_{x \\to 0^+} x^x = e^{\\lim x \\ln x} = e^0 = 1',
    warningPitfall: 'Must have f(x) > 0 for real powers.',
  },
  {
    form: '\\infty^0',
    algebraicStructure: '[f(x)]^{g(x)} \\quad (f \\to \\infty, \\; g \\to 0)',
    primaryReductionTechnique: 'Take natural logarithm: \\ln y = g \\ln f (converted to 0 \\cdot \\infty).',
    standardFormula: '\\lim_{x \\to \\infty} x^{\\frac{1}{x}} = e^{\\lim \\frac{\\ln x}{x}} = e^0 = 1',
    warningPitfall: 'Always exponentiate back at the end: answer is e^L, not L.',
  },
];

export const DISCONTINUITY_TAXONOMY_MATRIX: DiscontinuityComparisonRow[] = [
  {
    kind: 'Removable Discontinuity',
    definitionLHLRHL: '\\lim_{x \\to a} f(x) = L \\in \\mathbb{R}, \\quad f(a) \\neq L \\text{ or undefined}',
    geometricManifestation: 'Isolated punctured hole on an otherwise smooth curve; optional displaced dot at (a, f(a)).',
    reparability: 'YES: Completely repairable by redefining/defining f(a) = L.',
    canonicalExample: 'f(x) = \\frac{x^2 - 4}{x - 2} \\text{ at } x = 2; \\quad \\frac{\\sin x}{x} \\text{ at } x = 0',
  },
  {
    kind: 'Jump Discontinuity (First Kind)',
    definitionLHLRHL: '\\text{LHL} \\neq \\text{RHL}, \\quad \\text{both finite real numbers}',
    geometricManifestation: 'Vertical step gap between left and right branches. Jump size = |RHL - LHL|.',
    reparability: 'NO: Irreparable by altering single point value f(a).',
    canonicalExample: 'f(x) = \\frac{|x|}{x} = \\operatorname{sgn}(x) \\text{ at } x = 0; \\quad f(x) = \\lfloor x \\rfloor \\text{ at } x \\in \\mathbb{Z}',
  },
  {
    kind: 'Infinite / Essential (Second Kind)',
    definitionLHLRHL: '\\text{At least one of LHL or RHL is } +\\infty \\text{ or } -\\infty',
    geometricManifestation: 'Vertical asymptote. The curve shoots up or down without bound.',
    reparability: 'NO: Function is unbounded near x = a.',
    canonicalExample: 'f(x) = \\frac{1}{x} \\text{ at } x = 0; \\quad f(x) = \\tan x \\text{ at } x = \\frac{\\pi}{2}',
  },
  {
    kind: 'Oscillatory Discontinuity',
    definitionLHLRHL: 'Neither one-sided limit exists due to infinite frequency vibration between bounds',
    geometricManifestation: 'Infinitely dense waves packing together as x approaches a.',
    reparability: 'NO: No direction of convergence.',
    canonicalExample: 'f(x) = \\sin\\left(\\frac{1}{x}\\right) \\text{ at } x = 0; \\quad \\cos\\left(\\frac{\\pi}{x}\\right)',
  },
];

export const LIMITS_DECISION_TREE: DecisionTreeNode[] = [
  {
    id: 'dt-root',
    question: 'Does direct substitution x = a yield a well-defined real number?',
    detail: 'Evaluate f(a) directly to check for immediate continuity.',
    yesNext: 'dt-direct-sub',
    noNext: 'dt-check-zero-zero',
  },
  {
    id: 'dt-direct-sub',
    question: 'Result is a finite real number L.',
    detail: 'Function is continuous at x = a.',
    recommendation: {
      technique: 'Direct Substitution',
      formulaLatex: '\\lim_{x \\to a} f(x) = f(a)',
      example: 'Polynomials, exponential, and trig functions at interior domain points.',
    },
  },
  {
    id: 'dt-check-zero-zero',
    question: 'Does substitution yield the indeterminate form 0 / 0?',
    detail: 'Both numerator and denominator evaluate to zero.',
    yesNext: 'dt-zero-zero-resolution',
    noNext: 'dt-check-inf-inf',
  },
  {
    id: 'dt-zero-zero-resolution',
    question: 'Does the 0/0 form involve polynomials, radicals, or trigonometric terms?',
    detail: 'Choose the appropriate algebraic reduction method.',
    recommendation: {
      technique: 'Factorization / Rationalization / Standard Trig Limits',
      formulaLatex: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}, \\quad \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\frac{1 - \\cos x}{x^2} \\to \\frac{1}{2}',
      example: 'Factor (x - a) or multiply by conjugate radical (\\sqrt{A} + \\sqrt{B}).',
    },
  },
  {
    id: 'dt-check-inf-inf',
    question: 'Does substitution yield \\infty / \\infty as x approaches \\pm\\infty?',
    detail: 'Ratio of two growing expressions.',
    yesNext: 'dt-inf-inf-resolution',
    noNext: 'dt-check-one-inf',
  },
  {
    id: 'dt-inf-inf-resolution',
    question: 'Is the function a rational expression or a mix of polynomial and transcendental functions?',
    detail: 'Inspect dominant powers and growth hierarchy.',
    recommendation: {
      technique: 'Degree Law & Dominance Hierarchy',
      formulaLatex: '\\lim_{x \\to \\infty} \\frac{a_p x^p + \\dots}{b_q x^q + \\dots} = \\frac{a_p}{b_q} \\; (p=q), \\quad \\ln x \\ll x^p \\ll e^x \\ll x!',
      example: 'Divide numerator and denominator by the highest denominator power.',
    },
  },
  {
    id: 'dt-check-one-inf',
    question: 'Does substitution yield the base-power form 1^\\infty?',
    detail: 'Base approaches 1 and exponent approaches infinity.',
    yesNext: 'dt-one-inf-resolution',
    noNext: 'dt-check-piecewise',
  },
  {
    id: 'dt-one-inf-resolution',
    question: 'Standard 1^\\infty indeterminate form identified.',
    detail: 'Use the master reduction theorem into the exponential base e.',
    recommendation: {
      technique: 'Master 1^\\infty Exponential Reduction',
      formulaLatex: '\\lim [f(x)]^{g(x)} = e^{\\lim g(x)[f(x) - 1]}',
      example: '((1 + 2x)/(1 - 3x))^(1/x) => e^{5}. (\\cos x)^{1/x^2} => e^{-1/2}.',
    },
  },
  {
    id: 'dt-check-piecewise',
    question: 'Does the expression involve absolute values, floor [x], or piecewise definitions?',
    detail: 'Directional dependence requires one-sided limit separation.',
    recommendation: {
      technique: 'Left-Hand vs Right-Hand Limit Separation',
      formulaLatex: '\\lim_{h \\to 0^+} f(a - h) \\stackrel{?}{=} \\lim_{h \\to 0^+} f(a + h) = f(a)',
      example: '|x - a| / (x - a) -> LHL = -1, RHL = +1 => DNE.',
    },
  },
];

export const CONCEPT_TRAPS_MASTER: ConceptTrapItem[] = [
  // ── Trap 01-05: Limit Concept & Foundations ──
  {
    id: 'trap-01',
    trap: 'Confusing the function value f(a) with the limit lim_{x -> a} f(x).',
    whyWrong: 'The limit inspects behavior in a punctured neighborhood of a, completely ignoring the point x = a itself. f(a) can be undefined or displaced while the limit is perfectly finite.',
    correction: 'Always distinguish between the point value f(a) and the limit L.',
    latex: 'f(a) \\text{ undefined} \\centernot\\implies \\lim_{x \\to a} f(x) \\text{ DNE}',
  },
  {
    id: 'trap-02',
    trap: 'Claiming a limit exists when LHL and RHL are both infinite (+infinity).',
    whyWrong: 'Infinity is not a real number. If LHL = RHL = +infinity, the limit is described as "diverging to infinity", but in standard real analysis the limit DOES NOT EXIST in R.',
    correction: 'A limit exists in R if and only if LHL = RHL = L where L is a finite real number.',
  },
  {
    id: 'trap-03',
    trap: 'Splitting lim [f(x) + g(x)] into lim f + lim g when individual limits are infinite.',
    whyWrong: 'Limit laws apply ONLY when both individual limits are finite real numbers. (\\infty - \\infty) is indeterminate.',
    correction: 'Combine terms into a single expression before taking limits.',
    latex: '\\lim (f + g) = \\lim f + \\lim g \\quad (\\text{valid only when } \\lim f, \\lim g \\in \\mathbb{R})',
  },
  {
    id: 'trap-04',
    trap: 'Assuming f(x) < g(x) strictly implies lim f(x) < lim g(x).',
    whyWrong: 'Limits preserve weak inequalities, never strict ones. For example, 1/x^2 > 0 for all x != 0, but lim_{x -> infty} 1/x^2 = 0.',
    correction: 'f(x) < g(x) implies strictly lim f(x) <= lim g(x).',
  },
  {
    id: 'trap-05',
    trap: 'Applying L\'Hôpital\'s rule when the form is NOT 0/0 or \\infty/\\infty.',
    whyWrong: 'L\'Hôpital\'s rule applies exclusively to 0/0 and \\infty/\\infty. Applying it to finite forms yields completely false values.',
    correction: 'Always verify numerator -> 0 and denominator -> 0 (or both -> \\infty) before differentiating.',
  },

  // ── Trap 06-10: One-Sided Limits & Floor / Modulus ──
  {
    id: 'trap-06',
    trap: 'Canceling |x - a| / (x - a) as 1 without checking sign.',
    whyWrong: '|x - a| = -(x - a) for x < a, making the quotient -1 from the left and +1 from the right.',
    correction: 'Always split into LHL (x = a - h) and RHL (x = a + h).',
    latex: '\\frac{|x - a|}{x - a} = \\begin{cases} -1, & x < a \\\\ +1, & x > a \\end{cases}',
  },
  {
    id: 'trap-07',
    trap: 'Evaluating lim_{x -> 2^-} [x] as [2] = 2.',
    whyWrong: 'As x -> 2^-, x is slightly less than 2 (e.g. 1.999), so [x] = 1, NOT 2.',
    correction: 'At integers: lim_{x -> n^-} [x] = n - 1, and lim_{x -> n^+} [x] = n.',
    latex: '\\lim_{x \\to n^-} \\lfloor x \\rfloor = n - 1',
  },
  {
    id: 'trap-08',
    trap: 'Evaluating lim_{x -> 0} [sin x / x] as [1] = 1.',
    whyWrong: 'For all x != 0 near 0, sin x < x, which means sin x / x < 1 (e.g. 0.999...). The greatest integer [0.999...] = 0!',
    correction: '\\lim_{x \\to 0} \\lfloor \\sin x / x \\rfloor = 0, \\quad \\text{whereas} \\quad \\lim_{x \\to 0} \\lfloor \\tan x / x \\rfloor = 1',
  },
  {
    id: 'trap-09',
    trap: 'Assuming {x} is continuous at integers.',
    whyWrong: 'Fractional part {x} = x - [x] drops abruptly from 1 to 0 at every integer n, creating a jump discontinuity.',
    correction: 'lim_{x -> n^-} {x} = 1, while lim_{x -> n^+} {x} = 0.',
  },
  {
    id: 'trap-10',
    trap: 'Neglecting one-sided limits at domain boundaries.',
    whyWrong: 'At domain boundaries (e.g. x = 0 for \\sqrt{x}), only the one-sided limit from inside the domain is considered.',
    correction: 'lim_{x -> 0^+} \\sqrt{x} = 0 is fully valid; two-sided limit is not required at boundary points.',
  },

  // ── Trap 11-15: Algebraic & Infinity Limits ──
  {
    id: 'trap-11',
    trap: 'Writing \\sqrt{x^2} = x when x -> -\\infty.',
    whyWrong: 'For negative x, \\sqrt{x^2} = |x| = -x. Writing +x flips the sign of the entire limit.',
    correction: 'Always substitute \\sqrt{x^2} = -x when x -> -\\infty.',
    latex: 'x \\to -\\infty \\implies \\sqrt{x^2} = -x',
  },
  {
    id: 'trap-12',
    trap: 'Evaluating \\lim_{x -> \\infty} (\\sqrt{x^2 + x} - x) as \\infty - \\infty = 0.',
    whyWrong: '\\infty - \\infty is indeterminate. Multiplying by the conjugate reveals the true limit is 1/2.',
    correction: '\\sqrt{x^2 + x} - x = \\frac{x}{\\sqrt{x^2 + x} + x} \\to \\frac{1}{1 + 1} = \\frac{1}{2}.',
    latex: '\\lim_{x \\to \\infty} (\\sqrt{x^2 + ax} - x) = \\frac{a}{2}',
  },
  {
    id: 'trap-13',
    trap: 'Writing the exponent of (x^n - a^n)/(x - a) as n a^n.',
    whyWrong: 'The exponent is n - 1, NOT n.',
    correction: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}.',
  },
  {
    id: 'trap-14',
    trap: 'Assuming a rational function can have jump discontinuities.',
    whyWrong: 'Rational functions P(x)/Q(x) are ratios of polynomials. Their only possible discontinuities are removable holes (if P and Q share a root) or vertical asymptotes (if Q = 0 and P != 0).',
    correction: 'Rational functions NEVER have jump or oscillatory discontinuities.',
  },
  {
    id: 'trap-15',
    trap: 'Canceling factors before determining the domain of a function.',
    whyWrong: 'f(x) = (x^2 - 1)/(x - 1) has domain R \\ {1}. Simplifying to x + 1 does NOT restore x = 1 to the domain.',
    correction: 'Domain is fixed by the original expression before simplification.',
  },

  // ── Trap 16-20: Trigonometric Limits ──
  {
    id: 'trap-16',
    trap: 'Evaluating lim_{x -> 0} (sin x^deg / x) as 1.',
    whyWrong: 'All calculus limits require radians. In degrees, x^deg = \\pi x / 180 radians.',
    correction: 'The limit is \\pi / 180.',
    latex: '\\lim_{x \\to 0} \\frac{\\sin x^\\circ}{x} = \\frac{\\pi}{180}',
  },
  {
    id: 'trap-17',
    trap: 'Dividing (1 - cos x) by x instead of x^2.',
    whyWrong: '1 - cos x = 2 sin^2(x/2), which is second-order (quadratic). Divided by x gives 0; divided by x^2 gives 1/2.',
    correction: '\\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}.',
  },
  {
    id: 'trap-18',
    trap: 'Applying sin(x)/x -> 1 when x approaches infinity.',
    whyWrong: 'sin(x)/x -> 1 holds strictly as x -> 0. As x -> infty, sin(x) is bounded in [-1, 1] while x -> infty, so the limit is 0!',
    correction: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\text{but} \\quad \\lim_{x \\to \\infty} \\frac{\\sin x}{x} = 0',
  },
  {
    id: 'trap-19',
    trap: 'Forgetting to scale the argument in sin(kx)/x.',
    whyWrong: 'The argument of sine must match the denominator exactly: sin(kx)/x = k * [sin(kx)/(kx)] -> k * 1 = k.',
    correction: '\\lim_{x \\to 0} \\frac{\\sin(kx)}{x} = k',
  },
  {
    id: 'trap-20',
    trap: 'Assuming lim_{x -> 0} sin(1/x) = 0.',
    whyWrong: 'As x -> 0, 1/x -> infty, so sin(1/x) oscillates infinitely between -1 and +1 without settling. The limit DOES NOT EXIST.',
    correction: 'lim_{x -> 0} sin(1/x) DNE, but lim_{x -> 0} x sin(1/x) = 0 by Squeeze Theorem.',
  },

  // ── Trap 21-25: Exponential, Logarithmic & 1^\\infty ──
  {
    id: 'trap-21',
    trap: 'Claiming 1^\\infty is always equal to 1.',
    whyWrong: '1^\\infty is indeterminate. For example, (1 + 1/n)^n -> e approx 2.718.',
    correction: 'Use the master reduction: lim f^g = e^{lim g(f - 1)}.',
  },
  {
    id: 'trap-22',
    trap: 'Applying e^{lim g(f - 1)} when base f does not approach 1.',
    whyWrong: 'If base approaches 2, 2^\\infty is simply \\infty. The formula is valid strictly for 1^\\infty.',
    correction: 'Check that lim f(x) = 1 before invoking e^{lim g(f - 1)}.',
  },
  {
    id: 'trap-23',
    trap: 'Evaluating lim_{x -> 0} (a^x - 1)/x as 1.',
    whyWrong: 'The limit is 1 ONLY when the base is e. For arbitrary base a > 0, the limit is ln a.',
    correction: '\\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a',
  },
  {
    id: 'trap-24',
    trap: 'Forgetting to exponentiate back when solving limits using logarithms.',
    whyWrong: 'Setting y = f^g and finding lim ln y = L gives ln y -> L, which means the original limit is e^L, not L.',
    correction: '\\text{Original limit} = e^L',
  },
  {
    id: 'trap-25',
    trap: 'Evaluating lim_{x -> 0} (ln x / x).',
    whyWrong: 'ln x is undefined for x <= 0! Only the right-hand limit as x -> 0^+ is meaningful, and lim_{x -> 0^+} ln x = -\\infty.',
    correction: 'Domain of natural logarithm is strictly (0, \\infty).',
  },

  // ── Trap 26-30: Continuity & Differentiability Traps ──
  {
    id: 'trap-26',
    trap: 'Confusing continuity with differentiability.',
    whyWrong: 'Continuity means no breaks in the curve. Differentiability means smoothness (no sharp corners). |x| is continuous at 0, but NOT differentiable.',
    correction: 'Differentiability => Continuity, but Continuity DOES NOT imply Differentiability.',
  },
  {
    id: 'trap-27',
    trap: 'Assuming |f(x)| continuous implies f(x) is continuous.',
    whyWrong: 'If f(x) jumps between -1 and +1, |f(x)| = 1 is constant and continuous, while f(x) has jump discontinuities.',
    correction: 'f continuous => |f| continuous. The converse is false.',
  },
  {
    id: 'trap-28',
    trap: 'Claiming a jump discontinuity can be repaired by redefining f(a).',
    whyWrong: 'In a jump discontinuity, LHL != RHL. No single point value can connect two branches approaching different heights.',
    correction: 'Only removable discontinuities can be repaired by redefining f(a).',
  },
  {
    id: 'trap-29',
    trap: 'Assuming sum of two discontinuous functions must be discontinuous.',
    whyWrong: 'The discontinuities can cancel out perfectly. For example, f(x) = [x] and g(x) = -[x] are discontinuous at all integers, but f + g = 0 is everywhere continuous!',
    correction: 'Discontinuous + Discontinuous CAN BE Continuous.',
  },
  {
    id: 'trap-30',
    trap: 'Assuming product of two discontinuous functions must be discontinuous.',
    whyWrong: 'f(x) = sgn(x) is discontinuous at 0, yet [sgn(x)]^2 = 1 for all x != 0.',
    correction: 'Test the combined function directly rather than assuming continuity rules in reverse.',
  },

  // ── Trap 31-36: IVT & Parameter Traps ──
  {
    id: 'trap-31',
    trap: 'Applying Intermediate Value Theorem without verifying continuity on [a, b].',
    whyWrong: 'f(x) = 1/x has f(-1) = -1 < 0 and f(1) = 1 > 0, but 1/x = 0 has NO root because f is discontinuous at 0.',
    correction: 'IVT requires unbroken continuity throughout the entire closed interval [a, b].',
  },
  {
    id: 'trap-32',
    trap: 'Assuming IVT guarantees uniqueness of the root.',
    whyWrong: 'IVT proves AT LEAST ONE root exists. A function like sin x crosses 0 infinitely many times.',
    correction: 'Uniqueness requires strict monotonicity (f\'(x) > 0 or f\'(x) < 0).',
  },
  {
    id: 'trap-33',
    trap: 'Solving continuity parameters by only checking LHL = RHL without checking f(c).',
    whyWrong: 'If f(c) is assigned an arbitrary third value, LHL = RHL only gives a removable hole, leaving the function discontinuous at c.',
    correction: 'Always enforce LHL = RHL = f(c).',
  },
  {
    id: 'trap-34',
    trap: 'Equating limits at two junction points independently without cross-consistency.',
    whyWrong: 'In 3-piece functions with parameters a and b, both junction equations must be solved as a simultaneous 2x2 linear system.',
    correction: 'Solve the system of equations simultaneously.',
  },
  {
    id: 'trap-35',
    trap: 'Assuming every bounded function on [a, b] attains its maximum and minimum.',
    whyWrong: 'Only CONTINUOUS functions on closed bounded intervals are guaranteed to attain their extrema (Weierstrass EVT).',
    correction: 'Discontinuous functions can approach an upper bound without ever reaching it.',
  },
  {
    id: 'trap-36',
    trap: 'Assuming 0^0 is always 1 in calculus.',
    whyWrong: '0^0 is an indeterminate form. Depending on the functions, lim f^g can evaluate to any non-negative number.',
    correction: 'Always convert to e^{lim g ln f} and evaluate analytically.',
  },
];

export const RAPID_RECALL_CHECKLIST: string[] = [
  'lim_{x -> a} f(x) = L depends strictly on surrounding points, NEVER on f(a)',
  'Two-sided limit exists <=> LHL = RHL = L (finite real number)',
  'At integers: lim_{x -> n^-} [x] = n - 1, and lim_{x -> n^+} [x] = n',
  'lim_{x -> 0} [sin x / x] = 0 (floor trap!), lim_{x -> 0} [tan x / x] = 1',
  'Squeeze Theorem: g <= f <= h and lim g = lim h = L => lim f = L',
  'lim [vanishing * bounded] = 0 (e.g. x * sin(1/x) -> 0 as x -> 0)',
  'lim_{x -> a} (x^n - a^n)/(x - a) = n a^{n-1}',
  'lim_{x -> a} (x^m - a^m)/(x^n - a^n) = (m/n) a^{m-n}',
  'As x -> -infinity: sqrt(x^2) = |x| = -x (watch negative sign!)',
  'lim_{x -> 0} sin(x)/x = 1 (strictly in radians; in degrees: pi/180)',
  'lim_{x -> 0} (1 - cos x)/x^2 = 1/2',
  'lim_{x -> 0} [cos(ax) - cos(bx)] / x^2 = (b^2 - a^2) / 2',
  '1^infinity master formula: lim f^g = e^{lim g(f - 1)}',
  'lim_{x -> 0} (cos x)^{1/x^2} = e^{-1/2} = 1/sqrt(e)',
  'lim_{x -> 0} (a^x - 1)/x = ln a, lim_{x -> 0} ln(1 + x)/x = 1',
  'lim_{x -> 0} (arcsin x)/x = 1, lim_{x -> 0} (arctan x)/x = 1',
  'Growth order at infinity: ln x << x^p << e^x << x! << x^x',
  'Continuity at a: LHL = RHL = f(a) (finite real number)',
  'Sharp corners (like |x|) ARE continuous (differentiability fails, not continuity)',
  'IVT: f in C[a, b] => attains all intermediate values between f(a) and f(b)',
  'Bolzano: f(a)*f(b) < 0 with continuity => at least one root in (a, b)',
  'Every odd-degree polynomial has at least one real root in R',
  'Removable discontinuity: limit exists, f(a) != limit (REPAIRABLE)',
  'Jump discontinuity: LHL != RHL, both finite (IRREPARABLE by single point)',
  'Rational functions have ONLY removable holes or vertical asymptotes (no jumps)',
  'f continuous => |f| continuous (converse is FALSE)',
  'Discontinuous + Discontinuous can produce a continuous sum',
  'Parameter solving: enforce LHL = RHL = f(c) at every piecewise junction',
];

export const HIGH_YIELD_IAT_PATTERNS = [
  {
    title: 'Pattern 1: 1^\\infty Power Indeterminate Reduction',
    description: 'Evaluating limits of the form [f(x)]^{g(x)} where f(x) -> 1 and g(x) -> \\infty.',
    technique: 'Direct conversion via master formula e^{\\lim g(x)[f(x) - 1]}.',
    formula: '\\lim [f(x)]^{g(x)} = e^{\\lim g(x)[f(x) - 1]}',
    frequency: 'Extremely high yield: tested in almost every IISER IAT / JEE paper.',
  },
  {
    title: 'Pattern 2: Piecewise Parameter System Continuity',
    description: 'Finding coefficients a and b such that a 3-piece function is continuous across two boundary points.',
    technique: 'Set LHL = RHL at each junction point to generate a 2x2 solvable linear system.',
    formula: '\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)',
    frequency: 'Standard 4-mark algebraic continuity question.',
  },
  {
    title: 'Pattern 3: Squeeze Theorem with Oscillatory Terms',
    description: 'Limits of x^n sin(1/x) or x^n [1/x] as x -> 0 or x -> \\infty.',
    technique: 'Bound the oscillating or floor component between integers, then multiply by x^n.',
    formula: '-x^n \\le x^n \\sin(1/x) \\le x^n \\implies \\text{limit is } 0',
    frequency: 'Frequently tested in conceptual and multi-correct formats.',
  },
  {
    title: 'Pattern 4: Trigonometric Small-Angle Asymptotics',
    description: 'Rapid evaluation of complex trigonometric ratios without multi-step expansion.',
    technique: 'Substitute sin kx ~ kx, tan kx ~ kx, and 1 - cos kx ~ k^2 x^2 / 2.',
    formula: '1 - \\cos(kx) \\sim \\frac{k^2 x^2}{2}, \\quad \\sin(kx) \\sim kx',
    frequency: 'Saves 2-3 minutes per question compared to standard expansion.',
  },
];
