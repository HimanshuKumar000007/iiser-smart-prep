import React from 'react';
import { Matrix, formatEntry } from './matrixEngine';

interface MatrixGridProps {
  matrix: Matrix;
  label?: string;
  variant?: 'matrix' | 'determinant';
  editable?: boolean;
  onChangeCell?: (row: number, col: number, value: number) => void;
  onSelectCell?: (row: number, col: number) => void;
  highlightRow?: number | null;
  highlightCol?: number | null;
  deletedRow?: number | null;
  deletedCol?: number | null;
  selectedCell?: [number, number] | null;
  highlightDiagonal?: boolean;
  accentColor?: 'cyan' | 'amber' | 'emerald' | 'violet' | 'rose';
  compact?: boolean;
  augmentedSplitCol?: number; // Draw vertical divider before this column index (e.g. for [A | I])
}

export function MatrixGrid({
  matrix,
  label,
  variant = 'matrix',
  editable = false,
  onChangeCell,
  onSelectCell,
  highlightRow = null,
  highlightCol = null,
  deletedRow = null,
  deletedCol = null,
  selectedCell = null,
  highlightDiagonal = false,
  accentColor = 'cyan',
  compact = false,
  augmentedSplitCol,
}: MatrixGridProps) {
  const rows = matrix.length;
  const cols = rows > 0 ? matrix[0].length : 0;

  const accentBorder = {
    cyan: 'border-cyan-400',
    amber: 'border-amber-400',
    emerald: 'border-emerald-400',
    violet: 'border-violet-400',
    rose: 'border-rose-400',
  }[accentColor];

  return (
    <div className="inline-flex flex-col items-center gap-1.5 max-w-full overflow-x-auto no-scrollbar touch-pan-x py-1">
      {label && (
        <span className="text-[11px] font-mono text-white/60 tracking-wide font-semibold">
          {label}
        </span>
      )}
      <div className="inline-flex items-stretch px-1">
        {/* Left Bracket or Determinant Bar */}
        <div
          className={`w-2 sm:w-2.5 shrink-0 border-l-2 ${accentBorder} ${
            variant === 'matrix' ? 'border-t-2 border-b-2 rounded-l-[3px]' : ''
          }`}
        />

        {/* Matrix Entries Grid */}
        <div
          className={`grid gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-1.5`}
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, auto))` }}
        >
          {matrix.map((row, r) =>
            row.map((val, c) => {
              const isDeleted = r === deletedRow || c === deletedCol;
              const isSelected = selectedCell?.[0] === r && selectedCell?.[1] === c;
              const isRowHighlighted = r === highlightRow;
              const isColHighlighted = c === highlightCol;
              const isDiag = highlightDiagonal && r === c && rows === cols;
              const hasAugSplit = augmentedSplitCol !== undefined && c === augmentedSplitCol;

              let cellStyle = 'bg-[#070A16] border-white/10 text-white/90';
              if (isDeleted) {
                cellStyle = 'bg-rose-500/10 border-rose-500/30 text-rose-300/50 line-through opacity-60';
              } else if (isSelected) {
                cellStyle = 'bg-amber-500/20 border-amber-400 text-amber-200 ring-2 ring-amber-400/30 font-bold';
              } else if (isRowHighlighted && isColHighlighted) {
                cellStyle = 'bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold';
              } else if (isRowHighlighted) {
                cellStyle = 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200';
              } else if (isColHighlighted) {
                cellStyle = 'bg-violet-500/15 border-violet-500/40 text-violet-200';
              } else if (isDiag) {
                cellStyle = 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 font-semibold';
              }

              const sizeClass = compact
                ? 'w-10 sm:w-12 h-8 text-xs'
                : 'w-12 sm:w-14 h-9 sm:h-10 text-xs sm:text-sm';

              return (
                <div
                  key={`${r}-${c}`}
                  className={`relative flex items-center justify-center ${
                    hasAugSplit ? 'ml-2 pl-2 border-l border-dashed border-amber-400/50' : ''
                  }`}
                >
                  {editable && onChangeCell ? (
                    <input
                      type="number"
                      step="any"
                      aria-label={`Row ${r + 1} Column ${c + 1} entry`}
                      value={Number.isFinite(val) ? val : 0}
                      onFocus={() => onSelectCell?.(r, c)}
                      onClick={() => onSelectCell?.(r, c)}
                      onChange={(e) => {
                        const raw = e.target.value;
                        const num = raw === '' || raw === '-' ? 0 : parseFloat(raw);
                        onChangeCell(r, c, Number.isFinite(num) ? num : 0);
                      }}
                      className={`${sizeClass} rounded-lg border text-center font-mono focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors ${cellStyle}`}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectCell?.(r, c)}
                      disabled={!onSelectCell}
                      aria-label={`Row ${r + 1} Column ${c + 1} value ${formatEntry(val)}`}
                      className={`${sizeClass} rounded-lg border flex items-center justify-center font-mono transition-colors ${cellStyle} ${
                        onSelectCell ? 'cursor-pointer hover:border-cyan-400/60' : 'cursor-default'
                      }`}
                    >
                      {formatEntry(val)}
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Right Bracket or Determinant Bar */}
        <div
          className={`w-2 sm:w-2.5 shrink-0 border-r-2 ${accentBorder} ${
            variant === 'matrix' ? 'border-t-2 border-b-2 rounded-r-[3px]' : ''
          }`}
        />
      </div>
    </div>
  );
}
