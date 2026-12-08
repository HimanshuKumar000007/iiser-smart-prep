import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, generateSequence, SequencePresetKind } from '../../seqEngine';

export const SequencePlotterLab: React.FC = () => {
  const [preset, setPreset] = useState<SequencePresetKind>('ap');
  const [termCount, setTermCount] = useState<number>(8);
  const [paramA, setParamA] = useState<number>(2);
  const [paramD, setParamD] = useState<number>(3);
  const [paramR, setParamR] = useState<number>(0.75);
  const [showSums, setShowSums] = useState<boolean>(true);

  const seq = generateSequence(preset, termCount, {
    a: paramA,
    d: paramD,
    r: paramR,
  });

  const maxVal = Math.max(1, ...seq.map((p) => Math.max(Math.abs(p.a), showSums ? Math.abs(p.S) : 0)));
  const minVal = Math.min(0, ...seq.map((p) => Math.min(p.a, showSums ? p.S : 0)));
  const range = maxVal - minVal || 1;

  // SVG dimensions 400x260, margin x: [40, 370], y: [20, 230]
  const toSvgX = (n: number) => 40 + ((n - 1) / Math.max(1, termCount - 1)) * 330;
  const toSvgY = (val: number) => 230 - ((val - minVal) / range) * 210;
  const zeroY = toSvgY(0);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Discrete Sequence &amp; Partial Sum Explorer</h4>
          <p className="text-xs text-slate-400">
            Terms <InlineMath math="a_n" /> and cumulative series sums <InlineMath math="S_n = \sum_{k=1}^n a_k" />
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['ap', 'AP (2n+1)'],
              ['gp', 'GP (Decay)'],
              ['squares', 'Squares n²'],
              ['alternating', 'Alternating (-1)ⁿ'],
              ['reciprocal', 'Harmonic 1/n'],
            ] as [SequencePresetKind, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => {
                setPreset(key);
                if (key === 'gp') {
                  setParamA(8);
                  setParamR(0.5);
                }
              }}
              className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                preset === key
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => setShowSums(!showSums)}
            className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
              showSums
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {showSums ? 'Sums Shown' : 'Sums Hidden'}
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Zero baseline */}
          <line x1={30} y1={zeroY} x2={380} y2={zeroY} stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x={20} y={zeroY + 4} fill="#64748b" fontSize="10">0</text>

          {/* Partial Sum connecting polyline */}
          {showSums && seq.length > 1 && (
            <polyline
              points={seq.map((p) => `${toSvgX(p.n)},${toSvgY(p.S)}`).join(' ')}
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
          )}

          {/* Discrete Stems and Points */}
          {seq.map((p) => {
            const sx = toSvgX(p.n);
            const syA = toSvgY(p.a);
            const syS = toSvgY(p.S);
            return (
              <g key={p.n}>
                {/* Stem line from zero */}
                <line x1={sx} y1={zeroY} x2={sx} y2={syA} stroke="#38bdf8" strokeWidth="2" />
                {/* Term node a_n */}
                <circle cx={sx} cy={syA} r="4.5" fill="#38bdf8" />
                <text x={sx} y={syA - 7} fill="#7dd3fc" fontSize="9.5" textAnchor="middle" fontWeight="bold">
                  {fmtNum(p.a, 2)}
                </text>
                {/* Sum node S_n if toggled */}
                {showSums && (
                  <>
                    <circle cx={sx} cy={syS} r="3.5" fill="#f59e0b" />
                    <text x={sx} y={syS + 13} fill="#fbbf24" fontSize="9" textAnchor="middle">
                      S{p.n}={fmtNum(p.S, 1)}
                    </text>
                  </>
                )}
                {/* Index label n */}
                <text x={sx} y={248} fill="#94a3b8" fontSize="10" textAnchor="middle">
                  n={p.n}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Sliders & Data Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Sequence Controls</div>
          <div>
            <div className="flex justify-between text-sky-400">
              <span>Term Count (n): {termCount}</span>
            </div>
            <input
              type="range"
              min="4"
              max="12"
              value={termCount}
              onChange={(e) => setTermCount(Number(e.target.value))}
              className="w-full accent-sky-400 mt-1"
            />
          </div>
          {preset === 'ap' && (
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
              <div>
                <span className="text-amber-400">Initial a: {paramA}</span>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  value={paramA}
                  onChange={(e) => setParamA(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div>
                <span className="text-amber-400">Common Diff d: {paramD}</span>
                <input
                  type="range"
                  min="-4"
                  max="6"
                  value={paramD}
                  onChange={(e) => setParamD(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>
          )}
          {preset === 'gp' && (
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
              <div>
                <span className="text-cyan-400">Initial a: {paramA}</span>
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={paramA}
                  onChange={(e) => setParamA(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
              <div>
                <span className="text-cyan-400">Common Ratio r: {paramR}</span>
                <input
                  type="range"
                  min="-1.5"
                  max="1.5"
                  step="0.25"
                  value={paramR}
                  onChange={(e) => setParamR(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>
          )}
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Sequence Status &amp; Metrics</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Last Term a_{termCount}:</span>
            <span className="text-sky-300 font-bold">{seq.length > 0 ? fmtNum(seq[seq.length - 1].a) : 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Cumulative Sum S_{termCount}:</span>
            <span className="text-amber-300 font-bold">{seq.length > 0 ? fmtNum(seq[seq.length - 1].S) : 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Monotonicity:</span>
            <span className="text-emerald-300">
              {preset === 'alternating'
                ? 'Oscillating (Non-monotonic)'
                : preset === 'reciprocal'
                ? 'Strictly Decreasing to 0'
                : paramD > 0 || paramR > 1 || preset === 'natural' || preset === 'squares' || preset === 'cubes'
                ? 'Strictly Increasing'
                : 'Decreasing'}
            </span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-400">Linear / Curvature Nature:</span>
            <span className="text-slate-200">
              {preset === 'ap' ? 'Linear terms (constant difference d)' : 'Exponential / Polynomial growth'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
