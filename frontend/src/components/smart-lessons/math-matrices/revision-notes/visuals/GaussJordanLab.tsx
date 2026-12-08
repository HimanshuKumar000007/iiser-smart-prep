import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { Matrix, formatEntry } from '../../matrixEngine';

export const GaussJordanLab: React.FC = () => {
  // Step-by-step augmented matrix [A | I] -> [I | A^-1]
  const stages = [
    {
      stepNum: 0,
      title: 'Initial Augmented Setup: [A | I]',
      operation: 'Construct [A | I_2]',
      matrix: [
        [2, 1, 1, 0],
        [5, 3, 0, 1],
      ],
      comment: 'Left block contains original A, right block contains Identity matrix I₂.',
    },
    {
      stepNum: 1,
      title: 'Normalize Pivot 1: R₁ → ½ R₁',
      operation: 'R_1 \\rightarrow \\frac{1}{2} R_1',
      matrix: [
        [1, 0.5, 0.5, 0],
        [5, 3, 0, 1],
      ],
      comment: 'Divide row 1 by leading entry 2 to achieve a unit pivot at position (1,1).',
    },
    {
      stepNum: 2,
      title: 'Eliminate Column 1: R₂ → R₂ − 5R₁',
      operation: 'R_2 \\rightarrow R_2 - 5R_1',
      matrix: [
        [1, 0.5, 0.5, 0],
        [0, 0.5, -2.5, 1],
      ],
      comment: 'Subtract 5 times row 1 from row 2 to eliminate the entry below pivot 1.',
    },
    {
      stepNum: 3,
      title: 'Normalize Pivot 2: R₂ → 2 R₂',
      operation: 'R_2 \\rightarrow 2 R_2',
      matrix: [
        [1, 0.5, 0.5, 0],
        [0, 1, -5, 2],
      ],
      comment: 'Multiply row 2 by 2 to make the second diagonal pivot equal to 1.',
    },
    {
      stepNum: 4,
      title: 'Eliminate Above Pivot: R₁ → R₁ − 0.5R₂',
      operation: 'R_1 \\rightarrow R_1 - 0.5R_2',
      matrix: [
        [1, 0, 3, -1],
        [0, 1, -5, 2],
      ],
      comment: 'Subtract 0.5 times row 2 from row 1. Left block is now I₂!',
    },
    {
      stepNum: 5,
      title: 'Extraction: [I | A⁻¹]',
      operation: 'A^{-1} = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}',
      matrix: [
        [1, 0, 3, -1],
        [0, 1, -5, 2],
      ],
      comment: 'The left block has transformed into I. The right block is now the exact inverse A⁻¹!',
    },
  ];

  const [currentStageIdx, setCurrentStageIdx] = useState<number>(0);
  const currentStage = stages[currentStageIdx];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 13 — Gauss-Jordan Inversion Algorithm
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Step-by-Step Augmented Matrix Row Reduction: [A | I] → [I | A⁻¹]
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentStageIdx(Math.max(0, currentStageIdx - 1))}
            disabled={currentStageIdx === 0}
            className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 text-white/70 text-xs font-mono border border-white/10 cursor-pointer"
          >
            Prev Step
          </button>
          <button
            onClick={() => setCurrentStageIdx(Math.min(stages.length - 1, currentStageIdx + 1))}
            disabled={currentStageIdx === stages.length - 1}
            className="px-2.5 py-1 rounded bg-amber-500 text-black font-bold disabled:opacity-30 text-xs font-mono cursor-pointer"
          >
            Next Step
          </button>
        </div>
      </div>

      {/* Progress Pill Track */}
      <div className="flex items-center gap-1 overflow-x-auto pb-1">
        {stages.map((st, i) => (
          <button
            key={i}
            onClick={() => setCurrentStageIdx(i)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap cursor-pointer transition-all ${
              i === currentStageIdx
                ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                : 'bg-white/5 text-white/60 hover:text-white'
            }`}
          >
            Stage {i}: {st.title.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Main Augmented Grid Arena */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Augmented Grid View */}
        <div className="md:col-span-7 p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-3">
          <span className="text-xs font-mono font-bold text-amber-400">
            Augmented Matrix State — {currentStage.title}
          </span>

          <div className="inline-flex items-center gap-1.5 p-2 bg-black/40 rounded-xl border border-white/10">
            {/* Left bracket */}
            <div className="w-2.5 self-stretch border-l-2 border-t-2 border-b-2 border-cyan-400 rounded-l-[3px]" />

            {/* Left Block A */}
            <div className="grid grid-cols-2 gap-1.5">
              {currentStage.matrix.map((row, r) =>
                row.slice(0, 2).map((val, c) => (
                  <div
                    key={`A-${r}-${c}`}
                    className={`w-12 h-10 rounded flex items-center justify-center font-mono text-sm font-bold ${
                      r === c && val === 1
                        ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
                        : 'bg-cyan-500/15 text-cyan-200 border border-cyan-500/30'
                    }`}
                  >
                    {formatEntry(val)}
                  </div>
                ))
              )}
            </div>

            {/* Vertical Augmented Divider */}
            <div className="w-0.5 self-stretch bg-white/40 mx-2" />

            {/* Right Block I or Inverting */}
            <div className="grid grid-cols-2 gap-1.5">
              {currentStage.matrix.map((row, r) =>
                row.slice(2, 4).map((val, c) => (
                  <div
                    key={`I-${r}-${c}`}
                    className="w-12 h-10 rounded bg-amber-500/15 border border-amber-500/30 flex items-center justify-center font-mono text-sm font-bold text-amber-300"
                  >
                    {formatEntry(val)}
                  </div>
                ))
              )}
            </div>

            {/* Right bracket */}
            <div className="w-2.5 self-stretch border-r-2 border-t-2 border-b-2 border-amber-400 rounded-r-[3px]" />
          </div>

          <div className="flex items-center gap-4 text-[10px] font-mono text-white/50">
            <span className="text-cyan-300">Left Block: Target I₂</span>
            <span className="text-amber-300">Right Block: Target A⁻¹</span>
          </div>
        </div>

        {/* Step Explanation Card */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
              Applied Elementary Row Operation
            </span>
            <div className="p-2.5 rounded bg-black/40 border border-white/5 font-mono text-amber-300 text-center font-bold text-sm">
              <InlineMath math={currentStage.operation} />
            </div>
            <p className="text-white/80 leading-relaxed font-sans text-xs">
              {currentStage.comment}
            </p>
          </div>

          <div className="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-[11px] text-cyan-200/90 leading-relaxed">
            <span className="font-bold text-cyan-300 font-mono block mb-0.5">IISER Cardinal Rule:</span>
            Never mix row and column operations when computing an inverse! If you start with row operations on <InlineMath math="[A \mid I]" />, you MUST continue with row operations until the left block becomes <InlineMath math="I" />.
          </div>
        </div>
      </div>
    </div>
  );
};
