import React, { useState } from 'react';
import { Split } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module05AlkenesPrepGeom: React.FC = () => {
  const [alchyneRoute, setAlchyneRoute] = useState<'lindlar' | 'birch'>('lindlar');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          5.1 Alkenes: <InlineMath math={String.raw`cis\text{--}trans`} /> Properties &amp; Selective Syntheses
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">
              cis vs trans But-2-ene Physical Contrast
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              In <em>cis</em>-but-2-ene, both <InlineMath math={String.raw`\text{CH}_3`} /> dipoles reinforce (<InlineMath math={String.raw`\mu \neq 0`} />, higher boiling point), whereas in symmetrical <em>trans</em>-but-2-ene bond dipoles cancel (<InlineMath math={String.raw`\mu = 0`} />), giving lower bp yet <strong className="text-white">tighter crystal packing and higher melting point</strong>!
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">
              Elimination Routes (Saytzeff / Zaitsev Rule)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Both dehydrohalogenation (<InlineMath math={String.raw`\text{alc. KOH},\ \Delta`} />) and acid-catalysed alcohol dehydration (<InlineMath math={String.raw`\text{conc. H}_2\text{SO}_4`} />) follow Zaitsev’s rule: the <strong className="text-white">more highly alkyl-substituted alkene</strong> dominates because hyperconjugation stabilises the forming <InlineMath math={String.raw`\text{C}=\text{C}`} /> bond.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 05 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 05
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Split className="w-5 h-5 text-amber-400" />
            Stereoselective Alkyne → Alkene Reduction Switcher
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAlchyneRoute('lindlar')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              alchyneRoute === 'lindlar' ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
            }`}
          >
            Pd / C (BaSO₄ + Quinoline) — Lindlar Catalyst
          </button>
          <button
            type="button"
            onClick={() => setAlchyneRoute('birch')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              alchyneRoute === 'birch' ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
            }`}
          >
            Na / Liquid NH₃ — Dissolving Metal Reduction
          </button>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          {alchyneRoute === 'lindlar' ? (
            <>
              <BlockMath math={String.raw`\text{RC}\equiv\text{CR}' + \text{H}_2 \xrightarrow{\text{Pd/BaSO}_4,\ \text{poison}} \text{cis-R–CH=CH–R}'`} />
              <p className="text-slate-300">
                Both hydrogens deliver to the same face on the poisoned Pd surface (<strong className="text-amber-300">syn addition</strong>), stopping cleanly at the <em>cis</em>-alkene without over-reducing to the alkane.
              </p>
            </>
          ) : (
            <>
              <BlockMath math={String.raw`\text{RC}\equiv\text{CR}' \xrightarrow{\text{Na / liq. NH}_3} \text{trans-R–CH=CH–R}'`} />
              <p className="text-slate-300">
                Electron transfer generates a trans-vinyl radical anion intermediate to minimize R–R′ steric repulsion (<strong className="text-cyan-300">anti addition</strong>), giving predominantly the <em>trans</em>-alkene!
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
