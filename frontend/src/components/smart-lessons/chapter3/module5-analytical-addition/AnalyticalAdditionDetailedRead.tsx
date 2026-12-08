import { useState } from 'react';
import {
  Sigma,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Zap,
  ChevronDown,
  ChevronUp,
  Award,
  Compass,
  ArrowRight,
  ArrowLeft,
  Check,
  Activity,
  Layers,
  Calculator
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { AnalyticalAdditionWidget } from './AnalyticalAdditionWidget';

interface AnalyticalAdditionDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function AnalyticalAdditionDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: AnalyticalAdditionDetailedReadProps) {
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
              Module 05 • Analytical Vector Algebra
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 25 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Vector Addition — Analytical Method & Parallelogram Law
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Exact mathematical determination of the resultant magnitude <span className="font-mono text-amber-300">R</span>, orientation angle <span className="font-mono text-cyan-300">α</span>, boundary conditions, and perpendicular resultant theorems.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-amber-400" />
              R = √(A² + B² + 2AB cos θ)
            </span>
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Direction: tan α = (B sin θ)/(A + B cos θ)
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Perpendicular Resultant: cos θ = -A/B
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — THE LIMITATION OF GRAPHICAL METHODS                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Motivation
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          From Geometric Drafting to Exact Algebraic Synthesis
        </h3>
        <p className="text-xs sm:text-[15px] text-[#CAD4E5] leading-[1.8] font-normal">
          While graphical vector addition (the triangle and parallelogram constructions) provides invaluable geometric intuition, it depends upon manual scale drawings, protractor alignments, and ruler measurements. In physics and competitive examinations like the IISER Aptitude Test, vectors must be added with <strong>rigorous algebraic exactness</strong>.
        </p>
        <p className="text-xs sm:text-[15px] text-[#CAD4E5] leading-[1.8] font-normal">
          The <strong>analytical method</strong> resolves vectors into orthogonal trigonometric components and uses Euclidean coordinate geometry to derive closed-form mathematical expressions for both the resultant magnitude <span className="font-mono text-amber-300">R</span> and its direction angle <span className="font-mono text-cyan-300">α</span>.
        </p>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — MATHEMATICAL DERIVATION OF THE RESULTANT FORMULA       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mathematical Derivation
          </h2>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
          Derivation of Resultant Magnitude and Direction from Parallelogram Geometry
        </h3>

        <div className="p-4 sm:p-5 rounded-xl bg-[#040611] border border-amber-500/20 space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
          <p className="text-white/80">
            Consider two non-zero vectors <span className="font-mono text-cyan-300">A</span> and <span className="font-mono text-purple-300">B</span> acting simultaneously at a point <span className="font-mono font-bold">O</span>, inclined at an angle <span className="font-mono text-amber-300">θ</span> (<span className="font-mono">0° ≤ θ ≤ 180°</span>) when placed <strong>tail-to-tail</strong>:
          </p>

          <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-2 text-white/70">
            <span className="text-amber-300 font-bold block font-mono">Geometric Setup:</span>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-[13px]">
              <li>Align vector <span className="font-mono text-cyan-300">A</span> along the positive x-axis such that segment <span className="font-mono">OP = A</span>.</li>
              <li>Vector <span className="font-mono text-purple-300">B</span> is represented by side <span className="font-mono">OS</span> of length <span className="font-mono">B</span>, making angle <span className="font-mono">θ</span> with <span className="font-mono">OP</span>.</li>
              <li>Complete the parallelogram <span className="font-mono">OPSQ</span> with diagonal <span className="font-mono">OQ = R</span>.</li>
              <li>From vertex <span className="font-mono">Q</span>, drop perpendicular <span className="font-mono">QN</span> onto the extension of side <span className="font-mono">OP</span>.</li>
            </ul>
          </div>

          <div className="space-y-1.5 text-xs font-mono text-white/90 pl-3 border-l-2 border-amber-500/40">
            <div>• In right triangle <span className="font-mono text-amber-200">△PNQ</span>: <span dangerouslySetInnerHTML={{ __html: renderMath('PN = B\\cos\\theta, \\quad QN = B\\sin\\theta') }} /></div>
            <div>• Base of total right triangle <span className="font-mono text-amber-200">△ONQ</span>: <span dangerouslySetInnerHTML={{ __html: renderMath('ON = OP + PN = A + B\\cos\\theta') }} /></div>
            <div>• Perpendicular height: <span dangerouslySetInnerHTML={{ __html: renderMath('QN = B\\sin\\theta') }} /></div>
            <div>• Hypotenuse: <span dangerouslySetInnerHTML={{ __html: renderMath('OQ = R = |\\vec{R}|') }} /></div>
          </div>

          <p className="text-white/80 pt-1">
            Applying Pythagoras' theorem to right-angled triangle <span className="font-mono font-bold text-amber-300">△ONQ</span>:
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('OQ^2 = ON^2 + QN^2', true) }} />
          <div dangerouslySetInnerHTML={{ __html: renderMath('R^2 = (A + B\\cos\\theta)^2 + (B\\sin\\theta)^2', true) }} />
          <div dangerouslySetInnerHTML={{ __html: renderMath('R^2 = A^2 + 2AB\\cos\\theta + B^2\\cos^2\\theta + B^2\\sin^2\\theta', true) }} />
          <p className="text-white/70">
            Factor out <span className="font-mono">B²</span> using the fundamental identity <span className="font-mono text-amber-300">cos²θ + sin²θ = 1</span>:
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('R^2 = A^2 + 2AB\\cos\\theta + B^2(\\cos^2\\theta + \\sin^2\\theta) = A^2 + B^2 + 2AB\\cos\\theta', true) }} />

          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center">
            <span className="text-[11px] font-mono text-amber-400 font-bold uppercase block mb-1">
              Resultant Magnitude Formula (Law of Cosines for Vectors)
            </span>
            <div className="text-amber-200 text-base sm:text-xl font-bold" dangerouslySetInnerHTML={{ __html: renderMath('R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}', true) }} />
          </div>

          <p className="text-white/80 pt-3">
            To determine the orientation angle <span className="font-mono text-cyan-300">α</span> of the resultant vector <span className="font-mono">R</span> relative to <span className="font-mono">A</span>, inspect right triangle <span className="font-mono">△ONQ</span>:
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\tan\\alpha = \\frac{\\text{Perpendicular}}{\\text{Base}} = \\frac{QN}{ON} = \\frac{B\\sin\\theta}{A + B\\cos\\theta}', true) }} />

          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-center">
            <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase block mb-1">
              Resultant Direction Angle Formula (Relative to A)
            </span>
            <div className="text-cyan-200 text-sm sm:text-lg font-bold" dangerouslySetInnerHTML={{ __html: renderMath('\\alpha = \\operatorname{atan2}(B\\sin\\theta, \\; A + B\\cos\\theta)', true) }} />
          </div>

          <p className="text-[11px] text-white/50 italic pt-1">
            Note on precision: This algebraic formulation yields exact analytical relations under the continuum vector model. Experimental measurements using sensors or instruments will naturally reflect finite physical measurement uncertainties.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — SPECIAL ANGLES & BOUNDARY CASES                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Boundary Angle Conditions
          </h2>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
          The Three Cardinal Geometric Extremes
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Case 1 */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 font-mono">Case 1: Parallel (θ = 0°)</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">cos 0° = 1</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Vectors point in identical directions along the same line:
            </p>
            <div className="text-xs font-mono text-emerald-300 p-2 rounded bg-[#040611] text-center" dangerouslySetInnerHTML={{ __html: renderMath('R_{\\max} = A + B, \\quad \\alpha = 0^\\circ') }} />
            <p className="text-[11px] text-white/50">
              Maximum possible vector resultant. The magnitudes simply add algebraically.
            </p>
          </div>

          {/* Case 2 */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400 font-mono">Case 2: Orthogonal (θ = 90°)</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300">cos 90° = 0</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Vectors act at right angles to each other:
            </p>
            <div className="text-xs font-mono text-cyan-300 p-2 rounded bg-[#040611] text-center" dangerouslySetInnerHTML={{ __html: renderMath('R = \\sqrt{A^2 + B^2}, \\quad \\tan\\alpha = \\frac{B}{A}') }} />
            <p className="text-[11px] text-white/50">
              Classic Pythagorean orthogonal sum. No cross-term (2AB cos 90° = 0).
            </p>
          </div>

          {/* Case 3 */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 font-mono">Case 3: Anti-Parallel (θ = 180°)</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">cos 180° = -1</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Vectors act along the same line in exactly opposite directions:
            </p>
            <div className="text-xs font-mono text-rose-300 p-2 rounded bg-[#040611] text-center" dangerouslySetInnerHTML={{ __html: renderMath('R_{\\min} = |A - B|') }} />
            <p className="text-[11px] text-white/50 leading-relaxed">
              • If <span className="font-mono text-white/80">A &gt; B</span>: <span className="font-mono">R</span> points along <span className="font-mono">A</span> (α = 0°).<br />
              • If <span className="font-mono text-white/80">B &gt; A</span>: <span className="font-mono">R</span> points opposite <span className="font-mono">A</span> (α = 180°).<br />
              • If <span className="font-mono text-white/80">A = B</span>: <span className="font-mono">R = 0</span>, producing the <strong>zero vector</strong> with <strong>undefined direction</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — HIGH-YIELD IISER THEOREMS                             */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • High-Yield IISER Theorems
          </h2>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
          Angle Bisection and the Perpendicular Resultant Theorem
        </h3>

        <div className="space-y-4">
          {/* Equal Magnitudes Bisection Theorem */}
          <div className="p-4 sm:p-5 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-2 text-xs sm:text-sm font-heading">
            <span className="text-purple-300 font-bold block text-sm sm:text-base">
              ⭐ Theorem 1: Equal Magnitudes Bisection (|A| = |B| = A)
            </span>
            <p className="text-white/80 leading-relaxed">
              When two vectors possess identical magnitude <span className="font-mono">A</span>, their resultant strictly bisects the angle between them (<span className="font-mono text-amber-300">α = θ/2</span>), and its magnitude simplifies using the half-angle trigonometric identity <span className="font-mono">1 + cos θ = 2cos²(θ/2)</span>:
            </p>
            <div className="p-3 rounded-lg bg-[#040611] border border-purple-500/20 flex flex-wrap items-center justify-around gap-2 text-amber-200 text-xs sm:text-base font-mono">
              <span dangerouslySetInnerHTML={{ __html: renderMath('R = 2A\\cos\\left(\\frac{\\theta}{2}\\right)') }} />
              <span dangerouslySetInnerHTML={{ __html: renderMath('\\alpha = \\frac{\\theta}{2}') }} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs text-white/70">
              <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                • <strong className="text-white">θ = 60°:</strong> <span className="font-mono text-amber-300">R = √3 A</span> (α = 30°)
              </div>
              <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                • <strong className="text-white">θ = 90°:</strong> <span className="font-mono text-amber-300">R = √2 A</span> (α = 45°)
              </div>
              <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                • <strong className="text-white">θ = 120°:</strong> <span className="font-mono text-amber-300">R = A</span> (Resultant equals individual force!)
              </div>
            </div>
          </div>

          {/* Perpendicular Resultant Theorem — STRICT PHYSICS DERIVATION */}
          <div className="p-4 sm:p-5 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-3 text-xs sm:text-sm font-heading">
            <span className="text-amber-300 font-bold block text-sm sm:text-base">
              ⭐ Theorem 2: Condition for Resultant Perpendicular to A (R ⊥ A)
            </span>
            <p className="text-white/80 leading-relaxed">
              If the resultant <span className="font-mono text-emerald-300">R = A + B</span> is strictly perpendicular to vector <span className="font-mono text-cyan-300">A</span>, their scalar dot product must be identically zero:
            </p>
            <div className="p-3 rounded-lg bg-[#040611] border border-amber-500/20 space-y-2 text-center text-xs sm:text-sm font-mono">
              <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{A} \\cdot \\vec{R} = 0 \\implies \\vec{A} \\cdot (\\vec{A} + \\vec{B}) = 0') }} />
              <div dangerouslySetInnerHTML={{ __html: renderMath('A^2 + \\vec{A} \\cdot \\vec{B} = 0 \\implies A^2 + AB\\cos\\theta = 0') }} />
              <div className="text-amber-300 font-bold text-sm sm:text-base pt-1" dangerouslySetInnerHTML={{ __html: renderMath('\\boxed{\\cos\\theta = -\\frac{A}{B}}') }} />
            </div>

            <div className="space-y-1.5 text-xs text-white/80 leading-relaxed">
              <p>
                <strong>Critical Physics Deductions:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1 text-white/70">
                <li>
                  <strong>Magnitude Constraint:</strong> Since <span className="font-mono">|cos θ| ≤ 1</span>, for a non-zero perpendicular resultant to exist, we must strictly have <span className="font-mono text-amber-300">B &gt; A</span>. The second vector must be strictly longer than the vector to which the resultant is perpendicular!
                </li>
                <li>
                  <strong>Obtuse Angle:</strong> Since <span className="font-mono">A &gt; 0</span> and <span className="font-mono">B &gt; 0</span>, <span className="font-mono">cos θ = -A/B &lt; 0</span>, meaning <span className="font-mono text-amber-300">90° &lt; θ &lt; 180°</span> (an obtuse angle).
                </li>
                <li>
                  <strong>Resultant Magnitude:</strong> From the right-angled triangle where vector <span className="font-mono">B</span> forms the hypotenuse and <span className="font-mono">A</span> is the base:
                  <div className="py-1 text-center font-mono text-amber-200" dangerouslySetInnerHTML={{ __html: renderMath('R = \\sqrt{B^2 - A^2}') }} />
                </li>
                <li>
                  <strong>Degenerate Limit:</strong> If <span className="font-mono">B = A</span>, then <span className="font-mono">cos θ = -1 ⟹ θ = 180°</span>. In this boundary case, <span className="font-mono">R = √(A² - A²) = 0</span>. The resultant is the <strong>zero vector</strong>, which has <strong>no defined direction</strong> and therefore cannot be said to be perpendicular to anything.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — INTERACTIVE SIMULATOR WIDGET                           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Simulation
          </h2>
        </div>
        <AnalyticalAdditionWidget />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — COMPONENT SUMMATION FOR MULTIPLE VECTORS               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Generalization to N Coplanar Vectors
          </h2>
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-white font-heading">
          Component Method for Three or More Forces
        </h3>
        <p className="text-xs sm:text-[15px] text-[#CAD4E5] leading-[1.8] font-normal">
          When three or more vectors act concurrently, applying the pairwise analytical formula iteratively is tedious. The general analytical procedure decomposes every vector along standard Cartesian axes <span className="font-mono">x</span> and <span className="font-mono">y</span>:
        </p>
        <div className="p-4 rounded-xl bg-[#040611] border border-white/5 space-y-2 text-xs sm:text-sm font-mono text-center">
          <div dangerouslySetInnerHTML={{ __html: renderMath('R_x = \\sum_{i=1}^n A_{ix} = A_{1x} + A_{2x} + \\dots + A_{nx}') }} />
          <div dangerouslySetInnerHTML={{ __html: renderMath('R_y = \\sum_{i=1}^n A_{iy} = A_{1y} + A_{2y} + \\dots + A_{ny}') }} />
          <div className="text-amber-300 font-bold pt-1" dangerouslySetInnerHTML={{ __html: renderMath('R = \\sqrt{R_x^2 + R_y^2}, \\quad \\alpha = \\operatorname{atan2}(R_y, R_x)') }} />
        </div>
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
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-0.5">
                  Example 5.1 • 120° Symmetry Problem
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Finding the Angle Between Equal Vectors when Resultant Equals Either Magnitude
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-3 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem Statement:</strong> Two equal forces have their resultant equal in magnitude to either of them. What is the angle between them?
                </p>

                <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Set Up the Resultant Formula</span>
                  <p>Given: <span className="font-mono">|A| = |B| = F</span> and <span className="font-mono">R = F</span>.</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('R^2 = A^2 + B^2 + 2AB\\cos\\theta', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Substitute and Solve for cos θ</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('F^2 = F^2 + F^2 + 2F^2\\cos\\theta', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('F^2 = 2F^2(1 + \\cos\\theta) \\implies \\frac{1}{2} = 1 + \\cos\\theta \\implies \\cos\\theta = -\\frac{1}{2}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Evaluate Angle θ</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\theta = \\arccos\\left(-\\frac{1}{2}\\right) = 120^\\circ', true) }} />
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Two equal vectors must be separated by exactly 120° for their vector sum to equal either individual vector.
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
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-0.5">
                  Example 5.2 • Perpendicular Resultant Force Doubling
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Solving the Classic Force Doubling & Orthogonal Resultant Problem
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-3 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem Statement:</strong> The resultant of two forces <span className="font-mono text-cyan-300">P</span> and <span className="font-mono text-purple-300">Q</span> is <span className="font-mono">R</span>. If <span className="font-mono">Q</span> is doubled, the new resultant is perpendicular to <span className="font-mono">P</span>. Prove that <span className="font-mono text-amber-300">cos θ = -P/(2Q)</span> and find the magnitude of the new resultant.
                </p>

                <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Apply the Perpendicular Resultant Condition</span>
                  <p>When force <span className="font-mono">Q</span> is doubled to <span className="font-mono">2Q</span>, the resultant <span className="font-mono">R' ⊥ P</span>. By Theorem 2:</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{P} \\cdot \\vec{R}\' = 0 \\implies P^2 + P(2Q)\\cos\\theta = 0', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('P(P + 2Q\\cos\\theta) = 0 \\implies \\cos\\theta = -\\frac{P}{2Q}', true) }} />
                  <p>Since <span className="font-mono">P &gt; 0</span>, this requires <span className="font-mono">2Q &gt; P</span>.</p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Magnitude of the New Resultant</span>
                  <p>Using the resultant magnitude formula with force <span className="font-mono">2Q</span>:</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('R\'^2 = P^2 + (2Q)^2 + 2P(2Q)\\cos\\theta = P^2 + 4Q^2 + 4PQ\\left(-\\frac{P}{2Q}\\right)', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('R\'^2 = P^2 + 4Q^2 - 2P^2 = 4Q^2 - P^2 \\implies R\' = \\sqrt{4Q^2 - P^2}', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: cos θ = -P/(2Q) and R' = √(4Q² - P²). This demonstrates that in the vector triangle, 2Q forms the hypotenuse, P forms the base, and R' forms the perpendicular height.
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
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-0.5">
                  Example 5.3 • Multi-Vector Component Addition
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Resultant of Three Coplanar Vectors Using Analytical Components
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-3 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem Statement:</strong> Three coplanar forces act on a body: <span className="font-mono text-cyan-300">F₁ = (10 î) N</span>, <span className="font-mono text-purple-300">F₂ = (20 cos 60° î + 20 sin 60° ĵ) N</span>, and <span className="font-mono text-amber-300">F₃ = (-15 î + 10 ĵ) N</span>. Find the net resultant force vector and its magnitude.
                </p>

                <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Simplify Components of F₂</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{F}_2 = 20(0.5)\\hat{i} + 20(0.866)\\hat{j} = (10\\hat{i} + 17.32\\hat{j})\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Sum Algebraic Components Separately</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('R_x = F_{1x} + F_{2x} + F_{3x} = 10 + 10 + (-15) = +5.0\\text{ N}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('R_y = F_{1y} + F_{2y} + F_{3y} = 0 + 17.32 + 10 = +27.32\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Calculate Net Magnitude & Direction</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{R}| = \\sqrt{R_x^2 + R_y^2} = \\sqrt{5.0^2 + 27.32^2} = \\sqrt{25 + 746.38} = \\sqrt{771.38} \\approx 27.77\\text{ N}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\alpha = \\operatorname{atan2}(27.32, 5.0) = \\arctan(5.464) \\approx 79.6^\\circ \\text{ to x-axis}', true) }} />
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Component summation reduces arbitrary coplanar vector problems to two straightforward scalar additions.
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
              Section 08 • Common Traps in Analytical Vector Addition
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: Using the Interior Triangle Angle instead of Tail-to-Tail θ</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                In <span className="font-mono">R = √(A² + B² + 2AB cos θ)</span>, the angle <span className="font-mono">θ</span> is strictly between the vectors when placed <strong>tail-to-tail</strong>. If vectors are drawn head-to-tail (as in the triangle law), the interior angle is <span className="font-mono">180° - θ</span>. Because <span className="font-mono">cos(180° - θ) = -cos θ</span>, using the interior angle with the wrong formula flips the sign of the cross-term!
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: Inverting cos θ = -A/B for Perpendicular Resultant</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                If <span className="font-mono">R ⊥ A</span>, the formula is strictly <span className="font-mono font-bold text-amber-300">cos θ = -A/B</span>, NOT <span className="font-mono line-through">-B/A</span>. The vector to which <span className="font-mono">R</span> is perpendicular always goes in the <strong>numerator</strong>. This requires <span className="font-mono">B &gt; A</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 05 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Magnitude:</strong> <span className="font-mono text-amber-300">R = √(A² + B² + 2AB cos θ)</span>, bounded strictly within <span className="font-mono text-emerald-300">[|A - B|, A + B]</span>.
            </p>
            <p>
              • <strong>Direction:</strong> <span className="font-mono text-cyan-300">tan α = (B sin θ)/(A + B cos θ)</span> relative to <span className="font-mono">A</span>; use <span className="font-mono">atan2(B sin θ, A + B cos θ)</span> for full 4-quadrant correctness.
            </p>
            <p>
              • <strong>Equal Magnitudes:</strong> Resultant bisects the angle (<span className="font-mono text-purple-300">α = θ/2</span>) with magnitude <span className="font-mono text-amber-300">R = 2A cos(θ/2)</span>.
            </p>
            <p>
              • <strong>Perpendicular Resultant:</strong> <span className="font-mono text-amber-300">R ⊥ A ⟺ cos θ = -A/B</span> with necessary condition <span className="font-mono text-amber-300">B &gt; A</span> and <span className="font-mono">R = √(B² - A²)</span>.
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
                    ? 'Module 05 progress saved. Proceed to Motion in a Plane.'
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
                <span>Previous: Module 04 • Resolution of Vectors</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 06 • Motion in a Plane</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
