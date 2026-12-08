import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const PascalsTriangleVisual: React.FC = () => {
  const [highlightRow, setHighlightRow] = useState<number>(6);
  const [selectedCell, setSelectedCell] = useState<{ n: number; r: number }>({ n: 6, r: 3 });

  // Generate Pascal triangle entries up to row 8
  const maxRows = 8;
  const triangle: number[][] = [];
  for (let i = 0; i <= maxRows; i++) {
    triangle[i] = [];
    for (let j = 0; j <= i; j++) {
      if (j === 0 || j === i) {
        triangle[i][j] = 1;
      } else {
        triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
      }
    }
  }

  const { n, r } = selectedCell;
  const currentVal = triangle[n]?.[r] ?? 1;
  const rowSum = Math.pow(2, n);
  const symmetricR = n - r;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Interactive Pascal's Triangle (Rows 0 to 8)
          </span>
          <span className="text-[11px] text-white/60">
            Click any cell to inspect its combinatorial index <InlineMath math="{}^nC_r" />, parent terms, symmetry, and row sum <InlineMath math="2^n" />.
          </span>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono bg-[#090D22] px-3 py-1.5 rounded-lg border border-white/10">
          <span className="text-white/70">Focus Row n =</span>
          <select
            value={n}
            onChange={(e) => {
              const newN = Number(e.target.value);
              setSelectedCell({ n: newN, r: Math.min(r, newN) });
              setHighlightRow(newN);
            }}
            className="bg-transparent text-amber-300 font-bold focus:outline-none cursor-pointer"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((row) => (
              <option key={row} value={row} className="bg-[#090D22] text-white">
                Row {row}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Responsive Interactive Pascal Pyramid */}
      <div className="overflow-x-auto py-2">
        <div className="min-w-[480px] flex flex-col items-center space-y-1.5 font-mono">
          {triangle.map((rowArr, rowIdx) => {
            const isRowFocus = rowIdx === n;
            return (
              <div key={rowIdx} className="flex items-center justify-center gap-1.5">
                <span className="w-8 text-[10px] text-white/40 text-right pr-2">
                  n={rowIdx}
                </span>
                {rowArr.map((val, colIdx) => {
                  const isSelected = rowIdx === n && colIdx === r;
                  const isSymmetric = rowIdx === n && colIdx === symmetricR && colIdx !== r;
                  const isParent =
                    rowIdx === n - 1 && (colIdx === r - 1 || colIdx === r);

                  return (
                    <button
                      key={colIdx}
                      onClick={() => {
                        setSelectedCell({ n: rowIdx, r: colIdx });
                        setHighlightRow(rowIdx);
                      }}
                      className={`min-w-[34px] px-1.5 py-1 rounded text-[11px] font-bold transition cursor-pointer text-center ${
                        isSelected
                          ? 'bg-amber-500 text-black shadow-lg scale-110 z-10'
                          : isSymmetric
                          ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/50'
                          : isParent
                          ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/40'
                          : isRowFocus
                          ? 'bg-white/15 text-white'
                          : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                      title={`Row ${rowIdx}, Column ${colIdx} = C(${rowIdx}, ${colIdx}) = ${val}`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Telemetry Details for Selected Cell */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-3 rounded-lg bg-[#090D22] border border-amber-500/30">
          <span className="text-[10px] text-amber-300 uppercase block">Selected Coefficient</span>
          <div className="text-xl text-white font-bold my-0.5">{currentVal}</div>
          <InlineMath math={`{}^{${n}}C_{${r}} = \\frac{${n}!}{${r}!(${n - r}!)}`} />
        </div>

        <div className="p-3 rounded-lg bg-[#090D22] border border-emerald-500/30">
          <span className="text-[10px] text-emerald-300 uppercase block">Symmetric Counterpart</span>
          <div className="text-xl text-white font-bold my-0.5">{currentVal}</div>
          <InlineMath math={`{}^{${n}}C_{${symmetricR}} = {}^{${n}}C_{${r}}`} />
        </div>

        <div className="p-3 rounded-lg bg-[#090D22] border border-cyan-500/30">
          <span className="text-[10px] text-cyan-300 uppercase block">Row {n} Sum</span>
          <div className="text-xl text-white font-bold my-0.5">{rowSum}</div>
          <InlineMath math={`\\sum_{r=0}^{${n}} {}^{${n}}C_r = 2^{${n}} = ${rowSum}`} />
        </div>
      </div>
    </div>
  );
};
