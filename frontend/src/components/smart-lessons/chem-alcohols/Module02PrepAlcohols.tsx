import React, { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module02PrepAlcohols: React.FC = () => {
  const [prepTab, setPrepTab] = useState<'hydration' | 'hydroboration' | 'reduction' | 'grignard'>('hydroboration');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          2.1 Synthetic Routes to Primary, Secondary &amp; Tertiary Alcohols
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Alcohols are built either by hydrating alkenes, reducing carbonyl/acid derivatives, or forging new C–C bonds with Grignard reagents. Choosing between <InlineMath math={String.raw`\text{H}_2\text{O}/\text{H}^+`} /> and <InlineMath math={String.raw`\text{B}_2\text{H}_6 / \text{H}_2\text{O}_2,\ \text{OH}^-`} /> flips Markovnikov vs anti-Markovnikov regioselectivity cleanly without carbocation rearrangements in hydroboration!
        </p>
      </section>

      {/* Interactive Lab 02 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 02
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <FlaskConical className="w-5 h-5 text-amber-400" />
            Alcohol Synthesis Regioselectivity &amp; Grignard Builder
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'hydration' as const, label: 'Acid Hydration (H₂O/H⁺)' },
            { id: 'hydroboration' as const, label: 'Hydroboration–Oxidation' },
            { id: 'reduction' as const, label: 'NaBH₄ vs LiAlH₄ Carbonyl Reduction' },
            { id: 'grignard' as const, label: 'Grignard + Aldehyde / Ketone' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setPrepTab(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                prepTab === b.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          {prepTab === 'hydration' && (
            <>
              <BlockMath math={String.raw`\text{CH}_3\text{–CH=CH}_2 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3\text{–CH(OH)–CH}_3\ (\text{Markovnikov via } 2^\circ\text{ carbocation})`} />
              <p className="text-slate-300">Proceeds through carbocation intermediates (watch for hydride/methyl rearrangements when forming 2° next to 3° centres).</p>
            </>
          )}
          {prepTab === 'hydroboration' && (
            <>
              <BlockMath math={String.raw`3\,\text{CH}_3\text{–CH=CH}_2 \xrightarrow{(\text{BH}_3)_2/\text{THF}} (\text{CH}_3\text{CH}_2\text{CH}_2)_3\text{B} \xrightarrow{3\,\text{H}_2\text{O}_2,\ \text{OH}^-} 3\,\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}\ (1^\circ)`} />
              <p className="text-slate-300">Concerted syn addition puts B on the less crowded terminal carbon, delivering net anti-Markovnikov hydration with zero rearrangement!</p>
            </>
          )}
          {prepTab === 'reduction' && (
            <>
              <BlockMath math={String.raw`\text{RCHO} \xrightarrow{\text{NaBH}_4} \text{RCH}_2\text{OH}; \qquad \text{RCOOH / RCOOR}' \xrightarrow{1.\ \text{LiAlH}_4;\ 2.\ \text{H}_2\text{O}} \text{RCH}_2\text{OH}`} />
              <p className="text-slate-300">Mild NaBH₄ reduces aldehydes/ketones selectively (leaves esters/acids untouched); powerful LiAlH₄ reduces acids and esters too (commercially acids first convert to esters then H₂/catalyst).</p>
            </>
          )}
          {prepTab === 'grignard' && (
            <>
              <BlockMath math={String.raw`\text{RMgX} + \text{HCHO} \to 1^\circ\text{ RCH}_2\text{OH}; \qquad +\ \text{R}'\text{CHO} \to 2^\circ\text{ RCH(OH)R}'; \qquad +\ \text{R}'\text{COR}'' \to 3^\circ\text{ R}_3\text{COH}`} />
              <p className="text-slate-300">Nucleophilic alkyl addition onto C=O followed by acidic hydrolysis cleanly synthesises 1°, 2°, or 3° alcohols while extending the carbon skeleton.</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
