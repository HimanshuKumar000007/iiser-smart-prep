import React from 'react';
import { Clock, Sliders, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { AdvancedPeriodicTrendsLab } from './AdvancedPeriodicTrendsLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module12DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Sliders className="w-3.5 h-3.5" />
            Module 12 • Anomalous Behaviour &amp; Integrated Trends
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Mastering Periodic Trends — Second-Period Anomalies, Diagonal Pairs &amp; Exceptions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          General periodic rules succeed because nuclear charge, shell size, shielding, and penetration vary smoothly—and they fail cleanly at predictable places whenever pairing repulsion, compactness, or missing inner-shell types dominate.
        </p>
      </div>

      {/* Section 01: Second-Period Anomalies, Diagonal Pairs & Lanthanoid Contraction */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Second-Period Behaviour, Diagonal Relationships &amp; Lanthanoid Contraction
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The first member of every main group (<strong className="text-white"><InlineMath math={String.raw`\mathrm{Li, Be, B, C, N, O, F}`} /></strong>) differs markedly from heavier congeners in Period 3+ because of three coupled atomic features: (1) tiny atomic/ionic radius &amp; high charge-to-radius ratio (<strong className="text-white">high polarizing power</strong>, giving covalent tendencies in Li/Be compounds and amphoteric <InlineMath math={String.raw`\mathrm{BeO}`} />); (2) relatively high electronegativity and <InlineMath math={String.raw`\Delta_i H_1`} />; and (3) <strong className="text-white">only four valence orbitals (<InlineMath math="2s, 2p_x, 2p_y, 2p_z" />) with no <InlineMath math="2d" /> orbitals</strong>, capping maximum coordination in simple covalent compounds at 4 (e.g. <InlineMath math={String.raw`\mathrm{[BF_4]^-, NF_3}`} />, whereas heavier elements form <InlineMath math={String.raw`\mathrm{SF_6, [AlF_6]^{3-}}`} />—note modern bonding models also explain hypervalency via multi-center and polar bonds rather than requiring large <InlineMath math="3d" /> orbital promotion!). Small <InlineMath math="2p" /> radii also enable strong <InlineMath math={String.raw`p\pi\text{–}p\pi`} /> multiple bonding in <InlineMath math={String.raw`\mathrm{C, N, O}`} />.
          </p>
          <p>
            Because moving right contracts ions and raises electronegativity while moving down expands them and lowers electronegativity, opposing shifts cancel diagonally across Periods 2 and 3, creating <strong className="text-white">diagonal relationships</strong> with comparable charge density and polarizing ability (never identical chemistry!):
          </p>
          <BlockMath math={String.raw`\boxed{\mathrm{Li} \leftrightarrow \mathrm{Mg}}, \qquad \boxed{\mathrm{Be} \leftrightarrow \mathrm{Al}}\;\;(\text{both form amphoteric oxides \& covalent chlorides}), \qquad \boxed{\mathrm{B} \leftrightarrow \mathrm{Si}}.`} />
          <p>
            Additionally, <strong className="text-white">lanthanoid contraction</strong> (steady <InlineMath math="4f" /> size shrinkage due to poor <InlineMath math="4f" /> shielding as <InlineMath math="Z" /> climbs across 57–71) causes Period 6 transition metals to match Period 5 partners closely in radius and properties (<InlineMath math={String.raw`\mathrm{Zr} \approx \mathrm{Hf}`} />).
          </p>
        </div>
      </section>

      {/* Section 02: Exception Master Matrix & 10-Step Reasoning Checklist */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Exception Summary &amp; Scientific Comparison Decision Framework
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10 font-mono">
                <tr>
                  <th className="p-2.5">Comparison</th>
                  <th className="p-2.5">Observed Result</th>
                  <th className="p-2.5">Governing Atomic Mechanism</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr><td className="p-2 font-mono">Be vs B; Mg vs Al</td><td className="p-2 text-amber-300">Δ_iH₁(Be) &gt; Δ_iH₁(B)</td><td className="p-2">Penetrating s-electron vs higher, shielded p-electron</td></tr>
                <tr><td className="p-2 font-mono">N vs O; P vs S</td><td className="p-2 text-amber-300">Δ_iH₁(N) &gt; Δ_iH₁(O)</td><td className="p-2">Half-filled p³ exchange vs paired p⁴ inter-electronic repulsion</td></tr>
                <tr><td className="p-2 font-mono">Cl vs F; S vs O</td><td className="p-2 text-cyan-300">Δ_egH₁(Cl) &lt; Δ_egH₁(F)</td><td className="p-2">Repulsion in compact 2p shell lowers F/O exothermic release</td></tr>
                <tr><td className="p-2 font-mono">F vs Cl</td><td className="p-2 text-emerald-300">χ(F) 3.98 &gt; χ(Cl) 3.16</td><td className="p-2">Stronger nuclear pull on shared bonding pairs in F bonds</td></tr>
                <tr><td className="p-2 font-mono">Zr vs Hf</td><td className="p-2">Almost identical covalent radii</td><td className="p-2">Lanthanoid contraction (poor 4f shielding)</td></tr>
                <tr><td className="p-2 font-mono">Pd (46); He (2)</td><td className="p-2">Period 5 Group 10; Group 18</td><td className="p-2">4d¹⁰ 5s⁰ ground state (Pd); closed 1s² shell (He)</td></tr>
              </tbody>
            </table>
          </div>

          <p>
            <strong className="text-white">Master Comparison Algorithm:</strong> (1) Pin down the exact property &amp; convention; (2) write ground-state/ionic configurations; (3) check electron count for isoelectronicity; (4) compare principal shell <InlineMath math="n" />; (5) compare nuclear charge <InlineMath math="Z" />; (6) weigh shielding (<InlineMath math="d/f" /> weakness) and <InlineMath math="s &gt; p &gt; d &gt; f" /> penetration; (7) check half-filled/paired subshells; and (8) verify compatible data definitions before concluding!
          </p>
        </div>
      </section>

      <AdvancedPeriodicTrendsLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Applying general left-to-right or top-to-bottom tables blindly without testing orbital pairing (<InlineMath math={String.raw`\mathrm{N/O}`} />), penetration (<InlineMath math={String.raw`\mathrm{Be/B}`} />), <InlineMath math="2p" /> compactness (<InlineMath math={String.raw`\mathrm{F/Cl}`} />), or <InlineMath math="4f" /> contraction.</li>
          <li>Claiming diagonal pairs have <em>identical</em> chemistry rather than similar charge density and selected properties.</li>
          <li>Claiming Period 3+ hypervalency proves <InlineMath math="d" />-orbital participation is always required by itself.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="You have completed all 12 core modules of Classification of Elements and Periodicity in Properties—unifying historical laws, all 118 elements, configuration-driven periodic coordinates, Z_eff, radii, ionization, electron gain, electronegativity, valency, oxide character, and physical exceptions."
      />
    </div>
  );
};
