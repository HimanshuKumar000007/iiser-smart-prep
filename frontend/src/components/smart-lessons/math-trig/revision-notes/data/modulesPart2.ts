import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── MODULE 09 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-09',
    number: 9,
    title: 'Trigonometric Graph Transformations',
    shortTitle: 'Graph Transformations & Modulations',
    priority: 'High',
    category: 'Graphical Transformations',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Any general sinusoidal function can be expressed in the canonical form y = A sin(Bx + C) + D or y = A cos(Bx + C) + D. The parameter A controls vertical stretching/compression and determines amplitude |A|. The parameter B controls horizontal scaling and establishes the fundamental period T = 2π/|B|. The parameter C specifies the horizontal phase shift −C/B, and D shifts the wave vertically, defining the oscillating midline y = D. Applying non-linear transformations such as absolute values |f(x)| or powers f(x)² halves the fundamental period of sine and cosine.',
    definitions: [
      {
        term: 'Amplitude',
        symbol: '|A|',
        definition:
          'Half the vertical distance between the maximum and minimum values of a periodic sinusoidal wave: Amplitude = (y_max − y_min)/2 = |A|.',
        condition: 'Defined ONLY for bounded waves like sine and cosine; tangent and cotangent have no finite amplitude.',
      },
      {
        term: 'Horizontal Phase Shift',
        symbol: '-\\frac{C}{B}',
        definition:
          'The horizontal displacement of the wave relative to the origin. Writing the argument as B(x + C/B) shows that the graph shifts left if C/B > 0 and right if C/B < 0.',
      },
      {
        term: 'Oscillation Midline',
        symbol: 'y = D',
        definition:
          'The horizontal reference line halfway between the peak and trough of the wave: y = (y_max + y_min)/2 = D.',
      },
    ],
    formulas: [
      {
        id: 'canonical-sinusoid',
        title: 'Canonical Sinusoidal Wave Transformation',
        latex: 'y = A\\sin(Bx + C) + D = A\\sin\\left[B\\left(x + \\frac{C}{B}\\right)\\right] + D',
        condition: 'A \\neq 0, \\; B \\neq 0.',
        meaning: '\\text{Amplitude } = |A|, \\; \\text{Period } T = \\frac{2\\pi}{|B|}, \\; \\text{Phase Shift } = -\\frac{C}{B}, \\; \\text{Midline } y = D.',
      },
      {
        id: 'range-sinusoid',
        title: 'Range of Transformed Sinusoid',
        latex: '\\text{Range } = [D - |A|, \\; D + |A|], \\quad y_{\\text{max}} = D + |A|, \\quad y_{\\text{min}} = D - |A|',
      },
      {
        id: 'abs-power-period',
        title: 'Period of Absolute and Squared Sinusoids',
        latex: '\\text{Period of } |\\sin x|, \\; |\\cos x|, \\; \\sin^2 x, \\; \\cos^2 x = \\pi \\quad (\\text{Halved from } 2\\pi)',
        meaning: 'Reflecting negative lobes above the x-axis causes the wave pattern to repeat twice as fast.',
      },
    ],
    visualKey: 'graph-transformation-lab',
    visualCaption:
      'Transformation Studio: Interactive parameter sliders for A (amplitude), B (frequency), C (phase), and D (midline) with live wave comparisons to base sin x.',
    propertiesAndPatterns: [
      'Factor B before reading phase shift: In y = sin(2x + π), the phase shift is NOT -π. Factor out 2: sin[2(x + π/2)], revealing the true phase shift is -π/2 to the left!',
      'Period of tangent transformations: For y = A tan(Bx + C) + D, the fundamental period is π/|B|, NOT 2π/|B|.',
      'Parity of absolute value graphs: y = sin |x| is an EVEN function (symmetric across y-axis), but it is NOT periodic because the wave breaks its smooth cycle at x = 0.',
      'Linear combination period rule: If f(x) has period T₁ and g(x) has period T₂, the period of f(x) + g(x) is LCM(T₁, T₂) provided no symmetry collapses the period further.',
    ],
    shortcuts: [
      {
        title: 'Instant Amplitude & Midline Extractor',
        technique:
          'Given any sinusoidal wave with maximum M and minimum m: Midline D = (M + m)/2; Amplitude A = (M − m)/2. Function range is [m, M].',
        latex: 'D = \\frac{M + m}{2}, \\quad |A| = \\frac{M - m}{2}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the amplitude, period, phase shift, and range of y = 3 sin(2x − π/3) + 4.',
        steps: [
          'Step 1: Identify parameters: A = 3, B = 2, C = -π/3, D = 4.',
          'Step 2: Amplitude = |A| = 3.',
          'Step 3: Fundamental Period T = 2π/|B| = 2π/2 = π.',
          'Step 4: Phase Shift = -C/B = -(-π/3)/2 = +π/6 (shifts right by π/6).',
          'Step 5: Range = [D - |A|, D + |A|] = [4 - 3, 4 + 3] = [1, 7].',
        ],
        takeaway: 'Standard canonical parameters determine all geometric wave traits in seconds.',
      },
      {
        prompt: 'Determine the fundamental period of f(x) = |sin 2x| + |cos 2x|.',
        steps: [
          'Step 1: The period of |sin 2x| is π/2, and the period of |cos 2x| is π/2.',
          'Step 2: Test smaller candidate period T/2 = π/4: f(x + π/4) = |sin(2x + π/2)| + |cos(2x + π/2)| = |cos 2x| + |-sin 2x| = |cos 2x| + |sin 2x| = f(x).',
          'Step 3: Hence the fundamental period is π/4.',
        ],
        takeaway: 'Complementary interchange between sine and cosine can halve the expected LCM period.',
      },
    ],
    traps: [
      {
        id: 'trap-09-unfactored-phase',
        trap: 'Reading the phase shift of sin(3x + π) as −π.',
        whyWrong: 'The argument must be factored as 3(x + π/3) before measuring the shift of the independent variable x.',
        correction: 'Phase shift = −C/B = −π/3.',
      },
      {
        id: 'trap-09-tan-amplitude',
        trap: 'Claiming y = 4 tan(x) has an amplitude of 4.',
        whyWrong: 'Tangent values diverge to ±∞. Vertical scaling 4 stretches the curve, but amplitude is undefined.',
        correction: 'Only sinusoids (sine/cosine) possess amplitude.',
      },
    ],
    rapidRecall: [
      'y = A sin(Bx + C) + D: Amp = |A|, Period = 2π/|B|',
      'Phase shift = −C/B, Midline = D, Range = [D−|A|, D+|A|]',
      'Period of |sin x| and sin²x is π (halved)',
      'Tangent has NO amplitude; period of tan(Bx) is π/|B|',
    ],
  },

  // ── MODULE 10 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-10',
    number: 10,
    title: 'Trigonometric Equations and General Solutions',
    shortTitle: 'Equations & General Solutions',
    priority: 'Very High',
    category: 'Analytical Equations',
    estimatedMinutes: 16,
    conceptSnapshot:
      'A trigonometric equation is an equality involving trigonometric functions of an unknown variable that is satisfied only by discrete values or periodic families of values. Principal solutions are roots located within the fundamental interval [0, 2π) or (−π, π]. General solutions encompass all infinite roots across the entire real number line, expressed in terms of an arbitrary integer n ∈ ℤ. Equations with squared terms (like sin²x = sin²α) unify into a single symmetric solution family x = nπ ± α.',
    definitions: [
      {
        term: 'Principal Solution',
        definition:
          'Solutions of a trigonometric equation lying strictly within the interval [0, 2π). Every standard equation typically has one or two principal solutions.',
      },
      {
        term: 'General Solution',
        symbol: 'n \\in \\mathbb{Z}',
        definition:
          'An expression containing an arbitrary integer parameter n that generates all possible infinite real solutions of the trigonometric equation.',
      },
    ],
    formulas: [
      {
        id: 'gen-sol-sine',
        title: 'General Solution for Sine',
        latex: '\\sin x = \\sin\\alpha \\iff x = n\\pi + (-1)^n\\alpha, \\quad n \\in \\mathbb{Z}',
        condition: '\\alpha \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\text{ is the principal root; requires } |k| \\le 1.',
        meaning: 'For even n = 2m: x = 2mπ + α; For odd n = 2m+1: x = (2m+1)π − α.',
      },
      {
        id: 'gen-sol-cosine',
        title: 'General Solution for Cosine',
        latex: '\\cos x = \\cos\\alpha \\iff x = 2n\\pi \\pm \\alpha, \\quad n \\in \\mathbb{Z}',
        condition: '\\alpha \\in [0, \\pi]; \\; \\text{requires } |k| \\le 1.',
        meaning: 'Reflects the even symmetry of cosine across the x-axis.',
      },
      {
        id: 'gen-sol-tangent',
        title: 'General Solution for Tangent',
        latex: '\\tan x = \\tan\\alpha \\iff x = n\\pi + \\alpha, \\quad n \\in \\mathbb{Z}',
        condition: '\\alpha \\in \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right); \\; x, \\alpha \\neq (2k+1)\\frac{\\pi}{2}.',
        meaning: 'Repeats cleanly every π radians without sign alternation.',
      },
      {
        id: 'gen-sol-squares',
        title: 'General Solution for Squared Functions',
        latex: '\\sin^2 x = \\sin^2\\alpha, \\quad \\cos^2 x = \\cos^2\\alpha, \\quad \\tan^2 x = \\tan^2\\alpha \\iff x = n\\pi \\pm \\alpha, \\quad n \\in \\mathbb{Z}',
        meaning: 'Universal unified formula for all three squared trigonometric equations.',
      },
    ],
    visualKey: 'trig-equation-visualizer',
    visualCaption:
      'Equation Solver Lab: Visualizes graphical intersections between f(x) and horizontal line y = k, showing principal roots in [0, 2π) and general solution generation.',
    propertiesAndPatterns: [
      'Standard Zero Solutions (Special Cases):',
      '• sin x = 0 ⇔ x = nπ (multiples of π).',
      '• cos x = 0 ⇔ x = (2n + 1)π/2 (odd multiples of π/2).',
      '• tan x = 0 ⇔ x = nπ (same zeros as sine).',
      'Standard Extrema Solutions:',
      '• sin x = 1 ⇔ x = π/2 + 2nπ;  sin x = -1 ⇔ x = -π/2 + 2nπ = 3π/2 + 2nπ.',
      '• cos x = 1 ⇔ x = 2nπ;  cos x = -1 ⇔ x = (2n + 1)π.',
      'Multiple angle equations: For sin(3x) = 1/2, write the complete general solution FIRST: 3x = nπ + (-1)ⁿ(π/6), and only then divide by 3: x = nπ/3 + (-1)ⁿ(π/18).',
    ],
    shortcuts: [
      {
        title: 'Unified Squared Equation Shortcut',
        technique:
          'Whenever an equation simplifies to sin²x = k, cos²x = k, or tan²x = k: find the acute angle α such that sin²α = k. The general solution is ALWAYS x = nπ ± α. You never need to branch into positive and negative cases separately!',
        latex: '\\sin^2 x = \\frac{1}{4} = \\sin^2\\left(\\frac{\\pi}{6}\\right) \\implies x = n\\pi \\pm \\frac{\\pi}{6}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the general solution of the equation cos 2x = -1/2.',
        steps: [
          'Step 1: Find principal angle α in [0, π] where cos α = -1/2: α = 2π/3.',
          'Step 2: Apply general solution for cosine: 2x = 2nπ ± 2π/3.',
          'Step 3: Divide entire equation by 2: x = nπ ± π/3, for n ∈ ℤ.',
        ],
        takeaway: 'Always apply the general solution before dividing by the coefficient of x.',
      },
      {
        prompt: 'Find the number of solutions of 2 sin²x − 3 sin x + 1 = 0 in [0, 2π].',
        steps: [
          'Step 1: Factor as a quadratic in sin x: (2 sin x - 1)(sin x - 1) = 0.',
          'Step 2: Case 1: sin x = 1/2 ⇒ in [0, 2π], x = π/6 and x = 5π/6 (2 roots).',
          'Step 3: Case 2: sin x = 1 ⇒ in [0, 2π], x = π/2 (1 root).',
          'Step 4: Total number of distinct solutions = 2 + 1 = 3.',
        ],
        takeaway: 'Count roots independently and check for overlap at boundaries.',
      },
    ],
    traps: [
      {
        id: 'trap-10-dividing-before-gen-sol',
        trap: 'Solving cos 2x = 0 by writing x = π/4 and adding 2nπ: x = 2nπ + π/4.',
        whyWrong: 'This misses half the solutions! The period of cos 2x is π, so solutions recur twice as frequently.',
        correction: 'Set 2x = (2n + 1)π/2 ⇒ x = (2n + 1)π/4 = nπ/2 + π/4.',
      },
      {
        id: 'trap-10-canceling-zero-factor',
        trap: 'Dividing sin 2x = sin x by sin x to get 2 cos x = 1.',
        whyWrong: 'If sin x = 0, dividing by it eliminates the roots x = nπ!',
        correction: 'Bring terms to one side and factor: sin x(2 cos x - 1) = 0.',
      },
    ],
    rapidRecall: [
      'sin x = sin α ⇔ x = nπ + (−1)ⁿα',
      'cos x = cos α ⇔ x = 2nπ ± α',
      'tan x = tan α ⇔ x = nπ + α',
      'sin²x = sin²α ⇔ x = nπ ± α',
    ],
  },

  // ── MODULE 11 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-11',
    number: 11,
    title: 'Applications of Trigonometric Equations',
    shortTitle: 'Equation Solving Toolkit & Aux Form',
    priority: 'Very High',
    category: 'Analytical Equations',
    estimatedMinutes: 16,
    conceptSnapshot:
      'Solving advanced trigonometric equations requires strategic model selection: factoring, quadratic substitution, reducing to a single function via Pythagorean identities, sum-to-product transforms, or the auxiliary angle method. For the widely tested linear combination a sin x + b cos x = c, dividing by R = √(a² + b²) collapses the left side into a single phase-shifted sinusoid R sin(x + φ). Real solutions exist if and only if |c| ≤ √(a² + b²). Boundary extrema and root counting in finite intervals are standard IISER IAT favorites.',
    definitions: [
      {
        term: 'Auxiliary Angle Method',
        symbol: 'R = \\sqrt{a^2 + b^2}',
        definition:
          'A transformation converting a linear combination of sine and cosine into a single sinusoidal function: a sin x + b cos x = R sin(x + φ), where cos φ = a/R and sin φ = b/R.',
        condition: 'Real solutions for a sin x + b cos x = c exist if and only if |c| \\le \\sqrt{a^2 + b^2}.',
      },
      {
        term: 'Quadratic Form in Trigonometry',
        definition:
          'An equation of the form A f²(x) + B f(x) + C = 0. Solved via standard quadratic formula, followed by filtering roots that satisfy the real range of f(x).',
      },
    ],
    formulas: [
      {
        id: 'aux-angle-linear',
        title: 'Auxiliary Angle Transformation',
        latex: 'a\\sin x + b\\cos x = \\sqrt{a^2 + b^2}\\sin(x + \\varphi) = \\sqrt{a^2 + b^2}\\cos(x - \\psi)',
        condition: '\\tan\\varphi = \\frac{b}{a}, \\quad \\tan\\psi = \\frac{a}{b}.',
        meaning: 'Synthesizes two out-of-phase sinusoids of the same frequency into one wave.',
      },
      {
        id: 'aux-bounds',
        title: 'Bounds of a sin x + b cos x',
        latex: '-\\sqrt{a^2 + b^2} \\le a\\sin x + b\\cos x \\le \\sqrt{a^2 + b^2}',
        meaning: 'Maximum value is +√(a² + b²); Minimum value is −√(a² + b²). Range is [-R, R].',
      },
      {
        id: 'solvability-condition',
        title: 'Solvability Criterion for a sin x + b cos x = c',
        latex: '|c| \\le \\sqrt{a^2 + b^2} \\iff c^2 \\le a^2 + b^2',
        meaning: 'If c² > a² + b², the equation has exactly ZERO real solutions.',
      },
    ],
    visualKey: 'auxiliary-angle-explorer',
    visualCaption:
      'Auxiliary Phase Synthesis: Adjust coefficients a, b, and c to observe vector triangle composition, phase angle φ, and the solvability threshold |c| ≤ √(a² + b²).',
    propertiesAndPatterns: [
      'Equation Solving Decision Protocol:',
      '1. Can you factor? Bring everything to one side and seek common factors (e.g. sin 2x − cos x = 0 ⇒ cos x(2 sin x − 1) = 0).',
      '2. Can you reduce to one function? Use sin²x = 1 − cos²x or sec²x = 1 + tan²x.',
      '3. Is it linear in sin and cos? Apply the auxiliary angle method by dividing by √(a² + b²).',
      '4. Can you apply sum-to-product? If adding multiple sines/cosines, convert to products to find zeros.',
      '5. Check domain constraints! Eliminate values that make tan, cot, sec, csc undefined.',
    ],
    shortcuts: [
      {
        title: 'Instant Solvability Check',
        technique:
          'Before attempting to solve 3 sin x + 4 cos x = 6: compute R = √(3² + 4²) = 5. Since 6 > 5, declare "No Real Solutions" immediately without doing any algebra!',
        latex: 'c = 6 > \\sqrt{3^2 + 4^2} = 5 \\implies \\text{No Real Solution}',
      },
      {
        title: 'Extrema of General Linear Combinations',
        technique:
          'The maximum of a sin x + b cos x + d is d + √(a² + b²); the minimum is d − √(a² + b²).',
        latex: 'y = a\\sin x + b\\cos x + d \\implies y \\in \\left[d - \\sqrt{a^2+b^2}, \\; d + \\sqrt{a^2+b^2}\\right]',
      },
    ],
    microExamples: [
      {
        prompt: 'Solve: √3 sin x + cos x = √2.',
        steps: [
          'Step 1: Identify a = √3, b = 1. Compute R = √((√3)² + 1²) = √(3 + 1) = 2.',
          'Step 2: Divide equation by 2: (√3/2) sin x + (1/2) cos x = √2/2 = 1/√2.',
          'Step 3: Express left side as sin(x + π/6): sin x cos(π/6) + cos x sin(π/6) = sin(x + π/6) = 1/√2.',
          'Step 4: General solution: x + π/6 = nπ + (-1)ⁿ(π/4).',
          'Step 5: Isolate x: x = nπ + (-1)ⁿ(π/4) − π/6, for n ∈ ℤ.',
        ],
        takeaway: 'Dividing by R transforms the equation into a single standard elementary sine equation.',
      },
      {
        prompt: 'Find the maximum and minimum values of f(x) = 5 cos x + 12 sin x + 7.',
        steps: [
          'Step 1: Evaluate R for the trigonometric part: R = √(5² + 12²) = √(25 + 144) = √169 = 13.',
          'Step 2: The range of 5 cos x + 12 sin x is [-13, 13].',
          'Step 3: Add the constant 7: Range = [7 - 13, 7 + 13] = [-6, 20].',
          'Step 4: Maximum = 20, Minimum = -6.',
        ],
        takeaway: 'Constant offsets simply translate the auxiliary envelope vertically.',
      },
    ],
    traps: [
      {
        id: 'trap-11-c-too-large',
        trap: 'Attempting full analytical solutions when |c| > √(a² + b²).',
        whyWrong: 'The synthesized wave R sin(x + φ) can never reach a height exceeding R.',
        correction: 'Always check |c| ≤ √(a² + b²) before starting trigonometric steps.',
      },
      {
        id: 'trap-11-extraneous-squaring',
        trap: 'Squaring both sides of a sin x + b cos x = c to eliminate terms.',
        whyWrong: 'Squaring creates extraneous roots that satisfy a sin x + b cos x = −c.',
        correction: 'Always use the auxiliary angle method rather than squaring both sides.',
      },
    ],
    rapidRecall: [
      'a sin x + b cos x = R sin(x + φ), where R = √(a² + b²)',
      'Range of a sin x + b cos x is [−R, R]',
      'a sin x + b cos x = c has real solutions ⇔ c² ≤ a² + b²',
      'Never square equations when auxiliary angle method works',
    ],
  },

  // ── MODULE 12 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-12',
    number: 12,
    title: 'Inverse Trigonometric Functions',
    shortTitle: 'Inverse Trig & Principal Branches',
    priority: 'Very High',
    category: 'Inverse Trigonometry',
    estimatedMinutes: 16,
    conceptSnapshot:
      'Because all six trigonometric functions are periodic and many-to-one over their natural domains, they do not possess global inverses. To define single-valued inverse trigonometric functions, their domains must be restricted to standard intervals where the functions are strictly monotonic (bijective). The outputs of these restricted inverses constitute the Principal Value Branches. In IISER IAT and NCERT conventions, sin⁻¹x maps to [−π/2, π/2], cos⁻¹x maps to [0, π], and tan⁻¹x maps to (−π/2, π/2). Evaluating inverse compositions outside their principal ranges requires modular folding.',
    definitions: [
      {
        term: 'Inverse Trigonometric Function',
        symbol: 'f^{-1}(x)',
        definition:
          'The function that maps a real ratio x in its domain back to its unique angle θ in the designated principal value branch such that f(θ) = x.',
        condition: 'Must not be confused with the algebraic reciprocal: \\sin^{-1}x \\neq (\\sin x)^{-1} = \\csc x.',
      },
      {
        term: 'Principal Value Branch',
        definition:
          'The universally standardized range of an inverse trigonometric function that guarantees a unique, well-defined angle output for every valid input ratio.',
      },
    ],
    formulas: [
      {
        id: 'inv-branches-summary',
        title: 'NCERT Standard Principal Value Branches',
        latex: '\\begin{aligned} &\\sin^{-1}x: \\text{Domain } [-1, 1], \\quad \\text{Principal Range } \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\\\ &\\cos^{-1}x: \\text{Domain } [-1, 1], \\quad \\text{Principal Range } [0, \\pi] \\\\ &\\tan^{-1}x: \\text{Domain } \\mathbb{R}, \\quad \\text{Principal Range } \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) \\\\ &\\cot^{-1}x: \\text{Domain } \\mathbb{R}, \\quad \\text{Principal Range } (0, \\pi) \\\\ &\\sec^{-1}x: \\text{Domain } |x| \\ge 1, \\quad \\text{Principal Range } [0, \\pi] \\setminus \\left\\{\\frac{\\pi}{2}\\right\\} \\\\ &\\csc^{-1}x: \\text{Domain } |x| \\ge 1, \\quad \\text{Principal Range } \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\setminus \\{0\\} \\end{aligned}',
      },
      {
        id: 'inv-standard-vals',
        title: 'Key Principal Values',
        latex: '\\sin^{-1}\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}, \\quad \\cos^{-1}\\left(-\\frac{1}{2}\\right) = \\frac{2\\pi}{3}, \\quad \\tan^{-1}(-1) = -\\frac{\\pi}{4}, \\quad \\cot^{-1}(-\\sqrt{3}) = \\frac{5\\pi}{6}',
      },
    ],
    visualKey: 'principal-value-explorer',
    visualCaption:
      'Principal Value Resolver: Test inputs for all 6 inverse trigonometric functions, displaying domain clamping, exact radian angles, and principal branch arc visualizations.',
    propertiesAndPatterns: [
      'Self-Inversion Domain Rule:',
      '• f(f⁻¹(x)) = x is ALWAYS true for all x in the domain of f⁻¹.',
      '• BUT f⁻¹(f(θ)) = θ is true IF AND ONLY IF θ belongs to the restricted principal branch of f⁻¹!',
      'Negative Angle Branch Partition:',
      '• Group 1 (Odd Functions, output in [−π/2, π/2]): sin⁻¹(−x) = −sin⁻¹x, tan⁻¹(−x) = −tan⁻¹x, csc⁻¹(−x) = −csc⁻¹x.',
      '• Group 2 (π-shifted Functions, output in [0, π]): cos⁻¹(−x) = π − cos⁻¹x, cot⁻¹(−x) = π − cot⁻¹x, sec⁻¹(−x) = π − sec⁻¹x.',
      'Monotonicity: sin⁻¹, tan⁻¹, sec⁻¹ are strictly increasing; cos⁻¹, cot⁻¹, csc⁻¹ are strictly decreasing.',
    ],
    shortcuts: [
      {
        title: 'Folding Angles into the Principal Branch',
        technique:
          'To evaluate sin⁻¹(sin θ) when θ ∉ [−π/2, π/2]: find an angle α in [−π/2, π/2] such that sin α = sin θ. For θ in QII: α = π − θ; in QIII: α = π − θ; in QIV: α = θ − 2π. For cos⁻¹(cos θ), fold into [0, π].',
        latex: '\\sin^{-1}(\\sin\\theta) = \\begin{cases} \\theta & [-\\pi/2, \\pi/2] \\\\ \\pi - \\theta & [\\pi/2, 3\\pi/2] \\\\ \\theta - 2\\pi & [3\\pi/2, 5\\pi/2] \\end{cases}',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate: sin⁻¹(sin(2π/3)) and cos⁻¹(cos(7π/6)).',
        steps: [
          'Step 1: Check if 2π/3 ∈ [-π/2, π/2]. No, 2π/3 = 120° > 90°.',
          'Step 2: Fold into principal branch: sin(2π/3) = sin(π - 2π/3) = sin(π/3). Since π/3 ∈ [-π/2, π/2], sin⁻¹(sin(2π/3)) = π/3.',
          'Step 3: Check if 7π/6 ∈ [0, π]. No, 7π/6 = 210° > 180°.',
          'Step 4: Fold into [0, π]: cos(7π/6) = cos(2π - 7π/6) = cos(5π/6). Since 5π/6 ∈ [0, π], cos⁻¹(cos(7π/6)) = 5π/6.',
        ],
        takeaway: 'Never blindly cancel inverse functions outside their designated principal ranges.',
      },
      {
        prompt: 'Evaluate: tan⁻¹(tan(3π/4)).',
        steps: [
          'Step 1: 3π/4 = 135° ∉ (-π/2, π/2).',
          'Step 2: Period of tan is π: tan(3π/4) = tan(3π/4 - π) = tan(-π/4).',
          'Step 3: Since -π/4 ∈ (-π/2, π/2), tan⁻¹(tan(3π/4)) = -π/4.',
        ],
        takeaway: 'Subtract periods of π for tangent until the angle enters (-π/2, π/2).',
      },
    ],
    traps: [
      {
        id: 'trap-12-sin-inv-reciprocal',
        trap: 'Treating sin⁻¹x as 1/sin x.',
        whyWrong: 'The exponent −1 denotes functional inversion, not multiplicative inversion. Multiplicative inverse is (sin x)⁻¹ = csc x.',
        correction: 'sin⁻¹x = arcsin x; (sin x)⁻¹ = csc x. Never conflate the two.',
      },
      {
        id: 'trap-12-cos-neg-pullout',
        trap: 'Writing cos⁻¹(-1/2) = -cos⁻¹(1/2) = -π/3.',
        whyWrong: 'The range of cos⁻¹ is [0, π], which has NO negative values! For negative inputs, cos⁻¹ outputs obtuse angles in Quadrant II.',
        correction: 'cos⁻¹(-x) = π - cos⁻¹x ⇒ cos⁻¹(-1/2) = π - π/3 = 2π/3.',
      },
    ],
    rapidRecall: [
      'sin⁻¹x ∈ [−π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (−π/2, π/2)',
      'sin⁻¹(−x) = −sin⁻¹x,  cos⁻¹(−x) = π − cos⁻¹x',
      'f⁻¹(f(x)) = x ONLY within the principal branch',
      'sin⁻¹x ≠ 1/sin x (that is csc x)',
    ],
  },

  // ── MODULE 13 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-13',
    number: 13,
    title: 'Properties and Identities of Inverse Functions',
    shortTitle: 'Inverse Trig Identities & Compositions',
    priority: 'Very High',
    category: 'Inverse Identities',
    estimatedMinutes: 16,
    conceptSnapshot:
      'Inverse trigonometric identities govern algebraic manipulation of inverse functions. Complementary identities establish that sin⁻¹x + cos⁻¹x = π/2 for all x ∈ [−1, 1]. Reciprocal relations connect csc⁻¹x = sin⁻¹(1/x) and sec⁻¹x = cos⁻¹(1/x). Addition of inverse tangents, tan⁻¹x + tan⁻¹y, requires careful boundary checking: when xy > 1, a quadrant correction of +π (if x, y > 0) or −π (if x, y < 0) must be applied to prevent invalid wraps into the wrong quadrant.',
    definitions: [
      {
        term: 'Complementary Inverse Identities',
        definition:
          'Identities equating the sum of co-inverse functions to π/2: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, and sec⁻¹x + csc⁻¹x = π/2.',
        condition: 'Valid strictly over their respective common domains.',
      },
      {
        term: 'Quadrant Boundary Condition for tan⁻¹',
        definition:
          'The value of xy dictates whether the sum tan⁻¹x + tan⁻¹y exceeds π/2, necessitating an adjustment by ±π to remain within the principal range (−π/2, π/2).',
      },
    ],
    formulas: [
      {
        id: 'comp-inverse-formulas',
        title: 'Complementary Inverse Sums',
        latex: '\\begin{aligned} &\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}, \\quad x \\in [-1, 1] \\\\ &\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}, \\quad x \\in \\mathbb{R} \\\\ &\\sec^{-1}x + \\csc^{-1}x = \\frac{\\pi}{2}, \\quad |x| \\ge 1 \\end{aligned}',
      },
      {
        id: 'atan-add-3cases',
        title: 'Addition of Inverse Tangents (3-Case Formula)',
        latex: '\\tan^{-1}x + \\tan^{-1}y = \\begin{cases} \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy < 1 \\\\ \\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy > 1, \\; x > 0, \\; y > 0 \\\\ -\\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) & xy > 1, \\; x < 0, \\; y < 0 \\\\ \\frac{\\pi}{2} & xy = 1, \\; x > 0 \\end{cases}',
        meaning: 'Guarantees the output lies in the mathematically valid sum range.',
      },
      {
        id: 'reciprocal-inverse-conv',
        title: 'Reciprocal Conversions',
        latex: '\\csc^{-1}x = \\sin^{-1}\\left(\\frac{1}{x}\\right), \\; |x| \\ge 1; \\quad \\cot^{-1}x = \\begin{cases} \\tan^{-1}\\left(\\frac{1}{x}\\right) & x > 0 \\\\ \\pi + \\tan^{-1}\\left(\\frac{1}{x}\\right) & x < 0 \\end{cases}',
      },
      {
        id: 'composite-algebraic',
        title: 'Trigonometric-Inverse Composite Identities',
        latex: '\\cos(\\sin^{-1}x) = \\sqrt{1 - x^2}, \\quad \\sin(\\cos^{-1}x) = \\sqrt{1 - x^2}, \\quad \\sin(\\tan^{-1}x) = \\frac{x}{\\sqrt{1 + x^2}}, \\quad \\cos(\\tan^{-1}x) = \\frac{1}{\\sqrt{1 + x^2}}',
      },
    ],
    visualKey: 'inverse-trig-identities',
    visualCaption:
      'Inverse Identities & Corrections: Interactive visualizer for complementary sums, negative argument rules, and the 3-case xy boundary analyzer for tan⁻¹x + tan⁻¹y.',
    propertiesAndPatterns: [
      'Two times inverse tangent identity: 2 tan⁻¹x = tan⁻¹[2x/(1 - x²)] for |x| < 1; π + tan⁻¹[2x/(1 - x²)] for x > 1; −π + tan⁻¹[2x/(1 - x²)] for x < −1.',
      'Also converts to sine and cosine: 2 tan⁻¹x = sin⁻¹[2x/(1 + x²)] for |x| ≤ 1, and 2 tan⁻¹x = cos⁻¹[(1 − x²)/(1 + x²)] for x ≥ 0.',
      'Geometry of composite expressions: To evaluate cos(tan⁻¹ x), draw a right triangle with opposite = x and adjacent = 1. The hypotenuse is √(1 + x²), giving cos = 1/√(1 + x²).',
      'The cot⁻¹(1/x) trap for negative numbers: Since cot⁻¹ maps to (0, π), for x < 0, cot⁻¹x is in QII (positive), whereas tan⁻¹(1/x) is in QIV (negative). Hence cot⁻¹x = π + tan⁻¹(1/x).',
    ],
    shortcuts: [
      {
        title: 'Right-Triangle Substitution for Composites',
        technique:
          'To evaluate sin(cos⁻¹(3/5) + tan⁻¹(1/2)): let α = cos⁻¹(3/5) (so cos α = 3/5, sin α = 4/5) and β = tan⁻¹(1/2) (so tan β = 1/2, sin β = 1/√5, cos β = 2/√5). Then apply sin(α + β) = sin α cos β + cos α sin β.',
        latex: '\\sin(\\alpha + \\beta) = \\left(\\frac{4}{5}\\right)\\left(\\frac{2}{\\sqrt{5}}\\right) + \\left(\\frac{3}{5}\\right)\\left(\\frac{1}{\\sqrt{5}}\\right) = \\frac{11}{5\\sqrt{5}}',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate: tan⁻¹(2) + tan⁻¹(3).',
        steps: [
          'Step 1: Check product xy: x = 2, y = 3 ⇒ xy = 6 > 1, with x > 0 and y > 0.',
          'Step 2: Since xy > 1 and inputs are positive, apply Case 2: tan⁻¹(2) + tan⁻¹(3) = π + tan⁻¹[(2 + 3)/(1 - 6)].',
          'Step 3: Evaluate inside fraction: (5)/(-5) = -1.',
          'Step 4: Compute: π + tan⁻¹(-1) = π + (-π/4) = 3π/4.',
        ],
        takeaway: 'Failing to add π would give −π/4, an impossible negative sum for two positive acute angles!',
      },
      {
        prompt: 'Solve for x: sin⁻¹x + sin⁻¹(1 - x) = cos⁻¹x.',
        steps: [
          'Step 1: Use complementary identity: cos⁻¹x = π/2 - sin⁻¹x.',
          'Step 2: Substitute: sin⁻¹x + sin⁻¹(1 - x) = π/2 - sin⁻¹x ⇒ 2 sin⁻¹x + sin⁻¹(1 - x) = π/2.',
          'Step 3: Rearrange: sin⁻¹(1 - x) = π/2 - 2 sin⁻¹x.',
          'Step 4: Take sine of both sides: 1 - x = sin(π/2 - 2 sin⁻¹x) = cos(2 sin⁻¹x) = 1 - 2 sin²(sin⁻¹x) = 1 - 2x².',
          'Step 5: Solve: 1 - x = 1 - 2x² ⇒ 2x² - x = 0 ⇒ x(2x - 1) = 0 ⇒ x = 0 or x = 1/2. Both lie in [-1, 1] and satisfy the equation.',
        ],
        takeaway: 'Complementary identity sin⁻¹x + cos⁻¹x = π/2 reduces composite equations to quadratics.',
      },
    ],
    traps: [
      {
        id: 'trap-13-atan-xy-greater-1',
        trap: 'Using tan⁻¹[(x+y)/(1-xy)] when xy > 1.',
        whyWrong: 'Because x > 0 and y > 0 imply tan⁻¹x > 0 and tan⁻¹y > 0, their sum must be positive. But 1 − xy < 0 makes (x+y)/(1-xy) negative, producing a negative output in QIV!',
        correction: 'Always add π when xy > 1 and x, y > 0.',
      },
      {
        id: 'trap-13-cot-inv-reciprocal-neg',
        trap: 'Assuming cot⁻¹x = tan⁻¹(1/x) for negative x.',
        whyWrong: 'For negative x, cot⁻¹x ∈ (π/2, π) while tan⁻¹(1/x) ∈ (−π/2, 0).',
        correction: 'For x < 0, cot⁻¹x = π + tan⁻¹(1/x).',
      },
    ],
    rapidRecall: [
      'sin⁻¹x + cos⁻¹x = π/2,  tan⁻¹x + cot⁻¹x = π/2',
      'tan⁻¹x + tan⁻¹y = π + tan⁻¹((x+y)/(1−xy)) if xy > 1 and x,y > 0',
      'cos(sin⁻¹x) = √(1 − x²),  sin(tan⁻¹x) = x/√(1 + x²)',
      'For x < 0: cot⁻¹x = π + tan⁻¹(1/x)',
    ],
  },

  // ── MODULE 14 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-14',
    number: 14,
    title: 'Graphs of Inverse Trigonometric Functions',
    shortTitle: 'Graphs of Inverse Functions',
    priority: 'Very High',
    category: 'Inverse Graphs',
    estimatedMinutes: 15,
    conceptSnapshot:
      'The graph of any inverse function y = f⁻¹(x) is obtained geometrically by reflecting the graph of the restricted bijection y = f(x) across the identity line y = x. This reflection swaps the coordinates of every point: (a, b) on y = f(x) maps to (b, a) on y = f⁻¹(x), interchanging domain and range completely. Vertical asymptotes of the original function transform into horizontal asymptotes for the inverse function (for example, tan x has vertical asymptotes at x = ±π/2, so tan⁻¹x has horizontal asymptotes at y = ±π/2).',
    definitions: [
      {
        term: 'Geometric Inverse Reflection',
        symbol: 'y = x',
        definition:
          'Reflecting a function curve across the line y = x swaps its inputs and outputs. Only functions that pass the horizontal line test (strictly monotonic) yield valid single-valued function curves upon reflection.',
      },
      {
        term: 'Horizontal Asymptotes of Inverse Functions',
        definition:
          'Horizontal lines y = L approached by the curve as x → ±∞. tan⁻¹x has asymptotes y = ±π/2; cot⁻¹x has asymptotes y = 0 and y = π.',
      },
    ],
    formulas: [
      {
        id: 'asin-acos-graph-specs',
        title: 'Graphs of sin⁻¹x and cos⁻¹x',
        latex: '\\begin{aligned} &y = \\sin^{-1}x: \\text{Domain } [-1, 1], \\; \\text{Range } [-\\pi/2, \\pi/2], \\; \\text{Strictly increasing, odd symmetry about } (0, 0) \\\\ &y = \\cos^{-1}x: \\text{Domain } [-1, 1], \\; \\text{Range } [0, \\pi], \\; \\text{Strictly decreasing, center of symmetry at } (0, \\pi/2) \\end{aligned}',
      },
      {
        id: 'atan-acot-graph-specs',
        title: 'Graphs of tan⁻¹x and cot⁻¹x',
        latex: '\\begin{aligned} &y = \\tan^{-1}x: \\text{Domain } \\mathbb{R}, \\; \\text{Range } (-\\pi/2, \\pi/2), \\; \\text{Horizontal asymptotes } y = \\pm\\frac{\\pi}{2} \\\\ &y = \\cot^{-1}x: \\text{Domain } \\mathbb{R}, \\; \\text{Range } (0, \\pi), \\; \\text{Horizontal asymptotes } y = 0 \\text{ and } y = \\pi \\end{aligned}',
      },
      {
        id: 'asec-acsc-graph-specs',
        title: 'Graphs of sec⁻¹x and csc⁻¹x',
        latex: '\\begin{aligned} &y = \\sec^{-1}x: \\text{Domain } |x| \\ge 1, \\; \\text{Range } [0, \\pi] \\setminus \\{\\pi/2\\}, \\; \\text{Horizontal asymptote } y = \\frac{\\pi}{2} \\\\ &y = \\csc^{-1}x: \\text{Domain } |x| \\ge 1, \\; \\text{Range } [-\\pi/2, \\pi/2] \\setminus \\{0\\}, \\; \\text{Horizontal asymptote } y = 0 \\end{aligned}',
      },
    ],
    visualKey: 'inverse-reflection-lab',
    visualCaption:
      'Geometric Inverse Lab: Real-time reflection of restricted base trigonometric curves across the line y = x, displaying point coordinate swap (a, b) ↔ (b, a).',
    propertiesAndPatterns: [
      'Slope / Derivative Inversion: By the inverse function theorem, d/dx(f⁻¹(x)) = 1 / f\'(f⁻¹(x)). Consequently, since d/dx(sin x) = 0 at x = ±π/2, the tangent lines to y = sin⁻¹x at endpoints x = ±1 become completely VERTICAL!',
      'Symmetry points: The graph of cos⁻¹x is symmetric with respect to the point (0, π/2). Rotating the graph by 180° around (0, π/2) maps the curve onto itself.',
      'Asymptotic convergence of tan⁻¹x: As x → +∞, tan⁻¹x approaches π/2 from below; as x → −∞, tan⁻¹x approaches −π/2 from above.',
      'Two-piece disconnected graphs: The graphs of sec⁻¹x and csc⁻¹x consist of two separate branches on (−∞, −1] and [1, ∞), separated by a void over (−1, 1).',
    ],
    shortcuts: [
      {
        title: 'Endpoint Slope Rule for sin⁻¹ and cos⁻¹',
        technique:
          'The curves y = sin⁻¹x and y = cos⁻¹x enter their endpoints x = ±1 with vertical tangents (infinite slope). Never sketch them terminating horizontally.',
        latex: '\\lim_{x \\to 1^-} \\frac{d}{dx}(\\sin^{-1}x) = \\lim_{x \\to 1^-} \\frac{1}{\\sqrt{1 - x^2}} = +\\infty',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the coordinates of the inflection point / center of symmetry of y = cos⁻¹x.',
        steps: [
          'Step 1: In the base function y = cos x on [0, π], the inflection point occurs at (π/2, 0).',
          'Step 2: Reflect across the line y = x by swapping coordinates: (π/2, 0) becomes (0, π/2).',
          'Step 3: Verify: cos⁻¹(0) = π/2, and cos⁻¹(x) + cos⁻¹(-x) = π confirms point symmetry about (0, π/2).',
        ],
        takeaway: 'Reflecting points across y = x immediately locates inflection points of inverse functions.',
      },
      {
        prompt: 'Evaluate: lim(x → ∞) [tan⁻¹x + cot⁻¹x].',
        steps: [
          'Step 1: By the complementary identity, tan⁻¹x + cot⁻¹x = π/2 for all real x.',
          'Step 2: Therefore, the limit as x → ∞ is identically π/2.',
          'Step 3: Check individual horizontal asymptotes: as x → ∞, tan⁻¹x → π/2 and cot⁻¹x → 0. Sum = π/2 + 0 = π/2.',
        ],
        takeaway: 'Asymptotes match the algebraic identity at the infinite boundary.',
      },
    ],
    traps: [
      {
        id: 'trap-14-periodic-inverse-graph',
        trap: 'Reflecting the entire unbounded periodic wave of sin x across y = x.',
        whyWrong: 'Reflecting the entire wave fails the vertical line test, representing a multi-valued relation rather than a function.',
        correction: 'Only reflect the restricted branch [−π/2, π/2].',
      },
      {
        id: 'trap-14-tan-inv-vertical-asymptotes',
        trap: 'Believing tan⁻¹x has vertical asymptotes.',
        whyWrong: 'tan⁻¹x is defined for all real x ∈ ℝ. It has HORIZONTAL asymptotes y = ±π/2, not vertical ones.',
        correction: 'Domain is all real numbers; range is bounded by horizontal asymptotes.',
      },
    ],
    rapidRecall: [
      'Reflecting y = f(x) across y = x swaps (a, b) to (b, a)',
      'sin⁻¹x: domain [-1, 1], range [-π/2, π/2], vertical tangent at endpoints',
      'cos⁻¹x: strictly decreasing, symmetric about (0, π/2)',
      'tan⁻¹x has horizontal asymptotes at y = ±π/2',
    ],
  },

  // ── MODULE 15 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-15',
    number: 15,
    title: 'Advanced Simplification and Problem-Solving Techniques',
    shortTitle: 'Advanced Extrema & Triangle Identities',
    priority: 'High',
    category: 'IISER Advanced Tools',
    estimatedMinutes: 16,
    conceptSnapshot:
      'This culminating module presents high-leverage analytical techniques tailored for the IISER IAT. These include tight bounds on symmetric combinations like sin x + cos x ∈ [−√2, √2] and sin x cos x ∈ [−1/2, 1/2], the symmetric sum-product parameterization S = sin x + cos x and P = sin x cos x (where S² = 1 + 2P), and conditional triangle identities where A + B + C = π (such as tan A + tan B + tan C = tan A tan B tan C). Mastering these patterns enables rapid elimination of options and instantaneous evaluations.',
    definitions: [
      {
        term: 'Symmetric Trigonometric Polynomial',
        definition:
          'An expression in sin x and cos x that remains invariant when sin x and cos x are swapped. It can always be rewritten as a polynomial in S = sin x + cos x and P = sin x cos x.',
      },
      {
        term: 'Conditional Triangle Identity',
        definition:
          'A trigonometric identity that holds under the specific constraint that the angles form a non-degenerate triangle: A + B + C = π (180°).',
      },
    ],
    formulas: [
      {
        id: 'extrema-standard-powers',
        title: 'Master Extrema & Bounds Table',
        latex: '\\begin{aligned} &-\\sqrt{2} \\le \\sin x + \\cos x \\le \\sqrt{2} \\\\ &-\\frac{1}{2} \\le \\sin x\\cos x \\le \\frac{1}{2} \\quad (\\text{since } \\sin x\\cos x = \\frac{1}{2}\\sin 2x) \\\\ &\\frac{1}{2} \\le \\sin^4 x + \\cos^4 x = 1 - 2\\sin^2 x\\cos^2 x \\le 1 \\\\ &\\frac{1}{4} \\le \\sin^6 x + \\cos^6 x = 1 - 3\\sin^2 x\\cos^2 x \\le 1 \\end{aligned}',
      },
      {
        id: 'symmetric-s-p',
        title: 'Symmetric S-P Parameterization',
        latex: 'S = \\sin x + \\cos x, \\; P = \\sin x\\cos x \\implies S^2 = 1 + 2P \\iff P = \\frac{S^2 - 1}{2}',
        condition: 'S \\in [-\\sqrt{2}, \\sqrt{2}], \\; P \\in [-1/2, 1/2].',
      },
      {
        id: 'triangle-identities-master',
        title: 'Master Conditional Triangle Identities (A + B + C = π)',
        latex: '\\begin{aligned} &\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C \\quad (\\text{Sum } = \\text{ Product}) \\\\ &\\cot A\\cot B + \\cot B\\cot C + \\cot C\\cot A = 1 \\\\ &\\sin 2A + \\sin 2B + \\sin 2C = 4\\sin A\\sin B\\sin C \\\\ &\\cos^2 A + \\cos^2 B + \\cos^2 C + 2\\cos A\\cos B\\cos C = 1 \\end{aligned}',
        condition: 'Assumes non-right triangles for tangent expressions.',
      },
    ],
    visualKey: 'advanced-trig-lab',
    visualCaption:
      'Advanced Analytical Workshop: Interactive extrema inspector for sin x + cos x, sin⁴x + cos⁴x, and dynamic verification of the triangle identity tan A + tan B + tan C = tan A tan B tan C.',
    propertiesAndPatterns: [
      'Proof of tan A + tan B + tan C = tan A tan B tan C: Since A + B = π − C, tan(A + B) = tan(π − C) = −tan C. Expanding gives (tan A + tan B)/(1 − tan A tan B) = −tan C. Cross-multiplying yields tan A + tan B = −tan C + tan A tan B tan C, proving the identity!',
      'Minimum of sin⁴x + cos⁴x: Occurs when sin²x cos²x is maximized. The maximum of sin²x cos²x is (1/2)² = 1/4 (at x = 45°). Thus, min = 1 − 2(1/4) = 1/2.',
      'Maximum of sin⁴x + cos⁴x: Occurs when sin²x cos²x = 0 (at x = 0, 90°). Thus, max = 1 − 0 = 1.',
      'Counting solutions in a bounded interval: Plot f(x) and the line y = k. Count intersections, accounting strictly for endpoint inclusion [a, b] vs open interval (a, b).',
    ],
    shortcuts: [
      {
        title: 'Option Elimination via Extremum Bounds',
        technique:
          'If an equation is sin⁴x + cos⁴x = 1.5: immediately recognize that the maximum possible value of sin⁴x + cos⁴x is 1. Reject without solving: NO REAL SOLUTION.',
        latex: '\\sin^4 x + \\cos^4 x \\in [0.5, 1] \\implies = 1.5 \\text{ has 0 solutions}',
      },
      {
        title: 'Triangle Tangent Sum Shortcut',
        technique:
          'If tan A, tan B, tan C are roots of a cubic equation x³ − p x² + q x − r = 0 in a triangle: then tan A + tan B + tan C = p and tan A tan B tan C = r. By the identity p = r!',
        latex: 'A + B + C = \\pi \\implies \\sum \\tan A = \\prod \\tan A \\implies p = r',
      },
    ],
    microExamples: [
      {
        prompt: 'If tan A = 1, tan B = 2 in a triangle ABC, find the value of tan C.',
        steps: [
          'Step 1: Use the triangle identity: tan A + tan B + tan C = tan A tan B tan C.',
          'Step 2: Substitute values: 1 + 2 + tan C = (1)(2)(tan C).',
          'Step 3: Simplify: 3 + tan C = 2 tan C ⇒ tan C = 3.',
        ],
        takeaway: 'Conditional triangle identity finds the third angle\'s tangent in one algebraic line.',
      },
      {
        prompt: 'Find the minimum value of 4 tan²x + 9 cot²x for all valid x.',
        steps: [
          'Step 1: Apply AM-GM inequality on the positive terms 4 tan²x and 9 cot²x.',
          'Step 2: (4 tan²x + 9 cot²x) / 2 ≥ √((4 tan²x)(9 cot²x)) = √(36 tan²x cot²x) = √36 = 6.',
          'Step 3: Multiply by 2: 4 tan²x + 9 cot²x ≥ 12.',
          'Step 4: Equality holds when 4 tan²x = 9 cot²x ⇒ tan⁴x = 9/4 ⇒ tan²x = 3/2 (real x exists). Minimum = 12.',
        ],
        takeaway: 'AM-GM inequality combines beautifully with reciprocal trigonometric pairs.',
      },
    ],
    traps: [
      {
        id: 'trap-15-am-gm-negative',
        trap: 'Applying AM-GM to tan x + cot x when x is in Quadrant II or IV.',
        whyWrong: 'AM-GM applies strictly to positive real numbers. In QII, tan x and cot x are negative!',
        correction: 'State tan x > 0 and cot x > 0 (or apply to absolute values): tan x + cot x ≥ 2 for x > 0, and tan x + cot x ≤ −2 for x < 0.',
      },
      {
        id: 'trap-15-right-triangle-tan-identity',
        trap: 'Using tan A + tan B + tan C = tan A tan B tan C in a right-angled triangle.',
        whyWrong: 'If one angle is 90°, tan 90° is undefined, rendering the identity invalid.',
        correction: 'The identity requires all three angles to be non-right angles.',
      },
    ],
    rapidRecall: [
      '−√2 ≤ sin x + cos x ≤ √2',
      '½ ≤ sin⁴x + cos⁴x ≤ 1,  ¼ ≤ sin⁶x + cos⁶x ≤ 1',
      'In any triangle: tan A + tan B + tan C = tan A tan B tan C',
      'cot A cot B + cot B cot C + cot C cot A = 1',
    ],
  },
];
