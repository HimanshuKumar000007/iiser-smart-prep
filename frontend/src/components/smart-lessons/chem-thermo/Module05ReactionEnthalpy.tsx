import React, { useState } from 'react';
import { Sliders, Flame, ArrowDownUp, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export const Module05ReactionEnthalpy: React.FC = () => {
  const [multiplier, setMultiplier] = useState<number>(1);
  const [reversed, setReversed] = useState<boolean>(false);
  const [waterState, setWaterState] = useState<'l' | 'g'>('l');

  // Base: H2(g) + 1/2 O2(g) -> H2O(l) has ΔH° = -285.8 kJ/mol; H2O(g) has ΔH° = -241.8 kJ/mol
  const baseDeltaH = waterState === 'l' ? -285.8 : -241.8;
  const effectiveDeltaH = (reversed ? -1 : 1) * multiplier * baseDeltaH;

  const h2Coeff = multiplier;
  const o2Coeff = 0.5 * multiplier;
  const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : `${n.toFixed(1)}`);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Flame className="w-4 h-4" />
          5.1 Standard Reaction Enthalpy (<InlineMath math="\Delta_r H^\circ" />) &amp; Thermochemical Rules
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          The <strong className="text-white">standard enthalpy of reaction (<InlineMath math="\Delta_r H^\circ" />)</strong>{' '}
          is the enthalpy change when stoichiometric amounts of reactants in their{' '}
          <strong className="text-cyan-300">standard states</strong> (pure solid/liquid, gas at{' '}
          <InlineMath math="1\text{ bar}" />, or <InlineMath math="1\text{ M}" /> aqueous solution, typically at{' '}
          <InlineMath math="298.15\text{ K}" />) convert completely into products in their standard states:
        </p>
        <BlockMath math={String.raw`\Delta_r H^\circ = \sum \nu_p H_m^\circ(\text{products}) - \sum \nu_r H_m^\circ(\text{reactants})`} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 space-y-1">
            <div className="font-bold text-amber-300">Rule 1 · Physical States Are Mandatory</div>
            <p className="text-slate-300 leading-relaxed">
              <InlineMath math={String.raw`\text{H}_2\text{O}(l)`} /> vs <InlineMath math={String.raw`\text{H}_2\text{O}(g)`} />{' '}
              differ in enthalpy by <InlineMath math={String.raw`\Delta_{\text{vap}}H^\circ = +44.0\text{ kJ mol}^{-1}`} />.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 space-y-1">
            <div className="font-bold text-cyan-300">Rule 2 · Scaling Multiplies ΔH</div>
            <p className="text-slate-300 leading-relaxed">
              Multiplying every coefficient in an equation by factor <InlineMath math="k" /> multiplies{' '}
              <InlineMath math="\Delta_r H^\circ" /> by <InlineMath math="k" /> because enthalpy is extensive.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 space-y-1">
            <div className="font-bold text-emerald-300">Rule 3 · Reversal Flips Sign</div>
            <p className="text-slate-300 leading-relaxed">
              Reversing reactants and products keeps the magnitude identical and reverses the sign:{' '}
              <InlineMath math={String.raw`\Delta H_{\text{rev}} = -\Delta H_{\text{fwd}}`} />.
            </p>
          </div>
        </div>
      </section>

      {/* Lab 05: Thermochemical Equation & Enthalpy Profile Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 05 · Reaction Enthalpy Profile Studio
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Scale, Reverse &amp; Switch Product Phase in Real Time
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setReversed((r) => !r)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                reversed
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
              }`}
            >
              <ArrowDownUp className="w-3.5 h-3.5" />
              {reversed ? 'Reversed (Endothermic)' : 'Reverse Equation'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* SVG Enthalpy Level Diagram */}
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 340 200" className="w-full h-auto">
              <line x1="36" y1="20" x2="36" y2="180" stroke="#64748B" strokeWidth="1.5" />
              <line x1="36" y1="180" x2="320" y2="180" stroke="#64748B" strokeWidth="1.5" />
              <text x="12" y="28" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                H
              </text>
              <text x="180" y="195" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                Reaction Coordinate
              </text>

              {(() => {
                const isExo = effectiveDeltaH < 0;
                const yStart = isExo ? 64 : 138;
                const yEnd = isExo ? 138 : 64;
                return (
                  <>
                    <line x1="56" y1={yStart} x2="128" y2={yStart} stroke="#FBBF24" strokeWidth="3" />
                    <line x1="212" y1={yEnd} x2="294" y2={yEnd} stroke="#38BDF8" strokeWidth="3" />
                    <path
                      d={`M 128 ${yStart} Q 170 22 212 ${yEnd}`}
                      fill="none"
                      stroke="#94A3B8"
                      strokeDasharray="4 3"
                      strokeWidth="1.8"
                    />
                    {/* Net ΔH Arrow */}
                    <line
                      x1="170"
                      y1={yStart}
                      x2="170"
                      y2={yEnd + (isExo ? -6 : 6)}
                      stroke={isExo ? '#FB7185' : '#34D399'}
                      strokeWidth="3"
                    />
                    <polygon
                      points={
                        isExo
                          ? `170,${yEnd} 165,${yEnd - 8} 175,${yEnd - 8}`
                          : `170,${yEnd} 165,${yEnd + 8} 175,${yEnd + 8}`
                      }
                      fill={isExo ? '#FB7185' : '#34D399'}
                    />
                    <text x="92" y={yStart - 8} textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontFamily="monospace">
                      Reactants
                    </text>
                    <text x="253" y={yEnd - 8} textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace">
                      Products
                    </text>
                    <text
                      x="180"
                      y="105"
                      fill={isExo ? '#FDA4AF' : '#6EE7B7'}
                      fontSize="10.5"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      ΔH = {effectiveDeltaH >= 0 ? '+' : ''}
                      {effectiveDeltaH.toFixed(1)} kJ
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>

          {/* Controls & Live Equation */}
          <div className="lg:col-span-6 space-y-4 text-xs">
            <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-2">
              <div className="text-[10.5px] uppercase tracking-wider text-slate-400">
                Active Thermochemical Equation
              </div>
              <div className="text-sm sm:text-base font-mono font-bold text-white">
                {reversed
                  ? `${fmt(multiplier)} H₂O(${waterState}) → ${fmt(h2Coeff)} H₂(g) + ${fmt(o2Coeff)} O₂(g)`
                  : `${fmt(h2Coeff)} H₂(g) + ${fmt(o2Coeff)} O₂(g) → ${fmt(multiplier)} H₂O(${waterState})`}
              </div>
              <div
                className={`text-sm font-mono font-extrabold ${
                  effectiveDeltaH < 0 ? 'text-rose-300' : 'text-emerald-300'
                }`}
              >
                Δ_r H° = {effectiveDeltaH >= 0 ? '+' : ''}
                {effectiveDeltaH.toFixed(1)} kJ ({effectiveDeltaH < 0 ? 'Exothermic' : 'Endothermic'})
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Stoichiometric Scale Factor <InlineMath math="k" /></span>
                <span className="font-mono text-amber-300 font-bold">×{multiplier}</span>
              </div>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={multiplier}
                onChange={(e) => setMultiplier(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-300 font-semibold">Physical State of <InlineMath math="\text{H}_2\text{O}" /></span>
              <div className="flex gap-1.5">
                {(['l', 'g'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setWaterState(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                      waterState === st
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-white/5 border-white/10 text-white/60'
                    }`}
                  >
                    H₂O({st})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · "per mole" Means per Mole of Reaction Extent:</strong>{' '}
          For <InlineMath math={String.raw`\text{N}_2(g) + 3\,\text{H}_2(g) \to 2\,\text{NH}_3(g)`} />, writing{' '}
          <InlineMath math={String.raw`\Delta_r H^\circ = -92.4\text{ kJ mol}^{-1}`} /> means{' '}
          <InlineMath math="-92.4\text{ kJ}" /> per mole of <InlineMath math="\text{N}_2" /> consumed, which
          corresponds to <InlineMath math="-46.2\text{ kJ mol}^{-1}" /> of <InlineMath math="\text{NH}_3" />{' '}
          formed!
        </p>
      </div>
    </div>
  );
};
