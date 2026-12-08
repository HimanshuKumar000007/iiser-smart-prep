// Shared Limits & Continuity calculation, domain-checking & classification engine
// Uses numerically stable primitives (expm1, log1p, 2*sin^2(x/2)), strict radian trig,
// and explicit outcome classifications (finite | pos_inf | neg_inf | dne_jump | dne_oscillatory | dne_domain).

export interface Point2D {
  x: number;
  y: number;
}

export type LimitOutcomeKind =
  | 'finite'
  | 'pos_inf'
  | 'neg_inf'
  | 'dne_jump'
  | 'dne_oscillatory'
  | 'dne_domain'
  | 'unsupported';

export interface LimitClassification {
  kind: LimitOutcomeKind;
  value: number | null;
  lhl: number | null;
  rhl: number | null;
  label: string;
  reason: string;
}

export type DiscontinuityKind =
  | 'continuous'
  | 'removable'
  | 'jump'
  | 'infinite'
  | 'oscillatory';

export interface ContinuityCheckResult {
  isDefined: boolean;
  limitExists: boolean;
  limitEqualsValue: boolean;
  isContinuous: boolean;
  classification: DiscontinuityKind;
  repairable: boolean;
  repairedValue: number | null;
  summary: string;
}

const EPS = 1e-12;

export function fmtNum(val: number, digits = 4): string {
  if (!Number.isFinite(val)) return 'undefined';
  if (Math.abs(val) < 1e-11) return '0';
  if (Math.abs(val - Math.round(val)) < 1e-9 && Math.abs(val) < 1e14) {
    return String(Math.round(val));
  }
  return Number(val.toFixed(digits)).toString();
}

// ── 1. Numerically Stable Function Evaluators ────────────────────────────────

/** Stable (e^(a*x) - 1) / x avoiding catastrophic cancellation near x = 0 */
export function evalExpDiffRatio(a: number, x: number): number | null {
  if (Math.abs(x) < EPS) return null;
  return Math.expm1(a * x) / x;
}

/** Stable (base^x - 1) / x for base > 0 */
export function evalGeneralExpDiffRatio(base: number, x: number): number | null {
  if (base <= 0 || Math.abs(x) < EPS) return null;
  return Math.expm1(x * Math.log(base)) / x;
}

/** Stable ln(1 + a*x) / x for 1 + a*x > 0 and x != 0 */
export function evalLog1pRatio(a: number, x: number): number | null {
  if (Math.abs(x) < EPS || 1 + a * x <= 0) return null;
  return Math.log1p(a * x) / x;
}

/** Stable (1 + a*x)^(1/x) for 1 + a*x > 0 and x != 0 */
export function evalExpIndeterminate(a: number, x: number): number | null {
  if (Math.abs(x) < EPS || 1 + a * x <= 0) return null;
  return Math.exp(Math.log1p(a * x) / x);
}

/** Stable (1 - cos(a*x)) / x^2 using 2*sin^2(a*x/2) / x^2 */
export function evalOneMinusCosOverX2(a: number, x: number): number | null {
  if (Math.abs(x) < EPS) return null;
  const s = Math.sin((a * x) / 2);
  return (2 * s * s) / (x * x);
}

// ── 2. Numerical Approach Sampling ───────────────────────────────────────────

export interface ApproachSample {
  x: number;
  fx: number | null;
  dist: number;
}

export function generateApproachTable(
  fn: (x: number) => number | null,
  target: number,
  side: 'left' | 'right',
  offsets = [0.5, 0.1, 0.01, 0.001, 0.0001]
): ApproachSample[] {
  return offsets.map((h) => {
    const x = side === 'left' ? target - h : target + h;
    const raw = fn(x);
    const fx = raw !== null && Number.isFinite(raw) ? raw : null;
    return { x, fx, dist: h };
  });
}

// ── 3. Supported Analytic Limit Engines ──────────────────────────────────────

export function evaluatePolynomial(coeffsAscending: number[], x: number): number {
  let acc = 0;
  for (let i = coeffsAscending.length - 1; i >= 0; i--) {
    acc = acc * x + coeffsAscending[i];
  }
  return acc;
}

export function differenceOfPowersLimit(a: number, n: number): number | null {
  if (!Number.isInteger(n) || n < 1) return null;
  if (n === 1) return 1;
  return n * Math.pow(a, n - 1);
}

export function rationalizationSqrtLimit(a: number): {
  kind: 'finite' | 'pos_inf_right';
  value: number | null;
} {
  if (a > 0) return { kind: 'finite', value: 1 / (2 * Math.sqrt(a)) };
  if (a === 0) return { kind: 'pos_inf_right', value: null };
  return { kind: 'finite', value: null };
}

export function rationalLimitAtInfinity(
  numCoeffsDesc: number[],
  denCoeffsDesc: number[],
  signInfinity: 1 | -1
): LimitClassification {
  const trim = (arr: number[]) => {
    let i = 0;
    while (i < arr.length - 1 && Math.abs(arr[i]) < EPS) i++;
    return arr.slice(i);
  };
  const p = trim(numCoeffsDesc);
  const q = trim(denCoeffsDesc);
  if (Math.abs(q[0]) < EPS) {
    return { kind: 'unsupported', value: null, lhl: null, rhl: null, label: 'Zero denominator polynomial', reason: 'Leading denominator vanishes identically.' };
  }
  const m = p.length - 1;
  const n = q.length - 1;
  if (m < n) {
    return {
      kind: 'finite',
      value: 0,
      lhl: null,
      rhl: null,
      label: '0 (Denominator dominates)',
      reason: `deg(P) = ${m} < deg(Q) = ${n}, so P(x)/Q(x) → 0 as x → ${signInfinity > 0 ? '+∞' : '-∞'}.`,
    };
  }
  if (m === n) {
    const val = p[0] / q[0];
    return {
      kind: 'finite',
      value: val,
      lhl: null,
      rhl: null,
      label: fmtNum(val, 4),
      reason: `Equal degrees (${m} = ${n}): limit equals ratio of leading coefficients ${p[0]} / ${q[0]}.`,
    };
  }
  const diff = m - n;
  const leadSign = p[0] / q[0] >= 0 ? 1 : -1;
  const xSign = signInfinity < 0 && diff % 2 === 1 ? -1 : 1;
  const finalSign = leadSign * xSign;
  return {
    kind: finalSign > 0 ? 'pos_inf' : 'neg_inf',
    value: null,
    lhl: null,
    rhl: null,
    label: finalSign > 0 ? '+∞' : '-∞',
    reason: `deg(P) = ${m} > deg(Q) = ${n}: behaves like (${p[0]}/${q[0]})x^${diff} as x → ${signInfinity > 0 ? '+∞' : '-∞'}.`,
  };
}

export function trigStandardLimit(
  kind: 'sin_ax_bx' | 'tan_ax_bx' | 'one_minus_cos_ax_x2' | 'x_sin_inv_x' | 'arcsin_ax_x' | 'arctan_ax_x',
  a: number,
  b = 1
): number | null {
  if (kind === 'sin_ax_bx' || kind === 'tan_ax_bx') {
    if (Math.abs(b) < EPS) return null;
    return a / b;
  }
  if (kind === 'one_minus_cos_ax_x2') {
    return (a * a) / 2;
  }
  if (kind === 'x_sin_inv_x') {
    return 0;
  }
  return a; // arcsin(ax)/x -> a, arctan(ax)/x -> a
}

// ── 4. Continuity & Piecewise Parameter Solvers ──────────────────────────────

export function classifyContinuity(
  lhl: LimitClassification,
  rhl: LimitClassification,
  fVal: number | null,
  isDefined: boolean
): ContinuityCheckResult {
  if (lhl.kind === 'dne_oscillatory' || rhl.kind === 'dne_oscillatory') {
    return {
      isDefined,
      limitExists: false,
      limitEqualsValue: false,
      isContinuous: false,
      classification: 'oscillatory',
      repairable: false,
      repairedValue: null,
      summary: 'Oscillatory discontinuity: rapid unbounded-frequency oscillation prevents a finite limit.',
    };
  }

  if (
    lhl.kind === 'pos_inf' ||
    lhl.kind === 'neg_inf' ||
    rhl.kind === 'pos_inf' ||
    rhl.kind === 'neg_inf'
  ) {
    return {
      isDefined,
      limitExists: false,
      limitEqualsValue: false,
      isContinuous: false,
      classification: 'infinite',
      repairable: false,
      repairedValue: null,
      summary: 'Infinite discontinuity: at least one side diverges without bound.',
    };
  }

  if (lhl.kind === 'finite' && rhl.kind === 'finite' && lhl.value !== null && rhl.value !== null) {
    if (Math.abs(lhl.value - rhl.value) > 1e-7) {
      return {
        isDefined,
        limitExists: false,
        limitEqualsValue: false,
        isContinuous: false,
        classification: 'jump',
        repairable: false,
        repairedValue: null,
        summary: `Jump discontinuity: LHL (${fmtNum(lhl.value)}) ≠ RHL (${fmtNum(rhl.value)}). Redefining a single point cannot remove a jump.`,
      };
    }

    const L = lhl.value;
    if (!isDefined || fVal === null) {
      return {
        isDefined: false,
        limitExists: true,
        limitEqualsValue: false,
        isContinuous: false,
        classification: 'removable',
        repairable: true,
        repairedValue: L,
        summary: `Removable hole: finite limit ${fmtNum(L)} exists, but f(a) is undefined. Assign f(a) = ${fmtNum(L)} to make it continuous.`,
      };
    }

    if (Math.abs(fVal - L) > 1e-7) {
      return {
        isDefined: true,
        limitExists: true,
        limitEqualsValue: false,
        isContinuous: false,
        classification: 'removable',
        repairable: true,
        repairedValue: L,
        summary: `Removable discontinuity: limit is ${fmtNum(L)} while f(a) = ${fmtNum(fVal)}. Redefining f(a) = ${fmtNum(L)} restores continuity.`,
      };
    }

    return {
      isDefined: true,
      limitExists: true,
      limitEqualsValue: true,
      isContinuous: true,
      classification: 'continuous',
      repairable: false,
      repairedValue: L,
      summary: `Continuous: LHL = RHL = f(a) = ${fmtNum(L)}.`,
    };
  }

  return {
    isDefined,
    limitExists: false,
    limitEqualsValue: false,
    isContinuous: false,
    classification: 'jump',
    repairable: false,
    repairedValue: null,
    summary: 'Limit does not exist across both sides.',
  };
}

/**
 * Solves k*a + b = targetRHL for continuous joining at x = a.
 */
export function solveLinearJoiningParam(
  a: number,
  b: number,
  targetRHL: number
): { status: 'unique' | 'infinite' | 'none'; k: number | null; message: string } {
  if (Math.abs(a) < EPS) {
    if (Math.abs(b - targetRHL) < 1e-8) {
      return {
        status: 'infinite',
        k: 0,
        message: 'Joining point x = 0 eliminates k·x: any real k yields the same LHL = b = RHL.',
      };
    }
    return {
      status: 'none',
      k: null,
      message: `No solution: at x = 0, LHL = ${fmtNum(b)} regardless of k, which cannot match RHL = ${fmtNum(targetRHL)}.`,
    };
  }
  const k = (targetRHL - b) / a;
  return {
    status: 'unique',
    k,
    message: `Solving ${fmtNum(a)}k + (${fmtNum(b)}) = ${fmtNum(targetRHL)} gives unique k = ${fmtNum(k, 4)}.`,
  };
}

// ── 5. Discontinuity-Aware Curve Sampler ─────────────────────────────────────

/**
 * Samples y = fn(x) across [xMin, xMax] into strictly separated continuous segments,
 * breaking explicitly at vertical asymptotes, excluded points, and domain gaps (null/non-finite)
 * so branches never connect illegally across discontinuities.
 */
export function sampleFunctionSegments(
  fn: (x: number) => number | null,
  xMin: number,
  xMax: number,
  breaks: number[] = [],
  yClip = 18,
  steps = 220
): Point2D[][] {
  const sortedBreaks = [...breaks]
    .filter((b) => b > xMin && b < xMax)
    .sort((u, v) => u - v);

  const subIntervals: [number, number][] = [];
  let cursor = xMin;
  for (const b of sortedBreaks) {
    if (b - cursor > 1e-5) subIntervals.push([cursor, b - 1e-4]);
    cursor = b + 1e-4;
  }
  if (xMax - cursor > 1e-5) subIntervals.push([cursor, xMax]);

  const segments: Point2D[][] = [];
  for (const [lo, hi] of subIntervals) {
    const subSteps = Math.max(18, Math.round((steps * (hi - lo)) / Math.max(1e-4, xMax - xMin)));
    let current: Point2D[] = [];
    for (let i = 0; i <= subSteps; i++) {
      const x = lo + ((hi - lo) * i) / subSteps;
      const y = fn(x);
      if (y === null || !Number.isFinite(y) || Math.abs(y) > yClip) {
        if (current.length >= 2) segments.push(current);
        current = [];
        continue;
      }
      // Split if step jump (e.g. piecewise / signum / floor) detected cleanly
      if (current.length > 0 && Math.abs(y - current[current.length - 1].y) > 0.85 && hi - lo > 0.2) {
        // Check midpoint to tell steep slope from actual discontinuity
        const midX = (x + current[current.length - 1].x) / 2;
        const midY = fn(midX);
        if (midY === null || Math.abs(midY - current[current.length - 1].y) > 0.7 || Math.abs(y - midY) > 0.7) {
          // Verify high slope vs jump: sample very close to discontinuity; if delta stays sharp, break
          if (Math.abs(y - current[current.length - 1].y) > 0.45 && Math.abs(x - current[current.length - 1].x) < 0.08) {
            if (current.length >= 2) segments.push(current);
            current = [];
          }
        }
      }
      current.push({ x, y });
    }
    if (current.length >= 2) segments.push(current);
  }
  return segments;
}
