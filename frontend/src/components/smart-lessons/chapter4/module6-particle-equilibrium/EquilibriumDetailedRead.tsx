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
import { EquilibriumLabWidget } from './EquilibriumLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function EquilibriumDetailedRead({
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
      {/* ── SECTION 01: WHAT IS PARTICLE EQUILIBRIUM? ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Fundamental Condition
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Equilibrium of a Particle
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In classical mechanics, a particle is in <strong className="text-amber-300">translational equilibrium</strong> if and only if the vector sum of all external forces acting upon it is identically zero:
        </p>

        {/* Fundamental Condition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3 font-heading">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Translational Equilibrium Condition</span>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-xs font-mono text-center">
            <div className="text-amber-300 font-bold text-base sm:text-lg">
              ΣF_ext = 0 ⟺ a = 0
            </div>
            <p className="text-white/70 text-[11.5px] pt-1">
              Equilibrium means <strong>zero acceleration</strong> in an inertial frame. It does NOT mean the particle must be at rest!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: STATIC VS DYNAMIC EQUILIBRIUM ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Equilibrium Classification
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Static vs Dynamic Equilibrium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 text-xs font-heading">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/30 space-y-1.5">
            <span className="text-cyan-300 font-mono font-bold uppercase block">• Static Equilibrium</span>
            <p className="text-white/70 leading-relaxed">
              The particle is at rest and remains at rest:
            </p>
            <div className="font-mono text-cyan-300 pt-0.5">
              v = 0 &nbsp;and&nbsp; ΣF = 0
            </div>
            <p className="text-white/50 text-[11px] pt-1">
              Examples: A suspension bridge cable knot, a painting hung on a wall.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/30 space-y-1.5">
            <span className="text-emerald-300 font-mono font-bold uppercase block">• Dynamic Equilibrium</span>
            <p className="text-white/70 leading-relaxed">
              The particle moves with constant velocity along a straight line:
            </p>
            <div className="font-mono text-emerald-300 pt-0.5">
              v = constant ≠ 0 &nbsp;and&nbsp; ΣF = 0
            </div>
            <p className="text-white/50 text-[11px] pt-1">
              Examples: An airplane in steady level cruising flight, a parachutist at terminal speed.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: ORTHOGONAL COMPONENT BALANCING ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Scalar Component Equations
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Two-Dimensional Component Balancing
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          In Cartesian coordinates, the single vector condition ΣF = 0 decouples into mutually independent algebraic equations along the coordinate axes:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-center text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-amber-500/30 text-amber-300 font-bold">
            ΣF_x = F₁x + F₂x + F₃x + ... = 0
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-cyan-500/30 text-cyan-300 font-bold">
            ΣF_y = F₁y + F₂y + F₃y + ... = 0
          </div>
        </div>
        <p className="text-xs text-white/70 font-heading pt-1">
          Both scalar equations must be satisfied simultaneously for equilibrium in a plane!
        </p>
      </section>

      {/* ── SECTION 04: LAMI'S THEOREM ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • The Geometric Shortcut
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Concurrent Forces & Lami's Theorem
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          <strong>Concurrent forces</strong> are forces whose lines of action all intersect at a single geometric point. When exactly <em>three</em> concurrent, coplanar, non-parallel forces maintain a particle in static equilibrium, they form a closed vector triangle. Applying the Law of Sines yields <strong className="text-amber-300">Lami's Theorem</strong>:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/30 space-y-3 font-heading">
          <div className="p-3 rounded-xl bg-[#040611] text-center font-mono text-purple-300 text-base sm:text-lg font-bold border border-white/5">
            F1 / sin(α) = F2 / sin(β) = F3 / sin(γ)
          </div>
          <p className="text-xs text-white/80 leading-relaxed">
            Where <span className="font-mono text-white">α</span> is the angle between F2 and F3, <span className="font-mono text-white">β</span> is the angle between F1 and F3, and <span className="font-mono text-white">γ</span> is the angle between F1 and F2.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            ⚠️ Strict Applicability Constraint: Lami's theorem applies ONLY to systems of exactly THREE coplanar, non-parallel concurrent forces in equilibrium. Never attempt to use it for 2 or 4 forces!
          </div>

          {/* Optional Expandable Geometric Derivation */}
          <details className="group rounded-xl bg-[#080C1F] border border-purple-500/20 p-3 text-xs mt-2">
            <summary className="font-mono font-bold text-purple-300 cursor-pointer select-none flex items-center justify-between">
              <span>📐 Advanced Reference — Geometric Derivation via Vector Triangle</span>
              <span className="text-[11px] text-purple-400/60 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <div className="pt-2 text-white/70 space-y-2 leading-relaxed font-heading border-t border-purple-500/10 mt-2">
              <p>
                When three concurrent forces satisfy <span className="font-mono">F₁ + F₂ + F₃ = 0</span>, they form a closed triangle when placed tip-to-tail.
              </p>
              <p>
                The internal angles of this force triangle are the supplements of the angles between the original force vectors:
                <span className="font-mono text-cyan-300"> (180° - α)</span>, <span className="font-mono text-emerald-300">(180° - β)</span>, and <span className="font-mono text-amber-300">(180° - γ)</span>.
              </p>
              <p>
                Applying the Sine Rule from geometry:
                <br />
                <span className="font-mono text-white">F₁ / sin(180° - α) = F₂ / sin(180° - β) = F₃ / sin(180° - γ)</span>
              </p>
              <p>
                Since <span className="font-mono text-amber-300">sin(180° - θ) = sin(θ)</span>, this simplifies directly to Lami's Theorem:
                <br />
                <span className="font-mono text-purple-300 font-bold">F₁ / sin(α) = F₂ / sin(β) = F₃ / sin(γ)</span>.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ── SECTION 05: THE 7-STEP FBD METHODOLOGY ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Universal Solving Algorithm
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Systematic 7-Step FBD Methodology
        </h2>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2.5 text-xs font-heading">
          <ol className="list-decimal pl-4 space-y-1.5 text-white/70">
            <li><strong className="text-white">Isolate the particle or body:</strong> Sketch a dot or simple block representing the isolated object.</li>
            <li><strong className="text-white">Identify field forces:</strong> Draw gravity (W = mg downward).</li>
            <li><strong className="text-white">Identify contact forces:</strong> Look at every surface, string, spring, and applied force touching the body.</li>
            <li><strong className="text-white">Choose convenient coordinate axes:</strong> Orient axes to align with as many forces as possible (e.g. parallel and perpendicular to an incline).</li>
            <li><strong className="text-white">Resolve non-aligned forces:</strong> Decompose forces into orthogonal components using sine and cosine.</li>
            <li><strong className="text-white">Write equilibrium equations:</strong> Set ΣF_x = 0 and ΣF_y = 0.</li>
            <li><strong className="text-white">Solve and verify:</strong> Solve algebraically for unknowns and confirm dimensional and physical consistency.</li>
          </ol>
        </div>

        <EquilibriumLabWidget />
      </section>

      {/* ── SECTION 06: INCLINED-PLANE EQUILIBRIUM ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Rotated Coordinate System
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Equilibrium on an Inclined Plane
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          For a body resting on a ramp inclined at angle θ above horizontal, always align your coordinate axes parallel and perpendicular to the inclined surface:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-1 text-center">
            <span className="text-amber-400 font-bold block">Parallel Axis (x-axis)</span>
            <p className="text-white/70 font-heading">Downhill gravity component: <span className="text-cyan-300 font-bold">W_parallel = mg sin θ</span></p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-1 text-center">
            <span className="text-cyan-400 font-bold block">Perpendicular Axis (y-axis)</span>
            <p className="text-white/70 font-heading">Surface pressure component: <span className="text-cyan-300 font-bold">W_perp = mg cos θ</span></p>
          </div>
        </div>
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
                  Example 6.1 • Symmetric Cable Suspension
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Tension in Cables Supporting a Suspended Traffic Signal
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A heavy traffic signal of mass m = 20.0 kg is suspended by two identical light steel cables symmetrically attached to opposite poles. Each cable makes an angle of θ = 30.0° with the horizontal ceiling. Taking g = 9.80 m/s², calculate the tension T in each cable.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Symmetry and Horizontal Balance</span>
                  <p>
                    By symmetry, the tensions in both cables are equal: T1 = T2 = T.<br />
                    Horizontal balance: T cos(30°) - T cos(30°) = 0 (Identically satisfied).
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Vertical Force Equilibrium</span>
                  <p>The upward vertical components of both cables must support the full weight W = mg:</p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    ΣF_y = 2 · T · sin(30.0°) - mg = 0<br />
                    2 · T · (0.500) = 20.0 kg × 9.80 m/s² = 196.0 N<br />
                    T = 196.0 N
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Tension in each cable is exactly 196.0 N. Notice that as the cables are made more horizontal (θ → 0°), sin θ → 0, requiring infinite tension to support even a feather!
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
                  Example 6.2 • Asymmetric Junction & Lami's Theorem
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Solving Asymmetric Cable Junction via Two Independent Methods
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A load of weight W = 100.0 N hangs from a ring O supported by two cables OA and OB. Cable OA makes an angle of 45.0° with the vertical wall, and cable OB is strictly horizontal. Calculate tensions T1 (in OA) and T2 (in OB).
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Method 1: Cartesian Resolution</span>
                  <p>
                    Vertical balance: T1 · cos(45.0°) - W = 0 ⟹ T1 = 100.0 / cos(45°) = 100.0 × √2 ≈ 141.42 N.<br />
                    Horizontal balance: T2 - T1 · sin(45.0°) = 0 ⟹ T2 = 141.42 × (1/√2) = 100.00 N.
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Method 2: Verification via Lami's Theorem</span>
                  <p>
                    Angle between T2 and W: α = 90°.<br />
                    Angle between T1 and W: β = 180° - 45° = 135°.<br />
                    Angle between T1 and T2: γ = 90° + 45° = 135°.<br />
                    T1 / sin(90°) = T2 / sin(135°) = W / sin(135°)<br />
                    ⟹ T1 = W / sin(135°) = 100 / (1/√2) = 141.4 N.<br />
                    ⟹ T2 = W = 100 N.
                  </p>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Both methods yield identical results: T1 = 141.4 N, T2 = 100.0 N.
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
                  Example 6.3 • Incline Equilibrium Under Horizontal Force
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Holding a Block in Static Balance on a Frictionless Ramp
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A block of mass m = 5.0 kg rests on a smooth frictionless incline tilted at θ = 30.0° to the horizontal. A purely horizontal push force F is applied to hold the block in static equilibrium. Taking g = 9.80 m/s², calculate: (a) the magnitude of horizontal push F, and (b) the normal force N exerted by the ramp.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Resolve Forces Along the Incline (Parallel Axis)</span>
                  <p>
                    Downhill gravity component: W_parallel = mg sin(30°).<br />
                    Uphill component of horizontal push: F_parallel = F cos(30°).<br />
                    For equilibrium: F cos(30°) = mg sin(30°)
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    F = mg · tan(30°) = 5.0 kg × 9.80 m/s² × (1 / √3) = 49.0 / 1.732 ≈ 28.29 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Resolve Forces Perpendicular to the Incline</span>
                  <p>Normal reaction balances both the perpendicular gravity and horizontal force push:</p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    N = mg cos(30°) + F sin(30°) = (49.0 × 0.866) + (28.29 × 0.500) = 42.44 + 14.15 = 56.59 N
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Horizontal push is 28.3 N, and normal force is 56.6 N.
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
              Section 08 • Common Pitfalls in Particle Equilibrium
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Equilibrium means the body cannot move."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Equilibrium means zero <em>acceleration</em>. A particle moving at 1,000 m/s in uniform rectilinear motion is in perfect dynamic equilibrium!
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Normal force on an incline is always mg cos θ."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Normal force is a contact constraint. If another force pushes down or pulls up on the block, N changes accordingly! Always derive N from ΣF_perp = 0.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 06 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Condition:</strong> ΣF = 0 ⟺ a = 0 (both ΣF_x = 0 and ΣF_y = 0 must hold).
            </p>
            <p>
              • <strong>Lami's Theorem:</strong> F1/sin α = F2/sin β = F3/sin γ for 3 concurrent forces.
            </p>
            <p>
              • <strong>Incline Coordinates:</strong> Align axes along and perpendicular to the ramp surface.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready for Common Forces in Mechanics?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Deep dive into normal reactions, tension, Hooke's springs, static vs kinetic friction, and Atwood machines.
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
