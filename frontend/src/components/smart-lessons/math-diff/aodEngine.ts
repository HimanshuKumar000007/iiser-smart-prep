// Shared Applications of Derivatives (AoD) Engine
// Covers Related Rates, Tangent & Normal Vectors, Analytic Monotonicity & Extrema Classifiers,
// and Optimization Models with strict domain, unit, and physical-constraint validation.

export interface TangentNormalResult {
  status: 'finite' | 'horizontal_tangent' | 'vertical_tangent' | 'singular' | 'undefined_point';
  point: { x: number; y: number };
  tangentSlope: number | null;
  normalSlope: number | null;
  tangentDir: { dx: number; dy: number } | null;
  normalDir: { dx: number; dy: number } | null;
  tangentEq: string;
  normalEq: string;
  inclinationDeg: number | null;
  orthogonalityProduct: number | null;
  note: string;
}

function fmt(n: number, d = 3): string {
  if (!Number.isFinite(n)) return 'undefined';
  if (Math.abs(n) < 1e-9) return '0';
  if (Math.abs(n - Math.round(n)) < 1e-8) return String(Math.round(n));
  return Number(n.toFixed(d)).toString();
}

export function constructExplicitTangentNormal(
  x0: number,
  y0: number,
  slope: number | null
): TangentNormalResult {
  if (slope === null || !Number.isFinite(slope)) {
    return {
      status: 'undefined_point',
      point: { x: x0, y: y0 },
      tangentSlope: null,
      normalSlope: null,
      tangentDir: null,
      normalDir: null,
      tangentEq: 'Derivative undefined at this point',
      normalEq: 'Normal cannot be constructed cleanly from finite slope',
      inclinationDeg: null,
      orthogonalityProduct: null,
      note: 'Ordinary derivative does not exist finitely here.',
    };
  }

  if (Math.abs(slope) < 1e-9) {
    return {
      status: 'horizontal_tangent',
      point: { x: x0, y: y0 },
      tangentSlope: 0,
      normalSlope: null,
      tangentDir: { dx: 1, dy: 0 },
      normalDir: { dx: 0, dy: 1 },
      tangentEq: `y = ${fmt(y0)}`,
      normalEq: `x = ${fmt(x0)}`,
      inclinationDeg: 0,
      orthogonalityProduct: null,
      note: 'Horizontal tangent (m_T = 0) gives a vertical normal without dividing by zero.',
    };
  }

  const mN = -1 / slope;
  const normAngle = Math.atan(slope) * (180 / Math.PI);
  const incDeg = normAngle < 0 ? normAngle + 180 : normAngle;
  const xTerm = x0 >= 0 ? `(x - ${fmt(x0)})` : `(x + ${fmt(Math.abs(x0))})`;

  return {
    status: 'finite',
    point: { x: x0, y: y0 },
    tangentSlope: slope,
    normalSlope: mN,
    tangentDir: { dx: 1, dy: slope },
    normalDir: { dx: -slope, dy: 1 },
    tangentEq: `y - (${fmt(y0)}) = ${fmt(slope)}${xTerm}`,
    normalEq: `y - (${fmt(y0)}) = ${fmt(mN)}${xTerm}`,
    inclinationDeg: incDeg,
    orthogonalityProduct: slope * mN,
    note: 'm_T · m_N = -1 verifies perpendicularity.',
  };
}

/**
 * Tangent & normal from arbitrary nonzero direction vector (dx, dy) — handles parametric & implicit curves uniformly.
 */
export function constructVectorTangentNormal(
  x0: number,
  y0: number,
  dx: number,
  dy: number
): TangentNormalResult {
  const norm = Math.hypot(dx, dy);
  if (norm < 1e-10) {
    return {
      status: 'singular',
      point: { x: x0, y: y0 },
      tangentSlope: null,
      normalSlope: null,
      tangentDir: null,
      normalDir: null,
      tangentEq: 'Singular point: (dx, dy) = (0, 0)',
      normalEq: 'Unique tangent/normal requires higher-order analysis',
      inclinationDeg: null,
      orthogonalityProduct: null,
      note: 'Both velocity/gradient components vanish here.',
    };
  }

  if (Math.abs(dx) < 1e-9) {
    return {
      status: 'vertical_tangent',
      point: { x: x0, y: y0 },
      tangentSlope: null,
      normalSlope: 0,
      tangentDir: { dx: 0, dy: 1 },
      normalDir: { dx: 1, dy: 0 },
      tangentEq: `x = ${fmt(x0)}`,
      normalEq: `y = ${fmt(y0)}`,
      inclinationDeg: 90,
      orthogonalityProduct: null,
      note: 'Vertical tangent vector (0, dy) pairs with horizontal normal vector (1, 0).',
    };
  }

  return constructExplicitTangentNormal(x0, y0, dy / dx);
}

// ── Related Rates Engine ─────────────────────────────────────────────────────

export interface RelatedRateResult {
  valid: boolean;
  error?: string;
  primaryQuantity: number;
  rateValue: number;
  unitLabel: string;
  formulaDesc: string;
}

export function rateCircleArea(r: number, drDt: number): RelatedRateResult {
  if (r <= 0) return { valid: false, error: 'Radius r must be positive.', primaryQuantity: 0, rateValue: 0, unitLabel: 'cm²/s', formulaDesc: '' };
  return {
    valid: true,
    primaryQuantity: Math.PI * r * r,
    rateValue: 2 * Math.PI * r * drDt,
    unitLabel: 'cm²/s',
    formulaDesc: `dA/dt = 2π(${fmt(r)})(${fmt(drDt)}) = ${fmt(2 * Math.PI * r * drDt)} cm²/s`,
  };
}

export function rateSphereVolume(r: number, drDt: number): RelatedRateResult {
  if (r <= 0) return { valid: false, error: 'Radius r must be positive.', primaryQuantity: 0, rateValue: 0, unitLabel: 'cm³/s', formulaDesc: '' };
  return {
    valid: true,
    primaryQuantity: (4 / 3) * Math.PI * r * r * r,
    rateValue: 4 * Math.PI * r * r * drDt,
    unitLabel: 'cm³/s',
    formulaDesc: `dV/dt = 4π(${fmt(r)})²(${fmt(drDt)}) = ${fmt(4 * Math.PI * r * r * drDt)} cm³/s`,
  };
}

export function rateSphereSurfaceArea(r: number, drDt: number): RelatedRateResult {
  if (r <= 0) return { valid: false, error: 'Radius r must be positive.', primaryQuantity: 0, rateValue: 0, unitLabel: 'cm²/s', formulaDesc: '' };
  return {
    valid: true,
    primaryQuantity: 4 * Math.PI * r * r,
    rateValue: 8 * Math.PI * r * drDt,
    unitLabel: 'cm²/s',
    formulaDesc: `dS/dt = 8π(${fmt(r)})(${fmt(drDt)}) = ${fmt(8 * Math.PI * r * drDt)} cm²/s`,
  };
}

export function rateCylinderVolume(r: number, h: number, drDt: number, dhDt: number): RelatedRateResult {
  if (r <= 0 || h <= 0) {
    return { valid: false, error: 'Cylinder radius and height must be strictly positive.', primaryQuantity: 0, rateValue: 0, unitLabel: 'cm³/s', formulaDesc: '' };
  }
  const dV = 2 * Math.PI * r * h * drDt + Math.PI * r * r * dhDt;
  return {
    valid: true,
    primaryQuantity: Math.PI * r * r * h,
    rateValue: dV,
    unitLabel: 'cm³/s',
    formulaDesc: `dV/dt = 2πrh(dr/dt) + πr²(dh/dt) = ${fmt(dV)} cm³/s`,
  };
}

export function rateConeVolume(r: number, h: number, drDt: number, dhDt: number): RelatedRateResult {
  if (r <= 0 || h <= 0) {
    return { valid: false, error: 'Cone radius and height must be strictly positive.', primaryQuantity: 0, rateValue: 0, unitLabel: 'cm³/s', formulaDesc: '' };
  }
  const dV = (Math.PI / 3) * (2 * r * h * drDt + r * r * dhDt);
  return {
    valid: true,
    primaryQuantity: (Math.PI / 3) * r * r * h,
    rateValue: dV,
    unitLabel: 'cm³/s',
    formulaDesc: `dV/dt = (π/3)[2rh(dr/dt) + r²(dh/dt)] = ${fmt(dV)} cm³/s`,
  };
}

export function rateMovingLadder(L: number, x: number, dxDt: number): RelatedRateResult & { y: number } {
  if (L <= 0 || x <= 0 || x >= L) {
    return {
      valid: false,
      error: 'Base distance x must satisfy 0 < x < L for finite wall height y > 0.',
      primaryQuantity: 0,
      rateValue: 0,
      y: 0,
      unitLabel: 'm/s',
      formulaDesc: '',
    };
  }
  const y = Math.sqrt(L * L - x * x);
  const dyDt = -(x / y) * dxDt;
  return {
    valid: true,
    primaryQuantity: y,
    y,
    rateValue: dyDt,
    unitLabel: 'm/s',
    formulaDesc: `dy/dt = -(x/y)(dx/dt) = -(${fmt(x)}/${fmt(y)})(${fmt(dxDt)}) = ${fmt(dyDt)} m/s`,
  };
}

// ── Analytic Monotonicity & Extrema Classifiers ──────────────────────────────

export type SignLabel = '+' | '-' | '0';

export interface MonotonicInterval {
  label: string;
  xStart: number | null; // null = -inf
  xEnd: number | null; // null = +inf
  sign: '+' | '-';
  behaviour: 'Increasing' | 'Decreasing';
}

export type ExtremaKind =
  | 'local_min'
  | 'local_max'
  | 'stationary_inflection'
  | 'nondiff_min'
  | 'nondiff_max'
  | 'excluded';

export interface ClassifiedCriticalPoint {
  x: number;
  y: number;
  derivativeStatus: 'zero' | 'undefined' | 'domain_excluded';
  f1: number | null;
  f2: number | null;
  fdtLeft: '+' | '-' | null;
  fdtRight: '+' | '-' | null;
  sdtStatus: 'minimum' | 'maximum' | 'inconclusive' | 'not_applicable';
  kind: ExtremaKind;
  summary: string;
}

/**
 * Exact analytic analyzer for canonical family f(x) = x^3 - a*x
 * (shared across Modules 14, 16, and 17 cleanly without numerical root guessing).
 */
export function analyzeDepressedCubic(a: number, x: number): {
  value: number;
  f1: number;
  f2: number;
  criticalPoints: ClassifiedCriticalPoint[];
  intervals: MonotonicInterval[];
} {
  const value = x * x * x - a * x;
  const f1 = 3 * x * x - a;
  const f2 = 6 * x;

  if (a > 1e-9) {
    const r = Math.sqrt(a / 3);
    const yLeft = (-r) ** 3 - a * (-r);
    const yRight = r ** 3 - a * r;
    return {
      value,
      f1,
      f2,
      criticalPoints: [
        {
          x: -r,
          y: yLeft,
          derivativeStatus: 'zero',
          f1: 0,
          f2: -6 * r,
          fdtLeft: '+',
          fdtRight: '-',
          sdtStatus: 'maximum',
          kind: 'local_max',
          summary: `f'(-${fmt(r)}) = 0, sign changes + → -, and f'' = ${fmt(-6 * r)} < 0 ⇒ Strict Local Maximum.`,
        },
        {
          x: r,
          y: yRight,
          derivativeStatus: 'zero',
          f1: 0,
          f2: 6 * r,
          fdtLeft: '-',
          fdtRight: '+',
          sdtStatus: 'minimum',
          kind: 'local_min',
          summary: `f'(${fmt(r)}) = 0, sign changes - → +, and f'' = ${fmt(6 * r)} > 0 ⇒ Strict Local Minimum.`,
        },
      ],
      intervals: [
        { label: `(-∞, -${fmt(r)})`, xStart: null, xEnd: -r, sign: '+', behaviour: 'Increasing' },
        { label: `(-${fmt(r)}, ${fmt(r)})`, xStart: -r, xEnd: r, sign: '-', behaviour: 'Decreasing' },
        { label: `(${fmt(r)}, +∞)`, xStart: r, xEnd: null, sign: '+', behaviour: 'Increasing' },
      ],
    };
  }

  if (Math.abs(a) <= 1e-9) {
    return {
      value,
      f1,
      f2,
      criticalPoints: [
        {
          x: 0,
          y: 0,
          derivativeStatus: 'zero',
          f1: 0,
          f2: 0,
          fdtLeft: '+',
          fdtRight: '+',
          sdtStatus: 'inconclusive',
          kind: 'stationary_inflection',
          summary: 'f\'(0) = 0 and f\'\'(0) = 0; sign stays + → + across 0 ⇒ Strictly increasing inflection, NO extremum.',
        },
      ],
      intervals: [
        { label: '(-∞, 0)', xStart: null, xEnd: 0, sign: '+', behaviour: 'Increasing' },
        { label: '(0, +∞)', xStart: 0, xEnd: null, sign: '+', behaviour: 'Increasing' },
      ],
    };
  }

  // a < 0: 3x^2 + |a| > 0 everywhere -> strictly increasing, zero critical points
  return {
    value,
    f1,
    f2,
    criticalPoints: [],
    intervals: [{ label: '(-∞, +∞)', xStart: null, xEnd: null, sign: '+', behaviour: 'Increasing' }],
  };
}

// ── Optimization Models (Module 18) ──────────────────────────────────────────

export function optimizeFixedPerimeterRectangle(P: number, x: number): {
  valid: boolean;
  width: number;
  area: number;
  dA: number;
  d2A: number;
  optLength: number;
  optWidth: number;
  maxArea: number;
  percentOfMax: number;
} {
  if (P <= 0 || x <= 0 || x >= P / 2) {
    const safeP = Math.max(4, P);
    return {
      valid: false,
      width: 0,
      area: 0,
      dA: safeP / 2,
      d2A: -2,
      optLength: safeP / 4,
      optWidth: safeP / 4,
      maxArea: (safeP * safeP) / 16,
      percentOfMax: 0,
    };
  }
  const width = P / 2 - x;
  const area = x * width;
  const maxArea = (P * P) / 16;
  return {
    valid: true,
    width,
    area,
    dA: P / 2 - 2 * x,
    d2A: -2,
    optLength: P / 4,
    optWidth: P / 4,
    maxArea,
    percentOfMax: (area / maxArea) * 100,
  };
}

export function optimizeFixedAreaRectangle(A0: number, x: number): {
  valid: boolean;
  width: number;
  perimeter: number;
  dP: number;
  d2P: number;
  optSide: number;
  minPerimeter: number;
} {
  if (A0 <= 0 || x <= 0) {
    const safeA = Math.max(1, A0);
    return {
      valid: false,
      width: 0,
      perimeter: 0,
      dP: 0,
      d2P: 0,
      optSide: Math.sqrt(safeA),
      minPerimeter: 4 * Math.sqrt(safeA),
    };
  }
  const width = A0 / x;
  const perimeter = 2 * (x + width);
  return {
    valid: true,
    width,
    perimeter,
    dP: 2 * (1 - A0 / (x * x)),
    d2P: (4 * A0) / (x * x * x),
    optSide: Math.sqrt(A0),
    minPerimeter: 4 * Math.sqrt(A0),
  };
}

export function optimizeOpenBox(L: number, x: number): {
  valid: boolean;
  baseSide: number;
  volume: number;
  dV: number;
  d2V: number;
  optCut: number;
  maxVolume: number;
} {
  if (L <= 0 || x <= 0 || x >= L / 2) {
    const safeL = Math.max(2, L);
    return {
      valid: false,
      baseSide: 0,
      volume: 0,
      dV: safeL * safeL,
      d2V: -8 * safeL,
      optCut: safeL / 6,
      maxVolume: (2 * safeL * safeL * safeL) / 27,
    };
  }
  const baseSide = L - 2 * x;
  const volume = x * baseSide * baseSide;
  return {
    valid: true,
    baseSide,
    volume,
    dV: (L - 2 * x) * (L - 6 * x),
    d2V: 24 * x - 8 * L,
    optCut: L / 6,
    maxVolume: (2 * L * L * L) / 27,
  };
}

export function optimizeClosedCylinder(V0: number, r: number): {
  valid: boolean;
  height: number;
  surfaceArea: number;
  dS: number;
  d2S: number;
  optRadius: number;
  optHeight: number;
  minSurfaceArea: number;
} {
  if (V0 <= 0 || r <= 0) {
    const safeV = Math.max(1, V0);
    const optR = Math.cbrt(safeV / (2 * Math.PI));
    const optH = 2 * optR;
    return {
      valid: false,
      height: 0,
      surfaceArea: 0,
      dS: 0,
      d2S: 0,
      optRadius: optR,
      optHeight: optH,
      minSurfaceArea: 6 * Math.PI * optR * optR,
    };
  }
  const height = V0 / (Math.PI * r * r);
  const surfaceArea = 2 * Math.PI * r * r + (2 * V0) / r;
  const optR = Math.cbrt(V0 / (2 * Math.PI));
  return {
    valid: true,
    height,
    surfaceArea,
    dS: 4 * Math.PI * r - (2 * V0) / (r * r),
    d2S: 4 * Math.PI + (4 * V0) / (r * r * r),
    optRadius: optR,
    optHeight: 2 * optR,
    minSurfaceArea: 6 * Math.PI * optR * optR,
  };
}

/**
 * Exact closed-interval extrema for continuous function over [a, b] given known interior critical x candidates.
 */
export function closedIntervalExtrema(
  fn: (x: number) => number,
  a: number,
  b: number,
  interiorCriticalXs: number[]
): {
  candidates: { x: number; y: number; source: 'endpoint' | 'critical' }[];
  absMin: { x: number; y: number };
  absMax: { x: number; y: number };
} {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const uniqueCrit = Array.from(
    new Set(interiorCriticalXs.filter((cx) => cx > lo + 1e-8 && cx < hi - 1e-8))
  );
  const candidates: { x: number; y: number; source: 'endpoint' | 'critical' }[] = [
    { x: lo, y: fn(lo), source: 'endpoint' },
    ...uniqueCrit.map((cx) => ({ x: cx, y: fn(cx), source: 'critical' as const })),
    { x: hi, y: fn(hi), source: 'endpoint' },
  ];
  let absMin = candidates[0];
  let absMax = candidates[0];
  for (const c of candidates) {
    if (c.y < absMin.y) absMin = c;
    if (c.y > absMax.y) absMax = c;
  }
  return { candidates, absMin, absMax };
}
