import React, { useState } from 'react';
import { BlockMath, InlineMath } from './MathView';
import { SolvedExampleCard } from './SolvedExampleCard';
import { CARBOXYLIC_PKA_BENCHMARKS, computeWeakAcidPH } from './chemAldehydesEngine';

export const Module09CarboxylicAcidity: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('ch2clcooh');
  const [concM, setConcM] = useState<number>(0.1);

  const selected =
    CARBOXYLIC_PKA_BENCHMARKS.find((a) => a.id === selectedId) || CARBOXYLIC_PKA_BENCHMARKS[3];
  const ka = Math.pow(10, -selected.pKa);
  const res = computeWeakAcidPH(concM, ka);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      {/* Equivalent Resonance */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Why Carboxylic Acids (<InlineMath math={String.raw`\text{p}K_a \approx 4\text{--}5`} />) Beat Phenols (<InlineMath math={String.raw`\text{p}K_a \approx 10`} />)
        </h3>
        <p>
          Even though phenoxide ion has more resonance structures, its negative charge lands on less electronegative ring carbons in non-equivalent contributors. In contrast, the carboxylate anion{' '}
          <InlineMath math={String.raw`\text{RCOO}^-`} /> is stabilised by <strong>two completely equivalent resonance structures</strong> where negative charge is shared equally across two electronegative oxygen atoms:
        </p>
        <div className="rounded-xl border border-emerald-500/20 bg-[#08151A] p-3">
          <BlockMath math={String.raw`\text{R–}\overset{\text{O}}{\overset{\parallel}{\text{C}}}\text{–}\ddot{\text{O}}^\ominus \longleftrightarrow \text{R–}\overset{\text{O}^\ominus}{\overset{\vert}{\text{C}}}=\text{O} \quad (\text{Bond order } 1.5,\ \text{equivalent delocalisation})`} />
        </div>
      </section>

      {/* Substituent Effects */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          Substituent Inductive (<InlineMath math={String.raw`-I/+I`} />) &amp; Aromatic Effects
        </h3>
        <p>
          Any electron-withdrawing group (<strong>EWG</strong>: <InlineMath math={String.raw`-I`} /> or <InlineMath math={String.raw`-R`} />) disperses negative charge in{' '}
          <InlineMath math={String.raw`\text{RCOO}^-`} />, increasing acidity and lowering <InlineMath math={String.raw`\text{p}K_a`} />. Electron-donating alkyl groups (<InlineMath math={String.raw`+I`} />) intensify negative charge and weaken acidity:
        </p>
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-sm">
          <div className="font-semibold text-amber-300 mb-1">High-Yield Exam Acidity Sequences:</div>
          <BlockMath math={String.raw`\text{CF}_3\text{COOH} > \text{CCl}_3\text{COOH} > \text{CHCl}_2\text{COOH} > \text{NO}_2\text{CH}_2\text{COOH} > \text{FCH}_2\text{COOH} > \text{ClCH}_2\text{COOH} > \text{HCOOH} > \text{C}_6\text{H}_5\text{COOH} > \text{CH}_3\text{COOH}`} />
          <p className="text-xs text-slate-300 mt-1">
            Notice two favourites: (1) <strong>Formic acid</strong> (<InlineMath math={String.raw`\text{p}K_a = 3.75`} />) beats <strong>benzoic acid</strong> (<InlineMath math={String.raw`4.19`} />) and <strong>acetic acid</strong> (<InlineMath math={String.raw`4.76`} />); (2) <em>ortho</em>-Substituted benzoic acids are almost always stronger than benzoic acid itself (the <strong>ortho effect</strong>).
          </p>
        </div>
      </section>

      {/* Interactive Lab */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
            Interactive Laboratory • 09
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Carboxylic Substituent <InlineMath math={String.raw`\text{p}K_a`} /> &amp; Equilibrium pH Comparator
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CARBOXYLIC_PKA_BENCHMARKS.map((acid) => (
            <button
              key={acid.id}
              type="button"
              onClick={() => setSelectedId(acid.id)}
              className={`text-left px-3 py-2 rounded-xl text-xs transition-all cursor-pointer border flex items-center justify-between gap-2 ${
                selectedId === acid.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-white font-semibold'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <span className="truncate">{acid.name}</span>
              <span className="font-mono text-amber-300 shrink-0">pKa {acid.pKa.toFixed(2)}</span>
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-300">Initial Concentration C (mol L⁻¹):</span>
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
            <div className="text-[11px] font-mono text-slate-400">Exact Solution pH</div>
            <div className="text-lg font-bold text-cyan-300">{res.exactWithWaterPH.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">Degree of Ionisation (α)</div>
            <div className="text-lg font-bold text-emerald-300">{(res.alpha * 100).toFixed(1)}%</div>
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">Ka (mol L⁻¹)</div>
            <div className="text-sm font-bold text-amber-300 mt-1">{ka.toExponential(2)}</div>
          </div>
        </div>
        <p className="text-xs text-slate-400">{selected.note}</p>
      </section>

      <SolvedExampleCard
        title="Worked Example 3 — Why Chloroacetic Acid Ionises Far More Than Acetic Acid"
        principle="Use Ka = 10⁻ᵖᴷᵃ and exact quadratic equilibrium [H⁺]² + Ka[H⁺] − Ka·C = 0 when α exceeds 5%."
        problem="Compare the pH and percent ionisation of 0.10 M acetic acid (pKa = 4.76) and 0.10 M chloroacetic acid (pKa = 2.86)."
        steps={[
          {
            label: 'Acetic Acid (0.10 M)',
            content: String.raw`K_a = 1.74\times 10^{-5},\ \alpha \approx \sqrt{\tfrac{K_a}{C}} = 0.0132\ (1.3\%),\ \text{pH} = 2.88.`,
          },
          {
            label: 'Chloroacetic Acid (0.10 M)',
            content: String.raw`K_a = 1.38\times 10^{-3} \implies \alpha \approx 0.11\ (11\% > 5\%,\ \text{solve quadratic}) \implies [\text{H}^+] = 0.0111\text{ M},\ \text{pH} = 1.95.`,
          },
        ]}
        answer="Acetic acid: pH 2.88 (1.3% ionised); Chloroacetic acid: pH 1.95 (11.1% ionised)"
        insight="A single chlorine atom on C-2 lowers pKa by nearly 2 units (~80× jump in Ka), forcing quadratic equilibrium treatment at 0.10 M!"
      />
    </div>
  );
};
