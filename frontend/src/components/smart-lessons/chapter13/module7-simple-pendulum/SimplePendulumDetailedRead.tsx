import { CheckCircle2, HelpCircle, Layers, Lightbulb, Target } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { PendulumLab } from './PendulumLab';

interface ModuleProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  hasNextConcept?: boolean;
}

export function SimplePendulumDetailedRead({
  isCompleted,
  onToggleComplete,
}: ModuleProps) {
  return (
    <div className="w-full space-y-8 text-white font-sans text-sm sm:text-base leading-relaxed">
      {/* ── Section 1: Physical Construction ─────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 01 • The Ideal Simple Pendulum: Geometry &amp; Idealizations</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Classical Benchmark of Periodic Dynamics
        </h2>
        <p className="text-white/80">
          An <strong>ideal simple pendulum</strong> is a idealized physical abstraction consisting of a point-like mass (the <em>bob</em>) of mass <InlineMath math="m" /> suspended from a rigid, frictionless pivot by a light, inextensible, perfectly flexible string of length <InlineMath math="L" />.
        </p>
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2 text-xs">
          <h4 className="text-sm font-bold text-amber-400 font-heading">Key Physical Assumptions:</h4>
          <ul className="list-disc pl-5 space-y-1 text-white/80">
            <li><strong>Point Mass Bob:</strong> The radius of the bob is negligible compared to the length of the string (<InlineMath math="r_{\text{bob}} \ll L" />), eliminating rotational moments of inertia about the bob&apos;s own center of mass.</li>
            <li><strong>Massless, Inextensible String:</strong> The mass of the string is negligible (<InlineMath math="m_{\text{string}} \ll m" />), and its length <InlineMath math="L" /> remains constant throughout the motion.</li>
            <li><strong>No Dissipative Forces:</strong> Viscous air resistance, pivot friction, and buoyancy are neglected.</li>
          </ul>
        </div>
      </section>

      {/* ── Section 2: Force and Torque Analysis ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Free-Body Dynamics &amp; The Restoring Torque</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Resolving Forces in Polar Coordinates
        </h2>
        <p className="text-white/80">
          When the pendulum is displaced by an angle <InlineMath math="\theta" /> from the vertical mean position, two forces act upon the bob:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h3 className="text-sm font-bold text-sky-400 font-heading">1. Radial Direction (Along String)</h3>
            <p className="text-xs text-white/80">
              The tension <InlineMath math="T_{\text{str}}" /> in the string opposes the radial component of gravity and provides the required centripetal acceleration:
            </p>
            <BlockMath math="T_{\text{str}} - mg\cos\theta = \frac{mv^2}{L}" />
            <p className="text-xs text-white/60">
              Since the string is inextensible, there is no motion in the radial direction.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading">2. Tangential Direction (Perpendicular to String)</h3>
            <p className="text-xs text-white/80">
              The tangential component of gravity provides the restoring force directed back toward the vertical equilibrium:
            </p>
            <BlockMath math="F_t = -mg\sin\theta" />
            <p className="text-xs text-white/60">
              The negative sign indicates that <InlineMath math="F_t" /> always opposes the angular displacement <InlineMath math="\theta" />.
            </p>
          </div>
        </div>

        <p className="text-white/80">
          The arc displacement along the circular path is <InlineMath math="s = L\theta" />. Therefore, tangential acceleration is <InlineMath math="a_t = \frac{d^2 s}{dt^2} = L\frac{d^2\theta}{dt^2}" />. Applying Newton&apos;s Second Law along the tangent:
        </p>
        <BlockMath math="m\left(L\frac{d^2\theta}{dt^2}\right) = -mg\sin\theta \implies \frac{d^2\theta}{dt^2} + \frac{g}{L}\sin\theta = 0" />
      </section>

      {/* ── Section 3: Small-Angle Approximation ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4" />
          <span>Section 03 • The Small-Angle Approximation: When Is It True SHM?</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Approximation <InlineMath math="\sin\theta \approx \theta" />
        </h2>
        <p className="text-white/80">
          The exact differential equation <InlineMath math="\frac{d^2\theta}{dt^2} + \frac{g}{L}\sin\theta = 0" /> is non-linear because of the <InlineMath math="\sin\theta" /> term. Using the Taylor series expansion for <InlineMath math="\sin\theta" /> (in radians):
        </p>
        <BlockMath math="\sin\theta = \theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \dots = \theta - \frac{\theta^3}{6} + \dots" />
        <p className="text-white/80">
          For small angular amplitudes (<InlineMath math="\theta \ll 1\text{ rad}" />, typically <InlineMath math="\theta \le 10^\circ \approx 0.174\text{ rad}" />), the cubic term is negligible (<InlineMath math="\theta^3 / 6 \approx 0.00088" />, less than <InlineMath math="0.5\%" /> error!). Setting <InlineMath math="\sin\theta \approx \theta" />:
        </p>
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/30 space-y-2">
          <BlockMath math="\frac{d^2\theta}{dt^2} + \frac{g}{L}\theta = 0" />
          <p className="text-xs text-white/90">
            This is the exact mathematical equation of <strong>Simple Harmonic Motion</strong>! For small amplitudes, angular displacement obeys <InlineMath math="\theta(t) = \theta_0 \cos(\omega t + \phi)" />.
          </p>
        </div>
      </section>

      {/* ── Section 4: Time Period Formula ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 04 • Time Period of the Simple Pendulum</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          <InlineMath math="T = 2\pi\sqrt{L/g}" /> and the Miracle of Mass Independence
        </h2>
        <p className="text-white/80">
          Comparing <InlineMath math="\frac{d^2\theta}{dt^2} + \frac{g}{L}\theta = 0" /> with the standard SHM equation <InlineMath math="\frac{d^2\theta}{dt^2} + \omega^2\theta = 0" />:
        </p>
        <BlockMath math="\omega = \sqrt{\frac{g}{L}}" />
        <BlockMath math="T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{L}{g}}" />
        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs sm:text-sm space-y-2 text-white/90">
          <strong className="text-purple-300 block font-heading">Why Does Bob Mass Not Appear in the Period?</strong>
          In Newton&apos;s Second Law, the mass <InlineMath math="m" /> on the left side is <em>inertial mass</em> (resistance to acceleration). The mass <InlineMath math="m" /> on the right side in <InlineMath math="mg\sin\theta" /> is <em>gravitational mass</em> (coupling to gravity). By Einstein&apos;s Equivalence Principle, inertial mass is identically equal to gravitational mass:
          <BlockMath math="m_{\text{inertial}}\left(L\frac{d^2\theta}{dt^2}\right) = -m_{\text{grav}}g\theta \implies \frac{d^2\theta}{dt^2} = -\left(\frac{g}{L}\right)\theta" />
          The mass cancels out completely! A hollow wooden sphere, a solid brass sphere, and a platinum sphere of the exact same dimensions will oscillate with <strong>identical periods</strong>.
        </div>
      </section>

      {/* ── Section 5: Second’s Pendulum & Physical Factors ───────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 05 • Factors Affecting Time Period &amp; Effective Gravity</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Accelerating Elevators, Temperature Drifts &amp; Planetary Gravity
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading">1. Second’s Pendulum Definition</h3>
            <p className="text-xs text-white/80">
              A pendulum whose time period is exactly <InlineMath math="T = 2.0\text{ s}" /> (so that each single swing from one extreme to the other takes exactly <InlineMath math="1.0\text{ s}" />) is called a <strong>Second’s Pendulum</strong>.
            </p>
            <BlockMath math="2 = 2\pi\sqrt{\frac{L}{g}} \implies L = \frac{g}{\pi^2} \approx \frac{9.8}{\pi^2} \approx 0.993\text{ m} \approx 1\text{ m}" />
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h3 className="text-sm font-bold text-sky-400 font-heading">2. Thermal Expansion &amp; Clock Error</h3>
            <p className="text-xs text-white/80">
              If temperature rises by <InlineMath math="\Delta\theta" />, length expands: <InlineMath math="\Delta L = L\alpha\Delta\theta" />. Taking fractional differentials:
            </p>
            <BlockMath math="\frac{\Delta T}{T} \approx \frac{1}{2}\frac{\Delta L}{L} = \frac{1}{2}\alpha\Delta\theta" />
            <p className="text-xs text-white/60">
              In summer (<InlineMath math="\Delta\theta > 0" />), length increases, period increases, and the clock <strong>loses time</strong> (runs slow).
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
          <h4 className="text-sm font-bold text-emerald-400 font-heading">3. Effective Gravity in Non-Inertial Frames (<InlineMath math="g_{\text{eff}}" />):</h4>
          <p className="text-white/80">
            When a pendulum is suspended inside an accelerating vehicle or elevator with acceleration <InlineMath math="\vec{a}" />, its effective gravity is <InlineMath math="\vec{g}_{\text{eff}} = \vec{g} - \vec{a}" />:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-white/80">
            <li>
              <strong>Elevator Accelerating Upward (+a):</strong> <InlineMath math="g_{\text{eff}} = g + a \implies T' = 2\pi\sqrt{\frac{L}{g+a}} < T" /> (Clock runs faster).
            </li>
            <li>
              <strong>Elevator Accelerating Downward (-a):</strong> <InlineMath math="g_{\text{eff}} = g - a \implies T' = 2\pi\sqrt{\frac{L}{g-a}} > T" /> (Clock runs slower).
            </li>
            <li>
              <strong>Elevator in Freefall (a = g):</strong> <InlineMath math="g_{\text{eff}} = g - g = 0 \implies T' \to \infty" /> (The pendulum ceases to oscillate; it stays wherever it is placed).
            </li>
            <li>
              <strong>Carriage Accelerating Horizontally (a):</strong> <InlineMath math="g_{\text{eff}} = \sqrt{g^2 + a^2} \implies T' = 2\pi\sqrt{\frac{L}{\sqrt{g^2+a^2}}} < T" />.
            </li>
          </ul>
        </div>
      </section>

      {/* ── Section 6: Interactive Laboratory ────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 06 • Interactive Physics Laboratory</span>
        </div>
        <PendulumLab />
      </section>

      {/* ── Section 7: Solved Numerical Examples ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 07 • Fully Solved IISER IAT Numerical Problems</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mastering Simple Pendulum Examination Problems
        </h2>

        {/* Example 1 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 01 • Second’s Pendulum on the Moon</span>
            <span className="text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded bg-emerald-500/10">Celestial Gravity</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A second&apos;s pendulum has length <InlineMath math="L_e = 0.993\text{ m}" /> on Earth where <InlineMath math="g_e = 9.8\text{ m/s}^2" />. What must be the length of a second&apos;s pendulum on the surface of the Moon, where gravitational acceleration is <InlineMath math="g_m = g_e / 6" />?
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Set up period condition T = 2.0 s</strong></p>
            <BlockMath math="T = 2\pi\sqrt{\frac{L_e}{g_e}} = 2\pi\sqrt{\frac{L_m}{g_m}} = 2\text{ s}" />
            <p>Squaring both sides and simplifying:</p>
            <BlockMath math="\frac{L_m}{g_m} = \frac{L_e}{g_e} \implies L_m = L_e \times \frac{g_m}{g_e}" />
            <p><strong className="text-amber-400">Step 2: Substitute Moon gravity ratio</strong></p>
            <BlockMath math="L_m = 0.993 \times \frac{1}{6} \approx 0.1655\text{ m} = 16.55\text{ cm}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: Length on the Moon is 16.55 cm (one-sixth of its Earth length).
            </p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 02 • Thermal Drift of a Pendulum Clock per Day</span>
            <span className="text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded bg-sky-500/10">Thermal Error Analysis</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A pendulum clock with a brass suspension rod keeps correct time at <InlineMath math="20^\circ\text{C}" />. The coefficient of linear expansion of brass is <InlineMath math="\alpha = 1.9 \times 10^{-5}\text{ K}^{-1}" />. How many seconds will the clock lose per day if the ambient temperature rises to <InlineMath math="35^\circ\text{C}" />?
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Fractional change in time period</strong></p>
            <p>Temperature change <InlineMath math="\Delta\theta = 35 - 20 = 15^\circ\text{C}" />.</p>
            <BlockMath math="\frac{\Delta T}{T} = \frac{1}{2}\alpha\Delta\theta = \frac{1}{2}(1.9 \times 10^{-5})(15) = 1.425 \times 10^{-4}" />
            <p><strong className="text-amber-400">Step 2: Time lost in one full day (86,400 seconds)</strong></p>
            <BlockMath math="\Delta t = \left(\frac{\Delta T}{T}\right) \times 86{,}400\text{ s} = (1.425 \times 10^{-4}) \times 86{,}400 \approx 12.31\text{ seconds}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: The clock loses approximately 12.31 seconds per day.
            </p>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 03 • Pendulum in an Accelerating Lift</span>
            <span className="text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded bg-purple-500/10">Effective Gravity</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A simple pendulum has time period <InlineMath math="T = 2.0\text{ s}" /> inside a stationary elevator. What will be its new period <InlineMath math="T'" /> when the elevator accelerates:
            <br />
            (a) Upward with acceleration <InlineMath math="a = g/3" />?
            <br />
            (b) Downward with acceleration <InlineMath math="a = g/3" />?
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">(a) Upward acceleration:</strong></p>
            <BlockMath math="g_{\text{eff}} = g + a = g + \frac{g}{3} = \frac{4g}{3}" />
            <BlockMath math="T' = 2\pi\sqrt{\frac{L}{4g/3}} = \sqrt{\frac{3}{4}} \times 2\pi\sqrt{\frac{L}{g}} = \frac{\sqrt{3}}{2} T = \frac{\sqrt{3}}{2}(2.0) = \sqrt{3}\text{ s} \approx 1.732\text{ s}" />
            <p><strong className="text-amber-400">(b) Downward acceleration:</strong></p>
            <BlockMath math="g_{\text{eff}} = g - a = g - \frac{g}{3} = \frac{2g}{3}" />
            <BlockMath math="T'' = 2\pi\sqrt{\frac{L}{2g/3}} = \sqrt{\frac{3}{2}} T = \sqrt{1.5} \times 2.0 \approx 1.2247 \times 2.0 \approx 2.45\text{ s}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) T&apos; = 1.732 s (faster); (b) T&apos;&apos; = 2.45 s (slower).
            </p>
          </div>
        </div>

        {/* Example 4 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 04 • Large-Angle Energy Release: Speed at Mean Position</span>
            <span className="text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded bg-amber-500/10">Exact Conservation</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A simple pendulum of length <InlineMath math="L = 1.2\text{ m}" /> and bob mass <InlineMath math="m = 0.5\text{ kg}" /> is pulled aside until the string makes an angle of <InlineMath math="\theta_0 = 60^\circ" /> with the vertical, and released from rest. Find the speed of the bob and the string tension as it passes through the lowest position (take <InlineMath math="g = 9.8\text{ m/s}^2" />).
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Vertical height fallen h</strong></p>
            <BlockMath math="h = L(1 - \cos\theta_0) = 1.2(1 - \cos 60^\circ) = 1.2(1 - 0.5) = 0.6\text{ m}" />
            <p><strong className="text-amber-400">Step 2: Speed at lowest point via conservation of energy</strong></p>
            <BlockMath math="mgh = \frac{1}{2}mv^2 \implies v = \sqrt{2gh} = \sqrt{2 \times 9.8 \times 0.6} = \sqrt{11.76} \approx 3.43\text{ m/s}" />
            <p><strong className="text-amber-400">Step 3: Tension at lowest point</strong></p>
            <p>At the lowest point, tension must balance gravity PLUS provide centripetal acceleration:</p>
            <BlockMath math="T_{\text{str}} = mg + \frac{mv^2}{L} = mg + \frac{m(2gh)}{L} = mg\left(1 + \frac{2h}{L}\right)" />
            <p>Since <InlineMath math="h = L(1 - \cos\theta_0)" />:</p>
            <BlockMath math="T_{\text{str}} = mg(3 - 2\cos\theta_0) = 0.5(9.8)(3 - 2 \times 0.5) = 4.9(2) = 9.8\text{ N} = 2mg" />
            <p className="text-emerald-300 font-mono">
              Final Answer: Speed v = 3.43 m/s; String tension = 9.8 N (= 2mg).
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
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 1: The Hollow Bob Filling Trap</h4>
            <p className="text-xs text-white/80">
              A hollow spherical bob is filled with water. A tiny pinhole leaks water slowly as it swings. How does <InlineMath math="T" /> vary?
              <br />
              As water leaks, the center of gravity of the bob shifts <strong>downward</strong>, increasing the effective length <InlineMath math="L" />. Therefore, <InlineMath math="T" /> <strong>first increases</strong>. Once completely empty, the center of gravity returns to the sphere&apos;s geometric center, so <InlineMath math="T" /> returns to its original value!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 2: Large Amplitude Error</h4>
            <p className="text-xs text-white/80">
              <InlineMath math="T = 2\pi\sqrt{L/g}" /> is strictly valid only for small angles. At large angles (<InlineMath math="\theta_0 > 30^\circ" />), the actual period is <strong>longer</strong> than <InlineMath math="2\pi\sqrt{L/g}" /> because <InlineMath math="\sin\theta < \theta" />, meaning the real restoring torque is weaker than the linear approximation predicts!
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 9: Chapter 13 Master Summary ─────────────────────────── */}
      <section className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/20 space-y-3">
        <h3 className="text-base font-bold text-white font-heading">
          Chapter 13 Master Summary &amp; Complete Active Recall Checklist
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>SHM Defining Law: <InlineMath math="a = -\omega^2 x" />. Differential Eq: <InlineMath math="\frac{d^2 x}{dt^2} + \omega^2 x = 0" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Velocity leads displacement by <InlineMath math="\pi/2" />; acceleration leads by <InlineMath math="\pi" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Speed: <InlineMath math="v(x) = \pm\omega\sqrt{A^2 - x^2}" />. Max speed <InlineMath math="v_{\max} = A\omega" /> at <InlineMath math="x=0" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Spring-Mass Period: <InlineMath math="T = 2\pi\sqrt{m/k}" /> (unaffected by gravity in vertical springs).</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Total Energy <InlineMath math="E = \frac{1}{2}kA^2" />. Kinetic and Potential oscillate at <InlineMath math="2\omega" /> (<InlineMath math="2f" />).</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Simple Pendulum: <InlineMath math="T = 2\pi\sqrt{L/g}" /> (independent of bob mass for small angles).</span>
          </li>
        </ul>

        {/* Completion CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <button
            onClick={onToggleComplete}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-heading flex items-center gap-2 transition-all cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-white/10 text-white/80 hover:bg-white/15 border border-white/10'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{isCompleted ? 'Chapter 13 Mastery Completed!' : 'Mark Module 07 as Complete'}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
