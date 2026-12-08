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
  Zap
} from 'lucide-react';
import { RotationalDynamicsLabWidget } from './RotationalDynamicsLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function RotationalDynamicsDetailedRead({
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
      {/* ── SECTION 01: FUNDAMENTAL DYNAMICS EQUATION ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Newton's Second Law for Rotation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Fundamental Law: τ_axis = I · α
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Just as F = m · a governs linear translation, <strong>τ = I · α</strong> is the core equation governing the rotation of a rigid body about a fixed axis.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3 font-heading text-xs sm:text-sm text-white/80">
          <strong className="text-amber-300 font-mono text-sm">Rigorous First-Principles Derivation:</strong>
          <p>
            Consider a rigid body rotating about a fixed axis with angular acceleration α. An arbitrary constituent particle i of mass m_i at perpendicular distance r_i executes a circle of radius r_i:
          </p>
          <div className="p-3 rounded-xl bg-black/50 border border-white/10 font-mono text-white/90 space-y-1">
            <div>Tangential acceleration: a_ti = r_i · α</div>
            <div>Tangential force on particle i: F_ti = m_i · a_ti = m_i · r_i · α</div>
            <div>Torque on particle i about the axis: τ_i = r_i · F_ti = r_i · (m_i · r_i · α) = (m_i · r_i²) · α</div>
          </div>
          <p>
            Summing the torques over all particles in the rigid body:
          </p>
          <div className="p-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/30 font-mono text-center text-sm sm:text-base font-bold text-amber-300">
            τ_total = Σ τ_i = (Σ m_i · r_i²) · α = I · α
          </div>
          <p className="text-[11px] text-white/60">
            Internal torques cancel in pairs, leaving only the net external torque about the fixed axis: τ_ext = I · α!
          </p>
        </div>
      </section>

      {/* ── SECTION 02: ROTATIONAL KINETIC ENERGY ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Kinetic Energy of Rotation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Rotational Kinetic Energy: K_rot = (1/2) I · ω²
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          A rotating rigid body possesses kinetic energy because every one of its constituent particles is moving:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3 font-mono text-xs sm:text-sm text-white/90">
          <div className="p-2.5 rounded bg-black/40 text-center space-y-1">
            <div>K_total = Σ (1/2) m_i · v_i² = Σ (1/2) m_i · (r_i · ω)²</div>
            <div>K_total = (1/2) · (Σ m_i · r_i²) · ω²</div>
          </div>
          <div className="p-3 rounded-xl bg-black/60 border border-cyan-500/30 text-center font-bold text-cyan-300 text-sm sm:text-base">
            K_rot = (1/2) I · ω²
          </div>
          <p className="text-xs text-white/70 font-heading">
            This exactly mirrors the linear translational kinetic energy K_trans = (1/2) m · v², with mass m replaced by moment of inertia I and linear speed v replaced by angular speed ω.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: WORK DONE BY A TORQUE ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Work Done by Torque
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Work: W = ∫ τ dθ
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          When a torque τ rotates a body through an infinitesimal angular displacement dθ:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 font-mono text-center text-xs sm:text-sm text-white/90 space-y-1">
          <div>dW = F_t · ds = F_t · (r dθ) = (r F_t) · dθ = τ · dθ</div>
          <div className="text-emerald-300 font-bold text-sm pt-1">
            W = ∫[θ₁ to θ₂] τ dθ
          </div>
        </div>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          If the torque is constant, work is simply: W = τ · Δθ (where Δθ must strictly be measured in radians!).
        </p>
      </section>

      {/* ── SECTION 04: WORK-ENERGY THEOREM & POWER ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Work-Energy Theorem & Power
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Rotational Work-Energy Theorem & Rotational Power
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-heading text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="text-amber-300 font-bold font-mono">Rotational Work-Energy Theorem</span>
            <p className="text-white/70">
              The net work done by all external torques equals the change in rotational kinetic energy of the body:
            </p>
            <div className="p-2.5 rounded bg-black/60 font-mono text-center text-amber-300 font-bold">
              W_net = ΔK_rot = (1/2) I ω_f² - (1/2) I ω_i²
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="text-cyan-300 font-bold font-mono">Rotational Power</span>
            <p className="text-white/70">
              The instantaneous rate of doing work by a torque is given by:
            </p>
            <div className="p-2.5 rounded bg-black/60 font-mono text-center text-cyan-300 font-bold">
              P = dW/dt = τ · (dθ/dt) = τ · ω
            </div>
            <p className="text-[11px] text-white/50">
              Analogous to linear power P = F · v.
            </p>
          </div>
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
        <RotationalDynamicsLabWidget />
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
                Exemplar 01 • Massive Pulley with Suspended Unwinding Mass
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A cord is wrapped around the rim of a uniform solid cylinder of mass M and radius R, free to rotate about its horizontal fixed axis. A block of mass m is tied to the free end and released from rest. Find the linear downward acceleration a of the block and the tension T in the cord.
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
                  <strong>Step 1: Free-Body Diagram for Mass m</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  m g - T = m a   --- (Equation 1)
                </div>
                <p>
                  <strong>Step 2: Rotational Dynamics for Pulley</strong>
                </p>
                <p>
                  The cord tension exerts torque about the central axis: τ = T · R.<br />
                  For a solid cylinder: I = (1/2) M R².<br />
                  Non-slip condition relates linear and angular acceleration: α = a / R.
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  τ = I · α<br />
                  T · R = [(1/2) M R²] · (a / R)<br />
                  T = (1/2) M · a   --- (Equation 2)
                </div>
                <p>
                  <strong>Step 3: Solve Simultaneously for a and T</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-amber-300">
                  Substitute Eq. 2 into Eq. 1:<br />
                  m g - (1/2) M a = m a<br />
                  m g = a [m + M/2]<br />
                  a = (m · g) / (m + M/2) = g / [1 + M / (2m)]
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  Cord tension: T = (1/2) M a = [M m / (2m + M)] · g.<br />
                  Notice if M = 0 (massless pulley), a = g and T = 0.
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
                Exemplar 02 • Pivoted Rod Released from Horizontal Position
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                A uniform thin rod of mass M and length L is pivoted smoothly at one end. It is held horizontally and released from rest. Find the angular velocity of the rod and the linear speed of its free tip when it swings through the vertical position.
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
                  <strong>Step 1: Conservation of Mechanical Energy</strong>
                </p>
                <p>
                  When the rod drops from horizontal to vertical, its centre of mass (located at L/2 from the pivot) descends by a vertical height h = L/2.
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  Loss in Gravitational PE = M · g · (L / 2)
                </div>
                <p>
                  <strong>Step 2: Rotational Kinetic Energy About the End Pivot</strong>
                </p>
                <p>
                  For a rod pivoted at one end: I_end = (1/3) M L².
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  Gain in KE_rot = (1/2) I_end · ω² = (1/2) · [(1/3) M L²] · ω² = (1/6) M L² ω²<br />
                  Equating PE lost to KE gained:<br />
                  M g (L / 2) = (1/6) M L² ω²<br />
                  g / 2 = (1/6) L ω²<br />
                  ω² = 3g / L  ==&gt;  ω = √(3g / L)
                </div>
                <p>
                  <strong>Step 3: Linear Speed of the Free Tip</strong>
                </p>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 font-mono text-emerald-300">
                  v_tip = ω · L = √(3g / L) · L = √(3g L)
                </div>
                <p className="text-[11px] text-white/60">
                  Notice that √(3gL) is greater than √(2gL) (the speed of a free-falling particle dropped through height L)! The internal shear forces in the rigid rod do work transferring energy from the inner segments to whip the tip faster than free fall!
                </p>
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
              <strong>Trap 1:</strong> Assuming tension is the same on both sides of a massive pulley. In a real massive pulley, T₁ ≠ T₂ because the net torque (T₁ - T₂)R = I α is required to accelerate the pulley!
            </li>
            <li>
              <strong>Trap 2:</strong> Forgetting to use radians when calculating work W = τ Δθ. Degrees will yield answers wrong by a factor of 57.3!
            </li>
            <li>
              <strong>Trap 3:</strong> Using I_cm when an object rotates about an end pivot. For a pivoted rod, you must use I_end = (1/3) M L², NOT (1/12) M L²!
            </li>
          </ul>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to master Angular Momentum in Rotation?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to the final module: Angular Momentum About a Fixed Axis.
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
