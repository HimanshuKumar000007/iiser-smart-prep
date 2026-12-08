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
  Gauge
} from 'lucide-react';
import { RotationalKinematicsLabWidget } from './RotationalKinematicsLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function RotationalKinematicsDetailedRead({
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
      {/* ── SECTION 01: LINEAR VS ROTATIONAL ANALOGY ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • The Kinematic Analogy
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Translational vs Rotational Kinematic Analogy
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          One of the most beautiful structural symmetries in physics is the perfect one-to-one mathematical isomorphism between 1D linear kinematics and fixed-axis rotational kinematics.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080C1F]">
          <table className="w-full text-left text-xs sm:text-sm font-heading">
            <thead className="bg-white/5 border-b border-white/10 text-white/50 font-mono uppercase text-[11px]">
              <tr>
                <th className="p-3">Linear Motion (1D)</th>
                <th className="p-3">Rotational Motion (Fixed Axis)</th>
                <th className="p-3">Connecting Bridge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 font-mono text-xs">
              <tr className="hover:bg-white/5">
                <td className="p-3">Displacement: s (or x)</td>
                <td className="p-3 text-amber-300 font-bold">Angular Displacement: θ (rad)</td>
                <td className="p-3 text-cyan-300">s = r · θ</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3">Velocity: v = ds/dt</td>
                <td className="p-3 text-amber-300 font-bold">Angular Velocity: ω = dθ/dt (rad/s)</td>
                <td className="p-3 text-cyan-300">v_t = r · ω</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3">Acceleration: a = dv/dt</td>
                <td className="p-3 text-amber-300 font-bold">Angular Accel: α = dω/dt (rad/s²)</td>
                <td className="p-3 text-cyan-300">a_t = r · α</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3">Inertial Mass: m</td>
                <td className="p-3 text-amber-300 font-bold">Moment of Inertia: I</td>
                <td className="p-3 text-cyan-300">I = ∫ r² dm</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3">Force: F = m a</td>
                <td className="p-3 text-amber-300 font-bold">Torque: τ = I α</td>
                <td className="p-3 text-cyan-300">τ = r · F_⊥</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 02: THE KINEMATIC EQUATIONS ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Equations of Motion
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Equations for Constant Angular Acceleration (α = constant)
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          When the angular acceleration α is constant in time, integration yields four foundational kinematic formulas:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-black/40 border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold">1. First Kinematic Equation:</span>
            <div className="p-2.5 rounded bg-black/60 text-center text-amber-300 text-sm font-bold">
              ω = ω₀ + α · t
            </div>
            <p className="text-[11px] text-white/60 font-heading">Analogous to v = u + a t</p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold">2. Second Kinematic Equation (Angular Displacement):</span>
            <div className="p-2.5 rounded bg-black/60 text-center text-cyan-300 text-sm font-bold">
              Δθ = ω₀ · t + (1/2) α · t²
            </div>
            <p className="text-[11px] text-white/60 font-heading">Δθ = angular displacement from initial position θ₀. Full position: θ = θ₀ + ω₀t + ½αt². Analogous to s = u t + (1/2) a t²</p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-1">
            <span className="text-emerald-400 font-bold">3. Third Kinematic Equation (Time-Independent):</span>
            <div className="p-2.5 rounded bg-black/60 text-center text-emerald-300 text-sm font-bold">
              ω² = ω₀² + 2 α · Δθ
            </div>
            <p className="text-[11px] text-white/60 font-heading">Δθ is the angular displacement (not absolute angular position). Analogous to v² = u² + 2 a s</p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-purple-500/20 space-y-1">
            <span className="text-purple-400 font-bold">4. Angular Displacement in n-th Second:</span>
            <div className="p-2.5 rounded bg-black/60 text-center text-purple-300 text-sm font-bold">
              Δθ_n = ω₀(1 s) + (α / 2)(2n − 1)(1 s)²
            </div>
            <p className="text-[11px] text-white/60 font-heading">Unit factors (1 s) are required for dimensional consistency — the result is in radians. Analogous to s_n = u(1 s) + (a/2)(2n − 1)(1 s)²</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: CALCULUS DERIVATIONS ─────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Calculus Proofs
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Calculus Derivation of the Master Formulas
        </h2>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading text-xs sm:text-sm text-white/80">
          <div>
            <strong className="text-amber-300 font-mono">Proof of Equation 1:</strong>
            <p className="text-white/70 mt-1">
              By definition, α = dω/dt. Multiplying by dt and integrating both sides from t = 0 (where ω = ω₀) to time t (where angular velocity is ω):
            </p>
            <div className="p-2.5 rounded bg-black/50 font-mono text-cyan-200 mt-1">
              ∫[ω₀ to ω] dω = ∫[0 to t] α dt  ==&gt;  [ω - ω₀] = α [t - 0]  ==&gt;  ω = ω₀ + α t
            </div>
          </div>

          <div className="pt-2">
            <strong className="text-amber-300 font-mono">Proof of Equation 3 (Time-Independent):</strong>
            <p className="text-white/70 mt-1">
              Using the chain rule: α = dω/dt = (dω/dθ) · (dθ/dt) = ω (dω/dθ).
            </p>
            <div className="p-2.5 rounded bg-black/50 font-mono text-cyan-200 mt-1">
              ω dω = α dθ  ==&gt;  ∫[ω₀ to ω] ω dω = α ∫[0 to θ] dθ  ==&gt;  (ω² - ω₀²)/2 = α θ  ==&gt;  ω² = ω₀² + 2 α θ
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: UNIT CONVERSIONS ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Unit Conversion Mastery
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Converting RPM and Revolutions to SI Units
        </h2>
        <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent border border-cyan-500/20 space-y-2 font-mono text-xs sm:text-sm text-white/90">
          <p>• <strong>1 complete revolution:</strong> 1 rev = 2π radians ≈ 6.283 rad.</p>
          <p>• <strong>Frequency N in RPM (Revolutions Per Minute):</strong></p>
          <div className="p-2.5 rounded bg-black/50 text-center text-cyan-300 font-bold">
            ω = (2π · N) / 60 = (π · N) / 30 rad/s
          </div>
          <p className="text-[11px] text-white/60 font-heading">
            Example: 120 RPM = (2π · 120) / 60 = 4π rad/s ≈ 12.57 rad/s.
          </p>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATOR ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Simulation
          </span>
        </div>
        <RotationalKinematicsLabWidget />
      </section>

      {/* ── SECTION 06: WORKED EXAMPLES (ACCORDIONS) ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Fully Solved IISER IAT Exemplars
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
                Exemplar 01 • Flywheel Braking & Revolutions Before Coming to Rest
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A motor flywheel rotates at 600 RPM. When the power is switched off, it comes to rest in 20 seconds under constant frictional retarding torque. Find: (a) the angular retardation α, and (b) the number of revolutions made before stopping.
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
                  <strong>Step 1: Convert Initial RPM to rad/s</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-amber-300">
                  ω₀ = (2π · 600) / 60 = 20π rad/s ≈ 62.83 rad/s<br />
                  Final angular velocity: ω = 0; Time t = 20 s.
                </div>
                <p>
                  <strong>Step 2: Calculate Angular Retardation</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  ω = ω₀ + α · t<br />
                  0 = 20π + α · (20)<br />
                  α = -20π / 20 = -π rad/s² ≈ -3.14 rad/s²
                </div>
                <p>
                  <strong>Step 3: Total Angle Swept and Revolutions</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  θ = ((ω₀ + ω) / 2) · t = ((20π + 0) / 2) · 20 = 10π · 20 = 200π radians<br />
                  Number of revolutions: N_rev = θ / (2π) = 200π / 2π = 100 revolutions!
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  Answers: (a) Retardation is π rad/s²; (b) The wheel completes exactly 100 revolutions before coming to rest.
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
                Exemplar 02 • Variable Angular Acceleration Integration
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A body rotates about a fixed axis with time-dependent angular acceleration α(t) = 6t - 4 rad/s². If at t = 0, the body was at rest (ω₀ = 0, θ₀ = 0), find its angular velocity and angular position at t = 3 seconds.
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
                  <strong>Step 1: Integrate α(t) to find ω(t)</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  dω/dt = 6t - 4<br />
                  ω(t) = ∫ (6t - 4) dt = 3t² - 4t + C₁<br />
                  Since ω(0) = 0: C₁ = 0<br />
                  ω(t) = 3t² - 4t<br />
                  At t = 3 s: ω(3) = 3(3)² - 4(3) = 27 - 12 = 15 rad/s
                </div>
                <p>
                  <strong>Step 2: Integrate ω(t) to find θ(t)</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  dθ/dt = 3t² - 4t<br />
                  θ(t) = ∫ (3t² - 4t) dt = t³ - 2t² + C₂<br />
                  Since θ(0) = 0: C₂ = 0<br />
                  θ(t) = t³ - 2t²<br />
                  At t = 3 s: θ(3) = 3³ - 2(3)² = 27 - 18 = 9 radians
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  At t = 3 seconds: Angular velocity = 15 rad/s, and angular position = 9 radians (approx 1.43 revolutions).
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 07: COMMON TRAPS & SUMMARY ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Exam Traps & Key Takeaways
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold font-mono text-xs sm:text-sm">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Common Conceptual Pitfalls</span>
          </div>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-white/80 font-heading">
            <li>
              <strong>Trap 1:</strong> Using constant-acceleration equations when α is variable! If α depends on time t or angle θ, you must integrate using calculus!
            </li>
            <li>
              <strong>Trap 2:</strong> Forgetting to convert RPM to rad/s before plugging into kinematic equations. Standard kinematic equations strictly require radians!
            </li>
            <li>
              <strong>Trap 3:</strong> Confusing total revolutions with radians. Total revolutions = θ / (2π).
            </li>
          </ul>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to explore Rotational Dynamics?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to Rotational Dynamics About a Fixed Axis.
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
