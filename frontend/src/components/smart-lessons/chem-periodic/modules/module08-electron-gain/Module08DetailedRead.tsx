import React from 'react';
import { Clock, PlusCircle, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ElectronGainEnthalpyLab } from './ElectronGainEnthalpyLab';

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
            <PlusCircle className="w-3.5 h-3.5" />
            Module 08 • Electron Gain Enthalpy
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Electron Gain Enthalpy — Energy Balance &amp; Compactness Anomalies
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Whereas ionization always costs energy, attaching an electron to an isolated gaseous atom can either release energy (<InlineMath math={String.raw`\Delta_{\mathrm{eg}}H &lt; 0`} />) or absorb energy (<InlineMath math={String.raw`\Delta_{\mathrm{eg}}H &gt; 0`} />)—and keeping sign conventions clear is vital for IISER IAT.
        </p>
      </div>

      {/* Section 01: Definition & Sign Conventions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Electron Gain Enthalpy (<InlineMath math={String.raw`\Delta_{\mathrm{eg}}H`} />) vs. Electron Affinity Signs
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The <strong className="text-white">electron gain enthalpy (<InlineMath math={String.raw`\Delta_{\mathrm{eg}}H`} />)</strong> is the molar enthalpy change when an electron attaches to an isolated gaseous atom (<InlineMath math={String.raw`\mathrm{X(g) + e^- \longrightarrow X^-(g)}`} />). Under standard IUPAC thermodynamics, energy release gives a <strong className="text-white">negative enthalpy</strong> (<InlineMath math={String.raw`\Delta_{\mathrm{eg}}H &lt; 0`} />, e.g. <InlineMath math={String.raw`-349\,\mathrm{kJ\,mol^{-1}}`} /> for Cl), whereas endothermic addition gives a <strong className="text-white">positive enthalpy</strong> (<InlineMath math={String.raw`\Delta_{\mathrm{eg}}H &gt; 0`} />, e.g. Be <InlineMath math="+66" />, N <InlineMath math="+31" />, Ne <InlineMath math={String.raw`+116\,\mathrm{kJ\,mol^{-1}}`} />).
          </p>
          <p>
            Be vigilant with terminology: many spectroscopy books define <strong className="text-white">electron affinity (EA)</strong> as energy <em>released</em> (<InlineMath math={String.raw`\mathrm{EA} \approx -\Delta_{\mathrm{eg}}H`} />), making halogen EA values <em>positive</em>! Never swap numerical signs silently—always check which sign convention is stated.
          </p>
        </div>
      </section>

      {/* Section 02: Trends, Cl/F, S/O, Group Barriers & Second Addition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Halogen/Chalcogen Anomalies (<InlineMath math={String.raw`\mathrm{Cl &lt; F,\; S &lt; O}`} />), Group 2/15/18 &amp; <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H_2`} />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Across a period, increasing <InlineMath math={String.raw`Z_{\mathrm{eff}}`} /> generally makes <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H`} /> more negative toward Group 17 halogens—interrupted at Group 2 (filled <InlineMath math="ns^2" /> forces entry into higher-energy <InlineMath math="np" />), Group 15 (half-filled <InlineMath math="np^3" /> resists spin pairing), and Group 18 noble gases (closed valence shell forces entry into an entirely new <InlineMath math="(n+1)s" /> shell, giving large positive <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H`} />).
          </p>
          <p>
            Down Groups 16 and 17, one would expect Period 2 (<InlineMath math={String.raw`\mathrm{F, O}`} />) to show the most exothermic attachment—yet verified thermodynamics proves the exact reverse between Periods 2 and 3:
          </p>
          <BlockMath math={String.raw`\boxed{\Delta_{\mathrm{eg}}H_1(\mathrm{Cl}) = -349 < \Delta_{\mathrm{eg}}H_1(\mathrm{F}) = -328\,\mathrm{kJ\,mol^{-1}}}, \qquad \boxed{\Delta_{\mathrm{eg}}H_1(\mathrm{S}) = -200 < \Delta_{\mathrm{eg}}H_1(\mathrm{O}) = -141\,\mathrm{kJ\,mol^{-1}}}.`} />
          <p>
            <strong className="text-white">Why?</strong> Because <InlineMath math={String.raw`\mathrm{F}`} /> and <InlineMath math={String.raw`\mathrm{O}`} /> house their valence electrons inside a tiny, compact <InlineMath math="n=2" /> (<InlineMath math="2p" />) subshell, squeezing an extra electron into that crowded space triggers intense inter-electronic repulsion. Chlorine and sulfur place the incoming electron in a roomier <InlineMath math="n=3" /> (<InlineMath math="3p" />) orbital where repulsion eases.
          </p>
          <p>
            Finally, adding a <em>second</em> electron onto an already negative gaseous ion (<InlineMath math={String.raw`\mathrm{O^-(g) + e^- \to O^{2-}(g)}`} />) faces strong electrostatic repulsion, making <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H_2`} /> strongly endothermic (<InlineMath math={String.raw`+\text{ve}`} />)—showing that <InlineMath math={String.raw`\mathrm{O^{2-}}`} /> salts stabilize via solid-state lattice enthalpy rather than free gas-phase attachment!
          </p>
        </div>
      </section>

      <ElectronGainEnthalpyLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Saying “<InlineMath math="-328 &gt; -349" />” without stating whether you mean algebraic order vs magnitude of exothermic heat released—always state <em>more negative <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H`} /></em> cleanly (<InlineMath math={String.raw`\mathrm{Cl}`} /> &lt; <InlineMath math={String.raw`\mathrm{F}`} />).</li>
          <li>Confusing Chlorine’s more negative <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H`} /> with electronegativity (where Fluorine remains highest on the Pauling scale!).</li>
          <li>Assuming gas-phase <InlineMath math={String.raw`\mathrm{O(g) + 2e^- \to O^{2-}(g)}`} /> is exothermic overall (it is endothermic in the gas phase!).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Signed Δ_egH captures gas-phase electron attachment; 2p compactness makes Cl more exothermic than F (and S more than O), while closed/half-filled shells and X⁻ repulsion turn attachment endothermic."
      />
    </div>
  );
};
