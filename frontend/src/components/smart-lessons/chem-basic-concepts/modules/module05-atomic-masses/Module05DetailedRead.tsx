import React from 'react';
import { Clock, Calculator, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { MolecularMassStudioLab } from './MolecularMassStudioLab';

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
            <Calculator className="w-3.5 h-3.5" />
            Module 05 • Atomic &amp; Molecular Masses
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Measuring Chemical Particles — Atomic Masses, Isotopic Abundance and Molecular Mass
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Individual atoms weigh on the order of <InlineMath math={String.raw`10^{-27}\text{ kg}`} />, so chemists measure particle masses on a relative scale anchored strictly to one carbon-12 atom.
        </p>
      </div>

      {/* Section 01: Unified Atomic Mass Unit & Isotope Averages */}
      <section id="chem-mod05-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Carbon-12 Scale, Unified Unit u &amp; Average Atomic Mass
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            One <strong className="text-white">unified atomic mass unit (u)</strong> equals exactly one-twelfth the mass of one unbound carbon-12 atom:
          </p>
          <BlockMath math={String.raw`\boxed{1\,\mathrm{u} = \frac{1}{12} m({}^{12}\mathrm{C}) \approx 1.66054 \times 10^{-27}\,\mathrm{kg} = 1.66054 \times 10^{-24}\,\mathrm{g}}.`} />
          <p>
            Distinguish three quantities carefully: <strong className="text-white">mass number</strong> (integer proton + neutron count), <strong className="text-white">relative atomic mass</strong> (dimensionless ratio to <InlineMath math={String.raw`1\text{ u}`} />), and atomic mass expressed in <InlineMath math={String.raw`\mathrm{u}`} />. Because natural elements mix isotopes with fractional abundances <InlineMath math="f_i" /> (<InlineMath math={String.raw`\sum f_i = 1`} />, or percentage <InlineMath math="p_i" /> summing to <InlineMath math={String.raw`100\%`} />), weighted averaging produces <strong className="text-white">average atomic mass</strong>:
          </p>
          <BlockMath math={String.raw`\boxed{\bar{m} = \sum_i f_i m_i = \frac{\sum_i p_i m_i}{100}} \qquad \text{Simplified Chlorine model (75\% } {}^{35}\mathrm{Cl},\; 25\%\; {}^{37}\mathrm{Cl}\text{): } \bar{m} = 35(0.75) + 37(0.25) = \boxed{35.5\,\mathrm{u}}.`} />
        </div>
      </section>

      {/* Section 02: Molecular Mass, Formula-Unit Mass & Formula Parsing */}
      <section id="chem-mod05-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Molecular Mass, Formula-Unit Mass &amp; Complex Formula Parsing
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Using consistent classroom-rounded atomic masses (<InlineMath math={String.raw`\mathrm{H=1, C=12, N=14, O=16, Na=23, Al=27, S=32, Cl=35.5, Ca=40, Cu=63.5}`} />), summing atomic masses across every atom inside a molecule gives <strong className="text-white">molecular mass</strong> (<InlineMath math={String.raw`\mathrm{H_2O}: 2(1)+16 = 18\,\mathrm{u}`} />), whereas ionic solids use <strong className="text-white">formula-unit mass</strong> (<InlineMath math={String.raw`\mathrm{NaCl}: 23+35.5 = 58.5\,\mathrm{u}`} />):
          </p>
          <BlockMath math={String.raw`\boxed{m_{\text{entity}} = \sum_i n_i m_i}, \qquad m(\mathrm{H_2SO_4}) = 2(1)+32+4(16) = 98\,\mathrm{u}, \qquad m(\mathrm{CuSO_4\cdot 5H_2O}) = 63.5+32+4(16)+5(18) = 249.5\,\mathrm{u}.`} />
        </div>
      </section>

      <MolecularMassStudioLab />

      <SolvedExampleCard
        title="Formula-Unit Mass of Aluminium Sulfate, Al₂(SO₄)₃"
        principle="Multiply bracketed group subscripts first to count every atom ($Al_2(SO_4)_3 \implies 2\text{ Al}, 3\text{ S}, 12\text{ O}$), then sum classroom atomic masses consistently."
        problem="Determine the formula-unit mass of ionic aluminium sulfate $\mathrm{Al_2(SO_4)_3}$ using classroom atomic masses ($\mathrm{Al}=27, \mathrm{S}=32, \mathrm{O}=16$)."
        steps={[
          {
            label: 'Parse parentheses and count atoms',
            content: 'Outer subscript $3$ multiplies $(\\mathrm{SO_4})$ completely: $\\mathrm{Al}=2$, $\\mathrm{S}=1\\times 3 = 3$, $\\mathrm{O}=4\\times 3 = 12$.',
          },
          {
            label: 'Sum elemental mass contributions',
            content: '$2(27) + 3(32) + 12(16) = 54 + 96 + 192 = 342\\,\\mathrm{u}$.',
          },
        ]}
        answer="$\boxed{342\,\mathrm{u}}$ (formula-unit mass, since $\mathrm{Al_2(SO_4)_3}$ is an ionic solid)."
        insight="Never add subscripts instead of multiplying across parentheses (a common trap puts only 4 or 7 oxygens instead of 12)."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Averaging isotope masses without abundance weights (e.g. taking <InlineMath math="(35+37)/2 = 36" /> instead of weighting by <InlineMath math={String.raw`75\%/25\% \implies 35.5`} />).</li>
          <li>Adding hydration water <InlineMath math={String.raw`5\mathrm{H_2O}`} /> incorrectly (forgetting the leading dot <InlineMath math={String.raw`\cdot`} /> means <em>addition</em> of 5 water molecules, not multiplication!).</li>
          <li>Confusing relative molecular mass (dimensionless) with mass in <InlineMath math={String.raw`\mathrm{u}`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="The ¹²C-anchored atomic and formula-unit mass scale weights individual microscopic entities cleanly in u. Next, Module 06 bridges from single entities in u up to laboratory-sized samples via the Mole and Avogadro Constant."
      />
    </div>
  );
};
