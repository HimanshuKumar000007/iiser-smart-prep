import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { evalPolyWithDerivatives } from '../../diffEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type ConcavityPresetId = 'cubic' | 'quartic_w' | 'quartic_trap' | 'sine';

interface ConcavityPreset {
  id: ConcavityPresetId;
  label: string;
  tex: string;
  fn: (x: number) => number;
  f1: (x: number) => number;
  f2: (x: number) => number;
  inflectionXs: number[];
  xRange: [number, number];
  yRange: [number, number];
  defaultX: number;
}

const CONCAVITY_PRESETS: ConcavityPreset[] = [
  {
    id: 'cubic',
    label: 'x³ - 3x',
    tex: String.raw`f(x) = x^3 - 3x, \; f''(x) = 6x`,
    fn: (x) => evalPolyWithDerivatives([0, -3, 0, 1], x).f,
    f1: (x) => evalPolyWithDerivatives([0, -3, 0, 1], x).f1,
    f2: (x) => evalPolyWithDerivatives([0, -3, 0, 1], x).f2,
    inflectionXs: [0],
    xRange: [-2.4, 2.4],
    yRange: [-3.5, 3.5],
    defaultX: 0.7,
  },
  {
    id: 'quartic_w',
    label: 'x⁴ - 3x²',
    tex: String.raw`f(x) = x^4 - 3x^2, \; f''(x) = 12x^2 - 6`,
    fn: (x) => evalPolyWithDerivatives([0, 0, -3, 0, 1], x).f,
    f1: (x) => evalPolyWithDerivatives([0, 0, -3, 0, 1], x).f1,
    f2: (x) => evalPolyWithDerivatives([0, 0, -3, 0, 1], x).f2,
    inflectionXs: [-Math.SQRT1_2, Math.SQRT1_2],
    xRange: [-2.1, 2.1],
    yRange: [-3.0, 4.0],
    defaultX: 0.2,
  },
  {
    id: 'quartic_trap',
    label: 'x⁴ (f"(0)=0 Trap)',
    tex: String.raw`f(x) = x^4, \; f''(x) = 12x^2 \ge 0 \text{ (NO inflection!)}`,
    fn: (x) => evalPolyWithDerivatives([0, 0, 0, 0, 1], x).f,
    f1: (x) => evalPolyWithDerivatives([0, 0, 0, 0, 1], x).f1,
    f2: (x) => evalPolyWithDerivatives([0, 0, 0, 0, 1], x).f2,
    inflectionXs: [],
    xRange: [-1.8, 1.8],
    yRange: [-0.6, 5.0],
    defaultX: 0.0,
  },
  {
    id: 'sine',
    label: '2 sin(x)',
    tex: String.raw`f(x) = 2\sin x, \; f''(x) = -2\sin x`,
    fn: (x) => 2 * Math.sin(x),
    f1: (x) => 2 * Math.cos(x),
    f2: (x) => -2 * Math.sin(x),
    inflectionXs: [0],
    xRange: [-3.1, 3.1],
    yRange: [-2.6, 2.6],
    defaultX: 1.0,
  },
];

export const SecondOrderConcavityLab: React.FC<{ defaultTab?: 'concavity' | 'parametric' }> = ({
  defaultTab = 'concavity',
}) => {
  const [tab, setTab] = useState<'concavity' | 'parametric'>(defaultTab);
  const [presetId, setPresetId] = useState<ConcavityPresetId>('cubic');
  const preset = CONCAVITY_PRESETS.find((p) => p.id === presetId) ?? CONCAVITY_PRESETS[0];
  const [x0, setX0] = useState<number>(preset.defaultX);
  const [tParam, setTParam] = useState<number>(Math.PI / 4);

  const y0 = preset.fn(x0);
  const m1 = preset.f1(x0);
  const m2 = preset.f2(x0);

  // Parametric circle checker: x = 2 cos t, y = 2 sin t
  // dy/dx = -cot t; TRUE d2y/dx2 = -1/(2 sin^3 t); TRAP y''/x'' = tan t
  const paramCheck = useMemo(() => {
    const s = Math.sin(tParam);
    const c = Math.cos(tParam);
    const dydx = Math.abs(s) > 1e-4 ? -c / s : null;
    const trueD2 = Math.abs(s) > 1e-4 ? -1 / (2 * s * s * s) : null;
    const trapD2 = Math.abs(c) > 1e-4 ? s / c : null;
    return { dydx, trueD2, trapD2 };
  }, [tParam]);

  // SVG plot for Concavity
  const W = 450;
  const H = 240;
  const pad = { l: 38, r: 16, t: 18, b: 26 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const [xMin, xMax] = preset.xRange;
  const [yMin, yMax] = preset.yRange;
  const toSx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * plotW;
  const toSy = (y: number) => pad.t + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  // Color-coded curve segments by concavity sign
  const coloredPaths = useMemo(() => {
    const upSegs: string[] = [];
    const downSegs: string[] = [];
    const steps = 160;
    let inUp = false;
    let inDown = false;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const y = preset.fn(x);
      const d2 = preset.f2(x);
      const sx = toSx(x).toFixed(1);
      const sy = toSy(y).toFixed(1);
      if (d2 >= 0) {
        upSegs.push(`${inUp ? 'L' : 'M'} ${sx} ${sy}`);
        inUp = true;
        inDown = false;
      } else {
        downSegs.push(`${inDown ? 'L' : 'M'} ${sx} ${sy}`);
        inDown = true;
        inUp = false;
      }
    }
    return { upPath: upSegs.join(' '), downPath: downSegs.join(' ') };
  }, [preset, xMin, xMax, yMin, yMax]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 08 Lab · Curvature Sign &amp; Parametric y&quot; Verifier
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Concavity vs Inflection Points &amp; Parametric d²y/dx² Trap
          </h4>
        </div>

        <div className="flex items-center gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setTab('concavity')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              tab === 'concavity'
                ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Concavity &amp; Inflection
          </button>
          <button
            type="button"
            onClick={() => setTab('parametric')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
              tab === 'parametric'
                ? 'bg-rose-500/25 text-rose-200 border border-rose-500/40 font-bold'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Parametric d²y/dx² Trap
          </button>
        </div>
      </div>

      {tab === 'concavity' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {CONCAVITY_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPresetId(p.id);
                  setX0(p.defaultX);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer ${
                  presetId === p.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
                <defs>
                  <clipPath id="conc-clip">
                    <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
                  </clipPath>
                </defs>
                <line x1={pad.l} y1={toSy(0)} x2={pad.l + plotW} y2={toSy(0)} stroke="#334155" strokeWidth={1.1} />
                <line x1={toSx(0)} y1={pad.t} x2={toSx(0)} y2={pad.t + plotH} stroke="#334155" strokeWidth={1.1} />

                <g clipPath="url(#conc-clip)">
                  <path d={coloredPaths.upPath} fill="none" stroke="#10b981" strokeWidth={2.7} />
                  <path d={coloredPaths.downPath} fill="none" stroke="#fb7185" strokeWidth={2.7} />
                  {/* Tangent Rider */}
                  <line
                    x1={toSx(x0 - 0.9)}
                    y1={toSy(y0 - m1 * 0.9)}
                    x2={toSx(x0 + 0.9)}
                    y2={toSy(y0 + m1 * 0.9)}
                    stroke="#fbbf24"
                    strokeWidth={2}
                  />
                </g>

                {/* Inflection markers */}
                {preset.inflectionXs.map((ix) => (
                  <circle
                    key={ix}
                    cx={toSx(ix)}
                    cy={toSy(preset.fn(ix))}
                    r={5}
                    fill="#070A18"
                    stroke="#fbbf24"
                    strokeWidth={2.2}
                  />
                ))}

                <circle cx={toSx(x0)} cy={toSy(y0)} r={4.5} fill="#ffffff" stroke="#fbbf24" strokeWidth={1.6} />

                <text x={pad.l + 8} y={pad.t + 14} fill="#10b981" fontSize="9.5">
                  Emerald: f&quot;&gt;0 (Cup / Above Tangent)
                </text>
                <text x={pad.l + 8} y={pad.t + 27} fill="#fb7185" fontSize="9.5">
                  Rose: f&quot;&lt;0 (Cap / Below Tangent)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-3 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
                <BlockMath math={preset.tex} className="!my-1 !py-2" />
              </div>

              <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
                <div className="flex justify-between">
                  <span className="text-amber-300 font-bold">Tangent Rider x₀:</span>
                  <span className="text-white font-bold">{fmtNum(x0, 2)}</span>
                </div>
                <input
                  type="range"
                  min={preset.xRange[0] + 0.2}
                  max={preset.xRange[1] - 0.2}
                  step="0.05"
                  value={x0}
                  onChange={(e) => setX0(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1 text-[11px]">
                <div className="flex justify-between text-cyan-300">
                  <span>First Deriv f&apos;(x₀):</span>
                  <span className="font-bold">{fmtNum(m1, 3)}</span>
                </div>
                <div className="flex justify-between text-amber-300">
                  <span>Second Deriv f&quot;(x₀):</span>
                  <span className="font-bold">{fmtNum(m2, 3)}</span>
                </div>
                <div className="pt-1 border-t border-white/10 font-sans text-slate-200">
                  {Math.abs(m2) < 0.05 ? (
                    <span className="text-amber-300 font-semibold">
                      f&quot; ≈ 0 here!{' '}
                      {presetId === 'quartic_trap'
                        ? 'TRAP: f"(x)=12x² stays ≥ 0 ⇒ Local Minimum, NOT inflection!'
                        : 'Sign of f" flips across this point ⇒ Inflection Point.'}
                    </span>
                  ) : m2 > 0 ? (
                    <span className="text-emerald-300 font-semibold">
                      Concave UP (f&quot; &gt; 0): curve bends upward above the tangent line.
                    </span>
                  ) : (
                    <span className="text-rose-300 font-semibold">
                      Concave DOWN (f&quot; &lt; 0): curve bends downward below the tangent line.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center text-xs font-mono">
          <div className="md:col-span-6 p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
            <div className="text-cyan-300 font-bold">Circle: x = 2 cos t, y = 2 sin t</div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-amber-300 font-bold">Angle t:</span>
                <span className="text-white font-bold">t = {fmtNum(tParam, 2)} rad</span>
              </div>
              <input
                type="range"
                min="0.25"
                max="2.8"
                step="0.05"
                value={tParam}
                onChange={(e) => setTParam(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex justify-between">
              <span className="text-emerald-300">TRUE d²y/dx² = −1/(2 sin³ t):</span>
              <span className="text-white font-bold">
                {paramCheck.trueD2 !== null ? fmtNum(paramCheck.trueD2, 4) : 'undef'}
              </span>
            </div>
            <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/30 flex justify-between">
              <span className="text-rose-300">TRAP y&quot;(t)/x&quot;(t) = tan t:</span>
              <span className="text-rose-200 font-bold">
                {paramCheck.trapD2 !== null ? fmtNum(paramCheck.trapD2, 4) : 'undef'}
              </span>
            </div>
          </div>

          <div className="md:col-span-6 p-3 rounded-xl bg-black/50 border border-rose-500/25 space-y-2">
            <BlockMath
              math={String.raw`\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}} \neq \frac{y''(t)}{x''(t)}`}
              className="!my-1 !py-2"
            />
            <p className="text-[11px] font-sans text-slate-300 leading-relaxed">
              Notice that on the upper semicircle (<span className="text-emerald-300 font-semibold">0 &lt; t &lt; π</span>), the curve is concave DOWN so <span className="font-mono text-emerald-300">d²y/dx² &lt; 0</span> always. The trap formula <span className="font-mono text-rose-300">tan t</span> gives positive values in QI!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
