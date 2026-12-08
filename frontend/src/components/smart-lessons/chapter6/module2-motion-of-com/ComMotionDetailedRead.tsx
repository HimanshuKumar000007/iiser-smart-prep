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
  Sparkles
} from 'lucide-react';
import { ComMotionLabWidget } from './ComMotionLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ComMotionDetailedRead({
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
      {/* ── SECTION 01: VELOCITY OF CENTRE OF MASS ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Dynamic Formulation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Velocity of the Centre of Mass
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In Module 01, we established that the position vector of the centre of mass for an N-particle system of total mass M is given by:
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 text-center font-mono text-sm sm:text-base text-amber-300">
          r_cm = (1 / M) Σ m_i r_i
        </div>

        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Differentiating both sides with respect to time t gives the instantaneous velocity of the centre of mass:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="text-cyan-300 font-bold">Velocity of Centre of Mass:</div>
          <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 text-center text-sm sm:text-base text-cyan-300 font-bold">
            v_cm = d(r_cm)/dt = (1 / M) Σ m_i (dr_i/dt) = (1 / M) Σ m_i v_i
          </div>
          <p className="text-xs text-white/70 font-heading">
            Multiplying both sides by total mass M yields an exceptionally profound statement:
          </p>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-center text-amber-300 font-bold">
            M v_cm = m₁ v₁ + m₂ v₂ + ... + m_N v_N = P_total
          </div>
          <p className="text-xs text-white/70 font-heading">
            The total linear momentum of any system of particles equals the total mass of the system multiplied by the velocity of its centre of mass!
          </p>
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] font-mono text-amber-200">
            ⚙ Validity Conditions: These relations v_cm, a_cm, and F_ext = M a_cm hold for a <strong>closed, fixed-mass particle system observed from an inertial (non-accelerating) reference frame</strong>. For open/variable-mass systems (rockets, sand piles) or non-inertial frames, additional terms apply.
          </div>
        </div>
      </section>

      {/* ── SECTION 02: ACCELERATION & NEWTON'S 2ND LAW ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Newton's Second Law for a System
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Acceleration of the Centre of Mass
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Taking the second time derivative of position, or the first time derivative of velocity, yields:
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 text-center font-mono text-sm sm:text-base text-emerald-300">
          a_cm = d(v_cm)/dt = (1 / M) Σ m_i a_i
        </div>

        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Multiplying by M, we obtain:
        </p>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center font-mono text-xs sm:text-sm text-white/90">
          M a_cm = m₁ a₁ + m₂ a₂ + ... + m_N a_N = Σ F_i
        </div>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          According to Newton's Second Law applied to each individual particle, the net force F_i acting on particle i is composed of two distinct parts:
        </p>

        <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-white/80 font-heading pl-2">
          <li><strong>External forces (F_i^ext):</strong> Gravitational pull from the Earth, normal forces from support surfaces, applied pushes, friction with external boundaries.</li>
          <li><strong>Internal forces (F_ij):</strong> Mutual gravitational attraction, electrostatic repulsion, tension in internal connecting cords, or spring forces exerted between particle i and particle j.</li>
        </ul>
      </section>

      {/* ── SECTION 03: CANCELLATION OF INTERNAL FORCES ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Fundamental Principle
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Cancellation of Internal Forces: Net External Force Governs COM Acceleration
        </h2>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-transparent to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Newton's Third Law in Action</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            By Newton's Third Law, the force exerted by particle j on particle i is equal in magnitude and opposite in direction to the force exerted by particle i on particle j:
          </p>
          <div className="p-2.5 rounded-lg bg-black/50 border border-white/10 font-mono text-center text-xs sm:text-sm text-rose-300">
            F_ij + F_ji = 0
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            When we sum over all particles in the system, every internal interaction force appears exactly twice with opposite signs. Therefore, the vector sum of all internal forces identically vanishes:
          </p>
          <div className="p-3 rounded-xl bg-black/60 border border-amber-500/40 font-mono text-center text-sm sm:text-base font-bold text-amber-300">
            Σ F_int = 0  ==&gt;  Σ F_ext = M a_cm
          </div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] font-mono text-amber-200">
            Precise Statement: For a <strong>closed particle system obeying classical internal action–reaction pairs</strong>, internal forces cancel in the total momentum balance. The net external force therefore governs COM acceleration. It is NOT that internal forces "cannot" alter COM motion in some absolute sense — it is specifically because they cancel pairwise that they contribute nothing to Σ F_ext = M a_cm.
          </div>
        </div>
      </section>

      {/* ── SECTION 04: THE EXPLODING PROJECTILE ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Real-World Application
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mid-Air Projectile Explosions & Firework Shells
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Consider a firework shell launched from the ground. While in flight, the only external force acting on the shell is gravity (neglecting air resistance), so:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-center text-xs sm:text-sm text-white/80">
          F_ext = M g  ==&gt;  a_cm = g (downward)
        </div>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          At the peak of its trajectory, chemical detonation occurs. The chemical blast exerts enormous internal forces pushing shell fragments in every direction. What happens to the centre of mass of all the flying fragments?
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2 text-xs sm:text-sm text-white/80 font-heading">
          <p>
            Because the explosion forces are strictly <span className="text-cyan-300 font-bold">internal</span>, they cannot alter the motion of the centre of mass. As long as all fragments remain in free flight under gravity alone:
          </p>
          <div className="p-3 rounded-lg bg-black/50 border border-cyan-500/30 font-mono text-center text-cyan-200 text-xs sm:text-sm">
            The Centre of Mass continues along the EXACT same parabolic trajectory as if no explosion had ever taken place!
          </div>
          <p className="text-[11px] text-white/60">
            This continues until the very first fragment strikes the ground. The normal force from the ground is an external force, which immediately changes the external net force and alters the COM acceleration.
          </p>
        </div>
      </section>

      {/* ── SECTION 05: BINARY STARS & EXTENDED SYSTEMS ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Celestial Mechanics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Binary Star Systems & Free-Body Wobble
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          In a binary star system, two stars orbit around their common centre of mass due to their mutual gravitational attraction. Since the gravitational forces between the two stars form an action-reaction pair:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <div className="font-bold text-amber-300 font-mono">Isolated Binary System</div>
            <p className="text-white/70 font-heading">
              With no other celestial bodies nearby, F_ext = 0. The centre of mass of the binary pair moves in a straight line at constant speed (or remains permanently stationary in an inertial frame).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <div className="font-bold text-cyan-300 font-mono">Galactic Orbit</div>
            <p className="text-white/70 font-heading">
              When orbiting within the gravitational field of a galaxy, the centre of mass follows a smooth Keplerian orbit, even while the individual stars execute complex wobbling spirals about that COM.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: INTERACTIVE SIMULATOR ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Interactive Simulation
          </span>
        </div>
        <ComMotionLabWidget />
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
                Exemplar 01 • Dynamic Force on Interacting Connected Blocks
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                Two blocks m₁ = 2 kg and m₂ = 3 kg rest on a frictionless floor connected by a spring. A horizontal force F = 15 N is applied on m₂. If m₁ accelerates at 3 m/s², find the acceleration of m₂ and of the centre of mass.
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
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200">
                <strong>Method 1: Direct System Centre-of-Mass Law</strong>
                <p className="mt-1">
                  Consider the two blocks plus the connecting spring as one composite system. The spring force is internal to the system, so the net external force on the composite system is simply F_ext = 15 N.
                </p>
                <div className="p-2 mt-2 rounded bg-black/40 font-mono text-center text-amber-300">
                  a_cm = F_ext / (m₁ + m₂) = 15 / (2 + 3) = 15 / 5 = 3.0 m/s²
                </div>
              </div>

              <div className="space-y-2 text-white/80">
                <strong className="text-cyan-300">Method 2: Constituent Acceleration Relation</strong>
                <p>
                  By definition, a_cm = (m₁ a₁ + m₂ a₂) / (m₁ + m₂).
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  3.0 = (2 · 3.0 + 3 · a₂) / 5<br />
                  15 = 6 + 3 · a₂<br />
                  3 · a₂ = 9  ==&gt;  a₂ = 3.0 m/s²
                </div>
                <p className="text-[11px] text-white/60">
                  Notice that the instantaneous spring tension at this moment is T = m₁ a₁ = 2 · 3 = 6 N. On block 2: F_net = 15 - 6 = 9 N, giving a₂ = 9 / 3 = 3 m/s². Both methods yield the exact same flawless result!
                </p>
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
                Exemplar 02 • Projectile Mid-Air Fragmentation
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A shell of mass M is launched from the origin with speed u at angle θ. At the top of its trajectory (highest point), it explodes into two equal pieces of mass M/2. One piece falls vertically downward from rest. Where does the second piece land relative to the launch point?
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
                  <strong>Step 1: Normal Horizontal Range of Projectile</strong>
                </p>
                <p>
                  Without an explosion, the shell would reach maximum height at horizontal distance x = R / 2, and would land at x = R.
                </p>
                <p>
                  <strong>Step 2: Position of Centre of Mass at Landing</strong>
                </p>
                <p>
                  Since the explosion is driven solely by internal explosive forces, the centre of mass of the fragments continues along the original parabolic trajectory. When the fragments hit the horizontal ground (same horizontal level), the position of the centre of mass must be at:
                </p>
                <div className="p-2 rounded bg-black/40 font-mono text-center text-amber-300">
                  x_cm = R
                </div>
                <p>
                  <strong>Step 3: Finding Landing Point of 2nd Fragment</strong>
                </p>
                <p>
                  Fragment 1 drops vertically from the top, so its landing position is x₁ = R / 2.
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  x_cm = (m₁ x₁ + m₂ x₂) / (m₁ + m₂)<br />
                  R = [(M/2) · (R/2) + (M/2) · x₂] / M<br />
                  R = R/4 + x₂/2<br />
                  3R/4 = x₂/2  ==&gt;  x₂ = 3R / 2 = 1.5 R
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  The second piece lands at a distance of 1.5 times the original range (i.e. x = 3R/2) from the launch point!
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
              <strong>Trap 1:</strong> Assuming that if the centre of mass is at rest, all individual particles must be at rest. (False! Two equal masses vibrating on opposite ends of a spring have v_cm = 0 even while particles move rapidly).
            </li>
            <li>
              <strong>Trap 2:</strong> Applying F_ext = M a_cm to an open or variable-mass system without accounting for mass flux (dM/dt). For rockets or leaking sandcarts, use the generalized variable mass rocket equation.
            </li>
            <li>
              <strong>Trap 3:</strong> Forgetting that internal forces CAN change kinetic energy. In an explosion, internal chemical energy converts into mechanical kinetic energy, increasing total kinetic energy even while total linear momentum is perfectly conserved!
            </li>
          </ul>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs sm:text-sm text-white/80 font-heading">
          <h4 className="font-bold text-white font-mono text-xs uppercase tracking-wider">
            Quick Synthesis Summary
          </h4>
          <p>• P_total = M v_cm.</p>
          <p>• F_ext = M a_cm (since Σ F_int = 0 identically).</p>
          <p>• If F_ext = 0, then a_cm = 0 and v_cm = constant.</p>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to explore Linear Momentum of System of Particles?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to Linear Momentum Conservation.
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
