import React, { useState } from 'react';
import { Factory, AlertTriangle } from 'lucide-react';
import { BlockMath } from './MathView';

export const Module07CommercialAlcohols: React.FC = () => {
  const [alc, setAlc] = useState<'methanol' | 'ethanol'>('methanol');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          7.1 Commercially Important Alcohols: Methanol &amp; Ethanol
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-rose-300">Methanol (Wood Spirit, CH₃OH)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Produced catalytically from carbon monoxide + hydrogen (syngas) over ZnO–Cr₂O₃ at 573–673 K and 200–300 atm. Highly toxic: hepatic alcohol dehydrogenase oxidises it into formaldehyde and formic acid, causing permanent optic-nerve damage (blindness) and death.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-emerald-300">Ethanol (Grain Alcohol, C₂H₅OH)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Manufactured by anaerobic yeast fermentation of sucrose/molasses via invertase and zymase enzymes (halted ~14% ethanol where yeast dies), then distilled up to the 95.6% rectified-spirit azeotrope. Industrial ethanol is denatured with CuSO₄ (colour) + pyridine (foul odour) to deter misuse.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Factory className="w-5 h-5 text-amber-400" />
            Industrial Methanol Syngas vs Ethanol Fermentation Equations
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAlc('methanol')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              alc === 'methanol' ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
            }`}
          >
            Methanol Synthesis
          </button>
          <button
            type="button"
            onClick={() => setAlc('ethanol')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              alc === 'ethanol' ? 'bg-emerald-500 text-black border-emerald-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
            }`}
          >
            Ethanol Bio-Fermentation
          </button>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          {alc === 'methanol' ? (
            <>
              <BlockMath math={String.raw`\text{CO}(g) + 2\text{H}_2(g) \xrightarrow{\text{ZnO–Cr}_2\text{O}_3,\ 573\text{--}673\text{ K},\ 200\text{--}300\text{ atm}} \text{CH}_3\text{OH}(l)`} />
              <div className="flex items-start gap-2 text-rose-200 pt-1">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>Also formed historically by destructive distillation of wood; used widely in paints, varnishes, and formaldehyde manufacture.</span>
              </div>
            </>
          ) : (
            <>
              <BlockMath math={String.raw`\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O} \xrightarrow{\text{Invertase}} \text{C}_6\text{H}_{12}\text{O}_6\ (\text{Glucose}) + \text{C}_6\text{H}_{12}\text{O}_6\ (\text{Fructose})`} />
              <BlockMath math={String.raw`\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{Zymase (yeast, anaerobic)}} 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2\uparrow`} />
            </>
          )}
        </div>
      </section>
    </div>
  );
};
