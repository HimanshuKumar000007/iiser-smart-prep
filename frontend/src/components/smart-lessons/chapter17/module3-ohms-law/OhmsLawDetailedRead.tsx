import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { OhmsLawLab } from './OhmsLawLab';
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
  TrendingUp,
  Cpu
} from 'lucide-react';

export const OhmsLawDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 03 • Fundamental Constitutive Relations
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
              Ohm’s Law & V–I Characteristics
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From Georg Simon Ohm’s empirical discovery and strict thermodynamic boundaries to the microscopic constitutive relation <InlineMath math="\vec{J} = \sigma \vec{E}" />, graphical slope inversion, and electrical conductance.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Macroscopic Relation <InlineMath math="V = IR" />
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-amber-400" />
              Microscopic Field <InlineMath math="\vec{J} = \sigma\vec{E}" />
            </span>
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              V–I vs I–V Slope Duality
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
          The Origin of Electrical Resistance: Dynamic Lattice Drag
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          When an external potential difference <InlineMath math="V" /> is applied across a metallic wire, an electric field drives mobile conduction electrons through the crystal lattice. If electrons experienced uninterrupted ballistic acceleration, the current would increase without bound over time.
        </p>

        <p className="text-sm sm:text-base text-slate-300">
          Instead, drifting electrons perpetually undergo inelastic collisions with thermally vibrating lattice cations (<strong className="text-white">electron-phonon scattering</strong>) and localized structural defects. Each collision randomizes the electron’s forward directional momentum, transferring kinetic energy to the lattice as thermal heat (<strong className="text-white">Joule dissipation</strong>).
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-slate-300">
          <strong className="text-amber-400 font-bold block mb-1">Terminal Velocity Mechanical Analogy:</strong>
          This microscopic process is exactly analogous to a skydiver reaching terminal velocity in air: the constant downward gravitational force is balanced by hydrodynamic drag proportional to speed. In a conductor, the forward electrostatic force <InlineMath math="\vec{F} = -e\vec{E}" /> is balanced by the collision-induced drag force, yielding a constant steady drift velocity <InlineMath math="v_d \propto E" /> and consequently a steady current <InlineMath math="I \propto V" />.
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
          Ohm’s Law & The Strict Condition of Invariable Physical State
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Formal Statement of Ohm’s Law
            </span>
            <p>
              The electric current <InlineMath math="I" /> flowing through a metallic conductor is directly proportional to the potential difference <InlineMath math="V" /> applied across its terminals, <strong className="text-amber-300">provided all physical conditions—especially temperature, mechanical strain, and pressure—remain strictly constant</strong>:
            </p>
            <BlockMath math="V \propto I \implies V = I R" />
            <p className="mt-2 text-xs text-slate-400">
              Here, the constant of proportionality <InlineMath math="R" /> is defined as the <strong className="text-white">Electrical Resistance</strong> of the conductor.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              SI Unit of Resistance: The Ohm (Ω)
            </span>
            <p>
              The SI unit of resistance is the <strong className="text-white">Ohm (symbol: \(\Omega\))</strong>:
            </p>
            <BlockMath math="1\ \Omega = \frac{1\text{ Volt}}{1\text{ Ampere}} = 1\text{ V}\cdot\text{A}^{-1} = 1\text{ kg}\cdot\text{m}^2\cdot\text{s}^{-3}\cdot\text{A}^{-2}" />
            <p className="text-xs text-slate-400">
              A conductor possesses a resistance of <InlineMath math="1\ \Omega" /> if a potential difference of <InlineMath math="1\text{ V}" /> across its ends produces a current of <InlineMath math="1\text{ A}" /> through it.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Electrical Conductance (G)
            </span>
            <p>
              The reciprocal of electrical resistance is termed <strong className="text-white">Electrical Conductance (<InlineMath math="G" />)</strong>, measuring the ease with which charge traverses the material:
            </p>
            <BlockMath math="G = \frac{1}{R} = \frac{I}{V}" />
            <p className="text-xs text-slate-400">
              The SI unit of conductance is the <strong className="text-white">Siemens (S)</strong>, also historically referred to as the <InlineMath math="\text{mho } (\mho)" />:
            </p>
            <BlockMath math="1\text{ S} = 1\ \Omega^{-1} = 1\text{ A}\cdot\text{V}^{-1}" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — MICROSCOPIC VECTOR FORMULATION                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Microscopic Field Formulation
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Vector Ohm’s Law: Local Relationship Between Current Density & Field
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          The macroscopic relation <InlineMath math="V = IR" /> relates global quantities across a whole component. In classical electromagnetism, Ohm’s law is formulated as a local, differential field equation that holds point-by-point inside the conducting medium:
        </p>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
          <p>
            At any arbitrary point within an isotropic conductor, the local current density vector <InlineMath math="\vec{J}" /> is directly proportional to the local electric field vector <InlineMath math="\vec{E}" />:
          </p>
          <BlockMath math="\vec{J} = \sigma \vec{E}" />
          <p>
            where <InlineMath math="\sigma" /> is the <strong className="text-white">electrical conductivity</strong> of the material. Alternatively, writing in terms of electrical resistivity <InlineMath math="\rho = 1/\sigma" />:
          </p>
          <BlockMath math="\vec{E} = \rho \vec{J}" />
          <p className="text-xs text-slate-400">
            Because <InlineMath math="\sigma > 0" />, <InlineMath math="\vec{J}" /> is strictly parallel to <InlineMath math="\vec{E}" /> at every point inside an isotropic conductor. In anisotropic single crystals (e.g., graphite or quartz), conductivity becomes a second-rank tensor <InlineMath math="\sigma_{ij}" /> where <InlineMath math="\vec{J}" /> and <InlineMath math="\vec{E}" /> need not be parallel.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — DETAILED DERIVATION                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Mathematical Derivation
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Bridging Microscopic Field Law to Macroscopic <InlineMath math="V = IR" />
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          Consider a uniform cylindrical conductor of length <InlineMath math="L" />, cross-sectional area <InlineMath math="A" />, and constant electrical resistivity <InlineMath math="\rho" />:
        </p>

        <div className="bg-slate-900/70 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p className="font-semibold text-amber-400">Step 1: Relate potential difference to uniform electric field</p>
          <p>
            Since the cross-section is uniform and current flows steadily along the axis:
          </p>
          <BlockMath math="V = \int_0^L E \, dx = E \cdot L \implies E = \frac{V}{L}" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 2: Relate total current to current density</p>
          <p>
            Assuming current is uniformly distributed across the perpendicular cross-section:
          </p>
          <BlockMath math="I = \iint \vec{J} \cdot d\vec{A} = J \cdot A \implies J = \frac{I}{A}" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 3: Substitute into the microscopic constitutive law</p>
          <p>
            Starting from <InlineMath math="E = \rho J" />:
          </p>
          <BlockMath math="\frac{V}{L} = \rho \left( \frac{I}{A} \right)" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 4: Solve for potential difference <InlineMath math="V" /></p>
          <BlockMath math="V = I \left( \frac{\rho L}{A} \right) = I R" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            This proves that macroscopic resistance <InlineMath math="R = \frac{\rho L}{A}" /> is determined purely by the intrinsic resistivity <InlineMath math="\rho" /> and the extrinsic geometry (<InlineMath math="L" /> and <InlineMath math="A" />) of the conductor!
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

        <OhmsLawLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — GRAPHICAL ANALYSIS                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Graphical Analysis: V–I vs I–V Slope Duality
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Reading Characteristic Slopes in IISER IAT Examinations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Case A: V on Y-Axis, I on X-Axis (V vs I)
            </span>
            <p>
              Equation of line: <InlineMath math="V = R \cdot I" />.
            </p>
            <BlockMath math="\text{Slope} = \frac{dV}{dI} = R \quad (\text{Resistance})" />
            <p className="text-slate-400 text-xs">
              A line closer to the vertical <InlineMath math="V" />-axis has a larger slope, indicating a <strong className="text-white">greater resistance</strong>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
              Case B: I on Y-Axis, V on X-Axis (I vs V)
            </span>
            <p>
              Equation of line: <InlineMath math="I = \left(\frac{1}{R}\right) V = G \cdot V" />.
            </p>
            <BlockMath math="\text{Slope} = \frac{dI}{dV} = \frac{1}{R} = G \quad (\text{Conductance})" />
            <p className="text-slate-400 text-xs">
              Here, a line closer to the vertical <InlineMath math="I" />-axis has a larger slope, indicating a <strong className="text-white">smaller resistance</strong> (greater conductance).
            </p>
          </div>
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
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;Ohm’s law is a universal fundamental law of nature.&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">False!</strong> Unlike Gauss’s Law or Newton’s Gravitational Law, Ohm’s law is not a fundamental conservation principle. It is an <strong className="text-white">empirical material constitutive relation</strong> obeyed approximately by metals at moderate electric fields and temperatures. Many devices (vacuum tubes, diodes, transistors, gas discharge plasmas) violate Ohm’s law completely.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;From \(R = V/I\), if the applied voltage is doubled, resistance doubles.&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">False!</strong> For an Ohmic conductor at constant temperature, <InlineMath math="R" /> is an intrinsic property determined by geometry and material structure. When <InlineMath math="V" /> is doubled, current <InlineMath math="I" /> doubles in exact proportion, keeping the ratio <InlineMath math="R = V/I" /> constant.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 03 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Macroscopic Ohm’s Law: <InlineMath math="V = IR" />, valid only under constant temperature and physical dimensions.</li>
          <li>Microscopic Vector Ohm’s Law: <InlineMath math="\vec{J} = \sigma \vec{E}" /> and <InlineMath math="\vec{E} = \rho \vec{J}" />.</li>
          <li>Macroscopic resistance <InlineMath math="R = \rho L / A" />; conductance <InlineMath math="G = 1/R" /> (SI unit: Siemens <InlineMath math="\text{S}" />).</li>
          <li>On a <InlineMath math="V\text{–}I" /> plot, slope <InlineMath math="= R" />. On an <InlineMath math="I\text{–}V" /> plot, slope <InlineMath math="= 1/R = G" />.</li>
        </ul>
      </footer>
    </article>
  );
};
