import { useState } from 'react';
import {
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  Lightbulb,
  Compass,
  Zap,
  Layers
} from 'lucide-react';
import { InertiaLabWidget } from './InertiaLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function InertiaDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: PHYSICAL MEANING OF INERTIA ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Why Do Objects Resist Changes in Motion?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          When a speeding city bus suddenly slams its brakes, passengers instinctively pitch forward. When a dusty blanket is vigorously shaken, dust particles fly out and separate from the fibers. When a cardboard square resting on a drinking glass is sharply flicked away, a heavy coin resting on it drops straight into the water below.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          None of these everyday occurrences are caused by a mysterious "push force." Instead, they are direct manifestations of the most fundamental property of all physical matter: <strong className="text-amber-300">Inertia</strong>.
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Definition of Inertia</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            <strong>Inertia</strong> is the inherent, passive property of a physical body by virtue of which it resists any change in its existing state of rest or of uniform motion in a straight line.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            Crucial Distinction: Inertia is an <em>intrinsic property</em> of matter (measured by mass), <strong>NOT a physical force</strong>. There is no such thing as an "inertia force" acting on bodies in inertial frames!
          </div>
        </div>
      </section>

      {/* ── SECTION 02: THE THREE TRADITIONAL MANIFESTATIONS ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Traditional Categories
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Three Everyday Modes of Inertia
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Inertia is a single unified physical phenomenon. Historically and pedagogically, it is illustrated through three scenarios based on what aspect of the velocity vector is being changed:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          {/* Card 1 */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              1. Inertia of Rest
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Tendency to Remain Stationary</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              A body at rest resists being set into motion. When a stationary bus abruptly surges forward, passenger feet move forward with the floor due to contact friction, while the upper torso stays behind momentarily, creating a backward jerk sensation.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              2. Inertia of Motion
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Tendency to Preserve Speed</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              A moving body resists slowing down or stopping. An athlete running a 100-meter sprint cannot freeze abruptly at the finish tape; their momentum carries them forward across several strides while decelerating forces do work.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-purple-500/15 text-purple-300 border border-purple-500/30">
              3. Inertia of Direction
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Tendency to Keep Moving Straight</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              A body moving along a straight line resists curved deflection. When a car makes a sharp left turn, passengers slide toward the right door. Their bodies simply continue along their original straight trajectory while the car steers underneath them.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: MASS AS THE MEASURE OF INERTIA ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Quantitative Measure
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mass as the Quantitative Measure of Inertia
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Why does an empty cardboard box slide easily across a floor with a gentle push, whereas a stone of identical volume resists acceleration and requires much greater force? Because the stone has vastly more <strong className="text-amber-300">mass</strong>.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
          <h4 className="text-sm font-bold text-white">Inertial Mass vs Weight: A Crucial Distinction</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
              <span className="text-amber-300 font-mono font-bold uppercase">Inertial Mass (m)</span>
              <p className="text-white/70 leading-relaxed">
                An intrinsic, scalar property of matter measured in kilograms (kg). It quantifies the resistance of a body to acceleration under an applied net external force:
              </p>
              <div className="font-mono text-cyan-300 pt-1 text-center font-bold">
                m_inertial = F_net / a
              </div>
              <p className="text-white/50 text-[11px] pt-1">
                Same everywhere in the universe (Earth, deep space, Moon). Independent of gravity.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
              <span className="text-purple-300 font-mono font-bold uppercase">Weight vs Apparent Weight</span>
              <p className="text-white/70 leading-relaxed">
                Gravitational force exerted on mass by an astronomical body: <span className="font-mono text-purple-300">W = m·g</span> (measured in Newtons, N).
              </p>
              <div className="font-mono text-purple-300 pt-1 text-center font-bold">
                W = m · g_local &nbsp;|&nbsp; W_apparent = N
              </div>
              <p className="text-white/50 text-[11px] pt-1 leading-relaxed">
                Gravitational attraction weakens with distance but does not simply vanish in deep space. In free fall (e.g. orbiting space station), gravitational pull remains substantial, but apparent weight is zero because both astronaut and spacecraft accelerate identically in free fall.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: GALILEO'S REVOLUTIONARY INSIGHT ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Historical Breakthrough
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Galileo's Double-Incline Thought Experiment
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          For nearly two thousand years, Western thought followed Aristotle’s dogma: <em>"A body requires a continuous external force to maintain uniform motion; without a force, it naturally stops."</em>
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          In the early 17th century, <strong className="text-amber-300">Galileo Galilei</strong> systematically dismantled this qualitative doctrine through inclined-plane thought experiments and empirical observations:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs font-heading">
          <ol className="list-decimal pl-4 space-y-2 text-white/70">
            <li>
              <strong className="text-white">Downward roll:</strong> A marble rolling down an inclined plane accelerates because gravity has a component along the ramp.
            </li>
            <li>
              <strong className="text-white">Upward ascent:</strong> When the marble reaches the bottom and ascends an opposing incline, it decelerates because gravity opposes its climb.
            </li>
            <li>
              <strong className="text-white">Equal height attainment:</strong> On smooth surfaces, the marble climbs to almost the exact same vertical release height h0, regardless of whether the second incline is steep or gentle. Real rolling resistance prevents exact height attainment, but minimizing friction brings it closer.
            </li>
            <li>
              <strong className="text-white">The zero-angle extrapolation:</strong> If the opposing incline is made completely horizontal (angle θ = 0°), the marble never reaches its release height. Galileo reasoned that in the idealized limit of zero friction, the body would continue moving indefinitely at constant speed in a straight line without requiring any propelling force.
            </li>
          </ol>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATOR WIDGET ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Visual Demonstration
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Explore Galileo's Double-Incline Experiment
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Adjust the right-hand incline angle down to 0° to observe how decreasing the slope demands a longer travel distance to reach the original vertical height, proving that an endless flat plane requires zero net force to maintain motion.
        </p>

        <InertiaLabWidget />
      </section>

      {/* ── SECTION 06: MANIFESTATIONS IN NATURE & TECH ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Real-World Manifestations
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Inertia in Everyday Life & Modern Engineering
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-amber-400 font-mono font-bold block">1. Automotive Seatbelts & Airbags</span>
            <p className="text-white/70 leading-relaxed font-heading">
              In a vehicular head-on crash, the chassis halts abruptly within milliseconds. Without a seatbelt locking into place, passenger inertia would carry them forward at pre-crash speed into the steering wheel and windshield.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-cyan-400 font-mono font-bold block">2. Deep Space Probes (Voyager 1 & 2)</span>
            <p className="text-white/70 leading-relaxed font-heading">
              Voyager spacecraft continue traveling through space without needing continuous forward propulsion. Small thrusters are used when necessary for orientation control. Their persistent forward motion is an ongoing demonstration of Newton’s first law—matter in motion preserves its velocity in the absence of net external resistive forces.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
              Section 07 • Fully Solved Step-by-Step Examples
            </span>
          </div>
          <span className="text-xs font-mono text-amber-400 font-bold">3 Worked Problems</span>
        </div>

        <div className="space-y-4">
          {/* Example 1 */}
          <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
            <button
              onClick={() => toggleExample(1)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-0.5">
                  Example 1.1 • Bus Deceleration & Passenger Inertia
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Why Passengers Fall Forward in a Braking Bus
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A commuter stands inside a subway train cruising forward at a uniform velocity of 18.0 m/s. The conductor suddenly applies the brakes, causing a constant deceleration of 2.50 m/s². Explain in detail using the concept of inertia why the commuter tips forward, and calculate the backward horizontal friction force required on the soles of a 60.0 kg commuter to prevent slipping.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Physical Explanation via Inertia</span>
                  <p>
                    Prior to braking, both the train and the passenger share a forward velocity of 18.0 m/s. When the brakes lock the wheels, an external friction force from the tracks decelerates the train. However, no forward force acts on the passenger's upper body. By <strong>inertia of motion</strong>, the passenger's torso tends to continue forward at 18.0 m/s while the floor beneath their feet slows down, creating a forward tipping rotation.
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Required Decelerating Force</span>
                  <p>
                    For the passenger's body to decelerate at the same rate as the train (a = -2.50 m/s²), the floor must exert a backward static friction force on their shoes:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    F_friction = m · |a| = 60.0 kg × 2.50 m/s² = 150.0 N
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: A backward friction force of 150 N is required. The sensation of being "thrown forward" is not caused by an active forward push, but by the upper body's inertia resisting deceleration.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 2 */}
          <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
            <button
              onClick={() => toggleExample(2)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-0.5">
                  Example 1.2 • Sudden Impulse Demonstration
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  The Fast Card-Flick and Dropping Coin Trick
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A smooth playing card is placed over the mouth of a drinking glass, and a 10.0-gram coin rests at rest on top of the card. A student snaps their finger, flicking the card horizontally with an average contact duration of Δt = 0.0020 s. The coefficient of kinetic friction between card and coin is μ_k = 0.25. Show why the coin drops vertically into the glass rather than flying away horizontally with the card.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Horizontal Friction Force on Coin</span>
                  <p>
                    While the card slides underneath the coin, the only horizontal force acting on the coin is kinetic friction:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    f_k = μ_k · m · g = 0.25 × 0.010 kg × 9.80 m/s² = 0.0245 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Calculate Horizontal Impulse and Velocity Imparted</span>
                  <p>
                    The horizontal impulse imparted during the brief contact duration Δt = 0.0020 s is:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    J = f_k · Δt = 0.0245 N × 0.0020 s = 4.90 × 10⁻⁵ N·s
                  </div>
                  <p>Horizontal speed acquired by the coin:</p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    v_x = J / m = (4.90 × 10⁻⁵) / 0.010 = 0.0049 m/s = 4.9 mm/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Physical Interpretation</span>
                  <p>
                    Due to its <strong>inertia of rest</strong>, the coin acquires an utterly negligible horizontal displacement (less than 0.1 mm) during the flick. Once the card slides out from underneath, the normal support vanishes, and downward gravity pulls the coin cleanly straight into the glass!
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 3 */}
          <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
            <button
              onClick={() => toggleExample(3)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-0.5">
                  Example 1.3 • Quantitative Comparison of Inertia
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Comparing Accelerations of Unequal Masses Under Identical Force
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> Two frictionless carts on an air track have masses m1 = 2.0 kg and m2 = 10.0 kg. An identical constant net force of F = 20.0 N is applied to each cart for a duration of t = 3.0 s from rest. Compare: (a) their accelerations, (b) their final velocities, and (c) explain how this demonstrates that mass is the quantitative measure of inertia.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Accelerations</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    a1 = F / m1 = 20.0 N / 2.0 kg = 10.0 m/s²
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    a2 = F / m2 = 20.0 N / 10.0 kg = 2.0 m/s²
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Compute Final Velocities After 3.0 s</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    v1 = a1 · t = 10.0 × 3.0 = 30.0 m/s
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    v2 = a2 · t = 2.0 × 3.0 = 6.0 m/s
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Cart 2 possesses 5 times the mass of Cart 1, resulting in 1/5th the acceleration under the same force. This directly confirms that mass measures the quantitative resistance of an object to having its velocity altered.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 08: COMMON TRAPS & SUMMARY TAKEAWAY ──────────────────── */}
      <section className="space-y-6">
        <div className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-rose-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-xl font-bold text-white font-heading">
              Section 08 • Common Conceptual Traps
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Inertia is a force acting forward."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Inertia is NOT a force. It is the passive refusal of mass to change velocity. Never draw an arrow labeled "Inertia" on a free-body diagram!
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Continuous motion requires a continuous net force."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                This was Aristotle's ancient error. Once in motion, a body continues moving uniformly forever unless an external net force acts to stop it. An automobile engine only works to cancel friction and air drag.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 01 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Inertia:</strong> Intrinsic property of all mass to resist acceleration (changes in velocity magnitude or direction).
            </p>
            <p>
              • <strong>Measure:</strong> Inertial mass m (in kg) is the scalar measure of inertia; distinct from weight (local gravitational force).
            </p>
            <p>
              • <strong>Galileo's Law:</strong> A body in uniform straight-line motion preserves its velocity indefinitely when net external force is zero.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to formalize Newton's First Law?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this foundational module complete and proceed to inertial reference frames.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleComplete}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading transition-all cursor-pointer flex items-center gap-2 ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
            </button>

            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold font-heading transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Module</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
