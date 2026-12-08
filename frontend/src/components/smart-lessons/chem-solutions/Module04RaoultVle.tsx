import React, { useState } from 'react';
import { Sliders, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { computeIdealBinaryVLE, computeIdealDewPressure } from './chemSolutionsEngine';

export const Module04RaoultVle: React.FC = () => {
  const [p1Deg, setP1Deg] = useState<number>(100);
  const [p2Deg, setP2Deg] = useState<number>(200);
  const [x2, setX2] = useState<number>(0.25);

  const vle = computeIdealBinaryVLE(p1Deg, p2Deg, x2);
  const dewAtY2 = computeIdealDewPressure(Math.max(1, p1Deg), Math.max(1, p2Deg), vle.y2);

  const maxP = Math.max(p1Deg, p2Deg, 50) * 1.08;
  const mapX = (x: number) => 42 + x * 280;
  const mapY = (p: number) => 165 - (p / maxP) * 135;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Layers className="w-4 h-4" />
          4.1 Raoult’s Law, Total Binary Pressure &amp; Vapour Enrichment (<InlineMath math="y_i" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          In an <strong className="text-white">ideal binary liquid solution</strong> of volatile components 1 and 2,
          each component’s equilibrium partial vapour pressure is proportional to its liquid mole fraction{' '}
          <InlineMath math="x_i" />:
        </p>
        <BlockMath math={String.raw`p_1 = x_1 p_1^\circ,\qquad p_2 = x_2 p_2^\circ,\qquad P = p_1 + p_2 = p_1^\circ + x_2(p_2^\circ - p_1^\circ)`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          By Dalton’s law, vapour-phase mole fractions <InlineMath math="y_i = p_i / P" /> always enrich the{' '}
          <strong className="text-cyan-300">more volatile component</strong> (<InlineMath math="p_2^\circ > p_1^\circ \implies y_2 > x_2" />),
          which underpins fractional distillation.
        </p>
      </section>

      {/* Lab 04: Vapour-Liquid Equilibrium Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 04 · Vapour–Liquid Equilibrium Studio
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Plot Live Raoult Partial Pressures, Linear <InlineMath math="P(x_2)" /> &amp; Vapour Enrichment <InlineMath math="y_2 > x_2" />
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 340 192" className="w-full h-auto">
              <line x1="42" y1="22" x2="42" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="165" x2="322" y2="165" stroke="#64748B" strokeWidth="1.5" />
              {/* p1 line */}
              <line x1={mapX(0)} y1={mapY(p1Deg)} x2={mapX(1)} y2={mapY(0)} stroke="#FBBF24" strokeWidth="2" strokeDasharray="4 3" />
              {/* p2 line */}
              <line x1={mapX(0)} y1={mapY(0)} x2={mapX(1)} y2={mapY(p2Deg)} stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 3" />
              {/* Total P line */}
              <line x1={mapX(0)} y1={mapY(p1Deg)} x2={mapX(1)} y2={mapY(p2Deg)} stroke="#34D399" strokeWidth="3" />
              <circle cx={mapX(x2)} cy={mapY(vle.P_total)} r="6" fill="#FFFFFF" stroke="#34D399" strokeWidth="2.5" />
              <text x="42" y="181" fill="#FBBF24" fontSize="9" fontFamily="monospace">x₂=0 (Pure 1)</text>
              <text x="255" y="181" fill="#38BDF8" fontSize="9" fontFamily="monospace">x₂=1 (Pure 2)</text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <div className="flex justify-between mb-1"><span>p₁° (kPa)</span><span className="font-mono text-amber-300">{p1Deg}</span></div>
                <input type="range" min={20} max={250} step={10} value={p1Deg} onChange={(e) => setP1Deg(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>p₂° (kPa)</span><span className="font-mono text-cyan-300">{p2Deg}</span></div>
                <input type="range" min={20} max={250} step={10} value={p2Deg} onChange={(e) => setP2Deg(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Liquid x₂</span><span className="font-mono text-emerald-300">{x2.toFixed(2)}</span></div>
                <input type="range" min={0} max={1} step={0.05} value={x2} onChange={(e) => setX2(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#060916] p-4 font-mono space-y-1.5">
              <div className="flex justify-between">
                <span>p₁ = {vle.p1.toFixed(1)} kPa · p₂ = {vle.p2.toFixed(1)} kPa</span>
                <strong className="text-emerald-300">P = {vle.P_total.toFixed(1)} kPa</strong>
              </div>
              <div className="flex justify-between">
                <span>Liquid (x₁, x₂): ({vle.x1.toFixed(2)}, {vle.x2.toFixed(2)})</span>
                <strong className="text-cyan-300">Vapour (y₁, y₂): ({vle.y1.toFixed(2)}, {vle.y2.toFixed(2)})</strong>
              </div>
              <div className="text-[11px] text-amber-200 pt-1 border-t border-white/10">
                Dew-pressure check at y₂: P_dew = {dewAtY2.toFixed(1)} kPa (exact match with bubble P!).
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · <InlineMath math="y_2" /> vs <InlineMath math="x_2" /> Inversion:</strong>{' '}
          Remember <InlineMath math="x_2" /> governs bubble pressure (<InlineMath math="P = x_1 p_1^\circ + x_2 p_2^\circ" />),
          whereas <InlineMath math="y_2" /> governs dew pressure (<InlineMath math="1/P = y_1/p_1^\circ + y_2/p_2^\circ" />)!
        </p>
      </div>
    </div>
  );
};
