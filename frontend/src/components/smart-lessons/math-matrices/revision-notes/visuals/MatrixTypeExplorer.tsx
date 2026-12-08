import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

interface MatrixTypePreset {
  id: string;
  name: string;
  category: 'Fundamental' | 'Triangular & Diagonal' | 'Symmetric' | 'Supplementary';
  order: string;
  condition: string;
  matrix: number[][];
  highlightDiagonal?: boolean;
  highlightTriangular?: 'upper' | 'lower';
  highlightPairs?: boolean;
  notes: string;
  pitfall: string;
}

const PRESETS: MatrixTypePreset[] = [
  {
    id: 'row',
    name: 'Row Matrix',
    category: 'Fundamental',
    order: '1 × 4',
    condition: 'm = 1, \\, n \\ge 1',
    matrix: [[2, -5, 7, 0]],
    notes: 'Contains exactly one row and any number of columns.',
    pitfall: 'Row vectors can only multiply column vectors from the right if dimensions match (1×n with n×1).',
  },
  {
    id: 'column',
    name: 'Column Matrix',
    category: 'Fundamental',
    order: '3 × 1',
    condition: 'm \\ge 1, \\, n = 1',
    matrix: [[3], [-1], [8]],
    notes: 'Contains exactly one column and any number of rows.',
    pitfall: 'Transpose of a column matrix is a row matrix: (A_{m \\times 1})^T = B_{1 \\times m}.',
  },
  {
    id: 'square',
    name: 'Square Matrix',
    category: 'Fundamental',
    order: '3 × 3',
    condition: 'm = n',
    matrix: [
      [1, 4, -2],
      [0, 5, 3],
      [-1, 2, 6],
    ],
    highlightDiagonal: true,
    notes: 'Same number of rows and columns. Only square matrices have determinants, traces, eigenvalues, and multiplicative inverses.',
    pitfall: 'Not every square matrix is invertible; only those with det(A) ≠ 0.',
  },
  {
    id: 'zero',
    name: 'Zero (Null) Matrix',
    category: 'Fundamental',
    order: '2 × 3',
    condition: 'a_{ij} = 0 \\quad \\forall i, j',
    matrix: [
      [0, 0, 0],
      [0, 0, 0],
    ],
    notes: 'Every single entry is 0. Acts as additive identity: A + O = A. Need NOT be square!',
    pitfall: 'Zero matrix does not require square dimensions; O_{2 \\times 3} is a valid zero matrix.',
  },
  {
    id: 'diagonal',
    name: 'Diagonal Matrix',
    category: 'Triangular & Diagonal',
    order: '3 × 3',
    condition: 'a_{ij} = 0 \\quad \\forall i \\ne j',
    matrix: [
      [5, 0, 0],
      [0, -2, 0],
      [0, 0, 8],
    ],
    highlightDiagonal: true,
    notes: 'Square matrix where all off-diagonal entries are 0. Diagonal entries may be non-zero, equal, or even zero.',
    pitfall: 'Diagonal entries CAN be zero; diag(0, 3, 0) is still a valid diagonal matrix.',
  },
  {
    id: 'scalar',
    name: 'Scalar Matrix',
    category: 'Triangular & Diagonal',
    order: '3 × 3',
    condition: 'A = \\lambda I, \\quad a_{ii} = \\lambda, \\, a_{ij} = 0 \\, (i \\ne j)',
    matrix: [
      [4, 0, 0],
      [0, 4, 0],
      [0, 0, 4],
    ],
    highlightDiagonal: true,
    notes: 'A diagonal matrix whose diagonal entries are all identical scalars λ. Commutes with any same-order matrix.',
    pitfall: 'Every scalar matrix is diagonal, but not every diagonal matrix is scalar.',
  },
  {
    id: 'identity',
    name: 'Identity Matrix',
    category: 'Triangular & Diagonal',
    order: '3 × 3',
    condition: 'a_{ii} = 1, \\quad a_{ij} = 0 \\, (i \\ne j)',
    matrix: [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
    highlightDiagonal: true,
    notes: 'Multiplicative identity: AI = IA = A. det(I) = 1, I^k = I, I^T = I, I^{-1} = I.',
    pitfall: 'Multiplying by a scalar k gives det(kI_n) = k^n det(I) = k^n, not k.',
  },
  {
    id: 'upper_tri',
    name: 'Upper Triangular Matrix',
    category: 'Triangular & Diagonal',
    order: '3 × 3',
    condition: 'a_{ij} = 0 \\quad \\forall i > j',
    matrix: [
      [3, 8, -1],
      [0, 4, 5],
      [0, 0, 2],
    ],
    highlightTriangular: 'upper',
    notes: 'All entries strictly below the main diagonal are 0. Determinant is simply the product of diagonal entries: det(A) = 3 × 4 × 2 = 24.',
    pitfall: 'Entries on or above the diagonal can be zero or non-zero; the requirement is solely that i > j entries are 0.',
  },
  {
    id: 'lower_tri',
    name: 'Lower Triangular Matrix',
    category: 'Triangular & Diagonal',
    order: '3 × 3',
    condition: 'a_{ij} = 0 \\quad \\forall i < j',
    matrix: [
      [2, 0, 0],
      [7, 6, 0],
      [-3, 4, -5],
    ],
    highlightTriangular: 'lower',
    notes: 'All entries strictly above the main diagonal are 0. Determinant is the product of main diagonal entries.',
    pitfall: 'Product of two lower-triangular matrices is always lower-triangular.',
  },
  {
    id: 'symmetric',
    name: 'Symmetric Matrix',
    category: 'Symmetric',
    order: '3 × 3',
    condition: 'A^T = A \\iff a_{ij} = a_{ji}',
    matrix: [
      [2, 3, -1],
      [3, 5, 7],
      [-1, 7, 4],
    ],
    highlightPairs: true,
    notes: 'Reflection symmetry across the main diagonal. Diagonal entries can be any real number.',
    pitfall: 'Symmetric matrices need NOT be invertible; det(A) can be zero.',
  },
  {
    id: 'skew_symmetric',
    name: 'Skew-Symmetric Matrix',
    category: 'Symmetric',
    order: '3 × 3',
    condition: 'A^T = -A \\iff a_{ij} = -a_{ji}, \\quad a_{ii} = 0',
    matrix: [
      [0, 2, -5],
      [-2, 0, 3],
      [5, -3, 0],
    ],
    highlightPairs: true,
    notes: 'Main diagonal elements MUST all be 0 (since a_{ii} = -a_{ii} => 2a_{ii}=0). For odd order (3×3), det(A) is always 0!',
    pitfall: 'Never forget that real skew-symmetric matrices MUST have zeros on the main diagonal.',
  },
  {
    id: 'orthogonal',
    name: 'Orthogonal Matrix',
    category: 'Supplementary',
    order: '2 × 2',
    condition: 'A^T A = A A^T = I \\implies A^{-1} = A^T',
    matrix: [
      [0, -1],
      [1, 0],
    ],
    notes: 'Preserves Euclidean lengths and angles (rotations & reflections). Determinant is always det(A) = ±1.',
    pitfall: 'det(A) = ±1 is a necessary condition, but det(A) = 1 alone does not guarantee orthogonality.',
  },
  {
    id: 'special_powers',
    name: 'Idempotent & Involutory',
    category: 'Supplementary',
    order: '2 × 2',
    condition: 'A^2 = A \\text{ (Idempotent)}, \\quad A^2 = I \\text{ (Involutory)}',
    matrix: [
      [1, 0],
      [0, 1],
    ],
    notes: 'If A² = A, then A^n = A for all n ≥ 1. If A² = I, then A^{-1} = A, so A is its own inverse!',
    pitfall: 'Nilpotent matrices satisfy A^k = O; their determinant is always 0.',
  },
];

export const MatrixTypeExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('symmetric');
  const preset = PRESETS.find((p) => p.id === selectedId) || PRESETS[0];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 02 — Matrix Taxonomy & Mathematical Classifications
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Matrix Archetype & Pattern Explorer
          </h4>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono">
          {preset.category}
        </span>
      </div>

      {/* Pill Selector */}
      <div className="flex flex-wrap gap-1.5 pb-1">
        {PRESETS.map((p) => {
          const isSelected = p.id === selectedId;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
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

      {/* Display Arena */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Rendered Matrix */}
        <div className="md:col-span-6 flex flex-col items-center justify-center p-5 bg-[#090D22] rounded-xl border border-white/5 min-h-[180px]">
          <div className="text-[11px] font-mono text-white/50 mb-3 flex items-center gap-2">
            <span>{preset.name} Example</span>
            <span className="text-amber-400 font-bold">({preset.order})</span>
          </div>

          <div className="inline-flex items-center gap-2">
            {/* Left bracket */}
            <div className="w-2.5 self-stretch border-l-2 border-t-2 border-b-2 border-amber-400 rounded-l-[4px]" />

            {/* Matrix grid */}
            <div
              className="grid gap-2"
              style={{
                gridTemplateColumns: `repeat(${preset.matrix[0].length}, minmax(46px, 1fr))`,
              }}
            >
              {preset.matrix.map((row, r) =>
                row.map((val, c) => {
                  const isDiag = r === c;
                  const isUpper = r < c;
                  const isLower = r > c;

                  let cellStyle = 'bg-white/5 text-white border-white/5';

                  if (preset.highlightDiagonal && isDiag) {
                    cellStyle = 'bg-amber-500/25 text-amber-300 border-amber-500/50 font-bold';
                  } else if (preset.highlightTriangular === 'upper') {
                    if (isLower) cellStyle = 'bg-slate-800/40 text-white/30 border-white/5';
                    else cellStyle = 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold';
                  } else if (preset.highlightTriangular === 'lower') {
                    if (isUpper) cellStyle = 'bg-slate-800/40 text-white/30 border-white/5';
                    else cellStyle = 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold';
                  } else if (preset.highlightPairs) {
                    if (isDiag) {
                      cellStyle =
                        preset.id === 'skew_symmetric'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold';
                    } else if (r < c) {
                      cellStyle = 'bg-purple-500/20 text-purple-300 border-purple-500/40';
                    } else {
                      cellStyle = 'bg-purple-500/20 text-purple-300 border-purple-500/40';
                    }
                  }

                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`h-11 rounded-lg border flex items-center justify-center font-mono text-sm shadow-sm transition-all ${cellStyle}`}
                    >
                      {val}
                    </div>
                  );
                })
              )}
            </div>

            {/* Right bracket */}
            <div className="w-2.5 self-stretch border-r-2 border-t-2 border-b-2 border-amber-400 rounded-r-[4px]" />
          </div>

          <div className="text-[10px] font-mono text-white/40 mt-3">
            Mathematical condition: <InlineMath math={preset.condition} />
          </div>
        </div>

        {/* Analytical Properties Card */}
        <div className="md:col-span-6 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
              Core Definition & Condition
            </span>
            <p className="text-white/80 leading-relaxed font-sans">{preset.notes}</p>
            <div className="bg-white/5 p-2 rounded font-mono text-[11px] text-cyan-300 border border-white/5 overflow-x-auto">
              <InlineMath math={preset.condition} />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-[11px] text-rose-200 leading-relaxed">
            <span className="font-bold text-rose-400 font-mono block mb-0.5">High-Yield Trap:</span>
            {preset.pitfall}
          </div>
        </div>
      </div>
    </div>
  );
};
