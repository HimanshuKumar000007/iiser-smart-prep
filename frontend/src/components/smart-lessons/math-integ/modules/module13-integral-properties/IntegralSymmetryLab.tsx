import React, { useMemo, useState } from 'react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { evaluateSafeDefiniteIntegral } from '../../integEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type PropMode = 'reversal' | 'even' | 'odd' | 'odd_pole_trap' | 'reflection' | 'bounds';

export const IntegralSymmetryLab: React.FC = () => {
  const [mode, setMode] = useState<PropMode>('even');
  const [symA, setSymA] = useState<number>(1.5);

  const info = useMemo(() => {
    if (mode === 'reversal') {
      const fwd = (symA * symA) / 2;
      return {
        tex: String.raw`\int_0^{${fmtNum(symA, 1)}} x\,dx = ${fmtNum(fwd, 3)}, \qquad \int_{${fmtNum(symA, 1)}}^0 x\,dx = -${fmtNum(fwd, 3)}`,
        f: (x: number) => x,
        xStart: 0,
        xEnd: symA,
        breaks: [] as number[],
        note: 'Swapping limits a ↔ b flips the sign of dx, negating the definite integral.',
      };
    }
    if (mode === 'even') {
      const full = (2 * symA ** 3) / 3;
      return {
        tex: String.raw`\int_{-a}^{a} x^2\,dx = 2\int_0^a x^2\,dx = \frac{2a^3}{3} = ${fmtNum(full, 4)}`,
        f: (x: number) => x * x,
        xStart: -symA,
        xEnd: symA,
        breaks: [],
        note: 'Even symmetry f(-x) = f(x) doubles the half-interval [0, a].',
      };
    }
    if (mode === 'odd') {
      return {
        tex: String.raw`\int_{-a}^{a} x^3\,dx = 0 \quad (\text{exact cancellation})`,
        f: (x: number) => x ** 3,
        xStart: -symA,
        xEnd: symA,
        breaks: [],
        note: 'Negative accumulation on [-a, 0] cancels positive accumulation on [0, a] when f is continuous/integrable.',
      };
    }
    if (mode === 'odd_pole_trap') {
      const check = evaluateSafeDefiniteIntegral((x) => (Math.abs(x) < 1e-4 ? null : 1 / x), -1, 1, [0]);
      return {
        tex: String.raw`\int_{-1}^{1} \frac{1}{x}\,dx \neq 0 \quad (\text{DOES NOT EXIST!})`,
        f: (x: number) => (Math.abs(x) < 1e-4 ? null : 1 / x),
        xStart: -1,
        xEnd: 1,
        breaks: [0],
        note: check.note,
      };
    }
    if (mode === 'reflection') {
      const halfPi = Math.PI / 2;
      return {
        tex: String.raw`I = \int_0^{\pi/2}\sin^2 x\,dx = \int_0^{\pi/2}\cos^2 x\,dx \implies 2I = \int_0^{\pi/2}1\,dx \implies I = \frac{\pi}{4}`,
        f: (x: number) => Math.sin(x) ** 2,
        xStart: 0,
        xEnd: halfPi,
        breaks: [],
        note: 'King\'s reflection x → π/2 − x averages sin²x + cos²x = 1 directly!',
      };
    }
    // bounds & average value on [0, a] for 1 + 0.5 cos(x)
    const fn = (x: number) => 1.5 + 0.6 * Math.cos(x);
    const res = evaluateSafeDefiniteIntegral(fn, 0, symA);
    const avg = (res.value ?? 0) / Math.max(0.1, symA);
    return {
      tex: String.raw`m(b-a) \le \int_0^a f(x)\,dx \le M(b-a), \qquad f_{\mathrm{avg}} = \frac{1}{a}\int_0^a f(x)\,dx \approx ${fmtNum(avg, 3)}`,
      f: fn,
      xStart: 0,
      xEnd: symA,
      breaks: [],
      note: 'Mean value height f_avg constructs an equal-area rectangle over [a, b].',
    };
  }, [mode, symA]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 13
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Definite Integral Symmetry and Properties Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['even', 'Even Symmetry'],
            ['odd', 'Odd Cancellation'],
            ['odd_pole_trap', 'Singular Pole Trap 1/x'],
            ['reflection', 'King Reflection [0, π/2]'],
            ['reversal', 'Reversed Limits'],
            ['bounds', 'Bounds & Avg Value'],
          ] as [PropMode, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              mode === k ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[{ fn: info.f, color: '#38BDF8', breaks: info.breaks, width: 2.6 }]}
            fillRegions={
              mode !== 'odd_pole_trap'
                ? [{ fnTop: info.f, fnBottom: () => 0, xStart: info.xStart, xEnd: info.xEnd }]
                : []
            }
            initialHalfSpan={3.2}
            initialCenterX={mode === 'reflection' ? 0.8 : 0}
            viewKey={mode}
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            <InlineMath math={info.tex} />
          </div>

          {mode !== 'odd_pole_trap' && mode !== 'reflection' && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
              <div className="flex justify-between"><span>Bound a =</span><span className="font-mono text-amber-300">{fmtNum(symA, 1)}</span></div>
              <input type="range" min={0.5} max={2.5} step={0.25} value={symA} onChange={(e) => setSymA(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            </div>
          )}

          <div
            className={`rounded-xl border p-4 leading-relaxed ${
              mode === 'odd_pole_trap'
                ? 'bg-rose-500/10 border-rose-400/30 text-rose-100'
                : 'bg-emerald-500/10 border-emerald-400/25 text-emerald-100'
            }`}
          >
            {info.note}
          </div>
        </div>
      </div>
    </div>
  );
};
