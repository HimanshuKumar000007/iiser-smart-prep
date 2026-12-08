import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

interface SubTemplate {
  id: string;
  label: string;
  integrandLatex: string;
  uLatex: string;
  duLatex: string;
  constantFactorLatex: string;
  uIntegralLatex: string;
  finalLatex: string;
  isLogDeriv: boolean;
  f: (x: number) => number | null;
  F: (x: number) => number | null;
  g: (x: number) => number;
  gp: (x: number) => number;
  xRange: [number, number];
  defaultX: number;
}

const SUB_TEMPLATES: SubTemplate[] = [
  {
    id: 'exp-quad',
    label: 'x e^(x²)',
    integrandLatex: String.raw`\int x e^{x^2}\,dx`,
    uLatex: String.raw`u = x^2`,
    duLatex: String.raw`du = 2x\,dx \implies x\,dx = \frac{1}{2}du`,
    constantFactorLatex: String.raw`\frac{1}{2}`,
    uIntegralLatex: String.raw`\frac{1}{2}\int e^u\,du = \frac{1}{2}e^u + C`,
    finalLatex: String.raw`\frac{1}{2}e^{x^2} + C`,
    isLogDeriv: false,
    f: (x) => x * Math.exp(x * x),
    F: (x) => 0.5 * Math.exp(x * x),
    g: (x) => x * x,
    gp: (x) => 2 * x,
    xRange: [-1.4, 1.4],
    defaultX: 0.7,
  },
  {
    id: 'fprime-over-f',
    label: "(2x+3)/(x²+3x+5) [f'/f]",
    integrandLatex: String.raw`\int \frac{2x+3}{x^2+3x+5}\,dx`,
    uLatex: String.raw`u = x^2+3x+5`,
    duLatex: String.raw`du = (2x+3)\,dx`,
    constantFactorLatex: String.raw`1 \; (\text{Exact } f'/f \text{ match!})`,
    uIntegralLatex: String.raw`\int \frac{1}{u}\,du = \ln|u| + C`,
    finalLatex: String.raw`\ln(x^2+3x+5) + C`,
    isLogDeriv: true,
    f: (x) => (2 * x + 3) / (x * x + 3 * x + 5),
    F: (x) => Math.log(x * x + 3 * x + 5),
    g: (x) => x * x + 3 * x + 5,
    gp: (x) => 2 * x + 3,
    xRange: [-2.5, 2.0],
    defaultX: 0.5,
  },
  {
    id: 'tan-log',
    label: "tan x [−f'/f]",
    integrandLatex: String.raw`\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx`,
    uLatex: String.raw`u = \cos x`,
    duLatex: String.raw`du = -\sin x\,dx \implies \sin x\,dx = -du`,
    constantFactorLatex: String.raw`-1`,
    uIntegralLatex: String.raw`-\int \frac{du}{u} = -\ln|u| + C`,
    finalLatex: String.raw`\ln|\sec x| + C`,
    isLogDeriv: true,
    f: (x) => (Math.abs(Math.cos(x)) < 0.08 ? null : Math.tan(x)),
    F: (x) => (Math.abs(Math.cos(x)) < 0.08 ? null : -Math.log(Math.abs(Math.cos(x)))),
    g: (x) => Math.cos(x),
    gp: (x) => -Math.sin(x),
    xRange: [-1.25, 1.25],
    defaultX: 0.5,
  },
  {
    id: 'ln-sq-over-x',
    label: '(ln x)² / x',
    integrandLatex: String.raw`\int \frac{(\ln x)^2}{x}\,dx`,
    uLatex: String.raw`u = \ln x`,
    duLatex: String.raw`du = \frac{1}{x}\,dx`,
    constantFactorLatex: String.raw`1`,
    uIntegralLatex: String.raw`\int u^2\,du = \frac{u^3}{3} + C`,
    finalLatex: String.raw`\frac{(\ln x)^3}{3} + C`,
    isLogDeriv: false,
    f: (x) => (x <= 0.05 ? null : (Math.log(x) ** 2) / x),
    F: (x) => (x <= 0.05 ? null : (Math.log(x) ** 3) / 3),
    g: (x) => (x <= 0.05 ? 0 : Math.log(x)),
    gp: (x) => (x <= 0.05 ? 0 : 1 / x),
    xRange: [0.3, 3.5],
    defaultX: 1.5,
  },
  {
    id: 'arctan-chain',
    label: 'sin(arctan x)/(1+x²)',
    integrandLatex: String.raw`\int \frac{\sin(\arctan x)}{1+x^2}\,dx`,
    uLatex: String.raw`u = \arctan x`,
    duLatex: String.raw`du = \frac{1}{1+x^2}\,dx`,
    constantFactorLatex: String.raw`1`,
    uIntegralLatex: String.raw`\int \sin u\,du = -\cos u + C`,
    finalLatex: String.raw`-\cos(\arctan x) + C`,
    isLogDeriv: false,
    f: (x) => Math.sin(Math.atan(x)) / (1 + x * x),
    F: (x) => -Math.cos(Math.atan(x)),
    g: (x) => Math.atan(x),
    gp: (x) => 1 / (1 + x * x),
    xRange: [-2.8, 2.8],
    defaultX: 1.0,
  },
];

export const SubstitutionPipelineLab: React.FC = () => {
  const [tplId, setTplId] = useState<string>('exp-quad');
  const [probeX, setProbeX] = useState<number>(0.7);
  const [showChainTrap, setShowChainTrap] = useState<boolean>(false);

  const tpl = SUB_TEMPLATES.find((t) => t.id === tplId) ?? SUB_TEMPLATES[0];
  const [xMin, xMax] = tpl.xRange;
  const clampedX = Math.min(xMax - 0.05, Math.max(xMin + 0.05, probeX));

  const numericCheck = useMemo(() => {
    const h = 1e-5;
    const fVal = tpl.f(clampedX);
    const fPlus = tpl.F(clampedX + h);
    const fMinus = tpl.F(clampedX - h);
    if (fVal === null || fPlus === null || fMinus === null) return null;
    const numDeriv = (fPlus - fMinus) / (2 * h);
    return { fVal, numDeriv, uVal: tpl.g(clampedX), gpVal: tpl.gp(clampedX) };
  }, [tpl, clampedX]);

  // SVG plot of f(x) vs F(x)
  const W = 440;
  const H = 200;
  const pad = { l: 38, r: 16, t: 16, b: 26 };
  const pw = W - pad.l - pad.r;
  const ph = H - pad.t - pad.b;

  const yBounds = useMemo(() => {
    let lo = -1;
    let hi = 1;
    for (let i = 0; i <= 60; i++) {
      const x = xMin + (i / 60) * (xMax - xMin);
      const y1 = tpl.f(x);
      const y2 = tpl.F(x);
      if (y1 !== null && Math.abs(y1) < 12) {
        lo = Math.min(lo, y1);
        hi = Math.max(hi, y1);
      }
      if (y2 !== null && Math.abs(y2) < 12) {
        lo = Math.min(lo, y2);
        hi = Math.max(hi, y2);
      }
    }
    const margin = Math.max(0.5, (hi - lo) * 0.15);
    return [lo - margin, hi + margin] as [number, number];
  }, [tpl, xMin, xMax]);

  const [yMin, yMax] = yBounds;
  const sx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
  const sy = (y: number) => pad.t + ph - ((y - yMin) / (yMax - yMin)) * ph;

  const buildPath = (fn: (x: number) => number | null) => {
    const pts: string[] = [];
    let up = true;
    for (let i = 0; i <= 80; i++) {
      const x = xMin + (i / 80) * (xMax - xMin);
      const y = fn(x);
      if (y === null || !Number.isFinite(y)) {
        up = true;
        continue;
      }
      pts.push(`${up ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      up = false;
    }
    return pts.join(' ');
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 04 Lab · u-Substitution &amp; f′/f Pipeline
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Inner Function Recognition, Differential Matching &amp; Constant Factor Adjustment
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setShowChainTrap((v) => !v)}
          className={`px-2.5 py-1 rounded-xl text-[11px] font-mono border cursor-pointer transition ${
            showChainTrap
              ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
              : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
          }`}
        >
          {showChainTrap ? 'Hide Variable-Pull Trap' : 'Inspect Variable-Pull Trap'}
        </button>
      </div>

      {/* Template Selector */}
      <div className="flex flex-wrap gap-1.5">
        {SUB_TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTplId(t.id);
              setProbeX(t.defaultX);
            }}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer border ${
              tpl.id === t.id
                ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold'
                : 'bg-[#090D22] border-white/10 text-slate-300 hover:border-white/25'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {showChainTrap && (
        <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/35 text-xs space-y-1">
          <div className="font-bold text-rose-300">
            Critical Trap: Never Pull Variable <InlineMath math="x" /> Outside the Integral!
          </div>
          <p className="text-slate-300">
            In <InlineMath math={String.raw`\int e^{x^2}\,dx`} />, substituting <InlineMath math="u = x^2" /> gives <InlineMath math={String.raw`dx = \frac{du}{2x}`} />. You CANNOT factor <InlineMath math={String.raw`\frac{1}{2x}`} /> outside <InlineMath math={String.raw`\int`} />! Only constants may cross the integral sign.
          </p>
        </div>
      )}

      {/* 4-Step Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
          <span className="text-[10px] font-mono uppercase text-cyan-300 font-bold">1. Spot Inner u = g(x)</span>
          <div className="pt-1 text-center text-white">
            <InlineMath math={tpl.uLatex} />
          </div>
          {tpl.isLogDeriv && (
            <span className="inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
              f′(x)/f(x) detector active
            </span>
          )}
        </div>
        <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
          <span className="text-[10px] font-mono uppercase text-amber-300 font-bold">2. Match du = g′(x)dx</span>
          <div className="pt-1 text-center text-amber-200 overflow-x-auto">
            <InlineMath math={tpl.duLatex} />
          </div>
          <div className="text-[10px] font-mono text-slate-400 text-center">
            Scale factor: <InlineMath math={tpl.constantFactorLatex} />
          </div>
        </div>
        <div className="p-3 rounded-xl bg-[#090D22] border border-violet-500/20 space-y-1">
          <span className="text-[10px] font-mono uppercase text-violet-300 font-bold">3. Integrate in u</span>
          <div className="pt-1 text-center text-violet-200 overflow-x-auto">
            <InlineMath math={tpl.uIntegralLatex} />
          </div>
        </div>
        <div className="p-3 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-1">
          <span className="text-[10px] font-mono uppercase text-emerald-300 font-bold">4. Back-Substitute x</span>
          <div className="pt-1 text-center text-emerald-200 overflow-x-auto">
            <InlineMath math={tpl.finalLatex} />
          </div>
        </div>
      </div>

      {/* SVG Verification & Probe */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="Substitution integrand and antiderivative verification">
            <line x1={pad.l} y1={sy(0)} x2={pad.l + pw} y2={sy(0)} stroke="#334155" strokeWidth={1} />
            <line x1={sx(0)} y1={pad.t} x2={sx(0)} y2={pad.t + ph} stroke="#334155" strokeWidth={1} />
            <path d={buildPath(tpl.f)} fill="none" stroke="#22d3ee" strokeWidth={2.2} />
            <path d={buildPath(tpl.F)} fill="none" stroke="#f59e0b" strokeWidth={2.2} strokeDasharray="5 3" />
            <line x1={sx(clampedX)} y1={pad.t} x2={sx(clampedX)} y2={pad.t + ph} stroke="#34d399" strokeWidth={1.2} strokeDasharray="3 3" />
            {numericCheck && (
              <>
                <circle cx={sx(clampedX)} cy={sy(numericCheck.fVal)} r={4} fill="#22d3ee" />
                <circle cx={sx(clampedX)} cy={sy(tpl.F(clampedX)!)} r={4} fill="#f59e0b" />
              </>
            )}
            <text x={pad.l + 6} y={pad.t + 12} fill="#94a3b8" fontSize={9}>
              Cyan: integrand f(x) · Amber dashed: antiderivative F(x)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2.5 font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 text-center">
            <BlockMath math={String.raw`${tpl.integrandLatex} = ${tpl.finalLatex}`} />
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Probe x:</span>
              <span className="text-cyan-300 font-bold">{clampedX.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={xMin + 0.08}
              max={xMax - 0.08}
              step={0.04}
              value={clampedX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            {numericCheck && (
              <div className="space-y-1 text-[11px] pt-1 border-t border-white/10">
                <div className="flex justify-between">
                  <span className="text-slate-400">u = g(x):</span>
                  <span className="text-amber-300">{numericCheck.uVal.toFixed(4)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Integrand value f(x):</span>
                  <span className="text-cyan-300">{numericCheck.fVal.toFixed(4)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Slope F′(x) check:</span>
                  <span className="text-emerald-300">{numericCheck.numDeriv.toFixed(4)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
