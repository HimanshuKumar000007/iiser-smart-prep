import { useState } from 'react';
import { GitMerge, RotateCcw, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  Matrix,
  solveLinearSystem,
  inverseMatrix,
  multiplyMatrices,
  formatEntry,
} from '../../matrixEngine';
import { InlineMath } from '../../MathView';

export function LinearSystemStudio() {
  const [varsCount, setVarsCount] = useState<2 | 3>(2);
  const [method, setMethod] = useState<'inverse' | 'cramer' | 'elimination'>('inverse');

  // 2x2 default: 2x + y = 5, x - y = 1
  const [A2, setA2] = useState<Matrix>([[2, 1], [1, -1]]);
  const [B2, setB2] = useState<number[]>([5, 1]);

  // 3x3 default: x + y + z = 6, 2y + 5z = -4, 2x + 5y - z = 27
  const [A3, setA3] = useState<Matrix>([
    [1, 1, 1],
    [0, 2, 5],
    [2, 5, -1],
  ]);
  const [B3, setB3] = useState<number[]>([6, -4, 27]);

  const A = varsCount === 2 ? A2 : A3;
  const B = varsCount === 2 ? B2 : B3;

  const updateA = (r: number, c: number, val: number) => {
    if (varsCount === 2) {
      setA2((p) => p.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? val : v)) : row)));
    } else {
      setA3((p) => p.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? val : v)) : row)));
    }
  };

  const updateB = (r: number, val: number) => {
    if (varsCount === 2) {
      setB2((p) => p.map((v, i) => (i === r ? val : v)));
    } else {
      setB3((p) => p.map((v, i) => (i === r ? val : v)));
    }
  };

  const resetAll = () => {
    setA2([[2, 1], [1, -1]]);
    setB2([5, 1]);
    setA3([[1, 1, 1], [0, 2, 5], [2, 5, -1]]);
    setB3([6, -4, 27]);
  };

  const sysRes = solveLinearSystem(A, B);
  const invRes = inverseMatrix(A);
  const bCol = B.map((v) => [v]);
  const xFromInv = invRes.ok ? multiplyMatrices(invRes.inverse, bCol) : null;

  // For 2x2 coordinate plot: a1*x + b1*y = c1 -> y = (c1 - a1*x)/b1
  const buildLinePts = (a: number, b: number, c: number): string => {
    const toSvg = (x: number, y: number) => [110 + x * 18, 110 - y * 18];
    if (Math.abs(b) > 1e-9) {
      const yLeft = (c - a * -6) / b;
      const yRight = (c - a * 6) / b;
      const p1 = toSvg(-6, yLeft);
      const p2 = toSvg(6, yRight);
      return `${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`;
    } else if (Math.abs(a) > 1e-9) {
      const xVal = c / a;
      const p1 = toSvg(xVal, -6);
      const p2 = toSvg(xVal, 6);
      return `${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`;
    }
    return '';
  };

  const varNames = varsCount === 2 ? ['x', 'y'] : ['x', 'y', 'z'];

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <GitMerge className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 12: Simultaneous Linear Equation Studio
            </h4>
            <p className="text-xs text-white/55">
              Solve 2×2 or 3×3 systems via Matrix Inverse, Cramer’s Rule, or Elimination, and test singular consistency cases.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/10 text-xs font-mono">
            <button
              type="button"
              onClick={() => setVarsCount(2)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                varsCount === 2 ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60'
              }`}
            >
              2 Variables
            </button>
            <button
              type="button"
              onClick={() => setVarsCount(3)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                varsCount === 3 ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60'
              }`}
            >
              3 Variables
            </button>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Presets & Method Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setVarsCount(2);
              setA2([[2, 1], [1, -1]]);
              setB2([5, 1]);
            }}
            className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-pointer"
          >
            Unique (2, 1)
          </button>
          <button
            type="button"
            onClick={() => {
              setVarsCount(2);
              setA2([[1, 1], [2, 2]]);
              setB2([2, 5]);
            }}
            className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 cursor-pointer"
          >
            Inconsistent (No Solution)
          </button>
          <button
            type="button"
            onClick={() => {
              setVarsCount(2);
              setA2([[1, 1], [2, 2]]);
              setB2([2, 4]);
            }}
            className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 cursor-pointer"
          >
            Infinite Solutions
          </button>
        </div>

        <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/10">
          {(
            [
              { id: 'inverse', label: 'Inverse (A⁻¹B)' },
              { id: 'cramer', label: 'Cramer’s Rule' },
              { id: 'elimination', label: 'Elimination' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMethod(m.id)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                method === m.id ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-white/60'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Equation Editor + Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="p-4 rounded-xl bg-[#050711] border border-white/10 space-y-2.5 text-xs font-mono">
            <span className="text-white/50 block uppercase text-[10px] font-bold">
              System Equations (Edit coefficients &amp; constants)
            </span>
            {A.map((row, r) => (
              <div key={r} className="flex flex-wrap items-center gap-1.5">
                {row.map((val, c) => (
                  <div key={c} className="flex items-center gap-1">
                    {c > 0 && <span className="text-white/50">+</span>}
                    <input
                      type="number"
                      step="any"
                      value={val}
                      onChange={(e) => updateA(r, c, parseFloat(e.target.value) || 0)}
                      className="w-12 px-1 py-1 rounded bg-[#090D22] border border-white/15 text-center text-cyan-300"
                    />
                    <span className="text-white/75">{varNames[c]}</span>
                  </div>
                ))}
                <span className="text-white/50 mx-1">=</span>
                <input
                  type="number"
                  step="any"
                  value={B[r]}
                  onChange={(e) => updateB(r, parseFloat(e.target.value) || 0)}
                  className="w-14 px-1 py-1 rounded bg-[#090D22] border border-amber-500/30 text-center text-amber-300 font-bold"
                />
              </div>
            ))}
          </div>

          {/* Method Calculation Display */}
          <div className="p-4 rounded-xl bg-[#050711] border border-white/10 space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-white/55">Coefficient Determinant D = det(A):</span>
              <strong className={Math.abs(sysRes.det) > 1e-9 ? 'text-emerald-300' : 'text-rose-300'}>
                {formatEntry(sysRes.det)}
              </strong>
            </div>

            {method === 'cramer' && (
              <div className="flex flex-wrap gap-2 pt-1">
                {sysRes.cramerDets.map((di, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded bg-[#090D22] border border-white/10 text-cyan-200">
                    D_{varNames[idx]} = {formatEntry(di)}
                  </span>
                ))}
              </div>
            )}

            {method === 'inverse' && xFromInv && xFromInv.ok && (
              <div className="text-cyan-200 pt-1">
                Applying <InlineMath math="X = A^{-1}B" /> directly computes the unique vector{' '}
                {varNames.map((v, i) => `${v} = ${formatEntry(xFromInv.result[i][0])}`).join(', ')}.
              </div>
            )}

            <div
              className={`p-3 rounded-xl border mt-2 flex items-start gap-2 ${
                sysRes.classification === 'unique'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                  : sysRes.classification === 'no_solution'
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
              }`}
            >
              {sysRes.classification === 'unique' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <div className="font-bold">
                  {sysRes.classification === 'unique' && sysRes.solution
                    ? `Consistent (Unique Solution): ${varNames
                        .map((v, i) => `${v} = ${formatEntry(sysRes.solution![i])}`)
                        .join(', ')}`
                    : sysRes.classification === 'no_solution'
                    ? 'Inconsistent System — No Solution'
                    : 'Consistent System — Infinitely Many Solutions'}
                </div>
                <p className="text-[11px] opacity-85 font-sans">{sysRes.explanation}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2D Graph for 2-variable system */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center justify-center">
          {varsCount === 2 ? (
            <>
              <svg viewBox="0 0 220 220" className="w-full max-w-[220px] h-auto">
                <line x1="10" y1="110" x2="210" y2="110" stroke="rgba(255,255,255,0.18)" />
                <line x1="110" y1="10" x2="110" y2="210" stroke="rgba(255,255,255,0.18)" />
                <polyline
                  points={buildLinePts(A2[0][0], A2[0][1], B2[0])}
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.2"
                />
                <polyline
                  points={buildLinePts(A2[1][0], A2[1][1], B2[1])}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2.2"
                  strokeDasharray="4,3"
                />
                {sysRes.classification === 'unique' && sysRes.solution && (
                  <circle
                    cx={110 + sysRes.solution[0] * 18}
                    cy={110 - sysRes.solution[1] * 18}
                    r="4.5"
                    fill="#34d399"
                    stroke="#fff"
                    strokeWidth="1.2"
                  />
                )}
              </svg>
              <span className="text-[11px] font-mono text-white/60 mt-2 text-center">
                {sysRes.classification === 'unique'
                  ? 'Intersecting lines (1 unique point)'
                  : sysRes.classification === 'no_solution'
                  ? 'Distinct parallel lines (never intersect)'
                  : 'Coincident lines (overlap everywhere)'}
              </span>
            </>
          ) : (
            <div className="text-center py-8 space-y-2 text-xs font-mono text-white/60">
              <div className="text-cyan-300 font-bold">3D Planes Geometry</div>
              <p className="max-w-xs leading-relaxed font-sans">
                When <InlineMath math="\det(A) \neq 0" />, the three linear equations represent three planes intersecting at a single unique spatial point <InlineMath math="(x, y, z)" />.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
