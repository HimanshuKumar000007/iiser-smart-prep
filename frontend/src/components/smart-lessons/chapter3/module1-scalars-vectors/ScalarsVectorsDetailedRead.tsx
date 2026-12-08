import { useState } from 'react';
import {
  Compass,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Zap,
  ChevronDown,
  ChevronUp,
  Award,
  Activity,
  Layers,
  ArrowRight,
  ArrowLeft,
  Check
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { VectorTypesVisualizerWidget } from './VectorTypesVisualizerWidget';

interface ScalarsVectorsDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ScalarsVectorsDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = false,
}: ScalarsVectorsDetailedReadProps) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-amber-300">${latex}</span>`;
    }
  };

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-16 animate-in fade-in duration-300 text-white/90">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 01 • Foundational Vector Algebra
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 20 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Scalars and Vectors
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              The fundamental geometric distinction, the triangle law criterion, position and displacement vectors, unit vectors, and the undefined direction of the zero vector.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Triangle Law Criterion
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-amber-400" />
              Position vs Displacement
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Zero Vector |0| = 0 (Undefined Direction)
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — PHYSICAL MOTIVATION                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Motivation
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Moving from One Dimension to Two Dimensions
        </h3>
        <p className="text-xs sm:text-[15px] text-[#CAD4E5] leading-[1.8] font-normal">
          In 1D rectilinear motion, an object is constrained to move along a single straight line. Positional direction is fully captured by simple algebraic signs (<span className="text-emerald-400 font-mono">+</span> and <span className="text-rose-400 font-mono">−</span>). However, the moment motion enters a <strong>two-dimensional plane</strong> — whether a projectile arcing across the sky, a charged particle deflecting in a magnetic field, or a car rounding a curved highway — orientation can vary continuously across all 360° of spatial angles.
        </p>
        <p className="text-xs sm:text-[15px] text-[#CAD4E5] leading-[1.8] font-normal">
          To describe natural phenomena in 2D space without ambiguity, physics establishes a rigorous classification: <strong>scalars</strong> and <strong>vectors</strong>.
        </p>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — CORE DEFINITIONS & THE TRIANGLE LAW CRITERION         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Core Scientific Definitions
          </h2>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
          The Two Classes of Physical Quantities & The Vector Addition Rule
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Scalar Box */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-amber-300 font-heading">Scalar Quantities</h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Magnitude Only
              </span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              A scalar quantity is completely specified by a single real number along with its physical unit. It has no spatial orientation and obeys the ordinary rules of elementary algebra and arithmetic.
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 text-[11.5px] text-white/60 space-y-1">
              <span className="text-amber-200 font-semibold block font-heading">Examples:</span>
              <p>Mass (<span className="text-white/80 font-mono">5 kg</span>), Time (<span className="text-white/80 font-mono">10 s</span>), Distance, Speed, Temperature (<span className="text-white/80 font-mono">300 K</span>), Work, Energy, Electric Charge.</p>
            </div>
          </div>

          {/* Vector Box */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-amber-500/20 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-amber-300 font-heading">Vector Quantities</h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Magnitude + Direction + Triangle Law
              </span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              A physical vector possesses both a numerical magnitude (with unit) and a directional orientation in space, <strong className="text-white">and its addition strictly obeys vector algebra (the Triangle or Parallelogram Law)</strong>.
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 text-[11.5px] text-white/60 space-y-1">
              <span className="text-cyan-200 font-semibold block font-heading">Examples:</span>
              <p>Displacement (<span className="text-white/80 font-mono">Δr</span>), Velocity (<span className="text-white/80 font-mono">v</span>), Acceleration (<span className="text-white/80 font-mono">a</span>), Force (<span className="text-white/80 font-mono">F</span>), Linear Momentum (<span className="text-white/80 font-mono">p</span>), Torque (<span className="text-white/80 font-mono">τ</span>).</p>
            </div>
          </div>
        </div>

        {/* Crucial Distinctions Callout */}
        <div className="p-4 rounded-xl bg-amber-950/25 border border-amber-500/30 text-xs space-y-2 font-heading">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Lightbulb className="w-4 h-4" />
            <span>Why Electric Current & Pressure are NOT Vectors (IISER Conceptual Trap)</span>
          </div>
          <p className="text-amber-200/90 leading-relaxed">
            Having an associated direction does <strong>not</strong> make a quantity a vector:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-white/80">
            <li>
              <strong>Electric Current (<span className="font-mono text-amber-300">I</span>):</strong> Current flows along the physical path of a wire in a specific direction. However, when two wires intersect at angle <span className="font-mono">θ</span>, the junction current is strictly <span className="font-mono">I = I₁ + I₂</span> (Kirchhoff's Junction Rule). Because it adds algebraically independent of spatial angle <span className="font-mono">θ</span> and violates the Triangle Law, electric current is a <strong>scalar</strong>.
            </li>
            <li>
              <strong>Pressure (<span className="font-mono text-amber-300">P</span>):</strong> Inside a static fluid, pressure acts uniformly in all spatial directions at a point. The compressive force it exerts on a surface is <span className="font-mono">F = PA</span>, where orientation belongs solely to the area vector. Pressure itself is an isotropic scalar (a rank-0 tensor).
            </li>
          </ul>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — POSITION AND DISPLACEMENT VECTORS IN 2D               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Spatial Coordinates in 2D
          </h2>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
          Position Vector and Displacement Vector
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="text-xs font-mono font-bold text-amber-300 uppercase">Position Vector r(t)</h4>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              The directed line segment connecting the coordinate origin <span className="font-mono">O(0, 0)</span> to the particle's location <span className="font-mono">P(x, y)</span>:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs font-mono text-amber-200" dangerouslySetInnerHTML={{ __html: renderMath('\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}') }} />
            <p className="text-[11px] text-white/50">
              Magnitude: <span className="font-mono">|r| = √(x² + y²)</span>. It depends on the chosen origin.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="text-xs font-mono font-bold text-cyan-300 uppercase">Displacement Vector Δr</h4>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              The straight directed arrow connecting initial position <span className="font-mono">P₁(x₁, y₁)</span> to final position <span className="font-mono">P₂(x₂, y₂)</span>:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs font-mono text-cyan-200" dangerouslySetInnerHTML={{ __html: renderMath('\\Delta\\vec{r} = \\vec{r}_2 - \\vec{r}_1 = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j}') }} />
            <p className="text-[11px] text-white/50">
              Completely independent of the origin and the actual curved path taken: <span className="font-mono">|Δr| ≤ Path Length</span>.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — TAXONOMY OF SPECIAL VECTORS                           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Vector Classification & Special Vectors
          </h2>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
          Unit Vectors, Collinear Vectors, and the Zero Vector
        </h3>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-xs border border-white/10 rounded-xl overflow-hidden font-heading">
            <thead className="bg-white/5 text-white/60 font-mono uppercase text-[10px]">
              <tr>
                <th className="p-3 border-b border-white/10">Vector Type</th>
                <th className="p-3 border-b border-white/10">Mathematical Specification</th>
                <th className="p-3 border-b border-white/10">Physical Properties & IISER Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="p-3 font-bold text-amber-300">Unit Vector (â)</td>
                <td className="p-3 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}, \\quad |\\hat{a}| = 1') }} />
                <td className="p-3 text-white/70">
                  A purely dimensionless and unitless vector with magnitude exactly 1. It acts exclusively as a directional pointer. Standard Cartesian unit vectors are <span className="font-mono text-cyan-300">î, ĵ, k</span>.
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-rose-300">Zero Vector / Null Vector (0)</td>
                <td className="p-3 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{0}| = 0, \\quad \\vec{A} + (-\\vec{A}) = \\vec{0}') }} />
                <td className="p-3 text-white/70">
                  Magnitude is zero. Its initial and terminal points coincide (<span className="font-mono">A ≡ B</span>). <strong>Its direction is strictly undefined</strong> (not an arbitrary selectable physical direction; it cannot be drawn as an arrow, nor normalized).
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-cyan-300">Equal Vectors</td>
                <td className="p-3 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{A}| = |\\vec{B}| \\; \\text{and} \\; \\hat{A} = \\hat{B}') }} />
                <td className="p-3 text-white/70">
                  Identical magnitude and identical direction, regardless of initial coordinates in space (free vectors can be translated parallel to themselves).
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-emerald-300">Collinear / Parallel Vectors</td>
                <td className="p-3 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\vec{B} = \\lambda \\vec{A} \\quad (\\lambda \\ne 0)') }} />
                <td className="p-3 text-white/70">
                  Act along the same line or parallel lines. Parallel if <span className="font-mono">λ &gt; 0</span> (angle <span className="font-mono">θ = 0°</span>); anti-parallel if <span className="font-mono">λ &lt; 0</span> (angle <span className="font-mono">θ = 180°</span>).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — INTERACTIVE VISUALIZER WIDGET                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Geometric Demonstration
          </h2>
        </div>
        <VectorTypesVisualizerWidget />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — COORDINATE INDEPENDENCE                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Coordinate Invariance Principle
          </h2>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
          Physical Vectors are Independent of Coordinate Systems
        </h3>
        <p className="text-xs sm:text-[15px] text-[#CAD4E5] leading-[1.8] font-normal">
          An essential principle of physics is that physical reality does not depend on human choice of coordinate axes. If a coordinate frame is translated or rotated through an angle <span className="font-mono">ϕ</span>:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80 font-heading">
          <li>
            The individual components <span className="font-mono">A_x</span> and <span className="font-mono">A_y</span> change according to the rotation matrix:
            <span className="block py-1 text-center font-mono text-amber-200" dangerouslySetInnerHTML={{ __html: renderMath('A_x\' = A_x\\cos\\phi + A_y\\sin\\phi, \\quad A_y\' = -A_x\\sin\\phi + A_y\\cos\\phi') }} />
          </li>
          <li>
            However, the vector magnitude remains strictly invariant: <span className="font-mono text-emerald-300">|A'| = √((A_x')² + (A_y')²) = √(A_x² + A_y²) = |A|</span>.
          </li>
        </ul>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — FULLY SOLVED INSTRUCTIONAL EXAMPLES                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-2xl font-bold text-white font-heading">
              Section 07 • Fully Solved Instructional Examples
            </h2>
          </div>
          <span className="text-xs font-mono text-amber-400 font-bold">
            Step-by-Step Solutions
          </span>
        </div>

        <div className="space-y-4">
          {/* Example 1 */}
          <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <button
              onClick={() => toggleExample(1)}
              className="w-full p-4 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.03] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-0.5">
                  Example 1.1 • Unit Vector Construction
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Finding a Unit Vector Parallel to a Given Force Vector
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-3 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem Statement:</strong> A force of <span className="font-mono text-amber-300">F = (6î + 8ĵ) N</span> acts on a particle. Determine its magnitude and construct the unit vector <span className="font-mono">F</span> pointing along this force.
                </p>

                <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Calculate Vector Magnitude</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{F}| = \\sqrt{F_x^2 + F_y^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Construct the Unit Vector</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\hat{F} = \\frac{\\vec{F}}{|\\vec{F}|} = \\frac{6\\hat{i} + 8\\hat{j}}{10} = 0.6\\hat{i} + 0.8\\hat{j}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Verify Unit Magnitude</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\hat{F}| = \\sqrt{(0.6)^2 + (0.8)^2} = \\sqrt{0.36 + 0.64} = \\sqrt{1.00} = 1', true) }} />
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The unit vector <span className="font-mono">F = 0.6î + 0.8ĵ</span> is dimensionless and unitless, carrying solely the directional orientation.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 2 */}
          <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <button
              onClick={() => toggleExample(2)}
              className="w-full p-4 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.03] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-0.5">
                  Example 1.2 • Displacement Vector & Path Length
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Calculating 2D Displacement and Straight-Line Distance
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-3 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem Statement:</strong> A robot moves from point <span className="font-mono text-amber-300">A(2 m, 3 m)</span> to point <span className="font-mono text-cyan-300">B(6 m, 6 m)</span> along a semicircular track. Find the displacement vector, its magnitude, and compare with the actual track length.
                </p>

                <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-2 text-white/70">
                  <span className="text-cyan-300 font-bold block font-mono">Step 1: Formulate Initial and Final Position Vectors</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{r}_A = (2\\hat{i} + 3\\hat{j})\\text{ m}, \\quad \\vec{r}_B = (6\\hat{i} + 6\\hat{j})\\text{ m}', true) }} />

                  <span className="text-cyan-300 font-bold block font-mono pt-2">Step 2: Calculate Displacement Vector</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta\\vec{r} = \\vec{r}_B - \\vec{r}_A = (6 - 2)\\hat{i} + (6 - 3)\\hat{j} = (4\\hat{i} + 3\\hat{j})\\text{ m}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\Delta\\vec{r}| = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5.0\\text{ m}', true) }} />

                  <span className="text-cyan-300 font-bold block font-mono pt-2">Step 3: Compare with Semicircular Path Length</span>
                  <p>Diameter of semicircle <span className="font-mono">d = 5.0 m ⟹ r = 2.5 m</span>. Semicircular path length = <span className="font-mono">π r = 2.5π ≈ 7.85 m</span>.</p>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: |Δr| = 5.0 m &lt; Path Length = 7.85 m. Displacement depends strictly on the endpoints A and B.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 3 */}
          <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <button
              onClick={() => toggleExample(3)}
              className="w-full p-4 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.03] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider block mb-0.5">
                  Example 1.3 • The Zero Vector Condition
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Determining the Resultant of Two Equal and Opposite Forces
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-3 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem Statement:</strong> Two equal and opposite forces <span className="font-mono text-cyan-300">F₁ = (10î) N</span> and <span className="font-mono text-purple-300">F₂ = (-10î) N</span> act on a stationary block. What is the net force vector, its magnitude, and its direction?
                </p>

                <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-2 text-white/70">
                  <span className="text-rose-400 font-bold block font-mono">Step 1: Sum the Vector Forces</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{F}_{\\text{net}} = \\vec{F}_1 + \\vec{F}_2 = (10\\hat{i}) + (-10\\hat{i}) = 0\\hat{i} = \\vec{0}', true) }} />

                  <span className="text-rose-400 font-bold block font-mono pt-2">Step 2: Evaluate Magnitude and Direction</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{F}_{\\text{net}}| = |\\vec{0}| = 0\\text{ N}', true) }} />
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The magnitude of the net force is 0 N. Its direction is <strong>strictly undefined</strong> because the initial and terminal points coincide. It does not point to the right, left, or anywhere in between.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — COMMON TRAPS & SUMMARY TAKEAWAY                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-rose-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-xl font-bold text-white font-heading">
              Section 08 • Common Traps in Scalars and Vectors
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "The Zero Vector has an arbitrary physical direction."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                The zero vector <span className="font-mono">0</span> has magnitude zero and its direction is <strong>undefined</strong>. It cannot be assigned an arbitrary arrow direction in physical space because its origin and terminus are identical points.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Every quantity with direction is a vector."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Electric current and pressure have directional properties or signs, but because their addition does not obey the Triangle Law of Vector Addition, they are true scalars.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 01 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • A physical vector possesses magnitude and direction <strong>and strictly obeys vector algebra (Triangle Law)</strong>.
            </p>
            <p>
              • <strong>Position vector:</strong> <span className="font-mono text-amber-300">r = xî + yĵ</span>. <strong>Displacement vector:</strong> <span className="font-mono text-cyan-300">Δr = (x₂ - x₁)î + (y₂ - y₁)ĵ</span>.
            </p>
            <p>
              • <strong>Unit vector:</strong> <span className="font-mono text-amber-300">â = a/|a|</span> is dimensionless, carrying magnitude 1 as a directional pointer.
            </p>
            <p>
              • <strong>Zero vector:</strong> <span className="font-mono text-rose-300">|0| = 0</span> with <strong>undefined direction</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl border ${
                isCompleted
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                  : 'bg-white/5 border-white/10 text-white/50'
              }`}>
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[14.5px] sm:text-[15px] font-bold text-white font-heading">
                  {isCompleted ? 'Module Completed' : "You've finished the reading content."}
                </h4>
                <p className="text-[12px] sm:text-[12.5px] text-white/70">
                  {isCompleted
                    ? 'Module 01 progress saved. Proceed to Scalar Multiplication.'
                    : "Mark this module complete when you're ready to update your chapter progress."}
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center justify-center sm:justify-end">
              <button
                onClick={onToggleComplete}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                    : 'bg-emerald-500 text-black hover:bg-emerald-400 font-bold'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : null}
                <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
              </button>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/5">
            {hasPrevConcept && onPrevConcept ? (
              <button
                onClick={onPrevConcept}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#070A18] hover:bg-[#101730] border border-white/10 text-white/80 hover:text-white font-medium text-[12.5px] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Module</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 02 • Multiplication of Vectors</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
