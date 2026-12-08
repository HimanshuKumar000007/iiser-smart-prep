import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── Module 08: Second-Order Derivatives & Curvature ──────────────────────
  {
    id: 'diff-mod-08',
    number: 8,
    title: 'Second-Order Derivatives, Implicit/Parametric y" & Curvature',
    shortTitle: 'Second Derivatives',
    priority: 'Very High',
    category: 'Part A · Higher-Order Calculus',
    estimatedMinutes: 12,
    conceptSnapshot:
      'The second-order derivative f"(x) = d/dx[f\'(x)] measures how rapidly the tangent slope bends: in kinematics it gives acceleration d²s/dt² = v(dv/ds), and geometrically its sign classifies concavity (f" > 0 concave up, f" < 0 concave down). Parametric and inverse second derivatives require applying the chain factor 1/(dx/dt) or -y"/(y\')³ carefully.',
    definitions: [
      {
        term: 'Second-Order Derivative',
        symbol: String.raw`f''(x) = \frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)`,
        definition: 'Instantaneous rate of change of the first derivative; measures bending/concavity of the graph.',
      },
      {
        term: 'Parametric Second Derivative',
        symbol: String.raw`\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}} = \frac{x'(t)y''(t) - y'(t)x''(t)}{[x'(t)]^3}`,
        definition: 'Differentiates dy/dx with respect to parameter t, then divides by dx/dt via the chain rule.',
        condition: String.raw`x'(t) \neq 0`,
      },
      {
        term: 'Inverse Second Derivative',
        symbol: String.raw`\frac{d^2x}{dy^2} = -\frac{d^2y/dx^2}{(dy/dx)^3}`,
        definition: 'Relates curvature of the inverse function x(y) to derivatives of y(x).',
        condition: String.raw`dy/dx \neq 0`,
      },
    ],
    formulas: [
      {
        id: 'diff-d2-param',
        title: 'Parametric Second Derivative Chain Rule',
        latex: String.raw`\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right) \div \frac{dx}{dt} \neq \frac{d^2y/dt^2}{d^2x/dt^2}`,
        condition: String.raw`dx/dt \neq 0`,
        meaning: 'Dividing by dx/dt introduces a cubic power of x\'(t) in the denominator.',
        commonMistake: 'Writing y"(t)/x"(t) — the single most frequent IISER/JEE parametric calculus error!',
      },
      {
        id: 'diff-d2-inverse',
        title: 'Second Derivative of Inverse Function',
        latex: String.raw`\frac{d^2x}{dy^2} = \frac{d}{dx}\left(\frac{1}{y'}\right) \cdot \frac{dx}{dy} = -\frac{y''}{(y')^3}`,
        condition: String.raw`y' \neq 0`,
        meaning: 'Note the minus sign AND the cube (y\')³ in the denominator, NOT (y\')²!',
      },
      {
        id: 'diff-leibniz-nth',
        title: 'General Leibniz Rule for n-th Derivative of Product',
        latex: String.raw`(uv)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} u^{(n-k)} v^{(k)}`,
        meaning: 'Mimics the binomial theorem; super fast when one factor is a low-degree polynomial like x².',
      },
      {
        id: 'diff-kinematic-accel',
        title: 'Kinematic Acceleration Representations',
        latex: String.raw`a = \frac{d^2s}{dt^2} = \frac{dv}{dt} = v \frac{dv}{ds}`,
        meaning: 'Allows finding acceleration directly from velocity-position relation v(s) without time t.',
      },
    ],
    visualKey: 'second-order-concavity-lab',
    visualCaption:
      'Ride the tangent line across concave-up (emerald) and concave-down (rose) regions, then switch to Parametric d²y/dx² Trap to test circle curvature.',
    propertiesAndPatterns: [
      'Implicit Second Derivative Method: After finding y\' = g(x, y), differentiate again wrt x (which generates y\' terms), then IMMEDIATELY substitute y\' = g(x, y) back in so d²y/dx² contains only x and y.',
      'Proving ODEs (like (1 - x²)y" - xy\' - m²y = 0 for y = sin(m sin⁻¹x)): Clear radicals/denominators BEFORE differentiating the second time! Differentiating (√(1-x²) · y\') = m cos(m sin⁻¹x) directly beats Quotient Rule.',
      'Concavity Geometry: When f"(x) > 0, f\' is increasing and the curve lies strictly ABOVE its tangent line; when f"(x) < 0, f\' is decreasing and the curve lies strictly BELOW its tangent line.',
      'Even/Odd Symmetry of f": Differentiating twice preserves parity! If f is even ⇒ f" is even; if f is odd ⇒ f" is odd.',
    ],
    shortcuts: [
      {
        title: 'Cross-Multiply Before Differentiating Twice',
        technique:
          'To prove a 2nd-order differential relation from y = f(x): compute y\', move any square root or denominator to the LHS multiplying y\', square if needed, and THEN differentiate a second time.',
        latex: String.raw`y = e^{a\sin^{-1}x} \implies y'\sqrt{1-x^2} = ay \implies (1-x^2)(y')^2 = a^2y^2 \xrightarrow{d/dx} (1-x^2)y'' - xy' = a^2 y`,
      },
      {
        title: 'Standard Parametric Circle Curvature',
        technique: 'For x = a cos t, y = a sin t: dy/dx = -cot t, and d²y/dx² = -1 / (a sin³ t).',
      },
    ],
    microExamples: [
      {
        prompt: 'If x = a(θ - sin θ) and y = a(1 - cos θ), find d²y/dx² at θ = π/2.',
        steps: [
          'First derivative: dy/dx = (a sin θ) / [a(1 - cos θ)] = cot(θ/2).',
          'Differentiate dy/dx wrt θ: d/dθ[cot(θ/2)] = -(1/2) csc²(θ/2).',
          'Divide by dx/dθ = a(1 - cos θ) = 2a sin²(θ/2): d²y/dx² = -1 / [4a sin⁴(θ/2)].',
          'At θ = π/2: sin(π/4) = 1/√2 ⇒ sin⁴(π/4) = 1/4 ⇒ d²y/dx² = -1 / [4a(1/4)] = -1/a.',
        ],
        takeaway: 'Half-angle simplification turns ugly quotients into clean powers of sin(θ/2).',
      },
      {
        prompt: 'If x² + y² = R², express d²y/dx² purely in terms of y and R.',
        steps: [
          'Differentiate once: 2x + 2y y\' = 0 ⇒ y\' = -x/y.',
          'Differentiate again (quotient rule): y" = -(1·y - x·y\') / y².',
          'Substitute y\' = -x/y: y" = -(y + x²/y) / y² = -(x² + y²) / y³ = -R² / y³.',
        ],
        takeaway: 'Using the original curve equation x² + y² = R² collapses the numerator cleanly.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m08-param-d2',
        trap: 'Writing d²y/dx² = (d²y/dt²) / (d²x/dt²).',
        whyWrong: 'The operator d/dx equals (1 / (dx/dt)) · d/dt, NOT division of second derivatives.',
        correction: 'Always compute d/dt(dy/dx) first, then divide by dx/dt.',
        latex: String.raw`\frac{d^2y}{dx^2} = \frac{x'y'' - y'x''}{(x')^3}`,
      },
      {
        id: 'diff-trap-m08-inv-d2',
        trap: 'Assuming d²x/dy² = 1 / (d²y/dx²).',
        whyWrong: 'Only the first derivative obeys simple reciprocation dx/dy = 1/(dy/dx). Differentiating 1/y\' wrt y adds a minus sign and multiplies by dx/dy = 1/y\'.',
        correction: 'Use d²x/dy² = -y" / (y\')³.',
        latex: String.raw`\frac{d^2x}{dy^2} = -\frac{y''}{(y')^3}`,
      },
    ],
    rapidRecall: [
      'Parametric d²y/dx² = [d/dt(dy/dx)] / (dx/dt) = (x\'y" - y\'x")/(x\')³',
      'Inverse d²x/dy² = -y" / (y\')³ (both negative sign AND cube!)',
      'Clear square roots & denominators before taking 2nd derivative in ODE proofs',
      'f"(x) > 0 ⇒ Concave UP (above tangent); f"(x) < 0 ⇒ Concave DOWN (below tangent)',
    ],
  },

  // ── Module 09: Rate of Change, Related Rates & Approximations ────────────
  {
    id: 'diff-mod-09',
    number: 9,
    title: 'Rate of Change of Quantities, Related Rates & Approximations',
    shortTitle: 'Related Rates',
    priority: 'High',
    category: 'Part B · Applications of Derivatives',
    estimatedMinutes: 13,
    conceptSnapshot:
      'In physical and geometric systems, any quantity Q(x) changes at instantaneous rate dQ/dt = (dQ/dx)·(dx/dt). Related-rates problems enforce exact geometric constraints (Pythagoras, similar triangles, sphere/cone volumes) BEFORE plugging in instantaneous snapshot numbers, while differentials Δy ≈ f\'(x)Δx approximate small errors and marginal economics rates.',
    definitions: [
      {
        term: 'Related Rates Chain Principle',
        symbol: String.raw`F(x(t), y(t)) = C \implies \frac{\partial F}{\partial x}\frac{dx}{dt} + \frac{\partial F}{\partial y}\frac{dy}{dt} = 0`,
        definition: 'Differentiates the static geometric relation wrt time t before substituting snapshot values.',
      },
      {
        term: 'Linear Approximation & Differential',
        symbol: String.raw`\Delta y \approx dy = f'(x) \cdot \Delta x`,
        definition: 'Estimates change in output f(x + Δx) - f(x) using the local tangent slope.',
      },
      {
        term: 'Relative & Percentage Error',
        symbol: String.raw`\frac{\Delta y}{y} \approx \frac{dy}{y}, \qquad \%\text{ error} \approx \frac{f'(x)\Delta x}{f(x)} \times 100\%`,
        definition: 'Logarithmic differentiation converts multiplicative errors into weighted sums of percentage errors.',
      },
    ],
    formulas: [
      {
        id: 'diff-rate-sphere-cone',
        title: 'Standard 3D Volume & Surface Rate Laws',
        latex: String.raw`V_{\text{sphere}} = \frac{4}{3}\pi r^3 \implies \frac{dV}{dt} = 4\pi r^2 \frac{dr}{dt} = S\frac{dr}{dt}, \qquad V_{\text{cone}} = \frac{1}{3}\pi r^2 h \implies \frac{dV}{dt} = \frac{\pi}{3}\left(2rh\frac{dr}{dt} + r^2\frac{dh}{dt}\right)`,
        meaning: 'Notice dV/dr of a sphere equals its surface area S = 4πr², and dA/dr of a circle equals circumference 2πr!',
      },
      {
        id: 'diff-rate-ladder',
        title: 'Sliding Ladder & Right-Triangle Constraint',
        latex: String.raw`x^2 + y^2 = L^2 \implies x\frac{dx}{dt} + y\frac{dy}{dt} = 0 \implies \frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}`,
        condition: String.raw`0 < x < L`,
        meaning: 'Negative sign shows top height y drops while base distance x increases.',
      },
      {
        id: 'diff-approx-sqrt',
        title: 'Tangent Linear Approximation Formula',
        latex: String.raw`f(x + \Delta x) \approx f(x) + f'(x)\Delta x`,
        meaning: 'Pick base point x as the nearest clean exact value (e.g. x = 25 for √25.3, Δx = +0.3).',
      },
    ],
    visualKey: 'related-rates-geometry-lab',
    visualCaption:
      'Simulate coupled sliding ladder velocity, expanding spherical shell dV/dt = S·(dr/dt), and conical water-tank rise rate dh/dt.',
    propertiesAndPatterns: [
      'Golden Rule of Related Rates: NEVER plug in snapshot numbers (like r = 5 or x = 3) before differentiating! Only true constants (like fixed ladder length L or fixed cone angle α) stay fixed.',
      'Conical Tank Dimension Reduction: If a cone has fixed semi-vertical angle α (or fixed R/H ratio), ALWAYS eliminate r = h tan α (or h = r cot α) BEFORE differentiating V = (1/3)πr²h.',
      'Sign Convention: "Decreasing at 3 cm/s" means the derivative is NEGATIVE (-3 cm/s). Always attach exact units (cm²/s, cm³/s, rad/s).',
      'Shadow Problems: Person of height h walking away from lamppost of height H at speed v: use similar triangles (s / (x + s)) = h / H. Tip of shadow moves at d(x+s)/dt, while shadow length grows at ds/dt!',
    ],
    shortcuts: [
      {
        title: 'Log-Error Power Multiplier',
        technique:
          'For Q = k · xᵃ yᵇ / zᶜ, percentage error in Q is immediately a(%Δx) + b(%Δy) - c(%Δz) (or sum of magnitudes for max error).',
        latex: String.raw`V = \frac{4}{3}\pi r^3 \implies \frac{\Delta V}{V} \approx 3\frac{\Delta r}{r}`,
      },
      {
        title: 'Shadow Tip Speed Ratio',
        technique:
          'Lamppost height H, person height h, walking speed v: shadow length rate ds/dt = [h/(H-h)]v; shadow tip speed = [H/(H-h)]v.',
      },
    ],
    microExamples: [
      {
        prompt: 'A 5 m ladder leans against a wall. Its base is pulled away at 0.8 m/s. How fast is the top sliding down when base is 3 m from the wall?',
        steps: [
          'Relate x and y: x² + y² = 5² = 25.',
          'Differentiate wrt t: 2x(dx/dt) + 2y(dy/dt) = 0 ⇒ dy/dt = -(x/y)(dx/dt).',
          'At x = 3 m, y = √(25 - 9) = 4 m. Plug in dx/dt = 0.8 m/s:',
          'dy/dt = -(3/4)(0.8) = -0.6 m/s (sliding down at 0.6 m/s).',
        ],
        takeaway: 'Notice the base speed 0.8 and top speed 0.6 swap roles when x = 4, y = 3.',
      },
      {
        prompt: 'Use differentials to approximate √25.3.',
        steps: [
          'Take f(x) = √x with x = 25 and Δx = 0.3.',
          'f\'(x) = 1/(2√x) ⇒ f\'(25) = 1/10 = 0.1.',
          '√25.3 ≈ f(25) + f\'(25)Δx = 5 + (0.1)(0.3) = 5.03.',
        ],
        takeaway: 'True value is 5.02991..., confirming tangent approximation accuracy to 4 decimal places.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m09-early-sub',
        trap: 'Substituting instantaneous values (like x = 3 or h = 4) BEFORE differentiating wrt t.',
        whyWrong: 'Substituting numbers turns variables into constants whose derivative becomes 0!',
        correction: 'Differentiate the general algebraic equation first; substitute snapshot values ONLY at the last step.',
      },
      {
        id: 'diff-trap-m09-shadow-tip',
        trap: 'Confusing rate of growth of shadow length (ds/dt) with speed of the tip of the shadow (d(x+s)/dt).',
        whyWrong: 'As the person walks away at dx/dt, the shadow tip moves faster because BOTH the person and the shadow length advance.',
        correction: 'Read carefully whether the problem asks for shadow length rate (ds/dt) or shadow tip velocity (dx/dt + ds/dt).',
      },
    ],
    rapidRecall: [
      'ALWAYS differentiate geometric relations BEFORE substituting snapshot numbers',
      'Decreasing quantity ⇒ negative time derivative (watch signs!)',
      'Cone tanks: eliminate r via r/h = R/H before differentiating V = (1/3)πr²h',
      'Sphere dV/dt = 4πr²(dr/dt) = S(dr/dt); Circle dA/dt = 2πr(dr/dt) = C(dr/dt)',
      'Percentage error in xⁿ is n · (% error in x); Δy ≈ f\'(x)Δx',
    ],
  },

  // ── Module 10: Rolle's Theorem, Lagrange's MVT & Cauchy's MVT ────────────
  {
    id: 'diff-mod-10',
    number: 10,
    title: "Rolle's Theorem, Lagrange's MVT & Differential Inequalities",
    shortTitle: "Rolle's & MVT",
    priority: 'Very High',
    category: 'Part B · Fundamental Theorems',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Rolle\'s Theorem and Lagrange\'s Mean Value Theorem (LMVT) bridge local derivatives to global behavior on [a, b]. Rolle guarantees a horizontal tangent f\'(c) = 0 whenever f(a) = f(b), proving root-separation bounds for polynomials and transcendental equations, while LMVT guarantees a tangent parallel to the secant chord, proving monotonicity and famous inequalities.',
    definitions: [
      {
        term: "Rolle's Theorem Hypotheses & Conclusion",
        symbol: String.raw`f \in C[a, b], \; f \in D(a, b), \; f(a) = f(b) \implies \exists c \in (a, b) : f'(c) = 0`,
        definition: 'Between any two equal heights of a smooth continuous curve lies at least one horizontal tangent.',
      },
      {
        term: "Lagrange's Mean Value Theorem (LMVT)",
        symbol: String.raw`f \in C[a, b], \; f \in D(a, b) \implies \exists c \in (a, b) : f'(c) = \frac{f(b) - f(a)}{b - a}`,
        definition: 'At some interior point c, instantaneous rate f\'(c) matches average rate over [a, b].',
      },
      {
        term: "Cauchy's Mean Value Theorem (Extended MVT)",
        symbol: String.raw`\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)} \quad (g'(x) \neq 0 \text{ on } (a, b))`,
        definition: 'Parametric generalization of LMVT comparing rates of two functions f and g at the SAME point c ∈ (a, b).',
      },
    ],
    formulas: [
      {
        id: 'diff-mvt-zero-deriv',
        title: 'Zero-Derivative & Constant Difference Corollaries',
        latex: String.raw`f'(x) = 0 \;\forall x \in (a,b) \implies f(x) = C; \qquad f'(x) = g'(x) \implies f(x) = g(x) + C`,
        condition: String.raw`(a, b) \text{ is a single connected interval}`,
        meaning: 'Proved directly by applying LMVT on arbitrary subintervals [x₁, x₂].',
        commonMistake: 'Applying this across disconnected domains (e.g. sgn(x) has derivative 0 on ℝ\\{0} yet is NOT a single constant!).',
      },
      {
        id: 'diff-mvt-ineq',
        title: 'Standard MVT Differential Inequalities',
        latex: String.raw`m \le f'(x) \le M \text{ on } (a,b) \implies m(b - a) \le f(b) - f(a) \le M(b - a)`,
        meaning: 'Used in IISER IAT to bound f(b) given f(a) and bounds on f\'(x).',
      },
      {
        id: 'diff-rolle-roots',
        title: 'Root-Counting Theorem via Rolle',
        latex: String.raw`\text{Between any 2 real roots of } f(x)=0 \text{ lies at least 1 root of } f'(x)=0`,
        condition: String.raw`f \text{ differentiable everywhere}`,
        meaning: 'Contrapositive: If f\'(x) = 0 has at most k roots, then f(x) = 0 has at most k + 1 real roots!',
      },
    ],
    visualKey: 'secant-tangent-limit-lab',
    visualCaption:
      'LMVT Chord Lab: Drag test point c along the cubic until the amber tangent matches the cyan secant chord AB, or click Snap to Exact LMVT Point.',
    propertiesAndPatterns: [
      'All three hypotheses of Rolle (continuous on closed [a, b], differentiable on open (a, b), AND f(a) = f(b)) are MANDATORY. Note endpoints a, b do NOT need differentiability — only continuity at endpoints!',
      'LMVT for Quadratics: For ANY quadratic polynomial f(x) = Ax² + Bx + C on [a, b], the LMVT point c is ALWAYS the exact midpoint c = (a + b)/2!',
      'Constructing Auxiliary Rolle Functions: To prove an equation like a₀ + a₁/2 + a₂/3 = 0 has a root in (0, 1), integrate the expression to build F(x) = a₀x + a₁x²/2 + a₂x³/3 and verify F(0) = F(1)!',
      'To prove expressions like c·f(c) or f\'(c) + k f(c) = 0: inspect the integrating factor e^{kx} f(x) or x f(x) and apply Rolle\'s theorem to that product!',
    ],
    shortcuts: [
      {
        title: 'Quadratic LMVT Midpoint Shortcut',
        technique: 'For any parabola f(x) = Ax² + Bx + C on [a, b], skip calculus completely: c = (a + b)/2.',
        latex: String.raw`f(x) = Ax^2 + Bx + C \text{ on } [a, b] \implies c = \frac{a + b}{2}`,
      },
      {
        title: 'Exponential & Product Auxiliary Rolle Pattern',
        technique:
          'Target equation k f(c) + f\'(c) = 0 ⇒ apply Rolle to g(x) = e^{kx} f(x). Target equation c f\'(c) + n f(c) = 0 ⇒ apply Rolle to g(x) = xⁿ f(x).',
        latex: String.raw`\frac{d}{dx}[e^{kx}f(x)] = e^{kx}[f'(x) + kf(x)]`,
      },
    ],
    microExamples: [
      {
        prompt: 'Prove that the equation x⁵ + x³ + 2x - 5 = 0 has exactly one real root.',
        steps: [
          'Existence (IVT): Let f(x) = x⁵ + x³ + 2x - 5. Note f(1) = -1 < 0 and f(2) = 39 > 0; by continuity, at least one root lies in (1, 2).',
          'Uniqueness (Rolle): Suppose f had ≥ 2 real roots r₁ < r₂. By Rolle, f\'(c) = 0 for some c ∈ (r₁, r₂).',
          'Compute f\'(x) = 5x⁴ + 3x² + 2 ≥ 2 > 0 for all x ∈ ℝ — never zero!',
          'Contradiction ⇒ f(x) = 0 has at most 1, hence EXACTLY ONE real root.',
        ],
        takeaway: 'IVT proves AT LEAST 1 root; Rolle\'s Theorem proves AT MOST 1 root.',
      },
      {
        prompt: 'Given f(1) = 3 and f\'(x) ≤ 4 for all x ∈ [1, 5], find the maximum possible value of f(5).',
        steps: [
          'Assuming f is continuous on [1, 5] and differentiable on (1, 5), LMVT gives [f(5) - f(1)] / (5 - 1) = f\'(c) ≤ 4.',
          'Substitute f(1) = 3: [f(5) - 3] / 4 ≤ 4 ⇒ f(5) - 3 ≤ 16 ⇒ f(5) ≤ 19.',
        ],
        takeaway: 'LMVT turns derivative bounds directly into sharp endpoint value bounds.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m10-corner',
        trap: 'Applying Rolle\'s Theorem to f(x) = |x| or f(x) = 1 - x^(2/3) on [-1, 1] because f(-1) = f(1).',
        whyWrong: 'Both curves have a sharp corner / cusp at x = 0 ∈ (-1, 1), violating differentiability on the open interval (-1, 1).',
        correction: 'Always check BOTH continuity on [a, b] AND differentiability at EVERY point of (a, b).',
      },
      {
        id: 'diff-trap-m10-cauchy-independent',
        trap: 'Applying LMVT separately to f and g and claiming f\'(c₁)/g\'(c₂) gives the same c.',
        whyWrong: 'Independent LMVT applications give DIFFERENT interior points c₁ ≠ c₂! Only Cauchy MVT guarantees a SINGLE shared c ∈ (a, b).',
        correction: 'Use Cauchy MVT directly for ratios [f(b)-f(a)]/[g(b)-g(a)] = f\'(c)/g\'(c) (ensuring g\'(x) ≠ 0 on (a,b)).',
      },
    ],
    rapidRecall: [
      'Rolle: C[a,b] + D(a,b) + f(a)=f(b) ⇒ ∃c ∈ (a,b) with f\'(c) = 0',
      'LMVT: C[a,b] + D(a,b) ⇒ ∃c ∈ (a,b) with f\'(c) = [f(b) - f(a)]/(b - a)',
      'For any quadratic on [a, b], LMVT point c = (a + b)/2 (exact midpoint)',
      'IVT (≥ 1 root) + Rolle/monotonicity (≤ 1 root) = UNIQUE root proof',
      'm ≤ f\'(x) ≤ M ⇒ m(b - a) ≤ f(b) - f(a) ≤ M(b - a)',
    ],
  },

  // ── Module 11: Increasing, Decreasing Functions & Monotonicity ───────────
  {
    id: 'diff-mod-11',
    number: 11,
    title: 'Increasing, Decreasing Functions & Monotonicity Sign Charts',
    shortTitle: 'Monotonicity',
    priority: 'Very High',
    category: 'Part B · Applications of Derivatives',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Via LMVT, the sign of f\'(x) over an interval directly governs monotonicity: f\'(x) > 0 guarantees strict increase, f\'(x) < 0 guarantees strict decrease, and f\'(x) ≥ 0 with ONLY isolated zeros (like x³ at 0 or x + sin x at π) STILL yields strict increase! Never merge monotonicity intervals across domain gaps or asymptotes.',
    definitions: [
      {
        term: 'Strictly Increasing vs Increasing (Non-Decreasing)',
        symbol: String.raw`x_1 < x_2 \implies f(x_1) < f(x_2) \;\; (\text{vs } \le)`,
        definition: 'Strict monotonicity forbids flat horizontal segments; non-decreasing permits flat plateaus.',
      },
      {
        term: 'Isolated-Zero Strict Monotonicity Theorem',
        symbol: String.raw`f'(x) \ge 0 \text{ on } I \text{ and } \{x : f'(x)=0\} \text{ has no subinterval} \implies f \text{ strictly increasing on } I`,
        definition:
          'Allows f\'(x) = 0 at discrete isolated points (like x = 0 for f(x) = x³) without breaking strict increase.',
      },
    ],
    formulas: [
      {
        id: 'diff-mono-sign',
        title: 'First-Derivative Monotonicity Criteria',
        latex: String.raw`f'(x) > 0 \;\forall x \in (a,b) \implies f \text{ strictly } \nearrow \text{ on } [a,b]; \qquad f'(x) < 0 \;\forall x \in (a,b) \implies f \text{ strictly } \searrow \text{ on } [a,b]`,
        condition: String.raw`f \text{ continuous on } [a,b], \text{ diff on } (a,b)`,
        meaning: 'Monotonicity extends smoothly to closed interval endpoints whenever f is continuous there.',
      },
      {
        id: 'diff-mono-cubic-param',
        title: 'All-ℝ Strict Monotonicity Condition for Cubic',
        latex: String.raw`f(x) = ax^3 + bx^2 + cx + d \; (a > 0) \text{ is strictly } \nearrow \text{ on } \mathbb{R} \iff \Delta_{f'} = 4b^2 - 12ac \le 0 \iff b^2 \le 3ac`,
        meaning: 'Allows discriminant = 0 (double root in f\'(x), i.e., isolated stationary inflection)!',
        commonMistake: 'Requiring b² < 3ac strictly and forgetting equality b² = 3ac still makes the cubic strictly increasing!',
      },
      {
        id: 'diff-mono-epi',
        title: 'Transcendental Monotonicity Comparison e^π vs π^e',
        latex: String.raw`g(x) = \frac{\ln x}{x} \text{ strictly } \searrow \text{ on } (e, \infty) \implies \frac{\ln \pi}{\pi} < \frac{\ln e}{e} \implies e^\pi > \pi^e`,
        meaning: 'Landmark IISER IAT inequality proved by locating the sign switch of g\'(x) = (1 - ln x)/x² at x = e.',
      },
    ],
    visualKey: 'monotonicity-sign-chart-lab',
    visualCaption:
      'Vary parameter a in f(x) = x³ - ax to watch f\'(x) sign chart flip, test the isolated-zero trap (a = 0), and verify the -1/x domain gap warning.',
    propertiesAndPatterns: [
      'Wavy-Curve Sign Chart Protocol: Factor f\'(x) completely into linear/quadratic factors over its natural domain, plot ALL roots AND domain exclusions (vertical asymptotes/holes) on the number line, and track signs across every factor with even-multiplicity sign-preservation.',
      'Composition Monotonicity Rule: Increasing(Increasing) = Increasing; Decreasing(Decreasing) = Increasing; Increasing(Decreasing) = Decreasing (like multiplying signs + and -!).',
      'Proving Classic Inequalities via Auxiliary g(x): To prove sin x < x for x > 0, set g(x) = x - sin x: g(0) = 0 and g\'(x) = 1 - cos x ≥ 0 (isolated zeros at 2kπ) ⇒ g(x) > 0 for all x > 0.',
      'Note: If f is strictly monotonic AND differentiable, its inverse f⁻¹ is also strictly monotonic with the SAME monotonicity direction.',
    ],
    comparisonTables: [
      {
        title: 'Canonical Inequalities Proved by Derivative Sign on (0, ∞) or (0, π/2)',
        headers: ['Inequality', 'Auxiliary Function g(x)', "g'(x) Sign", 'Domain'],
        rows: [
          {
            cells: ['\\sin x < x', 'x - \\sin x', '1 - \\cos x \\ge 0', 'x > 0'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['\\tan x > x', '\\tan x - x', '\\sec^2 x - 1 = \\tan^2 x > 0', 'x \\in (0, \\pi/2)'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['e^x > 1 + x', 'e^x - 1 - x', 'e^x - 1 > 0', 'x > 0'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['\\ln(1 + x) < x', 'x - \\ln(1 + x)', '1 - \\frac{1}{1+x} = \\frac{x}{1+x} > 0', 'x > 0'],
            isLatexCell: [true, true, true, true],
          },
          {
            cells: ['\\frac{\\sin x}{x} \\text{ decreases}', '\\frac{x\\cos x - \\sin x}{x^2}', '\\cos x (x - \\tan x) < 0', 'x \\in (0, \\pi/2)'],
            isLatexCell: [true, true, true, true],
          },
        ],
      },
    ],
    shortcuts: [
      {
        title: 'Fast Cubic Monotonicity Parameter Check',
        technique:
          'When asked for values of k making f(x) = ax³ + bx² + cx + d strictly increasing on all of ℝ (with a > 0): simply set discriminant of f\'(x) ≤ 0, i.e. b² ≤ 3ac.',
        latex: String.raw`ax^3 + bx^2 + cx + d \text{ strictly }\nearrow \text{ on }\mathbb{R}\; (a>0) \iff b^2 \le 3ac`,
      },
      {
        title: 'Sign-Multiplication for Composites',
        technique: 'Multiply monotonicity signs (+ for increasing, - for decreasing): (f ∘ g) increases iff f and g have the SAME monotonicity direction.',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the intervals where f(x) = x⁴/4 - x³/3 - 3x² + 5 increases or decreases.',
        steps: [
          'Differentiate and factor: f\'(x) = x³ - x² - 6x = x(x² - x - 6) = x(x - 3)(x + 2).',
          'Critical roots in order: -2, 0, 3 (all simple odd multiplicity).',
          'Sign of f\'(x) from right to left: + on (3, ∞), - on (0, 3), + on (-2, 0), - on (-∞, -2).',
          'Strictly increasing on [-2, 0] and [3, ∞); strictly decreasing on (-∞, -2] and [0, 3].',
        ],
        takeaway: 'Never combine disjoint intervals using ∪ — write "on (-∞, -2] and [0, 3]" separately.',
      },
      {
        prompt: 'Find all k ∈ ℝ such that f(x) = x³ + kx² + 3x + 7 is strictly increasing on ℝ.',
        steps: [
          'Compute f\'(x) = 3x² + 2kx + 3.',
          'Since leading coefficient 3 > 0, we need f\'(x) ≥ 0 for all x ∈ ℝ with at most isolated roots.',
          'Set discriminant Δ ≤ 0: (2k)² - 4(3)(3) ≤ 0 ⇒ 4k² ≤ 36 ⇒ k² ≤ 9 ⇒ k ∈ [-3, 3].',
        ],
        takeaway: 'Inclusive bounds [-3, 3] work because at k = ±3, f\'(x) = 3(x ± 1)² vanishes at only ONE isolated point.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m11-union',
        trap: 'Joining separate increasing intervals with set union ∪, e.g. claiming f(x) = -1/x is increasing on (-∞, 0) ∪ (0, ∞).',
        whyWrong: 'Here f(-1) = +1 > f(1) = -1 despite -1 < 1! Monotonicity fails across the vertical asymptote at 0.',
        correction: 'State "strictly increasing on (-∞, 0) and strictly increasing on (0, ∞)" separately; never unite across discontinuities.',
        latex: String.raw`f(x) = -\frac{1}{x}: \; f'(x) = \frac{1}{x^2} > 0, \text{ yet } f(-1)=1 > f(1)=-1`,
      },
      {
        id: 'diff-trap-m11-x3',
        trap: 'Claiming f(x) = x³ is NOT strictly increasing on ℝ because f\'(0) = 0.',
        whyWrong: 'Strict increase on ℝ requires x₁ < x₂ ⇒ x₁³ < x₂³, which holds everywhere. Isolated derivative zeros do NOT violate strict monotonicity.',
        correction: 'Use strict inequality b² ≤ 3ac (not b² < 3ac) when checking if a polynomial is strictly monotonic on ℝ.',
      },
    ],
    rapidRecall: [
      'f\'(x) ≥ 0 with ONLY isolated zeros ⇒ f is STILL strictly increasing!',
      'Cubic ax³+bx²+cx+d (a>0) strictly increasing on ℝ ⇔ b² ≤ 3ac',
      'NEVER join disconnected monotonicity intervals with ∪ across asymptotes (e.g. -1/x)',
      '(ln x)/x peaks at x = e ⇒ e^π > π^e (and eˣ > x^e for x > 0, x ≠ e)',
      'sin x < x < tan x on (0, π/2); eˣ > 1 + x for all x ≠ 0',
    ],
  },

  // ── Module 12: Equations & Geometry of Tangents & Normals ────────────────
  {
    id: 'diff-mod-12',
    number: 12,
    title: 'Equations and Geometry of Tangents, Normals & Curve Angles',
    shortTitle: 'Tangents & Normals',
    priority: 'Very High',
    category: 'Part B · Curve Geometry',
    estimatedMinutes: 13,
    conceptSnapshot:
      'At any differentiable point P(x₀, y₀), the tangent line has slope m = f\'(x₀) and the perpendicular normal has slope -1/m (handling m = 0 and vertical tangents cleanly via direction vectors). Mastering external-point tangency parameter equations, subtangent/subnormal lengths, and curve intersection angles solves high-weightage IISER IAT geometry questions.',
    definitions: [
      {
        term: 'Point-Slope Tangent & Normal Lines',
        symbol: String.raw`y - y_0 = m(x - x_0), \qquad y - y_0 = -\frac{1}{m}(x - x_0)`,
        definition: 'Lines passing through curve contact point P(x₀, y₀) along slope m = f\'(x₀) and perpendicular -1/m.',
        condition: String.raw`m \neq 0 \text{ finite (if } m=0: \text{ tangent } y=y_0, \text{ normal } x=x_0\text{)}`,
      },
      {
        term: 'Angle of Intersection Between Two Curves',
        symbol: String.raw`\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|`,
        definition: 'Acute angle between tangent lines at a common intersection point P(x₀, y₀).',
        condition: String.raw`1 + m_1 m_2 \neq 0 \text{ (if } m_1 m_2 = -1 \implies \theta = 90^\circ \text{ orthogonal)}`,
      },
      {
        term: 'Subtangent & Subnormal',
        symbol: String.raw`ST = \left|\frac{y_0}{m}\right|, \qquad SN = |y_0 \cdot m|`,
        definition: 'Projections onto the x-axis of the tangent and normal segments between P(x₀, y₀) and their x-intercepts.',
      },
    ],
    formulas: [
      {
        id: 'diff-tan-norm-lengths',
        title: 'Tangent, Normal, Subtangent & Subnormal Lengths',
        latex: String.raw`ST = \left|\frac{y_0}{m}\right|, \quad SN = |y_0 m|, \quad PT = \left|\frac{y_0}{m}\right|\sqrt{1+m^2}, \quad PN = |y_0|\sqrt{1+m^2}`,
        condition: String.raw`m = f'(x_0) \neq 0`,
        meaning: 'Notice ST · SN = y₀² always, and SN / ST = m²!',
        commonMistake: 'Swapping ST = |y₀/m| and SN = |y₀·m|.',
      },
      {
        id: 'diff-ortho-curves',
        title: 'Orthogonal Curves Condition',
        latex: String.raw`f(x_0) = g(x_0) \quad \text{and} \quad f'(x_0) \cdot g'(x_0) = -1`,
        meaning: 'Both curves must share the point AND have perpendicular tangents there (or horizontal + vertical).',
      },
      {
        id: 'diff-shortest-dist-normal',
        title: 'Shortest Distance Between Point/Curve & Curve (Common Normal)',
        latex: String.raw`\text{Distance from } P(h, k) \text{ to } y=f(x) \text{ is extremized when } PQ \perp \text{tangent at } Q \iff m_{PQ} \cdot f'(x_0) = -1`,
        meaning: 'Shortest distance from an external point or non-intersecting curve ALWAYS lies along a normal!',
      },
    ],
    visualKey: 'tangent-normal-geometry-lab',
    visualCaption:
      'Explore equal-aspect 1:1 tangent & normal lines, 90° orthogonality squares, horizontal tangent edge cases, and x-axis subtangent/subnormal segments.',
    propertiesAndPatterns: [
      'External Point Protocol: If asked for tangents FROM an external point (h, k) that does NOT lie on the curve, introduce unknown contact point (t, f(t)), write y - f(t) = f\'(t)(x - t), and THEN substitute (x, y) = (h, k) to solve for t.',
      'Vertical Tangent Edge Case: Even if f\'(x₀) does not exist finitely (like y = x^(1/3) at 0 or x² + y² = R² at y = 0), check if dx/dy = 0! If dx/dy = 0, the vertical tangent is x = x₀ and the normal is horizontal y = y₀.',
      'Classical Curve Invariants: Parabola y² = 4ax has CONSTANT subnormal = 2a; Exponential y = ae^(bx) has CONSTANT subtangent = 1/|b|; Rectangular hyperbola xy = c² makes triangle of CONSTANT area 2c² with coordinate axes!',
      'For confocal conics x²/a² + y²/b² = 1 and x²/A² - y²/B² = 1 with a² - b² = A² + B², the two curves intersect orthogonally everywhere!',
    ],
    shortcuts: [
      {
        title: 'T = 0 Conic Tangent Shortcut',
        technique:
          'For any second-degree conic at point (x₀, y₀) ON the curve, get the tangent equation immediately via T = 0: replace x² → x x₀, y² → y y₀, 2x → x + x₀, 2y → y + y₀, 2xy → x y₀ + y x₀.',
        latex: String.raw`\frac{x x_0}{a^2} + \frac{y y_0}{b^2} = 1, \qquad y y_0 = 2a(x + x_0)`,
      },
      {
        title: 'Common-Normal Shortest Distance Shortcut',
        technique:
          'To find minimum distance between parabola y = x² and line y = x - 2 (or point (0, c)): simply solve f\'(x₀) = slope of line (or normal passing through point), bypassing full distance-squared differentiation!',
      },
    ],
    microExamples: [
      {
        prompt: 'Find equations of all tangents to y = x² passing through the external point (1, -3).',
        steps: [
          'Check: (-3) ≠ 1², so (1, -3) is NOT on the curve!',
          'Pick arbitrary tangency point P(t, t²). Slope m = 2t ⇒ tangent: y - t² = 2t(x - t).',
          'Force tangent to pass through (1, -3): -3 - t² = 2t(1 - t) ⇒ -3 - t² = 2t - 2t².',
          'Solve t² - 2t - 3 = 0 ⇒ (t - 3)(t + 1) = 0 ⇒ t = 3 or t = -1.',
          'Tangents: at (3, 9), slope 6 ⇒ y = 6x - 9; at (-1, 1), slope -2 ⇒ y = -2x - 1.',
        ],
        takeaway: 'Always verify whether the given point lies ON the curve before using it as (x₀, y₀).',
      },
      {
        prompt: 'Find the angle of intersection between y² = 4x and x² = 4y at (4, 4).',
        steps: [
          'First curve: 2y y₁\' = 4 ⇒ m₁ = 2/y = 2/4 = 1/2.',
          'Second curve: 2x = 4 y₂\' ⇒ m₂ = x/2 = 4/2 = 2.',
          'tan θ = |(2 - 1/2) / (1 + 2·(1/2))| = |(3/2) / 2| = 3/4 ⇒ θ = tan⁻¹(3/4).',
        ],
        takeaway: 'Compute both slopes at the common intersection coordinates (4, 4) before applying tan θ.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m12-ext-point',
        trap: 'Plugging an external point (h, k) directly into m = f\'(h) as if (h, k) were on the curve.',
        whyWrong: 'f\'(h) is the slope at x = h on the curve, NOT the slope of a tangent drawn from external point (h, k)!',
        correction: 'Always test whether k = f(h) first; if not, solve for the unknown tangency point (t, f(t)).',
      },
      {
        id: 'diff-trap-m12-horiz-norm',
        trap: 'Saying the normal does not exist when tangent slope m = 0 (horizontal tangent).',
        whyWrong: 'Only the formula -1/m divides by zero; geometrically the perpendicular line to y = y₀ is simply the vertical line x = x₀!',
        correction: 'When m = 0: tangent is y = y₀ and normal is x = x₀.',
        latex: String.raw`m = 0 \implies \text{Tangent: } y = y_0, \quad \text{Normal: } x = x_0`,
      },
    ],
    rapidRecall: [
      'ALWAYS check whether given point (x₀, y₀) lies ON the curve first!',
      'Tangent m = 0 ⇒ normal is x = x₀; vertical tangent x = x₀ ⇒ normal is y = y₀',
      'Subtangent = |y₀/m| (const for e^{bx}); Subnormal = |y₀·m| (const 2a for y² = 4ax)',
      'Orthogonal curves: common point AND m₁·m₂ = -1 (or 0 & ∞)',
      'Shortest distance from external point/line to smooth curve lies along a normal',
    ],
  },

  // ── Module 13: Critical Points, FDT, SDT & Inflection Points ─────────────
  {
    id: 'diff-mod-13',
    number: 13,
    title: 'Critical Points, Local Extrema & Derivative Tests',
    shortTitle: 'Critical Pts & Tests',
    priority: 'Very High',
    category: 'Part B · Extrema & Concavity',
    estimatedMinutes: 13,
    conceptSnapshot:
      'Local extrema occur strictly at interior critical points (where f\'(c) = 0 OR f\'(c) does not exist) or domain endpoints. The First Derivative Test classifies EVERY continuous critical point—including sharp corners—via f\' sign changes, while the Second Derivative Test uses f"(c) concavity at stationary points and is INCONCLUSIVE when f"(c) = 0.',
    definitions: [
      {
        term: 'Critical Point vs Stationary Point',
        symbol: String.raw`c \in \operatorname{Dom}(f) : f'(c) = 0 \;\text{ or }\; f'(c) \text{ DNE}`,
        definition:
          'Stationary points satisfy f\'(c) = 0; critical points ALSO include singular domain points where f\'(c) fails to exist (like x = 0 for |x|).',
      },
      {
        term: "Fermat's Necessary Theorem",
        symbol: String.raw`\text{Interior local extremum at } c \text{ and } f \text{ diff at } c \implies f'(c) = 0`,
        definition: 'A smooth interior extremum must have a horizontal tangent (converse is false: x³ has f\'(0)=0!).',
      },
      {
        term: 'Point of Inflection',
        symbol: String.raw`f''(x) \text{ changes sign across } c \text{ (while } f \text{ has tangent at } c\text{)}`,
        definition: 'Point where curve switches concavity from upward to downward or vice-versa.',
      },
    ],
    formulas: [
      {
        id: 'diff-fdt',
        title: 'First Derivative Test (Universal for Continuous Crit Points)',
        latex: String.raw`f' \text{ shifts across } c: \begin{cases} + \to - & \implies \text{Local Maximum at } c \\ - \to + & \implies \text{Local Minimum at } c \\ + \to + \text{ or } - \to - & \implies \text{NO Extremum (Inflection if smooth)} \end{cases}`,
        condition: String.raw`f \text{ continuous at } c`,
        meaning: 'Works equally well at smooth points AND corners/cusps like |x| or x^(2/3)!',
      },
      {
        id: 'diff-sdt',
        title: 'Second Derivative Test (Stationary Points Only)',
        latex: String.raw`f'(c) = 0 \implies \begin{cases} f''(c) < 0 & \implies \text{Local Maximum (Cap)} \\ f''(c) > 0 & \implies \text{Local Minimum (Cup)} \\ f''(c) = 0 & \implies \text{INCONCLUSIVE (use FDT or higher derivs!)} \end{cases}`,
        meaning: 'Fast curvature check, but strictly silent whenever f"(c) = 0.',
        commonMistake: 'Declaring f"(c) = 0 implies an inflection point (fails for x⁴ and -x⁴!).',
      },
      {
        id: 'diff-higher-test',
        title: 'Higher-Order Derivative Test (Taylor Classification)',
        latex: String.raw`f'(c)=\dots=f^{(n-1)}(c)=0, \; f^{(n)}(c) \neq 0 \implies \begin{cases} n \text{ even, } f^{(n)}(c) > 0 & \implies \text{Local Min} \\ n \text{ even, } f^{(n)}(c) < 0 & \implies \text{Local Max} \\ n \text{ odd} & \implies \text{Inflection Point (no extremum)} \end{cases}`,
        meaning: 'Resolves f"(c) = 0 in 2 seconds for polynomials & smooth Taylor series!',
      },
    ],
    visualKey: 'extrema-tests-optimization-lab',
    visualCaption:
      'Test FDT vs SDT across x⁴, -x⁴, x³, |x|, and x³ - 3x to see why f"(0) = 0 fails SDT while FDT sign transitions stay exact.',
    propertiesAndPatterns: [
      'A local minimum CAN exceed a local maximum! (Example: f(x) = x + 1/x has local max f(-1) = -2 and local min f(1) = +2.) "Local" compares strictly against an immediate open neighborhood.',
      'Isolated-point definition subtlety: A constant function has EVERY point as both a local max and a local min (non-strict ≤ / ≥).',
      'Always verify candidate critical points are INSIDE the original domain of f! (A root of f\'(x) outside Dom(f) or at a vertical asymptote is NOT a critical point.)',
      'Discontinuous Extrema Trap: If f has a jump or removable hole at c, FDT fails! Always inspect f(c) vs neighboring values directly (e.g. f(0) = 10 while f(x) = x² for x ≠ 0 has a strict local maximum at x = 0!).',
    ],
    shortcuts: [
      {
        title: 'n-th Derivative Parity Rule for f"(c) = 0',
        technique:
          'When f\'(c) = f"(c) = 0 for a smooth function, keep differentiating until the FIRST non-zero derivative f^(n)(c) ≠ 0: even n gives an extremum (min if +, max if -); odd n gives an inflection point!',
        latex: String.raw`f(x) = (x - 2)^5 \implies n = 5 \text{ (odd)} \implies \text{Inflection at } x = 2`,
      },
      {
        title: 'Cubic Symmetry Center Shortcut',
        technique:
          'Every cubic ax³ + bx² + cx + d has a unique inflection point at x = -b/(3a), which is ALSO the exact midpoint of its local max and local min (if they exist)!',
      },
    ],
    microExamples: [
      {
        prompt: 'Classify all critical points of f(x) = (x - 1)² (x + 2)³.',
        steps: [
          'Product rule: f\'(x) = 2(x - 1)(x + 2)³ + 3(x - 1)²(x + 2)² = (x - 1)(x + 2)² [2(x + 2) + 3(x - 1)].',
          'Simplify bracket: 2x + 4 + 3x - 3 = 5x + 1 ⇒ f\'(x) = (x - 1)(x + 2)²(5x + 1).',
          'Roots: x = -2 (even mult 2 ⇒ NO sign change), x = -1/5 (mult 1), x = 1 (mult 1).',
          'Sign of f\' across (-∞, -2, -1/5, 1, ∞): + | + | - | +.',
          'x = -2: + → + (inflection, no extremum); x = -1/5: + → - (Local Max); x = 1: - → + (Local Min).',
        ],
        takeaway: 'Even-multiplicity factors in f\'(x) preserve sign across the root, creating inflections rather than extrema.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m13-f2-zero',
        trap: 'Concluding f"(c) = 0 implies x = c is an inflection point or not an extremum.',
        whyWrong: 'Both x⁴ (local min) and -x⁴ (local max) satisfy f\'(0) = f"(0) = 0!',
        correction: 'Use First Derivative Test or find the first non-zero higher derivative f^(n)(c).',
        latex: String.raw`f(x) = x^4 \implies f'(0)=f''(0)=0, \text{ yet } x=0 \text{ is Global Minimum}`,
      },
      {
        id: 'diff-trap-m13-nondiff',
        trap: 'Ignoring points where f\'(x) is undefined when searching for extrema.',
        whyWrong: 'Sharp corners and cusps like f(x) = |x - 3| or x^(2/3) achieve minima/maxima precisely where f\' fails to exist.',
        correction: 'Always include BOTH f\'(x) = 0 AND f\'(x) DNE (inside Dom(f)) as critical points.',
      },
    ],
    rapidRecall: [
      'Critical points: points IN Dom(f) where f\'(c) = 0 OR f\'(c) DNE',
      'FDT works at ALL continuous critical points (even corners like |x|!)',
      'SDT: f\'(c)=0 & f"(c)<0 ⇒ Max; f"(c)>0 ⇒ Min; f"(c)=0 ⇒ INCONCLUSIVE',
      'Higher-Order Test: first nonzero f^(n)(c) — even n ⇒ extremum, odd n ⇒ inflection',
      'Local Min can be larger than Local Max (e.g. x + 1/x: min +2 > max -2)',
    ],
  },

  // ── Module 14: Absolute Extrema (EVT) & Mathematical Optimization ────────
  {
    id: 'diff-mod-14',
    number: 14,
    title: 'Absolute Extrema and Mathematical Optimization',
    shortTitle: 'Optimization & EVT',
    priority: 'Very High',
    category: 'Part B · Optimization',
    estimatedMinutes: 14,
    conceptSnapshot:
      'On a compact interval [a, b], Weierstrass\'s Extreme Value Theorem guarantees a continuous function attains both an absolute maximum and an absolute minimum among endpoints and interior critical points. On open or unbounded domains, global extrema are verified by the single-critical-point sign theorem, powering classic IISER IAT geometric optimization problems.',
    definitions: [
      {
        term: 'Weierstrass Extreme Value Theorem (EVT)',
        symbol: String.raw`f \in C[a, b] \implies \exists x_{\min}, x_{\max} \in [a, b]`,
        definition: 'Continuous function on a closed, bounded interval ALWAYS attains both its global minimum and maximum.',
        condition: String.raw`[a, b] \text{ closed and bounded, } f \text{ continuous everywhere on } [a, b]`,
      },
      {
        term: 'Single-Critical-Point Global Theorem (Open Intervals)',
        symbol: String.raw`\text{Unique crit pt } c \in I \text{ is a local min (or } f'' > 0 \text{ on } I\text{)} \implies c \text{ is Global Min on } I`,
        definition: 'On an open interval (like (0, ∞)), a solitary local minimum with no other critical points MUST be the absolute minimum.',
      },
    ],
    formulas: [
      {
        id: 'diff-evt-algo',
        title: 'Closed-Interval Absolute Extrema Algorithm',
        latex: String.raw`\max_{[a,b]} f = \max\{ f(a), \; f(b), \; f(c_1), \dots, f(c_k) \}`,
        condition: String.raw`c_i \in (a, b) \text{ are all critical points where } f'(c_i)=0 \text{ or DNE}`,
        meaning: 'Compare y-values ONLY — no Second Derivative Test needed on [a, b]!',
        commonMistake: 'Forgetting to evaluate f at the endpoints a and b, or keeping a critical point outside [a, b].',
      },
      {
        id: 'diff-opt-box',
        title: 'Open-Box Cutout Max Volume (Square Sheet Side L)',
        latex: String.raw`V(x) = x(L - 2x)^2 \;\; \left(0 < x < \frac{L}{2}\right) \implies x_{\text{opt}} = \frac{L}{6}, \quad V_{\max} = \frac{2L^3}{27}`,
        meaning: 'Notice x = L/2 makes V = 0 (degenerate flat fold), leaving x = L/6 as the unique interior maximum.',
      },
      {
        id: 'diff-opt-cyl',
        title: 'Minimum Surface Area Closed Cylinder (Fixed Volume V₀)',
        latex: String.raw`S(r) = 2\pi r^2 + \frac{2V_0}{r} \implies \text{Min } S \text{ when } h = 2r \text{ (Square Profile)}`,
        meaning: 'For an OPEN-top cylinder of fixed volume, minimum surface area occurs at h = r instead!',
      },
      {
        id: 'diff-opt-rect',
        title: 'Fixed-Perimeter / Fixed-Area Rectangle Symmetry',
        latex: String.raw`\text{Fixed } P \implies \text{Max Area } A_{\max} = \frac{P^2}{16} \text{ (Square } \frac{P}{4} \times \frac{P}{4}\text{)}; \quad \text{Max Rect in Circle } R \implies \text{Square } \sqrt{2}R \times \sqrt{2}R`,
        meaning: 'Symmetric configurations optimize symmetric geometric constraints.',
      },
    ],
    visualKey: 'extrema-tests-optimization-lab',
    visualCaption:
      'Switch between Closed-Interval EVT (endpoint vs interior candidates) and Open-Box Cutout V(x) peaking at x = L/6.',
    propertiesAndPatterns: [
      '5-Step Optimization Blueprint: (1) Draw diagram & assign variables; (2) Write objective Q; (3) Eliminate extra variables via constraint equation; (4) State exact physical domain (a, b) or [a, b]; (5) Find critical points inside domain and verify global max/min.',
      'Trick to Avoid Radicals in Distance Minimization: Since √D is strictly increasing for D > 0, minimizing distance D = √(...) is 100% equivalent to minimizing D²! Saves huge square-root chain rule algebra.',
      'Check Endpoint Feasibility: On open domains like (0, ∞), inspect boundary limits lim_{x→0⁺} f(x) and lim_{x→∞} f(x) to verify whether a global max/min even exists (e.g. eˣ has NO min or max on ℝ!).',
      'Cone Inscribed in Sphere of Radius R: Max cone volume has height h = 4R/3 and V_max = (8/27) V_sphere.',
    ],
    shortcuts: [
      {
        title: 'Landmark Canonical Optimization Answers (Instant Check)',
        technique:
          'Memorize classic ratios to double-check full derivations in seconds: Open square box cut = L/6; Closed cylinder min S ⇒ h = 2r; Open cylinder min S ⇒ h = r; Largest rectangle in circle ⇒ square; Max volume cone in sphere ⇒ h = 4R/3 (8/27 sphere vol); Max volume cylinder in sphere ⇒ h = 2R/√3 (1/√3 sphere vol).',
      },
      {
        title: 'AM-GM Cross-Check for Sum/Product Extrema',
        technique:
          'Before differentiating x + k/x or a² sec²θ + b² csc²θ on positive reals, apply AM ≥ GM: min(a² sec²θ + b² csc²θ) = min(a² + b² + a² tan²θ + b² cot²θ) = (a + b)² instantaneously!',
        latex: String.raw`\min_{\theta \in (0, \pi/2)} (a^2 \sec^2\theta + b^2 \csc^2\theta) = (a + b)^2`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the absolute maximum and minimum of f(x) = x³ - 3x + 1 on [0, 2].',
        steps: [
          'f is a polynomial, hence continuous on [0, 2] (EVT guarantees both global extrema exist).',
          'Find critical points: f\'(x) = 3x² - 3 = 0 ⇒ x = ±1.',
          'Filter to open interval (0, 2): keep x = 1, DISCARD x = -1!',
          'Evaluate candidates: f(0) = 1, f(1) = 1 - 3 + 1 = -1, f(2) = 8 - 6 + 1 = 3.',
          'Absolute Minimum = -1 (at x = 1); Absolute Maximum = 3 (at endpoint x = 2).',
        ],
        takeaway: 'Notice the global maximum occurs at endpoint x = 2 rather than any zero-slope point!',
      },
      {
        prompt: 'Find the point on the parabola y² = 2x closest to (1, 4).',
        steps: [
          'Parameterize curve point cleanly without square roots: P = (t²/2, t).',
          'Minimize squared distance D²(t) = (t²/2 - 1)² + (t - 4)².',
          'Differentiate: d(D²)/dt = 2(t²/2 - 1)·t + 2(t - 4) = t³ - 2t + 2t - 8 = t³ - 8 = 0.',
          'Unique real solution t = 2 ⇒ P = (2²/2, 2) = (2, 2).',
        ],
        takeaway: 'Minimizing D² instead of √D eliminates every radical and collapses d(D²)/dt to t³ - 8 = 0.',
      },
    ],
    traps: [
      {
        id: 'diff-trap-m14-drop-endpts',
        trap: 'Ignoring interval endpoints when finding absolute extrema on [a, b].',
        whyWrong: 'Absolute extrema on closed intervals often occur at endpoints where f\' ≠ 0.',
        correction: 'Always evaluate and compare f(a), f(b), AND all interior critical points c ∈ (a, b).',
      },
      {
        id: 'diff-trap-m14-open-evt',
        trap: 'Claiming every continuous function on an open interval (a, b) or unbounded domain attains a maximum and minimum.',
        whyWrong: 'Weierstrass EVT fails if the interval is open (e.g. f(x) = x on (0, 1)) or if f has a discontinuity (e.g. 1/x on [-1, 1]).',
        correction: 'Verify BOTH closed bounded interval [a, b] AND continuity across the whole interval.',
      },
    ],
    rapidRecall: [
      'EVT requires BOTH continuous function AND closed bounded [a, b]',
      'Closed [a, b] extrema: max/min of {f(a), f(b), interior critical f(c)}',
      'Discard critical points falling OUTSIDE the target interval [a, b]!',
      'Minimize D² instead of D = √(...) to eliminate square roots',
      'Open Box cut x = L/6; Closed Cylinder min S ⇒ h = 2r; Open Cylinder ⇒ h = r',
    ],
  },
];
