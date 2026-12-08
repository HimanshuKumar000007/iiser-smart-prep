import {
  OrderDegreeDiagnosticRow,
  ODEMethodRow,
  DecisionTreeNode,
  ConceptTrapItem,
} from '../types';

export const ORDER_DEGREE_RULES_MATRIX: OrderDegreeDiagnosticRow[] = [
  {
    equationLatex: '\\left(\\frac{d^2y}{dx^2}\\right)^3 + \\left(\\frac{dy}{dx}\\right)^5 + y = 0',
    order: 2,
    degreeLabel: '3',
    linearity: 'Nonlinear',
    whyRuleApplies: 'Highest derivative is $y\'\'$ (order $2$). Degree reads the exponent $3$ on $y\'\'$ ONLY, ignoring power $5$ on $y\'$.',
  },
  {
    equationLatex: '\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k\\frac{d^2y}{dx^2}',
    order: 2,
    degreeLabel: '2',
    linearity: 'Nonlinear',
    whyRuleApplies: 'Squaring clears exponent $3/2$: $[1+(y\')^2]^3 = k^2(y\'\')^2$ (for $k y\'\' \\ge 0$). Power of $y\'\'$ is $2$.',
  },
  {
    equationLatex: '\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2} = x',
    order: 1,
    degreeLabel: '2',
    linearity: 'Nonlinear',
    whyRuleApplies: 'Squares to $1 + (y\')^2 = x^2$ with domain guard $x \\ge 1$ preserved from principal root.',
  },
  {
    equationLatex: '\\left(\\frac{d^2y}{dx^2}\\right)^{1/3} = \\left(\\frac{dy}{dx}\\right)^{1/2} + x',
    order: 2,
    degreeLabel: '2',
    linearity: 'Nonlinear',
    whyRuleApplies: 'Write $(y\'\')^{1/3} - x = (y\')^{1/2}$; raise to LCM$(3,2)=6$ power: highest power of $y\'\'$ becomes $(y\'\')^2$.',
  },
  {
    equationLatex: '\\frac{d^2y}{dx^2} + \\sin\\left(\\frac{dy}{dx}\\right) + y = 0',
    order: 2,
    degreeLabel: 'Not defined',
    linearity: 'Nonlinear',
    whyRuleApplies: 'Transcendental $\\sin(y\')$ expands to an infinite polynomial in $y\'$; no finite degree exists.',
  },
  {
    equationLatex: 'e^{dy/dx} = x + y',
    order: 1,
    degreeLabel: 'Not defined',
    linearity: 'Nonlinear',
    whyRuleApplies: 'Exponential wrapper around $y\'$ is nonpolynomial in derivatives (degree undefined as written).',
  },
  {
    equationLatex: '\\frac{dy}{dx} + (\\tan x)y = \\sin^2 x',
    order: 1,
    degreeLabel: '1',
    linearity: 'Linear',
    whyRuleApplies: '$y$ and $y\'$ occur solely to degree $1$ with no $y y\'$ products; nonlinear $x$-terms do not break linearity.',
  },
  {
    equationLatex: '\\frac{dy}{dx} = y^2 + x',
    order: 1,
    degreeLabel: '1',
    linearity: 'Nonlinear',
    whyRuleApplies: 'First order and first degree in $y\'$, yet nonlinear due to $y^2$ term.',
  },
];

export const FIRST_ORDER_METHODS_MASTER: ODEMethodRow[] = [
  {
    method: '1. Variable Separable',
    canonicalForm: '\\frac{dy}{dx} = f(x)g(y)',
    integratingFactorOrSub: '\\text{Divide by } g(y) \\text{ (check } g(y)=0 \\text{ first!)}',
    solutionFormula: '\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx + C',
    keyGuard: 'Recover all roots $g(c)=0$ as equilibrium solutions before dividing.',
  },
  {
    method: '2. Reducible to Separable',
    canonicalForm: '\\frac{dy}{dx} = F(ax + by + c)',
    integratingFactorOrSub: 'u = ax + by + c \\implies \\frac{du}{dx} = a + bF(u)',
    solutionFormula: '\\int \\frac{du}{a + bF(u)} = x + C',
    keyGuard: 'Check $a + bF(u) = 0$ roots for linear $ax+by+c = u_0$ equilibria.',
  },
  {
    method: '3. Homogeneous (Ratio Type)',
    canonicalForm: '\\frac{dy}{dx} = F\\!\\left(\\frac{y}{x}\\right) \\; (\\deg 0)',
    integratingFactorOrSub: 'y = vx \\;\\Rightarrow\\; y\' = v + x v\' \\;\\;(\\text{or } x = vy)',
    solutionFormula: '\\int \\frac{dv}{F(v) - v} = \\ln|x| + C',
    keyGuard: 'Include $+v$ from Product Rule; check $F(v) = v$ for lost rays $y = kx$; keep $x \\neq 0$.',
  },
  {
    method: '4. Reducible Homogeneous',
    canonicalForm: '\\frac{dy}{dx} = \\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}',
    integratingFactorOrSub: 'x = X+h,\\; y = Y+k \\;(\\text{if } a_1 b_2 \\neq a_2 b_1);\\; u = a_1 x + b_1 y \\;(\\text{if } =)',
    solutionFormula: '\\text{Reduces to Method 3 (or Method 2)}',
    keyGuard: 'Solve intersection $(h, k)$ where both linear numerators/denominators vanish.',
  },
  {
    method: '5. Linear in $y$',
    canonicalForm: '\\frac{dy}{dx} + P(x)y = Q(x)',
    integratingFactorOrSub: '\\mu(x) = e^{\\int P(x)\\,dx}',
    solutionFormula: 'y\\cdot\\mu(x) = \\int Q(x)\\mu(x)\\,dx + C',
    keyGuard: 'Divide by leading coeff $A(x)$ FIRST; $+C$ must sit INSIDE division by $\\mu(x)$.',
  },
  {
    method: '6. Linear in $x$ (Role Reversal)',
    canonicalForm: '\\frac{dx}{dy} + P(y)x = Q(y)',
    integratingFactorOrSub: '\\mu(y) = e^{\\int P(y)\\,dy}',
    solutionFormula: 'x\\cdot\\mu(y) = \\int Q(y)\\mu(y)\\,dy + C',
    keyGuard: 'Integrate wrt $y$; keep $y$-poles separated; plot points as $(x(y), y)$.',
  },
  {
    method: '7. Bernoulli Equation',
    canonicalForm: '\\frac{dy}{dx} + P(x)y = Q(x)y^n \\; (n \\neq 0, 1)',
    integratingFactorOrSub: 'v = y^{1-n} \\implies v\' + (1-n)P(x)v = (1-n)Q(x)',
    solutionFormula: 'y^{1-n} \\mu_v(x) = \\int (1-n)Q(x)\\mu_v(x)\\,dx + C',
    keyGuard: 'Multiply BOTH $P$ and $Q$ by $(1-n)$; check $y = 0$ when $n > 0$.',
  },
  {
    method: '8. Exact Differential Inspection',
    canonicalForm: 'M(x,y)\\,dx + N(x,y)\\,dy = 0',
    integratingFactorOrSub: '\\text{Spot } d(xy),\\; d(y/x),\\; d(\\tan^{-1}(y/x))',
    solutionFormula: '\\int d\\Phi(x, y) = \\Phi(x, y) = C',
    keyGuard: 'Watch sign of $x\\,dy - y\\,dx$ vs $y\\,dx - x\\,dy$ and domain holes ($x=0, y=0$).',
  },
];

export const EXACT_DIFFERENTIALS_MASTER = [
  { group: 'x\\,dy + y\\,dx', divisor: '1', exact: 'd(xy)', note: 'Product rule' },
  { group: 'x\\,dy - y\\,dx', divisor: 'x^2', exact: 'd\\!\\left(\\frac{y}{x}\\right)', note: 'Quotient rule ($x \\neq 0$)' },
  { group: 'y\\,dx - x\\,dy', divisor: 'y^2', exact: 'd\\!\\left(\\frac{x}{y}\\right)', note: 'Quotient rule ($y \\neq 0$)' },
  { group: 'x\\,dy - y\\,dx', divisor: 'x^2 + y^2', exact: 'd\\!\\left(\\tan^{-1}\\frac{y}{x}\\right)', note: 'Polar angle differential ($x \\neq 0$)' },
  { group: 'x\\,dx + y\\,dy', divisor: 'x^2 + y^2', exact: 'd\\!\\left(\\frac{1}{2}\\ln(x^2 + y^2)\\right)', note: 'Radial log differential' },
  { group: 'x\\,dy - y\\,dx', divisor: 'xy', exact: 'd\\!\\left(\\ln\\left|\\frac{y}{x}\\right|\\right)', note: 'Log-quotient ($xy \\neq 0$)' },
  { group: 'x\\,dy + y\\,dx', divisor: '(xy)^2', exact: 'd\\!\\left(-\\frac{1}{xy}\\right)', note: 'Inverse product ($xy \\neq 0$)' },
  { group: 'e^x(dy + y\\,dx)', divisor: '1', exact: 'd(y e^x)', note: 'Pre-collapsed Linear I.F.' },
];

export const ODE_DECISION_TREE: DecisionTreeNode[] = [
  {
    id: 'dt-01',
    question: 'Step 1: Can you spot an Exact Differential group ($x\\,dy \\pm y\\,dx$, $x\\,dx + y\\,dy$)?',
    detail: 'Check if dividing by $x^2, y^2, xy$, or $x^2 + y^2$ turns the whole ODE into $d\\Phi(x,y) = f(x)\\,dx$.',
    recommendation: {
      technique: 'Exact Differential Inspection (10-Second Route)',
      formulaLatex: '\\frac{x\\,dy - y\\,dx}{x^2} = d\\!\\left(\\frac{y}{x}\\right), \\quad \\frac{x\\,dy - y\\,dx}{x^2+y^2} = d\\!\\left(\\tan^{-1}\\frac{y}{x}\\right)',
      example: 'x dy − y dx = (x² + y²) dx ⇒ d(tan⁻¹(y/x)) = dx ⇒ y = x tan(x + C).',
    },
  },
  {
    id: 'dt-02',
    question: 'Step 2: Does $dy/dx$ factor cleanly as $f(x)g(y)$, or depend only on $(ax + by + c)$?',
    detail: 'Test if all $x$-terms and $y$-terms multiply rather than add.',
    recommendation: {
      technique: 'Separation of Variables (or Linear Substitution $u = ax + by + c$)',
      formulaLatex: '\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx + C \\quad (\\text{first check } g(y)=0)',
      example: "y' = e^{x-y} + x²e^{-y} = e^{-y}(eˣ + x²) ⇒ eʸ = eˣ + x³/3 + C.",
    },
  },
  {
    id: 'dt-03',
    question: 'Step 3: Does $y$ appear ONLY to power 1 (and in $dy/dx$)?',
    detail: 'Ignore complicated functions of $x$; check if $A(x)y\' + B(x)y = C(x)$.',
    recommendation: {
      technique: 'Normalize & Solve Linear in $y$',
      formulaLatex: '\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\mu(x) = e^{\\int P(x)\\,dx},\\; y\\mu = \\int Q\\mu\\,dx + C',
      example: "xy' + 2y = x² ⇒ y' + (2/x)y = x ⇒ μ = x² ⇒ d(x²y)/dx = x³.",
    },
  },
  {
    id: 'dt-04',
    question: 'Step 4: Is it nonlinear in $y$ ONLY through $y^n$ or $f\'(y)y\' + P(x)f(y) = Q(x)$?',
    detail: 'Look for $y\' + P(x)y = Q(x)y^n$ or derivative-chain pairs like $\\cos y \\cdot y\' + P(x)\\sin y = Q(x)$.',
    recommendation: {
      technique: 'Bernoulli / Extended Linear Substitution',
      formulaLatex: 'v = y^{1-n} \\;(\\text{or } v = f(y)) \\implies \\frac{dv}{dx} + (1-n)P(x)v = (1-n)Q(x)',
      example: "y' + y/x = x²y² ⇒ v = 1/y gives v' − v/x = −x².",
    },
  },
  {
    id: 'dt-05',
    question: 'Step 5: Does $x$ appear ONLY to power 1 while $y$ is inside $\\tan^{-1} y, e^y, y^3$?',
    detail: 'Invert $dy/dx \\mapsto dx/dy$ wherever $dy/dx \\neq 0, \\infty$.',
    recommendation: {
      technique: 'Variable-Role Reversal: Linear in $x$',
      formulaLatex: '\\frac{dx}{dy} + P(y)x = Q(y) \\implies \\mu(y) = e^{\\int P(y)\\,dy},\\; x\\mu = \\int Q\\mu\\,dy + C',
      example: "dy/dx = 1/(x + y) ⇒ dx/dy − x = y ⇒ μ(y) = e⁻ʸ.",
    },
  },
  {
    id: 'dt-06',
    question: 'Step 6: Is every term in $M\\,dx + N\\,dy = 0$ of identical total degree in $(x, y)$?',
    detail: 'Check scaling $F(\\lambda x, \\lambda y) = F(x, y)$ (degree $0$).',
    recommendation: {
      technique: 'Homogeneous Substitution ($y = vx$ or $x = vy$)',
      formulaLatex: 'y = vx \\implies v + x\\frac{dv}{dx} = F(v) \\implies \\int \\frac{dv}{F(v) - v} = \\ln|x| + C',
      example: "y' = (x + y)/x = 1 + y/x ⇒ x dv/dx = 1 ⇒ y = x(ln|x| + C).",
    },
  },
  {
    id: 'dt-07',
    question: 'Step 7: Is it an Orthogonal Trajectory problem for family $F(x, y, c) = 0$?',
    detail: 'Geometric curve family intersection at $90^\\circ$.',
    recommendation: {
      technique: 'Eliminate $c$ First, Then Invert Slope ($y\' \\mapsto -1/y\'$)',
      formulaLatex: '\\text{Eliminate } c \\to \\frac{dy}{dx} = f(x,y) \\xrightarrow{\\text{orth}} \\frac{dy}{dx} = -\\frac{1}{f(x,y)}',
      example: 'y = cx² ⇒ y\' = 2y/x ⇒ orth: y\' = −x/(2y) ⇒ x² + 2y² = k.',
    },
  },
  {
    id: 'dt-08',
    question: 'Step 8: Does the problem involve an integral equation $y(x) = y_0 + \\int_a^x K(t, y(t))\\,dt$?',
    detail: 'Unknown function appears inside a definite integral with variable upper limit $x$.',
    recommendation: {
      technique: 'Leibniz Rule + Inherited Initial Condition',
      formulaLatex: 'y(a) = y_0 \\;(\\text{at } x=a), \\qquad y\'(x) = K(x, y(x))',
      example: "y(x) = 1 + ∫₀ˣ y(t) dt ⇒ y(0) = 1 & y' = y ⇒ y(x) = eˣ.",
    },
  },
];

export const CONCEPT_TRAPS_MASTER: ConceptTrapItem[] = [
  {
    id: 'de-trap-01',
    trap: 'Assigning degree from the largest exponent anywhere in the ODE, e.g. $(y\'\')^3 + (y\')^5 + y = 0 \\Rightarrow \\deg = 5$.',
    whyWrong: 'Degree belongs strictly to the HIGHEST-order derivative ($y\'\'$), never a lower-order derivative.',
    correction: 'Read the exponent on $y^{(n)}$ alone: here Order $= 2$, Degree $= 3$.',
    latex: '(y\'\')^3 + (y\')^5 = 0 \\implies \\text{Order}=2,\\; \\text{Degree}=3',
  },
  {
    id: 'de-trap-02',
    trap: 'Declaring degree $= 1$ for transcendental ODEs like $\\sin(dy/dx) + y = 0$ or $e^{dy/dx} = x + y$.',
    whyWrong: 'Expanding $\\sin(y\')$ or $e^{y\'}$ gives infinite polynomials in $y\'$, violating the finite polynomial requirement.',
    correction: 'Whenever a derivative sits inside an uneliminable transcendental function, Degree is Not Defined.',
  },
  {
    id: 'de-trap-03',
    trap: 'Not clearing radicals on lower derivatives, or forgetting domain constraints after squaring $\\sqrt{1 + (y\')^2} = x$.',
    whyWrong: 'Fractional powers on ANY derivative must be cleared first; furthermore squaring principal $\\sqrt{\\cdot} = x$ adds spurious negative-$x$ branches.',
    correction: 'Raise to LCM of fractional denominators AND preserve original sign constraints ($x \\ge 1$).',
    latex: '\\sqrt{1 + (y\')^2} = x \\iff 1 + (y\')^2 = x^2 \\;\\text{with}\\; x \\ge 1',
  },
  {
    id: 'de-trap-04',
    trap: 'Assuming every 1st-order, 1st-degree ODE is linear (e.g., $y\' = y^2 + x$ or $y\\,y\' = x$).',
    whyWrong: 'Linearity requires degree $1$ in BOTH $y$ and all its derivatives simultaneously, with no products $y y\'$.',
    correction: 'Check that $y$ itself has exponent $\\le 1$ and no transcendental wrappers like $\\sin y, e^y$.',
  },
  {
    id: 'de-trap-05',
    trap: 'Forgetting to divide by leading coefficient $A(x)$ in $A(x)y\' + B(x)y = C(x)$ before computing $\\mu(x)$.',
    whyWrong: 'Using $\\mu = e^{\\int B(x)\\,dx}$ instead of $e^{\\int (B/A)\\,dx}$ produces a completely wrong integrating factor.',
    correction: 'ALWAYS normalize to $y\' + P(x)y = Q(x)$ with coefficient $1$ on $y\'$ BEFORE finding $\\mu(x)$.',
    latex: 'xy\' + 2y = x^2 \\implies y\' + \\frac{2}{x}y = x \\implies \\mu = e^{\\int (2/x)dx} = x^2',
  },
  {
    id: 'de-trap-06',
    trap: 'Dividing by $g(y)$ in $y\' = f(x)g(y)$ and losing singular/equilibrium constant solutions where $g(y) = 0$.',
    whyWrong: 'Division silently excludes $g(y) = 0$; e.g., $y\' = y^2$ loses $y = 0$ because $-1/(x+C)$ can never reach $0$ for finite $C$.',
    correction: 'Solve $g(y) = 0$ BEFORE separating variables and explicitly append all roots not absorbed by $C$.',
  },
  {
    id: 'de-trap-07',
    trap: 'Mistakes simplifying $e^{\\ln|\\cdot|}$: writing $e^{-\\ln x} = -x$ or dropping $|\\cdot|$ carelessly when solving $\\ln|y| = F(x) + C$.',
    whyWrong: '$-\\ln x = \\ln(x^{-1}) \\implies e^{-\\ln x} = 1/x$, NOT $-x$. And $|y| = e^{C_1} e^{F(x)}$ yields $y = \\pm e^{C_1} e^{F(x)} = A e^{F(x)}$.',
    correction: 'Move negative coefficients inside the log argument before cancelling $e^{\\ln(\\cdot)}$, and absorb $\\pm e^{C_1}$ into $A \\in \\mathbb{R}$.',
    latex: 'e^{k\\ln|u|} = |u|^k, \\qquad e^{-\\ln|x|} = \\frac{1}{|x|}',
  },
  {
    id: 'de-trap-08',
    trap: 'Writing $+C$ OUTSIDE division by $\\mu(x)$: $y = \\frac{1}{\\mu(x)}\\int Q\\mu\\,dx + C$.',
    whyWrong: 'Integrating $\\frac{d}{dx}[y\\mu] = Q\\mu$ yields $y\\mu = \\int Q\\mu\\,dx + C$; dividing by $\\mu$ divides $C$ as well!',
    correction: 'Write $y \\cdot \\mu(x) = \\int Q(x)\\mu(x)\\,dx + C$ first, then divide the entire RHS by $\\mu(x)$.',
  },
  {
    id: 'de-trap-09',
    trap: 'Adding an extra arbitrary constant inside $\\mu(x) = e^{\\int P\\,dx + k}$.',
    whyWrong: 'Factor $e^k$ cancels across both sides of $\\mu y\' + \\mu P y = \\mu Q$; carrying $k$ clutters algebra.',
    correction: 'Choose the simplest antiderivative of $P(x)$ with zero constant when building $\\mu(x)$.',
  },
  {
    id: 'de-trap-10',
    trap: 'Dropping the sign of $P(x)$ in $y\' - P_0(x)y = Q(x)$ (computing $e^{\\int P_0\\,dx}$ instead of $e^{-\\int P_0\\,dx}$).',
    whyWrong: 'Standard form is $y\' + P(x)y = Q(x)$, so subtraction flips the sign of $P(x)$.',
    correction: 'Rewrite $y\' - 2y = x$ explicitly as $y\' + (-2)y = x \\implies \\mu = e^{-2x}$.',
  },
  {
    id: 'de-trap-11',
    trap: 'Mis-counting arbitrary constants in collapsible forms like $y = C_1 e^{x + C_2}$ or $y = \\ln(C_1 x) + C_2$.',
    whyWrong: '$C_1 e^{x+C_2} = (C_1 e^{C_2})e^x = C e^x$ and $\\ln(C_1 x) + C_2 = \\ln x + (\\ln C_1 + C_2)$ each contain ONLY ONE essential constant.',
    correction: 'Expand logs, exponentials, and trig sums to independent basis terms before counting order.',
  },
  {
    id: 'de-trap-12',
    trap: 'Eliminating a FIXED family parameter (like fixed radius $a$ or fixed rate $k$) when forming an ODE.',
    whyWrong: 'Only ARBITRARY constants are eliminated; differentiating an extra time raises the order incorrectly.',
    correction: 'Underline which letters are "arbitrary constants" vs "fixed parameters" before differentiating.',
  },
  {
    id: 'de-trap-13',
    trap: 'Trying to separate additive equations like $\\frac{dy}{dx} = x + y$ or $\\frac{dy}{dx} = x^2 + y^2$.',
    whyWrong: 'Only multiplicative factors $f(x)g(y)$ separate into $dy/g(y) = f(x)\\,dx$.',
    correction: 'Use Linear in $y$ ($y\' - y = x$) or substitution $u = x + y$.',
  },
  {
    id: 'de-trap-14',
    trap: 'Using two separate arbitrary constants $\\int \\frac{dy}{g(y)} + C_1 = \\int f(x)\\,dx + C_2$ as if both stay independent.',
    whyWrong: '$C_2 - C_1$ merges into a single arbitrary constant $C$ matching the 1st-order ODE.',
    correction: 'Place a single constant $+C$ on the right-hand side after integrating.',
  },
  {
    id: 'de-trap-15',
    trap: 'Forgetting $+v$ when differentiating $y = vx$ in homogeneous ODEs (writing $dy/dx = x\\,dv/dx$).',
    whyWrong: 'Both $v$ and $x$ depend on $x$, so Product Rule gives $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$.',
    correction: 'Always write $v + x\\frac{dv}{dx} = F(v) \\implies x\\frac{dv}{dx} = F(v) - v$.',
  },
  {
    id: 'de-trap-16',
    trap: 'Dividing by $F(v) - v$ in $x\\frac{dv}{dx} = F(v) - v$ without checking roots $F(v) = v$ or degenerate $F(v) \\equiv v$.',
    whyWrong: 'Roots $v = k$ give straight-line solutions $y = kx$; when $F(v) \\equiv v$, dividing causes $0/0$ division by zero!',
    correction: 'Check $F(v) = v$ first; if $F(v) - v \\equiv 0$, conclude $v = C \\implies y = Cx$.',
  },
  {
    id: 'de-trap-17',
    trap: 'Assuming $\\sqrt{x^2 + y^2} / x = \\sqrt{1 + (y/x)^2}$ when $x < 0$.',
    whyWrong: 'Since $\\sqrt{x^2} = |x| = -x$ for $x < 0$, the negative sign reverses the quotient on $(-\\infty, 0)$.',
    correction: 'Write $\\frac{\\sqrt{x^2 + y^2}}{x} = \\operatorname{sgn}(x)\\sqrt{1 + v^2}$ and split $x > 0$ vs $x < 0$ cleanly.',
  },
  {
    id: 'de-trap-18',
    trap: 'Calling $\\frac{dy}{dx} = x + y$ a homogeneous first-order ODE.',
    whyWrong: 'Although $F(x,y) = x + y$ is a homogeneous function of degree $1$, a homogeneous ODE requires degree $0$ ($F(tx, ty) = F(x,y)$).',
    correction: 'Verify $F(\\lambda x, \\lambda y) = \\lambda^0 F(x, y)$ before substituting $y = vx$.',
  },
  {
    id: 'de-trap-19',
    trap: 'Forgetting the $(1 - n)$ factor or its minus sign when transforming Bernoulli $y\' + Py = Qy^n$ via $v = y^{1-n}$.',
    whyWrong: 'If $n = 2$, $v = y^{-1}$ gives $v\' = -y^{-2}y\'$, which flips the signs of BOTH $P(x)$ and $Q(x)$!',
    correction: 'Differentiate $v = y^{1-n}$ explicitly every time: $v\' + (1-n)Pv = (1-n)Q$.',
  },
  {
    id: 'de-trap-20',
    trap: 'In Linear-in-$x$ ($\\frac{dx}{dy} + P(y)x = Q(y)$), integrating $\\mu$ with respect to $x$ instead of $y$.',
    whyWrong: '$y$ is the independent variable, so $\\mu(y) = e^{\\int P(y)\\,dy}$ and the integral on RHS uses $dy$.',
    correction: 'Verify every differential inside $\\mu$ and the RHS quadrature is $dy$.',
  },
  {
    id: 'de-trap-21',
    trap: 'Graphing $x = g(y)$ by plotting points as $(y, g(y))$ instead of $(g(y), y)$.',
    whyWrong: 'Swapping screen axes reflects the true curve across $y = x$!',
    correction: 'Evaluate $x = g(y)$ and plot $(x, y) = (g(y), y)$ in normal Cartesian axes.',
  },
  {
    id: 'de-trap-22',
    trap: 'Crossing vertical asymptotes or domain poles ($x = 0$ in $1/x$, or $x = -C$ in $-1/(x+C)$) when stating an IVP solution.',
    whyWrong: 'A solution must be differentiable on a CONNECTED open interval containing $x_0$.',
    correction: 'Restrict the particular solution strictly to the connected component containing $(x_0, y_0)$.',
  },
  {
    id: 'de-trap-23',
    trap: 'Integrating $\\int \\tan x\\,dx = +\\ln|\\cos x|$ in linear integrating factors.',
    whyWrong: '$\\frac{d}{dx}(\\ln|\\cos x|) = -\\tan x$, so $\\int \\tan x\\,dx = -\\ln|\\cos x| = +\\ln|\\sec x|$.',
    correction: 'Remember $\\mu(x) = e^{\\int \\tan x\\,dx} = \\sec x$ (or $\\cos x$ when $P(x) = -\\tan x$).',
  },
  {
    id: 'de-trap-24',
    trap: 'Substituting $y\' \\mapsto -1/y\'$ in Orthogonal Trajectories BEFORE eliminating the family parameter $c$.',
    whyWrong: 'Leaving $c$ inside $y\' = -1/f(x, y, c)$ fails to describe trajectories orthogonal to ALL curves in the family.',
    correction: 'Eliminate $c$ using $F(x, y, c) = 0$ first, THEN swap $dy/dx \\mapsto -dx/dy$.',
  },
  {
    id: 'de-trap-25',
    trap: 'Forgetting ambient temperature $T_s$ in Newton\'s Law of Cooling ($T = T_0 e^{-kt}$ instead of $T_s + (T_0 - T_s)e^{-kt}$).',
    whyWrong: 'Cooling slows toward $T_s$, not $0^\\circ\\text{C}$!',
    correction: 'Separate $\\frac{dT}{T - T_s} = -k\\,dt$ so excess temperature $(T - T_s)$ decays exponentially.',
  },
  {
    id: 'de-trap-26',
    trap: 'Using the Physics linear-average approximation $\\frac{T_1 - T_2}{\\Delta t} = k(\\bar{T} - T_s)$ on exact IAT Mathematics problems.',
    whyWrong: 'Unless specifically requested as an approximation, exact integration gives $\\frac{T_2 - T_s}{T_1 - T_s} = e^{-k\\Delta t}$.',
    correction: 'Use constant exponential ratios over equal time intervals in Mathematics.',
  },
  {
    id: 'de-trap-27',
    trap: 'Forgetting to extract the built-in initial condition $y(a)$ when solving integral equations via Leibniz Rule.',
    whyWrong: 'Differentiating $y(x) = 2 + \\int_1^x \\frac{y(t)}{t}\\,dt$ removes the constant $2$, leaving $C$ undetermined unless $y(1) = 2$ is recorded.',
    correction: 'Evaluate $x = a$ BEFORE differentiating so $\\int_a^a (\\dots)\\,dt = 0$ locks in $y(a)$!',
  },
  {
    id: 'de-trap-28',
    trap: 'Mixing up the differential sign in $d(y/x)$ vs $d(x/y)$.',
    whyWrong: '$d(y/x) = \\frac{x\\,dy - y\\,dx}{x^2}$, whereas $d(x/y) = \\frac{y\\,dx - x\\,dy}{y^2} = -\\frac{x\\,dy - y\\,dx}{y^2}$.',
    correction: 'Denominator-square variable sits FIRST with a positive sign: $\\text{bottom}\\cdot d(\\text{top}) - \\text{top}\\cdot d(\\text{bottom})$.',
    latex: 'd\\!\\left(\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2}, \\qquad d\\!\\left(\\frac{x}{y}\\right) = \\frac{y\\,dx - x\\,dy}{y^2}',
  },
];

export const RAPID_RECALL_CHECKLIST: string[] = [
  'Order = highest derivative index $n$ present (always a positive integer)',
  'Degree = power of $y^{(n)}$ ONLY after clearing all radicals/fractional powers into a derivative polynomial',
  'Transcendental wrapper on any derivative ($\\sin(y\'), e^{y\'}, \\ln(y\'\')$) $\\implies$ Degree = Not Defined',
  'Order $1$ + Degree $1$ does NOT imply linear ($y\' = y^2 + x$ is nonlinear)',
  'General solution of $n$th-order ODE has $n$ independent constants; Particular solution has $0$',
  'Merge dependent constants ($C_1 e^{x + C_2} = C e^x$) before counting order',
  'Formation: never eliminate FIXED geometric/rate parameters ($a$ in fixed radius, $k$ in $y = Ce^{kx}$)',
  'All circles in $\\mathbb{R}^2$ have 3 constants $(h, k, r) \\implies$ 3rd-order curvature ODE',
  'Separable $y\' = f(x)g(y)$: solve $g(y) = 0$ BEFORE dividing to recover equilibrium solutions',
  'Use ONE constant $C$ after integrating both sides; absorb $|y| = e^{C_1}e^{F(x)}$ into $y = A e^{F(x)}$',
  '$y\' = F(ax + by + c) \\implies$ substitute $u = ax + by + c$ to separate immediately',
  'Homogeneous ODE $\\iff F(\\lambda x, \\lambda y) = F(x, y)$ (degree $0$!) $\\iff M, N$ share identical total degree',
  'Homogeneous substitution: $y = vx \\implies y\' = v + x v\'$ (NEVER forget $+v$!); check $F(v) = v$ for rays $y = kx$',
  'Use $x = vy$ whenever ratios appear as $x/y$ ($e^{x/y}, \\cos(x/y)$)',
  'Linear in $y$: divide by leading $A(x)$ FIRST to get $y\' + P(x)y = Q(x)$',
  'Integrating factor $\\mu(x) = e^{\\int P(x)\\,dx}$ (watch sign of $P$ and $\\int \\tan x = \\ln|\\sec x|$)',
  'Simplify $e^{-k\\ln|f(x)|} = |f(x)|^{-k}$ before integrating $Q(x)\\mu(x)$',
  'Linear solution: $y \\cdot \\mu(x) = \\int Q(x)\\mu(x)\\,dx + C$ ($+C$ gets divided by $\\mu(x)$!)',
  'Bernoulli $y\' + Py = Qy^n \\implies v = y^{1-n}$ gives $v\' + (1-n)Pv = (1-n)Q$',
  'Linear in $x$: invert to $\\frac{dx}{dy} + P(y)x = Q(y)$, $\\mu(y) = e^{\\int P(y)\\,dy}$, plot $(x(y), y)$',
  'Exact differentials: $d(xy) = x\\,dy + y\\,dx$; $d(y/x) = \\frac{x\\,dy - y\\,dx}{x^2}$; $d(\\tan^{-1}(y/x)) = \\frac{x\\,dy - y\\,dx}{x^2+y^2}$',
  'Newton cooling $T(t) = T_s + (T_0 - T_s)e^{-kt}$; Radioactive half-life $T_{1/2} = \\frac{\\ln 2}{\\lambda}$',
  'Orthogonal trajectories: eliminate $c$ FIRST, then replace $dy/dx \\mapsto -dx/dy$',
  'Integral equations: evaluate at lower limit $x = a$ for IC BEFORE differentiating via Leibniz Rule',
];

export const HIGH_YIELD_IAT_PATTERNS = [
  {
    title: 'Archetype 1: Non-Normalized Linear ODE + Definite IVP',
    description:
      'ODE given as $(1 + x^2)y\' + 2xy = \\dots$ or $x\\ln x\\,y\' + y = \\dots$ where normalizing reveals an exact logarithmic integrating factor.',
    technique: 'Divide by leading $A(x)$, simplify $\\mu(x) = e^{\\ln g(x)} = g(x)$, collapse $\\frac{d}{dx}[g(x)y]$, and apply $y(x_0) = y_0$.',
    formula: '\\mu(x) = e^{\\int P(x)\\,dx}, \\qquad y(x) = \\frac{y_0 + \\int_{x_0}^x \\mu(t)Q(t)\\,dt}{\\mu(x)}',
    frequency: 'Highest-frequency IISER IAT & JEE Main 4-mark question (appears almost every year).',
  },
  {
    title: 'Archetype 2: Exact Differential Inspection ($x\\,dy \\pm y\\,dx$)',
    description:
      'Equations containing $x\\,dy - y\\,dx$ paired with $x^2 + y^2$, $x^2$, $y^2$, or $xy$ that look ugly under $y = vx$ substitution.',
    technique: 'Divide through by $x^2, y^2, xy$, or $x^2+y^2$ to immediately spot $d(y/x), d(x/y), d(\\ln|y/x|)$, or $d(\\tan^{-1}(y/x))$.',
    formula: '\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = d\\!\\left(\\tan^{-1}\\frac{y}{x}\\right), \\qquad \\frac{x\\,dx + y\\,dy}{x^2 + y^2} = d\\!\\left(\\frac{1}{2}\\ln(x^2+y^2)\\right)',
    frequency: 'Classic 30-second IAT speed separator vs. 4-minute algebraic grind.',
  },
  {
    title: 'Archetype 3: Leibniz Integral Equation → 1st-Order Linear ODE',
    description:
      'A continuous function satisfies $f(x) = c + \\int_a^x [\\alpha f(t) + g(t)]\\,dt$ or $\\int_0^x f(t)\\,dt = x^2 f(x) + \\dots$.',
    technique: 'Plug $x = a$ first to lock initial value $f(a) = c$, then differentiate wrt $x$ using Leibniz Rule and solve the resulting Linear/Separable ODE.',
    formula: 'f(a) = c, \\qquad \\frac{d}{dx}\\int_a^x K(t)\\,dt = K(x)',
    frequency: 'Top IISER IAT conceptual crossover linking Chapter 12 and Chapter 13.',
  },
  {
    title: 'Archetype 4: Orthogonal Trajectories & Geometric Subnormal/Tangent',
    description:
      'Finding curves cutting a geometric family (conics, exponentials, circles) at $90^\\circ$, or curves whose normal/subtangent obeys a rule.',
    technique: 'Form the 1st-order ODE (eliminating $c$ completely), substitute $dy/dx \\mapsto -dx/dy$, and integrate.',
    formula: 'm_{\\text{family}}(x, y) \\cdot m_{\\text{orth}}(x, y) = -1 \\implies \\left.\\frac{dy}{dx}\\right|_{\\text{orth}} = -\\frac{dx}{dy}',
    frequency: 'High yield in IAT geometry-calculus synthesis problems.',
  },
  {
    title: 'Archetype 5: Role-Reversed Linear in $x$ & Extended Bernoulli',
    description:
      'Equations like $(1 + y^2)dx = (\\tan^{-1}y - x)dy$ or $\\sec^2 y\\,dy/dx + P(x)\\tan y = Q(x)$ designed to stall students locked onto $y(x)$.',
    technique: 'Check if $x$ is degree $1$ (flip to $dx/dy + P(y)x = Q(y)$), or check if $f\'(y)y\'$ pairs with $f(y)$ (set $v = f(y)$).',
    formula: '\\frac{dx}{dy} + P(y)x = Q(y), \\qquad f\'(y)\\frac{dy}{dx} + P(x)f(y) = Q(x)',
    frequency: 'Regular trick question in IISER IAT and JEE Advanced.',
  },
  {
    title: 'Archetype 6: Newton Cooling & Half-Life Ratios',
    description:
      'Word problems involving cooling in ambient temperature $T_s$ or radioactive decay over consecutive equal time intervals.',
    technique: 'Use the geometric ratio invariance $(T(t+\\Delta t) - T_s)/(T(t) - T_s) = e^{-k\\Delta t}$ directly without solving for $k$ numerically!',
    formula: '\\frac{T_2 - T_s}{T_1 - T_s} = \\frac{T_3 - T_s}{T_2 - T_s} \\quad (\\text{equal } \\Delta t), \\qquad T_{1/2} = \\frac{\\ln 2}{\\lambda}',
    frequency: 'High yield across both Mathematics and Physics sections of IISER IAT.',
  },
];
