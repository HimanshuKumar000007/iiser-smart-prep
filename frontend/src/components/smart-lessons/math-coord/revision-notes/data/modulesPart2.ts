import { RevisionModuleData } from '../types';

export const MODULES_PART_2: RevisionModuleData[] = [
  // ── Module 08: Conic sections and degenerate conics ────────────────────────
  {
    id: 'coord-mod-08',
    number: 8,
    title: 'Conic Sections & Degenerate Conics from 3D Cones',
    shortTitle: 'Conic Sections Overview',
    priority: 'High',
    category: 'Conic Sections',
    estimatedMinutes: 12,
    conceptSnapshot:
      'Conic sections are curves formed by intersecting a double right circular cone of semi-vertical angle α with a plane tilted at angle β to the cone\'s axis. When the plane misses the apex: Circle if β = 90°, Ellipse if α < β < 90°, Parabola if β = α, and Hyperbola if 0 ≤ β < α (cutting both nappes). When the plane passes through the apex, degenerate conics emerge: a single point, a single generator line, or a pair of intersecting generator lines.',
    definitions: [
      {
        term: 'Conic Section (Focus-Directrix Definition)',
        symbol: '\\frac{SP}{PM} = e',
        definition:
          'The locus of a point P moving in a plane such that the ratio of its distance from a fixed point S (focus) to its perpendicular distance from a fixed straight line (directrix) is a constant e (eccentricity).',
      },
      {
        term: 'Eccentricity',
        symbol: 'e',
        definition:
          'A non-negative dimensionless parameter determining conic shape: Circle e = 0, Ellipse 0 < e < 1, Parabola e = 1, Hyperbola e > 1.',
      },
      {
        term: 'Degenerate Conic',
        definition:
          'The limiting geometric configuration obtained when the cutting plane passes directly through the cone\'s apex, collapsing the curve into a point, line, or pair of lines.',
      },
    ],
    formulas: [
      {
        id: 'eccentricity-ratio',
        title: 'Focus-Directrix Equation of a Conic',
        latex: 'SP^2 = e^2 PM^2 \\iff (x - x_0)^2 + (y - y_0)^2 = e^2 \\frac{(Ax + By + C)^2}{A^2 + B^2}',
        meaning: 'S(x_0, y_0) is focus, Ax + By + C = 0 is directrix, e is eccentricity.',
      },
      {
        id: 'conic-slice-angles',
        title: 'Plane Angle Classification Criterion',
        latex: '\\begin{cases} \\beta = 90^\\circ & \\implies \\text{Circle } (e = 0) \\\\ \\alpha < \\beta < 90^\\circ & \\implies \\text{Ellipse } (0 < e < 1) \\\\ \\beta = \\alpha & \\implies \\text{Parabola } (e = 1) \\\\ 0 \\le \\beta < \\alpha & \\implies \\text{Hyperbola } (e > 1) \\end{cases}',
        condition: '\\text{Cutting plane does NOT pass through apex}',
        meaning: 'α is semi-vertical angle, β is angle between plane and cone axis.',
      },
    ],
    visualKey: 'conic-section-generator',
    visualCaption:
      '3D Conic Section Generator: slice a double cone by adjusting plane angle β and distance z from apex. Visualizes Circle, Ellipse, Parabola, Hyperbola, and degenerate cases at the apex.',
    propertiesAndPatterns: [
      'A circle is an ellipse with zero eccentricity (e = 0) whose foci coalesce at the center.',
      'Parabola is unbounded and has a single branch because the plane is parallel to a generator (cuts one nappe only).',
      'Hyperbola is unbounded and has two disconnected branches because the plane cuts both upper and lower nappes.',
      'If the cutting plane contains the cone axis (β = 0° through apex), it yields two intersecting lines making angle 2α.',
    ],
    shortcuts: [
      {
        title: 'Instant Eccentricity Recognition',
        technique: 'Circle: e = 0. Ellipse: 0 < e < 1. Parabola: e = 1. Hyperbola: e > 1. Rectangular hyperbola: e = √2.',
        latex: 'e = \\frac{SP}{PM}',
      },
    ],
    microExamples: [
      {
        prompt: 'If semi-vertical angle α = 30° and cutting plane tilt is β = 45° without passing through the apex, what conic is formed?',
        steps: [
          'Compare β with α: α = 30°, β = 45°.',
          'Here 30° < 45° < 90°, so α < β < 90°.',
          'The plane cuts across a single nappe in a closed curve.',
        ],
        takeaway: 'The section is an ellipse (0 < e < 1).',
      },
    ],
    traps: [
      {
        id: 'trap-08-beta-reference',
        trap: 'Confusing the plane angle β measured with the cone axis vs with the base.',
        whyWrong: 'In standard textbook definition, β is measured with the cone axis. If measured with the base, the condition reverses.',
        correction: 'Always verify the reference axis: β with axis => β = 90° is circle, β = α is parabola.',
      },
    ],
    rapidRecall: [
      'Focus-Directrix: SP = e * PM',
      'Circle e = 0; Ellipse 0 < e < 1; Parabola e = 1; Hyperbola e > 1',
      'β = 90°: Circle; α < β < 90°: Ellipse; β = α: Parabola; β < α: Hyperbola',
      'Plane through apex => Degenerate conics (point, line, pair of lines)',
    ],
  },

  // ── Module 09: Circle: standard and general equations ──────────────────────
  {
    id: 'coord-mod-09',
    number: 9,
    title: 'Circle: Standard, General & Diameter Forms',
    shortTitle: 'Circle Equations',
    priority: 'Very High',
    category: 'Circles',
    estimatedMinutes: 14,
    conceptSnapshot:
      'A circle is the locus of a point equidistant from a fixed center. Standard form: (x - h)^2 + (y - k)^2 = r^2. General form: x^2 + y^2 + 2gx + 2fy + c = 0, where center is (-g, -f) and radius is r = sqrt(g^2 + f^2 - c). The discriminant g^2 + f^2 - c dictates whether the circle is real (> 0), a single point (= 0), or imaginary (< 0).',
    definitions: [
      {
        term: 'Circle',
        definition:
          'The locus of a point in a plane which moves such that its distance from a fixed point (center) is constant (radius).',
      },
      {
        term: 'Diameter Form of Circle',
        symbol: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
        definition:
          'The equation of a circle having endpoints of a diameter at A(x_1, y_1) and B(x_2, y_2).',
      },
      {
        term: 'Point Circle',
        definition:
          'A circle whose radius is zero: g^2 + f^2 - c = 0, consisting solely of its center (-g, -f).',
      },
    ],
    formulas: [
      {
        id: 'circle-standard',
        title: 'Standard Form of Circle',
        latex: '(x - h)^2 + (y - k)^2 = r^2',
        meaning: 'Center (h, k), radius r > 0.',
      },
      {
        id: 'circle-general',
        title: 'General Form of Circle',
        latex: 'x^2 + y^2 + 2gx + 2fy + c = 0',
        condition: 'g^2 + f^2 - c \\ge 0',
        meaning: 'Center is (-g, -f), radius r = sqrt(g^2 + f^2 - c).',
        commonMistake: 'Writing center as (g, f) instead of (-g, -f). Remember to negate the coefficients of half-x and half-y!',
      },
      {
        id: 'circle-intercepts',
        title: 'Intercepts Made on Coordinate Axes',
        latex: '\\text{x-intercept} = 2\\sqrt{g^2 - c}, \\quad \\text{y-intercept} = 2\\sqrt{f^2 - c}',
        meaning: 'Length of chords intercepted on the x-axis and y-axis.',
        commonMistake: 'Forgetting the factor of 2 in front of the square root.',
      },
      {
        id: 'circle-diameter',
        title: 'Diameter Form of Circle',
        latex: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
        meaning: 'Circle with diameter endpoints (x_1, y_1) and (x_2, y_2). Derived from angle in a semicircle being 90° (dot product of vectors = 0).',
      },
    ],
    visualKey: 'circle-equation-lab',
    visualCaption:
      'Circle Equation Lab: adjust center (h, k) and radius r to see standard form expand to general form x^2 + y^2 + 2gx + 2fy + c = 0, monitor the discriminant g^2 + f^2 - c, and inspect axis intercepts.',
    propertiesAndPatterns: [
      'In any circle equation: (1) coefficient of x^2 = coefficient of y^2, and (2) coefficient of xy is zero (h = 0).',
      'If g^2 - c = 0, the circle touches the x-axis (tangent to x-axis, radius r = |k|).',
      'If f^2 - c = 0, the circle touches the y-axis (tangent to y-axis, radius r = |h|).',
      'If circle touches both axes: center is (±r, ±r) and equation is (x ± r)^2 + (y ± r)^2 = r^2.',
      'Circle passing through origin has c = 0.',
    ],
    shortcuts: [
      {
        title: 'Mental Radius & Center Extraction',
        technique: 'Given 2x^2 + 2y^2 - 8x + 12y - 10 = 0, first divide by 2: x^2 + y^2 - 4x + 6y - 5 = 0. Center is (-(-4/2), -(6/2)) = (2, -3). Radius r = sqrt(2^2 + (-3)^2 - (-5)) = sqrt(4 + 9 + 5) = sqrt(18) = 3*sqrt(2).',
        latex: '\\text{Center} = (-g, -f), \\quad r = \\sqrt{g^2 + f^2 - c}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the equation of the circle having (1, 2) and (3, 8) as opposite ends of a diameter.',
        steps: [
          'Use Diameter Form: (x - 1)(x - 3) + (y - 2)(y - 8) = 0.',
          '(x^2 - 4x + 3) + (y^2 - 10y + 16) = 0.',
          'x^2 + y^2 - 4x - 10y + 19 = 0.',
        ],
        takeaway: 'x^2 + y^2 - 4x - 10y + 19 = 0.',
      },
    ],
    traps: [
      {
        id: 'trap-09-center-signs',
        trap: 'Reading center of x^2 + y^2 + 6x - 8y = 0 as (3, -4).',
        whyWrong: '2g = 6 => g = 3, 2f = -8 => f = -4. Center is (-g, -f) = (-3, 4).',
        correction: 'Always negate the halved linear coefficients: Center = (-g, -f).',
        latex: '\\text{Center} = (-3, 4)',
      },
      {
        id: 'trap-09-coeff-division',
        trap: 'Finding g, f, c before dividing by the coefficient of x^2.',
        whyWrong: 'Standard general form requires coefficient of x^2 and y^2 to be strictly 1.',
        correction: 'Always divide the entire equation by the x^2 coefficient first.',
      },
    ],
    rapidRecall: [
      'Standard: (x - h)^2 + (y - k)^2 = r^2',
      'General: x^2 + y^2 + 2gx + 2fy + c = 0 => Center (-g, -f), r = sqrt(g^2 + f^2 - c)',
      'Diameter Form: (x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
      'Intercepts: 2*sqrt(g^2 - c) on x-axis; 2*sqrt(f^2 - c) on y-axis',
    ],
  },

  // ── Module 10: Circle properties and analytical applications ───────────────
  {
    id: 'coord-mod-10',
    number: 10,
    title: 'Circle Properties, Tangents & Power of a Point',
    shortTitle: 'Circle Properties',
    priority: 'Very High',
    category: 'Circles',
    estimatedMinutes: 14,
    conceptSnapshot:
      'For circle S = x^2 + y^2 - r^2 = 0, the position of point P(x_1, y_1) is determined by S_1 = x_1^2 + y_1^2 - r^2: S_1 < 0 inside, S_1 = 0 on, S_1 > 0 outside. The length of tangent from an external point is L = sqrt(S_1). A line y = mx + c is tangent to x^2 + y^2 = r^2 if and only if c^2 = r^2(1 + m^2), with chord length 2*sqrt(r^2 - d^2) where d is perpendicular distance from center.',
    definitions: [
      {
        term: 'Power of a Point',
        symbol: 'S_1',
        definition:
          'Value obtained by substituting point coordinates (x_1, y_1) into the normalized circle expression S(x, y).',
      },
      {
        term: 'Condition of Tangency',
        symbol: 'd = r',
        definition:
          'A straight line is tangent to a circle if and only if the perpendicular distance from the center to the line equals the circle\'s radius.',
      },
      {
        term: 'Chord of Contact',
        symbol: 'T = 0',
        definition:
          'The chord joining the points of contact of the two tangents drawn from an external point P(x_1, y_1) to the circle.',
      },
    ],
    formulas: [
      {
        id: 'tangent-cond-circle',
        title: 'Tangency Condition (Slope Form)',
        latex: 'c^2 = r^2(1 + m^2) \\iff y = mx \\pm r\\sqrt{1 + m^2}',
        meaning: 'Equations of the two tangents of slope m to x^2 + y^2 = r^2.',
      },
      {
        id: 'tangent-point-t0',
        title: 'Tangent at a Point on Circle (T = 0)',
        latex: 'x x_1 + y y_1 + g(x + x_1) + f(y + y_1) + c = 0',
        condition: 'P(x_1, y_1) \\text{ lies ON the circle}',
        meaning: 'Equation of the tangent at point of contact P.',
      },
      {
        id: 'length-of-tangent',
        title: 'Length of Tangent from External Point',
        latex: 'L = \\sqrt{S_1} = \\sqrt{x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c}',
        condition: 'S_1 > 0',
        meaning: 'Distance from external point P to either point of tangency.',
      },
      {
        id: 'chord-length-circle',
        title: 'Length of Intercepted Chord',
        latex: '\\text{Length} = 2\\sqrt{r^2 - d^2}',
        condition: 'd < r',
        meaning: 'd is perpendicular distance from center to the line.',
      },
    ],
    visualKey: 'circle-properties-lab',
    visualCaption:
      'Circle Properties Lab: inspect position of test point P, compute tangent length sqrt(S1), test line-circle distance d vs r, and observe chord length 2*sqrt(r^2 - d^2).',
    propertiesAndPatterns: [
      'Two tangents can be drawn from an external point (S_1 > 0); their lengths are equal: L_1 = L_2 = sqrt(S_1).',
      'Exactly one tangent exists at a point on the circle (S_1 = 0).',
      'No real tangents can be drawn from an interior point (S_1 < 0).',
      'The angle between two tangents from external point is 2θ where tan θ = r / sqrt(S_1).',
      'Director circle is the locus of intersection of perpendicular tangents: x^2 + y^2 = 2r^2 (radius is r*sqrt(2)).',
    ],
    shortcuts: [
      {
        title: 'Chord Length via Distance d',
        technique: 'Never solve the quadratic intersection between line and circle to find chord length! Compute distance from center d = |c|/sqrt(1+m^2), then Chord = 2*sqrt(r^2 - d^2). 10x faster.',
        latex: '\\text{Chord} = 2\\sqrt{r^2 - d^2}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the length of the chord cut off by x + y - 2 = 0 on circle x^2 + y^2 = 16.',
        steps: [
          'Center is (0, 0), radius r = 4.',
          'Perpendicular distance d = |0 + 0 - 2| / sqrt(1^2 + 1^2) = 2 / sqrt(2) = sqrt(2).',
          'Chord length = 2 * sqrt(r^2 - d^2) = 2 * sqrt(16 - 2) = 2 * sqrt(14).',
        ],
        takeaway: 'Chord length is 2√14 units.',
      },
    ],
    traps: [
      {
        id: 'trap-10-chord-vs-tangent',
        trap: 'Using T = 0 as a tangent equation when P(x_1, y_1) is outside the circle.',
        whyWrong: 'When P is outside the circle, T = 0 represents the Chord of Contact, NOT a tangent line!',
        correction: 'T = 0 is a tangent only if P lies ON the circle (S_1 = 0). If outside, it is the chord joining the two contact points.',
      },
    ],
    rapidRecall: [
      'S_1 > 0: outside, S_1 = 0: on, S_1 < 0: inside',
      'Tangent length: L = sqrt(S_1)',
      'Chord length: 2*sqrt(r^2 - d^2)',
      'Tangent slope form: y = mx ± r*sqrt(1 + m^2)',
      'Director circle: x^2 + y^2 = 2r^2',
    ],
  },

  // ── Module 11: Parabola: standard equations and properties ─────────────────
  {
    id: 'coord-mod-11',
    number: 11,
    title: 'Parabola: The 4 Standard Forms & Structural Properties',
    shortTitle: 'Parabola Standard Forms',
    priority: 'Very High',
    category: 'Parabola',
    estimatedMinutes: 14,
    conceptSnapshot:
      'A parabola is the locus of a point moving such that its distance from focus S equals its distance from directrix L (eccentricity e = 1). The 4 standard orientations centered at vertex (0, 0) are: (1) y^2 = 4ax (opens right), (2) y^2 = -4ax (opens left), (3) x^2 = 4ay (opens up), and (4) x^2 = -4ay (opens down). The latus rectum has length 4a across all forms.',
    definitions: [
      {
        term: 'Parabola',
        symbol: 'e = 1',
        definition:
          'Conic section whose eccentricity is strictly 1: SP = PM for every point P on the curve.',
      },
      {
        term: 'Focus and Directrix',
        definition:
          'The fixed point S is the focus; the fixed line L is the directrix.',
      },
      {
        term: 'Latus Rectum of Parabola',
        definition:
          'The focal chord perpendicular to the axis of symmetry. Its length is 4a, and its midpoint is the focus.',
      },
      {
        term: 'Vertex',
        definition:
          'The point where the parabola intersects its axis of symmetry; it is the midpoint between focus and directrix.',
      },
    ],
    formulas: [
      {
        id: 'parabola-right',
        title: '1. Standard Form (Opens Right)',
        latex: 'y^2 = 4ax \\quad (a > 0)',
        meaning: 'Focus (a, 0), Directrix x = -a, Vertex (0, 0), Axis y = 0, Latus Rectum = 4a.',
      },
      {
        id: 'parabola-left',
        title: '2. Standard Form (Opens Left)',
        latex: 'y^2 = -4ax \\quad (a > 0)',
        meaning: 'Focus (-a, 0), Directrix x = a, Vertex (0, 0), Axis y = 0, Latus Rectum = 4a.',
      },
      {
        id: 'parabola-up',
        title: '3. Standard Form (Opens Up)',
        latex: 'x^2 = 4ay \\quad (a > 0)',
        meaning: 'Focus (0, a), Directrix y = -a, Vertex (0, 0), Axis x = 0, Latus Rectum = 4a.',
      },
      {
        id: 'parabola-down',
        title: '4. Standard Form (Opens Down)',
        latex: 'x^2 = -4ay \\quad (a > 0)',
        meaning: 'Focus (0, -a), Directrix y = a, Vertex (0, 0), Axis x = 0, Latus Rectum = 4a.',
      },
    ],
    visualKey: 'parabola-lab',
    visualCaption:
      'The 4 Standard Parabolas: switch orientations between y² = ±4ax and x² = ±4ay, adjust focal parameter a, and observe focus S, directrix, vertex, and latus rectum chord.',
    propertiesAndPatterns: [
      'Vertex is the origin (0, 0) for all standard forms.',
      'Distance from Vertex to Focus is a; distance from Vertex to Directrix is also a.',
      'Endpoints of Latus Rectum for y^2 = 4ax are (a, 2a) and (a, -2a).',
      'Focal distance of any point P(x_1, y_1) on y^2 = 4ax is SP = x_1 + a.',
      'The parabola is symmetric about its axis; does not extend past vertex.',
    ],
    shortcuts: [
      {
        title: 'Instant a and Focus Identifier',
        technique: 'In y^2 = 12x, 4a = 12 => a = 3. Since y is squared and x is positive, it opens right: Focus is (3, 0), directrix x = -3. In x^2 = -8y, 4a = 8 => a = 2. Opens down: Focus is (0, -2), directrix y = 2.',
        latex: 'a = \\frac{\\text{linear coefficient}}{4}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the focus, directrix and latus rectum of y^2 = -16x.',
        steps: [
          'Standard form y^2 = -4ax => 4a = 16 => a = 4.',
          'Opens left along x-axis.',
          'Focus is (-a, 0) = (-4, 0).',
          'Directrix is x = a => x = 4.',
          'Length of Latus Rectum = 4a = 16.',
        ],
        takeaway: 'Focus (-4, 0), Directrix x = 4, Latus Rectum = 16.',
      },
    ],
    traps: [
      {
        id: 'trap-11-lr-sign',
        trap: 'Saying length of latus rectum of y^2 = -8x is -8.',
        whyWrong: 'Length is a geometric distance and must always be positive. 4a = 8.',
        correction: 'Length of latus rectum is always |4a| = 8.',
      },
      {
        id: 'trap-11-axis-confusion',
        trap: 'Confusing y^2 = 4ax (axis y = 0) with x^2 = 4ay (axis x = 0).',
        whyWrong: 'The squared variable is perpendicular to the axis of symmetry.',
        correction: 'y^2 => axis is horizontal (y = 0); x^2 => axis is vertical (x = 0).',
      },
    ],
    rapidRecall: [
      'y^2 = 4ax: Focus (a, 0), Directrix x = -a',
      'y^2 = -4ax: Focus (-a, 0), Directrix x = a',
      'x^2 = 4ay: Focus (0, a), Directrix y = -a',
      'x^2 = -4ay: Focus (0, -a), Directrix y = a',
      'Length of Latus Rectum = 4a for all forms',
    ],
  },

  // ── Module 12: Parabola: graphical and analytical applications ─────────────
  {
    id: 'coord-mod-12',
    number: 12,
    title: 'Parabola: Parametric Coordinates, Focal Chords & Tangents',
    shortTitle: 'Parabola Applications',
    priority: 'Very High',
    category: 'Parabola',
    estimatedMinutes: 14,
    conceptSnapshot:
      'Any point on y^2 = 4ax can be parameterized as (at^2, 2at). If a focal chord has endpoints at parameters t_1 and t_2, then t_1 t_2 = -1. The length of a focal chord with parameter t is a(t + 1/t)^2, whose minimum value is 4a (the latus rectum at t = ±1). Tangent in slope form: y = mx + a/m; in point form: yy_1 = 2a(x + x_1); in parametric form: ty = x + at^2.',
    definitions: [
      {
        term: 'Parametric Coordinates of Parabola',
        symbol: '(at^2, 2at)',
        definition:
          'Universal single-parameter representation of points on y^2 = 4ax for parameter t ∈ ℝ.',
      },
      {
        term: 'Focal Chord',
        definition:
          'Any chord of the parabola that passes through its focus S(a, 0).',
      },
      {
        term: 'Tangent in Slope Form',
        symbol: 'y = mx + \\frac{a}{m}',
        definition:
          'Condition of tangency for line y = mx + c with y^2 = 4ax is c = a/m.',
        condition: 'm \\neq 0',
      },
    ],
    formulas: [
      {
        id: 'focal-chord-cond',
        title: 'Focal Chord Endpoints Relation',
        latex: 't_1 t_2 = -1 \\iff t_2 = -\\frac{1}{t_1}',
        meaning: 'If P(at_1^2, 2at_1) and Q(at_2^2, 2at_2) are ends of a focal chord, their parameters multiply to -1.',
      },
      {
        id: 'focal-chord-length',
        title: 'Length of Focal Chord',
        latex: '\\text{Length} = a\\left(t + \\frac{1}{t}\\right)^2 = a\\left(t - \\frac{1}{t}\\right)^2 + 4a \\ge 4a',
        meaning: 'Minimum length is 4a, achieved when t = ±1 (the latus rectum).',
      },
      {
        id: 'parabola-tangent-slope',
        title: 'Tangent in Slope Form',
        latex: 'y = mx + \\frac{a}{m} \\quad (m \\neq 0)',
        meaning: 'Line y = mx + c is tangent to y^2 = 4ax if and only if c = a/m.',
      },
      {
        id: 'parabola-tangent-param',
        title: 'Tangent in Parametric Form',
        latex: 't y = x + a t^2',
        meaning: 'Slope of tangent at parameter t is 1/t.',
      },
    ],
    visualKey: 'parabola-properties-lab',
    visualCaption:
      'Parabola Applications Lab: adjust parameter t of point P(at², 2at), observe focal chord PQ satisfying t1*t2 = -1, inspect chord length a(t + 1/t)², and view tangent line ty = x + at².',
    propertiesAndPatterns: [
      'Semi-latus rectum (2a) is the harmonic mean of the segments of any focal chord: 1/SP + 1/SQ = 1/a.',
      'Tangents at endpoints of any focal chord intersect at right angles (90°) on the directrix x = -a.',
      'The locus of intersection of perpendicular tangents to a parabola is its directrix (Director Circle of parabola is its directrix!).',
      'The circle described on any focal chord as diameter touches the directrix.',
    ],
    shortcuts: [
      {
        title: 'Harmonic Mean Property of Focal Segments',
        technique: 'If a focal chord is divided into segments of lengths l_1 and l_2 by the focus S, then 2/(1/l_1 + 1/l_2) = 2a => 1/l_1 + 1/l_2 = 1/a. Tested frequently in IISER IAT.',
        latex: '\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}',
      },
    ],
    microExamples: [
      {
        prompt: 'If one end of a focal chord of y^2 = 8x is (8, 8), find the coordinates of the other end.',
        steps: [
          '4a = 8 => a = 2.',
          'Point P is (at_1^2, 2at_1) = (8, 8) => 2at_1 = 8 => 2(2)t_1 = 8 => t_1 = 2.',
          'Other end Q has parameter t_2 = -1/t_1 = -1/2.',
          'Q = (at_2^2, 2at_2) = (2(-1/2)^2, 2(2)(-1/2)) = (2(1/4), -2) = (1/2, -2).',
        ],
        takeaway: 'Other end of the focal chord is (1/2, -2).',
      },
    ],
    traps: [
      {
        id: 'trap-12-tangent-slope-zero',
        trap: 'Using y = mx + a/m when slope m = 0.',
        whyWrong: 'a/m produces division by zero. The tangent with m = 0 is the axis tangent at vertex: x = 0 (vertical tangent).',
        correction: 'y = mx + a/m is valid only for m ≠ 0.',
      },
    ],
    rapidRecall: [
      'Parametric point: (at^2, 2at)',
      'Focal chord: t_1 * t_2 = -1',
      'Focal chord length: a(t + 1/t)^2 >= 4a',
      'Harmonic mean: 1/SP + 1/SQ = 1/a',
      'Perpendicular tangents intersect on the directrix x = -a',
    ],
  },

  // ── Module 13: Ellipse: standard equations and properties ──────────────────
  {
    id: 'coord-mod-13',
    number: 13,
    title: 'Ellipse: Standard Forms, Geometry & String Property',
    shortTitle: 'Ellipse Standard Forms',
    priority: 'Very High',
    category: 'Ellipse',
    estimatedMinutes: 14,
    conceptSnapshot:
      'An ellipse is the locus of a point whose sum of distances from two fixed foci S and S\' is constant: SP + S\'P = 2a (String Property). Standard form: x^2/a^2 + y^2/b^2 = 1. If a > b (horizontal): major axis = 2a, minor axis = 2b, foci at (±c, 0) with c^2 = a^2 - b^2, eccentricity e = c/a in (0, 1), directrices x = ±a/e, and latus rectum length 2b^2/a. If b > a (vertical), axes swap roles.',
    definitions: [
      {
        term: 'Ellipse',
        symbol: '0 < e < 1',
        definition:
          'Conic section with eccentricity strictly between 0 and 1, formed by cutting a cone across a single nappe.',
      },
      {
        term: 'String / Focal Property',
        symbol: 'SP + S\'P = 2a',
        definition:
          'The sum of focal distances of any point on the ellipse is constant and equal to the length of the major axis 2a.',
      },
      {
        term: 'Auxiliary Circle',
        symbol: 'x^2 + y^2 = a^2',
        definition:
          'The circle described on the major axis of the ellipse as diameter. Parametric point is P(a cos θ, b sin θ) where θ is the eccentric angle.',
      },
    ],
    formulas: [
      {
        id: 'ellipse-standard-horiz',
        title: 'Standard Form (Horizontal: a > b)',
        latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1',
        condition: 'a > b',
        meaning: 'Major axis 2a along x-axis, minor axis 2b along y-axis.',
      },
      {
        id: 'ellipse-eccentricity',
        title: 'Eccentricity & Focal Distance Formula',
        latex: 'c^2 = a^2 - b^2 \\iff b^2 = a^2(1 - e^2) \\iff e = \\sqrt{1 - \\frac{b^2}{a^2}}',
        meaning: 'Relates semi-major a, semi-minor b, and eccentricity e.',
        commonMistake: 'Writing b^2 = a^2(e^2 - 1) which is for hyperbola. For ellipse, e < 1 so 1 - e^2 > 0.',
      },
      {
        id: 'ellipse-lr',
        title: 'Length of Latus Rectum',
        latex: '\\text{LR} = \\frac{2b^2}{a}',
        condition: 'a > b',
        meaning: 'Length of focal chord perpendicular to major axis.',
      },
      {
        id: 'ellipse-tangent-slope',
        title: 'Condition of Tangency & Slope Form',
        latex: 'y = mx \\pm \\sqrt{a^2 m^2 + b^2} \\iff c^2 = a^2 m^2 + b^2',
        meaning: 'Line y = mx + c is tangent to x^2/a^2 + y^2/b^2 = 1.',
      },
      {
        id: 'ellipse-director-circle',
        title: 'Director Circle of Ellipse',
        latex: 'x^2 + y^2 = a^2 + b^2',
        meaning: 'Locus of intersection of mutually perpendicular tangents to the ellipse.',
      },
    ],
    visualKey: 'ellipse-lab',
    visualCaption:
      'Ellipse Geometry Lab: adjust semi-major axis a and semi-minor axis b, toggle horizontal vs vertical orientation, inspect foci S and S\', directrices x = ±a/e, and verify constant focal sum SP + S\'P = 2a.',
    propertiesAndPatterns: [
      'Focal sum is constant: SP + S\'P = 2a for any point P on the ellipse.',
      'Focal distance SP = a - e x_1 and S\'P = a + e x_1.',
      'Parametric coordinates: (a cos θ, b sin θ) where θ is eccentric angle in [0, 2π).',
      'Area of ellipse = π * a * b.',
      'If a = b, ellipse becomes a circle x^2 + y^2 = a^2 with e = 0 and foci coincident at (0, 0).',
    ],
    shortcuts: [
      {
        title: 'Instant Eccentricity from Standard Form',
        technique: 'In 9x^2 + 16y^2 = 144 => x^2/16 + y^2/9 = 1. a^2 = 16, b^2 = 9. e = sqrt(1 - 9/16) = sqrt(7/16) = sqrt(7)/4.',
        latex: 'e = \\sqrt{1 - \\frac{\\text{smaller denominator}}{\\text{larger denominator}}}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the eccentricity, foci and latus rectum of x^2/25 + y^2/9 = 1.',
        steps: [
          'a^2 = 25 => a = 5; b^2 = 9 => b = 3. a > b (horizontal).',
          'c = sqrt(a^2 - b^2) = sqrt(25 - 9) = sqrt(16) = 4.',
          'Eccentricity e = c/a = 4/5 = 0.8.',
          'Foci are (±c, 0) = (±4, 0).',
          'Latus Rectum = 2b^2/a = 2(9)/5 = 18/5 = 3.6.',
        ],
        takeaway: 'e = 4/5, Foci (±4, 0), Latus Rectum = 18/5.',
      },
    ],
    traps: [
      {
        id: 'trap-13-vertical-ellipse-lr',
        trap: 'Computing latus rectum of x^2/9 + y^2/25 = 1 as 2(25)/3 = 50/3.',
        whyWrong: 'Here b^2 = 25 > a^2 = 9, so it is a vertical ellipse! Semi-major is b = 5, semi-minor is a = 3.',
        correction: 'For vertical ellipse (b > a), Latus Rectum is 2a^2/b = 2(9)/5 = 18/5.',
        latex: '\\text{LR} = \\frac{2a^2}{b}',
      },
    ],
    rapidRecall: [
      'Standard: x^2/a^2 + y^2/b^2 = 1',
      'c^2 = a^2 - b^2, e = c/a = sqrt(1 - b^2/a^2) < 1',
      'Foci (±c, 0), Directrices x = ±a/e',
      'String property: SP + S\'P = 2a',
      'Latus Rectum = 2b^2/a; Area = π a b; Director circle = x^2 + y^2 = a^2 + b^2',
    ],
  },

  // ── Module 14: Hyperbola: standard equations and properties ────────────────
  {
    id: 'coord-mod-14',
    number: 14,
    title: 'Hyperbola: Standard Forms, Asymptotes & Rectangular Hyperbola',
    shortTitle: 'Hyperbola Standard Forms',
    priority: 'Very High',
    category: 'Hyperbola',
    estimatedMinutes: 14,
    conceptSnapshot:
      'A hyperbola is the locus of a point whose absolute difference of distances from two foci is constant: |SP - S\'P| = 2a (eccentricity e > 1). Standard form: x^2/a^2 - y^2/b^2 = 1. Features two separate branches, foci at (±c, 0) with c^2 = a^2 + b^2, directrices x = ±a/e, and asymptotes y = ±(b/a)x. When a = b, the hyperbola is rectangular (or equilateral) with e = √2 and mutually perpendicular asymptotes.',
    definitions: [
      {
        term: 'Hyperbola',
        symbol: 'e > 1',
        definition:
          'Conic section whose eccentricity is strictly greater than 1, cutting both nappes of a double cone.',
      },
      {
        term: 'Focal Difference Property',
        symbol: '|SP - S\'P| = 2a',
        definition:
          'The difference of the distances of any point on the hyperbola from the two foci is constant and equals the transverse axis length 2a.',
      },
      {
        term: 'Asymptotes of Hyperbola',
        symbol: 'y = \\pm \\frac{b}{a}x',
        definition:
          'Straight lines passing through the center that the hyperbola approaches asymptotically at infinity without intersecting.',
      },
      {
        term: 'Rectangular (Equilateral) Hyperbola',
        symbol: 'x^2 - y^2 = a^2 \\iff xy = c^2',
        definition:
          'A hyperbola with equal transverse and conjugate semi-axes (a = b). Its eccentricity is always √2, and its asymptotes are perpendicular.',
      },
    ],
    formulas: [
      {
        id: 'hyperbola-standard',
        title: 'Standard Form of Hyperbola',
        latex: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1',
        meaning: 'Transverse axis along x-axis (length 2a), conjugate axis along y-axis (length 2b).',
      },
      {
        id: 'hyperbola-eccentricity',
        title: 'Eccentricity & Focal Distance Formula',
        latex: 'c^2 = a^2 + b^2 \\iff b^2 = a^2(e^2 - 1) \\iff e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1',
        meaning: 'Relates semi-transverse a, semi-conjugate b, and eccentricity e.',
      },
      {
        id: 'hyperbola-asymptotes',
        title: 'Equations of Asymptotes',
        latex: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0 \\iff y = \\pm \\frac{b}{a}x',
        meaning: 'Combined equation differs from hyperbola equation only in the constant term (0 instead of 1).',
      },
      {
        id: 'hyperbola-tangent-slope',
        title: 'Condition of Tangency & Slope Form',
        latex: 'y = mx \\pm \\sqrt{a^2 m^2 - b^2} \\iff c^2 = a^2 m^2 - b^2',
        condition: 'a^2 m^2 > b^2',
        meaning: 'Line y = mx + c is tangent to x^2/a^2 - y^2/b^2 = 1.',
      },
      {
        id: 'hyperbola-director-circle',
        title: 'Director Circle of Hyperbola',
        latex: 'x^2 + y^2 = a^2 - b^2',
        condition: 'a > b',
        meaning: 'Locus of intersection of perpendicular tangents. Real only if a > b; empty if a < b; point if a = b.',
      },
    ],
    visualKey: 'hyperbola-lab',
    visualCaption:
      'Hyperbola Lab: explore two disconnected branches, adjust semi-axes a and b, view asymptotes y = ±(b/a)x, toggle rectangular hyperbola mode (e = √2), and verify focal difference |SP - S\'P| = 2a.',
    propertiesAndPatterns: [
      'Two disconnected branches; no real points exist between x = -a and x = a.',
      'Focal difference is constant: |SP - S\'P| = 2a.',
      'Focal distances: SP = e x_1 - a and S\'P = e x_1 + a for points on right branch.',
      'Combined equation of asymptotes is x^2/a^2 - y^2/b^2 = 0.',
      'For rectangular hyperbola a = b: e = sqrt(1 + a^2/a^2) = sqrt(2).',
      'Rotated rectangular hyperbola with coordinate axes as asymptotes: xy = c^2, where c^2 = a^2/2.',
    ],
    shortcuts: [
      {
        title: 'Instant Eccentricity of Rectangular Hyperbola',
        technique: 'Any rectangular hyperbola x^2 - y^2 = a^2 or xy = c^2 has eccentricity exactly equal to sqrt(2). Never needs calculation.',
        latex: 'e = \\sqrt{2}',
      },
    ],
    microExamples: [
      {
        prompt: 'Find the eccentricity, foci and asymptotes of x^2/16 - y^2/9 = 1.',
        steps: [
          'a^2 = 16 => a = 4; b^2 = 9 => b = 3.',
          'c = sqrt(a^2 + b^2) = sqrt(16 + 9) = sqrt(25) = 5.',
          'e = c/a = 5/4 = 1.25.',
          'Foci are (±c, 0) = (±5, 0).',
          'Asymptotes are y = ±(b/a)x => y = ±(3/4)x.',
        ],
        takeaway: 'e = 5/4, Foci (±5, 0), Asymptotes y = ±(3/4)x.',
      },
    ],
    traps: [
      {
        id: 'trap-14-connecting-branches',
        trap: 'Connecting the two branches of a hyperbola through x = 0.',
        whyWrong: 'Hyperbola has no real points for -a < x < a. The branches are strictly disconnected.',
        correction: 'Always draw two separate, disjoint curves asymptotic to y = ±(b/a)x.',
      },
      {
        id: 'trap-14-sign-eccentricity',
        trap: 'Writing e = sqrt(1 - b^2/a^2) for hyperbola.',
        whyWrong: 'That is for ellipse! Since e > 1 for hyperbola, the formula is e = sqrt(1 + b^2/a^2).',
        correction: 'Hyperbola uses PLUS: e = sqrt(1 + b^2/a^2) > 1.',
        latex: 'e = \\sqrt{1 + \\frac{b^2}{a^2}}',
      },
    ],
    rapidRecall: [
      'Standard: x^2/a^2 - y^2/b^2 = 1',
      'c^2 = a^2 + b^2, e = c/a = sqrt(1 + b^2/a^2) > 1',
      'Foci (±c, 0), Directrices x = ±a/e',
      'Asymptotes: y = ±(b/a)x',
      'Rectangular hyperbola: a = b, e = √2, xy = c^2',
    ],
  },

  // ── Module 15: Conic comparison and combined analytical techniques ─────────
  {
    id: 'coord-mod-15',
    number: 15,
    title: 'Master Conic Comparison, Second-Degree Classification & Synthesis',
    shortTitle: 'Conic Comparison & Synthesis',
    priority: 'Very High',
    category: 'Synthesis',
    estimatedMinutes: 15,
    conceptSnapshot:
      'The general second-degree equation ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0 represents all conics. The discriminant Δ = abc + 2fgh - af^2 - bg^2 - ch^2 and the invariant h^2 - ab classify every curve: if Δ = 0, degenerate (pair of lines if h^2 - ab > 0, single point if h^2 - ab < 0, parallel lines if h^2 - ab = 0). If Δ ≠ 0, non-degenerate: Circle if a = b, h = 0; Parabola if h^2 - ab = 0; Ellipse if h^2 - ab < 0; Hyperbola if h^2 - ab > 0 (Rectangular if a + b = 0).',
    definitions: [
      {
        term: 'General Second-Degree Equation',
        symbol: 'ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0',
        definition:
          'The most general polynomial equation of degree 2 in two variables, describing all conics in arbitrary orientation and translation.',
      },
      {
        term: 'Discriminant (Delta)',
        symbol: '\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix}',
        definition:
          'Determinant of the 3x3 symmetric matrix associated with the second-degree curve: Δ = abc + 2fgh - af^2 - bg^2 - ch^2.',
      },
      {
        term: 'Second Invariant',
        symbol: 'h^2 - ab',
        definition:
          'Invariant under translation and rotation of axes, determining the type of conic (parabolic = 0, elliptic < 0, hyperbolic > 0).',
      },
    ],
    formulas: [
      {
        id: 'delta-formula',
        title: '3x3 Discriminant Determinant',
        latex: '\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = abc + 2fgh - af^2 - bg^2 - ch^2',
        meaning: 'Δ = 0 implies degenerate conic; Δ ≠ 0 implies non-degenerate conic.',
      },
      {
        id: 'conic-master-rules',
        title: 'Classification Rules (When Δ ≠ 0)',
        latex: '\\begin{cases} a = b \\text{ and } h = 0 & \\implies \\text{Circle } (e = 0) \\\\ h^2 - ab = 0 & \\implies \\text{Parabola } (e = 1) \\\\ h^2 - ab < 0 & \\implies \\text{Ellipse } (0 < e < 1) \\\\ h^2 - ab > 0 & \\implies \\text{Hyperbola } (e > 1) \\\\ h^2 - ab > 0 \\text{ and } a + b = 0 & \\implies \\text{Rectangular Hyperbola } (e = \\sqrt{2}) \\end{cases}',
        condition: '\\Delta \\neq 0',
        meaning: 'Exhaustive classification of all non-degenerate conic sections.',
      },
    ],
    visualKey: 'conic-comparison-lab',
    visualCaption:
      'Master Conic Classifier & Decision Tree: input second-degree coefficients, compute Δ and h² - ab, test presets (Circle, Parabola, Ellipse, Hyperbola, Rectangular, Pair of Lines), and navigate the 10-node decision tree.',
    propertiesAndPatterns: [
      'Eccentricity hierarchy: Circle (0) < Ellipse (0 < e < 1) < Parabola (1) < Hyperbola (> 1) < Rectangular Hyperbola (√2).',
      'Tangency condition comparison: Circle y = mx ± r*sqrt(1+m^2); Parabola y = mx + a/m; Ellipse y = mx ± sqrt(a^2 m^2 + b^2); Hyperbola y = mx ± sqrt(a^2 m^2 - b^2).',
      'Director circle comparison: Circle x^2 + y^2 = 2r^2; Parabola directrix x = -a; Ellipse x^2 + y^2 = a^2 + b^2; Hyperbola x^2 + y^2 = a^2 - b^2.',
      'Completing the square eliminates linear terms when h = 0: a(x + g/a)^2 + b(y + f/b)^2 = g^2/a + f^2/b - c.',
    ],
    shortcuts: [
      {
        title: '3-Second Conic Identification Test',
        technique: 'Given Ax^2 + By^2 + ... = 0 with no xy term (h = 0): If A = B > 0 => Circle. If one variable squared, other linear => Parabola. If A, B have SAME sign and A ≠ B => Ellipse. If A, B have OPPOSITE signs => Hyperbola.',
        latex: 'h = 0 \\implies \\text{Inspect signs of } A \\text{ and } B',
      },
    ],
    microExamples: [
      {
        prompt: 'Identify the curve 4x^2 - 9y^2 - 16x + 54y - 101 = 0.',
        steps: [
          'No xy term => h = 0.',
          'Coefficient of x^2 is +4; coefficient of y^2 is -9 (opposite signs!).',
          'Complete squares: 4(x^2 - 4x + 4) - 9(y^2 - 6y + 9) = 101 + 16 - 81.',
          '4(x - 2)^2 - 9(y - 3)^2 = 36.',
          'Divide by 36: (x - 2)^2 / 9 - (y - 3)^2 / 4 = 1.',
        ],
        takeaway: 'This is a hyperbola centered at (2, 3) with a^2 = 9 and b^2 = 4.',
      },
    ],
    traps: [
      {
        id: 'trap-15-delta-check',
        trap: 'Classifying a second-degree equation as an ellipse solely because h^2 - ab < 0.',
        whyWrong: 'If Δ = 0, h^2 - ab < 0 represents a single point (e.g. x^2 + y^2 = 0), not an ellipse!',
        correction: 'Always verify Δ ≠ 0 before classifying into non-degenerate conics.',
      },
    ],
    rapidRecall: [
      'Δ = abc + 2fgh - af^2 - bg^2 - ch^2',
      'Δ = 0: Degenerate (pair of lines, point)',
      'Δ ≠ 0: h² - ab = 0 (Parabola), < 0 (Ellipse), > 0 (Hyperbola)',
      'Circle: a = b, h = 0; Rectangular hyperbola: a + b = 0',
      'e: Circle 0, Ellipse (0,1), Parabola 1, Hyperbola >1, Rect. √2',
    ],
  },
];
