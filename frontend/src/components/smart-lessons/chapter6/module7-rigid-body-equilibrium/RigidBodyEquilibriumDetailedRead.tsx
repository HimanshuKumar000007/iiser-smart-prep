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
  Scale
} from 'lucide-react';
import { EquilibriumLabWidget } from './EquilibriumLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function RigidBodyEquilibriumDetailedRead({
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
      {/* ── SECTION 01: TWO CONDITIONS OF EQUILIBRIUM ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Dual Conditions of Equilibrium
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Translational & Rotational Equilibrium of a Rigid Body
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          For a point particle, mechanical equilibrium simply required Σ F = 0. For an extended rigid body, zero net force does NOT guarantee that the body is stationary—it could be spinning faster and faster under a pair of opposing forces!
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Complete mechanical equilibrium requires satisfying two simultaneous, independent vector conditions:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-2 font-heading text-xs sm:text-sm">
            <div className="text-cyan-300 font-bold font-mono text-sm">1. Translational Equilibrium</div>
            <p className="text-white/80">
              The vector sum of all external forces acting on the rigid body must be zero:
            </p>
            <div className="p-2.5 rounded-lg bg-black/50 border border-cyan-500/30 text-center font-mono font-bold text-cyan-300">
              Σ F_ext = 0
            </div>
            <p className="text-[11px] text-white/60">
              In components: Σ F_x = 0, Σ F_y = 0, Σ F_z = 0. This guarantees that total linear momentum P = constant (a_cm = 0).
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2 font-heading text-xs sm:text-sm">
            <div className="text-amber-300 font-bold font-mono text-sm">2. Rotational Equilibrium</div>
            <p className="text-white/80">
              The vector sum of all external torques acting on the rigid body must be zero about any point:
            </p>
            <div className="p-2.5 rounded-lg bg-black/50 border border-amber-500/30 text-center font-mono font-bold text-amber-300">
              Σ τ_ext = 0
            </div>
            <p className="text-[11px] text-white/60">
              In components: Σ τ_x = 0, Σ τ_y = 0, Σ τ_z = 0. This guarantees that total angular momentum L = constant (α = 0).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: INVARIANCE OF TORQUE ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Pivoting Freedom Theorem
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Independence of Reference Origin when Σ F = 0
        </h2>
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-transparent to-transparent border border-emerald-500/30 space-y-3 font-heading text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-emerald-300 font-bold font-mono">
            <Lightbulb className="w-4 h-4 text-emerald-400" />
            <span>The Pivot Shift Theorem</span>
          </div>
          <p className="text-white/90 leading-relaxed">
            If the net external force on a rigid body is zero (Σ F_i = 0), then the net torque calculated about point P is identically equal to the net torque calculated about any other arbitrary point Q!
          </p>
          <div className="p-3 rounded-xl bg-black/60 font-mono text-center text-emerald-200">
            τ_net,Q = Σ (r_i - r_Q) × F_i = Σ (r_i - r_P) × F_i + (r_P - r_Q) × (Σ F_i) = τ_net,P + 0
          </div>
          <p className="text-white/80">
            <strong>Strategic Problem-Solving Gold:</strong> When solving rigid body equilibrium, you are completely free to pick whichever pivot point is most convenient! Always choose a pivot where the largest number of unknown forces pass through, instantly eliminating their torques from your equations!
          </p>
        </div>
      </section>

      {/* ── SECTION 03: THE PHYSICS OF COUPLES ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Couples
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          A Couple: Pure Rotational Action Without Translation
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          A <strong>couple</strong> consists of two parallel forces equal in magnitude and opposite in direction whose lines of action do not coincide.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="p-2.5 rounded bg-black/40 text-center text-amber-300">
            Net Force of a Couple: F_net = F + (-F) = 0<br />
            Net Torque of a Couple: τ = F · d
          </div>
          <p className="text-xs text-white/70 font-heading">
            where d is the perpendicular distance separating the two lines of action (called the arm of the couple).
          </p>
          <div className="p-2 rounded bg-white/5 border border-white/10 text-white/80 font-heading text-xs">
            Everyday examples: Turning a car steering wheel with two hands pushing in opposite directions; turning a bottle cap or water tap; winding a clock spring. A couple imparts pure rotation without accelerating the centre of mass!
          </div>
        </div>
      </section>

      {/* ── SECTION 04: PRINCIPLE OF MOMENTS & LEVERS ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Principle of Moments
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Principle of Moments & Mechanical Advantage
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          For a lever pivoted at a fulcrum in rotational equilibrium:
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 text-center font-mono text-sm sm:text-base text-amber-300">
          Clockwise Moment = Counter-Clockwise Moment<br />
          Load × Load Arm = Effort × Effort Arm<br />
          F₁ · d₁ = F₂ · d₂
        </div>

        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          The <strong>Mechanical Advantage (MA)</strong> of the lever is defined as:
        </p>
        <div className="p-3 rounded-lg bg-black/50 border border-cyan-500/30 text-center font-mono text-cyan-300 text-xs sm:text-sm">
          Mechanical Advantage (MA) = Load / Effort = Effort Arm / Load Arm = d₂ / d₁
        </div>
        <p className="text-xs text-white/60 font-heading">
          If the effort arm is significantly longer than the load arm (d₂ &gt; d₁), MA &gt; 1, enabling a modest human effort to hoist an immense load!
        </p>
      </section>

      {/* ── SECTION 05: CG VS COM ─────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Conceptual Distinction
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Centre of Gravity (CG) vs Centre of Mass (COM)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-heading">
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
            <span className="font-bold text-amber-300 font-mono">Centre of Mass (COM)</span>
            <p className="text-white/70">
              The mass-weighted position of the body: r_cm = (1/M) Σ m_i r_i. Completely independent of the existence of any gravitational field!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
            <span className="font-bold text-cyan-300 font-mono">Centre of Gravity (CG)</span>
            <p className="text-white/70">
              The unique point through which the resultant gravitational force of the Earth acts, where total gravitational torque vanishes: Σ (r_i - r_cg) × m_i g = 0.
            </p>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/20 text-xs sm:text-sm text-purple-200 font-heading">
          <strong>Crucial IISER IAT Takeaway:</strong> In a uniform gravitational field (where g is uniform across the entire body), CG coincides identically with COM. However, for planetary scale bodies (like a mountain or miles-long space tether where g decreases with height), CG lies slightly lower than COM!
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
        <EquilibriumLabWidget />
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
                Exemplar 01 • Classic Ladder Leaning on Smooth Vertical Wall
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A uniform ladder of mass M and length L leans against a frictionless vertical wall at an angle θ with the horizontal ground. The floor is rough with coefficient of static friction μ_s. Find the minimum value of μ_s so that the ladder does not slip.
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
                  <strong>Step 1: Identify All Forces on Ladder</strong>
                </p>
                <p>
                  • At bottom contact point A (on floor): Normal force N_A (upward) and friction f_s (pointing toward wall).<br />
                  • At center of ladder C (distance L/2): Weight M g (downward).<br />
                  • At top contact point B (on smooth wall): Normal force N_B (horizontal, away from wall).
                </p>
                <p>
                  <strong>Step 2: Translational Equilibrium</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  Vertical: Σ F_y = 0  ==&gt;  N_A = M g<br />
                  Horizontal: Σ F_x = 0  ==&gt;  f_s = N_B
                </div>
                <p>
                  <strong>Step 3: Rotational Equilibrium About Pivot A (Eliminates N_A and f_s!)</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  Σ τ_A = 0<br />
                  (M g) · (L/2 · cosθ) - N_B · (L · sinθ) = 0<br />
                  N_B · L · sinθ = (M g · L · cosθ) / 2<br />
                  N_B = (M g · cosθ) / (2 · sinθ) = (M g / 2) cotθ
                </div>
                <p>
                  <strong>Step 4: Non-Slipping Condition</strong>
                </p>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 font-mono text-emerald-300">
                  f_s ≤ μ_s · N_A<br />
                  (M g / 2) cotθ ≤ μ_s · (M g)<br />
                  μ_s ≥ (1/2) cotθ
                </div>
                <p className="text-[11px] text-white/60">
                  Notice the mass M and length L completely cancel out! If θ = 45°, minimum μ_s = 0.5.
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
                Exemplar 02 • Meter Stick Balanced with Off-Center Mass
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A uniform meter stick of mass M = 150 g is pivoted at the 40 cm mark. Where should a mass m = 50 g be hung to keep the stick in horizontal equilibrium?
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
                  <strong>Step 1: Locate the Pivot and Stick's Own Weight</strong>
                </p>
                <p>
                  • Pivot is at x_p = 40 cm.<br />
                  • Center of mass of the uniform 100 cm stick is at x_cm = 50 cm.<br />
                  • The stick's weight (150 g · g) acts at 50 cm, creating a clockwise torque with lever arm d = 50 - 40 = 10 cm.
                </p>
                <p>
                  <strong>Step 2: Balance with Counter-Clockwise Torque</strong>
                </p>
                <p>
                  To balance, the hung mass m = 50 g must be placed on the left side of the pivot (x &lt; 40 cm):
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  m · g · (40 - x) = M · g · (50 - 40)<br />
                  50 · (40 - x) = 150 · 10<br />
                  50 · (40 - x) = 1500<br />
                  40 - x = 30  ==&gt;  x = 10 cm
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  The 50 g mass must be suspended at the 10 cm mark on the meter stick!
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
              <strong>Trap 1:</strong> Believing Σ F = 0 implies equilibrium. Two equal opposing forces acting along different lines form a couple that produces angular acceleration!
            </li>
            <li>
              <strong>Trap 2:</strong> Believing Σ τ = 0 implies equilibrium. A block falling in pure gravity with zero torque about its COM has a net force causing linear acceleration!
            </li>
            <li>
              <strong>Trap 3:</strong> Picking an inconvenient pivot that keeps all unknown forces in the torque equations, resulting in tedious simultaneous systems.
            </li>
          </ul>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to explore Moment of Inertia?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to Moment of Inertia.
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
