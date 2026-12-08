import React, { useState } from 'react';
import { Sliders, Flame, FlaskConical, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { computeBombCalorimetry, computeCoffeeCupCalorimetry } from './chemThermoEngine';

type CalorimeterMode = 'bomb' | 'coffeecup';

export const Module03FirstLawCalorimetry: React.FC = () => {
  const [calMode, setCalMode] = useState<CalorimeterMode>('bomb');
  const [cCalKJ, setCCalKJ] = useState<number>(8.0);
  const [deltaTBomb, setDeltaTBomb] = useState<number>(2.5);
  const [nBomb, setNBomb] = useState<number>(0.1);
  const [deltaNGas, setDeltaNGas] = useState<number>(-2);

  const [massSolG, setMassSolG] = useState<number>(100);
  const [cSolJG, setCSolJG] = useState<number>(4.18);
  const [deltaTCup, setDeltaTCup] = useState<number>(5.0);
  const [nCup, setNCup] = useState<number>(0.05);

  const bomb = computeBombCalorimetry({
    C_cal_kJ_K: cCalKJ,
    deltaT_K: deltaTBomb,
    n_extent_mol: nBomb,
    deltaNGas,
    T_K: 298.15,
  });

  const cup = computeCoffeeCupCalorimetry({
    m_solution_g: massSolG,
    c_solution_J_gK: cSolJG,
    deltaT_K: deltaTCup,
    n_extent_mol: nCup,
  });

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      {/* Section 1: First Law, Enthalpy H = U + PV and Δn_g RT */}
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Flame className="w-4 h-4" />
          3.1 First Law, Enthalpy (<InlineMath math="H = U + PV" />) &amp; Relating <InlineMath math="\Delta H" /> to <InlineMath math="\Delta U" />
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Under constant-volume conditions (a rigid vessel, <InlineMath math="\Delta V = 0 \implies w = 0" />),
          heat exchanged equals internal energy change: <InlineMath math="q_V = \Delta U" />. Because most
          bench-top chemistry runs in vessels open to constant atmospheric pressure, we define{' '}
          <strong className="text-white">enthalpy (<InlineMath math="H" />)</strong> as a composite state
          function:
        </p>
        <BlockMath math={String.raw`H \equiv U + PV \implies \Delta H = \Delta U + \Delta(PV) = q_P \quad (\text{constant } P,\ \text{PV work only})`} />
        <p className="text-[14px] leading-relaxed text-[#B5C1D6]">
          For a chemical reaction involving gases approximated as ideal at constant temperature{' '}
          <InlineMath math="T" />, solids and liquids contribute negligibly to <InlineMath math="\Delta(PV)" />,
          giving the cornerstone conversion formula:
        </p>
        <BlockMath math={String.raw`\Delta H = \Delta U + \Delta n_g RT, \qquad \Delta n_g = \sum n_{\text{products(g)}} - \sum n_{\text{reactants(g)}}`} />
      </section>

      {/* Section 2: Bomb vs Coffee-Cup Comparison */}
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
          <FlaskConical className="w-4 h-4" />
          3.2 Bomb Calorimetry (<InlineMath math="q_V = \Delta U" />) vs Coffee-Cup Calorimetry (<InlineMath math="q_P = \Delta H" />)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4 space-y-2">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Bomb Calorimeter (Constant Volume)
            </h4>
            <BlockMath math={String.raw`q_{\text{rxn}} = -(C_{\text{cal}})\,\Delta T = n\,\Delta_r U`} />
            <p className="text-xs leading-relaxed text-slate-300">
              Combustion runs inside a heavy-walled rigid steel bomb submerged in water. Heat released raises
              the apparatus temperature by <InlineMath math="\Delta T > 0" />, so{' '}
              <InlineMath math="q_{\text{rxn}} = -q_{\text{cal}} < 0" />. Use <InlineMath math="\Delta n_g RT" />{' '}
              afterward to obtain <InlineMath math="\Delta_r H" />.
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4 space-y-2">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Coffee-Cup Calorimeter (Constant Pressure)
            </h4>
            <BlockMath math={String.raw`q_{\text{rxn}} = -(m\,c + C_{\text{cal}})\,\Delta T = n\,\Delta_r H`} />
            <p className="text-xs leading-relaxed text-slate-300">
              Aqueous neutralization, dissolution, and displacement reactions occur at constant atmospheric
              pressure inside an insulated cup. Never double-count water if <InlineMath math="C_{\text{cal}}" />{' '}
              already includes the calorimeter + water bath!
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Digital Calorimetry Lab */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 03 · Digital Calorimetry Laboratory
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Simulate Constant-Volume Bomb &amp; Constant-Pressure Solution Calorimetry
            </h3>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setCalMode('bomb')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                calMode === 'bomb'
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              Bomb Calorimeter (<InlineMath math="q_V" />)
            </button>
            <button
              type="button"
              onClick={() => setCalMode('coffeecup')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                calMode === 'coffeecup'
                  ? 'bg-cyan-500 text-black border-cyan-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              Coffee-Cup (<InlineMath math="q_P" />)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* SVG Calorimeter Apparatus */}
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 280 220" className="w-full h-auto">
              {/* Outer insulated vessel */}
              <rect x="44" y="34" width="170" height="162" rx="14" fill="#0B132B" stroke="#475569" strokeWidth="6" />
              {/* Liquid / water bath */}
              <rect
                x="50"
                y="72"
                width="158"
                height="118"
                rx="8"
                fill={
                  (calMode === 'bomb' ? deltaTBomb : deltaTCup) >= 0
                    ? 'rgba(245,158,11,0.18)'
                    : 'rgba(56,189,248,0.18)'
                }
              />
              {calMode === 'bomb' ? (
                <>
                  {/* Rigid Steel Bomb */}
                  <rect x="92" y="102" width="74" height="70" rx="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="2.5" />
                  <circle cx="129" cy="138" r="14" fill="#F97316" opacity="0.7" />
                  <text x="129" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="bold">
                    BOMB
                  </text>
                  <text x="129" y="92" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
                    ΔV = 0 (Rigid)
                  </text>
                </>
              ) : (
                <>
                  {/* Styrofoam Lid + Magnetic Stirrer */}
                  <rect x="40" y="28" width="178" height="10" rx="4" fill="#CBD5E1" />
                  <rect x="108" y="176" width="42" height="8" rx="4" fill="#F8FAFC" />
                  <text x="129" y="132" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
                    P = const (1 atm)
                  </text>
                </>
              )}

              {/* Digital Thermometer */}
              <rect x="226" y="42" width="38" height="148" rx="8" fill="#0F172A" stroke="#334155" />
              <text x="245" y="64" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                ΔT
              </text>
              <text
                x="245"
                y="84"
                textAnchor="middle"
                fill={(calMode === 'bomb' ? deltaTBomb : deltaTCup) >= 0 ? '#FBBF24' : '#38BDF8'}
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {(calMode === 'bomb' ? deltaTBomb : deltaTCup) >= 0 ? '+' : ''}
                {(calMode === 'bomb' ? deltaTBomb : deltaTCup).toFixed(1)}K
              </text>
              <rect
                x="241"
                y={Math.max(96, 145 - (calMode === 'bomb' ? deltaTBomb : deltaTCup) * 4)}
                width="8"
                height={Math.min(72, Math.max(12, 32 + (calMode === 'bomb' ? deltaTBomb : deltaTCup) * 4))}
                rx="4"
                fill={(calMode === 'bomb' ? deltaTBomb : deltaTCup) >= 0 ? '#FB7185' : '#38BDF8'}
              />
            </svg>
          </div>

          {/* Sliders & Calculated Output */}
          <div className="lg:col-span-7 space-y-3.5 text-xs">
            {calMode === 'bomb' ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span><InlineMath math="C_{\text{cal}}" /> (kJ/K)</span>
                      <span className="font-mono text-amber-300 font-bold">{cCalKJ.toFixed(1)} kJ/K</span>
                    </div>
                    <input type="range" min={2} max={15} step={0.5} value={cCalKJ} onChange={(e) => setCCalKJ(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span><InlineMath math="\Delta T" /> (K)</span>
                      <span className="font-mono text-rose-300 font-bold">+{deltaTBomb.toFixed(1)} K</span>
                    </div>
                    <input type="range" min={0.5} max={8} step={0.5} value={deltaTBomb} onChange={(e) => setDeltaTBomb(parseFloat(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Reactant <InlineMath math="n" /> (mol)</span>
                      <span className="font-mono text-cyan-300 font-bold">{nBomb.toFixed(2)} mol</span>
                    </div>
                    <input type="range" min={0.05} max={0.5} step={0.05} value={nBomb} onChange={(e) => setNBomb(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Gas change <InlineMath math="\Delta n_g" /></span>
                      <span className="font-mono text-emerald-300 font-bold">{deltaNGas} mol</span>
                    </div>
                    <input type="range" min={-4} max={4} step={1} value={deltaNGas} onChange={(e) => setDeltaNGas(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-white/10 bg-[#060916] p-3">
                    <div className="text-[10px] uppercase text-slate-400">Heat <InlineMath math="q_{\text{rxn}}" /></div>
                    <div className="text-base font-mono font-bold text-rose-300 mt-0.5">{bomb.q_rxn_kJ.toFixed(2)} kJ</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#060916] p-3">
                    <div className="text-[10px] uppercase text-slate-400"><InlineMath math="\Delta_r U" /> (298 K)</div>
                    <div className="text-base font-mono font-bold text-amber-300 mt-0.5">{bomb.deltaU_kJ_mol?.toFixed(1)} kJ/mol</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#060916] p-3">
                    <div className="text-[10px] uppercase text-slate-400"><InlineMath math="\Delta_r H" /> (<InlineMath math="+\Delta n_g RT" />)</div>
                    <div className="text-base font-mono font-bold text-cyan-300 mt-0.5">{bomb.deltaH_kJ_mol?.toFixed(2)} kJ/mol</div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Solution mass <InlineMath math="m" /></span>
                      <span className="font-mono text-cyan-300 font-bold">{massSolG} g</span>
                    </div>
                    <input type="range" min={50} max={300} step={25} value={massSolG} onChange={(e) => setMassSolG(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Specific heat <InlineMath math="c" /></span>
                      <span className="font-mono text-slate-200 font-bold">{cSolJG.toFixed(2)} J/g·K</span>
                    </div>
                    <input type="range" min={3.5} max={4.2} step={0.02} value={cSolJG} onChange={(e) => setCSolJG(parseFloat(e.target.value))} className="w-full accent-slate-300 cursor-pointer" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Temp change <InlineMath math="\Delta T" /></span>
                      <span className={`font-mono font-bold ${deltaTCup >= 0 ? 'text-rose-300' : 'text-cyan-300'}`}>
                        {deltaTCup >= 0 ? '+' : ''}
                        {deltaTCup.toFixed(1)} K
                      </span>
                    </div>
                    <input type="range" min={-8} max={12} step={0.5} value={deltaTCup} onChange={(e) => setDeltaTCup(parseFloat(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>Extent <InlineMath math="n" /> (mol)</span>
                      <span className="font-mono text-amber-300 font-bold">{nCup.toFixed(2)} mol</span>
                    </div>
                    <input type="range" min={0.02} max={0.2} step={0.01} value={nCup} onChange={(e) => setNCup(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-white/10 bg-[#060916] p-3">
                    <div className="text-[10px] uppercase text-slate-400"><InlineMath math="q_{\text{sol}} = mc\Delta T" /></div>
                    <div className="text-base font-mono font-bold text-slate-200 mt-0.5">{cup.q_sol_J.toFixed(0)} J</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#060916] p-3">
                    <div className="text-[10px] uppercase text-slate-400"><InlineMath math="q_{\text{rxn}} = -q_{\text{sol}}" /></div>
                    <div className={`text-base font-mono font-bold mt-0.5 ${cup.q_rxn_J < 0 ? 'text-rose-300' : 'text-emerald-300'}`}>
                      {cup.q_rxn_J.toFixed(0)} J
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#060916] p-3">
                    <div className="text-[10px] uppercase text-slate-400">Molar <InlineMath math="\Delta_r H" /></div>
                    <div className="text-base font-mono font-bold text-cyan-300 mt-0.5">{cup.deltaH_kJ_mol?.toFixed(1)} kJ/mol</div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Representative Worked Example #1 */}
      <SolvedExampleCard
        title="Worked Example · Bomb Calorimetry & ΔH Conversion"
        principle="q_rxn = -C_cal ΔT = n Δ_r U, and Δ_r H = Δ_r U + Δn_g RT"
        problem={String.raw`Combustion of $0.10\text{ mol}$ of an organic compound ($\Delta n_g = -2$) in a bomb calorimeter of heat capacity $C_{\text{cal}} = 8.0\text{ kJ K}^{-1}$ raises the temperature by $\Delta T = +2.5\text{ K}$ at $298.15\text{ K}$. Find $\Delta_r U$ and $\Delta_r H$.`}
        steps={[
          {
            label: 'Heat absorbed by calorimeter & released by reaction',
            content: String.raw`$$q_{\text{cal}} = C_{\text{cal}}\Delta T = 8.0 \times 2.5 = +20.0\text{ kJ} \implies q_{\text{rxn}} = -20.0\text{ kJ}$$`,
          },
          {
            label: 'Molar internal energy change at constant volume',
            content: String.raw`$$\Delta_r U = \frac{q_{\text{rxn}}}{n} = \frac{-20.0}{0.10} = -200.0\text{ kJ mol}^{-1}$$`,
          },
          {
            label: 'Convert ΔrU to ΔrH using Δng = −2',
            content: String.raw`$$\Delta n_g RT = (-2)(0.008314)(298.15) = -4.96\text{ kJ mol}^{-1} \implies \Delta_r H = -200.0 - 4.96 = -204.96\text{ kJ mol}^{-1}$$`,
          },
        ]}
        answer={String.raw`$\Delta_r U = -200.0\text{ kJ mol}^{-1}$ and $\Delta_r H = -204.96\text{ kJ mol}^{-1}$`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Condensed Phases in <InlineMath math="\Delta n_g" />:</strong>{' '}
          Never include <InlineMath math="(s)" />, <InlineMath math="(l)" />, or <InlineMath math="(aq)" />{' '}
          species in <InlineMath math="\Delta n_g" />! For example, in{' '}
          <InlineMath math={String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \to \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l)`} />,{' '}
          <InlineMath math={String.raw`\Delta n_g = 1 - (1 + 2) = -2`} /> (since water is liquid at 298 K).
        </p>
      </div>
    </div>
  );
};
