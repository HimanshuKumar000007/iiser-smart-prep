import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { computeRiemannSum } from '../../integEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface RiemannPreset {
  id: string;
  label: string;
  fn: (x: number) => number;
  exactIntegral?: (a: number, b: number) => number;
  defA: number;
  defB: number;
}

const PRESETS: RiemannPreset[] = [
  {
    id: 'x2',
    label: 'f(x) = x²',
    fn: (x) => x * x,
    exactIntegral: (a, b) => (b ** 3 - a ** 3) / 3,
    defA: 0,
    defB: 1,
  },
  {
    id: 'x',
    label: 'f(x) = x (Signed Crossing)',
    fn: (x) => x,
    exactIntegral: (a, b) => (b * b - a * a) / 2,
    defA: -1,
    defB: 2,
  },
  {
    id: 'x3',
    label: 'f(x) = x³',
    fn: (x) => x * x * x,
    exactIntegral: (a, b) => (b ** 4 - a ** 4) / 4,
    defA: -1,
    defB: 1.5,
  },
  {
    id: 'sinx',
    label: 'f(x) = sin(x)',
    fn: (x) => Math.sin(x),
    exactIntegral: (a, b) => Math.cos(a) - Math.cos(b),
    defA: 0,
    defB: Math.PI,
  },
  {
    id: 'cosx',
    label: 'f(x) = cos(x)',
    fn: (x) => Math.cos(x),
    exactIntegral: (a, b) => Math.sin(b) - Math.sin(a),
    defA: 0,
    defB: Math.PI,
  },
];

export const RiemannSumStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('x2');
  const [limA, setLimA] = useState<number>(0);
  const [limB, setLimB] = useState<number>(1);
  const [numRects, setNumRects] = useState<number>(6);
  const [method, setMethod] = useState<'left' | 'midpoint' | 'right'>('right');
  const [playing, setPlaying] = useState<boolean>(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  useEffect(() => {
    if (!playing) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      if (boxRef.current) {
        const rect = boxRef.current.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      }
      setNumRects((prev) => {
        if (prev >= 48) {
          setPlaying(false);
          return 48;
        }
        return prev + 2;
      });
    }, 150);
    return () => window.clearInterval(id);
  }, [playing]);

  const riemann = useMemo(
    () => computeRiemannSum(preset.fn, limA, limB, numRects, method),
    [preset, limA, limB, numRects, method]
  );

  const exactVal = useMemo(
    () => (preset.exactIntegral ? preset.exactIntegral(limA, limB) : null),
    [preset, limA, limB]
  );

  const absError = exactVal !== null && riemann.valid ? Math.abs(riemann.riemannSum - exactVal) : null;

  return (
    <div ref={boxRef} className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 11 • Signature Riemann Studio
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Riemann Sum and Definite Integral Studio
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              if (numRects >= 48) setNumRects(4);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-xs font-semibold text-emerald-200 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Converge n → ∞'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setLimA(preset.defA);
              setLimB(preset.defB);
              setNumRects(6);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPlaying(false);
              setPresetId(p.id);
              setLimA(p.defA);
              setLimB(Number(p.defB.toFixed(2)));
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              presetId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[{ fn: preset.fn, color: '#38BDF8', width: 2.6 }]}
            riemannRects={riemann.rectangles}
            initialHalfSpan={Math.max(1.4, Math.abs(limB - limA) * 0.85)}
            initialCenterX={(limA + limB) / 2}
            initialCenterY={0.4}
            viewKey={`${presetId}-${limA}-${limB}`}
          />
          <div className="flex flex-wrap gap-4 text-[11px] text-slate-400 mt-2">
            <span className="text-emerald-300">■ Positive rectangle (+h·Δx)</span>
            <span className="text-rose-300">■ Negative rectangle (−|h|·Δx)</span>
            <span>(Visual rectangles capped cleanly at 80 for crisp rendering)</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="flex gap-1.5">
            {(['left', 'midpoint', 'right'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`flex-1 py-1.5 rounded-xl font-bold capitalize border cursor-pointer ${
                  method === m ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
            <div>
              <div className="flex justify-between">
                <span>Number of rectangles n</span>
                <span className="font-mono font-bold text-amber-300">{numRects}</span>
              </div>
              <input type="range" min={1} max={60} step={1} value={numRects} onChange={(e) => { setPlaying(false); setNumRects(parseInt(e.target.value, 10)); }} className="w-full accent-amber-400" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400 block mb-1">Lower limit a</label>
                <input type="number" step={0.5} value={limA} onChange={(e) => setLimA(Number(e.target.value) || 0)} className="w-full px-2 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Upper limit b</label>
                <input type="number" step={0.5} value={limB} onChange={(e) => setLimB(Number(e.target.value) || 1)} className="w-full px-2 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2.5">
              <span className="text-slate-400 text-[10px] block">Riemann Sum</span>
              <strong className="text-amber-300 text-sm">{fmtNum(riemann.riemannSum, 5)}</strong>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2.5">
              <span className="text-slate-400 text-[10px] block">Exact Integral</span>
              <strong className="text-emerald-300 text-sm">{exactVal !== null ? fmtNum(exactVal, 5) : '—'}</strong>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2.5">
              <span className="text-slate-400 text-[10px] block">Abs Error</span>
              <strong className="text-cyan-300 text-sm">{absError !== null ? fmtNum(absError, 5) : '—'}</strong>
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-3.5 text-cyan-100 leading-relaxed">
            <InlineMath math={String.raw`\Delta x = \frac{${fmtNum(limB, 2)} - (${fmtNum(limA, 2)})}{${numRects}} = ${fmtNum(riemann.dx, 4)}`} />
            <div className="text-[11px] opacity-90 pt-1">{riemann.signedNote}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
