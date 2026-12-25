import React from 'react';
import { Clock, Atom, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { AtomicMolecularCompositionLab } from './AtomicMolecularCompositionLab';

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
            <Atom className="w-3.5 h-3.5" />
            Module 02 • Atoms, Molecules &amp; Formulae
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Building Blocks of Matter — Atoms, Molecules, Elements and Compounds
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Precision in chemical symbolism begins with distinguishing individual atoms, multi-atom molecules, extended ionic formula units, subscripts, and leading stoichiometric coefficients.
        </p>
      </div>

      {/* Section 01: Atoms, Elements, Symbols & Molecules */}
      <section id="chem-mod02-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Atoms, Elements, Capitalization Rules &amp; Atomicity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            An <strong className="text-white">atom</strong> is the smallest particle of an element that retains its chemical identity; an <strong className="text-white">element</strong> consists of atoms sharing the same atomic number (proton count). Symbols always start with an <strong className="text-white">uppercase letter</strong> and an optional lowercase second letter (e.g., <InlineMath math={String.raw`\mathrm{H, C, N, O, Na, Mg, Al, S, Cl, Ca, Fe, Cu}`} />). Never mix capitalization: <InlineMath math={String.raw`\mathrm{Co}`} /> denotes the element cobalt, whereas <InlineMath math={String.raw`\mathrm{CO}`} /> represents the compound carbon monoxide!
          </p>
          <p>
            A <strong className="text-white">molecule</strong> is a discrete neutral entity containing two or more chemically bonded atoms — either identical atoms forming molecules of an element (<InlineMath math={String.raw`\mathrm{H_2, O_2, N_2, Cl_2, O_3, P_4, S_8}`} />, where <strong className="text-white">atomicity</strong> equals 2, 3, 4, or 8; monatomic noble gases are not multi-atom molecules), or different elements forming molecules of a compound (<InlineMath math={String.raw`\mathrm{H_2O, CO_2, NH_3, CH_4}`} />).
          </p>
        </div>
      </section>

      {/* Section 02: Compounds, Ionic Formula Units, Subscripts vs Coefficients */}
      <section id="chem-mod02-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Molecular vs. Ionic Formula Units &amp; Subscripts vs. Coefficients
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Solid ionic compounds like sodium chloride (<InlineMath math={String.raw`\mathrm{NaCl}`} />) form extended three-dimensional lattices of alternating <InlineMath math={String.raw`\mathrm{Na^+}`} /> and <InlineMath math={String.raw`\mathrm{Cl^-}`} /> ions rather than isolated molecules, so we count them using <strong className="text-white">formula units</strong> rather than molecular atomicity. Reading formulae accurately requires obeying two strict rules:
          </p>
          <BlockMath math={String.raw`\mathrm{H_2SO_4}:\; 2\text{ H},\; 1\text{ S},\; 4\text{ O}; \qquad \mathrm{Ca(OH)_2}:\; 1\text{ Ca},\; 2\text{ O},\; 2\text{ H}; \qquad \boxed{2\mathrm{H_2O}} \neq \mathrm{H_2O_2}.`} />
          <p>
            <strong className="text-white">Subscripts</strong> inside a formula define the compound&apos;s chemical identity (changing <InlineMath math={String.raw`\mathrm{H_2O}`} /> to <InlineMath math={String.raw`\mathrm{H_2O_2}`} /> replaces water with hydrogen peroxide!). Parentheses multiply every atom inside them. <strong className="text-white">Coefficients</strong> placed in front (the <InlineMath math="2" /> in <InlineMath math={String.raw`2\mathrm{H_2O}`} />) count how many entities participate without altering the substance.
          </p>
        </div>
      </section>

      <AtomicMolecularCompositionLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Confusing oxygen atoms (<InlineMath math={String.raw`\mathrm{O}`} /> or <InlineMath math={String.raw`\mathrm{2O}`} />) with oxygen molecules (<InlineMath math={String.raw`\mathrm{O_2}`} />), or <InlineMath math={String.raw`\mathrm{Co}`} /> with <InlineMath math={String.raw`\mathrm{CO}`} />.</li>
          <li>Assuming every molecule is a compound (<InlineMath math={String.raw`\mathrm{O_2}`} /> and <InlineMath math={String.raw`\mathrm{S_8}`} /> are molecules of single elements) or mixing up compounds with physical mixtures of elements.</li>
          <li>Treating ionic crystals like <InlineMath math={String.raw`\mathrm{NaCl}`} /> as discrete diatomic gas molecules rather than lattice formula units.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Subscripts fix elemental ratios inside discrete molecules or ionic formula units, while coefficients scale entity counts. Module 03 explores the five empirical laws discovered when substances combine chemically."
      />
    </div>
  );
};
