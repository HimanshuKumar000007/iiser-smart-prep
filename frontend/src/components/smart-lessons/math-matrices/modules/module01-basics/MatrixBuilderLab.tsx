import { useState } from 'react';
import { Grid3X3, RotateCcw, Scale, CheckCircle2, XCircle } from 'lucide-react';
import { Matrix, createZeroMatrix, getDimensions, areMatricesEqual, formatEntry } from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function MatrixBuilderLab() {
  const [rows, setRows] = useState(2);
  const [cols, setCols] = useState(3);
  const [matrixA, setMatrixA] = useState<Matrix>([
    [2, -1, 5],
    [0, 4, 7],
  ]);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 2]);

  // Equality Comparison Mode
  const [compareMode, setCompareMode] = useState(false);
  const [rowsB, setRowsB] = useState(2);
  const [colsB, setColsB] = useState(3);
  const [matrixB, setMatrixB] = useState<Matrix>([
    [2, -1, 5],
    [0, 4, 7],
  ]);

  const resizeMatrix = (M: Matrix, newR: number, newC: number): Matrix => {
    const out = createZeroMatrix(newR, newC);
    for (let i = 0; i < Math.min(M.length, newR); i++) {
      for (let j = 0; j < Math.min(M[0].length, newC); j++) {
        out[i][j] = M[i][j];
      }
    }
    return out;
  };

  const handleResizeA = (r: number, c: number) => {
    setRows(r);
    setCols(c);
    setMatrixA((prev) => resizeMatrix(prev, r, c));
    setSelectedCell(([sr, sc]) => [Math.min(sr, r - 1), Math.min(sc, c - 1)]);
  };

  const handleResizeB = (r: number, c: number) => {
    setRowsB(r);
    setColsB(c);
    setMatrixB((prev) => resizeMatrix(prev, r, c));
  };

  const updateCellA = (r: number, c: number, val: number) => {
    setMatrixA((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? val : v)) : row)));
  };

  const updateCellB = (r: number, c: number, val: number) => {
    setMatrixB((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? val : v)) : row)));
  };

  const resetAll = () => {
    setRows(2);
    setCols(3);
    setMatrixA([
      [2, -1, 5],
      [0, 4, 7],
    ]);
    setSelectedCell([0, 2]);
    setRowsB(2);
    setColsB(3);
    setMatrixB([
      [2, -1, 5],
      [0, 4, 7],
    ]);
  };

  const [selR, selC] = selectedCell;
  const selVal = matrixA[selR]?.[selC] ?? 0;
  const dimA = getDimensions(matrixA);
  const dimB = getDimensions(matrixB);
  const sameOrder = dimA.rows === dimB.rows && dimA.cols === dimB.cols;
  const isEqual = areMatricesEqual(matrixA, matrixB);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Grid3X3 className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 01: Matrix Builder &amp; Entry Explorer
            </h4>
            <p className="text-xs text-white/55">
              Adjust dimensions, edit entries, inspect row/column index notation, and test matrix equality.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCompareMode(!compareMode)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border flex items-center gap-1.5 cursor-pointer transition-colors ${
              compareMode
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-white/5 text-white/70 border-white/10 hover:text-white'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{compareMode ? 'Equality Mode: ON' : 'Compare Two Matrices'}</span>
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
            title="Reset Laboratory"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3.5 rounded-xl bg-[#050711] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-300 font-bold">Matrix A Dimensions</span>
            <span className="text-white/50">Order: {rows} × {cols}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-white/50 block mb-1 font-mono">Rows (m): {rows}</span>
              <div className="flex gap-1.5">
                {[1, 2, 3].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleResizeA(r, cols)}
                    className={`flex-1 py-1 rounded-lg font-mono border cursor-pointer ${
                      rows === r
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold'
                        : 'bg-white/5 text-white/60 border-white/10'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="text-white/50 block mb-1 font-mono">Columns (n): {cols}</span>
              <div className="flex gap-1.5">
                {[1, 2, 3].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handleResizeA(rows, c)}
                    className={`flex-1 py-1 rounded-lg font-mono border cursor-pointer ${
                      cols === c
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold'
                        : 'bg-white/5 text-white/60 border-white/10'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {compareMode ? (
          <div className="p-3.5 rounded-xl bg-[#050711] border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-300 font-bold">Matrix B Dimensions</span>
              <span className="text-white/50">Order: {rowsB} × {colsB}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-white/50 block mb-1 font-mono">Rows: {rowsB}</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => handleResizeB(r, colsB)}
                      className={`flex-1 py-1 rounded-lg font-mono border cursor-pointer ${
                        rowsB === r
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                          : 'bg-white/5 text-white/60 border-white/10'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-white/50 block mb-1 font-mono">Cols: {colsB}</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleResizeB(rowsB, c)}
                      className={`flex-1 py-1 rounded-lg font-mono border cursor-pointer ${
                        colsB === c
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                          : 'bg-white/5 text-white/60 border-white/10'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-[#050711] border border-white/10 flex flex-col justify-center space-y-2 text-xs">
            <div className="flex justify-between font-mono">
              <span className="text-white/50">Order (<InlineMath math="m \times n" />):</span>
              <span className="text-cyan-300 font-bold">{rows} × {cols}</span>
            </div>
            <div className="flex justify-between font-mono">
              <span className="text-white/50">Total Entries (<InlineMath math="mn" />):</span>
              <span className="text-emerald-300 font-bold">{rows * cols} elements</span>
            </div>
            <div className="flex justify-between font-mono">
              <span className="text-white/50">Selected Address:</span>
              <span className="text-amber-300 font-bold">
                <InlineMath math={`a_{${selR + 1}${selC + 1}} = ${formatEntry(selVal)}`} />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Matrix Visualization Panel */}
      <div className="p-4 sm:p-5 rounded-xl bg-[#050711] border border-white/10 flex flex-col md:flex-row items-center justify-around gap-6">
        <div className="flex flex-col items-center gap-2">
          <MatrixGrid
            matrix={matrixA}
            label={`Matrix A (${rows} × ${cols})`}
            editable
            onChangeCell={updateCellA}
            onSelectCell={(r, c) => setSelectedCell([r, c])}
            highlightRow={selR}
            highlightCol={selC}
            selectedCell={selectedCell}
            accentColor="cyan"
          />
          <span className="text-[11px] font-mono text-white/50">
            Row {selR + 1} (cyan) ∩ Column {selC + 1} (violet) → <strong className="text-amber-300">a_{selR + 1}{selC + 1} = {formatEntry(selVal)}</strong>
          </span>
        </div>

        {compareMode && (
          <div className="flex flex-col items-center gap-2">
            <MatrixGrid
              matrix={matrixB}
              label={`Matrix B (${rowsB} × ${colsB})`}
              editable
              onChangeCell={updateCellB}
              accentColor="amber"
            />
            <span className="text-[11px] font-mono text-white/50">
              {sameOrder ? 'Orders match — checking entries' : 'Orders differ — cannot be equal'}
            </span>
          </div>
        )}
      </div>

      {/* Output / Equality Diagnosis */}
      {compareMode && (
        <div
          className={`p-4 rounded-xl border flex items-start gap-3 text-xs sm:text-sm ${
            isEqual
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
          }`}
        >
          {isEqual ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <div className="font-bold font-heading">
              {isEqual ? 'Equality Verified: A = B' : 'Not Equal: A ≠ B'}
            </div>
            <p className="text-xs opacity-85 leading-relaxed">
              {!sameOrder
                ? `Matrix A has order ${rows}×${cols}, while Matrix B has order ${rowsB}×${colsB}. Even if they share the same total number of entries (${rows * cols} vs ${rowsB * colsB}), matrices of different orders can never be equal.`
                : isEqual
                ? 'Both matrices share identical order and every corresponding entry satisfies a_ij = b_ij.'
                : 'Orders match, but at least one corresponding position has a_ij ≠ b_ij.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
