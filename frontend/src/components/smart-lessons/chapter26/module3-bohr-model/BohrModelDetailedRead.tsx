import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { BohrModelLab } from './BohrModelLab';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const BohrModelDetailedRead: React.FC<ModuleProps> = ({ onNext, onPrev }) => {
  return (
    <div className="space-y-10 text-slate-300 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* Module Title Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Module 03
          </span>
          <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">
            Bohr Atomic Theory &bull; Quantum Postulates &bull; Energy Levels
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Bohr Model of the Hydrogen Atom
        </h1>
        <p className="text-base text-slate-400 mt-2">
          Understand why Rutherford failed, master Bohr&apos;s three revolutionary postulates, derive atomic radius, orbital velocity, and energy levels, and verify the Virial Theorem.
        </p>
      </div>

      {/* Section 01: Why Rutherford's Model Failed */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          01. Why Rutherford&apos;s Planetary Model Failed
        </h2>
        <p>
          Rutherford&apos;s nuclear model successfully established the existence of a dense, positively charged nucleus surrounded by orbiting electrons. However, it suffered from two fatal, insurmountable contradictions with established classical physics:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-slate-900 border border-rose-900/40 rounded-xl p-4">
            <h3 className="text-sm font-bold text-rose-400 mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              1. Classical Orbital Instability (Larmor Radiation)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              According to classical electrodynamics (Maxwell and Larmor), any accelerating electric charge must continuously radiate electromagnetic energy at the power rate:
            </p>
            <div className="my-2">
              <BlockMath math="P = \frac{e^2 a^2}{6\pi \varepsilon_0 c^3}" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              An electron orbiting in a circle of radius <InlineMath math="r" /> experiences centripetal acceleration <InlineMath math="a = v^2/r" />. Continual loss of radiant energy reduces its total mechanical energy, causing its orbital radius to shrink continuously. Mathematical calculations show that the electron would spiral into the nucleus in less than <InlineMath math="10^{-11}\text{ s}" />! Real atoms, however, remain completely stable over billions of years.
            </p>
          </div>

          <div className="bg-slate-900 border border-amber-900/40 rounded-xl p-4">
            <h3 className="text-sm font-bold text-amber-400 mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              2. Inability to Explain Discrete Line Spectra
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              As the electron spirals inwards, its orbital frequency <InlineMath math="\nu_{\text{orb}} = v / (2\pi r)" /> would increase continuously from radio frequencies to gamma rays.
            </p>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Classical electrodynamics predicts that the radiated electromagnetic wave frequency matches the mechanical orbital frequency of the revolving charge. Therefore, the spiraling electron ought to emit a continuous, unbroken rainbow spectrum of radiation. In reality, isolated atoms emit only sharp, discrete, razor-thin spectral lines.
            </p>
          </div>
        </div>
      </section>

      {/* Section 02: Bohr's Three Revolutionary Postulates */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          02. Bohr&apos;s Three Revolutionary Postulates (1913)
        </h2>
        <p>
          To resolve these classical impasses, Danish physicist Niels Bohr combined classical Newtonian mechanics with Max Planck&apos;s nascent concept of energy quantization, formulating three foundational postulates for hydrogen-like single-electron atoms:
        </p>

        <div className="space-y-4 my-4">
          {/* Postulate 1 */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
            <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">Postulate I</div>
            <h3 className="text-base font-bold text-white mb-2">The Existence of Stationary Non-Radiating Orbits</h3>
            <p className="text-sm text-slate-300">
              An electron inside an atom revolves only in certain specific circular orbits called <strong>stationary states</strong> or <strong>non-radiating orbits</strong>. While occupying these privileged stationary orbits, the electron does <em>not</em> radiate electromagnetic energy, notwithstanding that it experiences centripetal acceleration. Classical electrodynamics is boldly suspended inside stationary atomic states.
            </p>
          </div>

          {/* Postulate 2 */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Postulate II</div>
            <h3 className="text-base font-bold text-white mb-2">Quantisation of Orbital Angular Momentum</h3>
            <p className="text-sm text-slate-300 mb-2">
              The electron can only revolve in those orbits for which its orbital angular momentum <InlineMath math="L" /> is an integral multiple of <InlineMath math="\hbar = \frac{h}{2\pi}" />:
            </p>
            <BlockMath math="L = m_e v_n r_n = n \frac{h}{2\pi} = n\hbar \quad (n = 1, 2, 3, \dots)" />
            <p className="text-xs text-slate-400">
              Here <InlineMath math="m_e" /> is the electron mass, <InlineMath math="v_n" /> is orbital velocity, <InlineMath math="r_n" /> is orbital radius, <InlineMath math="h" /> is Planck&apos;s constant, and <InlineMath math="n" /> is a positive integer termed the <strong>Principal Quantum Number</strong>.
            </p>
          </div>

          {/* Postulate 3 */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">Postulate III</div>
            <h3 className="text-base font-bold text-white mb-2">Bohr Frequency Condition for Quantum Transitions</h3>
            <p className="text-sm text-slate-300 mb-2">
              Radiation is emitted or absorbed only when an electron makes a discontinuous quantum jump from one non-radiating orbit of energy <InlineMath math="E_i" /> to another of energy <InlineMath math="E_f" />:
            </p>
            <BlockMath math="\Delta E = E_i - E_f = hf = \frac{hc}{\lambda}" />
            <p className="text-xs text-slate-400">
              If <InlineMath math="E_i > E_f" />, a photon of frequency <InlineMath math="f" /> is emitted. If <InlineMath math="E_i < E_f" />, a photon of frequency <InlineMath math="f" /> must be absorbed from an external radiation field.
            </p>
          </div>
        </div>
      </section>

      {/* Section 03: Derivation of the Bohr Radius */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          03. Rigorous Derivation of the Bohr Radius <InlineMath math="r_n" />
        </h2>
        <p>
          Consider a hydrogen-like atom consisting of a nucleus of charge <InlineMath math="+Ze" /> and a single electron of charge <InlineMath math="-e" /> and mass <InlineMath math="m_e" /> moving in a circular orbit of radius <InlineMath math="r_n" /> with speed <InlineMath math="v_n" />.
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 text-sm">
          <p>
            <strong>Step 1: Centripetal force balance with Coulomb electrostatic attraction</strong>
          </p>
          <BlockMath math="\frac{m_e v_n^2}{r_n} = \frac{1}{4\pi\varepsilon_0} \frac{(Ze)(e)}{r_n^2} = \frac{1}{4\pi\varepsilon_0} \frac{Z e^2}{r_n^2}" />
          <p>Multiplying both sides by <InlineMath math="r_n" />:</p>
          <BlockMath math="m_e v_n^2 r_n = \frac{Z e^2}{4\pi\varepsilon_0} \quad \text{--- (Equation 1)}" />

          <p>
            <strong>Step 2: Express velocity from Bohr&apos;s quantization condition</strong>
          </p>
          <BlockMath math="m_e v_n r_n = \frac{nh}{2\pi} \implies v_n = \frac{nh}{2\pi m_e r_n} \quad \text{--- (Equation 2)}" />

          <p>
            <strong>Step 3: Substitute Equation 2 into Equation 1</strong>
          </p>
          <BlockMath math="m_e \left( \frac{nh}{2\pi m_e r_n} \right)^2 r_n = \frac{Z e^2}{4\pi\varepsilon_0}" />
          <BlockMath math="m_e \cdot \frac{n^2 h^2}{4\pi^2 m_e^2 r_n^2} \cdot r_n = \frac{n^2 h^2}{4\pi^2 m_e r_n} = \frac{Z e^2}{4\pi\varepsilon_0}" />

          <p>
            <strong>Step 4: Solve algebraically for <InlineMath math="r_n" /></strong>
          </p>
          <BlockMath math="r_n = \frac{n^2 h^2 \varepsilon_0}{\pi m_e Z e^2} = \left( \frac{\varepsilon_0 h^2}{\pi m_e e^2} \right) \frac{n^2}{Z}" />
        </div>

        <div className="bg-sky-950/40 border border-sky-500/40 rounded-xl p-4 text-sky-200 text-sm">
          <div className="font-bold mb-1">The First Bohr Radius (<InlineMath math="a_0" />):</div>
          <p className="text-xs leading-relaxed">
            For ground-state hydrogen (<InlineMath math="Z = 1, n = 1" />), the radius is defined as the <strong>Bohr Radius</strong> <InlineMath math="a_0" />:
          </p>
          <BlockMath math="a_0 = \frac{\varepsilon_0 h^2}{\pi m_e e^2} \approx 0.529177 \times 10^{-10}\text{ m} = 0.529\text{ \AA} = 0.0529\text{ nm}" />
          <p className="text-xs font-semibold text-emerald-300 mt-2">
            Scaling Law: <InlineMath math="r_n \propto \frac{n^2}{Z}" />. The radius grows quadratically with quantum number <InlineMath math="n" /> and shrinks inversely with nuclear charge <InlineMath math="Z" />!
          </p>
        </div>
      </section>

      {/* Section 04: Derivation of Orbital Velocity */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          04. Derivation of Orbital Velocity <InlineMath math="v_n" />
        </h2>
        <p>
          Substitute the derived expression for <InlineMath math="r_n" /> back into Equation 2:
        </p>
        <BlockMath math="v_n = \frac{nh}{2\pi m_e r_n} = \frac{nh}{2\pi m_e} \left( \frac{\pi m_e Z e^2}{n^2 h^2 \varepsilon_0} \right) = \frac{Z e^2}{2\varepsilon_0 n h}" />

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 text-sm">
          <div className="text-sky-400 font-bold">Relativistic Fraction &amp; Fine-Structure Constant (<InlineMath math="\alpha" />):</div>
          <p className="text-xs text-slate-300 leading-relaxed">
            We can express <InlineMath math="v_n" /> in terms of the speed of light <InlineMath math="c" /> by multiplying numerator and denominator by <InlineMath math="c" />:
          </p>
          <BlockMath math="v_n = \left( \frac{e^2}{4\pi\varepsilon_0 \hbar c} \right) c \frac{Z}{n} = \alpha c \frac{Z}{n} \approx \left(\frac{c}{137}\right) \frac{Z}{n}" />
          <p className="text-xs text-slate-300">
            For ground-state hydrogen (<InlineMath math="Z = 1, n = 1" />):
          </p>
          <BlockMath math="v_1 = \frac{c}{137} \approx 2.187 \times 10^6\text{ m/s} \approx 0.0073\, c" />
          <p className="text-xs font-semibold text-emerald-300">
            Scaling Law: <InlineMath math="v_n \propto \frac{Z}{n}" />. Electrons in higher orbits move progressively slower! Because <InlineMath math="v_1 \ll c" />, non-relativistic Newtonian mechanics is exceptionally accurate for light atoms.
          </p>
        </div>
      </section>

      {/* Section 05: Derivation of Kinetic, Potential, and Total Energy */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          05. Kinetic, Potential, and Total Energy Levels &amp; The Virial Theorem
        </h2>

        <div className="space-y-4 text-sm">
          {/* Kinetic Energy */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="font-bold text-amber-400 mb-2">A. Kinetic Energy (<InlineMath math="K_n" />)</h3>
            <p className="text-slate-300 text-xs">
              From <InlineMath math="m_e v_n^2 = \frac{1}{4\pi\varepsilon_0}\frac{Z e^2}{r_n}" />:
            </p>
            <BlockMath math="K_n = \frac{1}{2}m_e v_n^2 = \frac{1}{8\pi\varepsilon_0} \frac{Z e^2}{r_n} = \frac{m_e Z^2 e^4}{8 \varepsilon_0^2 n^2 h^2} > 0" />
          </div>

          {/* Potential Energy */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="font-bold text-rose-400 mb-2">B. Electrostatic Potential Energy (<InlineMath math="U_n" />)</h3>
            <p className="text-slate-300 text-xs">
              Taking zero potential energy at infinite separation (<InlineMath math="U(\infty) = 0" />):
            </p>
            <BlockMath math="U_n = \frac{1}{4\pi\varepsilon_0} \frac{(Ze)(-e)}{r_n} = -\frac{1}{4\pi\varepsilon_0} \frac{Z e^2}{r_n} = -\frac{m_e Z^2 e^4}{4 \varepsilon_0^2 n^2 h^2} = -2 K_n < 0" />
          </div>

          {/* Total Energy */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="font-bold text-sky-400 mb-2">C. Total Mechanical Energy (<InlineMath math="E_n" />)</h3>
            <BlockMath math="E_n = K_n + U_n = K_n - 2K_n = -K_n = \frac{U_n}{2}" />
            <BlockMath math="E_n = -\frac{m_e Z^2 e^4}{8 \varepsilon_0^2 n^2 h^2} = -E_0 \frac{Z^2}{n^2} = -13.6 \frac{Z^2}{n^2}\text{ eV}" />
          </div>
        </div>

        {/* Virial Callout */}
        <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-xs">
          <div className="font-bold text-sm mb-1">The Virial Theorem for Inverse-Square Forces:</div>
          <p className="leading-relaxed">
            For any system bound by an inverse-square force law (<InlineMath math="F \propto 1/r^2" />), the kinetic energy is always equal to the negative of total energy, and potential energy is always double the total energy:
          </p>
          <div className="text-center font-bold font-mono text-sm my-2 text-white">
            <InlineMath math="E_n = -K_n = \frac{U_n}{2} \iff K_n = -E_n, \quad U_n = 2E_n" />
          </div>
        </div>
      </section>

      {/* Section 06: Physical Meaning of Negative Energy */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          06. Physical Meaning of Negative Energy, States &amp; Ionization
        </h2>
        <p>
          Why is <InlineMath math="E_n" /> negative?
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-slate-300 ml-2">
          <li>
            <strong>Bound State:</strong> A negative total mechanical energy signifies that the electron is electrostatically trapped within the Coulomb potential well of the nucleus. It cannot escape to infinity without absorbing external energy.
          </li>
          <li>
            <strong>Ground State (<InlineMath math="n = 1" />):</strong> For hydrogen (<InlineMath math="Z=1" />), <InlineMath math="E_1 = -13.6\text{ eV}" />. This is the lowest-energy, most stable configuration of the atom.
          </li>
          <li>
            <strong>Excited States (<InlineMath math="n \ge 2" />):</strong>
            <ul className="list-none ml-4 space-y-1 text-xs text-slate-400 mt-1 font-mono">
              <li>&bull; <InlineMath math="n = 2" /> (1st Excited State): <InlineMath math="E_2 = -13.6 / 4 = -3.40\text{ eV}" /></li>
              <li>&bull; <InlineMath math="n = 3" /> (2nd Excited State): <InlineMath math="E_3 = -13.6 / 9 = -1.51\text{ eV}" /></li>
              <li>&bull; <InlineMath math="n = 4" /> (3rd Excited State): <InlineMath math="E_4 = -13.6 / 16 = -0.85\text{ eV}" /></li>
              <li>&bull; <InlineMath math="n \to \infty" /> (Ionized State): <InlineMath math="E_\infty = 0\text{ eV}" /> (free, stationary electron).</li>
            </ul>
          </li>
          <li>
            <strong>Ionization Energy (IE):</strong> The minimum energy required to completely liberate an electron from its state to infinity:
            <BlockMath math="\text{IE} = E_\infty - E_n = 0 - E_n = -E_n = +13.6 \frac{Z^2}{n^2}\text{ eV}" />
            For ground-state hydrogen, <InlineMath math="\text{IE} = +13.6\text{ eV}" />.
          </li>
          <li>
            <strong>Excitation Energy:</strong> The energy required to elevate an electron from the ground state (<InlineMath math="n=1" />) to an excited state (<InlineMath math="n" />):
            <BlockMath math="\Delta E_{\text{ex}} = E_n - E_1 = -13.6 \left( \frac{1}{n^2} - 1 \right) = 13.6 \left( 1 - \frac{1}{n^2} \right)\text{ eV}" />
          </li>
        </ul>
      </section>

      {/* Section 07: Limitations of the Bohr Model */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-amber-500 pl-3">
          07. Limitations of the Semiclassical Bohr Model
        </h2>
        <p>
          While Bohr&apos;s model was a historic quantum leap, it is a hybrid semiclassical model with fundamental physical boundaries:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 space-y-1">
            <strong className="text-amber-400 block mb-1">1. Restricted to Single-Electron Systems</strong>
            Applicable strictly to hydrogenic species (<InlineMath math="\text{H}, \text{He}^+, \text{Li}^{2+}, \text{Be}^{3+}" />). It completely fails for multi-electron atoms (even neutral Helium, <InlineMath math="Z=2, 2e^-" />) because it ignores electron-electron Coulomb repulsion and shielding.
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 space-y-1">
            <strong className="text-amber-400 block mb-1">2. Fails to Explain Spectral Fine Structure</strong>
            High-resolution spectrometers revealed that spectral lines are actually close doublets or multiplets. Bohr&apos;s model cannot account for spin-orbit coupling or relativistic energy corrections.
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 space-y-1">
            <strong className="text-amber-400 block mb-1">3. Zeeman &amp; Stark Effects</strong>
            Cannot explain the splitting of spectral lines in an external magnetic field (Zeeman effect) or electric field (Stark effect).
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 space-y-1">
            <strong className="text-amber-400 block mb-1">4. Violation of Heisenberg&apos;s Uncertainty Principle</strong>
            Bohr asserts well-defined classical circular trajectories where radius <InlineMath math="r_n" /> and momentum <InlineMath math="p_n = m v_n" /> are simultaneously known with infinite precision, contradicting <InlineMath math="\Delta x \Delta p \ge \hbar/2" />.
          </div>
        </div>
      </section>

      {/* Section 08: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          08. Interactive Virtual Laboratory: Bohr Quantum Orbital Simulator
        </h2>
        <p>
          Experiment with different hydrogen-like ions (<InlineMath math="\text{H}, \text{He}^+, \text{Li}^{2+}, \text{Be}^{3+}" />) and quantum numbers (<InlineMath math="n = 1" /> to <InlineMath math="6" />). Observe live telemetry of orbital radius, velocity, kinetic energy, potential energy, and quantum transitions.
        </p>

        {/* Embedded Simulation 26.03 */}
        <BohrModelLab />
      </section>

      {/* Section 09: Master Solved Instructional Examples */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          09. Master Solved Instructional Examples
        </h2>
        <p className="text-sm text-slate-400">
          Work through these 5 comprehensively solved examples covering excited state radii, orbital kinematics, excitation energy, ionization thresholds, and ion scaling.
        </p>

        {/* Example 3.1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 3.1
            </span>
            <span className="text-xs text-slate-400 font-mono">Excited State Radius</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              The radius of the innermost electron orbit of a hydrogen atom is <InlineMath math="5.3 \times 10^{-11}\text{ m}" /> (<InlineMath math="0.53\text{ \AA}" />). What is the radius of the orbit in the second excited state (<InlineMath math="n = 3" />)?
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Ground state radius: <InlineMath math="r_1 = a_0 = 0.53\text{ \AA} = 5.3 \times 10^{-11}\text{ m}" /></div>
            <div>&bull; Quantum level: Second excited state <InlineMath math="\implies n = 3" /> (since ground state is <InlineMath math="n=1" /> and 1st excited state is <InlineMath math="n=2" />)</div>
            <div>&bull; Atomic number: <InlineMath math="Z = 1" /> (Hydrogen)</div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="r_n = a_0 \frac{n^2}{Z} \implies \frac{r_3}{r_1} = \frac{3^2}{1^2} = 9" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <BlockMath math="r_3 = 9 \times r_1 = 9 \times 0.53\text{ \AA} = 4.77\text{ \AA} = 4.77 \times 10^{-10}\text{ m}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[r_3] = \text{\AA} = 10^{-10}\text{ m}" /> (length dimension).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Radius of 2nd excited state (<InlineMath math="n=3" />): <InlineMath math="r_3 = 4.77\text{ \AA} = 4.77 \times 10^{-10}\text{ m}" />
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Always watch the phrasing! &ldquo;Second excited state&rdquo; means <InlineMath math="n = 3" />, NOT <InlineMath math="n = 2" />! The <InlineMath math="k" />-th excited state always has principal quantum number <InlineMath math="n = k + 1" />.
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> Because <InlineMath math="r \propto n^2" />, moving from <InlineMath math="n=1" /> to <InlineMath math="n=3" /> expands the orbital volume of the atom by a factor of <InlineMath math="9^3 = 729" />!
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 3.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Orbital Kinematics &amp; Energy Partition</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              For an electron in the first excited state (<InlineMath math="n = 2" />) of a hydrogen atom, compute:
              <br />
              (a) The total mechanical energy <InlineMath math="E_2" />.
              <br />
              (b) The kinetic energy <InlineMath math="K_2" /> and electrostatic potential energy <InlineMath math="U_2" />.
              <br />
              (c) The orbital speed <InlineMath math="v_2" />.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; <InlineMath math="Z = 1" />, <InlineMath math="n = 2" /></div>
            <div>&bull; Ground state energy: <InlineMath math="E_1 = -13.6\text{ eV}" /></div>
            <div>&bull; Ground state velocity: <InlineMath math="v_1 = 2.18 \times 10^6\text{ m/s}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="E_n = \frac{E_1}{n^2}, \quad K_n = -E_n, \quad U_n = 2E_n, \quad v_n = \frac{v_1}{n}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <BlockMath math="E_2 = \frac{-13.6\text{ eV}}{2^2} = \frac{-13.6}{4} = -3.40\text{ eV}" />
              <BlockMath math="K_2 = -E_2 = -(-3.40\text{ eV}) = +3.40\text{ eV}" />
              <BlockMath math="U_2 = 2E_2 = 2(-3.40\text{ eV}) = -6.80\text{ eV}" />
              <BlockMath math="v_2 = \frac{v_1}{2} = \frac{2.18 \times 10^6\text{ m/s}}{2} = 1.09 \times 10^6\text{ m/s}" />
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="K_2 + U_2 = +3.40 + (-6.80) = -3.40\text{ eV} = E_2" /> (Exact energy conservation).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Total Energy: <InlineMath math="E_2 = -3.40\text{ eV}" />
              <br />
              &bull; Kinetic Energy: <InlineMath math="K_2 = +3.40\text{ eV}" />
              <br />
              &bull; Potential Energy: <InlineMath math="U_2 = -6.80\text{ eV}" />
              <br />
              &bull; Orbital Speed: <InlineMath math="v_2 = 1.09 \times 10^6\text{ m/s}" /> (<InlineMath math="\approx 0.36\%" /> of <InlineMath math="c" />)
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Kinetic energy is <em>always strictly positive</em> (<InlineMath math="K > 0" />). Total energy and potential energy are <em>strictly negative</em> for bound states. Writing <InlineMath math="K = -3.4\text{ eV}" /> is an instant disqualifier in physics!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> As the electron jumps to a higher orbit, its potential energy increases (becomes less negative: <InlineMath math="-27.2\text{ eV} \to -6.8\text{ eV}" />), while its kinetic energy decreases (<InlineMath math="+13.6\text{ eV} \to +3.4\text{ eV}" />).
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 3.3
            </span>
            <span className="text-xs text-slate-400 font-mono">Excitation Energy Calculation</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Calculate the excitation energy and excitation potential required to promote a ground-state hydrogen electron to the <InlineMath math="n = 3" /> energy state.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; <InlineMath math="E_1 = -13.60\text{ eV}" /></div>
            <div>&bull; <InlineMath math="E_3 = -13.60 / 9 = -1.511\text{ eV}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="\Delta E_{\text{exc}} = E_3 - E_1, \quad V_{\text{exc}} = \frac{\Delta E_{\text{exc}}}{e}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <BlockMath math="\Delta E_{\text{exc}} = -1.511\text{ eV} - (-13.60\text{ eV}) = 13.60 - 1.511 = 12.089\text{ eV} \approx 12.09\text{ eV}" />
            <BlockMath math="V_{\text{exc}} = \frac{12.09\text{ eV}}{e} = 12.09\text{ V}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              Excitation potential has units of Volts (<InlineMath math="[\text{eV}] / [e] = \text{V}" />).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Excitation Energy: <InlineMath math="\Delta E_{\text{exc}} = 12.09\text{ eV}" />
              <br />
              &bull; Excitation Potential: <InlineMath math="V_{\text{exc}} = 12.09\text{ V}" />
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> If bombarding electrons with kinetic energy <InlineMath math="K = 11.0\text{ eV}" /> strike ground-state hydrogen, they CANNOT excite the atom to <InlineMath math="n=3" /> (which requires 12.09 eV), but CAN excite it to <InlineMath math="n=2" /> (which requires 10.2 eV). The scattered electrons will emerge with remaining kinetic energy <InlineMath math="11.0 - 10.2 = 0.8\text{ eV}" />.
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This threshold excitation phenomenon is the exact mechanism verified experimentally in the renowned Franck-Hertz experiment.
          </div>
        </div>

        {/* Example 3.4 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 3.4
            </span>
            <span className="text-xs text-slate-400 font-mono">Ionization from Excited State</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Determine the ionization energy required to liberate an electron situated in the first excited state (<InlineMath math="n = 2" />) of a singly-ionized helium atom (<InlineMath math="\text{He}^+" />).
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Species: Singly-ionized helium (<InlineMath math="\text{He}^+" />), therefore <InlineMath math="Z = 2" /></div>
            <div>&bull; State: 1st excited state <InlineMath math="\implies n = 2" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="E_n = -13.6 \frac{Z^2}{n^2}\text{ eV}, \quad \text{IE} = E_\infty - E_n = -E_n" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <BlockMath math="E_2(\text{He}^+) = -13.6 \frac{2^2}{2^2}\text{ eV} = -13.6 \frac{4}{4}\text{ eV} = -13.6\text{ eV}" />
            <BlockMath math="\text{IE} = 0 - (-13.6\text{ eV}) = +13.6\text{ eV}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              Ionization energy is strictly positive (<InlineMath math="\text{IE} > 0" />).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Ionization Energy of <InlineMath math="\text{He}^+" /> (<InlineMath math="n=2" />): <InlineMath math="+13.6\text{ eV}" />
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Notice that <InlineMath math="E_2" /> for <InlineMath math="\text{He}^+" /> is exactly equal to <InlineMath math="E_1" /> for neutral Hydrogen (-13.6 eV)! This happens because the <InlineMath math="Z^2" /> factor (<InlineMath math="2^2 = 4" />) is exactly cancelled by the <InlineMath math="n^2" /> factor (<InlineMath math="2^2 = 4" />). Such exact energetic degeneracies across different ionic species are frequently tested on the IISER IAT.
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> Although the helium nucleus has twice the positive charge, an electron twice as far out experiences an identical net binding energy.
          </div>
        </div>

        {/* Example 3.5 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 3.5
            </span>
            <span className="text-xs text-slate-400 font-mono">Hydrogenic Ion Scaling Comparison</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Compare the ground-state orbital radius <InlineMath math="r_1" />, orbital speed <InlineMath math="v_1" />, and ground-state binding energy <InlineMath math="E_1" /> of doubly-ionized lithium (<InlineMath math="\text{Li}^{2+}, Z = 3" />) with neutral hydrogen (<InlineMath math="\text{H}, Z = 1" />).
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Hydrogen: <InlineMath math="Z_H = 1, n = 1" /></div>
            <div>&bull; Lithium ion: <InlineMath math="Z_{Li} = 3, n = 1" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="r_n \propto \frac{1}{Z}, \quad v_n \propto Z, \quad E_n \propto Z^2" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <div>
                <strong>Radius Ratio:</strong>
                <BlockMath math="\frac{r_1(\text{Li}^{2+})}{r_1(\text{H})} = \frac{Z_H}{Z_{Li}} = \frac{1}{3} \implies r_1(\text{Li}^{2+}) = \frac{a_0}{3} \approx 0.176\text{ \AA}" />
              </div>
              <div>
                <strong>Velocity Ratio:</strong>
                <BlockMath math="\frac{v_1(\text{Li}^{2+})}{v_1(\text{H})} = \frac{Z_{Li}}{Z_H} = 3 \implies v_1(\text{Li}^{2+}) = 3 \times 2.18 \times 10^6\text{ m/s} = 6.54 \times 10^6\text{ m/s}" />
              </div>
              <div>
                <strong>Energy Ratio:</strong>
                <BlockMath math="\frac{E_1(\text{Li}^{2+})}{E_1(\text{H})} = \left(\frac{Z_{Li}}{Z_H}\right)^2 = 3^2 = 9 \implies E_1(\text{Li}^{2+}) = 9 \times (-13.6\text{ eV}) = -122.4\text{ eV}" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              Ratios of identical physical quantities are dimensionless numbers.
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Radius: <InlineMath math="r_1(\text{Li}^{2+}) = \frac{1}{3} a_0 \approx 0.176\text{ \AA}" />
              <br />
              &bull; Speed: <InlineMath math="v_1(\text{Li}^{2+}) = 3 v_0 \approx 6.54 \times 10^6\text{ m/s}" />
              <br />
              &bull; Ground Energy: <InlineMath math="E_1(\text{Li}^{2+}) = -122.4\text{ eV}" /> (Binding energy = 122.4 eV)
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Remember that energy scales as <InlineMath math="Z^2" />, whereas radius scales inversely as <InlineMath math="1/Z" />. Tripling the nuclear charge pulls the orbit 3 times closer and binds the electron 9 times more tightly!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This quadratic surge in binding energy (<InlineMath math="Z^2" />) explains why inner-shell K-electrons in heavy atoms (like tungsten, <InlineMath math="Z=74" />) have binding energies in the tens of thousands of electron-volts (<InlineMath math="\sim 70\text{ keV}" />), enabling characteristic X-ray production.
          </div>
        </div>
      </section>

      {/* Section 10: Common Misconceptions & Pitfalls */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-amber-500 pl-3">
          10. Common Misconceptions &amp; IISER IAT Trap Alerts
        </h2>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 1: Confusing State Number <InlineMath math="n" /> with Excited State Number
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Setting <InlineMath math="n = 1" /> for the 1st excited state.
              <br />
              <strong>Correction:</strong> Ground state is <InlineMath math="n = 1" />. First excited state is <InlineMath math="n = 2" />. Second excited state is <InlineMath math="n = 3" />. In general, <InlineMath math="k" />-th excited state has <InlineMath math="n = k + 1" />.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 2: Forgetting the <InlineMath math="Z^2" /> Factor for Hydrogenic Ions
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Calculating <InlineMath math="E_n" /> for <InlineMath math="\text{He}^+" /> or <InlineMath math="\text{Li}^{2+}" /> using <InlineMath math="-13.6/n^2" /> without multiplying by <InlineMath math="Z^2" />.
              <br />
              <strong>Correction:</strong> Always use <InlineMath math="E_n = -13.6 \frac{Z^2}{n^2}\text{ eV}" />! For <InlineMath math="\text{He}^+" />, <InlineMath math="Z = 2 \implies Z^2 = 4" />. For <InlineMath math="\text{Li}^{2+}" />, <InlineMath math="Z = 3 \implies Z^2 = 9" />.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 3: Signs of Energies in Virial Relations
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Writing <InlineMath math="U = +2K" /> or <InlineMath math="E = +K" />.
              <br />
              <strong>Correction:</strong> <InlineMath math="K" /> is positive, <InlineMath math="U" /> is negative, and <InlineMath math="E" /> is negative. The exact signs are: <InlineMath math="E = -K = \frac{U}{2}" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 11: Summary & Key Takeaways */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
          Module 03 Summary &amp; Key Takeaways
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="space-y-2">
            <div>&bull; <strong>Angular Momentum Quantization:</strong> <InlineMath math="L = m_e v_n r_n = n \frac{h}{2\pi} = n\hbar" />.</div>
            <div>&bull; <strong>Bohr Radius:</strong> <InlineMath math="r_n = a_0 \frac{n^2}{Z}" /> with <InlineMath math="a_0 \approx 0.529\text{ \AA}" />.</div>
            <div>&bull; <strong>Orbital Speed:</strong> <InlineMath math="v_n = \left(\frac{c}{137}\right) \frac{Z}{n} \approx 2.18 \times 10^6 \frac{Z}{n}\text{ m/s}" />.</div>
          </div>
          <div className="space-y-2">
            <div>&bull; <strong>Total Energy:</strong> <InlineMath math="E_n = -13.6 \frac{Z^2}{n^2}\text{ eV}" />.</div>
            <div>&bull; <strong>Virial Theorem:</strong> <InlineMath math="E_n = -K_n = \frac{U_n}{2}" />.</div>
            <div>&bull; <strong>Frequency Condition:</strong> <InlineMath math="\Delta E = E_i - E_f = hf = \frac{hc}{\lambda}" />.</div>
          </div>
        </div>
      </section>

      {/* Module Navigation Footer */}
      <div className="flex items-center justify-between border-t border-slate-800 pt-6">
        {onPrev ? (
          <button
            onClick={onPrev}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            &larr; Prev: Atomic Spectra
          </button>
        ) : <div />}
        {onNext ? (
          <button
            onClick={onNext}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all"
          >
            Next: Hydrogen Spectral Series &rarr;
          </button>
        ) : <div />}
      </div>
    </div>
  );
};
