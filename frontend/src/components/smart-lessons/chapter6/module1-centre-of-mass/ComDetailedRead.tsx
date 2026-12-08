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
import { ComLabWidget } from './ComLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ComDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Where is the Mass of a System Effectively Concentrated?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Imagine balancing a uniform meter stick on your fingertip. You naturally place your finger right at the 50 cm mark. If you tape a heavy 200-gram steel weight to one end, the balance point immediately scoots toward that weighted end.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In physics, an extended body or a collection of interacting objects is not a single infinitesimal point. Yet, there exists a single mathematical point associated with every system called the <strong className="text-amber-300">Centre of Mass (COM)</strong>. When an external force acts on the system, this unique point accelerates exactly as if the entire mass of the system were concentrated there!
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Definition of Centre of Mass</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            The <strong>Centre of Mass</strong> of a system of particles is defined as the unique mass-weighted average position of all the constituent particles forming that system.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            Vital Conceptual Insight: The centre of mass does NOT have to reside inside the physical material! For a hollow ring, a horseshoe, or a boomerang, the centre of mass lies in empty space where zero matter exists.
          </div>
        </div>

        {/* Physical Interpretation Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent border border-cyan-500/30 space-y-2">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono text-sm">
            <Scale className="w-4 h-4 text-cyan-400" />
            <span>Physical Interpretation — Scope and Limits</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            The COM responds to the net external force as if the entire total mass of the system were concentrated at that single point — <em>within classical, fixed-mass particle-system mechanics</em>. This means the equation F<sub>ext</sub> = M a<sub>cm</sub> treats the COM as a fictitious equivalent particle for translational dynamics.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-cyan-500/20 text-[11px] font-mono text-cyan-200/90">
            ⚠ Important: Internal forces do NOT physically act at the COM. They act at each particle's actual position. The COM is a mathematical construct — no physical force is ever "applied" to it. Internal forces cancel in pairs (Newton's Third Law) and therefore do not appear in the net external force equation.
          </div>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL DEFINITION ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mathematical Formulation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Discrete Particles: Two-Particle and N-Particle Systems
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Consider a system of discrete point masses. The centre-of-mass position vector is computed by weighting each particle position vector by its respective mass:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 text-xs sm:text-sm font-mono text-white/80">
          <div className="space-y-2">
            <p className="text-amber-300 font-bold">1. Two-Particle System on a 1D Line:</p>
            <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center text-sm sm:text-base font-bold text-amber-300">
              x_cm = (m₁ x₁ + m₂ x₂) / (m₁ + m₂)
            </div>

            <p className="text-amber-300 font-bold pt-1">2. General N-Particle System in 3D Space:</p>
            <div className="p-3 rounded-xl bg-black/40 border border-cyan-400/30 text-center text-sm sm:text-base font-bold text-cyan-300">
              r_cm = (Σ m_i r_i) / (Σ m_i) = (1 / M) Σ m_i r_i
            </div>
            <p className="text-xs text-white/70 font-heading pt-1">
              where M = Σ m_i = m₁ + m₂ + ... + m_N is the total invariant mass of the system.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: TWO-PARTICLE SYSTEM ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Two-Particle Mechanics &amp; Inverse Distance Law
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Lever Rule: m₁ d₁ = m₂ d₂
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Let two masses m₁ and m₂ be separated by a distance d = |x₂ - x₁|. Let d₁ = |x_cm - x₁| be the distance from m₁ to the centre of mass, and d₂ = |x₂ - x_cm| be the distance from m₂ to the centre of mass:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Distance Ratio
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Inverse Mass Proportionality</h4>
            <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-cyan-300 font-bold">
              d₁ / d₂ = m₂ / m₁ &nbsp; ⟹ &nbsp; m₁ d₁ = m₂ d₂
            </div>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              The distances from the centre of mass to each particle are inversely proportional to their masses. The COM always lies closer to the heavier particle.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-purple-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-purple-500/15 text-purple-300 border border-purple-500/30">
              Individual Distances
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Expressed in Total Separation d</h4>
            <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-purple-300 font-bold">
              d₁ = [ m₂ / (m₁ + m₂) ] · d, &nbsp; d₂ = [ m₁ / (m₁ + m₂) ] · d
            </div>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              If m₁ = m₂, d₁ = d₂ = d/2 (the COM sits exactly at the geometric midpoint). If m₂ ≫ m₁, d₁ ≈ d and d₂ ≈ 0 (the COM sits almost inside the heavier mass, as with the Earth-Sun system).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: 2D AND 3D COORDINATES ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Multi-Dimensional Systems
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Cartesian Component Independence: x_cm, y_cm, z_cm
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Because the position vector is r_i = x_i î + y_i ĵ + z_i k, the vector definition r_cm = (1/M) Σ m_i r_i resolves cleanly into three completely independent scalar equations:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs text-center pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/30 space-y-1">
            <span className="text-cyan-300 font-bold block text-sm">X-Component</span>
            <div className="p-2 rounded bg-black/40 text-cyan-300 font-bold">
              x_cm = (Σ m_i x_i) / M
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/30 space-y-1">
            <span className="text-amber-300 font-bold block text-sm">Y-Component</span>
            <div className="p-2 rounded bg-black/40 text-amber-300 font-bold">
              y_cm = (Σ m_i y_i) / M
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-purple-500/30 space-y-1">
            <span className="text-purple-300 font-bold block text-sm">Z-Component</span>
            <div className="p-2 rounded bg-black/40 text-purple-300 font-bold">
              z_cm = (Σ m_i z_i) / M
            </div>
          </div>
        </div>
        <p className="text-xs text-white/70 font-heading leading-relaxed">
          This independence means you can solve each spatial dimension in complete isolation without coupling.
        </p>
      </section>

      {/* ── SECTION 05: CONTINUOUS DISTRIBUTIONS & SYMMETRY ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Continuous Bodies &amp; Symmetry
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Continuous Distributions &amp; Geometric Symmetry
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          For real solid objects where matter is distributed continuously, we replace the discrete summation Σ m_i with an integral over infinitesimal mass elements dm:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 font-heading">
          <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center font-mono text-sm sm:text-base font-bold text-amber-300">
            r_cm = (1 / M) ∫ r dm, &nbsp; where M = ∫ dm
          </div>
          <p className="text-xs text-white/80 leading-relaxed">
            <strong>Derivation for a Uniform Thin Rod of Length L:</strong><br />
            Let one end of the rod be at x = 0 and the other at x = L. Mass per unit length is λ = M/L. An infinitesimal slice of length dx has mass dm = λ dx:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-cyan-300 font-bold">
            x_cm = (1/M) ∫₀ᴸ x (λ dx) = (λ/M) [ x²/2 ]₀ᴸ = (1/L) · (L²/2) = L/2
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            <strong>Symmetry Principle:</strong> If a body possesses a plane, line, or point of geometric symmetry and uniform mass density, its centre of mass MUST lie strictly on that symmetry element. For a uniform sphere, disc, or cube, the COM lies at the geometric centroid.
          </p>
        </div>
      </section>

      {/* ── SECTION 06: INTERACTIVE LAB WIDGET ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Interactive Visual Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Two-Body Mass-Weighted Position Explorer
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Adjust the masses m₁ and m₂ and their positions x₁ and x₂. Watch how the gold centre of mass indicator shifts according to the inverse distance ratio m₁ d₁ = m₂ d₂.
        </p>

        <ComLabWidget />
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
          Exam-Caliber Instructional Examples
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
                  Example 1.1 • Three Particles at Triangle Vertices
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating 2D centre of mass of three masses at triangle corners
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> Three point masses m₁ = 1.0 kg, m₂ = 2.0 kg, and m₃ = 3.0 kg are placed at the vertices of an equilateral triangle of side length a = 1.0 m. Let mass m₁ be at the origin (0, 0), m₂ be along the positive x-axis at (1.0, 0), and m₃ be in the first quadrant at (0.5, √3/2). Find the coordinates (x_cm, y_cm) of the centre of mass.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Total Mass M</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    M = m₁ + m₂ + m₃ = 1.0 + 2.0 + 3.0 = 6.0 kg
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Calculate x_cm</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    x_cm = (1.0 × 0 + 2.0 × 1.0 + 3.0 × 0.5) / 6.0 = (0 + 2.0 + 1.5) / 6.0 = 3.5 / 6.0 = 7/12 ≈ 0.583 m
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Calculate y_cm</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    y_cm = [ 1.0 × 0 + 2.0 × 0 + 3.0 × (√3 / 2) ] / 6.0 = [ (3√3 / 2) ] / 6.0 = √3 / 4 ≈ 0.433 m
                  </div>

                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    Coordinates of COM: (x_cm, y_cm) = (0.583 m, 0.433 m)
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Interpretation: The geometric centroid is at (0.50, 0.289). Because m₃ (3 kg) is heaviest, the COM shifts upward toward the top apex!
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
                  Example 1.2 • Circular Disc with a Cut-Out Cavity (Negative Mass Method)
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Finding COM of a uniform disc of radius R with a circular hole of radius R/2
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> From a uniform circular disc of radius R and total mass M, a circular hole of radius R/2 is cut out. The hole's edge passes through the centre of the original disc, so the centre of the hole is at x = R/2 (along the x-axis). Find the x-coordinate of the centre of mass of the remaining portion. (By symmetry, y_cm = 0.)
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1 — Principle (Negative Mass Superposition)</span>
                  <p className="text-xs">
                    Treat the remaining body = complete disc (body A, mass +M centred at x = 0) + removed circular hole (body B, fictitious mass −m_hole centred at x = R/2). The COM of the combination gives the COM of the remaining piece.
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2 — Area Ratio of the Removed Hole</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    A_disc = πR²,&nbsp; A_hole = π(R/2)² = πR²/4&nbsp;⟹&nbsp;A_hole / A_disc = 1/4
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3 — Mass of the Removed Hole</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    Since disc is uniform: m_hole / M = A_hole / A_disc = 1/4&nbsp;⟹&nbsp;m_hole = M/4
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 4 — Mass of the Remaining Body</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    m_remaining = M − m_hole = M − M/4 = 3M/4
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 5 — COM of Each Sub-Body</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-cyan-300 space-y-1">
                    <div>x_A = 0&nbsp; (original disc centred at origin, uniform ⟹ COM at centre)</div>
                    <div>x_B = R/2&nbsp; (hole disc centred at x = R/2)</div>
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 6 — Apply Negative-Mass Superposition Formula</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-white/90">
                    x_cm = [M · x_A + (−m_hole) · x_B] / [M + (−m_hole)]<br />
                    &nbsp;&nbsp;&nbsp;&nbsp; = [M · 0 − (M/4) · (R/2)] / [M − M/4]<br />
                    &nbsp;&nbsp;&nbsp;&nbsp; = [−MR/8] / [3M/4]
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 7 — Final Answer</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    x_cm = (−MR/8) × (4/3M) = −R/6
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Result: The COM of the remaining disc shifts to x_cm = −R/6, y_cm = 0. By removing mass from the right (positive-x) side, the COM moves left of the origin by R/6 — toward the heavier remaining portion.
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
              Section 08 • Common Conceptual Traps
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "The centre of mass must lie inside the body."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                False! For a uniform ring, hollow cylinder, or bent wire (L-shape), the centre of mass lies in empty air where there is zero material.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "A simple arithmetic mean gives the centre of mass."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                The arithmetic mean (x₁ + x₂)/2 is only valid when masses are strictly identical (m₁ = m₂). For unequal masses, you MUST use mass-weighted positions!
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 01 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Discrete Definition:</strong> r_cm = (Σ m_i r_i) / M.
            </p>
            <p>
              • <strong>Two-Body Inverse Rule:</strong> m₁ d₁ = m₂ d₂ (COM is closest to the heaviest mass).
            </p>
            <p>
              • <strong>Continuous Bodies:</strong> r_cm = (1/M) ∫ r dm.
            </p>
            <p>
              • <strong>Negative Mass Method:</strong> Cavities are solved as complete body minus removed cavity mass.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to explore Centre of Mass Motion?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to Motion of Centre of Mass.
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
