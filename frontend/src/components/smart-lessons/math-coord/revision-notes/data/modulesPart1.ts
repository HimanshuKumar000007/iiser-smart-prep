import { RevisionModuleData } from '../types';

export const MODULES_PART_1: RevisionModuleData[] = [
  // ── Module 01: Cartesian coordinate system ──────────────────────────────
  {
    id: 'coord-mod-01',
    number: 1,
    title: 'Cartesian Coordinate System & Foundations',
    shortTitle: 'Cartesian System',
    priority: 'High',
    category: 'Foundations',
    estimatedMinutes: 12,
    conceptSnapshot:
      'The Cartesian plane divides 2D space into 4 quadrants via perpendicular axes intersecting at origin O(0,0). Every point is uniquely given by an ordered pair (x, y). Fundamental analytic formulas include the Pythagorean distance formula, section formula for internal and external division, midpoint, centroid, and the determinant formula for triangle area.',
    definitions: [
      {
        term: 'Cartesian Coordinate Plane',
        symbol: '\\mathbb{R}^2',
        definition:
          'A plane defined by two mutually perpendicular directed lines (x-axis and y-axis) intersecting at origin (0, 0), establishing a bijection between points and ordered pairs (x, y).',
      },
      {
        term: 'Abscissa and Ordinate',
        symbol: 'x, y',
        definition:
          'The abscissa x is the perpendicular directed distance from the y-axis; the ordinate y is the perpendicular directed distance from the x-axis.',
      },
      {
        term: 'Section Ratio (m : n)',
        symbol: 'm:n',
        definition:
          'A ratio dividing a directed segment AB. Internal division means the point lies between A and B (positive ratio m/n > 0); external division means the point lies on the line extension outside segment AB (treated as negative ratio -n).',
        condition: 'm + n \\neq 0',
      },
      {
        term: 'Collinearity of Points',
        definition:
          'Three points A, B, C are collinear if and only if they lie on a single straight line, which occurs if and only if the area of triangle ABC is zero, or slope(AB) = slope(BC).',
      },
    ],
    formulas: [
      {
        id: 'dist-2d',
        title: 'Distance Formula',
        latex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
        meaning: 'Euclidean distance between points P_1(x_1, y_1) and P_2(x_2, y_2).',
        commonMistake: 'Forgetting to square the differences or misapplying signs with negative coordinates.',
      },
      {
        id: 'section-formula',
        title: 'Section Formula (Internal & External)',
        latex: 'P = \\left( \\frac{m x_2 \\pm n x_1}{m \\pm n}, \\; \\frac{m y_2 \\pm n y_1}{m \\pm n} \\right)',
        condition: 'm \\pm n \\neq 0; \\; + \\text{ for internal, } - \\text{ for external}',
        meaning: 'Divides line segment AB in ratio m:n.',
        commonMistake: 'Cross-multiplying incorrectly: m multiplies point B(x_2, y_2), n multiplies point A(x_1, y_1).',
      },
      {
        id: 'midpoint-formula',
        title: 'Midpoint Formula',
        latex: 'M = \\left( \\frac{x_1 + x_2}{2}, \\; \\frac{y_1 + y_2}{2} \\right)',
        meaning: 'Special case of section formula with m : n = 1 : 1.',
      },
      {
        id: 'triangle-area-det',
        title: 'Area of Triangle (Determinant Form)',
        latex: '\\Delta = \\frac{1}{2} \\left| \\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} \\right| = \\frac{1}{2} |x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|',
        meaning: 'Area is always non-negative. Zero area implies collinearity.',
        commonMistake: 'Omitting the absolute value when determinant evaluates to a negative number.',
      },
      {
        id: 'centroid-formula',
        title: 'Centroid of Triangle',
        latex: 'G = \\left( \\frac{x_1 + x_2 + x_3}{3}, \\; \\frac{y_1 + y_2 + y_3}{3} \\right)',
        meaning: 'Point of concurrency of the medians, dividing each median in ratio 2:1.',
      },
    ],
    visualKey: 'cartesian-plane-explorer',
    visualCaption:
      'Interactive 2D Cartesian plane: drag points A and B to inspect distance, midpoint, section point with dynamic ratio m:n, quadrant identification, and triangle area.',
    propertiesAndPatterns: [
      'Quadrant signs: QI (+, +), QII (-, +), QIII (-, -), QIV (+, -). Points on axes do not belong to any quadrant.',
      'Centroid G divides each median connecting vertex to opposite midpoint in ratio 2:1 internally.',
      'Incenter I is (a x_1 + b x_2 + c x_3)/(a + b + c), where a, b, c are opposite side lengths.',
      'Circumcenter O, Centroid G, and Orthocenter H in any non-equilateral triangle are collinear (Euler Line) with G dividing OH in ratio 1:2 (OG : GH = 1 : 2).',
    ],
    shortcuts: [
      {
        title: 'Collinearity Test via Determinant',
        technique: 'To check if 3 points are collinear, evaluate determinant |x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)| = 0. Faster than finding two slopes when coefficients are fractions.',
        latex: '\\Delta = 0 \\iff \\text{Collinear}',
      },
      {
        title: 'Area of Polygon (Shoelace Formula)',
        technique: 'List vertices in counterclockwise order (x_1, y_1), ..., (x_n, y_n), repeat (x_1, y_1). Sum cross-products downward minus cross-products upward, divide by 2.',
        latex: '\\text{Area} = \\frac{1}{2} \\left| \\sum_{i=1}^n (x_i y_{i+1} - x_{i+1} y_i) \\right|',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the ratio in which the y-axis divides the segment joining (-3, 4) and (2, -1).',
        steps: [
          'Any point on the y-axis has x = 0.',
          'Let ratio be k : 1. By section formula, x = (k(2) + 1(-3))/(k + 1) = 0.',
          '2k - 3 = 0 => k = 3/2.',
        ],
        takeaway: 'The y-axis divides the line segment internally in the ratio 3:2.',
      },
    ],
    traps: [
      {
        id: 'trap-01-quadrant',
        trap: 'Assuming a point with a zero coordinate belongs to Quadrant I or II.',
        whyWrong: 'Points with x = 0 lie strictly on the y-axis; points with y = 0 lie strictly on the x-axis.',
        correction: 'Points on coordinate axes do not belong to any quadrant.',
      },
      {
        id: 'trap-01-external-sign',
        trap: 'Writing external division as (mx_2 + nx_1)/(m - n).',
        whyWrong: 'Replacing n by -n requires changing the sign in both numerator and denominator.',
        correction: 'Correct formula is (mx_2 - nx_1)/(m - n).',
        latex: 'P = \\left(\\frac{mx_2 - nx_1}{m - n}, \\; \\frac{my_2 - ny_1}{m - n}\\right)',
      },
    ],
    rapidRecall: [
      'Distance formula: d = sqrt((x_2 - x_1)^2 + (y_2 - y_1)^2)',
      'Internal section: (m x_2 + n x_1)/(m + n); External: (m x_2 - n x_1)/(m - n)',
      'Centroid G divides medians in ratio 2:1 from vertex',
      'Euler Line: H (orthocenter), G (centroid), O (circumcenter) are collinear with HG : GO = 2 : 1',
    ],
  },

  // ── Module 02: Shifting of origin ──────────────────────────────────────────
  {
    id: 'coord-mod-02',
    number: 2,
    title: 'Shifting of Origin & Transformation of Coordinates',
    shortTitle: 'Shifting of Origin',
    priority: 'High',
    category: 'Transformations',
    estimatedMinutes: 10,
    conceptSnapshot:
      'Translating coordinate axes parallel to themselves to a new origin O\'(h, k) without rotation simplifies curve equations. The original coordinates (x, y) relate to new coordinates (X, Y) by x = X + h, y = Y + k, or inversely X = x - h, Y = y - k. Crucial for eliminating first-degree terms in second-degree curves.',
    definitions: [
      {
        term: 'Translation of Axes',
        definition:
          'Shifting the origin of the coordinate system to a new point (h, k) while keeping the axes parallel to their original directions.',
      },
      {
        term: 'Coordinate Transformation Relations',
        symbol: 'X = x - h, \\quad Y = y - k',
        definition:
          'Direct relationship between old coordinates (x, y) and new transformed coordinates (X, Y).',
      },
      {
        term: 'Invariance of Distance & Slope',
        definition:
          'Pure translation of axes preserves Euclidean distances between any two points and the slope of any straight line.',
      },
    ],
    formulas: [
      {
        id: 'shift-coords',
        title: 'Coordinate Transformation Laws',
        latex: 'x = X + h, \\quad y = Y + k \\iff X = x - h, \\quad Y = y - k',
        meaning: 'Substitute x = X + h and y = Y + k into an existing equation f(x, y) = 0 to get the new equation F(X, Y) = 0.',
        commonMistake: 'Confusing the substitution direction: replacing x with X - h instead of X + h.',
      },
      {
        id: 'center-quad-shift',
        title: 'Origin to Eliminate First-Degree Linear Terms',
        latex: 'h = \\frac{hf - bg}{ab - h^2}, \\quad k = \\frac{gh - af}{ab - h^2}',
        condition: 'ab - h^2 \\neq 0',
        meaning: 'Center of the conic ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0.',
      },
    ],
    visualKey: 'origin-shifting-lab',
    visualCaption:
      'Dual coordinate frame visualizer: see how origin shift O(0,0) -> O\'(h,k) transforms point coordinates and simplifies curve (x - h)^2 + (y - k)^2 = r^2 into centered X^2 + Y^2 = r^2.',
    propertiesAndPatterns: [
      'Slope is invariant under translation: m_new = (Y_2 - Y_1)/(X_2 - X_1) = (y_2 - y_1)/(x_2 - x_1) = m_old.',
      'Distance between two points is invariant: sqrt((X_2 - X_1)^2 + (Y_2 - Y_1)^2) = sqrt((x_2 - x_1)^2 + (y_2 - y_1)^2).',
      'Area of any triangle or polygon is invariant under origin translation.',
      'Shifting origin to vertex of parabola or center of circle/ellipse/hyperbola eliminates linear terms.',
    ],
    shortcuts: [
      {
        title: 'Derivative Trick for Conic Center',
        technique: 'To find the origin (h, k) that eliminates first-degree terms in F(x, y) = 0, solve simultaneous partial derivatives: ∂F/∂x = 0 and ∂F/∂y = 0.',
        latex: '\\frac{\\partial F}{\\partial x} = 0, \\quad \\frac{\\partial F}{\\partial y} = 0',
      },
    ],
    microExamples: [
      {
        prompt: 'To what point should the origin be shifted so that x^2 + y^2 - 4x + 6y - 12 = 0 has no first-degree terms?',
        steps: [
          'Differentiate w.r.t x: 2x - 4 = 0 => x = 2.',
          'Differentiate w.r.t y: 2y + 6 = 0 => y = -3.',
          'So the new origin is (2, -3).',
          'Equation becomes X^2 + Y^2 = 12 + 4 + 9 = 25.',
        ],
        takeaway: 'New origin is the center of the circle (2, -3).',
      },
    ],
    traps: [
      {
        id: 'trap-02-sub-direction',
        trap: 'Substituting X = x + h when transforming an equation.',
        whyWrong: 'If new origin is (h, k), a point at old x is at new X + h, so x = X + h, meaning X = x - h.',
        correction: 'To transform f(x, y) = 0 into new system, substitute x = X + h, y = Y + k.',
        latex: 'f(X + h, Y + k) = 0',
      },
    ],
    rapidRecall: [
      'Transformation: x = X + h, y = Y + k',
      'Inverse: X = x - h, Y = y - k',
      'Distances, slopes, and areas are strictly invariant under origin shifting',
      'Find center of second-degree curve by solving ∂F/∂x = 0 and ∂F/∂y = 0',
    ],
  },

  // ── Module 03: Slope and inclination of straight lines ─────────────────────
  {
    id: 'coord-mod-03',
    number: 3,
    title: 'Slope & Inclination of Straight Lines',
    shortTitle: 'Slope & Inclination',
    priority: 'High',
    category: 'Straight Lines',
    estimatedMinutes: 11,
    conceptSnapshot:
      'The inclination angle θ of a straight line is the angle made with the positive direction of the x-axis in the counterclockwise direction, where 0° ≤ θ < 180°. The slope (or gradient) is m = tan θ. A line is horizontal if m = 0 (θ = 0°), has positive slope if θ is acute, negative slope if θ is obtuse, and vertical if θ = 90° (slope is undefined).',
    definitions: [
      {
        term: 'Inclination of a Line',
        symbol: '\\theta',
        definition:
          'The angle θ formed by the line with the positive x-axis measured in the anticlockwise direction, where 0^\\circ \\le \\theta < 180^\\circ.',
      },
      {
        term: 'Slope (Gradient)',
        symbol: 'm = \\tan\\theta',
        definition:
          'The tangent of the inclination angle θ. Represents the rate of vertical change with respect to horizontal change (rise over run).',
        condition: '\\theta \\neq 90^\\circ',
      },
    ],
    formulas: [
      {
        id: 'slope-two-pts',
        title: 'Slope through Two Points',
        latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
        condition: 'x_1 \\neq x_2',
        meaning: 'Vertical change divided by horizontal change.',
        commonMistake: 'Inverting coordinates as (x_2 - x_1)/(y_2 - y_1) or mismatching indices (y_2 - y_1)/(x_1 - x_2).',
      },
      {
        id: 'slope-general-line',
        title: 'Slope from General Form Ax + By + C = 0',
        latex: 'm = -\\frac{A}{B}',
        condition: 'B \\neq 0',
        meaning: 'Slope of any non-vertical general linear equation.',
        commonMistake: 'Forgetting the negative sign: m is -A/B, not +A/B.',
      },
    ],
    visualKey: 'slope-inclination-lab',
    visualCaption:
      'Slope & Inclination Explorer: adjust points P1 and P2 to inspect slope m, inclination angle θ, acute vs obtuse slopes, horizontal (m=0) and vertical (undefined) lines.',
    propertiesAndPatterns: [
      'If θ = 0°, line is parallel to or coincident with the x-axis; m = 0.',
      'If 0° < θ < 90°, m > 0 (line climbs from bottom-left to top-right).',
      'If θ = 90°, line is perpendicular to the x-axis (vertical); m is undefined.',
      'If 90° < θ < 180°, m < 0 (line falls from top-left to bottom-right).',
      'Three points A, B, C are collinear if and only if slope(AB) = slope(BC).',
    ],
    shortcuts: [
      {
        title: 'Instant General Form Slope',
        technique: 'In 3x + 4y - 7 = 0, slope is simply -3/4. For 5x - 2y + 1 = 0, slope is -5/(-2) = 5/2.',
        latex: 'm = -\\frac{\\text{coeff of } x}{\\text{coeff of } y}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the inclination of the line joining (2, 3) and (2 - sqrt(3), 4).',
        steps: [
          'm = (4 - 3)/((2 - sqrt(3)) - 2) = 1/(-sqrt(3)) = -1/sqrt(3).',
          'Since m < 0, θ lies in Quadrant II: θ = 180° - 30° = 150°.',
        ],
        takeaway: 'Inclination θ is 150° (5π/6 radians).',
      },
    ],
    traps: [
      {
        id: 'trap-03-inclination-range',
        trap: 'Assuming inclination can be 180° or negative.',
        whyWrong: 'Inclination is defined in [0°, 180°). 180° is identical to 0° (horizontal line).',
        correction: 'Always ensure 0° ≤ θ < 180°.',
        latex: '0^\\circ \\le \\theta < 180^\\circ',
      },
      {
        id: 'trap-03-vertical-slope',
        trap: 'Writing slope of vertical line x = 3 as 0.',
        whyWrong: 'Slope of horizontal line is 0 (tan 0° = 0). Vertical line has tan 90°, which is undefined.',
        correction: 'Vertical line has undefined slope; horizontal line has slope 0.',
      },
    ],
    rapidRecall: [
      'Slope m = tan θ, where 0° ≤ θ < 180°',
      'm = (y_2 - y_1)/(x_2 - x_1)',
      'General line Ax + By + C = 0 => m = -A/B',
      'Horizontal line: m = 0 (θ = 0°); Vertical line: m undefined (θ = 90°)',
    ],
  },

  // ── Module 04: Angle between two lines ─────────────────────────────────────
  {
    id: 'coord-mod-04',
    number: 4,
    title: 'Angle Between Two Lines & Orthogonality Conditions',
    shortTitle: 'Angle Between Lines',
    priority: 'Very High',
    category: 'Straight Lines',
    estimatedMinutes: 13,
    conceptSnapshot:
      'If two non-vertical lines have slopes m_1 and m_2, the acute angle θ between them satisfies tan θ = |(m_2 - m_1)/(1 + m_1 m_2)|. Parallel lines have equal slopes (m_1 = m_2). Perpendicular lines have product of slopes equal to -1 (m_1 m_2 = -1), or for general forms A_1 A_2 + B_1 B_2 = 0.',
    definitions: [
      {
        term: 'Acute Angle Between Lines',
        symbol: '\\theta',
        definition:
          'The smaller non-negative angle θ in [0, π/2] formed at the intersection of two straight lines.',
      },
      {
        term: 'Parallel Lines Condition',
        definition:
          'Two lines with slopes m_1 and m_2 are parallel if and only if m_1 = m_2, or in general forms A_1/A_2 = B_1/B_2 ≠ C_1/C_2.',
      },
      {
        term: 'Perpendicular Lines Condition',
        definition:
          'Two lines are perpendicular if and only if m_1 m_2 = -1 (one is negative reciprocal of the other), or A_1 A_2 + B_1 B_2 = 0.',
      },
    ],
    formulas: [
      {
        id: 'angle-slope-formula',
        title: 'Acute Angle Between Two Lines',
        latex: '\\tan\\theta = \\left| \\frac{m_2 - m_1}{1 + m_1 m_2} \\right|',
        condition: '1 + m_1 m_2 \\neq 0',
        meaning: 'Yields the acute angle θ in [0, 90°]. The obtuse angle is 180° - θ.',
        commonMistake: 'Omitting the absolute value bar, which may produce negative tangent and thus the obtuse supplement.',
      },
      {
        id: 'parallel-cond',
        title: 'Condition for Parallelism',
        latex: 'm_1 = m_2 \\iff A_1 B_2 - A_2 B_1 = 0 \\iff \\frac{A_1}{A_2} = \\frac{B_1}{B_2}',
        meaning: 'Lines have identical direction and never meet in the affine plane.',
      },
      {
        id: 'perp-cond',
        title: 'Condition for Perpendicularity',
        latex: 'm_1 m_2 = -1 \\iff A_1 A_2 + B_1 B_2 = 0',
        meaning: 'Lines intersect at exactly 90°.',
        commonMistake: 'Assuming m_1 m_2 = 1 instead of -1.',
      },
    ],
    visualKey: 'line-angle-explorer',
    visualCaption:
      'Line Angle Explorer: dynamic visualization of two intersecting lines, computing acute angle θ, obtuse supplement, parallel condition m1=m2, and perpendicular condition m1*m2=-1.',
    propertiesAndPatterns: [
      'If 1 + m_1 m_2 = 0, denominator vanishes, meaning tan θ -> ∞, so θ = 90° (perpendicular lines).',
      'Any line parallel to Ax + By + C = 0 can be written as Ax + By + λ = 0.',
      'Any line perpendicular to Ax + By + C = 0 can be written as Bx - Ay + λ = 0 (swap coefficients and flip one sign).',
      'If one line is vertical (slope undefined), tan θ = |1/m_2| where m_2 is the slope of the other line.',
    ],
    shortcuts: [
      {
        title: 'Instant Perpendicular Line Construction',
        technique: 'To write a line perpendicular to 3x - 5y + 8 = 0 through (1, 2), swap coefficients and flip sign: 5x + 3y + λ = 0. Plug in (1, 2): 5(1) + 3(2) = 11, so 5x + 3y = 11.',
        latex: 'Ax + By + C = 0 \\perp Bx - Ay + \\lambda = 0',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the acute angle between the lines 2x - y + 3 = 0 and x + 3y - 5 = 0.',
        steps: [
          'm_1 = -2/(-1) = 2; m_2 = -1/3.',
          'tan θ = |( -1/3 - 2 ) / ( 1 + 2(-1/3) )| = |(-7/3) / (1/3)| = |-7| = 7.',
          'θ = arctan(7) ≈ 81.87°.',
        ],
        takeaway: 'Acute angle is arctan(7).',
      },
    ],
    traps: [
      {
        id: 'trap-04-perp-vertical',
        trap: 'Using m_1 m_2 = -1 when one line is vertical.',
        whyWrong: 'Vertical line has undefined slope, so m_1 m_2 is indeterminate.',
        correction: 'Use vector or general form condition: A_1 A_2 + B_1 B_2 = 0, which holds for all lines.',
        latex: 'A_1 A_2 + B_1 B_2 = 0',
      },
    ],
    rapidRecall: [
      'tan θ = |(m_2 - m_1)/(1 + m_1 m_2)|',
      'Parallel: m_1 = m_2 <=> A_1/A_2 = B_1/B_2',
      'Perpendicular: m_1 m_2 = -1 <=> A_1 A_2 + B_1 B_2 = 0',
      'Parallel family: Ax + By + λ = 0; Perpendicular family: Bx - Ay + λ = 0',
    ],
  },

  // ── Module 05: Various forms of straight-line equations ────────────────────
  {
    id: 'coord-mod-05',
    number: 5,
    title: 'The 6 Standard Forms of Straight Line Equations',
    shortTitle: 'Forms of Straight Lines',
    priority: 'Very High',
    category: 'Straight Lines',
    estimatedMinutes: 14,
    conceptSnapshot:
      'A straight line can be expressed in 6 canonical forms depending on known geometric data: (1) Slope-Point Form, (2) Two-Point Form, (3) Slope-Intercept Form, (4) Intercept Form, (5) Normal (Perpendicular) Form, and (6) General Form. Every linear equation in x and y represents a straight line and vice versa.',
    definitions: [
      {
        term: 'Slope-Intercept Form',
        symbol: 'y = mx + c',
        definition: 'Represents a line with slope m and y-intercept (0, c).',
      },
      {
        term: 'Intercept Form',
        symbol: '\\frac{x}{a} + \\frac{y}{b} = 1',
        definition: 'Line with non-zero x-intercept a and y-intercept b.',
        condition: 'a \\neq 0, \\; b \\neq 0',
      },
      {
        term: 'Normal Form',
        symbol: 'x\\cos\\omega + y\\sin\\omega = p',
        definition:
          'Line whose perpendicular distance from origin is p (p ≥ 0) and the normal segment makes angle ω with the positive x-axis (0 ≤ ω < 360°).',
        condition: 'p \\ge 0, \\; 0 \\le \\omega < 360^\\circ',
      },
    ],
    formulas: [
      {
        id: 'slope-point-form',
        title: '1. Point-Slope Form',
        latex: 'y - y_1 = m(x - x_1)',
        meaning: 'Passes through (x_1, y_1) with slope m.',
      },
      {
        id: 'two-point-form',
        title: '2. Two-Point Form',
        latex: 'y - y_1 = \\frac{y_2 - y_1}{x_2 - x_1}(x - x_1)',
        condition: 'x_1 \\neq x_2',
        meaning: 'Passes through (x_1, y_1) and (x_2, y_2).',
      },
      {
        id: 'slope-int-form',
        title: '3. Slope-Intercept Form',
        latex: 'y = mx + c',
        meaning: 'Slope m, y-intercept c.',
      },
      {
        id: 'intercept-form',
        title: '4. Intercept Form',
        latex: '\\frac{x}{a} + \\frac{y}{b} = 1',
        condition: 'a, b \\neq 0',
        meaning: 'x-intercept a, y-intercept b.',
        commonMistake: 'Setting right side to 0 instead of 1.',
      },
      {
        id: 'normal-form',
        title: '5. Normal (Perpendicular) Form',
        latex: 'x\\cos\\omega + y\\sin\\omega = p',
        condition: 'p \\ge 0',
        meaning: 'p is length of normal from origin; ω is angle of normal.',
      },
      {
        id: 'general-form',
        title: '6. General Form',
        latex: 'Ax + By + C = 0',
        condition: 'A^2 + B^2 > 0',
        meaning: 'Unified form covering all lines, including vertical lines (B = 0).',
      },
    ],
    visualKey: 'line-equation-builder',
    visualCaption:
      'Interactive 6-form Line Builder: switch between Slope-Point, Two-Point, Slope-Intercept, Intercept, Normal, and General forms, with real-time SVG line rendering and KaTeX updates.',
    propertiesAndPatterns: [
      'Converting General Form Ax + By + C = 0 to Intercept Form: x/(-C/A) + y/(-C/B) = 1, so a = -C/A, b = -C/B.',
      'Converting General Form to Normal Form: Divide by -sgn(C) * sqrt(A^2 + B^2) to ensure constant term on right is positive (p >= 0).',
      'Lines passing through origin have C = 0 (y = mx).',
      'Horizontal line: y = k (slope m = 0); Vertical line: x = h (slope undefined, cannot be written in slope-intercept form).',
    ],
    shortcuts: [
      {
        title: 'Normal Form Conversion Rule',
        technique: 'To put Ax + By + C = 0 in normal form, rewrite as -Ax - By = C (ensuring RHS is positive). Then divide throughout by sqrt(A^2 + B^2).',
        latex: 'p = \\frac{|C|}{\\sqrt{A^2 + B^2}}',
      },
    ],
    microExamples: [
      {
        prompt: 'Convert sqrt(3)x + y - 8 = 0 into Normal Form and find p and ω.',
        steps: [
          'sqrt(3)x + y = 8 (RHS is positive 8).',
          'Divide by sqrt((sqrt(3))^2 + 1^2) = sqrt(3 + 1) = 2.',
          '(sqrt(3)/2)x + (1/2)y = 4.',
          'cos ω = sqrt(3)/2, sin ω = 1/2 => ω = 30°.',
        ],
        takeaway: 'Normal form is x cos 30° + y sin 30° = 4, with p = 4 and ω = 30°.',
      },
    ],
    traps: [
      {
        id: 'trap-05-normal-p-negative',
        trap: 'Leaving p as a negative number in normal form x cos ω + y sin ω = p.',
        whyWrong: 'By definition, p is the length of the normal from origin, which must be non-negative (p ≥ 0).',
        correction: 'Multiply equation by -1 to make RHS positive before reading ω and p.',
      },
      {
        id: 'trap-05-intercept-origin',
        trap: 'Trying to express a line through origin in intercept form x/a + y/b = 1.',
        whyWrong: 'A line through origin has a = 0 and b = 0, causing division by zero.',
        correction: 'Lines through origin have no intercept form; use y = mx or Ax + By = 0.',
      },
    ],
    rapidRecall: [
      'Slope-intercept: y = mx + c',
      'Point-slope: y - y_1 = m(x - x_1)',
      'Intercept: x/a + y/b = 1',
      'Normal: x cos ω + y sin ω = p (p ≥ 0)',
      'General: Ax + By + C = 0',
    ],
  },

  // ── Module 06: General equation and relationships between lines ────────────
  {
    id: 'coord-mod-06',
    number: 6,
    title: 'General Linear Equations & Line Intersections',
    shortTitle: 'Line Relationships',
    priority: 'Very High',
    category: 'Straight Lines',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Given two lines A_1 x + B_1 y + C_1 = 0 and A_2 x + B_2 y + C_2 = 0, their geometric relationship is dictated by the 2x2 determinant D = A_1 B_2 - A_2 B_1. If D ≠ 0, they intersect at a unique point. If D = 0, they are parallel (no common points if ratios differ) or coincident (infinitely many common points if all ratios match). Concurrent lines intersect at a common point.',
    definitions: [
      {
        term: 'Point of Intersection',
        symbol: '(x_0, y_0)',
        definition:
          'The unique solution to a system of two non-parallel linear equations in two variables.',
      },
      {
        term: 'Concurrent Lines',
        definition:
          'Three or more straight lines that pass through a single common point of intersection.',
      },
      {
        term: 'Family of Lines (Bundle through Intersection)',
        symbol: 'L_1 + \\lambda L_2 = 0',
        definition:
          'Represents every line passing through the intersection of L_1 = 0 and L_2 = 0 for parameter λ ∈ ℝ.',
      },
    ],
    formulas: [
      {
        id: 'line-intersect-cramer',
        title: 'Intersection Coordinates (Cramer\'s Rule)',
        latex: 'x = \\frac{B_1 C_2 - B_2 C_1}{A_1 B_2 - A_2 B_1}, \\quad y = \\frac{A_2 C_1 - A_1 C_2}{A_1 B_2 - A_2 B_1}',
        condition: 'A_1 B_2 - A_2 B_1 \\neq 0',
        meaning: 'Exact coordinates of the intersection of two lines.',
      },
      {
        id: 'concurrency-det',
        title: 'Condition for Concurrency of 3 Lines',
        latex: '\\begin{vmatrix} A_1 & B_1 & C_1 \\\\ A_2 & B_2 & C_2 \\\\ A_3 & B_3 & C_3 \\end{vmatrix} = 0',
        meaning: 'Three lines L_1, L_2, L_3 are concurrent if this 3x3 determinant equals zero.',
        commonMistake: 'Forgetting that if two of the lines are parallel, determinant = 0 may occur without them meeting at a common point (parallel lines case). Check non-parallelism first.',
      },
      {
        id: 'family-lines',
        title: 'Family of Lines through Intersection',
        latex: '(A_1 x + B_1 y + C_1) + \\lambda(A_2 x + B_2 y + C_2) = 0',
        meaning: 'Represents every line passing through the intersection of L_1 = 0 and L_2 = 0.',
      },
    ],
    visualKey: 'line-relationships-lab',
    visualCaption:
      'General Line Relationships Lab: adjust coefficients A1, B1, C1 and A2, B2, C2 to see live determinant D, intersection point coordinates, and verify parallel, perpendicular, or coincident conditions.',
    propertiesAndPatterns: [
      'If A_1/A_2 = B_1/B_2 = C_1/C_2: Coincident lines (same line, infinite solutions).',
      'If A_1/A_2 = B_1/B_2 ≠ C_1/C_2: Parallel lines (slopes equal, no solution).',
      'If A_1/A_2 ≠ B_1/B_2: Intersecting lines (unique solution).',
      'If A_1 A_2 + B_1 B_2 = 0: Perpendicular lines (intersect at 90°).',
    ],
    shortcuts: [
      {
        title: 'Fast Family of Lines Method',
        technique: 'To find a line through the intersection of L_1 = 0 and L_2 = 0 passing through a point P, substitute P directly into L_1 + λ L_2 = 0 to solve for λ without computing intersection coordinates.',
        latex: '\\lambda = -\\frac{L_1(P)}{L_2(P)}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the value of k for which 2x - 3y + 1 = 0, x + y - 2 = 0, and 3x - 4y + k = 0 are concurrent.',
        steps: [
          'Solve first two lines: adding 3*(second) to first: 2x - 3y + 1 + 3x + 3y - 6 = 0 => 5x - 5 = 0 => x = 1.',
          'Then y = 2 - x = 1. Intersection point is (1, 1).',
          'Substitute (1, 1) into third line: 3(1) - 4(1) + k = 0 => k = 1.',
        ],
        takeaway: 'Lines are concurrent for k = 1.',
      },
    ],
    traps: [
      {
        id: 'trap-06-det-concurrency',
        trap: 'Assuming determinant = 0 alone guarantees concurrency.',
        whyWrong: 'If all 3 lines are parallel (e.g. x = 1, x = 2, x = 3), the determinant is 0, but they never intersect!',
        correction: 'Ensure at least two lines are not parallel before concluding concurrency from determinant = 0.',
      },
    ],
    rapidRecall: [
      'D = A_1 B_2 - A_2 B_1 determines intersection (D ≠ 0)',
      'Parallel if A_1/A_2 = B_1/B_2 ≠ C_1/C_2; Coincident if all ratios match',
      'Concurrency of 3 lines: 3x3 determinant equals 0',
      'Family of lines: L_1 + λ L_2 = 0',
    ],
  },

  // ── Module 07: Distance of a point from a line ─────────────────────────────
  {
    id: 'coord-mod-07',
    number: 7,
    title: 'Distance of a Point from a Line & Parallel Line Separation',
    shortTitle: 'Point-Line Distance',
    priority: 'Very High',
    category: 'Straight Lines',
    estimatedMinutes: 13,
    conceptSnapshot:
      'The perpendicular distance from point P(x_0, y_0) to line Ax + By + C = 0 is d = |Ax_0 + By_0 + C| / sqrt(A^2 + B^2). The distance between two parallel lines Ax + By + C_1 = 0 and Ax + By + C_2 = 0 is d = |C_1 - C_2| / sqrt(A^2 + B^2). Key applications include foot of perpendicular, reflection across a line, and distance from origin.',
    definitions: [
      {
        term: 'Perpendicular Distance',
        symbol: 'd',
        definition:
          'The shortest Euclidean distance from a given point to any point on a straight line, measured along the normal.',
      },
      {
        term: 'Foot of the Perpendicular',
        symbol: 'N(x, y)',
        definition:
          'The point of intersection of the given line with the perpendicular line drawn through the external point.',
      },
      {
        term: 'Image / Reflection of a Point',
        symbol: 'P\'(x\', y\')',
        definition:
          'The point such that the given line is the perpendicular bisector of the segment connecting the point P and its image P\'.',
      },
    ],
    formulas: [
      {
        id: 'point-line-dist',
        title: 'Perpendicular Distance Formula',
        latex: 'd = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}',
        meaning: 'Distance from point P(x_0, y_0) to line Ax + By + C = 0.',
        commonMistake: 'Forgetting absolute value bars in numerator or using A^2 - B^2 in denominator.',
      },
      {
        id: 'origin-dist',
        title: 'Distance from Origin',
        latex: 'd = \\frac{|C|}{\\sqrt{A^2 + B^2}}',
        meaning: 'Special case of point-line distance formula with x_0 = 0, y_0 = 0.',
      },
      {
        id: 'parallel-line-dist',
        title: 'Distance Between Parallel Lines',
        latex: 'd = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}',
        condition: '\\text{Coefficients of } x \\text{ and } y \\text{ must be identical}',
        meaning: 'Separation between Ax + By + C_1 = 0 and Ax + By + C_2 = 0.',
        commonMistake: 'Using this formula when x and y coefficients are not identical (e.g. 2x + 3y + 1 = 0 and 4x + 6y + 5 = 0; must normalize first!).',
      },
      {
        id: 'foot-of-perp',
        title: 'Foot of Perpendicular Formula',
        latex: '\\frac{x - x_0}{A} = \\frac{y - y_0}{B} = -\\frac{Ax_0 + By_0 + C}{A^2 + B^2}',
        meaning: 'Gives coordinates (x, y) of the foot of the perpendicular from (x_0, y_0).',
      },
      {
        id: 'image-of-point',
        title: 'Image (Reflection) of a Point in a Line',
        latex: '\\frac{x - x_0}{A} = \\frac{y - y_0}{B} = -2\\frac{Ax_0 + By_0 + C}{A^2 + B^2}',
        meaning: 'Gives coordinates (x, y) of the reflection of (x_0, y_0) across the line.',
      },
    ],
    visualKey: 'point-line-distance-lab',
    visualCaption:
      'Point-Line Distance Lab: drag point P and adjust line coefficients to compute perpendicular distance, view foot of perpendicular N, and toggle parallel lines separation mode.',
    propertiesAndPatterns: [
      'Two points P(x_1, y_1) and Q(x_2, y_2) lie on the SAME side of Ax + By + C = 0 if Ax_1 + By_1 + C and Ax_2 + By_2 + C have the SAME sign.',
      'They lie on OPPOSITE sides if the expressions have OPPOSITE signs.',
      'The origin and a point P lie on the same side if Ax_1 + By_1 + C and C have the same sign.',
      'Image formula differs from foot of perpendicular by a factor of 2 in the numerator.',
    ],
    shortcuts: [
      {
        title: 'Instant Parallel Distance Normalization',
        technique: 'If lines are 3x + 4y - 5 = 0 and 6x + 8y + 10 = 0, first divide the second by 2: 3x + 4y + 5 = 0. Then d = |(-5) - 5| / sqrt(3^2 + 4^2) = 10 / 5 = 2.',
        latex: 'd = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the distance between parallel lines 2x - 3y + 7 = 0 and 4x - 6y - 5 = 0.',
        steps: [
          'Multiply first line by 2: 4x - 6y + 14 = 0.',
          'Second line: 4x - 6y - 5 = 0.',
          'd = |14 - (-5)| / sqrt(4^2 + (-6)^2) = 19 / sqrt(16 + 36) = 19 / sqrt(52) = 19 / (2*sqrt(13)).',
        ],
        takeaway: 'Distance is 19 / (2√13) units.',
      },
    ],
    traps: [
      {
        id: 'trap-07-unmatched-coeffs',
        trap: 'Using d = |C_1 - C_2|/sqrt(A^2 + B^2) on 2x + 3y + 4 = 0 and 4x + 6y + 12 = 0 without scaling.',
        whyWrong: 'A and B must be identical in both equations. Otherwise C_1 and C_2 are on different scales.',
        correction: 'Scale one equation so A and B match before computing |C_1 - C_2|.',
      },
    ],
    rapidRecall: [
      'd = |Ax_0 + By_0 + C| / sqrt(A^2 + B^2)',
      'Parallel lines: d = |C_1 - C_2| / sqrt(A^2 + B^2) (normalize A, B first)',
      'Foot: (x - x_0)/A = (y - y_0)/B = -(Ax_0 + By_0 + C)/(A^2 + B^2)',
      'Image: (x - x_0)/A = (y - y_0)/B = -2(Ax_0 + By_0 + C)/(A^2 + B^2)',
    ],
  },
];
