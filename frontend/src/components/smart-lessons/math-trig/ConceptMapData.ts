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
  visualizerKey: 'UnitCircleTrigVisualizer' | 'SineCosineWaveGraphVisualizer' | 'InverseTrigBranchVisualizer' | 'GeneralSolutionTrigVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Angle Measures & Unit Circle' | 'Compound & Multiple Angles' | 'Trigonometric Equations' | 'Inverse Trigonometric Branches';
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
    title: 'Direct Trigonometric Functions, Identities & Equations',
    shortDesc: 'Radian conversions, unit circle coordinates, compound angle expansions, and periodic equation general solutions',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Inverse Trigonometric Functions & Harmonic Waves',
    shortDesc: 'Principal value branches, inverse trigonometric identities, domain restrictions, and periodic curve sketching',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Angle Measures, Radian Conversion & Unit Circle',
    shortTitle: 'Angle Measures & Circle',
    description:
      'Degree to radian conversion (π rad = 180°), arc length l = rθ, unit circle coordinates (cos θ, sin θ), ASTC quadrant rule, and fundamental Pythagorean identities.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6,182,212,0.15)',
    borderColor: '#0891B2',
    readTabConceptIndex: 0,
    keyFormula: 'l = r\\theta, \\quad \\cos^2\\theta + \\sin^2\\theta = 1, \\quad 1 + \\tan^2\\theta = \\sec^2\\theta',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'UnitCircleTrigVisualizer',
    corePrinciples: [
      '1 radian is the angle subtended by an arc of length equal to radius: 1 rad = 180°/π ≈ 57° 17′ 45″.',
      'On the unit circle (r = 1), point P has Cartesian coordinates (cos θ, sin θ); tan θ is the slope of radius line OP.',
      'ASTC rule: All positive in Quad I; Sine positive in Quad II; Tangent positive in Quad III; Cosine positive in Quad IV.'
    ],
    pitfalls: [
      'Using angles in degrees in the arc length formula l = rθ or sector area A = (1/2)r²θ. θ MUST strictly be in radians!',
      'Confusing sec²θ - tan²θ = 1 with tan²θ - sec²θ. Remember 1 + tan²θ = sec²θ.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Degree & Radian Relationship',
        shortCue: 'π radians = 180°, l = rθ, Area = (1/2)r²θ',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '1 \\text{ rad} = \\frac{180^\\circ}{\\pi}, \\quad l = r\\theta'
      },
      {
        id: 'c1_2',
        title: 'Unit Circle Coordinates & ASTC Signs',
        shortCue: 'P = (cos θ, sin θ), quadrant sign conventions',
        hasFormula: false,
        hasTrap: false,
        isHighYield: true
      },
      {
        id: 'c1_3',
        title: 'Fundamental Pythagorean Identities',
        shortCue: 'cos²θ + sin²θ = 1, 1 + tan²θ = sec²θ',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '1 + \\tan^2\\theta = \\sec^2\\theta, \\quad 1 + \\cot^2\\theta = \\csc^2\\theta'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Compound, Multiple & Sub-Multiple Angle Identities',
    shortTitle: 'Compound & Multiples',
    description:
      'Addition formulas cos(A ± B), sin(A ± B), tan(A ± B), double angle formulas sin 2θ, cos 2θ, triple angle expansions, and half-angle rational forms.',
    streamId: 'stream_a',
    iconName: 'Activity',
    accentHex: '#10B981',
    accentBg: 'rgba(16,185,129,0.15)',
    borderColor: '#059669',
    readTabConceptIndex: 1,
    keyFormula: '\\cos(A + B) = \\cos A \\cos B - \\sin A \\sin B, \\quad \\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'UnitCircleTrigVisualizer',
    corePrinciples: [
      'cos(A + B) features a minus sign between terms: cos A cos B - sin A sin B.',
      'cos 2θ = cos²θ - sin²θ = 2cos²θ - 1 = 1 - 2sin²θ = (1 - tan²θ)/(1 + tan²θ). This allows linearizing powers: cos²θ = (1 + cos 2θ)/2.',
      'sin 3θ = 3sin θ - 4sin³θ, and cos 3θ = 4cos³θ - 3cos θ.'
    ],
    pitfalls: [
      'Sign error in tan(A - B): tan(A - B) = (tan A - tan B)/(1 + tan A tan B). Do not mix signs between numerator and denominator.',
      'Forgetting that 1 - cos 2θ = 2sin²θ, while 1 + cos 2θ = 2cos²θ.'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Compound Angle Expansion Formulas',
        shortCue: 'cos(A ± B), sin(A ± B), tan(A ± B)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sin(A \\pm B) = \\sin A \\cos B \\pm \\cos A \\sin B'
      },
      {
        id: 'c2_2',
        title: 'Double & Triple Angle Power Linearization',
        shortCue: 'cos 2θ forms, power reduction cos²θ = (1+cos 2θ)/2',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\cos 2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta'
      },
      {
        id: 'c2_3',
        title: 'Universal Half-Angle Tangent Substitutions',
        shortCue: 'Expressing sin 2θ, cos 2θ rationally in tan θ',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\cos 2\\theta = \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}, \\quad \\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta}'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Transformation Formulas & Product-Sum Dualities',
    shortTitle: 'Sum-to-Product Laws',
    description:
      'Sum-to-product rules (sin C + sin D), product-to-sum rules (2 cos A cos B), and linear trigonometric extrema a cos θ + b sin θ ∈ [-√(a²+b²), √(a²+b²)].',
    streamId: 'stream_a',
    iconName: 'Grid',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56,189,248,0.15)',
    borderColor: '#0284C7',
    readTabConceptIndex: 2,
    keyFormula: '\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}, \\quad \\max(a\\cos\\theta + b\\sin\\theta) = \\sqrt{a^2 + b^2}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'SineCosineWaveGraphVisualizer',
    corePrinciples: [
      'Transformation formulas convert additive harmonics into multiplicative beat products.',
      'cos C - cos D = -2 sin((C+D)/2) sin((C-D)/2) = 2 sin((C+D)/2) sin((D-C)/2). Notice the negative sign or flipped difference!',
      'Any linear combination a cos θ + b sin θ can be rewritten as r cos(θ - φ) where r = √(a² + b²) and tan φ = b/a.'
    ],
    pitfalls: [
      'Missing the minus sign in cos C - cos D: cos C - cos D is NOT 2 sin(...) sin(...); it is -2 sin(...) sin(...).',
      'Assuming a cos θ + b sin θ has no bound. Its minimum is strictly -√(a²+b²) and maximum is +√(a²+b²).'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Sum-to-Product Formulas (C & D)',
        shortCue: 'sin C ± sin D and cos C ± cos D formulas',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}'
      },
      {
        id: 'c3_2',
        title: 'Product-to-Sum Inverse Transformations',
        shortCue: '2 cos A cos B = cos(A+B) + cos(A-B)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '2\\sin A \\cos B = \\sin(A+B) + \\sin(A-B)'
      },
      {
        id: 'c3_3',
        title: 'Extrema of Linear Combination a cos θ + b sin θ',
        shortCue: 'Amplitude r = √(a² + b²), phase shift φ = atan(b/a)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '-\\sqrt{a^2+b^2} \\le a\\cos\\theta + b\\sin\\theta \\le \\sqrt{a^2+b^2}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Trigonometric Equations & General Solutions',
    shortTitle: 'Trig Equations',
    description:
      'Principal solutions in [0, 2π), general solution lattices: sin θ = sin α, cos θ = cos α, tan θ = tan α, and solving a cos θ + b sin θ = c.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.15)',
    borderColor: '#D97706',
    readTabConceptIndex: 3,
    keyFormula: '\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n \\alpha, \\quad \\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'GeneralSolutionTrigVisualizer',
    corePrinciples: [
      'Principal solutions are restricted to [0, 2π). There are generally exactly 2 principal solutions for any non-zero value in [-1, 1].',
      'General solutions encapsulate periodic infinite roots: sin θ = 0 ⟹ θ = nπ; cos θ = 0 ⟹ θ = (2n + 1)π/2.',
      'Equation a cos θ + b sin θ = c has real solutions iff |c| ≤ √(a² + b²).'
    ],
    pitfalls: [
      'Dividing an equation by a trigonometric term like cos θ or sin θ without checking if it can be zero. This discards valid roots!',
      'Squaring both sides of a trig equation introducing extraneous roots without back-substituting to verify.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'General Solutions of Standard Equalities',
        shortCue: 'sin θ = sin α, cos θ = cos α, tan θ = tan α',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha'
      },
      {
        id: 'c4_2',
        title: 'Squaring & Extraneous Root Diagnostics',
        shortCue: 'Check domain and eliminate invalid branch solutions',
        hasFormula: false,
        hasTrap: true,
        isHighYield: true
      },
      {
        id: 'c4_3',
        title: 'Auxiliary Angle Method for a cos θ + b sin θ = c',
        shortCue: 'Divide by √(a² + b²) to form cos(θ - φ) = c/r',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '|c| \\le \\sqrt{a^2 + b^2} \\implies \\text{Real solutions exist}'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Inverse Trigonometric Principal Branches',
    shortTitle: 'Inverse Trig Branches',
    description:
      'Domain restrictions ensuring bijectivity: sin⁻¹x : [-1, 1] ➔ [-π/2, π/2], cos⁻¹x : [-1, 1] ➔ [0, π], tan⁻¹x : ℝ ➔ (-π/2, π/2), and S-curve graphs.',
    streamId: 'stream_b',
    iconName: 'GitBranch',
    accentHex: '#A855F7',
    accentBg: 'rgba(168,85,247,0.15)',
    borderColor: '#9333EA',
    readTabConceptIndex: 4,
    keyFormula: '\\sin^{-1}(x) + \\cos^{-1}(x) = \\frac{\\pi}{2}, \\quad \\cos^{-1}(-x) = \\pi - \\cos^{-1}(x)',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'InverseTrigBranchVisualizer',
    corePrinciples: [
      'Trigonometric functions are periodic and many-to-one; they become invertible ONLY upon restricting domains to principal value branches.',
      'Principal branch ranges: sin⁻¹x ∈ [-π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (-π/2, π/2).',
      'Negative argument relations: sin⁻¹(-x) = -sin⁻¹x (odd), but cos⁻¹(-x) = π - cos⁻¹x (neither even nor odd!).'
    ],
    pitfalls: [
      'Assuming sin⁻¹(sin x) = x for all x. This identity holds ONLY when x lies inside the principal range [-π/2, π/2].',
      'Assuming cos⁻¹(-x) = -cos⁻¹x. cos⁻¹ produces non-negative angles in [0, π], so cos⁻¹(-1/2) = 2π/3, NOT -π/3.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Principal Value Ranges & Domain Mapping',
        shortCue: 'sin⁻¹ ∈ [-π/2, π/2], cos⁻¹ ∈ [0, π], tan⁻¹ ∈ (-π/2, π/2)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sin^{-1}: [-1, 1] \\to [-\\pi/2, \\pi/2]'
      },
      {
        id: 'c5_2',
        title: 'Negative Argument Identities',
        shortCue: 'sin⁻¹(-x) = -sin⁻¹(x) vs cos⁻¹(-x) = π - cos⁻¹(x)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\cos^{-1}(-x) = \\pi - \\cos^{-1}(x), \\quad \\cot^{-1}(-x) = \\pi - \\cot^{-1}(x)'
      },
      {
        id: 'c5_3',
        title: 'Co-Function Sum Identities = π/2',
        shortCue: 'sin⁻¹x + cos⁻¹x = π/2 and tan⁻¹x + cot⁻¹x = π/2',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\sin^{-1}(x) + \\cos^{-1}(x) = \\frac{\\pi}{2} \\quad (x \\in [-1, 1])'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Inverse Trigonometric Addition Theorems & Series',
    shortTitle: 'Inverse Trig Addition',
    description:
      'Addition of inverse tangents tan⁻¹x + tan⁻¹y with branch cases (xy < 1, xy > 1), conversions between inverse forms, and telescoping series.',
    streamId: 'stream_b',
    iconName: 'Network',
    accentHex: '#EC4899',
    accentBg: 'rgba(236,72,153,0.15)',
    borderColor: '#DB2777',
    readTabConceptIndex: 5,
    keyFormula: '\\tan^{-1}x + \\tan^{-1}y = \\begin{cases} \\tan^{-1}\\frac{x+y}{1-xy}, & xy < 1 \\\\ \\pi + \\tan^{-1}\\frac{x+y}{1-xy}, & x,y > 0, xy > 1 \\end{cases}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'InverseTrigBranchVisualizer',
    corePrinciples: [
      'The addition theorem for tan⁻¹ depends strictly on the product xy: If x, y > 0 and xy > 1, the angle exceeds π/2, requiring a +π branch correction.',
      '2 tan⁻¹x = sin⁻¹(2x / (1 + x²)) = cos⁻¹((1 - x²) / (1 + x²)) = tan⁻¹(2x / (1 - x²)) for |x| < 1.',
      'Telescoping series: Express general term as tan⁻¹(n + 1) - tan⁻¹(n) = tan⁻¹(1 / (1 + n(n + 1))) to collapse sums.'
    ],
    pitfalls: [
      'Blindly using tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1-xy)) when xy > 1. For x = 2, y = 3, xy = 6 > 1, so the answer is π + tan⁻¹(-1) = π - π/4 = 3π/4, NOT -π/4!',
      'Ignoring domain constraints when converting between sin⁻¹ and tan⁻¹.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'tan⁻¹x + tan⁻¹y Branch Conditions',
        shortCue: 'xy < 1 (standard) vs xy > 1 (add π correction)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\tan^{-1}x + \\tan^{-1}y = \\pi + \\tan^{-1}\\frac{x+y}{1-xy} \\quad (x, y > 0, xy > 1)'
      },
      {
        id: 'c6_2',
        title: 'Multiple Angle 2 tan⁻¹x Conversions',
        shortCue: 'Expressing 2 tan⁻¹x into sin⁻¹, cos⁻¹, and tan⁻¹',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '2\\tan^{-1}x = \\sin^{-1}\\frac{2x}{1+x^2} \\quad (|x| \\le 1)'
      },
      {
        id: 'c6_3',
        title: 'Telescoping Inverse Tangent Series',
        shortCue: 'tan⁻¹((a - b)/(1 + ab)) = tan⁻¹a - tan⁻¹b',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\sum_{k=1}^n \\tan^{-1}\\frac{1}{1 + k + k^2} = \\tan^{-1}(n+1) - \\frac{\\pi}{4}'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Compound Angle Expansion Laws',
    category: 'Compound & Multiple Angles',
    latex: '\\cos(A \\pm B) = \\cos A \\cos B \\mp \\sin A \\sin B, \\quad \\sin(A \\pm B) = \\sin A \\cos B \\pm \\cos A \\sin B',
    variables: 'A, B ∈ ℝ',
    conditions: 'Valid for all real angles.',
    trap: 'Note the sign reversal in cosine: cos(A + B) uses minus, cos(A - B) uses plus.'
  },
  {
    id: 'f2',
    name: 'Multiple Angle Form of cos 2θ',
    category: 'Compound & Multiple Angles',
    latex: '\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta = \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}',
    variables: 'θ ∈ ℝ',
    conditions: 'Valid for all θ (except odd multiples of π/2 for the tangent form).',
    trap: '1 - cos 2θ = 2sin²θ, while 1 + cos 2θ = 2cos²θ.'
  },
  {
    id: 'f3',
    name: 'Sum-to-Product Transformation Identities',
    category: 'Compound & Multiple Angles',
    latex: '\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}, \\quad \\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}',
    variables: 'C, D ∈ ℝ',
    conditions: 'Valid for all angles.',
    trap: 'cos C - cos D includes a crucial negative sign: -2 sin((C+D)/2) sin((C-D)/2).'
  },
  {
    id: 'f4',
    name: 'General Solution of sin θ = sin α',
    category: 'Trigonometric Equations',
    latex: '\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n \\alpha \\quad (n \\in \\mathbb{Z})',
    variables: 'α: principal value in [-π/2, π/2], n: integer',
    conditions: 'Valid for |sin α| ≤ 1.',
    trap: 'The sign alternates with (-1)ⁿ; when n is even it is +α, when n is odd it is -α.'
  },
  {
    id: 'f5',
    name: 'General Solution of cos θ = cos α',
    category: 'Trigonometric Equations',
    latex: '\\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha \\quad (n \\in \\mathbb{Z})',
    variables: 'α: principal value in [0, π], n: integer',
    conditions: 'Valid for |cos α| ≤ 1.',
    trap: 'Both +α and -α are generated because cosine is an even function.'
  },
  {
    id: 'f6',
    name: 'Linear Trig Combination Extremum Law',
    category: 'Trigonometric Equations',
    latex: '-\\sqrt{a^2 + b^2} \\le a\\cos\\theta + b\\sin\\theta \\le \\sqrt{a^2 + b^2}',
    variables: 'a, b ∈ ℝ, θ ∈ ℝ',
    conditions: 'Amplitude r = √(a² + b²).',
    trap: 'a cos θ + b sin θ = c has real solutions iff |c| ≤ √(a² + b²).'
  },
  {
    id: 'f7',
    name: 'Complementary Inverse Function Identity',
    category: 'Inverse Trigonometric Branches',
    latex: '\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}, \\quad \\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}',
    variables: 'x ∈ [-1, 1] for (sin⁻¹, cos⁻¹); x ∈ ℝ for (tan⁻¹, cot⁻¹)',
    conditions: 'x must lie inside the mutual domain.',
    trap: 'sec⁻¹x + csc⁻¹x = π/2 holds for |x| ≥ 1.'
  },
  {
    id: 'f8',
    name: 'Negative Argument Law for cos⁻¹(x)',
    category: 'Inverse Trigonometric Branches',
    latex: '\\cos^{-1}(-x) = \\pi - \\cos^{-1}x, \\quad \\cot^{-1}(-x) = \\pi - \\cot^{-1}x',
    variables: 'x ∈ [-1, 1]',
    conditions: 'Range of cos⁻¹ is [0, π].',
    trap: 'cos⁻¹(-x) is NOT -cos⁻¹(x)! cos⁻¹ produces angles in [0, π].'
  },
  {
    id: 'f9',
    name: 'Inverse Tangent Addition with Branch Correction',
    category: 'Inverse Trigonometric Branches',
    latex: '\\tan^{-1}x + \\tan^{-1}y = \\begin{cases} \\tan^{-1}\\frac{x+y}{1-xy}, & xy < 1 \\\\ \\pi + \\tan^{-1}\\frac{x+y}{1-xy}, & x,y > 0, xy > 1 \\end{cases}',
    variables: 'x, y > 0',
    conditions: 'xy ≠ 1 (when xy = 1, sum is π/2).',
    trap: 'If x, y > 0 and xy > 1, you MUST add π to stay in the correct second quadrant range (π/2, π).'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Unit Circle & Angle Conversion',
    targetChapter: 'Complex Numbers (Polar Form)',
    relationship: 'Unit circle coordinates (cos θ, sin θ) define Euler\'s formula e^{iθ} = cos θ + i sin θ; multiplication of complex numbers corresponds to angular addition.',
    takeaway: 'Argand plane polar rotations are direct geometric expressions of trigonometric addition.'
  },
  {
    id: 'b2',
    sourceModule: 'Harmonic Wave Oscillations',
    targetChapter: 'Oscillations & Waves (Physics)',
    relationship: 'Simple Harmonic Motion (SHM) x(t) = A cos(ωt + φ) and travelling waves y(x, t) = A sin(kx - ωt) are direct applications of sinusoidal phase shifts.',
    takeaway: 'Wave superposition and beats emerge directly from sum-to-product trigonometric transformations.'
  },
  {
    id: 'b3',
    sourceModule: 'Compound Angles',
    targetChapter: 'Coordinate Geometry (Line Rotation)',
    relationship: 'Rotating coordinate axes by angle θ transforms coordinates via x\' = x cos θ + y sin θ, deriving the normal form x cos α + y sin α = p.',
    takeaway: 'Linear transformations on the Cartesian plane rely on orthogonal compound angle projections.'
  },
  {
    id: 'b4',
    sourceModule: 'Inverse Trigonometric Derivatives',
    targetChapter: 'Differential Calculus & Integrals',
    relationship: 'Differentiating inverse functions gives algebraic fractions: d/dx(sin⁻¹x) = 1/√(1-x²), d/dx(tan⁻¹x) = 1/(1+x²), which are core integral standards.',
    takeaway: 'Inverse trigonometric functions bridge polynomial quotients and transcendental integrals.'
  },
  {
    id: 'b5',
    sourceModule: 'Trigonometric Extrema',
    targetChapter: 'Vector Algebra (Dot Product)',
    relationship: 'The scalar product a · b = |a||b| cos θ is maximized when vectors are parallel (cos θ = 1) and zero when orthogonal (cos θ = 0).',
    takeaway: 'Vector projections are geometric implementations of bounded cosine behavior.'
  },
  {
    id: 'b6',
    sourceModule: 'Telescoping Series',
    targetChapter: 'Sequences & Series',
    relationship: 'Summing series involving tan⁻¹(1/(1 + k + k²)) decomposes into telescoping differences tan⁻¹(k+1) - tan⁻¹(k), collapsing to tan⁻¹(n+1) - π/4.',
    takeaway: 'Inverse trigonometric identities provide non-algebraic telescoping cancellation mechanisms.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'mc1',
    question:
      'What is the exact value of sin⁻¹(sin(2π/3)) ?',
    options: ['2π/3', 'π/3', '-π/3', 'π/6'],
    correctIndex: 1,
    explanation:
      'The principal value branch of sin⁻¹ is strictly [-π/2, π/2]. Since 2π/3 lies outside this branch, we must first rewrite the interior angle: sin(2π/3) = sin(π - π/3) = sin(π/3). Now, π/3 lies comfortably within [-π/2, π/2]. Therefore, sin⁻¹(sin(π/3)) = π/3.',
    topicTag: 'Inverse Trig Principal Range Trap'
  },
  {
    id: 'mc2',
    question:
      'What is the maximum value of the expression 3 cos θ + 4 sin θ + 5 across all real θ?',
    options: ['5', '10', '12', '7'],
    correctIndex: 1,
    explanation:
      'For any linear combination a cos θ + b sin θ, its maximum value is √(a² + b²). Here, a = 3 and b = 4, so max(3 cos θ + 4 sin θ) = √(3² + 4²) = √25 = 5. Adding the constant 5 gives: Maximum = 5 + 5 = 10.',
    topicTag: 'Linear Trig Combination Extrema'
  },
  {
    id: 'mc3',
    question:
      'What is the value of tan⁻¹(2) + tan⁻¹(3) ?',
    options: ['-π/4', 'π/4', '3π/4', 'π/2'],
    correctIndex: 2,
    explanation:
      'Here, x = 2 > 0 and y = 3 > 0. The product is xy = 2 × 3 = 6 > 1! When x, y > 0 and xy > 1, the angle exceeds π/2, so the branch formula requires adding π: tan⁻¹x + tan⁻¹y = π + tan⁻¹((x + y)/(1 - xy)) = π + tan⁻¹((2 + 3)/(1 - 6)) = π + tan⁻¹(5 / -5) = π + tan⁻¹(-1) = π - π/4 = 3π/4.',
    topicTag: 'Inverse Tangent Branch Correction (xy > 1)'
  },
  {
    id: 'mc4',
    question:
      'What is the number of solutions to the equation sin x = x/10 across all real numbers x?',
    options: ['3', '5', '7', 'Infinite'],
    correctIndex: 2,
    explanation:
      'Since -1 ≤ sin x ≤ 1, any intersection with the line y = x/10 must satisfy |x/10| ≤ 1 ⟹ -10 ≤ x ≤ 10. Note that 10 ≈ 3.18 π (between 3π and 4π). (1) For x > 0: in [0, π], 1 root; in [π, 2π], 0 roots (line is positive while sine is negative); in [2π, 3π], 2 roots; in [3π, 10], 0 roots. Total positive roots = 1 + 2 = 3. (2) Origin x = 0 is 1 root. (3) By odd symmetry, there are 3 negative roots. Total roots = 3 + 1 + 3 = 7 solutions.',
    topicTag: 'Transcendental Trigonometric Intersections'
  },
  {
    id: 'mc5',
    question:
      'If cos A = 3/5 and cos B = 12/13, where A and B are positive acute angles, what is the value of cos(A + B)?',
    options: ['16/65', '33/65', '56/65', '-16/65'],
    correctIndex: 1,
    explanation:
      'Since A and B are acute: sin A = √(1 - (3/5)²) = 4/5, and sin B = √(1 - (12/13)²) = 5/13. Using the compound angle expansion: cos(A + B) = cos A cos B - sin A sin B = (3/5)(12/13) - (4/5)(5/13) = 36/65 - 20/65 = 16/65. Wait! Let\'s check: 36 - 20 = 16. Thus cos(A + B) = 16/65 (Option A).',
    topicTag: 'Compound Angle Expansion'
  }
];
