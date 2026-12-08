import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import {
  Matrix,
  cloneMatrix,
  applyElementaryOp,
  ElementaryAxis,
  ElementaryOpType,
  formatEntry,
  determinant,
} from '../../matrixEngine';

interface HistoryStep {
  matrix: Matrix;
  notation: string;
  detFactor: number;
}

export const ElementaryOperationsLab: React.FC = () => {
  const initialMatrix: Matrix = [
    [1, 2, 3],
    [2, 5, 7],
    [3, 1, 2],
  ];

  const [currentMatrix, setCurrentMatrix] = useState<Matrix>(initialMatrix);
  const [history, setHistory] = useState<HistoryStep[]>([
    { matrix: initialMatrix, notation: 'Initial Matrix', detFactor: 1 },
  ]);

  const [axis, setAxis] = useState<ElementaryAxis>('row');
  const [opType, setOpType] = useState<ElementaryOpType>('replace');
  const [targetIdx, setTargetIdx] = useState<number>(1); // 0-based
  const [sourceIdx, setSourceIdx] = useState<number>(0); // 0-based
  const [scalarK, setScalarK] = useState<number>(-2);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const prefix = axis === 'row' ? 'R' : 'C';

  const handleApply = () => {
    setErrorMsg(null);
    const op = {
      axis,
      type: opType,
      targetIdx,
      sourceIdx: opType !== 'scale' ? sourceIdx : undefined,
      scalar: opType !== 'swap' ? scalarK : undefined,
    };

    const res = applyElementaryOp(currentMatrix, op);
    if (!res.ok) {
      if ('error' in res) setErrorMsg(res.error);
      return;
    }

    const nextStep: HistoryStep = {
      matrix: res.result,
      notation: res.notation,
      detFactor: res.detFactor,
    };

    setCurrentMatrix(res.result);
    setHistory([...history, nextStep]);
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    const nextHist = history.slice(0, -1);
    setHistory(nextHist);
    setCurrentMatrix(nextHist[nextHist.length - 1].matrix);
    setErrorMsg(null);
  };

  const handleReset = () => {
    setHistory([{ matrix: initialMatrix, notation: 'Initial Matrix', detFactor: 1 }]);
    setCurrentMatrix(initialMatrix);
    setErrorMsg(null);
  };

  const detNow = determinant(currentMatrix);
  const detInitial = determinant(initialMatrix);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 06 — Elementary Transformations Lab
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Row & Column Operations (ERO / ECO) Sandbox
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleUndo}
            disabled={history.length <= 1}
            className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-30 text-white/70 text-xs font-mono border border-white/10 cursor-pointer"
          >
            Undo Step
          </button>
          <button
            onClick={handleReset}
            className="px-2.5 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-mono border border-rose-500/30 cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Control Configuration Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs bg-[#090D22] p-3 rounded-xl border border-white/5 items-center">
        {/* Row vs Column */}
        <div className="sm:col-span-3 flex items-center gap-1.5">
          <span className="text-white/60 font-mono">Axis:</span>
          <div className="flex bg-black/40 p-0.5 rounded border border-white/10">
            <button
              onClick={() => setAxis('row')}
              className={`px-2 py-0.5 rounded font-mono cursor-pointer ${
                axis === 'row' ? 'bg-cyan-500 text-black font-bold' : 'text-white/60'
              }`}
            >
              Row (R)
            </button>
            <button
              onClick={() => setAxis('col')}
              className={`px-2 py-0.5 rounded font-mono cursor-pointer ${
                axis === 'col' ? 'bg-pink-500 text-black font-bold' : 'text-white/60'
              }`}
            >
              Column (C)
            </button>
          </div>
        </div>

        {/* Operation Type */}
        <div className="sm:col-span-5 flex items-center gap-1.5 overflow-x-auto">
          <span className="text-white/60 font-mono">Type:</span>
          {(['replace', 'swap', 'scale'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setOpType(t)}
              className={`px-2 py-0.5 rounded font-mono text-[11px] cursor-pointer whitespace-nowrap ${
                opType === t ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60'
              }`}
            >
              {t === 'replace' ? `${prefix}i → ${prefix}i + k${prefix}j` : t === 'swap' ? `${prefix}i ↔ ${prefix}j` : `${prefix}i → k${prefix}i`}
            </button>
          ))}
        </div>

        {/* Apply Button */}
        <div className="sm:col-span-4 flex justify-end">
          <button
            onClick={handleApply}
            className="w-full sm:w-auto px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold font-mono text-xs shadow-md shadow-amber-500/20 cursor-pointer"
          >
            Apply Transformation
          </button>
        </div>
      </div>

      {/* Parameter selectors */}
      <div className="flex flex-wrap items-center gap-3 text-xs font-mono bg-black/30 p-2.5 rounded-lg border border-white/5">
        <div className="flex items-center gap-1.5">
          <span className="text-white/70">Target ({prefix}i):</span>
          <select
            value={targetIdx}
            onChange={(e) => setTargetIdx(parseInt(e.target.value, 10))}
            className="bg-black/60 border border-white/10 rounded px-2 py-1 text-cyan-300"
          >
            <option value={0}>{prefix}1</option>
            <option value={1}>{prefix}2</option>
            <option value={2}>{prefix}3</option>
          </select>
        </div>

        {opType !== 'scale' && (
          <div className="flex items-center gap-1.5">
            <span className="text-white/70">Source ({prefix}j):</span>
            <select
              value={sourceIdx}
              onChange={(e) => setSourceIdx(parseInt(e.target.value, 10))}
              className="bg-black/60 border border-white/10 rounded px-2 py-1 text-pink-300"
            >
              <option value={0}>{prefix}1</option>
              <option value={1}>{prefix}2</option>
              <option value={2}>{prefix}3</option>
            </select>
          </div>
        )}

        {opType !== 'swap' && (
          <div className="flex items-center gap-1.5">
            <span className="text-white/70">Scalar k:</span>
            <input
              type="number"
              value={scalarK}
              onChange={(e) => setScalarK(parseFloat(e.target.value) || 0)}
              className="w-16 bg-black/60 border border-white/10 rounded px-2 py-1 text-amber-300 text-center"
            />
          </div>
        )}

        {errorMsg && <span className="text-rose-400 font-sans text-xs">{errorMsg}</span>}
      </div>

      {/* Main Matrix & Transformation History */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        {/* Active Matrix View */}
        <div className="md:col-span-6 p-4 bg-[#090D22] rounded-xl border border-white/5 flex flex-col items-center gap-2">
          <span className="text-xs font-mono font-bold text-amber-400">Current Matrix State (3×3)</span>
          <div className="inline-flex items-center gap-1.5">
            <div className="w-2.5 self-stretch border-l-2 border-t-2 border-b-2 border-amber-400 rounded-l-[3px]" />
            <div className="grid grid-cols-3 gap-1.5">
              {currentMatrix.map((row, r) =>
                row.map((val, c) => (
                  <div
                    key={`mat-${r}-${c}`}
                    className="w-12 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center font-mono text-sm font-bold text-white shadow-inner"
                  >
                    {formatEntry(val)}
                  </div>
                ))
              )}
            </div>
            <div className="w-2.5 self-stretch border-r-2 border-t-2 border-b-2 border-amber-400 rounded-r-[3px]" />
          </div>

          <div className="flex items-center justify-between w-full text-[11px] font-mono text-white/60 pt-2 border-t border-white/5">
            <span>det(A) Current: <strong className="text-cyan-300">{detNow.ok ? formatEntry(detNow.value) : ''}</strong></span>
            <span>Initial: <strong className="text-white/40">{detInitial.ok ? formatEntry(detInitial.value) : ''}</strong></span>
          </div>
        </div>

        {/* History Log */}
        <div className="md:col-span-6 p-3 bg-[#090D22] rounded-xl border border-white/5 space-y-2 max-h-[220px] overflow-y-auto">
          <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
            Transformation Sequence History ({history.length - 1} operations)
          </span>
          <div className="space-y-1.5 text-xs font-mono">
            {history.map((step, idx) => (
              <div
                key={idx}
                className={`p-2 rounded flex items-center justify-between border ${
                  idx === history.length - 1
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-black/30 border-white/5 text-white/70'
                }`}
              >
                <span>
                  Step {idx}: <InlineMath math={step.notation} />
                </span>
                <span className="text-[10px] text-white/40">
                  {step.detFactor === 1 ? 'det unchanged' : step.detFactor === -1 ? 'det × (-1)' : `det × (${step.detFactor})`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
