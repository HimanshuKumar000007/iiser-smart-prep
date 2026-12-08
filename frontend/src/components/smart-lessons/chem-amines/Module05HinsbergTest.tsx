import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';

interface HinsbergAmine {
  id: string;
  label: string;
  reactionStep: string;
  kohStep: string;
  outcomeBadge: string;
  explanation: string;
}

const HINSBERG_CASES: HinsbergAmine[] = [
  {
    id: 'deg1',
    label: '1° Amine (C₂H₅NH₂ / RNH₂)',
    reactionStep: 'Forms solid N-ethylbenzenesulfonamide (C₆H₅SO₂NH–C₂H₅).',
    kohStep: 'SOLUBLE in aqueous KOH! Why? The sulfonamide still retains ONE acidic N–H proton flanked by strongly electron-withdrawing –SO₂–.',
    outcomeBadge: 'Reacts + Dissolves in KOH (Clear Solution)',
    explanation: 'Acidification later re-precipitates the 1° sulfonamide; hydrolysis recovers pure 1° amine.',
  },
  {
    id: 'deg2',
    label: '2° Amine ((C₂H₅)₂NH / R₂NH)',
    reactionStep: 'Forms insoluble N,N-diethylbenzenesulfonamide (C₆H₅SO₂N(C₂H₅)₂).',
    kohStep: 'INSOLUBLE in aqueous KOH! Why? Nitrogen carries ZERO remaining N–H hydrogens, so alkali cannot deprotonate it.',
    outcomeBadge: 'Reacts + Insoluble in KOH (Solid Layer)',
    explanation: 'Remains filtered off as an insoluble solid/oil; mineral acid hydrolysis recovers pure 2° amine.',
  },
  {
    id: 'deg3',
    label: '3° Amine ((C₂H₅)₃N / R₃N)',
    reactionStep: 'DOES NOT REACT with benzenesulfonyl chloride (lacks replaceable N–H).',
    kohStep: 'Insoluble in alkaline layer; yet dissolves cleanly when shaken with dilute HCl to form R₃NH⁺Cl⁻!',
    outcomeBadge: 'No Reaction with C₆H₅SO₂Cl (Soluble in HCl)',
    explanation: 'Note: In modern laboratories, benzenesulfonyl chloride is often replaced by p-toluenesulfonyl chloride (tosyl chloride, TsCl) for identical Hinsberg separation.',
  },
];

export const Module05HinsbergTest: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('deg1');
  const current = HINSBERG_CASES.find((h) => h.id === selectedId) || HINSBERG_CASES[0];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Principle */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Why Benzenesulfonyl Chloride (<InlineMath math={String.raw`\text{C}_6\text{H}_5\text{SO}_2\text{Cl}`} />) Distinguishes &amp; Separates <InlineMath math={String.raw`1^\circ, 2^\circ, 3^\circ`} /> Amines
        </h3>
        <p>
          Unlike acyl chlorides, <strong>Hinsberg’s reagent</strong> (<InlineMath math={String.raw`\text{C}_6\text{H}_5\text{SO}_2\text{Cl}`} />) reacts with <InlineMath math={String.raw`1^\circ`} /> and <InlineMath math={String.raw`2^\circ`} /> amines to produce sulfonamides whose alkali solubility sharply differs:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#090E20] p-3 space-y-2">
          <BlockMath math={String.raw`1^\circ:\quad \text{C}_6\text{H}_5\text{SO}_2\text{Cl} + \text{H}_2\text{N–R} \longrightarrow \text{C}_6\text{H}_5\text{SO}_2\text{NH–R} \xrightarrow{\text{KOH}} \left[\text{C}_6\text{H}_5\text{SO}_2\text{N–R}\right]^-\text{K}^+\ (\text{soluble})`} />
          <BlockMath math={String.raw`2^\circ:\quad \text{C}_6\text{H}_5\text{SO}_2\text{Cl} + \text{HN–R}_2 \longrightarrow \text{C}_6\text{H}_5\text{SO}_2\text{NR}_2\ (\text{no acidic N–H} \implies \text{insoluble in KOH})`} />
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 05
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Hinsberg Mixture Separator Lab
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          {HINSBERG_CASES.map((item) => (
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

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 space-y-2.5 text-sm">
          <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            {current.outcomeBadge}
          </div>
          <div className="text-white"><strong>Step 1 (+ C₆H₅SO₂Cl):</strong> {current.reactionStep}</div>
          <div className="text-amber-200"><strong>Step 2 (+ excess aq. KOH):</strong> {current.kohStep}</div>
          <p className="text-xs text-slate-400">{current.explanation}</p>
        </div>
      </section>
    </div>
  );
};
