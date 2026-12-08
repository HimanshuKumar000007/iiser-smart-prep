import React, { useState } from 'react';
import { Globe, ShieldAlert } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';

export const Module10FreonsDdt: React.FC = () => {
  const [topic, setTopic] = useState<'freons' | 'ddt'>('freons');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          10.1 Freons (CFCs) in Ozone Depletion &amp; Environmental Persistence of DDT
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">Freon-12 (CCl₂F₂) &amp; Montreal Protocol</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Prepared from <InlineMath math={String.raw`\text{CCl}_4`} /> by Swarts reaction (<InlineMath math={String.raw`3\text{CCl}_4 + 2\text{SbF}_3 \xrightarrow{\text{SbCl}_5} 3\text{CCl}_2\text{F}_2 + 2\text{SbCl}_3`} />). Unreactive and non-toxic in the troposphere, CFCs drift unchanged into the stratosphere where UV breaks C–Cl bonds to initiate a catalytic <InlineMath math={String.raw`\text{Cl}\bullet`} /> chain destroying thousands of <InlineMath math={String.raw`\text{O}_3`} /> molecules per atom!
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">p,p′-Dichlorodiphenyltrichloroethane (DDT)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              First widely deployed chlorinated organic insecticide (Paul Müller, Nobel 1948). Because aromatic C–Cl and <InlineMath math={String.raw`-\text{CCl}_3`} /> groups resist metabolic degradation and dissolve into fatty tissues, DDT bioaccumulates up food chains (thinning raptor eggshells) and is restricted worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 10 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 10
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Globe className="w-5 h-5 text-amber-400" />
            Stratospheric Ozone Catalysis &amp; DDT Chemistry Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTopic('freons')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              topic === 'freons' ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
            }`}
          >
            Stratospheric CFC Radical Chain
          </button>
          <button
            type="button"
            onClick={() => setTopic('ddt')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              topic === 'ddt' ? 'bg-cyan-500 text-black border-cyan-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
            }`}
          >
            DDT Structure &amp; Biomagnification
          </button>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2 text-xs">
          {topic === 'freons' ? (
            <>
              <BlockMath math={String.raw`\text{CCl}_2\text{F}_2 \xrightarrow{h\nu} \cdot\text{CClF}_2 + \text{Cl}\bullet; \qquad \text{Cl}\bullet + \text{O}_3 \to \text{ClO}\bullet + \text{O}_2; \qquad \text{ClO}\bullet + \text{O} \to \text{Cl}\bullet + \text{O}_2`} />
              <p className="text-slate-300 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-300 shrink-0" />
                Notice <InlineMath math={String.raw`\text{Cl}\bullet`} /> is regenerated intact in the second step—acting as a true homogeneous gas-phase catalyst converting <InlineMath math={String.raw`\text{O}_3 + \text{O} \to 2\text{O}_2`} />!
              </p>
            </>
          ) : (
            <>
              <BlockMath math={String.raw`\text{IUPAC Name: } 2,2\text{-Bis}(4\text{-chlorophenyl})-1,1,1\text{-trichloroethane}\ \ (\text{DDT})`} />
              <p className="text-slate-300">
                Synthesised by condensing chlorobenzene (<InlineMath math={String.raw`2\ \text{mol}`} />) with chloral (<InlineMath math={String.raw`\text{CCl}_3\text{CHO}`} />) in concentrated <InlineMath math={String.raw`\text{H}_2\text{SO}_4`} />. Lipophilic persistence drives food-web biomagnification.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
