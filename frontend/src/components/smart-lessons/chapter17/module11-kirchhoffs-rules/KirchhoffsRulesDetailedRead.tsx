import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { KirchhoffSolverLab } from './KirchhoffSolverLab';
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
  GitBranch,
  ShieldCheck
} from 'lucide-react';

export const KirchhoffsRulesDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 11 • Network Topology & Conservation Laws
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 24 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Kirchhoff’s Rules: Junctions, Loops & Network Analysis
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Fundamental laws of complex circuit analysis: Kirchhoff’s Current Law (charge conservation <InlineMath math="\sum I = 0" />), Kirchhoff’s Voltage Law (energy conservation <InlineMath math="\sum \Delta V = 0" />), traversal sign conventions, and systematic matrix mesh equations.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <GitBranch className="w-4 h-4 text-amber-400" />
              KCL: Charge Conservation <InlineMath math="\sum I = 0" />
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              KVL: Energy Conservation <InlineMath math="\sum \Delta V = 0" />
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              Rigorous Sign Conventions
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
          Beyond Simple Reduction: Why We Need Kirchhoff’s Laws
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In Module 10, we solved circuits by successively collapsing resistors into series and parallel equivalents. However, the vast majority of practical electronic circuits—such as bridge networks, multi-mesh power grids, or circuits with batteries scattered in multiple interconnected loops—cannot be simplified using series-parallel reduction alone.
        </p>

        <p className="text-sm sm:text-base text-slate-300">
          In 1845, Gustav Kirchhoff established two universal principles that enable exact mathematical solutions for any arbitrary planar or non-planar circuit. These are not new empirical postulates; they are direct manifestations of two grand conservation laws of the universe:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              1. Law of Conservation of Electric Charge
            </span>
            <p>
              Under steady-state conditions, electric charge can neither be created nor destroyed, nor can it accumulate at any conducting node. This gives rise to <strong className="text-white">Kirchhoff’s Current Law (Junction Rule)</strong>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              2. Law of Conservation of Energy
            </span>
            <p>
              The electrostatic field is conservative. A test charge transported around any closed path back to its origin returns to the exact same potential energy. This gives rise to <strong className="text-white">Kirchhoff’s Voltage Law (Loop Rule)</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — KIRCHHOFF’S FIRST RULE (KCL)                          */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Kirchhoff’s First Rule (The Junction Rule / KCL)
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Nodal Charge Conservation
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            At any junction (node) in an electrical network where two or more conductors meet, the algebraic sum of all electric currents entering and exiting the junction is identically zero:
          </p>
          <BlockMath math="\sum_{k=1}^n I_k = 0" />
          <p>
            Adopting the sign convention that currents entering a junction are positive (<InlineMath math="+I" />) and currents leaving are negative (<InlineMath math="-I" />):
          </p>
          <BlockMath math="\sum I_{\text{entering}} = \sum I_{\text{leaving}}" />
          <p className="text-xs text-slate-400">
            Microscopic basis: By the equation of continuity <InlineMath math="\nabla \cdot \vec{J} + \frac{\partial \rho}{\partial t} = 0" />. Under steady conditions, <InlineMath math="\frac{\partial \rho}{\partial t} = 0" />, meaning <InlineMath math="\oiint \vec{J} \cdot d\vec{A} = 0" />.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — KIRCHHOFF’S SECOND RULE (KVL)                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Kirchhoff’s Second Rule (The Loop Rule / KVL)
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Closed-Loop Potential Energy Invariance
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            The algebraic sum of all changes in electric potential around any completely closed loop (mesh) in a network is identically zero:
          </p>
          <BlockMath math="\sum_{\text{closed loop}} \Delta V_k = 0 \iff \sum \mathcal{E} = \sum I R" />
          <p className="text-xs text-slate-400">
            Microscopic basis: The electrostatic field is conservative (<InlineMath math="\vec{\nabla} \times \vec{E} = \vec{0}" />), so the line integral around any closed loop vanishes:
          </p>
          <BlockMath math="\oint_{\text{loop}} \vec{E} \cdot d\vec{\ell} = 0" />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — RIGOROUS SIGN CONVENTIONS                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Rigorous Loop Traversal Sign Conventions
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Two Golden Rules for Resistors & Batteries
        </h3>

        <div className="space-y-4">
          {/* Resistors */}
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block font-mono">
              Rule 1: Traversing Resistors
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-rose-400 font-bold block mb-1">Along Current Direction (Downhill):</span>
                <p className="text-xs text-slate-300">
                  Moving from higher to lower potential produces a <strong className="text-white">potential drop</strong>:
                </p>
                <BlockMath math="\Delta V = - I R" />
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-emerald-400 font-bold block mb-1">Against Current Direction (Uphill):</span>
                <p className="text-xs text-slate-300">
                  Moving against current produces a <strong className="text-white">potential rise</strong>:
                </p>
                <BlockMath math="\Delta V = + I R" />
              </div>
            </div>
          </div>

          {/* Sources of EMF */}
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block font-mono">
              Rule 2: Traversing Sources of EMF
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-emerald-400 font-bold block mb-1">From \(-\) to \(+\) Plate (Uphill):</span>
                <p className="text-xs text-slate-300">
                  Moving toward positive plate produces a <strong className="text-white">potential rise</strong>:
                </p>
                <BlockMath math="\Delta V = + \mathcal{E}" />
                <p className="text-[10px] text-slate-400 mt-1">Independent of current direction through cell!</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-rose-400 font-bold block mb-1">From \(+\) to \(-\) Plate (Downhill):</span>
                <p className="text-xs text-slate-300">
                  Moving toward negative plate produces a <strong className="text-white">potential drop</strong>:
                </p>
                <BlockMath math="\Delta V = - \mathcal{E}" />
                <p className="text-[10px] text-slate-400 mt-1">Independent of current direction through cell!</p>
              </div>
            </div>
          </div>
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

        <KirchhoffSolverLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — SYSTEMATIC CIRCUIT ANALYSIS ALGORITHM                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • The 5-Step Execution Algorithm for IISER IAT
          </h2>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-xs sm:text-sm text-slate-300">
          <ol className="list-decimal list-inside space-y-2">
            <li><strong className="text-white">Label Junctions & Branches:</strong> Count independent nodes <InlineMath math="J" /> and branches <InlineMath math="B" />. The number of independent loop equations required is <InlineMath math="L = B - J + 1" />.</li>
            <li><strong className="text-white">Assign Branch Currents:</strong> Choose an arbitrary arrow direction for each branch current (<InlineMath math="I_1, I_2, \dots" />).</li>
            <li><strong className="text-white">Apply KCL at Nodes:</strong> Write junction equations for <InlineMath math="J - 1" /> nodes to reduce unknown variables.</li>
            <li><strong className="text-white">Apply KVL Around Loops:</strong> Trace <InlineMath math="L" /> independent closed loops using strict resistor (<InlineMath math="\pm IR" />) and cell (<InlineMath math="\pm \mathcal{E}" />) sign conventions.</li>
            <li><strong className="text-white">Solve Linear System:</strong> If a solved current yields a negative numerical value (<InlineMath math="I_k < 0" />), the magnitude is correct, but actual physical current flows opposite to your initial arrow!</li>
          </ol>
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
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;Does Kirchhoff’s Voltage Law hold in AC circuits with changing magnetic flux?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">No!</strong> In the presence of a time-varying magnetic field, Faraday’s law states that <InlineMath math="\oint \vec{E} \cdot d\vec{\ell} = -\frac{d\Phi_B}{dt} \neq 0" />. Electric field is no longer conservative! KVL is strictly valid only when magnetic induction is negligible (electrostatic and DC steady circuits).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;Writing equations for every visible loop guarantees a solvable system.&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">False!</strong> If you write KVL for Loop 1, Loop 2, and the large perimeter enclosing both, the third equation is merely the sum of the first two (<InlineMath math="\text{Eq}_1 + \text{Eq}_2 = \text{Eq}_3" />). It is linearly dependent and provides no new information. Exactly <InlineMath math="L = B - J + 1" /> independent loops must be selected.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 11 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Kirchhoff’s Current Law (Junction Rule): <InlineMath math="\sum I = 0" />, derived from electric charge conservation.</li>
          <li>Kirchhoff’s Voltage Law (Loop Rule): <InlineMath math="\sum \Delta V = 0" />, derived from electrostatic energy conservation.</li>
          <li>Resistor traversal: <InlineMath math="-IR" /> when moving along current; <InlineMath math="+IR" /> when moving against current.</li>
          <li>Cell traversal: <InlineMath math="+\mathcal{E}" /> when emerging from positive plate; <InlineMath math="-\mathcal{E}" /> when emerging from negative plate.</li>
        </ul>
      </footer>
    </article>
  );
};
