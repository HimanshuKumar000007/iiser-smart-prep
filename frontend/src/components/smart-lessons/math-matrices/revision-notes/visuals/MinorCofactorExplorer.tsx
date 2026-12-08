import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { Matrix, minorOf, cofactorOf, determinant, formatEntry } from '../../matrixEngine';

export const MinorCofactorExplorer: React.FC = () => {
  const [matrixA] = useState<Matrix>([
    [1, 2, -1],
    [3, 0, 4],
    [-2, 5, 2],
  ]);

  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 1]); // row, col (0-based)
  const [selR, selC] = selectedCell;

  const minorRes = minorOf(matrixA, selR, selC);
  const cofRes = cofactorOf(matrixA, selR, selC);
  const detRes = determinant(matrixA);
  const detVal = detRes.ok ? detRes.value : 0;

  // Sign pattern for 3x3
  const signMatrix: (1 | -1)[][] = [
    [1, -1, 1],
    [-1, 1, -1],
    [1, -1, 1],
  ];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 10 — Minors, Cofactors & Checkerboard Signs
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Row-Column Deletion, Minor Extraction & Cofactor Sign Mapping
          </h4>
        </div>
        <div className="text-xs font-mono text-white/60">
          Target: <span className="text-amber-400 font-bold">a_{selR + 1}{selC + 1} = {matrixA[selR][selC]}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        {/* Matrix with Row/Column Deletion */}
        <div className="md:col-span-5 p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-3">
          <span className="text-xs font-mono text-white/70">
            Click any cell to delete Row {selR + 1} & Col {selC + 1}:
          </span>

          <div className="inline-flex items-center gap-2">
            <div className="w-2.5 self-stretch border-l-2 border-t-2 border-b-2 border-amber-400 rounded-l-[3px]" />
            <div className="grid grid-cols-3 gap-1.5">
              {matrixA.map((row, r) =>
                row.map((val, c) => {
                  const isTarget = r === selR && c === selC;
                  const isDeletedRow = r === selR;
                  const isDeletedCol = c === selC;
                  const isSubmatrix = !isDeletedRow && !isDeletedCol;

                  return (
                    <button
                      key={`cell-${r}-${c}`}
                      onClick={() => setSelectedCell([r, c])}
                      className={`w-12 h-11 rounded flex flex-col items-center justify-center font-mono text-xs cursor-pointer transition-all relative ${
                        isTarget
                          ? 'bg-amber-500 text-black font-extrabold ring-2 ring-white shadow-lg shadow-amber-500/30'
                          : isSubmatrix
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                          : 'bg-white/5 text-white/20 border border-white/5 line-through decoration-rose-500/60'
                      }`}
                    >
                      <span className="text-sm">{val}</span>
                      <span className="text-[9px] opacity-60">a_{r + 1}{c + 1}</span>
                    </button>
                  );
                })
              )}
            </div>
            <div className="w-2.5 self-stretch border-r-2 border-t-2 border-b-2 border-amber-400 rounded-r-[3px]" />
          </div>

          <div className="flex items-center gap-3 text-[10px] font-mono text-white/50">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2.5 h-2.5 bg-emerald-500/30 rounded inline-block" /> Submatrix (M_ij)
            </span>
            <span className="flex items-center gap-1 text-rose-400">
              <span className="w-2.5 h-2.5 bg-white/10 rounded inline-block line-through" /> Deleted Line
            </span>
          </div>
        </div>

        {/* Analytical Minor, Sign & Cofactor Breakdown */}
        <div className="md:col-span-7 space-y-3">
          {/* Submatrix & Minor M_ij */}
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <div className="flex justify-between items-center border-b border-white/5 pb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                1. Minor M_{selR + 1}{selC + 1} (2×2 Subdeterminant)
              </span>
              <span className="font-mono font-bold text-emerald-300 text-sm">
                M_{selR + 1}{selC + 1} = {minorRes.ok ? minorRes.value : 0}
              </span>
            </div>

            {minorRes.ok && minorRes.submatrix.length === 2 && (
              <div className="flex items-center gap-3 font-mono text-[11px] text-white/80 bg-black/40 p-2 rounded">
                <span>
                  |sub| = ({minorRes.submatrix[0][0]} × {minorRes.submatrix[1][1]}) − ({minorRes.submatrix[0][1]} × {minorRes.submatrix[1][0]})
                </span>
                <span className="text-emerald-400 font-bold">= {minorRes.value}</span>
              </div>
            )}
          </div>

          {/* Checkerboard Sign Pattern & Cofactor */}
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <div className="flex justify-between items-center border-b border-white/5 pb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                2. Checkerboard Sign Pattern: (-1)^(i+j)
              </span>
              <span className="font-mono text-cyan-300">
                (-1)^({selR + 1}+{selC + 1}) = <strong>{cofRes.ok ? (cofRes.sign === 1 ? '+1' : '-1') : ''}</strong>
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Mini 3x3 sign grid */}
              <div className="grid grid-cols-3 gap-1 bg-black/50 p-1.5 rounded-lg border border-white/10">
                {signMatrix.map((row, r) =>
                  row.map((sgn, c) => {
                    const isSelected = r === selR && c === selC;
                    return (
                      <div
                        key={`sgn-${r}-${c}`}
                        className={`w-7 h-6 rounded flex items-center justify-center font-mono text-xs font-bold ${
                          isSelected
                            ? 'bg-amber-500 text-black ring-1 ring-white'
                            : sgn === 1
                            ? 'bg-cyan-500/20 text-cyan-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        {sgn === 1 ? '+' : '−'}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Cofactor Final Value */}
              <div className="flex-1 space-y-1 font-mono text-[11px]">
                <div className="text-white/60">
                  <InlineMath math="C_{ij} = (-1)^{i+j} M_{ij}" />
                </div>
                <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-sm">
                  C_{selR + 1}{selC + 1} = ({cofRes.ok ? cofRes.sign : 1}) × ({minorRes.ok ? minorRes.value : 0}) = {cofRes.ok ? cofRes.value : 0}
                </div>
              </div>
            </div>
          </div>

          {/* Key Identity Card */}
          <div className="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-[11px] text-cyan-200/90 leading-relaxed font-mono">
            <strong className="text-cyan-300 block mb-0.5">Zero-Sum Orthogonal Identity:</strong>
            Sum of elements of row i multiplied by cofactors of row k:
            <br />
            <InlineMath math="\sum_{j=1}^n a_{ij} C_{kj} = \begin{cases} \det(A) & \text{if } i = k \\ 0 & \text{if } i \ne k \end{cases}" />
          </div>
        </div>
      </div>
    </div>
  );
};
