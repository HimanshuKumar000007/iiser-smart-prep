import React, { useState } from 'react';
import { Atom } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module01CarbonylStructureUses: React.FC = () => {
  const [group, setGroup] = useState<'aldehyde' | 'ketone'>('aldehyde');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1.1 Carbonyl Nomenclature, <InlineMath math="sp^2" /> Planar Polarity &amp; Practical Uses
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Aldehydes (<InlineMath math={String.raw`\text{R–CHO}`} />, suffix <strong>-al</strong> or <strong>-carbaldehyde</strong> on rings) and ketones (<InlineMath math={String.raw`\text{R–CO–R}'`} />, suffix <strong>-one</strong>) share the polar <InlineMath math={String.raw`>\text{C}=\text{O}`} /> carbonyl group. Unlike nonpolar <InlineMath math={String.raw`\text{C}=\text{C}`} />, oxygen’s high electronegativity gives a permanent dipolar resonance contributor:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
          <BlockMath math={String.raw`>\text{C}=\ddot{\text{O}}: \longleftrightarrow >\text{C}^+-\ddot{\text{O}}:- \qquad (\text{Planar } sp^2,\ \angle \approx 120^\circ)`} />
          <p className="text-xs text-slate-300 text-center">
            Carbonyl carbon acts as an <strong className="text-amber-300">electrophilic Lewis-acid centre</strong> while oxygen is a nucleophilic Lewis base!
          </p>
        </div>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Atom className="w-5 h-5 text-amber-400" />
            Carbonyl Architecture &amp; Industrial Uses Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setGroup('aldehyde')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              group === 'aldehyde' ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
            }`}
          >
            Aldehydes (–CHO)
          </button>
          <button
            type="button"
            onClick={() => setGroup('ketone')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              group === 'ketone' ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
            }`}
          >
            Ketones (&gt;C=O)
          </button>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs text-slate-300">
          {group === 'aldehyde' ? (
            <>
              <div className="font-bold text-amber-300 text-sm">Key Examples &amp; Uses</div>
              <p>
                <strong>Formalin (40% HCHO aq):</strong> preserves biological specimens and makes Bakelite phenolic resins.{' '}
                <strong>Benzaldehyde, Vanillin &amp; Cinnamaldehyde:</strong> flavouring and fragrance chemistry (almonds, vanilla, cinnamon). <strong>Ethanal:</strong> feedstock for acetic acid &amp; ethyl acetate.
              </p>
            </>
          ) : (
            <>
              <div className="font-bold text-cyan-300 text-sm">Key Examples &amp; Uses</div>
              <p>
                <strong>Acetone (Propanone) &amp; Butan-2-one:</strong> top industrial solvents (paints, plastics, nail polish remover) and SN2 aprotic media.{' '}
                <strong>Acetophenone &amp; Muscone/Camphor:</strong> perfumery and pharmaceutical intermediates.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
