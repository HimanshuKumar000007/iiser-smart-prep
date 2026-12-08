import React, { useState } from 'react';
import { TestTube } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { BlockMath, InlineMath } from './MathView';

export const Module05AlcoholReactions: React.FC = () => {
  const [alcDegree, setAlcDegree] = useState<'1°' | '2°' | '3°'>('3°');

  const outcomes = {
    '1°': {
      lucas: 'No cloudiness at 298 K (appears only after ~30+ min heating)',
      cu573: 'Dehydrogenates cleanly to Aldehyde (R–CHO) + H₂',
      oxidant: 'CrO₃ / PCC stops at Aldehyde; KMnO₄ oxidises all the way to Carboxylic Acid',
      dehydrationTemp: '443 K (conc. H₂SO₄) → Alkene (Slowest; 413 K gives Ether)',
    },
    '2°': {
      lucas: 'Turbidity appears within ~5 minutes at room temperature',
      cu573: 'Dehydrogenates cleanly to Ketone (R–CO–R′) + H₂',
      oxidant: 'CrO₃ / PCC / K₂Cr₂O₇ oxidises cleanly to Ketone',
      dehydrationTemp: '440 K (85% H₃PO₄) → Alkene (via 2° carbocation)',
    },
    '3°': {
      lucas: 'Immediate heavy white turbidity (insoluble R–Cl precipitates instantaneously!)',
      cu573: 'DEHYDRATION instead of oxidation → Alkene (no α-C–H to eliminate as H₂!)',
      oxidant: 'Resists mild neutral oxidants (strong hot acid oxidises via C–C cleavage)',
      dehydrationTemp: '358 K (mild 20% H₃PO₄) → Alkene effortlessly via stable 3° carbocation!',
    },
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          5.1 O–H Cleavage (Esterification &amp; Aspirin) vs C–O Cleavage (Lucas, Dehydration &amp; Oxidation)
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Alcohols react either as nucleophiles breaking the <strong className="text-cyan-300">O–H bond</strong> (with metals, carboxylic acids, or acid anhydrides—acetylation of salicylic acid with acetic anhydride yields aspirin) or as protonated electrophiles breaking the <strong className="text-amber-300">C–O bond</strong> (Lucas test <InlineMath math={String.raw`\text{conc. HCl + anhyd. ZnCl}_2`} /> and acid dehydration).
        </p>
        <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
          <BlockMath math={String.raw`\text{Salicylic acid} + (\text{CH}_3\text{CO})_2\text{O} \xrightarrow{\text{H}^+} \text{Acetylsalicylic acid (Aspirin)} + \text{CH}_3\text{COOH}`} />
        </div>
      </section>

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <TestTube className="w-5 h-5 text-amber-400" />
            Lucas Test, Cu/573 K &amp; Dehydration Diagnostic Bench
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['1°', '2°', '3°'] as const).map((deg) => (
            <button
              key={deg}
              type="button"
              onClick={() => setAlcDegree(deg)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                alcDegree === deg ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {deg} Alcohol
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-amber-500/25 p-3.5 space-y-1">
            <span className="text-amber-300 font-mono font-bold">Lucas Test (conc. HCl + anhyd. ZnCl₂)</span>
            <p className="text-white">{outcomes[alcDegree].lucas}</p>
          </div>
          <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-3.5 space-y-1">
            <span className="text-cyan-300 font-mono font-bold">Heated Copper Vapours (Cu / 573 K)</span>
            <p className="text-white">{outcomes[alcDegree].cu573}</p>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5 space-y-1">
            <span className="text-emerald-300 font-mono font-bold">Chromic Oxidation (PCC / CrO₃)</span>
            <p className="text-slate-300">{outcomes[alcDegree].oxidant}</p>
          </div>
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5 space-y-1">
            <span className="text-slate-300 font-mono font-bold">Acid Dehydration Ease</span>
            <p className="text-slate-300">{outcomes[alcDegree].dehydrationTemp}</p>
          </div>
        </div>
      </section>

      {/* Worked Example #2 (2 of 4 max in Chapter 16) */}
      <SolvedExampleCard
        title="Worked Example 2: Distinguishing Butan-1-ol, Butan-2-ol & 2-Methylpropan-2-ol"
        principle="Lucas Reagent Kinetics & Cu/573 K Oxidation"
        problem="Give quick chemical tests to distinguish (a) butan-1-ol (1°), (b) butan-2-ol (2°), and (c) 2-methylpropan-2-ol (3°)."
        steps={[
          {
            label: 'Step 1 — Lucas Reagent (conc. HCl + anhyd. ZnCl₂ at 298 K)',
            content: String.raw`\text{3° gives IMMEDIATE white turbidity; 2° turns turbid in } \sim 5\text{ min; 1° remains clear at room temp.}`,
          },
          {
            label: 'Step 2 — Heated Copper at 573 K (Confirming Product)',
            content: String.raw`\text{1°} \to \text{Butanal (reduces Tollens’ reagent)}; \quad \text{2°} \to \text{Butan-2-one}; \quad \text{3°} \to \text{2-Methylpropene (decolourises } \text{Br}_2\text{ water!).}`,
          },
        ]}
        answer="Lucas turbidity timing (instant vs 5 min vs none) + Cu/573 K product (aldehyde vs ketone vs alkene)"
        insight="Lucas turbidity speed directly tracks carbocation formation rate: 3° R⁺ > 2° R⁺ > 1° R⁺."
      />
    </div>
  );
};

export const _CLEAN_MODULE_05 = true;
