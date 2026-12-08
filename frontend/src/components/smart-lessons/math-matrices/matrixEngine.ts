// Shared mathematical calculation engine for Matrices & Determinants (Modules 01-12)
// Pure local arithmetic with exact rational formatting support for small educational matrices.

export type Matrix = number[][];

export interface Rational {
  num: number;
  den: number;
}

const EPS = 1e-9;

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

/** Format a number cleanly, converting exact integers or clean rationals when possible */
export function formatEntry(val: number, maxDen = 1000): string {
  if (Math.abs(val) < EPS) return '0';
  if (Math.abs(val - Math.round(val)) < 1e-7) {
    return String(Math.round(val));
  }
  // Continued fraction / best rational approximation for small integers
  const sign = val < 0 ? -1 : 1;
  const x = Math.abs(val);
  let bestNum = 1;
  let bestDen = 1;
  let bestErr = Math.abs(x - 1);

  for (let d = 1; d <= 120; d++) {
    const n = Math.round(x * d);
    const err = Math.abs(x - n / d);
    if (err < bestErr) {
      bestErr = err;
      bestNum = n;
      bestDen = d;
    }
    if (err < 1e-7) break;
  }

  if (bestErr < 1e-6 && bestDen <= maxDen) {
    const g = gcd(bestNum, bestDen);
    const n = (sign * bestNum) / g;
    const d = bestDen / g;
    return d === 1 ? `${n}` : `${n}/${d}`;
  }

  return Number(val.toFixed(3)).toString();
}

export function formatRationalFrac(num: number, den: number): string {
  if (den === 0) return 'undefined';
  if (num === 0) return '0';
  const sign = (num < 0 ? -1 : 1) * (den < 0 ? -1 : 1);
  const a = Math.abs(Math.round(num));
  const b = Math.abs(Math.round(den));
  if (Math.abs(num - Math.round(num)) > 1e-6 || Math.abs(den - Math.round(den)) > 1e-6) {
    return formatEntry(num / den);
  }
  const g = gcd(a, b);
  const sn = (sign * a) / g;
  const sd = b / g;
  return sd === 1 ? `${sn}` : `${sn}/${sd}`;
}

export function getDimensions(A: Matrix): { rows: number; cols: number } {
  const rows = A.length;
  const cols = rows > 0 ? A[0].length : 0;
  return { rows, cols };
}

export function isValidMatrix(A: Matrix): boolean {
  if (!Array.isArray(A) || A.length === 0) return false;
  const cols = A[0]?.length ?? 0;
  if (cols === 0) return false;
  return A.every(
    (row) => Array.isArray(row) && row.length === cols && row.every((v) => typeof v === 'number' && Number.isFinite(v))
  );
}

export function cloneMatrix(A: Matrix): Matrix {
  return A.map((row) => [...row]);
}

export function createZeroMatrix(rows: number, cols: number): Matrix {
  return Array.from({ length: rows }, () => Array(cols).fill(0));
}

export function createIdentityMatrix(n: number): Matrix {
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
  );
}

export function areMatricesEqual(A: Matrix, B: Matrix, tol = 1e-7): boolean {
  if (!isValidMatrix(A) || !isValidMatrix(B)) return false;
  const dimA = getDimensions(A);
  const dimB = getDimensions(B);
  if (dimA.rows !== dimB.rows || dimA.cols !== dimB.cols) return false;
  for (let i = 0; i < dimA.rows; i++) {
    for (let j = 0; j < dimA.cols; j++) {
      if (Math.abs(A[i][j] - B[i][j]) > tol) return false;
    }
  }
  return true;
}

export function addMatrices(A: Matrix, B: Matrix): { ok: true; result: Matrix } | { ok: false; error: string } {
  if (!isValidMatrix(A) || !isValidMatrix(B)) return { ok: false, error: 'Invalid matrix dimensions.' };
  const dA = getDimensions(A);
  const dB = getDimensions(B);
  if (dA.rows !== dB.rows || dA.cols !== dB.cols) {
    return { ok: false, error: `Addition requires identical orders: A is ${dA.rows}×${dA.cols}, B is ${dB.rows}×${dB.cols}.` };
  }
  const result = A.map((row, i) => row.map((v, j) => v + B[i][j]));
  return { ok: true, result };
}

export function subtractMatrices(A: Matrix, B: Matrix): { ok: true; result: Matrix } | { ok: false; error: string } {
  if (!isValidMatrix(A) || !isValidMatrix(B)) return { ok: false, error: 'Invalid matrix dimensions.' };
  const dA = getDimensions(A);
  const dB = getDimensions(B);
  if (dA.rows !== dB.rows || dA.cols !== dB.cols) {
    return { ok: false, error: `Subtraction requires identical orders: A is ${dA.rows}×${dA.cols}, B is ${dB.rows}×${dB.cols}.` };
  }
  const result = A.map((row, i) => row.map((v, j) => v - B[i][j]));
  return { ok: true, result };
}

export function scaleMatrix(A: Matrix, k: number): Matrix {
  return A.map((row) => row.map((v) => k * v));
}

export function multiplyMatrices(A: Matrix, B: Matrix): { ok: true; result: Matrix } | { ok: false; error: string } {
  if (!isValidMatrix(A) || !isValidMatrix(B)) return { ok: false, error: 'Invalid matrix.' };
  const dA = getDimensions(A);
  const dB = getDimensions(B);
  if (dA.cols !== dB.rows) {
    return {
      ok: false,
      error: `Incompatible orders for AB: columns of A (${dA.cols}) must equal rows of B (${dB.rows}).`,
    };
  }
  const result = createZeroMatrix(dA.rows, dB.cols);
  for (let i = 0; i < dA.rows; i++) {
    for (let j = 0; j < dB.cols; j++) {
      let sum = 0;
      for (let k = 0; k < dA.cols; k++) {
        sum += A[i][k] * B[k][j];
      }
      result[i][j] = Math.abs(sum) < EPS ? 0 : sum;
    }
  }
  return { ok: true, result };
}

export function transposeMatrix(A: Matrix): Matrix {
  if (!isValidMatrix(A)) return [];
  const { rows, cols } = getDimensions(A);
  const T = createZeroMatrix(cols, rows);
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      T[j][i] = A[i][j];
    }
  }
  return T;
}

export interface MatrixClassification {
  orderLabel: string;
  isRow: boolean;
  isColumn: boolean;
  isSquare: boolean;
  isRectangular: boolean;
  isZero: boolean;
  isDiagonal: boolean;
  isScalar: boolean;
  scalarLambda: number | null;
  isIdentity: boolean;
  isUpperTriangular: boolean;
  isLowerTriangular: boolean;
  isSymmetric: boolean;
  isSkewSymmetric: boolean;
}

export function classifyMatrix(A: Matrix): MatrixClassification {
  const { rows, cols } = getDimensions(A);
  const isRow = rows === 1;
  const isColumn = cols === 1;
  const isSquare = rows === cols;
  const isRectangular = rows !== cols;

  let isZero = true;
  let isDiagonal = isSquare;
  let isUpperTriangular = isSquare;
  let isLowerTriangular = isSquare;
  let isSymmetric = isSquare;
  let isSkewSymmetric = isSquare;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const v = A[i][j];
      if (Math.abs(v) > EPS) isZero = false;
      if (isSquare) {
        if (i !== j && Math.abs(v) > EPS) isDiagonal = false;
        if (i > j && Math.abs(v) > EPS) isUpperTriangular = false;
        if (i < j && Math.abs(v) > EPS) isLowerTriangular = false;
        if (Math.abs(v - A[j][i]) > EPS) isSymmetric = false;
        if (Math.abs(v + A[j][i]) > EPS) isSkewSymmetric = false;
      }
    }
  }

  let isScalar = false;
  let scalarLambda: number | null = null;
  let isIdentity = false;
  if (isDiagonal && rows > 0) {
    const first = A[0][0];
    if (A.every((row, i) => Math.abs(row[i] - first) <= EPS)) {
      isScalar = true;
      scalarLambda = first;
      if (Math.abs(first - 1) <= EPS) {
        isIdentity = true;
      }
    }
  }

  return {
    orderLabel: `${rows} × ${cols}`,
    isRow,
    isColumn,
    isSquare,
    isRectangular,
    isZero,
    isDiagonal,
    isScalar,
    scalarLambda,
    isIdentity,
    isUpperTriangular,
    isLowerTriangular,
    isSymmetric,
    isSkewSymmetric,
  };
}

export type ElementaryOpType = 'swap' | 'scale' | 'replace';
export type ElementaryAxis = 'row' | 'col';

export interface ElementaryOp {
  axis: ElementaryAxis;
  type: ElementaryOpType;
  targetIdx: number; // 0-indexed (i)
  sourceIdx?: number; // 0-indexed (j) for swap or replace
  scalar?: number; // k for scale or replace
}

export function applyElementaryOp(
  A: Matrix,
  op: ElementaryOp
): { ok: true; result: Matrix; notation: string; inverseNotation: string; detFactor: number } | { ok: false; error: string } {
  const { rows, cols } = getDimensions(A);
  const limit = op.axis === 'row' ? rows : cols;
  const prefix = op.axis === 'row' ? 'R' : 'C';

  if (op.targetIdx < 0 || op.targetIdx >= limit) {
    return { ok: false, error: `Invalid target index ${prefix}${op.targetIdx + 1}.` };
  }

  const M = cloneMatrix(A);

  if (op.type === 'swap') {
    const j = op.sourceIdx ?? -1;
    if (j < 0 || j >= limit || j === op.targetIdx) {
      return { ok: false, error: `Select two distinct ${op.axis}s to interchange.` };
    }
    if (op.axis === 'row') {
      const tmp = M[op.targetIdx];
      M[op.targetIdx] = M[j];
      M[j] = tmp;
    } else {
      for (let r = 0; r < rows; r++) {
        const tmp = M[r][op.targetIdx];
        M[r][op.targetIdx] = M[r][j];
        M[r][j] = tmp;
      }
    }
    const notation = `${prefix}_${op.targetIdx + 1} \\leftrightarrow ${prefix}_${j + 1}`;
    return { ok: true, result: M, notation, inverseNotation: notation, detFactor: -1 };
  }

  if (op.type === 'scale') {
    const k = op.scalar ?? 0;
    if (Math.abs(k) < EPS) {
      return { ok: false, error: 'Zero scalar scaling (k = 0) is NOT an elementary operation because it is irreversible.' };
    }
    if (op.axis === 'row') {
      for (let c = 0; c < cols; c++) M[op.targetIdx][c] *= k;
    } else {
      for (let r = 0; r < rows; r++) M[r][op.targetIdx] *= k;
    }
    const kStr = formatEntry(k);
    const invKStr = formatEntry(1 / k);
    return {
      ok: true,
      result: M,
      notation: `${prefix}_${op.targetIdx + 1} \\rightarrow ${kStr}${prefix}_${op.targetIdx + 1}`,
      inverseNotation: `${prefix}_${op.targetIdx + 1} \\rightarrow (${invKStr})${prefix}_${op.targetIdx + 1}`,
      detFactor: k,
    };
  }

  // replace: target -> target + k * source
  const j = op.sourceIdx ?? -1;
  const k = op.scalar ?? 0;
  if (j < 0 || j >= limit || j === op.targetIdx) {
    return { ok: false, error: `Replacement requires two distinct ${op.axis}s (i ≠ j).` };
  }
  if (op.axis === 'row') {
    for (let c = 0; c < cols; c++) {
      M[op.targetIdx][c] += k * M[j][c];
      if (Math.abs(M[op.targetIdx][c]) < EPS) M[op.targetIdx][c] = 0;
    }
  } else {
    for (let r = 0; r < rows; r++) {
      M[r][op.targetIdx] += k * M[r][j];
      if (Math.abs(M[r][op.targetIdx]) < EPS) M[r][op.targetIdx] = 0;
    }
  }
  const signStr = k >= 0 ? `+ ${formatEntry(k)}` : `- ${formatEntry(Math.abs(k))}`;
  const invSignStr = -k >= 0 ? `+ ${formatEntry(-k)}` : `- ${formatEntry(Math.abs(-k))}`;
  return {
    ok: true,
    result: M,
    notation: `${prefix}_${op.targetIdx + 1} \\rightarrow ${prefix}_${op.targetIdx + 1} ${signStr}${prefix}_${j + 1}`,
    inverseNotation: `${prefix}_${op.targetIdx + 1} \\rightarrow ${prefix}_${op.targetIdx + 1} ${invSignStr}${prefix}_${j + 1}`,
    detFactor: 1,
  };
}

export function getSubmatrix(A: Matrix, delRow: number, delCol: number): Matrix {
  return A.filter((_, i) => i !== delRow).map((row) => row.filter((_, j) => j !== delCol));
}

export function determinant(A: Matrix): { ok: true; value: number } | { ok: false; error: string } {
  if (!isValidMatrix(A)) return { ok: false, error: 'Invalid matrix.' };
  const { rows, cols } = getDimensions(A);
  if (rows !== cols) {
    return { ok: false, error: `Determinant is defined only for square matrices (received ${rows}×${cols}).` };
  }
  if (rows === 1) return { ok: true, value: A[0][0] };
  if (rows === 2) return { ok: true, value: A[0][0] * A[1][1] - A[0][1] * A[1][0] };
  if (rows === 3) {
    const val =
      A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) -
      A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) +
      A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
    return { ok: true, value: Math.abs(val) < EPS ? 0 : val };
  }
  // General cofactor fallback for small n
  let det = 0;
  for (let j = 0; j < cols; j++) {
    const sub = getSubmatrix(A, 0, j);
    const subDet = determinant(sub);
    if (!subDet.ok) return subDet;
    det += (j % 2 === 0 ? 1 : -1) * A[0][j] * subDet.value;
  }
  return { ok: true, value: Math.abs(det) < EPS ? 0 : det };
}

export function minorOf(A: Matrix, row: number, col: number): { ok: true; value: number; submatrix: Matrix } | { ok: false; error: string } {
  const { rows, cols } = getDimensions(A);
  if (rows !== cols) return { ok: false, error: 'Minors are defined for square matrices.' };
  if (rows === 1) return { ok: true, value: 1, submatrix: [] }; // Empty determinant convention M_11 = 1
  const sub = getSubmatrix(A, row, col);
  const d = determinant(sub);
  if ('error' in d) return { ok: false, error: d.error };
  return { ok: true, value: d.value, submatrix: sub };
}

export function cofactorOf(A: Matrix, row: number, col: number): { ok: true; value: number; minor: number; sign: 1 | -1 } | { ok: false; error: string } {
  const m = minorOf(A, row, col);
  if ('error' in m) return { ok: false, error: m.error };
  const sign: 1 | -1 = (row + col) % 2 === 0 ? 1 : -1;
  const value = sign * m.value;
  return { ok: true, value: Math.abs(value) < EPS ? 0 : value, minor: m.value, sign };
}

export function cofactorMatrix(A: Matrix): { ok: true; result: Matrix } | { ok: false; error: string } {
  const { rows, cols } = getDimensions(A);
  if (rows !== cols) return { ok: false, error: 'Cofactor matrix requires a square matrix.' };
  const C = createZeroMatrix(rows, cols);
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const c = cofactorOf(A, i, j);
      if ('error' in c) return { ok: false, error: c.error };
      C[i][j] = c.value;
    }
  }
  return { ok: true, result: C };
}

export function adjointMatrix(A: Matrix): { ok: true; adjoint: Matrix; cofactors: Matrix } | { ok: false; error: string } {
  const cof = cofactorMatrix(A);
  if ('error' in cof) return { ok: false, error: cof.error };
  return { ok: true, adjoint: transposeMatrix(cof.result), cofactors: cof.result };
}

export function inverseMatrix(
  A: Matrix
): { ok: true; inverse: Matrix; det: number; adjoint: Matrix; isNearSingular: boolean } | { ok: false; error: string; det?: number; adjoint?: Matrix } {
  const detRes = determinant(A);
  if ('error' in detRes) return { ok: false, error: detRes.error };
  const det = detRes.value;
  const adjRes = adjointMatrix(A);
  if ('error' in adjRes) return { ok: false, error: adjRes.error };

  if (Math.abs(det) < 1e-10) {
    return {
      ok: false,
      error: 'Matrix is singular (det(A) = 0), so its inverse does not exist.',
      det: 0,
      adjoint: adjRes.adjoint,
    };
  }
  const isNearSingular = Math.abs(det) < 1e-3;
  const inverse = scaleMatrix(adjRes.adjoint, 1 / det);
  return { ok: true, inverse, det, adjoint: adjRes.adjoint, isNearSingular };
}

export function triangleAreaFromPoints(
  p1: [number, number],
  p2: [number, number],
  p3: [number, number]
): { det: number; signedArea: number; area: number; isCollinear: boolean } {
  const M: Matrix = [
    [p1[0], p1[1], 1],
    [p2[0], p2[1], 1],
    [p3[0], p3[1], 1],
  ];
  const d = determinant(M);
  const det = d.ok ? d.value : 0;
  const signedArea = 0.5 * det;
  const area = Math.abs(signedArea);
  return {
    det,
    signedArea,
    area,
    isCollinear: area < 1e-9,
  };
}

export interface LinearSystemResult {
  classification: 'unique' | 'no_solution' | 'infinite_solutions';
  det: number;
  cramerDets: number[];
  solution?: number[];
  explanation: string;
}

export function solveLinearSystem(A: Matrix, B: number[]): LinearSystemResult {
  const n = A.length;
  const dRes = determinant(A);
  const D = dRes.ok ? dRes.value : 0;

  const cramerDets: number[] = [];
  for (let col = 0; col < n; col++) {
    const Ai = A.map((row, r) => row.map((v, c) => (c === col ? B[r] : v)));
    const di = determinant(Ai);
    cramerDets.push(di.ok ? di.value : 0);
  }

  if (Math.abs(D) > 1e-9) {
    const solution = cramerDets.map((di) => {
      const val = di / D;
      return Math.abs(val) < EPS ? 0 : val;
    });
    return {
      classification: 'unique',
      det: D,
      cramerDets,
      solution,
      explanation: `Since D = ${formatEntry(D)} ≠ 0, the coefficient matrix is nonsingular and the system admits a unique solution.`,
    };
  }

  // D == 0: perform Gaussian elimination on [A | B] to distinguish no_solution vs infinite_solutions reliably
  const aug = A.map((row, i) => [...row, B[i]]);
  let pivotRow = 0;
  for (let col = 0; col < n && pivotRow < n; col++) {
    let best = pivotRow;
    for (let r = pivotRow + 1; r < n; r++) {
      if (Math.abs(aug[r][col]) > Math.abs(aug[best][col])) best = r;
    }
    if (Math.abs(aug[best][col]) < 1e-9) continue;
    const tmp = aug[pivotRow];
    aug[pivotRow] = aug[best];
    aug[best] = tmp;
    const piv = aug[pivotRow][col];
    for (let c = col; c <= n; c++) aug[pivotRow][c] /= piv;
    for (let r = 0; r < n; r++) {
      if (r !== pivotRow && Math.abs(aug[r][col]) > 1e-9) {
        const factor = aug[r][col];
        for (let c = col; c <= n; c++) aug[r][c] -= factor * aug[pivotRow][c];
      }
    }
    pivotRow++;
  }

  for (let r = 0; r < n; r++) {
    const allZeroCoeff = aug[r].slice(0, n).every((v) => Math.abs(v) < 1e-8);
    if (allZeroCoeff && Math.abs(aug[r][n]) > 1e-8) {
      return {
        classification: 'no_solution',
        det: 0,
        cramerDets,
        explanation: 'D = 0 and row reduction yields a contradiction (0 = nonzero constant). The system is inconsistent (no solution).',
      };
    }
  }

  return {
    classification: 'infinite_solutions',
    det: 0,
    cramerDets,
    explanation: 'D = 0 and all equations reduce consistently with free parameters. The system is consistent with infinitely many solutions.',
  };
}
