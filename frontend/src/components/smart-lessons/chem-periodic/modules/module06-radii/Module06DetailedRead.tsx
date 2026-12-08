import React from 'react';
import { Clock, CircleDot, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { AtomicIonicSizeLab } from './AtomicIonicSizeLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module06DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <CircleDot className="w-3.5 h-3.5" />
            Module 06 • Atomic &amp; Ionic Radii
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Atomic Size, Ionic Size and Isoelectronic Contraction
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Quantum probability clouds fade gradually to infinity without a hard physical rim. Chemists therefore quantify atomic and ionic sizes via carefully separated experimental distance conventions.
        </p>
      </div>

      {/* Section 01: Covalent, Metallic, vdW Radii & Periodic Trends */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Radius Conventions (<InlineMath math={String.raw`r_{\mathrm{cov}}, r_{\mathrm{met}}, r_{\mathrm{vdW}}`} />) and Periodic Variations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Three distinct atomic radius definitions depend strictly on bonding context: <strong className="text-white">covalent radius</strong> (<InlineMath math={String.raw`\boxed{r_{\mathrm{cov}} = d/2}`} />, half the single-bonded homonuclear bond length), <strong className="text-white">metallic radius</strong> (half the nearest-neighbour internuclear spacing in a metal crystal), and <strong className="text-white">van der Waals radius</strong> (<InlineMath math={String.raw`r_{\mathrm{vdW}} \approx d_{\text{nonbonded}}/2`} /> across nonbonded adjacent molecules/noble gases). For any element, <InlineMath math={String.raw`r_{\mathrm{vdW}} &gt; r_{\mathrm{cov}}`} />—meaning noble-gas van der Waals radii must <strong className="text-white">never</strong> be plotted onto a Period 2 covalent-radius line as though both shared the same definition!
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Across a main-group period:</strong> rising <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> pulls the shared valence shell inward, so covalent radius <strong className="text-white">generally decreases</strong> left to right (<InlineMath math={String.raw`\mathrm{Li} \to \mathrm{F}`} />).</li>
            <li><strong className="text-white">Down a group:</strong> occupying higher principal shells <InlineMath math="n" /> overrides rising <InlineMath math="Z" />, so atomic radius <strong className="text-white">generally increases</strong> top to bottom.</li>
            <li><strong className="text-white">Key qualifications:</strong> size drops gently across <InlineMath math="d" />-series metals; <strong className="text-white">Ga (122 pm)</strong> sits nearly equal to <strong className="text-white">Al (121 pm)</strong> due to poor <InlineMath math="3d^{10}" /> screening; and <strong className="text-white">lanthanoid contraction</strong> across <InlineMath math="4f" /> makes Period 6 <InlineMath math={String.raw`\mathrm{Hf\,(175\,pm)}`} /> match Period 5 <InlineMath math={String.raw`\mathrm{Zr\,(175\,pm)}`} />!</li>
          </ul>
        </div>
      </section>

      {/* Section 02: Ionic Radius & Isoelectronic Species */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Cation Contraction, Anion Expansion and Isoelectronic Series
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">Ionic radius</strong> depends on oxidation state, coordination number, and spin state in crystal lattices. Forming a <strong className="text-white">cation</strong> reduces electron–electron repulsion (and often strips the entire outer shell), giving <InlineMath math={String.raw`\boxed{r_{\mathrm{cation}} &lt; r_{\mathrm{atom}}}`} /> (and <InlineMath math={String.raw`r(\mathrm{Fe^{3+}}) &lt; r(\mathrm{Fe^{2+}})`} /> under matching coordination). Forming an <strong className="text-white">anion</strong> adds electron–electron repulsion at fixed <InlineMath math="Z" />, giving <InlineMath math={String.raw`\boxed{r_{\mathrm{anion}} &gt; r_{\mathrm{atom}}}`} />.
          </p>
          <p>
            Within an <strong className="text-white">isoelectronic series</strong> (same electron count and configuration, e.g. <InlineMath math={String.raw`10\,e^-`} /> in <InlineMath math={String.raw`\mathrm{1s^2\,2s^2\,2p^6}`} />), rising nuclear charge <InlineMath math="Z" /> progressively compresses the identical electron cloud:
          </p>
          <BlockMath math={String.raw`\boxed{\mathrm{N^{3-} > O^{2-} > F^- > Ne > Na^+ > Mg^{2+} > Al^{3+}}} \quad (\text{qualitative size model across equal } 10\,e^- \text{ clouds}).`} />
        </div>
      </section>

      <AtomicIonicSizeLab />

      <SolvedExampleCard
        title="Ordering the 10-Electron Isoelectronic Series O²⁻, F⁻, Na⁺, Mg²⁺"
        principle="Verify identical electron counts first; when electron-shell configuration matches, larger nuclear charge Z pulls the electron cloud closer, decreasing ionic radius."
        problem="Arrange $\mathrm{O^{2-}}$, $\mathrm{F^-}$, $\mathrm{Na^+}$, and $\mathrm{Mg^{2+}}$ in decreasing order of ionic size and justify quantitatively."
        steps={[
          {
            label: 'Confirm isoelectronic count and configuration',
            content: String.raw`Each ion holds $10$ electrons ($8+2 = 9+1 = 11-1 = 12-2 = 10$, configuration $1s^2 2s^2 2p^6$).`,
          },
          {
            label: 'Compare nuclear proton charges Z',
            content: String.raw`Nuclear charges are $Z(\mathrm{O^{2-}})=8 < Z(\mathrm{F^-})=9 < Z(\mathrm{Na^+})=11 < Z(\mathrm{Mg^{2+}})=12$.`,
          },
          {
            label: 'Order inversely with Z',
            content: String.raw`Higher $Z$ exerts stronger inward pull on the same $10\,e^-$ cloud $\implies \mathrm{O^{2-} > F^- > Na^+ > Mg^{2+}}$.`,
          },
        ]}
        answer={String.raw`Decreasing size order: $\boxed{\mathrm{O^{2-} > F^- > Na^+ > Mg^{2+}}}$.`}
        insight="Never judge relative size by negative charge magnitude alone if electron counts differ (for instance, S²⁻ with n=3 is much larger than O²⁻ with n=2)."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Directly comparing noble-gas van der Waals radii (e.g. Ne) with halogen covalent radii (e.g. F) as if noble gases violated Period 2 contraction due to identical forces.</li>
          <li>Applying the isoelectronic rule (<InlineMath math={String.raw`r \downarrow`} /> as <InlineMath math={String.raw`Z \uparrow`} />) to ions that do <em>not</em> share the same electron count (<InlineMath math={String.raw`\mathrm{F^-}`} /> vs <InlineMath math={String.raw`\mathrm{Cl^-}`} />).</li>
          <li>Comparing crystal ionic radii with different coordination numbers or spin states without qualification.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Covalent, metallic, van der Waals, and ionic radii follow shell expansion down groups and Z_eff contraction across periods and isoelectronic series—punctuated by d/f-screening anomalies."
      />
    </div>
  );
};
