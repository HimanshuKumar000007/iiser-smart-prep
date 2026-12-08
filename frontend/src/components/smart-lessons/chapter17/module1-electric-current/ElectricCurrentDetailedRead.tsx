import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ChargeFlowLab } from './ChargeFlowLab';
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
  BookOpen
} from 'lucide-react';

export const ElectricCurrentDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 01 • Foundational Electrodynamics
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 18 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Electric Current: Foundations & Physical Meaning
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From the microscopic rate of charge transport <InlineMath math="I = dq/dt" /> and scalar nature to the vector current density <InlineMath math="\vec{J}" />, conventional flow conventions, and steady-state continuity.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Rate of Charge Flow <InlineMath math="I = dq/dt" />
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-amber-400" />
              Conventional vs Electron Drift
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-400" />
              Current Density Vector <InlineMath math="\vec{J}" />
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
          Charges in Motion: The Physical Nature of Current
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In electrostatics (Chapters 15 & 16), electric charges were stationary. All conductors reached electrostatic equilibrium where internal electric fields vanished (<InlineMath math="\vec{E}_{\text{inside}} = \vec{0}" />) and potential was constant.
        </p>

        <p className="text-sm sm:text-base text-slate-300">
          When a persistent electric potential difference <InlineMath math="V" /> is maintained across a conductor (for example, by connecting an electrochemical battery), a non-zero, steady electric field <InlineMath math="\vec{E}" /> is established inside the conductor. This internal field exerts sustained Lorentz forces on mobile charge carriers, driving a net continuous transport of charge through the material. This ordered collective motion of electric charges is termed an <strong className="text-white">electric current</strong>.
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-slate-300">
          <strong className="text-amber-400 font-bold block mb-1">The Hydrodynamic Pipe Analogy:</strong>
          Think of a conductor as a pipe completely packed with water molecules. When you open a valve at one end, water exits the other end almost immediately. You do not have to wait for an individual water molecule to travel the entire length of the pipeline. Similarly, a metallic wire is packed with free electrons (<InlineMath math="n \sim 10^{28}\text{ m}^{-3}" />). When a switch is closed, an electromagnetic field wave propagates down the wire at nearly the speed of light (<InlineMath math="\sim 10^8\text{ m/s}" />), setting all free electrons in motion simultaneously across the entire circuit.
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — FUNDAMENTAL DEFINITIONS                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Fundamental Definitions
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Average & Instantaneous Current Formulation
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Average Current
            </span>
            <p>
              If a net quantity of charge <InlineMath math="\Delta q" /> flows across a given cross-sectional area of a conductor during a finite time interval <InlineMath math="\Delta t" />, the <strong className="text-white">average electric current</strong> is:
            </p>
            <BlockMath math="I_{\text{avg}} = \frac{\Delta q}{\Delta t}" />
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Instantaneous Current
            </span>
            <p>
              When the rate of charge flow varies over time, the <strong className="text-white">instantaneous electric current</strong> <InlineMath math="I(t)" /> is the differential time derivative of charge:
            </p>
            <BlockMath math="I = \lim_{\Delta t \to 0} \frac{\Delta q}{\Delta t} = \frac{dq}{dt}" />
            <p className="mt-2">
              Conversely, the total charge <InlineMath math="q" /> transported across the cross-section between time <InlineMath math="t_1" /> and <InlineMath math="t_2" /> is the definite time integral of current:
            </p>
            <BlockMath math="q = \int_{t_1}^{t_2} I(t) \, dt" />
            <p className="text-xs text-slate-400">
              Geometrically, on an <InlineMath math="I" /> versus <InlineMath math="t" /> graph, the total charge transported equals the area under the curve.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              SI Unit & Definition of the Ampere
            </span>
            <p>
              The SI unit of electric current is the <strong className="text-white">Ampere (A)</strong>, named in honor of André-Marie Ampère:
            </p>
            <BlockMath math="1\text{ Ampere (A)} = 1\text{ Coulomb per second } (1\text{ C}\cdot\text{s}^{-1})" />
            <p className="text-xs text-slate-400">
              One ampere represents the flow of <InlineMath math="1\text{ C}" /> of charge per second, which corresponds to approximately <InlineMath math="\frac{1}{1.602 \times 10^{-19}} \approx 6.242 \times 10^{18}" /> electrons crossing the cross-section every second.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — CURRENT AS A SCALAR QUANTITY                           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Conceptual Rigor
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Electric Current is a Scalar Quantity
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In circuit schematics, electric current is always depicted with an arrow indicating its direction of flow along a wire. This leads many students to mistakenly assume current is a vector quantity.
        </p>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
          <h4 className="font-bold text-amber-400 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> The Defining Test of a Physical Vector:
          </h4>
          <p>
            A physical quantity is defined as a vector if and only if it transforms according to the <strong className="text-white">parallelogram law of vector addition</strong>.
          </p>
          <p>
            Consider a junction where two wires carrying currents <InlineMath math="I_1 = 3\text{ A}" /> and <InlineMath math="I_2 = 4\text{ A}" /> meet at an arbitrary angle <InlineMath math="\theta" />.
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm">
            <li>If current were a vector, the resultant current would depend on <InlineMath math="\theta" />: <InlineMath math="I_{\text{resultant}} = \sqrt{I_1^2 + I_2^2 + 2 I_1 I_2 \cos\theta}" />.</li>
            <li>In reality, experiment proves that the current leaving the junction is strictly <InlineMath math="I_{\text{out}} = I_1 + I_2 = 3\text{ A} + 4\text{ A} = 7\text{ A}" />, regardless of whether <InlineMath math="\theta = 30^\circ, 90^\circ," /> or <InlineMath math="180^\circ" />!</li>
          </ul>
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            Electric current obeys simple algebraic scalar addition (conservation of electric charge). The arrow in a circuit diagram merely denotes a sign sense along the 1D manifold of the wire. Hence, electric current is strictly a <strong className="text-white">scalar quantity</strong>.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — CURRENT DENSITY VECTOR J                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Microscopic Field Representation
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Current Density Vector <InlineMath math="\vec{J}" />
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          While total current <InlineMath math="I" /> is a macroscopic scalar characterizing an entire wire, the microscopic distribution of current across local spatial coordinates is described by the <strong className="text-white">Current Density Vector (<InlineMath math="\vec{J}" />)</strong>:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            The current density at any point in a conductor is defined as the current flowing per unit cross-sectional area perpendicular to the direction of charge flow:
          </p>
          <BlockMath math="\vec{J} = \lim_{\Delta A \to 0} \frac{\Delta I}{\Delta A_\perp} \hat{n}" />
          <p>
            If the current <InlineMath math="I" /> is uniformly distributed across a flat planar cross-sectional area <InlineMath math="A" /> perpendicular to the flow:
          </p>
          <BlockMath math="J = \frac{I}{A}" />
          <p>
            For an arbitrary surface <InlineMath math="S" /> where <InlineMath math="\vec{J}" /> may vary spatially or the surface normal is inclined at angle <InlineMath math="\theta" /> relative to <InlineMath math="\vec{J}" />, the total electric current is the surface integral:
          </p>
          <BlockMath math="I = \iint_S \vec{J} \cdot d\vec{A} = \iint_S J \cos\theta \, dA" />
          <p className="text-xs text-slate-400">
            The SI unit of current density is <strong className="text-slate-200">Ampere per square meter</strong> (<InlineMath math="\text{A}\cdot\text{m}^{-2}" />). The direction of <InlineMath math="\vec{J}" /> at any point is defined as the direction of motion of positive charge carriers, which coincides with the local electric field <InlineMath math="\vec{E}" />.
          </p>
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

        <ChargeFlowLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — CONTINUITY & CHARGE CONSERVATION                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Continuity in Steady State
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Current Continuity in Tapered & Non-Uniform Conductors
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          Consider a metallic conductor whose cross-sectional area varies continuously along its length (e.g. from a wide section of area <InlineMath math="A_1" /> to a narrow constriction of area <InlineMath math="A_2" />).
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Under steady-state conditions, electric charge cannot accumulate indefinitely at any point within the conductor bulk (<InlineMath math="\frac{\partial \rho}{\partial t} = 0" />). By the law of conservation of electric charge:
          </p>
          <BlockMath math="I_1 = I_2 = I \quad (\text{Current is strictly invariant along the wire})" />
          <p>
            Since <InlineMath math="I = J_1 A_1 = J_2 A_2" />:
          </p>
          <BlockMath math="\frac{J_1}{J_2} = \frac{A_2}{A_1} \implies J \propto \frac{1}{A}" />
          <p>
            Furthermore, since <InlineMath math="J = n e v_d = \sigma E" />:
          </p>
          <BlockMath math="v_d \propto \frac{1}{A}, \qquad E \propto \frac{1}{A}" />
          <p className="text-xs text-amber-400 font-semibold">
            In a narrow constriction, electrons must accelerate and drift faster, driven by an elevated internal electric field, to transport the identical number of Coulombs per second!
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
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;A current-carrying wire has a net electric charge.&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">False!</strong> A current-carrying wire is electrically <strong className="text-white">neutral</strong>. At every microscopic point inside the conductor, the negative charge density of the drifting electron gas exactly balances the positive charge density of the stationary lattice metal ions (<InlineMath math="\rho_{\text{net}} = 0" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;Current is consumed or used up as it flows through a resistor.&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">False!</strong> Charge cannot be destroyed. The current entering a resistor equals the current leaving it (<InlineMath math="I_{\text{in}} = I_{\text{out}}" />). What is dissipated is <strong className="text-white">electric potential energy</strong>, converted into thermal heat via lattice collisions.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 01 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Electric current is the scalar charge flow rate: <InlineMath math="I = dq/dt" /> (SI unit: Ampere <InlineMath math="\text{A} = \text{C/s}" />).</li>
          <li>Conventional current points from high potential (<InlineMath math="+" />) to low potential (<InlineMath math="-" />), opposite to electron drift.</li>
          <li>Current density <InlineMath math="\vec{J} = I/A_\perp \hat{n}" /> is a true vector aligned with the internal electric field <InlineMath math="\vec{E}" />.</li>
          <li>In steady state, current is conserved across all wire sections (<InlineMath math="I = \text{const}" />), meaning <InlineMath math="J \propto 1/A" /> and <InlineMath math="v_d \propto 1/A" />.</li>
        </ul>
      </footer>
    </article>
  );
};
