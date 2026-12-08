import React, { useState } from 'react';
import { Atom } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module04PrepHaloarenesProps: React.FC = () => {
  const [areneRoute, setAreneRoute] = useState<'sandmeyer' | 'eas' | 'ki'>('sandmeyer');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          4.1 Preparation of Haloarenes &amp; Physical Trends (Boiling, Symmetry Melting &amp; Solubility)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              Para-Dichlorobenzene Melting Point Spike
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Isomeric dichlorobenzenes share nearly identical boiling points (<InlineMath math={String.raw`\approx 446\text{--}453\ \text{K}`} />), yet <strong className="text-white">para-dichlorobenzene melts at <InlineMath math={String.raw`325\ \text{K}`} /></strong> vs ortho (<InlineMath math={String.raw`256\ \text{K}`} />) and meta (<InlineMath math={String.raw`249\ \text{K}`} />) because its linear symmetry packs tightly into crystal lattices!
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Why Haloalkanes Are Insoluble in Water
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Breaking strong intermolecular H-bonds between water molecules requires more energy than is released by the weak dipole–dipole attractions between water and polar <InlineMath math={String.raw`\text{R–X}`} />, so haloalkanes remain practically water-insoluble.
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
            <Atom className="w-5 h-5 text-amber-400" />
            Haloarene Synthesis Studio (Diazonium &amp; Dark EAS)
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'sandmeyer' as const, label: 'Sandmeyer Reaction (ArN₂⁺ + Cu₂X₂)' },
            { id: 'eas' as const, label: 'Electrophilic Halogenation (Fe/Cl₂)' },
            { id: 'ki' as const, label: 'Aryl Iodide via KI (No Cu⁺ needed)' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setAreneRoute(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                areneRoute === b.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          {areneRoute === 'sandmeyer' && (
            <>
              <BlockMath math={String.raw`\text{ArNH}_2 \xrightarrow{\text{NaNO}_2 + \text{HX},\ 273\text{--}278\text{ K}} \text{ArN}_2^+\text{X}^- \xrightarrow{\text{Cu}_2\text{Cl}_2/\text{HCl}} \text{Ar–Cl} + \text{N}_2\uparrow`} />
              <p className="text-slate-300">Converts primary aromatic amines via cold benzene diazonium chloride cleanly into Ar–Cl or Ar–Br (Balz–Schiemann uses HBF₄/Δ for Ar–F).</p>
            </>
          )}
          {areneRoute === 'eas' && (
            <>
              <BlockMath math={String.raw`\text{C}_6\text{H}_5\text{CH}_3 + \text{Cl}_2 \xrightarrow{\text{Fe, dark}} o\text{-Chlorotoluene} + p\text{-Chlorotoluene}`} />
              <p className="text-slate-300">Dark + Lewis acid Fe/FeCl₃ favours ring EAS; UV light + heat switches to benzylic side-chain radical chlorination!</p>
            </>
          )}
          {areneRoute === 'ki' && (
            <>
              <BlockMath math={String.raw`\text{ArN}_2^+\text{Cl}^- + \text{KI}(aq) \xrightarrow{\text{warm}} \text{Ar–I} + \text{KCl} + \text{N}_2\uparrow`} />
              <p className="text-slate-300">Shaking diazonium chloride gently with warm aqueous KI directly forms iodobenzene without needing Cu₂I₂.</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
