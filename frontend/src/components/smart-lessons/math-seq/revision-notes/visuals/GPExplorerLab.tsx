import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum, gpTerm, gpSum, classifyGPRegime } from '../../seqEngine';

export const GPExplorerLab: React.FC = () => {
  const [a, setA] = useState<number>(2);
  const [r, setR] = useState<number>(1.5);
  const [nTerms, setNTerms] = useState<number>(6);

  // Generate terms
  const terms: number[] = [];
  for (let i = 1; i <= nTerms; i++) {
    terms.push(gpTerm(a, r, i)!);
  }

  const sn = gpSum(a, r, nTerms)!;
  const regimeText = classifyGPRegime(a, r);

  // Preset regimes
  const applyRegime = (presetR: number, presetA = 2) => {
    setR(presetR);
    setA(presetA);
  };

  // SVG mapping
  const maxAbs = Math.max(1, ...terms.map((v) => Math.abs(v)));
  const toSvgX = (i: number) => 35 + ((i - 1) / Math.max(1, nTerms - 1)) * 330;
  const toSvgY = (v: number) => 130 - (v / maxAbs) * 95;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Geometric Progression: The 7 Ratio Regimes</h4>
          <p className="text-xs text-slate-400">
            Exponential sequence <InlineMath math="a_n = a \cdot r^{n-1}" /> with constant ratio <InlineMath math="r" />
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          <button onClick={() => applyRegime(2, 2)} className="px-2 py-0.5 text-xs bg-slate-800 hover:bg-slate-700 rounded text-sky-300">
            r &gt; 1 (Growth)
          </button>
          <button onClick={() => applyRegime(0.5, 8)} className="px-2 py-0.5 text-xs bg-slate-800 hover:bg-slate-700 rounded text-emerald-300">
            0 &lt; r &lt; 1 (Decay)
          </button>
          <button onClick={() => applyRegime(-0.75, 6)} className="px-2 py-0.5 text-xs bg-slate-800 hover:bg-slate-700 rounded text-amber-300">
            -1 &lt; r &lt; 0 (Oscillating Decay)
          </button>
          <button onClick={() => applyRegime(-1, 3)} className="px-2 py-0.5 text-xs bg-slate-800 hover:bg-slate-700 rounded text-rose-300">
            r = -1 (Flip)
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Zero line */}
          <line x1={25} y1={130} x2={385} y2={130} stroke="#475569" strokeWidth="1" />
          <text x={14} y={134} fill="#64748b" fontSize="10">0</text>

          {/* Stems & points */}
          {terms.map((val, idx) => {
            const n = idx + 1;
            const sx = toSvgX(n);
            const sy = toSvgY(val);
            return (
              <g key={n}>
                {/* Stem */}
                <line x1={sx} y1={130} x2={sx} y2={sy} stroke={val >= 0 ? '#38bdf8' : '#f43f5e'} strokeWidth="2.5" />
                {/* Node */}
                <circle cx={sx} cy={sy} r="5" fill={val >= 0 ? '#38bdf8' : '#f43f5e'} />
                {/* Value text */}
                <text
                  x={sx}
                  y={val >= 0 ? sy - 7 : sy + 13}
                  fill={val >= 0 ? '#7dd3fc' : '#fb7185'}
                  fontSize="9.5"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {fmtNum(val, 2)}
                </text>
                {/* Index label */}
                <text x={sx} y={250} fill="#64748b" fontSize="9.5" textAnchor="middle">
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
                min="-6"
                max="10"
                value={a}
                onChange={(e) => setA(Number(e.target.value) || 1)}
                className="w-full accent-sky-400"
              />
            </div>
            <div>
              <span className="text-cyan-400">Common Ratio r: {r}</span>
              <input
                type="range"
                min="-2"
                max="2.5"
                step="0.25"
                value={r}
                onChange={(e) => setR(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Regime Classification &amp; Sum</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Regime:</span>
            <span className="text-amber-300 font-sans font-semibold text-[11px]">{regimeText}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Last Term a_{nTerms}:</span>
            <span className="text-sky-300 font-bold">{fmtNum(terms[terms.length - 1], 2)}</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-emerald-400 font-sans font-semibold">Finite Sum S_{nTerms}:</span>
            <span className="text-emerald-300 font-bold">{fmtNum(sn, 2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
