import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { classifyAlphaReaction } from './chemAldehydesEngine';

interface AlphaSubstrateOption {
  id: string;
  label: string;
  formula: string;
  alphaH: number;
  selfProduct: string;
  selfCondensationProduct: string;
  note: string;
}

const ALPHA_SUBSTRATES: AlphaSubstrateOption[] = [
  {
    id: 'ethanal',
    label: 'Ethanal (CH₃CHO)',
    formula: 'CH₃CHO',
    alphaH: 3,
    selfProduct: '3-Hydroxybutanal (Aldol)',
    selfCondensationProduct: 'But-2-enal (Crotonaldehyde) + H₂O',
    note: '3 acidic α-H atoms give a resonance-stabilised enolate with dilute NaOH.',
  },
  {
    id: 'propanone',
    label: 'Propanone (CH₃COCH₃)',
    formula: 'CH₃COCH₃',
    alphaH: 6,
    selfProduct: '4-Hydroxy-4-methylpentan-2-one (Diacetone alcohol)',
    selfCondensationProduct: '4-Methylpent-3-en-2-one (Mesityl oxide) + H₂O',
    note: '6 α-H atoms; Ba(OH)₂ triggers aldol, which dehydrates cleanly on warming.',
  },
  {
    id: 'methanal',
    label: 'Methanal / Formaldehyde (HCHO)',
    formula: 'HCHO',
    alphaH: 0,
    selfProduct: 'Methanol (CH₃OH) + Sodium formate (HCOONa)',
    selfCondensationProduct: 'Disproportionation complete (Cannizzaro, no dehydration)',
    note: 'No α-carbon at all (0 α-H); 50% KOH/NaOH causes hydride transfer redox.',
  },
  {
    id: 'benzaldehyde',
    label: 'Benzaldehyde (C₆H₅CHO)',
    formula: 'C₆H₅CHO',
    alphaH: 0,
    selfProduct: 'Benzyl alcohol (C₆H₅CH₂OH) + Potassium benzoate (C₆H₅COOK)',
    selfCondensationProduct: 'Disproportionation complete (Cannizzaro, no dehydration)',
    note: 'sp² ipso-ring carbon carries zero α-hydrogens; undergoes Cannizzaro cleanly.',
  },
  {
    id: 'pivaldehyde',
    label: '2,2-Dimethylpropanal ((CH₃)₃CCHO)',
    formula: '(CH₃)₃CCHO',
    alphaH: 0,
    selfProduct: '2,2-Dimethylpropan-1-ol + Potassium 2,2-dimethylpropanoate',
    selfCondensationProduct: 'Disproportionation complete (Cannizzaro)',
    note: 'Classic JEE/IAT trap: α-carbon is present, yet has ZERO α-H atoms!',
  },
];

export const Module06AldolCannizzaro: React.FC = () => {
  const [subAId, setSubAId] = useState<string>('ethanal');
  const [mode, setMode] = useState<'self' | 'crossed_methanal'>('self');
  const [heated, setHeated] = useState<boolean>(true);

  const subA = ALPHA_SUBSTRATES.find((s) => s.id === subAId) || ALPHA_SUBSTRATES[0];
  const verdict = classifyAlphaReaction(subA.alphaH, heated);

  const crossedSummary =
    subA.id === 'methanal'
      ? 'Self-Cannizzaro of HCHO -> CH3OH + HCOOK (always oxidised to formate).'
      : subA.alphaH === 0
      ? `Crossed Cannizzaro (${subA.formula} + HCHO): HCHO is MORE reactive toward OH⁻ addition, so HCHO is selectively OXIDISED to HCOO⁻ while ${subA.formula} is REDUCED to its alcohol!`
      : `Crossed Condensation (${subA.formula} + HCHO): ${subA.formula} supplies the α-H enolate and attacks electrophilic HCHO cleanly (Claisen–Schmidt style when heated).`;

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Core Concepts */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Why <InlineMath math={String.raw`\alpha`} />-Hydrogens Are Acidic
        </h3>
        <p>
          Unlike alkane <InlineMath math={String.raw`\text{C–H}`} /> bonds (<InlineMath math={String.raw`\text{p}K_a \approx 50`} />), the{' '}
          <InlineMath math={String.raw`\alpha`} />-hydrogen attached to the carbon adjacent to a carbonyl (<InlineMath math={String.raw`>\text{C}=\text{O}`} />)
          exhibits marked acidity (<InlineMath math={String.raw`\text{p}K_a \approx 17\text{--}20`} />). Two synergistic effects operate simultaneously:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
          <li>
            <strong>Strong <InlineMath math={String.raw`-I`} /> Electron Withdrawal:</strong> The electronegative carbonyl group pulls electron density away from the{' '}
            <InlineMath math={String.raw`\alpha\text{-C–H}`} /> bond.
          </li>
          <li>
            <strong>Resonance-Stabilised Enolate Ion:</strong> Deprotonation leaves a carbanion whose negative charge delocalises onto the electronegative carbonyl oxygen:
          </li>
        </ul>
        <div className="rounded-xl border border-cyan-500/20 bg-[#0A1022] p-3">
          <BlockMath math={String.raw`\text{HO}^- + \text{H–CH}_2\text{–CH}=\text{O} \rightleftharpoons \text{H}_2\text{O} + \left[\overset{\ominus}{\text{C}}\text{H}_2\text{–CH}=\text{O} \longleftrightarrow \text{CH}_2=\text{CH–O}^\ominus\right]`} />
        </div>
      </section>

      {/* Aldol vs Cross Aldol */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Aldol Reaction, Dehydration &amp; Cross-Aldol Condensation
        </h3>
        <p>
          Aldehydes and ketones containing at least one <InlineMath math={String.raw`\alpha`} />-hydrogen undergo nucleophilic self-addition in dilute alkali (<InlineMath math={String.raw`\text{dil. NaOH}`} /> or{' '}
          <InlineMath math={String.raw`\text{Ba(OH)}_2`} />) to yield a <InlineMath math={String.raw`\beta`} />-hydroxy aldehyde (<strong>aldol</strong>) or <InlineMath math={String.raw`\beta`} />-hydroxy ketone (<strong>ketol</strong>). Gentle heating eliminates{' '}
          <InlineMath math={String.raw`\text{H}_2\text{O}`} /> to form a conjugated <InlineMath math={String.raw`\alpha,\beta`} />-unsaturated carbonyl:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#090E20] p-3 space-y-2">
          <BlockMath math={String.raw`2\,\text{CH}_3\text{CHO} \xrightarrow{\text{dil. NaOH}} \text{CH}_3\text{–CH(OH)–CH}_2\text{–CHO} \xrightarrow{\Delta,\ -\text{H}_2\text{O}} \text{CH}_3\text{–CH}=\text{CH–CHO} \ (\text{But-2-enal})`} />
          <BlockMath math={String.raw`2\,\text{CH}_3\text{COCH}_3 \xrightarrow{\text{Ba(OH)}_2} (\text{CH}_3)_2\text{C(OH)–CH}_2\text{COCH}_3 \xrightarrow{\Delta,\ -\text{H}_2\text{O}} (\text{CH}_3)_2\text{C}=\text{CH–COCH}_3`} />
        </div>
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-sm">
          <strong className="text-amber-300">Cross-Aldol Rule:</strong> Mixing two DIFFERENT carbonyls both possessing <InlineMath math={String.raw`\alpha`} />-H (e.g. ethanal + propanal) yields a mixture of{' '}
          <strong>4 condensation products</strong> (2 self-aldols + 2 cross-aldols). To get a single clean cross-aldol, pair one <InlineMath math={String.raw`\alpha`} />-H ketone/aldehyde with an aromatic aldehyde lacking <InlineMath math={String.raw`\alpha`} />-H (e.g. acetophenone + benzaldehyde <InlineMath math={String.raw`\to`} /> chalcone, Claisen–Schmidt condensation).
        </div>
      </section>

      {/* Cannizzaro & Ring EAS */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Cannizzaro Self-Redox &amp; Aromatic Ring Substitution
        </h3>
        <p>
          Aldehydes containing <strong>NO <InlineMath math={String.raw`\alpha`} />-hydrogen</strong> (<InlineMath math={String.raw`\text{HCHO}`} />, <InlineMath math={String.raw`\text{C}_6\text{H}_5\text{CHO}`} />,{' '}
          <InlineMath math={String.raw`(\text{CH}_3)_3\text{CCHO}`} />, chloral) cannot form enolates. In concentrated alkali (<InlineMath math={String.raw`50\%\text{ KOH}`} /> or <InlineMath math={String.raw`\text{NaOH}`} />), they undergo intermolecular hydride transfer (disproportionation) yielding one alcohol molecule and one carboxylic acid salt:
        </p>
        <div className="rounded-xl border border-emerald-500/20 bg-[#08151A] p-3 space-y-2">
          <BlockMath math={String.raw`2\,\text{HCHO} + \text{conc. KOH} \xrightarrow{\Delta} \text{CH}_3\text{OH} + \text{HCOOK}`} />
          <BlockMath math={String.raw`2\,\text{C}_6\text{H}_5\text{CHO} + \text{conc. NaOH} \xrightarrow{\Delta} \text{C}_6\text{H}_5\text{CH}_2\text{OH} + \text{C}_6\text{H}_5\text{COONa}`} />
        </div>
        <p className="text-sm text-slate-300">
          <strong>Electrophilic Aromatic Substitution (EAS):</strong> The <InlineMath math={String.raw`\text{–CHO}`} /> and <InlineMath math={String.raw`\text{–COR}`} /> groups withdraw <InlineMath math={String.raw`\pi`} />-electrons (<InlineMath math={String.raw`-R, -I`} />), deactivating the benzene ring and directing incoming electrophiles cleanly to the <strong>meta</strong> position (e.g., benzaldehyde + <InlineMath math={String.raw`\text{HNO}_3/\text{H}_2\text{SO}_4`} /> at <InlineMath math={String.raw`273\text{--}283\text{ K}`} /> gives <em>m</em>-nitrobenzaldehyde).
        </p>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 06
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Aldol vs Cannizzaro Predictor Studio
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {ALPHA_SUBSTRATES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubAId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                subAId === s.id
                  ? 'bg-cyan-500 text-black font-bold border-cyan-400'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex rounded-xl overflow-hidden border border-white/10">
            <button
              type="button"
              onClick={() => setMode('self')}
              className={`px-3 py-1.5 cursor-pointer font-semibold ${
                mode === 'self' ? 'bg-amber-500 text-black' : 'bg-white/5 text-slate-300'
              }`}
            >
              Self-Reaction (Substrate A only)
            </button>
            <button
              type="button"
              onClick={() => setMode('crossed_methanal')}
              className={`px-3 py-1.5 cursor-pointer font-semibold ${
                mode === 'crossed_methanal' ? 'bg-amber-500 text-black' : 'bg-white/5 text-slate-300'
              }`}
            >
              Crossed with Methanal (HCHO)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setHeated((v) => !v)}
            className={`px-3 py-1.5 rounded-xl border cursor-pointer font-mono ${
              heated
                ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                : 'bg-white/5 border-white/10 text-slate-300'
            }`}
          >
            {heated ? 'Conditions: Heat Applied (Δ)' : 'Conditions: Mild / Room Temp'}
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-amber-300">
              α-Hydrogens detected: {subA.alphaH}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                verdict.pathway === 'Aldol Condensation'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
              }`}
            >
              {mode === 'crossed_methanal' && subA.alphaH === 0
                ? 'Crossed Cannizzaro Disproportionation'
                : verdict.pathway}
            </span>
          </div>
          <div className="text-sm text-white font-semibold">
            {mode === 'self'
              ? heated
                ? subA.selfCondensationProduct
                : subA.selfProduct
              : crossedSummary}
          </div>
          <p className="text-xs text-slate-400">
            {mode === 'self' ? `${subA.note} (${verdict.productsSummary})` : subA.note}
          </p>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 2 — Predicting Crossed-Cannizzaro & Cross-Aldol Products"
        principle="Compare α-H count and carbonyl electrophilicity during OH⁻ nucleophilic attack."
        problem="Write the organic products formed when (a) benzaldehyde is warmed with methanal in 50% KOH, and (b) propanone undergoes self-aldol followed by heating."
        steps={[
          {
            label: '(a) Crossed Cannizzaro',
            content: String.raw`\text{Neither C}_6\text{H}_5\text{CHO nor HCHO has }\alpha\text{-H. Less hindered HCHO adds OH}^-\text{ faster and transfers H}^-:\ \text{C}_6\text{H}_5\text{CHO} + \text{HCHO} \xrightarrow{50\%\text{ KOH}} \text{C}_6\text{H}_5\text{CH}_2\text{OH} + \text{HCOOK}.`,
          },
          {
            label: '(b) Propanone Self-Aldol + Δ',
            content: String.raw`\text{Propanone has 6 }\alpha\text{-H: } 2\,\text{CH}_3\text{COCH}_3 \xrightarrow{\text{Ba(OH)}_2} (\text{CH}_3)_2\text{C(OH)CH}_2\text{COCH}_3 \xrightarrow{\Delta} (\text{CH}_3)_2\text{C}=\text{CHCOCH}_3 + \text{H}_2\text{O}.`,
          },
        ]}
        answer="(a) Benzyl alcohol + Potassium formate; (b) 4-Methylpent-3-en-2-one"
        insight="Always remember: in any Crossed Cannizzaro with formaldehyde (HCHO), HCHO invariably acts as the reducing agent and gets oxidised to formate!"
      />
    </div>
  );
};
