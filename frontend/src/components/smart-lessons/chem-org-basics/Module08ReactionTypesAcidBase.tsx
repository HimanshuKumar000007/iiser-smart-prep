import React, { useState } from 'react';
import { GitCommit } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { InlineMath } from './MathView';

interface AcidBaseSeriesPreset {
  id: string;
  title: string;
  order: string;
  driver: string;
}

const ACID_BASE_PRESETS: AcidBaseSeriesPreset[] = [
  {
    id: 'haloacids',
    title: 'Carboxylic Acid Acidity (−I Inductive Stabilization)',
    order: 'CCl₃COOH (pKa 0.7) > CHCl₂COOH (1.3) > CH₂ClCOOH (2.86) > CH₃COOH (4.76)',
    driver: 'Three electronegative Cl atoms withdraw σ-electron density away from –COO⁻, dispersing negative charge strongly and lowering pKa.',
  },
  {
    id: 'phenols',
    title: 'Substituted Phenols (Resonance + Inductive Balance)',
    order: 'p-Nitrophenol (pKa 7.1) > m-Nitrophenol (8.3) > Phenol (10.0) > p-Cresol (10.2)',
    driver: 'Para-NO₂ delocalises the phenoxide charge via both −R and −I, whereas meta-NO₂ exerts only −I; electron-donating –CH₃ destabilises phenoxide.',
  },
  {
    id: 'amines_aq',
    title: 'Aliphatic Amines in Aqueous Solution (Inductive vs Solvation vs Sterics)',
    order: 'Methyl series: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃   |   Ethyl series: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃',
    driver: '+I favours 3° > 2° > 1° (gas phase), whereas H-bonding hydration favours 1° > 2° > 3°. In water, 2° amines hit the optimal maximum!',
  },
];

export const Module08ReactionTypesAcidBase: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('haloacids');
  const preset = ACID_BASE_PRESETS.find((p) => p.id === presetId) || ACID_BASE_PRESETS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          8.1 Classification of Organic Reactions &amp; Structure–Acidity/Basicity Logic
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            { name: 'Substitution', desc: 'One atom/group replaces another (e.g. SN1, SN2, free-radical chlorination, ArSE).' },
            { name: 'Addition', desc: 'Two reagents add across a π bond (E⁺ addition to alkenes, Nu:⁻ addition to carbonyls).' },
            { name: 'Elimination', desc: 'Two atoms/groups leave from adjacent carbons forming a π bond (E1, E2 dehydration/dehydrohalogenation).' },
            { name: 'Rearrangement', desc: 'Hydride (H⁻) or alkyl shifts reorganize skeleton toward more stable intermediates or isomers.' },
          ].map((r) => (
            <div key={r.name} className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
              <div className="font-mono font-bold text-amber-300 uppercase">{r.name}</div>
              <p className="text-slate-300 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-[#CBD5E1] leading-relaxed">
          General Brønsted rule: any group (<InlineMath math="-I, -R" />) that <strong className="text-emerald-300">stabilises the conjugate base <InlineMath math={String.raw`\text{A}^-`} /></strong> makes the parent acid HA <strong className="text-white">stronger (lower <InlineMath math="pK_a" />)</strong>. Any group (<InlineMath math="+I, +R" />) increasing electron density availability on nitrogen strengthens basicity (higher <InlineMath math="K_b" />, lower <InlineMath math="pK_b" />), modulated by steric hindrance and aqueous solvation.
        </p>
      </section>

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <GitCommit className="w-5 h-5 text-amber-400" />
            Substituent Acidity &amp; Basicity Trend Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {ACID_BASE_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                presetId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          <div className="font-mono font-bold text-emerald-300 text-sm">{preset.order}</div>
          <p className="text-slate-300 leading-relaxed">{preset.driver}</p>
        </div>
      </section>

      {/* Worked Example #2 (2 of 4 max in Chapter 13) */}
      <SolvedExampleCard
        title="Worked Example 2: Ranking Carbocation Stabilities & Carboxylic Acid Strengths"
        principle="Resonance (+R/−R), Hyperconjugation & Inductive Effects"
        problem="Explain why (a) (CH₃)₃C⁺ is more stable than CH₃CH₂⁺, and (b) FCH₂COOH is stronger than ClCH₂COOH, while O₂NCH₂COOH is stronger than NCCH₂COOH."
        steps={[
          {
            label: 'Part (a): Hyperconjugation + Inductive Stabilization',
            content: String.raw`(\text{CH}_3)_3\text{C}^+ \text{ has } 9\,\alpha\text{-H hyperconjugative structures and three } +I \text{ methyl groups, vs only } 3\,\alpha\text{-H and one } +I \text{ group in } \text{CH}_3\text{CH}_2^+.`,
          },
          {
            label: 'Part (b): Electronegative −I Dispersion of Conjugate Base Charge',
            content: String.raw`-\text{NO}_2 > -\text{CN} > -\text{F} > -\text{Cl} \text{ in } -I \text{ withdrawal strength} \implies \text{O}_2\text{NCH}_2\text{COO}^- \text{ and } \text{FCH}_2\text{COO}^- \text{ are better stabilised.}`,
          },
        ]}
        answer="(a) 9 α-H > 3 α-H makes tert-butyl cation far more stable; (b) FCH₂COOH > ClCH₂COOH and O₂NCH₂COOH > NCCH₂COOH."
        insight="When resonance cannot operate across saturated CH₂ spacers, −I rank alone controls conjugate-base stabilization and falls off rapidly beyond 2–3 σ bonds."
      />
    </div>
  );
};
