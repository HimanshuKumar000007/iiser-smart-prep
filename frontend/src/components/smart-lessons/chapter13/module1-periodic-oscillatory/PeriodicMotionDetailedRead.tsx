import { CheckCircle2, ChevronRight, HelpCircle, Layers, Lightbulb, Target } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { PeriodicMotionLab } from './PeriodicMotionLab';

interface ModuleProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  hasNextConcept?: boolean;
}

export function PeriodicMotionDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
}: ModuleProps) {
  return (
    <div className="w-full space-y-8 text-white font-sans text-sm sm:text-base leading-relaxed">
      {/* ── Section 1: Physical Intuition ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 01 • Physical Intuition & The Rhythm of Nature</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Does Matter Oscillate? From Heartbeats to Atomic Lattices
        </h2>
        <p className="text-white/80">
          In our physical universe, motion takes two broad geometrical forms: non-repetitive (rectilinear trajectories, rocket launches, expanding gases) and repetitive (the diurnal rotation of the Earth, the mechanical tick of a clock pendulum, the acoustic vibrations of a guitar string). Whenever a physical system possesses both a <strong>stable equilibrium configuration</strong> and <strong>inertia</strong>, any perturbation produces an inescapable tendency to return to the equilibrium state.
        </p>
        <p className="text-white/80">
          Consider five familiar physical systems:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-400 font-heading">1. The Child on a Swing</h4>
            <p className="text-xs text-white/70">
              Displaced from the lowest vertical point, gravity provides a restoring component of weight that pulls the swing back toward the center. Inertia carries it through the equilibrium position to the opposite extreme.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-1.5">
            <h4 className="text-sm font-bold text-sky-400 font-heading">2. The Mass on a Coiled Spring</h4>
            <p className="text-xs text-white/70">
              When stretched, elastic intermolecular bonds exert a restoring force (<InlineMath math="F = -kx" />). When released, kinetic energy peaks at the center, overshooting into compressive deceleration.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-1.5">
            <h4 className="text-sm font-bold text-purple-400 font-heading">3. The Earth’s Orbital Revolution</h4>
            <p className="text-xs text-white/70">
              The Earth orbits the Sun once every 365.25 days. The motion repeats identically in time, yet the planet travels along a closed elliptical circuit without passing back-and-forth across a mean point.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-1.5">
            <h4 className="text-sm font-bold text-emerald-400 font-heading">4. A Struck Tuning Fork</h4>
            <p className="text-xs text-white/70">
              The steel prongs oscillate thousands of times per second (e.g. 440 Hz for concert A). The rapid mechanical deformation compresses and rarefies adjacent air molecules, producing acoustic waves.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 2: Fundamental Definitions ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 02 • Fundamental Definitions & Mathematical Taxonomy</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Vocabulary of Repetitive Motion
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h3 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              1. Periodic Motion
            </h3>
            <p className="text-xs text-white/80">
              A motion that repeats itself identically at regular intervals of time is called <strong>periodic motion</strong>. If <InlineMath math="x(t)" /> represents the position at time <InlineMath math="t" />, then there exists a non-zero constant <InlineMath math="T" /> such that:
            </p>
            <BlockMath math="x(t + T) = x(t)" />
            <p className="text-xs text-white/60">
              The smallest positive value of <InlineMath math="T" /> for which this equality holds for all <InlineMath math="t" /> is called the <strong>fundamental time period</strong>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h3 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              2. Oscillatory (or Vibratory) Motion
            </h3>
            <p className="text-xs text-white/80">
              If a body in periodic motion moves <strong>to and fro</strong> (back and forth) about a fixed mean position (called the <em>equilibrium position</em>), the motion is called <strong>oscillatory</strong> or <strong>vibratory</strong>.
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-xs text-white/70">
              <strong className="text-amber-400">Distinction between Oscillatory and Vibratory:</strong> When the frequency of oscillation is relatively low and the amplitude is macroscopic (e.g. a simple pendulum, sea waves), we use the term <em>oscillation</em>. When the frequency is high and amplitude is microscopic (e.g. atoms in a crystal lattice, a guitar string), we use the term <em>vibration</em>. Physically, both obey the identical dynamical laws.
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h3 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              3. Equilibrium (Mean) Position & Turning (Extreme) Positions
            </h3>
            <p className="text-xs text-white/80">
              The <strong>equilibrium position</strong> (<InlineMath math="x = 0" />) is the position where the net external force on the oscillating particle is zero: <InlineMath math="F_{\text{net}} = 0" />. Potential energy is at a minimum (<InlineMath math="\frac{dU}{dx} = 0" /> with <InlineMath math="\frac{d^2 U}{dx^2} > 0" />), and kinetic energy reaches its maximum.
            </p>
            <p className="text-xs text-white/80">
              The <strong>extreme positions</strong> (<InlineMath math="x = \pm A" />) are the turning points where the instantaneous velocity vanishes (<InlineMath math="v = 0" />), the kinetic energy drops to zero, and the restoring force is at its maximum magnitude.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h3 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              4. Amplitude (<InlineMath math="A" />), Frequency (<InlineMath math="f" />), and Angular Frequency (<InlineMath math="\omega" />)
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-xs text-white/80">
              <li>
                <strong>Amplitude (<InlineMath math="A" />):</strong> The maximum magnitude of displacement of the oscillating body from its mean position. SI unit: meter (<InlineMath math="\text{m}" />).
              </li>
              <li>
                <strong>Time Period (<InlineMath math="T" />):</strong> The time taken by the body to complete one full cycle of oscillation. SI unit: second (<InlineMath math="\text{s}" />).
              </li>
              <li>
                <strong>Frequency (<InlineMath math="f" /> or <InlineMath math="\nu" />):</strong> The number of complete oscillations executed per unit time. SI unit: hertz (<InlineMath math="\text{Hz} = \text{s}^{-1}" />).
                <BlockMath math="f = \frac{1}{T}" />
              </li>
              <li>
                <strong>Angular Frequency (<InlineMath math="\omega" />):</strong> The rate of change of phase angle in circular or harmonic space. SI unit: radian per second (<InlineMath math="\text{rad/s}" />).
                <BlockMath math="\omega = 2\pi f = \frac{2\pi}{T}" />
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Section 3: Periodic vs Oscillatory Comparison Table ───────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4" />
          <span>Section 03 • Periodic vs Oscillatory: Master Comparison Matrix</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          All Oscillatory Motions are Periodic, But Not Vice Versa
        </h2>
        <p className="text-white/80">
          In IISER IAT, examiners routinely test whether students can differentiate between general periodic motion and true oscillatory dynamics. Study this rigorous comparison:
        </p>
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#080C1F]">
          <table className="w-full text-left text-xs text-white/80">
            <thead className="bg-black/50 text-white font-mono uppercase text-[11px] border-b border-white/10">
              <tr>
                <th className="p-3">Parameter</th>
                <th className="p-3">Periodic Motion</th>
                <th className="p-3">Oscillatory Motion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans">
              <tr>
                <td className="p-3 font-semibold text-amber-400">Basic Definition</td>
                <td className="p-3">Motion that repeats itself at equal intervals of time <InlineMath math="T" />.</td>
                <td className="p-3">To-and-fro periodic motion about a stable equilibrium point.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-amber-400">Equilibrium Position</td>
                <td className="p-3">Not required (e.g. hands of a clock, revolution of planets).</td>
                <td className="p-3"><strong>Strictly required</strong> (particle passes through a stable point of zero net force).</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-amber-400">Trajectory Geometry</td>
                <td className="p-3">Can be open, circular, elliptical, or complex closed loop.</td>
                <td className="p-3">Bounded between two distinct turning limits: <InlineMath math="-A \le x \le +A" />.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-amber-400">Restoring Force</td>
                <td className="p-3">Not necessary (uniform motion around a circle has centripetal, not restoring force).</td>
                <td className="p-3"><strong>Always present</strong> and directed opposite to displacement (<InlineMath math="F \propto -x^n" />).</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-amber-400">Effect of Damping</td>
                <td className="p-3">A strictly periodic motion by definition has constant period <InlineMath math="T" />.</td>
                <td className="p-3">Real oscillations experience friction/drag; their amplitude decays (damped oscillation).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Section 4: Displacement vs Distance ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 04 • Kinematics: Displacement vs Path Length in a Full Cycle</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Anatomy of One Complete Cycle
        </h2>
        <p className="text-white/80">
          Consider an ideal harmonic oscillator with amplitude <InlineMath math="A" />. If the particle starts at the positive extreme <InlineMath math="x = +A" /> at time <InlineMath math="t = 0" />, its kinematic path unfolds as follows:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between border-b border-white/5 pb-1">
            <span className="text-amber-400 font-bold">1st Quarter (0 → T/4):</span>
            <span>Moves from +A to 0 (Mean position). Distance = A, Displacement = -A.</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/5 pb-1">
            <span className="text-amber-400 font-bold">2nd Quarter (T/4 → T/2):</span>
            <span>Moves from 0 to -A (Negative extreme). Distance = A, Displacement = -A.</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/5 pb-1">
            <span className="text-amber-400 font-bold">3rd Quarter (T/2 → 3T/4):</span>
            <span>Moves from -A to 0 (Mean position). Distance = A, Displacement = +A.</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-amber-400 font-bold">4th Quarter (3T/4 → T):</span>
            <span>Moves from 0 to +A (Positive extreme). Distance = A, Displacement = +A.</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
            <strong className="text-emerald-300 block mb-1">Net Displacement in One Period:</strong>
            <BlockMath math="\Delta x = x(T) - x(0) = (+A) - (+A) = 0" />
            Because the particle returns to its exact starting coordinate, the total displacement over any integer number of cycles <InlineMath math="n \in \mathbb{Z}^+" /> is strictly zero!
          </div>
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
            <strong className="text-amber-300 block mb-1">Total Distance Travelled in One Period:</strong>
            <BlockMath math="s = A + A + A + A = 4A" />
            The physical odometer reading increases monotonically by <InlineMath math="4A" /> for every complete oscillation executed!
          </div>
        </div>
      </section>

      {/* ── Section 5: Interactive Laboratory ────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Section 05 • Interactive Physics Laboratory</span>
        </div>
        <PeriodicMotionLab />
      </section>

      {/* ── Section 6: Real-World Applications ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 06 • Scientific & Technological Applications</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Where Does Periodic Motion Power Modern Science?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading">Quartz Clock Oscillators</h4>
            <p className="text-xs text-white/70">
              Applying an AC voltage across a piezoelectric quartz crystal excites ultra-stable mechanical vibrations at exactly <InlineMath math="32{,}768\text{ Hz} = 2^{15}\text{ Hz}" />. A 15-stage digital flip-flop binary counter divides this frequency down to exactly 1 pulse per second.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading">Seismology & Earthquakes</h4>
            <p className="text-xs text-white/70">
              Seismographs record the ground’s periodic oscillations caused by subterranean body waves (P-waves and S-waves) and surface Rayleigh waves. Measuring the period and arrival times localizes the earthquake epicenter.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-purple-400 font-heading">Spectroscopy & Molecular Bonds</h4>
            <p className="text-xs text-white/70">
              Chemical bonds act as microscopic springs connecting atoms. Infrared (IR) absorption spectroscopy excites vibrational modes in diatomic and polyatomic molecules, providing an unambiguous chemical fingerprint.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 7: Solved Numerical Examples ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 07 • Fully Solved IISER IAT Numerical Problems</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mastering Exam-Standard Calculations
        </h2>

        {/* Example 1 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 01 • Quartz Crystal Clock Calibration</span>
            <span className="text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded bg-emerald-500/10">Standard Numerical</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A standard quartz crystal oscillator inside a smartwatch vibrates with a stable frequency of <InlineMath math="f = 32.768\text{ kHz}" />. Calculate:
            <br />
            (a) The time period of one complete vibration.
            <br />
            (b) The angular frequency <InlineMath math="\omega" />.
            <br />
            (c) The total number of oscillations completed by the crystal in a span of 1 minute.
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Calculate the time period T</strong></p>
            <BlockMath math="T = \frac{1}{f} = \frac{1}{32{,}768\text{ Hz}} = \frac{1}{2^{15}}\text{ s} \approx 3.0518 \times 10^{-5}\text{ s} = 30.52\ \mu\text{s}" />
            <p><strong className="text-amber-400">Step 2: Calculate the angular frequency ω</strong></p>
            <BlockMath math="\omega = 2\pi f = 2 \times \pi \times 32{,}768 \approx 205{,}887.4\text{ rad/s} \approx 2.059 \times 10^5\text{ rad/s}" />
            <p><strong className="text-amber-400">Step 3: Calculate the number of oscillations in 1 minute (60 s)</strong></p>
            <BlockMath math="N = f \times t = (32{,}768\text{ cycles/s}) \times 60\text{ s} = 1{,}966{,}080\text{ oscillations}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) T = 30.52 μs; (b) ω = 2.059 × 10⁵ rad/s; (c) N = 1,966,080 cycles.
            </p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 02 • Distance vs Displacement over Fractional Cycles</span>
            <span className="text-sky-400 border border-sky-500/30 px-2 py-0.5 rounded bg-sky-500/10">IISER IAT Conceptual Trap</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A particle executes SHM of amplitude <InlineMath math="A = 10\text{ cm}" /> and time period <InlineMath math="T = 8\text{ s}" />. It starts from the mean position <InlineMath math="x = 0" /> at <InlineMath math="t = 0" /> and moves toward positive <InlineMath math="x" />. Determine the net displacement and the total distance travelled at time:
            <br />
            (a) <InlineMath math="t_1 = 2\text{ s}" />
            <br />
            (b) <InlineMath math="t_2 = 6\text{ s}" />
            <br />
            (c) <InlineMath math="t_3 = 10\text{ s}" />
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Analysis:</strong> Since <InlineMath math="T = 8\text{ s}" />, a quarter cycle takes <InlineMath math="T/4 = 2\text{ s}" />. The displacement follows <InlineMath math="x(t) = A\sin(\omega t) = 10\sin\left(\frac{2\pi t}{8}\right) = 10\sin\left(\frac{\pi t}{4}\right)" />.</p>
            <p><strong className="text-amber-400">(a) At t = 2 s = T/4:</strong></p>
            <p>Displacement: <InlineMath math="x(2) = 10\sin(\pi/2) = +10\text{ cm} = +A" />.</p>
            <p>Distance travelled: <InlineMath math="s = A = 10\text{ cm}" />.</p>
            <p><strong className="text-amber-400">(b) At t = 6 s = 3T/4:</strong></p>
            <p>Particle path: <InlineMath math="0 \to +A \to 0 \to -A" />.</p>
            <p>Displacement: <InlineMath math="x(6) = 10\sin(3\pi/2) = -10\text{ cm} = -A" />.</p>
            <p>Total distance: <InlineMath math="s = A + A + A = 3A = 3 \times 10 = 30\text{ cm}" />.</p>
            <p><strong className="text-amber-400">(c) At t = 10 s = T + T/4 = 5T/4:</strong></p>
            <p>Particle completes 1 full cycle (<InlineMath math="s = 4A" />, <InlineMath math="\Delta x = 0" />) plus another quarter cycle to <InlineMath math="+A" />.</p>
            <p>Displacement: <InlineMath math="x(10) = 10\sin(5\pi/2) = +10\text{ cm} = +A" />.</p>
            <p>Total distance: <InlineMath math="s = 4A + A = 5A = 5 \times 10 = 50\text{ cm}" />.</p>
            <p className="text-emerald-300 font-mono">
              Final Answer: (a) Δx = +10 cm, s = 10 cm; (b) Δx = -10 cm, s = 30 cm; (c) Δx = +10 cm, s = 50 cm.
            </p>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase">Example 03 • Finding Path Length Across Multiple Cycles</span>
            <span className="text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded bg-purple-500/10">Ratio &amp; Proportion</span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A body executing periodic oscillatory motion covers a total distance of <InlineMath math="160\text{ cm}" /> in <InlineMath math="20\text{ seconds}" /> while completing 10 complete oscillations. What is the amplitude of the motion, and what is its average speed compared to its average velocity over these 20 seconds?
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs space-y-2 text-white/80">
            <p><strong className="text-amber-400">Step 1: Calculate amplitude A</strong></p>
            <p>In 1 complete oscillation, total distance is <InlineMath math="4A" />. In 10 complete oscillations:</p>
            <BlockMath math="s_{\text{total}} = 10 \times 4A = 40A = 160\text{ cm} \implies A = \frac{160}{40} = 4\text{ cm}" />
            <p><strong className="text-amber-400">Step 2: Average Speed vs Average Velocity</strong></p>
            <BlockMath math="v_{\text{avg, speed}} = \frac{\text{Total Distance}}{\Delta t} = \frac{160\text{ cm}}{20\text{ s}} = 8\text{ cm/s} = 0.08\text{ m/s}" />
            <p>Since the body completes exactly 10 full cycles, it returns to its exact initial coordinate, meaning net displacement <InlineMath math="\Delta x = 0" />:</p>
            <BlockMath math="\vec{v}_{\text{avg}} = \frac{\text{Total Displacement}}{\Delta t} = \frac{0}{20\text{ s}} = 0\text{ m/s}" />
            <p className="text-emerald-300 font-mono">
              Final Answer: Amplitude A = 4 cm; Average Speed = 8 cm/s; Average Velocity = 0 m/s.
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
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 1: Confusing Distance and Displacement</h4>
            <p className="text-xs text-white/80">
              In IISER IAT, questions often ask for the average velocity over <InlineMath math="n" /> full cycles. Since <InlineMath math="\Delta x = 0" />, the average velocity is strictly <strong>zero</strong>. But the average speed is <InlineMath math="\frac{4nA}{nT} = \frac{4A}{T}" />, which is non-zero!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 2: Assuming All Periodic Motions are Oscillatory</h4>
            <p className="text-xs text-white/80">
              Uniform circular motion and planetary orbits are strictly periodic (<InlineMath math="f(t+T)=f(t)" />), but they have no stable mean position across which the body alternates back and forth. They are <strong>periodic but non-oscillatory</strong>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 3: Believing Damped Oscillations are Strictly Periodic</h4>
            <p className="text-xs text-white/80">
              In real-world damped systems, dissipative forces cause the amplitude to continuously decay. Because <InlineMath math="x(t+T) \ne x(t)" />, damped motion is oscillatory but technically <em>non-periodic</em>!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1.5">
            <h4 className="text-sm font-bold text-rose-300 font-heading">Trap 4: Dimensional Confusion of Angular vs Linear Frequency</h4>
            <p className="text-xs text-white/80">
              Both <InlineMath math="f" /> and <InlineMath math="\omega" /> have dimension <InlineMath math="[T^{-1}]" />. However, <InlineMath math="f" /> is measured in cycles per second (<InlineMath math="\text{Hz}" />), whereas <InlineMath math="\omega" /> is measured in radians per second (<InlineMath math="\text{rad/s}" />). Forgetting the factor of <InlineMath math="2\pi" /> is the single most common numerical error.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 9: Module Summary ────────────────────────────────────── */}
      <section className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#080C1F] to-sky-500/10 border border-amber-500/20 space-y-3">
        <h3 className="text-base font-bold text-white font-heading">
          Module 01 Summary &amp; Active Recall Checklist
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Periodic motion repeats every time interval <InlineMath math="T" />: <InlineMath math="x(t+T)=x(t)" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Oscillation requires a restoring force towards stable equilibrium (<InlineMath math="F_{\text{net}} = 0" />).</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Frequency <InlineMath math="f = 1/T" />, angular frequency <InlineMath math="\omega = 2\pi f = 2\pi/T" />.</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Distance in 1 full cycle is <InlineMath math="4A" />; net displacement is 0.</span>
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
            <span>{isCompleted ? 'Module 01 Completed' : 'Mark Module 01 as Complete'}</span>
          </button>

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-bold font-heading bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Next: Simple Harmonic Motion</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
