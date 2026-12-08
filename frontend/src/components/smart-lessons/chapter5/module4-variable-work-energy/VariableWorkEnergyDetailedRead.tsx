import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Zap,
  TrendingUp,
  Layers
} from 'lucide-react';
import { VariableWorkEnergyLabWidget } from './VariableWorkEnergyLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function VariableWorkEnergyDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: PHYSICAL MOTIVATION ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Motivation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Extending the Work–Energy Theorem to Variable Forces
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In Module 02, we derived W_net = ΔK using the kinematic formula v² - u² = 2as. But that kinematic relation is <em>strictly restricted to constant acceleration</em>! If the net force F_net varies continuously with position or time, acceleration a(t) = F_net(t)/m also changes at every instant, rendering v² - u² = 2as completely invalid.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Does the Work–Energy Theorem collapse when forces are variable? <strong className="text-amber-300">Remarkably, NO</strong>. Through the power of differential calculus, we can prove that W_net = ΔK is an exact, universal law of Newtonian mechanics, holding true for any arbitrary force profile and any curved path in space.
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Universal Work–Energy Principle</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            For any particle undergoing arbitrary motion under any combination of variable or constant forces:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-xs font-mono text-center text-amber-300 font-bold">
            W_net = ∫ (from r_i to r_f) F_net · dr = ½ m v_f² - ½ m v_i² = ΔK
          </div>
        </div>
      </section>

      {/* ── SECTION 02: CALCULUS DERIVATION ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Calculus Derivation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Differential Proof: dW = d(½mv²) = dK
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Let a net force F_net(x) act on a particle of mass m along the x-axis. At any position x, Newton's Second Law gives F_net = m · a = m (dv/dt).
        </p>

        {/* Foundational Assumptions Card */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 space-y-2">
          <span className="text-[11px] font-mono text-amber-300 font-bold uppercase tracking-wider block">
            Foundational Assumptions of the Classical Work–Energy Theorem
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs text-white/80 font-heading">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-amber-300 block">1. Particle / Pure Translation</strong>
              <p className="text-[11px] text-white/70">The body is treated as a point mass (or a rigid body undergoing identical translational motion, so internal forces do zero net work).</p>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-amber-300 block">2. Constant Mass</strong>
              <p className="text-[11px] text-white/70">Mass m remains invariant (dm/dt = 0). Variable-mass systems (like launching rockets) require additional momentum-flux terms.</p>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-amber-300 block">3. Inertial Reference Frame</strong>
              <p className="text-[11px] text-white/70">Applies directly in inertial frames. In accelerating frames, work done by pseudo forces (-m a_frame) must be included.</p>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 text-xs sm:text-sm font-mono text-white/80">
          <div className="space-y-2">
            <p className="text-amber-300 font-bold">Step 1: Write infinitesimal work dW</p>
            <div className="p-2.5 rounded-lg bg-black/40 text-center text-cyan-300">
              dW = F_net · dx = [ m · (dv / dt) ] · dx
            </div>

            <p className="text-amber-300 font-bold pt-1">Step 2: Rearrange time derivative using velocity v = dx/dt</p>
            <p className="text-xs text-white/70 font-heading">
              Notice that (dv / dt) · dx can be regrouped as dv · (dx / dt) = dv · v:
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 text-center text-cyan-300">
              dW = m · v · dv
            </div>

            <p className="text-amber-300 font-bold pt-1">Step 3: Recognize that m · v · dv is the exact differential of ½mv²</p>
            <div className="p-2.5 rounded-lg bg-black/40 text-center text-amber-300 font-bold">
              d(½ m v²) = ½ m · d(v²) = ½ m · (2 v dv) = m v dv = dW
            </div>

            <p className="text-amber-300 font-bold pt-1">Step 4: Integrate from initial state (x_i, v_i) to final state (x_f, v_f)</p>
            <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 text-center text-base sm:text-lg font-bold text-emerald-300">
              ∫ (from x_i to x_f) F_net(x) dx = ∫ (from v_i to v_f) m v dv = [ ½ m v² ] (from v_i to v_f) = ½ m v_f² - ½ m v_i² = ΔK
            </div>
          </div>
          <p className="text-xs text-white/70 font-heading">
            This rigorous four-line proof demonstrates that the Work–Energy Theorem does not depend on constancy of acceleration. It is an exact integral consequence of Newton's second law.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: 3D CURVED TRAJECTORIES ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • 3D Curved Trajectories
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Vector Proof in Three Dimensions
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          In three dimensions, the velocity vector is v = dr/dt, and acceleration is a = dv/dt. The infinitesimal work done along an arbitrary curved space curve is:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2 font-mono text-xs sm:text-sm">
          <div className="p-2.5 rounded-lg bg-black/40 text-center text-cyan-300">
            dW = F_net · dr = (m · dv/dt) · dr = m · dv · (dr/dt) = m (v · dv)
          </div>
          <p className="text-xs text-white/70 font-heading">
            Since v · v = v², differentiating both sides yields d(v²) = d(v · v) = 2(v · dv), meaning v · dv = ½ d(v²). Therefore:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 text-center text-emerald-300 font-bold">
            dW = m · [ ½ d(v²) ] = d(½ m v²) = dK
          </div>
          <p className="text-xs text-white/60 font-heading">
            Conclusion: Regardless of how wildly the trajectory twists or loops in 3D space, the net work of all forces along the curve strictly equals the change in scalar kinetic energy!
          </p>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE LAB WIDGET ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Interactive Visual Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Continuous Energy Accumulation Simulator
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Watch the variable force F(x) = αx continuously perform work along the trajectory, updating kinetic energy and velocity at every point according to calculus integrals.
        </p>

        <VariableWorkEnergyLabWidget />
      </section>

      {/* ── SECTION 05: MULTI-FORCE ACCUMULATION ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Multi-Force Work Accumulation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Summing Multiple Variable Forces: ∑ W_i = ΔK
        </h2>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            When several variable forces act simultaneously (e.g., an applied engine pull, an aerodynamic drag varying with speed, and a restoring spring force), the net force is F_net = ∑ F_i. By linearity of integrals:
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center font-mono text-sm sm:text-base font-bold text-amber-300">
            W_net = ∫ (∑ F_i) · dr = ∑ [ ∫ F_i · dr ] = ∑ W_i = ΔK
          </div>
          <p className="text-xs text-white/70 font-heading">
            This means you can compute the work of each force separately—integrating each force along the path—and then add their scalar values algebraically to determine the final change in kinetic energy!
          </p>
        </div>
      </section>

      {/* ── SECTION 06: SCIENTIFIC CONNECTIONS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Scientific Connections & Advanced Physics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Astrophysical Work Accumulation & Relativistic Generalization
        </h2>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
            <TrendingUp className="w-4 h-4" />
            <span>Gravitational Potential Well Work</span>
          </div>
          <p className="text-xs text-white/70 leading-relaxed font-heading">
            When a meteor falls from deep space toward Earth, gravity performs continuously increasing variable work: F_g(r) = -G M m / r². Integrating W = ∫ (G M m / r²) dr = G M m / R yields the change in kinetic energy ΔK = ½ m v_impact², directly providing the meteor's catastrophic impact speed v = √(2GM/R) ≈ 11.2 km/s without needing to solve Newton's non-linear differential equation for trajectory timing.
          </p>
        </div>

        {/* Collapsible Advanced Relativistic Reference */}
        <details className="rounded-xl border border-purple-500/20 bg-purple-950/10 p-4 space-y-2 group cursor-pointer">
          <summary className="text-xs font-mono font-bold text-purple-300 flex items-center justify-between list-none">
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span>Optional Advanced Extension: Relativistic Work–Energy Theorem (Special Relativity)</span>
            </span>
            <span className="text-[10px] text-purple-400 group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <div className="pt-2 space-y-2 text-xs text-white/70 font-heading leading-relaxed">
            <p>
              In Albert Einstein's special relativity, mass increases with velocity via the relativistic momentum p = γ m v, with Lorentz factor γ = 1/√(1 - v²/c²). Net force is F_net = dp/dt.
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-amber-300">
              W_net = ∫ (dp/dt) · dr = ∫ v · dp = (γ_f - 1) m c² - (γ_i - 1) m c² = K_rel,f - K_rel,i
            </div>
            <p className="text-[11px] text-white/60">
              This proves that the Work–Energy Theorem is not merely an approximation of Newtonian mechanics, but a cornerstone that survives intact in relativistic field theory when kinetic energy is correctly formulated as K = (γ - 1)mc².
            </p>
          </div>
        </details>
      </section>

      {/* ── SECTION 07: WORKED EXAMPLES ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Fully Solved Step-by-Step Examples
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Instructional Exam Problems
        </h2>

        <div className="space-y-3 pt-1">
          {/* Example 1 */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-[#080C1F]">
            <button
              onClick={() => toggleExample(1)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-amber-400 font-bold uppercase">
                  Example 4.1 • Finding Speed from Position-Dependent Force
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating final velocity of a particle under F(x) = (20 - 4x) N
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A body of mass m = 2.0 kg is initially at rest at x = 0. A variable net force F(x) = (20.0 - 4.0x) N acts on it along the positive x-axis. (a) Find the position x where the particle reaches its maximum speed. (b) Find the maximum speed of the particle. (c) Find the speed of the particle at x = 8.0 m.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Condition for Maximum Speed</span>
                  <p className="text-xs">
                    Speed is maximum when kinetic energy is maximum, which occurs when dK/dx = F_net(x) = 0:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    20.0 - 4.0 x = 0 ⟹ x_max = 5.0 m
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Calculate Work Done up to x = 5.0 m</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    W = ∫ (from 0 to 5) (20 - 4x) dx = [ 20x - 2x² ] (from 0 to 5) = (20 × 5) - (2 × 25) = 100 - 50 = +50.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Solve for Maximum Speed</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    W_net = ½ m v_max² - 0 ⟹ 50.0 = ½ (2.0) v_max² ⟹ v_max = √50 ≈ 7.07 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 4: Speed at x = 8.0 m</span>
                  <p className="text-xs">
                    Integrate from x = 0 to x = 8.0 m:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    W(8) = [ 20(8) - 2(8)² ] = 160 - 128 = +32.0 J
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    32.0 = ½ (2.0) v(8)² ⟹ v(8) = √32 ≈ 5.66 m/s
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Beyond x = 5 m, the force becomes negative (F &lt; 0), doing negative work and decelerating the particle from 7.07 m/s to 5.66 m/s.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 2 */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-[#080C1F]">
            <button
              onClick={() => toggleExample(2)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-amber-400 font-bold uppercase">
                  Example 4.2 • Stopping Distance for Drag Force Proportional to x
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Block penetrating sand with resisting force F = -kx²
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A block of mass m entering a sand bank at x = 0 with speed v₀ experiences a retarding force F_r(x) = -c x², where c is a constant. Find the distance D the block penetrates before coming to rest.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Set Up Work-Energy Relation</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    W_net = ∫ (from 0 to D) (-c x²) dx = -c [ x³ / 3 ] (from 0 to D) = - (c D³ / 3)
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Equate to Change in Kinetic Energy ΔK</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    ΔK = K_f - K_i = 0 - ½ m v₀² = - ½ m v₀²
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Solve for Penetration Distance D</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    -(c D³ / 3) = - ½ m v₀² ⟹ D³ = (3 m v₀²) / (2c) ⟹ D = [ (3 m v₀²) / (2c) ]^(1/3)
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The penetration distance scales as v₀^(2/3), demonstrating how non-linear force laws alter classical stopping dynamics.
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
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Using v² - u² = 2as when F varies with x."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Never plug an average or starting acceleration into v² - u² = 2as! You MUST integrate ∫ F(x) dx = ½m(v² - u²).
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Forgetting to integrate multiple forces."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                If both a spring force and friction act on a particle, you must integrate the algebraic sum of all forces (or calculate each work separately and add them) before equating to ΔK.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 04 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Calculus Identity:</strong> dW = F_net dx = m v dv = d(½mv²) = dK.
            </p>
            <p>
              • <strong>General Form:</strong> W_net = ∫ (from x_i to x_f) F_net(x) dx = K_f - K_i = ΔK.
            </p>
            <p>
              • <strong>Trajectory Independence:</strong> Holds for any 1D or 3D curved trajectory.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to explore Potential Energy?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to Potential Energy and Conservative Forces.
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
