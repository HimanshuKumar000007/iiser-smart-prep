import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { MagneticDipoleLab } from './MagneticDipoleLab';
import {
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

export const MagneticDipoleDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Magnetic Dipole: Nature’s Fundamental Magnetic Unit
        </h2>
        <p>
          In electrostatics, electric charges can exist as isolated monopoles: a positive proton or a negative electron can be separated by any distance. In magnetism, however, no isolated magnetic monopole has ever been experimentally observed in nature. If you saw a bar magnet in half to separate the North pole from the South pole, you do not obtain isolated poles; instead, you instantly produce two smaller, complete bar magnets, each possessing its own North and South poles.
        </p>
        <p>
          Nature’s fundamental magnetic entity is therefore not a monopole, but a <strong>magnetic dipole</strong>. Remarkably, Ampere showed that a simple circular planar loop of electric current produces an external magnetic field that is indistinguishable from that of a small bar magnet. At the subatomic scale, electrons revolving in atomic orbits and possessing intrinsic spin angular momentum act as elementary magnetic dipoles, giving rise to all macroscopic magnetic properties in matter—from diamagnetism and paramagnetism to permanent ferromagnetism.
        </p>
      </section>

      {/* ── Section 02: Definitions & Electrostatic Correspondence ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 02 • Fundamental Definitions & Field Symmetry</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Magnetic Dipole Moment Vector
        </h2>
        <p>
          For any planar closed circuit consisting of <InlineMath math="N" /> turns carrying steady electric current <InlineMath math="I" /> and enclosing an area <InlineMath math="A" />, the <strong>magnetic dipole moment vector</strong> <InlineMath math="\vec{\mu}" /> is defined as:
        </p>
        <BlockMath math="\vec{\mu} = N I \vec{A} = N I A \hat{n}" />
        <p>
          The unit normal vector <InlineMath math="\hat{n}" /> is determined by the <strong>right-hand thumb rule</strong>: curl the four fingers of your right hand along the direction of electric current flowing around the perimeter; your outstretched right thumb points in the direction of <InlineMath math="\vec{\mu}" /> (pointing out from the North magnetic face of the loop).
        </p>
        <p>
          The SI unit of magnetic dipole moment is:
        </p>
        <BlockMath math="[\mu] = \text{A}\cdot\text{m}^2 = \text{J/T}" />

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
            Exact Mathematical Correspondence: Electric Dipole vs. Magnetic Dipole
          </h3>
          <p className="text-xs text-slate-300">
            Far from the source (<InlineMath math="r \gg \text{size}" />), the magnetic field of a magnetic dipole <InlineMath math="\vec{\mu}" /> obeys equations that map identically to the electrostatic field of an electric dipole <InlineMath math="\vec{p}" /> via the substitutions:
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-1">
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Axial Field (End-on)</span>
              <span className="text-amber-300 font-bold">B_axial = (μ₀/4π) · (2μ / r³)</span>
            </div>
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Equatorial Field (Broadside)</span>
              <span className="text-sky-300 font-bold">B_eq = (μ₀/4π) · (μ / r³)</span>
            </div>
          </div>
          <p className="text-xs text-slate-400">
            Notice that at identical distances, the axial magnetic field is exactly <strong>twice</strong> the equatorial field (<InlineMath math="B_{\text{axial}} = 2 B_{\text{eq}}" />), exactly matching electrostatics!
          </p>
        </div>
      </section>

      {/* ── Section 03: Atomic Magnetic Moment & Gyromagnetic Ratio ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 03 • Atomic Derivations</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 9.1: The Orbital Magnetic Moment and the Bohr Magneton
        </h2>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <p className="text-sm text-slate-300">
            According to the classical Bohr atom model, an electron (charge <InlineMath math="-e" />, mass <InlineMath math="m_e" />) revolves in a stable circular orbit of radius <InlineMath math="r" /> with constant orbital speed <InlineMath math="v" /> around the positively charged nucleus.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Calculate the effective orbital electric current.</strong>
              <br />
              The orbital period of the electron is <InlineMath math="T = \frac{2\pi r}{v}" />. Since charge <InlineMath math="e" /> passes any given point on the orbit once per period:
            </p>
            <BlockMath math="I = \frac{e}{T} = \frac{e}{2\pi r / v} = \frac{e v}{2\pi r}" />

            <p>
              <strong>Step 2: Calculate the orbital magnetic dipole moment.</strong>
              <br />
              The planar area enclosed by the circular orbit is <InlineMath math="A = \pi r^2" />. The magnetic dipole moment is:
            </p>
            <BlockMath math="\mu_\ell = I A = \left(\frac{e v}{2\pi r}\right) (\pi r^2) = \frac{1}{2} e v r" />

            <p>
              <strong>Step 3: Connect to orbital angular momentum L.</strong>
              <br />
              The orbital angular momentum of the electron revolving about the nucleus is <InlineMath math="L = m_e v r" />. Multiplying and dividing the dipole moment by <InlineMath math="m_e" />:
            </p>
            <BlockMath math="\mu_\ell = \frac{e (m_e v r)}{2 m_e} = \left(\frac{e}{2 m_e}\right) L" />

            <p>
              <strong>Step 4: Formulate the vector relation and Gyromagnetic Ratio.</strong>
              <br />
              Because the electron carries negative charge (<InlineMath math="-e" />), the conventional current flows opposite to the electron's orbital velocity. Consequently, the magnetic moment vector <InlineMath math="\vec{\mu}_\ell" /> points in the exact <strong>opposite direction</strong> to the angular momentum vector <InlineMath math="\vec{L}" />:
            </p>
            <BlockMath math="\vec{\mu}_\ell = -\left(\frac{e}{2 m_e}\right) \vec{L}" />
            <p className="text-xs text-slate-300">
              The ratio of orbital magnetic moment to orbital angular momentum is a universal constant called the <strong>gyromagnetic ratio</strong>:
            </p>
            <BlockMath math="\gamma_e = \frac{\mu_\ell}{L} = \frac{e}{2 m_e} \approx 8.794 \times 10^{10}\text{ C/kg}" />

            <p>
              <strong>Step 5: Quantize via Bohr’s Quantum Postulate.</strong>
              <br />
              Bohr’s quantization condition states that orbital angular momentum comes in integer multiples of reduced Planck’s constant: <InlineMath math="L = n \hbar = n \frac{h}{2\pi}" /> (where <InlineMath math="n = 1, 2, 3, \dots" />).
              <br />
              Setting <InlineMath math="n = 1" /> gives the fundamental atomic quantum unit of magnetic dipole moment—the <strong>Bohr Magneton (<InlineMath math="\mu_B" />)</strong>:
            </p>
            <BlockMath math="\mu_B = \frac{e \hbar}{2 m_e} = \frac{e h}{4\pi m_e} \approx 9.274 \times 10^{-24}\text{ A}\cdot\text{m}^2 \quad (\text{or J/T})" />
          </div>
        </div>
      </section>

      {/* ── Section 04: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 04 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Magnetic Dipole Potential Energy & Stability
        </h2>
        <p className="text-sm text-slate-300">
          Rotate the magnetic dipole needle below. Examine the potential energy well <InlineMath math="U(\theta) = -\mu B \cos\theta" />, noting the deep stable minimum at <InlineMath math="\theta = 0^\circ" />, the barrier maximum at <InlineMath math="\theta = 180^\circ" />, and the restoring torque couple.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <MagneticDipoleLab />
      </section>

      {/* ── Section 05: Dipoles in Non-Uniform Magnetic Fields ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 05 • Non-Uniform Field Dynamics</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Translational Forces in Magnetic Field Gradients
        </h2>
        <p>
          In a <em>uniform</em> magnetic field, a magnetic dipole experiences only torque, never a net translational force (<InlineMath math="\vec{F}_{\text{net}} = 0" />). However, when the magnetic field has a spatial gradient (<InlineMath math="\frac{\partial B}{\partial z} \neq 0" />), the force on the North pole does not cancel the force on the South pole.
        </p>
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-white font-heading">
            The Gradient Force Law
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            The net translational force exerted on a magnetic dipole in a non-uniform field is given by the negative gradient of its potential energy:
          </p>
          <BlockMath math="\vec{F} = -\nabla U = \nabla(\vec{\mu} \cdot \vec{B})" />
          <p className="text-xs text-slate-300 leading-relaxed">
            If the dipole moment <InlineMath math="\vec{\mu}" /> is aligned along the field lines (<InlineMath math="\theta = 0^\circ" />), it experiences a net attractive force pulling it toward the region of <strong>stronger magnetic field</strong>:
          </p>
          <BlockMath math="F_z = \mu \frac{\partial B_z}{\partial z}" />
          <p className="text-xs text-amber-300 font-mono">
            This gradient force is the physical mechanism behind magnetic tweezers in biophysics, the Stern–Gerlach spatial beam splitting of atomic spins, and why permanent magnets attract unmagnetized iron paperclips!
          </p>
        </div>
      </section>

      {/* ── Section 06: Stern–Gerlach Experiment & Spatial Quantization ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 06 • Stern–Gerlach Spatial Quantization</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Experimental Proof of Quantized Magnetic Moments
        </h2>
        <div className="p-5 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-3 text-sm text-slate-300">
          <p>
            In 1922, Otto Stern and Walther Gerlach directed a collimated beam of neutral silver atoms through an inhomogeneous magnetic field with a strong transverse gradient <InlineMath math="\frac{\partial B_z}{\partial z}" />.
          </p>
          <p>
            According to classical electromagnetism, atomic magnetic dipoles should be randomly oriented in space (<InlineMath math="\theta \in [0, \pi]" />), producing a continuous vertical smear on the detector screen. Instead, the beam split into exactly two discrete, symmetric paths:
          </p>
          <BlockMath math="F_z = \mu_z \frac{\partial B_z}{\partial z} = \pm \mu_B \frac{\partial B_z}{\partial z}" />
          <p>
            This seminal experiment provided direct empirical confirmation of spatial quantization and the intrinsic electron spin magnetic moment <InlineMath math="\mu_s = g_s \left(\frac{e}{2m_e}\right) S_z = \pm \mu_B" /> (where <InlineMath math="g_s \approx 2" /> and <InlineMath math="S_z = \pm \frac{1}{2}\hbar" />).
          </p>
        </div>
      </section>

      {/* ── Section 07: Conceptual Traps & Hazards ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Examination Hazards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Examination Traps for Magnetic Dipoles
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Trap 1: Signs of Orbital Magnetic Moment and Angular Momentum
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Never forget that for an electron, <InlineMath math="\vec{\mu}_\ell" /> and <InlineMath math="\vec{L}" /> are <strong>antiparallel</strong>!
              <br />
              <BlockMath math="\vec{\mu}_\ell = -\left(\frac{e}{2m_e}\right)\vec{L}" />
              If an electron orbits counterclockwise, its angular momentum <InlineMath math="\vec{L}" /> points out of the page, but its negative charge means conventional current flows clockwise, so its magnetic dipole moment <InlineMath math="\vec{\mu}_\ell" /> points <strong>into the page</strong>. Questions often test whether students include the negative sign in vector relations.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Trap 2: Cutting a Bar Magnet Transversely vs. Longitudinally
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Consider a bar magnet of length <InlineMath math="2\ell" />, pole strength <InlineMath math="m" />, and magnetic moment <InlineMath math="M = m(2\ell)" />:
              <br />
              • If cut <strong>transversely (perpendicular to length)</strong> into two equal halves: pole strength <InlineMath math="m" /> is unchanged, length is halved (<InlineMath math="\ell' = \ell" />) <InlineMath math="\implies M' = M/2" />.
              <br />
              • If cut <strong>longitudinally (parallel to length)</strong> into two equal halves: length <InlineMath math="2\ell" /> is unchanged, pole strength is halved (<InlineMath math="m' = m/2" />) <InlineMath math="\implies M' = M/2" />.
              <br />
              In both cases, each half has half the original magnetic moment, but the physical mechanism is completely different!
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
          Work through these textbook examples to master atomic magnetic moments, Bohr magneton derivations, axial versus equatorial field ratios, and 3D vector torque operations.
        </p>

        {/* Example 9.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 9.1 — Hydrogen Atom Ground-State Orbital Dipole Moment & Bohr Magneton
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> In Bohr's model of the hydrogen atom, an electron (<InlineMath math="e = 1.602 \times 10^{-19}\text{ C}, m_e = 9.109 \times 10^{-31}\text{ kg}" />) orbits a stationary proton in a circular ground state of radius <InlineMath math="a_0 = 5.292 \times 10^{-11}\text{ m}" /> at speed <InlineMath math="v = 2.188 \times 10^6\text{ m/s}" />. Calculate:
              (a) the microscopic electric current <InlineMath math="I_{\text{orb}}" /> produced by the revolving electron,
              (b) the orbital magnetic dipole moment <InlineMath math="\mu_\ell" />, and
              (c) verify that the ratio <InlineMath math="\mu_\ell / L" /> equals the universal gyromagnetic ratio <InlineMath math="\frac{e}{2m_e}" />, yielding exactly one Bohr magneton <InlineMath math="\mu_B" /> when <InlineMath math="L = \hbar" />.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" />, <InlineMath math="m_e = 9.109 \times 10^{-31}\text{ kg}" />, <InlineMath math="a_0 = 5.292 \times 10^{-11}\text{ m}" />, <InlineMath math="v = 2.188 \times 10^6\text{ m/s}" />, <InlineMath math="\hbar = 1.0546 \times 10^{-34}\text{ J}\cdot\text{s}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The orbital period of the electron is <InlineMath math="T = \frac{2\pi a_0}{v}" />.
                The equivalent average electric current passing any point in the orbit is <InlineMath math="I_{\text{orb}} = \frac{e}{T} = \frac{ev}{2\pi a_0}" />.
                The enclosed orbital area is <InlineMath math="A = \pi a_0^2" />.
                The orbital magnetic moment is <InlineMath math="\mu_\ell = I_{\text{orb}} A = \left(\frac{ev}{2\pi a_0}\right)(\pi a_0^2) = \frac{1}{2} e v a_0" />.
                Using orbital angular momentum <InlineMath math="L = m_e v a_0" />, we find <InlineMath math="\mu_\ell = \left(\frac{e}{2m_e}\right) L" />.
                For the ground state Bohr orbit (<InlineMath math="L = \hbar" />), this defines the Bohr magneton: <InlineMath math="\mu_B = \frac{e\hbar}{2m_e}" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="I_{\text{orb}} = \frac{e v}{2\pi a_0}, \qquad \mu_\ell = \frac{1}{2} e v a_0, \qquad \mu_B = \frac{e \hbar}{2m_e}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="I_{\text{orb}} = \frac{(1.602 \times 10^{-19}\text{ C})(2.188 \times 10^6\text{ m/s})}{2\pi (5.292 \times 10^{-11}\text{ m})}" />
              <BlockMath math="\mu_B = \frac{(1.602 \times 10^{-19}\text{ C})(1.0546 \times 10^{-34}\text{ J}\cdot\text{s})}{2(9.109 \times 10^{-31}\text{ kg})}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="I_{\text{orb}} = \frac{3.5052 \times 10^{-13}}{3.3250 \times 10^{-10}}\text{ A} \approx 1.054 \times 10^{-3}\text{ A} = 1.054\text{ mA}" />
              <BlockMath math="\mu_B = \frac{1.6895 \times 10^{-53}}{1.8218 \times 10^{-30}}\text{ J/T} \approx 9.274 \times 10^{-24}\text{ J/T} = 9.274 \times 10^{-24}\text{ A}\cdot\text{m}^2" />
              <BlockMath math="\text{Gyromagnetic Ratio } \gamma = \frac{\mu_\ell}{L} = \frac{1.602 \times 10^{-19}\text{ C}}{2(9.109 \times 10^{-31}\text{ kg})} \approx 8.793 \times 10^{10}\text{ C/kg}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Equivalent Orbital Current: <InlineMath math="I_{\text{orb}} \approx 1.05\text{ mA}" /></div>
                <div>• Bohr Magneton: <InlineMath math="\mu_B \approx 9.27 \times 10^{-24}\text{ J/T} = 9.27 \times 10^{-24}\text{ A}\cdot\text{m}^2" /></div>
                <div>• Universal Gyromagnetic Ratio: <InlineMath math="\gamma = \frac{e}{2m_e} \approx 8.79 \times 10^{10}\text{ C/kg}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                It is remarkable that a single atomic electron orbiting every <InlineMath math="1.5 \times 10^{-16}\text{ s}" /> constitutes over one full milliampere of macroscopic electric current! This atomic current loop is the fundamental wellspring of all magnetism in matter.
              </p>
            </div>
          </div>
        </div>

        {/* Example 9.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 9.2 — Axial vs Equatorial Magnetic Field Ratio of a Compact Loop
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A small circular coil of radius <InlineMath math="R = 2.00\text{ cm} = 0.020\text{ m}" /> has <InlineMath math="N = 200\text{ turns}" /> and carries a steady current <InlineMath math="I = 5.00\text{ A}" />. Its magnetic dipole moment vector points along <InlineMath math="+\hat{k}" />.
              (a) Calculate the magnetic dipole moment <InlineMath math="\vec{\mu}" />.
              (b) Calculate the magnetic field vector <InlineMath math="\vec{B}_{\text{axial}}" /> at an axial point <InlineMath math="P_1" /> at distance <InlineMath math="d = 50.0\text{ cm} = 0.500\text{ m}" /> along the axis (<InlineMath math="z = +0.500\text{ m}" />).
              (c) Calculate the magnetic field vector <InlineMath math="\vec{B}_{\text{eq}}" /> at an equatorial point <InlineMath math="P_2" /> at the same distance <InlineMath math="d = 0.500\text{ m}" /> in the plane of the coil (<InlineMath math="x = +0.500\text{ m}" />).
              (d) Verify the exact dipole ratio <InlineMath math="|\vec{B}_{\text{axial}}| / |\vec{B}_{\text{eq}}| = 2.00" />.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="R = 0.020\text{ m}" />, <InlineMath math="N = 200" />, <InlineMath math="I = 5.00\text{ A}" />, <InlineMath math="d = 0.500\text{ m}" /> (<InlineMath math="d/R = 25 \gg 1" />).
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                In the far-field regime (<InlineMath math="d \gg R" />), a current loop acts as a point magnetic dipole.
                On the dipole axis (<InlineMath math="\theta = 0^\circ" />): <InlineMath math="\vec{B}_{\text{axial}} = \frac{\mu_0}{4\pi} \frac{2\vec{\mu}}{d^3}" /> (parallel to <InlineMath math="\vec{\mu}" />).
                On the equatorial plane (<InlineMath math="\theta = 90^\circ" />): <InlineMath math="\vec{B}_{\text{eq}} = -\frac{\mu_0}{4\pi} \frac{\vec{\mu}}{d^3}" /> (antiparallel to <InlineMath math="\vec{\mu}" />).
                The ratio of magnitudes at identical distance is rigorously <InlineMath math="2 : 1" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="\mu = N I (\pi R^2), \qquad \vec{B}_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2\mu}{d^3}\hat{k}, \qquad \vec{B}_{\text{eq}} = -\frac{\mu_0}{4\pi}\frac{\mu}{d^3}\hat{k}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="\mu = 200 \times (5.00\text{ A}) \times \pi (0.020\text{ m})^2 = 1000 \times 0.0004\pi = 0.400\pi\text{ A}\cdot\text{m}^2 \approx 1.2566\text{ A}\cdot\text{m}^2" />
              <BlockMath math="d^3 = (0.500\text{ m})^3 = 0.125\text{ m}^3, \qquad \frac{\mu_0}{4\pi} = 10^{-7}\text{ T}\cdot\text{m/A}" />
              <BlockMath math="B_{\text{axial}} = \frac{(10^{-7}\text{ T}\cdot\text{m/A}) \times 2(1.2566\text{ A}\cdot\text{m}^2)}{0.125\text{ m}^3}" />
              <BlockMath math="B_{\text{eq}} = \frac{(10^{-7}\text{ T}\cdot\text{m/A}) \times (1.2566\text{ A}\cdot\text{m}^2)}{0.125\text{ m}^3}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="B_{\text{axial}} = \frac{2.5133 \times 10^{-7}}{0.125}\text{ T} = 2.0106 \times 10^{-6}\text{ T} \approx 2.01\text{ }\mu\text{T}" />
              <BlockMath math="B_{\text{eq}} = \frac{1.2566 \times 10^{-7}}{0.125}\text{ T} = 1.0053 \times 10^{-6}\text{ T} \approx 1.01\text{ }\mu\text{T}" />
              <BlockMath math="\frac{|\vec{B}_{\text{axial}}|}{|\vec{B}_{\text{eq}}|} = \frac{2.0106 \times 10^{-6}\text{ T}}{1.0053 \times 10^{-6}\text{ T}} \equiv 2.000" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Dipole Moment: <InlineMath math="\vec{\mu} = +1.26\hat{k}\text{ A}\cdot\text{m}^2" /></div>
                <div>• Axial Field (<InlineMath math="z = +0.50\text{ m}" />): <InlineMath math="\vec{B}_{\text{axial}} = +2.01\hat{k}\text{ }\mu\text{T}" /> (parallel to <InlineMath math="\vec{\mu}" />)</div>
                <div>• Equatorial Field (<InlineMath math="x = +0.50\text{ m}" />): <InlineMath math="\vec{B}_{\text{eq}} = -1.01\hat{k}\text{ }\mu\text{T}" /> (antiparallel to <InlineMath math="\vec{\mu}" />)</div>
                <div>• Ratio: <InlineMath math="B_{\text{axial}} / B_{\text{eq}} = 2.000" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                This exact mathematical correspondence between magnetic dipoles and electric dipoles (<InlineMath math="E_{\text{axial}} / E_{\text{eq}} = 2" />) proves that far from their sources, magnetic field loops look mathematically identical to electric dipole field lines.
              </p>
            </div>
          </div>
        </div>

        {/* Example 9.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 9.3 — 3D Vector Cross-Product Torque & Potential Energy
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER Track
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A planar magnetic dipole has magnetic dipole moment vector <InlineMath math="\vec{\mu} = (0.500\hat{i} - 0.200\hat{j})\text{ A}\cdot\text{m}^2" /> placed in a uniform three-dimensional magnetic field <InlineMath math="\vec{B} = (0.300\hat{i} + 0.400\hat{j} + 0.500\hat{k})\text{ T}" />. Calculate:
              (a) the scalar magnetic potential energy <InlineMath math="U" /> of the dipole,
              (b) the vector torque <InlineMath math="\vec{\tau}" /> acting on the dipole,
              (c) verify orthogonality <InlineMath math="\vec{\tau} \cdot \vec{\mu} = 0" /> and <InlineMath math="\vec{\tau} \cdot \vec{B} = 0" />, and
              (d) calculate the geometric angle <InlineMath math="\theta" /> between <InlineMath math="\vec{\mu}" /> and <InlineMath math="\vec{B}" />.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="\vec{\mu} = 0.500\hat{i} - 0.200\hat{j}\text{ A}\cdot\text{m}^2" />, <InlineMath math="\vec{B} = 0.300\hat{i} + 0.400\hat{j} + 0.500\hat{k}\text{ T}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The scalar potential energy is the negative dot product: <InlineMath math="U = -\vec{\mu} \cdot \vec{B}" />.
                The vector mechanical torque is the cross product: <InlineMath math="\vec{\tau} = \vec{\mu} \times \vec{B}" />.
                The angle between vectors satisfies <InlineMath math="\cos\theta = \frac{\vec{\mu} \cdot \vec{B}}{|\vec{\mu}||\vec{B}|}" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="\vec{\mu} \cdot \vec{B} = \mu_x B_x + \mu_y B_y + \mu_z B_z" />
              <BlockMath math="\vec{\tau} = (\mu_y B_z - \mu_z B_y)\hat{i} + (\mu_z B_x - \mu_x B_z)\hat{j} + (\mu_x B_y - \mu_y B_x)\hat{k}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="\vec{\mu} \cdot \vec{B} = (0.500)(0.300) + (-0.200)(0.400) + (0)(0.500) = 0.150 - 0.080 + 0 = +0.070\text{ J}" />
              <BlockMath math="U = -\vec{\mu} \cdot \vec{B} = -0.070\text{ J}" />
              <BlockMath math="\tau_x = (-0.200)(0.500) - (0)(0.400) = -0.100\text{ N}\cdot\text{m}" />
              <BlockMath math="\tau_y = (0)(0.300) - (0.500)(0.500) = -0.250\text{ N}\cdot\text{m}" />
              <BlockMath math="\tau_z = (0.500)(0.400) - (-0.200)(0.300) = 0.200 - (-0.060) = +0.260\text{ N}\cdot\text{m}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Verify Vector Orthogonality
              </p>
              <BlockMath math="\vec{\tau} = (-0.100\hat{i} - 0.250\hat{j} + 0.260\hat{k})\text{ N}\cdot\text{m}" />
              <p className="text-xs sm:text-sm text-slate-300">
                Checking orthogonality:
              </p>
              <BlockMath math="\vec{\tau} \cdot \vec{\mu} = (-0.100)(0.500) + (-0.250)(-0.200) + (0.260)(0) = -0.050 + 0.050 + 0 \equiv 0" />
              <BlockMath math="\vec{\tau} \cdot \vec{B} = (-0.100)(0.300) + (-0.250)(0.400) + (0.260)(0.500) = -0.030 - 0.100 + 0.130 \equiv 0" />
              <p className="text-xs sm:text-sm text-slate-300">
                Evaluating angle <InlineMath math="\theta" />:
              </p>
              <BlockMath math="|\vec{\mu}| = \sqrt{0.50^2 + (-0.20)^2} = \sqrt{0.29} \approx 0.5385\text{ A}\cdot\text{m}^2" />
              <BlockMath math="|\vec{B}| = \sqrt{0.30^2 + 0.40^2 + 0.50^2} = \sqrt{0.50} \approx 0.7071\text{ T}" />
              <BlockMath math="\cos\theta = \frac{0.070}{(0.5385)(0.7071)} = \frac{0.070}{0.3808} \approx 0.1838 \implies \theta = \arccos(0.1838) \approx 79.4^\circ" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Potential Energy: <InlineMath math="U = -0.070\text{ J}" /></div>
                <div>• Vector Torque: <InlineMath math="\vec{\tau} = (-0.100\hat{i} - 0.250\hat{j} + 0.260\hat{k})\text{ N}\cdot\text{m}" /> (magnitude <InlineMath math="|\vec{\tau}| \approx 0.374\text{ N}\cdot\text{m}" />)</div>
                <div>• Dipole Angle with Field: <InlineMath math="\theta \approx 79.4^\circ" /></div>
                <div>• Orthogonality: Rigorously verified (<InlineMath math="\vec{\tau} \perp \vec{\mu}" /> and <InlineMath math="\vec{\tau} \perp \vec{B}" />)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Because <InlineMath math="U < 0" />, the dipole is in an orientation where magnetic alignment is partially favorable (<InlineMath math="\theta < 90^\circ" />). The cross product torque points along <InlineMath math="\vec{\tau}" />, rotating the dipole to decrease <InlineMath math="\theta" /> toward <InlineMath math="0^\circ" /> and minimize potential energy.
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
              Incorrect: "The Bohr magneton is the total magnetic moment of a real hydrogen atom."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> The Bohr magneton <InlineMath math="\mu_B = \frac{e\hbar}{2m_e}" /> represents the <em>orbital</em> magnetic moment of an electron with orbital angular momentum <InlineMath math="L = 1\hbar" />. In the ground state of a real hydrogen atom (<InlineMath math="1s" /> state), orbital angular momentum is zero (<InlineMath math="\ell = 0" />), so orbital magnetic moment is zero! The ground-state hydrogen atom possesses magnetism solely due to the electron’s intrinsic <em>spin</em> magnetic moment (<InlineMath math="\mu_s \approx 1\mu_B" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "Magnetic dipoles align parallel to electric field lines."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> Magnetic dipoles interact only with magnetic fields (<InlineMath math="\vec{B}" />), not static electric fields (<InlineMath math="\vec{E}" />). A static electric field exerts zero torque on a pure magnetic dipole.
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
          Module 09 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Magnetic Dipole Moment
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\vec{\mu} = N I \vec{A} = N I A \hat{n}" />
            </div>
            <p className="text-slate-400 text-[11px]">Units: A·m² or J/T; normal defined by right-hand thumb rule.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Gyromagnetic Ratio
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\vec{\mu}_\ell = -\left(\frac{e}{2m_e}\right)\vec{L}, \quad \gamma_e = \frac{e}{2m_e}" />
            </div>
            <p className="text-slate-400 text-[11px]">Universal ratio of orbital magnetic moment to angular momentum.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Bohr Magneton Constant
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\mu_B = \frac{e\hbar}{2m_e} \approx 9.274 \times 10^{-24}\text{ A}\cdot\text{m}^2" />
            </div>
            <p className="text-slate-400 text-[11px]">Quantum atomic unit of orbital magnetic dipole moment.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Dipole Field Equations
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{ax}} = \frac{\mu_0}{4\pi}\frac{2\mu}{r^3}, \quad B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{\mu}{r^3}" />
            </div>
            <p className="text-slate-400 text-[11px]">Inverse-cube falloff matching electrostatic dipole equations.</p>
          </div>
        </div>
      </section>
    </article>
  );
};
