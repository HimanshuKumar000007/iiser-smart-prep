import React, { useState } from 'react';
import { Target } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module10AnisoleEAS: React.FC = () => {
  const [easRxn, setEasRxn] = useState<'bromination' | 'fc_acyl' | 'nitration'>('bromination');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          10.1 Electrophilic Aromatic Substitution in Anisole (<InlineMath math={String.raw`\text{–OCH}_3`} /> +R Activation)
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          In aryl alkyl ethers such as <strong className="text-amber-300">anisole</strong> (<InlineMath math={String.raw`\text{C}_6\text{H}_5\text{OCH}_3`} />), oxygen donates a lone pair into the aromatic ring via resonance (<InlineMath math="+R" />), enriching electron density at <strong className="text-cyan-300">ortho and para</strong> positions. Because bulky <InlineMath math={String.raw`-\text{OCH}_3`} /> sterically crowds ortho sites, the <strong className="text-white">para isomer consistently predominates</strong> (~90%)!
        </p>
      </section>

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Target className="w-5 h-5 text-amber-400" />
            Anisole Electrophilic Substitution Studio
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'bromination' as const, label: 'Bromination (Br₂ / Ethanoic acid)' },
            { id: 'fc_acyl' as const, label: 'Friedel–Crafts (CH₃COCl / AlCl₃)' },
            { id: 'nitration' as const, label: 'Nitration (H₂SO₄ + HNO₃)' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setEasRxn(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                easRxn === b.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          {easRxn === 'bromination' && (
            <>
              <BlockMath math={String.raw`\text{Anisole} + \text{Br}_2 \xrightarrow{\text{CH}_3\text{COOH (NO FeBr}_3\text{ needed!)}} p\text{-Bromoanisole (90\%)} + o\text{-Bromoanisole (10\%)}`} />
              <p className="text-slate-300">Strong +R ring activation by –OCH₃ polarises Br₂ cleanly without needing a ferric bromide catalyst.</p>
            </>
          )}
          {easRxn === 'fc_acyl' && (
            <>
              <BlockMath math={String.raw`\text{Anisole} + \text{CH}_3\text{COCl} \xrightarrow{\text{anhyd. AlCl}_3} 4\text{-Methoxyacetophenone (major)} + 2\text{-Methoxyacetophenone}`} />
              <p className="text-slate-300">Similarly, CH₃Cl/AlCl₃ yields 4-methoxytoluene (major) + 2-methoxytoluene (keep AlCl₃ anhydrous to avoid complex hydrolysis).</p>
            </>
          )}
          {easRxn === 'nitration' && (
            <>
              <BlockMath math={String.raw`\text{Anisole} \xrightarrow{\text{HNO}_3 + \text{H}_2\text{SO}_4} 4\text{-Nitroanisole (major)} + 2\text{-Nitroanisole}`} />
              <p className="text-slate-300">Yields predominantly para-nitroanisole alongside minor ortho isomer.</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
