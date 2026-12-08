import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { DiscreteSeqPlotSVG } from '../../DiscreteSeqPlotSVG';
import { classifyGPRegime, fmtNum, generateSequence } from '../../seqEngine';
import { InlineMath } from '../../MathView';

export const GPExplorerLab: React.FC = () => {
  const [a, setA] = useState(2);
  const [r, setR] = useState(1.5);
  const [n, setN] = useState(8);
  const [showAPCompare, setShowAPCompare] = useState(false);
  const [useLogMag, setUseLogMag] = useState(false);

  const pts = generateSequence('gp', n, { a, r });
  const cmpPts = showAPCompare ? generateSequence('ap', n, { a, d: a * (r - 1) }) : null;
  const hasNonPos = pts.some((p) => p.a <= 0);
  const logActive = useLogMag && !hasNonPos;
  const regime = classifyGPRegime(a, r);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 04 · Geometric Progression and Growth Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect exponential growth, decay, sign-alternating regimes, and linear AP comparison.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setA(2); setR(1.5); setN(8); setShowAPCompare(false); setUseLogMag(false); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {[
          { label: 'Growth (r=2)', rVal: 2 },
          { label: 'Decay (r=0.5)', rVal: 0.5 },
          { label: 'Constant (r=1)', rVal: 1 },
          { label: 'Zero Tail (r=0)', rVal: 0 },
          { label: 'Alt. Unit (r=-1)', rVal: -1 },
          { label: 'Alt. Decay (r=-0.5)', rVal: -0.5 },
          { label: 'Alt. Growth (r=-1.5)', rVal: -1.5 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setR(p.rVal)}
            className={`px-2.5 py-1 rounded-lg text-xs border transition-colors ${
              Math.abs(r - p.rVal) < 1e-6
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <DiscreteSeqPlotSVG
            points={pts}
            valueMode="term"
            showGuideLine
            comparisonPoints={cmpPts}
            comparisonLabel="AP with same first step"
            useAbsLogScale={logActive}
            ariaLabel="Discrete plot of geometric progression terms across ratio regimes"
          />
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-xs font-mono text-slate-200">
            {pts.map((p) => fmtNum(p.a, 3)).join(', ')}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">First term a = {a}<input type="range" min={-4} max={6} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
            <label className="block text-slate-300">Common ratio r = {r}<input type="range" min={-2} max={2.5} step={0.25} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-amber-400" /></label>
            <label className="block text-slate-300">Terms count n = {n}<input type="range" min={3} max={12} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-sky-400" /></label>
            <div className="flex flex-wrap gap-3 pt-1">
              <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showAPCompare} onChange={(e) => setShowAPCompare(e.target.checked)} className="accent-purple-400" />Compare AP</label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={useLogMag} onChange={(e) => setUseLogMag(e.target.checked)} className="accent-cyan-400" />Log scale (positive only)</label>
            </div>
            {useLogMag && hasNonPos && (
              <div className="text-amber-300">Logarithmic plot disabled: sequence contains zero or negative terms.</div>
            )}
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-cyan-300">Behaviour Regime</div>
            <div className="text-white font-semibold">{regime}</div>
            <div className="text-slate-300">
              {r === 0 ? (
                <span>Recursive: <InlineMath math={`a_1 = ${a},\\; a_{n\\ge 2} = 0`} /></span>
              ) : (
                <InlineMath math={`a_n = (${a})(${r})^{n-1}`} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
