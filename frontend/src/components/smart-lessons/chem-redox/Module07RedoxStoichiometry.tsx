import React, { useState } from 'react';
import { Sliders, Calculator, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import {
  computeRedoxEquivalent,
  computePermanganateFe2Stoichiometry,
  computeSolutionRedoxEquivalence,
} from './chemRedoxEngine';

type PathwayId = 'mn2' | 'mno2' | 'mno4_2' | 'cr3';

const PATHWAYS: Record<
  PathwayId,
  { label: string; nFactor: number; molarMass: number; halfLatex: string; change: string }
> = {
  mn2: {
    label: 'KMnO₄ → Mn²⁺ (Acidic)',
    nFactor: 5,
    molarMass: 158,
    halfLatex: String.raw`\text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}`,
    change: '+7 → +2',
  },
  mno2: {
    label: 'KMnO₄ → MnO₂ (Neutral/Mild)',
    nFactor: 3,
    molarMass: 158,
    halfLatex: String.raw`\text{MnO}_4^- + 2\text{H}_2\text{O} + 3e^- \longrightarrow \text{MnO}_2 + 4\text{OH}^-`,
    change: '+7 → +4',
  },
  mno4_2: {
    label: 'KMnO₄ → MnO₄²⁻ (Strong Base)',
    nFactor: 1,
    molarMass: 158,
    halfLatex: String.raw`\text{MnO}_4^- + e^- \longrightarrow \text{MnO}_4^{2-}`,
    change: '+7 → +6',
  },
  cr3: {
    label: 'K₂Cr₂O₇ → 2 Cr³⁺ (Acidic)',
    nFactor: 6,
    molarMass: 294,
    halfLatex: String.raw`\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}`,
    change: '2 × (+6 → +3)',
  },
};

export const Module07RedoxStoichiometry: React.FC = () => {
  const [pathway, setPathway] = useState<PathwayId>('mn2');
  const [molesOxidant, setMolesOxidant] = useState<number>(0.05);
  const [molarityMn, setMolarityMn] = useState<number>(0.02);
  const [volMlMn, setVolMlMn] = useState<number>(25);
  const [feMixMoles, setFeMixMoles] = useState<number>(0.03);

  const p = PATHWAYS[pathway];
  const eqRes = computeRedoxEquivalent({
    moles: molesOxidant,
    nFactor: p.nFactor,
    molarMass_g_mol: p.molarMass,
  });

  const solEq = computeSolutionRedoxEquivalence({
    M1: molarityMn,
    V1_L: volMlMn / 1000,
    nf1: p.nFactor,
    nf2: 1,
  });

  const lim = computePermanganateFe2Stoichiometry({
    nMnO4_mol: 0.01,
    nFe2_mol: feMixMoles,
  });

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Calculator className="w-4 h-4" />
          7.1 Electron-Equivalent Factor (<InlineMath math="n_f" />), Equivalent Mass &amp; Titration Stoichiometry
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          The <strong className="text-white">electron-equivalent factor (<InlineMath math="n_f" />)</strong> is
          the moles of electrons transferred per mole of species in a <em>specified transformation</em>:{' '}
          <InlineMath math="n_f = \sum N_i |\Delta x_i|" />. Equivalent mass <InlineMath math="E = M/n_f" />, and
          at complete redox equivalence:
        </p>
        <BlockMath math={String.raw`n_{\text{ox}}\,n_{f,\text{ox}} = n_{\text{red}}\,n_{f,\text{red}} \implies M_1 V_1 n_{f,1} = M_2 V_2 n_{f,2}`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          For the classic iodine–thiosulfate titration (<InlineMath math="\text{I}_2 + 2\text{S}_2\text{O}_3^{2-} \to 2\text{I}^- + \text{S}_4\text{O}_6^{2-}" />),
          each <InlineMath math="\text{I}_2" /> gains <InlineMath math="2e^-" /> (<InlineMath math="n_f = 2" />)
          while two <InlineMath math="\text{S}_2\text{O}_3^{2-}" /> lose <InlineMath math="2e^-" /> together
          (<InlineMath math="n_f = 1" /> per <InlineMath math="\text{S}_2\text{O}_3^{2-}" />).
        </p>
      </section>

      {/* Lab 07: Electron-Equivalent & Redox Stoichiometry Calculator */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 07 · Electron-Equivalent Calculator
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Inspect Reaction-Dependent <InlineMath math="n_f" />, Equivalent Mass &amp; Limiting-Reactant Stoichiometry
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PATHWAYS) as PathwayId[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setPathway(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                pathway === k
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {PATHWAYS[k].label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-4 text-xs">
          <div className="text-center py-2 rounded-lg bg-white/[0.03] border border-white/10">
            <BlockMath math={p.halfLatex} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <div className="flex justify-between mb-1"><span>Amount n (mol)</span><span className="font-mono text-amber-300 font-bold">{molesOxidant.toFixed(3)}</span></div>
              <input type="range" min={0.01} max={0.2} step={0.01} value={molesOxidant} onChange={(e) => setMolesOxidant(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between mb-1"><span>Titration M₁ (M)</span><span className="font-mono text-cyan-300 font-bold">{molarityMn.toFixed(3)}</span></div>
              <input type="range" min={0.01} max={0.1} step={0.01} value={molarityMn} onChange={(e) => setMolarityMn(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between mb-1"><span>Volume V₁ (mL)</span><span className="font-mono text-emerald-300 font-bold">{volMlMn} mL</span></div>
              <input type="range" min={5} max={50} step={5} value={volMlMn} onChange={(e) => setVolMlMn(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono">
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400">n-factor ({p.change})</div>
              <div className="text-lg font-extrabold text-amber-300">{p.nFactor}</div>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400">Electron Equivalents</div>
              <div className="text-lg font-extrabold text-cyan-300">{eqRes.electronEquivalents_mol.toFixed(3)} mol</div>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400">Equivalent Mass M/n_f</div>
              <div className="text-lg font-extrabold text-emerald-300">{eqRes.equivalentMass_g_eq.toFixed(2)} g/eq</div>
            </div>
            <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10">
              <div className="text-[10px] text-slate-400">Fe²⁺ Eq. for M₁V₁</div>
              <div className="text-sm font-extrabold text-white mt-1">{solEq.requiredMolesSpecies2.toExponential(2)} mol</div>
            </div>
          </div>

          {/* Limiting reactant mini-module */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <div className="flex justify-between">
              <span>Acidic Mixture Test: 0.010 mol MnO₄⁻ + <strong className="text-amber-300">{feMixMoles.toFixed(3)} mol Fe²⁺</strong></span>
              <span className="font-mono text-cyan-300">
                Limiting: <strong className="text-white">{lim.limitingReactant}</strong> · Remaining MnO₄⁻: {lim.remainingMnO4_mol.toFixed(4)} mol
              </span>
            </div>
            <input type="range" min={0.01} max={0.08} step={0.005} value={feMixMoles} onChange={(e) => setFeMixMoles(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
          </div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example · Redox Stoichiometry & Electron Equivalents"
        principle="1 mol MnO₄⁻ (→ Mn²⁺) supplies n_f = 5 electron equivalents, matching 5 mol Fe²⁺ (n_f = 1)."
        problem={String.raw`Calculate the moles of $\text{Fe}^{2+}$ oxidized completely by $0.020\text{ mol}$ of $\text{MnO}_4^-$ in acidic medium ($\text{MnO}_4^- \to \text{Mn}^{2+}$).`}
        steps={[
          {
            label: 'Equate electron equivalents lost and gained',
            content: String.raw`$$n_{\text{Fe}^{2+}} \cdot 1 = n_{\text{MnO}_4^-} \cdot 5 = 0.020 \times 5$$`,
          },
        ]}
        answer={String.raw`$n_{\text{Fe}^{2+}} = 0.100\text{ mol}$`}
      />

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Never Double-Count Disproportionation Electrons:</strong>{' '}
          In disproportionation (<InlineMath math="\text{Cl}_2 + 2\text{OH}^- \to \text{Cl}^- + \text{ClO}^- + \text{H}_2\text{O}" />),
          count electrons transferred from oxidized half to reduced half <em>once</em> (<InlineMath math="1e^-" /> per <InlineMath math="\text{Cl}_2" /> molecule, <InlineMath math="n_f = 1" />), not <InlineMath math="1 + 1 = 2" />!
        </p>
      </div>
    </div>
  );
};
