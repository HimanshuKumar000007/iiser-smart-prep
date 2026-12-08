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
import { MomentOfInertiaLabWidget } from './MomentOfInertiaLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function MomentOfInertiaDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL MEANING ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Concept
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Moment of Inertia: Rotational Mass
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In linear mechanics, inertia is measured solely by the mass M of the object. A 10 kg bowling ball resists changes in its linear velocity equally regardless of its shape or orientation.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In rotational motion, however, an object's resistance to angular acceleration does <strong className="text-amber-300">NOT</strong> depend solely on mass. It depends critically on <strong className="text-cyan-300">where that mass is located relative to the axis of rotation</strong>! This rotational measure of inertia is called the <strong>Moment of Inertia (I)</strong>.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2 text-xs sm:text-sm font-heading text-white/80">
          <p>
            • Rotating a 1-meter baton about its center is effortless.
          </p>
          <p>
            • Rotating the exact same baton about one of its tips is dramatically harder, requiring 4 times the torque to achieve the same angular acceleration!
          </p>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL DEFINITION ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mathematical Definition
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Discrete Particles and Continuous Integration
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="text-cyan-300 font-bold">1. Discrete System:</span>
            <div className="p-2.5 rounded bg-black/60 text-center text-cyan-200">
              I = Σ m_i · r_i² = m₁ r₁² + m₂ r₂² + ... + m_N r_N²
            </div>
            <p className="text-[11px] text-white/70 font-heading">
              r_i is the perpendicular distance of particle i from the chosen axis of rotation.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
            <span className="text-amber-300 font-bold">2. Continuous Rigid Body:</span>
            <div className="p-2.5 rounded bg-black/60 text-center text-amber-200">
              I = ∫ r_⊥² dm
            </div>
            <p className="text-[11px] text-white/70 font-heading">
              Integrated over the entire volume where dm = ρ dV (or σ dA for surfaces, λ dx for thin rods).
            </p>
          </div>
        </div>
        <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white/70 text-xs font-mono">
          SI Unit: kg·m² • Dimensional Formula: [M L² T⁰]
        </div>
      </section>

      {/* ── SECTION 03: RADIUS OF GYRATION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Radius of Gyration
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Radius of Gyration (k)
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          The <strong>radius of gyration</strong> of a body about a given axis is the distance from the axis at which the entire mass M could be concentrated as a single point without altering its moment of inertia:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-2 font-mono text-xs sm:text-sm text-white/90">
          <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 text-center text-cyan-300 font-bold text-sm sm:text-base">
            I = M · k²  ==&gt;  k = √(I / M)
          </div>
          <p className="text-xs text-white/70 font-heading">
            Radius of gyration k depends solely on the geometric shape and axis location, completely independent of the total mass M!
          </p>
        </div>
      </section>

      {/* ── SECTION 04: PARALLEL-AXIS THEOREM ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Master Theorem 1
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Parallel-Axis Theorem (Steiner's Theorem)
        </h2>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-transparent to-transparent border border-amber-500/30 space-y-3 font-heading text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-black/60 border border-amber-500/40 font-mono text-center text-sm sm:text-base font-bold text-amber-300">
            I = I_cm + M · d²
          </div>
          <p className="text-white/80 leading-relaxed">
            The moment of inertia I of any rigid body about an arbitrary axis is equal to the moment of inertia I_cm about a parallel axis passing through its centre of mass, plus the product of total mass M and the square of perpendicular distance d between the two axes.
          </p>
          <div className="p-3 rounded-lg bg-black/40 border border-rose-500/30 text-rose-300 font-mono text-xs">
            CRITICAL EXAM CONDITION: The baseline axis MUST pass through the Centre of Mass! You cannot use I_B = I_A + M d² unless axis A passes through COM. To transfer between two non-COM axes A and B: I_A - M d_A² = I_cm = I_B - M d_B²!
          </div>
        </div>
      </section>

      {/* ── SECTION 05: PERPENDICULAR-AXIS THEOREM ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Master Theorem 2
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Perpendicular-Axis Theorem (Planar Laminas Only!)
        </h2>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3 font-heading text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/30 font-mono text-center text-sm sm:text-base font-bold text-cyan-300">
            I_z = I_x + I_y
          </div>
          <p className="text-white/80 leading-relaxed">
            For any thin, two-dimensional planar laminar body lying in the xy-plane, the moment of inertia about the z-axis (perpendicular to the plane) is equal to the sum of its moments of inertia about any two mutually perpendicular coplanar axes x and y intersecting at the origin.
          </p>
          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono text-xs">
            STRICT VALIDITY: The Perpendicular-Axis Theorem applies ONLY to 2D planar sheets (rings, discs, flat plates). It is 100% INVALID for 3D objects like solid spheres, solid cylinders, or blocks!
          </div>
        </div>
      </section>

      {/* ── SECTION 06: STANDARD GEOMETRIES TABLE ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • High-Yield Formula Matrix
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Standard Moments of Inertia for IISER IAT
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080C1F]">
          <table className="w-full text-left text-xs sm:text-sm font-heading">
            <thead className="bg-white/5 border-b border-white/10 text-white/50 font-mono uppercase text-[11px]">
              <tr>
                <th className="p-3">Body & Geometry</th>
                <th className="p-3">Axis of Rotation</th>
                <th className="p-3">Moment of Inertia (I)</th>
                <th className="p-3">k² / R²</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 font-mono text-xs">
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Thin Ring (Radius R)</td>
                <td className="p-3 text-white/60">Central Perp. to Plane</td>
                <td className="p-3 text-amber-300 font-bold">M · R²</td>
                <td className="p-3 text-cyan-300">1.0</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Thin Ring (Radius R)</td>
                <td className="p-3 text-white/60">Diameter in Plane</td>
                <td className="p-3 text-amber-300 font-bold">(1/2) M · R²</td>
                <td className="p-3 text-cyan-300">0.5</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Uniform Circular Disc</td>
                <td className="p-3 text-white/60">Central Perp. to Plane</td>
                <td className="p-3 text-amber-300 font-bold">(1/2) M · R²</td>
                <td className="p-3 text-cyan-300">0.5</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Uniform Circular Disc</td>
                <td className="p-3 text-white/60">Diameter in Plane</td>
                <td className="p-3 text-amber-300 font-bold">(1/4) M · R²</td>
                <td className="p-3 text-cyan-300">0.25</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Uniform Solid Cylinder</td>
                <td className="p-3 text-white/60">Central Longitudinal Axis</td>
                <td className="p-3 text-amber-300 font-bold">(1/2) M · R²</td>
                <td className="p-3 text-cyan-300">0.5</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Uniform Solid Sphere</td>
                <td className="p-3 text-white/60">Any Diameter Axis</td>
                <td className="p-3 text-amber-300 font-bold">(2/5) M · R²</td>
                <td className="p-3 text-cyan-300">0.4</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Thin Spherical Shell</td>
                <td className="p-3 text-white/60">Any Diameter Axis</td>
                <td className="p-3 text-amber-300 font-bold">(2/3) M · R²</td>
                <td className="p-3 text-cyan-300">0.67</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Thin Rod (Length L)</td>
                <td className="p-3 text-white/60">Perp. Through Center</td>
                <td className="p-3 text-amber-300 font-bold">(1/12) M · L²</td>
                <td className="p-3 text-cyan-300">1/12</td>
              </tr>
              <tr className="hover:bg-white/5">
                <td className="p-3 font-heading font-bold text-white">Thin Rod (Length L)</td>
                <td className="p-3 text-white/60">Perp. Through One End</td>
                <td className="p-3 text-amber-300 font-bold">(1/3) M · L²</td>
                <td className="p-3 text-cyan-300">1/3</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 07: INTERACTIVE SIMULATOR ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Interactive Simulation
          </span>
        </div>
        <MomentOfInertiaLabWidget />
      </section>

      {/* ── SECTION 08: WORKED EXAMPLES (ACCORDIONS) ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 08 • Fully Solved IISER IAT Exemplars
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
                Exemplar 01 • Tangential Axes of a Uniform Disc
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                Find the moment of inertia of a uniform circular disc of mass M and radius R about: (a) a tangent in its own plane, and (b) a tangent perpendicular to its plane.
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
                  <strong>Part (a): Tangent in the Plane of the Disc</strong>
                </p>
                <p>
                  A tangent in the disc plane is parallel to a diameter. From the table, I_diam = (1/4) M R². The distance between diameter and tangent is d = R.
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-amber-300">
                  By Parallel-Axis Theorem:<br />
                  I_tangent_plane = I_diam + M · d² = (1/4) M R² + M R² = (5/4) M R²
                </div>
                <p>
                  <strong>Part (b): Tangent Perpendicular to the Plane of the Disc</strong>
                </p>
                <p>
                  This axis is parallel to the central normal axis (I_z = (1/2) M R²). The distance is again d = R.
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  By Parallel-Axis Theorem:<br />
                  I_tangent_perp = I_z + M · d² = (1/2) M R² + M R² = (3/2) M R²
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  Answers: (a) (5/4) M R² = 1.25 M R²; (b) (3/2) M R² = 1.5 M R².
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
                Exemplar 02 • Disc with a Cut-Out Circular Hole
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                From a uniform disc of mass M and radius R, a circular hole of radius R/2 is cut out such that the perimeter of the hole touches the center and outer edge of the disc. Find the moment of inertia of the remaining portion about the original central normal axis.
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
                  <strong>Step 1: Mass of the Cut-Out Portion (m₁)</strong>
                </p>
                <p>
                  Area of original disc = π R².<br />
                  Area of cut-out hole = π (R/2)² = (π R²) / 4.<br />
                  Since mass is proportional to area: m₁ = M / 4.
                </p>
                <p>
                  <strong>Step 2: Moment of Inertia of Entire Disc</strong>
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-white/90">
                  I_total = (1/2) M R²
                </div>
                <p>
                  <strong>Step 3: Moment of Inertia of Cut-Out Portion About Original Axis</strong>
                </p>
                <p>
                  The center of the hole is at d = R/2 from the original center.
                </p>
                <div className="p-2.5 rounded bg-black/40 font-mono text-cyan-300">
                  I_hole_own = (1/2) m₁ (R/2)² = (1/2) (M/4) (R²/4) = (1/32) M R²<br />
                  By Parallel-Axis Theorem:<br />
                  I_hole_orig = I_hole_own + m₁ d² = (1/32) M R² + (M/4) (R/2)²<br />
                  I_hole_orig = (1/32) M R² + (1/16) M R² = (3/32) M R²
                </div>
                <p>
                  <strong>Step 4: Subtract to get Remaining Part</strong>
                </p>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 font-mono text-emerald-300">
                  I_remaining = I_total - I_hole_orig = (1/2) M R² - (3/32) M R²<br />
                  I_remaining = (16/32 - 3/32) M R² = (13/32) M R² ≈ 0.406 M R²
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 09: COMMON TRAPS & SUMMARY ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 09 • Exam Traps & Key Takeaways
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold font-mono text-xs sm:text-sm">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Common Conceptual Pitfalls</span>
          </div>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-white/80 font-heading">
            <li>
              <strong>Trap 1:</strong> Applying the perpendicular-axis theorem to a 3D sphere or cylinder! Remember: I_z = I_x + I_y holds exclusively for 2D flat planar objects!
            </li>
            <li>
              <strong>Trap 2:</strong> Applying the parallel-axis theorem between two non-COM axes directly. If you shift from Axis 1 to Axis 2 without going through I_cm, your answer will be wildly inflated.
            </li>
            <li>
              <strong>Trap 3:</strong> Confusing the moment of inertia of a solid cylinder with a hollow cylinder. A hollow thin pipe has I = M R², while a solid cylinder has I = (1/2) M R².
            </li>
          </ul>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to master Rotational Kinematics?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and advance to Rotational Kinematics About a Fixed Axis.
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
