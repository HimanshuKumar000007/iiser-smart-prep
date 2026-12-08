import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── Module 01: First Principles & Definition of the Derivative ───────────
  {
    id: 'diff-mod-01',
    number: 1,
    title: 'Introduction to Derivatives and First Principles',
    shortTitle: 'First Principles',
    priority: 'Very High',
    category: 'Part A · Foundations',
    estimatedMinutes: 12,
    conceptSnapshot:
      'The derivative f\'(x₀) measures the instantaneous rate of change of f at x₀ and equals the limiting slope of the secant chord joining (x₀, f(x₀)) and (x₀ + h, f(x₀ + h)) as h → 0. First principles connects difference-quotient limits directly to tangent geometry and functional-equation derivative problems frequently asked in IISER IAT.',
    definitions: [
      {
        term: 'Derivative at a Point (h-Form)',
        symbol: String.raw`f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}`,
        definition:
          'Finite two-sided limit of the Newton difference quotient as increment h approaches zero from both positive and negative sides.',
        condition: String.raw`\text{Limit exists and is finite in } \mathbb{R}`,
      },
      {
        term: 'Alternative Variable Form (t-Form)',
        symbol: String.raw`f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}`,
        definition:
          'Equivalent secant-slope formulation obtained by substituting x = a + h; directly converts calculus limits into f\'(a).',
      },
      {
        term: 'Average vs Instantaneous Rate',
        symbol: String.raw`m_{\text{sec}} = \frac{\Delta y}{\Delta x} \xrightarrow{\Delta x \to 0} \frac{dy}{dx}`,
        definition:
          'Average rate over [a, a + h] converges to instantaneous rate dy/dx at x = a when the limit exists finitely.',
      },
      {
        term: 'Symmetric Difference Quotient (Caution)',
        symbol: String.raw`\lim_{h \to 0} \frac{f(a+h) - f(a-h)}{2h}`,
        definition:
          'Equals f\'(a) whenever f is differentiable at a, but CAN exist finitely even when f is non-differentiable or discontinuous (e.g. |x| at 0 gives 0)!',
      },
    ],
    formulas: [
      {
        id: 'diff-first-principles',
        title: 'Ab-Initio First-Principles Formula',
        latex: String.raw`f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} = \lim_{t \to x} \frac{f(t) - f(x)}{t - x}`,
        meaning: 'Defines the derivative function f\'(x) wherever the finite limit exists.',
        commonMistake: 'Evaluating at h = 0 directly (always 0/0) instead of canceling h algebraically first.',
      },
      {
        id: 'diff-limit-to-deriv',
        title: 'General Difference-Quotient Reduction',
        latex: String.raw`\lim_{h \to 0} \frac{f(a + ph) - f(a + qh)}{h} = (p - q) f'(a)`,
        condition: String.raw`f \text{ differentiable at } x = a`,
        meaning: 'Instant conversion of shifted difference quotients into multiples of f\'(a).',
        commonMistake: 'Applying this formula when f is not differentiable at a (e.g. f(x) = |x| at a = 0).',
      },
      {
        id: 'diff-linear-approx-def',
        title: 'First-Order Incremental Expansion',
        latex: String.raw`f(a + h) = f(a) + h f'(a) + o(h) \quad (h \to 0)`,
        meaning: 'Locally near a differentiable point, f behaves like its tangent line plus a super-linear error smaller than |h|.',
      },
    ],
    visualKey: 'secant-tangent-limit-lab',
    visualCaption:
      'Drag step offset h toward 0 from both sides to observe the secant chord converging onto the true tangent line and chord-slope error vanishing.',
    propertiesAndPatterns: [
      'Differentiation is a local operator: f\'(a) depends exclusively on values of f in an open neighborhood of a.',
      'Any limit of the form lim_{x -> a} [x f(a) - a f(x)] / (x - a) simplifies via adding/subtracting a f(a) to f(a) - a f\'(a).',
      'If f satisfies a functional equation like f(x + y) = f(x) + f(y) + kxy, computing [f(x + h) - f(x)]/h via the identity immediately gives f\'(x) without guessing the function.',
      'For even differentiable functions, f(-x) = f(x) ⇒ f\'(-x) = -f\'(x) (odd); for odd differentiable functions, f\' is even.',
    ],
    shortcuts: [
      {
        title: 'Symmetric / Shifted Quotient Shortcut',
        technique:
          'When f is known to be differentiable at a, replace (f(a+ph) - f(a+qh))/rh immediately by [(p - q)/r] · f\'(a).',
        latex: String.raw`\lim_{h \to 0} \frac{f(a+ph) - f(a+qh)}{rh} = \frac{p - q}{r} f'(a)`,
      },
      {
        title: 'Functional-Equation Derivative at Zero Trick',
        technique:
          'For additive/multiplicative equations like f(x+y) = f(x)f(y), set y = h → 0 in [f(x+h)-f(x)]/h to express f\'(x) directly in terms of f(x) and f\'(0).',
        latex: String.raw`f(x+y) = f(x)f(y) \implies f'(x) = f(x) f'(0)`,
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate lim_{x → 2} [2 f(x) - x f(2)] / (x - 2) given f(2) = 5 and f\'(2) = 3.',
        steps: [
          'Rewrite numerator by subtracting and adding 2f(2): 2f(x) - 2f(2) + 2f(2) - xf(2).',
          'Group into 2[f(x) - f(2)] - f(2)(x - 2).',
          'Divide by (x - 2): 2·[f(x) - f(2)]/(x - 2) - f(2).',
          'Take limit as x → 2: 2f\'(2) - f(2) = 2(3) - 5 = 1.',
        ],
        takeaway: 'Adding and subtracting the mixed cross-term 2f(2) cleanly isolates the definition of f\'(2).',
      },
      {
        prompt: 'Using first principles, find f\'(x) for f(x) = √(x + 1) on x > -1.',
        steps: [
          'Difference quotient: [√(x + h + 1) - √(x + 1)] / h.',
          'Multiply numerator and denominator by conjugate √(x + h + 1) + √(x + 1).',
          'Simplify numerator: (x + h + 1) - (x + 1) = h, canceling the denominator h ≠ 0.',
          'As h → 0: f\'(x) = 1 / [2√(x + 1)].',
        ],
        takeaway: 'Radical first-principles limits always rely on conjugate rationalization to cancel h.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m01-symm',
        trap: 'Assuming lim_{h→0} [f(a+h) - f(a-h)]/(2h) exists implies f is differentiable at a.',
        whyWrong: 'For f(x) = |x| at a = 0, (|h| - |-h|)/(2h) = 0 for every h ≠ 0, even though |x| is not differentiable at 0.',
        correction: 'Always verify LHD and RHD separately using [f(a+h) - f(a)]/h before claiming differentiability.',
        latex: String.raw`\lim_{h \to 0} \frac{|0+h| - |0-h|}{2h} = 0, \quad \text{but } f'(0) \text{ DNE}`,
      },
      {
        id: 'diff-trap-m01-deg',
        trap: 'Writing d/dx(sin x°) = cos x°.',
        whyWrong: 'The limit lim_{h→0} (sin h)/h = 1 holds ONLY in radians. Degrees introduce a π/180 chain factor.',
        correction: 'Convert x° = πx/180 radians first: d/dx(sin x°) = (π/180) cos x°.',
      },
    ],
    rapidRecall: [
      'f\'(a) = lim_{h→0} [f(a+h) - f(a)]/h = lim_{x→a} [f(x) - f(a)]/(x - a)',
      'Symmetric quotient existence does NOT guarantee differentiability',
      'If f differentiable at a: lim_{h→0} [f(a+ph)-f(a+qh)]/h = (p - q)f\'(a)',
      'Even differentiable f ⇒ f\' is odd; Odd differentiable f ⇒ f\' is even',
    ],
  },

  // ── Module 02: Geometrical Interpretation & Differentiability ────────────
  {
    id: 'diff-mod-02',
    number: 2,
    title: 'Geometrical Interpretation and Differentiability',
    shortTitle: 'Differentiability',
    priority: 'Very High',
    category: 'Part A · Foundations',
    estimatedMinutes: 13,
    conceptSnapshot:
      'A function f is differentiable at x = a iff both one-sided derivatives LHD = f\'(a⁻) and RHD = f\'(a⁺) exist finitely and match. Differentiability implies continuity, whereas a continuous curve still fails differentiability at sharp corners, inward cusps, or vertical tangents. Counting non-differentiable points of |f(x)|, f(|x|), and piecewise joints is an annual IISER IAT staple.',
    definitions: [
      {
        term: 'Left-Hand Derivative (LHD)',
        symbol: String.raw`f'(a^-) = \lim_{h \to 0^+} \frac{f(a - h) - f(a)}{-h}`,
        definition: 'Limiting slope of secants approaching (a, f(a)) strictly from x < a.',
      },
      {
        term: 'Right-Hand Derivative (RHD)',
        symbol: String.raw`f'(a^+) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}`,
        definition: 'Limiting slope of secants approaching (a, f(a)) strictly from x > a.',
      },
      {
        term: 'Differentiability Criterion',
        symbol: String.raw`f'(a^-) = f'(a^+) = L \in \mathbb{R}`,
        definition:
          'Requires continuity at a plus equal, finite left and right tangent slopes (geometrically: a unique non-vertical tangent).',
      },
      {
        term: 'Local Linearity',
        definition:
          'Zooming infinitely close to a differentiable point (a, f(a)) flattens the curve into a single straight line of slope f\'(a).',
      },
    ],
    formulas: [
      {
        id: 'diff-impl-cont',
        title: 'Differentiability Implies Continuity',
        latex: String.raw`f \text{ differentiable at } a \implies f \text{ continuous at } a \quad (\text{Contrapositive: Discontinuous} \implies \text{Non-diff})`,
        meaning: 'No broken/jump/removable curve can possess a finite derivative at the break.',
        commonMistake: 'Reversing the arrow: continuity at a does NOT imply differentiability (e.g. |x| at 0).',
      },
      {
        id: 'diff-abs-root-rule',
        title: 'Differentiability of |f(x)| at Simple vs Repeated Roots',
        latex: String.raw`f(a) = 0 \implies |f(x)| \text{ is } \begin{cases} \text{non-diff at } a & \text{if } f'(a) \neq 0 \\ \text{diff at } a \text{ (with deriv } 0) & \text{if } f \in C^1 \text{ and } f'(a) = 0 \end{cases}`,
        meaning: 'Simple x-axis crossings fold into V-corners when reflected upward; tangential roots (multiplicity ≥ 2) stay smooth!',
      },
      {
        id: 'diff-product-smoothing',
        title: 'Smoothing of Non-Differentiable Factors',
        latex: String.raw`g(a) = 0, \; g \text{ diff at } a, \; h \text{ cont at } a \implies (g \cdot h)'(a) = g'(a)h(a)`,
        meaning: 'If g has a zero at a corner/oscillation where h is continuous (or even merely bounded near a with g(a)=g\'(a)=0), the product becomes differentiable!',
      },
    ],
    visualKey: 'differentiability-corner-cusp-lab',
    visualCaption:
      'Switch between Corner |x|, Cusp x^(2/3), Vertical Tangent x^(1/3), and Smooth x²; zoom up to 16x to witness local linearity vs persistent corners.',
    propertiesAndPatterns: [
      'Sum/Difference Algebra: Diff + Diff = Diff; Diff + Non-Diff = Non-Diff ALWAYS; Non-Diff + Non-Diff CAN be Diff (e.g. |x| + (-|x|) = 0).',
      'Product Algebra: Diff × Non-Diff CAN be Diff if the differentiable factor vanishes at the bad point (e.g. x|x| is differentiable at 0 with derivative 0).',
      'Never compute LHD/RHD by substituting x = a into piecewise formulas for f\'(x) without checking continuity at a first! (Counterexample: a jump discontinuity with identical slopes on both sides.)',
      'Vertical tangent (e.g. x^(1/3) at 0) means a tangent line x = 0 exists geometrically, yet the function is NOT differentiable at 0 because slope = +∞ ∉ ℝ.',
    ],
    comparisonTables: [
      {
        title: 'Four Geometric Modes of Derivative Behavior at Continuous Points',
        headers: ['Feature at x = a', 'LHD vs RHD', 'Continuity', 'Differentiable?', 'Canonical Curve'],
        rows: [
          {
            cells: ['Smooth Point', "f'(a^-) = f'(a^+) \\in \\mathbb{R}", 'Yes', 'YES', 'f(x) = x^2 \\text{ at } 0'],
            isLatexCell: [false, true, false, false, true],
          },
          {
            cells: ['Sharp Corner', "f'(a^-) \\neq f'(a^+), \\text{ both finite}", 'Yes', 'NO', 'f(x) = |x| \\text{ at } 0'],
            isLatexCell: [false, true, false, false, true],
          },
          {
            cells: ['Inward Cusp', "f'(a^-) \\to \\mp\\infty, \\; f'(a^+) \\to \\pm\\infty", 'Yes', 'NO', 'f(x) = x^{2/3} \\text{ at } 0'],
            isLatexCell: [false, true, false, false, true],
          },
          {
            cells: ['Vertical Tangent', "f'(a^-) = f'(a^+) = \\pm\\infty", 'Yes', 'NO', 'f(x) = x^{1/3} \\text{ at } 0'],
            isLatexCell: [false, true, false, false, true],
          },
        ],
      },
    ],
    shortcuts: [
      {
        title: '3-Second Non-Diff Counter for |P(x)|',
        technique:
          'To count points where |P(x)| fails differentiability: factor P(x) completely and count ONLY the distinct real roots of odd multiplicity 1 (simple roots). Roots of multiplicity ≥ 2 stay differentiable!',
        latex: String.raw`|(x-1)(x-2)^2(x-3)^3| \implies \text{non-diff ONLY at } x = 1`,
      },
      {
        title: 'Piecewise Continuity-First Shortcut',
        technique:
          'At a junction x = a between g(x) and h(x): step 1 check g(a) = h(a); step 2 ONLY if equal, check g\'(a⁻) = h\'(a⁺). Never skip step 1!',
      },
    ],
    microExamples: [
      {
        prompt: 'Find all points in ℝ where f(x) = |(x - 1)(x - 2)²(x + 3)| is NOT differentiable.',
        steps: [
          'The inner polynomial P(x) = (x - 1)(x - 2)²(x + 3) has roots at x = 1 (mult 1), x = 2 (mult 2), and x = -3 (mult 1).',
          'At x = 1 and x = -3, P crosses the x-axis with P\' ≠ 0, so |P(x)| forms sharp corners.',
          'At x = 2, P(2) = 0 and P\'(2) = 0 (quadratic tangency), so LHD = RHD = 0.',
          'Therefore f is non-differentiable at exactly 2 points: x = -3 and x = 1.',
        ],
        takeaway: 'Repeated roots of multiplicity ≥ 2 in |P(x)| remain smooth and differentiable.',
      },
      {
        prompt: 'Test differentiability of f(x) = x|x| at x = 0.',
        steps: [
          'f(0) = 0. Check LHD: lim_{h→0⁺} [(-h)|-h| - 0]/(-h) = lim_{h→0⁺} (-h²)/(-h) = 0.',
          'Check RHD: lim_{h→0⁺} [(h)|h| - 0]/h = lim_{h→0⁺} h²/h = 0.',
          'Since LHD = RHD = 0 (finite), f(x) = x|x| IS differentiable at 0 with f\'(0) = 0.',
        ],
        takeaway: 'Multiplying |x| by x (which vanishes at 0) smooths out the corner at x = 0.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m02-lhd-limit',
        trap: 'Taking lim_{x→a⁻} f\'(x) and lim_{x→a⁺} f\'(x) without checking continuity at x = a.',
        whyWrong: 'A step function with identical slopes (e.g. f(x) = x for x < 0 and x + 5 for x ≥ 0) has f\'(0⁻) = 1 = f\'(0⁺) yet is discontinuous and non-differentiable at 0.',
        correction: 'Always verify continuity at x = a FIRST, or evaluate the actual difference quotient [f(a+h) - f(a)]/h.',
      },
      {
        id: 'diff-trap-m02-deriv-cont',
        trap: 'Assuming f\'(x) must be continuous wherever f is differentiable.',
        whyWrong: 'f(x) = x² sin(1/x) (with f(0) = 0) is differentiable at 0 with f\'(0) = 0, yet f\'(x) = 2x sin(1/x) - cos(1/x) oscillates violently as x → 0.',
        correction: 'Derivatives satisfy Darboux (intermediate value) property, NOT necessarily continuity!',
        latex: String.raw`f(x)=x^2\sin(1/x) \implies f'(0)=0 \text{ exists, } \lim_{x\to 0}f'(x) \text{ DNE}`,
      },
    ],
    rapidRecall: [
      'Differentiable at a ⇔ continuous at a AND LHD = RHD ∈ ℝ',
      'Differentiable ⇒ Continuous (Converse is FALSE)',
      'Discontinuous ⇒ Non-Differentiable immediately (contrapositive)',
      'Corner (|x|), Cusp (x^(2/3)), Vertical Tangent (x^(1/3)) are continuous, non-diff',
      '|P(x)| fails differentiability ONLY at simple roots of P(x) (multiplicity 1)',
    ],
  },

  // ── Module 03: Basic Rules, Product/Quotient & Algebraic Derivatives ─────
  {
    id: 'diff-mod-03',
    number: 3,
    title: 'Linearity, Product/Quotient Rules & Algebraic Derivatives',
    shortTitle: 'Basic & Algebraic Rules',
    priority: 'Very High',
    category: 'Part A · Differentiation Rules',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Differentiation is linear: derivatives distribute across finite sums, differences, and constant factors while constants vanish. Products and quotients obey the Leibniz and Quotient rules, and all algebraic polynomials, negative powers, and radical expressions follow the universal power rule d/dx(xⁿ) = n xⁿ⁻¹ on their valid real domains.',
    definitions: [
      {
        term: 'Linearity of Differentiation',
        symbol: String.raw`\frac{d}{dx}[\alpha f(x) + \beta g(x)] = \alpha f'(x) + \beta g'(x)`,
        definition: 'Differentiation preserves linear combinations of differentiable functions.',
      },
      {
        term: 'Leibniz Product Operator',
        symbol: String.raw`(uv)' = u'v + uv'`,
        definition: 'First-order rate of change of area u(x)·v(x) after dropping second-order Δu·Δv.',
      },
      {
        term: 'Universal Power Rule',
        symbol: String.raw`\frac{d}{dx}(x^n) = n x^{n-1}`,
        definition: 'Holds for every real exponent n ∈ ℝ wherever xⁿ and xⁿ⁻¹ are finitely defined.',
        condition: String.raw`x > 0 \text{ for general non-integer } n`,
      },
    ],
    formulas: [
      {
        id: 'diff-const-shift',
        title: 'Constant & Vertical Shift Invariance',
        latex: String.raw`\frac{d}{dx}(c) = 0, \qquad \frac{d}{dx}[f(x) + c] = f'(x)`,
        meaning: 'Shifting a graph vertically leaves every tangent slope unchanged.',
      },
      {
        id: 'diff-product-triple',
        title: 'Product & Triple-Product Leibniz Rule',
        latex: String.raw`(uv)' = u'v + uv', \qquad (uvw)' = u'vw + uv'w + uvw'`,
        meaning: 'Each factor takes turns being differentiated while all others stay intact.',
        commonMistake: 'Writing (uv)\' = u\'v\'.',
      },
      {
        id: 'diff-quotient-recip',
        title: 'Quotient Rule & Reciprocal Special Case',
        latex: String.raw`\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{u'v - uv'}{v^2}, \qquad \frac{d}{dx}\left(\frac{1}{v}\right) = -\frac{v'}{v^2}`,
        condition: String.raw`v(x) \neq 0`,
        meaning: 'Top derivative comes first; denominator squares.',
        commonMistake: 'Swapping the numerator to (uv\' - u\'v)/v², flipping the global sign.',
      },
      {
        id: 'diff-sqrt-power',
        title: 'Radical & Negative-Integer Power Forms',
        latex: String.raw`\frac{d}{dx}(\sqrt{x}) = \frac{1}{2\sqrt{x}} \; (x > 0), \qquad \frac{d}{dx}\left(\frac{1}{x^k}\right) = -\frac{k}{x^{k+1}} \; (x \neq 0)`,
        meaning: 'Fast-recall forms derived directly from x^(1/2) and x^(-k).',
      },
    ],
    visualKey: 'product-quotient-rules-lab',
    visualCaption:
      'Watch the expanding rectangle u(x)·v(x) split into u·Δv + v·Δu plus the vanishing corner Δu·Δv, and verify quotient numerator signs via AST.',
    propertiesAndPatterns: [
      'Every polynomial of degree n ≥ 1 has a derivative polynomial of degree n - 1, and its (n + 1)-th derivative vanishes identically.',
      'Always simplify or divide algebraic fractions term-by-term (e.g. (x³ + 2x)/√x = x^(5/2) + 2x^(1/2)) BEFORE differentiating — avoids messy quotient algebra.',
      'For determinants of differentiable functions, d/dx det[R₁; R₂] = det[R₁\'; R₂] + det[R₁; R₂\'] (differentiate one row or column at a time and sum!).',
      'Watch domain shrinkage on fractional powers: √x is continuous at x = 0, but d/dx(√x) = 1/(2√x) excludes x = 0.',
    ],
    shortcuts: [
      {
        title: 'Linear-Fractional Determinant Trick (Moebius Derivative)',
        technique:
          'Never run full quotient rule on (ax + b)/(cx + d): compute the 2×2 determinant ad - bc and divide by (cx + d)².',
        latex: String.raw`\frac{d}{dx}\left(\frac{ax + b}{cx + d}\right) = \frac{ad - bc}{(cx + d)^2}`,
      },
      {
        title: 'Generalized Square-Root Chain Shortcut',
        technique: 'For any differentiable u(x) > 0, differentiate √u immediately as u\'/(2√u).',
        latex: String.raw`\frac{d}{dx}\sqrt{u(x)} = \frac{u'(x)}{2\sqrt{u(x)}}`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find dy/dx for y = (3x - 5)/(2x + 7) in one step.',
        steps: [
          'Identify Moebius coefficients a = 3, b = -5, c = 2, d = 7.',
          'Compute determinant ad - bc = (3)(7) - (-5)(2) = 21 + 10 = 31.',
          'Result: dy/dx = 31 / (2x + 7)².',
        ],
        takeaway: 'The ad - bc determinant shortcut solves linear-fractional derivatives in 3 seconds with zero sign errors.',
      },
      {
        prompt: 'Find d/dx [ (x² + 1) / √x ] for x > 0.',
        steps: [
          'Split fraction first: y = x^(3/2) + x^(-1/2).',
          'Apply power rule term-by-term: y\' = (3/2)x^(1/2) - (1/2)x^(-3/2).',
          'Optional common denominator: (3x² - 1) / (2x^(3/2)).',
        ],
        takeaway: 'Splitting single-term denominators before differentiating beats Quotient Rule on speed and accuracy.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m03-prod',
        trap: 'Differentiating a product as u\'·v\' or a quotient as u\'/v\'.',
        whyWrong: 'Multiplication and division do NOT commute with differentiation.',
        correction: 'Use (uv)\' = u\'v + uv\' and (u/v)\' = (u\'v - uv\')/v².',
      },
      {
        id: 'diff-trap-m03-const-pow',
        trap: 'Writing d/dx(π²) = 2π or d/dx(e²) = 2e.',
        whyWrong: 'π² and e² contain NO variable x; both are pure constants.',
        correction: 'The derivative of ANY constant expression with respect to x is 0.',
        latex: String.raw`\frac{d}{dx}(\pi^2) = 0, \quad \frac{d}{dx}(e^3) = 0`,
      },
    ],
    rapidRecall: [
      'd/dx(c) = 0; vertical shift f(x) + c leaves f\'(x) identical',
      '(uv)\' = u\'v + uv\'; (uvw)\' = u\'vw + uv\'w + uvw\'',
      '(u/v)\' = (u\'v - uv\')/v² (top derivative ALWAYS comes first)',
      'd/dx[(ax+b)/(cx+d)] = (ad - bc)/(cx + d)²',
      'd/dx(√u) = u\'/(2√u) for u > 0; d/dx(1/v) = -v\'/v²',
    ],
  },

  // ── Module 04: Trigonometric, Exponential & Logarithmic Derivatives ──────
  {
    id: 'diff-mod-04',
    number: 4,
    title: 'Derivatives of Trigonometric, Exponential & Log Functions',
    shortTitle: 'Trig, Exp & Log',
    priority: 'Very High',
    category: 'Part A · Standard Functions',
    estimatedMinutes: 13,
    conceptSnapshot:
      'All six trigonometric derivatives follow from lim_{h→0} (sin h)/h = 1 (in radians) and lim_{h→0} (1 - cos h)/h = 0, with every "co-" function carrying a negative sign. Exponential eˣ is the unique non-zero eigenfunction equal to its own derivative, while general aˣ scales by ln a, and logarithmic ln|x| yields 1/x on BOTH sides of zero.',
    definitions: [
      {
        term: 'Natural Base e Characterization',
        symbol: String.raw`\frac{d}{dx}(e^x) = e^x \iff \lim_{h \to 0} \frac{e^h - 1}{h} = 1`,
        definition: 'e is the unique base for which tangent slope at x = 0 equals 1.',
      },
      {
        term: 'Signum-Free Log Derivative',
        symbol: String.raw`\frac{d}{dx}(\ln|x|) = \frac{1}{x} \quad (x \neq 0)`,
        definition: 'For x < 0, ln|x| = ln(-x), whose chain derivative (-1)/(-x) = 1/x matches the x > 0 branch.',
        condition: String.raw`x \in \mathbb{R} \setminus \{0\}`,
      },
    ],
    formulas: [
      {
        id: 'diff-trig-six',
        title: 'All Six Trigonometric Derivatives (Radians)',
        latex: String.raw`(\sin x)' = \cos x, \quad (\cos x)' = -\sin x, \quad (\tan x)' = \sec^2 x, \quad (\cot x)' = -\csc^2 x, \quad (\sec x)' = \sec x \tan x, \quad (\csc x)' = -\csc x \cot x`,
        condition: String.raw`x \text{ in radians; } \cos x \neq 0 \text{ for } \tan/\sec, \; \sin x \neq 0 \text{ for } \cot/\csc`,
        meaning: 'All three co-functions (cos, cot, csc) carry a minus sign.',
        commonMistake: 'Dropping the minus sign on (cos x)\', (cot x)\', or (csc x)\'.',
      },
      {
        id: 'diff-exp-gen',
        title: 'Natural & General Exponential Derivatives',
        latex: String.raw`\frac{d}{dx}(e^x) = e^x, \qquad \frac{d}{dx}(a^x) = a^x \ln a \quad (a > 0)`,
        condition: String.raw`a > 0, \; x \in \mathbb{R}`,
        meaning: 'For 0 < a < 1, ln a < 0 so aˣ decreases everywhere.',
        commonMistake: 'Confusing aˣ (exponential rule: aˣ ln a) with xᵃ (power rule: a xᵃ⁻¹).',
      },
      {
        id: 'diff-log-gen',
        title: 'Natural & Base-a Logarithmic Derivatives',
        latex: String.raw`\frac{d}{dx}(\ln x) = \frac{1}{x} \; (x > 0), \qquad \frac{d}{dx}(\log_a |x|) = \frac{1}{x \ln a} \; (x \neq 0, \; a > 0, a \neq 1)`,
        meaning: 'Change of base logₐ x = (ln x)/(ln a) pulls 1/(ln a) out as a constant.',
        commonMistake: 'Multiplying by ln a instead of dividing by ln a in d/dx(logₐ x).',
      },
    ],
    visualKey: 'standard-functions-deriv-lab',
    visualCaption:
      'Slide probe x₀ to align tangent slope on f(x) with the exact height f\'(x₀) below across xⁿ, aˣ, ln|x|, sin x, cos x, and tan x.',
    propertiesAndPatterns: [
      'Cyclic Order-4 Symmetry: 4th derivative of sin x or cos x returns to the original function: dⁿ/dxⁿ(sin x) = sin(x + nπ/2).',
      'Always simplify log products, quotients, and powers using log(AB) = log A + log B and log(Aᵏ) = k log A BEFORE differentiating.',
      'For logarithms with variable base log_{g(x)} f(x), ALWAYS rewrite as ln(f(x)) / ln(g(x)) first, then apply Quotient Rule.',
      'Note carefully: d/dx(ln|kx|) = 1/x (the constant k disappears because ln|kx| = ln|k| + ln|x|).',
    ],
    comparisonTables: [
      {
        title: 'Power vs Exponential vs Variable-Base Taxonomy',
        headers: ['Type', 'Structure', 'Derivative Rule', 'Example'],
        rows: [
          {
            cells: ['Power Function', 'x^a \\; (\\text{var base, const exp})', 'a x^{a-1}', '\\frac{d}{dx}(x^e) = e x^{e-1}'],
            isLatexCell: [false, true, true, true],
          },
          {
            cells: ['Exponential', 'a^x \\; (\\text{const base, var exp})', 'a^x \\ln a', '\\frac{d}{dx}(e^x) = e^x, \\; (2^x)\' = 2^x \\ln 2'],
            isLatexCell: [false, true, true, true],
          },
          {
            cells: ['Pure Constant', 'a^b \\; (\\text{both constant})', '0', '\\frac{d}{dx}(e^{\\pi}) = 0'],
            isLatexCell: [false, true, true, true],
          },
          {
            cells: ['Power-Exponential', 'u(x)^{v(x)} \\; (\\text{both vary})', "u^v [v' \\ln u + v u'/u]", '(x^x)\' = x^x(1 + \\ln x)'],
            isLatexCell: [false, true, true, true],
          },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Log-Simplification Before Differentiating',
        technique:
          'Never chain-rule ln( (eˣ √(x+1)) / (x²+3)⁵ ) directly! Expand it to x + ½ ln(x+1) - 5 ln(x²+3) first, then differentiate trivially.',
      },
      {
        title: 'Variable-Base Log Instant Formula',
        technique: 'Convert log_{u(x)} v(x) = ln(v) / ln(u) before taking derivatives.',
        latex: String.raw`\frac{d}{dx}\left(\log_x a\right) = \frac{d}{dx}\left(\frac{\ln a}{\ln x}\right) = -\frac{\ln a}{x(\ln x)^2}`,
      },
    ],
    microExamples: [
      {
        prompt: 'Differentiate y = xᵉ + eˣ + eᵉ with respect to x > 0.',
        steps: [
          'First term xᵉ is a power function (constant exponent e): derivative = e · x^(e - 1).',
          'Second term eˣ is an exponential function: derivative = eˣ.',
          'Third term eᵉ is a pure constant: derivative = 0.',
          'Sum: dy/dx = e x^(e - 1) + eˣ.',
        ],
        takeaway: 'Classic IISER IAT contrast: never mix up xᵉ, eˣ, and eᵉ.',
      },
      {
        prompt: 'Find d/dx [ log_{10}(x² + 1) ].',
        steps: [
          'Rewrite base 10 using natural log: y = ln(x² + 1) / ln 10.',
          'Differentiate using chain rule: dy/dx = [1 / ln 10] · [2x / (x² + 1)].',
        ],
        takeaway: 'Base-a logs always divide by ln a, never multiply.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m04-logbase',
        trap: 'Writing d/dx(logₐ x) = (ln a)/x instead of 1/(x ln a).',
        whyWrong: 'logₐ x = (ln x)/(ln a), so the factor ln a sits in the DENOMINATOR.',
        correction: 'Remember: aˣ multiplies by ln a; logₐ x divides by ln a.',
        latex: String.raw`\frac{d}{dx}(\log_a x) = \frac{1}{x \ln a}`,
      },
      {
        id: 'diff-trap-m04-deg',
        trap: 'Forgetting π/180 in d/dx(cos x°) or d/dx(tan x°).',
        whyWrong: 'Degree arguments scale the variable by π/180.',
        correction: 'd/dx(tan x°) = (π/180) sec²(x°).',
      },
    ],
    rapidRecall: [
      '(sin x)\' = cos x, (cos x)\' = -sin x, (tan x)\' = sec²x',
      '(cot x)\' = -csc²x, (sec x)\' = sec x tan x, (csc x)\' = -csc x cot x',
      'd/dx(aˣ) = aˣ ln a; d/dx(xᵃ) = a xᵃ⁻¹; d/dx(aᵇ) = 0',
      'd/dx(ln|x|) = 1/x for ALL x ≠ 0; d/dx(logₐ|x|) = 1/(x ln a)',
      'Always convert log_{u(x)} v(x) = ln(v)/ln(u) before differentiating',
    ],
  },

  // ── Module 05: Inverse Trigonometric Derivatives & Principal Branches ────
  {
    id: 'diff-mod-05',
    number: 5,
    title: 'Derivatives of Inverse Trigonometric Functions',
    shortTitle: 'Inverse Trig',
    priority: 'Very High',
    category: 'Part A · Standard Functions',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Inverse trigonometric derivatives arise by differentiating x = f(y) via dy/dx = 1/(dx/dy) on strict NCERT principal-value branches. Notice that endpoints ±1 are excluded from the differentiability domain of arcsin/arccos/arcsec/arccsc because vertical tangents form there, and arcsec/arccsc REQUIRE |x| in the denominator.',
    definitions: [
      {
        term: 'Inverse Function Derivative Theorem',
        symbol: String.raw`\frac{dy}{dx} = \frac{1}{dx/dy} \quad (dx/dy \neq 0)`,
        definition: 'Slope of an inverse curve across y = x equals the reciprocal of the forward curve slope.',
      },
      {
        term: 'Principal Branch Ranges (NCERT / IISER Standard)',
        symbol: String.raw`\operatorname{arccot} x \in (0, \pi), \; \operatorname{arcsec} x \in [0, \pi]\setminus\{\pi/2\}`,
        definition:
          'arccot x = π/2 - arctan x is strictly decreasing on ℝ; arcsec x uses QI for x ≥ 1 and QII for x ≤ -1.',
      },
    ],
    formulas: [
      {
        id: 'diff-itf-sin-cos',
        title: 'arcsin & arccos Derivatives',
        latex: String.raw`\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}, \qquad \frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1 - x^2}}`,
        condition: String.raw`|x| < 1 \text{ (open interval } (-1, 1) \text{)}`,
        meaning: 'Their sum arcsin x + arccos x = π/2 has derivative 0, confirming opposite signs.',
        commonMistake: 'Including endpoints x = ±1 where denominator vanishes (vertical tangents).',
      },
      {
        id: 'diff-itf-tan-cot',
        title: 'arctan & arccot Derivatives',
        latex: String.raw`\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}, \qquad \frac{d}{dx}(\cot^{-1} x) = -\frac{1}{1 + x^2}`,
        condition: String.raw`x \in \mathbb{R}`,
        meaning: 'Smooth and differentiable everywhere on ℝ without radicals.',
        commonMistake: 'Putting a square root inside 1 + x².',
      },
      {
        id: 'diff-itf-sec-csc',
        title: 'arcsec & arccsc Derivatives (with Mandatory |x|)',
        latex: String.raw`\frac{d}{dx}(\sec^{-1} x) = \frac{1}{|x|\sqrt{x^2 - 1}}, \qquad \frac{d}{dx}(\csc^{-1} x) = -\frac{1}{|x|\sqrt{x^2 - 1}}`,
        condition: String.raw`|x| > 1`,
        meaning: 'Because arcsec x is strictly increasing on both (-∞, -1) and (1, ∞), sec y tan y must be positive, forcing |x|!',
        commonMistake: 'Writing x√(x² - 1) instead of |x|√(x² - 1) — fails on x < -1!',
      },
    ],
    visualKey: 'inverse-trig-principal-deriv-lab',
    visualCaption:
      'Inspect the right-triangle proof and y = x mirror slope reflection across arcsin, arccos, arctan, and arcsec (watch QII x < -1 force |x|!).',
    propertiesAndPatterns: [
      'Complimentary Pair Identities: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, sec⁻¹x + csc⁻¹x = π/2 (for |x| ≥ 1) explain why co-inverse derivatives are exact negatives.',
      'Algebraic Simplification Rule: Before differentiating expressions like tan⁻¹((1 - x)/(1 + x)) or sin⁻¹(2x/(1+x²)), ALWAYS simplify via trigonometric substitution (x = tan θ, x = sin θ, etc.) while carefully tracking the domain interval of θ!',
      'Piecewise Sawtooth Trap: y = sin⁻¹(sin x) is NOT identically x; its derivative is +1 when cos x > 0 and -1 when cos x < 0, and is undefined at odd multiples of π/2 (sharp corners)!',
    ],
    shortcuts: [
      {
        title: 'Tangent-Difference Substitution Shortcut',
        technique:
          'Recognize arctan((a - b)/(1 + ab)) = arctan(a) - arctan(b) immediately to turn messy rational arctan derivatives into trivial sums.',
        latex: String.raw`\frac{d}{dx}\arctan\left(\frac{3x - x^3}{1 - 3x^2}\right) = \frac{d}{dx}(3\arctan x) = \frac{3}{1+x^2} \quad \left(|x| < \frac{1}{\sqrt{3}}\right)`,
      },
      {
        title: 'Square-Root Half-Angle Shortcut',
        technique:
          'Whenever you see √(1 - x²) inside ITF, substitute x = cos θ or sin θ; for √(1 + x²) use x = tan θ; for √(x² - 1) use x = sec θ.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find dy/dx for y = tan⁻¹( (cos x) / (1 + sin x) ) for x ∈ (-π/2, π/2).',
        steps: [
          'Convert cos x = sin(π/2 - x) and sin x = cos(π/2 - x).',
          'Use half-angle formula: sin α / (1 + cos α) = tan(α/2), with α = π/2 - x.',
          'Thus y = tan⁻¹(tan(π/4 - x/2)). Since x ∈ (-π/2, π/2), angle (π/4 - x/2) ∈ (0, π/2) ⊂ (-π/2, π/2).',
          'So y = π/4 - x/2 ⇒ dy/dx = -1/2 (constant!).',
        ],
        takeaway: 'Checking which branch interval (π/4 - x/2) occupies lets you drop tan⁻¹(tan ·) safely.',
      },
      {
        prompt: 'Find dy/dx at x = -2 for y = sec⁻¹(x).',
        steps: [
          'Apply principal-branch formula: y\' = 1 / (|x| √(x² - 1)).',
          'At x = -2: |x| = 2 and √(4 - 1) = √3.',
          'Result: y\'(-2) = +1 / (2√3) > 0 (positive, NOT negative!).',
        ],
        takeaway: 'Never omit the absolute value bars on |x| in the derivative of arcsec or arccsc.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m05-absx',
        trap: 'Writing d/dx(sec⁻¹ x) = 1 / (x √(x² - 1)) without absolute value.',
        whyWrong: 'On (-∞, -1), x is negative, which would falsely make sec⁻¹ x decreasing, contradicting its principal range (π/2, π] where sec θ tan θ > 0.',
        correction: 'Always write |x|√(x² - 1) in the denominator of (sec⁻¹x)\' and (csc⁻¹x)\'.',
        latex: String.raw`\frac{d}{dx}(\sec^{-1} x) = \frac{1}{|x|\sqrt{x^2 - 1}}`,
      },
      {
        id: 'diff-trap-m05-sawtooth',
        trap: 'Differentiating sin⁻¹(sin x) or cos⁻¹(cos x) as identically 1.',
        whyWrong: 'sin⁻¹(sin x) is a triangular wave of slope ±1 depending on which quadrant x lies in!',
        correction: 'Check the sign of cos x for sin⁻¹(sin x): derivative = cos x / |cos x| = sgn(cos x) for x ≠ (2k+1)π/2.',
      },
    ],
    rapidRecall: [
      '(sin⁻¹x)\' = 1/√(1-x²), (cos⁻¹x)\' = -1/√(1-x²) on (-1, 1)',
      '(tan⁻¹x)\' = 1/(1+x²), (cot⁻¹x)\' = -1/(1+x²) on ℝ',
      '(sec⁻¹x)\' = 1/(|x|√(x²-1)), (csc⁻¹x)\' = -1/(|x|√(x²-1)) on |x| > 1',
      'Simplify y = tan⁻¹(...) via trig substitution BEFORE differentiating, tracking branch shifts!',
      'd/dx[sin⁻¹(sin x)] = sgn(cos x) (corners at odd multiples of π/2)',
    ],
  },

  // ── Module 06: Composite Functions & The Chain Rule ──────────────────────
  {
    id: 'diff-mod-06',
    number: 6,
    title: 'Composite Functions and the Chain Rule',
    shortTitle: 'Chain Rule',
    priority: 'Very High',
    category: 'Part A · Core Techniques',
    estimatedMinutes: 13,
    conceptSnapshot:
      'The Chain Rule computes the derivative of nested compositions f(g(h(x))) by differentiating layer-by-layer from the outermost shell inward and multiplying every layer\'s derivative together. It also governs differentiating one function f(x) with respect to another function g(x) and finding derivatives of inverse and modulus composites.',
    definitions: [
      {
        term: 'Two-Layer Chain Rule',
        symbol: String.raw`(f \circ g)'(x) = f'(g(x)) \cdot g'(x)`,
        definition: 'Outer derivative evaluated at the untouched inner argument, times inner derivative.',
        condition: String.raw`g \text{ diff at } x, \; f \text{ diff at } g(x)`,
      },
      {
        term: 'Derivative of f(x) w.r.t. g(x)',
        symbol: String.raw`\frac{df}{dg} = \frac{f'(x)}{g'(x)} \quad (g'(x) \neq 0)`,
        definition: 'Applies chain rule in reverse by treating x as the intermediate parameter.',
      },
    ],
    formulas: [
      {
        id: 'diff-chain-multi',
        title: 'Multi-Layer Nested Chain Rule',
        latex: String.raw`\frac{d}{dx}[f(g(u(x)))] = f'(g(u(x))) \cdot g'(u(x)) \cdot u'(x)`,
        meaning: 'Total scaling rate is the product of all local magnification factors along the pipeline.',
        commonMistake: 'Differentiating inside the argument prematurely: writing (f(g(x)))\' = f\'(g\'(x)) instead of f\'(g(x))·g\'(x)!',
      },
      {
        id: 'diff-chain-abs',
        title: 'Derivative of Composite Modulus |u(x)|',
        latex: String.raw`\frac{d}{dx}|u(x)| = \frac{u(x)}{|u(x)|} \cdot u'(x) = \operatorname{sgn}(u(x)) \cdot u'(x) \quad (u(x) \neq 0)`,
        condition: String.raw`u(x) \neq 0`,
        meaning: 'Avoids messy piecewise case splitting whenever u(x) ≠ 0.',
      },
      {
        id: 'diff-chain-inverse',
        title: 'Inverse Function Derivative via Composition',
        latex: String.raw`f(f^{-1}(x)) = x \implies (f^{-1})'(x) = \frac{1}{f'(f^{-1}(x))}`,
        condition: String.raw`f'(f^{-1}(x)) \neq 0`,
        meaning: 'Computes the slope of f⁻¹ at x = b without ever finding an explicit formula for f⁻¹!',
      },
    ],
    visualKey: 'chain-rule-pipeline-lab',
    visualCaption:
      'Watch input nudge δx pass through x → u(x) → w(u) → y(w), multiplying step-by-step derivatives to match exact AST dy/dx.',
    propertiesAndPatterns: [
      'Peeling-the-Onion Rule: Differentiate the outermost operator while keeping ALL inner expressions frozen, then multiply by the derivative of the next layer inward.',
      'Even if g fails differentiability at x₀ (say a corner), f(g(x)) CAN still be differentiable at x₀ if f\'(g(x₀)) = 0! (Chain rule is sufficient, not necessary.)',
      'Watch powers of trig functions: sin²(3x) means [sin(3x)]², so the outermost layer is (·)², NOT sin(·)! Derivative = 2 sin(3x) · cos(3x) · 3 = 3 sin(6x).',
      'For inverse function slope questions at a number b: solve f(a) = b first, then answer is simply 1 / f\'(a).',
    ],
    shortcuts: [
      {
        title: 'Differentiate f(x) w.r.t. g(x) in 2 Lines',
        technique:
          'Never solve for x in terms of g! Simply differentiate f(x) and g(x) separately w.r.t. x and divide: df/dg = f\'(x) / g\'(x).',
        latex: String.raw`\frac{d(\sin x)}{d(\cos x)} = \frac{\cos x}{-\sin x} = -\cot x`,
      },
      {
        title: 'Inverse Slope Without Inverting',
        technique: 'To find (f⁻¹)\'(b) when f is strictly monotonic: find a such that f(a) = b by inspection, then return 1 / f\'(a).',
      },
    ],
    microExamples: [
      {
        prompt: 'If f(x) = x³ + 2x + 1, find (f⁻¹)\'(4).',
        steps: [
          'Solve f(a) = 4 by inspection: a³ + 2a + 1 = 4 ⇒ a = 1 (since 1 + 2 + 1 = 4).',
          'Compute f\'(x) = 3x² + 2 ⇒ f\'(1) = 3(1) + 2 = 5.',
          'By inverse chain identity: (f⁻¹)\'(4) = 1 / f\'(1) = 1/5.',
        ],
        takeaway: 'Never try to invert a cubic algebraically—use f(f⁻¹(x)) = x and differentiate!',
      },
      {
        prompt: 'Differentiate y = ln(sec x + tan x).',
        steps: [
          'Outer derivative of ln(u) is u\'/u with u = sec x + tan x.',
          'Inner derivative u\' = sec x tan x + sec²x = sec x (tan x + sec x).',
          'Ratio u\'/u = [sec x (sec x + tan x)] / (sec x + tan x) = sec x.',
        ],
        takeaway: 'Common factor cancellation makes ln(sec x + tan x)\' = sec x clean and instant.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m06-trunc',
        trap: 'Writing d/dx [sin³(2x)] = 3 sin²(2x) cos(2x) (forgetting the final factor 2).',
        whyWrong: 'sin³(2x) has THREE nested layers: (·)³, sin(·), and 2x.',
        correction: 'Multiply all three layers: 3 sin²(2x) · cos(2x) · 2 = 6 sin²(2x) cos(2x).',
      },
      {
        id: 'diff-trap-m06-inv-eval',
        trap: 'Writing (f⁻¹)\'(b) = 1 / f\'(b) instead of 1 / f\'(f⁻¹(b)).',
        whyWrong: 'b is an OUTPUT of f (an input of f⁻¹), NOT an input of f!',
        correction: 'Always solve f(a) = b first, then take 1 / f\'(a).',
        latex: String.raw`(f^{-1})'(b) = \frac{1}{f'(a)} \quad \text{where } f(a) = b`,
      },
    ],
    rapidRecall: [
      '[f(g(u(x)))]\' = f\'(g(u(x))) · g\'(u(x)) · u\'(x) (keep inner expressions frozen!)',
      'df/dg = f\'(x)/g\'(x) when g\'(x) ≠ 0',
      '(f⁻¹)\'(b) = 1 / f\'(a) where f(a) = b',
      'd/dx |u(x)| = [u(x)/|u(x)|]·u\'(x) whenever u(x) ≠ 0',
      'For sin²(kx), outermost layer is (·)², NOT sin!',
    ],
  },

  // ── Module 07: Implicit, Parametric & Logarithmic Differentiation ────────
  {
    id: 'diff-mod-07',
    number: 7,
    title: 'Implicit, Parametric and Logarithmic Differentiation',
    shortTitle: 'Implicit, Param & Log',
    priority: 'Very High',
    category: 'Part A · Advanced Techniques',
    estimatedMinutes: 13,
    conceptSnapshot:
      'When y cannot be isolated explicitly in F(x, y) = 0, implicit differentiation treats y = y(x) via chain rule on every y-term. Parametric curves (x(t), y(t)) compute dy/dx = y\'(t)/x\'(t) via velocity vectors. Variable base-and-exponent expressions u(x)^v(x) and multi-factor products/quotients decouple cleanly via logarithmic differentiation.',
    definitions: [
      {
        term: 'Implicit Differentiation Slope Formula',
        symbol: String.raw`F(x, y) = 0 \implies \frac{dy}{dx} = -\frac{\partial F / \partial x}{\partial F / \partial y}`,
        definition: 'Differentiates F(x, y) = 0 wrt x holding y as y(x), then isolates dy/dx.',
        condition: String.raw`F_y(x, y) \neq 0`,
      },
      {
        term: 'Parametric First Derivative',
        symbol: String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{y'(t)}{x'(t)}`,
        definition: 'Ratio of vertical velocity to horizontal velocity along the parameter path.',
        condition: String.raw`x'(t) \neq 0`,
      },
      {
        term: 'Logarithmic Derivative Operator',
        symbol: String.raw`\frac{d}{dx}(\ln y) = \frac{y'}{y}`,
        definition: 'Converts products into sums, quotients into differences, and variable exponents into products.',
        condition: String.raw`y > 0 \text{ (or } |y| > 0 \text{ with } \ln|y|\text{)}`,
      },
    ],
    formulas: [
      {
        id: 'diff-implicit-term',
        title: 'Implicit Product & Power Rules',
        latex: String.raw`\frac{d}{dx}(y^n) = n y^{n-1} \frac{dy}{dx}, \qquad \frac{d}{dx}(xy) = y + x\frac{dy}{dx}`,
        meaning: 'Every y-differentiation emits a chain factor dy/dx.',
      },
      {
        id: 'diff-param-tangent-types',
        title: 'Parametric Horizontal, Vertical & Singular Points',
        latex: String.raw`\begin{cases} y'(t) = 0, \; x'(t) \neq 0 & \implies \text{Horizontal tangent } (dy/dx = 0) \\ x'(t) = 0, \; y'(t) \neq 0 & \implies \text{Vertical tangent} \\ x'(t) = y'(t) = 0 & \implies \text{Singular point / potential cusp} \end{cases}`,
        meaning: 'Check both components of (x\'(t), y\'(t)) before dividing.',
      },
      {
        id: 'diff-log-uv',
        title: 'General Variable Power u(x)^v(x)',
        latex: String.raw`y = [u(x)]^{v(x)} \implies \frac{dy}{dx} = u^v \left[ v'(x)\ln u(x) + \frac{v(x)u'(x)}{u(x)} \right]`,
        condition: String.raw`u(x) > 0`,
        meaning: 'Equals treating v as constant (power rule term) PLUS treating u as constant (exponential term)!',
        commonMistake: 'Writing (xˣ)\' = x · xˣ⁻¹ = xˣ instead of xˣ(1 + ln x).',
      },
      {
        id: 'diff-inf-tower',
        title: 'Infinite Power Tower & Infinite Radical',
        latex: String.raw`y = x^{x^{x^{\dots}}} \implies y = x^y \implies \frac{dy}{dx} = \frac{y^2}{x(1 - y \ln x)}`,
        condition: String.raw`e^{-e} \le x \le e^{1/e}`,
        meaning: 'Replace the repeating tail with y before taking logarithms.',
      },
    ],
    visualKey: 'implicit-parametric-diff-lab',
    visualCaption:
      'Slide parameter t along Circle, Ellipse, Cycloid, and Astroid to watch velocity vector (x\'(t), y\'(t)), vertical tangents, and singular cusps.',
    propertiesAndPatterns: [
      'Sum-of-Powers Trap: If y = u₁(x)^v₁(x) + u₂(x)^v₂(x), NEVER write ln y = ln(A) + ln(B)! Set y = A + B, differentiate A and B by logarithmic differentiation SEPARATELY, and add A\' + B\'.',
      'Two-Term Super-Shortcut for u^v: d/dx(u^v) = [d/dx holding v fixed] + [d/dx holding u fixed] = v·u^(v-1)·u\' + u^v·ln(u)·v\'.',
      'In implicit differentiation, when differentiating a curve at a point (x₀, y₀), plug in the numbers (x₀, y₀) IMMEDIATELY after taking d/dx of the equation before solving for dy/dx — saves huge algebra!',
      'Homogeneous Implicit Fact: If F(x, y) is homogeneous of degree n (e.g. x³ + x²y + y³ = 0 or sin(y/x) = x/y), then dy/dx = y/x automatically at every point on a ray solution!',
    ],
    shortcuts: [
      {
        title: 'Partial-Derivative Shortcut for Implicit Slope',
        technique:
          'Move all terms to one side F(x, y) = 0. Treat y as constant for Fₓ and x as constant for Fᵧ; slope is simply -Fₓ / Fᵧ.',
        latex: String.raw`x^3 + y^3 - 3axy = 0 \implies \frac{dy}{dx} = -\frac{3x^2 - 3ay}{3y^2 - 3ax} = \frac{ay - x^2}{y^2 - ax}`,
      },
      {
        title: 'Multi-Factor Log Decomposition',
        technique:
          'For y = ∏ fᵢ(x)^(pᵢ), write y\'/y directly as ∑ pᵢ [fᵢ\'(x) / fᵢ(x)] without even writing out ln y.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find dy/dx for y = xˣ + (sin x)^x (x > 0, sin x > 0).',
        steps: [
          'Cannot take ln y directly over a sum! Split y = A + B with A = xˣ and B = (sin x)^x.',
          'For A: ln A = x ln x ⇒ A\'/A = 1 + ln x ⇒ A\' = xˣ(1 + ln x).',
          'For B: ln B = x ln(sin x) ⇒ B\'/B = ln(sin x) + x cot x ⇒ B\' = (sin x)^x [ln(sin x) + x cot x].',
          'Combine: dy/dx = xˣ(1 + ln x) + (sin x)^x [ln(sin x) + x cot x].',
        ],
        takeaway: 'Logarithms convert products to sums, NEVER sums to sums—always differentiate sum terms individually.',
      },
      {
        prompt: 'Find dy/dx for cycloid x = a(t - sin t), y = a(1 - cos t) at t = π/2.',
        steps: [
          'dx/dt = a(1 - cos t) and dy/dt = a sin t.',
          'dy/dx = sin t / (1 - cos t) = [2 sin(t/2)cos(t/2)] / [2 sin²(t/2)] = cot(t/2).',
          'At t = π/2: dy/dx = cot(π/4) = 1.',
        ],
        takeaway: 'Using half-angle identities immediately simplifies parametric trig ratios before plugging in t.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m07-logsum',
        trap: 'Writing ln(u + v) = ln u + ln v when differentiating y = xˣ + (cos x)ˣ.',
        whyWrong: 'Logarithms do NOT distribute over addition!',
        correction: 'Let A = xˣ, B = (cos x)ˣ, differentiate ln A and ln B separately, then add A\' + B\'.',
      },
      {
        id: 'diff-trap-m07-implicit-const',
        trap: 'Missing dy/dx on the right-hand side or leaving d/dx(x·y) = y\' only.',
        whyWrong: 'x·y is a product of two functions of x; product rule gives 1·y + x·y\'.',
        correction: 'Treat every occurrence of y as y(x) and apply product + chain rules consistently.',
      },
    ],
    rapidRecall: [
      'Implicit F(x, y) = 0 ⇒ dy/dx = -Fₓ/Fᵧ (plug in point (x₀, y₀) early!)',
      'Parametric dy/dx = y\'(t)/x\'(t); cusps occur where x\'(t) = y\'(t) = 0',
      'd/dx(u^v) = u^v[v\' ln u + v u\'/u]; NEVER apply power rule alone to xˣ',
      '(xˣ)\' = xˣ(1 + ln x) (vanishes at x = 1/e)',
      'Never take ln over a sum y = u^v + p^q: split into A + B first!',
    ],
  },
];
