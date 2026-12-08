// Shared 3D Analytical Geometry computation engine (Modules 01-12)
// Handles right-handed 3D points, vectors, lines, skew shortest distance, planes, angles, and projections.

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Line3D {
  point: Vec3;
  dir: Vec3;
}

export interface Plane3D {
  A: number;
  B: number;
  C: number;
  D: number; // Ax + By + Cz + D = 0
}

const EPS = 1e-9;

export function fmtNum(val: number, digits = 3): string {
  if (!Number.isFinite(val)) return 'undefined';
  if (Math.abs(val) < 1e-8) return '0';
  if (Math.abs(val - Math.round(val)) < 1e-6) return String(Math.round(val));
  return Number(val.toFixed(digits)).toString();
}

export function add3(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function sub3(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

export function scale3(v: Vec3, s: number): Vec3 {
  return { x: v.x * s, y: v.y * s, z: v.z * s };
}

export function dot3(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function cross3(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

export function norm3(v: Vec3): number {
  return Math.hypot(v.x, v.y, v.z);
}

export function normalize3(v: Vec3): Vec3 | null {
  const n = norm3(v);
  if (n < EPS) return null;
  return { x: v.x / n, y: v.y / n, z: v.z / n };
}

// ── 1. Coordinates, Octants, Distance & Section Formula ──────────────────────

export function dist3(p: Vec3, q: Vec3): number {
  return Math.hypot(q.x - p.x, q.y - p.y, q.z - p.z);
}

export function midpoint3(p: Vec3, q: Vec3): Vec3 {
  return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, z: (p.z + q.z) / 2 };
}

export function sectionPoint3D(
  p: Vec3,
  q: Vec3,
  m: number,
  n: number,
  external = false
): Vec3 | null {
  const nSigned = external ? -n : n;
  const denom = m + nSigned;
  if (Math.abs(denom) < EPS) return null;
  return {
    x: (m * q.x + nSigned * p.x) / denom,
    y: (m * q.y + nSigned * p.y) / denom,
    z: (m * q.z + nSigned * p.z) / denom,
  };
}

export function classifyOctant(p: Vec3): string {
  const zx = Math.abs(p.x) < EPS;
  const zy = Math.abs(p.y) < EPS;
  const zz = Math.abs(p.z) < EPS;
  if (zx && zy && zz) return 'Origin (0, 0, 0)';
  if (zy && zz) return 'On X-axis';
  if (zx && zz) return 'On Y-axis';
  if (zx && zy) return 'On Z-axis';
  if (zz) return 'On XY-plane (z = 0)';
  if (zx) return 'On YZ-plane (x = 0)';
  if (zy) return 'On XZ-plane (y = 0)';

  const xPos = p.x > 0;
  const yPos = p.y > 0;
  const zPos = p.z > 0;
  if (xPos && yPos && zPos) return 'Octant I (+, +, +)';
  if (!xPos && yPos && zPos) return 'Octant II (−, +, +)';
  if (!xPos && !yPos && zPos) return 'Octant III (−, −, +)';
  if (xPos && !yPos && zPos) return 'Octant IV (+, −, +)';
  if (xPos && yPos && !zPos) return 'Octant V (+, +, −)';
  if (!xPos && yPos && !zPos) return 'Octant VI (−, +, −)';
  if (!xPos && !yPos && !zPos) return 'Octant VII (−, −, −)';
  return 'Octant VIII (+, −, −)';
}

// ── 2. Direction Cosines & Ratios ────────────────────────────────────────────

export interface DirectionInfo {
  unit: Vec3;
  l: number;
  m: number;
  n: number;
  alphaDeg: number;
  betaDeg: number;
  gammaDeg: number;
  sumSquares: number;
}

export function directionCosinesFromRatios(dr: Vec3): DirectionInfo | null {
  const unit = normalize3(dr);
  if (!unit) return null;
  const radToDeg = 180 / Math.PI;
  const clamp = (v: number) => Math.max(-1, Math.min(1, v));
  return {
    unit,
    l: unit.x,
    m: unit.y,
    n: unit.z,
    alphaDeg: Math.acos(clamp(unit.x)) * radToDeg,
    betaDeg: Math.acos(clamp(unit.y)) * radToDeg,
    gammaDeg: Math.acos(clamp(unit.z)) * radToDeg,
    sumSquares: unit.x * unit.x + unit.y * unit.y + unit.z * unit.z,
  };
}

// ── 3. Lines in 3D, Angles, Coplanarity & Skew Shortest Distance ─────────────

export function pointOnLine3D(L: Line3D, lambda: number): Vec3 {
  return add3(L.point, scale3(L.dir, lambda));
}

export function angleBetweenLines3D(b1: Vec3, b2: Vec3): number | null {
  const n1 = norm3(b1);
  const n2 = norm3(b2);
  if (n1 < EPS || n2 < EPS) return null;
  const cosTheta = Math.min(1, Math.abs(dot3(b1, b2)) / (n1 * n2));
  return (Math.acos(cosTheta) * 180) / Math.PI;
}

export type LinePair3DRelation = 'invalid' | 'coincident' | 'parallel' | 'intersecting' | 'skew';

export interface LinePair3DAnalysis {
  relation: LinePair3DRelation;
  distance: number | null;
  angleDeg: number | null;
  isCoplanar: boolean;
  scalarTriple: number;
  commonNormal: Vec3 | null;
  closestOnL1: Vec3 | null;
  closestOnL2: Vec3 | null;
}

export function analyzeLinePair3D(L1: Line3D, L2: Line3D): LinePair3DAnalysis {
  const b1 = L1.dir;
  const b2 = L2.dir;
  const n1 = norm3(b1);
  const n2 = norm3(b2);
  if (n1 < EPS || n2 < EPS) {
    return {
      relation: 'invalid',
      distance: null,
      angleDeg: null,
      isCoplanar: false,
      scalarTriple: 0,
      commonNormal: null,
      closestOnL1: null,
      closestOnL2: null,
    };
  }

  const diff = sub3(L2.point, L1.point); // a2 - a1
  const cr = cross3(b1, b2);
  const crNorm = norm3(cr);
  const angleDeg = angleBetweenLines3D(b1, b2);

  // Parallel or Coincident: b1 x b2 = 0
  if (crNorm < 1e-7 * n1 * n2) {
    const numVec = cross3(diff, b1);
    const dPar = norm3(numVec) / n1;
    const isCoincident = dPar < 1e-6;
    // Closest foot on L2 from L1.point
    const t2 = -dot3(diff, b2) / dot3(b2, b2);
    const qFoot = pointOnLine3D(L2, t2);
    return {
      relation: isCoincident ? 'coincident' : 'parallel',
      distance: isCoincident ? 0 : dPar,
      angleDeg: 0,
      isCoplanar: true,
      scalarTriple: 0,
      commonNormal: null,
      closestOnL1: L1.point,
      closestOnL2: qFoot,
    };
  }

  const scalarTriple = dot3(diff, cr);
  const dSkew = Math.abs(scalarTriple) / crNorm;
  const isCoplanar = dSkew < 1e-6;

  // Solve 2x2 system for t1, t2 minimizing |P(t1) - Q(t2)|^2:
  // P = a1 + t1*b1, Q = a2 + t2*b2, P - Q = -diff + t1*b1 - t2*b2
  // b1.(P - Q) = 0 -> (b1.b1) t1 - (b1.b2) t2 = b1.diff
  // b2.(P - Q) = 0 -> (b1.b2) t1 - (b2.b2) t2 = b2.diff
  const a = dot3(b1, b1);
  const e = dot3(b2, b2);
  const f = dot3(b1, b2);
  const r1 = dot3(b1, diff);
  const r2 = dot3(b2, diff);
  const det = a * (-e) - (-f) * f; // = -(a*e - f*f) = -|b1 x b2|^2 != 0
  const t1 = (r1 * (-e) - (-f) * r2) / det;
  const t2 = (a * r2 - f * r1) / det;

  const closestOnL1 = pointOnLine3D(L1, t1);
  const closestOnL2 = pointOnLine3D(L2, t2);

  return {
    relation: isCoplanar ? 'intersecting' : 'skew',
    distance: isCoplanar ? 0 : dSkew,
    angleDeg,
    isCoplanar,
    scalarTriple,
    commonNormal: cr,
    closestOnL1,
    closestOnL2,
  };
}

// ── 4. Planes in 3D: Construction, Forms, Angles, Point-Plane Distance ───────

export function isValidPlane(P: Plane3D): boolean {
  return Math.hypot(P.A, P.B, P.C) > EPS;
}

export function planeFromNormalPoint(n: Vec3, p0: Vec3): Plane3D | null {
  if (norm3(n) < EPS) return null;
  return {
    A: n.x,
    B: n.y,
    C: n.z,
    D: -dot3(n, p0),
  };
}

export function planeFromThreePoints(p1: Vec3, p2: Vec3, p3: Vec3): Plane3D | null {
  const n = cross3(sub3(p2, p1), sub3(p3, p1));
  if (norm3(n) < 1e-7) return null; // Collinear points
  return planeFromNormalPoint(n, p1);
}

export function planeFromIntercepts(a: number, b: number, c: number): Plane3D | null {
  if (Math.abs(a) < EPS || Math.abs(b) < EPS || Math.abs(c) < EPS) return null;
  // x/a + y/b + z/c = 1 -> (bc)x + (ac)y + (ab)z - abc = 0
  return {
    A: b * c,
    B: a * c,
    C: a * b,
    D: -(a * b * c),
  };
}

export function planeIntercepts(P: Plane3D): {
  xInt: number | null;
  yInt: number | null;
  zInt: number | null;
} {
  if (!isValidPlane(P)) return { xInt: null, yInt: null, zInt: null };
  return {
    xInt: Math.abs(P.A) > EPS ? -P.D / P.A : null,
    yInt: Math.abs(P.B) > EPS ? -P.D / P.B : null,
    zInt: Math.abs(P.C) > EPS ? -P.D / P.C : null,
  };
}

export function planeNormalForm(P: Plane3D): { unitNormal: Vec3; p: number } | null {
  const mag = Math.hypot(P.A, P.B, P.C);
  if (mag < EPS) return null;
  // Rewrite Ax + By + Cz = -D, flip sign if -D < 0 so p >= 0
  const sign = -P.D < -EPS ? -1 : 1;
  return {
    unitNormal: {
      x: (sign * P.A) / mag,
      y: (sign * P.B) / mag,
      z: (sign * P.C) / mag,
    },
    p: Math.abs(P.D) / mag,
  };
}

export function angleBetweenPlanesDeg(P1: Plane3D, P2: Plane3D): {
  angleDeg: number;
  relation: 'parallel' | 'coincident' | 'perpendicular' | 'intersecting';
} | null {
  const m1 = Math.hypot(P1.A, P1.B, P1.C);
  const m2 = Math.hypot(P2.A, P2.B, P2.C);
  if (m1 < EPS || m2 < EPS) return null;
  const n1 = { x: P1.A, y: P1.B, z: P1.C };
  const n2 = { x: P2.A, y: P2.B, z: P2.C };
  const dotVal = dot3(n1, n2);
  const cosTheta = Math.min(1, Math.abs(dotVal) / (m1 * m2));
  const angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;

  const cr = norm3(cross3(n1, n2));
  if (cr < 1e-7 * m1 * m2) {
    // Check if D scales identically: normalize both normals to unit with same sign
    const sign = dotVal < 0 ? -1 : 1;
    const d1 = P1.D / m1;
    const d2 = (sign * P2.D) / m2;
    return {
      angleDeg: 0,
      relation: Math.abs(d1 - d2) < 1e-6 ? 'coincident' : 'parallel',
    };
  }
  const isPerp = Math.abs(dotVal) < 1e-7 * m1 * m2;
  return {
    angleDeg: isPerp ? 90 : angleDeg,
    relation: isPerp ? 'perpendicular' : 'intersecting',
  };
}

export function linePlaneAngleDeg(dir: Vec3, P: Plane3D): number | null {
  const bLen = norm3(dir);
  const nLen = Math.hypot(P.A, P.B, P.C);
  if (bLen < EPS || nLen < EPS) return null;
  const sinTheta = Math.min(1, Math.abs(dot3(dir, { x: P.A, y: P.B, z: P.C })) / (bLen * nLen));
  return (Math.asin(sinTheta) * 180) / Math.PI;
}

export function pointPlaneDistanceInfo(
  Q: Vec3,
  P: Plane3D
): {
  distance: number;
  signedDistance: number;
  rawValue: number;
  foot: Vec3;
  image: Vec3;
} | null {
  const denomSq = P.A * P.A + P.B * P.B + P.C * P.C;
  if (denomSq < EPS) return null;
  const denom = Math.sqrt(denomSq);
  const rawValue = P.A * Q.x + P.B * Q.y + P.C * Q.z + P.D;
  const t = rawValue / denomSq;
  const foot: Vec3 = {
    x: Q.x - P.A * t,
    y: Q.y - P.B * t,
    z: Q.z - P.C * t,
  };
  const image: Vec3 = {
    x: Q.x - 2 * P.A * t,
    y: Q.y - 2 * P.B * t,
    z: Q.z - 2 * P.C * t,
  };
  return {
    distance: Math.abs(rawValue) / denom,
    signedDistance: rawValue / denom,
    rawValue,
    foot,
    image,
  };
}

export function parallelPlanesDistance(P1: Plane3D, P2: Plane3D): number | null {
  const m1 = Math.hypot(P1.A, P1.B, P1.C);
  const m2 = Math.hypot(P2.A, P2.B, P2.C);
  if (m1 < EPS || m2 < EPS) return null;
  const n1 = { x: P1.A, y: P1.B, z: P1.C };
  const n2 = { x: P2.A, y: P2.B, z: P2.C };
  if (norm3(cross3(n1, n2)) > 1e-6 * m1 * m2) return null;
  const sign = dot3(n1, n2) < 0 ? -1 : 1;
  return Math.abs(P1.D / m1 - (sign * P2.D) / m2);
}

/** Clip an infinite 3D line to [-range, range]^3 bounding box */
export function clipLine3DToBox(L: Line3D, range = 5): [Vec3, Vec3] | null {
  if (norm3(L.dir) < EPS) return null;
  let tMin = -Infinity;
  let tMax = Infinity;
  const axes: ('x' | 'y' | 'z')[] = ['x', 'y', 'z'];
  for (const ax of axes) {
    const p = L.point[ax];
    const d = L.dir[ax];
    if (Math.abs(d) < 1e-9) {
      if (p < -range - 1e-6 || p > range + 1e-6) return null;
    } else {
      let t1 = (-range - p) / d;
      let t2 = (range - p) / d;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax + 1e-6) return null;
    }
  }
  return [pointOnLine3D(L, tMin), pointOnLine3D(L, tMax)];
}

/** Clip plane Ax + By + Cz + D = 0 against [-range, range]^3 cube, returning ordered polygon vertices */
export function clipPlane3DToCube(P: Plane3D, range = 4.5): Vec3[] {
  if (!isValidPlane(P)) return [];
  const R = range;
  const corners: Vec3[] = [
    { x: -R, y: -R, z: -R },
    { x: R, y: -R, z: -R },
    { x: R, y: R, z: -R },
    { x: -R, y: R, z: -R },
    { x: -R, y: -R, z: R },
    { x: R, y: -R, z: R },
    { x: R, y: R, z: R },
    { x: -R, y: R, z: R },
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];

  const evalP = (v: Vec3) => P.A * v.x + P.B * v.y + P.C * v.z + P.D;
  const pts: Vec3[] = [];
  const addUnique = (v: Vec3) => {
    if (!pts.some((q) => dist3(v, q) < 1e-5)) pts.push(v);
  };

  for (const [i, j] of edges) {
    const a = corners[i];
    const b = corners[j];
    const va = evalP(a);
    const vb = evalP(b);
    if (Math.abs(va) < 1e-7) addUnique(a);
    if (Math.abs(vb) < 1e-7) addUnique(b);
    if ((va > 1e-7 && vb < -1e-7) || (va < -1e-7 && vb > 1e-7)) {
      const t = va / (va - vb);
      addUnique({
        x: a.x + t * (b.x - a.x),
        y: a.y + t * (b.y - a.y),
        z: a.z + t * (b.z - a.z),
      });
    }
  }

  if (pts.length < 3) return pts;
  // Sort vertices cyclically in the plane around centroid using plane normal
  const n = normalize3({ x: P.A, y: P.B, z: P.C })!;
  const ref = Math.abs(n.x) < 0.8 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 };
  const u = normalize3(cross3(n, ref))!;
  const v = cross3(n, u);
  const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
  const cz = pts.reduce((s, p) => s + p.z, 0) / pts.length;

  return [...pts].sort((p1, p2) => {
    const d1 = { x: p1.x - cx, y: p1.y - cy, z: p1.z - cz };
    const d2 = { x: p2.x - cx, y: p2.y - cy, z: p2.z - cz };
    const ang1 = Math.atan2(dot3(d1, v), dot3(d1, u));
    const ang2 = Math.atan2(dot3(d2, v), dot3(d2, u));
    return ang1 - ang2;
  });
}
