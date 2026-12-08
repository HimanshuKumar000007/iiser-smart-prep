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
import { CommonForcesLabWidget } from './CommonForcesLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function CommonForcesDetailedRead({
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
      {/* ── SECTION 01: INTRODUCTION TO COMMON FORCES ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • The Mechanical Toolkit
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Common Forces in Mechanics
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Almost all macroscopic mechanical phenomena encountered in classical physics and engineering arise from just two fundamental physical interactions: <strong className="text-amber-300">Gravity</strong> (the mutual attraction between masses) and <strong className="text-cyan-300">Electromagnetism</strong> (the atomic-scale repulsion and attraction between electrons and nuclei that manifest macroscopically as normal contact reactions, string tensions, spring restoring forces, and friction).
        </p>
      </section>

      {/* ── SECTION 02: WEIGHT ────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Gravitational Pull
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Weight (W = mg)
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          The weight of an object of inertial mass m near the surface of Earth is the net downward gravitational force exerted on it:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 font-mono text-center text-xs sm:text-sm">
          <div className="text-amber-300 font-bold text-base sm:text-lg">
            W = m · g ⟹ W = m · g (Directed vertically toward Earth's center)
          </div>
          <p className="text-white/60 font-heading text-xs pt-1">
            Always remember: Mass is an intrinsic scalar property (measured in kg, constant everywhere). Weight is a force vector (measured in Newtons, varying with local g).
          </p>
        </div>
      </section>

      {/* ── SECTION 03: NORMAL REACTION ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Contact Constraint
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Normal Reaction Force: N is NOT Always mg!
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          The <strong className="text-emerald-300">Normal Reaction (N)</strong> is an electromagnetic contact force that prevents solid bodies from passing through each other. It acts <strong>strictly perpendicular ("normal")</strong> to the common contact interface.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-rose-500/30 space-y-3 font-heading">
          <h4 className="text-sm font-bold text-rose-300 font-mono">
            ⚠️ The "N = mg" Fallacy: How Normal Reaction Varies by Context:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
              <span className="text-white font-bold block">Flat Table</span>
              <div className="text-emerald-400 font-bold">N = mg</div>
              <p className="text-white/50 text-[10.5px]">No extra vertical forces.</p>
            </div>

            <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
              <span className="text-white font-bold block">Inclined Ramp</span>
              <div className="text-amber-300 font-bold">N = mg cos θ</div>
              <p className="text-white/50 text-[10.5px]">Only perpendicular gravity component.</p>
            </div>

            <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1">
              <span className="text-white font-bold block">Angled Upward Pull</span>
              <div className="text-cyan-300 font-bold">N = mg - F sin θ</div>
              <p className="text-white/50 text-[10.5px]">Relieved by vertical pull component!</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: TENSION IN IDEAL STRINGS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Flexible Connectors
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Tension (T) in Massless Strings & Ideal Pulleys
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Tension is the pulling force transmitted continuously through a flexible string, cable, or chain. In standard textbook mechanics, we model strings under three explicit idealizations:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs font-heading">
          <ul className="list-disc pl-5 space-y-1.5 text-white/70">
            <li>
              <strong className="text-white">Massless String (m_string = 0):</strong> The tension T is <strong>uniform along the entire length</strong> of the continuous string.
            </li>
            <li>
              <strong className="text-white">Inextensible String:</strong> The string does not stretch. For simple fixed-pulley arrangements with a taut string, connected bodies share identical acceleration magnitudes (|a1| = |a2| = a). For movable pulley systems, kinematic string-length constraints lead to different acceleration magnitudes (e.g., a1 = 2·a2).
            </li>
            <li>
              <strong className="text-white">Ideal Frictionless Pulley:</strong> Serves purely to redirect the tension vector without altering its magnitude.
            </li>
            <li>
              <strong className="text-white">Strings only pull, never push:</strong> The tension vector always points <em>away</em> from the body being isolated in an FBD!
            </li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 05: HOOKE'S RESTORING SPRING FORCE ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Elastic Restoring Forces
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Hooke's Law for Ideal Springs (F_s = -kx)
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          When an ideal elastic spring is stretched or compressed by a displacement x away from its natural unstretched length L0, it exerts an opposing restoring force:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 font-mono text-center text-xs sm:text-sm">
          <div className="text-cyan-300 font-bold text-base sm:text-lg">
            F_s = -k · x
          </div>
          <p className="text-white/60 font-heading text-xs pt-1 leading-relaxed">
            Where <span className="font-mono text-white">k</span> is the spring stiffness constant in <span className="font-mono text-white">N/m</span>, and <span className="font-mono text-amber-300">x</span> is displacement measured strictly from the spring's natural unstretched length L0. For a suspended hanging mass, total-force equilibrium occurs where spring tension balances gravity (<span className="font-mono text-cyan-300">k·x₀ = mg ⟹ x₀ = mg/k</span>)—do not confuse the spring's natural length with the equilibrium position of a connected system!
          </p>
        </div>
      </section>

      {/* ── SECTION 06: STATIC, LIMITING & KINETIC FRICTION ───────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Dry Contact Friction
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Two Regimes of Friction: Static vs Kinetic
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Friction is the tangential contact force that opposes the <em>relative slipping motion</em> (or tendency to slip) between two microscopic surfaces in contact.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1 text-xs font-heading">
          {/* Static Friction */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/30 space-y-2">
            <span className="text-amber-300 font-mono font-bold uppercase block">
              1. Static Friction (Self-Adjusting)
            </span>
            <div className="p-2.5 rounded-lg bg-[#040611] font-mono text-center text-amber-300 font-bold">
              0 ≤ |f_s| ≤ f_(s,max) = μ_s · N
            </div>
            <p className="text-white/70 leading-relaxed">
              Static friction does not have a fixed value! It adjusts itself dynamically to exactly balance the tangential driving force, keeping the body at rest until the threshold <span className="font-mono text-amber-300">f_(s,max) = μ_s N</span> is exceeded.
            </p>
          </div>

          {/* Kinetic Friction */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/30 space-y-2">
            <span className="text-cyan-300 font-mono font-bold uppercase block">
              2. Kinetic Friction (During Sliding)
            </span>
            <div className="p-2.5 rounded-lg bg-[#040611] font-mono text-center text-cyan-300 font-bold">
              f_k = μ_k · N &nbsp;(where μ_k ≤ μ_s)
            </div>
            <p className="text-white/70 leading-relaxed">
              Once sliding begins, microscopic asperities shear and slip past one another. Kinetic friction opposes the relative velocity between the surfaces and is generally lower than the peak static friction!
            </p>
          </div>
        </div>

        <CommonForcesLabWidget />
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
                  Example 7.1 • Angled Pull on Rough Floor
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Minimum Force to Initiate Motion & Subsequent Acceleration
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A crate of mass m = 10.0 kg sits on a rough horizontal floor with static friction coefficient μ_s = 0.40 and kinetic friction coefficient μ_k = 0.30. A rope pulls with force F at an angle of θ = 30.0° above horizontal. (Take g = 9.80 m/s²). (a) Find the minimum force F required to set the crate in motion. (b) If F = 50.0 N is applied, calculate the acceleration.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Write Equilibrium Equations for Impending Slip</span>
                  <p>
                    Vertical: N + F sin(30°) = mg ⟹ N = mg - F(0.50) = 98.0 - 0.50 F<br />
                    Horizontal: F cos(30°) = f_(s,max) = μ_s N = 0.40(98.0 - 0.50 F)
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    F · (0.866) = 39.2 - 0.20 F ⟹ F · (1.066) = 39.2 ⟹ F_min = 36.77 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Acceleration When F = 50.0 N</span>
                  <p>Since F = 50.0 N &gt; 36.8 N, the crate is sliding! Use kinetic friction:</p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    N = 98.0 - 50.0(0.50) = 73.0 N<br />
                    f_k = μ_k · N = 0.30 × 73.0 N = 21.9 N<br />
                    ΣF_x = F cos(30°) - f_k = 50.0(0.866) - 21.9 = 43.3 - 21.9 = 21.4 N<br />
                    a = 21.4 N / 10.0 kg = 2.14 m/s²
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Minimum pulling force to initiate slip is 36.8 N; with F = 50 N, it accelerates at 2.14 m/s².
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
                  Example 7.2 • Classic Atwood Machine
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Acceleration and String Tension for Two Hanging Masses
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> Two masses m1 = 5.0 kg and m2 = 3.0 kg are connected by a light inextensible string passing over a frictionless, massless pulley. Taking g = 9.80 m/s², determine: (a) the acceleration of the system, and (b) the tension in the string.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Write Equations of Motion for Each Mass</span>
                  <p>
                    For m1 (descending): m1·g - T = m1·a<br />
                    For m2 (ascending): T - m2·g = m2·a
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Add Equations to Eliminate Tension</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    (m1 - m2)·g = (m1 + m2)·a ⟹ a = [(5.0 - 3.0) / (5.0 + 3.0)] × 9.80 = (2/8) × 9.80 = 2.45 m/s²
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Solve for String Tension T</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    T = m2·(g + a) = 3.0 kg × (9.80 + 2.45) = 3.0 × 12.25 = 36.75 N<br />
                    (Or using T = 2 m1 m2 g / (m1 + m2) = 2 × 5 × 3 × 9.80 / 8 = 36.75 N)
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Both masses accelerate at 2.45 m/s², and string tension is 36.75 N.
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
                  Example 7.3 • Modified Table Atwood with Friction
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Block on Rough Table Connected to Hanging Mass
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> Block 1 of mass m1 = 4.0 kg rests on a rough horizontal tabletop with kinetic friction coefficient μ_k = 0.25. It is connected by a light string over an ideal pulley at the edge to hanging Block 2 of mass m2 = 2.0 kg. Taking g = 9.80 m/s², find the acceleration and string tension.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Kinetic Friction on Table Block</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    N1 = m1·g = 4.0 × 9.80 = 39.2 N ⟹ f_k = μ_k · N1 = 0.25 × 39.2 = 9.80 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Write Coupled System Equations</span>
                  <p>
                    For table block m1: T - f_k = m1·a ⟹ T - 9.80 = 4.0·a<br />
                    For hanging block m2: m2·g - T = m2·a ⟹ (2.0 × 9.80) - T = 2.0·a ⟹ 19.60 - T = 2.0·a
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Solve for Acceleration and Tension</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    19.60 - 9.80 = (4.0 + 2.0)·a ⟹ 9.80 = 6.0·a ⟹ a = 1.633 m/s²<br />
                    T = 9.80 + 4.0·(1.633) = 9.80 + 6.53 = 16.33 N
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Acceleration is 1.63 m/s², and tension in the string is 16.33 N.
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
              Section 08 • Common Pitfalls in Common Forces
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Static friction is always equal to μ_s N."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Static friction only equals μ_s N at impending slip! Below that threshold, static friction is self-adjusting and exactly equals whatever applied force is trying to cause slip.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Friction always opposes the motion."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Friction opposes <em>relative slipping between surfaces</em>, not motion itself! When a car accelerates forward, static friction from the road pushes forward on the drive tires, propelling the car forward!
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 07 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Normal Force:</strong> Contact constraint perpendicular to surface; derived from force balance, not fixed to mg.
            </p>
            <p>
              • <strong>Static vs Kinetic:</strong> 0 ≤ f_s ≤ μ_s N (self-adjusting) vs f_k = μ_k N (constant sliding friction).
            </p>
            <p>
              • <strong>Angle of Repose:</strong> tan θ_r = μ_s (maximum incline angle before spontaneous sliding).
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready for Circular Motion — Dynamics?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Master the forces producing circular motion, level-road turning, and banked-road mechanics.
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
