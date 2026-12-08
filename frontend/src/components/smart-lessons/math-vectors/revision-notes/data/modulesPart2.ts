import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── MODULE 08 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-08',
    number: 8,
    title: 'Section Formula and Division of Line Segments',
    shortTitle: 'Section Formula',
    priority: 'Very High',
    category: 'Analytical Geometry',
    estimatedMinutes: 16,
    conceptSnapshot:
      'The section formula calculates the position vector of a point P dividing a directed line segment AB in the ratio m:n. For internal division, P lies between A and B with r = (mb + na)/(m + n). Crucially, the ratio weight m (distance from A) multiplies the opposite position vector b. For external division with m ≠ n, r = (mb - na)/(m - n). The triangle centroid is the arithmetic mean g = (a + b + c)/3.',
    definitions: [
      {
        term: 'Internal Division',
        symbol: 'AP : PB = m : n',
        definition:
          'Point P lies on the segment AB such that the directed lengths satisfy AP/PB = m/n with m, n > 0.',
        condition: '\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}. Notice m multiplies \\vec{b} and n multiplies \\vec{a}.',
      },
      {
        term: 'External Division',
        symbol: 'AP : PB = m : n \\; (m \\neq n)',
        definition:
          'Point P lies on the extension of segment AB outside A and B such that AP/PB = m/n with m ≠ n > 0.',
        condition: '\\vec{r} = \\frac{m\\vec{b} - n\\vec{a}}{m - n}. Undefined if m = n (point at infinity).',
      },
      {
        term: 'Midpoint Formula',
        symbol: '\\vec{r}_{\\text{mid}}',
        definition: 'The point dividing line segment AB internally in the equal ratio 1:1.',
        condition: '\\vec{r}_{\\text{mid}} = \\frac{\\vec{a} + \\vec{b}}{2}.',
      },
      {
        term: 'Centroid of a Triangle',
        symbol: '\\vec{g}',
        definition:
          'The concurrence point of the three medians of a triangle, dividing each median internally in the ratio 2:1 from vertex to opposite midpoint.',
        condition: '\\vec{g} = \\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}.',
      },
    ],
    formulas: [
      {
        id: 'sec-internal-vec',
        title: 'Internal Section Formula (Vector Form)',
        latex: '\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}',
        condition: 'AP : PB = m : n \\quad (m, n > 0)',
        meaning: 'Position vector of point dividing AB internally.',
      },
      {
        id: 'sec-internal-cart',
        title: 'Internal Section Formula (Cartesian Form)',
        latex: 'P = \\left(\\frac{mx_2 + nx_1}{m+n}, \\frac{my_2 + ny_1}{m+n}, \\frac{mz_2 + nz_1}{m+n}\\right)',
        condition: 'A(x_1, y_1, z_1), B(x_2, y_2, z_2)',
        meaning: 'Component-by-component internal division coordinates.',
      },
      {
        id: 'sec-external-vec',
        title: 'External Section Formula (Vector Form)',
        latex: '\\vec{r} = \\frac{m\\vec{b} - n\\vec{a}}{m - n}',
        condition: 'm \\neq n > 0',
        meaning: 'Position vector of point dividing AB externally.',
        commonMistake: 'Using external formula when m = n (division by zero).',
      },
      {
        id: 'centroid-vec',
        title: 'Centroid of a Triangle',
        latex: '\\vec{g} = \\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}',
        condition: 'Vertices with position vectors \\vec{a}, \\vec{b}, \\vec{c}',
        meaning: 'Arithmetic mean of the 3 vertex position vectors.',
      },
    ],
    visualKey: 'section-formula-visualizer',
    visualCaption: 'Interactive internal division, external division, and triangle centroid with opposite ratio weights.',
    propertiesAndPatterns: [
      'Opposite weighting mnemonic: Segment AP = m is adjacent to A, but multiplies position vector b. Segment PB = n is adjacent to B, but multiplies position vector a.',
      'If k = m/n, the internal formula becomes \\vec{r} = \\frac{k\\vec{b} + \\vec{a}}{k + 1}. The external formula is \\vec{r} = \\frac{k\\vec{b} - \\vec{a}}{k - 1}.',
      'For any point O in space, \\vec{OA} + \\vec{OB} + \\vec{OC} = 3\\vec{OG}, where G is the centroid of triangle ABC. If G is the origin, \\vec{GA} + \\vec{GB} + \\vec{GC} = \\vec{0}.',
    ],
    shortcuts: [
      {
        title: 'Instant Coordinate Plane Division Test',
        technique:
          'The ratio in which the xy-plane divides AB is -z_1 / z_2; yz-plane is -x_1 / x_2; zx-plane is -y_1 / y_2. Positive ratio = internal; negative ratio = external.',
        latex: '\\frac{m}{n} = -\\frac{z_1}{z_2} \\;\\text{(xy-plane)}',
      },
      {
        title: 'k:1 Single Parameter Method',
        technique: 'Assume the ratio is k:1. If k > 0, division is internal; if k < 0, division is external in ratio |k|:1.',
        latex: '\\vec{r} = \\frac{k\\vec{b} + \\vec{a}}{k + 1}',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find the ratio in which the yz-plane divides the line segment joining A(-2, 4, 7) and B(3, -5, 8), and find the coordinates of the point of intersection.',
        steps: [
          'On the yz-plane, x = 0.',
          'Shortcut ratio: m/n = -x_1 / x_2 = -(-2) / 3 = 2/3.',
          'Since ratio 2:3 is positive, division is internal in ratio 2:3.',
          'Calculate intersection: x = 0; y = \\frac{2(-5)+3(4)}{2+3} = \\frac{2}{5}; z = \\frac{2(8)+3(7)}{2+3} = \\frac{37}{5}.',
        ],
        takeaway: 'Ratio 2:3 internally at P(0, 2/5, 37/5).',
      },
    ],
    traps: [
      {
        id: 'trap-08-ratio-swap',
        trap: 'The ratio weight m multiplies vector a in internal division.',
        whyWrong: 'Weight m multiplies the OPPOSITE endpoint vector b: \\vec{r} = (m\\vec{b} + n\\vec{a})/(m+n).',
        correction: 'Reversing the weights gives the point Q dividing in ratio n:m, which is incorrect.',
        latex: '\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}',
      },
      {
        id: 'trap-08-external-one-one',
        trap: 'External division exists for equal ratio 1:1.',
        whyWrong: 'm - n = 0 leads to division by zero; no point on the line outside AB can be equidistant from both distinct points A and B.',
        correction: 'External division requires m ≠ n. Equal ratio 1:1 is only valid internally (midpoint).',
        latex: 'm \\neq n \\;\\text{for external division}',
      },
    ],
    rapidRecall: [
      'Internal: \\vec{r} = (m\\vec{b} + n\\vec{a})/(m + n); \\quad External: \\vec{r} = (m\\vec{b} - n\\vec{a})/(m - n) \\; (m \\neq n).',
      'Midpoint: \\vec{r} = (\\vec{a} + \\vec{b})/2; \\quad Centroid: \\vec{g} = (\\vec{a} + \\vec{b} + \\vec{c})/3.',
      'Plane division shortcut: xy-plane divides in ratio -z_1/z_2; yz-plane in -x_1/x_2; zx-plane in -y_1/y_2.',
      'Centroid property: \\vec{GA} + \\vec{GB} + \\vec{GC} = \\vec{0}.',
    ],
  },

  // ── MODULE 09 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-09',
    number: 9,
    title: 'Dot Product of Vectors',
    shortTitle: 'Dot Product',
    priority: 'Very High',
    category: 'Vector Products',
    estimatedMinutes: 18,
    conceptSnapshot:
      'The scalar (dot) product of two vectors a and b is defined geometrically as a · b = |a||b| cos θ, where θ ∈ [0, π]. It produces a pure scalar. In Cartesian components, a · b = a_x b_x + a_y b_y + a_z b_z. The dot product is positive for acute angles, negative for obtuse angles, and vanishes if and only if two non-zero vectors are perpendicular (orthogonal).',
    definitions: [
      {
        term: 'Geometric Definition of Dot Product',
        symbol: '\\vec{a} \\cdot \\vec{b}',
        definition:
          'The product of the magnitudes of two vectors and the cosine of the included angle between their co-initial directions.',
        condition: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos\\theta \\quad (0 \\le \\theta \\le \\pi).',
      },
      {
        term: 'Cartesian Definition of Dot Product',
        symbol: 'a_x b_x + a_y b_y + a_z b_z',
        definition: 'The sum of the products of corresponding Cartesian scalar components.',
        condition: 'Derived from orthonormal unit vector relations: \\hat{i}\\cdot\\hat{i}=1, \\hat{i}\\cdot\\hat{j}=0.',
      },
      {
        term: 'Condition of Orthogonality',
        symbol: '\\vec{a} \\perp \\vec{b}',
        definition: 'Two non-zero vectors are perpendicular if and only if their scalar product vanishes.',
        condition: '\\vec{a} \\cdot \\vec{b} = 0 \\iff a_x b_x + a_y b_y + a_z b_z = 0.',
      },
    ],
    formulas: [
      {
        id: 'dot-cart-formula',
        title: 'Cartesian Dot Product Formula',
        latex: '\\vec{a} \\cdot \\vec{b} = a_x b_x + a_y b_y + a_z b_z',
        condition: '\\vec{a}, \\vec{b} \\in \\mathbb{R}^3',
        meaning: 'Standard coordinate calculation of scalar product.',
      },
      {
        id: 'dot-angle-formula',
        title: 'Angle Between Two Vectors',
        latex: '\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|} = \\frac{a_x b_x + a_y b_y + a_z b_z}{\\sqrt{a_x^2+a_y^2+a_z^2}\\sqrt{b_x^2+b_y^2+b_z^2}}',
        condition: '\\vec{a} \\neq \\vec{0}, \\; \\vec{b} \\neq \\vec{0}',
        meaning: 'Computes included angle θ ∈ [0, π].',
      },
      {
        id: 'dot-self-mag',
        title: 'Self-Product (Magnitude Squared)',
        latex: '\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2 \\iff |\\vec{a}| = \\sqrt{\\vec{a} \\cdot \\vec{a}}',
        condition: 'Valid for all vectors.',
        meaning: 'Connects algebraic dot product directly to geometric Euclidean length.',
      },
      {
        id: 'dot-basis-ortho',
        title: 'Coordinate Basis Dot Products',
        latex: '\\hat{i}\\cdot\\hat{i} = \\hat{j}\\cdot\\hat{j} = \\hat{k}\\cdot\\hat{k} = 1; \\quad \\hat{i}\\cdot\\hat{j} = \\hat{j}\\cdot\\hat{k} = \\hat{k}\\cdot\\hat{i} = 0',
        condition: 'Standard Cartesian orthonormal basis',
        meaning: 'Orthonormality relations of coordinate axes.',
      },
    ],
    visualKey: 'dot-product-explorer',
    visualCaption: 'Interactive scalar product, angle variation, and orthogonality indicator (θ = 90°).',
    propertiesAndPatterns: [
      'Commutative: \\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}.',
      'Distributive over addition: \\vec{a} \\cdot (\\vec{b} + \\vec{c}) = \\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c}.',
      'Associative with scalars: (k\\vec{a}) \\cdot \\vec{b} = k(\\vec{a} \\cdot \\vec{b}) = \\vec{a} \\cdot (k\\vec{b}).',
      'NOT associative in general: (\\vec{a} \\cdot \\vec{b})\\vec{c} \\neq \\vec{a}(\\vec{b} \\cdot \\vec{c}). (\\vec{a}\\cdot\\vec{b})\\vec{c} is parallel to \\vec{c}, whereas \\vec{a}(\\vec{b}\\cdot\\vec{c}) is parallel to \\vec{a}.',
    ],
    shortcuts: [
      {
        title: 'Sign of Dot Product Angle Test',
        technique:
          '\\vec{a}\\cdot\\vec{b} > 0 → acute angle; \\vec{a}\\cdot\\vec{b} = 0 → right angle; \\vec{a}\\cdot\\vec{b} < 0 → obtuse angle.',
        latex: '\\operatorname{sgn}(\\vec{a}\\cdot\\vec{b}) = \\operatorname{sgn}(\\cos\\theta)',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find the angle between vectors \\vec{a} = \\hat{i} - 2\\hat{j} + 3\\hat{k} and \\vec{b} = 3\\hat{i} - 2\\hat{j} + \\hat{k}.',
        steps: [
          'Calculate dot product: \\vec{a} \\cdot \\vec{b} = (1)(3) + (-2)(-2) + (3)(1) = 3 + 4 + 3 = 10.',
          'Calculate magnitudes: |\\vec{a}| = \\sqrt{1+4+9} = \\sqrt{14}; \\quad |\\vec{b}| = \\sqrt{9+4+1} = \\sqrt{14}.',
          'Calculate cosine: \\cos\\theta = \\frac{10}{\\sqrt{14}\\sqrt{14}} = \\frac{10}{14} = \\frac{5}{7}.',
          'Solve for angle: \\theta = \\arccos(5/7).',
        ],
        takeaway: '\\theta = \\cos^{-1}(5/7).',
      },
    ],
    traps: [
      {
        id: 'trap-09-dot-scalar',
        trap: 'The dot product produces a vector quantity.',
        whyWrong: 'The dot product is fundamentally a SCALAR. Never write unit vectors on the result of a dot product.',
        correction: '\\vec{a} \\cdot \\vec{b} = 10, NOT 10\\hat{i} or 10\\vec{u}.',
        latex: '\\vec{a} \\cdot \\vec{b} \\in \\mathbb{R}',
      },
      {
        id: 'trap-09-zero-cancel',
        trap: 'If a · b = 0, then a = 0 or b = 0 (algebraic cancellation).',
        whyWrong: 'In vector algebra, \\vec{a} \\cdot \\vec{b} = 0 occurs whenever non-zero vectors are mutually perpendicular (θ = 90°).',
        correction: '\\hat{i} \\cdot \\hat{j} = 0, yet neither unit vector is zero.',
        latex: '\\vec{a}\\cdot\\vec{b}=0 \\iff \\vec{a} \\perp \\vec{b}',
      },
    ],
    rapidRecall: [
      '\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_x b_x + a_y b_y + a_z b_z.',
      '\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0 (for non-zero vectors).',
      '\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2; \\quad \\cos\\theta = (\\vec{a}\\cdot\\vec{b})/(|\\vec{a}||\\vec{b}|).',
      'Dot product produces a scalar; commutative; NOT associative.',
    ],
  },

  // ── MODULE 10 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-10',
    number: 10,
    title: 'Applications of Dot Product',
    shortTitle: 'Dot Product Applications',
    priority: 'Very High',
    category: 'Vector Applications',
    estimatedMinutes: 17,
    conceptSnapshot:
      'The dot product is the primary analytical tool for expanding squared vector expressions: |a ± b|² = |a|² + |b|² ± 2(a · b). It proves that the diagonals of a parallelogram are perpendicular if and only if it is a rhombus ((a+b)·(a-b) = |a|² - |b|²). The Cauchy-Schwarz inequality |a · b| ≤ |a||b| provides sharp algebraic bounds, and physics models work done as W = F · s.',
    definitions: [
      {
        term: 'Squared Magnitude Expansion',
        symbol: '|\\vec{a} \\pm \\vec{b}|^2',
        definition: 'Expanding the norm squared of a linear combination of vectors via dot product self-multiplication.',
        condition: '|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2(\\vec{a} \\cdot \\vec{b}).',
      },
      {
        term: 'Rhombus Diagonal Orthogonality',
        symbol: '(\\vec{a}+\\vec{b}) \\perp (\\vec{a}-\\vec{b})',
        definition: 'Diagonals of a parallelogram are perpendicular if and only if adjacent sides are equal in length.',
        condition: '(\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2 = 0 \\iff |\\vec{a}| = |\\vec{b}|.',
      },
      {
        term: 'Cauchy-Schwarz Inequality',
        symbol: '|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|',
        definition: 'The magnitude of the dot product is bounded above by the product of individual magnitudes.',
        condition: 'Equality holds if and only if \\vec{a} and \\vec{b} are collinear.',
      },
    ],
    formulas: [
      {
        id: 'dot-sq-sum',
        title: 'Squared Sum Formula',
        latex: '|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2(\\vec{a} \\cdot \\vec{b})',
        condition: 'Valid for all vectors',
        meaning: 'Expands the norm squared of a vector sum.',
      },
      {
        id: 'dot-sq-diff',
        title: 'Squared Difference Formula',
        latex: '|\\vec{a} - \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 - 2(\\vec{a} \\cdot \\vec{b})',
        condition: 'Valid for all vectors',
        meaning: 'Expands the norm squared of a vector difference.',
      },
      {
        id: 'cauchy-schwarz-vec',
        title: 'Cauchy-Schwarz Inequality (Cartesian Form)',
        latex: '(a_x b_x + a_y b_y + a_z b_z)^2 \\le (a_x^2 + a_y^2 + a_z^2)(b_x^2 + b_y^2 + b_z^2)',
        condition: 'Valid for all real triples',
        meaning: 'Direct algebraic consequence of cos² θ ≤ 1.',
      },
      {
        id: 'line-angle-acute',
        title: 'Acute Angle Between Two Lines',
        latex: '\\cos\\theta = \\frac{|\\vec{d}_1 \\cdot \\vec{d}_2|}{|\\vec{d}_1| |\\vec{d}_2|} \\quad (0 \\le \\theta \\le \\pi/2)',
        condition: '\\vec{d}_1, \\vec{d}_2 \\text{ are direction vectors of the lines}',
        meaning: 'Absolute value ensures the acute or right angle is selected.',
      },
    ],
    visualKey: 'dot-product-applications',
    visualCaption: 'Parallelogram law, rhombus perpendicular diagonals, and Cauchy-Schwarz geometric bounds.',
    propertiesAndPatterns: [
      'If three vectors satisfy \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}, squaring both sides yields: |\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0.',
      'The minimum value of \\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a} for unit vectors summing to zero is -3/2.',
      'Work done by a constant force: W = \\vec{F} \\cdot \\vec{d} = F d \\cos\\theta.',
    ],
    shortcuts: [
      {
        title: 'Sum to Zero Mutual Dot Product Shortcut',
        technique:
          'If \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}, then \\sum (\\vec{a}\\cdot\\vec{b}) = -1/2 \\sum |\\vec{a}|^2. For unit vectors, sum = -3/2.',
        latex: '\\sum (\\vec{a}\\cdot\\vec{b}) = -\\frac{3}{2} \\;\\text{(for unit vectors)}',
      },
    ],
    microExamples: [
      {
        prompt:
          'If \\vec{a}, \\vec{b}, \\vec{c} are unit vectors such that \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}, find \\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}.',
        steps: [
          'Given |\\vec{a}| = |\\vec{b}| = |\\vec{c}| = 1 and \\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}.',
          'Square both sides: |\\vec{a} + \\vec{b} + \\vec{c}|^2 = 0.',
          'Expand: 1 + 1 + 1 + 2S = 0 \\implies 3 + 2S = 0 \\implies S = -3/2.',
        ],
        takeaway: 'S = -3/2.',
      },
    ],
    traps: [
      {
        id: 'trap-10-line-angle-sign',
        trap: 'The angle between two lines can be obtuse (e.g. 120°).',
        whyWrong: 'Lines are undirected geometric objects. The angle between two lines is defined as the acute (or right) angle in [0, π/2].',
        correction: 'Always take |cos θ| for lines: if vectors give 120°, the line angle is 180° - 120° = 60°.',
        latex: '\\cos\\theta = \\frac{|\\vec{d}_1 \\cdot \\vec{d}_2|}{|\\vec{d}_1||\\vec{d}_2|} \\ge 0',
      },
    ],
    rapidRecall: [
      '|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2(\\vec{a}\\cdot\\vec{b}).',
      '(\\vec{a}+\\vec{b})\\cdot(\\vec{a}-\\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2 (zero iff rhombus).',
      '\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0} \\implies \\sum(\\vec{a}\\cdot\\vec{b}) = -\\frac{1}{2}\\sum|\\vec{a}|^2.',
      'Cauchy-Schwarz: |\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}||\\vec{b}|.',
    ],
  },

  // ── MODULE 11 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-11',
    number: 11,
    title: 'Cross Product of Vectors',
    shortTitle: 'Cross Product',
    priority: 'Very High',
    category: 'Vector Products',
    estimatedMinutes: 20,
    conceptSnapshot:
      'The vector (cross) product of two vectors a and b produces a vector perpendicular to both, oriented via the right-hand rule: a × b = |a||b| sin θ n̂. In Cartesian form, it is computed via a 3×3 symbolic determinant. Cross product is anti-commutative (b × a = -(a × b)), not associative, and vanishes if and only if two non-zero vectors are parallel or collinear.',
    definitions: [
      {
        term: 'Vector (Cross) Product',
        symbol: '\\vec{a} \\times \\vec{b}',
        definition:
          'A binary vector operation producing a vector perpendicular to the plane of the two input vectors, with magnitude equal to the area of the spanned parallelogram.',
        condition: '\\vec{a} \\times \\vec{b} = |\\vec{a}| |\\vec{b}| \\sin\\theta \\;\\hat{n} \\quad (0 \\le \\theta \\le \\pi).',
      },
      {
        term: 'Right-Hand Rule',
        symbol: '\\hat{n}',
        definition:
          'If the fingers of the right hand curl from \\vec{a} to \\vec{b} through the smaller angle \\theta, the extended thumb points in the direction of \\vec{a} \\times \\vec{b}.',
        condition: '\\hat{n} \\perp \\vec{a} \\quad\\text{and}\\quad \\hat{n} \\perp \\vec{b}.',
      },
      {
        term: 'Anti-commutativity',
        symbol: '\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})',
        definition: 'Swapping the order of vectors in a cross product negates the resulting vector.',
        condition: 'Magnitude is unchanged: |\\vec{b} \\times \\vec{a}| = |\\vec{a} \\times \\vec{b}|.',
      },
    ],
    formulas: [
      {
        id: 'cross-det-formula',
        title: 'Cartesian Determinant Formula',
        latex: '\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_x & a_y & a_z \\\\ b_x & b_y & b_z \\end{vmatrix} = (a_y b_z - a_z b_y)\\hat{i} - (a_x b_z - a_z b_x)\\hat{j} + (a_x b_y - a_y b_x)\\hat{k}',
        condition: '\\vec{a}, \\vec{b} \\in \\mathbb{R}^3',
        meaning: 'Standard 3x3 determinant expansion method.',
      },
      {
        id: 'cross-basis-cycle',
        title: 'Unit Vector Cyclic Relations',
        latex: '\\hat{i} \\times \\hat{j} = \\hat{k}, \\quad \\hat{j} \\times \\hat{k} = \\hat{i}, \\quad \\hat{k} \\times \\hat{i} = \\hat{j}',
        condition: 'Cyclic order: i → j → k → i',
        meaning: 'Reversed order yields negative unit vectors.',
      },
      {
        id: 'cross-parallel-test',
        title: 'Self-Product and Parallelism Condition',
        latex: '\\vec{a} \\times \\vec{a} = \\vec{0}; \\qquad \\vec{a} \\parallel \\vec{b} \\iff \\vec{a} \\times \\vec{b} = \\vec{0}',
        condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}',
        meaning: 'Cross product of parallel vectors vanishes because sin(0) = sin(π) = 0.',
      },
      {
        id: 'cross-unit-normal',
        title: 'Unit Normal to a Plane',
        latex: '\\hat{n} = \\pm \\frac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}',
        condition: '\\vec{a} \\nparallel \\vec{b}',
        meaning: 'Gives the two unit vectors mutually perpendicular to both a and b.',
      },
    ],
    visualKey: 'cross-product-3d-lab',
    visualCaption: '3D right-hand rule, perpendicular normal vector, and anti-commutativity swap.',
    propertiesAndPatterns: [
      'Anti-commutative: \\vec{a} \\times \\vec{b} = -(\\vec{b} \\times \\vec{a}).',
      'Distributive over addition: \\vec{a} \\times (\\vec{b} + \\vec{c}) = \\vec{a} \\times \\vec{b} + \\vec{a} \\times \\vec{c}.',
      'NOT associative: \\vec{a} \\times (\\vec{b} \\times \\vec{c}) \\neq (\\vec{a} \\times \\vec{b}) \\times \\vec{c}.',
      'Orthogonal to both inputs: (\\vec{a} \\times \\vec{b}) \\cdot \\vec{a} = 0 and (\\vec{a} \\times \\vec{b}) \\cdot \\vec{b} = 0.',
    ],
    shortcuts: [
      {
        title: 'Middle Determinant Minus Sign Alert',
        technique:
          'Always write: +\\hat{i}(a_y b_z - a_z b_y) - \\hat{j}(a_x b_z - a_z b_x) + \\hat{k}(a_x b_y - a_y b_x). The j-component has an intrinsic minus sign.',
        latex: '-\\hat{j}(a_x b_z - a_z b_x)',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find a unit vector perpendicular to both \\vec{a} = 2\\hat{i} + \\hat{j} + \\hat{k} and \\vec{b} = \\hat{i} - \\hat{j} + 2\\hat{k}.',
        steps: [
          'Compute cross product: \\vec{a} \\times \\vec{b} = \\hat{i}(2 - (-1)) - \\hat{j}(4 - 1) + \\hat{k}(-2 - 1) = 3\\hat{i} - 3\\hat{j} - 3\\hat{k}.',
          'Compute magnitude: |\\vec{a} \\times \\vec{b}| = \\sqrt{3^2 + (-3)^2 + (-3)^2} = \\sqrt{27} = 3\\sqrt{3}.',
          'Normalize: \\hat{n} = \\pm \\frac{3\\hat{i} - 3\\hat{j} - 3\\hat{k}}{3\\sqrt{3}} = \\pm \\frac{1}{\\sqrt{3}}(\\hat{i} - \\hat{j} - \\hat{k}).',
        ],
        takeaway: '\\hat{n} = \\pm \\frac{1}{\\sqrt{3}}(\\hat{i} - \\hat{j} - \\hat{k}).',
      },
    ],
    traps: [
      {
        id: 'trap-11-cross-scalar',
        trap: 'The cross product produces a scalar like the dot product.',
        whyWrong: 'The cross product produces a full 3D vector perpendicular to both inputs; only |a × b| is a scalar.',
        correction: '\\hat{i} \\times \\hat{j} = \\hat{k} (a vector along the z-axis).',
        latex: '\\vec{a} \\times \\vec{b} \\in \\mathbb{R}^3',
      },
      {
        id: 'trap-11-cross-assoc',
        trap: 'Cross product is associative: a × (b × c) = (a × b) × c.',
        whyWrong: 'Cross product is NOT associative. (\\hat{i}\\times\\hat{i})\\times\\hat{j} = \\vec{0}, but \\hat{i}\\times(\\hat{i}\\times\\hat{j}) = -\\hat{j}.',
        correction: 'Parentheses cannot be shifted in cross product expressions.',
        latex: '\\vec{a} \\times (\\vec{b} \\times \\vec{c}) \\neq (\\vec{a} \\times \\vec{b}) \\times \\vec{c}',
      },
    ],
    rapidRecall: [
      '\\vec{a} \\times \\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}; \\quad \\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b}).',
      'Determinant expansion with alternating signs (+, -, +).',
      'Cyclic order: \\hat{i}\\times\\hat{j}=\\hat{k}, \\hat{j}\\times\\hat{k}=\\hat{i}, \\hat{k}\\times\\hat{i}=\\hat{j}.',
      '\\vec{a} \\parallel \\vec{b} \\iff \\vec{a} \\times \\vec{b} = \\vec{0}.',
    ],
  },

  // ── MODULE 12 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-12',
    number: 12,
    title: 'Applications of Cross Product',
    shortTitle: 'Cross Product Applications',
    priority: 'Very High',
    category: 'Vector Applications',
    estimatedMinutes: 17,
    conceptSnapshot:
      'The magnitude of the cross product equals the area of the parallelogram formed by vectors a and b: Area = |a × b|. The area of the triangle formed by side vectors is 1/2 |a × b|. If diagonals d_1 and d_2 of a parallelogram are given, Area = 1/2 |d_1 × d_2|. Lagrange’s identity |a × b|² + (a · b)² = |a|²|b|² links dot and cross products fundamentally.',
    definitions: [
      {
        term: 'Parallelogram Area (Sides)',
        symbol: '\\text{Area}_{\\parallel}',
        definition: 'The geometric area of the parallelogram formed by adjacent side vectors a and b.',
        condition: '\\text{Area}_{\\parallel} = |\\vec{a} \\times \\vec{b}| = |\\vec{a}| |\\vec{b}| \\sin\\theta.',
      },
      {
        term: 'Triangle Area',
        symbol: '\\text{Area}_{\\triangle}',
        definition: 'The area of the triangle formed by two co-initial side vectors.',
        condition: '\\text{Area}_{\\triangle} = \\frac{1}{2}|\\vec{a} \\times \\vec{b}| = \\frac{1}{2}|\\vec{AB} \\times \\vec{AC}|.',
      },
      {
        term: 'Parallelogram Area (Diagonals)',
        symbol: '\\text{Area}_{\\text{diag}}',
        definition: 'The area of a parallelogram expressed in terms of its two diagonal vectors.',
        condition: '\\text{Area} = \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|. Requires the 1/2 factor.',
      },
      {
        term: 'Collinearity of Three Points',
        symbol: '\\vec{AB} \\times \\vec{AC} = \\vec{0}',
        definition: 'Three points A, B, C lie on a single straight line if the triangle area formed by them is zero.',
        condition: 'Equivalent to \\vec{AB} \\parallel \\vec{AC}.',
      },
    ],
    formulas: [
      {
        id: 'area-para-sides',
        title: 'Parallelogram Area (Sides)',
        latex: '\\text{Area} = |\\vec{a} \\times \\vec{b}|',
        condition: '\\vec{a}, \\vec{b} \\text{ are adjacent side vectors}',
        meaning: 'Area spanned by adjacent vectors.',
      },
      {
        id: 'area-tri-vertices',
        title: 'Triangle Area (Vertices)',
        latex: '\\text{Area} = \\frac{1}{2}|\\vec{AB} \\times \\vec{AC}| = \\frac{1}{2}|(\\vec{b}-\\vec{a}) \\times (\\vec{c}-\\vec{a})|',
        condition: 'Vertices A, B, C with position vectors \\vec{a}, \\vec{b}, \\vec{c}',
        meaning: 'Standard formula for triangle area from 3 vertices.',
      },
      {
        id: 'area-para-diagonals',
        title: 'Parallelogram Area (Diagonals)',
        latex: '\\text{Area} = \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|',
        condition: '\\vec{d}_1 = \\vec{a} + \\vec{b}, \\; \\vec{d}_2 = \\vec{a} - \\vec{b}',
        meaning: 'Area computed from diagonal vectors.',
        commonMistake: 'Forgetting the 1/2 factor for diagonals.',
      },
      {
        id: 'lagrange-identity',
        title: 'Lagrange\'s Identity',
        latex: '|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2',
        condition: 'Valid for all 3D vectors.',
        meaning: 'Direct consequence of sin² θ + cos² θ = 1.',
      },
    ],
    visualKey: 'vector-area-explorer',
    visualCaption: 'Parallelogram area, triangle area, altitude calculation, and Lagrange identity verification.',
    propertiesAndPatterns: [
      'The area of any planar quadrilateral with diagonals d_1 and d_2 is Area = 1/2 |d_1 × d_2|.',
      'Lagrange\'s identity allows finding |a × b| from a · b without computing angle θ: |\\vec{a}\\times\\vec{b}| = \\sqrt{|\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2}.',
      'Torque in physics: \\vec{\\tau} = \\vec{r} \\times \\vec{F}, with magnitude \\tau = rF\\sin\\theta.',
    ],
    shortcuts: [
      {
        title: 'Instant Cross Product Magnitude via Lagrange',
        technique: '|\\vec{a} \\times \\vec{b}| = \\sqrt{|\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2}.',
        latex: '|\\vec{a}\\times\\vec{b}| = \\sqrt{|a|^2|b|^2 - (a\\cdot b)^2}',
      },
    ],
    microExamples: [
      {
        prompt:
          'If |\\vec{a}| = 10, |\\vec{b}| = 2, and \\vec{a} \\cdot \\vec{b} = 12, find the value of |\\vec{a} \\times \\vec{b}|.',
        steps: [
          'Apply Lagrange\'s identity: |\\vec{a}\\times\\vec{b}|^2 + 12^2 = (10)^2(2)^2.',
          'Calculate: |\\vec{a}\\times\\vec{b}|^2 + 144 = 400.',
          'Solve: |\\vec{a}\\times\\vec{b}|^2 = 400 - 144 = 256.',
          'Take square root: |\\vec{a}\\times\\vec{b}| = \\sqrt{256} = 16.',
        ],
        takeaway: '|\\vec{a} \\times \\vec{b}| = 16.',
      },
    ],
    traps: [
      {
        id: 'trap-12-diag-half',
        trap: 'Parallelogram area from diagonals is |d_1 × d_2| without the 1/2 factor.',
        whyWrong: '|\\vec{d}_1 \\times \\vec{d}_2| = 2|\\vec{a} \\times \\vec{b}| = 2(\\text{Area}).',
        correction: 'The diagonal formula REQUIRES the factor of 1/2: \\text{Area} = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|.',
        latex: '\\text{Area} = \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|',
      },
    ],
    rapidRecall: [
      'Parallelogram Area (sides): |\\vec{a} \\times \\vec{b}|; \\quad Parallelogram Area (diagonals): \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|.',
      'Triangle Area: \\frac{1}{2}|\\vec{AB} \\times \\vec{AC}|.',
      'Collinear points A, B, C: \\vec{AB} \\times \\vec{AC} = \\vec{0}.',
      'Lagrange: |\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2.',
    ],
  },

  // ── MODULE 13 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-13',
    number: 13,
    title: 'Projection of Vectors on Vectors and Lines',
    shortTitle: 'Vector Projections',
    priority: 'Very High',
    category: 'Orthogonal Projections',
    estimatedMinutes: 20,
    conceptSnapshot:
      'The projection of a vector a onto a non-zero vector b is its shadow cast along the line of b. The scalar projection is a signed real number: comp_b(a) = (a · b)/|b| = |a| cos θ. The vector projection scales the unit direction vector: proj_b(a) = [(a · b)/|b|²] b. Every vector decomposes uniquely into parallel and perpendicular components: a = a_∥ + a_⊥, satisfying |a|² = |a_∥|² + |a_⊥|².',
    definitions: [
      {
        term: 'Scalar Projection (Component)',
        symbol: '\\operatorname{comp}_{\\vec{b}}(\\vec{a})',
        definition:
          'The signed scalar length of the orthogonal projection of vector a along the direction of non-zero vector b.',
        condition: '\\operatorname{comp}_{\\vec{b}}(\\vec{a}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|} = |\\vec{a}|\\cos\\theta. Can be positive, zero, or negative.',
      },
      {
        term: 'Vector Projection',
        symbol: '\\operatorname{proj}_{\\vec{b}}(\\vec{a})',
        definition:
          'The vector directed along the line of b having magnitude equal to the absolute scalar projection and matching the signed direction.',
        condition: '\\operatorname{proj}_{\\vec{b}}(\\vec{a}) = \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b} = (\\vec{a} \\cdot \\hat{b})\\hat{b}. Denominator is |b|².',
      },
      {
        term: 'Perpendicular Component',
        symbol: '\\vec{a}_\\perp',
        definition: 'The vector component of a perpendicular to the direction vector b.',
        condition: '\\vec{a}_\\perp = \\vec{a} - \\operatorname{proj}_{\\vec{b}}(\\vec{a}). Magnitude is |\\vec{a}\\times\\vec{b}|/|\\vec{b}|.',
      },
    ],
    formulas: [
      {
        id: 'scalar-proj-formula',
        title: 'Scalar Projection of a on b',
        latex: '\\text{comp}_{\\vec{b}}(\\vec{a}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}',
        condition: '\\vec{b} \\neq \\vec{0}',
        meaning: 'Signed scalar shadow of a on b.',
      },
      {
        id: 'vector-proj-formula',
        title: 'Vector Projection of a on b',
        latex: '\\text{proj}_{\\vec{b}}(\\vec{a}) = \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b} = (\\vec{a} \\cdot \\hat{b})\\hat{b}',
        condition: '\\vec{b} \\neq \\vec{0}',
        meaning: 'Vector directed along b with magnitude |comp_b(a)|.',
        commonMistake: 'Writing |b| in the denominator instead of |b|².',
      },
      {
        id: 'decomp-pythagoras',
        title: 'Orthogonal Vector Decomposition',
        latex: '\\vec{a} = \\vec{a}_\\parallel + \\vec{a}_\\perp, \\quad |\\vec{a}|^2 = |\\vec{a}_\\parallel|^2 + |\\vec{a}_\\perp|^2',
        condition: '\\vec{a}_\\parallel = \\text{proj}_{\\vec{b}}(\\vec{a}), \\; \\vec{a}_\\perp = \\vec{a} - \\vec{a}_\\parallel',
        meaning: 'Decomposes a into collinear and orthogonal parts relative to b.',
      },
      {
        id: 'perp-comp-mag',
        title: 'Magnitude of Perpendicular Component',
        latex: '|\\vec{a}_\\perp| = \\frac{|\\vec{a} \\times \\vec{b}|}{|\\vec{b}|} = |\\vec{a}|\\sin\\theta',
        condition: '\\vec{b} \\neq \\vec{0}',
        meaning: 'Shortest perpendicular distance from head of a to the line of b.',
      },
    ],
    visualKey: 'vector-projection-lab',
    visualCaption: 'Flagship interactive projection lab showing scalar projection, vector projection, and perpendicular drop.',
    propertiesAndPatterns: [
      'Changing the magnitude of target vector b without changing its direction does NOT change the vector projection of a onto b: proj_{2b}(a) = proj_b(a).',
      'Projection of a onto b is NOT equal to projection of b onto a: comp_b(a) = (a·b)/|b| ≠ (a·b)/|a| = comp_a(b) unless |a| = |b|.',
      'The scalar projection of a unit vector û onto a line with direction cosines (l, m, n) is simply la_x + ma_y + na_z.',
    ],
    shortcuts: [
      {
        title: 'Projection Denominator Rule',
        technique:
          'Scalar projection divides by |\\vec{b}| (scalar length). Vector projection divides by |\\vec{b}|^2 (to balance vector \\vec{b} in numerator).',
        latex: '\\text{Scalar: } \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}; \\quad \\text{Vector: } \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find the scalar projection and vector projection of \\vec{a} = 2\\hat{i} + 3\\hat{j} + 2\\hat{k} on \\vec{b} = \\hat{i} + 2\\hat{j} + \\hat{k}.',
        steps: [
          'Calculate dot product: \\vec{a} \\cdot \\vec{b} = (2)(1) + (3)(2) + (2)(1) = 2 + 6 + 2 = 10.',
          'Calculate |\\vec{b}|^2 = 1^2 + 2^2 + 1^2 = 6; \\quad |\\vec{b}| = \\sqrt{6}.',
          'Scalar projection: \\text{comp}_{\\vec{b}}(\\vec{a}) = \\frac{10}{\\sqrt{6}} = \\frac{5\\sqrt{6}}{3}.',
          'Vector projection: \\text{proj}_{\\vec{b}}(\\vec{a}) = \\frac{10}{6}(\\hat{i} + 2\\hat{j} + \\hat{k}) = \\frac{5}{3}(\\hat{i} + 2\\hat{j} + \\hat{k}).',
        ],
        takeaway: '\\text{Scalar: } \\frac{5\\sqrt{6}}{3}, \\quad \\text{Vector: } \\frac{5}{3}(\\hat{i} + 2\\hat{j} + \\hat{k}).',
      },
    ],
    traps: [
      {
        id: 'trap-13-scalar-signed',
        trap: 'Scalar projection and projection length are identical.',
        whyWrong: 'Scalar projection is a SIGNED quantity; for obtuse angles (θ > 90°), it is negative.',
        correction: 'Scalar projection can be negative; projection length is strictly |comp_b(a)| ≥ 0.',
        latex: '\\text{comp}_{\\vec{b}}(\\vec{a}) = |\\vec{a}|\\cos\\theta \\in \\mathbb{R}',
      },
      {
        id: 'trap-13-vector-proj-denom',
        trap: 'Vector projection formula divides by |b| instead of |b|².',
        whyWrong: 'Dividing by |b| leaves an extra factor of length, making the projection depend on the magnitude of b.',
        correction: 'Vector projection divides by |b|²: [(\\vec{a}\\cdot\\vec{b})/|\\vec{b}|^2]\\vec{b}.',
        latex: '\\text{proj}_{\\vec{b}}(\\vec{a}) = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}',
      },
    ],
    rapidRecall: [
      'Scalar projection: \\text{comp}_{\\vec{b}}(\\vec{a}) = (\\vec{a}\\cdot\\vec{b})/|\\vec{b}|.',
      'Vector projection: \\text{proj}_{\\vec{b}}(\\vec{a}) = [(\\vec{a}\\cdot\\vec{b})/|\\vec{b}|^2]\\vec{b}.',
      'Decomposition: \\vec{a} = \\vec{a}_\\parallel + \\vec{a}_\\perp; \\quad |\\vec{a}|^2 = |\\vec{a}_\\parallel|^2 + |\\vec{a}_\\perp|^2.',
      '|\\vec{a}_\\perp| = |\\vec{a}\\times\\vec{b}|/|\\vec{b}|.',
    ],
  },

  // ── MODULE 14 ──────────────────────────────────────────────────────────────
  {
    id: 'vec-mod-14',
    number: 14,
    title: 'Combined Vector Algebra and Analytical Techniques',
    shortTitle: 'Combined Analysis',
    priority: 'Very High',
    category: 'Integrated Synthesis',
    estimatedMinutes: 22,
    conceptSnapshot:
      'Mastery of vector algebra in IISER IAT requires instantaneous formula selection: dot product for angles, perpendicularity, and projections; cross product for areas, parallelism, and normal vectors. For angle bisectors, unit normalization creates an equilateral rhombus whose diagonals bisect interior (â + b̂) and exterior (â - b̂) angles. Extrema follow directly from -|a||b| ≤ a·b ≤ |a||b| and 0 ≤ |a×b| ≤ |a||b|.',
    definitions: [
      {
        term: 'Angle Bisector Unit Vectors',
        symbol: '\\hat{u}_{\\text{int}}, \\hat{u}_{\\text{ext}}',
        definition:
          'Vectors directed along the internal and external bisectors of the angle between two non-collinear vectors a and b.',
        condition: '\\hat{u}_{\\text{int}} = \\frac{\\hat{a} + \\hat{b}}{|\\hat{a} + \\hat{b}|}, \\quad \\hat{u}_{\\text{ext}} = \\frac{\\hat{a} - \\hat{b}}{|\\hat{a} - \\hat{b}|}.',
      },
      {
        term: 'Scalar Triple Product (Box Product)',
        symbol: '[\\vec{a}, \\vec{b}, \\vec{c}]',
        definition:
          'The dot product of one vector with the cross product of two others, representing the oriented volume of the spanned parallelepiped.',
        condition: '[\\vec{a}, \\vec{b}, \\vec{c}] = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c}). Three vectors are coplanar iff [a, b, c] = 0.',
      },
      {
        term: 'Vector Extremal Relationships',
        symbol: '\\max / \\min',
        definition: 'The maximum and minimum possible values of vector combinations for fixed magnitudes A and B.',
        condition: '-AB \\le \\vec{a} \\cdot \\vec{b} \\le AB; \\quad 0 \\le |\\vec{a} \\times \\vec{b}| \\le AB; \\quad |A - B| \\le |\\vec{a} + \\vec{b}| \\le A + B.',
      },
    ],
    formulas: [
      {
        id: 'bisector-internal-formula',
        title: 'Internal Angle Bisector Vector',
        latex: '\\vec{w}_{\\text{int}} = \\lambda (\\hat{a} + \\hat{b}) = \\lambda \\left(\\frac{\\vec{a}}{|\\vec{a}|} + \\frac{\\vec{b}}{|\\vec{b}|}\\right)',
        condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}, \\; \\vec{a} \\nparallel -\\vec{b}',
        meaning: 'Vector along the interior angle bisector.',
      },
      {
        id: 'bisector-external-formula',
        title: 'External Angle Bisector Vector',
        latex: '\\vec{w}_{\\text{ext}} = \\mu (\\hat{a} - \\hat{b}) = \\mu \\left(\\frac{\\vec{a}}{|\\vec{a}|} - \\frac{\\vec{b}}{|\\vec{b}|}\\right)',
        condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}, \\; \\vec{a} \\nparallel \\vec{b}',
        meaning: 'Vector along the exterior angle bisector (perpendicular to internal bisector).',
      },
      {
        id: 'angle-both-products',
        title: 'Quadrant-Aware Angle from Both Products',
        latex: '\\tan\\theta = \\frac{|\\vec{a} \\times \\vec{b}|}{\\vec{a} \\cdot \\vec{b}} \\implies \\theta = \\operatorname{atan2}(|\\vec{a} \\times \\vec{b}|, \\vec{a} \\cdot \\vec{b})',
        condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}',
        meaning: 'Unique angle in [0, π] without ambiguity between acute and obtuse.',
      },
      {
        id: 'parallelepiped-vol',
        title: 'Parallelepiped Volume (Scalar Triple Product)',
        latex: 'V = |[\\vec{a}, \\vec{b}, \\vec{c}]| = |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|',
        condition: '\\vec{a}, \\vec{b}, \\vec{c} \\text{ are coterminous edges}',
        meaning: 'Volume of parallelepiped formed by 3 edges.',
      },
    ],
    visualKey: 'combined-vector-lab',
    visualCaption: 'Dot vs cross product master matrix, angle bisector geometry, and problem-solving decision tree.',
    propertiesAndPatterns: [
      'Orthogonality of bisectors: (\\hat{a} + \\hat{b}) · (\\hat{a} - \\hat{b}) = |\\hat{a}|² - |\\hat{b}|² = 1 - 1 = 0 identically. Internal and external bisectors are always perpendicular.',
      'Scalar triple product is cyclic: [\\vec{a}, \\vec{b}, \\vec{c}] = [\\vec{b}, \\vec{c}, \\vec{a}] = [\\vec{c}, \\vec{a}, \\vec{b}] = -[\\vec{b}, \\vec{a}, \\vec{c}].',
      'The dot and cross operators can be swapped without changing value: \\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = (\\vec{a} \\times \\vec{b}) \\cdot \\vec{c}.',
    ],
    shortcuts: [
      {
        title: 'Instant Decision Rule: Dot vs Cross',
        technique:
          'Angle, 90°, Projection, Norm → DOT PRODUCT. Area, Normal Vector, Parallel → CROSS PRODUCT.',
        latex: '\\text{Angle} \\to \\vec{a}\\cdot\\vec{b}; \\quad \\text{Area} \\to |\\vec{a}\\times\\vec{b}|',
      },
    ],
    microExamples: [
      {
        prompt:
          'Find a vector of magnitude 6 along the internal angle bisector of \\vec{a} = 2\\hat{i} + 2\\hat{j} - \\hat{k} and \\vec{b} = \\hat{i} - 2\\hat{j} + 2\\hat{k}.',
        steps: [
          'Calculate magnitudes: |\\vec{a}| = \\sqrt{4+4+1} = 3; \\quad |\\vec{b}| = \\sqrt{1+4+4} = 3.',
          'Since |\\vec{a}| = |\\vec{b}| = 3, bisector direction is simply \\vec{a} + \\vec{b} = 3\\hat{i} + 0\\hat{j} + \\hat{k}.',
          'Calculate magnitude of \\vec{v}: |\\vec{v}| = \\sqrt{3^2 + 1^2} = \\sqrt{10}.',
          'Scale to magnitude 6: \\vec{w} = 6 \\left(\\frac{3\\hat{i} + \\hat{k}}{\\sqrt{10}}\\right) = \\frac{6}{\\sqrt{10}}(3\\hat{i} + \\hat{k}).',
        ],
        takeaway: '\\vec{w} = \\frac{6}{\\sqrt{10}}(3\\hat{i} + \\hat{k}).',
      },
    ],
    traps: [
      {
        id: 'trap-14-bisector-norm',
        trap: 'Vector a + b always bisects the angle between vectors a and b.',
        whyWrong: 'a + b bisects the angle IF AND ONLY IF |a| = |b|. If magnitudes differ, it leans closer to the longer vector.',
        correction: 'To bisect the angle, vectors MUST be normalized first: \\hat{a} + \\hat{b}.',
        latex: '\\vec{w}_{\\text{int}} = \\lambda(\\hat{a} + \\hat{b})',
      },
      {
        id: 'trap-14-triple-syntax',
        trap: 'Scalar triple product can be written as a · b · c.',
        whyWrong: 'a · b is a scalar, which cannot be dotted with vector c. The operation is a · (b × c).',
        correction: 'Scalar triple product involves exactly one dot and one cross product: \\vec{a} \\cdot (\\vec{b} \\times \\vec{c}).',
        latex: '[\\vec{a}, \\vec{b}, \\vec{c}] = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})',
      },
    ],
    rapidRecall: [
      'Internal bisector: \\lambda(\\hat{a} + \\hat{b}); \\quad External bisector: \\mu(\\hat{a} - \\hat{b}).',
      'Internal and external bisectors are perpendicular: (\\hat{a}+\\hat{b})\\cdot(\\hat{a}-\\hat{b}) = 0.',
      'Coplanar condition: [\\vec{a}, \\vec{b}, \\vec{c}] = 0 (determinant = 0).',
      'Max dot product = AB (θ=0); Max cross product = AB (θ=90°).',
    ],
  },
];
