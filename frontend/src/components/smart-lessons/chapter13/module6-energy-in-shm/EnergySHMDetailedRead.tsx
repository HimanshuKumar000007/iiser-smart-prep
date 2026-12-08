import { CheckCircle2, ChevronRight, HelpCircle, Layers, Lightbulb, Target } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { SHMEnergyLab } from './SHMEnergyLab';

interface ModuleProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  hasNextConcept?: boolean;
}

export function EnergySHMDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
}: ModuleProps) {
  return (
    <div className="w-full space-y-8 text-white font-sans text-sm sm:text-base leading-relaxed">
      {/* ── Section 1: Potential Energy ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 01 • Elastic Potential Energy in Simple Harmonic Motion</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Storing Energy in the Restoring Field: <InlineMath math="U(x) = \frac{1}{2}kx^2" />
        </h2>
        <p className="text-white/80">
          To displace a particle from its equilibrium position (<InlineMath math="x = 0" />) against a linear restoring force <InlineMath math="F_{\text{ext}} = -F_{\text{restoring}} = +kx" />, external work must be performed. This work is stored as potential energy <InlineMath math="U(x)" />:
        </p>
        <BlockMath math="U(x) = \int_0^x F_{\text{ext}}\,dx' = \int_0^x kx'\,dx' = \frac{1}{2}kx^2" />
        <p className="text-white/80">
          Since <InlineMath math="k = m\omega^2" />, this can equivalently be written in terms of mass and angular frequency:
        </p>
        <BlockMath math="U(x) = \frac{1}{2}m\omega^2 x^2" />
        <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 text-xs sm:text-sm space-y-1.5 text-white/90">
          <strong className="text-amber-400 block font-heading">Symmetry of Potential Energy:</strong>
          Because <InlineMath math="U(x) \propto x^2" />, the potential energy is an even function: <InlineMath math="U(-x) = U(+x)" />. Compressing a spring by <InlineMath math="5\text{ cm}" /> stores the exact same energy as stretching it by <InlineMath math="5\text{ cm}" />. It forms a symmetric upward-opening parabola centered at <InlineMath math="x = 0" />.
        </div>
      </section>

      {/* ── Section 2: Kinetic Energy ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Kinetic Energy as a Function of Position</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Kinetic Energy Curve: <InlineMath math="K(x) = \frac{1}{2}m\omega^2(A^2 - x^2)" />
        </h2>
        <p className="text-white/80">
          The kinetic energy of the oscillating particle of mass <InlineMath math="m" /> moving with speed <InlineMath math="v" /> is given by:
        </p>
        <BlockMath math="K = \frac{1}{2}mv^2" />
        <p className="text-white/80">
          Substituting the position-dependent velocity formula <InlineMath math="v^2 = \omega^2(A^2 - x^2)" />:
        </p>
        <BlockMath math="K(x) = \frac{1}{2}m\omega^2(A^2 - x^2) = \frac{1}{2}k(A^2 - x^2)" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
            <strong className="text-emerald-300 block font-heading">Maximum Kinetic Energy (x = 0):</strong>
            <BlockMath math="K_{\max} = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2" />
            As the particle rushes through the equilibrium position, all stored potential energy has transformed into motion.
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1">
            <strong className="text-rose-300 block font-heading">Zero Kinetic Energy (x = ±A):</strong>
            <BlockMath math="K(\pm A) = \frac{1}{2}k(A^2 - A^2) = 0" />
            At the turning points, velocity vanishes completely and kinetic energy drops to zero.
          </div>
        </div>
      </section>

      {/* ── Section 3: Total Mechanical Energy ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4" />
          <span>Section 03 • Total Mechanical Energy Conservation</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Invariant Sum: <InlineMath math="E = K + U = \frac{1}{2}kA^2" />
        </h2>
        <p className="text-white/80">
          Summing kinetic and potential energies at any arbitrary displacement <InlineMath math="x" />:
        </p>
        <BlockMath math="E = K(x) + U(x) = \frac{1}{2}k(A^2 - x^2) + \frac{1}{2}kx^2 = \frac{1}{2}kA^2" />
        <BlockMath math="E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 = 2\pi^2 m f^2 A^2 = \text{constant}" />
        <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs sm:text-sm space-y-1 text-white/90">
          <strong className="text-sky-300 block font-heading">Universal Energy Proportionality:</strong>
          Total mechanical energy of a harmonic oscillator is:
          <ul className="list-disc pl-5 space-y-0.5 text-xs text-white/80">
            <li>Directly proportional to the mass: <InlineMath math="E \propto m" /></li>
            <li>Directly proportional to the square of angular frequency: <InlineMath math="E \propto \omega^2" /> (or <InlineMath math="f^2" />)</li>
            <li><strong>Directly proportional to the square of amplitude: <InlineMath math="E \propto A^2" /></strong> (Doubling amplitude quadruples total energy!)</li>
          </ul>
        </div>
      </section>

      {/* ── Section 4: Special Displacement Ratios ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 04 • High-Yield Energy Ratios at Benchmark Points</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Where Does <InlineMath math="K = U" />? Where Does <InlineMath math="K = 3U" />?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-purple-500/30 space-y-2">
            <h4 className="text-sm font-bold text-purple-400 font-heading">1. Point of Equal Energy (K = U)</h4>
            <p className="text-xs text-white/70">
              Equating potential and kinetic expressions:
            </p>
            <BlockMath math="\frac{1}{2}kx^2 = \frac{1}{2}k(A^2 - x^2) \implies 2x^2 = A^2" />
            <BlockMath math="x = \pm \frac{A}{\sqrt{2}} \approx \pm 0.707\,A" />
            <p className="text-xs text-purple-300 font-mono">Here K = U = E/2 (50% each)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/30 space-y-2">
            <h4 className="text-sm font-bold text-emerald-400 font-heading">2. Kinetic Dominance (K = 3U)</h4>
            <p className="text-xs text-white/70">
              At what position is kinetic energy 75% of total?
            </p>
            <BlockMath math="U = \frac{1}{4}E \implies \frac{1}{2}kx^2 = \frac{1}{4}\left(\frac{1}{2}kA^2\right)" />
            <BlockMath math="x = \pm \frac{A}{2} = \pm 0.5\,A" />
            <p className="text-xs text-emerald-300 font-mono">Here K = 3U (K = 75%, U = 25%)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/30 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading">3. Potential Dominance (U = 3K)</h4>
            <p className="text-xs text-white/70">
              At what position is potential energy 75% of total?
            </p>
            <BlockMath math="U = \frac{3}{4}E \implies \frac{1}{2}kx^2 = \frac{3}{4}\left(\frac{1}{2}kA^2\right)" />
            <BlockMath math="x = \pm \frac{\sqrt{3}}{2}A \approx \pm 0.866\,A" />
            <p className="text-xs text-amber-300 font-mono">Here U = 3K (U = 75%, K = 25%)</p>
          </div>
        </div>
      </section>

      {/* ── Section 5: Frequency Doubling of Energy ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 05 • Mathematical Proof: The 2ω Frequency of Energy</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Does Energy Oscillate at Twice the System Frequency?
        </h2>
        <p className="text-white/80">
          Substituting <InlineMath math="x(t) = A\cos(\omega t + \phi)" /> and <InlineMath math="v(t) = -A\omega\sin(\omega t + \phi)" /> into the energy expressions:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-3 font-mono text-xs text-white/80">
          <BlockMath math="U(t) = \frac{1}{2}kA^2\cos^2(\omega t + \phi)" />
          <BlockMath math="K(t) = \frac{1}{2}kA^2\sin^2(\omega t + \phi)" />
          <p>Using the trigonometric double-angle identities <InlineMath math="\cos^2\theta = \frac{1+\cos 2\theta}{2}" /> and <InlineMath math="\sin^2\theta = \frac{1-\cos 2\theta}{2}" />:</p>
          <BlockMath math="U(t) = \frac{1}{4}kA^2 [1 + \cos(2\omega t + 2\phi)] = \frac{E}{2} [1 + \cos(2\omega t + 2\phi)]" />
          <BlockMath math="K(t) = \frac{1}{4}kA^2 [1 - \cos(2\omega t + 2\phi)] = \frac{E}{2} [1 - \cos(2\omega t + 2\phi)]" />
        </div>
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm text-rose-200 space-y-1">
          <strong>The 2ω Frequency Theorem:</strong>
          While the displacement <InlineMath math="x(t)" /> completes 1 cycle in time <InlineMath math="T" />, kinetic energy reaches maximum twice (passing through <InlineMath math="x = 0" /> in both forward and backward directions), and potential energy reaches maximum twice (at <InlineMath math="+A" /> and <InlineMath math="-A" />).
          <BlockMath math="\omega_E = 2\omega, \quad f_E = 2f, \quad T_E = \frac{T}{2}" />
          If an oscillator has a frequency of <InlineMath math="50\text{ Hz}" />, its kinetic and potential energies oscillate at <InlineMath math="100\text{ Hz}" />!
        </div>
      </section>

      {/* ── Section 6: Interactive Laboratory ────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 06 • Interactive Physics Laboratory</span>
        </div>
        <SHMEnergyLab />
      </section>

      {/* ── Section 7: Solved Numerical Examples ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 07 • Fully Solved IISER IAT Numerical Problems</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mastering Energy Calculations &amp; Ratios
        </h2>

        {/* Example 1 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 01 • Fraction of Energy that is Kinetic</span>
            <span className="text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded bg-emerald-500/10">Ratio Analysis</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A particle executes SHM with amplitude <InlineMath math="A" />. What fraction of the total mechanical energy is kinetic, and what fraction is potential, when the displacement is <InlineMath math="x = A/3" />?
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Calculate Potential Energy Fraction</strong></p>
            <BlockMath math="\frac{U}{E} = \frac{\frac{1}{2}kx^2}{\frac{1}{2}kA^2} = \left(\frac{x}{A}\right)^2 = \left(\frac{1}{3}\right)^2 = \frac{1}{9}" />
            <p>Therefore, potential energy is <InlineMath math="1/9" /> of the total energy (<InlineMath math="\approx 11.11\%" />).</p>
            <p><strong className="text-amber-400">Step 2: Calculate Kinetic Energy Fraction</strong></p>
            <BlockMath math="\frac{K}{E} = 1 - \frac{U}{E} = 1 - \frac{1}{9} = \frac{8}{9}" />
            <p>Therefore, kinetic energy is <InlineMath math="8/9" /> of the total energy (<InlineMath math="\approx 88.89\%" />).</p>
            <p className="text-emerald-300 font-mono">
              Final Answer: U/E = 1/9 (11.1%); K/E = 8/9 (88.9%).
            </p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 02 • Total Energy and Max Kinematics</span>
            <span className="text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded bg-sky-500/10">Numerical Synthesis</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A mass of <InlineMath math="m = 0.2\text{ kg}" /> executes SHM on a spring of stiffness <InlineMath math="k = 80\text{ N/m}" /> with an amplitude of <InlineMath math="A = 0.1\text{ m} = 10\text{ cm}" />. Calculate:
            <br />
            (a) Total mechanical energy <InlineMath math="E" />.
            <br />
            (b) Maximum velocity <InlineMath math="v_{\max}" />.
            <br />
            (c) Kinetic energy and potential energy at displacement <InlineMath math="x = 0.06\text{ m}" />.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Total mechanical energy</strong></p>
            <BlockMath math="E = \frac{1}{2}kA^2 = \frac{1}{2}(80)(0.1)^2 = 40 \times 0.01 = 0.40\text{ J}" />
            <p><strong className="text-amber-400">Step 2: Maximum velocity</strong></p>
            <BlockMath math="\frac{1}{2}mv_{\max}^2 = E \implies v_{\max} = \sqrt{\frac{2E}{m}} = \sqrt{\frac{2(0.40)}{0.2}} = \sqrt{4} = 2.0\text{ m/s}" />
            <p><strong className="text-amber-400">Step 3: Energies at x = 0.06 m</strong></p>
            <BlockMath math="U = \frac{1}{2}kx^2 = \frac{1}{2}(80)(0.06)^2 = 40 \times 0.0036 = 0.144\text{ J}" />
            <BlockMath math="K = E - U = 0.40 - 0.144 = 0.256\text{ J}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) E = 0.40 J; (b) v_max = 2.0 m/s; (c) U = 0.144 J, K = 0.256 J.
            </p>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 03 • Frequency Doubling in Examination Context</span>
            <span className="text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded bg-purple-500/10">Frequency Trap</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A linear harmonic oscillator has a displacement described by <InlineMath math="x(t) = 4\cos(100\pi t)\text{ cm}" />.
            <br />
            (a) What is the frequency of oscillation of the particle?
            <br />
            (b) What is the frequency of oscillation of its kinetic energy?
            <br />
            (c) How many times per second does the kinetic energy reach its maximum value?
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Particle frequency</strong></p>
            <BlockMath math="\omega = 100\pi\text{ rad/s} \implies f = \frac{\omega}{2\pi} = \frac{100\pi}{2\pi} = 50\text{ Hz}" />
            <p><strong className="text-amber-400">Step 2: Frequency of kinetic energy</strong></p>
            <p>From <InlineMath math="K(t) = \frac{E}{2}[1 - \cos(2\omega t)]" />, the angular frequency of <InlineMath math="K" /> is <InlineMath math="\omega_K = 2\omega = 200\pi\text{ rad/s}" />:</p>
            <BlockMath math="f_K = 2f = 2 \times 50\text{ Hz} = 100\text{ Hz}" />
            <p><strong className="text-amber-400">Step 3: Number of kinetic energy maxima per second</strong></p>
            <p>Kinetic energy reaches its maximum value once per cycle of <InlineMath math="K(t)" />, which occurs <InlineMath math="f_K = 100" /> times per second (twice during each of the 50 mechanical cycles).</p>
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) f = 50 Hz; (b) f_K = 100 Hz; (c) 100 times per second.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 8: Exam Traps ────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>Section 08 • High-Yield IISER IAT Traps &amp; Common Pitfalls</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 1: The Linear Midpoint Trap (x = A/2)</h4>
            <p className="text-xs text-white/80">
              Students constantly guess that at halfway to the extreme (<InlineMath math="x = A/2" />), kinetic and potential energies are equal (<InlineMath math="K = U" />). <strong>This is completely false!</strong> Because <InlineMath math="U \propto x^2" />, at <InlineMath math="x = A/2" />, <InlineMath math="U = E/4" /> (25%) and <InlineMath math="K = 3E/4" /> (75%). <InlineMath math="K = U" /> occurs strictly at <InlineMath math="x = A/\sqrt{2} \approx 0.707\,A" />!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 2: Average Energy with Respect to Time vs Position</h4>
            <p className="text-xs text-white/80">
              The time-average kinetic energy over one full period is <InlineMath math="\langle K \rangle_t = \frac{1}{2}E" />. But the space-average (average over distance <InlineMath math="x" /> from <InlineMath math="0" /> to <InlineMath math="A" />) is:
              <BlockMath math="\langle K \rangle_x = \frac{1}{A}\int_0^A \frac{1}{2}k(A^2 - x^2)dx = \frac{2}{3}E" />
              Do not confuse the time-average (<InlineMath math="E/2" />) with the space-average (<InlineMath math="2E/3" />)!
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 9: Module Summary ────────────────────────────────────── */}
      <section className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/20 space-y-3">
        <h3 className="text-base font-bold text-white font-heading">
          Module 06 Summary &amp; Active Recall Checklist
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span><InlineMath math="U(x) = \frac{1}{2}kx^2" />, <InlineMath math="K(x) = \frac{1}{2}k(A^2 - x^2)" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Total energy <InlineMath math="E = \frac{1}{2}kA^2 = \text{constant}" /> (<InlineMath math="E \propto A^2" />).</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span><InlineMath math="K = U" /> at <InlineMath math="x = \pm A/\sqrt{2}" />; <InlineMath math="K = 3U" /> at <InlineMath math="x = \pm A/2" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Kinetic and potential energies oscillate at twice the frequency: <InlineMath math="f_E = 2f" />, <InlineMath math="T_E = T/2" />.</span>
          </li>
        </ul>

        {/* Completion & Next Module CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-white/10">
          <button
            onClick={onToggleComplete}
            className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold font-heading flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-white/10 text-white/80 hover:bg-white/15 border border-white/10'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{isCompleted ? 'Module 06 Completed' : 'Mark Module 06 as Complete'}</span>
          </button>

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-bold font-heading bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Next: The Simple Pendulum</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
