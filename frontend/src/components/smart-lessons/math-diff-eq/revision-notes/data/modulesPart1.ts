import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── Module 01: Definition, Order and Degree of Differential Equations ─────
  {
    id: 'm01-fundamentals',
    number: 1,
    title: 'Definition, Order and Degree of Differential Equations',
    shortTitle: 'Fundamentals',
    priority: 'Very High',
    category: 'Foundations & Classification',
    estimatedMinutes: 12,
    conceptSnapshot:
      'An Ordinary Differential Equation (ODE) connects an independent variable $x$, a dependent variable $y(x)$, and one or more derivatives $y\', y\'\', \\dots, y^{(n)}$. Its order is ALWAYS well-defined as the highest derivative index $n$ present. By contrast, its degree is defined ONLY when the equation can be algebraically cleared of radicals and fractional exponents to form a finite polynomial in all derivatives—and equals the exponent of the highest-order derivative alone.',
    definitions: [
      {
        term: 'Ordinary Differential Equation (ODE)',
        symbol: 'F\\!\\left(x, y, \\frac{dy}{dx}, \\dots, \\frac{d^n y}{dx^n}\\right) = 0',
        definition:
          'An equation involving derivatives of a dependent variable with respect to a single independent variable (unlike PDEs, which involve partial derivatives with respect to two or more independent variables).',
        condition: 'n \\ge 1',
      },
      {
        term: 'Order of an ODE',
        symbol: '\\text{Order} = \\max\\{k : y^{(k)} \\text{ appears}\\}',
        definition:
          'The order of the highest derivative appearing anywhere in the differential equation. Order is always a positive integer and is never affected by exponents, radicals, or transcendental wrappers.',
      },
      {
        term: 'Degree of an ODE',
        symbol: '\\deg = \\text{power of } \\frac{d^n y}{dx^n}',
        definition:
          'The highest positive integer exponent of the highest-order derivative after the ODE has been cleared of radicals and fractional powers in all derivatives to become a polynomial in $y\', y\'\', \\dots, y^{(n)}$.',
        condition: '\\text{Polynomial in all } y^{(k)}',
      },
      {
        term: 'Linear ODE (Order $n$)',
        symbol: 'a_n(x)y^{(n)} + \\dots + a_1(x)y\' + a_0(x)y = g(x)',
        definition:
          'An ODE in which the dependent variable $y$ and all its derivatives occur only to the first power, with no products like $y y\'$ or transcendental functions of $y$ (such as $\\sin y$ or $e^y$).',
        condition: 'a_n(x) \\not\\equiv 0',
      },
    ],
    formulas: [
      {
        id: 'ode-order-degree-rule',
        title: 'Two-Step Order & Degree Extraction Law',
        latex: '\\text{Clear radicals/fractions in } y^{(k)} \\implies \\sum_{j=0}^{d} A_j(x,y,\\dots)\\left(\\frac{d^n y}{dx^n}\\right)^j = 0 \\implies \\text{Order}=n,\\; \\text{Degree}=d',
        condition: 'A_d \\not\\equiv 0 \\text{ and polynomial in all } y^{(k)}',
        meaning: 'Always isolate and clear fractional exponents on ALL derivatives before reading the power $d$ on the highest-order derivative $y^{(n)}$.',
        commonMistake: 'Reading the largest exponent anywhere in the equation (e.g., $(y\'\')^2 + (y\')^5 = 0$ has degree $2$, NOT $5$).',
      },
      {
        id: 'ode-degree-disqualification',
        title: 'Undefined Degree Criterion (Nonpolynomial Derivatives)',
        latex: '\\text{Any term } \\sin(y^{(k)}),\\; e^{y^{(k)}},\\; \\ln(y^{(k)}),\\; \\tan^{-1}(y^{(k)}) \\text{ (uneliminable)} \\implies \\text{Degree} = \\text{Not Defined}',
        meaning: 'Transcendental functions of derivatives represent infinite Taylor polynomials, so no finite polynomial degree exists unless the wrapper cancels cleanly.',
        commonMistake: 'Writing degree $1$ for $\\sin(dy/dx) + y = 0$ simply because no exponent is printed on $dy/dx$.',
      },
      {
        id: 'ode-radical-clearing',
        title: 'Domain-Preserving Radical Clearing',
        latex: '\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k\\frac{d^2y}{dx^2} \\iff \\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^3 = k^2\\left(\\frac{d^2y}{dx^2}\\right)^2',
        condition: 'k\\,y\'\' \\ge 0',
        meaning: 'Radius-of-curvature ODE: squaring clears the $3/2$ exponent, yielding Order $= 2$, Degree $= 2$.',
        commonMistake: 'Forgetting to square the RHS ($k\\,y\'\'$) or declaring degree $3$ from the LHS $(y\')^6$ instead of degree $2$ from $(y\'\')^2$.',
      },
      {
        id: 'ode-linear-general',
        title: 'First-Order Linear Standard Form Test',
        latex: 'a_1(x)\\frac{dy}{dx} + a_0(x)y = g(x) \\quad \\text{(Linear in } y\\text{)}',
        condition: '\\text{Degree } = 1 \\text{ in both } y \\text{ and } y\'',
        meaning: 'Coefficients $a_1(x), a_0(x), g(x)$ may be arbitrary nonlinear functions of $x$ (e.g., $\\sin x, e^x, x^3$), but NEVER nonlinear in $y$.',
      },
    ],
    visualKey: 'order-degree-classifier-lab',
    visualCaption: 'Test polynomial, radical, fractional, and transcendental ODEs step-by-step.',
    comparisonTables: [
      {
        title: 'Order, Degree & Linearity Diagnostic Matrix',
        headers: ['Equation', 'Order', 'Degree', 'Linear?', 'Why'],
        rows: [
          {
            cells: ['\\left(\\frac{d^2y}{dx^2}\\right)^3 + \\left(\\frac{dy}{dx}\\right)^5 + y = 0', '2', '3', 'No', 'Highest derivative is $y\'\'$ with power $3$'],
            isLatexCell: [true, false, false, false, false],
          },
          {
            cells: ['\\sin\\left(\\frac{dy}{dx}\\right) + y = 0', '1', 'Not defined', 'No', 'Nonpolynomial $\\sin(y\')$ cannot be cleared'],
            isLatexCell: [true, false, false, false, false],
          },
          {
            cells: ['\\sqrt{1 + (y\')^2} = x', '1', '2', 'No', 'Squares to $1 + (y\')^2 = x^2$ with $x \\ge 1$'],
            isLatexCell: [true, false, false, false, false],
          },
          {
            cells: ['\\frac{dy}{dx} + (\\sin x) y = e^x', '1', '1', 'Yes', 'Linear in $y$ and $y\'$; nonlinear in $x$ is allowed'],
            isLatexCell: [true, false, false, false, false],
          },
          {
            cells: ['\\frac{dy}{dx} = y^2 + x', '1', '1', 'No', 'Order $1$, Degree $1$, yet nonlinear due to $y^2$'],
            isLatexCell: [true, false, false, false, false],
          },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Order is invariant under variable swapping ($dy/dx \\leftrightarrow dx/dy$), algebraic clearing, and transcendental wrapping: if $y^{(n)}$ appears, Order $= n$.',
      'Always clear ALL fractional powers/radicals from ALL derivatives (not just the highest one!) before judging degree: e.g., $(y\'\')^{1/3} = (y\')^{1/2} + x$ requires raising to the 6th power.',
      'Check if a transcendental wrapper can be algebraically inverted to a polynomial ONLY if derivatives appear inside, e.g. $\\ln(y\') = x \\implies y\' = e^x$ (still Order 1, Degree 1 after valid conversion on $y\'>0$, though as written $\\ln(y\')$ has undefined degree—follow exam convention carefully!).',
      'First-order + first-degree does NOT imply linear: $y\' = y^2 + x$ and $y\\,y\' = x$ both have Order $= 1$, Degree $= 1$, yet both are nonlinear.',
    ],
    shortcuts: [
      {
        title: '10-Second Curvature Degree Trap',
        technique: 'For $[1 + (y\')^2]^{p/q} = (y\'\')^{r/s}$, raise both sides to $\\text{lcm}(q, s)$. The degree is immediately the resulting integer exponent on $y\'\'$ (never on $y\'$!).',
        latex: '\\left[1 + (y\')^2\\right]^{3/2} = \\rho y\'\' \\implies \\text{LCM}(2,1)=2 \\implies \\deg = 2',
      },
      {
        title: 'Linearity Quick-Scan',
        technique: 'Cover all pure-$x$ expressions. If what remains contains ONLY linear combinations of $1, y, y\', y\'\', \\dots$ (no $y^2, y y\', \\sin y, (y\')^2$), the ODE is linear.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the order and degree of $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k\\frac{d^2y}{dx^2}$ ($k \\neq 0$).',
        steps: [
          'Identify highest derivative: $\\frac{d^2y}{dx^2}$ gives Order $= 2$.',
          'Remove the fractional exponent $3/2$ by squaring both sides: $\\left[1 + (y\')^2\\right]^3 = k^2 (y\'\')^2$.',
          'Both sides are now polynomials in derivatives $y\'$ and $y\'\'$.',
          'Read exponent of the highest derivative $y\'\'$: it is $2$. (Ignore exponent $6$ on $(y\')^6$.)',
        ],
        takeaway: 'Order = 2, Degree = 2 (standard IISER IAT / NCERT curvature PYQ).',
      },
      {
        prompt: 'Determine the order and degree of $\\frac{d^2y}{dx^2} + \\cos\\left(\\frac{dy}{dx}\\right) = x^2$.',
        steps: [
          'Highest derivative present is $\\frac{d^2y}{dx^2}$, so Order $= 2$.',
          'Because $\\cos(dy/dx)$ wraps a derivative inside a transcendental cosine, the equation cannot be expressed as a finite polynomial in derivatives.',
          'Therefore, Degree is NOT DEFINED.',
        ],
        takeaway: 'Even if the highest derivative $y\'\'$ itself has power $1$, ANY lower derivative inside a transcendental function renders Degree undefined.',
      },
    ],
    traps: [
      {
        id: 'm01-trap-lower-power',
        trap: 'Taking the highest exponent anywhere in the ODE as its degree.',
        whyWrong: 'In $(y\'\')^3 + (y\')^5 = 0$, the power $5$ sits on the lower derivative $y\'$, not on $y\'\'$.',
        correction: 'Read the exponent ONLY on the highest-order derivative ($y\'\'$), giving Degree $= 3$.',
        latex: '(y\'\')^3 + (y\')^5 = 0 \\implies \\text{Order}=2,\\; \\text{Degree}=3',
      },
      {
        id: 'm01-trap-transcendental-1',
        trap: 'Reporting Degree = 1 for $e^{dy/dx} + y = x$ or $\\sin(y\') = x$.',
        whyWrong: 'Expanding $e^{y\'} = 1 + y\' + (y\')^2/2! + \\dots$ has infinitely many powers of $y\'$.',
        correction: 'Whenever an uneliminable transcendental function wraps any derivative, Degree is Not Defined.',
      },
      {
        id: 'm01-trap-squaring-domain',
        trap: 'Squaring $\\sqrt{1 + (y\')^2} = x$ without noting $x \\ge 1$.',
        whyWrong: 'Principal square root satisfies $\\sqrt{1 + (y\')^2} \\ge 1$, so $x \\le -1$ satisfies the squared equation but NOT the original ODE.',
        correction: 'Retain the original radical domain guard $x \\ge 1$ alongside Order $= 1$, Degree $= 2$.',
      },
    ],
    rapidRecall: [
      'Order = highest derivative index $n$ (always defined as a positive integer)',
      'Degree = exponent of $y^{(n)}$ ONLY after clearing radicals/fractions into a polynomial in all derivatives',
      'Transcendental wrapper on ANY derivative ($\\sin(y\'), e^{y\'}, \\ln(y\'\')$) $\\implies$ Degree = Not Defined',
      'Never read the exponent on a lower-order derivative like $(y\')^5$ when $y\'\'$ is present',
      'Linear ODE $\\iff$ Degree $1$ in $y$ and every $y^{(k)}$, with no $y y\'$ or $f(y)$ terms',
    ],
  },

  // ── Module 02: General and Particular Solutions ──────────────────────────
  {
    id: 'm02-solution-families',
    number: 2,
    title: 'General and Particular Solutions',
    shortTitle: 'Solution Families',
    priority: 'High',
    category: 'Solution Theory & Geometry',
    estimatedMinutes: 11,
    conceptSnapshot:
      'A solution of an ODE is not a point or number—it is a differentiable function $y = \\phi(x)$ on a connected open interval $I$ that turns the ODE into an identity. An $n$th-order ODE typically produces a General Solution containing $n$ independent (essential) arbitrary constants, which geometrically forms an $n$-parameter family of integral curves tangent to the ODE\'s slope field. Imposing Initial or Boundary Conditions ($y(x_0) = y_0$) locks down those constants to single out a Particular Solution.',
    definitions: [
      {
        term: 'General Solution',
        symbol: 'F(x, y, C_1, \\dots, C_n) = 0',
        definition:
          'A family of solutions to an $n$th-order ODE containing exactly $n$ independent, non-collapsible essential arbitrary constants.',
        condition: '\\text{Essential constants } = \\text{Order } n',
      },
      {
        term: 'Particular Solution',
        symbol: 'y(x_0) = y_0',
        definition:
          'A specific curve obtained by assigning definite numerical values to the arbitrary constants of the general solution using initial or boundary conditions.',
      },
      {
        term: 'Constant (Equilibrium) Solution',
        symbol: 'y(x) \\equiv c \\implies f(x, c) \\equiv 0',
        definition:
          'A horizontal line solution where $dy/dx = 0$ identically. Often singular or lost when dividing by $y$-dependent factors during separation.',
      },
      {
        term: 'Direction / Slope Field',
        symbol: '\\text{Vector } (1, f(x, y)) \\text{ at } (x, y)',
        definition:
          'A grid of short tangent line segments showing slope $dy/dx = f(x, y)$ across the $(x, y)$-plane; every true solution curve is everywhere tangent to this field.',
      },
    ],
    formulas: [
      {
        id: 'sol-constant-collapse',
        title: 'Redundant Constant Merging Identity',
        latex: 'y = C_1 e^{x + C_2} = (C_1 e^{C_2})e^x = C e^x \\quad (1 \\text{ essential constant})',
        meaning: 'Always reduce algebraic combinations of constants into the minimal number of independent parameters before counting order.',
        commonMistake: 'Thinking $y = C_1 e^{x + C_2}$ or $y = A \\cos(x + B) + C \\sin(x)$ has more constants than independent basis functions.',
      },
      {
        id: 'sol-ivp-uniqueness',
        title: 'Connected Interval & Initial Value Problem (IVP)',
        latex: '\\frac{dy}{dx} = f(x, y), \\quad y(x_0) = y_0 \\implies \\text{unique curve on connected } I \\ni x_0',
        condition: 'f, \\partial f / \\partial y \\text{ continuous near } (x_0, y_0)',
        meaning: 'Picard–Lindelöf uniqueness guarantees that two distinct solution curves cannot cross inside a regular region.',
        commonMistake: 'Extending a formula like $y = -1/(x+C)$ across its pole $x = -C$ as if both disconnected branches formed one IVP solution.',
      },
      {
        id: 'sol-explicit-implicit',
        title: 'Implicit Differentiation Verification Check',
        latex: 'F(x, y) = C \\implies \\frac{\\partial F}{\\partial x} + \\frac{\\partial F}{\\partial y}\\frac{dy}{dx} = 0',
        condition: '\\partial F / \\partial y \\neq 0',
        meaning: 'An implicit relation $F(x,y) = C$ can be verified as a solution directly via implicit differentiation without solving for $y$.',
      },
    ],
    visualKey: 'solution-family-slope-field-lab',
    visualCaption: '6×6 direction field with general family C slider, IVP anchor (x₀, y₀), and equilibrium lines.',
    comparisonTables: [
      {
        title: 'Solution Forms & Arbitrary Constant Count',
        headers: ['Solution Type', 'Example', 'Constants Count', 'Notes'],
        rows: [
          {
            cells: ['General (1st order)', 'y = Ce^{-2x}', '1', 'Sweeps entire family across $\\mathbb{R}$'],
            isLatexCell: [false, true, false, false],
          },
          {
            cells: ['General (2nd order)', 'y = C_1 \\cos 2x + C_2 \\sin 2x', '2', 'Independent $\\cos 2x, \\sin 2x$ modes'],
            isLatexCell: [false, true, false, false],
          },
          {
            cells: ['Particular (IVP)', 'y = 3e^{-2x} \\; (y(0)=3)', '0', 'All constants fixed by initial condition'],
            isLatexCell: [false, true, false, false],
          },
          {
            cells: ['Singular / Equilibrium', 'y = 0 \\text{ for } y\' = y^2', '0', 'Lost if dividing $dy/y^2$; outside finite $C$ formula'],
            isLatexCell: [false, true, false, false],
          },
        ],
      },
    ],
    propertiesAndPatterns: [
      'A candidate function solves an ODE on $I$ if and only if substituting $y, y\', \\dots$ produces $0 \\equiv 0$ for EVERY $x \\in I$, not just at isolated points.',
      'The number of arbitrary constants in the general solution of an $n$th-order ODE is always $n$; the number in ANY particular solution is always $0$.',
      'A slope field depends ONLY on the ODE $y\' = f(x, y)$: along horizontal isoclines $y = c$ for autonomous equations $y\' = f(y)$, all slope bars have identical tilt.',
      'If $y = \\phi(x)$ has a vertical asymptote or division by zero at $x = a$, its domain must be restricted to the single connected open interval containing $x_0$.',
    ],
    shortcuts: [
      {
        title: 'Instant Constant Counting via Rank / Basis',
        technique: 'Expand logs, exponentials, and trig sums to see how many independent functions multiply distinct constants. For example, $\\ln(C_1 x) + C_2 = \\ln x + (\\ln C_1 + C_2) = \\ln x + C$ has only ONE essential constant!',
        latex: 'y = C_1 + C_2 e^{x + C_3} \\equiv C_1 + A e^x \\quad (\\text{only } 2 \\text{ constants!})',
      },
      {
        title: 'Backward Verification in MCQs',
        technique: 'If solving an ODE takes >90 seconds in IISER IAT, differentiate the 4 given options and check both the ODE residual AND the initial condition $y(x_0) = y_0$!',
      },
    ],
    microExamples: [
      {
        prompt: 'Verify that $y = e^x(A\\cos x + B\\sin x)$ is the general solution of $y\'\' - 2y\' + 2y = 0$, and find the particular solution with $y(0) = 1, y\'(0) = 0$.',
        steps: [
          'Compute $y\' = e^x[(A+B)\\cos x + (B-A)\\sin x]$.',
          'Compute $y\'\' = e^x[2B\\cos x - 2A\\sin x]$.',
          'Substitute into LHS: $y\'\' - 2y\' + 2y = e^x[(2B - 2A - 2B + 2A)\\cos x + (-2A - 2B + 2A + 2B)\\sin x] = 0$.',
          'Apply IVP: $y(0) = A = 1$ and $y\'(0) = A + B = 0 \\implies B = -1$, giving $y = e^x(\\cos x - \\sin x)$.',
        ],
        takeaway: 'Check both $y(0)$ and $y\'(0)$ for 2nd-order IVPs; two independent constants match Order $2$.',
      },
    ],
    traps: [
      {
        id: 'm02-trap-count-constants',
        trap: 'Saying $y = A \\sin(x + B) + C \\cos(x + D)$ has $4$ arbitrary constants.',
        whyWrong: 'Expanding via angle addition combines into $K_1 \\sin x + K_2 \\cos x$, which has only $2$ independent parameters!',
        correction: 'Simplify algebraic/trig combinations to linearly independent basis terms before counting constants.',
      },
      {
        id: 'm02-trap-cross-pole',
        trap: 'Using one constant $C$ across both sides of a pole (e.g., $x < 0$ and $x > 0$ for $1/x$).',
        whyWrong: 'Different connected branches can carry completely independent constants $C_-$ and $C_+$; an IVP at $x_0 > 0$ determines ONLY the $x > 0$ branch.',
        correction: 'Always state the connected interval $(0, \\infty)$ or $(-\\infty, 0)$ containing $x_0$.',
      },
    ],
    rapidRecall: [
      'General solution of an $n$th-order ODE contains $n$ independent essential constants; Particular solution contains $0$',
      'Verify candidate solutions on a connected open interval $I$ containing $x_0$',
      'Never cross vertical asymptotes/poles in an IVP; restrict to the branch containing $x_0$',
      'Constant equilibrium solutions $y = c$ satisfy $f(x, c) \\equiv 0$ and slope bar $= 0$',
      'Merge collapsible constants ($C_1 e^{x + C_2} = C e^x$) before counting order',
    ],
  },

  // ── Module 03: Formation of Differential Equations ───────────────────────
  {
    id: 'm03-formation',
    number: 3,
    title: 'Formation of Differential Equations',
    shortTitle: 'Formation',
    priority: 'Very High',
    category: 'Constant Elimination',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Forming the differential equation of a given geometric or algebraic curve family eliminates all $n$ essential arbitrary constants by differentiating the family relation $n$ times and solving the resulting $(n+1)$ equations algebraically. Crucially, ONLY arbitrary constants are eliminated—fixed geometric parameters (such as radius $a$ in circles of fixed radius, or fixed exponent $k$ in $y = Ce^{kx}$) MUST remain inside the final differential equation.',
    definitions: [
      {
        term: 'Essential Arbitrary Constant',
        symbol: 'C_1, C_2, \\dots, C_n',
        definition:
          'Parameters that vary across different members of a curve family and cannot be merged into fewer constants. Their count determines the exact order $n$ of the formed ODE.',
      },
      {
        term: 'Fixed Parameter vs. Arbitrary Constant',
        symbol: 'k \\text{ fixed}, \\; C \\text{ arbitrary}',
        definition:
          'In a family like $y = Ce^{kx}$ (fixed $k$) or $(x - h)^2 + y^2 = a^2$ (fixed radius $a$, arbitrary center $h$), fixed numbers define the class shape and stay in the ODE; only arbitrary constants are eliminated.',
      },
      {
        term: 'Determinant (Wronskian) Elimination',
        symbol: '\\det\\begin{vmatrix} y & f_1 & f_2 \\\\ y\' & f_1\' & f_2\' \\\\ y\'\' & f_1\'\' & f_2\'\' \\end{vmatrix} = 0',
        definition:
          'Linear-algebra elimination trick for $y = C_1 f_1(x) + C_2 f_2(x)$: the homogeneous system in $(1, -C_1, -C_2)$ has a nontrivial solution, forcing the Wronskian-type determinant to vanish.',
      },
    ],
    formulas: [
      {
        id: 'form-lines-origin',
        title: 'Straight Lines Through Origin ($y = Cx$)',
        latex: 'y = Cx \\implies x\\frac{dy}{dx} - y = 0',
        meaning: '1 arbitrary constant (slope $C$) yields a 1st-order ODE.',
      },
      {
        id: 'form-all-lines',
        title: 'All Non-Vertical Lines ($y = mx + c$)',
        latex: 'y = C_1 x + C_2 \\implies \\frac{d^2y}{dx^2} = 0',
        meaning: '2 arbitrary constants (slope & intercept) yield a 2nd-order ODE.',
      },
      {
        id: 'form-concentric-circles',
        title: 'Concentric Circles Centered at Origin',
        latex: 'x^2 + y^2 = C \\; (C > 0) \\implies x + y\\frac{dy}{dx} = 0',
        meaning: 'Differentiating once eliminates $C$ directly; symmetric form $x\\,dx + y\\,dy = 0$ covers vertical tangents at $y = 0$.',
      },
      {
        id: 'form-all-circles',
        title: 'All Circles in the Plane (Curvature Family)',
        latex: '(x - h)^2 + (y - k)^2 = r^2 \\implies \\left[1 + (y\')^2\\right]\\frac{d^3y}{dx^3} = 3y\'\\left(\\frac{d^2y}{dx^2}\\right)^2',
        condition: '3 \\text{ arbitrary constants } (h, k, r)',
        meaning: 'Every circle has constant curvature, so $d\\kappa/dx = 0$ yields a 3rd-order ODE!',
        commonMistake: 'Expecting order $2$ for "all circles" ($3$ constants $h, k, r \\implies$ order $3$; circles of FIXED radius $r$ have order $2$).',
      },
      {
        id: 'form-exp-harmonic',
        title: 'Exponential & Sinusoidal Harmonic Families',
        latex: 'y = A e^{rx} + B e^{-rx} \\implies y\'\' - r^2 y = 0; \\qquad y = A\\cos rx + B\\sin rx \\implies y\'\' + r^2 y = 0',
        condition: 'r \\text{ fixed};\\; A, B \\text{ arbitrary}',
        meaning: 'Two differentiations reproduce $\\pm r^2 y$ directly.',
      },
    ],
    visualKey: 'ode-formation-eliminator-lab',
    visualCaption: 'Step through constant elimination for circles, parabolas, lines, and fixed-r exponentials.',
    comparisonTables: [
      {
        title: 'Canonical IISER IAT Geometric Curve Families',
        headers: ['Geometric Family', 'Equation', 'Arbitrary Params', 'Order', 'Resulting ODE'],
        rows: [
          {
            cells: ['Circles centered at origin', 'x^2 + y^2 = r^2', 'r', '1', 'x + y\\,y\' = 0'],
            isLatexCell: [false, true, true, false, true],
          },
          {
            cells: ['Circles touching y-axis at origin', '(x - a)^2 + y^2 = a^2', 'a', '1', 'x^2 - y^2 + 2xy\\,y\' = 0'],
            isLatexCell: [false, true, true, false, true],
          },
          {
            cells: ['Parabolas: vertex origin, axis x-axis', 'y^2 = 4ax', 'a', '1', '2x\\,y\' - y = 0'],
            isLatexCell: [false, true, true, false, true],
          },
          {
            cells: ['All parabolas axis // to y-axis', '(x - h)^2 = 4a(y - k)', 'h, k, a', '3', 'y\'\'\' = 0 \\text{? No: } y = Ax^2+Bx+C \\implies y\'\'\'=0'],
            isLatexCell: [false, true, true, false, true],
          },
          {
            cells: ['Central conics (axes along coord axes)', 'ax^2 + by^2 = 1', 'a, b', '2', 'xy\\,y\'\' + x(y\')^2 - y\\,y\' = 0'],
            isLatexCell: [false, true, true, false, true],
          },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Order of the formed ODE ALWAYS equals the number of independent arbitrary constants ($n$).',
      'When forming an ODE for circles/parabolas, always check which parameters are specified as FIXED (e.g., "fixed radius $a$", "focus at origin") vs arbitrary.',
      'To eliminate a constant $C$ cleanly in 1st-order formation, isolate $C$ on one side BEFORE differentiating! (Example: $y = Cx^2 \\implies y/x^2 = C \\implies (x^2 y\' - 2xy)/x^4 = 0 \\implies xy\' - 2y = 0$, zero algebra later!)',
      'For $y = e^{rx}(A\\cos sx + B\\sin sx)$ ($2$ constants $A, B$), the characteristic roots are $r \\pm is$, yielding $y\'\' - 2ry\' + (r^2 + s^2)y = 0$ immediately.',
    ],
    shortcuts: [
      {
        title: 'Isolate-Then-Differentiate Trick',
        technique: 'If $f(x, y) = C$ isolates the constant alone on the RHS, differentiating once kills $C$ immediately without needing back-substitution.',
        latex: 'y^2 = 4ax \\implies \\frac{y^2}{x} = 4a \\implies \\frac{2xy\\,y\' - y^2}{x^2} = 0 \\implies 2x\\,y\' = y',
      },
      {
        title: 'Characteristic Polynomial Instant Formation',
        technique: 'From $y = C_1 e^{\\alpha x} + C_2 e^{\\beta x}$, form $(D - \\alpha)(D - \\beta)y = 0 \\implies y\'\' - (\\alpha+\\beta)y\' + \\alpha\\beta y = 0$ in 5 seconds!',
        latex: 'y = A e^{3x} + B e^{-2x} \\implies (D-3)(D+2)y = 0 \\implies y\'\' - y\' - 6y = 0',
      },
    ],
    microExamples: [
      {
        prompt: 'Form the ODE for the family of circles touching the $y$-axis at the origin: $x^2 + y^2 - 2ax = 0$.',
        steps: [
          'Only $1$ arbitrary constant $a$ (center is $(a, 0)$, radius $|a|$) $\\implies$ Order $= 1$.',
          'Isolate $2a$: $\\frac{x^2 + y^2}{x} = 2a$ ($x \\neq 0$), OR differentiate directly: $2x + 2y y\' - 2a = 0 \\implies 2a = 2(x + y y\')$.',
          'Substitute $2a = 2(x + y y\')$ into $x^2 + y^2 = 2ax$: $x^2 + y^2 = 2x^2 + 2xy y\'$.',
          'Rearrange: $2xy\\frac{dy}{dx} + x^2 - y^2 = 0$ (which is even homogeneous!).',
        ],
        takeaway: 'Always count essential parameters carefully: "touching $y$-axis at origin" fixes $k = 0$ and $r = |h|$, leaving only $1$ constant $a$.',
      },
      {
        prompt: 'Form the ODE for $y = (A + Bx)e^{3x}$ where $A, B$ are arbitrary constants.',
        steps: [
          'Repeated root $\\alpha = 3$ twice $\\implies (D - 3)^2 y = 0$.',
          'Algebraic check: $y e^{-3x} = A + Bx$. Differentiate twice wrt $x$: $\\frac{d^2}{dx^2}(y e^{-3x}) = 0$.',
          'Expand: $(y\'\' - 6y\' + 9y)e^{-3x} = 0 \\implies y\'\' - 6y\' + 9y = 0$.',
        ],
        takeaway: 'Multiplying by $e^{-3x}$ isolates $A + Bx$ so two derivatives kill both constants effortlessly!',
      },
    ],
    traps: [
      {
        id: 'm03-trap-fixed-param',
        trap: 'Eliminating a FIXED constant (like $a$ in "circles of fixed radius $a$" or $k$ in $y = C e^{kx}$).',
        whyWrong: 'Fixed parameters specify the given family rule; differentiating an extra time produces a higher-order ODE that accepts wrong extra curves.',
        correction: 'Read problem wording carefully for "arbitrary constant" vs "fixed parameter" before choosing order.',
      },
      {
        id: 'm03-trap-extra-diff',
        trap: 'Differentiating $3$ times for $y = C_1 e^{x} + C_2 e^{x}$ (only $1$ constant $C_1 + C_2$).',
        whyWrong: '$C_1 e^x + C_2 e^x = (C_1 + C_2)e^x = C e^x$ has only ONE independent parameter.',
        correction: 'Merge dependent constants before differentiating: Order $= 1$, giving $y\' - y = 0$.',
      },
    ],
    rapidRecall: [
      'Order of formed ODE = exact count of independent arbitrary constants',
      'Never eliminate FIXED parameters (fixed radius $a$, fixed slope $m$, fixed rate $k$)',
      'Isolate $C$ alone on one side before differentiating to eliminate it in one step',
      '$y = A e^{\\alpha x} + B e^{\\beta x} \\implies y\'\' - (\\alpha+\\beta)y\' + \\alpha\\beta y = 0$',
      '$y = A\\cos\\omega x + B\\sin\\omega x \\implies y\'\' + \\omega^2 y = 0$',
      'All circles in $\\mathbb{R}^2$ have 3 constants $(h, k, r) \\implies$ 3rd-order ODE',
    ],
  },

  // ── Module 04: Solution by Separation of Variables ───────────────────────
  {
    id: 'm04-separation',
    number: 4,
    title: 'Solution by Separation of Variables',
    shortTitle: 'Separation',
    priority: 'Very High',
    category: '1st-Order Solution Techniques',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Whenever a first-order equation factors cleanly into $dy/dx = f(x)\\,g(y)$ (or $M(x)\\,dx + N(y)\\,dy = 0$), dividing by $g(y)$ isolates all $y$-dependence on the left and all $x$-dependence on the right, turning the ODE into two Chapter 12 antiderivatives with a single combined constant $C$. Crucially, EVERY real root $y = c$ satisfying $g(c) = 0$ is a valid constant (equilibrium) solution that division by $g(y)$ silently discards and MUST be checked first!',
    definitions: [
      {
        term: 'Separable First-Order ODE',
        symbol: '\\frac{dy}{dx} = f(x)\\,g(y)',
        definition:
          'A first-order ODE whose right-hand side factors into a pure function of $x$ multiplied by a pure function of $y$ (equivalently $M(x)\\,dx + N(y)\\,dy = 0$).',
      },
      {
        term: 'Zero-Factor Equilibrium (Constant) Solution',
        symbol: 'g(c) = 0 \\implies y(x) \\equiv c',
        definition:
          'Any constant horizontal line $y = c$ making $g(c) = 0$. Since $y\' = 0 = f(x)g(c)$, it solves the ODE identically even though $1/g(c)$ blows up.',
      },
      {
        term: 'Reducible-to-Separable Form',
        symbol: '\\frac{dy}{dx} = f(ax + by + c)',
        definition:
          'An ODE depending on a single linear combination $u = ax + by + c$ ($b \\neq 0$), which turns separable via $du/dx = a + b(dy/dx)$.',
        condition: 'b \\neq 0',
      },
    ],
    formulas: [
      {
        id: 'sep-chain-rule',
        title: 'Master Variable-Separation Integral',
        latex: '\\frac{dy}{dx} = f(x)g(y) \\implies \\int \\frac{dy}{g(y)} = \\int f(x)\\,dx + C \\quad \\text{plus roots } g(y) = 0',
        condition: 'g(y) \\neq 0',
        meaning: 'Justified rigorously by the Chain Rule: $\\frac{d}{dx}[H(y(x))] = H\'(y)y\' = \\frac{y\'}{g(y)} = f(x)$. Add only ONE constant $C$.',
        commonMistake: 'Dividing by $g(y)$ without recording $g(y) = 0$ solutions (e.g., losing $y = 0$ in $y\' = y^2$).',
      },
      {
        id: 'sep-exp-abs',
        title: 'Logarithmic Constant Absorption Without Sign Errors',
        latex: '\\int \\frac{dy}{y} = \\int k\\,dx \\implies \\ln|y| = kx + C_1 \\implies y = A e^{kx} \\quad (A = \\pm e^{C_1} \\text{ or } 0)',
        meaning: 'Because $e^{C_1} > 0$, removing $|\\cdot|$ produces $\\pm e^{C_1} \\neq 0$, and testing $y = 0$ restores $A = 0$, letting $A \\in \\mathbb{R}$.',
        commonMistake: 'Writing $|y| = e^{kx} + C$ instead of $e^{kx + C_1} = A e^{kx}$, OR dropping $|\\cdot|$ and losing negative-$y$ branches.',
      },
      {
        id: 'sep-linear-sub',
        title: 'Linear Substitution $u = ax + by + c$',
        latex: '\\frac{dy}{dx} = F(ax + by + c) \\xrightarrow{u = ax + by + c} \\frac{du}{a + b F(u)} = dx',
        condition: 'a + b F(u) \\neq 0',
        meaning: 'Turns non-separable linear-argument equations like $y\' = (x + y)^2$ or $y\' = \\cos(x - y)$ directly separable.',
      },
      {
        id: 'sep-logistic',
        title: 'Partial-Fraction Separation ($y\' = y(y - 1)$)',
        latex: '\\int \\frac{dy}{y(y-1)} = \\int \\left(\\frac{1}{y-1} - \\frac{1}{y}\\right)dy = \\ln\\left|\\frac{y-1}{y}\\right| = x + C',
        condition: 'y \\neq 0, 1 \\; (y=0,\\; y=1 \\text{ separate equilibria})',
        meaning: 'Yields $y = \\frac{1}{1 - A e^x}$ plus $y = 0$ ($|A| \\to \\infty$) and $y = 1$ ($A = 0$).',
      },
    ],
    visualKey: 'variable-separable-lab',
    visualCaption: 'Live factorization f(x)·g(y), integration poles, and equilibrium root recovery toggle.',
    propertiesAndPatterns: [
      'Always test $g(y) = 0$ FIRST before separating: if $y = c$ makes $g(c) = 0$, check whether $y = c$ is included in the general formula for some $C \\in \\mathbb{R}$ or must be listed as a singular solution.',
      'For $y\' = y^2$, integrating gives $y = -1/(x + C)$, which can NEVER equal $0$ for any finite $C$; thus $y = 0$ is an essential separate solution!',
      'Non-factorable sums like $dy/dx = x + y$ or $dy/dx = x^2 + y^2$ CANNOT be separated directly—route $x + y$ to Linear in $y$ (or $u = x + y$).',
      'Watch for finite-time blow-up poles (e.g., $x = -C$ in $y = -1/(x+C)$ or $x^2/2 + C = \\pi/2$ in $y = \\tan(x^2/2 + C)$); IVP solutions stay strictly on the connected interval around $x_0$.',
    ],
    shortcuts: [
      {
        title: '10-Second $u = ax + by + c$ Separation',
        technique: 'For $y\' = (x + y)^2$, immediately set $u = x + y \\implies u\' = 1 + u^2 \\implies \\frac{du}{1 + u^2} = dx \\implies \\tan^{-1}(x + y) = x + C$.',
        latex: '\\frac{dy}{dx} = (ax + by + c)^2 \\xrightarrow{u = ax+by+c} \\frac{du}{a + bu^2} = dx',
      },
      {
        title: 'Symmetric Differential Grouping',
        technique: 'Rewrite $\\sec^2 x \\tan y\\,dx + \\sec^2 y \\tan x\\,dy = 0$ by dividing through by $\\tan x \\tan y$: $\\frac{\\sec^2 x}{\\tan x}dx + \\frac{\\sec^2 y}{\\tan y}dy = 0 \\implies \\ln|\\tan x \\tan y| = \\ln C \\implies \\tan x \\tan y = C$.',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve the IVP $\\frac{dy}{dx} = y^2 \\cos x$ with $y(0) = 1$, and also check $y(0) = 0$.',
        steps: [
          'Check $g(y) = y^2 = 0 \\implies y = 0$ is an equilibrium solution.',
          'For $y \\neq 0$: $\\int y^{-2}\\,dy = \\int \\cos x\\,dx \\implies -\\frac{1}{y} = \\sin x + C$.',
          'For $y(0) = 1$: $-1 = 0 + C \\implies C = -1 \\implies y = \\frac{1}{1 - \\sin x}$ on $(-\\frac{3\\pi}{2}, \\frac{\\pi}{2})$.',
          'For $y(0) = 0$: the solution is identically $y(x) \\equiv 0$ (missed if you only used $-1/y = \\sin x + C$!).',
        ],
        takeaway: 'Two different initial values on the same ODE can land on the regular family or the singular equilibrium.',
      },
      {
        prompt: 'Solve $\\frac{dy}{dx} = \\cos(x + y)$.',
        steps: [
          'Not directly separable, so let $u = x + y \\implies \\frac{du}{dx} = 1 + \\frac{dy}{dx} = 1 + \\cos u$.',
          'Separate: $\\frac{du}{1 + \\cos u} = dx \\implies \\frac{du}{2\\cos^2(u/2)} = dx \\implies \\frac{1}{2}\\sec^2(u/2)\\,du = dx$.',
          'Integrate: $\\tan\\left(\\frac{x+y}{2}\\right) = x + C$.',
        ],
        takeaway: 'Any $y\' = F(ax + by + c)$ reduces to separation in one line via $u = ax + by + c$.',
      },
    ],
    traps: [
      {
        id: 'm04-trap-lost-roots',
        trap: 'Dividing by $y(y - 1)$ or $y^2$ and forgetting $y = 0$ or $y = 1$.',
        whyWrong: 'Dividing by an expression silently assumes it is nonzero, discarding constant solutions.',
        correction: 'Solve $g(y) = 0$ BEFORE separating variables and test each root in the final solution set.',
        latex: 'y\' = y^2 \\implies y = -\\frac{1}{x+C} \\;\\text{ AND }\\; y = 0',
      },
      {
        id: 'm04-trap-abs-exp',
        trap: 'Turning $\\ln|y| = x + C$ into $y = e^x + C$ or $y = e^{x} \\cdot e^C$ with only $C > 0$.',
        whyWrong: 'Exponentiating adds a multiplication factor $e^C > 0$, not an additive $+C$; furthermore $|y|$ allows negative signs.',
        correction: 'Write $y = A e^x$ where $A = \\pm e^C$ (and $A = 0$ if $y=0$ solves the ODE), giving $A \\in \\mathbb{R}$.',
      },
      {
        id: 'm04-trap-add-sep',
        trap: 'Trying to separate $\\frac{dy}{dx} = x + y$ as $dy - y = x\\,dx$.',
        whyWrong: '$x\\,dx$ multiplies $dx$ while $y$ lacks a $dy$ factor; differentials must be strictly homogeneous in degree $1$ in $dx, dy$.',
        correction: 'Check if RHS factors as $f(x)g(y)$; for $x+y$, use Linear-in-$y$ ($y\' - y = x$) or substitute $u = x + y$.',
      },
    ],
    rapidRecall: [
      'Factor $dy/dx = f(x)g(y)$: ONLY products separate directly, NEVER sums like $x + y$',
      'ALWAYS check $g(y) = 0$ BEFORE dividing to recover equilibrium solutions ($y = 0, y = 1$, etc.)',
      'Use ONLY ONE arbitrary constant $C$ after integrating both sides',
      '$\\ln|y| = F(x) + C_1 \\implies y = A e^{F(x)}$ with $A = \\pm e^{C_1}$ (plus $0$ if $y=0$ satisfies ODE)',
      '$y\' = F(ax + by + c) \\implies$ substitute $u = ax + by + c$ to separate',
      'Watch finite-time blow-up poles; keep IVP solution on connected interval containing $x_0$',
    ],
  },
];
