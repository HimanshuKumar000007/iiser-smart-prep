import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { AMINE_PKB_BENCHMARKS, computeAmineSolutionPH } from './chemAminesEngine';

export const Module03PhysicalBasicity: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('me2nh');
  const [concM, setConcM] = useState<number>(0.1);

  const selected =
    AMINE_PKB_BENCHMARKS.find((a) => a.id === selectedId) || AMINE_PKB_BENCHMARKS[3];
  const calc = computeAmineSolutionPH(concM, selected.pKb);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Boiling Point & Solubility */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Intermolecular H-Bonding, Boiling Points &amp; Solubility
        </h3>
        <p>
          Among isomeric amines of identical molar mass, boiling points follow{' '}
          <strong><InlineMath math={String.raw`1^\circ > 2^\circ > 3^\circ`} /></strong> because{' '}
          <InlineMath math={String.raw`1^\circ`} /> amines possess two N–H protons for extensive intermolecular H-bonding,{' '}
          <InlineMath math={String.raw`2^\circ`} /> amines possess one, and <InlineMath math={String.raw`3^\circ`} /> amines have <strong>zero N–H protons</strong>. Because oxygen is more electronegative than nitrogen (<InlineMath math={String.raw`3.5`} /> vs <InlineMath math={String.raw`3.0`} />), alcohols form stronger H-bonds and boil higher than isomeric <InlineMath math={String.raw`1^\circ`} /> amines (<InlineMath math={String.raw`\text{C}_4\text{H}_9\text{OH } 390\text{ K} > \text{C}_4\text{H}_9\text{NH}_2\ 351\text{ K}`} />).
        </p>
      </section>

      {/* Gas vs Aqueous Basicity */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2. Basicity: Gas Phase (<InlineMath math={String.raw`+I`} /> Only) vs Aqueous Solvation Reversal
        </h3>
        <p>
          In the <strong>gas phase</strong>, there is no solvent, so only the <InlineMath math={String.raw`+I`} /> alkyl electron-releasing effect operates, stabilising the conjugate ammonium cation:{' '}
          <strong><InlineMath math={String.raw`3^\circ > 2^\circ > 1^\circ > \text{NH}_3`} /></strong>. In <strong>aqueous solution</strong>, three competing factors decide basic strength (<InlineMath math={String.raw`K_b\uparrow,\ \text{p}K_b\downarrow`} />): (i) <InlineMath math={String.raw`+I`} /> inductive push, (ii) steric hindrance around nitrogen, and (iii) hydration of <InlineMath math={String.raw`\text{RNH}_3^+ > \text{R}_2\text{NH}_2^+ > \text{R}_3\text{NH}^+`} /> via hydrogen bonding with water!
        </p>
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 space-y-2 text-sm">
          <BlockMath math={String.raw`\text{Methyl Series (Water):}\quad (\text{CH}_3)_2\text{NH}\ (3.27) > \text{CH}_3\text{NH}_2\ (3.38) > (\text{CH}_3)_3\text{N}\ (4.22) > \text{NH}_3\ (4.75)`} />
          <BlockMath math={String.raw`\text{Ethyl Series (Water):}\quad (\text{C}_2\text{H}_5)_2\text{NH}\ (3.00) > (\text{C}_2\text{H}_5)_3\text{N}\ (3.25) > \text{C}_2\text{H}_5\text{NH}_2\ (3.29) > \text{NH}_3\ (4.75)`} />
          <p className="text-xs text-slate-300">
            <strong>Aromatic Amines (<InlineMath math={String.raw`\text{C}_6\text{H}_5\text{NH}_2,\ \text{p}K_b = 9.38`} />):</strong> Vastly weaker than <InlineMath math={String.raw`\text{NH}_3`} /> because the nitrogen lone pair delocalises into the benzene ring across 5 resonance forms, leaving it unavailable for protonation. EDGs (<InlineMath math={String.raw`\text{–OCH}_3,\ \text{–CH}_3`} />) boost basicity; EWGs (<InlineMath math={String.raw`\text{–NO}_2`} />) drastically weaken it!
          </p>
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 03
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Gas vs Aqueous Basicity &amp; Amine Solution pH Studio
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {AMINE_PKB_BENCHMARKS.map((amine) => (
            <button
              key={amine.id}
              type="button"
              onClick={() => setSelectedId(amine.id)}
              className={`text-left px-3 py-2 rounded-xl text-xs transition-all cursor-pointer border flex items-center justify-between gap-2 ${
                selectedId === amine.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-white font-semibold'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <span className="truncate">
                {amine.formula} · {amine.degree}
              </span>
              <span className="font-mono text-amber-300 shrink-0">pKb {amine.pKb.toFixed(2)}</span>
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">Aqueous Amine Molarity C (mol L⁻¹):</span>
            <span className="text-cyan-300 font-bold">{concM.toFixed(2)} M</span>
          </div>
          <input
            type="range"
            min={0.01}
            max={1.0}
            step={0.01}
            value={concM}
            onChange={(e) => setConcM(parseFloat(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/80 p-4 grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-[11px] font-mono text-slate-400">Solution pH</div>
            <div className="text-lg font-bold text-emerald-300">{calc.pH.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">Solution pOH</div>
            <div className="text-lg font-bold text-cyan-300">{calc.pOH.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">% Protonated</div>
            <div className="text-lg font-bold text-amber-300">{calc.percentIonised.toFixed(2)}%</div>
          </div>
        </div>
        <div className="text-xs text-slate-300 space-y-1">
          <div><strong>Gas Phase:</strong> {selected.gasOrderNote}</div>
          <div className="text-slate-400"><strong>Water Solvation:</strong> {selected.aqueousReason}</div>
        </div>
      </section>

      <SolvedExampleCard
        title="Worked Example 2 — Ordering Aqueous Basicity & Calculating Methylamine Solution pH"
        principle="Smaller pKb = stronger base; use Kb = 10⁻ᵖᴷᵇ and pH = 14 − pOH for aqueous weak bases."
        problem="Arrange C₆H₅NH₂, C₆H₅CH₂NH₂, (CH₃)₂NH, and NH₃ in increasing aqueous basic strength, and find the pH of 0.10 M aqueous methanamine (pKb = 3.38)."
        steps={[
          {
            label: '1. Basicity Sequence (pKb ↓)',
            content: String.raw`\text{C}_6\text{H}_5\text{NH}_2\ (9.38) < \text{NH}_3\ (4.75) < \text{C}_6\text{H}_5\text{CH}_2\text{NH}_2\ (4.70) < (\text{CH}_3)_2\text{NH}\ (3.27).`,
          },
          {
            label: '2. pH of 0.10 M CH₃NH₂',
            content: String.raw`K_b = 4.17\times 10^{-4} \implies [\text{OH}^-] = 6.25\times 10^{-3}\text{ M} \implies \text{pOH} = 2.20,\ \text{pH} = 11.80.`,
          },
        ]}
        answer="C₆H₅NH₂ < NH₃ < C₆H₅CH₂NH₂ < (CH₃)₂NH; pH = 11.80"
        insight="Notice that benzylamine (C₆H₅CH₂NH₂) is slightly more basic than NH₃ because the CH₂ spacer completely blocks lone-pair delocalisation into the benzene ring!"
      />
    </div>
  );
};
