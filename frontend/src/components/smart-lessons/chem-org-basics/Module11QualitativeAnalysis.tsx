import React, { useState } from 'react';
import { TestTube, AlertTriangle } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

interface LassaigneTarget {
  id: 'N' | 'S' | 'NS' | 'X' | 'P';
  label: string;
  fusionIon: string;
  reagent: string;
  positiveSign: string;
  reactionTex: string;
  caution: string;
}

const LASSAIGNE_TARGETS: LassaigneTarget[] = [
  {
    id: 'N',
    label: 'Nitrogen Only',
    fusionIon: 'NaCN',
    reagent: 'Boil with FeSO₄, then acidify with conc. H₂SO₄ (+ Fe³⁺)',
    positiveSign: 'Prussian Blue precipitate / colour: Fe₄[Fe(CN)₆]₃·xH₂O',
    reactionTex: String.raw`6\text{CN}^- + \text{Fe}^{2+} \longrightarrow [\text{Fe(CN)}_6]^{4-} \xrightarrow{\text{Fe}^{3+}} \text{Fe}_4[\text{Fe(CN)}_6]_3\ \text{(Prussian blue)}`,
    caution: 'Hydrazine (NH₂–NH₂) contains N but NO carbon, so without external carbon it fails Lassaigne’s N test!',
  },
  {
    id: 'S',
    label: 'Sulfur Only',
    fusionIon: 'Na₂S',
    reagent: 'Sodium nitroprusside OR acetic acid + lead acetate',
    positiveSign: 'Violet colour [Fe(CN)₅NOS]⁴⁻ OR black PbS precipitate',
    reactionTex: String.raw`\text{S}^{2-} + [\text{Fe(CN)}_5\text{NO}]^{2-} \longrightarrow [\text{Fe(CN)}_5\text{NOS}]^{4-}\ \text{(violet)}`,
    caution: 'Acidifying S²⁻ with HCl produces rotten-egg H₂S gas that blackens lead acetate paper.',
  },
  {
    id: 'NS',
    label: 'Both N & S Together',
    fusionIon: 'NaSCN (thiocyanate)',
    reagent: 'Neutral / acidified FeCl₃ solution (excess Na absent)',
    positiveSign: 'Blood-red complex [Fe(SCN)]²⁺',
    reactionTex: String.raw`\text{Na} + \text{C} + \text{N} + \text{S} \xrightarrow{\Delta} \text{NaSCN}, \qquad \text{Fe}^{3+} + \text{SCN}^- \longrightarrow [\text{Fe(SCN)}]^{2+}\ \text{(blood red)}`,
    caution: 'If fused with EXCESS sodium, NaSCN splits into NaCN + Na₂S, giving blue/violet tests separately instead of blood red.',
  },
  {
    id: 'X',
    label: 'Halogens (Cl, Br, I)',
    fusionIon: 'NaCl, NaBr, NaI',
    reagent: 'Boil with conc. HNO₃ first, cool, then add AgNO₃(aq)',
    positiveSign: 'AgCl (white, NH₄OH-soluble) | AgBr (pale yellow, sparingly) | AgI (yellow, insoluble)',
    reactionTex: String.raw`\text{NaCN} + \text{HNO}_3 \xrightarrow{\Delta} \text{HCN}\uparrow, \qquad \text{Na}_2\text{S} + 2\text{HNO}_3 \xrightarrow{\Delta} \text{H}_2\text{S}\uparrow`,
    caution: 'Boiling with HNO₃ is MANDATORY if N or S is present; otherwise CN⁻/S²⁻ form interfering AgCN or black Ag₂S precipitates!',
  },
  {
    id: 'P',
    label: 'Phosphorus',
    fusionIon: 'Oxidised by Na₂O₂ → Na₃PO₄',
    reagent: 'Boil with HNO₃, then add ammonium molybdate',
    positiveSign: 'Canary-yellow ammonium phosphomolybdate precipitate',
    reactionTex: String.raw`\text{H}_3\text{PO}_4 + 12(\text{NH}_4)_2\text{MoO}_4 + 21\text{HNO}_3 \longrightarrow (\text{NH}_4)_3\text{PO}_4\cdot 12\text{MoO}_3\downarrow`,
    caution: 'Do not confuse canary-yellow phosphomolybdate with yellow AgI (different reagent set: molybdate vs AgNO₃).',
  },
];

export const Module11QualitativeAnalysis: React.FC = () => {
  const [targetId, setTargetId] = useState<'N' | 'S' | 'NS' | 'X' | 'P'>('N');
  const item = LASSAIGNE_TARGETS.find((t) => t.id === targetId) || LASSAIGNE_TARGETS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          11.1 Detection of C &amp; H (CuO Oxidation) and Lassaigne’s Sodium Fusion Extract
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Dry-heating an organic sample with dry <InlineMath math={String.raw`\text{CuO}`} /> oxidises carbon to{' '}
          <InlineMath math={String.raw`\text{CO}_2`} /> (turns lime water milky) and hydrogen to{' '}
          <InlineMath math={String.raw`\text{H}_2\text{O}`} /> (turns white anhydrous <InlineMath math={String.raw`\text{CuSO}_4`} /> blue). For covalently bonded heteroatoms (N, S, Cl, Br, I), fusing the compound with metallic sodium converts inert covalent bonds into water-soluble <strong className="text-amber-300">ionic sodium salts</strong> (<InlineMath math={String.raw`\text{NaCN}, \text{Na}_2\text{S}, \text{NaSCN}, \text{NaX}`} />) so standard aqueous ionic tests work cleanly!
        </p>
      </section>

      {/* Interactive Lab 11 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 11
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <TestTube className="w-5 h-5 text-amber-400" />
            Lassaigne’s Sodium Fusion Diagnostic Bench
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {LASSAIGNE_TARGETS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTargetId(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                targetId === t.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-5 space-y-3 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-lg bg-[#090F22] p-3 border border-white/10">
              <span className="text-slate-400 font-mono block">Fusion Salt Formed</span>
              <span className="font-mono font-bold text-cyan-300 text-sm">{item.fusionIon}</span>
            </div>
            <div className="rounded-lg bg-[#090F22] p-3 border border-white/10">
              <span className="text-slate-400 font-mono block">Diagnostic Reagent</span>
              <span className="text-white font-medium">{item.reagent}</span>
            </div>
            <div className="rounded-lg bg-[#090F22] p-3 border border-emerald-500/25">
              <span className="text-emerald-300 font-mono block">Confirmatory Observation</span>
              <span className="text-white font-bold">{item.positiveSign}</span>
            </div>
          </div>

          <BlockMath math={item.reactionTex} />

          <div className="rounded-lg bg-rose-500/[0.06] border border-rose-500/20 p-3 flex items-start gap-2 text-slate-300">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-rose-300">Exam Pitfall:</strong> {item.caution}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
