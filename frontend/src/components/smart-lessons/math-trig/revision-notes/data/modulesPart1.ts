import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── MODULE 01 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-01',
    number: 1,
    title: 'Measurement of Angles and Conversions',
    shortTitle: 'Angle Measures & Conversions',
    priority: 'High',
    category: 'Foundations of Angles',
    estimatedMinutes: 12,
    conceptSnapshot:
      'An angle is formed by rotating a ray about its endpoint (vertex) from an initial side to a terminal side. By universal convention, counterclockwise rotation generates positive angles, while clockwise rotation generates negative angles. Angular magnitude is measured in the Sexagesimal system (degrees, arcminutes, arcseconds) or the Circular system (radians). One radian is the central angle subtended in a circle by an arc whose length equals the radius, establishing the fundamental equivalence π radians = 180°.',
    definitions: [
      {
        term: 'Angle in Standard Position',
        symbol: '\\theta',
        definition:
          'An angle situated in a Cartesian coordinate system whose vertex coincides with the origin (0, 0) and whose initial side lies along the positive x-axis.',
        condition: 'Terminal side position determines the quadrant of the angle.',
      },
      {
        term: 'Radian Measure',
        symbol: '\\text{rad}',
        definition:
          'The ratio of subtended arc length s to radius r in a circle: \\theta = s/r. Because it is a ratio of two lengths, radian measure is a dimensionless real number.',
        condition: '1\\text{ rad} = \\frac{180^\\circ}{\\pi} \\approx 57^\\circ 17\' 45\'\'.',
      },
      {
        term: 'Coterminal Angles',
        symbol: '\\theta \\equiv \\theta_0 \\pmod{2\\pi}',
        definition:
          'Two angles in standard position that share the exact same terminal side. Their angular measures differ by an integer multiple of full rotations (2π radians or 360°).',
        condition: '\\theta = \\theta_0 + 2k\\pi, \\quad k \\in \\mathbb{Z}.',
      },
    ],
    formulas: [
      {
        id: 'rad-deg-conv',
        title: 'Degree-Radian Conversion Principle',
        latex: '\\pi \\text{ rad} = 180^\\circ \\implies 1\\text{ rad} = \\frac{180^\\circ}{\\pi}, \\quad 1^\\circ = \\frac{\\pi}{180} \\text{ rad}',
        condition: 'Exact conversions require rational fractions of π rather than rounded decimals.',
        meaning: 'To convert degrees to radians, multiply by π/180. To convert radians to degrees, multiply by 180/π.',
      },
      {
        id: 'arc-length-sector',
        title: 'Arc Length & Sector Area of a Circle',
        latex: 's = r\\theta, \\quad A_{\\text{sector}} = \\frac{1}{2}r^2\\theta = \\frac{1}{2}rs',
        condition: '\\theta \\text{ MUST be expressed in radians, with } \\theta > 0.',
        meaning: 'Arc length s is linear in θ; sector area A is proportional to θ and quadratic in radius r.',
        commonMistake: 'Plugging in degree values directly without converting to radians first.',
      },
      {
        id: 'sexagesimal-subdivisions',
        title: 'Sexagesimal Subdivisions',
        latex: '1^\\circ = 60\' \\text{ (arcminutes)}, \\quad 1\' = 60\'\' \\text{ (arcseconds)} \\implies 1^\\circ = 3600\'\'',
        meaning: 'Used for high-precision angular astronomical measurements and nautical coordinate systems.',
      },
      {
        id: 'segment-area-formula',
        title: 'Area of a Circular Segment',
        latex: 'A_{\\text{segment}} = A_{\\text{sector}} - A_{\\Delta} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)',
        condition: '\\theta \\text{ in radians; triangle area is } \\frac{1}{2}r^2\\sin\\theta.',
      },
    ],
    visualKey: 'angle-converter',
    visualCaption:
      'Interactive Angle Lab: Adjust the degree slider to observe dynamic ray rotation, arc length, sector area, and principal coterminal reduction.',
    propertiesAndPatterns: [
      'Circular measure is dimensionless: Since radian = (arc length)/(radius) = [L]/[L] = 1, real numbers can be directly substituted into trigonometric functions without units.',
      'Clockwise rotations are strictly negative: An angle of -45° has the same terminal ray as 315° (+2π rotation), but represents a distinct physical or dynamical motion.',
      'One complete revolution equals 2π radians = 360°. A half revolution (straight angle) equals π radians = 180°. A quarter revolution (right angle) equals π/2 radians = 90°.',
      'Linear speed on a revolving circle: v = rω, where ω = dθ/dt is angular velocity in radians per second.',
    ],
    shortcuts: [
      {
        title: 'Mental Degree-to-Radian Reduction',
        technique:
          'Factor out common divisors from 180: multiples of 30° have denominator 6 (30°=π/6, 150°=5π/6); multiples of 45° have denominator 4 (45°=π/4, 135°=3π/4); multiples of 60° have denominator 3 (60°=π/3, 120°=2π/3).',
        latex: 'k \\cdot 30^\\circ = \\frac{k\\pi}{6}, \\quad k \\cdot 45^\\circ = \\frac{k\\pi}{4}, \\quad k \\cdot 60^\\circ = \\frac{k\\pi}{3}',
      },
      {
        title: 'Clock Face Hands Angle Shortcut',
        technique:
          'At H hours and M minutes, the angle between the hour and minute hands is given by |30H − 5.5M| degrees.',
        latex: '\\theta_{\\text{clock}} = \\left|30H - \\frac{11}{2}M\\right|^\\circ',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find the length of an arc of a circle of radius 14 cm which subtends an angle of 36° at the center (use π ≈ 22/7).',
        steps: [
          'Step 1: Convert central angle θ from degrees to radians: θ = 36° × (π/180) = π/5 rad.',
          'Step 2: Apply the arc length formula s = rθ: s = 14 × (π/5) = 14 × (22 / 35) = 308 / 35 = 8.8 cm.',
        ],
        takeaway: 'Never compute s = 14 × 36; angular measure must always be in radians.',
      },
      {
        prompt:
          'A pendulum of length 75 cm swings through an arc of length 15 cm. Find the angle in radians and degrees through which it swings.',
        steps: [
          'Step 1: Using θ = s/r = 15/75 = 1/5 rad = 0.2 rad.',
          'Step 2: Convert to degrees: θ = 0.2 × (180/π) = 36/π degrees ≈ 11.46° (or 11° 27\' 33\'\').',
        ],
        takeaway: 'Direct division of two metric lengths automatically yields pure radians.',
      },
    ],
    traps: [
      {
        id: 'trap-01-rad-deg-mix',
        trap: 'Using θ in degrees inside s = rθ or A = ½r²θ.',
        whyWrong: 'The formulas s = rθ and A = ½r²θ are derived from the limit definition of radian arc length.',
        correction: 'Always convert θ to radians: θ_rad = θ_deg × π/180 before evaluating geometric lengths or areas.',
        latex: 's = r\\left(\\theta^\\circ \\times \\frac{\\pi}{180^\\circ}\\right)',
      },
      {
        id: 'trap-01-coterminal-period',
        trap: 'Assuming coterminal angles have identical geometric rotation history.',
        whyWrong: 'While sin θ = sin(θ + 2kπ), physical displacement or work done in rotational mechanics depends on the total angle rotated.',
        correction: 'Distinguish between the state of the ray (coterminal) and the winding number (total cumulative rotation).',
      },
    ],
    rapidRecall: [
      'π rad = 180° ⇒ 1 rad ≈ 57.3°',
      's = rθ and A = ½r²θ (θ strictly in radians)',
      'Counterclockwise = Positive angle; Clockwise = Negative angle',
      'Coterminal angles: θ₂ = θ₁ + 2kπ (k ∈ ℤ)',
    ],
  },

  // ── MODULE 02 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-02',
    number: 2,
    title: 'Unit Circle and Trigonometric Functions',
    shortTitle: 'Unit Circle & The 6 Functions',
    priority: 'Very High',
    category: 'Circular Trigonometry',
    estimatedMinutes: 15,
    conceptSnapshot:
      'The modern definition of trigonometric functions transcends right-triangle geometry by defining them for all real numbers via the unit circle x² + y² = 1. For any real angle θ, a terminal ray from the origin intersects the unit circle at a unique point P(x, y). Cosine is defined as the horizontal coordinate x, and sine is defined as the vertical coordinate y. The remaining four functions (tangent, cotangent, secant, cosecant) are defined as coordinate ratios and reciprocals wherever their denominators do not vanish.',
    definitions: [
      {
        term: 'Unit Circle Definition of Sine & Cosine',
        symbol: 'P(\\cos\\theta, \\sin\\theta)',
        definition:
          'If the terminal side of an angle θ in standard position intersects the circle x² + y² = 1 at P(x, y), then cos θ = x and sin θ = y for all θ ∈ ℝ.',
      },
      {
        term: 'Tangent & Cotangent as Ratios',
        symbol: '\\tan\\theta = \\frac{y}{x}, \\quad \\cot\\theta = \\frac{x}{y}',
        definition:
          'tan θ represents the slope of the terminal radius vector, defined for all x ≠ 0 (θ ≠ π/2 + kπ). cot θ is the reciprocal ratio, defined for all y ≠ 0 (θ ≠ kπ).',
      },
      {
        term: 'Secant & Cosecant as Reciprocals',
        symbol: '\\sec\\theta = \\frac{1}{x}, \\quad \\csc\\theta = \\frac{1}{y}',
        definition:
          'sec θ = 1/cos θ for cos θ ≠ 0; csc θ = 1/sin θ for sin θ ≠ 0. Geometrically, they represent the intercepts of the tangent line drawn to the unit circle at point P.',
      },
    ],
    formulas: [
      {
        id: 'unit-circle-coords',
        title: 'Coordinates of Point on Unit Circle',
        latex: 'P(x, y) = (\\cos\\theta, \\sin\\theta), \\quad x^2 + y^2 = \\cos^2\\theta + \\sin^2\\theta = 1',
        meaning: 'Direct algebraic manifestation of the Pythagorean theorem on the circle of radius 1.',
      },
      {
        id: 'domain-range-summary',
        title: 'Domain and Range of Fundamental Functions',
        latex: '\\begin{aligned} &\\sin\\theta, \\cos\\theta: \\text{Domain } \\mathbb{R}, \\; \\text{Range } [-1, 1] \\\\ &\\tan\\theta: \\text{Domain } \\mathbb{R}\\setminus\\left\\{(2k+1)\\frac{\\pi}{2}\\right\\}, \\; \\text{Range } \\mathbb{R} \\\\ &\\sec\\theta, \\csc\\theta: \\text{Range } (-\\infty, -1] \\cup [1, \\infty) \\end{aligned}',
      },
      {
        id: 'reference-angle-def',
        title: 'Reference Angle Reduction',
        latex: '\\theta_{\\text{ref}} = \\begin{cases} \\theta & \\text{Quad I} \\\\ \\pi - \\theta & \\text{Quad II} \\\\ \\theta - \\pi & \\text{Quad III} \\\\ 2\\pi - \\theta & \\text{Quad IV} \\end{cases}',
        condition: '\\theta_{\\text{ref}} \\in [0, \\pi/2] \\text{ is always acute and non-negative.}',
      },
    ],
    visualKey: 'unit-circle-explorer',
    visualCaption:
      'Interactive Unit Circle Explorer: Drag angle θ to inspect Cartesian projections (x=cos θ, y=sin θ), reference right triangle, tangent slope, and all 6 function values.',
    propertiesAndPatterns: [
      'Boundedness of Sine and Cosine: -1 ≤ sin θ ≤ 1 and -1 ≤ cos θ ≤ 1 for all real θ. Neither can ever exceed 1 in magnitude for real arguments.',
      'Unboundedness of Secant and Cosecant: |sec θ| ≥ 1 and |csc θ| ≥ 1. They never take values inside the open interval (-1, 1).',
      'Geometric Tangent Line interpretation: If a tangent line is drawn to the circle at (1, 0), the terminal ray intersects this vertical line at (1, tan θ).',
      'The Reference Angle rule: Any trigonometric function of θ equals ± the same function of θ_ref, where the sign is determined solely by the quadrant of θ.',
    ],
    shortcuts: [
      {
        title: 'Unit Circle Tangent & Secant Ray Geometry',
        technique:
          'Draw the tangent line to the circle at P(cos θ, sin θ). Its x-intercept is (sec θ, 0) and its y-intercept is (0, csc θ). This visually proves that sec θ and cos θ share the same sign.',
        latex: 'x\\cos\\theta + y\\sin\\theta = 1 \\implies x_{\\text{int}} = \\frac{1}{\\cos\\theta} = \\sec\\theta, \\; y_{\\text{int}} = \\frac{1}{\\sin\\theta} = \\csc\\theta',
      },
    ],
    microExamples: [
      {
        prompt:
          'If the terminal side of an angle θ in standard position passes through the point (-3, 4), find all six trigonometric functions of θ.',
        steps: [
          'Step 1: Compute radius distance r: r = √((-3)² + 4²) = √(9 + 16) = 5.',
          'Step 2: Evaluate sine and cosine coordinates: cos θ = x/r = -3/5, sin θ = y/r = 4/5.',
          'Step 3: Evaluate quotient and reciprocal functions: tan θ = y/x = -4/3, cot θ = -3/4, sec θ = -5/3, csc θ = 5/4.',
        ],
        takeaway: 'Dividing Cartesian coordinates by r scales the point to the unit circle.',
      },
      {
        prompt: 'Determine the exact sign and reference angle of θ = 220°.',
        steps: [
          'Step 1: 180° < 220° < 270°, so θ lies in Quadrant III.',
          'Step 2: Reference angle θ_ref = 220° - 180° = 40°.',
          'Step 3: In Quadrant III, x < 0 and y < 0, hence sin 220° = -sin 40°, cos 220° = -cos 40°, tan 220° = +tan 40°.',
        ],
        takeaway: 'Quadrant determines sign; reference angle determines numerical magnitude.',
      },
    ],
    traps: [
      {
        id: 'trap-02-tangent-vertical',
        trap: 'Evaluating tan(90°) or tan(270°) as a massive finite number.',
        whyWrong: 'At odd multiples of π/2, x = cos θ = 0. Division by zero is undefined, corresponding to a vertical asymptote.',
        correction: 'State tan(π/2) is undefined. Never write tan(90°) = ∞ as a real number.',
      },
      {
        id: 'trap-02-sec-in-unit-interval',
        trap: 'Accepting solutions to sec x = 0.5 or csc x = -0.8.',
        whyWrong: 'sec x = 1/cos x. Since |cos x| ≤ 1, its reciprocal must have magnitude |sec x| ≥ 1.',
        correction: 'Instantly reject any equation of the form sec x = k or csc x = k where |k| < 1.',
      },
    ],
    rapidRecall: [
      'P(x, y) = (cos θ, sin θ) on unit circle x² + y² = 1',
      '-1 ≤ sin θ, cos θ ≤ 1; |sec θ|, |csc θ| ≥ 1',
      'tan θ = sin θ/cos θ (undefined when cos θ = 0)',
      'Reference angle θ_ref is always acute and positive',
    ],
  },

  // ── MODULE 03 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-03',
    number: 3,
    title: 'Standard Values, Signs and Periodicity',
    shortTitle: 'Standard Values & ASTC Signs',
    priority: 'Very High',
    category: 'Values & Symmetries',
    estimatedMinutes: 15,
    conceptSnapshot:
      'Exact evaluation of trigonometric functions at standard angles (0, π/6, π/4, π/3, π/2 and their quadrant reflections) is an indispensable skill for the IISER IAT. The sign of each function across the four Cartesian quadrants is governed by the ASTC rule ("All Silver Tea Cups"). Furthermore, all six functions are periodic: sine, cosine, secant, and cosecant repeat every 2π radians, whereas tangent and cotangent repeat every π radians. Cosine and secant exhibit even symmetry, while the remaining four functions exhibit odd symmetry.',
    definitions: [
      {
        term: 'ASTC Quadrant Sign Rule',
        symbol: '\\text{A - S - T - C}',
        definition:
          'Quad I: All positive. Quad II: Sine (and csc) positive. Quad III: Tangent (and cot) positive. Quad IV: Cosine (and sec) positive.',
      },
      {
        term: 'Fundamental Period',
        symbol: 'T',
        definition:
          'The smallest positive real number T such that f(x + T) = f(x) for all x in the domain of f. For sin, cos, sec, csc, T = 2π; for tan and cot, T = π.',
      },
      {
        term: 'Even and Odd Trigonometric Parity',
        symbol: 'f(-x) = \\pm f(x)',
        definition:
          'Even functions satisfy f(-x) = f(x) (graph is symmetric across y-axis): cos(-x) = cos x, sec(-x) = sec x. Odd functions satisfy f(-x) = -f(x) (origin symmetric): sin, tan, csc, cot.',
      },
    ],
    formulas: [
      {
        id: 'radical-pattern-sin',
        title: 'Square-Root Construction Pattern (0° to 90°)',
        latex: '\\sin\\theta = \\frac{\\sqrt{0}}{2}, \\; \\frac{\\sqrt{1}}{2}, \\; \\frac{\\sqrt{2}}{2}, \\; \\frac{\\sqrt{3}}{2}, \\; \\frac{\\sqrt{4}}{2} \\implies 0, \\; \\frac{1}{2}, \\; \\frac{1}{\\sqrt{2}}, \\; \\frac{\\sqrt{3}}{2}, \\; 1',
        meaning: 'Reversing this sequence directly yields the cosine values from 0° to 90°.',
      },
      {
        id: 'periodicity-identities',
        title: 'Periodicity Relations',
        latex: '\\sin(x + 2k\\pi) = \\sin x, \\quad \\cos(x + 2k\\pi) = \\cos x, \\quad \\tan(x + k\\pi) = \\tan x, \\quad k \\in \\mathbb{Z}',
      },
      {
        id: 'even-odd-identities',
        title: 'Parity / Negative Angle Identities',
        latex: '\\cos(-x) = \\cos x, \\quad \\sec(-x) = \\sec x; \\quad \\sin(-x) = -\\sin x, \\quad \\tan(-x) = -\\tan x',
      },
    ],
    visualKey: 'standard-values-astc',
    visualCaption:
      'ASTC & Symmetry Diagnostic: Interactive 4-quadrant wheel displaying signs, standard exact radical values, reference angle formulas, and even/odd reflections.',
    propertiesAndPatterns: [
      'Square-root construction rule: The sine of 0°, 30°, 45°, 60°, 90° is precisely √(0)/2, √(1)/2, √(2)/2, √(3)/2, √(4)/2. Cosine is the exact reverse sequence.',
      'Tangent values at standard angles: tan 0° = 0, tan 30° = 1/√3, tan 45° = 1, tan 60° = √3, tan 90° = undefined. Tangent increases monotonically from 0 to ∞ in Quadrant I.',
      'Symmetry about π/2: sin(π/2 - x) = cos x, and sin(π/2 + x) = cos x. Cosine is symmetric about 0 and π.',
      'Why tan has period π: Since tan(x + π) = sin(x + π)/cos(x + π) = (-sin x)/(-cos x) = sin x/cos x = tan x, both negative signs cancel out, halving the period from 2π to π.',
    ],
    shortcuts: [
      {
        title: 'Instant Sign Determination via Quadrant Parity',
        technique:
          'To find the sign of any standard angle: compute its quadrant (Q = 1 + ⌊θ/90°⌋ mod 4). Apply ASTC. For cos(-120°): cos(-120°) = cos(120°) [even parity]. 120° is in QII where cos is negative. Reference angle = 60°. Hence cos(-120°) = -cos(60°) = -1/2.',
        latex: '\\cos(-120^\\circ) = \\cos(120^\\circ) = -\\cos(60^\\circ) = -\\frac{1}{2}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the exact value of sin(765°) and tan(-495°).',
        steps: [
          'Step 1: For sin(765°), subtract multiples of 360°: 765° = 2 × 360° + 45° = 720° + 45°. Since period is 360°, sin(765°) = sin(45°) = 1/√2.',
          'Step 2: For tan(-495°), use odd parity: tan(-495°) = -tan(495°).',
          'Step 3: Subtract multiples of 180°: 495° = 2 × 180° + 135°. So tan(495°) = tan(135°) = -tan(45°) = -1.',
          'Step 4: Therefore, tan(-495°) = -(-1) = 1.',
        ],
        takeaway: 'Strip full periods first, then apply even/odd parity and reference angles.',
      },
      {
        prompt: 'Evaluate cos(570°) sin(510°) + sin(-330°) cos(-390°).',
        steps: [
          'Step 1: cos(570°) = cos(570° - 360°) = cos(210°) = -cos(30°) = -√3/2.',
          'Step 2: sin(510°) = sin(510° - 360°) = sin(150°) = sin(30°) = 1/2.',
          'Step 3: sin(-330°) = -sin(330°) = -(-sin 30°) = 1/2.',
          'Step 4: cos(-390°) = cos(390°) = cos(30°) = √3/2.',
          'Step 5: Product sum: (-√3/2)(1/2) + (1/2)(√3/2) = -√3/4 + √3/4 = 0.',
        ],
        takeaway: 'Careful reduction of individual terms simplifies composite expressions to zero.',
      },
    ],
    traps: [
      {
        id: 'trap-03-tan-period',
        trap: 'Assuming tan x has period 2π like sin x and cos x.',
        whyWrong: 'Because both sin and cos change signs in opposite quadrants (e.g. Q1 to Q3), their ratio tan = y/x has matching signs (+/+ = -/- = +).',
        correction: 'The fundamental period of tan x and cot x is π, not 2π.',
        latex: '\\tan(x + \\pi) = \\tan x, \\quad \\cot(x + \\pi) = \\cot x',
      },
      {
        id: 'trap-03-odd-cos',
        trap: 'Treating cos(-x) as -cos x.',
        whyWrong: 'Cosine measures horizontal displacement x on the unit circle. Points (x, y) and (x, -y) have identical x-coordinates.',
        correction: 'cos(-x) = +cos x and sec(-x) = +sec x. Cosine absorbs the negative sign.',
      },
    ],
    rapidRecall: [
      'ASTC: All (QI), Sin (QII), Tan (QIII), Cos (QIV)',
      'sin values: √0/2, √1/2, √2/2, √3/2, √4/2',
      'Period: 2π for sin, cos, sec, csc; π for tan, cot',
      'Parity: cos(-x) = cos x (even); sin(-x) = -sin x (odd)',
    ],
  },

  // ── MODULE 04 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-04',
    number: 4,
    title: 'Fundamental Trigonometric Identities',
    shortTitle: 'Pythagorean & Reciprocal Identities',
    priority: 'Very High',
    category: 'Identities & Algebra',
    estimatedMinutes: 15,
    conceptSnapshot:
      'Trigonometric identities are algebraic equalities involving trigonometric functions that remain true for every real value in their common domain. The bedrock of trigonometry rests on the three Pythagorean identities: sin²x + cos²x = 1, 1 + tan²x = sec²x, and 1 + cot²x = csc²x. The latter two yield difference-of-squares factorizations (such as sec²x − tan²x = 1) that provide powerful algebraic shortcuts in IISER IAT problems. Every identity is constrained by its domain of definition, and invalid divisions must be guarded against.',
    definitions: [
      {
        term: 'Trigonometric Identity',
        definition:
          'An equation involving trigonometric functions of an unknown variable that is satisfied for all values of the variable for which both sides of the equation are defined.',
        condition: 'Must not be confused with a conditional trigonometric equation, which holds only for specific solution sets.',
      },
      {
        term: 'Reciprocal & Quotient Identities',
        definition:
          'Definitions expressing functions in terms of sine and cosine: tan x = sin x/cos x, cot x = cos x/sin x, sec x = 1/cos x, csc x = 1/sin x.',
        condition: 'Valid only where denominators are strictly non-zero.',
      },
    ],
    formulas: [
      {
        id: 'pythagorean-1',
        title: 'Primary Pythagorean Identity',
        latex: '\\sin^2 x + \\cos^2 x = 1 \\implies \\sin^2 x = 1 - \\cos^2 x, \\quad \\cos^2 x = 1 - \\sin^2 x',
        condition: 'Valid for all x ∈ ℝ.',
        meaning: 'Coordinates of points on the unit circle satisfy x² + y² = 1.',
      },
      {
        id: 'pythagorean-2',
        title: 'Tangent-Secant Pythagorean Identity',
        latex: '1 + \\tan^2 x = \\sec^2 x \\iff \\sec^2 x - \\tan^2 x = 1 \\iff (\\sec x - \\tan x)(\\sec x + \\tan x) = 1',
        condition: 'x \\neq (2k+1)\\frac{\\pi}{2}, \\quad k \\in \\mathbb{Z}.',
        meaning: 'Derived by dividing the primary identity by cos²x.',
      },
      {
        id: 'pythagorean-3',
        title: 'Cotangent-Cosecant Pythagorean Identity',
        latex: '1 + \\cot^2 x = \\csc^2 x \\iff \\csc^2 x - \\cot^2 x = 1 \\iff (\\csc x - \\cot x)(\\csc x + \\cot x) = 1',
        condition: 'x \\neq k\\pi, \\quad k \\in \\mathbb{Z}.',
        meaning: 'Derived by dividing the primary identity by sin²x.',
      },
      {
        id: 'fourth-power-sum',
        title: 'Fourth and Sixth Power Decompositions',
        latex: '\\begin{aligned} &\\sin^4 x + \\cos^4 x = (\\sin^2 x + \\cos^2 x)^2 - 2\\sin^2 x\\cos^2 x = 1 - 2\\sin^2 x\\cos^2 x \\\\ &\\sin^6 x + \\cos^6 x = (\\sin^2 x + \\cos^2 x)^3 - 3\\sin^2 x\\cos^2 x = 1 - 3\\sin^2 x\\cos^2 x \\end{aligned}',
        meaning: 'Crucial simplification identities frequently tested in competitive examinations.',
      },
    ],
    visualKey: 'pythagorean-identities',
    visualCaption:
      'Geometric Foundation Lab: Dynamic right triangles on the unit circle demonstrating how dividing by cos θ or sin θ produces the secant-tangent and cosecant-cotangent triangles.',
    propertiesAndPatterns: [
      'Conjugate Reciprocal Pair: sec x + tan x and sec x − tan x are reciprocals. If sec x + tan x = p, then sec x − tan x = 1/p. Adding these gives 2 sec x = p + 1/p; subtracting gives 2 tan x = p − 1/p.',
      'Similarly, if csc x + cot x = q, then csc x − cot x = 1/q, enabling instantaneous linear solving without quadratic expansions.',
      'Conversion to Sine and Cosine: A universal default strategy for proving identities is expressing all instances of tan, cot, sec, csc in terms of sin and cos.',
      'Domain restriction caution: When canceling factors like (sec x + tan x), verify that x ≠ π/2 + kπ to avoid introducing extraneous domain extensions.',
    ],
    shortcuts: [
      {
        title: 'Instant Evaluation via (sec x + tan x) Reciprocal',
        technique:
          'If sec x + tan x = p, then sec x = (p + 1/p)/2 and tan x = (p - 1/p)/2. Then sin x = tan x / sec x = (p² - 1)/(p² + 1).',
        latex: '\\sec x + \\tan x = p \\implies \\sin x = \\frac{p^2 - 1}{p^2 + 1}',
      },
    ],
    microExamples: [
      {
        prompt: 'If sec θ + tan θ = 3, find the value of sin θ and determine the quadrant of θ.',
        steps: [
          'Step 1: Since sec²θ - tan²θ = 1, sec θ - tan θ = 1 / (sec θ + tan θ) = 1/3.',
          'Step 2: Add equations: 2 sec θ = 3 + 1/3 = 10/3 ⇒ sec θ = 5/3 (so cos θ = 3/5).',
          'Step 3: Subtract equations: 2 tan θ = 3 - 1/3 = 8/3 ⇒ tan θ = 4/3.',
          'Step 4: Compute sin θ = tan θ × cos θ = (4/3) × (3/5) = 4/5.',
          'Step 5: Since cos θ > 0 and sin θ > 0, θ lies in Quadrant I.',
        ],
        takeaway: 'The conjugate reciprocal pair eliminates quadratic calculations entirely.',
      },
      {
        prompt: 'Prove that (sin⁴θ − cos⁴θ + 1) cosec²θ = 2.',
        steps: [
          'Step 1: Factor difference of squares: sin⁴θ - cos⁴θ = (sin²θ - cos²θ)(sin²θ + cos²θ) = (sin²θ - cos²θ)(1) = sin²θ - cos²θ.',
          'Step 2: Substitute into expression: sin²θ - cos²θ + 1 = sin²θ + (1 - cos²θ) = sin²θ + sin²θ = 2 sin²θ.',
          'Step 3: Multiply by cosec²θ: (2 sin²θ)(1 / sin²θ) = 2.',
        ],
        takeaway: 'Grouping (1 - cos²θ) into sin²θ immediately collapses the expression.',
      },
    ],
    traps: [
      {
        id: 'trap-04-sin-squared-notation',
        trap: 'Confusing sin²x with sin(x²).',
        whyWrong: 'sin²x means (sin x)², whereas sin(x²) evaluates the sine of the squared angle.',
        correction: 'Always write (sin x)² if notation is ambiguous; sin²x ≠ sin(x²).',
      },
      {
        id: 'trap-04-reciprocal-divide',
        trap: 'Dividing by cos x without checking if cos x = 0.',
        whyWrong: 'Dividing by zero destroys domain validity and eliminates valid solutions in equations.',
        correction: 'State cos x ≠ 0 before transforming to 1 + tan²x = sec²x.',
      },
    ],
    rapidRecall: [
      'sin²x + cos²x = 1',
      'sec²x − tan²x = 1 ⇔ (sec x − tan x)(sec x + tan x) = 1',
      'csc²x − cot²x = 1 ⇔ (csc x − cot x)(csc x + cot x) = 1',
      'sin⁴x + cos⁴x = 1 − 2sin²x cos²x',
    ],
  },

  // ── MODULE 05 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-05',
    number: 5,
    title: 'Allied and Compound Angles',
    shortTitle: 'Allied & Compound Angles',
    priority: 'Very High',
    category: 'Angle Transformations',
    estimatedMinutes: 16,
    conceptSnapshot:
      'Compound angle formulas describe trigonometric functions of sums and differences of angles: A ± B. From the fundamental geometric derivation of cos(A − B) on the unit circle, all remaining addition and subtraction identities follow. Allied angles are angles related to x in the form n·(π/2) ± x. A universal master rule resolves allied angles: if n is odd, the function changes to its co-function (sin ↔ cos, tan ↔ cot, sec ↔ csc); if n is even, the function is preserved. The overall sign (+ or −) is strictly determined by the quadrant of the original angle.',
    definitions: [
      {
        term: 'Compound Angle',
        definition:
          'The algebraic sum or difference of two or more angles, such as A + B, A − B, or A + B + C.',
      },
      {
        term: 'Allied Angles',
        symbol: 'n \\cdot \\frac{\\pi}{2} \\pm x, \\quad n \\in \\mathbb{Z}',
        definition:
          'Angles whose sum or difference with x is an integral multiple of π/2 (90°). These include complementary (π/2 − x) and supplementary (π − x) angles.',
      },
      {
        term: 'Co-Functions',
        definition:
          'Pairs of trigonometric functions whose values are equal for complementary angles: (sin, cos), (tan, cot), (sec, csc). Note: co-sine = complementary sine.',
      },
    ],
    formulas: [
      {
        id: 'compound-sine',
        title: 'Sine Addition and Subtraction',
        latex: '\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B',
        meaning: 'Sine preserves sign (+ matches +, − matches −); alternates sin and cos terms.',
      },
      {
        id: 'compound-cosine',
        title: 'Cosine Addition and Subtraction',
        latex: '\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B',
        meaning: 'Cosine flips sign (+ becomes −, − becomes +); groups like terms together.',
      },
      {
        id: 'compound-tangent',
        title: 'Tangent Addition and Subtraction',
        latex: '\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}',
        condition: 'A, B, A \\pm B \\neq (2k+1)\\frac{\\pi}{2}, \\quad 1 \\mp \\tan A\\tan B \\neq 0.',
      },
      {
        id: 'standard-15-75',
        title: 'Exact Values for 15° (π/12) and 75° (5π/12)',
        latex: '\\begin{aligned} &\\sin 15^\\circ = \\cos 75^\\circ = \\frac{\\sqrt{6}-\\sqrt{2}}{4}, \\quad \\cos 15^\\circ = \\sin 75^\\circ = \\frac{\\sqrt{6}+\\sqrt{2}}{4} \\\\ &\\tan 15^\\circ = \\cot 75^\\circ = 2 - \\sqrt{3}, \\quad \\tan 75^\\circ = \\cot 15^\\circ = 2 + \\sqrt{3} \\end{aligned}',
        meaning: 'Derived using 45° − 30° and 45° + 30°.',
      },
    ],
    visualKey: 'compound-angles',
    visualCaption:
      'Rotation & Allied Transform Explorer: Visualizes vector addition of angles A and B on the unit circle, paired with the complete Allied Angle conversion matrix.',
    propertiesAndPatterns: [
      'The Universal Allied Angle Rule: For f(n·π/2 ± x):',
      '1. Co-Function check: If n is ODD (π/2, 3π/2), f changes to its co-function (sin ↔ cos, tan ↔ cot, sec ↔ csc). If n is EVEN (0, π, 2π), f remains f.',
      '2. Sign check: Assume x is acute. Locate the quadrant of n·π/2 ± x and apply the ASTC sign of the ORIGINAL function f.',
      'Complementary product identity: tan θ · tan(90° − θ) = tan θ · cot θ = 1. Consequently, products like tan 10° · tan 20° · ... · tan 80° = 1 by pairwise cancellation.',
      'Cosine addition identity: If A + B = 45° (or π/4), then (1 + tan A)(1 + tan B) = 2. A frequent IISER IAT speed question.',
    ],
    shortcuts: [
      {
        title: 'The (1 + tan A)(1 + tan B) = 2 Theorem',
        technique:
          'Whenever A + B = 45° (π/4) or 225° (5π/4): tan(A + B) = 1 ⇒ (tan A + tan B)/(1 - tan A tan B) = 1 ⇒ tan A + tan B + tan A tan B = 1 ⇒ (1 + tan A)(1 + tan B) = 2.',
        latex: 'A + B = 45^\\circ \\implies (1 + \\tan A)(1 + \\tan B) = 2, \\quad (\\cot A - 1)(\\cot B - 1) = 2',
      },
      {
        title: 'Cotangent Compound Angle Form',
        technique:
          'cot(A + B) = (cot A cot B − 1) / (cot B + cot A). Notice cot B is written first in the denominator for subtraction consistency.',
        latex: '\\cot(A - B) = \\frac{\\cot A\\cot B + 1}{\\cot B - \\cot A}',
      },
    ],
    microExamples: [
      {
        prompt: 'Evaluate (1 + tan 10°)(1 + tan 35°).',
        steps: [
          'Step 1: Check angle sum: 10° + 35° = 45°.',
          'Step 2: Apply the shortcut identity (1 + tan A)(1 + tan B) = 2 for A + B = 45°.',
          'Step 3: Direct result = 2.',
        ],
        takeaway: 'Zero algebra required when recognizing the 45° angle sum pattern.',
      },
      {
        prompt: 'Find the value of sin(105°) + cos(105°).',
        steps: [
          'Step 1: sin 105° = sin(60° + 45°) = sin 60° cos 45° + cos 60° sin 45° = (√3/2)(1/√2) + (1/2)(1/√2) = (√6 + √2)/4.',
          'Step 2: cos 105° = cos(60° + 45°) = cos 60° cos 45° - sin 60° sin 45° = (1/2)(1/√2) - (√3/2)(1/√2) = (√2 - √6)/4.',
          'Step 3: Sum them: [(√6 + √2) + (√2 - √6)] / 4 = 2√2 / 4 = √2/2 = 1/√2.',
        ],
        takeaway: 'Alternatively, sin 105° + cos 105° = sin 105° + sin(-15°) = 2 sin 45° cos 60° = 2(1/√2)(1/2) = 1/√2.',
      },
    ],
    traps: [
      {
        id: 'trap-05-linearity-fallacy',
        trap: 'Assuming sin(A + B) = sin A + sin B.',
        whyWrong: 'Trigonometric functions are non-linear circular operators; f(A + B) ≠ f(A) + f(B).',
        correction: 'Always expand via compound angle formulas: sin(A + B) = sin A cos B + cos A sin B.',
      },
      {
        id: 'trap-05-cos-sign-flip',
        trap: 'Writing cos(A + B) = cos A cos B + sin A sin B.',
        whyWrong: 'Cosine addition uses a minus sign; cosine subtraction uses a plus sign.',
        correction: 'Remember: Cosine is contrarian (+ becomes −, − becomes +).',
      },
    ],
    rapidRecall: [
      'sin(A ± B) = sin A cos B ± cos A sin B',
      'cos(A ± B) = cos A cos B ∓ sin A sin B (sign flips!)',
      'tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B)',
      'Allied: Odd π/2 changes co-function; Even π/2 keeps function; ASTC sets sign',
    ],
  },

  // ── MODULE 06 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-06',
    number: 6,
    title: 'Double, Triple and Half-Angle Identities',
    shortTitle: 'Double, Triple & Half Angles',
    priority: 'Very High',
    category: 'Multiple Angles',
    estimatedMinutes: 16,
    conceptSnapshot:
      'Double-angle identities express functions of 2x in terms of functions of x, obtained by setting B = A in the compound angle formulas. Cosine double-angle has three equivalent forms: cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x, which invert directly into the power-reduction (half-angle) identities. Triple-angle identities expand sin 3x and cos 3x in cubic polynomials. The Weierstrass substitution t = tan(x/2) parametrically rationalizes all trigonometric expressions into polynomials of t, a cornerstone technique for integration and algebraic equations.',
    definitions: [
      {
        term: 'Double-Angle Identities',
        definition:
          'Identities relating trigonometric functions of 2x to functions of x. Key forms include sin 2x = 2 sin x cos x and cos 2x = cos²x − sin²x.',
      },
      {
        term: 'Power-Reduction Identities',
        definition:
          'Identities that lower the exponent of squared trigonometric terms into linear double-angle terms: sin²x = (1 − cos 2x)/2 and cos²x = (1 + cos 2x)/2.',
      },
      {
        term: 'Weierstrass / Half-Angle Substitution',
        symbol: 't = \\tan(x/2)',
        definition:
          'A universal rational parametrization where sin x = 2t/(1 + t²), cos x = (1 − t²)/(1 + t²), and tan x = 2t/(1 − t²). Valid for x ≠ (2k + 1)π.',
      },
    ],
    formulas: [
      {
        id: 'double-angle-sin-cos',
        title: 'Double-Angle Formulas for Sine & Cosine',
        latex: '\\begin{aligned} &\\sin 2x = 2\\sin x\\cos x = \\frac{2\\tan x}{1+\\tan^2 x} \\\\ &\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x = \\frac{1-\\tan^2 x}{1+\\tan^2 x} \\end{aligned}',
      },
      {
        id: 'double-angle-tan',
        title: 'Double-Angle Formula for Tangent',
        latex: '\\tan 2x = \\frac{2\\tan x}{1 - \\tan^2 x}',
        condition: 'x \\neq (2k+1)\\frac{\\pi}{4}, \\; x \\neq (2k+1)\\frac{\\pi}{2}.',
      },
      {
        id: 'triple-angle-formulas',
        title: 'Triple-Angle Formulas (3x)',
        latex: '\\begin{aligned} &\\sin 3x = 3\\sin x - 4\\sin^3 x \\\\ &\\cos 3x = 4\\cos^3 x - 3\\cos x \\\\ &\\tan 3x = \\frac{3\\tan x - \\tan^3 x}{1 - 3\\tan^2 x} \\end{aligned}',
        meaning: 'Memory code: Sine is 3-4-3 (3 sin - 4 sin³); Cosine is 4-3-3 (4 cos³ - 3 cos).',
      },
      {
        id: 'half-angle-formulas',
        title: 'Half-Angle Formulas (x/2)',
        latex: '\\sin\\frac{x}{2} = \\pm\\sqrt{\\frac{1 - \\cos x}{2}}, \\quad \\cos\\frac{x}{2} = \\pm\\sqrt{\\frac{1 + \\cos x}{2}}, \\quad \\tan\\frac{x}{2} = \\frac{\\sin x}{1 + \\cos x} = \\frac{1 - \\cos x}{\\sin x}',
        condition: 'Sign in ± is determined strictly by the quadrant in which x/2 terminates.',
      },
    ],
    visualKey: 'double-half-angle',
    visualCaption:
      'Multiple & Submultiple Angles Lab: Interactive comparison of double (2x), triple (3x), half (x/2) values, and rational Weierstrass t = tan(x/2) coordinate mapping.',
    propertiesAndPatterns: [
      'cos 2x as a master converter: 1 + cos 2x = 2 cos²x (sums to cosine) and 1 − cos 2x = 2 sin²x (differences to sine). These two relations simplify radicals like √(1 ± cos 2x) instantly.',
      'Tangent half-angle without radicals: tan(x/2) = sin x / (1 + cos x) = (1 − cos x) / sin x has NO sign ambiguity (±). The sign of the fraction naturally matches the correct quadrant!',
      'Weierstrass substitution domain caveat: The substitution t = tan(x/2) cannot capture x = π, 3π, 5π, ... since tan(π/2) is undefined. In equations, x = (2k + 1)π must be verified independently.',
      'Triple-angle roots: The equation 4 cos³x − 3 cos x = c is cubic in cos x, yielding up to 3 roots in [0, π].',
    ],
    shortcuts: [
      {
        title: 'Simplifying √(1 + sin 2x) and √(1 − sin 2x)',
        technique:
          'Express 1 as sin²x + cos²x and sin 2x as 2 sin x cos x: 1 ± sin 2x = (cos x ± sin x)². Therefore, √(1 ± sin 2x) = |cos x ± sin x|.',
        latex: '\\sqrt{1 \\pm \\sin 2x} = |\\cos x \\pm \\sin x|',
      },
    ],
    microExamples: [
      {
        prompt: 'If tan x = 1/2, evaluate sin 2x and cos 2x.',
        steps: [
          'Step 1: Using parametric tan formulas: sin 2x = (2 tan x)/(1 + tan²x).',
          'Step 2: Substitute tan x = 1/2: sin 2x = 2(1/2) / (1 + 1/4) = 1 / (5/4) = 4/5.',
          'Step 3: Using cos 2x = (1 - tan²x)/(1 + tan²x): cos 2x = (1 - 1/4) / (1 + 1/4) = (3/4) / (5/4) = 3/5.',
        ],
        takeaway: 'Parametric tangent formulas bypass finding hypotenuse and individual sin x, cos x values.',
      },
      {
        prompt: 'Find the exact value of sin(22.5°) = sin(π/8).',
        steps: [
          'Step 1: 22.5° = 45°/2. In Quadrant I, sin is positive.',
          'Step 2: Apply half-angle: sin(22.5°) = +√[(1 - cos 45°)/2] = √[(1 - 1/√2)/2] = √[(√2 - 1)/(2√2)].',
          'Step 3: Rationalize: √[(2 - √2)/4] = √(2 - √2) / 2.',
        ],
        takeaway: 'Half-angle formula yields nested radicals for 22.5° and 67.5°.',
      },
    ],
    traps: [
      {
        id: 'trap-06-half-angle-sign',
        trap: 'Selecting the sign of ±√[(1 - cos x)/2] based on the quadrant of x instead of x/2.',
        whyWrong: 'The value being computed is sin(x/2), so its sign is governed entirely by where x/2 lies.',
        correction: 'If x = 300° (QIV), then x/2 = 150° (QII). Thus sin(x/2) > 0 and cos(x/2) < 0!',
      },
      {
        id: 'trap-06-abs-value-root',
        trap: 'Simplifying √(cos²x) as cos x without absolute value.',
        whyWrong: '√a² = |a|. When cos x < 0, √(cos²x) = -cos x.',
        correction: 'Always retain absolute values: √(cos²x) = |cos x|.',
      },
    ],
    rapidRecall: [
      'sin 2x = 2sin x cos x = 2t/(1+t²)',
      'cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x',
      '1 + cos 2x = 2cos²x,  1 − cos 2x = 2sin²x',
      'tan(x/2) = sin x / (1 + cos x) (no ± ambiguity)',
    ],
  },

  // ── MODULE 07 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-07',
    number: 7,
    title: 'Product-to-Sum and Sum-to-Product Identities',
    shortTitle: 'Product-Sum (C-D) Identities',
    priority: 'High',
    category: 'Transformation Identities',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Product-to-sum and sum-to-product (frequently called C-D formulas) are powerful algebraic mechanisms for factoring trigonometric sums into multiplicative products, and conversely for linearizing products into manageable terms. In calculus and physics, they explain acoustic beats and wave interference. In IISER IAT mathematics, they are indispensable for solving trigonometric equations, evaluating telescoping series, and proving factorization identities.',
    definitions: [
      {
        term: 'Product-to-Sum Transformation',
        definition:
          'Identities that convert products of two sinusoids into sums or differences of single sinusoids, derived by adding or subtracting the compound angle equations.',
      },
      {
        term: 'Sum-to-Product (C-D) Formulas',
        definition:
          'Identities obtained by setting A + B = C and A − B = D (so A = (C+D)/2 and B = (C-D)/2), converting sinusoidal additions into products of factors.',
      },
    ],
    formulas: [
      {
        id: 'product-to-sum-formulas',
        title: 'Product-to-Sum Identities',
        latex: '\\begin{aligned} &2\\sin A\\cos B = \\sin(A+B) + \\sin(A-B) \\\\ &2\\cos A\\sin B = \\sin(A+B) - \\sin(A-B) \\\\ &2\\cos A\\cos B = \\cos(A+B) + \\cos(A-B) \\\\ &2\\sin A\\sin B = \\cos(A-B) - \\cos(A+B) \\end{aligned}',
        meaning: 'Notice the reversed angle order cos(A - B) - cos(A + B) in the product of two sines.',
      },
      {
        id: 'sum-to-product-cd',
        title: 'Sum-to-Product (C-D) Identities',
        latex: '\\begin{aligned} &\\sin C + \\sin D = 2\\sin\\left(\\frac{C+D}{2}\\right)\\cos\\left(\\frac{C-D}{2}\\right) \\\\ &\\sin C - \\sin D = 2\\cos\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right) \\\\ &\\cos C + \\cos D = 2\\cos\\left(\\frac{C+D}{2}\\right)\\cos\\left(\\frac{C-D}{2}\\right) \\\\ &\\cos C - \\cos D = -2\\sin\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right) = 2\\sin\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{D-C}{2}\\right) \\end{aligned}',
      },
      {
        id: 'telescoping-cosine-product',
        title: 'Continuous Doubling Cosine Product Identity',
        latex: '\\cos\\theta\\cos 2\\theta\\cos 4\\theta \\cdots \\cos(2^{n-1}\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}',
        condition: '\\sin\\theta \\neq 0.',
        meaning: 'Derived by repeatedly multiplying and dividing by 2 sin θ.',
      },
    ],
    visualKey: 'product-sum',
    visualCaption:
      'Transformation & Superposition Lab: Dynamic wave interference simulator showing beat modulation envelopes cos((C-D)/2) and carrier frequencies sin((C+D)/2).',
    propertiesAndPatterns: [
      'The Crucial Negative Sign in cos C − cos D: The difference of two cosines yields −2 sin((C+D)/2) sin((C-D)/2). Forgetting this negative sign is one of the top five calculation errors in competitive exams.',
      'Symmetric Grouping in Multi-Term Sums: In sums like sin x + sin 3x + sin 5x, pair the outermost terms (sin x and sin 5x) first: sin 5x + sin x = 2 sin 3x cos 2x, creating a common factor of sin 3x!',
      'Telescoping Cosine Products: Any product of cosines whose angles double (θ, 2θ, 4θ, 8θ, ...) collapses into sin(2ⁿθ) / (2ⁿ sin θ).',
      'Converting Products to Linear Combinations: Essential for solving integrals in calculus: ∫ sin 5x cos 3x dx = ½ ∫ (sin 8x + sin 2x) dx.',
    ],
    shortcuts: [
      {
        title: 'Telescoping Product Rapid Evaluation',
        technique:
          'To evaluate cos 20° cos 40° cos 80°: n = 3, θ = 20°. Formula gives sin(2³ × 20°) / (2³ sin 20°) = sin 160° / (8 sin 20°). Since sin 160° = sin 20°, terms cancel to yield exactly 1/8!',
        latex: '\\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ = \\frac{\\sin(160^\\circ)}{8\\sin 20^\\circ} = \\frac{1}{8}',
      },
    ],
    microExamples: [
      {
        prompt: 'Simplify the fraction: (sin 5x + sin 3x) / (cos 5x + cos 3x).',
        steps: [
          'Step 1: Apply C-D formula to numerator: sin 5x + sin 3x = 2 sin((5x+3x)/2) cos((5x-3x)/2) = 2 sin 4x cos x.',
          'Step 2: Apply C-D formula to denominator: cos 5x + cos 3x = 2 cos((5x+3x)/2) cos((5x-3x)/2) = 2 cos 4x cos x.',
          'Step 3: Divide numerator by denominator: (2 sin 4x cos x) / (2 cos 4x cos x) = sin 4x / cos 4x = tan 4x.',
        ],
        takeaway: 'Sum-to-product transforms additions into products where like factors cancel cleanly.',
      },
      {
        prompt: 'Evaluate: cos 12° + cos 60° + cos 84°.',
        steps: [
          'Step 1: Notice cos 60° = 1/2. Group cos 84° + cos 12°.',
          'Step 2: Apply cos C + cos D: 2 cos((84°+12°)/2) cos((84°-12°)/2) = 2 cos 48° cos 36°.',
          'Step 3: Use known exact values or further product-sum transforms to evaluate composite angles.',
        ],
        takeaway: 'Always isolate standard angle values (like 60°) before applying C-D pairing.',
      },
    ],
    traps: [
      {
        id: 'trap-07-cos-difference-sign',
        trap: 'Writing cos C − cos D = +2 sin((C+D)/2) sin((C-D)/2).',
        whyWrong: 'The expansion of cos(A - B) - cos(A + B) gives +2 sin A sin B. When inverted with C = A + B, D = A - B, the sign reverses.',
        correction: 'Always include the minus sign: -2 sin((C+D)/2) sin((C-D)/2) or write sin((D-C)/2).',
      },
      {
        id: 'trap-07-missing-factor-2',
        trap: 'Writing sin A cos B = sin(A+B) + sin(A-B) without the factor of 1/2.',
        whyWrong: 'Adding the compound formulas yields 2 sin A cos B, not 1.',
        correction: 'sin A cos B = ½ [sin(A+B) + sin(A-B)].',
      },
    ],
    rapidRecall: [
      'sin C + sin D = 2 sin((C+D)/2) cos((C-D)/2)',
      'cos C − cos D = −2 sin((C+D)/2) sin((C-D)/2) (watch the minus!)',
      '2 sin A sin B = cos(A−B) − cos(A+B)',
      'cos θ cos 2θ ... cos 2ⁿ⁻¹θ = sin(2ⁿθ) / (2ⁿ sin θ)',
    ],
  },

  // ── MODULE 08 ──────────────────────────────────────────────────────────────
  {
    id: 'trig-mod-08',
    number: 8,
    title: 'Graphs of Trigonometric Functions',
    shortTitle: 'Graphs of the 6 Functions',
    priority: 'Very High',
    category: 'Graphical Analysis',
    estimatedMinutes: 16,
    conceptSnapshot:
      'Graphical literacy in trigonometry is critical for predicting solution counts, recognizing periodic bounds, and understanding asymptotic behavior. The six standard trigonometric functions fall into two categories: smooth continuous waves (sine and cosine, bounded within [−1, 1] with period 2π) and unbounded discontinuous functions punctuated by vertical asymptotes (tangent, cotangent with period π; secant, cosecant with period 2π). Vertical asymptotes occur precisely at the zeros of their respective denominator functions.',
    definitions: [
      {
        term: 'Vertical Asymptote',
        symbol: 'x = c',
        definition:
          'A vertical line x = c where |f(x)| → ∞ as x → c. Occurs wherever the denominator of a trigonometric ratio vanishes.',
        condition: 'Branches must never be connected across a vertical asymptote.',
      },
      {
        term: 'Zeros of a Trigonometric Function',
        definition:
          'Points on the x-axis where f(x) = 0. For sin x and tan x, zeros are at x = nπ; for cos x and cot x, zeros are at x = (2n + 1)π/2 (n ∈ ℤ).',
      },
    ],
    formulas: [
      {
        id: 'sine-cosine-graph-props',
        title: 'Sine & Cosine Graph Properties',
        latex: '\\begin{aligned} &y = \\sin x: \\text{Domain } \\mathbb{R}, \\; \\text{Range } [-1, 1], \\; T = 2\\pi, \\; \\text{Zeros: } n\\pi, \\; \\text{Max at } \\frac{\\pi}{2}+2n\\pi \\\\ &y = \\cos x: \\text{Domain } \\mathbb{R}, \\; \\text{Range } [-1, 1], \\; T = 2\\pi, \\; \\text{Zeros: } (2n+1)\\frac{\\pi}{2}, \\; \\text{Max at } 2n\\pi \\end{aligned}',
      },
      {
        id: 'tangent-cotangent-graph-props',
        title: 'Tangent & Cotangent Graph Properties',
        latex: '\\begin{aligned} &y = \\tan x: T = \\pi, \\; \\text{Asymptotes: } x = (2n+1)\\frac{\\pi}{2}, \\; \\text{Zeros: } n\\pi, \\; \\text{Strictly increasing on } \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right) \\\\ &y = \\cot x: T = \\pi, \\; \\text{Asymptotes: } x = n\\pi, \\; \\text{Zeros: } (2n+1)\\frac{\\pi}{2}, \\; \\text{Strictly decreasing on } (0, \\pi) \\end{aligned}',
      },
      {
        id: 'secant-cosecant-graph-props',
        title: 'Secant & Cosecant Graph Properties',
        latex: '\\begin{aligned} &y = \\sec x: T = 2\\pi, \\; \\text{Range } (-\\infty, -1] \\cup [1, \\infty), \\; \\text{Asymptotes: } x = (2n+1)\\frac{\\pi}{2}, \\; \\text{U-shaped branches} \\\\ &y = \\csc x: T = 2\\pi, \\; \\text{Range } (-\\infty, -1] \\cup [1, \\infty), \\; \\text{Asymptotes: } x = n\\pi, \\; \\text{U-shaped branches} \\end{aligned}',
      },
    ],
    visualKey: 'trig-graph-explorer',
    visualCaption:
      'Interactive Trigonometric Graphs: Explore waveforms, radian ticks, vertical asymptotes, discontinuities, and property cards for all 6 trigonometric functions.',
    propertiesAndPatterns: [
      'Tangent is strictly increasing on every open interval of continuity: d/dx(tan x) = sec²x > 0 for all defined x. However, tan x is NOT monotonic over its entire domain due to asymptotic jumps.',
      'Cotangent is strictly decreasing on every open interval of continuity: d/dx(cot x) = -csc²x < 0.',
      'Secant U-branches touch the cosine wave: The local minima of sec x (y = 1) touch the local maxima of cos x, and the local maxima of sec x (y = -1) touch the local minima of cos x.',
      'Phase Shift Between Sine and Cosine: The graph of cos x is identical to the graph of sin x shifted horizontally to the left by π/2: cos x = sin(x + π/2).',
    ],
    shortcuts: [
      {
        title: 'Zero and Extremum Alternation Pattern',
        technique:
          'For any standard sinusoidal wave: between any two consecutive zeros lies an extremum (peak or trough). The distance from a zero to the next peak is T/4 (a quarter period).',
        latex: '\\Delta x_{\\text{zero } \\to \\text{ peak}} = \\frac{T}{4} = \\frac{\\pi}{2}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the number of vertical asymptotes of y = tan(2x) in the interval [0, 2π].',
        steps: [
          'Step 1: Vertical asymptotes occur where the argument equals (2n + 1)π/2.',
          'Step 2: Set 2x = (2n + 1)π/2 ⇒ x = (2n + 1)π/4.',
          'Step 3: List solutions in [0, 2π]: x = π/4, 3π/4, 5π/4, 7π/4.',
          'Step 4: Total count = 4 vertical asymptotes.',
        ],
        takeaway: 'Argument scaling 2x doubles the frequency of asymptotes per unit length.',
      },
      {
        prompt: 'Determine the intervals where y = sec x is strictly positive.',
        steps: [
          'Step 1: sec x = 1/cos x > 0 when cos x > 0.',
          'Step 2: cos x > 0 in Quadrants I and IV: x ∈ (-π/2 + 2kπ, π/2 + 2kπ).',
          'Step 3: For [0, 2π], this corresponds to [0, π/2) ∪ (3π/2, 2π].',
        ],
        takeaway: 'Secant directly inherits its sign intervals from cosine.',
      },
    ],
    traps: [
      {
        id: 'trap-08-connecting-asymptote-branches',
        trap: 'Drawing tan x or cot x as a continuous line through vertical asymptotes.',
        whyWrong: 'Vertical asymptotes represent infinite discontinuities; as x → π/2⁻, tan x → +∞, but as x → π/2⁺, tan x → −∞.',
        correction: 'Never connect the positive branch of tan x to the negative branch across an asymptote.',
      },
      {
        id: 'trap-08-cot-zeros-vs-asymptotes',
        trap: 'Confusing the zeros of cot x with the zeros of tan x.',
        whyWrong: 'tan x = 0 at x = nπ (where sin x = 0). But cot x = cos x/sin x = 0 at x = (2n + 1)π/2 (where cos x = 0).',
        correction: 'Zeros of cot x occur at asymptotes of tan x, and vice-versa.',
      },
    ],
    rapidRecall: [
      'sin x, cos x: Domain ℝ, Range [-1, 1], Period 2π',
      'tan x: Period π, Asymptotes at x = (2n+1)π/2, Zeros at nπ',
      'cot x: Period π, Asymptotes at x = nπ, Zeros at (2n+1)π/2',
      'sec x, csc x: Range (-∞, -1] ∪ [1, ∞), Period 2π',
    ],
  },
];
