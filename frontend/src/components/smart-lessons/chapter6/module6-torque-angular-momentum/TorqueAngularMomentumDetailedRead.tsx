import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Compass,
  Layers,
  Wrench
} from 'lucide-react';
import { TorqueLabWidget } from './TorqueLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function TorqueAngularMomentumDetailedRead({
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
      {/* ── SECTION 01: TORQUE PHYSICAL MEANING ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Torque (Moment of Force): The Rotational Equivalent of Force
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Just as a linear force causes a body to accelerate in translation, <strong>torque</strong> (also referred to as the moment of force) produces angular acceleration in rotation.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Everyday experience proves that rotating an object does not merely depend on <em>how hard</em> you push, but crucially on <em>where</em> you apply the force and <em>in which direction</em>:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2 text-xs sm:text-sm font-heading text-white/80">
          <p>
            • <strong>Opening a heavy door:</strong> The doorknob is deliberately located at the edge farthest from the hinges. Pushing close to the hinges requires immense effort, and pushing directly toward the hinge line produces zero rotation!
          </p>
          <p>
            • <strong>Loosening a tight lug nut:</strong> Mechanics use a long wrench or cheater pipe because lengthening the moment arm multiplies the resulting torque without requiring superhuman muscular strength.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL DEFINITION OF TORQUE ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Vector Definition & Lever Arm
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Vector Definition: τ = r × F
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Let a force F act on a particle whose position vector relative to an origin O is r:
        </p>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-transparent to-transparent border border-amber-500/30 space-y-3">
          <div className="p-3 rounded-xl bg-black/60 border border-amber-500/40 font-mono text-center text-sm sm:text-base font-bold text-amber-300">
            τ = r × F
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            The magnitude of torque can be interpreted in two mutually equivalent ways:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono pt-1">
            <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <span className="text-cyan-300 font-bold">1. Lever Arm (Perpendicular Distance):</span>
              <div className="text-white/90">τ = F · (r sinθ) = F · r_⊥</div>
              <p className="font-heading text-[11px] text-white/70">
                r_⊥ is the shortest perpendicular distance from the pivot origin to the line of action of the force.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <span className="text-emerald-300 font-bold">2. Perpendicular Force Component:</span>
              <div className="text-white/90">τ = r · (F sinθ) = r · F_⊥</div>
              <p className="font-heading text-[11px] text-white/70">
                F_⊥ is the tangential component of force perpendicular to the radial position vector r.
              </p>
            </div>
          </div>
          <div className="p-2 rounded bg-amber-500/10 text-[11px] font-mono text-amber-200">
            Vital Note: The radial component of force (F_∥ = F cosθ) points along r and produces zero torque!
          </div>
        </div>
      </section>

      {/* ── SECTION 03: ANGULAR MOMENTUM OF A PARTICLE ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Angular Momentum of a Particle
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Moment of Linear Momentum: l = r × p
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          The angular momentum of a single particle with linear momentum p = m v about an origin O is defined as:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 text-center font-bold text-cyan-300 text-sm sm:text-base">
            l = r × p = m (r × v)
          </div>
          <p className="text-xs text-white/70 font-heading">
            Its scalar magnitude is l = r p sinθ = p · r_⊥ = m v r_⊥. The SI unit of angular momentum is <strong>kg·m²/s</strong> or <strong>J·s</strong>.
          </p>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white/80 font-heading text-xs">
            <strong>Key IISER IAT Trap:</strong> Does a particle moving in a straight line have angular momentum? YES! As long as the particle does not pass directly through origin O, it has a non-zero perpendicular distance r_⊥ to its trajectory, yielding a constant angular momentum l = m v r_⊥!
          </div>
        </div>
      </section>

      {/* ── SECTION 04: DERIVATION OF D_L/D_T = TAU ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Newton's Second Law for Rotation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Time Rate of Change of Angular Momentum
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Let us differentiate l = r × p with respect to time using the vector product product rule:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="p-3 rounded-xl bg-black/40 text-center space-y-1">
            <div>dl/dt = d(r × p)/dt = (dr/dt) × p + r × (dp/dt)</div>
            <div>dl/dt = v × (m v) + r × F</div>
          </div>
          <p className="text-xs text-white/70 font-heading">
            Since v and m v are parallel, their cross product is identically zero: v × (m v) = 0. Recognizing r × F = τ, we obtain:
          </p>
          <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/30 text-center font-bold text-emerald-300 text-sm sm:text-base">
            dl/dt = τ
          </div>
          <p className="text-xs text-white/70 font-heading">
            The time rate of change of the angular momentum of a particle equals the net torque acting upon it!
          </p>
        </div>
      </section>

      {/* ── SECTION 05: SYSTEM OF PARTICLES & INTERNAL TORQUE CANCELLATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • System of Particles
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Total Angular Momentum of an N-Particle System
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Summing over all particles: L = Σ l_i = Σ (r_i × p_i). Taking the time derivative:
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-center text-xs sm:text-sm text-white/90">
          dL/dt = Σ (dl_i/dt) = Σ τ_i = Σ τ_i^ext + Σ τ_ij^int
        </div>

        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          For central internal forces acting along the line connecting the two interacting particles, the mutual internal torques cancel in pairs:
        </p>

        <div className="p-3.5 rounded-xl bg-black/50 border border-amber-500/30 font-mono text-center text-sm sm:text-base font-bold text-amber-300">
          dL/dt = τ_ext
        </div>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Only external torques can change the total angular momentum of a system of particles!
        </p>
      </section>

      {/* ── SECTION 06: INTERACTIVE SIMULATOR ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Interactive Simulation
          </span>
        </div>
        <TorqueLabWidget />
      </section>

      {/* ── SECTION 07: WORKED EXAMPLES (ACCORDIONS) ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Fully Solved IISER IAT Exemplars
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Step-by-Step Problem Walkthroughs
        </h2>

        {/* Example 1 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(1)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider">
                Exemplar 01 • Angular Momentum of a Free Particle on a Straight Line
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A particle of mass m moves with constant velocity v = v î along the horizontal line y = b, z = 0. Find its angular momentum about the origin O(0,0,0) as a function of time.
              </h3>
            </div>
            {openExampleId === 1 ? (
              <ChevronUp className="w-5 h-5 text-amber-400 shrink-0 ml-2" />
            ) : (
              <ChevronDown className="w-5 h-5 text-white/50 shrink-0 ml-2" />
            )}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/5 bg-black/30 space-y-4 text-xs sm:text-sm font-heading">
              <div className="space-y-2 text-white/80">
                <p>
                  <strong>Step 1: Write Position and Momentum Vectors</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  r(t) = x(t) î + b ĵ = (x₀ + v t) î + b ĵ<br />
                  p = m v = m v î
                </div>
                <p>
                  <strong>Step 2: Cross Product r × p</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  l = [(x₀ + v t) î + b ĵ] × [m v î]<br />
                  l = (x₀ + v t)(m v) (î × î) + b(m v) (ĵ × î)<br />
                  Since î × î = 0 and ĵ × î = -k:<br />
                  l = 0 - m v b k = - m v b k
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  The angular momentum is completely independent of time t! It remains constant at |l| = m v b, pointing into the page (-k).
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Example 2 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(2)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                Exemplar 02 • Torque on a Projectile Under Gravity
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A particle of mass m is projected from the origin at angle θ with speed u. Find the torque of the gravitational force on the particle about the launch point at time t during flight.
              </h3>
            </div>
            {openExampleId === 2 ? (
              <ChevronUp className="w-5 h-5 text-amber-400 shrink-0 ml-2" />
            ) : (
              <ChevronDown className="w-5 h-5 text-white/50 shrink-0 ml-2" />
            )}
          </button>

          {openExampleId === 2 && (
            <div className="p-4 sm:p-6 border-t border-white/5 bg-black/30 space-y-4 text-xs sm:text-sm font-heading">
              <div className="space-y-2 text-white/80">
                <p>
                  <strong>Step 1: Write the Vectors</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  Position vector: r(t) = (u cosθ · t) î + [u sinθ · t - (1/2) g t²] ĵ<br />
                  Gravitational force: F = - m g ĵ
                </div>
                <p>
                  <strong>Step 2: Cross Product τ = r × F</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  τ = [(u cosθ · t) î + y(t) ĵ] × [- m g ĵ]<br />
                  τ = -(u cosθ · t)(m g) (î × ĵ) - y(t)(m g) (ĵ × ĵ)<br />
                  Since ĵ × ĵ = 0 and î × ĵ = k:<br />
                  τ = - (m g u cosθ · t) k
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  The torque magnitude is τ = (m g) · (u cosθ · t) = Force × Horizontal Lever Arm! It grows linearly with time, acting clockwise (-k).
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 08: COMMON TRAPS & SUMMARY ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 08 • Exam Traps & Key Takeaways
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold font-mono text-xs sm:text-sm">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Common Conceptual Pitfalls</span>
          </div>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-white/80 font-heading">
            <li>
              <strong>Trap 1:</strong> Stating torque without specifying the origin. Torque is intrinsically relative to a reference point or axis! Always specify: "Torque about point O".
            </li>
            <li>
              <strong>Trap 2:</strong> Writing τ = r F without the sinθ factor. Only the perpendicular component causes rotation!
            </li>
            <li>
              <strong>Trap 3:</strong> Confusing work and torque. Both have unit N·m, but work is a scalar (Joule), while torque is a vector (never written in Joules).
            </li>
          </ul>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to master Equilibrium of a Rigid Body?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to Rigid Body Equilibrium.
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
