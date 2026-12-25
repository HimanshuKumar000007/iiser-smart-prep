import React from 'react';
import { Clock, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { StoichiometryReactionLab } from './StoichiometryReactionLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module11DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Layers className="w-3.5 h-3.5" />
            Module 11 • Stoichiometric Calculations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Stoichiometry — Reaction Extent ξ, Mole Bridges and Percentage Purity
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Balanced coefficients specify molar proportions, never direct gram ratios. Converting into moles, scaling through the single extent of reaction <InlineMath math={String.raw`\xi`} />, and converting back to desired units unlocks every stoichiometric problem.
        </p>
      </div>

      {/* Section 01: Reaction Extent & Mole-Ratio Bridge */}
      <section id="chem-mod11-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Balanced Mole Ratios &amp; Extent of Reaction ξ
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For any balanced reaction <InlineMath math={String.raw`\nu_A A + \nu_B B \longrightarrow \nu_C C + \nu_D D`} />, every mole change is governed by one universal parameter called the <strong className="text-white">extent of reaction <InlineMath math={String.raw`\xi`} /></strong> (in moles):
          </p>
          <BlockMath math={String.raw`\boxed{\xi = \frac{-\Delta n_A}{\nu_A} = \frac{-\Delta n_B}{\nu_B} = \frac{+\Delta n_C}{\nu_C} = \frac{+\Delta n_D}{\nu_D}} \implies \Delta n_{\text{target}} = \xi \cdot \nu_{\text{target}} = n_{\text{ref}}\cdot\frac{\nu_{\text{target}}}{\nu_{\text{ref}}}.`} />
          <p>
            That three-step bridge — <strong className="text-white">Given Mass/Volume/Count <InlineMath math={String.raw`\to`} /> Moles (<InlineMath math={String.raw`n_{\text{ref}}`} />) <InlineMath math={String.raw`\to`} /> Mole Ratio (<InlineMath math={String.raw`\nu_{\text{target}}/\nu_{\text{ref}}`} />) <InlineMath math={String.raw`\to`} /> Target Mass/Volume/Count</strong> — handles every mass–mass, mass–molecule, and mass–volume problem uniformly.
          </p>
        </div>
      </section>

      {/* Section 02: Gaseous Volume Ratios & Percentage Purity */}
      <section id="chem-mod11-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Constant-(T, P) Gas Volumes &amp; Impure Samples (% Purity)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            At constant temperature and pressure, <InlineMath math="V_i = n_i V_m" />, so ideal gas volumes follow the exact same stoichiometric ratio as moles (<InlineMath math={String.raw`V_i/\nu_i`} /> is invariant for gaseous species only — never use volume ratios for liquids or solids). Furthermore, laboratory ores and reagents contain inert gangue: only the pure reactive mass drives stoichiometry:
          </p>
          <BlockMath math={String.raw`\boxed{m_{\text{pure}} = \left(\frac{\%\,\text{purity}}{100}\right) m_{\text{sample}}}, \qquad \%\text{purity} = \frac{m_{\text{pure, stoichiometric}}}{m_{\text{sample, weighed}}}\times 100\%.`} />
        </div>
      </section>

      <StoichiometryReactionLab />

      <SolvedExampleCard
        title="Mass–Mass Combustion of Methane (16 g CH₄ → CO₂ & H₂O)"
        principle="Convert reactant mass to moles using M(CH₄) = 16 g/mol, transfer via balanced coefficients (1 : 1 for CO₂, 1 : 2 for H₂O), then multiply by product molar masses."
        problem="Complete combustion of $16.0\,\mathrm{g}$ of methane ($\mathrm{CH_4}$) follows $\mathrm{CH_4(g) + 2\,O_2(g) \longrightarrow CO_2(g) + 2\,H_2O(l)}$. Calculate the mass of $\mathrm{CO_2}$ produced and the mass of $\mathrm{H_2O}$ formed."
        steps={[
          {
            label: 'Find moles of CH₄ and reaction extent ξ',
            content: String.raw`$M(\mathrm{CH_4}) = 12 + 4(1) = 16\,\mathrm{g\,mol^{-1}} \implies \xi = n(\mathrm{CH_4}) = \frac{16.0}{16} = 1.00\,\mathrm{mol}$.`,
          },
          {
            label: 'Compute moles and mass of CO₂ (1 : 1 ratio)',
            content: String.raw`$n(\mathrm{CO_2}) = 1 \times 1.00 = 1.00\,\mathrm{mol} \implies m(\mathrm{CO_2}) = 1.00 \times 44 = 44.0\,\mathrm{g}$.`,
          },
          {
            label: 'Verify mass balance with O₂ consumed (64 g) and H₂O formed (36 g)',
            content: String.raw`$n(\mathrm{H_2O}) = 2.00\,\mathrm{mol} \implies m(\mathrm{H_2O}) = 2.00 \times 18 = 36.0\,\mathrm{g}$. Reactants: $16+64 = 80\,\mathrm{g}$; products: $44+36 = 80\,\mathrm{g}$.`,
          },
        ]}
        answer={String.raw`$\boxed{44.0\,\mathrm{g}\;\mathrm{CO_2}}$ and $\boxed{36.0\,\mathrm{g}\;\mathrm{H_2O}}$ formed.`}
        insight="Total reactant mass (80 g) equals total product mass (80 g) even though total moles happen to stay constant here—mass conservation always holds regardless of whether moles change."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Applying balanced coefficients directly to masses (e.g. claiming <InlineMath math={String.raw`1\,\mathrm{g}\;\mathrm{CH_4}`} /> gives <InlineMath math={String.raw`1\,\mathrm{g}\;\mathrm{CO_2}`} /> instead of converting via moles).</li>
          <li>Applying the <InlineMath math={String.raw`\%\text{ purity}`} /> factor to the <em>inert impurity mass</em> or dividing by purity in the wrong direction when computing expected product.</li>
          <li>Assuming total moles or total gas volume is always conserved across a reaction arrow (<InlineMath math={String.raw`\mathrm{N_2 + 3H_2 \to 2NH_3}`} /> reduces <InlineMath math={String.raw`4\,\mathrm{mol} \to 2\,\mathrm{mol}`} />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Extent of reaction ξ = Δn_i/ν_i links every reactant and product linearly in moles; total mass stays conserved while % purity scales only the reactive fraction."
      />
    </div>
  );
};
