import {
  LineVsPlaneDualityRow,
  MetricFormulaComparisonRow,
  DecisionTreeNode,
  ConceptTrapItem,
  HighYieldArchetype,
} from '../types';

export const LINE_PLANE_DUALITY_MATRIX: LineVsPlaneDualityRow[] = [
  {
    property: 'Governing Vector Equation',
    lineIn3D: String.raw`\vec{r} = \vec{a} + \lambda\vec{b}`,
    planeIn3D: String.raw`(\vec{r} - \vec{a})\cdot\vec{n} = 0 \;\;(\vec{r}\cdot\vec{n} = d_0)`,
    dualityTrap: 'Line moves ALONG vector b; Plane lies PERPENDICULAR to normal vector n.',
  },
  {
    property: 'Standard Cartesian Form',
    lineIn3D: String.raw`\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}`,
    planeIn3D: String.raw`Ax + By + Cz + D = 0`,
    dualityTrap: 'A single linear equation Ax+By+Cz+D=0 is ALWAYS a plane in 3D, never a line!',
  },
  {
    property: 'Missing Variable Meaning',
    lineIn3D: String.raw`b = 0 \text{ in denom} \implies y = y_1`,
    planeIn3D: String.raw`B = 0 \text{ (no } y \text{ term)} \implies \text{Plane } \parallel Y\text{-axis}`,
    dualityTrap: 'Missing variable in a plane makes it parallel to that axis, not confined to 2D.',
  },
  {
    property: 'Two-Point / Three-Point Construct',
    lineIn3D: String.raw`\vec{b} = \vec{a}_2 - \vec{a}_1`,
    planeIn3D: String.raw`\vec{n} = (\vec{b}-\vec{a})\times(\vec{c}-\vec{a})`,
    dualityTrap: '2 distinct points fix a line; 3 NON-COLLINEAR points fix a plane.',
  },
  {
    property: 'Parallelism Between Like Pair',
    lineIn3D: String.raw`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
    planeIn3D: String.raw`\frac{A_1}{A_2} = \frac{B_1}{B_2} = \frac{C_1}{C_2}`,
    dualityTrap: 'WARNING: Parallelism between a LINE and a PLANE is OPPOSITE: aA + bB + cC = 0!',
  },
  {
    property: 'Perpendicularity Between Like Pair',
    lineIn3D: String.raw`a_1a_2 + b_1b_2 + c_1c_2 = 0`,
    planeIn3D: String.raw`A_1A_2 + B_1B_2 + C_1C_2 = 0`,
    dualityTrap: 'WARNING: Line perpendicular to Plane uses proportionality: a/A = b/B = c/C!',
  },
];

export const METRIC_FORMULAS_MASTER: MetricFormulaComparisonRow[] = [
  {
    configuration: 'Angle: Line vs. Line',
    vectorFormula: String.raw`\cos\theta = \frac{|\vec{b}_1\cdot\vec{b}_2|}{\|\vec{b}_1\|\|\vec{b}_2\|}`,
    cartesianFormula: String.raw`\cos\theta = \frac{|a_1a_2+b_1b_2+c_1c_2|}{\sqrt{\sum a_1^2}\sqrt{\sum a_2^2}}`,
    parallelOrZeroCondition: String.raw`\vec{b}_1 \times \vec{b}_2 = \vec{0}`,
    orthogonalCondition: String.raw`\vec{b}_1 \cdot \vec{b}_2 = 0`,
  },
  {
    configuration: 'Angle: Plane vs. Plane',
    vectorFormula: String.raw`\cos\theta = \frac{|\vec{n}_1\cdot\vec{n}_2|}{\|\vec{n}_1\|\|\vec{n}_2\|}`,
    cartesianFormula: String.raw`\cos\theta = \frac{|A_1A_2+B_1B_2+C_1C_2|}{\sqrt{\sum A_1^2}\sqrt{\sum A_2^2}}`,
    parallelOrZeroCondition: String.raw`\vec{n}_1 \times \vec{n}_2 = \vec{0}`,
    orthogonalCondition: String.raw`\vec{n}_1 \cdot \vec{n}_2 = 0`,
  },
  {
    configuration: 'Angle: Line vs. Plane (Flips!)',
    vectorFormula: String.raw`\sin\phi = \frac{|\vec{b}\cdot\vec{n}|}{\|\vec{b}\|\|\vec{n}\|}`,
    cartesianFormula: String.raw`\sin\phi = \frac{|aA+bB+cC|}{\sqrt{a^2+b^2+c^2}\sqrt{A^2+B^2+C^2}}`,
    parallelOrZeroCondition: String.raw`\vec{b} \cdot \vec{n} = 0 \;(\phi=0^\circ)`,
    orthogonalCondition: String.raw`\frac{a}{A} = \frac{b}{B} = \frac{c}{C} \;(\phi=90^\circ)`,
  },
  {
    configuration: 'Distance: Skew Lines',
    vectorFormula: String.raw`d = \frac{|(\vec{a}_2-\vec{a}_1)\cdot(\vec{b}_1\times\vec{b}_2)|}{\|\vec{b}_1\times\vec{b}_2\|}`,
    cartesianFormula: String.raw`\frac{|\det[\vec{a}_2-\vec{a}_1,\;\vec{b}_1,\;\vec{b}_2]|}{\|\vec{b}_1\times\vec{b}_2\|}`,
    parallelOrZeroCondition: String.raw`\text{Det } = 0 \implies \text{Coplanar}`,
    orthogonalCondition: String.raw`\vec{b}_1\cdot\vec{b}_2 = 0`,
  },
  {
    configuration: 'Distance: Parallel Lines / Point-Line',
    vectorFormula: String.raw`d = \frac{\|(\vec{a}_2-\vec{a}_1)\times\vec{b}\|}{\|\vec{b}\|}`,
    cartesianFormula: String.raw`\frac{\|\overrightarrow{AP}\times\vec{b}\|}{\|\vec{b}\|}`,
    parallelOrZeroCondition: String.raw`(\vec{p}-\vec{a})\times\vec{b}=\vec{0}`,
    orthogonalCondition: String.raw`\text{Foot } \overrightarrow{QP}\cdot\vec{b}=0`,
  },
  {
    configuration: 'Distance: Point to Plane',
    vectorFormula: String.raw`d = \frac{|\vec{p}\cdot\vec{n} - d_0|}{\|\vec{n}\|}`,
    cartesianFormula: String.raw`d = \frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}`,
    parallelOrZeroCondition: String.raw`\text{Point on plane } (d=0)`,
    orthogonalCondition: String.raw`H = P - t\vec{n}, \; P' = P - 2t\vec{n}`,
  },
];

export const THREE_D_DECISION_TREE: DecisionTreeNode[] = [
  {
    id: 'dt-3d-1',
    question: 'Are you given two 3D lines and asked for their Shortest Distance?',
    detail: 'Always inspect direction vectors b1 and b2 BEFORE touching any determinant.',
    recommendation: {
      technique: 'Parallelism First Check -> Skew vs Parallel Distance',
      formulaLatex: String.raw`\vec{b}_1 \parallel \vec{b}_2 ? \;\; \text{Yes: } \frac{\|(\vec{a}_2-\vec{a}_1)\times\vec{b}\|}{\|\vec{b}\|}, \;\; \text{No: } \frac{|(\vec{a}_2-\vec{a}_1)\cdot(\vec{b}_1\times\vec{b}_2)|}{\|\vec{b}_1\times\vec{b}_2\|}`,
      example: 'Prevents 0/0 trap when lines are parallel.',
    },
  },
  {
    id: 'dt-3d-2',
    question: 'Do two lines given in Cartesian form appear non-standard (like (1 - y)/2 or 2x = 3y)?',
    detail: 'Numerators must start strictly with 1*x, 1*y, 1*z.',
    recommendation: {
      technique: 'Coefficient Standardization Rule',
      formulaLatex: String.raw`\frac{ax - b}{c} = \frac{x - b/a}{c/a}, \qquad \frac{p - y}{q} = \frac{y - p}{-q}`,
      example: 'Divide out variable multipliers before reading base point or DRs.',
    },
  },
  {
    id: 'dt-3d-3',
    question: 'Need Foot of Perpendicular H or Mirror Image P\' from point P to a PLANE?',
    detail: 'Never set up a parametric line and plug it into the plane manually.',
    recommendation: {
      technique: 'One-Line Multiplier Formula (m = 1 Foot, m = 2 Image)',
      formulaLatex: String.raw`\frac{x-x_0}{A}=\frac{y-y_0}{B}=\frac{z-z_0}{C} = -m\frac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}`,
      example: 'Computes H and P\' in 15 seconds with zero substitution error.',
    },
  },
  {
    id: 'dt-3d-4',
    question: 'Need Foot of Perpendicular H or Image P\' from point Q to a LINE?',
    detail: 'Planes use normal t-multiplier; lines use parameter lambda.',
    recommendation: {
      technique: 'General Parametric Point Dot Product',
      formulaLatex: String.raw`H(\lambda) = \vec{a} + \lambda\vec{b}, \quad (\vec{a}+\lambda\vec{b} - \vec{q})\cdot\vec{b} = 0, \quad Q' = 2H - Q`,
      example: 'Solve a single linear equation in lambda, then double midpoint for Q\'.',
    },
  },
  {
    id: 'dt-3d-5',
    question: 'Need a plane containing a line OR intersection of two planes with an extra condition?',
    detail: 'Use parametric pencil directly for two planes.',
    recommendation: {
      technique: 'Pencil Sheaf Method',
      formulaLatex: String.raw`P_1 + \lambda P_2 = 0, \quad \vec{n}(\lambda) = \vec{n}_1 + \lambda\vec{n}_2`,
      example: 'Apply extra point, orthogonality n.n3 = 0, or distance constraint to find lambda.',
    },
  },
  {
    id: 'dt-3d-6',
    question: 'Testing Angle / Orthogonality / Parallelism between Mixed Types (Line vs. Plane)?',
    detail: 'Comparing tangent direction b with normal direction n flips trig functions.',
    recommendation: {
      technique: 'Complement Sine Law',
      formulaLatex: String.raw`\sin\phi = \frac{|\vec{b}\cdot\vec{n}|}{\|\vec{b}\|\|\vec{n}\|}, \quad L \parallel \Pi \iff \vec{b}\cdot\vec{n}=0, \quad L \perp \Pi \iff \vec{b} \parallel \vec{n}`,
      example: 'Avoids writing cos^-1 when asked for line-plane angle.',
    },
  },
  {
    id: 'dt-3d-7',
    question: 'Need Distance Between Two Parallel Planes A1x+B1y+C1z+D1=0 and A2x+B2y+C2z+D2=0?',
    detail: 'Parallel normals can still differ by a scalar multiple k.',
    recommendation: {
      technique: 'Equalize Normal Coefficients First',
      formulaLatex: String.raw`\text{Scale so } (A_1, B_1, C_1) = (A_2, B_2, C_2) = (A,B,C) \implies d = \frac{|D_1 - D_2|}{\sqrt{A^2+B^2+C^2}}`,
      example: 'Example: 2x-y+2z+3=0 and 4x-2y+4z+5=0 -> scale second to 2x-y+2z+5/2=0 first.',
    },
  },
  {
    id: 'dt-3d-8',
    question: 'Checking Coplanarity / Intersection of Two Lines in 3D?',
    detail: '2x2 agreement in (x,y) is not enough in 3-space.',
    recommendation: {
      technique: 'Scalar Triple Determinant & 3rd Coordinate Verification',
      formulaLatex: String.raw`\det[\vec{a}_2-\vec{a}_1,\;\vec{b}_1,\;\vec{b}_2] = 0 \;\land\; \vec{b}_1 \times \vec{b}_2 \neq \vec{0}`,
      example: 'Or solve (lambda, mu) from x & y and test if z agrees.',
    },
  },
];

export const CONCEPT_TRAPS_MASTER: ConceptTrapItem[] = [
  {
    id: '3d-t1',
    trap: 'Claiming distance of P(x, y, z) from X-axis is |x|.',
    whyWrong: '|x| is distance from the YZ-plane, whereas X-axis is a 1D line.',
    correction: 'Distance from X-axis is sqrt(y^2 + z^2); distance from YZ-plane is |x|.',
    latex: String.raw`d(P, X\text{-axis}) = \sqrt{y^2+z^2}`,
  },
  {
    id: '3d-t2',
    trap: 'Assuming l + m + n = 1 holds for direction cosines.',
    whyWrong: 'Direction cosines lie on the unit sphere, not on the unit simplex.',
    correction: 'The sum of SQUARES equals 1: l^2 + m^2 + n^2 = 1.',
  },
  {
    id: '3d-t3',
    trap: 'Believing a line can have direction angles 30°, 30°, 90°.',
    whyWrong: 'cos^2(30°) + cos^2(30°) + cos^2(90°) = 3/4 + 3/4 + 0 = 1.5 != 1.',
    correction: 'Always validate cos^2 alpha + cos^2 beta + cos^2 gamma = 1.',
  },
  {
    id: '3d-t4',
    trap: 'Using only (l, m, n) and omitting -(l, m, n) for an undirected line.',
    whyWrong: 'A line extends infinitely in two opposite directions.',
    correction: 'A directed ray has unique DCs; an undirected line has two antipodal triplets ±(l, m, n).',
  },
  {
    id: '3d-t5',
    trap: 'Reading DRs directly from (2x - 1)/3 = (1 - y)/4 = z/5 as (3, 4, 5).',
    whyWrong: 'Variable coefficients must be strictly +1 before denominators show DRs.',
    correction: 'Rewrite as (x - 1/2)/(3/2) = (y - 1)/(-4) = z/5, giving DRs proportional to (3, -8, 10).',
  },
  {
    id: '3d-t6',
    trap: 'Calling a symmetric line with 0 in denominator like (x-1)/0 = (y+2)/3 = (z-4)/5 "undefined".',
    whyWrong: 'In 3D Cartesian line convention, 0 in denominator encodes zero rate along that coordinate.',
    correction: 'It defines a valid line where x = 1 everywhere (parallel to the YZ-plane).',
  },
  {
    id: '3d-t7',
    trap: 'Thinking Ax + By + Cz + D = 0 represents a line in 3D space (just like ax + by + c = 0 in 2D).',
    whyWrong: 'One linear constraint on 3 variables leaves a 2-dimensional plane, not a 1D line.',
    correction: 'In R^3, one linear equation is ALWAYS a plane; a line needs 2 simultaneous planes or symmetric form.',
  },
  {
    id: '3d-t8',
    trap: 'Testing collinearity of A, B, C via AB^2 + BC^2 = AC^2.',
    whyWrong: 'Summing squares tests Pythagoras (a 90° triangle), not collinearity.',
    correction: 'Test AB + BC = AC (unsquared sum) or proportional direction vectors.',
  },
  {
    id: '3d-t9',
    trap: 'Mixing up internal section formula weights as (m*A + n*B)/(m+n) for AP:PB = m:n.',
    whyWrong: 'Pulls P toward A by factor m instead of m:n away from A.',
    correction: 'Always cross-multiply: P = (m*B + n*A)/(m+n).',
  },
  {
    id: '3d-t10',
    trap: 'Assuming two perpendicular lines in 3D must intersect.',
    whyWrong: 'Skew lines at orthogonal directions have b1 . b2 = 0 yet never touch.',
    correction: 'Verify coplanarity det = 0 in addition to b1 . b2 = 0.',
  },
  {
    id: '3d-t11',
    trap: 'Plugging parallel lines into skew shortest distance formula | (a2-a1) . (b1 x b2) | / |b1 x b2|.',
    whyWrong: 'When b1 || b2, b1 x b2 = 0 produces indeterminate 0/0.',
    correction: 'Check parallelism first and switch to d = |(a2 - a1) x b| / |b|.',
  },
  {
    id: '3d-t12',
    trap: 'Using dot product instead of cross product when computing point-to-line or parallel-line distance.',
    whyWrong: 'Dot product gives parallel projection length instead of orthogonal gap.',
    correction: 'Always use CROSS product |(p - a) x b| / |b|.',
  },
  {
    id: '3d-t13',
    trap: 'Using cos(theta) = |b . n| / (|b| |n|) for the angle between a line and a plane.',
    whyWrong: 'n is normal (90° to the plane), so the dot ratio gives cos(90° - phi) = sin(phi).',
    correction: 'Use sin(phi) = |b . n| / (|b| |n|) for line-plane angles.',
  },
  {
    id: '3d-t14',
    trap: 'Thinking a line parallel to a plane satisfies a/A = b/B = c/C.',
    whyWrong: 'Direction b || n means the line runs straight ALONG the normal, making it PERPENDICULAR to the plane!',
    correction: 'Line || Plane iff b . n = 0 (aA + bB + cC = 0).',
  },
  {
    id: '3d-t15',
    trap: 'Reporting origin distance directly as d0 from r . n = d0 without dividing by |n|.',
    whyWrong: 'Normal vector n might not be a unit vector.',
    correction: 'Divide both sides by |n| and make RHS >= 0 first: d = |d0| / |n|.',
  },
  {
    id: '3d-t16',
    trap: 'Leaving negative RHS in Normal Form r . nhat = -3 and reporting distance as -3.',
    whyWrong: 'Distance from origin is strictly >= 0.',
    correction: 'Negate the entire equation so RHS becomes +3, flipping unit normal signs as well.',
  },
  {
    id: '3d-t17',
    trap: 'Subtracting |D1 - D2| / |n| for parallel planes without equalizing (A, B, C) first.',
    whyWrong: 'Multiplying one plane by scalar k alters D1 without shifting the plane.',
    correction: 'Match (A, B, C) identically across both equations before applying |D1 - D2| / sqrt(A^2+B^2+C^2).',
  },
  {
    id: '3d-t18',
    trap: 'Solving only x and y equations of two 3D lines to claim they intersect.',
    whyWrong: '2D XY-shadows of skew lines always intersect if non-parallel.',
    correction: 'Must plug parameters (lambda, mu) into z equation to verify agreement.',
  },
  {
    id: '3d-t19',
    trap: 'Assuming det[a2-a1, b1, b2] = 0 proves two lines intersect.',
    whyWrong: 'Parallel lines also satisfy det = 0 because rows 2 and 3 are proportional.',
    correction: 'Intersecting lines require det = 0 AND b1 x b2 != 0.',
  },
  {
    id: '3d-t20',
    trap: 'Saying two points lie on the same side of Ax+By+Cz+D=0 without keeping signs consistent.',
    whyWrong: 'Flipping plane sign changes values only together; what matters is product sign S(P)*S(Q).',
    correction: 'Plug both points into identical Ax+By+Cz+D expression: positive product => same side; negative => opposite sides.',
  },
  {
    id: '3d-t21',
    trap: 'Writing Foot H with factor -2 and Image P\' with factor -1.',
    whyWrong: 'H lies halfway between P and P\'; P\' is twice as far from P.',
    correction: 'H uses t_multiplier = -1; Image P\' uses -2 (or simply P\' = 2H - P).',
  },
  {
    id: '3d-t22',
    trap: 'Saying missing z in 2x + 3y - 6 = 0 means it lies inside the XY-plane.',
    whyWrong: 'z is unconstrained (can take any real value), sweeping vertically parallel to Z-axis.',
    correction: 'Plane with missing z is PERPENDICULAR to XY-plane (parallel to Z-axis). Only z = 0 is the XY-plane.',
  },
  {
    id: '3d-t23',
    trap: 'Forming plane pencil P1 + lambda P2 = 0 before moving constants to LHS.',
    whyWrong: 'Writing (x+y+z-1) + lambda(2x+3y+4z) = 0 drops the constant -5 from P2!',
    correction: 'Convert both planes strictly into ... = 0 form first.',
  },
  {
    id: '3d-t24',
    trap: 'Forgetting that the pencil P1 + lambda P2 = 0 omits the single plane P2 = 0 itself.',
    whyWrong: 'P2 requires lambda -> infinity (no finite lambda isolates P2).',
    correction: 'Check if P2 itself solves the problem whenever algebraic steps yield 0*lambda = nonzero.',
  },
  {
    id: '3d-t25',
    trap: 'Computing tetrahedron volume of intercept plane x/a+y/b+z/c=1 as |abc|/2.',
    whyWrong: 'Triangle area in 2D is |ab|/2, whereas 3D pyramid/tetrahedron volume carries factor 1/3 * base area = (1/3)(|ab|/2)|c| = |abc|/6.',
    correction: 'Volume of tetrahedron OABC is strictly |abc| / 6.',
  },
  {
    id: '3d-t26',
    trap: 'Thinking line lies IN plane purely because direction dot normal = 0.',
    whyWrong: 'May be strictly parallel outside the plane.',
    correction: 'Also substitute base point (x1, y1, z1) of line into plane equation.',
  },
  {
    id: '3d-t27',
    trap: 'Using non-collinear 3-point plane cross product when finding plane containing two PARALLEL lines.',
    whyWrong: 'With b1 = b2, cross product b1 x b2 vanishes identically to 0!',
    correction: 'Use bridge vector (a2 - a1) crossed with shared direction b: n = (a2 - a1) x b.',
  },
  {
    id: '3d-t28',
    trap: 'Trying to divide segment AB externally in exact ratio 1:1.',
    whyWrong: 'Produces denominator 1 - 1 = 0.',
    correction: 'External 1:1 division does not exist on Euclidean line.',
  },
];

export const RAPID_RECALL_CHECKLIST: string[] = [
  'XY-plane z=0; YZ-plane x=0; XZ-plane y=0',
  'Dist to Z-axis = sqrt(x^2 + y^2); to XY-plane = |z|',
  'Octant = Quadrant(x, y) + (4 if z < 0 else 0)',
  '3D distance = sqrt(dx^2 + dy^2 + dz^2)',
  'Collinear test: AB + BC = AC (NOT squared sum)',
  'Locus PA = PB in 3D is a perpendicular bisector PLANE',
  'Section ratio k:1 => (k*B + A)/(k+1), crosses weights!',
  'XY-plane cuts AB in ratio -z1 : z2',
  'Tetrahedron centroid = average of 4 vertices (sum / 4)',
  'Direction cosines: l^2 + m^2 + n^2 = 1',
  'sin^2 alpha + sin^2 beta + sin^2 gamma = 2',
  'cos 2 alpha + cos 2 beta + cos 2 gamma = -1',
  'Standardize symmetric line x,y,z to +1 before reading DRs',
  'Zero in line denominator means constant coordinate',
  'Acute line-line angle uses |b1.b2| / (|b1||b2|)',
  'Perpendicular lines need only b1.b2 = 0 (can be skew!)',
  'Parallel check FIRST before choosing skew distance formula',
  'Parallel line distance uses CROSS product |(a2-a1)x b|/|b|',
  'Coplanarity of lines: det[a2-a1, b1, b2] = 0',
  'Normal form r.nhat = d requires |nhat|=1 and d >= 0',
  'Origin foot on lx+my+nz=d is (ld, md, nd)',
  'Line-Plane angle uses SIN phi = |b.n| / (|b||n|)',
  'Line || Plane iff b.n = 0; Line perp Plane iff b || n',
  'Foot H uses -1 multiplier; Mirror P\' uses -2 (or 2H - P)',
];

export const HIGH_YIELD_IAT_PATTERNS: HighYieldArchetype[] = [
  {
    title: 'Foot H, Mirror Image P\', and Reflected Line',
    description:
      'Find perpendicular foot H, mirror reflection P\', or reflection of an entire 3D line across a plane.',
    technique:
      'Use the -1t / -2t unified formula for points. To reflect a line across a plane: reflect its base point a and find intersection of line with plane (which stays fixed); join the two!',
    formula: String.raw`H = P - t\vec{n}, \quad P' = P - 2t\vec{n}, \quad t = \frac{Ax_0+By_0+Cz_0+D}{A^2+B^2+C^2}`,
    frequency: 'Top Frequency (IAT Favorite)',
  },
  {
    title: 'Shortest Distance & Parallel-Trigger Switching',
    description:
      'Compute shortest distance between two lines given in messy unnormalized Cartesian form (sometimes secretly parallel!).',
    technique:
      'Normalize numerators to +1 first. Check if b1 || b2 before building the cross product. Simplify integer scalars in b1 x b2 early.',
    formula: String.raw`d_{\text{skew}} = \frac{|(\vec{a}_2-\vec{a}_1)\cdot(\vec{b}_1\times\vec{b}_2)|}{\|\vec{b}_1\times\vec{b}_2\|}`,
    frequency: 'Guaranteed Core Question',
  },
  {
    title: 'Centroid Locus via Intercepts at Fixed Distance p',
    description:
      'A variable plane at fixed origin distance p meets coordinate axes at A, B, C. Find locus of centroid of triangle ABC or tetrahedron OABC.',
    technique:
      'Combine intercept origin distance identity 1/p^2 = 1/a^2 + 1/b^2 + 1/c^2 with centroid a=3x, b=3y, c=3z (or OABC centroid 4x, 4y, 4z).',
    formula: String.raw`\frac{1}{p^2} = \frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2} \implies \frac{1}{x^2}+\frac{1}{y^2}+\frac{1}{z^2} = \frac{9}{p^2}`,
    frequency: 'Classic IISER Conceptual Trap',
  },
  {
    title: 'Variable Coefficient Symmetric Lines & Orthogonality',
    description:
      'Solve for parameter k when lines written like (1-x)/3 = (7y-14)/2k = (z-3)/2 and (7-7x)/3k = (y-5)/1 = (6-z)/5 are perpendicular.',
    technique:
      'Factor out coefficients cleanly without losing minus signs on reversed binomials like (1-x), then set dot product a1a2 + b1b2 + c1c2 = 0.',
    formula: String.raw`\frac{px - q}{d} = \frac{x - q/p}{d/p}`,
    frequency: 'High Speed-Accuracy Test',
  },
  {
    title: 'Pencil of Planes Subject to Perpendicularity / Point',
    description:
      'Plane through line of intersection of P1=0, P2=0 perpendicular to P3=0, or at a given distance from a point.',
    technique:
      'Write P1 + lambda P2 = 0 directly, extract n(lambda), enforce n(lambda) . n3 = 0, and solve for lambda linearly.',
    formula: String.raw`(P_1) + \lambda(P_2) = 0, \quad (\vec{n}_1 + \lambda\vec{n}_2)\cdot\vec{n}_3 = 0`,
    frequency: 'Very High',
  },
  {
    title: 'Line-Plane Complementary Angle & Projection',
    description:
      'Find angle between line and plane, intersection point, or length of line projection on the plane.',
    technique:
      'Always use sin(phi) with b.n; remember projection length of segment L onto plane is L cos(phi) = L sqrt(1 - sin^2 phi)!',
    formula: String.raw`\sin\phi = \frac{|\vec{b}\cdot\vec{n}|}{\|\vec{b}\|\|\vec{n}\|}, \quad L_{\text{proj}} = L\cos\phi`,
    frequency: 'High Conceptual Overlap',
  },
];
