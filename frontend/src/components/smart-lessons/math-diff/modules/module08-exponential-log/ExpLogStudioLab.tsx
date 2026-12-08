import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type FnChoice = 'exp_e' | 'exp_a' | 'ln_x' | 'log_a' | 'ln_abs' | 'power_vs_exp';

export const ExpLogStudioLab: React.FC = () => {
  const [choice, setChoice] = useState<FnChoice>('exp_a');
  const [baseA, setBaseA] = useState<number>(2);
  const [probeX, setProbeX] = useState<number>(1.0);
  const [showDeriv, setShowDeriv] = useState<boolean>(true);
  const [showInverseLine, setShowInverseLine] = useState<boolean>(false);

  const safeBase = baseA === 1 ? 1.5 : Math.max(0.25, baseA);

  const computed = useMemo(() => {
    const lnA = Math.log(safeBase);
    if (choice === 'exp_e') {
      const y = Math.exp(probeX);
      return {
        tex: String.raw`f(x) = e^x,\quad f'(x) = e^x`,
        fn: (x: number) => Math.exp(x),
        df: (x: number) => Math.exp(x),
        breaks: [] as number[],
        fx: y,
        dfx: y,
        note: 'Unique normalized exponential whose value equals its slope at every real x.',
      };
    }
    if (choice === 'exp_a') {
      const fn = (x: number) => Math.pow(safeBase, x);
      const df = (x: number) => Math.pow(safeBase, x) * lnA;
      return {
        tex: String.raw`f(x) = ${fmtNum(safeBase, 2)}^x,\quad f'(x) = ${fmtNum(safeBase, 2)}^x\ln(${fmtNum(safeBase, 2)})`,
        fn,
        df,
        breaks: [],
        fx: fn(probeX),
        dfx: df(probeX),
        note: safeBase > 1 ? 'Base > 1 ⇒ ln(a) > 0 ⇒ strictly increasing.' : '0 < base < 1 ⇒ ln(a) < 0 ⇒ strictly decreasing.',
      };
    }
    if (choice === 'ln_x') {
      const fn = (x: number) => (x > 1e-4 ? Math.log(x) : null);
      const df = (x: number) => (x > 1e-4 ? 1 / x : null);
      return {
        tex: String.raw`f(x) = \ln x,\quad f'(x) = \frac{1}{x}\;(x>0)`,
        fn,
        df,
        breaks: [0],
        fx: fn(probeX),
        dfx: df(probeX),
        note: probeX <= 0 ? 'x ≤ 0 is strictly outside the domain of ln(x).' : `Tangent slope at x=${fmtNum(probeX, 2)} is 1/x = ${fmtNum(1 / probeX, 4)}.`,
      };
    }
    if (choice === 'log_a') {
      const fn = (x: number) => (x > 1e-4 ? Math.log(x) / lnA : null);
      const df = (x: number) => (x > 1e-4 ? 1 / (x * lnA) : null);
      return {
        tex: String.raw`f(x) = \log_{${fmtNum(safeBase, 2)}} x,\quad f'(x) = \frac{1}{x\ln(${fmtNum(safeBase, 2)})}`,
        fn,
        df,
        breaks: [0],
        fx: fn(probeX),
        dfx: df(probeX),
        note: probeX <= 0 ? 'Domain requires x > 0.' : 'Change of base scales (ln x)\' = 1/x by 1/ln(a).',
      };
    }
    if (choice === 'ln_abs') {
      const fn = (x: number) => (Math.abs(x) > 1e-4 ? Math.log(Math.abs(x)) : null);
      const df = (x: number) => (Math.abs(x) > 1e-4 ? 1 / x : null);
      return {
        tex: String.raw`f(x) = \ln|x|,\quad f'(x) = \frac{1}{x}\;(x\neq 0)`,
        fn,
        df,
        breaks: [0],
        fx: fn(probeX),
        dfx: df(probeX),
        note: Math.abs(probeX) < 1e-4 ? 'x = 0 excluded from domain.' : 'Defined on both x < 0 and x > 0; at x = -2, slope is -1/2!',
      };
    }
    // power_vs_exp: compare a^x vs x^a
    const aExp = 3;
    const fn = (x: number) => Math.pow(aExp, x);
    const df = (x: number) => Math.pow(x, aExp); // plot x^3 alongside 3^x for comparison!
    return {
      tex: String.raw`\text{Compare: } (3^x)' = 3^x\ln 3 \;\text{ vs }\; (x^3)' = 3x^2`,
      fn,
      df,
      breaks: [],
      fx: Math.pow(3, probeX),
      dfx: Math.pow(3, probeX) * Math.log(3),
      note: `At x=${fmtNum(probeX, 2)}: (3^x)' = ${fmtNum(Math.pow(3, probeX) * Math.log(3), 3)}, while (x³)' = ${fmtNum(3 * probeX * probeX, 3)}.`,
    };
  }, [choice, safeBase, probeX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 08
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Exponential and Logarithmic Derivative Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setBaseA(2);
            setProbeX(1.0);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['exp_e', 'eˣ'],
            ['exp_a', 'aˣ'],
            ['ln_x', 'ln(x)'],
            ['log_a', 'logₐ(x)'],
            ['ln_abs', 'ln|x|'],
            ['power_vs_exp', '3ˣ vs x³'],
          ] as [FnChoice, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setChoice(k);
              setProbeX(k === 'ln_abs' ? -2 : 1.0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              choice === k ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={[
              { fn: computed.fn, color: '#38BDF8', breaks: computed.breaks, width: 2.5 },
              ...(showDeriv
                ? [{ fn: computed.df, color: '#34D399', breaks: computed.breaks, width: 2, dashed: true }]
                : []),
              ...(showInverseLine
                ? [
                    { fn: (x: number) => x, color: '#64748B', width: 1.2, dashed: true },
                    { fn: (x: number) => (x > 1e-4 ? Math.log(x) : null), color: '#A78BFA', breaks: [0], width: 1.6 },
                  ]
                : []),
            ]}
            segments={
              computed.fx !== null && computed.dfx !== null && choice !== 'power_vs_exp'
                ? [
                    {
                      x1: probeX - 1.2,
                      y1: computed.fx - 1.2 * computed.dfx,
                      x2: probeX + 1.2,
                      y2: computed.fx + 1.2 * computed.dfx,
                      color: '#FBBF24',
                      width: 2,
                    },
                  ]
                : []
            }
            markers={computed.fx !== null ? [{ x: probeX, y: computed.fx, kind: 'filled', color: '#FBBF24' }] : []}
            initialHalfSpan={4.0}
            initialCenterX={choice === 'ln_abs' ? 0 : 1}
            initialCenterY={1}
            viewKey={choice}
            ariaLabel="Exponential and logarithmic derivative graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            <InlineMath math={computed.tex} />
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
            {(choice === 'exp_a' || choice === 'log_a') && (
              <div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Base a (a &gt; 0, a ≠ 1)</span>
                  <span className="font-mono font-bold text-cyan-300">{fmtNum(safeBase, 2)}</span>
                </div>
                <input type="range" min={0.3} max={4.0} step={0.1} value={baseA} onChange={(e) => setBaseA(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
              </div>
            )}

            <div>
              <div className="flex justify-between">
                <span className="text-slate-300">Probe x =</span>
                <span className="font-mono font-bold text-amber-300">{fmtNum(probeX, 2)}</span>
              </div>
              <input type="range" min={-3} max={3} step={0.1} value={probeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            </div>

            <div className="flex flex-wrap gap-3">
              <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showDeriv} onChange={(e) => setShowDeriv(e.target.checked)} className="accent-emerald-400" />{choice === 'power_vs_exp' ? 'Show x³ curve' : "Show f'(x)"}</label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showInverseLine} onChange={(e) => setShowInverseLine(e.target.checked)} className="accent-violet-400" />Inverse eˣ ↔ ln x</label>
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 text-cyan-100 leading-relaxed space-y-1">
            <div><strong>f(x) = </strong>{computed.fx !== null ? fmtNum(computed.fx, 4) : 'Outside domain'}</div>
            <div><strong>f&apos;(x) = </strong>{computed.dfx !== null ? fmtNum(computed.dfx, 4) : 'Undefined'}</div>
            <div className="text-[11px] opacity-90 pt-1">{computed.note}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
