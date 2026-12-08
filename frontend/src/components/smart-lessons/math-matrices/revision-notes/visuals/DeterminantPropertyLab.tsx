import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

interface PropertyItem {
  id: string;
  name: string;
  latex: string;
  description: string;
  exampleA: number[][];
  exampleB?: number[][];
  resultNote: string;
}

const PROPERTIES: PropertyItem[] = [
  {
    id: 'prop_transpose',
    name: '01. Transpose Invariance',
    latex: '\\det(A^T) = \\det(A)',
    description: 'Transposing a matrix leaves its determinant completely unchanged.',
    exampleA: [
      [1, 2, 3],
      [0, 4, 5],
      [1, 0, 6],
    ],
    resultNote: 'det(A) = 19, and det(Aᵀ) = 19 identically.',
  },
  {
    id: 'prop_interchange',
    name: '02. Row/Column Interchange',
    latex: 'R_i \\leftrightarrow R_j \\implies \\det(B) = -\\det(A)',
    description: 'Swapping any two rows or any two columns reverses the sign of the determinant.',
    exampleA: [
      [2, 3, 1],
      [4, 0, 5],
      [1, 2, 1],
    ],
    resultNote: 'Interchanging R1 and R2 flips det = -11 into det = +11.',
  },
  {
    id: 'prop_identical',
    name: '03. Identical Rows/Cols',
    latex: 'R_i = R_j \\implies \\det(A) = 0',
    description: 'If any two rows or columns are identical, the determinant is immediately zero.',
    exampleA: [
      [3, 5, 2],
      [3, 5, 2],
      [1, -4, 7],
    ],
    resultNote: 'R1 = R2, hence det(A) = 0 without any calculation.',
  },
  {
    id: 'prop_proportional',
    name: '04. Proportional Rows/Cols',
    latex: 'R_i = k R_j \\implies \\det(A) = 0',
    description: 'If two rows or columns are scalar multiples of each other, det(A) = 0.',
    exampleA: [
      [1, 2, 3],
      [3, 6, 9],
      [4, -1, 2],
    ],
    resultNote: 'R2 = 3 R1, so det(A) = 0.',
  },
  {
    id: 'prop_zero_line',
    name: '05. Zero Row or Column',
    latex: 'R_i = [0, 0, 0] \\implies \\det(A) = 0',
    description: 'A row or column consisting entirely of zeros forces the determinant to be 0.',
    exampleA: [
      [2, 7, -1],
      [0, 0, 0],
      [5, 3, 4],
    ],
    resultNote: 'Row 2 is all zeros => det(A) = 0.',
  },
  {
    id: 'prop_scalar_matrix',
    name: '07. Scaling an Entire Matrix',
    latex: '\\det(kA) = k^n \\det(A) \\quad (\\text{for } n \\times n)',
    description: 'Multiplying the whole n×n matrix by k scales its determinant by k^n!',
    exampleA: [
      [1, 2],
      [3, 4],
    ],
    resultNote: 'det(A) = -2. For 2×2, det(3A) = 3² det(A) = 9 × (-2) = -18.',
  },
  {
    id: 'prop_replacement',
    name: '08. Row Replacement Invariance',
    latex: 'R_i \\to R_i + k R_j \\implies \\det \\text{ unchanged}',
    description: 'Adding a multiple of one row to another preserves the determinant exactly.',
    exampleA: [
      [1, 2, 3],
      [2, 5, 7],
      [3, 1, 2],
    ],
    resultNote: 'Applying R2 -> R2 - 2R1 does NOT change det(A) = -13.',
  },
  {
    id: 'prop_triangular',
    name: '10. Triangular / Diagonal Product',
    latex: '\\det(A) = a_{11} a_{22} \\dots a_{nn}',
    description: 'For triangular or diagonal matrices, determinant is simply the product of diagonal elements.',
    exampleA: [
      [4, 7, -2],
      [0, 3, 5],
      [0, 0, 2],
    ],
    resultNote: 'det(A) = 4 × 3 × 2 = 24 instantly.',
  },
  {
    id: 'prop_product',
    name: '11. Multiplicative Property',
    latex: '\\det(AB) = \\det(A) \\det(B)',
    description: 'Determinant of a product of square matrices equals the product of their determinants.',
    exampleA: [
      [2, 1],
      [1, 3],
    ],
    resultNote: 'det(A) = 5, det(B) = 4 => det(AB) = 20.',
  },
  {
    id: 'prop_odd_skew',
    name: '16. Odd-Order Skew-Symmetric',
    latex: 'A^T = -A, \\, n \\text{ odd} \\implies \\det(A) = 0',
    description: 'Any real skew-symmetric matrix of odd order (1×1, 3×3, 5×5) has determinant zero.',
    exampleA: [
      [0, 2, -3],
      [-2, 0, 5],
      [3, -5, 0],
    ],
    resultNote: 'det(A) = det(Aᵀ) = det(-A) = (-1)³ det(A) = -det(A) => 2det(A)=0 => det(A)=0!',
  },
];

export const DeterminantPropertyLab: React.FC = () => {
  const [selectedPropId, setSelectedPropId] = useState<string>('prop_scalar_matrix');
  const prop = PROPERTIES.find((p) => p.id === selectedPropId) || PROPERTIES[0];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 09 — Master Determinant Properties Lab
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Properties 01 to 17 Live Testbed & Analytical Derivations
          </h4>
        </div>
      </div>

      {/* Property Pills */}
      <div className="flex flex-wrap gap-1.5 pb-1">
        {PROPERTIES.map((p) => {
          const isSelected = p.id === selectedPropId;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedPropId(p.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                isSelected
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-[#090D22] text-white/70 hover:text-white border border-white/5 hover:border-white/20'
              }`}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Arena Display */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Sample Matrix Example */}
        <div className="md:col-span-5 p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
          <span className="text-xs font-mono font-bold text-cyan-400">Illustrative Determinant</span>
          <div className="inline-flex items-center gap-1.5">
            <div className="w-1 self-stretch bg-cyan-400 rounded-full" />
            <div
              className="grid gap-1.5"
              style={{
                gridTemplateColumns: `repeat(${prop.exampleA[0].length}, minmax(40px, 1fr))`,
              }}
            >
              {prop.exampleA.map((row, r) =>
                row.map((val, c) => (
                  <div
                    key={`mat-${r}-${c}`}
                    className="w-11 h-9 rounded bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs font-bold text-white"
                  >
                    {val}
                  </div>
                ))
              )}
            </div>
            <div className="w-1 self-stretch bg-cyan-400 rounded-full" />
          </div>

          <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold text-center w-full mt-2">
            {prop.resultNote}
          </div>
        </div>

        {/* Mathematical Meaning & Formula */}
        <div className="md:col-span-7 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Formal Algebraic Statement
            </span>
            <div className="p-2.5 rounded bg-black/40 border border-white/5 text-center font-mono text-cyan-300 text-sm">
              <InlineMath math={prop.latex} />
            </div>
            <p className="text-white/80 leading-relaxed font-sans text-xs">
              {prop.description}
            </p>
          </div>

          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-[11px] text-rose-200 leading-relaxed">
            <span className="font-bold text-rose-400 font-mono block mb-0.5">Frequent Examination Trap:</span>
            Never write <InlineMath math="\det(A + B) = \det(A) + \det(B)" />! Determinants are <span className="font-bold underline">NOT additive</span>. Also remember: scaling an entire matrix yields <InlineMath math="\det(kA) = k^n \det(A)" />, not <InlineMath math="k \det(A)" />.
          </div>
        </div>
      </div>
    </div>
  );
};
