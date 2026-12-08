import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { FunctionGraphSVG } from '../../FunctionGraphSVG';
import {
  evalExpDiffRatio,
  evalExpIndeterminate,
  evalGeneralExpDiffRatio,
  evalLog1pRatio,
  fmtNum,
} from '../../limitsEngine';
import { InlineMath } from '../../MathView';

type Mode = 'exp' | 'log' | 'exp_ratio' | 'log_ratio' | 'e_form' | 'inv_trig';

export const ExpLogInverseLab: React.FC = () => {
  const [mode, setMode] = useState<Mode>('exp_ratio');
  const [base, setBase] = useState(2);
  const [aCoef, setACoef] = useState(2);
  const [showInverse, setShowInverse] = useState(true);

  let fn: (x: number) => number | null = (x) => evalExpDiffRatio(aCoef, x);
  let invFn: ((x: number) => number | null) | null = null;
  let breaks: number[] = [0];
  let hole: { x: number; y: number } | null = null;
  let asymVert: number | null = null;
  let asymHoriz: number | null = null;
  let title = '';
  let infoText = '';

  if (mode === 'exp') {
    fn = (x) => Math.pow(base, x);
    invFn = (x) => (x > 0 && base !== 1 ? Math.log(x) / Math.log(base) : null);
    breaks = [];
    asymHoriz = 0;
    title = `f(x) = ${base}^x` + (showInverse && base !== 1 ? ` and inverse log_${base}(x)` : '');
    infoText = 'Domain ℝ, Range (0, ∞); continuous everywhere with horizontal asymptote y = 0.';
  } else if (mode === 'log') {
    fn = (x) => (x > 0 && base !== 1 ? Math.log(x) / Math.log(base) : null);
    invFn = (x) => Math.pow(base, x);
    breaks = [];
    asymVert = 0;
    title = `f(x) = log_${base}(x) (base a = ${base})`;
    infoText = base > 1 ? 'Domain (0, ∞): lim as x → 0⁺ is -∞.' : base < 1 ? '0 < base < 1: decreasing, lim as x → 0⁺ is +∞.' : 'Base = 1 is invalid for logarithm!';
  } else if (mode === 'exp_ratio') {
    fn = (x) => evalGeneralExpDiffRatio(Math.exp(aCoef), x);
    hole = { x: 0, y: aCoef };
    title = String.raw`\lim_{x\to 0} \frac{e^{${aCoef}x} - 1}{x} = ${aCoef}`;
    infoText = 'Evaluated safely using Math.expm1 without catastrophic cancellation near 0.';
  } else if (mode === 'log_ratio') {
    fn = (x) => evalLog1pRatio(aCoef, x);
    hole = { x: 0, y: aCoef };
    title = String.raw`\lim_{x\to 0} \frac{\ln(1 + ${aCoef}x)}{x} = ${aCoef}`;
    infoText = `Valid where 1 + ${aCoef}x > 0; evaluated stably with Math.log1p.`;
  } else if (mode === 'e_form') {
    fn = (x) => evalExpIndeterminate(aCoef, x);
    const limVal = Math.exp(aCoef);
    hole = { x: 0, y: limVal };
    asymHoriz = limVal;
    title = String.raw`\lim_{x\to 0} (1 + ${aCoef}x)^{1/x} = e^{${aCoef}} \approx ${fmtNum(limVal, 4)}`;
    infoText = `1^∞ indeterminate resolved via exp(ln(1+${aCoef}x)/x) → e^${aCoef}.`;
  } else {
    fn = (x) => (Math.abs(x) < 1e-6 ? null : Math.atan(aCoef * x) / x);
    hole = { x: 0, y: aCoef };
    title = String.raw`\lim_{x\to 0} \frac{\arctan(${aCoef}x)}{x} = ${aCoef}`;
    infoText = 'Output measured strictly in radians; principal range of arctan is (-π/2, π/2).';
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 06 · Exponential, Logarithmic &amp; Inverse Limit Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect domain boundaries, y = x inverse reflections, and stable evaluations near x = 0.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setMode('exp_ratio'); setBase(2); setACoef(2); setShowInverse(true); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'exp_ratio', label: '(e^(ax)-1)/x' },
          { id: 'log_ratio', label: 'ln(1+ax)/x' },
          { id: 'e_form', label: '(1+ax)^(1/x) → eᵃ' },
          { id: 'exp', label: 'aˣ & Inverse' },
          { id: 'log', label: 'log_a(x) Domain' },
          { id: 'inv_trig', label: 'arctan(ax)/x' },
        ] as { id: Mode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs border transition-colors ${
              mode === m.id ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <FunctionGraphSVG
            initialHalfSpan={3.8}
            initialCenterY={hole ? hole.y : 1}
            curves={[
              { fn, color: '#38bdf8', breaks },
              ...((mode === 'exp' || mode === 'log') && showInverse && invFn
                ? [
                    { fn: invFn, color: '#34d399', breaks: [] },
                    { fn: (x: number) => x, color: 'rgba(148,163,184,0.4)', dashed: true, breaks: [] },
                  ]
                : []),
            ]}
            markers={hole ? [{ x: hole.x, y: hole.y, kind: 'open', color: '#f59e0b', label: `L=${fmtNum(hole.y, 3)}` }] : []}
            guides={[
              ...(asymVert !== null ? [{ orientation: 'vertical' as const, value: asymVert, color: '#f43f5e', label: `Asym x=${asymVert}` }] : []),
              ...(asymHoriz !== null ? [{ orientation: 'horizontal' as const, value: asymHoriz, color: '#34d399', label: `y=${fmtNum(asymHoriz, 2)}` }] : []),
            ]}
            ariaLabel="Exponential, logarithmic, and inverse limit visualization"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            {(mode === 'exp' || mode === 'log') ? (
              <>
                <label className="block text-slate-300">
                  Base a = {fmtNum(base, 2)} (a &gt; 0, a ≠ 1)
                  <input type="range" min={0.25} max={4} step={0.25} value={base} onChange={(e) => setBase(Number(e.target.value))} className="w-full accent-cyan-400" />
                </label>
                <label className="inline-flex items-center gap-1.5 text-emerald-300 cursor-pointer">
                  <input type="checkbox" checked={showInverse} onChange={(e) => setShowInverse(e.target.checked)} className="accent-emerald-400" />
                  Show Inverse Reflection across y = x
                </label>
              </>
            ) : (
              <label className="block text-slate-300">
                Parameter a = {aCoef}
                <input type="range" min={1} max={4} step={1} value={aCoef} onChange={(e) => setACoef(Number(e.target.value))} className="w-full accent-amber-400" />
              </label>
            )}
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
            <div className="text-sm text-white">
              {title.includes('\\') ? <InlineMath math={title} /> : title}
            </div>
            <div className="text-slate-300 leading-relaxed">{infoText}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
