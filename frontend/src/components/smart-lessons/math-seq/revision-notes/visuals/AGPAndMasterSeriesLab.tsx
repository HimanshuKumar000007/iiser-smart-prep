import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum } from '../../seqEngine';

export const AGPAndMasterSeriesLab: React.FC = () => {
  const [a, setA] = useState<number>(1);
  const [d, setD] = useState<number>(2);
  const [r, setR] = useState<number>(0.5);
  const [n, setN] = useState<number>(5);

  // Compute terms of AGP: t_k = (a + (k-1)d) * r^(k-1)
  const terms: { ap: number; gp: number; agp: number }[] = [];
  let sumFinite = 0;
  for (let k = 1; k <= n; k++) {
    const apVal = a + (k - 1) * d;
    const gpVal = Math.pow(r, k - 1);
    const termVal = apVal * gpVal;
    sumFinite += termVal;
    terms.push({ ap: apVal, gp: gpVal, agp: termVal });
  }

  // Infinite sum of AGP if |r| < 1: S_inf = a/(1-r) + (d*r)/(1-r)^2
  const isConvergent = Math.abs(r) < 1;
  const sInf = isConvergent
    ? a / (1 - r) + (d * r) / Math.pow(1 - r, 2)
    : null;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="mb-3">
        <h4 className="text-sm font-bold text-amber-300">Arithmetico-Geometric Progression (A.G.P.) Lab</h4>
        <p className="text-xs text-slate-400">
          General term <InlineMath math="T_n = (a + (n-1)d)r^{n-1}" /> &amp; Infinite sum <InlineMath math="S_\infty = \frac{a}{1 - r} + \frac{dr}{(1 - r)^2}" />
        </p>
      </div>

      {/* AGP Term decomposition row */}
      <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 overflow-x-auto space-y-2 mb-3 font-mono text-xs">
        <div className="text-slate-400 font-sans font-semibold text-[11px] mb-1">
          First {n} Terms of Series S:
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          {terms.map((t, idx) => (
            <div key={idx} className="p-2 rounded-lg bg-black/40 border border-white/5 space-y-0.5 text-center">
              <div className="text-[10px] text-white/40">n={idx + 1}</div>
              <div className="text-sky-300 font-bold">{fmtNum(t.agp, 3)}</div>
              <div className="text-[9.5px] text-slate-400">
                ({t.ap}) × ({fmtNum(t.gp, 2)})
              </div>
            </div>
          ))}
          <div className="px-3 py-2 bg-amber-500/10 rounded-lg border border-amber-500/30 text-amber-300 font-bold ml-auto">
            Sum S_{n} = {fmtNum(sumFinite, 3)}
          </div>
        </div>
      </div>

      {/* Sliders & Infinite AGP Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">AGP Parameters</div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <span className="text-sky-400">AP Start a: {a}</span>
              <input
                type="range"
                min="1"
                max="6"
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                className="w-full accent-sky-400 mt-1"
              />
            </div>
            <div>
              <span className="text-cyan-400">AP Diff d: {d}</span>
              <input
                type="range"
                min="1"
                max="6"
                value={d}
                onChange={(e) => setD(Number(e.target.value))}
                className="w-full accent-cyan-400 mt-1"
              />
            </div>
            <div>
              <span className="text-amber-400">GP Ratio r: {r}</span>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.1"
                value={r}
                onChange={(e) => setR(Number(e.target.value))}
                className="w-full accent-amber-400 mt-1"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Infinite AGP Sum Formula</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Part 1: a / (1 - r):</span>
            <span className="text-sky-300">{a} / (1 - {r}) = {fmtNum(a / (1 - r), 3)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Part 2: dr / (1 - r)²:</span>
            <span className="text-emerald-300">({d}×{r}) / (1 - {r})² = {fmtNum((d * r) / Math.pow(1 - r, 2), 3)}</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-amber-400 font-sans font-semibold">Total Infinite Sum S_∞:</span>
            <span className="text-amber-300 font-bold text-sm">
              {sInf !== null ? fmtNum(sInf, 3) : 'Diverges'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
