import {
  StandardDerivativeRow,
  DerivativeTestRow,
  DecisionTreeNode,
  ConceptTrapItem,
} from '../types';

export const STANDARD_DERIVATIVES_VAULT: StandardDerivativeRow[] = [
  // ── Algebraic & Modulus ──
  {
    id: 'std-const',
    category: 'Algebraic',
    fnLatex: String.raw`c \;\text{(constant)}`,
    derivLatex: '0',
    domainCondition: String.raw`x \in \mathbb{R}`,
    specialNote: 'Constants like e^π or π² have derivative 0.',
  },
  {
    id: 'std-pow',
    category: 'Algebraic',
    fnLatex: 'x^n',
    derivLatex: 'n x^{n-1}',
    domainCondition: String.raw`\mathbb{R}\;(n\in\mathbb{N}),\; x\neq 0\;(n<0),\; x>0\;(n\notin\mathbb{Z})`,
    specialNote: 'Watch domain drop at x = 0 for fractional powers like √x.',
  },
  {
    id: 'std-sqrt',
    category: 'Algebraic',
    fnLatex: String.raw`\sqrt{x}`,
    derivLatex: String.raw`\frac{1}{2\sqrt{x}}`,
    domainCondition: String.raw`x > 0`,
    specialNote: 'Vertical tangent at x = 0 (continuous on [0, ∞), diff on (0, ∞)).',
  },
  {
    id: 'std-abs',
    category: 'Algebraic',
    fnLatex: '|x|',
    derivLatex: String.raw`\frac{x}{|x|} = \operatorname{sgn}(x)`,
    domainCondition: String.raw`x \in \mathbb{R} \setminus \{0\}`,
    specialNote: 'Undefined at x = 0 because LHD = -1 ≠ RHD = +1.',
  },

  // ── Trigonometric (Radians) ──
  {
    id: 'std-sin',
    category: 'Trigonometric',
    fnLatex: String.raw`\sin x`,
    derivLatex: String.raw`\cos x`,
    domainCondition: String.raw`x \in \mathbb{R} \;\text{(radians)}`,
    specialNote: 'Degree trap: d/dx(sin x°) = (π/180) cos x°.',
  },
  {
    id: 'std-cos',
    category: 'Trigonometric',
    fnLatex: String.raw`\cos x`,
    derivLatex: String.raw`-\sin x`,
    domainCondition: String.raw`x \in \mathbb{R} \;\text{(radians)}`,
    specialNote: 'Co-function carries a negative sign.',
  },
  {
    id: 'std-tan',
    category: 'Trigonometric',
    fnLatex: String.raw`\tan x`,
    derivLatex: String.raw`\sec^2 x`,
    domainCondition: String.raw`x \neq (2k+1)\frac{\pi}{2}`,
    specialNote: 'Strictly increasing on every individual branch.',
  },
  {
    id: 'std-cot',
    category: 'Trigonometric',
    fnLatex: String.raw`\cot x`,
    derivLatex: String.raw`-\csc^2 x`,
    domainCondition: String.raw`x \neq k\pi`,
    specialNote: 'Strictly decreasing on every individual branch.',
  },
  {
    id: 'std-sec',
    category: 'Trigonometric',
    fnLatex: String.raw`\sec x`,
    derivLatex: String.raw`\sec x \tan x`,
    domainCondition: String.raw`x \neq (2k+1)\frac{\pi}{2}`,
    specialNote: 'Positive slope in QI, negative in QII.',
  },
  {
    id: 'std-csc',
    category: 'Trigonometric',
    fnLatex: String.raw`\csc x`,
    derivLatex: String.raw`-\csc x \cot x`,
    domainCondition: String.raw`x \neq k\pi`,
    specialNote: 'Co-function negative sign applies.',
  },

  // ── Inverse Trigonometric (Principal Branches) ──
  {
    id: 'std-arcsin',
    category: 'Inverse Trig',
    fnLatex: String.raw`\sin^{-1} x`,
    derivLatex: String.raw`\frac{1}{\sqrt{1 - x^2}}`,
    domainCondition: String.raw`|x| < 1 \;\text{i.e. } (-1, 1)`,
    specialNote: 'Endpoints ±1 excluded (vertical tangents).',
  },
  {
    id: 'std-arccos',
    category: 'Inverse Trig',
    fnLatex: String.raw`\cos^{-1} x`,
    derivLatex: String.raw`-\frac{1}{\sqrt{1 - x^2}}`,
    domainCondition: String.raw`|x| < 1 \;\text{i.e. } (-1, 1)`,
    specialNote: 'Exact negative of arcsin derivative.',
  },
  {
    id: 'std-arctan',
    category: 'Inverse Trig',
    fnLatex: String.raw`\tan^{-1} x`,
    derivLatex: String.raw`\frac{1}{1 + x^2}`,
    domainCondition: String.raw`x \in \mathbb{R}`,
    specialNote: 'Smooth everywhere on ℝ; NO radical in denominator.',
  },
  {
    id: 'std-arccot',
    category: 'Inverse Trig',
    fnLatex: String.raw`\cot^{-1} x`,
    derivLatex: String.raw`-\frac{1}{1 + x^2}`,
    domainCondition: String.raw`x \in \mathbb{R}`,
    specialNote: 'Standard NCERT decreasing branch (0, π).',
  },
  {
    id: 'std-arcsec',
    category: 'Inverse Trig',
    fnLatex: String.raw`\sec^{-1} x`,
    derivLatex: String.raw`\frac{1}{|x|\sqrt{x^2 - 1}}`,
    domainCondition: String.raw`|x| > 1`,
    specialNote: 'Mandatory |x| ensures positive derivative on x < -1 too!',
  },
  {
    id: 'std-arccsc',
    category: 'Inverse Trig',
    fnLatex: String.raw`\csc^{-1} x`,
    derivLatex: String.raw`-\frac{1}{|x|\sqrt{x^2 - 1}}`,
    domainCondition: String.raw`|x| > 1`,
    specialNote: 'Mandatory |x| ensures negative derivative on |x| > 1.',
  },

  // ── Exponential & Logarithmic ──
  {
    id: 'std-ex',
    category: 'Exp & Log',
    fnLatex: 'e^x',
    derivLatex: 'e^x',
    domainCondition: String.raw`x \in \mathbb{R}`,
    specialNote: 'Equal to its own derivative of all orders.',
  },
  {
    id: 'std-ax',
    category: 'Exp & Log',
    fnLatex: 'a^x',
    derivLatex: String.raw`a^x \ln a`,
    domainCondition: String.raw`a > 0, \; x \in \mathbb{R}`,
    specialNote: 'Increasing if a > 1, decreasing if 0 < a < 1.',
  },
  {
    id: 'std-lnx',
    category: 'Exp & Log',
    fnLatex: String.raw`\ln|x|`,
    derivLatex: String.raw`\frac{1}{x}`,
    domainCondition: String.raw`x \in \mathbb{R} \setminus \{0\}`,
    specialNote: 'Works identically for negative and positive x ≠ 0.',
  },
  {
    id: 'std-logax',
    category: 'Exp & Log',
    fnLatex: String.raw`\log_a|x|`,
    derivLatex: String.raw`\frac{1}{x \ln a}`,
    domainCondition: String.raw`x \neq 0, \; a > 0, a \neq 1`,
    specialNote: 'Factor ln a sits in the DENOMINATOR.',
  },
  {
    id: 'std-xx',
    category: 'Exp & Log',
    fnLatex: 'x^x',
    derivLatex: String.raw`x^x (1 + \ln x)`,
    domainCondition: String.raw`x > 0`,
    specialNote: 'Global minimum at x = 1/e.',
  },
];

export const DIFF_DECISION_TREE: DecisionTreeNode[] = [
  {
    id: 'dt-piecewise',
    question: 'Does f(x) involve |u(x)|, [x], sgn(x), or piecewise joints at x = a?',
    detail: 'Standard differentiation rules fail at corners, jumps, and boundary switches.',
    recommendation: {
      technique: 'Check Continuity First, Then LHD vs RHD',
      formulaLatex: String.raw`\lim_{h\to 0^+}\frac{f(a-h)-f(a)}{-h} \stackrel{?}{=} \lim_{h\to 0^+}\frac{f(a+h)-f(a)}{h}`,
      example: '|P(x)| is non-differentiable ONLY at simple real roots of P(x).',
    },
  },
  {
    id: 'dt-alg-simplify',
    question: 'Can quotients/logs/ITF be algebraically simplified BEFORE differentiating?',
    detail: 'Splitting single-term denominators, expanding log products, or trig-substituting ITF avoids brute-force calculus.',
    recommendation: {
      technique: 'Pre-Simplify Algebraic / Log / Trig Expressions',
      formulaLatex: String.raw`\ln\left(\frac{A^p B^q}{C^r}\right) = p\ln A + q\ln B - r\ln C`,
      example: 'tan⁻¹((1-x)/(1+x)) = π/4 - tan⁻¹x ⇒ derivative is instantly -1/(1+x²)!',
    },
  },
  {
    id: 'dt-var-power',
    question: 'Do BOTH base and exponent vary, i.e., y = [u(x)]^{v(x)} or a long product/power tower?',
    detail: 'Power rule and exponential rule individually fail when both base and exponent depend on x.',
    recommendation: {
      technique: 'Logarithmic Differentiation (Split Sums First!)',
      formulaLatex: String.raw`y = u^v \implies y' = u^v\left[v'\ln u + \frac{v u'}{u}\right]`,
      example: 'For y = x^x + (sin x)^x, compute A\' and B\' separately and add!',
    },
  },
  {
    id: 'dt-chain',
    question: 'Is the function a nested composite f(g(h(x)))?',
    detail: 'Identify outermost operator layer and peel inward without modifying inner arguments.',
    recommendation: {
      technique: 'Multi-Layer Chain Rule',
      formulaLatex: String.raw`\frac{d}{dx}[f(g(h(x)))] = f'(g(h(x))) \cdot g'(h(x)) \cdot h'(x)`,
      example: 'd/dx[sin³(2x)] = 3 sin²(2x) · cos(2x) · 2.',
    },
  },
  {
    id: 'dt-implicit',
    question: 'Are x and y coupled implicitly in F(x, y) = 0?',
    detail: 'Isolating y explicitly is messy or impossible.',
    recommendation: {
      technique: 'Implicit Differentiation / Partial Gradient',
      formulaLatex: String.raw`\frac{dy}{dx} = -\frac{\partial F/\partial x}{\partial F/\partial y} \quad (F_y \neq 0)`,
      example: 'Substitute numeric point (x₀, y₀) immediately after 1st differentiation!',
    },
  },
  {
    id: 'dt-parametric',
    question: 'Are x = x(t) and y = y(t) given via a parameter t, or asked df(x)/dg(x)?',
    detail: 'Compute velocity components x\'(t), y\'(t) or f\'(x), g\'(x) separately.',
    recommendation: {
      technique: 'Parametric Ratio & Chain Rule for y"',
      formulaLatex: String.raw`\frac{dy}{dx} = \frac{y'(t)}{x'(t)}, \qquad \frac{d^2y}{dx^2} = \frac{\frac{d}{dt}(dy/dx)}{x'(t)}`,
      example: 'Never write y"(t)/x"(t) for d²y/dx²!',
    },
  },
];

export const AOD_TESTS_MATRIX: DerivativeTestRow[] = [
  {
    topic: 'First Derivative Test (FDT)',
    conditionLatex: String.raw`f'(c)=0 \text{ or DNE}; \; f' \text{ shifts sign}`,
    geometricOutcome: '+ → − gives Local Max; − → + gives Local Min; no sign flip ⇒ No extremum',
    edgeCaseWarning: 'Requires continuity at c; fails at jump discontinuities.',
    canonicalExampleLatex: String.raw`f(x) = |x| \text{ at } 0 \; (-1 \to +1 \implies \text{Min})`,
  },
  {
    topic: 'Second Derivative Test (SDT)',
    conditionLatex: String.raw`f'(c) = 0 \text{ and } f''(c) \neq 0`,
    geometricOutcome: 'f"(c) < 0 (Concave Down) ⇒ Local Max; f"(c) > 0 (Concave Up) ⇒ Local Min',
    edgeCaseWarning: 'INCONCLUSIVE if f"(c) = 0 or f\'(c) DNE (fall back to FDT!).',
    canonicalExampleLatex: String.raw`f(x)=x^4 \text{ at } 0: f''(0)=0 \text{ (SDT silent, actually Min)}`,
  },
  {
    topic: 'Higher-Order Derivative Test',
    conditionLatex: String.raw`f'(c)=\dots=f^{(n-1)}(c)=0,\; f^{(n)}(c)\neq 0`,
    geometricOutcome: 'Even n: Extremum (Min if +, Max if −); Odd n: Stationary Inflection Point',
    edgeCaseWarning: 'Requires f to be n-times differentiable at c.',
    canonicalExampleLatex: String.raw`f(x) = (x-1)^5 \text{ has } n=5 \text{ odd} \implies \text{Inflection}`,
  },
  {
    topic: 'Inflection Point Criterion',
    conditionLatex: String.raw`f''(x) \text{ changes sign across } c`,
    geometricOutcome: 'Curve crosses its tangent line; concavity flips Cup ↔ Cap',
    edgeCaseWarning: 'f"(c) = 0 alone is NOT sufficient (e.g. x⁴ has f"(0)=0, no inflection!).',
    canonicalExampleLatex: String.raw`f(x)=x^3-3x \text{ has inflection at } (0,0)`,
  },
  {
    topic: 'Strict Monotonicity on Interval',
    conditionLatex: String.raw`f'(x) \ge 0 \text{ with isolated zeros only}`,
    geometricOutcome: 'Strictly Increasing across the connected interval I',
    edgeCaseWarning: 'NEVER merge across asymptotes with ∪ (e.g. -1/x fails on ℝ\\{0}).',
    canonicalExampleLatex: String.raw`ax^3+bx^2+cx+d \;(a>0) \text{ strictly }\nearrow \iff b^2 \le 3ac`,
  },
  {
    topic: "Rolle's Theorem vs LMVT",
    conditionLatex: String.raw`f \in C[a,b] \cap D(a,b)`,
    geometricOutcome: 'LMVT: tangent ∥ secant chord; Rolle (+ f(a)=f(b)): horizontal tangent f\'(c)=0',
    edgeCaseWarning: 'Fails if even ONE interior point in (a,b) has a corner (like |x| on [-1,1]).',
    canonicalExampleLatex: String.raw`\text{Quadratic on } [a,b] \implies c = \frac{a+b}{2}`,
  },
  {
    topic: 'Closed-Interval EVT vs Open-Domain',
    conditionLatex: String.raw`f \in C[a, b] \text{ on compact } [a, b]`,
    geometricOutcome: 'Global Max/Min = extreme of {f(a), f(b), interior critical values}',
    edgeCaseWarning: 'Endpoints frequently beat interior stationary points!',
    canonicalExampleLatex: String.raw`f(x)=x^3-3x+1 \text{ on } [0,2] \implies \max \text{ at } x=2`,
  },
  {
    topic: 'Tangent, Normal & Sub-Segments',
    conditionLatex: String.raw`m = f'(x_0), \; m_T \cdot m_N = -1`,
    geometricOutcome: 'ST = |y₀/m|, SN = |y₀·m|, PT = |y₀/m|√(1+m²), PN = |y₀|√(1+m²)',
    edgeCaseWarning: 'If m = 0, tangent is y = y₀ and normal is vertical x = x₀.',
    canonicalExampleLatex: String.raw`y^2 = 4ax \implies \text{constant } SN = 2a`,
  },
];

export const CONCEPT_TRAPS_MASTER: ConceptTrapItem[] = [
  // ── 01-08: First Principles & Differentiability ──
  {
    id: 'dtrap-01',
    trap: 'Claiming f is differentiable at a because the symmetric quotient lim_{h→0} [f(a+h)-f(a-h)]/(2h) exists.',
    whyWrong: 'Symmetric quotients cancel opposing slopes: for f(x) = |x| at 0, (|h|-| -h|)/(2h) = 0 even though LHD = -1 ≠ RHD = +1.',
    correction: 'Verify LHD and RHD independently from [f(a+h)-f(a)]/h.',
  },
  {
    id: 'dtrap-02',
    trap: 'Assuming continuity at a guarantees differentiability at a.',
    whyWrong: 'Sharp corners (|x|), cusps (x^(2/3)), and vertical tangents (x^(1/3)) are continuous at 0 yet non-differentiable.',
    correction: 'Differentiable ⇒ Continuous, NEVER the converse.',
  },
  {
    id: 'dtrap-03',
    trap: 'Evaluating piecewise differentiability via lim_{x→a⁻} f\'(x) = lim_{x→a⁺} f\'(x) without checking continuity first.',
    whyWrong: 'A jump discontinuity with parallel lines on both sides has equal slope limits yet is discontinuous and non-differentiable!',
    correction: 'Always enforce f(a⁻) = f(a⁺) = f(a) FIRST, then test LHD = RHD.',
  },
  {
    id: 'dtrap-04',
    trap: 'Counting ALL roots of P(x) = 0 as non-differentiable points of |P(x)|.',
    whyWrong: 'Repeated roots of multiplicity ≥ 2 (like (x - 2)² in |(x-1)(x-2)²|) touch the x-axis smoothly with derivative 0.',
    correction: '|P(x)| fails differentiability ONLY at odd-multiplicity simple roots (mult = 1).',
  },
  {
    id: 'dtrap-05',
    trap: 'Believing a vertical tangent point like x^(1/3) at 0 is differentiable because the tangent line x = 0 exists.',
    whyWrong: 'A vertical line has infinite slope ∉ ℝ, whereas differentiability requires a FINITE derivative.',
    correction: 'Vertical tangent means tangent line exists geometrically, NOT differentiability.',
  },
  {
    id: 'dtrap-06',
    trap: 'Assuming f\'(x) must be continuous whenever f is differentiable everywhere.',
    whyWrong: 'f(x) = x² sin(1/x) (f(0)=0) is differentiable everywhere, yet f\'(x) oscillates discontinuously at 0.',
    correction: 'Derivatives satisfy IVT (Darboux property), not necessarily continuity.',
  },
  {
    id: 'dtrap-07',
    trap: 'Claiming Diff × Non-Diff is always Non-Diff.',
    whyWrong: 'If the differentiable factor vanishes at the corner/jump cleanly (e.g. x · |x| at 0), the product becomes differentiable!',
    correction: 'Test the product directly via LHD and RHD at every candidate point.',
  },
  {
    id: 'dtrap-08',
    trap: 'Differentiating degree-based trig functions without π/180.',
    whyWrong: 'Calculus trig derivatives hold strictly in radians; x° = πx/180 radians.',
    correction: 'd/dx(sin x°) = (π/180) cos x°.',
    latex: String.raw`\frac{d}{dx}(\sin x^\circ) = \frac{\pi}{180}\cos x^\circ`,
  },

  // ── 09-18: Rules, Trig, ITF, Exp/Log, Chain, Implicit & Parametric ──
  {
    id: 'dtrap-09',
    trap: 'Writing (u·v)\' = u\'·v\' or (u/v)\' = (u·v\' - u\'·v)/v².',
    whyWrong: 'Product rule adds cross terms u\'v + uv\'; quotient rule puts top derivative FIRST: (u\'v - uv\')/v².',
    correction: 'Use Leibniz rule and keep u\'v first in the quotient numerator.',
  },
  {
    id: 'dtrap-10',
    trap: 'Differentiating constants like π², e³, or aᵇ using the power rule.',
    whyWrong: 'Expressions containing no variable x are pure constants.',
    correction: 'Derivative of any constant expression wrt x is 0.',
  },
  {
    id: 'dtrap-11',
    trap: 'Missing the negative sign in (cos x)\', (cot x)\', (csc x)\', (cos⁻¹x)\', (cot⁻¹x)\', or (csc⁻¹x)\'.',
    whyWrong: 'All six "co-" functions decrease on their principal/first-quadrant branches.',
    correction: 'Every trig and inverse-trig "co-" derivative carries a minus sign.',
  },
  {
    id: 'dtrap-12',
    trap: 'Omitting |x| in the derivative of sec⁻¹ x and csc⁻¹ x.',
    whyWrong: 'Without |x|, x < -1 flips the sign of (sec⁻¹x)\', contradicting its strictly increasing QII branch (π/2, π].',
    correction: 'd/dx(sec⁻¹x) = 1/(|x|√(x² - 1)) for |x| > 1.',
    latex: String.raw`\frac{d}{dx}(\sec^{-1}x) = \frac{1}{|x|\sqrt{x^2-1}}`,
  },
  {
    id: 'dtrap-13',
    trap: 'Treating sin⁻¹(sin x) as identically x with derivative 1 everywhere.',
    whyWrong: 'sin⁻¹(sin x) is a triangular wave with slope +1 where cos x > 0, -1 where cos x < 0, and corners at (2k+1)π/2.',
    correction: 'Restrict angle to principal range [-π/2, π/2] before simplifying!',
  },
  {
    id: 'dtrap-14',
    trap: 'Writing d/dx(logₐ x) = (ln a)/x or d/dx(aˣ) = x aˣ⁻¹.',
    whyWrong: 'logₐ x = (ln x)/(ln a) divides by ln a; aˣ is exponential (aˣ ln a), not a power of x.',
    correction: 'd/dx(aˣ) = aˣ ln a; d/dx(logₐ|x|) = 1/(x ln a).',
  },
  {
    id: 'dtrap-15',
    trap: 'Differentiating xˣ as x · xˣ⁻¹ = xˣ or taking ln over a sum u^v + p^q.',
    whyWrong: 'In xˣ BOTH base and exponent vary; and ln(A + B) ≠ ln A + ln B!',
    correction: 'Split sums A + B first, take ln A and ln B separately, and add A\' + B\'.',
  },
  {
    id: 'dtrap-16',
    trap: 'Chain rule truncation or differentiating inside the outer argument: [f(g(x))]\' = f\'(g\'(x)).',
    whyWrong: 'Outer derivative must be evaluated at untouched inner g(x), multiplied by g\'(x).',
    correction: 'Peel from outside in: f\'(g(x)) · g\'(x), keeping inner expressions frozen.',
  },
  {
    id: 'dtrap-17',
    trap: 'Writing (f⁻¹)\'(b) = 1 / f\'(b).',
    whyWrong: 'b is an output of f, not an input!',
    correction: 'Solve f(a) = b first, then compute 1 / f\'(a).',
  },
  {
    id: 'dtrap-18',
    trap: 'Writing parametric d²y/dx² = (d²y/dt²) / (d²x/dt²).',
    whyWrong: 'd/dx is (1/x\'(t))·d/dt, so differentiating dy/dx wrt t MUST be divided by dx/dt.',
    correction: 'd²y/dx² = [d/dt(dy/dx)] / (dx/dt) = (x\'y" - y\'x")/(x\')³.',
    latex: String.raw`\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}(dy/dx)}{dx/dt}`,
  },

  // ── 19-34: AoD (Rates, Rolle/MVT, Monotonicity, Tangents, Extrema, EVT) ──
  {
    id: 'dtrap-19',
    trap: 'Writing d²x/dy² = 1 / (d²y/dx²).',
    whyWrong: 'Only the 1st derivative reciprocates directly; taking another y-derivative flips sign and adds 1/(y\')².',
    correction: 'Use d²x/dy² = -y" / (y\')³.',
  },
  {
    id: 'dtrap-20',
    trap: 'Plugging snapshot numbers (e.g. r = 3, x = 4) into related-rates equations BEFORE differentiating.',
    whyWrong: 'Substituting numbers freezes variables into constants whose time derivative becomes 0.',
    correction: 'Differentiate the general geometric formula wrt t first, then substitute snapshot values.',
  },
  {
    id: 'dtrap-21',
    trap: 'Applying Rolle\'s Theorem when f(a) ≠ f(b) or when a cusp/corner lies inside (a, b).',
    whyWrong: 'For f(x) = |x| on [-1, 1], f(-1) = f(1) = 1, yet f\'(x) = ±1 is NEVER 0 inside (-1, 1)!',
    correction: 'Verify C[a,b], D(a,b), AND f(a)=f(b) strictly.',
  },
  {
    id: 'dtrap-22',
    trap: 'Applying Cauchy MVT by dividing independent LMVT steps f\'(c₁)/g\'(c₂).',
    whyWrong: 'Separate LMVT applications do not guarantee the same point c.',
    correction: 'Use Cauchy MVT directly to guarantee a SINGLE shared c ∈ (a, b) (with g\'(x) ≠ 0 on (a, b)).',
  },
  {
    id: 'dtrap-23',
    trap: 'Claiming f(x) = x³ is NOT strictly increasing because f\'(0) = 0.',
    whyWrong: 'Isolated zeros of f\'(x) where sign stays ≥ 0 never create flat plateaus.',
    correction: 'For cubic ax³+bx²+cx+d (a>0), strict increase on ℝ holds iff b² ≤ 3ac (inclusive!).',
  },
  {
    id: 'dtrap-24',
    trap: 'Uniting disjoint monotonicity intervals with ∪ across asymptotes (e.g. -1/x on (-∞,0) ∪ (0,∞)).',
    whyWrong: 'f(-1) = 1 > f(1) = -1 violates monotonicity across x = 0.',
    correction: 'List disconnected intervals separately ("on (-∞, 0) and on (0, ∞)"), never united via ∪.',
  },
  {
    id: 'dtrap-25',
    trap: 'Plugging an external point (h, k) directly into y - k = f\'(h)(x - h) as the tangency point.',
    whyWrong: 'External points do not lie on the curve, so f\'(h) is meaningless or wrong.',
    correction: 'Introduce tangency point (t, f(t)), build tangent equation, then plug (h, k) in to solve for t.',
  },
  {
    id: 'dtrap-26',
    trap: 'Claiming normal does not exist when m = 0 (horizontal tangent).',
    whyWrong: 'Perpendicular to horizontal y = y₀ is simply the vertical line x = x₀.',
    correction: 'm = 0 ⇒ Tangent: y = y₀, Normal: x = x₀.',
  },
  {
    id: 'dtrap-27',
    trap: 'Swapping subtangent |y₀/m| and subnormal |y₀·m|.',
    whyWrong: 'Subtangent divides by slope; subnormal multiplies by slope.',
    correction: 'ST = |y₀/m|; SN = |y₀·m|.',
  },
  {
    id: 'dtrap-28',
    trap: 'Ignoring singular critical points where f\'(c) does not exist when hunting extrema.',
    whyWrong: 'Functions like |x - 2| and x^(2/3) attain their global minima at non-differentiable corners/cusps.',
    correction: 'Critical points include BOTH f\'(c) = 0 AND f\'(c) DNE inside Dom(f).',
  },
  {
    id: 'dtrap-29',
    trap: 'Declaring x = c is an inflection point (or not an extremum) purely because f"(c) = 0.',
    whyWrong: 'x⁴ (min) and -x⁴ (max) both satisfy f"(0) = 0!',
    correction: 'Check sign change of f\' (FDT) or f" (for inflection), or test the first nonzero higher derivative f^(n)(c).',
  },
  {
    id: 'dtrap-30',
    trap: 'Assuming every local minimum value must be smaller than every local maximum value.',
    whyWrong: 'In f(x) = x + 1/x, local max is f(-1) = -2 while local min is f(1) = +2!',
    correction: 'Local extrema compare strictly against immediate open neighborhoods.',
  },
  {
    id: 'dtrap-31',
    trap: 'Using FDT blindly at a point of discontinuity.',
    whyWrong: 'If f(0) is jumped upward to 10 while x² surrounds it, f\' shifts - → + even though f(0) = 10 is a local MAX!',
    correction: 'Verify continuity at c before trusting FDT sign transitions.',
  },
  {
    id: 'dtrap-32',
    trap: 'Omitting interval endpoints a, b when computing Absolute Extrema on [a, b].',
    whyWrong: 'Endpoints frequently achieve the global max or min without having f\' = 0.',
    correction: 'Compare {f(a), f(b), interior critical f(cᵢ)} and keep ONLY critical points inside (a, b).',
  },
  {
    id: 'dtrap-33',
    trap: 'Assuming a single local minimum on an unbounded domain must be global when another critical point exists.',
    whyWrong: 'Multiple critical points (e.g. a cubic x³ - 3x on ℝ) diverge to ±∞ globally.',
    correction: 'Single-critical-point global theorem applies ONLY when c is the UNIQUE critical point on the interval.',
  },
  {
    id: 'dtrap-34',
    trap: 'Differentiating D = √(Δx² + Δy²) directly in shortest-distance optimization.',
    whyWrong: 'Keeping the square root introduces messy denominators and algebraic slips.',
    correction: 'Minimize D² instead (valid since √· is strictly increasing for D > 0), or use the Common Normal condition.',
  },
];

export const RAPID_RECALL_CHECKLIST: string[] = [
  'f\'(a) = lim_{h→0} [f(a+h) - f(a)]/h requires LHD = RHD ∈ ℝ AND continuity at a',
  'Differentiable ⇒ Continuous (Converse FALSE: |x|, x^(2/3), x^(1/3))',
  '|P(x)| fails differentiability ONLY at odd-multiplicity simple roots of P(x)',
  'd/dx[(ax+b)/(cx+d)] = (ad - bc)/(cx+d)²; d/dx(√u) = u\'/(2√u)',
  'All "co-" trig and inverse-trig derivatives carry a negative sign',
  'Radian measure mandatory: d/dx(sin x°) = (π/180) cos x°',
  'd/dx(sec⁻¹x) = 1/(|x|√(x²-1)) for |x| > 1 (|x| is mandatory!)',
  'd/dx(aˣ) = aˣ ln a; d/dx(logₐ|x|) = 1/(x ln a); d/dx(xᵃ) = a xᵃ⁻¹',
  'd/dx(ln|x|) = 1/x for ALL x ≠ 0',
  '(f⁻¹)\'(b) = 1 / f\'(a) where f(a) = b',
  'd/dx[u(x)^{v(x)}] = u^v[v\' ln u + v u\'/u]; split sums A + B before taking logs',
  'Implicit F(x, y) = 0 ⇒ dy/dx = -Fₓ/Fᵧ; plug coordinates early!',
  'Parametric d²y/dx² = [d/dt(dy/dx)] / (dx/dt) = (x\'y" - y\'x")/(x\')³ ≠ y"/x"',
  'Inverse second derivative: d²x/dy² = -y" / (y\')³',
  'Related rates: differentiate constraint wrt t BEFORE substituting snapshot numbers',
  'Rolle: C[a,b] + D(a,b) + f(a)=f(b) ⇒ f\'(c)=0; IVT + Rolle = Exact 1 Root',
  'LMVT on quadratic Ax² + Bx + C over [a, b] gives midpoint c = (a + b)/2',
  'f\'(x) ≥ 0 with isolated zeros ONLY ⇒ strictly increasing (b² ≤ 3ac for cubics)',
  'Never unite disjoint monotonicity intervals with ∪ across asymptotes (e.g. -1/x)',
  '(ln x)/x peaks at x = e ⇒ e^π > π^e',
  'External tangent from (h, k): build tangent at (t, f(t)) first, then substitute (h, k)',
  'Subtangent = |y₀/m|, Subnormal = |y₀·m| (constant 2a for parabola y² = 4ax)',
  'Orthogonal curves: common point AND m₁·m₂ = -1',
  'Critical points = {c ∈ Dom(f) : f\'(c) = 0 OR f\'(c) DNE}',
  'f"(c) = 0 is INCONCLUSIVE for SDT: check FDT sign flip or first nonzero f^(n)(c)',
  'Inflection point requires sign change of f"(x), NOT merely f"(c) = 0 (x⁴ trap!)',
  'Closed-interval EVT: compare {f(a), f(b), interior critical f(c)}',
  'Open box cut x = L/6; closed cylinder min S ⇒ h = 2r; minimize D² for shortest distance',
];

export const HIGH_YIELD_IAT_PATTERNS = [
  {
    title: 'Archetype 1: Counting Non-Differentiability of |f(x)| & Piecewise Joints',
    description:
      'Questions asking how many points in ℝ or [a, b] fail differentiability for |(x-r₁)(x-r₂)²...| or piecewise expressions with parameters.',
    technique:
      'For |P(x)|, count ONLY simple roots (multiplicity 1). For piecewise functions, enforce continuity f(a⁻) = f(a⁺) FIRST, then equate LHD = RHD.',
    formula: String.raw`f(a^-)=f(a^+)=f(a) \quad \text{AND} \quad f'(a^-) = f'(a^+)`,
    frequency: 'Top-ranked IISER IAT Part-A question type.',
  },
  {
    title: 'Archetype 2: Parametric d²y/dx² & Implicit ODE Proofs',
    description:
      'Evaluating d²y/dx² for cycloids/astroids/conics at a parameter t₀, or proving (1-x²)y" - xy\' = k²y.',
    technique:
      'Always divide d/dt(dy/dx) by dx/dt (never y"/x"). For ODE proofs, cross-multiply radicals onto y\' and square before differentiating a second time.',
    formula: String.raw`\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}(dy/dx)}{dx/dt}`,
    frequency: 'Extremely frequent in entrance calculus sections.',
  },
  {
    title: 'Archetype 3: Rolle\'s Root Bounds & LMVT Inequalities',
    description:
      'Determining exact real root count of x⁵ + ax + b = 0, finding auxiliary functions for f\'(c) + kf(c) = 0, or comparing e^π vs π^e.',
    technique:
      'Pair IVT (≥ 1 root) with Rolle/sign of f\' (≤ 1 root). Use integrating factor e^{kx} f(x) for linear Rolle combinations.',
    formula: String.raw`\frac{d}{dx}[e^{kx}f(x)] = e^{kx}[f'(x) + k f(x)]`,
    frequency: 'Core IISER IAT conceptual favorite.',
  },
  {
    title: 'Archetype 4: ITF Simplification & Principal-Branch Derivatives',
    description:
      'Differentiating tan⁻¹((√(1+x²)-1)/x) or sin⁻¹(2x/(1+x²)) over specified x-intervals.',
    technique:
      'Substitute x = tan θ or sin θ and track the exact interval of θ to resolve sign flips (e.g. |x| < 1 vs |x| > 1).',
    formula: String.raw`\frac{d}{dx}\left[\sec^{-1}x\right] = \frac{1}{|x|\sqrt{x^2-1}} \quad (|x| > 1)`,
    frequency: 'High-yield algebra + calculus trap.',
  },
  {
    title: 'Archetype 5: Applied Optimization & Open-Box / Cylinder Models',
    description:
      'Maximizing box volume, inscribed cylinder/cone in sphere, or minimizing surface area / distance from a curve.',
    technique:
      'Eliminate extra variable via constraint, identify physical open domain, minimize D² instead of √D, and verify sign change of dQ/dx.',
    formula: String.raw`V_{\text{box}}(x) = x(L-2x)^2 \implies x = \frac{L}{6}, \quad h_{\text{cyl}} = 2r`,
    frequency: 'Guaranteed 4-mark AoD problem archetype.',
  },
  {
    title: 'Archetype 6: External-Point Tangents & Orthogonal Curve Families',
    description:
      'Finding tangents drawn from an external point (h, k), shortest distance along common normal, or orthogonal curve parameter λ.',
    technique:
      'Write tangent at unknown (t, f(t)), plug (h, k) to solve for t. For orthogonality, solve common intersection AND m₁m₂ = -1 simultaneously.',
    formula: String.raw`y - f(t) = f'(t)(x - t), \qquad m_1 m_2 = -1`,
    frequency: 'Recurring curve-geometry question.',
  },
];
