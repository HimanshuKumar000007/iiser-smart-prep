import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module08HaloareneReactions: React.FC = () => {
  const [nitroCount, setNitroCount] = useState<0 | 1 | 2 | 3>(1);

  const conditions = [
    { temp: '623 K, 300 atm (NaOH, then H⁺ — Dow Process)', rate: 'Extremely slow / harsh (unactivated chlorobenzene)' },
    { temp: '443 K, aq. NaOH', rate: 'Moderate — one p-NO₂ stabilises negative charge on Meisenheimer complex!' },
    { temp: '368 K, aq. NaOH', rate: 'Fast (2,4-dinitrochlorobenzene)' },
    { temp: 'Warm water only (H₂O, 323 K)!', rate: 'Effortless! (2,4,6-trinitrochlorobenzene / picryl chloride hydrolyses rapidly)' },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          8.1 Why Haloarenes Resist Mild Nucleophilic Substitution — Four Structural Causes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {[
            { title: '1. Resonance Partial Double-Bond Character', body: 'Halogen lone pairs delocalise into the π ring, giving C–X partial double bond strength (~169 pm vs 177 pm in CH₃Cl).' },
            { title: '2. sp² Hybridisation Differences', body: 'Shorter, higher % s-character sp² carbon holds the C–X electron pair tighter than sp³ carbon.' },
            { title: '3. Instability of Phenyl Cation', body: 'Self-ionisation would produce an sp-like phenyl cation unstabilised by resonance (SN1 is blocked).' },
            { title: '4. Electronic Repulsion & Backside Block', body: 'The electron-rich π ring repels approaching nucleophiles and sterically blocks backside SN2 trajectory.' },
          ].map((c) => (
            <div key={c.title} className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
              <div className="font-mono font-bold text-amber-300">{c.title}</div>
              <p className="text-slate-300">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Lab 08 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Shield className="w-5 h-5 text-amber-400" />
            Nitro-Activated <InlineMath math={String.raw`\text{S}_\text{N}\text{Ar}`} /> (Nucleophilic Aromatic Substitution) Studio
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {([0, 1, 2, 3] as const).map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => setNitroCount(cnt)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                nitroCount === cnt ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {cnt === 0 ? '0 –NO₂ (Chlorobenzene)' : `${cnt} o/p –NO₂ Group(s)`}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          <div className="text-slate-400 font-mono">Required Hydrolysis Condition:</div>
          <div className="text-base font-bold text-cyan-300">{conditions[nitroCount].temp}</div>
          <p className="text-slate-300">{conditions[nitroCount].rate}</p>
          <p className="text-amber-300 pt-1">
            Important contrast: a <strong className="text-white">meta –NO₂</strong> exerts NO resonance stabilisation on the anionic Meisenheimer intermediate and barely accelerates SNAr!
          </p>
        </div>

        <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 text-xs text-slate-300">
          <BlockMath math={String.raw`\text{Chlorobenzene EAS (Nitration/Halogenation/Sulfonation/FC)}: -\text{Cl is } o/p\text{-directing (via }+R\text{) yet ring-deactivating (via }-I\text{)}.`} />
        </div>
      </section>
    </div>
  );
};
