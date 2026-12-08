import React from 'react';
import { Clock, Shield, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { EffectiveNuclearChargeLab } from './EffectiveNuclearChargeLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module05DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Shield className="w-3.5 h-3.5" />
            Module 05 • Effective Nuclear Charge &amp; Shielding
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Scientific Origin of Periodic Trends — Nuclear Attraction and Shielding
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Periodic trends are never arbitrary patterns to cram by rote—they emerge from a dynamic tug-of-war inside every multielectron atom between attractive nuclear pull and repulsive electronic screening.
        </p>
      </div>

      {/* Section 01: Coulomb Attraction, Shielding & Z_eff */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Nuclear Pull, Electronic Screening (<InlineMath math="S" />) and <InlineMath math={String.raw`Z_{\mathrm{eff}}`} />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            An isolated electron near a bare nucleus <InlineMath math="+Ze" /> feels unattenuated Coulomb attraction <InlineMath math={String.raw`F = \frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{r^2}`} />. Inside any multielectron atom, however, electron–electron repulsion from inner-core and same-shell electrons partially cancels that nuclear attraction—not like a solid wall, but through an averaged repulsive cloud potential (<strong className="text-white">shielding or screening effect</strong>). Each electron therefore experiences an orbital-specific <strong className="text-white">effective nuclear charge</strong>:
          </p>
          <BlockMath math={String.raw`\boxed{Z_{\mathrm{eff}} \approx Z - S},`} />
          <p>
            where <InlineMath math="S" /> represents an effective shielding parameter. Critically, <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> is not a single constant for an entire atom—a <InlineMath math="1s" /> core electron sees nearly full <InlineMath math="Z" />, whereas an outer <InlineMath math="3p" /> electron is heavily screened by inner <InlineMath math="n=1,2" /> shells! (As supporting empirical enrichment, <strong className="text-white">Slater’s rules</strong> estimate <InlineMath math="S" /> by weighting same-group <InlineMath math="0.35" />, inner <InlineMath math="(n-1)" /> <InlineMath math="0.85" />, and deeper core <InlineMath math="1.00" />; these remain approximate estimates rather than directly measured constants.)
          </p>
        </div>
      </section>

      {/* Section 02: Penetration & Period vs Group Competition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Orbital Penetration (<InlineMath math="s &gt; p &gt; d &gt; f" />) &amp; Period vs. Group Drivers
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Distinguish <strong className="text-white">shielding</strong> (repulsion exerted by <em>other</em> electrons) from <strong className="text-white">penetration</strong> (how closely the <em>selected orbital’s</em> probability distribution reaches inside core shells toward the nucleus). Within the same shell <InlineMath math="n" />, inner radial probability maxima follow:
          </p>
          <BlockMath math={String.raw`\boxed{\text{Penetration: } s > p > d > f} \implies \text{Shielding experienced by } s < p < d < f \implies \text{Inner } d,f \text{ electrons also shield poorly!}`} />
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Across a main-group period:</strong> <InlineMath math="Z" /> climbs by <InlineMath math="+1" /> per step while added electrons enter the <em>same</em> valence shell. Same-shell screening is incomplete (<InlineMath math={String.raw`\Delta S &lt; 1`} />), so <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> rises steadily from left to right and pulls valence shells tighter.</li>
            <li><strong className="text-white">Down a group:</strong> Both <InlineMath math="Z" /> and inner screening increase while valence electrons step into a brand-new, spatially larger principal shell <InlineMath math="n+1" />. Increasing <InlineMath math="n" /> (orbital extent) and increased inner shielding dominate size expansion down the group—never assume <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> must stay constant or drop down every column!</li>
          </ul>
        </div>
      </section>

      <EffectiveNuclearChargeLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Conflating shielding (influence of other electrons) with penetration (near-nucleus radial amplitude of the target orbital itself).</li>
          <li>Treating <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> as one single number shared by core and valence electrons, or claiming <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> always decreases down a group.</li>
          <li>Trying to force every periodic trend onto one single variable instead of balancing <InlineMath math={String.raw`n, Z_{\mathrm{eff}}`} />, penetration, and subshell pairing together.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Rising Z_eff across same-shell periods contracts atoms and tightens electron binding, while higher principal shell n down groups expands atomic orbitals—setting up every periodic property in Modules 06–12."
      />
    </div>
  );
};
