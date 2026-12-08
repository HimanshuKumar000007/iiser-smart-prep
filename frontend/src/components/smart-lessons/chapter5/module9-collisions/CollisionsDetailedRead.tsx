import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  ShieldCheck,
  Scale,
  Zap,
  Award
} from 'lucide-react';
import { CollisionsLabWidget } from './CollisionsLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
  allModulesCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function CollisionsDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept,
  allModulesCompleted,
  onNavigate
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: PHYSICAL MEANING OF COLLISIONS ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Impulsive Contact: The Physics of Collisions
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          A cricket bat striking a 140 km/h leather ball, two ivory billiard balls clicking together on green baize, a meteorite slamming into the lunar surface, or two subatomic alpha particles scattering off a gold nucleus—all are physical examples of <strong className="text-amber-300">Collisions</strong>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In physics, a collision does not require physical macroscopic contact (e.g. electrostatic repulsion deflects an alpha particle before it ever touches a nucleus). What defines a collision is a <strong>brief, intense mutual interaction</strong> during which the internal impulsive forces exerted between the colliding bodies are vastly larger than any external forces (such as gravity or friction) acting on the system.
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>The Universal Collision Axiom</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            Because the duration of collision Δt is extremely short (often a few milliseconds) and internal contact forces are enormous, <strong>TOTAL LINEAR MOMENTUM IS STRICTLY CONSERVED in ALL collisions for an isolated system</strong>:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-xs font-mono text-center text-emerald-300 font-bold">
            P_sys(initial) ≡ P_sys(final) &nbsp; ⟹ &nbsp; m₁ u₁ + m₂ u₂ = m₁ v₁ + m₂ v₂
          </div>
        </div>
      </section>

      {/* ── SECTION 02: CLASSIFICATION OF COLLISIONS ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Classification & Coefficient of Restitution
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Elastic, Inelastic, and the Restitution Coefficient (e)
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          While momentum is ALWAYS conserved, <strong>kinetic energy may or may not be conserved</strong>. Collisions are classified by the behavior of mechanical kinetic energy and quantified by Newton's coefficient of restitution e:
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-amber-500/30 text-center space-y-2">
          <span className="text-xs font-mono text-amber-300 font-bold uppercase">
            Newton's Experimental Law of Restitution (Along Line of Impact / Normal)
          </span>
          <div className="font-mono text-base sm:text-lg font-bold text-white">
            e = (Relative Separation Speed along Normal) / (Relative Approach Speed along Normal) = (v₂⊥ - v₁⊥) / (u₁⊥ - u₂⊥)
          </div>
          <p className="text-xs text-white/70 font-heading leading-relaxed">
            In 1D collisions, velocities are strictly normal, so e = 0 implies the bodies coalesce into a single combined mass (v₁ = v₂ = V). In 2D oblique collisions, e = 0 means relative separation speed <em>along the normal</em> is zero (v₁⊥ = v₂⊥), though tangential velocities may slip past each other unless friction is significant.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          {/* Elastic */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              1. Perfectly Elastic (e = 1.0)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Kinetic Energy Conserved</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Total mechanical kinetic energy after collision equals initial kinetic energy (ΔK = 0). No mechanical energy is converted to heat or deformation.
            </p>
            <div className="p-2 rounded bg-black/40 text-[10.5px] font-mono text-emerald-200">
              Examples: Collisions between subatomic particles, gas molecules, idealized hard steel/glass spheres.
            </div>
          </div>

          {/* Inelastic */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              2. Inelastic (0 &lt; e &lt; 1)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Partial Kinetic Energy Loss</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Momentum is conserved, but kinetic energy decreases (K_f &lt; K_i). Part of kinetic energy is degraded into permanent deformation, heat, and sound.
            </p>
            <div className="p-2 rounded bg-black/40 text-[10.5px] font-mono text-amber-200">
              Examples: Almost all everyday macroscopic collisions (tennis ball bouncing on court, car bumper impacts).
            </div>
          </div>

          {/* Completely Inelastic */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-rose-500/15 text-rose-300 border border-rose-500/30">
              3. Completely Inelastic (e = 0)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Bodies Stick Together</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Colliding bodies coalesce and move with a single common velocity V. The maximum possible kinetic energy allowed by momentum conservation is lost.
            </p>
            <div className="p-2 rounded bg-black/40 text-[10.5px] font-mono text-rose-200">
              Examples: Bullet embedding into a wooden block, clay lump sticking to wall, railcars latching together.
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: 1D ELASTIC COLLISION FORMULAS ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • 1D Elastic Collisions & Special Cases
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Explicit Velocity Solutions & The Relative Speed Theorem
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          For a 1-dimensional head-on elastic collision (e = 1), combining linear momentum conservation and kinetic energy conservation yields the definitive formula for the final velocities:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 font-mono text-xs">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/30 space-y-1.5 text-center">
            <span className="text-cyan-300 font-bold block">Final Velocity of Body 1 (v₁)</span>
            <div className="p-2.5 rounded-lg bg-black/40 text-cyan-300 font-bold text-sm">
              v₁ = [ (m₁ - m₂) / (m₁ + m₂) ] u₁ + [ 2m₂ / (m₁ + m₂) ] u₂
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-purple-500/30 space-y-1.5 text-center">
            <span className="text-purple-300 font-bold block">Final Velocity of Body 2 (v₂)</span>
            <div className="p-2.5 rounded-lg bg-black/40 text-purple-300 font-bold text-sm">
              v₂ = [ 2m₁ / (m₁ + m₂) ] u₁ + [ (m₂ - m₁) / (m₁ + m₂) ] u₂
            </div>
          </div>
        </div>

        {/* High-Yield Special Cases */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
          <span className="text-xs font-mono font-bold uppercase text-amber-300">Three Vital Special Cases Tested in IISER IAT</span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-cyan-300 font-bold block font-mono">Case 1: Equal Masses (m₁ = m₂)</span>
              <p className="text-white/80 font-heading">Velocities completely swap! <strong>v₁ = u₂</strong> and <strong>v₂ = u₁</strong>. If target is stationary (u₂ = 0), incoming body stops dead (v₁ = 0) and target shoots forward with original speed (v₂ = u₁).</p>
            </div>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-purple-300 font-bold block font-mono">Case 2: Massive Target at Rest (m₂ ≫ m₁, u₂ = 0)</span>
              <p className="text-white/80 font-heading">Light projectile rebounds with inverted speed: <strong>v₁ ≈ -u₁</strong>, while massive target barely budges: <strong>v₂ ≈ 0</strong> (e.g. tennis ball against a brick wall).</p>
            </div>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-amber-300 font-bold block font-mono">Case 3: Heavy Projectile vs Light Target (m₁ ≫ m₂, u₂ = 0)</span>
              <p className="text-white/80 font-heading">Heavy body continues virtually unaffected: <strong>v₁ ≈ u₁</strong>, while light target gets catapulted forward at DOUBLE speed: <strong>v₂ ≈ 2 u₁</strong>!</p>
            </div>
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
          Dynamic 1D Collision Laboratory
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Set mass and velocity for both carts. Adjust the restitution slider e from 0 (perfectly inelastic) to 1.0 (perfectly elastic). Trigger the collision and observe live momentum conservation and kinetic energy degradation.
        </p>

        <CollisionsLabWidget />
      </section>

      {/* ── SECTION 05: COMPLETELY INELASTIC FORMULAS ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Completely Inelastic Collisions & Energy Loss
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Common Velocity V and Kinetic Energy Loss Formula
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          When two bodies stick together upon collision (e = 0), they move as a single combined mass (m₁ + m₂) with a shared common velocity V:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3 font-mono text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center font-mono text-base font-bold text-amber-300">
            V = (m₁ u₁ + m₂ u₂) / (m₁ + m₂)
          </div>
          <p className="text-xs text-white/70 font-heading">
            The loss in kinetic energy during this completely inelastic impact is given by the universal reduced-mass formula:
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-rose-500/30 text-center font-mono text-base font-bold text-rose-300">
            ΔK_loss = K_initial - K_final = ½ · [ (m₁ · m₂) / (m₁ + m₂) ] · (u₁ - u₂)²
          </div>
          <p className="text-xs text-white/60 font-heading">
            Notice that the energy loss depends directly on the <em>relative speed squared</em> (u₁ - u₂)² and the reduced mass μ = m₁m₂/(m₁+m₂).
          </p>
        </div>
      </section>

      {/* ── SECTION 06: TWO-DIMENSIONAL (OBLIQUE) COLLISIONS ─────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Two-Dimensional (Oblique) Collisions
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Planar Collisions & The 90° Scattering Theorem
        </h2>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          <p>
            In two dimensions, momentum conservation must be resolved independently along two mutually perpendicular coordinate axes (usually the line of impact x and the common tangent plane y):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-center">
            <div className="p-2.5 rounded-lg bg-black/40 text-cyan-300">
              x-axis: m₁ u₁x + m₂ u₂x = m₁ v₁x + m₂ v₂x
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 text-purple-300">
              y-axis: m₁ u₁y + m₂ u₂y = m₁ v₁y + m₂ v₂y
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1.5 pt-2">
            <span className="text-amber-300 font-bold block font-mono text-xs">
              Famous IISER IAT Theorem: 90° Elastic Scattering
            </span>
            <p className="text-xs text-white/80">
              When a moving particle elastically collides with an identical particle at rest (m₁ = m₂, u₂ = 0) in an oblique (non-head-on) collision, <strong>the two particles fly apart at an exact right angle (90°) relative to each other</strong>:
            </p>
            <div className="font-mono text-center text-amber-300 text-xs font-bold">
              v₁ · v₂ = 0 ⟹ θ₁ + θ₂ = 90° &nbsp; (provided v₁ &gt; 0 and v₂ &gt; 0)
            </div>
            <p className="text-[11px] text-white/60 leading-relaxed">
              Proof: Momentum gives u₁ = v₁ + v₂ ⟹ u₁² = v₁² + v₂² + 2(v₁ · v₂). Energy gives ½ m u₁² = ½ m v₁² + ½ m v₂² ⟹ u₁² = v₁² + v₂². Subtracting yields 2(v₁ · v₂) = 0 ⟹ v₁ ⟂ v₂! <em>Limiting Case:</em> For a 1D head-on collision, v₁ = 0 (the first ball stops dead) and v₂ = u₁; the zero vector has undefined direction, so no 90° angle is formed.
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
          Masterclass Solved Examples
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
                  Example 9.1 • The Classic Ballistic Pendulum
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Determining bullet speed from pendulum swing height
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A bullet of mass m = 20.0 g (0.020 kg) is fired horizontally with speed v_b into a large wooden block of mass M = 1.98 kg suspended as a ballistic pendulum. The bullet embeds into the block (completely inelastic). The block and embedded bullet swing upward, rising through a maximum vertical height h = 20.0 cm (0.20 m). Take g = 9.8 m/s². (a) What was the common velocity V immediately after impact? (b) What was the original speed of the bullet v_b? (c) What fraction of original kinetic energy was dissipated?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Energy Conservation During Upward Swing</span>
                  <p className="text-xs">
                    After collision, external tension does zero work, so mechanical energy is conserved as the combined mass (m + M = 2.0 kg) swings upward to height h:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    ½ (m + M) V² = (m + M) g h ⟹ V = √(2gh) = √(2 × 9.8 × 0.20) = √3.92 ≈ 1.98 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Momentum Conservation During Impact</span>
                  <p className="text-xs">
                    Linear momentum is conserved during the brief collision:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    m · v_b = (m + M) · V ⟹ v_b = [ (m + M) / m ] · V = (2.0 kg / 0.020 kg) × 1.98 m/s = 100 × 1.98 = 198.0 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Fractional Kinetic Energy Dissipated</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-rose-300">
                    K_initial = ½ m v_b² = 0.5 × 0.020 × (198)² = 392.0 J
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-rose-300">
                    K_final = ½ (m + M) V² = 0.5 × 2.0 × (1.98)² = 3.92 J
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-amber-300 font-bold">
                    Fraction Lost = (392.0 - 3.92) / 392.0 = 99.0% dissipated!
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Lesson: 99% of initial kinetic energy was degraded into thermal energy and acoustic fracture during embedding! Never attempt to apply mechanical energy conservation across the collision event itself.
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
                  Example 9.2 • 1D Inelastic Bounce with Coefficient e = 0.60
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating final velocities and energy loss with intermediate restitution
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A cart of mass m₁ = 3.0 kg moving right at u₁ = 6.0 m/s collides head-on with a cart of mass m₂ = 2.0 kg moving left at u₂ = -4.0 m/s. The coefficient of restitution is e = 0.60. Find: (a) The final velocity of each cart, and (b) The change in system kinetic energy.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Apply Analytical Velocity Formulas</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300 text-xs">
                    v₁ = [ (m₁ - e·m₂)u₁ + (1 + e)m₂u₂ ] / (m₁ + m₂) = [ (3.0 - 0.6×2.0)(6.0) + (1.6)(2.0)(-4.0) ] / 5.0 = [ (1.8×6.0) - 12.8 ] / 5.0 = [ 10.8 - 12.8 ] / 5.0 = -2.0 / 5.0 = -0.40 m/s
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-purple-300 text-xs">
                    v₂ = [ (1 + e)m₁u₁ + (m₂ - e·m₁)u₂ ] / (m₁ + m₂) = [ (1.6)(3.0)(6.0) + (2.0 - 0.6×3.0)(-4.0) ] / 5.0 = [ 28.8 + (0.2)(-4.0) ] / 5.0 = [ 28.8 - 0.8 ] / 5.0 = +28.0 / 5.0 = +5.60 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Verification Check via Separation Speed</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    v₂ - v₁ = 5.60 - (-0.40) = 6.0 m/s. &nbsp; e(u₁ - u₂) = 0.60 × [ 6.0 - (-4.0) ] = 0.60 × 10.0 = 6.0 m/s (Exact match!)
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Kinetic Energy Loss</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-rose-300">
                    K_i = ½(3)(6)² + ½(2)(-4)² = 54.0 + 16.0 = 70.0 J
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-rose-300">
                    K_f = ½(3)(-0.4)² + ½(2)(5.6)² = 0.24 + 31.36 = 31.60 J
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-amber-300 font-bold">
                    ΔK = K_f - K_i = 31.60 - 70.00 = -38.40 J (54.9% dissipated)
                  </div>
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
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Conserving kinetic energy across all collisions."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Kinetic energy is conserved ONLY when explicitly stated as perfectly elastic (e = 1). In all other collisions, kinetic energy is partially converted to internal thermal energy.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Forgetting vector signs in 1D collision velocities."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Velocities moving to the left MUST have a negative sign (e.g., u₂ = -4 m/s). Omitting the minus sign flips the initial momentum and yields completely erroneous answers!
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Chapter 05 Grand Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Work:</strong> W = F · s = ∫ F · dr. Represents scalar energy transfer along displacement.
            </p>
            <p>
              • <strong>Work–Energy Theorem:</strong> W_net = ΔK. Applies universally to constant and variable forces.
            </p>
            <p>
              • <strong>Potential Energy & Conservation:</strong> ΔU = -W_c, F_x = -dU/dx. When W_nc = 0, E_mech = K + U = constant.
            </p>
            <p>
              • <strong>Springs & Power:</strong> U_s = ½kx², P = dW/dt = F · v.
            </p>
            <p>
              • <strong>Collisions:</strong> Momentum always conserved; kinetic energy conserved only if elastic (e = 1).
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Award className="w-5 h-5 text-amber-400" />
              <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                {allModulesCompleted
                  ? 'Chapter 05 Complete: Work, Energy and Power!'
                  : "You've reached the final lesson of Chapter 5."}
              </h4>
            </div>
            <p className="text-xs text-white/50 font-heading">
              {allModulesCompleted
                ? 'All 9 modules mastered. Proceed to Rotational Motion.'
                : 'Mark this module complete, or review prior lessons to complete Chapter 05.'}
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

            <button
              onClick={() => onNavigate?.('lesson_reader:phy_rotation')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold font-heading transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Ch 06: System of Particles &amp; Rotational Motion</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
