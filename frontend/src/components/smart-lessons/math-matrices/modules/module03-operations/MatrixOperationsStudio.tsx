import { useState } from 'react';
import { PlusSquare, RotateCcw, AlertCircle } from 'lucide-react';
import {
  Matrix,
  addMatrices,
  subtractMatrices,
  scaleMatrix,
  createZeroMatrix,
  formatEntry,
} from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function MatrixOperationsStudio() {
  const [rowsA, setRowsA] = useState(2);
  const [colsA, setColsA] = useState(2);
  const [rowsB, setRowsB] = useState(2);
  const [colsB, setColsB] = useState(2);

  const [matrixA, setMatrixA] = useState<Matrix>([
    [3, -2],
    [1, 5],
  ]);
  const [matrixB, setMatrixB] = useState<Matrix>([
    [1, 4],
    [-3, 2],
  ]);

  const [mode, setMode] = useState<'add' | 'sub' | 'linear'>('linear');
  const [scalarK, setScalarK] = useState(2);
  const [scalarL, setScalarL] = useState(-3);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 0]);

  const resizeM = (M: Matrix, r: number, c: number): Matrix => {
    const out = createZeroMatrix(r, c);
    for (let i = 0; i < Math.min(M.length, r); i++) {
      for (let j = 0; j < Math.min(M[0].length, c); j++) out[i][j] = M[i][j];
    }
    return out;
  };

  const resetAll = () => {
    setRowsA(2); setColsA(2); setRowsB(2); setColsB(2);
    setMatrixA([[3, -2], [1, 5]]);
    setMatrixB([[1, 4], [-3, 2]]);
    setMode('linear');
    setScalarK(2);
    setScalarL(-3);
    setSelectedCell([0, 0]);
  };

  const effectiveK = mode === 'add' ? 1 : mode === 'sub' ? 1 : scalarK;
  const effectiveL = mode === 'add' ? 1 : mode === 'sub' ? -1 : scalarL;

  const scaledA = scaleMatrix(matrixA, effectiveK);
  const scaledB = scaleMatrix(matrixB, Math.abs(effectiveL));
  const opResult =
    effectiveL >= 0 ? addMatrices(scaledA, scaledB) : subtractMatrices(scaledA, scaledB);

  const [sr, sc] = selectedCell;
  const safeR = Math.min(sr, rowsA - 1);
  const safeC = Math.min(sc, colsA - 1);
  const valA = matrixA[safeR]?.[safeC] ?? 0;
  const valB = matrixB[safeR]?.[safeC] ?? 0;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <PlusSquare className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 03: Matrix Operations Studio
            </h4>
            <p className="text-xs text-white/55">
              Test entry-wise addition, subtraction, scalar scaling, and dimension compatibility validation.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/10 text-xs font-mono">
            {(
              [
                { id: 'add', label: 'A + B' },
                { id: 'sub', label: 'A - B' },
                { id: 'linear', label: 'kA + lB' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
                  mode === m.id ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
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

      {/* Dimension & Scalar Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl bg-[#050711] border border-white/10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-cyan-300 font-bold">Order of A:</span>
          <div className="flex items-center gap-2">
            <select
              value={rowsA}
              onChange={(e) => {
                const r = Number(e.target.value);
                setRowsA(r);
                setMatrixA((p) => resizeM(p, r, colsA));
              }}
              className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-white"
            >
              {[1, 2, 3].map((n) => <option key={n} value={n}>{n} rows</option>)}
            </select>
            <span>×</span>
            <select
              value={colsA}
              onChange={(e) => {
                const c = Number(e.target.value);
                setColsA(c);
                setMatrixA((p) => resizeM(p, rowsA, c));
              }}
              className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-white"
            >
              {[1, 2, 3].map((n) => <option key={n} value={n}>{n} cols</option>)}
            </select>
          </div>
          {mode === 'linear' && (
            <label className="flex items-center gap-1.5 text-amber-300">
              <span>k =</span>
              <input
                type="number"
                value={scalarK}
                onChange={(e) => setScalarK(Number(e.target.value) || 0)}
                className="w-14 px-1.5 py-0.5 rounded bg-black/50 border border-white/15 text-center"
              />
            </label>
          )}
        </div>

        <div className="p-3 rounded-xl bg-[#050711] border border-white/10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-violet-300 font-bold">Order of B:</span>
          <div className="flex items-center gap-2">
            <select
              value={rowsB}
              onChange={(e) => {
                const r = Number(e.target.value);
                setRowsB(r);
                setMatrixB((p) => resizeM(p, r, colsB));
              }}
              className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-white"
            >
              {[1, 2, 3].map((n) => <option key={n} value={n}>{n} rows</option>)}
            </select>
            <span>×</span>
            <select
              value={colsB}
              onChange={(e) => {
                const c = Number(e.target.value);
                setColsB(c);
                setMatrixB((p) => resizeM(p, rowsB, c));
              }}
              className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-white"
            >
              {[1, 2, 3].map((n) => <option key={n} value={n}>{n} cols</option>)}
            </select>
          </div>
          {mode === 'linear' && (
            <label className="flex items-center gap-1.5 text-amber-300">
              <span>l =</span>
              <input
                type="number"
                value={scalarL}
                onChange={(e) => setScalarL(Number(e.target.value) || 0)}
                className="w-14 px-1.5 py-0.5 rounded bg-black/50 border border-white/15 text-center"
              />
            </label>
          )}
        </div>
      </div>

      {/* Live Matrix Grids */}
      <div className="p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col lg:flex-row items-center justify-center gap-4 overflow-x-auto">
        <MatrixGrid
          matrix={matrixA}
          label={effectiveK === 1 ? 'A' : `${formatEntry(effectiveK)}·A`}
          editable
          onChangeCell={(r, c, v) =>
            setMatrixA((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
          }
          onSelectCell={(r, c) => setSelectedCell([r, c])}
          selectedCell={[safeR, safeC]}
          accentColor="cyan"
        />

        <span className="font-mono text-xl font-bold text-white/60">
          {effectiveL >= 0 ? '+' : '−'}
        </span>

        <MatrixGrid
          matrix={matrixB}
          label={Math.abs(effectiveL) === 1 ? 'B' : `${formatEntry(Math.abs(effectiveL))}·B`}
          editable
          onChangeCell={(r, c, v) =>
            setMatrixB((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
          }
          onSelectCell={(r, c) => setSelectedCell([r, c])}
          selectedCell={opResult.ok ? [safeR, safeC] : null}
          accentColor="violet"
        />

        <span className="font-mono text-xl font-bold text-white/60">=</span>

        {opResult.ok ? (
          <MatrixGrid
            matrix={opResult.result}
            label="Result C"
            onSelectCell={(r, c) => setSelectedCell([r, c])}
            selectedCell={[safeR, safeC]}
            accentColor="emerald"
          />
        ) : (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs max-w-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{'error' in opResult ? opResult.error : 'Incompatible dimensions.'}</span>
          </div>
        )}
      </div>

      {/* Step-by-step highlight */}
      {opResult.ok && (
        <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm font-mono text-center text-cyan-200">
          Selected Entry <InlineMath math={`c_{${safeR + 1}${safeC + 1}}`} />:{' '}
          <strong className="text-white">
            ({formatEntry(effectiveK)})({formatEntry(valA)}) + ({formatEntry(effectiveL)})({formatEntry(valB)}) ={' '}
            <span className="text-emerald-300">{formatEntry(opResult.result[safeR][safeC])}</span>
          </strong>
        </div>
      )}
    </div>
  );
}
