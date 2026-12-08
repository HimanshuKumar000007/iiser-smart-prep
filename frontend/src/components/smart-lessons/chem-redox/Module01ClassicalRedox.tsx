import React, { useState } from 'react';
import { Sliders, Flame, AlertTriangle, ArrowRight } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

interface ClassicalCase {
  id: string;
  label: string;
  mode: string;
  equation: string;
  oxidized: string;
  reduced: string;
  explanation: string;
}

const CLASSICAL_CASES: ClassicalCase[] = [
  {
    id: 'add_o',
    label: 'Addition of O (Mg + O₂)',
    mode: 'Addition of Oxygen',
    equation: '2 Mg(s) + O₂(g) → 2 MgO(s)',
    oxidized: 'Mg gains oxygen → Oxidized to MgO',
    reduced: 'O₂ combines with electropositive Mg → Reduced',
    explanation: 'Classical oxygen-gain definition: magnesium combines directly with oxygen.',
  },
  {
    id: 'rem_o',
    label: 'O-Transfer (CuO + H₂)',
    mode: 'Removal & Addition of Oxygen',
    equation: 'CuO(s) + H₂(g) → Cu(s) + H₂O(g)',
    oxidized: 'H₂ gains oxygen → Oxidized to H₂O',
    reduced: 'CuO loses oxygen → Reduced to Cu',
    explanation: 'Demonstrates simultaneous oxidation (H₂ → H₂O) and reduction (CuO → Cu).',
  },
  {
    id: 'zn_cuo',
    label: 'Zn + CuO → ZnO + Cu',
    mode: 'Simultaneous Oxygen Transfer',
    equation: 'Zn(s) + CuO(s) → ZnO(s) + Cu(s)',
    oxidized: 'Zn gains oxygen → Oxidized to ZnO',
    reduced: 'CuO loses oxygen → Reduced to Cu',
    explanation: 'Formal oxygen transfer couples oxidation and reduction in a single closed reaction.',
  },
  {
    id: 'rem_h',
    label: 'Removal of H (H₂S + Cl₂)',
    mode: 'Removal / Addition of Hydrogen',
    equation: 'H₂S(g) + Cl₂(g) → 2 HCl(g) + S(s)',
    oxidized: 'H₂S loses hydrogen → Oxidized to S',
    reduced: 'Cl₂ gains hydrogen → Reduced to HCl',
    explanation: 'Oxidation also includes hydrogen removal or addition of electronegative nonmetals.',
  },
  {
    id: 'no_o_h',
    label: '2 Na + Cl₂ (No O or H!)',
    mode: 'Electronegative Element Addition (Classical Limit)',
    equation: '2 Na(s) + Cl₂(g) → 2 NaCl(s)',
    oxidized: 'Na gains electronegative Cl → Oxidized to Na⁺',
    reduced: 'Cl₂ gains electropositive Na → Reduced to Cl⁻',
    explanation: 'Contains neither O nor H—exposing why classical rules require extension to electron transfer!',
  },
];

export const Module01ClassicalRedox: React.FC = () => {
  const [caseId, setCaseId] = useState<string>('rem_o');
  const [showMapping, setShowMapping] = useState<boolean>(true);
  const c = CLASSICAL_CASES.find((x) => x.id === caseId) ?? CLASSICAL_CASES[0];

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Flame className="w-4 h-4" />
          1.1 From Oxygen &amp; Hydrogen Transfer to General Redox Chemistry
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Historically, <strong className="text-white">oxidation</strong> meant adding oxygen or removing
          hydrogen (or adding any more electronegative element), while{' '}
          <strong className="text-cyan-300">reduction</strong> meant removing oxygen or adding hydrogen (or adding
          an electropositive element). Because one species accepts what the other surrenders, oxidation and
          reduction occur <strong className="text-white">simultaneously</strong>:
        </p>
        <BlockMath math={String.raw`\text{CuO}(s) + \text{H}_2(g) \longrightarrow \text{Cu}(s) + \text{H}_2\text{O}(g)`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Reactions like <InlineMath math="2\text{Na}(s) + \text{Cl}_2(g) \to 2\text{NaCl}(s)" /> involve neither
          oxygen nor hydrogen yet display identical energetic and electronic hallmarks—driving the evolution
          from classical O/H accounting to modern <strong className="text-amber-300">electron-transfer</strong>{' '}
          and <strong className="text-emerald-300">oxidation-number</strong> theory.
        </p>
      </section>

      {/* Lab 01: Classical Oxidation and Reduction Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 01 · Classical Oxidation &amp; Reduction Explorer
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Map Oxygen, Hydrogen &amp; Electronegative Element Transfers Across Curated Reactions
            </h3>
          </div>
          <label className="inline-flex items-center gap-2 text-xs cursor-pointer select-none">
            <input type="checkbox" checked={showMapping} onChange={(e) => setShowMapping(e.target.checked)} className="accent-amber-400" />
            <span>Show Redox Mapping</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CLASSICAL_CASES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCaseId(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                caseId === item.id
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-white/5 text-white/70 border-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916] p-4 space-y-3 text-xs">
          <div className="text-[11px] font-mono uppercase text-cyan-300">{c.mode}</div>
          <div className="text-base sm:text-lg font-mono font-bold text-white flex items-center gap-2">
            <span>{c.equation}</span>
          </div>
          {showMapping && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-200 flex items-center gap-2">
                <ArrowRight className="w-4 h-4 shrink-0" />
                <span><strong>Oxidation:</strong> {c.oxidized}</span>
              </div>
              <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-200 flex items-center gap-2">
                <ArrowRight className="w-4 h-4 shrink-0" />
                <span><strong>Reduction:</strong> {c.reduced}</span>
              </div>
            </div>
          )}
          <p className="text-slate-300">{c.explanation}</p>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Presence of Oxygen Does Not Guarantee Redox:</strong>{' '}
          Thermal decomposition <InlineMath math="\text{CaCO}_3(s) \to \text{CaO}(s) + \text{CO}_2(g)" />{' '}
          rearranges oxygen bonds without changing any oxidation state (<InlineMath math="\text{Ca}^{2+}, \text{C}^{4+}, \text{O}^{2-}" />),
          so it is NOT a redox reaction!
        </p>
      </div>
    </div>
  );
};
