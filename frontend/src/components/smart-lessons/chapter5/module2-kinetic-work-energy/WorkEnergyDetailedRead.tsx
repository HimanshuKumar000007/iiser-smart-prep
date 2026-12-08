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
  Gauge
} from 'lucide-react';
import { WorkEnergyLabWidget } from './WorkEnergyLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function WorkEnergyDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Motion as an Energy Reservoir: Kinetic Energy
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          A stationary cannonball resting peacefully on the ground is completely harmless. You could sit on it, lean against it, or pick it up. But fire that identical cannonball from a cannon at 300 meters per second, and it will shatter stone fortress walls and pulverize thick steel armor plates upon impact.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          What changed? The mass of the cannonball remained strictly unchanged. What it acquired during firing was <strong className="text-amber-300">Kinetic Energy</strong>: the capacity to do mechanical work solely by virtue of its physical state of motion.
        </p>

        {/* Core Concept Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Definition of Kinetic Energy</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            <strong>Kinetic Energy (K)</strong> is the scalar measure of the mechanical work a body can perform before it is brought entirely to rest, or equivalently, the work that must be done on the body from rest to accelerate it to its current speed.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            Mathematical Formula: K = ½ m v² = ½ m (v · v). In classical Newtonian physics, since m &gt; 0 and v² ≥ 0, Kinetic Energy is strictly NON-NEGATIVE (K ≥ 0).
          </div>
        </div>
      </section>

      {/* ── SECTION 02: DERIVATION FROM NEWTON'S LAWS ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mathematical Derivation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Deriving K = ½mv² from Newton's Second Law
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Consider a particle of mass m moving along a straight line under the action of a constant net external force F_net. The particle accelerates uniformly with acceleration a = F_net / m from an initial velocity u to a final velocity v over a displacement s.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4">
          <div className="space-y-2 text-xs sm:text-sm font-mono text-white/80 leading-relaxed">
            <p className="text-amber-300 font-bold">1. Recall the third kinematic equation of motion:</p>
            <div className="p-2 rounded bg-black/40 text-center text-cyan-300 text-sm">
              v² - u² = 2 · a · s
            </div>

            <p className="text-amber-300 font-bold pt-1">2. Multiply both sides by ½ m:</p>
            <div className="p-2 rounded bg-black/40 text-center text-cyan-300 text-sm">
              ½ m v² - ½ m u² = ½ m · (2 a s) = (m a) · s
            </div>

            <p className="text-amber-300 font-bold pt-1">3. Substitute Newton's Second Law (F_net = m a):</p>
            <div className="p-2.5 rounded bg-black/40 text-center text-emerald-300 text-base font-bold">
              ½ m v² - ½ m u² = F_net · s = W_net
            </div>
          </div>
          <p className="text-xs text-white/70 font-heading">
            This proves that the quantity <span className="font-mono text-amber-300">½mv²</span> emerges naturally as the mechanical energy of motion, and that its change equals the net work done on the particle.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: THE WORK-ENERGY THEOREM & MOMENTUM ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Work–Energy Theorem & Momentum Link
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          W_net = ΔK and the p²/(2m) Formulation
        </h2>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <h4 className="text-sm font-mono font-bold uppercase text-amber-300">
            Statement of the Work–Energy Theorem (Constant Force)
          </h4>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            The net work done by all forces (conservative, non-conservative, external, and internal) acting on a particle equals the change in its kinetic energy:
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center font-mono text-lg sm:text-xl font-bold text-amber-300">
            W_net = K_f - K_i = ΔK
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1 text-center">
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-emerald-300 font-bold block">W_net &gt; 0</span>
              <span className="text-white/60 text-[11px]">K_f &gt; K_i (Speed increases)</span>
            </div>
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-amber-300 font-bold block">W_net = 0</span>
              <span className="text-white/60 text-[11px]">K_f = K_i (Speed is constant)</span>
            </div>
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-rose-300 font-bold block">W_net &lt; 0</span>
              <span className="text-white/60 text-[11px]">K_f &lt; K_i (Speed decreases)</span>
            </div>
          </div>
        </div>

        {/* Relation to Linear Momentum */}
        <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold uppercase">
            <TrendingUp className="w-4 h-4" />
            <span>Relationship with Linear Momentum (p = mv)</span>
          </div>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
            Multiplying and dividing K = ½mv² by mass m yields the fundamental identity relating kinetic energy and linear momentum:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center font-mono text-sm">
            <div className="p-2.5 rounded-lg bg-black/40 border border-cyan-400/20 text-cyan-300 font-bold">
              K = p² / (2m)
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-purple-400/20 text-purple-300 font-bold">
              p = √(2 m K)
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] font-mono text-amber-200">
            High-Yield Exam Shortcut: For small percentage changes (&lt; 5%), fractional change satisfies: ΔK/K ≈ 2(Δp/p). If momentum increases by 2%, kinetic energy increases by approximately 4%. For large changes (e.g. 50% or 100%), always calculate exact ratios using K₂/K₁ = (p₂/p₁)².
          </div>

          {/* Rigorous Scaling Laws */}
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2 text-xs font-mono">
            <span className="text-amber-300 font-bold block uppercase font-heading">
              Work-to-Speed Scaling Laws (Starting from Rest)
            </span>
            <p className="text-white/80 font-heading text-[11.5px] leading-relaxed">
              When a particle accelerates from rest (u = 0), net work directly equals final kinetic energy: K = W_net = ½mv² ⟹ v = √(2W_net/m).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
              <div className="p-2 rounded bg-white/[0.03] text-cyan-200">
                • <strong>Double Net Work (2W_net):</strong> Kinetic energy doubles (2K); speed is multiplied by <strong>√2 ≈ 1.414</strong>.
              </div>
              <div className="p-2 rounded bg-white/[0.03] text-emerald-200">
                • <strong>Quadruple Net Work (4W_net):</strong> Kinetic energy quadruples (4K); speed is exactly <strong>doubled (2v)</strong>.
              </div>
            </div>
            <p className="text-[10.5px] text-white/50 font-heading pt-1">
              *Crucial Condition:* If initial velocity is non-zero (u &gt; 0), K_f = K_i + W_net. The simple starting-from-rest scaling rule does NOT apply!
            </p>
          </div>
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
          Dynamic Work–Energy Verification Track
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Adjust the mass, initial velocity, net force, and displacement. Run the cart and observe the exact numerical equivalence between W_net and ΔK.
        </p>

        <WorkEnergyLabWidget />
      </section>

      {/* ── SECTION 05: DEEP-DIVE NUANCES ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Deep-Dive Nuances & Subtleties
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Reference Frames & System Boundaries
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              1. Frame Dependence of Work and Kinetic Energy
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
              Both the displacement of a body s and its velocity v depend upon the choice of reference frame. Consequently, the numerical value of work W done by a force and the numerical value of kinetic energy K are <strong>frame-dependent</strong>. However, the Work–Energy Theorem <span className="font-mono text-cyan-300">W_net = ΔK</span> is universally valid in <em>all inertial frames</em>. In a non-inertial (accelerating) frame, the theorem remains valid provided the work done by pseudo-forces (W_pseudo) is included in W_net.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              2. Particle vs Extended Body Theorem
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
              For a point particle or rigid body in pure translation, all parts move with the same velocity, so W_net directly changes translational kinetic energy ½mv². For deformable systems (like a jumping human or compressing car), internal forces do internal work, converting chemical or elastic energy into thermal energy and macroscopic kinetic energy.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: SCIENTIFIC CONNECTIONS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Scientific Connections & Real-World Systems
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Automobile Braking Physics & Particle Accelerators
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
              <Gauge className="w-4 h-4" />
              <span>Automobile Stopping Distance (Constant Retarding Model)</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Under an idealized level-ground model with constant retarding friction force f_k = μ_k mg (no aerodynamic drag, no road incline, uniform deceleration):
              W_net = -f_k · d_stop = ΔK = 0 - ½mv² = -½mv². Solving yields: <strong>d_stop = v² / (2μ_k g)</strong>.
            </p>
            <p className="text-[11px] text-white/50 leading-relaxed font-heading">
              *Model Assumptions:* This classic quadratic scaling applies specifically when retarding force is independent of speed on a level surface. In real vehicles with speed-dependent aerodynamic drag (F_drag ∝ v²) or road grade, retarding forces vary continuously.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-mono font-bold">
              <Zap className="w-4 h-4" />
              <span>CERN Relativistic Accelerator</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              At the Large Hadron Collider, electric RF cavities do net work on circulating protons. At non-relativistic speeds, doubling net work doubles kinetic energy and increases speed by a factor of √2 ≈ 1.414. Quadrupling net work quadruples kinetic energy and doubles speed. But as v approaches speed of light c, the classical formula ½mv² is replaced by Einstein's relativistic kinetic energy K = (γ - 1)mc². Additional work increases particle momentum and energy without allowing v to surpass c.
            </p>
          </div>
        </div>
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
          Exam-Caliber Instructional Examples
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
                  Example 2.1 • Bullet Penetrating Wooden Block
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Determining average resistive retarding force via Work-Energy Theorem
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A bullet of mass m = 15.0 g (0.015 kg) travelling at an initial speed u = 400.0 m/s strikes a thick wooden plank and penetrates a distance d = 12.0 cm (0.12 m) before coming to rest. (a) What is the change in the bullet's kinetic energy? (b) Calculate the average retarding force exerted by the wood on the bullet.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Initial and Final Kinetic Energy</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    K_i = ½ · m · u² = 0.5 × (0.015 kg) × (400.0 m/s)² = 0.5 × 0.015 × 160000 = 1200.0 J
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    K_f = 0 J (Bullet stops) ⟹ ΔK = K_f - K_i = 0 - 1200.0 J = -1200.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Apply Work-Energy Theorem</span>
                  <p className="text-xs">
                    The resistive force F_avg opposes motion (θ = 180°), so W_net = -F_avg · d = ΔK:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    -F_avg × (0.12 m) = -1200.0 J ⟹ F_avg = 1200.0 / 0.12 = 10,000 N = 10.0 kN
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The wood exerts a massive average retarding force of 10 kN over the 12 cm stopping distance.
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
                  Example 2.2 • Percentage Change in Kinetic Energy vs Momentum
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating exact percentage changes when momentum increases by 50%
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> The linear momentum of a moving body is increased by 50%. By what percentage does its kinetic energy increase?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Set Up Initial and Final Momentum</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    p₂ = p₁ + 0.50 p₁ = 1.50 p₁ = (3/2) p₁
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Express Kinetic Energy Ratio Using K = p²/(2m)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    K₂ / K₁ = (p₂ / p₁)² = (1.50)² = 2.25
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Calculate Percentage Increase in K</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    % Increase = [(K₂ - K₁) / K₁] × 100% = (2.25 - 1.0) × 100% = +125%
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Trap Alert: Note that using the linear approximation ΔK/K ≈ 2(Δp/p) = 2(50%) = 100% gives an incorrect answer because 50% is too large for differential approximations! The exact answer is 125%.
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
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Work done by one force equals ΔK."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                The Work-Energy Theorem states that NET work (sum of all forces) equals ΔK. The work done by an individual force (such as gravity alone or tension alone) does NOT generally equal ΔK when other forces are acting!
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Kinetic energy can be negative if velocity is backward."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Kinetic energy depends on speed squared v² = (-v)². It is strictly a positive scalar (K ≥ 0). Only the CHANGE ΔK = K_f - K_i can be negative when a body slows down.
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
              • <strong>Kinetic Energy:</strong> K = ½mv² = p²/(2m). Non-negative scalar representing capacity to do work due to motion.
            </p>
            <p>
              • <strong>Work–Energy Theorem:</strong> W_net = ΔK = K_f - K_i. Net work done by ALL forces equals change in kinetic energy.
            </p>
            <p>
              • <strong>Momentum Link:</strong> For small changes ΔK/K ≈ 2(Δp/p). For large changes, use (p₂/p₁)² = K₂/K₁.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to explore Variable Forces?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to Work Done by a Variable Force.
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
