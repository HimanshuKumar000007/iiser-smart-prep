export interface ConceptMapSubConcept {
  id: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  isHighYield: boolean;
  formula?: string;
}

export interface ConceptMapModule {
  id: string;
  moduleNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  streamId: string;
  iconName: string;
  accentHex: string;
  accentBg: string;
  borderColor: string;
  readTabConceptIndex: number;
  keyFormula: string;
  examFrequency: 'Very High' | 'High' | 'Medium';
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  visualizerKey: 'ArgandPlanePolarVisualizer' | 'QuadraticRootsParabolaVisualizer' | 'CubeRootsOfUnityVisualizer' | 'WavyCurveMethodVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Complex Algebra & Modulus' | 'Polar Form & Roots of Unity' | 'Quadratic Equations & Vieta' | 'Inequalities & Sign Schemes';
  latex: string;
  variables: string;
  conditions: string;
  trap: string;
}

export interface ConceptBridge {
  id: string;
  sourceModule: string;
  targetChapter: string;
  relationship: string;
  takeaway: string;
}

export interface MicroChallenge {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export const STREAMS = [
  {
    id: 'stream_a',
    title: 'Algebra, Geometry & Polynomial Roots of Complex Numbers',
    shortDesc: 'Cartesian pairs, Argand plane vectors, Euler polar forms, triangle inequalities, and cube roots of unity',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  },
  {
    id: 'stream_b',
    title: 'Quadratic Dynamics, Vieta Relations & Inequalities',
    shortDesc: 'Discriminant nature, Vieta symmetric functions, parabola sign behavior, and Wavy Curve rational inequality solutions',
    accentColor: '#38BDF8',
    borderColor: '#0284C7'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Complex Algebra, Cartesian Form & Conjugates',
    shortTitle: 'Complex Algebra',
    description:
      'Imaginary unit i = √(-1), Cartesian form z = a + ib, arithmetic operations, conjugate z̄ = a - ib, modulus |z| = √(a² + b²), and triangle inequalities.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#A855F7',
    accentBg: 'rgba(168,85,247,0.15)',
    borderColor: '#9333EA',
    readTabConceptIndex: 0,
    keyFormula: 'z \\bar{z} = |z|^2, \\quad ||z_1| - |z_2|| \\le |z_1 + z_2| \\le |z_1| + |z_2|',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'ArgandPlanePolarVisualizer',
    corePrinciples: [
      'The imaginary unit satisfies i² = -1, i³ = -i, i⁴ = 1; for any integer k, i⁴ᵏ⁺ʳ = iʳ.',
      'Conjugate z̄ = a - ib reflects z across the real axis; Re(z) = (z + z̄)/2 and Im(z) = (z - z̄)/(2i).',
      'Triangle Inequality: The length of any side of a triangle cannot exceed the sum of the other two sides: |z₁ + z₂| ≤ |z₁| + |z₂|.'
    ],
    pitfalls: [
      'Writing √(-a) · √(-b) = √(ab). This identity is valid ONLY when at least one radicand is non-negative! For negative numbers, √(-2) · √(-3) = (i√2)(i√3) = i²√6 = -√6, NOT +√6.',
      'Assuming Im(z) includes i: If z = 3 + 4i, Im(z) is strictly the real coefficient 4, not 4i.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Powers of i & Cartesian Definition',
        shortCue: 'i = √(-1), z = a + ib, periodic modulo 4',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'i^{4k} = 1, \\quad i^{4k+1} = i, \\quad i^{4k+2} = -1, \\quad i^{4k+3} = -i'
      },
      {
        id: 'c1_2',
        title: 'Conjugate & Modulus Invariants',
        shortCue: 'z̄ = a - ib, |z|² = z z̄, |z₁z₂| = |z₁||z₂|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'z \\bar{z} = |z|^2, \\quad \\overline{z_1 z_2} = \\bar{z}_1 \\bar{z}_2'
      },
      {
        id: 'c1_3',
        title: 'Triangle Inequalities in the Complex Plane',
        shortCue: 'Lower & upper bounds for vector magnitudes',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '||z_1| - |z_2|| \\le |z_1 \\pm z_2| \\le |z_1| + |z_2|'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Polar Representation, Argument & Complex Geometry',
    shortTitle: 'Polar & Geometry',
    description:
      'Euler polar form z = r e^{iθ} = r(cos θ + i sin θ), principal argument Arg(z) ∈ (-π, π], Argand loci (circles |z - z₀| = r, perpendicular bisectors).',
    streamId: 'stream_a',
    iconName: 'Activity',
    accentHex: '#EC4899',
    accentBg: 'rgba(236,72,153,0.15)',
    borderColor: '#DB2777',
    readTabConceptIndex: 1,
    keyFormula: 'z = r(\\cos \\theta + i \\sin \\theta) = r e^{i\\theta}, \\quad \\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2) + 2k\\pi',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'ArgandPlanePolarVisualizer',
    corePrinciples: [
      'Every complex number z ≠ 0 has a unique polar representation z = r(cos θ + i sin θ) where r = |z| and θ = Arg(z) ∈ (-π, π].',
      'Multiplication by e^{iα} rotates vector z counter-clockwise by angle α without altering its magnitude.',
      'Geometric locus |z - z₁| = |z - z₂| represents the perpendicular bisector of the line segment joining z₁ and z₂.'
    ],
    pitfalls: [
      'Misidentifying quadrant for Arg(z): For z = -1 - i (3rd quadrant), Arg(z) is -3π/4 (or -135°), NOT +π/4.',
      'Arg(0) is completely undefined because the origin has zero length and no defined angular direction.'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Euler Polar Form & Angular Coordinates',
        shortCue: 'z = r(cos θ + i sin θ) = r e^{iθ}',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'r = \\sqrt{a^2 + b^2}, \\quad \\theta = \\text{atan2}(b, a)'
      },
      {
        id: 'c2_2',
        title: 'Principal Argument Bounds (-π, π]',
        shortCue: 'Quadrant-dependent arctan corrections',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '-\\pi < \\text{Arg}(z) \\le \\pi'
      },
      {
        id: 'c2_3',
        title: 'Argand Plane Geometric Loci',
        shortCue: 'Circles |z - z₀| = r, perpendicular bisectors',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '|z - z_1| = |z - z_2| \\implies \\text{Perpendicular Bisector}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Cube Roots of Unity & Fundamental Theorem of Algebra',
    shortTitle: 'Roots of Unity & FTA',
    description:
      'Roots of z³ = 1 (1, ω, ω²), algebraic identities 1 + ω + ω² = 0, De Moivre theorem, and the Fundamental Theorem of Algebra (n roots).',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#10B981',
    accentBg: 'rgba(16,185,129,0.15)',
    borderColor: '#059669',
    readTabConceptIndex: 2,
    keyFormula: '1 + \\omega + \\omega^2 = 0, \\quad \\omega^3 = 1, \\quad (\\cos \\theta + i \\sin \\theta)^n = \\cos n\\theta + i \\sin n\\theta',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'CubeRootsOfUnityVisualizer',
    corePrinciples: [
      'The equation z³ = 1 has 3 roots: 1, ω = e^{i 2π/3} = (-1 + i√3)/2, and ω² = e^{i 4π/3} = (-1 - i√3)/2.',
      'The cube roots form an equilateral triangle inscribed inside the unit circle |z| = 1.',
      'Fundamental Theorem of Algebra: Every polynomial P(z) = aₙ zⁿ + ... + a₀ (aₙ ≠ 0) of degree n has exactly n complex roots counting multiplicity.'
    ],
    pitfalls: [
      'Confusing ω with i. ω satisfies ω³ = 1 and 1 + ω + ω² = 0, while i satisfies i² = -1 and i⁴ = 1.',
      'Applying De Moivre\'s theorem when the form is not cos θ + i sin θ (e.g., sin θ + i cos θ must first be converted).'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Cube Roots of Unity (1, ω, ω²)',
        shortCue: '1 + ω + ω² = 0 and ω³ = 1',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\omega = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}, \\quad \\omega^2 = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}'
      },
      {
        id: 'c3_2',
        title: "De Moivre's Theorem for Powers",
        shortCue: '(cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '(e^{i\\theta})^n = e^{i n\\theta}'
      },
      {
        id: 'c3_3',
        title: 'Fundamental Theorem of Algebra',
        shortCue: 'Degree n polynomial has exactly n complex roots',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Quadratic Equations, Discriminant & Root Characterization',
    shortTitle: 'Quadratic Solutions',
    description:
      'Standard form ax² + bx + c = 0, discriminant D = b² - 4ac, nature of roots (real/distinct, real/equal, complex conjugate), and vertex geometry.',
    streamId: 'stream_b',
    iconName: 'Activity',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56,189,248,0.15)',
    borderColor: '#0284C7',
    readTabConceptIndex: 3,
    keyFormula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\quad D = b^2 - 4ac, \\quad \\text{Vertex} = \\left(-\\frac{b}{2a}, -\\frac{D}{4a}\\right)',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'QuadraticRootsParabolaVisualizer',
    corePrinciples: [
      'If coefficients a, b, c are real: D > 0 ⟹ 2 real distinct roots; D = 0 ⟹ 1 real repeated root (parabola touches x-axis); D < 0 ⟹ 2 non-real complex conjugate roots.',
      'If coefficients are rational and D is not a perfect square, roots occur in irrational conjugate pairs (p + √q and p - √q).',
      'Sign Theorem: If a > 0 and D < 0, then ax² + bx + c > 0 for all x ∈ ℝ (parabola lies strictly above x-axis).'
    ],
    pitfalls: [
      'Assuming complex roots are conjugates when coefficients are non-real! The conjugate root theorem applies ONLY when coefficients a, b, c are strictly real.',
      'Dividing by a without checking a ≠ 0. If a = 0, the equation reduces to a linear equation bx + c = 0.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Quadratic Formula & Nature of Discriminant D',
        shortCue: 'D > 0 (distinct), D = 0 (repeated), D < 0 (conjugate)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'D = b^2 - 4ac'
      },
      {
        id: 'c4_2',
        title: 'Parabola Geometry & Vertex Coordinates',
        shortCue: 'Extreme value occurs at x = -b/(2a) with value -D/(4a)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'x_v = -\\frac{b}{2a}, \\quad y_v = -\\frac{D}{4a}'
      },
      {
        id: 'c4_3',
        title: 'Definite Sign Theorem (f(x) > 0 ∀ x ∈ ℝ)',
        shortCue: 'a > 0 and D < 0 guarantees strictly positive parabola',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'ax^2 + bx + c > 0 \\; \\forall x \\in \\mathbb{R} \\iff a > 0 \\land D < 0'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: "Vieta's Relations, Symmetric Roots & Common Roots",
    shortTitle: "Vieta's Relations",
    description:
      'Sum and product of roots (α + β = -b/a, αβ = c/a), symmetric functions (α² + β², α³ + β³), root difference |α - β| = √D / |a|, and common root criteria.',
    streamId: 'stream_b',
    iconName: 'Grid',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.15)',
    borderColor: '#D97706',
    readTabConceptIndex: 4,
    keyFormula: '\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha \\beta = \\frac{c}{a}, \\quad |\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'QuadraticRootsParabolaVisualizer',
    corePrinciples: [
      'Vieta\'s relations connect roots directly to polynomial coefficients: Sum S = -b/a, Product P = c/a. Equation is x² - Sx + P = 0.',
      'Symmetric functions: α² + β² = (α + β)² - 2αβ = S² - 2P; α³ + β³ = (α + β)³ - 3αβ(α + β) = S³ - 3SP.',
      'Common root condition between a₁x² + b₁x + c₁ = 0 and a₂x² + b₂x + c₂ = 0 is obtained by cross-multiplication determinant elimination.'
    ],
    pitfalls: [
      'Missing the negative sign in sum of roots: α + β = -b/a, NOT +b/a.',
      'Two common roots: If both roots are common, the coefficients must be strictly proportional: a₁/a₂ = b₁/b₂ = c₁/c₂.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: "Vieta's Sum & Product Formulas",
        shortCue: 'α + β = -b/a and αβ = c/a',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'x^2 - (\\alpha + \\beta)x + \\alpha \\beta = 0'
      },
      {
        id: 'c5_2',
        title: 'Symmetric Functions & Root Differences',
        shortCue: '|α - β| = √((α+β)² - 4αβ) = √D / |a|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '|\\alpha - \\beta| = \\frac{\\sqrt{b^2 - 4ac}}{|a|}'
      },
      {
        id: 'c5_3',
        title: 'Common Root Determinant Condition',
        shortCue: '(c₁a₂ - c₂a₁)² = (a₁b₂ - a₂b₁)(b₁c₂ - b₂c₁)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Linear & Rational Inequalities & The Wavy Curve Method',
    shortTitle: 'Inequalities & Wavy Curve',
    description:
      'Inequality properties (multiplying by negative flips sign), absolute value inequalities (|x| ≤ a vs |x| ≥ a), and the Wavy Curve / Sign Scheme algorithm.',
    streamId: 'stream_b',
    iconName: 'GitBranch',
    accentHex: '#EAB308',
    accentBg: 'rgba(234,179,8,0.15)',
    borderColor: '#CA8A04',
    readTabConceptIndex: 5,
    keyFormula: '|x| \\le a \\iff -a \\le x \\le a, \\quad |x| \\ge a \\iff x \\le -a \\lor x \\ge a',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'WavyCurveMethodVisualizer',
    corePrinciples: [
      'Multiplying or dividing both sides of an inequality by a negative number reverses the direction of the inequality sign: a < b ⟹ -a > -b.',
      'Absolute value boundaries: |x| ≤ a ⟺ -a ≤ x ≤ a; |x| ≥ a ⟺ x ≤ -a or x ≥ a (for a > 0).',
      'Wavy Curve Method: Factor expression into linear factors (x - rᵢ). Mark roots on number line. Rightmost region is positive (+). Curve alternates sign at odd powers, stays on same side at even powers.'
    ],
    pitfalls: [
      'Cross-multiplying inequalities by an expression containing x: You CANNOT cross-multiply by (x - 2) because its sign is unknown! Move terms to one side and find common denominator instead.',
      'Including denominator roots in non-strict inequalities (≥ 0): Denominator roots cause division by zero and are ALWAYS hollow / excluded.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Inequality Axioms & Sign Reversal',
        shortCue: 'Multiplying by negative flips sign: x < y ⟹ -x > -y',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'a < b \\land c < 0 \\implies ac > bc'
      },
      {
        id: 'c6_2',
        title: 'Absolute Value Double Inequalities',
        shortCue: '|x - k| ≤ a ⟺ k - a ≤ x ≤ k + a',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '|x| \\le a \\iff -a \\le x \\le a'
      },
      {
        id: 'c6_3',
        title: 'Wavy Curve Algorithm for Rational Functions',
        shortCue: 'Sign changes across odd multiplicity roots; bounces on even',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'P(x)/Q(x) \\gtrless 0 \\implies Q(x) \\neq 0'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Cartesian to Polar Euler Transformation',
    category: 'Complex Algebra & Modulus',
    latex: 'z = a + ib = r(\\cos \\theta + i \\sin \\theta) = r e^{i\\theta}',
    variables: 'r = \\sqrt{a^2 + b^2}, \\quad \\theta = \\text{Arg}(z) \\in (-\\pi, \\pi]',
    conditions: 'Valid for all non-zero complex numbers.',
    trap: 'For z = 0, magnitude is 0 and argument is completely undefined.'
  },
  {
    id: 'f2',
    name: 'Triangle Inequality in the Complex Plane',
    category: 'Complex Algebra & Modulus',
    latex: '||z_1| - |z_2|| \\le |z_1 + z_2| \\le |z_1| + |z_2|',
    variables: 'z₁, z₂ ∈ ℂ',
    conditions: 'Equality on the right holds iff z₁ and z₂ have the same argument (collinear rays).',
    trap: 'Maximum of |z₁ + z₂| is |z₁| + |z₂|; minimum is ||z₁| - |z₂||.'
  },
  {
    id: 'f3',
    name: 'Cube Roots of Unity Fundamental Identities',
    category: 'Polar Form & Roots of Unity',
    latex: '1 + \\omega + \\omega^2 = 0, \\quad \\omega^3 = 1, \\quad \\bar{\\omega} = \\omega^2',
    variables: 'ω = e^{i 2π/3} = (-1 + i√3)/2, ω² = (-1 - i√3)/2',
    conditions: 'Roots of the cyclotomic polynomial z³ - 1 = (z - 1)(z² + z + 1) = 0.',
    trap: '1 + ωⁿ + ω²ⁿ = 3 when n is a multiple of 3; equals 0 for all other integers.'
  },
  {
    id: 'f4',
    name: "De Moivre's Power Theorem",
    category: 'Polar Form & Roots of Unity',
    latex: '(\\cos \\theta + i \\sin \\theta)^n = \\cos(n\\theta) + i \\sin(n\\theta)',
    variables: 'θ ∈ ℝ, n ∈ ℤ (or rational)',
    conditions: 'Expression must be strictly in standard cos θ + i sin θ form.',
    trap: '(cos θ - i sin θ)ⁿ = cos(nθ) - i sin(nθ) = cos(-nθ) + i sin(-nθ).'
  },
  {
    id: 'f5',
    name: 'Quadratic Formula & Root Difference',
    category: 'Quadratic Equations & Vieta',
    latex: 'x = \\frac{-b \\pm \\sqrt{D}}{2a}, \\quad |\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}',
    variables: 'D = b² - 4ac, a ≠ 0',
    conditions: 'Real coefficients a, b, c.',
    trap: 'If D < 0, roots are complex conjugates: α, β = (-b ± i√|D|)/(2a).'
  },
  {
    id: 'f6',
    name: "Vieta's Elementary Symmetric Relations",
    category: 'Quadratic Equations & Vieta',
    latex: '\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha \\beta = \\frac{c}{a}, \\quad \\alpha^2 + \\beta^2 = \\left(-\\frac{b}{a}\\right)^2 - 2\\frac{c}{a}',
    variables: 'α, β: roots of ax² + bx + c = 0',
    conditions: 'a ≠ 0.',
    trap: 'Notice the minus sign: Sum = -b/a, Product = +c/a.'
  },
  {
    id: 'f7',
    name: 'Condition for Positive Definite Quadratic',
    category: 'Quadratic Equations & Vieta',
    latex: 'ax^2 + bx + c > 0 \\; \\forall x \\in \\mathbb{R} \\iff a > 0 \\land D < 0',
    variables: 'a, b, c ∈ ℝ',
    conditions: 'Quadratic expression never crosses or touches x-axis.',
    trap: 'For f(x) ≥ 0 for all x ∈ ℝ, the condition is a > 0 and D ≤ 0.'
  },
  {
    id: 'f8',
    name: 'Absolute Value Double Inequality',
    category: 'Inequalities & Sign Schemes',
    latex: '|x - k| \\le a \\iff k - a \\le x \\le k + a \\quad (a > 0)',
    variables: 'x, k ∈ ℝ, a > 0',
    conditions: 'Distance of x from center k is bounded by radius a.',
    trap: 'If a < 0, |x| ≤ a has NO real solution (empty set ∅).'
  },
  {
    id: 'f9',
    name: 'Common Root Cross-Multiplication Invariant',
    category: 'Quadratic Equations & Vieta',
    latex: '(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)',
    variables: 'Equations a₁x² + b₁x + c₁ = 0 and a₂x² + b₂x + c₂ = 0',
    conditions: 'Exactly one common root exists.',
    trap: 'If BOTH roots are common, coefficients are strictly proportional: a₁/a₂ = b₁/b₂ = c₁/c₂.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Argand Plane Geometry',
    targetChapter: 'Vector Algebra & 3D Geometry',
    relationship: 'A complex number z = x + iy is isomorphic to 2D vector r = xî + yĵ; vector addition mirrors complex addition, and dot/cross products relate to Re(z₁z̄₂) and Im(z₁z̄₂).',
    takeaway: 'Argand vectors simplify 2D rotation geometry via scalar multiplication by e^{iθ}.'
  },
  {
    id: 'b2',
    sourceModule: 'Roots of Unity',
    targetChapter: 'Trigonometry & Series',
    relationship: 'Cube and n-th roots of unity sum to zero, creating powerful trigonometric summation identities like Σ cos(2kπ/n) = 0.',
    takeaway: 'Roots of unity form regular n-gon vertices inscribed inside the unit circle.'
  },
  {
    id: 'b3',
    sourceModule: 'Quadratic Parabola Vertex',
    targetChapter: 'Application of Derivatives (AoD)',
    relationship: 'The vertex of f(x) = ax² + bx + c at x = -b/(2a) is precisely the critical point where derivative f\'(x) = 2ax + b = 0.',
    takeaway: 'Quadratic vertex geometry is the algebraic precursor to calculus optimization.'
  },
  {
    id: 'b4',
    sourceModule: 'Wavy Curve Method',
    targetChapter: 'Functions & Calculus (Monotonicity)',
    relationship: 'Solving f\'(x) > 0 via the Wavy Curve determines intervals of strict increase, while f\'\'(x) > 0 determines concavity.',
    takeaway: 'The sign scheme is the universal tool for analyzing function monotonicity.'
  },
  {
    id: 'b5',
    sourceModule: 'Fundamental Theorem of Algebra',
    targetChapter: 'Integration by Partial Fractions',
    relationship: 'Every real polynomial factorizes completely into linear and irreducible quadratic factors over ℝ, enabling partial fraction integration.',
    takeaway: 'Complex factorization guarantees that all rational functions can be integrated in closed form.'
  },
  {
    id: 'b6',
    sourceModule: 'Linear Inequalities',
    targetChapter: 'Linear Programming',
    relationship: 'Systems of linear inequalities in one and two variables bound convex polygonal feasible regions on the Cartesian plane.',
    takeaway: 'Feasible region vertices dictate optimal solutions under linear constraints.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'If |z - 4/z| = 2, what is the MAXIMUM possible value of |z|?',
    options: ['√5 - 1', '√5 + 1', '2√5', '4'],
    correctIndex: 1,
    explanation:
      'Using the triangle inequality: |z| = |(z - 4/z) + 4/z| ≤ |z - 4/z| + 4/|z| = 2 + 4/|z|. Letting r = |z| > 0: r ≤ 2 + 4/r ⟹ r² - 2r - 4 ≤ 0. Solving the quadratic boundary: r = (2 ± √(4 + 16))/2 = 1 ± √5. Since r > 0, the maximum possible value of |z| is 1 + √5.',
    topicTag: 'Triangle Inequality Extrema'
  },
  {
    id: 'mc2',
    question:
      'If ω is a non-real complex cube root of unity, what is the value of (1 - ω + ω²)⁵ + (1 + ω - ω²)⁵?',
    options: ['32', '-32', '64', '-64'],
    correctIndex: 0,
    explanation:
      'Recall 1 + ω + ω² = 0. Thus, 1 + ω² = -ω and 1 + ω = -ω². Substitute into the expression: (1 - ω + ω²)⁵ = (-ω - ω)⁵ = (-2ω)⁵ = -32 ω⁵ = -32 ω² (since ω⁵ = ω³·ω² = ω²). Similarly, (1 + ω - ω²)⁵ = (-ω² - ω²)⁵ = (-2ω²)⁵ = -32 ω¹⁰ = -32 ω (since ω¹⁰ = ω). Summing both: -32(ω² + ω) = -32(-1) = +32.',
    topicTag: 'Cube Roots of Unity Identities'
  },
  {
    id: 'mc3',
    question:
      'For what values of parameter m does the quadratic expression (m - 1)x² - 2(m - 1)x + 1 remain strictly POSITIVE for all real x?',
    options: ['m > 1', '1 < m < 2', 'm < 1 or m > 2', 'm ≥ 2'],
    correctIndex: 1,
    explanation:
      'For a quadratic ax² + bx + c to be strictly positive for all x ∈ ℝ, two conditions must hold: a > 0 and D < 0. (1) Coefficient of x²: a = m - 1 > 0 ⟹ m > 1. (2) Discriminant: D = [-2(m - 1)]² - 4(m - 1)(1) = 4(m - 1)² - 4(m - 1) = 4(m - 1)[(m - 1) - 1] = 4(m - 1)(m - 2) < 0. For D < 0, the roots are 1 and 2, so 1 < m < 2. Combining both conditions yields 1 < m < 2.',
    topicTag: 'Positive Definite Quadratic Conditions'
  },
  {
    id: 'mc4',
    question:
      'If the roots of x² - bx + c = 0 are two consecutive integers, what is the value of b² - 4c?',
    options: ['0', '1', '2', '4'],
    correctIndex: 1,
    explanation:
      'Let the consecutive integer roots be α and α + 1. The difference between the roots is |α - β| = |α - (α + 1)| = 1. By the root difference formula: |α - β| = √D / |a| = √(b² - 4c) / 1 = 1. Squaring both sides yields b² - 4c = 1² = 1.',
    topicTag: 'Vieta Symmetric Differences'
  },
  {
    id: 'mc5',
    question:
      'What is the solution set of the inequality (x - 1)² (x + 3) / (x - 2) ≤ 0 ?',
    options: [
      '[-3, 2)',
      '[-3, 1] ∪ (2, ∞)',
      '(-3, 2)',
      '[-3, 2] \\ {1}'
    ],
    correctIndex: 0,
    explanation:
      'Critical points: x = -3 (odd power, numerator, included), x = 1 (even power 2, numerator, included), x = 2 (odd power, denominator, ALWAYS excluded). (1) For x > 2: positive (+). (2) For 1 < x < 2: negative (-). (3) At x = 1: factor (x-1)² = 0, so value is 0 (satisfies ≤ 0). (4) For -3 < x < 1: negative (-). (5) At x = -3: value is 0 (satisfies ≤ 0). (6) For x < -3: positive (+). Thus, the expression is ≤ 0 continuously on the closed-open interval [-3, 2).',
    topicTag: 'Wavy Curve with Even Multiplicity'
  }
];
