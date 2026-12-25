import React from 'react';
import { Clock, GitCompareArrows, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { EquationBalancingLab } from './EquationBalancingLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module10DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <GitCompareArrows className="w-3.5 h-3.5" />
            Module 10 • Chemical Equations &amp; Balancing
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Chemical Equations — Atom Conservation and Systematic Balancing
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          A balanced chemical equation is the quantitative grammar of Chemistry: it asserts both chemical identity and exact elemental atom conservation across reactants and products.
        </p>
      </div>

      {/* Section 01: Symbolic Anatomy & Subscript Rule */}
      <section id="chem-mod10-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Equation Anatomy, Physical States &amp; Inviolable Subscripts
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A complete equation lists reactants on the left, products on the right, optional reaction conditions (<InlineMath math={String.raw`\Delta, h\nu, \text{catalyst}`} />) over the arrow, and physical state symbols <InlineMath math={String.raw`\mathrm{(s), (l), (g), (aq)}`} />:
          </p>
          <BlockMath math={String.raw`\mathrm{3\,Fe(s) + 4\,H_2O(g) \xrightarrow{\Delta} Fe_3O_4(s) + 4\,H_2(g)}`} />
          <p>
            During ordinary chemical change, nuclei are never created, destroyed, or transmuted. Therefore, for every chemical element <InlineMath math="E" /> present, total atom counts must balance across both sides — achieved exclusively by adjusting leading <strong className="text-white">stoichiometric coefficients</strong>, never by altering chemical subscripts (turning <InlineMath math={String.raw`\mathrm{H_2O}`} /> into <InlineMath math={String.raw`\mathrm{H_2O_2}`} /> invents hydrogen peroxide instead of balancing water formation!).
          </p>
        </div>
      </section>

      {/* Section 02: Inspection vs. Algebraic Vector Balancing */}
      <section id="chem-mod10-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Inspection Strategy &amp; Exact Algebraic Atom-Conservation System
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For <strong className="text-white">hit-and-trial inspection</strong>, balance elements appearing in the fewest formulas first, treat intact polyatomic ions such as <InlineMath math={String.raw`\mathrm{SO_4^{2-}}`} /> or <InlineMath math={String.raw`\mathrm{NO_3^-}`} /> as single units when unsplit, balance elemental <InlineMath math={String.raw`\mathrm{H_2/O_2}`} /> last, and clear any temporary half-integer fractions (<InlineMath math={String.raw`\times 2`} />) to obtain coprime integers.
          </p>
          <p>
            Whenever inspection stalls, assign unknown coefficients <InlineMath math={String.raw`a, b, c, d, \dots`} /> and write one linear equation per element <InlineMath math="E" />:
          </p>
          <BlockMath math={String.raw`\sum_{r \in \text{reactants}} \nu_r n_{E,r} = \sum_{p \in \text{products}} \nu_p n_{E,p} \quad \forall\, E.`} />
          <p>
            Fixing one variable (say <InlineMath math="a = 1" />), solving the linear system, and scaling by the least common denominator guarantees the primitive whole-number balanced equation—and total mass equality follows automatically from conservation of every element’s atom count!
          </p>
        </div>
      </section>

      <EquationBalancingLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Changing chemical subscripts (e.g. writing <InlineMath math={String.raw`\mathrm{O}`} /> or <InlineMath math={String.raw`\mathrm{H_2O_2}`} />) instead of adjusting leading coefficients.</li>
          <li>Concluding an equation is balanced simply because total molecule counts match on left and right (<InlineMath math={String.raw`\mathrm{N_2 + H_2 \to 2\,NH_3}`} /> has 2 particles vs 2 particles, yet neither N nor H is balanced!).</li>
          <li>Leaving common integer factors unreduced when standard simplest whole-number stoichiometry is required.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every element's total atom count is invariant across reactants and products; stoichiometric coefficients satisfy a homogeneous linear conservation system while molecular subscripts stay fixed."
      />
    </div>
  );
};
