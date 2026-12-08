import React, { useState } from 'react';
import { Sparkles, Waves } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { countAlphaHydrogensAlkeneOrCation } from './chemOrgBasicsEngine';

export const Module07ElectronicEffects: React.FC = () => {
  const [nMe, setNMe] = useState<number>(2);
  const [nCH2, setNCH2] = useState<number>(1);
  const [nCH, setNCH] = useState<number>(0);
  const [effectTab, setEffectTab] = useState<'inductive' | 'resonance' | 'hyper' | 'electromeric'>('resonance');

  const hyp = countAlphaHydrogensAlkeneOrCation(nMe, nCH2, nCH);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Sparkles className="w-4 h-4" />
          7.1 Four Electron Displacement Effects Governing Organic Reactivity
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs border-collapse bg-[#050916]">
            <thead className="bg-[#0B1124] text-amber-300 font-mono uppercase">
              <tr>
                <th className="p-2.5">Effect</th>
                <th className="p-2.5">Permanent / Temporary</th>
                <th className="p-2.5">Pathway &amp; Range</th>
                <th className="p-2.5">Key Groups</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              <tr>
                <td className="p-2.5 font-semibold text-white">Inductive (I)</td>
                <td className="p-2.5 text-emerald-300">Permanent</td>
                <td className="p-2.5">Via σ-bond polarisation; vanishes cleanly past C-3/C-4</td>
                <td className="p-2.5 font-mono">−I: –NO₂, –CN, –F, –Cl; +I: –C(CH₃)₃ &gt; –CH(CH₃)₂ &gt; –CH₃</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Resonance (R / M)</td>
                <td className="p-2.5 text-emerald-300">Permanent</td>
                <td className="p-2.5">Via conjugated π / lone-pair p orbitals (acts strongly at o/p, not distance-limited)</td>
                <td className="p-2.5 font-mono">+R: –OH, –OR, –NH₂, –Cl; −R: –NO₂, –CHO, –CN, –COOH</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Hyperconjugation (H)</td>
                <td className="p-2.5 text-emerald-300">Permanent</td>
                <td className="p-2.5">σ(C–H) delocalisation into adjacent empty p or π* (“no-bond resonance”)</td>
                <td className="p-2.5 font-mono">α-H count governs alkene &amp; carbocation stability</td>
              </tr>
              <tr>
                <td className="p-2.5 font-semibold text-white">Electromeric (E)</td>
                <td className="p-2.5 text-cyan-300">Temporary</td>
                <td className="p-2.5">Complete π-pair shift ONLY while attacking reagent is present</td>
                <td className="p-2.5 font-mono">+E (e⁻ shifts toward E⁺), −E (e⁻ shifts away from Nu:⁻)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-1.5">
          <BlockMath math={String.raw`\text{Canonical Stability: Most covalent bonds } > \text{ Complete octets } > \text{ Minimal charge separation } > \text{ Negative charge on most EN atom}`} />
        </div>
      </section>

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 07
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Waves className="w-5 h-5 text-amber-400" />
            Electronic Effect Inspector &amp; Hyperconjugation α-H Counter
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'resonance' as const, label: '+R vs −R Directing Effects' },
            { id: 'inductive' as const, label: '+I vs −I Decay' },
            { id: 'hyper' as const, label: 'Hyperconjugation' },
            { id: 'electromeric' as const, label: '+E vs −E Trigger' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setEffectTab(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                effectTab === t.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 text-xs text-slate-300 leading-relaxed">
          {effectTab === 'resonance' &&
            'For –OH, –OR, –NH₂ on benzene, +R donates electron density specifically to ortho and para positions (making them ortho/para-directing). Note halogens (–Cl): −I withdraws overall (deactivating), yet +R directs incoming electrophiles to ortho/para!'}
          {effectTab === 'inductive' &&
            'Inductive polarisation attenuates rapidly by ~3× per saturated σ C–C bond: ClCH₂CH₂COOH is far weaker than ClCH₂COOH because the –Cl dipole sits 2 carbons farther from –COOH.'}
          {effectTab === 'hyper' &&
            'Alkyl C–H σ bonds parallel to an adjacent sp² p-orbital donate σ electron density into the empty p (carbocation) or π* (alkene), explaining why 2,3-dimethylbut-2-ene (12 α-H) is more stable than propene (3 α-H).'}
          {effectTab === 'electromeric' &&
            'Once an attacking electrophile H⁺ approaches an alkene, π electrons shift completely to one C (+E). When the reagent is withdrawn without reaction, the molecule snaps back to its symmetrical ground state.'}
        </div>

        {/* Hyperconjugation Calculator */}
        <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-3 text-xs">
          <div className="font-mono uppercase text-cyan-300 font-bold">
            Carbocation / Alkene α-Hydrogen &amp; No-Bond Resonance Counter
          </div>
          <div className="grid grid-cols-3 gap-3">
            <label className="space-y-1">
              <span className="text-slate-400 block">Attached –CH₃ groups</span>
              <input type="number" min={0} max={4} value={nMe} onChange={(e) => setNMe(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Attached –CH₂R groups</span>
              <input type="number" min={0} max={4} value={nCH2} onChange={(e) => setNCH2(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
            <label className="space-y-1">
              <span className="text-slate-400 block">Attached –CHR₂ groups</span>
              <input type="number" min={0} max={4} value={nCH} onChange={(e) => setNCH(Math.max(0, parseInt(e.target.value, 10) || 0))} className="w-full bg-[#0B1124] border border-white/15 rounded px-2 py-1 font-mono text-white" />
            </label>
          </div>
          <div className="font-mono text-slate-200 pt-1">
            Total <InlineMath math={String.raw`\alpha\text{-H}`} /> = <strong className="text-amber-300">{hyp.alphaHCount}</strong> →{' '}
            <strong className="text-emerald-300">{hyp.noBondCanonicalForms} hyperconjugative contributing structures</strong>
          </div>
        </div>
      </section>
    </div>
  );
};
