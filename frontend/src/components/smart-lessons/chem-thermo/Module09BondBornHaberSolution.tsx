import React, { useState } from 'react';
import { Sliders, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { BORN_HABER_PRESETS, computeBornHaberLattice } from '../chem-bonding/bondingEngine';
import {
  computeReactionEnthalpyFromBonds,
  computeEnthalpyOfSolution,
  BondTerm,
} from './chemThermoEngine';

interface BondPreset {
  id: string;
  label: string;
  equation: string;
  broken: BondTerm[];
  formed: BondTerm[];
}

const BOND_PRESETS: BondPreset[] = [
  {
    id: 'hcl',
    label: 'H₂ + Cl₂ → 2 HCl',
    equation: 'H₂(g) + Cl₂(g) → 2 HCl(g)',
    broken: [
      { bond: 'H–H', count: 1, be_kJ_mol: 436 },
      { bond: 'Cl–Cl', count: 1, be_kJ_mol: 243 },
    ],
    formed: [{ bond: 'H–Cl', count: 2, be_kJ_mol: 431 }],
  },
  {
    id: 'nh3',
    label: 'N₂ + 3 H₂ → 2 NH₃',
    equation: 'N₂(g) + 3 H₂(g) → 2 NH₃(g)',
    broken: [
      { bond: 'N≡N', count: 1, be_kJ_mol: 945 },
      { bond: 'H–H', count: 3, be_kJ_mol: 436 },
    ],
    formed: [{ bond: 'N–H', count: 6, be_kJ_mol: 391 }],
  },
];

const SALT_SOLUTIONS: Record<string, { name: string; lattice: number; hyd: number }> = {
  NaCl: { name: 'NaCl(s) — Slightly Endothermic', lattice: 780, hyd: -775 },
  NH4NO3: { name: 'NH₄NO₃(s) — Cold Pack', lattice: 646, hyd: -620 },
  LiCl: { name: 'LiCl(s) — Exothermic', lattice: 853, hyd: -890 },
  AgCl: { name: 'AgCl(s) — Insoluble', lattice: 905, hyd: -839 },
};

export const Module09BondBornHaberSolution: React.FC = () => {
  const [labTab, setLabTab] = useState<'bond' | 'solution' | 'born_haber'>('bond');
  const [bondId, setBondId] = useState<string>('hcl');
  const [saltId, setSaltId] = useState<string>('NaCl');
  const [latticeOverride, setLatticeOverride] = useState<number>(780);
  const [hydOverride, setHydOverride] = useState<number>(-775);
  const [bhPresetIdx, setBhPresetIdx] = useState<number>(0);

  const bondPreset = BOND_PRESETS.find((b) => b.id === bondId) ?? BOND_PRESETS[0];
  const bondRes = computeReactionEnthalpyFromBonds(bondPreset.broken, bondPreset.formed);
  const solRes = computeEnthalpyOfSolution(latticeOverride, hydOverride);
  const bhPreset = BORN_HABER_PRESETS[bhPresetIdx] ?? BORN_HABER_PRESETS[0];
  const bhLattice = computeBornHaberLattice(bhPreset);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Layers className="w-4 h-4" />
          9.1 Bond Enthalpies, Born–Haber Cycles &amp; Enthalpy of Solution
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-amber-300">Bond Dissociation Enthalpy</div>
            <BlockMath math={String.raw`\Delta_r H^\circ \approx \sum \text{BE(broken)} - \sum \text{BE(formed)}`} />
            <p className="text-slate-300">
              Applies strictly to <strong className="text-white">gaseous</strong> molecules; breaking bonds is
              always endothermic (<InlineMath math="+" />), forming bonds is exothermic (<InlineMath math="-" />).
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-cyan-300">Born–Haber Cycle (Hess’s Law)</div>
            <BlockMath math={String.raw`\Delta_{\text{lat}}H^\circ = \Delta_a H^\circ + \text{IE} + \tfrac{1}{2}\text{BE} + \Delta_{\text{eg}}H^\circ - \Delta_f H^\circ`} />
            <p className="text-slate-300">
              Constructs a closed Hess cycle connecting <InlineMath math="\Delta_f H^\circ" /> of an ionic
              crystal to its gaseous ions.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5">
            <div className="font-bold text-emerald-300">Enthalpy of Solution</div>
            <BlockMath math={String.raw`\Delta_{\text{sol}}H^\circ = \Delta_{\text{lattice}}H^\circ + \Delta_{\text{hyd}}H^\circ`} />
            <p className="text-slate-300">
              Balance between breaking the ionic crystal lattice (<InlineMath math=">0" />) and solvating ions
              with water dipoles (<InlineMath math="<0" />).
            </p>
          </div>
        </div>
      </section>

      {/* Lab 09: Bond Energy, Solution & Born-Haber Studio */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 09 · Bond Energy and Lattice Cycle Lab
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Switch Between Gaseous Bond Enthalpies, Solution Cycles &amp; Born–Haber Presets
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['bond', 'Bond Enthalpy'],
                ['solution', 'Lattice + Hydration'],
                ['born_haber', 'Born–Haber Cycle'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setLabTab(k)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  labTab === k
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {labTab === 'bond' && (
          <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-4 text-xs">
            <div className="flex flex-wrap gap-2">
              {BOND_PRESETS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBondId(b.id)}
                  className={`px-3 py-1.5 rounded-lg font-mono font-bold border cursor-pointer ${
                    bondId === b.id
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-white/5 border-white/10 text-slate-300'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <div className="text-sm sm:text-base font-mono font-bold text-white">{bondPreset.equation}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg border border-rose-500/20 bg-rose-500/[0.05] space-y-1 font-mono">
                <div className="text-[10.5px] uppercase text-rose-300 font-bold">Bonds Broken (+)</div>
                {bondPreset.broken.map((t) => (
                  <div key={t.bond} className="flex justify-between">
                    <span>{t.count} × ({t.bond})</span>
                    <span>+{t.count * t.be_kJ_mol} kJ</span>
                  </div>
                ))}
                <div className="pt-1 border-t border-white/10 font-bold text-rose-200 flex justify-between">
                  <span>Σ BE(broken):</span>
                  <span>+{bondRes.energyBroken} kJ</span>
                </div>
              </div>
              <div className="p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.05] space-y-1 font-mono">
                <div className="text-[10.5px] uppercase text-emerald-300 font-bold">Bonds Formed (−)</div>
                {bondPreset.formed.map((t) => (
                  <div key={t.bond} className="flex justify-between">
                    <span>{t.count} × ({t.bond})</span>
                    <span>−{t.count * t.be_kJ_mol} kJ</span>
                  </div>
                ))}
                <div className="pt-1 border-t border-white/10 font-bold text-emerald-200 flex justify-between">
                  <span>Σ BE(formed):</span>
                  <span>−{bondRes.energyFormed} kJ</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-amber-500/10 border border-amber-500/25 p-3 font-mono text-sm font-extrabold text-white">
              Δ_r H° = +{bondRes.energyBroken} − {bondRes.energyFormed} = {bondRes.deltaHr_kJ_mol} kJ/mol
            </div>
          </div>
        )}

        {labTab === 'solution' && (
          <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-4 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(SALT_SOLUTIONS).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSaltId(s);
                    setLatticeOverride(SALT_SOLUTIONS[s].lattice);
                    setHydOverride(SALT_SOLUTIONS[s].hyd);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-mono font-bold border cursor-pointer ${
                    saltId === s
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-white/5 border-white/10 text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Lattice Dissociation <InlineMath math="\Delta_{\text{lat}}H^\circ" /></span>
                  <span className="font-mono text-rose-300 font-bold">+{latticeOverride} kJ/mol</span>
                </div>
                <input type="range" min={550} max={1050} step={5} value={latticeOverride} onChange={(e) => setLatticeOverride(parseInt(e.target.value, 10))} className="w-full accent-rose-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Hydration <InlineMath math="\Delta_{\text{hyd}}H^\circ" /></span>
                  <span className="font-mono text-emerald-300 font-bold">{hydOverride} kJ/mol</span>
                </div>
                <input type="range" min={-1050} max={-550} step={5} value={hydOverride} onChange={(e) => setHydOverride(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 font-mono flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase text-slate-400">Net Enthalpy of Solution</div>
                <div className="text-base font-extrabold text-white">
                  Δ_sol H° = {solRes.deltaH_sol_kJ_mol >= 0 ? '+' : ''}
                  {solRes.deltaH_sol_kJ_mol} kJ/mol
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-200 capitalize">
                {solRes.thermalBehavior}
              </span>
            </div>
          </div>
        )}

        {labTab === 'born_haber' && (
          <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3 text-xs font-mono">
            <div className="flex flex-wrap gap-1.5">
              {BORN_HABER_PRESETS.map((p, idx) => (
                <button
                  key={p.formula}
                  type="button"
                  onClick={() => setBhPresetIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
                    bhPresetIdx === idx
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-white/5 border-white/10 text-slate-300'
                  }`}
                >
                  {p.formula}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="text-[10px] text-slate-400">Δ_sub H°</div>
                <div className="text-white font-bold">+{bhPreset.sublimationKjMol}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="text-[10px] text-slate-400">IE₁</div>
                <div className="text-white font-bold">+{bhPreset.ionizationKjMol}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="text-[10px] text-slate-400">½ BE</div>
                <div className="text-white font-bold">+{bhPreset.bondHalfDissKjMol}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                <div className="text-[10px] text-slate-400">Δ_eg H°</div>
                <div className="text-emerald-300 font-bold">{bhPreset.electronGainKjMol}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30">
                <div className="text-[10px] text-amber-300">Lattice Energy U</div>
                <div className="text-white font-extrabold">+{bhLattice.latticeDissociationKjMol} kJ/mol</div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Representative Worked Example #3 */}
      <SolvedExampleCard
        title="Worked Example · Reaction Enthalpy from Bond Enthalpies"
        principle="Δ_r H° ≈ Σ BE(bonds broken) − Σ BE(bonds formed) for gaseous species"
        problem={String.raw`Estimate $\Delta_r H^\circ$ for $\text{H}_2(g) + \text{Cl}_2(g) \to 2\,\text{HCl}(g)$ given $\text{BE}(\text{H–H}) = 436$, $\text{BE}(\text{Cl–Cl}) = 243$, and $\text{BE}(\text{H–Cl}) = 431\text{ kJ mol}^{-1}$.`}
        steps={[
          {
            label: 'Total energy absorbed to break reactant bonds',
            content: String.raw`$$\sum \text{BE(broken)} = 436 + 243 = 679\text{ kJ}$$`,
          },
          {
            label: 'Total energy released when 2 mol H–Cl bonds form',
            content: String.raw`$$\sum \text{BE(formed)} = 2 \times 431 = 862\text{ kJ}$$`,
          },
          {
            label: 'Subtract formed from broken',
            content: String.raw`$$\Delta_r H^\circ = 679 - 862 = -183\text{ kJ mol}^{-1}$$`,
          },
        ]}
        answer={String.raw`$\Delta_r H^\circ = -183\text{ kJ mol}^{-1}$`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Condensed-Phase Bond Enthalpies:</strong> Bond
          enthalpies apply ONLY when all reactants and products are <strong className="text-white">gaseous</strong>.
          If water forms as <InlineMath math="\text{H}_2\text{O}(l)" />, first compute gaseous{' '}
          <InlineMath math="\text{H}_2\text{O}(g)" /> and then add <InlineMath math="-\Delta_{\text{vap}}H^\circ" />!
        </p>
      </div>
    </div>
  );
};
