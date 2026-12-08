import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { Matrix, determinant, formatEntry } from '../../matrixEngine';

export const DeterminantCalculatorLab: React.FC = () => {
  const [order, setOrder] = useState<2 | 3>(3);
  const [method, setMethod] = useState<'expansion' | 'sarrus'>('expansion');
  const [expandAlong, setExpandAlong] = useState<'R1' | 'R2' | 'R3' | 'C1' | 'C2' | 'C3'>('R1');

  const [matrix2x2, setMatrix2x2] = useState<Matrix>([
    [3, 4],
    [2, 5],
  ]);

  const [matrix3x3, setMatrix3x3] = useState<Matrix>([
    [2, -1, 3],
    [1, 0, 4],
    [-2, 5, 1],
  ]);

  const currentMatrix = order === 2 ? matrix2x2 : matrix3x3;
  const detResult = useMemo(() => determinant(currentMatrix), [currentMatrix]);
  const detVal = detResult.ok ? detResult.value : 0;

  // 2x2 diagonal products
  const d2_main = matrix2x2[0][0] * matrix2x2[1][1];
  const d2_off = matrix2x2[0][1] * matrix2x2[1][0];

  // Sarrus products for 3x3
  const sarrusPositive = useMemo(() => {
    if (order !== 3) return [];
    const A = matrix3x3;
    const p1 = A[0][0] * A[1][1] * A[2][2];
    const p2 = A[0][1] * A[1][2] * A[2][0];
    const p3 = A[0][2] * A[1][0] * A[2][1];
    return [
      { text: `(${A[0][0]})(${A[1][1]})(${A[2][2]})`, val: p1 },
      { text: `(${A[0][1]})(${A[1][2]})(${A[2][0]})`, val: p2 },
      { text: `(${A[0][2]})(${A[1][0]})(${A[2][1]})`, val: p3 },
    ];
  }, [matrix3x3, order]);

  const sarrusNegative = useMemo(() => {
    if (order !== 3) return [];
    const A = matrix3x3;
    const n1 = A[0][2] * A[1][1] * A[2][0];
    const n2 = A[0][0] * A[1][2] * A[2][1];
    const n3 = A[0][1] * A[1][0] * A[2][2];
    return [
      { text: `(${A[0][2]})(${A[1][1]})(${A[2][0]})`, val: n1 },
      { text: `(${A[0][0]})(${A[1][2]})(${A[2][1]})`, val: n2 },
      { text: `(${A[0][1]})(${A[1][0]})(${A[2][2]})`, val: n3 },
    ];
  }, [matrix3x3, order]);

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
            Visual 08 — Determinant Calculation Engine
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            2×2 & 3×3 Determinants, Sarrus Rule & Laplace Expansion
          </h4>
        </div>
        <div className="flex items-center gap-1.5 bg-[#090D22] p-1 rounded-xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setOrder(2)}
            className={`px-3 py-1 rounded-lg cursor-pointer transition-all ${
              order === 2 ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            2×2 Determinant
          </button>
          <button
            onClick={() => setOrder(3)}
            className={`px-3 py-1 rounded-lg cursor-pointer transition-all ${
              order === 3 ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            3×3 Determinant
          </button>
        </div>
      </div>

      {/* 3x3 Calculation Mode Options */}
      {order === 3 && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-[#090D22] p-2.5 rounded-xl border border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-white/60 font-mono">Method:</span>
            <button
              onClick={() => setMethod('expansion')}
              className={`px-2.5 py-1 rounded font-mono cursor-pointer ${
                method === 'expansion' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' : 'bg-white/5 text-white/50'
              }`}
            >
              Laplace Expansion
            </button>
            <button
              onClick={() => setMethod('sarrus')}
              className={`px-2.5 py-1 rounded font-mono cursor-pointer ${
                method === 'sarrus' ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40 font-bold' : 'bg-white/5 text-white/50'
              }`}
            >
              Sarrus Rule (Diagonals)
            </button>
          </div>

          {method === 'expansion' && (
            <div className="flex items-center gap-1.5 font-mono">
              <span className="text-white/60">Expand Along:</span>
              {(['R1', 'R2', 'R3', 'C1', 'C2', 'C3'] as const).map((line) => (
                <button
                  key={line}
                  onClick={() => setExpandAlong(line)}
                  className={`px-2 py-0.5 rounded cursor-pointer ${
                    expandAlong === line ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60'
                  }`}
                >
                  {line}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Calculation Grid & Step-by-Step */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Editable Determinant Grid with vertical bars */}
        <div className="md:col-span-5 p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
          <span className="text-xs font-mono font-bold text-cyan-400">
            |A| ({order}×{order}) — Editable Entries
          </span>

          <div className="inline-flex items-center gap-2">
            {/* Left Vertical Bar (Determinant) */}
            <div className="w-1 self-stretch bg-cyan-400 rounded-full" />

            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${order}, minmax(44px, 1fr))` }}
            >
              {currentMatrix.map((row, r) =>
                row.map((val, c) => (
                  <input
                    key={`det-${r}-${c}`}
                    type="number"
                    value={val}
                    onChange={(e) => updateCell(r, c, parseFloat(e.target.value) || 0)}
                    className="w-12 h-10 text-center bg-white/5 border border-white/10 rounded font-mono text-sm font-bold text-white focus:bg-cyan-500/20 focus:border-cyan-400 focus:outline-none"
                  />
                ))
              )}
            </div>

            {/* Right Vertical Bar (Determinant) */}
            <div className="w-1 self-stretch bg-cyan-400 rounded-full" />
          </div>

          <div className="pt-2 text-center">
            <span className="text-xs font-mono text-white/50">Computed Determinant:</span>
            <div className="text-xl font-mono font-extrabold text-amber-400">
              det(A) = {formatEntry(detVal)}
            </div>
            <span className={`text-[10px] font-mono ${Math.abs(detVal) < 1e-9 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {Math.abs(detVal) < 1e-9 ? 'Singular Matrix (det = 0, no inverse)' : 'Non-Singular Matrix (invertible)'}
            </span>
          </div>
        </div>

        {/* Calculation Details */}
        <div className="md:col-span-7 space-y-3">
          {order === 2 ? (
            <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
                2×2 Cross-Diagonal Rule: ad − bc
              </span>
              <div className="space-y-1.5 font-mono text-xs">
                <div className="p-2 rounded bg-black/40 border border-white/5">
                  <span className="text-cyan-300 font-bold">Main Diagonal (ad):</span> ({matrix2x2[0][0]}) × ({matrix2x2[1][1]}) = <strong className="text-cyan-400">{d2_main}</strong>
                </div>
                <div className="p-2 rounded bg-black/40 border border-white/5">
                  <span className="text-pink-300 font-bold">Off-Diagonal (bc):</span> ({matrix2x2[0][1]}) × ({matrix2x2[1][0]}) = <strong className="text-pink-400">{d2_off}</strong>
                </div>
                <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-sm">
                  det(A) = ad − bc = ({d2_main}) − ({d2_off}) = {detVal}
                </div>
              </div>
            </div>
          ) : method === 'sarrus' ? (
            <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-400 font-bold block">
                Sarrus Rule: Sum(Down Diagonals) − Sum(Up Diagonals)
              </span>
              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="p-2 rounded bg-cyan-950/30 border border-cyan-800/40 text-cyan-200">
                  <span className="font-bold text-cyan-300 block mb-0.5">+ Down Diagonals:</span>
                  {sarrusPositive.map((t, i) => (
                    <span key={i}>{i > 0 && ' + '}{t.text}</span>
                  ))} = <strong className="text-cyan-400">{sarrusPositive.reduce((a, b) => a + b.val, 0)}</strong>
                </div>
                <div className="p-2 rounded bg-rose-950/30 border border-rose-800/40 text-rose-200">
                  <span className="font-bold text-rose-300 block mb-0.5">− Up Diagonals:</span>
                  {sarrusNegative.map((t, i) => (
                    <span key={i}>{i > 0 && ' + '}{t.text}</span>
                  ))} = <strong className="text-rose-400">{sarrusNegative.reduce((a, b) => a + b.val, 0)}</strong>
                </div>
                <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold">
                  det(A) = ({sarrusPositive.reduce((a, b) => a + b.val, 0)}) − ({sarrusNegative.reduce((a, b) => a + b.val, 0)}) = {detVal}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
                Laplace Cofactor Expansion along {expandAlong}
              </span>
              <p className="text-white/70 font-sans text-xs">
                Expanding along a row/column with maximum zeros eliminates cofactor terms:
              </p>
              <div className="p-2.5 rounded bg-black/40 border border-white/5 font-mono text-[11px] text-white/90">
                Formula: <InlineMath math="\det(A) = \sum_{j=1}^3 a_{ij} C_{ij}" />
                <br />
                Final Result = <strong className="text-amber-400 text-sm">{formatEntry(detVal)}</strong>
              </div>
            </div>
          )}

          <div className="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-[11px] text-cyan-200/90 leading-relaxed">
            <span className="font-bold text-cyan-300 font-mono block mb-0.5">IISER Tip:</span>
            Sarrus rule is strictly limited to 3×3 matrices. It does NOT work on 4×4 or higher matrices! For fast computation, always expand along the row or column containing the most zeros.
          </div>
        </div>
      </div>
    </div>
  );
};
