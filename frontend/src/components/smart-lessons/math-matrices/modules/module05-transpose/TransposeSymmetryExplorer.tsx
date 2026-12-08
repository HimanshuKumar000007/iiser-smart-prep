import { useState } from 'react';
import { RefreshCw, RotateCcw, Check } from 'lucide-react';
import {
  Matrix,
  transposeMatrix,
  classifyMatrix,
  addMatrices,
  subtractMatrices,
  scaleMatrix,
  createZeroMatrix,
  formatEntry,
} from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function TransposeSymmetryExplorer() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [matrixA, setMatrixA] = useState<Matrix>([
    [4, 2, -1],
    [0, 5, 3],
    [3, -1, 2],
  ]);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 1]);
  const [showDecomposition, setShowDecomposition] = useState(true);

  const resizeM = (r: number, c: number) => {
    setRows(r);
    setCols(c);
    setMatrixA((prev) => {
      const out = createZeroMatrix(r, c);
      for (let i = 0; i < Math.min(prev.length, r); i++) {
        for (let j = 0; j < Math.min(prev[0].length, c); j++) out[i][j] = prev[i][j];
      }
      return out;
    });
    setSelectedCell([0, 0]);
  };

  const resetAll = () => {
    setRows(3);
    setCols(3);
    setMatrixA([
      [4, 2, -1],
      [0, 5, 3],
      [3, -1, 2],
    ]);
    setSelectedCell([0, 1]);
  };

  const A_T = transposeMatrix(matrixA);
  const cls = classifyMatrix(matrixA);
  const [sr, sc] = selectedCell;
  const safeR = Math.min(sr, rows - 1);
  const safeC = Math.min(sc, cols - 1);

  // S = 0.5*(A + A^T), K = 0.5*(A - A^T) when square
  const sumRes = cls.isSquare ? addMatrices(matrixA, A_T) : null;
  const diffRes = cls.isSquare ? subtractMatrices(matrixA, A_T) : null;
  const S = sumRes && sumRes.ok ? scaleMatrix(sumRes.result, 0.5) : null;
  const K = diffRes && diffRes.ok ? scaleMatrix(diffRes.result, 0.5) : null;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <RefreshCw className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 05: Transpose &amp; Matrix Symmetry Explorer
            </h4>
            <p className="text-xs text-white/55">
              Click any entry to trace <InlineMath math="a_{ij} \to (A^T)_{ji}" />, test symmetry, and inspect <InlineMath math="A = S + K" /> decomposition.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {cls.isSquare && (
            <button
              type="button"
              onClick={() => setShowDecomposition(!showDecomposition)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border cursor-pointer ${
                showDecomposition
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              S + K Decomposition
            </button>
          )}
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

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono p-3 rounded-xl bg-[#050711] border border-white/10">
        <div className="flex items-center gap-2">
          <span className="text-cyan-300 font-bold">Order of A:</span>
          <select
            value={rows}
            onChange={(e) => resizeM(Number(e.target.value), cols)}
            className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-white"
          >
            {[1, 2, 3].map((n) => <option key={n} value={n}>{n} rows</option>)}
          </select>
          <span>×</span>
          <select
            value={cols}
            onChange={(e) => resizeM(rows, Number(e.target.value))}
            className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-white"
          >
            {[1, 2, 3].map((n) => <option key={n} value={n}>{n} cols</option>)}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          <span
            className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 ${
              cls.isSymmetric
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35 font-bold'
                : 'bg-white/5 text-white/40 border-white/10'
            }`}
          >
            {cls.isSymmetric && <Check className="w-3 h-3" />}
            Symmetric (Aᵀ = A)
          </span>
          <span
            className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 ${
              cls.isSkewSymmetric
                ? 'bg-violet-500/15 text-violet-300 border-violet-500/35 font-bold'
                : 'bg-white/5 text-white/40 border-white/10'
            }`}
          >
            {cls.isSkewSymmetric && <Check className="w-3 h-3" />}
            Skew-Symmetric (Aᵀ = −A)
          </span>
        </div>
      </div>

      {/* Original & Transposed Side-by-Side */}
      <div className="p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col md:flex-row items-center justify-around gap-6">
        <MatrixGrid
          matrix={matrixA}
          label={`Original A (${rows} × ${cols})`}
          editable
          onChangeCell={(r, c, v) =>
            setMatrixA((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
          }
          onSelectCell={(r, c) => setSelectedCell([r, c])}
          selectedCell={[safeR, safeC]}
          highlightRow={safeR}
          accentColor="cyan"
        />

        <div className="flex flex-col items-center gap-1 text-center font-mono text-xs">
          <span className="text-amber-300 font-bold">Transpose (Rows ↔ Cols)</span>
          <span className="text-white/60">
            a_{safeR + 1}{safeC + 1} = {formatEntry(matrixA[safeR][safeC])} ⟶ (Aᵀ)_{safeC + 1}{safeR + 1}
          </span>
        </div>

        <MatrixGrid
          matrix={A_T}
          label={`Transpose Aᵀ (${cols} × ${rows})`}
          onSelectCell={(r, c) => setSelectedCell([Math.min(c, rows - 1), Math.min(r, cols - 1)])}
          selectedCell={[safeC, safeR]}
          highlightCol={safeR}
          accentColor="amber"
        />
      </div>

      {/* Unique Decomposition S + K */}
      {cls.isSquare && showDecomposition && S && K && (
        <div className="p-4 rounded-xl bg-[#050711] border border-emerald-500/20 space-y-3">
          <div className="text-xs font-mono text-emerald-300 font-bold text-center">
            Unique Decomposition: <InlineMath math="A = \frac{A + A^T}{2} + \frac{A - A^T}{2} = S + K" />
          </div>
          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 overflow-x-auto">
            <MatrixGrid matrix={S} label="Symmetric Part S = ½(A + Aᵀ)" accentColor="emerald" compact />
            <span className="font-mono text-xl text-white/60">+</span>
            <MatrixGrid matrix={K} label="Skew-Symmetric Part K = ½(A − Aᵀ)" accentColor="violet" compact />
          </div>
        </div>
      )}
    </div>
  );
}
