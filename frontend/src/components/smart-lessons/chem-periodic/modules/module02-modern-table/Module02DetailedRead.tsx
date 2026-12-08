import React from 'react';
import { Clock, Table2, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ModernPeriodicTableLab } from './ModernPeriodicTableLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module02DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Table2 className="w-3.5 h-3.5" />
            Module 02 • Modern Periodic Table
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Modern Periodic Table — Periods, Groups, Families and Special Cases
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Periodic recurrence of chemical behaviour is neither coincidence nor numerology—it arises directly because outer valence-shell electronic configurations repeat periodically as atomic number <InlineMath math="Z" /> climbs from 1 to 118.
        </p>
      </div>

      {/* Section 01: Modern Periodic Law & Table Architecture */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Modern Periodic Law, Origin of Periodicity &amp; Period Lengths
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath math={String.raw`\textbf{Modern Periodic Law:}\;\text{Physical and chemical properties of elements are periodic functions of their atomic numbers } Z.`} />
          <p>
            In a neutral atom, nuclear proton count <InlineMath math="Z" /> equals total electron count. As electrons fill successive subshells following Chapter 2’s filling energies, analogous valence configurations (e.g. <InlineMath math="ns^1" /> for Li, Na, K, Rb, Cs; <InlineMath math="ns^2 np^5" /> for F, Cl, Br, I) recur at intervals of <strong className="text-white">2, 8, 8, 18, 18, 32, and 32</strong> elements. Notice why Period 3 contains only <InlineMath math="8" /> elements (<InlineMath math="3s, 3p" />) even though shell <InlineMath math="n=3" /> holds <InlineMath math="2n^2 = 18" /> orbitals/electrons total—the <InlineMath math="3d" /> subshell fills during Period 4 after <InlineMath math="4s" />!
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#050914]">
            <table className="w-full text-left text-xs sm:text-sm font-mono">
              <thead className="bg-white/5 text-cyan-300 border-b border-white/10">
                <tr>
                  <th className="p-2.5">Period</th>
                  <th className="p-2.5">Subshells Populated</th>
                  <th className="p-2.5">Elements Count</th>
                  <th className="p-2.5">Span (<InlineMath math="Z" />)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                <tr><td className="p-2.5">1 (Very short)</td><td>1s</td><td>2</td><td>1 (H) – 2 (He)</td></tr>
                <tr><td className="p-2.5">2 (Short)</td><td>2s, 2p</td><td>8</td><td>3 (Li) – 10 (Ne)</td></tr>
                <tr><td className="p-2.5">3 (Short)</td><td>3s, 3p</td><td>8</td><td>11 (Na) – 18 (Ar)</td></tr>
                <tr><td className="p-2.5">4 (Long)</td><td>4s, 3d, 4p</td><td>18</td><td>19 (K) – 36 (Kr)</td></tr>
                <tr><td className="p-2.5">5 (Long)</td><td>5s, 4d, 5p</td><td>18</td><td>37 (Rb) – 54 (Xe)</td></tr>
                <tr><td className="p-2.5">6 (Very long)</td><td>6s, 4f, 5d, 6p</td><td>32</td><td>55 (Cs) – 86 (Rn)</td></tr>
                <tr><td className="p-2.5">7 (Very long)</td><td>7s, 5f, 6d, 7p</td><td>32</td><td>87 (Fr) – 118 (Og)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 02: Groups, Metalloid Boundary, Special Positions (H, He) & f-Block Convention */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • IUPAC Groups (1–18), Metals/Nonmetals/Metalloids &amp; Special Positions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The long-form table arranges elements into <strong className="text-white">7 horizontal periods</strong> and <strong className="text-white">18 numbered vertical groups</strong>: Group 1 (alkali metals, <em>excluding hydrogen</em>), Group 2 (alkaline earth metals), Groups 3–12 (d-block region), Group 13 (boron), Group 14 (carbon), Group 15 (pnictogens), Group 16 (chalcogens), Group 17 (halogens), and Group 18 (noble gases). Chemically similar groups share valence structure, though properties still shift systematically down each column.
          </p>
          <p>
            Broadly, <strong className="text-white">metals</strong> dominate the left and center (&gt;75% of known elements), <strong className="text-white">nonmetals</strong> cluster at the upper right, and a diagonal staircase of <strong className="text-white">metalloids</strong> (<InlineMath math={String.raw`\mathrm{B, Si, Ge, As, Sb, Te}`} />, with minor variation across references for <InlineMath math={String.raw`\mathrm{Po/At}`} />) separates them. Two critical classification exceptions stand out:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Hydrogen (<InlineMath math="1s^1" />)</strong> sits above Group 1 by electron count yet shares nonmetallic diatomic <InlineMath math={String.raw`\mathrm{H_2}`} /> and <InlineMath math="-1" /> hydride tendencies with Group 17—it is not an ordinary alkali metal.</li>
            <li><strong className="text-white">Helium (<InlineMath math="1s^2" />)</strong> fills an <InlineMath math="s" /> subshell electronically yet possesses a closed valence shell and noble-gas inertness, placing it chemically in <strong className="text-white">Group 18</strong>.</li>
            <li><strong className="text-white">Detached Lanthanoids (57–71) &amp; Actinoids (89–103)</strong> belong inside Periods 6 and 7—they are pulled out beneath only to preserve compact page proportions, while superheavy elements up to Oganesson (<InlineMath math="Z=118" />) carry official IUPAC names and symbols.</li>
          </ul>
        </div>
      </section>

      <ModernPeriodicTableLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating period lengths directly with principal-shell capacities <InlineMath math="2n^2" /> (Period 3 holds 8 elements, not 18, because <InlineMath math="3d" /> fills after <InlineMath math="4s" /> in Period 4).</li>
          <li>Grouping hydrogen as a typical Group 1 alkali metal or placing helium in Group 2 just because its configuration ends in <InlineMath math="1s^2" />.</li>
          <li>Treating bracketed mass numbers of short-lived radioactive elements (e.g. <InlineMath math="[294]" /> for Og) as standard terrestrial atomic weights, or treating missing property cells as zero.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Modern periodic law orders all 118 elements by Z across 7 periods (2,8,8,18,18,32,32) and 18 groups, directly mirroring recurring valence subshell occupations."
      />
    </div>
  );
};
