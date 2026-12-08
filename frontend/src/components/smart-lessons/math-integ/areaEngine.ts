// Shared Applications of Integration (Area Under Curves & Area Between Curves) Engine
// Provides exact intersection solvers, non-negative area computation with sign splits,
// circle/ellipse exact formulas, and touching-vs-crossing detection.

export interface AreaBetweenResult {
  valid: boolean;
  intersections: number[];
  crossings: number[]; // points where f - g actually changes sign (excludes tangential touches!)
  signedDiff: number;
  totalGeometricalArea: number;
  message: string;
}

export function areaUnderLineOnSymmetric(a: number): { signed: number; totalArea: number; posArea: number; negArea: number } {
  const absA = Math.max(0, a);
  return {
    signed: 0,
    totalArea: absA * absA,
    posArea: 0.5 * absA * absA,
    negArea: 0.5 * absA * absA,
  };
}

export function areaCircleExact(r: number): { valid: boolean; fullCircle: number; upperSemicircle: number; quadrant: number } {
  if (r <= 0 || !Number.isFinite(r)) {
    return { valid: false, fullCircle: 0, upperSemicircle: 0, quadrant: 0 };
  }
  const full = Math.PI * r * r;
  return { valid: true, fullCircle: full, upperSemicircle: full / 2, quadrant: full / 4 };
}

export function areaEllipseExact(a: number, b: number): { valid: boolean; fullEllipse: number; quadrant: number } {
  if (a <= 0 || b <= 0 || !Number.isFinite(a) || !Number.isFinite(b)) {
    return { valid: false, fullEllipse: 0, quadrant: 0 };
  }
  const full = Math.PI * a * b;
  return { valid: true, fullEllipse: full, quadrant: full / 4 };
}

/**
 * Exact enclosed area between line y = m*x and parabola y = k*x^2 (k > 0, m > 0 or general nonzero).
 * Intersections at x = 0 and x = m/k; enclosed area = |m^3 / (6 * k^2)|.
 */
export function areaLineAndParabola(m: number, k = 1): {
  valid: boolean;
  x1: number;
  x2: number;
  area: number;
  formulaTex: string;
} {
  if (Math.abs(k) < 1e-10 || Math.abs(m) < 1e-10) {
    return { valid: false, x1: 0, x2: 0, area: 0, formulaTex: String.raw`\text{No bounded two-point region when } m=0 \text{ or } k=0` };
  }
  const root = m / k;
  const x1 = Math.min(0, root);
  const x2 = Math.max(0, root);
  const area = Math.abs(Math.pow(m, 3) / (6 * k * k));
  return {
    valid: true,
    x1,
    x2,
    area,
    formulaTex: String.raw`A = \left|\int_{0}^{${Number(root.toFixed(3))}} (${Number(m.toFixed(2))}x - ${Number(k.toFixed(2))}x^2)\,dx\right| = \frac{|m|^3}{6k^2} = ${Number(area.toFixed(4))}`,
  };
}

/**
 * Exact area between horizontal/vertical parabola x = k*y^2 and x = c (k > 0, c > 0) using dy strips.
 */
export function areaSidewaysParabolaLine(k: number, cVal: number): {
  valid: boolean;
  yMin: number;
  yMax: number;
  area: number;
} {
  if (k <= 0 || cVal <= 0) return { valid: false, yMin: 0, yMax: 0, area: 0 };
  const yLim = Math.sqrt(cVal / k);
  // 2 * int_0^{yLim} (cVal - k y^2) dy = 4/3 * cVal * sqrt(cVal / k)
  const area = (4 / 3) * cVal * yLim;
  return { valid: true, yMin: -yLim, yMax: yLim, area };
}

/**
 * Exact area between y = m*x and y = x^3 over [0, 1] or [-1, 1] when m = 1, or general positive c*x vs x^3.
 */
export function areaLineAndCubic(m: number, interval: '0_1' | 'neg1_1' | 'auto'): {
  valid: boolean;
  area: number;
  description: string;
} {
  if (m <= 0) return { valid: false, area: 0, description: 'For m ≤ 0, y = mx and y = x³ intersect only once at (0, 0) (unbounded).' };
  const r = Math.sqrt(m);
  if (interval === '0_1' && Math.abs(m - 1) < 1e-9) {
    return { valid: true, area: 0.25, description: 'On [0, 1], x ≥ x³ ⇒ ∫₀¹(x - x³)dx = 1/2 - 1/4 = 1/4.' };
  }
  if (interval === 'neg1_1' && Math.abs(m - 1) < 1e-9) {
    return { valid: true, area: 0.5, description: 'Curves switch order at x = 0: ∫₋₁⁰(x³-x)dx + ∫₀¹(x-x³)dx = 1/4 + 1/4 = 1/2.' };
  }
  const singleWing = (m * r * r) / 2 - (r ** 4) / 4;
  return {
    valid: true,
    area: 2 * singleWing,
    description: `Two symmetric lobes bounded at x = ±${r.toFixed(3)} yield total area 2·m²/4 = m²/2 = ${(2 * singleWing).toFixed(4)}.`,
  };
}

/**
 * General numerical analyzer on closed interval [a, b] splitting accurately at zero-crossings
 * while ignoring tangential repeated touches where sign does NOT change!
 */
export function computeAreaBetweenCurves(
  f: (x: number) => number | null,
  g: (x: number) => number | null,
  a: number,
  b: number,
  steps = 360
): AreaBetweenResult {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  if (hi - lo < 1e-9) {
    return { valid: true, intersections: [], crossings: [], signedDiff: 0, totalGeometricalArea: 0, message: 'Zero-width interval has area 0.' };
  }

  const diff = (x: number): number | null => {
    const y1 = f(x);
    const y2 = g(x);
    if (y1 === null || y2 === null || !Number.isFinite(y1) || !Number.isFinite(y2)) return null;
    return y1 - y2;
  };

  const intersections: number[] = [];
  const crossings: number[] = [];
  const h = (hi - lo) / steps;
  let signedSum = 0;
  let absSum = 0;

  for (let i = 0; i < steps; i++) {
    const x0 = lo + i * h;
    const x1 = lo + (i + 1) * h;
    const xm = (x0 + x1) / 2;
    const d0 = diff(x0);
    const d1 = diff(x1);
    const dm = diff(xm);

    if (d0 === null || d1 === null || dm === null) {
      return { valid: false, intersections, crossings, signedDiff: 0, totalGeometricalArea: 0, message: 'One of the curves is undefined inside [a, b].' };
    }

    if (Math.abs(d0) < 1e-6) {
      const nodeVal = Number(x0.toFixed(4));
      if (!intersections.some((v) => Math.abs(v - nodeVal) < 1e-3)) {
        intersections.push(nodeVal);
      }
      if (i > 0) {
        const dLeft = diff(x0 - h * 0.25);
        const dRight = diff(x0 + h * 0.25);
        if (dLeft !== null && dRight !== null && dLeft * dRight < 0) {
          if (!crossings.some((v) => Math.abs(v - nodeVal) < 1e-3)) {
            crossings.push(nodeVal);
          }
        }
      }
    }
    if (d0 * d1 < 0) {
      let l = x0;
      let r = x1;
      for (let it = 0; it < 20; it++) {
        const mid = (l + r) / 2;
        const dMid = diff(mid) ?? 0;
        if ((diff(l) ?? 0) * dMid <= 0) r = mid;
        else l = mid;
      }
      const root = Number(((l + r) / 2).toFixed(4));
      if (!intersections.some((v) => Math.abs(v - root) < 1e-3)) intersections.push(root);
      if (!crossings.some((v) => Math.abs(v - root) < 1e-3)) crossings.push(root);
    }

    // Simpson weights inside sub-step [x0, x1]
    signedSum += (h / 6) * (d0 + 4 * dm + d1);
    absSum += (h / 6) * (Math.abs(d0) + 4 * Math.abs(dm) + Math.abs(d1));
  }

  return {
    valid: true,
    intersections,
    crossings,
    signedDiff: signedSum,
    totalGeometricalArea: absSum,
    message:
      Math.abs(absSum) < 1e-8
        ? 'Identical curves or degenerate region (area = 0).'
        : crossings.length > 0
        ? `Order switches at ${crossings.map((c) => `x = ${c}`).join(', ')}; absolute difference integrated across split intervals.`
        : 'Constant upper/lower ordering across interval.',
  };
}
