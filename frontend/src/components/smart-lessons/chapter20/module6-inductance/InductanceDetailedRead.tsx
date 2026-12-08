import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { InductanceLab } from './InductanceLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Layers, Zap, Flame, Clock } from 'lucide-react';

export const InductanceDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Layers className="w-4 h-4" />
          <span>Module 06 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Self-Inductance, Mutual Inductance and Stored Energy
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          Electromagnetic inertia in electrical circuits: self-inductance of solenoids, back-EMF, stored magnetic field energy density, mutual inductive coupling between coaxial coils, and the transient exponential response of series RL circuits.
        </p>
      </div>

      {/* Section 01: Physical Motivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Motivation: Electromagnetic Inertia</h2>
        </div>
        <p>
          In classical mechanics, Newton’s first law states that massive objects resist any change in their state of motion. A heavy train cannot start moving instantaneously, nor can it stop on a dime; its mass <InlineMath math="m" /> acts as an <em>inertia</em> resisting acceleration (<InlineMath math="F = m\frac{dv}{dt}" />).
        </p>
        <p>
          In electrical circuits, <strong>inductance plays the exact same role as mechanical mass</strong>. An electric current cannot jump instantaneously from zero to a finite value under a finite voltage, nor can it vanish discontinuously without creating an enormous inductive spark.
        </p>
        <div className="p-4 rounded-xl bg-slate-900 border-l-4 border-amber-400 text-slate-200 text-xs sm:text-sm space-y-1.5">
          <p className="font-bold text-amber-300 uppercase tracking-wide">The Mechanical Analogy:</p>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1 text-slate-300">
            <div>• Mass (<InlineMath math="m" />) ↔ Self-Inductance (<InlineMath math="L" />)</div>
            <div>• Velocity (<InlineMath math="v" />) ↔ Electric Current (<InlineMath math="I" />)</div>
            <div>• Force (<InlineMath math="F = m\frac{dv}{dt}" />) ↔ Back-EMF (<InlineMath math="\mathcal{E}_L = -L\frac{dI}{dt}" />)</div>
            <div>• Kinetic Energy (<InlineMath math="\frac{1}{2}mv^2" />) ↔ Magnetic Energy (<InlineMath math="\frac{1}{2}LI^2" />)</div>
          </div>
        </div>
      </section>

      {/* Section 02: Self-Inductance */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Self-Induction and Self-Inductance (<InlineMath math="L" />)</h2>
        </div>
        <p>
          When an electric current <InlineMath math="I" /> flows through any circuit or coil, it generates a magnetic field in its surrounding space. This magnetic field threads through the circuit's own turns, creating a self-linked magnetic flux <InlineMath math="\Phi_B" />.
        </p>
        <p>
          For linear magnetic media (vacuum, air, non-ferromagnetic materials), the magnetic field is strictly proportional to current (<InlineMath math="B \propto I" />). Therefore, the total magnetic flux linkage <InlineMath math="\lambda = N\Phi_B" /> is directly proportional to current:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\lambda = N\Phi_B = L I \implies L = \frac{N\Phi_B}{I} = \frac{\lambda}{I}" />
          <p className="text-xs text-slate-400 mt-1">
            The constant of proportionality <InlineMath math="L" /> is called the <strong>coefficient of self-inductance</strong> (or simply <strong>self-inductance</strong>).
          </p>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Self-Induced Back-EMF
        </h3>
        <p>
          If the current <InlineMath math="I(t)" /> varies in time, the self-flux changes, invoking Faraday’s law of induction. An electromotive force is induced in the coil:
        </p>
        <div className="bg-slate-900 border-2 border-amber-500/40 p-4 rounded-xl text-center">
          <BlockMath math="\mathcal{E}_L = -\frac{d\lambda}{dt} = -L\frac{dI}{dt}" />
          <p className="text-xs text-amber-300 mt-1 font-semibold">
            The Self-Induced Back-EMF Equation
          </p>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          The negative sign represents Lenz’s law: if <InlineMath math="I" /> is increasing (<InlineMath math="dI/dt > 0" />), <InlineMath math="\mathcal{E}_L" /> opposes current growth (acting as a counter-voltage). If <InlineMath math="I" /> is decreasing (<InlineMath math="dI/dt < 0" />), <InlineMath math="\mathcal{E}_L" /> supports the current, attempting to sustain it.
        </p>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          SI Unit and Dimensional Analysis of Inductance
        </h3>
        <p>
          The SI unit of inductance is the <strong>Henry (H)</strong>, named in honor of Joseph Henry:
        </p>
        <BlockMath math="1\text{ H} = 1\frac{\text{Wb}}{\text{A}} = 1\frac{\text{V}\cdot\text{s}}{\text{A}} = 1\ \Omega\cdot\text{s} = 1\frac{\text{J}}{\text{A}^2} = 1\text{ kg}\cdot\text{m}^2\cdot\text{s}^{-2}\cdot\text{A}^{-2}" />
        <p className="text-xs text-slate-400">
          Dimensional formula: <InlineMath math="[L] = [M^1 L^2 T^{-2} A^{-2}]" />.
        </p>
      </section>

      {/* Section 03: Solenoid Inductance */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — Self-Inductance of an Ideal Long Solenoid</h2>
        </div>
        <p>
          Let us derive the self-inductance of an ideal long cylindrical solenoid of length <InlineMath math="\ell" />, cross-sectional area <InlineMath math="A" />, and total turns <InlineMath math="N" />, filled with a core of relative permeability <InlineMath math="\mu_r" />:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2 text-xs sm:text-sm text-slate-300">
          <p><strong>Step 1 — Internal magnetic field:</strong> By Ampere's law, the uniform axial field inside a long solenoid with turn density <InlineMath math="n = N/\ell" /> is:</p>
          <div className="bg-slate-950 p-2 rounded border border-slate-850 font-mono text-amber-300 text-center">
            <InlineMath math="B = \mu_0 \mu_r n I = \mu_0 \mu_r \frac{N}{\ell}I" />
          </div>

          <p><strong>Step 2 — Magnetic flux through one turn:</strong></p>
          <div className="bg-slate-950 p-2 rounded border border-slate-850 font-mono text-amber-300 text-center">
            <InlineMath math="\Phi_B = B A = \mu_0 \mu_r \frac{N}{\ell} I A" />
          </div>

          <p><strong>Step 3 — Total flux linkage (<InlineMath math="\lambda" />) for <InlineMath math="N" /> turns:</strong></p>
          <div className="bg-slate-950 p-2 rounded border border-slate-850 font-mono text-amber-300 text-center">
            <InlineMath math="\lambda = N \Phi_B = N \left( \mu_0 \mu_r \frac{N}{\ell} I A \right) = \mu_0 \mu_r \frac{N^2 A}{\ell} I" />
          </div>

          <p><strong>Step 4 — Evaluate self-inductance (<InlineMath math="L = \lambda/I" />):</strong></p>
          <div className="bg-slate-950 p-3 rounded border border-emerald-500/40 font-mono text-emerald-400 font-bold text-center text-sm">
            <InlineMath math="L = \mu_0 \mu_r \frac{N^2 A}{\ell} = \mu_0 \mu_r n^2 A \ell = \mu_0 \mu_r n^2 V_{\text{core}}" />
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs sm:text-sm">
          <span className="font-bold text-amber-300 block mb-0.5">Critical Observation for IISER IAT:</span>
          Inductance is purely a <strong>geometric and material property</strong>! It depends on <InlineMath math="N^2" />, core area <InlineMath math="A" />, length <InlineMath math="\ell" />, and core permeability <InlineMath math="\mu_r" />. It is completely independent of current <InlineMath math="I" /> (for linear cores). If you double the number of turns on the same former, inductance increases by a factor of <strong>4</strong>!
        </div>
      </section>

      {/* Section 04: Mutual Induction */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Mutual Induction and Mutual Inductance (<InlineMath math="M" />)</h2>
        </div>
        <p>
          When two conducting circuits (coils 1 and 2) are placed near each other, current <InlineMath math="I_1" /> in the primary coil establishes a magnetic field that links through the turns of the secondary coil. The flux linkage <InlineMath math="\lambda_2 = N_2 \Phi_{21}" /> in coil 2 is directly proportional to current <InlineMath math="I_1" />:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\lambda_2 = N_2 \Phi_{21} = M_{21} I_1 \implies M_{21} = \frac{N_2 \Phi_{21}}{I_1}" />
        </div>
        <p>
          By Faraday’s law, if primary current <InlineMath math="I_1" /> varies with time, the EMF induced in the secondary coil is:
        </p>
        <div className="bg-slate-900 border-2 border-cyan-500/40 p-4 rounded-xl text-center">
          <BlockMath math="\mathcal{E}_2 = -M\frac{dI_1}{dt}" />
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Reciprocity Theorem
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          A fundamental theorem of electromagnetism states that for any two linear passive coils in any geometry:
        </p>
        <BlockMath math="M_{12} = M_{21} = M" />
        <p className="text-xs text-slate-400">
          The mutual inductance of coil 1 with respect to coil 2 is identically equal to the mutual inductance of coil 2 with respect to coil 1!
        </p>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Mutual Inductance of Two Coaxial Solenoids
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          Consider two long coaxial solenoids of length <InlineMath math="\ell" />. Let the inner solenoid 1 have radius <InlineMath math="r_1" /> and turn density <InlineMath math="n_1" />. Let the outer solenoid 2 have radius <InlineMath math="r_2" /> (<InlineMath math="r_2 > r_1" />) and turn density <InlineMath math="n_2" />.
        </p>
        <p className="text-xs sm:text-sm text-slate-300">
          When current <InlineMath math="I_1" /> flows in the inner solenoid, it produces internal field <InlineMath math="B_1 = \mu_0 n_1 I_1" /> confined to area <InlineMath math="A_1 = \pi r_1^2" />. The flux linking each turn of the outer solenoid is <InlineMath math="\Phi_{21} = B_1 A_1 = \mu_0 n_1 I_1 (\pi r_1^2)" />.
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center text-amber-300 font-mono text-sm">
          <BlockMath math="M = \mu_0 \mu_r n_1 n_2 \pi r_1^2 \ell" />
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Note that the <strong>smaller inner radius <InlineMath math="r_1" /></strong> dictates the mutual inductance, because the magnetic field outside the inner solenoid is zero!
          </p>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Coupling Coefficient (<InlineMath math="k" />)
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          The fraction of magnetic flux linking two coils is parameterized by the dimensionless <strong>coupling coefficient</strong> <InlineMath math="k" />:
        </p>
        <BlockMath math="M = k\sqrt{L_1 L_2} \quad (0 \le k \le 1)" />
        <ul className="list-disc list-inside text-xs sm:text-sm text-slate-400 space-y-1">
          <li><InlineMath math="k = 1" />: Ideal tight coupling (100% of flux produced by coil 1 links coil 2, e.g. wound together on an iron core).</li>
          <li><InlineMath math="k = 0" />: Orthogonal or infinitely separated coils (zero mutual flux).</li>
        </ul>
      </section>

      {/* Section 05: Energy Stored in an Inductor */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Energy Stored in an Inductor &amp; Magnetic Energy Density</h2>
        </div>
        <p>
          To establish a current <InlineMath math="I" /> in an inductor, work must be done by an external electrical source to overcome the self-induced back-EMF <InlineMath math="|\mathcal{E}_L| = L\frac{dI}{dt}" />.
        </p>
        <p>
          The instantaneous electrical power supplied to oppose the back-EMF is <InlineMath math="P = |\mathcal{E}_L| I = L I \frac{dI}{dt}" />. The work done in time <InlineMath math="dt" /> is:
        </p>
        <BlockMath math="dW = P\,dt = \left( L I \frac{dI}{dt} \right) dt = L I\,dI" />
        <p>
          Integrating from zero current to final steady current <InlineMath math="I" />:
        </p>
        <div className="bg-slate-900 border-2 border-emerald-500/40 p-4 rounded-xl text-center">
          <BlockMath math="U_B = \int_0^I L I'\,dI' = \frac{1}{2}LI^2" />
          <p className="text-xs text-emerald-300 mt-1 font-semibold">
            Magnetic Potential Energy Stored in an Inductor (Joules)
          </p>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Magnetic Energy Density in Space (<InlineMath math="u_B" />)
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          Where is this energy stored? It is stored in the <strong>magnetic field</strong> itself. Substituting <InlineMath math="L = \mu_0 n^2 A\ell" /> and <InlineMath math="I = \frac{B}{\mu_0 n}" /> into <InlineMath math="U_B = \frac{1}{2}LI^2" />:
        </p>
        <BlockMath math="U_B = \frac{1}{2}\left(\mu_0 n^2 A\ell\right)\left(\frac{B}{\mu_0 n}\right)^2 = \frac{1}{2}\frac{B^2}{\mu_0}(A\ell) = \left(\frac{B^2}{2\mu_0}\right) V_{\text{core}}" />
        <p>
          Dividing by core volume <InlineMath math="V = A\ell" /> gives the <strong>magnetic energy density</strong>:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center text-amber-300 font-mono text-sm">
          <InlineMath math="u_B = \frac{B^2}{2\mu_0\mu_r} \quad (\text{in J/m}^3)" />
        </div>
        <p className="text-xs text-slate-400 text-center">
          Compare with electrostatic energy density: <InlineMath math="u_E = \frac{1}{2}\varepsilon_0 E^2" />!
        </p>
      </section>

      {/* Section 06: Series RL Circuit Transients */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Clock className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Series RL Circuit Transients (High-Yield IISER IAT Core)</h2>
        </div>
        <p>
          Consider an inductor <InlineMath math="L" /> connected in series with a resistor <InlineMath math="R" /> and a DC battery <InlineMath math="V_0" /> with a switch. Applying Kirchhoff’s loop rule around the circuit:
        </p>
        <BlockMath math="V_0 - I R - L\frac{dI}{dt} = 0 \implies L\frac{dI}{dt} + R I = V_0" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {/* Growth */}
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm font-heading text-emerald-400">
              1. Current Growth (Switch Closed at t = 0)
            </h3>
            <p className="text-xs text-slate-300">
              Integrating with initial condition <InlineMath math="I(0) = 0" />:
            </p>
            <div className="bg-slate-950 p-2.5 rounded border border-slate-850 font-mono text-amber-300 text-xs text-center">
              <InlineMath math="I(t) = \frac{V_0}{R}\left(1 - e^{-t/\tau}\right) = I_0\left(1 - e^{-t/\tau}\right)" />
            </div>
            <p className="text-xs text-slate-400">
              where <InlineMath math="\tau = \frac{L}{R}" /> is the <strong>inductive time constant</strong>.
            </p>
          </div>

          {/* Decay */}
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm font-heading text-rose-400">
              2. Current Decay (Battery Shorted at t = 0)
            </h3>
            <p className="text-xs text-slate-300">
              Current decays exponentially from initial <InlineMath math="I_0" />:
            </p>
            <div className="bg-slate-950 p-2.5 rounded border border-slate-850 font-mono text-amber-300 text-xs text-center">
              <InlineMath math="I(t) = I_0 e^{-t/\tau}" />
            </div>
            <p className="text-xs text-slate-400">
              After time <InlineMath math="t = \tau" />, current falls to <InlineMath math="1/e \approx 36.8\%" /> of its initial value.
            </p>
          </div>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Golden Rules for Solving RL Circuit Problems in IISER IAT
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-slate-800 text-xs sm:text-sm my-2">
            <thead>
              <tr className="bg-slate-900 text-slate-200">
                <th className="border border-slate-800 p-2.5">Time Instant</th>
                <th className="border border-slate-800 p-2.5">Inductor Equivalent Behavior</th>
                <th className="border border-slate-800 p-2.5">Inductor Current (<InlineMath math="I_L" />)</th>
                <th className="border border-slate-800 p-2.5">Inductor Voltage (<InlineMath math="V_L" />)</th>
              </tr>
            </thead>
            <tbody className="text-slate-300 font-mono text-xs">
              <tr className="border border-slate-800/60 bg-slate-950/40">
                <td className="border border-slate-800 p-2.5 font-bold text-amber-400">t = 0⁺ (Just after switch)</td>
                <td className="border border-slate-800 p-2.5 text-rose-300">OPEN CIRCUIT (Infinite resistance)</td>
                <td className="border border-slate-800 p-2.5 text-white">I = 0</td>
                <td className="border border-slate-800 p-2.5 text-white">V_L = V_0 (Full battery voltage)</td>
              </tr>
              <tr className="border border-slate-800/60">
                <td className="border border-slate-800 p-2.5 font-bold text-emerald-400">t → ∞ (Steady State)</td>
                <td className="border border-slate-800 p-2.5 text-emerald-300">SHORT CIRCUIT (Zero resistance wire)</td>
                <td className="border border-slate-800 p-2.5 text-white">I = V_0 / R</td>
                <td className="border border-slate-800 p-2.5 text-white">V_L = 0</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 07: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Interactive Laboratory: Inductor &amp; Transient Simulator</h2>
        </div>
        <p className="text-sm text-slate-300">
          Toggle between Self-Inductance, Mutual Coupling, and RL Transient modes below to explore the formulas and live exponential responses dynamically.
        </p>
        <InductanceLab />
      </section>

      {/* Section 08: Fully Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 08 — Fully Solved Instructional Teaching Examples</h2>
        </div>

        {/* Example 6.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 6.1 • Solenoid Inductance, Energy &amp; Back-EMF
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Solenoid Physics
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              An air-core solenoid of length <InlineMath math="\ell = 80.0\text{ cm}" /> has a circular cross-section of radius <InlineMath math="r = 2.50\text{ cm}" /> and is wound uniformly with <InlineMath math="N = 1200" /> turns. (a) Calculate its self-inductance <InlineMath math="L" />. (b) Calculate the magnetic energy stored in the solenoid when carrying a current of <InlineMath math="I = 4.0\text{ A}" />. (c) If the current is interrupted and falls to zero at a constant rate of <InlineMath math="|dI/dt| = 250\text{ A/s}" />, find the induced back-EMF across the solenoid.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Length: <InlineMath math="\ell = 0.800\text{ m}" /></p>
            <p>• Radius: <InlineMath math="r = 0.0250\text{ m}" /></p>
            <p>• Area: <InlineMath math="A = \pi r^2 = \pi (0.0250)^2 = 6.25\pi \times 10^{-4}\text{ m}^2 \approx 1.9635 \times 10^{-3}\text{ m}^2" /></p>
            <p>• Turns: <InlineMath math="N = 1200" /></p>
            <p>• Permeability: <InlineMath math="\mu_0 = 4\pi \times 10^{-7}\text{ H/m}, \quad \mu_r = 1.0" /></p>
            <p>• Steady current: <InlineMath math="I = 4.0\text{ A}" /></p>
            <p>• Rate of current decrease: <InlineMath math="dI/dt = -250\text{ A/s}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Evaluate self-inductance <InlineMath math="L" />:</strong></p>
            <BlockMath math="L = \mu_0 \frac{N^2 A}{\ell} = \frac{(4\pi \times 10^{-7})(1200)^2 (6.25\pi \times 10^{-4})}{0.800}" />
            <BlockMath math="L = \frac{(4\pi \times 10^{-7})(1.44 \times 10^6)(1.9635 \times 10^{-3})}{0.800} = \frac{3.553 \times 10^{-3}}{0.800} = 4.44 \times 10^{-3}\text{ H} = 4.44\text{ mH}" />
            <p><strong>Step 2 — Evaluate stored magnetic energy:</strong></p>
            <BlockMath math="U_B = \frac{1}{2} L I^2 = \frac{1}{2}(4.441 \times 10^{-3}\text{ H})(4.0\text{ A})^2 = \frac{1}{2}(4.441 \times 10^{-3})(16.0) = 35.53 \times 10^{-3}\text{ J} = 35.5\text{ mJ}" />
            <p><strong>Step 3 — Evaluate induced back-EMF:</strong></p>
            <BlockMath math="\mathcal{E}_L = -L\frac{dI}{dt} = -(4.441 \times 10^{-3}\text{ H})(-250\text{ A/s}) = +1.11\text{ V}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            (a) <InlineMath math="L = 4.44\text{ mH}" />, (b) <InlineMath math="U_B = 35.5\text{ mJ}" />, and (c) <InlineMath math="\mathcal{E}_L = +1.11\text{ V}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> The positive sign in part (c) means the back-EMF points in the direction of the collapsing current, attempting to prevent the current from dying out.
          </p>
        </div>

        {/* Example 6.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 6.2 • Mutual Inductance of Concentric Coplanar Loops
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              IISER Classic • Derivation &amp; Reciprocity
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A tiny circular conducting loop of radius <InlineMath math="r_1 = 2.0\text{ cm}" /> is placed at the center of a much larger coplanar circular loop of radius <InlineMath math="r_2 = 25.0\text{ cm}" /> (<InlineMath math="r_1 \ll r_2" />). (a) Derive an analytical expression for the mutual inductance <InlineMath math="M" /> of this pair of loops. (b) Calculate the numerical value of <InlineMath math="M" />.
            </p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Strategic application of the Reciprocity Theorem:</strong></p>
            <p>Calculating the flux through the large loop due to current in the small loop is mathematically complex because the dipole field varies over the area. However, by the <strong>Reciprocity Theorem (<InlineMath math="M_{12} = M_{21}" />)</strong>, we can instead imagine sending current <InlineMath math="I_2" /> through the <em>large loop</em> and calculating the resulting flux <InlineMath math="\Phi_{12}" /> through the small loop!</p>
            <p><strong>Step 2 — Magnetic field at center of large loop:</strong></p>
            <BlockMath math="B_2 = \frac{\mu_0 I_2}{2 r_2}" />
            <p><strong>Step 3 — Flux through the small loop:</strong></p>
            <p>Because <InlineMath math="r_1 \ll r_2" />, the field <InlineMath math="B_2" /> is virtually uniform across the tiny area <InlineMath math="A_1 = \pi r_1^2" /> of the inner loop:</p>
            <BlockMath math="\Phi_{12} = B_2 A_1 = \left( \frac{\mu_0 I_2}{2 r_2} \right) (\pi r_1^2) = \frac{\mu_0 \pi r_1^2}{2 r_2} I_2" />
            <p><strong>Step 4 — Extract mutual inductance (<InlineMath math="M = \Phi_{12} / I_2" />):</strong></p>
            <BlockMath math="M = \frac{\mu_0 \pi r_1^2}{2 r_2}" />
            <p><strong>Step 5 — Numerical evaluation:</strong></p>
            <BlockMath math="M = \frac{(4\pi \times 10^{-7})\pi (0.020)^2}{2(0.250)} = \frac{4\pi^2 \times 10^{-7} \times 4.0 \times 10^{-4}}{0.500} = \frac{1.5791 \times 10^{-9}}{0.500} = 3.16 \times 10^{-9}\text{ H} = 3.16\text{ nH}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            (a) <InlineMath math="M = \frac{\mu_0 \pi r_1^2}{2 r_2}" />, and (b) <InlineMath math="M = 3.16\text{ nH}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that <InlineMath math="M \propto r_1^2 / r_2" />. The area of the small loop (<InlineMath math="\pi r_1^2" />) controls how many field lines are captured, while the perimeter of the large loop (<InlineMath math="2 r_2" />) sets the field strength.
          </p>
        </div>

        {/* Example 6.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 6.3 • RL Transient &amp; Rate of Current Growth
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Differential Equation
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A coil of inductance <InlineMath math="L = 2.50\text{ H}" /> and resistance <InlineMath math="R = 10.0\ \Omega" /> is connected across a <InlineMath math="V_0 = 50.0\text{ V}" /> ideal DC battery at <InlineMath math="t = 0" />. Determine: (a) the time constant <InlineMath math="\tau" />, (b) the initial rate of current growth <InlineMath math="(dI/dt)_{t=0}" />, (c) the rate of current growth at the instant when the current has reached <InlineMath math="I = 2.00\text{ A}" />, and (d) the current at time <InlineMath math="t = \tau" />.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Inductance: <InlineMath math="L = 2.50\text{ H}" /></p>
            <p>• Resistance: <InlineMath math="R = 10.0\ \Omega" /></p>
            <p>• Voltage: <InlineMath math="V_0 = 50.0\text{ V}" /></p>
            <p>• Steady-state current: <InlineMath math="I_0 = V_0 / R = 50.0 / 10.0 = 5.00\text{ A}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Calculate inductive time constant (<InlineMath math="\tau" />):</strong></p>
            <BlockMath math="\tau = \frac{L}{R} = \frac{2.50\text{ H}}{10.0\ \Omega} = 0.250\text{ s} = 250\text{ ms}" />

            <p><strong>Step 2 — Initial rate of current growth at <InlineMath math="t = 0" />:</strong></p>
            <p>At <InlineMath math="t = 0" />, <InlineMath math="I = 0" />, so <InlineMath math="IR = 0" />. Kirchhoff's loop equation <InlineMath math="V_0 - IR - L(dI/dt) = 0" /> simplifies to:</p>
            <BlockMath math="\left.\frac{dI}{dt}\right|_{t=0} = \frac{V_0}{L} = \frac{50.0\text{ V}}{2.50\text{ H}} = 20.0\text{ A/s}" />

            <p><strong>Step 3 — Rate of current growth when <InlineMath math="I = 2.00\text{ A}" />:</strong></p>
            <BlockMath math="L\frac{dI}{dt} = V_0 - IR = 50.0 - (2.00\text{ A})(10.0\ \Omega) = 50.0 - 20.0 = 30.0\text{ V}" />
            <BlockMath math="\frac{dI}{dt} = \frac{30.0\text{ V}}{2.50\text{ H}} = 12.0\text{ A/s}" />

            <p><strong>Step 4 — Current at <InlineMath math="t = \tau" />:</strong></p>
            <BlockMath math="I(\tau) = I_0(1 - e^{-1}) = 5.00(1 - 0.3679) = 5.00(0.6321) = 3.16\text{ A}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            (a) <InlineMath math="\tau = 0.250\text{ s}" />, (b) <InlineMath math="(dI/dt)_0 = 20.0\text{ A/s}" />, (c) <InlineMath math="dI/dt = 12.0\text{ A/s}" /> at <InlineMath math="I = 2\text{ A}" />, and (d) <InlineMath math="I(\tau) = 3.16\text{ A}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that as current grows, the voltage drop across the resistor (<InlineMath math="IR" />) increases, leaving less remaining voltage across the inductor (<InlineMath math="V_L = V_0 - IR" />). Consequently, the rate of current growth decreases continuously from its initial maximum of <InlineMath math="20\text{ A/s}" /> down towards zero.
          </p>
        </div>
      </section>

      {/* Section 09: Misconceptions and Exam Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 09 — Common Misconceptions &amp; IISER IAT Conceptual Traps</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-900 border-l-4 border-rose-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-rose-300 font-heading">
              Trap 1: The "N vs. n" Solenoid Inductance Trap
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Error:</strong> Writing <InlineMath math="L = \mu_0 N^2 A \ell" />.<br />
              <strong>Correction:</strong> If written with <em>total turns</em> <InlineMath math="N" />, length <InlineMath math="\ell" /> is in the <strong>denominator</strong>: <InlineMath math="L = \mu_0 \frac{N^2 A}{\ell}" />. If written with <em>turn density</em> <InlineMath math="n = N/\ell" />, length is in the <strong>numerator</strong>: <InlineMath math="L = \mu_0 n^2 A \ell" />.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Trap 2: Coaxial Solenoids Radius Confusion
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Error:</strong> Using the outer solenoid radius <InlineMath math="r_2" /> in <InlineMath math="M = \mu_0 n_1 n_2 \pi r^2 \ell" />.<br />
              <strong>Correction:</strong> The magnetic field produced by the inner solenoid is confined exclusively to its own cross-section <InlineMath math="\pi r_1^2" />. The space between <InlineMath math="r_1" /> and <InlineMath math="r_2" /> has zero field. Therefore, the common flux linking the coils is strictly determined by the <strong>smaller inner radius <InlineMath math="r_1" /></strong>!
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-cyan-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Trap 3: Forgetting Inductor behavior at t = 0⁺
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> In multi-loop DC circuit networks, immediately after closing a switch (<InlineMath math="t = 0^+" />), replace every inductor with an <strong>open circuit gap</strong> (<InlineMath math="I_L = 0" />). After a long time (<InlineMath math="t \to \infty" />), replace every inductor with a <strong>plain ideal wire</strong> (<InlineMath math="V_L = 0" />).
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Module Synthesis */}
      <section className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Module 06 Master Synthesis
        </h3>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Self-inductance <InlineMath math="L = \frac{N\Phi_B}{I}" /> measures electrical inertia, opposing current changes via back-EMF <InlineMath math="\mathcal{E}_L = -L\frac{dI}{dt}" />.</li>
          <li>For an ideal long solenoid, <InlineMath math="L = \mu_0 \mu_r \frac{N^2 A}{\ell} = \mu_0 \mu_r n^2 A \ell" /> (scales quadratically with <InlineMath math="N" />).</li>
          <li>Stored magnetic energy is <InlineMath math="U_B = \frac{1}{2}LI^2" />, corresponding to volumetric energy density <InlineMath math="u_B = \frac{B^2}{2\mu_0\mu_r}" />.</li>
          <li>Mutual inductance between two coils is reciprocal (<InlineMath math="M_{12} = M_{21} = M = k\sqrt{L_1 L_2}" />).</li>
          <li>In series RL circuits, the time constant is <InlineMath math="\tau = L/R" />; current grows according to <InlineMath math="I(t) = I_0(1 - e^{-t/\tau})" />.</li>
        </ul>
      </section>
    </article>
  );
};
