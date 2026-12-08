// Shared Sequences & Series computation engine (Modules 01-08)
// Uses exact rational / BigInt arithmetic where practical, stable log1p/expm1 near r=1,
// strict singularity guards (r=1, r=0, m=n, negative GM inputs), and finite/infinite limits.

export interface SequenceTermPoint {
  n: number;
  a: number;
  S: number;
}

export type SequencePresetKind =
  | 'ap'
  | 'gp'
  | 'natural'
  | 'squares'
  | 'cubes'
  | 'alternating'
  | 'reciprocal';

const EPS = 1e-12;

export function fmtNum(val: number, digits = 4): string {
  if (!Number.isFinite(val)) return 'undefined';
  if (Math.abs(val) < 1e-11) return '0';
  if (Math.abs(val - Math.round(val)) < 1e-9 && Math.abs(val) < 1e15) {
    return String(Math.round(val));
  }
  return Number(val.toFixed(digits)).toString();
}

export function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x === 0n ? 1n : x;
}

// ── 1. General Sequence Generation & Partial Sums ────────────────────────────

export function generateSequence(
  kind: SequencePresetKind,
  count: number,
  params: { a?: number; d?: number; r?: number } = {}
): SequenceTermPoint[] {
  const nMax = Math.max(0, Math.min(200, Math.floor(count)));
  if (!Number.isFinite(count) || nMax <= 0) return [];
  const a0 = params.a ?? 2;
  const d0 = params.d ?? 3;
  const r0 = params.r ?? 0.5;

  const out: SequenceTermPoint[] = [];
  let runningSum = 0;
  let gpCurr = a0;

  for (let k = 1; k <= nMax; k++) {
    let term = 0;
    if (kind === 'ap') {
      term = a0 + (k - 1) * d0;
    } else if (kind === 'gp') {
      if (k === 1) {
        gpCurr = a0;
      } else {
        gpCurr = gpCurr * r0;
      }
      term = gpCurr;
    } else if (kind === 'natural') {
      term = k;
    } else if (kind === 'squares') {
      term = k * k;
    } else if (kind === 'cubes') {
      term = k * k * k;
    } else if (kind === 'alternating') {
      term = k % 2 === 1 ? -1 : 1;
    } else {
      term = 1 / k;
    }

    if (!Number.isFinite(term)) break;
    runningSum += term;
    out.push({ n: k, a: term, S: runningSum });
  }
  return out;
}

// ── 2. Arithmetic Progressions & Series ──────────────────────────────────────

export function apTerm(a: number, d: number, n: number): number | null {
  if (!Number.isInteger(n) || n < 1) return null;
  return a + (n - 1) * d;
}

export function apFromTwoTerms(
  m: number,
  am: number,
  n: number,
  an: number
): { a: number; d: number } | null {
  if (!Number.isInteger(m) || !Number.isInteger(n) || m < 1 || n < 1 || m === n) {
    return null;
  }
  const d = (an - am) / (n - m);
  const a = am - (m - 1) * d;
  return { a, d };
}

export function apNumTerms(a: number, d: number, L: number): {
  status: 'unique' | 'constant_match' | 'constant_mismatch' | 'not_a_term';
  n: number | null;
} {
  if (Math.abs(d) < EPS) {
    return Math.abs(L - a) < 1e-8
      ? { status: 'constant_match', n: null }
      : { status: 'constant_mismatch', n: null };
  }
  const nVal = (L - a) / d + 1;
  const nRound = Math.round(nVal);
  if (nRound >= 1 && Math.abs(nVal - nRound) < 1e-7) {
    return { status: 'unique', n: nRound };
  }
  return { status: 'not_a_term', n: nVal };
}

export function apSum(a: number, d: number, n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  if (n === 0) return 0;
  return (n / 2) * (2 * a + (n - 1) * d);
}

export function apSumFirstLast(a: number, L: number, n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  return (n / 2) * (a + L);
}

export function apInsertMeans(
  A: number,
  B: number,
  m: number
): { d: number; means: number[] } | null {
  if (!Number.isInteger(m) || m < 1 || m > 100) return null;
  const d = (B - A) / (m + 1);
  const means: number[] = [];
  for (let k = 1; k <= m; k++) {
    means.push(A + k * d);
  }
  return { d, means };
}

/** Given S_n = A*n^2 + B*n, returns underlying AP parameters a_n = 2An + (B - A) */
export function recoverAPFromQuadraticSum(A: number, B: number): {
  a1: number;
  d: number;
  isConstant: boolean;
} {
  return {
    a1: A + B,
    d: 2 * A,
    isConstant: Math.abs(A) < EPS,
  };
}

// ── 3. Geometric Progressions & Finite Sums ──────────────────────────────────

export function gpTerm(a: number, r: number, n: number): number | null {
  if (!Number.isInteger(n) || n < 1) return null;
  if (n === 1) return a;
  if (Math.abs(r) < EPS) return 0; // Recursive convention avoids 0^0 ambiguity
  return a * Math.pow(r, n - 1);
}

export function gpSum(a: number, r: number, n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  if (n === 0) return 0;
  if (Math.abs(a) < EPS) return 0;
  if (Math.abs(r) < EPS) return a;
  if (r === 1) return n * a;
  if (r === -1) return n % 2 === 1 ? a : 0;

  // Numerically stable evaluation when r > 0 is extremely close to 1
  if (r > 0 && Math.abs(r - 1) < 1e-4) {
    // 1 - r^n = -expm1(n * log1p(r - 1)), 1 - r = -(r - 1)
    const logR = Math.log1p(r - 1);
    return a * (Math.expm1(n * logR) / (r - 1));
  }

  return (a * (1 - Math.pow(r, n))) / (1 - r);
}

export function gpRatiosFromTerms(
  m: number,
  am: number,
  n: number,
  an: number
): number[] | null {
  if (!Number.isInteger(m) || !Number.isInteger(n) || m < 1 || n < 1 || m === n) {
    return null;
  }
  if (Math.abs(am) < EPS) return null;
  const k = n - m;
  const ratio = an / am;
  const absK = Math.abs(k);
  if (absK % 2 === 0) {
    if (ratio < -EPS) return [];
    if (Math.abs(ratio) < EPS) return [0];
    const base = Math.pow(ratio, 1 / k);
    return [base, -base];
  }
  const sgn = ratio < 0 ? -1 : 1;
  const val = sgn * Math.pow(Math.abs(ratio), 1 / k);
  return [val];
}

export function gpInsertPositiveMeans(
  A: number,
  B: number,
  m: number
): { r: number; means: number[] } | null {
  if (A <= EPS || B <= EPS || !Number.isInteger(m) || m < 1 || m > 100) return null;
  const r = Math.pow(B / A, 1 / (m + 1));
  const means: number[] = [];
  let curr = A;
  for (let k = 1; k <= m; k++) {
    curr *= r;
    means.push(curr);
  }
  return { r, means };
}

export function classifyGPRegime(a: number, r: number): string {
  if (Math.abs(a) < EPS) return 'Zero sequence (all terms 0)';
  if (Math.abs(r) < EPS) return 'Zero ratio after first term (a, 0, 0, ...)';
  if (Math.abs(r - 1) < EPS) return 'Constant sequence (r = 1)';
  if (Math.abs(r + 1) < EPS) return 'Alternating constant magnitude (r = -1)';
  if (r > 1) return a > 0 ? 'Strictly increasing exponential growth (r > 1, a > 0)' : 'Decreasing negative growth (r > 1, a < 0)';
  if (r > 0 && r < 1) return a > 0 ? 'Strictly decreasing decay to 0 (0 < r < 1, a > 0)' : 'Increasing negative decay to 0 (0 < r < 1, a < 0)';
  if (r > -1 && r < 0) return 'Alternating decay toward 0 (-1 < r < 0)';
  return 'Alternating unbounded growth (r < -1)';
}

// ── 4. Infinite Geometric Series, Remainders & Recurring Decimals ────────────

export interface InfiniteGPAnalysis {
  converges: boolean;
  infiniteSum: number | null;
  statusLabel: string;
  reason: string;
}

export function analyzeInfiniteGP(a: number, r: number): InfiniteGPAnalysis {
  if (Math.abs(a) < EPS) {
    return {
      converges: true,
      infiniteSum: 0,
      statusLabel: 'Converges to 0 (a = 0)',
      reason: 'Every term is zero, so every partial sum is identically 0.',
    };
  }
  if (Math.abs(r) < 1) {
    return {
      converges: true,
      infiniteSum: a / (1 - r),
      statusLabel: r < 0 ? 'Converges (Alternating, |r| < 1)' : 'Converges (|r| < 1)',
      reason: 'Since |r| < 1, r^n → 0 as n → ∞, so S_n → a / (1 - r).',
    };
  }
  if (Math.abs(r - 1) < EPS) {
    return {
      converges: false,
      infiniteSum: null,
      statusLabel: 'Diverges (r = 1)',
      reason: 'Partial sums S_n = na grow without bound when a ≠ 0.',
    };
  }
  if (Math.abs(r + 1) < EPS) {
    return {
      converges: false,
      infiniteSum: null,
      statusLabel: 'Diverges by Oscillation (r = -1)',
      reason: 'Partial sums alternate endlessly between a and 0 and never settle to one limit.',
    };
  }
  return {
    converges: false,
    infiniteSum: null,
    statusLabel: 'Diverges (|r| > 1)',
    reason: 'Individual terms grow without bound in magnitude, so partial sums cannot converge.',
  };
}

export function gpRemainder(a: number, r: number, n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  if (Math.abs(a) < EPS) return 0;
  if (Math.abs(r) >= 1) return null;
  if (Math.abs(r) < EPS) return n === 0 ? a : 0;
  return (a * Math.pow(r, n)) / (1 - r);
}

/** Exact rational value of 0.(digitsStr repeating) preserving leading zeros via BigInt */
export function recurringDecimalFraction(blockDigits: string): {
  numerator: bigint;
  denominator: bigint;
  decimalPreview: string;
} | null {
  if (!/^\d+$/.test(blockDigits) || blockDigits.length === 0) return null;
  const k = BigInt(blockDigits.length);
  const rawNum = BigInt(blockDigits);
  const rawDen = 10n ** k - 1n;
  const g = gcdBigInt(rawNum, rawDen);
  return {
    numerator: rawNum / g,
    denominator: rawDen / g,
    decimalPreview: `0.${blockDigits}${blockDigits}...`,
  };
}

// ── 5. Arithmetic Mean, Geometric Mean & AM-GM ───────────────────────────────

export function arithmeticMeanList(values: number[]): number | null {
  if (values.length === 0 || values.some((v) => !Number.isFinite(v))) return null;
  return values.reduce((acc, v) => acc + v, 0) / values.length;
}

export function geometricMeanList(values: number[]): number | null {
  if (values.length === 0 || values.some((v) => !Number.isFinite(v) || v < 0)) return null;
  if (values.some((v) => v === 0)) return 0;
  // Log-domain average prevents overflow/underflow for large arrays or products
  const avgLog = values.reduce((acc, v) => acc + Math.log(v), 0) / values.length;
  return Math.exp(avgLog);
}

export function amGmPairComparison(a: number, b: number): {
  A: number;
  G: number;
  diff: number;
  isEqual: boolean;
} | null {
  if (!Number.isFinite(a) || !Number.isFinite(b) || a < 0 || b < 0) return null;
  const A = (a + b) / 2;
  const G = Math.sqrt(a * b);
  return {
    A,
    G,
    diff: Math.max(0, A - G),
    isEqual: Math.abs(a - b) < 1e-9,
  };
}

// ── 6. Special Series (Natural, Squares, Cubes, Odd, Even, Polynomial) ───────

export function sumNatural(n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  return (n * (n + 1)) / 2;
}

export function sumSquares(n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  return (n * (n + 1) * (2 * n + 1)) / 6;
}

export function sumCubes(n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  const s1 = (n * (n + 1)) / 2;
  return s1 * s1;
}

export function sumOdd(n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  return n * n;
}

export function sumEven(n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  return n * (n + 1);
}

export function sumPolynomial(A: number, B: number, C: number, n: number): number | null {
  if (!Number.isInteger(n) || n < 0) return null;
  const s2 = sumSquares(n)!;
  const s1 = sumNatural(n)!;
  return A * s2 + B * s1 + C * n;
}

export function sumNaturalBigInt(n: bigint): bigint {
  return n <= 0n ? 0n : (n * (n + 1n)) / 2n;
}

export function sumSquaresBigInt(n: bigint): bigint {
  return n <= 0n ? 0n : (n * (n + 1n) * (2n * n + 1n)) / 6n;
}

export function sumCubesBigInt(n: bigint): bigint {
  const s = sumNaturalBigInt(n);
  return s * s;
}
