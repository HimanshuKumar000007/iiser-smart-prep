import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface AmineReactionTest {
  id: string;
  label: string;
  deg1: string;
  deg2: string;
  deg3: string;
  reagentNote: string;
}

const DIAGNOSTIC_TESTS: AmineReactionTest[] = [
  {
    id: 'carbylamine',
    label: 'Carbylamine Test (CHCl₃ + alc. KOH, Δ)',
    deg1: 'POSITIVE (+): Foul-smelling isocyanide (R–NC / Ar–NC)! Works for BOTH aliphatic AND aromatic 1° amines!',
    deg2: 'NEGATIVE (−): No isocyanide formed; no odour.',
    deg3: 'NEGATIVE (−): No reaction.',
    reagentNote: 'Gold-standard confirmatory test specifically for ANY primary (1°) amine — aliphatic or aniline.',
  },
  {
    id: 'acylation',
    label: 'Acylation (CH₃COCl or (CH₃CO)₂O + Pyridine)',
    deg1: 'Forms N-substituted amide (R–NH–COCH₃) + HCl (1° amine gives amide with 1 N–H left).',
    deg2: 'Forms N,N-disubstituted amide (R₂N–COCH₃) + HCl.',
    deg3: 'NO REACTION: 3° amines lack any replaceable N–H proton!',
    reagentNote: 'Pyridine/base traps liberated HCl so it cannot protonate the remaining unreacted amine.',
  },
  {
    id: 'hno2',
    label: 'Nitrous Acid (NaNO₂ + HCl, 273–278 K)',
    deg1: 'Aliphatic RNH₂ evolves brisk N₂↑ gas quantitatively (+ R–OH); Aromatic ArNH₂ forms stable ArN₂⁺Cl⁻ in ice!',
    deg2: 'Forms yellow oily N-nitrosamine (R₂N–N=O), insoluble in acid (Liebermann nitroso test!).',
    deg3: 'Aliphatic 3° simply dissolves as soluble R₃NH⁺NO₂⁻ salt; N,N-dimethylaniline gives green p-nitroso derivative.',
    reagentNote: 'Separates aliphatic 1° (N₂ gas), aromatic 1° (diazonium salt), and 2° (yellow oil) in cold solution.',
  },
];

export const Module04ReactionsAndTests: React.FC = () => {
  const [testId, setTestId] = useState<string>('carbylamine');
  const current = DIAGNOSTIC_TESTS.find((t) => t.id === testId) || DIAGNOSTIC_TESTS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Nucleophilicity, Acylation & Carbylamine */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Acylation of <InlineMath math={String.raw`1^\circ/2^\circ`} /> Amines &amp; Carbylamine Isocyanide Test
        </h3>
        <p>
          Primary and secondary amines carry active <InlineMath math={String.raw`\text{N–H}`} /> protons and act as nucleophiles toward acid chlorides, anhydrides, and esters (in the presence of pyridine to remove HCl), yielding substituted amides. Tertiary amines (<InlineMath math={String.raw`\text{R}_3\text{N}`} />) lack an{' '}
          <InlineMath math={String.raw`\text{N–H}`} /> hydrogen and do not undergo acylation.
        </p>
        <div className="rounded-xl border border-amber-500/25 bg-[#161020] p-3.5 space-y-2">
          <div className="text-xs font-mono text-amber-300 uppercase">Carbylamine Reaction (1° Amines Only!)</div>
          <BlockMath math={String.raw`\text{R–NH}_2 + \text{CHCl}_3 + 3\,\text{KOH(alc)} \xrightarrow{\Delta} \text{R–N}\equiv\text{C} \ (\text{foul isocyanide}) + 3\,\text{KCl} + 3\,\text{H}_2\text{O}`} />
        </div>
      </section>

      {/* Nitrous Acid Distinction */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Action of Nitrous Acid (<InlineMath math={String.raw`\text{HNO}_2`} /> generated in situ from <InlineMath math={String.raw`\text{NaNO}_2 + \text{HCl}`} />)
        </h3>
        <p>
          Aliphatic <InlineMath math={String.raw`1^\circ`} /> amines react via highly unstable <InlineMath math={String.raw`\text{R–N}_2^+\text{Cl}^-`} /> which immediately collapses to release quantitative nitrogen gas bubbles (<InlineMath math={String.raw`\text{N}_2\uparrow`} />) and alcohols—providing a classic volumetric assay for amino groups. Aromatic{' '}
          <InlineMath math={String.raw`1^\circ`} /> amines instead form cold-stable arenediazonium salts at <InlineMath math={String.raw`273\text{--}278\text{ K}`} />.
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 04
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            <InlineMath math={String.raw`1^\circ/2^\circ/3^\circ`} /> Chemical Reagent Diagnostic Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {DIAGNOSTIC_TESTS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTestId(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                testId === t.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {t.label.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3">
            <div className="font-mono font-bold text-emerald-300 mb-1">1° Amine (RNH₂ / ArNH₂)</div>
            <p className="text-slate-200">{current.deg1}</p>
          </div>
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3">
            <div className="font-mono font-bold text-amber-300 mb-1">2° Amine (R₂NH)</div>
            <p className="text-slate-200">{current.deg2}</p>
          </div>
          <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-3">
            <div className="font-mono font-bold text-rose-300 mb-1">3° Amine (R₃N)</div>
            <p className="text-slate-200">{current.deg3}</p>
          </div>
        </div>
        <p className="text-xs text-slate-400">{current.reagentNote}</p>
      </section>
    </div>
  );
};
