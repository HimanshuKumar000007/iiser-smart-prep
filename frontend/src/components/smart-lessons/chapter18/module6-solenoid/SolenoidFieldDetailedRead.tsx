import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { SolenoidFieldLab } from './SolenoidFieldLab';
import {
  Cylinder,
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

export const SolenoidFieldDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Solenoid: Engineering Perfectly Uniform Magnetic Fields
        </h2>
        <p>
          In electrostatics, the parallel plate capacitor is the universal tool used to generate a uniform electric field between two conducting plates. In electromagnetism, the exact magnetic analogue is the <strong>solenoid</strong>—a long helical coil of closely wound insulated wire.
        </p>
        <p>
          When an electric current passes through a solenoid, the magnetic fields produced by each individual circular turn superimpose. In the exterior region, the fields from adjacent turns point in opposite directions and cancel out almost entirely. Inside the hollow cylindrical interior, however, the field lines from every turn reinforce each other, running perfectly parallel, dense, and uniform along the axis. Understanding the solenoid and its toroidal variant is central to designing particle accelerators, MRI superconducting magnets, relays, and electric inductors.
        </p>
      </section>

      {/* ── Section 02: Structural Architecture & Ideal Solenoid ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 02 • Structural Architecture</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Construction and the Ideal Long-Solenoid Model
        </h2>
        <p>
          A solenoid consists of an insulated wire wound tightly into a helix around a cylindrical tube of length <InlineMath math="L" /> and radius <InlineMath math="R" />. If the total number of turns is <InlineMath math="N" />, we define the fundamental parameter:
        </p>
        <BlockMath math="n = \frac{N}{L} \quad (\text{Turn density in turns per meter})" />

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
            Assumptions of the Ideal Long Solenoid
          </h3>
          <p className="text-sm text-slate-300">
            A real solenoid is considered <strong>ideal</strong> when its length is much greater than its cross-sectional radius (<InlineMath math="L \gg R" />) and the turns are wound closely side-by-side:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-300">
            <li>
              <strong>Internal Field:</strong> The magnetic field <InlineMath math="\vec{B}" /> inside the solenoid is completely uniform, directed strictly parallel to the cylinder axis.
            </li>
            <li>
              <strong>External Field:</strong> The magnetic field outside the ideal solenoid is approximately zero (<InlineMath math="B_{\text{ext}} \approx 0" />). As <InlineMath math="L \to \infty" />, the external field lines diverge over an infinite volume, reducing the exterior field strength to zero.
            </li>
          </ul>
        </div>
      </section>

      {/* ── Section 03: Ampere’s Law Derivation ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 03 • Detailed Step-by-Step Derivations</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 6.1: Internal Magnetic Field via Ampere’s Law
        </h2>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <p className="text-sm text-slate-300">
            Let us apply Ampere’s circuital law to find the magnetic field <InlineMath math="B" /> inside an ideal long solenoid carrying current <InlineMath math="I" />.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Construct a rectangular Amperian loop abcd.</strong>
              <br />
              Choose a rectangular loop <InlineMath math="abcd" /> of length <InlineMath math="h" /> and width <InlineMath math="w" />:
              <br />
              • Segment <InlineMath math="ab" /> (length <InlineMath math="h" />) lies completely inside the solenoid, parallel to the axis.
              <br />
              • Segments <InlineMath math="bc" /> and <InlineMath math="da" /> run perpendicular to the solenoid axis.
              <br />
              • Segment <InlineMath math="cd" /> (length <InlineMath math="h" />) lies completely outside the solenoid.
            </p>

            <p>
              <strong>Step 2: Evaluate the line integral along each of the four segments.</strong>
            </p>
            <BlockMath math="\oint_{abcd} \vec{B} \cdot d\vec{\ell} = \int_a^b \vec{B} \cdot d\vec{\ell} + \int_b^c \vec{B} \cdot d\vec{\ell} + \int_c^d \vec{B} \cdot d\vec{\ell} + \int_d^a \vec{B} \cdot d\vec{\ell}" />

            <div className="space-y-2 text-xs pl-4 border-l-2 border-slate-700">
              <p>
                <strong>Along segment ab:</strong> Inside the solenoid, <InlineMath math="\vec{B}" /> is parallel to <InlineMath math="d\vec{\ell}" /> (<InlineMath math="\theta = 0^\circ" />) and uniform:
                <BlockMath math="\int_a^b \vec{B} \cdot d\vec{\ell} = B \int_a^b d\ell = B h" />
              </p>
              <p>
                <strong>Along segments bc and da:</strong> Inside the solenoid, <InlineMath math="\vec{B} \perp d\vec{\ell}" /> (<InlineMath math="\cos 90^\circ = 0" />). Outside, <InlineMath math="\vec{B} \approx 0" />:
                <BlockMath math="\int_b^c \vec{B} \cdot d\vec{\ell} = 0, \qquad \int_d^a \vec{B} \cdot d\vec{\ell} = 0" />
              </p>
              <p>
                <strong>Along segment cd:</strong> This segment lies entirely outside the ideal solenoid where the magnetic field vanishes:
                <BlockMath math="\int_c^d \vec{B} \cdot d\vec{\ell} = 0 \quad (\text{since } B_{\text{ext}} = 0)" />
              </p>
            </div>

            <p>
              <strong>Step 3: Total closed circulation.</strong>
              <br />
              Summing the four paths:
            </p>
            <BlockMath math="\oint_{abcd} \vec{B} \cdot d\vec{\ell} = B h + 0 + 0 + 0 = B h" />

            <p>
              <strong>Step 4: Compute the total enclosed current.</strong>
              <br />
              The turn density is <InlineMath math="n = N/L" />. Over length <InlineMath math="h" />, the number of wire turns enclosed by loop <InlineMath math="abcd" /> is <InlineMath math="N_{\text{enc}} = n h" />. Since each turn carries current <InlineMath math="I" />:
            </p>
            <BlockMath math="I_{\text{enclosed}} = n h I" />

            <p>
              <strong>Step 5: Apply Ampere’s Law.</strong>
            </p>
            <BlockMath math="B h = \mu_0 (n h I) \implies B = \mu_0 n I = \mu_0 \frac{N}{L} I" />
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-mono">
              Crucial Physical Insight: Notice that the internal magnetic field B = μ₀ n I is completely INDEPENDENT of the cross-sectional area and radius R of the solenoid!
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 04: Finite Solenoids & Toroids ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 04 • Finite Solenoid End Effects & Toroids</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Boundary Effects and the Endless Toroid
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Field at the Ends of a Finite Solenoid
            </h4>
            <p className="text-xs text-slate-300">
              For a real, finite solenoid, the field lines begin to flare out (fringe) as they approach the ends. At the extreme ends of a long semi-infinite solenoid, the magnetic field drops to exactly <strong>half</strong> of its central value:
            </p>
            <BlockMath math="B_{\text{end}} = \frac{1}{2} \mu_0 n I = \frac{1}{2} B_{\text{center}}" />
            <p className="text-xs text-slate-400">
              This 50% drop occurs because at the end boundary, current turns exist only on one side of the observation point (subtending <InlineMath math="2\pi" /> steradians instead of <InlineMath math="4\pi" />).
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
              The Toroid (Endless Solenoid)
            </h4>
            <p className="text-xs text-slate-300">
              A toroid is formed by bending a long solenoid into a closed doughnut ring of mean radius <InlineMath math="r" />. By circular symmetry, an Amperian circle of radius <InlineMath math="r" /> inside the toroidal core yields:
            </p>
            <BlockMath math="B (2\pi r) = \mu_0 N I \implies B_{\text{toroid}} = \frac{\mu_0 N I}{2\pi r} = \mu_0 n I" />
            <p className="text-xs text-slate-400">
              The field is completely trapped inside the toroid; the field in the central hole and outside the ring is strictly zero!
            </p>
          </div>
        </div>

        {/* Ferromagnetic Core Amplification */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
            Electromagnets: Ferromagnetic Core Amplification
          </h4>
          <p className="text-xs text-slate-300">
            When the air core of a solenoid is replaced by a ferromagnetic material (such as soft iron or silicon steel) having relative permeability <InlineMath math="\mu_r" />, atomic magnetic domains in the iron align with the coil's field:
          </p>
          <BlockMath math="B = \mu n I = \mu_r \mu_0 n I" />
          <p className="text-xs text-slate-400">
            Because soft iron can have <InlineMath math="\mu_r \approx 1000\text{ to } 5000" />, a modest coil current produces an enormous magnetic field thousands of times stronger than an air-core coil!
          </p>
        </div>
      </section>

      {/* ── Section 05: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Cylinder className="w-4 h-4" />
          <span>Section 05 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Solenoid Field Simulator
        </h2>
        <p className="text-sm text-slate-300">
          Vary total turns <InlineMath math="N" />, length <InlineMath math="L" />, and core material below to observe how turn density <InlineMath math="n = N/L" /> and relative permeability <InlineMath math="\mu_r" /> govern internal field density and end-boundary leakage.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <SolenoidFieldLab />
      </section>

      {/* ── Section 06: Physical Applications ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 06 • Physical Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Modern Applications of Solenoids
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              1. Superconducting MRI Magnets
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Medical Magnetic Resonance Imaging (MRI) scanners use large solenoids wound with superconducting niobium-titanium (NbTi) wires cooled to 4 Kelvin by liquid helium. These generate pristine, homogeneous magnetic fields of <InlineMath math="1.5\text{ to } 3.0\text{ Tesla}" /> without any electrical resistance dissipation.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              2. Electromechanical Actuators
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Automotive starter motors, electronic door locks, and high-speed fuel injectors utilize solenoid actuators. When energized, the solenoid pulls a movable soft-iron plunger into its core to maximize magnetic flux, delivering rapid mechanical actuation in milliseconds.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 07: Conceptual Traps & Hazards ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Examination Hazards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Examination Traps for Solenoids
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Trap 1: Stretching a Solenoid Without Changing Total Turns
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              A solenoid of fixed <InlineMath math="N" /> turns and initial length <InlineMath math="L_1" /> is stretched like an accordion to double its length (<InlineMath math="L_2 = 2L_1" />) while keeping current <InlineMath math="I" /> constant.
              <br />
              Students often think <InlineMath math="B" /> remains unchanged because the number of turns is identical.
              <br />
              In reality, <InlineMath math="B = \mu_0 n I = \mu_0 \frac{N}{L} I" />. When length doubles, turn density <InlineMath math="n" /> halves (<InlineMath math="n_2 = n_1/2" />), so the magnetic field is <strong>halved</strong>!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Trap 2: Cutting a Solenoid in Half
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              If a long solenoid of <InlineMath math="N" /> turns and length <InlineMath math="L" /> is cut into two equal halves, and one half is reconnected to the <em>same voltage source</em>:
              <br />
              • Half length: <InlineMath math="L' = L/2" />. Half turns: <InlineMath math="N' = N/2" />.
              <br />
              • Turn density: <InlineMath math="n' = N'/L' = (N/2)/(L/2) = n" /> (unchanged!).
              <br />
              • Resistance: <InlineMath math="R' = R/2" />.
              <br />
              • If connected to the same voltage <InlineMath math="V" />, current doubles: <InlineMath math="I' = V / (R/2) = 2I" />!
              <br />
              • Therefore, the new magnetic field is <InlineMath math="B' = \mu_0 n (2I) = 2B" /> (doubled!).
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 08: Fully Solved Teaching Examples ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 08 • Fully Solved Teaching Examples</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Instructional Demonstrations & Step-by-Step Calculations
        </h2>
        <p className="text-sm text-slate-300">
          Master the calculations of internal and end fields in finite solenoids, radial field gradients in toroids, and permeability scaling in ferromagnetic cores.
        </p>

        {/* Example 6.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 6.1 — Air-Core Long Solenoid: Center vs End Field Calculation
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A closely wound cylindrical solenoid has length <InlineMath math="L = 80.0\text{ cm} = 0.800\text{ m}" />, diameter <InlineMath math="D = 4.00\text{ cm}" /> (radius <InlineMath math="R = 2.00\text{ cm}" />), and total turns <InlineMath math="N = 1600" />. It carries a steady direct current <InlineMath math="I = 3.50\text{ A}" /> in air (<InlineMath math="\mu_r = 1" />). Calculate:
              (a) the turns per unit length <InlineMath math="n" />,
              (b) the magnetic field at the geometric center of the solenoid, and
              (c) the magnetic field at the center of one of the open circular ends of the solenoid.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="L = 0.800\text{ m}" />, <InlineMath math="N = 1600" />, <InlineMath math="I = 3.50\text{ A}" />, <InlineMath math="\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}" />. Aspect ratio <InlineMath math="L/D = 80/4 = 20 \gg 1" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                For a long solenoid (<InlineMath math="L \gg R" />), the turn density is <InlineMath math="n = N/L" />. At the geometric center, the magnetic field is uniform: <InlineMath math="B_{\text{center}} = \mu_0 n I" />. At the open ends, half of the magnetic flux lines diverge laterally out of the winding envelope; by linear superposition of two semi-infinite solenoids, the end field is exactly half the interior field: <InlineMath math="B_{\text{end}} = \frac{1}{2}\mu_0 n I" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="n = \frac{N}{L}, \qquad B_{\text{center}} = \mu_0 n I, \qquad B_{\text{end}} = \frac{1}{2} B_{\text{center}} = \frac{1}{2} \mu_0 n I" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="n = \frac{1600\text{ turns}}{0.800\text{ m}} = 2000\text{ turns/m}" />
              <BlockMath math="B_{\text{center}} = (4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(2000\text{ m}^{-1})(3.50\text{ A})" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="B_{\text{center}} = 4\pi \times 10^{-7} \times 7000 = 2.80\pi \times 10^{-3}\text{ T} \approx 8.796 \times 10^{-3}\text{ T} \approx 8.80\text{ mT}" />
              <BlockMath math="B_{\text{end}} = \frac{8.796 \times 10^{-3}\text{ T}}{2} \approx 4.398 \times 10^{-3}\text{ T} \approx 4.40\text{ mT}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Turn Density: <InlineMath math="n = 2000\text{ turns/m}" /></div>
                <div>• Center Field: <InlineMath math="B_{\text{center}} \approx 8.80\text{ mT}" /></div>
                <div>• End Field: <InlineMath math="B_{\text{end}} \approx 4.40\text{ mT}" /> (<InlineMath math="50.0\%" /> of interior field)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                The factor of <InlineMath math="1/2" /> at the boundary is an exact geometric consequence of flux continuity: placing two identical semi-infinite solenoids end-to-end forms an infinite solenoid, so each half contributes exactly half of the total axial field.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 6.2 — Toroidal Coil: Radial Field Gradient & Inner/Outer Asymmetry
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A toroidal coil has an inner radius <InlineMath math="r_1 = 15.0\text{ cm} = 0.150\text{ m}" /> and an outer radius <InlineMath math="r_2 = 25.0\text{ cm} = 0.250\text{ m}" />. It is wound closely with <InlineMath math="N = 1200\text{ turns}" /> of insulated wire carrying steady current <InlineMath math="I = 2.50\text{ A}" />. Calculate the magnetic field:
              (a) at the inner radius <InlineMath math="r_1" />,
              (b) at the mean radius <InlineMath math="r_{\text{avg}} = 20.0\text{ cm}" />, and
              (c) at the outer radius <InlineMath math="r_2" />.
              Also determine the field in the central open donut hole at <InlineMath math="r = 10.0\text{ cm}" />.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="r_1 = 0.150\text{ m}" />, <InlineMath math="r_2 = 0.250\text{ m}" />, <InlineMath math="N = 1200" />, <InlineMath math="I = 2.50\text{ A}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Construct a circular Amperian loop of radius <InlineMath math="r" /> concentric with the toroid. By axial symmetry, <InlineMath math="B(2\pi r) = \mu_0 I_{\text{encl}}" />.
                In the central hole (<InlineMath math="r < r_1" />), no current is enclosed: <InlineMath math="I_{\text{encl}} = 0 \implies B \equiv 0" />.
                Inside the toroidal core (<InlineMath math="r_1 \le r \le r_2" />), the loop threads all <InlineMath math="N" /> turns: <InlineMath math="I_{\text{encl}} = N I \implies B(r) = \frac{\mu_0 N I}{2\pi r}" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulation
              </p>
              <BlockMath math="B(r) = \frac{\mu_0 N I}{2\pi r}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Pre-calculate the constant numerator factor:
              </p>
              <BlockMath math="\frac{\mu_0 N I}{2\pi} = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(1200)(2.50\text{ A})}{2\pi} = 2 \times 10^{-7} \times 3000 = 6.00 \times 10^{-4}\text{ T}\cdot\text{m}" />
              <BlockMath math="B(r_1) = \frac{6.00 \times 10^{-4}\text{ T}\cdot\text{m}}{0.150\text{ m}}, \qquad B(r_{\text{avg}}) = \frac{6.00 \times 10^{-4}\text{ T}\cdot\text{m}}{0.200\text{ m}}, \qquad B(r_2) = \frac{6.00 \times 10^{-4}\text{ T}\cdot\text{m}}{0.250\text{ m}}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="B(r_1) = 4.00 \times 10^{-3}\text{ T} = 4.00\text{ mT}" />
              <BlockMath math="B(r_{\text{avg}}) = 3.00 \times 10^{-3}\text{ T} = 3.00\text{ mT}" />
              <BlockMath math="B(r_2) = 2.40 \times 10^{-3}\text{ T} = 2.40\text{ mT}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• In Central Hole (<InlineMath math="r = 10.0\text{ cm}" />): <InlineMath math="B \equiv 0.00\text{ T}" /></div>
                <div>• Inner Rim (<InlineMath math="r_1 = 15.0\text{ cm}" />): <InlineMath math="B = 4.00\text{ mT}" /></div>
                <div>• Mean Radius (<InlineMath math="r_{\text{avg}} = 20.0\text{ cm}" />): <InlineMath math="B = 3.00\text{ mT}" /></div>
                <div>• Outer Rim (<InlineMath math="r_2 = 25.0\text{ cm}" />): <InlineMath math="B = 2.40\text{ mT}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Unlike a long straight solenoid, a toroid's field is strictly non-uniform across its cross-section: it falls off as <InlineMath math="1/r" />. The inner edge experiences a field <InlineMath math="1.67\times" /> higher than the outer edge. To achieve approximate cross-sectional uniformity in tokamak fusion reactors and toroidal transformers, engineers design thin rings where <InlineMath math="(r_2 - r_1) \ll r_{\text{avg}}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 6.3 — Ferromagnetic Soft-Iron Core Solenoid Amplification
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER Track
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> The solenoid from Example 6.1 (<InlineMath math="n = 2000\text{ m}^{-1}, I = 3.50\text{ A}" />) is inserted with an annealed soft iron core of relative magnetic permeability <InlineMath math="\mu_r = 850" />. Assuming linear magnetic response below saturation, calculate:
              (a) the magnetizing field intensity <InlineMath math="H" /> inside the core,
              (b) the enhanced magnetic flux density <InlineMath math="B" />, and
              (c) the magnetization <InlineMath math="M" /> of the iron core material.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="n = 2000\text{ m}^{-1}" />, <InlineMath math="I = 3.50\text{ A}" />, <InlineMath math="\mu_r = 850" />, <InlineMath math="B_0 = 8.796\text{ mT}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The auxiliary magnetic field <InlineMath math="H" /> depends exclusively on the free conduction current in the windings: <InlineMath math="H = n I" />. In the presence of a linear magnetic medium, the total flux density is scaled by relative permeability: <InlineMath math="B = \mu H = \mu_r \mu_0 H = \mu_r B_0" />. The magnetization represents the magnetic dipole moment per unit volume: <InlineMath math="M = (\mu_r - 1) H = \chi_m H" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="H = n I, \qquad B = \mu_r \mu_0 n I = \mu_r B_0, \qquad M = (\mu_r - 1) H" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="H = (2000\text{ m}^{-1})(3.50\text{ A}) = 7000\text{ A/m}" />
              <BlockMath math="B = 850 \times (8.796 \times 10^{-3}\text{ T})" />
              <BlockMath math="M = (850 - 1)(7000\text{ A/m}) = 849 \times 7000\text{ A/m}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="B = 850 \times (8.796 \times 10^{-3}\text{ T}) \approx 7.477\text{ T}" />
              <BlockMath math="M = 849 \times 7000\text{ A/m} \approx 5.943 \times 10^6\text{ A/m}" />
              <p className="text-xs sm:text-sm text-slate-300">
                <em>Physical note on saturation:</em> In laboratory practice, commercial iron saturates magnetically between <InlineMath math="1.8\text{ T}" /> and <InlineMath math="2.1\text{ T}" /> (<InlineMath math="B_{\text{sat}} \approx 2.0\text{ T}" />). Therefore, at <InlineMath math="H = 7000\text{ A/m}" />, the actual physical field will cap near saturation (<InlineMath math="\approx 2.0\text{ T}" />) due to domain alignment exhaustion.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Magnetizing Intensity: <InlineMath math="H = 7000\text{ A/m}" /> (independent of core material)</div>
                <div>• Linear Theoretical Flux Density: <InlineMath math="B = 7.48\text{ T}" /> (amplified 850-fold over air)</div>
                <div>• Core Magnetization: <InlineMath math="M = 5.94 \times 10^6\text{ A/m}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                The massive flux enhancement arises because the external field induces almost complete macroscopic alignment of the electron spin magnetic dipole moments within ferromagnetic domains, turning the solenoid into a powerful electromagnet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 09: Common Misconceptions ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <HelpCircle className="w-4 h-4" />
          <span>Section 09 • Misconception Analysis</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Common Student Pitfalls
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "A solenoid of larger diameter produces a weaker central magnetic field."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> For an ideal long solenoid (<InlineMath math="L \gg R" />), the formula <InlineMath math="B = \mu_0 n I" /> does not contain radius <InlineMath math="R" /> anywhere! A solenoid of radius 5 cm and a solenoid of radius 50 cm have the EXACT same internal field strength, provided they share the same turn density <InlineMath math="n" /> and current <InlineMath math="I" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "The magnetic field inside a toroid is strictly uniform across its cross-section."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> Inside a toroid, <InlineMath math="B(r) = \frac{\mu_0 N I}{2\pi r}" />. Because <InlineMath math="r" /> is the radial distance from the central axis of the doughnut, the field is slightly stronger near the inner radius and weaker near the outer radius (<InlineMath math="B \propto 1/r" />). It is uniform only if the cross-sectional thickness is negligible compared to the mean ring radius.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 10: Module Synthesis & Key Equations ── */}
      <section className="space-y-4 border-t border-white/10 pt-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 10 • Module Synthesis & Key Equations</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading tracking-tight">
          Module 06 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Ideal Long Solenoid
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B = \mu_0 n I = \mu_0 \frac{N}{L} I" />
            </div>
            <p className="text-slate-400 text-[11px]">Uniform interior axial field; independent of radius R.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Solenoid End Field
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{end}} = \frac{1}{2}\mu_0 n I = \frac{1}{2}B_{\text{center}}" />
            </div>
            <p className="text-slate-400 text-[11px]">Drops by 50% due to loss of one-sided current turns.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Toroidal Solenoid Field
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{toroid}} = \frac{\mu_0 N I}{2\pi r}" />
            </div>
            <p className="text-slate-400 text-[11px]">Endless circular ring; field completely confined to core.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Ferromagnetic Core
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B = \mu_r \mu_0 n I" />
            </div>
            <p className="text-slate-400 text-[11px]">Domain alignment amplifies field by relative permeability.</p>
          </div>
        </div>
      </section>
    </article>
  );
};
