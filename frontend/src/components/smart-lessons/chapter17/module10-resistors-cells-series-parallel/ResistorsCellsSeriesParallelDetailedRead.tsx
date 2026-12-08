import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { CircuitBuilderLab } from './CircuitBuilderLab';
import {
  Compass,
  ArrowRight,
  Activity,
  Layers,
  Sparkles,
  Zap,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  RefreshCw,
  Cpu
} from 'lucide-react';

export const ResistorsCellsSeriesParallelDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 10 • Network Combinatorics
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 20 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Resistors & Cells in Series and Parallel
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Complete algebraic foundations of series-parallel networks: voltage and current dividers, reversed series cells <InlineMath math="\mathcal{E}_{\text{eq}} = (n - 2)\mathcal{E}" />, and rigorous derivation of unequal parallel cells via Millman’s theorem.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Series & Parallel Resistors
            </span>
            <span className="flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4 text-amber-400" />
              Unequal Parallel Cells
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Mixed Grouping Optimization
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — PHYSICAL INTUITION                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Topological Constraints: Continuity vs Alternative Pathways
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Series Coupling (Single Trajectory)
            </span>
            <p>
              By charge continuity, every Coulomb that traverses the first element must traverse each subsequent element in sequence (<InlineMath math="I_1 = I_2 = I" />). The total potential drop is the sum of individual drops: <InlineMath math="\Delta V = \sum \Delta V_i" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              Parallel Coupling (Shared Nodes)
            </span>
            <p>
              All elements are bound between the same pair of equipotential nodes (<InlineMath math="V_1 = V_2 = V" />). By Kirchhoff’s junction rule, total current branches into parallel streams: <InlineMath math="I = \sum I_i" />.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — DERIVATION: RESISTOR EQUIVALENTS & DIVIDERS           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Resistor Networks & Fast Divider Rules
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Equivalent Resistance & Voltage/Current Division
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Series Network & Voltage Divider
            </span>
            <BlockMath math="R_{\text{eq}} = R_1 + R_2 + \dots + R_n = \sum_{i=1}^n R_i" />
            <p className="text-xs text-slate-400">
              For two series resistors, the voltage drop across <InlineMath math="R_1" /> is directly proportional to its resistance:
            </p>
            <BlockMath math="V_1 = V_{\text{total}} \left( \frac{R_1}{R_1 + R_2} \right)" />
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-1">
              Parallel Network & Current Divider
            </span>
            <BlockMath math="\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n} \implies R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2} \quad (\text{for two resistors})" />
            <p className="text-xs text-slate-400">
              For two parallel resistors, the current entering <InlineMath math="R_1" /> is proportional to the <strong className="text-white">opposite resistance</strong>:
            </p>
            <BlockMath math="I_1 = I_{\text{total}} \left( \frac{R_2}{R_1 + R_2} \right)" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — SERIES COMBINATION OF CELLS                            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Series Combination of Cells & Reversed Cell Traps
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Series Aiding vs Series Opposing Polarities
        </h3>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-amber-400 mb-1">Aiding Polarities:</h4>
            <p>
              When cells are connected with alternating signs (<InlineMath math="+ - + - \dots" />):
            </p>
            <BlockMath math="\mathcal{E}_{\text{eq}} = \sum_{i=1}^n \mathcal{E}_i, \qquad r_{\text{eq}} = \sum_{i=1}^n r_i" />
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/20 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-rose-400 mb-1">The Reversed Cell Examination Trap:</h4>
            <p>
              Consider <InlineMath math="n" /> identical cells, each of EMF <InlineMath math="\mathcal{E}" /> and internal resistance <InlineMath math="r" />. If <strong className="text-white">one cell is accidentally connected in reverse polarity</strong>:
            </p>
            <ul className="list-disc list-inside space-y-1 mt-1 text-slate-400">
              <li>The reversed cell opposes one of the forward cells, neutralizing both!</li>
              <li>Effective forward cells: <InlineMath math="(n - 1) - 1 = n - 2" />. Hence:</li>
            </ul>
            <BlockMath math="\mathcal{E}_{\text{eq}} = (n - 2)\mathcal{E}" />
            <p className="text-amber-300 font-semibold mt-1">
              However, internal resistances do not cancel! Resistance is an isotropic scalar:
            </p>
            <BlockMath math="r_{\text{eq}} = n \cdot r \quad (\text{Strictly unchanged!})" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — PARALLEL CELLS WITH UNEQUAL EMFS                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Mathematical Derivation: Parallel Unequal Cells
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Full Derivation of Millman’s Equivalent Cell Formulation
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Consider two non-identical cells <InlineMath math="(\mathcal{E}_1, r_1)" /> and <InlineMath math="(\mathcal{E}_2, r_2)" /> connected in parallel across common output terminals <InlineMath math="A" /> and <InlineMath math="B" />. Let <InlineMath math="V = V_A - V_B" /> be the terminal potential difference across both branches.
          </p>

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Step 1: Express branch currents in terms of terminal voltage
          </p>
          <BlockMath math="V = \mathcal{E}_1 - I_1 r_1 \implies I_1 = \frac{\mathcal{E}_1 - V}{r_1}" />
          <BlockMath math="V = \mathcal{E}_2 - I_2 r_2 \implies I_2 = \frac{\mathcal{E}_2 - V}{r_2}" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Step 2: Apply Kirchhoff’s junction rule at terminal node
          </p>
          <BlockMath math="I = I_1 + I_2 = \frac{\mathcal{E}_1 - V}{r_1} + \frac{\mathcal{E}_2 - V}{r_2} = \left(\frac{\mathcal{E}_1}{r_1} + \frac{\mathcal{E}_2}{r_2}\right) - V\left(\frac{1}{r_1} + \frac{1}{r_2}\right)" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Step 3: Solve for terminal voltage V
          </p>
          <BlockMath math="V \left(\frac{1}{r_1} + \frac{1}{r_2}\right) = \left(\frac{\mathcal{E}_1}{r_1} + \frac{\mathcal{E}_2}{r_2}\right) - I" />
          <BlockMath math="V = \frac{\frac{\mathcal{E}_1}{r_1} + \frac{\mathcal{E}_2}{r_2}}{\frac{1}{r_1} + \frac{1}{r_2}} - I \left( \frac{1}{\frac{1}{r_1} + \frac{1}{r_2}} \right)" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Step 4: Identify equivalent EMF and internal resistance
          </p>
          <p>
            Comparing directly with the standard terminal equation <InlineMath math="V = \mathcal{E}_{\text{eq}} - I r_{\text{eq}}" />:
          </p>
          <BlockMath math="\mathcal{E}_{\text{eq}} = \frac{\frac{\mathcal{E}_1}{r_1} + \frac{\mathcal{E}_2}{r_2}}{\frac{1}{r_1} + \frac{1}{r_2}} = \frac{\mathcal{E}_1 r_2 + \mathcal{E}_2 r_1}{r_1 + r_2}" />
          <BlockMath math="\frac{1}{r_{\text{eq}}} = \frac{1}{r_1} + \frac{1}{r_2} \implies r_{\text{eq}} = \frac{r_1 r_2}{r_1 + r_2}" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            Generalization for \(n\) parallel cells (Millman’s Theorem):
          </p>
          <BlockMath math="\frac{\mathcal{E}_{\text{eq}}}{r_{\text{eq}}} = \sum_{k=1}^n \frac{\mathcal{E}_k}{r_k}, \qquad \frac{1}{r_{\text{eq}}} = \sum_{k=1}^n \frac{1}{r_k}" />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — INTERACTIVE PHYSICS LABORATORY                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Physics Laboratory
          </h2>
        </div>

        <CircuitBuilderLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — MIXED GROUPING OPTIMIZATION                           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Mixed Grouping Optimization
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Maximizing Load Current from \(N = mn\) Identical Cells
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Consider <InlineMath math="N" /> identical cells arranged into <InlineMath math="m" /> parallel branches, with each branch containing <InlineMath math="n" /> cells in series:
          </p>
          <BlockMath math="\mathcal{E}_{\text{eq}} = n \mathcal{E}, \qquad r_{\text{eq}} = \frac{n r}{m}" />
          <p>
            The current through external load <InlineMath math="R" /> is:
          </p>
          <BlockMath math="I = \frac{n \mathcal{E}}{R + \frac{n r}{m}} = \frac{m n \mathcal{E}}{m R + n r}" />
          <p>
            To maximize current <InlineMath math="I" />, the denominator <InlineMath math="mR + nr = (\sqrt{mR} - \sqrt{nr})^2 + 2\sqrt{mn R r}" /> must be minimized. The squared term vanishes when:
          </p>
          <BlockMath math="\sqrt{mR} = \sqrt{nr} \implies R = \frac{n r}{m} = r_{\text{eq}}" />
          <p className="text-amber-300 font-semibold text-xs sm:text-sm">
            Condition for Maximum Current: External load resistance must be chosen equal to the total internal resistance of the mixed battery network (<InlineMath math="R = r_{\text{eq}}" />)!
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — COMMON MISCONCEPTIONS & TRAPS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Common Misconceptions & Examination Traps
          </h2>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;Connecting two cells in parallel always doubles the voltage.&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">False!</strong> Connecting identical cells in parallel maintains the <strong className="text-white">same EMF (<InlineMath math="\mathcal{E}_{\text{eq}} = \mathcal{E}" />)</strong> while halving the internal resistance (<InlineMath math="r_{\text{eq}} = r/2" />). It increases current delivery capability and runtime, not terminal voltage.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;What happens if two unequal cells are placed in parallel without a load?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-amber-300">Circulating current!</strong> Even with no external load (<InlineMath math="R \to \infty" />), a continuous internal current flows: <InlineMath math="I_{\text{circ}} = \frac{\mathcal{E}_1 - \mathcal{E}_2}{r_1 + r_2}" />. The higher-EMF cell constantly discharges and charges the lower-EMF cell, causing rapid overheating!
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 10 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Series resistors: <InlineMath math="R = \sum R_i" /> (voltage division <InlineMath math="V_1 = V_{\text{total}} \frac{R_1}{R_1 + R_2}" />).</li>
          <li>Parallel resistors: <InlineMath math="1/R = \sum 1/R_i" /> (current division <InlineMath math="I_1 = I_{\text{total}} \frac{R_2}{R_1 + R_2}" />).</li>
          <li>Reversing 1 of <InlineMath math="n" /> cells in series: <InlineMath math="\mathcal{E}_{\text{eq}} = (n - 2)\mathcal{E}" /> while <InlineMath math="r_{\text{eq}} = nr" />.</li>
          <li>Unequal parallel cells: <InlineMath math="\mathcal{E}_{\text{eq}} = \frac{\mathcal{E}_1/r_1 + \mathcal{E}_2/r_2}{1/r_1 + 1/r_2}" /> and <InlineMath math="\frac{1}{r_{\text{eq}}} = \frac{1}{r_1} + \frac{1}{r_2}" />.</li>
        </ul>
      </footer>
    </article>
  );
};
