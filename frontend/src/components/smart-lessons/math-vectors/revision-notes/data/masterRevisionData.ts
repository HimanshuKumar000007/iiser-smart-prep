import {
  FormulaItem,
  ConceptTrapItem,
  DecisionTreeNode,
  VectorComparisonRow,
} from '../types';

// ── A. VECTOR FUNDAMENTALS CHEAT SHEET ──────────────────────────────────────────
export const VECTOR_FUNDAMENTALS_SHEET: FormulaItem[] = [
  {
    id: 'vfs-01',
    title: 'Cartesian Vector Representation in 3D',
    latex: '\\vec{a} = a_x\\hat{i} + a_y\\hat{j} + a_z\\hat{k}',
    meaning: 'Resolves vector into orthogonal components along right-handed basis vectors.',
  },
  {
    id: 'vfs-02',
    title: 'Euclidean Vector Magnitude (Norm)',
    latex: '|\\vec{a}| = ||\\vec{a}|| = \\sqrt{a_x^2 + a_y^2 + a_z^2}',
    condition: '|\\vec{a}| \\ge 0 \\;\\forall\\; \\vec{a}; \\quad |\\vec{a}| = 0 \\iff \\vec{a} = \\vec{0}',
    meaning: 'Straight-line Euclidean distance from tail to head.',
  },
  {
    id: 'vfs-03',
    title: 'Normalized Unit Vector',
    latex: '\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|} = \\frac{a_x\\hat{i} + a_y\\hat{j} + a_z\\hat{k}}{\\sqrt{a_x^2 + a_y^2 + a_z^2}}',
    condition: '\\vec{a} \\neq \\vec{0}',
    meaning: 'Pure dimensionless direction with |\\hat{a}| = 1.000.',
    commonMistake: 'Attempting to normalize the zero vector (0/0 is undefined).',
  },
  {
    id: 'vfs-04',
    title: 'Negative of a Vector',
    latex: '-\\vec{a} = -a_x\\hat{i} - a_y\\hat{j} - a_z\\hat{k}, \\quad |-\\vec{a}| = |\\vec{a}|, \\quad \\vec{a} + (-\\vec{a}) = \\vec{0}',
    meaning: 'Same magnitude, directly reversed direction (180°).',
  },
  {
    id: 'vfs-05',
    title: 'Position Vector of Point P(x, y, z)',
    latex: '\\vec{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k}',
    meaning: 'Vector from coordinate origin O(0,0,0) to point P.',
  },
  {
    id: 'vfs-06',
    title: 'Displacement Vector (Terminal Minus Initial)',
    latex: '\\vec{AB} = \\vec{b} - \\vec{a} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}',
    meaning: 'Origin-invariant displacement from initial point A to terminal point B.',
  },
  {
    id: 'vfs-07',
    title: 'Euclidean Distance Formula',
    latex: 'AB = |\\vec{AB}| = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}',
    meaning: 'Length of segment joining A and B.',
  },
  {
    id: 'vfs-08',
    title: 'Direction Cosines Definition',
    latex: 'l = \\cos\\alpha = \\frac{a_x}{|\\vec{a}|}, \\quad m = \\cos\\beta = \\frac{a_y}{|\\vec{a}|}, \\quad n = \\cos\\gamma = \\frac{a_z}{|\\vec{a}|}',
    condition: '\\alpha, \\beta, \\gamma \\in [0, \\pi]',
    meaning: 'Cosines of angles made with positive X, Y, Z axes.',
  },
  {
    id: 'vfs-09',
    title: 'Direction Cosine Fundamental Identity',
    latex: 'l^2 + m^2 + n^2 = 1 \\iff \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
    meaning: 'Sum of squared direction cosines is strictly 1.',
  },
  {
    id: 'vfs-10',
    title: 'Direction Ratios to Direction Cosines',
    latex: 'l = \\frac{a}{\\sqrt{a^2+b^2+c^2}}, \\quad m = \\frac{b}{\\sqrt{a^2+b^2+c^2}}, \\quad n = \\frac{c}{\\sqrt{a^2+b^2+c^2}}',
    condition: 'a^2+b^2+c^2 \\neq 0',
    meaning: 'Normalizes direction ratios (a, b, c) to direction cosines.',
  },
];

// ── B. VECTOR ADDITION & SCALAR MULTIPLICATION VAULT ─────────────────────────
export const ADDITION_SCALAR_VAULT: FormulaItem[] = [
  {
    id: 'asv-01',
    title: 'Component-wise Addition & Subtraction',
    latex: '\\vec{a} \\pm \\vec{b} = (a_x \\pm b_x)\\hat{i} + (a_y \\pm b_y)\\hat{j} + (a_z \\pm b_z)\\hat{k}',
    meaning: 'Algebraic addition and subtraction by corresponding coordinates.',
  },
  {
    id: 'asv-02',
    title: 'Resultant Magnitude (Parallelogram Law)',
    latex: 'R = |\\vec{a} + \\vec{b}| = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}',
    condition: '\\theta = \\text{included angle} \\in [0, \\pi]',
    meaning: 'Analytical magnitude of vector sum.',
  },
  {
    id: 'asv-03',
    title: 'Difference Magnitude Formula',
    latex: 'D = |\\vec{a} - \\vec{b}| = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}',
    meaning: 'Analytical magnitude of vector difference.',
  },
  {
    id: 'asv-04',
    title: 'Resultant Direction Angle',
    latex: '\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}',
    condition: 'A + B\\cos\\theta \\neq 0, \\; \\alpha = \\angle(\\vec{R}, \\vec{a})',
    meaning: 'Direction angle of resultant relative to vector a.',
  },
  {
    id: 'asv-05',
    title: 'Triangle Inequality Bounds',
    latex: '||\\vec{a}| - |\\vec{b}|| \\le |\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|',
    meaning: 'Max resultant when θ = 0°; min resultant when θ = 180°.',
  },
  {
    id: 'asv-06',
    title: 'Scalar Multiplication Magnitude',
    latex: '|\\lambda\\vec{a}| = |\\lambda| |\\vec{a}|',
    meaning: 'Scales magnitude by absolute value of scalar; reverses direction if λ < 0.',
  },
  {
    id: 'asv-07',
    title: 'Collinearity / Parallel Vector Condition',
    latex: '\\vec{a} \\parallel \\vec{b} \\iff \\vec{b} = \\lambda \\vec{a} \\iff \\frac{b_x}{a_x} = \\frac{b_y}{a_y} = \\frac{b_z}{a_z} = \\lambda',
    condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}',
    meaning: 'Component proportionality test for parallel vectors.',
  },
  {
    id: 'asv-08',
    title: 'Parallelogram Law Identity',
    latex: '|\\vec{a} + \\vec{b}|^2 + |\\vec{a} - \\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)',
    meaning: 'Sum of squared diagonals equals twice the sum of squared adjacent sides.',
  },
];

// ── C. SECTION FORMULA CHEAT SHEET ───────────────────────────────────────────
export const SECTION_FORMULA_SHEET: FormulaItem[] = [
  {
    id: 'sfs-01',
    title: 'Internal Section Formula (Vector Form)',
    latex: '\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}',
    condition: 'AP : PB = m : n \\quad (m, n > 0)',
    meaning: 'Position vector dividing segment AB internally. Ratio m multiplies opposite vector b.',
  },
  {
    id: 'sfs-02',
    title: 'Internal Section Formula (Cartesian Form)',
    latex: 'P = \\left(\\frac{mx_2 + nx_1}{m+n}, \\frac{my_2 + ny_1}{m+n}, \\frac{mz_2 + nz_1}{m+n}\\right)',
    meaning: 'Cartesian coordinates of internal dividing point.',
  },
  {
    id: 'sfs-03',
    title: 'External Section Formula (Vector Form)',
    latex: '\\vec{r} = \\frac{m\\vec{b} - n\\vec{a}}{m - n}',
    condition: 'm \\neq n > 0',
    meaning: 'Position vector dividing segment AB externally. Undefined for m = n.',
  },
  {
    id: 'sfs-04',
    title: 'Midpoint Formula',
    latex: '\\vec{r}_{\\text{mid}} = \\frac{\\vec{a} + \\vec{b}}{2}',
    meaning: 'Internal division in ratio 1:1.',
  },
  {
    id: 'sfs-05',
    title: 'Centroid of a Triangle',
    latex: '\\vec{g} = \\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}',
    meaning: 'Intersection of medians, dividing each median in ratio 2:1 from vertex.',
  },
  {
    id: 'sfs-06',
    title: 'Parametric Line Segment Formula',
    latex: '\\vec{r}(t) = (1-t)\\vec{a} + t\\vec{b} = \\vec{a} + t(\\vec{b} - \\vec{a})',
    condition: '0 \\le t \\le 1 \\implies \\text{Inside segment AB}',
    meaning: 'Continuous parameter representation with t = m/(m+n).',
  },
];

// ── D. DOT PRODUCT FORMULA VAULT ─────────────────────────────────────────────
export const DOT_PRODUCT_VAULT: FormulaItem[] = [
  {
    id: 'dpv-01',
    title: 'Geometric Definition of Dot Product',
    latex: '\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos\\theta',
    condition: '0 \\le \\theta \\le \\pi',
    meaning: 'Scalar product equals product of magnitudes and cosine of included angle.',
  },
  {
    id: 'dpv-02',
    title: 'Cartesian Dot Product Formula',
    latex: '\\vec{a} \\cdot \\vec{b} = a_x b_x + a_y b_y + a_z b_z',
    meaning: 'Sum of products of corresponding Cartesian components.',
  },
  {
    id: 'dpv-03',
    title: 'Included Angle Formula',
    latex: '\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|} = \\frac{a_x b_x + a_y b_y + a_z b_z}{\\sqrt{a_x^2+a_y^2+a_z^2}\\sqrt{b_x^2+b_y^2+b_z^2}}',
    condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}',
    meaning: 'Cosine of included angle θ ∈ [0, π].',
  },
  {
    id: 'dpv-04',
    title: 'Condition of Orthogonality (Perpendicularity)',
    latex: '\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0 \\iff a_x b_x + a_y b_y + a_z b_z = 0',
    condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}',
    meaning: 'Vanishing dot product tests 90° angle between non-zero vectors.',
  },
  {
    id: 'dpv-05',
    title: 'Self-Product (Norm Squared)',
    latex: '\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2',
    meaning: 'Dot product of any vector with itself gives magnitude squared.',
  },
  {
    id: 'dpv-06',
    title: 'Coordinate Unit Vector Identities',
    latex: '\\hat{i}\\cdot\\hat{i} = \\hat{j}\\cdot\\hat{j} = \\hat{k}\\cdot\\hat{k} = 1; \\quad \\hat{i}\\cdot\\hat{j} = \\hat{j}\\cdot\\hat{k} = \\hat{k}\\cdot\\hat{i} = 0',
    meaning: 'Orthonormal basis properties of Cartesian coordinates.',
  },
  {
    id: 'dpv-07',
    title: 'Squared Sum Expansion',
    latex: '|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2(\\vec{a} \\cdot \\vec{b})',
    meaning: 'Norm squared of vector sum.',
  },
  {
    id: 'dpv-08',
    title: 'Squared Difference Expansion',
    latex: '|\\vec{a} - \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 - 2(\\vec{a} \\cdot \\vec{b})',
    meaning: 'Norm squared of vector difference.',
  },
  {
    id: 'dpv-09',
    title: 'Rhombus Perpendicular Diagonals',
    latex: '(\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2 = 0 \\iff |\\vec{a}| = |\\vec{b}|',
    meaning: 'Diagonals of parallelogram are perpendicular iff it is a rhombus.',
  },
  {
    id: 'dpv-10',
    title: 'Cauchy-Schwarz Inequality',
    latex: '|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}| \\iff (a_x b_x + a_y b_y + a_z b_z)^2 \\le (a_x^2+a_y^2+a_z^2)(b_x^2+b_y^2+b_z^2)',
    meaning: 'Equality holds if and only if vectors are collinear.',
  },
];

// ── E. CROSS PRODUCT FORMULA VAULT ───────────────────────────────────────────
export const CROSS_PRODUCT_VAULT: FormulaItem[] = [
  {
    id: 'cpv-01',
    title: 'Geometric Definition of Cross Product',
    latex: '\\vec{a} \\times \\vec{b} = |\\vec{a}| |\\vec{b}| \\sin\\theta \\;\\hat{n}',
    condition: '0 \\le \\theta \\le \\pi, \\; \\hat{n} \\perp \\vec{a}, \\vec{b} \\;\\text{(Right-hand rule)}',
    meaning: 'Vector perpendicular to both inputs with magnitude equal to parallelogram area.',
  },
  {
    id: 'cpv-02',
    title: 'Cartesian Determinant Formula',
    latex: '\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_x & a_y & a_z \\\\ b_x & b_y & b_z \\end{vmatrix} = (a_y b_z - a_z b_y)\\hat{i} - (a_x b_z - a_z b_x)\\hat{j} + (a_x b_y - a_y b_x)\\hat{k}',
    meaning: 'Standard 3x3 determinant expansion method.',
  },
  {
    id: 'cpv-03',
    title: 'Anti-commutativity of Cross Product',
    latex: '\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})',
    meaning: 'Reversing vector order inverts the perpendicular vector direction.',
  },
  {
    id: 'cpv-04',
    title: 'Cyclic Unit Vector Relations',
    latex: '\\hat{i} \\times \\hat{j} = \\hat{k}, \\quad \\hat{j} \\times \\hat{k} = \\hat{i}, \\quad \\hat{k} \\times \\hat{i} = \\hat{j}; \\qquad \\hat{i} \\times \\hat{i} = \\vec{0}',
    meaning: 'Cyclic order i → j → k → i yields positive unit vectors.',
  },
  {
    id: 'cpv-05',
    title: 'Condition of Parallelism / Collinearity',
    latex: '\\vec{a} \\parallel \\vec{b} \\iff \\vec{a} \\times \\vec{b} = \\vec{0}',
    condition: '\\vec{a}, \\vec{b} \\neq \\vec{0}',
    meaning: 'Vanishing cross product tests collinearity because sin(0) = sin(π) = 0.',
  },
  {
    id: 'cpv-06',
    title: 'Unit Normal to Plane of a and b',
    latex: '\\hat{n} = \\pm \\frac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}',
    condition: '\\vec{a} \\nparallel \\vec{b}',
    meaning: 'The two unit vectors mutually perpendicular to both a and b.',
  },
  {
    id: 'cpv-07',
    title: 'Parallelogram Area (Sides)',
    latex: '\\text{Area}_{\\parallel} = |\\vec{a} \\times \\vec{b}|',
    meaning: 'Area of parallelogram formed by adjacent side vectors a and b.',
  },
  {
    id: 'cpv-08',
    title: 'Triangle Area (Vertices)',
    latex: '\\text{Area}_{\\triangle} = \\frac{1}{2}|\\vec{AB} \\times \\vec{AC}|',
    meaning: 'Half of the cross product of two side vectors sharing common vertex A.',
  },
  {
    id: 'cpv-09',
    title: 'Parallelogram Area (Diagonals)',
    latex: '\\text{Area} = \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|',
    condition: '\\vec{d}_1 = \\vec{a}+\\vec{b}, \\; \\vec{d}_2 = \\vec{a}-\\vec{b}',
    meaning: 'Area from diagonals REQUIRES the 1/2 factor.',
  },
  {
    id: 'cpv-10',
    title: 'Lagrange\'s Identity',
    latex: '|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2',
    meaning: 'Direct algebraic connection between dot and cross products.',
  },
];

// ── F. PROJECTION FORMULA VAULT ──────────────────────────────────────────────
export const PROJECTION_VAULT: FormulaItem[] = [
  {
    id: 'pjv-01',
    title: 'Scalar Projection of a on b',
    latex: '\\operatorname{comp}_{\\vec{b}}(\\vec{a}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|} = |\\vec{a}|\\cos\\theta',
    condition: '\\vec{b} \\neq \\vec{0}',
    meaning: 'Signed scalar shadow. Positive for acute, negative for obtuse angle.',
  },
  {
    id: 'pjv-02',
    title: 'Vector Projection of a on b',
    latex: '\\operatorname{proj}_{\\vec{b}}(\\vec{a}) = \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b} = (\\vec{a} \\cdot \\hat{b})\\hat{b}',
    condition: '\\vec{b} \\neq \\vec{0}',
    meaning: 'Vector directed along b with length |comp_b(a)|. Denominator is |b|².',
  },
  {
    id: 'pjv-03',
    title: 'Perpendicular Vector Component',
    latex: '\\vec{a}_\\perp = \\vec{a} - \\operatorname{proj}_{\\vec{b}}(\\vec{a}) = \\vec{a} - \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}',
    meaning: 'Component of a orthogonal to b, satisfying a_⊥ · b = 0.',
  },
  {
    id: 'pjv-04',
    title: 'Magnitude of Perpendicular Component',
    latex: '|\\vec{a}_\\perp| = \\frac{|\\vec{a} \\times \\vec{b}|}{|\\vec{b}|} = |\\vec{a}|\\sin\\theta',
    meaning: 'Shortest perpendicular distance from head of a to the line of b.',
  },
  {
    id: 'pjv-05',
    title: 'Orthogonal Vector Decomposition',
    latex: '\\vec{a} = \\vec{a}_\\parallel + \\vec{a}_\\perp, \\quad |\\vec{a}|^2 = |\\vec{a}_\\parallel|^2 + |\\vec{a}_\\perp|^2',
    meaning: 'Unique decomposition into parallel and perpendicular components.',
  },
  {
    id: 'pjv-06',
    title: 'Projection on Coordinate Axes',
    latex: '\\text{On X: } a_x; \\quad \\text{On Y: } a_y; \\quad \\text{On Z: } a_z',
    meaning: 'Components a_x, a_y, a_z are the scalar projections on coordinate axes.',
  },
];

// ── G. DOT VS CROSS PRODUCT MASTER TABLE ─────────────────────────────────────
export const DOT_VS_CROSS_MASTER_TABLE: VectorComparisonRow[] = [
  {
    property: 'Result Type',
    dotProduct: 'Scalar real number (λ ∈ ℝ)',
    crossProduct: 'Vector perpendicular to both (w ∈ ℝ³)',
  },
  {
    property: 'Formula',
    dotProduct: 'a · b = |a||b| cos θ',
    crossProduct: 'a × b = |a||b| sin θ n̂',
  },
  {
    property: 'Commutativity',
    dotProduct: 'Commutative: a · b = b · a',
    crossProduct: 'Anti-commutative: b × a = -(a × b)',
  },
  {
    property: 'Associativity',
    dotProduct: 'NOT associative: (a·b)c ≠ a(b·c)',
    crossProduct: 'NOT associative: a×(b×c) ≠ (a×b)×c',
  },
  {
    property: 'Zero Condition (a, b ≠ 0)',
    dotProduct: 'Orthogonal: a ⊥ b (θ = 90°)',
    crossProduct: 'Parallel / Collinear: a ∥ b (θ = 0°, 180°)',
  },
  {
    property: 'Self-Product',
    dotProduct: 'a · a = |a|²',
    crossProduct: 'a × a = 0',
  },
  {
    property: 'Coordinate Basis Rules',
    dotProduct: 'i·i = j·j = k·k = 1; i·j = j·k = k·i = 0',
    crossProduct: 'i×j = k; j×k = i; k×i = j; i×i = 0',
  },
  {
    property: 'Maximum Value',
    dotProduct: '+|a||b| (when θ = 0°)',
    crossProduct: '|a × b| = |a||b| (when θ = 90°)',
  },
  {
    property: 'Minimum Value',
    dotProduct: '-|a||b| (when θ = 180°)',
    crossProduct: '|a × b| = 0 (when θ = 0° or 180°)',
  },
  {
    property: 'Primary Applications',
    dotProduct: 'Angle between vectors, testing 90°, scalar & vector projections, work done',
    crossProduct: 'Triangle/parallelogram areas, finding normal vector, torque, testing parallelism',
  },
];

// ── H. VECTOR FORMULA DECISION TREE ──────────────────────────────────────────
export const VECTOR_DECISION_TREE: DecisionTreeNode[] = [
  {
    id: 'dt-01',
    question: 'Is the question asking for an angle between vectors?',
    detail: 'Use scalar product when angle θ is required.',
    recommendation: {
      technique: 'Dot Product Angle Formula',
      formulaLatex: '\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|} \\implies \\theta = \\arccos\\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}\\right)',
      example: 'Given a and b, compute dot product, individual magnitudes, and evaluate cosine.',
    },
  },
  {
    id: 'dt-02',
    question: 'Is the question testing perpendicularity (orthogonality)?',
    detail: 'Requires non-zero vectors to be perpendicular.',
    recommendation: {
      technique: 'Zero Scalar Product Condition',
      formulaLatex: '\\vec{a} \\cdot \\vec{b} = 0 \\iff a_x b_x + a_y b_y + a_z b_z = 0',
      example: 'Set up a linear equation in the unknown parameter λ and solve.',
    },
  },
  {
    id: 'dt-03',
    question: 'Is the question testing parallelism or collinearity?',
    detail: 'Vectors must lie along the same or parallel lines.',
    recommendation: {
      technique: 'Component Proportionality or Zero Cross Product',
      formulaLatex: '\\vec{b} = \\lambda\\vec{a} \\iff \\frac{b_x}{a_x} = \\frac{b_y}{a_y} = \\frac{b_z}{a_z} \\iff \\vec{a}\\times\\vec{b} = \\vec{0}',
      example: 'Equate component ratios to find constant λ. If any component is 0, matching component must be 0.',
    },
  },
  {
    id: 'dt-04',
    question: 'Is the question asking for a vector perpendicular to two given vectors?',
    detail: 'Normal vector to a plane or two directions.',
    recommendation: {
      technique: 'Cross Product Normal Vector',
      formulaLatex: '\\vec{n} = \\vec{a} \\times \\vec{b}, \\quad \\hat{n} = \\pm\\frac{\\vec{a}\\times\\vec{b}}{|\\vec{a}\\times\\vec{b}|}',
      example: 'Expand 3x3 determinant. Prepend ± for the two opposite unit normal directions.',
    },
  },
  {
    id: 'dt-05',
    question: 'Is the question asking for the area of a triangle or parallelogram?',
    detail: 'Geometric area computed via vector cross products.',
    recommendation: {
      technique: 'Cross Product Magnitude Area Formula',
      formulaLatex: '\\text{Area}_{\\parallel} = |\\vec{a}\\times\\vec{b}|, \\quad \\text{Area}_{\\triangle} = \\frac{1}{2}|\\vec{AB}\\times\\vec{AC}|, \\quad \\text{Area}_{\\text{diag}} = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|',
      example: 'Compute cross product determinant, then evaluate its Euclidean magnitude.',
    },
  },
  {
    id: 'dt-06',
    question: 'Is the question asking for scalar or vector projection?',
    detail: 'Shadow of vector a cast along vector b.',
    recommendation: {
      technique: 'Projection Formulas',
      formulaLatex: '\\text{Scalar: } \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}; \\quad \\text{Vector: } \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}',
      example: 'Denominator has |b| for scalar projection, but |b|² for vector projection.',
    },
  },
  {
    id: 'dt-07',
    question: 'Is the question asking for a point dividing a line segment?',
    detail: 'Ratio division of segment AB.',
    recommendation: {
      technique: 'Section Formula',
      formulaLatex: '\\text{Internal: } \\vec{r} = \\frac{m\\vec{b}+n\\vec{a}}{m+n}; \\quad \\text{External: } \\vec{r} = \\frac{m\\vec{b}-n\\vec{a}}{m-n}',
      example: 'Ratio m multiplies opposite position vector b; ratio n multiplies a.',
    },
  },
  {
    id: 'dt-08',
    question: 'Is the question asking for an angle bisector unit vector?',
    detail: 'Bisecting the interior or exterior angle between vectors.',
    recommendation: {
      technique: 'Normalized Rhombus Diagonal Bisector',
      formulaLatex: '\\hat{u}_{\\text{int}} = \\frac{\\hat{a} + \\hat{b}}{|\\hat{a} + \\hat{b}|}, \\quad \\hat{u}_{\\text{ext}} = \\frac{\\hat{a} - \\hat{b}}{|\\hat{a} - \\hat{b}|}',
      example: 'MUST normalize vectors to unit vectors â and b̂ first before adding or subtracting.',
    },
  },
  {
    id: 'dt-09',
    question: 'Is the question testing coplanarity of three vectors?',
    detail: 'Three vectors lying in the same plane.',
    recommendation: {
      technique: 'Vanishing Scalar Triple Product',
      formulaLatex: '[\\vec{a}, \\vec{b}, \\vec{c}] = \\begin{vmatrix} a_x & a_y & a_z \\\\ b_x & b_y & b_z \\\\ c_x & c_y & c_z \\end{vmatrix} = 0',
      example: 'Evaluate 3x3 determinant; three vectors are coplanar if and only if determinant is zero.',
    },
  },
  {
    id: 'dt-10',
    question: 'Is the question asking for the resultant or difference of vectors?',
    detail: 'Combining vectors with an included angle.',
    recommendation: {
      technique: 'Resultant & Difference Magnitude Formulas',
      formulaLatex: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}, \\quad D = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}',
      example: 'If magnitudes are equal: R = 2A cos(θ/2) and D = 2A sin(θ/2).',
    },
  },
];

// ── I. HIGH-PRIORITY CONCEPTUAL TRAPS (≥ 30 TRAPS) ───────────────────────────
export const HIGH_PRIORITY_TRAPS: ConceptTrapItem[] = [
  {
    id: 'hpt-01',
    trap: 'Any quantity with both magnitude and direction is a vector.',
    whyWrong: 'Must also obey vector transformation laws and the triangle law of addition.',
    correction: 'Electric current and surface tension have direction but add algebraically; hence they are scalars.',
    latex: 'I = I_1 + I_2 \\;\\text{(Kirchhoff\'s Law)}',
  },
  {
    id: 'hpt-02',
    trap: 'A negative scalar like -15 J or -5°C represents a vector.',
    whyWrong: 'Negative scalars denote values below reference zero; spatial direction is absent.',
    correction: 'Work done W = -50 J is a scalar denoting energy removal from a system.',
    latex: 'W \\in \\mathbb{R}',
  },
  {
    id: 'hpt-03',
    trap: 'Vector magnitude is the algebraic sum of its components: |a| = a_x + a_y + a_z.',
    whyWrong: 'Magnitude is the Euclidean norm \\sqrt{a_x^2 + a_y^2 + a_z^2}, which is strictly non-negative.',
    correction: 'For \\vec{a} = 3\\hat{i} - 4\\hat{j}, |\\vec{a}| = \\sqrt{3^2 + (-4)^2} = 5, not 3 - 4 = -1.',
    latex: '|\\vec{a}| = \\sqrt{\\sum a_i^2} \\ge 0',
  },
  {
    id: 'hpt-04',
    trap: 'tan θ = a_y / a_x uniquely identifies the angle of a 2D vector.',
    whyWrong: 'arctan returns angles in (-π/2, π/2). Vectors in opposite quadrants give identical ratios.',
    correction: 'Always inspect signs of components to place the angle in the correct quadrant: atan2(a_y, a_x).',
    latex: '\\theta = \\operatorname{atan2}(a_y, a_x)',
  },
  {
    id: 'hpt-05',
    trap: 'Parallel vectors must have equal magnitudes.',
    whyWrong: 'Parallel vectors only require identical or directly opposite orientations; magnitudes can differ arbitrarily.',
    correction: '\\vec{a} = \\hat{i} and \\vec{b} = 100\\hat{i} are parallel, but their magnitudes are 1 and 100.',
    latex: '\\vec{b} = \\lambda\\vec{a} \\;(\\lambda \\neq 1)',
  },
  {
    id: 'hpt-06',
    trap: 'Equal vectors must share the exact same initial point.',
    whyWrong: 'Free vectors are translation-invariant; parallel shift preserves vector identity.',
    correction: 'Equal vectors have the same magnitude and direction, regardless of where they start.',
    latex: '\\vec{AB} = \\vec{CD} \\iff |\\vec{AB}|=|\\vec{CD}| \\;\\&\\; \\hat{AB}=\\hat{CD}',
  },
  {
    id: 'hpt-07',
    trap: 'Two arbitrary vectors in 3D might not be coplanar.',
    whyWrong: 'Any two free vectors can be translated to a common origin O, spanning a single plane.',
    correction: 'ANY TWO free vectors are ALWAYS coplanar. Non-coplanarity requires AT LEAST three vectors.',
    latex: '\\text{dim}(\\text{span}(\\vec{a}, \\vec{b})) \\le 2',
  },
  {
    id: 'hpt-08',
    trap: 'Direction angles satisfy α + β + γ = 180° or 360°.',
    whyWrong: 'Direction angles do not add to any constant angle; only their squared cosines sum to unity.',
    correction: 'cos² α + cos² β + cos² γ = 1; sin² α + sin² β + sin² γ = 2.',
    latex: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
  },
  {
    id: 'hpt-09',
    trap: 'Direction ratios can be used directly in angle formulas like cos θ = l_1 l_2 + m_1 m_2 + n_1 n_2.',
    whyWrong: 'Direction ratios are unnormalized scalars whose sum of squares is not 1.',
    correction: 'Direction ratios must always be normalized by dividing by \\sqrt{a^2+b^2+c^2} first.',
    latex: 'l_i = a_i / \\sqrt{\\sum a_k^2}',
  },
  {
    id: 'hpt-10',
    trap: '|a + b| = |a| + |b| in general.',
    whyWrong: 'Linear sum of magnitudes holds only when vectors are parallel in the exact same direction (θ = 0).',
    correction: 'Two perpendicular vectors of magnitude 3 and 4 have resultant \\sqrt{3^2+4^2} = 5, not 7.',
    latex: '|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|',
  },
  {
    id: 'hpt-11',
    trap: 'Vector subtraction is commutative: a - b = b - a.',
    whyWrong: 'Subtraction reverses direction: a - b and b - a are opposite vectors.',
    correction: 'a - b = -(b - a). Magnitudes are equal, but directions are opposite.',
    latex: '\\vec{a} - \\vec{b} = -(\\vec{b} - \\vec{a})',
  },
  {
    id: 'hpt-12',
    trap: 'Multiplying by a negative scalar produces a negative magnitude: |-3a| = -3|a|.',
    whyWrong: 'Magnitude is strictly non-negative: |λa| = |λ||a|.',
    correction: 'The minus sign reverses the spatial direction by 180°; length is scaled by |-3| = +3.',
    latex: '|-3\\vec{a}| = 3|\\vec{a}| \\ge 0',
  },
  {
    id: 'hpt-13',
    trap: 'Scalar multiplication is the same operation as the scalar (dot) product.',
    whyWrong: 'Scalar multiplication scales a vector by a real number (produces a vector); dot product multiplies two vectors (produces a scalar).',
    correction: '2(3î) = 6î (vector); but (2î) · (3î) = 6 (scalar).',
    latex: '\\lambda\\vec{a} \\in \\mathbb{R}^3 \\;\\text{vs}\\; \\vec{a}\\cdot\\vec{b} \\in \\mathbb{R}',
  },
  {
    id: 'hpt-14',
    trap: 'The ratio weight m multiplies vector a in internal division.',
    whyWrong: 'Weight m multiplies the OPPOSITE endpoint vector b: r = (mb + na)/(m + n).',
    correction: 'Reversing the weights gives the point dividing in ratio n:m, which is incorrect.',
    latex: '\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}',
  },
  {
    id: 'hpt-15',
    trap: 'External division exists for equal ratio 1:1.',
    whyWrong: 'm - n = 0 leads to division by zero; no point on the line outside AB can be equidistant from both distinct points A and B.',
    correction: 'External division requires m ≠ n. Equal ratio 1:1 is only valid internally (midpoint).',
    latex: 'm \\neq n \\;\\text{for external division}',
  },
  {
    id: 'hpt-16',
    trap: 'The dot product produces a vector quantity.',
    whyWrong: 'The dot product is fundamentally a SCALAR. Never write unit vectors on the result of a dot product.',
    correction: 'a · b = 10, NOT 10î.',
    latex: '\\vec{a} \\cdot \\vec{b} \\in \\mathbb{R}',
  },
  {
    id: 'hpt-17',
    trap: 'If a · b = 0, then a = 0 or b = 0 (algebraic cancellation).',
    whyWrong: 'In vector algebra, a · b = 0 occurs whenever non-zero vectors are mutually perpendicular (θ = 90°).',
    correction: 'î · ĵ = 0, yet neither unit vector is zero.',
    latex: '\\vec{a}\\cdot\\vec{b}=0 \\iff \\vec{a} \\perp \\vec{b}',
  },
  {
    id: 'hpt-18',
    trap: 'The angle between two lines can be obtuse (e.g. 120°).',
    whyWrong: 'Lines are undirected geometric objects. The angle between two lines is defined as the acute (or right) angle in [0, π/2].',
    correction: 'Always take |cos θ| for lines: if vectors give 120°, the line angle is 180° - 120° = 60°.',
    latex: '\\cos\\theta = \\frac{|\\vec{d}_1 \\cdot \\vec{d}_2|}{|\\vec{d}_1||\\vec{d}_2|} \\ge 0',
  },
  {
    id: 'hpt-19',
    trap: 'The cross product produces a scalar like the dot product.',
    whyWrong: 'The cross product produces a full 3D vector perpendicular to both inputs; only |a × b| is a scalar.',
    correction: 'î × ĵ = k̂ (a vector along the z-axis).',
    latex: '\\vec{a} \\times \\vec{b} \\in \\mathbb{R}^3',
  },
  {
    id: 'hpt-20',
    trap: 'Cross product is associative: a × (b × c) = (a × b) × c.',
    whyWrong: 'Cross product is NOT associative. (î×î)×ĵ = 0, but î×(î×ĵ) = -ĵ.',
    correction: 'Parentheses cannot be shifted in cross product expressions.',
    latex: '\\vec{a} \\times (\\vec{b} \\times \\vec{c}) \\neq (\\vec{a} \\times \\vec{b}) \\times \\vec{c}',
  },
  {
    id: 'hpt-21',
    trap: 'Parallelogram area from diagonals is |d_1 × d_2| without the 1/2 factor.',
    whyWrong: '|d_1 × d_2| = 2|a × b| = 2(Area).',
    correction: 'The diagonal formula REQUIRES the factor of 1/2: Area = 1/2 |d_1 × d_2|.',
    latex: '\\text{Area} = \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|',
  },
  {
    id: 'hpt-22',
    trap: 'Scalar projection and projection length are identical.',
    whyWrong: 'Scalar projection is a SIGNED quantity; for obtuse angles (θ > 90°), it is negative.',
    correction: 'Scalar projection can be negative; projection length is strictly |comp_b(a)| ≥ 0.',
    latex: '\\text{comp}_{\\vec{b}}(\\vec{a}) = |\\vec{a}|\\cos\\theta \\in \\mathbb{R}',
  },
  {
    id: 'hpt-23',
    trap: 'Vector projection formula divides by |b| instead of |b|².',
    whyWrong: 'Dividing by |b| leaves an extra factor of length, making the projection depend on the magnitude of b.',
    correction: 'Vector projection divides by |b|²: [(a·b)/|b|²] b.',
    latex: '\\text{proj}_{\\vec{b}}(\\vec{a}) = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}',
  },
  {
    id: 'hpt-24',
    trap: 'Vector a + b always bisects the angle between vectors a and b.',
    whyWrong: 'a + b bisects the angle IF AND ONLY IF |a| = |b|. If magnitudes differ, it leans closer to the longer vector.',
    correction: 'To bisect the angle, vectors MUST be normalized first: â + b̂.',
    latex: '\\vec{w}_{\\text{int}} = \\lambda(\\hat{a} + \\hat{b})',
  },
  {
    id: 'hpt-25',
    trap: 'Scalar triple product can be written as a · b · c.',
    whyWrong: 'a · b is a scalar, which cannot be dotted with vector c. The operation is a · (b × c).',
    correction: 'Scalar triple product involves exactly one dot and one cross product: a · (b × c).',
    latex: '[\\vec{a}, \\vec{b}, \\vec{c}] = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})',
  },
  {
    id: 'hpt-26',
    trap: 'Finite rotations in 3D are vectors.',
    whyWrong: 'Finite rotations about different axes do not commute (R_1 R_2 ≠ R_2 R_1).',
    correction: 'Only infinitesimal rotations dθ commute and behave as vectors.',
    latex: 'R_1 R_2 \\neq R_2 R_1',
  },
  {
    id: 'hpt-27',
    trap: 'The zero vector has a fixed direction pointing along the positive x-axis.',
    whyWrong: 'Zero vector has zero magnitude and indeterminate direction.',
    correction: 'Any unit vector satisfies 0 · û = 0; no unique orientation exists.',
    latex: '|\\vec{0}| = 0',
  },
  {
    id: 'hpt-28',
    trap: 'Squaring a vector cross product: (a × b)² = a² × b².',
    whyWrong: '(a × b)² means self dot product |a × b|², which is a scalar.',
    correction: '|a × b|² = |a|²|b|² - (a · b)² (Lagrange’s identity).',
    latex: '|\\vec{a}\\times\\vec{b}|^2 = |a|^2|b|^2 - (a\\cdot b)^2',
  },
  {
    id: 'hpt-29',
    trap: 'Projecting onto vector b depends on the magnitude of b.',
    whyWrong: 'The magnitude of b cancels out: (a · b)/|b|² b = (a · b̂) b̂.',
    correction: 'Scaling b by any positive factor k leaves the vector projection completely unchanged.',
    latex: '\\text{proj}_{k\\vec{b}}(\\vec{a}) = \\text{proj}_{\\vec{b}}(\\vec{a})',
  },
  {
    id: 'hpt-30',
    trap: 'Three points A, B, C are collinear if AB + BC = AC algebraically.',
    whyWrong: 'For vectors, \\vec{AB} + \\vec{BC} = \\vec{AC} is ALWAYS true for any triangle. Collinearity requires magnitude equality: |AB| + |BC| = |AC|.',
    correction: 'Or test \\vec{AB} × \\vec{AC} = 0.',
    latex: '\\vec{AB} \\times \\vec{AC} = \\vec{0}',
  },
  {
    id: 'hpt-31',
    trap: 'If a × b = a × c, then b = c.',
    whyWrong: 'a × (b - c) = 0 implies (b - c) is parallel to a, not necessarily zero.',
    correction: 'b = c + λa for some scalar λ.',
    latex: '\\vec{b} - \\vec{c} = \\lambda\\vec{a}',
  },
  {
    id: 'hpt-32',
    trap: 'If a · b = a · c, then b = c.',
    whyWrong: 'a · (b - c) = 0 implies (b - c) is perpendicular to a, not necessarily zero.',
    correction: 'b - c can be any vector orthogonal to a.',
    latex: '\\vec{a} \\perp (\\vec{b} - \\vec{c})',
  },
];

// ── J. FINAL RAPID RECALL ────────────────────────────────────────────────────
export const FINAL_RAPID_RECALL: string[] = [
  'Vector magnitude: |\\vec{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2} \\ge 0; unit vector: \\hat{a} = \\vec{a}/|\\vec{a}|.',
  'Direction cosines satisfy l^2 + m^2 + n^2 = 1; \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2; \\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1.',
  'Collinear vectors: \\vec{b} = \\lambda\\vec{a} \\iff \\vec{a}\\times\\vec{b} = \\vec{0} \\iff b_x/a_x = b_y/a_y = b_z/a_z.',
  'Resultant: R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}; Difference: D = \\sqrt{A^2 + B^2 - 2AB\\cos\\theta}.',
  'Parallelogram Law: |\\vec{a}+\\vec{b}|^2 + |\\vec{a}-\\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2).',
  'Orthogonal diagonals: |\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}| \\iff \\vec{a} \\perp \\vec{b}.',
  'Section formula: Internal: (m\\vec{b}+n\\vec{a})/(m+n); External: (m\\vec{b}-n\\vec{a})/(m-n) (m \\neq n).',
  'Centroid: \\vec{g} = (\\vec{a}+\\vec{b}+\\vec{c})/3; satisfies \\vec{GA}+\\vec{GB}+\\vec{GC} = \\vec{0}.',
  'Dot product: \\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_x b_x + a_y b_y + a_z b_z; commutative.',
  'Orthogonality test: \\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0 (for non-zero vectors).',
  'Cauchy-Schwarz: |\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}||\\vec{b}|.',
  'Cross product: \\vec{a}\\times\\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}; anti-commutative: \\vec{b}\\times\\vec{a} = -(\\vec{a}\\times\\vec{b}).',
  'Cyclic basis: \\hat{i}\\times\\hat{j}=\\hat{k}, \\hat{j}\\times\\hat{k}=\\hat{i}, \\hat{k}\\times\\hat{i}=\\hat{j}; self cross product is 0.',
  'Parallelogram area (sides): |\\vec{a}\\times\\vec{b}|; Triangle area: \\frac{1}{2}|\\vec{AB}\\times\\vec{AC}|.',
  'Parallelogram area (diagonals): \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2| (requires the 1/2 factor!).',
  'Lagrange identity: |\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2.',
  'Scalar projection of a on b: (\\vec{a}\\cdot\\vec{b})/|\\vec{b}|; Vector projection: [(\\vec{a}\\cdot\\vec{b})/|\\vec{b}|^2]\\vec{b}.',
  'Perpendicular component: \\vec{a}_\\perp = \\vec{a} - \\text{proj}_{\\vec{b}}(\\vec{a}); |\\vec{a}_\\perp| = |\\vec{a}\\times\\vec{b}|/|\\vec{b}|.',
  'Internal angle bisector: \\lambda(\\hat{a} + \\hat{b}); External angle bisector: \\mu(\\hat{a} - \\hat{b}).',
  'Bisectors are perpendicular: (\\hat{a}+\\hat{b})\\cdot(\\hat{a}-\\hat{b}) = 1 - 1 = 0.',
  'Coplanar vectors: [\\vec{a}, \\vec{b}, \\vec{c}] = 0 (3x3 determinant vanishes).',
  'Angle between lines: \\cos\\theta = |\\vec{d}_1\\cdot\\vec{d}_2|/(|\\vec{d}_1||\\vec{d}_2|) \\ge 0 (acute angle).',
];
