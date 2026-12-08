// Shared Coordinate Geometry calculation engine (Modules 01-12)
// Pure local arithmetic, exact zero/singularity guards, scale-aware tolerances.

export interface Point2D {
  x: number;
  y: number;
}

export interface BoundingBox {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

const EPS = 1e-9;

export function fmtNum(val: number, digits = 3): string {
  if (!Number.isFinite(val)) return 'undefined';
  if (Math.abs(val) < 1e-9) return '0';
  if (Math.abs(val - Math.round(val)) < 1e-7) return String(Math.round(val));
  return Number(val.toFixed(digits)).toString();
}

export function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

export function fmtFrac(num: number, den: number): string {
  if (Math.abs(den) < EPS) return 'undefined';
  if (Math.abs(num) < EPS) return '0';
  if (Math.abs(num - Math.round(num)) < 1e-7 && Math.abs(den - Math.round(den)) < 1e-7) {
    const sign = (num < 0 ? -1 : 1) * (den < 0 ? -1 : 1);
    const a = Math.abs(Math.round(num));
    const b = Math.abs(Math.round(den));
    const g = gcd(a, b);
    const sn = (sign * a) / g;
    const sd = b / g;
    return sd === 1 ? `${sn}` : `${sn}/${sd}`;
  }
  return fmtNum(num / den);
}

// ── 1. Cartesian Coordinates & Shifting of Origin ────────────────────────────

export function pointDistance(p1: Point2D, p2: Point2D): number {
  return Math.hypot(p2.x - p1.x, p2.y - p1.y);
}

export function midpoint(p1: Point2D, p2: Point2D): Point2D {
  return { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
}

export function sectionPoint(
  p1: Point2D,
  p2: Point2D,
  m: number,
  n: number,
  external = false
): Point2D | null {
  const nSigned = external ? -n : n;
  const denom = m + nSigned;
  if (Math.abs(denom) < EPS) return null;
  return {
    x: (m * p2.x + nSigned * p1.x) / denom,
    y: (m * p2.y + nSigned * p1.y) / denom,
  };
}

export function classifyQuadrant(p: Point2D): string {
  if (Math.abs(p.x) < EPS && Math.abs(p.y) < EPS) return 'Origin (0, 0)';
  if (Math.abs(p.x) < EPS) return 'On y-axis (no quadrant)';
  if (Math.abs(p.y) < EPS) return 'On x-axis (no quadrant)';
  if (p.x > 0 && p.y > 0) return 'Quadrant I (+, +)';
  if (p.x < 0 && p.y > 0) return 'Quadrant II (−, +)';
  if (p.x < 0 && p.y < 0) return 'Quadrant III (−, −)';
  return 'Quadrant IV (+, −)';
}

export function translatePoint(p: Point2D, newOrigin: Point2D): Point2D {
  return { x: p.x - newOrigin.x, y: p.y - newOrigin.y };
}

export function inverseTranslatePoint(pPrime: Point2D, newOrigin: Point2D): Point2D {
  return { x: pPrime.x + newOrigin.x, y: pPrime.y + newOrigin.y };
}

// ── 2. Straight Lines (Always general form Ax + By + C = 0 internally) ────────

export interface GeneralLine {
  A: number;
  B: number;
  C: number;
}

export function isValidLine(L: GeneralLine): boolean {
  return Math.hypot(L.A, L.B) > EPS;
}

export function lineFromTwoPoints(p1: Point2D, p2: Point2D): GeneralLine | null {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  if (Math.hypot(dx, dy) < EPS) return null; // Coincident points
  // (y - y1)dx - (x - x1)dy = 0 => dy*x - dx*y + (dx*y1 - dy*x1) = 0
  return {
    A: dy,
    B: -dx,
    C: dx * p1.y - dy * p1.x,
  };
}

export function lineFromSlopePoint(p: Point2D, m: number | null): GeneralLine {
  // m === null denotes vertical line x = p.x
  if (m === null) return { A: 1, B: 0, C: -p.x };
  return { A: m, B: -1, C: p.y - m * p.x };
}

export function lineFromIntercepts(a: number, b: number): GeneralLine | null {
  if (Math.abs(a) < EPS || Math.abs(b) < EPS) return null;
  // x/a + y/b = 1 => bx + ay - ab = 0
  return { A: b, B: a, C: -a * b };
}

export function lineFromNormal(p: number, alphaDeg: number): GeneralLine {
  const rad = (alphaDeg * Math.PI) / 180;
  return {
    A: Math.cos(rad),
    B: Math.sin(rad),
    C: -Math.abs(p),
  };
}

export function getSlope(L: GeneralLine): number | null {
  if (!isValidLine(L) || Math.abs(L.B) < EPS) return null; // undefined for vertical lines
  const m = -L.A / L.B;
  return Math.abs(m) < EPS ? 0 : m;
}

export function getInclinationDeg(L: GeneralLine): number | null {
  if (!isValidLine(L)) return null;
  if (Math.abs(L.B) < EPS) return 90;
  const m = -L.A / L.B;
  let deg = (Math.atan(m) * 180) / Math.PI;
  if (deg < -1e-9) deg += 180;
  if (Math.abs(deg) < 1e-9 || Math.abs(deg - 180) < 1e-9) deg = 0;
  return deg;
}

export function getIntercepts(L: GeneralLine): { xInt: number | null; yInt: number | null } {
  if (!isValidLine(L)) return { xInt: null, yInt: null };
  const xInt = Math.abs(L.A) > EPS ? -L.C / L.A : null;
  const yInt = Math.abs(L.B) > EPS ? -L.C / L.B : null;
  return {
    xInt: xInt !== null && Math.abs(xInt) < EPS ? 0 : xInt,
    yInt: yInt !== null && Math.abs(yInt) < EPS ? 0 : yInt,
  };
}

export function angleBetweenLinesDeg(L1: GeneralLine, L2: GeneralLine): number | null {
  const n1 = Math.hypot(L1.A, L1.B);
  const n2 = Math.hypot(L2.A, L2.B);
  if (n1 < EPS || n2 < EPS) return null;
  const cosPhi = Math.min(1, Math.abs(L1.A * L2.A + L1.B * L2.B) / (n1 * n2));
  return (Math.acos(cosPhi) * 180) / Math.PI;
}

export function classifyLinePair(
  L1: GeneralLine,
  L2: GeneralLine
): {
  relation: 'invalid' | 'coincident' | 'parallel' | 'perpendicular' | 'intersecting';
  angleDeg: number | null;
  intersection: Point2D | null;
} {
  if (!isValidLine(L1) || !isValidLine(L2)) {
    return { relation: 'invalid', angleDeg: null, intersection: null };
  }
  const D = L1.A * L2.B - L2.A * L1.B;
  const angleDeg = angleBetweenLinesDeg(L1, L2);

  if (Math.abs(D) < 1e-8) {
    // Check if coincident: A1*C2 - A2*C1 == 0 and B1*C2 - B2*C1 == 0
    const dc1 = L1.A * L2.C - L2.A * L1.C;
    const dc2 = L1.B * L2.C - L2.B * L1.C;
    if (Math.abs(dc1) < 1e-7 && Math.abs(dc2) < 1e-7) {
      return { relation: 'coincident', angleDeg: 0, intersection: null };
    }
    return { relation: 'parallel', angleDeg: 0, intersection: null };
  }

  const x = (L1.B * L2.C - L2.B * L1.C) / D;
  const y = (L2.A * L1.C - L1.A * L2.C) / D;
  const isPerp = Math.abs(L1.A * L2.A + L1.B * L2.B) < 1e-7;
  return {
    relation: isPerp ? 'perpendicular' : 'intersecting',
    angleDeg,
    intersection: {
      x: Math.abs(x) < EPS ? 0 : x,
      y: Math.abs(y) < EPS ? 0 : y,
    },
  };
}

/** Clip Ax + By + C = 0 cleanly against any bounding box (handles vertical & horizontal lines with zero division issues) */
export function clipLineToBox(L: GeneralLine, box: BoundingBox): [Point2D, Point2D] | null {
  if (!isValidLine(L)) return null;
  const pts: Point2D[] = [];
  const { A, B, C } = L;

  const addIfUnique = (p: Point2D) => {
    if (!pts.some((q) => Math.hypot(p.x - q.x, p.y - q.y) < 1e-6)) {
      pts.push(p);
    }
  };

  if (Math.abs(B) > EPS) {
    const yAtMin = -(A * box.xMin + C) / B;
    if (yAtMin >= box.yMin - 1e-6 && yAtMin <= box.yMax + 1e-6) addIfUnique({ x: box.xMin, y: yAtMin });
    const yAtMax = -(A * box.xMax + C) / B;
    if (yAtMax >= box.yMin - 1e-6 && yAtMax <= box.yMax + 1e-6) addIfUnique({ x: box.xMax, y: yAtMax });
  }
  if (Math.abs(A) > EPS) {
    const xAtMin = -(B * box.yMin + C) / A;
    if (xAtMin >= box.xMin - 1e-6 && xAtMin <= box.xMax + 1e-6) addIfUnique({ x: xAtMin, y: box.yMin });
    const xAtMax = -(B * box.yMax + C) / A;
    if (xAtMax >= box.xMin - 1e-6 && xAtMax <= box.xMax + 1e-6) addIfUnique({ x: xAtMax, y: box.yMax });
  }

  if (pts.length < 2) return null;
  return [pts[0], pts[1]];
}

// ── 3. Point-Line Distance & Perpendicular Foot ──────────────────────────────

export function pointLineDistanceInfo(
  P: Point2D,
  L: GeneralLine
): {
  valid: boolean;
  distance: number;
  signedDistance: number;
  foot: Point2D;
} | null {
  const denomSq = L.A * L.A + L.B * L.B;
  if (denomSq < EPS) return null;
  const denom = Math.sqrt(denomSq);
  const val = L.A * P.x + L.B * P.y + L.C;
  const t = val / denomSq;
  const signedDistance = val / denom;
  return {
    valid: true,
    distance: Math.abs(signedDistance),
    signedDistance,
    foot: {
      x: P.x - L.A * t,
      y: P.y - L.B * t,
    },
  };
}

export function parallelLinesDistance(A: number, B: number, C1: number, C2: number): number | null {
  const denom = Math.hypot(A, B);
  if (denom < EPS) return null;
  return Math.abs(C1 - C2) / denom;
}

// ── 4. Circle Engine ─────────────────────────────────────────────────────────

export interface CircleInfo {
  status: 'real' | 'point' | 'empty';
  h: number;
  k: number;
  rSquared: number;
  r: number | null;
}

export function circleFromGeneral(g: number, f: number, c: number): CircleInfo {
  const h = -g;
  const k = -f;
  const rSquared = g * g + f * f - c;
  if (rSquared > 1e-9) {
    return { status: 'real', h, k, rSquared, r: Math.sqrt(rSquared) };
  }
  if (Math.abs(rSquared) <= 1e-9) {
    return { status: 'point', h, k, rSquared: 0, r: 0 };
  }
  return { status: 'empty', h, k, rSquared, r: null };
}

export function classifyPointCircle(P: Point2D, center: Point2D, r: number): 'interior' | 'on' | 'exterior' {
  const d2 = (P.x - center.x) ** 2 + (P.y - center.y) ** 2;
  const r2 = r * r;
  if (Math.abs(d2 - r2) <= 1e-6) return 'on';
  return d2 < r2 ? 'interior' : 'exterior';
}

// ── 5. Parabola, Ellipse, Hyperbola Engines ──────────────────────────────────

export type ParabolaOrientation = 'right' | 'left' | 'up' | 'down';

export interface ParabolaInfo {
  a: number;
  h: number;
  k: number;
  orientation: ParabolaOrientation;
  focus: Point2D;
  directrix: GeneralLine;
  directrixText: string;
  axisText: string;
  latusRectum: number;
  latusEndpoints: [Point2D, Point2D];
}

export function parabolaProperties(a: number, orientation: ParabolaOrientation, h = 0, k = 0): ParabolaInfo | null {
  if (!Number.isFinite(a) || a <= EPS) return null;
  let focus: Point2D;
  let directrix: GeneralLine;
  let directrixText = '';
  let axisText = '';
  let latusEndpoints: [Point2D, Point2D];

  switch (orientation) {
    case 'right':
      focus = { x: h + a, y: k };
      directrix = { A: 1, B: 0, C: -(h - a) };
      directrixText = `x = ${fmtNum(h - a)}`;
      axisText = `y = ${fmtNum(k)}`;
      latusEndpoints = [{ x: h + a, y: k + 2 * a }, { x: h + a, y: k - 2 * a }];
      break;
    case 'left':
      focus = { x: h - a, y: k };
      directrix = { A: 1, B: 0, C: -(h + a) };
      directrixText = `x = ${fmtNum(h + a)}`;
      axisText = `y = ${fmtNum(k)}`;
      latusEndpoints = [{ x: h - a, y: k + 2 * a }, { x: h - a, y: k - 2 * a }];
      break;
    case 'up':
      focus = { x: h, y: k + a };
      directrix = { A: 0, B: 1, C: -(k - a) };
      directrixText = `y = ${fmtNum(k - a)}`;
      axisText = `x = ${fmtNum(h)}`;
      latusEndpoints = [{ x: h + 2 * a, y: k + a }, { x: h - 2 * a, y: k + a }];
      break;
    case 'down':
      focus = { x: h, y: k - a };
      directrix = { A: 0, B: 1, C: -(k + a) };
      directrixText = `y = ${fmtNum(k + a)}`;
      axisText = `x = ${fmtNum(h)}`;
      latusEndpoints = [{ x: h + 2 * a, y: k - a }, { x: h - 2 * a, y: k - a }];
      break;
  }

  return {
    a,
    h,
    k,
    orientation,
    focus,
    directrix,
    directrixText,
    axisText,
    latusRectum: 4 * a,
    latusEndpoints,
  };
}

export function sampleParabola(info: ParabolaInfo, tMax = 3.2, steps = 80): Point2D[] {
  const pts: Point2D[] = [];
  const { a, h, k, orientation } = info;
  for (let i = 0; i <= steps; i++) {
    const t = -tMax + (2 * tMax * i) / steps;
    if (orientation === 'right') pts.push({ x: h + a * t * t, y: k + 2 * a * t });
    else if (orientation === 'left') pts.push({ x: h - a * t * t, y: k + 2 * a * t });
    else if (orientation === 'up') pts.push({ x: h + 2 * a * t, y: k + a * t * t });
    else pts.push({ x: h + 2 * a * t, y: k - a * t * t });
  }
  return pts;
}

export interface EllipseInfo {
  a: number;
  b: number;
  c: number;
  e: number;
  isCircleLimit: boolean;
  orientation: 'horizontal' | 'vertical';
  h: number;
  k: number;
  foci: [Point2D, Point2D];
  vertices: [Point2D, Point2D];
  coVertices: [Point2D, Point2D];
  directrices: [GeneralLine, GeneralLine] | null;
  latusRectum: number;
  area: number;
}

export function ellipseProperties(
  semiMajor: number,
  semiMinor: number,
  orientation: 'horizontal' | 'vertical',
  h = 0,
  k = 0
): EllipseInfo | null {
  if (semiMajor <= EPS || semiMinor <= EPS) return null;
  const a = Math.max(semiMajor, semiMinor);
  const b = Math.min(semiMajor, semiMinor);
  const isCircleLimit = Math.abs(a - b) < 1e-7;
  const c = isCircleLimit ? 0 : Math.sqrt(Math.max(0, a * a - b * b));
  const e = c / a;

  const isHoriz = orientation === 'horizontal';
  const foci: [Point2D, Point2D] = isHoriz
    ? [{ x: h - c, y: k }, { x: h + c, y: k }]
    : [{ x: h, y: k - c }, { x: h, y: k + c }];
  const vertices: [Point2D, Point2D] = isHoriz
    ? [{ x: h - a, y: k }, { x: h + a, y: k }]
    : [{ x: h, y: k - a }, { x: h, y: k + a }];
  const coVertices: [Point2D, Point2D] = isHoriz
    ? [{ x: h, y: k - b }, { x: h, y: k + b }]
    : [{ x: h - b, y: k }, { x: h + b, y: k }];

  let directrices: [GeneralLine, GeneralLine] | null = null;
  if (!isCircleLimit && e > 1e-7) {
    const dOffset = a / e;
    directrices = isHoriz
      ? [{ A: 1, B: 0, C: -(h - dOffset) }, { A: 1, B: 0, C: -(h + dOffset) }]
      : [{ A: 0, B: 1, C: -(k - dOffset) }, { A: 0, B: 1, C: -(k + dOffset) }];
  }

  return {
    a,
    b,
    c,
    e,
    isCircleLimit,
    orientation,
    h,
    k,
    foci,
    vertices,
    coVertices,
    directrices,
    latusRectum: (2 * b * b) / a,
    area: Math.PI * a * b,
  };
}

export function sampleEllipse(info: EllipseInfo, steps = 120): Point2D[] {
  const pts: Point2D[] = [];
  const rx = info.orientation === 'horizontal' ? info.a : info.b;
  const ry = info.orientation === 'horizontal' ? info.b : info.a;
  for (let i = 0; i <= steps; i++) {
    const t = (2 * Math.PI * i) / steps;
    pts.push({ x: info.h + rx * Math.cos(t), y: info.k + ry * Math.sin(t) });
  }
  return pts;
}

export interface HyperbolaInfo {
  a: number;
  b: number;
  c: number;
  e: number;
  isRectangular: boolean;
  orientation: 'horizontal' | 'vertical';
  h: number;
  k: number;
  foci: [Point2D, Point2D];
  vertices: [Point2D, Point2D];
  directrices: [GeneralLine, GeneralLine];
  asymptotes: [GeneralLine, GeneralLine];
  latusRectum: number;
}

export function hyperbolaProperties(
  a: number,
  b: number,
  orientation: 'horizontal' | 'vertical',
  h = 0,
  k = 0
): HyperbolaInfo | null {
  if (a <= EPS || b <= EPS) return null;
  const c = Math.sqrt(a * a + b * b);
  const e = c / a;
  const isHoriz = orientation === 'horizontal';
  const foci: [Point2D, Point2D] = isHoriz
    ? [{ x: h - c, y: k }, { x: h + c, y: k }]
    : [{ x: h, y: k - c }, { x: h, y: k + c }];
  const vertices: [Point2D, Point2D] = isHoriz
    ? [{ x: h - a, y: k }, { x: h + a, y: k }]
    : [{ x: h, y: k - a }, { x: h, y: k + a }];

  const dOffset = a / e;
  const directrices: [GeneralLine, GeneralLine] = isHoriz
    ? [{ A: 1, B: 0, C: -(h - dOffset) }, { A: 1, B: 0, C: -(h + dOffset) }]
    : [{ A: 0, B: 1, C: -(k - dOffset) }, { A: 0, B: 1, C: -(k + dOffset) }];

  const slopeAsym = isHoriz ? b / a : a / b;
  const asymptotes: [GeneralLine, GeneralLine] = [
    lineFromSlopePoint({ x: h, y: k }, slopeAsym),
    lineFromSlopePoint({ x: h, y: k }, -slopeAsym),
  ];

  return {
    a,
    b,
    c,
    e,
    isRectangular: Math.abs(a - b) < 1e-7,
    orientation,
    h,
    k,
    foci,
    vertices,
    directrices,
    asymptotes,
    latusRectum: (2 * b * b) / a,
  };
}

export function sampleHyperbolaBranches(
  info: HyperbolaInfo,
  tMax = 2.0,
  steps = 70
): [Point2D[], Point2D[]] {
  const b1: Point2D[] = [];
  const b2: Point2D[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = -tMax + (2 * tMax * i) / steps;
    const ch = Math.cosh(t);
    const sh = Math.sinh(t);
    if (info.orientation === 'horizontal') {
      b1.push({ x: info.h + info.a * ch, y: info.k + info.b * sh });
      b2.push({ x: info.h - info.a * ch, y: info.k + info.b * sh });
    } else {
      b1.push({ x: info.h + info.b * sh, y: info.k + info.a * ch });
      b2.push({ x: info.h + info.b * sh, y: info.k - info.a * ch });
    }
  }
  return [b1, b2];
}

// ── 6. 3D Cone Section Classifier & Orthonormal Plane Intersection ───────────

export type Conic3DType =
  | 'circle'
  | 'ellipse'
  | 'parabola'
  | 'hyperbola'
  | 'degenerate_point'
  | 'degenerate_line'
  | 'degenerate_intersecting_lines';

export interface Conic3DClassification {
  type: Conic3DType;
  label: string;
  isDegenerate: boolean;
  passesThroughApex: boolean;
  description: string;
}

export function classifyConic3D(alphaDeg: number, betaDeg: number, zOffset: number): Conic3DClassification {
  const passesThroughApex = Math.abs(zOffset) < 1e-3;
  const diff = betaDeg - alphaDeg;

  if (passesThroughApex) {
    if (Math.abs(diff) < 0.8) {
      return {
        type: 'degenerate_line',
        label: 'Degenerate Straight Line (Double Line)',
        isDegenerate: true,
        passesThroughApex: true,
        description: 'Plane passes through the apex and is tangent to the cone along a single generator (β = α, offset = 0).',
      };
    }
    if (diff > 0) {
      return {
        type: 'degenerate_point',
        label: 'Degenerate Point',
        isDegenerate: true,
        passesThroughApex: true,
        description: 'Plane passes through the apex with β > α, intersecting the double cone exclusively at its single apex point.',
      };
    }
    return {
      type: 'degenerate_intersecting_lines',
      label: 'Pair of Intersecting Lines',
      isDegenerate: true,
      passesThroughApex: true,
      description: 'Plane passes through the apex with β < α, slicing both nappes along two distinct intersecting generator lines.',
    };
  }

  if (Math.abs(betaDeg - 90) < 0.8) {
    return {
      type: 'circle',
      label: 'Circle (e = 0)',
      isDegenerate: false,
      passesThroughApex: false,
      description: 'Plane is perpendicular to the cone axis (β = 90°) away from the apex, yielding a circular cross-section.',
    };
  }
  if (Math.abs(diff) < 0.8) {
    return {
      type: 'parabola',
      label: 'Parabola (e = 1)',
      isDegenerate: false,
      passesThroughApex: false,
      description: 'Plane is parallel to a generator of the cone (β = α) away from the apex, cutting one nappe in an unbounded parabola.',
    };
  }
  if (diff > 0) {
    return {
      type: 'ellipse',
      label: 'Ellipse (0 < e < 1)',
      isDegenerate: false,
      passesThroughApex: false,
      description: 'Plane cuts completely across a single nappe (α < β < 90°), producing a closed ellipse.',
    };
  }
  return {
    type: 'hyperbola',
    label: 'Hyperbola (e > 1)',
    isDegenerate: false,
    passesThroughApex: false,
    description: 'Plane intersects both upper and lower nappes (0 ≤ β < α), generating two separate branches.',
  };
}
