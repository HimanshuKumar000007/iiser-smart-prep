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
  visualizerKey: 'OctantSignConventionVisualizer' | 'Line3DParametricVisualizer' | 'SkewLinesDistanceVisualizer' | 'PlaneNormalDistanceVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Spatial Coordinates & Cosines' | 'Lines in 3D Space' | 'Skew Lines & Distances' | 'Planes & Dihedral Angles';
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
    title: 'Spatial Coordinates, Direction Cosines & 3D Lines',
    shortDesc: 'Right-handed octants, spatial distance, direction cosines identity l² + m² + n² = 1, and symmetric line equations',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Skew Lines, Spatial Planes & Distance Metrics',
    shortDesc: 'Common perpendicular shortest distance, scalar triple product coplanarity, plane normal forms, and point-to-plane distance',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: '3D Axes, Octants & Spatial Coordinates',
    shortTitle: 'Axes, Octants & Distance',
    description: 'Right-handed coordinate frames, 8 octants with signed octants (±, ±, ±), space diagonal distance formula, and 3D internal/external segment division.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 0,
    keyFormula: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}, \\quad \\vec{r} = \\frac{m\\vec{b} \\pm n\\vec{a}}{m \\pm n}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'OctantSignConventionVisualizer',
    corePrinciples: [
      'The three coordinate planes XY (z = 0), YZ (x = 0), and ZX (y = 0) divide space into 8 octants.',
      'Distance of point P(x, y, z) from the X-axis is √(y² + z²); from the XY-plane is |z|.',
      'Centroid of a tetrahedron with vertices (x_i, y_i, z_i) is (∑x/4, ∑y/4, ∑z/4).'
    ],
    pitfalls: [
      'Confusing distance to coordinate planes with distance to coordinate axes (distance to z-axis is √(x² + y²), not |z|).',
      'Sign errors when identifying octants for negative coordinates.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Eight Octants & Sign Conventions',
        shortCue: 'Signs (±, ±, ±) classify position in 3D',
        hasFormula: false,
        hasTrap: true,
        isHighYield: false
      },
      {
        id: 'c1_2',
        title: '3D Distance Formula & Loci',
        shortCue: 'd = √((Δx)² + (Δy)² + (Δz)²)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'd = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}'
      },
      {
        id: 'c1_3',
        title: '3D Section Formula & Centroid',
        shortCue: 'r = (mb ± na)/(m ± n)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\vec{r} = \\frac{m\\vec{b} \\pm n\\vec{a}}{m \\pm n}'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Direction Cosines & Direction Ratios of a Line',
    shortTitle: 'Direction Cosines & Ratios',
    description: 'Angles (α, β, γ) with axes, direction cosines l = cos α, m = cos β, n = cos γ, identity l² + m² + n² = 1, direction ratios (a, b, c), and unit vector along line.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.1)',
    borderColor: 'rgba(14, 165, 233, 0.3)',
    readTabConceptIndex: 3,
    keyFormula: 'l^2 + m^2 + n^2 = 1, \\quad l = \\frac{a}{\\sqrt{a^2 + b^2 + c^2}}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'OctantSignConventionVisualizer',
    corePrinciples: [
      'Direction cosines satisfy l² + m² + n² = 1 and sin²α + sin²β + sin²γ = 2.',
      'Any three numbers (a, b, c) proportional to (l, m, n) are direction ratios.',
      'Unit vector along the line is û = lî + mĵ + nk̂.'
    ],
    pitfalls: [
      'Confusing direction ratios with direction cosines; only cosines square to 1.',
      'Dual orientation: every line has two sets of direction cosines (l, m, n) and (-l, -m, -n).'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Fundamental DC Identity: l² + m² + n² = 1',
        shortCue: 'cos²α + cos²β + cos²γ = 1',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'l^2 + m^2 + n^2 = 1'
      },
      {
        id: 'c2_2',
        title: 'Direction Ratios to Cosines Conversion',
        shortCue: 'Normalize by dividing by √(a² + b² + c²)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'l = \\frac{a}{\\sqrt{a^2+b^2+c^2}}'
      },
      {
        id: 'c2_3',
        title: 'Angle Between Two Lines',
        shortCue: 'cos θ = |l₁l₂ + m₁m₂ + n₁n₂|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\cos\\theta = |l_1 l_2 + m_1 m_2 + n_1 n_2|'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Vector & Cartesian Equations of 3D Lines',
    shortTitle: '3D Line Equations',
    description: 'Line through point A(a⃗) parallel to direction b⃗: r⃗ = a⃗ + λb⃗, symmetric Cartesian form (x - x₁)/a = (y - y₁)/b = (z - z₁)/c, two-point line equation, and angle between lines.',
    streamId: 'stream_a',
    iconName: 'Layers',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.1)',
    borderColor: 'rgba(56, 189, 248, 0.3)',
    readTabConceptIndex: 4,
    keyFormula: '\\vec{r} = \\vec{a} + \\lambda\\vec{b} \\iff \\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'Line3DParametricVisualizer',
    corePrinciples: [
      'Vector form r⃗ = a⃗ + λb⃗ describes spatial line with anchor point a⃗ and direction b⃗.',
      'Cartesian symmetric form equates parameter λ across x, y, and z coordinate projections.',
      'If a direction ratio is zero (e.g. c = 0), the line lies parallel to a coordinate plane: (x - x₁)/a = (y - y₁)/b, z = z₁.'
    ],
    pitfalls: [
      'Writing symmetric form when a direction ratio is zero: division by zero is not permissible; write z = z₁ separately.',
      'Failing to make coefficients of x, y, z equal to +1 before reading direction ratios: e.g. (2x - 3)/4.'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Vector & Parametric Line Form',
        shortCue: 'r⃗ = a⃗ + λb⃗ gives coordinates for every real λ',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\vec{r} = \\vec{a} + \\lambda\\vec{b}'
      },
      {
        id: 'c3_2',
        title: 'Cartesian Symmetric Form',
        shortCue: '(x - x₁)/a = (y - y₁)/b = (z - z₁)/c',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = \\frac{z-z_1}{c}'
      },
      {
        id: 'c3_3',
        title: 'Two-Point Line Equation',
        shortCue: '(x - x₁)/(x₂ - x₁) = (y - y₁)/(y₂ - y₁) = (z - z₁)/(z₂ - z₁)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: '\\frac{x-x_1}{x_2-x_1} = \\frac{y-y_1}{y_2-y_1} = \\frac{z-z_1}{z_2-z_1}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Skew Lines & Shortest Distance',
    shortTitle: 'Skew Lines & Distance',
    description: 'Non-parallel, non-intersecting skew lines in ℝ³, common perpendicular vector b⃗₁ × b⃗₂, scalar projection shortest distance formula, and coplanarity determinant criterion.',
    streamId: 'stream_b',
    iconName: 'Sparkles',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    readTabConceptIndex: 7,
    keyFormula: 'd = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}, \\quad \\text{Coplanar: } [(\\vec{a}_2 - \\vec{a}_1) \\; \\vec{b}_1 \\; \\vec{b}_2] = 0',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'SkewLinesDistanceVisualizer',
    corePrinciples: [
      'Skew lines exist exclusively in dimensions ≥ 3; they do not intersect and are not parallel.',
      'The shortest distance line segment is perpendicular to BOTH lines simultaneously.',
      'Two lines are coplanar if and only if their shortest distance vanishes: d = 0.'
    ],
    pitfalls: [
      'Using the skew line formula for parallel lines (b⃗₁ × b⃗₂ = 0 causes division by zero).',
      'For parallel lines with common direction b⃗, use d = |(a⃗₂ - a⃗₁) × b⃗| / |b⃗|.'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Shortest Distance for Skew Lines',
        shortCue: 'd = |(a⃗₂ - a⃗₁) · (b⃗₁ × b⃗₂)| / |b⃗₁ × b⃗₂|',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'd = \\frac{|(\\vec{a}_2-\\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}'
      },
      {
        id: 'c4_2',
        title: 'Shortest Distance for Parallel Lines',
        shortCue: 'd = |(a⃗₂ - a⃗₁) × b⃗| / |b⃗|',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'd = \\frac{|(\\vec{a}_2-\\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}'
      },
      {
        id: 'c4_3',
        title: 'Coplanarity Determinant Test',
        shortCue: 'Determinant of [x₂ - x₁, y₂ - y₁, z₂ - z₁; a₁, b₁, c₁; a₂, b₂, c₂] = 0',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\det[(\\vec{a}_2-\\vec{a}_1), \\vec{b}_1, \\vec{b}_2] = 0'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Vector & Cartesian Equations of Planes',
    shortTitle: 'Plane Equations',
    description: 'Plane with normal vector n⃗: r⃗ · n⃗ = d, general Cartesian form Ax + By + Cz + D = 0, point-normal form A(x - x₁) + B(y - y₁) + C(z - z₁) = 0, and intercept form x/a + y/b + z/c = 1.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.1)',
    borderColor: 'rgba(236, 72, 153, 0.3)',
    readTabConceptIndex: 8,
    keyFormula: '\\vec{r} \\cdot \\vec{n} = d, \\quad Ax + By + Cz + D = 0, \\quad \\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'PlaneNormalDistanceVisualizer',
    corePrinciples: [
      'Normal vector n⃗ = (A, B, C) is strictly perpendicular to every vector lying in the plane.',
      'Normal form r⃗ · n̂ = p has n̂ as unit normal and p as distance from origin (p ≥ 0).',
      'Three non-collinear points uniquely determine a plane via 3×3 coordinate determinant.'
    ],
    pitfalls: [
      'Confusing normal vector (A, B, C) with a direction vector lying inside the plane.',
      'In r⃗ · n⃗ = d, d is only the distance from origin if n⃗ is a UNIT normal vector.'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Normal Form: r⃗ · n̂ = p',
        shortCue: 'p is perpendicular distance from origin (p ≥ 0)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\vec{r} \\cdot \\hat{n} = p'
      },
      {
        id: 'c5_2',
        title: 'General Cartesian Plane: Ax + By + Cz + D = 0',
        shortCue: 'Coefficients A, B, C are direction ratios of normal',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'Ax + By + Cz + D = 0'
      },
      {
        id: 'c5_3',
        title: 'Plane Passing Through 3 Points',
        shortCue: 'Determinant of 3 displacement vectors vanishes',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\det[x-x_1, y-y_1, z-z_1; x_2-x_1, \\dots; x_3-x_1, \\dots] = 0'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Spatial Angles & Point-to-Plane Distance',
    shortTitle: 'Angles & Plane Distance',
    description: 'Dihedral angle between planes, angle between line and plane, perpendicular distance of point to plane, distance between parallel planes, and foot of perpendicular and reflection coordinates.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 11,
    keyFormula: 'd = \\frac{|Ax_1 + By_1 + Cz_1 + D|}{\\sqrt{A^2 + B^2 + C^2}}, \\quad \\sin\\theta = \\frac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}||\\vec{n}|}',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'PlaneNormalDistanceVisualizer',
    corePrinciples: [
      'Angle between line and plane uses SINE: sin θ = |b⃗ · n⃗| / (|b⃗||n⃗|) because normal is perpendicular to plane.',
      'Perpendicular distance from point P(x₁, y₁, z₁) is obtained by substituting coordinates into normalized plane.',
      'Distance between parallel planes Ax + By + Cz + D₁ = 0 and Ax + By + Cz + D₂ = 0 is |D₁ - D₂| / √(A² + B² + C²).'
    ],
    pitfalls: [
      'Using cos θ instead of sin θ for the angle between a line and a plane.',
      'Computing distance between parallel planes without normalizing coefficients A, B, C to be identical.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Point-to-Plane Perpendicular Distance',
        shortCue: 'd = |Ax₁ + By₁ + Cz₁ + D| / √(A² + B² + C²)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'd = \\frac{|Ax_1 + By_1 + Cz_1 + D|}{\\sqrt{A^2+B^2+C^2}}'
      },
      {
        id: 'c6_2',
        title: 'Line-Plane Angle (Sine Rule)',
        shortCue: 'sin θ = |b⃗ · n⃗| / (|b⃗||n⃗|)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\sin\\theta = \\frac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}||\\vec{n}|}'
      },
      {
        id: 'c6_3',
        title: 'Parallel Planes Distance Separation',
        shortCue: 'd = |D₁ - D₂| / √(A² + B² + C²)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'd = \\frac{|D_1 - D_2|}{\\sqrt{A^2+B^2+C^2}}'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: '3D Space Diagonal Distance',
    category: 'Spatial Coordinates & Cosines',
    latex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}',
    variables: '(x₁, y₁, z₁), (x₂, y₂, z₂): 3D points',
    conditions: 'Valid in 3D Euclidean space',
    trap: 'Forgetting z-difference term; distance in space requires all three coordinate deltas.'
  },
  {
    id: 'f2',
    name: 'Direction Cosines Fundamental Identity',
    category: 'Spatial Coordinates & Cosines',
    latex: 'l^2 + m^2 + n^2 = \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
    variables: 'l, m, n: direction cosines, α, β, γ: direction angles',
    conditions: 'l = a/√(a²+b²+c²)',
    trap: 'Applying to direction ratios without dividing by magnitude √(a²+b²+c²).'
  },
  {
    id: 'f3',
    name: 'Symmetric Cartesian Line Equation',
    category: 'Lines in 3D Space',
    latex: '\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c} = \\lambda',
    variables: '(x₁, y₁, z₁): point on line, (a, b, c): direction ratios',
    conditions: 'a, b, c not all zero',
    trap: 'When a direction ratio is 0 (e.g. c=0), do NOT write division by 0; write z = z₁ as a separate constraint.'
  },
  {
    id: 'f4',
    name: 'Angle Between Two 3D Lines',
    category: 'Lines in 3D Space',
    latex: '\\cos\\theta = \\frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\sqrt{a_2^2 + b_2^2 + c_2^2}}',
    variables: '(a₁, b₁, c₁) and (a₂, b₂, c₂): direction ratios',
    conditions: '0 ≤ θ ≤ π/2 (acute angle)',
    trap: 'Forgetting the absolute value when finding the acute angle between lines.'
  },
  {
    id: 'f5',
    name: 'Shortest Distance Between Skew Lines',
    category: 'Skew Lines & Distances',
    latex: 'd = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}',
    variables: 'a⃗₁, a⃗₂: anchor points, b⃗₁, b⃗₂: direction vectors',
    conditions: 'b⃗₁ ∦ b⃗₂ (non-parallel skew lines)',
    trap: 'Using this formula for parallel lines where b⃗₁ × b⃗₂ = 0 leads to division by zero.'
  },
  {
    id: 'f6',
    name: 'Shortest Distance Between Parallel Lines',
    category: 'Skew Lines & Distances',
    latex: 'd = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}',
    variables: 'a⃗₁, a⃗₂: points on lines, b⃗: common direction vector',
    conditions: 'Lines are strictly parallel (b⃗₁ = b⃗₂ = b⃗)',
    trap: 'Using dot product instead of cross product in the numerator for parallel lines.'
  },
  {
    id: 'f7',
    name: 'Perpendicular Distance from Point to Plane',
    category: 'Planes & Dihedral Angles',
    latex: 'd = \\frac{|A x_1 + B y_1 + C z_1 + D|}{\\sqrt{A^2 + B^2 + C^2}}',
    variables: '(x₁, y₁, z₁): given point, Ax + By + Cz + D = 0: plane',
    conditions: 'A² + B² + C² ≠ 0',
    trap: 'Omitting absolute value on numerator, producing impossible negative distance.'
  },
  {
    id: 'f8',
    name: 'Angle Between Line and Plane (Sine Rule)',
    category: 'Planes & Dihedral Angles',
    latex: '\\sin\\theta = \\frac{|A a + B b + C c|}{\\sqrt{A^2 + B^2 + C^2}\\sqrt{a^2 + b^2 + c^2}} = \\frac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}||\\vec{n}|}',
    variables: '(a, b, c): line direction, (A, B, C): plane normal',
    conditions: '0 ≤ θ ≤ π/2',
    trap: 'Using cos θ instead of sin θ; normal is perpendicular to plane so dot product yields sin θ.'
  },
  {
    id: 'f9',
    name: 'Distance Between Parallel Planes',
    category: 'Planes & Dihedral Angles',
    latex: 'd = \\frac{|D_1 - D_2|}{\\sqrt{A^2 + B^2 + C^2}}',
    variables: 'Ax + By + Cz + D₁ = 0 and Ax + By + Cz + D₂ = 0',
    conditions: 'Coefficients of x, y, z must be identical',
    trap: 'Applying formula when planes have different proportional multiples of coefficients without rescaling.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Axes, Octants & Distance',
    targetChapter: 'Vectors',
    relationship: 'Position vector r⃗ = xî + yĵ + zk̂ is the direct vector equivalent of 3D point coordinates P(x, y, z).',
    takeaway: 'Vector triangle addition and magnitude directly prove the 3D space diagonal distance formula.'
  },
  {
    id: 'b2',
    sourceModule: 'Direction Cosines & Ratios',
    targetChapter: 'Vectors (Dot Product)',
    relationship: 'Angle between two lines cos θ = l₁l₂ + m₁m₂ + n₁n₂ is precisely the dot product of their unit direction vectors.',
    takeaway: 'Orthogonality condition l₁l₂ + m₁m₂ + n₁n₂ = 0 is identical to û₁ · û₂ = 0.'
  },
  {
    id: 'b3',
    sourceModule: 'Skew Lines Distance',
    targetChapter: 'Vectors (Cross & Triple Product)',
    relationship: 'Shortest distance numerator is the scalar triple product [(a⃗₂ - a⃗₁) b⃗₁ b⃗₂]; denominator is cross product |b⃗₁ × b⃗₂|.',
    takeaway: 'Geometric interpretation is height of parallelepiped h = Volume / Base Area.'
  },
  {
    id: 'b4',
    sourceModule: 'Plane Equations',
    targetChapter: 'Matrices & Determinants',
    relationship: 'Intersection of three planes is represented as a system of 3 linear equations AX = B.',
    takeaway: 'Cramer\'s rule and matrix inverse determine whether planes intersect at a point, line, or prism.'
  },
  {
    id: 'b5',
    sourceModule: 'Line-Plane Angle',
    targetChapter: 'Trigonometric Functions',
    relationship: 'The complementary angle identity sin θ = cos(90° - θ) explains why the line-plane angle uses sine with the normal.',
    takeaway: 'Line is parallel to plane if and only if normal is perpendicular: Aa + Bb + Cc = 0.'
  },
  {
    id: 'b6',
    sourceModule: 'Point-to-Plane Distance',
    targetChapter: 'Coordinate Geometry (Straight Lines)',
    relationship: 'Generalizes 2D point-to-line distance |Ax₁ + By₁ + C| / √(A² + B²) into 3 dimensions.',
    takeaway: 'Both formulas derive from projecting the displacement vector onto the unit normal vector.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'q1',
    question: 'What is the distance of the point P(3, 4, 5) from the Y-axis?',
    options: ['4 units', '5 units', '√34 units', '5√2 units'],
    correctIndex: 2,
    explanation: 'Distance of point (x, y, z) from the Y-axis is √(x² + z²) = √(3² + 5²) = √(9 + 25) = √34 units. (Trap: 4 is the y-coordinate, not the distance to y-axis).',
    topicTag: 'Spatial Distances'
  },
  {
    id: 'q2',
    question: 'If a line has direction ratios (2, -1, -2), what are its direction cosines?',
    options: ['(2/3, -1/3, -2/3)', '(2, -1, -2)', '(2/√5, -1/√5, 0)', '(4/9, 1/9, 4/9)'],
    correctIndex: 0,
    explanation: 'Denominator = √(2² + (-1)² + (-2)²) = √(4 + 1 + 4) = √9 = 3. Thus, direction cosines are (2/3, -1/3, -2/3).',
    topicTag: 'Direction Cosines'
  },
  {
    id: 'q3',
    question: 'What is the angle between the line (x - 2)/3 = (y + 1)/2 = (z - 1)/-4 and the plane 2x + 3y + 3z - 5 = 0?',
    options: ['0° (line is parallel to plane)', '90° (line is perpendicular)', '45°', '60°'],
    correctIndex: 0,
    explanation: 'Using sin θ = |Aa + Bb + Cc| / (|n⃗||b⃗|): Aa + Bb + Cc = (2)(3) + (3)(2) + (3)(-4) = 6 + 6 - 12 = 0. Since sin θ = 0, θ = 0°, meaning the line is parallel to the plane.',
    topicTag: 'Line-Plane Angle'
  },
  {
    id: 'q4',
    question: 'Find the distance between the parallel planes 2x - y + 2z + 4 = 0 and 4x - 2y + 4z + 2 = 0.',
    options: ['1 unit', '2 units', '3 units', '1/3 units'],
    correctIndex: 0,
    explanation: 'Divide the second plane by 2: 2x - y + 2z + 1 = 0. Then d = |D₁ - D₂| / √(A² + B² + C²) = |4 - 1| / √(2² + (-1)² + 2²) = 3 / √9 = 3 / 3 = 1 unit.',
    topicTag: 'Distance Between Parallel Planes'
  },
  {
    id: 'q5',
    question: 'Two lines with direction vectors b⃗₁ and b⃗₂ intersect. What must be the shortest distance between them?',
    options: ['Strictly greater than 0', '0', 'Infinite', 'Cannot be determined without anchor points'],
    correctIndex: 1,
    explanation: 'Intersecting lines share a common point in space; hence, the minimum distance between them is identically zero (d = 0).',
    topicTag: 'Skew Lines & Intersecting Lines'
  }
];
