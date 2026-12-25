import React from 'react';
import { Clock, AlertOctagon, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { LimitingReagentLab } from './LimitingReagentLab';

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
            <AlertOctagon className="w-3.5 h-3.5" />
            Module 12 • Limiting Reagent &amp; Yield
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Limiting Reagent, Excess Leftover and Percentage Yield
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Real reactors rarely combine reactants in exact stoichiometric ratios, and side reactions or recovery losses keep isolated product below the theoretical limit. Mastering maximum reaction extent <InlineMath math={String.raw`\xi_{\max}`} /> solves every multi-reactant problem effortlessly.
        </p>
      </div>

      {/* Section 01: Limiting Reagent Criterion & Excess Accounting */}
      <section id="chem-mod12-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Maximum Reaction Extent ξ_max and Remaining Excess
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose reactants <InlineMath math={String.raw`R_1, R_2, \dots`} /> enter with initial amounts <InlineMath math="n_{i,0}" /> (converted to <strong className="text-white">moles</strong> first!) and stoichiometric coefficients <InlineMath math={String.raw`\nu_i`} />. Each reactant can sustain the reaction at most up to extent <InlineMath math={String.raw`n_{i,0}/\nu_i`} />. Reaction halts the instant the smallest threshold hits zero:
          </p>
          <BlockMath math={String.raw`\boxed{\xi_{\max} = \min_i \left(\frac{n_{i,0}}{\nu_i}\right)}, \qquad n_{i,\text{rem}} = n_{i,0} - \nu_i \xi_{\max}, \qquad n_{p,\text{theo}} = n_{p,0} + \nu_p \xi_{\max}.`} />
          <p>
            Any reactant attaining <InlineMath math={String.raw`n_{i,0}/\nu_i = \xi_{\max}`} /> is completely consumed (<InlineMath math={String.raw`n_{i,\text{rem}} = 0`} />) and is the <strong className="text-white">limiting reagent (LR)</strong> (if multiple reactants tie at <InlineMath math={String.raw`\xi_{\max}`} />, they are <strong className="text-white">co-limiting / stoichiometric</strong>). Every other reactant has <InlineMath math={String.raw`n_{i,\text{rem}} &gt; 0`} /> and remains as <strong className="text-white">excess reagent</strong>.
          </p>
        </div>
      </section>

      {/* Section 02: Theoretical Yield, Actual Yield, % Yield vs % Purity */}
      <section id="chem-mod12-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Theoretical vs. Actual Yield and % Yield vs. % Purity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The <strong className="text-white">theoretical yield</strong> (<InlineMath math={String.raw`m_{\text{theo}} = \nu_p \xi_{\max} M_p`} />) is the maximum product dictated by the limiting reagent assuming 100% conversion. Due to incomplete reaction, competing pathways, or filtration losses, the <strong className="text-white">actual isolated yield</strong> satisfies <InlineMath math={String.raw`0 \le m_{\text{actual}} \le m_{\text{theo}}`} />:
          </p>
          <BlockMath math={String.raw`\boxed{\%\,\text{Yield} = \frac{m_{\text{actual}}}{m_{\text{theo}}}\times 100\%} = \frac{n_{\text{actual}}}{n_{\text{theo}}}\times 100\%.`} />
          <p>
            Keep the two percentage factors cleanly separated: <strong className="text-white">% purity</strong> acts <em>before</em> the reaction (reducing initial reactant moles entering <InlineMath math={String.raw`\xi_{\max}`} />), whereas <strong className="text-white">% yield</strong> acts <em>after</em> the theoretical product calculation (reducing recovered product below <InlineMath math={String.raw`m_{\text{theo}}`} />).
          </p>
        </div>
      </section>

      <LimitingReagentLab />

      <SolvedExampleCard
        title="Limiting Reagent & Excess Calculation: 3 mol H₂ + 2 mol O₂ → H₂O"
        principle="Divide each reactant's initial moles by its balanced coefficient to find ξ_max; never pick the limiting reagent merely by comparing initial mole or gram magnitudes."
        problem="When $3.0\,\mathrm{mol}$ of $\mathrm{H_2}$ and $2.0\,\mathrm{mol}$ of $\mathrm{O_2}$ react completely via $\mathrm{2\,H_2(g) + O_2(g) \longrightarrow 2\,H_2O(l)}$, identify the limiting reagent, moles of $\mathrm{H_2O}$ produced, and excess reagent left."
        steps={[
          {
            label: 'Compute mole-to-coefficient ratios n₀/ν',
            content: String.raw`For $\mathrm{H_2}$: $\frac{3.0}{2} = 1.50\,\mathrm{mol}$. For $\mathrm{O_2}$: $\frac{2.0}{1} = 2.00\,\mathrm{mol}$.`,
          },
          {
            label: 'Identify LR from minimum ratio (ξ_max = 1.50 mol)',
            content: String.raw`Since $1.50 < 2.00$, $\mathrm{H_2}$ is the limiting reagent and $\xi_{\max} = 1.50\,\mathrm{mol}$.`,
          },
          {
            label: 'Compute H₂O formed and leftover O₂',
            content: String.raw`$n(\mathrm{H_2O}) = 2 \times 1.50 = 3.00\,\mathrm{mol}$ ($54.0\,\mathrm{g}$). Consumed $\mathrm{O_2} = 1 \times 1.50 = 1.50\,\mathrm{mol}$, leaving $n_{\text{rem}}(\mathrm{O_2}) = 2.00 - 1.50 = 0.50\,\mathrm{mol}$ ($16.0\,\mathrm{g}$).`,
          },
        ]}
        answer={String.raw`Limiting reagent: $\boxed{\mathrm{H_2}}$; product formed: $\boxed{3.00\,\mathrm{mol}\;\mathrm{H_2O}}$; leftover excess: $\boxed{0.50\,\mathrm{mol}\;\mathrm{O_2}}$.`}
        insight="Notice that H₂ started with MORE moles (3.0 > 2.0) yet was still limiting because each reaction step consumes H₂ twice as fast as O₂!"
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Declaring whichever reactant has the smaller starting mass (or smaller starting moles) to be limiting without dividing by <InlineMath math={String.raw`\nu_i M_i`} /> or <InlineMath math={String.raw`\nu_i`} />.</li>
          <li>Adding reactant amounts together to compute product (<InlineMath math={String.raw`\mathrm{6\,g\;H_2 + 32\,g\;O_2 \ne 38\,g\;H_2O}`} /> — mass is conserved by leaving excess unreacted!).</li>
          <li>Applying percentage yield to the leftover excess reagent instead of only to product generated up to <InlineMath math={String.raw`\xi_{\max}`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="You have completed all 12 core modules of Some Basic Concepts of Chemistry: from particulate matter and chemical laws through Dalton, relative masses, Avogadro's mole bridge, empirical/molecular formulae, balanced equations, stoichiometry, limiting reagents, and reaction yield."
      />
    </div>
  );
};
