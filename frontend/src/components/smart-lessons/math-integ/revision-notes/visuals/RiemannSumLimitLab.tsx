import React, { useMemo, useState } from 'react';
import { InlineMath } from '../../MathView';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { computeRiemannSum, evaluateSafeDefiniteIntegral } from '../../integEngine';

type RiemannPresetKey = 'x2' | 'sin' | 'cubic';

interface RiemannPreset {
  label: string;
  latex: string;
  a: number;
  b: number;
  fn: (x: number) => number;
  exactIntegral: number;
  halfSpan: number;
  centerX: number;
  centerY: number;
}

const PRESETS: Record<RiemannPresetKey, RiemannPreset> = {
  x2: {
    label: 'x² on [0, 2]',
    latex: String.raw`\int_0^2 x^2\,dx = \frac{8}{3} \approx 2.6667`,
    a: 0,
    b: 2,
    fn: (x) => x * x,
    exactIntegral: 8 / 3,
    halfSpan: 2.2,
    centerX: 1,
    centerY: 1.8,
  },
  sin: {
    label: 'sin x on [0, 2π]',
    latex: String.raw`\int_0^{2\pi} \sin x\,dx = 0 \;(\text{signed cancellation!})`,
    a: 0,
    b: 2 * Math.PI,
    fn: (x) => Math.sin(x),
    exactIntegral: 0,
    halfSpan: 4.2,
    centerX: Math.PI,
    centerY: 0,
  },
  cubic: {
    label: 'x³ − 2x on [−1, 2]',
    latex: String.raw`\int_{-1}^2 (x^3 - 2x)\,dx = \frac{3}{4} = 0.75`,
    a: -1,
    b: 2,
    fn: (x) => x * x * x - 2 * x,
    exactIntegral: 0.75,
    halfSpan: 2.8,
    centerX: 0.5,
    centerY: 1.2,
  },
};

export const RiemannSumLimitLab: React.FC = () => {
  const [presetKey, setPresetKey] = useState<RiemannPresetKey>('x2');
  const [n, setN] = useState<number>(8);
  const [method, setMethod] = useState<'left' | 'right' | 'midpoint'>('midpoint');

  const spec = PRESETS[presetKey];

  const riemann = useMemo(
    () => computeRiemannSum(spec.fn, spec.a, spec.b, n, method),
    [spec, n, method]
  );

  const safeEval = useMemo(
    () => evaluateSafeDefiniteIntegral(spec.fn, spec.a, spec.b, [], 200),
    [spec]
  );

  const absError = Math.abs(riemann.riemannSum - spec.exactIntegral);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 10 Lab · Riemann Sums &amp; Darboux Convergence
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Left / Right / Midpoint Partitions, Signed Rectangles &amp; Limit N → ∞
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {(Object.keys(PRESETS) as RiemannPresetKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setPresetKey(k)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer transition ${
                presetKey === k
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {PRESETS[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[{ fn: spec.fn, color: '#22d3ee', width: 2.5 }]}
            riemannRects={riemann.rectangles.map((r) => ({
              x0: r.x0,
              x1: r.x1,
              height: r.height,
            }))}
            initialHalfSpan={spec.halfSpan}
            initialCenterX={spec.centerX}
            initialCenterY={spec.centerY}
            viewKey={`${presetKey}-${n}-${method}`}
            allowZoomPan={true}
            ariaLabel="Riemann sum partition approximation graph"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Subintervals N:</span>
              <span className="text-cyan-300 font-bold">
                N = {n} (Δx = {riemann.dx.toFixed(4)})
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={60}
              step={1}
              value={n}
              onChange={(e) => setN(parseInt(e.target.value, 10))}
              className="w-full accent-cyan-400 cursor-pointer"
            />

            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(['left', 'midpoint', 'right'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`py-1.5 rounded-lg capitalize border cursor-pointer transition ${
                    method === m
                      ? 'bg-amber-500/25 border-amber-400/50 text-amber-200 font-bold'
                      : 'bg-black/40 border-white/10 text-slate-300'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2">
            <div className="text-center text-cyan-200 overflow-x-auto pb-1 border-b border-white/10">
              <InlineMath math={spec.latex} />
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Riemann Sum Sₙ ({method}):</span>
              <span className="text-amber-300 font-bold">{riemann.riemannSum.toFixed(5)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Exact Definite Integral:</span>
              <span className="text-emerald-300 font-bold">{spec.exactIntegral.toFixed(5)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Approximation Error |Sₙ − I|:</span>
              <span className="text-rose-300">{absError.toFixed(5)}</span>
            </div>
            {safeEval.totalArea !== null && (
              <div className="flex justify-between pt-1 border-t border-white/10 text-[11px]">
                <span className="text-slate-400">Total Unsigned Area ∫|f|dx:</span>
                <span className="text-violet-300 font-bold">{safeEval.totalArea.toFixed(4)}</span>
              </div>
            )}
          </div>

          <p className="text-[11px] font-sans text-slate-300 p-2.5 rounded-xl bg-black/40 border border-white/5">
            Green rectangles add positive signed area above the axis; rose rectangles subtract signed area below the axis. Midpoint converges fastest at <InlineMath math="\mathcal{O}(1/N^2)" />!
          </p>
        </div>
      </div>
    </div>
  );
};
