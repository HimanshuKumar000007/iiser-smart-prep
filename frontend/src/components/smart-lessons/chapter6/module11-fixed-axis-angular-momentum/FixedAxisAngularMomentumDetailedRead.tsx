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
  Sparkles,
  Trophy
} from 'lucide-react';
import { AngularMomentumLabWidget } from './AngularMomentumLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
  allModulesCompleted?: boolean;
  onNavigateToNextChapter?: () => void;
}

export function FixedAxisAngularMomentumDetailedRead({
  isCompleted,
  onToggleComplete,
  allModulesCompleted,
  onNavigateToNextChapter
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: FIXED-AXIS ANGULAR MOMENTUM ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Fixed-Axis Angular Momentum
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Angular Momentum of a Rigid Body About a Fixed Axis
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          When an extended rigid body rotates about a fixed axis with angular velocity ω, the total angular momentum L is the sum of the angular momenta of its constituent particles:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="text-amber-300 font-bold">Scalar Component Along the Rotation Axis:</div>
          <p className="text-xs text-white/70 font-heading">
            For each particle i of mass m_i moving in a circle of perpendicular radius r_i with speed v_i = r_i · ω:
          </p>
          <div className="p-2.5 rounded bg-black/40 text-center text-cyan-200">
            l_zi = r_i · (m_i v_i) = r_i · (m_i · r_i · ω) = (m_i · r_i²) · ω
          </div>
          <p className="text-xs text-white/70 font-heading">
            Summing across the entire rigid body:
          </p>
          <div className="p-3 rounded-xl bg-black/60 border border-amber-500/30 text-center font-bold text-amber-300 text-sm sm:text-base">
            L_axis = (Σ m_i · r_i²) · ω = I · ω
          </div>
          <p className="text-xs text-white/70 font-heading">
            For symmetric bodies (or when rotating about a principal axis of inertia), the full vector angular momentum points directly along the rotation axis: L = I · ω.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: D_L/D_T = TORQUE ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Time Derivative of Angular Momentum
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Dynamic Relation: τ_ext = dL / dt = I · α
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Taking the time derivative of L = I · ω for a rigid body with constant moment of inertia I:
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 font-mono text-center text-xs sm:text-sm text-cyan-300">
          dL/dt = d(I · ω)/dt = I · (dω/dt) = I · α = τ_ext
        </div>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          This mirrors Newton's Second Law for linear momentum dP/dt = F_ext!
        </p>
      </section>

      {/* ── SECTION 03: CONSERVATION OF ANGULAR MOMENTUM ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Fundamental Conservation Law
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Law of Conservation of Angular Momentum
        </h2>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-transparent to-transparent border border-emerald-500/30 space-y-3 font-heading text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-emerald-300 font-bold font-mono">
            <Lightbulb className="w-4 h-4 text-emerald-400" />
            <span>Universal Angular Momentum Conservation</span>
          </div>
          <p className="text-white/90 leading-relaxed">
            When the net external torque acting about a fixed axis is zero, the total angular momentum of the system about that axis remains strictly constant in time:
          </p>
          <div className="p-3 rounded-xl bg-black/60 font-mono text-center text-sm sm:text-base font-bold text-emerald-300">
            If τ_ext = 0  ==&gt;  L = constant  ==&gt;  I₁ · ω₁ = I₂ · ω₂
          </div>
          <p className="text-white/80">
            This means that if a system alters its internal shape (changing its moment of inertia from I₁ to I₂), its angular velocity must automatically adjust in inverse proportion:
          </p>
          <div className="p-2.5 rounded bg-black/40 font-mono text-center text-amber-300">
            ω₂ / ω₁ = I₁ / I₂
          </div>
        </div>
      </section>

      {/* ── SECTION 04: THE ENERGY PARADOX ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • The Energy Trade-Off
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Kinetic Energy Paradox: Why Does K_rot Increase?
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Expressing rotational kinetic energy in terms of angular momentum:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="p-3 rounded-xl bg-black/50 text-center text-rose-300 font-bold">
            K_rot = (1/2) I · ω² = (1/2) I · (L / I)² = L² / (2 · I)
          </div>
          <p className="text-xs text-white/70 font-heading">
            Notice this critical relationship: since L is constant, rotational kinetic energy is <strong className="text-rose-300">inversely proportional</strong> to moment of inertia I!
          </p>
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 font-heading text-xs">
            <strong>Where does the extra kinetic energy come from?</strong> When a figure skater pulls their outstretched arms inward against the centrifugal inertia, their arm muscles exert an inward radial force through a displacement. This mechanical work done by human muscular effort directly converts into the surplus rotational kinetic energy!
          </div>
        </div>
      </section>

      {/* ── SECTION 05: COAXIAL DISC CLUTCH COUPLING ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Mechanical Inelastic Coupling
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Coaxial Rotating Disc Coupling (Automotive Clutch)
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Suppose Disc 1 (inertia I₁, spinning at ω₁) is gently brought into face-to-face contact with coaxial Disc 2 (inertia I₂, spinning at ω₂):
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-2 font-mono text-xs sm:text-sm text-white/90">
          <p className="font-heading text-xs text-white/70">
            Frictional torque between the faces is an internal torque. Hence, total angular momentum about the common axis is conserved:
          </p>
          <div className="p-2.5 rounded bg-black/50 text-center text-cyan-300 font-bold">
            I₁ ω₁ + I₂ ω₂ = (I₁ + I₂) · ω_common  ==&gt;  ω_common = (I₁ ω₁ + I₂ ω₂) / (I₁ + I₂)
          </div>
          <p className="font-heading text-xs text-white/70">
            Thermal energy dissipated as friction heat during the slipping phase:
          </p>
          <div className="p-2.5 rounded bg-black/50 text-center text-amber-300 font-bold">
            ΔK_loss = [ (I₁ · I₂) / (2 · (I₁ + I₂)) ] · (ω₁ - ω₂)²
          </div>
          <p className="text-[11px] text-white/60 font-heading">
            Notice this equation is mathematically identical to kinetic energy loss in a 1D completely inelastic collision: (1/2) [m₁ m₂ / (m₁ + m₂)] (u₁ - u₂)²!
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
        <AngularMomentumLabWidget />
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
                Exemplar 01 • Swimmer / Diver Tucking Body into a Ball
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A diver leaves the diving board with outstretched arms and body (moment of inertia I₁ = 18 kg·m²) rotating at 0.5 rev/s. When the diver tucks their arms and knees tightly into a ball, their moment of inertia reduces to I₂ = 3.6 kg·m². Find the new rotation rate in revolutions per second.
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
                  <strong>Step 1: Check Conservation Condition</strong>
                </p>
                <p>
                  In mid-air, the only external force is gravity, which acts through the diver's centre of mass. Therefore, gravitational torque about the centre of mass is zero: τ_cm = 0.
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  L_initial = L_final  ==&gt;  I₁ · f₁ = I₂ · f₂
                </div>
                <p>
                  <strong>Step 2: Solve for Final Spin Frequency</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  f₂ = (I₁ / I₂) · f₁ = (18 / 3.6) · 0.5 = 5.0 · 0.5 = 2.5 rev/s
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  The diver's spin speed increases fivefold, from 0.5 rev/s to 2.5 rev/s, allowing multiple somersaults before entering the pool!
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
                Exemplar 02 • Dropping a Stationary Disc onto a Spinning Turntable
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A horizontal disc of moment of inertia I₁ rotates freely about a vertical frictionless axis with angular velocity ω₀. A second stationary coaxial disc of moment of inertia I₂ is gently dropped onto the first. Find the common final angular velocity and the percentage loss of kinetic energy if I₂ = 3 I₁.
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
                  <strong>Step 1: Conservation of Angular Momentum</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  I₁ ω₀ + I₂ (0) = (I₁ + I₂) ω_f<br />
                  Given I₂ = 3 I₁:<br />
                  I₁ ω₀ = (I₁ + 3 I₁) ω_f = 4 I₁ ω_f  ==&gt;  ω_f = ω₀ / 4
                </div>
                <p>
                  <strong>Step 2: Compare Initial and Final Kinetic Energy</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  K_initial = (1/2) I₁ ω₀²<br />
                  K_final = (1/2) (I₁ + I₂) ω_f² = (1/2) (4 I₁) (ω₀ / 4)² = (1/2) (4 I₁) (ω₀² / 16) = (1/4) · [(1/2) I₁ ω₀²] = K_initial / 4
                </div>
                <p>
                  <strong>Step 3: Calculate Percentage Loss</strong>
                </p>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
                  Percentage Loss = [(K_i - K_f) / K_i] · 100% = [1 - 1/4] · 100% = 75%
                </div>
                <p className="text-[11px] text-white/60">
                  75% of the initial rotational kinetic energy is converted into heat and sound by friction as the discs slip against each other!
                </p>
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
              <strong>Trap 1:</strong> Assuming kinetic energy is conserved when angular momentum is conserved. They are completely different physical quantities! Kinetic energy often changes due to internal work or friction.
            </li>
            <li>
              <strong>Trap 2:</strong> Believing angular momentum is always parallel to angular velocity. For asymmetric objects rotating about arbitrary axes, L and ω do not point in the same direction!
            </li>
            <li>
              <strong>Trap 3:</strong> Forgetting that torque and angular momentum must be computed about the SAME axis or origin.
            </li>
          </ul>
        </div>
      </section>

      {/* ── FINAL CHAPTER COMPLETION CARD (EXACTLY ONE COMPLETION BUTTON) ──── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 text-center space-y-5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Trophy className="w-6 h-6" />
          </div>

          <div className="space-y-2 max-w-lg mx-auto">
            <h3 className="text-lg sm:text-xl font-extrabold text-white font-heading">
              {allModulesCompleted
                ? 'Congratulations! Chapter 06 Fully Mastered!'
                : "You've Reached the Final Lesson of Chapter 06"}
            </h3>
            <p className="text-xs sm:text-sm text-white/70 font-heading">
              {allModulesCompleted
                ? 'You have completed all 11 modules of System of Particles and Rotational Motion. Ready to conquer Gravitation?'
                : 'Mark this module complete. Complete all 11 modules to finalize your chapter mastery and unlock Chapter 7.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onToggleComplete}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-heading transition-all cursor-pointer flex items-center gap-2 ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Final Module Completed' : 'Mark Final Module Complete'}</span>
            </button>

            {allModulesCompleted && onNavigateToNextChapter && (
              <button
                onClick={onNavigateToNextChapter}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold font-heading transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Advance to Chapter 07: Gravitation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
