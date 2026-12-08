import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';

interface PairPreset {
  id: string;
  label: string;
  uTex: string;
  vTex: string;
  u: (x: number) => number;
  du: (x: number) => number;
  v: (x: number) => number;
  dv: (x: number) => number;
}

const PAIRS: PairPreset[] = [
  {
    id: 'x2_sin',
    label: 'u = x², v = sin(x)',
    uTex: 'x²',
    vTex: 'sin(x)',
    u: (x) => x * x,
    du: (x) => 2 * x,
    v: (x) => Math.sin(x),
    dv: (x) => Math.cos(x),
  },
  {
    id: 'lin_lin',
    label: 'u = x + 1, v = x − 1',
    uTex: 'x + 1',
    vTex: 'x − 1',
    u: (x) => x + 1,
    du: () => 1,
    v: (x) => x - 1,
    dv: () => 1,
  },
  {
    id: 'exp_x',
    label: 'u = eˣ, v = x',
    uTex: 'eˣ',
    vTex: 'x',
    u: (x) => Math.exp(x),
    du: (x) => Math.exp(x),
    v: (x) => x,
    dv: () => 1,
  },
];

export const ProductQuotientStudioLab: React.FC = () => {
  const [mode, setMode] = useState<'product' | 'quotient'>('product');
  const [pairId, setPairId] = useState<string>('x2_sin');
  const [probeX, setProbeX] = useState<number>(1.2);
  const [dxStep, setDxStep] = useState<number>(0.25);

  const pair = PAIRS.find((p) => p.id === pairId) ?? PAIRS[0];

  const metrics = useMemo(() => {
    const u0 = pair.u(probeX);
    const v0 = pair.v(probeX);
    const du0 = pair.du(probeX);
    const dv0 = pair.dv(probeX);

    const duNum = pair.u(probeX + dxStep) - u0;
    const dvNum = pair.v(probeX + dxStep) - v0;

    const prodTrue = du0 * v0 + u0 * dv0;
    const prodWrong = du0 * dv0;

    const vZero = Math.abs(v0) < 1e-4;
    const quotTrue = vZero ? null : (du0 * v0 - u0 * dv0) / (v0 * v0);
    const quotWrong = Math.abs(dv0) < 1e-4 ? null : du0 / dv0;

    return { u0, v0, du0, dv0, duNum, dvNum, prodTrue, prodWrong, quotTrue, quotWrong, vZero };
  }, [pair, probeX, dxStep]);

  const combinedFn = useMemo(
    () =>
      mode === 'product'
        ? (x: number) => pair.u(x) * pair.v(x)
        : (x: number) => {
            const vx = pair.v(x);
            return Math.abs(vx) < 1e-4 ? null : pair.u(x) / vx;
          },
    [mode, pair]
  );

  const combinedDerivFn = useMemo(
    () =>
      mode === 'product'
        ? (x: number) => pair.du(x) * pair.v(x) + pair.u(x) * pair.dv(x)
        : (x: number) => {
            const vx = pair.v(x);
            return Math.abs(vx) < 1e-4 ? null : (pair.du(x) * vx - pair.u(x) * pair.dv(x)) / (vx * vx);
          },
    [mode, pair]
  );

  const curY = combinedFn(probeX);
  const curSlope = mode === 'product' ? metrics.prodTrue : metrics.quotTrue;

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 04
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Product and Quotient Rule Studio
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('product')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              mode === 'product' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            Product (u·v)&apos;
          </button>
          <button
            type="button"
            onClick={() => setMode('quotient')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              mode === 'quotient' ? 'bg-amber-500 text-black border-amber-400' : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            Quotient (u/v)&apos;
          </button>
          <button
            type="button"
            onClick={() => {
              setProbeX(1.2);
              setDxStep(0.25);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {PAIRS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPairId(p.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              pairId === p.id
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-semibold'
                : 'bg-[#0C1429] border-white/10 text-slate-300 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <DiffGraphSVG
            curves={[
              { fn: combinedFn, color: '#38BDF8', breaks: pairId === 'lin_lin' ? [1] : pairId === 'exp_x' ? [0] : [0, Math.PI, -Math.PI], width: 2.5 },
              { fn: combinedDerivFn, color: '#34D399', breaks: pairId === 'lin_lin' ? [1] : pairId === 'exp_x' ? [0] : [0, Math.PI, -Math.PI], width: 2, dashed: true },
            ]}
            segments={
              curY !== null && curSlope !== null
                ? [
                    {
                      x1: probeX - 1.4,
                      y1: curY - 1.4 * curSlope,
                      x2: probeX + 1.4,
                      y2: curY + 1.4 * curSlope,
                      color: '#FBBF24',
                      width: 2.1,
                    },
                  ]
                : []
            }
            markers={curY !== null ? [{ x: probeX, y: curY, kind: 'filled', color: '#FBBF24' }] : []}
            initialHalfSpan={3.8}
            initialCenterX={0.5}
            initialCenterY={0.5}
            viewKey={`${mode}-${pairId}`}
            ariaLabel="Product or quotient function and derivative graph"
          />

          {mode === 'product' && (
            <div className="rounded-xl bg-[#0B1225] border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-cyan-300">Geometrical Expanding Rectangle Proof (u × v)</span>
                <span className="font-mono text-amber-300">Δx = {fmtNum(dxStep, 2)}</span>
              </div>
              <svg viewBox="0 0 320 120" className="w-full h-auto rounded-lg bg-[#050814] border border-white/10">
                <rect x={25} y={32} width={150} height={70} fill="#38BDF8" fillOpacity={0.22} stroke="#38BDF8" strokeWidth={1.5} />
                <rect x={175} y={32} width={38} height={70} fill="#34D399" fillOpacity={0.26} stroke="#34D399" strokeWidth={1.3} />
                <rect x={25} y={14} width={150} height={18} fill="#A78BFA" fillOpacity={0.26} stroke="#A78BFA" strokeWidth={1.3} />
                <rect x={175} y={14} width={38} height={18} fill="#F43F5E" fillOpacity={0.4} stroke="#F43F5E" strokeWidth={1.2} />
                <text x={100} y={71} textAnchor="middle" fill="#e2e8f0" fontSize={11} fontFamily="monospace">u · v</text>
                <text x={194} y={71} textAnchor="middle" fill="#6ee7b7" fontSize={9.5} fontFamily="monospace">v·Δu</text>
                <text x={100} y={26} textAnchor="middle" fill="#ddd6fe" fontSize={9.5} fontFamily="monospace">u·Δv</text>
                <text x={258} y={26} fill="#fda4af" fontSize={9.5} fontFamily="monospace">Δu·Δv → 0</text>
                <text x={225} y={62} fill="#cbd5e1" fontSize={9} fontFamily="monospace">
                  (Δu·Δv)/Δx
                </text>
                <text x={225} y={76} fill="#cbd5e1" fontSize={9} fontFamily="monospace">
                  ≈ {fmtNum((metrics.duNum * metrics.dvNum) / dxStep, 3)}
                </text>
              </svg>
              <input
                type="range"
                min={0.05}
                max={0.8}
                step={0.05}
                value={dxStep}
                onChange={(e) => setDxStep(parseFloat(e.target.value))}
                className="w-full accent-rose-400"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Probe x =</span>
              <span className="font-mono font-bold text-cyan-300">{fmtNum(probeX, 2)}</span>
            </div>
            <input
              type="range"
              min={-2}
              max={2.5}
              step={0.1}
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="w-full accent-cyan-400"
            />
            <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
              <div className="rounded-lg bg-white/[0.03] p-2">
                u = {fmtNum(metrics.u0, 3)}, u&apos; = {fmtNum(metrics.du0, 3)}
              </div>
              <div className="rounded-lg bg-white/[0.03] p-2">
                v = {fmtNum(metrics.v0, 3)}, v&apos; = {fmtNum(metrics.dv0, 3)}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1 text-emerald-100">
            <div className="font-bold uppercase tracking-wider text-emerald-300">
              {mode === 'product' ? "Correct Rule: u'v + uv'" : "Correct Rule: (u'v − uv') / v²"}
            </div>
            <div className="text-base font-mono font-bold text-white">
              {mode === 'product'
                ? fmtNum(metrics.prodTrue, 4)
                : metrics.quotTrue !== null
                ? fmtNum(metrics.quotTrue, 4)
                : 'Undefined (v(x) = 0 excluded from domain)'}
            </div>
          </div>

          <div className="rounded-xl bg-rose-500/10 border border-rose-400/25 p-4 space-y-1 text-rose-100">
            <div className="font-bold uppercase tracking-wider text-rose-300">
              Common Mistake: {mode === 'product' ? "u' · v'" : "u' / v'"}
            </div>
            <div className="text-base font-mono font-bold">
              {mode === 'product'
                ? `${fmtNum(metrics.prodWrong, 4)} ≠ ${fmtNum(metrics.prodTrue, 4)}`
                : metrics.quotWrong !== null
                ? `${fmtNum(metrics.quotWrong, 4)} ≠ ${metrics.quotTrue !== null ? fmtNum(metrics.quotTrue, 4) : 'undefined'}`
                : 'Undefined'}
            </div>
            <p className="text-[11px] opacity-85">
              Never differentiate numerator and denominator or factors separately!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
