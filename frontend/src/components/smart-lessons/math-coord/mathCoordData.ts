export interface MathCoordModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
}

export const MATH_COORD_MODULES: MathCoordModuleMeta[] = [
  {
    id: 'module-01-cartesian',
    moduleNumber: 1,
    slug: 'cartesian-plane',
    shortTitle: 'Cartesian Plane',
    title: 'Cartesian Geometry Foundations — Coordinates, Distance and Position in a Plane',
    subtitle: 'Rectangular axes, abscissa and ordinate, four quadrants, distance formula derivation, midpoint, and geometric loci.',
    readTimeMinutes: 18,
  },
  {
    id: 'module-02-origin-shift',
    moduleNumber: 2,
    slug: 'origin-shifting',
    shortTitle: 'Origin Shifting',
    title: 'Coordinate Transformations — Translating the Origin Without Rotating the Axes',
    subtitle: 'Derivation of X = x - h, Y = y - k, curve transformation F(X + h, Y + k) = 0, and invariant geometric properties.',
    readTimeMinutes: 20,
  },
  {
    id: 'module-03-slope-angle',
    moduleNumber: 3,
    slug: 'slope-angle',
    shortTitle: 'Slope & Angle',
    title: 'Slope and Inclination — Understanding the Direction of Straight Lines',
    subtitle: 'Inclination angle, slope m = tan(theta), undefined vertical slopes, angle between lines, and parallel/perpendicular laws.',
    readTimeMinutes: 20,
  },
  {
    id: 'module-04-line-forms',
    moduleNumber: 4,
    slug: 'line-equations',
    shortTitle: 'Line Equations',
    title: 'Equations of Straight Lines — Deriving Every Important Representation',
    subtitle: 'Horizontal/vertical, point-slope, slope-intercept, two-point, intercept, normal form x cos(alpha) + y sin(alpha) = p, and parametric form.',
    readTimeMinutes: 24,
  },
  {
    id: 'module-05-general-line',
    moduleNumber: 5,
    slug: 'general-equation',
    shortTitle: 'General Equation',
    title: 'General Linear Equation — Algebraic Representation and Geometric Properties',
    subtitle: 'Ax + By + C = 0, normal and direction vectors, intercepts, angle, parallel/coincident/perpendicular criteria, and intersection.',
    readTimeMinutes: 22,
  },
  {
    id: 'module-06-distance',
    moduleNumber: 6,
    slug: 'point-line-distance',
    shortTitle: 'Point-Line Distance',
    title: 'Perpendicular Distance — Derivation, Projection and Geometrical Applications',
    subtitle: 'Normal-projection derivation of |Ax0 + By0 + C|/sqrt(A^2 + B^2), signed distance, foot of perpendicular, and parallel line gap.',
    readTimeMinutes: 22,
  },
  {
    id: 'module-07-conics-intro',
    moduleNumber: 7,
    slug: 'conic-sections',
    shortTitle: 'Conic Sections',
    title: 'Geometry of Conic Sections — How a Cone Generates Circles, Ellipses, Parabolas and Hyperbolas',
    subtitle: '3D double-cone sections, angle classification (alpha vs beta), degenerate point/line/pair of lines, and focus-directrix eccentricity.',
    readTimeMinutes: 25,
  },
  {
    id: 'module-08-circle',
    moduleNumber: 8,
    slug: 'circle',
    shortTitle: 'Circle',
    title: 'Circle — Locus, Standard Equation and General Equation',
    subtitle: 'Standard equation (x - h)^2 + (y - k)^2 = r^2, general form x^2 + y^2 + 2gx + 2fy + c = 0, real/point/empty loci, and diameter form.',
    readTimeMinutes: 24,
  },
  {
    id: 'module-09-parabola',
    moduleNumber: 9,
    slug: 'parabola',
    shortTitle: 'Parabola',
    title: 'Parabola — Focus, Directrix, Standard Equations and Geometrical Properties',
    subtitle: 'PF = PD derivation, all 4 standard orientations, latus rectum 4a, parametric coordinates, shifted vertices, and reflector properties.',
    readTimeMinutes: 26,
  },
  {
    id: 'module-10-ellipse',
    moduleNumber: 10,
    slug: 'ellipse',
    shortTitle: 'Ellipse',
    title: 'Ellipse — Two Foci, Eccentricity, Standard Equations and Geometrical Properties',
    subtitle: 'PF1 + PF2 = 2a derivation, c^2 = a^2 - b^2, horizontal vs vertical orientation, eccentricity 0 <= e < 1, directrices, latus rectum, and area pi ab.',
    readTimeMinutes: 28,
  },
  {
    id: 'module-11-hyperbola',
    moduleNumber: 11,
    slug: 'hyperbola',
    shortTitle: 'Hyperbola',
    title: 'Hyperbola — Two Branches, Foci, Eccentricity and Asymptotes',
    subtitle: '|PF1 - PF2| = 2a derivation, c^2 = a^2 + b^2, e > 1, latus rectum, asymptotes y = +-(b/a)x, rectangular hyperbola, and shifted branches.',
    readTimeMinutes: 28,
  },
  {
    id: 'module-12-applications',
    moduleNumber: 12,
    slug: 'conic-geometry',
    shortTitle: 'Conic Geometry',
    title: 'Conic Section Synthesis — Comparing Equations, Geometric Properties and Mathematical Applications',
    subtitle: 'Unified comparison of equations, eccentricities, focal laws, degenerate equations, translation standardization, and physical applications.',
    readTimeMinutes: 24,
  },
];

export const CONCEPTS = MATH_COORD_MODULES;
