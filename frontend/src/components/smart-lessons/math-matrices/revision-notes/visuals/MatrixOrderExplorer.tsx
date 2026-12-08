import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const MatrixOrderExplorer: React.FC = () => {
  const [rows, setRows] = useState<number>(3);
  const [cols, setCols] = useState<number>(3);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([1, 2]); // 0-based
  const [rule, setRule] = useState<'i+j' | 'i-j' | 'i*j' | 'i^2+j^2'>('i+j');

  // Generate matrix entries based on selected construction rule
  // i and j are 1-based in standard mathematical notation
  const matrix = useMemo(() => {
    return Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols }, (_, c) => {
        const i = r + 1;
        const j = c + 1;
        switch (rule) {
          case 'i+j':
            return i + j;
          case 'i-j':
            return i - j;
          case 'i*j':
            return i * j;
          case 'i^2+j^2':
            return i * i + j * j;
          default:
            return i + j;
        }
      })
    );
  }, [rows, cols, rule]);

  const selR = Math.min(selectedCell[0], rows - 1);
  const selC = Math.min(selectedCell[1], cols - 1);
  const activeValue = matrix[selR]?.[selC] ?? 0;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 01 — Matrix Dimensions & Element Coordinates
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Matrix Order & Element Address Explorer
          </h4>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-white/60">Order:</span>
          <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
            {rows} × {cols}
          </span>
          <span className="text-white/40">({rows * cols} entries)</span>
        </div>
      </div>

      {/* Control Sliders & Rules */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="space-y-1 bg-[#090D22] p-2.5 rounded-xl border border-white/5">
          <div className="flex justify-between text-white/70">
            <span>Rows (m):</span>
            <span className="font-mono text-cyan-400 font-bold">{rows}</span>
          </div>
          <input
            type="range"
            min="1"
            max="4"
            value={rows}
            onChange={(e) => setRows(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="space-y-1 bg-[#090D22] p-2.5 rounded-xl border border-white/5">
          <div className="flex justify-between text-white/70">
            <span>Columns (n):</span>
            <span className="font-mono text-pink-400 font-bold">{cols}</span>
          </div>
          <input
            type="range"
            min="1"
            max="4"
            value={cols}
            onChange={(e) => setCols(parseInt(e.target.value, 10))}
            className="w-full accent-pink-400 cursor-pointer"
          />
        </div>

        <div className="space-y-1 bg-[#090D22] p-2.5 rounded-xl border border-white/5">
          <span className="text-white/70 block">Element Rule <InlineMath math="a_{ij}" />:</span>
          <select
            value={rule}
            onChange={(e) => setRule(e.target.value as any)}
            className="w-full bg-black/40 border border-white/10 rounded px-2 py-1 text-amber-300 font-mono text-[11px] focus:outline-none"
          >
            <option value="i+j">a_{'{ij}'} = i + j</option>
            <option value="i-j">a_{'{ij}'} = i - j</option>
            <option value="i*j">a_{'{ij}'} = i · j</option>
            <option value="i^2+j^2">a_{'{ij}'} = i² + j²</option>
          </select>
        </div>
      </div>

      {/* Main Grid Display Area */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Interactive Matrix Grid */}
        <div className="md:col-span-7 flex flex-col items-center justify-center p-4 bg-[#090D22] rounded-xl border border-white/5 overflow-x-auto">
          <span className="text-[11px] font-mono text-white/40 mb-2">
            Click any cell to inspect its index <InlineMath math="a_{ij}" />:
          </span>

          <div className="inline-flex items-center gap-1.5">
            {/* Left bracket */}
            <div className="w-2.5 h-full border-l-2 border-t-2 border-b-2 border-amber-400/80 rounded-l-[4px] self-stretch" />

            {/* Matrix table */}
            <div
              className="grid gap-1.5 p-1"
              style={{ gridTemplateColumns: `repeat(${cols}, minmax(44px, 1fr))` }}
            >
              {matrix.map((row, r) =>
                row.map((val, c) => {
                  const isTarget = r === selR && c === selC;
                  const isSameRow = r === selR;
                  const isSameCol = c === selC;

                  return (
                    <button
                      key={`${r}-${c}`}
                      onClick={() => setSelectedCell([r, c])}
                      className={`h-11 rounded-lg flex flex-col items-center justify-center transition-all cursor-pointer font-mono select-none ${
                        isTarget
                          ? 'bg-amber-500 text-black font-extrabold shadow-lg shadow-amber-500/30 scale-105 ring-2 ring-white'
                          : isSameRow
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                          : isSameCol
                          ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                          : 'bg-white/5 text-white/80 hover:bg-white/10 border border-white/5'
                      }`}
                    >
                      <span className="text-xs font-bold">{val}</span>
                      <span className={`text-[9px] ${isTarget ? 'text-black/70' : 'text-white/40'}`}>
                        a_{r + 1}{c + 1}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Right bracket */}
            <div className="w-2.5 h-full border-r-2 border-t-2 border-b-2 border-amber-400/80 rounded-r-[4px] self-stretch" />
          </div>

          <div className="flex items-center gap-4 text-[10px] font-mono mt-3 text-white/50">
            <span className="flex items-center gap-1 text-cyan-300">
              <span className="w-2.5 h-2.5 bg-cyan-500/40 rounded inline-block" /> Row {selR + 1}
            </span>
            <span className="flex items-center gap-1 text-pink-300">
              <span className="w-2.5 h-2.5 bg-pink-500/40 rounded inline-block" /> Col {selC + 1}
            </span>
            <span className="flex items-center gap-1 text-amber-400 font-bold">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded inline-block" /> Selected Entry
            </span>
          </div>
        </div>

        {/* Analytical Address Card */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
              Active Element Metadata
            </span>
            <div className="flex justify-between items-center py-1 border-b border-white/5">
              <span className="text-white/70">Element Notation:</span>
              <span className="font-mono font-bold text-amber-400 text-sm">
                <InlineMath math={`a_{${selR + 1}${selC + 1}}`} />
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/5">
              <span className="text-white/70">Row Index (i):</span>
              <span className="font-mono text-cyan-400 font-semibold">{selR + 1} of {rows}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/5">
              <span className="text-white/70">Column Index (j):</span>
              <span className="font-mono text-pink-400 font-semibold">{selC + 1} of {cols}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/5">
              <span className="text-white/70">Numerical Value:</span>
              <span className="font-mono font-bold text-emerald-400 text-sm">{activeValue}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-white/70">Element Calculation:</span>
              <span className="font-mono text-[11px] text-white/90">
                {rule === 'i+j' && `${selR + 1} + ${selC + 1} = ${activeValue}`}
                {rule === 'i-j' && `${selR + 1} - ${selC + 1} = ${activeValue}`}
                {rule === 'i*j' && `${selR + 1} × ${selC + 1} = ${activeValue}`}
                {rule === 'i^2+j^2' && `${selR + 1}² + ${selC + 1}² = ${activeValue}`}
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 leading-relaxed">
            <span className="font-bold text-amber-400 font-mono block mb-0.5">IISER Axiom:</span>
            Matrix order is strictly <InlineMath math="m \times n" /> (rows × columns). An element address <InlineMath math="a_{ij}" /> has row index <InlineMath math="i \le m" /> first and column index <InlineMath math="j \le n" /> second. Never confuse <InlineMath math="a_{23}" /> with <InlineMath math="a_{32}" />.
          </div>
        </div>
      </div>
    </div>
  );
};
