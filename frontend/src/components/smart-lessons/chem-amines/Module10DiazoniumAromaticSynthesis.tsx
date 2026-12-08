import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';

interface SynthesisTarget {
  id: string;
  target: string;
  whyHardDirectly: string;
  steps: string[];
  finalKeyStep: string;
}

const RETRO_TARGETS: SynthesisTarget[] = [
  {
    id: '135_tribromobenzene',
    target: '1,3,5-Tribromobenzene (from Aniline)',
    whyHardDirectly: 'Br is an ortho/para director! Direct bromination of benzene stops at 1,4- and 1,2-isomers.',
    steps: [
      '1) Treat Aniline with Br₂/H₂O → 2,4,6-Tribromoaniline (white ppt, three Br installed 1,3,5 relative to each other!).',
      '2) Diazotise with NaNO₂/HCl (273–278 K) → 2,4,6-Tribromobenzenediazonium chloride.',
      '3) Remove –N₂⁺ cleanly using H₃PO₂ + H₂O (or warm CH₃CH₂OH) → 1,3,5-Tribromobenzene!',
    ],
    finalKeyStep: String.raw`\text{Aniline} \xrightarrow{\text{Br}_2/\text{H}_2\text{O}} \text{2,4,6-Tribromoaniline} \xrightarrow{\text{NaNO}_2/\text{HCl}} \xrightarrow{\text{H}_3\text{PO}_2} \text{1,3,5-Tribromobenzene}`,
  },
  {
    id: 'm_bromophenol',
    target: 'm-Bromophenol (from Nitrobenzene)',
    whyHardDirectly: 'Both –OH and –Br are ortho/para directors, so neither can install the other at meta directly!',
    steps: [
      '1) Brominate Nitrobenzene (meta-director!) with Br₂/FeBr₃ → m-Bromonitrobenzene.',
      '2) Reduce –NO₂ to –NH₂ with Sn/HCl → m-Bromoaniline.',
      '3) Diazotise (NaNO₂/HCl, 273 K) then warm with H₂O → m-Bromophenol!',
    ],
    finalKeyStep: String.raw`\text{C}_6\text{H}_5\text{NO}_2 \xrightarrow{\text{Br}_2/\text{FeBr}_3} m\text{-BrC}_6\text{H}_4\text{NO}_2 \xrightarrow{\text{Sn/HCl}} \xrightarrow{\text{NaNO}_2/\text{HCl}} \xrightarrow{\text{H}_2\text{O},\,\Delta} m\text{-Bromophenol}`,
  },
  {
    id: 'benzonitrile_acid',
    target: 'Benzoic Acid or Benzamide (from Aniline)',
    whyHardDirectly: 'Direct nucleophilic displacement of arylamine –NH₂ by CN⁻ is impossible.',
    steps: [
      '1) Diazotise Aniline (NaNO₂/HCl, 273–278 K) → C₆H₅N₂⁺Cl⁻.',
      '2) Sandmeyer cyanation with CuCN/KCN → Benzonitrile (C₆H₅CN).',
      '3) Hydrolyse with H⁺/H₂O (partial → Benzamide; boiling → Benzoic acid)!',
    ],
    finalKeyStep: String.raw`\text{C}_6\text{H}_5\text{NH}_2 \xrightarrow{\text{NaNO}_2/\text{HCl}} \text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^- \xrightarrow{\text{CuCN/KCN}} \text{C}_6\text{H}_5\text{CN} \xrightarrow{\text{H}_3\text{O}^+,\,\Delta} \text{C}_6\text{H}_5\text{COOH}`,
  },
];

export const Module10DiazoniumAromaticSynthesis: React.FC = () => {
  const [targetId, setTargetId] = useState<string>('135_tribromobenzene');
  const current = RETRO_TARGETS.find((t) => t.id === targetId) || RETRO_TARGETS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Why Diazonium Salts Are the Master Key to Aromatic Synthesis
        </h3>
        <p>
          Substituted benzenes such as <strong>1,3,5-trisubstituted arenes</strong>, <strong>meta-dihalides</strong>,{' '}
          <strong>meta-halophenols</strong>, <strong>aryl iodides</strong>, and <strong>fluoroarenes</strong> cannot be synthesised directly from benzene or monosubstituted rings because direct halogenation/hydroxylation either obeys conflicting{' '}
          <InlineMath math={String.raw`o/p`} /> directing rules or refuses nucleophilic aromatic attack. Arenediazonium intermediates solve all of these by using{' '}
          <InlineMath math={String.raw`\text{–NO}_2`} /> (<em>meta</em>-director) and <InlineMath math={String.raw`\text{–NH}_2`} /> (powerful{' '}
          <InlineMath math={String.raw`o/p`} /> activator) sequentially before converting <InlineMath math={String.raw`\text{–NH}_2 \to \text{–N}_2^+ \to \text{H, OH, F, I, CN}`} />!
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 10
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Multi-Step Arenediazonium Retrosynthesis Builder
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {RETRO_TARGETS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTargetId(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                targetId === item.id
                  ? 'bg-amber-500 text-black font-bold border-amber-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {item.target.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-3 text-sm">
          <div className="text-amber-300 font-semibold">{current.target}</div>
          <div className="text-xs text-rose-300">Direct Route Blocker: {current.whyHardDirectly}</div>
          <ul className="space-y-1 text-xs text-slate-200 list-none pl-0">
            {current.steps.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
          <BlockMath math={current.finalKeyStep} />
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 4 — Designing 4-Nitrotoluene → 2-Bromo-4-methylaniline or 1,3,5-Tribromobenzene"
        principle="Combine directive nitration/bromination with diazonium replacement (–N₂⁺ → –H via H₃PO₂) to obtain otherwise forbidden substitution patterns."
        problem="Outline the cleanest 3-step synthesis of 3-fluoronitrobenzene starting from 1,3-dinitrobenzene."
        steps={[
          {
            label: 'Step 1 (Selective Mono-Reduction)',
            content: String.raw`m\text{-Dinitrobenzene} \xrightarrow{\text{Na}_2\text{S or (NH}_4)_2\text{S}} m\text{-Nitroaniline (reduces only ONE –NO}_2\text{)}.`,
          },
          {
            label: 'Step 2 (Diazotisation + Balz–Schiemann)',
            content: String.raw`m\text{-Nitroaniline} \xrightarrow{\text{NaNO}_2/\text{HCl},\,273\text{ K}} m\text{-O}_2\text{NC}_6\text{H}_4\text{N}_2^+\text{Cl}^- \xrightarrow{\text{HBF}_4,\,\Delta} m\text{-Fluoronitrobenzene}.`,
          },
        ]}
        answer="Selective reduction (Na₂S) → Diazotisation → HBF₄ / Δ (Balz–Schiemann)"
        insight="Selective mono-reduction of m-dinitrobenzene followed by diazonium fluorination / iodination / hydroxylation is a staple organic conversion in IISER IAT!"
      />
    </div>
  );
};
