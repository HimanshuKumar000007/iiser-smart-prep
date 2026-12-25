import React from 'react';
import { Clock, Scale, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ChemicalCombinationLawsLab } from './ChemicalCombinationLawsLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Scale className="w-3.5 h-3.5" />
            Module 03 • Chemical Combination Laws
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Fundamental Laws Governing Chemical Reactions
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Careful measurements by Lavoisier, Proust, Dalton, Gay-Lussac, and Avogadro revealed five remarkably simple quantitative rules obeyed whenever elements combine into compounds.
        </p>
      </div>

      {/* Section 01: Mass Laws (Conservation, Definite, Multiple) */}
      <section id="chem-mod03-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Conservation of Mass, Definite Proportions &amp; Multiple Proportions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong className="text-white">Law of Conservation of Mass (Lavoisier):</strong> In any ordinary chemical reaction inside a <strong className="text-white">closed system</strong>, atoms rearrange without creating or destroying nuclei, so total mass remains constant: for <InlineMath math={String.raw`\mathrm{2H_2 + O_2 \rightarrow 2H_2O}`} />, <InlineMath math={String.raw`\boxed{4\text{ g} + 32\text{ g} = 36\text{ g}}`} />. (Apparent mass loss in open vessels comes from escaping gas; nuclear mass–energy effects lie outside ordinary reactions.)
            </li>
            <li>
              <strong className="text-white">Law of Definite Proportions (Proust):</strong> A pure stoichiometric compound always contains the same elements combined in a fixed mass ratio regardless of source or sample size — in water (<InlineMath math={String.raw`\mathrm{H_2O}`} />), <InlineMath math={String.raw`\boxed{m_{\mathrm{H}} : m_{\mathrm{O}} = 2 : 16 = 1 : 8}`} /> (under classroom masses; ignoring rare isotopic/nonstoichiometric solids).
            </li>
            <li>
              <strong className="text-white">Law of Multiple Proportions (Dalton):</strong> When two elements form multiple compounds, the masses of one element combining with a <strong className="text-white">fixed mass</strong> of the other stand in simple whole-number ratios. For a fixed <InlineMath math={String.raw`12\text{ g}`} /> of carbon: <InlineMath math={String.raw`\mathrm{CO}`} /> combines with <InlineMath math={String.raw`16\text{ g O}`} /> while <InlineMath math={String.raw`\mathrm{CO_2}`} /> combines with <InlineMath math={String.raw`32\text{ g O}`} />, giving <InlineMath math={String.raw`\boxed{16 : 32 = 1 : 2}`} />!
            </li>
          </ul>
        </div>
      </section>

      {/* Section 02: Gas Volume Laws (Gay-Lussac & Avogadro) */}
      <section id="chem-mod03-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Gay-Lussac&apos;s Gaseous Volumes &amp; Avogadro&apos;s Law
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Measured at the <strong className="text-white">same temperature and pressure</strong> (ideal-gas regime — never directly applied to solids or liquids!), reacting and product gas volumes form small integer ratios matching reaction coefficients (<strong className="text-white">Gay-Lussac&apos;s law</strong>). Avogadro explained why: equal volumes of ideal gases at identical <InlineMath math="T, P" /> contain equal numbers of molecules:
          </p>
          <BlockMath math={String.raw`\mathrm{H_2(g) + Cl_2(g) \rightarrow 2HCl(g)} \implies \text{Volume ratio } \boxed{1 : 1 : 2}, \qquad \text{Avogadro: } \boxed{V \propto n \;\; (\text{const } T,P) \implies \frac{V_1}{n_1} = \frac{V_2}{n_2}}.`} />
          <p>
            Notice that equal gas volumes contain equal particle counts <InlineMath math="n" />, <strong className="text-white">not</strong> equal masses (<InlineMath math={String.raw`1\text{ mol H_2} = 2\text{ g}`} /> vs. <InlineMath math={String.raw`1\text{ mol O_2} = 32\text{ g}`} />).
          </p>
        </div>
      </section>

      <ChemicalCombinationLawsLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Thinking conservation of mass implies conservation of total molecule count (<InlineMath math={String.raw`\mathrm{2H_2 + O_2}`} /> turns 3 molecules into 2 molecules of <InlineMath math={String.raw`\mathrm{H_2O}`} />!).</li>
          <li>Applying Gay-Lussac&apos;s volume ratios to liquid water or solid reactants, or comparing gas volumes taken at different temperatures/pressures.</li>
          <li>Comparing oxygen masses in <InlineMath math={String.raw`\mathrm{CO}`} /> vs. <InlineMath math={String.raw`\mathrm{CO_2}`} /> without first fixing the mass of carbon.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="These five macroscopic laws demanded an atomic explanation: why do elements combine in exact fixed and small whole-number ratios? Module 04 shows how Dalton's Atomic Theory answered that question — and where modern science refined it."
      />
    </div>
  );
};
