import React from 'react';
import { Clock, Grid, AlertTriangle } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { PeriodicBlockExplorerLab } from './PeriodicBlockExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Grid className="w-3.5 h-3.5" />
            Module 04 • s-, p-, d- &amp; f-Block Elements
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Electronic Classification — Understanding the Four Periodic Blocks
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          The modern periodic table partitions naturally into four blocks whose column widths (<InlineMath math="2, 6, 10, 14" />) reproduce the exact quantum capacities <InlineMath math="2(2l+1)" /> of the <InlineMath math="s, p, d, f" /> subshells derived in Chapter 2.
        </p>
      </div>

      {/* Section 01: Main-Group, d-Block vs Transition & f-Block */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Representative (<InlineMath math="s,p" />), <InlineMath math="d" />-Block vs. Transition, and <InlineMath math="f" />-Block Elements
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Collectively termed <strong className="text-white">main-group / representative elements</strong>, the <strong className="text-white">s-block</strong> (<InlineMath math={String.raw`ns^{1\text{–}2}`} />, reactive electropositive metals forming <InlineMath math="+1/+2" /> ions—excluding H and He) and <strong className="text-white">p-block</strong> (<InlineMath math={String.raw`ns^2 np^{1\text{–}6}`} />, spanning metals, metalloids, reactive nonmetals, and Group 18 noble gases) show crisp valence-driven family patterns.
          </p>
          <p>
            In the central <strong className="text-white">d-block</strong> (<InlineMath math={String.raw`(n-1)d^{1\text{–}10} ns^{0\text{–}2}`} />), similar <InlineMath math="(n-1)d" /> and <InlineMath math="ns" /> energies frequently enable variable oxidation states, coloured paramagnetic compounds, catalytic behaviour, and complex formation—yet notice the strict IUPAC distinction: a <strong className="text-white">transition element</strong> has an incomplete <InlineMath math="d" /> subshell either in its neutral ground atom or in a common ion. Because <strong className="text-white">Zn, Cd, and Hg</strong> retain closed <InlineMath math="d^{10}" /> shells in both neutral atoms and <InlineMath math="+2" /> ions, they belong to the <strong className="text-white">d-block</strong> without being true transition metals under this elementary definition!
          </p>
          <p>
            Beneath the main body, <strong className="text-white">f-block (inner transition) elements</strong> broadly fill <InlineMath math={String.raw`(n-2)f^{1\text{–}14}(n-1)d^{0\text{–}1}ns^2`} />: the <InlineMath math="4f" /> <strong className="text-white">lanthanoids</strong> predominantly favour the <InlineMath math="+3" /> oxidation state, whereas the radioactive <InlineMath math="5f" /> <strong className="text-white">actinoids</strong> display broader variable oxidation states (e.g. U: <InlineMath math="+4, +6" />).
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10 font-mono">
                <tr>
                  <th className="p-2.5">Block</th>
                  <th className="p-2.5">General Config</th>
                  <th className="p-2.5">Width (<InlineMath math="e^-" />)</th>
                  <th className="p-2.5">Key Character &amp; Notable Exceptions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr><td className="p-2.5 font-bold text-rose-300">s-block</td><td className="p-2.5 font-mono">ns¹⁻²</td><td className="p-2.5 font-mono">2</td><td className="p-2.5">Electropositive +1/+2 metals (except H &amp; He)</td></tr>
                <tr><td className="p-2.5 font-bold text-emerald-300">p-block</td><td className="p-2.5 font-mono">ns² np¹⁻⁶</td><td className="p-2.5 font-mono">6</td><td className="p-2.5">Metals, metalloids, nonmetals &amp; noble gases</td></tr>
                <tr><td className="p-2.5 font-bold text-cyan-300">d-block</td><td className="p-2.5 font-mono">(n−1)d¹⁻¹⁰ ns⁰⁻²</td><td className="p-2.5 font-mono">10</td><td className="p-2.5">Often variable ox. states &amp; coloured complexes (Zn, Cd, Hg have d¹⁰)</td></tr>
                <tr><td className="p-2.5 font-bold text-amber-300">f-block</td><td className="p-2.5 font-mono">(n−2)f¹⁻¹⁴(n−1)d⁰⁻¹ns²</td><td className="p-2.5 font-mono">14</td><td className="p-2.5">Lanthanoids (+3 dominant); radioactive actinoids</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <PeriodicBlockExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Calling every <InlineMath math="d" />-block element a transition element—Group 12 (<InlineMath math={String.raw`\mathrm{Zn, Cd, Hg}`} />) fails the incomplete-<InlineMath math="d" /> criterion!</li>
          <li>Assuming all <InlineMath math="p" />-block elements are nonmetals (metals like <InlineMath math={String.raw`\mathrm{Al, Sn, Pb, Bi}`} /> reside squarely inside the <InlineMath math="p" />-block).</li>
          <li>Confusing a subshell’s total capacity (<InlineMath math="2, 6, 10, 14" />) with the electron occupancy present in a particular neutral atom.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Four periodic blocks directly mirror quantum subshell capacities (2, 6, 10, 14), organizing metals, metalloids, nonmetals, transition metals, and inner-transition series."
      />
    </div>
  );
};
