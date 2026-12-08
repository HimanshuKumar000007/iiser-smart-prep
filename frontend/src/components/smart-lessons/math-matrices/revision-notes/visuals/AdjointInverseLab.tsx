import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import {
  Matrix,
  determinant,
  cofactorMatrix,
  adjointMatrix,
  inverseMatrix,
  multiplyMatrices,
  formatEntry,
  getDimensions,
} from '../../matrixEngine';

export const AdjointInverseLab: React.FC = () => {
  const [order, setOrder] = useState<2 | 3>(3);
  const [matrix2x2, setMatrix2x2] = useState<Matrix>([
    [2, 3],
    [1, 4],
  ]);

  const [matrix3x3, setMatrix3x3] = useState<Matrix>([
    [1, 2, -1],
    [0, 3, 2],
    [1, 0, 1],
  ]);

  const currentA = order === 2 ? matrix2x2 : matrix3x3;

  const detRes = useMemo(() => determinant(currentA), [currentA]);
  const detVal = detRes.ok ? detRes.value : 0;
  const isSingular = Math.abs(detVal) < 1e-9;

  const adjRes = useMemo(() => adjointMatrix(currentA), [currentA]);
  const invRes = useMemo(() => inverseMatrix(currentA), [currentA]);

  // Verification A * adj(A)
  const productA_adj = useMemo(() => {
    if (!adjRes.ok) return null;
    return multiplyMatrices(currentA, adjRes.adjoint);
  }, [currentA, adjRes]);

  const updateCell = (r: number, c: number, v: number) => {
    if (order === 2) {
      setMatrix2x2(matrix2x2.map((row, i) => row.map((val, j) => (i === r && j === c ? v : val))));
    } else {
      setMatrix3x3(matrix3x3.map((row, i) => row.map((val, j) => (i === r && j === c ? v : val))));
    }
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 12 — Adjoint & Matrix Inversion Engine
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Cofactor Matrix, Classical Adjugate & Multiplicative Inverse Pipeline
          </h4>
        </div>
        <div className="flex items-center gap-1.5 bg-[#090D22] p-1 rounded-xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setOrder(2)}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              order === 2 ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            2×2 Matrix
          </button>
          <button
            onClick={() => setOrder(3)}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              order === 3 ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            3×3 Matrix
          </button>
        </div>
      </div>

      {/* Grid Flow: Input A, Cofactors, Adjoint, and Inverse */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* 1. Input Matrix A */}
        <div className="p-3 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
          <span className="text-xs font-mono font-bold text-cyan-400">1. Matrix A</span>
          <div className="inline-flex items-center gap-1">
            <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-cyan-400 rounded-l-[2px]" />
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${order}, minmax(36px, 1fr))` }}>
              {currentA.map((row, r) =>
                row.map((val, c) => (
                  <input
                    key={`in-${r}-${c}`}
                    type="number"
                    value={val}
                    onChange={(e) => updateCell(r, c, parseFloat(e.target.value) || 0)}
                    className="w-10 h-8 text-center bg-white/5 border border-white/10 rounded font-mono text-xs text-white focus:bg-cyan-500/20 focus:border-cyan-400 focus:outline-none"
                  />
                ))
              )}
            </div>
            <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-cyan-400 rounded-r-[2px]" />
          </div>
          <span className="text-[10px] font-mono text-white/50">
            det(A) = <strong className="text-amber-400">{formatEntry(detVal)}</strong>
          </span>
        </div>

        {/* 2. Cofactor Matrix C */}
        <div className="p-3 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
          <span className="text-xs font-mono font-bold text-pink-400">2. Cofactor Matrix C</span>
          {adjRes.ok && (
            <div className="inline-flex items-center gap-1">
              <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-pink-400 rounded-l-[2px]" />
              <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${order}, minmax(36px, 1fr))` }}>
                {adjRes.cofactors.map((row, r) =>
                  row.map((val, c) => (
                    <div
                      key={`cof-${r}-${c}`}
                      className="w-10 h-8 rounded bg-pink-500/15 border border-pink-500/30 flex items-center justify-center font-mono text-xs font-bold text-pink-200"
                    >
                      {formatEntry(val)}
                    </div>
                  ))
                )}
              </div>
              <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-pink-400 rounded-r-[2px]" />
            </div>
          )}
          <span className="text-[10px] font-mono text-white/50">C_ij = (-1)^(i+j) M_ij</span>
        </div>

        {/* 3. Adjoint adj(A) = C^T */}
        <div className="p-3 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
          <span className="text-xs font-mono font-bold text-amber-400">3. Adjoint = Cᵀ</span>
          {adjRes.ok && (
            <div className="inline-flex items-center gap-1">
              <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-amber-400 rounded-l-[2px]" />
              <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${order}, minmax(36px, 1fr))` }}>
                {adjRes.adjoint.map((row, r) =>
                  row.map((val, c) => (
                    <div
                      key={`adj-${r}-${c}`}
                      className="w-10 h-8 rounded bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-mono text-xs font-bold text-amber-300"
                    >
                      {formatEntry(val)}
                    </div>
                  ))
                )}
              </div>
              <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-amber-400 rounded-r-[2px]" />
            </div>
          )}
          <span className="text-[10px] font-mono text-white/50">Transpose of cofactors</span>
        </div>

        {/* 4. Inverse A^-1 */}
        <div className="p-3 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
          <span className="text-xs font-mono font-bold text-emerald-400">4. Inverse A⁻¹</span>
          {invRes.ok ? (
            <div className="inline-flex items-center gap-1">
              <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-emerald-400 rounded-l-[2px]" />
              <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${order}, minmax(42px, 1fr))` }}>
                {invRes.inverse.map((row, r) =>
                  row.map((val, c) => (
                    <div
                      key={`inv-${r}-${c}`}
                      className="w-11 h-8 rounded bg-emerald-500/25 border border-emerald-500/50 flex items-center justify-center font-mono text-[11px] font-bold text-emerald-300"
                    >
                      {formatEntry(val)}
                    </div>
                  ))
                )}
              </div>
              <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-emerald-400 rounded-r-[2px]" />
            </div>
          ) : (
            <div className="h-16 flex items-center justify-center text-center p-2 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 font-mono text-[11px]">
              Singular matrix (det=0). Inverse does not exist!
            </div>
          )}
          <span className="text-[10px] font-mono text-white/50">A⁻¹ = adj(A) / det(A)</span>
        </div>
      </div>

      {/* Fundamental Adjoint Identity & Shortcut Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {/* Adjoint Identity Check */}
        <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-1.5 font-mono">
          <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold block">
            Fundamental Adjoint Identity
          </span>
          <div className="text-white/80 text-[11px]">
            <InlineMath math="A \\cdot \\text{adj}(A) = \\text{adj}(A) \\cdot A = \\det(A) \\cdot I" />
          </div>
          {productA_adj && productA_adj.ok && (
            <div className="p-2 rounded bg-black/40 border border-white/5 text-[11px] text-emerald-300">
              A · adj(A) = diag({detVal}, {detVal}{order === 3 ? `, ${detVal}` : ''}) = {detVal} · I
            </div>
          )}
        </div>

        {/* Adjoint Determinant Rule */}
        <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-1.5 font-mono">
          <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold block">
            Master Adjoint Determinant Formula
          </span>
          <div className="text-white/80 text-[11px]">
            <InlineMath math="\\det(\\text{adj}(A)) = (\\det A)^{n-1}" />
          </div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-[11px] text-cyan-200">
            For n = {order}: det(adj(A)) = ({formatEntry(detVal)})^{order - 1} ={' '}
            <strong>{formatEntry(Math.pow(detVal, order - 1))}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
