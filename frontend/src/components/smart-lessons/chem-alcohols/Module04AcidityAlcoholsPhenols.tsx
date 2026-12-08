import React, { useState } from 'react';
import { Scale, CheckCircle2 } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { ACIDITY_PKA_SERIES, computeWeakAcidPH } from './chemAlcoholsEngine';
import { InlineMath } from './MathView';

export const Module04AcidityAlcoholsPhenols: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('phenol');
  const active = ACIDITY_PKA_SERIES.find((a) => a.id === selectedId) || ACIDITY_PKA_SERIES[5];
  const ka = Math.pow(10, -active.pKa);
  const phAt01M = computeWeakAcidPH(0.10, ka);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          4.1 Acidic Character: Alcohols vs Water vs Phenols &amp; Substituent Shifts
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Alcohols &lt; Water (Why +I Weakens Acidity)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Electron-releasing alkyl groups (<InlineMath math="+I" />) push electron density onto oxygen, raising the energy of alkoxide <InlineMath math={String.raw`\text{R–O}^-`} /> relative to <InlineMath math={String.raw`\text{OH}^-`} />. Thus <InlineMath math={String.raw`1^\circ > 2^\circ > 3^\circ`} /> alcohols in acidity, and ethoxide hydrolyses quantitatively in water: <InlineMath math={String.raw`\text{RO}^- + \text{H}_2\text{O} \to \text{ROH} + \text{OH}^-`} />!
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Phenols (~10⁶× Stronger Than Alcohols)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Deprotonating phenol removes charge separation in neutral phenol resonance structures and delocalises the negative charge cleanly across ortho/para carbons of the <strong className="text-white">phenoxide ion</strong>, dissolving phenols in <InlineMath math={String.raw`\text{aq. NaOH}`} /> (though weaker than <InlineMath math={String.raw`\text{H}_2\text{CO}_3`} />, so ordinary phenols do NOT liberate <InlineMath math={String.raw`\text{CO}_2`} /> from <InlineMath math={String.raw`\text{NaHCO}_3`} />!).
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 04 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 04
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Scale className="w-5 h-5 text-amber-400" />
            Alcohol &amp; Substituted Phenol <InlineMath math="pK_a" /> / <InlineMath math="pH" /> Comparator
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ACIDITY_PKA_SERIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                selectedId === item.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {item.name.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-amber-500/30 p-3.5">
            <span className="text-amber-300 font-mono">pKa (Lower = Stronger Acid)</span>
            <div className="text-2xl font-extrabold font-mono text-white mt-0.5">{active.pKa.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-3.5">
            <span className="text-cyan-300 font-mono">Ka Value</span>
            <div className="text-lg font-bold font-mono text-cyan-300 mt-0.5">{ka.toExponential(2)}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-emerald-500/25 p-3.5">
            <span className="text-emerald-300 font-mono">0.10 M Aqueous pH</span>
            <div className="text-xl font-bold font-mono text-emerald-300 mt-0.5">{phAt01M.exactWithWaterPH.toFixed(2)}</div>
          </div>
        </div>
        <p className="text-xs text-slate-300 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
          <span>{active.driver}</span>
        </p>
      </section>

      {/* Worked Example #1 (1 of 4 max in Chapter 16) */}
      <SolvedExampleCard
        title="Worked Example 1: Ordering Propan-1-ol, 2,4,6-Trinitrophenol, Phenol & 4-Nitrophenol"
        principle="Resonance (−R), Inductive (−I/+I) & Solvation Balance"
        problem="Arrange in increasing order of acid strength: Propan-1-ol, 2,4,6-trinitrophenol (picric acid), 3-methylphenol, 4-nitrophenol, and phenol."
        steps={[
          {
            label: 'Separate Alcohol from Phenols',
            content: String.raw`\text{Propan-1-ol } (pK_a \approx 16) \text{ lacks phenoxide resonance and is the weakest.}`,
          },
          {
            label: 'Compare Phenols by Substituent Electronics',
            content: String.raw`+I\text{ 3-methylphenol } < \text{Phenol (10.0)} < \text{4-nitrophenol (7.15, one } -R/-I\text{)} < \text{2,4,6-trinitrophenol (0.38, three } -R/-I\text{).}`,
          },
        ]}
        answer="Propan-1-ol < 3-Methylphenol < Phenol < 4-Nitrophenol < 2,4,6-Trinitrophenol"
        insight="Multiple ortho/para −NO₂ groups push 2,4,6-trinitrophenol down to pKa ≈ 0.38—making it strong enough to liberate CO₂ briskly from NaHCO₃!"
      />
    </div>
  );
};
