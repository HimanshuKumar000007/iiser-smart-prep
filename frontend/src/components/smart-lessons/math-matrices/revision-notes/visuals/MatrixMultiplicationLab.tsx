import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { Matrix, multiplyMatrices, getDimensions, formatEntry } from '../../matrixEngine';

export const MatrixMultiplicationLab: React.FC = () => {
  const [preset, setPreset] = useState<'2x2_2x2' | '2x3_3x2' | '3x2_2x1' | '3x3_3x3'>('2x3_3x2');
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 0]);
  const [showBAComparison, setShowBAComparison] = useState<boolean>(false);

  // Matrices based on preset
  const { matrixA, matrixB } = useMemo(() => {
    switch (preset) {
      case '2x2_2x2':
        return {
          matrixA: [
            [1, 2],
            [3, 4],
          ],
          matrixB: [
            [2, 0],
            [1, 3],
          ],
        };
      case '2x3_3x2':
        return {
          matrixA: [
            [1, 2, -1],
            [2, 0, 3],
          ],
          matrixB: [
            [3, 1],
            [0, 2],
            [-1, 4],
          ],
        };
      case '3x2_2x1':
        return {
          matrixA: [
            [2, -1],
            [1, 3],
            [0, 4],
          ],
          matrixB: [[3], [-2]],
        };
      case '3x3_3x3':
      default:
        return {
          matrixA: [
            [1, 0, 2],
            [-1, 3, 1],
            [2, 1, 0],
          ],
          matrixB: [
            [2, -1, 0],
            [1, 1, 3],
            [0, 2, 1],
          ],
        };
    }
  }, [preset]);

  const dimA = getDimensions(matrixA);
  const dimB = getDimensions(matrixB);

  const resAB = useMemo(() => multiplyMatrices(matrixA, matrixB), [matrixA, matrixB]);
  const resBA = useMemo(() => multiplyMatrices(matrixB, matrixA), [matrixA, matrixB]);

  const selR = Math.min(selectedCell[0], (resAB.ok ? resAB.result.length : 1) - 1);
  const selC = Math.min(selectedCell[1], (resAB.ok ? resAB.result[0].length : 1) - 1);

  // Dot product terms for selected cell (selR, selC)
  const dotProductTerms = useMemo(() => {
    if (!resAB.ok) return [];
    const terms: { aVal: number; bVal: number; prod: number }[] = [];
    for (let k = 0; k < dimA.cols; k++) {
      const aVal = matrixA[selR][k];
      const bVal = matrixB[k][selC];
      terms.push({ aVal, bVal, prod: aVal * bVal });
    }
    return terms;
  }, [resAB, matrixA, matrixB, selR, selC, dimA.cols]);

  const sumResult = dotProductTerms.reduce((acc, t) => acc + t.prod, 0);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 04 — Flagship Matrix Multiplication Engine
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Row-by-Column Dot Product & Non-Commutativity Explorer
          </h4>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className="text-white/60">Condition:</span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            Cols(A) = Rows(B) = {dimA.cols}
          </span>
        </div>
      </div>

      {/* Preset Buttons & Non-Commutativity Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-[#090D22] p-2 rounded-xl border border-white/5">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span className="text-white/50 font-mono text-[11px]">Dimension Presets:</span>
          {[
            { id: '2x3_3x2', label: '(2×3) · (3×2) → (2×2)' },
            { id: '2x2_2x2', label: '(2×2) · (2×2)' },
            { id: '3x2_2x1', label: '(3×2) · (2×1) → (3×1)' },
            { id: '3x3_3x3', label: '(3×3) · (3×3)' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setPreset(item.id as any);
                setSelectedCell([0, 0]);
              }}
              className={`px-2.5 py-1 rounded font-mono text-[11px] transition-all cursor-pointer whitespace-nowrap ${
                preset === item.id
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowBAComparison(!showBAComparison)}
          className={`px-3 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
            showBAComparison
              ? 'bg-pink-500/20 text-pink-300 border-pink-500/40 font-bold'
              : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
          }`}
        >
          {showBAComparison ? 'Hide BA Comparison' : 'Check AB vs BA (Non-commutative)'}
        </button>
      </div>

      {/* Interactive Calculation Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Visual Matrix Flow */}
        <div className="lg:col-span-7 p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center justify-center gap-3 overflow-x-auto">
          <div className="flex items-center gap-2 sm:gap-4 flex-nowrap">
            {/* Matrix A */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-mono text-cyan-400 font-bold">
                A ({dimA.rows}×{dimA.cols})
              </span>
              <div className="inline-flex items-center gap-1">
                <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-cyan-400 rounded-l-[3px]" />
                <div
                  className="grid gap-1"
                  style={{ gridTemplateColumns: `repeat(${dimA.cols}, minmax(36px, 1fr))` }}
                >
                  {matrixA.map((row, r) =>
                    row.map((val, c) => {
                      const isHighlightedRow = r === selR;
                      return (
                        <div
                          key={`A-${r}-${c}`}
                          className={`w-9 h-8 rounded flex items-center justify-center font-mono text-xs transition-all ${
                            isHighlightedRow
                              ? 'bg-cyan-500 text-black font-bold ring-2 ring-cyan-300 shadow-md shadow-cyan-500/30'
                              : 'bg-white/5 text-white/70 border border-white/5'
                          }`}
                        >
                          {val}
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-cyan-400 rounded-r-[3px]" />
              </div>
            </div>

            {/* Multiply Sign */}
            <span className="text-amber-400 font-bold text-lg font-mono">×</span>

            {/* Matrix B */}
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-mono text-amber-400 font-bold">
                B ({dimB.rows}×{dimB.cols})
              </span>
              <div className="inline-flex items-center gap-1">
                <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-amber-400 rounded-l-[3px]" />
                <div
                  className="grid gap-1"
                  style={{ gridTemplateColumns: `repeat(${dimB.cols}, minmax(36px, 1fr))` }}
                >
                  {matrixB.map((row, r) =>
                    row.map((val, c) => {
                      const isHighlightedCol = c === selC;
                      return (
                        <div
                          key={`B-${r}-${c}`}
                          className={`w-9 h-8 rounded flex items-center justify-center font-mono text-xs transition-all ${
                            isHighlightedCol
                              ? 'bg-amber-500 text-black font-bold ring-2 ring-amber-300 shadow-md shadow-amber-500/30'
                              : 'bg-white/5 text-white/70 border border-white/5'
                          }`}
                        >
                          {val}
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-amber-400 rounded-r-[3px]" />
              </div>
            </div>

            {/* Equals Sign */}
            <span className="text-white/40 font-bold text-lg font-mono">=</span>

            {/* Result Matrix C = AB */}
            {resAB.ok && (
              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-mono text-emerald-400 font-bold">
                  AB ({resAB.result.length}×{resAB.result[0].length})
                </span>
                <div className="inline-flex items-center gap-1">
                  <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-emerald-400 rounded-l-[3px]" />
                  <div
                    className="grid gap-1"
                    style={{
                      gridTemplateColumns: `repeat(${resAB.result[0].length}, minmax(38px, 1fr))`,
                    }}
                  >
                    {resAB.result.map((row, r) =>
                      row.map((val, c) => {
                        const isSelected = r === selR && c === selC;
                        return (
                          <button
                            key={`C-${r}-${c}`}
                            onClick={() => setSelectedCell([r, c])}
                            className={`w-9 h-8 rounded flex items-center justify-center font-mono text-xs cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-emerald-500 text-black font-extrabold ring-2 ring-white shadow-lg shadow-emerald-500/30 scale-105'
                                : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })
                    )}
                  </div>
                  <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-emerald-400 rounded-r-[3px]" />
                </div>
              </div>
            )}
          </div>

          <span className="text-[10px] font-mono text-white/50 text-center">
            Click any cell in <span className="text-emerald-300 font-bold">AB</span> to highlight Row <span className="text-cyan-400 font-bold">{selR + 1}</span> of A and Column <span className="text-amber-400 font-bold">{selC + 1}</span> of B.
          </span>
        </div>

        {/* Detailed Dot Product Step Breakdown */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-white/5 pb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                Dot Product Calculation for <InlineMath math={`c_{${selR + 1}${selC + 1}}`} />
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold">
                = {sumResult}
              </span>
            </div>

            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="text-white/60">
                Formula: <InlineMath math={`c_{ij} = \\sum_{k=1}^{${dimA.cols}} a_{ik} b_{kj}`} />
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5 text-white/90 overflow-x-auto">
                {dotProductTerms.map((t, idx) => (
                  <span key={idx}>
                    {idx > 0 && ' + '}
                    <span className="text-cyan-400 font-bold">({t.aVal})</span>
                    <span className="text-white/40"> · </span>
                    <span className="text-amber-400 font-bold">({t.bVal})</span>
                  </span>
                ))}
              </div>
              <div className="text-emerald-400 font-bold pt-1">
                = {dotProductTerms.map((t) => t.prod).join(' + ')} = {sumResult}
              </div>
            </div>
          </div>

          {/* Non-Commutativity Comparison Panel */}
          {showBAComparison && (
            <div className="p-3 bg-pink-950/20 rounded-xl border border-pink-500/30 space-y-2 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-400 font-bold block">
                Non-Commutativity Proof: AB vs BA
              </span>
              {resBA.ok ? (
                <div className="space-y-1.5">
                  <div className="text-white/80 font-mono text-[11px]">
                    Order of AB: <span className="text-emerald-400 font-bold">{resAB.ok ? `${resAB.result.length}×${resAB.result[0].length}` : ''}</span>
                    <br />
                    Order of BA: <span className="text-pink-400 font-bold">{resBA.result.length}×${resBA.result[0].length}</span>
                  </div>
                  <div className="p-2 rounded bg-black/40 border border-white/5 text-[11px] text-pink-200 font-mono">
                    {preset === '2x3_3x2' && (
                      <span>
                        Notice: AB is 2×2, while BA is 3×3! They do not even share the same dimensions.
                      </span>
                    )}
                    {preset === '2x2_2x2' && (
                      <span>
                        Both AB and BA are 2×2, but their element entries differ completely:
                        <br />
                        <InlineMath math="AB \ne BA" />
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-rose-300 font-mono text-[11px]">
                  BA is NOT defined because columns of B ({dimB.cols}) ≠ rows of A ({dimA.rows})!
                </div>
              )}
            </div>
          )}

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 leading-relaxed">
            <span className="font-bold text-amber-400 font-mono block mb-0.5">IISER Axiom:</span>
            Matrix multiplication is <span className="font-bold underline">NOT commutative</span> (<InlineMath math="AB \ne BA" />). Even when both products exist and share the same order, entries almost always diverge. Ordinary algebraic formulas like <InlineMath math="(A+B)^2 = A^2 + 2AB + B^2" /> hold ONLY if <InlineMath math="AB = BA" />!
          </div>
        </div>
      </div>
    </div>
  );
};
