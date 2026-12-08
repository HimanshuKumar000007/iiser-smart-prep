import React, { useState, useMemo } from 'react';
import { InlineMath } from '../../MathView';
import { Matrix, transposeMatrix, addMatrices, subtractMatrices, scaleMatrix, getDimensions } from '../../matrixEngine';

export const MatrixTransposeExplorer: React.FC = () => {
  const [viewMode, setViewMode] = useState<'transpose' | 'decomposition'>('transpose');
  const [presetSize, setPresetSize] = useState<'2x3' | '3x3'>('3x3');

  const [matrixA, setMatrixA] = useState<Matrix>([
    [2, 3, -1],
    [1, 0, 4],
    [-2, 5, 6],
  ]);

  const handlePreset = (size: '2x3' | '3x3') => {
    setPresetSize(size);
    if (size === '2x3') {
      setMatrixA([
        [1, 4, -2],
        [3, 0, 5],
      ]);
    } else {
      setMatrixA([
        [2, 3, -1],
        [1, 0, 4],
        [-2, 5, 6],
      ]);
    }
  };

  const dimA = getDimensions(matrixA);
  const matrixAT = useMemo(() => transposeMatrix(matrixA), [matrixA]);
  const dimAT = getDimensions(matrixAT);

  // Symmetric & Skew-symmetric decomposition: S = 1/2(A + A^T), K = 1/2(A - A^T)
  const decomposition = useMemo(() => {
    if (dimA.rows !== dimA.cols) return null;
    const sumRes = addMatrices(matrixA, matrixAT);
    const diffRes = subtractMatrices(matrixA, matrixAT);
    if (!sumRes.ok || !diffRes.ok) return null;

    const S = scaleMatrix(sumRes.result, 0.5);
    const K = scaleMatrix(diffRes.result, 0.5);
    return { S, K };
  }, [matrixA, matrixAT, dimA]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 05 — Transpose & Orthogonal Reflection
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Matrix Transposition & Symmetric-Skew Decomposition
          </h4>
        </div>
        <div className="flex items-center gap-1.5 bg-[#090D22] p-1 rounded-xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setViewMode('transpose')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              viewMode === 'transpose' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Transpose (A ↔ Aᵀ)
          </button>
          <button
            onClick={() => {
              setViewMode('decomposition');
              if (presetSize !== '3x3') handlePreset('3x3');
            }}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              viewMode === 'decomposition' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Decomposition (S + K = A)
          </button>
        </div>
      </div>

      {viewMode === 'transpose' ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-white/60">Sample Matrix:</span>
            <button
              onClick={() => handlePreset('3x3')}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                presetSize === '3x3' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-white/5 text-white/50'
              }`}
            >
              3×3 Square
            </button>
            <button
              onClick={() => handlePreset('2x3')}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                presetSize === '2x3' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-white/5 text-white/50'
              }`}
            >
              2×3 Rectangular
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            {/* Matrix A */}
            <div className="p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
              <span className="text-xs font-mono font-bold text-cyan-400">
                Original Matrix A ({dimA.rows}×{dimA.cols})
              </span>
              <div className="inline-flex items-center gap-1.5">
                <div className="w-2.5 self-stretch border-l-2 border-t-2 border-b-2 border-cyan-400 rounded-l-[3px]" />
                <div
                  className="grid gap-1.5"
                  style={{ gridTemplateColumns: `repeat(${dimA.cols}, minmax(40px, 1fr))` }}
                >
                  {matrixA.map((row, r) =>
                    row.map((val, c) => {
                      const isDiag = r === c;
                      return (
                        <div
                          key={`A-${r}-${c}`}
                          className={`w-11 h-9 rounded flex items-center justify-center font-mono text-xs font-bold ${
                            isDiag && dimA.rows === dimA.cols
                              ? 'bg-amber-500/25 text-amber-300 border border-amber-500/50'
                              : 'bg-white/5 text-white border border-white/5'
                          }`}
                        >
                          {val}
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="w-2.5 self-stretch border-r-2 border-t-2 border-b-2 border-cyan-400 rounded-r-[3px]" />
              </div>
              <span className="text-[10px] font-mono text-white/40">
                Rows become columns: <InlineMath math="(A^T)_{ij} = a_{ji}" />
              </span>
            </div>

            {/* Matrix A^T */}
            <div className="p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
              <span className="text-xs font-mono font-bold text-pink-400">
                Transposed Matrix Aᵀ ({dimAT.rows}×{dimAT.cols})
              </span>
              <div className="inline-flex items-center gap-1.5">
                <div className="w-2.5 self-stretch border-l-2 border-t-2 border-b-2 border-pink-400 rounded-l-[3px]" />
                <div
                  className="grid gap-1.5"
                  style={{ gridTemplateColumns: `repeat(${dimAT.cols}, minmax(40px, 1fr))` }}
                >
                  {matrixAT.map((row, r) =>
                    row.map((val, c) => {
                      const isDiag = r === c;
                      return (
                        <div
                          key={`AT-${r}-${c}`}
                          className={`w-11 h-9 rounded flex items-center justify-center font-mono text-xs font-bold ${
                            isDiag && dimAT.rows === dimAT.cols
                              ? 'bg-amber-500/25 text-amber-300 border border-amber-500/50'
                              : 'bg-pink-500/15 text-pink-200 border border-pink-500/30'
                          }`}
                        >
                          {val}
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="w-2.5 self-stretch border-r-2 border-t-2 border-b-2 border-pink-400 rounded-r-[3px]" />
              </div>
              <span className="text-[10px] font-mono text-white/40">
                Notice: Main diagonal (amber) remains invariant!
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Decomposition Mode: S = 1/2(A+A^T), K = 1/2(A-A^T) */
        <div className="space-y-4">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-200 font-mono">
            <strong>Unique Decomposition Theorem:</strong> Every real square matrix can be uniquely written as:
            <div className="text-center font-bold text-sm text-amber-300 my-1">
              <InlineMath math="A = \frac{1}{2}(A + A^T) + \frac{1}{2}(A - A^T) = S + K" />
            </div>
          </div>

          {decomposition && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Symmetric Part S */}
              <div className="p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
                <span className="text-xs font-mono font-bold text-cyan-400">
                  Symmetric Part S = ½(A + Aᵀ) [Sᵀ = S]
                </span>
                <div className="inline-flex items-center gap-1.5">
                  <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-cyan-400 rounded-l-[3px]" />
                  <div className="grid grid-cols-3 gap-1.5">
                    {decomposition.S.map((row, r) =>
                      row.map((val, c) => (
                        <div
                          key={`S-${r}-${c}`}
                          className="w-12 h-9 rounded bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center font-mono text-xs font-bold text-cyan-200"
                        >
                          {val}
                        </div>
                      ))
                    )}
                  </div>
                  <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-cyan-400 rounded-r-[3px]" />
                </div>
                <span className="text-[10px] font-mono text-cyan-300/80">Reflects across diagonal: s_{'{ij}'} = s_{'{ji}'}</span>
              </div>

              {/* Skew-Symmetric Part K */}
              <div className="p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
                <span className="text-xs font-mono font-bold text-rose-400">
                  Skew-Symmetric Part K = ½(A − Aᵀ) [Kᵀ = −K]
                </span>
                <div className="inline-flex items-center gap-1.5">
                  <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-rose-400 rounded-l-[3px]" />
                  <div className="grid grid-cols-3 gap-1.5">
                    {decomposition.K.map((row, r) =>
                      row.map((val, c) => {
                        const isDiag = r === c;
                        return (
                          <div
                            key={`K-${r}-${c}`}
                            className={`w-12 h-9 rounded flex items-center justify-center font-mono text-xs font-bold ${
                              isDiag
                                ? 'bg-rose-500/30 text-rose-300 border border-rose-500/60 ring-1 ring-white/30'
                                : 'bg-rose-500/15 border border-rose-500/30 text-rose-200'
                            }`}
                          >
                            {val}
                          </div>
                        );
                      })
                    )}
                  </div>
                  <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-rose-400 rounded-r-[3px]" />
                </div>
                <span className="text-[10px] font-mono text-rose-300/80">
                  Notice: Diagonal entries are strictly 0!
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Trap Alert */}
      <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-[11px] text-rose-200 leading-relaxed">
        <span className="font-bold text-rose-400 font-mono block mb-0.5">High-Yield Transpose Identities:</span>
        <InlineMath math="(AB)^T = B^T A^T" /> (reverses product order). <InlineMath math="(ABC)^T = C^T B^T A^T" />. For real skew-symmetric matrices, every diagonal entry is identically 0 (<InlineMath math="a_{ii} = 0" />).
      </div>
    </div>
  );
};
