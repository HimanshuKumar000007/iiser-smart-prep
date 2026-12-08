import React, { useState } from 'react';
import { Triangle, RefreshCw, Sparkles, Eye, Check, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

function computeNCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  if (r === 0 || r === n) return 1;
  const k = Math.min(r, n - r);
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - i + 1)) / i;
  return Math.round(c);
}

export function PascalsTriangleExplorer() {
  const [highlightMode, setHighlightMode] = useState<'pascal_rule' | 'row_sum' | 'symmetry' | 'hockey_stick' | 'sierpinski'>('pascal_rule');
  const [selectedCell, setSelectedCell] = useState<{ n: number; r: number } | null>({ n: 4, r: 2 });
  const [selectedRow, setSelectedRow] = useState<number>(4);
  const maxRows = 8; // rows 0 to 7

  const handleCellClick = (n: number, r: number) => {
    setSelectedCell({ n, r });
    setSelectedRow(n);
  };

  const handleReset = () => {
    setHighlightMode('pascal_rule');
    setSelectedCell({ n: 4, r: 2 });
    setSelectedRow(4);
  };

  // Cell Highlight Logic
  const getCellState = (n: number, r: number) => {
    const val = computeNCr(n, r);

    if (highlightMode === 'sierpinski') {
      const isOdd = val % 2 === 1;
      return isOdd
        ? 'bg-amber-400 text-black font-bold shadow-[0_0_8px_rgba(245,158,11,0.6)]'
        : 'bg-[#090D22] text-white/30 border border-white/5';
    }

    if (highlightMode === 'pascal_rule') {
      if (!selectedCell) return 'bg-[#060918] text-white/70 border border-white/10 hover:border-amber-400';
      if (selectedCell.n === n && selectedCell.r === r) {
        return 'bg-amber-500 text-black font-bold scale-110 shadow-lg z-10';
      }
      // Parent cells in row n - 1
      if (n === selectedCell.n - 1 && (r === selectedCell.r - 1 || r === selectedCell.r)) {
        return 'bg-cyan-500/30 text-cyan-200 border-2 border-cyan-400 font-bold';
      }
      return 'bg-[#060918] text-white/70 border border-white/10 hover:border-amber-400';
    }

    if (highlightMode === 'row_sum') {
      if (n === selectedRow) {
        return 'bg-amber-500/25 text-amber-300 border-2 border-amber-500/50 font-bold shadow-md';
      }
      return 'bg-[#060918] text-white/40 border border-white/5';
    }

    if (highlightMode === 'symmetry') {
      if (selectedCell && selectedCell.n === n && (selectedCell.r === r || n - selectedCell.r === r)) {
        return 'bg-emerald-500/30 text-emerald-200 border-2 border-emerald-400 font-bold scale-105';
      }
      return 'bg-[#060918] text-white/70 border border-white/10 hover:border-emerald-400';
    }

    if (highlightMode === 'hockey_stick') {
      // Highlight diagonal: for r = 1, rows 1, 2, 3, 4 sum to row 5, r = 2
      const stickR = 1;
      const stickMaxN = 4;
      const isStick = r === stickR && n >= stickR && n <= stickMaxN;
      const isHook = n === stickMaxN + 1 && r === stickR + 1;
      if (isStick) return 'bg-cyan-500/30 text-cyan-200 border-2 border-cyan-400 font-bold';
      if (isHook) return 'bg-amber-500 text-black font-bold scale-110 shadow-lg';
      return 'bg-[#060918] text-white/40 border border-white/5';
    }

    return 'bg-[#060918] text-white/70 border border-white/10';
  };

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <Triangle className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              High-Yield Priority Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Pascal&apos;s Triangle Geometric & Identity Explorer
            </h4>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          title="Reset"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Modes Navigation */}
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-[#060918] border border-white/10">
          <button
            onClick={() => setHighlightMode('pascal_rule')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              highlightMode === 'pascal_rule'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            1. Pascal&apos;s Rule (Parent Sum)
          </button>
          <button
            onClick={() => setHighlightMode('row_sum')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              highlightMode === 'row_sum'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            2. Row Sums (2ⁿ)
          </button>
          <button
            onClick={() => setHighlightMode('symmetry')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              highlightMode === 'symmetry'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            3. Symmetry (ⁿCᵣ = ⁿCₙ₋ᵣ)
          </button>
          <button
            onClick={() => setHighlightMode('hockey_stick')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              highlightMode === 'hockey_stick'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            4. Hockey Stick Identity
          </button>
          <button
            onClick={() => setHighlightMode('sierpinski')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              highlightMode === 'sierpinski'
                ? 'bg-violet-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            5. Sierpinski Fractal (Odd/Even)
          </button>
        </div>

        {/* Pascal's Triangle Interactive Grid */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#050816] border border-white/10 overflow-x-auto flex flex-col items-center gap-2">
          {Array.from({ length: maxRows }).map((_, rowIdx) => {
            const isRowSelected = rowIdx === selectedRow;
            return (
              <div key={rowIdx} className="flex items-center gap-1.5 sm:gap-2">
                {/* Row Label */}
                <button
                  onClick={() => setSelectedRow(rowIdx)}
                  className={`w-7 sm:w-8 h-6 sm:h-7 rounded text-[10px] sm:text-xs font-mono font-bold flex items-center justify-center transition-colors cursor-pointer mr-1 ${
                    isRowSelected
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'text-white/30 hover:text-white/70'
                  }`}
                  title={`Select Row n = ${rowIdx}`}
                >
                  n={rowIdx}
                </button>

                {/* Cells in Row */}
                {Array.from({ length: rowIdx + 1 }).map((_, colIdx) => {
                  const val = computeNCr(rowIdx, colIdx);
                  const cellClass = getCellState(rowIdx, colIdx);
                  return (
                    <button
                      key={colIdx}
                      onClick={() => handleCellClick(rowIdx, colIdx)}
                      className={`w-8 sm:w-10 h-8 sm:h-10 rounded-xl text-xs sm:text-sm font-mono flex items-center justify-center transition-all cursor-pointer ${cellClass}`}
                      title={`Row ${rowIdx}, Column ${colIdx}: ${rowIdx}C${colIdx} = ${val}`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Dynamic Formula & Identity Explanation Panel */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-cyan-500/5 to-transparent border border-white/10 space-y-2">
          {highlightMode === 'pascal_rule' && selectedCell && selectedCell.n >= 1 && (
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase text-amber-400 font-bold block">
                Pascal&apos;s Rule: Addition of Adjacent Terms
              </span>
              <div className="text-xs sm:text-sm font-mono text-white/90">
                <InlineMath
                  math={`{}^{${selectedCell.n - 1}}C_{${selectedCell.r - 1}} + {}^{${selectedCell.n - 1}}C_{${selectedCell.r}} = {}^{${selectedCell.n}}C_{${selectedCell.r}}`}
                />
                <span className="text-amber-300 ml-3">
                  ({computeNCr(selectedCell.n - 1, selectedCell.r - 1)} + {computeNCr(selectedCell.n - 1, selectedCell.r)} = {computeNCr(selectedCell.n, selectedCell.r)})
                </span>
              </div>
              <p className="text-xs text-white/60 font-sans">
                Each cell is generated by adding the two cells directly above it in the previous row.
              </p>
            </div>
          )}

          {highlightMode === 'row_sum' && (
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase text-amber-400 font-bold block">
                Row Sum Identity at n = {selectedRow}
              </span>
              <div className="text-xs sm:text-sm font-mono text-white/90">
                <InlineMath
                  math={`\\sum_{r=0}^{${selectedRow}} {}^{${selectedRow}}C_r = 2^{${selectedRow}} = ${Math.pow(2, selectedRow)}`}
                />
              </div>
              <div className="text-xs font-mono text-cyan-300 pt-1">
                Sum of Odd Coefficients = Sum of Even Coefficients = <InlineMath math={`2^{${selectedRow} - 1} = ${selectedRow > 0 ? Math.pow(2, selectedRow - 1) : 1}`} />
              </div>
            </div>
          )}

          {highlightMode === 'symmetry' && selectedCell && (
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase text-emerald-400 font-bold block">
                Symmetry Property: ⁿCᵣ = ⁿCₙ₋ᵣ
              </span>
              <div className="text-xs sm:text-sm font-mono text-white/90">
                <InlineMath
                  math={`{}^{${selectedCell.n}}C_{${selectedCell.r}} = {}^{${selectedCell.n}}C_{${selectedCell.n - selectedCell.r}} = ${computeNCr(selectedCell.n, selectedCell.r)}`}
                />
              </div>
              <p className="text-xs text-white/60 font-sans">
                Pascal&apos;s triangle is perfectly symmetric across its vertical axis.
              </p>
            </div>
          )}

          {highlightMode === 'hockey_stick' && (
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase text-cyan-400 font-bold block">
                The Hockey Stick Identity (Diagonal Sum)
              </span>
              <div className="text-xs sm:text-sm font-mono text-white/90">
                <InlineMath
                  math={`{}^{1}C_1 + {}^{2}C_1 + {}^{3}C_1 + {}^{4}C_1 = {}^{5}C_2 \\implies 1 + 2 + 3 + 4 = 10`}
                />
              </div>
              <p className="text-xs text-white/60 font-sans">
                Summing along any diagonal starting from the outer 1 and making a sharp 90° turn gives the exact sum at the &quot;hook&quot; of the hockey stick: <InlineMath math="\sum_{i=r}^n {}^iC_r = {}^{n+1}C_{r+1}" />.
              </p>
            </div>
          )}

          {highlightMode === 'sierpinski' && (
            <div className="space-y-1.5">
              <span className="text-xs font-mono uppercase text-violet-400 font-bold block">
                Sierpinski Fractal Pattern (Modulo 2)
              </span>
              <p className="text-xs text-white/70 font-sans">
                Coloring odd binomial coefficients (<InlineMath math="{}^nC_r \\equiv 1 \\pmod 2" />) produces the self-similar fractal known as Sierpinski&apos;s Gasket.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
