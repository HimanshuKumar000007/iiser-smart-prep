import { CheckCircle2, ChevronRight, HelpCircle, Layers, Lightbulb, Target } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { CircularProjectionLab } from './CircularProjectionLab';

interface ModuleProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  hasNextConcept?: boolean;
}

export function SHMCircularMotionDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
}: ModuleProps) {
  return (
    <div className="w-full space-y-8 text-white font-sans text-sm sm:text-base leading-relaxed">
      {/* ── Section 1: Physical Visualization ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 01 • The Reference Circle &amp; The Shadow Experiment</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Projecting Two-Dimensional Rotation onto One-Dimensional Oscillation
        </h2>
        <p className="text-white/80">
          Imagine a turntable rotating with uniform angular speed <InlineMath math="\omega" /> in a darkened physics laboratory. A small vertical peg is mounted at a radial distance <InlineMath math="A" /> from the rotation axis. A parallel beam of horizontal light illuminates the peg from the side, casting its shadow onto a flat white screen placed behind it.
        </p>
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/30 space-y-2">
          <h3 className="text-base font-bold text-amber-400 font-heading">
            The Central Principle:
          </h3>
          <p className="text-xs sm:text-sm text-white/90">
            While the peg itself moves around a circle at constant speed, its shadow on the screen does not move with constant speed! The shadow moves fastest as it passes through the center, slows down as it approaches the edges, momentarily halts at the turning points (<InlineMath math="\pm A" />), and accelerates back toward the center. The shadow executes exact <strong>Simple Harmonic Motion</strong>.
          </p>
        </div>
      </section>

      {/* ── Section 2: Geometric Derivation of Displacement ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Geometric Derivation of Projected Displacement</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mapping Reference Angle <InlineMath math="\theta(t)" /> to Orthogonal Diameters
        </h2>
        <p className="text-white/80">
          Consider a reference particle <InlineMath math="P" /> moving counter-clockwise along a circle of radius <InlineMath math="A" /> centered at the origin <InlineMath math="O(0,0)" /> with constant angular velocity <InlineMath math="\omega" />.
        </p>
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs text-white/80">
          <p>1. At time <InlineMath math="t = 0" />, the radius vector <InlineMath math="\vec{OP}" /> makes an initial angle <InlineMath math="\phi" /> with the positive X-axis.</p>
          <p>2. At any subsequent time <InlineMath math="t" />, the radius vector has rotated through an angle <InlineMath math="\omega t" />:</p>
          <BlockMath math="\theta(t) = \omega t + \phi" />
          <p>3. Drop a perpendicular from <InlineMath math="P" /> onto the horizontal diameter (X-axis). The coordinate <InlineMath math="x(t)" /> of the foot of the perpendicular <InlineMath math="N" /> is:</p>
          <BlockMath math="x(t) = A\cos\theta = A\cos(\omega t + \phi)" />
          <p>4. Similarly, projecting onto the vertical diameter (Y-axis) yields:</p>
          <BlockMath math="y(t) = A\sin\theta = A\sin(\omega t + \phi)" />
          <p className="text-emerald-300">
            Both projections independently execute pure Simple Harmonic Motion with identical amplitude A and angular frequency ω, differing in phase by exactly π/2 radians (90°)!
          </p>
        </div>
      </section>

      {/* ── Section 3: Velocity & Acceleration Projections ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4" />
          <span>Section 03 • Geometric Proof via Velocity and Centripetal Acceleration</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Does the Projection Obey <InlineMath math="a = -\omega^2 x" />?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading">1. Linear Velocity Projection</h3>
            <p className="text-xs text-white/80">
              The particle on the circle has a constant linear tangential speed <InlineMath math="v_0 = A\omega" /> directed perpendicular to the radius vector.
            </p>
            <p className="text-xs text-white/80">
              Resolving <InlineMath math="\vec{v}_0" /> along the X-axis:
            </p>
            <BlockMath math="v_x = -v_0\sin\theta = -A\omega\sin(\omega t + \phi)" />
            <p className="text-xs text-white/60">
              Matches <InlineMath math="v = \frac{dx}{dt}" /> obtained from calculus!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-sky-500/20 space-y-2">
            <h3 className="text-sm font-bold text-sky-400 font-heading">2. Centripetal Acceleration Projection</h3>
            <p className="text-xs text-white/80">
              The circular particle experiences a purely centripetal acceleration <InlineMath math="a_c = A\omega^2" /> directed radially inwards toward the center <InlineMath math="O" />.
            </p>
            <p className="text-xs text-white/80">
              Resolving <InlineMath math="\vec{a}_c" /> along the X-axis:
            </p>
            <BlockMath math="a_x = -a_c\cos\theta = -A\omega^2\cos(\omega t + \phi) = -\omega^2 x" />
            <p className="text-xs text-emerald-300">
              This proves rigorously that the projected motion satisfies <InlineMath math="a = -\omega^2 x" /> without solving any differential equation!
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 4: Period Equivalence ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 04 • Period Equivalence &amp; The Phasor Method</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          One Revolution = One Complete Oscillation
        </h2>
        <p className="text-white/80">
          In one complete revolution of the circular particle (<InlineMath math="\Delta\theta = 2\pi" />), the time taken is:
        </p>
        <BlockMath math="T = \frac{2\pi}{\omega}" />
        <p className="text-white/80">
          During this identical time interval, the projected point moves from <InlineMath math="+A \to 0 \to -A \to 0 \to +A" />, completing exactly one full cycle of oscillation. This reference circle concept is often referred to in electrical engineering and physics as the <strong>Phasor Diagram</strong>, allowing complex superposition and phase calculations to be solved using simple high-school plane geometry instead of complicated trigonometric identities!
        </p>
      </section>

      {/* ── Section 5: Interactive Laboratory ────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 05 • Interactive Physics Laboratory</span>
        </div>
        <CircularProjectionLab />
      </section>

      {/* ── Section 6: Solved Numerical Examples ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 06 • Fully Solved IISER IAT Numerical Problems</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mastering Fractional-Period Problems via Reference Circle
        </h2>

        {/* Example 1 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 01 • The Famous T/12 vs T/6 Paradox</span>
            <span className="text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded bg-amber-500/10">Must-Know IISER Classic</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A particle executes SHM of period <InlineMath math="T" /> starting from the mean position <InlineMath math="x = 0" /> at <InlineMath math="t = 0" />.
            <br />
            (a) Find the time <InlineMath math="t_1" /> taken to travel from <InlineMath math="x = 0" /> to <InlineMath math="x = A/2" />.
            <br />
            (b) Find the time <InlineMath math="t_2" /> taken to travel from <InlineMath math="x = A/2" /> to <InlineMath math="x = A" />.
            <br />
            (c) Why are these two times not equal, even though the distance covered in both segments is identical (<InlineMath math="A/2" />)?
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Reference circle geometric angle</strong></p>
            <p>Using the reference circle with <InlineMath math="x = A\sin\theta" /> (measuring <InlineMath math="\theta" /> from the vertical Y-axis so <InlineMath math="x = 0" /> corresponds to <InlineMath math="\theta = 0" />):</p>
            <p>At <InlineMath math="x = A/2" />: <InlineMath math="A\sin\theta_1 = A/2 \implies \sin\theta_1 = 1/2 \implies \theta_1 = \pi/6 = 30^\circ" />.</p>
            <p>At <InlineMath math="x = A" />: <InlineMath math="A\sin\theta_{\text{extreme}} = A \implies \sin\theta_{\text{extreme}} = 1 \implies \theta_{\text{extreme}} = \pi/2 = 90^\circ" />.</p>
            <p><strong className="text-amber-400">Step 2: Calculate times from angle rotated</strong></p>
            <p>Since the reference particle rotates at uniform angular speed <InlineMath math="\omega = 2\pi/T" />:</p>
            <BlockMath math="t_1 = \frac{\theta_1}{\omega} = \frac{\pi/6}{2\pi/T} = \frac{T}{12}" />
            <p>The angle rotated from <InlineMath math="A/2" /> to <InlineMath math="A" /> is <InlineMath math="\Delta\theta_2 = 90^\circ - 30^\circ = 60^\circ = \pi/3" />:</p>
            <BlockMath math="t_2 = \frac{\Delta\theta_2}{\omega} = \frac{\pi/3}{2\pi/T} = \frac{T}{6}" />
            <p><strong className="text-amber-400">Step 3: Physical Explanation</strong></p>
            <p>
              The oscillator is travelling at maximum speed near <InlineMath math="x = 0" /> (<InlineMath math="v = A\omega" />), so it covers the first half of the distance (<InlineMath math="0 \to A/2" />) in only <InlineMath math="T/12" />. As it approaches <InlineMath math="x = A" />, the restoring force decelerates it down to <InlineMath math="v = 0" />, so covering the second half (<InlineMath math="A/2 \to A" />) takes twice as long: <InlineMath math="T/6 = 2 \times (T/12)" />!
            </p>
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) t₁ = T/12; (b) t₂ = T/6; (c) Speed is lower near turning point, so t₂ = 2 t₁.
            </p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 02 • Kinematics at Specific Phasor Angle</span>
            <span className="text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded bg-sky-500/10">Phasor Vector Projection</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A reference particle of radius <InlineMath math="A = 0.2\text{ m}" /> rotates counterclockwise with angular speed <InlineMath math="\omega = 5\text{ rad/s}" />. At a particular instant, the radius vector makes an angle of <InlineMath math="\theta = 120^\circ" /> with the positive X-axis. Find the displacement, velocity, and acceleration of its projection along the X-axis.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Displacement projection</strong></p>
            <BlockMath math="x = A\cos\theta = 0.2\cos(120^\circ) = 0.2 \times (-0.5) = -0.1\text{ m} = -10\text{ cm}" />
            <p><strong className="text-amber-400">Step 2: Velocity projection</strong></p>
            <BlockMath math="v_x = -A\omega\sin\theta = -0.2(5)\sin(120^\circ) = -1.0 \times \frac{\sqrt{3}}{2} \approx -0.866\text{ m/s}" />
            <p><strong className="text-amber-400">Step 3: Acceleration projection</strong></p>
            <BlockMath math="a_x = -A\omega^2\cos\theta = -\omega^2 x = -(5^2)(-0.1) = +2.5\text{ m/s}^2" />
            <p className="text-emerald-300 font-mono">
              Final Answer: Displacement x = -0.1 m; Velocity vx = -0.866 m/s; Acceleration ax = +2.5 m/s².
            </p>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 03 • Counter-Rotating Reference Particles Crossing</span>
            <span className="text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded bg-purple-500/10">IISER IAT Advanced</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Two particles <InlineMath math="P_1" /> and <InlineMath math="P_2" /> start simultaneously from <InlineMath math="x = +A" /> on the same reference circle. <InlineMath math="P_1" /> rotates counter-clockwise with angular velocity <InlineMath math="\omega" />, while <InlineMath math="P_2" /> rotates clockwise with the same angular velocity <InlineMath math="\omega" />. Find the first time <InlineMath math="t" /> when their projections on the X-axis cross each other, and the coordinates of this crossing.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Write angles as functions of time</strong></p>
            <p>At <InlineMath math="t = 0" />, both start at <InlineMath math="\theta = 0" /> (<InlineMath math="x = +A" />).</p>
            <p><InlineMath math="\theta_1(t) = +\omega t" /></p>
            <p><InlineMath math="\theta_2(t) = -\omega t" /></p>
            <p><strong className="text-amber-400">Step 2: Projections on the X-axis</strong></p>
            <p><InlineMath math="x_1(t) = A\cos(\omega t)" /></p>
            <p><InlineMath math="x_2(t) = A\cos(-\omega t) = A\cos(\omega t)" /></p>
            <p>Notice that for all time <InlineMath math="t" />, their X-projections are identically equal: <InlineMath math="x_1(t) = x_2(t)" />! They travel together on the X-axis as mirror images across the horizontal axis, but with opposite Y-velocities.</p>
            <p><strong className="text-amber-400">If instead they start from different positions:</strong></p>
            <p>If <InlineMath math="P_1" /> starts at <InlineMath math="x = 0" /> and <InlineMath math="P_2" /> at <InlineMath math="x = +A" />, they meet when <InlineMath math="\omega t + \omega t = \pi/2 \implies t = \frac{\pi}{4\omega} = \frac{T}{8}" /> at displacement <InlineMath math="x = A/\sqrt{2}" />.</p>
            <p className="text-emerald-300 font-mono">
              Final Answer: Identical X-projections for symmetrical start; t = T/8 at x = A/√2 for quadrature start.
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
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 1: Linear Speed Assumption</h4>
            <p className="text-xs text-white/80">
              Students mistakenly assume that because the distance from <InlineMath math="0" /> to <InlineMath math="A/2" /> is equal to <InlineMath math="A/2" /> to <InlineMath math="A" />, both segments take <InlineMath math="T/8" />. In reality, <InlineMath math="t_1 = T/12" /> and <InlineMath math="t_2 = T/6" />. The speed is variable, not constant!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 2: Projecting onto Non-Orthogonal Lines</h4>
            <p className="text-xs text-white/80">
              The projection of UCM is SHM <strong>only</strong> when projected orthogonally onto a straight line (a diameter). Projecting along oblique lines or curved arcs does not yield simple harmonic motion.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 8: Module Summary ────────────────────────────────────── */}
      <section className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/20 space-y-3">
        <h3 className="text-base font-bold text-white font-heading">
          Module 03 Summary &amp; Active Recall Checklist
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>The orthogonal diameter projection of uniform circular motion is exact SHM.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>X-projection: <InlineMath math="x = A\cos(\omega t + \phi)" />; Y-projection: <InlineMath math="y = A\sin(\omega t + \phi)" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Centripetal acceleration <InlineMath math="a_c = A\omega^2" /> projects to <InlineMath math="a_x = -\omega^2 x" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Time from 0 to <InlineMath math="A/2" /> is <InlineMath math="T/12" />; time from <InlineMath math="A/2" /> to <InlineMath math="A" /> is <InlineMath math="T/6" />.</span>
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
            <span>{isCompleted ? 'Module 03 Completed' : 'Mark Module 03 as Complete'}</span>
          </button>

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-bold font-heading bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Next: Velocity &amp; Acceleration in SHM</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
