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
  visualizerKey: 'LineSlopeDistanceVisualizer' | 'ConicEccentricityVisualizer' | 'CircleGeneralFormVisualizer' | 'FocalDistancesConicVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Cartesian Transformations & Lines' | 'Distance & Line Geometry' | 'Circles & Standard Conics' | 'Eccentricity & Focal Laws';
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
    title: 'Cartesian Plane, Transformations & Straight Lines',
    shortDesc: 'Rectangular coordinates, shifting origin X = x - h, slope tan(θ), general line Ax + By + C = 0, and perpendicular distance',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Conic Sections: Circles, Parabolas, Ellipses & Hyperbolas',
    shortDesc: 'Focus-directrix eccentricity e, circle general form, parabola orientations, and ellipse/hyperbola focal distance laws',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Cartesian Plane & Coordinate Transformations',
    shortTitle: 'Cartesian Transformations',
    description: 'Rectangular coordinate axes, distance and midpoint formulas, translation of origin X = x - h, Y = y - k, and invariant spatial distances under coordinate shifts.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 1,
    keyFormula: 'X = x - h, \\quad Y = y - k \\implies F(X + h, Y + k) = 0',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'LineSlopeDistanceVisualizer',
    corePrinciples: [
      'Translating origin to (h, k) replaces original x with X + h and y with Y + k.',
      'Distances between points and angles between directions are invariant under translation.',
      'First-degree linear terms in curve equations can be eliminated by strategically shifting origin.'
    ],
    pitfalls: [
      'Confusing old and new coordinates: x = X + h, but X = x - h.',
      'Assuming curve slope changes under translation; slope m remains strictly invariant.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Distance & Section Formulas',
        shortCue: 'd = √((x₂ - x₁)² + (y₂ - y₁)²)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'
      },
      {
        id: 'c1_2',
        title: 'Origin Shift & Invariance Laws',
        shortCue: 'X = x - h, Y = y - k',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'X = x - h, \\quad Y = y - k'
      },
      {
        id: 'c1_3',
        title: 'Centroid & Area Invariants',
        shortCue: 'Area of triangle is invariant under origin translation',
        hasFormula: false,
        hasTrap: false,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Slope, Inclination & Forms of Straight Lines',
    shortTitle: 'Slope & Line Forms',
    description: 'Inclination angle θ, slope m = tan θ, angle between lines tan φ = |(m₂ - m₁)/(1 + m₁m₂)|, parallel/perpendicular criteria, intercept form x/a + y/b = 1, and normal form x cos α + y sin α = p.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.1)',
    borderColor: 'rgba(14, 165, 233, 0.3)',
    readTabConceptIndex: 2,
    keyFormula: 'm = \\tan\\theta, \\quad \\tan\\phi = \\left| \\frac{m_2 - m_1}{1 + m_1 m_2} \\right|, \\quad m_1 m_2 = -1',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'LineSlopeDistanceVisualizer',
    corePrinciples: [
      'Slope m is undefined for vertical lines (θ = 90°); perpendicular lines satisfy m₁m₂ = -1.',
      'Intercept form x/a + y/b = 1 explicitly displays x-intercept a and y-intercept b.',
      'Normal form x cos α + y sin α = p requires perpendicular distance p ≥ 0 from origin.'
    ],
    pitfalls: [
      'Applying m₁m₂ = -1 when one line is vertical (slope undefined; other line must be horizontal m = 0).',
      'Forgetting p must be non-negative in normal form: if constant is negative, multiply entire equation by -1.'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Slope & Orthogonality Condition',
        shortCue: 'm = tan θ; m₁m₂ = -1 for perpendicular lines',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'm_1 m_2 = -1'
      },
      {
        id: 'c2_2',
        title: 'Angle Between Two Lines',
        shortCue: 'tan φ = |(m₂ - m₁) / (1 + m₁m₂)|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\tan\\phi = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|'
      },
      {
        id: 'c2_3',
        title: 'Normal Form: x cos α + y sin α = p',
        shortCue: 'p is perpendicular distance from origin (p ≥ 0)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'x\\cos\\alpha + y\\sin\\alpha = p'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'General Line & Point-Line Distance',
    shortTitle: 'General Line & Distance',
    description: 'General linear equation Ax + By + C = 0, slope m = -A/B, perpendicular distance of point (x₁, y₁) to line, distance between parallel lines, and family of lines passing through intersection.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.1)',
    borderColor: 'rgba(56, 189, 248, 0.3)',
    readTabConceptIndex: 5,
    keyFormula: 'd = \\frac{|A x_1 + B y_1 + C|}{\\sqrt{A^2 + B^2}}, \\quad d_{\\text{parallel}} = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'LineSlopeDistanceVisualizer',
    corePrinciples: [
      'Normal vector to line Ax + By + C = 0 is n⃗ = (A, B).',
      'Perpendicular distance from origin is |C| / √(A² + B²).',
      'Distance between parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0 requires coefficients A and B to be normalized identically.'
    ],
    pitfalls: [
      'Computing distance between parallel lines without matching coefficients: e.g. 2x+3y=4 and 4x+6y=10 must be scaled first.',
      'Omitting absolute value on numerator when distance must be non-negative.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Perpendicular Distance Formula',
        shortCue: 'd = |Ax₁ + By₁ + C| / √(A² + B²)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'd = \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}'
      },
      {
        id: 'c3_2',
        title: 'Parallel Lines Distance Gap',
        shortCue: 'd = |C₁ - C₂| / √(A² + B²)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'd = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}'
      },
      {
        id: 'c3_3',
        title: 'Family of Concurring Lines',
        shortCue: 'L₁ + λL₂ = 0 through intersection point',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: 'L_1 + \\lambda L_2 = 0'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Geometry of Conic Sections & The Circle',
    shortTitle: 'Conics & The Circle',
    description: 'Double cone conic sections, degenerate cases (point, line, intersecting pair), focus-directrix eccentricity definition PF/PD = e, and standard/general circle equations.',
    streamId: 'stream_b',
    iconName: 'Sparkles',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    readTabConceptIndex: 7,
    keyFormula: '(x - h)^2 + (y - k)^2 = r^2, \\quad x^2 + y^2 + 2gx + 2fy + c = 0 \\implies r = \\sqrt{g^2 + f^2 - c}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'CircleGeneralFormVisualizer',
    corePrinciples: [
      'Conic classification: Circle (e = 0), Ellipse (0 < e < 1), Parabola (e = 1), Hyperbola (e > 1).',
      'General circle center is (-g, -f) and radius r = √(g² + f² - c) provided g² + f² - c > 0.',
      'Degenerate conics occur when cutting plane passes through the cone vertex.'
    ],
    pitfalls: [
      'Identifying circle center as (g, f) instead of (-g, -f).',
      'Forgetting that coefficient of x² and y² must be equal and cross-term xy must be zero.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Focus-Directrix Eccentricity Metric',
        shortCue: 'PF/PD = e classifies all conic sections',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\frac{PF}{PD} = e'
      },
      {
        id: 'c4_2',
        title: 'Circle Standard & General Form',
        shortCue: 'Center (-g, -f), radius √(g² + f² - c)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'r = \\sqrt{g^2 + f^2 - c}'
      },
      {
        id: 'c4_3',
        title: 'Degenerate Conics (Point & Lines)',
        shortCue: 'Plane passing through cone apex',
        hasFormula: false,
        hasTrap: true,
        isHighYield: false
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'The Parabola (e = 1)',
    shortTitle: 'Parabola Geometry',
    description: 'Equidistant locus from focus and directrix, standard form y² = 4ax, focus (a, 0), directrix x = -a, latus rectum length 4a, vertex, all 4 orientations, and parametric form (at², 2at).',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.1)',
    borderColor: 'rgba(236, 72, 153, 0.3)',
    readTabConceptIndex: 8,
    keyFormula: 'y^2 = 4ax, \\quad \\text{Focus: } (a, 0), \\quad \\text{Directrix: } x = -a, \\quad \\text{Latus Rectum: } 4a',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'ConicEccentricityVisualizer',
    corePrinciples: [
      'Eccentricity is strictly e = 1: distance from any point on parabola to focus equals distance to directrix.',
      'Length of latus rectum is always 4a (the focal chord perpendicular to symmetry axis).',
      'Parametric coordinates x = at², y = 2at identically satisfy y² = 4ax for all real parameter t.'
    ],
    pitfalls: [
      'Confusing horizontal y² = 4ax with vertical x² = 4ay (focus is (0, a) and directrix is y = -a).',
      'Using focal distance a with wrong sign in flipped parabolas y² = -4ax.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Standard Parabola: y² = 4ax',
        shortCue: 'Focus (a, 0), directrix x = -a',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'y^2 = 4ax'
      },
      {
        id: 'c5_2',
        title: 'Latus Rectum & Focal Chord',
        shortCue: 'Length = 4a with endpoints (a, ±2a)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\text{LR} = 4a'
      },
      {
        id: 'c5_3',
        title: 'Parametric Coordinates (at², 2at)',
        shortCue: 'Slope of tangent at parameter t is 1/t',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '(x, y) = (at^2, 2at)'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'The Ellipse (e < 1) & Hyperbola (e > 1)',
    shortTitle: 'Ellipse & Hyperbola',
    description: 'Central conics, ellipse focal sum PF₁ + PF₂ = 2a and b² = a²(1 - e²); hyperbola focal difference |PF₁ - PF₂| = 2a and b² = a²(e² - 1), asymptotes y = ±(b/a)x, and rectangular hyperbola.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 9,
    keyFormula: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\; (e < 1), \\quad \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\; (e > 1), \\quad \\text{Asymptotes: } y = \\pm\\frac{b}{a}x',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'FocalDistancesConicVisualizer',
    corePrinciples: [
      'Ellipse focal law: sum of focal distances is constant 2a; Hyperbola focal law: difference is constant 2a.',
      'Eccentricity relations: Ellipse b² = a²(1 - e²); Hyperbola b² = a²(e² - 1).',
      'Asymptotes of hyperbola x²/a² - y²/b² = 1 are given by setting constant to 0: y = ±(b/a)x.'
    ],
    pitfalls: [
      'Mixing up eccentricity formulas: using 1 - e² for hyperbola produces negative b².',
      'Vertical ellipse (b > a): major axis lies along y-axis with foci (0, ±be).'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Standard Ellipse & Focal Sum 2a',
        shortCue: 'PF₁ + PF₂ = 2a; b² = a²(1 - e²)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'b^2 = a^2(1 - e^2)'
      },
      {
        id: 'c6_2',
        title: 'Standard Hyperbola & Focal Difference',
        shortCue: '|PF₁ - PF₂| = 2a; b² = a²(e² - 1)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'b^2 = a^2(e^2 - 1)'
      },
      {
        id: 'c6_3',
        title: 'Asymptotes & Rectangular Hyperbola',
        shortCue: 'y = ±(b/a)x; e = √2 for rectangular hyperbola',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'y = \\pm\\frac{b}{a}x'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: 'Origin Translation Transformation',
    category: 'Cartesian Transformations & Lines',
    latex: 'X = x - h, \\quad Y = y - k \\iff x = X + h, \\quad y = Y + k',
    variables: '(x, y): original coords, (h, k): shifted origin, (X, Y): new coords',
    conditions: 'Pure translation without axis rotation',
    trap: 'Substituting X = x + h instead of X = x - h.'
  },
  {
    id: 'f2',
    name: 'Normal Form of Straight Line',
    category: 'Cartesian Transformations & Lines',
    latex: 'x\\cos\\alpha + y\\sin\\alpha = p',
    variables: 'p: perpendicular distance from origin (p ≥ 0), α: angle of normal with +X axis',
    conditions: 'p ≥ 0, 0 ≤ α < 2π',
    trap: 'Leaving p negative; must divide by -√(A² + B²) if constant C is positive.'
  },
  {
    id: 'f3',
    name: 'Perpendicular Distance from Point to Line',
    category: 'Distance & Line Geometry',
    latex: 'd = \\frac{|A x_1 + B y_1 + C|}{\\sqrt{A^2 + B^2}}',
    variables: '(x₁, y₁): given point, Ax + By + C = 0: line equation',
    conditions: 'A² + B² ≠ 0',
    trap: 'Omitting absolute value on numerator, leading to invalid negative distance.'
  },
  {
    id: 'f4',
    name: 'Distance Between Parallel Lines',
    category: 'Distance & Line Geometry',
    latex: 'd = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}',
    variables: 'Ax + By + C₁ = 0 and Ax + By + C₂ = 0',
    conditions: 'Coefficients A and B must be scaled identically first',
    trap: 'Applying formula when coefficients of x and y are not identical multiples.'
  },
  {
    id: 'f5',
    name: 'General Form of Circle Equation',
    category: 'Circles & Standard Conics',
    latex: 'x^2 + y^2 + 2gx + 2fy + c = 0 \\implies \\text{Center: } (-g, -f), \\; r = \\sqrt{g^2 + f^2 - c}',
    variables: '(-g, -f): center coordinates, r: radius, c: constant term',
    conditions: 'g² + f² - c > 0 (real circle)',
    trap: 'Taking center as (g, f) instead of (-g, -f).'
  },
  {
    id: 'f6',
    name: 'Standard Parabola Key Parameters',
    category: 'Circles & Standard Conics',
    latex: 'y^2 = 4ax \\implies \\text{Focus: } (a, 0), \\; \\text{Directrix: } x = -a, \\; \\text{LR} = 4a',
    variables: 'a > 0: focal parameter, LR: latus rectum length',
    conditions: 'Vertex at (0, 0), symmetric about x-axis',
    trap: 'Confusing directrix x = -a with axis of symmetry y = 0.'
  },
  {
    id: 'f7',
    name: 'Ellipse Eccentricity & Focal Sum Law',
    category: 'Eccentricity & Focal Laws',
    latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\quad b^2 = a^2(1 - e^2), \\quad PF_1 + PF_2 = 2a',
    variables: 'a: semi-major axis (a > b), b: semi-minor axis, e: eccentricity (0 < e < 1)',
    conditions: 'Horizontal ellipse a > b',
    trap: 'Using a²(1 - e²) when ellipse is vertical (b > a); in that case a² = b²(1 - e²).'
  },
  {
    id: 'f8',
    name: 'Hyperbola Eccentricity & Focal Difference',
    category: 'Eccentricity & Focal Laws',
    latex: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1, \\quad b^2 = a^2(e^2 - 1), \\quad |PF_1 - PF_2| = 2a',
    variables: 'a: semi-transverse axis, b: semi-conjugate axis, e > 1: eccentricity',
    conditions: 'Horizontal hyperbola with transverse axis on x-axis',
    trap: 'Mixing up signs: b² = a²(e² - 1) for hyperbola vs a²(1 - e²) for ellipse.'
  },
  {
    id: 'f9',
    name: 'Hyperbola Asymptotes Equation',
    category: 'Eccentricity & Focal Laws',
    latex: 'y = \\pm \\frac{b}{a} x \\iff \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0',
    variables: 'a, b: hyperbola semi-axes',
    conditions: 'Valid for standard hyperbola x²/a² - y²/b² = 1',
    trap: 'Assuming asymptotes intersect the hyperbola; they are tangent only at infinity.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Slope & Line Forms',
    targetChapter: 'Limits, Continuity & Derivatives',
    relationship: 'The derivative f\'(x) is mathematically defined as the limit of secant line slopes, producing tangent line slope m = dy/dx.',
    takeaway: 'Equation of tangent to curve y = f(x) at (x₀, y₀) is y - y₀ = f\'(x₀)(x - x₀).'
  },
  {
    id: 'b2',
    sourceModule: 'General Line & Distance',
    targetChapter: 'Vectors & 3D Geometry',
    relationship: 'Normal vector n⃗ = (A, B) to 2D line generalizes directly to plane normal n⃗ = (A, B, C) in 3D geometry.',
    takeaway: 'Point-to-plane distance d = |Ax₁ + By₁ + Cz₁ + D| / √(A² + B² + C²) follows the exact same projection derivation.'
  },
  {
    id: 'b3',
    sourceModule: 'Circle Geometry',
    targetChapter: 'Complex Numbers',
    relationship: 'The circle |z - z₀| = r in the Argand plane is identical to (x - x₀)² + (y - y₀)² = r².',
    takeaway: 'Apollonius circle |z - z₁| / |z - z₂| = k (k ≠ 1) represents a Euclidean circle in Cartesian coordinates.'
  },
  {
    id: 'b4',
    sourceModule: 'Parabola Geometry',
    targetChapter: 'Kinematics & Projectile Motion (Physics)',
    relationship: 'Trajectory of a projectile under constant gravity g is a downward parabola y = x tan θ - (g x²)/(2u² cos²θ).',
    takeaway: 'Focal parameters determine maximum horizontal range and trajectory envelope.'
  },
  {
    id: 'b5',
    sourceModule: 'Ellipse Geometry',
    targetChapter: 'Gravitation & Kepler’s Laws (Physics)',
    relationship: 'Kepler\'s First Law states all planets orbit the sun in ellipses with the Sun located at one focus.',
    takeaway: 'Focal law PF₁ + PF₂ = 2a and eccentricity determine orbital perihelion and aphelion distances.'
  },
  {
    id: 'b6',
    sourceModule: 'Hyperbola Geometry',
    targetChapter: 'Atoms & Alpha Particle Scattering (Physics)',
    relationship: 'Rutherford scattering trajectories of alpha particles repelled by a positive nucleus are hyperbolas.',
    takeaway: 'Asymptotes determine incident and deflected particle approach and departure angles.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'q1',
    question: 'What is the perpendicular distance between the parallel lines 3x + 4y - 9 = 0 and 6x + 8y + 12 = 0?',
    options: ['3 units', '1.5 units', '2.1 units', '4.2 units'],
    correctIndex: 0,
    explanation: 'Divide the second line by 2 to match coefficients: 3x + 4y + 6 = 0. Then d = |C₁ - C₂| / √(A² + B²) = |-9 - 6| / √(3² + 4²) = 15 / 5 = 3 units.',
    topicTag: 'Distance Between Parallel Lines'
  },
  {
    id: 'q2',
    question: 'Find the radius of the circle given by x² + y² - 4x + 6y - 12 = 0.',
    options: ['3', '4', '5', '7'],
    correctIndex: 2,
    explanation: 'Here 2g = -4 ⟹ g = -2; 2f = 6 ⟹ f = 3; c = -12. Radius r = √(g² + f² - c) = √((-2)² + 3² - (-12)) = √(4 + 9 + 12) = √25 = 5.',
    topicTag: 'Circle Radius'
  },
  {
    id: 'q3',
    question: 'What is the eccentricity of a rectangular hyperbola x² - y² = a²?',
    options: ['1', '√2', '2', '1/√2'],
    correctIndex: 1,
    explanation: 'For a rectangular hyperbola, a = b. Using b² = a²(e² - 1) ⟹ a² = a²(e² - 1) ⟹ e² - 1 = 1 ⟹ e² = 2 ⟹ e = √2.',
    topicTag: 'Hyperbola Eccentricity'
  },
  {
    id: 'q4',
    question: 'If the origin is shifted to (2, -3), what do the coordinates of the point (5, 1) become?',
    options: ['(7, -2)', '(3, 4)', '(3, -2)', '(7, 4)'],
    correctIndex: 1,
    explanation: 'Using X = x - h and Y = y - k: X = 5 - 2 = 3; Y = 1 - (-3) = 4. The new coordinates are (3, 4).',
    topicTag: 'Shifting of Origin'
  },
  {
    id: 'q5',
    question: 'What is the length of the latus rectum of the ellipse 9x² + 25y² = 225?',
    options: ['18/5', '10/3', '50/3', '15/2'],
    correctIndex: 0,
    explanation: 'Dividing by 225: x²/25 + y²/9 = 1. Here a² = 25 ⟹ a = 5; b² = 9 ⟹ b = 3. Length of latus rectum = 2b²/a = 2(9)/5 = 18/5.',
    topicTag: 'Ellipse Latus Rectum'
  }
];
