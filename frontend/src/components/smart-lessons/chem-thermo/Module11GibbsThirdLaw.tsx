import React, { useState } from 'react';
import { Sliders, Compass, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { computeGibbsEnergy } from './chemThermoEngine';

const REGIME_LABELS: Record<string, { label: string; color: string }> = {
  spontaneous_all_T: { label: 'Spontaneous at ALL Temperatures (ΔH < 0, ΔS > 0)', color: 'text-emerald-300' },
  nonspontaneous_all_T: { label: 'Non-Spontaneous at ALL T (ΔH > 0, ΔS < 0)', color: 'text-rose-300' },
  spontaneous_low_T: { label: 'Spontaneous Only at LOW T (< T_eq)', color: 'text-cyan-300' },
  spontaneous_high_T: { label: 'Spontaneous Only at HIGH T (> T_eq)', color: 'text-amber-300' },
  constant_deltaG: { label: 'Independent of T (ΔS = 0)', color: 'text-slate-300' },
};

export const Module11GibbsThirdLaw: React.FC = () => {
  const [deltaHKJ, setDeltaHKJ] = useState<number>(40);
  const [deltaSJK, setDeltaSJK] = useState<number>(100);
  const [tempK, setTempK] = useState<number>(300);

  const g = computeGibbsEnergy(deltaHKJ, deltaSJK, tempK);
  const reg = REGIME_LABELS[g.regime];

  // Plot ΔG(T) from T=50K to T=800K
  const tMin = 50;
  const tMax = 800;
  const gMin = -120;
  const gMax = 120;
  const mapX = (t: number) => 44 + ((t - tMin) / (tMax - tMin)) * 280;
  const mapY = (val: number) => 98 - (Math.max(gMin, Math.min(gMax, val)) / gMax) * 68;

  const gStart = computeGibbsEnergy(deltaHKJ, deltaSJK, tMin).deltaG_kJ_mol;
  const gEnd = computeGibbsEnergy(deltaHKJ, deltaSJK, tMax).deltaG_kJ_mol;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Compass className="w-4 h-4" />
          11.1 Third Law of Thermodynamics &amp; Gibbs Free Energy (<InlineMath math="G = H - TS" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          By the <strong className="text-white">Third Law of Thermodynamics</strong>, the entropy of any pure,
          perfectly ordered crystalline substance approaches zero at absolute zero (<InlineMath math="S(0\text{ K}) = 0" />),
          giving every substance a positive absolute standard molar entropy <InlineMath math="S_m^\circ(298\text{ K}) > 0" />.
          Combining system enthalpy and entropy defines <strong className="text-cyan-300">Gibbs free energy</strong>:
        </p>
        <BlockMath math={String.raw`G \equiv H - TS \implies \Delta G_{T,P} = \Delta H - T\Delta S = -T\Delta S_{\text{universe}}`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          At constant temperature and pressure: <InlineMath math="\Delta G < 0" /> means{' '}
          <strong className="text-emerald-300">spontaneous</strong>, <InlineMath math="\Delta G = 0" /> marks{' '}
          <strong className="text-cyan-300">equilibrium</strong>, and <InlineMath math="\Delta G > 0" /> is{' '}
          <strong className="text-rose-300">non-spontaneous</strong>. Furthermore,{' '}
          <InlineMath math="-\Delta G_{T,P}" /> equals the maximum useful non-<InlineMath math="PV" />{' '}
          (e.g., electrical) work extractable from the reaction!
        </p>
      </section>

      {/* Lab 11: Temperature-Dependent Gibbs Energy Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 11 · Gibbs Energy &amp; Crossover Temperature Studio
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Inspect <InlineMath math="\Delta G(T) = \Delta H - T\Delta S" /> Across All Four Sign Regimes
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 345 196" className="w-full h-auto">
              {/* Spontaneous region below ΔG = 0 */}
              <rect x="44" y="98" width="280" height="72" fill="rgba(16,185,129,0.08)" />
              <rect x="44" y="26" width="280" height="72" fill="rgba(244,63,94,0.06)" />
              <line x1="44" y1="26" x2="44" y2="170" stroke="#64748B" strokeWidth="1.5" />
              <line x1="44" y1="98" x2="328" y2="98" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="12" y="34" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">ΔG</text>
              <text x="12" y="101" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace">0</text>
              <text x="275" y="164" fill="#6EE7B7" fontSize="8.5" fontFamily="monospace">ΔG &lt; 0 Spont.</text>
              <text x="270" y="38" fill="#FDA4AF" fontSize="8.5" fontFamily="monospace">ΔG &gt; 0 Non-spont.</text>

              <line
                x1={mapX(tMin)}
                y1={mapY(gStart)}
                x2={mapX(tMax)}
                y2={mapY(gEnd)}
                stroke="#FBBF24"
                strokeWidth="3"
              />
              {g.thresholdIsPhysical && g.T_threshold_K !== null && g.T_threshold_K >= tMin && g.T_threshold_K <= tMax && (
                <>
                  <circle cx={mapX(g.T_threshold_K)} cy={98} r="5" fill="#38BDF8" />
                  <text x={mapX(g.T_threshold_K)} y="89" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="monospace">
                    T_eq={g.T_threshold_K.toFixed(0)}K
                  </text>
                </>
              )}
              <circle
                cx={mapX(tempK)}
                cy={mapY(g.deltaG_kJ_mol)}
                r="5.5"
                fill={g.feasibility === 'spontaneous' ? '#34D399' : '#FB7185'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3.5 text-xs">
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <div className="flex justify-between mb-1">
                  <span><InlineMath math="\Delta H" /></span>
                  <span className="font-mono text-amber-300 font-bold">{deltaHKJ} kJ</span>
                </div>
                <input type="range" min={-100} max={100} step={10} value={deltaHKJ} onChange={(e) => setDeltaHKJ(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span><InlineMath math="\Delta S" /></span>
                  <span className="font-mono text-cyan-300 font-bold">{deltaSJK} J/K</span>
                </div>
                <input type="range" min={-200} max={200} step={20} value={deltaSJK} onChange={(e) => setDeltaSJK(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Temp <InlineMath math="T" /></span>
                  <span className="font-mono text-emerald-300 font-bold">{tempK} K</span>
                </div>
                <input type="range" min={100} max={750} step={25} value={tempK} onChange={(e) => setTempK(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-2 font-mono">
              <div className={`text-xs font-bold ${reg.color}`}>{reg.label}</div>
              <div className="flex justify-between">
                <span className="text-slate-400">−TΔS contribution:</span>
                <span className="text-cyan-300">{(-g.T_deltaS_kJ_mol).toFixed(2)} kJ/mol</span>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-white/10">
                <span className="text-slate-300 font-bold">Resulting ΔG:</span>
                <span
                  className={`text-base font-extrabold ${
                    g.feasibility === 'spontaneous'
                      ? 'text-emerald-300'
                      : g.feasibility === 'equilibrium'
                      ? 'text-cyan-300'
                      : 'text-rose-300'
                  }`}
                >
                  {g.deltaG_kJ_mol >= 0 ? '+' : ''}
                  {g.deltaG_kJ_mol.toFixed(2)} kJ/mol ({g.feasibility})
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                {g.thresholdIsPhysical && g.T_threshold_K !== null
                  ? `Crossover Temperature T_eq = ΔH / ΔS = ${g.T_threshold_K.toFixed(1)} K`
                  : 'No physical crossover temperature at T > 0 K'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Representative Worked Example #4 */}
      <SolvedExampleCard
        title="Worked Example · Enthalpy–Entropy Balance & Crossover Temperature"
        principle="Set ΔG = ΔH − TΔS = 0 with consistent units (kJ vs J)."
        problem={String.raw`A reaction has $\Delta H^\circ = +40.0\text{ kJ mol}^{-1}$ and $\Delta S^\circ = +100\text{ J mol}^{-1}\text{K}^{-1}$. Find the equilibrium crossover temperature $T_{\text{eq}}$ and evaluate $\Delta G^\circ$ at $300\text{ K}$ vs $500\text{ K}$.`}
        steps={[
          {
            label: 'Convert ΔS° to kJ/(mol·K) and solve ΔH − TΔS = 0',
            content: String.raw`$$T_{\text{eq}} = \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{40.0\text{ kJ mol}^{-1}}{0.100\text{ kJ mol}^{-1}\text{K}^{-1}} = 400\text{ K}$$`,
          },
          {
            label: 'Evaluate ΔG° below and above 400 K',
            content: String.raw`$$T=300\text{ K}: \Delta G^\circ = 40 - 300(0.100) = +10.0\text{ kJ mol}^{-1}\ (\text{non-spontaneous})$$
$$T=500\text{ K}: \Delta G^\circ = 40 - 500(0.100) = -10.0\text{ kJ mol}^{-1}\ (\text{spontaneous})$$`,
          },
        ]}
        answer={String.raw`Crossover at $400\text{ K}$; spontaneous only above $400\text{ K}$ ($\Delta G_{300}=+10$, $\Delta G_{500}=-10\text{ kJ mol}^{-1}$).`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Kilojoule vs Joule Unit Mismatch:</strong> Dividing{' '}
          <InlineMath math="40\text{ kJ}" /> directly by <InlineMath math="100\text{ J/K}" /> gives{' '}
          <InlineMath math="0.4\text{ K}" /> instead of <InlineMath math="400\text{ K}" />! Always convert{' '}
          <InlineMath math="\Delta S" /> to <InlineMath math="\text{kJ/K}" /> or <InlineMath math="\Delta H" />{' '}
          to <InlineMath math="\text{J}" /> first.
        </p>
      </div>
    </div>
  );
};
