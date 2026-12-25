import React from 'react';
import { Clock, FileCode2, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { EmpiricalMolecularStudioLab } from './EmpiricalMolecularStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <FileCode2 className="w-3.5 h-3.5" />
            Module 09 • Empirical &amp; Molecular Formulae
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Empirical vs. Molecular Formulae — From Mass Percentages to True Molecules
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Elemental percentage analysis reveals only the simplest integer ratio of atoms in a compound. Combining that empirical ratio with experimental molar mass reconstructs the true molecular formula.
        </p>
      </div>

      {/* Section 01: Definitions & Empirical Derivation Algorithm */}
      <section id="chem-mod09-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Empirical Formula Algorithm &amp; Fractional Ratio Scaling
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The <strong className="text-white">empirical formula (EF)</strong> gives the simplest positive whole-number ratio of atoms present, whereas the <strong className="text-white">molecular formula (MF)</strong> gives the exact atom counts inside one discrete molecule. Completely different molecules can share an empirical formula (e.g., formaldehyde <InlineMath math={String.raw`\mathrm{CH_2O}`} />, acetic acid <InlineMath math={String.raw`\mathrm{C_2H_4O_2}`} />, and glucose <InlineMath math={String.raw`\mathrm{C_6H_{12}O_6}`} /> all have empirical formula <InlineMath math={String.raw`\mathrm{CH_2O}`} />).
          </p>
          <p>
            To recover the empirical formula from experimental percentages or masses <InlineMath math="m_i" />: (1) divide by atomic molar mass <InlineMath math="n_i = m_i / M_i" />, (2) normalize by <InlineMath math={String.raw`n_{\min} = \min_i n_i`} /> to form <InlineMath math={String.raw`r_i = n_i / n_{\min}`} />, and (3) if any <InlineMath math="r_i" /> is fractional (<InlineMath math={String.raw`\approx x + 0.5 \implies \times 2`} />, <InlineMath math={String.raw`\approx x + 0.33 \text{ or } 0.67 \implies \times 3`} />, <InlineMath math={String.raw`\approx x + 0.25 \text{ or } 0.75 \implies \times 4`} />), multiply <strong className="text-white">all</strong> ratios uniformly instead of prematurely rounding <InlineMath math={String.raw`1.5 \to 2`} />!
          </p>
        </div>
      </section>

      {/* Section 02: Molecular Multiplier k & Combustion Analysis */}
      <section id="chem-mod09-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Molecular Multiplier k &amp; Combustion Analysis Link
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Because every subscript in the molecular formula is an integer multiple <InlineMath math={String.raw`k \in \mathbb{Z}^+`} /> of the empirical subscripts, molar mass scales by the same integer:
          </p>
          <BlockMath math={String.raw`\boxed{\mathrm{MF} = (\mathrm{EF})_k}, \qquad \boxed{k = \frac{M_{\text{molecular}}}{M_{\text{empirical}}} \in \{1, 2, 3, \dots\}}.`} />
          <p>
            In <strong className="text-white">organic combustion analysis</strong> of an unknown <InlineMath math={String.raw`\mathrm{C}_x\mathrm{H}_y\mathrm{O}_z`} /> sample of mass <InlineMath math={String.raw`m_{\text{sample}}`} />, all carbon is trapped as <InlineMath math={String.raw`\mathrm{CO_2}`} /> and all hydrogen as <InlineMath math={String.raw`\mathrm{H_2O}`} />, while oxygen is obtained by conservation of mass (<InlineMath math={String.raw`m_{\mathrm{O}} = m_{\text{sample}} - m_{\mathrm{C}} - m_{\mathrm{H}}`} /> — never from the <InlineMath math={String.raw`\mathrm{CO_2/H_2O}`} /> oxygen alone, since excess <InlineMath math={String.raw`\mathrm{O_2}`} /> was supplied externally!):
          </p>
          <BlockMath math={String.raw`m_{\mathrm{C}} = \frac{12}{44}\,m_{\mathrm{CO_2}}, \qquad m_{\mathrm{H}} = \frac{2}{18}\,m_{\mathrm{H_2O}}, \qquad m_{\mathrm{O}} = m_{\text{sample}} - m_{\mathrm{C}} - m_{\mathrm{H}}.`} />
        </div>
      </section>

      <EmpiricalMolecularStudioLab />

      <SolvedExampleCard
        title="Determining Empirical and Molecular Formula of Glucose from Composition"
        principle="Convert mass percentages (in a 100 g basis) to moles, divide by the smallest mole value, then scale the empirical mass to the experimental molar mass via k = M_M / M_E."
        problem="An organic compound contains $40.00\%\,\mathrm{C}$, $6.67\%\,\mathrm{H}$, and $53.33\%\,\mathrm{O}$ by mass, with molar mass $180\,\mathrm{g\,mol^{-1}}$. Determine its empirical and molecular formulae."
        steps={[
          {
            label: 'Assume 100 g sample and convert mass to moles',
            content: String.raw`$n_{\mathrm{C}} = \frac{40.00}{12} = 3.333\,\mathrm{mol},\quad n_{\mathrm{H}} = \frac{6.67}{1} = 6.67\,\mathrm{mol},\quad n_{\mathrm{O}} = \frac{53.33}{16} = 3.333\,\mathrm{mol}$.`,
          },
          {
            label: 'Divide by smallest mole count (3.333) to obtain EF',
            content: String.raw`$\mathrm{C}: \frac{3.333}{3.333} = 1,\quad \mathrm{H}: \frac{6.67}{3.333} \approx 2,\quad \mathrm{O}: \frac{3.333}{3.333} = 1 \implies \mathrm{EF} = \mathrm{CH_2O}$, with $M_E = 12 + 2(1) + 16 = 30\,\mathrm{g\,mol^{-1}}$.`,
          },
          {
            label: 'Compute integer multiplier k and molecular formula',
            content: String.raw`$k = \frac{M_M}{M_E} = \frac{180}{30} = 6 \implies \mathrm{MF} = (\mathrm{CH_2O})_6 = \mathrm{C_6H_{12}O_6}$.`,
          },
        ]}
        answer={String.raw`Empirical formula $\boxed{\mathrm{CH_2O}}$; molecular formula $\boxed{\mathrm{C_6H_{12}O_6}}$.`}
        insight="Percentage data alone cannot distinguish CH₂O, C₂H₄O₂, and C₆H₁₂O₆—all three give the exact same 40% C, 6.67% H, 53.33% O reading."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Rounding ratios like <InlineMath math="1 : 1.5" /> directly to <InlineMath math="1 : 2" /> instead of multiplying both subscripts by <InlineMath math="2" /> to get <InlineMath math="2 : 3" /> (<InlineMath math={String.raw`\mathrm{Fe_2O_3}`} />!).</li>
          <li>Confusing mass ratios with mole ratios — never divide raw mass percentages by the smallest percentage; always divide by atomic masses first.</li>
          <li>Taking oxygen directly from <InlineMath math={String.raw`\mathrm{CO_2}`} /> and <InlineMath math={String.raw`\mathrm{H_2O}`} /> in combustion analysis instead of subtracting <InlineMath math={String.raw`m_{\mathrm{C}} + m_{\mathrm{H}}`} /> from <InlineMath math={String.raw`m_{\text{sample}}`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Empirical formulae capture simplest atom-mole ratios; multiplying by k = M_M / M_E restores the true discrete molecule."
      />
    </div>
  );
};
