import React, { useState } from 'react';
import { FlaskConical, AlertTriangle } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module04NucleophilicAddition: React.FC = () => {
  const [condPH, setCondPH] = useState<number>(3.5);

  const condVerdict =
    condPH < 2.0
      ? 'Too Acidic (pH < 2): NH₂–Z reagent protonates into non-nucleophilic ⁺NH₃–Z — reaction stalls!'
      : condPH > 6.0
      ? 'Too Basic (pH > 6): Insufficient H⁺ to protonate C=O and eliminate H₂O cleanly from carbinolamine!'
      : 'Optimal Mild Acid Window (pH 3.5–4.5): Enough H⁺ to catalyse dehydration while leaving free nucleophilic NH₂–Z!';

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          4.1 Key Nucleophilic Additions &amp; Ammonia Derivative Condensations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <div className="font-mono font-bold text-amber-300">HCN &amp; NaHSO₃ Adducts</div>
            <p className="text-slate-300">
              Weakly basic <InlineMath math={String.raw`\text{CN}^-`} /> yields <strong className="text-white">cyanohydrins</strong> (<InlineMath math={String.raw`\text{>C(OH)CN}`} />). <InlineMath math={String.raw`\text{NaHSO}_3`} /> forms crystalline white bisulfite adducts (reversible by acid/base—used to separate/purify aldehydes and methyl ketones!).
            </p>
          </div>
          <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1">
            <div className="font-mono font-bold text-cyan-300">Alcohols → Hemiacetals &amp; Acetals</div>
            <p className="text-slate-300">
              Aldehydes + 2 ROH / dry HCl gas form <strong className="text-white">gem-dialkoxy acetals</strong> (ketones form cyclic ketals with ethylene glycol to protect C=O against base/Grignard!).
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
          <BlockMath math={String.raw`>\text{C=O} + \text{H}_2\text{N–Z} \xrightarrow{\text{pH }\sim 3.5\text{--}4.5} >\text{C=N–Z} + \text{H}_2\text{O}`} />
          <p className="text-xs text-slate-300 text-center">
            <InlineMath math={String.raw`-\text{OH}`} /> → Oxime | <InlineMath math={String.raw`-\text{NH}_2`} /> → Hydrazone | <InlineMath math={String.raw`2,4\text{-DNP}`} /> → Orange-red Brady’s ppt | <InlineMath math={String.raw`-\text{NHCONH}_2`} /> → Semicarbazone.
          </p>
        </div>
      </section>

      {/* Interactive Lab 04 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 04
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            pH-Controlled Carbonyl + NH₂–Z Condensation Lab
          </h3>
        </div>

        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-300">Reaction Medium pH</span>
            <span className="font-mono font-bold text-amber-300">pH = {condPH.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={9.0}
            step={0.5}
            value={condPH}
            onChange={(e) => setCondPH(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div
            className={`rounded-lg p-3 border mt-2 ${
              condPH >= 2.0 && condPH <= 6.0
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
            }`}
          >
            {condVerdict}
          </div>
        </div>

        <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.05] p-3 flex items-start gap-2 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Semicarbazide Region Note:</strong> In <InlineMath math={String.raw`\text{H}_2\text{N–NH–CO–NH}_2`} />, ONLY the terminal hydrazine <InlineMath math={String.raw`\text{–NH}_2`} /> attacks C=O because the amide <InlineMath math={String.raw`\text{–NH}_2`} /> next to <InlineMath math={String.raw`\text{C=O}`} /> has its lone pair locked in resonance!
          </span>
        </div>
      </section>
    </div>
  );
};
