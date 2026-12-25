import React from 'react';
import { Clock, Hash, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { MoleConceptSimulatorLab } from './MoleConceptSimulatorLab';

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
            <Hash className="w-3.5 h-3.5" />
            Module 06 • Mole Concept &amp; Avogadro Constant
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Mole — Connecting the Microscopic and Macroscopic Worlds
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Even a single drop of water contains over <InlineMath math="10^{21}" /> molecules. Just as pairs count <InlineMath math="2" /> and dozens count <InlineMath math="12" />, Chemistry counts elementary entities using the SI base unit of <strong className="text-white">amount of substance</strong>: the <strong className="text-white">mole (mol)</strong>.
        </p>
      </div>

      {/* Section 01: SI Definition, Avogadro Constant & Specified Entities */}
      <section id="chem-mod06-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Modern SI Mole Definition, Avogadro Constant &amp; Entity Identity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            In the modern SI system, one mole contains <strong className="text-white">exactly</strong> <InlineMath math={String.raw`6.02214076 \times 10^{23}`} /> specified elementary entities. Thus the <strong className="text-white">Avogadro constant</strong> <InlineMath math="N_A" /> links particle count <InlineMath math="N" /> and amount <InlineMath math="n" />:
          </p>
          <BlockMath math={String.raw`\boxed{N_A = 6.02214076 \times 10^{23}\,\mathrm{mol^{-1}}}, \qquad \boxed{N = n N_A}, \qquad \boxed{n = \frac{N}{N_A}}.`} />
          <p>
            Because a mole is a <strong className="text-white">counting unit</strong> rather than a mass unit, you must always specify <em>which entities</em> are being counted: atoms, molecules, formula units, ions, or electrons. Notice <InlineMath math={String.raw`1\text{ mol }\mathrm{O_2}`} /> contains <InlineMath math="1 N_A" /> molecules, which carries <InlineMath math={String.raw`\mathbf{2\text{ mol}}`} /> (<InlineMath math="2N_A" />) of oxygen <strong className="text-white">atoms</strong>!
          </p>
        </div>
      </section>

      {/* Section 02: Constituent Atoms & Ionic Moles */}
      <section id="chem-mod06-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Moles of Molecules vs. Constituent Atoms &amp; Ionic Dissociation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider <InlineMath math={String.raw`1\text{ mol }\mathrm{H_2O}`} />: it contains <InlineMath math={String.raw`1\text{ mol}`} /> (<InlineMath math="N_A" />) of water molecules, which decomposes into <InlineMath math={String.raw`2\text{ mol H atoms}`} />, <InlineMath math={String.raw`1\text{ mol O atoms}`} />, and therefore <InlineMath math={String.raw`\boxed{3\text{ mol} = 3N_A\text{ constituent atoms in total}}`} />. Similarly, for <InlineMath math={String.raw`1\text{ mol }\mathrm{CaCl_2}`} /> under an idealized complete-dissociation stoichiometric model (<InlineMath math={String.raw`\mathrm{CaCl_2 \rightarrow Ca^{2+} + 2Cl^-}`} />), <InlineMath math={String.raw`1\text{ mol}`} /> of dissolved formula units yields <InlineMath math={String.raw`1\text{ mol }\mathrm{Ca^{2+}}`} /> ions and <InlineMath math={String.raw`2\text{ mol }\mathrm{Cl^-}`} /> ions (<InlineMath math="3N_A" /> ions total; real nonideal solutions can form minor ion pairs). Always write huge particle counts cleanly in scientific notation!
          </p>
        </div>
      </section>

      <MoleConceptSimulatorLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Saying &ldquo;1 mole of hydrogen weighs the same as 1 mole of oxygen&rdquo; — equal moles mean equal <em>entity counts</em>, not equal masses!</li>
          <li>Confusing moles of <InlineMath math={String.raw`\mathrm{O_2}`} /> molecules with moles of <InlineMath math={String.raw`\mathrm{O}`} /> atoms (<InlineMath math={String.raw`0.5\text{ mol }\mathrm{O_2} = 1\text{ mol O atoms}`} />).</li>
          <li>Forgetting <InlineMath math="N_A" /> carries inverse-mole units (<InlineMath math={String.raw`\mathrm{mol^{-1}}`} />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="The Avogadro constant translates microscopic entity counts into laboratory moles. Next, Module 07 connects moles directly to measurable laboratory mass via Molar Mass."
      />
    </div>
  );
};
