import React, { useState } from 'react';
import { Target, AlertTriangle } from 'lucide-react';
import { SolvedExampleCard } from './SolvedExampleCard';
import { EAS_SUBSTITUENTS } from './chemHydrocarbonsEngine';
import { BlockMath, InlineMath } from './MathView';

export const Module09EasDirecting: React.FC = () => {
  const [subId, setSubId] = useState<string>('Cl');
  const sub = EAS_SUBSTITUENTS.find((s) => s.id === subId) || EAS_SUBSTITUENTS[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          9.1 Electrophilic Aromatic Substitution (EAS) &amp; Friedel–Crafts Pitfalls
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Preserving aromaticity makes benzene undergo <strong className="text-amber-300">substitution</strong> rather than addition. Every EAS reaction follows three universal stages: (1) generation of active electrophile <InlineMath math="E^+" />, (2) slow formation of a resonance-stabilised carbocation <strong className="text-white">arenium ion (<InlineMath math={String.raw`\sigma`} />-complex)</strong>, and (3) rapid proton loss restoring the <InlineMath math={String.raw`6\pi`} /> sextet:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5 text-xs">
          <BlockMath math={String.raw`\text{Nitration: } \text{HNO}_3 + 2\text{H}_2\text{SO}_4 \rightleftharpoons \text{NO}_2^+ + \text{H}_3\text{O}^+ + 2\text{HSO}_4^-`} />
          <div className="text-slate-300 text-center">
            <strong className="text-white">Halogenation:</strong> <InlineMath math={String.raw`\text{Cl}_2/\text{AlCl}_3\ (\text{Cl}^+)`} /> ·{' '}
            <strong className="text-white">Sulfonation:</strong> <InlineMath math={String.raw`\text{H}_2\text{SO}_4/\text{SO}_3`} /> (reversible!) ·{' '}
            <strong className="text-white">Friedel–Crafts Alkylation/Acylation:</strong> <InlineMath math={String.raw`\text{RCl}/\text{AlCl}_3`} /> vs <InlineMath math={String.raw`\text{RCOCl}/\text{AlCl}_3`} />.
          </div>
        </div>

        <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.05] p-3 flex items-start gap-2.5 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Classic Friedel–Crafts Traps:</strong> (1) Alkylation carbocations undergo rearrangement (n-propyl chloride + benzene gives mainly <em>isopropylbenzene / cumene</em>); (2) strongly deactivated nitrobenzene and basic aniline (<InlineMath math={String.raw`\text{NH}_2\text{–AlCl}_3`} /> adduct) <strong className="text-rose-300">fail Friedel–Crafts reactions</strong>!
          </span>
        </div>
      </section>

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Target className="w-5 h-5 text-amber-400" />
            Substituent Reactivity &amp; Directing Effect Studio
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {EAS_SUBSTITUENTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubId(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                subId === s.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {s.group}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1">
            <span className="text-slate-400 font-mono block">Rate Reactivity Effect</span>
            <span className="text-base font-bold text-amber-300">{sub.effect}</span>
          </div>
          <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-4 space-y-1">
            <span className="text-slate-400 font-mono block">Incoming Electrophile Orientation</span>
            <span className="text-base font-bold text-cyan-300">{sub.orientation}</span>
          </div>
          <div className="md:col-span-2 rounded-xl bg-[#040711] border border-white/10 p-4 text-slate-300">
            <strong className="text-white">Electronic Reason:</strong> {sub.electronicDriver}
          </div>
        </div>
      </section>

      {/* Worked Example #3 (3 of 3 in Chapter 14) */}
      <SolvedExampleCard
        title="Worked Example 3: Synthesising m-Nitrobenzoic Acid vs p-Nitrobenzoic Acid from Toluene"
        principle="Reagent Sequence Strategy Using Directing Rules"
        problem="How do you prepare (a) p-nitrobenzoic acid and (b) m-nitrobenzoic acid selectively starting from toluene (C₆H₅CH₃)?"
        steps={[
          {
            label: '(a) p-Nitrobenzoic Acid: Nitrate FIRST, Oxidise SECOND',
            content: String.raw`\text{CH}_3 \text{ is } o/p\text{-directing}: \text{Toluene} \xrightarrow{\text{HNO}_3/\text{H}_2\text{SO}_4} p\text{-Nitrotoluene} \xrightarrow{\text{KMnO}_4/\text{OH}^-,\ \Delta;\ \text{H}^+} p\text{-Nitrobenzoic acid}`,
          },
          {
            label: '(b) m-Nitrobenzoic Acid: Oxidise FIRST, Nitrate SECOND',
            content: String.raw`\text{CH}_3 \xrightarrow{\text{KMnO}_4} -\text{COOH (which is } m\text{-directing!)} \xrightarrow{\text{HNO}_3/\text{H}_2\text{SO}_4} m\text{-Nitrobenzoic acid}`,
          },
        ]}
        answer="(a) Nitration then oxidation; (b) Oxidation then nitration."
        insight="Changing the order of two reactions switches regioselectivity cleanly because –CH₃ is ortho/para-directing whereas –COOH is meta-directing!"
      />
    </div>
  );
};
