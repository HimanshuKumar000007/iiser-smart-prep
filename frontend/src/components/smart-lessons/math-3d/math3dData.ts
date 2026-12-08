export interface Math3DModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
}

export const MATH_3D_MODULES: Math3DModuleMeta[] = [
  {
    id: 'm1-axes-planes',
    moduleNumber: 1,
    slug: 'axes-planes',
    shortTitle: 'Axes & Octants',
    title: 'Three-Dimensional Coordinate Axes and Planes',
    subtitle: 'Right-handed axes, XY/YZ/XZ coordinate planes, and octant sign geometry.',
    readTimeMinutes: 9,
  },
  {
    id: 'm2-distance-3d',
    moduleNumber: 2,
    slug: 'distance-3d',
    shortTitle: 'Distance in Space',
    title: 'Distance Between Points in Space',
    subtitle: 'Space diagonal Pythagorean derivation and 3D collinearity & sphere loci.',
    readTimeMinutes: 10,
  },
  {
    id: 'm3-section-3d',
    moduleNumber: 3,
    slug: 'section-3d',
    shortTitle: 'Section Formula',
    title: 'Section Formula in Three Dimensions',
    subtitle: 'Internal/external division, midpoints, and centroid/coordinate-plane ratios.',
    readTimeMinutes: 10,
  },
  {
    id: 'm4-dcs-drs',
    moduleNumber: 4,
    slug: 'dcs-drs',
    shortTitle: 'DCs & DRs',
    title: 'Direction Cosines and Direction Ratios of a Line',
    subtitle: 'Direction angles (α, β, γ), identity l² + m² + n² = 1, and unit vector normalization.',
    readTimeMinutes: 11,
  },
  {
    id: 'm5-line-equations',
    moduleNumber: 5,
    slug: 'line-equations',
    shortTitle: 'Line Equations',
    title: 'Vector and Cartesian Equations of a Line',
    subtitle: 'Parametric r = a + λb, two-point forms, and zero-denominator axis-parallel lines.',
    readTimeMinutes: 12,
  },
  {
    id: 'm6-angle-lines',
    moduleNumber: 6,
    slug: 'angle-lines',
    shortTitle: 'Angle of Lines',
    title: 'Angle Between Two Lines',
    subtitle: 'Acute angle via direction vectors/cosines and orthogonality/parallelism criteria.',
    readTimeMinutes: 10,
  },
  {
    id: 'm7-skew-coplanar',
    moduleNumber: 7,
    slug: 'skew-coplanar',
    shortTitle: 'Skew & Coplanar',
    title: 'Parallel, Intersecting, Coplanar and Skew Lines',
    subtitle: 'Non-coplanar 3D geometry and scalar triple product coplanarity determinant.',
    readTimeMinutes: 11,
  },
  {
    id: 'm8-shortest-distance',
    moduleNumber: 8,
    slug: 'shortest-distance',
    shortTitle: 'Shortest Distance',
    title: 'Shortest Distance Between Two Lines',
    subtitle: 'Common perpendicular, cross-product normal b₁ × b₂, and parallel-line separation.',
    readTimeMinutes: 12,
  },
  {
    id: 'm9-plane-equations',
    moduleNumber: 9,
    slug: 'plane-equations',
    shortTitle: 'Plane Equations',
    title: 'Vector and Cartesian Equations of a Plane',
    subtitle: 'Normal form, point-normal form, and three non-collinear points determinants.',
    readTimeMinutes: 12,
  },
  {
    id: 'm10-plane-forms',
    moduleNumber: 10,
    slug: 'plane-forms',
    shortTitle: 'Plane Forms',
    title: 'Various Forms and Properties of Plane Equations',
    subtitle: 'Intercept form, general Ax+By+Cz+D=0 reduction, and pencil of planes P₁+λP₂=0.',
    readTimeMinutes: 11,
  },
  {
    id: 'm11-angle-planes',
    moduleNumber: 11,
    slug: 'angle-planes',
    shortTitle: 'Angle of Planes',
    title: 'Angle Between Two Planes',
    subtitle: 'Dihedral angle from normal dot product, perpendicular/parallel planes & line-plane angle.',
    readTimeMinutes: 10,
  },
  {
    id: 'm12-point-plane-distance',
    moduleNumber: 12,
    slug: 'point-plane-distance',
    shortTitle: 'Point-Plane Dist',
    title: 'Distance of a Point from a Plane',
    subtitle: 'Normal projection formula, parallel-plane separation, perpendicular foot, and image.',
    readTimeMinutes: 11,
  },
];

export const CONCEPTS = MATH_3D_MODULES;
