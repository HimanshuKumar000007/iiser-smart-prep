import { CheckCircle2, ChevronRight, HelpCircle, Layers, Lightbulb, Target } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { SpringMassLab } from './SpringMassLab';

interface ModuleProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  hasNextConcept?: boolean;
}

export function ForceLawSHMDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
}: ModuleProps) {
  return (
    <div className="w-full space-y-8 text-white font-sans text-sm sm:text-base leading-relaxed">
      {/* ── Section 1: Physical Origin of Restoring Force ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 01 • The Linear Restoring Force &amp; Hooke’s Law</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Dynamics of SHM: The Microscopic Origin of Restoring Forces
        </h2>
        <p className="text-white/80">
          In kinematics, we described <em>how</em> an oscillator moves (<InlineMath math="a = -\omega^2 x" />). In dynamics, we uncover <em>why</em> it moves: the physical force law that governs the interaction.
        </p>
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/30 space-y-2">
          <h3 className="text-base font-bold text-amber-400 font-heading">
            Hooke’s Law of Elastic Restoring Force:
          </h3>
          <p className="text-xs sm:text-sm text-white/90">
            For small deformations within the elastic limit, the restoring force exerted by a spring or elastic medium is directly proportional to displacement from equilibrium and opposite in direction:
          </p>
          <BlockMath math="F = -kx" />
          <p className="text-xs text-white/70">
            where <InlineMath math="k" /> is the <strong>spring constant</strong> (or force constant/stiffness). SI unit: newton per meter (<InlineMath math="\text{N/m}" /> or <InlineMath math="\text{kg/s}^2" />).
          </p>
        </div>
      </section>

      {/* ── Section 2: Newton’s 2nd Law & Period Derivation ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Newton’s Second Law &amp; Mass–Spring Period</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Deriving <InlineMath math="\omega = \sqrt{k/m}" /> and <InlineMath math="T = 2\pi\sqrt{m/k}" />
        </h2>
        <p className="text-white/80">
          Applying Newton’s Second Law of Motion (<InlineMath math="F_{\text{net}} = ma = m \frac{d^2 x}{dt^2}" />) to a block of mass <InlineMath math="m" /> attached to an ideal massless spring on a frictionless horizontal plane:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-3 font-mono text-xs text-white/80">
          <BlockMath math="m\frac{d^2 x}{dt^2} = -kx \implies \frac{d^2 x}{dt^2} + \frac{k}{m}x = 0" />
          <p>Comparing this directly with the standard defining equation of SHM (<InlineMath math="\frac{d^2 x}{dt^2} + \omega^2 x = 0" />):</p>
          <BlockMath math="\omega^2 = \frac{k}{m} \implies \omega = \sqrt{\frac{k}{m}}" />
          <p>Since the time period is related to angular frequency by <InlineMath math="T = \frac{2\pi}{\omega}" />:</p>
          <BlockMath math="T = 2\pi\sqrt{\frac{m}{k}}" />
          <p>And the linear oscillation frequency is:</p>
          <BlockMath math="f = \frac{1}{T} = \frac{1}{2\pi}\sqrt{\frac{k}{m}}" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <strong className="text-amber-400 block font-heading">Inertial Factor (Mass m):</strong>
            Increasing the oscillating mass increases the system&apos;s sluggishness to acceleration. Therefore, <InlineMath math="T \propto \sqrt{m}" /> (quadrupling the mass doubles the period).
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <strong className="text-sky-400 block font-heading">Elastic Factor (Stiffness k):</strong>
            Increasing the stiffness of the spring increases the restoring acceleration for any displacement. Therefore, <InlineMath math="T \propto 1/\sqrt{k}" /> (a stiffer spring oscillates faster).
          </div>
        </div>
      </section>

      {/* ── Section 3: Horizontal vs Vertical Springs ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4" />
          <span>Section 03 • The Vertical Spring Paradox: Does Gravity Affect Period?</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Gravity Shifts Equilibrium, But Has Zero Effect on Frequency!
        </h2>
        <p className="text-white/80">
          A perennial conceptual favorite in the IISER IAT asks what happens to the period of a spring-mass oscillator when suspended vertically in Earth’s gravitational field. Let us perform the rigorous force balance:
        </p>
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs text-white/80">
          <p><strong className="text-amber-400">1. Static Equilibrium State:</strong></p>
          <p>When the mass <InlineMath math="m" /> hangs at rest, the upward spring force exactly balances gravity:</p>
          <BlockMath math="kx_0 = mg \implies x_0 = \frac{mg}{k}" />
          <p>where <InlineMath math="x_0" /> is the static extension of the spring.</p>
          <p><strong className="text-amber-400">2. Displacing by y downwards from the new equilibrium:</strong></p>
          <p>The total extension of the spring is now <InlineMath math="x_0 + y" />. The net force acting on the mass is:</p>
          <BlockMath math="F_{\text{net}} = mg - k(x_0 + y) = mg - kx_0 - ky" />
          <p>Substituting <InlineMath math="kx_0 = mg" />:</p>
          <BlockMath math="F_{\text{net}} = mg - mg - ky = -ky" />
          <p>Applying Newton&apos;s Second Law:</p>
          <BlockMath math="m\frac{d^2 y}{dt^2} = -ky \implies \frac{d^2 y}{dt^2} + \frac{k}{m}y = 0 \implies \omega = \sqrt{\frac{k}{m}}" />
        </div>
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-sm text-emerald-200">
          <strong>The Golden Conclusion:</strong> The constant downward gravitational force <InlineMath math="mg" /> is completely absorbed by the static elongation <InlineMath math="x_0 = mg/k" />. The net restoring force about this shifted equilibrium is strictly <InlineMath math="-ky" />. Therefore, <strong>the time period of a vertical spring-mass oscillator is identical to a horizontal one: <InlineMath math="T = 2\pi\sqrt{m/k}" /></strong>! Gravity neither speeds up nor slows down the oscillation.
        </div>
      </section>

      {/* ── Section 4: General SHM Condition & Parabolic Wells ───────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 04 • The Universal Approximation: Parabolic Potential Wells</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Does Simple Harmonic Motion Appear Everywhere in Physics?
        </h2>
        <p className="text-white/80">
          In atomic physics, quantum mechanics, and structural engineering, systems that look nothing like a coiled spring execute simple harmonic motion. Why?
        </p>
        <p className="text-white/80">
          Consider an arbitrary stable potential energy function <InlineMath math="U(x)" /> with an equilibrium minimum at <InlineMath math="x = 0" />. Expanding <InlineMath math="U(x)" /> in a Taylor series about <InlineMath math="x = 0" />:
        </p>
        <BlockMath math="U(x) = U(0) + \left.\frac{dU}{dx}\right|_{0} x + \frac{1}{2}\left.\frac{d^2 U}{dx^2}\right|_{0} x^2 + \frac{1}{6}\left.\frac{d^3 U}{dx^3}\right|_{0} x^3 + \dots" />
        <p className="text-white/80">
          At a point of stable equilibrium:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs text-white/80">
          <li>The first derivative is zero (equilibrium condition): <InlineMath math="\left.\frac{dU}{dx}\right|_{0} = 0" />.</li>
          <li>The second derivative is strictly positive (stable minimum): <InlineMath math="\left.\frac{d^2 U}{dx^2}\right|_{0} = k_{\text{eff}} > 0" />.</li>
          <li>Setting the arbitrary reference <InlineMath math="U(0) = 0" /> and neglecting cubic and higher terms for small displacements <InlineMath math="x \ll 1" />:</li>
        </ul>
        <BlockMath math="U(x) \approx \frac{1}{2} k_{\text{eff}} x^2 \implies F(x) = -\frac{dU}{dx} = -k_{\text{eff}} x" />
        <p className="text-xs text-white/70 italic">
          This proves mathematically that <strong>every smooth stable potential well is locally parabolic</strong>! For sufficiently small amplitudes, any conservative physical system perturbed from stable equilibrium executes Simple Harmonic Motion.
        </p>
      </section>

      {/* ── Section 5: Spring Combinations ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 05 • Spring Combinations: Series, Parallel &amp; Cut Springs</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Series, Parallel, and Cutting Shortcuts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading">1. Springs in Series</h4>
            <p className="text-xs text-white/70">
              Same restoring force <InlineMath math="F" /> throughout, displacements add: <InlineMath math="x = x_1 + x_2" />.
            </p>
            <BlockMath math="\frac{1}{k_{\text{eff}}} = \frac{1}{k_1} + \frac{1}{k_2} \implies k_{\text{eff}} = \frac{k_1 k_2}{k_1 + k_2}" />
            <BlockMath math="T = 2\pi\sqrt{\frac{m(k_1+k_2)}{k_1 k_2}}" />
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading">2. Springs in Parallel</h4>
            <p className="text-xs text-white/70">
              Same displacement <InlineMath math="x" />, restoring forces add: <InlineMath math="F = F_1 + F_2" />.
            </p>
            <BlockMath math="k_{\text{eff}} = k_1 + k_2" />
            <BlockMath math="T = 2\pi\sqrt{\frac{m}{k_1 + k_2}}" />
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-purple-400 font-heading">3. Cutting a Spring</h4>
            <p className="text-xs text-white/70">
              For any uniform spring, the product of stiffness and natural length is invariant:
            </p>
            <BlockMath math="k \cdot L = \text{constant}" />
            <p className="text-xs text-purple-300">
              If cut into <InlineMath math="n" /> equal segments, each piece has length <InlineMath math="L/n" /> and stiffness <InlineMath math="k' = n \cdot k" />!
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 6: Interactive Laboratory ────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 06 • Interactive Physics Laboratory</span>
        </div>
        <SpringMassLab />
      </section>

      {/* ── Section 7: Solved Numerical Examples ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 07 • Fully Solved IISER IAT Numerical Problems</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mastering Force Law Calculations
        </h2>

        {/* Example 1 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 01 • Dynamic Properties of a Horizontal Spring-Mass</span>
            <span className="text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded bg-emerald-500/10">Standard Numerical</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A block of mass <InlineMath math="m = 0.5\text{ kg}" /> is attached to a horizontal spring of force constant <InlineMath math="k = 200\text{ N/m}" />. It is pulled a distance <InlineMath math="A = 5\text{ cm} = 0.05\text{ m}" /> from equilibrium and released from rest. Find:
            <br />
            (a) The angular frequency <InlineMath math="\omega" /> and time period <InlineMath math="T" />.
            <br />
            (b) The maximum restoring force experienced by the block.
            <br />
            (c) The restoring force and acceleration when the block is halfway to the equilibrium position (<InlineMath math="x = 2.5\text{ cm}" />).
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Calculate ω and T</strong></p>
            <BlockMath math="\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{200}{0.5}} = \sqrt{400} = 20\text{ rad/s}" />
            <BlockMath math="T = \frac{2\pi}{\omega} = \frac{2\pi}{20} = \frac{\pi}{10}\text{ s} \approx 0.314\text{ s}" />
            <p><strong className="text-amber-400">Step 2: Maximum restoring force</strong></p>
            <BlockMath math="|F_{\max}| = kA = 200\text{ N/m} \times 0.05\text{ m} = 10\text{ N}" />
            <p><strong className="text-amber-400">Step 3: Force and acceleration at x = 2.5 cm = 0.025 m</strong></p>
            <BlockMath math="F = -kx = -200 \times 0.025 = -5.0\text{ N}" />
            <BlockMath math="a = \frac{F}{m} = \frac{-5.0}{0.5} = -10.0\text{ m/s}^2" />
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) ω = 20 rad/s, T = 0.314 s; (b) F_max = 10 N; (c) F = -5 N, a = -10 m/s².
            </p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 02 • Static Extension to Oscillation Period</span>
            <span className="text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded bg-sky-500/10">IISER IAT Classic</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            When a metal bob of mass <InlineMath math="m = 200\text{ g}" /> is hung from a vertical spring, it stretches the spring by a static distance <InlineMath math="x_0 = 4.9\text{ cm}" /> to reach equilibrium. The bob is then pulled down slightly and released. Calculate the time period of oscillation (take <InlineMath math="g = 9.8\text{ m/s}^2" />).
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Determine k from static equilibrium</strong></p>
            <BlockMath math="kx_0 = mg \implies \frac{m}{k} = \frac{x_0}{g}" />
            <p><strong className="text-amber-400">Step 2: Express period directly in terms of static extension!</strong></p>
            <p>Notice how mass <InlineMath math="m" /> completely cancels out:</p>
            <BlockMath math="T = 2\pi\sqrt{\frac{m}{k}} = 2\pi\sqrt{\frac{x_0}{g}}" />
            <BlockMath math="T = 2\pi\sqrt{\frac{0.049\text{ m}}{9.8\text{ m/s}^2}} = 2\pi\sqrt{\frac{1}{200}} = 2\pi\sqrt{0.005} \approx 2\pi \times 0.07071 \approx 0.444\text{ s}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: T = 2π√(x₀/g) ≈ 0.444 s. (Notice: The mass 200 g is redundant information!).
            </p>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 03 • Spring Cut in 1 : 2 Ratio</span>
            <span className="text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded bg-purple-500/10">Cutting Transformation</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A spring of stiffness <InlineMath math="k" /> has an oscillation frequency <InlineMath math="f" /> when attached to a mass <InlineMath math="m" />. The spring is now cut into two pieces whose lengths are in the ratio <InlineMath math="1 : 2" />. If the mass <InlineMath math="m" /> is suspended from the shorter piece, what will be the new oscillation frequency?
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Find stiffness of shorter segment</strong></p>
            <p>Let original length be <InlineMath math="L" />. The shorter piece has length <InlineMath math="L_1 = \frac{1}{1+2}L = \frac{L}{3}" />.</p>
            <p>Since <InlineMath math="k \cdot L = \text{const}" />:</p>
            <BlockMath math="k_1 L_1 = k L \implies k_1 \left(\frac{L}{3}\right) = k L \implies k_1 = 3k" />
            <p><strong className="text-amber-400">Step 2: Calculate new frequency f&apos;</strong></p>
            <BlockMath math="f' = \frac{1}{2\pi}\sqrt{\frac{k_1}{m}} = \frac{1}{2\pi}\sqrt{\frac{3k}{m}} = \sqrt{3} \times \left(\frac{1}{2\pi}\sqrt{\frac{k}{m}}\right) = \sqrt{3}f \approx 1.732f" />
            <p className="text-emerald-300 font-mono">
              Final Answer: New frequency is f√3 (increases by approximately 73.2%).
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
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 1: Believing a Cut Spring Becomes Softer</h4>
            <p className="text-xs text-white/80">
              Students often think cutting a spring weakens it. In reality, <strong>shorter springs are stiffer</strong>! Because <InlineMath math="k \propto 1/L" />, halving the length doubles the spring constant (<InlineMath math="k' = 2k" />).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 2: Believing g Changes Spring-Mass Period</h4>
            <p className="text-xs text-white/80">
              Taking a spring-mass oscillator to the Moon (<InlineMath math="g/6" />) changes its static extension (<InlineMath math="x_0" /> drops to one-sixth), but its time period <InlineMath math="T = 2\pi\sqrt{m/k}" /> remains <strong>100% unchanged</strong>!
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 9: Module Summary ────────────────────────────────────── */}
      <section className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/20 space-y-3">
        <h3 className="text-base font-bold text-white font-heading">
          Module 05 Summary &amp; Active Recall Checklist
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Restoring force: <InlineMath math="F = -kx" />. Period: <InlineMath math="T = 2\pi\sqrt{m/k}" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Gravity shifts equilibrium by <InlineMath math="x_0 = mg/k" /> but does NOT alter <InlineMath math="T" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Series: <InlineMath math="1/k_{\text{eff}} = 1/k_1 + 1/k_2" />. Parallel: <InlineMath math="k_{\text{eff}} = k_1 + k_2" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Cutting spring: <InlineMath math="k \cdot L = \text{const}" />. Shorter spring is stiffer.</span>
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
            <span>{isCompleted ? 'Module 05 Completed' : 'Mark Module 05 as Complete'}</span>
          </button>

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-bold font-heading bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Next: Energy in Simple Harmonic Motion</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
