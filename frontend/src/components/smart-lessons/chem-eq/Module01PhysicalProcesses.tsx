import React, { useState } from 'react';
import { Sliders, Droplets, AlertTriangle, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  computeWaterVapourPressure,
  computeHenrysLawMoleFraction,
} from './chemEqEngine';

type PhysMode = 'solid_liquid' | 'liquid_vapour' | 'dissolution' | 'gas_solubility';

export const Module01PhysicalProcesses: React.FC = () => {
  const [mode, setMode] = useState<PhysMode>('liquid_vapour');
  const [tempC, setTempC] = useState<number>(25);
  const [extPressAtm, setExtPressAtm] = useState<number>(1.0);
  const [gasPressureBar, setGasPressureBar] = useState<number>(2.0);
  const [liquidRemainingPct, setLiquidRemainingPct] = useState<number>(60);

  const vp = computeWaterVapourPressure(tempC);
  const khO2Bar = 4.34e4; // O2 in water at 298 K (bar, mole fraction convention)
  const xGas = computeHenrysLawMoleFraction(gasPressureBar, khO2Bar);
  const boilsAtExt = vp.P_atm >= extPressAtm;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Droplets className="w-4 h-4" />
          1.1 Dynamic Physical Equilibria &amp; Vapour Pressure
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Physical equilibrium arises when a substance or solute redistributes between two physical states
          or phases at <strong className="text-white">equal opposing rates</strong> inside a closed vessel so
          macroscopic properties (<InlineMath math="P, T, C" />) remain stationary despite continuous molecular
          traffic:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">
              Solid–Liquid (<InlineMath math="\text{H}_2\text{O}(s) \rightleftharpoons \text{H}_2\text{O}(l)" />)
            </div>
            <p className="text-slate-300 leading-relaxed">
              Rate of melting equals rate of freezing at the normal melting point (<InlineMath math="273.15\text{ K}" />{' '}
              near <InlineMath math="1\text{ atm}" />). Melting temperature shifts slightly with applied pressure.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">
              Liquid–Vapour (<InlineMath math="\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)" />)
            </div>
            <p className="text-slate-300 leading-relaxed">
              Equilibrium vapour pressure increases steeply with temperature and depends on intermolecular
              attractions—NOT on liquid volume or surface area while condensed liquid remains. Boiling occurs
              when <InlineMath math="P_{\text{vap}} = P_{\text{ext}}" />.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">
              Solid–Vapour &amp; Solid–Solution (<InlineMath math="\text{I}_2(s) \rightleftharpoons \text{I}_2(g)" />)
            </div>
            <p className="text-slate-300 leading-relaxed">
              Sublimation equals deposition at constant vapour pressure. In saturated{' '}
              <InlineMath math="\text{Solute}(s) \rightleftharpoons \text{Solute}(aq)" />, dissolution rate equals
              crystallization rate; supersaturated solutions are metastable, not equilibrium states.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-violet-300">
              Gas Dissolution — Henry’s Law (<InlineMath math="X(g) \rightleftharpoons X(aq)" />)
            </div>
            <BlockMath math={String.raw`p_X = K_H\,x_X \implies x_X = \frac{p_X}{K_H}`} />
            <p className="text-slate-300 leading-relaxed">
              At fixed <InlineMath math="T" />, dissolved gas mole fraction <InlineMath math="x_X" /> scales
              linearly with partial pressure <InlineMath math="p_X" /> (Henry’s constant{' '}
              <InlineMath math="K_H" /> increases with <InlineMath math="T" /> for most aqueous gases).
            </p>
          </div>
        </div>
      </section>

      {/* Lab 01: Physical Equilibrium Simulator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 01 · Physical Equilibrium Simulator
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Explore Phase Coexistence, Antoine Vapour Pressure &amp; Henry’s Law Solubility
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['solid_liquid', 'Solid–Liquid'],
                ['liquid_vapour', 'Liquid–Vapour'],
                ['dissolution', 'Dissolution'],
                ['gas_solubility', 'Gas Solubility'],
              ] as [PhysMode, string][]
            ).map(([m, lbl]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  mode === m
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 340 190" className="w-full h-auto">
              <rect x="30" y="18" width="280" height="154" rx="14" fill="#0B132B" stroke="#475569" strokeWidth="2.5" />
              {/* Lower phase (solid/liquid) */}
              <rect
                x="33"
                y={170 - liquidRemainingPct * 0.85}
                width="274"
                height={Math.max(10, liquidRemainingPct * 0.85)}
                rx="8"
                fill={mode === 'solid_liquid' ? 'rgba(147,197,253,0.22)' : 'rgba(56,189,248,0.20)'}
              />
              {/* Opposing flux arrows */}
              <path d="M130 112 L130 62" stroke="#FBBF24" strokeWidth="2.5" />
              <polygon points="130,54 125,64 135,64" fill="#FBBF24" />
              <path d="M210 58 L210 108" stroke="#34D399" strokeWidth="2.5" />
              <polygon points="210,116 205,106 215,106" fill="#34D399" />

              <text x="170" y="38" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                {mode === 'solid_liquid'
                  ? 'H₂O(s) ⇌ H₂O(l) at 273.15 K'
                  : mode === 'liquid_vapour'
                  ? `P_vap(H₂O, ${tempC}°C) = ${vp.P_mmHg.toFixed(1)} mmHg`
                  : mode === 'dissolution'
                  ? 'Rate_dissolution = Rate_crystallization'
                  : `P(O₂) = ${gasPressureBar.toFixed(1)} bar → x(O₂) = ${xGas.toExponential(2)}`}
              </text>
              <text x="112" y="88" textAnchor="end" fill="#FBBF24" fontSize="9" fontFamily="monospace">
                Forward
              </text>
              <text x="228" y="88" fill="#34D399" fontSize="9" fontFamily="monospace">
                Reverse
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3.5">
            {mode === 'liquid_vapour' && (
              <>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Temperature <InlineMath math="T" /></span>
                    <span className="font-mono text-amber-300 font-bold">{tempC} °C</span>
                  </div>
                  <input type="range" min={0} max={110} step={5} value={tempC} onChange={(e) => setTempC(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>External <InlineMath math="P_{\text{ext}}" /></span>
                      <span className="font-mono text-cyan-300 font-bold">{extPressAtm.toFixed(2)} atm</span>
                    </div>
                    <input type="range" min={0.4} max={1.5} step={0.1} value={extPressAtm} onChange={(e) => setExtPressAtm(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Liquid Present</span>
                      <span className="font-mono text-emerald-300 font-bold">{liquidRemainingPct}%</span>
                    </div>
                    <input type="range" min={20} max={80} step={10} value={liquidRemainingPct} onChange={(e) => setLiquidRemainingPct(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060916] p-3.5 font-mono space-y-1">
                  <div>Equilibrium P_vap: <strong className="text-amber-300">{vp.P_mmHg.toFixed(1)} mmHg ({vp.P_bar.toFixed(3)} bar)</strong></div>
                  <div>
                    Boiling Status:{' '}
                    <strong className={boilsAtExt ? 'text-rose-300' : 'text-cyan-300'}>
                      {boilsAtExt ? 'BOILING (P_vap ≥ P_ext)' : 'Closed-Vessel Vapour Equilibrium'}
                    </strong>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Changing liquid volume ({liquidRemainingPct}%) leaves P_vap invariant at constant T while liquid coexists.
                  </div>
                </div>
              </>
            )}

            {mode === 'gas_solubility' && (
              <>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>O₂ Partial Pressure <InlineMath math="p_{\text{O}_2}" /> (298 K)</span>
                    <span className="font-mono text-amber-300 font-bold">{gasPressureBar.toFixed(1)} bar</span>
                  </div>
                  <input type="range" min={0.2} max={5.0} step={0.2} value={gasPressureBar} onChange={(e) => setGasPressureBar(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060916] p-3.5 font-mono space-y-1">
                  <div>Henry Constant K_H (O₂, 298 K): <strong className="text-cyan-300">4.34 × 10⁴ bar</strong></div>
                  <div>Dissolved Mole Fraction x(O₂): <strong className="text-emerald-300">{xGas.toExponential(3)}</strong></div>
                  <div className="text-[11px] text-slate-400">Approx. Molarity in water: {(xGas * 55.5 * 1000).toFixed(2)} mmol/L</div>
                </div>
              </>
            )}

            {(mode === 'solid_liquid' || mode === 'dissolution') && (
              <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-2">
                <div className="font-bold text-white">
                  {mode === 'solid_liquid' ? 'Dynamic Solid–Liquid Balance' : 'Dynamic Saturated Dissolution'}
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {mode === 'solid_liquid'
                    ? 'Equal microscopic melting and freezing fluxes maintain fixed ice and liquid masses at 273.15 K (1 atm). Neither rate is zero!'
                    : 'Adding extra solid solute to an already saturated solution leaves dissolved concentration invariant because crystallization and dissolution remain dynamically matched.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
          <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-rose-300">Exam Trap · Equal Rates ≠ Equal Amounts:</strong> Physical
            equilibrium guarantees equal <em>rates</em> of forward and reverse transitions, NOT equal masses or
            volumes of the two coexisting phases.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 flex gap-3 items-start">
          <Zap className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong className="text-amber-300">Standard vs Normal Boiling Point:</strong> Water boils at{' '}
            <InlineMath math="100\,^\circ\text{C}" /> (<InlineMath math="373.15\text{ K}" />) at{' '}
            <InlineMath math="1\text{ atm}" /> (normal b.p.), and at <InlineMath math="99.6\,^\circ\text{C}" />{' '}
            at <InlineMath math="1\text{ bar}" /> (standard b.p.)!
          </p>
        </div>
      </div>
    </div>
  );
};
