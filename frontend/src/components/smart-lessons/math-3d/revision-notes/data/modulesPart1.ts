import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── Module 01: Axes & Octants ────────────────────────────────────────────
  {
    id: 'm1-axes-planes',
    number: 1,
    title: 'Three-Dimensional Coordinate Axes and Planes',
    shortTitle: 'Axes & Octants',
    priority: 'High',
    category: 'Spatial Foundations',
    estimatedMinutes: 8,
    conceptSnapshot:
      'In a right-handed Cartesian frame $\\mathbb{R}^3$, three mutually perpendicular axes meet at $O(0,0,0)$ and define three coordinate planes: XY ($z=0$), YZ ($x=0$), and XZ ($y=0$). The sign triplet $(\\text{sgn}(x), \\text{sgn}(y), \\text{sgn}(z))$ places every non-planar point into one of $2^3 = 8$ octants.',
    definitions: [
      {
        term: 'Coordinate Planes',
        symbol: String.raw`XY:\; z=0, \quad YZ:\; x=0, \quad XZ:\; y=0`,
        definition:
          'Three mutually orthogonal reference planes spanning pairs of coordinate axes. A point lies in a coordinate plane iff the missing coordinate equals $0$.',
      },
      {
        term: 'Signed Plane Distances',
        symbol: String.raw`P(x, y, z)`,
        definition:
          '$|x|, |y|, |z|$ equal the perpendicular distances from $P$ to the $YZ$-plane, $XZ$-plane, and $XY$-plane respectively.',
      },
      {
        term: 'Orthogonal Axis Feet',
        symbol: String.raw`(x, 0, 0), \; (0, y, 0), \; (0, 0, z)`,
        definition:
          'Perpendicular projections of $P(x,y,z)$ onto the X, Y, and Z axes obtained by zeroing the other two coordinates.',
      },
      {
        term: 'Eight Octants',
        symbol: String.raw`(\pm, \pm, \pm)`,
        definition:
          'Octants I–IV correspond to Quadrants I–IV with $z > 0$; Octants V–VIII mirror them underneath with $z < 0$.',
      },
    ],
    formulas: [
      {
        id: '3d-axis-distances',
        title: 'Distance of P(x, y, z) from Coordinate Axes',
        latex: String.raw`d_X = \sqrt{y^2 + z^2}, \qquad d_Y = \sqrt{x^2 + z^2}, \qquad d_Z = \sqrt{x^2 + y^2}`,
        meaning: 'Perpendicular distance to a coordinate axis uses Pythagoras on the TWO coordinates NOT matching that axis.',
        commonMistake: 'Confusing distance from the X-axis ($\\sqrt{y^2+z^2}$) with distance from the YZ-plane ($|x|$).',
      },
      {
        id: '3d-plane-projections',
        title: 'Foot of Perpendiculars onto Coordinate Planes',
        latex: String.raw`\text{Proj}_{XY}(P) = (x, y, 0), \quad \text{Proj}_{YZ}(P) = (0, y, z), \quad \text{Proj}_{XZ}(P) = (x, 0, z)`,
        meaning: 'To project onto a plane, zero out the single missing coordinate; to reflect across that plane, negate it.',
      },
    ],
    visualKey: 'octant-axes-proj-lab',
    visualCaption: 'Orbitable 3D coordinate box showing octant classification and plane vs. axis distances.',
    comparisonTables: [
      {
        title: 'Octant Sign Lookup & Planar Projections',
        headers: ['Region / Target', 'Condition / Coordinate Formula', 'Quick Check'],
        rows: [
          {
            cells: ['Octants I to IV', 'z > 0; (x, y) follows Quadrants I, II, III, IV', '(+,+,+), (-,+,+), (-,-,+), (+,-,+)'],
            isLatexCell: [false, false, true],
          },
          {
            cells: ['Octants V to VIII', 'z < 0; (x, y) mirrors Quadrants I, II, III, IV', '(+,+,-), (-,+,-), (-,-,-), (+,-,-)'],
            isLatexCell: [false, false, true],
          },
          {
            cells: ['Mirror Image of P(x,y,z) across XY-plane', '(x, y, -z)', 'Negate Z only'],
            isLatexCell: [false, true, false],
          },
          {
            cells: ['Mirror Image of P(x,y,z) across X-axis', '(x, -y, -z)', 'Keep X, negate Y and Z'],
            isLatexCell: [false, true, false],
          },
        ],
      },
    ],
    propertiesAndPatterns: [
      'A point on the X-axis always has the form $(a, 0, 0)$ ($y = 0$ and $z = 0$ simultaneously).',
      'Right-handed orientation: $\\hat{i} \\times \\hat{j} = \\hat{k}$, $\\hat{j} \\times \\hat{k} = \\hat{i}$, $\\hat{k} \\times \\hat{i} = \\hat{j}$.',
      'Reflection across a coordinate plane negates 1 coordinate; reflection across a coordinate axis negates 2 coordinates; reflection through the origin negates all 3.',
    ],
    shortcuts: [
      {
        title: 'Rule of Zeroing Missing Coordinates',
        technique: 'For any foot or distance relative to an axis/plane: whatever letters are named STAY, and whatever letters are missing get ZEROED or SQUARED.',
        latex: String.raw`\text{Y-axis missing X,Z} \implies \text{Foot } (0,y,0), \quad d_Y = \sqrt{x^2+z^2}`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the octant, distance to the YZ-plane, and distance to the Z-axis for $P(-3, 4, -5)$.',
        steps: [
          'Sign pattern: $(-, +, -)$. Since $(-, +)$ is Quadrant II and $z < 0$, adding $4$ gives Octant VI.',
          'Distance to YZ-plane ($x = 0$): $|x| = |-3| = 3$.',
          'Distance to Z-axis: $\\sqrt{x^2 + y^2} = \\sqrt{(-3)^2 + 4^2} = 5$.',
        ],
        takeaway: 'Never mix up $|z|$ (distance to XY-plane) with $\\sqrt{x^2+y^2}$ (distance to Z-axis).',
      },
    ],
    traps: [
      {
        id: 'trap-axis-vs-plane-dist',
        trap: 'Reporting $|z|$ as the distance of $P(x, y, z)$ from the Z-axis.',
        whyWrong: '$|z|$ is the distance from the XY-plane, whereas the Z-axis is an entire vertical line at $x=0, y=0$.',
        correction: 'Use $\\sqrt{x^2+y^2}$ for distance to the Z-axis, and $|z|$ for distance to the XY-plane.',
        latex: String.raw`d(P, \text{Z-axis}) = \sqrt{x^2+y^2} \neq |z|`,
      },
      {
        id: 'trap-octant-ordering',
        trap: 'Guessing Octant III or VIII indices backwards.',
        whyWrong: 'Students forget that Octants I–IV wrap Quadrant I→II→III→IV above ($z>0$) and V–VIII repeat Quadrant I→II→III→IV below ($z<0$).',
        correction: 'Find the 2D quadrant of $(x, y)$ first (1..4), then add $+4$ iff $z < 0$.',
      },
    ],
    rapidRecall: [
      'XY-plane is z = 0, YZ-plane is x = 0, XZ-plane is y = 0',
      'Distance to Z-axis is sqrt(x^2 + y^2); to XY-plane is |z|',
      'Octant number = Quadrant(x, y) + (4 if z < 0 else 0)',
      'Reflection across axis keeps 1 coordinate; across plane keeps 2',
    ],
  },

  // ── Module 02: Distance in Space ─────────────────────────────────────────
  {
    id: 'm2-distance-3d',
    number: 2,
    title: 'Distance Between Points in Space',
    shortTitle: 'Distance in Space',
    priority: 'High',
    category: 'Spatial Foundations',
    estimatedMinutes: 9,
    conceptSnapshot:
      'Applying the Pythagorean theorem twice across the cuboid spanned by $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ yields the Euclidean 3D distance formula $|PQ| = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}$. This drives collinearity checks ($AB + BC = AC$), triangle classification, and spherical loci.',
    definitions: [
      {
        term: 'Euclidean 3D Distance',
        symbol: String.raw`d(P, Q) = \|\vec{r}_2 - \vec{r}_1\|`,
        definition:
          'Length of the straight line segment (space diagonal of the axis-aligned cuboid) joining $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$.',
      },
      {
        term: 'Sphere Locus',
        symbol: String.raw`(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2`,
        definition:
          'Set of all points at constant 3D distance $R$ from center $(a, b, c)$.',
      },
    ],
    formulas: [
      {
        id: '3d-distance-formula',
        title: 'Two-Point Space Distance & Origin Modulus',
        latex: String.raw`PQ = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}, \qquad OP = \sqrt{x^2 + y^2 + z^2}`,
        meaning: 'Always non-negative symmetric metric invariant under rigid rotations and translations.',
      },
      {
        id: '3d-sphere-diametric',
        title: 'Diameter Form of a Sphere',
        latex: String.raw`(x-x_1)(x-x_2) + (y-y_1)(y-y_2) + (z-z_1)(z-z_2) = 0`,
        meaning: 'Locus of $P$ where $\\overrightarrow{AP} \\cdot \\overrightarrow{BP} = 0$, placing diameter $AB$ across $\\angle APB = 90^\\circ$.',
      },
      {
        id: '3d-equidistant-plane',
        title: 'Perpendicular Bisector Plane of AB',
        latex: String.raw`PA^2 = PB^2 \implies \text{Linear plane } Ax + By + Cz + D = 0`,
        meaning: 'Squaring cancels quadratic $x^2+y^2+z^2$ terms, proving the equidistant locus of two points in 3D is a PLANE (not a line!).',
      },
    ],
    visualKey: 'distance-cuboid-3d-lab',
    visualCaption: 'Adjust P and Q to inspect the cuboid floor diagonal and space diagonal.',
    propertiesAndPatterns: [
      'Triangle inequality holds strictly: $AB + BC = AC$ iff $A, B, C$ are collinear with $B$ lying between $A$ and $C$.',
      'To test right-angled, isosceles, or equilateral triangles, compare SQUARED distances ($AB^2, BC^2, CA^2$) to avoid decimal square-root rounding.',
      'Parallelogram vs. Rhombus vs. Rectangle: verify diagonals bisect each other first (equal midpoints), then check diagonal lengths (equal $\\implies$ rectangle) and side lengths (equal $\\implies$ rhombus).',
    ],
    shortcuts: [
      {
        title: 'Squared-Distance Shortcut',
        technique: 'Never compute square roots when testing Pythagoras ($AB^2 + BC^2 = AC^2$) or equidistance ($PA^2 = PB^2$); work purely with integers.',
        latex: String.raw`AB^2 + BC^2 = AC^2 \iff \angle B = 90^\circ`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the locus of $P(x, y, z)$ equidistant from $A(1, 2, 3)$ and $B(3, 2, -1)$.',
        steps: [
          'Set $PA^2 = PB^2$: $(x-1)^2 + (y-2)^2 + (z-3)^2 = (x-3)^2 + (y-2)^2 + (z+1)^2$.',
          'Note $(y-2)^2$ and $x^2, z^2$ cancel identically.',
          'Simplify: $-2x + 1 - 6z + 9 = -6x + 9 + 2z + 1 \\implies 4x - 8z = 0 \\implies x - 2z = 0$.',
        ],
        takeaway: 'In 3D, $PA = PB$ defines the perpendicular bisector PLANE passing through the midpoint of $AB$ with normal $\\overrightarrow{AB}$.',
      },
    ],
    traps: [
      {
        id: 'trap-collinear-sqrt',
        trap: 'Checking $AB^2 + BC^2 = AC^2$ to prove collinearity instead of $AB + BC = AC$.',
        whyWrong: '$AB^2 + BC^2 = AC^2$ proves $\\angle B = 90^\\circ$ (a right triangle!), NOT collinearity.',
        correction: 'Collinearity requires $AB + BC = AC$ (linear sum of roots) or proportional direction ratios $\\overrightarrow{AB} = \\lambda \\overrightarrow{BC}$.',
        latex: String.raw`AB + BC = AC \iff \text{collinear}, \qquad AB^2 + BC^2 = AC^2 \iff 90^\circ`,
      },
    ],
    rapidRecall: [
      'd(P,Q) = sqrt(dx^2 + dy^2 + dz^2)',
      'Always compare d^2 for right-angle/equidistant checks',
      'PA = PB in 3D defines a perpendicular bisector PLANE',
      'Equal midpoints of diagonals guarantees a parallelogram',
    ],
  },

  // ── Module 03: Section Formula ───────────────────────────────────────────
  {
    id: 'm3-section-3d',
    number: 3,
    title: 'Section Formula in Three Dimensions',
    shortTitle: 'Section Formula',
    priority: 'Very High',
    category: 'Spatial Foundations',
    estimatedMinutes: 9,
    conceptSnapshot:
      'A point $P$ dividing segment $AB$ in ratio $m:n$ satisfies linear convex/affine combinations in all three coordinates simultaneously. Parameterizing $P$ via ratio $k:1$ reduces coordinate-plane intersections and collinearity proofs to 1-line arithmetic.',
    definitions: [
      {
        term: 'Internal Section Point',
        symbol: String.raw`\vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}`,
        definition:
          'Point $P$ lying strictly on segment $AB$ with $AP : PB = m : n$ ($m, n > 0$).',
      },
      {
        term: 'External Section Point',
        symbol: String.raw`\vec{r} = \frac{m\vec{b} - n\vec{a}}{m - n}`,
        definition:
          'Point $P$ lying on line $AB$ outside segment $AB$ ($m \\neq n$, closer to $B$ if $m > n$ and closer to $A$ if $m < n$).',
      },
      {
        term: 'Centroid of Triangle / Tetrahedron',
        symbol: String.raw`G_{\triangle} = \frac{\sum \vec{r}_i}{3}, \quad G_{\text{tet}} = \frac{\sum \vec{r}_i}{4}`,
        definition:
          'Arithmetic mean of vertex coordinates; for a triangle $G$ divides every median in ratio $2:1$, for a tetrahedron in ratio $3:1$.',
      },
    ],
    formulas: [
      {
        id: '3d-k-to-1-section',
        title: 'Unified k : 1 Ratio Parameterization',
        latex: String.raw`P(k) = \left(\frac{kx_2 + x_1}{k+1},\; \frac{ky_2 + y_1}{k+1},\; \frac{kz_2 + z_1}{k+1}\right)`,
        condition: String.raw`k \neq -1`,
        meaning: 'Positive $k > 0$ indicates internal division; negative $k < 0$ ($k \\neq -1$) automatically yields external division in $|k|:1$.',
        commonMistake: 'Swapping $m$ with $\\vec{a}$ and $n$ with $\\vec{b}$ — remember $m$ multiplies the FAR point $B$, not $A$!',
      },
      {
        id: '3d-coord-plane-ratios',
        title: 'Ratio in Which Coordinate Planes Divide AB',
        latex: String.raw`XY\text{-plane: } k = -\frac{z_1}{z_2}, \qquad YZ\text{-plane: } k = -\frac{x_1}{x_2}, \qquad XZ\text{-plane: } k = -\frac{y_1}{y_2}`,
        meaning: 'Direct consequence of setting the vanishing coordinate $(k z_2 + z_1)/(k+1) = 0$.',
      },
    ],
    visualKey: 'section-centroid-3d-lab',
    visualCaption: 'Toggle internal vs. external m:n division and watch XY-plane intersection ratio -z1/z2.',
    propertiesAndPatterns: [
      'Cross-multiplication rule: for ratio $AP : PB = m : n$, multiply $m$ by $B$ and $n$ by $A$.',
      'Trisection points divide $AB$ in ratios $1:2$ and $2:1$.',
      'Three points $A, B, C$ are collinear iff the $k$ values solving $(k x_2 + x_1)/(k+1) = x_3$ agree identically across $x, y$, and $z$ coordinates.',
    ],
    shortcuts: [
      {
        title: '1-Second Coordinate-Plane Ratio Shortcut',
        technique: 'To find the ratio in which the YZ-plane divides $AB$, immediately compute $-x_1 : x_2$. Positive ratio means $A$ and $B$ lie on opposite sides (internal cut); negative means same side (external cut).',
        latex: String.raw`\text{YZ-plane cuts } AB \text{ in ratio } (-x_1) : x_2`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the ratio in which the YZ-plane divides the join of $A(-2, 4, 7)$ and $B(3, -5, 8)$.',
        steps: [
          'Every point on the YZ-plane has $x = 0$.',
          'Using ratio $k:1$: $\\frac{3k - 2}{k + 1} = 0 \\implies 3k = 2 \\implies k = \\frac{2}{3}$.',
          'Since $k > 0$, division is INTERNAL in the ratio $2 : 3$.',
        ],
        takeaway: 'Using $-x_1 / x_2 = -(-2)/3 = 2/3$ instantly solves the problem without forming simultaneous equations.',
      },
    ],
    traps: [
      {
        id: 'trap-cross-multiplier',
        trap: 'Writing $(m x_1 + n x_2)/(m+n)$ when $AP:PB = m:n$.',
        whyWrong: 'Weighting $A$ by $m$ pulls $P$ toward $A$ as $m$ grows, reversing the true ratio to $n:m$.',
        correction: 'The ratio weights cross over: $P = (m B + n A)/(m + n)$.',
        latex: String.raw`AP:PB = m:n \implies P = \frac{mB + nA}{m+n}`,
      },
      {
        id: 'trap-external-m-equals-n',
        trap: 'Trying to divide externally in $1 : 1$.',
        whyWrong: 'Denominator $m - n = 0$: no finite point $P$ outside $AB$ can satisfy $|AP| = |PB|$.',
        correction: 'External division in $1:1$ does not exist in $\\mathbb{R}^3$.',
      },
    ],
    rapidRecall: [
      'Cross-multiply: AP:PB = m:n gives (m*B ± n*A)/(m ± n)',
      'Always use k:1 ratio; k > 0 internal, k < 0 external',
      'XY-plane cuts AB in -z1 : z2; YZ-plane in -x1 : x2',
      'Tetrahedron centroid is average of all 4 vertices',
    ],
  },

  // ── Module 04: Direction Cosines & Ratios ────────────────────────────────
  {
    id: 'm4-dcs-drs',
    number: 4,
    title: 'Direction Cosines and Direction Ratios of a Line',
    shortTitle: 'DCs & DRs',
    priority: 'Very High',
    category: '3D Lines',
    estimatedMinutes: 10,
    conceptSnapshot:
      'Direction cosines $(l, m, n) = (\\cos\\alpha, \\cos\\beta, \\cos\\gamma)$ give the components of a UNIT vector along a line and must satisfy $l^2 + m^2 + n^2 = 1$. Any non-zero proportional triplet $(a, b, c) = k(l, m, n)$ forms direction ratios (DRs), infinitely many per line.',
    definitions: [
      {
        term: 'Direction Cosines (DCs)',
        symbol: String.raw`l = \cos\alpha,\; m = \cos\beta,\; n = \cos\gamma`,
        definition:
          'Cosines of angles $(\\alpha, \\beta, \\gamma \\in [0, \\pi])$ made with the positive $+X, +Y, +Z$ axes. Unique up to overall sign $\\pm(l, m, n)$ for an undirected line.',
      },
      {
        term: 'Direction Ratios (DRs)',
        symbol: String.raw`(a, b, c) \neq (0, 0, 0)`,
        definition:
          'Any three numbers proportional to $(l, m, n)$: $l/a = m/b = n/c$. A line has infinitely many DR triplets.',
      },
    ],
    formulas: [
      {
        id: '3d-dc-identity',
        title: 'Fundamental Direction Cosine & Sine Identities',
        latex: String.raw`l^2 + m^2 + n^2 = 1 \qquad \Longleftrightarrow \qquad \sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2`,
        meaning: 'Since $\\cos^2 + \\sin^2 = 1$ for each angle, summing yields $(1-l^2)+(1-m^2)+(1-n^2) = 3 - 1 = 2$.',
      },
      {
        id: '3d-cos-double-angle-dcs',
        title: 'Double-Angle DC Identity (High-Yield IAT Favorite)',
        latex: String.raw`\cos 2\alpha + \cos 2\beta + \cos 2\gamma = 2(l^2+m^2+n^2) - 3 = -1`,
        meaning: 'Direct identity derived via $\\cos 2\\theta = 2\\cos^2\\theta - 1$, frequently tested standalone.',
      },
      {
        id: '3d-dr-to-dc',
        title: 'Normalizing Direction Ratios to Direction Cosines',
        latex: String.raw`l = \pm\frac{a}{\sqrt{a^2+b^2+c^2}}, \quad m = \pm\frac{b}{\sqrt{a^2+b^2+c^2}}, \quad n = \pm\frac{c}{\sqrt{a^2+b^2+c^2}}`,
        condition: String.raw`a^2+b^2+c^2 > 0`,
        commonMistake: 'Dropping the $\\pm$ when a problem asks for DCs of an unoriented line.',
      },
    ],
    visualKey: 'direction-cosines-unit-lab',
    visualCaption: 'Tune direction ratios (a,b,c) to watch unit DCs (l,m,n) and angles (alpha, beta, gamma) update.',
    comparisonTables: [
      {
        title: 'Standard Axis & Bisector Direction Cosines',
        headers: ['Geometric Line / Axis', 'Direction Cosines (l, m, n)', 'Direction Ratios (a, b, c)'],
        rows: [
          { cells: ['X-axis / Y-axis / Z-axis', '(1, 0, 0) / (0, 1, 0) / (0, 0, 1)', 'Any (k, 0, 0) etc.'], isLatexCell: [false, true, true] },
          { cells: ['Line equally inclined to all 3 axes', '(\\pm 1/\\sqrt{3}, \\pm 1/\\sqrt{3}, \\pm 1/\\sqrt{3})', '(\\pm 1, \\pm 1, \\pm 1)'], isLatexCell: [false, true, true] },
          { cells: ['Join of A(x1,y1,z1) and B(x2,y2,z2)', '\\frac{1}{AB}(x_2-x_1, y_2-y_1, z_2-z_1)', '(x_2-x_1, y_2-y_1, z_2-z_1)'], isLatexCell: [false, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'A ray equally inclined to all positive axes has $l=m=n=1/\\sqrt{3}$; there are $2^3 = 8$ rays ($4$ undirected lines) equally inclined to the three coordinate axes.',
      'No line can make angles like $(30^\\circ, 30^\\circ, 90^\\circ)$ because $\\cos^2 30^\\circ + \\cos^2 30^\\circ + 0 = 3/2 \\neq 1$.',
      'If $P(x, y, z)$ has $OP = r$, its coordinates equal $(lr, mr, nr)$.',
    ],
    shortcuts: [
      {
        title: 'Instant Feasibility Test for Angles',
        technique: 'Given three candidate angles $(\\alpha, \\beta, \\gamma)$, immediately check whether $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$. If not, no such line exists in $\\mathbb{R}^3$.',
        latex: String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`,
      },
    ],
    microExamples: [
      {
        prompt: 'If a line makes $\\alpha = 90^\\circ, \\beta = 135^\\circ, \\gamma = 45^\\circ$, find its DCs and check validity.',
        steps: [
          'Compute $l = \\cos 90^\\circ = 0$, $m = \\cos 135^\\circ = -1/\\sqrt{2}$, $n = \\cos 45^\\circ = 1/\\sqrt{2}$.',
          'Check: $l^2 + m^2 + n^2 = 0 + 1/2 + 1/2 = 1$ (Valid!).',
        ],
        takeaway: 'Keep exact trig signs on obtuse angles ($\\cos 135^\\circ < 0$); squaring gives unit sum $1$.',
      },
    ],
    traps: [
      {
        id: 'trap-dc-sum-linear',
        trap: 'Thinking $l + m + n = 1$ instead of $l^2 + m^2 + n^2 = 1$.',
        whyWrong: 'Direction cosines are unit-vector components, so their Pythagorean norm squared equals 1, NOT their linear sum.',
        correction: 'Always enforce $l^2 + m^2 + n^2 = 1$ and $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$.',
      },
      {
        id: 'trap-zero-vec-dc',
        trap: 'Treating $(0, 0, 0)$ as valid direction ratios.',
        whyWrong: 'Dividing by $\\sqrt{0}$ fails and a zero vector has no direction.',
        correction: 'At least one component of DRs $(a, b, c)$ must be strictly non-zero.',
      },
    ],
    rapidRecall: [
      'l^2 + m^2 + n^2 = 1; sin^2 alpha + sin^2 beta + sin^2 gamma = 2',
      'cos(2 alpha) + cos(2 beta) + cos(2 gamma) = -1',
      'Equally inclined to axes => (±1/sqrt(3), ±1/sqrt(3), ±1/sqrt(3))',
      'Line equally inclined to positive axes makes cos^-1(1/sqrt(3)) with each',
    ],
  },

  // ── Module 05: Equations of a Line in 3D ─────────────────────────────────
  {
    id: 'm5-line-equations',
    number: 5,
    title: 'Vector and Cartesian Equations of a Line',
    shortTitle: 'Line Equations',
    priority: 'Very High',
    category: '3D Lines',
    estimatedMinutes: 11,
    conceptSnapshot:
      'A 3D straight line requires a fixed base point $\\vec{a}$ and a parallel direction vector $\\vec{b}$, generating $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$. Converting non-standard Cartesian symmetric equations requires normalizing all $x, y, z$ numerator coefficients strictly to $+1$ first.',
    definitions: [
      {
        term: 'Vector Equation of a Line',
        symbol: String.raw`\vec{r} = \vec{a} + \lambda\vec{b}`,
        definition:
          'Position vector of any point on the line passing through $\\vec{a}$ parallel to direction vector $\\vec{b}$, parametrized by $\\lambda \\in \\mathbb{R}$.',
      },
      {
        term: 'Cartesian Symmetric Form',
        symbol: String.raw`\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}`,
        definition:
          'Eliminates $\\lambda$ across all three components; denominators $(a, b, c)$ give DRs iff $x, y, z$ have leading coefficient $+1$.',
      },
    ],
    formulas: [
      {
        id: '3d-line-two-point',
        title: 'Two-Point Line Equations (Vector & Cartesian)',
        latex: String.raw`\vec{r} = \vec{a}_1 + \lambda(\vec{a}_2 - \vec{a}_1) \quad \Longleftrightarrow \quad \frac{x-x_1}{x_2-x_1} = \frac{y-y_1}{y_2-y_1} = \frac{z-z_1}{z_2-z_1}`,
        meaning: 'Direction vector simply equals displacement $\\vec{b} = \\vec{a}_2 - \\vec{a}_1$.',
      },
      {
        id: '3d-line-general-point',
        title: 'General Parametric Point & Zero-Denominator Rule',
        latex: String.raw`P(\lambda) = (x_1 + a\lambda,\; y_1 + b\lambda,\; z_1 + c\lambda), \qquad \frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{0} \implies z = z_1`,
        meaning: 'Denominator $0$ symbolically means constant coordinate (line perpendicular to that axis / parallel to complementary coordinate plane).',
        commonMistake: 'Treating denominator $0$ as invalid division by zero; in symmetric line notation it simply fixes $z = z_1$.',
      },
    ],
    visualKey: 'line-vector-cartesian-lab',
    visualCaption: 'Slide lambda along r = a + lambda b and test zero-denominator axis-parallel presets.',
    propertiesAndPatterns: [
      'A single equation $ax+by+cz+d=0$ is a PLANE in 3D, never a line; a line is the intersection of two non-parallel planes.',
      'Standardization Rule: in $\\frac{2x-4}{3} = \\frac{1-y}{2} = z$, rewrite as $\\frac{x-2}{3/2} = \\frac{y-1}{-2} = \\frac{z-0}{1}$ to read base point $(2, 1, 0)$ and DRs $(3, -4, 2)$.',
      'Parametric coordinates $P(\\lambda)$ are the #1 weapon for finding intersection of two lines, foot of perpendicular from a point to a line, or line–plane intersection.',
    ],
    shortcuts: [
      {
        title: 'Foot of Perpendicular from Point Q to Line L',
        technique: 'Write arbitrary point $P(\\lambda) = (x_1+a\\lambda, y_1+b\\lambda, z_1+c\\lambda)$ on line $L$, solve $\\overrightarrow{QP} \\cdot \\vec{b} = 0$ for $\\lambda$, and substitute back.',
        latex: String.raw`\overrightarrow{QP}(\lambda) \cdot \vec{b} = 0 \implies \lambda^*`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the vector equation and DRs of $\\frac{4 - x}{2} = \\frac{y}{6} = \\frac{1 - z}{3}$.',
        steps: [
          'Force $+1$ coefficients on $x, y, z$: $\\frac{-(x - 4)}{2} = \\frac{x - 4}{-2}$, $\\frac{y - 0}{6}$, and $\\frac{-(z - 1)}{3} = \\frac{z - 1}{-3}$.',
          'Base point is $A(4, 0, 1)$ and direction vector is $\\vec{b} = -2\\hat{i} + 6\\hat{j} - 3\\hat{k}$ (magnitude $7$).',
        ],
        takeaway: 'Always negate the denominator when reversing $(4 - x)$ to $(x - 4)$!',
      },
    ],
    traps: [
      {
        id: 'trap-unnormalized-symmetric',
        trap: 'Reading DRs directly from $\\frac{2x-1}{3} = \\frac{1-y}{4} = \\frac{z+2}{5}$ as $(3, 4, 5)$.',
        whyWrong: '$x$ has coefficient $2$ and $y$ has coefficient $-1$, biasing the apparent denominators.',
        correction: 'Factor out coefficients so numerators are $1x-x_0, 1y-y_0, 1z-z_0$: true DRs are $(3/2, -4, 5) \\propto (3, -8, 10)$.',
        latex: String.raw`\frac{px+q}{d} = \frac{x + q/p}{d/p} \implies \text{true DR is } d/p`,
      },
    ],
    rapidRecall: [
      'Normalize x, y, z coefficients to +1 BEFORE reading point and DRs',
      'Denominator 0 in symmetric form means that coordinate is constant',
      'Always use parametric point (x1 + aλ, y1 + bλ, z1 + cλ) for foot/image problems',
      'One linear equation Ax+By+Cz+D=0 is a plane, NEVER a line',
    ],
  },

  // ── Module 06: Angle Between Two Lines ───────────────────────────────────
  {
    id: 'm6-angle-lines',
    number: 6,
    title: 'Angle Between Two Lines',
    shortTitle: 'Angle of Lines',
    priority: 'Very High',
    category: '3D Lines',
    estimatedMinutes: 8,
    conceptSnapshot:
      'Even if two lines in 3D are skew (never intersect), the angle between them is well-defined as the acute angle between parallel rays shifted to a common origin: $\\cos\\theta = \\frac{|\\vec{b}_1 \\cdot \\vec{b}_2|}{\\|\\vec{b}_1\\|\\|\\vec{b}_2\\|}$. Taking the absolute value guarantees the acute angle $\\theta \\in [0, \\pi/2]$.',
    definitions: [
      {
        term: 'Acute Angle Between 3D Lines',
        symbol: String.raw`\cos\theta = \frac{|\vec{b}_1 \cdot \vec{b}_2|}{\|\vec{b}_1\| \|\vec{b}_2\|}`,
        definition:
          'Obtained by translating direction vectors $\\vec{b}_1, \\vec{b}_2$ to the origin and taking the non-negative dot product ratio.',
      },
      {
        term: 'Unit Direction Cosine Form',
        symbol: String.raw`\cos\theta = |l_1 l_2 + m_1 m_2 + n_1 n_2|`,
        definition:
          'Simplified inner product when both lines are specified by normalized direction cosines $(l_i, m_i, n_i)$.',
      },
    ],
    formulas: [
      {
        id: '3d-angle-lines-cartesian',
        title: 'Cartesian Angle Between Two Lines',
        latex: String.raw`\cos\theta = \frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\sqrt{a_1^2+b_1^2+c_1^2}\sqrt{a_2^2+b_2^2+c_2^2}}`,
        condition: String.raw`\sum a_i^2 > 0`,
        meaning: 'Yields the acute angle; obtuse supplement is $\\pi - \\theta$.',
      },
      {
        id: '3d-lines-perp-par',
        title: 'Perpendicularity & Parallelism Criteria',
        latex: String.raw`L_1 \perp L_2 \iff a_1 a_2 + b_1 b_2 + c_1 c_2 = 0, \qquad L_1 \parallel L_2 \iff \frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
        meaning: 'Cross product $\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$ also provides zero-safe parallelism testing when a denominator vanishes.',
      },
    ],
    visualKey: 'angle-between-lines-lab',
    visualCaption: 'Vary b1 and b2 to observe angle invariance under spatial offset and orthogonality condition.',
    propertiesAndPatterns: [
      'Lines need NOT intersect to have an angle between them — skew lines can still be perpendicular if $\\vec{b}_1 \\cdot \\vec{b}_2 = 0$!',
      'Using Lagrange identity $\\sin\\theta = |l_1 l_2...| \\implies \\sin^2\\theta = \\sum (m_1 n_2 - m_2 n_1)^2 = \\frac{\\|\\vec{b}_1 \\times \\vec{b}_2\\|^2}{\\|\\vec{b}_1\\|^2 \\|\\vec{b}_2\\|^2}$.',
      'If two lines are given via equations like $x = ay + b, z = cy + d$, immediately isolate $y$ in both to read DRs $(a, 1, c)$!',
    ],
    shortcuts: [
      {
        title: 'Isolate Shared Variable for Asymmetric Equations',
        technique: 'When a line is written as two linear planes $x = ay + b$ and $z = cy + d$, write $\\frac{x-b}{a} = \\frac{y-0}{1} = \\frac{z-d}{c}$ to grab DRs $(a, 1, c)$ instantly.',
        latex: String.raw`x = ay + b,\; z = cy + d \implies \text{DRs} = (a, 1, c)`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find $k$ so lines $\\frac{1-x}{3} = \\frac{7y-14}{2k} = \\frac{z-3}{2}$ and $\\frac{7-7x}{3k} = \\frac{y-5}{1} = \\frac{6-z}{5}$ are perpendicular.',
        steps: [
          'Standardize Line 1: $\\frac{x-1}{-3} = \\frac{y-2}{2k/7} = \\frac{z-3}{2} \\implies \\vec{b}_1 = (-3, 2k/7, 2)$.',
          'Standardize Line 2: $\\frac{x-1}{-3k/7} = \\frac{y-5}{1} = \\frac{z-6}{-5} \\implies \\vec{b}_2 = (-3k/7, 1, -5)$.',
          'Enforce $\\vec{b}_1 \\cdot \\vec{b}_2 = 0$: $\\frac{9k}{7} + \\frac{2k}{7} - 10 = 0 \\implies \\frac{11k}{7} = 10 \\implies k = \\frac{70}{11}$.',
        ],
        takeaway: 'Classic IISER/CBSE trap: failing to pull out $7$ from $7y-14$ and $-7$ from $7-7x$ ruins every coefficient!',
      },
    ],
    traps: [
      {
        id: 'trap-perp-implies-intersect',
        trap: 'Assuming two perpendicular 3D lines must intersect.',
        whyWrong: 'Orthogonality only tests directions ($\\vec{b}_1 \\cdot \\vec{b}_2 = 0$), which holds freely for perpendicular skew lines at different elevations.',
        correction: 'Verify coplanarity $[\\vec{a}_2-\\vec{a}_1\\;\\vec{b}_1\\;\\vec{b}_2] = 0$ before assuming two perpendicular lines intersect.',
      },
      {
        id: 'trap-missing-abs-angle',
        trap: 'Dropping absolute value in $\\cos\\theta$ and reporting an obtuse angle when asked for "the angle between lines".',
        whyWrong: 'Reversing either line negates its direction vector; acute angle always uses $|\\vec{b}_1 \\cdot \\vec{b}_2|$.',
        correction: 'Always wrap the dot product numerator in $|\\cdot|$ when finding acute angle $\\theta \\in [0, 90^\\circ]$.',
      },
    ],
    rapidRecall: [
      'Acute angle uses |b1 . b2| / (|b1| |b2|)',
      'Orthogonal lines: a1a2 + b1b2 + c1c2 = 0 (even if skew!)',
      'Standardize x, y, z numerators to +1 before dotting DRs',
      'x = ay+b, z = cy+d directly yields DRs (a, 1, c)',
    ],
  },
];
