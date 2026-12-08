// Shared Symbolic & Definite Integration Engine
// Reuses validated AST & symbolic differentiation from math-diff/diffEngine
// so every antiderivative can be rigorously verified via F'(x) = f(x) without eval.

import {
  ExprNode,
  c,
  X,
  add,
  sub,
  mul,
  div,
  powC,
  expB,
  unary,
  astToTex,
  differentiateAst,
  evalAst,
} from '../math-diff/diffEngine';

export type IntegStatus =
  | 'exact_symbolic'
  | 'exact_definite'
  | 'numerical_approx'
  | 'unsupported_elementary'
  | 'invalid_domain'
  | 'singular_interval';

export interface AntiderivativeResult {
  status: IntegStatus;
  integrandTex: string;
  antiderivativeTex: string;
  antiderivativeAst?: ExprNode;
  fn?: (x: number) => number | null;
  antiderivFn?: (x: number) => number | null;
  domainCondition: string;
  verificationNote: string;
  steps: string[];
}

export interface RiemannSummary {
  method: 'left' | 'right' | 'midpoint';
  n: number;
  dx: number;
  rectangles: { x0: number; x1: number; sampleX: number; height: number }[];
  riemannSum: number;
  signedNote: string;
  valid: boolean;
  errorMsg?: string;
}

export interface DefiniteEvalResult {
  status: IntegStatus;
  value: number | null;
  positivePart: number | null;
  negativeMagPart: number | null;
  totalArea: number | null;
  note: string;
}

const EPS = 1e-11;

/**
 * Integrates power terms x^n symbolically, explicitly isolating n = -1 -> ln|x|
 * and checking real-domain conditions for fractional/negative powers.
 */
export function integratePowerTerm(n: number): AntiderivativeResult {
  if (!Number.isFinite(n)) {
    return {
      status: 'invalid_domain',
      integrandTex: 'x^n',
      antiderivativeTex: String.raw`\text{Invalid exponent}`,
      domainCondition: 'Exponent must be finite.',
      verificationNote: 'Non-finite exponent cannot be integrated.',
      steps: [],
    };
  }

  if (Math.abs(n + 1) < 1e-10) {
    const anti = unary('ln', unary('abs', X));
    return {
      status: 'exact_symbolic',
      integrandTex: String.raw`\frac{1}{x}`,
      antiderivativeTex: String.raw`\ln|x| + C`,
      antiderivativeAst: anti,
      fn: (x) => (Math.abs(x) < 1e-6 ? null : 1 / x),
      antiderivFn: (x) => (Math.abs(x) < 1e-6 ? null : Math.log(Math.abs(x))),
      domainCondition: 'Connected intervals within ℝ \\ {0} ((0, ∞) or (−∞, 0)); independent constants allowed across components.',
      verificationNote: String.raw`d/dx[ln|x|] = 1/x verified on ℝ \ {0}.`,
      steps: [
        'Recognize power exponent n = -1 (cannot divide by n + 1 = 0).',
        'Recall derivative identity d/dx[ln|x|] = 1/x on x ≠ 0.',
        'Antiderivative on a connected interval avoiding 0 is ln|x| + C.',
      ],
    };
  }

  const newPow = n + 1;
  const anti = div(powC(X, newPow), c(newPow));
  const needsPositive = !Number.isInteger(n);
  const needsNonZero = n < 0;

  return {
    status: 'exact_symbolic',
    integrandTex: `x^{${Number(n.toFixed(3))}}`,
    antiderivativeTex: String.raw`\frac{x^{${Number(newPow.toFixed(3))}}}{${Number(newPow.toFixed(3))}} + C`,
    antiderivativeAst: anti,
    fn: (x) => {
      if (needsNonZero && Math.abs(x) < 1e-6) return null;
      if (needsPositive && x < 0) return null;
      return Math.pow(x, n);
    },
    antiderivFn: (x) => {
      if (newPow < 0 && Math.abs(x) < 1e-6) return null;
      if (needsPositive && x < 0) return null;
      return Math.pow(x, newPow) / newPow;
    },
    domainCondition: needsPositive
      ? 'Positive domain x > 0 (extended to x ≥ 0 when n > 0).'
      : needsNonZero
      ? 'x ∈ ℝ \\ {0} (connected intervals not crossing 0).'
      : 'All real numbers ℝ.',
    verificationNote: `Differentiating x^(${Number(newPow.toFixed(3))})/${Number(newPow.toFixed(3))} reproduces x^(${Number(n.toFixed(3))}).`,
    steps: [
      `Since n = ${Number(n.toFixed(3))} ≠ -1, apply the Power Rule ∫x^n dx = x^(n+1)/(n+1) + C.`,
      `New exponent n + 1 = ${Number(newPow.toFixed(3))}.`,
    ],
  };
}

/**
 * Integrates general exponential a^x cleanly, handling invalid bases and a = 1 separately.
 */
export function integrateExponentialBase(base: number): AntiderivativeResult {
  if (!Number.isFinite(base) || base <= 0) {
    return {
      status: 'invalid_domain',
      integrandTex: 'a^x',
      antiderivativeTex: String.raw`\text{Invalid base } a \le 0`,
      domainCondition: 'Exponential base a must be strictly positive (a > 0).',
      verificationNote: 'a^x is not real-valued for general x when a ≤ 0.',
      steps: [],
    };
  }
  if (Math.abs(base - 1) < 1e-10) {
    return {
      status: 'exact_symbolic',
      integrandTex: '1^x = 1',
      antiderivativeTex: 'x + C',
      antiderivativeAst: X,
      fn: () => 1,
      antiderivFn: (x) => x,
      domainCondition: 'All real numbers ℝ (base a = 1 is constant 1, never divide by ln 1 = 0).',
      verificationNote: 'd/dx[x + C] = 1 = 1^x.',
      steps: [
        'Base a = 1 reduces integrand 1^x identically to constant 1.',
        'Integrate constant directly: ∫1 dx = x + C (avoid dividing by ln 1 = 0).',
      ],
    };
  }
  const anti = div(expB(base, X), unary('ln', c(base)));
  const bStr = Math.abs(base - Math.E) < 1e-8 ? 'e' : Number(base.toFixed(3)).toString();
  return {
    status: 'exact_symbolic',
    integrandTex: `${bStr}^x`,
    antiderivativeTex: Math.abs(base - Math.E) < 1e-8 ? 'e^x + C' : String.raw`\frac{${bStr}^x}{\ln ${bStr}} + C`,
    antiderivativeAst: anti,
    fn: (x) => Math.pow(base, x),
    antiderivFn: (x) => Math.pow(base, x) / Math.log(base),
    domainCondition: 'All real numbers ℝ.',
    verificationNote: `d/dx[${bStr}^x / ln(${bStr})] = ${bStr}^x.`,
    steps: [
      `Since base a = ${bStr} > 0 and a ≠ 1, divide by ln(${bStr}) to invert (a^x)' = a^x ln a.`,
    ],
  };
}

/**
 * Verifies any proposed AST antiderivative against numeric integrand values via symbolic differentiation.
 */
export function verifyAntiderivativeSymbolic(
  antiderivAst: ExprNode,
  integrandFn: (x: number) => number | null,
  testPoints: number[]
): { verified: boolean; derivativeTex: string; maxResidual: number } {
  const diffRes = differentiateAst(antiderivAst);
  if (!diffRes.supported || !diffRes.derivativeAst) {
    return { verified: false, derivativeTex: 'Unsupported', maxResidual: Infinity };
  }
  let maxResidual = 0;
  for (const x of testPoints) {
    const target = integrandFn(x);
    const derived = evalAst(diffRes.derivativeAst, x);
    if (target === null || !derived.domainOk || derived.value === null) return { verified: false, derivativeTex: diffRes.derivativeTex, maxResidual: Infinity };
    maxResidual = Math.max(maxResidual, Math.abs(target - derived.value));
  }
  return {
    verified: maxResidual < 1e-7,
    derivativeTex: diffRes.derivativeTex,
    maxResidual,
  };
}

/**
 * Computes exact Left, Right, or Midpoint Riemann sums with orientation and non-finite checks.
 */
export function computeRiemannSum(
  fn: (x: number) => number | null,
  a: number,
  b: number,
  n: number,
  method: 'left' | 'right' | 'midpoint'
): RiemannSummary {
  const count = Math.max(1, Math.min(2000, Math.round(n)));
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { method, n: count, dx: 0, rectangles: [], riemannSum: 0, signedNote: '', valid: false, errorMsg: 'Limits must be finite.' };
  }
  if (Math.abs(b - a) < EPS) {
    return { method, n: count, dx: 0, rectangles: [], riemannSum: 0, signedNote: 'Zero-width interval contributes 0.', valid: true };
  }
  const dx = (b - a) / count;
  const rectangles: { x0: number; x1: number; sampleX: number; height: number }[] = [];
  let sum = 0;

  for (let k = 0; k < count; k++) {
    const x0 = a + k * dx;
    const x1 = a + (k + 1) * dx;
    const sampleX = method === 'left' ? x0 : method === 'right' ? x1 : (x0 + x1) / 2;
    const val = fn(sampleX);
    if (val === null || !Number.isFinite(val)) {
      return {
        method,
        n: count,
        dx,
        rectangles: [],
        riemannSum: 0,
        signedNote: '',
        valid: false,
        errorMsg: `Singularity or undefined integrand encountered near x = ${sampleX.toFixed(3)}.`,
      };
    }
    sum += val * dx;
    if (count <= 80) {
      rectangles.push({ x0, x1, sampleX, height: val });
    }
  }

  return {
    method,
    n: count,
    dx,
    rectangles,
    riemannSum: sum,
    signedNote: sum >= 0 ? 'Net signed accumulation is nonnegative.' : 'Net signed accumulation is negative (or reversed bounds).',
    valid: true,
  };
}

/**
 * Exact closed-form definite integrals for known benchmarks, plus safe composite Simpson's
 * numerical estimation guarding against known poles/singularities.
 */
export function evaluateSafeDefiniteIntegral(
  fn: (x: number) => number | null,
  a: number,
  b: number,
  knownPoles: number[] = [],
  subIntervals = 240
): DefiniteEvalResult {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { status: 'invalid_domain', value: null, positivePart: null, negativeMagPart: null, totalArea: null, note: 'Unbounded limit.' };
  }
  if (Math.abs(b - a) < EPS) {
    return { status: 'exact_definite', value: 0, positivePart: 0, negativeMagPart: 0, totalArea: 0, note: 'Equal limits ∫_a^a f(x)dx = 0.' };
  }

  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const sign = b >= a ? 1 : -1;

  for (const p of knownPoles) {
    if (p >= lo - 1e-8 && p <= hi + 1e-8) {
      return {
        status: 'singular_interval',
        value: null,
        positivePart: null,
        negativeMagPart: null,
        totalArea: null,
        note: `Ordinary Riemann integral does NOT exist on [${lo}, ${hi}]: pole/singularity at x = ${p}. Do NOT misapply odd symmetry or F(b)−F(a) across it!`,
      };
    }
  }

  const evenN = Math.max(20, subIntervals % 2 === 0 ? subIntervals : subIntervals + 1);
  const h = (hi - lo) / evenN;
  let signedSum = 0;
  let posSum = 0;
  let negMagSum = 0;

  for (let i = 0; i <= evenN; i++) {
    const x = lo + i * h;
    const y = fn(x);
    if (y === null || !Number.isFinite(y) || Math.abs(y) > 1e8) {
      return {
        status: 'singular_interval',
        value: null,
        positivePart: null,
        negativeMagPart: null,
        totalArea: null,
        note: `Integrand undefined or unbounded near x = ${x.toFixed(3)}.`,
      };
    }
    const w = i === 0 || i === evenN ? 1 : i % 2 === 1 ? 4 : 2;
    signedSum += w * y;
    // Use trapezoid weights for non-smooth |y| max(y, 0) decomposition
    const tw = i === 0 || i === evenN ? 0.5 : 1;
    posSum += tw * Math.max(0, y);
    negMagSum += tw * Math.max(0, -y);
  }

  const signedIntegral = sign * (h / 3) * signedSum;
  const posPart = h * posSum;
  const negMagPart = h * negMagSum;

  return {
    status: 'numerical_approx',
    value: signedIntegral,
    positivePart: posPart,
    negativeMagPart: negMagPart,
    totalArea: posPart + negMagPart,
    note: sign === -1 ? 'Reversed bounds (b < a) negate the signed integral.' : 'Computed via singularity-checked quadrature.',
  };
}

/**
 * Solves completing the square + discriminant classification for 1/(A x^2 + B x + C)
 */
export function analyzeQuadraticDenominator(A: number, B: number, C: number): {
  valid: boolean;
  discriminant: number;
  caseLabel: 'irreducible_arctan' | 'repeated_linear' | 'distinct_roots';
  vertexH: number;
  constantShiftK: number;
  summary: string;
} {
  if (Math.abs(A) < EPS) {
    return {
      valid: false,
      discriminant: 0,
      caseLabel: 'repeated_linear',
      vertexH: 0,
      constantShiftK: 0,
      summary: 'A = 0 is linear, not a quadratic denominator.',
    };
  }
  const disc = B * B - 4 * A * C;
  const vertexH = B / (2 * A);
  const constantShiftK = (4 * A * C - B * B) / (4 * A * A);

  if (disc < -1e-9) {
    return {
      valid: true,
      discriminant: disc,
      caseLabel: 'irreducible_arctan',
      vertexH,
      constantShiftK,
      summary: `Δ = ${disc.toFixed(2)} < 0: Irreducible quadratic → Arctan standard form after completing square.`,
    };
  }
  if (Math.abs(disc) <= 1e-9) {
    return {
      valid: true,
      discriminant: 0,
      caseLabel: 'repeated_linear',
      vertexH,
      constantShiftK: 0,
      summary: `Δ = 0: Repeated factor A(x + ${vertexH.toFixed(2)})² → Direct power rule -1/[A(x+h)].`,
    };
  }
  return {
    valid: true,
    discriminant: disc,
    caseLabel: 'distinct_roots',
    vertexH,
    constantShiftK,
    summary: `Δ = ${disc.toFixed(2)} > 0: Splits into two distinct real roots → Difference-of-squares partial fractions (ln|...|).`,
  };
}

/** Re-export AST helper builders for Module labs checking F'(x)=f(x) */
export { astToTex, add, sub, mul, div, powC, unary, c, X };
