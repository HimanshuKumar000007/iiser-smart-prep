import { useState } from 'react';
import {
  Layers,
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
  Compass
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { VectorGraphicalAdditionWidget } from './VectorGraphicalAdditionWidget';

interface GraphicalAdditionDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function GraphicalAdditionDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: GraphicalAdditionDetailedReadProps) {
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
              Module 03 • Geometric Vector Composition
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium font-mono text-white/60 bg-white/5 border border-white/10">
              NCERT Section 4.4 • 18 Mins Read
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Addition and Subtraction of Vectors — Graphical Method
          </h1>

          <p className="text-xs sm:text-base text-white/70 font-heading leading-relaxed max-w-3xl">
            Master the geometric construction of resultant vectors: the Head-to-Tail Triangle Law, the Tail-to-Tail Parallelogram Law, the closed Polygon Law for multiple vectors, and subtraction as the addition of an inverted vector applied to 2D relative motion.
          </p>
        </div>
      </div>

      {/* ── SECTION 01: MOTIVATION & GEOMETRIC NECESSITY ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Motivation & Geometric Principle
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Can't Vectors Be Added Like Ordinary Numbers?
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          If you walk 4 km East and then 3 km North, your total distance traveled is 7 km. But your net displacement from the start is not 7 km—it is 5 km Northeast. The physical direction of each displacement directly controls the net outcome.
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Because vectors have directional orientation in physical space, their combination requires <strong>geometric composition</strong>. In this module, we explore the classical graphical methods that define what vector addition physically means.
        </p>
      </section>

      {/* ── SECTION 02: THE TRIANGLE LAW OF VECTOR ADDITION ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • The Triangle Law (Head-to-Tail Method)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Connecting Vectors in Succession
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          The <strong>Triangle Law of Vector Addition</strong> is the primary physical definition of combining two vectors:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3">
          <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider block">
            ⭐ Formal Statement of the Triangle Law
          </span>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            To add vector <span className="font-mono text-cyan-300">B</span> to vector <span className="font-mono text-amber-300">A</span>:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-white/80 font-heading">
            <li>Draw vector <span className="font-mono text-amber-300">A</span> with its specified magnitude and direction from an arbitrary starting point.</li>
            <li>Place the <strong>tail of vector <span className="font-mono text-cyan-300">B</span></strong> exactly at the <strong>head (arrowhead) of vector <span className="font-mono text-amber-300">A</span></strong>.</li>
            <li>The <strong>resultant vector <span className="font-mono text-emerald-400">R = A + B</span></strong> is the direct straight-line vector drawn strictly <strong>from the tail of the first vector <span className="font-mono text-amber-300">A</span> to the head of the second vector <span className="font-mono text-cyan-300">B</span></strong>.</li>
          </ol>
        </div>

        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Notice the key geometric clarity: The resultant connects the initial starting point to the final ending point. Avoid ambiguous older phrasing like "in reverse order"—simply remember: <strong>first tail to last head</strong>.
        </p>

        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-center">
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{R} = \\vec{A} + \\vec{B} = \\vec{B} + \\vec{A} \\quad (\\text{Commutative Law})', true) }} />
        </div>
      </section>

      {/* ── SECTION 03: THE PARALLELOGRAM LAW OF VECTOR ADDITION ─────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Parallelogram Law (Co-Initial Method)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Vectors Originating at a Common Point
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          In many physical systems—such as two ropes pulling a single crate—the vectors act simultaneously at the exact same point. Here, the <strong>Parallelogram Law</strong> provides direct physical intuition:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/30 space-y-3">
          <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider block">
            ⭐ Formal Statement of the Parallelogram Law
          </span>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            If two vectors <span className="font-mono text-amber-300">A</span> and <span className="font-mono text-cyan-300">B</span> are represented in both magnitude and direction by the two adjacent sides of a parallelogram drawn from a <strong>common initial point (tails coincident at O)</strong>:
          </p>
          <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-white/80 font-heading">
            <li>The <strong>co-initial diagonal</strong> passing through that common origin <span className="font-mono">O</span> represents the <strong>vector sum</strong>: <span className="font-mono text-emerald-300">R = A + B</span>.</li>
            <li>The <strong>cross-diagonal</strong> connecting the arrowheads of the two vectors represents the <strong>vector difference</strong>:
              <ul className="list-circle list-inside pl-5 pt-1 space-y-1 text-[12px] text-white/70">
                <li>Vector directed from the head of <span className="font-mono text-cyan-300">B</span> to the head of <span className="font-mono text-amber-300">A</span> represents <span className="font-mono text-amber-300">A - B</span>.</li>
                <li>Vector directed from the head of <span className="font-mono text-amber-300">A</span> to the head of <span className="font-mono text-cyan-300">B</span> represents <span className="font-mono text-rose-300">B - A</span>.</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 04: VECTOR SUBTRACTION & THE POLYGON LAW ─────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Vector Subtraction & The Polygon Law
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Subtraction as Inverted Addition & Multi-Vector Polygons
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-rose-400 uppercase">Vector Subtraction</span>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Subtraction of vector <span className="font-mono">B</span> from vector <span className="font-mono">A</span> is defined purely as the addition of the negative vector <span className="font-mono">(-B)</span>:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs text-rose-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\vec{D} = \\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})') }} />
            <p className="text-[11.5px] text-white/60">
              Graphically: Invert <span className="font-mono">B</span> by 180° to get <span className="font-mono">-B</span>, then apply the Triangle Law to add <span className="font-mono">A</span> and <span className="font-mono">-B</span>.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">The Polygon Law of Vectors</span>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              When adding <span className="font-mono">N</span> vectors sequentially head-to-tail:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs text-emerald-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\vec{R} = \\vec{A}_1 + \\vec{A}_2 + \\dots + \\vec{A}_N') }} />
            <p className="text-[11.5px] text-white/60">
              The resultant <span className="font-mono">R</span> is the closing side directed from the <strong>tail of <span className="font-mono">A_1</span> to the head of <span className="font-mono">A_N</span></strong>. If the sequence of vectors forms a closed loop, the resultant is strictly <span className="font-mono text-amber-300">0</span>!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE GRAPHICAL ADDITION LAB ───────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Graphical Vector Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Experiment with Head-to-Tail and Parallelogram Constructions
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Drag and adjust vectors <span className="font-mono text-cyan-300">A</span> and <span className="font-mono text-purple-300">B</span>. Switch between the Triangle Law (head-to-tail), Parallelogram Law, and Subtraction modes to observe how the closing diagonal and cross-diagonal behave dynamically.
        </p>
        <VectorGraphicalAdditionWidget />
      </section>

      {/* ── SECTION 06: PHYSICAL APPLICATION — 2D RELATIVE VELOCITY ─────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Physical Application: 2D Relative Velocity
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Rain-Man Problem: Vector Subtraction in the Real World
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          A classic application of graphical vector subtraction is determining how rain appears to fall relative to a walking or cycling observer.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            Let rain fall vertically downward with velocity <span className="font-mono text-cyan-300">v_R = -v_Rĵ</span>, and let an observer walk horizontally East with velocity <span className="font-mono text-amber-300">v_M = v_Mî</span>. The velocity of rain <em>relative to the observer</em> is:
          </p>
          <div className="p-3 rounded-xl bg-[#040611] text-center text-xs sm:text-sm text-amber-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\vec{v}_{R/M} = \\vec{v}_R - \\vec{v}_M = \\vec{v}_R + (-\\vec{v}_M) = -v_R\\hat{j} - v_M\\hat{i}', true) }} />
          <p className="text-xs text-white/70 leading-relaxed font-heading">
            To block the rain, the person must hold their umbrella directly into the oncoming relative wind, aligned along <span className="font-mono text-emerald-300">-v_{'{'}R/M{'}'}</span> at angle <span className="font-mono">θ = arctan(v_M / v_R)</span> with the vertical towards the direction of motion!
          </p>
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
                  Example 3.1 • Graphical Construction
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Resultant of Orthogonal Displacements
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A hiker walks 40 m East, then turns and walks 30 m North. Using the Triangle Law of vectors, determine the resultant displacement vector, its magnitude, and its compass bearing.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Set Up Vector Components</span>
                  <p>First displacement: <span className="font-mono text-cyan-300">A = 40î m</span> (East).</p>
                  <p>Second displacement: <span className="font-mono text-purple-300">B = 30ĵ m</span> (North).</p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Triangle Law Formulation</span>
                  <p>Place tail of <span className="font-mono">B</span> at head of <span className="font-mono">A</span>. The resultant <span className="font-mono">R</span> connects the initial origin to the final head:</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{R} = \\vec{A} + \\vec{B} = 40\\hat{i} + 30\\hat{j}\\text{ m}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Calculate Magnitude and Direction</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{R}| = \\sqrt{40^2 + 30^2} = \\sqrt{1600 + 900} = \\sqrt{2500} = 50\\text{ m}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\tan\\theta = \\frac{30}{40} = 0.75 \\implies \\theta = \arctan(0.75) \\approx 36.87^\\circ\\text{ North of East}', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Total displacement is 50 m at 36.9° North of East (bearing 053.1°).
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
                  Example 3.2 • Parallelogram Cross-Diagonal
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Finding the Difference Vector A - B
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> Two vectors <span className="font-mono text-cyan-300">A = 5î + 2ĵ</span> and <span className="font-mono text-purple-300">B = 2î + 6ĵ</span> originate from the same point. Construct the parallelogram and find both the main diagonal (<span className="font-mono">A + B</span>) and the cross-diagonal pointing from the tip of <span className="font-mono">B</span> to the tip of <span className="font-mono">A</span>.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Main Co-Initial Diagonal (Vector Addition)</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{R} = \\vec{A} + \\vec{B} = (5 + 2)\\hat{i} + (2 + 6)\\hat{j} = 7\\hat{i} + 8\\hat{j}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{R}| = \\sqrt{7^2 + 8^2} = \\sqrt{49 + 64} = \\sqrt{113} \\approx 10.63\\text{ units}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Cross-Diagonal from B to A (Difference A - B)</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{D} = \\vec{A} - \\vec{B} = (5 - 2)\\hat{i} + (2 - 6)\\hat{j} = 3\\hat{i} - 4\\hat{j}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{D}| = \\sqrt{3^2 + (-4)^2} = \\sqrt{9 + 16} = 5\\text{ units}', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The cross-diagonal connecting vector arrowheads has length 5 units and represents A - B.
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
                  Example 3.3 • The Classic Rain-Man Umbrella Angle
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Vector Subtraction Applied to Relative Velocity
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> Rain is falling vertically downward with a speed of <span className="font-mono text-cyan-300">35 m/s</span>. A woman rides a bicycle with a speed of <span className="font-mono text-amber-300">12 m/s</span> in the East direction. In which direction should she hold her umbrella to protect herself from the rain?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Define Velocity Vectors in Cartesian Form</span>
                  <p>Rain velocity: <span className="font-mono">v_R = -35ĵ m/s</span>.</p>
                  <p>Bicyclist velocity: <span className="font-mono">v_w = 12î m/s</span>.</p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Relative Velocity of Rain with Respect to Bicyclist</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{v}_{R/w} = \\vec{v}_R - \\vec{v}_w = -35\\hat{j} - 12\\hat{i}\\text{ m/s} = -12\\hat{i} - 35\\hat{j}\\text{ m/s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Umbrella Angle with the Vertical</span>
                  <p>The relative rain comes from the direction opposite to <span className="font-mono">v_{'{'}R/w{'}'}</span> (forward and upward relative to the cyclist):</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\tan\\theta = \\frac{|v_w|}{|v_R|} = \\frac{12}{35} \\approx 0.3429 \\implies \\theta = \arctan(0.3429) \\approx 18.9^\\circ', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: She must hold her umbrella at approximately 19° with the vertical, tilted toward the East (in the direction of her motion).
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
              Section 08 • Common Traps in Graphical Vector Operations
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Drawing the resultant from head to tail in a triangle."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                In the Triangle Law, the two vectors are placed head-to-tail, but the resultant <span className="font-mono">R</span> is strictly drawn from the <strong>first tail to the last head</strong>. Drawing it the opposite way gives <span className="font-mono">-R</span>, which satisfies <span className="font-mono">A + B + (-R) = 0</span>.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Confusing the two diagonals of a parallelogram."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                The diagonal passing through the common tail point is <span className="font-mono">A + B</span>. The other diagonal connecting the two tips is the difference vector <span className="font-mono">A - B</span> (or <span className="font-mono">B - A</span>, depending on the arrowhead direction).
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 03 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Triangle Law:</strong> Place tail of <span className="font-mono">B</span> at head of <span className="font-mono">A</span>; resultant <span className="font-mono text-amber-300">R</span> points from tail of <span className="font-mono">A</span> to head of <span className="font-mono">B</span>.
            </p>
            <p>
              • <strong>Parallelogram Law:</strong> Co-initial diagonal is <span className="font-mono text-cyan-300">A + B</span>; cross-diagonal connecting tips is <span className="font-mono text-rose-300">A - B</span>.
            </p>
            <p>
              • <strong>Vector Subtraction:</strong> <span className="font-mono text-amber-300">A - B = A + (-B)</span>. Invert <span className="font-mono">B</span> by 180° and add head-to-tail.
            </p>
            <p>
              • <strong>Closed Polygon Rule:</strong> If <span className="font-mono">N</span> vectors form a closed geometric loop when placed head-to-tail, their net resultant is the null vector <span className="font-mono text-emerald-300">0</span>.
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
                    ? 'Module 03 progress saved. Proceed to Resolution of Vectors.'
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
                <span>Previous: Module 02 • Scalar Multiplication</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 04 • Resolution of Vectors</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
