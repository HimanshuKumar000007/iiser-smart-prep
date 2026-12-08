import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { integratePowerTerm, verifyAntiderivativeSymbolic } from '../../integEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

const EXP_PRESETS = [
  { label: 'x²', n: 2 },
  { label: 'x⁴', n: 4 },
  { label: '√x = x^(1/2)', n: 0.5 },
  { label: '1/x² = x⁻²', n: -2 },
  { label: '1/x = x⁻¹ [Special]', n: -1 },
  { label: 'Constant (n=0)', n: 0 },
];

export const AlgebraicIntegStudioLab: React.FC = () => {
  const [nExp, setNExp] = useState<number>(2);
  const [probeX, setProbeX] = useState<number>(1.5);
  const [showVerify, setShowVerify] = useState<boolean>(true);

  const res = useMemo(() => integratePowerTerm(nExp), [nExp]);
  const verify = useMemo(() => {
    if (!res.antiderivativeAst || !res.fn) return null;
    const pts = nExp < 0 || !Number.isInteger(nExp) ? [0.5, 1.5, 2.5] : [-1.5, 0.5, 1.5];
    return verifyAntiderivativeSymbolic(res.antiderivativeAst, res.fn, pts);
  }, [res, nExp]);

  const safeX = (nExp < 0 && Math.abs(probeX) < 0.2) || (!Number.isInteger(nExp) && probeX <= 0.1) ? 1.5 : probeX;
  const fx = res.fn ? res.fn(safeX) : null;
  const Fx = res.antiderivFn ? res.antiderivFn(safeX) : null;

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 02
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Algebraic Integration and Power Rule Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setNExp(2);
            setProbeX(1.5);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {EXP_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setNExp(p.n)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              Math.abs(nExp - p.n) < 1e-6 ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[
              ...(res.fn ? [{ fn: res.fn, color: '#A78BFA', breaks: nExp < 0 || !Number.isInteger(nExp) ? [0] : [], width: 2, dashed: true }] : []),
              ...(res.antiderivFn ? [{ fn: res.antiderivFn, color: '#38BDF8', breaks: nExp < 0 || !Number.isInteger(nExp) ? [0] : [], width: 2.6 }] : []),
            ]}
            markers={Fx !== null ? [{ x: safeX, y: Fx, kind: 'filled', color: '#FBBF24' }] : []}
            initialHalfSpan={3.8}
            initialCenterX={nExp < 0 || !Number.isInteger(nExp) ? 1.5 : 0}
            initialCenterY={0.5}
            viewKey={String(nExp)}
          />
          <div className="flex gap-4 text-[11px] text-slate-400 mt-2">
            <span className="text-cyan-300">■ Antiderivative F(x)</span>
            <span className="text-violet-300">- - Integrand f(x)</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2 text-white overflow-x-auto">
            <InlineMath math={String.raw`\int ${res.integrandTex}\,dx = ${res.antiderivativeTex}`} />
            <div className="text-amber-300 text-[11px] pt-1">{res.domainCondition}</div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Probe x =</span>
              <span className="font-mono font-bold text-amber-300">{fmtNum(safeX, 2)}</span>
            </div>
            <input type="range" min={-2.5} max={3.0} step={0.1} value={safeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            <div className="text-slate-300 font-mono">
              f({fmtNum(safeX, 2)}) = {fx !== null ? fmtNum(fx, 3) : '—'}, F({fmtNum(safeX, 2)}) = {Fx !== null ? fmtNum(Fx, 3) : '—'}
            </div>
            <label className="inline-flex items-center gap-1.5 cursor-pointer pt-1">
              <input type="checkbox" checked={showVerify} onChange={(e) => setShowVerify(e.target.checked)} />
              Differentiate to verify
            </label>
          </div>

          {showVerify && verify && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1 text-emerald-100">
              <div className="font-bold uppercase tracking-wider text-emerald-300">
                {verify.verified ? 'Symbolic Derivative Check Verified' : 'Domain Notice'}
              </div>
              {res.steps.map((s, idx) => (
                <div key={idx} className="text-[11px]">• {s}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
