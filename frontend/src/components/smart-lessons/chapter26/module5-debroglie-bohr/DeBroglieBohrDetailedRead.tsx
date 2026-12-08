import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { DeBroglieBohrLab } from './DeBroglieBohrLab';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const DeBroglieBohrDetailedRead: React.FC<ModuleProps> = ({ onNext, onPrev }) => {
  return (
    <div className="space-y-10 text-slate-300 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* Module Title Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Module 05
          </span>
          <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">
            Matter Waves &bull; Standing Wave Boundary &bull; Quantum Foundation
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          de Broglie&apos;s Explanation of Bohr&apos;s Quantisation
        </h1>
        <p className="text-base text-slate-400 mt-2">
          Discover the physical justification behind Bohr&apos;s mysterious angular momentum rule, model the orbiting electron as a circular standing wave, derive <InlineMath math="mvr = n\hbar" />, and bridge semiclassical theory with modern wave mechanics.
        </p>
      </div>

      {/* Section 01: The Mystery of Bohr's Second Postulate */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          01. The Unexplained Magic of Bohr&apos;s Second Postulate
        </h2>
        <p>
          When Niels Bohr presented his atomic model in 1913, his second postulate asserted that an orbiting electron could only occupy stationary states where its orbital angular momentum is quantized in discrete steps of <InlineMath math="\hbar = h / (2\pi)" />:
        </p>
        <BlockMath math="L = m_e v_n r_n = n \frac{h}{2\pi} = n\hbar \quad (n = 1, 2, 3, \dots)" />
        <p>
          Although this condition yielded miraculous quantitative agreement with the experimental Rydberg spectrum of hydrogen, Bohr could provide absolutely no fundamental physical justification for <em>why</em> angular momentum had to be quantized in units of <InlineMath math="h / (2\pi)" />, nor <em>why</em> intermediate orbits between <InlineMath math="n = 1" /> and <InlineMath math="n = 2" /> were forbidden. For over a decade, it remained an ad hoc mathematical postulate without mechanical rationale.
        </p>
      </section>

      {/* Section 02: de Broglie's Matter-Wave Hypothesis */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          02. Louis de Broglie&apos;s Matter-Wave Hypothesis (1924)
        </h2>
        <p>
          In 1924, French physicist Louis de Broglie proposed a profound symmetry of nature: if electromagnetic radiation (classically considered a wave) possesses particle-like properties (photons with momentum <InlineMath math="p = h/\lambda" />), then material particles (such as electrons) must likewise possess wave-like properties!
        </p>
        <p>
          de Broglie postulated that any particle with linear momentum <InlineMath math="p = mv" /> has an associated matter wave whose wavelength <InlineMath math="\lambda" /> is given by:
        </p>
        <BlockMath math="\lambda = \frac{h}{p} = \frac{h}{m_e v}" />
        <p>
          This single, elegant relation established that moving electrons are not merely point-like billiard balls; they are guided by an intrinsic quantum wave packet.
        </p>
      </section>

      {/* Section 03: The Electron as a Circular Standing Wave */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          03. The Electron as a Circular Standing Wave
        </h2>
        <p>
          Consider an electron confined within a circular orbit of radius <InlineMath math="r_n" /> around the positively charged nucleus. The total path length of one complete revolution is the circumference of the orbit:
        </p>
        <BlockMath math="C_n = 2\pi r_n" />
        <p>
          As the electron wave travels continuously around this closed loop, it overlaps with itself upon every successive revolution. For the wave to establish a persistent, stable stationary state, it must form a <strong>circular standing wave</strong> analogous to the standing waves on a plucked guitar string clamped at both ends!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-slate-900 border border-emerald-900/40 rounded-xl p-4">
            <h3 className="font-bold text-emerald-400 text-sm mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Constructive Phase Matching (Stationary State)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              If the circumference is an exact integer multiple of the de Broglie wavelength:
            </p>
            <div className="my-2">
              <BlockMath math="2\pi r_n = n\lambda \quad (n = 1, 2, 3, \dots)" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The crests and troughs of the wave continuously reinforce each other on every revolution through perfectly constructive interference, creating a permanent, non-radiating standing wave pattern.
            </p>
          </div>

          <div className="bg-slate-900 border border-rose-900/40 rounded-xl p-4">
            <h3 className="font-bold text-rose-400 text-sm mb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              Destructive Phase Cancellation (Forbidden State)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              If the circumference is not an integral number of wavelengths:
            </p>
            <div className="my-2">
              <BlockMath math="2\pi r \neq n\lambda \quad (\text{e.g., } 3.4\lambda)" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upon each subsequent round trip, the wave returns out of phase. Over hundreds of revolutions, destructive wave interference completely extinguishes the wave amplitude, reducing the electron probability density to zero!
            </p>
          </div>
        </div>
      </section>

      {/* Section 04: Rigorous Derivation of Bohr's Quantization Rule */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          04. Derivation of Bohr&apos;s Angular Momentum Quantisation
        </h2>
        <p>
          We can now derive Bohr&apos;s second postulate directly from wave mechanics in two simple mathematical steps:
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 text-sm">
          <p>
            <strong>Step 1: Write the standing-wave boundary condition</strong>
          </p>
          <BlockMath math="2\pi r_n = n\lambda_n \quad (n = 1, 2, 3, \dots)" />

          <p>
            <strong>Step 2: Substitute de Broglie&apos;s matter-wave formula <InlineMath math="\lambda_n = \frac{h}{p_n} = \frac{h}{m_e v_n}" /></strong>
          </p>
          <BlockMath math="2\pi r_n = n \left( \frac{h}{m_e v_n} \right)" />

          <p>
            <strong>Step 3: Rearrange terms to isolate angular momentum <InlineMath math="L = m_e v_n r_n" /></strong>
          </p>
          <BlockMath math="m_e v_n r_n = n \frac{h}{2\pi} = n\hbar" />
        </div>

        <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-xs">
          <div className="font-bold text-sm mb-1">Theoretical Significance:</div>
          <p className="leading-relaxed">
            Bohr&apos;s empirical angular momentum quantization is revealed to be nothing other than the <strong>boundary condition for a stationary matter standing wave</strong> in a closed circular geometry! The integer <InlineMath math="n" /> represents the number of complete de Broglie wavelengths fitting along the circumference of the orbit.
          </p>
        </div>
      </section>

      {/* Section 05: Transition to Modern Quantum Mechanics */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          05. Bridge from Semiclassical Orbits to Modern Quantum Wavefunctions
        </h2>
        <p>
          While de Broglie&apos;s 1D circular standing wave was a monumental theoretical advance, modern quantum mechanics (Erwin Schrödinger, 1926) expanded this concept into three spatial dimensions:
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-slate-300 ml-2">
          <li>
            Instead of electrons traveling along rigid 1D circular tracks, the electron in an atom is described by a 3-dimensional complex wavefunction <InlineMath math="\psi(r, \theta, \phi)" /> satisfying the time-independent Schrödinger equation:
            <BlockMath math="-\frac{\hbar^2}{2m_e} \nabla^2 \psi - \frac{Ze^2}{4\pi\varepsilon_0 r} \psi = E\psi" />
          </li>
          <li>
            The physical observable is not an exact position, but rather the <strong>probability density</strong> <InlineMath math="P(r) = |\psi(r, \theta, \phi)|^2" /> of locating the electron in an infinitesimal volume element <InlineMath math="d^3r" />.
          </li>
          <li>
            For the ground state of hydrogen (<InlineMath math="n = 1, l = 0" />, the <InlineMath math="1s" /> orbital), the radial probability density <InlineMath math="P(r) = 4\pi r^2 |\psi_{1s}(r)|^2" /> reaches its absolute global maximum precisely at <InlineMath math="r = a_0 = 0.529\text{ \AA}" />!
          </li>
          <li>
            Thus, Bohr&apos;s radius <InlineMath math="a_0" /> is not a rigid railway track, but rather the <em>most probable distance</em> at which the ground-state electron cloud is detected.
          </li>
        </ul>
      </section>

      {/* Section 06: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          06. Interactive Virtual Laboratory: Matter-Wave Standing Resonance
        </h2>
        <p>
          Interact with the circular electron standing-wave simulation below. Test quantized modes (<InlineMath math="n = 1" /> through <InlineMath math="5" />) with constructive standing waves, and toggle the &ldquo;Phase Mismatch Test&rdquo; to observe destructive wave cancellation.
        </p>

        {/* Embedded Simulation 26.05 */}
        <DeBroglieBohrLab />
      </section>

      {/* Section 07: Master Solved Instructional Examples */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          07. Master Solved Instructional Examples
        </h2>
        <p className="text-sm text-slate-400">
          Work through these 4 rigorously derived examples demonstrating wavelength counting, matter-wave dimensions, angular momentum scaling, and orbital wavelength comparisons.
        </p>

        {/* Example 5.1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 5.1
            </span>
            <span className="text-xs text-slate-400 font-mono">Number of Matter Wavelengths</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              How many de Broglie wavelengths are associated with an electron revolving in the third excited state (<InlineMath math="n = 4" />) of a hydrogen atom?
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Third excited state: <InlineMath math="n = 3 + 1 = 4" /></div>
            <div>&bull; Standing-wave condition: <InlineMath math="2\pi r_n = n\lambda_n" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="\text{Number of wavelengths } N = \frac{2\pi r_n}{\lambda_n} = n" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <p>For any Bohr orbit of principal quantum number <InlineMath math="n" />, the standing-wave boundary condition requires:</p>
              <BlockMath math="2\pi r_n = n \lambda_n \implies \frac{\text{Circumference}}{\text{Wavelength}} = n" />
              <p>For the third excited state, <InlineMath math="n = 4" />, hence:</p>
              <BlockMath math="N = 4\text{ complete wavelengths}" />
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[N] = \frac{[\text{length}]}{[\text{length}]} =" /> dimensionless integer.
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Exactly <strong>4 de Broglie wavelengths</strong> fit around the orbit.
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> In general, for the <InlineMath math="n" />-th Bohr orbit, the number of matter waves fitting in the orbit is ALWAYS identically equal to <InlineMath math="n" />! Ground state (<InlineMath math="n=1" />) has 1 wavelength, <InlineMath math="n=2" /> has 2, <InlineMath math="n=3" /> has 3, and so on.
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> The standing wave has <InlineMath math="2n = 8" /> nodes and 8 antinodes arranged symmetrically around the circumference.
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 5.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Ground State Matter Wavelength</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Calculate the de Broglie wavelength of an electron in the ground state (<InlineMath math="n = 1" />) of a hydrogen atom. Compare it directly with the circumference of the first Bohr orbit. Take <InlineMath math="a_0 = 0.529\text{ \AA}" />.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; <InlineMath math="n = 1, Z = 1" /></div>
            <div>&bull; Bohr radius: <InlineMath math="r_1 = a_0 = 0.529\text{ \AA} = 5.29 \times 10^{-11}\text{ m}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="2\pi r_1 = 1 \cdot \lambda_1 \implies \lambda_1 = 2\pi a_0" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <BlockMath math="\lambda_1 = 2 \times 3.14159 \times 0.52918\text{ \AA} = 3.325\text{ \AA} = 0.3325\text{ nm} = 3.325 \times 10^{-10}\text{ m}" />
            <p className="text-sm text-slate-300">
              Checking via <InlineMath math="\lambda = h / (m_e v_1)" /> with <InlineMath math="v_1 = 2.187 \times 10^6\text{ m/s}" />:
            </p>
            <BlockMath math="\lambda_1 = \frac{6.626 \times 10^{-34}\text{ J}\cdot\text{s}}{(9.109 \times 10^{-31}\text{ kg})(2.187 \times 10^6\text{ m/s})} = 3.326 \times 10^{-10}\text{ m} = 3.33\text{ \AA}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[\lambda] = \text{\AA} = 10^{-10}\text{ m}" /> (length units).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Ground state wavelength: <InlineMath math="\lambda_1 = 3.33\text{ \AA} = 0.333\text{ nm}" />
              <br />
              &bull; Circumference of orbit: <InlineMath math="C_1 = 2\pi a_0 = 3.33\text{ \AA}" /> (Exactly equal to 1 wavelength)
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Notice that the electron matter wavelength (<InlineMath math="3.33\text{ \AA}" />) is of the exact same order of magnitude as the atom itself (<InlineMath math="\sim 1\text{ \AA}" />). This is precisely why wave nature dominates atomic-scale physics and cannot be treated with classical point-mass trajectory models!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> A single continuous wave crest and trough smoothly connects to form the fundamental circular resonant mode of the ground state.
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 5.3
            </span>
            <span className="text-xs text-slate-400 font-mono">Angular Momentum Verification</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Calculate the orbital angular momentum <InlineMath math="L" /> of an electron in the <InlineMath math="n = 3" /> stationary state of a hydrogen atom in SI units (<InlineMath math="\text{J}\cdot\text{s}" />).
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; <InlineMath math="n = 3" /></div>
            <div>&bull; Reduced Planck constant: <InlineMath math="\hbar = \frac{h}{2\pi} = \frac{6.626 \times 10^{-34}}{2 \times 3.14159} = 1.0546 \times 10^{-34}\text{ J}\cdot\text{s}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="L = n\hbar = n \frac{h}{2\pi}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <BlockMath math="L_3 = 3 \times \left(1.0546 \times 10^{-34}\text{ J}\cdot\text{s}\right) = 3.164 \times 10^{-34}\text{ J}\cdot\text{s} = 3.164 \times 10^{-34}\text{ kg}\cdot\text{m}^2/\text{s}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[L] = [\text{r} \times \text{p}] = [\text{m}][\text{kg}\cdot\text{m/s}] = \text{kg}\cdot\text{m}^2/\text{s} = \text{J}\cdot\text{s}" /> (correct angular momentum units).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Angular Momentum: <InlineMath math="L_3 = 3\hbar = 3.16 \times 10^{-34}\text{ J}\cdot\text{s}" />
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Notice that <InlineMath math="L" /> depends strictly and exclusively on <InlineMath math="n" />. It is completely independent of the atomic number <InlineMath math="Z" /> or nuclear charge! The angular momentum in <InlineMath math="n = 3" /> is <InlineMath math="3\hbar" /> for Hydrogen, Singly-ionized Helium, and Doubly-ionized Lithium alike!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> Angular momentum is a universal quantized metric of circular phase winding.
          </div>
        </div>

        {/* Example 5.4 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 5.4
            </span>
            <span className="text-xs text-slate-400 font-mono">Wavelength Scaling Across Quantum Levels</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              Determine how the de Broglie wavelength <InlineMath math="\lambda_n" /> of an orbiting electron scales with the principal quantum number <InlineMath math="n" /> and find the ratio <InlineMath math="\lambda_2 / \lambda_1" />.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Radius: <InlineMath math="r_n \propto n^2" /></div>
            <div>&bull; Velocity: <InlineMath math="v_n \propto 1/n" /></div>
            <div>&bull; Momentum: <InlineMath math="p_n = m_e v_n \propto 1/n" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="\lambda_n = \frac{h}{p_n} = \frac{h}{m_e v_n}" />
            <p className="text-sm text-slate-300">Or equivalently from the standing-wave condition:</p>
            <BlockMath math="\lambda_n = \frac{2\pi r_n}{n}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <p>Method A: From momentum:</p>
              <BlockMath math="v_n = \frac{v_1}{n} \implies \lambda_n = \frac{h}{m_e (v_1 / n)} = n \left( \frac{h}{m_e v_1} \right) = n \lambda_1" />
              <p>Method B: From orbital radius:</p>
              <BlockMath math="r_n = n^2 a_0 \implies \lambda_n = \frac{2\pi (n^2 a_0)}{n} = n (2\pi a_0) = n \lambda_1" />
              <p>Both methods prove conclusively that:</p>
              <BlockMath math="\lambda_n \propto n" />
              <p>Therefore, for <InlineMath math="n = 2" />:</p>
              <BlockMath math="\frac{\lambda_2}{\lambda_1} = \frac{2}{1} = 2 \implies \lambda_2 = 2 \times 3.33\text{ \AA} = 6.66\text{ \AA}" />
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              The ratio <InlineMath math="\lambda_2 / \lambda_1" /> is a dimensionless positive number.
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Scaling Law: <InlineMath math="\lambda_n \propto n" /> (Wavelength grows linearly with <InlineMath math="n" />)
              <br />
              &bull; Ratio: <InlineMath math="\frac{\lambda_2}{\lambda_1} = 2" />
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Students often intuitively guess that because the electron has lower kinetic energy in higher orbits (<InlineMath math="K \propto 1/n^2" />), its wavelength must shrink. In reality, <InlineMath math="\lambda = h/p" />, so smaller momentum means a <strong>longer</strong> de Broglie wavelength!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> As the electron climbs to higher orbits, its slower speed stretches out its quantum wavelength, perfectly matching the larger circumference: <InlineMath math="C_n = 2\pi (n^2 a_0) = n (n \lambda_1) = n \lambda_n" />.
          </div>
        </div>
      </section>

      {/* Section 08: Common Misconceptions & Pitfalls */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-amber-500 pl-3">
          08. Common Misconceptions &amp; IISER IAT Trap Alerts
        </h2>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 1: Confusing Standing Waves with Trajectory Undulations
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Imagining that the electron physically wiggles up and down like a roller-coaster track while moving along the orbit.
              <br />
              <strong>Correction:</strong> The wave is a matter wave representing the quantum probability amplitude of the electron. The electron does not follow a wavy snake-like trajectory; rather, the standing wave represents a stationary probability distribution.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 2: Believing de Broglie Model Works for Multi-Electron Atoms
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Assuming that de Broglie&apos;s circular wave condition solves the multi-electron problem.
              <br />
              <strong>Correction:</strong> de Broglie&apos;s standing wave derivation still relies on circular orbits with a central <InlineMath math="1/r^2" /> Coulomb potential. For multi-electron atoms, electron-electron repulsion destroys simple 1D circular symmetry, requiring full 3D multi-particle Schrödinger wave mechanics.
            </p>
          </div>
        </div>
      </section>

      {/* Section 09: Chapter 26 Grand Synthesis Matrix */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-400" />
          Chapter 26 Grand Synthesis Matrix: Evolution of Atomic Theory
        </h3>
        <p className="text-xs text-slate-400">
          A unified chronological synthesis of how atomic physics evolved from classical fluid spheres to quantum matter waves:
        </p>

        <div className="overflow-x-auto my-2">
          <table className="w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-800 text-slate-200 uppercase font-semibold">
              <tr>
                <th className="p-3">Model / Theory</th>
                <th className="p-3">Key Postulate / Architecture</th>
                <th className="p-3">Crucial Triumph</th>
                <th className="p-3">Fatal Limitation / Failure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              <tr>
                <td className="p-3 font-semibold text-amber-400">Thomson Plum Pudding (1898)</td>
                <td className="p-3">Uniform positive sphere with embedded negative corpuscles</td>
                <td className="p-3">Explained macroscopic atomic neutrality and electron emission</td>
                <td className="p-3">Could not explain large-angle (<InlineMath math="\theta > 90^\circ" />) alpha scattering</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-sky-400">Rutherford Nuclear (1911)</td>
                <td className="p-3">Tiny dense positive nucleus (<InlineMath math="10^{-15}\text{ m}" />) + planetary orbiting electrons</td>
                <td className="p-3">Explained Geiger-Marsden scattering and <InlineMath math="1/\sin^4(\theta/2)" /> law</td>
                <td className="p-3">Classical Larmor radiation collapse in <InlineMath math="10^{-11}\text{ s}" />; continuous spectrum failure</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-emerald-400">Bohr Model (1913)</td>
                <td className="p-3">Stationary orbits; <InlineMath math="mvr = n\hbar" />; <InlineMath math="\Delta E = hf" /></td>
                <td className="p-3">Derived Rydberg formula, Bohr radius <InlineMath math="a_0 \approx 0.53\text{ \AA}" />, <InlineMath math="E_1 = -13.6\text{ eV}" /></td>
                <td className="p-3">Ad hoc postulates; limited to single-electron species; no fine structure</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-purple-400">de Broglie Wave Theory (1924)</td>
                <td className="p-3">Matter waves <InlineMath math="\lambda = h/p" />; circular standing waves <InlineMath math="2\pi r = n\lambda" /></td>
                <td className="p-3">Provided fundamental wave-mechanical proof of Bohr&apos;s quantization rule <InlineMath math="L = n\hbar" /></td>
                <td className="p-3">Still restricted to 1D circular orbits; superseded by 3D Schrödinger wavefunctions</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Module Navigation Footer */}
      <div className="flex items-center justify-between border-t border-slate-800 pt-6">
        {onPrev ? (
          <button
            onClick={onPrev}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            &larr; Prev: Hydrogen Line Spectra
          </button>
        ) : <div />}
        <div className="flex items-center gap-2">
          <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Chapter 26 Detailed Read Completed
          </span>
        </div>
      </div>
    </div>
  );
};
