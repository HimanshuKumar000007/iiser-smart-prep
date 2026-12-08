import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
  SolvedExampleCard,
} from './bioComponents';
import { computeCalvinAccounting } from './bioPlantPhysioEngine';

type CalvinStage = 'carboxylation' | 'reduction' | 'regeneration';

const STAGE_NOTES: Record<
  CalvinStage,
  {
    title: string;
    equation: string;
    detail: string;
  }
> = {
  carboxylation: {
    title: 'Stage I — Carboxylation (Catalysed by RuBisCO)',
    equation: '3 RuBP (5C) + 3 CO₂ (1C) → [3 unstable 6C] → 6 × 3-PGA (3C)',
    detail: 'Most crucial step: RuBisCO covalently fixes inorganic CO₂ onto the 5-carbon ketose acceptor ribulose-1,5-bisphosphate (RuBP), forming a transient 6C intermediate that splits immediately into two 3-carbon 3-phosphoglycerate (3-PGA) molecules—hence "C₃ pathway"!',
  },
  reduction: {
    title: 'Stage II — Reduction (Consumes 2 ATP + 2 NADPH per CO₂)',
    equation: '6 × 3-PGA (3C) + 6 ATP + 6 NADPH → 6 × G3P / Triose-P (3C) + 6 ADP + 6 Pᵢ + 6 NADP⁺',
    detail: 'Each 3-PGA is phosphorylated by ATP to 1,3-bisphosphoglycerate and reduced by NADPH to glyceraldehyde-3-phosphate (G3P). For 3 CO₂ fixed, 6 G3P (18C total) exist—only 1 net G3P (3C) can be exported while 5 G3P stay inside the cycle!',
  },
  regeneration: {
    title: 'Stage III — RuBP Regeneration (Consumes 1 ATP per CO₂)',
    equation: '5 × G3P (5 × 3C = 15C) + 3 ATP → 3 × RuBP (3 × 5C = 15C) + 3 ADP',
    detail: 'Transketolase/aldolase sugar rearrangements convert five 3-carbon G3P molecules (15C) back into three 5-carbon RuBP acceptors (15C) using 3 ATP, keeping carbon fixation continuous without depleting RuBP.',
  },
};

export const Module06CalvinCycle: React.FC = () => {
  const [co2Count, setCo2Count] = useState(6);
  const [stage, setStage] = useState<CalvinStage>('carboxylation');
  const [isC4Compare, setIsC4Compare] = useState(false);

  const ledger = computeCalvinAccounting(co2Count, isC4Compare);
  const currStage = STAGE_NOTES[stage];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Three Stages of the Calvin–Benson Cycle (C₃ Carbon Fixation)
        </h3>
        <p>
          Using ¹⁴C radioactive carbon tracing on green alga <em>Chlorella</em>, Melvin Calvin demonstrated that the very first stable radioactive intermediate is a 3-carbon organic acid—<strong>3-phosphoglyceric acid (3-PGA)</strong>. Unlike a common misconception, the primary CO₂ acceptor molecule is a <strong>5-carbon ketose sugar, RuBP</strong> (ribulose-1,5-bisphosphate), fixed by <strong>RuBisCO</strong> (ribulose-1,5-bisphosphate carboxylase/oxygenase)—the most abundant protein in the biosphere.
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center space-y-1">
          <BlockMath math={String.raw`\text{Per }1\;\mathrm{CO_2}: 3\;\mathrm{ATP} + 2\;\mathrm{NADPH} \qquad\Longrightarrow\qquad \text{Per }6\;\mathrm{CO_2}\;(\text{1 hexose eq.}): \mathbf{18\;\mathrm{ATP} + 12\;\mathrm{NADPH}}`} />
          <p className="text-[11px] text-slate-400">
            Although photons do not strike Calvin-cycle enzymes directly, the cycle runs strictly in the <strong>light</strong> because light reactions supply ATP + NADPH and activate stromal RuBisCO &amp; phosphatase enzymes via thioredoxin &amp; alkaline stromal pH!
          </p>
        </div>
      </section>

      {/* Flagship Lab 06 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Flagship Interactive Laboratory • 06
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Calvin Cycle &amp; Carbon–Energy Accounting Studio
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setIsC4Compare(false)}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                !isC4Compare ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              C₃ Pathway
            </button>
            <button
              type="button"
              onClick={() => setIsC4Compare(true)}
              className={`px-3 py-1 rounded-xl cursor-pointer border ${
                isC4Compare ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              C₄ Pathway (PEP + Calvin)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">CO₂ Molecules Fixed (Triose-Balanced Multiples of 3):</span>
          {[3, 6, 9, 12].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCo2Count(n)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                co2Count === n ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              {n} CO₂
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="rounded-xl bg-[#060916]/90 p-3 border border-white/10">
            <div className="text-[11px] text-slate-400">RuBP Participating</div>
            <strong className="text-lg text-sky-300">{ledger.rubpParticipating}</strong>
            <div className="text-[10px] text-slate-500">{5 * ledger.rubpParticipating}C backbone</div>
          </div>
          <div className="rounded-xl bg-[#060916]/90 p-3 border border-white/10">
            <div className="text-[11px] text-slate-400">ATP Equivalents</div>
            <strong className="text-2xl text-amber-300">{ledger.totalAtpEquivalents}</strong>
            <div className="text-[10px] text-slate-500">
              {isC4Compare ? `${ledger.calvinAtp} Calvin + ${ledger.c4ConcentratingAtp} C₄ pump` : '2n Red. + 1n Regen.'}
            </div>
          </div>
          <div className="rounded-xl bg-[#060916]/90 p-3 border border-white/10">
            <div className="text-[11px] text-slate-400">NADPH Consumed</div>
            <strong className="text-2xl text-emerald-300">{ledger.nadphConsumed}</strong>
            <div className="text-[10px] text-slate-500">Reduction stage only</div>
          </div>
          <div className="rounded-xl bg-[#060916]/90 p-3 border border-white/10">
            <div className="text-[11px] text-slate-400">Net G3P Equiv.</div>
            <strong className="text-2xl text-rose-300">{ledger.netTriosePhosphateEquivalents}</strong>
            <div className="text-[10px] text-slate-500">
              ({ledger.trioseAllocatedToRegen} G3P → RuBP)
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/35 p-3 text-xs text-emerald-200 font-mono">
          {ledger.note}
        </div>

        {/* Stage Inspector */}
        <div className="space-y-3 rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {(['carboxylation', 'reduction', 'regeneration'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStage(s)}
                className={`px-3 py-1.5 rounded-xl capitalize cursor-pointer border ${
                  stage === s ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="text-amber-300 font-bold text-sm">{currStage.title}</div>
          <div className="rounded-lg bg-black/45 px-3 py-2 font-mono text-xs text-sky-200 border border-white/10">
            {currStage.equation}
          </div>
          <p className="text-xs sm:text-sm text-slate-300">{currStage.detail}</p>
        </div>
      </section>

      <SolvedExampleCard
        title="Accounting for Net Triose-Phosphate Export vs RuBP Regeneration"
        principle="Carbon & Energy Conservation in the Calvin Cycle"
        problem="Why must the Calvin cycle consume $18\;\mathrm{ATP}$ and $12\;\mathrm{NADPH}$ per hexose equivalent ($6\;\mathrm{CO_2}$), and how many triose-phosphate ($3\mathrm{C}$) molecules are routed to regeneration versus net export?"
        steps={[
          {
            label: 'Carbon entry & 3-PGA formation',
            content: String.raw`$$6\;\mathrm{RuBP}\;(30\mathrm{C}) + 6\;\mathrm{CO_2}\;(6\mathrm{C}) \xrightarrow{\text{RuBisCO}} 12 \times 3\text{-}\mathrm{PGA}\;(36\mathrm{C})$$`,
          },
          {
            label: 'Reduction & Net Export split',
            content: String.raw`$$12\;\text{PGA} + 12\;\mathrm{ATP} + 12\;\mathrm{NADPH} \longrightarrow 12\;\mathrm{G3P}\;(36\mathrm{C}) \implies \mathbf{2\;\mathrm{G3P}\;(6\mathrm{C}\;\text{net})} + \mathbf{10\;\mathrm{G3P}\;(30\mathrm{C}\;\text{for RuBP})}$$`,
          },
          {
            label: 'RuBP regeneration',
            content: String.raw`$$10\;\mathrm{G3P}\;(30\mathrm{C}) + 6\;\mathrm{ATP} \longrightarrow 6\;\mathrm{RuBP}\;(30\mathrm{C}) \implies \text{Total } = 18\;\mathrm{ATP} + 12\;\mathrm{NADPH}$$`,
          },
        ]}
        answer="Out of 12 triose phosphates formed per 6 CO₂ fixed, 10 (5/6) regenerate 6 RuBP and 2 (1/6) exit as net carbon gain, consuming 18 ATP and 12 NADPH."
        insight="Idealized textbook stoichiometry; starch or sucrose polymerization downstream uses small extra nucleotide-sugar energy."
      />

      <ConceptualTrapCard title="5C Acceptor RuBP vs 3C Product 3-PGA; Light-Dependent Activation">
        <strong>Common Trap:</strong> Calling the Calvin cycle "dark reactions that only occur at night" or claiming it emits free glucose molecules on every single turn.
        <br />
        <strong>Correction:</strong> The primary CO₂ acceptor is 5C RuBP, the first stable product is 3C 3-PGA, net export occurs as 3C triose phosphate (3 CO₂ per net G3P), and in vivo the cycle stops rapidly in darkness once ATP/NADPH and light-regulated enzyme activation cease.
      </ConceptualTrapCard>
    </div>
  );
};
