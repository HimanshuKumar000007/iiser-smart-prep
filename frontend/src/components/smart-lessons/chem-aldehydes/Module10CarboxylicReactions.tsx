import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface ReactionCase {
  id: string;
  label: string;
  bondType: string;
  reagent: string;
  equation: string;
  keyDiagnostic: string;
}

const CARBOXYLIC_REACTIONS: ReactionCase[] = [
  {
    id: 'nahco3',
    label: 'NaHCO₃ Test (Diagnostic)',
    bondType: 'O–H Cleavage',
    reagent: 'Aqueous NaHCO₃',
    equation: String.raw`\text{RCOOH} + \text{NaHCO}_3 \longrightarrow \text{RCOONa} + \text{H}_2\text{O} + \text{CO}_2\uparrow`,
    keyDiagnostic: 'Brisk CO₂ effervescence separates RCOOH (and 2,4,6-trinitrophenol) cleanly from ordinary phenols and alcohols!',
  },
  {
    id: 'socl2',
    label: 'SOCl₂ Acyl Chlorination',
    bondType: 'C–OH Cleavage',
    reagent: 'SOCl₂ (Thionyl chloride)',
    equation: String.raw`\text{RCOOH} + \text{SOCl}_2 \longrightarrow \text{RCOCl} + \text{SO}_2\uparrow + \text{HCl}\uparrow`,
    keyDiagnostic: 'Preferred over PCl₅/PCl₃ because both byproducts (SO₂ and HCl) escape cleanly as gases!',
  },
  {
    id: 'sodalime',
    label: 'Soda-Lime Decarboxylation',
    bondType: 'Whole –COOH Loss',
    reagent: 'NaOH + CaO (3:1), Heat (Δ)',
    equation: String.raw`\text{RCOONa} + \text{NaOH} \xrightarrow{\text{CaO},\,\Delta} \text{R–H} + \text{Na}_2\text{CO}_3`,
    keyDiagnostic: 'Step-down reaction: produces an alkane/arene with ONE LESS carbon atom than the parent acid.',
  },
  {
    id: 'hvz',
    label: 'HVZ α-Halogenation',
    bondType: 'α-C–H Substitution',
    reagent: '1) Cl₂ or Br₂ / Red Phosphorus   2) H₂O',
    equation: String.raw`\text{R–CH}_2\text{–COOH} \xrightarrow[\text{2) }\text{H}_2\text{O}]{\text{1) }\text{X}_2/\text{Red P}} \text{R–CH(X)–COOH}`,
    keyDiagnostic: 'Requires at least ONE α-hydrogen! HCOOH, CCl₃COOH, and C₆H₅COOH do NOT give the HVZ reaction.',
  },
  {
    id: 'eas_fc',
    label: 'Aromatic Ring EAS & No F–C',
    bondType: 'Benzene Ring Reaction',
    reagent: 'HNO₃/H₂SO₄ or Br₂/FeBr₃ (Friedel–Crafts fails!)',
    equation: String.raw`\text{C}_6\text{H}_5\text{COOH} + \text{HNO}_3/\text{H}_2\text{SO}_4 \longrightarrow m\text{-NO}_2\text{C}_6\text{H}_4\text{COOH}`,
    keyDiagnostic: '–COOH is strongly deactivating and meta-directing; NEVER undergoes Friedel–Crafts alkylation/acylation because it binds AlCl₃!',
  },
];

export const Module10CarboxylicReactions: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('hvz');
  const current = CARBOXYLIC_REACTIONS.find((r) => r.id === selectedId) || CARBOXYLIC_REACTIONS[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* O-H & C-OH Cleavages */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. <InlineMath math={String.raw`\text{O–H}`} /> vs <InlineMath math={String.raw`\text{C–OH}`} /> Bond Cleavage (Esterification, <InlineMath math={String.raw`\text{SOCl}_2`} /> &amp; Amides)
        </h3>
        <p>
          Carboxylic acids liberate <InlineMath math={String.raw`\text{H}_2`} /> with <InlineMath math={String.raw`\text{Na}`} /> and brisk <InlineMath math={String.raw`\text{CO}_2`} /> with{' '}
          <InlineMath math={String.raw`\text{NaHCO}_3`} /> (distinguishing them from phenols). On heating with{' '}
          <InlineMath math={String.raw`\text{P}_2\text{O}_5`} /> or mineral acid they lose water between two molecules to yield <strong>acid anhydrides</strong>. With alcohols in dry{' '}
          <InlineMath math={String.raw`\text{HCl}`} />/conc. <InlineMath math={String.raw`\text{H}_2\text{SO}_4`} /> (Fischer esterification), <InlineMath math={String.raw`\text{O}^{18}`} /> labelling proves the{' '}
          <InlineMath math={String.raw`\text{–OH}`} /> comes from the <em>acid</em> and the <InlineMath math={String.raw`\text{–OR}’`} /> comes from the <em>alcohol</em>:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#090E20] p-3 space-y-2">
          <BlockMath math={String.raw`\text{RCOOH} + \text{R}’\text{–}^{18}\text{OH} \xrightleftharpoons{\text{H}^+} \text{RCO}^{18}\text{OR}’ + \text{H}_2\text{O}`} />
          <BlockMath math={String.raw`\text{C}_6\text{H}_4(\text{COOH})_2 \ (1,2) \xrightarrow{\text{NH}_3,\,\Delta} \text{Phthalimide} + 2\,\text{H}_2\text{O} + \text{NH}_3`} />
        </div>
      </section>

      {/* Reduction, Decarboxylation & HVZ */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Selective Reduction, Decarboxylation &amp; Hell–Volhard–Zelinsky (HVZ)
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
          <li>
            <strong>Reduction to <InlineMath math={String.raw`1^\circ`} /> Alcohols:</strong> Requires strong <InlineMath math={String.raw`\text{LiAlH}_4/\text{ether}`} /> or{' '}
            <InlineMath math={String.raw`\text{B}_2\text{H}_6`} /> followed by <InlineMath math={String.raw`\text{H}_3\text{O}^+`} />. Notably, mild <InlineMath math={String.raw`\text{NaBH}_4`} />{' '}
            <strong>does NOT</strong> reduce <InlineMath math={String.raw`\text{–COOH}`} />!
          </li>
          <li>
            <strong>Decarboxylation:</strong> Soda-lime (<InlineMath math={String.raw`\text{NaOH}+\text{CaO},\,\Delta`} />) strips <InlineMath math={String.raw`\text{CO}_2`} /> leaving{' '}
            <InlineMath math={String.raw`\text{R–H}`} /> (<InlineMath math={String.raw`-1`} /> carbon), whereas Kolbe electrolysis of aqueous sodium carboxylates yields coupled alkanes{' '}
            <InlineMath math={String.raw`\text{R–R}`} /> at the anode.
          </li>
          <li>
            <strong>HVZ Reaction:</strong> Treating an <InlineMath math={String.raw`\alpha`} />-H carboxylic acid with <InlineMath math={String.raw`\text{Cl}_2`} /> or <InlineMath math={String.raw`\text{Br}_2`} /> + small{' '}
            <strong>red phosphorus</strong> selectively substitutes one <InlineMath math={String.raw`\alpha`} />-hydrogen via an acyl-halide enol intermediate.
          </li>
        </ul>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 10
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Carboxylic Cleavage &amp; HVZ <InlineMath math={String.raw`\alpha`} />-Halogenation Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {CARBOXYLIC_REACTIONS.map((item) => (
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
              {item.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-cyan-300">{current.bondType}</span>
            <span className="text-amber-300">Reagent: {current.reagent}</span>
          </div>
          <BlockMath math={current.equation} />
          <p className="text-xs text-slate-300">{current.keyDiagnostic}</p>
        </div>
      </section>
    </div>
  );
};
