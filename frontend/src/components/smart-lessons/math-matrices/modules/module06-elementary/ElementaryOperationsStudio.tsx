import { useState } from 'react';
import { Sliders, Undo2, RotateCcw, AlertCircle } from 'lucide-react';
import {
  Matrix,
  ElementaryAxis,
  ElementaryOpType,
  applyElementaryOp,
  cloneMatrix,
} from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

interface HistoryEntry {
  prevMatrix: Matrix;
  nextMatrix: Matrix;
  notation: string;
  inverseNotation: string;
}

const INITIAL_MATRIX: Matrix = [
  [1, 2, 1],
  [2, 5, 4],
  [-1, 0, 3],
];

export function ElementaryOperationsStudio() {
  const [matrix, setMatrix] = useState<Matrix>(() => cloneMatrix(INITIAL_MATRIX));
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [axis, setAxis] = useState<ElementaryAxis>('row');
  const [opType, setOpType] = useState<ElementaryOpType>('replace');
  const [targetIdx, setTargetIdx] = useState(1); // R2
  const [sourceIdx, setSourceIdx] = useState(0); // R1
  const [scalar, setScalar] = useState(-2);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleApply = () => {
    const res = applyElementaryOp(matrix, {
      axis,
      type: opType,
      targetIdx,
      sourceIdx,
      scalar,
    });
    if ('error' in res) {
      setErrorMsg(res.error);
      return;
    }
    setErrorMsg(null);
    setHistory((prev) => [
      ...prev,
      {
        prevMatrix: cloneMatrix(matrix),
        nextMatrix: res.result,
        notation: res.notation,
        inverseNotation: res.inverseNotation,
      },
    ]);
    setMatrix(res.result);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setMatrix(last.prevMatrix);
    setHistory((prev) => prev.slice(0, -1));
    setErrorMsg(null);
  };

  const handleReset = () => {
    setMatrix(cloneMatrix(INITIAL_MATRIX));
    setHistory([]);
    setErrorMsg(null);
  };

  const prefix = axis === 'row' ? 'R' : 'C';
  const lastStep = history[history.length - 1];

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Sliders className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 06: Elementary Row &amp; Column Operations Studio
            </h4>
            <p className="text-xs text-white/55">
              Perform row/column interchanges, nonzero scaling, and replacements toward row-echelon or identity form.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono border flex items-center gap-1.5 ${
              history.length > 0
                ? 'bg-white/5 hover:bg-white/10 text-white border-white/15 cursor-pointer'
                : 'bg-white/[0.02] text-white/25 border-white/5 cursor-not-allowed'
            }`}
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
            title="Reset Matrix"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="p-4 rounded-xl bg-[#050711] border border-white/10 space-y-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-lg bg-white/5 p-0.5 border border-white/10">
            <button
              type="button"
              onClick={() => setAxis('row')}
              className={`px-3 py-1 rounded-md cursor-pointer ${
                axis === 'row' ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60'
              }`}
            >
              Row Ops (R)
            </button>
            <button
              type="button"
              onClick={() => setAxis('col')}
              className={`px-3 py-1 rounded-md cursor-pointer ${
                axis === 'col' ? 'bg-violet-500/25 text-violet-200 font-bold' : 'text-white/60'
              }`}
            >
              Column Ops (C)
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'swap', label: `Interchange (${prefix}ᵢ ↔ ${prefix}ⱼ)` },
                { id: 'scale', label: `Scale (${prefix}ᵢ → k${prefix}ᵢ)` },
                { id: 'replace', label: `Replace (${prefix}ᵢ → ${prefix}ᵢ + k${prefix}ⱼ)` },
              ] as const
            ).map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => {
                  setOpType(o.id);
                  setErrorMsg(null);
                }}
                className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                  opType === o.id
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                    : 'bg-white/5 text-white/65 border-white/10'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <label className="flex items-center gap-1.5 text-white/75">
            <span>Target {prefix}ᵢ:</span>
            <select
              value={targetIdx}
              onChange={(e) => setTargetIdx(Number(e.target.value))}
              className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-cyan-300"
            >
              {[0, 1, 2].map((i) => <option key={i} value={i}>{prefix}{i + 1}</option>)}
            </select>
          </label>

          {opType !== 'scale' && (
            <label className="flex items-center gap-1.5 text-white/75">
              <span>Source {prefix}ⱼ:</span>
              <select
                value={sourceIdx}
                onChange={(e) => setSourceIdx(Number(e.target.value))}
                className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-violet-300"
              >
                {[0, 1, 2].map((i) => <option key={i} value={i}>{prefix}{i + 1}</option>)}
              </select>
            </label>
          )}

          {opType !== 'swap' && (
            <label className="flex items-center gap-1.5 text-white/75">
              <span>Scalar k:</span>
              <input
                type="number"
                step="any"
                value={scalar}
                onChange={(e) => setScalar(parseFloat(e.target.value) || 0)}
                className="w-16 px-2 py-1 bg-[#090D22] border border-white/15 rounded text-center text-amber-300"
              />
            </label>
          )}

          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold cursor-pointer"
          >
            Apply Operation
          </button>
        </div>

        {errorMsg && (
          <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Previous -> Resulting Matrix */}
      <div className="p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col md:flex-row items-center justify-around gap-5">
        {lastStep ? (
          <>
            <MatrixGrid matrix={lastStep.prevMatrix} label="Previous Matrix" accentColor="violet" compact />
            <div className="text-center space-y-1 font-mono text-xs">
              <div className="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-200">
                <InlineMath math={lastStep.notation} />
              </div>
              <span className="text-[10px] text-white/50 block">
                Inverse: <InlineMath math={lastStep.inverseNotation} />
              </span>
            </div>
            <MatrixGrid
              matrix={matrix}
              label="Resulting Matrix"
              editable
              onChangeCell={(r, c, v) =>
                setMatrix((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
              }
              highlightRow={axis === 'row' ? targetIdx : null}
              highlightCol={axis === 'col' ? targetIdx : null}
              accentColor="emerald"
            />
          </>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <MatrixGrid
              matrix={matrix}
              label="Current Matrix (Edit cells or apply an operation above)"
              editable
              onChangeCell={(r, c, v) =>
                setMatrix((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
              }
              highlightRow={axis === 'row' ? targetIdx : null}
              highlightCol={axis === 'col' ? targetIdx : null}
              accentColor="cyan"
            />
          </div>
        )}
      </div>

      {/* Operation History */}
      {history.length > 0 && (
        <div className="p-3.5 rounded-xl bg-[#050711] border border-white/10 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-white/50 block font-bold">
            Complete Operation History ({history.length} step{history.length > 1 ? 's' : ''})
          </span>
          <div className="flex flex-wrap gap-2">
            {history.map((h, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-cyan-200">
                {i + 1}. <InlineMath math={h.notation} />
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
