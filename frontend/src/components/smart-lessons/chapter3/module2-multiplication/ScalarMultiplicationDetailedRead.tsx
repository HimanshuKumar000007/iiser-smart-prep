import { useState } from 'react';
import {
  Sliders,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Zap,
  ChevronDown,
  ChevronUp,
  Award,
  Check,
  ArrowRight,
  ArrowLeft,
  Activity,
  Layers
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ScalarMultiplicationWidget } from './ScalarMultiplicationWidget';

interface ScalarMultiplicationDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ScalarMultiplicationDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: ScalarMultiplicationDetailedReadProps) {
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
              Module 02 • Vector Algebra Operations
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium font-mono text-white/60 bg-white/5 border border-white/10">
              NCERT Section 4.3 • 15 Mins Read
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Multiplication of Vectors by Real Numbers
          </h1>

          <p className="text-xs sm:text-base text-white/70 font-heading leading-relaxed max-w-3xl">
            How does multiplying a spatial vector by a real number alter its geometric arrow? Explore magnitude scaling, directional reversal, the null vector degenerate boundary, and how physics applies dimensional scalars to produce forces and linear momentum.
          </p>
        </div>
      </div>

      {/* ── SECTION 01: MOTIVATION & PHYSICAL HOOK ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Motivation & Physical Intuition
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Scale Vectors by Real Numbers?
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Imagine pushing a stalled car with a force vector <span className="font-mono text-amber-300">F</span>. If two identical people push simultaneously with the same coordination and in the same direction, the total applied force is <span className="font-mono text-cyan-300">2F</span>. If three opponents push back with identical strength in the exact opposite direction, their force is <span className="font-mono text-rose-400">-3F</span>.
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Multiplying a vector by a real number <span className="font-mono text-amber-300">λ ∈ ℝ</span> is the foundational mathematical operation that scales, maintains, reverses, or collapses a vector in space without rotating it into an arbitrary lateral direction.
        </p>
      </section>

      {/* ── SECTION 02: CORE DEFINITION & NON-NEGATIVE MAGNITUDE ─────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Core Definition & Non-Negative Magnitude
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Scalar Product Vector λA
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Let <span className="font-mono text-cyan-300">A</span> be any vector and <span className="font-mono text-amber-300">λ</span> be a pure real scalar number. The product <span className="font-mono text-emerald-300">λA</span> is defined as a new vector whose magnitude is the product of the absolute value of <span className="font-mono">λ</span> and the magnitude of <span className="font-mono">A</span>.
        </p>

        <div className="p-4 sm:p-5 rounded-xl bg-[#080C1F] border border-amber-500/20 text-center my-4">
          <div dangerouslySetInnerHTML={{ __html: renderMath('|\\lambda\\vec{A}| = |\\lambda| \\cdot |\\vec{A}| \\ge 0', true) }} />
        </div>

        <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs sm:text-sm space-y-2">
          <span className="text-amber-300 font-bold block font-heading">
            ⭐ Essential Mathematical Truth: Magnitude Is Non-Negative
          </span>
          <p className="text-white/80 leading-relaxed font-heading">
            A vector magnitude is <strong>never strictly positive</strong> and <strong>never negative</strong>. It is strictly <strong>non-negative</strong> (<span className="font-mono text-amber-300">|A| ≥ 0</span>). The magnitude can equal zero (<span className="font-mono">|0| = 0</span>). When <span className="font-mono">λ = -3</span> and <span className="font-mono">|A| = 5</span> units, the magnitude of the resulting vector is <span className="font-mono">|-3 × 5| = +15</span> units, never -15. The negative sign conveys spatial orientation (a 180° inversion), never a negative length.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: THE THREE ALGEBRAIC CASES ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Three Fundamental Multiplier Cases
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Positive, Negative, and Zero Multipliers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Case 1: Positive */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 font-heading uppercase">Case 1: λ &gt; 0</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">Collinear / Parallel</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Magnitude scales by <span className="font-mono">λ</span>, and direction is <strong>strictly preserved</strong> along the original line of action:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs text-emerald-300" dangerouslySetInnerHTML={{ __html: renderMath('\\widehat{\\lambda\\vec{A}} = \\hat{A}') }} />
            <p className="text-[11px] text-white/60">
              Example: If <span className="font-mono">λ = 2.5</span>, <span className="font-mono">2.5A</span> is 2.5 times as long as <span className="font-mono">A</span> and points in the exact same direction.
            </p>
          </div>

          {/* Case 2: Negative */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-rose-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 font-heading uppercase">Case 2: λ &lt; 0</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/20">Antiparallel / 180°</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Magnitude scales by <span className="font-mono">|λ|</span>, while direction is <strong>reversed by exactly 180°</strong>:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs text-rose-300" dangerouslySetInnerHTML={{ __html: renderMath('\\widehat{\\lambda\\vec{A}} = -\\hat{A}') }} />
            <p className="text-[11px] text-white/60">
              Special case: <span className="font-mono">λ = -1 ⟹ (-1)A = -A</span>, the exact additive inverse (negative) of <span className="font-mono">A</span>.
            </p>
          </div>

          {/* Case 3: Zero */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 font-heading uppercase">Case 3: λ = 0</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">Zero Vector 0</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Magnitude collapses to zero, producing the null vector <span className="font-mono text-amber-300">0</span>:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs text-amber-300" dangerouslySetInnerHTML={{ __html: renderMath('0 \\cdot \\vec{A} = \\vec{0}, \\quad |\\vec{0}| = 0') }} />
            <p className="text-[11px] text-white/60">
              The direction of <span className="font-mono">0</span> is <strong>strictly undefined</strong>. One cannot normalize <span className="font-mono">0</span> to form a unit vector.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: ALGEBRAIC AXIOMS & DISTRIBUTIVE LAWS ─────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Algebraic Axioms & Distributive Laws
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Linear Properties of Scalar Multiplication
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Scalar multiplication with vectors satisfies rigorous linearity axioms over real numbers <span className="font-mono">λ, μ ∈ ℝ</span>:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-300 uppercase">1. Distributive over Vector Addition</span>
            <div className="p-2 rounded-lg bg-[#040611] text-center text-xs text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\lambda(\\vec{A} + \\vec{B}) = \\lambda\\vec{A} + \\lambda\\vec{B}') }} />
            <p className="text-[11.5px] text-white/70">Scaling a resultant vector equals adding the scaled individual components.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-300 uppercase">2. Distributive over Scalar Addition</span>
            <div className="p-2 rounded-lg bg-[#040611] text-center text-xs text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('(\\lambda + \\mu)\\vec{A} = \\lambda\\vec{A} + \\mu\\vec{A}') }} />
            <p className="text-[11.5px] text-white/70">Adding scalars before multiplying produces the identical vector.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-300 uppercase">3. Associative with Scalar Multiplication</span>
            <div className="p-2 rounded-lg bg-[#040611] text-center text-xs text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\lambda(\\mu\\vec{A}) = (\\lambda\\mu)\\vec{A} = \\mu(\\lambda\\vec{A})') }} />
            <p className="text-[11.5px] text-white/70">Repeated scalar scalings commute and combine multiplicatively.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-300 uppercase">4. Unit Identity & Additive Inverse</span>
            <div className="p-2 rounded-lg bg-[#040611] text-center text-xs text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('1 \\cdot \\vec{A} = \\vec{A}, \\quad (-1) \\cdot \\vec{A} = -\\vec{A}') }} />
            <p className="text-[11.5px] text-white/70">The real number 1 acts as the multiplicative identity on vectors.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE VISUAL MULTIPLIER LAB ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Visual Multiplier Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Visualizing Scaling and Reversal in Real Time
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Adjust the scalar multiplier <span className="font-mono text-amber-300">λ</span> from -3.0 to +3.0. Observe how the vector magnitude scales proportionally, inverts direction by 180° when crossing into negative values, and collapses to the null vector <span className="font-mono text-amber-400">0</span> at exactly <span className="font-mono">λ = 0</span>.
        </p>
        <ScalarMultiplicationWidget />
      </section>

      {/* ── SECTION 06: DIMENSIONAL SCALARS IN PHYSICS ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Physical Application: Dimensioned Scalars
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Multiplying Vectors by Physical Quantities with Units
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          In pure mathematics, <span className="font-mono">λ</span> is a dimensionless real number. In physics, however, vectors are frequently multiplied by scalars that possess <strong>physical dimensions and SI units</strong>. In such cases, the resulting vector represents a completely new physical quantity:
        </p>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-xs border border-white/10 rounded-xl overflow-hidden font-heading">
            <thead className="bg-white/5 text-white/60 font-mono uppercase text-[10px]">
              <tr>
                <th className="p-3 border-b border-white/10">Physical Law</th>
                <th className="p-3 border-b border-white/10">Base Vector</th>
                <th className="p-3 border-b border-white/10">Dimensional Scalar</th>
                <th className="p-3 border-b border-white/10">Resultant Vector</th>
                <th className="p-3 border-b border-white/10">SI Units & Dimensions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="p-3 font-bold text-cyan-300 font-mono">p = mv</td>
                <td className="p-3">Velocity v</td>
                <td className="p-3">Mass m [M]</td>
                <td className="p-3 font-semibold text-white">Linear Momentum p</td>
                <td className="p-3 font-mono text-amber-300">kg·m/s [MLT⁻¹]</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-300 font-mono">F = ma</td>
                <td className="p-3">Acceleration a</td>
                <td className="p-3">Mass m [M]</td>
                <td className="p-3 font-semibold text-white">Net Force F</td>
                <td className="p-3 font-mono text-amber-300">N [MLT⁻²]</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-rose-300 font-mono">F_e = qE</td>
                <td className="p-3">Electric Field E</td>
                <td className="p-3">Electric Charge q</td>
                <td className="p-3 font-semibold text-white">Electrostatic Force F_e</td>
                <td className="p-3 font-mono text-amber-300">N [MLT⁻²]</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-emerald-300 font-mono">Δr = vΔt</td>
                <td className="p-3">Velocity v</td>
                <td className="p-3">Time Interval Δt [T]</td>
                <td className="p-3 font-semibold text-white">Displacement Δr</td>
                <td className="p-3 font-mono text-amber-300">m [L]</td>
              </tr>
            </tbody>
          </table>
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
                  Example 2.1 • Linear Combination of 2D Vectors
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Scaling and Combining Orthogonal Components
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> Given vectors <span className="font-mono text-cyan-300">A = 3î - 2ĵ</span> and <span className="font-mono text-purple-300">B = -î + 4ĵ</span>, compute the linear combination vector <span className="font-mono text-emerald-300">C = 2A - 3B</span>, its magnitude, and its unit vector <span className="font-mono">C</span>.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Multiply Each Vector by Its Respective Scalar</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('2\\vec{A} = 2(3\\hat{i} - 2\\hat{j}) = 6\\hat{i} - 4\\hat{j}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('-3\\vec{B} = -3(-\\hat{i} + 4\\hat{j}) = 3\\hat{i} - 12\\hat{j}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Add Corresponding Components</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{C} = (6 + 3)\\hat{i} + (-4 - 12)\\hat{j} = 9\\hat{i} - 16\\hat{j}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Calculate the Resultant Magnitude</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{C}| = \\sqrt{C_x^2 + C_y^2} = \\sqrt{9^2 + (-16)^2} = \\sqrt{81 + 256} = \\sqrt{337} \\approx 18.36\\text{ units}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 4: Form the Unit Vector</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\hat{C} = \\frac{\\vec{C}}{|\\vec{C}|} = \\frac{9\\hat{i} - 16\\hat{j}}{\\sqrt{337}} \\approx 0.490\\hat{i} - 0.871\\hat{j}', true) }} />
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Magnitude is ≈ 18.36 units (non-negative), located in Quadrant IV.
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
                  Example 2.2 • Newton\'s Second Law Scaling
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Force Vector Produced by Mass and Acceleration
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A body of mass <span className="font-mono text-cyan-300">m = 3.5 kg</span> experiences an acceleration <span className="font-mono text-amber-300">a = (4.0î - 2.0ĵ) m/s²</span>. Determine the net force vector <span className="font-mono">F</span>, its magnitude, and verify whether <span className="font-mono">F</span> and <span className="font-mono">a</span> are parallel.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Multiply Vector by Mass Scalar</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{F} = m\\vec{a} = 3.5\\text{ kg} \\times (4.0\\hat{i} - 2.0\\hat{j})\\text{ m/s}^2 = (14.0\\hat{i} - 7.0\\hat{j})\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Magnitude of the Resultant Force</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{F}| = \\sqrt{14.0^2 + (-7.0)^2} = \\sqrt{196 + 49} = \\sqrt{245} = 7\\sqrt{5} \\approx 15.65\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Direction Verification</span>
                  <p>
                    Direction of acceleration: <span className="font-mono">tan θ_a = (-2.0 / 4.0) = -0.5</span>.
                  </p>
                  <p>
                    Direction of force: <span className="font-mono">tan θ_F = (-7.0 / 14.0) = -0.5</span>.
                  </p>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Because mass m &gt; 0 is a strictly positive scalar, F and a share the exact same spatial unit vector (F = a).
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
                  Example 2.3 • Inversion by Negative Charge Multiplier
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Electrostatic Force on an Electron in a Uniform Field
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> An electron with charge <span className="font-mono text-rose-300">q = -1.6 × 10⁻¹⁹ C</span> enters a vertical electric field <span className="font-mono text-cyan-300">E = 5.0 × 10⁴ ĵ N/C</span> (directed upwards). Find the electrostatic force vector acting on the electron and its physical direction.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Apply Electrostatic Law F = qE</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{F}_e = (-1.6 \\times 10^{-19}\\text{ C}) \\times (5.0 \\times 10^4\\hat{j}\\text{ N/C}) = -(8.0 \\times 10^{-15}\\hat{j})\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Physical Interpretation of the Negative Sign</span>
                  <p>
                    The scalar multiplier is negative (<span className="font-mono">q &lt; 0</span>). Therefore, the resultant force vector is inverted by 180° relative to the electric field vector:
                  </p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{F}_e = (8.0 \\times 10^{-15}\\text{ N})(-\\hat{j})', true) }} />
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Magnitude of force is 8.0 × 10⁻¹⁵ N (non-negative), directed downward (-ĵ), opposite to the upward electric field (+ĵ).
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
              Section 08 • Common Traps in Scalar Multiplication
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Vector magnitude can be negative when λ &lt; 0."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Vector magnitude is always <strong>non-negative</strong> (<span className="font-mono">|A| ≥ 0</span>). When multiplied by <span className="font-mono">λ = -4</span>, <span className="font-mono">|-4A| = |-4||A| = +4|A|</span>. The negative sign belongs strictly to the directional unit vector (<span className="font-mono">-Â</span>).
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Multiplying by zero leaves the direction pointing along A."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                <span className="font-mono">0 · A = 0</span> produces the zero vector, whose magnitude is 0 and whose direction is <strong>undefined</strong>. You cannot define an arrow or a unit vector for <span className="font-mono">0</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 02 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Scalar Product Magnitude:</strong> <span className="font-mono text-amber-300">|λA| = |λ||A| ≥ 0</span> (always non-negative).
            </p>
            <p>
              • <strong>Direction Rules:</strong> If <span className="font-mono text-emerald-400">λ &gt; 0</span>, same direction; if <span className="font-mono text-rose-400">λ &lt; 0</span>, inverted by 180°; if <span className="font-mono text-amber-300">λ = 0</span>, result is <span className="font-mono">0</span> with <strong>undefined direction</strong>.
            </p>
            <p>
              • <strong>Negative of a Vector:</strong> <span className="font-mono text-cyan-300">-A = (-1)A</span> such that <span className="font-mono">A + (-A) = 0</span>.
            </p>
            <p>
              • <strong>Physical Dimensions:</strong> When a scalar has units (mass, charge, time), the resulting vector belongs to a new physical dimension (<span className="font-mono">p = mv</span>, <span className="font-mono">F = ma</span>).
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
                    ? 'Module 02 progress saved. Proceed to Graphical Vector Addition.'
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
                <span>Previous: Module 01 • Scalars & Vectors</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 03 • Graphical Addition</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
