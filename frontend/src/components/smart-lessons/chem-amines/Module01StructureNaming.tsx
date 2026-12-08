import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface AmineClassExample {
  id: string;
  formula: string;
  degree: '1° (Primary)' | '2° (Secondary)' | '3° (Tertiary)';
  type: 'Aliphatic' | 'Aryl / Mixed';
  iupac: string;
  common: string;
  note: string;
}

const AMINE_EXAMPLES: AmineClassExample[] = [
  {
    id: 'ch3ch2nh2',
    formula: 'CH₃CH₂NH₂',
    degree: '1° (Primary)',
    type: 'Aliphatic',
    iupac: 'Ethanamine',
    common: 'Ethylamine',
    note: 'Two H atoms remain on N; one alkyl group attached.',
  },
  {
    id: 'ch3nhch2ch3',
    formula: 'CH₃–NH–CH₂CH₃',
    degree: '2° (Secondary)',
    type: 'Aliphatic',
    iupac: 'N-Methylethanamine',
    common: 'Ethylmethylamine (Mixed)',
    note: 'Longest chain = ethane; shorter methyl sits on N as N-methyl prefix.',
  },
  {
    id: 'me3n',
    formula: '(CH₃)₃N',
    degree: '3° (Tertiary)',
    type: 'Aliphatic',
    iupac: 'N,N-Dimethylmethanamine',
    common: 'Trimethylamine (Simple)',
    note: 'All three H atoms of NH₃ replaced; zero N–H bonds left.',
  },
  {
    id: 'n_methylaniline',
    formula: 'C₆H₅–NH–CH₃',
    degree: '2° (Secondary)',
    type: 'Aryl / Mixed',
    iupac: 'N-Methylbenzenamine (N-Methylaniline)',
    common: 'N-Methylaniline',
    note: 'Still classified as an aromatic 2° amine; IUPAC keeps benzenamine / aniline as parent.',
  },
  {
    id: 'benzylamine',
    formula: 'C₆H₅–CH₂–NH₂',
    degree: '1° (Primary)',
    type: 'Aliphatic',
    iupac: 'Phenylmethanamine',
    common: 'Benzylamine (Aralkyl 1° amine)',
    note: 'NH₂ is on the sp³ CH₂ carbon (NOT directly on benzene ring), so it behaves like an aliphatic amine!',
  },
];

export const Module01StructureNaming: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('ch3nhch2ch3');
  const current = AMINE_EXAMPLES.find((e) => e.id === selectedId) || AMINE_EXAMPLES[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Structure */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Pyramidal <InlineMath math={String.raw`sp^3`} /> Geometry &amp; Nitrogen Lone Pair
        </h3>
        <p>
          Amines are alkyl or aryl derivatives of ammonia (<InlineMath math={String.raw`\text{NH}_3`} />). The nitrogen atom is{' '}
          <InlineMath math={String.raw`sp^3`} /> hybridised with three <InlineMath math={String.raw`\sigma`} /> bonds and one unshared electron pair occupying the fourth{' '}
          <InlineMath math={String.raw`sp^3`} /> orbital, creating a <strong>trigonal pyramidal</strong> shape. Because lone-pair–bond-pair repulsion squeezes bonding pairs together, the C–N–C/C–N–H angle narrows from{' '}
          <InlineMath math={String.raw`109.5^\circ`} /> to around <InlineMath math={String.raw`107^\circ\text{--}108^\circ`} /> (e.g., <InlineMath math={String.raw`108^\circ`} /> in trimethylamine).
        </p>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3 text-sm">
          <strong>Key Alcohol vs Amine Trap:</strong> Replacing ONE <InlineMath math={String.raw`\text{H}`} /> in <InlineMath math={String.raw`\text{NH}_3`} /> makes a{' '}
          <InlineMath math={String.raw`1^\circ`} /> amine (<InlineMath math={String.raw`\text{RNH}_2`} />), TWO <InlineMath math={String.raw`\text{H}`} />s makes a{' '}
          <InlineMath math={String.raw`2^\circ`} /> amine (<InlineMath math={String.raw`\text{R}_2\text{NH}`} />), and THREE <InlineMath math={String.raw`\text{H}`} />s makes a{' '}
          <InlineMath math={String.raw`3^\circ`} /> amine (<InlineMath math={String.raw`\text{R}_3\text{N}`} />). Notice how <InlineMath math={String.raw`(\text{CH}_3)_3\text{C–NH}_2`} /> is a{' '}
          <strong><InlineMath math={String.raw`1^\circ`} /> amine</strong> (only one alkyl substituent on N), even though the alkyl carbon is tertiary!
        </div>
      </section>

      {/* Classification & Nomenclature */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Simple vs Mixed Amines &amp; IUPAC Rules
        </h3>
        <p>
          Secondary and tertiary amines are called <strong>simple</strong> when all alkyl/aryl groups attached to nitrogen are identical (e.g.,{' '}
          <InlineMath math={String.raw`(\text{C}_2\text{H}_5)_2\text{NH}`} />), and <strong>mixed</strong> when different groups are bonded (e.g.,{' '}
          <InlineMath math={String.raw`\text{CH}_3\text{NHC}_2\text{H}_5`} />). In IUPAC naming:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#090E20] p-3">
          <BlockMath math={String.raw`\text{Alkane} - \text{e} + \text{amine} \longrightarrow \text{Alkanamine} \quad (\text{or } N\text{-Alkylalkanamine for } 2^\circ/3^\circ)`} />
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 01
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Amine Degree &amp; IUPAC Nomenclature Classifier
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {AMINE_EXAMPLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                selectedId === item.id
                  ? 'bg-amber-500 text-black font-bold border-amber-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {item.formula}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-amber-300 font-bold">{current.degree}</span>
            <span className="text-cyan-300">{current.type}</span>
          </div>
          <div className="text-sm text-white">
            <strong>IUPAC:</strong> {current.iupac} &nbsp;|&nbsp;{' '}
            <span className="text-slate-300">Common: {current.common}</span>
          </div>
          <p className="text-xs text-slate-400">{current.note}</p>
        </div>
      </section>
    </div>
  );
};
