import React, { useState } from 'react';
import { Sliders, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

interface PhaseRxnPreset {
  id: string;
  label: string;
  type: 'Homogeneous' | 'Heterogeneous';
  equation: string;
  species: { formula: string; phase: 'g' | 'aq' | 's' | 'l'; inK: boolean }[];
  kExpr: string;
  note: string;
}

const PHASE_PRESETS: PhaseRxnPreset[] = [
  {
    id: 'caco3',
    label: 'CaCO₃(s) ⇌ CaO(s) + CO₂(g)',
    type: 'Heterogeneous',
    equation: 'CaCO₃(s) ⇌ CaO(s) + CO₂(g)',
    species: [
      { formula: 'CaCO₃', phase: 's', inK: false },
      { formula: 'CaO', phase: 's', inK: false },
      { formula: 'CO₂', phase: 'g', inK: true },
    ],
    kExpr: 'K_p = P(CO₂) · [or P(CO₂)/p°], K_c = [CO₂]',
    note: 'Both CaCO₃(s) and CaO(s) have constant unit activity! Adding more CaCO₃(s) at constant T does NOT raise P(CO₂) as long as both solids are present.',
  },
  {
    id: 'boudouard',
    label: 'C(s) + CO₂(g) ⇌ 2CO(g)',
    type: 'Heterogeneous',
    equation: 'C(s) + CO₂(g) ⇌ 2 CO(g)',
    species: [
      { formula: 'C', phase: 's', inK: false },
      { formula: 'CO₂', phase: 'g', inK: true },
      { formula: 'CO', phase: 'g', inK: true },
    ],
    kExpr: 'K_p = P(CO)² / P(CO₂), K_c = [CO]² / [CO₂]',
    note: 'Solid carbon C(s) is omitted from K, yet it MUST be physically present for the equilibrium to exist (watch for phase exhaustion!).',
  },
  {
    id: 'ester_or_hi',
    label: 'H₂(g) + I₂(g) ⇌ 2HI(g)',
    type: 'Homogeneous',
    equation: 'H₂(g) + I₂(g) ⇌ 2 HI(g)',
    species: [
      { formula: 'H₂', phase: 'g', inK: true },
      { formula: 'I₂', phase: 'g', inK: true },
      { formula: 'HI', phase: 'g', inK: true },
    ],
    kExpr: 'K_c = [HI]² / ([H₂][I₂])',
    note: 'Every species resides in a single gaseous phase; all concentrations enter K.',
  },
  {
    id: 'nh4hs',
    label: 'NH₄HS(s) ⇌ NH₃(g) + H₂S(g)',
    type: 'Heterogeneous',
    equation: 'NH₄HS(s) ⇌ NH₃(g) + H₂S(g)',
    species: [
      { formula: 'NH₄HS', phase: 's', inK: false },
      { formula: 'NH₃', phase: 'g', inK: true },
      { formula: 'H₂S', phase: 'g', inK: true },
    ],
    kExpr: 'K_p = P(NH₃) · P(H₂S) = (P_total / 2)²',
    note: 'From pure NH₄HS(s), NH₃ and H₂S form in equal partial pressures each equal to P_total / 2.',
  },
];

export const Module04HomoHetero: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('caco3');
  const [solidMoles, setSolidMoles] = useState<number>(2.0);
  const [vesselVolL, setVesselVolL] = useState<number>(5.0);

  const preset = PHASE_PRESETS.find((p) => p.id === presetId) ?? PHASE_PRESETS[0];
  // For CaCO3 decomposition at 1100 K, P_eq(CO2) ≈ 1.0 bar -> n_CO2 = P*V/(R*T)
  const nCO2Req = (1.0 * vesselVolL) / (0.08314 * 1100);
  const solidExhausted = preset.type === 'Heterogeneous' && solidMoles < nCO2Req;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Layers className="w-4 h-4" />
          4.1 Homogeneous vs Heterogeneous Equilibria &amp; Pure-Phase Unit Activity
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          In a <strong className="text-white">homogeneous equilibrium</strong>, all reactants and products
          occupy a single phase (all gases, or all aqueous solutes). In a{' '}
          <strong className="text-cyan-300">heterogeneous equilibrium</strong>, multiple phases coexist. Pure
          solids <InlineMath math="(s)" /> and pure liquids <InlineMath math="(l)" /> maintain constant molar
          density at fixed <InlineMath math="T" />, so their standard thermodynamic activity equals unity (
          <InlineMath math="a_{\text{pure}} = 1" />) and drops out of the variable <InlineMath math="K" />{' '}
          expression:
        </p>
        <BlockMath math={String.raw`\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g) \implies K_p^* = \frac{P_{\text{CO}_2}}{p^\circ}, \quad K_p = P_{\text{CO}_2}`} />
      </section>

      {/* Lab 04: Multiphase Equilibrium Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 04 · Multiphase Equilibrium Explorer
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Inspect Which Species Enter <InlineMath math="K" /> &amp; Check Phase-Exhaustion Limits
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PHASE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                presetId === p.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm sm:text-base font-mono font-bold text-white">{preset.equation}</span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 font-bold">
              {preset.type}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {preset.species.map((sp) => (
              <div
                key={sp.formula}
                className={`px-3 py-2 rounded-xl border font-mono ${
                  sp.inK
                    ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-200'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 line-through'
                }`}
              >
                {sp.formula}({sp.phase}) — {sp.inK ? 'Included in K' : 'Unit Activity (a=1)'}
              </div>
            ))}
          </div>

          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 font-mono text-amber-200 font-bold">
            Equilibrium Expression: {preset.kExpr}
          </div>

          {preset.type === 'Heterogeneous' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Initial Solid Reactant Available</span>
                  <span className="font-mono text-amber-300 font-bold">{solidMoles.toFixed(2)} mol</span>
                </div>
                <input type="range" min={0.02} max={3.0} step={0.05} value={solidMoles} onChange={(e) => setSolidMoles(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Gas Vessel Volume</span>
                  <span className="font-mono text-cyan-300 font-bold">{vesselVolL.toFixed(1)} L</span>
                </div>
                <input type="range" min={1} max={50} step={1} value={vesselVolL} onChange={(e) => setVesselVolL(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
            </div>
          )}

          {solidExhausted && (
            <div className="p-3 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-200 font-mono">
              Phase Exhaustion Alert: Solid reactant ({solidMoles.toFixed(2)} mol) is completely consumed
              before saturating the {vesselVolL} L vessel (requires {nCO2Req.toFixed(2)} mol)! Pressure drops below K_p.
            </div>
          )}

          <p className="text-slate-300 leading-relaxed">{preset.note}</p>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Pure Liquid vs Aqueous Solute:</strong> Pure liquid
          water <InlineMath math="\text{H}_2\text{O}(l)" /> in dilute aqueous equilibria has fixed activity{' '}
          <InlineMath math="1" /> and is absorbed into <InlineMath math="K_a, K_b, K_w" />, whereas dissolved
          substances <InlineMath math="(aq)" /> or liquid mixtures in non-aqueous solvents DO enter <InlineMath math="K" />!
        </p>
      </div>
    </div>
  );
};
