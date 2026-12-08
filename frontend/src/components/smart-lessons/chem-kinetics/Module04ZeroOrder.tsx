import React, { useState } from 'react';
import { Minus, Clock } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { evaluateZeroOrder } from './chemKineticsEngine';

export const Module04ZeroOrder: React.FC = () => {
  const [R0, setR0] = useState<number>(1.0);
  const [k, setK] = useState<number>(0.02);
  const [t, setT] = useState<number>(20);

  const z = evaluateZeroOrder({ R0, k, t });

  const tMax = Math.max(z.completionTime * 1.1, t + 5);
  const mapX = (time: number) => 55 + (time / tMax) * 405;
  const mapY = (conc: number) => 195 - (conc / Math.max(0.1, R0)) * 160;
  const tZeroX = mapX(Math.min(tMax, z.completionTime));

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          4.1 Zero-Order Integrated Rate Equation &amp; Finite Completion Time
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          In a <strong className="text-amber-300">zero-order reaction</strong>, rate is completely independent of reactant concentration (<InlineMath math={String.raw`r = k[\text{R}]^0 = k`} />). This occurs when a heterogeneous catalyst surface is completely saturated (e.g. high-pressure <InlineMath math={String.raw`2\text{NH}_3 \xrightarrow{\text{Pt}, 1130\text{ K}} \text{N}_2 + 3\text{H}_2`} />) or enzyme active sites are saturated:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`-\frac{d[\text{R}]}{dt} = k \implies \int_{[\text{R}]_0}^{[\text{R}]} d[\text{R}] = -k\int_0^t dt \implies [\text{R}] = [\text{R}]_0 - k\,t`} />
          <BlockMath math={String.raw`t_{1/2} = \frac{[\text{R}]_0}{2k}, \qquad t_{100\%} = \frac{[\text{R}]_0}{k} = 2\,t_{1/2}`} />
        </div>

        <p className="text-[14px] text-[#CBD5E1] leading-relaxed">
          Key signature: plotting <InlineMath math={String.raw`[\text{R}]`} /> vs <InlineMath math="t" /> produces a straight line with slope <InlineMath math="-k" /> and intercept <InlineMath math={String.raw`[\text{R}]_0`} />, and unlike higher orders, a zero-order reaction reaches complete exhaustion in finite time <InlineMath math={String.raw`t_{100\%} = 2t_{1/2}`} />.
        </p>
      </section>

      {/* Interactive Lab 04: Zero-Order Concentration-Time Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 04
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Minus className="w-5 h-5 text-amber-400" />
            Zero-Order Concentration–Time &amp; Saturation Lab
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Initial [R]₀ (M)</span>
              <span className="font-mono font-bold text-cyan-300">{R0.toFixed(2)} M</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={2.0}
              step={0.1}
              value={R0}
              onChange={(e) => setR0(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Rate Constant k (M s⁻¹)</span>
              <span className="font-mono font-bold text-amber-300">{k.toFixed(3)}</span>
            </div>
            <input
              type="range"
              min={0.005}
              max={0.08}
              step={0.005}
              value={k}
              onChange={(e) => setK(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-300">Time t (s)</span>
              <span className="font-mono font-bold text-emerald-300">{t} s</span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              step={1}
              value={t}
              onChange={(e) => setT(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 500 220" className="w-full h-auto">
              <line x1="55" y1="25" x2="55" y2="195" stroke="#64748b" strokeWidth="1.5" />
              <line x1="55" y1="195" x2="465" y2="195" stroke="#64748b" strokeWidth="1.5" />

              {/* Linear [R](t) = R0 - kt clamped at 0 */}
              <line x1={mapX(0)} y1={mapY(R0)} x2={tZeroX} y2={195} stroke="#f59e0b" strokeWidth="2.5" />
              {tMax > z.completionTime && (
                <line x1={tZeroX} y1={195} x2={460} y2={195} stroke="#f59e0b" strokeWidth="2.5" />
              )}

              {/* Half-life marker */}
              <circle cx={mapX(z.halfLife)} cy={mapY(R0 / 2)} r="4.5" fill="#22d3ee" />
              <text x={mapX(z.halfLife) + 6} y={mapY(R0 / 2) - 5} fill="#67e8f9" fontSize="9.5" fontFamily="monospace">
                t₁/₂={z.halfLife.toFixed(1)}s
              </text>

              {/* Probe point */}
              <circle cx={mapX(t)} cy={mapY(z.R_t)} r="5.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />

              <text x="260" y="213" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Time t (s)   [Completion t₁₀₀% = {z.completionTime.toFixed(1)} s]
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5">
              <span className="text-slate-400 font-mono">[R](t) Remaining</span>
              <div className="text-xl font-bold font-mono text-white mt-0.5">
                {z.R_t.toFixed(3)} M {z.completed && <span className="text-xs text-rose-300">(Depleted!)</span>}
              </div>
            </div>
            <div className="rounded-xl bg-[#050916] border border-cyan-500/25 p-3.5">
              <span className="text-cyan-300 font-mono flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Half-Life t₁/₂ = [R]₀/(2k)
              </span>
              <div className="text-lg font-bold font-mono text-cyan-300 mt-0.5">
                {z.halfLife.toFixed(2)} s
              </div>
            </div>
            <div className="rounded-xl bg-[#050916] border border-amber-500/25 p-3.5">
              <span className="text-amber-300 font-mono">100% Completion Time t₁₀₀% = [R]₀/k</span>
              <div className="text-lg font-bold font-mono text-amber-300 mt-0.5">
                {z.completionTime.toFixed(2)} s
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
