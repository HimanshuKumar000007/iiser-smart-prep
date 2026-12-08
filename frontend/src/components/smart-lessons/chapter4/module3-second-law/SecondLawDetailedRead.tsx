import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  Lightbulb,
  Zap
} from 'lucide-react';
import { SecondLawLabWidget } from './SecondLawLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SecondLawDetailedRead({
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
      {/* ── SECTION 01: WHAT CAUSES ACCELERATION? ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • The Dynamic Origin of Acceleration
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          What Causes Velocity to Change?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Newton's First Law taught us that zero net force guarantees uniform velocity. But what happens when the net external force is <em>nonzero</em>?
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Whenever a net external force acts on an object, the object accelerates: its speed increases, its speed decreases, or its direction of motion deflects. <strong className="text-amber-300">Newton's Second Law</strong> provides the exact quantitative equation connecting the applied net force to the resulting kinematic acceleration.
        </p>
      </section>

      {/* ── SECTION 02: LINEAR MOMENTUM ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Quantity of Motion
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Linear Momentum (p = mv)
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Before stating the Second Law, Newton defined the fundamental physical quantity he termed the <em>"quantity of motion"</em>, known today as <strong className="text-amber-300">Linear Momentum</strong>.
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
          <div className="p-3 rounded-xl bg-[#040611] text-center font-mono text-cyan-300 text-base sm:text-lg font-bold border border-white/5">
            p = m · v
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1 text-white/70">
              <span className="text-amber-400 font-mono font-bold uppercase block">• Vector Nature:</span>
              <p>
                Momentum is a true vector. Its direction is <strong>strictly identical</strong> to the instantaneous velocity vector v.
              </p>
            </div>
            <div className="space-y-1 text-white/70">
              <span className="text-cyan-400 font-mono font-bold uppercase block">• SI Unit & Dimensions:</span>
              <p>
                SI unit is <span className="font-mono text-white">kg·m/s</span> (or <span className="font-mono text-white">N·s</span>). Dimensional formula: <span className="font-mono text-white">[M L T⁻¹]</span>.
              </p>
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            Physical Insight: A 0.01 kg bullet traveling at 800 m/s and an 8000 kg truck creeping at 0.001 m/s possess identical momentum magnitudes (8 kg·m/s), demanding the same net stopping impulse!
          </div>
        </div>
      </section>

      {/* ── SECTION 03: NEWTON'S SECOND LAW FORMALISM ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Master Equation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Fundamental Statement of the Second Law
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Newton stated the law in terms of the rate of change of momentum:
        </p>

        {/* Core Law Card */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Newton's Second Law Formalism</span>
          </div>
          <p className="text-sm text-white/95 leading-relaxed font-heading italic">
            "The rate of change of linear momentum of a body is directly proportional to the applied net external force, and takes place in the direction in which the force acts."
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-xs font-mono">
            <div className="text-amber-300 font-bold text-base sm:text-lg text-center">
              F_net = dp/dt = d(mv)/dt
            </div>
            <p className="text-white/70 text-[11.5px] pt-1">
              For a body of <strong>constant mass (m = const)</strong>, the mass factors outside the derivative:
            </p>
            <div className="text-emerald-400 font-bold text-base text-center">
              F_net = m · (dv/dt) = m · a
            </div>
          </div>
        </div>

        {/* Advanced Reference: Rocket / Variable Mass Analysis */}
        <details className="group rounded-xl bg-[#080C1F] border border-purple-500/30 p-3.5 text-xs">
          <summary className="flex items-center justify-between font-mono font-bold text-purple-300 cursor-pointer select-none">
            <span>🔬 Advanced Reference — Why Rockets Require Momentum-Flow Analysis</span>
            <span className="text-[11px] text-purple-400/60 group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <div className="pt-2.5 text-white/70 space-y-2 leading-relaxed font-heading border-t border-purple-500/20 mt-2">
            <p>
              In introductory mechanics, Newton's second law is formulated for a <strong>closed system of fixed identity</strong>. When applying mathematics to an open system with mass entering or leaving (such as a rocket ejecting fuel exhaust), you cannot simply write the product rule <span className="font-mono text-amber-300">F = m(dv/dt) + v(dm/dt)</span>. The velocity <span className="font-mono">v</span> depends on the arbitrary choice of inertial frame, which would make the physical force non-invariant!
            </p>
            <p>
              Applying conservation of momentum to a system consisting of the rocket mass <span className="font-mono">m</span> plus the expelled gas mass <span className="font-mono">|dm|</span> over time interval <span className="font-mono">dt</span> yields <strong>Meshchersky's equation</strong>:
            </p>
            <div className="p-2 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
              m(dv/dt) = F_ext + v_rel · (dm/dt)
            </div>
            <p className="text-[11px] text-white/50">
              where <span className="font-mono text-amber-300">v_rel</span> is the velocity of the expelled exhaust relative to the rocket, and <span className="font-mono">dm/dt &lt; 0</span> as fuel burns. The term <span className="font-mono">v_rel(dm/dt)</span> constitutes the rocket's thrust force.
            </p>
          </div>
        </details>
      </section>

      {/* ── SECTION 04: VECTOR COMPONENT FORM ─────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Orthogonal Decomposition
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Cartesian Component Form in 2D and 3D
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Because F = ma is a vector equality, it represents three independent scalar equations along perpendicular axes:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-center text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-[#080C1F] border border-amber-500/20 text-amber-300">
            ΣF_x = m · a_x
          </div>
          <div className="p-3 rounded-xl bg-[#080C1F] border border-cyan-500/20 text-cyan-300">
            ΣF_y = m · a_y
          </div>
          <div className="p-3 rounded-xl bg-[#080C1F] border border-purple-500/20 text-purple-300">
            ΣF_z = m · a_z
          </div>
        </div>
        <p className="text-xs text-white/70 leading-relaxed font-heading pt-1">
          Crucial rule: A force acting strictly along the x-axis produces acceleration ONLY along the x-axis. It has zero effect on the y-axis motion!
        </p>
      </section>

      {/* ── SECTION 05: IMPULSE & FORCE-TIME INTEGRATION ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Impulse-Momentum Theorem
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Impulse (J) and Area Under Force-Time Curves
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          In many real physical events—such as a tennis racket striking a ball, a hammer hitting a nail, or a car crash—the force varies rapidly across a split second. We define the <strong className="text-amber-300">Impulse (J)</strong> of the force:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2.5 font-mono text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-[#040611] text-center text-amber-300 font-bold border border-white/5">
            J = ∫ F_net dt = F_avg · Δt = Δp = m(v_final - v_initial)
          </div>
          <div className="text-white/70 font-heading text-xs space-y-1.5 pt-1">
            <p>
              • <strong>Geometric Meaning:</strong> On a graph of Force component vs Time, the signed area between the curve and the time axis equals the impulse J_x.
            </p>
            <p>
              • <strong>Impact Cushioning:</strong> For a fixed momentum change Δp, increasing the duration of impact Δt causes the average force F_avg to drop proportionately!
            </p>
          </div>
        </div>

        <SecondLawLabWidget />
      </section>

      {/* ── SECTION 06: MANIFESTATIONS IN NATURE & TECH ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Practical Applications
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Second Law in Sports & Safety Engineering
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-amber-400 font-mono font-bold block">1. Catching a High Cricket Ball</span>
            <p className="text-white/70 leading-relaxed font-heading">
              A fielder instinctively draws their hands backward while catching a fast ball. Extending the stopping duration <span className="font-mono">Δt</span> reduces the magnitude of the average force <span className="font-mono">F_avg = Δp / Δt</span>. For typical collision pulse shapes, spreading the momentum change over a longer duration also significantly reduces the peak impact force.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-cyan-400 font-mono font-bold block">2. Automobile Crumple Zones</span>
            <p className="text-white/70 leading-relaxed font-heading">
              Vehicle front ends are engineered to deform progressively during high-speed impact. In a simplified constant-deceleration model, increasing the stopping distance <span className="font-mono">d</span> proportionally reduces the average decelerating force on the occupant compartment for a given initial kinetic energy (<span className="font-mono">F_avg · d = ΔK</span>).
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
                  Example 3.1 • 2D Vector Component Acceleration
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Accelerating a Crate Pulled at an Angle
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A crate of mass m = 12.0 kg is pulled along a rough horizontal floor by a rope applying a tension of T = 60.0 N at an angle of θ = 36.87° above the horizontal (cos θ = 0.80, sin θ = 0.60). The coefficient of kinetic friction is μ_k = 0.20. Taking g = 9.80 m/s², find: (a) the normal force on the crate, (b) the friction force, and (c) the horizontal acceleration.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Resolve Applied Tension into Components</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    T_x = T · cos(36.87°) = 60.0 × 0.80 = 48.0 N<br />
                    T_y = T · sin(36.87°) = 60.0 × 0.60 = 36.0 N (Upward!)
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Vertical Force Balance (No vertical acceleration)</span>
                  <p>ΣF_y = N + T_y - mg = 0</p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    N = mg - T_y = (12.0 × 9.80) - 36.0 = 117.6 - 36.0 = 81.6 N
                  </div>
                  <p className="text-amber-200/90 text-xs">
                    Notice: Upward tension relieves normal force from 117.6 N down to 81.6 N!
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Kinetic Friction & Horizontal Acceleration</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    f_k = μ_k · N = 0.20 × 81.6 N = 16.32 N
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    ΣF_x = T_x - f_k = 48.0 - 16.32 = 31.68 N<br />
                    a_x = ΣF_x / m = 31.68 N / 12.0 kg = 2.64 m/s²
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Normal force is 81.6 N, kinetic friction is 16.3 N, and horizontal acceleration is 2.64 m/s².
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
                  Example 3.2 • Impulse-Momentum Theorem
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Mitigating Peak Force in a Cricket Catch
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A cricket ball of mass m = 0.16 kg arrives at a fielder's hands with a speed of 25.0 m/s. (a) What is the total impulse required to bring the ball to rest? (b) Calculate the average force on the hands if the ball is caught with rigid hands in Δt1 = 0.0050 s. (c) Calculate the average force if the fielder draws their hands back, prolonging the catch to Δt2 = 0.10 s.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Required Impulse</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    J = |Δp| = m · |0 - v| = 0.16 kg × 25.0 m/s = 4.00 N·s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Rigid Hands Catch (Δt1 = 0.0050 s)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-rose-400 font-bold">
                    F_avg = J / Δt1 = 4.00 N·s / 0.0050 s = 800.0 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Soft Pulling Hands Catch (Δt2 = 0.10 s)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    F_avg = J / Δt2 = 4.00 N·s / 0.10 s = 40.0 N
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Prolonging the catch duration by a factor of 20 reduces the average impact force from a bone-bruising 800 N down to a gentle 40 N!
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
                  Example 3.3 • Force-Time Graph Integration
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Finding Velocity Change from a Triangular Force Pulse
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> An object of mass m = 2.5 kg initially moving at u = +4.0 m/s experiences a triangular force pulse along the x-axis starting at t = 0 s, peaking at F_max = 300 N at t = 0.020 s, and dropping back to zero at t = 0.040 s. Find: (a) the total impulse delivered, and (b) the final velocity of the object.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Area under the F-t Triangle</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    Area = 0.5 × Base × Height = 0.5 × 0.040 s × 300 N = 6.00 N·s
                  </div>
                  <p>Therefore, Impulse J = 6.00 N·s (in +î direction).</p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Apply Impulse-Momentum Theorem</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    J = m · (v - u) ⟹ v = u + (J / m) = 4.0 + (6.00 / 2.5) = 4.0 + 2.4 = 6.40 m/s
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The triangular impulse of 6.0 N·s accelerates the mass from 4.0 m/s to 6.4 m/s.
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
              Section 08 • Common Pitfalls in Newton's Second Law
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Force is equal to ma in all situations."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                F = ma is valid strictly for <em>constant-mass</em> closed systems. The fundamental universal law is F_net = dp/dt.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Impulse has different dimensions than momentum."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Impulse and momentum are dimensionally identical: [M L T⁻¹]. 1 N·s = 1 kg·m/s. Impulse is simply the change in momentum: J = Δp.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 03 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Fundamental Law:</strong> F_net = dp/dt = m a (for constant mass).
            </p>
            <p>
              • <strong>Component Decoupling:</strong> ΣF_x = m a_x and ΣF_y = m a_y operate independently.
            </p>
            <p>
              • <strong>Impulse Theorem:</strong> J = ∫ F dt = Area under F-t curve = Δp.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready for Newton's Third Law of Motion?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Explore action-reaction pairs, mutual interactions, and why action and reaction never cancel.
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
