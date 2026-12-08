import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { integrateExponentialBase } from '../../integEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type ExpFamily = 'exp_linear' | 'base_a' | 'ln_x' | 'ln_abs';

export const ExpLogIntegStudioLab: React.FC = () => {
  const [family, setFamily] = useState<ExpFamily>('base_a');
  const [baseA, setBaseA] = useState<number>(2);
  const [kCoeff, setKCoeff] = useState<number>(3);
  const [probeX, setProbeX] = useState<number>(1.2);

  const info = useMemo(() => {
    if (family === 'exp_linear') {
      const k = Math.abs(kCoeff) < 1e-6 ? 0 : kCoeff;
      return {
        tex:
          k === 0
            ? String.raw`\int e^0\,dx = x + C`
            : String.raw`\int e^{${fmtNum(k, 1)}x}\,dx = \frac{e^{${fmtNum(k, 1)}x}}{${fmtNum(k, 1)}} + C`,
        f: (x: number) => Math.exp(k * x),
        F: (x: number) => (k === 0 ? x : Math.exp(k * x) / k),
        breaks: [] as number[],
        note: k === 0 ? 'k = 0 reduces to integrating constant 1.' : `Dividing by k = ${fmtNum(k, 1)} reverses the Chain Rule factor.`,
      };
    }

    if (family === 'base_a') {
      const res = integrateExponentialBase(baseA);
      return {
        tex: String.raw`\int ${res.integrandTex}\,dx = ${res.antiderivativeTex}`,
        f: res.fn ?? (() => null),
        F: res.antiderivFn ?? (() => null),
        breaks: [] as number[],
        note: res.domainCondition,
      };
    }

    if (family === 'ln_x') {
      return {
        tex: String.raw`\int \ln x\,dx = x\ln x - x + C \quad (x > 0)`,
        f: (x: number) => (x > 1e-4 ? Math.log(x) : null),
        F: (x: number) => (x > 1e-4 ? x * Math.log(x) - x : null),
        breaks: [0],
        note: 'Differentiate: d/dx[x ln x - x] = (1·ln x + x·1/x) - 1 = ln x!',
      };
    }

    // ln|x|
    return {
      tex: String.raw`\int \ln|x|\,dx = x\ln|x| - x + C \quad (x \neq 0)`,
      f: (x: number) => (Math.abs(x) > 1e-4 ? Math.log(Math.abs(x)) : null),
      F: (x: number) => (Math.abs(x) > 1e-4 ? x * Math.log(Math.abs(x)) - x : null),
      breaks: [0],
      note: 'Defined on each connected interval (−∞, 0) and (0, ∞) separately.',
    };
  }, [family, baseA, kCoeff]);

  const safeX = (family === 'ln_x' && probeX <= 0.1) || (family === 'ln_abs' && Math.abs(probeX) < 0.15) ? 1.2 : probeX;
  const fx = info.f(safeX);
  const Fx = info.F(safeX);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 04
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Exponential and Logarithmic Integration Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setBaseA(2);
            setKCoeff(3);
            setProbeX(1.2);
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
            ['base_a', 'General aˣ (incl. a=1)'],
            ['exp_linear', 'Scaled e^(kx)'],
            ['ln_x', 'ln(x)'],
            ['ln_abs', 'ln|x|'],
          ] as [ExpFamily, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setFamily(k)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              family === k ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[
              { fn: info.F, color: '#38BDF8', breaks: info.breaks, width: 2.5 },
              { fn: info.f, color: '#A78BFA', breaks: info.breaks, width: 1.9, dashed: true },
            ]}
            markers={Fx !== null ? [{ x: safeX, y: Fx, kind: 'filled', color: '#FBBF24' }] : []}
            initialHalfSpan={3.8}
            initialCenterX={family === 'ln_x' ? 1.5 : 0}
            initialCenterY={0.8}
            viewKey={`${family}-${baseA}-${kCoeff}`}
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            <InlineMath math={info.tex} />
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5">
            {family === 'base_a' && (
              <div>
                <div className="flex justify-between"><span>Base a (&gt; 0)</span><span className="font-mono text-cyan-300">{fmtNum(baseA, 1)}</span></div>
                <input type="range" min={0.5} max={4} step={0.5} value={baseA} onChange={(e) => setBaseA(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
              </div>
            )}
            {family === 'exp_linear' && (
              <div>
                <div className="flex justify-between"><span>Coefficient k</span><span className="font-mono text-cyan-300">{fmtNum(kCoeff, 1)}</span></div>
                <input type="range" min={-2} max={4} step={0.5} value={kCoeff} onChange={(e) => setKCoeff(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
              </div>
            )}
            <div>
              <div className="flex justify-between"><span>Probe x</span><span className="font-mono text-amber-300">{fmtNum(safeX, 2)}</span></div>
              <input type="range" min={-2} max={2.5} step={0.1} value={safeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 text-emerald-100 space-y-1">
            <div>f({fmtNum(safeX, 2)}) = {fx !== null ? fmtNum(fx, 3) : '—'}, F({fmtNum(safeX, 2)}) = {Fx !== null ? fmtNum(Fx, 3) : '—'}</div>
            <div className="text-[11px] opacity-90">{info.note}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
