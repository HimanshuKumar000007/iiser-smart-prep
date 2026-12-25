import React from 'react';
import { Clock, Cpu, AlertTriangle } from 'lucide-react';
import { ModuleFooter } from '../../ModuleFooter';
import { DaltonTheoryExplorerLab } from './DaltonTheoryExplorerLab';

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
            <Cpu className="w-3.5 h-3.5" />
            Module 04 • Dalton&apos;s Atomic Theory
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Dalton&apos;s Atomic Theory — Explaining Combination Laws &amp; Modern Refinements
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          In 1808, John Dalton unified all observed mass-combination laws by proposing that matter consists of discrete atoms that rearrange — rather than appear or vanish — during chemical reactions.
        </p>
      </div>

      {/* Section 01: Postulates & How They Explain Combination Laws */}
      <section id="chem-mod04-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Historical Postulates &amp; Explanation of Chemical Laws
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Dalton&apos;s original model rested on six postulates: (1) matter consists of tiny atoms; (2) atoms were viewed as <strong className="text-white">indivisible</strong>; (3) all atoms of an element were assumed identical in mass and properties; (4) atoms of different elements differ; (5) atoms combine in <strong className="text-white">simple whole-number ratios</strong> to form compound atoms; and (6) chemical reactions strictly rearrange existing atoms.
          </p>
          <p>
            This immediately explained Lavoisier&apos;s conservation of mass (same atoms before and after), Proust&apos;s definite proportions (fixed atom ratios with characteristic weights), and multiple proportions (<InlineMathC /> combining with 1 vs. 2 oxygen atoms explains the <InlineMathRatio /> mass jump between CO and CO₂).
          </p>
        </div>
      </section>

      {/* Section 02: Limitations & Modern Interpretation */}
      <section id="chem-mod04-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Limitations, Isotopes, Isobars &amp; Modern View
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Modern science refined — without discarding — Dalton&apos;s core insight:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Subatomic divisibility:</strong> Atoms contain protons, neutrons, and electrons; chemical reactions preserve atomic nuclei while rearranging electrons.</li>
            <li><strong className="text-white">Isotopes:</strong> Atoms of the <strong className="text-white">same element</strong> share proton number Z yet carry different neutron counts and masses (e.g., ³⁵Cl and ³⁷Cl both have Z = 17), disproving identical mass for one element.</li>
            <li><strong className="text-white">Isobars:</strong> Nuclides of <strong className="text-white">different elements</strong> having the same integer mass number A (though not necessarily identical exact physical mass, e.g., ⁴⁰Ar and ⁴⁰Ca).</li>
            <li><strong className="text-white">Nonstoichiometric solids &amp; nuclear processes:</strong> Rare lattice defects vary composition slightly, and nuclear fission/fusion alter elements directly.</li>
          </ul>
        </div>
      </section>

      <DaltonTheoryExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Treating all six of Dalton&apos;s 1808 postulates as literally valid today — indivisibility and equal isotopic mass have been superseded.</li>
          <li>Confusing isotopes (same Z, different A) with isobars (different Z, same A).</li>
          <li>Assuming atoms are destroyed in chemical reactions rather than nuclear reactions.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Modern atomic theory pins elemental identity to proton number Z while explaining how isotopes give average atomic masses. Module 05 quantifies those exact masses on the carbon-12 scale."
      />
    </div>
  );
};

const InlineMathC: React.FC = () => <span className="font-mono text-white">C</span>;
const InlineMathRatio: React.FC = () => <span className="font-mono text-white">1:2</span>;
