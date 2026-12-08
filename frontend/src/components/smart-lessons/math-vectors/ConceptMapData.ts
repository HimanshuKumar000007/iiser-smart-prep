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
  visualizerKey: 'Vector3DCoordinateVisualizer' | 'DotProductAngleVisualizer' | 'CrossProductRightHandVisualizer' | 'SectionFormulaVisualizer';
  corePrinciples: string[];
  pitfalls: string[];
  subConcepts: ConceptMapSubConcept[];
}

export interface MasterFormula {
  id: string;
  name: string;
  category: 'Vector Algebra & Components' | 'Direction Cosines & Section' | 'Dot Product & Projections' | 'Cross Product & Areas';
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
    title: 'Linear Vector Algebra, Components & Division',
    shortDesc: 'Directed line segments, 3D Cartesian coordinates, direction cosines identity, and section formula ratios',
    accentColor: '#06B6D4',
    borderColor: '#0891B2'
  },
  {
    id: 'stream_b',
    title: 'Vector Products, Orthogonality & Spatial Projections',
    shortDesc: 'Dot product orthogonality, cross product normal vectors, scalar shadow projections, and spatial areas',
    accentColor: '#A855F7',
    borderColor: '#9333EA'
  }
];

export const CONCEPT_MODULES: ConceptMapModule[] = [
  {
    id: 'm1',
    moduleNumber: '01',
    title: 'Vector Fundamentals & 3D Components',
    shortTitle: 'Vectors & 3D Components',
    description: 'Directed line segments, magnitude invariance under translation, unit vector normalization, and Cartesian decomposition along orthogonal unit basis vectors i, j, k.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
    readTabConceptIndex: 0,
    keyFormula: '\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}, \\quad |\\vec{r}| = \\sqrt{x^2 + y^2 + z^2}',
    examFrequency: 'High',
    difficulty: 'Foundational',
    visualizerKey: 'Vector3DCoordinateVisualizer',
    corePrinciples: [
      'Vectors are equivalence classes of directed segments invariant under parallel spatial translation.',
      'Unit vector r̂ gives pure spatial direction with unit length: r̂ = r⃗ / |r⃗|.',
      'Cartesian decomposition uniquely isolates independent orthogonal scalar components.'
    ],
    pitfalls: [
      'Confusing scalar components (x, y, z) with vector components (xî, yĵ, zk̂).',
      'Forgetting that dividing by magnitude is undefined for zero vector 0⃗.'
    ],
    subConcepts: [
      {
        id: 'c1_1',
        title: 'Vectors vs Scalars & Invariance',
        shortCue: 'Magnitude + direction obeying triangle law of addition',
        hasFormula: false,
        hasTrap: true,
        isHighYield: false
      },
      {
        id: 'c1_2',
        title: '3D Magnitude & Space Diagonals',
        shortCue: '|r⃗| = √(x² + y² + z²)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '|\\vec{r}| = \\sqrt{x^2 + y^2 + z^2}'
      },
      {
        id: 'c1_3',
        title: 'Unit Vector Normalization',
        shortCue: 'â = a⃗ / |a⃗| with |â| = 1',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}'
      }
    ]
  },
  {
    id: 'm2',
    moduleNumber: '02',
    title: 'Direction Cosines & Direction Ratios',
    shortTitle: 'Direction Cosines & Ratios',
    description: 'Spatial inclination angles with Cartesian axes (alpha, beta, gamma), direction cosines l, m, n satisfying l² + m² + n² = 1, and conversion from proportional direction ratios.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.1)',
    borderColor: 'rgba(14, 165, 233, 0.3)',
    readTabConceptIndex: 2,
    keyFormula: 'l = \\cos\\alpha, \\; m = \\cos\\beta, \\; n = \\cos\\gamma \\implies l^2 + m^2 + n^2 = 1',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'Vector3DCoordinateVisualizer',
    corePrinciples: [
      'The components of any unit vector are precisely its direction cosines: r̂ = lî + mĵ + nk̂.',
      'Direction ratios (a, b, c) are any real numbers proportional to direction cosines: l/a = m/b = n/c.',
      'Identity sin²α + sin²β + sin²γ = 2 follows immediately from cos²α + cos²β + cos²γ = 1.'
    ],
    pitfalls: [
      'Assuming direction ratios must square to 1; only direction cosines satisfy l² + m² + n² = 1.',
      'Sign ambiguities when converting ratios to cosines: l = ±a / √(a² + b² + c²).'
    ],
    subConcepts: [
      {
        id: 'c2_1',
        title: 'Direction Cosine Identity',
        shortCue: 'cos²α + cos²β + cos²γ = 1',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: 'l^2 + m^2 + n^2 = 1'
      },
      {
        id: 'c2_2',
        title: 'Direction Ratios to Cosines',
        shortCue: 'l = a/√(a²+b²+c²)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: 'l = \\frac{a}{\\sqrt{a^2+b^2+c^2}}'
      },
      {
        id: 'c2_3',
        title: 'Sine-Square Sum Relation',
        shortCue: 'sin²α + sin²β + sin²γ = 2',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: '\\sum \\sin^2\\alpha = 2'
      }
    ]
  },
  {
    id: 'm3',
    moduleNumber: '03',
    title: 'Vector Addition & Section Formula',
    shortTitle: 'Addition & Section Formula',
    description: 'Resultant vectors via triangle and parallelogram laws, collinear linear combinations, and dividing directed line segments internally and externally in ratio m : n.',
    streamId: 'stream_a',
    iconName: 'Compass',
    accentHex: '#38BDF8',
    accentBg: 'rgba(56, 189, 248, 0.1)',
    borderColor: 'rgba(56, 189, 248, 0.3)',
    readTabConceptIndex: 7,
    keyFormula: '\\vec{r}_{\\text{int}} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}, \\quad \\vec{r}_{\\text{ext}} = \\frac{m\\vec{b} - n\\vec{a}}{m - n}',
    examFrequency: 'High',
    difficulty: 'Core',
    visualizerKey: 'SectionFormulaVisualizer',
    corePrinciples: [
      'Triangle Law: AB⃗ + BC⃗ = AC⃗; Parallelogram resultant: |R⃗| = √(a² + b² + 2ab cos θ).',
      'Point P dividing segment AB in ratio m:n weights the opposite position vectors.',
      'Centroid of triangle ABC with position vectors a⃗, b⃗, c⃗ is G = (a⃗ + b⃗ + c⃗) / 3.'
    ],
    pitfalls: [
      'Swapping vectors: m multiplies the terminal position vector b⃗, while n multiplies initial vector a⃗.',
      'External division formula is undefined when m = n (point at infinity).'
    ],
    subConcepts: [
      {
        id: 'c3_1',
        title: 'Parallelogram Law Resultant',
        shortCue: '|R⃗| = √(a² + b² + 2ab cos θ)',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '|\\vec{R}| = \\sqrt{a^2 + b^2 + 2ab\\cos\\theta}'
      },
      {
        id: 'c3_2',
        title: 'Internal & External Section Formula',
        shortCue: 'r⃗ = (mb⃗ ± na⃗) / (m ± n)',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\vec{r} = \\frac{m\\vec{b} \\pm n\\vec{a}}{m \\pm n}'
      },
      {
        id: 'c3_3',
        title: 'Triangle Centroid & Tetrahedrons',
        shortCue: 'G = (a⃗ + b⃗ + c⃗) / 3',
        hasFormula: true,
        hasTrap: false,
        isHighYield: false,
        formula: '\\vec{G} = \\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}'
      }
    ]
  },
  {
    id: 'm4',
    moduleNumber: '04',
    title: 'Dot Product & Orthogonality',
    shortTitle: 'Scalar Dot Product',
    description: 'Scalar product definition, Cartesian algebraic formula, orthogonality criterion a⃗ · b⃗ = 0, angle between spatial directions, and Cauchy-Schwarz inequality.',
    streamId: 'stream_b',
    iconName: 'Layers',
    accentHex: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
    readTabConceptIndex: 8,
    keyFormula: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1 b_1 + a_2 b_2 + a_3 b_3',
    examFrequency: 'Very High',
    difficulty: 'Core',
    visualizerKey: 'DotProductAngleVisualizer',
    corePrinciples: [
      'The scalar product is commutative: a⃗ · b⃗ = b⃗ · a⃗ and distributive over addition.',
      'Two non-zero vectors are perpendicular if and only if their dot product vanishes: a⃗ · b⃗ = 0.',
      'Self dot-product gives square of magnitude: a⃗ · a⃗ = |a⃗|².'
    ],
    pitfalls: [
      'Cancelling vectors in dot products: a⃗ · b⃗ = a⃗ · c⃗ does NOT imply b⃗ = c⃗.',
      'Attempting to compute a⃗ · b⃗ · c⃗ without parentheses (scalar dot product is not associative).'
    ],
    subConcepts: [
      {
        id: 'c4_1',
        title: 'Cartesian Dot Product Formula',
        shortCue: 'a⃗ · b⃗ = a₁b₁ + a₂b₂ + a₃b₃',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3'
      },
      {
        id: 'c4_2',
        title: 'Orthogonality Condition',
        shortCue: 'a⃗ ⊥ b⃗ ⟺ a⃗ · b⃗ = 0',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\vec{a} \\cdot \\vec{b} = 0 \\iff \\vec{a} \\perp \\vec{b}'
      },
      {
        id: 'c4_3',
        title: 'Cauchy-Schwarz Inequality',
        shortCue: '|a⃗ · b⃗| ≤ |a⃗||b⃗|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}||\\vec{b}|'
      }
    ]
  },
  {
    id: 'm5',
    moduleNumber: '05',
    title: 'Cross Product & Spatial Normals',
    shortTitle: 'Vector Cross Product',
    description: 'Vector product definition via right-hand rule, 3x3 determinant expansion, anticommutativity b⃗ × a⃗ = -(a⃗ × b⃗), collinearity criterion, and geometric parallelogram and triangle areas.',
    streamId: 'stream_b',
    iconName: 'Sparkles',
    accentHex: '#EC4899',
    accentBg: 'rgba(236, 72, 153, 0.1)',
    borderColor: 'rgba(236, 72, 153, 0.3)',
    readTabConceptIndex: 9,
    keyFormula: '\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}, \\quad |\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta',
    examFrequency: 'Very High',
    difficulty: 'Advanced',
    visualizerKey: 'CrossProductRightHandVisualizer',
    corePrinciples: [
      'a⃗ × b⃗ produces a vector strictly orthogonal to both a⃗ and b⃗ with orientation given by right hand screw rule.',
      'Anticommutativity: changing vector order reverses normal vector sign: b⃗ × a⃗ = -(a⃗ × b⃗).',
      'Geometric area of parallelogram formed by a⃗ and b⃗ equals |a⃗ × b⃗|; area of triangle equals ½|a⃗ × b⃗|.'
    ],
    pitfalls: [
      'Forgetting the negative sign on the j-hat cofactor during determinant expansion: -ĵ(a₁b₃ - a₃b₁).',
      'Confusing collinearity test: a⃗ ∥ b⃗ ⟺ a⃗ × b⃗ = 0⃗ (zero vector, NOT scalar zero).'
    ],
    subConcepts: [
      {
        id: 'c5_1',
        title: 'Determinant Expansion of Cross Product',
        shortCue: '3x3 matrix determinant with i, j, k in row 1',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\vec{a} \\times \\vec{b} = \\det[\\hat{i}, \\hat{j}, \\hat{k}; a_i; b_i]'
      },
      {
        id: 'c5_2',
        title: 'Anticommutativity & Collinearity',
        shortCue: 'b⃗ × a⃗ = -(a⃗ × b⃗); a⃗ ∥ b⃗ ⟺ a⃗ × b⃗ = 0⃗',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})'
      },
      {
        id: 'c5_3',
        title: 'Parallelogram & Triangle Areas',
        shortCue: 'Area = |a⃗ × b⃗|; Area(Δ) = ½|a⃗ × b⃗|',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\text{Area}(\\Delta) = \\frac{1}{2}|\\vec{a} \\times \\vec{b}|'
      }
    ]
  },
  {
    id: 'm6',
    moduleNumber: '06',
    title: 'Vector Projections & Triple Products',
    shortTitle: 'Projections & Triple Products',
    description: 'Signed scalar shadow projection of a vector on another, vector projection along lines, perpendicular component decomposition, and scalar triple product volume of parallelepiped.',
    streamId: 'stream_b',
    iconName: 'Compass',
    accentHex: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
    readTabConceptIndex: 10,
    keyFormula: '\\operatorname{proj}_{\\vec{b}} \\vec{a} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}, \\quad [\\vec{a} \\; \\vec{b} \\; \\vec{c}] = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})',
    examFrequency: 'High',
    difficulty: 'Advanced',
    visualizerKey: 'DotProductAngleVisualizer',
    corePrinciples: [
      'Scalar projection of a⃗ on b⃗ is a⃗ · b̂ = (a⃗ · b⃗) / |b⃗| (signed real number).',
      'Vector projection is the scalar projection multiplied by the unit vector b̂: ((a⃗ · b⃗)/|b⃗|²)b⃗.',
      'Scalar triple product [a⃗ b⃗ c⃗] computes signed volume of parallelepiped; equals 0 if coplanar.'
    ],
    pitfalls: [
      'Dividing by magnitude of a⃗ instead of b⃗ when projecting a⃗ on b⃗.',
      'Omitting absolute value when computing geometric volume from scalar triple product: Vol = |[a⃗ b⃗ c⃗]|.'
    ],
    subConcepts: [
      {
        id: 'c6_1',
        title: 'Scalar Projection on a Vector',
        shortCue: 'proj_b(a) = (a⃗ · b⃗) / |b⃗|',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '\\operatorname{proj}_{\\vec{b}} \\vec{a} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}'
      },
      {
        id: 'c6_2',
        title: 'Vector Projection Decomposition',
        shortCue: 'a⃗ = a⃗_parallel + a⃗_perp',
        hasFormula: true,
        hasTrap: false,
        isHighYield: true,
        formula: '\\vec{a}_{\\parallel} = \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}'
      },
      {
        id: 'c6_3',
        title: 'Scalar Triple Product & Coplanarity',
        shortCue: '[a⃗ b⃗ c⃗] = 0 ⟺ coplanar vectors',
        hasFormula: true,
        hasTrap: true,
        isHighYield: true,
        formula: '[\\vec{a} \\; \\vec{b} \\; \\vec{c}] = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})'
      }
    ]
  }
];

export const MASTER_FORMULAS: MasterFormula[] = [
  {
    id: 'f1',
    name: '3D Vector Magnitude & Normalization',
    category: 'Vector Algebra & Components',
    latex: '|\\vec{r}| = \\sqrt{x^2 + y^2 + z^2}, \\quad \\hat{r} = \\frac{\\vec{r}}{|\\vec{r}|}',
    variables: 'r⃗: spatial vector, x,y,z: Cartesian components, r̂: unit vector',
    conditions: '|r⃗| > 0 (unit vector undefined for zero vector)',
    trap: 'Computing unit vector without dividing by magnitude: (x, y, z) is not unit length unless x²+y²+z²=1.'
  },
  {
    id: 'f2',
    name: 'Fundamental Direction Cosines Identity',
    category: 'Direction Cosines & Section',
    latex: 'l^2 + m^2 + n^2 = \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
    variables: 'l, m, n: direction cosines, α, β, γ: angles with coordinate axes',
    conditions: 'Valid for all 3D direction rays in Euclidean space',
    trap: 'Using direction ratios a, b, c directly in place of l, m, n; direction ratios must be normalized first.'
  },
  {
    id: 'f3',
    name: 'Internal & External Section Formula',
    category: 'Direction Cosines & Section',
    latex: '\\vec{r} = \\frac{m\\vec{b} \\pm n\\vec{a}}{m \\pm n}',
    variables: 'a⃗, b⃗: endpoint position vectors, m, n: segment division ratio',
    conditions: '+ for internal division, - for external division (m ≠ n)',
    trap: 'Inverting ratio assignments: m always scales b⃗ (the second named point) and n scales a⃗.'
  },
  {
    id: 'f4',
    name: 'Parallelogram Law of Vector Addition',
    category: 'Vector Algebra & Components',
    latex: '|\\vec{a} + \\vec{b}| = \\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2 + 2|\\vec{a}||\\vec{b}|\\cos\\theta}',
    variables: 'a⃗, b⃗: coinitial vectors, θ: interior angle between them',
    conditions: '0 ≤ θ ≤ π',
    trap: 'Forgetting the + sign in front of 2ab cos θ for addition vs the - sign in subtraction |a⃗ - b⃗|.'
  },
  {
    id: 'f5',
    name: 'Cartesian Scalar Dot Product',
    category: 'Dot Product & Projections',
    latex: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1 b_1 + a_2 b_2 + a_3 b_3',
    variables: 'a⃗, b⃗: vectors, a_i, b_i: orthogonal components, θ: angle',
    conditions: 'Result is a scalar real number (NOT a vector)',
    trap: 'Treating dot product as a vector; a⃗ · b⃗ produces a real scalar number with no direction.'
  },
  {
    id: 'f6',
    name: 'Orthogonality Criterion',
    category: 'Dot Product & Projections',
    latex: '\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0 \\iff a_1 b_1 + a_2 b_2 + a_3 b_3 = 0',
    variables: 'a⃗, b⃗: non-zero vectors',
    conditions: '|a⃗| ≠ 0 and |b⃗| ≠ 0',
    trap: 'Assuming a⃗ · b⃗ = 0 implies either a⃗ = 0 or b⃗ = 0; non-zero perpendicular vectors always have zero dot product.'
  },
  {
    id: 'f7',
    name: 'Determinant Cross Product Formula',
    category: 'Cross Product & Areas',
    latex: '\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix} = (a_2 b_3 - a_3 b_2)\\hat{i} - (a_1 b_3 - a_3 b_1)\\hat{j} + (a_1 b_2 - a_2 b_1)\\hat{k}',
    variables: 'a⃗, b⃗: 3D vectors',
    conditions: 'Orthogonal to both a⃗ and b⃗',
    trap: 'Dropping the alternating minus sign on the j-hat component during cofactor expansion.'
  },
  {
    id: 'f8',
    name: 'Parallelogram & Triangle Vector Area',
    category: 'Cross Product & Areas',
    latex: '\\text{Area}_{\\text{parallelogram}} = |\\vec{a} \\times \\vec{b}|, \\quad \\text{Area}_{\\Delta} = \\frac{1}{2}|\\vec{a} \\times \\vec{b}|',
    variables: 'a⃗, b⃗: adjacent edge vectors of parallelogram or triangle',
    conditions: 'a⃗ and b⃗ coinitial at one vertex',
    trap: 'Using cross product of diagonals instead of sides; for diagonals d₁ and d₂, Area = ½|d⃗₁ × d⃗₂|.'
  },
  {
    id: 'f9',
    name: 'Scalar Projection of Vector on Line',
    category: 'Dot Product & Projections',
    latex: '\\operatorname{proj}_{\\vec{b}} \\vec{a} = \\vec{a} \\cdot \\hat{b} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}',
    variables: 'a⃗: projected vector, b⃗: target direction vector',
    conditions: '|b⃗| > 0',
    trap: 'Dividing by |a⃗| instead of |b⃗|; the target line vector b⃗ provides the denominator magnitude.'
  }
];

export const CONCEPT_BRIDGES: ConceptBridge[] = [
  {
    id: 'b1',
    sourceModule: 'Vectors & 3D Components',
    targetChapter: 'Three-Dimensional Geometry',
    relationship: 'Position vector r⃗ = xî + yĵ + zk̂ defines coordinates of point P(x, y, z) in 3D Euclidean space.',
    takeaway: 'Every 3D line r⃗ = a⃗ + λb⃗ is an extension of vector addition and scalar multiplication.'
  },
  {
    id: 'b2',
    sourceModule: 'Direction Cosines & Ratios',
    targetChapter: 'Three-Dimensional Geometry',
    relationship: 'Direction cosines (l, m, n) define the exact orientation vector of straight lines and plane normal vectors.',
    takeaway: 'Angle between two 3D lines equals cos θ = |l₁l₂ + m₁m₂ + n₁n₂|.'
  },
  {
    id: 'b3',
    sourceModule: 'Section Formula',
    targetChapter: 'Coordinate Geometry',
    relationship: 'Internal and external division generalizes 2D Cartesian section formula into coordinate-free vector notation.',
    takeaway: 'Centroids, incenters, and orthocenters of polygons are linear vector combinations.'
  },
  {
    id: 'b4',
    sourceModule: 'Dot Product & Orthogonality',
    targetChapter: 'Work, Energy & Power (Physics)',
    relationship: 'Work done by force vector F⃗ over displacement d⃗ is W = F⃗ · d⃗.',
    takeaway: 'Conservative force fields and perpendicular magnetic Lorentz forces (F⃗ ⊥ v⃗ ⟹ W = 0) stem directly from dot product.'
  },
  {
    id: 'b5',
    sourceModule: 'Cross Product & Normals',
    targetChapter: 'Rotational Motion & Magnetism (Physics)',
    relationship: 'Torque τ⃗ = r⃗ × F⃗, angular momentum L⃗ = r⃗ × p⃗, and magnetic force F⃗ = q(v⃗ × B⃗) are vector cross products.',
    takeaway: 'Right-hand rule determines rotational axis and magnetic deflection trajectories.'
  },
  {
    id: 'b6',
    sourceModule: 'Scalar Triple Product',
    targetChapter: 'Matrices & Determinants',
    relationship: 'Scalar triple product [a⃗ b⃗ c⃗] is precisely the 3x3 determinant of row vectors formed by a⃗, b⃗, and c⃗.',
    takeaway: 'Coplanarity of three vectors is identical to singularity det(M) = 0 of the matrix.'
  }
];

export const MICRO_CHALLENGES: MicroChallenge[] = [
  {
    id: 'q1',
    question: 'If a vector makes angles 60° and 45° with the X and Y axes respectively, what angle θ does it make with the Z axis?',
    options: ['45° or 135°', '60° or 120°', '30° or 150°', '90° only'],
    correctIndex: 1,
    explanation: 'Using l² + m² + n² = 1: cos²(60°) + cos²(45°) + cos²θ = 1 ⟹ (1/2)² + (1/√2)² + cos²θ = 1 ⟹ 1/4 + 1/2 + cos²θ = 1 ⟹ cos²θ = 1/4 ⟹ cos θ = ±1/2 ⟹ θ = 60° or 120°.',
    topicTag: 'Direction Cosines'
  },
  {
    id: 'q2',
    question: 'For two non-zero vectors a⃗ and b⃗, if |a⃗ + b⃗| = |a⃗ - b⃗|, what is the angle between a⃗ and b⃗?',
    options: ['0°', '45°', '90°', '180°'],
    correctIndex: 2,
    explanation: 'Squaring both sides: |a⃗|² + |b⃗|² + 2(a⃗ · b⃗) = |a⃗|² + |b⃗|² - 2(a⃗ · b⃗) ⟹ 4(a⃗ · b⃗) = 0 ⟹ a⃗ · b⃗ = 0. Since both vectors are non-zero, they must be orthogonal (θ = 90°).',
    topicTag: 'Dot Product & Parallelogram'
  },
  {
    id: 'q3',
    question: 'If |a⃗ · b⃗| = |a⃗ × b⃗| for non-zero vectors a⃗ and b⃗, what is the angle between them?',
    options: ['30°', '45°', '60°', '90°'],
    correctIndex: 1,
    explanation: '|a⃗||b⃗|cos θ = |a⃗||b⃗|sin θ (for acute angle) ⟹ tan θ = 1 ⟹ θ = 45° (or π/4).',
    topicTag: 'Dot & Cross Product'
  },
  {
    id: 'q4',
    question: 'What is the scalar projection of the vector a⃗ = 2î + 3ĵ + 2k̂ on the vector b⃗ = î + 2ĵ + k̂?',
    options: ['10/√6', '5/√6', '10/√17', '8/√6'],
    correctIndex: 0,
    explanation: 'Scalar projection = (a⃗ · b⃗) / |b⃗|. Here a⃗ · b⃗ = (2)(1) + (3)(2) + (2)(1) = 2 + 6 + 2 = 10. |b⃗| = √(1² + 2² + 1²) = √6. Thus, projection = 10/√6.',
    topicTag: 'Projections'
  },
  {
    id: 'q5',
    question: 'If the vectors 2î - ĵ + k̂, î + 2ĵ - 3k̂, and 3î + λĵ + 5k̂ are coplanar, find the value of λ.',
    options: ['-4', '-2', '2', '4'],
    correctIndex: 0,
    explanation: 'Three vectors are coplanar if their scalar triple product (determinant) is zero: |[2, -1, 1; 1, 2, -3; 3, λ, 5]| = 0. Expanding: 2(10 + 3λ) - (-1)(5 + 9) + 1(λ - 6) = 0 ⟹ 20 + 6λ + 14 + λ - 6 = 0 ⟹ 7λ + 28 = 0 ⟹ λ = -4.',
    topicTag: 'Scalar Triple Product'
  }
];
