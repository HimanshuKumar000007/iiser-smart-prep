import React, { useState } from 'react';
import { Thermometer, TrendingUp } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import {
  computeBoltzmannActivationFraction,
  maxwellBoltzmannEnergyDensity,
} from './chemKineticsEngine';

export const Module07TemperatureBoltzmann: React.FC = () => {
  const [T1, setT1] = useState<number>(300);
  const [T2, setT2] = useState<number>(310);
  const [Ea, setEa] = useState<number>(55); // kJ/mol

  const frac1 = computeBoltzmannActivationFraction(Ea, T1);
  const frac2 = computeBoltzmannActivationFraction(Ea, T2);
  const ratio = frac2 / Math.max(1e-300, frac1);

  // Sample Maxwell-Boltzmann curves from E = 0.5 to 30 kJ/mol scaled smoothly for visualization
  const maxE = 25;
  const mapX = (e: number) => 55 + (e / maxE) * 405;
  const maxYDensity = Math.max(
    maxwellBoltzmannEnergyDensity(1.5, T1),
    maxwellBoltzmannEnergyDensity(1.5, T2),
    0.05
  );
  const mapY = (d: number) => 195 - (d / (maxYDensity * 1.1)) * 160;

  const curveT1: string[] = [];
  const curveT2: string[] = [];
  for (let e = 0.2; e <= maxE; e += 0.5) {
    curveT1.push(`${mapX(e).toFixed(1)},${mapY(maxwellBoltzmannEnergyDensity(e, T1)).toFixed(1)}`);
    curveT2.push(`${mapX(e).toFixed(1)},${mapY(maxwellBoltzmannEnergyDensity(e, T2)).toFixed(1)}`);
  }

  const thresholdPlotE = Math.min(23, Math.max(4, Ea / 4));

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          7.1 Why a 10 K Rise Doubles Reaction Rate: The Maxwell–Boltzmann Energy Tail
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Empirically, most moderate-barrier reactions show a <strong className="text-amber-300">temperature coefficient</strong>{' '}
          <InlineMath math={String.raw`\mu = k_{T+10} / k_T \approx 2\text{ to }3`} />. Why does a modest 3% Kelvin jump from <InlineMath math={String.raw`300\ \text{K}`} /> to <InlineMath math={String.raw`310\ \text{K}`} /> double reaction rate when average speed <InlineMath math={String.raw`\propto \sqrt{T}`} /> rises by less than 1.7%?
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`f(E \ge E_a) \approx \exp\!\left(-\frac{E_a}{RT}\right)`} />
          <p className="text-xs text-slate-300 text-center">
            Only molecules in the high-energy tail exceeding activation energy <InlineMath math="E_a" /> can surmount the reaction barrier; because <InlineMath math={String.raw`e^{-E_a/(RT)}`} /> sits in an exponential tail, flattening the Maxwell–Boltzmann distribution slightly to the right multiplies the active tail area by ~2–3×!
          </p>
        </div>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Thermometer className="w-5 h-5 text-amber-400" />
            Maxwell–Boltzmann Energy Distribution &amp; Threshold Shift Visualizer
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-cyan-300">Lower Temperature T₁</span>
              <span className="font-mono font-bold text-white">{T1} K</span>
            </div>
            <input type="range" min={250} max={450} step={5} value={T1} onChange={(e) => setT1(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-amber-300">Higher Temperature T₂</span>
              <span className="font-mono font-bold text-white">{T2} K</span>
            </div>
            <input type="range" min={260} max={500} step={5} value={T2} onChange={(e) => setT2(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-emerald-300">Activation Barrier E_a</span>
              <span className="font-mono font-bold text-white">{Ea} kJ/mol</span>
            </div>
            <input type="range" min={20} max={120} step={5} value={Ea} onChange={(e) => setEa(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 500 220" className="w-full h-auto">
              <line x1="55" y1="25" x2="55" y2="195" stroke="#64748b" strokeWidth="1.5" />
              <line x1="55" y1="195" x2="465" y2="195" stroke="#64748b" strokeWidth="1.5" />

              <polyline fill="none" stroke="#22d3ee" strokeWidth="2.5" points={curveT1.join(' ')} />
              <polyline fill="none" stroke="#f59e0b" strokeWidth="2.5" points={curveT2.join(' ')} />

              <line x1={mapX(thresholdPlotE)} y1="35" x2={mapX(thresholdPlotE)} y2="195" stroke="#10b981" strokeDasharray="4 3" strokeWidth="2" />
              <text x={mapX(thresholdPlotE) + 5} y="48" fill="#34d399" fontSize="10" fontWeight="bold">
                Threshold E_a ({Ea} kJ/mol) →
              </text>

              <text x="355" y="42" fill="#22d3ee" fontSize="10" fontWeight="bold">— T₁ = {T1} K</text>
              <text x="355" y="56" fill="#f59e0b" fontSize="10" fontWeight="bold">— T₂ = {T2} K (broader peak, larger tail)</text>
              <text x="260" y="213" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Molecular Kinetic Energy E (kJ mol⁻¹ scaled)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-cyan-500/25 p-3.5">
              <div className="text-cyan-300 font-mono">Active Fraction exp(−E_a / RT₁)</div>
              <div className="text-base font-bold font-mono text-white mt-0.5">{frac1.toExponential(3)}</div>
            </div>
            <div className="rounded-xl bg-[#050916] border border-amber-500/25 p-3.5">
              <div className="text-amber-300 font-mono">Active Fraction exp(−E_a / RT₂)</div>
              <div className="text-base font-bold font-mono text-white mt-0.5">{frac2.toExponential(3)}</div>
            </div>
            <div className="rounded-xl bg-[#050916] border border-emerald-500/30 p-3.5 flex items-center justify-between">
              <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" /> Factor k₂ / k₁
              </span>
              <span className="text-xl font-extrabold font-mono text-emerald-300">{ratio.toFixed(2)}×</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
