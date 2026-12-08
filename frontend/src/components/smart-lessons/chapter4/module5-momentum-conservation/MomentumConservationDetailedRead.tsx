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
import { MomentumConservationLabWidget } from './MomentumConservationLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function MomentumConservationDetailedRead({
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
      {/* ── SECTION 01: WHAT IS A PHYSICAL SYSTEM? ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • System Boundaries & Forces
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          What is a System? Internal vs External Forces
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In physics, a <strong className="text-amber-300">system</strong> is any collection of particles or bodies that we choose to analyze together within an imaginary closed boundary.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 text-xs font-heading">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/30 space-y-1.5">
            <span className="text-cyan-300 font-mono font-bold uppercase block">• Internal Forces (F_int)</span>
            <p className="text-white/70 leading-relaxed">
              Forces that particles belonging to the system exert on <em>each other</em> (e.g. mutual gravitational pull between two stars, tension in a connecting string, or contact impact forces during collision).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/30 space-y-1.5">
            <span className="text-amber-300 font-mono font-bold uppercase block">• External Forces (F_ext)</span>
            <p className="text-white/70 leading-relaxed">
              Forces exerted on the system's particles by entities located <em>outside</em> the boundary (e.g. Earth's gravity on a thrown ball, or friction from an external floor).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: TOTAL LINEAR MOMENTUM ─────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • System Momentum
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Total Linear Momentum of a Many-Particle System
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          For a system composed of N particles of masses m1, m2, ..., mN and instantaneous velocities v1, v2, ..., vN, the total momentum vector is the vector sum:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-center font-mono text-cyan-300 text-sm sm:text-base font-bold">
          P_total = p₁ + p₂ + ... + p_N = Σ (m_i · v_i) = M_total · v_cm
        </div>
        <p className="text-xs text-white/70 leading-relaxed font-heading text-center">
          Where M_total is the total mass and v_cm is the instantaneous velocity of the center of mass.
        </p>
      </section>

      {/* ── SECTION 03: THE CONSERVATION PRINCIPLE ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Master Conservation Law
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Law of Conservation of Linear Momentum
        </h2>

        {/* Master Law Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3 font-heading">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>The Conservation Condition</span>
          </div>
          <p className="text-sm text-white/95 leading-relaxed italic">
            "When the net external force acting on a system of particles is zero, the total linear momentum of the system remains strictly constant in time."
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-xs font-mono">
            <div className="text-amber-300 font-bold text-base sm:text-lg text-center">
              ΣF_ext = 0 ⟹ dP_total / dt = 0 ⟹ P_initial = P_final
            </div>
            <p className="text-white/70 text-[11.5px] pt-1">
              For a 2-body interaction (e.g. collision or explosion):
            </p>
            <div className="text-emerald-400 font-bold text-sm sm:text-base text-center">
              m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂
            </div>
          </div>
        </div>

        {/* Axis-specific conservation callout */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 text-xs font-heading space-y-1">
          <span className="text-cyan-300 font-mono font-bold block">Important Extension: Directional Conservation</span>
          <p className="text-white/70 leading-relaxed">
            Even if net external force is nonzero in 3D space, momentum is <strong>still strictly conserved along any specific axis</strong> where the external force component vanishes! For example, in projectile explosion during flight, vertical momentum changes due to gravity (ΣF_y = -Mg), but horizontal momentum is conserved if air drag is zero (ΣF_x = 0)!
          </p>
        </div>
      </section>

      {/* ── SECTION 04: DERIVATION FROM NEWTON'S THIRD LAW ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Mathematical Derivation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Deriving Momentum Conservation from Newton's Laws
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Consider an isolated two-particle system containing masses m1 and m2 with no external forces. During their interaction:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2.5 text-xs font-heading">
          <p className="text-white/80">
            By Newton's Second Law applied to each particle individually:
          </p>
          <div className="p-2.5 rounded-lg bg-[#040611] font-mono text-center text-cyan-300 space-y-1">
            <div>dp₁/dt = F_21 (Force exerted on 1 by 2)</div>
            <div>dp₂/dt = F_12 (Force exerted on 2 by 1)</div>
          </div>
          <p className="text-white/80 pt-1">
            Now differentiate the total system momentum <span className="font-mono text-amber-300">P = p₁ + p₂</span>:
          </p>
          <div className="p-2.5 rounded-lg bg-[#040611] font-mono text-center text-emerald-400 font-bold">
            dP/dt = dp₁/dt + dp₂/dt = F_21 + F_12
          </div>
          <p className="text-white/80 pt-1">
            By Newton's Third Law, internal forces are equal and opposite: <span className="font-mono text-amber-300">F_21 = -F_12 ⟹ F_21 + F_12 = 0</span>.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-amber-300 font-bold text-sm">
            dP/dt = 0 ⟹ P = constant (Q.E.D.)
          </div>
        </div>
      </section>

      {/* ── SECTION 05: RECOIL AND EXPLOSIONS ─────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Recoil Dynamics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Recoil of Guns & Explosive Disintegrations
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          When a rifle of mass M fires a bullet of mass m, both are initially at rest (<span className="font-mono text-cyan-300">P_initial = 0</span>). Because the explosion of gunpowder is an internal force, total momentum remains zero after firing:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 font-mono text-center text-xs sm:text-sm">
          <div className="text-amber-300 font-bold">
            0 = M · v_recoil + m · v_bullet ⟹ v_recoil = - (m / M) · v_bullet
          </div>
          <p className="text-white/60 font-heading text-xs pt-1">
            The negative sign proves the rifle recoils backward. Because M &gt;&gt; m, the recoil velocity is small, but the momentum magnitudes are strictly identical!
          </p>
        </div>
      </section>

      {/* ── SECTION 06: ELASTIC VS INELASTIC COLLISIONS ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Collision Regimes
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Elastic vs Inelastic Collisions: Crucial Energy Distinction
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1 text-xs font-heading">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/30 space-y-2">
            <span className="text-emerald-300 font-mono font-bold uppercase block">
              1. Perfectly Elastic Collision (e = 1)
            </span>
            <ul className="space-y-1 text-white/70">
              <li>• Total linear momentum is <strong>conserved</strong>.</li>
              <li>• Total kinetic energy is <strong>conserved</strong> (zero permanent deformation or heat).</li>
              <li>• Relative speed of separation equals relative speed of approach: |v1 - v2| = |u1 - u2|.</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-rose-500/30 space-y-2">
            <span className="text-rose-300 font-mono font-bold uppercase block">
              2. Inelastic Collision (0 ≤ e &lt; 1)
            </span>
            <ul className="space-y-1 text-white/70">
              <li>• Total linear momentum is <strong>STILL CONSERVED</strong> for the isolated system.</li>
              <li>• Kinetic energy is <strong>not conserved</strong> in typical macroscopic collisions (converted into internal deformation, thermal energy, and sound). In rare superelastic collisions, stored internal potential or chemical energy is released, increasing final kinetic energy (e &gt; 1).</li>
              <li>• In a 1D completely inelastic collision (e = 0), the bodies achieve identical velocity along the line of impact (v₁ = v₂ = V), yielding maximum kinetic energy reduction consistent with momentum conservation.</li>
            </ul>
          </div>
        </div>

        <MomentumConservationLabWidget />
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
                  Example 5.1 • Rifle Recoil & Kinetic Energy Distribution
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Why the Bullet is Lethal but the Recoil is Not
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A hunting rifle of mass M = 4.0 kg fires a bullet of mass m = 0.020 kg with a muzzle velocity of v_b = 600 m/s. (a) Find the recoil velocity of the rifle. (b) Calculate the final translational kinetic energy of the bullet and the rifle. (c) What fraction of the final translational kinetic energy is carried by the bullet?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Recoil Velocity via Momentum Conservation</span>
                  <p>Initial momentum is zero: 0 = M · v_r + m · v_b</p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    v_r = - (m / M) · v_b = - (0.020 kg / 4.0 kg) × 600 m/s = - 3.00 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Kinetic Energy Calculations</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400">
                    K_bullet = 0.5 × 0.020 kg × (600 m/s)² = 0.5 × 0.020 × 360,000 = 3600 J<br />
                    K_rifle = 0.5 × 4.0 kg × (-3.0 m/s)² = 0.5 × 4.0 × 9.0 = 18.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Fraction of Final Translational Kinetic Energy</span>
                  <p>
                    Total final translational kinetic energy: <span className="font-mono text-emerald-300">K_total = 3600 J + 18.0 J = 3618 J</span>.<br />
                    Bullet's fraction of final translational kinetic energy:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-amber-300 font-bold">
                    Fraction = K_bullet / K_total = 3600 / 3618 ≈ 99.50%
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Physical Insight: Because K = p²/(2m) and both rifle and bullet carry equal and opposite momentum magnitudes (|p| = 12.0 kg·m/s), translational kinetic energy is strictly inversely proportional to mass: K_bullet / K_rifle = M_rifle / m_bullet = 4.0 / 0.020 = 200. Thus, ~99.5% of the final kinetic energy belongs to the light bullet. Crucially, this does NOT mean 99.5% of the gunpowder's total chemical energy went into the bullet—substantial chemical energy is transferred to hot expanding exhaust gases, thermal energy, sound, barrel vibration, and flash.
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
                  Example 5.2 • Completely Inelastic Collision
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Common Velocity and Kinetic Energy Loss During Crash
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A car of mass m1 = 1200 kg cruising at u1 = 20.0 m/s rear-ends a stationary car of mass m2 = 800 kg (u2 = 0 m/s). The bumpers lock, and they slide together as a single unit (e = 0). (a) Determine their common post-collision speed V. (b) Calculate the loss of kinetic energy during the crash.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Common Speed via Momentum Conservation</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    (m1 + m2) · V = m1 · u1 + m2 · u2<br />
                    (1200 + 800) · V = 1200 × 20.0 + 0 ⟹ 2000 · V = 24,000 ⟹ V = 12.0 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Kinetic Energy Comparison</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-rose-400">
                    K_initial = 0.5 × 1200 × (20.0)² = 240,000 J = 240.0 kJ<br />
                    K_final = 0.5 × 2000 × (12.0)² = 144,000 J = 144.0 kJ<br />
                    ΔK = K_final - K_initial = 144.0 - 240.0 = -96.0 kJ
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Common speed is 12.0 m/s. 96 kJ of mechanical energy (40%) was permanently dissipated as structural metal crushing, acoustic sound, and heat.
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
                  Example 5.3 • Explosive Fragmentation at Highest Point
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Trajectory and Velocity of Projectile Fragments
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> An artillery shell of mass M is launched and reaches the highest point of its trajectory with horizontal velocity v0 = 80.0 m/s î. At the peak, an internal explosion breaks the shell into two equal pieces of mass M/2 each. Immediately after the explosion, piece 1 comes to a dead stop horizontally (v1x = 0). What is the velocity of piece 2 immediately after the explosion?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Apply Horizontal Momentum Conservation</span>
                  <p>
                    Because gravity acts vertically, the horizontal external force is zero (ΣF_ext,x = 0). Horizontal momentum is strictly conserved across the explosion!
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    P_initial,x = M · v0 = M × 80.0
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Solve for Piece 2 Velocity</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    P_final,x = (M/2) · v1x + (M/2) · v2x = 0 + (M/2) · v2x<br />
                    M × 80.0 = (M/2) · v2x ⟹ v2x = 2 × 80.0 = 160.0 m/s î
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Piece 2 surges forward with double the original horizontal velocity: 160 m/s! Piece 1 drops vertically downward.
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
              Section 08 • Common Pitfalls in Momentum Conservation
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Kinetic energy is conserved in all collisions."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Kinetic energy is conserved ONLY in ideal elastic collisions (e = 1). In real macroscopic collisions, kinetic energy is always partially lost to heat, sound, and structural crumpling.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Momentum is always conserved for any subsystem."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Momentum is conserved ONLY if the net external force on the chosen system is zero. If you choose only one colliding car as your system, its momentum definitely changes!
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 05 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Conservation Condition:</strong> Total momentum is conserved for an isolated system (ΣF_ext = 0), or over an interaction interval in which the net external impulse is negligible (∫ F_ext dt ≈ 0).
            </p>
            <p>
              • <strong>Internal Forces:</strong> Pairwise cancellation F_ij = -F_ji guarantees that internal forces cannot alter total system momentum.
            </p>
            <p>
              • <strong>Collisions:</strong> System momentum is conserved across all collisions. Kinetic energy is conserved only in perfectly elastic collisions (e = 1); inelastic collisions convert kinetic energy into deformation and heat, while rare superelastic collisions release stored internal energy.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready for Equilibrium of a Particle?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Learn concurrent force balancing, Lami's Theorem, and the rigorous 7-step FBD methodology.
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
