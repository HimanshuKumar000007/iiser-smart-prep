import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

type FTCPreset = 'parabola' | 'sine' | 'gauss';

interface LeibnizCase {
  id: string;
  label: string;
  integralLatex: string;
  uLatex: string;
  vLatex: string;
  formulaLatex: string;
  evalAt: (x: number) => { val: number; ux: number; vx: number; up: number; vp: number };
}

const LEIBNIZ_CASES: LeibnizCase[] = [
  {
    id: '0_x2',
    label: '∫₀^(x²) cos t dt',
    integralLatex: String.raw`\frac{d}{dx}\int_0^{x^2} \cos t\,dt`,
    uLatex: '0',
    vLatex: 'x^2',
    formulaLatex: String.raw`\cos(x^2)\cdot(2x) - \cos(0)\cdot 0 = 2x\cos(x^2)`,
    evalAt: (x) => ({ val: 2 * x * Math.cos(x * x), ux: 0, vx: x * x, up: 0, vp: 2 * x }),
  },
  {
    id: 'x_2x',
    label: '∫ₓ^(2x) (1 + t²) dt',
    integralLatex: String.raw`\frac{d}{dx}\int_x^{2x} (1 + t^2)\,dt`,
    uLatex: 'x',
    vLatex: '2x',
    formulaLatex: String.raw`(1 + 4x^2)\cdot 2 - (1 + x^2)\cdot 1 = 1 + 7x^2`,
    evalAt: (x) => ({ val: 1 + 7 * x * x, ux: x, vx: 2 * x, up: 1, vp: 2 }),
  },
  {
    id: 'sin_cos',
    label: '∫_(sin x)^(cos x) e^t dt',
    integralLatex: String.raw`\frac{d}{dx}\int_{\sin x}^{\cos x} e^t\,dt`,
    uLatex: String.raw`\sin x`,
    vLatex: String.raw`\cos x`,
    formulaLatex: String.raw`e^{\cos x}(-\sin x) - e^{\sin x}(\cos x)`,
    evalAt: (x) => ({
      val: -Math.sin(x) * Math.exp(Math.cos(x)) - Math.cos(x) * Math.exp(Math.sin(x)),
      ux: Math.sin(x),
      vx: Math.cos(x),
      up: Math.cos(x),
      vp: -Math.sin(x),
    }),
  },
];

export const FTCAccumulationLab: React.FC = () => {
  const [preset, setPreset] = useState<FTCPreset>('sine');
  const [upperX, setUpperX] = useState<number>(1.8);
  const [leibnizId, setLeibnizId] = useState<string>('0_x2');

  const spec = useMemo(() => {
    if (preset === 'parabola') {
      return {
        fLatex: String.raw`f(t) = t^2 - 1`,
        ALatex: String.raw`A(x) = \int_0^x (t^2 - 1)\,dt = \frac{x^3}{3} - x`,
        f: (t: number) => t * t - 1,
        A: (x: number) => (x * x * x) / 3 - x,
        a: 0,
        xRange: [-2.2, 2.6] as [number, number],
      };
    }
    if (preset === 'gauss') {
      return {
        fLatex: String.raw`f(t) = e^{-t^2/2}`,
        ALatex: String.raw`A(x) = \int_0^x e^{-t^2/2}\,dt \quad (\text{non-elementary, yet } A'(x) = e^{-x^2/2}!)`,
        f: (t: number) => Math.exp((-t * t) / 2),
        A: (x: number) => {
          const steps = 60;
          const h = x / steps;
          let s = 0;
          for (let i = 0; i < steps; i++) {
            const t0 = i * h;
            const t1 = (i + 1) * h;
            const tm = (t0 + t1) / 2;
            s += (h / 6) * (Math.exp((-t0 * t0) / 2) + 4 * Math.exp((-tm * tm) / 2) + Math.exp((-t1 * t1) / 2));
          }
          return s;
        },
        a: 0,
        xRange: [-2.4, 2.6] as [number, number],
      };
    }
    return {
      fLatex: String.raw`f(t) = \sin t`,
      ALatex: String.raw`A(x) = \int_0^x \sin t\,dt = 1 - \cos x`,
      f: (t: number) => Math.sin(t),
      A: (x: number) => 1 - Math.cos(x),
      a: 0,
      xRange: [-1.2, 4.4] as [number, number],
    };
  }, [preset]);

  const [xMin, xMax] = spec.xRange;
  const clampedX = Math.min(xMax - 0.1, Math.max(xMin + 0.1, upperX));
  const fAtX = spec.f(clampedX);
  const AAtX = spec.A(clampedX);

  const lCase = LEIBNIZ_CASES.find((c) => c.id === leibnizId) ?? LEIBNIZ_CASES[0];
  const lEval = lCase.evalAt(clampedX);

  // Dual synchronized SVG (Top: f(t), Bottom: A(x))
  const W = 460;
  const H = 250;
  const padL = 40;
  const padR = 18;
  const pw = W - padL - padR;
  const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * pw;

  // Top panel: y in [18..112], yVal in [-1.6, 2.2]
  const syTop = (y: number) => 112 - ((y - -1.6) / 3.8) * 94;
  // Bottom panel: y in [140..236], AVal in [-1.8, 3.0]
  const syBot = (y: number) => 236 - ((y - -1.8) / 4.8) * 96;

  const buildPath = (fn: (x: number) => number, mapY: (y: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const x = xMin + (i / 90) * (xMax - xMin);
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${mapY(fn(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  // Shaded accumulation polygon from a=0 to clampedX
  const shadeQuads = (() => {
    const quads: { pts: string; pos: boolean }[] = [];
    const steps = 40;
    const lo = Math.min(0, clampedX);
    const hi = Math.max(0, clampedX);
    if (hi - lo < 1e-4) return quads;
    for (let i = 0; i < steps; i++) {
      const t0 = lo + (i / steps) * (hi - lo);
      const t1 = lo + ((i + 1) / steps) * (hi - lo);
      const y0 = spec.f(t0);
      const y1 = spec.f(t1);
      const pos = ((y0 + y1) / 2) * (clampedX >= 0 ? 1 : -1) >= 0;
      const pts = `${sx(t0).toFixed(1)},${syTop(0).toFixed(1)} ${sx(t0).toFixed(1)},${syTop(y0).toFixed(1)} ${sx(t1).toFixed(1)},${syTop(y1).toFixed(1)} ${sx(t1).toFixed(1)},${syTop(0).toFixed(1)}`;
      quads.push({ pts, pos });
    }
    return quads;
  })();

  // Tangent line segment at (clampedX, A(clampedX)) with slope f(clampedX)
  const dxTan = 0.45;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 11 Lab · Fundamental Theorem &amp; Leibniz Rule
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Accumulation A(x) = ∫₀ˣ f(t)dt Synchronized with Derivative Slope A′(x) = f(x)
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {([
            { id: 'sine', label: 'sin t' },
            { id: 'parabola', label: 't² − 1' },
            { id: 'gauss', label: 'e^(−t²/2) (FTC I!)' },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setPreset(t.id);
                setUpperX(1.5);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer transition ${
                preset === t.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="FTC accumulation and derivative slope">
            {/* Top Graph f(t) */}
            <line x1={padL} y1={syTop(0)} x2={padL + pw} y2={syTop(0)} stroke="#334155" strokeWidth={1} />
            <line x1={sx(0)} y1={14} x2={sx(0)} y2={114} stroke="#334155" strokeWidth={1} />
            {shadeQuads.map((q, i) => (
              <polygon key={i} points={q.pts} fill={q.pos ? '#34d399' : '#f43f5e'} fillOpacity={0.28} />
            ))}
            <path d={buildPath(spec.f, syTop)} fill="none" stroke="#22d3ee" strokeWidth={2.2} />
            <circle cx={sx(clampedX)} cy={syTop(fAtX)} r={4} fill="#22d3ee" />
            <text x={padL + 4} y={24} fill="#22d3ee" fontSize={9.5}>
              Integrand Height f({clampedX.toFixed(2)}) = {fAtX.toFixed(3)}
            </text>

            {/* Divider */}
            <line x1={padL} y1={126} x2={padL + pw} y2={126} stroke="#1e293b" strokeWidth={1} />

            {/* Bottom Graph A(x) */}
            <line x1={padL} y1={syBot(0)} x2={padL + pw} y2={syBot(0)} stroke="#334155" strokeWidth={1} />
            <line x1={sx(0)} y1={134} x2={sx(0)} y2={238} stroke="#334155" strokeWidth={1} />
            <path d={buildPath(spec.A, syBot)} fill="none" stroke="#f59e0b" strokeWidth={2.2} />
            {/* Tangent line to A(x) with exact slope f(x) */}
            <line
              x1={sx(clampedX - dxTan)}
              y1={syBot(AAtX - fAtX * dxTan)}
              x2={sx(clampedX + dxTan)}
              y2={syBot(AAtX + fAtX * dxTan)}
              stroke="#34d399"
              strokeWidth={2.2}
            />
            <circle cx={sx(clampedX)} cy={syBot(AAtX)} r={4.5} fill="#f59e0b" />
            {/* Shared vertical marker */}
            <line x1={sx(clampedX)} y1={14} x2={sx(clampedX)} y2={238} stroke="#a78bfa" strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL + 4} y={145} fill="#f59e0b" fontSize={9.5}>
              A({clampedX.toFixed(2)}) = {AAtX.toFixed(3)} | Tangent Slope A′ = {fAtX.toFixed(3)}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Upper Limit x:</span>
              <span className="text-violet-300 font-bold">{clampedX.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={xMin + 0.15}
              max={xMax - 0.15}
              step={0.05}
              value={clampedX}
              onChange={(e) => setUpperX(parseFloat(e.target.value))}
              className="w-full accent-violet-400 cursor-pointer"
            />
            <div className="text-center text-amber-200 overflow-x-auto pt-1">
              <InlineMath math={spec.ALatex} />
            </div>
          </div>

          {/* Leibniz Variable-Bound Differentiator */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-emerald-500/25 space-y-2">
            <div className="text-[10px] uppercase text-emerald-300 font-bold">Leibniz Rule Sandbox</div>
            <div className="flex flex-wrap gap-1">
              {LEIBNIZ_CASES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setLeibnizId(c.id)}
                  className={`px-2 py-1 rounded-lg text-[10px] border cursor-pointer ${
                    lCase.id === c.id
                      ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200 font-bold'
                      : 'bg-black/40 border-white/10 text-slate-300'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="p-2 rounded bg-black/50 text-center overflow-x-auto">
              <BlockMath math={String.raw`${lCase.integralLatex} = ${lCase.formulaLatex}`} />
            </div>
            <div className="text-[11px] text-cyan-300 text-center">
              At x = {clampedX.toFixed(2)}: derivative = {lEval.val.toFixed(4)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
