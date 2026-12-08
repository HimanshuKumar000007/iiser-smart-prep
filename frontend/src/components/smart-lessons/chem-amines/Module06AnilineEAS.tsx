import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';

interface EasScenario {
  id: string;
  label: string;
  condition: string;
  product: string;
  equation: string;
  explanation: string;
}

const ANILINE_EAS_CASES: EasScenario[] = [
  {
    id: 'bromination_raw',
    label: 'Direct Br₂/H₂O (Unprotected)',
    condition: 'Room temperature, aqueous bromine water',
    product: '2,4,6-Tribromoaniline (white precipitate)',
    equation: String.raw`\text{C}_6\text{H}_5\text{NH}_2 + 3\,\text{Br}_2 \xrightarrow{\text{H}_2\text{O}} 2,4,6\text{-Tribromoaniline}\downarrow + 3\,\text{HBr}`,
    explanation: '–NH₂ strongly activates ortho & para sites via +R resonance, trisubstituting instantaneously.',
  },
  {
    id: 'bromination_masked',
    label: 'Acetanilide + Br₂/CH₃COOH (Protected)',
    condition: '1) (CH₃CO)₂O/pyridine   2) Br₂/AcOH   3) H₃O⁺/OH⁻',
    product: '4-Bromoaniline (p-bromoaniline, major)',
    equation: String.raw`\text{C}_6\text{H}_5\text{NH}_2 \xrightarrow{(\text{CH}_3\text{CO})_2\text{O}} \text{C}_6\text{H}_5\text{NHCOCH}_3 \xrightarrow{\text{Br}_2/\text{AcOH}} p\text{-BrC}_6\text{H}_4\text{NHCOCH}_3 \xrightarrow{\text{H}_3\text{O}^+} p\text{-BrC}_6\text{H}_4\text{NH}_2`,
    explanation: 'Acetylation cross-conjugates the N lone pair into C=O, moderating ring activation to clean monobromination at para!',
  },
  {
    id: 'nitration_raw',
    label: 'Direct HNO₃/H₂SO₄ (288 K)',
    condition: 'Conc. HNO₃ + conc. H₂SO₄ at 288 K',
    product: 'p-Nitroaniline (51%) + m-Nitroaniline (47%) + o-Nitroaniline (2%)',
    equation: String.raw`\text{C}_6\text{H}_5\text{NH}_2 \xrightarrow{\text{H}^+} \text{C}_6\text{H}_5\overset{\oplus}{\text{N}}\text{H}_3\ (\text{meta-directing!})`,
    explanation: 'Strong acid protonates aniline to the anilinium ion (–NH₃⁺), which is powerfully meta-directing — producing an astonishing 47% meta isomer + tarry oxidation!',
  },
  {
    id: 'sulfonation',
    label: 'Conc. H₂SO₄ Sulfonation (453–473 K)',
    condition: 'H₂SO₄ then heat at 453–473 K',
    product: 'Sulfanilic acid (zwitterionic p-aminobenzenesulfonic acid)',
    equation: String.raw`\text{C}_6\text{H}_5\text{NH}_3^+\text{HSO}_4^- \xrightarrow{453\text{--}473\text{ K}} p\text{-H}_3\overset{\oplus}{\text{N}}\text{C}_6\text{H}_4\text{SO}_3^\ominus\ (\text{Zwitterion})`,
    explanation: 'High-melting dipolar zwitterion; notice aniline FAILS Friedel–Crafts alkylation/acylation completely!',
  },
];

export const Module06AnilineEAS: React.FC = () => {
  const [caseId, setCaseId] = useState<string>('nitration_raw');
  const current = ANILINE_EAS_CASES.find((c) => c.id === caseId) || ANILINE_EAS_CASES[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Core Traps */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Why <InlineMath math={String.raw`\text{–NH}_2`} /> Causes Over-Reaction, Meta Nitration &amp; Zero Friedel–Crafts
        </h3>
        <p>
          The <InlineMath math={String.raw`\text{–NH}_2`} /> group is an ultra-powerful <InlineMath math={String.raw`+R`} /> <strong>ortho/para-directing activator</strong>. Direct bromination in water produces instant white <strong>2,4,6-tribromoaniline</strong>. Worse yet, direct nitration with{' '}
          <InlineMath math={String.raw`\text{HNO}_3/\text{H}_2\text{SO}_4`} /> protonates aniline into the <strong>anilinium ion (<InlineMath math={String.raw`\text{–NH}_3^+`} />)</strong>, turning an ortho/para activator into a strongly <em>meta</em>-directing group and giving <strong>47% m-nitroaniline</strong>!
        </p>
        <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-3.5 text-sm">
          <strong className="text-rose-300">Friedel–Crafts Failure Rule:</strong> Aniline NEVER undergoes Friedel–Crafts alkylation or acylation because basic{' '}
          <InlineMath math={String.raw`\text{–NH}_2`} /> forms an insoluble acid–base salt (<InlineMath math={String.raw`\text{C}_6\text{H}_5\text{NH}_2^+\text{AlCl}_3^-`} />) with Lewis acid{' '}
          <InlineMath math={String.raw`\text{AlCl}_3`} />, putting a formal <InlineMath math={String.raw`+`} /> charge on nitrogen that strongly deactivates the ring!
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 06
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Aniline EAS Product &amp; Protection Predictor
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {ANILINE_EAS_CASES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCaseId(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                caseId === item.id
                  ? 'bg-amber-500 text-black font-bold border-amber-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2.5 text-sm">
          <div className="flex flex-wrap justify-between gap-2 text-xs font-mono">
            <span className="text-cyan-300">Conditions: {current.condition}</span>
            <span className="text-emerald-300">Major: {current.product}</span>
          </div>
          <BlockMath math={current.equation} />
          <p className="text-xs text-slate-400">{current.explanation}</p>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 3 — Synthesising Pure p-Nitroaniline from Aniline Without Meta Contamination"
        principle="Mask –NH₂ as an amide (acetanilide) to prevent protonation to anilinium ion and block ortho sterically."
        problem="How is aniline converted cleanly to p-nitroaniline (~90% yield) avoiding the 47% meta-nitroaniline byproduct?"
        steps={[
          {
            label: 'Step 1 (Mask)',
            content: String.raw`\text{C}_6\text{H}_5\text{NH}_2 + (\text{CH}_3\text{CO})_2\text{O} \xrightarrow{\text{pyridine}} \text{C}_6\text{H}_5\text{NHCOCH}_3\ (\text{Acetanilide}).`,
          },
          {
            label: 'Step 2 (Nitrate & Deprotect)',
            content: String.raw`\text{Acetanilide} \xrightarrow{\text{HNO}_3/\text{H}_2\text{SO}_4,\,288\text{ K}} p\text{-O}_2\text{NC}_6\text{H}_4\text{NHCOCH}_3 \xrightarrow{\text{H}_3\text{O}^+/\text{OH}^-} p\text{-Nitroaniline}.`,
          },
        ]}
        answer="(CH₃CO)₂O/pyridine → HNO₃/H₂SO₄ (288 K) → H₃O⁺ hydrolysis"
        insight="Cross-conjugation of the N lone pair with C=O in acetanilide reduces basicity enough to prevent anilinium salt formation while keeping para-direction crisp!"
      />
    </div>
  );
};
