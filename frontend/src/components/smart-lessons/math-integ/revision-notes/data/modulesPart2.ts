import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── Module 08: Standard Quadratic & Radical Integral Forms ─────────────────
  {
    id: 'integ-mod-08',
    number: 8,
    title: 'Evaluation of Standard Quadratic & Radical Forms',
    shortTitle: '9 Standard Forms',
    priority: 'Very High',
    category: 'Part A · Standard Forms',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Nine canonical formulas — three quadratic denominators, three radical denominators, and three radical numerators — handle virtually every quadratic rational or square-root integral in IISER IAT. Any general quadratic $Ax^2 + Bx + C$ reduces to one of these nine templates by factoring out leading coefficient $A$, completing the square, and splitting any linear numerator as $px + q = \\lambda(2Ax + B) + \\mu$.',
    definitions: [
      {
        term: 'Completing the Square',
        symbol: String.raw`Ax^2 + Bx + C = A\left[\left(x + \frac{B}{2A}\right)^2 + \frac{4AC - B^2}{4A^2}\right]`,
        definition: 'Eliminates the cross-term $Bx$ after factoring out $A \\neq 0$, shifting variable $u = x + \\frac{B}{2A}$.',
        condition: String.raw`A \neq 0`,
      },
      {
        term: 'Discriminant Routing',
        symbol: String.raw`\Delta = B^2 - 4AC`,
        definition: 'For $\\frac{1}{Ax^2+Bx+C}$: $\\Delta < 0 \\implies \\arctan$; $\\Delta = 0 \\implies$ Power Rule $-\\frac{1}{A(x+B/2A)}$; $\\Delta > 0 \\implies \\ln|\\text{ratio}|$.',
      },
      {
        term: 'Linear Numerator Split',
        symbol: String.raw`px + q = \lambda(2Ax + B) + \mu`,
        definition: 'Decomposes $px+q$ into a multiple of the quadratic derivative ($\\lambda = \\frac{p}{2A}$) plus a pure constant ($\\mu = q - \\frac{pB}{2A}$).',
      },
    ],
    formulas: [
      {
        id: 'm08-three-quad-den',
        title: 'Forms 1–3: Quadratic Denominator Integrals (a > 0)',
        latex: String.raw`\begin{aligned}
\int \frac{dx}{x^2 + a^2} &= \frac{1}{a}\arctan\frac{x}{a} + C, \\
\int \frac{dx}{x^2 - a^2} &= \frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right| + C \quad (x \neq \pm a), \\
\int \frac{dx}{a^2 - x^2} &= \frac{1}{2a}\ln\left|\frac{a + x}{a - x}\right| + C \quad (x \neq \pm a)
\end{aligned}`,
        meaning: 'Notice $\\frac{1}{a}$ for $\\arctan$ vs $\\frac{1}{2a}$ for $\\ln$ forms, and the sign reversal between $x^2-a^2$ and $a^2-x^2$.',
        commonMistake: 'Forgetting the 1/a coefficient in arctan, or flipping (x−a)/(x+a) into (x+a)/(x−a).',
      },
      {
        id: 'm08-three-rad-den',
        title: 'Forms 4–6: Radical Denominator Integrals (a > 0)',
        latex: String.raw`\begin{aligned}
\int \frac{dx}{\sqrt{a^2 - x^2}} &= \arcsin\frac{x}{a} + C \quad (|x| < a), \\
\int \frac{dx}{\sqrt{x^2 + a^2}} &= \ln\left|x + \sqrt{x^2 + a^2}\right| + C, \\
\int \frac{dx}{\sqrt{x^2 - a^2}} &= \ln\left|x + \sqrt{x^2 - a^2}\right| + C \quad (|x| > a)
\end{aligned}`,
        meaning: '$\\arcsin(x/a)$ has NO $\\frac{1}{a}$ in front! Both $\\sqrt{x^2 \\pm a^2}$ reciprocals share the same $\\ln|x + \\sqrt{\\dots}|$ structure.',
        commonMistake: 'Writing (1/a) arcsin(x/a) by analogy with (1/a) arctan(x/a).',
      },
      {
        id: 'm08-three-rad-num',
        title: 'Forms 7–9: Radical Numerator Integrals (a > 0)',
        latex: String.raw`\begin{aligned}
\int \sqrt{a^2 - x^2}\,dx &= \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\arcsin\frac{x}{a} + C \quad (|x|\le a), \\
\int \sqrt{x^2 + a^2}\,dx &= \frac{x}{2}\sqrt{x^2 + a^2} + \frac{a^2}{2}\ln\left|x + \sqrt{x^2 + a^2}\right| + C, \\
\int \sqrt{x^2 - a^2}\,dx &= \frac{x}{2}\sqrt{x^2 - a^2} - \frac{a^2}{2}\ln\left|x + \sqrt{x^2 - a^2}\right| + C \quad (|x|\ge a)
\end{aligned}`,
        meaning: 'Derived via IBP ($u = \\sqrt{\\dots},\\; dv = 1\\,dx$); essential for circle/ellipse area and hyperbola/parabola arc problems.',
        commonMistake: 'Writing PLUS instead of MINUS before (a²/2) ln|x + √(x²−a²)| in Form 9!',
      },
    ],
    visualKey: 'quadratic-radical-forms-lab',
    visualCaption: 'Explore all 9 standard forms interactively and test live completing-the-square discriminant routing.',
    propertiesAndPatterns: [
      'Always factor out $A$ (including its sign if $A < 0$, e.g. $\\sqrt{5 - 4x - x^2} = \\sqrt{9 - (x+2)^2}$) BEFORE completing the square.',
      'For $\\int \\frac{px+q}{Ax^2+Bx+C}\\,dx$, the $\\lambda(2Ax+B)$ part ALWAYS yields $\\frac{p}{2A}\\ln|Ax^2+Bx+C|$; for $\\int \\frac{px+q}{\\sqrt{Ax^2+Bx+C}}\\,dx$, the $\\lambda(2Ax+B)$ part ALWAYS yields $\\frac{p}{A}\\sqrt{Ax^2+Bx+C}$!',
      'Special rational-radical types: $\\int \\frac{dx}{(ax+b)\\sqrt{cx+d}} \\implies$ substitute $u = \\sqrt{cx+d}$; $\\int \\frac{dx}{(ax^2+b)\\sqrt{cx^2+d}} \\implies$ substitute $x = 1/t$ then $u = \\sqrt{c + d t^2}$!',
    ],
    comparisonTables: [
      {
        title: 'Quick Comparison: Pre-Factor & Sign Guard Across the 9 Forms',
        headers: ['Form Family', 'Coefficient Inside?', 'Critical Sign / Pre-factor Check'],
        rows: [
          { cells: ['$\\int \\frac{dx}{x^2+a^2}$ vs $\\int \\frac{dx}{\\sqrt{a^2-x^2}}$', 'No $x$ vs Radical', '$\\arctan$ HAS $\\frac{1}{a}$; $\\arcsin$ has NO $\\frac{1}{a}$!'], isLatexCell: [false, false, false] },
          { cells: ['$\\int \\frac{dx}{x^2-a^2}$ vs $\\int \\frac{dx}{a^2-x^2}$', '$\\Delta > 0$ forms', '$x^2-a^2 \\to \\frac{1}{2a}\\ln|\\frac{x-a}{x+a}|$; $a^2-x^2 \\to \\frac{1}{2a}\\ln|\\frac{a+x}{a-x}|$'], isLatexCell: [false, false, false] },
          { cells: ['$\\int \\sqrt{x^2+a^2}\\,dx$ vs $\\int \\sqrt{x^2-a^2}\\,dx$', 'Radical numerators', '$\\sqrt{x^2+a^2}$ has $+\\frac{a^2}{2}\\ln$; $\\sqrt{x^2-a^2}$ has $-\\frac{a^2}{2}\\ln$'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'px + q Coefficient Formula in 5 Seconds',
        technique: 'Skip solving simultaneous equations for $\\lambda$ and $\\mu$: $\\lambda = \\frac{p}{2A}$ and $\\mu = q - \\frac{pB}{2A}$ directly.',
        latex: String.raw`\lambda = \frac{p}{2A}, \qquad \mu = q - \frac{pB}{2A}`,
      },
      {
        title: '1 / [(x+k) √(x² + bx + c)] Reciprocal Rescue',
        technique: 'Whenever a LINEAR factor multiplies a QUADRATIC radical in the denominator, substitute $x + k = \\frac{1}{t}$ immediately to convert into $\\int \\frac{dt}{\\sqrt{Q(t)}}$.',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int \\frac{dx}{\\sqrt{7 - 6x - x^2}}$.',
        steps: [
          'Factor $-1$ inside the square root: $7 - 6x - x^2 = 7 - (x^2 + 6x) = 7 - [(x+3)^2 - 9] = 16 - (x+3)^2$.',
          'Match standard Form 4 ($\\int \\frac{du}{\\sqrt{a^2-u^2}}$) with $u = x+3$, $du = dx$, and $a = 4$.',
          'Apply $\\arcsin(u/a) + C$: $\\arcsin\\left(\\frac{x+3}{4}\\right) + C$ (NO $\\frac{1}{4}$ factor!).',
        ],
        takeaway: 'Never pull $\\sqrt{-1}$ outside a radical; keep the minus inside to form $a^2 - (x+h)^2$.',
      },
    ],
    traps: [
      {
        id: 'm08-trap-arcsin-1overa',
        trap: 'Writing $\\int \\frac{dx}{\\sqrt{a^2-x^2}} = \\frac{1}{a}\\arcsin\\frac{x}{a} + C$.',
        whyWrong: 'Unlike $\\arctan$, the derivative of $\\arcsin(x/a)$ is $\\frac{1/a}{\\sqrt{1-x^2/a^2}} = \\frac{1}{\\sqrt{a^2-x^2}}$ with no extra $1/a$ needed.',
        correction: '$\\int \\frac{dx}{\\sqrt{a^2-x^2}} = \\arcsin\\left(\\frac{x}{a}\\right) + C$.',
      },
      {
        id: 'm08-trap-sqrt-minus-sign',
        trap: 'Writing $+\\frac{a^2}{2}\\ln|x + \\sqrt{x^2-a^2}|$ in $\\int \\sqrt{x^2-a^2}\\,dx$.',
        whyWrong: 'The sign before $\\frac{a^2}{2}$ MUST match the sign before $a^2$ inside the square root!',
        correction: 'Keep $-\\frac{a^2}{2}\\ln|x + \\sqrt{x^2-a^2}|$ for $\\sqrt{x^2-a^2}$ and $+\\frac{a^2}{2}$ for $\\sqrt{a^2-x^2}$ and $\\sqrt{x^2+a^2}$.',
      },
      {
        id: 'm08-trap-factor-A',
        trap: 'Completing the square on $2x^2 + 4x + 5$ without factoring out $A = 2$.',
        whyWrong: 'Writing $(x+2)^2$ instead of $2(x+1)^2 + 3$ miscalculates both vertex shift and $dx$ scale.',
        correction: 'Factor leading $A$ out first; pull $1/A$ (or $1/\\sqrt{A}$ for $A > 0$) outside $\\int$.',
      },
    ],
    rapidRecall: [
      '∫ dx/(x²+a²) = (1/a) arctan(x/a) + C (HAS 1/a)',
      '∫ dx/√(a²−x²) = arcsin(x/a) + C (NO 1/a)',
      '∫ dx/(x²−a²) = (1/2a) ln|(x−a)/(x+a)| + C',
      '∫ √(x²−a²) dx = (x/2)√(x²−a²) − (a²/2) ln|x + √(x²−a²)| + C (MINUS!)',
      'px + q = (p/2A)(2Ax + B) + (q − pB/2A)',
    ],
  },

  // ── Module 09: Integration Using Trigonometric Substitution ────────────────
  {
    id: 'integ-mod-09',
    number: 9,
    title: 'Integration Using Trigonometric & Radical Substitutions',
    shortTitle: 'Trig Substitution',
    priority: 'High',
    category: 'Part A · Standard Forms',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Trigonometric substitution eliminates radicals $\\sqrt{a^2-x^2}$, $\\sqrt{x^2+a^2}$, and $\\sqrt{x^2-a^2}$ by exploiting Pythagorean identities ($1-\\sin^2\\theta=\\cos^2\\theta$, $1+\\tan^2\\theta=\\sec^2\\theta$, $\\sec^2\\theta-1=\\tan^2\\theta$). Restricting $\\theta$ to principal intervals ensures $\\sqrt{u^2} = |u|$ takes a definite sign so the radical collapses cleanly, and a right reference triangle converts $\\theta$-functions back to $x$.',
    definitions: [
      {
        term: 'Sine Substitution',
        symbol: String.raw`x = a\sin\theta, \quad \theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]`,
        definition: 'Eliminates $\\sqrt{a^2 - x^2} = a\\cos\\theta$ because $\\cos\\theta \\ge 0$ on $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$.',
        condition: String.raw`|x| \le a,\; a > 0`,
      },
      {
        term: 'Tangent Substitution',
        symbol: String.raw`x = a\tan\theta, \quad \theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)`,
        definition: 'Eliminates $\\sqrt{x^2 + a^2} = a\\sec\\theta$ because $\\sec\\theta > 0$ on $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$.',
        condition: String.raw`x \in \mathbb{R}`,
      },
      {
        term: 'Secant Substitution',
        symbol: String.raw`x = a\sec\theta`,
        definition: 'Eliminates $\\sqrt{x^2 - a^2} = a|\\tan\\theta|$ ($= a\\tan\\theta$ on $[0, \\pi/2)$ when $x \\ge a$, and $-a\\tan\\theta$ on $(\\pi/2, \\pi]$ when $x \\le -a$).',
        condition: String.raw`|x| \ge a`,
      },
    ],
    formulas: [
      {
        id: 'm09-trig-sub-map',
        title: 'Three Canonical Radical Substitutions (a > 0)',
        latex: String.raw`\begin{aligned}
\sqrt{a^2 - x^2} &\implies x = a\sin\theta, & dx &= a\cos\theta\,d\theta, & \sqrt{a^2-x^2} &= a\cos\theta, \\
\sqrt{x^2 + a^2} &\implies x = a\tan\theta, & dx &= a\sec^2\theta\,d\theta, & \sqrt{x^2+a^2} &= a\sec\theta, \\
\sqrt{x^2 - a^2} &\implies x = a\sec\theta, & dx &= a\sec\theta\tan\theta\,d\theta, & \sqrt{x^2-a^2} &= a|\tan\theta|
\end{aligned}`,
        meaning: 'Always verify the principal interval so square-root positivity holds without sign errors.',
        commonMistake: 'Writing √(x²−a²) = a tan θ unconditionally when x < −a (where tan θ < 0, making a tan θ negative!).',
      },
      {
        id: 'm09-ratio-radical',
        title: 'Symmetric Radical Quotients',
        latex: String.raw`\sqrt{\frac{a - x}{a + x}} \implies x = a\cos(2\theta) \text{ (or multiply by } \sqrt{a-x}\text{!)}, \qquad \sqrt{(x-\alpha)(\beta-x)} \implies x = \alpha\cos^2\theta + \beta\sin^2\theta`,
        meaning: 'Special trigonometric parameterizations eliminate square roots of linear fractional or two-root quadratics cleanly.',
      },
    ],
    visualKey: 'quadratic-radical-forms-lab',
    visualCaption: 'Switch to the "Trig Sub Triangle" tab inside the Quadratic/Radical Lab to inspect live triangle legs and principal intervals.',
    propertiesAndPatterns: [
      'Shortcut check BEFORE using trig substitution: if $x$ ALSO sits in the numerator (e.g. $\\int x\\sqrt{a^2-x^2}\\,dx$ or $\\int \\frac{x}{\\sqrt{x^2+a^2}}\\,dx$), skip trig substitution and use simple $u = a^2 - x^2$ instead — 4× faster!',
      'Double-angle back-substitution trap: if integration yields $\\sin(2\\theta)$ after $x = a\\sin\\theta$, you MUST expand $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta = \\frac{2x\\sqrt{a^2-x^2}}{a^2}$ before reading the reference triangle.',
      'For $\\int \\sqrt{\\frac{a-x}{a+x}}\\,dx$, multiplying numerator & denominator by $\\sqrt{a-x}$ gives $\\frac{a-x}{\\sqrt{a^2-x^2}}$, avoiding trig sub altogether!',
    ],
    comparisonTables: [
      {
        title: 'Trig Substitution Summary & Triangle Back-Conversion',
        headers: ['Radical Form', 'Substitution', 'Principal Interval', 'Triangle Sides (Opp / Adj / Hyp)'],
        rows: [
          { cells: ['$\\sqrt{a^2-x^2}$', '$x = a\\sin\\theta$', '$[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$', '$\\text{Opp}=x,\\; \\text{Adj}=\\sqrt{a^2-x^2},\\; \\text{Hyp}=a$'], isLatexCell: [false, false, false, false] },
          { cells: ['$\\sqrt{x^2+a^2}$', '$x = a\\tan\\theta$', '$(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$', '$\\text{Opp}=x,\\; \\text{Adj}=a,\\; \\text{Hyp}=\\sqrt{x^2+a^2}$'], isLatexCell: [false, false, false, false] },
          { cells: ['$\\sqrt{x^2-a^2}$', '$x = a\\sec\\theta$', '$[0,\\frac{\\pi}{2}) \\cup (\\frac{\\pi}{2},\\pi]$', '$\\text{Opp}=\\sqrt{x^2-a^2},\\; \\text{Adj}=a,\\; \\text{Hyp}=x$'], isLatexCell: [false, false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Linear Factor Times Radical Test',
        technique: 'For $\\int \\frac{x^3}{\\sqrt{a^2-x^2}}\\,dx$, either set $u = \\sqrt{a^2-x^2}$ ($u^2 = a^2-x^2 \\implies x^2 = a^2-u^2$, $x\\,dx = -u\\,du$) OR trig sub $x = a\\sin\\theta$. Algebraic $u = \\sqrt{\\dots}$ works instantly for ANY odd power of $x$!',
        latex: String.raw`u = \sqrt{a^2-x^2} \implies x\,dx = -u\,du`,
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int \\frac{dx}{(x^2 + 4)^{3/2}}$.',
        steps: [
          'Recognize $\\sqrt{x^2 + 2^2}$ ($a = 2$): set $x = 2\\tan\\theta$, $dx = 2\\sec^2\\theta\\,d\\theta$.',
          'Denominator $(x^2+4)^{3/2} = (4\\sec^2\\theta)^{3/2} = 8\\sec^3\\theta$ (since $\\sec\\theta > 0$).',
          'Integral becomes $\\int \\frac{2\\sec^2\\theta}{8\\sec^3\\theta}\\,d\\theta = \\frac{1}{4}\\int \\cos\\theta\\,d\\theta = \\frac{1}{4}\\sin\\theta + C$.',
          'From triangle ($\\text{Opp}=x, \\text{Adj}=2, \\text{Hyp}=\\sqrt{x^2+4}$): $\\sin\\theta = \\frac{x}{\\sqrt{x^2+4}} \\implies \\frac{x}{4\\sqrt{x^2+4}} + C$.',
        ],
        takeaway: 'Powers $(x^2+a^2)^{3/2}$ always require trig sub $x = a\\tan\\theta$ rather than logarithmic standard forms.',
      },
    ],
    traps: [
      {
        id: 'm09-trap-forget-dx-factor',
        trap: 'Forgetting to multiply by $dx = a\\cos\\theta\\,d\\theta$ (or $a\\sec^2\\theta\\,d\\theta$) after substituting $x$.',
        whyWrong: 'For example, $\\int \\frac{dx}{\\sqrt{a^2-x^2}} \\neq \\int \\frac{d\\theta}{a\\cos\\theta}$; the $a\\cos\\theta$ in $dx$ cancels the denominator to leave $\\int 1\\,d\\theta = \\theta + C$.',
        correction: 'Compute $dx$ explicitly immediately after writing $x = g(\\theta)$.',
      },
      {
        id: 'm09-trap-sec-neg-x',
        trap: 'Ignoring $\\sqrt{x^2-a^2} = a|\\tan\\theta|$ when $x < -a$.',
        whyWrong: 'On $x \\le -a$, $x = a\\sec\\theta$ puts $\\theta \\in (\\pi/2, \\pi]$, where $\\tan\\theta < 0$, so $\\sqrt{\\tan^2\\theta} = -\\tan\\theta$.',
        correction: 'Track the sign of $\\tan\\theta$ via the interval of $x$, or use definite bounds directly.',
      },
    ],
    rapidRecall: [
      '√(a²−x²) → x = a sin θ, θ ∈ [−π/2, π/2], dx = a cos θ dθ',
      '√(x²+a²) → x = a tan θ, θ ∈ (−π/2, π/2), dx = a sec²θ dθ',
      '√(x²−a²) → x = a sec θ, dx = a sec θ tan θ dθ (check |tan θ| sign!)',
      'If x dx is present in numerator, use simple u = x² ± a² before trig sub',
      'Draw right triangle with θ acute to convert back to algebraic x',
    ],
  },

  // ── Module 10: Definite Integrals & Riemann Sums ───────────────────────────
  {
    id: 'integ-mod-10',
    number: 10,
    title: 'Definite Integrals and Riemann Sums',
    shortTitle: 'Riemann Sums',
    priority: 'Very High',
    category: 'Part A · Definite Integrals',
    estimatedMinutes: 13,
    conceptSnapshot:
      'The definite integral $\\int_a^b f(x)\\,dx$ is defined independently of antiderivatives as the limit of Riemann sums $\\lim_{n\\to\\infty} \\sum_{r=1}^n f(x_r^*)\\Delta x$ over shrinking partitions of $[a,b]$. Geometrically, it computes NET SIGNED accumulation (area above the $x$-axis minus area below it). In IISER IAT, recognizing limits of sums $\\frac{1}{n}\\sum_{r=1}^{kn} f(r/n)$ as definite integrals $\\int_0^k f(x)\\,dx$ is a signature high-yield question.',
    definitions: [
      {
        term: 'Uniform Riemann Partition',
        symbol: String.raw`\Delta x = \frac{b - a}{n}, \quad x_r = a + r\,\Delta x`,
        definition: 'Divides $[a,b]$ into $n$ subintervals of equal width $\\Delta x$ with sample points $x_r^* \\in [x_{r-1}, x_r]$.',
      },
      {
        term: 'Definite Integral (Limit of Sum)',
        symbol: String.raw`\int_a^b f(x)\,dx = \lim_{n \to \infty} \frac{b-a}{n} \sum_{r=1}^{n} f\left(a + r\frac{b-a}{n}\right)`,
        definition: 'Exact real value approached by Riemann sums whenever $f$ is continuous or bounded with finitely many discontinuities on $[a,b]$.',
      },
      {
        term: 'Net Signed Accumulation',
        symbol: String.raw`\int_a^b f(x)\,dx = A_{\text{above}} - A_{\text{below}}`,
        definition: 'Regions where $f(x) > 0$ contribute positively while regions where $f(x) < 0$ contribute negatively (when $a < b$).',
      },
    ],
    formulas: [
      {
        id: 'm10-limit-of-sum-01',
        title: 'Standard Limit-of-a-Sum Conversion ([0, 1] & [0, k])',
        latex: String.raw`\lim_{n \to \infty} \frac{1}{n} \sum_{r=1}^{n} f\left(\frac{r}{n}\right) = \int_0^1 f(x)\,dx, \qquad \lim_{n \to \infty} \frac{1}{n} \sum_{r=an}^{bn} f\left(\frac{r}{n}\right) = \int_a^b f(x)\,dx`,
        meaning: 'Map $\\frac{r}{n} \\mapsto x$, $\\frac{1}{n} \\mapsto dx$, lower bound $= \\lim_{n\\to\\infty} \\frac{r_{\\min}}{n}$, and upper bound $= \\lim_{n\\to\\infty} \\frac{r_{\\max}}{n}$.',
        commonMistake: 'Hardcoding limits [0, 1] even when the summation runs from r = 1 to 2n or 3n!',
      },
      {
        id: 'm10-riemann-lrm',
        title: 'Left, Right & Midpoint Riemann Sums',
        latex: String.raw`L_n = \Delta x\sum_{r=0}^{n-1} f(x_r), \qquad R_n = \Delta x\sum_{r=1}^{n} f(x_r), \qquad M_n = \Delta x\sum_{r=1}^{n} f\left(\frac{x_{r-1}+x_r}{2}\right)`,
        meaning: 'On increasing functions, $L_n \\le \\int_a^b f \\le R_n$; midpoint $M_n$ cancels linear slope errors and converges at $\\mathcal{O}(1/n^2)$.',
      },
      {
        id: 'm10-power-sum',
        title: 'Classic Limit Derivation Benchmark',
        latex: String.raw`\int_0^1 x^2\,dx = \lim_{n\to\infty}\frac{1}{n}\sum_{r=1}^n \left(\frac{r}{n}\right)^2 = \lim_{n\to\infty}\frac{n(n+1)(2n+1)}{6n^3} = \frac{1}{3}`,
        meaning: 'Uses $\\sum r^2 = \\frac{n(n+1)(2n+1)}{6}$ to confirm $\\int_0^1 x^2\\,dx = 1/3$ purely from first principles.',
      },
    ],
    visualKey: 'riemann-sum-limit-lab',
    visualCaption: 'Vary N and switch Left/Midpoint/Right sampling to watch Sₙ converge toward the exact integral and compare signed vs unsigned totals.',
    propertiesAndPatterns: [
      'Four-step recipe for IAT Limit-of-a-Sum questions: (1) Factor $\\frac{1}{n}$ out of the sum; (2) Express every remaining term as a function of $\\frac{r}{n}$; (3) Replace $\\frac{r}{n} \\to x$, $\\frac{1}{n} \\to dx$; (4) Compute lower bound $\\lim \\frac{r_{\\min}}{n}$ and upper bound $\\lim \\frac{r_{\\max}}{n}$!',
      'Multiplicative product limits convert via $\\ln$: for $\\lim_{n\\to\\infty} \\left[\\prod_{r=1}^n \\left(1 + \\frac{r}{n}\\right)\\right]^{1/n}$, take $\\ln L = \\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=1}^n \\ln\\left(1 + \\frac{r}{n}\\right) = \\int_0^1 \\ln(1+x)\\,dx = 2\\ln 2 - 1 \\implies L = \\frac{4}{e}$.',
      'Finite constant number of dropped terms (e.g. $r=1$ vs $r=0$, or omitting $r=n$) NEVER changes the $\\lim_{n\\to\\infty}$ integral because each single term contributes $\\mathcal{O}(1/n) \\to 0$.',
    ],
    comparisonTables: [
      {
        title: 'Riemann Approximation Behavior on Monotonic Curves',
        headers: ['Function Property on [a, b]', 'Overestimates ∫', 'Underestimates ∫'],
        rows: [
          { cells: ['Monotone Increasing ($f\' > 0$)', 'Right Sum $R_n$', 'Left Sum $L_n$'], isLatexCell: [false, false, false] },
          { cells: ['Monotone Decreasing ($f\' < 0$)', 'Left Sum $L_n$', 'Right Sum $R_n$'], isLatexCell: [false, false, false] },
          { cells: ['Concave Up ($f\'\' > 0$)', 'Trapezoid $T_n$', 'Midpoint $M_n$'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Infinite Product to Definite Integral Template',
        technique: 'Whenever you see $\\left[\\frac{(2n)!}{n!\\,n^n}\\right]^{1/n}$ or $\\left[\\prod_{r=1}^n g(r/n)\\right]^{1/n}$, apply $\\ln$ immediately to get $\\exp\\left(\\int_0^1 \\ln g(x)\\,dx\\right)$.',
        latex: String.raw`\lim_{n\to\infty}\left(\prod_{r=1}^{kn} g\!\left(\frac{r}{n}\right)\right)^{1/n} = \exp\left(\int_0^k \ln g(x)\,dx\right)`,
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $L = \\lim_{n\\to\\infty} \\sum_{r=1}^{2n} \\frac{n}{n^2 + r^2}$.',
        steps: [
          'Divide numerator and denominator by $n^2$ to factor out $\\frac{1}{n}$: $\\frac{1}{n} \\sum_{r=1}^{2n} \\frac{1}{1 + (r/n)^2}$.',
          'Map $\\frac{r}{n} \\to x$, $\\frac{1}{n} \\to dx$; lower limit $\\frac{1}{n} \\to 0$, upper limit $\\frac{2n}{n} = 2$ (NOT $1$!).',
          'Integrate: $\\int_0^2 \\frac{dx}{1+x^2} = \\left[\\arctan x\\right]_0^2 = \\arctan 2$.',
        ],
        takeaway: 'Always compute the upper limit $\\lim_{n\\to\\infty} (r_{\\max}/n)$; here $r_{\\max} = 2n$ makes the upper limit $2$.',
      },
    ],
    traps: [
      {
        id: 'm10-trap-upper-bound-1',
        trap: 'Blindly writing $\\int_0^1$ when the summation goes up to $r = 2n$, $kn$, or $n-1$.',
        whyWrong: 'Upper limit equals $\\lim_{n\\to\\infty} r_{\\max}/n$, which equals $k$ (not $1$) when $r_{\\max} = kn$.',
        correction: 'Compute both limits explicitly: $a = \\lim (r_{\\min}/n)$ and $b = \\lim (r_{\\max}/n)$.',
      },
      {
        id: 'm10-trap-signed-vs-area',
        trap: 'Equating $\\int_0^{2\\pi} \\sin x\\,dx$ with geometrical area under $\\sin x$.',
        whyWrong: 'Riemann sum rectangles below the axis have negative heights $f(x_r^*) < 0$, causing exact cancellation ($+2 - 2 = 0$).',
        correction: 'Definite integral gives NET signed accumulation; area requires $\\int |f(x)|\\,dx$.',
      },
    ],
    rapidRecall: [
      '(1/n) ∑ f(r/n) from r = 1..kn converges to ∫₀ᵏ f(x) dx (NOT always 0..1!)',
      'Map: r/n → x, 1/n → dx, a = lim(r_min/n), b = lim(r_max/n)',
      'Product [∏ g(r/n)]^(1/n) → exp(∫ ln g(x) dx)',
      'Definite integral = Net Signed Accumulation (A_above − A_below)',
      'Increasing f: Lₙ ≤ ∫f ≤ Rₙ; Decreasing f: Rₙ ≤ ∫f ≤ Lₙ',
    ],
  },

  // ── Module 11: Fundamental Theorem of Calculus & Leibniz Rule ──────────────
  {
    id: 'integ-mod-11',
    number: 11,
    title: 'Fundamental Theorem of Calculus & Leibniz Rule',
    shortTitle: 'FTC & Leibniz Rule',
    priority: 'Very High',
    category: 'Part A · Definite Integrals',
    estimatedMinutes: 14,
    conceptSnapshot:
      'The Fundamental Theorem of Calculus (FTC) bridges local rates and global accumulation. FTC Part I proves that if $f$ is continuous on $[a,b]$, the area accumulator $A(x) = \\int_a^x f(t)\\,dt$ is differentiable with $A\'(x) = f(x)$ — proving every continuous function possesses an antiderivative even if non-elementary! FTC Part II evaluates $\\int_a^b f(x)\\,dx = F(b) - F(a)$ via ANY antiderivative $F$. Combining FTC I with the Chain Rule yields Leibniz\'s Differentiation Under the Integral Rule for variable limits.',
    definitions: [
      {
        term: 'Area Accumulation Function',
        symbol: String.raw`A(x) = \int_a^x f(t)\,dt`,
        definition: 'Signed area accumulated under $f$ from fixed anchor $a$ up to movable coordinate $x$; satisfies $A(a) = 0$.',
      },
      {
        term: 'FTC Part I (Derivative of Integral)',
        symbol: String.raw`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`,
        definition: 'Differentiating an integral accumulator with respect to its upper limit instantaneously recovers the integrand at $x$.',
        condition: String.raw`f \in C([a, b])`,
      },
      {
        term: 'FTC Part II (Newton–Leibniz Evaluation)',
        symbol: String.raw`\int_a^b f(x)\,dx = F(b) - F(a)`,
        definition: 'Evaluates any continuous integrand\'s definite integral purely from boundary values of any primitive $F$ satisfying $F\' = f$ on $[a,b]$.',
        condition: String.raw`f \text{ continuous on } [a, b]`,
      },
    ],
    formulas: [
      {
        id: 'm11-ftc-1-2',
        title: 'FTC Part I & Part II',
        latex: String.raw`\text{FTC I: } \frac{d}{dx}\int_a^x f(t)\,dt = f(x), \qquad \text{FTC II: } \int_a^b f(x)\,dx = \Bigl[F(x)\Bigr]_a^b = F(b) - F(a)`,
        condition: String.raw`f \text{ continuous on } [a, b]`,
        meaning: 'Constants $+C$ in $F(x)+C$ cancel out automatically: $(F(b)+C)-(F(a)+C) = F(b)-F(a)$.',
        commonMistake: 'Applying FTC II blindly across an infinite discontinuity inside (a, b) (e.g. 1/x² on [−1, 1]).',
      },
      {
        id: 'm11-leibniz-rule',
        title: 'Newton–Leibniz Variable-Limits Differentiation Rule',
        latex: String.raw`\frac{d}{dx}\left[\int_{u(x)}^{v(x)} f(t)\,dt\right] = f\bigl(v(x)\bigr)\cdot v'(x) - f\bigl(u(x)\bigr)\cdot u'(x)`,
        condition: String.raw`f \text{ continuous},\; u, v \text{ differentiable}`,
        meaning: 'Substitute upper limit times upper derivative, MINUS substitute lower limit times lower derivative.',
        commonMistake: 'Forgetting to multiply by the chain factors $v\'(x)$ and $u\'(x)$!',
      },
      {
        id: 'm11-motion-net',
        title: 'Net Change Theorem (Displacement vs. Distance)',
        latex: String.raw`\Delta s = \int_{t_1}^{t_2} v(t)\,dt = s(t_2) - s(t_1), \qquad \text{Total Distance} = \int_{t_1}^{t_2} |v(t)|\,dt`,
        meaning: 'Integrating velocity gives net displacement; integrating speed $|v(t)|$ gives total distance traveled.',
      },
    ],
    visualKey: 'ftc-accumulation-lab',
    visualCaption: 'Drag upper bound x to watch A(x) grow alongside A′(x) = f(x) tangent slope, and test Leibniz variable bounds [u(x), v(x)].',
    propertiesAndPatterns: [
      'Why FTC I works: $\\frac{A(x+h)-A(x)}{h} = \\frac{1}{h}\\int_x^{x+h} f(t)\\,dt = f(c_h)$ by the Integral Mean Value Theorem ($c_h \\in [x, x+h]$). As $h \\to 0$, $c_h \\to x$ and continuity gives $f(c_h) \\to f(x)$!',
      'Non-elementary integrands (like $\\int_0^{x^2} e^{-t^2}dt$ or $\\int_x^{2x} \\frac{\\sin t}{t}dt$) CANNOT be integrated in closed form — yet their derivatives and $0/0$ limits evaluate effortlessly via Leibniz Rule + L\'Hôpital!',
      'CRITICAL WARNING: Leibniz Rule requires that the integrand $f(t)$ does NOT depend on $x$. If $x$ appears INSIDE $f(x, t)$ (e.g. $\\int_0^x (x-t)f(t)\\,dt$), expand or separate $x$ outside the integral BEFORE differentiating!',
    ],
    comparisonTables: [
      {
        title: 'Leibniz Rule Scenarios & L\'Hôpital Combinations',
        headers: ['Expression', 'Correct Action', 'Result'],
        rows: [
          { cells: ['$\\frac{d}{dx}\\int_{a}^{v(x)} f(t)\\,dt$', 'Lower limit constant $\\implies u\'=0$', '$f(v(x))\\cdot v\'(x)$'], isLatexCell: [false, false, false] },
          { cells: ['$\\frac{d}{dx}\\int_{u(x)}^{b} f(t)\\,dt$', 'Upper limit constant $\\implies v\'=0$', '$-f(u(x))\\cdot u\'(x)$'], isLatexCell: [false, false, false] },
          { cells: ['$\\frac{d}{dx}\\int_0^x (x - t)f(t)\\,dt$', 'Separate $x\\int_0^x f - \\int_0^x t f$ FIRST!', '$\\int_0^x f(t)\\,dt$ (2nd deriv $= f(x)$!)'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'L\'Hôpital + Leibniz Limit Crusher',
        technique: 'For $\\lim_{x \\to a} \\frac{\\int_{g(x)}^{h(x)} f(t)\\,dt}{p(x)}$ yielding $0/0$ when $g(a)=h(a)$ and $p(a)=0$, differentiate top using Leibniz Rule and bottom as $p\'(x)$ in ONE step!',
        latex: String.raw`\lim_{x\to 0}\frac{\int_0^{x^2}\cos\sqrt{t}\,dt}{x^2} \xrightarrow{\text{L'H + Leibniz}} \lim_{x\to 0}\frac{\cos(|x|)\cdot 2x}{2x} = 1`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find $f\'(x)$ if $f(x) = \\int_{x}^{x^2} \\frac{\\ln t}{1+t^2}\\,dt$ ($x > 1$).',
        steps: [
          'Identify upper limit $v(x) = x^2$ ($v\'(x) = 2x$) and lower limit $u(x) = x$ ($u\'(x) = 1$).',
          'Apply Leibniz Rule: $f\'(x) = \\frac{\\ln(x^2)}{1+(x^2)^2}(2x) - \\frac{\\ln x}{1+x^2}(1)$.',
          'Simplify $\\ln(x^2) = 2\\ln x$: $f\'(x) = \\frac{4x\\ln x}{1+x^4} - \\frac{\\ln x}{1+x^2}$.',
        ],
        takeaway: 'Never try to integrate $\\frac{\\ln t}{1+t^2}$ — Leibniz Rule skips the antiderivative completely!',
      },
    ],
    traps: [
      {
        id: 'm11-trap-chain-factor',
        trap: 'Writing $\\frac{d}{dx}\\int_0^{x^3} \\sin t\\,dt = \\sin(x^3)$.',
        whyWrong: 'Missing the Chain Rule factor $v\'(x) = 3x^2$.',
        correction: 'Multiply by $v\'(x)$: $\\sin(x^3) \\cdot 3x^2$.',
      },
      {
        id: 'm11-trap-x-inside-integrand',
        trap: 'Using single-variable Leibniz directly on $\\frac{d}{dx}\\int_0^x x\\sin t\\,dt$ without factoring $x$ out.',
        whyWrong: '$x$ inside the integrand also depends on $x$, contributing an extra Product Rule integral term!',
        correction: 'Pull $x$ outside $\\int_0^x \\sin t\\,dt$ first (since $t$ is the dummy variable), then differentiate via Product Rule.',
      },
      {
        id: 'm11-trap-ftc-singularity',
        trap: 'Applying FTC II to $\\int_{-1}^2 \\frac{dx}{x^2} = \\left[-\\frac{1}{x}\\right]_{-1}^2 = -\\frac{3}{2}$.',
        whyWrong: '$1/x^2$ blows up at $x = 0 \\in [-1, 2]$, violating FTC\'s continuity hypothesis; a strictly positive integrand cannot yield $-3/2$.',
        correction: 'Verify continuity on $[a,b]$ before computing $F(b) - F(a)$.',
      },
    ],
    rapidRecall: [
      'FTC I: d/dx ∫ₐˣ f(t) dt = f(x) for continuous f',
      'FTC II: ∫ₐᵇ f(x) dx = F(b) − F(a) requires continuity on [a, b]',
      'Leibniz: d/dx ∫_{u(x)}^{v(x)} f(t)dt = f(v(x))v′(x) − f(u(x))u′(x)',
      'Always pull x out of f(x, t) before differentiating in x!',
      'Displacement = ∫ v(t)dt; Total Distance = ∫ |v(t)|dt',
    ],
  },

  // ── Module 12: Properties of Definite Integrals (P0–P7, King & Queen) ─────
  {
    id: 'integ-mod-12',
    number: 12,
    title: 'Properties of Definite Integrals (P0–P7, King & Queen)',
    shortTitle: 'Integral Properties',
    priority: 'Very High',
    category: 'Part A · Definite Integrals',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Properties P0–P7 transform seemingly unsolvable definite integrals in seconds without finding elementary antiderivatives. King\'s Property ($x \\mapsto a+b-x$), Even/Odd symmetry on $[-a,a]$, Queen\'s Property ($f(2a-x) = \\pm f(x)$), and Periodic Shift ($f(x+T)=f(x)$) account for the highest concentration of 4-mark definite integral problems in IISER IAT.',
    definitions: [
      {
        term: 'King\'s Property (P3 & P4)',
        symbol: String.raw`\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx`,
        definition: 'Midpoint reflection $t = a+b-x$ preserves definite integral value; specialized to $[0, a]$ gives $\\int_0^a f(x)\\,dx = \\int_0^a f(a-x)\\,dx$.',
      },
      {
        term: 'Queen\'s Property (P5)',
        symbol: String.raw`\int_0^{2a} f(x)\,dx = \int_0^a [f(x) + f(2a-x)]\,dx`,
        definition: 'Folds $[0, 2a]$ in half: doubles to $2\\int_0^a f$ if $f(2a-x)=f(x)$, and vanishes to $0$ if $f(2a-x)=-f(x)$.',
      },
      {
        term: 'Even / Odd Symmetry (P6)',
        symbol: String.raw`\int_{-a}^a f(x)\,dx = \begin{cases} 2\int_0^a f(x)\,dx, & f\text{ even} \\ 0, & f\text{ odd} \end{cases}`,
        definition: 'Halves effort for even integrands and cancels odd integrands on symmetric bounds $[-a, a]$ (assuming integrability).',
        condition: String.raw`f \text{ integrable on } [-a, a]`,
      },
      {
        term: 'Periodic Invariance (P7)',
        symbol: String.raw`\int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx`,
        definition: 'For periodic $f$ with period $T > 0$, any full-period shift $[a+T, b+T]$ leaves the integral unchanged.',
        condition: String.raw`f(x+T) = f(x),\; n \in \mathbb{Z}`,
      },
    ],
    formulas: [
      {
        id: 'm12-p0-p2',
        title: 'P0–P2: Dummy Variable, Orientation & Interval Additivity',
        latex: String.raw`\text{P0: }\int_a^b f(x)\,dx = \int_a^b f(t)\,dt, \quad \text{P1: }\int_a^b f = -\int_b^a f \;\;(\int_a^a f = 0), \quad \text{P2: }\int_a^b f = \int_a^c f + \int_c^b f`,
        meaning: 'P2 holds for ANY $c \\in \\mathbb{R}$ (inside or outside $[a,b]$) provided $f$ is integrable over the spanned intervals.',
      },
      {
        id: 'm12-king-pi4',
        title: 'Master King\'s Cancellation & [0, π/2] Family',
        latex: String.raw`I = \int_a^b \frac{g(x)}{g(x) + g(a+b-x)}\,dx = \frac{b-a}{2}, \qquad \int_0^{\pi/2}\frac{\sin^k x}{\sin^k x + \cos^k x}\,dx = \frac{\pi}{4}`,
        meaning: 'Adding $I$ and its King\'s reflection yields $2I = \\int_a^b 1\\,dx = b - a$, so $I = \\frac{b-a}{2}$ for ANY $g$ (without poles).',
        commonMistake: 'Forgetting to divide by 2 at the final step: reporting b−a (or π/2) instead of (b−a)/2 (or π/4)!',
      },
      {
        id: 'm12-wallis-bounds',
        title: 'Wallis Formula & Integral Comparison Bounds',
        latex: String.raw`\int_0^{\pi/2}\sin^n x\,dx = \int_0^{\pi/2}\cos^n x\,dx = \frac{n-1}{n}\cdot\frac{n-3}{n-2}\cdots K, \qquad m(b-a) \le \int_a^b f(x)\,dx \le M(b-a)`,
        meaning: 'In Wallis ($n\\ge 2$), multiply $K = \\frac{\\pi}{2}$ if $n$ is EVEN, and $K = 1$ if $n$ is ODD. Comparison gives $\\left|\\int_a^b f\\right| \\le \\int_a^b |f|$ for $a < b$.',
      },
    ],
    visualKey: 'kings-property-symmetry-lab',
    visualCaption: 'Test King\'s reflection f(x)+f(π/2−x)≡1, odd cancellation vs 1/x pole trap, and Queen\'s/periodic folding.',
    propertiesAndPatterns: [
      'When to trigger King\'s Property: (1) Denominator invariant under $x \\mapsto a+b-x$; (2) Factor of $x$ sitting in front of a function of $\\sin x, \\cos x$ on $[0, \\pi]$ (apply $x \\mapsto \\pi - x$ to eliminate $x$!); (3) $\\ln(1 + \\tan x)$ on $[0, \\pi/4]$ (apply $x \\mapsto \\pi/4 - x$!).',
      'Watch out for Odd-in-Disguise on $[-a, a]$: $\\ln\\left(\\frac{1-x}{1+x}\\right)$ is ODD because $f(-x) = \\ln\\left(\\frac{1+x}{1-x}\\right) = -f(x)$; $\\frac{x^3 \\cos x}{1 + e^{x^2}}$ is ODD; and $\\frac{f(x)}{1+e^x} + \\frac{f(x)}{1+e^{-x}} = f(x)$ via King\'s $x \\mapsto -x$ on $[-a, a]$!',
      'Queen\'s on $\\int_0^\\pi \\ln(\\sin x)\\,dx$: $f(\\pi - x) = f(x) \\implies 2\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = -\\pi\\ln 2$ (memorize $\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2}\\ln(\\cos x)\\,dx = -\\frac{\\pi}{2}\\ln 2$!).',
    ],
    comparisonTables: [
      {
        title: 'IISER IAT Definite Benchmark Values (Memorize for Speed)',
        headers: ['Benchmark Definite Integral', 'Exact Value', 'Primary Symmetry Used'],
        rows: [
          { cells: ['$\\int_0^{\\pi/2} \\frac{\\sin^k x}{\\sin^k x + \\cos^k x}\\,dx$', '$\\frac{\\pi}{4}$', 'King\'s Reflection (P4)'], isLatexCell: [false, false, false] },
          { cells: ['$\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx$', '$-\\frac{\\pi}{2}\\ln 2$', 'King\'s + Queen\'s + Double Angle'], isLatexCell: [false, false, false] },
          { cells: ['$\\int_0^{\\pi/4} \\ln(1 + \\tan x)\\,dx$', '$\\frac{\\pi}{8}\\ln 2$', 'King\'s ($x \\mapsto \\frac{\\pi}{4}-x$)'], isLatexCell: [false, false, false] },
          { cells: ['$\\int_{-a}^{a} \\frac{\\text{even } g(x)}{1 + e^x}\\,dx$', '$\\int_0^a g(x)\\,dx$', 'King\'s ($x \\mapsto -x$)'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Symmetric [-a, a] Logistic Denominator Killer',
        technique: 'For ANY even function $g(x)$ and any $b > 0$, $\\int_{-a}^a \\frac{g(x)}{1 + b^x}\\,dx = \\int_0^a g(x)\\,dx$ directly by adding $x$ and $-x$ via King\'s Property ($\\frac{1}{1+b^x} + \\frac{1}{1+b^{-x}} = 1$)!',
        latex: String.raw`\int_{-a}^{a}\frac{g(x)}{1+b^x}\,dx = \int_0^a g(x)\,dx \quad (g\text{ even},\; b>0)`,
      },
      {
        title: 'Period of Fractional Part {x} & |sin x|',
        technique: 'Remember $T(\\{x\\}) = 1$ with $\\int_0^1 \\{x\\}\\,dx = \\frac{1}{2}$, and $T(|\\sin x|) = \\pi$ with $\\int_0^\\pi |\\sin x|\\,dx = 2$.',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $I = \\int_0^{\\pi} \\frac{x\\sin x}{1 + \\cos^2 x}\\,dx$.',
        steps: [
          'Apply King\'s Property $x \\mapsto \\pi - x$: $I = \\int_0^{\\pi} \\frac{(\\pi - x)\\sin(\\pi - x)}{1 + \\cos^2(\\pi - x)}\\,dx = \\int_0^\\pi \\frac{(\\pi - x)\\sin x}{1 + \\cos^2 x}\\,dx$.',
          'Add both expressions: $2I = \\pi \\int_0^{\\pi} \\frac{\\sin x}{1 + \\cos^2 x}\\,dx$.',
          'Substitute $u = \\cos x$ ($du = -\\sin x\\,dx$, limits $1 \\to -1$): $2I = \\pi\\int_{-1}^1 \\frac{du}{1+u^2} = \\pi\\left(\\frac{\\pi}{4} - (-\\frac{\\pi}{4})\\right) = \\frac{\\pi^2}{2}$.',
          'Divide by 2: $I = \\frac{\\pi^2}{4}$.',
        ],
        takeaway: 'Whenever $x$ multiplies an expression symmetric under $\\pi - x$ on $[0, \\pi]$, King\'s eliminates $x$ immediately.',
      },
    ],
    traps: [
      {
        id: 'm12-trap-forget-div2',
        trap: 'Finding $2I = \\frac{\\pi}{2}$ via King\'s Property and picking $\\frac{\\pi}{2}$ instead of $\\frac{\\pi}{4}$.',
        whyWrong: 'Adding $I + I$ yields $2I$, not $I$.',
        correction: 'Always divide the combined integral by 2 at the very last line.',
      },
      {
        id: 'm12-trap-odd-pole',
        trap: 'Claiming $\\int_{-1}^1 \\frac{1}{x}\\,dx = 0$ or $\\int_{-1}^1 \\tan x\\,dx = 0$? (Wait: $\\tan x$ has no pole on $[-1, 1]$ since $\\pi/2 \\approx 1.57 > 1$, whereas $\\int_{-2}^2 \\tan x\\,dx$ DOES cross $\\pm \\pi/2$!).',
        whyWrong: 'Both $1/x$ on $[-1,1]$ and $\\tan x$ on $[-2,2]$ cross an infinite vertical asymptote inside the interval, so the ordinary Riemann integral diverges.',
        correction: 'Check that the integrand is continuous/bounded across the ENTIRE $[-a,a]$ before claiming odd cancellation $= 0$.',
      },
      {
        id: 'm12-trap-non-symm-odd',
        trap: 'Setting $\\int_0^a (\\text{odd } f)\\,dx = 0$.',
        whyWrong: 'Odd cancellation requires strictly symmetric bounds $[-a, a]$ centered at $0$.',
        correction: 'Use odd $= 0$ ONLY on $[-a, a]$ (or shifted via King\'s around midpoint).',
      },
    ],
    rapidRecall: [
      'King\'s P3/P4: ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx; ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx',
      '2I = ∫ₐᵇ 1 dx ⇒ I = (b−a)/2 (DO NOT forget to divide by 2!)',
      'Queen\'s P5: ∫₀^{2a} f(x)dx = ∫₀ᵃ [f(x) + f(2a−x)]dx',
      'Even/Odd P6 on [−a, a] requires NO internal poles/singularities',
      'Periodic P7: ∫₀^{nT} f = n∫₀ᵀ f; ∫₀^{π/2} ln(sin x)dx = −(π/2)ln 2',
    ],
  },

  // ── Module 13: Evaluation of Definite Integrals, Splitting & Singularities ─
  {
    id: 'integ-mod-13',
    number: 13,
    title: 'Evaluation of Definite Integrals, Piecewise Splitting & Singularities',
    shortTitle: 'Definite Evaluation',
    priority: 'Very High',
    category: 'Part A · Definite Integrals',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Evaluating definite integrals combines substitution, parts, and interval splitting with strict domain safety. Under u-substitution $u = g(x)$, NEVER keep old $x$-limits — transform limits directly to $g(a)$ and $g(b)$ (checking monotonicity/injectivity if $g$ folds back). For modulus $|h(x)|$, greatest integer $\\lfloor x \\rfloor$, fractional part $\\{x\\}$, and piecewise integrands, locate all root or jump breakpoints inside $[a,b]$ and split using P2. Above all, verify no vertical asymptote hides inside $[a,b]$ before applying FTC.',
    definitions: [
      {
        term: 'Definite Substitution Theorem',
        symbol: String.raw`\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du`,
        definition: 'Maps limits $x=a \\mapsto u=g(a)$ and $x=b \\mapsto u=g(b)$ directly, removing any need to back-substitute $u \\mapsto x$.',
        condition: String.raw`g' \text{ continuous on } [a,b]`,
      },
      {
        term: 'Definite Integration by Parts',
        symbol: String.raw`\int_a^b u\,dv = \Bigl[uv\Bigr]_a^b - \int_a^b v\,du`,
        definition: 'Applies the boundary evaluation bracket $[uv]_a^b = u(b)v(b) - u(a)v(a)$ immediately to the integrated term.',
      },
      {
        term: 'Modulus & Floor Partitioning',
        symbol: String.raw`\int_a^b |h(x)|\,dx = \sum_k \int_{c_k}^{c_{k+1}} \pm h(x)\,dx`,
        definition: 'Solves $h(x) = 0$ (or $x \\in \\mathbb{Z}$ for $\\lfloor x \\rfloor$) inside $(a,b)$ to split $[a,b]$ into constant-sign or constant-step subintervals.',
      },
    ],
    formulas: [
      {
        id: 'm13-sub-limits',
        title: 'Limit-Transformed Definite Substitution',
        latex: String.raw`\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du`,
        meaning: 'Always update limits simultaneously with $du = g\'(x)dx$; do NOT reverse limits arbitrarily — evaluate from $g(a)$ (bottom) to $g(b)$ (top).',
        commonMistake: 'Writing [F(u)]_a^b using the original x-limits instead of [F(u)]_{g(a)}^{g(b)}.',
      },
      {
        id: 'm13-floor-frac',
        title: 'Greatest Integer & Fractional Part Benchmarks',
        latex: String.raw`\int_0^n \lfloor x \rfloor\,dx = 0 + 1 + \dots + (n-1) = \frac{n(n-1)}{2}, \qquad \int_0^n \{x\}\,dx = \frac{n}{2} \quad (n \in \mathbb{N})`,
        meaning: '$\\lfloor x \\rfloor$ steps at every integer; $\\{x\\} = x - \\lfloor x \\rfloor$ has period $1$ and area $\\frac{1}{2}$ per unit interval.',
      },
      {
        id: 'm13-singularity-guard',
        title: 'Internal Pole Divergence Rule',
        latex: String.raw`c \in [a, b], \; \lim_{x \to c} |f(x)| = \infty \text{ with } \int_a^c f \text{ or } \int_c^b f \text{ divergent} \implies \int_a^b f(x)\,dx \text{ DOES NOT EXIST}`,
        meaning: 'If an integrand blows up like $1/|x-c|^p$ ($p \\ge 1$) inside $[a,b]$, FTC II is strictly invalid.',
      },
    ],
    visualKey: 'definite-modulus-split-lab',
    visualCaption: 'Toggle raw signed f(x) vs |f(x)| across sign-change breakpoints, inspect ⌊x⌋ integer staircases, and trigger the 1/x² singularity alert.',
    propertiesAndPatterns: [
      'Even-function substitution trap (e.g. $u = \\sin x$ on $[0, \\pi]$): at $x=0$ and $x=\\pi$, $u = \\sin 0 = 0 = \\sin \\pi$ gives $\\int_0^0 f(u)\\,du = 0$! That works ONLY if the transformed integrand has consistent orientation; when substituting $t = \\tan x$ across $x = \\pi/2$, you MUST split $[0, \\pi]$ at $\\pi/2$ first into $[0, \\pi/2^-) \\cup (\\pi/2^+, \\pi]$ because $\\tan x$ jumps from $+\\infty$ to $-\\infty$!',
      'Non-integer floor bounds like $\\int_0^{3.4} \\lfloor x \\rfloor\\,dx$: split at integers $1, 2, 3$ to sum $0(1) + 1(1) + 2(1) + 3(3.4 - 3) = 4.2$.',
      'For $\\int_a^b \\lfloor x^2 \\rfloor\\,dx$ or $\\int_a^b |\\sin x|\\,dx$, split at every point where $x^2 \\in \\mathbb{Z}$ ($x = \\sqrt{k}$) or $\\sin x = 0$ ($x = k\\pi$) inside $(a,b)$.',
    ],
    comparisonTables: [
      {
        title: 'Piecewise & Discontinuous Integrand Splitting Protocol',
        headers: ['Integrand Type', 'Where to Split [a, b]', 'Post-Split Form'],
        rows: [
          { cells: ['Modulus $|g(x)|$', 'All roots of $g(x) = 0$ in $(a, b)$', '$+g(x)$ where $g\\ge 0$, $-g(x)$ where $g<0$'], isLatexCell: [false, false, false] },
          { cells: ['Greatest integer $\\lfloor h(x) \\rfloor$', 'Every point where $h(x) \\in \\mathbb{Z}$', 'Constant integer on each subinterval'], isLatexCell: [false, false, false] },
          { cells: ['$\\max(f, g)$ or $\\min(f, g)$', 'Intersections $f(x) = g(x)$ in $(a, b)$', 'Upper/lower branch on each interval'], isLatexCell: [false, false, false] },
          { cells: ['Sub $t = \\tan x$ on $[0, \\pi]$', 'At discontinuity $x = \\frac{\\pi}{2}$ FIRST!', 'Split $[0, \\pi/2)$ and $(\\pi/2, \\pi]$'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Modulus Integral via Zeroes Check',
        technique: 'For $\\int_a^b |x - c|\\,dx$, when $a < c < b$, the graph is TWO right triangles of heights $(c-a)$ and $(b-c)$! Total integral $= \\frac{(c-a)^2 + (b-c)^2}{2}$ in 3 seconds!',
        latex: String.raw`\int_a^b |x-c|\,dx = \frac{(c-a)^2 + (b-c)^2}{2} \qquad (a \le c \le b)`,
      },
      {
        title: 'Non-Negative Integrand Sanity Check',
        technique: 'If $f(x) \\ge 0$ everywhere on $[a, b]$ with $a < b$, the definite integral MUST be $\\ge 0$. Any negative value (like $-2$ for $\\int_{-1}^1 x^{-2}dx$) immediately flags a missed pole or sign error!',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate $\\int_0^2 \\lfloor x^2 \\rfloor\\,dx$.',
        steps: [
          'As $x$ runs from $0$ to $2$, $x^2$ runs from $0$ to $4$, hitting integers $1, 2, 3, 4$ at $x = 1, \\sqrt{2}, \\sqrt{3}, 2$.',
          'Split integral into four constant-floor intervals: $[0,1], [1,\\sqrt{2}], [\\sqrt{2},\\sqrt{3}], [\\sqrt{3},2]$.',
          'Compute sum: $0(1-0) + 1(\\sqrt{2}-1) + 2(\\sqrt{3}-\\sqrt{2}) + 3(2-\\sqrt{3}) = 5 - \\sqrt{2} - \\sqrt{3}$.',
        ],
        takeaway: 'For $\\lfloor h(x) \\rfloor$, ALWAYS find where the INNER function $h(x)$ hits integers, not just where $x$ is an integer!',
      },
    ],
    traps: [
      {
        id: 'm13-trap-old-bounds',
        trap: 'Using original $x$-limits after substituting $u = g(x)$ (e.g. $\\int_1^2 x e^{x^2}dx = \\frac{1}{2}[e^u]_1^2$).',
        whyWrong: 'At $x = 1, 2$, $u = x^2$ runs from $1$ to $4$, NOT $1$ to $2$.',
        correction: 'Transform bounds immediately: $u(1) = 1$, $u(2) = 4 \\implies \\frac{1}{2}(e^4 - e)$.',
      },
      {
        id: 'm13-trap-tan-across-pi2',
        trap: 'Substituting $t = \\tan x$ straight across $[0, \\pi]$ giving $\\int_0^0 f(t)\\,dt = 0$.',
        whyWrong: '$\\tan x$ jumps discontinuously from $+\\infty$ to $-\\infty$ at $x = \\pi/2 \\in [0, \\pi]$, violating smoothness of the substitution.',
        correction: 'Split $[0, \\pi]$ at $\\pi/2$ into $[0, \\pi/2)$ and $(\\pi/2, \\pi]$ (or use Queen\'s Property $f(\\pi-x)=f(x)$ first to halve to $[0, \\pi/2]$!).',
      },
      {
        id: 'm13-trap-floor-x2',
        trap: 'Splitting $\\int_0^2 \\lfloor x^2 \\rfloor\\,dx$ only at integer $x = 1$.',
        whyWrong: '$x^2$ crosses integers at irrational values $x = \\sqrt{2}$ and $x = \\sqrt{3}$ inside $(1, 2)$.',
        correction: 'Solve $h(x) = k \\in \\mathbb{Z}$ for every integer inside the range of $h$ on $[a,b]$.',
      },
    ],
    rapidRecall: [
      'Under u = g(x), ALWAYS update limits: ∫ₐᵇ → ∫_{g(a)}^{g(b)}',
      'IBP definite: [uv]ₐᵇ − ∫ₐᵇ v du (apply limits to uv too!)',
      'Split |g(x)| at roots of g(x) = 0; split ⌊h(x)⌋ where h(x) ∈ ℤ',
      'Split [0, π] at π/2 BEFORE substituting t = tan x (or use Queen\'s!)',
      'If f(x) ≥ 0 on [a, b] (a < b), a negative result ALWAYS signals a pole/error',
    ],
  },

  // ── Module 14: Part B · Geometrical Area Under & Between Curves ────────────
  {
    id: 'integ-mod-14',
    number: 14,
    title: 'Part B · Geometrical Area Under & Enclosed Between Simple Curves',
    shortTitle: 'Area Under & Between',
    priority: 'Very High',
    category: 'Part B · Applications',
    estimatedMinutes: 15,
    conceptSnapshot:
      'Geometrical area is strictly NON-NEGATIVE, separating it sharply from the signed definite integral. The area bounded by $y = f(x)$, the $x$-axis, and ordinates $x=a, x=b$ is $A = \\int_a^b |f(x)|\\,dx$. The area enclosed between two curves is $A = \\int_a^b |f(x) - g(x)|\\,dx$ (vertical $dx$ strips) or $A = \\int_c^d |x_R(y) - x_L(y)|\\,dy$ (horizontal $dy$ strips). Always sketch curves, find exact intersections, split at sign-flip crossings (ignoring tangential non-crossing touches), and exploit symmetry.',
    definitions: [
      {
        term: 'Geometrical Area Under a Curve',
        symbol: String.raw`A = \int_a^b |f(x)|\,dx`,
        definition: 'Sum of unsigned region areas above and below the $x$-axis on $[a,b]$; split at all roots where $f(x)$ changes sign.',
        condition: String.raw`a < b`,
      },
      {
        term: 'Area Between Curves (Vertical dx Strip)',
        symbol: String.raw`A = \int_a^b \bigl(y_{\text{upper}}(x) - y_{\text{lower}}(x)\bigr)\,dx`,
        definition: 'Integrates strip height $(y_{\\text{top}} - y_{\\text{bottom}})$ from left intersection $a$ to right intersection $b$; swap upper/lower at any crossing point.',
      },
      {
        term: 'Area Between Curves (Horizontal dy Strip)',
        symbol: String.raw`A = \int_c^d \bigl(x_{\text{right}}(y) - x_{\text{left}}(y)\bigr)\,dy`,
        definition: 'Ideal when curves are expressed cleanly as $x = h(y)$ (such as sideways parabolas $x = ky^2$) or when $dx$ strips would force splitting into multiple pieces.',
      },
    ],
    formulas: [
      {
        id: 'm14-circle-ellipse',
        title: 'Circle & Ellipse Exact Area Derivations',
        latex: String.raw`A_{\text{circle}} = 4\int_0^r \sqrt{r^2 - x^2}\,dx = \pi r^2, \qquad A_{\text{ellipse}} = 4\int_0^a \frac{b}{a}\sqrt{a^2 - x^2}\,dx = \pi a b`,
        meaning: 'Four-quadrant symmetry reduces both closed curves to Standard Form 7 ($\\int \\sqrt{a^2-x^2}\\,dx$).',
        commonMistake: 'Forgetting the factor of 4 after integrating only the first-quadrant piece.',
      },
      {
        id: 'm14-parabola-shortcuts',
        title: 'Three IISER IAT Parabola & Line Area Shortcuts',
        latex: String.raw`\begin{aligned}
\text{Two orthogonal parabolas } (y^2 = 4ax,\; x^2 = 4by) &\implies A = \frac{16ab}{3}, \\
\text{Parabola } y^2 = 4ax \text{ & line } y = mx &\implies A = \frac{8a^2}{3m^3}, \\
\text{Parabola } y = kx^2 \text{ & line } y = mx &\implies A = \frac{|m|^3}{6k^2}
\end{aligned}`,
        meaning: 'Instant 5-second formulas for standard parabola–line and parabola–parabola intersections; always verify if the problem bounds match the full enclosed lune!',
        commonMistake: 'Blindly applying 16ab/3 or 8a²/(3m³) when an additional coordinate axis or vertical line truncates the region!',
      },
      {
        id: 'm14-parabola-chord',
        title: 'Archimedes Parabolic Segment Rule',
        latex: String.raw`A_{\text{segment}} = \frac{2}{3} \times (\text{Base Width}) \times (\text{Perpendicular Vertex Height}) = \frac{4}{3} c \sqrt{\frac{c}{k}} \;\;(\text{for } x = ky^2,\; x = c)`,
        meaning: 'Area enclosed between a parabola and any latus-rectum or chord line equals two-thirds of the bounding rectangle.',
      },
    ],
    visualKey: 'area-between-curves-lab',
    visualCaption: 'Compare dx vs dy horizontal strips, inspect cubic order-switching at x = 0, verify tangential non-crossings, and compute ellipse πab.',
    propertiesAndPatterns: [
      'Five-Step Protocol for EVERY Area Problem: (1) Sketch both curves roughly; (2) Solve simultaneous intersections ($f(x)=g(x)$ or $x_1(y)=x_2(y)$); (3) Decide whether vertical $dx$ or horizontal $dy$ strips avoid splitting; (4) Check at a test midpoint on each subinterval which curve is upper/right; (5) Integrate positive differences and verify answer $> 0$.',
      'Order-Switch Rule: curves like $y = x$ and $y = x^3$ on $[-1, 1]$ cross THREE times ($-1, 0, 1$) and switch upper/lower order at $x = 0$! Integrating $\\int_{-1}^1 (x - x^3)dx$ gives $0$, whereas geometrical area $= 2\\int_0^1 (x - x^3)dx = \\frac{1}{2}$.',
      'Tangential Non-Crossing Rule: if $f(x) - g(x) = (x - c)^2$ touches zero tangentially at $c$ (an even multiplicity root), $f - g$ does NOT change sign across $c$, so NO sign flip occurs there!',
    ],
    comparisonTables: [
      {
        title: 'Choosing Vertical (dx) vs. Horizontal (dy) Integration Strips',
        headers: ['Region Geometry', 'Best Strip Orientation', 'Integrand & Bounds'],
        rows: [
          { cells: ['Bounded by $y = f(x)$, $y = g(x)$, $x = a, b$', 'Vertical $dx$ strips', '$\\int_a^b |f(x)-g(x)|\\,dx$'], isLatexCell: [false, false, false] },
          { cells: ['Sideways parabola $y^2 = 4ax$ & line $x = c$ or $y = mx + k$', 'Horizontal $dy$ strips', '$\\int_c^d (x_{\\text{right}}(y) - x_{\\text{left}}(y))\\,dy$'], isLatexCell: [false, false, false] },
          { cells: ['Region between circle $x^2+y^2=r^2$ & line $x = r/\\sqrt{2}$', 'Vertical $dx$ (or symmetry)', '$2\\int_{r/\\sqrt{2}}^r \\sqrt{r^2-x^2}\\,dx$'], isLatexCell: [false, false, false] },
          { cells: ['Bounded by $y=\\sin x, y=\\cos x$ on $[0, \\pi/2]$', 'Vertical $dx$ split at $\\pi/4$', '$\\int_0^{\\pi/4}(\\cos x - \\sin x)dx + \\int_{\\pi/4}^{\\pi/2}(\\sin x - \\cos x)dx$'], isLatexCell: [false, false, false] },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Area Between y = sin x and y = cos x per Lobe',
        technique: 'Each full lobe enclosed between adjacent intersections of $\\sin x$ and $\\cos x$ (e.g. from $\\frac{\\pi}{4}$ to $\\frac{5\\pi}{4}$) has exact area $2\\sqrt{2}$!',
        latex: String.raw`\int_{\pi/4}^{5\pi/4} |\sin x - \cos x|\,dx = 2\sqrt{2}`,
      },
      {
        title: '4ab/3 Latus Rectum Formula',
        technique: 'Area bounded by $y^2 = 4ax$ and its latus rectum $x = a$ is simply $\\frac{8}{3}a^2$ (using horizontal strips $2\\int_0^{2a}(a - y^2/(4a))dy$).',
        latex: String.raw`A_{\text{latus rectum}} = \frac{8}{3}a^2`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the area enclosed between $y^2 = 4x$ and $y = 2x - 4$.',
        steps: [
          'Notice $x = \\frac{y^2}{4}$ and $x = \\frac{y+4}{2}$ are BOTH single functions of $y$! Choose horizontal $dy$ strips.',
          'Find $y$-intersections: $\\frac{y^2}{4} = \\frac{y+4}{2} \\implies y^2 - 2y - 8 = 0 \\implies (y-4)(y+2) = 0 \\implies y = -2, 4$.',
          'At midpoint $y = 0$: line gives $x = 2$, parabola gives $x = 0$, so line is RIGHT and parabola is LEFT.',
          'Integrate: $A = \\int_{-2}^4 \\left(\\frac{y+4}{2} - \\frac{y^2}{4}\\right)dy = \\left[\\frac{y^2}{4} + 2y - \\frac{y^3}{12}\\right]_{-2}^4 = \\left(4 + 8 - \\frac{16}{3}\\right) - \\left(1 - 4 + \\frac{2}{3}\\right) = 9$.',
        ],
        takeaway: 'Horizontal $dy$ strips solve $y^2 = 4ax$ & oblique line problems in ONE clean integral instead of splitting around $(0,0)$.',
      },
    ],
    traps: [
      {
        id: 'm14-trap-missing-abs',
        trap: 'Reporting $0$ for the area enclosed by $y = \\sin x$ on $[0, 2\\pi]$ or $y = x, y = x^3$ on $[-1, 1]$.',
        whyWrong: 'Negative signed integrals cancel positive lobes, whereas geometrical area adds every lobe positively.',
        correction: 'Always split at every crossing where $f - g$ changes sign and integrate $|f(x) - g(x)|$.',
      },
      {
        id: 'm14-trap-tangent-flip',
        trap: 'Flipping the sign of $f(x) - g(x)$ at a tangential intersection where the curves touch without crossing.',
        whyWrong: 'At a tangent point like $(1, 1)$ for $y = x^2$ vs $y = 2x - 1$, $x^2 - (2x-1) = (x-1)^2 \\ge 0$ stays positive on BOTH sides!',
        correction: 'Test the sign of $f(x) - g(x)$ on each subinterval rather than blindly alternating signs at every intersection.',
      },
      {
        id: 'm14-trap-dx-no-split',
        trap: 'Integrating $2\\int_0^4 \\sqrt{4x}\\,dx$ when a line $y = 2x - 4$ cuts across the lower branch of $y^2 = 4x$.',
        whyWrong: 'Only part of the upper/lower boundary belongs to the parabola; vertical strips change their lower boundary curve at $x = 1$.',
        correction: 'Switch to horizontal $dy$ strips $\\int (x_{\\text{right}} - x_{\\text{left}})dy$ whenever boundaries are cleaner in $y$.',
      },
    ],
    rapidRecall: [
      'Area under curve = ∫ₐᵇ |f(x)| dx (NEVER negative or zero from cancellation!)',
      'Area between curves: ∫(y_top − y_bot)dx OR ∫(x_right − x_left)dy',
      'Circle area = πr²; Ellipse x²/a² + y²/b² = 1 has area πab',
      'y²=4ax & x²=4by ⇒ 16ab/3; y²=4ax & y=mx ⇒ 8a²/(3m³); y=kx² & y=mx ⇒ |m|³/(6k²)',
      'Tangential intersections (even roots) do NOT reverse upper/lower ordering!',
    ],
  },
];
