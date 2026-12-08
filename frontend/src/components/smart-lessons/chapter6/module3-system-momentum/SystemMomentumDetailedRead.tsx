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
  ShieldAlert
} from 'lucide-react';
import { SystemMomentumLabWidget } from './SystemMomentumLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SystemMomentumDetailedRead({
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
      {/* ── SECTION 01: SYSTEM LINEAR MOMENTUM ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Definition & Total Momentum
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Linear Momentum of a System of Particles
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          For an individual particle of mass m moving with velocity v, its linear momentum is p = m v. For a collection of N particles with masses m₁, m₂, ..., m_N and velocities v₁, v₂, ..., v_N, the total linear momentum P of the entire system is the vector sum of the momenta of all the individual particles:
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 text-center font-mono text-sm sm:text-base text-amber-300">
          P = p₁ + p₂ + ... + p_N = Σ m_i v_i
        </div>

        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Recalling our centre-of-mass velocity definition v_cm = (1/M) Σ m_i v_i, we can multiply across by total mass M = Σ m_i:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-2 text-xs sm:text-sm font-mono text-white/90">
          <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 text-center text-sm sm:text-base text-cyan-300 font-bold">
            P = M v_cm
          </div>
          <p className="text-xs text-white/70 font-heading pt-1">
            This elegant equation proves that no matter how arbitrarily chaotic or turbulent the internal movements of the particles are (e.g., gas molecules colliding inside a moving cylinder), the total momentum of the entire system is exactly equal to that of a single fictitious particle of total mass M traveling with the velocity of the centre of mass!
          </p>
        </div>
      </section>

      {/* ── SECTION 02: RATE OF CHANGE & EXTERNAL FORCE ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Newton's Second Law for Momentum
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Rate of Change of Total Linear Momentum
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Differentiating total momentum P with respect to time t:
        </p>
        <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 font-mono text-center text-xs sm:text-sm text-white/90">
          dP/dt = d(M v_cm)/dt = M (dv_cm/dt) = M a_cm
        </div>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          From our derivation in Module 02, we know that M a_cm = Σ F_ext. Substituting this yields:
        </p>
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/30 font-mono text-center text-sm sm:text-base font-bold text-amber-300">
          dP/dt = F_ext
        </div>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          This is Newton's Second Law for an extended system: the rate of change of the total linear momentum of a system of particles equals the net external force acting on that system!
        </p>
      </section>

      {/* ── SECTION 03: CONSERVATION LAW ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Fundamental Conservation Law
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Law of Conservation of Linear Momentum
        </h2>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-transparent to-transparent border border-emerald-500/30 space-y-3">
          <div className="flex items-center gap-2 text-emerald-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-emerald-400" />
            <span>Universal Principle of Momentum Conservation</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            When the net external force acting on a system of particles is zero, the total linear momentum of the system remains constant in time:
          </p>
          <div className="p-3 rounded-xl bg-black/60 border border-emerald-500/40 font-mono text-center text-sm sm:text-base font-bold text-emerald-300">
            If F_ext = 0  ==&gt;  dP/dt = 0  ==&gt;  P = constant  ==&gt;  v_cm = constant
          </div>
          <p className="text-xs text-white/80 font-heading">
            Because momentum is a vector quantity, conservation applies independently along each Cartesian axis:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 font-mono text-center text-xs text-white/80">
            If F_ext,x = 0  ==&gt;  P_x = const<br />
            If F_ext,y = 0  ==&gt;  P_y = const<br />
            If F_ext,z = 0  ==&gt;  P_z = const
          </div>
          <div className="p-2 rounded bg-emerald-500/10 text-[11px] font-mono text-emerald-200">
            Note: Even if gravity acts vertically (F_ext,y ≠ 0), as long as there is zero net horizontal force (F_ext,x = 0), horizontal momentum P_x is strictly conserved!
          </div>
        </div>
      </section>

      {/* ── SECTION 04: MAN-ON-A-BOAT / TROLLEY PRINCIPLE ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • The Man-on-a-Boat Principle
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Displacement When Centre of Mass Remains at Rest
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          If a system initially starts from rest (v_cm = 0) and experiences no external force (F_ext = 0), then its centre of mass must remain permanently fixed in space:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="text-amber-300 font-bold">Derivation of Recoil Shift:</div>
          <p className="text-xs text-white/70 font-heading">
            Suppose a person of mass m walks a relative displacement Δx_rel on a boat of mass M and length L floating on still water (frictionless). Let the boat shift backward by Δx_boat relative to the fixed shore:
          </p>
          <div className="p-2.5 rounded bg-black/40 text-center text-cyan-200">
            Displacement of Man relative to shore: Δx_man = Δx_rel + Δx_boat<br />
            Displacement of Boat relative to shore: Δx_boat
          </div>
          <p className="text-xs text-white/70 font-heading">
            Since the centre of mass does not shift horizontally relative to the shore, Δx_cm = 0:
          </p>
          <div className="p-3 rounded-xl bg-black/60 border border-amber-500/30 text-center text-sm font-bold text-amber-300">
            m · Δx_man + M · Δx_boat = 0<br />
            m (Δx_rel + Δx_boat) + M · Δx_boat = 0<br />
            Δx_boat · (M + m) = - m · Δx_rel<br />
            Δx_boat = - [ m / (M + m) ] · Δx_rel
          </div>
          <p className="text-xs text-emerald-300 font-heading">
            The boat automatically recoils in the opposite direction by a fraction m / (M + m) of the man's stride!
          </p>
        </div>
      </section>

      {/* ── SECTION 05: SMOOTH WEDGE & SLIDING BLOCK ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Advanced Mechanical Coupling
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Block Sliding Down a Freely Moveable Wedge
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Consider a triangular wedge of mass M resting on a smooth horizontal table. A small block of mass m slides down the smooth incline of base width b:
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs sm:text-sm text-white/80 font-heading">
          <p>
            • Vertically: Gravity acts downward and normal reaction acts upward. Since the block accelerates downward, vertical momentum is NOT conserved.
          </p>
          <p>
            • Horizontally: The floor is frictionless, so there is zero horizontal external force on the (wedge + block) system. Therefore, horizontal momentum is strictly conserved!
          </p>
          <div className="p-3 rounded-lg bg-black/60 border border-cyan-500/20 font-mono text-center text-cyan-300">
            Horizontal recoil of wedge: ΔX_wedge = - [ m / (M + m) ] · b
          </div>
          <p className="text-[11px] text-white/60">
            While the block slides down the incline, the wedge slides leftward, ensuring that the horizontal coordinate of the centre of mass remains unchanged!
          </p>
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
        <SystemMomentumLabWidget />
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
                Exemplar 01 • Two People Swapping Positions on a Boat
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A boat of mass M = 100 kg and length L = 4 m floats on water. Person A (m_A = 40 kg) sits at the left end and Person B (m_B = 60 kg) sits at the right end. If both people walk to swap their seats, how far and in which direction does the boat move?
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
                  <strong>Total mass of system:</strong> M_total = 100 + 40 + 60 = 200 kg.
                </p>
                <p>
                  Let the boat shift by Δx_b relative to the water.
                </p>
                <p>
                  • Relative to boat, Person A moved from 0 to +L (+4 m). Displacement relative to water: Δx_A = +4 + Δx_b.
                </p>
                <p>
                  • Relative to boat, Person B moved from +L to 0 (-4 m). Displacement relative to water: Δx_B = -4 + Δx_b.
                </p>
                <p>
                  • Boat displacement relative to water: Δx_b.
                </p>
                <div className="p-3 rounded-xl bg-black/50 border border-white/10 font-mono text-white/90">
                  Σ m_i Δx_i = 0<br />
                  40 · (4 + Δx_b) + 60 · (-4 + Δx_b) + 100 · Δx_b = 0<br />
                  160 + 40 Δx_b - 240 + 60 Δx_b + 100 Δx_b = 0<br />
                  -80 + 200 Δx_b = 0<br />
                  200 Δx_b = 80  ==&gt;  Δx_b = +80 / 200 = +0.4 m (towards the right)
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  The boat moves 0.4 m to the right! Because the heavier person (60 kg) walked leftward, the boat must shift rightward to keep the centre of mass motionless.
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
                Exemplar 02 • Three-Piece Bomb Detonation in Deep Space
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A bomb at rest in deep space explodes into three pieces of masses m, m, and 2m. The two equal pieces of mass m fly off mutually perpendicular to each other with speed v each. Find the speed and direction of the third piece of mass 2m.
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
                  <strong>Step 1: Coordinate Alignment</strong>
                </p>
                <p>
                  Initial momentum P_initial = 0. Let fragment 1 travel along the +x axis and fragment 2 along the +y axis:
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-amber-300">
                  p₁ = (m v) î<br />
                  p₂ = (m v) ĵ
                </div>
                <p>
                  <strong>Step 2: Momentum Conservation</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  P_initial = p₁ + p₂ + p₃ = 0<br />
                  p₃ = - (p₁ + p₂) = - m v î - m v ĵ
                </div>
                <p>
                  <strong>Step 3: Speed of the Third Piece</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  |p₃| = √[(m v)² + (m v)²] = m v √2<br />
                  Since mass of piece 3 is 2m:<br />
                  (2m) · v₃ = m v √2  ==&gt;  v₃ = (v √2) / 2 = v / √2
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  The speed of the third piece is v / √2, directed at 135° relative to each of the first two pieces (anti-parallel to their resultant).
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
              <strong>Trap 1:</strong> Confusing frame of reference. The man's walk L is relative to the boat, NOT relative to the ground! You must write x_man = x_boat + L.
            </li>
            <li>
              <strong>Trap 2:</strong> Assuming momentum is scalar. Adding magnitudes m₁v₁ + m₂v₂ without vector components will lead to incorrect answers in 2D explosions or collisions.
            </li>
            <li>
              <strong>Trap 3:</strong> Assuming momentum conservation requires mechanical energy to be conserved. In inelastic explosions, mechanical energy is generated, yet momentum is conserved 100%!
            </li>
          </ul>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to master Vector Products of Vectors?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to Vector (Cross) Product.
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
