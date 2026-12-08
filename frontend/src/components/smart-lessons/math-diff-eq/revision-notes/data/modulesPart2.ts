import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── Module 05: First-Order Homogeneous Differential Equations ───────────
  {
    id: 'm05-homogeneous',
    number: 5,
    title: 'First-Order Homogeneous Differential Equations',
    shortTitle: 'Homogeneous',
    priority: 'Very High',
    category: '1st-Order Solution Techniques',
    estimatedMinutes: 14,
    conceptSnapshot:
      'A first-order ODE is homogeneous (ratio-type) when $dy/dx$ is invariant under radial scaling: $F(\\lambda x, \\lambda y) = \\lambda^0 F(x, y) = F(x, y)$, meaning it depends purely on the dimensionless ratio $y/x$. Setting $y = vx$ (with Product Rule $dy/dx = v + x\\,dv/dx$) turns the equation separable into $dv / (F(v) - v) = dx / x$. Before dividing by $F(v) - v$, always solve $F(v) = v$ to catch missing straight-line ray solutions $y = kx$!',
    definitions: [
      {
        term: 'Homogeneous Function of Degree $n$',
        symbol: 'F(\\lambda x, \\lambda y) = \\lambda^n F(x, y)',
        definition:
          'A function scaling by $\\lambda^n$ when both arguments are multiplied by $\\lambda > 0$. Note: this degree $n$ is completely distinct from the ODE degree of Module 01!',
      },
      {
        term: 'Homogeneous First-Order ODE',
        symbol: '\\frac{dy}{dx} = F\\!\\left(\\frac{y}{x}\\right) \\quad (x \\neq 0)',
        definition:
          'An ODE whose right-hand side is homogeneous of degree $0$ (equivalently $M(x, y)\\,dx + N(x, y)\\,dy = 0$ where $M, N$ share equal degree $n$).',
        condition: 'x \\neq 0',
      },
      {
        term: 'Constant-Ratio Ray Solution',
        symbol: 'F(k) = k \\implies y = kx',
        definition:
          'Any straight line through the origin where $F(v) - v = 0$; lost if you divide by $F(v) - v$ without checking roots first.',
      },
    ],
    formulas: [
      {
        id: 'homog-y-vx',
        title: 'Standard $y = vx$ Reduction Formula',
        latex: 'y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx} = F(v) \\implies \\int \\frac{dv}{F(v) - v} = \\ln|x| + C',
        condition: 'x \\neq 0,\\; F(v) \\neq v',
        meaning: 'Every degree-0 ratio ODE transforms into a pure separable equation in $(v, x)$ via the Product Rule.',
        commonMistake: 'Writing $\\frac{dy}{dx} = \\frac{dv}{dx} x$ and forgetting the $+ v$ term from the Product Rule!',
      },
      {
        id: 'homog-x-vy',
        title: 'Symmetric $x = vy$ Alternative (When $G(x/y)$ Is Simpler)',
        latex: '\\frac{dx}{dy} = G\\!\\left(\\frac{x}{y}\\right) \\xrightarrow{x = vy} v + y\\frac{dv}{dy} = G(v) \\implies \\int \\frac{dv}{G(v) - v} = \\ln|y| + C',
        condition: 'y \\neq 0,\\; G(v) \\neq v',
        meaning: 'Preferred whenever $dx/dy$ has simpler functions of $x/y$ (such as $e^{x/y}$ or $\\cos(x/y)$ in $dx/dy$ or $M\\,dx + N\\,dy = 0$).',
      },
      {
        id: 'homog-degenerate',
        title: 'Degenerate Case $F(v) - v \\equiv 0$',
        latex: '\\frac{dy}{dx} = \\frac{y}{x} \\implies v + x\\frac{dv}{dx} = v \\implies x\\frac{dv}{dx} = 0 \\implies y = Cx',
        condition: 'x \\neq 0',
        meaning: 'When $F(v) = v$ identically, NEVER divide by $F(v) - v = 0$; instead $dv/dx = 0$ gives $v = C$ directly.',
      },
      {
        id: 'homog-reducible',
        title: 'Reducible Non-Homogeneous Ratio ($\\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$)',
        latex: 'a_1 b_2 \\neq a_2 b_1 \\implies x = X + h,\\; y = Y + k; \\qquad a_1 b_2 = a_2 b_1 \\implies u = a_1 x + b_1 y',
        meaning: 'Non-zero constants $c_1, c_2$ shift the origin to the line intersection $(h, k)$ when lines intersect, or collapse via $u = a_1 x + b_1 y$ when parallel.',
      },
    ],
    visualKey: 'homogeneous-scaling-lab',
    visualCaption: 'Test F(λx, λy) = F(x, y) invariance along rays and trace the y = vx reduction.',
    comparisonTables: [
      {
        title: 'Choosing y = vx vs. x = vy vs. Reducible Shifts',
        headers: ['Equation Cue', 'Best Substitution', 'Differential Transform', 'Why Chosen'],
        rows: [
          {
            cells: ['\\text{Contains } \\frac{y}{x},\\; \\sin(y/x),\\; e^{y/x}', 'y = vx', 'dy = v\\,dx + x\\,dv', 'Algebra collapses directly to $F(v)$'],
            isLatexCell: [true, true, true, false],
          },
          {
            cells: ['\\text{Contains } \\frac{x}{y},\\; e^{x/y} \\text{ multiplying } dx', 'x = vy', 'dx = v\\,dy + y\\,dv', 'Avoids ugly $1/v$ denominators inside exponentials/trig'],
            isLatexCell: [true, true, true, false],
          },
          {
            cells: ['\\frac{dy}{dx} = \\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}\\; (\\Delta \\neq 0)', 'x = X+h,\\; y = Y+k', 'dY/dX = dy/dx', 'Intersection $(h, k)$ kills constants $c_1, c_2$'],
            isLatexCell: [true, true, true, false],
          },
          {
            cells: ['\\frac{dy}{dx} = \\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}\\; (\\Delta = 0)', 'u = a_1 x + b_1 y', 'du/dx = a_1 + b_1 y\'', 'Parallel lines collapse to separable in $u$'],
            isLatexCell: [true, true, true, false],
          },
        ],
      },
    ],
    propertiesAndPatterns: [
      'A polynomial ratio $\\frac{P(x, y)}{Q(x, y)}$ is homogeneous of degree $0$ if and only if EVERY term in $P$ and EVERY term in $Q$ has the exact same total degree $(i + j)$.',
      'Watch out for terminology overload: $y\' = x + y$ is a homogeneous *function* of degree $1$, NOT a degree-0 homogeneous ODE! Meanwhile $y\' + P(x)y = 0$ is called a *homogeneous linear* ODE ($Q = 0$).',
      'Whenever $\\sqrt{x^2 + y^2}$ appears in a homogeneous ratio, remember $\\sqrt{x^2 + y^2} = |x|\\sqrt{1 + v^2}$! On $x < 0$, $|x| = -x$, which flips the sign of $\\frac{\\sqrt{x^2 + y^2}}{x}$!',
      'At the end of integration, always replace $v = y/x$ (or $v = x/y$) and preserve $x \\neq 0$ (or $y \\neq 0$) domain boundaries.',
    ],
    shortcuts: [
      {
        title: '10-Second $M\\,dx + N\\,dy = 0$ Degree Check',
        technique: 'Sum exponents $(a + b)$ of $x^a y^b$ in every single term of both $M(x, y)$ and $N(x, y)$. If every term sums to the exact same integer $d$, the ODE is homogeneous.',
        latex: '(x^2 - y^2)\\,dx + 2xy\\,dy = 0 \\implies \\text{deg } 2 = 2 = 2 \\implies \\text{Homogeneous!}',
      },
      {
        title: 'Instant Special Linear+Homogeneous Dual Check',
        technique: 'Equations like $\\frac{dy}{dx} = 1 + \\frac{y}{x}$ are BOTH homogeneous ($y = vx$) AND linear in $y$ ($y\' - \\frac{1}{x}y = 1$ with $\\mu = 1/x$). Pick whichever gives easier integration!',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve $\\left(1 + e^{x/y}\\right)dx + e^{x/y}\\left(1 - \\frac{x}{y}\\right)dy = 0$ ($y \\neq 0$).',
        steps: [
          'Notice every occurrence of ratio is $x/y$, so substitute $x = vy \\implies dx = v\\,dy + y\\,dv$ instead of $y = vx$.',
          'Substitute: $(1 + e^v)(v\\,dy + y\\,dv) + e^v(1 - v)\\,dy = 0$.',
          'Group $dy$ and $dv$: $[v + v e^v + e^v - v e^v]\\,dy + y(1 + e^v)\\,dv = 0 \\implies (v + e^v)\\,dy + y(1 + e^v)\\,dv = 0$.',
          'Separate: $\\frac{1 + e^v}{v + e^v}\\,dv + \\frac{dy}{y} = 0 \\implies \\ln|v + e^v| + \\ln|y| = \\ln C \\implies y(v + e^v) = C \\implies x + y e^{x/y} = C$.',
        ],
        takeaway: 'Seeing $e^{x/y}$ multiplying $dx$ is an immediate signal to use $x = vy$ rather than $y = vx$.',
      },
      {
        prompt: 'Solve $\\frac{dy}{dx} = \\frac{y}{x} + \\left(\\frac{y}{x}\\right)^2$ ($x \\neq 0$).',
        steps: [
          'Let $y = vx \\implies v + x\\frac{dv}{dx} = v + v^2 \\implies x\\frac{dv}{dx} = v^2$.',
          'Check $F(v) - v = v^2 = 0 \\implies v = 0$ gives straight-line solution $y = 0$.',
          'For $v \\neq 0$: $\\int v^{-2}\\,dv = \\int \\frac{dx}{x} \\implies -\\frac{1}{v} = \\ln|x| + C \\implies y = -\\frac{x}{\\ln|x| + C}$ (and $y = 0$).',
        ],
        takeaway: 'Check $F(v) = v$ before dividing by $F(v) - v$; here it rescues $y = 0$.',
      },
    ],
    traps: [
      {
        id: 'm05-trap-product-rule',
        trap: 'Differentiating $y = vx$ as $y\' = x\\,dv/dx$ without the $+v$ term.',
        whyWrong: 'Both $v(x)$ and $x$ depend on $x$, so $(vx)\' = v + x v\'$.',
        correction: 'Always write $dy/dx = v + x(dv/dx)$ and subtract $v$ from $F(v)$ to get $x(dv/dx) = F(v) - v$.',
      },
      {
        id: 'm05-trap-sqrt-sign',
        trap: 'Simplifying $\\sqrt{x^2 + y^2} / x$ to $\\sqrt{1 + (y/x)^2}$ for all $x \\neq 0$.',
        whyWrong: '$\\sqrt{x^2} = |x|$, which equals $+x$ on $(0, \\infty)$ but $-x$ on $(-\\infty, 0)$.',
        correction: 'Use $\\operatorname{sgn}(x)\\sqrt{1 + v^2}$ whenever pulling $x^2$ out of an even root.',
        latex: '\\frac{\\sqrt{x^2 + y^2}}{x} = \\begin{cases} +\\sqrt{1+v^2}, & x > 0 \\\\ -\\sqrt{1+v^2}, & x < 0 \\end{cases}',
      },
      {
        id: 'm05-trap-deg1',
        trap: 'Calling $\\frac{dy}{dx} = x + y$ a homogeneous ODE because $F(tx, ty) = t(x+y)$.',
        whyWrong: '$F(tx, ty) = t^1 F(x, y)$ has degree $1 \\neq 0$, so $y = vx$ leaves an uncancelled $x$ factor.',
        correction: 'Only degree-$0$ scaling ($F(tx, ty) = F(x, y)$) yields a homogeneous first-order ODE; $y\' = x+y$ is Linear in $y$.',
      },
    ],
    rapidRecall: [
      'Homogeneous ODE $\\iff F(\\lambda x, \\lambda y) = F(x, y)$ (degree $0$!) $\\iff M, N$ share identical total degree',
      'Use $y = vx \\implies y\' = v + x v\'$ (NEVER forget $+ v$!) $\\implies \\frac{dv}{F(v) - v} = \\frac{dx}{x}$',
      'Use $x = vy \\implies dx/dy = v + y(dv/dy)$ whenever $x/y$ dominates ($e^{x/y}, \\sin(x/y)$)',
      'Always solve $F(v) = v$ before dividing to recover ray solutions $y = kx$',
      'Watch $\\sqrt{x^2} = |x|$ sign flip on $x < 0$',
      'Shift $(x, y) \\to (X+h, Y+k)$ for $\\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$ when $a_1 b_2 \\neq a_2 b_1$',
    ],
  },

  // ── Module 06: Linear Differential Equations with y as Dependent Var ────
  {
    id: 'm06-linear-y',
    number: 6,
    title: 'Linear Differential Equations with y as the Dependent Variable',
    shortTitle: 'Linear in y',
    priority: 'Very High',
    category: 'Integrating Factor & Bernoulli',
    estimatedMinutes: 14,
    conceptSnapshot:
      'A first-order ODE is linear in $y$ if it normalizes to $\\frac{dy}{dx} + P(x)y = Q(x)$ (by dividing through by any leading coefficient $A(x) \\neq 0$ first). Multiplying by the integrating factor $\\mu(x) = e^{\\int P(x)\\,dx}$ transforms the LHS into an exact Product Rule derivative $\\frac{d}{dx}[y \\cdot \\mu(x)] = Q(x)\\mu(x)$, collapsing the ODE to a single quadrature. Equations of the form $y\' + P(x)y = Q(x)y^n$ (Bernoulli) reduce directly to this linear form via $v = y^{1-n}$.',
    definitions: [
      {
        term: 'Normalized Standard Linear ODE in $y$',
        symbol: '\\frac{dy}{dx} + P(x)y = Q(x)',
        definition:
          'Canonical form where the coefficient of $dy/dx$ is strictly $+1$. Always divide $A(x)y\' + B(x)y = C(x)$ by $A(x)$ on connected intervals avoiding $A(x) = 0$ before reading $P(x)$ and $Q(x)$.',
        condition: '\\text{Coeff of } y\' = 1',
      },
      {
        term: 'Integrating Factor (I.F.)',
        symbol: '\\mu(x) = e^{\\int P(x)\\,dx}',
        definition:
          'A nonzero function chosen so that $\\mu\'(x) = \\mu(x)P(x)$, converting $\\mu y\' + \\mu P y$ identically into $\\frac{d}{dx}[y\\mu(x)]$.',
      },
      {
        term: 'Bernoulli Differential Equation',
        symbol: '\\frac{dy}{dx} + P(x)y = Q(x)y^n',
        definition:
          'A nonlinear first-order ODE reducible to linear form in $v = y^{1-n}$ after dividing by $y^n$ (with $y = 0$ checked as an equilibrium when $n > 0$).',
        condition: 'n \\neq 0, 1',
      },
    ],
    formulas: [
      {
        id: 'liny-if',
        title: 'Integrating Factor & General Solution',
        latex: '\\mu(x) = e^{\\int P(x)\\,dx}, \\qquad \\frac{d}{dx}\\bigl[y\\cdot\\mu(x)\\bigr] = Q(x)\\mu(x) \\implies y\\cdot\\mu(x) = \\int Q(x)\\mu(x)\\,dx + C',
        condition: 'P, Q \\text{ continuous on } I',
        meaning: 'Do NOT add $+C$ inside $\\int P(x)\\,dx$; scaling $\\mu$ cancels across the equation anyway.',
        commonMistake: 'Reading $P(x)$ BEFORE dividing out the coefficient of $dy/dx$, or adding $+C$ outside $1/\\mu(x)$!',
      },
      {
        id: 'liny-ivp-definite',
        title: 'Definite Integral IVP Formula (Handles Non-Elementary Integrals)',
        latex: 'y(x) = \\frac{y_0 + \\int_{x_0}^{x} \\mu(t)Q(t)\\,dt}{\\mu(x)}, \\qquad \\mu(x) = \\exp\\!\\left(\\int_{x_0}^{x} P(t)\\,dt\\right)',
        condition: '\\mu(x_0) = 1',
        meaning: 'Guarantees $y(x_0) = y_0$ even when $\\int \\mu Q$ has no closed elementary antiderivative (frequent IAT conceptual question!).',
      },
      {
        id: 'liny-const-coeff',
        title: 'Constant-Coefficient Steady-State Solution',
        latex: '\\frac{dy}{dx} + ay = b \\; (a \\neq 0) \\implies \\mu = e^{ax} \\implies y = \\frac{b}{a} + Ce^{-ax}',
        condition: 'a \\neq 0',
        meaning: 'Splits cleanly into steady equilibrium $b/a$ plus transient exponential decay/growth $Ce^{-ax}$.',
      },
      {
        id: 'liny-bernoulli',
        title: 'Bernoulli Transformation ($n \\neq 0, 1$)',
        latex: 'y\' + P(x)y = Q(x)y^n \\xrightarrow{v = y^{1-n}} \\frac{dv}{dx} + (1 - n)P(x)v = (1 - n)Q(x)',
        condition: 'n \\neq 0, 1',
        meaning: 'Divide by $y^n$, let $v = y^{1-n}$ so $v\' = (1-n)y^{-n}y\'$, and apply standard I.F. $e^{(1-n)\\int P\\,dx}$ to $v$.',
        commonMistake: 'Forgetting the factor $(1 - n)$ multiplying BOTH $P(x)$ and $Q(x)$ after substituting $v = y^{1-n}$!',
      },
      {
        id: 'liny-log-if',
        title: 'Logarithmic Integrating Factor Collapse ($e^{\\ln|u|}$)',
        latex: '\\int P(x)\\,dx = k\\ln|g(x)| \\implies \\mu(x) = e^{\\ln|g(x)|^k} = |g(x)|^k \\implies \\text{drop } |\\cdot| \\text{ on connected branch}',
        condition: 'g(x) \\neq 0',
        meaning: 'On any connected interval avoiding roots of $g(x)$, sign $\\pm 1$ is constant and cancels out of $\\mu(x)y\' + \\mu P y = \\mu Q$.',
      },
    ],
    visualKey: 'linear-y-integrating-factor-lab',
    visualCaption: 'Walk through A(x) normalization, integrating factor μ(x), product collapse, and domain poles.',
    comparisonTables: [
      {
        title: 'Common Integrating Factors & Special Linear Forms',
        headers: ['Normalized Term $P(x)$', '$\\int P(x)\\,dx$', 'Integrating Factor $\\mu(x)$', 'Trap / Domain Guard'],
        rows: [
          {
            cells: ['\\frac{n}{x}', 'n\\ln|x|', 'x^n', 'Exclude $x = 0$; sign cancels on $(0,\\infty)$ or $(-\\infty,0)$'],
            isLatexCell: [true, true, true, false],
          },
          {
            cells: ['\\tan x', '-\\ln|\\cos x| = \\ln|\\sec x|', '\\sec x', 'Watch sign! $\\int \\tan x = -\\ln|\\cos x|$, NOT $+\\ln|\\cos x|$'],
            isLatexCell: [true, true, true, false],
          },
          {
            cells: ['\\cot x', '\\ln|\\sin x|', '\\sin x', 'Exclude $x = k\\pi$'],
            isLatexCell: [true, true, true, false],
          },
          {
            cells: ['\\frac{-2x}{1 + x^2}', '-\\ln(1 + x^2)', '\\frac{1}{1 + x^2}', 'Positive everywhere on $\\mathbb{R}$ ($1+x^2 \\ge 1$)'],
            isLatexCell: [true, true, true, false],
          },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Superposition Principle: If $y_1, y_2$ solve $y\' + P(x)y = Q(x)$, their difference $y_1 - y_2$ solves the homogeneous linear equation $y\' + P(x)y = 0$, so $y_{\\text{gen}} = y_{\\text{part}} + C y_{\\text{homog}}$.',
      'Always simplify $e^{k\\ln f(x)} = [f(x)]^k$ BEFORE integrating $Q(x)\\mu(x)$! Notice $e^{-\\ln x} = x^{-1} = 1/x$, NOT $-x$!',
      'Notice the sign of $P(x)$: in $y\' - \\frac{2}{x}y = x^3$, $P(x) = -2/x$, giving $\\mu(x) = e^{-2\\ln|x|} = 1/x^2$.',
      'In IVP problems where an integral has no closed form (e.g., $\\int e^{x^2}dx$), leave the answer as $y(x) = \\mu(x)^{-1}[y_0 + \\int_{x_0}^x \\mu(t)Q(t)\\,dt]$ or apply Fundamental Theorem of Calculus directly.',
    ],
    shortcuts: [
      {
        title: '10-Second $e^{-\\ln f(x)}$ Simplification',
        technique: 'Move the negative sign inside the exponent BEFORE cancelling $e^{\\ln(\\cdot)}$: $e^{-2\\ln|\\sec x|} = e^{\\ln(\\cos^2 x)} = \\cos^2 x$.',
        latex: 'e^{-k\\ln|f(x)|} = \\left(e^{\\ln|f(x)|}\\right)^{-k} = |f(x)|^{-k}',
      },
      {
        title: 'Extended Bernoulli ($f\'(y) y\' + P(x)f(y) = Q(x)$)',
        technique: 'Whenever you spot $f\'(y)\\frac{dy}{dx} + P(x)f(y) = Q(x)$ (e.g., $\\sec^2 y \\cdot y\' + P(x)\\tan y = Q(x)$ or $\\frac{1}{y}y\' + P(x)\\ln y = Q(x)$), immediately substitute $v = f(y)$ to obtain $v\' + P(x)v = Q(x)$!',
        latex: '\\cos y \\frac{dy}{dx} + P(x)\\sin y = Q(x) \\xrightarrow{v = \\sin y} \\frac{dv}{dx} + P(x)v = Q(x)',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve $(1 + x^2)\\frac{dy}{dx} + 2xy = \\cos x$ with $y(0) = 2$.',
        steps: [
          'Normalize by dividing by $1 + x^2 > 0$: $\\frac{dy}{dx} + \\frac{2x}{1 + x^2}y = \\frac{\\cos x}{1 + x^2}$.',
          'Compute $\\mu(x) = \\exp\\!\\left(\\int \\frac{2x}{1 + x^2}\\,dx\\right) = e^{\\ln(1 + x^2)} = 1 + x^2$.',
          'Collapse LHS: $\\frac{d}{dx}\\bigl[(1 + x^2)y\\bigr] = \\cos x \\implies (1 + x^2)y = \\sin x + C$.',
          'Apply $y(0) = 2$: $(1)(2) = 0 + C \\implies C = 2 \\implies y = \\frac{\\sin x + 2}{1 + x^2}$.',
        ],
        takeaway: 'Notice how $(1 + x^2)y\' + 2xy$ was ALREADY an exact product derivative $\\frac{d}{dx}[(1+x^2)y]$ once normalized and remultiplied by $\\mu$!',
      },
      {
        prompt: 'Solve $\\frac{dy}{dx} + \\frac{y}{x} = x^2 y^2$ ($x > 0$).',
        steps: [
          'Recognize Bernoulli with $n = 2$ (and equilibrium $y = 0$). Divide by $y^2$: $y^{-2}y\' + \\frac{1}{x}y^{-1} = x^2$.',
          'Substitute $v = y^{-1} \\implies v\' = -y^{-2}y\' \\implies -v\' + \\frac{v}{x} = x^2 \\implies v\' - \\frac{1}{x}v = -x^2$.',
          'I.F. $\\mu(x) = e^{-\\ln x} = \\frac{1}{x}$. Then $\\frac{d}{dx}\\left(\\frac{v}{x}\\right) = -x \\implies \\frac{v}{x} = -\\frac{x^2}{2} + C$.',
          'Back-substitute $v = 1/y$: $\\frac{1}{xy} = C - \\frac{x^2}{2} \\implies y = \\frac{1}{x(C - x^2/2)}$ (plus $y = 0$).',
        ],
        takeaway: 'Carefully keep the negative sign when differentiating $v = y^{-1}$ so $v\'$ flips the sign of $P(x)$ and $Q(x)$!',
      },
    ],
    traps: [
      {
        id: 'm06-trap-normalize-first',
        trap: 'Taking $P(x) = B(x)$ directly in $A(x)y\' + B(x)y = C(x)$ without dividing by $A(x)$.',
        whyWrong: 'In $(x + 1)y\' - 2y = (x+1)^4$, $P(x) = -\\frac{2}{x+1}$, NOT $-2$.',
        correction: 'ALWAYS normalize the coefficient of $dy/dx$ to $+1$ first and exclude points where $A(x) = 0$.',
      },
      {
        id: 'm06-trap-c-outside',
        trap: 'Writing $y = \\frac{1}{\\mu}\\int Q\\mu\\,dx + C$ instead of $y = \\frac{1}{\\mu}\\left(\\int Q\\mu\\,dx + C\\right)$.',
        whyWrong: '$C$ arises from integrating $\\frac{d}{dx}(\\mu y) = Q\\mu$, so $\\mu y = \\int Q\\mu\\,dx + C$, and $C$ MUST be divided by $\\mu(x)$!',
        correction: 'Write $y \\cdot \\mu(x) = \\int Q(x)\\mu(x)\\,dx + C$ FIRST, then divide the ENTIRE RHS by $\\mu(x)$.',
        latex: 'y = \\frac{1}{\\mu(x)}\\left(\\int Q(x)\\mu(x)\\,dx + C\\right)',
      },
      {
        id: 'm06-trap-exp-neg-ln',
        trap: 'Evaluating $e^{-\\ln x}$ as $-x$.',
        whyWrong: '$-\\ln x = \\ln(x^{-1})$, so $e^{-\\ln x} = 1/x$.',
        correction: 'Move any leading coefficient into the exponent of the logarithm before cancelling $e^{\\ln(\\cdot)}$.',
      },
    ],
    rapidRecall: [
      'Normalize $A(x)y\' + B(x)y = C(x)$ by dividing by $A(x)$ BEFORE computing $\\mu(x)$',
      'Integrating factor: $\\mu(x) = e^{\\int P(x)\\,dx}$ (preserve the sign of $P(x)$!)',
      'Product collapse: $\\frac{d}{dx}[y \\cdot \\mu(x)] = Q(x)\\mu(x) \\implies y \\cdot \\mu(x) = \\int Q\\mu\\,dx + C$',
      '$+C$ is ALWAYS divided by $\\mu(x)$ ($y = \\mu^{-1}\\int Q\\mu\\,dx + C\\mu^{-1}$)',
      'Simplify $e^{-k\\ln|g(x)|} = |g(x)|^{-k}$ before integrating RHS',
      'Bernoulli $y\' + P(x)y = Q(x)y^n \\implies$ substitute $v = y^{1-n}$ to get $v\' + (1-n)Pv = (1-n)Q$',
    ],
  },

  // ── Module 07: Linear Differential Equations with x as Dependent Var ────
  {
    id: 'm07-linear-x',
    number: 7,
    title: 'Linear Differential Equations with x as the Dependent Variable',
    shortTitle: 'Linear in x',
    priority: 'Very High',
    category: 'Variable-Role Reversal',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Differential equations do not care which letter is independent. Many exam equations that look hopelessly nonlinear in $y$ (such as $\\frac{dy}{dx} = \\frac{1}{x + y}$ or $(1 + y^2)dx + (x - \\tan^{-1}y)\\,dy = 0$) collapse into a textbook first-order linear ODE the instant you invert $\\frac{dy}{dx} \\mapsto \\frac{dx}{dy}$ to obtain $\\frac{dx}{dy} + P(y)x = Q(y)$, solve with $\\mu(y) = e^{\\int P(y)\\,dy}$, and plot $(x(y), y)$.',
    definitions: [
      {
        term: 'Linear ODE in $x$ (with $y$ Independent)',
        symbol: '\\frac{dx}{dy} + P(y)x = Q(y)',
        definition:
          'A first-order ODE where $x$ and $dx/dy$ appear only to degree $1$ with coefficients depending solely on $y$.',
        condition: '\\text{Coeff of } dx/dy = 1',
      },
      {
        term: 'Integrating Factor in $y$',
        symbol: '\\mu(y) = e^{\\int P(y)\\,dy}',
        definition:
          'Integrating factor integrated with respect to $y$, collapsing the LHS into $\\frac{d}{dy}[x \\cdot \\mu(y)] = Q(y)\\mu(y)$.',
      },
      {
        term: 'Derivative-Reversal Validity Condition',
        symbol: '\\frac{dx}{dy} = \\left(\\frac{dy}{dx}\\right)^{-1} \\quad \\text{where } \\frac{dy}{dx} \\neq 0, \\infty',
        definition:
          'By the Inverse Function Theorem, inverting $dy/dx$ to $dx/dy$ is locally valid wherever the tangent is neither horizontal ($dy/dx = 0$) nor vertical ($dx/dy = 0$).',
      },
    ],
    formulas: [
      {
        id: 'linx-master',
        title: 'Linear-in-$x$ Integrating Factor & Solution',
        latex: '\\frac{dx}{dy} + P(y)x = Q(y) \\implies \\mu(y) = e^{\\int P(y)\\,dy}, \\qquad x\\cdot\\mu(y) = \\int Q(y)\\mu(y)\\,dy + C',
        condition: 'P(y), Q(y) \\text{ continuous on connected } y\\text{-interval}',
        meaning: 'Identical algorithm to Module 06 with the roles of $x$ and $y$ swapped everywhere.',
        commonMistake: 'Integrating $\\int P(y)\\,dx$ or plotting $(y, x(y))$ instead of true Cartesian coordinates $(x(y), y)$.',
      },
      {
        id: 'linx-inversion-cue',
        title: 'Rational Reciprocal Reversal Identity',
        latex: '\\frac{dy}{dx} = \\frac{1}{A(y)x + B(y)} \\iff \\frac{dx}{dy} - A(y)x = B(y)',
        condition: 'A(y)x + B(y) \\neq 0',
        meaning: 'Whenever $x$ appears linearly ONLY inside a denominator of $dy/dx$, taking reciprocals reveals a linear ODE in $x$ immediately.',
      },
      {
        id: 'linx-bernoulli',
        title: 'Bernoulli in $x$ ($x\' + P(y)x = Q(y)x^n$)',
        latex: '\\frac{dx}{dy} + P(y)x = Q(y)x^n \\xrightarrow{v = x^{1-n}} \\frac{dv}{dy} + (1 - n)P(y)v = (1 - n)Q(y)',
        condition: 'n \\neq 0, 1',
        meaning: 'Handles mixed nonlinear equations like $y\\,dx + (x - x^2 y^2)\\,dy = 0$ cleanly by reversing roles first.',
      },
    ],
    visualKey: 'linear-x-role-reversal-lab',
    visualCaption: 'Compare why dy/dx fails linearity in y vs. clean dx/dy + P(y)x = Q(y) solution on (x(y), y).',
    comparisonTables: [
      {
        title: 'Linear in y vs. Linear in x — Complete Side-by-Side Blueprint',
        headers: ['Feature', 'Linear in $y$', 'Linear in $x$'],
        rows: [
          {
            cells: ['Variables', '$x$ independent, $y$ dependent', '$y$ independent, $x$ dependent'],
            isLatexCell: [false, false, false],
          },
          {
            cells: ['Standard Form', '\\frac{dy}{dx} + P(x)y = Q(x)', '\\frac{dx}{dy} + P(y)x = Q(y)'],
            isLatexCell: [false, true, true],
          },
          {
            cells: ['Integrating Factor', '\\mu(x) = e^{\\int P(x)\\,dx}', '\\mu(y) = e^{\\int P(y)\\,dy}'],
            isLatexCell: [false, true, true],
          },
          {
            cells: ['Collapsed Product Rule', '\\frac{d}{dx}[y\\mu(x)] = Q(x)\\mu(x)', '\\frac{d}{dy}[x\\mu(y)] = Q(y)\\mu(y)'],
            isLatexCell: [false, true, true],
          },
          {
            cells: ['Cartesian Graph Points', '(x, f(x))', '(g(y), y) \\text{ (DO NOT swap axes!)}'],
            isLatexCell: [false, true, true],
          },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Spot Linear-in-$x$ in 3 seconds: inspect the equation in differential form $M(x, y)\\,dx + N(x, y)\\,dy = 0$. If $x$ appears at most to power $1$ (and NEVER inside $\\sin x, e^x, x^2$) while $y$ appears inside complex functions ($\\tan^{-1} y, e^y, y^3$), divide by $dy$ and solve for $x(y)$!',
      'Always verify where $dx/dy$ inversion breaks down: any locus where the original denominator vanishes (e.g., $x + y = 0$ in $dy/dx = 1/(x+y)$) corresponds to vertical tangent points of $y(x)$, which correspond smoothly to $dx/dy = 0$ on $x(y)$.',
      'Watch out for disconnected $y$-intervals when $P(y)$ has poles (e.g., $P(y) = 1/y$ forbids crossing the horizontal axis $y = 0$, splitting $(0, \\infty)$ from $(-\\infty, 0)$).',
    ],
    shortcuts: [
      {
        title: 'Degree-1 Variable-Counting Filter',
        technique: 'Count the highest power and nonlinear appearances of $x$ vs $y$ in the entire ODE: whichever variable appears ONLY linearly (degree $\\le 1$, zero transcendental wrappers) is the dependent variable to solve for!',
        latex: '(y e^y - x)\\,dy = (1 + y^2)\\,dx \\implies x \\text{ is degree } 1 \\text{ only} \\implies \\text{solve } \\frac{dx}{dy} + P(y)x = Q(y)',
      },
      {
        title: 'Classic IAT Arccot/Arctan Pattern',
        technique: 'For $(1 + y^2)\\,dx + (x - e^{\\tan^{-1}y})\\,dy = 0$: $\\mu(y) = e^{\\tan^{-1}y}$ immediately gives $\\frac{d}{dy}(x e^{\\tan^{-1}y}) = \\frac{e^{2\\tan^{-1}y}}{1+y^2}$, which integrates directly via $t = \\tan^{-1}y$!',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve $\\tan^{-1}y \\cdot dy - dx = \\frac{x}{1 + y^2}\\,dy$ with $x(0) = 0$, and find $x(1)$.',
        steps: [
          'Rearrange to isolate $dx/dy$: $\\frac{dx}{dy} + \\frac{1}{1 + y^2}x = \\tan^{-1}y$.',
          'Identify $P(y) = \\frac{1}{1+y^2}$ and $Q(y) = \\tan^{-1}y \\implies \\mu(y) = e^{\\int \\frac{dy}{1+y^2}} = e^{\\tan^{-1}y}$.',
          'Integrate $\\int (\\tan^{-1}y)\\,e^{\\tan^{-1}y}\\,\\frac{dy}{1+y^2}$? Careful! Here $Q(y) = \\tan^{-1}y$ does NOT have $\\frac{1}{1+y^2}$!Wait: check standard form $(1 + y^2)dx + (x - \\tan^{-1}y)dy = 0 \\implies \\frac{dx}{dy} + \\frac{1}{1+y^2}x = \\frac{\\tan^{-1}y}{1+y^2}$!',
          'With RHS $\\frac{\\tan^{-1}y}{1+y^2}$, substitute $t = \\tan^{-1}y \\; (dt = \\frac{dy}{1+y^2})$: $x e^t = \\int t e^t\\,dt = (t - 1)e^t + C$.',
          'At $y = 0$ ($t = 0$): $0 = -1 + C \\implies C = 1 \\implies x = (\\tan^{-1}y - 1) + e^{-\\tan^{-1}y}$. At $y = 1$ ($t = \\pi/4$): $x(1) = \\frac{\\pi}{4} - 1 + e^{-\\pi/4}$.',
        ],
        takeaway: 'Dividing by $1 + y^2$ supplies the exact $dt = \\frac{dy}{1+y^2}$ Jacobian needed to integrate $\\int t e^t\\,dt$!',
      },
      {
        prompt: 'Solve $\\frac{dy}{dx} = \\frac{1}{x + y}$ given $y(0) = 1$.',
        steps: [
          'Invert ($x + y \\neq 0$): $\\frac{dx}{dy} = x + y \\implies \\frac{dx}{dy} - x = y$.',
          '$P(y) = -1 \\implies \\mu(y) = e^{-y}$. Collapse: $\\frac{d}{dy}(x e^{-y}) = y e^{-y}$.',
          'Integrate by parts: $x e^{-y} = -(y + 1)e^{-y} + C \\implies x = -y - 1 + C e^y$.',
          'Apply $x = 0$ when $y = 1$: $0 = -2 + Ce \\implies C = 2e^{-1} \\implies x = 2e^{y - 1} - y - 1$.',
        ],
        takeaway: 'Notice how IVP $y(0) = 1$ simply sets $(x_0, y_0) = (0, 1)$, evaluated directly in $x(y_0) = x_0$!',
      },
    ],
    traps: [
      {
        id: 'm07-trap-wrong-if-var',
        trap: 'Trying to integrate $P(y)$ with respect to $x$, or computing $\\mu = e^{\\int P(y)\\,dx}$.',
        whyWrong: 'In $dx/dy + P(y)x = Q(y)$, $y$ is the independent variable of differentiation and integration.',
        correction: 'Always compute $\\mu(y) = e^{\\int P(y)\\,dy}$ and $\\int Q(y)\\mu(y)\\,dy$.',
      },
      {
        id: 'm07-trap-swap-ivp',
        trap: 'Swapping $(x_0, y_0)$ incorrectly when substituting an initial condition $y(x_0) = y_0$ into $x = g(y)$.',
        whyWrong: '$y(2) = 5$ means $x = 2, y = 5$; confusing $x(5) = 2$ with $x(2) = 5$ ruins $C$.',
        correction: 'Always write the coordinate pair $(x_0, y_0)$ explicitly before substituting into $x(y_0) = x_0$.',
      },
      {
        id: 'm07-trap-plot-swap',
        trap: 'Forgetting to invert $dx/dy$ carefully when $dy/dx$ has $y$ poles or $dx/dy = 0$.',
        whyWrong: 'Points where $A(y)x + B(y) = 0$ cause $dy/dx$ to blow up vertically.',
        correction: 'Keep track of domain restrictions from BOTH the original $dy/dx$ and the normalized $P(y)$.',
      },
    ],
    rapidRecall: [
      'If $x$ appears only to degree $1$ while $y$ is messy ($e^y, \\tan^{-1}y, y^3$), flip to $\\frac{dx}{dy} + P(y)x = Q(y)$',
      'Divide by leading coefficient $A(y)$ FIRST before reading $P(y)$ and $Q(y)$',
      'Integrating factor in $y$: $\\mu(y) = e^{\\int P(y)\\,dy}$; solution $x\\cdot\\mu(y) = \\int Q(y)\\mu(y)\\,dy + C$',
      'Plot $(x(y), y)$ in normal Cartesian axes—keep $x$ horizontal and $y$ vertical',
      'In IVP $y(x_0) = y_0$, plug $y = y_0$ and $x = x_0$ cleanly into $x(y_0) = x_0$',
    ],
  },

  // ── Module 08: Method Recognition, Special Cases and Applications ────────
  {
    id: 'm08-method-selection',
    number: 8,
    title: 'Method Recognition, Special Cases and Applications',
    shortTitle: 'Method Selection',
    priority: 'Very High',
    category: 'Synthesis & Applications',
    estimatedMinutes: 13,
    conceptSnapshot:
      'In IISER IAT, ODEs never come with method labels. Rapid recognition runs a strict 5-gate filter: (1) Direct integration / Exact differential inspection ($d(xy), d(y/x), d(\\tan^{-1}(y/x))$), (2) Separation of variables (or $u = ax + by + c$), (3) Homogeneous ratio $F(y/x)$ ($y = vx$), (4) Linear in $y$ (or Bernoulli), (5) Linear in $x$. This synthesis module also covers Exponential Growth/Decay, Radioactive Half-life, Newton\'s Law of Cooling, Orthogonal Trajectories, and Residual Verification.',
    definitions: [
      {
        term: 'Exact Differential Inspection',
        symbol: 'M\\,dx + N\\,dy = d\\Phi(x, y)',
        definition:
          'Recognizing built-in product or quotient differentials directly in mixed ODEs—often cutting a 5-minute homogeneous/linear solve down to 10 seconds.',
      },
      {
        term: 'Orthogonal Trajectory',
        symbol: '\\left.\\frac{dy}{dx}\\right|_{\\text{orth}} = -\\frac{dx}{dy} = -\\frac{1}{f(x, y)}',
        definition:
          'A second curve family intersecting every member of a given family $F(x, y, c) = 0$ strictly at $90^\\circ$.',
      },
      {
        term: 'Solution Residual $R(x)$',
        symbol: 'R(x) = y\'(x) - f(x, y(x)) \\equiv 0',
        definition:
          'Substituting a candidate solution back into the normalized ODE; $R(x) \\equiv 0$ identically on $I$ proves algebraic and domain validity.',
      },
    ],
    formulas: [
      {
        id: 'app-growth-decay',
        title: 'Exponential Growth, Decay & Half-Life',
        latex: '\\frac{dN}{dt} = \\pm kN \\implies N(t) = N_0 e^{\\pm kt}, \\qquad T_{1/2} = \\frac{\\ln 2}{\\lambda} \\; (\\text{decay } -\\lambda N)',
        condition: 'N_0 \\ge 0,\\; k > 0',
        meaning: 'After $m$ half-lives ($t = m T_{1/2}$), remaining quantity is $N_0 (1/2)^m$.',
        commonMistake: 'Using linear arithmetic depreciation instead of exponential decay across multiple half-lives.',
      },
      {
        id: 'app-newton-cooling',
        title: "Newton's Law of Cooling / Warming",
        latex: '\\frac{dT}{dt} = -k(T - T_s) \\implies T(t) = T_s + (T_0 - T_s)e^{-kt} \\xrightarrow{t \\to \\infty} T_s',
        condition: 'k > 0,\\; T_s = \\text{ambient temp}',
        meaning: 'Temperature excess $(T - T_s)$ decays exponentially with constant cooling factor $k$—cooling slows down as $T$ nears $T_s$!',
        commonMistake: 'Forgetting the ambient offset $T_s$ (writing $T = T_0 e^{-kt}$ instead of $T - T_s = (T_0 - T_s)e^{-kt}$).',
      },
      {
        id: 'app-ortho-algo',
        title: '3-Step Orthogonal Trajectory Recipe',
        latex: 'F(x, y, c) = 0 \\xrightarrow{\\text{elim } c} \\frac{dy}{dx} = f(x, y) \\xrightarrow{\\text{neg. recip.}} \\frac{dy}{dx} = -\\frac{1}{f(x, y)} \\implies G(x, y, k) = 0',
        meaning: 'Eliminate $c$ completely before replacing $dy/dx$ by $-dx/dy$!',
        commonMistake: 'Replacing $dy/dx \\to -dx/dy$ while arbitrary constant $c$ is still present in the ODE.',
      },
      {
        id: 'app-exact-inspect',
        title: 'High-Yield Exact Differential Pairs',
        latex: 'd(xy) = x\\,dy + y\\,dx; \\quad d\\!\\left(\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2}; \\quad d\\!\\left(\\tan^{-1}\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2 + y^2}',
        meaning: 'Dividing $x\\,dy - y\\,dx$ by $x^2$, $y^2$, $xy$, or $x^2 + y^2$ turns messy non-separable ODEs instantly integrable.',
      },
    ],
    visualKey: 'method-recognition-models-lab',
    visualCaption: 'Test the 5-gate ODE method classifier, Newton cooling curves, decay half-life, and orthogonal trajectories.',
    comparisonTables: [
      {
        title: 'Master Exact Differential Cheat-Sheet (10-Second IAT Inspection)',
        headers: ['Differential Group Seen', 'Multiply / Divide By', 'Exact Differential Form', 'Integrated Term'],
        rows: [
          {
            cells: ['x\\,dy + y\\,dx', '1', 'd(xy)', 'xy'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['x\\,dy - y\\,dx', '1/x^2', 'd(y/x)', 'y/x'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['y\\,dx - x\\,dy', '1/y^2', 'd(x/y)', 'x/y'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['x\\,dy - y\\,dx', '1/(x^2 + y^2)', 'd\\!\\left(\\tan^{-1}\\frac{y}{x}\\right)', '\\tan^{-1}(y/x)'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['x\\,dx + y\\,dy', '1/(x^2 + y^2)', 'd\\!\\left(\\frac{1}{2}\\ln(x^2 + y^2)\\right)', '\\frac{1}{2}\\ln(x^2 + y^2)'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['x\\,dy - y\\,dx', '1/(xy)', 'd\\!\\left(\\ln\\left|\\frac{y}{x}\\right|\\right)', '\\ln|y/x|'],
            isLatexCell: [true, true, true, true],
          },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Optimal Priority Order: (1) Exact Differential Inspection $\\to$ (2) Direct Separation (or $u = ax+by+c$) $\\to$ (3) Linear in $y$ (or Bernoulli) $\\to$ (4) Linear in $x$ $\\to$ (5) Homogeneous $y = vx$ (when Linear fails).',
      'Method Overlaps: $y\' = ky$ is BOTH separable and linear; $y\' = 1 + y/x$ is BOTH homogeneous and linear in $y$; $x\\,dy - y\\,dx = x^2\\,dx$ is BOTH linear in $y$ ($\\mu = 1/x$) and exact via $d(y/x) = dx$.',
      'Geometric Tangents & Normals: curve subnormal $= |y\\,y\'|$; subtangent $= |y / y\'|$; orthogonal curve replaces $y\'$ with $-1/y\'$ after eliminating family constant $c$.',
      'Leibniz Integral + ODE Link (Frequent IAT Crossover!): differentiating $\\int_a^x f(t)\\,dt = g(x, y)$ using Leibniz rule produces a 1st-order ODE with built-in initial condition at $x = a$!',
    ],
    shortcuts: [
      {
        title: '10-Second Average-Temperature Approximation Check vs. Exact Cooling',
        technique: 'Never assume the naive linear average $\\frac{T_1 - T_2}{\\Delta t} = k\\left(\\frac{T_1+T_2}{2} - T_s\\right)$ is exact in Calculus! IISER IAT Mathematics expects exact separation: $\\frac{T_2 - T_s}{T_1 - T_s} = e^{-k\\Delta t}$ (ratios over equal $\\Delta t$ are CONSTANT!).',
        latex: '\\frac{T(t + \\Delta t) - T_s}{T(t) - T_s} = e^{-k\\Delta t} = \\text{constant!}',
      },
      {
        title: 'Self-Orthogonal Curves Check',
        technique: 'Families like confocal conics or $y^2 = 4a(x + a)$ map back to the EXACT same ODE when $y\' \\mapsto -1/y\'$, making them self-orthogonal!',
        latex: 'y^2 = 4a(x + a) \\implies y(y\')^2 + 2x\\,y\' - y = 0 \\xrightarrow{y\' \\to -1/y\'} \\text{identical ODE!}',
      },
    ],
    microExamples: [
      {
        prompt: 'A body cools from $80^\\circ\\text{C}$ to $50^\\circ\\text{C}$ in $10\\text{ min}$ in a room at $20^\\circ\\text{C}$. Find its temperature after another $10\\text{ min}$ (at $t = 20\\text{ min}$).',
        steps: [
          'Excess above ambient $T_s = 20$: $u(t) = T(t) - 20$ decays exponentially ($u(t) = u_0 e^{-kt}$).',
          'At $t = 0$: $u(0) = 80 - 20 = 60$. At $t = 10$: $u(10) = 50 - 20 = 30$.',
          'Since $\\frac{u(10)}{u(0)} = \\frac{30}{60} = \\frac{1}{2}$, each $10$-min step halves the excess temperature!',
          'At $t = 20$: $u(20) = \\frac{1}{2} \\cdot 30 = 15 \\implies T(20) = 20 + 15 = 35^\\circ\\text{C}$.',
        ],
        takeaway: 'In Newton cooling, equal time intervals multiply $(T - T_s)$ by a constant geometric ratio $e^{-k\\Delta t}$!',
      },
      {
        prompt: 'Solve $x\\,dy - y\\,dx = \\sqrt{x^2 + y^2}\\,dx$ for $x > 0$.',
        steps: [
          'Spot $x\\,dy - y\\,dx$! Divide by $x^2$ (for $x > 0$): $\\frac{x\\,dy - y\\,dx}{x^2} = \\frac{\\sqrt{x^2 + y^2}}{x^2}dx = \\frac{\\sqrt{1 + (y/x)^2}}{x}dx$.',
          'Recognize LHS as $d(y/x)$! Let $v = y/x$: $dv = \\sqrt{1 + v^2}\\,\\frac{dx}{x}$.',
          'Separate immediately: $\\frac{dv}{\\sqrt{1 + v^2}} = \\frac{dx}{x} \\implies \\ln\\left|v + \\sqrt{1 + v^2}\\right| = \\ln x + \\ln C$.',
          'Exponentiate: $\\frac{y}{x} + \\sqrt{1 + \\frac{y^2}{x^2}} = Cx \\implies y + \\sqrt{x^2 + y^2} = C x^2$ ($x > 0$).',
        ],
        takeaway: 'Exact differential $d(y/x)$ combined with $\\sqrt{1 + (y/x)^2}$ solves this in 4 lines!',
      },
    ],
    traps: [
      {
        id: 'm08-trap-linear-cooling',
        trap: 'Using the Physics linear-average formula $\\frac{T_1 - T_2}{\\Delta t} = k(\\bar{T} - T_s)$ in exact IAT math questions.',
        whyWrong: 'Linear averaging is only a first-order Taylor approximation for small $k\\Delta t$; exact solutions require $T(t) - T_s = (T_0 - T_s)e^{-kt}$.',
        correction: 'Use exact exponential ratios $(T_2 - T_s)/(T_1 - T_s) = e^{-k\\Delta t}$.',
      },
      {
        id: 'm08-trap-ortho-c',
        trap: 'Taking negative reciprocal $-1/y\'$ BEFORE eliminating the family parameter $c$.',
        whyWrong: 'If $c$ stays in the ODE, $c$ is fixed to one curve instead of varying across the orthogonal family.',
        correction: 'Eliminate $c$ completely using the family equation BEFORE substituting $dy/dx \\mapsto -dx/dy$.',
      },
      {
        id: 'm08-trap-leibniz-ic',
        trap: 'Solving $y(x) = 1 + \\int_0^x t y(t)\\,dt$ via differentiation while ignoring the implied initial condition $y(0) = 1$.',
        whyWrong: 'Differentiating kills the lower limit anchor; without evaluating the integral equation at $x = 0$, $C$ stays unknown!',
        correction: 'Always plug $x = a$ into the original integral equation $\\int_a^a \\dots = 0$ to extract $y(a)$!',
      },
    ],
    rapidRecall: [
      'Diagnostic order: Exact Inspection $\\to$ Separable $\\to$ Linear in $y$ $\\to$ Linear in $x$ $\\to$ Homogeneous $y = vx$',
      'Exact groups: $x\\,dy + y\\,dx = d(xy)$; $\\frac{x\\,dy - y\\,dx}{x^2} = d(y/x)$; $\\frac{x\\,dy - y\\,dx}{x^2+y^2} = d(\\tan^{-1}(y/x))$',
      'Decay half-life: $T_{1/2} = \\frac{\\ln 2}{\\lambda}$; after $m$ half-lives, $N = N_0 / 2^m$',
      'Newton cooling: $T(t) = T_s + (T_0 - T_s)e^{-kt}$; equal $\\Delta t$ scales excess $(T - T_s)$ equally',
      'Orthogonal trajectories: eliminate $c$ FIRST, then replace $dy/dx \\mapsto -dx/dy$ and integrate',
      'Integral equations $\\int_a^x f(t)\\,dt = \\dots \\implies$ plug $x = a$ for IC, then differentiate via Leibniz rule',
    ],
  },
];
