import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { FunctionGraphSVG } from '../../FunctionGraphSVG';
import { fmtNum, rationalLimitAtInfinity } from '../../limitsEngine';
import { InlineMath } from '../../MathView';

type AlgMode = 'direct' | 'factor' | 'rationalize' | 'fractions' | 'infinity' | 'denom_zero';

export const AlgebraicLimitSolverLab: React.FC = () => {
  const [mode, setMode] = useState<AlgMode>('factor');
  const [aParam, setAParam] = useState(2);
  const [infSign, setInfSign] = useState<1 | -1>(1);
  const [degCase, setDegCase] = useState<'less' | 'equal' | 'greater'>('equal');

  let exprFn: (x: number) => number | null = (x) => x * x + 3 * x - 1;
  let breaks: number[] = [];
  let holePt: { x: number; y: number } | null = null;
  let titleTex = '';
  let domainText = '';
  let subResult = '';
  let methodStep = '';
  let finalResult = '';
  let targetX = aParam;
  let centerY = 4;

  if (mode === 'direct') {
    exprFn = (x) => (x + 1) / (x + 3);
    breaks = [-3];
    targetX = 2;
    centerY = 0.6;
    titleTex = String.raw`\lim_{x \to 2} \frac{x + 1}{x + 3}`;
    domainText = 'x ≠ -3 (2 is inside domain)';
    subResult = '3 / 5 (determinate)';
    methodStep = 'Q(2) = 5 ≠ 0 ⇒ direct substitution applies cleanly.';
    finalResult = '3 / 5 = 0.6';
  } else if (mode === 'factor') {
    const a = aParam;
    exprFn = (x) => (Math.abs(x - a) < 1e-6 ? null : (x * x - a * a) / (x - a));
    breaks = [a];
    holePt = { x: a, y: 2 * a };
    targetX = a;
    centerY = 2 * a;
    titleTex = String.raw`\lim_{x \to ${a}} \frac{x^2 - ${a * a}}{x - ${a}}`;
    domainText = `ℝ \\ {${a}} (removable hole at x = ${a})`;
    subResult = '0 / 0 (indeterminate)';
    methodStep = `Factor (x - ${a})(x + ${a})/(x - ${a}) = x + ${a} for x ≠ ${a}.`;
    finalResult = fmtNum(2 * a, 2);
  } else if (mode === 'rationalize') {
    const a = Math.max(1, Math.abs(aParam));
    exprFn = (x) => (x < 0 || Math.abs(x - a) < 1e-6 ? null : (Math.sqrt(x) - Math.sqrt(a)) / (x - a));
    breaks = [a];
    holePt = { x: a, y: 1 / (2 * Math.sqrt(a)) };
    targetX = a;
    centerY = holePt.y;
    titleTex = String.raw`\lim_{x \to ${a}} \frac{\sqrt{x} - \sqrt{${a}}}{x - ${a}}`;
    domainText = `[0, ∞) \\ {${a}}`;
    subResult = '0 / 0 (indeterminate)';
    methodStep = `Multiply by conjugate (√x + √${a}) / (√x + √${a}) = 1 / (√x + √${a}).`;
    finalResult = `1 / (2√${a}) = ${fmtNum(holePt.y, 4)}`;
  } else if (mode === 'fractions') {
    exprFn = (x) => (Math.abs(x) < 1e-6 || Math.abs(x + 2) < 1e-6 ? null : (1 / (x + 2) - 0.5) / x);
    breaks = [-2, 0];
    holePt = { x: 0, y: -0.25 };
    targetX = 0;
    centerY = -0.25;
    titleTex = String.raw`\lim_{x \to 0} \frac{\frac{1}{x+2} - \frac{1}{2}}{x}`;
    domainText = 'ℝ \\ {-2, 0}';
    subResult = '0 / 0 (indeterminate)';
    methodStep = 'Common denominator: (-x / [2(x + 2)]) / x = -1 / [2(x + 2)].';
    finalResult = '-1/4 = -0.25';
  } else if (mode === 'infinity') {
    const num = degCase === 'less' ? [3, 1] : degCase === 'equal' ? [3, -1, 2] : [1, 0, 0, 1];
    const den = [2, 0, 5];
    const infRes = rationalLimitAtInfinity(num, den, infSign);
    exprFn = (x) => {
      const val = degCase === 'less' ? (3 * x + 1) / (2 * x * x + 5) : degCase === 'equal' ? (3 * x * x - x + 2) / (2 * x * x + 5) : (x * x * x + 1) / (2 * x * x + 5);
      return Number.isFinite(val) ? val : null;
    };
    targetX = 0;
    centerY = infRes.value ?? 0;
    titleTex = degCase === 'less' ? String.raw`\lim_{x\to ${infSign > 0 ? '+' : '-'}\infty} \frac{3x+1}{2x^2+5}` : degCase === 'equal' ? String.raw`\lim_{x\to ${infSign > 0 ? '+' : '-'}\infty} \frac{3x^2-x+2}{2x^2+5}` : String.raw`\lim_{x\to ${infSign > 0 ? '+' : '-'}\infty} \frac{x^3+1}{2x^2+5}`;
    domainText = 'ℝ';
    subResult = '∞ / ∞ (divide by highest denominator power x²)';
    methodStep = infRes.reason;
    finalResult = infRes.label;
  } else {
    exprFn = (x) => (Math.abs(x - 1) < 1e-5 ? null : 1 / (x - 1));
    breaks = [1];
    targetX = 1;
    centerY = 0;
    titleTex = String.raw`\lim_{x \to 1} \frac{1}{x - 1}`;
    domainText = 'ℝ \\ {1} (non-removable vertical asymptote)';
    subResult = '1 / 0 (non-zero / zero → vertical asymptote)';
    methodStep = 'LHL = -∞ while RHL = +∞ — no cancellation can bridge the gap.';
    finalResult = 'DNE (opposite infinite limits)';
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 04 · Algebraic Limit Solver &amp; Asymptote Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect domain exclusions, 0/0 cancellations, conjugate rationalization, and degree-based infinity limits.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setMode('factor'); setAParam(2); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'direct', label: 'Direct Sub' },
          { id: 'factor', label: 'Factorization (0/0)' },
          { id: 'rationalize', label: 'Rationalization' },
          { id: 'fractions', label: 'Combine Fractions' },
          { id: 'infinity', label: 'Rational at ±∞' },
          { id: 'denom_zero', label: 'Vertical Asymptote 1/(x-1)' },
        ] as { id: AlgMode; label: string }[]).map((m) => (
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
            initialHalfSpan={mode === 'infinity' ? 7 : 4}
            initialCenterX={targetX}
            initialCenterY={centerY}
            curves={[{ fn: exprFn, color: '#38bdf8', breaks }]}
            markers={holePt ? [{ x: holePt.x, y: holePt.y, kind: 'open', color: '#f59e0b', label: `Hole (${fmtNum(holePt.x, 1)}, ${fmtNum(holePt.y, 2)})` }] : []}
            guides={[
              ...(mode === 'denom_zero' ? [{ orientation: 'vertical' as const, value: 1, color: '#f43f5e', label: 'Asymptote x=1' }] : []),
              ...(mode === 'infinity' && degCase !== 'greater'
                ? [{ orientation: 'horizontal' as const, value: degCase === 'less' ? 0 : 1.5, color: '#34d399', label: `y = ${degCase === 'less' ? '0' : '3/2'}` }]
                : []),
            ]}
            ariaLabel="Algebraic limit transformation graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          {(mode === 'factor' || mode === 'rationalize') && (
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
              <label className="block text-slate-300">
                Parameter a = {mode === 'rationalize' ? Math.max(1, Math.abs(aParam)) : aParam}
                <input type="range" min={1} max={4} step={1} value={Math.max(1, aParam)} onChange={(e) => setAParam(Number(e.target.value))} className="w-full accent-cyan-400" />
              </label>
            </div>
          )}

          {mode === 'infinity' && (
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2">
              <div className="flex gap-1.5">
                {(['less', 'equal', 'greater'] as const).map((dc) => (
                  <button key={dc} type="button" onClick={() => setDegCase(dc)} className={`flex-1 py-1 rounded border ${degCase === dc ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}>
                    {dc === 'less' ? 'm < n' : dc === 'equal' ? 'm = n' : 'm > n'}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setInfSign(1)} className={`flex-1 py-1 rounded border ${infSign === 1 ? 'bg-amber-500/20 border-amber-400/40 text-amber-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}>x → +∞</button>
                <button type="button" onClick={() => setInfSign(-1)} className={`flex-1 py-1 rounded border ${infSign === -1 ? 'bg-amber-500/20 border-amber-400/40 text-amber-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}>x → -∞</button>
              </div>
            </div>
          )}

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
            <div className="text-sm text-white"><InlineMath math={titleTex} /></div>
            <div className="text-slate-300"><strong>Domain:</strong> {domainText}</div>
            <div className="text-amber-200"><strong>Substitution:</strong> {subResult}</div>
            <div className="text-slate-300"><strong>Step:</strong> {methodStep}</div>
            <div className="text-base font-mono font-bold text-emerald-300">Result: {finalResult}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
