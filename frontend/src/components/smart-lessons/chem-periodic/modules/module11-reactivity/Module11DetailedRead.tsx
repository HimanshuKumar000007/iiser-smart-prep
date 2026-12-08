import React from 'react';
import { Clock, FlaskConical, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ChemicalReactivityOxidesLab } from './ChemicalReactivityOxidesLab';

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
            <FlaskConical className="w-3.5 h-3.5" />
            Module 11 • Metallic Character &amp; Reactivity
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Periodic Variation in Chemical Behaviour — Metallic Character, Reactivity and Oxides
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Atomic size, ionization enthalpy, and electronegativity together shape macro-chemical character: whether an element conducts as an electropositive metal or acts as an electronegative nonmetal, and whether its oxides behave as bases or acids.
        </p>
      </div>

      {/* Section 01: Metallic/Nonmetallic & Reactivity Drivers */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Metallic/Nonmetallic Trends &amp; Group-Specific Chemical Reactivity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">Metallic (electropositive) character</strong>—reflecting tendency toward electron donation, cation formation, and metallic bonding—generally <strong className="text-white">decreases across a period</strong> (rising <InlineMath math={String.raw`Z_{\mathrm{eff}}, \Delta_i H_1, \chi`} />) and <strong className="text-white">increases down a main group</strong> (larger radius and weaker valence electron binding). Conversely, <strong className="text-white">nonmetallic (electronegative) character</strong> increases left to right and decreases down main groups.
          </p>
          <p>
            Notice why <strong className="text-white">chemical reactivity cannot be reduced to a single monotonic law across a period</strong>: reactivity reaches extremes at both sides (active reducing alkali metals at left; strong oxidizing halogens at right) via completely opposite mechanisms, hitting a minimum in noble gases! Even down families, opposite mechanisms govern direction:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Alkali metals with water (<InlineMath math={String.raw`\mathrm{Li &lt; Na &lt; K &lt; Rb &lt; Cs}`} />):</strong> vigour rises down Group 1 as lower <InlineMath math={String.raw`\Delta_i H_1`} /> and faster/easier electron loss combine with overall reaction energetics and kinetics.</li>
            <li><strong className="text-white">Halogens as aqueous oxidizing agents (<InlineMath math={String.raw`\boxed{\mathrm{F_2 &gt; Cl_2 &gt; Br_2 &gt; I_2}}`} />):</strong> even though Cl has a slightly more negative <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H_1`} />, <InlineMath math={String.raw`\mathrm{F_2}`} /> is far stronger because weak <InlineMath math={String.raw`\mathrm{F–F}`} /> bond dissociation and massive <InlineMath math={String.raw`\mathrm{F^-(aq)}`} /> hydration enthalpy dominate!</li>
          </ul>
        </div>
      </section>

      {/* Section 02: Oxides Across Period 3 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Acid–Base Nature of Oxides &amp; Oxidation-State Dependence
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            As element electronegativity increases across Period 3, normal highest-oxidation-state oxides shift cleanly from ionic basic lattices through amphoteric solids to covalent acidic oxides:
          </p>
          <BlockMath math={String.raw`\underbrace{\mathrm{Na_2O,\; MgO}}_{\text{Basic}} \;\longrightarrow\; \underbrace{\mathrm{Al_2O_3}}_{\text{Amphoteric}} \;\longrightarrow\; \underbrace{\mathrm{SiO_2,\; P_4O_{10},\; SO_3,\; Cl_2O_7}}_{\text{Acidic}}.`} />
          <p>
            <strong className="text-white">Amphoteric oxides</strong> such as <InlineMath math={String.raw`\mathrm{Al_2O_3, ZnO, BeO}`} /> react with both acids and strong alkalis, whereas low-state oxides like <InlineMath math={String.raw`\mathrm{CO, N_2O, NO}`} /> are neutral. For any single element forming multiple oxides (<InlineMath math={String.raw`\mathrm{MnO \to MnO_2 \to Mn_2O_7}`} />), higher oxidation states generally shift oxide character toward more acidic!
          </p>
        </div>
      </section>

      <ChemicalReactivityOxidesLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Claiming <InlineMath math={String.raw`\mathrm{Cl_2}`} /> is a stronger oxidizing agent than <InlineMath math={String.raw`\mathrm{F_2}`} /> merely because <InlineMath math={String.raw`\Delta_{\mathrm{eg}}H_1(\mathrm{Cl}) &lt; \Delta_{\mathrm{eg}}H_1(\mathrm{F})`} />.</li>
          <li>Assuming every metal oxide is strictly basic (<InlineMath math={String.raw`\mathrm{Al_2O_3, ZnO, BeO}`} /> are amphoteric, and high-state transition oxides like <InlineMath math={String.raw`\mathrm{CrO_3, Mn_2O_7}`} /> are acidic!).</li>
          <li>Claiming chemical reactivity increases uniformly left-to-right across a period.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Metallic character and basic oxide tendency fall across periods while nonmetallic character and oxide acidity climb—yet total reaction thermodynamics, not a single gas-phase parameter, dictates reactivity."
      />
    </div>
  );
};
