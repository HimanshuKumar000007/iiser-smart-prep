import { CheckCircle2, ChevronRight, HelpCircle, Layers, Lightbulb, Target } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { PVAAnalyzerLab } from './PVAAnalyzerLab';

interface ModuleProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  hasNextConcept?: boolean;
}

export function VelocityAccelerationDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
}: ModuleProps) {
  return (
    <div className="w-full space-y-8 text-white font-sans text-sm sm:text-base leading-relaxed">
      {/* ── Section 1: Velocity as a Function of Time ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 01 • Instantaneous Velocity &amp; The Phase Lead of Velocity</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Kinematics of SHM: From Position to Velocity
        </h2>
        <p className="text-white/80">
          Starting from the standard displacement equation of simple harmonic motion:
        </p>
        <BlockMath math="x(t) = A\cos(\omega t + \phi)" />
        <p className="text-white/80">
          Differentiating position with respect to time gives the instantaneous velocity:
        </p>
        <BlockMath math="v(t) = \frac{dx}{dt} = -A\omega\sin(\omega t + \phi)" />
        <p className="text-white/80">
          Using the trigonometric identity <InlineMath math="-\sin\theta = \cos(\theta + \pi/2)" />, we can rewrite this as:
        </p>
        <BlockMath math="v(t) = A\omega\cos\left(\omega t + \phi + \frac{\pi}{2}\right)" />
        <div className="p-4 rounded-xl bg-[#080C1F] border border-sky-500/30 text-xs sm:text-sm space-y-1.5 text-white/90">
          <strong className="text-sky-400 block font-heading">Fundamental Phase Quadrature Rule:</strong>
          In simple harmonic motion, <strong>velocity leads displacement by a phase angle of <InlineMath math="\pi/2" /> radians (<InlineMath math="90^\circ" />)</strong> or by one-quarter of a period (<InlineMath math="T/4" />). When displacement is zero, velocity has already reached its maximum!
        </div>
      </section>

      {/* ── Section 2: Velocity as a Function of Position ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Eliminating Time: The Velocity–Displacement Relation</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Speed at Any Point in the Oscillation
        </h2>
        <p className="text-white/80">
          In experimental physics and examination problems, time is often unmeasured, but position <InlineMath math="x" /> is known. We eliminate time by combining:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-xs space-y-2 text-white/80">
          <p><InlineMath math="\cos(\omega t + \phi) = \frac{x}{A}" /></p>
          <p><InlineMath math="\sin(\omega t + \phi) = -\frac{v}{A\omega}" /></p>
          <p>Using <InlineMath math="\cos^2\theta + \sin^2\theta = 1" />:</p>
          <BlockMath math="\left(\frac{x}{A}\right)^2 + \left(\frac{v}{A\omega}\right)^2 = 1 \implies \frac{x^2}{A^2} + \frac{v^2}{A^2\omega^2} = 1" />
          <p>Solving for velocity <InlineMath math="v" />:</p>
          <BlockMath math="v^2 = \omega^2(A^2 - x^2) \implies v(x) = \pm\omega\sqrt{A^2 - x^2}" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <strong className="text-emerald-300 block mb-1">Maximum Speed (at Mean Position x = 0):</strong>
            <BlockMath math="v_{\max} = \omega\sqrt{A^2 - 0} = A\omega" />
            At the center, potential energy is completely converted into kinetic energy.
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
            <strong className="text-rose-300 block mb-1">Zero Speed (at Extreme Positions x = ±A):</strong>
            <BlockMath math="v = \omega\sqrt{A^2 - A^2} = 0" />
            At turning limits, the particle momentarily stops to reverse direction.
          </div>
        </div>
      </section>

      {/* ── Section 3: Acceleration Analysis ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4" />
          <span>Section 03 • Acceleration Analysis &amp; Phase Antiphase</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Acceleration: The Second Derivative
        </h2>
        <p className="text-white/80">
          Differentiating velocity with respect to time:
        </p>
        <BlockMath math="a(t) = \frac{dv}{dt} = -A\omega^2\cos(\omega t + \phi) = A\omega^2\cos(\omega t + \phi + \pi)" />
        <p className="text-white/80">
          Since <InlineMath math="x = A\cos(\omega t + \phi)" />, this immediately produces the defining relation:
        </p>
        <BlockMath math="a(x) = -\omega^2 x" />
        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs sm:text-sm space-y-1.5 text-white/90">
          <strong className="text-purple-300 block font-heading">Antiphase Relationship:</strong>
          Acceleration is <strong>in opposite phase (<InlineMath math="180^\circ" /> or <InlineMath math="\pi" /> radians)</strong> with displacement! When displacement is at its positive maximum (<InlineMath math="x = +A" />), acceleration is at its negative maximum (<InlineMath math="a = -\omega^2 A" />). At the equilibrium position (<InlineMath math="x = 0" />), acceleration is identically zero!
        </div>
      </section>

      {/* ── Section 4: Position-by-Position Comparison Table ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 04 • Master Kinematic State Table</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Kinematics at Benchmark Displacements
        </h2>
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#080C1F]">
          <table className="w-full text-left text-xs text-white/80">
            <thead className="bg-black/50 text-white font-mono uppercase text-[11px] border-b border-white/10">
              <tr>
                <th className="p-3">Displacement x</th>
                <th className="p-3">Speed |v|</th>
                <th className="p-3">Acceleration Magnitude |a|</th>
                <th className="p-3">Phase Angle θ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              <tr>
                <td className="p-3 text-amber-400 font-bold">x = 0 (Mean)</td>
                <td className="p-3 text-emerald-400 font-bold">v_max = Aω</td>
                <td className="p-3 text-white/40">0</td>
                <td className="p-3">90° or 270°</td>
              </tr>
              <tr>
                <td className="p-3 text-amber-400 font-bold">x = ± A/2</td>
                <td className="p-3">v = (√3/2) Aω ≈ 0.866 v_max</td>
                <td className="p-3">a = (1/2) ω²A = 0.5 a_max</td>
                <td className="p-3">30°, 150°, 210°, 330°</td>
              </tr>
              <tr>
                <td className="p-3 text-amber-400 font-bold">x = ± A/√2</td>
                <td className="p-3">v = (1/√2) Aω ≈ 0.707 v_max</td>
                <td className="p-3">a = (1/√2) ω²A ≈ 0.707 a_max</td>
                <td className="p-3">45°, 135°, 225°, 315°</td>
              </tr>
              <tr>
                <td className="p-3 text-amber-400 font-bold">x = ± (√3/2) A</td>
                <td className="p-3">v = (1/2) Aω = 0.5 v_max</td>
                <td className="p-3">a = (√3/2) ω²A ≈ 0.866 a_max</td>
                <td className="p-3">60°, 120°, 240°, 300°</td>
              </tr>
              <tr>
                <td className="p-3 text-amber-400 font-bold">x = ± A (Extreme)</td>
                <td className="p-3 text-white/40">0</td>
                <td className="p-3 text-rose-400 font-bold">a_max = ω²A</td>
                <td className="p-3">0° or 180°</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Section 5: Interactive Laboratory ────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 05 • Interactive Physics Laboratory</span>
        </div>
        <PVAAnalyzerLab />
      </section>

      {/* ── Section 6: Solved Numerical Examples ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 06 • Fully Solved IISER IAT Numerical Problems</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mastering SHM Velocity and Acceleration Calculations
        </h2>

        {/* Example 1 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 01 • Finding A and ω from Two Displacements</span>
            <span className="text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded bg-amber-500/10">Top Recurring Exam Question</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A body executing SHM has speeds of <InlineMath math="8\text{ m/s}" /> and <InlineMath math="6\text{ m/s}" /> when its displacements from the mean position are <InlineMath math="3\text{ m}" /> and <InlineMath math="4\text{ m}" /> respectively. Determine:
            <br />
            (a) The amplitude of oscillation <InlineMath math="A" />.
            <br />
            (b) The angular frequency <InlineMath math="\omega" /> and time period <InlineMath math="T" />.
            <br />
            (c) The maximum speed <InlineMath math="v_{\max}" /> and maximum acceleration magnitude <InlineMath math="a_{\max}" />.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Set up the v² = ω²(A² - x²) system</strong></p>
            <p>1. At <InlineMath math="x_1 = 3\text{ m}, v_1 = 8\text{ m/s}" />:</p>
            <BlockMath math="8^2 = \omega^2(A^2 - 3^2) \implies 64 = \omega^2(A^2 - 9)" />
            <p>2. At <InlineMath math="x_2 = 4\text{ m}, v_2 = 6\text{ m/s}" />:</p>
            <BlockMath math="6^2 = \omega^2(A^2 - 4^2) \implies 36 = \omega^2(A^2 - 16)" />
            <p><strong className="text-amber-400">Step 2: Divide to eliminate ω and solve for A</strong></p>
            <BlockMath math="\frac{64}{36} = \frac{16}{9} = \frac{A^2 - 9}{A^2 - 16}" />
            <p>Cross-multiplying:</p>
            <BlockMath math="16(A^2 - 16) = 9(A^2 - 9) \implies 16A^2 - 256 = 9A^2 - 81" />
            <BlockMath math="7A^2 = 175 \implies A^2 = 25 \implies A = 5\text{ m}" />
            <p><strong className="text-amber-400">Step 3: Calculate ω, T, v_max, and a_max</strong></p>
            <BlockMath math="64 = \omega^2(25 - 9) = 16\omega^2 \implies \omega^2 = 4 \implies \omega = 2\text{ rad/s}" />
            <BlockMath math="T = \frac{2\pi}{\omega} = \frac{2\pi}{2} = \pi\text{ s} \approx 3.14\text{ s}" />
            <BlockMath math="v_{\max} = A\omega = 5 \times 2 = 10\text{ m/s}" />
            <BlockMath math="a_{\max} = \omega^2 A = (2^2) \times 5 = 20\text{ m/s}^2" />
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) A = 5 m; (b) ω = 2 rad/s, T = π s (3.14 s); (c) v_max = 10 m/s, a_max = 20 m/s².
            </p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 02 • Reconstruction from Maximum Kinematics</span>
            <span className="text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded bg-sky-500/10">Algebraic Decoupling</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            For a particle in SHM, the maximum velocity is <InlineMath math="v_{\max} = 16\text{ m/s}" /> and the maximum acceleration is <InlineMath math="a_{\max} = 64\text{ m/s}^2" />. Find the amplitude <InlineMath math="A" />, time period <InlineMath math="T" />, and the speed when displacement is <InlineMath math="x = 2\text{ m}" />.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Express ω and A in terms of v_max and a_max</strong></p>
            <BlockMath math="\frac{a_{\max}}{v_{\max}} = \frac{\omega^2 A}{\omega A} = \omega \implies \omega = \frac{64}{16} = 4\text{ rad/s}" />
            <BlockMath math="A = \frac{v_{\max}}{\omega} = \frac{16}{4} = 4\text{ m}" />
            <p><strong className="text-amber-400">Step 2: Period T</strong></p>
            <BlockMath math="T = \frac{2\pi}{\omega} = \frac{2\pi}{4} = \frac{\pi}{2}\text{ s} \approx 1.57\text{ s}" />
            <p><strong className="text-amber-400">Step 3: Speed at x = 2 m</strong></p>
            <BlockMath math="v(2) = \omega\sqrt{A^2 - x^2} = 4\sqrt{4^2 - 2^2} = 4\sqrt{16 - 4} = 4\sqrt{12} = 8\sqrt{3}\text{ m/s} \approx 13.86\text{ m/s}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: Amplitude A = 4 m; Period T = π/2 s (1.57 s); Speed at x=2m is 8√3 m/s (13.86 m/s).
            </p>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 03 • Acceleration-Displacement Slope Interpretation</span>
            <span className="text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded bg-purple-500/10">Graph-Based Analysis</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            The acceleration–displacement graph of an oscillating body is a straight line passing through the origin with a slope of <InlineMath math="-36\text{ s}^{-2}" />. If the amplitude of oscillation is <InlineMath math="0.25\text{ m}" />, find the frequency of oscillation and the maximum acceleration.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Relate slope to angular frequency</strong></p>
            <p>From the defining equation <InlineMath math="a = -\omega^2 x" />, the graph of <InlineMath math="a" /> versus <InlineMath math="x" /> has equation <InlineMath math="y = mx" /> where slope is <InlineMath math="-\omega^2" />:</p>
            <BlockMath math="\text{Slope} = -\omega^2 = -36 \implies \omega^2 = 36 \implies \omega = 6\text{ rad/s}" />
            <p><strong className="text-amber-400">Step 2: Frequency f</strong></p>
            <BlockMath math="f = \frac{\omega}{2\pi} = \frac{6}{2\pi} = \frac{3}{\pi}\text{ Hz} \approx 0.955\text{ Hz}" />
            <p><strong className="text-amber-400">Step 3: Maximum acceleration</strong></p>
            <BlockMath math="a_{\max} = \omega^2 A = 36 \times 0.25 = 9\text{ m/s}^2" />
            <p className="text-emerald-300 font-mono">
              Final Answer: Frequency f = 3/π Hz (0.955 Hz); Maximum acceleration a_max = 9 m/s².
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 7: Exam Traps ────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>Section 07 • High-Yield IISER IAT Traps &amp; Common Pitfalls</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 1: Assuming Max Speed Occurs at Max Acceleration</h4>
            <p className="text-xs text-white/80">
              In everyday driving, stepping on the gas yields high acceleration and rising speed. But in SHM, velocity and acceleration are strictly <strong>out of phase by <InlineMath math="90^\circ" /></strong>! Where acceleration is maximum (<InlineMath math="x = \pm A" />), velocity is exactly <strong>zero</strong>. Where speed is maximum (<InlineMath math="x = 0" />), acceleration is exactly <strong>zero</strong>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 2: Forgetting the ± Sign in Position Velocity</h4>
            <p className="text-xs text-white/80">
              When using <InlineMath math="v = \omega\sqrt{A^2 - x^2}" />, remember that an oscillating particle passes through every intermediate point <InlineMath math="x" /> twice in each cycle: once travelling toward <InlineMath math="+A" /> (<InlineMath math="v > 0" />) and once returning toward <InlineMath math="-A" /> (<InlineMath math="v < 0" />).
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 8: Module Summary ────────────────────────────────────── */}
      <section className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/20 space-y-3">
        <h3 className="text-base font-bold text-white font-heading">
          Module 04 Summary &amp; Active Recall Checklist
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Velocity leads displacement by <InlineMath math="\pi/2" /> (<InlineMath math="90^\circ" />). Maximum speed <InlineMath math="v_{\max} = A\omega" /> at <InlineMath math="x=0" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Speed as function of position: <InlineMath math="v(x) = \pm\omega\sqrt{A^2 - x^2}" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Acceleration leads displacement by <InlineMath math="\pi" /> (<InlineMath math="180^\circ" />). <InlineMath math="a(x) = -\omega^2 x" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>In phase space, the trajectory <InlineMath math="(x, v)" /> is an ellipse with semi-axes <InlineMath math="A" /> and <InlineMath math="A\omega" />.</span>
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
            <span>{isCompleted ? 'Module 04 Completed' : 'Mark Module 04 as Complete'}</span>
          </button>

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-bold font-heading bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Next: Force Law for SHM &amp; Springs</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
