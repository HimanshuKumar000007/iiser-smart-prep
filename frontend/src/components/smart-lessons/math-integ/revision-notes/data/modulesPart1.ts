import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── Module 01: Antiderivatives, Family +C & MVT Uniqueness ────────────────
  {
    id: 'integ-mod-01',
    number: 1,
    title: 'Integration as the Inverse of Differentiation',
    shortTitle: 'Antiderivatives & +C',
    priority: 'Very High',
    category: 'Part A · Foundations',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Integration reverses differentiation: $F(x)$ is an antiderivative of $f(x)$ on an interval $I$ if $F\'(x) = f(x)$ for every $x \\in I$. Because the derivative of any constant is zero, adding any real constant $C$ shifts the curve vertically without changing its tangent slope at any $x$. By the Mean Value Theorem (MVT), on a connected interval $I$, any two antiderivatives differ solely by a single constant $C$.',
    definitions: [
      {
        term: 'Antiderivative (Primitive)',
        symbol: String.raw`F'(x) = f(x)`,
        definition: 'A differentiable function $F$ whose derivative equals $f$ identically on an interval $I$.',
        condition: String.raw`\forall x \in I`,
      },
      {
        term: 'Indefinite Integral (Family)',
        symbol: String.raw`\int f(x)\,dx = F(x) + C`,
        definition: 'The complete one-parameter family of all primitives of $f$ on an interval, parameterized by arbitrary constant $C \\in \\mathbb{R}$.',
      },
      {
        term: 'Constant of Integration (+C)',
        symbol: String.raw`C \in \mathbb{R}`,
        definition: 'Vertical translation parameter capturing lost initial-value information during differentiation; pinned uniquely by an initial condition $F(x_0) = y_0$.',
      },
      {
        term: 'MVT Uniqueness Theorem',
        symbol: String.raw`F'(x) = G'(x) \implies F(x) - G(x) = C`,
        definition: 'If $F\'=G\'$ throughout a single connected interval $I$, then $F$ and $G$ differ by a single constant $C$ on $I$.',
        condition: String.raw`I \text{ is a single interval}`,
      },
    ],
    formulas: [
      {
        id: 'm01-inverse-op',
        title: 'Differentiation–Integration Inverse Pair',
        latex: String.raw`\frac{d}{dx}\left[\int f(x)\,dx\right] = f(x), \qquad \int F'(x)\,dx = F(x) + C`,
        meaning: 'Differentiating an indefinite integral kills $+C$ and recovers $f(x)$; integrating a derivative restores $F(x)$ only up to an additive constant $+C$.',
        commonMistake: 'Writing ∫F\'(x)dx = F(x) without +C, which loses the constant term in initial-value problems.',
      },
      {
        id: 'm01-linearity',
        title: 'Linearity of Indefinite Integration',
        latex: String.raw`\int \left[\alpha f(x) + \beta g(x)\right] dx = \alpha \int f(x)\,dx + \beta \int g(x)\,dx`,
        condition: String.raw`\alpha, \beta \in \mathbb{R}`,
        meaning: 'Constant multipliers pull outside the integral and integration distributes over finite sums/differences.',
        commonMistake: 'Pulling a variable expression like $x$ or $1/x$ outside the integral sign — strictly illegal!',
      },
      {
        id: 'm01-ivp',
        title: 'Initial Value Problem (Pinning C)',
        latex: String.raw`\frac{dy}{dx} = f(x), \quad y(x_0) = y_0 \implies y(x) = F(x) + \left(y_0 - F(x_0)\right)`,
        meaning: 'Passing the family $F(x)+C$ through $(x_0, y_0)$ selects one unique member curve.',
      },
    ],
    visualKey: 'antiderivative-family-lab',
    visualCaption: 'Explore parallel vertical shifts F(x)+C sharing identical tangent slope f(x₀) and test disconnected-domain constants C₋ vs C₊.',
    propertiesAndPatterns: [
      'Geometrically, $\\int f(x)\\,dx = F(x)+C$ represents a family of parallel curves whose tangents at every fixed abscissa $x = x_0$ all have identical slope $f(x_0)$.',
      'On a disconnected domain such as $\\mathbb{R}\\setminus\\{0\\} = (-\\infty,0) \\cup (0,\\infty)$, two antiderivatives of $1/x$ can differ by DIFFERENT constants $C_-$ on $(-\\infty,0)$ and $C_+$ on $(0,\\infty)$.',
      'Always verify a candidate antiderivative $F(x)$ by differentiating: $F\'(x)$ MUST equal the exact integrand $f(x)$.',
    ],
    comparisonTables: [
      {
        title: 'Differentiation vs. Indefinite Integration',
        headers: ['Property', 'Differentiation (d/dx)', 'Indefinite Integration (∫ dx)'],
        rows: [
          { cells: ['Output', 'Unique function $f\'(x)$', 'Infinite family $F(x) + C$'], isLatexCell: [false, false, false] },
          { cells: ['Constants', '$\\frac{d}{dx}[c] = 0$', '$\\int c\\,dx = cx + C$'], isLatexCell: [false, false, false] },
          { cells: ['Products', 'Product Rule applies directly', 'NO product-of-integrals rule! Use IBP'], isLatexCell: [false, false, false] },
          { cells: ['Existence', 'Elementary functions have elementary derivatives', 'Many elementary functions lack elementary primitives (e.g. $e^{-x^2}$)'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Option Verification by Differentiation (MCQ Hack)',
        technique: 'In IISER IAT indefinite integral MCQs, differentiating a candidate option $F(x)$ at a convenient test point $x_0$ (or symbolically) is often 3× faster than integrating from scratch.',
        latex: String.raw`F_{\text{opt}}'(x_0) \stackrel{?}{=} f(x_0)`,
      },
      {
        title: 'Constant Difference Equivalence Check',
        technique: 'If your antiderivative differs from an MCQ option (e.g. $\\frac{1}{2}\\sin^2 x$ vs $-\\frac{1}{2}\\cos^2 x$), subtract them: if $F_1(x) - F_2(x)$ is constant, both are valid!',
        latex: String.raw`\frac{1}{2}\sin^2 x - \left(-\frac{1}{2}\cos^2 x\right) = \frac{1}{2} = \text{const}`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the curve $y = f(x)$ passing through $(1, 4)$ whose tangent slope at every point is $3x^2 - 2$.',
        steps: [
          'Integrate the slope: $y = \\int (3x^2 - 2)\\,dx = x^3 - 2x + C$.',
          'Apply initial condition $y(1) = 4$: $1^3 - 2(1) + C = 4 \\implies -1 + C = 4 \\implies C = 5$.',
          'Unique curve: $y = x^3 - 2x + 5$.',
        ],
        takeaway: 'Every initial condition $y(x_0) = y_0$ collapses the infinite family $F(x) + C$ to a single curve.',
      },
    ],
    traps: [
      {
        id: 'm01-trap-var-pull',
        trap: 'Factoring variable $x$ outside the integral: $\\int x f(x)\\,dx = x\\int f(x)\\,dx$.',
        whyWrong: 'Only constants commute with $\\int$; pulling $x$ outside violates the Product Rule.',
        correction: 'Keep all $x$-dependent factors inside the integral and use substitution or Integration by Parts.',
      },
      {
        id: 'm01-trap-disconnected-c',
        trap: 'Assuming $F\'(x) = G\'(x)$ on $\\mathbb{R}\\setminus\\{0\\}$ implies $F - G$ is a single global constant.',
        whyWrong: 'MVT requires a connected interval. Across a jump or pole at $x = 0$, $C_-$ and $C_+$ are independent.',
        correction: 'Specify a single connected interval before equating two antiderivatives up to $+C$.',
      },
      {
        id: 'm01-trap-equiv-form',
        trap: 'Panicking when your answer $-\\cos^2 x + C$ does not literally match the option $\\sin^2 x + C$.',
        whyWrong: '$\\sin^2 x$ and $-\\cos^2 x$ differ by constant $1$, so they belong to the exact same family.',
        correction: 'Check difference $F_1(x) - F_2(x)$: any constant difference means equivalent antiderivatives.',
      },
    ],
    rapidRecall: [
      'd/dx[∫ f(x)dx] = f(x) while ∫ F\'(x)dx = F(x) + C',
      'Parallel curves F(x)+C share identical slope f(x₀) at each x₀',
      'MVT uniqueness holds strictly on ONE connected interval',
      'Constants pull outside ∫; variables NEVER pull outside ∫',
      'MCQ check: two answers differing by a constant are equivalent',
    ],
  },

  // ── Module 02: Standard Algebraic Integrals & ln|x| Reciprocal ─────────────
  {
    id: 'integ-mod-02',
    number: 2,
    title: 'Standard Algebraic Integration & Reciprocal ln|x|',
    shortTitle: 'Algebraic & Power Rule',
    priority: 'Very High',
    category: 'Part A · Basic Forms',
    estimatedMinutes: 11,
    conceptSnapshot:
      'Algebraic integrals rely on the Power Rule $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}+C$ for $n \\neq -1$, alongside the critical reciprocal exception $\\int \\frac{1}{x}\\,dx = \\ln|x|+C$. Because integration has no general product or quotient rule, products, radicals, and rational expressions must first be expanded, split term-by-term, rationalized, or reduced via polynomial division before integrating.',
    definitions: [
      {
        term: 'Power Rule for Integration',
        symbol: String.raw`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C`,
        definition: 'Reverses power differentiation for any real exponent except $n = -1$.',
        condition: String.raw`n \neq -1`,
      },
      {
        term: 'Reciprocal Logarithmic Rule',
        symbol: String.raw`\int \frac{dx}{x} = \ln|x| + C`,
        definition: 'Unique antiderivative of $x^{-1}$ on $(-\\infty, 0)$ and $(0, \\infty)$; absolute value $|x|$ handles negative $x$ validly.',
        condition: String.raw`x \neq 0`,
      },
      {
        term: 'Reverse Linear Composition',
        symbol: String.raw`\int (ax+b)^n\,dx = \frac{(ax+b)^{n+1}}{a(n+1)} + C`,
        definition: 'Whenever $x$ is replaced by a linear expression $ax+b$ ($a \\neq 0$), integrate normally and divide by the leading slope $a$.',
        condition: String.raw`a \neq 0,\; n \neq -1`,
      },
    ],
    formulas: [
      {
        id: 'm02-power',
        title: 'General Power & Radical Forms',
        latex: String.raw`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \;(n \neq -1), \qquad \int \frac{dx}{\sqrt{x}} = 2\sqrt{x} + C, \qquad \int \sqrt{x}\,dx = \frac{2}{3}x^{3/2} + C`,
        meaning: 'Convert radicals $x^{p/q}$ and reciprocals $x^{-k}$ to fractional/negative exponents first.',
        commonMistake: 'Writing ∫(1/√x)dx = √x/2 instead of 2√x, or applying power rule to n = -1.',
      },
      {
        id: 'm02-linear-recip',
        title: 'Linear Reciprocal Integral',
        latex: String.raw`\int \frac{dx}{ax+b} = \frac{1}{a}\ln|ax+b| + C \qquad (a \neq 0)`,
        condition: String.raw`ax + b \neq 0`,
        meaning: 'Extends $\\int (1/x)dx = \\ln|x|$ to any shifted/scaled linear denominator.',
        commonMistake: 'Forgetting to divide by $a$, or omitting absolute value $|ax+b|$.',
      },
      {
        id: 'm02-alg-split',
        title: 'Algebraic Term-Splitting & Division Identity',
        latex: String.raw`\int \frac{x^2}{x^2 + 1}\,dx = \int \left(1 - \frac{1}{x^2+1}\right)dx = x - \arctan x + C`,
        meaning: 'Add and subtract denominator constants in the numerator to isolate a polynomial plus a standard fraction.',
      },
    ],
    visualKey: 'basic-trig-exp-integrals-lab',
    visualCaption: 'Slide power exponent n toward -1 to observe the ln|x| domain split across x < 0 and x > 0.',
    propertiesAndPatterns: [
      'Integration has NO direct Quotient Rule $\\int (f/g)\\,dx \\neq (\\int f)/(\\int g)$ and NO direct Product Rule $\\int (fg)\\,dx \\neq (\\int f)(\\int g)$.',
      'Single-term denominators like $\\frac{x^3 - 3x + 5}{\\sqrt{x}}$ should ALWAYS be split term-by-term: $x^{5/2} - 3x^{1/2} + 5x^{-1/2}$.',
      'Surd denominators $\\frac{1}{\\sqrt{x+a} + \\sqrt{x+b}}$ rationalize immediately by multiplying top and bottom by the conjugate $\\sqrt{x+a} - \\sqrt{x+b}$, yielding a constant denominator $a - b$.',
    ],
    comparisonTables: [
      {
        title: 'Algebraic Pre-Integration Simplification Tactics',
        headers: ['Integrand Structure', 'Pre-Integration Action', 'Example Reduction'],
        rows: [
          { cells: ['Product $(ax+b)(cx+d)$', 'Expand polynomial first', '$(x+1)\\sqrt{x} = x^{3/2}+x^{1/2}$'], isLatexCell: [false, false, false] },
          { cells: ['Monomial denominator $\\frac{P(x)}{x^k}$', 'Divide term-by-term', '$\\frac{x^2+1}{x} = x + \\frac{1}{x}$'], isLatexCell: [false, false, false] },
          { cells: ['Rational $\\deg P \\ge \\deg Q$', 'Add/subtract or divide', '$\\frac{x}{x+1} = 1 - \\frac{1}{x+1}$'], isLatexCell: [false, false, false] },
          { cells: ['Surd sum $\\frac{1}{\\sqrt{x+1}+\\sqrt{x}}$', 'Multiply by conjugate', '$\\sqrt{x+1} - \\sqrt{x}$'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: '1/√x Speed Anchor',
        technique: 'Memorize $\\int \\frac{dx}{\\sqrt{x}} = 2\\sqrt{x} + C$ and $\\int \\frac{dx}{x^2} = -\\frac{1}{x} + C$ directly — they appear constantly inside substitutions.',
        latex: String.raw`\int \frac{dx}{\sqrt{ax+b}} = \frac{2\sqrt{ax+b}}{a} + C`,
      },
      {
        title: 'Numerator Match Trick',
        technique: 'For $\\int \\frac{x + c}{x + d}\\,dx$, immediately rewrite as $\\frac{(x+d) + (c-d)}{x+d} = 1 + \\frac{c-d}{x+d}$ in one line without long division.',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int \\frac{dx}{\\sqrt{x+3} + \\sqrt{x+1}}$.',
        steps: [
          'Multiply numerator and denominator by conjugate $\\sqrt{x+3} - \\sqrt{x+1}$.',
          'Denominator simplifies: $(x+3) - (x+1) = 2$.',
          'Integral becomes $\\frac{1}{2}\\int \\left[(x+3)^{1/2} - (x+1)^{1/2}\\right]dx$.',
          'Apply power rule: $\\frac{1}{2} \\cdot \\frac{2}{3}\\left[(x+3)^{3/2} - (x+1)^{3/2}\\right] + C = \\frac{1}{3}\\left[(x+3)^{3/2} - (x+1)^{3/2}\\right] + C$.',
        ],
        takeaway: 'Conjugate rationalization collapses sums of square roots in denominators when the inside difference is constant.',
      },
    ],
    traps: [
      {
        id: 'm02-trap-omitting-abs',
        trap: 'Writing $\\int \\frac{dx}{x} = \\ln x + C$ without absolute value bars.',
        whyWrong: 'On negative intervals like $[-3, -1]$, $\\ln x$ is undefined in $\\mathbb{R}$, whereas $\\ln|x| = \\ln(-x)$ is real and differentiates to $(-1)/(-x) = 1/x$.',
        correction: 'Always write $\\ln|x| + C$ unless the problem explicitly restricts $x > 0$.',
        latex: String.raw`\int_{-3}^{-1} \frac{dx}{x} = \left[\ln|x|\right]_{-3}^{-1} = \ln 1 - \ln 3 = -\ln 3`,
      },
      {
        id: 'm02-trap-quotient-split',
        trap: 'Evaluating $\\int \\frac{x+1}{x^2+1}\\,dx$ as $\\frac{\\int (x+1)\\,dx}{\\int (x^2+1)\\,dx}$.',
        whyWrong: 'Integration never distributes across division or multiplication.',
        correction: 'Split numerator over denominator: $\\frac{x}{x^2+1} + \\frac{1}{x^2+1} \\to \\frac{1}{2}\\ln(x^2+1) + \\arctan x + C$.',
      },
    ],
    rapidRecall: [
      '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C strictly for n ≠ −1',
      '∫ (1/x) dx = ln|x| + C (NEVER forget absolute value |x|)',
      '∫ 1/√x dx = 2√x + C and ∫ 1/x² dx = −1/x + C',
      '∫ f(ax+b)dx = F(ax+b)/a + C (divide by linear coefficient a)',
      'Rationalize √A + √B denominators before integrating',
    ],
  },

  // ── Module 03: Standard Trigonometric, Exponential & Logarithmic Integrals ─
  {
    id: 'integ-mod-03',
    number: 3,
    title: 'Standard Trigonometric, Exponential & Logarithmic Integrals',
    shortTitle: 'Trig, Exp & Log Integrals',
    priority: 'Very High',
    category: 'Part A · Basic Forms',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Every elementary trigonometric and exponential derivative rule flips into an exact integral identity, supplemented by four logarithmic antiderivatives for $\\tan x$, $\\cot x$, $\\sec x$, and $\\csc x$. Watch signs carefully ($\int \\sin x\\,dx = -\\cos x + C$), divide by $\\ln a$ for $\\int a^x\\,dx$, and recognize the universal logarithmic derivative pattern $\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$.',
    definitions: [
      {
        term: 'Core Six Trig Reversals',
        symbol: String.raw`\sin,\;\cos,\;\sec^2,\;\csc^2,\;\sec\tan,\;\csc\cot`,
        definition: 'The six trigonometric integrands whose primitives follow directly by inverting elementary derivative tables.',
      },
      {
        term: 'Logarithmic Trig Quartet',
        symbol: String.raw`\int \tan,\;\int \cot,\;\int \sec,\;\int \csc`,
        definition: 'Primitives expressible via natural logarithms of trig functions derived by $u$-substitution or conjugate multiplication.',
      },
      {
        term: 'Logarithmic Derivative Pattern',
        symbol: String.raw`\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C`,
        definition: 'Whenever the numerator is the exact derivative of the denominator, the integral immediately equals $\\ln|\\text{denominator}| + C$.',
        condition: String.raw`f(x) \neq 0`,
      },
      {
        term: 'General Exponential Integral',
        symbol: String.raw`\int a^x\,dx = \frac{a^x}{\ln a} + C`,
        definition: 'Antiderivative of base-$a$ exponential; requires division by $\\ln a$.',
        condition: String.raw`a > 0,\; a \neq 1`,
      },
    ],
    formulas: [
      {
        id: 'm03-trig-six',
        title: 'Six Direct Trigonometric Antiderivatives',
        latex: String.raw`\begin{aligned}
\int \sin x\,dx &= -\cos x + C, & \int \cos x\,dx &= \sin x + C, \\
\int \sec^2 x\,dx &= \tan x + C, & \int \csc^2 x\,dx &= -\cot x + C, \\
\int \sec x\tan x\,dx &= \sec x + C, & \int \csc x\cot x\,dx &= -\csc x + C
\end{aligned}`,
        meaning: 'Integrals producing co-functions ($\\cos, \\cot, \\csc$) ALWAYS carry a negative sign!',
        commonMistake: 'Writing ∫ sin x dx = +cos x or ∫ csc² x dx = +cot x.',
      },
      {
        id: 'm03-trig-log',
        title: 'Four Logarithmic Trigonometric Integrals',
        latex: String.raw`\begin{aligned}
\int \tan x\,dx &= \ln|\sec x| + C = -\ln|\cos x| + C, \\
\int \cot x\,dx &= \ln|\sin x| + C, \\
\int \sec x\,dx &= \ln|\sec x + \tan x| + C = \ln\left|\tan\left(\frac{\pi}{4} + \frac{x}{2}\right)\right| + C, \\
\int \csc x\,dx &= \ln|\csc x - \cot x| + C = \ln\left|\tan\frac{x}{2}\right| + C
\end{aligned}`,
        meaning: 'Equivalent trig-log forms differ at most by trig identities; both $\\sec x$ and $\\csc x$ forms appear in IAT options.',
        commonMistake: 'Confusing ∫ sec x dx = ln|sec x + tan x| with ∫ sec² x dx = tan x.',
      },
      {
        id: 'm03-exp-log',
        title: 'Exponential & Logarithmic Standard Integrals',
        latex: String.raw`\int e^{kx}\,dx = \frac{e^{kx}}{k} + C, \quad \int a^x\,dx = \frac{a^x}{\ln a} + C \;(a>0,a\neq 1), \quad \int \ln x\,dx = x\ln x - x + C`,
        meaning: 'Remember $\\int 1^x\\,dx = \\int 1\\,dx = x + C$ separately (never divide by $\\ln 1 = 0$), and $\\int \\log_a x\\,dx = \\frac{x\\ln x - x}{\\ln a} + C$.',
        commonMistake: 'Writing ∫ 2ˣ dx = 2ˣ ln 2 (multiplying instead of dividing by ln 2), or writing ∫ ln x dx = 1/x.',
      },
    ],
    visualKey: 'basic-trig-exp-integrals-lab',
    visualCaption: 'Switch between Trig & Exp reversal pairs and test the base a = 1 singularity in ∫ aˣ dx.',
    propertiesAndPatterns: [
      'Sign Mnemonic for Trig Integrals: Whenever the RESULT starts with "co-" ($-\\cos x, -\\cot x, -\\csc x$), the integral carries a MINUS sign!',
      'Proof of $\\int \\sec x\\,dx$: multiply top & bottom by $(\\sec x + \\tan x)$ to obtain $\\int \\frac{\\sec^2 x + \\sec x\\tan x}{\\sec x + \\tan x}\\,dx$, an exact $f\'/f$ form giving $\\ln|\\sec x + \\tan x| + C$.',
      'Exponential log identity rescue: simplify $e^{k\\ln x} = x^k$ and $a^{\\log_a g(x)} = g(x)$ BEFORE integrating!',
    ],
    comparisonTables: [
      {
        title: 'Trig Integral Equivalent Forms (IAT Option Matcher)',
        headers: ['Integral', 'Standard Sec/Cos Form', 'Half-Angle Tangent Form'],
        rows: [
          { cells: ['$\\int \\sec x\\,dx$', '$\\ln|\\sec x + \\tan x| + C$', '$\\ln\\left|\\tan\\left(\\frac{\\pi}{4} + \\frac{x}{2}\\right)\\right| + C$'], isLatexCell: [false, false, false] },
          { cells: ['$\\int \\csc x\\,dx$', '$\\ln|\\csc x - \\cot x| + C$', '$\\ln\\left|\\tan\\frac{x}{2}\\right| + C$'], isLatexCell: [false, false, false] },
          { cells: ['$\\int \\tan x\\,dx$', '$\\ln|\\sec x| + C$', '$-\\ln|\\cos x| + C$'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Base-Change Speed Formula for log_a x',
        technique: 'Convert $\\log_a x = \\frac{\\ln x}{\\ln a}$ and factor out $\\frac{1}{\\ln a}$ immediately.',
        latex: String.raw`\int \log_a x\,dx = \frac{x(\ln x - 1)}{\ln a} + C`,
      },
      {
        title: 'e^(ln f(x)) Pre-Simplification',
        technique: 'Never integrate $e^{2\\ln x}$ directly with chain guesses — simplify $e^{2\\ln x} = x^2 \\implies \\frac{x^3}{3} + C$ instantly ($x > 0$).',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int \\left(3^x + \\frac{e^{2x} - 1}{e^x}\\right) dx$.',
        steps: [
          'Split the second fraction: $\\frac{e^{2x} - 1}{e^x} = e^x - e^{-x}$.',
          'Integrate term-by-term: $\\int 3^x\\,dx = \\frac{3^x}{\\ln 3}$, $\\int e^x\\,dx = e^x$, $\\int (-e^{-x})\\,dx = +e^{-x}$.',
          'Final answer: $\\frac{3^x}{\\ln 3} + e^x + e^{-x} + C$.',
        ],
        takeaway: 'Divide exponentials by $\\ln(\\text{base})$ and split exponential numerators over monomial exponential denominators.',
      },
    ],
    traps: [
      {
        id: 'm03-trap-sin-sign',
        trap: 'Writing $\\int \\sin x\\,dx = \\cos x + C$ or $\\int \\csc^2 x\\,dx = \\cot x + C$.',
        whyWrong: 'Differentiating $+\\cos x$ gives $-\\sin x$, not $+\\sin x$.',
        correction: 'Keep the minus sign on co-function antiderivatives: $-\\cos x, -\\cot x, -\\csc x$.',
      },
      {
        id: 'm03-trap-lnx-deriv',
        trap: 'Confusing $\\int \\ln x\\,dx$ with $\\frac{1}{x}$.',
        whyWrong: '$1/x$ is the DERIVATIVE of $\\ln x$; its antiderivative is $x\\ln x - x + C$.',
        correction: 'Use $\\int \\ln x\\,dx = x\\ln x - x + C$ (verified by Product Rule differentiation).',
      },
      {
        id: 'm03-trap-ax-base1',
        trap: 'Applying $\\frac{a^x}{\\ln a}$ blindly when $a = 1$ or multiplying by $\\ln a$.',
        whyWrong: 'At $a = 1$, $\\ln 1 = 0$ causes division by zero; $1^x \\equiv 1$ integrates to $x + C$.',
        correction: 'Check $a > 0, a \\neq 1$ and DIVIDE by $\\ln a$.',
      },
    ],
    rapidRecall: [
      '∫ sin x dx = −cos x + C; ∫ cos x dx = sin x + C',
      '∫ tan x dx = ln|sec x| + C; ∫ cot x dx = ln|sin x| + C',
      '∫ sec x dx = ln|sec x + tan x| + C = ln|tan(π/4 + x/2)| + C',
      '∫ csc x dx = ln|csc x − cot x| + C = ln|tan(x/2)| + C',
      '∫ aˣ dx = aˣ / ln a + C (a > 0, a ≠ 1)',
      '∫ ln x dx = x ln x − x + C (x > 0)',
    ],
  },

  // ── Module 04: Integration by Substitution ─────────────────────────────────
  {
    id: 'integ-mod-04',
    number: 4,
    title: 'Integration by Substitution (Reversing the Chain Rule)',
    shortTitle: 'Substitution Method',
    priority: 'Very High',
    category: 'Part A · Core Techniques',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Integration by substitution reverses the Chain Rule: $\\frac{d}{dx}[F(g(x))] = f(g(x))g\'(x)$ implies $\\int f(g(x))g\'(x)\\,dx = \\int f(u)\\,du$ via $u = g(x),\\; du = g\'(x)\\,dx$. Substitution succeeds whenever the derivative $g\'(x)$ appears as a multiplicative factor (up to a non-zero constant scalar), or when substituting $u = f(x)$ eliminates radicals or converts an algebraic expression into a clean polynomial.',
    definitions: [
      {
        term: 'u-Substitution Theorem',
        symbol: String.raw`\int f(g(x))g'(x)\,dx = F(g(x)) + C`,
        definition: 'If $u = g(x)$ is differentiable on $I$ and $F\' = f$ on the range of $g$, replacing $g(x)\\to u$ and $g\'(x)dx \\to du$ reduces the integral to $\\int f(u)\\,du$.',
      },
      {
        term: 'Differential Conversion',
        symbol: String.raw`du = g'(x)\,dx`,
        definition: 'Exact algebraic link between the old measure $dx$ and new measure $du$; every $x$ in the integrand and differential must vanish after substitution.',
      },
      {
        term: 'Power-Chain Pattern',
        symbol: String.raw`\int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C`,
        definition: 'Immediate Chain Rule reversal whenever a power of $f(x)$ is multiplied by $f\'(x)$.',
        condition: String.raw`n \neq -1`,
      },
    ],
    formulas: [
      {
        id: 'm04-sub-core',
        title: 'General Chain Rule Reversal',
        latex: String.raw`\int f(g(x))g'(x)\,dx = \int f(u)\,du \qquad \bigl(u = g(x),\; du = g'(x)\,dx\bigr)`,
        meaning: 'Transform BOTH the integrand and $dx$, integrate in $u$, then back-substitute $u = g(x)$ for indefinite integrals.',
        commonMistake: 'Leaving mixed variables $x$ and $u$ inside the same integral or forgetting to convert back to $x$.',
      },
      {
        id: 'm04-log-deriv',
        title: 'Generalized Logarithmic Derivative',
        latex: String.raw`\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C, \qquad \int \frac{f'(x)}{\sqrt{f(x)}}\,dx = 2\sqrt{f(x)} + C`,
        meaning: 'High-frequency IAT shortcuts: spot numerator as derivative of denominator (or radicand).',
      },
      {
        id: 'm04-alg-twin',
        title: 'Biquadratic Algebraic Twin Substitution',
        latex: String.raw`\int \frac{x^2 \pm 1}{x^4 + k x^2 + 1}\,dx \xrightarrow{\div x^2} \int \frac{1 \pm \frac{1}{x^2}}{\left(x \mp \frac{1}{x}\right)^2 + (k \pm 2)}\,dx`,
        meaning: 'Divide numerator and denominator by $x^2$, then set $u = x \\mp \\frac{1}{x}$ so $du = (1 \\pm \\frac{1}{x^2})\\,dx$.',
      },
    ],
    visualKey: 'substitution-pipeline-lab',
    visualCaption: 'Walk through the 4-step u-substitution pipeline, test f′/f detection, and inspect why variable factors cannot cross ∫.',
    propertiesAndPatterns: [
      'Mental Checklist before choosing $u$: (1) Function inside another function (power, root, trig, exp)? (2) Denominator whose derivative sits in the numerator? (3) $\\ln x$ accompanied by $\\frac{1}{x}$? (4) $\\arctan x$ accompanied by $\\frac{1}{1+x^2}$?',
      'Rationalizing substitution: for $\\int \\frac{x}{\\sqrt{ax+b}}\\,dx$ or $\\int x\\sqrt{ax+b}\\,dx$, substitute $u = \\sqrt{ax+b}$ so $u^2 = ax+b$ and $2u\\,du = a\\,dx$, completely removing the radical.',
      'For $\\int \\frac{dx}{x(x^n + 1)}$, multiply numerator and denominator by $x^{n-1}$ (or factor $x^n$ out: $x^{n+1}(1+x^{-n})$) and set $u = x^n + 1$ (or $u = 1 + x^{-n}$)!',
    ],
    comparisonTables: [
      {
        title: 'High-Frequency Substitution Trigger Table',
        headers: ['If Integrand Contains...', 'Try Substitution u =', 'Differential du'],
        rows: [
          { cells: ['$\\ln x$ with $\\frac{1}{x}$', '$u = \\ln x$', '$du = \\frac{1}{x}\\,dx$'], isLatexCell: [false, false, false] },
          { cells: ['$\\arcsin x$ with $\\frac{1}{\\sqrt{1-x^2}}$', '$u = \\arcsin x$', '$du = \\frac{dx}{\\sqrt{1-x^2}}$'], isLatexCell: [false, false, false] },
          { cells: ['$\\arctan x$ with $\\frac{1}{1+x^2}$', '$u = \\arctan x$', '$du = \\frac{dx}{1+x^2}$'], isLatexCell: [false, false, false] },
          { cells: ['$e^{\\tan x} \\sec^2 x$', '$u = \\tan x$', '$du = \\sec^2 x\\,dx$'], isLatexCell: [false, false, false] },
          { cells: ['$\\sqrt{ax+b}$ with linear factor', '$u = \\sqrt{ax+b}$', '$2u\\,du = a\\,dx$'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'One-Line Algebraic Twin Formula',
        technique: 'For $\\int \\frac{x^2 + 1}{x^4 + 1}\\,dx$, divide by $x^2$, choose $t = x - \\frac{1}{x}$ (opposite sign to numerator!), rewrite $x^2 + \\frac{1}{x^2} = t^2 + 2$, and get $\\frac{1}{\\sqrt{2}}\\arctan\\left(\\frac{x^2-1}{\\sqrt{2}x}\\right) + C$.',
        latex: String.raw`u = x - \frac{1}{x} \implies du = \left(1 + \frac{1}{x^2}\right)dx`,
      },
      {
        title: 'x(xⁿ + 1) Denominator Shortcut',
        technique: 'Multiply top and bottom by $x^{n-1}$ and let $u = x^n$: $\\int \\frac{dx}{x(x^n+1)} = \\frac{1}{n}\\ln\\left|\\frac{x^n}{x^n+1}\\right| + C$.',
        latex: String.raw`\int \frac{dx}{x(x^n+1)} = \frac{1}{n}\ln\left|\frac{x^n}{x^n+1}\right| + C`,
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int \\frac{dx}{x\\bigl(1 + (\\ln x)^2\\bigr)}$.',
        steps: [
          'Spot $\\ln x$ alongside $\\frac{1}{x}dx$: let $u = \\ln x$, so $du = \\frac{1}{x}\\,dx$.',
          'Transform integral: $\\int \\frac{du}{1 + u^2} = \\arctan u + C$.',
          'Back-substitute $u = \\ln x$: $\\arctan(\\ln x) + C$.',
        ],
        takeaway: 'Spotting $g\'(x)dx$ paired with an outer function of $g(x)$ collapses nested expressions immediately.',
      },
    ],
    traps: [
      {
        id: 'm04-trap-dx-forget',
        trap: 'Substituting $u = g(x)$ while leaving $dx$ instead of dividing by $g\'(x)$.',
        whyWrong: '$\\int \\cos(3x)\\,dx \\neq \\sin(3x) + C$; differential scaling $dx = du/3$ is mandatory.',
        correction: 'Always write $du = g\'(x)\\,dx$ explicitly and eliminate every $x$ and $dx$ before integrating.',
      },
      {
        id: 'm04-trap-backsub',
        trap: 'Leaving the final indefinite integral answer in terms of $u$ instead of $x$.',
        whyWrong: 'An indefinite integral in $dx$ must be a function of $x$.',
        correction: 'Always perform the final back-substitution $u \\mapsto g(x)$.',
      },
    ],
    rapidRecall: [
      'Spot u = g(x) whose derivative g\'(x) appears (up to a constant factor)',
      '∫ f\'(x)/f(x) dx = ln|f(x)| + C; ∫ f\'(x)/√f(x) dx = 2√f(x) + C',
      'Divide by x² in ∫ (x² ± 1)/(x⁴ + kx² + 1) dx and set t = x ∓ 1/x',
      'Rationalize √(ax+b) via u² = ax + b (2u du = a dx)',
      'Never leave mixed variables (x and u) in the same integral',
    ],
  },

  // ── Module 05: Integration Using Trigonometric Identities ──────────────────
  {
    id: 'integ-mod-05',
    number: 5,
    title: 'Integration Using Trigonometric Identities',
    shortTitle: 'Trig Identities',
    priority: 'Very High',
    category: 'Part A · Core Techniques',
    estimatedMinutes: 12,
    conceptSnapshot:
      'High-degree trigonometric powers and multi-frequency products cannot be integrated by guessing power rules directly. Instead, rewrite them into linear combinations of first-degree trig functions or differential pairs using Pythagorean identities ($\\sin^2 x + \\cos^2 x = 1$, $\\tan^2 x = \\sec^2 x - 1$), power-reduction formulas, product-to-sum identities, odd-power peeling, or the universal half-angle tangent substitution $t = \\tan(x/2)$.',
    definitions: [
      {
        term: 'Half-Angle Power Reduction',
        symbol: String.raw`\sin^2 x = \frac{1-\cos 2x}{2}, \quad \cos^2 x = \frac{1+\cos 2x}{2}`,
        definition: 'Converts squared sine or cosine into first-degree double-angle cosines that integrate trivially.',
      },
      {
        term: 'Odd-Power Peeling Strategy',
        symbol: String.raw`\sin^{2k+1}x\,dx = (1-\cos^2 x)^k \sin x\,dx`,
        definition: 'Saves one odd factor alongside $dx$ as $du$, converting all remaining even powers to the co-function.',
      },
      {
        term: 'Weierstrass t-Substitution',
        symbol: String.raw`t = \tan\frac{x}{2}`,
        definition: 'Rationalizes any rational function of $\\sin x$ and $\\cos x$ (such as $\\frac{1}{a + b\\sin x + c\\cos x}$) into a polynomial rational function of $t$.',
        condition: String.raw`x \neq (2k+1)\pi`,
      },
    ],
    formulas: [
      {
        id: 'm05-sq-reduction',
        title: 'Squared Trigonometric Reductions',
        latex: String.raw`\begin{aligned}
\int \sin^2 x\,dx &= \frac{x}{2} - \frac{\sin 2x}{4} + C, &
\int \cos^2 x\,dx &= \frac{x}{2} + \frac{\sin 2x}{4} + C, \\
\int \tan^2 x\,dx &= \tan x - x + C, &
\int \cot^2 x\,dx &= -\cot x - x + C
\end{aligned}`,
        meaning: 'Memorize $\\tan^2 x = \\sec^2 x - 1$ and $\\cot^2 x = \\csc^2 x - 1$ to avoid the false power-rule trap.',
        commonMistake: 'Writing ∫ sin² x dx = sin³ x / 3 or ∫ tan² x dx = tan³ x / 3.',
      },
      {
        id: 'm05-prod-sum',
        title: 'Product-to-Sum Identities',
        latex: String.raw`\begin{aligned}
2\sin A\cos B &= \sin(A+B) + \sin(A-B), \\
2\cos A\cos B &= \cos(A+B) + \cos(A-B), \\
2\sin A\sin B &= \cos(A-B) - \cos(A+B)
\end{aligned}`,
        meaning: 'Converts products with distinct frequencies $m \\neq n$ into sums/differences before integrating.',
        commonMistake: 'Forgetting the 1/2 pre-factor or reversing the sign in 2 sin A sin B = cos(A−B) − cos(A+B).',
      },
      {
        id: 'm05-weierstrass',
        title: 'Universal Half-Angle Substitution (t = tan(x/2))',
        latex: String.raw`t = \tan\frac{x}{2} \implies \sin x = \frac{2t}{1+t^2}, \quad \cos x = \frac{1-t^2}{1+t^2}, \quad dx = \frac{2\,dt}{1+t^2}`,
        meaning: 'Turns $\\int \\frac{dx}{a + b\\sin x + c\\cos x}$ into a standard quadratic integral in $t$.',
      },
    ],
    visualKey: 'trig-identity-reduction-lab',
    visualCaption: 'Compare the original trig waveform against its decomposed double-angle or product-to-sum identity and live antiderivative.',
    propertiesAndPatterns: [
      'For $\\int \\sin^m x \\cos^n x\\,dx$: if $m$ is odd, peel $\\sin x\\,dx$ and set $u = \\cos x$; if $n$ is odd, peel $\\cos x\\,dx$ and set $u = \\sin x$; if BOTH $m, n$ are even, apply half-angle power reduction repeatedly (or $\\sin x\\cos x = \\frac{1}{2}\\sin 2x$).',
      'For $\\int \\tan^m x \\sec^n x\\,dx$: if $n$ is EVEN, peel $\\sec^2 x\\,dx$ and set $u = \\tan x$ (using $\\sec^2 = 1 + \\tan^2$); if $m$ is ODD, peel $\\sec x\\tan x\\,dx$ and set $u = \\sec x$ (using $\\tan^2 = \\sec^2 - 1$).',
      'For $\\int \\frac{dx}{a\\sin^2 x + b\\cos^2 x + c}$, divide numerator and denominator by $\\cos^2 x$ (replacing $1$ by $\\sec^2 x$ in numerator and $1/\\cos^2 x = 1 + \\tan^2 x$ in denominator) and substitute $u = \\tan x$ — NEVER use $t = \\tan(x/2)$ when only squares appear!',
    ],
    comparisonTables: [
      {
        title: 'Trig Power & Rational Decision Matrix',
        headers: ['Pattern', 'Parity / Structure', 'Winning Move'],
        rows: [
          { cells: ['$\\int \\sin^m x \\cos^n x\\,dx$', '$m$ odd (or $n$ odd)', 'Peel $\\sin x\\,dx$ ($u=\\cos x$) or $\\cos x\\,dx$ ($u=\\sin x$)'], isLatexCell: [false, false, false] },
          { cells: ['$\\int \\sin^m x \\cos^n x\\,dx$', 'Both $m, n$ even', 'Half-angle reduction ($\\frac{1\\pm\\cos 2x}{2}$)'], isLatexCell: [false, false, false] },
          { cells: ['$\\int \\tan^m x \\sec^n x\\,dx$', '$n$ even / $m$ odd', '$n$ even $\\to u=\\tan x$; $m$ odd $\\to u=\\sec x$'], isLatexCell: [false, false, false] },
          { cells: ['$\\frac{1}{a\\sin^2 x + b\\cos^2 x + c}$', 'Even powers of sin/cos', 'Divide top & bottom by $\\cos^2 x$, set $u = \\tan x$'], isLatexCell: [false, false, false] },
          { cells: ['$\\frac{1}{a + b\\sin x + c\\cos x}$', 'Linear in sin/cos', 'Use $t = \\tan(x/2)$ ($dx = \\frac{2dt}{1+t^2}$)'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Triple-Angle Shortcut for sin³x and cos³x',
        technique: 'Either peel $\\sin x(1-\\cos^2 x)$ or use $\\sin 3x = 3\\sin x - 4\\sin^3 x \\implies \\sin^3 x = \\frac{3\\sin x - \\sin 3x}{4}$.',
        latex: String.raw`\int \sin^3 x\,dx = -\cos x + \frac{\cos^3 x}{3} + C`,
      },
      {
        title: 'Instant (a sin x + b cos x) / (c sin x + d cos x) Split',
        technique: 'Write Numerator $= \\lambda(\\text{Denominator}) + \\mu(\\text{Denominator}\')$ to get $\\lambda x + \\mu\\ln|\\text{Denominator}| + C$ directly!',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int \\frac{dx}{2 + \\cos x}$.',
        steps: [
          'Substitute $t = \\tan(x/2)$, so $\\cos x = \\frac{1-t^2}{1+t^2}$ and $dx = \\frac{2\\,dt}{1+t^2}$.',
          'Simplify integrand: $\\int \\frac{2\\,dt}{2(1+t^2) + (1-t^2)} = \\int \\frac{2\\,dt}{3 + t^2}$.',
          'Integrate arctan form ($a = \\sqrt{3}$): $\\frac{2}{\\sqrt{3}}\\arctan\\left(\\frac{t}{\\sqrt{3}}\\right) + C = \\frac{2}{\\sqrt{3}}\\arctan\\left(\\frac{\\tan(x/2)}{\\sqrt{3}}\\right) + C$.',
        ],
        takeaway: 'Linear $\\sin x, \\cos x$ denominators reduce directly to $\\int \\frac{dt}{A t^2 + B t + C}$ under $t = \\tan(x/2)$.',
      },
    ],
    traps: [
      {
        id: 'm05-trap-tan2-power',
        trap: 'Integrating $\\tan^2 x$ as $\\frac{\\tan^3 x}{3}$.',
        whyWrong: 'Power rule requires the inner derivative $\\sec^2 x\\,dx$ to be present.',
        correction: 'Rewrite $\\tan^2 x = \\sec^2 x - 1$, giving $\\tan x - x + C$.',
      },
      {
        id: 'm05-trap-mn-equal',
        trap: 'Using $\\frac{\\cos((m-n)x)}{2(m-n)}$ when $m = n$ in product-to-sum.',
        whyWrong: 'Division by $m - n = 0$ is invalid when frequencies match.',
        correction: 'For $m = n$, $\\sin(mx)\\cos(mx) = \\frac{1}{2}\\sin(2mx) \\implies -\\frac{\\cos(2mx)}{4m} + C$.',
      },
    ],
    rapidRecall: [
      'sin²x = (1−cos 2x)/2; cos²x = (1+cos 2x)/2; tan²x = sec²x − 1',
      'Peel ONE factor from odd power of sin/cos; set u = co-function',
      'tan^m x sec^n x: n even ⇒ u = tan x; m odd ⇒ u = sec x',
      '1/(a sin²x + b cos²x): divide top & bottom by cos²x, let u = tan x',
      '1/(a + b sin x + c cos x): use t = tan(x/2), dx = 2dt/(1+t²)',
    ],
  },

  // ── Module 06: Integration by Partial Fractions ────────────────────────────
  {
    id: 'integ-mod-06',
    number: 6,
    title: 'Integration by Partial Fractions',
    shortTitle: 'Partial Fractions',
    priority: 'Very High',
    category: 'Part A · Core Techniques',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Every real rational function $\\frac{P(x)}{Q(x)}$ can be integrated systematically once reduced to a proper fraction ($\\deg P < \\deg Q$). If $\\deg P \\ge \\deg Q$, first perform Polynomial Long Division to write $\\frac{P(x)}{Q(x)} = S(x) + \\frac{R(x)}{Q(x)}$, then factor $Q(x)$ over $\\mathbb{R}$ into linear and irreducible quadratic powers and match the partial fraction template.',
    definitions: [
      {
        term: 'Proper vs. Improper Rational',
        symbol: String.raw`\deg P < \deg Q \quad \text{vs.} \quad \deg P \ge \deg Q`,
        definition: 'Partial fraction decomposition applies STRICTLY to proper rational functions ($\\deg P < \\deg Q$). Improper fractions require polynomial long division first.',
      },
      {
        term: 'Irreducible Quadratic Factor',
        symbol: String.raw`ax^2 + bx + c \quad (\Delta = b^2 - 4ac < 0)`,
        definition: 'A quadratic polynomial with no real roots; its partial fraction numerator MUST be linear ($Ax + B$).',
      },
      {
        term: 'Heaviside Cover-Up Method',
        symbol: String.raw`A_k = \left.\frac{P(x)}{Q'(x)}\right|_{x=r_k}`,
        definition: 'Instant coefficient extraction for non-repeated linear factors $(x - r_k)$: cover $(x - r_k)$ in $Q(x)$ and evaluate at $x = r_k$.',
      },
    ],
    formulas: [
      {
        id: 'm06-improper-div',
        title: 'Mandatory Long Division Gate',
        latex: String.raw`\deg P \ge \deg Q \implies \frac{P(x)}{Q(x)} = \text{Quotient } S(x) + \frac{\text{Remainder } R(x)}{Q(x)} \qquad (\deg R < \deg Q)`,
        meaning: 'Always verify $\\deg P < \\deg Q$ before setting up partial fraction constants $A, B, C$.',
        commonMistake: 'Writing (x³)/(x²−1) = A/(x−1) + B/(x+1) without first dividing out x.',
      },
      {
        id: 'm06-four-templates',
        title: 'Complete Proper Partial Fraction Templates',
        latex: String.raw`\begin{aligned}
\frac{1}{(x-a)(x-b)} &\to \frac{A}{x-a} + \frac{B}{x-b}, \\
\frac{px+q}{(x-a)^k} &\to \frac{A_1}{x-a} + \frac{A_2}{(x-a)^2} + \dots + \frac{A_k}{(x-a)^k}, \\
\frac{px+q}{(x-a)(x^2+bx+c)} &\to \frac{A}{x-a} + \frac{Bx+C}{x^2+bx+c} \quad (\Delta < 0)
\end{aligned}`,
        meaning: 'Repeated factors require every power from $1$ up to multiplicity $k$; irreducible quadratics require linear numerators $Bx + C$.',
      },
      {
        id: 'm06-quad-integration',
        title: 'Integrating the Irreducible Quadratic Component',
        latex: String.raw`\int \frac{Bx + C}{x^2 + a^2}\,dx = \frac{B}{2}\ln(x^2 + a^2) + \frac{C}{a}\arctan\frac{x}{a} + C_0`,
        meaning: 'Split $Bx + C$ into $\\frac{Bx}{x^2+a^2}$ (logarithmic) plus $\\frac{C}{x^2+a^2}$ (arctangent).',
      },
    ],
    visualKey: 'partial-fraction-decomp-lab',
    visualCaption: 'Check deg(P) vs deg(Q), compare valid vs broken templates, and inspect vertical pole branches of rational functions.',
    propertiesAndPatterns: [
      'Always factor the denominator COMPLETELY over $\\mathbb{R}$ before selecting a template (for instance, $x^3 - 1 = (x-1)(x^2+x+1)$ and $x^4 + 1 = (x^2+\\sqrt{2}x+1)(x^2-\\sqrt{2}x+1)$).',
      'Even-power algebraic shortcut: if EVERY power of $x$ in both numerator and denominator is EVEN (e.g. $\\frac{x^2 + 1}{(x^2+2)(x^2+3)}$), set $y = x^2$ purely for algebraic decomposition — NEVER convert $dx$ to $dy$ during the algebra step!',
      'Factor-trick shortcut for $\\int \\frac{dx}{x(x^n+1)}$ or $\\int \\frac{dx}{(x-a)(x-b)}$: $\\frac{1}{(x-a)(x-b)} = \\frac{1}{a-b}\\left(\\frac{1}{x-a} - \\frac{1}{x-b}\\right)$.',
    ],
    comparisonTables: [
      {
        title: '5 Rational Decomposition Cases at a Glance',
        headers: ['Case', 'Denominator Structure', 'Partial Fraction Setup'],
        rows: [
          { cells: ['1. Improper', '$\\deg P \\ge \\deg Q$', 'Long division $S(x) + R(x)/Q(x)$ first'], isLatexCell: [false, false, false] },
          { cells: ['2. Distinct Linear', '$(x-a)(x-b)$', '$\\frac{A}{x-a} + \\frac{B}{x-b}$'], isLatexCell: [false, false, false] },
          { cells: ['3. Repeated Linear', '$(x-a)^3$', '$\\frac{A}{x-a} + \\frac{B}{(x-a)^2} + \\frac{C}{(x-a)^3}$'], isLatexCell: [false, false, false] },
          { cells: ['4. Irreducible Quad', '$(x-a)(x^2+bx+c)$', '$\\frac{A}{x-a} + \\frac{Bx+C}{x^2+bx+c}$'], isLatexCell: [false, false, false] },
          { cells: ['5. Repeated Quad', '$(x^2+bx+c)^2$', '$\\frac{Ax+B}{x^2+bx+c} + \\frac{Cx+D}{(x^2+bx+c)^2}$'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Temporary y = x² Algebraic Split',
        technique: 'Decompose $\\frac{x^2}{(x^2+1)(x^2+4)}$ by writing $\\frac{y}{(y+1)(y+4)} = \\frac{-1/3}{y+1} + \\frac{4/3}{y+4}$, then immediately put $y = x^2$ back BEFORE integrating in $dx$!',
        latex: String.raw`\int \frac{x^2\,dx}{(x^2+1)(x^2+4)} = -\frac{1}{3}\arctan x + \frac{2}{3}\arctan\frac{x}{2} + C`,
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int \\frac{x^3}{x^2 - 1}\\,dx$.',
        steps: [
          'Check degree: $\\deg P = 3 \\ge \\deg Q = 2$ (IMPROPER!).',
          'Divide: $x^3 = x(x^2 - 1) + x \\implies \\frac{x^3}{x^2-1} = x + \\frac{x}{x^2-1}$.',
          'Integrate polynomial $x \\to \\frac{x^2}{2}$ and $f\'/f$ term $\\frac{x}{x^2-1} = \\frac{1}{2}\\frac{2x}{x^2-1} \\to \\frac{1}{2}\\ln|x^2-1|$.',
          'Final answer: $\\frac{x^2}{2} + \\frac{1}{2}\\ln|x^2-1| + C$.',
        ],
        takeaway: 'Never bypass the degree check $\\deg P < \\deg Q$; polynomial division instantly exposes the missing polynomial antiderivative.',
      },
    ],
    traps: [
      {
        id: 'm06-trap-improper',
        trap: 'Applying partial fractions when $\\deg P \\ge \\deg Q$ without polynomial long division.',
        whyWrong: 'A proper partial fraction sum decays as $1/x$ as $x\\to\\infty$ and can never equal a polynomial quotient.',
        correction: 'Divide $P(x)$ by $Q(x)$ first whenever $\\deg P \\ge \\deg Q$.',
      },
      {
        id: 'm06-trap-repeated-skip',
        trap: 'Writing only $\\frac{A}{(x-1)^2}$ for a repeated factor $(x-1)^2$ and omitting $\\frac{B}{x-1}$.',
        whyWrong: 'You need $k$ independent constants for a denominator of degree $k$.',
        correction: 'Include all ascending powers $\\frac{A_1}{x-a} + \\frac{A_2}{(x-a)^2} + \\dots + \\frac{A_k}{(x-a)^k}$.',
      },
      {
        id: 'm06-trap-quad-const',
        trap: 'Putting only constant $B$ instead of $Bx + C$ over an irreducible quadratic $(x^2+bx+c)$.',
        whyWrong: 'An irreducible quadratic of degree 2 requires a general degree-1 numerator $Bx + C$.',
        correction: 'Always use $Bx + C$ above every irreducible quadratic factor.',
      },
    ],
    rapidRecall: [
      'Check deg P < deg Q FIRST; if deg P ≥ deg Q, do polynomial long division',
      'Repeated linear (x−a)ᵏ needs k terms: powers 1 through k',
      'Irreducible quadratic (Δ < 0) ALWAYS takes linear numerator Bx + C',
      'Heaviside cover-up extracts distinct linear coefficients in 5 seconds',
      'For all-even powers in x, set y = x² algebraically only (keep dx!)',
    ],
  },

  // ── Module 07: Integration by Parts, ILATE & Special Exponential Forms ───
  {
    id: 'integ-mod-07',
    number: 7,
    title: 'Integration by Parts, ILATE & Special Exponential Forms',
    shortTitle: 'By Parts & ILATE',
    priority: 'Very High',
    category: 'Part A · Core Techniques',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Integration by Parts (IBP) reverses the Product Rule: $\\int u\\,dv = uv - \\int v\\,du$. Choosing $u$ (to differentiate) and $dv$ (to integrate) follows the ILATE priority order: Inverse trig ($I$) $>$ Logarithmic ($L$) $>$ Algebraic ($A$) $>$ Trigonometric ($T$) $>$ Exponential ($E$). Repeated polynomial-times-transcendental integrals collapse via the Tabular (DI) method, exponential-trig products yield cyclic equations for $I$, and the high-yield identity $\\int e^x[f(x)+f\'(x)]\\,dx = e^x f(x)+C$ resolves complex fractions in one line.',
    definitions: [
      {
        term: 'Integration by Parts Formula',
        symbol: String.raw`\int u\,dv = u v - \int v\,du`,
        definition: 'Reverses $\\frac{d}{dx}(uv) = u\\,v\' + v\\,u\'$, trading an integral of $u\\,v\'$ for an easier integral of $v\\,u\'$.',
      },
      {
        term: 'ILATE Priority Heuristic',
        symbol: String.raw`\text{I} > \text{L} > \text{A} > \text{T} > \text{E}`,
        definition: 'Pick $u$ as the function appearing EARLIER in Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential.',
      },
      {
        term: 'Special Exponential Cancel Form',
        symbol: String.raw`\int e^x\left[f(x) + f'(x)\right]dx = e^x f(x) + C`,
        definition: 'Exact Product Rule antiderivative arising when IBP on $\\int e^x f(x)\\,dx$ cancels $\\int e^x f\'(x)\\,dx$.',
      },
    ],
    formulas: [
      {
        id: 'm07-ibp-std',
        title: 'Standard IBP & Unity Trick',
        latex: String.raw`\int u(x)v(x)\,dx = u(x)\int v(x)\,dx - \int\left[u'(x)\int v(x)\,dx\right]dx`,
        meaning: 'For standalone $\\ln x$, $\\arcsin x$, $\\arccos x$, or $\\arctan x$, rewrite integrand as $u(x) \\cdot 1$ with $dv = 1\\,dx$.',
        commonMistake: 'Applying IBP to $\\int \\arcsin x\\,dx$ by trying to integrate $\\arcsin x$ as $dv$.',
      },
      {
        id: 'm07-exp-magic',
        title: 'Special Exponential & Scaled Forms',
        latex: String.raw`\int e^x\left[f(x) + f'(x)\right]dx = e^x f(x) + C, \qquad \int e^{kx}\left[kf(x) + f'(x)\right]dx = e^{kx}f(x) + C`,
        meaning: 'Instant 1-line resolution for IISER IAT favorite exponential-rational products.',
        commonMistake: 'Missing a minus sign in $f\'(x)$ — e.g. $(1/x)\' = -1/x^2$, NOT $+1/x^2$!',
      },
      {
        id: 'm07-cyclic-exp-trig',
        title: 'Cyclic Exponential-Trig Integrals',
        latex: String.raw`\begin{aligned}
\int e^{ax}\sin(bx)\,dx &= \frac{e^{ax}}{a^2+b^2}\bigl(a\sin bx - b\cos bx\bigr) + C, \\
\int e^{ax}\cos(bx)\,dx &= \frac{e^{ax}}{a^2+b^2}\bigl(a\cos bx + b\sin bx\bigr) + C
\end{aligned}`,
        meaning: 'Two consecutive IBP passes with consistent $u$-choice regenerate the original integral $I$; solve $(1 + b^2/a^2)I = \\dots$.',
      },
      {
        id: 'm07-sec3-xfx',
        title: 'Secant-Cubed & Product Cancellation Form',
        latex: String.raw`\int \sec^3 x\,dx = \frac{1}{2}\left(\sec x\tan x + \ln|\sec x + \tan x|\right) + C, \qquad \int \left[f(x) + x f'(x)\right]dx = x f(x) + C`,
        meaning: '$\\sec^3 x$ uses cyclic IBP ($u=\\sec x, dv=\\sec^2 x\\,dx$); $\\int[f(x)+xf\'(x)]dx$ reverses $(xf(x))\'$.',
      },
    ],
    visualKey: 'integration-by-parts-ilate-lab',
    visualCaption: 'Test ILATE vs anti-ILATE assignments, step through Bernoulli Tabular DI ladders, and visualize eˣ[f(x)+f′(x)].',
    propertiesAndPatterns: [
      'Why ILATE works: $I$ and $L$ have simple algebraic derivatives ($\frac{1}{x}, \\frac{1}{1+x^2}$) while lacking elementary/simple integrals, so they belong in $u$; $A$ drops degree to $0$ when differentiated; $T$ and $E$ integrate endlessly without complexity explosion.',
      'Golden Rule for Cyclic IBP ($\\int e^{ax}\\sin bx\\,dx$): keep the SAME family choice ($u = e^{ax}$ both times, OR $u = \\sin bx$ then $\\cos bx$ both times). Swapping families on pass 2 yields $I = I$ (useless $0 = 0$ tautology!).',
      'Watch for hidden $e^x[f(x)+f\'(x)]$ disguises: $\\int \\frac{x e^x}{(x+1)^2}\\,dx$, $\\int e^x\\left(\\frac{1 + \\sin x}{1 + \\cos x}\\right)dx$ (using half-angle identities $\\frac{1}{2}\\sec^2(x/2) + \\tan(x/2)$!), and $\\int \\left(\\frac{1}{\\ln x} - \\frac{1}{(\\ln x)^2}\\right)dx$ (substitute $x = e^t \\implies \\int e^t(1/t - 1/t^2)dt$).',
    ],
    comparisonTables: [
      {
        title: 'IBP Sub-Pattern Selection Matrix',
        headers: ['Integrand Type', 'Optimal u & dv', 'Result Pattern'],
        rows: [
          { cells: ['Single Inverse / Log: $\\arcsin x, \\ln x$', '$u = \\arcsin x, \\; dv = 1\\,dx$', '$x\\arcsin x + \\sqrt{1-x^2} + C$'], isLatexCell: [false, false, false] },
          { cells: ['Polynomial $\\times$ Exp/Trig: $x^3 e^{2x}$', 'Tabular DI Ladder ($D: x^3, I: e^{2x}$)', 'Alternating signs until $D = 0$'], isLatexCell: [false, false, false] },
          { cells: ['Exp $\\times$ Trig: $e^{ax}\\cos bx$', 'Cyclic IBP twice (consistent $u$)', 'Solve linear equation for $I$'], isLatexCell: [false, false, false] },
          { cells: ['$e^x[f(x) + f\'(x)]$', 'Direct Product Rule recognition', '$e^x f(x) + C$ (1 line!)'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Half-Angle Trick for eˣ(1 + sin x)/(1 + cos x)',
        technique: 'Rewrite $\\frac{1 + 2\\sin(x/2)\\cos(x/2)}{2\\cos^2(x/2)} = \\frac{1}{2}\\sec^2\\frac{x}{2} + \\tan\\frac{x}{2}$, recognize $f(x) = \\tan(x/2),\\; f\'(x) = \\frac{1}{2}\\sec^2(x/2)$, and read off $e^x \\tan(x/2) + C$ in 5 seconds!',
        latex: String.raw`\int e^x\left(\frac{1+\sin x}{1+\cos x}\right)dx = e^x\tan\frac{x}{2} + C`,
      },
      {
        title: 'x = eᵗ Rescue for ln-Only Integrals',
        technique: 'In $\\int \\left(\\frac{1}{\\ln x} - \\frac{1}{(\\ln x)^2}\\right)dx$, setting $t = \\ln x$ gives $dx = e^t dt$, turning it straight into $\\int e^t(t^{-1} - t^{-2})dt = \\frac{x}{\\ln x} + C$!',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int \\frac{x e^x}{(x+1)^2}\\,dx$.',
        steps: [
          'Rewrite numerator $x = (x + 1) - 1$: $\\frac{x}{(x+1)^2} = \\frac{1}{x+1} - \\frac{1}{(x+1)^2}$.',
          'Identify $f(x) = \\frac{1}{x+1}$, whose derivative is $f\'(x) = -\\frac{1}{(x+1)^2}$.',
          'Apply $\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C = \\frac{e^x}{x+1} + C$.',
        ],
        takeaway: 'Splitting $x = (x+c)-c$ reveals hidden $e^x[f(x)+f\'(x)]$ cancellations immediately.',
      },
    ],
    traps: [
      {
        id: 'm07-trap-swapping-cyclic',
        trap: 'Switching your $u$-choice between pass 1 and pass 2 in cyclic IBP.',
        whyWrong: 'Undoing the first pass produces $I = I$ (0 = 0), wasting minutes in a loop.',
        correction: 'Keep the same function class ($E$ or $T$) as $u$ on both passes.',
      },
      {
        id: 'm07-trap-ex-sign',
        trap: 'Claiming $\\int e^x\\left(\\frac{1}{x} + \\frac{1}{x^2}\\right)dx = \\frac{e^x}{x} + C$.',
        whyWrong: '$(1/x)\' = -1/x^2$ (MINUS sign!). With $+1/x^2$, the integral is non-elementary ($\operatorname{Ei}(x)$).',
        correction: 'Verify the exact sign of $f\'(x)$ before applying $e^x f(x) + C$.',
      },
      {
        id: 'm07-trap-tabular-signs',
        trap: 'Forgetting alternating signs ($+, -, +, -$) in Bernoulli Tabular integration.',
        whyWrong: 'Each nested IBP step multiplies the subsequent integral by $-1$.',
        correction: 'Always alternate $+, -, +, -$ down the diagonal product ladder.',
      },
    ],
    rapidRecall: [
      '∫ u dv = uv − ∫ v du with ILATE priority: I > L > A > T > E',
      'For lone ln x, arcsin x, arctan x: set dv = 1 dx',
      'Tabular DI: alternate (+, −, +, −) until polynomial D-column hits 0',
      '∫ eˣ[f(x) + f\'(x)] dx = eˣ f(x) + C (check sign of f\'(x)!)',
      'Cyclic ∫ e^(ax) sin(bx) dx = e^(ax)(a sin bx − b cos bx)/(a²+b²) + C',
    ],
  },
];
