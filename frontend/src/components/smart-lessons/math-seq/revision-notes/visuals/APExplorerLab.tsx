import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, apTerm, apSum } from '../../seqEngine';

export const APExplorerLab: React.FC = () => {
  const [a, setA] = useState<number>(3);
  const [d, setD] = useState<number>(4);
  const [targetN, setTargetN] = useState<number>(6);
  const [symmetricK, setSymmetricK] = useState<number>(2);

  // Terms 1 to 10
  const terms: number[] = [];
  for (let i = 1; i <= 10; i++) {
    terms.push(apTerm(a, d, i)!);
  }

  const nthTermVal = apTerm(a, d, targetN)!;
  const snVal = apSum(a, d, targetN)!;

  // Symmetric check around targetN: (a_{n-k} + a_{n+k}) / 2 = a_n
  const safeK = Math.min(symmetricK, targetN - 1, 10 - targetN);
  const leftTerm = safeK > 0 ? apTerm(a, d, targetN - safeK)! : null;
  const rightTerm = safeK > 0 ? apTerm(a, d, targetN + safeK)! : null;
  const symmetricSum = leftTerm !== null && rightTerm !== null ? leftTerm + rightTerm : null;

  // SVG dimensions 400x260
  const maxTerm = Math.max(1, ...terms);
  const minTerm = Math.min(0, ...terms);
  const termRange = maxTerm - minTerm || 1;

  const toSvgX = (idx: number) => 35 + ((idx - 1) / 9) * 330;
  const toSvgY = (val: number) => 220 - ((val - minTerm) / termRange) * 190;
  const zeroY = toSvgY(0);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Arithmetic Progression: General Term &amp; Linear Steps</h4>
          <p className="text-xs text-slate-400">
            Linear sequence <InlineMath math="a_n = a + (n-1)d" /> with constant common difference <InlineMath math="d" />
          </p>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => { setA(2); setD(3); setTargetN(5); }}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-sky-300"
          >
            Example (a=2, d=3)
          </button>
          <button
            onClick={() => { setA(20); setD(-3); setTargetN(6); }}
            className="px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 rounded text-rose-300"
          >
            Decreasing (d &lt; 0)
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Baseline 0 */}
          <line x1={25} y1={zeroY} x2={385} y2={zeroY} stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />

          {/* Continuous trendline y = a + (x-1)d */}
          <line
            x1={toSvgX(1)}
            y1={toSvgY(terms[0])}
            x2={toSvgX(10)}
            y2={toSvgY(terms[9])}
            stroke="#0ea5e9"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />

          {/* Stems & points for 10 terms */}
          {terms.map((val, idx) => {
            const n = idx + 1;
            const sx = toSvgX(n);
            const sy = toSvgY(val);
            const isTarget = n === targetN;
            const isSymmPair = safeK > 0 && (n === targetN - safeK || n === targetN + safeK);

            return (
              <g key={n}>
                {/* Vertical stem */}
                <line
                  x1={sx}
                  y1={zeroY}
                  x2={sx}
                  y2={sy}
                  stroke={isTarget ? '#f59e0b' : isSymmPair ? '#10b981' : '#38bdf8'}
                  strokeWidth={isTarget ? 3 : 2}
                />
                {/* Node */}
                <circle
                  cx={sx}
                  cy={sy}
                  r={isTarget ? 6 : 4}
                  fill={isTarget ? '#f59e0b' : isSymmPair ? '#10b981' : '#38bdf8'}
                />
                {/* Value label */}
                <text
                  x={sx}
                  y={sy - 7}
                  fill={isTarget ? '#fbbf24' : isSymmPair ? '#34d399' : '#94a3b8'}
                  fontSize={isTarget ? '10' : '9'}
                  textAnchor="middle"
                  fontWeight={isTarget ? 'bold' : 'normal'}
                >
                  {val}
                </text>
                {/* Index label */}
                <text x={sx} y={245} fill="#64748b" fontSize="10" textAnchor="middle">
                  n={n}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Sliders & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Parameters</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-sky-400">First Term a: {a}</span>
              <input
                type="range"
                min="-10"
                max="25"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-sky-400 mt-0.5"
              />
            </div>
            <div>
              <span className="text-cyan-400">Common Diff d: {d}</span>
              <input
                type="range"
                min="-6"
                max="8"
                value={d}
                onChange={(e) => setD(Number(e.target.value))}
                className="w-full accent-cyan-400 mt-0.5"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
            <div>
              <span className="text-amber-400">Selected Term n: {targetN}</span>
              <input
                type="range"
                min="1"
                max="10"
                value={targetN}
                onChange={(e) => setTargetN(Number(e.target.value))}
                className="w-full accent-amber-400 mt-0.5"
              />
            </div>
            <div>
              <span className="text-emerald-400">Symmetry Distance k: {safeK}</span>
              <input
                type="range"
                min="1"
                max="4"
                value={symmetricK}
                onChange={(e) => setSymmetricK(Number(e.target.value))}
                className="w-full accent-emerald-400 mt-0.5"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Analysis &amp; Symmetry Property</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Target Term a_{targetN}:</span>
            <span className="text-amber-300 font-bold">{a} + ({targetN}-1)({d}) = {nthTermVal}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Series Sum S_{targetN}:</span>
            <span className="text-sky-300 font-bold">{snVal}</span>
          </div>
          {leftTerm !== null && rightTerm !== null && (
            <div className="pt-1 border-t border-slate-800 text-[11px]">
              <span className="text-emerald-400 font-sans font-semibold block mb-0.5">Symmetric Equidistant Property:</span>
              <div className="text-emerald-300">
                a_{targetN - safeK} + a_{targetN + safeK} = {leftTerm} + {rightTerm} = {symmetricSum}
              </div>
              <div className="text-slate-400 text-[10.5px]">
                Notice (a_{targetN - safeK} + a_{targetN + safeK}) / 2 = {symmetricSum! / 2} = a_{targetN}!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
