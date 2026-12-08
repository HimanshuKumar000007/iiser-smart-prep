import { useState } from 'react';
import {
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
import { FirstLawLabWidget } from './FirstLawLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function FirstLawDetailedRead({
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
      {/* ── SECTION 01: INTRODUCTION & FORMAL STATEMENT ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Formal Law of Mechanics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Newton's First Law of Motion
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Building upon Galileo’s experiments on inertia, Sir Isaac Newton codified the foundational law of classical mechanics in the <em>Philosophiae Naturalis Principia Mathematica</em> (1687):
        </p>

        {/* Master Law Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Formal Statement of Newton's First Law</span>
          </div>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed font-heading italic">
            "Every body continues in its state of rest, or of uniform motion in a straight line, unless it is compelled to change that state by forces impressed upon it."
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-xs font-mono text-amber-200/90">
            <strong>Modern Vector Formulation:</strong>
            <div className="text-cyan-300 font-bold text-sm sm:text-base pt-0.5">
              ΣF_ext = 0 ⟺ a = d²r/dt² = 0 ⟺ v = constant
            </div>
            <p className="text-white/60 text-[11px] pt-1">
              Valid strictly in an <strong>inertial reference frame</strong> for a constant-mass particle.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: WHAT IS NET EXTERNAL FORCE? ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Vector Superposition
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Understanding the Net External Force (ΣF)
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          A physical body in the real world is almost never subject to zero forces. A book on your desk experiences the downward gravitational attraction of Earth and the upward contact push of the tabletop. An aircraft in cruise flight experiences thrust, drag, weight, and aerodynamic lift.
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          The First Law does not require the complete absence of forces; it requires that the <strong>vector sum of all external forces</strong> evaluates to zero:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 font-mono text-center text-amber-300 text-sm sm:text-base font-bold">
          ΣF_net = F₁ + F₂ + F₃ + ... = 0
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs font-heading">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-emerald-400 font-mono font-bold uppercase">Balanced Forces (ΣF = 0)</span>
            <p className="text-white/70 leading-relaxed">
              When opposing external forces have equal magnitudes and opposite directions, their resultant vanishes. The body experiences <strong>zero acceleration</strong>.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-rose-400 font-mono font-bold uppercase">Unbalanced Forces (ΣF ≠ 0)</span>
            <p className="text-white/70 leading-relaxed">
              When forces do not cancel, the nonzero resultant causes acceleration in the direction of the net force vector, modifying velocity.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: ZERO NET FORCE AND ZERO ACCELERATION ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Fundamental Equivalence
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Zero Net Force Implies Zero Acceleration, NOT Zero Velocity!
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          This is arguably the most common conceptual blunder made by introductory physics students.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-transparent border border-cyan-500/30 space-y-2 text-xs sm:text-sm font-heading">
          <span className="text-cyan-300 font-bold block font-mono">The Two Equivalent Faces of ΣF = 0:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
            <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
              <span className="text-amber-400 font-mono font-bold">1. Static State (v = 0, a = 0)</span>
              <p className="text-white/70 leading-relaxed">
                A parked car, a suspended chandelier, or a book on a shelf. The object is at rest and remains at rest because ΣF = 0.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
              <span className="text-emerald-400 font-mono font-bold">2. Dynamic Uniform State (v = const ≠ 0, a = 0)</span>
              <p className="text-white/70 leading-relaxed">
                An airliner cruising at 900 km/h in straight, level flight where engine thrust exactly balances air drag and wing lift balances weight. Net force is zero, yet speed is 900 km/h!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INERTIAL REFERENCE FRAMES ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • The Arena of Physics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Inertial Reference Frames: Where Newton's Laws Live
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Newton’s First Law actually serves a dual role: it provides the scientific definition of an <strong className="text-amber-300">Inertial Reference Frame</strong>.
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5 text-xs font-heading">
          <p className="text-white/80 leading-relaxed">
            An <strong>inertial frame</strong> is a coordinate frame of reference in which a body subject to zero net external force remains at rest or moves with constant velocity.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-white/70">
            <li>
              Any frame moving with constant velocity relative to an inertial frame is also an inertial frame (Galilean relativity).
            </li>
            <li>
              In an <strong>accelerating (non-inertial) frame</strong>—such as a braking train or a spinning carousel—objects appear to accelerate without any real physical interaction. To apply Newton’s laws in non-inertial frames, one must introduce fictitious "pseudo-forces" (like centrifugal or Coriolis forces).
            </li>
            <li>
              Earth's surface is treated as approximately inertial in many introductory and terrestrial engineering problems, not as an exactly inertial reference frame (small centripetal and Coriolis accelerations arise from Earth's daily rotation and orbital revolution).
            </li>
          </ul>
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
          Interactive Net Force & FBD Laboratory
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Adjust the opposing horizontal forces. Notice that whenever Left Pull equals Right Pull, the net force ΣF vanishes, and the crate maintains whatever velocity it already possessed!
        </p>

        <FirstLawLabWidget />
      </section>

      {/* ── SECTION 06: FREE-BODY DIAGRAM (FBD) INTRODUCTION ───────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • The Engineer's Primary Tool
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Anatomy of a Free-Body Diagram (FBD)
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          A <strong className="text-amber-300">Free-Body Diagram (FBD)</strong> is a schematic representation where the object of interest is isolated ("freed") from its physical surroundings, and <em>all external forces</em> acting upon it are drawn as directed vectors.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs font-heading">
          <h4 className="text-sm font-bold text-white font-mono">The 4 Golden Rules of FBD Construction:</h4>
          <ol className="list-decimal pl-4 space-y-2 text-white/70">
            <li>
              <strong className="text-white">Isolate one body only:</strong> Replace all surrounding supports, strings, and surfaces with the forces they exert ON the body.
            </li>
            <li>
              <strong className="text-white">Include ONLY forces acting ON the body:</strong> Never include forces exerted <em>by</em> the body on other objects.
            </li>
            <li>
              <strong className="text-white">Point of application convention:</strong> For particle-model force analysis, forces are often represented from a common point for clarity. When rotational effects matter, specific points of application and torque must be considered.
            </li>
            <li>
              <strong className="text-white">NEVER draw motion or inertia:</strong> Velocity vectors, acceleration vectors, and "inertia" are kinematic quantities or properties—they are NOT forces and must never be drawn as force arrows on an FBD.
            </li>
          </ol>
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
                  Example 2.1 • Static Equilibrium on Table
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Normal Force and Weight Balance of a Resting Block
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A wooden block of mass m = 4.0 kg rests quietly on a smooth, horizontal laboratory table. (a) Construct its free-body diagram. (b) Calculate the normal force exerted by the tabletop on the block. (c) Explain whether the normal force and the gravitational weight form an action-reaction pair.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Identify All External Forces on the Block</span>
                  <p>
                    1. Downward gravitational pull of the Earth: W = mg = 4.0 kg × 9.80 m/s² = 39.2 N (-ĵ direction).<br />
                    2. Upward normal contact force exerted by the table: N (+ĵ direction).
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Apply Newton's First Law</span>
                  <p>Since the block remains at rest (a_y = 0):</p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    ΣF_y = N - mg = 0 ⟹ N = mg = 39.2 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Action-Reaction Analysis</span>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: N and W are NOT an action-reaction pair! Both forces act ON the SAME body (the block). They happen to be equal and opposite solely because of Newton's First Law (equilibrium), not the Third Law.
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
                  Example 2.2 • Dynamic Equilibrium
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Uniform Constant-Velocity Motion Under Balanced Forces
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A sky-diver of total mass m = 80.0 kg reaches "terminal velocity" and falls vertically downward at a constant speed of 55.0 m/s with an open parachute. Taking g = 9.80 m/s², determine the upward aerodynamic drag force acting on the sky-diver.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Recognize State of Uniform Motion</span>
                  <p>
                    Because the speed is constant (v = 55.0 m/s downward) along a straight vertical trajectory, the acceleration is strictly zero: a = 0.
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Apply Newton's First Law Along Vertical Axis</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    ΣF_y = F_drag - mg = 0 ⟹ F_drag = mg = 80.0 kg × 9.80 m/s² = 784.0 N
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The upward air drag is exactly 784 N. The sky-diver continues traveling at 55 m/s even though the net force on them is zero!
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
                  Example 2.3 • Inertial vs Accelerating Frames
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Apparent Weight of a Passenger in a Moving Elevator
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A 70.0 kg person stands on a spring scale inside an elevator. Calculate the scale reading (normal force) when the elevator is: (a) moving upward at a constant speed of 4.0 m/s, (b) moving downward at a constant speed of 4.0 m/s. (Take g = 9.80 m/s²).
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Case (a) — Elevator Moving Upward with Constant Velocity</span>
                  <p>
                    Velocity is constant (v = +4.0 m/s ĵ), so acceleration is zero (a = 0). The elevator is an inertial frame!
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    N - mg = 0 ⟹ N = mg = 70.0 × 9.80 = 686.0 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Case (b) — Elevator Moving Downward with Constant Velocity</span>
                  <p>
                    Velocity is constant (v = -4.0 m/s ĵ), so acceleration is zero (a = 0). Again, the frame is inertial!
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    N - mg = 0 ⟹ N = mg = 70.0 × 9.80 = 686.0 N
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: As long as the velocity is uniform (regardless of whether upward or downward), the scale reads the exact true weight: 686 N. Apparent weight only changes when the elevator accelerates!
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
              Section 08 • Common Pitfalls in Newton's First Law
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "If an object is moving, there MUST be a net force."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Completely false. Force does not cause velocity; net force causes <em>change in velocity</em> (acceleration). A body with zero net force can travel at 1,000 km/s forever in a straight line!
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Normal force and weight cancel because of the 3rd Law."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Third-law pairs NEVER act on the same body! N and W cancel because of the First Law (ΣF_y = 0), not the Third Law.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 02 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Equilibrium Condition:</strong> ΣF_ext = 0 implies zero acceleration (a = 0).
            </p>
            <p>
              • <strong>Both States Covered:</strong> Applies identically to v = 0 (static rest) and v = constant (uniform translation).
            </p>
            <p>
              • <strong>Inertial Frames:</strong> Coordinate systems that are stationary or moving with uniform velocity where Newton’s laws hold naturally without pseudo-forces.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready for Newton's Second Law of Motion?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Advance to linear momentum, F = ma, impulse, and force-time graph integration.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {hasPrevConcept && (
              <button
                onClick={onPrevConcept}
                className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs sm:text-sm font-semibold font-heading transition-all cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            )}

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
