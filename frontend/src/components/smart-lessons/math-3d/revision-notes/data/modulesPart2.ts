import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── Module 07: Skew & Coplanar Lines ─────────────────────────────────────
  {
    id: 'm7-skew-coplanar',
    number: 7,
    title: 'Parallel, Intersecting, Coplanar and Skew Lines',
    shortTitle: 'Skew & Coplanar',
    priority: 'Very High',
    category: '3D Lines',
    estimatedMinutes: 10,
    conceptSnapshot:
      'In 2D, two distinct lines either intersect or are parallel. Euclidean 3-space introduces a third geometry: skew lines — non-parallel lines lying in different parallel planes that never intersect. Coplanarity holds iff the scalar triple product determinant vanishes.',
    definitions: [
      {
        term: 'Coplanar Lines',
        symbol: String.raw`[\vec{a}_2 - \vec{a}_1 \;\;\vec{b}_1 \;\;\vec{b}_2] = 0`,
        definition:
          'Two lines that lie inside a single common plane; every coplanar pair is either intersecting, parallel, or coincident.',
      },
      {
        term: 'Skew Lines',
        symbol: String.raw`(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) \neq 0`,
        definition:
          'Pairs of non-parallel, non-intersecting 3D lines spanned across separated planes. Impossible in 2D geometry.',
      },
    ],
    formulas: [
      {
        id: '3d-coplanarity-det',
        title: 'Cartesian Scalar Triple Product Coplanarity Criterion',
        latex: String.raw`\begin{vmatrix} x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} = 0`,
        meaning: 'Measures signed parallelepiped volume spanned by $\\vec{a}_2-\\vec{a}_1, \\vec{b}_1, \\vec{b}_2$; zero volume forces all three vectors into a shared plane.',
      },
      {
        id: '3d-coplanar-plane-eq',
        title: 'Equation of Plane Containing Two Coplanar Lines',
        latex: String.raw`\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} = 0 \quad (\text{intersecting}), \qquad (\vec{r}-\vec{a}_1)\cdot\big[(\vec{a}_2-\vec{a}_1)\times\vec{b}\big] = 0 \quad (\text{parallel})`,
        meaning: 'When lines are parallel ($\\vec{b}_1 = \\vec{b}_2$), the standard cross product $\\vec{b}_1 \\times \\vec{b}_2$ vanishes identically, so use $(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}$ as the plane normal!',
      },
    ],
    visualKey: 'coplanar-skew-classifier-lab',
    visualCaption: 'Lift L2 off the shared plane to break intersecting lines into skew lines and watch the determinant.',
    comparisonTables: [
      {
        title: 'Complete 4-Way Line Pair Taxonomy in 3D',
        headers: ['Pair Type', 'Directions b1, b2', 'Scalar Triple Product', 'Coplanar?'],
        rows: [
          { cells: ['Intersecting', 'Not parallel (b1 x b2 != 0)', '0', 'Yes (unique point)'], isLatexCell: [false, false, true, false] },
          { cells: ['Skew', 'Not parallel (b1 x b2 != 0)', 'Non-zero (!= 0)', 'No (0 intersections)'], isLatexCell: [false, false, false, false] },
          { cells: ['Parallel (Distinct)', 'Proportional (b1 x b2 = 0)', '0', 'Yes'], isLatexCell: [false, false, true, false] },
          { cells: ['Coincident', 'Proportional & shared points', '0', 'Yes (all points)'], isLatexCell: [false, false, true, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'Always test parallelism FIRST ($a_1/a_2 = b_1/b_2 = c_1/c_2$). Parallel lines ALWAYS yield determinant $0$ in the coplanarity matrix (their rows are proportional!).',
      'To find the exact intersection point of two lines: equate parametric coordinates $(x_1+a_1\\lambda, y_1+b_1\\lambda, z_1+c_1\\lambda) = (x_2+a_2\\mu, y_2+b_2\\mu, z_2+c_2\\mu)$, solve any 2 equations for $(\\lambda, \\mu)$, and ALWAYS verify in the 3rd equation!',
    ],
    shortcuts: [
      {
        title: '3rd Equation Inconsistency Trap Check',
        technique: 'When checking if two lines intersect, solve the $x$ and $y$ parametric equations for $(\\lambda, \\mu)$ and plug into $z$. Equal $z$ gives intersection; unequal $z$ proves they are skew!',
        latex: String.raw`z_1(\lambda^*) = z_2(\mu^*) \iff \text{Lines Intersect}`,
      },
    ],
    microExamples: [
      {
        prompt: 'Check if lines $\\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z-3}{4}$ and $\\frac{x-2}{3} = \\frac{y-3}{4} = \\frac{z-4}{5}$ are coplanar.',
        steps: [
          'Base points $A_1(1, 2, 3), A_2(2, 3, 4) \\implies \\vec{a}_2 - \\vec{a}_1 = (1, 1, 1)$.',
          'Note that row 1 is $(1, 1, 1)$, row 2 is $(2, 3, 4)$, and row 3 is $(3, 4, 5)$.',
          'Row $3 - $ Row $2 = (1, 1, 1) = $ Row 1 $\\implies \\det = 0$, so the lines are COPLANAR (and since $(2,3,4) \\nparallel (3,4,5)$, they intersect!).',
        ],
        takeaway: 'Checking row linear combinations ($R_3 - R_2 = R_1$) evaluates 3x3 determinants mentally in 2 seconds.',
      },
    ],
    traps: [
      {
        id: 'trap-parallel-det-intersection',
        trap: 'Assuming $\\det[\\vec{a}_2-\\vec{a}_1\\; \\vec{b}_1\\; \\vec{b}_2] = 0$ always implies the lines intersect.',
        whyWrong: 'Two parallel non-intersecting lines are also coplanar, so their determinant is $0$ automatically.',
        correction: 'Intersection requires BOTH $\\det = 0$ AND non-parallel directions ($\\vec{b}_1 \\times \\vec{b}_2 \\neq \\vec{0}$).',
      },
      {
        id: 'trap-verify-third-coord',
        trap: 'Solving only $x$ and $y$ equations for $(\\lambda, \\mu)$ and forgetting to plug into the $z$ coordinate.',
        whyWrong: 'In 3D, skew lines can still cast intersecting shadows onto the XY-plane; only identical $z$ values confirm real 3D intersection.',
        correction: 'Always substitute $(\\lambda^*, \\mu^*)$ back into the 3rd unused component equation.',
      },
    ],
    rapidRecall: [
      'Parallel lines are always coplanar, never skew',
      'Coplanarity det = [a2-a1, b1, b2] = 0',
      'Intersecting <=> det = 0 AND b1 x b2 != 0',
      'Always verify parametric intersection in all 3 coordinates (x, y, z)',
    ],
  },

  // ── Module 08: Shortest Distance Between Lines ───────────────────────────
  {
    id: 'm8-shortest-distance',
    number: 8,
    title: 'Shortest Distance Between Two Lines',
    shortTitle: 'Shortest Distance',
    priority: 'Very High',
    category: '3D Lines',
    estimatedMinutes: 11,
    conceptSnapshot:
      'Every pair of skew lines possesses a unique common perpendicular segment $P^*Q^*$ orthogonal to both $\\vec{b}_1$ and $\\vec{b}_2$ simultaneously. Projecting any connecting bridge vector $\\vec{a}_2 - \\vec{a}_1$ onto $\\vec{b}_1 \\times \\vec{b}_2$ yields the exact shortest distance without optimization.',
    definitions: [
      {
        term: 'Common Perpendicular Direction',
        symbol: String.raw`\hat{n} = \frac{\vec{b}_1 \times \vec{b}_2}{\|\vec{b}_1 \times \vec{b}_2\|}`,
        definition:
          'Unit vector orthogonal to both line directions $\\vec{b}_1$ and $\\vec{b}_2$, along which the minimum-length bridge $P^*Q^*$ sits.',
      },
      {
        term: 'Shortest Skew Distance',
        symbol: String.raw`d_{\text{skew}} = \left|(\vec{a}_2 - \vec{a}_1) \cdot \hat{n}\right|`,
        definition:
          'Orthogonal scalar projection of displacement $(\\vec{a}_2 - \\vec{a}_1)$ onto the common perpendicular unit normal.',
      },
    ],
    formulas: [
      {
        id: '3d-skew-dist-vector',
        title: 'Shortest Distance Between Skew Lines (Vector Form)',
        latex: String.raw`d = \frac{\left|(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)\right|}{\|\vec{b}_1 \times \vec{b}_2\|}`,
        condition: String.raw`\vec{b}_1 \times \vec{b}_2 \neq \vec{0}`,
        meaning: 'Numerator equals parallelepiped volume; dividing by base parallelogram area $|\\vec{b}_1 \\times \\vec{b}_2|$ yields perpendicular altitude $d$.',
        commonMistake: 'Applying this formula when $\\vec{b}_1 \\parallel \\vec{b}_2$, which divides $0/0$!',
      },
      {
        id: '3d-skew-dist-cartesian',
        title: 'Shortest Distance Between Skew Lines (Cartesian Form)',
        latex: String.raw`d = \frac{\left|\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix}\right|}{\sqrt{(b_1c_2-b_2c_1)^2 + (c_1a_2-c_2a_1)^2 + (a_1b_2-a_2b_1)^2}}`,
        meaning: 'Direct determinant evaluation divided by the magnitude of the $2 \\times 2$ minors cross product.',
      },
      {
        id: '3d-parallel-dist-lines',
        title: 'Distance Between Parallel Lines (Mandatory Separate Formula)',
        latex: String.raw`d_{\parallel} = \frac{\|(\vec{a}_2 - \vec{a}_1) \times \vec{b}\|}{\|\vec{b}\|}`,
        condition: String.raw`\vec{b}_1 = \vec{b}_2 = \vec{b}`,
        meaning: 'Uses cross product area divided by base length $\\|\\vec{b}\\|$ whenever directions are proportional.',
      },
    ],
    visualKey: 'skew-parallel-distance-lab',
    visualCaption: 'Test skew vs. parallel formulas and drag test chord PQ to confirm |PQ| >= d_min.',
    propertiesAndPatterns: [
      'Always check if $\\vec{b}_1 \\parallel \\vec{b}_2$ FIRST before computing shortest distance — this instantly tells you whether to use $d_{\\parallel}$ or $d_{\\text{skew}}$.',
      'To find the actual EQUATION or endpoints $(P^*, Q^*)$ of the line of shortest distance: write $P(\\lambda) \\in L_1, Q(\\mu) \\in L_2$ and enforce BOTH $\\overrightarrow{PQ} \\cdot \\vec{b}_1 = 0$ and $\\overrightarrow{PQ} \\cdot \\vec{b}_2 = 0$.',
      'Distance from a single external point $Q(\\vec{p})$ to line $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$ uses the exact same parallel-line cross formula: $d = \\frac{\\|(\\vec{p}-\\vec{a})\\times\\vec{b}\\|}{\\|\\vec{b}\\|}$.',
    ],
    shortcuts: [
      {
        title: 'Dual Check: Zero Cross Product Trigger',
        technique: 'Whenever $\\vec{b}_1$ and $\\vec{b}_2$ are proportional (even with flipped signs like $(1, -2, 3)$ and $(-2, 4, -6)$), skip $\\vec{b}_1 \\times \\vec{b}_2$ immediately and evaluate $|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}_1| / |\\vec{b}_1|$.',
        latex: String.raw`\vec{b}_2 = k\vec{b}_1 \implies \text{Use } \frac{\|(\vec{a}_2-\vec{a}_1)\times\vec{b}_1\|}{\|\vec{b}_1\|}`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the shortest distance between $\\vec{r} = (1, 2, 1) + \\lambda(1, -1, 1)$ and $\\vec{r} = (2, -1, -1) + \\mu(2, 1, 2)$.',
        steps: [
          'Verify directions: $(1, -1, 1)$ and $(2, 1, 2)$ are NOT proportional $\\implies$ use skew formula.',
          'Bridge $\\vec{a}_2 - \\vec{a}_1 = (1, -3, -2)$; cross $\\vec{b}_1 \\times \\vec{b}_2 = (-3, 0, 3)$ with norm $3\\sqrt{2}$.',
          'Dot product $|(1,-3,-2) \\cdot (-3, 0, 3)| = |-3 - 6| = 9$, so $d = \\frac{9}{3\\sqrt{2}} = \\frac{3\\sqrt{2}}{2}$.',
        ],
        takeaway: 'Simplifying common scalar factors of $\\vec{b}_1 \\times \\vec{b}_2$ first makes the dot product trivial and error-free.',
      },
    ],
    traps: [
      {
        id: 'trap-parallel-0-over-0',
        trap: 'Plugging parallel lines into the skew distance formula and concluding $d = 0$ because the numerator vanishes.',
        whyWrong: 'Both numerator AND denominator are zero ($0/0$), which is indeterminate — parallel lines can be arbitrarily far apart!',
        correction: 'Always inspect $\\vec{b}_1$ vs $\\vec{b}_2$ for proportionality BEFORE picking the distance formula.',
      },
      {
        id: 'trap-dot-instead-cross-parallel',
        trap: 'Using dot product instead of cross product in $d_{\\parallel}$.',
        whyWrong: '$|(\\vec{a}_2-\\vec{a}_1)\\cdot\\vec{b}|/\\|\\vec{b}\\|$ gives the tangential projection ALONG the line, whereas cross product gives $\\sin\\theta$ = perpendicular separation!',
        correction: 'Parallel line / point-to-line separation uses CROSS product $\\|(\\vec{p}-\\vec{a})\\times\\vec{b}\\|/\\|\\vec{b}\\|$.',
      },
    ],
    rapidRecall: [
      'Check if b1 || b2 BEFORE choosing distance formula!',
      'Skew d = |(a2 - a1) . (b1 x b2)| / |b1 x b2|',
      'Parallel d = |(a2 - a1) x b| / |b| (uses CROSS product!)',
      'Endpoints P*, Q* solve PQ . b1 = 0 and PQ . b2 = 0',
    ],
  },

  // ── Module 09: Equations of a Plane ──────────────────────────────────────
  {
    id: 'm9-plane-equations',
    number: 9,
    title: 'Vector and Cartesian Equations of a Plane',
    shortTitle: 'Plane Equations',
    priority: 'Very High',
    category: 'Planes & Metrics',
    estimatedMinutes: 11,
    conceptSnapshot:
      'A plane in $\\mathbb{R}^3$ is completely determined by ONE fixed normal vector $\\vec{n}$ perpendicular to the entire flat sheet, combined with either its perpendicular distance $d \\ge 0$ from the origin ($\\vec{r} \\cdot \\hat{n} = d$) or an anchor point $\\vec{a}$ ($(\\vec{r} - \\vec{a}) \\cdot \\vec{n} = 0$).',
    definitions: [
      {
        term: 'Normal Vector of a Plane',
        symbol: String.raw`\vec{n} = A\hat{i} + B\hat{j} + C\hat{k}`,
        definition:
          'Any non-zero vector orthogonal to every vector lying inside the plane. Its components give the coefficients of $x, y, z$ in $Ax + By + Cz + D = 0$.',
      },
      {
        term: 'Normal Form (Unit Normal)',
        symbol: String.raw`\vec{r} \cdot \hat{n} = d \quad (d \ge 0)`,
        definition:
          'Requires strictly UNIT normal $\\hat{n} = (l, m, n)$ ($l^2+m^2+n^2=1$) and non-negative perpendicular origin distance $d \\ge 0$.',
      },
    ],
    formulas: [
      {
        id: '3d-plane-normal-form',
        title: 'Normal Form (Vector & Cartesian)',
        latex: String.raw`\vec{r} \cdot \hat{n} = d \quad \Longleftrightarrow \quad lx + my + nz = d \qquad (l^2+m^2+n^2=1,\; d \ge 0)`,
        condition: String.raw`\|\hat{n}\| = 1, \; d \ge 0`,
        commonMistake: 'Mistaking any $\\vec{r} \\cdot \\vec{n} = q$ for Normal Form when $\\|\\vec{n}\\| \\neq 1$ or $q < 0$!',
      },
      {
        id: '3d-plane-point-normal',
        title: 'Point-Normal Form',
        latex: String.raw`(\vec{r} - \vec{a}) \cdot \vec{n} = 0 \quad \Longleftrightarrow \quad A(x - x_1) + B(y - y_1) + C(z - z_1) = 0`,
        meaning: 'Forces chord $\\vec{r} - \\vec{a}$ lying in the plane to be perpendicular to normal $\\vec{n}$.',
      },
      {
        id: '3d-plane-three-points',
        title: 'Plane Through Three Non-Collinear Points',
        latex: String.raw`(\vec{r}-\vec{a})\cdot\big[(\vec{b}-\vec{a})\times(\vec{c}-\vec{a})\big] = 0 \;\Longleftrightarrow\; \begin{vmatrix} x-x_1 & y-y_1 & z-z_1 \\ x_2-x_1 & y_2-y_1 & z_2-z_1 \\ x_3-x_1 & y_3-y_1 & z_3-z_1 \end{vmatrix} = 0`,
        condition: String.raw`(\vec{b}-\vec{a})\times(\vec{c}-\vec{a}) \neq \vec{0}`,
        meaning: 'Cross product of two spanning chords supplies the exact orthogonal normal vector.',
      },
    ],
    visualKey: 'plane-construction-3d-lab',
    visualCaption: 'Switch between Normal Form, Point-Normal Form, and Three Non-Collinear Points builder.',
    propertiesAndPatterns: [
      'Warning on $\\vec{r} \\cdot \\vec{n} = q$: the RHS $q$ equals perpendicular distance from the origin ONLY after dividing both sides by $\\|\\vec{n}\\|$ and ensuring RHS $\\ge 0$!',
      'Four points $(x_i, y_i, z_i)$ are COPLANAR iff the fourth point satisfies the 3-point plane equation formed by the other three.',
      'Plane containing point $\\vec{a}$ and parallel to two vectors $\\vec{b}, \\vec{c}$ simply takes $\\vec{n} = \\vec{b} \\times \\vec{c}$ and applies Point-Normal form.',
    ],
    shortcuts: [
      {
        title: 'Instant Origin-Normal Foot Formula',
        technique: 'If Normal Form is $lx + my + nz = d$, the foot of the perpendicular dropped from the origin to the plane is literally $(ld, md, nd)$!',
        latex: String.raw`\text{Foot from Origin} = (ld,\; md,\; nd) = d\hat{n}`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the unit normal DCs and distance from the origin for $\\vec{r} \\cdot (6\\hat{i} - 3\\hat{j} - 2\\hat{k}) + 1 = 0$.',
        steps: [
          'Move constant to RHS and ensure it is POSITIVE: $\\vec{r} \\cdot (-6\\hat{i} + 3\\hat{j} + 2\\hat{k}) = +1$.',
          'Compute norm of normal vector: $\\sqrt{(-6)^2 + 3^2 + 2^2} = \\sqrt{36 + 9 + 4} = 7$.',
          'Divide through by $+7$: $\\vec{r} \\cdot (-\\frac{6}{7}\\hat{i} + \\frac{3}{7}\\hat{j} + \\frac{2}{7}\\hat{k}) = \\frac{1}{7}$.',
        ],
        takeaway: 'Notice how keeping RHS $+1$ flipped every sign of $(6, -3, -2)$ to $(-6/7, +3/7, +2/7)$! Always make RHS positive before reading outward DCs.',
      },
    ],
    traps: [
      {
        id: 'trap-unnormalized-rhs-plane',
        trap: 'Reading distance from origin as $q = 5$ directly from $2x + 3y - z = 5$.',
        whyWrong: 'Normal vector $(2, 3, -1)$ has length $\\sqrt{14} \\neq 1$.',
        correction: 'Divide by $\\|\\vec{n}\\| = \\sqrt{14}$: actual distance from origin is $d = 5/\\sqrt{14}$.',
      },
      {
        id: 'trap-negative-normal-rhs',
        trap: 'Reporting negative distance $d = -1$ or unflipped DCs when equation is $\\vec{r} \\cdot \\vec{n} = -1$.',
        whyWrong: 'Normal form distance $d$ is strictly non-negative ($d \\ge 0$), pointing from origin INTO the plane.',
        correction: 'Multiply both sides by $-1$ first to make RHS positive, then normalize.',
      },
    ],
    rapidRecall: [
      'Normal form r . nhat = d requires |nhat| = 1 AND d >= 0',
      'Foot of perpendicular from origin to lx+my+nz=d is (ld, md, nd)',
      'Coefficients (A, B, C) of Ax+By+Cz+D=0 are the normal DRs',
      '3 points determinant = 0 gives unique plane iff non-collinear',
    ],
  },

  // ── Module 10: Plane Forms & Pencil ──────────────────────────────────────
  {
    id: 'm10-plane-forms',
    number: 10,
    title: 'Various Forms and Properties of Plane Equations',
    shortTitle: 'Plane Forms',
    priority: 'Very High',
    category: 'Planes & Metrics',
    estimatedMinutes: 10,
    conceptSnapshot:
      'Every first-degree equation $Ax+By+Cz+D=0$ defines a plane. Converting to Intercept Form reveals tetrahedral volumes and axis-triangle centroids, missing coordinates indicate axis-parallelism, and linear combinations $P_1 + \\lambda P_2 = 0$ generate the entire pencil of planes through an intersection line.',
    definitions: [
      {
        term: 'Intercept Form',
        symbol: String.raw`\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1`,
        definition:
          'Describes a plane cutting X, Y, Z axes at $(a,0,0), (0,b,0), (0,0,c)$ respectively ($a, b, c \\neq 0$).',
        condition: String.raw`a, b, c \neq 0`,
      },
      {
        term: 'Pencil (Family) of Planes',
        symbol: String.raw`P_1 + \lambda P_2 = 0`,
        definition:
          'All planes containing the intersection line of two non-parallel planes $P_1 = 0$ and $P_2 = 0$ (all except $P_2$ itself).',
      },
    ],
    formulas: [
      {
        id: '3d-plane-intercept-props',
        title: 'Intercepts, Centroid & Tetrahedron Volume',
        latex: String.raw`G_{\triangle ABC} = \left(\frac{a}{3}, \frac{b}{3}, \frac{c}{3}\right), \qquad V_{OABC} = \frac{|abc|}{6}, \qquad \frac{1}{p^2} = \frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}`,
        meaning: 'Notice the reciprocal-square identity: $\\frac{1}{p^2} = \\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2}$ links origin distance $p$ directly to the intercepts!',
      },
      {
        id: '3d-plane-pencil-vector',
        title: 'Vector Pencil Through Plane Intersection',
        latex: String.raw`\vec{r} \cdot (\vec{n}_1 + \lambda \vec{n}_2) = d_1 + \lambda d_2 \qquad (\lambda \in \mathbb{R})`,
        meaning: 'Solve for $\\lambda$ using an extra point condition, or orthogonality $\\vec{n}_{\\text{new}} \\cdot \\vec{n}_3 = 0$, or parallel condition.',
      },
    ],
    visualKey: 'plane-forms-pencil-lab',
    visualCaption: 'Explore intercept triangle & volume, general->normal reduction, and rotating P1 + lambda P2 = 0.',
    comparisonTables: [
      {
        title: 'Reading Missing Variables in Ax + By + Cz + D = 0',
        headers: ['Equation Form', 'Zero Component of Normal', 'Geometric Orientation'],
        rows: [
          { cells: ['Ax + By + D = 0 (no z)', 'C = 0 (n perp Z-axis)', 'Parallel to Z-axis / Perp to XY-plane'], isLatexCell: [true, false, false] },
          { cells: ['Ax + Cz + D = 0 (no y)', 'B = 0 (n perp Y-axis)', 'Parallel to Y-axis / Perp to XZ-plane'], isLatexCell: [true, false, false] },
          { cells: ['Ax + By + Cz = 0 (D = 0)', 'D = 0', 'Passes through Origin O(0,0,0)'], isLatexCell: [true, false, false] },
          { cells: ['Ax + D = 0 (no y, z)', 'B = C = 0', 'Parallel to YZ-plane (x = -D/A)'], isLatexCell: [true, false, false] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'A classic IISER locus problem: a plane at fixed distance $p$ from the origin cuts axes at $A, B, C$; its centroid $(x,y,z) = (a/3,b/3,c/3) \\implies a=3x, b=3y, c=3z \\implies \\frac{1}{x^2} + \\frac{1}{y^2} + \\frac{1}{z^2} = \\frac{9}{p^2}$.',
      'Parallel plane shortcut: any plane parallel to $Ax+By+Cz+D=0$ has identical $(A,B,C)$ and differs only in constant $k$: $Ax+By+Cz+k=0$.',
    ],
    shortcuts: [
      {
        title: 'Centroid Locus Inverse-Squares Trick',
        technique: 'Since origin distance $p$ gives $1/a^2 + 1/b^2 + 1/c^2 = 1/p^2$, substituting triangle centroid $a = 3x, b = 3y, c = 3z$ instantly produces $1/x^2 + 1/y^2 + 1/z^2 = 9/p^2$.',
        latex: String.raw`\frac{1}{x^2} + \frac{1}{y^2} + \frac{1}{z^2} = \frac{9}{p^2}`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the plane through the intersection of $x+y+z=1$ and $2x+3y+4z=5$ perpendicular to $x-y+z=0$.',
        steps: [
          'Write pencil equation: $(x+y+z-1) + \\lambda(2x+3y+4z-5) = 0$.',
          'Group normal vector: $\\vec{n} = (1+2\\lambda,\\; 1+3\\lambda,\\; 1+4\\lambda)$.',
          'Orthogonal to $(1, -1, 1)$ gives $(1+2\\lambda) - (1+3\\lambda) + (1+4\\lambda) = 0 \\implies 3\\lambda + 1 = 0 \\implies \\lambda = -1/3$.',
          'Multiply pencil by $3$ and plug $\\lambda = -1/3$: $3(x+y+z-1) - (2x+3y+4z-5) = 0 \\implies x - z + 2 = 0$.',
        ],
        takeaway: 'Never convert planes to vector cross-product intersections for pencil problems; always jump straight to $P_1 + \\lambda P_2 = 0$.',
      },
    ],
    traps: [
      {
        id: 'trap-missing-var-plane',
        trap: 'Saying $2x + 3y - 6 = 0$ is a 2D line in 3D space or perpendicular to the Z-axis.',
        whyWrong: 'If $z$ is missing, $z$ can be ANYTHING, forming an infinite vertical wall parallel to the Z-axis (perpendicular to XY-plane!).',
        correction: 'Missing variable in $Ax+By+Cz+D=0$ always means the plane is PARALLEL to that missing axis.',
      },
      {
        id: 'trap-pencil-minus-d',
        trap: 'Forming $P_1 + \\lambda P_2 = 0$ when $P_1$ has constant on RHS ($=d_1$) and $P_2$ on LHS ($+D_2=0$) without moving both to $=0$ first.',
        whyWrong: 'Mixing constant signs shifts the plane off the intersection line!',
        correction: 'Always rewrite both planes in standard homogeneous form $(\\dots = 0)$ before writing $P_1 + \\lambda P_2 = 0$.',
      },
    ],
    rapidRecall: [
      'Intercept form x/a + y/b + z/c = 1 => Tetrahedron vol = |abc|/6',
      '1/p^2 = 1/a^2 + 1/b^2 + 1/c^2 relates origin distance to intercepts',
      'Missing z in plane eq => plane is parallel to Z-axis',
      'Rewrite both planes as ...=0 before using P1 + λP2 = 0',
    ],
  },

  // ── Module 11: Angle Between Planes & Line-Plane Angle ───────────────────
  {
    id: 'm11-angle-planes',
    number: 11,
    title: 'Angle Between Two Planes & Line–Plane Angle',
    shortTitle: 'Angle of Planes',
    priority: 'Very High',
    category: 'Planes & Metrics',
    estimatedMinutes: 10,
    conceptSnapshot:
      'Same-type geometries (line–line or plane–plane) measure angles using COSINE of their characteristic vectors. Mixed geometry (line–plane) compares line direction $\\vec{b}$ with plane NORMAL $\\vec{n}$, switching COSINE cleanly to SINE ($\\sin\\phi$) and flipping parallel vs. perpendicular rules!',
    definitions: [
      {
        term: 'Dihedral Angle Between Two Planes',
        symbol: String.raw`\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{\|\vec{n}_1\| \|\vec{n}_2\|}`,
        definition:
          'Acute angle between planes equals the acute angle between their normal vectors $\\vec{n}_1$ and $\\vec{n}_2$.',
      },
      {
        term: 'Angle Between Line and Plane',
        symbol: String.raw`\sin\phi = \frac{|\vec{b} \cdot \vec{n}|}{\|\vec{b}\| \|\vec{n}\|}`,
        definition:
          'Complement of the angle between line direction $\\vec{b}$ and plane normal $\\vec{n}$, using $\\sin\\phi$ instead of $\\cos\\phi$.',
      },
    ],
    formulas: [
      {
        id: '3d-angle-planes-cartesian',
        title: 'Cartesian Dihedral Angle Between Two Planes',
        latex: String.raw`\cos\theta = \frac{|A_1A_2 + B_1B_2 + C_1C_2|}{\sqrt{A_1^2+B_1^2+C_1^2}\sqrt{A_2^2+B_2^2+C_2^2}}`,
        meaning: 'Two planes are perpendicular iff $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$; parallel iff $A_1/A_2 = B_1/B_2 = C_1/C_2$.',
      },
      {
        id: '3d-line-in-plane-cond',
        title: 'Conditions for a Line Lying Inside a Plane',
        latex: String.raw`L \subseteq \Pi \iff \vec{b} \cdot \vec{n} = 0 \;\;\text{AND}\;\; A x_1 + B y_1 + C z_1 + D = 0`,
        meaning: 'Zero dot product proves line is PARALLEL to plane; plugging base point $(x_1, y_1, z_1)$ proves it actually lies INSIDE rather than floating above!',
      },
    ],
    visualKey: 'dihedral-line-plane-angle-lab',
    visualCaption: 'Rotate plane normals n1, n2 and toggle the Line-to-Plane comparison to see sin vs cos.',
    comparisonTables: [
      {
        title: 'Critical Comparison: Plane–Plane vs. Line–Plane Rules',
        headers: ['Relationship / Metric', 'Plane 1 (n1) vs Plane 2 (n2)', 'Line (b) vs Plane (n) — OPPOSITE RULE!'],
        rows: [
          { cells: ['Acute Angle Formula', '\\cos\\theta = |\\vec{n}_1\\cdot\\vec{n}_2| / (\\|\\vec{n}_1\\|\\|\\vec{n}_2\\|)', '\\sin\\phi = |\\vec{b}\\cdot\\vec{n}| / (\\|\\vec{b}\\|\\|\\vec{n}\\|)'], isLatexCell: [false, true, true] },
          { cells: ['Parallel Condition', '\\frac{A_1}{A_2} = \\frac{B_1}{B_2} = \\frac{C_1}{C_2}', 'A a + B b + C c = 0 \\;(\\vec{b}\\cdot\\vec{n}=0)'], isLatexCell: [false, true, true] },
          { cells: ['Perpendicular Condition', 'A_1A_2 + B_1B_2 + C_1C_2 = 0', '\\frac{a}{A} = \\frac{b}{B} = \\frac{c}{C} \\;(\\vec{b} \\parallel \\vec{n})'], isLatexCell: [false, true, true] },
        ],
      },
    ],
    propertiesAndPatterns: [
      'A line is PARALLEL to a plane iff the line is PERPENDICULAR to the plane normal ($\\vec{b} \\cdot \\vec{n} = 0$).',
      'A line is PERPENDICULAR to a plane iff the line is PARALLEL to the plane normal ($a/A = b/B = c/C$).',
      'Plane containing two intersecting lines or a point + one line uses $\\vec{n} = \\vec{b} \\times \\vec{n}_2$ when perpendicular to another plane.',
    ],
    shortcuts: [
      {
        title: 'Same vs. Opposite Entity Rule',
        technique: 'Same type (Line–Line, Plane–Plane): same rules (dot=0 means perp, prop means parallel, uses $\\cos$). Different type (Line–Plane): everything flips (dot=0 means parallel, prop means perp, uses $\\sin$)!',
        latex: String.raw`\text{Line} \parallel \text{Plane} \iff \vec{b} \perp \vec{n} \iff \vec{b} \cdot \vec{n} = 0`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the angle between the line $\\frac{x+1}{2} = \\frac{y}{3} = \\frac{z-3}{6}$ and the plane $10x + 2y - 11z = 3$.',
        steps: [
          'Extract line direction $\\vec{b} = (2, 3, 6)$ ($|\\vec{b}| = \\sqrt{4+9+36} = 7$) and plane normal $\\vec{n} = (10, 2, -11)$ ($|\\vec{n}| = \\sqrt{100+4+121} = 15$).',
          'Use $\\sin\\phi$ (NOT $\\cos\\phi$!): $\\sin\\phi = \\frac{|2(10) + 3(2) + 6(-11)|}{7 \\times 15} = \\frac{|20 + 6 - 66|}{105} = \\frac{40}{105} = \\frac{8}{21}$.',
          'Thus $\\phi = \\sin^{-1}\\left(\\frac{8}{21}\\right)$.',
        ],
        takeaway: 'Writing $\\cos^{-1}(8/21)$ instead of $\\sin^{-1}(8/21)$ is the #1 exam trap in Line–Plane angle questions!',
      },
    ],
    traps: [
      {
        id: 'trap-sin-vs-cos-line-plane',
        trap: 'Using $\\cos\\phi = \\frac{|\\vec{b} \\cdot \\vec{n}|}{|\\vec{b}||\\vec{n}|}$ for the angle between a line and a plane.',
        whyWrong: '$|\\vec{b}\\cdot\\vec{n}|/(|\\vec{b}||\\vec{n}|)$ computes cosine of angle to the NORMAL vector $\\vec{n}$, which is $\\cos(90^\\circ - \\phi) = \\sin\\phi$ relative to the plane surface.',
        correction: 'Always use $\\sin\\phi$ when computing the angle between a line and a plane.',
        latex: String.raw`\sin\phi = \frac{|\vec{b}\cdot\vec{n}|}{\|\vec{b}\|\|\vec{n}\|}, \quad \text{NOT } \cos\phi!`,
      },
      {
        id: 'trap-line-parallel-vs-inside',
        trap: 'Concluding a line lies IN a plane purely because $\\vec{b} \\cdot \\vec{n} = 0$.',
        whyWrong: '$\\vec{b} \\cdot \\vec{n} = 0$ also holds when the line floats strictly parallel outside the plane.',
        correction: 'Also substitute the line base point $(x_1, y_1, z_1)$ into the plane equation to verify $=0$.',
      },
    ],
    rapidRecall: [
      'Plane-Plane angle uses cos theta; Line-Plane angle uses sin phi!',
      'Line parallel to Plane <=> b . n = 0',
      'Line perpendicular to Plane <=> a/A = b/B = c/C',
      'Line lies inside Plane <=> b . n = 0 AND base point satisfies plane',
    ],
  },

  // ── Module 12: Distance of Point from Plane, Foot & Mirror Image ─────────
  {
    id: 'm12-point-plane-distance',
    number: 12,
    title: 'Distance of a Point from a Plane',
    shortTitle: 'Point-Plane Dist',
    priority: 'Very High',
    category: 'Planes & Metrics',
    estimatedMinutes: 11,
    conceptSnapshot:
      'Stepping along the plane normal $\\vec{n} = (A, B, C)$ unifies four essential exam problems into one multiplier $t = (Ax_0+By_0+Cz_0+D)/(A^2+B^2+C^2)$: perpendicular distance ($|t|\\|\\vec{n}\\|$), foot of perpendicular ($-1t$), mirror reflection image ($-2t$), and parallel-plane separation.',
    definitions: [
      {
        term: 'Foot of Perpendicular H',
        symbol: String.raw`H = P - t\vec{n}`,
        definition:
          'Closest point on plane $Ax+By+Cz+D=0$ to $P(x_0, y_0, z_0)$, lying directly along normal vector $(A, B, C)$.',
      },
      {
        term: 'Mirror Reflection Image P\'',
        symbol: String.raw`P' = P - 2t\vec{n}`,
        definition:
          'Symmetric point across the plane such that $H$ is the midpoint of $PP\'$.',
      },
      {
        term: 'Relative Position Sign Test',
        symbol: String.raw`S(P) = Ax_0 + By_0 + Cz_0 + D`,
        definition:
          'Two points lie on the SAME side of the plane iff $S(P_1) \\cdot S(P_2) > 0$, and on OPPOSITE sides iff $S(P_1) \\cdot S(P_2) < 0$.',
      },
    ],
    formulas: [
      {
        id: '3d-point-plane-distance',
        title: 'Perpendicular Distance of Point from Plane',
        latex: String.raw`d = \frac{|Ax_0 + By_0 + Cz_0 + D|}{\sqrt{A^2 + B^2 + C^2}} \qquad \left(\text{Vector: } d = \frac{|\vec{a}\cdot\vec{n} - d_0|}{\|\vec{n}\|}\right)`,
        condition: String.raw`A^2 + B^2 + C^2 > 0`,
        meaning: 'Notice $P(0,0,0)$ reduces immediately to $|D|/\\sqrt{A^2+B^2+C^2}$.',
      },
      {
        id: '3d-foot-image-unified',
        title: 'Unified Foot H (-1) & Mirror Image P\' (-2) Equations',
        latex: String.raw`\frac{x - x_0}{A} = \frac{y - y_0}{B} = \frac{z - z_0}{C} = -m \cdot \frac{Ax_0 + By_0 + Cz_0 + D}{A^2 + B^2 + C^2} \quad \begin{cases} m=1: \text{ Foot } H \\ m=2: \text{ Image } P' \end{cases}`,
        meaning: 'Memorizing one formula with $m=1$ (Foot) and $m=2$ (Image) eliminates solving parametric line-plane substitutions manually.',
      },
      {
        id: '3d-parallel-planes-dist',
        title: 'Distance Between Two Parallel Planes',
        latex: String.raw`d_{\parallel} = \frac{|D_1 - D_2|}{\sqrt{A^2 + B^2 + C^2}}`,
        condition: String.raw`\text{Both planes MUST have identical } (A, B, C)`,
        commonMistake: 'Applying $|D_1 - D_2|/\\sqrt{\\dots}$ BEFORE scaling coefficients $(A,B,C)$ to match identically!',
      },
      {
        id: '3d-angle-bisector-planes',
        title: 'Planes Bisecting Angle Between Two Planes',
        latex: String.raw`\frac{A_1x+B_1y+C_1z+D_1}{\sqrt{A_1^2+B_1^2+C_1^2}} = \pm \frac{A_2x+B_2y+C_2z+D_2}{\sqrt{A_2^2+B_2^2+C_2^2}}`,
        meaning: 'Write with $D_1, D_2 > 0$: then $+$ gives the bisector of the region containing the ORIGIN; check $A_1A_2+B_1B_2+C_1C_2$ sign for acute vs. obtuse bisector.',
      },
    ],
    visualKey: 'point-plane-foot-image-lab',
    visualCaption: 'Move P(x0,y0,z0) to inspect live Foot H, Mirror Image P\', signed side, and parallel-plane separation.',
    propertiesAndPatterns: [
      'Origin bisector rule: rewrite $A_1x+B_1y+C_1z+D_1=0$ and $A_2x+B_2y+C_2z+D_2=0$ with $D_1, D_2 > 0$. If $A_1A_2+B_1B_2+C_1C_2 > 0$, then $+$ gives the OBTUSE angle bisector and $-$ gives the ACUTE angle bisector!',
      'Always verify your computed Foot $H$ by plugging $H$ back into $Ax + By + Cz + D = 0$ — it MUST evaluate strictly to $0$!',
    ],
    shortcuts: [
      {
        title: 'Foot-to-Image Midpoint Doubling',
        technique: 'If you already know Foot $H$ (for example from $\\lambda$), never rerun the $-2$ formula: simply compute Image $P\' = 2H - P$!',
        latex: String.raw`P' = 2H - P`,
      },
    ],
    microExamples: [
      {
        prompt: 'Find the distance between the parallel planes $2x - y + 2z + 3 = 0$ and $4x - 2y + 4z + 5 = 0$.',
        steps: [
          'STOP: coefficients $(2, -1, 2)$ and $(4, -2, 4)$ do NOT match yet!',
          'Divide the second plane by $2$ (or multiply the first by $2$): $2x - y + 2z + 5/2 = 0$.',
          'Now $(A, B, C) = (2, -1, 2)$ match ($|\\vec{n}| = \\sqrt{4+1+4} = 3$): $d = \\frac{|3 - 5/2|}{3} = \\frac{1/2}{3} = \\frac{1}{6}$.',
        ],
        takeaway: 'Matching $(A, B, C)$ first prevents the classic wrong answer $|3 - 5|/\\sqrt{4+1+4} = 2/3$.',
      },
    ],
    traps: [
      {
        id: 'trap-parallel-plane-coeffs',
        trap: 'Subtracting $|D_1 - D_2|$ without scaling $(A, B, C)$ to be identical first.',
        whyWrong: 'Scaling the entire plane equation $k(Ax+By+Cz+D) = 0$ multiplies $D$ by $k$ without moving the plane geometrically.',
        correction: 'Divide or multiply one plane so $(A, B, C)$ match identically before taking $|D_1 - D_2|$.',
      },
      {
        id: 'trap-foot-vs-image-factor',
        trap: 'Swapping multiplier $-1$ and $-2$ between Foot $H$ and Mirror Image $P\'$.',
        whyWrong: 'Distance to Foot is $1 \\cdot d$ ($-1$), while Mirror Image is on the opposite side at twice the displacement ($-2$).',
        correction: 'Use $-1$ for Foot $H$, $-2$ for Image $P\'$, and always double check that $(P+P\')/2$ satisfies the plane equation.',
      },
    ],
    rapidRecall: [
      'd(P, Plane) = |Ax0 + By0 + Cz0 + D| / sqrt(A^2 + B^2 + C^2)',
      'Foot H uses multiplier -1; Mirror Image P\' uses multiplier -2',
      'Always verify Image satisfies (P + P\')/2 lies on the plane',
      'Match (A, B, C) coefficients BEFORE using |D1 - D2| / |n|!',
    ],
  },
];
