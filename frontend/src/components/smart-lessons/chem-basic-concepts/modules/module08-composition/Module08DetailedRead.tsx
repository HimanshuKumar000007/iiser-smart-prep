import React from 'react';
import { Clock, PieChart, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { PercentageCompositionLab } from './PercentageCompositionLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module08DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <PieChart className="w-3.5 h-3.5" />
            Module 08 • Percentage Composition
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Percentage Composition — Mass Fraction vs. Atom-Count Fraction
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Two out of three atoms in water are hydrogen, yet water is nearly 89% oxygen by mass. Percentage composition expresses Proust’s Law of Definite Proportions quantitatively for every pure compound.
        </p>
      </div>

      {/* Section 01: Mass Fraction & Percentage Composition */}
      <section id="chem-mod08-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Elemental Mass Percentage &amp; Intensive Invariance
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider <InlineMath math={String.raw`1\,\mathrm{mol}`} /> of a pure compound <InlineMath math={String.raw`\mathrm{E_1^{\nu_1} E_2^{\nu_2} \cdots E_r^{\nu_r}}`} /> having molar mass <InlineMath math={String.raw`M = \sum_i \nu_i M_i`} />. Element <InlineMath math="E_i" /> contributes <InlineMath math={String.raw`\nu_i M_i`} /> grams per mole, defining both its <strong className="text-white">mass fraction <InlineMath math="w_i" /></strong> and <strong className="text-white">mass percentage <InlineMath math={String.raw`\%E_i`} /></strong>:
          </p>
          <BlockMath math={String.raw`\boxed{w_i = \frac{\nu_i M_i}{M_{\text{compound}}}}, \qquad \boxed{\%E_i = \frac{\nu_i M_i}{M_{\text{compound}}} \times 100\%}, \qquad \sum_{i=1}^r \%E_i = 100\%.`} />
          <p>
            Because both numerator and denominator scale linearly with sample size, <InlineMath math={String.raw`\%E_i`} /> is an <strong className="text-white">intensive property</strong>: whether you hold <InlineMath math={String.raw`1\,\mathrm{mg}`} /> or <InlineMath math={String.raw`10\,\mathrm{kg}`} /> of pure <InlineMath math={String.raw`\mathrm{H_2SO_4}`} />, the mass percentages remain identical, allowing direct extraction of elemental mass in any sample via <InlineMath math={String.raw`m_i = w_i \cdot m_{\text{sample}}`} />.
          </p>
        </div>
      </section>

      {/* Section 02: Mass % vs. Atom-Count % and Hydrates */}
      <section id="chem-mod08-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Mass % vs. Atom-Count % and Water of Crystallization
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Never confuse <strong className="text-white">atom-count percentage</strong> (<InlineMath math={String.raw`\nu_i / \sum_j \nu_j \times 100\%`} />) with <strong className="text-white">mass percentage</strong>: heavy elements dominate mass even at small subscripts (<InlineMath math={String.raw`\mathrm{H_2O}`} /> is <InlineMath math={String.raw`66.67\%`} /> hydrogen by atom count, yet only <InlineMath math={String.raw`11.11\%`} /> hydrogen by mass). The same partition generalizes directly to hydrated salts:
          </p>
          <BlockMath math={String.raw`\boxed{\%\mathrm{H_2O} = \frac{x \cdot M(\mathrm{H_2O})}{M(\text{salt}\cdot x\mathrm{H_2O})} \times 100\%}, \qquad \text{e.g. }\mathrm{CuSO_4\cdot 5H_2O}:\; \frac{5 \times 18}{249.5}\times 100\% \approx 36.07\%.`} />
        </div>
      </section>

      <PercentageCompositionLab />

      <SolvedExampleCard
        title="Elemental Mass Percentage of Hydrogen and Oxygen in Water (H₂O)"
        principle="Weight each element's atomic count by its molar mass before dividing by total molar mass; check that percentages sum to 100%."
        problem="Compute the mass percentages of hydrogen and oxygen in pure $\mathrm{H_2O}$ ($\mathrm{H}=1, \mathrm{O}=16$)."
        steps={[
          {
            label: 'Find total molar mass of H₂O',
            content: String.raw`$M(\mathrm{H_2O}) = 2(1) + 1(16) = 18\,\mathrm{g\,mol^{-1}}$.`,
          },
          {
            label: 'Compute %H and %O by mass',
            content: String.raw`$\%\mathrm{H} = \frac{2 \times 1}{18}\times 100\% = 11.11\%$, $\qquad \%\mathrm{O} = \frac{1 \times 16}{18}\times 100\% = 88.89\%$.`,
          },
        ]}
        answer={String.raw`$\boxed{\%\mathrm{H} = 11.11\%,\quad \%\mathrm{O} = 88.89\%}$ (sum $= 100.00\%$).`}
        insight="By atom count, H₂O is 2/3 = 66.7% hydrogen, yet by mass oxygen dominates almost 8:1 because one O atom weighs 16× as much as one H atom."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Forgetting to multiply <InlineMath math="M_i" /> by subscript <InlineMath math={String.raw`\nu_i`} /> (e.g. using <InlineMath math="16" /> instead of <InlineMath math="64" /> for the four oxygens in <InlineMath math={String.raw`\mathrm{H_2SO_4}`} />).</li>
          <li>In hydrates such as <InlineMath math={String.raw`\mathrm{CuSO_4\cdot 5H_2O}`} />, omitting hydration oxygen/hydrogen from total <InlineMath math="M" /> or double-counting <InlineMath math={String.raw`\mathrm{H_2O}`} /> oxygen when computing <InlineMath math={String.raw`\%\mathrm{O}`} />.</li>
          <li>Confusing percentage composition of a pure compound with percentage composition of a mixture.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Percentage composition converts any formula into an intensive mass-fraction fingerprint: %E_i = (ν_i M_i / M) × 100%, summing rigorously to 100%."
      />
    </div>
  );
};
