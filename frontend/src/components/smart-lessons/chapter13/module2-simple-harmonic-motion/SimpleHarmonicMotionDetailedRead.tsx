import { CheckCircle2, ChevronRight, HelpCircle, Layers, Lightbulb, Target } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { SHMPhaseLab } from './SHMPhaseLab';

interface ModuleProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  hasNextConcept?: boolean;
}

export function SimpleHarmonicMotionDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
}: ModuleProps) {
  return (
    <div className="w-full space-y-8 text-white font-sans text-sm sm:text-base leading-relaxed">
      {/* ── Section 1: Physical Intuition & Meaning of SHM ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 01 • The Defining Criterion of Simple Harmonic Motion</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          What Makes an Oscillation &quot;Simple Harmonic&quot;?
        </h2>
        <p className="text-white/80">
          Not all oscillations are harmonic. A bouncing rubber ball between two rigid plates oscillates back and forth, but its acceleration is constant (<InlineMath math="g" />) downwards rather than proportional to displacement.
        </p>
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/30 space-y-2">
          <h3 className="text-base font-bold text-amber-400 font-heading">
            The Fundamental Physical Definition of SHM:
          </h3>
          <p className="text-xs sm:text-sm text-white/90">
            A particle is said to execute <strong>Simple Harmonic Motion (SHM)</strong> if its acceleration is directly proportional to its displacement from the mean (equilibrium) position and is always directed towards that mean position.
          </p>
          <BlockMath math="a = -\omega^2 x" />
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2 text-xs">
          <h4 className="text-sm font-bold text-rose-400 font-heading flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            The Profound Significance of the Negative Sign
          </h4>
          <p className="text-white/80">
            The negative sign in <InlineMath math="a = -\omega^2 x" /> is the bedrock of dynamic stability:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-white/70">
            <li>
              When displaced in the positive direction (<InlineMath math="x > 0" />), acceleration is negative (<InlineMath math="a < 0" />), decelerating the body and pulling it back leftward.
            </li>
            <li>
              When displaced in the negative direction (<InlineMath math="x < 0" />), acceleration is positive (<InlineMath math="a > 0" />), pulling it back rightward.
            </li>
            <li>
              <strong>Catastrophic Counterfactual:</strong> If the relation were <InlineMath math="a = +\omega^2 x" />, displacement would accelerate the particle away from equilibrium, yielding exponential runaway solutions <InlineMath math="x(t) = C_1 e^{\omega t} + C_2 e^{-\omega t}" />. That represents an <em>unstable equilibrium</em> (like a pencil balanced on its sharp tip).
            </li>
          </ul>
        </div>
      </section>

      {/* ── Section 2: Differential Equation ─────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Derivation of the SHM Differential Equation</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          From Calculus to Pure Sinusoids
        </h2>
        <p className="text-white/80">
          By definition, acceleration is the second time-derivative of position: <InlineMath math="a = \frac{d^2 x}{dt^2}" />. Substituting this into the defining SHM condition:
        </p>
        <BlockMath math="\frac{d^2 x}{dt^2} = -\omega^2 x \implies \frac{d^2 x}{dt^2} + \omega^2 x = 0" />
        <p className="text-white/80">
          This is a <strong>homogeneous, second-order linear ordinary differential equation</strong> with constant coefficients. We seek a mathematical function whose second derivative is equal to the negative of the function itself multiplied by a positive constant <InlineMath math="\omega^2" />. The only real elementary functions possessing this unique mathematical property are the <em>sine</em> and <em>cosine</em> functions:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-xs space-y-2">
          <p>Let <InlineMath math="x(t) = A\cos(\omega t + \phi)" /></p>
          <p>1st derivative: <InlineMath math="\frac{dx}{dt} = -A\omega\sin(\omega t + \phi)" /></p>
          <p>2nd derivative: <InlineMath math="\frac{d^2 x}{dt^2} = -A\omega^2\cos(\omega t + \phi) = -\omega^2 [A\cos(\omega t + \phi)] = -\omega^2 x" /></p>
          <p className="text-emerald-400">Identity satisfied: d²x/dt² + ω²x = 0 identically for all t!</p>
        </div>
      </section>

      {/* ── Section 3: General Displacement Solutions ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4" />
          <span>Section 03 • The Universal Displacement Equations &amp; Phase Parameters</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Sine vs Cosine: The Two Faces of Harmonic Displacement
        </h2>
        <p className="text-white/80">
          Depending on our chosen reference origin for time (<InlineMath math="t = 0" />), the displacement can be expressed in either cosine or sine format:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading">Standard Cosine Form</h3>
            <BlockMath math="x(t) = A\cos(\omega t + \phi)" />
            <p className="text-xs text-white/70">
              Preferred when timing begins near an extreme position. If <InlineMath math="\phi = 0" />, then at <InlineMath math="t = 0" /> the particle is at <InlineMath math="x(0) = +A" /> with zero initial velocity.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-sky-500/20 space-y-2">
            <h3 className="text-sm font-bold text-sky-400 font-heading">Standard Sine Form</h3>
            <BlockMath math="x(t) = A\sin(\omega t + \phi')" />
            <p className="text-xs text-white/70">
              Preferred when timing begins near the mean position. If <InlineMath math="\phi' = 0" />, then at <InlineMath math="t = 0" /> the particle is at <InlineMath math="x(0) = 0" /> moving toward <InlineMath math="+x" /> with maximum speed <InlineMath math="v_0 = A\omega" />.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
          <h4 className="text-sm font-bold text-white font-heading">Anatomy of the Arguments:</h4>
          <ul className="list-disc pl-5 space-y-1.5 text-white/80">
            <li>
              <strong>Amplitude (<InlineMath math="A" />):</strong> The peak positive displacement from <InlineMath math="x = 0" />. Determined entirely by total mechanical energy.
            </li>
            <li>
              <strong>Angular Frequency (<InlineMath math="\omega" />):</strong> The angular velocity of the reference circle (<InlineMath math="\text{rad/s}" />). Fixed strictly by physical properties of the system (e.g. <InlineMath math="\sqrt{k/m}" /> or <InlineMath math="\sqrt{g/L}" />).
            </li>
            <li>
              <strong>Instantaneous Phase (<InlineMath math="\theta(t) = \omega t + \phi" />):</strong> The total angle in radians that defines both the exact position and instantaneous direction of motion at time <InlineMath math="t" />.
            </li>
            <li>
              <strong>Initial Phase or Epoch (<InlineMath math="\phi" />):</strong> The phase angle at the starting instant <InlineMath math="t = 0" />. Tells us where the oscillator was located and in which direction it was moving when our stopwatch started.
            </li>
          </ul>
        </div>
      </section>

      {/* ── Section 4: Initial Conditions & Amplitude Derivation ─────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 04 • Mathematical Derivation of Amplitude &amp; Phase from Initial Conditions</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Solving the Initial Value Problem: <InlineMath math="x_0" /> and <InlineMath math="v_0" />
        </h2>
        <p className="text-white/80">
          Suppose at time <InlineMath math="t = 0" />, an oscillator of angular frequency <InlineMath math="\omega" /> is released with initial position <InlineMath math="x(0) = x_0" /> and initial velocity <InlineMath math="v(0) = v_0" />. How do we rigorously compute <InlineMath math="A" /> and <InlineMath math="\phi" />?
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-3 font-mono text-xs text-white/80">
          <p>1. From displacement: <InlineMath math="x(0) = A\cos\phi = x_0" /> &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; (Eq. 1)</p>
          <p>2. Differentiating displacement: <InlineMath math="v(t) = -A\omega\sin(\omega t + \phi)" /></p>
          <p>At <InlineMath math="t = 0" />: <InlineMath math="v(0) = -A\omega\sin\phi = v_0 \implies A\sin\phi = -\frac{v_0}{\omega}" /> &nbsp; &nbsp; (Eq. 2)</p>
          <p>3. Square and add Eq. 1 and Eq. 2 to eliminate <InlineMath math="\phi" />:</p>
          <BlockMath math="A^2 \cos^2\phi + A^2 \sin^2\phi = x_0^2 + \left(-\frac{v_0}{\omega}\right)^2" />
          <BlockMath math="A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}}" />
          <p>4. Divide Eq. 2 by Eq. 1 to find the initial phase <InlineMath math="\phi" />:</p>
          <BlockMath math="\tan\phi = -\frac{v_0}{\omega x_0}" />
        </div>
      </section>

      {/* ── Section 5: Interactive Laboratory ────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 05 • Interactive Physics Laboratory</span>
        </div>
        <SHMPhaseLab />
      </section>

      {/* ── Section 6: Solved Numerical Examples ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 06 • Fully Solved IISER IAT Numerical Problems</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mastering SHM Equation Analysis
        </h2>

        {/* Example 1 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 01 • Parameter Extraction from Wave Function</span>
            <span className="text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded bg-emerald-500/10">Standard Foundation</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A particle executes SHM described by the equation <InlineMath math="x(t) = 0.06\cos(10\pi t + \pi/4)" />, where <InlineMath math="x" /> is in meters and <InlineMath math="t" /> is in seconds. Determine:
            <br />
            (a) Amplitude <InlineMath math="A" />, angular frequency <InlineMath math="\omega" />, and linear frequency <InlineMath math="f" />.
            <br />
            (b) Time period <InlineMath math="T" /> and initial phase <InlineMath math="\phi" />.
            <br />
            (c) The initial position <InlineMath math="x(0)" /> and initial velocity <InlineMath math="v(0)" />.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Direct comparison with x(t) = A cos(ωt + φ)</strong></p>
            <p>Amplitude: <InlineMath math="A = 0.06\text{ m} = 6\text{ cm}" />.</p>
            <p>Angular frequency: <InlineMath math="\omega = 10\pi\text{ rad/s} \approx 31.42\text{ rad/s}" />.</p>
            <p>Linear frequency: <InlineMath math="f = \frac{\omega}{2\pi} = \frac{10\pi}{2\pi} = 5\text{ Hz}" />.</p>
            <p><strong className="text-amber-400">Step 2: Period and initial phase</strong></p>
            <p>Time period: <InlineMath math="T = \frac{1}{f} = \frac{1}{5} = 0.2\text{ s}" />.</p>
            <p>Initial phase: <InlineMath math="\phi = \pi/4\text{ rad} = 45^\circ" />.</p>
            <p><strong className="text-amber-400">Step 3: Initial kinematics at t = 0</strong></p>
            <BlockMath math="x(0) = 0.06\cos(\pi/4) = 0.06 \times \frac{1}{\sqrt{2}} \approx 0.0424\text{ m} = 4.24\text{ cm}" />
            <BlockMath math="v(t) = \frac{dx}{dt} = -0.06(10\pi)\sin(10\pi t + \pi/4) = -0.6\pi\sin(10\pi t + \pi/4)" />
            <BlockMath math="v(0) = -0.6\pi\sin(\pi/4) = -0.6\pi \times \frac{1}{\sqrt{2}} \approx -1.333\text{ m/s}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) A = 6 cm, ω = 10π rad/s, f = 5 Hz; (b) T = 0.2 s, φ = π/4 rad; (c) x(0) = +4.24 cm, v(0) = -1.33 m/s.
            </p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 02 • Constructing SHM Equation from Initial State</span>
            <span className="text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded bg-sky-500/10">IISER IAT Benchmark</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A mass-spring system oscillates with angular frequency <InlineMath math="\omega = 4\text{ rad/s}" />. At <InlineMath math="t = 0" />, the mass is displaced by <InlineMath math="x_0 = -3\text{ cm}" /> and given an initial velocity of <InlineMath math="v_0 = -16\text{ cm/s}" />. Write the complete displacement equation in the form <InlineMath math="x(t) = A\cos(\omega t + \phi)" />.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Calculate Amplitude A</strong></p>
            <BlockMath math="A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} = \sqrt{(-3)^2 + \left(\frac{-16}{4}\right)^2} = \sqrt{9 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5\text{ cm}" />
            <p><strong className="text-amber-400">Step 2: Determine Phase Angle φ with Quadrant Check</strong></p>
            <p>From initial conditions:</p>
            <p><InlineMath math="x(0) = A\cos\phi = -3 \implies \cos\phi = -\frac{3}{5} = -0.6" /> (Cos is negative <InlineMath math="\implies \phi" /> in Quadrant II or III).</p>
            <p><InlineMath math="v(0) = -A\omega\sin\phi = -16 \implies -5(4)\sin\phi = -16 \implies \sin\phi = +\frac{16}{20} = +0.8" /> (Sin is positive <InlineMath math="\implies \phi" /> in Quadrant I or II).</p>
            <p>Since <InlineMath math="\cos\phi < 0" /> and <InlineMath math="\sin\phi > 0" />, <InlineMath math="\phi" /> lies strictly in <strong>Quadrant II</strong>!</p>
            <BlockMath math="\phi = \pi - \sin^{-1}(0.8) \approx \pi - 0.927\text{ rad} \approx 2.214\text{ rad} = 126.87^\circ" />
            <p><strong className="text-amber-400">Step 3: Write Final Equation</strong></p>
            <BlockMath math="x(t) = 5\cos(4t + 2.214)\text{ cm} \quad \text{or} \quad x(t) = 0.05\cos(4t + 2.214)\text{ m}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: x(t) = 5 cos(4t + 2.21 rad) cm.
            </p>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 03 • Phase Difference between Counter-Moving Oscillators</span>
            <span className="text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded bg-purple-500/10">Phase Space Geometry</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Two identical particles execute SHM of the same amplitude <InlineMath math="A" /> and same frequency <InlineMath math="\omega" /> along the same straight line. They cross each other when their displacement is <InlineMath math="x = +A/2" />, but they are travelling in opposite directions. Find the phase difference between the two particles.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Analysis using x = A sin θ:</strong></p>
            <p>When <InlineMath math="x = +A/2" />:</p>
            <BlockMath math="\sin\theta = \frac{1}{2}" />
            <p>This trigonometric equation has two solutions in the interval <InlineMath math="[0, 2\pi)" />:</p>
            <p>1. Particle 1 moving towards <InlineMath math="+A" /> (<InlineMath math="v > 0" />): <InlineMath math="\theta_1 = \frac{\pi}{6}" /> (<InlineMath math="30^\circ" />).</p>
            <p>2. Particle 2 moving towards <InlineMath math="-A" /> (<InlineMath math="v < 0" />): <InlineMath math="\theta_2 = \pi - \frac{\pi}{6} = \frac{5\pi}{6}" /> (<InlineMath math="150^\circ" />).</p>
            <p><strong className="text-amber-400">Phase Difference:</strong></p>
            <BlockMath math="\Delta\phi = \theta_2 - \theta_1 = \frac{5\pi}{6} - \frac{\pi}{6} = \frac{4\pi}{6} = \frac{2\pi}{3}\text{ rad} = 120^\circ" />
            <p className="text-emerald-300 font-mono">
              Final Answer: Phase difference Δφ = 2π/3 radians (120°).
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
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 1: The Blind Arc-Tangent Trap</h4>
            <p className="text-xs text-white/80">
              When computing <InlineMath math="\tan\phi = -v_0 / (\omega x_0)" />, students often blindly use <InlineMath math="\phi = \tan^{-1}(\dots)" /> on a calculator, which only returns values in <InlineMath math="(-\pi/2, \pi/2)" />. Always inspect the signs of <InlineMath math="x_0" /> (proportional to <InlineMath math="\cos\phi" />) and <InlineMath math="v_0" /> (proportional to <InlineMath math="-\sin\phi" />) to select the correct quadrant!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 2: Believing Amplitude Changes Frequency</h4>
            <p className="text-xs text-white/80">
              In linear SHM, angular frequency <InlineMath math="\omega = \sqrt{k/m}" /> is strictly <strong>isochronous</strong>: it is completely independent of the amplitude <InlineMath math="A" />. Pulling a spring twice as far doubles its maximum speed, perfectly compensating for the longer distance so that the period <InlineMath math="T" /> remains exactly identical.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 8: Module Summary ────────────────────────────────────── */}
      <section className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/20 space-y-3">
        <h3 className="text-base font-bold text-white font-heading">
          Module 02 Summary &amp; Active Recall Checklist
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Defining law: <InlineMath math="a = -\omega^2 x" />. Negative sign guarantees restoring stability.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Differential equation: <InlineMath math="\frac{d^2 x}{dt^2} + \omega^2 x = 0" />. Solutions are sinusoidal.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Amplitude <InlineMath math="A = \sqrt{x_0^2 + (v_0/\omega)^2}" /> from initial position and speed.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Initial phase <InlineMath math="\phi" /> determines the initial position and direction of motion at <InlineMath math="t=0" />.</span>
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
            <span>{isCompleted ? 'Module 02 Completed' : 'Mark Module 02 as Complete'}</span>
          </button>

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-bold font-heading bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Next: SHM &amp; Uniform Circular Motion</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
