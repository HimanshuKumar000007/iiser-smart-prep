import React from 'react';
import { Clock, Scale, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { MoleConversionStudioLab } from './MoleConversionStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module07DetailedRead: React.FC<ModuleProps> = ({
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
            Module 07 • Molar Mass &amp; Mole Conversions
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Bridging Grams, Moles, Particles and Gas Volumes
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Laboratory balances measure mass in grams, while balanced equations speak in moles and microscopic kinetics deals with individual particles. Molar mass <InlineMath math="M" /> and molar volume <InlineMath math="V_m" /> form the quantitative bridge among all four representations.
        </p>
      </div>

      {/* Section 01: Molar Mass & Master Mole Hub */}
      <section id="chem-mod07-sec-01" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Molar Mass Identity &amp; Single-Particle Mass
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The <strong className="text-white">molar mass <InlineMath math="M" /></strong> of a substance is the mass of one mole of specified elementary entities, expressed in <InlineMath math={String.raw`\mathrm{g\,mol^{-1}}`} /> (or SI <InlineMath math={String.raw`\mathrm{kg\,mol^{-1}}`} />). Because <InlineMath math={String.raw`1\,\mathrm{u} \times N_A = 1\,\mathrm{g\,mol^{-1}}`} /> to chemical precision, a species whose molecular or formula-unit mass is <InlineMath math={String.raw`X\,\mathrm{u}`} /> automatically has molar mass <InlineMath math={String.raw`X\,\mathrm{g\,mol^{-1}}`} />:
          </p>
          <BlockMath math={String.raw`\boxed{n = \frac{m}{M} = \frac{N}{N_A}}, \qquad \text{Mass of a single entity: } \boxed{m_{\text{entity}} = \frac{M}{N_A}}.`} />
          <p>
            Every macroscopic–microscopic conversion passes cleanly through the central <strong className="text-white">mole hub <InlineMath math="n" /></strong>: mass <InlineMath math={String.raw`m \xrightarrow{\div M} n \xrightarrow{\times N_A} N`} /> (entities), and then <InlineMath math={String.raw`N_{\text{atoms}} = \nu_{\text{atoms}} \cdot N`} /> for constituent atoms inside molecules or formula units. Attempting to jump directly from grams of one compound to atoms without passing through <InlineMath math="n" /> is the primary source of unit errors.
          </p>
        </div>
      </section>

      {/* Section 02: Gaseous Molar Volume & STP Conditions */}
      <section id="chem-mod07-sec-02" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Ideal-Gas Molar Volume &amp; STP Conventions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For any gas behaving ideally at absolute temperature <InlineMath math="T" /> and pressure <InlineMath math="P" />, the ideal-gas law fixes the volume per mole independently of gas identity:
          </p>
          <BlockMath math={String.raw`\boxed{n = \frac{V}{V_m(T,P)}}, \qquad V_m = \frac{RT}{P} = \begin{cases} 22.414\,\mathrm{L\,mol^{-1}} & (273.15\,\mathrm{K},\; 1\,\mathrm{atm} = 101.325\,\mathrm{kPa}) \\ 22.711\,\mathrm{L\,mol^{-1}} & (273.15\,\mathrm{K},\; 1\,\mathrm{bar} = 100\,\mathrm{kPa},\text{ IUPAC STP}) \end{cases}`} />
          <p>
            Pay strict attention to whether a problem specifies classical <InlineMath math={String.raw`1\,\mathrm{atm}`} /> (<InlineMath math={String.raw`22.4\,\mathrm{L}`} />) or modern IUPAC <InlineMath math={String.raw`1\,\mathrm{bar}`} /> (<InlineMath math={String.raw`22.7\,\mathrm{L}`} />) standard conditions — and remember that <InlineMath math="V_m" /> <strong className="text-white">never applies to liquids or solids</strong> (such as liquid <InlineMath math={String.raw`\mathrm{H_2O}`} /> at <InlineMath math={String.raw`298\,\mathrm{K}`} />, whose molar volume is only <InlineMath math={String.raw`18\,\mathrm{mL}`} />!).
          </p>
        </div>
      </section>

      <MoleConversionStudioLab />

      <SolvedExampleCard
        title="Full Mass–Mole–Molecule–Atom Pipeline for 9 g of Water"
        principle="Route every conversion through $n = m/M$ first, then scale by $N_A$ for molecules and by atomicity ($3$ atoms per $\mathrm{H_2O}$ molecule) for total atoms."
        problem="For a $9.0\,\mathrm{g}$ sample of pure water ($\mathrm{H_2O}$, $M = 18\,\mathrm{g\,mol^{-1}}$), calculate: (a) moles of $\mathrm{H_2O}$, (b) number of $\mathrm{H_2O}$ molecules, and (c) total number of atoms present."
        steps={[
          {
            label: 'Convert mass to moles via molar mass',
            content: String.raw`$n(\mathrm{H_2O}) = \frac{m}{M} = \frac{9.0\,\mathrm{g}}{18\,\mathrm{g\,mol^{-1}}} = 0.50\,\mathrm{mol}$.`,
          },
          {
            label: 'Convert moles to molecules',
            content: String.raw`$N(\mathrm{H_2O}) = n \cdot N_A = 0.50 \times 6.022 \times 10^{23} = 3.011 \times 10^{23}\,\text{molecules}$.`,
          },
          {
            label: 'Scale by atomicity (2 H + 1 O = 3 atoms/molecule)',
            content: String.raw`$N_{\text{atoms}} = 3 \times N(\mathrm{H_2O}) = 3 \times 3.011 \times 10^{23} = 9.033 \times 10^{23}\,\text{atoms}$ (or $1.50\,\mathrm{mol}$ of atoms total).`,
          },
        ]}
        answer={String.raw`$\boxed{0.50\,\mathrm{mol}\;\mathrm{H_2O},\; 3.011 \times 10^{23}\text{ molecules},\; 9.033 \times 10^{23}\text{ atoms}}$`}
        insight="Notice that gas molar volume ($22.4\,\mathrm{L\,mol^{-1}}$) does NOT equal $11.2\,\mathrm{L}$ here unless water is explicitly in the vapor phase at $1\,\mathrm{atm}, 273\,\mathrm{K}$."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Applying the gas molar volume (<InlineMath math={String.raw`22.4\,\mathrm{L\,mol^{-1}}`} />) to a condensed solid or liquid sample at <InlineMath math={String.raw`273\,\mathrm{K}`} />.</li>
          <li>Multiplying instead of dividing by molar mass when converting grams to moles (<InlineMath math="n = m/M" />, check units: <InlineMath math={String.raw`\mathrm{g} / (\mathrm{g\,mol^{-1}}) = \mathrm{mol}`} />).</li>
          <li>Confusing the molar mass of diatomic gases (<InlineMath math={String.raw`M(\mathrm{O_2}) = 32\,\mathrm{g\,mol^{-1}}`} />) with atomic mass (<InlineMath math={String.raw`M(\mathrm{O}) = 16\,\mathrm{g\,mol^{-1}}`} />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="All macroscopic measurements—mass m, particle count N, and ideal-gas volume V—converge onto the single intensive anchor n = m/M = N/N_A = V/V_m."
      />
    </div>
  );
};
